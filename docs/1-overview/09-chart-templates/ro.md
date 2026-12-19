---
x-title: 'Șabloane de grafice și înlocuirea parametrilor — linkuri scurte, grafice editabile, șabloane deschise contribuțiilor'
x-desc: 'Un șablon de grafic este un grafic complet — paletă, grilă, axe, tipuri de serii, etichete și date. Simplul fapt că îl deschideți este deja un exemplu; URL-ul poartă apoi doar ceea ce ați schimbat, ca o mapare plată de la căi la valori. Linkuri scurte, grafice editabile și aceeași imagine în ambele cazuri.'
x-sidebar: 'Șabloane de grafice'
x-keywords: 'datalink, șablon, url, link scurt, date editabile, șablon de grafic, x-cmd/draw, agent, context ai'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Șabloane de grafice și înlocuirea parametrilor — linkuri scurte, grafice editabile, șabloane deschise contribuțiilor'
      inLanguage: 'ro'
      about: 'Cum păstrează x-cmd/draw URL-urile graficelor scurte și editabile prin șabloane de grafice și cum puteți contribui cu un șablon'
---

# Șabloane de grafice și înlocuirea parametrilor

> **Șablonul poartă imaginea; linkul poartă modificarea dvs.**
> Aceeași idee, spusă din perspectiva linkului: [datalink.ac](https://datalink.ac).

---

## 1. Problema cu „întregul grafic în URL”

Un obiect `option` din ECharts nu este mic. Un grafic serios — titlu, subtitlu, două axe, trei serii, o legendă, un rând cu sursa — înseamnă 2–3 KB de JSON înainte să introduceți măcar o singură valoare. Codificat pentru URL, ajunge la 4–6 KB de link. Graficele pe care oamenii chiar le publică — o serie temporală cu 36 de puncte și adnotări sau un grafic scatter cu 43 de puncte și etichetă pe fiecare punct — urcă la **12–15 KB**.

Un link atât de lung nu încape nicăieri. GitHub îl trunchiază într-un comentariu de issue. Slack îl împarte pe zeci de rânduri. O insignă din README cu 15 KB de query string blochează randarea. Reflexul firesc de „a trimite imaginea prin link” încetează pe tăcute să mai funcționeze exact acolo unde este cea mai mare nevoie de el.

Soluția obișnuită este scurtarea linkului prin eliminarea datelor — dar atunci linkul nu mai *este* graficul, ci doar trimite către unul. Rămâneți cu poza unui număr, iar numărul în sine a dispărut.

## 2. Împărțirea: șablonul poartă imaginea, linkul poartă modificarea

Un șablon de grafic este **un grafic complet** — paletă de culori, fonturi, grilă, stilul axelor, tipuri de serii, etichete, legendă *și datele propriu-zise*. Îl deschideți și obțineți direct acel grafic: `?tpl=trend-line` îl randează exact așa cum este.

Linkul poartă apoi doar **ceea ce ați schimbat**:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D
```

Acesta este întregul mecanism:

- **Șablonul este valoarea implicită.** Simplul fapt că îl deschideți *este* un exemplu — un grafic gata făcut, cu un URL de câteva zeci de caractere.
- **Parametrii înlocuiesc.** `d=` este o mapare plată de la *căi din interiorul obiectului option* la valori; ceea ce numește este înlocuit, iar tot restul rămâne așa cum este în șablon.
- **Căile folosesc vocabularul ECharts** (`title.text`, `xAxis.data`, `series[0].data`) ⇒ un agent nu are nevoie de o sintaxă nouă, iar un om îl poate edita direct de mână.
- **Orice atribut poate fi înlocuit** — șablonul arată unde stă conținutul, fără să-l îngrădească.

### Setul de parametri

```json
{"title.text":"Quarterly revenue","title.subtext":"unit: 10k CNY","xAxis.data":["Q1","Q2","Q3","Q4"],
 "yAxis.name":"10k CNY","series[0].name":"Revenue","series[0].type":"line","series[0].data":[120,168,145,210],
 "series[1].name":"Cost","series[1].type":"line","series[1].data":[80,96,104,118],
 "graphic[0].style.text":"source: sample data"}
```

O singură formă, un singur link: **șablonul plus ceea ce ați schimbat.** Șablonul este mereu acolo — editorul îl afișează în panoul de lângă grafic — astfel încât linkul nu trebuie să repete niciodată datele.

## 3. Șase grafice, șase linkuri scurte

Fiecare dintre rândurile de mai jos este un singur link. Deschideți-l și primiți graficul; schimbați un număr în link și graficul îl urmează imediat.

**Un trend cu două serii** — <https://www.x-cmd.com/draw/echarts?tpl=trend-line>
**O hartă termică a orelor de lansare** — <https://www.x-cmd.com/draw/echarts?tpl=heatmap-matrix>
**Bare și un raport pe două axe** — <https://www.x-cmd.com/draw/echarts?tpl=combo-bar-line>
**Un grafic scatter cu etichete** — <https://www.x-cmd.com/draw/echarts?tpl=scatter-labeled>
**Un flux** — <https://www.x-cmd.com/draw/echarts?tpl=sankey-flow>
**O cronologie** — <https://www.x-cmd.com/draw/echarts?tpl=timeline-milestone>

Personalizarea unuia se reduce la indicarea căii:

```
https://www.x-cmd.com/draw/echarts?tpl=trend-line&d=%7B"title.text":"%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6","title.subtext":"%E5%8D%95%E4%BD%8D:%E4%B8%87%E5%85%83","xAxis.data":%5B"Q1","Q2","Q3","Q4"%5D,"yAxis.name":"%E4%B8%87%E5%85%83","series%5B0%5D.name":"%E8%90%A5%E6%94%B6","series%5B0%5D.type":"line","series%5B0%5D.data":%5B120,168,145,210%5D,"series%5B1%5D.name":"%E6%88%90%E6%9C%AC","series%5B1%5D.type":"line","series%5B1%5D.data":%5B80,96,104,118%5D,"graphic%5B0%5D.style.text":"%E6%9D%A5%E6%BA%90:%E7%A4%BA%E4%BE%8B%E6%95%B0%E6%8D%AE"%7D 营收","series[0].data":[180,240,210,260]}
```

## 4. Șabloanele livrate în prezent

| id | la ce folosește |
|---|---|
| `trend-line` | trend cu mai multe serii pe o axă ordonată |
| `bar-compare` | două sau mai multe grupuri alăturate |
| `bar-rank` | clasament orizontal, nume lungi |
| `combo-bar-line` | bare și un raport pe două axe |
| `radar-compare` | fișă comparativă multidimensională |
| `pie-share` | parte dintr-un întreg |
| `stacked-bar-share` | compoziție în timp |
| `treemap-share` | parte dintr-un întreg, codificată prin arie |
| `scatter-labeled` | două mărimi, fiecare punct numit |
| `heatmap-matrix` | intersecția a două dimensiuni discrete |
| `sankey-flow` | încotro merge fluxul |
| `funnel-convert` | conversie pas cu pas |
| `timeline-milestone` | o axă a evenimentelor datate |
| `gauge-kpi` | un singur număr, acum |
| `candlestick-price` | evoluția OHLC în timp |

Stilurile se așază deasupra: `tpl=trend-line.compact` (grilă mai strânsă, fără legendă), `tpl=trend-line.labels` (etichete cu valori) și se pot compune — `tpl=trend-line.compact.labels`.

## 5. Cum contribuiți cu un șablon

Șabloanele se află în acest depozit, sub [`.x-cmd/clawhub/gallery/echart/`](https://github.com/x-cmd/draw/tree/main/.x-cmd/clawhub/gallery/echart) — același director din care este împachetat skill-ul pentru agenți, astfel încât un skill le poate citi fără acces la rețea.

```
.x-cmd/clawhub/gallery/
  index.tsv                       generated: one row per template
  echart/
    trend-line.echart.json        the template
    trend-line.README.md          what it is for, and which paths hold content
    trend-line.compact.style.echart.json   an optional style layer
```

Un fișier șablon este o configurație ECharts completă plus un bloc `$tpl`:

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

- `content` este contractul: **căile ale căror valori își au locul în URL**. Editorul le scrie întotdeauna explicit, astfel încât un link construit din acest șablon își poartă propriul titlu, etichetele, numele seriilor și valorile.
- Un strat de stil este o mapare plată de la căi la valori, aplicată peste șablonul de bază.
- `npm run templates` regenerează copia inclusă în pachet și `index.tsv`; `npm run templates:check` eșuează dacă acestea nu sunt actualizate.

Apoi deschideți un pull request. Dacă doriți ca șablonul să apară și în lista de pe site, menționați acest lucru în PR — galeria citește același index.

## 6. Unde găsiți toate acestea

- **Site-ul** — <https://www.x-cmd.com/draw> — editorul, galeria și selectorul de șabloane.
- **Documentația** — <https://www.x-cmd.com/draw/docs/> — această pagină și paginile învecinate.
- **Conceptul, privit dinspre link** — <https://datalink.ac> — aceeași idee formulată drept „date în link ca context pentru agenți, imagine pentru oameni”.
- **Depozitul** — <https://github.com/x-cmd/draw> — biblioteca, șabloanele, skill-ul.
