---
x-title: 'formatos de dados — parâmetros em linha versus `?d=` JSON'
x-desc: 'Comparação dos dois formatos de dados do x-cmd/draw. Parâmetros em linha (o URL sempre legível, `?labels=A,B&values=10,20`) versus `?d=` JSON (mais limpo para dados grandes, `?d={"data":[...]}`). Os dois formatos produzem o mesmo resultado.'
x-sidebar: formatos de dados
x-keywords: 'formatos de dados, parâmetros em linha, JSON, ?d=, draw, codificação de url'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'comparação dos formatos de dados do draw'
      inLanguage: 'pt-PT'
      about: 'parâmetros em linha do x-cmd/draw versus ?d= JSON'
---

# formatos de dados — parâmetros em linha versus `?d=` JSON

---

Todo o gráfico aceita os dois formatos de dados — o resultado é idêntico. **Escolha consoante a situação**.

---

## 1. Parâmetros em linha (o URL sempre legível)

Use parâmetros em linha para dados pequenos (≤ 5 itens). O URL fica curto, dá para partilhar e é cómodo para o `git diff`.

```
/draw?type=pie&title=Chrome%20holds&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4
```

Vantagens:
- ✅ O URL sempre legível, dá para colar na documentação
- ✅ Copie da barra de endereço do navegador
- ✅ O `git diff` mostra a alteração dos dados
- ❌ O URL fica longo com mais de 10 itens
- ❌ Desajeitado para dados imbricados

---

## 2. `?d=` JSON (dados grandes / estruturados)

Use JSON para dados grandes ou imbricados. O URL continua legível (depois da codificação de URL).

```
/draw?type=pie&d={"title":"Chrome holds","data":[{"label":"Chrome","value":65},{"label":"Safari","value":18},{"label":"Firefox","value":7}]}
```

Vantagens:
- ✅ Limpo para dados grandes / imbricados
- ✅ Arrays de objetos (cada item com vários campos)
- ✅ Serve a cenários complexos
- ❌ O JSON tem de ir em codificação de URL (aspas, espaços)
- ❌ Prolixo para dados simples

---

## 3. Esquema JSON (por tipo de gráfico)

A forma do campo `data` muda consoante o tipo de gráfico:

### pie / hbar / gauge / sankey
```json
{
  "title": "...",
  "data": [
    {"label": "Chrome", "value": 65},
    {"label": "Safari", "value": 18}
  ]
}
```

### bar / line / area / radar
```json
{
  "title": "...",
  "labels": ["Jan", "Feb", "Mar"],
  "series": {
    "A": [10, 20, 30],
    "B": [5, 15, 25]
  }
}
```

### scatter
```json
{
  "title": "...",
  "xlabel": "H",
  "ylabel": "W",
  "data": [{"x": 1.5, "y": 60}, {"x": 1.7, "y": 65}]
}
```

### sankey
```json
{
  "title": "...",
  "nodes": ["A", "B", "C"],
  "links": [
    {"source": "A", "target": "B", "value": 100},
    {"source": "B", "target": "C", "value": 80}
  ]
}
```

---

## 4. Qual utilizar

| cenário | opção |
| --- | --- |
| ≤ 5 itens, sem imbricação | parâmetros em linha |
| > 5 itens, arrays simples | JSON |
| estrutura imbricada | JSON (obrigatório) |
| colar o URL em docs / README / chat | parâmetros em linha (legível) |
| gerar o URL em programa | o que for mais fácil de gerar |

---

## 5. Pontos a evitar

- **O JSON tem de ir em codificação de URL**: `&d={"..."}` é partido pelo `&` — use `&d=%7B...%7D`
- **`comma` é o separador nos parâmetros em linha**: etiquetas com `,` precisam da codificação de URL `%2C`
- **Não misture os dois**: escolha um e mantenha-o. Misturar torna o URL confuso
- **Cache do service worker**: parâmetros em linha são amigos da cache (chave estável); as cadeias JSON variam, a chave de cache varia
