---
x-title: 'referência rápida de estilos — catálogo de `t=` por gráfico'
x-desc: 'Referência rápida e transversal dos estilos (`t=`) do x-cmd/draw. O mesmo nome de estilo desenha diferente em cada gráfico (por exemplo, `evil` são fatias arredondadas no pie e uma linha grossa no line). Os artigos de cada gráfico têm os exemplos completos; esta página é o índice entre gráficos.'
x-sidebar: estilos
x-keywords: 'estilos do draw, t=, evil, opendata, market-mono, progress, revenue'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'referência rápida de estilos do draw'
      inLanguage: 'pt-BR'
      about: 'índice transversal de t= do x-cmd/draw'
---

# referência rápida de estilos — catálogo de `t=` por gráfico

---

Os estilos (`t=`) controlam o visual do gráfico. **O mesmo estilo desenha diferente em cada gráfico** — `evil` no pie são fatias arredondadas, no line é uma linha grossa e forte.

---

## 1. Consulta por gráfico

Cada gráfico tem o próprio estilo padrão e a lista de `t=` disponível. Os exemplos completos estão no artigo de cada um.

| gráfico | `t=` padrão | outros disponíveis | artigo dedicado |
| --- | --- | --- | --- |
| `pie` | `opendata` | `evil` `evil-mono` `market-mono` `progress` `revenue` `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [pie](../../2-data-charts/01-pie/en.md) |
| `bar` | `evil` | `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [bar](../../2-data-charts/02-bar/en.md) |
| `hbar` | `evil` | `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [hbar](../../2-data-charts/03-hbar/en.md) |
| `line` | `evil` | `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [line](../../2-data-charts/04-line/en.md) |
| `area` | `evil` | — | [area](../../2-data-charts/05-area/en.md) |
| `radar` | `evil` | — | [radar](../../2-data-charts/06-radar/en.md) |
| `gauge` | o padrão muda de cor | — | [gauge](../../2-data-charts/07-gauge/en.md) |
| `scatter` | `evil` | — | [scatter](../../2-data-charts/08-scatter/en.md) |
| `combo` | `evil` | — | [combo](../../2-data-charts/09-combo/en.md) |
| `sankey` | `evil` | `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [sankey](../../3-relations/01-sankey/en.md) |
| `butterfly` | `base` (limpo: sem trilha, sem linhas verticais) | `track` (acrescenta a trilha) `grid` (acrescenta as linhas de marca) `scale` (os dois) | [butterfly](../../2-data-charts/11-butterfly/en.md) |
| `calendar` | `base` (no jeito Apple: cartão branco, linhas finíssimas, o dia de hoje num disco vermelho) | `mono` (cinza, para impressão) | [calendar](../../2-data-charts/12-calendar/en.md) |
| `qr` | padrão preto no branco | `invert=1` inverte | [qr](../../7-infographics/01-qr/en.md) |

---

## 2. Catálogo de estilos (pelo caráter visual)

| `t=` | visual | uso |
| --- | --- | --- |
| `opendata` | rótulos fora, título editorial, colorido | geral, fatia de mercado, relatórios |
| `evil` | arredondado, contrastante, vãos brancos | moderno, visual forte |
| `evil-mono` | sólido + linhas-guia para fora, monocromático | impressão P&B, documentos monocromáticos |
| `market-mono` | cinza conforme a profundidade da fatia | relatórios de negócio, formal |
| `progress` | anel de progresso pontilhado, porcentagem no centro | pesquisas, enquetes |
| `revenue` | gradiente diagonal, legenda à direita | análise de faturamento, bem colorido |
| `macaron` | tons de doce numa escada de luminosidade, cartão creme, cantos bem arredondados, sem linhas de grade | apps de consumo, comida e bebida, crianças, primeiros passos |
| `wabi-sabi` | tons de terra — musgo/casca/argila/areia, cartão de reboco de cal, cantos quase retos | artesanato, interiores, vida lenta, marcas de comida |
| `primer` | acentos funcionais do GitHub Primer, tela transparente, grade sólida finíssima | READMEs, issues, PRs — qualquer coisa embutida no github.com |
| `morandi` | cada matiz puxado para o cinza, cartão de papel, sálvia/azul-névoa/malva empoeirado | produtos de conteúdo contidos, cultura, leitura |
| `nordic` | azuis frios de neve/geada/fiorde com acentos de terracota e mostarda | produtos enxutos, lar, marcas nórdicas |
| `salmon` | papel salmão com bordô/oxford/verde-azulado, título editorial | páginas financeiras, resumos de pesquisa |
| `neon` | vazio quase preto com ciano/magenta/limão fluorescentes, linhas que brilham | ferramentas de dev, terminais, páginas cyber |

> Esses sete são **skins entre gráficos**: um nome de família compartilha paleta e neutros (tinta/cartão/grade) em pie/bar/hbar/line, com um conjunto escuro correspondente; diagramas de arquitetura (`/draw/arch2`, `/draw/cloud`) também aceitam o mesmo `t=`. Fonte da paleta: [x-cmd/color](https://www.x-cmd.com/color/). Um gráfico sem essa família cai em silêncio no padrão (sem erro).

---

## 2.5. Cores semânticas (`colors=` slots + `highlight=`)

A decisão de cor se divide em três camadas: estrutural (eixos/grade/tinta — o sistema), padrões de série (posicional — o sistema) e **semântica (quem escreve os dados nomeia um slot; o sistema resolve contra o `t=` atual)**. Cada item de `colors=` pode ser qualquer um destes:

| forma | significado | exemplo |
| --- | --- | --- |
| slot de papel | `primary` `success` `warning` `danger` `info` `accent` — resolvido por `t=` | `colors=success,info,danger` |
| slot posicional | `s1`..`s10` — a enésima cor da paleta da família | `colors=s3,s1,s2` |
| hex | `#RRGGBB` literal (a saída de emergência humana; sai do tema) | `colors=%23FF0000` |

**O semântico sobrevive à troca de skin**: `danger` é o vermelho do GitHub `#CF222E` sob `t=primer` e um coral fundo sob `t=macaron`. Itens vazios mantêm o alinhamento posicional (`colors=primary,,info`). Em gráficos de várias séries (bar/line) `colors=` corre em paralelo às séries; em pie/hbar, em paralelo às categorias. Famílias antigas sem tabela de papéis (evil etc.) rejeitam nomes de slot com um 400 que lista as famílias que os aceitam — sem alternativa silenciosa.

```sh
curl "https://www.x-cmd.com/draw?type=hbar&t=primer&labels=Stable,Beta,EOL&values=80,15,5&colors=success,info,danger"
```

`highlight=<label>` (separe vários por vírgula): os itens nomeados ficam com a cor, o resto cai na escada de cinza da própria família — um sinal só, sem cor nova.

```sh
curl "https://www.x-cmd.com/draw?type=pie&t=macaron&labels=...&highlight=Chrome"
```

---

## 3. Escuro / claro

Tema por `scheme=dark|light`. **Todos os gráficos aceitam**.

```sh
# Force dark
curl "https://x-cmd.com/draw?type=pie&scheme=dark&labels=A,B,C&values=10,20,30"

# Default follows system
curl "https://x-cmd.com/draw?type=pie&labels=A,B,C&values=10,20,30"
```

Quando `scheme=dark`:
- O fundo escurece
- O texto inverte
- Alguns estilos (evil, revenue) ajustam sozinhos a saturação

---

## 4. Armadilhas

- **Estilos não são universais**: nem todo gráfico aceita todos os valores de `t=` — veja o artigo daquele gráfico
- **O mesmo `t=` desenha bem diferente em cada gráfico**: `evil` são fatias arredondadas no pie, linha grossa e forte no line
- **`scheme` mexe na cor, não na estrutura**
