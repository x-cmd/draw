---
x-title: "클라우드 구성 — 정말로 나가는 다섯 설계"
x-desc: "x-cmd/draw 전시입니다. 삼층 웹 앱, CI/CD 흐름, 데이터 흐름, 서버를 두지 않는 API, EKS 위의 마이크로서비스. 각각이 URL이고, 마디에 공급자 표지가 붙습니다."
x-sidebar: "클라우드 구성"
x-keywords: "클라우드 구성, AWS, Azure, GCP, 표지, 마이크로서비스, CI/CD, draw, 전시"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw 전시 클라우드 구성"
      inLanguage: "ko"
      about: "x-cmd/draw 14-cloud-architecture"
---

# 클라우드 구성 — 정말로 나가는 다섯 설계

구성도에서 어려운 것은 상자를 그리는 일이 아니라, **읽는 사람이 그 상자가 무엇인지 알아보게 하는 일**입니다. 그래서 마디는 표지를 답니다. 열린 서고 diagrams의 AWS / Azure / GCP 표지를 48×48로 줄여 SVG에 넣습니다. README에 붙이는 PNG에도 그것이 갑니다.

각각은 URL입니다.

## 1. 삼층 웹 앱 (AWS)

```text
https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;%E9%9D%99%E6%80%81%E8%B5%84%E6%BA%90;r0c1;aws:s3&n=igw;cloud;Internet%20Gateway;%E5%85%AC%E7%BD%91%E5%85%A5%E5%8F%A3;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS%20443;r1c0;aws:alb&n=api;be;API%20%E6%9C%8D%E5%8A%A1;ECS%20Fargate;r2c0;aws:ecs&n=lam;be;Lambda;%E5%BC%82%E6%AD%A5%E4%BB%BB%E5%8A%A1;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;%E4%BC%9A%E8%AF%9D%E7%BC%93%E5%AD%98;r3c1;aws:redis&e=igw;alb;%E5%85%AC%E7%BD%91&e=cf;alb;%E8%BD%AC%E5%8F%91&e=cf;s3;%E9%9D%99%E6%80%81&e=alb;api&e=api;rds;%E6%9F%A5%E8%AF%A2&e=api;redis;%E7%BC%93%E5%AD%98&e=api;lam;%E5%BC%82%E6%AD%A5&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis&title=Three-tier%20web%20app%20on%20AWS&w=760
```

[![AWS 위의 삼층 웹 앱](https://x-cmd.com/draw/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;%E9%9D%99%E6%80%81%E8%B5%84%E6%BA%90;r0c1;aws:s3&n=igw;cloud;Internet%20Gateway;%E5%85%AC%E7%BD%91%E5%85%A5%E5%8F%A3;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS%20443;r1c0;aws:alb&n=api;be;API%20%E6%9C%8D%E5%8A%A1;ECS%20Fargate;r2c0;aws:ecs&n=lam;be;Lambda;%E5%BC%82%E6%AD%A5%E4%BB%BB%E5%8A%A1;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;%E4%BC%9A%E8%AF%9D%E7%BC%93%E5%AD%98;r3c1;aws:redis&e=igw;alb;%E5%85%AC%E7%BD%91&e=cf;alb;%E8%BD%AC%E5%8F%91&e=cf;s3;%E9%9D%99%E6%80%81&e=alb;api&e=api;rds;%E6%9F%A5%E8%AF%A2&e=api;redis;%E7%BC%93%E5%AD%98&e=api;lam;%E5%BC%82%E6%AD%A5&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis&title=Three-tier%20web%20app%20on%20AWS&w=760)](https://x-cmd.com/draw/explore/arch2?n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront&n=s3;db;S3;%E9%9D%99%E6%80%81%E8%B5%84%E6%BA%90;r0c1;aws:s3&n=igw;cloud;Internet%20Gateway;%E5%85%AC%E7%BD%91%E5%85%A5%E5%8F%A3;r1c1;aws:igw&n=alb;cloud;ALB;HTTPS%20443;r1c0;aws:alb&n=api;be;API%20%E6%9C%8D%E5%8A%A1;ECS%20Fargate;r2c0;aws:ecs&n=lam;be;Lambda;%E5%BC%82%E6%AD%A5%E4%BB%BB%E5%8A%A1;r2c1;aws:lambda&n=rds;db;RDS;PostgreSQL;r3c0;aws:rds&n=redis;db;ElastiCache;%E4%BC%9A%E8%AF%9D%E7%BC%93%E5%AD%98;r3c1;aws:redis&e=igw;alb;%E5%85%AC%E7%BD%91&e=cf;alb;%E8%BD%AC%E5%8F%91&e=cf;s3;%E9%9D%99%E6%80%81&e=alb;api&e=api;rds;%E6%9F%A5%E8%AF%A2&e=api;redis;%E7%BC%93%E5%AD%98&e=api;lam;%E5%BC%82%E6%AD%A5&b=Public%20subnet;cf%20s3%20igw%20alb&b=Private%20subnet;api%20lam%20rds%20redis&title=Three-tier%20web%20app%20on%20AWS&w=760)

CloudFront / ALB / S3는 공개 쪽에, 서비스와 자료 저장은 비공개 쪽에 있습니다. 경계 틀이 그 구분입니다.

## 2. CI/CD 흐름

```text
https://x-cmd.com/draw/arch2?n=src;ext;GitHub;%E4%BB%A3%E7%A0%81%E4%BB%93%E5%BA%93;r0c0&n=build;be;CodeBuild;%E7%BC%96%E8%AF%91%20%2B%20%E6%B5%8B%E8%AF%95;r1c0;aws:codebuild&n=ecr;db;ECR;%E9%95%9C%E5%83%8F%E4%BB%93%E5%BA%93;r2c0;aws:ecr&n=ecs;be;ECS%20Fargate;%E8%B7%91%E5%AE%B9%E5%99%A8;r2c1;aws:ecs&n=pipe;be;CodePipeline;%E7%BC%96%E6%8E%92;r1c1;aws:codepipeline&n=cd;be;CodeDeploy;%E7%81%B0%E5%BA%A6%E5%8F%91%E5%B8%83;r3c1;aws:codedeploy&n=obs;be;CloudWatch;%E6%97%A5%E5%BF%97%E4%B8%8E%E5%91%8A%E8%AD%A6;r3c0;aws:cloudwatch&e=src;pipe;%E6%8F%90%E4%BA%A4%E8%A7%A6%E5%8F%91&e=pipe;build&e=build;ecr;%E6%8E%A8%E9%80%81%E9%95%9C%E5%83%8F&e=build;obs;%E6%97%A5%E5%BF%97&e=ecr;ecs;%E6%8B%89%E9%95%9C%E5%83%8F&e=ecs;cd;%E9%83%A8%E7%BD%B2&e=cd;obs;%E6%8C%87%E6%A0%87&b=Pipeline;pipe%20build%20ecr%20ecs%20cd&title=CI/CD%20pipeline%20on%20AWS&w=760
```

[![AWS 위의 CI/CD 흐름](https://x-cmd.com/draw/arch2?n=src;ext;GitHub;%E4%BB%A3%E7%A0%81%E4%BB%93%E5%BA%93;r0c0&n=build;be;CodeBuild;%E7%BC%96%E8%AF%91%20%2B%20%E6%B5%8B%E8%AF%95;r1c0;aws:codebuild&n=ecr;db;ECR;%E9%95%9C%E5%83%8F%E4%BB%93%E5%BA%93;r2c0;aws:ecr&n=ecs;be;ECS%20Fargate;%E8%B7%91%E5%AE%B9%E5%99%A8;r2c1;aws:ecs&n=pipe;be;CodePipeline;%E7%BC%96%E6%8E%92;r1c1;aws:codepipeline&n=cd;be;CodeDeploy;%E7%81%B0%E5%BA%A6%E5%8F%91%E5%B8%83;r3c1;aws:codedeploy&n=obs;be;CloudWatch;%E6%97%A5%E5%BF%97%E4%B8%8E%E5%91%8A%E8%AD%A6;r3c0;aws:cloudwatch&e=src;pipe;%E6%8F%90%E4%BA%A4%E8%A7%A6%E5%8F%91&e=pipe;build&e=build;ecr;%E6%8E%A8%E9%80%81%E9%95%9C%E5%83%8F&e=build;obs;%E6%97%A5%E5%BF%97&e=ecr;ecs;%E6%8B%89%E9%95%9C%E5%83%8F&e=ecs;cd;%E9%83%A8%E7%BD%B2&e=cd;obs;%E6%8C%87%E6%A0%87&b=Pipeline;pipe%20build%20ecr%20ecs%20cd&title=CI/CD%20pipeline%20on%20AWS&w=760)](https://x-cmd.com/draw/explore/arch2?n=src;ext;GitHub;%E4%BB%A3%E7%A0%81%E4%BB%93%E5%BA%93;r0c0&n=build;be;CodeBuild;%E7%BC%96%E8%AF%91%20%2B%20%E6%B5%8B%E8%AF%95;r1c0;aws:codebuild&n=ecr;db;ECR;%E9%95%9C%E5%83%8F%E4%BB%93%E5%BA%93;r2c0;aws:ecr&n=ecs;be;ECS%20Fargate;%E8%B7%91%E5%AE%B9%E5%99%A8;r2c1;aws:ecs&n=pipe;be;CodePipeline;%E7%BC%96%E6%8E%92;r1c1;aws:codepipeline&n=cd;be;CodeDeploy;%E7%81%B0%E5%BA%A6%E5%8F%91%E5%B8%83;r3c1;aws:codedeploy&n=obs;be;CloudWatch;%E6%97%A5%E5%BF%97%E4%B8%8E%E5%91%8A%E8%AD%A6;r3c0;aws:cloudwatch&e=src;pipe;%E6%8F%90%E4%BA%A4%E8%A7%A6%E5%8F%91&e=pipe;build&e=build;ecr;%E6%8E%A8%E9%80%81%E9%95%9C%E5%83%8F&e=build;obs;%E6%97%A5%E5%BF%97&e=ecr;ecs;%E6%8B%89%E9%95%9C%E5%83%8F&e=ecs;cd;%E9%83%A8%E7%BD%B2&e=cd;obs;%E6%8C%87%E6%A0%87&b=Pipeline;pipe%20build%20ecr%20ecs%20cd&title=CI/CD%20pipeline%20on%20AWS&w=760)

제출에서 카나리 배포까지, 각 단계의 결과가 변 위에 있습니다.

## 3. 데이터 흐름: S3에서 QuickSight로

```text
https://x-cmd.com/draw/arch2?n=raw;db;S3;%E5%8E%9F%E5%A7%8B%E6%95%B0%E6%8D%AE;r0c0;aws:s3&n=crawl;be;Glue%20Crawler;%E5%85%83%E6%95%B0%E6%8D%AE;r1c0;aws:glue&n=etl;be;Glue%20ETL;%E6%B8%85%E6%B4%97%20%2B%20%E5%BB%BA%E6%A8%A1;r1c1;aws:glue&n=rs;db;Redshift;%E6%95%B0%E6%8D%AE%E4%BB%93%E5%BA%93;r2c0;aws:redshift&n=qs;fe;QuickSight;%E7%9C%8B%E6%9D%BF;r2c1;aws:quicksight&n=ath;be;Athena;%E5%8D%B3%E5%B8%AD%E6%9F%A5%E8%AF%A2;r3c1;aws:athena&e=raw;crawl;%E6%AF%8F%E6%97%A5%E6%89%AB%E6%8F%8F&e=crawl;etl;%E5%BB%BA%E8%A1%A8&e=etl;rs;%E5%85%A5%E4%BB%93&e=rs;qs;%E5%BB%BA%E6%A8%A1&e=rs;ath;%E8%81%94%E9%82%A6%E6%9F%A5%E8%AF%A2&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs&title=Data%20pipeline:%20S3%20to%20QuickSight&w=760
```

[![데이터 흐름: S3에서 QuickSight로](https://x-cmd.com/draw/arch2?n=raw;db;S3;%E5%8E%9F%E5%A7%8B%E6%95%B0%E6%8D%AE;r0c0;aws:s3&n=crawl;be;Glue%20Crawler;%E5%85%83%E6%95%B0%E6%8D%AE;r1c0;aws:glue&n=etl;be;Glue%20ETL;%E6%B8%85%E6%B4%97%20%2B%20%E5%BB%BA%E6%A8%A1;r1c1;aws:glue&n=rs;db;Redshift;%E6%95%B0%E6%8D%AE%E4%BB%93%E5%BA%93;r2c0;aws:redshift&n=qs;fe;QuickSight;%E7%9C%8B%E6%9D%BF;r2c1;aws:quicksight&n=ath;be;Athena;%E5%8D%B3%E5%B8%AD%E6%9F%A5%E8%AF%A2;r3c1;aws:athena&e=raw;crawl;%E6%AF%8F%E6%97%A5%E6%89%AB%E6%8F%8F&e=crawl;etl;%E5%BB%BA%E8%A1%A8&e=etl;rs;%E5%85%A5%E4%BB%93&e=rs;qs;%E5%BB%BA%E6%A8%A1&e=rs;ath;%E8%81%94%E9%82%A6%E6%9F%A5%E8%AF%A2&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs&title=Data%20pipeline:%20S3%20to%20QuickSight&w=760)](https://x-cmd.com/draw/explore/arch2?n=raw;db;S3;%E5%8E%9F%E5%A7%8B%E6%95%B0%E6%8D%AE;r0c0;aws:s3&n=crawl;be;Glue%20Crawler;%E5%85%83%E6%95%B0%E6%8D%AE;r1c0;aws:glue&n=etl;be;Glue%20ETL;%E6%B8%85%E6%B4%97%20%2B%20%E5%BB%BA%E6%A8%A1;r1c1;aws:glue&n=rs;db;Redshift;%E6%95%B0%E6%8D%AE%E4%BB%93%E5%BA%93;r2c0;aws:redshift&n=qs;fe;QuickSight;%E7%9C%8B%E6%9D%BF;r2c1;aws:quicksight&n=ath;be;Athena;%E5%8D%B3%E5%B8%AD%E6%9F%A5%E8%AF%A2;r3c1;aws:athena&e=raw;crawl;%E6%AF%8F%E6%97%A5%E6%89%AB%E6%8F%8F&e=crawl;etl;%E5%BB%BA%E8%A1%A8&e=etl;rs;%E5%85%A5%E4%BB%93&e=rs;qs;%E5%BB%BA%E6%A8%A1&e=rs;ath;%E8%81%94%E9%82%A6%E6%9F%A5%E8%AF%A2&b=Lake;raw%20crawl&b=Warehouse;etl%20rs%20ath%20qs&title=Data%20pipeline:%20S3%20to%20QuickSight&w=760)

호수와 창고는 서로 다른 경계입니다. 자료가 어디에 닿는지 바로 보입니다.

## 4. 서버를 두지 않는 API

```text
https://x-cmd.com/draw/arch2?n=gw;cloud;API%20Gateway;REST%20%E5%85%A5%E5%8F%A3;r0c0;aws:apigw&n=fn;be;Lambda;%E4%B8%9A%E5%8A%A1%E9%80%BB%E8%BE%91;r1c0;aws:lambda&n=ddb;db;DynamoDB;%E6%95%B0%E6%8D%AE%E8%A1%A8;r2c0;aws:dynamodb&n=sqs;bus;SQS;%E5%BC%82%E6%AD%A5%E9%98%9F%E5%88%97;r2c1;aws:sqs&n=iam;sec;IAM;%E6%9C%80%E5%B0%8F%E6%9D%83%E9%99%90;r0c1;aws:iam&n=cog;be;CloudWatch;%E6%8C%87%E6%A0%87%E4%B8%8E%E5%91%8A%E8%AD%A6;r3c0;aws:cloudwatch&e=gw;fn;%E5%90%8C%E6%AD%A5%E8%B0%83%E7%94%A8&e=gw;sqs;%E5%BC%82%E6%AD%A5%E5%85%A5%E9%98%9F&e=fn;ddb;%E8%AF%BB%E5%86%99&e=sqs;fn;%E6%B6%88%E8%B4%B9&e=iam;fn;%E6%8E%88%E6%9D%83&e=fn;cog;%E5%9F%8B%E7%82%B9&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb&title=Serverless%20API&w=760
```

[![서버를 두지 않는 API](https://x-cmd.com/draw/arch2?n=gw;cloud;API%20Gateway;REST%20%E5%85%A5%E5%8F%A3;r0c0;aws:apigw&n=fn;be;Lambda;%E4%B8%9A%E5%8A%A1%E9%80%BB%E8%BE%91;r1c0;aws:lambda&n=ddb;db;DynamoDB;%E6%95%B0%E6%8D%AE%E8%A1%A8;r2c0;aws:dynamodb&n=sqs;bus;SQS;%E5%BC%82%E6%AD%A5%E9%98%9F%E5%88%97;r2c1;aws:sqs&n=iam;sec;IAM;%E6%9C%80%E5%B0%8F%E6%9D%83%E9%99%90;r0c1;aws:iam&n=cog;be;CloudWatch;%E6%8C%87%E6%A0%87%E4%B8%8E%E5%91%8A%E8%AD%A6;r3c0;aws:cloudwatch&e=gw;fn;%E5%90%8C%E6%AD%A5%E8%B0%83%E7%94%A8&e=gw;sqs;%E5%BC%82%E6%AD%A5%E5%85%A5%E9%98%9F&e=fn;ddb;%E8%AF%BB%E5%86%99&e=sqs;fn;%E6%B6%88%E8%B4%B9&e=iam;fn;%E6%8E%88%E6%9D%83&e=fn;cog;%E5%9F%8B%E7%82%B9&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb&title=Serverless%20API&w=760)](https://x-cmd.com/draw/explore/arch2?n=gw;cloud;API%20Gateway;REST%20%E5%85%A5%E5%8F%A3;r0c0;aws:apigw&n=fn;be;Lambda;%E4%B8%9A%E5%8A%A1%E9%80%BB%E8%BE%91;r1c0;aws:lambda&n=ddb;db;DynamoDB;%E6%95%B0%E6%8D%AE%E8%A1%A8;r2c0;aws:dynamodb&n=sqs;bus;SQS;%E5%BC%82%E6%AD%A5%E9%98%9F%E5%88%97;r2c1;aws:sqs&n=iam;sec;IAM;%E6%9C%80%E5%B0%8F%E6%9D%83%E9%99%90;r0c1;aws:iam&n=cog;be;CloudWatch;%E6%8C%87%E6%A0%87%E4%B8%8E%E5%91%8A%E8%AD%A6;r3c0;aws:cloudwatch&e=gw;fn;%E5%90%8C%E6%AD%A5%E8%B0%83%E7%94%A8&e=gw;sqs;%E5%BC%82%E6%AD%A5%E5%85%A5%E9%98%9F&e=fn;ddb;%E8%AF%BB%E5%86%99&e=sqs;fn;%E6%B6%88%E8%B4%B9&e=iam;fn;%E6%8E%88%E6%9D%83&e=fn;cog;%E5%9F%8B%E7%82%B9&b=Edge;gw%20iam&b=Compute;fn%20sqs&b=Data;ddb&title=Serverless%20API&w=760)

입구, 계산, 자료, 각각 하나의 경계입니다.

## 5. EKS 위의 마이크로서비스

```text
https://x-cmd.com/draw/arch2?n=dns;cloud;Route%2053;%E5%9F%9F%E5%90%8D;r0c0;aws:route53&n=elb;cloud;NLB;%E5%85%A5%E5%8F%A3;r1c0;aws:nlb&n=eks;be;EKS;%E6%8E%A7%E5%88%B6%E9%9D%A2;r2c0;aws:eks&n=svc1;be;orders;%E8%AE%A2%E5%8D%95%E6%9C%8D%E5%8A%A1;r3c0&n=svc2;be;billing;%E8%AE%A1%E8%B4%B9%E6%9C%8D%E5%8A%A1;r3c1&n=es;db;OpenSearch;%E6%97%A5%E5%BF%97%E6%A3%80%E7%B4%A2;r4c1;aws:opensearch&n=s3;db;S3;%E9%9D%99%E6%80%81%E8%B5%84%E6%BA%90;r4c0;aws:s3&e=dns;elb;%E8%A7%A3%E6%9E%90&e=elb;eks&e=eks;svc1&e=eks;svc2&e=svc2;es;%E5%86%99%E6%97%A5%E5%BF%97&e=svc1;s3;%E8%AF%BB%E8%B5%84%E6%BA%90&b=Cluster;eks%20svc1%20svc2%20es&title=Microservices%20on%20EKS&w=760
```

[![EKS 위의 마이크로서비스](https://x-cmd.com/draw/arch2?n=dns;cloud;Route%2053;%E5%9F%9F%E5%90%8D;r0c0;aws:route53&n=elb;cloud;NLB;%E5%85%A5%E5%8F%A3;r1c0;aws:nlb&n=eks;be;EKS;%E6%8E%A7%E5%88%B6%E9%9D%A2;r2c0;aws:eks&n=svc1;be;orders;%E8%AE%A2%E5%8D%95%E6%9C%8D%E5%8A%A1;r3c0&n=svc2;be;billing;%E8%AE%A1%E8%B4%B9%E6%9C%8D%E5%8A%A1;r3c1&n=es;db;OpenSearch;%E6%97%A5%E5%BF%97%E6%A3%80%E7%B4%A2;r4c1;aws:opensearch&n=s3;db;S3;%E9%9D%99%E6%80%81%E8%B5%84%E6%BA%90;r4c0;aws:s3&e=dns;elb;%E8%A7%A3%E6%9E%90&e=elb;eks&e=eks;svc1&e=eks;svc2&e=svc2;es;%E5%86%99%E6%97%A5%E5%BF%97&e=svc1;s3;%E8%AF%BB%E8%B5%84%E6%BA%90&b=Cluster;eks%20svc1%20svc2%20es&title=Microservices%20on%20EKS&w=760)](https://x-cmd.com/draw/explore/arch2?n=dns;cloud;Route%2053;%E5%9F%9F%E5%90%8D;r0c0;aws:route53&n=elb;cloud;NLB;%E5%85%A5%E5%8F%A3;r1c0;aws:nlb&n=eks;be;EKS;%E6%8E%A7%E5%88%B6%E9%9D%A2;r2c0;aws:eks&n=svc1;be;orders;%E8%AE%A2%E5%8D%95%E6%9C%8D%E5%8A%A1;r3c0&n=svc2;be;billing;%E8%AE%A1%E8%B4%B9%E6%9C%8D%E5%8A%A1;r3c1&n=es;db;OpenSearch;%E6%97%A5%E5%BF%97%E6%A3%80%E7%B4%A2;r4c1;aws:opensearch&n=s3;db;S3;%E9%9D%99%E6%80%81%E8%B5%84%E6%BA%90;r4c0;aws:s3&e=dns;elb;%E8%A7%A3%E6%9E%90&e=elb;eks&e=eks;svc1&e=eks;svc2&e=svc2;es;%E5%86%99%E6%97%A5%E5%BF%97&e=svc1;s3;%E8%AF%BB%E8%B5%84%E6%BA%90&b=Cluster;eks%20svc1%20svc2%20es&title=Microservices%20on%20EKS&w=760)

---

## 이 다섯이 말하는 것

- **표지는 내용이고, 장식이 아닙니다.** 없으면 글만 읽습니다. 있으면 「이것은 Lambda」와 「이것은 ECS」가 한눈에 옵니다.
- **경계는 묶음입니다.** 구분, VPC, 환경은 `b=`로 그리고, 파선 상자를 손으로 그리지 않습니다.
- **변 위의 말은 관계입니다.** 「이미지를 받기」, 「공개」, 「대기열에 넣기」. 읽는 사람이 찾는 것은 이것입니다.
