---
x-title: Diagrama de Gantt v2 — a mesma fonte, outra face
x-desc: 'Diagrama de Gantt v2 do x-cmd/draw (`/draw/gantt2`). A mesma fonte Gantt do Mermaid que `/draw/gantt`, desenhada no estilo do diagrama de arquitetura: barras coloridas pelo estado, um crachá por linha, uma legenda em baixo.'
x-sidebar: diagrama de Gantt v2
x-keywords: diagrama de Gantt, 甘特图, draw, svg, plano de projeto, marco
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de Gantt v2 do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 02-gantt2'
---

# Diagrama de Gantt v2 — a mesma fonte, outra face

`/draw/gantt2` recebe **exatamente a mesma entrada** que `/draw/gantt` — uma fonte Gantt em Mermaid dentro de `m=` — e desenha-a no estilo do diagrama de arquitetura: barras coloridas pelo estado, um crachá em cada linha e uma legenda em baixo.

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan
```

[![Gantt v2](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

## 1. Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `m=` | a fonte Gantt | — |
| `scale=` | eixo do tempo: `day`, `week` ou `month` | automático |
| `t=` | apresentação (família de cores) | — |
| `title=` | título do gráfico | — |
| `w=` / `h=` | tamanho da tela | tamanho natural |

## 2. O que muda face a `/draw/gantt`

A mesma fonte, as mesmas tarefas, as mesmas datas. O que mudou:

- **As barras são coloridas pelo estado** — done, active, critical — em vez de um cinzento neutro, para o estado do plano se ler de relance.
- **Cada linha traz um crachá** — `D` `A` `C` `M` — o mesmo crachá que o diagrama de arquitetura coloca num nó.
- **A legenda conta os estados**, tal como a legenda do diagrama de arquitetura conta os tipos de nó.

O `/draw/gantt` antigo permanece intocado e mantém o seu próprio aspeto.

## 3. Armadilhas

- **A fonte é a mesma do endereço antigo** — se lá funcionou, aqui funciona.
- **Só se leem datas `YYYY-MM-DD`** — a mesma regra de antes.
- **Um `+` no nome da tarefa tem de ser codificado** (`%2B`) — no URL, um `+` em bruto significa um espaço.
