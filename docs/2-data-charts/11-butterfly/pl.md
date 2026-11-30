---
x-title: 'Wykres motylkowy — dwie serie, plecami do siebie'
x-desc: 'Wykres motylkowy x-cmd/draw (`/draw?type=butterfly`). Dwie serie słupków odbijają się wokół wspólnej osi środkowej; każda strona może być skumulowana, a dowolna może nieść linię na własnej skali. Parametry: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'wykres motylkowy'
x-keywords: 'wykres motylkowy, butterfly chart, wykres tornada, piramida wieku, słupki rozbieżne, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw wykres motylkowy'
      inLanguage: 'pl'
      about: 'x-cmd/draw 11-butterfly'
---

# Wykres motylkowy — dwie serie, plecami do siebie

Poziomy wykres słupkowy odpowiada tylko na pytanie „który jest dłuższy”.
Porównanie dwóch rzeczy obok siebie to dwa wykresy. **Wykres motylkowy** kładzie
obie serie plecami do siebie wokół jednej osi środkowej: długości da się
porównać wprost i zajmuje to połowę miejsca.

Ta sama konstrukcja ma inne nazwy: **wykres tornada**, gdy kategorie są
uporządkowane według wielkości, **piramida wieku** dla wieku × płci i ogólniej
**wykres słupkowy rozbieżny** dla wszystkiego wokół linii zera. draw nazywa go
wykresem motylkowym.

## Przykłady (widać to, co daje URL; klik otwiera stronę interaktywną)

### Otwarte wobec zamkniętych, według wieku

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Dwa silniki: szczytowa pamięć wobec danych na dysku

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Ludność według wieku — ten sam wykres na stojąco

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Słupki wobec linii — inne jednostki, inne skale

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Ten sam wykres, cztery wyglądy — czysty / ścieżka / kreski / oba

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Własne nazwy każdej strony (dla zestawienia)

Domyślnie obie strony dzielą jeden zestaw nazw wierszy. Zestawienie, którego lewe
skrzydło to karty NVIDIA, a prawe karty AMD, potrzebuje **dwóch różnych nazw
modelu w wierszu**. Daj więc każdej stronie jej własne:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Gdy któraś strona ma własne nazwy, wspólna kolumna etykiet znika — każda strona
jest podpisana na swojej zewnętrznej krawędzi. W formie JSON są to
`left.labels` / `right.labels`.

## 1. Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `labels=` | kategorie — wiersze przy `lr`, kolumny przy `tb` | — |
| `llabels=` | własne nazwy wierszy strony **lewej** (zestawienie, w którym wiersz to karta NVIDIA i karta AMD) | wspólne `labels` |
| `rlabels=` | własne nazwy wierszy strony **prawej** | wspólne `labels` |
| `left=` | pierwsza seria: `Name:v,v,v` albo `name:v,v;name:v,v`, żeby układać w stos | — |
| `right=` | druga seria, ten sam kształt | — |
| `line=` | linia na własnej skali: `Name:v,v,v` | — |
| `lineside=` | w której połowie leży linia: `left` / `right` | `right` |
| `dir=` | `lr` (słupki w lewo i w prawo) albo `tb` (słupki w górę i w dół) | `lr` |
| `title=` | tytuł wykresu | — |
| `unit=` | jednostka, pokazywana w legendzie | — |
| `w=` / `h=` | rozmiar płótna | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | rodzina stylu: `base` (domyślnie — czysto: bez ścieżki, bez kresek), `track` (słaba ścieżka za każdym słupkiem), `grid` (pionowe kreski), `scale` (oba) | `base` |
| `d=` | forma JSON (poniżej) | — |

**Forma JSON** — na to, czego krótka forma nie powie:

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

Strona z kilkoma segmentami używa `"segments": [{"name": "code", "values": [...]}, …]`
— układają się na zewnątrz od środka.

## 2. Cztery warianty

Jeden kształt danych obejmuje wszystkie:

| wariant | jak o niego poprosić |
|---|---|
| **prosty** — dwie serie, plecami do siebie | `left=` + `right=` |
| **skumulowany** — każda strona to stos segmentów | `left=code:1,2;comments:3,4` (średnik między segmentami) |
| **na stojąco** — kategorie stają się kolumnami | `dir=tb` |
| **słupki wobec linii** — jedna strona jest linią | `line=Name:v,v,v&lineside=right` (i pomiń słupki tej strony) |
| **linia nad słupkami** — linia ma własną skalę | `line=…` razem z `left=`/`right=` |

Obie strony dzielą **jedną skalę** słupków — o to właśnie chodzi, długości są
porównywalne. Linia zawsze dostaje **własną skalę**, bo jej jednostka zwykle
jest inna.

## 3. Cztery wyglądy (`t=`)

Ścieżka i zestaw kresek to „puste rzeczy”: część ścieżki, której słupek nie
sięga, jest szara, a kreski nie niosą liczb. Czytelnik bierze szarość za część
danych, a linie za rusztowanie, które zostało. Dlatego **domyślny wygląd jest
czysty** — słupki, wartość na końcu każdego słupka i legenda:

| `t=` | wygląd | kiedy |
|---|---|---|
| `base` (domyślnie) | bez ścieżki, bez kresek | zwykły przypadek |
| `track` | dodaje słabą ścieżkę za każdym słupkiem | żeby pokazać, jak daleko ta strona mogłaby sięgnąć |
| `grid` | dodaje pionowe kreski po obu stronach | żeby pokazać odstępy skali |
| `scale` | ścieżka + kreski | pełny wygląd „to jest linijka” |

Wartości i tak stoją na końcu każdego słupka, więc usunięcie ścieżki i linii
**nie gubi informacji** — same słupki nadal da się odczytać.

## 4. W widoku explore

`/draw/explore?type=butterfly&…` pokazuje wykres i jego parametry jako
edytowalną tabelę: jeden wiersz na kategorię, jedna kolumna na segment. Zmiana
wartości przerysowuje wykres; URL idzie za nią.

## 5. Pułapki

- **Jednostka należy do legendy, nie do osi.** Pisz `left=peak memory (GB):…`, a nie `unit=GB`: kto znajdzie „1k” pod osią, nie ma jak wiedzieć, że to megabajty. Legenda jest jedynym miejscem, na które się patrzy.
- **Obie strony dzielą skalę słupków.** Jeśli jedna strona jest w GB, a druga w bajtach, rysunek kłamie. Najpierw przelicz albo połóż drugą liczbę na linii.
- **`+` w URL jest spacją.** Nazwa zaczynająca się od plusa musi być zapisana jako `%2B`.
- **Nazwy są tym, co się porównuje.** `Opened` i `Closed` wygrywają z `seria A` i `seria B`.
