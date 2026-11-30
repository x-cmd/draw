---
x-title: 'Mimari diyagram — hücreleri siz yerleştirirsiniz, çizgileri motor çizer'
x-desc: 'x-cmd/draw mimari diyagramı (`/draw/archmap`). Izgara üzerine düğümler, motorun çizdiği kenarlar, sınır grupları. Parametreler: `n=` düğüm (`id;type;label[;sub][;pos]`), `e=` kenar (`from;to[;label][;variant]`), `b=` sınır (`label;id id`), `t=` biçim (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'mimari diyagram'
x-keywords: 'mimari diyagram, architecture diagram, draw, svg, topoloji, sistem tasarımı, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw mimari diyagram'
      inLanguage: 'tr'
      about: 'x-cmd/draw 01-archmap'
---

# Mimari diyagram — hücreleri siz yerleştirirsiniz, çizgileri motor çizer

Kutulara ad verilir ve hangisinin hangisini gösterdiği söylenir. Motor kutuları
ölçer, verdiğiniz ızgaraya dizer, çizgileri çevrelerinden geçirir ve sınır
gruplarını çizer. Hiçbiri elle yerleştirilmez.

## Örnekler (görünen, URL'nin verdiğidir; tıklamak etkileşimli sayfayı açar)

### Üç katmanlı bir web uygulaması

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`Data Layer` kutusu bir **sınırdır**: içinde adı geçen iki düğüm birlikte
çerçevelenir, böylece hangi katmanın kime ait olduğu görülür.

### Aynı diyagram, diğer iki biçimde

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` dolguları atar ve çizgi resmini bırakır — fotokopide de duran biçim.
`soft` (aşağıda) pastel tonlu biçimdir:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Bir ad alanı sınırı olan Kubernetes topolojisi

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parametreler

| parametre | anlamı | öntanımlı |
|---|---|---|
| `n=` | bir düğüm: `id;type;label[;sublabel][;position]` — düğüm başına bir kez | — |
| `e=` | bir kenar: `from;to[;label][;variant]` | — |
| `b=` | bir sınır: `label;id id …` | — |
| `t=` | biçim: `base`, `mono` (çizgi resmi) ya da `soft` (pastel) | `base` |
| `grid=` | ızgarayı 1–12 sütuna zorlar | kendiliğinden |
| `title=` | diyagram başlığı | — |
| `w=` / `h=` | en küçük genişlik / yükseklik | doğal boyut |
| `v=` | yanıtı bir sürüme sabitler | en yeni |

## 2. Daha yeni bir yüz: `/draw/arch2`

Aynı URL modeli (`n=` / `e=` / `b=`), başka bir yüz — düğüm türleri renk alır,
her düğüm bir tür rozeti taşır ve diyagram bir göstergeyle biter:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` değişmez ve yerinde kalır; diyagram insanların önüne gidecekse
alınacak yüz `/draw/arch2` olur. v2 de sınır çerçeveleri renklidir — renk,
isteğe bağlı üçüncü alanda verilir (`b=AWS Region;cdn lb api;9`) ya da draw,
düğüm türlerinin kullanmadığı bir renk seçer. Bir kutunun çevresinden dolaşması
gereken kenarlar, ait oldukları çerçevenin içinde kalır.

## 3. Düğüm satırı

```
n=id;type;label[;sublabel][;position]
```

- **id** — `e=` ve `b=` içinde kullanılan ad. Harf, rakam, nokta, kısa çizgi, alt çizgi; rakamla ya da noktalama imiyle başlayamaz.
- **type** — kutunun ne olduğu; renk ve simge buna göre belirlenir:

| tür | nedir |
|---|---|
| `fe` | arayüz — tarayıcı, uygulama, ekran |
| `be` | sunucu — hizmet, süreç, API |
| `db` | veri tabanı — Postgres, Redis, bir depo |
| `cloud` | bulut ya da yönetilen hizmet |
| `ext` | dış sistem — bir üçüncü taraf |
| `sec` | güvenlik — kimlik doğrulama, ağ geçidi, WAF |
| `bus` | hat — kuyruk, konu, akış |
| `svc` | genel hizmet |

- **label** — kutudaki yazı.
- **sublabel** — daha küçük ikinci satır, isteğe bağlı.
- **position** — kutunun gideceği yer, isteğe bağlı. Bir hücre `r0c1` (satır 0, sütun 1) ya da iki sütun kaplamak için `r0c1w2`; veya piksel `p40,80` ya da kesin bir kutu için `p40,80,120x48`.

Konum yazılmazsa motor kutuları kendi dizer, verdiğiniz sırayla (`/draw/arch2`
daha iyisini yapar: çizgeyi katmanlara dizer — bağımlılığa göre sıralı, az
kesişme — bakınız
[diyagram URL'leri](../../1-overview/06-diagram-urls/en.md)).

## 4. Kenar satırı

```
e=from;to[;label][;variant]
```

- **from** / **to** — düğüm kimlikleri. İkisi de var olmalıdır.
- **label** — çizginin üstündeki yazı.
- **variant** — ana akışın çizgisi için `main`, ikincil bir çizgi için `dash`.

## 5. Sınır satırı

```
b=label;id id …
```

Noktalı virgülden sonra adı geçen her şey bu adın altında birlikte çerçevelenir.
Üyesi olmayan bir sınır 400 döndürür.

## 6. Tuzaklar

- **Bir kenar yalnızca var olan bir düğümü gösterebilir** — kimlikteki bir yazım yanlışı 400 döndürür, sessizce düşen bir çizgi değil.
- **Düğüm başına bir `n=`.** Yinelenen kimlikler 400 döndürür; her kutunun kendi kimliği olmalıdır.
- **Bir sınır üyeleri kimlikle sayar**, boşlukla ayrılmış — düğümleri oluşturmaz.
- **Konumlar piksel değil, ızgara hücresidir**, `p` biçimi yazılmadıkça. Konumu olmayan bir düğümü motor dizer.
- **`grid=` sütun sayısını belirler** (1–12), dizilen düğümler için; açık bir hücresi olan düğümler yerinde kalır.
