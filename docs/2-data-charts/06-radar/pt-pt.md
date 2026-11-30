---
x-title: gráfico de radar — comparação em várias dimensões
x-desc: 'Referência rápida do x-cmd/draw `type=radar`. Comparação em várias dimensões (produtos / candidatos / planos pontuados em vários eixos). Parâmetros: labels= dimensões + values= pontuações ou series= vários objetos. O intervalo costuma ser 0-100.'
x-sidebar: gráfico de radar
x-keywords: 'radar chart, gráfico de radar, draw, svg, multi-dimension'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw gráfico de radar'
      inLanguage: 'pt-PT'
      about: 'gráfico de radar do x-cmd/draw'
---

# gráfico de radar — comparação em várias dimensões

## Exemplos (o que vê é o que o URL devolve; clique para explorar)

**Um objeto (base)**

```text
https://x-cmd.com/draw?type=radar&labels=Speed,Quality,Price,Support,UX&values=85,90,70,80,95&title=Product
```

[![Um objeto (base)](https://x-cmd.com/draw?type=radar&labels=Speed,Quality,Price,Support,UX&values=85,90,70,80,95&title=Product)](https://x-cmd.com/draw/explore?type=radar&labels=Speed,Quality,Price,Support,UX&values=85,90,70,80,95&title=Product)

**Duas séries (t=evil)**

```text
https://x-cmd.com/draw?type=radar&t=evil&labels=Speed,Quality,Price,Support,UX&series=A:85,90,70,80,95&series=B:75,85,90,70,80&title=Comparison
```

[![Duas séries (t=evil)](https://x-cmd.com/draw?type=radar&t=evil&labels=Speed,Quality,Price,Support,UX&series=A:85,90,70,80,95&series=B:75,85,90,70,80&title=Comparison)](https://x-cmd.com/draw/explore?type=radar&t=evil&labels=Speed,Quality,Price,Support,UX&series=A:85,90,70,80,95&series=B:75,85,90,70,80&title=Comparison)

**Três séries (t=evil)**

```text
https://x-cmd.com/draw?type=radar&t=evil&labels=Speed,Quality,Price,Support,UX&series=A:85,90,70,80,95&series=B:75,85,90,70,80&series=C:90,80,60,85,75&title=Benchmark
```

[![Três séries (t=evil)](https://x-cmd.com/draw?type=radar&t=evil&labels=Speed,Quality,Price,Support,UX&series=A:85,90,70,80,95&series=B:75,85,90,70,80&series=C:90,80,60,85,75&title=Benchmark)](https://x-cmd.com/draw/explore?type=radar&t=evil&labels=Speed,Quality,Price,Support,UX&series=A:85,90,70,80,95&series=B:75,85,90,70,80&series=C:90,80,60,85,75&title=Benchmark)

**Píxel (t=xcmd)**

```text
https://x-cmd.com/draw?type=radar&t=xcmd&labels=speed,docs,tests,dx,ci&values=8,6,9,7,5&title=Health
```

[![Píxel (t=xcmd)](https://x-cmd.com/draw?type=radar&t=xcmd&labels=speed,docs,tests,dx,ci&values=8,6,9,7,5&title=Health)](https://x-cmd.com/draw/explore?type=radar&t=xcmd&labels=speed,docs,tests,dx,ci&values=8,6,9,7,5&title=Health)

A predefinição para comparar em várias dimensões. **Utilização típica**: produtos / candidatos / planos pontuados em vários eixos.

---


**Edge contra a origem**

```text
https://x-cmd.com/draw?type=radar&t=evil&labels=latency,tput,errors,uptime,cost&series=edge:8,7,9,8,6&series=origin:6,8,7,9,5&title=Edge%20vs%20origin
```

[![Edge contra a origem](https://x-cmd.com/draw?type=radar&t=evil&labels=latency,tput,errors,uptime,cost&series=edge:8,7,9,8,6&series=origin:6,8,7,9,5&title=Edge%20vs%20origin)](https://x-cmd.com/draw/explore?type=radar&t=evil&labels=latency,tput,errors,uptime,cost&series=edge:8,7,9,8,6&series=origin:6,8,7,9,5&title=Edge%20vs%20origin)

**Seis eixos, duas séries**

```text
https://x-cmd.com/draw?type=radar&t=evil&labels=a,b,c,d,e,f&series=x:8,6,9,7,5,8&series=y:5,7,6,8,9,6&title=Six-axis
```

[![Seis eixos, duas séries](https://x-cmd.com/draw?type=radar&t=evil&labels=a,b,c,d,e,f&series=x:8,6,9,7,5,8&series=y:5,7,6,8,9,6&title=Six-axis)](https://x-cmd.com/draw/explore?type=radar&t=evil&labels=a,b,c,d,e,f&series=x:8,6,9,7,5,8&series=y:5,7,6,8,9,6&title=Six-axis)

## Parâmetros

| parâmetro | significado | obrigatório |
| --- | --- | --- |
| `labels=` | nomes das dimensões (etiquetas dos eixos) | ✓ |
| `values=` | pontuações de um objeto por dimensão | um objeto ✓ |
| `series=A:v1,v2,...&series=B:v1,v2,...` | vários objetos (sobrepostos) | vários objetos ✓ |
| `title=` | título do gráfico | ✗ |

O intervalo costuma ser 0-100 (ou 0-10). **Todas as dimensões têm de usar o mesmo intervalo** para a comparação ser justa.

---



---

## Cuidados

- **O melhor é 3-7 dimensões**: abaixo de 3 a forma não diz nada; acima de 7 fica demasiado denso
- **O mesmo intervalo em todas as dimensões**: misturar 0-100 e 0-10 distorce a comparação
- **Legenda de vários objetos = nome da série**: A/B/C são identificadores de série — troque-os por nomes com sentido
