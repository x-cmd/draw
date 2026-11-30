---
x-title: URLs de diagrama — uma gramática, oito tipos
x-desc: 'Como escrever a URL de um diagrama draw: `n=` nó (`id;type;label[;sub][;pos]`), `e=` aresta (`from;to[;label][;variant]`), `b=` grupo (`label;id id`). Uma gramática para archmap, arch2, seq, uc, dataflow, lifecycle, erd e class — mais a tabela de tipos de nó de cada tipo.'
x-sidebar: URLs de diagrama
x-keywords: url de diagrama, diagrama de arquitetura, diagrama de sequência, caso de uso, erd, diagrama de classes, ciclo de vida, fluxo de dados, sintaxe de nó, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URLs de diagrama do draw — uma gramática, oito tipos'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# URLs de diagrama — uma gramática, oito tipos

Os gráficos de dados recebem parâmetros planos (`labels=`, `values=`, `series=`).
Os diagramas recebem uma **tabela de propriedades**: cada nó, cada aresta e
cada grupo é uma linha `id;type;label` separada por ponto e vírgula.

O ponto desta página: **você aprende isso uma vez só.** Diagramas de
arquitetura, de sequência, de caso de uso, fluxo de dados, ciclo de vida, ERD
e diagramas de classes leem os mesmos três parâmetros, na mesma ordem, com os
mesmos separadores. Só muda o *vocabulário* — quais nomes de tipo cada
variante aceita.

## 1. As três linhas

```text
n=id;type;label[;sub][;pos]     um nó      (repita)
e=from;to[;label][;variant]      uma aresta (repita)
b=label;id id …                  um grupo   (repita)
```

### n= — um nó

| campo | obrigatório | o que é |
|---|---|---|
| `id` | sim | o nome que você usa em `e=` e `b=`. Letras, dígitos, ponto, hífen, sublinhado; não pode começar com pontuação |
| `type` | sim | o que o nó *é* — decide a cor, o selo e a forma. Cada variante tem o próprio vocabulário (§3) |
| `label` | sim | o texto no nó |
| `sub` | não | uma segunda linha, menor. `%0A` dentro dela quebra mais linhas — é assim que uma tabela ERD lista os campos |
| `pos` | não | onde ele fica. Uma célula da grade `r0c1`, um vão `r0c1w2`, ou pixels `p40,80[,120x48]`. Deixe de fora e o mecanismo dispõe o grafo em camadas (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
posição = linha 1, coluna 0, duas colunas de largura.

Pontos e vírgulas no fim são ignorados — `n=api;be;API Gateway;;` é o mesmo nó.

### e= — uma aresta

```text
e=from;to[;label][;variant]
```

`from` e `to` são ids de nó; os dois precisam existir, senão é 400. `label` é
o texto na linha. `variant` é o jeito de desenhar a linha:

| variante | variant | o que desenha |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | a linha que carrega o fluxo principal (mais escura, mais grossa) |
| as mesmas | `dash` | uma linha secundária (tracejada) |
| seq | `dash` | uma resposta — o último campo da linha da mensagem |
| uc | — | um rótulo `<<include>>` / `<<extend>>` desenha a linha tracejada |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — um grupo

```text
b=label;id id …
```

Tudo o que vem depois do ponto e vírgula fica encaixotado junto, sob aquele
rótulo: um limite de sistema num diagrama de arquitetura, uma raia num
diagrama de sequência, a caixa do sistema num diagrama de caso de uso. Os ids
já precisam existir — um grupo nunca cria nós. Escreva `b=` mais de uma vez
para desenhar mais de um grupo.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

Um **terceiro campo**, opcional, escolhe a cor da moldura — um número da
paleta de 1 a 10 (`b=AWS Region;cdn lb api;9`). Se você omitir, o draw pega
uma cor que os tipos de nó daquele diagrama não estão usando, e a moldura não
se mistura com as caixas que ela cerca.

## 2. Posições

| forma | significado |
|---|---|
| `r0c1` | linha 0, coluna 1 |
| `r0c1w2` | linha 0, coluna 1, duas colunas de largura |
| `r1c0h2` | linha 1, coluna 0, duas linhas de altura |
| `p40,80` | 40 pixels da esquerda, 80 do topo |
| `p40,80,120x48` | o mesmo, com uma caixa exata de 120×48 |

As células da grade contam a partir do zero. Dois nós na mesma célula são 400.

**Deixe a posição de fora** e o mecanismo coloca os nós sozinho — nas variantes de
arquitetura, ciclo de vida, fluxo de dados e classe isso é um **layout em
camadas**: ordenado pela dependência (fontes primeiro, destinos por último),
a ordem dentro da camada evita que as arestas se cruzem, e os nós se alinham
com os vizinhos. Grupos (`b=`) viram caixas apertadas, só deles — nós sem
relação não são varridos para dentro. Um diagrama sem posição nenhuma ainda
dá para ler:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (o padrão) põe as camadas lado a lado — uma arquitetura se lê da esquerda para a direita.
- `dir=tb` empilha — uma máquina de estados se lê de cima para baixo.
- `grid=N` pede a grade no lugar: N por linha, na ordem em que você escreveu.
- Dê posição só a alguns nós e o resto cai ao lado dos vizinhos, não no canto superior esquerdo.

> **Para quem usa a biblioteca**: o pacote `@x-cmd/draw` traz o posicionamento
> *genérico* (preenche a grade na ordem em que você escreveu) — os algoritmos
> melhores não são publicados junto com ele. A biblioteca deixa um ponto de
> encaixe: quem chama pode plugar o próprio mecanismo
> (`renderArchCore({ layout })`). Não há parâmetro de mecanismo na URL —
> escolher o mecanismo é problema de quem chama.

Num **diagrama de sequência** a posição é a coluna em que o participante fica
(`r0c0`, `r0c1`, … — uma linha, várias colunas). Num **diagrama de caso de
uso** a posição é opcional; deixe de fora e os atores se alinham à esquerda,
os casos de uso numa coluna à direita.

## 3. O vocabulário de cada tipo

A mesma gramática, outros nomes de tipo. É a única coisa que você precisa
consultar por tipo.

| tipo | caminho | tipos de nó | a aparência |
|---|---|---|---|
| Arquitetura | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | caixa colorida + selo do tipo |
| Arquitetura (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | caixa lisa |
| Sequência | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | caixa de cabeçalho sobre a linha de vida |
| Caso de uso | `/draw/uc` | `actor` `uc` | boneco de palito / oval |
| Fluxo de dados | `/draw/dataflow` | `process` `store` `source` `sink` | retângulo / cilindro / arredondado |
| Ciclo de vida | `/draw/lifecycle` | `state` `decision` `terminal` | círculo / losango / círculo |
| ERD | `/draw/erd` | `table` `view` | caixa com a lista de campos |
| Classe | `/draw/class` | `class` `iface` `enum` | caixa com a lista de membros |

Os oito tipos de arquitetura:

| tipo | é |
|---|---|
| `fe` | front-end — navegador, aplicativo, UI |
| `be` | back-end — serviço, worker, API |
| `db` | banco de dados — Postgres, Redis, um armazenamento |
| `cloud` | serviço de nuvem ou gerenciado |
| `sec` | segurança — auth, gateway, WAF |
| `bus` | barramento — fila, tópico, stream |
| `svc` | serviço genérico |
| `ext` | sistema externo — um terceiro |

Usar um tipo que a variante não conhece dá 400 com a lista dos que ela
conhece — o erro diz o que escrever.

## 4. Um exemplo resolvido

Um fluxo de dados, quatro nós, três arestas, um armazenamento:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — uma origem, sem segunda linha, na linha 0 coluna 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — um processo com uma linha secundária.
- `e=raw;extract;rows` — uma aresta com rótulo. Os dois ids existem, então ela é desenhada.
- `store` é um `store`, então ganha a forma de cilindro; `dash` é um `process`, então ganha um retângulo.

A mesma gramática com outro vocabulário é um diagrama de caso de uso:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Texto em várias linhas

Um `%0A` dentro do campo `sub` quebra a linha. É assim que uma tabela ERD
lista os campos e uma classe lista os membros:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

Em **ERD** e **class** cada linha é desenhada como uma fileira: o nome à
esquerda, o tipo à direita numa face monoespaçada, e um selo de chave na
frente. A linha se divide no primeiro dois-pontos *fora* dos parênteses, então
um método fica com os parâmetros — `charge(amount: Money): Result` é o membro
`charge(amount: Money)` do tipo `Result`.

| linha | lê-se como |
|---|---|
| `id:int (pk)` | nome `id`, tipo `int`, chave primária |
| `user_id:int (fk)` | nome `user_id`, tipo `int`, chave estrangeira |
| `slug:text (uk)` | nome `slug`, tipo `text`, chave única |
| `greet(): void` | nome `greet()`, tipo `void` |
| `+ id:int` | o `+` é um marcador de visibilidade UML (escreva `%2B` na URL) |

## 6. Codificação

Os separadores `;` `=` `,` `:` `/` `@` e `-` ficam como estão. Todo o resto
que tem significado numa URL precisa ser escapado:

| caractere | escreva como | por quê |
|---|---|---|
| espaço | `%20` | `+` também significa espaço numa query string, então nunca escreva um `+` cru |
| `+` | `%2B` | um mais literal |
| `&` | `%26` | ele separa parâmetros |
| `#` | `%23` | ele começa o fragmento |
| `<` `>` | `%3C` `%3E` | para `<<include>>` |
| quebra de linha | `%0A` | para texto em várias linhas |

## 7. Experimente no navegador

Cada tipo de diagrama tem uma página explore: `/draw/explore/arch2?n=…` (e o
mesmo para `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`,
`mindmap`).

A página mostra o diagrama e os **parâmetros numa tabela editável** — uma
linha por `n=` / `e=` / `b=`. Mude um valor e o diagrama redesenha enquanto
você digita; acrescente uma linha para acrescentar um nó ou uma aresta; apague
uma linha para remover. Se errar, a reclamação do próprio servidor aparece ao
pé da letra ("unknown type "Postgres" (one of
ext/fe/be/db/cloud/sec/bus/svc)"), e o diagrama fica na última versão que
desenhou.

**Copy Markdown** / **Copy HTML** então entregam a URL que você acabou de
montar — o diagrama como link, não como a foto de um diagrama.

## 8. Opções de renderização

| parâmetro | o que faz |
|---|---|
| `legend=0` | sem legenda embaixo |
| `paper=1` | coloca uma grade fraca de quadrados sob o diagrama — um diagrama grande ganha uma “folha de papel” para se apoiar |
| `dir=lr\|tb` | a direção do layout automático: camadas lado a lado (padrão) ou empilhadas |
| `bstyle=tint\|dash\|faint\|glow\|plain` | como os grupos (`b=`) são desenhados: região tingida (padrão, sem borda) / moldura tracejada / traços mais fracos / linha brilhante / só o rótulo |
| `title=` | o título do diagrama |
| `w=` / `h=` | largura / altura mínimas |
| `v=N` | congela a resposta numa versão |

**Onde o título fica.** Todo tipo de gráfico — os do núcleo e a camada
ECharts do mesmo jeito — põe o título no **canto superior esquerdo** e reserva
a faixa abaixo dele, para o desenho nunca começar por baixo. Na camada ECharts
a posição do título é sua para sobrescrever (`title.left` / `title.top`); se
você fizer isso, a faixa é reservada a partir de onde você colocou o título.

## 9. Outros tipos, outras gramáticas

Três caminhos de diagrama não usam a tabela de propriedades, porque têm um
padrão próprio:

| caminho | parâmetro | o que recebe |
|---|---|---|
| `/draw/mindmap` | `n=` | um caminho: `n=Raiz/Filho/Neto`, um por ramo |
| `/draw/mermaid` | `m=` | o fonte de um flowchart Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | o fonte de um Gantt Mermaid |

## 10. Armadilhas

- **Uma aresta só pode apontar para um nó que existe.** Um erro de digitação num id é 400, nunca uma linha descartada em silêncio.
- **Um `n=` por nó.** Ids repetidos são 400.
- **Um grupo lista ids, não os cria.**
- **Posições são células da grade, não pixels**, a menos que você escreva a forma `p`.
- **O vocabulário de tipos é por variante.** `process` não é um tipo num diagrama de arquitetura; `fe` não é um tipo num diagrama de fluxo de dados.
- **Um rótulo mais largo que o vão entre dois nós empurra as colunas** — o mecanismo alarga a coluna para o rótulo caber, em vez de cair em cima de um nó.
