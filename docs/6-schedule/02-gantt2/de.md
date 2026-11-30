---
x-title: Gantt-Diagramm v2 — dieselbe Quelle, ein anderes Gesicht
x-desc: 'Gantt-Diagramm v2 von x-cmd/draw (`/draw/gantt2`). Dieselbe Mermaid-Gantt-Quelle wie `/draw/gantt`, im Stil des Architekturdiagramms gezeichnet: Balken nach Status gefärbt, eine Plakette je Zeile, eine Legende darunter.'
x-sidebar: Gantt-Diagramm v2
x-keywords: Gantt-Diagramm, 甘特图, draw, svg, Projektplan, Meilenstein
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Gantt-Diagramm v2 von draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 02-gantt2'
---

# Gantt-Diagramm v2 — dieselbe Quelle, ein anderes Gesicht

`/draw/gantt2` nimmt **genau dieselbe Eingabe** wie `/draw/gantt` — eine Mermaid-Gantt-Quelle in `m=` — und zeichnet sie im Stil des Architekturdiagramms: Balken nach Status gefärbt, eine Plakette in jeder Zeile, eine Legende darunter.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `m=` | die Gantt-Quelle | — |
| `scale=` | Zeitachse: `day`, `week` oder `month` | automatisch |
| `t=` | Erscheinung (Farbfamilie) | — |
| `title=` | Titel des Diagramms | — |
| `w=` / `h=` | Größe der Zeichenfläche | natürliche Größe |

## 2. Was sich von `/draw/gantt` unterscheidet

Dieselbe Quelle, dieselben Aufgaben, dieselben Daten. Was sich geändert hat:

- **Die Balken sind nach Status gefärbt** — done, active, critical — statt in neutralem Grau, damit der Zustand des Plans auf einen Blick lesbar ist.
- **Jede Zeile trägt eine Plakette** — `D` `A` `C` `M` — dieselbe Plakette, die das Architekturdiagramm auf einen Knoten setzt.
- **Die Legende zählt die Status**, so wie die Legende des Architekturdiagramms die Knotentypen zählt.

Das alte `/draw/gantt` ist unangetastet und behält sein eigenes Aussehen.

## 3. Stolpersteine

- **Die Quelle ist dieselbe wie bei der alten Adresse** — wenn sie dort funktionierte, funktioniert sie hier.
- **Nur Daten im Format `YYYY-MM-DD` werden gelesen** — dieselbe Regel wie zuvor.
- **Ein `+` im Aufgabennamen muss kodiert werden** (`%2B`) — in einer Abfrage steht ein nacktes `+` für ein Leerzeichen.
