---
x-title: Gantt-Diagramm — ein Plan in ein paar Zeilen
x-desc: 'Gantt-Diagramm von x-cmd/draw (`/draw/gantt`). Der Plan wird als Text geschrieben: Abschnitte, Aufgaben, Dauern, Abhängigkeiten. Parameter: Quelle `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: Gantt-Diagramm
x-keywords: 'Gantt-Diagramm, Projektplan, draw, svg, Sprintplan, Meilenstein'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Gantt-Diagramm'
      inLanguage: 'de'
      about: 'x-cmd/draw 01-gantt'
---

# Gantt-Diagramm — ein Plan in ein paar Zeilen

Den Plan schreibst du als Text: Abschnitte, Aufgaben, Dauern und Abhängigkeiten. Die Engine macht daraus ein Diagramm.

## Beispiele (was du siehst, liefert die URL; Klick öffnet explore)

### Ein Sprintplan

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Sprintplan](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` ist fertig, `Build` ist aktiv und beginnt in dem Moment, in dem `a1` endet, `Ship` ist ein Meilenstein, und `Regression` ist der kritische Pfad.

### Ein Veröffentlichungsplan über zwei Abschnitte

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Veröffentlichungsplan](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
| --- | --- | --- |
| `m=` | die Gantt-Quelle | — |
| `scale=` | Zeitachse: `day`, `week` oder `month` | automatisch |
| `t=` | Skin (Farbfamilie) | — |
| `title=` | Diagrammtitel | — |
| `w=` / `h=` | Mindestbreite / -höhe | natürliche Größe |
| `v=` | die Antwort auf eine Version einfrieren | neueste |

## 2. Das Quellformat

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — verstanden wird nur `YYYY-MM-DD`. Ein anderes Format wird ignoriert; die Daten selbst müssen `YYYY-MM-DD` bleiben.
- **`section <name>`** — ein Band von Aufgaben im Diagramm.
- **Eine Aufgabenzeile** — `Name :status, id, start, duration`. Alles nach dem Doppelpunkt ist optional, außer der Aufgabe selbst.

| Teil | Bedeutung |
| --- | --- |
| Status | `done`, `active`, `crit` (oder `critical`), `milestone` |
| Kennung | der Name, mit dem andere Aufgaben darauf verweisen |
| Start | ein Datum (`2026-11-01`) oder `after <id>`, damit sie startet, wenn jene Aufgabe endet |
| Dauer | `3d`, `2w`, `8h` — oder ein Enddatum |

Die Reihenfolge der Flags und der Kennung ist frei, und du kannst hinter dem Doppelpunkt auch einen Fertigstellungsgrad setzen:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Fallstricke

- **Die Quelle steht URL-kodiert in `m=`** — Zeilenumbrüche werden zu `%0A` und Leerzeichen zu `%20`; ein rohes `&` oder `,` im Aufgabennamen bricht das Einlesen.
- **Aufgabenkennungen müssen eindeutig sein** — `after <id>` meint eine früher definierte Aufgabe.
- **Ein `milestone` hat die Länge null** — schreibe `0d`.
- **Nur Daten `YYYY-MM-DD` werden gelesen** — alles andere ist ein 400, keine Schätzung.
- **Auf eine Aufgabe ohne Kennung kann sich nichts beziehen** — sie wird trotzdem gezeichnet, sie hat nur keinen Namen, auf den man zeigen kann.

## 4. Verwandt

Dieselbe Engine zeichnet eine Mermaid-Quelle `gantt`, die an [den Flussdiagramm-Endpunkt](../../5-architecture/03-mermaid) geht.
