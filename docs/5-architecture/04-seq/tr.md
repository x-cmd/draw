---
x-title: Sıra diyagramı — kim kiminle konuşur, hangi sırayla
x-desc: 'x-cmd/draw sıra diyagramı (`/draw/seq`). Katılımcılar üstte, satır başına bir ileti, zaman aşağı akar — `e=` parametrelerinin sırası iletilerin sırasıdır. Parametreler: `n=` katılımcı, `e=` ileti (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: sıra diyagramı
x-keywords: sıra diyagramı, draw, svg, uml, etkileşim, yaşam çizgisi
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw sıra diyagramı'
      inLanguage: 'tr'
      about: 'x-cmd/draw 04-seq'
---

# Sıra diyagramı — kim kiminle konuşur, hangi sırayla

Gerçek bir sıra diyagramı: katılımcılar üstte durur, her ileti kendi satırına
düşer, zaman aşağı akar. **URL içindeki `e=` parametrelerinin sırası iletilerin
sırasıdır** — onları oluştukları sırayla yazın.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Bir istek](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parametreler

| parametre | anlam | varsayılan |
|---|---|---|
| `n=` | bir katılımcı: `id;type;label[;sub][;pos]` — katılımcı başına bir tane | — |
| `e=` | bir ileti: `from;to[;label][;dash]` — oluştukları sırayla yineleyin | — |
| `f=` | bir dal: `kind;guard;start;end` — ileti dizinleri, iki uç dahil | — |
| `title=` | diyagram başlığı | — |
| `w=` / `h=` | tuval boyutu | doğal boyut |
| `v=` | yanıtı bir sürümde dondur | en yeni |

Katılımcı türleri her yerdekiyle aynıdır — `fe` (uygulamanız), `be` (bir
hizmet), `db` (bir depo), `cloud`, `ext`, `sec`, `bus`, `svc` — ve başlık
kutusunun rengini belirlerler.

## 2. Nasıl çizilir

- **Katılımcılar** tek satırda durur; `pos` (`r0c0`, `r0c1`, …) hangi sütun olduğunu söyler.
- **Yaşam çizgileri** her katılımcı kutusundan aşağı iner.
- **Bir ileti**, bir yaşam çizgisinden diğerine giden bir oktur ve kendi satırındadır.
- **Bir dönüş**, aynı okun kesikli halidir — son alan olarak `dash` yazın: `e=worker;app;200 with metadata;dash`.
- **Etkinleştirme çubukları** — yaşam çizgisindeki ince çubuk — o katılımcının meşgul olduğu aralığı gösterir: aldığı iletiden, gönderdiği sonraki iletiye kadar.

## 3. Parçalar — alt / else / opt / loop

Bir dal, kapsadığı iletilerin çevresindeki bir kutudur.
`f=kind;guard;start;end` hangileri olduğunu söyler: **ileti dizinleri `e=`
parametrelerinin sırasıdır**, sıfırdan sayılır.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** ve onu izleyen **`else`** bir kutuyu paylaşır; iki dal arasında kesikli bir ayraç vardır — UMLde «bunlardan biri olur» demenin yolu.
- **`opt`** (isteğe bağlı), **`loop`**, **`par`** ve **`break`** düz kutulardır.
- Tür ilk alandır, bu yüzden kutudaki etiket `alt [ok]` diye okunur.

## 4. Tuzaklar

- **URL sırası zaman sırasıdır.** Motor sıralamaz; 1. iletiyi ilk satıra, 2. iletiyi ikinci satıra çizer.
- **Bir etiketteki `+` kodlanmalıdır** (`%2B`) — bir sorguda çıplak `+` boşluk demektir.
- **Bilinmeyen bir katılımcıya giden ileti 400 döndürür**, düşmüş bir ok değildir.
- **Bir katılımcının `pos` değeri olmalıdır** (`r0c0`, `r0c1`, …), yoksa bir başkasının üstüne biner.
- **Bir parçanın dizinleri var olmalıdır** — üç iletide `f=alt;ok;0;9` 400 döndürür, sessizce kırpılmış bir kutu değildir.
