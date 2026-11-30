---
x-title: Diagramă de secvență — cine vorbește cu cine și în ce ordine
x-desc: 'Diagramă de secvență x-cmd/draw (`/draw/seq`). Participanții sus, un mesaj pe linie, timpul coboară — ordinea parametrilor `e=` este ordinea mesajelor. Parametri: `n=` participant, `e=` mesaj (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: diagramă de secvență
x-keywords: diagramă de secvență, draw, svg, uml, interacțiune, linie de viață
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramă de secvență draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 04-seq'
---

# Diagramă de secvență — cine vorbește cu cine și în ce ordine

O diagramă de secvență adevărată: participanții stau sus, fiecare mesaj cade pe
o linie, timpul coboară. **Ordinea parametrilor `e=` din URL este ordinea
mesajelor** — scrieți-le pe măsură ce se întâmplă.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![O cerere](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parametri

| parametru | sens | implicit |
|---|---|---|
| `n=` | un participant: `id;type;label[;sub][;pos]` — unul pe participant | — |
| `e=` | un mesaj: `from;to[;label][;dash]` — repetați în ordinea în care se întâmplă | — |
| `f=` | o ramură: `kind;guard;start;end` — indecșii mesajelor, ambele capete incluse | — |
| `title=` | titlul diagramei | — |
| `w=` / `h=` | dimensiunea pânzei | mărime naturală |
| `v=` | înghețați răspunsul la o versiune | cea mai nouă |

Tipurile de participanți sunt aceleași ca peste tot — `fe` (aplicația
voastră), `be` (un serviciu), `db` (un depozit), `cloud`, `ext`, `sec`,
`bus`, `svc` — și colorează caseta de antet.

## 2. Cum se desenează

- **Participanții** stau pe un rând; `pos` (`r0c0`, `r0c1`, …) spune care coloană.
- **Liniile de viață** coboară din caseta fiecărui participant.
- **Un mesaj** este o săgeată de la o linie de viață la cealaltă, pe propria linie.
- **Un răspuns** este aceeași săgeată cu linie întreruptă — scrieți `dash` ca ultim câmp: `e=worker;app;200 with metadata;dash`.
- **Barele de activare** — bara subțire de pe o linie de viață — marchează intervalul în care participantul este ocupat: de la mesajul primit până la următorul pe care îl trimite.

## 3. Fragmente — alt / else / opt / loop

O ramură este o casetă în jurul mesajelor pe care le acoperă.
`f=kind;guard;start;end` spune care: **indecșii mesajelor sunt ordinea
parametrilor `e=`**, numărați de la zero.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** urmat de **`else`** împart o casetă, cu un separator întrerupt între cele două ramuri — felul UML de a spune «se întâmplă una dintre acestea».
- **`opt`** (opțional), **`loop`**, **`par`** și **`break`** sunt casete simple.
- Tipul este primul câmp, deci eticheta de pe casetă se citește `alt [ok]`.

## 4. Capcane

- **Ordinea din URL este ordinea în timp.** Motorul nu sortează; desenează mesajul 1 pe prima linie, mesajul 2 pe a doua.
- **Un `+` dintr-o etichetă trebuie codificat** (`%2B`) — într-un query un `+` gol înseamnă un spațiu.
- **Un mesaj către un participant necunoscut este un 400**, nu o săgeată omisă.
- **Un participant are nevoie de un `pos`** (`r0c0`, `r0c1`, …), altfel cade peste altul.
- **Indecșii unui fragment trebuie să existe** — `f=alt;ok;0;9` pe trei mesaje este un 400, nu o casetă tăiată în tăcere.
