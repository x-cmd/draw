---
x-title: ライフサイクル図 — 状態と、そのあいだの移り方
x-desc: 'x-cmd/draw のライフサイクル図（`/draw/lifecycle`）。状態、判断、終端。すべての辺に、何が遷移を起こすかが書かれます。URL のモデルはアーキテクチャ図と同じです。'
x-sidebar: ライフサイクル図
x-keywords: 'ライフサイクル図, 状態機械, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のライフサイクル図'
      inLanguage: 'ja'
      about: 'x-cmd/draw 04-lifecycle'
---

# ライフサイクル図 — 状態と、そのあいだの移り方

スケッチするときと同じ描き方の状態機械です。状態、そのあいだの判断、そしてすべての矢印に書かれたきっかけ。

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![ライフサイクル](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

これはプルリクエストの一生です。開かれて、レビュー中になり、CI が決めます。

## 1. パラメータ

| パラメータ | 意味 | 既定 |
| --- | --- | --- |
| `n=` | ノード: `id;type;label[;sub][;pos]` | — |
| `e=` | 遷移: `from;to[;trigger]` | — |
| `b=` | グループ: `label;id id …` | — |
| `title=` | 図のタイトル | — |
| `w=` / `h=` | キャンバスの寸法 | 自然な寸法 |

## 2. 語彙

| 型 | 意味 | 形 |
| --- | --- | --- |
| `state` | ものが居られる一つの状態 | 円 |
| `decision` | 分岐点 | ひし形 |
| `terminal` | 始まる場所、または終わる場所 | 円 |

矢印のラベルはきっかけです — `payment ok`、`fail`、`reopen`。これがあるから、図はフローチャートではなく状態機械になります。

## 3. 落とし穴

- **型は三つのうちの一つ** — `state`、`decision`、`terminal` です。
- **きっかけは辺に書く** — 無いと、読者には何が遷移を起こしたか分かりません。
- **循環してよい** — `e=closed;open;reopen` は戻る線を描き、ルータが箱を避けて通します。
