---
x-title: Trojrozměrná architektura — výšková osa je „kam tok doputuje“
x-desc: 'Trojrozměrná architektura x-cmd/draw (`/draw/arch3d`): stejná gramatika `n=`/`e=`/`b=` jako arch2, nakreslená jako otočná 3D scéna. Výšková osa je hloubka toku — zdroje nahoře, ústí dole, vrstvy se počítají z hran. Parametry: `view=flat` pro plochou verzi, `bstyle=`/`planes=`/`aux=` pro vodítka.'
x-sidebar: trojrozměrná architektura
x-keywords: 'trojrozměrná architektura, izometrický diagram, draw, svg, arch3d, architektura'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'trojrozměrná architektura draw'
      inLanguage: 'cs'
      about: 'x-cmd/draw 08-arch3d'
---

# Trojrozměrná architektura — výšková osa je „kam tok doputuje“

`/draw/arch3d` je trojrozměrný sourozenec `/draw/arch2`: stejné uzly `n=`, hrany `e=` a skupiny `b=`, ale obrázek je **izometrická 3D scéna** — každý uzel je čtvercová deska, ikona na desce a popisek pod ní.

Velký rozdíl proti ploché verzi je **výšková osa**. Není to ozdoba: ukazuje, kam tok doputuje. Engine vezme každou souvislou komponentu, rozbije cykly a projde nejdelší cestu: zdroje (jen výstupní hrany) plavou nahoře (SOURCE), ústí (jen vstupní hrany) sedí dole (SINK) a všechno ostatní zůstává uprostřed (MID). Naskládaný diagram se čte jako „odkud požadavek přichází a kam dopadne“.

Statické SVG je jeden izometrický pohled z výchozí kamery; na [stránce explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) můžete stejnou scénu otáčet myší.

## Parametry

| parametr | význam |
| --- | --- |
| `n=` | uzel: `id;type;label[;sub][;pos][;icon]` (typ: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), opakovatelný |
| `e=` | hrana: `from;to[;label][;main\|dash]`, opakovatelná |
| `b=` | skupina: `label;id id …`, opakovatelná |
| `view=flat` | přeskočit 3D scénu a vykreslit plochou verzi (jedna rovina na vrstvu, vedle sebe) |
| `bstyle=` | vodítka skupiny: `plain` (výchozí, jen odznak) / `tint` / `dash` |
| `planes=1` | nakreslit rovinu každé vrstvy (ve výchozím stavu vypnuto) |
| `aux=1` | podlahová mřížka a drátěné modely skupin (ve výchozím stavu vypnuto) |

**Pole pozice uzlu se ve 3D verzi ignoruje** — vrstvy se odvozují z hran, ne ručním umístěním; `r0c1` nic neudělá. Šesté pole `icon` funguje: napište `provider:name` (např. `aws:cloudfront`) a na desku se nakreslí odpovídající ikona dodavatele (sada ikon se dodává se službou).

## Příklady

### Tři vrstvy na AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · tři vrstvy na AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Vstupní body (`igw`, `cf`) se zvednou do nejvyšší vrstvy a úložiště dat (`rds`, `redis`) klesnou dolů — bez popisku je směr požadavku vidět na první pohled.

### Bezserverové API

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · bezserverové API](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Datový řetězec

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · datový řetězec](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Meze

- **Pozice se ignorují.** Vrstvy se počítají pro každou souvislou komponentu (cykly se rozbijí, projde se nejdelší cesta); chcete-li uzel přesunout do jiné vrstvy, změňte hrany, ne souřadnici.
- **Statický obrázek je jeden pevný pohled.** SVG je vždy výchozí izometrická kamera; pro otáčení použijte stránku explore (stejnou scénu promítne znovu s pohyblivou kamerou).
- **Vodítka jsou ve výchozím stavu vypnutá.** `bstyle=`, `planes=` a `aux=` kreslí rámy skupin, roviny vrstev a podlahovou mřížku — zapněte je, jen když má obrázek vysvětlovat samotné rozložení.
- **Každá souvislá komponenta se vrství sama.** Když má graf nespojené kusy, každý kus dostane vlastní stoh zdroj/střed/ústí — kusy nejsou ve výšce zarovnané.

## Čím se liší od ostatních druhů

- **`/draw/arch2`, `/draw/archmap`** — stejná gramatika `n=`/`e=`/`b=` ve 2D: rámečky, odznaky, ortogonální vedení. Plochou verzi berte pro tisk a do těla dokumentu; trojrozměrnou, když chcete ukázat „kam tok doputuje“. `view=flat` vykreslí stejný graf jako jednu plochou rovinu na vrstvu, vedle sebe — hodí se k přímému srovnání.
- **`/draw/seq`** — sekvenční diagram je o tom, „kdo kdy jedná“; trojrozměrná architektura je o tom, „kdo je proti proudu a kdo po proudu“ — jedna je časová osa, druhá osa hloubky toku.

Další v galerii: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
