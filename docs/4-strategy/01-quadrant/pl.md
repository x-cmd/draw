---
x-title: Wykres kwadrantów — macierz decyzyjna 2×2
x-desc: 'Szybka ściąga x-cmd/draw `type=quadrant`. Rodzina biznesowych diagramów decyzyjnych: macierz 2×2 (BCG, Eisenhower) i krzyż dwóch osi (ustalanie priorytetów). Parametry: `quadrants=` cztery nazwy komórek, `quaddescs=` cztery notatki, `quadlabels=` dodatkowe etykiety w komórce, `frame=box|cross`, `xlabel=`/`ylabel=` tytuły osi, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` końce osi, `items=` punkty (`name@x,y`, 0..1).'
x-sidebar: wykres kwadrantów
x-keywords: wykres kwadrantów, draw, svg, macierz BCG, macierz Eisenhowera, macierz decyzyjna, macierz 2x2, priorytety
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'wykres kwadrantów draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 01-quadrant'
---

# Wykres kwadrantów — macierz decyzyjna 2×2

Dwie ramy, jeden rodzaj wykresu.

**Rama macierzy** (`frame=box`, domyślna, gdy podano komórki) — cztery
podpisane komórki w panelu o zaokrąglonych rogach, dwie osie ze strzałkami. Macierz
wzrostu i udziału BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Macierz BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

Macierz pilności i ważności Eisenhowera:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Macierz Eisenhowera](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Rama krzyża** (`frame=cross`) — tylko dwie osie ze strzałkami przecinające się w
środku, etykiety na czterech końcach, punkty według współrzędnych. Użyj jej, gdy
nie ma komórek, są tylko osie i pozycje — na przykład szeregowanie inicjatyw według
kosztu wobec wartości strategicznej:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Ustalanie priorytetów](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Parametry

| parametr | znaczenie | domyślnie |
| --- | --- | --- |
| `quadrants=` | cztery nazwy komórek, rozdzielone przecinkiem — **lewy górny, prawy górny, lewy dolny, prawy dolny** | — |
| `quaddescs=` | cztery notatki do komórek, rozdzielone **średnikiem** (ta sama kolejność) | — |
| `quadlabels=` | dodatkowe etykiety w komórce: cztery grupy rozdzielone `;`, etykiety w grupie przez `\|` | — |
| `frame=` | `box` (macierz) albo `cross` (same osie) | `box`, gdy są komórki, w przeciwnym razie `cross` |
| `xlabel=` / `ylabel=` | tytuły osi, rysowane obok dodatniego końca | — |
| `xlow=` / `xhigh=` | etykiety końców osi poziomej | `低` / `高` |
| `ylow=` / `yhigh=` | etykiety końców osi pionowej | `低` / `高` |
| `items=` | punkty: `name@x,y`, rozdzielone średnikiem; `x`/`y` to 0..1 | — |
| `d=` | cała specyfikacja jako JSON | — |
| `title=` | tytuł wykresu | — |

Komórki są **opcjonalne**: wykres z samymi etykietami osi rysuje ramę krzyża,
a wykres z samym `items=` rysuje osie oraz punkty.

## Postać `d=`

```json
{
  "title": "BCG 增长-份额矩阵",
  "xlabel": "相对市场份额", "ylabel": "市场增长率",
  "xlow": "低", "xhigh": "高", "ylow": "低", "yhigh": "高",
  "groups": [
    { "name": "问题业务", "note": "高增长 · 低份额 —— 要么投钱翻盘,要么及时止损" },
    { "name": "明星业务", "note": "高增长 · 高份额 —— 加投资源守住份额" },
    { "name": "瘦狗业务", "note": "低增长 · 低份额 —— 收缩或剥离,别再投钱" },
    { "name": "现金牛", "note": "低增长 · 高份额 —— 收割现金,反哺主业" }
  ],
  "items": [{ "name": "新业务", "x": 0.82, "y": 0.86 }]
}
```

Komórka może nieść nazwę, notatkę i dodatkowe etykiety boczne:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Pułapki

- **Kolejność komórek jest stała**: lewy górny, prawy górny, lewy dolny, prawy dolny — kolejność czytania. Zła kolejność to nie błąd, tylko inny wykres.
- **Dokładnie cztery komórki, gdy je podajesz**: mniej albo więcej to 400. Bez komórek w ogóle dostajesz ramę krzyża (same osie).
- **`quaddescs=` dzieli się średnikiem** — notatki często zawierają przecinki, a przecinek jest zarezerwowany dla nazw komórek.
- **Współrzędne punktów to 0..1** (0 = dolny koniec osi, 1 = górny koniec); wartości poza zakresem są obcinane, nie odrzucane.
- **Etykiety końców osi mają domyślnie 低/高** — dla czytelników niechińskich ustaw `xlow`/`xhigh`/`ylow`/`yhigh`.
