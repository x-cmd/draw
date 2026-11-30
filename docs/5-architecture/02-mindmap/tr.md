---
x-title: Zihin haritası — yollardan bir ağaç, dört biçim
x-desc: 'x-cmd/draw zihin haritası (`/draw/mindmap`). Ağaç eğik çizgiyle ayrılmış yollar olarak yazılır; üstleri motor çıkarır. Parametreler: `n=` yol (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: zihin haritası
x-keywords: zihin haritası, 思维导图, draw, svg, ağaç diyagramı, yol haritası, özellik haritası
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw zihin haritası'
      inLanguage: 'tr'
      about: 'x-cmd/draw 02-mindmap'
---

# Zihin haritası — yollardan bir ağaç, dört biçim

Ağaç, eğik çizgiyle ayrılmış yollar olarak yazılır. Motor ortak üstleri hesaplar ve onu dizer — dört biçimden birinde.

## Örnekler (görünen, URL'nin verdiğidir; incelemek için tıklayın)

### Bir özellik haritası

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![draw özellik haritası](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### Aynı ağaç liste olarak (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![yayın listesi](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Bir manzara, ışınsal harita olarak (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![YZ sağlayıcıları ve aracıları](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Çok kısa etiketli bir harita (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![ürün haritası](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parametreler

| parametre | anlam | varsayılan |
|---|---|---|
| `n=` | yaprak başına bir yol: `root/branch/leaf` — her yaprak için yineleyin | — |
| `style=` | biçim: `organic`, `tree`, `radial` veya `bubble` | `organic` |
| `t=` | görünüm (renk ailesi) | — |
| `title=` | diyagram başlığı | — |
| `w=` / `h=` | en az genişlik / yükseklik | doğal boyut |
| `v=` | yanıtı bir sürümde dondurmak | en yeni |

## 2. Ağaç nasıl yazılır

Yaprak başına bir `n=`, eğik çizgiyle ayrılmış:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Öneki paylaşan yollar bir üstü paylaşır. **Üstler hiç yazılmaz** — `Launch` ve `Launch/Eng` çıkarılır, motor da onları çocuk sayısına göre dizer.

Görünen etiket yoldan farklı olacaksa yaprak kendi `/` işaretini de taşıyabilir — yolun ağaç olmadığı tek durum budur.

## 3. Dört biçim

| `style=` | görünüşü | ne için |
|---|---|---|
| `organic` | dallar soldaki bir kökten açılır | bir özellik haritası, bir manzara |
| `tree` | yukarıdan aşağı ağaç, üstler çocukların üstünde | bir liste, bir taslak |
| `radial` | kök ortada, dallar ışın gibi | bir sınıflama, bir zihin haritası |
| `bubble` | yuvarlak kapsüller, sık yerleşim | çok sayıda kısa etiket |

## 4. Tuzaklar

- **Kökün bir dala ihtiyacı vardır** — derinliği olmayan tek yol bir 400'tür; ağaç en az iki düzey ister.
- **Yollar girdinin tamamıdır**: başka bir yolla önek paylaşmayan bir düğüm ikinci kök olur ve bu nadiren istenendir.
- **`style=` bir tema değildir** — yerleşimi değiştirir. Renkler `t=` içinden gelir.
- **Sıra önemli değildir** — motor, yolların yazıldığı sıraya göre değil, alt ağacın boyutuna göre dizer.
