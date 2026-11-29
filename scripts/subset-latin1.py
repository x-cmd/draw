#!/usr/bin/env python3
"""给 DrawInter 子集补上拉丁扩展区的字形(ü ä ö é è ç ñ …)。

为什么:子集只有 ASCII + 少量符号 ⇒ PNG 导出(resvg,不开系统字体)里
带音标的字母**整个丢掉**(浏览器里没事:它会回退到系统字体)。
⇒ 把缺的字形**并进**同一个子集 ⇒ SVG 与 PNG 用同一套字形 ✓。

流程:
  1. 取仓里的两份基底:TTF(给 resvg 的 PNG 路径)与 woff2(给 SVG 的 @font-face)
  2. 从 Inter 源字体里取拉丁扩展区(U+00A0–U+00FF + 少量补充),
     把 upm 缩到 2048(与子集一致)⇒ 能并
  3. 用 fontTools 的 Merger 并进去(基底的字形优先 ⇒ 已有的字符一个字都不动)
  4. 写回两份文件(woff2 与 base64 的 TTF)
  5. 打印新字符的 advance 宽度(填进 styles/inter.ts 的 INTER_WIDTHS)

用法(在仓根):
  python3 scripts/subset-latin1.py <Inter-Regular.ttf>
"""
import base64
import re
import sys
from io import BytesIO

from fontTools.merge import Merger
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.ttLib.scaleUpem import scale_upem

INTER_TS = "src/styles/inter.ts"
TTF_TS = "src/styles/fonts-ttf.ts"

# 要补的字符:拉丁扩展区 + 几个常见的排版符号(欧元、直引号)
EXTRA = "".join(chr(c) for c in range(0x00A0, 0x0100)) + "€‘’“”†‡"


def save_ttf_b64(path: str, var: str, data: bytes) -> None:
    """把 base64 写回 ts 文件里的那个常量"""
    s = open(path, encoding="utf-8").read()
    b64 = base64.b64encode(data).decode()
    s2 = re.sub(rf'export const {var} = "[^"]*"', f'export const {var} = "{b64}"', s)
    assert s2 != s, var
    open(path, "w", encoding="utf-8").write(s2)


def save_woff2_b64(path: str, var: str, data: bytes) -> None:
    s = open(path, encoding="utf-8").read()
    b64 = base64.b64encode(data).decode()
    s2 = re.sub(
        rf'export const {var} = "data:font/woff2;base64,[^"]*"',
        f'export const {var} = "data:font/woff2;base64,{b64}"',
        s,
    )
    assert s2 != s, var
    open(path, "w", encoding="utf-8").write(s2)


def subset_extra(src: str) -> TTFont:
    """从源字体取 EXTRA 那些字形,upm 缩到 2048(并字体要求 upm 相同)"""
    f = TTFont(src)
    opts = Options()
    opts.name_IDs = ["*"]
    opts.name_legacy = True
    opts.name_languages = ["*"]
    opts.layout_features = ["*"]
    opts.drop_tables = []
    opts.glyph_names = True
    opts.recalc_bounds = True
    opts.recalc_timestamp = False
    opts.prune_unicode_ranges = True
    opts.hinting = True
    opts.notdef_outline = True
    opts.recommended_glyphs = True
    sub = Subsetter(options=opts)
    sub.populate(text=EXTRA)
    sub.subset(f)
    scale_upem(f, 2048)
    return f


def merged_font(base_path: str, extra_path: str) -> TTFont:
    m = Merger()
    return m.merge([base_path, extra_path])


def main() -> None:
    src = sys.argv[1]

    # 基底:TTF(PNG 路径)与 woff2(SVG 路径)
    ttf_src = open(TTF_TS, encoding="utf-8").read()
    base_ttf = base64.b64decode(re.search(r'INTER_TTF_B64 = "([^"]+)"', ttf_src).group(1))
    open("/tmp/fontwork/base.ttf", "wb").write(base_ttf)
    woff_src = open(INTER_TS, encoding="utf-8").read()
    base_w2 = base64.b64decode(
        re.search(r'INTER_WOFF2 = "data:font/woff2;base64,([^"]+)"', woff_src).group(1)
    )
    open("/tmp/fontwork/base.woff2", "wb").write(base_w2)

    # 补的字形
    extra = subset_extra(src)
    extra.save("/tmp/fontwork/extra.ttf")

    # 并(基底优先 ⇒ 已有的字符不动)
    for kind in ("ttf", "woff2"):
        base_path = "/tmp/fontwork/base.ttf" if kind == "ttf" else "/tmp/fontwork/base.woff2"
        f = merged_font(base_path, "/tmp/fontwork/extra.ttf")
        buf = BytesIO()
        f.flavor = None if kind == "ttf" else "woff2"
        f.save(buf)
        out = buf.getvalue()
        if kind == "ttf":
            save_ttf_b64(TTF_TS, "INTER_TTF_B64", out)
        else:
            save_woff2_b64(INTER_TS, "INTER_WOFF2", out)
        print(f"{kind}: {len(out)} 字节, {len(f.getGlyphOrder())} 个字形")

    # 新字符的宽度(填进 INTER_WIDTHS)
    f = TTFont("/tmp/fontwork/base.ttf")
    merged = merged_font("/tmp/fontwork/base.ttf", "/tmp/fontwork/extra.ttf")
    cmap = merged.getBestCmap()
    hmtx = merged["hmtx"]
    upm = merged["head"].unitsPerEm
    widths = {}
    for ch in EXTRA:
        g = cmap.get(ord(ch))
        if g:
            widths[ch] = round(hmtx[g][0] / upm, 3)
    print("新字符宽度:", {k: v for k, v in widths.items() if k.strip()})
    # 顺带核对:原有的字符宽度有没有被改动
    old = {ch: round(hmtx[g][0] / upm, 3) for ch, g in f.getBestCmap().items() if g}
    new = {ch: round(hmtx[g][0] / upm, 3) for ch, g in cmap.items() if g}
    diff = {k: (v, new.get(k)) for k, v in old.items() if new.get(k) != v}
    print("原有字符宽度的变化:", diff if diff else "没有 ✓")


if __name__ == "__main__":
    main()
