---
x-title: 3차원 아키텍처 — 높이 축은 “흐름이 어디에 닿나”
x-desc: 'x-cmd/draw 3차원 아키텍처(`/draw/arch3d`). arch2와 같은 `n=`/`e=`/`b=` 문법을 돌릴 수 있는 3D 장면으로 그립니다. 높이 축은 흐름의 깊이입니다. 원천은 위, 싱크는 아래, 층은 변에서 자동으로 나뉩니다. 매개변수는 평면판 `view=flat`, 보조선 `bstyle=`/`planes=`/`aux=`입니다.'
x-sidebar: 3차원 아키텍처
x-keywords: '3차원 아키텍처 다이어그램, 등각 다이어그램, draw, svg, arch3d, 아키텍처'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 3차원 아키텍처'
      inLanguage: 'ko'
      about: 'x-cmd/draw 08-arch3d'
---

# 3차원 아키텍처 — 높이 축은 “흐름이 어디에 닿나”

`/draw/arch3d` 는 `/draw/arch2` 의 3차원 짝입니다. 노드 `n=`, 변 `e=`, 묶음 `b=` 는 같고, 그림만 **등각 3D 장면**이에요. 노드마다 정사각 판이고, 아이콘은 판 위, 라벨은 판 아래입니다.

평면판과 가장 다른 점은 **높이 축**이에요. 장식이 아닙니다. 흐름이 어디에 닿는지를 보여 줘요. 엔진은 연결 성분마다 순환을 끊고 가장 긴 경로를 걷습니다. 나가는 변만 있는 원천은 맨 위(SOURCE), 들어오는 변만 있는 싱크는 맨 아래(SINK), 나머지는 가운데(MID)에 머뭅니다. 쌓이면 “요청이 어디서 들어와 어디에 떨어지는가”로 읽혀요.

정적 SVG 는 기본 카메라의 등각 한 장입니다. [explore 페이지](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn)에서 같은 장면을 마우스로 돌릴 수 있어요.

## 매개변수

| 매개변수 | 의미 |
| --- | --- |
| `n=` | 노드: `id;type;label[;sub][;pos][;icon]` (유형: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), 반복 가능 |
| `e=` | 변: `from;to[;label][;main\|dash]`, 반복 가능 |
| `b=` | 묶음: `label;id id …`, 반복 가능 |
| `view=flat` | 3D 장면을 건너뛰고 평면판을 그립니다(층마다 평면 한 장, 나란히) |
| `bstyle=` | 묶음 보조선: `plain`(기본, 배지만) / `tint` / `dash` |
| `planes=1` | 각 층의 평면을 그립니다(기본은 끔) |
| `aux=1` | 바닥 격자와 묶음 와이어프레임(기본은 끔) |

**노드의 위치 칸은 3차원판에서 무시됩니다** — 층은 변에서 나오고, 손으로 놓지 않아요. `r0c1` 은 아무 일도 하지 않습니다. 여섯째 칸 `icon` 은 동작해요. `provider:name`(예: `aws:cloudfront`)이라고 쓰면 맞는 공급자 아이콘이 판 위에 그려집니다(아이콘 묶음은 서비스와 함께 배포됩니다).

## 예

### AWS 의 세 층

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · AWS 의 세 층](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

입구(`igw`, `cf`)는 맨 위 층으로 올라가고 데이터 저장소(`rds`, `redis`)는 맨 아래로 가라앉아요. 설명 없이도 요청의 방향이 한눈에 보입니다.

### 서버리스 API

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · 서버리스 API](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### 데이터 파이프라인

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · 데이터 파이프라인](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## 한계

- **위치는 무시됩니다.** 층은 연결 성분마다 계산됩니다(순환을 끊고, 가장 긴 경로를 걷습니다). 노드를 다른 층으로 옮기려면 좌표가 아니라 변을 바꾸세요.
- **정적 이미지는 고정된 한 장입니다.** SVG 는 언제나 기본 등각 카메라예요. 돌리려면 explore 페이지를 쓰세요(같은 장면을 움직일 수 있는 카메라로 다시 투영합니다).
- **보조선은 기본으로 모두 꺼져 있어요.** `bstyle=`, `planes=`, `aux=` 는 묶음 틀, 층 평면, 바닥 격자를 그립니다. 배치 자체를 설명할 때만 켜세요.
- **연결 성분마다 따로 층을 쌓습니다.** 그래프에 서로 떨어진 조각이 있으면, 조각마다 원천/가운데/싱크 더미를 가져요. 조각끼리 높이는 맞추지 않습니다.

## 다른 종류와의 차이

- **`/draw/arch2`, `/draw/archmap`** — 같은 `n=`/`e=`/`b=` 문법을 2D 로 그립니다. 상자, 배지, 직교 배선이에요. 인쇄와 문서 본문에는 평면판을, “흐름이 어디에 닿나”를 보여줄 때는 3차원판을 쓰세요. `view=flat` 은 같은 그래프를 층마다 평면 한 장으로 나란히 그리므로 바로 비교하기 좋아요.
- **`/draw/seq`** — 시퀀스 다이어그램은 “누가 언제 움직이나”이고, 3차원 아키텍처는 “누가 상류이고 누가 하류인가”예요. 하나는 시간 축, 다른 하나는 흐름 깊이의 축입니다.

갤러리에 더 있습니다: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
