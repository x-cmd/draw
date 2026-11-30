---
x-title: Sekvenční diagram — kdo s kým mluví a v jakém pořadí
x-desc: 'Sekvenční diagram x-cmd/draw (`/draw/seq`). Účastníci nahoře, jedna zpráva na řádek, čas běží dolů — pořadí parametrů `e=` je pořadí zpráv. Parametry: `n=` účastník, `e=` zpráva (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: sekvenční diagram
x-keywords: sekvenční diagram, draw, svg, uml, interakce, životní čára
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'sekvenční diagram draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 04-seq'
---

# Sekvenční diagram — kdo s kým mluví a v jakém pořadí

Skutečný sekvenční diagram: účastníci sedí nahoře v řadě, každá zpráva spadne
na jeden řádek, čas běží dolů. **Pořadí parametrů `e=` v URL je pořadí zpráv**
— pište je tak, jak se dějí.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Jedna žádost](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parametry

| parametr | význam | výchozí |
|---|---|---|
| `n=` | účastník: `id;type;label[;sub][;pos]` — jeden na účastníka | — |
| `e=` | zpráva: `from;to[;label][;dash]` — opakujte v pořadí, v jakém nastávají | — |
| `f=` | větev: `kind;guard;start;end` — indexy zpráv, včetně obou konců | — |
| `title=` | titulek diagramu | — |
| `w=` / `h=` | velikost plátna | přirozená velikost |
| `v=` | zmrazit odpověď na verzi | nejnovější |

Typy účastníků jsou stejné jako všude jinde — `fe` (vaše aplikace),
`be` (služba), `db` (úložiště), `cloud`, `ext`, `sec`, `bus`, `svc` — a barví
rámeček záhlaví.

## 2. Jak se to kreslí

- **Účastníci** sedí v jedné řadě; `pos` (`r0c0`, `r0c1`, …) říká, který je to sloupec.
- **Životní čáry** klesají z rámečku každého účastníka.
- **Zpráva** je šipka z jedné životní čáry na druhou, na vlastním řádku.
- **Návrat** je tatáž šipka čárkovaně — jako poslední pole napište `dash`: `e=worker;app;200 with metadata;dash`.
- **Aktivační pruhy** — tenká čára na životní čáře — značí úsek, kdy je účastník zaneprázdněn: běží od zprávy, kterou přijal, k další zprávě, kterou pošle.

## 3. Fragmenty — alt / else / opt / loop

Větev je rámeček kolem zpráv, které pokrývá. `f=kind;guard;start;end` říká
které: **indexy zpráv jsou pořadí parametrů `e=`**, počítané od nuly.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** s následujícím **`else`** sdílí jeden rámeček a čárkovaný předěl mezi dvěma větvemi — umlové „stane se jedna z těchto“.
- **`opt`** (volitelné), **`loop`**, **`par`** a **`break`** jsou obyčejné rámečky.
- Druh je první pole, takže popisek na rámečku zní `alt [ok]`.

## 4. Nástrahy

- **Pořadí v URL je pořadí v čase.** Engine netřídí; zprávu 1 kreslí na první řádek, zprávu 2 na druhý.
- **`+` v popisku se musí kódovat** (`%2B`) — v query holé `+` znamená mezeru.
- **Zpráva neznámému účastníkovi je 400**, ne chybějící šipka.
- **Účastník potřebuje `pos`** (`r0c0`, `r0c1`, …), jinak přistane na jiném.
- **Indexy fragmentu musí existovat** — `f=alt;ok;0;9` u tří zpráv je 400, ne potichu oříznutý rámeček.
