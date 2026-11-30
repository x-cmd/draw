---
x-title: Diagramă de flux — sursa Mermaid intră, diagrama iese
x-desc: 'Diagramă de flux x-cmd/draw (`/draw/mermaid`). Sintaxă Mermaid înăuntru, SVG în afară. Parametri: `m=` sursă, `t=` stil (mono/soft), `title=`, `w=/h=`.'
x-sidebar: diagramă de flux
x-keywords: diagramă de flux, 流程图, mermaid, draw, svg, arbore de decizie, diagramă
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramă de flux draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 03-mermaid'
---

# Diagramă de flux — sursa Mermaid intră, diagrama iese

Diagrama se scrie în sintaxa Mermaid, iar motorul o desenează — fără navigator, fără pas de captură de ecran, iar rezultatul este aceeași mecanică SVG ca la orice alt grafic.

## Exemple (ce se vede este ce dă URL-ul; clic pentru a explora)

### Un flux de decizie la autentificare

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![flux de autentificare](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` este o decizie, `[Send code]` o casetă, `|yes|` o etichetă de muchie.

### Un flux de comandă

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![flux de comandă](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Un grup de noduri

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![grupul Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Blocul `subgraph` a devenit caseta `EDGE` în jurul celor două noduri.

## 1. Parametri

| parametru | sens | implicit |
|---|---|---|
| `m=` | sursa Mermaid | — |
| `t=` | stil: `mono` pentru desen în linii, `soft` pentru pastel | — |
| `title=` | titlul diagramei | — |
| `w=` / `h=` | lățime / înălțime minime | mărime naturală |
| `v=` | a îngheța răspunsul pe o versiune | cea mai recentă |

## 2. Ce diagrame sunt acceptate

O singură intrare, trimisă după primul cuvânt-cheie al sursei — fiecare familie este tradusă în parametrii tipului draw potrivit și desenată de acel motor (stilurile, interactivitatea, PNG și cache-ul sunt aceleași peste tot):

| primul cuvânt-cheie | desenat ca |
|---|---|
| `graph` / `flowchart` | diagramă de flux (forme de noduri, muchii, limite de subgraph) |
| `gantt` | [diagramă Gantt](../../6-schedule/01-gantt) |
| `sequenceDiagram` | diagramă de secvență (participanți, mesaje, casete alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | diagramă de stări (stări, tranziții, `[*]` început/sfârșit, stări compuse) |
| `erDiagram` | diagramă ER (tabele de câmpuri, PK/FK, labe de cioară 1:N) |
| `classDiagram` | diagramă de clase (tabele de membri, vizibilitate, triunghiuri goale pentru extends/implements) |
| `mindmap` | hartă mentală (arbore indentat) |
| `pie` | diagramă disc |
| `sankey-beta` | diagramă sankey |
| `quadrantChart` | diagramă de cadrane |
| `xychart-beta` | diagramă cu bare / linii |
| `radar-beta` | diagramă radar |
| `timeline` | cronologie (secțiuni + evenimente) |
| `journey` | parcursul utilizatorului (secțiuni + sarcini + satisfacție) |
| `gitGraph` | graf git (commit-uri, ramuri, îmbinări, etichete) |
| `kanban` | tablă kanban (coloane + cărți) |
| `block-beta` | diagramă de blocuri (grilă, grupuri, săgeți) |
| `packet-beta` | diagramă de pachet (grilă de câmpuri de biți) |
| `requirementDiagram` | diagramă de cerințe (casete + satisfies/verifies) |
| `C4Context` și înruditele | C4 context / container / componentă / dinamic / desfășurare |

Pentru diagramele de flux, submulțimea este:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — direcția. `LR` merge de la stânga la dreapta, `TD` de sus în jos. `RL` și `BT` merg și ele.
- **Forme de noduri** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Muchii** — `-->` pentru o săgeată, `---` pentru o linie simplă, `-.->` punctată, `==>` groasă. `-->|label|` pune text pe muchie.
- **Subgrafuri** — `subgraph Name … end` devine un grup de frontieră în jurul nodurilor din interior.

La diagramele de secvență: `participant` / `actor` declară părțile, `->>` și `-->>` desenează mesaje (cel întrerupt este un răspuns), iar `alt` / `else` / `loop` / `opt` / `par` / `break` devin casete de ramură. `note`, `autonumber` și `activate` sunt ignorate deocamdată.

Asta acoperă familiile de diagrame din mermaid v12 (lipsesc doar rarele `treemap`, `zenuml` și `info` — ele eșuează cu 400, în loc să deseneze ceva greșit).

## 3. Capcane

- **Sursa intră în `m=` codificată pentru URL** — `>` devine `%3E`, un spațiu `%20`, un rând nou `%0A`. Un `&` crud în sursă taie parametrul.
- **Primul cuvânt-cheie alege diagrama** — se desenează ce spune primul rând; o familie necunoscută este un 400 cu lista celor acceptate atașată.
- **Un bloc `subgraph` este un grup** — nodurile din interior sunt încadrate împreună, cu muchiile; o muchie care iese din bloc tot îi aparține.
- **Sintaxa formelor este strictă** — `{…}` pentru un romb, `[(…)]` pentru un cilindru; o paranteză rătăcită schimbă forma sau analiza.

## 4. Înrudite

Același motor desenează [diagrama de arhitectură](../01-archmap) — pentru a așeza singur casetele pe o grilă, se scrie `n=` / `e=` în loc de Mermaid.
