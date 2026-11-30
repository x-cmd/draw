---
x-title: URL diagramů — jedna gramatika, osm druhů
x-desc: 'Jak se píše URL diagramu draw: `n=` uzel (`id;type;label[;sub][;pos]`), `e=` hrana (`from;to[;label][;variant]`), `b=` skupina (`label;id id`). Jedna gramatika pro archmap, arch2, seq, uc, dataflow, lifecycle, erd a class — plus tabulka typů uzlů každého druhu.'
x-sidebar: URL diagramů
x-keywords: URL diagramu, diagram architektury, sekvenční diagram, případ užití, ERD, diagram tříd, životní cyklus, datový tok, syntaxe uzlů, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL diagramů draw — jedna gramatika, osm druhů'
      inLanguage: 'cs'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# URL diagramů — jedna gramatika, osm druhů

Datové grafy berou ploché parametry (`labels=`, `values=`, `series=`).
Diagramy berou **tabulku vlastností**: každý uzel, každá hrana a každá skupina
je jeden řádek `id;type;label` oddělený středníky.

Smysl této stránky: **naučíš se to jen jednou.** Diagramy architektury,
sekvenční diagramy, diagramy případů užití, datový tok, životní cyklus, ERD
a diagramy tříd čtou tytéž tři parametry, ve stejném pořadí, se stejnými
oddělovači. Mění se jen *slovník* — které názvy typů daný druh přijímá.

## 1. Tři řádky

```text
n=id;type;label[;sub][;pos]     one node     (repeat it)
e=from;to[;label][;variant]      one edge     (repeat it)
b=label;id id …                  one group    (repeat it)
```

### n= — uzel

| pole | povinné | co to je |
|---|---|---|
| `id` | ano | jméno, které používáš v `e=` a `b=`. Písmena, číslice, tečka, pomlčka, podtržítko; nesmí začínat interpunkcí |
| `type` | ano | čím uzel *je* — rozhoduje o barvě, odznaku a tvaru. Každý druh má vlastní slovník (§3) |
| `label` | ano | text na uzlu |
| `sub` | ne | menší druhý řádek. `%0A` uvnitř přidá další řádky — tak ERD tabulka vypisuje pole |
| `pos` | ne | kam se položí. Buňka mřížky `r0c1`, rozsah `r0c1w2`, nebo pixely `p40,80[,120x48]`. Vynecháš-li ji, engine rozloží graf do vrstev (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
pozice = řádek 1, sloupec 0, šířka dvou sloupců.

Koncové středníky se ignorují — `n=api;be;API Gateway;;` je tentýž uzel.

### e= — hrana

```text
e=from;to[;label][;variant]
```

`from` a `to` jsou id uzlů; obě musí existovat, jinak je to 400. `label` je
text na čáře. `variant` určuje, jak se čára kreslí:

| druh | variant | co kreslí |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | čára, která nese hlavní tok (tmavší, silnější) |
| totéž | `dash` | vedlejší čára (čárkovaná) |
| seq | `dash` | odpověď — poslední pole řádku zprávy |
| uc | — | popisek `<<include>>` / `<<extend>>` kreslí čáru čárkovaně |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — skupina

```text
b=label;id id …
```

Všechno uvedené za středníkem se orámuje pod tímto popiskem: hranice systému
v diagramu architektury, plavecká dráha v sekvenčním diagramu, systémový rámeček
v diagramu případů užití. Id už musí existovat — skupina nikdy nevytváří uzly.
`b=` napiš víckrát, když chceš víc než jednu skupinu.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

Volitelné **třetí pole** vybere barvu rámečku — číslo palety 1–10
(`b=AWS Region;cdn lb api;9`). Vynecháš-li je, draw vybere barvu, kterou typy
uzlů v diagramu nepoužívají, takže rámeček nesplyne s boxy, které obklopuje.

## 2. Pozice

| zápis | význam |
|---|---|
| `r0c1` | řádek 0, sloupec 1 |
| `r0c1w2` | řádek 0, sloupec 1, šířka dvou sloupců |
| `r1c0h2` | řádek 1, sloupec 0, výška dvou řádků |
| `p40,80` | 40 pixelů zleva, 80 shora |
| `p40,80,120x48` | totéž, s přesným boxem 120×48 |

Buňky mřížky se počítají od nuly. Dva uzly v téže buňce jsou 400.

**Vynecháš-li pozici**, engine uzly umístí sám — u podoby architektury,
životního cyklu, datového toku a tříd to znamená **vrstvené rozložení**:
seřazené podle závislosti (zdroje první, stoky poslední), uvnitř vrstvy
uspořádané tak, aby se hrany nekřížily, a zarovnané se sousedy. Skupiny
(`b=`) se stanou vlastními těsnými boxy — nesouvisející uzly se do nich
nikdy nesmetou. Diagram bez jediné pozice je pořád čitelný:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (výchozí) klade vrstvy vedle sebe — architektura se čte zleva doprava.
- `dir=tb` je skládá — stavový automat se čte shora dolů.
- `grid=N` si místo toho vyžádá mřížku: N na řádek, v pořadí, v jakém jsi je zapsal.
- Dáš-li pozici jen některým uzlům, zbytek dopadne vedle sousedů, ne do levého horního rohu.

> **Pro uživatele knihovny**: balíček `@x-cmd/draw` dodává *obecné* umístění
> (vyplnit mřížku v pořadí zápisu) — lepší algoritmy se s ním nevydávají.
> Knihovna nechává přípojný bod: volající si může zapojit vlastní engine
> (`renderArchCore({ layout })`). V URL žádný parametr engine není —
> volba engine je věc volajícího.

V **sekvenčním diagramu** je pozice sloupec, ve kterém účastník stojí
(`r0c0`, `r0c1`, … — jeden řádek, mnoho sloupců). V **diagramu případů užití**
je pozice volitelná; vynecháš-li ji, aktéři se seřadí vlevo a případy užití
do sloupce vpravo.

## 3. Slovník každého druhu

Stejná gramatika, jiné názvy typů. To je jediné, co se musí u každého druhu dohledat.

| druh | cesta | typy uzlů | jak vypadají |
|---|---|---|---|
| Architektura | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | barevný box + odznak typu |
| Architektura (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | prostý box |
| Sekvence | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | záhlaví nad životní čárou |
| Případ užití | `/draw/uc` | `actor` `uc` | panáček / ovál |
| Datový tok | `/draw/dataflow` | `process` `store` `source` `sink` | obdélník / válec / kruh |
| Životní cyklus | `/draw/lifecycle` | `state` `decision` `terminal` | kruh / kosočtverec / kruh |
| ERD | `/draw/erd` | `table` `view` | box se seznamem polí |
| Třída | `/draw/class` | `class` `iface` `enum` | box se seznamem členů |

Osm typů architektury:

| typ | je to |
|---|---|
| `fe` | frontend — prohlížeč, aplikace, UI |
| `be` | backend — služba, worker, API |
| `db` | databáze — Postgres, Redis, úložiště |
| `cloud` | cloud nebo spravovaná služba |
| `sec` | zabezpečení — auth, gateway, WAF |
| `bus` | sběrnice — fronta, topic, stream |
| `svc` | obecná služba |
| `ext` | externí systém — třetí strana |

Typ, který druh nezná, je 400 se seznamem těch, které zná — chyba řekne, co napsat.

## 4. Propracovaný příklad

Datový tok, čtyři uzly, tři hrany, jedno úložiště:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — zdroj, bez druhého řádku, na řádku 0 sloupci 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — proces s druhým řádkem.
- `e=raw;extract;rows` — hrana s popiskem. Obě id existují, takže se nakreslí.
- `store` je `store`, proto dostane tvar válce; `dash` je `process`, proto dostane obdélník.

Stejná gramatika s jiným slovníkem je diagram případů užití:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Víceřádkový text

`%0A` uvnitř pole `sub` zlomí řádek. Tak ERD tabulka vypisuje pole
a třída své členy:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

V **ERD** a **class** se každý řádek kreslí jako řada: jméno vlevo,
typ vpravo neproporcionálním písmem a před ním odznak klíče. Řádek se dělí
u první dvojtečky *mimo* závorky, takže metoda si ponechá parametry —
`charge(amount: Money): Result` je člen `charge(amount: Money)` typu `Result`.

| řádek | čte se jako |
|---|---|
| `id:int (pk)` | jméno `id`, typ `int`, primární klíč |
| `user_id:int (fk)` | jméno `user_id`, typ `int`, cizí klíč |
| `slug:text (uk)` | jméno `slug`, typ `text`, unikátní klíč |
| `greet(): void` | jméno `greet()`, typ `void` |
| `+ id:int` | `+` je značka viditelnosti UML (v URL piš `%2B`) |

## 6. Kódování

Oddělovače `;` `=` `,` `:` `/` `@` a `-` zůstávají, jak jsou. Všechno ostatní,
co má v URL význam, se musí escapovat:

| znak | napiš ho jako | proč |
|---|---|---|
| mezera | `%20` | `+` v query stringu taky znamená mezeru, takže nikdy nepiš holé `+` |
| `+` | `%2B` | doslovné plus |
| `&` | `%26` | odděluje parametry |
| `#` | `%23` | začíná fragment |
| `<` `>` | `%3C` `%3E` | pro `<<include>>` |
| nový řádek | `%0A` | pro víceřádkový text |

## 7. Vyzkoušej to v prohlížeči

Každý druh diagramu má stránku explore: `/draw/explore/arch2?n=…` (a totéž
pro `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`,
`mindmap`).

Stránka ukáže diagram a jeho **parametry jako upravitelnou tabulku** — jeden
řádek na `n=` / `e=` / `b=`. Změň hodnotu a diagram se při psaní překreslí;
přidej řádek a přidáš uzel nebo hranu; smaž řádek a jeden ubereš. Když je to
špatně, ukáže se vlastní stížnost serveru doslova ("unknown type
"Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)") a diagram si nechá
poslední verzi, která se nakreslila.

**Copy Markdown** / **Copy HTML** ti pak dají URL, kterou jsi právě sestavil —
diagram jako odkaz, ne jako obrázek diagramu.

## 8. Příznaky vykreslení

| parametr | co dělá |
|---|---|
| `legend=0` | žádná legenda dole |
| `paper=1` | pod diagram položí slabou mřížku čtverců — velký diagram dostane "list papíru", na kterém sedí |
| `dir=lr\|tb` | směr automatického rozložení: vrstvy vedle sebe (výchozí) nebo naskládané |
| `bstyle=tint\|dash\|faint\|glow\|plain` | jak se kreslí skupiny (`b=`): tónovaná oblast (výchozí, bez okraje) / čárkovaný rámeček / slabší čárky / zářící čára / jen popisek |
| `title=` | název diagramu |
| `w=` / `h=` | minimální šířka / výška |
| `v=N` | zmrazit odpověď na verzi |

**Kam patří název.** Každý typ grafu — jádrové i překryv ECharts —
dává název **vlevo nahoru** a vyhradí pás pod ním, takže kresba nikdy nezačíná
pod ním. Ve vrstvě ECharts si pozici názvu můžeš přepsat (`title.left` /
`title.top`); když to uděláš, pás se vyhradí od místa, kam ho položíš.

## 9. Jiné druhy, jiné gramatiky

Tři cesty diagramů tabulku vlastností nepoužívají, protože mají vlastní standard:

| cesta | parametr | co bere |
|---|---|---|
| `/draw/mindmap` | `n=` | cesta: `n=Root/Child/Grandchild`, jedna na větev |
| `/draw/mermaid` | `m=` | zdrojový text flowchartu Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | zdrojový text Ganttu Mermaid |

## 10. Nástrahy

- **Hrana může mířit jen na uzel, který existuje.** Překlep v id je 400, nikdy tiše zahozená čára.
- **Jedno `n=` na uzel.** Opakovaná id jsou 400.
- **Skupina vypisuje id, nevytváří je.**
- **Pozice jsou buňky mřížky, ne pixely**, pokud nenapíšeš tvar `p`.
- **Slovník typů platí pro daný druh.** `process` není typ v diagramu architektury; `fe` není typ v diagramu datového toku.
- **Popisek širší než mezera mezi dvěma uzly roztáhne sloupce** — engine sloupec rozšíří, aby měl popisek místo, místo aby dopadl na uzel.
