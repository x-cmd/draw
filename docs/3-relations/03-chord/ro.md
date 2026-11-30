---
x-title: Diagramă de corzi — un inel de arce, benzi între ele
x-desc: 'Diagramă de corzi din x-cmd/draw (`/draw/chord`): un singur `links=from,to,value;…` ajunge — nodurile cresc din legături, fiecare deține un arc (lungime ∝ flux total), iar fiecare legătură trage o bandă între cele două arce. Parametri: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: diagramă de corzi
x-keywords: diagramă de corzi, draw, svg, relații pe perechi, flux, proporții
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramă de corzi din draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 03-chord'
---

# Diagramă de corzi — un inel de arce, benzi între ele

O diagramă de corzi arată **fluxurile pe perechi în interiorul unui grup de entități**. Fiecare entitate
deține un arc al inelului, de lungime proporțională cu fluxul total al entității
(intrare + ieșire); fiecare legătură taie o felie din arcul sursă și o felie din
arcul țintă, și trage o bandă între ele. Cu cât banda e mai lată, cu atât fluxul
e mai mare — cine are de-a face cu cine, și cât, dintr-o privire.

draw o desenează singur: coarda din ECharts cere o serie proprie (o
funcție `renderItem`), iar un URL poate duce doar JSON curat, fără funcții; așezarea
circulară a sankey-ului este oricum ignorată de SSR. Coarda este, așadar, o
implementare de sine stătătoare.

**Cazuri tipice**: genuri muzicale care se influențează, echipe care își revizuiesc
lucrul, module care se apelează, fluxuri de călători între orașe — orice
relație de tipul «toți au de-a face cu toți», perechea mai simetrică a unui
sankey.

## Parametri

| parametru | sens | implicit |
|---|---|---|
| `links=` | legături: `from,to,value;from,to,value;…` (separate prin punct și virgulă, valoarea trebuie să fie > 0) | — |
| `title=` | titlu (desenat sus în stânga) | — |
| `w=` / `h=` | mărimea pânzei | 560×460 |

**Nu e nevoie de o listă de noduri**: fiecare nume din `links=` devine un nod
de la sine, ordonat după fluxul total și colorat dintr-o paletă rotitoare de 8 culori.

## Exemple

### Genuri muzicale care se influențează

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Corzi · genuri](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

Banda Rock → Metal este legătura singură cea mai lată (34), iar arcul Classical arată
trei benzi de intrare (Metal 21, Jazz 16, Folk 9) și puțin înapoi — cine
pe cine influențează se vede în benzi.

### Cu titlu, la altă mărime

Aceleași date, plus `title=`, pe o pânză de 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Corzi · genuri cu titlu](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Limite

- **Valorile trebuie să fie > 0.** Intrările cu zero, un negativ sau o valoare nenumerică sunt sărite în tăcere — fără eroare, pur și simplu nu se desenează.
- **Rămâneți la vreo 20 de noduri.** Numele se adună din `links=`; peste 20, arcele se subțiază și numele se înghesuie. Pentru relații mai dese, folosiți un sankey (`type=sankey`) — structura de la stânga la dreapta se scalează mai bine.
- **Direcție mai slabă decât un sankey.** Benzile se citesc în ambele sensuri; pentru «conversie de la A la B», fluxul de la stânga la dreapta al sankey-ului este mai clar. Coarda vorbește despre «între A și B».
- **Fără virgule în nume** — virgula desparte câmpurile; un nume cu virgulă este tăiat.

## Prin ce diferă de celelalte feluri

- **`type=sankey`**: orientat, de la stânga la dreapta, cu etape la mijloc — pâlnii, conversii, fluxuri de energie, orice are un amonte și un aval clare. Coarda este rotundă și simetrică; vorbește în relații pe perechi.
- **`type=pie`**: o plăcintă spune cum se împarte un întreg; o coardă spune cum membrii unui grup schimbă între ei.

Mai mult în galerie: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
