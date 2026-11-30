// 三维架构图:从 URL 渲一张 SVG 出来(自己看图用)
// 用法:node scripts/preview-arch3d.mjs <url 或 'demo'> <out.svg>
import { writeFileSync } from 'node:fs';
import { sceneFromUrl, renderArch3d } from '../dist/source.js';

const DEMO =
  'n=cf;cloud;CloudFront;CDN;r0c0;aws:cloudfront' +
  '&n=s3;db;S3;Static assets' +
  '&n=igw;cloud;Internet Gateway' +
  '&n=alb;cloud;ALB;HTTPS 443' +
  '&n=api;be;API service;ECS Fargate' +
  '&n=lam;be;Lambda;Async' +
  '&n=rds;db;RDS;PostgreSQL' +
  '&n=redis;db;ElastiCache;Session' +
  '&e=igw;alb;Public' +
  '&e=cf;alb;Forward' +
  '&e=cf;s3;Static' +
  '&e=alb;api' +
  '&e=api;rds;Query' +
  '&e=api;redis;Cache' +
  '&e=api;lam;Async' +
  '&b=Public subnet;cf s3 igw alb' +
  '&b=Private subnet;api lam rds redis';

const arg = process.argv[2] ?? 'demo';
const out = process.argv[3] ?? '/tmp/arch3d.svg';
const qs = arg === 'demo' ? DEMO : arg;
const url = new URL(`https://x/draw/arch3d?${qs}`);
const svg = renderArch3d(sceneFromUrl(url));
writeFileSync(out, svg);
console.log('wrote', out, svg.length, 'bytes');
