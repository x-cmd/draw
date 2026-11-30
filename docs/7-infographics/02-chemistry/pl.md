---
x-title: Chemia — jeden łańcuch SMILES, jedna cząsteczka
x-desc: 'Chemia x-cmd/draw (`/draw/chem`): ze SMILES wzór strukturalny, układa smilesdrawer (jedzie z usługą — bez zewnętrznego API). Parametry: `smiles=` (wymagane, alias `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Spróbuj CCO dla etanolu, aspiryny i paracetamolu.'
x-sidebar: chemia
x-keywords: struktura chemiczna, diagram cząsteczki, SMILES, chemia, draw, svg, aspiryna, etanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'chemia draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 02-chemistry'
---

# Chemia — jeden łańcuch SMILES, jedna cząsteczka

Dajesz łańcuch SMILES, wraca cząsteczka: `/draw/chem?smiles=CCO` to etanol. Układ robi smilesdrawer (MIT), a obraz rysuje usługa — bez zewnętrznego API chemicznego, a biblioteka układu o ~200 KB ładuje się leniwie: płaci za nią tylko ten adres.

Ze stroną idą dwie palety: ciemna (domyślna) podkłada ciemną kartę, jasna zostawia stronę białą. Atomy niosą barwy pierwiastków (tlen na czerwono, azot na niebiesko, siarka na żółto, …), a na stronie przeglądania można kliknąć atom i zobaczyć jego nazwę.

## Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `smiles=` | łańcuch SMILES (wymagany; alias `s=`) | — |
| `w=` / `h=` | rozmiar płótna (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` znaczy to samo co `theme=light`.

## Przykłady

### Etanol

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Etanol](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspiryna

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspiryna](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Paracetamol

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Paracetamol](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Więcej cząsteczek (łącza do galerii)

[Benzen](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Kwas octowy](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Kofeina](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofen](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nikotyna](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamina](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glukoza](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Sacharoza](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penicylina](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Cholesterol](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Granice

- **SMILES musi się rozłożyć.** Zły łańcuch zwraca 400 z własnym błędem smilesdrawer; znaki takie jak spacja, `#` i `%` trzeba zakodować w URL (`%3DO` to zakodowane `=O`).
- **Duże cząsteczki się tłoczą.** Dziesiątki atomów (cholesterol, ATP) gęstnieją; daj im większe płótno (`w=760&h=560`) niż domyślne.
- **`theme` idzie za stroną.** Domyślne dark do ciemnego README; `theme=light` (albo `scheme=light`) do białej strony dokumentu.

## Czym różni się od innych rodzajów

To nie jest wykres statystyczny, to **diagram struktury**: dane to nie wartości, lecz sposób połączenia atomów. A skoro łańcuch SMILES to jeden wiersz tekstu, cały obraz to jeden URL — ulotki leków, materiały do chemii, szkic cząsteczki w README, wszystko się wkleja.

Więcej w galerii: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
