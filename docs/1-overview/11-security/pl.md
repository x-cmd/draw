---
x-title: 'Gdzie są zabezpieczenia — dane, adresy URL i żądania wychodzące'
x-desc: 'draw umieszcza cały wykres w adresie URL, więc URL jest treścią. Zabezpieczenia nie polegają zatem na „blokowaniu ataków”, lecz na pilnowaniu trzech miejsc: gdzie ciągi znaków trafiają do HTML-a, gdzie adres URL dociera do nawigacji i gdzie pobieramy coś w imieniu użytkownika. Ta strona wylicza to, co już zrobiono, i zamienia to w listę kontrolną na każdy raz, gdy dodajemy nowe wyjście.'
x-sidebar: 'Gdzie są zabezpieczenia'
x-keywords: 'bezpieczeństwo, obrona, xss, ssrf, escapowanie, kodowanie, csp, referrer, prywatność, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Gdzie są zabezpieczenia — dane, adresy URL i żądania wychodzące'
      inLanguage: 'pl'
      about: 'Na co x-cmd/draw przeznacza wysiłek związany z bezpieczeństwem: wstawianie do HTML-a, adresy URL docierające do nawigacji i żądania wychodzące w imieniu użytkownika'
---

# Gdzie są zabezpieczenia — dane, adresy URL i żądania wychodzące

---

## 0. Jedna rzecz do zapamiętania: **URL to dane**

Link draw niesie **cały wykres** (`?d=<pełny JSON wykresu>` / `?tpl=<szablon>&d=<twoja zmiana>`)
⇒ **link jest treścią** ⇒ a to ma konsekwencje:

| Konsekwencja | Co robimy |
|---|---|
| Wysłanie linku to wysłanie treści | Wszystko, co wychodzi, jest **kodowane procentowo** (hub#239) — czytelna postać zostaje w edytorze, dla człowieka |
| Skrypt zewnętrzny na stronie może odczytać cały wykres | **Żadnych skryptów zewnętrznych na stronach, których URL niesie dane** (reklamy się liczą ⇒ żadnych reklam na stronach edytora) |
| Link, który trafia do logu lub wiersza analityki, jest treścią w cudzym systemie | Telemetria i logi błędów zapisują **ścieżkę i kategorię, nigdy zapytania** |

Wszystko poniżej wynika z tego jednego faktu.

## 1. Gdzie ciągi znaków trafiają do HTML-a

Strony są składane przez konkatenację ciągów (`views/*.html` zawiera sloty, a strona TypeScript je wypełnia)
⇒ **slot bez escapowania to wstrzyknięcie**.

**Reguła: wszystko, co dał nam użytkownik, przechodzi przez `esc()`, zanim trafi do HTML-a.**

- Jeden escaper, bezpieczny zarówno w kontekście tekstu, jak i atrybutu: `&` `<` `>` `"` `'`
- Atrybuty są zawsze w podwójnych cudzysłowach, więc nie da się ich zamknąć
- „Podane przez użytkownika” obejmuje: tytuły, podtytuły, nazwy serii, nazwy kategorii, wartości, polecenia terminala, tekst adnotacji, nazwy legendy — **wszystko, co może przyjść w adresie URL**

**Dziury, na które już trafiliśmy** (wszystkie opisane w [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- Strona terminala wstawiała surowe zapytanie do `value="…"` ⇒ jeden znak `"` zamykał atrybut i doczepiał obsługę zdarzenia
- Strona adnotacji wstawiała blob JSON do `<div>` ⇒ JSON **nie** escapuje `<` ani `/` ⇒ `</div><script>` zamykał diva
- **Nazwy serii / nazwy kategorii / wartości** w edytorze wykresów trafiały do `innerHTML` bez escapowania
- Pola `start` / `end` karty Gantta zostały pominięte, choć wszystkie pozostałe pola w tej samej funkcji były escapowane

⇒ **Wniosek**: gdy escapowanie robi się w miejscu wywołania, zapomina się o następnym slocie
⇒ więc **dodanie slotu to przegląd bezpieczeństwa** (lista kontrolna jest w sekcji 8).

## 2. Gdzie adres URL dociera do nawigacji

Adres podany przez użytkownika ląduje w `href` / `src` / `location` / `window.open`
⇒ **reguła: dozwolone są tylko `http:` i `https:`.**

- `javascript:` / `data:` / `vbscript:` są odrzucane
  (`new URL('javascript:alert(1)')` je *akceptuje* ⇒ brak sprawdzania to brak obrony)
- Sprawdzane raz na serwerze i jeszcze raz w przeglądarce, zanim trafi do `href` ⇒ obrona warstwowa

**I głębszy problem**: każdy skrypt zewnętrzny na stronie może odczytać `location.href` — cały adres URL
⇒ **żadnych skryptów zewnętrznych na stronach, których URL niesie dane** (to znacznie mocniejsze niż polityka referrera).

## 3. Gdzie pobieramy w imieniu użytkownika

Niektóre endpointy pobierają plik dla użytkownika (`?src=<link do pliku>`) ⇒ to **żądanie, które wysyłamy za niego**
⇒ **reguła: lista dozwolonych protokołów + sprawdzenie zakresu adresów + ponowne sprawdzenie przy każdym przeskoku + limit czasu + limit rozmiaru.**

| Bramka | Jak |
|---|---|
| Protokół | tylko `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` nigdy nie zajdą tak daleko |
| Adres | Oceniany **po zakresie adresów**, a nie po prefiksie ciągu ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10` oraz IPv6 mapowany z IPv4 |
| Przekierowania | **Nie są śledzone automatycznie** ⇒ śledzimy je sami ⇒ **każdy przeskok jest sprawdzany ponownie** ⇒ publiczny URL, który przez 302 przekierowuje na `169.254.169.254`, nadal zostaje odrzucony |
| Czas | Limit czasu ⇒ wolny serwer źródłowy nie zawiesi strony |
| Rozmiar | Pobrana treść ma limit ⇒ 1 MB |

Ta implementacja mieszka w **bibliotece**, więc Worker serwisu i warstwa HTTP biblioteki korzystają z **jednej** kopii.

## 4. Bramki na rozmiar i kształt

Renderowanie jest kosztowne ⇒ ma bramki:

| Bramka | Przykład |
|---|---|
| Długość parametru | `?d=` 16000 znaków · `?m=` (mermaid) 6000 · QR 1000 · pobrana specyfikacja 1 MB · treść żądania 64 KB |
| Rozmiar płótna | Ograniczony do 200–1600 × 140–1200 ⇒ nie da się go użyć jako wzmacniacza |
| Czas | Żądania wychodzące mają limit czasu |

## 5. Cache

Błąd w cache oznacza **pokazanie wykresu jednej osoby drugiej**, dlatego:

- **Klucz cache zawiera całe zapytanie** ⇒ dwa różne `?d=` nigdy się nie pomieszają
- **Adresowanie po treści plus kontrola integralności** ⇒ zmodyfikowane archiwum nie pasuje już do swojego odcisku ⇒ zostaje odrzucone
- **Negatywne cache'owanie jest jawnie wyłączone** ⇒ złego hasha nie da się „rozgrzać”, a chwilowego przekroczenia limitu nie da się zamrozić
- **Odpowiedzi uwierzytelnione nigdy nie trafiają do publicznego cache** ⇒ `no-store` + `Vary: Authorization`

## 6. Uwierzytelnianie i prywatność

| | Co robimy |
|---|---|
| Uwierzytelnianie | **W całości delegowane do hub** ⇒ żadnego lokalnego porównywania haseł, żadnego sekretu na sztywno w kodzie |
| Ciasteczka | **Brak** ⇒ brak fiksacji sesji, nie potrzeba tokenu CSRF |
| Telemetria | Tylko **kategoria** (strona/render/PNG/rodzaj wykresu) i kod statusu ⇒ bez zapytania, bez IP, bez user agenta, bez ciasteczka |
| Logi błędów | Stos trafia do logu serwera; klient dostaje tylko `internal error (ref <rid>)` ⇒ bez stosu, bez wewnętrznych ścieżek ⇒ a **zapytanie nie jest logowane** |
| Podmioty trzecie | Brak skryptów zewnętrznych na stronach z danymi; `Referer` skryptu reklamowego to `no-referrer` ⇒ nie wysyłamy nawet ścieżki |

## 7. Nagłówki odpowiedzi (czego najpierw potrzebowałby CSP)

**Serwis nie ma dziś CSP / `nosniff` / `X-Frame-Options`** — nie z zapomnienia, lecz dlatego, że CSP **nie jest jeszcze możliwe**:

1. Edytor wykresów ma **5 wywołań `new Function`** (uruchamiają **własne statyczne źródła funkcji biblioteki** dostarczane przez serwer — nie dane użytkownika).
   ⇒ **W chwili, gdy parametr URL może dotrzeć do tej wyspy danych, mamy RCE po stronie klienta** ⇒ najpierw trzeba je zastąpić zwykłym importem.
2. **Dwa wbudowane bloki `<script>`** (stała funkcja IIFE i źródło jednej wkompilowanej funkcji) ⇒ przenieść do pliku albo użyć nonce/hasha.
3. Skrypty zewnętrzne (Scalar z CDN, skrypt statystyk) wymagają **SRI**.

⇒ Dobra wiadomość: **nigdzie nie ma obsługi zdarzeń w atrybutach HTML** ⇒ `script-src` nie potrzebuje dla nich `unsafe-inline`.

⇒ Kolejność: ① usunąć wywołania `new Function` ② wynieść wbudowane skrypty do plików ③ potem CSP ④ potem `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Sześć pytań przed dodaniem nowego wyjścia

To ta część strony, która ma służyć do codziennego użytku.

1. **Czy ta wartość pochodzi od użytkownika?** ⇒ czy jest escapowana, zanim trafi do HTML-a? czy schemat jest sprawdzany, zanim trafi do `href`/`src`?
2. **Czy URL tej strony niesie dane?** ⇒ jeśli tak, **żadnych skryptów zewnętrznych** (reklamy też).
3. **Czy ten adres pochodzi od użytkownika?** ⇒ czy pobieramy go dla niego? ⇒ czy sprawdzono protokół / zakres adresów / każdy przeskok?
4. **Czy ta wartość ma limit?** ⇒ długość, liczba, głębokość, limit czasu.
5. **Czy ta odpowiedź będzie w cache?** ⇒ czy klucz cache uwzględnia różnicę? ⇒ jeśli niesie dane, nie może trafić do publicznego cache.
6. **Czy trafi do logu lub do analityki?** ⇒ jeśli niesie zapytanie, to zapisujemy treść użytkownika w cudzym systemie ⇒ nie rób tego.

⇒ W razie wątpliwości otwórz listę kontrolną w [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ Znalazłeś dziurę? Opisz ją w zgłoszeniu (z **powtórzeniem** i **pomiarem**) ⇒ napraw ją we **wspólnej warstwie**
(raz w bibliotece, a skorzystają i serwis, i CLI).

---

Zobacz też: [Czytelne adresy URL](10-readable-urls/en.md) · [Szablony wykresów i zastępowanie parametrów](09-chart-templates/en.md) · [Uruchom u siebie](05-self-hosting/en.md)
