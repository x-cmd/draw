---
x-title: 'Маркетинг — воронки, каналы и цифры за ними'
x-desc: 'Витрина x-cmd/draw: маркетинг. Настоящие URL для воронки регистраций, доли браузеров, атрибуции каналов, расходов против ROI, тренда CAC и сегментов клиентов.'
x-sidebar: маркетинг
x-keywords: график маркетинга, воронка, отчёт о кампании, витрина draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Витрина draw: маркетинг'
      inLanguage: 'ru'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Маркетинг — воронки, каналы и цифры за ними

Графики, из которых собирается обзор роста или кампании.

### Воронка регистраций — где утекает бюджет

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Воронка регистраций](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Трафик входит из трёх каналов и выходит в регистрации и покупки. Ширина каждой полосы — число людей.

### Доля браузеров — цифра для заголовка

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Доля рынка браузеров](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Стиль `evil`: скруглённые секторы, значения внутри кольца.

### Атрибуция каналов — этот год против прошлого

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Регистрации по каналам](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Две полосы на канал, этот год и прошлый. Стиль `rank` сделан ровно для этого.

### Расходы и ROI — пара, которую просит финансовый директор

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Расходы и ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Столбцы для расхода, линия для отдачи от него.

### Стоимость привлечения — она снижается?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Тренд CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Одна падающая линия — самый убедительный слайд обзора роста.

### Сегменты — ценность против стоимости обслуживания

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Сегменты клиентов](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

Рамка `cross`: две оси, одна точка на сегмент, никаких клеток для заполнения.

## Какой график для чего

| вопрос | график | ссылка |
|---|---|---|
| Откуда приходят регистрации и куда уходят? | санкей | [sankey](../../3-relations/01-sankey/en.md) |
| Какова наша доля рынка? | круг | [pie](../../2-data-charts/01-pie/en.md) |
| Какой канал растёт? | полосы | [hbar](../../2-data-charts/03-hbar/en.md) |
| Какова отдача расхода? | комбо | [combo](../../2-data-charts/09-combo/en.md) |
| Дешевеет ли привлечение? | линия | [line](../../2-data-charts/04-line/en.md) |
| Какой сегмент заслуживает бюджета? | квадрант | [quadrant](../../4-strategy/01-quadrant/en.md) |
