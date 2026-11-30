---
x-title: Parametri — un set, trei intrări (URL / CLI / npm)
x-desc: 'Referință pentru parametrii x-cmd/draw: același grafic în trei forme, regulile de codificare a URL-ului și ce punct final folosește fiecare tip.'
x-sidebar: parametri
x-keywords: parametri, URL, CLI, npm, codificare, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'parametri draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 07-params'
---

# Parametri — un set, trei intrări (URL / CLI / npm)

**Aceiași parametri, trei feluri de a-i scrie.** Semantica și rezultatul sunt
identice — schimbarea intrării nu trebuie să vă coste nicio gândire.

## Trei intrări

| intrare | cum | bun pentru |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | lipire într-un README, un issue sau un PR; `format=png` salvează imaginea |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | randare locală; un sufix `.png` rasterizează pentru voi |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | desen în propriul program; fără rețea |

## Același grafic, trei feluri

| parametru | URL | CLI | npm |
|---|---|---|---|
| tip de grafic | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| categorii | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| valori | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| titlu | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| unitate | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| stil | `t=evil` | `--theme evil` (sau `--t evil`) | `{ t: 'evil' }` |
| luminos/întunecat | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| dimensiune | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| etichete de valori | `num=all` | `--num all` | `{ num: 'all' }` |
| parametri repetați | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Un flag lung al CLI este numele parametrului de interogare (`--theme` = `t=`,
> `--width` = `w=`), iar un flag necunoscut trece neschimbat ca parametru de
> interogare; un flag repetat este un parametru repetat. CLI acceptă și un șir de
> interogare scris ca atare:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Reguli de codificare a URL-ului

| caracter | scrieți-l ca | de ce |
|---|---|---|
| spațiu | `%20` | nu `+` — un `+` într-un șir de interogare se citește ca spațiu |
| `+` (un plus real) | `%2B` | când un nume începe cu unul (`C++`) |
| `&` | `%26` | desparte parametrii |
| `=` | `%3D` | desparte cheia de valoare |
| `;` | `%3B` | sintaxa nodurilor de arhitectură folosește punct și virgulă; escape în interiorul numelor |
| `#` | `%23` | începe fragmentul |
| `<` `>` | `%3C` `%3E` | pentru notația UML de tip `<<include>>` |
| chineză | codificare cu procent | browserul o face; un URL scris de mână cere UTF-8 |

`;` `=` `,` `:` `/` `@` nu cer escape — sintaxa de arhitectură `n=` `e=` `b=` se
bazează pe ele ca să despartă câmpurile.

## Ce punct final folosește fiecare tip

| intrare | punct final | tipuri |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | stratul ECharts: graf de forțe, relații circulare, sunburst, treemap, pâlnie, theme river, hărți… |
| **arch2** | `/draw/arch2?n=…&e=…` | arhitectură v2 (colorată după tip, cu legendă) |
| **archmap** | `/draw/archmap?n=…&e=…` | arhitectură (casete simple) |
| **mermaid** | `/draw/mermaid?m=…` | diagrame de flux Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | secvență, caz de utilizare, ERD, clasă, flux de date, ciclu de viață |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | hartă mentală |
| **tokei** | `/draw/tokei?langs=…` | compoziția codului |

## Două legături, două roluri

| legătură | ce este |
|---|---|
| `https://x-cmd.com/draw?type=…` | **imaginea** — SVG/PNG, gata de încorporat |
| `https://x-cmd.com/draw/explore?type=…` | **editorul** — graficul lângă un tabel; schimbați o celulă și se redesenează, apoi copiați URL-ul imaginii |

Fiecare card de pe pagina demo (`/draw/demo`) are un buton „Copiază URL-ul imaginii”,
iar el copiază primul.
