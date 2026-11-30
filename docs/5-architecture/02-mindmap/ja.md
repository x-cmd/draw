---
x-title: マインドマップ —— パスの木、四つの形
x-desc: 'x-cmd/draw のマインドマップ（`/draw/mindmap`）。木はスラッシュ区切りのパスで書き、親はエンジンが推測する。パラメータは `n=` パス（`root/branch/leaf`）、`style=`（organic/tree/radial/bubble）、`t=`、`title=`、`w=/h=`。'
x-sidebar: マインドマップ
x-keywords: マインドマップ, 思维导图, draw, svg, 木の図, ロードマップ, 機能マップ
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のマインドマップ'
      inLanguage: 'ja'
      about: 'x-cmd/draw 02-mindmap'
---

# マインドマップ —— パスの木、四つの形

木はスラッシュ区切りのパスで書く。エンジンが共通の親を割り出し、四つの形のどれかで配置する。

## 例（見えるものは URL が返すもの。クリックして探る）

### 機能マップ

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![draw の機能マップ](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### 同じ木をチェックリストに（`style=tree`）

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![公開チェックリスト](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### 景色を放射状の地図に（`style=radial`）

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![AI の提供者およびエージェント](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### 短いラベルが多い地図（`style=bubble`）

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![製品マップ](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `n=` | 葉ごとに一つのパス: `root/branch/leaf` —— 葉の数だけ繰り返す | — |
| `style=` | 形: `organic`、`tree`、`radial`、`bubble` | `organic` |
| `t=` | スキン（色の族） | — |
| `title=` | 図の題 | — |
| `w=` / `h=` | 最小の幅 / 高さ | 自然な大きさ |
| `v=` | 応答をある版に固定する | 最新 |

## 2. 木の書き方

葉ごとに `n=` を一つ、スラッシュで区切る:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

接頭辞を共有するパスは親を共有する。**親は決して書かない** —— `Launch` と `Launch/Eng` は推測され、エンジンは子の数で並べる。

表示名をパスと違えたいときは、葉の中に自分の `/` を書ける。パスが木そのものでないのは、この場合だけである。

## 3. 四つの形

| `style=` | 見た目 | 用途 |
|---|---|---|
| `organic` | 左の根から枝が広がる | 機能マップ、景色 |
| `tree` | 上から下への木。親が子の上 | チェックリスト、アウトライン |
| `radial` | 根が中央、枝が放射状 | 分類、マインドマップ |
| `bubble` | 丸いカプセル、詰めが密 | 短いラベルが多いとき |

## 4. 落とし穴

- **根には枝が要る** —— 深みのないパス一つは 400。木は少なくとも二段。
- **パスが入力のすべて**: 他のパスと接頭辞を共有しないノードは第二の根になる。それは稀にしか意図しない。
- **`style=` はテーマではない** —— 変えるのは配置。色は `t=` から来る。
- **順序は無関係** —— エンジンは部分木の大きさで並べ、書いた順では並べない。
