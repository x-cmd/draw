---
x-title: 'Маркетинг — лійки, канали й цифри за ними'
x-desc: 'Вітрина x-cmd/draw: маркетинг. Справжні URL для лійки реєстрацій, частки браузерів, атрибуції каналів, витрат проти ROI, тренду CAC і сегментів клієнтів.'
x-sidebar: маркетинг
x-keywords: графік маркетингу, лійка, звіт про кампанію, вітрина draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Вітрина draw: маркетинг'
      inLanguage: 'uk'
      about: 'x-cmd/draw showcase 04-marketing'
---

# Маркетинг — лійки, канали й цифри за ними

Графіки, з яких складається огляд зростання чи кампанії.

### Лійка реєстрацій — де витікає бюджет

```text
https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45
```

[![Лійка реєстрацій](https://x-cmd.com/draw?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)](https://x-cmd.com/draw/explore?type=sankey&t=fund&title=Signup%20funnel&labels=Ads,Web,Newsletter,Signup,Buy&links=Ads>Signup:30;Web>Signup:20;Newsletter>Signup:10;Signup>Buy:45)

Трафік входить із трьох каналів і виходить у реєстрації та покупки. Ширина кожної смуги — кількість людей.

### Частка браузерів — цифра для заголовка

```text
https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share
```

[![Частка ринку браузерів](https://x-cmd.com/draw?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)](https://x-cmd.com/draw/explore?type=pie&t=evil&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4&title=Browser%20market%20share)

Стиль `evil`: заокруглені сектори, значення всередині кільця.

### Атрибуція каналів — цей рік проти минулого

```text
https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel
```

[![Реєстрації за каналами](https://x-cmd.com/draw?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)](https://x-cmd.com/draw/explore?type=hbar&t=rank&labels=Ads,Email,Social,SEO,Referral&series=2025:42,31,18,9,6&series=2026:51,44,22,15,11&title=Signups%20by%20channel)

Дві смуги на канал, цей рік і минулий. Стиль `rank` зроблено саме для цього.

### Витрати й ROI — пара, якої питає фінансовий директор

```text
https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8
```

[![Витрати й ROI](https://x-cmd.com/draw?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)](https://x-cmd.com/draw/explore?type=combo&title=Spend%20%26%20ROI&labels=Jan,Feb,Mar,Apr,May,Jun&series=spend:120,140,135,160,175,190&line=roi:2.1,2.4,2.2,3.0,3.4,3.8)

Стовпці для витрати, лінія для віддачі від неї.

### Вартість залучення — вона знижується?

```text
https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD
```

[![Тренд CAC](https://x-cmd.com/draw?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)](https://x-cmd.com/draw/explore?type=line&title=CAC%20trend&labels=Jan,Feb,Mar,Apr,May,Jun&values=68,72,65,61,58,54&unit=USD)

Одна спадна лінія — найпереконливіший слайд огляду зростання.

### Сегменти — цінність проти вартості обслуговування

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88
```

[![Сегменти клієнтів](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Customer%20tiers&ylabel=Cost&xlabel=Cost%20to%20act&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Repeat%20buyers%400.32%2C0.78%3BNew%20customers%400.22%2C0.35%3BKey%20accounts%400.82%2C0.44%3BEstablished%20customers%400.55%2C0.88)

Рамка `cross`: дві осі, одна точка на сегмент, жодних клітинок для заповнення.

## Який графік для чого

| питання | графік | посилання |
|---|---|---|
| Звідки приходять реєстрації і куди йдуть? | санкей | [sankey](../../3-relations/01-sankey/en.md) |
| Яка наша частка ринку? | коло | [pie](../../2-data-charts/01-pie/en.md) |
| Який канал зростає? | смуги | [hbar](../../2-data-charts/03-hbar/en.md) |
| Яка віддача витрати? | комбо | [combo](../../2-data-charts/09-combo/en.md) |
| Чи дешевшає залучення? | лінія | [line](../../2-data-charts/04-line/en.md) |
| Який сегмент заслуговує на бюджет? | квадрант | [quadrant](../../4-strategy/01-quadrant/en.md) |
