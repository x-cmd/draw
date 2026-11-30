---
x-title: 3B mimari — yükseklik ekseni “akışın vardığı yer”dir
x-desc: 'x-cmd/draw 3B mimarisi (`/draw/arch3d`): arch2 ile aynı `n=`/`e=`/`b=` dilbilgisi, döndürülebilir bir 3B sahne olarak çizilir. Yükseklik ekseni akış derinliğidir — kaynaklar üstte, kuyular altta, katmanlar kenarlardan hesaplanır. Parametreler: düz sürüm için `view=flat`, kılavuzlar için `bstyle=`/`planes=`/`aux=`.'
x-sidebar: 3B mimari
x-keywords: '3B mimari diyagramı, izometrik diyagram, draw, svg, arch3d, mimari'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 3B mimarisi'
      inLanguage: 'tr'
      about: 'x-cmd/draw 08-arch3d'
---

# 3B mimari — yükseklik ekseni “akışın vardığı yer”dir

`/draw/arch3d`, `/draw/arch2` öğesinin üç boyutlu kardeşidir: aynı `n=` düğümleri, `e=` kenarları ve `b=` grupları, ama resim **izometrik bir 3B sahne**dir — her düğüm kare bir karo, simge karonun üstünde, etiket altında.

Düz sürümden büyük fark **yükseklik eksenidir**. Süs değildir: akışın vardığı yeri gösterir. Motor her bağlı bileşeni alır, döngüleri keser ve en uzun yolu yürür: kaynaklar (yalnızca çıkan kenarlar) üste yüzer (SOURCE), kuyular (yalnızca giren kenarlar) alta oturur (SINK), geri kalan ortada kalır (MID). Üst üste binince diyagram “istek nereden girer, nereye düşer” diye okunur.

Durağan SVG, varsayılan kameradan tek bir izometrik görünümdür; [explore sayfasında](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) aynı sahneyi fareyle döndürebilirsiniz.

## Parametreler

| parametre | anlam |
| --- | --- |
| `n=` | düğüm: `id;type;label[;sub][;pos][;icon]` (tür: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), yinelenebilir |
| `e=` | kenar: `from;to[;label][;main\|dash]`, yinelenebilir |
| `b=` | grup: `label;id id …`, yinelenebilir |
| `view=flat` | 3B sahneyi atlayıp düz sürümü çizin (katman başına bir düzlem, yan yana) |
| `bstyle=` | grup kılavuzları: `plain` (varsayılan, yalnız rozet) / `tint` / `dash` |
| `planes=1` | her katmanın düzlemini çiz (varsayılan kapalı) |
| `aux=1` | taban ızgarası ve grup tel kafesleri (varsayılan kapalı) |

**Düğümün konum alanı 3B sürümde yok sayılır** — katmanlar elle yerleşimden değil kenarlardan çıkar; `r0c1` hiçbir şey yapmaz. Altıncı alan `icon` çalışır: `provider:name` yazın (örneğin `aws:cloudfront`), eşleşen satıcı simgesi karonun üstüne çizilir (simge takımı hizmetle birlikte gelir).

## Örnekler

### AWS üzerinde üç katman

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3B · AWS üzerinde üç katman](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Giriş noktaları (`igw`, `cf`) en üst katmana yükselir, veri depoları (`rds`, `redis`) alta iner — açıklama gerekmez, isteğin yönü bir bakışta görünür.

### Sunucusuz API

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3B · sunucusuz API](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Veri hattı

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3B · veri hattı](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Sınırlar

- **Konumlar yok sayılır.** Katmanlar her bağlı bileşen için hesaplanır (döngüler kesilir, en uzun yol yürünür); bir düğümü başka kata taşımak için kenarları değiştirin, bir koordinatı değil.
- **Durağan görüntü tek sabit görünümdür.** SVG her zaman varsayılan izometrik kameradır; döndürmek için explore sayfasını kullanın (aynı sahneyi hareketli kamerayla yeniden izdüşürür).
- **Kılavuzlar varsayılan olarak kapalıdır.** `bstyle=`, `planes=` ve `aux=` grup çerçevelerini, katman düzlemlerini ve taban ızgarasını çizer — yalnızca resim yerleşimin kendisini anlatacaksa açın.
- **Her bağlı bileşen kendi başına katmanlanır.** Grafta kopuk parçalar varsa her parça kendi kaynak/orta/kuyu yığınını alır — parçalar yükseklikte hizalanmaz.

## Diğer türlerden farkı

- **`/draw/arch2`, `/draw/archmap`** — aynı `n=`/`e=`/`b=` dilbilgisi 2B olarak: kutular, rozetler, dikey yönlendirme. Baskı ve belge gövdesi için düz sürümü, “akışın vardığı yeri” göstermek için 3B sürümü kullanın. `view=flat` aynı grafı katman başına bir düz düzlem olarak yan yana çizer — doğrudan karşılaştırmak için elverişlidir.
- **`/draw/seq`** — bir sıra diyagramı “kim ne zaman eyler”i anlatır; 3B mimari “kim yukarı akışta, kim aşağı akışta”yı anlatır — biri zaman ekseni, öteki akış derinliği eksenidir.

Galeride daha fazlası: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
