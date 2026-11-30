---
x-title: Gráfico de Gantt v2 — a mesma fonte, outra cara
x-desc: 'Gráfico de Gantt v2 do x-cmd/draw (`/draw/gantt2`). A mesma fonte Gantt do Mermaid que `/draw/gantt`, desenhada no estilo do diagrama de arquitetura: barras coloridas pelo estado, um selo por linha, uma legenda embaixo.'
x-sidebar: gráfico de Gantt v2
x-keywords: gráfico de Gantt, 甘特图, draw, svg, plano de projeto, marco
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'gráfico de Gantt v2 do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 02-gantt2'
---

# Gráfico de Gantt v2 — a mesma fonte, outra cara

`/draw/gantt2` recebe **exatamente a mesma entrada** que `/draw/gantt` — uma fonte Gantt em Mermaid dentro de `m=` — e desenha no estilo do diagrama de arquitetura: barras coloridas pelo estado, um selo em cada linha e uma legenda embaixo.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `m=` | a fonte Gantt | — |
| `scale=` | eixo do tempo: `day`, `week` ou `month` | automático |
| `t=` | aparência (família de cores) | — |
| `title=` | título do gráfico | — |
| `w=` / `h=` | tamanho do quadro | tamanho natural |

## 2. O que muda em relação a `/draw/gantt`

A mesma fonte, as mesmas tarefas, as mesmas datas. O que mudou:

- **As barras ganham cor pelo estado** — done, active, critical — em vez de um cinza neutro, para o estado do plano se ler de uma vez.
- **Cada linha leva um selo** — `D` `A` `C` `M` — o mesmo selo que o diagrama de arquitetura põe num nó.
- **A legenda conta os estados**, como a legenda do diagrama de arquitetura conta os tipos de nó.

O `/draw/gantt` antigo continua intocado e guarda o próprio visual.

## 3. Pegadinhas

- **A fonte é a mesma do endereço antigo** — se funcionou lá, funciona aqui.
- **Só datas `YYYY-MM-DD` são lidas** — a mesma regra de antes.
- **Um `+` no nome da tarefa precisa ser codificado** (`%2B`) — na consulta, um `+` cru significa espaço.
