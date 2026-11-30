---
x-title: medidor — monitoramento de um único valor
x-desc: 'Referência rápida do x-cmd/draw `type=gauge`. Monitoramento de um único valor (CPU / memória / progresso / taxa de conclusão). Parâmetros: `value=` valor atual, `max=` máximo (padrão 100), `label=` nome do medidor, `t=` estilo.'
x-sidebar: medidor
x-keywords: medidor, monitoramento de valor único, draw, svg, gauge
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'medidor do draw'
      inLanguage: 'pt-BR'
      about: 'medidor do x-cmd/draw'
---

# medidor — monitoramento de um único valor

## Exemplos (a URL mostra o que você vê; clique para explorar)

**Uso de CPU**

```text
https://x-cmd.com/draw?type=gauge&value=72&max=100&label=CPU%25&title=Server%20load
```

[![Uso de CPU](https://x-cmd.com/draw?type=gauge&value=72&max=100&label=CPU%25&title=Server%20load)](https://x-cmd.com/draw/explore?type=gauge&value=72&max=100&label=CPU%25&title=Server%20load)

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

**Degradê (t=gradient)**

```text
https://x-cmd.com/draw?type=gauge&t=gradient&title=CI%20pass%20rate&value=87&max=100
```

[![Degradê (t=gradient)](https://x-cmd.com/draw?type=gauge&t=gradient&title=CI%20pass%20rate&value=87&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=gradient&title=CI%20pass%20rate&value=87&max=100)

Um "medidor de progresso" de valor único. **Uso típico**: CPU / memória / SLA / taxa de conclusão / valor atual contra a meta.

---

## Parâmetros

| parâmetro | significado | padrão |
| --- | --- | --- |
| `value=` | valor atual | ✓ |
| `max=` | máximo (escala cheia) | 100 |
| `label=` | nome do medidor | — |
| `t=` | estilo (o padrão muda de cor) | — |
| `unit=` | unidade | — |

---



---

## Pegadinhas

- **Um medidor por gráfico**: não desenhe vários; para vários valores use [combo](../09-combo/en.md) ou [line](../04-line/en.md)
- **`max` pequeno demais**: o ponteiro gruda no máximo e a precisão se perde
- **Tema escuro**: a mudança de cor do medidor aparece mais no modo escuro
