---
x-title: URL-uri de diagrame — o gramatică, opt feluri
x-desc: 'Cum se scrie URL-ul unei diagrame draw: `n=` nod (`id;type;label[;sub][;pos]`), `e=` muchie (`from;to[;label][;variant]`), `b=` grup (`label;id id`). O singură gramatică pentru archmap, arch2, seq, uc, dataflow, lifecycle, erd și class — plus tabelul de tipuri de nod pentru fiecare fel.'
x-sidebar: URL-uri de diagrame
x-keywords: url diagramă, diagramă de arhitectură, diagramă de secvență, caz de utilizare, erd, diagramă de clase, ciclu de viață, flux de date, sintaxă nod, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL-uri de diagrame draw — o gramatică, opt feluri'
      inLanguage: 'ro'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# URL-uri de diagrame — o gramatică, opt feluri

Graficele de date iau parametri plați (`labels=`, `values=`, `series=`).
Diagramele iau un **tabel de proprietăți**: fiecare nod, fiecare muchie și
fiecare grup este un rând `id;type;label` despărțit prin punct și virgulă.

Rostul paginii: **se învață o singură dată.** Diagramele de arhitectură, de
secvență, de cazuri de utilizare, fluxul de date, ciclul de viață, ERD și
diagramele de clase citesc aceiași trei parametri, în aceeași ordine, cu
aceiași separatori. Se schimbă doar *vocabularul* — ce nume de tip acceptă
un fel.

## 1. Cele trei rânduri

```text
n=id;type;label[;sub][;pos]     un nod       (se repetă)
e=from;to[;label][;variant]      o muchie     (se repetă)
b=label;id id …                  un grup      (se repetă)
```

### n= — un nod

| câmp | obligatoriu | ce este |
|---|---|---|
| `id` | da | numele folosit în `e=` și `b=`. Litere, cifre, punct, liniuță, liniuță jos; nu poate începe cu un semn de punctuație |
| `type` | da | ce *este* nodul — hotărăște culoarea, insigna și forma. Fiecare fel are vocabularul lui (§3) |
| `label` | da | textul de pe nod |
| `sub` | nu | un al doilea rând, mai mic. `%0A` în interior mai rupe rânduri — așa își listează câmpurile un tabel ERD |
| `pos` | nu | unde stă. O celulă de grilă `r0c1`, o întindere `r0c1w2`, sau pixeli `p40,80[,120x48]`. Lăsat gol, motorul așază graful în straturi (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
poziția = rândul 1, coloana 0, lat de două coloane.

Punctele și virgulele de la final se ignoră — `n=api;be;API Gateway;;` este
același nod.

### e= — o muchie

```text
e=from;to[;label][;variant]
```

`from` și `to` sunt id-uri de nod; ambele trebuie să existe, altfel este 400.
`label` este textul de pe linie. `variant` spune cum se desenează linia:

| fel | variant | ce desenează |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | linia care poartă fluxul principal (mai închisă, mai groasă) |
| la fel | `dash` | o linie secundară (întreruptă) |
| seq | `dash` | un răspuns — ultimul câmp al rândului de mesaj |
| uc | — | o etichetă `<<include>>` / `<<extend>>` desenează linia întreruptă |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — un grup

```text
b=label;id id …
```

Tot ce este numit după punct și virgulă este încadrat împreună sub eticheta
aceea: o graniță de sistem într-o diagramă de arhitectură, un culoar într-o
diagramă de secvență, caseta sistemului într-o diagramă de cazuri de
utilizare. Id-urile trebuie să existe deja — un grup nu creează niciodată
noduri. `b=` scris de mai multe ori desenează mai multe grupuri.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

Un **al treilea câmp**, opțional, alege culoarea cadrului — un număr de
paletă 1–10 (`b=AWS Region;cdn lb api;9`). Lăsat gol, draw alege o culoare
pe care tipurile de nod ale diagramei nu o folosesc, așa că cadrul nu se
confundă cu casetele pe care le înconjoară.

## 2. Poziții

| formă | înțeles |
|---|---|
| `r0c1` | rândul 0, coloana 1 |
| `r0c1w2` | rândul 0, coloana 1, lat de două coloane |
| `r1c0h2` | rândul 1, coloana 0, înalt de două rânduri |
| `p40,80` | 40 de pixeli de la stânga, 80 de sus |
| `p40,80,120x48` | la fel, cu o casetă exactă de 120×48 |

Celulele grilei se numără de la zero. Două noduri în aceeași celulă înseamnă 400.

**Fără poziție**, motorul așază nodurile singur — pentru diagramele de
arhitectură, ciclu de viață, flux de date și clase asta înseamnă o
**așezare în straturi**: rang după dependență (sursele întâi, destinațiile
la urmă), ordine în strat ca muchiile să nu se încrucișeze, și aliniere cu
vecinii. Grupurile (`b=`) devin casete strânse, ale lor — nodurile fără legătură
nu sunt măturate înăuntru. O diagramă fără nicio poziție rămâne lizibilă:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (implicit) pune straturile unul lângă altul — o arhitectură se citește de la stânga la dreapta.
- `dir=tb` le stivuiește — un automat de stări se citește de sus în jos.
- `grid=N` cere grila în loc: N pe rând, în ordinea în care au fost scrise.
- Poziții date doar unora dintre noduri: restul aterizează lângă vecini, nu în colțul din stânga sus.

> **Pentru cine folosește biblioteca**: pachetul `@x-cmd/draw` livrează
> așezarea *generică* (umple grila în ordinea scrierii) — algoritmii mai buni
> nu sunt publicați odată cu el. Biblioteca lasă un punct de montare:
> apelantul își poate conecta propriul motor (`renderArchCore({ layout })`).
> În URL nu există un parametru de motor — alegerea motorului este treaba
> apelantului.

Într-o **diagramă de secvență** poziția este coloana în care stă participantul
(`r0c0`, `r0c1`, … — un rând, multe coloane). Într-o **diagramă de cazuri de
utilizare** poziția este opțională; lăsată goală, actorii se aliniază la
stânga, iar cazurile de utilizare într-o coloană la dreapta.

## 3. Vocabularul fiecărui fel

Aceeași gramatică, alte nume de tip. Este singurul lucru de căutat pe fel.

| fel | cale | tipuri de nod | cum arată |
|---|---|---|---|
| Arhitectură | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | casetă colorată + insignă de tip |
| Arhitectură (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | casetă simplă |
| Secvență | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | casetă de antet deasupra liniei de viață |
| Caz de utilizare | `/draw/uc` | `actor` `uc` | omuleț / oval |
| Flux de date | `/draw/dataflow` | `process` `store` `source` `sink` | dreptunghi / cilindru / rotund |
| Ciclu de viață | `/draw/lifecycle` | `state` `decision` `terminal` | cerc / romb / cerc |
| ERD | `/draw/erd` | `table` `view` | casetă cu lista de câmpuri |
| Clasă | `/draw/class` | `class` `iface` `enum` | casetă cu lista de membri |

Cele opt tipuri de arhitectură:

| tip | este |
|---|---|
| `fe` | front-end — browser, aplicație, UI |
| `be` | back-end — serviciu, worker, API |
| `db` | bază de date — Postgres, Redis, un depozit |
| `cloud` | serviciu cloud sau gestionat |
| `sec` | securitate — auth, gateway, WAF |
| `bus` | bus — coadă, topic, flux |
| `svc` | serviciu generic |
| `ext` | sistem extern — un terț |

Un tip pe care felul nu îl cunoaște dă 400, cu lista celor pe care le
cunoaște — eroarea spune ce trebuie scris.

## 4. Un exemplu lucrat

Un flux de date, patru noduri, trei muchii, un depozit:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — o sursă, fără al doilea rând, la rândul 0 coloana 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — un proces cu un rând secundar.
- `e=raw;extract;rows` — o muchie cu etichetă. Ambele id-uri există, deci se desenează.
- `store` este `store`, deci primește forma de cilindru; `dash` este `process`, deci primește un dreptunghi.

Aceeași gramatică cu alt vocabular este o diagramă de cazuri de utilizare:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Text pe mai multe rânduri

Un `%0A` în câmpul `sub` rupe rândul. Așa își listează câmpurile un tabel
ERD și membrii o clasă:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

În **ERD** și **class** fiecare rând este desenat ca un rând de tabel: numele
la stânga, tipul la dreapta cu un font monospațiat și o insignă de cheie în
față. Rândul se desparte la primul două puncte *din afara* parantezelor, așa
că o metodă își păstrează parametrii — `charge(amount: Money): Result` este
membrul `charge(amount: Money)` de tip `Result`.

| rând | se citește ca |
|---|---|
| `id:int (pk)` | nume `id`, tip `int`, cheie primară |
| `user_id:int (fk)` | nume `user_id`, tip `int`, cheie străină |
| `slug:text (uk)` | nume `slug`, tip `text`, cheie unică |
| `greet(): void` | nume `greet()`, tip `void` |
| `+ id:int` | `+` este un marcaj de vizibilitate UML (în URL se scrie `%2B`) |

## 6. Codificare

Separatorii `;` `=` `,` `:` `/` `@` și `-` rămân cum sunt. Orice altceva care
are înțeles într-un URL trebuie escapat:

| caracter | se scrie | de ce |
|---|---|---|
| spațiu | `%20` | `+` înseamnă și spațiu într-un query string, deci nu se scrie niciodată un `+` crud |
| `+` | `%2B` | un plus literal |
| `&` | `%26` | separă parametrii |
| `#` | `%23` | începe fragmentul |
| `<` `>` | `%3C` `%3E` | pentru `<<include>>` |
| rând nou | `%0A` | pentru text pe mai multe rânduri |

## 7. Încearcă în browser

Fiecare fel de diagramă are o pagină explore: `/draw/explore/arch2?n=…` (și
la fel pentru `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`,
`archmap`, `mindmap`).

Pagina arată diagrama și **parametrii ca tabel editabil** — un rând pentru
fiecare `n=` / `e=` / `b=`. Schimbi o valoare și diagrama se redesenează pe
măsură ce scrii; adaugi un rând ca să adaugi un nod sau o muchie; ștergi un
rând ca să scoți unul. Dacă greșești, reclamația serverului apare întocmai
("unknown type "Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)"), iar
diagrama păstrează ultima versiune care s-a desenat.

**Copy Markdown** / **Copy HTML** îți dau apoi URL-ul pe care tocmai l-ai
construit — diagrama ca legătură, nu ca poza unei diagrame.

## 8. Steaguri de randare

| parametru | ce face |
|---|---|
| `legend=0` | fără legendă jos |
| `paper=1` | pune o grilă slabă de pătrate sub diagramă — unei diagrame mari îi dă o „foaie de hârtie” pe care să stea |
| `dir=lr\|tb` | direcția așezării automate: straturi unul lângă altul (implicit) sau stivuite |
| `bstyle=tint\|dash\|faint\|glow\|plain` | cum se desenează grupurile (`b=`): regiune colorată (implicit, fără bordură) / cadru întrerupt / liniuțe mai șterse / linie cu strălucire / doar eticheta |
| `title=` | titlul diagramei |
| `w=` / `h=` | lățime / înălțime minimă |
| `v=N` | îngheață răspunsul la o versiune |

**Unde se duce titlul.** Fiecare tip de grafic — cele de bază și stratul
ECharts deopotrivă — își pune titlul în **stânga sus** și rezervă banda de
dedesubt, ca desenul să nu înceapă pe sub titlu. În stratul ECharts poziția
titlului se poate suprascrie (`title.left` / `title.top`); dacă se face asta,
banda se rezervă de la locul în care a fost pus titlul.

## 9. Alte feluri, alte gramatici

Trei căi de diagramă nu folosesc tabelul de proprietăți, pentru că au un
standard al lor:

| cale | parametru | ce primește |
|---|---|---|
| `/draw/mindmap` | `n=` | o cale: `n=Rădăcină/Copil/Nepot`, una pe ramură |
| `/draw/mermaid` | `m=` | sursa unui flowchart Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | sursa unui Gantt Mermaid |

## 10. Capcane

- **O muchie poate indica doar un nod care există.** O greșeală de tastare într-un id este 400, niciodată o linie scăpată în tăcere.
- **Un `n=` pe nod.** Id-urile repetate sunt 400.
- **Un grup listează id-uri, nu le creează.**
- **Pozițiile sunt celule de grilă, nu pixeli**, decât dacă se scrie forma `p`.
- **Vocabularul de tipuri este pe fel.** `process` nu este un tip într-o diagramă de arhitectură; `fe` nu este un tip într-o diagramă de flux de date.
- **O etichetă mai lată decât golul dintre două noduri împinge coloanele** — motorul lățește coloana ca eticheta să aibă loc, în loc să cadă peste un nod.
