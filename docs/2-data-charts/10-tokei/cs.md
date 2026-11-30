---
x-title: Složení kódu — čísla z tokei jako graf
x-desc: 'Graf složení kódu x-cmd/draw (`/draw/tokei`). Bere JSON z `tokei --output json` a kreslí jeden skládaný sloupec na jazyk: kód, komentáře, prázdné řádky. Parametry: `d=` json z tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: složení kódu
x-keywords: složení kódu, tokei, draw, svg, statistika repozitáře, statistika jazyků
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'graf složení kódu v draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 10-tokei'
---

# Složení kódu — čísla z tokei jako graf

`/draw/tokei` vezme JSON, který vypíše `tokei --output json`, a nakreslí ho:
jeden sloupec na jazyk, rozdělený na **kód**, **komentáře** a **prázdné řádky**.

## Příklady (URL dá přesně to, co vidíte; kliknutím otevřete prohlížeč)

### Jazyky jednoho repozitáře

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Složení kódu](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Stejný obrázek přes obyčejný sloupcový endpoint — `stack=1` a tři řady:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Složení kódu · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Čtyři způsoby rozložení

`?layout=` vybírá tvar. Výchozí je skládaný sloupec; další tři
rozloží data stejně jako [motýlkový graf](../11-butterfly/en.md).

| `layout=` | co z toho vznikne |
|---|---|
| `bar` (výchozí) | jeden skládaný sloupec na jazyk — kód, komentáře, prázdné řádky — a když vstup má počty souborů, **čára souborů na vlastní pravé ose** (soubory a řádky nejsou stejná míra; jedna osa by lhala) |
| `butterfly` | kód vlevo, komentáře + prázdné řádky vpravo (jedna stupnice, takže délky jdou porovnat), soubory jako čára přes levou stranu |
| `files` | počty souborů vlevo, tři počty řádků vpravo — dvě stupnice, protože jednotky se liší |
| `tb` | tatáž data postavená: sloupce rostou nahoru a dolů místo doleva a doprava |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Dva způsoby, jak předat čísla

**Krátký — `langs=`, a ten, který doporučujeme:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Každá položka je `jazyk:kód:komentáře:prázdné řádky[:soubory]`, oddělené čárkou;
poslední tři lze vynechat. Je zhruba osmkrát kratší než JSON
a člověk — nebo agent — ji přečte bez odescapování. Volitelné čtvrté číslo je
**počet souborů**, který kreslí čára souborů i rozložení `files`.

**Strojový — `d=`, JSON, který vypíše `tokei --output json`:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Z obou vznikne stejný obrázek. JSON bere vlastní výstup tokei doslova,
včetně detailu po souborech: počet položek `reports` je počet souborů,
takže plný běh tokei dá čáru souborů zdarma. Tvar s vlastnostmi patří do README.

## 3. Parametry

| parametr | význam | výchozí |
|---|---|---|
| `langs=` | krátký tvar: `Lang:code:comments:blanks[:files]`, oddělené čárkou | — |
| `layout=` | `bar` (výchozí), `butterfly`, `files` nebo `tb` | `bar` |
| `d=` | JSON (vlastní výstup tokei, nebo ořezaná podmnožina) | — |
| `title=` | titulek grafu | — |
| `unit=` | jednotka u hodnot | — |
| `w=` / `h=` | velikost plátna | 760 × 440 |
| `t=` | vzhled (rodiny sloupců) | — |
| `scheme=` | `dark` / `light` | automaticky |

## 4. Vstup

`tokei --output json` vypíše jeden objekt na jazyk:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

Celý výstup funguje — `reports` a `children` po souborech se přečtou a
zahodí, použijí se jen tři součty na jazyk. Ořezaný objekt jen s těmi
třemi čísly na jazyk funguje taky, a ten chcete, když má URL zůstat krátké.

Endpoint za vás udělá dvě věci:

- řádek `Total`, který tokei přidá, se **nekreslí** jako sloupec;
- jazyky se řadí podle součtu, **největší první**.

## 5. POST přímo z tokei

Tělo POST je ten JSON, takže celá věc je jedna roura:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Jen to, co změnil PR

U pull requestu spusťte tokei nad soubory, kterých se diff dotkne:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

a to pošlete. Graf pak ukáže přírůstek, ne celý repozitář —
číslo, které recenzent opravdu chce. Stejný trik dá releasu graf
„co se změnilo od posledního tagu“.

## 7. Nástrahy

- **Vstup musí mít tvar tokei** — objekt `jazyk → {code, comments, blanks}`. Cokoli jiného je 400 a v hlášce je očekávaný tvar.
- **Jazyky, ve kterých nic není, vypadnou** — jazyk s nulovým kódem, nulovými komentáři a nulovými prázdnými řádky sloupec nedostane.
- **Počítají se řádky, ne bajty** — `code` v tokei je počet řádků kódu; graf o velikosti souboru nic neříká.
- **`t=` vybírá barvy, ne tvar** — graf je vždy skládaný sloupec; jiný tvar chce obyčejný endpoint `type=bar`.
