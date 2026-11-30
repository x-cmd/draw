---
x-title: 'Architettura 3D — l''asse dell''altezza è «dove finisce il flusso»'
x-desc: 'Architettura 3D di x-cmd/draw (`/draw/arch3d`): la stessa grammatica `n=`/`e=`/`b=` di arch2, disegnata come una scena 3D ruotabile. L''asse dell''altezza è la profondità del flusso — le sorgenti in alto, i pozzi in basso, i livelli calcolati dagli archi. Parametri: `view=flat` per la versione piatta, `bstyle=`/`planes=`/`aux=` per le guide.'
x-sidebar: architettura 3D
x-keywords: 'diagramma di architettura 3D, diagramma isometrico, draw, svg, arch3d, architettura'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'architettura 3D di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 08-arch3d'
---

# Architettura 3D — l'asse dell'altezza è «dove finisce il flusso»

`/draw/arch3d` è il fratello 3D di `/draw/arch2`: gli stessi nodi `n=`, archi `e=` e gruppi `b=`, ma l'immagine è una **scena 3D isometrica** — ogni nodo è una mattonella quadrata, l'icona sulla mattonella, l'etichetta sotto.

La grande differenza rispetto alla versione piatta è l'**asse dell'altezza**. Non è decorazione: mostra dove finisce il flusso. Il motore prende ogni componente connessa, spezza i cicli e percorre il cammino più lungo: le sorgenti (solo archi in uscita) galleggiano in alto (SOURCE), i pozzi (solo archi in entrata) stanno in basso (SINK) e tutto il resto resta in mezzo (MID). Impilato, il diagramma si legge come «da dove entra una richiesta e dove atterra».

L'SVG statico è una vista isometrica della camera predefinita; sulla [pagina explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) potete ruotare la stessa scena con il mouse.

## Parametri

| parametro | significato |
| --- | --- |
| `n=` | nodo: `id;type;label[;sub][;pos][;icon]` (tipo: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), ripetibile |
| `e=` | arco: `from;to[;label][;main\|dash]`, ripetibile |
| `b=` | gruppo: `label;id id …`, ripetibile |
| `view=flat` | saltare la scena 3D e disegnare la versione piatta (un piano per livello, affiancati) |
| `bstyle=` | guide di gruppo: `plain` (predefinito, solo il badge) / `tint` / `dash` |
| `planes=1` | disegnare il piano di ogni livello (spento in modo predefinito) |
| `aux=1` | griglia del pavimento e fili di gruppo (spenti in modo predefinito) |

**Il campo posizione di un nodo viene ignorato** nella versione 3D — i livelli derivano dagli archi, non da un posizionamento a mano; `r0c1` non fa nulla. Il sesto campo `icon` funziona: scrivete `provider:name` (per esempio `aws:cloudfront`) e l'icona del fornitore corrispondente viene disegnata sulla mattonella (il corredo di icone viaggia con il servizio).

## Esempi

### Tre livelli su AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · tre livelli su AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

I punti di ingresso (`igw`, `cf`) salgono al livello più alto e gli archivi dati (`rds`, `redis`) scendono in fondo — senza didascalia, la direzione della richiesta si vede a colpo d'occhio.

### API serverless

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API serverless](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Pipeline di dati

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · pipeline di dati](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Limiti

- **Le posizioni sono ignorate.** I livelli si calcolano per componente connessa (cicli spezzati, cammino più lungo percorso); per spostare un nodo su un altro livello, cambiate gli archi, non una coordinata.
- **L'immagine statica è una vista fissa.** L'SVG è sempre la camera isometrica predefinita; per ruotare, usate la pagina explore (riproietta la stessa scena con una camera mobile).
- **Le guide sono tutte spente in modo predefinito.** `bstyle=`, `planes=` e `aux=` disegnano cornici di gruppo, piani di livello e la griglia del pavimento — accendetele solo quando l'immagine deve spiegare la disposizione stessa.
- **Ogni componente connessa si livella da sola.** Se il grafo ha pezzi scollegati, ogni pezzo riceve la propria pila sorgente/mezzo/pozzo — i pezzi non sono allineati in altezza.

## In che cosa differisce dagli altri tipi

- **`/draw/arch2`, `/draw/archmap`** — la stessa grammatica `n=`/`e=`/`b=` in 2D: riquadri, badge, instradamento ortogonale. Usate la versione piatta per la stampa e per il corpo di un documento; la 3D per presentare «dove finisce il flusso». `view=flat` disegna lo stesso grafo come un piano per livello, affiancati — comodo per un confronto diretto.
- **`/draw/seq`** — un diagramma di sequenza parla di «chi agisce quando»; l'architettura 3D parla di «chi sta a monte e chi a valle» — uno è un asse del tempo, l'altro un asse di profondità del flusso.

Altro nella galleria: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
