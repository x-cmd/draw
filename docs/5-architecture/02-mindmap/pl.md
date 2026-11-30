---
x-title: Mapa myśli — drzewo ścieżek, cztery kształty
x-desc: 'Mapa myśli x-cmd/draw (`/draw/mindmap`). Drzewo zapisuje się ścieżkami rozdzielonymi ukośnikiem; rodziców wnioskuje silnik. Parametry: `n=` ścieżka (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: mapa myśli
x-keywords: mapa myśli, 思维导图, draw, svg, diagram drzewa, mapa drogowa, mapa funkcji
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'mapa myśli draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 02-mindmap'
---

# Mapa myśli — drzewo ścieżek, cztery kształty

Drzewo zapisuje się ścieżkami rozdzielonymi ukośnikiem. Silnik wylicza wspólnych rodziców i układa je — w jednym z czterech kształtów.

## Przykłady (to, co widać, daje URL; kliknij, by zbadać)

### Mapa funkcji

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![mapa funkcji draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### To samo drzewo jako lista (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![lista startowa](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Krajobraz jako mapa promienista (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![dostawcy i agenci AI](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Mapa z wieloma krótkimi etykietami (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![mapa produktu](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `n=` | jedna ścieżka na liść: `root/branch/leaf` — powtórzyć dla każdego liścia | — |
| `style=` | kształt: `organic`, `tree`, `radial` albo `bubble` | `organic` |
| `t=` | skórka (rodzina kolorów) | — |
| `title=` | tytuł diagramu | — |
| `w=` / `h=` | minimalna szerokość / wysokość | rozmiar naturalny |
| `v=` | zamrozić odpowiedź na wersji | najnowsza |

## 2. Jak zapisuje się drzewo

Jedno `n=` na liść, rozdzielone ukośnikiem:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Ścieżki ze wspólnym przedrostkiem dzielą rodzica. **Rodziców nigdy się nie pisze** — `Launch` i `Launch/Eng` są wywnioskowane, a silnik układa je według liczby dzieci.

Liść może też nieść własne `/`, gdy wyświetlana etykieta ma różnić się od ścieżki — to jedyny przypadek, w którym ścieżka nie jest drzewem.

## 3. Cztery kształty

| `style=` | jak wygląda | do czego |
|---|---|---|
| `organic` | gałęzie rozchodzą się od korzenia po lewej | mapa funkcji, krajobraz |
| `tree` | drzewo z góry na dół, rodzice nad dziećmi | lista, konspekt |
| `radial` | korzeń w środku, gałęzie promieniście | taksonomia, mapa myśli |
| `bubble` | zaokrąglone kapsułki, ciasne upakowanie | wiele krótkich etykiet |

## 4. Pułapki

- **Korzeń potrzebuje gałęzi** — pojedyncza ścieżka bez głębokości to 400; drzewo potrzebuje co najmniej dwóch poziomów.
- **Ścieżki są całym wejściem**: węzeł bez wspólnego przedrostka z inną ścieżką staje się drugim korzeniem, a to rzadko jest zamierzone.
- **`style=` nie jest motywem** — zmienia układ. Kolory biorą się z `t=`.
- **Kolejność nie ma znaczenia** — silnik sortuje według rozmiaru poddrzewa, nie według kolejności zapisania ścieżek.
