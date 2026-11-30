---
x-title: Diagrama de Gantt — um calendário numa mão-cheia de linhas
x-desc: 'Diagrama de Gantt do x-cmd/draw (`/draw/gantt`). O calendário escreve-se em texto: secções, tarefas, durações, dependências. Parâmetros: fonte `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: diagrama de Gantt
x-keywords: 'diagrama de Gantt, calendário de projecto, draw, svg, plano de sprint, marco'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de Gantt do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 01-gantt'
---

# Diagrama de Gantt — um calendário numa mão-cheia de linhas

O calendário escreve-se em texto: secções, tarefas, durações e dependências. O motor transforma-o num diagrama.

## Exemplos (o que se vê é o que o URL devolve; clique para abrir o explore)

### Um plano de sprint

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Plano de sprint](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` está concluído, `Build` está em curso e começa no instante em que `a1` termina, `Ship` é um marco e `Regression` é o caminho crítico.

### Um plano de lançamento em duas secções

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Plano de lançamento](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Parâmetros

| parâmetro | significado | predefinição |
| --- | --- | --- |
| `m=` | a fonte do Gantt | — |
| `scale=` | eixo do tempo: `day`, `week` ou `month` | automático |
| `t=` | aparência (família de cores) | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | largura / altura mínimas | tamanho natural |
| `v=` | fixar a resposta numa versão | a mais recente |

## 2. O formato da fonte

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — só se entende `YYYY-MM-DD`. Declarar outro formato é ignorado; as datas em si têm de continuar a ser `YYYY-MM-DD`.
- **`section <name>`** — uma faixa de tarefas no diagrama.
- **Uma linha de tarefa** — `Name :status, id, start, duration`. Tudo o que segue os dois pontos é facultativo, salvo a própria tarefa.

| parte | significado |
| --- | --- |
| estado | `done`, `active`, `crit` (ou `critical`), `milestone` |
| identificador | o nome com que as outras tarefas dependem dela |
| início | uma data (`2026-11-01`), ou `after <id>` para começar quando essa tarefa acaba |
| duração | `3d`, `2w`, `8h` — ou uma data de fim |

A ordem das marcas e do identificador é livre, e também se pode acrescentar uma percentagem de conclusão em qualquer ponto depois dos dois pontos:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Cuidados

- **A fonte vai em `m=` com codificação de URL** — as mudanças de linha passam a `%0A` e os espaços a `%20`; um `&` ou uma `,` em bruto no nome da tarefa partem a análise.
- **Os identificadores de tarefa têm de ser únicos** — `after <id>` aponta para uma tarefa definida antes.
- **Um `milestone` tem comprimento zero** — escreve-se `0d`.
- **Só se lêem datas `YYYY-MM-DD`** — qualquer outra coisa é um 400, não um palpite.
- **Não se pode depender de uma tarefa sem identificador** — continua a ser desenhada, apenas não tem nome para onde apontar.

## 4. Relacionado

O mesmo motor desenha uma fonte Mermaid `gantt` entregue a [o extremo do diagrama de fluxo](../../5-architecture/03-mermaid).
