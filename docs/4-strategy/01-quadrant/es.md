---
x-title: Gráfico de cuadrantes — matriz de decisión 2×2
x-desc: 'Referencia rápida de x-cmd/draw `type=quadrant`. Una familia de diagramas de decisión de negocio: la matriz 2×2 (BCG, Eisenhower) y la cruz de dos ejes (priorización). Parámetros: `quadrants=` cuatro nombres de celda, `quaddescs=` cuatro notas, `quadlabels=` etiquetas extra por celda, `frame=box|cross`, `xlabel=`/`ylabel=` títulos de eje, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` extremos de eje, `items=` puntos (`name@x,y`, 0..1).'
x-sidebar: gráfico de cuadrantes
x-keywords: gráfico de cuadrantes, draw, svg, matriz BCG, matriz de Eisenhower, matriz de decisión, matriz 2x2, priorización
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'gráfico de cuadrantes de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 01-quadrant'
---

# Gráfico de cuadrantes — matriz de decisión 2×2

Dos marcos, un tipo de gráfico.

**Marco de matriz** (`frame=box`, el predeterminado cuando se dan las celdas) — cuatro
celdas con nombre en un panel redondeado, dos ejes con flecha. La matriz de crecimiento y cuota de BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matriz BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

La matriz de urgencia e importancia de Eisenhower:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matriz de Eisenhower](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Marco de cruz** (`frame=cross`) — solo los dos ejes con flecha que se cruzan en el
centro, etiquetas en los cuatro extremos, puntos colocados por coordenada. Úselo cuando
no hay celdas, solo ejes y elementos — por ejemplo, ordenar iniciativas por coste
frente a valor estratégico:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Priorización](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Parámetros

| parámetro | significado | predeterminado |
| --- | --- | --- |
| `quadrants=` | cuatro nombres de celda, separados por comas — **arriba a la izquierda, arriba a la derecha, abajo a la izquierda, abajo a la derecha** | — |
| `quaddescs=` | cuatro notas de celda, separadas por **punto y coma** (el mismo orden) | — |
| `quadlabels=` | etiquetas extra por celda: cuatro grupos separados por `;`, las etiquetas de un grupo por `\|` | — |
| `frame=` | `box` (matriz) o `cross` (solo ejes) | `box` si hay celdas, si no `cross` |
| `xlabel=` / `ylabel=` | títulos de eje, dibujados junto al extremo positivo | — |
| `xlow=` / `xhigh=` | etiquetas de los extremos del eje horizontal | `低` / `高` |
| `ylow=` / `yhigh=` | etiquetas de los extremos del eje vertical | `低` / `高` |
| `items=` | puntos: `name@x,y`, separados por punto y coma; `x`/`y` van de 0..1 | — |
| `d=` | toda la especificación como JSON | — |
| `title=` | título del gráfico | — |

Las celdas son **opcionales**: un gráfico solo con etiquetas de eje dibuja el marco de cruz,
y uno solo con `items=` dibuja ejes más puntos.

## La forma `d=`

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

Una celda puede llevar un nombre, una nota y etiquetas laterales extra:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Tropiezos

- **El orden de las celdas es fijo**: arriba a la izquierda, arriba a la derecha, abajo a la izquierda, abajo a la derecha — el orden en que se leen. Un orden equivocado no es un error, solo otro gráfico.
- **Exactamente cuatro celdas cuando las da**: menos o más es un 400. Sin celda alguna obtiene el marco de cruz (solo ejes).
- **`quaddescs=` se separa por punto y coma** — las notas suelen llevar comas, y la coma queda reservada a los nombres de celda.
- **Las coordenadas de los puntos son 0..1** (0 = extremo bajo del eje, 1 = extremo alto); los valores fuera de rango se recortan, no se rechazan.
- **Las etiquetas de los extremos de eje son por defecto 低/高** — para un público que no lea chino, ponga `xlow`/`xhigh`/`ylow`/`yhigh`.
