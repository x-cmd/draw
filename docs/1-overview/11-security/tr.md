---
x-title: 'Savunma nerede — veri, URL''ler ve giden istekler'
x-desc: 'draw tüm grafiği URL''ye koyar, yani URL''nin kendisi içeriktir. Bu yüzden savunma genel anlamda "saldırıları engellemek" değil, üç yerle ilgilidir: dizgelerin HTML''e yapıştırıldığı yer, bir URL''nin gezinmeye ulaştığı yer ve kullanıcı adına bir şey çektiğimiz yer. Bu sayfa yapılmış işleri listeler ve yeni bir çıkış eklenirken kullanılacak bir kontrol listesine çevirir.'
x-sidebar: 'Savunma nerede'
x-keywords: 'güvenlik, savunma, xss, ssrf, kaçışlama, kodlama, csp, referrer, gizlilik, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Savunma nerede — veri, URL''ler ve giden istekler'
      inLanguage: 'tr'
      about: 'x-cmd/draw güvenlik emeğini nereye harcar: HTML''e yapıştırma, gezinmeye ulaşan URL''ler ve kullanıcı adına yapılan giden istekler'
---

# Savunma nerede — veri, URL'ler ve giden istekler

---

## 0. Akılda tutulacak tek şey: **URL veridir**

Bir draw bağlantısı **tüm grafiği** taşır (`?d=<grafiğin tam JSON'u>` / `?tpl=<şablon>&d=<sizin değişikliğiniz>`) ⇒ **bağlantı içeriktir** ⇒ ve bunun sonuçları var:

| Sonuç | Ne yapıyoruz |
|---|---|
| Bağlantıyı göndermek içeriği göndermektir | Dışarı giden her şey **yüzde-kodlanır** (hub#239) — okunabilir biçim, bir insan için düzenleyicide kalır |
| Sayfadaki üçüncü taraf bir betik tüm grafiği okuyabilir | **URL'si veri taşıyan sayfalarda üçüncü taraf betik yok** (reklamlar da sayılır ⇒ düzenleyici sayfalarında reklam yok) |
| Bir günlüğe ya da analitik satırına düşen bağlantı, başkasının sistemindeki içeriktir | Telemetri ve hata günlükleri **yolu ve kategoriyi kaydeder, sorguyu asla** |

Aşağıdaki her şey bu tek gerçekten çıkar.

## 1. Dizgelerin HTML'e yapıştırıldığı yerler

Sayfalar dizge birleştirmesiyle oluşturulur (`views/*.html` yuvaları barındırır, TypeScript tarafı doldurur) ⇒ **kaçışlanmamış bir yuva bir enjeksiyondur**.

**Kural: kullanıcının verdiği her şey HTML'e ulaşmadan önce `esc()`'ten geçer.**

- Hem metin hem öznitelik bağlamında güvenli tek bir kaçışlayıcı: `&` `<` `>` `"` `'`
- Öznitelikler her zaman çift tırnaklıdır, bu yüzden kapatılamazlar
- "Kullanıcı tarafından verilen" şunları kapsar: başlıklar, alt başlıklar, seri adları, kategori adları, değerler, terminal komutları, ek açıklama metni, gösterge adları — **bir URL ile gelebilen her şey**

**Daha önce yakalandığımız açıklar** (hepsi [hub#244](https://github.com/x-cmd-hub/draw/issues/244)'te kayıtlı):

- Terminal sayfası ham sorguyu `value="…"` içine yapıştırıyordu ⇒ tek bir `"` özniteliği kapatıp bir olay işleyicisi ekleyebiliyordu
- Annotate sayfası bir JSON yığınını `<div>` içine yapıştırıyordu ⇒ JSON `<` ve `/` karakterlerini **kaçışlamaz** ⇒ `</div><script>` div'i kapatıyordu
- Grafik düzenleyicisinin **seri adları / kategori adları / değerleri** kaçışlanmadan `innerHTML`'e giriyordu
- Gantt kartının `start` / `end` alanları atlanmıştı; aynı fonksiyondaki diğer tüm alanlar kaçışlanmıştı

⇒ **Ders**: kaçışlama çağrı noktasında yapıldığında, unutulan hep bir sonraki yuva olur
⇒ bu yüzden **yuva eklemek bir güvenlik incelemesidir** (kontrol listesi bölüm 8'de).

## 2. Bir URL'nin gezinmeye ulaştığı yerler

Kullanıcının verdiği bir adres `href` / `src` / `location` / `window.open` içine düşer
⇒ **kural: yalnızca `http:` ve `https:` serbesttir.**

- `javascript:` / `data:` / `vbscript:` reddedilir
  (`new URL('javascript:alert(1)')` bunları *kabul eder* ⇒ kontrol etmemek savunmasızlık demektir)
- Bir kez sunucuda, bir kez de tarayıcıda `href`'e ulaşmadan önce kontrol edilir ⇒ derinlemesine savunma

**Ve daha derin olan**: sayfadaki herhangi bir üçüncü taraf betik `location.href`'i, yani tüm URL'yi okuyabilir
⇒ **URL'si veri taşıyan sayfalarda üçüncü taraf betik yok** (referrer politikasından çok daha güçlü).

## 3. Kullanıcı adına çektiğimiz yerler

Bazı uç noktalar kullanıcı için bir dosya çeker (`?src=<bir dosyaya bağlantı>`) ⇒ bu, **onlar adına yaptığımız bir istektir**
⇒ **kural: protokol izin listesi + adres aralığı denetimi + her atlamada yeniden denetim + zaman aşımı + boyut sınırı.**

| Kapı | Nasıl |
|---|---|
| Protokol | Yalnızca `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` o aşamaya hiç gelmez |
| Adres | Dizge öneki ile değil, **adres aralığına göre** değerlendirilir ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10` ve IPv4-eşlemeli IPv6 |
| Yönlendirmeler | **Otomatik izlenmez** ⇒ kendimiz izleriz ⇒ **her atlama yeniden denetlenir** ⇒ `169.254.169.254`'e 302 veren herkese açık bir URL yine reddedilir |
| Süre | Zaman aşımı ⇒ yavaş bir üst kaynak sayfayı kilitleyemez |
| Boyut | Çekilen gövde sınırlıdır ⇒ 1MB |

Bu uygulama **kitaplıkta** durur; böylece sitenin Worker'ı ile kitaplığın kendi HTTP katmanı **tek** kopyayı paylaşır.

## 4. Boyut ve biçim kapıları

Çizim pahalı iştir ⇒ kapıları vardır:

| Kapı | Örnek |
|---|---|
| Parametre uzunluğu | `?d=` 16000 karakter · `?m=` (mermaid) 6000 · QR 1000 · çekilen şartname 1MB · istek gövdesi 64KB |
| Tuval boyutu | 200–1600 × 140–1200 aralığına sıkıştırılır ⇒ yükseltici olarak kullanılamaz |
| Süre | Giden istekler zaman aşımına uğrar |

## 5. Önbellekleme

Bir önbellek hatası, **bir kişinin grafiğini başkasına göstermek** demektir, bu yüzden:

- **Önbellek anahtarı sorgunun tamamını içerir** ⇒ iki farklı `?d=` asla karışmaz
- **İçerik adresleme ve bütünlük denetimi** ⇒ kurcalanmış bir arşiv parmak iziyle eşleşmez ⇒ reddedilir
- **Olumsuz önbellekleme açıkça kapalıdır** ⇒ kötü bir özet "ısıtılamaz", bir hız sınırı aksaması dondurulamaz
- **Kimliği doğrulanmış yanıtlar hiçbir zaman herkese açık önbelleğe girmez** ⇒ `no-store` + `Vary: Authorization`

## 6. Kimlik doğrulama ve gizlilik

| | Ne yapıyoruz |
|---|---|
| Kimlik doğrulama | **Tamamen hub'a devredilmiştir** ⇒ yerel parola karşılaştırması yok, koda gömülü sır yok |
| Çerezler | **Yok** ⇒ oturum sabitleme yok, CSRF belirteci gerekmez |
| Telemetri | Yalnızca **kategori** (sayfa/çizim/PNG/grafik türü) ve durum kodu ⇒ sorgu yok, IP yok, user agent yok, çerez yok |
| Hata günlükleri | Yığın sunucu günlüğüne gider; istemci yalnızca `internal error (ref <rid>)` alır ⇒ yığın yok, iç yollar yok ⇒ ve **sorgu günlüğe yazılmaz** |
| Üçüncü taraflar | Veri taşıyan sayfalarda üçüncü taraf betik yok; reklam betiğinin `Referer`'ı `no-referrer` ⇒ yol bile gönderilmez |

## 7. Yanıt başlıkları (bir CSP'nin önce neye ihtiyacı var)

**Sitede bugün CSP / `nosniff` / `X-Frame-Options` yok** — unutulduğu için değil, CSP henüz **mümkün olmadığı** için:

1. Grafik düzenleyicide **5 `new Function` çağrısı** var (bunlar sunucunun ilettiği **kitaplığın kendi statik fonksiyon kaynaklarını** çalıştırır — kullanıcı verisini değil).
   ⇒ **Bir URL parametresi o veri adasına ulaşabildiği an, bu istemci tarafı RCE'dir** ⇒ önce doğrudan import edilmeliler.
2. **İki satır içi `<script>` bloğu** (sabit bir IIFE ve derlemeye gömülü bir fonksiyonun kaynağı) ⇒ bir dosyaya taşıyın ya da nonce/hash kullanın.
3. Üçüncü taraf betikler (CDN'den Scalar, istatistik betiği) **SRI** gerektirir.

⇒ İyi haber: hiçbir yerde **HTML öznitelik olay işleyicisi** yok ⇒ `script-src` bunlar için `unsafe-inline` gerektirmez.

⇒ Sıra: ① `new Function` çağrılarını bırakın ② satır içi betikleri dışarı alın ③ sonra CSP ④ sonra `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Bir çıkış eklemeden önce sorulacak altı soru

Sayfanın kullanılmak üzere tasarlanmış kısmı burasıdır.

1. **Bu değer kullanıcıdan mı geliyor?** ⇒ HTML'e ulaşmadan önce kaçışlandı mı? `href`/`src`'ye ulaşmadan önce şema denetlendi mi?
2. **Bu sayfanın URL'si veri taşıyor mu?** ⇒ taşıyorsa **üçüncü taraf betik yok** (reklamlar dahil).
3. **Bu adres kullanıcıdan mı geliyor?** ⇒ onlar için mi çekiyoruz? ⇒ protokol / adres aralığı / her atlama denetlendi mi?
4. **Bu değerin bir sınırı var mı?** ⇒ uzunluk, sayı, derinlik, zaman aşımı.
5. **Bu yanıt önbelleğe alınacak mı?** ⇒ önbellek anahtarı farkı taşıyor mu? ⇒ veri taşıyorsa herkese açık önbelleğe girmemeli.
6. **Bir günlüğe ya da analitiğe düşecek mi?** ⇒ bir sorgu taşıyorsa bu, kullanıcının içeriğini başkasının sistemine yazmaktır ⇒ yapmayın.

⇒ Şüphede kaldığınızda [hub#244](https://github.com/x-cmd-hub/draw/issues/244)'teki kontrol listesini açın
⇒ Bir açık mı buldunuz? Bir issue'ya kaydedin (**yeniden üretim adımları** ve bir **ölçümle**) ⇒ **ortak katmanda** düzeltin
(kitaplıkta bir kez; site de CLI da yararlanır).

---

Ayrıca bakın: [Okunabilir URL'ler](10-readable-urls/en.md) · [Grafik şablonları ve parametre değiştirme](09-chart-templates/en.md) · [Kendiniz dağıtın](05-self-hosting/en.md)
