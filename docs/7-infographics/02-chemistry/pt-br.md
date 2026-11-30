---
x-title: Química — uma cadeia SMILES, uma molécula
x-desc: 'Química do x-cmd/draw (`/draw/chem`): de SMILES para fórmula estrutural, disposta pelo smilesdrawer (vai com o serviço — sem API externa). Parâmetros: `smiles=` (obrigatório, apelido `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Experimente CCO para etanol, aspirina e paracetamol.'
x-sidebar: química
x-keywords: estrutura química, diagrama de molécula, SMILES, química, draw, svg, aspirina, etanol
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'química do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 02-chemistry'
---

# Química — uma cadeia SMILES, uma molécula

Entrega-se uma cadeia SMILES e a molécula volta: `/draw/chem?smiles=CCO` é etanol. A disposição é do smilesdrawer (MIT) e o desenho sai do serviço — sem API externa de química, e a biblioteca de disposição de ~200 KB carrega sob demanda: só este endereço paga por ela.

O sítio traz duas paletas: escura (padrão) forra um cartão escuro, clara deixa a página branca. Os átomos levam as cores dos elementos (oxigênio vermelho, nitrogênio azul, enxofre amarelo, …) e na página de exploração dá para clicar num átomo e ver o nome.

## Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `smiles=` | a cadeia SMILES (obrigatória; apelido `s=`) | — |
| `w=` / `h=` | tamanho do quadro (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` equivale a `theme=light`.

## Exemplos

### Etanol

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Etanol](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Aspirina

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Aspirina](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Paracetamol

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Paracetamol](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Mais moléculas (links da galeria)

[Benzeno](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Ácido acético](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Cafeína](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ibuprofeno](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Nicotina](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Dopamina](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Glicose](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Sacarose](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Penicilina](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Colesterol](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Limites

- **O SMILES tem de ser analisado.** Uma cadeia ruim devolve 400 com o erro do próprio smilesdrawer; codifique para a URL caracteres como espaço, `#` e `%` (`%3DO` é o `=O` codificado).
- **Moléculas grandes ficam apertadas.** Dezenas de átomos (colesterol, ATP) ficam densas; dê um quadro maior (`w=760&h=560`) do que o padrão.
- **`theme` segue a página.** O padrão dark serve a um README escuro; `theme=light` (ou `scheme=light`) para uma página de documento branca.

## Como difere dos outros tipos

Isto não é um gráfico estatístico, é um **diagrama de estrutura**: o dado não é um valor, é como os átomos se ligam. E como uma cadeia SMILES é uma linha de texto, a figura inteira é uma URL — bula, material de aula de química, um esboço de molécula num README, cola e sai.

Há mais na galeria: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
