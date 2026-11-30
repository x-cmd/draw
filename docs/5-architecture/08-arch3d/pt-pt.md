---
x-title: Arquitetura tridimensional — o eixo da altura é “onde o fluxo acaba”
x-desc: 'Arquitetura tridimensional do x-cmd/draw (`/draw/arch3d`): a mesma gramática `n=`/`e=`/`b=` do arch2, desenhada como uma cena que se pode rodar. O eixo da altura é a profundidade do fluxo — origens no cimo, destinos em baixo, camadas calculadas a partir das arestas. Parâmetros: `view=flat` para a versão plana, `bstyle=`/`planes=`/`aux=` para as guias.'
x-sidebar: arquitetura tridimensional
x-keywords: 'diagrama de arquitectura tridimensional, diagrama isométrico, draw, svg, arch3d, arquitectura'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'arquitetura tridimensional do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 08-arch3d'
---

# Arquitetura tridimensional — o eixo da altura é “onde o fluxo acaba”

`/draw/arch3d` é o par tridimensional de `/draw/arch2`: os mesmos nós `n=`, arestas `e=` e grupos `b=`, mas a imagem é uma **cena tridimensional isométrica** — cada nó é uma placa quadrada, o ícone sobre a placa e a etiqueta por baixo.

A grande diferença face à versão plana é o **eixo da altura**. Não é ornamento: mostra onde o fluxo acaba. O motor toma cada componente conexa, parte os ciclos e percorre o caminho mais longo: as origens (apenas arestas de saída) ficam no cimo (SOURCE), os destinos (apenas arestas de entrada) assentam em baixo (SINK) e o resto permanece no meio (MID). Empilhado, o diagrama lê-se como “por onde o pedido entra e onde vai parar”.

O SVG estático é uma vista isométrica da câmara predefinida; na [página explore](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&e=gw;fn) roda-se a mesma cena com o rato.

## Parâmetros

| parâmetro | significado |
| --- | --- |
| `n=` | nó: `id;type;label[;sub][;pos][;icon]` (tipo: `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext`), repetível |
| `e=` | aresta: `from;to[;label][;main\|dash]`, repetível |
| `b=` | grupo: `label;id id …`, repetível |
| `view=flat` | saltar a cena tridimensional e desenhar a versão plana (um plano por camada, lado a lado) |
| `bstyle=` | guias do grupo: `plain` (predefinição, só o distintivo) / `tint` / `dash` |
| `planes=1` | desenhar o plano de cada camada (desligado por predefinição) |
| `aux=1` | grelha do chão e estruturas de arame dos grupos (desligadas por predefinição) |

**O campo de posição do nó é ignorado na versão tridimensional** — as camadas derivam das arestas, não de uma colocação à mão; `r0c1` não faz nada. O sexto campo `icon` resulta: escreve-se `provider:name` (por exemplo `aws:cloudfront`) e o ícone correspondente do fornecedor fica desenhado na placa (o conjunto de ícones segue com o serviço).

## Exemplos

### Três camadas na AWS

```text
https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis
```

[![3D · três camadas na AWS](https://x-cmd.com/draw/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)](https://x-cmd.com/draw/explore/arch3d?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;Static%20assets&n=igw;cloud;Internet%20Gateway&n=alb;cloud;ALB;HTTPS%20443&n=api;be;API%20service;ECS%20Fargate&n=lam;be;Lambda;Async&n=rds;db;RDS;PostgreSQL&n=redis;db;ElastiCache;Session&e=igw;alb;Public&e=cf;alb;Forward&e=cf;s3;Static&e=alb;api&e=api;rds;Query&e=api;redis;Cache&e=api;lam;Async&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis)

Os pontos de entrada (`igw`, `cf`) sobem à camada de cima e os armazéns de dados (`rds`, `redis`) descem — sem legenda, o sentido do pedido vê-se de imediato.

### API sem servidor

```text
https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb
```

[![3D · API sem servidor](https://x-cmd.com/draw/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)](https://x-cmd.com/draw/explore/arch3d?n=gw;cloud;API%20Gateway;REST%20entry&n=fn;be;Lambda;Business%20logic&n=ddb;db;DynamoDB;Items&n=sqs;bus;SQS;Async%20queue&n=iam;sec;IAM;Least%20privilege&n=cog;be;CloudWatch;Metrics&e=gw;fn;Sync&e=gw;sqs;Enqueue&e=fn;ddb;Read%20write&e=sqs;fn;Consume&e=iam;fn;Grant&e=fn;cog;Trace&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb)

### Conduta de dados

```text
https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs
```

[![3D · conduta de dados](https://x-cmd.com/draw/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)](https://x-cmd.com/draw/explore/arch3d?n=raw;db;S3;Raw&n=crawl;be;Glue;Crawler&n=etl;be;Glue%20ETL;Clean&n=rs;db;Redshift;Warehouse&n=qs;fe;QuickSight;Dashboard&n=ath;be;Athena;Ad-hoc&e=raw;crawl;Scan&e=crawl;etl;Tables&e=etl;rs;Load&e=rs;qs;Model&e=rs;ath;Query&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs)

## Limites

- **As posições são ignoradas.** As camadas calculam-se por componente conexa (ciclos partidos, caminho mais longo percorrido); para mudar um nó de camada, alteram-se as arestas, não uma coordenada.
- **A imagem estática é uma vista fixa.** O SVG é sempre a câmara isométrica predefinida; para rodar, usa-se a página explore (volta a projectar a mesma cena com uma câmara móvel).
- **As guias vêm desligadas por predefinição.** `bstyle=`, `planes=` e `aux=` desenham molduras de grupo, planos de camada e a grelha do chão — ligam-se só quando a imagem deve explicar o próprio arranjo.
- **Cada componente conexa empilha-se à parte.** Quando o grafo tem bocados desligados, cada um recebe a sua pilha origem/meio/destino — os bocados não ficam alinhados em altura.

## Em que difere dos outros tipos

- **`/draw/arch2`, `/draw/archmap`** — a mesma gramática `n=`/`e=`/`b=` em 2D: caixas, distintivos, encaminhamento ortogonal. A versão plana serve para impressão e para o corpo do documento; a tridimensional serve para mostrar “onde o fluxo acaba”. `view=flat` desenha o mesmo grafo como um plano por camada, lado a lado — cómodo para uma comparação directa.
- **`/draw/seq`** — um diagrama de sequência trata de “quem age quando”; a arquitetura tridimensional trata de “quem está a montante e quem está a jusante” — um é um eixo de tempo, o outro um eixo de profundidade do fluxo.

Mais na galeria: [/draw/demo/arch](https://x-cmd.com/draw/demo/arch).
