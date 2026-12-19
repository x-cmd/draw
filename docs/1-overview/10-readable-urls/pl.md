---
x-title: 'Czytelne URL-e — wyświetlaj zdekodowane, wysyłaj zakodowane'
x-desc: 'URL ma dwie postacie: ta dla człowieka używa oryginalnych znaków (chiński jako chiński, JSON jako JSON), ta dla maszyny jest zawsze zakodowana procentowo — query string nie przenosi surowych znaków spoza ASCII, a surowy nawias w linku markdown zjada link. Wniosek: wszystko, co jest wysyłane, jest zakodowane, a czytelna postać zostaje w edytorze.'
x-sidebar: 'Czytelne URL-e'
x-keywords: 'url, kodowanie, percent-encoding, kodowanie procentowe, czytelny, urlencode, query string, utf-8, wyświetlanie, wysyłanie'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Czytelne URL-e — wyświetlaj zdekodowane, wysyłaj zakodowane'
      inLanguage: 'pl'
      about: 'Dlaczego URL może wyglądać jak JSON z chińskimi znakami i dlaczego w sieci nadal musi być zakodowany procentowo'
---

# Czytelne URL-e — wyświetlaj zdekodowane, wysyłaj zakodowane

---

## 1. Jeden URL, dwóch czytelników

URL jest **czytany** przez człowieka i **wysyłany** przez maszynę. Każde z nich chce czegoś innego.

| | chce | dlaczego |
|---|---|---|
| **czytanie** (wyświetlanie) | oryginalnych znaków — chiński jako chiński, `{"title.text":"…"}` jako JSON | człowiek musi widzieć, co pokazuje link |
| **wysyłanie** (w sieci) | kodowania procentowego | query string nie przenosi surowych znaków spoza ASCII, a `&`, `=`, `#` zostałyby odczytane jako separatory |

Dobra wiadomość: **przeglądarka już robi jedno i drugie** ✓
W pasku adresu pokazuje postać zdekodowaną, a w żądaniu wysyła zakodowaną.
Nigdy nie musiałeś o tym myśleć — i link, który publikujesz, też nie powinien tego wymagać.

## 2. Co się psuje, gdy pominiesz kodowanie

Dwa twarde ograniczenia, oba zmierzone na tej usłudze:

```
?d={"title.text":"季度营收"}          →  400   (surowy chiński w query: edge go odrzuca)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (surowy chiński)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

Błąd 400 pochodzi z edge i ma **pustą treść** — żądanie w ogóle nie dociera do
renderera. „Zostawić UTF-8 bez zmian” nie jest więc kwestią stylu: od pewnego
momentu link po prostu się nie otwiera.

Surowe `{`, `}`, `[`, `]`, `"` w ścieżce są w porządku, ale te same znaki w
**query** proxy widzi jako strukturę — a niektóre klienty (m.in. curl)
odmawiają wysłania URL-a zawierającego surowy `[`.

### Kto koduje

Na tym polega cały problem: **czy program, który pobiera link, wie,
że musi go zakodować?**

| klient | koduje sam? |
|---|---|
| **przeglądarka** | **tak, zawsze** — pasek adresu pokazuje postać zdekodowaną, żądanie niesie zakodowaną |
| `curl` | nie, domyślnie nie (surowe bajty ⇒ wspomniany 400); `-G --data-urlencode` ⇒ 200 |
| proxy obrazów (GitHub camo) | pobiera **po stronie serwera**, więc URL obrazu musi dotrzeć już zakodowany |
| skrypt w dowolnym języku | trzeba go o to poprosić (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Czytelny link nie jest „brzydki w renderowaniu”** — jest **niewysyłalny**.
Przeglądarka zakoduje go za ciebie ✓, ale tylko wtedy, gdy to **ty** go otwierasz ✓
W chwili, gdy **przekazujesz link komuś innemu** (w issue, README, oknie czatu)
⇒ praca kodowania przechodzi na niego ✗
⇒ opublikowany link musi **nieść własne kodowanie** ✓

## 3. Reguła, której się trzymamy

> **Wszystko, co jest wysyłane, jest zakodowane procentowo; czytelna postać zostaje w edytorze.**

Taka jest decyzja z [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Trzy powody, wszystkie zmierzone:

1. **Edge odrzuca surowe znaki spoza ASCII** — query z surowym chińskim zwraca
   400 z pustą treścią ⇒ żądanie nigdy nie dociera do renderera ✗
   ⇒ „zostawić UTF-8 bez zmian” nie jest kwestią stylu: link po prostu
   się nie otwiera ✗
2. **Nie każdy klient koduje za ciebie** — przeglądarka zawsze ✓; curl domyślnie
   **nie** ✗; proxy, SDK i okna czatu zawodzą każde na swój sposób
   ⇒ „zwykle się otwiera” i „zawsze się otwiera” to dwie różne rzeczy ✓
3. **Markdown zjada link** — surowe `<`, `(` lub `)` w adresie docelowym
   ucina link albo od razu go niszczy ⇒ GitHub wypisuje wtedy surowy URL jako
   zwykły tekst ⇒ **śmieci na ekranie**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Konkretnie, w draw:

- **Każdy generowany przez nas URL jest zakodowany procentowo.** Może go użyć każdy klient — 
  przeglądarka, curl, proxy, pobieracz obrazów. URL-e obrazów w README muszą być
  zakodowane, bo proxy obrazów pobiera je **po stronie serwera**.
- **Menu udostępniania, fragmenty markdown, linki do issue, README ⇒ postać
  zakodowana.** Zawsze.
- **Czytelna postać jest zdegradowana do tego, co pokazuje edytor** ✓ — tam
  człowiek ją czyta i zmienia ✓
  Chcesz jej kopię? Ostatni wiersz menu udostępniania, podpisany „Readable link” ✓
  ⇒ nikt nie wklei jej przypadkiem ✓
- **„Człowiek chce to zrozumieć, chce to zmienić” ⇒ edytor**
  (`/draw/explore/echarts`) ✓
  Zmień tam jedną liczbę ⇒ parametry w pasku adresu podążą za nią ✓
  ⇒ edytujesz **parametry**, a nie kilkukilobajtowy ciąg znaków ✓

Obie postacie to ten sam URL. `readableUrl()` w bibliotece to cała
implementacja postaci *wyświetlanej*:

```ts
export function readableUrl(u: string): string {
  // ciąg %XX może być jednym znakiem UTF-8 ⇒ dekoduj cały ciąg naraz
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // ten & jest literałem w parametrze; zdekodowany rozciąłby query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Służy **wyłącznie do wyświetlania** ✗ — wysłanie jej to dokładnie pułapka z punktu 3
powyżej ✓

A strona kodująca zostawia tylko to, co konieczne — przecinki, dwukropki i cudzysłowy są
dozwolone w query stringu, więc zostają bez zmian; inaczej JSON o rozmiarze 11 KB
zużyłby 9 KB na `%2C` i `%22`:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Użycie czytelnego linku z wiersza poleceń

Czytelna postać jest tym, co kopiujesz. Są dwa sposoby jej pobrania:

**URL już zakodowany (ten, który generujemy) — po prostu go użyj:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**Postać czytelna (chiński jako chiński) — niech zakoduje to narzędzie:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` nie ma `--data-urlencode`, więc podaj mu zakodowany URL — albo najpierw zakoduj
wartość:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Jedna pułapka, o której warto wiedzieć: **`encodeURIComponent` zostawia `(` i `)` bez zmian**, a
> goły `)` wewnątrz linku markdown kończy ten link. Dlatego payload je koduje
> (`%28` / `%29`) — inaczej `[text](…MB/s (faster…)` w ogóle nie jest linkiem.

## 5. Dlaczego to ważne

Link to **zdanie o obrazku**. Jeśli to zdanie jest ścianą
`%E5%AD%A3%E5%BA%A6`, nikt go nie czyta, nikt go nie edytuje, a agent poproszony o
„poprawienie tytułu” musi je najpierw zdekodować.

⇒ Dlatego „człowiek chce to zrozumieć, chce to zmienić” **zdejmujemy z
URL-a** i oddajemy edytorowi ✓
Link musi tylko **otwierać się wszędzie** ✓ — w tym jest dobry ✓

A gdy link zostaje **opublikowany** (issue, README, okno czatu, proxy)
⇒ nie jest już do czytania przez nikogo ✗ jest czymś, co maszyna musi otworzyć ⇒
więc podlega regułom maszyny ⇒ **zakodowany, zawsze** ✓

Czytelna postać nie zniknęła ✓ — przeniosła się do edytora ✓
Tam jest miejsce człowieka: zmienić liczbę, poprawić tytuł, przetłumaczyć
zdanie — wszystko jest właśnie tam ✓

Zobacz też: [szablony wykresów i podmiana parametrów](09-chart-templates/en.md).
