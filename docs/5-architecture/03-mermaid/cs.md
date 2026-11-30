---
x-title: Vývojový diagram — zdroj Mermaid dovnitř, diagram ven
x-desc: 'Vývojový diagram x-cmd/draw (`/draw/mermaid`). Syntaxe Mermaid dovnitř, SVG ven. Parametry: `m=` zdroj, `t=` styl (mono/soft), `title=`, `w=/h=`.'
x-sidebar: vývojový diagram
x-keywords: vývojový diagram, 流程图, mermaid, draw, svg, rozhodovací strom, diagram
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'vývojový diagram draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 03-mermaid'
---

# Vývojový diagram — zdroj Mermaid dovnitř, diagram ven

Diagram se píše syntaxí Mermaid a engine ho nakreslí — bez prohlížeče, bez kroku se snímkem obrazovky, a výsledek je stejná mašinerie SVG jako u každého jiného grafu.

## Příklady (co vidíte, to URL dává; kliknutím prozkoumáte)

### Rozhodovací tok přihlášení

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![tok přihlášení](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` je rozhodnutí, `[Send code]` rámeček, `|yes|` popisek hrany.

### Tok objednávky

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![tok objednávky](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Skupina uzlů

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![skupina Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Blok `subgraph` se stal rámečkem `EDGE` kolem dvou uzlů.

## 1. Parametry

| parametr | význam | výchozí |
|---|---|---|
| `m=` | zdroj Mermaid | — |
| `t=` | styl: `mono` pro čárovou kresbu, `soft` pro pastel | — |
| `title=` | název diagramu | — |
| `w=` / `h=` | nejmenší šířka / výška | přirozená velikost |
| `v=` | zmrazit odpověď na verzi | nejnovější |

## 2. Které diagramy jsou podporovány

Jeden vstup, rozdělený podle prvního klíčového slova zdroje — každá rodina se převede na parametry odpovídajícího druhu draw a vykreslí tím enginem (styly, interaktivita, PNG a mezipaměť jsou všude stejné):

| první klíčové slovo | nakreslí se jako |
|---|---|
| `graph` / `flowchart` | vývojový diagram (tvary uzlů, hrany, hranice subgraph) |
| `gantt` | [Ganttův diagram](../../6-schedule/01-gantt) |
| `sequenceDiagram` | sekvenční diagram (účastníci, zprávy, rámečky alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | stavový diagram (stavy, přechody, `[*]` začátek/konec, složené stavy) |
| `erDiagram` | ER diagram (tabulky polí, PK/FK, vraní nohy 1:N) |
| `classDiagram` | diagram tříd (tabulky členů, viditelnost, duté trojúhelníky pro extends/implements) |
| `mindmap` | myšlenková mapa (odsazený strom) |
| `pie` | koláčový graf |
| `sankey-beta` | diagram sankey |
| `quadrantChart` | kvadrantový graf |
| `xychart-beta` | sloupcový / spojnicový graf |
| `radar-beta` | radarový graf |
| `timeline` | časová osa (úseky + události) |
| `journey` | cesta uživatele (úseky + úkoly + spokojenost) |
| `gitGraph` | graf git (commity, větve, sloučení, značky) |
| `kanban` | tabule kanban (sloupce + karty) |
| `block-beta` | blokový diagram (mřížka, skupiny, šipky) |
| `packet-beta` | diagram paketu (mřížka bitových polí) |
| `requirementDiagram` | diagram požadavků (rámečky + satisfies/verifies) |
| `C4Context` a příbuzné | C4 kontext / kontejner / komponenta / dynamika / nasazení |

U vývojových diagramů je podmnožina tato:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — směr. `LR` běží zleva doprava, `TD` shora dolů. `RL` a `BT` fungují také.
- **Tvary uzlů** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Hrany** — `-->` pro šipku, `---` pro prostou čáru, `-.->` tečkovanou, `==>` tlustou. `-->|label|` dá na hranu text.
- **Subgrafy** — `subgraph Name … end` se stane hraniční skupinou kolem uzlů uvnitř.

U sekvenčních diagramů: `participant` / `actor` deklarují strany, `->>` a `-->>` kreslí zprávy (čárkovaná je odpověď) a `alt` / `else` / `loop` / `opt` / `par` / `break` se stanou větvícími rámečky. `note`, `autonumber` a `activate` se zatím ignorují.

Tím jsou pokryty rodiny diagramů mermaid v12 (chybí jen vzácné `treemap`, `zenuml` a `info` — ty selžou s 400, místo aby nakreslily něco špatně).

## 3. Úskalí

- **Zdroj patří do `m=` v kódování URL** — `>` se stane `%3E`, mezera `%20`, nový řádek `%0A`. Surové `&` uvnitř zdroje rozdělí parametr.
- **První klíčové slovo vybere diagram** — co říká první řádek, to se nakreslí; neznámá rodina je 400 s přiloženým seznamem podporovaných.
- **Blok `subgraph` je jedna skupina** — uzly uvnitř jsou orámovány společně, i s hranami; hrana, která blok opouští, pořád k němu patří.
- **Syntaxe tvarů je přísná** — `{…}` pro kosočtverec, `[(…)]` pro válec; zbloudilá závorka změní tvar nebo rozbor.

## 4. Související

Tentýž engine kreslí [diagram architektury](../01-archmap) — chcete-li krabičky na mřížku položit sami, pište `n=` / `e=` místo Mermaid.
