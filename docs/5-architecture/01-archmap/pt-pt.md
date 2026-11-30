---
x-title: 'Diagrama de arquitetura — as células colocam-se, as linhas encaminha-as o motor'
x-desc: 'Diagrama de arquitetura do x-cmd/draw (`/draw/archmap`). Nós numa grelha, arestas encaminhadas pelo motor, grupos com fronteira. Parâmetros: `n=` nó (`id;type;label[;sub][;pos]`), `e=` aresta (`from;to[;label][;variant]`), `b=` fronteira (`label;id id`), `t=` estilo (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'diagrama de arquitetura'
x-keywords: 'diagrama de arquitetura, architecture diagram, draw, svg, topologia, conceção de sistemas, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagrama de arquitetura'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 01-archmap'
---

# Diagrama de arquitetura — as células colocam-se, as linhas encaminha-as o motor

Dá-se nome às caixas e indica-se qual aponta para qual. O motor mede as caixas,
dispõe-nas na grelha indicada, encaminha as linhas em redor e desenha os
grupos de fronteira. Nada é posicionado à mão.

## Exemplos (o que se vê é o que o URL entrega; um clique abre a página interativa)

### Uma aplicação web de três camadas

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

A caixa `Data Layer` é uma **fronteira**: os dois nós nela nomeados ficam
enquadrados em conjunto, e vê-se a que camada pertence cada um.

### O mesmo diagrama nos outros dois estilos

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` retira os preenchimentos e deixa o desenho a traço — o que sobrevive a
uma fotocópia. `soft` (abaixo) é a versão em tons suaves:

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

| parâmetro | significado | predefinição |
|---|---|---|
| `n=` | um nó: `id;type;label[;sublabel][;position]` — um por nó | — |
| `e=` | uma aresta: `from;to[;label][;variant]` | — |
| `b=` | uma fronteira: `label;id id …` | — |
| `t=` | estilo: `base`, `mono` (desenho a traço) ou `soft` (tons suaves) | `base` |
| `grid=` | força a grelha a 1–12 colunas | automático |
| `title=` | título do diagrama | — |
| `w=` / `h=` | largura mínima / altura mínima | tamanho natural |
| `v=` | fixa a resposta numa versão | a mais recente |

## 2. Uma face mais recente: `/draw/arch2`

O mesmo modelo de URL (`n=` / `e=` / `b=`), outra face — os tipos de nó
recebem cor, cada nó traz um distintivo de tipo e o diagrama termina com uma
legenda:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` não muda e permanece no seu lugar; `/draw/arch2` é a face a
usar quando o diagrama vai ser mostrado. Na v2 as molduras de fronteira são
coloridas — a cor indica-se num terceiro campo opcional
(`b=AWS Region;cdn lb api;9`), ou o draw escolhe uma cor que os tipos de nó
não utilizam. As arestas que têm de contornar uma caixa permanecem dentro da
moldura a que pertencem.

## 3. A linha do nó

```
n=id;type;label[;sublabel][;position]
```

- **id** — o nome utilizado em `e=` e `b=`. Letras, algarismos, ponto, hífen, sublinhado; não pode começar por algarismo nem por pontuação.
- **type** — o que a caixa é; isso decide a cor e o ícone:

| tipo | é |
|---|---|
| `fe` | interface — navegador, aplicação, ecrã |
| `be` | servidor — serviço, processo, API |
| `db` | base de dados — Postgres, Redis, um armazém |
| `cloud` | nuvem ou serviço gerido |
| `ext` | sistema externo — um terceiro |
| `sec` | segurança — autenticação, porta de ligação, WAF |
| `bus` | barramento — fila, tópico, fluxo |
| `svc` | serviço genérico |

- **label** — o texto dentro da caixa.
- **sublabel** — a segunda linha, mais pequena, opcional.
- **position** — para onde vai a caixa, opcional. Uma célula `r0c1` (linha 0, coluna 1) ou `r0c1w2` para abranger duas colunas; ou píxeis `p40,80` ou `p40,80,120x48` para uma caixa exata.

Sem posição, o motor dispõe as caixas por si, na ordem indicada (`/draw/arch2`
faz melhor: dispõe o grafo em camadas — ordenadas pela dependência, poucos
cruzamentos — ver
[URL dos diagramas](../../1-overview/06-diagram-urls/en.md)).

## 4. A linha da aresta

```
e=from;to[;label][;variant]
```

- **from** / **to** — identificadores de nó. Ambos têm de existir.
- **label** — texto na linha.
- **variant** — `main` para a linha do fluxo principal, `dash` para uma secundária.

## 5. A linha da fronteira

```
b=label;id id …
```

Tudo o que é nomeado depois do ponto e vírgula fica enquadrado em conjunto sob
esse nome. Uma fronteira sem membros é um 400.

## 6. Armadilhas

- **Uma aresta só pode apontar para um nó que exista** — um identificador mal escrito é um 400, não uma linha que desaparece em silêncio.
- **Um `n=` por nó.** Identificadores repetidos são um 400; cada caixa precisa do seu.
- **Uma fronteira enumera os membros por identificador**, separados por espaço — não cria os nós.
- **As posições são células da grelha, não píxeis**, salvo se se escrever a forma `p`. Um nó sem posição é disposto pelo motor.
- **`grid=` fixa o número de colunas** (1–12) dos nós dispostos; os nós com uma célula explícita mantêm o lugar.
