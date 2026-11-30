---
x-title: Terminale — una sessione a riga di comando, disegnata come finestra macOS
x-desc: 'Terminale di x-cmd/draw (`/draw/tty`): una riga di comando e la sua uscita, disegnate come una finestra in stile Apple (semafori e barra del titolo), con le sequenze ANSI riportate a colori. Parametri: `cmd=` (un mini shell integrato lo esegue davvero), `out=` (uscita ANSI grezza), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: terminale
x-keywords: cattura del terminale, tty, ANSI, draw, svg, immagine per il README, riga di comando, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'terminale di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 03-terminal'
---

# Terminale — una sessione a riga di comando, disegnata come finestra macOS

Il vecchio problema di incollare una «cattura del terminale» in un README: le
bitmap invecchiano, a ogni cambio di tema si rifotografa, e niente è
modificabile. `/draw/tty` **disegna una sessione a riga di comando come SVG**:
una finestra arrotondata con le luci rossa, gialla e verde e una barra del
titolo, sotto una riga di comando (con il prompt `$` e un cursore), poi
l'uscita — e le **sequenze ANSI nell'uscita tornano colori** (grassetto,
attenuato, 256 colori e colore vero, tutti riconosciuti).

Date `out=` e la vostra uscita è usata alla lettera; omettetelo e un **mini
shell integrato esegue davvero il comando**: `help` per l'uso, `echo` per
l'eco, `clear` per pulire (in un'immagine statica è una riga di commento) e
`draw <kind> --labels A,B --values 1,2` per tracciare i dati come arte Unicode.
I comandi sconosciuti ricevono la vecchia regola: `command not found: xxx` —
ed è un'immagine del tutto lecita.

## Parametri

| parametro | significato | predefinito |
|---|---|---|
| `cmd=` | la riga di comando (la riga nella finestra) | — |
| `out=` | l'uscita (può portare sequenze ANSI); se è data, il mini shell viene saltato | il mini shell esegue `cmd=` |
| `cols=` | larghezza della finestra in colonne di caratteri (20–200) | 72 |
| `rows=` | altezza della finestra in righe (1–200; l'eccesso è tagliato) | 24 |
| `title=` | testo della barra del titolo | il comando stesso |
| `theme=` | `dark` / `light` | dark |

## Esempi

### Un grafico dentro lo shell

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminale · grafico in uno shell](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

Il mini shell conosce sei tipi di grafico — `bar hbar pie line area gauge` —
così la stessa immagine cambia quando cambiano `--labels`/`--values`.

### Il mini shell si descrive da solo

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Terminale · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### La vostra uscita, ANSI e barra del titolo

Con `out=` passate l'uscita grezza (codificatela nell'URL: a capo `%0A`, ESC
`%1B`) e le sequenze ANSI tornano colori — il modo giusto per incollare i
registri di CI e le esecuzioni dei test:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Terminale · uscita di CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` cambia la barra del titolo (se manca, si usa il comando); `rows=12`
restringe la finestra a dodici righe.

## Limiti

- **Il mini shell fa solo poche cose**: `help` / `echo` / `clear` /
  `draw …`. Per un'uscita vera, passate la stampa reale del comando tramite
  `out=`.
- **`rows=` tronca.** L'eccesso è tagliato dal basso — per una cattura
  completa alzate `rows=` oppure accorciate l'uscita.
- **I caratteri larghi dell'Asia orientale contano come due colonne**, e le
  righe vanno a capo su uno spazio quando si può (altrimenti un taglio netto)
  — l'uscita CJK resta allineata.
- **`out=` va codificato.** `%` stesso è `%25`, l'a capo `%0A`, ESC `%1B`; i
  caratteri di controllo grezzi non sopravvivono in un URL.

## In che cosa differisce dagli altri tipi

Ogni altro tipo disegna **dati**; il terminale disegna una **sessione** — non
un grafico statistico, ma la prova di un comando. Il compagno è la pagina
interattiva [/draw/explore/tty](https://x-cmd.com/draw/explore/tty): la
finestra a sinistra, comando e uscita modificabili a destra, e l'URL
dell'immagine da copiare quando è a posto.

Altro nella galleria: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
