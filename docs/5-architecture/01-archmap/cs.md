---
x-title: 'Diagram architektury — buňky se kladou, čáry vede stroj'
x-desc: 'Diagram architektury x-cmd/draw (`/draw/archmap`). Uzly na mřížce, hrany vedené strojem, skupiny jako hranice. Parametry: `n=` uzel (`id;type;label[;sub][;pos]`), `e=` hrana (`from;to[;label][;variant]`), `b=` hranice (`label;id id`), `t=` styl (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'diagram architektury'
x-keywords: 'diagram architektury, architecture diagram, draw, svg, topologie, návrh systému, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagram architektury'
      inLanguage: 'cs'
      about: 'x-cmd/draw 01-archmap'
---

# Diagram architektury — buňky se kladou, čáry vede stroj

Krabice dostanou jméno a je řečeno, která ukazuje na kterou. Stroj krabice
změří, srovná je na zadanou mřížku, čáry vede okolo nich a nakreslí hraniční
skupiny. Nic se neumísťuje rukou.

## Příklady (co je vidět, to dává URL; klik otevře interaktivní stránku)

### Třívrstvá webová aplikace

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

Krabice `Data Layer` je **hranice**: dva uzly v ní uvedené jsou orámovány
společně, takže je vidět, která vrstva komu patří.

### Tentýž diagram ve zbylých dvou stylech

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` zahodí výplně a nechá čárovou kresbu — tu, která přežije kopírku.
`soft` (níže) je pastelová podoba:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Topologie Kubernetes s hranicí jmenného prostoru

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parametry

| parametr | význam | výchozí |
|---|---|---|
| `n=` | uzel: `id;type;label[;sublabel][;position]` — jednou na uzel | — |
| `e=` | hrana: `from;to[;label][;variant]` | — |
| `b=` | hranice: `label;id id …` | — |
| `t=` | styl: `base`, `mono` (čárová kresba) nebo `soft` (pastel) | `base` |
| `grid=` | vynutí mřížku na 1–12 sloupců | automaticky |
| `title=` | název diagramu | — |
| `w=` / `h=` | nejmenší šířka / výška | přirozená velikost |
| `v=` | odpověď se přibije k verzi | nejnovější |

## 2. Novější tvář: `/draw/arch2`

Stejný model URL (`n=` / `e=` / `b=`), jiná tvář — typy uzlů dostanou barvy,
každý uzel nese odznak typu a diagram končí legendou:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` se nemění a zůstává na svém místě; `/draw/arch2` je ta tvář,
která se bere, když diagram půjde před lidi. Ve v2 jsou hraniční rámy barevné
— barva se volí volitelným třetím polem (`b=AWS Region;cdn lb api;9`), nebo ji
draw vybere tak, aby ji typy uzlů nepoužívaly. Hrany, které musí krabici
obejít, zůstanou v rámu, kam patří.

## 3. Řádek uzlu

```
n=id;type;label[;sublabel][;position]
```

- **id** — jméno používané v `e=` a `b=`. Písmena, číslice, tečka, pomlčka, podtržítko; nesmí začínat číslicí ani interpunkcí.
- **type** — čím krabice je; podle toho se určí barva a ikona:

| typ | je to |
|---|---|
| `fe` | rozhraní — prohlížeč, aplikace, obrazovka |
| `be` | server — služba, proces, API |
| `db` | databáze — Postgres, Redis, úložiště |
| `cloud` | cloud nebo spravovaná služba |
| `ext` | cizí systém — třetí strana |
| `sec` | zabezpečení — přihlášení, brána, WAF |
| `bus` | sběrnice — fronta, téma, proud |
| `svc` | obecná služba |

- **label** — text v krabici.
- **sublabel** — menší druhý řádek, volitelný.
- **position** — kam krabice přijde, volitelné. Buňka `r0c1` (řádek 0, sloupec 1) nebo `r0c1w2` přes dva sloupce; nebo pixely `p40,80` či `p40,80,120x48` pro přesnou krabici.

Bez pozice stroj krabice srovná sám, v zadaném pořadí (`/draw/arch2` to umí
líp: graf rozloží do vrstev — seřazených podle závislosti, málo křížení — viz
[URL diagramů](../../1-overview/06-diagram-urls/en.md)).

## 4. Řádek hrany

```
e=from;to[;label][;variant]
```

- **from** / **to** — id uzlů. Obě musejí existovat.
- **label** — text na čáře.
- **variant** — `main` pro čáru hlavního toku, `dash` pro vedlejší.

## 5. Řádek hranice

```
b=label;id id …
```

Všechno uvedené za středníkem se orámuje společně pod tímto jménem. Hranice
bez členů je 400.

## 6. Pasti

- **Hrana smí ukazovat jen na uzel, který existuje** — překlep v id je 400, ne tiše ztracená čára.
- **Jedno `n=` na uzel.** Opakovaná id jsou 400; každá krabice potřebuje vlastní id.
- **Hranice vypisuje členy podle id**, oddělené mezerou — uzly nezakládá.
- **Pozice jsou buňky mřížky, ne pixely**, pokud se nenapíše tvar `p`. Uzel bez pozice srovná stroj.
- **`grid=` nastavuje počet sloupců** (1–12) pro srovnané uzly; uzly s pevnou buňkou zůstanou na místě.
