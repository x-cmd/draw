---
x-title: Kiriş diyagramı — yaylardan bir halka, aralarında şeritler
x-desc: 'x-cmd/draw kiriş diyagramı (`/draw/chord`): tek bir `links=from,to,value;…` yeter — düğümler bağlardan çıkar, her birinin bir yayı vardır (uzunluk ∝ toplam akış) ve her bağ iki yay arasına bir şerit çeker. Parametreler: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: kiriş diyagramı
x-keywords: kiriş diyagramı, draw, svg, ikili ilişkiler, akış, oranlar
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw kiriş diyagramı'
      inLanguage: 'tr'
      about: 'x-cmd/draw 03-chord'
---

# Kiriş diyagramı — yaylardan bir halka, aralarında şeritler

Kiriş diyagramı, **bir varlık grubunun içindeki ikili akışları** gösterir. Her varlık
halkanın bir yayına sahiptir; uzunluk, varlığın toplam akışıyla orantılıdır
(giren + çıkan). Her bağ, kaynak yaydan bir dilim ve hedef yaydan bir dilim keser
ve ikisinin arasına bir şerit çeker. Şerit ne kadar genişse akış o kadar
büyüktür — kimin kiminle ne kadar işi olduğu tek bakışta görülür.

Bunu draw kendi çizer: ECharts kirişi özel bir seri ister (`renderItem`
işlevi) ve bir URL yalnızca düz JSON taşır, işlev taşımaz; sankey'in dairesel
yerleşimini SSR zaten yok sayar. Bu yüzden kiriş başlı başına bir uygulamadır.

**Tipik durumlar**: birbirini etkileyen müzik türleri, birbirinin işini gözden
geçiren ekipler, birbirini çağıran modüller, kentler arası yolcu akışları —
«herkes herkesle iş görür» türünden her ilişki, bir sankey'in daha simetrik eşi.

## Parametreler

| parametre | anlam | varsayılan |
|---|---|---|
| `links=` | bağlar: `from,to,value;from,to,value;…` (noktalı virgülle ayrılır, değer > 0 olmalıdır) | — |
| `title=` | başlık (sol üste çizilir) | — |
| `w=` / `h=` | tuval boyutu | 560×460 |

**Düğüm listesi gerekmez**: `links=` içinde geçen her ad kendiliğinden düğüm olur,
toplam akışa göre sıralanır ve dönen 8 renkli bir paletten boyanır.

## Örnekler

### Birbirini etkileyen müzik türleri

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Kiriş · türler](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Rock → Metal şeridi en geniş tek bağdır (34) ve Classical yayı
üç gelen şerit gösterir (Metal 21, Jazz 16, Folk 9), geri dönüş azdır —
kimin kimi etkilediği şeritlerde durur.

### Başlıklı, başka bir boyutta

Aynı veri, artı `title=`, 760×620 tuvalde:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Kiriş · başlıklı türler](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Sınırlar

- **Değerler > 0 olmalıdır.** Sıfır, eksi ya da sayı olmayan girdiler sessizce atlanır — hata yoktur, yalnızca çizilmezler.
- **Yaklaşık 20 düğümde kalın.** Adlar `links=` içinden toplanır; 20'yi geçince yaylar incelir ve adlar sıkışır. Daha yoğun ilişkiler için sankey (`type=sankey`) daha iyidir — soldan sağa yapı daha iyi ölçeklenir.
- **Yön, sankey'den daha zayıftır.** Şeritler iki yönlü okunur; «A'dan B'ye dönüşüm» için sankey'in soldan sağa akışı daha açıktır. Kiriş «A ile B arasında»yı anlatır.
- **Adların içinde virgül olmaz** — virgül alan ayırıcıdır; virgüllü bir ad yarılır.

## Diğer türlerden farkı

- **`type=sankey`**: yönlü, soldan sağa, arada aşamalar — huniler, dönüşümler, enerji akışları, açık bir yukarı ve aşağı akışı olan her şey. Kiriş yuvarlak ve simetriktir; ikili ilişkilerle konuşur.
- **`type=pie`**: bir pasta, bir bütünün nasıl bölündüğünü söyler; bir kiriş, bir grubun üyelerinin birbirleriyle nasıl alışveriş ettiğini söyler.

Galeride daha fazlası: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
