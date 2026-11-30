---
x-title: 'Diagrama de arquitetura — você posiciona as células, o motor traça as linhas'
x-desc: 'Diagrama de arquitetura do x-cmd/draw (`/draw/archmap`). Nós numa grade, arestas traçadas pelo motor, grupos com fronteira. Parâmetros: `n=` nó (`id;type;label[;sub][;pos]`), `e=` aresta (`from;to[;label][;variant]`), `b=` fronteira (`label;id id`), `t=` estilo (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'diagrama de arquitetura'
x-keywords: 'diagrama de arquitetura, architecture diagram, draw, svg, topologia, desenho de sistemas, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagrama de arquitetura'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 01-archmap'
---

# Diagrama de arquitetura — você posiciona as células, o motor traça as linhas

Você dá nome às caixas e diz qual aponta para qual. O motor mede as caixas,
arruma as caixas na grade que você passou, traça as linhas em volta e desenha os
grupos de fronteira. Nada é posicionado na mão.

## Exemplos (o que você vê é o que a URL entrega; um clique abre a página interativa)

### Um aplicativo web de três camadas

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

A caixa `Data Layer` é uma **fronteira**: os dois nós citados nela ficam
enquadrados juntos, e dá para ver qual camada é de quem.

### O mesmo diagrama nos outros dois estilos

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` tira os preenchimentos e deixa o desenho em linha — o que aguenta uma
fotocópia. `soft` (abaixo) é a versão em tons pastel:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Uma topologia Kubernetes com uma fronteira de espaço de nomes

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `n=` | um nó: `id;type;label[;sublabel][;position]` — um por nó | — |
| `e=` | uma aresta: `from;to[;label][;variant]` | — |
| `b=` | uma fronteira: `label;id id …` | — |
| `t=` | estilo: `base`, `mono` (desenho em linha) ou `soft` (tons pastel) | `base` |
| `grid=` | força a grade a 1–12 colunas | automático |
| `title=` | título do diagrama | — |
| `w=` / `h=` | largura mínima / altura mínima | tamanho natural |
| `v=` | congela a resposta numa versão | a mais recente |

## 2. Uma cara mais nova: `/draw/arch2`

O mesmo modelo de URL (`n=` / `e=` / `b=`), outra cara — os tipos de nó ganham
cor, cada nó carrega um selo de tipo e o diagrama termina com uma legenda:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` não muda e continua no mesmo lugar; `/draw/arch2` é o que se
pega quando o diagrama vai ser mostrado. Na v2 as molduras de fronteira são
coloridas — a cor entra num terceiro campo opcional
(`b=AWS Region;cdn lb api;9`), ou o draw escolhe uma cor que os tipos de nó
não usam. Arestas que precisam contornar uma caixa ficam dentro da moldura a
que pertencem.

## 3. A linha do nó

```
n=id;type;label[;sublabel][;position]
```

- **id** — o nome usado em `e=` e `b=`. Letras, dígitos, ponto, hífen, sublinhado; não pode começar com dígito nem com pontuação.
- **type** — o que a caixa é; isso decide a cor e o ícone:

| tipo | é |
|---|---|
| `fe` | interface — navegador, aplicativo, tela |
| `be` | servidor — serviço, processo, API |
| `db` | banco de dados — Postgres, Redis, um armazenamento |
| `cloud` | nuvem ou serviço gerenciado |
| `ext` | sistema de fora — um terceiro |
| `sec` | segurança — autenticação, gateway, WAF |
| `bus` | barramento — fila, tópico, fluxo |
| `svc` | serviço genérico |

- **label** — o texto dentro da caixa.
- **sublabel** — a segunda linha, menor, opcional.
- **position** — para onde a caixa vai, opcional. Uma célula `r0c1` (linha 0, coluna 1) ou `r0c1w2` para cobrir duas colunas; ou pixels `p40,80` ou `p40,80,120x48` para uma caixa exata.

Sem posição, o motor arruma as caixas sozinho, na ordem que você deu
(`/draw/arch2` faz melhor: dispõe o grafo em camadas — ordenadas pela
dependência, poucos cruzamentos — veja
[URLs de diagrama](../../1-overview/06-diagram-urls/en.md)).

## 4. A linha da aresta

```
e=from;to[;label][;variant]
```

- **from** / **to** — ids de nó. Os dois têm de existir.
- **label** — texto na linha.
- **variant** — `main` para a linha do fluxo principal, `dash` para uma secundária.

## 5. A linha da fronteira

```
b=label;id id …
```

Tudo o que vem depois do ponto e vírgula fica enquadrado junto sob esse nome.
Uma fronteira sem membros é um 400.

## 6. Pegadinhas

- **Uma aresta só pode apontar para um nó que existe** — um id escrito errado é um 400, não uma linha que some em silêncio.
- **Um `n=` por nó.** Ids repetidos são um 400; cada caixa precisa do próprio id.
- **Uma fronteira lista os membros por id**, separados por espaço — ela não cria os nós.
- **Posições são células da grade, não pixels**, a menos que se escreva a forma `p`. Um nó sem posição é arrumado pelo motor.
- **`grid=` define o número de colunas** (1–12) dos nós arrumados; nós com uma célula explícita ficam no lugar.
