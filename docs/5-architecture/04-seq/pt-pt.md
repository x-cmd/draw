---
x-title: Diagrama de sequência — quem fala com quem e por que ordem
x-desc: 'Diagrama de sequência do x-cmd/draw (`/draw/seq`). Participantes no cimo, uma mensagem por linha, o tempo desce — a ordem dos parâmetros `e=` é a ordem das mensagens. Parâmetros: `n=` participante, `e=` mensagem (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: diagrama de sequência
x-keywords: diagrama de sequência, draw, svg, uml, interação entre participantes, linha de vida
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de sequência no draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 04-seq'
---

# Diagrama de sequência — quem fala com quem e por que ordem

Um diagrama de sequência a sério: os participantes ficam no cimo, cada
mensagem cai numa linha e o tempo corre para baixo. **A ordem dos parâmetros
`e=` no URL é a ordem das mensagens** — escreva-os à medida que acontecem.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Um único pedido](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `n=` | um participante: `id;type;label[;sub][;pos]` — um por participante | — |
| `e=` | uma mensagem: `from;to[;label][;dash]` — repita pela ordem em que ocorrem | — |
| `f=` | um ramo: `kind;guard;start;end` — índices da mensagem, ambos os extremos incluídos | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | tamanho da área de desenho | tamanho natural |
| `v=` | fixar a resposta numa versão | a mais recente |

Os tipos de participante são os mesmos do resto — `fe` (a sua aplicação),
`be` (um serviço), `db` (um armazém), `cloud`, `ext`, `sec`, `bus`, `svc` —
e colorem a caixa do cabeçalho.

## 2. Como se desenha

- **Os participantes** ficam numa fila; `pos` (`r0c0`, `r0c1`, …) indica a coluna.
- **As linhas de vida** descem a partir da caixa de cada participante.
- **Uma mensagem** é uma seta de uma linha de vida para a outra, na sua própria linha.
- **Um retorno** é a mesma seta a tracejado — escreva `dash` como último campo: `e=worker;app;200 with metadata;dash`.
- **As barras de ativação** — a barra fina sobre a linha de vida — marcam o troço em que esse participante está ocupado: vai da mensagem recebida até à seguinte que envia.

## 3. Os fragmentos — alt / else / opt / loop

Um ramo é uma caixa em torno das mensagens que cobre.
`f=kind;guard;start;end` indica quais: **os índices das mensagens são a ordem
dos parâmetros `e=`**, contados a partir de zero.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** seguido de **`else`** partilham uma caixa, com um separador tracejado entre os dois ramos — a forma UML de dizer «acontece um destes».
- **`opt`** (facultativo), **`loop`**, **`par`** e **`break`** são caixas simples.
- O tipo é o primeiro campo, pelo que a etiqueta na caixa lê-se `alt [ok]`.

## 4. Armadilhas

- **A ordem no URL é a ordem no tempo.** O motor não ordena; desenha a mensagem 1 na primeira linha e a mensagem 2 na segunda.
- **Um `+` numa etiqueta tem de ser codificado** (`%2B`) — numa query, um `+` nu significa um espaço.
- **Uma mensagem para um participante desconhecido é um 400**, não uma seta omitida.
- **Um participante precisa de um `pos`** (`r0c0`, `r0c1`, …), caso contrário fica por cima de outro.
- **Os índices de um fragmento têm de existir** — `f=alt;ok;0;9` em três mensagens dá 400, não uma caixa cortada em silêncio.
