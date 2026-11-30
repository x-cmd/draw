---
x-title: "Diagram tříd — typy a jak drží pohromadě"
x-desc: "Diagram tříd v x-cmd/draw (`/draw/class`). Třídy, rozhraní a výčty; členové jsou uvnitř uzlu, jeden na řádek. Stejný model URL jako u diagramu architektury."
x-sidebar: "diagram tříd"
x-keywords: "diagram tříd, class diagram, 类图, draw, svg, uml, typy"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw diagram tříd"
      inLanguage: "cs"
      about: "x-cmd/draw 06-class"
---

# Diagram tříd — typy a jak drží pohromadě

Veřejné typy knihovny, nakreslené tak, jak by se daly do návrhu: členové v
každém rámečku, vztahy na šipkách.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Diagram tříd](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Tohle jsou vlastní vstupy draw: `draw()`, části, které kreslí jednotlivé
diagramy, a `DrawResult`, který všechny vracejí.

## 1. Parametry

| parametr | význam | výchozí |
|---|---|---|
| `n=` | třída: `id;type;label;members;pos` | — |
| `e=` | vztah: `from;to[;label]` | — |
| `b=` | skupina: `label;id id …` | — |
| `title=` | název diagramu | — |
| `w=` / `h=` | velikost plátna | přirozená velikost |

## 2. Jak se píšou členové

Seznam členů je čtvrté pole uzlu, **jeden na řádek, oddělení `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Dva řádky: `spec: object` a `returns: DrawResult`. Metoda se čte tak, jak by
se psala v kódu — `greet(): void`.

Každý řádek se kreslí jako **řádek člena**: název vlevo, typ vpravo
(neproporčně, aby se typy ve sloupci srovnaly). Řez je u první dvojtečky
*mimo* závorky, takže metoda si nechá parametry:
`charge(amount: Money): Result` je člen `charge(amount: Money)` typu `Result`.

**Viditelnost** — Řádek začínající `+`, `-` nebo `#` dostane tuto značku před sebe. Doslovné
`+` se píše `%2B` (v dotazovém řetězci holé `+` znamená mezeru).

**Vztahy** — Popisek hrany určuje značení: `extends` kreslí plnou čáru s dutým
trojúhelníkem (dědičnost), `implements` čárkovanou čáru s dutým trojúhelníkem.
Jakýkoli jiný popisek je obyčejná asociace.

## 3. Slovník

| typ | je to |
|---|---|
| `class` | třída |
| `iface` | rozhraní |
| `enum` | výčet |

## 4. Pasti

- **Seznam členů je čtvrté pole** — `id;type;name;members;pos`.
- **`%0A` je konec řádku** — obyčejná mezera dá celý seznam na jeden řádek.
- **Vztahy jsou hrany a popisek je vlastní** — `e=user;repo;implements`.
  draw nezná klíčová slova daného jazyka.
