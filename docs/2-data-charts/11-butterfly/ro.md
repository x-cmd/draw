---
x-title: 'Diagramă fluture — două serii, spate în spate'
x-desc: 'Diagramă fluture din x-cmd/draw (`/draw?type=butterfly`). Două serii de bare se oglindesc în jurul unei axe centrale comune; fiecare parte poate fi stivuită, iar oricare poate purta o linie pe scara ei. Parametri: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'diagramă fluture'
x-keywords: 'diagramă fluture, butterfly chart, diagramă tornadă, piramidă a populației, bare divergente, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagramă fluture'
      inLanguage: 'ro'
      about: 'x-cmd/draw 11-butterfly'
---

# Diagramă fluture — două serii, spate în spate

Un grafic cu bare orizontale răspunde doar la „care este mai lungă”. Compararea
a două lucruri unul lângă altul înseamnă două grafice. O **diagramă fluture**
pune ambele serii spate în spate în jurul unei axe centrale: lungimile se
compară direct și ocupă jumătate din loc.

Aceeași construcție are și alte nume: **diagramă tornadă** când categoriile sunt
ordonate după mărime, **piramidă a populației** pentru vârstă × sex și, mai
larg, **diagramă cu bare divergente** pentru orice în jurul unei linii de zero.
draw o numește diagramă fluture.

## Exemple (ce se vede este ceea ce dă URL-ul; un clic deschide pagina interactivă)

### Deschise față de închise, după vechime

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Două motoare: memorie de vârf față de datele de pe disc

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Populație după vârstă — aceeași diagramă în picioare

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Bare față de o linie — unități diferite, scări diferite

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Aceeași diagramă, patru înfățișări — curată / urmă / gradații / ambele

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Nume proprii pentru fiecare parte (pentru un clasament)

Implicit, ambele părți împart un singur set de nume de rând. Un clasament a
cărui aripă stângă sunt plăci NVIDIA și a cărui aripă dreaptă sunt plăci AMD
are nevoie de **două nume de model diferite pe rând**. Dați-i deci fiecărei
părți numele ei:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

De îndată ce o parte are nume proprii, coloana comună de etichete dispare —
fiecare parte este etichetată pe marginea ei exterioară. În forma JSON acestea
sunt `left.labels` / `right.labels`.

## 1. Parametri

| parametru | înțeles | implicit |
|---|---|---|
| `labels=` | categoriile — rânduri la `lr`, coloane la `tb` | — |
| `llabels=` | numele de rând proprii ale părții din **stânga** (un clasament în care un rând este o placă NVIDIA și una AMD) | `labels` comune |
| `rlabels=` | numele de rând proprii ale părții din **dreapta** | `labels` comune |
| `left=` | prima serie: `Name:v,v,v`, sau `name:v,v;name:v,v` pentru stivuire | — |
| `right=` | a doua serie, aceeași formă | — |
| `line=` | o linie pe scara ei: `Name:v,v,v` | — |
| `lineside=` | în care jumătate stă linia: `left` / `right` | `right` |
| `dir=` | `lr` (bare la stânga și la dreapta) sau `tb` (bare în sus și în jos) | `lr` |
| `title=` | titlul diagramei | — |
| `unit=` | unitatea, arătată în legendă | — |
| `w=` / `h=` | dimensiunea pânzei | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | familia de stil: `base` (implicit — curat: fără urmă, fără gradații), `track` (o urmă slabă în spatele fiecărei bare), `grid` (gradațiile verticale), `scale` (ambele) | `base` |
| `d=` | forma JSON (mai jos) | — |

**Forma JSON** — pentru tot ce forma scurtă nu poate spune:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

O parte cu mai multe segmente folosește `"segments": [{"name": "code", "values": [...]}, …]`
— se stivuiesc spre exterior, din centru.

## 2. Cele patru variante

O singură formă de date le acoperă pe toate:

| variantă | cum o ceri |
|---|---|
| **simplă** — două serii, spate în spate | `left=` + `right=` |
| **stivuită** — fiecare parte, un teanc de segmente | `left=code:1,2;comments:3,4` (punct și virgulă între segmente) |
| **în picioare** — categoriile devin coloane | `dir=tb` |
| **bare față de o linie** — o parte este o linie | `line=Name:v,v,v&lineside=right` (și lăsați deoparte barele acelei părți) |
| **o linie peste bare** — linia are scara ei | `line=…` împreună cu `left=`/`right=` |

Ambele părți împart **o singură scară** pentru bare — acesta este rostul,
lungimile sunt comparabile. O linie primește mereu **scara ei**, pentru că
unitatea ei diferă de obicei.

## 3. Cele patru înfățișări (`t=`)

O urmă și un set de gradații sunt „lucruri goale”: partea de urmă la care bara
nu ajunge este gri, iar gradațiile nu poartă numere. Cititorul ia griul drept o
parte din date și liniile drept o schelă rămasă. De aceea **implicitul este
curat** — bare, valoarea de la capătul fiecărei bare și o legendă:

| `t=` | înfățișare | când |
|---|---|---|
| `base` (implicit) | fără urmă, fără gradații | cazul obișnuit |
| `track` | adaugă o urmă slabă în spatele fiecărei bare | ca să se vadă cât de departe ar putea ajunge partea aceasta |
| `grid` | adaugă gradațiile verticale de ambele părți | ca să se vadă intervalele scării |
| `scale` | urmă + gradații | înfățișarea plină „aceasta este o riglă” |

Valorile stau oricum la capătul fiecărei bare, deci renunțarea la urmă și la
linii **nu pierde informație** — barele singure se citesc în continuare.

## 4. În pagina explore

`/draw/explore?type=butterfly&…` arată diagrama și parametrii ei ca tabel
editabil: un rând pe categorie, o coloană pe segment. O valoare schimbată
redesenează diagrama; URL-ul o urmează.

## 5. Capcane

- **Unitatea stă în legendă, nu pe axă.** Scrieți `left=peak memory (GB):…`, nu `unit=GB`: cine găsește „1k” sub o axă nu are de unde să știe că înseamnă megaocteți. Legenda este singurul loc privit.
- **Ambele părți împart scara barelor.** Dacă o parte este în GB și cealaltă în octeți, imaginea minte. Convertiți întâi, sau puneți al doilea număr pe o linie.
- **`+` într-un URL este un spațiu.** Un nume care începe cu plus trebuie scris `%2B`.
- **Numele sunt ceea ce se compară.** `Opened` și `Closed` bat `seria A` și `seria B`.
