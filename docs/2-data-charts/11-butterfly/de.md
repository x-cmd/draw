---
x-title: 'Schmetterlingsdiagramm — zwei Reihen, Rücken an Rücken'
x-desc: 'Schmetterlingsdiagramm von x-cmd/draw (`/draw?type=butterfly`). Zwei Balkenreihen spiegeln sich um eine gemeinsame Mittelachse, jede Seite kann gestapelt sein, und eine Seite kann eine Linie auf eigener Skala tragen. Parameter: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'Schmetterlingsdiagramm'
x-keywords: 'Schmetterlingsdiagramm, butterfly chart, Tornadodiagramm, Bevölkerungspyramide, divergierendes Balkendiagramm, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw Schmetterlingsdiagramm'
      inLanguage: 'de'
      about: 'x-cmd/draw 11-butterfly'
---

# Schmetterlingsdiagramm — zwei Reihen, Rücken an Rücken

Ein waagerechtes Balkendiagramm beantwortet nur „welcher Balken ist länger“.
Zwei Dinge nebeneinander zu vergleichen heißt zwei Diagramme. Ein
**Schmetterlingsdiagramm** legt beide Reihen Rücken an Rücken um eine
Mittelachse: die Längen sind direkt vergleichbar, und es braucht nur die Hälfte
des Platzes.

Dieselbe Konstruktion heißt draußen auch anders — **Tornadodiagramm**, wenn die
Kategorien nach Größe geordnet sind, **Bevölkerungspyramide** für Alter ×
Geschlecht, und allgemeiner **divergierendes Balkendiagramm** für alles um eine
Null-Linie. draw nennt es Schmetterlingsdiagramm.

## Beispiele (was zu sehen ist, liefert die URL; ein Klick öffnet die interaktive Seite)

### Geöffnet gegen geschlossen, nach Alter

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Zwei Maschinen: Spitzenspeicher gegen Daten auf der Platte

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Bevölkerung nach Alter — dasselbe Diagramm aufrecht

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Balken gegen eine Linie — andere Einheiten, andere Skalen

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Dasselbe Diagramm, vier Erscheinungsbilder — klar / Spur / Teilstriche / beides

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Eigene Namen je Seite (für eine Rangliste)

Standardmäßig teilen sich beide Seiten einen Satz Zeilennamen. Eine Rangliste,
deren linker Flügel NVIDIA-Karten und deren rechter Flügel AMD-Karten zeigt,
braucht **zwei verschiedene Modellnamen pro Zeile** — also bekommt jede Seite
ihre eigenen:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Sobald eine Seite eigene Namen hat, entfällt die gemeinsame Namensspalte — jede
Seite wird an ihrer Außenkante beschriftet. In der JSON-Form sind das
`left.labels` / `right.labels`.

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `labels=` | die Kategorien — Zeilen bei `lr`, Spalten bei `tb` | — |
| `llabels=` | die eigenen Zeilennamen der **linken** Seite (eine Rangliste, in der eine Zeile eine NVIDIA-Karte und eine AMD-Karte ist) | gemeinsame `labels` |
| `rlabels=` | die eigenen Zeilennamen der **rechten** Seite | gemeinsame `labels` |
| `left=` | die erste Reihe: `Name:v,v,v`, oder `name:v,v;name:v,v` zum Stapeln | — |
| `right=` | die zweite Reihe, gleiche Form | — |
| `line=` | eine Linie auf eigener Skala: `Name:v,v,v` | — |
| `lineside=` | in welcher Hälfte die Linie liegt: `left` / `right` | `right` |
| `dir=` | `lr` (Balken nach links und rechts) oder `tb` (Balken nach oben und unten) | `lr` |
| `title=` | Titel des Diagramms | — |
| `unit=` | Einheit, angezeigt in der Legende | — |
| `w=` / `h=` | Größe der Zeichenfläche | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | Stilfamilie: `base` (Vorgabe — klar: keine Spur, keine Teilstriche), `track` (schwache Spur hinter jedem Balken), `grid` (die senkrechten Teilstriche), `scale` (beides) | `base` |
| `d=` | die JSON-Form (unten) | — |

**Die JSON-Form** — für alles, was die Kurzform nicht sagen kann:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

Eine Seite mit mehreren Segmenten nutzt `"segments": [{"name": "code", "values": [...]}, …]`
— sie stapeln sich von der Mitte nach außen.

## 2. Die vier Varianten

Eine Datenform deckt alle ab:

| Variante | so fordert man sie an |
|---|---|
| **schlicht** — zwei Reihen, Rücken an Rücken | `left=` + `right=` |
| **gestapelt** — jede Seite ein Stapel aus Segmenten | `left=code:1,2;comments:3,4` (Semikolon zwischen den Segmenten) |
| **aufrecht** — Kategorien werden zu Spalten | `dir=tb` |
| **Balken gegen eine Linie** — eine Seite ist eine Linie | `line=Name:v,v,v&lineside=right` (und die Balken dieser Seite weglassen) |
| **eine Linie über den Balken** — die Linie hat ihre eigene Skala | `line=…` zusammen mit `left=`/`right=` |

Beide Seiten teilen sich **eine Skala** für die Balken — genau darum geht es,
die Längen sind vergleichbar. Eine Linie bekommt immer **ihre eigene Skala**,
weil ihre Einheit meist eine andere ist.

## 3. Die vier Erscheinungsbilder (`t=`)

Eine Spur und ein Satz Teilstriche sind beides „leere Dinge“: der Teil der Spur,
den der Balken nicht erreicht, ist grau, und die Teilstriche tragen keine Zahlen.
Wer liest, hält das Grau für einen Teil der Daten und die Linien für übrig
gebliebenes Gerüst. Deshalb ist die **Vorgabe klar** — Balken, der Wert am Ende
jedes Balkens und eine Legende:

| `t=` | Aussehen | wann |
|---|---|---|
| `base` (Vorgabe) | keine Spur, keine Teilstriche | der Normalfall |
| `track` | fügt eine schwache Spur hinter jedem Balken hinzu | um zu zeigen, wie weit diese Seite reichen könnte |
| `grid` | fügt die senkrechten Teilstriche auf beiden Seiten hinzu | um die Abstände der Skala zu zeigen |
| `scale` | Spur + Teilstriche | das volle Erscheinungsbild „das ist ein Lineal“ |

Die Werte stehen ohnehin am Ende jedes Balkens. Spur und Linien wegzulassen
**verliert also keine Information** — die Balken allein bleiben lesbar.

## 4. In der Explore-Ansicht

`/draw/explore?type=butterfly&…` zeigt das Diagramm und seine Parameter als
bearbeitbare Tabelle: eine Zeile je Kategorie, eine Spalte je Segment. Ein
geänderter Wert zeichnet das Diagramm neu; die URL folgt mit.

## 5. Stolpersteine

- **Die Einheit gehört in die Legende, nicht auf die Achse.** `left=peak memory (GB):…` statt `unit=GB`: wer unter einer Achse „1k“ findet, kann nicht wissen, dass damit Megabyte gemeint sind. Die Legende ist der einzige Ort, den man anschaut.
- **Beide Seiten teilen die Balkenskala.** Steht eine Seite in GB und die andere in Byte, lügt das Bild. Zuerst umrechnen, oder die zweite Zahl auf eine Linie legen.
- **`+` in einer URL ist ein Leerzeichen.** Ein Name, der mit einem Plus beginnt, muss `%2B` geschrieben werden.
- **Die Namen sind das, was verglichen wird.** `Opened` und `Closed` schlagen `Reihe A` und `Reihe B`.
