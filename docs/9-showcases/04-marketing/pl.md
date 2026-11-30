---
x-title: 'Marketing — lejki, kanały i liczby za nimi'
x-desc: 'Pokaz x-cmd/draw: marketing. Prawdziwe URL dla lejka rejestracji, udziału przeglądarek, atrybucji kanałów, wydatków wobec ROI, trendu CAC i segmentów klientów.'
x-sidebar: marketing
x-keywords: wykres marketingowy, wykres lejkowy, raport kampanii, pokaz draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Pokaz draw: marketing'
      inLanguage: 'pl'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Marketing — lejki, kanały i liczby za nimi

Wykresy, z których składa się przegląd wzrostu albo kampanii.

### Lejek rejestracji — którędy ucieka budżet

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Lejek rejestracji](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Ruch wchodzi z trzech kanałów, wychodzi do rejestracji i zakupów. Szerokość każdego pasma to liczba osób.

### Udział przeglądarek — liczba z nagłówka

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Udział rynkowy przeglądarek](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Styl `evil`: zaokrąglone wycinki, wartości wewnątrz pierścienia.

### Atrybucja kanałów — ten rok wobec zeszłego

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Rejestracje według kanału](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Dwa słupki na kanał, ten rok i zeszły. Styl `rank` jest zbudowany właśnie pod to.

### Wydatki i ROI — para, o którą pyta dyrektor finansowy

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Wydatki i ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Słupki dla wydatku, linia dla zwrotu z niego.

### Koszt pozyskania — czy spada?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Trend CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Jedna opadająca linia to najbardziej przekonujący slajd przeglądu wzrostu.

### Segmenty — wartość wobec kosztu obsługi

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Segmenty klientów](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

Ramka `cross`: dwie osie, jeden punkt na segment, żadnych pól do wypełnienia.

## Który wykres do czego

| pytanie | wykres | odnośnik |
|---|---|---|
| Skąd przychodzą rejestracje i dokąd idą? | sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Jaki jest nasz udział w rynku? | koło | [pie](../../2-data-charts/01-pie/en.md) |
| Który kanał rośnie? | słupki | [hbar](../../2-data-charts/03-hbar/en.md) |
| Jaki jest zwrot z wydatku? | mieszany | [combo](../../2-data-charts/09-combo/en.md) |
| Czy pozyskanie tanieje? | linia | [line](../../2-data-charts/04-line/en.md) |
| Który segment zasługuje na budżet? | kwadrant | [quadrant](../../4-strategy/01-quadrant/en.md) |
