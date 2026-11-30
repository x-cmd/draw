---
x-title: Chimie — un șir SMILES, o moleculă
x-desc: 'Chimie x-cmd/draw (`/draw/chem`): din SMILES o formulă structurală, așezată de smilesdrawer (vine cu serviciul — fără API extern). Parametri: `smiles=` (obligatoriu, alias `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Încercați CCO pentru etanol, aspirină și paracetamol.'
x-sidebar: chimie
x-keywords: structură chimică, diagramă de moleculă, SMILES, chimie, draw, svg, aspirină, etanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'chimie draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 02-chemistry'
---

# Chimie — un șir SMILES, o moleculă

Îi dai un șir SMILES și molecula se întoarce: `/draw/chem?smiles=CCO` este etanol. Așezarea o face smilesdrawer (MIT), iar desenul îl face serviciul — fără API chimic extern, iar biblioteca de așezare de ~200 KB se încarcă leneș: o plătește doar această adresă.

Cu situl merg două palete: închisă (implicită) pune un card închis, deschisă lasă pagina albă. Atomii poartă culorile elementelor (oxigen roșu, azot albastru, sulf galben, …), iar pe pagina de explorare se poate apăsa un atom ca să i se vadă numele.

## Parametri

| parametru | sens | implicit |
|---|---|---|
| `smiles=` | șirul SMILES (obligatoriu; alias `s=`) | — |
| `w=` / `h=` | mărimea pânzei (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` este totuna cu `theme=light`.

## Exemple

### Etanol

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Etanol](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspirină

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspirină](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Paracetamol

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Paracetamol](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Alte molecule (legături către galerie)

[Benzen](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Acid acetic](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Cofeină](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofen](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nicotină](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamină](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glucoză](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Zaharoză](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penicilină](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Colesterol](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Limite

- **SMILES trebuie să se analizeze.** Un șir rău întoarce 400 cu eroarea proprie a smilesdrawer; codificați pentru URL caractere ca spațiul, `#` și `%` (`%3DO` este `=O` codificat).
- **Moleculele mari se înghesuie.** Zeci de atomi (colesterol, ATP) se îndesesc; dați-le o pânză mai mare (`w=760&h=560`) decât cea implicită.
- **`theme` urmează pagina.** Implicit dark pentru un README închis; `theme=light` (sau `scheme=light`) pentru o pagină de document albă.

## Prin ce diferă de celelalte feluri

Nu este un grafic statistic, este o **diagramă de structură**: datele nu sunt valori, ci felul în care se leagă atomii. Și fiindcă un șir SMILES este un rând de text, toată imaginea este un URL — prospecte, materiale de chimie, o schiță de moleculă într-un README, totul se lipește.

Mai mult în galerie: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
