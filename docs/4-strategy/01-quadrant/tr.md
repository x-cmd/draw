---
x-title: Çeyrek grafik — 2×2 karar matrisi
x-desc: 'x-cmd/draw `type=quadrant` hızlı başvuru. İş karar diyagramları ailesi: 2×2 matris (BCG, Eisenhower) ve iki eksenli haç (önceliklendirme). Parametreler: `quadrants=` dört hücre adı, `quaddescs=` dört not, `quadlabels=` hücre başına ek etiketler, `frame=box|cross`, `xlabel=`/`ylabel=` eksen başlıkları, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` eksen uçları, `items=` noktalar (`name@x,y`, 0..1).'
x-sidebar: çeyrek grafik
x-keywords: çeyrek grafik, draw, svg, BCG matrisi, Eisenhower matrisi, karar matrisi, 2x2 matris, önceliklendirme
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw çeyrek grafik'
      inLanguage: 'tr'
      about: 'x-cmd/draw 01-quadrant'
---

# Çeyrek grafik — 2×2 karar matrisi

İki çerçeve, bir grafik türü.

**Matris çerçevesi** (`frame=box`, hücreler verildiğinde varsayılan) — yuvarlatılmış
panoda etiketli dört hücre, ok uçlu iki eksen. BCG büyüme-pay matrisi:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![BCG matrisi](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

Eisenhower acil-önemli matrisi:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Eisenhower matrisi](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Haç çerçevesi** (`frame=cross`) — yalnızca ortada kesişen ok uçlu iki eksen,
dört uçta etiketler, noktalar koordinata göre. Hücre yokken, yalnız eksen ve öğe
varken kullanın — örneğin girişimleri maliyete karşı stratejik değere göre sıralamak:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Önceliklendirme](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Parametreler

| parametre | anlam | varsayılan |
| --- | --- | --- |
| `quadrants=` | virgülle ayrılmış dört hücre adı — **sol üst, sağ üst, sol alt, sağ alt** | — |
| `quaddescs=` | **noktalı virgülle** ayrılmış dört hücre notu (aynı sıra) | — |
| `quadlabels=` | hücre başına ek etiketler: `;` ile ayrılmış dört grup, grup içi etiketler `\|` ile | — |
| `frame=` | `box` (matris) veya `cross` (yalnız eksen) | hücre varsa `box`, yoksa `cross` |
| `xlabel=` / `ylabel=` | eksen başlıkları, artı uç yanında çizilir | — |
| `xlow=` / `xhigh=` | yatay eksen uç etiketleri | `低` / `高` |
| `ylow=` / `yhigh=` | dikey eksen uç etiketleri | `低` / `高` |
| `items=` | noktalar: `name@x,y`, noktalı virgülle ayrılır; `x`/`y` 0..1 | — |
| `d=` | tüm belirtim JSON olarak | — |
| `title=` | grafik başlığı | — |

Hücreler **isteğe bağlıdır**: yalnız eksen etiketli bir grafik haç çerçevesini çizer,
yalnız `items=` olan ise eksenleri ve noktaları çizer.

## `d=` biçimi

```json
{
  "title": "BCG 增长-份额矩阵",
  "xlabel": "相对市场份额", "ylabel": "市场增长率",
  "xlow": "低", "xhigh": "高", "ylow": "低", "yhigh": "高",
  "groups": [
    { "name": "问题业务", "note": "高增长 · 低份额 —— 要么投钱翻盘,要么及时止损" },
    { "name": "明星业务", "note": "高增长 · 高份额 —— 加投资源守住份额" },
    { "name": "瘦狗业务", "note": "低增长 · 低份额 —— 收缩或剥离,别再投钱" },
    { "name": "现金牛", "note": "低增长 · 高份额 —— 收割现金,反哺主业" }
  ],
  "items": [{ "name": "新业务", "x": 0.82, "y": 0.86 }]
}
```

Bir hücre ad, not ve ek yan etiketler taşıyabilir:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Tuzaklar

- **Hücre sırası sabittir**: sol üst, sağ üst, sol alt, sağ alt — okuma sırası. Yanlış sıra hata değildir, yalnızca başka bir grafiktir.
- **Hücre verdiğinizde tam dört tane**: daha az ya da daha çok 400 döndürür. Hiç hücre yoksa haç çerçevesi (yalnız eksen) gelir.
- **`quaddescs=` noktalı virgülle ayrılır** — notlarda sık sık virgül olur ve virgül hücre adlarına ayrılmıştır.
- **Nokta koordinatları 0..1 aralığındadır** (0 = eksenin alt ucu, 1 = üst ucu); aralık dışı değerler kırpılır, reddedilmez.
- **Eksen uç etiketleri varsayılan olarak 低/高 gelir** — Çince okumayan bir kitle için `xlow`/`xhigh`/`ylow`/`yhigh` ayarlayın.
