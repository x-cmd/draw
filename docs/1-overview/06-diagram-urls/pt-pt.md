---
x-title: URLs de diagrama — uma gramática, oito géneros
x-desc: 'Como se escreve o URL de um diagrama draw: `n=` nó (`id;type;label[;sub][;pos]`), `e=` aresta (`from;to[;label][;variant]`), `b=` grupo (`label;id id`). Uma gramática para archmap, arch2, seq, uc, dataflow, lifecycle, erd e class — e a tabela de tipos de nó de cada género.'
x-sidebar: URLs de diagrama
x-keywords: url de diagrama, diagrama de arquitetura, diagrama de sequência, caso de utilização, erd, diagrama de classes, ciclo de vida, fluxo de dados, sintaxe de nó, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URLs de diagrama do draw — uma gramática, oito géneros'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# URLs de diagrama — uma gramática, oito géneros

Os gráficos de dados levam parâmetros planos (`labels=`, `values=`, `series=`).
Os diagramas levam uma **tabela de propriedades**: cada nó, cada aresta e cada
grupo é uma linha `id;type;label`, com os campos separados por ponto e vírgula.

A razão desta página é simples: **aprende-se isto uma única vez.** Diagramas
de arquitetura, de sequência, de casos de utilização, fluxo de dados, ciclo
de vida, ERD e diagramas de classes lêem os mesmos três parâmetros, pela mesma
ordem e com os mesmos separadores. Muda apenas o *vocabulário* — os nomes de
tipo que cada género reconhece.

## 1. As três linhas

```text
n=id;type;label[;sub][;pos]     um nó       (repetir)
e=from;to[;label][;variant]      uma aresta  (repetir)
b=label;id id …                  um grupo    (repetir)
```

### n= — um nó

| campo | obrigatório | o que representa |
|---|---|---|
| `id` | sim | o nome usado em `e=` e em `b=`. Letras, algarismos, ponto, hífen, sublinhado; não pode abrir com um sinal de pontuação |
| `type` | sim | aquilo que o nó *é* — fixa a cor, o distintivo e a forma. Cada género tem vocabulário próprio (§3) |
| `label` | sim | o texto escrito no nó |
| `sub` | não | uma segunda linha, mais pequena. Um `%0A` no interior parte novas linhas — é desta forma que uma tabela ERD enumera os campos |
| `pos` | não | o sítio onde fica. Uma célula da grelha `r0c1`, um vão `r0c1w2`, ou píxeis `p40,80[,120x48]`. Omita-se e o motor dispõe o grafo por camadas (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
posição = linha 1, coluna 0, com a largura de duas colunas.

Os pontos e vírgulas finais são ignorados — `n=api;be;API Gateway;;` designa o mesmo nó.

### e= — uma aresta

```text
e=from;to[;label][;variant]
```

`from` e `to` são identificadores de nós; ambos têm de existir, caso contrário
obtém-se 400. `label` é o texto sobre a linha. `variant` indica a maneira de
a traçar:

| género | variant | o que traça |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | a linha que transporta o fluxo principal (mais escura e mais grossa) |
| os mesmos | `dash` | uma linha secundária (tracejada) |
| seq | `dash` | uma resposta — o último campo da linha da mensagem |
| uc | — | uma etiqueta `<<include>>` / `<<extend>>` traça a linha a tracejado |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — um grupo

```text
b=label;id id …
```

Tudo o que se nomeia depois do ponto e vírgula fica reunido numa moldura sob
essa etiqueta: uma fronteira de sistema num diagrama de arquitetura, uma
pista num diagrama de sequência, a caixa do sistema num diagrama de casos de
utilização. Os identificadores têm de existir previamente — um grupo nunca
cria nós. Escreve-se `b=` várias vezes para obter vários grupos.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

Um **terceiro campo**, facultativo, escolhe a cor da moldura — um número de
paleta entre 1 e 10 (`b=AWS Region;cdn lb api;9`). Se ficar de fora, o draw
escolhe uma cor que os tipos de nó desse diagrama não estejam a usar, para a
moldura não se confundir com as caixas que rodeia.

## 2. Posições

| forma | significado |
|---|---|
| `r0c1` | linha 0, coluna 1 |
| `r0c1w2` | linha 0, coluna 1, largura de duas colunas |
| `r1c0h2` | linha 1, coluna 0, altura de duas linhas |
| `p40,80` | 40 píxeis a contar da esquerda, 80 a contar do topo |
| `p40,80,120x48` | o mesmo, com uma caixa exata de 120×48 |

As células da grelha contam-se a partir de zero. Dois nós na mesma célula dão 400.

**Omita-se a posição** e o motor coloca os nós por si — nas variantes de
arquitetura, ciclo de vida, fluxo de dados e classe isso corresponde a uma
**disposição em camadas**: ordenada pela dependência (origens primeiro,
destinos no fim), com a ordem dentro da camada a evitar cruzamentos de
arestas, e com alinhamento aos vizinhos. Os grupos (`b=`) tornam-se caixas
apertadas, próprias — nós alheios nunca são arrastados para dentro. Um
diagrama sem qualquer posição continua legível:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (a predefinição) põe as camadas lado a lado — uma arquitetura lê-se da esquerda para a direita.
- `dir=tb` empilha-as — uma máquina de estados lê-se de cima para baixo.
- `grid=N` pede antes a grelha: N por linha, pela ordem em que foram escritos.
- Se só alguns nós tiverem posição, os restantes ficam junto dos vizinhos, e não no canto superior esquerdo.

> **Para quem usa a biblioteca**: o pacote `@x-cmd/draw` inclui a disposição
> *genérica* (enche a grelha pela ordem de escrita) — os algoritmos melhores
> não são publicados com ele. A biblioteca deixa um ponto de montagem: quem
> chama pode ligar o seu próprio motor (`renderArchCore({ layout })`). O URL
> não tem parâmetro de motor — a escolha do motor cabe a quem chama.

Num **diagrama de sequência**, a posição é a coluna em que o participante se
coloca (`r0c0`, `r0c1`, … — uma linha, muitas colunas). Num **diagrama de
casos de utilização**, a posição é facultativa; omita-se e os atores alinham-se
à esquerda, com os casos de utilização numa coluna à direita.

## 3. O vocabulário de cada género

A gramática mantém-se; mudam os nomes de tipo. É a única consulta que se faz
por género.

| género | caminho | tipos de nó | aspecto |
|---|---|---|---|
| Arquitectura | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | caixa colorida + distintivo de tipo |
| Arquitectura (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | caixa simples |
| Sequência | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | caixa de cabeçalho sobre a linha de vida |
| Caso de utilização | `/draw/uc` | `actor` `uc` | figura de pauzinhos / oval |
| Fluxo de dados | `/draw/dataflow` | `process` `store` `source` `sink` | retângulo / cilindro / forma redonda |
| Ciclo de vida | `/draw/lifecycle` | `state` `decision` `terminal` | círculo / losango / círculo |
| ERD | `/draw/erd` | `table` `view` | caixa com a lista de campos |
| Classe | `/draw/class` | `class` `iface` `enum` | caixa com a lista de membros |

Os oito tipos de arquitetura:

| tipo | corresponde a |
|---|---|
| `fe` | front-end — navegador, aplicação, UI |
| `be` | back-end — serviço, worker, API |
| `db` | base de dados — Postgres, Redis, um armazém |
| `cloud` | serviço na nuvem ou gerido |
| `sec` | segurança — auth, gateway, WAF |
| `bus` | barramento — fila, tópico, fluxo |
| `svc` | serviço genérico |
| `ext` | sistema externo — um terceiro |

Usar um tipo que o género não conhece produz 400, com a lista dos que conhece
— a mensagem de erro indica o que se deve escrever.

## 4. Um exemplo trabalhado

Um fluxo de dados, quatro nós, três arestas, um armazém:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — uma origem, sem segunda linha, na linha 0 coluna 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — um processo com uma linha secundária.
- `e=raw;extract;rows` — uma aresta com etiqueta. Ambos os identificadores existem, logo desenha-se.
- `store` é um `store`, pelo que recebe a forma de cilindro; `dash` é um `process`, pelo que recebe um retângulo.

A mesma gramática, com outro vocabulário, dá um diagrama de casos de utilização:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Texto em várias linhas

Um `%0A` no campo `sub` parte a linha. É o mecanismo com que uma tabela ERD
enumera campos e uma classe enumera membros:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

Em **ERD** e em **class**, cada linha desenha-se como uma fiada: o nome à
esquerda, o tipo à direita num tipo de letra monoespaçado, e um distintivo de
chave à frente. A linha parte-se no primeiro dois pontos *exterior* aos
parênteses, de modo que um método conserva os parâmetros —
`charge(amount: Money): Result` é o membro `charge(amount: Money)` do tipo
`Result`.

| linha | lê-se como |
|---|---|
| `id:int (pk)` | nome `id`, tipo `int`, chave primária |
| `user_id:int (fk)` | nome `user_id`, tipo `int`, chave estrangeira |
| `slug:text (uk)` | nome `slug`, tipo `text`, chave única |
| `greet(): void` | nome `greet()`, tipo `void` |
| `+ id:int` | o `+` é um marcador de visibilidade UML (no URL escreve-se `%2B`) |

## 6. Codificação

Os separadores `;` `=` `,` `:` `/` `@` e `-` mantêm-se. Tudo o resto que tenha
significado num URL tem de ser escapado:

| carácter | escreve-se | motivo |
|---|---|---|
| espaço | `%20` | `+` também significa espaço numa query string, pelo que nunca se escreve um `+` em bruto |
| `+` | `%2B` | um mais literal |
| `&` | `%26` | separa parâmetros |
| `#` | `%23` | abre o fragmento |
| `<` `>` | `%3C` `%3E` | para `<<include>>` |
| nova linha | `%0A` | para texto em várias linhas |

## 7. Experimentar no navegador

Cada género de diagrama tem uma página explore: `/draw/explore/arch2?n=…`
(e o mesmo para `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`,
`archmap`, `mindmap`).

A página mostra o diagrama e os **parâmetros numa tabela editável** — uma
linha por cada `n=` / `e=` / `b=`. Altera-se um valor e o diagrama
redesenha-se à medida que se escreve; acrescenta-se uma linha para acrescentar
um nó ou uma aresta; apaga-se uma linha para o retirar. Em caso de erro, a
queixa do próprio servidor aparece tal como está ("unknown type "Postgres"
(one of ext/fe/be/db/cloud/sec/bus/svc)"), e o diagrama conserva a última
versão que chegou a desenhar.

**Copy Markdown** / **Copy HTML** dão em seguida o URL que acabou de ser
construído — o diagrama como ligação, e não como fotografia de um diagrama.

## 8. Opções de desenho

| parâmetro | efeito |
|---|---|
| `legend=0` | sem legenda no fundo |
| `paper=1` | estende uma grelha ténue de quadrados por baixo do diagrama — um diagrama grande fica assente numa «folha de papel» |
| `dir=lr\|tb` | a direção da disposição automática: camadas lado a lado (predefinição) ou empilhadas |
| `bstyle=tint\|dash\|faint\|glow\|plain` | como se desenham os grupos (`b=`): região tintada (predefinição, sem rebordo) / moldura tracejada / traços mais ténues / linha com brilho / só a etiqueta |
| `title=` | o título do diagrama |
| `w=` / `h=` | largura / altura mínimas |
| `v=N` | fixa a resposta numa versão |

**Onde fica o título.** Qualquer tipo de gráfico — tanto os do núcleo como a
camada ECharts — coloca o título no **canto superior esquerdo** e reserva a
faixa por baixo, para o desenho não começar debaixo dele. Na camada ECharts a
posição do título pode ser substituída (`title.left` / `title.top`); se o for,
a faixa reserva-se a partir do sítio onde o título tiver sido posto.

## 9. Outros géneros, outras gramáticas

Três caminhos de diagrama não usam a tabela de propriedades, porque seguem
uma norma própria:

| caminho | parâmetro | o que aceita |
|---|---|---|
| `/draw/mindmap` | `n=` | um caminho: `n=Raiz/Filho/Neto`, um por ramo |
| `/draw/mermaid` | `m=` | o código-fonte de um fluxograma Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | o código-fonte de um Gantt Mermaid |

## 10. Armadilhas

- **Uma aresta só pode apontar para um nó que exista.** Um erro num identificador é 400, nunca uma linha omitida em silêncio.
- **Um `n=` por nó.** Identificadores repetidos são 400.
- **Um grupo enumera identificadores; não os cria.**
- **As posições são células da grelha, não píxeis**, salvo quando se escreve a forma `p`.
- **O vocabulário de tipos é próprio de cada género.** `process` não é um tipo num diagrama de arquitetura; `fe` não é um tipo num diagrama de fluxo de dados.
- **Uma etiqueta mais larga do que o intervalo entre dois nós afasta as colunas** — o motor alarga a coluna para a etiqueta caber, em vez de a deixar cair sobre um nó.
