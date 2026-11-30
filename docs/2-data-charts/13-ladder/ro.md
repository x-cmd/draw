---
x-title: Scară și scară fluture — două modele pe rând
x-desc: 'Scara (type=ladder) și scara fluture (type=butterfly-ladder) din x-cmd/draw: două modele pe rând, cu trepte (S/A/B/C) care grupează rândurile consecutive. Datele pot sta într-un fișier (src=), așa că o mie de rânduri nu sparg lungimea URL-ului.'
x-sidebar: Scară
x-keywords: scară, scară fluture, treaptă, clasament hardware, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Scară și scară fluture — două modele pe rând'
      inLanguage: 'ro'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Scară și scară fluture — două modele pe rând

## Două diagrame

| diagramă | formă | când |
|---|---|---|
| **Scară** `type=ladder` | o parte, clasată | clasamentul unui producător (GPU, CPU) |
| **Scară fluture** `type=butterfly-ladder` | ambele aripi formează o scară | doi producători față în față (NVIDIA contra AMD/Intel) |

Deosebirea față de `type=butterfly`: butterfly este o diagramă **generală** cu două serii (piramide ale populației, «pornit contra oprit» după vârstă) și cele două laturi **împart un singur set de etichete de rând**. O scară are nevoie de **două modele pe rând** și poate fi **împărțită în trepte** — altă semantică și alt fel de a citi.

## Modelul de date: fiecare latură este o listă de nume și valoare

Numele și valorile nu mai trăiesc separat (vechiul `labels=` era un șir paralel, deci un rând putea arăta un singur nume):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` sunt obligatorii la fiecare element, `tier` este opțional
- Există și o formă scurtă (nume și valori separate prin virgulă; evitați virgulele din interiorul numelor):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Trepte: o proprietate a rândului

`tier` nu face parte din nume — rândurile cu aceeași treaptă **stau împreună**, între trepte trece o linie despărțitoare, iar numele treptei (S / A / B / C) se tipărește în coloana din stânga.

Se citește ca «întâi treapta, apoi cine este mai puternic în ea».

## Ordinea este globală, dar se împarte în două grupuri

Cardurile ambelor aripi formează **o singură scară** — sortată **în ansamblu** după putere, nu două clasamente separate:

| `match=` | cum se sortează | ce se citește |
|---|---|---|
| `rank` (implicit) | **pe deplin decalată**: o scară, cel mai puternic întâi; **fiecare rând ține un singur card**, pe latura lui, cealaltă latură goală | o scară pe care o parcurgi de sus în jos |
| `value` | **potrivită**: fiecare card din dreapta este **ridicat** pe rândul al cărui card din stânga este exact mai puternic (`left[n] >= right > left[n+1]`); dreapta își păstrează ordinea | «aceste două sunt cam egale — care este mai rapidă?» |
| `tier` | **pe trepte**: întâi totul este sortat în ansamblu, apoi aripa dreaptă este ridicată **bloc cu bloc**, astfel încât cardurile aceleiași trepte să împartă rândul; un bloc ia atâtea rânduri cât latura mai lungă, deci **oricare aripă poate lăsa goluri** | «aceeași treaptă, una lângă alta — și unde o aripă nu are nimic, rândul rămâne gol» |

| `ticks=` | ce linii de scară se desenează (`1000,2000,3000`); fără ele, sunt alese | unde stau numerele |
| `stripbrand=1` | scoate marca din nume (`GeForce RTX 5090` → `RTX 5090`) — culoarea spune deja NVIDIA | nume mai scurte |
| `color=` | culoarea unei laturi (sau a unui singur card); implicit o decide numele: **NVIDIA verde, AMD roșu, Intel albastru** | culori de marcă |

În modul `rank` cele două aripi **împart o singură scară**, așa că lungimile se compară de la o aripă la alta.

## Date într-un fișier: `src=`

O scară poate avea o mie de rânduri — prea mult pentru un URL (browserele taie la câteva mii de caractere, proxy-urile la câțiva KB). Specificația poate sta deci într-un fișier JSON, iar URL-ul duce doar legătura:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

Aceleași reguli ca `?src=` de la onepage: legăturile blob de pe github devin raw singure; adresele de loopback și cele private sunt refuzate; cel mult 1MB.

## Înrudite

- [diagramă fluture](../11-butterfly/en.md) — diagrama generală cu două serii
- [bară orizontală](../03-hbar/en.md) — un clasament dintr-o singură parte
