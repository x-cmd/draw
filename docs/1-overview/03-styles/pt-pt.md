---
x-title: 'consulta rápida de estilos — catálogo de `t=` por gráfico'
x-desc: 'Consulta rápida e transversal dos estilos (`t=`) do x-cmd/draw. O mesmo nome de estilo não fica igual em cada gráfico (por exemplo, `evil` são sectores arredondados no pie e um traço grosso no line). Os artigos de cada gráfico têm os exemplos completos; esta página é o índice entre gráficos.'
x-sidebar: estilos
x-keywords: 'estilos draw, t=, evil, opendata, market-mono, progress, revenue'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'consulta rápida de estilos do draw'
      inLanguage: 'pt-PT'
      about: 'índice entre gráficos de t= do x-cmd/draw'
---

# consulta rápida de estilos — catálogo de `t=` por gráfico

---

Os estilos (`t=`) comandam o aspeto do gráfico. **O mesmo estilo não se desenha igual em cada gráfico** — `evil` no pie são sectores arredondados, no line é um traço grosso e carregado.

---

## 1. Procura por gráfico

Cada gráfico tem o próprio estilo predefinido e a lista de `t=` disponível. Os exemplos completos estão no artigo dedicado.

| gráfico | `t=` predefinido | outros disponíveis | artigo próprio |
| --- | --- | --- | --- |
| `pie` | `opendata` | `evil` `evil-mono` `market-mono` `progress` `revenue` `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [pie](../../2-data-charts/01-pie/en.md) |
| `bar` | `evil` | `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [bar](../../2-data-charts/02-bar/en.md) |
| `hbar` | `evil` | `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [hbar](../../2-data-charts/03-hbar/en.md) |
| `line` | `evil` | `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [line](../../2-data-charts/04-line/en.md) |
| `area` | `evil` | — | [area](../../2-data-charts/05-area/en.md) |
| `radar` | `evil` | — | [radar](../../2-data-charts/06-radar/en.md) |
| `gauge` | a predefinição muda de cor | — | [gauge](../../2-data-charts/07-gauge/en.md) |
| `scatter` | `evil` | — | [scatter](../../2-data-charts/08-scatter/en.md) |
| `combo` | `evil` | — | [combo](../../2-data-charts/09-combo/en.md) |
| `sankey` | `evil` | `macaron` `wabi-sabi` `primer` `morandi` `nordic` `salmon` `neon` | [sankey](../../3-relations/01-sankey/en.md) |
| `butterfly` | `base` (limpo: sem pista, sem linhas verticais) | `track` (acrescenta a pista) `grid` (acrescenta as linhas de marca) `scale` (ambos) | [butterfly](../../2-data-charts/11-butterfly/en.md) |
| `calendar` | `base` (à maneira da Apple: cartão branco, fios de cabelo, o dia de hoje num disco vermelho) | `mono` (cinzento, para impressão) | [calendar](../../2-data-charts/12-calendar/en.md) |
| `qr` | predefinição a preto sobre branco | `invert=1` inverte | [qr](../../7-infographics/01-qr/en.md) |

---

## 2. Catálogo de estilos (pelo carácter visual)

| `t=` | visual | utilização |
| --- | --- | --- |
| `opendata` | etiquetas de fora, título editorial, colorido | geral, quota de mercado, relatórios |
| `evil` | arredondado, contrastante, intervalos brancos | moderno, aspeto forte |
| `evil-mono` | sólido + linhas de chamada para fora, monocromático | impressão a preto e branco, documentos monocromáticos |
| `market-mono` | cinzento conforme a profundidade da quota | relatórios de negócio, formal |
| `progress` | anel de progresso ponteado, percentagem ao centro | inquéritos, sondagens |
| `revenue` | gradiente diagonal, legenda à direita | análise de faturação, bem colorido |
| `macaron` | tons de rebuçado numa escada de luminosidade, cartão creme, cantos bem arredondados, sem linhas de grelha | aplicações de consumo, comida e bebida, crianças, integração inicial |
| `wabi-sabi` | tons de terra — musgo/casca/barro/areia, cartão de estuque de cal, cantos quase retos | ofício, interiores, vida lenta, marcas de comida |
| `primer` | acentos funcionais do GitHub Primer, área de desenho transparente, grelha sólida de fio de cabelo | READMEs, issues, PRs — o que estiver embebido no github.com |
| `morandi` | cada matiz puxado para o cinzento, cartão de papel, sálvia/azul-névoa/malva poeirento | produtos de conteúdo contidos, cultura, leitura |
| `nordic` | azuis frios de neve/geada/fiorde com acentos de terracota e mostarda | produtos minimalistas, casa, marcas nórdicas |
| `salmon` | papel salmão com bordeaux/oxford/verde-azulado, título editorial | páginas financeiras, notas de investigação |
| `neon` | vazio quase preto com ciano/magenta/lima fluorescentes, linhas a brilhar | ferramentas de desenvolvimento, terminais, páginas cyber |

> Estes sete são **temas entre gráficos**: um nome de família partilha paleta e neutros (tinta/cartão/grelha) em pie/bar/hbar/line, com um conjunto escuro a condizer; diagramas de arquitetura (`/draw/arch2`, `/draw/cloud`) também aceitam o mesmo `t=`. Fonte da paleta: [x-cmd/color](https://www.x-cmd.com/color/). Um gráfico sem essa família recua em silêncio para a predefinição (sem erro).

---

## 2.5. Cores semânticas (`colors=` slots + `highlight=`)

A decisão de cor reparte-se em três camadas: estrutural (eixos/grelha/tinta — o sistema), predefinições de série (posicional — o sistema) e **semântica (quem escreve os dados nomeia um slot; o sistema resolve-o face ao `t=` atual)**. Cada item de `colors=` pode ser qualquer um destes:

| forma | significado | exemplo |
| --- | --- | --- |
| slot de função | `primary` `success` `warning` `danger` `info` `accent` — resolvido por `t=` | `colors=success,info,danger` |
| slot posicional | `s1`..`s10` — a enésima cor da paleta da família | `colors=s3,s1,s2` |
| hex | `#RRGGBB` literal (a válvula de escape humana; sai do tema) | `colors=%23FF0000` |

**O semântico sobrevive à mudança de tema**: `danger` é o vermelho do GitHub `#CF222E` sob `t=primer` e um coral fundo sob `t=macaron`. Itens vazios mantêm o alinhamento posicional (`colors=primary,,info`). Em gráficos de várias séries (bar/line) `colors=` corre em paralelo com as séries; em pie/hbar, em paralelo com as categorias. Famílias antigas sem tabela de funções (evil etc.) rejeitam nomes de slot com um 400 que lista as famílias que os suportam — sem recuo silencioso.

```sh
curl "https://www.x-cmd.com/draw?type=hbar&t=primer&labels=Stable,Beta,EOL&values=80,15,5&colors=success,info,danger"
```

`highlight=<label>` (separe vários por vírgula): os itens nomeados conservam a cor, tudo o resto desce à escada de cinzento da própria família — um sinal só, sem cor nova.

```sh
curl "https://www.x-cmd.com/draw?type=pie&t=macaron&labels=...&highlight=Chrome"
```

---

## 3. Escuro / claro

Tema por `scheme=dark|light`. **Todos os gráficos suportam**.

```sh
# Force dark
curl "https://x-cmd.com/draw?type=pie&scheme=dark&labels=A,B,C&values=10,20,30"

# Default follows system
curl "https://x-cmd.com/draw?type=pie&labels=A,B,C&values=10,20,30"
```

Quando `scheme=dark`:
- O fundo escurece
- O texto inverte-se
- Alguns estilos (evil, revenue) ajustam por si a saturação

---

## 4. Pontos a evitar

- **Os estilos não são universais**: nem todo o gráfico suporta todos os valores de `t=` — veja o artigo desse gráfico
- **O mesmo `t=` desenha-se de forma muito diferente em cada gráfico**: `evil` são sectores arredondados no pie, traço grosso e carregado no line
- **`scheme` altera a cor, não a estrutura**
