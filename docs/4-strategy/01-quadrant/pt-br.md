---
x-title: Gráfico de quadrantes — matriz de decisão 2×2
x-desc: 'Referência rápida do x-cmd/draw `type=quadrant`. Uma família de diagramas de decisão de negócio: a matriz 2×2 (BCG, Eisenhower) e a cruz de dois eixos (priorização). Parâmetros: `quadrants=` quatro nomes de célula, `quaddescs=` quatro notas, `quadlabels=` rótulos extras por célula, `frame=box|cross`, `xlabel=`/`ylabel=` títulos dos eixos, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` pontas dos eixos, `items=` pontos (`name@x,y`, 0..1).'
x-sidebar: gráfico de quadrantes
x-keywords: gráfico de quadrantes, draw, svg, matriz BCG, matriz de Eisenhower, matriz de decisão, matriz 2x2, priorização
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'gráfico de quadrantes do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 01-quadrant'
---

# Gráfico de quadrantes — matriz de decisão 2×2

Dois quadros, um tipo de gráfico.

**Quadro de matriz** (`frame=box`, o padrão quando as células são dadas) — quatro
células rotuladas num painel de cantos arredondados, dois eixos com setas. A matriz
de crescimento e participação da BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matriz BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

A matriz de urgência e importância de Eisenhower:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matriz de Eisenhower](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Quadro em cruz** (`frame=cross`) — só os dois eixos com setas cruzando no
centro, rótulos nas quatro pontas, pontos colocados por coordenada. Use quando
não houver células, só eixos e itens — por exemplo, ordenar iniciativas pelo custo
frente ao valor estratégico:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Priorização](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Parâmetros

| parâmetro | significado | padrão |
| --- | --- | --- |
| `quadrants=` | quatro nomes de célula, separados por vírgula — **superior esquerdo, superior direito, inferior esquerdo, inferior direito** | — |
| `quaddescs=` | quatro notas de célula, separadas por **ponto e vírgula** (mesma ordem) | — |
| `quadlabels=` | rótulos extras por célula: quatro grupos separados por `;`, rótulos dentro do grupo por `\|` | — |
| `frame=` | `box` (matriz) ou `cross` (só eixos) | `box` quando há células, senão `cross` |
| `xlabel=` / `ylabel=` | títulos dos eixos, desenhados ao lado da ponta positiva | — |
| `xlow=` / `xhigh=` | rótulos das pontas do eixo horizontal | `低` / `高` |
| `ylow=` / `yhigh=` | rótulos das pontas do eixo vertical | `低` / `高` |
| `items=` | pontos: `name@x,y`, separados por ponto e vírgula; `x`/`y` vão de 0 a 1 | — |
| `d=` | a especificação inteira como JSON | — |
| `title=` | título do gráfico | — |

As células são **opcionais**: um gráfico só com rótulos de eixo desenha o quadro em cruz,
e um só com `items=` desenha eixos mais pontos.

## A forma `d=`

```json
{
  "title": "BCG 增长-份额矩阵",
  "xlabel": "相对市场份额", "ylabel": "市场增长率",
  "xlow": "低", "xhigh": "高", "ylow": "低", "yhigh": "高",
  "groups": [
    { "name": "问题业务", "note": "高增长 · 低份额 —— 要么投钱翻盘,要么及时止损" },
    { "name": "明星业务", "note": "高增长 · 高份额 —— 加投资源守住份额" },
    { "name": "瘦狗业务", "note": "低增长 · 低份额 —— 收缩或剥离,别再投钱" },
    { "name": "现金牛", "note": "低增长 · 高份额 —— 收割现金,反哺主业" }
  ],
  "items": [{ "name": "新业务", "x": 0.82, "y": 0.86 }]
}
```

Uma célula pode levar um nome, uma nota e rótulos laterais extras:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Armadilhas

- **A ordem das células é fixa**: superior esquerdo, superior direito, inferior esquerdo, inferior direito — a ordem em que você as lê. Uma ordem errada não é erro, só um gráfico diferente.
- **Exatamente quatro células quando você as informa**: menos ou mais vira 400. Sem célula alguma você recebe o quadro em cruz (só eixos).
- **`quaddescs=` separa por ponto e vírgula** — as notas costumam ter vírgulas, e a vírgula fica reservada aos nomes das células.
- **As coordenadas dos pontos são 0..1** (0 = ponta baixa do eixo, 1 = ponta alta); valores fora da faixa são limitados, não rejeitados.
- **Os rótulos das pontas dos eixos vêm por padrão como 低/高** — para um público que não lê chinês, defina `xlow`/`xhigh`/`ylow`/`yhigh`.
