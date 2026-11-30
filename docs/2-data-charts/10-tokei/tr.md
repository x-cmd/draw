---
x-title: Kod bileşimi — tokei sayıları bir grafik olarak
x-desc: 'x-cmd/draw kod bileşimi grafiği (`/draw/tokei`). `tokei --output json` çıktısının JSON''unu alır ve dil başına bir yığılmış sütun çizer: kod, yorumlar, boş satırlar. Parametreler: `d=` tokei json''u, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: kod bileşimi
x-keywords: kod bileşimi, tokei, draw, svg, depo istatistikleri, dil istatistikleri
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw kod bileşimi grafiği'
      inLanguage: 'tr'
      about: 'x-cmd/draw 10-tokei'
---

# Kod bileşimi — tokei sayıları bir grafik olarak

`/draw/tokei`, `tokei --output json` çıktısının JSON'unu alır ve çizer:
dil başına bir sütun, **kod**, **yorumlar** ve **boş satırlar** olarak bölünmüş.

## Örnekler (URL gördüğünüzü verir; tıklama görünümü açar)

### Bir deponun dilleri

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Kod bileşimi](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Aynı resim sıradan çubuk ucundan — `stack=1` ve üç seri:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Kod bileşimi · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Dört yerleştirme

`?layout=` biçimi seçer. Varsayılan yığılmış sütundur; diğer üçü
veriyi bir [kelebek grafik](../11-butterfly/en.md) gibi yayar.

| `layout=` | elinize geçen |
|---|---|
| `bar` (varsayılan) | dil başına bir yığılmış sütun — kod, yorumlar, boş satırlar — ve girişte dosya sayıları varsa, **kendi sağ ekseninde bir dosya çizgisi** (dosyalar ile satırlar aynı ölçü değildir; tek eksen yalan söyler) |
| `butterfly` | solda kod, sağda yorumlar + boş satırlar (tek ölçek, uzunluklar kıyaslansın diye), dosyalar sol tarafın üstünde bir çizgi |
| `files` | solda dosya sayıları, sağda üç satır sayısı — iki ölçek, çünkü birimler farklı |
| `tb` | aynı veri ayakta: çubuklar sola ve sağa değil, yukarı ve aşağı büyür |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Sayıları vermenin iki yolu

**Kısa olan — `langs=`, önerdiğimiz de bu:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Her öğe `dil:kod:yorumlar:boş satırlar[:dosyalar]` biçimindedir, virgülle ayrılır;
son üçü yazılmayabilir. JSON biçiminden yaklaşık sekiz kat kısadır
ve bir kişi — ya da bir ajan — kaçışları çözmeden okur. İsteğe bağlı dördüncü sayı
**dosya sayısıdır**; dosya çizgisi ile `files` yerleşimi bunu çizer.

**Makineye giden — `d=`, `tokei --output json` çıktısının JSON'u:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

İkisinden de aynı resim çıkar. JSON biçimi tokei'nin kendi çıktısını olduğu gibi alır,
dosya ayrıntısıyla birlikte: `reports` girdilerinin sayısı dosya sayısıdır,
bu yüzden tam bir tokei koşusu dosya çizgisini bedavaya verir. Özellik biçimi README'ye konan biçimdir.

## 3. Parametreler

| parametre | anlam | varsayılan |
|---|---|---|
| `langs=` | kısa biçim: `Lang:code:comments:blanks[:files]`, virgülle ayrılmış | — |
| `layout=` | `bar` (varsayılan), `butterfly`, `files` veya `tb` | `bar` |
| `d=` | JSON biçimi (tokei'nin kendi çıktısı ya da kırpılmış bir alt küme) | — |
| `title=` | grafik başlığı | — |
| `unit=` | değerlerin yanındaki birim | — |
| `w=` / `h=` | tuval boyutu | 760 × 440 |
| `t=` | görünüş (çubuk aileleri) | — |
| `scheme=` | `dark` / `light` | otomatik |

## 4. Girdi

`tokei --output json` dil başına bir nesne basar:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

Çıktının tamamı işe yarar — dosya başına `reports` ve `children` okunur ve
yok sayılır; yalnızca dil başına üç toplam kullanılır. Dil başına yalnızca bu üç
sayıyı bırakan kırpılmış bir nesne de işe yarar, URL kısa kalacaksa istenen budur.

Uç nokta sizin yerinize iki şey yapar:

- tokei'nin eklediği `Total` satırı sütun olarak **çizilmez**;
- diller toplamlarına göre sıralanır, **en büyük önce**.

## 5. Doğrudan tokei'den POST

Bir POST'un gövdesi o JSON'dur, bu yüzden bütün iş tek bir borudur:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Yalnızca PR'ın değiştirdiği

Bir pull request için tokei'yi diff'in değdiği dosyalarda çalıştırın:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

ve bunu gönderin. Grafik o zaman bütün depoyu değil artışı gösterir —
inceleyenin gerçekten istediği sayı. Aynı numara bir sürüme
«son etiketten beri ne değişti» grafiğini verir.

## 7. Tuzaklar

- **Girdi tokei'nin biçiminde olmalıdır** — `dil → {code, comments, blanks}` nesnesi. Başka her şey 400'tür ve iletide beklenen biçim yazar.
- **İçi boş diller düşer** — kodu, yorumu ve boş satırı sıfır olan bir dil sütun almaz.
- **Sayılar satırdır, bayt değil** — tokei'nin `code` değeri kod satırı sayısıdır; grafik dosya boyutu hakkında bir şey söylemez.
- **`t=` renkleri seçer, biçimi değil** — grafik her zaman yığılmış bir sütundur; başka bir biçim için sıradan `type=bar` ucunu kullanın.
