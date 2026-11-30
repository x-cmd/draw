---
x-title: indicador — monitorização de um único valor
x-desc: 'Referência rápida do x-cmd/draw `type=gauge`. Monitorização de um único valor (CPU / memória / progresso / taxa de conclusão). Parâmetros: `value=` valor atual, `max=` máximo (predefinição 100), `label=` nome do indicador, `t=` estilo.'
x-sidebar: indicador
x-keywords: indicador, monitorização de valor único, draw, svg, gauge
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'indicador do draw'
      inLanguage: 'pt-PT'
      about: 'indicador do x-cmd/draw'
---

# indicador — monitorização de um único valor

## Exemplos (o URL mostra o que se obtém; clique para explorar)

**Utilização de CPU**

```text
https://x-cmd.com/draw?type=gauge&value=72&max=100&label=CPU%25&title=Server%20load
```

[![Utilização de CPU](https://x-cmd.com/draw?type=gauge&value=72&max=100&label=CPU%25&title=Server%20load)](https://x-cmd.com/draw/explore?type=gauge&value=72&max=100&label=CPU%25&title=Server%20load)

**Memória**

```text
https://x-cmd.com/draw?type=gauge&value=4.2&max=8&label=Memory%20%28GB%29&title=Memory%20usage
```

[![Memória](https://x-cmd.com/draw?type=gauge&value=4.2&max=8&label=Memory%20%28GB%29&title=Memory%20usage)](https://x-cmd.com/draw/explore?type=gauge&value=4.2&max=8&label=Memory%20%28GB%29&title=Memory%20usage)

**Progresso**

```text
https://x-cmd.com/draw?type=gauge&value=340&max=500&label=Tickets%20resolved&title=Sprint
```

[![Progresso](https://x-cmd.com/draw?type=gauge&value=340&max=500&label=Tickets%20resolved&title=Sprint)](https://x-cmd.com/draw/explore?type=gauge&value=340&max=500&label=Tickets%20resolved&title=Sprint)

**SLA**

```text
https://x-cmd.com/draw?type=gauge&value=99.95&max=100&label=SLA%25&unit=%25
```

[![SLA](https://x-cmd.com/draw?type=gauge&value=99.95&max=100&label=SLA%25&unit=%25)](https://x-cmd.com/draw/explore?type=gauge&value=99.95&max=100&label=SLA%25&unit=%25)

**Vários anéis (labels+values)**

```text
https://x-cmd.com/draw?type=gauge&labels=cpu,mem,io&values=72,58,40&max=100&title=Node%20health
```

[![Vários anéis (labels+values)](https://x-cmd.com/draw?type=gauge&labels=cpu,mem,io&values=72,58,40&max=100&title=Node%20health)](https://x-cmd.com/draw/explore?type=gauge&labels=cpu,mem,io&values=72,58,40&max=100&title=Node%20health)

**Gradiente (t=gradient)**

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=CI%20pass%20rate&value=87&max=100
```

[![Gradiente (t=gradient)](https://x-cmd.com/draw?type=gauge&t=gradient&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=CI%20pass%20rate&value=87&max=100)

Um "indicador de progresso" de valor único. **Utilização típica**: CPU / memória / SLA / taxa de conclusão / valor atual face à meta.

---

## Parâmetros

| parâmetro | significado | predefinição |
| --- | --- | --- |
| `value=` | valor atual | ✓ |
| `max=` | máximo (escala completa) | 100 |
| `label=` | nome do indicador | — |
| `t=` | estilo (a predefinição muda de cor) | — |
| `unit=` | unidade | — |

---



---

## Armadilhas

- **Um indicador por gráfico**: não se desenham vários; para vários valores use [combo](../09-combo/en.md) ou [line](../04-line/en.md)
- **`max` demasiado baixo**: o ponteiro fica preso no máximo e perde-se a precisão
- **Tema escuro**: a mudança de cor do indicador nota-se mais no modo escuro
