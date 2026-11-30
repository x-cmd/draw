---
x-title: Parametri — un solo insieme, tre ingressi (URL / CLI / npm)
x-desc: 'Riferimento dei parametri di x-cmd/draw: lo stesso grafico in tre forme, le regole di codifica degli URL e quale endpoint usa ciascun tipo.'
x-sidebar: parametri
x-keywords: parametri, URL, CLI, npm, codifica, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'parametri di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 07-params'
---

# Parametri — un solo insieme, tre ingressi (URL / CLI / npm)

**Gli stessi parametri, tre modi per scriverli.** Semantica e risultato sono
identici: cambiare ingresso non deve costare un pensiero.

## Tre ingressi

| ingresso | come | adatto a |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | incollare in un README, una issue o una PR; `format=png` per salvare l'immagine |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | rendering in locale; un suffisso `.png` rasterizza per voi |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | disegnare dentro il proprio programma; senza rete |

## Lo stesso grafico, tre modi

| parametro | URL | CLI | npm |
|---|---|---|---|
| tipo di grafico | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| categorie | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| valori | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| titolo | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| unità | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| stile | `t=evil` | `--theme evil` (oppure `--t evil`) | `{ t: 'evil' }` |
| chiaro/scuro | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| dimensione | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| etichette dei valori | `num=all` | `--num all` | `{ num: 'all' }` |
| parametri ripetuti | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> Un flag lungo della CLI è il nome del parametro di query (`--theme` = `t=`,
> `--width` = `w=`), e un flag sconosciuto passa così com'è come parametro di
> query; un flag ripetuto è un parametro ripetuto. La CLI accetta anche una query
> string nuda:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## Regole di codifica degli URL

| carattere | scriverlo come | perché |
|---|---|---|
| spazio | `%20` | non `+`: un `+` in una query string si legge come spazio |
| `+` (un più vero) | `%2B` | quando un nome inizia con uno (`C++`) |
| `&` | `%26` | separa i parametri |
| `=` | `%3D` | separa la chiave dal valore |
| `;` | `%3B` | la sintassi dei nodi di architettura usa il punto e virgola; va escapato dentro i nomi |
| `#` | `%23` | apre il fragment |
| `<` `>` | `%3C` `%3E` | per la notazione UML come `<<include>>` |
| cinese | codifica percentuale | il browser lo fa da solo; un URL scritto a mano richiede UTF-8 |

`;` `=` `,` `:` `/` `@` non vanno escapati: la sintassi di architettura `n=` `e=` `b=`
si appoggia a loro per dividere i campi.

## Quale endpoint usa ciascun tipo

| ingresso | endpoint | tipi |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | lo strato ECharts: grafo di forze, relazioni circolari, sunburst, treemap, imbuto, theme river, mappe… |
| **arch2** | `/draw/arch2?n=…&e=…` | architettura v2 (colorata per tipo, con legenda) |
| **archmap** | `/draw/archmap?n=…&e=…` | architettura (riquadri semplici) |
| **mermaid** | `/draw/mermaid?m=…` | diagrammi di flusso Mermaid |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | sequenza, caso d'uso, ERD, classe, flusso di dati, ciclo di vita |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | mappa mentale |
| **tokei** | `/draw/tokei?langs=…` | composizione del codice |

## Due link, due compiti

| link | che cos'è |
|---|---|
| `https://x-cmd.com/draw?type=…` | **l'immagine** — SVG/PNG, pronta da incorporare |
| `https://x-cmd.com/draw/explore?type=…` | **l'editor** — il grafico accanto a una tabella; si cambia una cella e si ridisegna, poi si copia l'URL dell'immagine |

Ogni scheda della pagina demo (`/draw/demo`) ha un pulsante «Copia URL immagine»,
e copia il primo.
