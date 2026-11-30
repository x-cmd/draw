---
x-title: 'Архітектурна діаграма — комірки ставите ви, лінії веде рушій'
x-desc: 'Архітектурна діаграма x-cmd/draw (`/draw/archmap`). Вузли на сітці, ребра веде рушій, групи як межі. Параметри: `n=` вузол (`id;type;label[;sub][;pos]`), `e=` ребро (`from;to[;label][;variant]`), `b=` межа (`label;id id`), `t=` стиль (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'архітектурна діаграма'
x-keywords: 'архітектурна діаграма, architecture diagram, draw, svg, топологія, проєктування систем, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw архітектурна діаграма'
      inLanguage: 'uk'
      about: 'x-cmd/draw 01-archmap'
---

# Архітектурна діаграма — комірки ставите ви, лінії веде рушій

Скринькам дають імена і кажуть, яка вказує на яку. Рушій вимірює скриньки,
кладе їх на задану сітку, проводить лінії навколо і малює групи меж. Ніщо не
ставиться руками.

## Приклади (видно те, що віддає URL; клацання відкриває інтерактивну сторінку)

### Трирівневий вебзастосунок

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

Скринька `Data Layer` — це **межа**: два названі в ній вузли обведено разом, і
видно, який рівень кому належить.

### Та сама діаграма у двох інших стилях

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` прибирає заливки і лишає штриховий рисунок — той, що переживе
ксерокопію. `soft` (нижче) — пастельний вигляд:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Топологія Kubernetes із межею простору імен

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Параметри

| параметр | значення | типово |
|---|---|---|
| `n=` | вузол: `id;type;label[;sublabel][;position]` — раз на вузол | — |
| `e=` | ребро: `from;to[;label][;variant]` | — |
| `b=` | межа: `label;id id …` | — |
| `t=` | стиль: `base`, `mono` (штрих) або `soft` (пастель) | `base` |
| `grid=` | змушує сітку до 1–12 стовпців | автоматично |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | найменша ширина / висота | природний розмір |
| `v=` | фіксує відповідь на версії | найновіша |

## 2. Новіше обличчя: `/draw/arch2`

Та сама модель URL (`n=` / `e=` / `b=`), інше обличчя — типи вузлів дістають
кольори, кожен вузол має значок типу, а діаграма закінчується легендою:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` не змінюється і лишається на місці; `/draw/arch2` беруть, коли
діаграму показуватимуть людям. У v2 рамки меж кольорові — колір задається
необов’язковим третім полем (`b=AWS Region;cdn lb api;9`), або draw обирає
колір, якого типи вузлів не зайняли. Ребра, яким треба обійти скриньку,
лишаються всередині своєї рамки.

## 3. Рядок вузла

```
n=id;type;label[;sublabel][;position]
```

- **id** — ім’я, яким користуються в `e=` і `b=`. Літери, цифри, крапка, дефіс, підкреслення; не можна починати з цифри чи розділового знака.
- **type** — чим є скринька; від цього залежать колір і значок:

| тип | це |
|---|---|
| `fe` | інтерфейс — браузер, застосунок, екран |
| `be` | сервер — служба, процес, API |
| `db` | база даних — Postgres, Redis, сховище |
| `cloud` | хмара або керована служба |
| `ext` | зовнішня система — третя сторона |
| `sec` | безпека — автентифікація, шлюз, WAF |
| `bus` | шина — черга, тема, потік |
| `svc` | загальна служба |

- **label** — текст у скриньці.
- **sublabel** — менший другий рядок, за бажанням.
- **position** — куди стає скринька, за бажанням. Комірка `r0c1` (ряд 0, стовпець 1) або `r0c1w2`, щоб зайняти два стовпці; або пікселі `p40,80` чи `p40,80,120x48` для точної скриньки.

Без позиції рушій кладе скриньки сам, у заданому порядку (`/draw/arch2` робить
краще: розкладає граф шарами — за залежністю, мало перетинів — див.
[URL діаграм](../../1-overview/06-diagram-urls/en.md)).

## 4. Рядок ребра

```
e=from;to[;label][;variant]
```

- **from** / **to** — ідентифікатори вузлів. Обидва мають існувати.
- **label** — текст на лінії.
- **variant** — `main` для лінії головного потоку, `dash` для побічної.

## 5. Рядок межі

```
b=label;id id …
```

Усе, що названо після крапки з комою, обводиться разом під цим ім’ям. Межа без
членів — це 400.

## 6. Пастки

- **Ребро може вказувати лише на вузол, який є** — друкарська помилка в ідентифікаторі це 400, а не мовчки зникла лінія.
- **Одне `n=` на вузол.** Повторні ідентифікатори — це 400; кожній скриньці потрібен свій.
- **Межа перелічує членів за ідентифікатором**, через пробіл — вузлів вона не створює.
- **Позиції — це комірки сітки, не пікселі**, якщо не написано форму `p`. Вузол без позиції кладе рушій.
- **`grid=` задає число стовпців** (1–12) для покладених вузлів; вузли з явною коміркою лишаються на місці.
