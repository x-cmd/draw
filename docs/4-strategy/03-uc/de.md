---
x-title: Anwendungsfalldiagramm — wer es nutzt und wozu
x-desc: 'Anwendungsfalldiagramm von x-cmd/draw (`/draw/uc`). Strichmännchen als Akteure, Ovale als Anwendungsfälle, eine Systemgrenze und Abhängigkeiten `<<include>>` / `<<extend>>`. Parameter: `n=` Element (`id;actor|label` oder `id;uc|label`), `e=` Assoziation, `b=` Grenze, `title=`, `w=/h=`.'
x-sidebar: Anwendungsfalldiagramm
x-keywords: 'Anwendungsfalldiagramm, draw, svg, uml, Akteur, Systemgrenze'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Anwendungsfalldiagramm'
      inLanguage: 'de'
      about: 'x-cmd/draw 03-uc'
---

# Anwendungsfalldiagramm — wer es nutzt und wozu

Akteure links als Strichmännchen, Anwendungsfälle rechts als Ovale, das System selbst als Kasten darum.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![Wozu draw da ist](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
| --- | --- | --- |
| `n=` | ein Element: `id;actor\|label[;sub]` oder `id;uc\|label[;sub]` | — |
| `e=` | eine Assoziation: `from;to[;label]` | — |
| `b=` | die Systemgrenze: `label;id id …` | — |
| `actors=` | die Akteure nach rechts statt nach links setzen | `left` |
| `title=` | Diagrammtitel | — |
| `w=` / `h=` | Leinwandgröße | natürliche Größe |
| `v=` | die Antwort auf eine Version einfrieren | aktuell |

## 2. Wie es gezeichnet wird

- **Akteure** sind Strichmännchen in einer Spalte; **Anwendungsfälle** sind Ovale in einer eigenen Spalte. `actors=right` tauscht die beiden Seiten.
- **Assoziationen sind orthogonal** — sie verlassen den Akteur, laufen durch die Lücke zwischen den Spalten und kommen ins Oval, sodass ein Akteur mit mehreren Anwendungsfällen nie über ein Oval zeichnet.
- **Eine Assoziation** ist eine einfache Linie. Eine Beschriftung `<<include>>` oder `<<extend>>` macht daraus eine gestrichelte Abhängigkeit — so sagt UML „dieser Anwendungsfall braucht immer jenen“.
- **Die Systemgrenze** (`b=`) ist der gestrichelte Kasten um die Anwendungsfälle.

## 3. Fallstricke

- **Die Art ist `actor` oder `uc`** — alles andere ist ein 400.
- **Eine Grenze rahmt nur Anwendungsfälle** — setzt du einen Akteur hinein, geht der Kasten auch um den Akteur.
- **Die Anwendungsfälle stehen in einer Spalte** — die Reihenfolge in der URL ist die Reihenfolge von oben.
- **Ein `+` in einer Beschriftung muss kodiert werden** (`%2B`), wie überall sonst.
