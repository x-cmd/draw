---
x-title: 'Modelli di grafico e sostituzione dei parametri — link brevi, grafici modificabili, modelli aperti ai contributi'
x-desc: 'Un modello di grafico è un grafico completo — palette, griglia, assi, tipi di serie, etichette e dati. Aprirlo è già di per sé un esempio; l''URL trasporta poi solo ciò che hai cambiato, come mappa piatta da percorsi a valori. Link brevi, grafici modificabili e la stessa immagine in entrambi i casi.'
x-sidebar: 'Modelli di grafico'
x-keywords: 'datalink, modello, template, url, link breve, dati modificabili, modello di grafico, x-cmd/draw, agent, contesto ai'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Modelli di grafico e sostituzione dei parametri — link brevi, grafici modificabili, modelli aperti ai contributi'
      inLanguage: 'it'
      about: 'Come x-cmd/draw mantiene gli URL dei grafici brevi e modificabili grazie ai modelli di grafico, e come contribuire con un nuovo modello'
---

# Modelli di grafico e sostituzione dei parametri

> **Il modello porta l'immagine; il link porta la tua modifica.**
> La stessa idea, raccontata dal punto di vista del link: [datalink.ac](https://datalink.ac).

---

## 1. Il problema di mettere "tutto il grafico nell'URL"

Un oggetto `option` di ECharts non è piccolo. Un grafico dignitoso — titolo, sottotitolo, due assi, tre serie, legenda e riga della fonte — pesa già 2–3 KB di JSON prima ancora di inserire un solo valore. Codificato nell'URL, diventa un link da 4–6 KB. I grafici che si pubblicano davvero — una serie storica da 36 punti con annotazioni, uno scatter da 43 punti con un'etichetta su ogni punto — arrivano a **12–15 KB**.

Un link così lungo non entra da nessuna parte. GitHub lo tronca nei commenti delle issue. Slack lo spezza su decine di righe. Un badge nel README con 15 KB di query string manda in crisi il renderer. L'idea spontanea di "condividere l'immagine col link" smette silenziosamente di funzionare proprio dove servirebbe di più.

Il rimedio abituale è accorciare il link eliminando i dati — ma a quel punto il link non *è* più il grafico: si limita a puntare altrove. Ti resta la fotografia di un numero, mentre il numero in sé è sparito.

## 2. La divisione dei compiti: il modello porta l'immagine, il link porta la modifica

Un modello di grafico è **un grafico completo** — palette, font, griglia, stile degli assi, tipi di serie, etichette, legenda *e dati*. Lo apri e ottieni subito quel grafico: `?tpl=trend-line` lo disegna esattamente così com'è.

Il link trasporta poi soltanto **ciò che hai cambiato**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Tutto il meccanismo sta qui:

- **Il modello è il valore predefinito.** Aprirlo *è già* un esempio: un grafico pronto all'uso con un URL di poche decine di caratteri.
- **I parametri sostituiscono.** `d=` è una mappa piatta da *percorsi dentro l'option* a valori; ciò che nomina viene sostituito, tutto il resto rimane come previsto dal modello.
- **I percorsi usano il vocabolario di ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ un agent non deve imparare nessuna nuova sintassi e una persona può modificarli a mano.
- **Qualsiasi attributo può essere sostituito** — il modello indica dove vive il contenuto, senza ingabbiarlo.

### Il set di parametri

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Un'unica forma, un unico link: **il modello più ciò che hai cambiato.** Il modello è sempre presente — l'editor lo mostra nel pannello accanto al grafico — quindi il link non deve mai ripetere i dati di base.

## 3. Sei grafici, sei link brevi

Ognuna di queste righe è un link. Aprilo e ottieni il grafico; cambia un numero nel link e il grafico si aggiorna di conseguenza.

**Un trend a due serie** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Una heatmap degli orari di rilascio** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Barre e rapporto su due assi** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Uno scatter con etichette** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Un flusso** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Una timeline** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Personalizzarne uno significa semplicemente indicare il percorso:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. I modelli già inclusi

| id | a cosa serve |
|---|---|
| `trend-line` | trend multiserie su un asse ordinato |
| `bar-compare` | due o più gruppi affiancati |
| `bar-rank` | classifica orizzontale, nomi lunghi |
| `combo-bar-line` | barre e rapporto su due assi |
| `radar-compare` | scheda di confronto multidimensionale |
| `pie-share` | quota di un intero |
| `stacked-bar-share` | composizione nel tempo |
| `treemap-share` | quota di un intero codificata per area |
| `scatter-labeled` | due misure, ogni punto con nome |
| `heatmap-matrix` | incrocio di due dimensioni discrete |
| `sankey-flow` | dove va il flusso |
| `funnel-convert` | conversione passo dopo passo |
| `timeline-milestone` | sequenza di eventi datati |
| `gauge-kpi` | un singolo numero, adesso |
| `candlestick-price` | andamento OHLC nel tempo |

Gli stili si sovrappongono a strati: `tpl=trend-line.compact` (griglia più compatta, niente legenda), `tpl=trend-line.labels` (etichette dei valori) e si possono combinare — `tpl=trend-line.compact.labels`.

## 5. Contribuire con un modello

I modelli vivono in questo repository, sotto [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — la stessa cartella da cui viene impacchettata la skill per gli agent, così una skill può leggerli anche senza rete.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Un file modello è un'opzione ECharts completa più un blocco `$tpl`:

```json
{
  "$tpl": {
    "title": "Trend line",
    "cat": "trend",
    "keywords": ["line", "trend", "timeseries"],
    "desc": "Multi-series trend over an ordered axis.",
    "content": ["title.text", "xAxis.data", "series[0].name", "series[0].data"],
    "styles": ["compact"]
  },
  "title": { "text": "Quarterly revenue" },
  "xAxis": { "type": "category", "data": ["Q1", "Q2"] },
  "series": [{ "name": "Revenue", "type": "line", "data": [120, 168] }]
}
```

- `content` è il contratto: **i percorsi i cui valori devono finire nell'URL**. L'editor li esporta sempre, così un link generato da questo modello porta con sé titolo, etichette, nomi delle serie e valori propri.
- Uno strato di stile è una mappa piatta da percorsi a valori, applicata sopra il modello di base.
- `npm run templates` rigenera la copia inclusa nel bundle e `index.tsv`; `npm run templates:check` fallisce se non sono aggiornati.

Poi apri una pull request. Se vuoi che il modello compaia anche nell'elenco sul sito, indicalo nella PR — la galleria legge lo stesso indice.

## 6. Dove si trova tutto questo

- **Il sito** — <https://www.x-cmd.com/draw> — l'editor, la galleria e il selettore dei modelli.
- **La documentazione** — <https://www.x-cmd.com/draw/docs/> — questa pagina e quelle vicine.
- **Il concetto visto dal lato del link** — <https://datalink.ac> — la stessa idea raccontata come "dati nel link come contesto per gli agent, visione per le persone".
- **Il repository** — <https://github.com/x-cmd/draw> — la libreria, i modelli, la skill.
