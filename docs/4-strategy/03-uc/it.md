---
x-title: 'Diagramma dei casi d''uso — chi lo usa, e per che cosa'
x-desc: 'Diagramma dei casi d''uso di x-cmd/draw (`/draw/uc`). Attori a omino, casi d''uso ovali, un confine di sistema e dipendenze `<<include>>` / `<<extend>>`. Parametri: `n=` elemento (`id;actor|label` o `id;uc|label`), `e=` associazione, `b=` confine, `title=`, `w=/h=`.'
x-sidebar: 'diagramma dei casi d''uso'
x-keywords: 'diagramma dei casi d''uso, draw, svg, uml, attore, confine di sistema'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramma dei casi d''uso di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 03-uc'
---

# Diagramma dei casi d'uso — chi lo usa, e per che cosa

Attori a sinistra come omini, casi d'uso a destra come ovali, il sistema stesso incorniciato intorno.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![A che cosa serve draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parametri

| parametro | significato | predefinito |
| --- | --- | --- |
| `n=` | un elemento: `id;actor\|label[;sub]` oppure `id;uc\|label[;sub]` | — |
| `e=` | un'associazione: `from;to[;label]` | — |
| `b=` | il confine del sistema: `label;id id …` | — |
| `actors=` | mettere gli attori a destra invece che a sinistra | `left` |
| `title=` | titolo del diagramma | — |
| `w=` / `h=` | dimensione del canvas | dimensione naturale |
| `v=` | congelare la risposta a una versione | l'ultima |

## 2. Come viene disegnato

- Gli **attori** sono omini in una colonna; i **casi d'uso** sono ovali in una colonna propria. `actors=right` scambia i due lati.
- **Le associazioni sono ortogonali** — escono dall'attore, corrono nel varco tra le due colonne ed entrano nell'ovale, così un attore che raggiunge più casi d'uso non disegna mai sopra un ovale.
- **Un'associazione** è una linea continua. Un'etichetta `<<include>>` o `<<extend>>` la trasforma in una dipendenza tratteggiata — è il modo UML per dire «questo caso d'uso ha sempre bisogno di quello».
- **Il confine del sistema** (`b=`) è il riquadro tratteggiato intorno ai casi d'uso.

## 3. Insidie

- **Il tipo è `actor` o `uc`** — qualsiasi altra cosa è un 400.
- **Un confine incornicia solo i casi d'uso** — metterci un attore disegna il riquadro anche intorno all'attore.
- **I casi d'uso sono impilati in una colonna** — l'ordine nell'URL è l'ordine dall'alto.
- **Un `+` in un'etichetta va codificato** (`%2B`), come ovunque.
