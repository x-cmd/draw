---
x-title: 'Unde sunt apărările — date, URL-uri și cereri de ieșire'
x-desc: 'draw pune întregul grafic în URL, deci URL-ul este conținutul. Apărările nu țin așadar de „blocarea atacurilor”, ci de trei locuri: unde șirurile sunt lipite în HTML, unde un URL ajunge în navigare și unde preluăm ceva în numele utilizatorului. Pagina de față adună ce este deja făcut și îl transformă într-o listă de verificare pentru data viitoare când se adaugă o ieșire.'
x-sidebar: 'Unde sunt apărările'
x-keywords: 'securitate, apărare, xss, ssrf, escapare, codificare, csp, referrer, confidențialitate, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Unde sunt apărările — date, URL-uri și cereri de ieșire'
      inLanguage: 'ro'
      about: 'Unde își concentrează x-cmd/draw efortul de securitate: inserarea în HTML, URL-urile care ajung în navigare și cererile de ieșire făcute în numele utilizatorului'
---

# Unde sunt apărările — date, URL-uri și cereri de ieșire

---

## 0. Singurul lucru de ținut minte: **URL-ul este data**

Un link draw poartă **întregul grafic** (`?d=<the full chart JSON>` / `?tpl=<template>&d=<your change>`)
⇒ **linkul este însuși conținutul** ⇒ iar asta are consecințe:

| Consecință | Ce facem |
|---|---|
| Trimiterea linkului trimite conținutul | Tot ce iese este **codificat percent-encoding** (hub#239) — forma lizibilă rămâne în editor, pentru om |
| Un script terț din pagină poate citi întregul grafic | **Niciun script terț pe paginile al căror URL poartă date** (reclamele intră aici ⇒ fără reclame pe paginile editorului) |
| Un link ajuns într-un jurnal sau într-un rând de analiză devine conținut în sistemul altcuiva | Telemetria și jurnalele de erori înregistrează **calea și categoria, niciodată query-ul** |

Tot ce urmează decurge din acest singur fapt.

## 1. Unde șirurile sunt lipite în HTML

Paginile sunt asamblate prin concatenare de șiruri (`views/*.html` are sloturile, partea de TypeScript le completează)
⇒ **un slot neescapat este o injecție**.

**Regula: orice ne-a dat utilizatorul trece prin `esc()` înainte să ajungă în HTML.**

- O singură funcție de escapare sigură atât în text, cât și în atribute: `&` `<` `>` `"` `'`
- Atributele sunt mereu între ghilimele duble, deci nu pot fi închise
- „Furnizat de utilizator” acoperă: titluri, subtitluri, nume de serii, nume de categorii, valori, comenzi de terminal, text de adnotare, nume din legendă — **orice poate sosi într-un URL**

**Găurile de care ne-am lovit deja** (toate consemnate în [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- Pagina terminalului lipea query-ul brut în `value="…"` ⇒ un singur `"` închidea atributul și atașa un handler de eveniment
- Pagina de adnotare lipea un bloc JSON într-un `<div>` ⇒ JSON **nu** escapează `<` sau `/` ⇒ `</div><script>` închidea div-ul
- În editorul de grafice, **numele seriilor / numele categoriilor / valorile** intrau în `innerHTML` neescapate
- La cardul Gantt au scăpat `start` / `end`, deși toate celelalte câmpuri din aceeași funcție erau escapate

⇒ **Lecția**: când escaparea se face la locul apelului, următorul slot este cel care va fi uitat
⇒ deci **adăugarea unui slot este o revizie de securitate** (lista de verificare este în secțiunea 8).

## 2. Unde un URL ajunge în navigare

O adresă dată de utilizator ajunge în `href` / `src` / `location` / `window.open`
⇒ **regula: sunt permise doar `http:` și `https:`.**

- `javascript:` / `data:` / `vbscript:` sunt refuzate
  (`new URL('javascript:alert(1)')` le *acceptă* ⇒ a nu verifica înseamnă a nu apăra)
- Verificat o dată pe server și încă o dată în browser înainte să ajungă într-un `href` ⇒ apărare în profunzime

**Și partea mai profundă**: orice script terț din pagină poate citi `location.href` — întregul URL
⇒ **niciun script terț pe paginile al căror URL poartă date** (mult mai puternic decât orice politică de referrer).

## 3. Unde preluăm resurse în numele utilizatorului

Unele endpoint-uri preiau un fișier pentru utilizator (`?src=<a link to a file>`) ⇒ aceasta este **o cerere pe care o facem în locul lui**
⇒ **regula: listă permisă de protocoale + verificare pe intervale de adrese + reverificare la fiecare salt + timeout + plafon de dimensiune.**

| Poartă | Cum |
|---|---|
| Protocol | Doar `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` nu trec mai departe |
| Adresă | Judecată **după intervalul de adrese**, nu după prefixul șirului ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10` și IPv4 mapat în IPv6 |
| Redirecționări | **Nu sunt urmate automat** ⇒ le urmăm noi ⇒ **fiecare salt este reverificat** ⇒ un URL public care face 302 către `169.254.169.254` tot este refuzat |
| Timp | Un timeout ⇒ un upstream lent nu poate bloca pagina |
| Dimensiune | Corpul descărcat este plafonat ⇒ 1MB |

Implementarea trăiește în **bibliotecă**, astfel că Worker-ul site-ului și stratul HTTP propriu al bibliotecii împart **o singură** copie.

## 4. Porți pentru dimensiune și formă

Randarea este munca cea mai costisitoare ⇒ primește propriile porți:

| Poartă | Exemplu |
|---|---|
| Lungimea parametrilor | `?d=` 16000 caractere · `?m=` (mermaid) 6000 · QR 1000 · specificație preluată 1MB · corpul cererii 64KB |
| Dimensiunea pânzei | Fixată între 200–1600 × 140–1200 ⇒ nu poate fi folosită ca amplificator |
| Timp | Cererile de ieșire au timeout |

## 5. Cache-ul

O greșeală de cache înseamnă **a arăta graficul unei persoane alteia**, așa că:

- **Cheia de cache conține întregul query** ⇒ două `?d=` diferite nu se amestecă niciodată
- **Adresare după conținut plus verificare de integritate** ⇒ o arhivă alterată nu se mai potrivește cu amprenta ei ⇒ refuzată
- **Cache-ul negativ este oprit explicit** ⇒ un hash greșit nu poate fi „încălzit”, iar o limitare temporară de rată nu poate rămâne înghețată
- **Răspunsurile autentificate nu intră niciodată într-un cache public** ⇒ `no-store` + `Vary: Authorization`

## 6. Autentificare și confidențialitate

| | Ce facem |
|---|---|
| Autentificare | **Delegată integral către hub** ⇒ nicio comparare locală de parole, niciun secret scris în cod |
| Cookie-uri | **Niciunul** ⇒ fără fixare de sesiune, fără nevoie de jeton CSRF |
| Telemetrie | Doar **categoria** (pagină/randare/PNG/tip de grafic) și codul de stare ⇒ fără query, fără IP, fără user agent, fără cookie |
| Jurnale de erori | Stiva merge în jurnalul serverului; clientul primește doar `internal error (ref <rid>)` ⇒ fără stivă, fără căi interne ⇒ iar **query-ul nu este jurnalizat** |
| Terți | Fără scripturi terțe pe paginile care poartă date; `Referer`-ul scriptului de reclame este `no-referrer` ⇒ nu se trimite nici măcar calea |

## 7. Antete de răspuns (de ce ar avea nevoie mai întâi un CSP)

**Site-ul nu are astăzi CSP / `nosniff` / `X-Frame-Options`** — nu fiindcă ar fi fost uitate, ci pentru că un CSP **nu este încă posibil**:

1. Editorul de grafice are **5 apeluri `new Function`** (ele rulează **sursele statice ale funcțiilor din propria bibliotecă**, livrate de server — nu datele utilizatorului).
   ⇒ **În clipa în care un parametru din URL poate ajunge în acea insulă de date, devine RCE în client** ⇒ trebuie mai întâi importate direct.
2. **Două blocuri `<script>` inline** (un IIFE fix și sursa unei funcții compilate) ⇒ mutate într-un fișier sau folosite cu nonce/hash.
3. Scripturile terțe (Scalar dintr-un CDN, scriptul de statistici) au nevoie de **SRI**.

⇒ Vestea bună: nu există **niciun handler de eveniment în atribute HTML** nicăieri ⇒ `script-src` nu are nevoie de `unsafe-inline` pentru ele.

⇒ Ordinea: ① eliminarea apelurilor `new Function` ② externalizarea scripturilor inline ③ apoi CSP ④ apoi `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Șase întrebări înainte de a adăuga o ieșire

Aceasta este partea paginii gândită să fie folosită direct.

1. **Valoarea vine de la utilizator?** ⇒ este escapată înainte să ajungă în HTML? schema este verificată înainte să ajungă în `href`/`src`?
2. **URL-ul acestei pagini poartă date?** ⇒ dacă da, **niciun script terț** (reclamele incluse).
3. **Adresa aceasta vine de la utilizator?** ⇒ o preluăm noi pentru el? ⇒ protocolul / intervalul de adrese / fiecare salt sunt verificate?
4. **Are această valoare un plafon?** ⇒ lungime, număr, adâncime, timeout.
5. **Răspunsul acesta va fi pus în cache?** ⇒ cheia de cache cuprinde diferența? ⇒ dacă poartă date, nu are voie într-un cache public.
6. **Va ajunge într-un jurnal sau în statistici?** ⇒ dacă poartă un query, înseamnă că scriem conținutul utilizatorului în sistemul altcuiva ⇒ nu faceți asta.

⇒ Când aveți îndoieli, deschideți lista de verificare din [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ Ați găsit o breșă? Notați-o într-un issue (cu **reproducere** și **măsurătoare**) ⇒ reparați-o în **stratul comun**
(o singură reparare în bibliotecă folosește deopotrivă site-ului și CLI-ului).

---

Vezi și: [URL-uri lizibile](10-readable-urls/en.md) · [Șabloane de grafice și înlocuirea parametrilor](09-chart-templates/en.md) · [Implementați-l singur](05-self-hosting/en.md)
