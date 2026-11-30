---
x-title: 'Diagramă de arhitectură — celulele se așază, liniile le trasează motorul'
x-desc: 'Diagramă de arhitectură din x-cmd/draw (`/draw/archmap`). Noduri pe o grilă, muchii trasate de motor, grupuri ca granițe. Parametri: `n=` nod (`id;type;label[;sub][;pos]`), `e=` muchie (`from;to[;label][;variant]`), `b=` graniță (`label;id id`), `t=` stil (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'diagramă de arhitectură'
x-keywords: 'diagramă de arhitectură, architecture diagram, draw, svg, topologie, proiectare de sistem, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagramă de arhitectură'
      inLanguage: 'ro'
      about: 'x-cmd/draw 01-archmap'
---

# Diagramă de arhitectură — celulele se așază, liniile le trasează motorul

Cutiilor li se dă un nume și se spune care arată spre care. Motorul măsoară
cutiile, le așază pe grila indicată, trasează liniile în jurul lor și desenează
grupurile de graniță. Nimic nu se poziționează de mână.

## Exemple (ce se vede este ceea ce dă URL-ul; un clic deschide pagina interactivă)

### O aplicație web pe trei niveluri

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

Cutia `Data Layer` este o **graniță**: cele două noduri numite în ea sunt
încadrate împreună, așa că se vede cărui nivel îi aparține fiecare.

### Aceeași diagramă în celelalte două stiluri

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` scoate umplerile și lasă desenul în linii — cel care supraviețuiește
unei fotocopii. `soft` (mai jos) este varianta în tonuri pale:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### O topologie Kubernetes cu o graniță de spațiu de nume

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parametri

| parametru | înțeles | implicit |
|---|---|---|
| `n=` | un nod: `id;type;label[;sublabel][;position]` — o dată pe nod | — |
| `e=` | o muchie: `from;to[;label][;variant]` | — |
| `b=` | o graniță: `label;id id …` | — |
| `t=` | stil: `base`, `mono` (desen în linii) sau `soft` (tonuri pale) | `base` |
| `grid=` | forțează grila la 1–12 coloane | automat |
| `title=` | titlul diagramei | — |
| `w=` / `h=` | lățime minimă / înălțime minimă | dimensiune naturală |
| `v=` | fixează răspunsul la o versiune | cea mai nouă |

## 2. O față mai nouă: `/draw/arch2`

Același model de URL (`n=` / `e=` / `b=`), altă față — tipurile de nod primesc
culori, fiecare nod poartă o insignă de tip, iar diagrama se încheie cu o
legendă:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` nu se schimbă și rămâne la locul lui; `/draw/arch2` este fața
pe care o luați când diagrama trebuie arătată. În v2 cadrele de graniță sunt
colorate — o culoare se alege cu un al treilea câmp opțional
(`b=AWS Region;cdn lb api;9`), sau draw alege o culoare pe care tipurile de nod
nu o folosesc. Muchiile care trebuie să ocolească o cutie rămân în cadrul căruia
îi aparțin.

## 3. Linia nodului

```
n=id;type;label[;sublabel][;position]
```

- **id** — numele folosit în `e=` și `b=`. Litere, cifre, punct, liniuță, liniuță de subliniere; nu poate începe cu o cifră sau cu un semn de punctuație.
- **type** — ce este cutia; de aici se decid culoarea și pictograma:

| tip | este |
|---|---|
| `fe` | interfață — navigator, aplicație, ecran |
| `be` | server — serviciu, proces, API |
| `db` | bază de date — Postgres, Redis, un depozit |
| `cloud` | nor sau serviciu gestionat |
| `ext` | sistem din afară — un terț |
| `sec` | securitate — autentificare, poartă, WAF |
| `bus` | magistrală — coadă, subiect, flux |
| `svc` | serviciu generic |

- **label** — textul din cutie.
- **sublabel** — al doilea rând, mai mic, opțional.
- **position** — unde merge cutia, opțional. O celulă `r0c1` (rândul 0, coloana 1) sau `r0c1w2` ca să acopere două coloane; ori pixeli `p40,80` sau `p40,80,120x48` pentru o cutie exactă.

Fără poziție, motorul așază cutiile singur, în ordinea dată (`/draw/arch2` o
face mai bine: așază graful în straturi — ordonate după dependență, puține
încrucișări — vedeți
[URL-urile diagramelor](../../1-overview/06-diagram-urls/en.md)).

## 4. Linia muchiei

```
e=from;to[;label][;variant]
```

- **from** / **to** — identificatori de nod. Amândoi trebuie să existe.
- **label** — textul de pe linie.
- **variant** — `main` pentru linia fluxului principal, `dash` pentru una secundară.

## 5. Linia graniței

```
b=label;id id …
```

Tot ce este numit după punct și virgulă este încadrat împreună sub acel nume.
O graniță fără membri este un 400.

## 6. Capcane

- **O muchie poate arăta doar spre un nod care există** — o greșeală într-un identificator este un 400, nu o linie pierdută în tăcere.
- **Un `n=` pe nod.** Identificatorii repetați sunt un 400; fiecare cutie are nevoie de al său.
- **O graniță enumeră membrii după identificator**, separați prin spațiu — nu creează nodurile.
- **Pozițiile sunt celule, nu pixeli**, decât dacă se scrie forma `p`. Un nod fără poziție este așezat de motor.
- **`grid=` fixează numărul de coloane** (1–12) pentru nodurile așezate; nodurile cu o celulă explicită își păstrează locul.
