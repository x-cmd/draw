---
x-title: Parametreler — tek küme, üç giriş (URL / CLI / npm)
x-desc: 'x-cmd/draw parametre başvurusu: aynı grafik üç biçimde, URL kodlama kuralları ve her türün hangi uç noktayı kullandığı.'
x-sidebar: parametreler
x-keywords: parametreler, URL, CLI, npm, kodlama, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw parametreleri'
      inLanguage: 'tr'
      about: 'x-cmd/draw 07-params'
---

# Parametreler — tek küme, üç giriş (URL / CLI / npm)

**Aynı parametreler, üç yazım.** Anlam ve çıktı aynıdır — giriş değiştirmek
düşünmeye mal olmamalı.

## Üç giriş

| giriş | nasıl | ne için |
|---|---|---|
| **URL** | `GET https://x-cmd.com/draw?type=pie&labels=A,B&values=3,2` | README, issue veya PR içine yapıştırmak; `format=png` görseli kaydeder |
| **CLI** | `draw --type pie --labels "A,B" --values "3,2" --out pie.svg` | yerelde çizmek; `.png` soneki sizin için rasterler |
| **npm** | `import { draw } from '@x-cmd/draw';`<br>`const { svg } = draw({ type: 'pie', labels: 'A,B', values: '3,2' });` | kendi programınızın içinde çizmek; ağ yok |

## Aynı grafik, üç yazım

| parametre | URL | CLI | npm |
|---|---|---|---|
| grafik türü | `type=pie` | `--type pie` | `{ type: 'pie' }` |
| kategoriler | `labels=A,B` | `--labels "A,B"` | `{ labels: 'A,B' }` |
| değerler | `values=3,2` | `--values "3,2"` | `{ values: '3,2' }` |
| başlık | `title=Stars` | `--title "Stars"` | `{ title: 'Stars' }` |
| birim | `unit=stars` | `--unit stars` | `{ unit: 'stars' }` |
| biçem | `t=evil` | `--theme evil` (ya da `--t evil`) | `{ t: 'evil' }` |
| açık/koyu | `scheme=dark` | `--scheme dark` | `{ scheme: 'dark' }` |
| boyut | `w=560&h=320` | `--width 560 --height 320` | `{ w: 560, h: 320 }` |
| değer etiketleri | `num=all` | `--num all` | `{ num: 'all' }` |
| yinelenen parametreler | `series=a:1,2&series=b:3,4` | `--series "a:1,2" --series "b:3,4"` | `{ series: ['a:1,2', 'b:3,4'] }` |

> CLI uzun bayrağı, sorgu parametresinin adıdır (`--theme` = `t=`, `--width` = `w=`);
> tanınmayan bayrak olduğu gibi sorgu parametresi olarak geçer; yinelenen bayrak
> yinelenen parametredir. CLI çıplak bir sorgu dizisi de alır:
> `draw "?type=bar&labels=Mon,Tue&values=3,5"`.

## URL kodlama kuralları

| karakter | şöyle yazın | neden |
|---|---|---|
| boşluk | `%20` | `+` değil — sorgu dizisindeki `+` boşluk sayılır |
| `+` (gerçek artı) | `%2B` | ad bir artıyla başlıyorsa (`C++`) |
| `&` | `%26` | parametreleri ayırır |
| `=` | `%3D` | anahtarı değerden ayırır |
| `;` | `%3B` | mimari düğüm sözdizimi noktalı virgül kullanır; adların içinde kaçırın |
| `#` | `%23` | parçayı (fragment) başlatır |
| `<` `>` | `%3C` `%3E` | `<<include>>` gibi UML yazımı için |
| Çince | yüzde kodlaması | tarayıcı yapar; elle yazılan URL UTF-8 ister |

`;` `=` `,` `:` `/` `@` kaçış istemez — mimari sözdizimi `n=` `e=` `b=` alanları
bunlarla böler.

## Her grafik türü hangi uç noktayı kullanır

| giriş | uç nokta | türler |
|---|---|---|
| **core** | `/draw?type=…` | pie, bar, hbar, line, area, radar, gauge, scatter, combo, sankey, qr, quadrant, compass, butterfly, calendar |
| **echarts** | `/draw/echarts?d=…` | ECharts katmanı: kuvvet çizgesi, dairesel ilişkiler, sunburst, treemap, huni, theme river, haritalar… |
| **arch2** | `/draw/arch2?n=…&e=…` | mimari v2 (türe göre renkli, açıklamalı) |
| **archmap** | `/draw/archmap?n=…&e=…` | mimari (düz kutular) |
| **mermaid** | `/draw/mermaid?m=…` | Mermaid akış diyagramları |
| **seq / uc / erd / class / dataflow / lifecycle** | `/draw/<kind>?n=…&e=…` | sıra, kullanım durumu, ERD, sınıf, veri akışı, yaşam döngüsü |
| **gantt / gantt2** | `/draw/gantt?…` | Gantt |
| **mindmap** | `/draw/mindmap?n=…` | zihin haritası |
| **tokei** | `/draw/tokei?langs=…` | kod bileşimi |

## İki bağlantı, iki iş

| bağlantı | ne olduğu |
|---|---|
| `https://x-cmd.com/draw?type=…` | **görsel** — SVG/PNG, gömmeye hazır |
| `https://x-cmd.com/draw/explore?type=…` | **düzenleyici** — tablonun yanında grafik; bir hücreyi değiştirince yeniden çizer, sonra görsel URL'sini kopyalayın |

Demo sayfasındaki (`/draw/demo`) her kartta "Görsel URL'sini kopyala" düğmesi vardır
ve ilki kopyalanır.
