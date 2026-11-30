---
x-title: Diagram případů užití — kdo to používá a k čemu
x-desc: 'Diagram případů užití x-cmd/draw (`/draw/uc`). Panáčci jako aktéři, ovály jako případy užití, hranice systému a závislosti `<<include>>` / `<<extend>>`. Parametry: `n=` prvek (`id;actor|label` nebo `id;uc|label`), `e=` asociace, `b=` hranice, `title=`, `w=/h=`.'
x-sidebar: diagram případů užití
x-keywords: 'diagram případů užití, draw, svg, uml, aktér, hranice systému'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram případů užití draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 03-uc'
---

# Diagram případů užití — kdo to používá a k čemu

Vlevo aktéři jako panáčci, vpravo případy užití jako ovály a kolem nich orámovaný samotný systém.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![K čemu draw slouží](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parametry

| parametr | význam | výchozí |
| --- | --- | --- |
| `n=` | prvek: `id;actor\|label[;sub]` nebo `id;uc\|label[;sub]` | — |
| `e=` | asociace: `from;to[;label]` | — |
| `b=` | hranice systému: `label;id id …` | — |
| `actors=` | aktéry dát doprava místo doleva | `left` |
| `title=` | titulek diagramu | — |
| `w=` / `h=` | velikost plátna | přirozená velikost |
| `v=` | zmrazit odpověď na verzi | nejnovější |

## 2. Jak se to kreslí

- **Aktéři** jsou panáčci v jednom sloupci; **případy užití** jsou ovály ve vlastním sloupci. `actors=right` obě strany prohodí.
- **Asociace jsou ortogonální** — vyjdou od aktéra, jdou mezerou mezi sloupci a vstoupí do oválu, takže jeden aktér sahající na několik případů užití nikdy nekreslí přes ovál.
- **Asociace** je obyčejná čára. Popisek `<<include>>` nebo `<<extend>>` z ní udělá čárkovanou závislost — tak UML říká „tento případ užití vždy potřebuje tamten“.
- **Hranice systému** (`b=`) je čárkovaný rámeček kolem případů užití.

## 3. Nástrahy

- **Druh je `actor` nebo `uc`** — cokoli jiného je 400.
- **Hranice rámuje jen případy užití** — když do ní dáte aktéra, rámeček obkreslí i jeho.
- **Případy užití jsou v jednom sloupci** — pořadí v URL je pořadí shora.
- **`+` v popisku se musí zakódovat** (`%2B`), jako všude jinde.
