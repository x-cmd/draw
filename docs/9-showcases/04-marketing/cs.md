---
x-title: 'Marketing — trychtýře, kanály a čísla za nimi'
x-desc: 'Ukázka x-cmd/draw: marketing. Skutečné URL pro registrační trychtýř, podíl prohlížečů, atribuci kanálů, výdaje proti ROI, trend CAC a segmenty zákazníků.'
x-sidebar: marketing
x-keywords: marketingový graf, trychtýř, zpráva o kampani, ukázka draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Ukázka draw: marketing'
      inLanguage: 'cs'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Marketing — trychtýře, kanály a čísla za nimi

Grafy, ze kterých se skládá revize růstu nebo kampaně.

### Registrační trychtýř — kudy uniká rozpočet

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Registrační trychtýř](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Tři kanály dovnitř, registrace a nákupy ven. Šířka každého pásu je počet lidí.

### Podíl prohlížečů — to hlavní číslo

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Podíl trhu prohlížečů](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Styl `evil`: zaoblené výseče, hodnoty uvnitř prstence.

### Atribuce kanálů — letos proti loňsku

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Registrace podle kanálu](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Dva pruhy na kanál, letos a loni. Styl `rank` je stavěný právě na tohle.

### Výdaje a ROI — dvojice, na kterou se ptá finanční ředitel

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Výdaje a ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Sloupce pro výdaj, čára pro návratnost.

### Náklady na získání zákazníka — klesají?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Trend CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Jedna klesající čára je nejpřesvědčivější snímek revize růstu.

### Segmenty — hodnota proti nákladům na obsluhu

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Segmenty zákazníků](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

Rám `cross`: dvě osy, jeden bod na segment, žádná pole k vyplnění.

## Který graf na co

| otázka | graf | odkaz |
|---|---|---|
| Odkud přicházejí registrace a kam jdou? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Jaký je náš podíl na trhu? | koláč | [pie](../../2-data-charts/01-pie/en.md) |
| Který kanál roste? | pruhový | [hbar](../../2-data-charts/03-hbar/en.md) |
| Jaká je návratnost výdaje? | kombinace | [combo](../../2-data-charts/09-combo/en.md) |
| Zlevňuje získávání zákazníků? | čára | [line](../../2-data-charts/04-line/en.md) |
| Který segment si zaslouží rozpočet? | kvadrant | [quadrant](../../4-strategy/01-quadrant/en.md) |
