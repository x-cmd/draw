---
x-title: 'Diagrammvorlagen und Parameterersetzung — kurze Links, bearbeitbare Diagramme, erweiterbare Vorlagen'
x-desc: 'Eine Diagrammvorlage ist ein vollständiges Diagramm — Farbpalette, Raster, Achsen, Reihentypen, Beschriftungen und Daten. Schon das Öffnen ist ein fertiges Beispiel; die URL trägt danach nur noch deine Änderungen als flache Zuordnung von Pfaden zu Werten. Kurze Links, bearbeitbare Diagramme und in beiden Fällen dasselbe Bild.'
x-sidebar: 'Diagrammvorlagen'
x-keywords: 'datalink, vorlage, template, url, kurzlink, bearbeitbare daten, diagrammvorlage, x-cmd/draw, agent, ki-kontext'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Diagrammvorlagen und Parameterersetzung — kurze Links, bearbeitbare Diagramme, erweiterbare Vorlagen'
      inLanguage: 'de'
      about: 'Wie x-cmd/draw Diagramm-URLs mit Diagrammvorlagen kurz und bearbeitbar hält und wie du eigene Vorlagen beiträgst'
---

# Diagrammvorlagen und Parameterersetzung

> **Die Vorlage liefert das Bild; der Link trägt deine Änderung.**
> Dieselbe Idee, aus Sicht des Links erzählt: [datalink.ac](https://datalink.ac).

---

## 1. Das Problem mit „dem ganzen Diagramm in der URL“

Eine ECharts-Option ist nicht klein. Ein ordentliches Diagramm — Titel, Untertitel, zwei Achsen, drei Reihen, eine Legende, eine Quellenzeile — bringt schon 2–3 KB JSON auf die Waage, bevor auch nur ein einziger Wert drinsteht. URL-kodiert sind das 4–6 KB Link. Diagramme, die man tatsächlich veröffentlicht — eine Zeitreihe mit 36 Punkten und Anmerkungen oder ein Streudiagramm mit 43 einzeln beschrifteten Punkten — landen schnell bei **12–15 KB**.

Mit einem so langen Link kommt man nirgendwo weit. GitHub schneidet ihn in Issue-Kommentaren ab. Slack bricht ihn um. Ein README-Badge mit 15 KB Query-String bringt den Renderer aus dem Tritt. Der Impuls „ich teile kurz das Diagramm“ versagt genau dort, wo man ihn am dringendsten braucht.

Der übliche Ausweg kürzt den Link, indem er die Daten wegwirft — doch dann *ist* der Link nicht mehr das Diagramm, sondern zeigt nur noch auf eines. Übrig bleibt das Abbild einer Zahl, während die Zahl selbst verschwunden ist.

## 2. Die Aufteilung: Die Vorlage liefert das Bild, der Link trägt die Änderung

Eine Diagrammvorlage ist **ein vollständiges Diagramm** — Farbpalette, Schriften, Raster, Achsenstil, Reihentypen, Beschriftungen, Legende *und die Daten*. Öffnest du sie, bekommst du genau dieses Diagramm: `?tpl=trend-line` rendert es unmittelbar so, wie es definiert ist.

Der Link enthält danach nur noch **das, was du geändert hast**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Das ist schon der gesamte Mechanismus:

- **Die Vorlage ist der Standard.** Sie zu öffnen *ist* bereits ein Beispiel — ein fertiges Diagramm mit einer URL aus wenigen Dutzend Zeichen.
- **Die Parameter ersetzen gezielt.** `d=` ist eine flache Zuordnung von *Pfaden innerhalb der Option* zu Werten; was dort benannt wird, wird ersetzt, alles andere bleibt wie in der Vorlage.
- **Die Pfade sprechen ECharts-Vokabular** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ ein Agent braucht keine neue Syntax, ein Mensch kann sie von Hand anpassen.
- **Jedes Attribut lässt sich ersetzen** — die Vorlage gibt an, wo der Inhalt liegt, sperrt ihn aber nicht ein.

### Der Parametersatz

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Eine Form, ein Link: **die Vorlage plus deine Änderung.** Die Vorlage ist immer greifbar — der Editor zeigt sie im Seitenbereich neben dem Diagramm —, sodass der Link die Basisdaten nie wiederholen muss.

## 3. Sechs Diagramme, sechs kurze Links

Jeder Eintrag ist ein einziger Link. Öffne ihn, und du siehst das Diagramm; ändere eine Zahl im Link, und das Diagramm zieht nach.

**Trend mit zwei Reihen** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Heatmap von Release-Zeiten** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Balken und Quote auf zwei Achsen** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Beschriftetes Streudiagramm** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Flussdiagramm (Sankey)** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Zeitstrahl mit Meilensteinen** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Zum Anpassen genügt es, den gewünschten Pfad anzugeben:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Mitgelieferte Vorlagen

| id | Wofür sie gedacht ist |
|---|---|
| `trend-line` | Mehrreihen-Trend entlang einer geordneten Achse |
| `bar-compare` | Zwei oder mehr Gruppen nebeneinander |
| `bar-rank` | Horizontale Rangliste, gut für lange Namen |
| `combo-bar-line` | Balken und Verhältniswert auf zwei Achsen |
| `radar-compare` | Mehrdimensionale Bewertung (Scorecard) |
| `pie-share` | Anteil am Ganzen |
| `stacked-bar-share` | Zusammensetzung im Zeitverlauf |
| `treemap-share` | Anteil am Ganzen, über die Fläche kodiert |
| `scatter-labeled` | Zwei Kennzahlen, jeder Punkt namentlich beschriftet |
| `heatmap-matrix` | Kreuzung zweier diskreter Dimensionen |
| `sankey-flow` | Wohin die Ströme fließen |
| `funnel-convert` | Schrittweise Conversion |
| `timeline-milestone` | Chronologische Achse datierter Ereignisse |
| `gauge-kpi` | Eine einzige Kennzahl, aktueller Stand |
| `candlestick-price` | OHLC-Kursverlauf über die Zeit |

Stilebenen legen sich darüber: `tpl=trend-line.compact` (engeres Raster, keine Legende), `tpl=trend-line.labels` (Wertbeschriftungen), und sie lassen sich kombinieren — `tpl=trend-line.compact.labels`.

## 5. Eine Vorlage beitragen

Die Vorlagen liegen in diesem Repository unter [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — genau demselben Ordner, aus dem auch der Agent-Skill gebaut wird, sodass ein Skill sie ohne Netzwerkzugriff lesen kann.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Eine Vorlagendatei besteht aus einer vollständigen ECharts-Option plus einem `$tpl`-Block:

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

- `content` bildet den Vertrag: **die Pfade, deren Werte in die URL gehören**. Der Editor schreibt sie immer aus, damit ein aus dieser Vorlage erzeugter Link seinen eigenen Titel, seine Kategorien, Reihennamen und Werte mitbringt.
- Eine Stilebene ist eine flache Zuordnung von Pfaden zu Werten, die über die Basisvorlage gelegt wird.
- `npm run templates` erzeugt die gebündelte Kopie und `index.tsv` neu; `npm run templates:check` schlägt fehl, wenn sie veraltet sind.

Öffne anschließend einen Pull Request. Wenn deine Vorlage auch auf der Website gelistet werden soll, erwähne es kurz im PR — die Galerie liest denselben Index.

## 6. Wo alles zu finden ist

- **Die Website** — <https://www.x-cmd.com/draw> — Editor, Galerie und Vorlagenauswahl.
- **Die Dokumentation** — <https://www.x-cmd.com/draw/docs/> — diese Seite und ihre Nachbarn.
- **Das Konzept aus Sicht des Links** — <https://datalink.ac> — dieselbe Idee, formuliert als „Daten im Link als Kontext für Agenten, als Bild für Menschen“.
- **Das Repository** — <https://github.com/x-cmd/draw> — die Bibliothek, die Vorlagen, der Skill.
