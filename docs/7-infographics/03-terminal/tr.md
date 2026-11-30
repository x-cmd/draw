---
x-title: Uçbirim — bir komut satırı oturumu, macOS penceresi olarak çizilir
x-desc: 'x-cmd/draw uçbirimi (`/draw/tty`): bir komut satırı ve çıktısı, Apple tarzı bir pencere olarak çizilir (trafik ışıkları ve başlık çubuğu), ANSI dizileri renklere döner. Parametreler: `cmd=` (gömülü bir mini kabuk onu gerçekten çalıştırır), `out=` (ham ANSI çıktısı), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: uçbirim
x-keywords: uçbirim görüntüsü, tty, ANSI, draw, svg, README resmi, komut satırı, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw uçbirimi'
      inLanguage: 'tr'
      about: 'x-cmd/draw 03-terminal'
---

# Uçbirim — bir komut satırı oturumu, macOS penceresi olarak çizilir

Bir README'ye «uçbirim görüntüsü» yapıştırmanın eski derdi: biteşlemler
eskir, her tema değişiminde yeniden çekilir ve hiçbiri düzenlenemez.
`/draw/tty` **bir komut satırı oturumunu SVG olarak çizer**: kırmızı, sarı ve
yeşil ışıkları ile başlık çubuğu olan yuvarlatılmış bir pencere, altında bir
komut satırı (`$` istemi ve bir imleç ile), sonra çıktı — ve çıktıdaki **ANSI
dizileri yeniden renk olur** (kalın, soluk, 256 renk ve gerçek renk tanınır).

`out=` verin, çıktınız harfi harfine kullanılır; vermeyin, **gömülü bir mini
kabuk komutu gerçekten çalıştırır**: kullanım için `help`, yankı için `echo`,
temizlemek için `clear` (durağan resimde bu bir yorum satırıdır) ve veriyi
Unicode karakter sanatı olarak çizmek için
`draw <kind> --labels A,B --values 1,2`. Bilinmeyen komutlar eski kuralı alır:
`command not found: xxx` — bu da gayet geçerli bir resimdir.

## Parametreler

| parametre | anlamı | varsayılan |
|---|---|---|
| `cmd=` | komut satırı (penceredeki satır) | — |
| `out=` | çıktı (ANSI dizileri taşıyabilir); verilirse mini kabuk atlanır | mini kabuk `cmd=` komutunu çalıştırır |
| `cols=` | pencere genişliği, karakter sütunu (20–200) | 72 |
| `rows=` | pencere yüksekliği, satır sayısı (1–200; taşan kesilir) | 24 |
| `title=` | başlık çubuğunun metni | komutun kendisi |
| `theme=` | `dark` / `light` | dark |

## Örnekler

### Kabuğun içinde bir grafik

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Uçbirim · kabukta grafik](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

Mini kabuk altı grafik türü bilir — `bar hbar pie line area gauge` — bu yüzden
`--labels`/`--values` değişince aynı resim de değişir.

### Mini kabuk kendini anlatır

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Uçbirim · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### Kendi çıktınız, ANSI ve başlık çubuğu

`out=` ile ham çıktıyı verirsiniz (URL'de kodlayın: satır sonu `%0A`, ESC
`%1B`) ve ANSI dizileri renk olarak döner — CI günlüklerini ve sınama
çalıştırmalarını yapıştırmanın doğru yolu:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Uçbirim · CI çıktısı](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` başlık çubuğunu değiştirir (yoksa komut kullanılır); `rows=12`
pencereyi on iki satıra indirir.

## Sınırlar

- **Mini kabuk yalnızca birkaç şey yapar**: `help` / `echo` / `clear` /
  `draw …`. Gerçek çıktı için komutun gerçek baskısını `out=` ile geçirin.
- **`rows=` keser.** Taşan alttan kesilir — tam bir görüntü için `rows=`
  değerini yükseltin ya da çıktıyı kısaltın.
- **Doğu Asya geniş karakterleri iki sütun sayılır** ve satırlar mümkünse bir
  boşlukta kırılır (yoksa sert kırılır) — CJK çıktısı hizalı kalır.
- **`out=` kodlanmış olmalıdır.** `%` kendisi `%25`, satır sonu `%0A`, ESC
  `%1B` olur; ham denetim karakterleri bir URL'de yaşamaz.

## Diğer türlerden farkı

Diğer her tür **veri** çizer; uçbirim bir **oturum** çizer — istatistik
grafiği değil, bir komutun kanıtı. Eşi etkileşimli sayfadır
[/draw/explore/tty](https://x-cmd.com/draw/explore/tty): pencere solda, komut
ve çıktı sağda düzenlenir, görünüm oturunca resmin URL'si kopyalanır.

Galeride daha fazlası: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
