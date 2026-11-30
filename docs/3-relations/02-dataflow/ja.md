---
x-title: データフロー図 —— データはどこへ行くか
x-desc: 'x-cmd/draw のデータフロー図（`/draw/dataflow`）。ノードは処理、ストア、ソース、シンク。辺がデータを運ぶ。アーキテクチャ図と同じ URL モデルで、`n=` / `e=` / `b=`。'
x-sidebar: データフロー図
x-keywords: データフロー図, 数据流图, draw, svg, pipeline, etl
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のデータフロー図'
      inLanguage: 'ja'
      about: 'x-cmd/draw 02-dataflow'
---

# データフロー図 —— データはどこへ行くか

ノードは四種類、辺の様式は一つ、データ名は辺に書く。アーキテクチャ図と同じ URL モデルで、配置も URL にある。

```text
https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw
```

[![データフロー](https://x-cmd.com/draw/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)](https://x-cmd.com/draw/explore/dataflow?n=url;source;the%20URL;;r0c0&n=parse;process;parse%20the%20spec;specs/;r1c0&n=skin;process;pick%20a%20skin;styles/;r2c0&n=draw;process;draw%20the%20SVG;render/;r3c0&n=out;source;SVG%20%2B%20metadata;;r4c0&n=store;store;short%20link;charts/%20in%20a%20Git%20repo;r2c1&e=url;parse;query%20string&e=parse;skin&e=skin;draw&e=draw;out;image/svg%2Bxml&e=parse;store;POST%20/draw)

これは draw 自身のパイプラインです。URL が入り、解析され、スキンを選び、SVG になる。あるいは短縮リンクのストアへ行く。

## 1. パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `n=` | ノード: `id;type;label[;sub][;pos]` | — |
| `e=` | フロー: `from;to[;label]` | — |
| `b=` | グループ: `label;id id …` | — |
| `title=` | 図の題 | — |
| `w=` / `h=` | キャンバスの大きさ | 自然な大きさ |

## 2. 語彙

| 型 | 何か | 形 |
|---|---|---|
| `process` | データを変換するもの | 箱 |
| `store` | データが落ち着く場所 | 円筒 |
| `source` | データが入る場所 | 丸 |
| `sink` | データが出る場所 | 丸 |

下の凡例は種類ごとに数を出す。アーキテクチャ図と同じです。

## 3. 落とし穴

- **型は四つのどれか** —— それ以外は 400 で、四つが列挙される。
- **位置のないノードは詰められる** —— 行ごとに、列は十二まで。場所を指定するなら位置（`r0c1`）を付ける。
- **データ名は辺に書く**（`e=parse;store;write parquet`）—— 辺のラベルがあって初めて*データフロー*であり、ただの依存ではない。
