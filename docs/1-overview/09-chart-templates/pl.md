---
x-title: 'Szablony wykresów i podmiana parametrów — krótkie linki, edytowalne wykresy, szablony do współtworzenia'
x-desc: 'Szablon wykresu to kompletny wykres: paleta, siatka, osie, typy serii, etykiety i dane. Samo jego otwarcie jest gotowym przykładem; URL niesie potem tylko to, co zmieniono, jako płaską mapę ścieżek na wartości. Krótkie linki, edytowalne wykresy i w obu przypadkach ten sam obraz.'
x-sidebar: 'Szablony wykresów'
x-keywords: 'datalink, szablon, url, krótki link, edytowalne dane, szablon wykresu, x-cmd/draw, agent, kontekst ai'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Szablony wykresów i podmiana parametrów — krótkie linki, edytowalne wykresy, szablony do współtworzenia'
      inLanguage: 'pl'
      about: 'Jak x-cmd/draw dzięki szablonom wykresów utrzymuje adresy URL wykresów krótkie i edytowalne oraz jak dodać własny szablon'
---

# Szablony wykresów i podmiana parametrów

> **Szablon niesie obraz, link niesie Twoją zmianę.**
> Ta sama idea, opowiedziana od strony linku: [datalink.ac](https://datalink.ac).

---

## 1. Problem „całego wykresu w URL-u”

Opcja ECharts nie jest mała. Porządna — tytuł, podtytuł, dwie osie, trzy serie, legenda, linia ze źródłem — to 2–3 KB JSON-a, zanim wpisze się choćby jedną wartość. Po zakodowaniu w URL-u daje to 4–6 KB linku. Wykresy, które naprawdę się publikuje — szereg czasowy z 36 punktami i adnotacjami, wykres punktowy z 43 punktami i etykietą przy każdym — dochodzą do **12–15 KB**.

Tak długi link nigdzie nie dotrze. GitHub ucina go w komentarzu do zgłoszenia. Slack zawija. Plakietka w README z 15 KB ciągu zapytania wywraca renderer. Odruch „udostępnij obraz” po cichu przestaje działać dokładnie tam, gdzie jest najbardziej potrzebny.

Zwykłe wyjście to skrócić link, wyrzucając dane — ale wtedy link już nie *jest* wykresem. Tylko na niego wskazuje. Zostaje obraz liczby, a samej liczby już nie ma.

## 2. Podział ról: szablon niesie obraz, link niesie zmianę

Szablon wykresu to **kompletny wykres** — paleta, czcionki, siatka, styl osi, typy serii, etykiety, legenda *i dane*. Otwórz go, a dostaniesz ten wykres: `?tpl=trend-line` renderuje go dokładnie takim, jaki jest.

Link niesie wtedy tylko **to, co zmieniono**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

To cały mechanizm:

- **Szablon jest wartością domyślną.** Jego otwarcie *jest* przykładem — gotowym wykresem z URL-em o długości kilkudziesięciu znaków.
- **Parametry podmieniają.** `d=` to płaska mapa *ścieżek wewnątrz opcji* na wartości; to, co zostało nazwane, jest podmieniane, a reszta zostaje taka, jak w szablonie.
- **Ścieżki to słownictwo ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ agent nie potrzebuje nowej składni, a człowiek może edytować je ręcznie.
- **Podmienić można dowolny atrybut** — szablon wskazuje, gdzie leży treść, ale jej nie ogranicza.

### Zestaw parametrów

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Jedna forma, jeden link: **szablon plus to, co zmieniono.** Szablon jest zawsze dostępny — edytor pokazuje go w panelu obok wykresu — więc link nigdy nie musi powtarzać danych.

## 3. Sześć wykresów, sześć krótkich linków

Każdy z nich to jeden link. Otwórz go, a dostaniesz ten wykres; zmień jedną liczbę w linku, a wykres za nią podąży.

**Trend z dwiema seriami** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Mapa cieplna godzin wydań** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Słupki i wskaźnik na dwóch osiach** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Wykres punktowy z etykietami** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Przepływ** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Oś czasu** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Dostosowanie wykresu sprowadza się do wskazania ścieżki:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Szablony dostępne obecnie

| id | do czego służy |
|---|---|
| `trend-line` | trend wielu serii na uporządkowanej osi |
| `bar-compare` | dwie lub więcej grup obok siebie |
| `bar-rank` | poziomy ranking, długie nazwy |
| `combo-bar-line` | słupki i wskaźnik względny na dwóch osiach |
| `radar-compare` | wielowymiarowa karta wyników |
| `pie-share` | część całości |
| `stacked-bar-share` | struktura w czasie |
| `treemap-share` | część całości, kodowana polem |
| `scatter-labeled` | dwie miary, każdy punkt z nazwą |
| `heatmap-matrix` | skrzyżowanie dwóch wymiarów dyskretnych |
| `sankey-flow` | dokąd płynie przepływ |
| `funnel-convert` | konwersja krok po kroku |
| `timeline-milestone` | oś dat ważnych wydarzeń |
| `gauge-kpi` | jedna liczba, teraz |
| `candlestick-price` | OHLC w czasie |

Style nakłada się na szablon: `tpl=trend-line.compact` (ciaśniejsza siatka, bez legendy), `tpl=trend-line.labels` (etykiety wartości) — i można je łączyć: `tpl=trend-line.compact.labels`.

## 5. Dodawanie własnego szablonu

Szablony znajdują się w tym repozytorium, w katalogu [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — tym samym, z którego pakowany jest skill agenta, dzięki czemu skill może je czytać bez dostępu do sieci.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Plik szablonu to kompletna opcja ECharts plus blok `$tpl`:

```json
{
  "$tpl": {
    "title": "Trend line",
    "cat": "trend",
    "keywords": ["line", "trend", "timeseries"],
    "desc": "Multi-series trend over an ordered axis.",
    "content": ["title.text", "xAxis.data", "series[0].name", "series[0].data"],
    "styles": ["compact"]
  },
  "title": { "text": "Quarterly revenue" },
  "xAxis": { "type": "category", "data": ["Q1", "Q2"] },
  "series": [{ "name": "Revenue", "type": "line", "data": [120, 168] }]
}
```

- `content` to kontrakt: **ścieżki, których wartości mają trafić do URL-a**. Edytor zawsze zapisuje je jawnie, więc link zbudowany z tego szablonu niesie własny tytuł, etykiety, nazwy serii i wartości.
- Warstwa stylu to płaska mapa ścieżek na wartości, nakładana na szablon bazowy.
- `npm run templates` odtwarza dołączoną kopię i `index.tsv`; `npm run templates:check` kończy się błędem, jeśli są nieaktualne.

Potem otwórz pull request. Jeśli chcesz, żeby szablon pojawił się też na stronie, napisz o tym w PR — galeria czyta ten sam indeks.

## 6. Gdzie to wszystko jest

- **Strona** — <https://www.x-cmd.com/draw> — edytor, galeria i wybór szablonów.
- **Dokumentacja** — <https://www.x-cmd.com/draw/docs/> — ta strona i jej sąsiadki.
- **Koncepcja od strony linku** — <https://datalink.ac> — ta sama idea opowiedziana jako „dane w linku: kontekst dla agentów, obraz dla ludzi”.
- **Repozytorium** — <https://github.com/x-cmd/draw> — biblioteka, szablony, skill.
