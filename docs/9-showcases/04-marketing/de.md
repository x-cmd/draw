---
x-title: 'Marketing — Trichter, Kanäle und die Zahlen dahinter'
x-desc: 'Showcase von x-cmd/draw: Marketing. Echte URLs für den Anmeldetrichter, die Browser-Marktanteile, die Kanalzuordnung, Ausgaben gegen ROI, den CAC-Trend und Kundensegmente.'
x-sidebar: Marketing
x-keywords: Marketingdiagramm, Trichterdiagramm, Kampagnenbericht, draw-Showcase, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Showcase draw: Marketing'
      inLanguage: 'de'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Marketing — Trichter, Kanäle und die Zahlen dahinter

Die Diagramme, aus denen eine Wachstums- oder Kampagnenrevue besteht.

### Der Anmeldetrichter — wo das Budget ausläuft

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Anmeldetrichter](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Verkehr aus drei Kanälen hinein, Anmeldungen und Käufe hinaus. Die Breite jedes Bandes ist die Zahl der Personen.

### Browser-Marktanteile — die Schlagzeilenzahl

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Browser-Marktanteile](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Der Stil `evil`: abgerundete Sektoren, Werte im Ring.

### Kanalzuordnung — dieses Jahr gegen das letzte

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Anmeldungen nach Kanal](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Zwei Balken je Kanal, dieses Jahr und letztes. Der Stil `rank` ist genau dafür gebaut.

### Ausgaben und ROI — das Paar, nach dem die Finanzleitung fragt

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Ausgaben und ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Säulen für die Ausgabe, eine Linie für die Rendite darauf.

### Kundenakquisitionskosten — gehen sie zurück?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![CAC-Trend](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Eine einzelne fallende Linie ist die überzeugendste Folie einer Wachstumsrevue.

### Segmente — Wert gegen Servicekosten

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Kundensegmente](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

Der Rahmen `cross`: zwei Achsen, ein Punkt je Segment, keine Kästchen zum Ausfüllen.

## Welches Diagramm wofür

| Frage | Diagramm | Verweis |
|---|---|---|
| Woher kommen die Anmeldungen und wohin gehen sie? | Sankey | [sankey](../../3-relations/01-sankey/en.md) |
| Wie groß ist unser Marktanteil? | Kreis | [pie](../../2-data-charts/01-pie/en.md) |
| Welcher Kanal wächst? | Balken | [hbar](../../2-data-charts/03-hbar/en.md) |
| Wie hoch ist die Rendite der Ausgabe? | Kombi | [combo](../../2-data-charts/09-combo/en.md) |
| Wird die Akquisition günstiger? | Linie | [line](../../2-data-charts/04-line/en.md) |
| Welches Segment verdient das Budget? | Quadrant | [quadrant](../../4-strategy/01-quadrant/en.md) |
