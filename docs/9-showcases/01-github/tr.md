---
x-title: 'GitHub — issue, pull request ve release'
x-desc: 'x-cmd/draw vitrini: GitHub issue, pull request ve release. Eklemeye değer resimler: bir kullanım durumu diyagramı, bir sıra diyagramı, bir diff’in kod bileşimi, bir PR’nin dokunduğu dosyalar, kod tabanının mimarisi ve önemli klasörler.'
x-sidebar: GitHub
x-keywords: 'GitHub issue, pull request, release notları, draw vitrini, koddan mimari'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw vitrini GitHub’da'
      inLanguage: 'tr'
      about: 'x-cmd/draw 01-github'
---

# GitHub — issue, pull request ve release

Yıldız sayısının çizelgesini kimse okumaz. Okurun bir issue, bir pull request ya da bir release üzerinde istediği, şeyin kendisinin resmidir: ne yaptığı, neyin değiştiği, kodun şimdi nasıl göründüğü.

## Neden ekran görüntüsü değil de bir bağlantı

GitHub, bir çizelge bağlantısının ait olduğu ilk yerdir — nedeni orada güzel durması değildir. GitHub’da her şey zaten metindir: bir diff, bir yorum, bir release notu. Bir URL, kimseden bir alışkanlığı değiştirmesini istemeden o dünyaya düşer ve bir ekran görüntüsünün sahip olamayacağı üç şey satın alır.

- **Gözden geçirilir.** Pull request içinde bir parametreyi değiştirirsiniz, resim de onunla değişir. Bir ekran görüntüsü ancak değiştirilir.
- **Karşılaştırılır.** Bir parametrede ayrılan iki bağlantı bir karakterde ayrılır, bu yüzden bir pull request içindeki çizelge birinin okuyabileceği bir değişikliktir.
- **Bir bot okur.** Issue’yu okuyan bir aracı, sayıları piksellerden okumak yerine bağlantıyı getirip sayıları çıkarabilir — SVG, çizildiği veriyi içinde taşır, bu yüzden bağlantı çıktığı belirtim olarak yeniden okunur.

Bir makinenin bir insanla aynı sayfayı okuyabildiği her yerde bağlantının ekran görüntüsünü yenmesinin nedeni budur. Genel düşüncenin bir adı ve bir belirtim taslağı vardır: [datalink.ac](https://datalink.ac) — *bağlantının içindeki veri*.

## Bir issue — ne yapmalı?

### Kullanım durumu diyagramı

Aktörler solda, kullanım durumları sistemin içinde, sistemin kendisinin çevresinde bir sınır:

```text
https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3
```

[![Kullanım durumu diyagramı](https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)](https://x-cmd.com/draw/explore/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)

### Sıra diyagramı

Zaman soldan sağa akar: nesneler kutular, iletiler oklardır.

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560
```

[![Sıra diyagramı](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)

## Bir PR — ne değişti?

### Kod bileşimi

Diff’in dokunduğu dosyalar üzerinde `tokei`, dosdoğru çizelgeye:

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Kod bileşimi](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Çubuk `code`, `comments` ve `blanks` olarak bölünür — gözden geçirenin gerçekten istediği artış, deponun tamamı değil.

### Dokunduğu dosyalar

```text
https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560
```

[![Değişen dosyalar](https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)

## Bir release — kod tabanı şimdi nasıl görünüyor?

### Mimari

Kodu okuyun, sonra kutuları bir ızgaraya koyup kenarları adlandırın:

```text
https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles
```

[![Mimari diyagramı](https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)](https://x-cmd.com/draw/explore/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)

### Önemli olan klasörler

```text
https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560
```

[![Deponun yerleşimi](https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)

## Hangi çizelge ne için

| soru | çizelge | başvuru |
| --- | --- | --- |
| Bu şey ne yapar ve kimin için? | mimari diyagramı | [archmap](../../5-architecture/01-archmap/en.md) |
| Kim ne yapar? | kullanım durumu diyagramı | [archmap](../../5-architecture/01-archmap/en.md) |
| Ne olur ve hangi sırayla? | akış diyagramı | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Bu PR ne ekledi? | kod bileşimi | [tokei](../../2-data-charts/10-tokei/en.md) |
| Hangi dosyalara dokundu? | zihin haritası | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Proje nasıl görünür? | mimari diyagramı | [archmap](../../5-architecture/01-archmap/en.md) |
| Proje nasıl dizilmiştir? | zihin haritası | [mindmap](../../5-architecture/02-mindmap/en.md) |
