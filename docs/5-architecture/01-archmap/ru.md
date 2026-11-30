---
x-title: 'Архитектурная диаграмма — клетки ставите вы, линии ведёт движок'
x-desc: 'Архитектурная диаграмма x-cmd/draw (`/draw/archmap`). Узлы на сетке, рёбра ведёт движок, группы как границы. Параметры: `n=` узел (`id;type;label[;sub][;pos]`), `e=` ребро (`from;to[;label][;variant]`), `b=` граница (`label;id id`), `t=` стиль (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'архитектурная диаграмма'
x-keywords: 'архитектурная диаграмма, architecture diagram, draw, svg, топология, проектирование систем, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw архитектурная диаграмма'
      inLanguage: 'ru'
      about: 'x-cmd/draw 01-archmap'
---

# Архитектурная диаграмма — клетки ставите вы, линии ведёт движок

Ящикам дают имена и говорят, какой указывает на какой. Движок измеряет ящики,
укладывает их на заданную сетку, проводит линии вокруг и рисует группы границ.
Ничто не ставится вручную.

## Примеры (видно то, что отдаёт URL; щелчок открывает интерактивную страницу)

### Трёхъярусное веб-приложение

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

Ящик `Data Layer` — это **граница**: два названных в нём узла обведены вместе,
и видно, какой ярус кому принадлежит.

### Та же диаграмма в двух других стилях

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` убирает заливки и оставляет штриховой рисунок — тот, что переживёт
ксерокопию. `soft` (ниже) — пастельный вид:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Топология Kubernetes с границей пространства имён

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `n=` | узел: `id;type;label[;sublabel][;position]` — по разу на узел | — |
| `e=` | ребро: `from;to[;label][;variant]` | — |
| `b=` | граница: `label;id id …` | — |
| `t=` | стиль: `base`, `mono` (штрих) или `soft` (пастель) | `base` |
| `grid=` | принуждает сетку к 1–12 столбцам | автоматически |
| `title=` | заголовок диаграммы | — |
| `w=` / `h=` | наименьшая ширина / высота | естественный размер |
| `v=` | закрепляет ответ на версии | новейшая |

## 2. Более новое лицо: `/draw/arch2`

Та же модель URL (`n=` / `e=` / `b=`), другое лицо — типы узлов получают
цвета, у каждого узла значок типа, а диаграмма кончается легендой:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` не меняется и остаётся на месте; `/draw/arch2` берут, когда
диаграмму будут показывать. Во v2 рамки границ цветные — цвет задаётся
необязательным третьим полем (`b=AWS Region;cdn lb api;9`), либо draw выбирает
цвет, который типы узлов не заняли. Рёбра, которым надо обойти ящик, остаются
внутри своей рамки.

## 3. Строка узла

```
n=id;type;label[;sublabel][;position]
```

- **id** — имя, которым пользуются в `e=` и `b=`. Буквы, цифры, точка, дефис, подчёркивание; нельзя начинать с цифры или знака препинания.
- **type** — чем является ящик; от этого зависят цвет и значок:

| тип | это |
|---|---|
| `fe` | интерфейс — браузер, приложение, экран |
| `be` | сервер — служба, процесс, API |
| `db` | база данных — Postgres, Redis, хранилище |
| `cloud` | облако или управляемая служба |
| `ext` | внешняя система — третья сторона |
| `sec` | безопасность — проверка подлинности, шлюз, WAF |
| `bus` | шина — очередь, тема, поток |
| `svc` | общая служба |

- **label** — текст в ящике.
- **sublabel** — меньшая вторая строка, по желанию.
- **position** — куда встаёт ящик, по желанию. Клетка `r0c1` (ряд 0, столбец 1) или `r0c1w2`, чтобы занять два столбца; либо пиксели `p40,80` или `p40,80,120x48` для точного ящика.

Без позиции движок укладывает ящики сам, в заданном порядке (`/draw/arch2`
делает лучше: раскладывает граф слоями — по зависимости, мало пересечений —
см. [URL диаграмм](../../1-overview/06-diagram-urls/en.md)).

## 4. Строка ребра

```
e=from;to[;label][;variant]
```

- **from** / **to** — идентификаторы узлов. Оба должны существовать.
- **label** — текст на линии.
- **variant** — `main` для линии главного потока, `dash` для побочной.

## 5. Строка границы

```
b=label;id id …
```

Всё, что названо после точки с запятой, обводится вместе под этим именем.
Граница без членов — это 400.

## 6. Ловушки

- **Ребро может указывать только на узел, который есть** — опечатка в идентификаторе это 400, а не молча пропавшая линия.
- **Одно `n=` на узел.** Повторные идентификаторы — это 400; каждому ящику нужен свой.
- **Граница перечисляет членов по идентификатору**, через пробел — узлы она не создаёт.
- **Позиции — это клетки сетки, не пиксели**, если не написана форма `p`. Узел без позиции укладывает движок.
- **`grid=` задаёт число столбцов** (1–12) для уложенных узлов; узлы с явной клеткой остаются на месте.
