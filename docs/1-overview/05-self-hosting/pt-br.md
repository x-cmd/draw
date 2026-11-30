---
x-title: 'hospedagem própria do draw — deploy único na Cloudflare / servidor Node local'
x-desc: 'Rode o seu x-cmd/draw: deploy único no Cloudflare Workers (setup.sh), wrangler dev, ou um servidor Node local sem dependências; armazenamento de links curtos (DATA_REPO/GITHUB_TOKEN), BASE_PATH e domínios personalizados inclusos.'
x-sidebar: hospedagem própria
x-keywords: 'draw, auto-hospedado, cloudflare, workers, wrangler, node, setup'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'hospedagem própria do draw'
      inLanguage: 'pt-BR'
      about: 'hospedagem própria do x-cmd/draw'
---

# hospedagem própria do draw

Um núcleo de renderização, três formas de implantar — escolha qualquer uma.

## 1. Cloudflare Workers (recomendado; o plano gratuito funciona)

```sh
curl -fsSL https://raw.githubusercontent.com/x-cmd/draw/main/scripts/setup.sh | bash
```

O script: clona o repositório → login do wrangler no navegador → faz o deploy → teste de fumaça → imprime a sua URL `*.workers.dev`. Todo o render GET (13 tipos, todos os estilos) funciona na hora. Já clonou? Rode `npm run setup` dentro do repositório (pula o clone).

- O prefixo de caminho se adapta sozinho: a raiz do workers.dev e uma sub-rota `/draw` funcionam sem mudar código; ou fixe com a variável `BASE_PATH`
- Domínio personalizado: painel → Workers → Settings → Domains & Routes
- No Windows, rode no WSL ou no Git Bash
- Desenvolvimento local: `npm run dev` (wrangler dev)

## 2. Servidor Node local

```sh
git clone https://github.com/x-cmd/draw && cd draw && npm install
npm run serve        # http://localhost:8787/draw (demo page included)
```

Variáveis de ambiente: `PORT` (padrão 8787) · `BASE_PATH` · `DATA_REPO`/`DATA_BRANCH`/`GITHUB_TOKEN` (defina para ligar links curtos de POST; sem elas, degrada com elegância). Deno também funciona: `deno task serve`.

## 3. Ligando links curtos (POST /draw)

Não vem ligado em deploys próprios — as chamadas devolvem uma mensagem de "not configured". Para ligar:

1. Crie um repositório público de dados (os dados do link curto são públicos — não guarde dado sensível)
2. Defina `DATA_REPO=owner/name` nas vars do wrangler.jsonc (`DATA_BRANCH` é opcional, padrão main)
3. `npx wrangler secret put GITHUB_TOKEN` (PAT de granularidade fina, Contents: write só nesse repositório)
4. Faça o deploy de novo

Os dados ficam em `charts/<hash>.json` — endereçados pelo conteúdo, nunca expiram; as leituras vão pelo raw (sem token), a cota só é gasta na criação.

## 4. Biblioteca embutida (sem deploy)

Não quer serviço nenhum? `npm install @x-cmd/draw` ou `jsr:@x-cmd/draw`, depois `draw(params)` renderiza de forma síncrona — veja o [início rápido](../02-quick-start/en.md).
