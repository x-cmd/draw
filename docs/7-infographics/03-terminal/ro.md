---
x-title: Terminal — o sesiune de linie de comandă, desenată ca fereastră macOS
x-desc: 'Terminalul x-cmd/draw (`/draw/tty`): o linie de comandă și ieșirea ei, desenate ca o fereastră în stil Apple (semafoare și bară de titlu), cu secvențele ANSI readuse la culori. Parametri: `cmd=` (un mini shell încorporat chiar o execută), `out=` (ieșire ANSI brută), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: terminal
x-keywords: captură de terminal, tty, ANSI, draw, svg, imagine pentru README, linie de comandă, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'terminalul din draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 03-terminal'
---

# Terminal — o sesiune de linie de comandă, desenată ca fereastră macOS

Vechea problemă a lipirii unei «capturi de terminal» într-un README: hărțile
de biți îmbătrânesc, la fiecare schimbare de temă se fotografiază din nou și
nimic nu se poate edita. `/draw/tty` **desenează o sesiune de linie de comandă
ca SVG**: o fereastră rotunjită cu luminile roșie, galbenă și verde și o bară
de titlu, dedesubt o linie de comandă (cu promptul `$` și un cursor), apoi
ieșirea — iar **secvențele ANSI din ieșire revin culori** (aldin, estompat,
256 de culori și culoare adevărată, toate recunoscute).

Dați `out=` și ieșirea dumneavoastră este folosită întocmai; omiteți-l și un
**mini shell încorporat execută chiar comanda**: `help` pentru utilizare,
`echo` pentru ecou, `clear` pentru ștergere (într-o imagine statică asta este
un rând de comentariu) și `draw <kind> --labels A,B --values 1,2` ca să
deseneze datele ca artă din caractere Unicode. Comenzile necunoscute primesc
regula veche: `command not found: xxx` — și aceea este o imagine perfect
folosibilă.

## Parametri

| parametru | înțeles | implicit |
|---|---|---|
| `cmd=` | linia de comandă (linia din fereastră) | — |
| `out=` | ieșirea (poate purta secvențe ANSI); dacă este dată, mini shell-ul este sărit | mini shell-ul execută `cmd=` |
| `cols=` | lățimea ferestrei în coloane de caractere (20–200) | 72 |
| `rows=` | înălțimea ferestrei în rânduri (1–200; surplusul este tăiat) | 24 |
| `title=` | textul barei de titlu | comanda însăși |
| `theme=` | `dark` / `light` | dark |

## Exemple

### Un grafic în interiorul shell-ului

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminal · grafic într-un shell](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

Mini shell-ul cunoaște șase feluri de grafice — `bar hbar pie line area gauge`
— așa că aceeași imagine se schimbă când se schimbă `--labels`/`--values`.

### Mini shell-ul se descrie singur

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Fereastră de terminal · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### Propria ieșire, ANSI și bara de titlu

Cu `out=` treceți ieșirea brută (codificați-o în URL: rând nou `%0A`, ESC
`%1B`), iar secvențele ANSI revin ca culori — calea corectă de a lipi jurnale
CI și rulări de teste:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Terminal · ieșire CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` schimbă bara de titlu (dacă lipsește, se folosește comanda);
`rows=12` strânge fereastra la douăsprezece rânduri.

## Limite

- **Mini shell-ul face doar câteva lucruri**: `help` / `echo` / `clear` /
  `draw …`. Pentru o ieșire reală, treceți tipărirea adevărată a comenzii prin
  `out=`.
- **`rows=` trunchiază.** Surplusul este tăiat de jos — pentru o captură
  completă măriți `rows=` sau scurtați ieșirea.
- **Caracterele late din Asia de Est contează ca două coloane**, iar rândurile
  se rup la un spațiu când se poate (altfel, tăiere dură) — ieșirea CJK rămâne
  aliniată.
- **`out=` trebuie codificat.** `%` însuși este `%25`, rândul nou `%0A`, ESC
  `%1B`; caracterele de control brute nu supraviețuiesc într-un URL.

## Prin ce se deosebește de celelalte feluri

Orice alt fel desenează **date**; terminalul desenează o **sesiune** — nu un
grafic statistic, ci dovada unei comenzi. Perechea lui este pagina interactivă
[/draw/explore/tty](https://x-cmd.com/draw/explore/tty): fereastra în stânga,
comanda și ieșirea editabile în dreapta, și URL-ul imaginii de copiat când
arată bine.

Mai mult în galerie: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
