---
x-title: Gantt çizelgesi v2 — aynı kaynak, başka bir yüz
x-desc: 'x-cmd/draw Gantt çizelgesi v2 (`/draw/gantt2`). `/draw/gantt` ile aynı Mermaid Gantt kaynağı, mimari diyagramın biçemiyle çizilir: çubuklar duruma göre renklidir, her satırda bir rozet, altta bir gösterge.'
x-sidebar: Gantt çizelgesi v2
x-keywords: Gantt çizelgesi, 甘特图, draw, svg, proje planı, kilometre taşı
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw Gantt çizelgesi v2'
      inLanguage: 'tr'
      about: 'x-cmd/draw 02-gantt2'
---

# Gantt çizelgesi v2 — aynı kaynak, başka bir yüz

`/draw/gantt2`, `/draw/gantt` ile **tam olarak aynı girdiyi** alır — `m=` içinde bir Mermaid Gantt kaynağı — ve onu mimari diyagramın biçemiyle çizer: çubuklar duruma göre renklidir, her satırda bir rozet, altta bir gösterge.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parametreler

| parametre | anlam | varsayılan |
|---|---|---|
| `m=` | Gantt kaynağı | — |
| `scale=` | zaman ekseni: `day`, `week` veya `month` | otomatik |
| `t=` | görünüm (renk ailesi) | — |
| `title=` | çizelge başlığı | — |
| `w=` / `h=` | tuval boyutu | doğal boyut |

## 2. `/draw/gantt` ile farkı

Aynı kaynak, aynı görevler, aynı tarihler. Değişen şudur:

- **Çubuklar duruma göre renklidir** — done, active, critical — nötr gri yerine, böylece planın durumu bir bakışta okunur.
- **Her satır bir rozet taşır** — `D` `A` `C` `M` — mimari diyagramın bir düğüme koyduğu rozetin aynısı.
- **Gösterge durumları sayar**, mimari diyagramın göstergesinin düğüm türlerini sayması gibi.

Eski `/draw/gantt` durur, kendi görünümünü korur.

## 3. Tuzaklar

- **Kaynak eski adresinki ile aynıdır** — orada çalıştıysa burada da çalışır.
- **Yalnızca `YYYY-MM-DD` tarihleri okunur** — önceki kuralın aynısı.
- **Görev adındaki `+` kodlanmalıdır** (`%2B`) — sorguda çıplak bir `+` boşluk demektir.
