---
x-title: "クラス図 — 型と、それらがどうつながるか"
x-desc: "x-cmd/draw のクラス図（`/draw/class`）。クラス、インタフェース、列挙。メンバーはノードの中に、1 行に 1 つ。アーキテクチャ図と同じ URL の型です。"
x-sidebar: "クラス図"
x-keywords: "クラス図, class diagram, 类图, draw, svg, uml, 型"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw クラス図"
      inLanguage: "ja"
      about: "x-cmd/draw 06-class"
---

# クラス図 — 型と、それらがどうつながるか

ライブラリの公開された型を、設計文書に置くときのように描きます。メンバーは
各箱の中、関係は矢印の上です。

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![クラス図](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

これは draw 自身の入り口です。`draw()`、各図を描く部分、そしてそれらが
みな返す `DrawResult` です。

## 1. パラメータ

| パラメータ | 意味 | 既定 |
|---|---|---|
| `n=` | クラス: `id;type;label;members;pos` | — |
| `e=` | 関係: `from;to[;label]` | — |
| `b=` | グループ: `label;id id …` | — |
| `title=` | 図の題 | — |
| `w=` / `h=` | キャンバスの寸法 | 自然な大きさ |

## 2. メンバーの書き方

メンバー一覧はノードの 4 番目の欄で、**1 行に 1 つ、区切りは `%0A`** です。

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

2 行あります。`spec: object` と `returns: DrawResult` です。メソッドは
コードに書くとおりに読みます — `greet(): void`。

各行は**メンバー行**として描かれます。名前は左、型は右（等幅なので、型が
列で揃います）。区切りは括弧の*外*にある最初のコロンです。そのためメソッドは
引数を保ちます。`charge(amount: Money): Result` は、型が `Result` の
メンバー `charge(amount: Money)` です。

**可視性** — 行を `+`、`-`、`#` で始めると、draw はその印を前に置きます。文字としての
`+` は `%2B` と書きます（問い合わせ文字列では裸の `+` が空白です）。

**関係** — 辺のラベルが記法を決めます。`extends` は中空の三角が付いた実線（継承）、
`implements` は中空の三角が付いた破線です。それ以外のラベルは通常の関連です。

## 3. 語彙

| 型 | 何か |
|---|---|
| `class` | クラス |
| `iface` | インタフェース |
| `enum` | 列挙 |

## 4. 落とし穴

- **メンバー一覧は 4 番目の欄** — `id;type;name;members;pos`。
- **`%0A` は改行** — 普通の空白は一覧全体を 1 行にします。
- **関係は辺で、ラベルは自分で書く** — `e=user;repo;implements`。
  draw はその言語のキーワードを知りません。
