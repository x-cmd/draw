---
x-title: 'Motýlkový graf — dvě řady, zády k sobě'
x-desc: 'Motýlkový graf x-cmd/draw (`/draw?type=butterfly`). Dvě sloupcové řady se zrcadlí kolem společné středové osy, každá strana může být skládaná a libovolná strana může nést čáru na vlastní stupnici. Parametry: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'motýlkový graf'
x-keywords: 'motýlkový graf, butterfly chart, tornádový graf, populační pyramida, rozbíhavý sloupcový graf, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw motýlkový graf'
      inLanguage: 'cs'
      about: 'x-cmd/draw 11-butterfly'
---

# Motýlkový graf — dvě řady, zády k sobě

Vodorovný sloupcový graf odpoví jen na otázku „který je delší“. Porovnat dvě
věci vedle sebe znamená dva grafy. **Motýlkový graf** položí obě řady zády k
sobě kolem jedné středové osy: délky jdou porovnat přímo a zabere to polovinu
místa.

Stejná konstrukce má venku i jiná jména — **tornádový graf**, když jsou
kategorie seřazené podle velikosti, **populační pyramida** pro věk × pohlaví a
obecněji **rozbíhavý sloupcový graf** pro cokoli kolem nulové čáry. draw tomu
říká motýlkový graf.

## Příklady (co je vidět, to dává URL; klik otevře interaktivní stránku)

### Otevřené proti zavřeným, podle stáří

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Dva stroje: špičková paměť proti datům na disku

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Obyvatelstvo podle věku — stejný graf nastojato

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Sloupce proti čáře — jiné jednotky, jiné stupnice

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Stejný graf, čtyři podoby — čistý / stopa / rysky / obojí

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Vlastní názvy každé strany (pro žebříček)

Ve výchozím stavu sdílejí obě strany jednu sadu názvů řádků. Žebříček, jehož
levé křídlo jsou karty NVIDIA a pravé křídlo karty AMD, potřebuje **dva různé
názvy modelu na řádek**. Dejte tedy každé straně ty její:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Jakmile má některá strana vlastní názvy, společný sloupec popisků zmizí — každá
strana je popsaná na svém vnějším okraji. Ve formě JSON jsou to `left.labels` /
`right.labels`.

## 1. Parametry

| parametr | význam | výchozí |
|---|---|---|
| `labels=` | kategorie — řádky při `lr`, sloupce při `tb` | — |
| `llabels=` | vlastní názvy řádků **levé** strany (žebříček, kde je na jednom řádku karta NVIDIA a karta AMD) | společné `labels` |
| `rlabels=` | vlastní názvy řádků **pravé** strany | společné `labels` |
| `left=` | první řada: `Name:v,v,v`, nebo `name:v,v;name:v,v` pro skládání | — |
| `right=` | druhá řada, stejný tvar | — |
| `line=` | čára na vlastní stupnici: `Name:v,v,v` | — |
| `lineside=` | ve které polovině čára leží: `left` / `right` | `right` |
| `dir=` | `lr` (sloupce doleva a doprava) nebo `tb` (sloupce nahoru a dolů) | `lr` |
| `title=` | název grafu | — |
| `unit=` | jednotka, zobrazená v legendě | — |
| `w=` / `h=` | velikost plátna | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | rodina stylu: `base` (výchozí — čistě: bez stopy, bez rysek), `track` (slabá stopa za každým sloupcem), `grid` (svislé rysky), `scale` (obojí) | `base` |
| `d=` | forma JSON (níže) | — |

**Forma JSON** — pro všechno, co krátká forma neumí říct:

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

Strana s více segmenty používá `"segments": [{"name": "code", "values": [...]}, …]`
— skládají se od středu ven.

## 2. Čtyři varianty

Jeden tvar dat pokryje všechny:

| varianta | jak o ni požádat |
|---|---|
| **prostá** — dvě řady, zády k sobě | `left=` + `right=` |
| **skládaná** — každá strana je stoh segmentů | `left=code:1,2;comments:3,4` (středník mezi segmenty) |
| **nastojato** — kategorie se stanou sloupci | `dir=tb` |
| **sloupce proti čáře** — jedna strana je čára | `line=Name:v,v,v&lineside=right` (a sloupce té strany vynechte) |
| **čára přes sloupce** — čára má vlastní stupnici | `line=…` spolu s `left=`/`right=` |

Obě strany sdílejí **jednu stupnici** pro sloupce — o to právě jde, délky jsou
srovnatelné. Čára dostane vždy **vlastní stupnici**, protože její jednotka bývá
jiná.

## 3. Čtyři podoby (`t=`)

Stopa i sada rysek jsou „prázdné věci“: část stopy, kam sloupec nedosáhne, je
šedá a rysky nenesou čísla. Čtenář bere šeď za část dat a čáry za lešení, které
zbylo. Proto je **výchozí podoba čistá** — sloupce, hodnota na konci každého
sloupce a legenda:

| `t=` | podoba | kdy |
|---|---|---|
| `base` (výchozí) | bez stopy, bez rysek | obvyklý případ |
| `track` | přidá slabou stopu za každý sloupec | aby bylo vidět, kam až by tato strana mohla sahat |
| `grid` | přidá svislé rysky na obou stranách | aby byly vidět intervaly stupnice |
| `scale` | stopa + rysky | plný vzhled „tohle je pravítko“ |

Hodnoty stejně stojí na konci každého sloupce, takže vynechání stopy a čar
**neztratí informaci** — samotné sloupce se pořád dají přečíst.

## 4. V aplikaci explore

`/draw/explore?type=butterfly&…` ukáže graf a jeho parametry jako upravitelnou
tabulku: jeden řádek na kategorii, jeden sloupec na segment. Změna hodnoty graf
překreslí; URL jde s ní.

## 5. Pasti

- **Jednotka patří do legendy, ne na osu.** Pište `left=peak memory (GB):…`, ne `unit=GB`: kdo pod osou najde „1k“, nemá jak poznat, že to znamená megabajty. Legenda je jediné místo, kam se dívá.
- **Obě strany sdílejí stupnici sloupců.** Když je jedna strana v GB a druhá v bajtech, obrázek lže. Nejdřív převeďte, nebo druhé číslo dejte na čáru.
- **`+` v URL je mezera.** Název, který začíná plusem, se musí zapsat jako `%2B`.
- **Názvy jsou to, co se porovnává.** `Opened` a `Closed` porazí `řada A` a `řada B`.
