---
x-title: ガントチャート — 数行で書く日程
x-desc: 'x-cmd/draw のガントチャート（`/draw/gantt`）。日程はテキストで書きます。セクション、タスク、期間、依存です。パラメータはソース `m=`、`scale=`（day/week/month）、`t=`、`title=`、`w=/h=` です。'
x-sidebar: ガントチャート
x-keywords: 'ガントチャート, プロジェクト日程, draw, svg, スプリント計画, マイルストーン'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のガントチャート'
      inLanguage: 'ja'
      about: 'x-cmd/draw 01-gantt'
---

# ガントチャート — 数行で書く日程

日程はテキストで書きます。セクション、タスク、期間、依存です。エンジンがそれを図にします。

## 例（見えているものが URL の結果です。クリックすると explore が開きます）

### スプリントの計画

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![スプリント計画](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` は完了、`Build` は進行中で `a1` が終わった瞬間に始まり、`Ship` はマイルストーン、`Regression` はクリティカルパスです。

### 二つのセクションにまたがるリリース計画

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![リリース計画](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. パラメータ

| パラメータ | 意味 | 既定 |
| --- | --- | --- |
| `m=` | ガントのソース | — |
| `scale=` | 時間軸: `day`、`week`、または `month` | 自動 |
| `t=` | スキン（色の系統） | — |
| `title=` | 図の題名 | — |
| `w=` / `h=` | 最小の幅 / 高さ | 内容どおりの大きさ |
| `v=` | 応答をある版で固定する | 最新 |

## 2. ソースの形式

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — 分かるのは `YYYY-MM-DD` だけです。別の形式を宣言しても無視されます。日付そのものは `YYYY-MM-DD` のままにしてください。
- **`section <name>`** — 図の中のタスクの帯です。
- **タスク行** — `Name :status, id, start, duration`。コロンの後は、タスクそのものを除いてどれも省略できます。

| 部分 | 意味 |
| --- | --- |
| 状態 | `done`、`active`、`crit`（または `critical`）、`milestone` |
| 識別子 | 他のタスクが依存するときに使う名前 |
| 開始 | 日付（`2026-11-01`）、またはそのタスクが終わってから始める `after <id>` |
| 期間 | `3d`、`2w`、`8h` — または終了日 |

フラグと識別子の順は自由で、コロンの後のどこにでも完了率を足せます。

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. 落とし穴

- **ソースは URL エンコードして `m=` に入れます** — 改行は `%0A`、空白は `%20` になります。タスク名の生の `&` や `,` は解析を壊します。
- **タスクの識別子は一意にしてください** — `after <id>` は、それより前に定義したタスクを指します。
- **`milestone` の長さはゼロです** — `0d` と書いてください。
- **読める日付は `YYYY-MM-DD` だけです** — それ以外は推測ではなく 400 です。
- **識別子のないタスクには依存できません** — 描画はされますが、指す名前がありません。

## 4. 関連

同じエンジンが、[フローチャートの端点](../../5-architecture/03-mermaid)へ渡した Mermaid の `gantt` ソースも描きます。
