---
x-title: 'Kelebek grafik — iki seri, sırt sırta'
x-desc: 'x-cmd/draw kelebek grafik (`/draw?type=butterfly`). İki çubuk serisi ortak bir orta eksenin iki yanında aynalanır; her yan yığılabilir ve yanlardan biri kendi ölçeğinde bir çizgi taşıyabilir. Parametreler: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'kelebek grafik'
x-keywords: 'kelebek grafik, butterfly chart, tornado grafik, nüfus piramidi, ıraksak çubuk grafik, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw kelebek grafik'
      inLanguage: 'tr'
      about: 'x-cmd/draw 11-butterfly'
---

# Kelebek grafik — iki seri, sırt sırta

Yatay bir çubuk grafik yalnızca «hangisi daha uzun» sorusuna yanıt verir. İki
şeyi yan yana karşılaştırmak iki grafik demektir. **Kelebek grafik** iki seriyi
tek bir orta eksenin iki yanında sırt sırta koyar: uzunluklar doğrudan
karşılaşır ve yerin yarısını kaplar.

Aynı kurulumun başka adları da vardır: kategoriler büyüklüğe göre sıralanınca
**tornado grafik**, yaş × cinsiyet için **nüfus piramidi** ve sıfır çizgisinin
iki yanında duran her şey için daha genel olarak **ıraksak çubuk grafik**.
draw buna kelebek grafik der.

## Örnekler (görünen, URL'nin verdiğidir; tıklamak etkileşimli sayfayı açar)

### Yaşa göre açılanlar ve kapananlar

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### İki motor: tepe bellek, diskteki veriye karşı

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Yaşa göre nüfus — aynı grafik ayakta

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Çubuklar bir çizgiye karşı — birimler ayrı, ölçekler ayrı

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Aynı grafik, dört görünüm — sade / iz / çentik / ikisi birden

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Her yanın kendi adları (bir sıralama için)

Öntanımlı olarak iki yan tek bir satır adı kümesini paylaşır. Sol kanadı NVIDIA
kartları, sağ kanadı AMD kartları olan bir sıralamada **her satırda iki ayrı
model adı** gerekir. Her yana kendininkini verin:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Yanlardan biri kendi adlarını alınca paylaşılan etiket sütunu düşer — her yan
kendi dış kenarında etiketlenir. JSON biçiminde bunlar `left.labels` /
`right.labels` olur.

## 1. Parametreler

| parametre | anlamı | öntanımlı |
|---|---|---|
| `labels=` | kategoriler — `lr` iken satır, `tb` iken sütun | — |
| `llabels=` | **sol** yanın kendi satır adları (bir satırın NVIDIA kartı ile AMD kartı olduğu sıralama) | paylaşılan `labels` |
| `rlabels=` | **sağ** yanın kendi satır adları | paylaşılan `labels` |
| `left=` | ilk seri: `Name:v,v,v` ya da yığmak için `name:v,v;name:v,v` | — |
| `right=` | ikinci seri, aynı biçim | — |
| `line=` | kendi ölçeğinde bir çizgi: `Name:v,v,v` | — |
| `lineside=` | çizginin hangi yarıda durduğu: `left` / `right` | `right` |
| `dir=` | `lr` (çubuklar sola ve sağa) ya da `tb` (çubuklar yukarı ve aşağı) | `lr` |
| `title=` | grafik başlığı | — |
| `unit=` | birim, göstergede görünür | — |
| `w=` / `h=` | tuval boyutu | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | biçim ailesi: `base` (öntanımlı — sade: iz yok, çentik yok), `track` (her çubuğun ardında silik bir iz), `grid` (dikey çentikler), `scale` (ikisi birden) | `base` |
| `d=` | JSON biçimi (aşağıda) | — |

**JSON biçimi** — kısa biçimin söyleyemediği her şey için:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

Birden çok parçası olan bir yan `"segments": [{"name": "code", "values": [...]}, …]` kullanır
— parçalar ortadan dışarı yığılır.

## 2. Dört çeşit

Tek bir veri biçimi hepsini karşılar:

| çeşit | nasıl istenir |
|---|---|
| **düz** — iki seri, sırt sırta | `left=` + `right=` |
| **yığılmış** — her yan bir parça yığını | `left=code:1,2;comments:3,4` (parçalar arasında noktalı virgül) |
| **ayakta** — kategoriler sütun olur | `dir=tb` |
| **çubuklar bir çizgiye karşı** — bir yan çizgidir | `line=Name:v,v,v&lineside=right` (o yanın çubuklarını vermeyin) |
| **çubukların üstünde bir çizgi** — çizginin kendi ölçeği vardır | `line=…` ile birlikte `left=`/`right=` |

İki yan çubuklar için **tek bir ölçek** paylaşır — işin özü budur, uzunluklar
karşılaştırılabilir. Bir çizgi her zaman **kendi ölçeğini** alır, çünkü birimi
genellikle başkadır.

## 3. Dört görünüm (`t=`)

Bir iz de bir çentik takımı da «boş şeyler»dir: çubuğun yetişmediği iz parçası
gridir ve çentiklerin üstünde sayı yoktur. Okuyan kişi griyi verinin bir
parçası, çizgileri de kalmış bir iskele sanır. Bu yüzden **öntanımlı görünüm
sadedir** — çubuklar, her çubuğun ucundaki değer ve bir gösterge:

| `t=` | görünüm | ne zaman |
|---|---|---|
| `base` (öntanımlı) | iz yok, çentik yok | olağan durum |
| `track` | her çubuğun ardına silik bir iz ekler | bu yanın nereye kadar uzanabileceğini göstermek için |
| `grid` | iki yana dikey çentikler ekler | ölçeğin aralıklarını göstermek için |
| `scale` | iz + çentikler | tam «bu bir cetvel» görünümü |

Değerler zaten her çubuğun ucunda durur; izi ve çizgileri çıkarmak **bilgi
kaybettirmez** — yalnız çubuklar da okunur.

## 4. Explore sayfasında

`/draw/explore?type=butterfly&…` grafiği ve parametrelerini düzenlenebilir bir
tablo olarak gösterir: kategori başına bir satır, parça başına bir sütun. Bir
değer değişince grafik yeniden çizilir; URL onu izler.

## 5. Tuzaklar

- **Birim göstergeye yazılır, eksene değil.** `unit=GB` değil, `left=peak memory (GB):…` yazın: bir eksenin altında «1k» bulan kişi bunun megabayt olduğunu bilemez. Gösterge, bakılan tek yerdir.
- **İki yan çubuk ölçeğini paylaşır.** Bir yan GB, öteki bayt ise resim yalan söyler. Önce dönüştürün ya da ikinci sayıyı bir çizgiye koyun.
- **URL içindeki `+` bir boşluktur.** Artı ile başlayan bir ad `%2B` diye yazılmalıdır.
- **Adlar, okurun karşılaştırdığı şeydir.** `Opened` ile `Closed`, `seri A` ile `seri B`yi yener.
