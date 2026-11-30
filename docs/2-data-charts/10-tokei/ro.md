---
x-title: Compoziția codului — cifrele din tokei ca grafic
x-desc: 'Graficul de compoziție a codului din x-cmd/draw (`/draw/tokei`). Ia JSON-ul de la `tokei --output json` și desenează o coloană stivuită pe limbaj: cod, comentarii, rânduri goale. Parametri: `d=` json-ul tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: compoziția codului
x-keywords: compoziția codului, tokei, draw, svg, statistici de depozit, statistici de limbaje
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'graficul de compoziție a codului din draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 10-tokei'
---

# Compoziția codului — cifrele din tokei ca grafic

`/draw/tokei` ia JSON-ul pe care îl tipărește `tokei --output json` și îl desenează:
o coloană pe limbaj, împărțită în **cod**, **comentarii** și **rânduri goale**.

## Exemple (URL-ul dă ceea ce vedeți; clic-ul deschide vederea)

### Limbajele unui depozit

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Compoziția codului](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Aceeași imagine prin endpoint-ul obișnuit de bare — `stack=1` și trei serii:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Compoziția codului · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Patru feluri de a-l așeza

`?layout=` alege forma. Implicită este coloana stivuită; celelalte trei
întind datele cum face un [grafic fluture](../11-butterfly/en.md).

| `layout=` | ce obțineți |
|---|---|
| `bar` (implicit) | o coloană stivuită pe limbaj — cod, comentarii, rânduri goale — iar când intrarea are numere de fișiere, o **linie de fișiere pe propria axă din dreapta** (fișierele și rândurile nu sunt aceeași măsură; o singură axă ar minți) |
| `butterfly` | codul în stânga, comentarii + rânduri goale în dreapta (o scară, ca lungimile să se compare), fișierele ca o linie peste partea stângă |
| `files` | numerele de fișiere în stânga, cele trei numere de rânduri în dreapta — două scări, pentru că unitățile diferă |
| `tb` | aceleași date în picioare: barele cresc în sus și în jos, nu la stânga și la dreapta |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Două feluri de a-i da cifrele

**Cel scurt — `langs=`, și pe acesta îl recomandăm:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Fiecare element este `limbaj:cod:comentarii:rânduri goale[:fișiere]`, separat prin virgule;
ultimele trei pot lipsi. Este cam de opt ori mai scurt decât forma JSON,
iar o persoană — sau un agent — îl citește fără să dezescapeze nimic. Al patrulea număr, opțional, este
**numărul de fișiere**, cel pe care îl desenează linia de fișiere și așezarea `files`.

**Cel de mașină — `d=`, JSON-ul pe care îl tipărește `tokei --output json`:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Din amândouă iese aceeași imagine. Forma JSON ia ieșirea proprie a lui tokei întocmai,
inclusiv detaliul pe fișier: numărul de intrări `reports` este numărul de fișiere,
așa că o rulare completă tokei vă dă linia de fișiere pe gratis. Forma cu proprietăți este cea de pus într-un README.

## 3. Parametri

| parametru | sens | implicit |
|---|---|---|
| `langs=` | forma scurtă: `Lang:code:comments:blanks[:files]`, separată prin virgule | — |
| `layout=` | `bar` (implicit), `butterfly`, `files` sau `tb` | `bar` |
| `d=` | forma JSON (ieșirea proprie a lui tokei, sau o submulțime tăiată) | — |
| `title=` | titlul graficului | — |
| `unit=` | unitatea de lângă valori | — |
| `w=` / `h=` | mărimea pânzei | 760 × 440 |
| `t=` | înfățișarea (familiile de bare) | — |
| `scheme=` | `dark` / `light` | automat |

## 4. Intrarea

`tokei --output json` tipărește un obiect pe limbaj:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

Ieșirea întreagă merge — `reports` și `children` pe fișier sunt citite și
ignorate; se folosesc doar cele trei totaluri pe limbaj. Un obiect tăiat doar cu
aceste trei numere pe limbaj merge și el, și pe acesta îl vreți
când URL-ul trebuie să rămână scurt.

Endpoint-ul face două lucruri în locul vostru:

- rândul `Total` pe care îl adaugă tokei **nu** este desenat ca coloană;
- limbajele sunt sortate după total, **cel mai mare întâi**.

## 5. POST direct din tokei

Corpul unui POST este JSON-ul, deci totul este o singură țeavă:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Doar ce a schimbat PR-ul

Pentru un pull request, rulați tokei pe fișierele pe care le atinge diff-ul:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

și trimiteți asta. Graficul arată atunci incrementul, nu depozitul întreg —
cifra pe care cine revizuiește o vrea cu adevărat. Același truc dă unei
versiuni graficul «ce s-a schimbat de la ultima etichetă».

## 7. Capcane

- **Intrarea trebuie să aibă forma lui tokei** — un obiect `limbaj → {code, comments, blanks}`. Orice altceva este un 400, cu forma așteptată în mesaj.
- **Limbajele goale sunt lăsate deoparte** — un limbaj cu zero cod, zero comentarii și zero rânduri goale nu primește coloană.
- **Numărătoarea este în rânduri, nu în octeți** — `code` din tokei este numărul de rânduri de cod; graficul nu spune nimic despre mărimea fișierului.
- **`t=` alege culorile, nu forma** — graficul este mereu o coloană stivuită; pentru altă formă, folosiți endpoint-ul obișnuit `type=bar`.
