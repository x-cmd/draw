---
x-title: ガントチャート v2 — 同じソース、別の顔
x-desc: 'x-cmd/draw のガントチャート v2（`/draw/gantt2`）。`/draw/gantt` と同じ Mermaid のガントソースを、アーキテクチャ図の様式で描く。棒は状態で色分けし、行ごとにバッジを置き、下に凡例を置く。'
x-sidebar: ガントチャート v2
x-keywords: ガントチャート, 甘特图, draw, svg, プロジェクト計画, マイルストーン
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のガントチャート v2'
      inLanguage: 'ja'
      about: 'x-cmd/draw 02-gantt2'
---

# ガントチャート v2 — 同じソース、別の顔

`/draw/gantt2` は `/draw/gantt` と**まったく同じ入力**を取る。`m=` に Mermaid のガントソースを入れ、アーキテクチャ図の様式で描く。棒は状態で色分けし、各行にバッジを置き、下に凡例を置く。

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![ガント v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `m=` | ガントのソース | — |
| `scale=` | 時間軸。`day`、`week`、`month` | 自動 |
| `t=` | 見た目（色の系統） | — |
| `title=` | 図の題 | — |
| `w=` / `h=` | キャンバスの大きさ | 自然な大きさ |

## 2. `/draw/gantt` との違い

ソースもタスクも日付も同じ。変わったのは次のとおり。

- **棒は状態で色が付く** — done、active、critical — 中立の灰色ではなく、計画の状態が一目で読める。
- **各行にバッジが付く** — `D` `A` `C` `M` — アーキテクチャ図がノードに付けるのと同じバッジ。
- **凡例は状態を数える**。アーキテクチャ図の凡例がノードの種類を数えるのと同じやり方。

古い `/draw/gantt` はそのままで、自分の見た目を保つ。

## 3. 落とし穴

- **ソースは古いアドレスと同じ** — あちらで動けば、こちらでも動く。
- **読める日付は `YYYY-MM-DD` だけ** — 以前と同じ規則。
- **タスク名の `+` は符号化が必要**（`%2B`）— クエリでは裸の `+` が空白になる。
