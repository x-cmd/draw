---
x-title: "Diagramă de clase — tipurile și cum se țin împreună"
x-desc: "Diagramă de clase din x-cmd/draw (`/draw/class`). Clase, interfețe și enumerări; membrii stau în nod, câte unul pe linie. Același model de URL ca la diagrama de arhitectură."
x-sidebar: "diagramă de clase"
x-keywords: "diagramă de clase, class diagram, 类图, draw, svg, uml, tipuri"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw diagramă de clase"
      inLanguage: "ro"
      about: "x-cmd/draw 06-class"
---

# Diagramă de clase — tipurile și cum se țin împreună

Tipurile publice ale unei biblioteci, desenate cum s-ar pune într-un
document de proiect: membrii în fiecare casetă, relațiile pe săgeți.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Diagramă de clase](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Acestea sunt intrările proprii ale lui draw: `draw()`, părțile care
desenează fiecare diagramă și `DrawResult`, pe care toate îl întorc.

## 1. Parametri

| parametru | sens | implicit |
|---|---|---|
| `n=` | o clasă: `id;type;label;members;pos` | — |
| `e=` | o relație: `from;to[;label]` | — |
| `b=` | un grup: `label;id id …` | — |
| `title=` | titlul diagramei | — |
| `w=` / `h=` | mărimea pânzei | mărime naturală |

## 2. Scrierea membrilor

Lista de membri este al patrulea câmp al nodului, **câte unul pe linie, separați prin `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Două linii: `spec: object` și `returns: DrawResult`. O metodă se citește cum
s-ar scrie în cod — `greet(): void`.

Fiecare linie se desenează ca un **rând de membru**: numele la stânga, tipul
la dreapta (lățime fixă, ca tipurile să se alinieze pe coloană). Tăietura este
la primul două puncte *în afara* parantezelor, așa că o metodă își păstrează
parametrii: `charge(amount: Money): Result` este membrul
`charge(amount: Money)` de tip `Result`.

**Vizibilitate** — O linie care începe cu `+`, `-` sau `#` primește acest semn în față. Un `+`
literal se scrie `%2B` (într-un șir de interogare un `+` gol înseamnă spațiu).

**Relații** — Eticheta muchiei hotărăște notația: `extends` desenează o linie continuă cu
un triunghi gol (moștenire), `implements` o linie întreruptă cu un triunghi
gol. Orice altă etichetă este o asociere obișnuită.

## 3. Vocabularul

| tip | este |
|---|---|
| `class` | o clasă |
| `iface` | o interfață |
| `enum` | o enumerare |

## 4. Capcane

- **Lista de membri este al patrulea câmp** — `id;type;name;members;pos`.
- **`%0A` este un rând nou** — un spațiu obișnuit pune toată lista pe o linie.
- **Relațiile sunt muchii, iar eticheta este proprie** — `e=user;repo;implements`.
  draw nu cunoaște cuvintele-cheie ale limbajului.
