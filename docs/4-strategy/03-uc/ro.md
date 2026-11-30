---
x-title: Diagramă de cazuri de utilizare — cine o folosește și pentru ce
x-desc: 'Diagramă de cazuri de utilizare x-cmd/draw (`/draw/uc`). Actori ca omuleți, cazuri de utilizare ovale, o graniță de sistem și dependențe `<<include>>` / `<<extend>>`. Parametri: `n=` element (`id;actor|label` sau `id;uc|label`), `e=` asociere, `b=` graniță, `title=`, `w=/h=`.'
x-sidebar: diagramă de cazuri de utilizare
x-keywords: 'diagramă de cazuri de utilizare, draw, svg, uml, actor, graniță de sistem'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramă de cazuri de utilizare draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 03-uc'
---

# Diagramă de cazuri de utilizare — cine o folosește și pentru ce

Actori în stânga ca omuleți, cazuri de utilizare în dreapta ca ovale, iar sistemul însuși încadrat în jurul lor.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![La ce folosește draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parametri

| parametru | sens | implicit |
| --- | --- | --- |
| `n=` | un element: `id;actor\|label[;sub]` sau `id;uc\|label[;sub]` | — |
| `e=` | o asociere: `from;to[;label]` | — |
| `b=` | granița sistemului: `label;id id …` | — |
| `actors=` | pune actorii în dreapta, nu în stânga | `left` |
| `title=` | titlul diagramei | — |
| `w=` / `h=` | dimensiunea pânzei | dimensiune naturală |
| `v=` | îngheață răspunsul la o versiune | cea mai nouă |

## 2. Cum este desenată

- **Actorii** sunt omuleți într-o coloană; **cazurile de utilizare** sunt ovale într-o coloană a lor. `actors=right` schimbă cele două laturi.
- **Asocierile sunt ortogonale** — pleacă de la actor, coboară prin spațiul dintre coloane și intră în oval, astfel un actor care ajunge la mai multe cazuri de utilizare nu desenează niciodată peste un oval.
- **O asociere** este o linie continuă. O etichetă `<<include>>` sau `<<extend>>` o transformă într-o dependență întreruptă — așa spune UML „acest caz de utilizare are mereu nevoie de celălalt”.
- **Granița sistemului** (`b=`) este caseta întreruptă din jurul cazurilor de utilizare.

## 3. Capcane

- **Tipul este `actor` sau `uc`** — orice altceva este un 400.
- **O graniță încadrează doar cazuri de utilizare** — dacă puneți un actor înăuntru, caseta îl încadrează și pe el.
- **Cazurile de utilizare stau într-o coloană** — ordinea din URL este ordinea de sus.
- **Un `+` dintr-o etichetă trebuie codificat** (`%2B`), ca peste tot.
