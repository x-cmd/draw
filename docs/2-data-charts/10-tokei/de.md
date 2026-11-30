---
x-title: Codezusammensetzung — die Zahlen von tokei als Diagramm
x-desc: 'Codezusammensetzung von x-cmd/draw (`/draw/tokei`). Nimmt das JSON von `tokei --output json` und zeichnet je Sprache eine gestapelte Säule: Code, Kommentare, Leerzeilen. Parameter: `d=` das tokei-JSON, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: Codezusammensetzung
x-keywords: Codezusammensetzung, tokei, draw, svg, Repository-Statistik, Sprachstatistik
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Diagramm der Codezusammensetzung in draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 10-tokei'
---

# Codezusammensetzung — die Zahlen von tokei als Diagramm

`/draw/tokei` nimmt das JSON, das `tokei --output json` ausgibt, und zeichnet es:
eine Säule je Sprache, geteilt in **Code**, **Kommentare** und **Leerzeilen**.

## Beispiele (die URL liefert, was Sie sehen; Klick öffnet die Ansicht)

### Die Sprachen eines Repositorys

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Codezusammensetzung](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Dasselbe Bild über den gewöhnlichen Balken-Endpoint — `stack=1` und drei Serien:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Codezusammensetzung · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Vier Arten, es anzuordnen

`?layout=` wählt die Form. Voreingestellt ist die gestapelte Säule; die anderen drei
breiten die Daten so aus wie ein [Schmetterlingsdiagramm](../11-butterfly/en.md).

| `layout=` | was Sie bekommen |
|---|---|
| `bar` (Voreinstellung) | eine gestapelte Säule je Sprache — Code, Kommentare, Leerzeilen — und, wenn die Eingabe Dateizahlen hat, eine **Dateilinie auf einer eigenen rechten Achse** (Dateien und Zeilen sind nicht dasselbe Maß; eine Achse würde lügen) |
| `butterfly` | Code links, Kommentare + Leerzeilen rechts (eine Skala, damit die Längen vergleichbar sind), Dateien als Linie über der linken Seite |
| `files` | Dateizahlen links, die drei Zeilenzahlen rechts — zwei Skalen, weil die Einheiten verschieden sind |
| `tb` | dieselben Daten aufrecht: die Balken wachsen nach oben und unten statt nach links und rechts |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Zwei Arten, die Zahlen zu übergeben

**Die kurze — `langs=`, und die, die wir empfehlen:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Jeder Eintrag ist `Sprache:Code:Kommentare:Leerzeilen[:Dateien]`, durch Kommas getrennt;
die letzten drei dürfen fehlen. Sie ist etwa achtmal kürzer als die JSON-Form,
und ein Mensch — oder ein Agent — liest sie, ohne etwas zu entescapen. Die
optionale vierte Zahl ist die **Dateizahl**, die die Dateilinie und das Layout `files` zeichnen.

**Die maschinelle — `d=`, das JSON, das `tokei --output json` ausgibt:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Beide ergeben dasselbe Bild. Die JSON-Form nimmt tokeis eigene Ausgabe wörtlich,
samt Dateidetail: die Anzahl der `reports`-Einträge ist die Dateizahl,
ein voller tokei-Lauf liefert die Dateilinie also umsonst. Die Property-Form gehört in ein README.

## 3. Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `langs=` | die Kurzform: `Lang:code:comments:blanks[:files]`, kommagetrennt | — |
| `layout=` | `bar` (Voreinstellung), `butterfly`, `files` oder `tb` | `bar` |
| `d=` | die JSON-Form (tokeis eigene Ausgabe oder eine gekürzte Teilmenge) | — |
| `title=` | Diagrammtitel | — |
| `unit=` | Einheit neben den Werten | — |
| `w=` / `h=` | Größe der Zeichenfläche | 760 × 440 |
| `t=` | Erscheinungsbild (die Balkenfamilien) | — |
| `scheme=` | `dark` / `light` | automatisch |

## 4. Die Eingabe

`tokei --output json` gibt je Sprache ein Objekt aus:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

Die ganze Ausgabe funktioniert — `reports` und `children` je Datei werden gelesen und
ignoriert, verwendet werden nur die drei Summen je Sprache. Ein gekürztes Objekt mit
nur diesen drei Zahlen je Sprache funktioniert ebenfalls, und das wollen Sie,
wenn die URL kurz bleiben muss.

Zwei Dinge erledigt der Endpoint für Sie:

- die Zeile `Total`, die tokei anhängt, wird **nicht** als Säule gezeichnet;
- die Sprachen werden nach ihrer Summe sortiert, **die größte zuerst**.

## 5. POST direkt aus tokei

Der Body eines POST ist das JSON, also ist das Ganze eine Pipe:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Nur das, was der PR geändert hat

Bei einem Pull Request lassen Sie tokei über die Dateien laufen, die der Diff berührt:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

und senden das. Das Diagramm zeigt dann den Zuwachs, nicht das ganze Repository —
die Zahl, die eine prüfende Person wirklich will. Derselbe Trick gibt einem
Release sein Diagramm „was sich seit dem letzten Tag geändert hat“.

## 7. Fallstricke

- **Die Eingabe muss tokeis Form haben** — ein Objekt `Sprache → {code, comments, blanks}`. Alles andere ist ein 400, und die Meldung nennt die erwartete Form.
- **Sprachen ohne Inhalt fallen weg** — eine Sprache mit null Code, null Kommentaren und null Leerzeilen bekommt keine Säule.
- **Gezählt werden Zeilen, nicht Bytes** — tokeis `code` ist die Zahl der Codezeilen; das Diagramm sagt nichts über die Dateigröße.
- **`t=` wählt die Farben, nicht die Form** — das Diagramm ist immer eine gestapelte Säule; eine andere Form braucht den gewöhnlichen Endpoint `type=bar`.
