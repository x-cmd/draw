---
x-title: 'Diagrama de casos de uso — quem usa, e para quê'
x-desc: 'Diagrama de casos de uso do x-cmd/draw (`/draw/uc`). Atores de palito, casos de uso ovais, um limite de sistema e dependências `<<include>>` / `<<extend>>`. Parâmetros: `n=` elemento (`id;actor|label` ou `id;uc|label`), `e=` associação, `b=` limite, `title=`, `w=/h=`.'
x-sidebar: diagrama de casos de uso
x-keywords: 'diagrama de casos de uso, draw, svg, uml, ator, limite do sistema'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama de casos de uso do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 03-uc'
---

# Diagrama de casos de uso — quem usa, e para quê

Atores à esquerda como bonecos de palito, casos de uso à direita como ovais, e o próprio sistema em uma caixa ao redor.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![Para que serve o draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parâmetros

| parâmetro | significado | padrão |
| --- | --- | --- |
| `n=` | um elemento: `id;actor\|label[;sub]` ou `id;uc\|label[;sub]` | — |
| `e=` | uma associação: `from;to[;label]` | — |
| `b=` | o limite do sistema: `label;id id …` | — |
| `actors=` | pôr os atores à direita em vez de à esquerda | `left` |
| `title=` | título do diagrama | — |
| `w=` / `h=` | tamanho da tela | tamanho natural |
| `v=` | congelar a resposta numa versão | a mais recente |

## 2. Como é desenhado

- **Atores** são bonecos de palito numa coluna; **casos de uso** são ovais numa coluna própria. `actors=right` troca os dois lados.
- **As associações são ortogonais** — saem do ator, descem pelo vão entre as duas colunas e entram no oval, então um ator que alcança vários casos de uso nunca desenha por cima de um oval.
- **Uma associação** é uma linha cheia. Um rótulo `<<include>>` ou `<<extend>>` vira uma dependência tracejada — é o jeito UML de dizer "este caso de uso sempre precisa daquele".
- **O limite do sistema** (`b=`) é a caixa tracejada em volta dos casos de uso.

## 3. Armadilhas

- **O tipo é `actor` ou `uc`** — qualquer outra coisa é um 400.
- **Um limite só emoldura casos de uso** — colocar um ator dentro desenha a caixa em volta do ator também.
- **Os casos de uso ficam empilhados numa coluna** — a ordem na URL é a ordem de cima para baixo.
- **Um `+` num rótulo tem de ser codificado** (`%2B`), como em todo lugar.
