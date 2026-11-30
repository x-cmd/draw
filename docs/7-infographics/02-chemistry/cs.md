---
x-title: Chemie — jeden řetězec SMILES, jedna molekula
x-desc: 'Chemie x-cmd/draw (`/draw/chem`): ze SMILES strukturní vzorec, skládá smilesdrawer (je součástí služby — bez vnějšího API). Parametry: `smiles=` (povinné, alias `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Zkuste CCO na ethanol, aspirin a paracetamol.'
x-sidebar: chemie
x-keywords: chemická struktura, diagram molekuly, SMILES, chemie, draw, svg, aspirin, ethanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'chemie v draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 02-chemistry'
---

# Chemie — jeden řetězec SMILES, jedna molekula

Dejte mu řetězec SMILES a molekula se vrátí: `/draw/chem?smiles=CCO` je ethanol. Skládání dělá smilesdrawer (MIT) a obrázek kreslí služba — žádné vnější chemické API, a knihovna skládání o ~200 KB se načítá líně: platí ji jen tato adresa.

Se stránkou jdou dvě palety: tmavá (výchozí) podloží tmavou kartu, světlá nechá stránku bílou. Atomy nesou barvy prvků (kyslík červeně, dusík modře, síra žlutě, …) a na stránce k prohlížení lze klepnout na atom a vidět jeho název.

## Parametry

| parametr | význam | výchozí |
|---|---|---|
| `smiles=` | řetězec SMILES (povinný; alias `s=`) | — |
| `w=` / `h=` | velikost plátna (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` je totéž co `theme=light`.

## Příklady

### Ethanol

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Ethanol](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspirin

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspirin](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Paracetamol

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Paracetamol](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Další molekuly (odkazy do galerie)

[Benzen](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Kyselina octová](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Kofein](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofen](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nikotin](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamin](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glukóza](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Sacharóza](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penicilin](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Cholesterol](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Meze

- **SMILES se musí rozložit.** Špatný řetězec vrátí 400 s vlastní chybou smilesdrawer; znaky jako mezera, `#` a `%` nezapomeňte zakódovat do URL (`%3DO` je zakódované `=O`).
- **Velké molekuly se tlačí.** Desítky atomů (cholesterol, ATP) houstnou; dejte jim větší plátno (`w=760&h=560`), než je výchozí.
- **`theme` jde se stránkou.** Výchozí dark pro tmavý README; `theme=light` (nebo `scheme=light`) pro bílou stránku dokumentu.

## Čím se liší od ostatních druhů

Tohle není statistický graf, je to **diagram struktury**: data nejsou hodnoty, ale to, jak se atomy spojují. A protože řetězec SMILES je jeden řádek textu, celý obrázek je jedno URL — příbalové letáky, chemické učební materiály i náčrt molekuly v README se jen vloží.

Další je v galerii: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
