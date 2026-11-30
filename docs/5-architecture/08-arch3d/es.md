---
x-title: Arquitectura 3D — el eje de altura es «adónde llega el flujo»
x-desc: 'Arquitectura 3D de x-cmd/draw (`/draw/arch3d`): la misma gramática `n=`/`e=`/`b=` que arch2, dibujada como una escena 3D que puedes girar. El eje de altura es la profundidad del flujo — las fuentes arriba, los sumideros abajo, las capas se calculan a partir de las aristas. Parámetros: `view=flat` para la versión plana, `bstyle=`/`planes=`/`aux=` para las guías.'
x-sidebar: arquitectura 3D
x-keywords: 'diagrama de arquitectura 3D, diagrama isométrico, draw, svg, arch3d, arquitectura'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'arquitectura 3D de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 08-arch3d'
---

# Arquitectura 3D — el eje de altura es «adónde llega el flujo»

`/draw/arch3d` es el hermano tridimensional de `/draw/arch2`: los mismos nodos `n=`, aristas `e=` y grupos `b=`, pero el dibujo es una **escena 3D isométrica** — cada nodo es una loseta cuadrada, el icono sobre la loseta y la etiqueta debajo.

La gran diferencia con la versión plana es el **eje de altura**. No es adorno: muestra adónde llega el flujo. El motor toma cada componente conexa, rompe los ciclos y recorre el camino más largo: las fuentes (solo aristas de salida) flotan arriba (SOURCE), los sumideros (solo aristas de entrada) se sientan abajo (SINK) y todo lo demás se queda en el medio (MID). Apilado, el diagrama se lee como «de dónde entra una petición y dónde aterriza».

El SVG estático es una vista isométrica de la cámara predeterminada; en la [página explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) puedes girar la misma escena con el ratón.

## Parámetros

| parámetro | significado |
| --- | --- |
| `n=` | nodo: `id;type;label[;sub][;pos][;icon]` (tipo: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), repetible |
| `e=` | arista: `from;to[;label][;main\|dash]`, repetible |
| `b=` | grupo: `label;id id …`, repetible |
| `view=flat` | saltarse la escena 3D y dibujar la versión plana (un plano por capa, uno al lado del otro) |
| `bstyle=` | guías de grupo: `plain` (predeterminado, solo la insignia) / `tint` / `dash` |
| `planes=1` | dibujar el plano de cada capa (apagado de manera predeterminada) |
| `aux=1` | rejilla del suelo y alambres de grupo (apagados de manera predeterminada) |

**El campo de posición de un nodo se ignora en la versión 3D** — las capas salen de las aristas, no se colocan a mano; `r0c1` no hace nada. El sexto campo `icon` sí funciona: escribe `provider:name` (por ejemplo `aws:cloudfront`) y el icono del proveedor correspondiente se dibuja sobre la loseta (el juego de iconos viaja con el servicio).

## Ejemplos

### Tres capas en AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · tres capas en AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Los puntos de entrada (`igw`, `cf`) suben a la capa de arriba y los almacenes de datos (`rds`, `redis`) bajan al fondo — sin leyenda, la dirección de la petición se ve de un vistazo.

### API sin servidor

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API sin servidor](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Canalización de datos

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · canalización de datos](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Límites

- **Las posiciones se ignoran.** Las capas se calculan por componente conexa (ciclos rotos, camino más largo recorrido); para mover un nodo a otra capa, cambia las aristas, no una coordenada.
- **La imagen estática es una vista fija.** El SVG es siempre la cámara isométrica predeterminada; para girar, usa la página explore (vuelve a proyectar la misma escena con una cámara móvil).
- **Las guías están todas apagadas de manera predeterminada.** `bstyle=`, `planes=` y `aux=` dibujan marcos de grupo, planos de capa y la rejilla del suelo — enciéndelos solo cuando el dibujo deba explicar la disposición misma.
- **Cada componente conexa se capa por su cuenta.** Si el grafo tiene piezas sueltas, cada pieza recibe su propia pila fuente/medio/sumidero — las piezas no se alinean en altura.

## En qué se diferencia de los otros tipos

- **`/draw/arch2`, `/draw/archmap`** — la misma gramática `n=`/`e=`/`b=` en 2D: cajas, insignias, trazado ortogonal. Usa la versión plana para imprimir y para el cuerpo de un documento; la 3D para presentar «adónde llega el flujo». `view=flat` dibuja el mismo grafo como un plano por capa, uno al lado del otro — cómodo para compararlos.
- **`/draw/seq`** — un diagrama de secuencia habla de «quién actúa cuándo»; la arquitectura 3D habla de «quién está aguas arriba y quién aguas abajo» — uno es un eje de tiempo, el otro un eje de profundidad del flujo.

Más en la galería: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
