---
x-title: Operación y fiabilidad — la pared de paneles
x-desc: 'Caso de x-cmd/draw: operación y fiabilidad. URL reales del medidor de SLA de disponibilidad, el almacenamiento, una topología de Kubernetes, un flujo de decisión de acceso y los usuarios activos semanales.'
x-sidebar: operación y fiabilidad
x-keywords: panel sre, gráfico de disponibilidad, diagrama k8s, caso draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'caso draw de operación y fiabilidad'
      inLanguage: 'es'
      about: 'x-cmd/draw showcase 06-ops-reliability'
---

# Operación y fiabilidad — la pared de paneles

Los pocos paneles de los que se hace el panel de un servicio.

### Disponibilidad — el número en la pared

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100
```

[![SLA de disponibilidad](https://x-cmd.com/draw?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Uptime%20SLA&value=99.95&max=100)

El estilo reliability: un anillo segmentado con escala, para que 99.95 no parezca 100.

### Almacenamiento — cuán llenos estamos

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100
```

[![Almacenamiento usado](https://x-cmd.com/draw?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=Storage%20used&value=68&max=100)

Un anillo en degradado se llena a medida que el número sube.

### El clúster — quién habla con quién

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Topología de Kubernetes](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

Ingress, servicio, pods y un StatefulSet, con el namespace encajando los pods.

### La ruta de acceso — un árbol de decisión

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![Flujo de acceso](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

Entra la fuente Mermaid, sale el diagrama: MFA activado o no, código aceptado o no.

### Usuarios activos — dos superficies

```text
https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users
```

[![Usuarios activos semanales](https://x-cmd.com/draw?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)](https://x-cmd.com/draw/explore?type=line&t=opendata&labels=W1,W2,W3,W4,W5,W6,W7,W8&series=App:120,145,138,170,165,198,210,230&series=Web:80,95,110,140,170,190,220,250&title=Weekly%20active%20users)

Dos series a lo largo de ocho semanas; el estilo opendata es el más sobrio de todos.


## Qué gráfico para qué

| pregunta | gráfico | referencia |
|---|---|---|
| ¿Cuál es la disponibilidad ahora? | medidor | [gauge](../../2-data-charts/07-gauge/en.md) |
| ¿Qué tan lleno está el disco? | medidor | [gauge](../../2-data-charts/07-gauge/en.md) |
| ¿Quién habla con quién en el clúster? | diagrama de arquitectura | [archmap](../../5-architecture/01-archmap/en.md) |
| ¿Qué pasa cuando un usuario entra? | diagrama de flujo | [mermaid](../../5-architecture/03-mermaid/en.md) |
| ¿Cuánta gente lo usa? | gráfico de líneas | [line](../../2-data-charts/04-line/en.md) |
