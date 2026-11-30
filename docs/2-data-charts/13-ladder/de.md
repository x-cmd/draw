---
x-title: Leiter und Schmetterlingsleiter — zwei Modelle je Zeile
x-desc: 'Die Leiter (type=ladder) und die Schmetterlingsleiter (type=butterfly-ladder) in x-cmd/draw: zwei Modelle je Zeile, Stufen (S/A/B/C) fassen aufeinanderfolgende Zeilen. Die Daten können in einer Datei leben (src=), damit tausend Zeilen die URL nicht sprengen.'
x-sidebar: Leiter
x-keywords: Leiter, Schmetterlingsleiter, Stufe, Hardware-Rangliste, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Leiter und Schmetterlingsleiter — zwei Modelle je Zeile'
      inLanguage: 'de'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Leiter und Schmetterlingsleiter — zwei Modelle je Zeile

## Zwei Diagramme

| Diagramm | Form | wann |
|---|---|---|
| **Leiter** `type=ladder` | eine Seite, gereiht | die Rangliste eines Herstellers (GPUs, CPUs) |
| **Schmetterlingsleiter** `type=butterfly-ladder` | beide Flügel bilden eine Leiter | zwei Hersteller gegeneinander (NVIDIA gegen AMD/Intel) |

Der Unterschied zu `type=butterfly`: butterfly ist ein **allgemeines** Diagramm mit zwei Reihen (Bevölkerungspyramiden, „an gegen aus“ nach Alter) und beide Seiten **teilen sich einen Satz Zeilenbeschriftungen**. Eine Leiter braucht **zwei Modelle je Zeile** und kann **gestuft** sein — das ist eine andere Semantik und eine andere Art zu lesen.

## Das Datenmodell: jede Seite ist eine Liste aus Name und Wert

Namen und Werte leben nicht mehr getrennt (das alte `labels=` war ein paralleles Feld, eine Zeile zeigte also nur einen Namen):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` sind bei jedem Eintrag Pflicht, `tier` ist optional
- Es gibt auch eine Kurzform (Namen und Werte kommagetrennt; Kommas in Namen vermeiden):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Stufen: eine Eigenschaft der Zeile

`tier` gehört nicht zum Namen — Zeilen derselben Stufe **sitzen beieinander**, zwischen den Stufen läuft eine Trennlinie, und der Stufenname (S / A / B / C) steht in der Spalte links.

Man liest also „zuerst die Stufe, dann wer darin stärker ist“.

## Die Ordnung ist global, teilt sich aber in zwei Gruppen

Die Karten beider Flügel bilden **eine Leiter** — **insgesamt** nach Stärke sortiert, nicht zwei getrennte Ranglisten:

| `match=` | wie sortiert | was man liest |
|---|---|---|
| `rank` (Vorgabe) | **voll versetzt**: eine Leiter, der Stärkste zuerst; **jede Zeile hält eine einzige Karte**, auf ihrer eigenen Seite, die andere Seite leer | eine Leiter, die man von oben nach unten abliest |
| `value` | **gepaart**: jede Karte rechts wird in die Zeile **gehoben**, deren linke Karte gerade stärker ist (`left[n] >= right > left[n+1]`); die rechte Seite bleibt in ihrer Reihenfolge | „diese beiden sind ungefähr gleich — welche ist schneller?“ |
| `tier` | **nach Stufe**: zuerst wird alles insgesamt sortiert, dann der rechte Flügel **Block für Block** gehoben, sodass Karten derselben Stufe eine Zeile teilen; ein Block hat so viele Zeilen wie seine längere Seite, also **kann jeder Flügel Lücken lassen** | „gleiche Stufe nebeneinander — und wo ein Flügel nichts hat, bleibt die Zeile leer“ |

| `ticks=` | welche Skalenlinien gezeichnet werden (`1000,2000,3000`); ohne Angabe werden sie gewählt | wo die Zahlen stehen |
| `stripbrand=1` | die Marke aus den Namen nehmen (`GeForce RTX 5090` → `RTX 5090`) — die Farbe sagt schon NVIDIA | kürzere Namen |
| `color=` | die Farbe einer Seite (oder einer einzelnen Karte); standardmäßig entscheidet der Name: **NVIDIA grün, AMD rot, Intel blau** | Markenfarben |

Im Modus `rank` **teilen sich die Flügel eine Skala**, deshalb sind ihre Längen über die Flügel hinweg vergleichbar.

## Daten in einer Datei: `src=`

Eine Leiter kann tausend Zeilen haben — zu viel für eine URL (Browser kappen bei ein paar tausend Zeichen, Proxys bei ein paar KB). Die Spezifikation kann also in einer JSON-Datei leben und die URL trägt nur den Link:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

Dieselben Regeln wie `?src=` bei onepage: GitHub-Blob-Links werden automatisch zu raw; Loopback- und private Adressen werden abgelehnt; höchstens 1MB.

## Verwandt

- [Schmetterlingsdiagramm](../11-butterfly/en.md) — das allgemeine Diagramm mit zwei Reihen
- [waagerechter Balken](../03-hbar/en.md) — eine Rangliste von einer Seite
