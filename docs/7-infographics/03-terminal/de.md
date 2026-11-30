---
x-title: Terminal — eine Befehlszeilensitzung, gezeichnet als macOS-Fenster
x-desc: 'Terminal von x-cmd/draw (`/draw/tty`): eine Befehlszeile plus Ausgabe, gezeichnet als Fenster im Apple-Stil (Ampeln und Titelleiste), mit ANSI-Sequenzen zurück in Farben. Parameter: `cmd=` (eine eingebaute Mini-Shell führt es wirklich aus), `out=` (rohe ANSI-Ausgabe), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: Terminal
x-keywords: Terminalbild, tty, ANSI, draw, svg, README-Bild, Befehlszeile, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Terminal von draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 03-terminal'
---

# Terminal — eine Befehlszeilensitzung, gezeichnet als macOS-Fenster

Das alte Problem, einen „Terminal-Screenshot“ in ein README zu kleben: Bitmaps
veralten, bei jedem Themenwechsel wird neu fotografiert, und nichts ist
editierbar. `/draw/tty` **zeichnet eine Befehlszeilensitzung als SVG**: ein
abgerundetes Fenster mit den rot-gelb-grünen Lichtern und einer Titelleiste,
darunter eine Befehlszeile (mit der Eingabeaufforderung `$` und einem Cursor),
dann die Ausgabe — und die **ANSI-Sequenzen in der Ausgabe werden wieder zu
Farben** (fett, gedimmt, 256 Farben und True Color werden erkannt).

Geben Sie `out=` an, wird Ihre Ausgabe wörtlich verwendet; lassen Sie es weg,
**führt eine eingebaute Mini-Shell den Befehl wirklich aus**: `help` für die
Hilfe, `echo` für das Echo, `clear` für das Leeren (im statischen Bild ist das
eine Zeile Kommentar) und `draw <kind> --labels A,B --values 1,2`, um Daten als
Unicode-Zeichenkunst zu zeichnen. Unbekannte Befehle bekommen die alte Regel:
`command not found: xxx` — auch das ist ein brauchbares Bild.

## Parameter

| Parameter | Bedeutung | Voreinstellung |
|---|---|---|
| `cmd=` | die Befehlszeile (die Zeile im Fenster) | — |
| `out=` | die Ausgabe (darf ANSI-Sequenzen tragen); gegeben, wird die Mini-Shell übersprungen | die Mini-Shell führt `cmd=` aus |
| `cols=` | Fensterbreite in Zeichenspalten (20–200) | 72 |
| `rows=` | Fensterhöhe in Zeilen (1–200; Überhang wird abgeschnitten) | 24 |
| `title=` | Text der Titelleiste | der Befehl selbst |
| `theme=` | `dark` / `light` | dark |

## Beispiele

### Ein Diagramm in der Shell

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminal · Diagramm in der Shell](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

Die Mini-Shell kennt sechs Diagrammarten — `bar hbar pie line area gauge` —
dasselbe Bild ändert sich also, wenn sich `--labels`/`--values` ändern.

### Die Mini-Shell beschreibt sich selbst

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Terminalfenster · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### Eigene Ausgabe, ANSI und Titelleiste

Mit `out=` geben Sie die rohe Ausgabe mit (URL-kodieren: Zeilenumbruch `%0A`,
ESC `%1B`), und die ANSI-Sequenzen kommen als Farben zurück — der richtige Weg,
CI-Protokolle und Testläufe einzufügen:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Terminal · CI-Ausgabe](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` ändert die Titelleiste (fehlt es, wird der Befehl verwendet);
`rows=12` schrumpft das Fenster auf zwölf Zeilen.

## Grenzen

- **Die Mini-Shell kann nur weniges**: `help` / `echo` / `clear` / `draw …`.
  Für echte Ausgabe geben Sie den tatsächlichen Ausdruck des Befehls über
  `out=` mit.
- **`rows=` schneidet ab.** Überhang wird von unten abgeschnitten — für ein
  vollständiges Bild erhöhen Sie `rows=` oder kürzen die Ausgabe.
- **Ostasiatische Breitzeichen zählen als zwei Spalten**, und Zeilen umbrechen
  nach Möglichkeit an einem Leerzeichen (sonst hart) — CJK-Ausgabe bleibt
  ausgerichtet.
- **`out=` muss kodiert sein.** `%` selbst ist `%25`, Zeilenumbruch `%0A`, ESC
  `%1B`; rohe Steuerzeichen überleben eine URL nicht.

## Wie es sich von den anderen Arten unterscheidet

Jede andere Art zeichnet **Daten**; das Terminal zeichnet eine **Sitzung** —
kein Statistikdiagramm, sondern den Beleg eines Befehls. Dazu gehört die
interaktive Seite [/draw/explore/tty](https://x-cmd.com/draw/explore/tty): das
Fenster links, Befehl und Ausgabe rechts editierbar, und die Bild-URL zum
Kopieren, sobald es stimmt.

Mehr in der Galerie: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
