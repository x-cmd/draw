---
x-title: Terminal — uma sessão de linha de comando, desenhada como janela do macOS
x-desc: 'Terminal do x-cmd/draw (`/draw/tty`): uma linha de comando e a saída dela, desenhadas como uma janela no estilo Apple (semáforos e barra de título), com as sequências ANSI devolvidas em cores. Parâmetros: `cmd=` (um mini shell embutido executa de verdade), `out=` (saída ANSI crua), `cols=`/`rows=`, `title=`, `theme=`.'
x-sidebar: terminal
x-keywords: captura de tela do terminal, tty, ANSI, draw, svg, imagem de README, linha de comando, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'terminal do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 03-terminal'
---

# Terminal — uma sessão de linha de comando, desenhada como janela do macOS

O problema antigo de colar uma «captura de tela do terminal» num README: o
bitmap envelhece, cada troca de tema pede uma foto nova e nada é editável.
`/draw/tty` **desenha uma sessão de linha de comando como SVG**: uma janela
arredondada com as luzes vermelha, amarela e verde e uma barra de título, em
baixo uma linha de comando (com o prompt `$` e um cursor), depois a saída — e
as **sequências ANSI da saída voltam a ser cores** (negrito, esmaecido, 256
cores e cor verdadeira, todos reconhecidos).

Passe `out=` e a sua saída é usada ao pé da letra; deixe de fora e um **mini
shell embutido executa o comando de verdade**: `help` para o uso, `echo` para
o eco, `clear` para limpar (numa figura estática isso é uma linha de
comentário) e `draw <kind> --labels A,B --values 1,2` para desenhar os dados
como arte em caracteres Unicode. Comandos desconhecidos recebem a regra antiga:
`command not found: xxx` — e isso também serve como figura.

## Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `cmd=` | a linha de comando (a linha dentro da janela) | — |
| `out=` | a saída (pode trazer sequências ANSI); se vier, o mini shell é pulado | o mini shell executa `cmd=` |
| `cols=` | largura da janela em colunas de caracteres (20–200) | 72 |
| `rows=` | altura da janela em linhas (1–200; o que sobra é cortado) | 24 |
| `title=` | texto da barra de título | o próprio comando |
| `theme=` | `dark` / `light` | dark |

## Exemplos

### Um gráfico dentro do shell

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![Terminal · gráfico num shell](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

O mini shell conhece seis tipos de gráfico — `bar hbar pie line area gauge` —
então a mesma figura muda quando `--labels`/`--values` mudam.

### O mini shell se descreve

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![Janela do terminal · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### A sua saída, ANSI e a barra de título

Com `out=` você passa a saída crua (codifique na URL: quebra de linha `%0A`,
ESC `%1B`) e as sequências ANSI voltam como cores — o jeito certo de colar
logs de CI e execuções de teste:

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![Terminal · saída de CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` muda a barra de título (se faltar, usa-se o comando); `rows=12`
encolhe a janela para doze linhas.

## Limites

- **O mini shell só faz poucas coisas**: `help` / `echo` / `clear` /
  `draw …`. Para uma saída real, passe a impressão verdadeira do comando em
  `out=`.
- **`rows=` corta.** O excesso é cortado de baixo — para uma captura completa,
  aumente `rows=` ou apare a saída.
- **Caracteres largos do leste da Ásia contam como duas colunas**, e as linhas
  quebram num espaço quando dá (senão, corte seco) — a saída CJK fica alinhada.
- **`out=` precisa ser codificado.** O próprio `%` é `%25`, a quebra de linha
  `%0A`, ESC `%1B`; caracteres de controle crus não sobrevivem numa URL.

## Em que difere dos outros tipos

Todo outro tipo desenha **dados**; o terminal desenha uma **sessão** — não um
gráfico estatístico, mas a prova de um comando. O par dele é a página
interativa [/draw/explore/tty](https://x-cmd.com/draw/explore/tty): a janela à
esquerda, comando e saída editáveis à direita, e a URL da imagem para você
copiar quando o aspecto estiver certo.

Mais na galeria: [/draw/demo/info](https://x-cmd.com/draw/demo/info).
