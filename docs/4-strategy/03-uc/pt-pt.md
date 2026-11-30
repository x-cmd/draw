---
x-title: 'Diagrama de casos de utilização — quem o usa, e para quê'
x-desc: 'Diagrama de casos de utilização do x-cmd/draw (`/draw/uc`). Atores em figura de pauzinhos, casos de utilização ovais, uma fronteira de sistema e dependências `<<include>>` / `<<extend>>`. Parâmetros: `n=` elemento (`id;actor|label` ou `id;uc|label`), `e=` associação, `b=` fronteira, `title=`, `w=/h=`.'
x-sidebar: diagrama de casos de utilização
x-keywords: 'diagrama de casos de utilização, draw, svg, uml, ator, fronteira do sistema'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de casos de utilização do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 03-uc'
---

# Diagrama de casos de utilização — quem o usa, e para quê

Atores à esquerda como figuras de pauzinhos, casos de utilização à direita como ovais, e o próprio sistema numa caixa à volta.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![Para que serve o draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parâmetros

| parâmetro | significado | predefinição |
| --- | --- | --- |
| `n=` | um elemento: `id;actor\|label[;sub]` ou `id;uc\|label[;sub]` | — |
| `e=` | uma associação: `from;to[;label]` | — |
| `b=` | a fronteira do sistema: `label;id id …` | — |
| `actors=` | colocar os atores à direita em vez de à esquerda | `left` |
| `title=` | título do diagrama | — |
| `w=` / `h=` | tamanho da tela | tamanho natural |
| `v=` | fixar a resposta numa versão | a mais recente |

## 2. Como é desenhado

- Os **atores** são figuras de pauzinhos numa coluna; os **casos de utilização** são ovais numa coluna própria. `actors=right` troca os dois lados.
- **As associações são ortogonais** — saem do ator, descem pelo intervalo entre as duas colunas e entram no oval, pelo que um ator que alcança vários casos de utilização nunca desenha por cima de um oval.
- **Uma associação** é um traço contínuo. Uma etiqueta `<<include>>` ou `<<extend>>` torna-a uma dependência tracejada — é a forma UML de dizer «este caso de utilização precisa sempre daquele».
- **A fronteira do sistema** (`b=`) é a caixa tracejada à volta dos casos de utilização.

## 3. Cuidados

- **O género é `actor` ou `uc`** — qualquer outro valor dá 400.
- **Uma fronteira só emoldura casos de utilização** — incluir um ator desenha a caixa também à volta do ator.
- **Os casos de utilização ficam empilhados numa coluna** — a ordem no URL é a ordem a partir de cima.
- **Um `+` numa etiqueta tem de ser codificado** (`%2B`), como em todo o lado.
