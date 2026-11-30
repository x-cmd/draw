---
x-title: ユースケース図 — 誰が、何に使うか
x-desc: 'x-cmd/draw のユースケース図（`/draw/uc`）。棒人間のアクター、楕円のユースケース、システム境界、そして `<<include>>` / `<<extend>>` の依存です。パラメータは `n=` 要素（`id;actor|label` または `id;uc|label`）、`e=` 関連、`b=` 境界、`title=`、`w=/h=`。'
x-sidebar: ユースケース図
x-keywords: 'ユースケース図, draw, svg, uml, アクター, システム境界'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のユースケース図'
      inLanguage: 'ja'
      about: 'x-cmd/draw 03-uc'
---

# ユースケース図 — 誰が、何に使うか

左に棒人間のアクター、右に楕円のユースケース、その周りをシステム自身の枠が囲みます。

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![draw がするための図](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. パラメータ

| パラメータ | 意味 | 既定 |
| --- | --- | --- |
| `n=` | 要素: `id;actor\|label[;sub]` または `id;uc\|label[;sub]` | — |
| `e=` | 関連: `from;to[;label]` | — |
| `b=` | システム境界: `label;id id …` | — |
| `actors=` | アクターを左ではなく右に置く | `left` |
| `title=` | 図のタイトル | — |
| `w=` / `h=` | キャンバスの寸法 | 自然な寸法 |
| `v=` | 応答をある版で固定する | 最新 |

## 2. 描き方

- **アクター**は一列の棒人間、**ユースケース**は別の列の楕円です。`actors=right` で左右が入れ替わります。
- **関連は直交します** — アクターを出て、二つの列のあいだの隙間を通り、楕円に入ります。一人のアクターが複数のユースケースに届いても、楕円の上を線が横切りません。
- **関連**は実線です。ラベルが `<<include>>` または `<<extend>>` だと破線の依存になります。UML で「このユースケースは必ずあれを使う」と言う書き方です。
- **システム境界**（`b=`）は、ユースケースを囲む破線の枠です。

## 3. 落とし穴

- **種類は `actor` か `uc`** — それ以外は 400 です。
- **境界が囲むのはユースケースだけ** — アクターを入れると、枠はアクターも囲みます。
- **ユースケースは一列に積まれます** — URL の順が、上からの順です。
- **ラベルの `+` はエンコードします**（`%2B`）。ほかと同じです。
