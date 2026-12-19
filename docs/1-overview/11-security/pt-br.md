---
x-title: 'Onde ficam as defesas — dados, URLs e requisições de saída'
x-desc: 'O draw coloca o gráfico inteiro na URL, então a URL é o conteúdo. Por isso as defesas não são sobre "bloquear ataques", e sim sobre três lugares: onde strings são coladas no HTML, onde uma URL chega à navegação e onde buscamos algo em nome do usuário. Esta página lista o trabalho já feito e o transforma em uma checklist para a próxima vez que uma saída for adicionada.'
x-sidebar: 'Onde ficam as defesas'
x-keywords: 'segurança, defesa, xss, ssrf, escape, codificação, csp, referrer, privacidade, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Onde ficam as defesas — dados, URLs e requisições de saída'
      inLanguage: 'pt-BR'
      about: 'Onde o x-cmd/draw concentra seu esforço de segurança: inserção no HTML, URLs que chegam à navegação e requisições de saída em nome do usuário'
---

# Onde ficam as defesas — dados, URLs e requisições de saída

---

## 0. A única coisa a lembrar: **a URL são os dados**

Um link do draw carrega o **gráfico inteiro** (`?d=<o JSON completo do gráfico>` / `?tpl=<modelo>&d=<sua alteração>`)
⇒ **o link é o conteúdo** ⇒ e isso tem consequências:

| Consequência | O que fazemos |
|---|---|
| Enviar o link é enviar o conteúdo | Tudo o que sai é **codificado com percent-encoding** (hub#239) — a forma legível fica no editor, para uma pessoa |
| Um script de terceiros na página pode ler o gráfico inteiro | **Nenhum script de terceiros em páginas cuja URL carrega dados** (anúncios contam ⇒ nada de anúncios nas páginas do editor) |
| Um link que cai em um log ou em uma linha de analytics é conteúdo no sistema de outra pessoa | Telemetria e logs de erro registram **o caminho e a categoria, nunca a query** |

Tudo o que vem abaixo decorre desse único fato.

## 1. Onde strings são coladas no HTML

As páginas são montadas por concatenação de strings (`views/*.html` tem os slots, o lado TypeScript os preenche)
⇒ **um slot sem escape é uma injeção**.

**A regra: tudo o que o usuário nos dá passa por `esc()` antes de chegar ao HTML.**

- Um único escapador, seguro tanto em contexto de texto quanto de atributo: `&` `<` `>` `"` `'`
- Atributos sempre usam aspas duplas, então não podem ser fechados
- "Fornecido pelo usuário" abrange: títulos, subtítulos, nomes de séries, nomes de categorias, valores, comandos de terminal, texto de anotações, nomes de legenda — **qualquer coisa que possa chegar em uma URL**

**Os buracos que já encontramos** (todos registrados em [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- A página do terminal colava a query crua em `value="…"` ⇒ um único `"` fechava o atributo e anexava um manipulador de evento
- A página de anotações colava um blob JSON em um `<div>` ⇒ o JSON **não** faz escape de `<` nem de `/` ⇒ `</div><script>` fechava o div
- Os **nomes de séries / nomes de categorias / valores** do editor de gráficos iam para `innerHTML` sem escape
- Os campos `start` / `end` do cartão gantt foram esquecidos, enquanto todos os outros campos da mesma função tinham escape

⇒ **A lição**: com o escape feito no ponto de chamada, o próximo slot é o que será esquecido
⇒ portanto **adicionar um slot é uma revisão de segurança** (a checklist está na seção 8).

## 2. Onde uma URL chega à navegação

Um endereço fornecido pelo usuário vai parar em `href` / `src` / `location` / `window.open`
⇒ **a regra: só `http:` e `https:` são permitidos.**

- `javascript:` / `data:` / `vbscript:` são recusados
  (`new URL('javascript:alert(1)')` *aceita* todos eles ⇒ não verificar é não se defender)
- Verificado uma vez no servidor e outra no navegador antes de chegar a um `href` ⇒ defesa em profundidade

**E o ponto mais profundo**: qualquer script de terceiros na página pode ler `location.href` — a URL inteira
⇒ **nenhum script de terceiros em páginas cuja URL carrega dados** (muito mais forte do que uma política de referrer).

## 3. Onde buscamos algo em nome do usuário

Alguns endpoints buscam um arquivo para o usuário (`?src=<um link para um arquivo>`) ⇒ isso é **uma requisição que fazemos por ele**
⇒ **a regra: lista de protocolos permitidos + verificação de faixa de endereços + nova verificação a cada salto + timeout + limite de tamanho.**

| Barreira | Como |
|---|---|
| Protocolo | Só `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` nunca chegam tão longe |
| Endereço | Avaliado **pela faixa de endereços**, não por prefixo de string ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10` e IPv6 mapeado de IPv4 |
| Redirecionamentos | **Não são seguidos automaticamente** ⇒ nós mesmos os seguimos ⇒ **cada salto é verificado de novo** ⇒ uma URL pública que redireciona com 302 para `169.254.169.254` continua sendo recusada |
| Tempo | Um timeout ⇒ um upstream lento não consegue travar a página |
| Tamanho | O corpo baixado tem limite ⇒ 1 MB |

Essa implementação fica na **biblioteca**, então o Worker do site e a camada HTTP da biblioteca compartilham **uma única** cópia.

## 4. Barreiras de tamanho e formato

Renderizar é o trabalho caro ⇒ ele tem barreiras:

| Barreira | Exemplo |
|---|---|
| Tamanho dos parâmetros | `?d=` 16000 caracteres · `?m=` (mermaid) 6000 · QR 1000 · spec baixada 1 MB · corpo da requisição 64 KB |
| Tamanho do canvas | Limitado a 200–1600 × 140–1200 ⇒ não dá para usá-lo como amplificador |
| Tempo | Requisições de saída têm timeout |

## 5. Cache

Um erro de cache significa **mostrar o gráfico de uma pessoa para outra**, então:

- **A chave de cache contém a query inteira** ⇒ dois `?d=` diferentes nunca se misturam
- **Endereçamento por conteúdo mais verificação de integridade** ⇒ um arquivo adulterado deixa de bater com a sua impressão digital ⇒ é recusado
- **O cache negativo está explicitamente desligado** ⇒ um hash inválido não pode ser "aquecido", e um soluço de rate limit não pode ser congelado
- **Respostas autenticadas nunca entram em cache público** ⇒ `no-store` + `Vary: Authorization`

## 6. Autenticação e privacidade

| | O que fazemos |
|---|---|
| Autenticação | **Delegada inteiramente ao hub** ⇒ nenhuma comparação de senha local, nenhum segredo fixo no código |
| Cookies | **Nenhum** ⇒ sem fixação de sessão, sem necessidade de token CSRF |
| Telemetria | Só a **categoria** (página/render/PNG/tipo de gráfico) e o código de status ⇒ sem query, sem IP, sem user agent, sem cookie |
| Logs de erro | O stack vai para o log do servidor; o cliente só recebe `internal error (ref <rid>)` ⇒ sem stack, sem caminhos internos ⇒ e **a query não é registrada** |
| Terceiros | Nenhum script de terceiros em páginas com dados; o `Referer` do script de anúncios é `no-referrer` ⇒ nem o caminho é enviado |

## 7. Cabeçalhos de resposta (o que uma CSP precisaria primeiro)

**O site hoje não tem CSP / `nosniff` / `X-Frame-Options`** — não por esquecimento, mas porque uma CSP **ainda não é possível**:

1. O editor de gráficos tem **5 chamadas a `new Function`** (elas executam **as fontes de funções estáticas da própria biblioteca** entregues pelo servidor — não dados do usuário).
   ⇒ **No momento em que um parâmetro de URL puder alcançar essa ilha de dados, é RCE no cliente** ⇒ é preciso primeiro importá-las diretamente.
2. **Dois blocos `<script>` inline** (uma IIFE fixa e o código-fonte de uma função compilada) ⇒ movê-los para um arquivo ou usar nonce/hash.
3. Scripts de terceiros (Scalar vindo de um CDN, o script de estatísticas) precisam de **SRI**.

⇒ Boa notícia: não há **nenhum manipulador de evento em atributo HTML** em lugar algum ⇒ `script-src` não precisa de `unsafe-inline` para eles.

⇒ Ordem: ① eliminar as chamadas a `new Function` ② externalizar os scripts inline ③ depois a CSP ④ depois `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Seis perguntas antes de adicionar uma saída

Esta é a parte da página feita para ser usada.

1. **Esse valor é fornecido pelo usuário?** ⇒ tem escape antes de chegar ao HTML? o esquema é verificado antes de chegar a `href`/`src`?
2. **A URL desta página carrega dados?** ⇒ se carrega, **nenhum script de terceiros** (anúncios inclusos).
3. **Esse endereço é fornecido pelo usuário?** ⇒ estamos buscando-o para ele? ⇒ protocolo / faixa de endereços / cada salto verificados?
4. **Esse valor tem um limite?** ⇒ tamanho, quantidade, profundidade, timeout.
5. **Essa resposta vai para o cache?** ⇒ a chave de cache carrega a diferença? ⇒ se carrega dados, não pode entrar em cache público.
6. **Vai parar em um log ou em analytics?** ⇒ se carrega uma query, isso é gravar o conteúdo do usuário no sistema de outra pessoa ⇒ não faça.

⇒ Na dúvida, abra a checklist em [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ Achou um buraco? Registre em uma issue (com **reprodução** e **medição**) ⇒ corrija na **camada compartilhada**
(uma vez na biblioteca, e o site e a CLI se beneficiam).

---

Veja também: [URLs legíveis](10-readable-urls/en.md) · [Modelos de gráfico e substituição de parâmetros](09-chart-templates/en.md) · [Hospede você mesmo](05-self-hosting/en.md)
