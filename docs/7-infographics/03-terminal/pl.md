---
x-title: Terminal — sesja wiersza poleceń, narysowana jako okno macOS
x-desc: 'Terminal x-cmd/draw (`/draw/tty`): jeden wiersz polecenia i jego wyjście, narysowane jako okno w stylu Apple (sygnalizacja i pasek tytułu), z sekwencjami ANSI przywróconymi do kolorów. Parametry: `cmd=` (wbudowany mini shell naprawdę je uruchamia), `out=` (surowy wynik z ANSI), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: terminal
x-keywords: zrzut terminala, tty, ANSI, draw, svg, obraz do README, wiersz poleceń, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'terminal w draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 03-terminal'
---

# Terminal — sesja wiersza poleceń, narysowana jako okno macOS

Stary kłopot z wklejaniem „zrzutu terminala” do README: bitmapy się starzeją,
przy każdej zmianie motywu trzeba robić zdjęcie od nowa i nic nie da się
poprawić. `/draw/tty` **rysuje sesję wiersza poleceń jako SVG**: zaokrąglone
okno z czerwonym, żółtym i zielonym światłem oraz paskiem tytułu, pod spodem
jeden wiersz polecenia (z zachętą `$` i kursorem), potem wynik — a **sekwencje
ANSI w wyniku wracają jako kolory** (pogrubienie, przygaszenie, 256 kolorów i
true color są rozpoznawane).

Podaj `out=`, a twój wynik zostanie użyty dosłownie; pomiń go, a **wbudowany
mini shell naprawdę uruchomi polecenie**: `help` dla opisu, `echo` dla echa,
`clear` dla czyszczenia (na statycznym obrazie to jeden wiersz komentarza) i
`draw <kind> --labels A,B --values 1,2`, żeby narysować dane jako sztukę ze
znaków Unicode. Nieznane polecenia dostają starą regułę:
`command not found: xxx` — i to też jest zdatny obraz.

## Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `cmd=` | wiersz polecenia (wiersz w oknie) | — |
| `out=` | wynik (może nieść sekwencje ANSI); gdy jest podany, mini shell jest pomijany | mini shell uruchamia `cmd=` |
| `cols=` | szerokość okna w kolumnach znaków (20–200) | 72 |
| `rows=` | wysokość okna w wierszach (1–200; nadmiar jest obcinany) | 24 |
| `title=` | tekst paska tytułu | samo polecenie |
| `theme=` | `dark` / `light` | dark |

## Przykłady

### Wykres wewnątrz shella

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminal · wykres w shellu](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

Mini shell zna sześć rodzajów wykresów — `bar hbar pie line area gauge` —
więc ten sam obraz zmienia się, gdy zmieniają się `--labels`/`--values`.

### Mini shell opisuje sam siebie

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Okno terminala · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### Własny wynik, ANSI i pasek tytułu

Przez `out=` podajesz surowy wynik (zakoduj go w URL: nowy wiersz `%0A`, ESC
`%1B`), a sekwencje ANSI wracają jako kolory — właściwa droga, żeby wkleić
dzienniki CI i przebiegi testów:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Terminal · wynik CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` zmienia pasek tytułu (gdy go nie ma, używane jest polecenie);
`rows=12` ścieśnia okno do dwunastu wierszy.

## Granice

- **Mini shell robi tylko kilka rzeczy**: `help` / `echo` / `clear` /
  `draw …`. Dla prawdziwego wyniku podaj rzeczywisty wydruk polecenia przez
  `out=`.
- **`rows=` obcina.** Nadmiar jest ścinany od dołu — dla pełnego zrzutu podnieś
  `rows=` albo skróć wynik.
- **Wschodnioazjatyckie znaki szerokie liczą się jako dwie kolumny**, a wiersze
  łamią się na spacji, gdy się da (inaczej twardo) — wynik CJK zostaje
  wyrównany.
- **`out=` musi być zakodowane.** Samo `%` to `%25`, nowy wiersz `%0A`, ESC
  `%1B`; surowe znaki sterujące nie przeżywają URL.

## Czym różni się od innych rodzajów

Każdy inny rodzaj rysuje **dane**; terminal rysuje **sesję** — nie wykres
statystyczny, tylko ślad polecenia. Towarzyszy mu strona interaktywna
[/draw/explore/tty](https://x-cmd.com/draw/explore/tty): okno po lewej,
edytowalne polecenie i wynik po prawej oraz URL obrazu do skopiowania, gdy
już wygląda jak trzeba.

Więcej w galerii: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
