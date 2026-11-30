---
x-title: Fluxograma — a fonte Mermaid entra, o diagrama sai
x-desc: 'Fluxograma do x-cmd/draw (`/draw/mermaid`). A sintaxe Mermaid entra, o SVG sai. Parâmetros: `m=` fonte, `t=` estilo (mono/soft), `title=`, `w=/h=`.'
x-sidebar: fluxograma
x-keywords: fluxograma, 流程图, mermaid, draw, svg, árvore de decisão, diagrama
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'fluxograma do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 03-mermaid'
---

# Fluxograma — a fonte Mermaid entra, o diagrama sai

O diagrama se escreve na sintaxe Mermaid e o motor o desenha — sem navegador, sem etapa de captura de tela, e o resultado é a mesma maquinaria de SVG de qualquer outro gráfico.

## Exemplos (o que se vê é o que a URL entrega; clique para explorar)

### Um fluxo de decisão de login

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![fluxo de login](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` é uma decisão, `[Send code]` uma caixa, `|yes|` um rótulo de aresta.

### Um fluxo de pedido

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![fluxo de pedido](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Um grupo de nós

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![grupo Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

O bloco `subgraph` virou a caixa `EDGE` em volta dos dois nós.

## 1. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `m=` | a fonte Mermaid | — |
| `t=` | estilo: `mono` para traço, `soft` para pastel | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | largura / altura mínimas | tamanho natural |
| `v=` | congelar a resposta numa versão | a mais recente |

## 2. Quais diagramas têm suporte

Uma entrada, despachada pela primeira palavra-chave da fonte — cada família é traduzida para os parâmetros do tipo draw correspondente e desenhada por aquele motor (estilos, interatividade, PNG e cache são os mesmos em todos):

| primeira palavra-chave | desenhado como |
|---|---|
| `graph` / `flowchart` | fluxograma (formas dos nós, arestas, limites de subgraph) |
| `gantt` | [gráfico de Gantt](../../6-schedule/01-gantt) |
| `sequenceDiagram` | diagrama de sequência (participantes, mensagens, caixas alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | diagrama de estados (estados, transições, `[*]` início/fim, estados compostos) |
| `erDiagram` | diagrama ER (tabelas de campos, PK/FK, pés de galinha 1:N) |
| `classDiagram` | diagrama de classes (tabelas de membros, visibilidade, triângulos vazados para extends/implements) |
| `mindmap` | mapa mental (árvore indentada) |
| `pie` | gráfico de pizza |
| `sankey-beta` | diagrama sankey |
| `quadrantChart` | gráfico de quadrantes |
| `xychart-beta` | gráfico de barras / linhas |
| `radar-beta` | gráfico radar |
| `timeline` | linha do tempo (seções + eventos) |
| `journey` | jornada do usuário (seções + tarefas + satisfação) |
| `gitGraph` | grafo git (commits, ramos, mesclagens, tags) |
| `kanban` | quadro kanban (colunas + cartões) |
| `block-beta` | diagrama de blocos (grade, grupos, setas) |
| `packet-beta` | diagrama de pacote (grade de campos de bits) |
| `requirementDiagram` | diagrama de requisitos (caixas + satisfies/verifies) |
| `C4Context` e afins | C4 contexto / contêiner / componente / dinâmico / implantação |

No fluxograma, o subconjunto é este:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — a direção. `LR` corre da esquerda para a direita, `TD` de cima para baixo. `RL` e `BT` também funcionam.
- **Formas dos nós** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Arestas** — `-->` para uma seta, `---` para uma linha simples, `-.->` pontilhada, `==>` grossa. `-->|label|` põe texto na aresta.
- **Subgrafos** — `subgraph Name … end` vira um grupo de contorno em volta dos nós de dentro.

Nos diagramas de sequência: `participant` / `actor` declaram as partes, `->>` e `-->>` desenham mensagens (a tracejada é uma resposta) e `alt` / `else` / `loop` / `opt` / `par` / `break` viram caixas de ramo. `note`, `autonumber` e `activate` são ignorados por enquanto.

Isso cobre as famílias de diagrama do mermaid v12 (só faltam os raros `treemap`, `zenuml` e `info` — eles falham com 400, em vez de desenhar algo errado).

## 3. Pegadinhas

- **A fonte vai em `m=` com codificação de URL** — `>` vira `%3E`, um espaço `%20`, uma quebra de linha `%0A`. Um `&` cru dentro da fonte parte o parâmetro.
- **A primeira palavra-chave escolhe o diagrama** — o que a primeira linha diz é o que se desenha; uma família desconhecida é um 400 com a lista dos suportados anexada.
- **Um bloco `subgraph` é um grupo** — os nós de dentro ficam encaixotados juntos, arestas inclusive; uma aresta que sai do bloco continua a contar como dele.
- **A sintaxe das formas é estrita** — `{…}` para um losango, `[(…)]` para um cilindro; um colchete sobrando muda a forma ou a análise.

## 4. Relacionados

O mesmo motor desenha o [diagrama de arquitetura](../01-archmap) — para colocar as caixas numa grade por conta própria, escreve-se `n=` / `e=` em vez de Mermaid.
