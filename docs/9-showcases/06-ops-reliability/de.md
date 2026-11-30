---
x-title: Betrieb und Zuverlässigkeit — die Wand mit den Tafeln
x-desc: 'Beispiel von x-cmd/draw: Betrieb und Zuverlässigkeit. Echte URLs für die Verfügbarkeits-SLA-Anzeige, den Speicher, eine Kubernetes-Topologie, einen Anmelde-Entscheidungsfluss und wöchentlich aktive Nutzer.'
x-sidebar: Betrieb und Zuverlässigkeit
x-keywords: SRE-Tafel, Verfügbarkeitsdiagramm, k8s-Diagramm, draw-Beispiel, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Beispiel Betrieb und Zuverlässigkeit'
      inLanguage: 'de'
      about: 'x-cmd/draw showcase 06-ops-reliability'
---

# Betrieb und Zuverlässigkeit — die Wand mit den Tafeln

Die wenigen Tafeln, aus denen eine Diensttafel besteht.

### Verfügbarkeit — die Zahl an der Wand

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100
```

[![Verfügbarkeits-SLA](https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)

Der Stil reliability: ein gegliederter Ring mit Skala, damit 99.95 nicht wie 100 aussieht.

### Speicher — wie voll sind wir

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100
```

[![Belegter Speicher](https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)

Ein Verlaufsring füllt sich, während die Zahl steigt.

### Der Cluster — wer mit wem spricht

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes-Topologie](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

Ingress, Dienst, Pods und ein StatefulSet, mit dem Namespace als Rahmen um die Pods.

### Der Anmeldeweg — ein Entscheidungsbaum

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![Anmeldefluss](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

Mermaid-Quelle hinein, Diagramm heraus: MFA an oder aus, Code angenommen oder nicht.

### Aktive Nutzer — zwei Flächen

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users
```

[![Wöchentlich aktive Nutzer](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)

Zwei Reihen über acht Wochen; der Stil opendata ist der schlichteste von allen.


## Welches Diagramm wofür

| Frage | Diagramm | Verweis |
|---|---|---|
| Wie ist die Verfügbarkeit gerade? | Messanzeige | [gauge](../../2-data-charts/07-gauge/en.md) |
| Wie voll ist die Platte? | Messanzeige | [gauge](../../2-data-charts/07-gauge/en.md) |
| Wer spricht im Cluster mit wem? | Architekturdiagramm | [archmap](../../5-architecture/01-archmap/en.md) |
| Was passiert bei der Anmeldung? | Ablaufdiagramm | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Wie viele Leute nutzen es? | Liniendiagramm | [line](../../2-data-charts/04-line/en.md) |
