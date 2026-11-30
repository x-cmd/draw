---
x-title: 'formatos de dados — parâmetros planos contra `?d=` JSON'
x-desc: 'Comparação dos dois formatos de dados do x-cmd/draw. Parâmetros planos (a URL sempre legível, `?labels=A,B&values=10,20`) contra `?d=` JSON (mais limpo para dados grandes, `?d={"data":[...]}`). Os dois formatos produzem a mesma saída.'
x-sidebar: formatos de dados
x-keywords: 'formatos de dados, parâmetros planos, JSON, ?d=, draw, codificação de url'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'comparação dos formatos de dados do draw'
      inLanguage: 'pt-BR'
      about: 'parâmetros planos do x-cmd/draw contra ?d= JSON'
---

# formatos de dados — parâmetros planos contra `?d=` JSON

---

Todo gráfico aceita os dois formatos de dados — a saída é idêntica. **Escolha conforme o caso**.

---

## 1. Parâmetros planos (a URL sempre legível)

Use parâmetros planos para dados pequenos (≤ 5 itens). A URL fica curta, dá para compartilhar e combina com `git diff`.

```
/draw?type=pie&title=Chrome%20holds&labels=Chrome,Safari,Firefox,Edge,Other&values=65,18,7,6,4
```

Vantagens:
- ✅ A URL sempre legível, dá para colar na documentação
- ✅ Copie da barra de endereço do navegador
- ✅ O `git diff` mostra a mudança dos dados
- ❌ A URL fica longa com mais de 10 itens
- ❌ Incômodo para dados aninhados

---

## 2. `?d=` JSON (dados grandes / estruturados)

Use JSON para dados grandes ou aninhados. A URL continua legível (depois da codificação de URL).

```
/draw?type=pie&d={"title":"Chrome holds","data":[{"label":"Chrome","value":65},{"label":"Safari","value":18},{"label":"Firefox","value":7}]}
```

Vantagens:
- ✅ Limpo para dados grandes / aninhados
- ✅ Arrays de objetos (cada item com vários campos)
- ✅ Serve para cenários complexos
- ❌ O JSON tem de ir com codificação de URL (aspas, espaços)
- ❌ Verboso para dados simples

---

## 3. Esquema JSON (por tipo de gráfico)

A forma do campo `data` muda conforme o tipo de gráfico:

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

## 4. Qual usar

| cenário | escolha |
| --- | --- |
| ≤ 5 itens, sem aninhamento | parâmetros planos |
| > 5 itens, arrays simples | JSON |
| estrutura aninhada | JSON (obrigatório) |
| colar a URL em docs / README / chat | parâmetros planos (legível) |
| gerar a URL por programa | o que for mais fácil de gerar |

---

## 5. Armadilhas

- **O JSON tem de ir com codificação de URL**: `&d={"..."}` é partido pelo `&` — use `&d=%7B...%7D`
- **`comma` é o separador nos parâmetros planos**: rótulos com `,` precisam de codificação de URL `%2C`
- **Não misture os dois**: escolha um e fique nele. Misturar deixa a URL confusa
- **Cache do service worker**: parâmetros planos combinam com cache (chave estável); strings JSON variam, a chave de cache varia
