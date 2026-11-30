---
x-title: フローチャート — Mermaid のソースを入れて、図を出す
x-desc: 'x-cmd/draw のフローチャート（`/draw/mermaid`）。Mermaid の構文を入れると SVG が出る。パラメータは `m=` ソース、`t=` スタイル（mono/soft）、`title=`、`w=/h=`。'
x-sidebar: フローチャート
x-keywords: フローチャート, 流程图, mermaid, draw, svg, 決定木, 図
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のフローチャート'
      inLanguage: 'ja'
      about: 'x-cmd/draw 03-mermaid'
---

# フローチャート — Mermaid のソースを入れて、図を出す

図は Mermaid の構文で書き、エンジンが描く。ブラウザも、画面キャプチャの手順もなく、結果は他のすべての図と同じ SVG の仕組みだ。

## 例（見えているものが URL の返すもの。クリックして探す）

### ログインの判断フロー

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![ログインフロー](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` は判断、`[Send code]` は箱、`|yes|` は辺のラベル。

### 注文フロー

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![注文フロー](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### ノードのまとまり

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![Edge のグループ](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

`subgraph` ブロックは、二つのノードを囲む `EDGE` の箱になった。

## 1. パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `m=` | Mermaid のソース | — |
| `t=` | スタイル。`mono` は線画、`soft` はパステル | — |
| `title=` | 図の題 | — |
| `w=` / `h=` | 最小の幅 / 高さ | 自然な大きさ |
| `v=` | 応答をある版に固定する | 最新 |

## 2. どの図が対応しているか

入口は一つで、ソースの最初のキーワードで振り分ける。各系統は対応する draw の種類のパラメータに訳され、そのエンジンで描かれる（スタイル、対話、PNG、キャッシュはどれも同じ）。

| 最初のキーワード | 描かれるもの |
|---|---|
| `graph` / `flowchart` | フローチャート（ノードの形、辺、subgraph の境界） |
| `gantt` | [ガントチャート](../../6-schedule/01-gantt) |
| `sequenceDiagram` | シーケンス図（参加者、メッセージ、alt/else/loop/opt/par/break の箱） |
| `stateDiagram` / `stateDiagram-v2` | 状態図（状態、遷移、`[*]` 開始と終了、複合状態） |
| `erDiagram` | ER 図（フィールド表、PK/FK、1:N の鳥の足） |
| `classDiagram` | クラス図（メンバ表、可視性、extends/implements の白抜き三角） |
| `mindmap` | マインドマップ（字下げの木） |
| `pie` | 円グラフ |
| `sankey-beta` | サンキー図 |
| `quadrantChart` | 四象限チャート |
| `xychart-beta` | 棒 / 折れ線グラフ |
| `radar-beta` | レーダーチャート |
| `timeline` | タイムライン（節 + 出来事） |
| `journey` | ユーザージャーニー（節 + 作業 + 満足度） |
| `gitGraph` | git グラフ（コミット、ブランチ、マージ、タグ） |
| `kanban` | かんばん（列 + カード） |
| `block-beta` | ブロック図（格子、グループ、矢印） |
| `packet-beta` | パケット図（ビットフィールドの格子） |
| `requirementDiagram` | 要求図（箱 + satisfies/verifies） |
| `C4Context` とその仲間 | C4 のコンテキスト / コンテナ / コンポーネント / ダイナミック / デプロイ |

フローチャートの部分集合は次のとおり。

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — 向き。`LR` は左から右、`TD` は上から下。`RL` と `BT` も使える。
- **ノードの形** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`。
- **辺** — `-->` は矢印、`---` はただの線、`-.->` は点線、`==>` は太い線。`-->|label|` は辺に文字を載せる。
- **サブグラフ** — `subgraph Name … end` は、中のノードを囲む境界グループになる。

シーケンス図では、`participant` / `actor` が当事者を宣言し、`->>` と `-->>` がメッセージを描く（破線は返信）。`alt` / `else` / `loop` / `opt` / `par` / `break` は分岐の箱になる。`note`、`autonumber`、`activate` は今のところ無視される。

これで mermaid v12 の図の系統を覆う（欠けているのはまれな `treemap`、`zenuml`、`info` だけで、それらは誤った図を描かず 400 で失敗する）。

## 3. 落とし穴

- **ソースは URL エンコードして `m=` に入れる** — `>` は `%3E`、空白は `%20`、改行は `%0A`。ソース内の生の `&` はパラメータを分割する。
- **最初のキーワードが図を選ぶ** — 最初の行が言うものが描かれる。未知の系統は、対応一覧付きの 400 になる。
- **`subgraph` ブロックは一つのグループ** — 中のノードは辺ごと一緒に箱へ入る。ブロックの外へ出る辺も、そのグループに属したままになる。
- **形の構文は厳密** — ひし形は `{…}`、円柱は `[(…)]`。余分な括弧は形か解析を変える。

## 4. 関連

同じエンジンが[アーキテクチャ図](../01-archmap)も描く。箱を自分で格子に置くなら、Mermaid の代わりに `n=` / `e=` を書く。
