---
x-title: Terminál — relace příkazové řádky, nakreslená jako okno macOS
x-desc: 'Terminál x-cmd/draw (`/draw/tty`): jeden příkaz a jeho výstup, nakreslené jako okno ve stylu Apple (semafory a titulní lišta), s ANSI sekvencemi vrácenými do barev. Parametry: `cmd=` (vestavěný mini shell ho opravdu spustí), `out=` (surový výstup s ANSI), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: terminál
x-keywords: snímek terminálu, tty, ANSI, draw, svg, obrázek do README, příkazová řádka, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'terminál v draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 03-terminal'
---

# Terminál — relace příkazové řádky, nakreslená jako okno macOS

Stará potíž s vkládáním „snímku terminálu“ do README: bitmapy zastarají, při
každé změně motivu se fotí znovu a nic nejde upravit.
`/draw/tty` **kreslí relaci příkazové řádky jako SVG**: zaoblené okno s
červeným, žlutým a zeleným světlem a titulní lištou, pod tím jeden řádek
příkazu (s výzvou `$` a kurzorem), pak výstup — a **ANSI sekvence ve výstupu
se vrátí do barev** (tučné, ztlumené, 256 barev i true color se poznají).

Dejte `out=` a použije se váš výstup doslova; vynecháte-li ho, **vestavěný
mini shell příkaz opravdu spustí**: `help` pro nápovědu, `echo` pro ozvěnu,
`clear` pro smazání (ve statickém obrázku je to jeden řádek komentáře) a
`draw <kind> --labels A,B --values 1,2` pro data jako znakovou grafiku Unicode.
Neznámé příkazy dostanou staré pravidlo: `command not found: xxx` — a i to je
použitelný obrázek.

## Parametry

| parametr | význam | výchozí |
|---|---|---|
| `cmd=` | příkazový řádek (řádek v okně) | — |
| `out=` | výstup (může nést ANSI sekvence); je-li zadán, mini shell se přeskočí | mini shell spustí `cmd=` |
| `cols=` | šířka okna ve sloupcích znaků (20–200) | 72 |
| `rows=` | výška okna v řádcích (1–200; přebytek se ořízne) | 24 |
| `title=` | text titulní lišty | samotný příkaz |
| `theme=` | `dark` / `light` | dark |

## Příklady

### Graf uvnitř shellu

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminál · graf ve shellu](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

Mini shell zná šest druhů grafů — `bar hbar pie line area gauge` — takže se
tentýž obrázek změní, když se změní `--labels`/`--values`.

### Mini shell, jak popisuje sám sebe

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Terminál · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### Vlastní výstup, ANSI a titulní lišta

S `out=` předáte surový výstup (zakódujte ho do URL: nový řádek `%0A`, ESC
`%1B`) a ANSI sekvence se vrátí jako barvy — správná cesta, jak vložit
protokoly CI a běhy testů:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Terminál · výstup CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` mění titulní lištu (není-li zadán, použije se příkaz); `rows=12`
scvrkne okno na dvanáct řádků.

## Meze

- **Mini shell umí jen pár věcí**: `help` / `echo` / `clear` / `draw …`. Pro
  skutečný výstup předejte skutečný tisk příkazu přes `out=`.
- **`rows=` ořezává.** Přebytek se odřízne zdola — pro úplný snímek zvedněte
  `rows=` nebo výstup zkraťte.
- **Východoasijské široké znaky se počítají jako dva sloupce** a řádky se
  pokud možno zalamují na mezeře (jinak natvrdo) — výstup v CJK zůstane
  zarovnaný.
- **`out=` musí být zakódované.** Samotné `%` je `%25`, nový řádek `%0A`, ESC
  `%1B`; surové řídicí znaky v URL nepřežijí.

## Čím se liší od ostatních druhů

Každý jiný druh kreslí **data**; terminál kreslí **relaci** — ne statistický
graf, ale důkaz příkazu. Společník je interaktivní stránka
[/draw/explore/tty](https://x-cmd.com/draw/explore/tty): okno vlevo, upravitelný
příkaz a výstup vpravo a URL obrázku ke zkopírování, až to sedí.

Víc v galerii: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
