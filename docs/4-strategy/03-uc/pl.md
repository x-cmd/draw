---
x-title: Diagram przypadków użycia — kto z tego korzysta i po co
x-desc: 'Diagram przypadków użycia x-cmd/draw (`/draw/uc`). Aktorzy jako patyczaki, przypadki użycia jako owale, granica systemu oraz zależności `<<include>>` / `<<extend>>`. Parametry: `n=` element (`id;actor|label` albo `id;uc|label`), `e=` asocjacja, `b=` granica, `title=`, `w=/h=`.'
x-sidebar: diagram przypadków użycia
x-keywords: 'diagram przypadków użycia, draw, svg, uml, aktor, granica systemu'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram przypadków użycia draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 03-uc'
---

# Diagram przypadków użycia — kto z tego korzysta i po co

Aktorzy po lewej jako patyczaki, przypadki użycia po prawej jako owale, a sam system w ramce wokół nich.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![Do czego służy draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parametry

| parametr | znaczenie | domyślnie |
| --- | --- | --- |
| `n=` | element: `id;actor\|label[;sub]` albo `id;uc\|label[;sub]` | — |
| `e=` | asocjacja: `from;to[;label]` | — |
| `b=` | granica systemu: `label;id id …` | — |
| `actors=` | umieść aktorów po prawej zamiast po lewej | `left` |
| `title=` | tytuł diagramu | — |
| `w=` / `h=` | rozmiar płótna | rozmiar naturalny |
| `v=` | zatrzymaj odpowiedź na wersji | najnowsza |

## 2. Jak to jest rysowane

- **Aktorzy** to patyczaki w kolumnie; **przypadki użycia** to owale we własnej kolumnie. `actors=right` zamienia strony.
- **Asocjacje są ortogonalne** — wychodzą od aktora, idą szczeliną między kolumnami i wchodzą w owal, więc aktor sięgający kilku przypadków użycia nigdy nie rysuje po owalu.
- **Asocjacja** to zwykła linia. Etykieta `<<include>>` albo `<<extend>>` zamienia ją w przerywaną zależność — tak UML mówi „ten przypadek użycia zawsze potrzebuje tamtego”.
- **Granica systemu** (`b=`) to przerywana ramka wokół przypadków użycia.

## 3. Pułapki

- **Rodzaj to `actor` albo `uc`** — cokolwiek innego jest 400.
- **Granica otacza tylko przypadki użycia** — wstawienie aktora rysuje ramkę także wokół niego.
- **Przypadki użycia stoją w jednej kolumnie** — kolejność w URL jest kolejnością od góry.
- **`+` w etykiecie trzeba zakodować** (`%2B`), jak wszędzie indziej.
