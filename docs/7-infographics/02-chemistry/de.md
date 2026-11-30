---
x-title: Chemie — eine SMILES-Zeichenkette, ein Molekül
x-desc: 'Chemie von x-cmd/draw (`/draw/chem`): SMILES wird zur Strukturformel, gelegt von smilesdrawer (liegt beim Dienst — kein externes API). Parameter: `smiles=` (erforderlich, Alias `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Probieren Sie CCO für Ethanol, Aspirin und Paracetamol.'
x-sidebar: Chemie
x-keywords: chemische Struktur, Moleküldiagramm, SMILES, Chemie, draw, svg, Aspirin, Ethanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Chemie von draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 02-chemistry'
---

# Chemie — eine SMILES-Zeichenkette, ein Molekül

Eine SMILES-Zeichenkette hinein, das Molekül zurück: `/draw/chem?smiles=CCO` ist Ethanol. Die Anordnung macht smilesdrawer (MIT), das Bild zeichnet der Dienst — kein externes Chemie-API, und die Layoutbibliothek von ~200 KB lädt träge: nur diese Adresse zahlt dafür.

Zwei Paletten gehören zur Seite: dunkel (Vorgabe) legt eine dunkle Karte unter, hell lässt die Seite weiß. Atome tragen Elementfarben (Sauerstoff rot, Stickstoff blau, Schwefel gelb, …) und auf der Erkundungsseite lässt sich ein Atom anklicken, um seinen Namen zu sehen.

## Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `smiles=` | die SMILES-Zeichenkette (erforderlich; Alias `s=`) | — |
| `w=` / `h=` | Größe der Zeichenfläche (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` ist dasselbe wie `theme=light`.

## Beispiele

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

### Weitere Moleküle (Links in die Galerie)

[Benzol](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Essigsäure](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Koffein](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofen](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nikotin](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamin](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glucose](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Saccharose](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penicillin](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Cholesterin](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Grenzen

- **Das SMILES muss sich zerlegen lassen.** Eine schlechte Zeichenkette gibt 400 mit dem eigenen Fehler von smilesdrawer zurück; Zeichen wie Leerzeichen, `#` und `%` gehören URL-kodiert (`%3DO` ist das kodierte `=O`).
- **Große Moleküle drängen sich.** Dutzende Atome (Cholesterin, ATP) werden dicht; geben Sie ihnen eine größere Zeichenfläche (`w=760&h=560`) als die Vorgabe.
- **`theme` folgt der Seite.** Vorgabe dark für ein dunkles README; `theme=light` (oder `scheme=light`) für eine weiße Dokumentseite.

## Worin es sich von den anderen Arten unterscheidet

Das ist kein Statistikdiagramm, es ist ein **Strukturdiagramm**: die Daten sind keine Werte, sondern wie die Atome verbunden sind. Und weil eine SMILES-Zeichenkette eine Textzeile ist, ist das ganze Bild eine URL — Beipackzettel, Chemielehrmaterial, eine Molekülskizze in einer README, alles einfügen und fertig.

Mehr in der Galerie: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
