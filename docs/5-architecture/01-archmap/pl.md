---
x-title: 'Diagram architektury — komórki się kładzie, linie prowadzi maszyna'
x-desc: 'Diagram architektury x-cmd/draw (`/draw/archmap`). Węzły na siatce, krawędzie prowadzone przez maszynę, grupy jako granice. Parametry: `n=` węzeł (`id;type;label[;sub][;pos]`), `e=` krawędź (`from;to[;label][;variant]`), `b=` granica (`label;id id`), `t=` styl (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'diagram architektury'
x-keywords: 'diagram architektury, architecture diagram, draw, svg, topologia, projekt systemu, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagram architektury'
      inLanguage: 'pl'
      about: 'x-cmd/draw 01-archmap'
---

# Diagram architektury — komórki się kładzie, linie prowadzi maszyna

Skrzynkom nadaje się nazwy i mówi, która wskazuje którą. Maszyna mierzy
skrzynki, układa je na podanej siatce, prowadzi linie wokół nich i rysuje grupy
graniczne. Nic nie jest stawiane ręcznie.

## Przykłady (widać to, co daje URL; klik otwiera stronę interaktywną)

### Trójwarstwowa aplikacja sieciowa

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

Skrzynka `Data Layer` jest **granicą**: dwa nazwane w niej węzły są obramowane
razem, więc widać, która warstwa do kogo należy.

### Ten sam diagram w dwóch pozostałych stylach

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` zdejmuje wypełnienia i zostawia rysunek kreskowy — ten, który przeżyje
kserokopię. `soft` (niżej) to wersja w bladych barwach:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Topologia Kubernetes z granicą przestrzeni nazw

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `n=` | węzeł: `id;type;label[;sublabel][;position]` — raz na węzeł | — |
| `e=` | krawędź: `from;to[;label][;variant]` | — |
| `b=` | granica: `label;id id …` | — |
| `t=` | styl: `base`, `mono` (rysunek kreskowy) albo `soft` (blade barwy) | `base` |
| `grid=` | wymusza siatkę na 1–12 kolumn | automatycznie |
| `title=` | tytuł diagramu | — |
| `w=` / `h=` | najmniejsza szerokość / wysokość | naturalny rozmiar |
| `v=` | zatrzymuje odpowiedź na wersji | najnowsza |

## 2. Nowsza twarz: `/draw/arch2`

Ten sam model URL (`n=` / `e=` / `b=`), inna twarz — typy węzłów dostają
kolory, każdy węzeł nosi odznakę typu, a diagram kończy się legendą:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` się nie zmienia i zostaje na swoim miejscu; `/draw/arch2` to
ta twarz, którą się bierze, gdy diagram ma iść przed ludzi. W v2 ramy granic
są kolorowe — kolor podaje się w opcjonalnym trzecim polu
(`b=AWS Region;cdn lb api;9`), albo draw wybiera kolor, którego typy węzłów
nie używają. Krawędzie, które muszą obejść skrzynkę, zostają w ramie, do
której należą.

## 3. Wiersz węzła

```
n=id;type;label[;sublabel][;position]
```

- **id** — nazwa używana w `e=` i `b=`. Litery, cyfry, kropka, dywiz, podkreślenie; nie może zaczynać się od cyfry ani od znaku przestankowego.
- **type** — czym jest skrzynka; od tego zależy kolor i ikona:

| typ | to jest |
|---|---|
| `fe` | interfejs — przeglądarka, aplikacja, ekran |
| `be` | serwer — usługa, proces, API |
| `db` | baza danych — Postgres, Redis, magazyn |
| `cloud` | chmura albo usługa zarządzana |
| `ext` | obcy system — strona trzecia |
| `sec` | bezpieczeństwo — uwierzytelnianie, brama, WAF |
| `bus` | magistrala — kolejka, temat, strumień |
| `svc` | usługa ogólna |

- **label** — tekst w skrzynce.
- **sublabel** — mniejszy drugi wiersz, opcjonalny.
- **position** — dokąd idzie skrzynka, opcjonalnie. Komórka `r0c1` (wiersz 0, kolumna 1) albo `r0c1w2`, żeby objąć dwie kolumny; albo piksele `p40,80` lub `p40,80,120x48` dla dokładnej skrzynki.

Bez pozycji maszyna układa skrzynki sama, w podanej kolejności (`/draw/arch2`
robi to lepiej: rozkłada graf warstwami — uporządkowanymi według zależności,
mało skrzyżowań — patrz
[URL diagramów](../../1-overview/06-diagram-urls/en.md)).

## 4. Wiersz krawędzi

```
e=from;to[;label][;variant]
```

- **from** / **to** — identyfikatory węzłów. Oba muszą istnieć.
- **label** — tekst na linii.
- **variant** — `main` dla linii głównego przepływu, `dash` dla pobocznej.

## 5. Wiersz granicy

```
b=label;id id …
```

Wszystko nazwane po średniku jest obramowane razem pod tą nazwą. Granica bez
członków to 400.

## 6. Pułapki

- **Krawędź może wskazywać tylko węzeł, który istnieje** — literówka w identyfikatorze to 400, a nie cicho porzucona linia.
- **Jedno `n=` na węzeł.** Powtórzone identyfikatory to 400; każda skrzynka potrzebuje własnego.
- **Granica wymienia członków po identyfikatorze**, rozdzielonych spacją — nie tworzy węzłów.
- **Pozycje są komórkami siatki, nie pikselami**, chyba że napisze się formę `p`. Węzeł bez pozycji układa maszyna.
- **`grid=` ustawia liczbę kolumn** (1–12) dla ułożonych węzłów; węzły z jawną komórką zostają na miejscu.
