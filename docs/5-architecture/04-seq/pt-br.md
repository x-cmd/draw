---
x-title: Diagrama de sequência — quem fala com quem, e em que ordem
x-desc: 'Diagrama de sequência do x-cmd/draw (`/draw/seq`). Participantes no alto, uma mensagem por linha, o tempo desce — a ordem dos parâmetros `e=` é a ordem das mensagens. Parâmetros: `n=` participante, `e=` mensagem (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: diagrama de sequência
x-keywords: diagrama de sequência, draw, svg, uml, interação, linha de vida
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de sequência do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 04-seq'
---

# Diagrama de sequência — quem fala com quem, e em que ordem

Um diagrama de sequência de verdade: os participantes ficam no alto, cada
mensagem cai numa linha, o tempo corre para baixo. **A ordem dos parâmetros
`e=` na URL é a ordem das mensagens** — escreva na ordem em que acontecem.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Um pedido](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `n=` | um participante: `id;type;label[;sub][;pos]` — um por participante | — |
| `e=` | uma mensagem: `from;to[;label][;dash]` — repita na ordem em que acontecem | — |
| `f=` | um ramo: `kind;guard;start;end` — índices da mensagem, as duas pontas inclusas | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | tamanho da tela | tamanho natural |
| `v=` | congelar a resposta numa versão | a mais recente |

Os tipos de participante são os mesmos de todo lugar — `fe` (o seu
aplicativo), `be` (um serviço), `db` (um armazenamento), `cloud`, `ext`,
`sec`, `bus`, `svc` — e eles colorem a caixa do cabeçalho.

## 2. Como é desenhado

- **Os participantes** ficam numa fileira; `pos` (`r0c0`, `r0c1`, …) diz qual coluna.
- **As linhas de vida** descem da caixa de cada participante.
- **Uma mensagem** é uma seta de uma linha de vida até a outra, na própria linha.
- **Um retorno** é a mesma seta tracejada — escreva `dash` como último campo: `e=worker;app;200 with metadata;dash`.
- **As barras de ativação** — a barra fina na linha de vida — marcam o trecho em que aquele participante está ocupado: vai da mensagem que ele recebeu até a próxima que ele envia.

## 3. Fragmentos — alt / else / opt / loop

Um ramo é uma caixa em volta das mensagens que cobre.
`f=kind;guard;start;end` diz quais: **os índices das mensagens são a ordem dos
parâmetros `e=`**, contados a partir de zero.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** com um **`else`** em seguida compartilham uma caixa, com um divisor tracejado entre os dois ramos — o jeito UML de dizer «um destes acontece».
- **`opt`** (opcional), **`loop`**, **`par`** e **`break`** são caixas simples.
- O tipo é o primeiro campo, então o rótulo na caixa se lê `alt [ok]`.

## 4. Armadilhas

- **A ordem na URL é a ordem no tempo.** O motor não ordena; desenha a mensagem 1 na primeira linha e a mensagem 2 na segunda.
- **Um `+` num rótulo precisa ser codificado** (`%2B`) — numa query, um `+` nu significa espaço.
- **Uma mensagem para um participante desconhecido é 400**, não uma seta que sumiu.
- **Um participante precisa de um `pos`** (`r0c0`, `r0c1`, …), senão cai em cima de outro.
- **Os índices de um fragmento têm de existir** — `f=alt;ok;0;9` em três mensagens é 400, não uma caixa cortada em silêncio.
