---
x-title: 'A era do código com IA — uma pessoa, o quadro inteiro'
x-desc: 'Vitrine do x-cmd/draw: o que quem constrói sozinho ou um time pequeno precisa para segurar o projeto inteiro enquanto o código chega rápido. A composição do código de um repositório e de um diff, a arquitetura, os arquivos que uma mudança tocou, a forma do trabalho — cada um é uma URL que você cola.'
x-sidebar: código com IA
x-keywords: 'código com IA, quem constrói sozinho, visão do projeto, composição do código, tokei, diagrama de arquitetura, vitrine draw, visão macro'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'vitrine draw da era do código com IA'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 11-ai-coding-era'
---

# A era do código com IA — uma pessoa, o quadro inteiro

O código chega rápido agora. Um agente escreve, você revisa, ele sai. O que se perde é a visão *macro*: ontem você escreveu trezentas linhas e a forma do projeto já não está na cabeça — e ninguém mais está segurando.

Ser ao mesmo tempo a pessoa da arquitetura, a de produto e a do projeto significa que o quadro precisa voltar para você. É para isso que existem os gráficos: não o código, a forma do código.

Cada figura abaixo é um projeto de verdade — o próprio draw — e cada uma é uma URL que você cola num issue, numa nota de versão ou num README.

## O projeto, num relance

### Do que ele é feito

A composição do repositório inteiro: código, comentários e linhas em branco por linguagem, com a contagem de arquivos como uma linha no próprio eixo (arquivos e linhas não são a mesma medida — um eixo só mentiria).

```text
https://x-cmd.com/draw/tokei?langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Code%20composition&w=760
```

[![Composição do código](https://x-cmd.com/draw/tokei?langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Code%20composition&w=760)](https://x-cmd.com/draw/explore/tokei?langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Code%20composition)

### Arquivos contra linhas

Os mesmos dados espalhados: quantos **arquivos** uma linguagem ocupa contra quantas **linhas**. Uma linguagem com muitas linhas em poucos arquivos é outra coisa que uma com o inverso — e isso só aparece quando os dois números ficam lado a lado.

```text
https://x-cmd.com/draw/tokei?layout=files&langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Files%20vs%20lines&w=760
```

[![Arquivos contra linhas](https://x-cmd.com/draw/tokei?layout=files&langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Files%20vs%20lines&w=760)](https://x-cmd.com/draw/explore/tokei?layout=files&langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Files%20vs%20lines)

## A forma do código

### Arquitetura

Onde as partes estão e quem chama quem. Este é o quadro que diz se o agente pôs a coisa nova na camada certa:

```text
https://x-cmd.com/draw/arch2?n=client;ext;Your%20app%20or%20CI;GET%20/draw%3Ftype%3D...;r0c0&n=worker;fe;Edge%20worker;src/index.ts%20%C2%B7%20fetch%20handler;r0c1&n=handler;be;handler.ts;route%20%E2%86%92%20respond;r1c1&n=specs;be;specs/;parse%20%2B%20validate;r2c0&n=store;db;store.ts;short%20links%20%E2%86%92%20Git%20repo;r2c1&n=render;be;render/;draw%20the%20SVG;r3c0&n=styles;be;styles/;skins%20%2B%20families;r4c0&n=png;be;png.ts;resvg%20%E2%86%92%20PNG;r4c2&e=client;worker;HTTPS&e=worker;handler;same%20core&e=handler;specs;spec&e=handler;store;short%20link&e=handler;render;render&e=render;styles;skin&e=render;png;format%3Dpng&b=Edge%20runtime%20%E2%80%94%20Cloudflare%20Worker;worker%20handler%20specs%20store%20render%20styles&title=Inside%20draw&w=760
```

[![Arquitetura](https://x-cmd.com/draw/arch2?n=client;ext;Your%20app%20or%20CI;GET%20/draw%3Ftype%3D...;r0c0&n=worker;fe;Edge%20worker;src/index.ts%20%C2%B7%20fetch%20handler;r0c1&n=handler;be;handler.ts;route%20%E2%86%92%20respond;r1c1&n=specs;be;specs/;parse%20%2B%20validate;r2c0&n=store;db;store.ts;short%20links%20%E2%86%92%20Git%20repo;r2c1&n=render;be;render/;draw%20the%20SVG;r3c0&n=styles;be;styles/;skins%20%2B%20families;r4c0&n=png;be;png.ts;resvg%20%E2%86%92%20PNG;r4c2&e=client;worker;HTTPS&e=worker;handler;same%20core&e=handler;specs;spec&e=handler;store;short%20link&e=handler;render;render&e=render;styles;skin&e=render;png;format%3Dpng&b=Edge%20runtime%20%E2%80%94%20Cloudflare%20Worker;worker%20handler%20specs%20store%20render%20styles&title=Inside%20draw&w=760)](https://x-cmd.com/draw/explore/arch2?n=client;ext;Your%20app%20or%20CI;GET%20/draw%3Ftype%3D...;r0c0&n=worker;fe;Edge%20worker;src/index.ts%20%C2%B7%20fetch%20handler;r0c1&n=handler;be;handler.ts;route%20%E2%86%92%20respond;r1c1&n=specs;be;specs/;parse%20%2B%20validate;r2c0&n=store;db;store.ts;short%20links%20%E2%86%92%20Git%20repo;r2c1&n=render;be;render/;draw%20the%20SVG;r3c0&n=styles;be;styles/;skins%20%2B%20families;r4c0&n=png;be;png.ts;resvg%20%E2%86%92%20PNG;r4c2&e=client;worker;HTTPS&e=worker;handler;same%20core&e=handler;specs;spec&e=handler;store;short%20link&e=handler;render;render&e=render;styles;skin&e=render;png;format%3Dpng&b=Edge%20runtime%20%E2%80%94%20Cloudflare%20Worker;worker%20handler%20specs%20store%20render%20styles&title=Inside%20draw&w=760)

### As pastas que importam

A árvore de módulos como mapa mental — o segundo nível do quadro, o que diz onde um arquivo novo pertence:

```text
https://x-cmd.com/draw/mindmap?n=draw/src/handler.ts&n=draw/src/render&n=draw/src/specs&n=draw/src/styles&n=draw/src/store.ts&n=draw/test&n=draw/docs&style=tree&title=Where%20the%20code%20lives&w=560
```

[![As pastas que importam](https://x-cmd.com/draw/mindmap?n=draw/src/handler.ts&n=draw/src/render&n=draw/src/specs&n=draw/src/styles&n=draw/src/store.ts&n=draw/test&n=draw/docs&style=tree&title=Where%20the%20code%20lives&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/handler.ts&n=draw/src/render&n=draw/src/specs&n=draw/src/styles&n=draw/src/store.ts&n=draw/test&n=draw/docs&style=tree&title=Where%20the%20code%20lives)

## Uma mudança, conferida

### O que o agente escreveu

A composição dos arquivos que uma mudança tocou — o incremento, não o repositório inteiro. Este é o quadro que responde se ele escreveu de novo trezentas linhas de comentários.

```text
https://x-cmd.com/draw/tokei?langs=TypeScript%3A1820%3A420%3A160%3A9%2CTypeScript%20tests%3A240%3A60%3A40%3A2&title=What%20the%20last%20PR%20touched&w=560
```

### Os arquivos que ele tocou

```text
https://x-cmd.com/draw/mindmap?n=draw/src/render/butterfly.ts&n=draw/src/render/tokei.ts&n=draw/src/specs/butterfly.ts&n=draw/test/butterfly.test.ts&n=draw/docs/2-data-charts/11-butterfly/en.md&style=tree&title=Files%20the%20last%20PR%20touched&w=560
```

[![Arquivos que o último PR tocou](https://x-cmd.com/draw/mindmap?n=draw/src/render/butterfly.ts&n=draw/src/render/tokei.ts&n=draw/src/specs/butterfly.ts&n=draw/test/butterfly.test.ts&n=draw/docs/2-data-charts/11-butterfly/en.md&style=tree&title=Files%20the%20last%20PR%20touched&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/render/butterfly.ts&n=draw/src/render/tokei.ts&n=draw/src/specs/butterfly.ts&n=draw/test/butterfly.test.ts&n=draw/docs/2-data-charts/11-butterfly/en.md&style=tree&title=Files%20the%20last%20PR%20touched)

## Para onde o projeto vai

### O plano

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Plano do sprint](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

### Onde uma mudança fica na vida do issue

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen&title=Issue%20life&w=560
```

[![Vida do issue](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen&title=Issue%20life&w=560)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen&title=Issue%20life)

## Qual gráfico responde a qual pergunta

| a pergunta | o gráfico |
| --- | --- |
| Do que este projeto é feito? | composição do código — `tokei` |
| Quantos arquivos contra quantas linhas? | arquivos contra linhas — `tokei?layout=files` |
| O que esta mudança tocou? | a composição do diff — `tokei` |
| Onde o código mora? | a árvore de módulos — `mindmap` |
| Como as partes se encaixam? | a arquitetura — `arch2` |
| O que acontece quando chega um pedido? | a sequência — `seq` |
| O que o sistema faz para quem? | os casos de uso — `uc` |
| Onde esta mudança está no plano? | o gantt — `gantt2` |
| Em que estado está este issue? | o ciclo de vida — `lifecycle` |
| Como os números se comparam? | a borboleta — `butterfly` |

Cada um deles é uma URL. Cole no issue, e a figura fica lá para quem ler em seguida — inclusive o agente que pega o trabalho.
