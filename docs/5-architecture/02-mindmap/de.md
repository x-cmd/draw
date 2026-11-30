---
x-title: Gedankenkarte — ein Baum aus Pfaden, vier Formen
x-desc: 'Gedankenkarte von x-cmd/draw (`/draw/mindmap`). Der Baum wird als Pfade mit Schrägstrich geschrieben; die Eltern errechnet die Engine. Parameter: `n=` Pfad (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: Gedankenkarte
x-keywords: Gedankenkarte, 思维导图, draw, svg, Baumdiagramm, Roadmap, Funktionskarte
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Gedankenkarte von draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 02-mindmap'
---

# Gedankenkarte — ein Baum aus Pfaden, vier Formen

Den Baum schreiben Sie als Pfade mit Schrägstrich. Die Engine errechnet die gemeinsamen Eltern und legt ihn aus — in einer von vier Formen.

## Beispiele (was Sie sehen, gibt die URL; zum Erkunden klicken)

### Eine Funktionskarte

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![Funktionskarte von draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### Derselbe Baum als Checkliste (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![Checkliste zum Start](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Eine Landschaft als radiale Karte (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![KI-Anbieter und Agenten](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Eine Karte mit vielen kurzen Beschriftungen (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![Produktkarte](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `n=` | ein Pfad je Blatt: `root/branch/leaf` — für jedes Blatt wiederholen | — |
| `style=` | Form: `organic`, `tree`, `radial` oder `bubble` | `organic` |
| `t=` | Skin (Farbfamilie) | — |
| `title=` | Titel des Diagramms | — |
| `w=` / `h=` | Mindestbreite / Mindesthöhe | natürliche Größe |
| `v=` | die Antwort auf eine Version einfrieren | die neueste |

## 2. Wie der Baum geschrieben wird

Ein `n=` je Blatt, mit Schrägstrich getrennt:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Pfade mit gemeinsamem Präfix teilen sich einen Elternknoten. **Die Eltern schreiben Sie nie** — `Launch` und `Launch/Eng` werden erschlossen, und die Engine ordnet sie nach der Zahl der Kinder.

Ein Blatt darf auch ein eigenes `/` tragen, wenn die angezeigte Beschriftung vom Pfad abweichen soll — das ist der einzige Fall, in dem der Pfad nicht der Baum ist.

## 3. Die vier Formen

| `style=` | so sieht es aus | dafür |
|---|---|---|
| `organic` | Äste laufen von einer Wurzel links auseinander | eine Funktionskarte, eine Landschaft |
| `tree` | ein Baum von oben nach unten, Eltern über den Kindern | eine Checkliste, eine Gliederung |
| `radial` | die Wurzel in der Mitte, Äste strahlen aus | eine Taxonomie, eine Gedankenkarte |
| `bubble` | runde Kapseln, eng gepackt | viele kurze Beschriftungen |

## 4. Stolpersteine

- **Die Wurzel braucht einen Ast** — ein einzelner Pfad ohne Tiefe ist eine 400; der Baum braucht mindestens zwei Ebenen.
- **Die Pfade sind die ganze Eingabe**: ein Knoten ohne gemeinsames Präfix mit einem anderen Pfad wird eine zweite Wurzel, und das ist selten gemeint.
- **`style=` ist kein Thema** — es ändert das Layout. Die Farben kommen aus `t=`.
- **Die Reihenfolge spielt keine Rolle** — die Engine sortiert nach der Größe des Teilbaums, nicht nach der Reihenfolge der Pfade.
