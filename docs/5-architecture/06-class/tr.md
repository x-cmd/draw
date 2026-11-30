---
x-title: "Sınıf diyagramı — türler ve nasıl bir arada durdukları"
x-desc: "x-cmd/draw sınıf diyagramı (`/draw/class`). Sınıflar, arayüzler ve numaralandırmalar; üyeler düğümün içinde, satır başına bir tane. Mimari diyagramla aynı URL modeli."
x-sidebar: "sınıf diyagramı"
x-keywords: "sınıf diyagramı, class diagram, 类图, draw, svg, uml, türler"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw sınıf diyagramı"
      inLanguage: "tr"
      about: "x-cmd/draw 06-class"
---

# Sınıf diyagramı — türler ve nasıl bir arada durdukları

Bir kitaplığın açık türleri, tasarım belgesine konacağı gibi çizilir:
üyeler her kutunun içinde, ilişkiler okların üzerinde.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Sınıf diyagramı](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Bunlar draw'un kendi girişleridir: `draw()`, her diyagramı çizen parçalar
ve hepsinin döndürdüğü `DrawResult`.

## 1. Parametreler

| parametre | anlam | varsayılan |
|---|---|---|
| `n=` | bir sınıf: `id;type;label;members;pos` | — |
| `e=` | bir ilişki: `from;to[;label]` | — |
| `b=` | bir grup: `label;id id …` | — |
| `title=` | diyagram başlığı | — |
| `w=` / `h=` | tuval boyutu | doğal boyut |

## 2. Üyeler nasıl yazılır

Üye listesi düğümün dördüncü alanıdır, **satır başına bir tane, `%0A` ile ayrılmış**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

İki satır: `spec: object` ve `returns: DrawResult`. Bir metot, koda
yazılacağı gibi okunur — `greet(): void`.

Her satır bir **üye satırı** olarak çizilir: ad solda, tür sağda (sabit
genişlik, türler sütunda hizalansın diye). Kesim, parantezlerin *dışındaki*
ilk iki noktadadır; böylece metot parametrelerini korur:
`charge(amount: Money): Result`, türü `Result` olan
`charge(amount: Money)` üyesidir.

**Görünürlük** — Satır `+`, `-` veya `#` ile başlarsa draw bu işareti öne koyar. Düz `+`
`%2B` diye yazılır (sorgu dizisinde çıplak `+` boşluk demektir).

**İlişkiler** — Kenar etiketi gösterimi belirler: `extends` içi boş üçgenli düz çizgi
çizer (kalıtım), `implements` içi boş üçgenli kesik çizgi. Başka her etiket
sıradan bir bağıntıdır.

## 3. Sözlük

| tür | nedir |
|---|---|
| `class` | bir sınıf |
| `iface` | bir arayüz |
| `enum` | bir numaralandırma |

## 4. Tuzaklar

- **Üye listesi dördüncü alandır** — `id;type;name;members;pos`.
- **`%0A` satır sonudur** — düz bir boşluk bütün listeyi tek satıra koyar.
- **İlişkiler kenardır, etiket size aittir** — `e=user;repo;implements`.
  draw, dilin anahtar sözcüklerini bilmez.
