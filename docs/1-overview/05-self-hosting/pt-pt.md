---
x-title: 'alojamento próprio do draw — publicação única na Cloudflare / servidor Node local'
x-desc: 'Execute o seu x-cmd/draw: publicação única no Cloudflare Workers (setup.sh), wrangler dev, ou um servidor Node local sem dependências; armazenamento de ligações curtas (DATA_REPO/GITHUB_TOKEN), BASE_PATH e domínios personalizados incluídos.'
x-sidebar: alojamento próprio
x-keywords: 'draw, autoalojado, cloudflare, workers, wrangler, node, setup'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'alojamento próprio do draw'
      inLanguage: 'pt-PT'
      about: 'alojamento próprio do x-cmd/draw'
---

# alojamento próprio do draw

Um núcleo de desenho, três formas de publicar — escolha qualquer uma.

## 1. Cloudflare Workers (recomendado; o escalão gratuito chega)

```sh
curl -fsSL https://raw.githubusercontent.com/x-cmd/draw/main/scripts/setup.sh | bash
```

O script: clona o repositório → início de sessão do wrangler no navegador → publica → teste de fumo → imprime o seu URL `*.workers.dev`. Todo o desenho GET (13 tipos, todos os estilos) funciona de imediato. Já clonou? Execute `npm run setup` dentro do repositório (salta a clonagem).

- O prefixo do caminho adapta-se sozinho: a raiz do workers.dev e uma sub-rota `/draw` funcionam sem alterar código; ou fixe-o com a variável `BASE_PATH`
- Domínio personalizado: consola → Workers → Settings → Domains & Routes
- No Windows, execute sob WSL ou Git Bash
- Desenvolvimento local: `npm run dev` (wrangler dev)

## 2. Servidor Node local

```sh
git clone https://github.com/x-cmd/draw && cd draw && npm install
npm run serve        # http://localhost:8787/draw (demo page included)
```

Variáveis de ambiente: `PORT` (predefinição 8787) · `BASE_PATH` · `DATA_REPO`/`DATA_BRANCH`/`GITHUB_TOKEN` (defina para ativar ligações curtas de POST; sem elas, degrada com elegância). O Deno também funciona: `deno task serve`.

## 3. Ativar ligações curtas (POST /draw)

Não vem ativo em publicações próprias — as chamadas devolvem uma mensagem de "not configured". Para ativar:

1. Crie um repositório público de dados (os dados da ligação curta são públicos — não guarde dados sensíveis)
2. Defina `DATA_REPO=owner/name` nas vars do wrangler.jsonc (`DATA_BRANCH` é opcional, predefinição main)
3. `npx wrangler secret put GITHUB_TOKEN` (PAT de granularidade fina, Contents: write apenas nesse repositório)
4. Volte a publicar

Os dados ficam em `charts/<hash>.json` — endereçados pelo conteúdo, nunca expiram; as leituras passam pelo raw (sem token), a quota só se gasta na criação.

## 4. Biblioteca embebida (sem publicação)

Não quer serviço nenhum? `npm install @x-cmd/draw` ou `jsr:@x-cmd/draw`, e depois `draw(params)` desenha de forma síncrona — veja o [arranque rápido](../02-quick-start/en.md).
