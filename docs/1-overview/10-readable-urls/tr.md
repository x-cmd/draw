---
x-title: 'Okunabilir URL''ler — çözülmüş göster, kodlanmış gönder'
x-desc: 'Bir URL''nin iki biçimi vardır: insanın okuduğu biçim özgün karakterleri kullanır (Çince Çince, JSON JSON olarak), makinenin aldığı biçim ise her zaman yüzde kodlamalıdır — sorgu dizesi ham ASCII dışı karakter taşıyamaz ve markdown bağlantısı içindeki ham bir parantez bağlantıyı yutar. Sonuç: gönderilen her şey kodlanır, okunabilir biçim düzenleyicide kalır.'
x-sidebar: 'Okunabilir URL''ler'
x-keywords: 'url, kodlama, yüzde kodlama, percent-encoding, okunabilir, urlencode, sorgu dizesi, query string, utf-8, gösterim, gönderme'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Okunabilir URL''ler — çözülmüş göster, kodlanmış gönder'
      inLanguage: 'tr'
      about: 'Bir URL neden içinde Çince olan bir JSON gibi görünebilir ve hat üzerinde neden yine de yüzde kodlamalı olmak zorundadır'
---

# Okunabilir URL'ler — çözülmüş göster, kodlanmış gönder

---

## 1. Tek URL, iki okuyucu

Bir URL'yi insan **okur**, makine **gönderir**. İkisi farklı şeyler ister.

| | ister | neden |
|---|---|---|
| **okuma** (gösterim) | özgün karakterler — Çince Çince, `{"title.text":"…"}` JSON olarak | insan, bağlantının neyi gösterdiğini anlayabilmeli |
| **gönderme** (hat üzerinde) | yüzde kodlamalı | sorgu dizesi ham ASCII dışı karakter taşıyamaz, `&`, `=`, `#` ise ayraç sayılır |

İyi haber: **tarayıcı ikisini de zaten yapıyor** ✓
Adres çubuğunda çözülmüş biçimi gösterir, ağa kodlanmış biçimi gönderir.
Bunu hiç düşünmek zorunda kalmadınız — yayımladığınız bir bağlantı da bunu kimseye düşündürmemeli.

## 2. Kodlamayı atlarsanız ne bozulur

İki sert sınır, ikisi de bu serviste ölçüldü:

```
?d={"title.text":"季度营收"}          →  400   (query'deki ham Çince: edge kabul etmiyor)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (ham Çince)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

400 yanıtı edge'den gelir ve **gövdesi boştur** — istek çizim
motoruna hiç ulaşmaz. Yani "UTF-8'i olduğu gibi bırak" bir üslup meselesi değil:
belli bir noktadan sonra bağlantı sadece açılmaz.

Yolda ham `{`, `}`, `[`, `]`, `"` sorun değildir, ama aynı karakterler
**sorguda** bir vekil sunucunun (proxy) gözünde yapı olur — ve bazı istemciler (curl
dahil) ham `[` içeren bir URL'yi göndermeyi reddeder.

### Kim kodlar

Asıl soru bu: **bağlantıyı getiren program kodlaması gerektiğini biliyor mu?**

| getiren | kendisi kodlar mı? |
|---|---|
| **tarayıcı** | **evet, her zaman** — adres çubuğu çözülmüş biçimi gösterir, istek kodlanmış biçimi taşır |
| `curl` | hayır, varsayılan olarak değil (ham bayt ⇒ yukarıdaki 400); `-G --data-urlencode` ⇒ 200 |
| görsel vekil sunucusu (GitHub camo) | **sunucu tarafında** getirir, bu yüzden görsel URL'sinin kodlanmış gelmesi gerekir |
| herhangi bir dilde betik | kodlamayı kendisi istemeli (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Okunabilir bir bağlantı "çizimi çirkin" değildir** — **gönderilemezdir**.
Tarayıcı onu sizin için kodlar ✓ ama bu, onu **siz** açtığınızda geçerlidir ✓
Bağlantıyı **başkasına verdiğiniz** an (issue, README, sohbet penceresi)
⇒ kodlama işi ona geçer ✗
⇒ yayımladığınız bağlantı **kendi kodlamasını taşımalıdır** ✓

## 3. Uyguladığımız kural

> **Gönderilen her şey yüzde kodlamalıdır; okunabilir biçim düzenleyicide kalır.**

Bu, [hub#239](https://github.com/x-cmd-hub/draw/issues/239) kararıdır ✓
Üç gerekçe, hepsi ölçülmüş:

1. **Edge ham ASCII dışı karakteri reddeder** — ham Çince içeren bir sorgu
   boş gövdeli 400 döndürür ⇒ istek çizim motoruna hiç ulaşmaz ✗
   ⇒ "UTF-8'i olduğu gibi bırak" bir üslup meselesi değil: bağlantı
   sadece açılmaz ✗
2. **Her istemci sizin yerinize kodlamaz** — tarayıcı her zaman kodlar ✓; curl varsayılan olarak
   kodlamaz ✗; vekil sunucular, SDK'lar ve sohbet pencereleri kendi yollarıyla bozulur
   ⇒ "genelde açılır" ile "her zaman açılır" aynı şey değildir ✓
3. **Markdown bağlantıyı yutar** — hedefin içindeki ham bir `<`, `(` ya da `)`
   bağlantıyı keser ya da tamamen öldürür ⇒ GitHub de ham URL'yi
   düz metin olarak basar ⇒ **ekranda çöp**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

draw'da somut olarak:

- **Ürettiğimiz her URL yüzde kodlamalıdır.** Her istemci kullanabilir — tarayıcı,
  curl, vekil sunucu, görsel getirici. README'deki görsel URL'leri
  kodlanmış olmalıdır, çünkü görsel vekil sunucusu onları **sunucu tarafında** getirir.
- **Paylaş menüsü, markdown parçacıkları, issue bağlantıları, README'ler ⇒ kodlanmış
  biçim.** Her zaman.
- **Okunabilir biçim, düzenleyicinin gösterdiği şeye indirgenmiştir** ✓ — insanın onu
  okuyup değiştirdiği yer orasıdır ✓
  Bir kopyasını mı istiyorsunuz? Paylaş menüsünün son satırı, etiketi "Readable link" ✓
  ⇒ kimse yanlışlıkla yapıştırmaz ✓
- **"İnsan anlamak, değiştirmek istiyor" ⇒ düzenleyici**
  (`/draw/explore/echarts`) ✓
  Orada tek bir sayıyı değiştirin ⇒ adres çubuğundaki parametreler onu izler ✓
  ⇒ birkaç KB'lık bir dizeyi değil, **parametreleri** düzenliyorsunuz ✓

İki biçim aynı URL'dir. Kitaplıktaki `readableUrl()`, *gösterim* biçiminin
tüm uygulamasıdır:

```ts
export function readableUrl(u: string): string {
  // Bir %XX dizisi tek bir UTF-8 karakteri olabilir ⇒ diziyi bütün olarak çöz
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // Bu &, parametrenin içinde düz karakterdir; çözersek query bölünür
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Yalnızca **gösterim içindir** ✗ — onu göndermek, yukarıdaki 3. maddedeki tuzağın
ta kendisidir ✓

Kodlama tarafı da yalnızca zorunlu olanı kodlar — virgül, iki nokta ve tırnak
sorgu dizesinde geçerlidir, bu yüzden olduğu gibi kalır; yoksa 11 KB'lık bir JSON
9 KB'ı `%2C` ve `%22`'ye harcardı:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Okunabilir bağlantıyı komut satırından kullanmak

Kopyaladığınız şey okunabilir biçimdir. Getirmenin iki yolu var:

**Önceden kodlanmış URL (bizim ürettiğimiz) — doğrudan kullanın:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**Okunabilir biçim (Çince Çince) — kodlamayı araca bırakın:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget`'in `--data-urlencode` seçeneği yoktur, o yüzden ona kodlanmış URL'yi verin — ya da
değeri önce kodlayın:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Bilmeye değer bir tuzak: **`encodeURIComponent` `(` ve `)` karakterlerine dokunmaz**, bir markdown
> bağlantısının içindeki çıplak `)` ise bağlantıyı bitirir. Bu yüzden payload onları
> kodlar (`%28` / `%29`) — yoksa `[text](…MB/s (faster…)` hiç bağlantı olmaz.

## 5. Neden önemli

Bir bağlantı, **bir resim hakkında kurulmuş bir cümledir**. Cümle bir
`%E5%AD%A3%E5%BA%A6` duvarıysa kimse okumaz, kimse düzenlemez ve "başlığı düzelt"
denen bir ajanın önce onu çözmesi gerekir.

⇒ Bu yüzden "insan anlamak, değiştirmek istiyor" işi **URL'den alınıp**
düzenleyiciye verildi ✓
Bağlantının tek işi **her yerde açılmak** ✓ — iyi olduğu iş de bu ✓

Bağlantı bir kez **yayımlandı** mı (issue, README, sohbet penceresi, vekil sunucu)
⇒ artık kimsenin okuması için değildir ✗, bir makinenin açması gereken bir şeydir ⇒
yani makinenin kurallarına uyar ⇒ **kodlanmış, her zaman** ✓

Okunabilir biçim kaybolmadı ✓ — sadece düzenleyiciye taşındı ✓
İnsanın yeri orası: bir sayıyı değiştirmek, bir başlığı düzeltmek, bir
cümleyi çevirmek — hepsi orada ✓

Ayrıca bakın: [grafik şablonları ve parametre değiştirme](09-chart-templates/en.md).
