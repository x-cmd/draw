---
x-title: Експлуатація та надійність — стіна панелей
x-desc: 'Приклад x-cmd/draw: експлуатація та надійність. Справжні URL індикатора SLA доступності, сховища, топології Kubernetes, дерева рішення при вході та щотижневих активних користувачів.'
x-sidebar: експлуатація та надійність
x-keywords: панель sre, графік доступності, схема k8s, приклад draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'приклад draw експлуатація та надійність'
      inLanguage: 'uk'
      about: 'x-cmd/draw showcase 06-ops-reliability'
---

# Експлуатація та надійність — стіна панелей

Кілька панелей, з яких складається панель служби.

### Доступність — число на стіні

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100
```

[![SLA доступності](https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)

Стиль reliability: сегментоване кільце зі шкалою, тож 99.95 не виглядає як 100.

### Сховище — наскільки ми заповнені

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100
```

[![Зайняте сховище](https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)

Кільце з градієнтом заповнюється, поки число зростає.

### Кластер — хто з ким говорить

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Топологія Kubernetes](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

Ingress, служба, поди і StatefulSet, а namespace рамкою навколо подів.

### Шлях входу — дерево рішень

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![Потік входу](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

На вході джерело Mermaid, на виході схема: MFA увімкнена чи ні, код прийнято чи ні.

### Активні користувачі — дві поверхні

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users
```

[![Щотижневі активні користувачі](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)

Дві серії за вісім тижнів; стиль opendata найпростіший з усіх.


## Який графік для чого

| питання | графік | посилання |
|---|---|---|
| Яка зараз доступність? | індикатор | [gauge](../../2-data-charts/07-gauge/en.md) |
| Наскільки повний диск? | індикатор | [gauge](../../2-data-charts/07-gauge/en.md) |
| Хто з ким говорить у кластері? | діаграма архітектури | [archmap](../../5-architecture/01-archmap/en.md) |
| Що відбувається, коли користувач входить? | блок-схема | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Скільки людей цим користується? | лінійний графік | [line](../../2-data-charts/04-line/en.md) |
