---
x-title: 'Šablony grafů a nahrazování parametrů — krátké odkazy, upravitelné grafy, komunitní šablony'
x-desc: 'Šablona grafu je kompletní graf — paleta, mřížka, osy, typy řad, popisky i data. Už samotné otevření slouží jako ukázka; URL pak nese jen to, co jste změnili, jako plochou mapu cest na hodnoty. Krátké odkazy, upravitelné grafy a v obou případech stejný výsledek.'
x-sidebar: 'Šablony grafů'
x-keywords: 'datalink, šablona, url, krátký odkaz, upravitelná data, šablona grafu, x-cmd/draw, agent, ai kontext'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Šablony grafů a nahrazování parametrů — krátké odkazy, upravitelné grafy, komunitní šablony'
      inLanguage: 'cs'
      about: 'Jak x-cmd/draw udržuje URL grafů krátké a upravitelné pomocí šablon grafů a jak přidat vlastní šablonu'
---

# Šablony grafů a nahrazování parametrů

> **Šablona nese obraz; odkaz nese vaši změnu.**
> Stejná myšlenka vyprávěná ze strany odkazu: [datalink.ac](https://datalink.ac).

---

## 1. Problém s „celým grafem v URL“

Konfigurace `option` pro ECharts není malá. Slušný graf — titulek, podtitulek, dvě osy, tři řady, legenda, řádek se zdrojem — zabere 2–3 KB JSONu ještě dřív, než do něj vložíte jedinou hodnotu. Po URL kódování je z toho odkaz o délce 4–6 KB. Grafy, které lidé skutečně publikují — časová řada s 36 body a anotacemi nebo bodový graf se 43 body a popiskem u každého z nich — narostou na **12–15 KB**.

Tak dlouhý odkaz nikam nevložíte. GitHub ho v komentáři u issue ořízne. Slack ho rozláme. Odznak v README s 15KB query stringem shodí vykreslovač. Přirozená snaha „poslat obrázek odkazem“ tiše přestane fungovat přesně tam, kde je nejvíc potřeba.

Obvyklé řešení je zkrátit odkaz tím, že se zahodí data — jenže pak už odkaz *není* samotným grafem. Jen na něj ukazuje. Zůstane vám obrázek čísla, ale číslo samotné je pryč.

## 2. Rozdělení rolí: šablona nese obraz, odkaz nese změnu

Šablona grafu je **kompletní graf** — paleta, písma, mřížka, styl os, typy řad, popisky, legenda *i samotná data*. Otevřete ji a dostanete hotový graf: `?tpl=trend-line` ho vykreslí přesně tak, jak je.

Odkaz pak nese jen **to, co jste změnili**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

V tom spočívá celý mechanismus:

- **Šablona je výchozí stav.** Už její otevření *je* ukázka — hotový graf s URL o několika desítkách znaků.
- **Parametry přepisují.** `d=` je plochá mapa *cest uvnitř konfigurace option* na hodnoty; co vyjmenuje, to se nahradí, všechno ostatní zůstane podle šablony.
- **Cesty používají slovník ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ agent se nemusí učit novou syntaxi a člověk je snadno upraví ručně.
- **Nahradit lze libovolný atribut** — šablona říká, kde leží obsah, ale nijak vás neomezuje.

### Sada parametrů

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

Jeden formulář, jeden odkaz: **šablona plus to, co jste změnili.** Šablona je vždy po ruce — editor ji ukazuje v panelu vedle grafu — takže odkaz nikdy nemusí data opakovat.

## 3. Šest grafů, šest krátkých odkazů

Každá položka níže je jeden odkaz. Otevřete ho a uvidíte graf; změňte v odkazu jedno číslo a graf se hned přizpůsobí.

**Trend se dvěma řadami** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**Teplotní mapa časů vydání** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Sloupce a poměr na dvou osách** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Bodový graf s popisky** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Tokový diagram** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**Časová osa** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Úprava spočívá jen v tom, že uvedete cestu:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Šablony dostupné už dnes

| id | k čemu slouží |
|---|---|
| `trend-line` | trend více řad na uspořádané ose |
| `bar-compare` | dvě nebo více skupin vedle sebe |
| `bar-rank` | vodorovný žebříček, dlouhé názvy |
| `combo-bar-line` | sloupce a poměr na dvou osách |
| `radar-compare` | vícerozměrné srovnání (scorecard) |
| `pie-share` | podíl na celku |
| `stacked-bar-share` | složení v čase |
| `treemap-share` | podíl na celku kódovaný plochou |
| `scatter-labeled` | dvě veličiny, každý bod pojmenovaný |
| `heatmap-matrix` | křížení dvou diskrétních rozměrů |
| `sankey-flow` | kam směřuje tok |
| `funnel-convert` | konverze krok za krokem |
| `timeline-milestone` | osa datovaných událostí |
| `gauge-kpi` | jedno číslo, aktuální stav |
| `candlestick-price` | vývoj OHLC v čase |

Navrch lze vrstvit styly: `tpl=trend-line.compact` (těsnější mřížka, bez legendy), `tpl=trend-line.labels` (popisky hodnot) a dají se i skládat — `tpl=trend-line.compact.labels`.

## 5. Jak přispět vlastní šablonou

Šablony žijí přímo v tomto repozitáři pod [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — ve stejné složce, ze které se balí skill pro agenty, takže je skill může číst i bez přístupu k síti.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Soubor šablony je kompletní ECharts `option` doplněná o blok `$tpl`:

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

- `content` představuje kontrakt: **cesty, jejichž hodnoty patří do URL**. Editor je pokaždé vypíše, takže odkaz sestavený z této šablony si nese vlastní titulek, popisky, názvy řad i hodnoty.
- Vrstva stylu je plochá mapa cest na hodnoty, která se aplikuje nad základní šablonu.
- `npm run templates` přegeneruje přibalenou kopii a `index.tsv`; `npm run templates:check` selže, pokud nejsou aktuální.

Potom otevřete pull request. Pokud chcete, aby se šablona zobrazovala i v přehledu na webu, napište to do PR — galerie čte stejný index.

## 6. Kde to všechno najdete

- **Web** — <https://www.x-cmd.com/draw> — editor, galerie a výběr šablon.
- **Dokumentace** — <https://www.x-cmd.com/draw/docs/> — tato stránka a příbuzné návody.
- **Koncept z pohledu odkazu** — <https://datalink.ac> — tatáž myšlenka podaná jako „data v odkazu jako kontext pro agenty, obraz pro lidi“.
- **Repozitář** — <https://github.com/x-cmd/draw> — knihovna, šablony i skill.
