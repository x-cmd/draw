---
x-title: Chimica — una stringa SMILES, una molecola
x-desc: 'Chimica di x-cmd/draw (`/draw/chem`): da SMILES a formula di struttura, disposta da smilesdrawer (viaggia col servizio — niente API esterna). Parametri: `smiles=` (obbligatorio, alias `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Prova CCO per etanolo, aspirina e paracetamolo.'
x-sidebar: chimica
x-keywords: struttura chimica, diagramma di molecola, SMILES, chimica, draw, svg, aspirina, etanolo
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'chimica di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 02-chemistry'
---

# Chimica — una stringa SMILES, una molecola

Si dà una stringa SMILES e torna la molecola: `/draw/chem?smiles=CCO` è l'etanolo. La disposizione è smilesdrawer (MIT) e l'immagine la disegna il servizio — niente API chimica esterna, e la libreria di disposizione di ~200 KB si carica pigramente: la paga solo questo indirizzo.

Con il sito vanno due tavolozze: scura (predefinita) mette una scheda scura, chiara lascia la pagina bianca. Gli atomi portano i colori degli elementi (ossigeno rosso, azoto blu, zolfo giallo, …) e nella pagina di esplorazione si può fare clic su un atomo per vederne il nome.

## Parametri

| parametro | significato | predefinito |
|---|---|---|
| `smiles=` | la stringa SMILES (obbligatoria; alias `s=`) | — |
| `w=` / `h=` | dimensione della tela (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` equivale a `theme=light`.

## Esempi

### Etanolo

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Etanolo](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspirina

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspirina](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Paracetamolo

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Paracetamolo](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Altre molecole (collegamenti alla galleria)

[Benzene](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Acido acetico](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Caffeina](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofene](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nicotina](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamina](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glucosio](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Saccarosio](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penicillina](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Colesterolo](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Limiti

- **Lo SMILES deve analizzarsi.** Una stringa cattiva restituisce 400 con l'errore proprio di smilesdrawer; vanno codificati per l'URL caratteri come lo spazio, `#` e `%` (`%3DO` è il `=O` codificato).
- **Le molecole grandi si affollano.** Decine di atomi (colesterolo, ATP) diventano dense; date loro una tela più grande (`w=760&h=560`) del predefinito.
- **`theme` segue la pagina.** Il predefinito dark va a un README scuro; `theme=light` (o `scheme=light`) per una pagina di documento bianca.

## In che cosa differisce dagli altri tipi

Non è un grafico statistico, è un **diagramma di struttura**: i dati non sono valori, ma come si legano gli atomi. E poiché una stringa SMILES è una riga di testo, tutta l'immagine è un URL — foglietti illustrativi, materiale didattico di chimica, uno schizzo di molecola in un README, tutto si incolla.

Altro nella galleria: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
