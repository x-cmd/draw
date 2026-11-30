---
x-title: Sehnendiagramm — ein Ring aus Bögen, Bänder dazwischen
x-desc: 'Sehnendiagramm von x-cmd/draw (`/draw/chord`): ein einziges `links=from,to,value;…` genügt — die Knoten wachsen aus den Verbindungen, jeder besitzt einen Bogen (Länge ∝ Gesamtfluss), und jede Verbindung zieht ein Band zwischen die beiden Bögen. Parameter: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: Sehnendiagramm
x-keywords: Sehnendiagramm, draw, svg, paarweise Beziehungen, Fluss, Anteile
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Sehnendiagramm von draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 03-chord'
---

# Sehnendiagramm — ein Ring aus Bögen, Bänder dazwischen

Ein Sehnendiagramm zeigt **paarweise Flüsse innerhalb einer Gruppe von Einheiten**. Jede Einheit
besitzt einen Bogen des Rings, dessen Länge dem Gesamtfluss der Einheit entspricht
(hinein + hinaus); jede Verbindung schneidet ein Stück aus dem Quellbogen und ein Stück aus dem
Zielbogen und zieht ein Band zwischen beide. Je breiter das Band, desto größer der
Fluss — wer mit wem zu tun hat und wie viel, in einem Blick.

draw zeichnet dieses selbst: die Sehne von ECharts braucht eine eigene Serie (eine
Funktion `renderItem`), und eine URL trägt nur reines JSON, keine Funktionen; das
kreisförmige Sankey-Layout ignoriert SSR ohnehin. Die Sehne ist deshalb eine eigene
Implementierung.

**Typische Fälle**: Musikgenres, die einander beeinflussen, Teams, die sich gegenseitig
begutachten, Module, die einander aufrufen, Fahrgastströme zwischen Städten — jede
Beziehung „alle haben mit allen zu tun“, das symmetrischere Gegenstück eines
Sankey.

## Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `links=` | Verbindungen: `from,to,value;from,to,value;…` (durch Semikolon getrennt, Wert muss > 0 sein) | — |
| `title=` | Titel (oben links gezeichnet) | — |
| `w=` / `h=` | Größe der Zeichenfläche | 560×460 |

**Keine Knotenliste nötig**: jeder Name in `links=` wird von selbst ein Knoten,
geordnet nach dem Gesamtfluss, gefärbt aus einer rotierenden Palette von 8 Farben.

## Beispiele

### Musikgenres beeinflussen einander

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Sehne · Genres](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Das Band Rock → Metal ist die breiteste einzelne Verbindung (34), und der Bogen Classical zeigt
drei eingehende Bänder (Metal 21, Jazz 16, Folk 9) und wenig zurück — wer wen
beeinflusst, steht in den Bändern.

### Mit Titel, in einer anderen Größe

Dieselben Daten plus `title=`, auf einer Zeichenfläche von 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Sehne · Genres mit Titel](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Grenzen

- **Werte müssen > 0 sein.** Einträge mit null, einem negativen oder einem nicht numerischen Wert werden still übersprungen — kein Fehler, sie werden nur nicht gezeichnet.
- **Bleiben Sie bei etwa 20 Knoten.** Die Namen kommen aus `links=`; über 20 werden die Bögen dünn und die Namen drängen sich. Dichtere Beziehungen gehören in ein Sankey (`type=sankey`) — die Struktur von links nach rechts skaliert besser.
- **Schwächere Richtung als ein Sankey.** Bänder lesen sich in beide Richtungen; für „Umwandlung von A nach B“ ist der Fluss des Sankey von links nach rechts klarer. Die Sehne handelt von „zwischen A und B“.
- **Keine Kommas in Namen** — das Komma trennt die Felder; ein Name mit Komma wird zerschnitten.

## Wie es sich von den anderen Arten unterscheidet

- **`type=sankey`**: gerichtet, von links nach rechts, mit Stufen dazwischen — Trichter, Umwandlungen, Energieströme, alles mit klarem Ober- und Unterlauf. Die Sehne ist rund und symmetrisch; sie spricht in paarweisen Beziehungen.
- **`type=pie`**: ein Kreis sagt, wie sich ein Ganzes aufteilt; eine Sehne sagt, wie die Mitglieder einer Gruppe miteinander handeln.

Mehr in der Galerie: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
