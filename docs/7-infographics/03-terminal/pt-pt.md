---
x-title: Terminal — uma sessão de linha de comandos, desenhada como janela do macOS
x-desc: 'Terminal do x-cmd/draw (`/draw/tty`): uma linha de comandos e a respetiva saída, desenhadas como uma janela ao estilo Apple (semáforos e barra de título), com as sequências ANSI devolvidas em cores. Parâmetros: `cmd=` (um mini shell integrado executa-o mesmo), `out=` (saída ANSI em bruto), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: terminal
x-keywords: captura de ecrã do terminal, tty, ANSI, draw, svg, imagem de README, linha de comandos, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'terminal do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw 03-terminal'
---

# Terminal — uma sessão de linha de comandos, desenhada como janela do macOS

O velho problema de colar uma «captura de ecrã do terminal» num README: o
mapa de bits envelhece, cada mudança de tema obriga a fotografar de novo e
nada se edita. `/draw/tty` **desenha uma sessão de linha de comandos como
SVG**: uma janela arredondada com as luzes vermelha, amarela e verde e uma
barra de título, por baixo uma linha de comandos (com o convite `$` e um cursor), depois a
saída — e as **sequências ANSI da saída regressam a cores** (negrito, esbatido, 256 cores e cor verdadeira, todos reconhecidos).

Dê-se `out=` e a saída é usada à letra; omita-se e um **mini shell integrado
executa mesmo o comando**: `help` para o modo de uso, `echo` para o eco,
`clear` para limpar (numa figura estática isso é uma linha de comentário) e
`draw <kind> --labels A,B --values 1,2` para traçar os dados como arte de
caracteres Unicode. Os comandos desconhecidos recebem a regra antiga:
`command not found: xxx` — e também serve como figura.

## Parâmetros

| parâmetro | significado | predefinição |
|---|---|---|
| `cmd=` | a linha de comandos (a linha dentro da janela) | — |
| `out=` | a saída (pode trazer sequências ANSI); se for dada, o mini shell é saltado | o mini shell executa `cmd=` |
| `cols=` | largura do ecrã em colunas de texto (de 20 a 200) | 72 |
| `rows=` | altura da janela em linhas (1–200; o excesso é cortado) | 24 |
| `title=` | texto que surge na barra de título | o comando em si |
| `theme=` | `dark` / `light` | dark |

## Exemplos

### Um gráfico dentro da shell

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminal · gráfico numa shell](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

O mini shell conhece seis espécies de gráfico — `bar hbar pie line area gauge`
— pelo que a mesma figura muda quando mudam `--labels`/`--values`.

### O mini shell descreve-se

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Janela de comandos · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### A própria saída, ANSI e a barra de título

Com `out=` passa-se a saída em bruto (codifique-se no URL: quebra de linha
`%0A`, ESC `%1B`) e as sequências ANSI regressam como cores — a forma certa de
colar diários de CI e execuções de teste:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Janela de comandos · saída de CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` altera a barra de título (na ausência, usa-se o comando); `rows=12`
encolhe a janela para doze linhas.

## Limites

- **O mini shell integrado só cobre um punhado de comandos**: `help` / `echo` / `clear` /
  `draw …`. Para uma saída real, passe-se a impressão verdadeira do comando em
  `out=`.
- **`rows=` corta.** O excesso é cortado por baixo — para uma captura
  completa, aumente-se `rows=` ou encurte-se a saída.
- **Os caracteres largos da Ásia Oriental contam como duas colunas**, e as
  linhas partem-se num espaço quando é possível (senão, corte brusco) — a
  saída CJK fica alinhada.
- **`out=` tem de ser codificado.** O próprio `%` é `%25`, a quebra de linha
  `%0A`, ESC `%1B`; caracteres de controlo em bruto não sobrevivem num URL.

## Em que se distingue dos outros tipos

Qualquer outro tipo desenha **dados**. O terminal desenha uma **sessão**: não
um gráfico de estatística, mas a prova de que um comando correu. Acompanha-o a
página interativa [/draw/explore/tty](https://x-cmd.com/draw/explore/tty). A
janela fica à esquerda; à direita editam-se o comando e a saída, e copia-se o
URL da imagem quando o aspeto estiver certo.

Na galeria há mais exemplos: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
