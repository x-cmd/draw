---
x-title: Kimya — bir SMILES dizisi, bir molekül
x-desc: 'x-cmd/draw kimyası (`/draw/chem`): SMILES''ten yapı formülü, yerleşimi smilesdrawer yapar (hizmetle gelir — dış API yok). Parametreler: `smiles=` (zorunlu, takma ad `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Etanol, aspirin ve parasetamol için CCO deneyin.'
x-sidebar: kimya
x-keywords: kimyasal yapı, molekül diyagramı, SMILES, kimya, draw, svg, aspirin, etanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw kimyası'
      inLanguage: 'tr'
      about: 'x-cmd/draw 02-chemistry'
---

# Kimya — bir SMILES dizisi, bir molekül

Bir SMILES dizisi verilir, molekül geri gelir: `/draw/chem?smiles=CCO` etanoldur. Yerleşimi smilesdrawer (MIT) yapar, resmi hizmet çizer — dış kimya API'si yoktur ve ~200 KB'lık yerleşim kitaplığı tembel yüklenir: bedelini yalnız bu adres öder.

Siteyle iki palet gelir: koyu (varsayılan) koyu bir kart koyar, açık sayfayı beyaz bırakır. Atomlar element renklerini taşır (oksijen kırmızı, azot mavi, kükürt sarı, …) ve keşif sayfasında bir atoma tıklayınca adı görünür.

## Parametreler

| parametre | anlam | varsayılan |
|---|---|---|
| `smiles=` | SMILES dizisi (zorunlu; takma ad `s=`) | — |
| `w=` / `h=` | tuval boyutu (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light`, `theme=light` ile aynıdır.

## Örnekler

### Etanol

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Etanol](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspirin

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspirin](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Parasetamol

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Parasetamol](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Başka moleküller (galeri bağlantıları)

[Benzen](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Asetik asit](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Kafein](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[İbuprofen](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nikotin](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamin](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glikoz](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Sakkaroz](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penisilin](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Kolesterol](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Sınırlar

- **SMILES ayrışmalıdır.** Kötü bir dizi, smilesdrawer'ın kendi hatasıyla 400 döner; boşluk, `#` ve `%` gibi karakterleri URL için kodlamayı unutmayın (`%3DO`, kodlanmış `=O` dur).
- **Büyük moleküller sıkışır.** Onlarca atom (kolesterol, ATP) yoğunlaşır; varsayılandan büyük bir tuval verin (`w=760&h=560`).
- **`theme` sayfayı izler.** Koyu bir README için varsayılan dark; beyaz bir belge sayfası için `theme=light` (ya da `scheme=light`).

## Diğer türlerden farkı

Bu bir istatistik grafiği değil, bir **yapı diyagramıdır**: veri değer değil, atomların nasıl bağlandığıdır. SMILES bir satır metin olduğundan resmin tümü bir URL'dir — ilaç prospektüsü, kimya ders malzemesi, bir README'deki molekül eskizi, yapıştırmak yeter.

Galeride daha fazlası: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
