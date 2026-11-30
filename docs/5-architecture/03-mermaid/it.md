---
x-title: Diagramma di flusso — sorgente Mermaid dentro, diagramma fuori
x-desc: 'Diagramma di flusso di x-cmd/draw (`/draw/mermaid`). Sintassi Mermaid dentro, SVG fuori. Parametri: `m=` sorgente, `t=` stile (mono/soft), `title=`, `w=/h=`.'
x-sidebar: diagramma di flusso
x-keywords: diagramma di flusso, 流程图, mermaid, draw, svg, albero decisionale, diagramma
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramma di flusso di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 03-mermaid'
---

# Diagramma di flusso — sorgente Mermaid dentro, diagramma fuori

Il diagramma si scrive in sintassi Mermaid e il motore lo disegna — niente browser, niente passaggio di cattura dello schermo, e il risultato è la stessa macchina SVG di ogni altro grafico.

## Esempi (ciò che si vede è ciò che l'URL dà; cliccare per esplorare)

### Un flusso di decisione per l'accesso

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![flusso di accesso](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` è una decisione, `[Send code]` una scatola, `|yes|` un'etichetta d'arco.

### Un flusso d'ordine

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![flusso d'ordine](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Un gruppo di nodi

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![gruppo Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Il blocco `subgraph` è diventato la scatola `EDGE` attorno ai due nodi.

## 1. Parametri

| parametro | significato | predefinito |
|---|---|---|
| `m=` | la sorgente Mermaid | — |
| `t=` | stile: `mono` per il tratto, `soft` per il pastello | — |
| `title=` | titolo del diagramma | — |
| `w=` / `h=` | larghezza / altezza minime | dimensione naturale |
| `v=` | congelare la risposta su una versione | la più recente |

## 2. Quali diagrammi sono supportati

Un ingresso, smistato dalla prima parola chiave della sorgente — ogni famiglia è tradotta nei parametri del tipo draw corrispondente e disegnata da quel motore (stili, interattività, PNG e cache sono gli stessi):

| prima parola chiave | disegnato come |
|---|---|
| `graph` / `flowchart` | diagramma di flusso (forme dei nodi, archi, confini di subgraph) |
| `gantt` | [diagramma di Gantt](../../6-schedule/01-gantt) |
| `sequenceDiagram` | diagramma di sequenza (partecipanti, messaggi, scatole alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | diagramma di stati (stati, transizioni, `[*]` inizio/fine, stati composti) |
| `erDiagram` | diagramma ER (tabelle di campi, PK/FK, zampe di corvo 1:N) |
| `classDiagram` | diagramma delle classi (tabelle dei membri, visibilità, triangoli vuoti per extends/implements) |
| `mindmap` | mappa mentale (albero rientrato) |
| `pie` | grafico a torta |
| `sankey-beta` | diagramma sankey |
| `quadrantChart` | grafico a quadranti |
| `xychart-beta` | grafico a barre / linee |
| `radar-beta` | grafico radar |
| `timeline` | linea del tempo (sezioni + eventi) |
| `journey` | percorso dell'utente (sezioni + compiti + soddisfazione) |
| `gitGraph` | grafo git (commit, rami, unioni, etichette) |
| `kanban` | bacheca kanban (colonne + schede) |
| `block-beta` | diagramma a blocchi (griglia, gruppi, frecce) |
| `packet-beta` | diagramma di pacchetto (griglia di campi di bit) |
| `requirementDiagram` | diagramma dei requisiti (scatole + satisfies/verifies) |
| `C4Context` e affini | C4 contesto / contenitore / componente / dinamico / distribuzione |

Per i diagrammi di flusso il sottoinsieme è questo:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — la direzione. `LR` va da sinistra a destra, `TD` dall'alto in basso. `RL` e `BT` funzionano anch'essi.
- **Forme dei nodi** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Archi** — `-->` per una freccia, `---` per una linea semplice, `-.->` punteggiato, `==>` spesso. `-->|label|` mette testo sull'arco.
- **Sottografi** — `subgraph Name … end` diventa un gruppo di confine attorno ai nodi interni.

Per i diagrammi di sequenza: `participant` / `actor` dichiarano le parti, `->>` e `-->>` disegnano i messaggi (uno tratteggiato è una risposta), e `alt` / `else` / `loop` / `opt` / `par` / `break` diventano scatole di ramo. `note`, `autonumber` e `activate` per ora sono ignorati.

Così sono coperte le famiglie di diagrammi di mermaid v12 (mancano solo i rari `treemap`, `zenuml` e `info` — falliscono con un 400 invece di disegnare qualcosa di sbagliato).

## 3. Trabocchetti

- **La sorgente va in `m=` codificata per l'URL** — `>` diventa `%3E`, uno spazio `%20`, un a capo `%0A`. Un `&` grezzo nella sorgente spezza il parametro.
- **La prima parola chiave sceglie il diagramma** — ciò che dice la prima riga è ciò che viene disegnato; una famiglia sconosciuta è un 400 con l'elenco di quelle supportate.
- **Un blocco `subgraph` è un gruppo** — i nodi dentro sono incorniciati insieme, archi compresi; un arco che esce dal blocco conta ancora come suo.
- **La sintassi delle forme è stretta** — `{…}` per un rombo, `[(…)]` per un cilindro; una parentesi di troppo cambia la forma o l'analisi.

## 4. Correlati

Lo stesso motore disegna il [diagramma di architettura](../01-archmap) — per disporre da soli le scatole su una griglia, scrivete `n=` / `e=` invece di Mermaid.
