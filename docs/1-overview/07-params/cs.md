---
x-title: Parametry — jedna sada, tři vstupy (URL / CLI / npm)
x-desc: 'Přehled parametrů x-cmd/draw: stejný graf třemi způsoby, pravidla kódování URL a který endpoint používá který druh.'
x-sidebar: parametry
x-keywords: parametry, URL, CLI, npm, kódování, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'parametry draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 07-params'
---

# Parametry — jedna sada, tři vstupy (URL / CLI / npm)

**Stejné parametry, tři způsoby zápisu.** Sémantika i výstup jsou totožné — přepnutí
vstupu vás nemá stát přemýšlení.

## Tři vstupy

| vstup | jak | hodí se pro |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | vložení do README, issue nebo PR; `format=png` uloží obrázek |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | vykreslení lokálně; přípona `.png` rastruje za vás |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | kreslení ve vlastním programu; bez sítě |

## Stejný graf, tři způsoby

| parametr | URL | CLI | npm |
|---|---|---|---|
| druh grafu | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| kategorie | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| hodnoty | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| název | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| jednotka | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| styl | `t=evil` | `--theme evil` (nebo `--t evil`) | `{ t: 'evil' }` |
| světlý/tmavý | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| rozměr | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| popisky hodnot | `num=all` | `--num all` | `{ num: 'all' }` |
| opakované parametry | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Dlouhý přepínač CLI je název parametru dotazu (`--theme` = `t=`, `--width` = `w=`)
> a neznámý přepínač projde beze změny jako parametr dotazu; opakovaný přepínač je
> opakovaný parametr. CLI přijme i holý řetězec dotazu:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Pravidla kódování URL

| znak | zapište jako | proč |
|---|---|---|
| mezera | `%20` | ne `+` — `+` v řetězci dotazu se čte jako mezera |
| `+` (skutečné plus) | `%2B` | když jméno jedním začíná (`C++`) |
| `&` | `%26` | odděluje parametry |
| `=` | `%3D` | odděluje klíč od hodnoty |
| `;` | `%3B` | syntaxe uzlů architektury používá středníky; v názvech je escapujte |
| `#` | `%23` | začíná fragment |
| `<` `>` | `%3C` `%3E` | pro zápis UML jako `<<include>>` |
| čínština | procentové kódování | prohlížeč to udělá; ručně psané URL potřebuje UTF-8 |

`;` `=` `,` `:` `/` `@` se escapovat nemusí — syntaxe architektury `n=` `e=` `b=` se na
ně spoléhá při dělení polí.

## Který endpoint používá který druh

| vstup | endpoint | druhy |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | vrstva ECharts: silový graf, kruhové vztahy, sunburst, treemap, trychtýř, theme river, mapy… |
| **arch2** | `/draw/arch2?n=…&e=…` | architektura v2 (obarvená podle typu, s legendou) |
| **archmap** | `/draw/archmap?n=…&e=…` | architektura (prosté rámečky) |
| **mermaid** | `/draw/mermaid?m=…` | vývojové diagramy Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | sekvence, případ užití, ERD, třída, datový tok, životní cyklus |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | myšlenková mapa |
| **tokei** | `/draw/tokei?langs=…` | složení kódu |

## Dva odkazy, dvě úlohy

| odkaz | co to je |
|---|---|
| `https://x-cmd.com/draw?type=…` | **obrázek** — SVG/PNG, připravený k vložení |
| `https://x-cmd.com/draw/explore?type=…` | **editor** — graf vedle tabulky; změňte buňku a překreslí se, pak zkopírujte URL obrázku |

Každá karta na stránce ukázky (`/draw/demo`) má tlačítko „Kopírovat URL obrázku“ a
kopíruje ten první.
