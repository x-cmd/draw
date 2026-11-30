---
x-title: Diyagram URL’leri — tek dilbilgisi, sekiz tür
x-desc: 'Bir draw diyagramının URL’i nasıl yazılır: `n=` düğüm (`id;type;label[;sub][;pos]`), `e=` kenar (`from;to[;label][;variant]`), `b=` grup (`label;id id`). archmap, arch2, seq, uc, dataflow, lifecycle, erd ve class için tek dilbilgisi — her türün düğüm tipi tablosuyla birlikte.'
x-sidebar: diyagram URL’leri
x-keywords: diyagram url, mimari diyagram, sıra diyagramı, kullanım senaryosu, erd, sınıf diyagramı, yaşam döngüsü, veri akışı, düğüm sözdizimi, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diyagram URL’leri — tek dilbilgisi, sekiz tür'
      inLanguage: 'tr'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# Diyagram URL’leri — tek dilbilgisi, sekiz tür

Veri grafikleri düz parametre alır (`labels=`, `values=`, `series=`).
Diyagramlar bir **özellik tablosu** alır: her düğüm, her kenar ve her grup,
noktalı virgülle ayrılmış bir `id;type;label` satırıdır.

Bu sayfanın amacı: **bunu bir kez öğrenirsiniz.** Mimari diyagramlar, sıra
diyagramları, kullanım senaryoları, veri akışı, yaşam döngüsü, ERD ve sınıf
diyagramları aynı üç parametreyi, aynı sırada, aynı ayırıcılarla okur.
Değişen yalnızca *sözlük*tür — bir türün hangi tip adlarını kabul ettiği.

## 1. Üç satır

```text
n=id;type;label[;sub][;pos]     bir düğüm   (tekrarlanır)
e=from;to[;label][;variant]      bir kenar   (tekrarlanır)
b=label;id id …                  bir grup    (tekrarlanır)
```

### n= — bir düğüm

| alan | zorunlu | ne olduğu |
|---|---|---|
| `id` | evet | `e=` ve `b=` içinde kullanılan ad. Harf, rakam, nokta, kısa çizgi, alt çizgi; bir noktalama imiyle başlayamaz |
| `type` | evet | düğümün *ne* olduğu — rengini, rozetini ve biçimini belirler. Her türün kendi sözlüğü vardır (§3) |
| `label` | evet | düğümün üzerindeki metin |
| `sub` | hayır | daha küçük bir ikinci satır. İçindeki `%0A` yeni satırlar açar — bir ERD tablosu alanlarını böyle listeler |
| `pos` | hayır | nereye konduğu. Bir ızgara hücresi `r0c1`, bir yayılım `r0c1w2` ya da piksel `p40,80[,120x48]`. Boş bırakılırsa motor grafı katmanlara dizer (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
konum = 1. satır, 0. sütun, iki sütun genişliğinde.

Sondaki noktalı virgüller yok sayılır — `n=api;be;API Gateway;;` aynı düğümdür.

### e= — bir kenar

```text
e=from;to[;label][;variant]
```

`from` ve `to` düğüm kimlikleridir; ikisi de var olmalıdır, yoksa sonuç 400
olur. `label` çizginin üzerindeki metindir. `variant` çizginin nasıl
çizildiğini söyler:

| tür | variant | ne çizer |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | ana akışı taşıyan çizgi (daha koyu, daha kalın) |
| aynıları | `dash` | ikincil bir çizgi (kesik) |
| seq | `dash` | bir yanıt — ileti satırının son alanı |
| uc | — | `<<include>>` / `<<extend>>` etiketi çizgiyi kesik çizer |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — bir grup

```text
b=label;id id …
```

Noktalı virgülden sonra adı geçen her şey o etiketin altında birlikte
çerçevelenir: bir mimari diyagramda sistem sınırı, bir sıra diyagramında
kulvar, bir kullanım senaryosu diyagramında sistem kutusu. Kimlikler önceden
var olmalıdır — bir grup asla düğüm yaratmaz. Birden çok grup çizmek için
`b=` birden çok kez yazılır.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

İsteğe bağlı bir **üçüncü alan** çerçevenin rengini seçer — 1–10 arası bir
palet numarası (`b=AWS Region;cdn lb api;9`). Boş bırakılırsa draw, o
diyagramın düğüm tiplerinin kullanmadığı bir renk seçer; çerçeve, sardığı
kutuların içine karışmaz.

## 2. Konumlar

| biçim | anlamı |
|---|---|
| `r0c1` | 0. satır, 1. sütun |
| `r0c1w2` | 0. satır, 1. sütun, iki sütun genişliğinde |
| `r1c0h2` | 1. satır, 0. sütun, iki satır yüksekliğinde |
| `p40,80` | soldan 40 piksel, üstten 80 piksel |
| `p40,80,120x48` | aynı yer, tam 120×48 kutuyla |

Izgara hücreleri sıfırdan sayılır. Aynı hücrede iki düğüm 400 verir.

**Konum yazılmazsa** motor düğümleri kendisi yerleştirir — mimari, yaşam
döngüsü, veri akışı ve sınıf görünümlerinde bu bir **katmanlı yerleşim** demektir:
bağımlılığa göre sıralanır (kaynaklar önce, hedefler sonra), katman içindeki
sıra kenarların kesişmemesi için kurulur ve düğümler komşularıyla hizalanır.
Gruplar (`b=`) kendilerine ait sıkı kutular olur — ilgisiz düğümler içeri
süpürülmez. Hiç konumu olmayan bir diyagram yine okunur:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (varsayılan) katmanları yan yana koyar — bir mimari soldan sağa okunur.
- `dir=tb` onları üst üste dizer — bir durum makinesi yukarıdan aşağı okunur.
- `grid=N` bunun yerine ızgara ister: satır başına N, yazıldıkları sırayla.
- Yalnızca bazı düğümlere konum verilirse geri kalanlar sol üste değil, komşularının yanına düşer.

> **Kitaplığı kullananlar için**: `@x-cmd/draw` paketi *genel* yerleştirmeyi
> getirir (ızgarayı yazılan sırayla doldurur) — daha iyi algoritmalar paketle
> birlikte yayımlanmaz. Kitaplık bir takma noktası bırakır: çağıran kendi
> motorunu bağlayabilir (`renderArchCore({ layout })`). URL’de motor
> parametresi yoktur — motoru seçmek çağıranın işidir.

Bir **sıra diyagramında** konum, katılımcının durduğu sütundur (`r0c0`,
`r0c1`, … — bir satır, çok sütun). Bir **kullanım senaryosu diyagramında**
konum isteğe bağlıdır; boş bırakılırsa aktörler solda, kullanım senaryoları
sağda bir sütunda dizilir.

## 3. Her türün sözlüğü

Aynı dilbilgisi, farklı tip adları. Tür başına bakılması gereken tek şey budur.

| tür | yol | düğüm tipleri | görünüşleri |
|---|---|---|---|
| Mimari | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | renkli kutu + tip rozeti |
| Mimari (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | düz kutu |
| Sıra | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | yaşam çizgisinin üstünde başlık kutusu |
| Kullanım senaryosu | `/draw/uc` | `actor` `uc` | çöp adam / oval |
| Veri akışı | `/draw/dataflow` | `process` `store` `source` `sink` | dikdörtgen / silindir / yuvarlak |
| Yaşam döngüsü | `/draw/lifecycle` | `state` `decision` `terminal` | daire / eşkenar dörtgen / daire |
| ERD | `/draw/erd` | `table` `view` | alan listeli kutu |
| Sınıf | `/draw/class` | `class` `iface` `enum` | üye listeli kutu |

Sekiz mimari tip:

| tip | nedir |
|---|---|
| `fe` | ön uç — tarayıcı, uygulama, UI |
| `be` | arka uç — hizmet, worker, API |
| `db` | veritabanı — Postgres, Redis, bir depo |
| `cloud` | bulut ya da yönetilen hizmet |
| `sec` | güvenlik — auth, ağ geçidi, WAF |
| `bus` | veri yolu — kuyruk, konu, akış |
| `svc` | genel hizmet |
| `ext` | dış sistem — bir üçüncü taraf |

Bir türün bilmediği bir tip kullanmak, bildiği tiplerin listesiyle birlikte
400 verir — hata ne yazılacağını söyler.

## 4. İşlenmiş bir örnek

Bir veri akışı, dört düğüm, üç kenar, bir depo:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — bir kaynak, ikinci satır yok, 0. satır 0. sütun.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — alt satırı olan bir süreç.
- `e=raw;extract;rows` — etiketli bir kenar. İki kimlik de var, bu yüzden çizilir.
- `store` bir `store` olduğu için silindir biçimini alır; `dash` bir `process` olduğu için dikdörtgen alır.

Aynı dilbilgisi, başka bir sözlükle, bir kullanım senaryosu diyagramıdır:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Çok satırlı metin

`sub` alanının içindeki bir `%0A` satırı böler. Bir ERD tablosu alanlarını,
bir sınıf da üyelerini böyle listeler:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

**ERD** ve **class** içinde her satır bir sıra olarak çizilir: ad solda, tip
sağda eş aralıklı bir yazı tipiyle, önde bir anahtar rozeti. Satır, parantez
*dışındaki* ilk iki noktadan bölünür; böylece bir metot parametrelerini
korur — `charge(amount: Money): Result`, tipi `Result` olan
`charge(amount: Money)` üyesidir.

| satır | okunuşu |
|---|---|
| `id:int (pk)` | ad `id`, tip `int`, birincil anahtar |
| `user_id:int (fk)` | ad `user_id`, tip `int`, yabancı anahtar |
| `slug:text (uk)` | ad `slug`, tip `text`, benzersiz anahtar |
| `greet(): void` | ad `greet()`, tip `void` |
| `+ id:int` | `+` bir UML görünürlük imidir (URL’de `%2B` yazılır) |

## 6. Kodlama

`;` `=` `,` `:` `/` `@` ve `-` ayırıcıları olduğu gibi kalır. Bir URL’de
anlamı olan başka her şey kaçırılmalıdır:

| karakter | şöyle yazılır | neden |
|---|---|---|
| boşluk | `%20` | bir sorgu dizesinde `+` da boşluk demektir, bu yüzden çıplak `+` yazılmaz |
| `+` | `%2B` | düz bir artı |
| `&` | `%26` | parametreleri ayırır |
| `#` | `%23` | parçayı başlatır |
| `<` `>` | `%3C` `%3E` | `<<include>>` için |
| yeni satır | `%0A` | çok satırlı metin için |

## 7. Tarayıcıda deneyin

Her diyagram türünün bir explore sayfası vardır: `/draw/explore/arch2?n=…`
(`seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`, `mindmap`
için de aynıdır).

Sayfa diyagramı ve **düzenlenebilir bir tablo olarak parametrelerini** gösterir
— her `n=` / `e=` / `b=` için bir satır. Bir değer değişince diyagram yazarken
yeniden çizilir; bir satır eklemek bir düğüm ya da kenar ekler; bir satırı
silmek birini kaldırır. Yanlış yazılırsa sunucunun kendi şikâyeti olduğu gibi
gösterilir ("unknown type "Postgres" (one of
ext/fe/be/db/cloud/sec/bus/svc)") ve diyagram, çizilebilen son sürümde kalır.

**Copy Markdown** / **Copy HTML** ardından az önce kurulan URL’yi verir —
diyagram bir bağlantıdır, bir diyagramın resmi değildir.

## 8. Çizim bayrakları

| parametre | ne yapar |
|---|---|
| `legend=0` | altta gösterge yok |
| `paper=1` | diyagramın altına soluk bir kare ızgarası serer — büyük bir diyagram oturacağı bir “kâğıt” kazanır |
| `dir=lr\|tb` | otomatik yerleşimin yönü: katmanlar yan yana (varsayılan) ya da üst üste |
| `bstyle=tint\|dash\|faint\|glow\|plain` | grupların (`b=`) nasıl çizildiği: tonlu bölge (varsayılan, kenarlıksız) / kesik çerçeve / daha soluk kesikler / parlayan çizgi / yalnız etiket |
| `title=` | diyagramın başlığı |
| `w=` / `h=` | en küçük genişlik / yükseklik |
| `v=N` | yanıtı bir sürümde dondurur |

**Başlık nereye gider.** Her grafik türü — çekirdek olanlar ve ECharts
katmanı aynı biçimde — başlığı **sol üste** koyar ve altındaki şeridi ayırır,
böylece çizim başlığın altından başlamaz. ECharts katmanında başlık konumu
geçersiz kılınabilir (`title.left` / `title.top`); yapılırsa şerit, başlığın
konduğu yerden itibaren ayrılır.

## 9. Başka türler, başka dilbilgileri

Üç diyagram yolu özellik tablosunu kullanmaz, çünkü kendi standartları vardır:

| yol | parametre | ne alır |
|---|---|---|
| `/draw/mindmap` | `n=` | bir yol: `n=Kök/Çocuk/Torun`, dal başına bir tane |
| `/draw/mermaid` | `m=` | bir Mermaid akış şeması kaynağı |
| `/draw/gantt`, `/draw/gantt2` | `m=` | bir Mermaid Gantt kaynağı |

## 10. Tuzaklar

- **Bir kenar yalnızca var olan bir düğümü gösterebilir.** Bir kimlikteki yazım yanlışı 400’dür, sessizce düşen bir çizgi değildir.
- **Düğüm başına bir `n=`.** Yinelenen kimlikler 400’dür.
- **Bir grup kimlikleri listeler, onları yaratmaz.**
- **Konumlar ızgara hücreleridir, piksel değildir**; `p` biçimi yazılmadıkça.
- **Tip sözlüğü türe göredir.** `process` bir mimari diyagramda tip değildir; `fe` bir veri akışı diyagramında tip değildir.
- **İki düğüm arasındaki boşluktan geniş bir etiket sütunları iter** — motor, etiketin bir düğümün üstüne düşmesi yerine sığması için sütunu genişletir.
