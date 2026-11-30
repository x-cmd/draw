---
x-title: Diagram tětiv — kruh oblouků a pásy mezi nimi
x-desc: 'Diagram tětiv x-cmd/draw (`/draw/chord`): stačí jedno `links=from,to,value;…` — uzly vyrostou ze spojů, každý má oblouk (délka ∝ celkový tok) a každý spoj natáhne pás mezi dva oblouky. Parametry: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: diagram tětiv
x-keywords: diagram tětiv, draw, svg, párové vztahy, tok, podíly
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram tětiv draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 03-chord'
---

# Diagram tětiv — kruh oblouků a pásy mezi nimi

Diagram tětiv ukazuje **párové toky uvnitř skupiny entit**. Každá entita
má oblouk kruhu, jehož délka je úměrná celkovému toku entity
(dovnitř + ven); každý spoj uřízne díl ze zdrojového oblouku a díl z
cílového a natáhne mezi nimi pás. Čím širší pás, tím větší tok —
kdo s kým jedná a jak moc, jedním pohledem.

draw ho kreslí sám: tětiva v ECharts potřebuje vlastní řadu
(funkci `renderItem`) a URL unese jen čisté JSON, žádné funkce;
kruhové rozložení sankey SSR stejně ignoruje. Tětiva je proto samostatná
implementace.

**Typické případy**: hudební žánry, které se ovlivňují, týmy, které si
navzájem revidují práci, moduly, které se volají, toky cestujících mezi
městy — jakýkoli vztah „každý jedná s každým“, symetričtější protějšek
sankey.

## Parametry

| parametr | význam | výchozí |
|---|---|---|
| `links=` | spoje: `from,to,value;from,to,value;…` (oddělené středníkem, hodnota musí být > 0) | — |
| `title=` | titulek (vlevo nahoře) | — |
| `w=` / `h=` | velikost plátna | 560×460 |

**Seznam uzlů není potřeba**: každé jméno v `links=` se samo stane uzlem,
seřazeným podle celkového toku a obarveným z otáčející se palety 8 barev.

## Příklady

### Hudební žánry se navzájem ovlivňují

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Tětiva · žánry](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Pás Rock → Metal je nejširší jediný spoj (34) a oblouk Classical ukazuje
tři příchozí pásy (Metal 21, Jazz 16, Folk 9) a málo zpátky — kdo koho
ovlivňuje, je vidět na pásech.

### S titulkem a v jiné velikosti

Tatáž data plus `title=`, na plátně 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Tětiva · žánry s titulkem](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Meze

- **Hodnoty musí být > 0.** Položky s nulou, zápornou nebo nečíselnou hodnotou se tiše přeskočí — žádná chyba, jen se nekreslí.
- **Držte se asi 20 uzlů.** Jména se sbírají z `links=`; nad 20 se oblouky ztenčí a jména se tlačí. Hustší vztahy chce sankey (`type=sankey`) — struktura zleva doprava se škáluje lépe.
- **Slabší směr než sankey.** Pásy se čtou obousměrně; pro „převod z A do B“ je tok sankey zleva doprava jasnější. Tětiva je o „mezi A a B“.
- **Ve jménech žádné čárky** — čárka je oddělovač polí; jméno s čárkou se rozřízne.

## Jak se liší od ostatních druhů

- **`type=sankey`**: orientovaný, zleva doprava, se stupni mezi tím — trychtýře, převody, toky energie, cokoli s jasným proti proudu a po proudu. Tětiva je kulatá a symetrická; mluví párovými vztahy.
- **`type=pie`**: koláč říká, jak se jeden celek dělí; tětiva říká, jak členové skupiny obchodují mezi sebou.

Víc v galerii: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
