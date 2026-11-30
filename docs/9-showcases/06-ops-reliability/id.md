---
x-title: Operasi dan keandalan — dinding dasbor
x-desc: 'Contoh x-cmd/draw: operasi dan keandalan. URL sungguhan untuk pengukur SLA waktu aktif, penyimpanan, topologi Kubernetes, alur keputusan masuk, dan pengguna aktif mingguan.'
x-sidebar: operasi dan keandalan
x-keywords: dasbor sre, grafik waktu aktif, diagram k8s, contoh draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'contoh draw operasi dan keandalan'
      inLanguage: 'id'
      about: 'x-cmd/draw showcase 06-ops-reliability'
---

# Operasi dan keandalan — dinding dasbor

Beberapa panel yang menyusun dasbor sebuah layanan.

### Waktu aktif — angka di dinding

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100
```

[![SLA waktu aktif](https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)

Gaya reliability: cincin bersegmen dengan skala, supaya 99.95 tidak terlihat seperti 100.

### Penyimpanan — seberapa penuh

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100
```

[![Penyimpanan terpakai](https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)

Cincin gradien terisi saat angkanya naik.

### Klaster — siapa bicara dengan siapa

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Topologi Kubernetes](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

Ingress, layanan, pod, dan StatefulSet, dengan namespace mengurung pod.

### Jalur masuk — pohon keputusan

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![Alur masuk](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

Sumber Mermaid masuk, diagram keluar: MFA nyala atau mati, kode diterima atau tidak.

### Pengguna aktif — dua permukaan

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users
```

[![Pengguna aktif mingguan](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)

Dua deret selama delapan minggu; gaya opendata adalah yang paling polos.


## Grafik mana untuk apa

| pertanyaan | grafik | rujukan |
|---|---|---|
| Berapa waktu aktif saat ini? | pengukur | [gauge](../../2-data-charts/07-gauge/en.md) |
| Seberapa penuh disknya? | pengukur | [gauge](../../2-data-charts/07-gauge/en.md) |
| Siapa bicara dengan siapa di klaster? | diagram arsitektur | [archmap](../../5-architecture/01-archmap/en.md) |
| Apa yang terjadi saat pengguna masuk? | diagram alir | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Berapa orang yang memakainya? | grafik garis | [line](../../2-data-charts/04-line/en.md) |
