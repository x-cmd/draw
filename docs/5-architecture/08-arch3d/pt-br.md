---
x-title: Arquitetura 3D — o eixo de altura é “onde o fluxo vai parar”
x-desc: 'Arquitetura 3D do x-cmd/draw (`/draw/arch3d`): a mesma gramática `n=`/`e=`/`b=` do arch2, desenhada como uma cena 3D que você pode girar. O eixo de altura é a profundidade do fluxo — fontes no topo, sumidouros embaixo, camadas calculadas pelas arestas. Parâmetros: `view=flat` para a versão plana, `bstyle=`/`planes=`/`aux=` para as guias.'
x-sidebar: arquitetura 3D
x-keywords: 'diagrama de arquitetura 3D, diagrama isométrico, draw, svg, arch3d, arquitetura'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'arquitetura 3D do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 08-arch3d'
---

# Arquitetura 3D — o eixo de altura é “onde o fluxo vai parar”

`/draw/arch3d` é o irmão tridimensional de `/draw/arch2`: os mesmos nós `n=`, arestas `e=` e grupos `b=`, mas a figura é uma **cena 3D isométrica** — cada nó é uma placa quadrada, o ícone em cima da placa e o rótulo embaixo.

A grande diferença em relação à versão plana é o **eixo de altura**. Não é enfeite: mostra onde o fluxo vai parar. O motor pega cada componente conexo, quebra os ciclos e percorre o caminho mais longo: as fontes (só arestas de saída) flutuam no topo (SOURCE), os sumidouros (só arestas de entrada) ficam embaixo (SINK) e o resto permanece no meio (MID). Empilhado, o diagrama se lê como “de onde a requisição entra e onde ela cai”.

O SVG estático é uma vista isométrica da câmera padrão; na [página explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) você gira a mesma cena com o mouse.

## Parâmetros

| parâmetro | significado |
| --- | --- |
| `n=` | nó: `id;type;label[;sub][;pos][;icon]` (tipo: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), repetível |
| `e=` | aresta: `from;to[;label][;main\|dash]`, repetível |
| `b=` | grupo: `label;id id …`, repetível |
| `view=flat` | pular a cena 3D e desenhar a versão plana (um plano por camada, lado a lado) |
| `bstyle=` | guias do grupo: `plain` (padrão, só o distintivo) / `tint` / `dash` |
| `planes=1` | desenhar o plano de cada camada (desligado por padrão) |
| `aux=1` | grade do chão e aramados dos grupos (desligados por padrão) |

**O campo de posição do nó é ignorado na versão 3D** — as camadas saem das arestas, não de um posicionamento manual; `r0c1` não faz nada. O sexto campo `icon` funciona: escreva `provider:name` (por exemplo `aws:cloudfront`) e o ícone correspondente do fornecedor é desenhado na placa (o conjunto de ícones vem com o serviço).

## Exemplos

### Três camadas na AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · três camadas na AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Os pontos de entrada (`igw`, `cf`) sobem para a camada de cima e os depósitos de dados (`rds`, `redis`) descem — sem legenda, a direção da requisição aparece de relance.

### API sem servidor

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API sem servidor](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Pipeline de dados

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · pipeline de dados](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Limites

- **As posições são ignoradas.** As camadas são calculadas por componente conexo (ciclos quebrados, caminho mais longo percorrido); para mover um nó de camada, mude as arestas, não uma coordenada.
- **A imagem estática é uma vista fixa.** O SVG é sempre a câmera isométrica padrão; para girar, use a página explore (ela reprojeta a mesma cena com uma câmera móvel).
- **As guias começam desligadas.** `bstyle=`, `planes=` e `aux=` desenham molduras de grupo, planos de camada e a grade do chão — ligue só quando a figura precisar explicar o próprio arranjo.
- **Cada componente conexo se empilha sozinho.** Se o grafo tem pedaços desconectados, cada um ganha a própria pilha fonte/meio/sumidouro — os pedaços não ficam alinhados na altura.

## Como difere dos outros tipos

- **`/draw/arch2`, `/draw/archmap`** — a mesma gramática `n=`/`e=`/`b=` em 2D: caixas, distintivos, roteamento ortogonal. Use a versão plana para impressão e para o corpo do documento; use a 3D para mostrar “onde o fluxo vai parar”. `view=flat` desenha o mesmo grafo como um plano por camada, lado a lado — útil para comparar direto.
- **`/draw/seq`** — um diagrama de sequência fala de “quem age quando”; a arquitetura 3D fala de “quem está a montante e quem está a jusante” — um é eixo de tempo, o outro eixo de profundidade do fluxo.

Mais na galeria: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
