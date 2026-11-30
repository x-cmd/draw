---
x-title: Schemat blokowy — źródło Mermaid w środku, diagram na zewnątrz
x-desc: 'Schemat blokowy x-cmd/draw (`/draw/mermaid`). Składnia Mermaid w środku, SVG na zewnątrz. Parametry: `m=` źródło, `t=` styl (mono/soft), `title=`, `w=/h=`.'
x-sidebar: schemat blokowy
x-keywords: schemat blokowy, 流程图, mermaid, draw, svg, drzewo decyzyjne, diagram
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'schemat blokowy draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 03-mermaid'
---

# Schemat blokowy — źródło Mermaid w środku, diagram na zewnątrz

Wykres pisze się składnią Mermaid, a silnik go rysuje — bez przeglądarki, bez kroku ze zrzutem ekranu, a wynik to ta sama maszyneria SVG co przy każdym innym wykresie.

## Przykłady (to, co widać, daje URL; kliknij, aby zbadać)

### Przepływ decyzji przy logowaniu

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![przepływ logowania](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` to decyzja, `[Send code]` to ramka, `|yes|` to etykieta krawędzi.

### Przepływ zamówienia

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![przepływ zamówienia](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Grupa węzłów

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![grupa Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Blok `subgraph` stał się ramką `EDGE` wokół dwóch węzłów.

## 1. Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `m=` | źródło Mermaid | — |
| `t=` | styl: `mono` dla rysunku kreskowego, `soft` dla pasteli | — |
| `title=` | tytuł diagramu | — |
| `w=` / `h=` | minimalna szerokość / wysokość | naturalny rozmiar |
| `v=` | zamrozić odpowiedź na wersji | najnowsza |

## 2. Które diagramy są obsługiwane

Jedno wejście, rozdzielane według pierwszego słowa kluczowego źródła — każda rodzina jest tłumaczona na parametry pasującego rodzaju draw i rysowana przez ten silnik (style, interakcja, PNG i pamięć podręczna są wszędzie takie same):

| pierwsze słowo kluczowe | rysowane jako |
|---|---|
| `graph` / `flowchart` | schemat blokowy (kształty węzłów, krawędzie, granice subgraph) |
| `gantt` | [wykres Gantta](../../6-schedule/01-gantt) |
| `sequenceDiagram` | diagram sekwencji (uczestnicy, komunikaty, ramki alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | diagram stanów (stany, przejścia, `[*]` początek/koniec, stany złożone) |
| `erDiagram` | diagram ER (tabele pól, PK/FK, kurze łapki 1:N) |
| `classDiagram` | diagram klas (tabele składowych, widoczność, puste trójkąty dla extends/implements) |
| `mindmap` | mapa myśli (drzewo z wcięciami) |
| `pie` | wykres kołowy |
| `sankey-beta` | diagram sankey |
| `quadrantChart` | wykres kwadrantów |
| `xychart-beta` | wykres słupkowy / liniowy |
| `radar-beta` | wykres radarowy |
| `timeline` | oś czasu (sekcje + zdarzenia) |
| `journey` | podróż użytkownika (sekcje + zadania + satysfakcja) |
| `gitGraph` | graf git (commity, gałęzie, scalenia, znaczniki) |
| `kanban` | tablica kanban (kolumny + karty) |
| `block-beta` | diagram blokowy (siatka, grupy, strzałki) |
| `packet-beta` | diagram pakietu (siatka pól bitowych) |
| `requirementDiagram` | diagram wymagań (ramki + satisfies/verifies) |
| `C4Context` i pokrewne | C4 kontekst / kontener / komponent / dynamika / wdrożenie |

Dla schematów blokowych podzbiór jest taki:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — kierunek. `LR` biegnie od lewej do prawej, `TD` z góry na dół. `RL` i `BT` też działają.
- **Kształty węzłów** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Krawędzie** — `-->` to strzałka, `---` zwykła linia, `-.->` kropkowana, `==>` gruba. `-->|label|` kładzie tekst na krawędzi.
- **Podgrafy** — `subgraph Name … end` staje się grupą graniczną wokół węzłów w środku.

W diagramach sekwencji: `participant` / `actor` deklarują strony, `->>` i `-->>` rysują komunikaty (przerywany to odpowiedź), a `alt` / `else` / `loop` / `opt` / `par` / `break` stają się ramkami rozgałęzień. `note`, `autonumber` i `activate` są na razie ignorowane.

To obejmuje rodziny diagramów mermaid v12 (brakuje tylko rzadkich `treemap`, `zenuml` i `info` — one kończą się błędem 400, zamiast narysować coś błędnego).

## 3. Pułapki

- **Źródło trafia do `m=` zakodowane w URL** — `>` staje się `%3E`, spacja `%20`, nowy wiersz `%0A`. Surowe `&` w źródle rozcina parametr.
- **Pierwsze słowo kluczowe wybiera diagram** — rysowane jest to, co mówi pierwszy wiersz; nieznana rodzina to 400 z dołączoną listą obsługiwanych.
- **Blok `subgraph` to jedna grupa** — węzły w środku są obramowane razem, razem z krawędziami; krawędź, która opuszcza blok, nadal do niego należy.
- **Składnia kształtów jest ścisła** — `{…}` na romb, `[(…)]` na walec; zbłąkany nawias zmienia kształt albo rozbiór.

## 4. Powiązane

Ten sam silnik rysuje [diagram architektury](../01-archmap) — aby ułożyć ramki na siatce samodzielnie, zapisuje się `n=` / `e=` zamiast Mermaid.
