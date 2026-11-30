---
x-title: Ablaufdiagramm — Mermaid-Quelle rein, Diagramm raus
x-desc: 'Ablaufdiagramm von x-cmd/draw (`/draw/mermaid`). Mermaid-Syntax hinein, SVG heraus. Parameter: `m=` Quelle, `t=` Stil (mono/soft), `title=`, `w=/h=`.'
x-sidebar: Ablaufdiagramm
x-keywords: Ablaufdiagramm, 流程图, mermaid, draw, svg, Entscheidungsbaum, Diagramm
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Ablaufdiagramm von draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 03-mermaid'
---

# Ablaufdiagramm — Mermaid-Quelle rein, Diagramm raus

Das Diagramm wird in Mermaid-Syntax geschrieben und die Engine zeichnet es — kein Browser, kein Schritt mit einem Bildschirmfoto, und das Ergebnis ist dieselbe SVG-Maschinerie wie bei jedem anderen Diagramm.

## Beispiele (was Sie sehen, gibt die URL; zum Erkunden klicken)

### Ein Entscheidungsfluss zur Anmeldung

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![Anmeldefluss](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` ist eine Entscheidung, `[Send code]` ein Kasten, `|yes|` eine Kantenbeschriftung.

### Ein Bestellfluss

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![Bestellfluss](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Eine Gruppe von Knoten

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![Gruppe Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Der Block `subgraph` wurde zum Kasten `EDGE` um die beiden Knoten.

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `m=` | die Mermaid-Quelle | — |
| `t=` | Stil: `mono` für Strichzeichnung, `soft` für Pastell | — |
| `title=` | Titel des Diagramms | — |
| `w=` / `h=` | Mindestbreite / Mindesthöhe | natürliche Größe |
| `v=` | die Antwort auf eine Version einfrieren | die neueste |

## 2. Welche Diagramme unterstützt werden

Ein Eingang, verteilt nach dem ersten Schlüsselwort der Quelle — jede Familie wird in die Parameter der passenden draw-Art übersetzt und von deren Engine gezeichnet (Stile, Interaktion, PNG und Zwischenspeicher sind überall dieselben):

| erstes Schlüsselwort | gezeichnet als |
|---|---|
| `graph` / `flowchart` | Ablaufdiagramm (Knotenformen, Kanten, subgraph-Grenzen) |
| `gantt` | [Gantt-Diagramm](../../6-schedule/01-gantt) |
| `sequenceDiagram` | Sequenzdiagramm (Teilnehmer, Nachrichten, Kästen alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | Zustandsdiagramm (Zustände, Übergänge, `[*]` Anfang/Ende, zusammengesetzte Zustände) |
| `erDiagram` | ER-Diagramm (Feldtabellen, PK/FK, Krähenfüße 1:N) |
| `classDiagram` | Klassendiagramm (Mitgliedstabellen, Sichtbarkeit, hohle Dreiecke für extends/implements) |
| `mindmap` | Gedankenkarte (eingerückter Baum) |
| `pie` | Kreisdiagramm |
| `sankey-beta` | Sankey-Diagramm |
| `quadrantChart` | Quadrantendiagramm |
| `xychart-beta` | Balken- / Liniendiagramm |
| `radar-beta` | Netzdiagramm |
| `timeline` | Zeitstrahl (Abschnitte + Ereignisse) |
| `journey` | Nutzerreise (Abschnitte + Aufgaben + Zufriedenheit) |
| `gitGraph` | Git-Graph (Commits, Zweige, Zusammenführungen, Marken) |
| `kanban` | Kanban-Tafel (Spalten + Karten) |
| `block-beta` | Blockdiagramm (Gitter, Gruppen, Pfeile) |
| `packet-beta` | Paketdiagramm (Bitfeld-Gitter) |
| `requirementDiagram` | Anforderungsdiagramm (Kästen + satisfies/verifies) |
| `C4Context` und Verwandte | C4 Kontext / Container / Komponente / Dynamik / Bereitstellung |

Für Ablaufdiagramme ist die Teilmenge diese:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — die Richtung. `LR` läuft von links nach rechts, `TD` von oben nach unten. `RL` und `BT` gehen auch.
- **Knotenformen** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Kanten** — `-->` für einen Pfeil, `---` für eine einfache Linie, `-.->` punktiert, `==>` dick. `-->|label|` setzt Text auf die Kante.
- **Teilgraphen** — `subgraph Name … end` wird eine Grenzgruppe um die Knoten darin.

Bei Sequenzdiagrammen: `participant` / `actor` erklären die Parteien, `->>` und `-->>` zeichnen Nachrichten (eine gestrichelte ist eine Antwort), und `alt` / `else` / `loop` / `opt` / `par` / `break` werden Verzweigungskästen. `note`, `autonumber` und `activate` werden vorerst ignoriert.

Damit sind die Diagrammfamilien von mermaid v12 abgedeckt (nur die seltenen `treemap`, `zenuml` und `info` fehlen noch — sie scheitern mit einer 400, statt etwas Falsches zu zeichnen).

## 3. Stolpersteine

- **Die Quelle gehört URL-kodiert in `m=`** — `>` wird `%3E`, ein Leerzeichen `%20`, ein Zeilenumbruch `%0A`. Ein rohes `&` in der Quelle spaltet den Parameter.
- **Das erste Schlüsselwort wählt das Diagramm** — was die erste Zeile sagt, wird gezeichnet; eine unbekannte Familie ist eine 400 mit der Liste der unterstützten.
- **Ein Block `subgraph` ist eine Gruppe** — die Knoten darin werden gemeinsam eingerahmt, Kanten inklusive; eine Kante, die den Block verlässt, zählt weiter zu ihm.
- **Die Formsyntax ist streng** — `{…}` für eine Raute, `[(…)]` für einen Zylinder; eine verirrte Klammer ändert die Form oder die Zerlegung.

## 4. Verwandtes

Dieselbe Engine zeichnet das [Architekturdiagramm](../01-archmap) — wollen Sie die Kästen selbst auf ein Gitter setzen, schreiben Sie `n=` / `e=` statt Mermaid.
