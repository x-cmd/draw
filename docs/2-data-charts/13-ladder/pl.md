---
x-title: Drabinka i drabinka motylkowa — dwa modele w wierszu
x-desc: 'Drabinka (type=ladder) i drabinka motylkowa (type=butterfly-ladder) w x-cmd/draw: dwa modele w wierszu, poziomy (S/A/B/C) grupują kolejne wiersze. Dane mogą mieszkać w pliku (src=), więc tysiąc wierszy nie rozsadzi długości URL.'
x-sidebar: Drabinka
x-keywords: drabinka, drabinka motylkowa, poziom, ranking sprzętu, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Drabinka i drabinka motylkowa — dwa modele w wierszu'
      inLanguage: 'pl'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Drabinka i drabinka motylkowa — dwa modele w wierszu

## Dwa wykresy

| wykres | kształt | kiedy |
|---|---|---|
| **Drabinka** `type=ladder` | jedna strona, uszeregowana | ranking jednego producenta (GPU, CPU) |
| **Drabinka motylkowa** `type=butterfly-ladder` | oba skrzydła tworzą jedną drabinkę | dwóch producentów łeb w łeb (NVIDIA przeciw AMD/Intel) |

Różnica wobec `type=butterfly`: butterfly to **ogólny** wykres dwóch serii (piramidy wieku, „włączone kontra wyłączone” według wieku), a obie strony **dzielą jeden zestaw etykiet wierszy**. Drabinka potrzebuje **dwóch modeli w wierszu** i może być **podzielona na poziomy** — inna semantyka i inny sposób czytania.

## Model danych: każda strona to lista nazwy i wartości

Nazwy i wartości już nie żyją osobno (stare `labels=` było tablicą równoległą, więc wiersz pokazywał tylko jedną nazwę):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` są wymagane przy każdej pozycji, `tier` jest opcjonalny
- Jest też forma krótka (nazwy i wartości rozdzielone przecinkiem; unikaj przecinków w nazwach):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Poziomy: właściwość wiersza

`tier` nie jest częścią nazwy — wiersze tego samego poziomu **siedzą razem**, między poziomami biegnie linia, a nazwa poziomu (S / A / B / C) jest drukowana w kolumnie po lewej.

Czyta się to jako „najpierw poziom, potem kto w nim jest silniejszy”.

## Porządek jest globalny, ale rozpada się na dwie grupy

Karty obu skrzydeł tworzą **jedną drabinkę** — sortowaną **łącznie** według siły, a nie dwa osobne rankingi:

| `match=` | jak sortowane | co się czyta |
|---|---|---|
| `rank` (domyślnie) | **w pełni przesunięta**: jedna drabinka, najsilniejszy pierwszy; **każdy wiersz trzyma jedną kartę**, po swojej stronie, druga strona pusta | jedna drabinka, którą idzie się od góry do dołu |
| `value` | **dopasowana**: każda karta po prawej jest **podnoszona** do wiersza, którego lewa karta jest właśnie silniejsza (`left[n] >= right > left[n+1]`); prawa zostaje w swoim porządku | „te dwie są prawie równe — która jest szybsza?” |
| `tier` | **według poziomu**: najpierw wszystko jest sortowane łącznie, potem prawe skrzydło jest podnoszone **blok po bloku**, więc karty tego samego poziomu dzielą wiersz; blok bierze tyle wierszy, ile dłuższy bok, więc **każde skrzydło może zostawić luki** | „ten sam poziom obok siebie — a gdzie jedno skrzydło nic nie ma, wiersz zostaje pusty” |

| `ticks=` | które linie skali narysować (`1000,2000,3000`); bez tego zostaną dobrane | gdzie stoją liczby |
| `stripbrand=1` | zdjąć markę z nazw (`GeForce RTX 5090` → `RTX 5090`) — kolor już mówi NVIDIA | krótsze nazwy |
| `color=` | kolor strony (albo jednej karty); domyślnie decyduje nazwa: **NVIDIA zielona, AMD czerwona, Intel niebieska** | kolory marek |

W trybie `rank` oba skrzydła **dzielą jedną skalę**, więc ich długości da się porównać w poprzek.

## Dane w pliku: `src=`

Drabinka może mieć tysiąc wierszy — za dużo na URL (przeglądarki tną przy kilku tysiącach znaków, proxy przy kilku KB). Specyfikacja może więc mieszkać w pliku JSON, a URL niesie tylko odnośnik:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

Te same reguły co `?src=` w onepage: odnośniki blob z github same zmieniają się w raw; adresy loopback i prywatne są odrzucane; najwyżej 1MB.

## Powiązane

- [wykres motylkowy](../11-butterfly/en.md) — ogólny wykres dwóch serii
- [poziomy słupek](../03-hbar/en.md) — ranking z jednej strony
