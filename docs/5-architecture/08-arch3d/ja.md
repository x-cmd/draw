---
x-title: 三次元アーキテクチャ — 高さ軸は「流れがどこへ着くか」
x-desc: 'x-cmd/draw の三次元アーキテクチャ（`/draw/arch3d`）。arch2 と同じ `n=`/`e=`/`b=` の文法を、回転できる 3D シーンとして描きます。高さ軸は流れの深さです。源は上、汇は下、層は辺から自動で決まります。パラメータは、平面版の `view=flat`、補助線の `bstyle=`/`planes=`/`aux=` です。'
x-sidebar: 三次元アーキテクチャ
x-keywords: '三次元アーキテクチャ図, 等角図, draw, svg, arch3d, アーキテクチャ'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw の三次元アーキテクチャ'
      inLanguage: 'ja'
      about: 'x-cmd/draw 08-arch3d'
---

# 三次元アーキテクチャ — 高さ軸は「流れがどこへ着くか」

`/draw/arch3d` は `/draw/arch2` の三次元版です。ノード `n=`、辺 `e=`、グループ `b=` は同じで、絵だけが**等角の 3D シーン**になります。各ノードは正方形の板で、アイコンは板の上、ラベルは板の下です。

平面版との大きな違いは**高さ軸**です。飾りではありません。流れがどこへ着くかを示します。エンジンは連結成分ごとに環を切って最長経路をたどります。出る辺だけを持つ源は最上段（SOURCE）、入る辺だけを持つ汇は最下段（SINK）、それ以外は中段（MID）です。積み上がると、「リクエストはどこから入り、どこへ落ちるか」が読める図になります。

静的な SVG は既定カメラの等角の一枚です。[explore ページ](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn)では、同じシーンをマウスで回せます。

## パラメータ

| パラメータ | 意味 |
| --- | --- |
| `n=` | ノード: `id;type;label[;sub][;pos][;icon]`（型: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`）、繰り返し可 |
| `e=` | 辺: `from;to[;label][;main\|dash]`、繰り返し可 |
| `b=` | グループ: `label;id id …`、繰り返し可 |
| `view=flat` | 3D シーンを出さず、平面版を描く（段ごとに一枚の平面を横に並べる） |
| `bstyle=` | グループの補助線: `plain`（既定、札だけ）/ `tint` / `dash` |
| `planes=1` | 各段の平面を描く（既定では描かない） |
| `aux=1` | 床の格子とグループのワイヤフレーム（既定では描かない） |

**ノードの位置欄は三次元版では効きません** — 段は辺から決まり、手で置くものではありません。`r0c1` を書いても無視されます。六番目の欄 `icon` は効きます。`provider:name`（例: `aws:cloudfront`）と書くと、対応するベンダーのアイコンが板に載ります（アイコン一式はサービスに同梱です）。

## 例

### AWS の三段

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · AWS の三段](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

入口（`igw`、`cf`）は最上段へ持ち上げられ、データ（`rds`、`redis`）は一番下へ沈みます。説明がなくても、リクエストの向きは一目で分かります。

### サーバーレス API

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · サーバーレス API](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### データパイプライン

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · データパイプライン](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## 制限

- **位置は無視されます。** 段は連結成分ごとに計算されます（環を切り、最長経路をたどる）。ノードを別の段へ移すには、座標ではなく辺を変えてください。
- **静的な画像は固定の一枚です。** SVG は常に既定の等角カメラです。回すには explore ページを使います（同じシーンを、動かせるカメラで投影し直します）。
- **補助線は既定ではすべてオフです。** `bstyle=`、`planes=`、`aux=` はグループ枠、段の平面、床の格子を描きます。配置そのものを説明したいときだけオンにしてください。
- **連結成分はそれぞれ独立に層を作ります。** グラフに離れた塊がいくつかあるとき、塊ごとに源・中・汇の三段を持ちます。塊どうしの高さは揃いません。

## ほかの図種との違い

- **`/draw/arch2`、`/draw/archmap`** — 同じ `n=`/`e=`/`b=` を平面で描きます。箱、バッジ、直交の配線です。印刷や文書の本文には平面版を、「流れがどこへ着くか」を見せるには三次元版を使います。`view=flat` は同じグラフを段ごとの平面図として横に並べるので、見比べに向きます。
- **`/draw/seq`** — シーケンス図は「誰がいつ動くか」、三次元アーキテクチャは「誰が上流で誰が下流か」です。一方は時間軸、もう一方は流れの深さの軸です。

ギャラリーにはほかにもあります: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch)。
