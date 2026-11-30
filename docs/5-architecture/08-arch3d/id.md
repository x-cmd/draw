---
x-title: Arsitektur 3D — sumbu tinggi adalah “aliran berakhir di mana”
x-desc: 'Arsitektur 3D x-cmd/draw (`/draw/arch3d`): tata bahasa `n=`/`e=`/`b=` yang sama dengan arch2, digambar sebagai adegan 3D yang bisa diputar. Sumbu tinggi adalah kedalaman aliran — sumber di atas, muara di bawah, lapisan dihitung dari sisi. Parameter: `view=flat` untuk versi datar, `bstyle=`/`planes=`/`aux=` untuk garis bantu.'
x-sidebar: arsitektur 3D
x-keywords: 'diagram arsitektur 3D, diagram isometrik, draw, svg, arch3d, arsitektur'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'arsitektur 3D draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 08-arch3d'
---

# Arsitektur 3D — sumbu tinggi adalah “aliran berakhir di mana”

`/draw/arch3d` adalah saudara 3D dari `/draw/arch2`: simpul `n=`, sisi `e=`, dan kelompok `b=` yang sama, tetapi gambarnya adalah **adegan 3D isometrik** — setiap simpul berupa ubin persegi, ikon di atas ubin, label di bawahnya.

Perbedaan besar dari versi datar adalah **sumbu tinggi**. Ini bukan hiasan: ia menunjukkan ke mana aliran berakhir. Mesin mengambil setiap komponen terhubung, memutus siklus, dan menelusuri jalur terpanjang: sumber (hanya sisi keluar) mengambang di atas (SOURCE), muara (hanya sisi masuk) duduk di bawah (SINK), dan yang lain tetap di tengah (MID). Ditumpuk, diagram terbaca sebagai “permintaan masuk dari mana dan mendarat di mana”.

SVG statis adalah satu pandangan isometrik dari kamera bawaan; di [halaman explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) Anda dapat memutar adegan yang sama dengan tetikus.

## Parameter

| parameter | arti |
| --- | --- |
| `n=` | simpul: `id;type;label[;sub][;pos][;icon]` (jenis: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), dapat diulang |
| `e=` | sisi: `from;to[;label][;main\|dash]`, dapat diulang |
| `b=` | kelompok: `label;id id …`, dapat diulang |
| `view=flat` | lewati adegan 3D dan gambar versi datar (satu bidang per lapisan, berdampingan) |
| `bstyle=` | garis bantu kelompok: `plain` (bawaan, hanya lencana) / `tint` / `dash` |
| `planes=1` | gambar bidang setiap lapisan (mati secara bawaan) |
| `aux=1` | kisi lantai dan kerangka kelompok (mati secara bawaan) |

**Ruas posisi sebuah simpul diabaikan** pada versi 3D — lapisan diturunkan dari sisi, bukan diletakkan tangan; `r0c1` tidak berpengaruh. Ruas keenam `icon` bekerja: tulis `provider:name` (misalnya `aws:cloudfront`) dan ikon vendor yang cocok tergambar di ubin (kumpulan ikon dikirim bersama layanan).

## Contoh

### Tiga lapisan di AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · tiga lapisan di AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Titik masuk (`igw`, `cf`) terangkat ke lapisan atas dan penyimpanan data (`rds`, `redis`) tenggelam ke bawah — tanpa keterangan, arah permintaan terlihat sekilas.

### API nirserver

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API nirserver](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Alur data

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · alur data](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Batas

- **Posisi diabaikan.** Lapisan dihitung per komponen terhubung (siklus diputus, jalur terpanjang ditelusuri); untuk memindahkan simpul ke lapisan lain, ubah sisinya, bukan koordinat.
- **Gambar statis adalah satu pandangan tetap.** SVG selalu kamera isometrik bawaan; untuk memutar, pakai halaman explore (adegan yang sama diproyeksikan ulang dengan kamera yang dapat digerakkan).
- **Garis bantu semuanya mati secara bawaan.** `bstyle=`, `planes=`, dan `aux=` menggambar bingkai kelompok, bidang lapisan, dan kisi lantai — nyalakan hanya ketika gambar memang harus menjelaskan tata letaknya sendiri.
- **Setiap komponen terhubung berlapis sendiri.** Bila graf punya potongan yang terpisah, setiap potongan mendapat tumpukan sumber/tengah/muara sendiri — potongan-potongan itu tidak disejajarkan tingginya.

## Bedanya dengan jenis lain

- **`/draw/arch2`, `/draw/archmap`** — tata bahasa `n=`/`e=`/`b=` yang sama dalam 2D: kotak, lencana, jalur tegak lurus. Pakai versi datar untuk cetak dan isi dokumen; pakai versi 3D untuk menyajikan “aliran berakhir di mana”. `view=flat` menggambar graf yang sama sebagai satu bidang datar per lapisan, berdampingan — nyaman untuk membandingkan langsung.
- **`/draw/seq`** — diagram urutan berbicara tentang “siapa bertindak kapan”; arsitektur 3D berbicara tentang “siapa di hulu, siapa di hilir” — yang satu sumbu waktu, yang lain sumbu kedalaman aliran.

Lainnya di galeri: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
