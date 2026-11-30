---
x-title: Gantt çizelgesi — bir avuç satırda takvim
x-desc: 'x-cmd/draw Gantt çizelgesi (`/draw/gantt`). Takvim metin olarak yazılır: bölümler, görevler, süreler, bağımlılıklar. Parametreler: kaynak `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: Gantt çizelgesi
x-keywords: 'Gantt çizelgesi, proje takvimi, draw, svg, sprint planı, kilometre taşı'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw Gantt çizelgesi'
      inLanguage: 'tr'
      about: 'x-cmd/draw 01-gantt'
---

# Gantt çizelgesi — bir avuç satırda takvim

Takvimi metin olarak yazarsınız: bölümler, görevler, süreler ve bağımlılıklar. Motor bunu bir çizelgeye çevirir.

## Örnekler (gördüğünüz, URL’nin verdiğidir; explore açmak için tıklayın)

### Bir sprint planı

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Sprint planı](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` bitti, `Build` sürüyor ve `a1` bittiği anda başlıyor, `Ship` bir kilometre taşı, `Regression` ise kritik yol.

### İki bölüme yayılan bir yayın planı

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Yayın planı](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Parametreler

| parametre | anlam | varsayılan |
| --- | --- | --- |
| `m=` | Gantt kaynağı | — |
| `scale=` | zaman ekseni: `day`, `week` veya `month` | otomatik |
| `t=` | görünüm (renk ailesi) | — |
| `title=` | çizelge başlığı | — |
| `w=` / `h=` | en küçük genişlik / yükseklik | doğal boyut |
| `v=` | yanıtı bir sürümde dondur | en son |

## 2. Kaynak biçimi

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — yalnız `YYYY-MM-DD` anlaşılır. Başka bir biçim bildirmek yok sayılır; tarihlerin kendisi yine `YYYY-MM-DD` olmalıdır.
- **`section <name>`** — çizelgede bir görev şeridi.
- **Bir görev satırı** — `Name :status, id, start, duration`. İki noktanın ardından gelen her parça, görevin kendisi dışında isteğe bağlıdır.

| parça | anlam |
| --- | --- |
| durum | `done`, `active`, `crit` (ya da `critical`), `milestone` |
| tanımlayıcı | öteki görevlerin ona bağlanırken kullandığı ad |
| başlangıç | bir tarih (`2026-11-01`) ya da o görev bitince başlamak için `after <id>` |
| süre | `3d`, `2w`, `8h` — ya da bir bitiş tarihi |

Bayrakların ve tanımlayıcının sırası esnektir; iki noktanın ardından herhangi bir yere bir tamamlanma yüzdesi de ekleyebilirsiniz:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Tuzaklar

- **Kaynak `m=` içine URL kodlu girer** — satır sonları `%0A`, boşluklar `%20` olur; görev adındaki ham `&` ya da `,` ayrıştırmayı bozar.
- **Görev tanımlayıcıları benzersiz olmalıdır** — `after <id>` daha önce tanımlanmış bir görevi gösterir.
- **Bir `milestone` uzunluğu sıfırdır** — `0d` yazın.
- **Yalnız `YYYY-MM-DD` tarihleri okunur** — başka her şey tahmin değil, bir 400’tür.
- **Tanımlayıcısı olmayan bir göreve bağlanılamaz** — yine çizilir, yalnız işaret edilecek adı yoktur.

## 4. İlgili

Aynı motor, [akış diyagramı ucuna](../../5-architecture/03-mermaid) verilen bir Mermaid `gantt` kaynağını da çizer.
