---
x-title: draw — referência rápida do endpoint de gráficos SVG (13 tipos + parâmetros comuns + formatos de dados)
x-desc: 'O x-cmd/draw é um serviço de gráficos SVG de endpoint único: GET /draw?type=... devolve SVG. Suporta 14 tipos: pie / bar / hbar / line / area / radar / gauge / scatter / combo / sankey / qr / quadrant / compass. Parâmetros comuns: t= (estilo), scheme=dark|light, num=all|peak|none, v=1, w/h=. Dois formatos de dados: parâmetros planos vs ?d= JSON.'
x-sidebar: visão geral
x-keywords: draw, svg, gráfico, gráfico de pizza, gráfico de barras, gráfico de linhas, gráfico de radar, medidor, dispersão, sankey, qr code, endpoint svg, x-cmd/draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw — referência rápida do endpoint de gráficos SVG'
      inLanguage: 'pt-BR'
      about: 'especificação do endpoint x-cmd/draw e parâmetros comuns'
---

# draw — referência rápida do endpoint de gráficos SVG (13 tipos + parâmetros comuns + formatos de dados)

---

## 1. O que o endpoint é

`x-cmd/draw` é um serviço de gráficos SVG de endpoint único:

```
GET  /draw?type=<chart-type>&...     # returns SVG (image)
POST /draw?type=<chart-type>&...     # creates permanent short URL
```

O SVG devolvido traz um nó `<metadata>` — **texto puro, não binário**. Dá para usar grep, diff e controle de versão.

Suporta 14 tipos de gráfico:

| type | gráfico | detalhe |
| --- | --- | --- |
| `pie` | gráfico de pizza | ver [pie](../../2-data-charts/01-pie/en.md) |
| `bar` | gráfico de barras | ver [bar](../../2-data-charts/02-bar/en.md) |
| `hbar` | barras horizontais | ver [hbar](../../2-data-charts/03-hbar/en.md) |
| `line` | gráfico de linhas | ver [line](../../2-data-charts/04-line/en.md) |
| `area` | gráfico de área | ver [area](../../2-data-charts/05-area/en.md) |
| `radar` | gráfico de radar | ver [radar](../../2-data-charts/06-radar/en.md) |
| `gauge` | medidor | ver [gauge](../../2-data-charts/07-gauge/en.md) |
| `scatter` | dispersão | ver [scatter](../../2-data-charts/08-scatter/en.md) |
| `combo` | combinado (barras + linha) | ver [combo](../../2-data-charts/09-combo/en.md) |
| `sankey` | diagrama de sankey | ver [sankey](../../3-relations/01-sankey/en.md) |
| `qr` | QR code | ver [qr](../../7-infographics/01-qr/en.md) |
| `quadrant` | matriz de decisão 2×2 | ver [quadrant](../../4-strategy/01-quadrant/en.md) |
| `butterfly` | gráfico borboleta — duas séries costas com costas | ver [butterfly](../../2-data-charts/11-butterfly/en.md) |
| `compass` | bússola de quatro setas | ver [compass](../../4-strategy/02-compass/en.md) |

Além dos gráficos com `type=`, o mesmo serviço desenha os diagramas — cada um no próprio caminho:

| path | diagrama | detalhe |
| --- | --- | --- |
| `/draw/archmap` | diagrama de arquitetura em grade | ver [archmap](../../5-architecture/01-archmap/en.md) |
| `/draw/mindmap` | mapa mental | ver [mindmap](../../5-architecture/02-mindmap/en.md) |
| `/draw/mermaid` | fluxograma a partir de fonte Mermaid | ver [mermaid](../../5-architecture/03-mermaid/en.md) |
| `/draw/gantt` | gráfico de Gantt | ver [gantt](../../6-schedule/01-gantt/en.md) |
| `/draw/echarts` | qualquer option do ECharts — heatmaps, boxplots, mapas | ver [maps](../../8-maps/01-maps/en.md) |

---

## 2. Parâmetros comuns

| param | significado | padrão |
| --- | --- | --- |
| `t=` | estilo / tema (por exemplo `evil` / `market-mono` / `progress` / `revenue`) | padrão de cada gráfico |
| `scheme=dark\|light` | esquema de cores | segue o sistema |
| `num=all\|peak\|none` | densidade dos rótulos numéricos (todos / só o pico / nenhum) | `all` |
| `v=1` | congela a resposta (para depurar / cache) | — |
| `w=` / `h=` | largura / altura do SVG (px ou unidades CSS) | padrão de cada gráfico |
| `title=` | título do gráfico | — |
| `unit=` | unidade numérica (por exemplo `B`, `responses`, `%`) | — |
| `labels=` / `values=` / `series=` | dados (variam conforme o gráfico) | — |

Catálogo completo de estilos e temas em [styles](../03-styles/en.md); comparação entre parâmetros planos e JSON em [data formats](../04-data-and-api/en.md).

---

## 3. Dois formatos de dados

Todo gráfico aceita os dois formatos — a saída é idêntica:

### Formato A: parâmetros planos (a URL continua legível)

```
/draw?type=pie&title=Chrome%20holds&labels=Chrome,Safari,Firefox&values=65,18,7
```

### Formato B: `?d=` JSON (mais limpo quando há muitos dados)

```
/draw?type=pie&d={"title":"Chrome holds","data":[{"label":"Chrome","value":65},{"label":"Safari","value":18},{"label":"Firefox","value":7}]}
```

**Qual usar**:
- Poucos dados (≤ 5 itens) → **A**, URL curta, fácil de compartilhar
- Muitos dados / estruturados → **B**, a URL continua legível

Comparação completa, schema JSON e casos de borda em [data formats](../04-data-and-api/en.md).

---

## 4. GET e POST

| Method | finalidade | devolve |
|---|---|---|
| `GET /draw?...` | SVG de uma vez | `image/svg+xml` (ou redirecionamento para a CDN) |
| `POST /draw?...` | cria uma URL curta permanente | `{ "id": "...", "url": "/d/abc123" }` |

As URLs curtas do POST servem para:
- Gráficos embutidos em documentação (URL estável)
- Badges de README / comentários de issue
- Compartilhamento de longo prazo

---

## 5. Como o SVG se parece

Todo SVG tem esta cara:

```xml
<svg viewBox="0 0 600 400" xmlns="...">
  <metadata>
    <title>Chrome holds the browser market</title>
    <desc>Generated by x-cmd/draw</desc>
    <source>/draw?type=pie&amp;labels=Chrome,Safari,Firefox</source>
  </metadata>
  <!-- actual graphic elements -->
</svg>
```

**Ponto central**: o SVG é **texto puro**, não binário PNG/JPEG. Você pode:
- dar `grep "<text>"` para achar todos os rótulos
- usar `git diff` para ver o que mudou no gráfico
- colar direto em issues / Slack

---

## 6. Começo rápido

```sh
# Pie chart
curl "https://x-cmd.com/draw?type=pie&labels=A,B,C&values=10,20,30"

# Line chart
curl "https://x-cmd.com/draw?type=line&x=Jan,Feb,Mar&y=10,20,15"

# QR code
curl "https://x-cmd.com/draw?type=qr&data=https://x-cmd.com"

# Switch to dark theme
curl "https://x-cmd.com/draw?type=pie&labels=A,B,C&values=10,20,30&scheme=dark"

# Freeze version (cache-friendly)
curl "https://x-cmd.com/draw?type=pie&labels=A,B,C&values=10,20,30&v=1"
```

O detalhe de cada gráfico está no artigo dedicado.
