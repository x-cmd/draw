---
x-title: 'gráfico de área — linha mais preenchimento, destaca a acumulação'
x-desc: 'Referência rápida do x-cmd/draw `type=area`. Linha e preenchimento por baixo, destaca a acumulação / os totais (face ao valor «instantâneo» de line). Os mesmos parâmetros de line: x + y ou series.'
x-sidebar: gráfico de área
x-keywords: 'area chart, gráfico de área, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico de área'
      inLanguage: 'pt-PT'
      about: 'gráfico de área do x-cmd/draw'
---

# gráfico de área — linha mais preenchimento, destaca a acumulação

## Exemplos (o que vê é o que o URL devolve; clique para explorar)

**Área de duas séries (evil predefinição)**

```text
https://x-cmd.com/draw?type=area&labels=Mon,Tue,Wed,Thu&series=web:30,42,38,50&series=cli:12,18,9,14&title=Signups
```

[![Área de duas séries (evil predefinição)](https://x-cmd.com/draw?type=area&labels=Mon,Tue,Wed,Thu&series=web:30,42,38,50&series=cli:12,18,9,14&title=Signups)](https://x-cmd.com/draw/explore?type=area&labels=Mon,Tue,Wed,Thu&series=web:30,42,38,50&series=cli:12,18,9,14&title=Signups)

**Uma série**

```text
https://x-cmd.com/draw?type=area&labels=Jan,Feb,Mar,Apr,May,Jun&values=10,30,25,50,40,70&title=Cumulative
```

[![Uma série](https://x-cmd.com/draw?type=area&labels=Jan,Feb,Mar,Apr,May,Jun&values=10,30,25,50,40,70&title=Cumulative)](https://x-cmd.com/draw/explore?type=area&labels=Jan,Feb,Mar,Apr,May,Jun&values=10,30,25,50,40,70&title=Cumulative)

**Feito à mão (t=star)**

```text
https://x-cmd.com/draw?type=area&t=star&labels=Mon,Tue,Wed,Thu&values=3,5,4,6&title=Mood
```

[![Feito à mão (t=star)](https://x-cmd.com/draw?type=area&t=star&labels=Mon,Tue,Wed,Thu&values=3,5,4,6&title=Mood)](https://x-cmd.com/draw/explore?type=area&t=star&labels=Mon,Tue,Wed,Thu&values=3,5,4,6&title=Mood)

**Editorial (t=opendata, source=)**

```text
https://x-cmd.com/draw?type=area&t=opendata&labels=2019,2020,2021,2022,2023,2024&values=1.2,2.8,6.4,14.1,28.6,51.0&title=AI%20adoption&source=internal%20survey
```

[![Editorial (t=opendata, source=)](https://x-cmd.com/draw?type=area&t=opendata&labels=2019,2020,2021,2022,2023,2024&values=1.2,2.8,6.4,14.1,28.6,51.0&title=AI%20adoption&source=internal%20survey)](https://x-cmd.com/draw/explore?type=area&t=opendata&labels=2019,2020,2021,2022,2023,2024&values=1.2,2.8,6.4,14.1,28.6,51.0&title=AI%20adoption&source=internal%20survey)

**Píxel (t=pixel)**

```text
https://x-cmd.com/draw?type=area&t=pixel&labels=a,b,c,d,e&values=2,4,3,5,4&title=Load
```

[![Píxel (t=pixel)](https://x-cmd.com/draw?type=area&t=pixel&labels=a,b,c,d,e&values=2,4,3,5,4&title=Load)](https://x-cmd.com/draw/explore?type=area&t=pixel&labels=a,b,c,d,e&values=2,4,3,5,4&title=Load)

Linha e preenchimento por baixo, **destaca a acumulação / os totais** (face aos «valores instantâneos» de line).

Os mesmos parâmetros de `line`: x / y / series / title / unit.

---



---

## gráfico de área e line

- **line**: destaca o **valor em cada instante**
- **area**: destaca a **acumulação** ou a **grandeza global**

A área empilhada serve sobretudo para «como a quota muda ao longo do tempo».
