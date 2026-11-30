---
x-title: ターミナル — コマンドラインのセッションを、macOS の窓として描く
x-desc: 'x-cmd/draw のターミナル（`/draw/tty`）。コマンド一行とその出力を、Apple 風の窓（信号灯とタイトルバー）として描き、ANSI エスケープを色に戻す。パラメータ: `cmd=`（内蔵のミニシェルが実際に実行する）、`out=`（生の ANSI 出力）、`cols=`/`rows=`、`title=`、`theme=`。'
x-sidebar: ターミナル
x-keywords: ターミナルの画面, tty, ANSI, draw, svg, README の画像, コマンドライン, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw のターミナル'
      inLanguage: 'ja'
      about: 'x-cmd/draw 03-terminal'
---

# ターミナル — コマンドラインのセッションを、macOS の窓として描く

README に「ターミナルの画面」を貼る古い困りごと。ビットマップは古くなり、テーマを変えるたびに撮り直し、編集もできない。
`/draw/tty` は**コマンドラインのセッションを SVG として描く**。角の丸い窓に赤・黄・緑の信号灯とタイトルバー、その下にコマンド一行（`$` のプロンプトとカーソル）、それから出力。出力の中の **ANSI エスケープは色に戻る**（太字、薄字、256 色、トゥルーカラーをすべて認識する）。

`out=` を渡せば、その出力がそのまま使われる。省くと、**内蔵のミニシェルがコマンドを実際に実行する**。`help` は使い方、`echo` はエコー、`clear` は消去（静止画では注釈一行になる）、`draw <kind> --labels A,B --values 1,2` はデータを Unicode の文字画にする。未知のコマンドには昔からの決まりがある。`command not found: xxx` — これも絵として十分使える。

## パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `cmd=` | コマンド行（窓の中のその一行） | — |
| `out=` | 出力（ANSI エスケープを含んでよい）。渡すとミニシェルは飛ばす | ミニシェルが `cmd=` を実行する |
| `cols=` | 窓の幅、文字カラム数（20–200） | 72 |
| `rows=` | 窓の高さ、行数（1–200。あふれた分は切る） | 24 |
| `title=` | タイトルバーの文字 | コマンドそのもの |
| `theme=` | `dark` / `light` | dark |

## 例

### シェルの中のチャート

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![ターミナル · シェル内のチャート](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

ミニシェルは六種類のチャートを知っている — `bar hbar pie line area gauge` — だから `--labels`/`--values` が変われば、同じ絵も変わる。

### ミニシェルが自分を説明する

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![ターミナル · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### 自分の出力、ANSI、タイトルバー

`out=` では生の出力を渡す（URL エンコードする。改行は `%0A`、ESC は `%1B`）。ANSI 列は色として戻る。CI のログやテスト実行を貼る正しいやり方だ。

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![ターミナル · CI の出力](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` はタイトルバーを変える（なければコマンドを使う）。`rows=12` は窓を十二行に縮める。

## 限界

- **ミニシェルがやることは少ない**。`help` / `echo` / `clear` / `draw …`。本物の出力が要るなら、コマンドの実際の印字を `out=` で渡す。
- **`rows=` は切り捨てる。** あふれた分は下から切られる。画面を全部残すなら `rows=` を上げるか、出力を必要な行だけに削る。
- **東アジアの全角文字は二カラムとして数える。** 折り返しはできる限り空白で行い、できなければ強制的に折る。CJK の出力は揃ったままになる。
- **`out=` は符号化が必要。** `%` 自体は `%25`、改行は `%0A`、ESC は `%1B`。生の制御文字は URL を通れない。

## 他の種類との違い

他の種類はどれも**データ**を描く。ターミナルが描くのは**セッション**だ。統計の図ではなく、コマンドが走った証拠である。対になるのは対話ページ [/draw/explore/tty](https://x-cmd.com/draw/explore/tty)。左が窓、右でコマンドと出力を直し、見た目が決まってから画像の URL をコピーする。

ギャラリーにもある: [/draw/demo/info](https://x-cmd.com/draw/demo/info)。
