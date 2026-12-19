---
x-title: 'URLs legíveis — mostre-os descodificados, envie-os codificados'
x-desc: 'Um URL tem duas formas: a que a pessoa lê usa os carateres originais (chinês como chinês, JSON como JSON), a que a máquina recebe é sempre codificada em percentagem — a query string não aceita não-ASCII em bruto, e um colchete em bruto dentro de uma ligação markdown engole a ligação. Conclusão: tudo o que é enviado vai codificado, a forma legível fica no editor.'
x-sidebar: 'URLs legíveis'
x-keywords: 'url, codificação, percent-encoding, codificação em percentagem, legível, urlencode, query string, utf-8, apresentação, envio'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URLs legíveis — mostre-os descodificados, envie-os codificados'
      inLanguage: 'pt-PT'
      about: 'Porque é que um URL pode parecer um JSON com chinês e, mesmo assim, tem de ir codificado em percentagem pela rede'
---

# URLs legíveis — mostre-os descodificados, envie-os codificados

---

## 1. Um URL, dois leitores

Um URL é **lido** por uma pessoa e **enviado** por uma máquina. Os dois querem coisas diferentes.

| | quer | porquê |
|---|---|---|
| **ler** (apresentação) | os carateres originais — chinês como chinês, `{"title.text":"…"}` como JSON | a pessoa tem de perceber o que a ligação mostra |
| **enviar** (na rede) | codificação em percentagem | a query string não aceita não-ASCII em bruto, e `&`, `=`, `#` seriam lidos como delimitadores |

A boa notícia: **o navegador já faz as duas coisas** ✓
Mostra a forma descodificada na barra de endereços e envia a forma codificada.
Nunca teve de pensar nisso — e uma ligação que publica também não o deveria exigir.

## 2. O que se estraga se saltar a codificação

Dois limites rígidos, ambos medidos neste serviço:

```
?d={"title.text":"季度营收"}          →  400   (chinês em bruto na query: a edge não aceita)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (chinês em bruto)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

O 400 vem da edge, com **corpo vazio** — o pedido nunca chega ao
renderizador. Por isso, «manter o UTF-8 tal como está» não é uma questão de estilo: a partir de certo
ponto, a ligação simplesmente não abre.

`{`, `}`, `[`, `]`, `"` em bruto num caminho (path) não dão problema, mas os mesmos carateres numa
**query** são vistos como estrutura por um proxy — e alguns clientes (o curl entre
eles) recusam-se a enviar um URL que contenha um `[` em bruto.

### Quem codifica

No fundo, a pergunta é esta: **o programa que obtém a ligação sabe
que tem de codificar?**

| cliente | codifica sozinho? |
|---|---|
| **o navegador** | **sim, sempre** — a barra de endereços mostra a forma descodificada, o pedido leva a codificada |
| `curl` | não, por predefinição não (bytes em bruto ⇒ o 400 acima); `-G --data-urlencode` ⇒ 200 |
| um proxy de imagens (GitHub camo) | obtém **do lado do servidor**, pelo que o URL da imagem tem de chegar já codificado |
| um script em qualquer linguagem | é preciso pedir-lho (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Uma ligação legível não é «feia de apresentar»** — é **impossível de enviar**.
O navegador codifica-a por si ✓, mas só quando é **você** a abri-la ✓
No momento em que **entrega a ligação a outra pessoa** (numa issue, num README, numa janela de conversa)
⇒ o trabalho de codificar passa para ela ✗
⇒ uma ligação publicada tem de **levar a sua própria codificação** ✓

## 3. A regra que seguimos

> **Tudo o que é enviado vai codificado em percentagem; a forma legível fica no editor.**

Esta é a decisão de [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Três motivos, todos medidos:

1. **A edge recusa não-ASCII em bruto** — uma query com chinês em bruto devolve
   400 com corpo vazio ⇒ o pedido nunca chega ao renderizador ✗
   ⇒ «manter o UTF-8 tal como está» não é uma questão de estilo: a ligação simplesmente
   não abre ✗
2. **Nem todos os clientes codificam por si** — o navegador sempre ✓; o curl **não**
   por predefinição ✗; proxies, SDKs e janelas de conversa têm cada um a sua maneira de falhar
   ⇒ «normalmente abre» e «abre sempre» são coisas diferentes ✓
3. **O markdown engole a ligação** — um `<`, `(` ou `)` em bruto dentro do destino
   trunca a ligação ou mata-a de vez ⇒ o GitHub passa então a mostrar o URL em bruto como
   texto literal ⇒ **lixo no ecrã**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Na prática, no draw:

- **Todos os URLs que geramos são codificados em percentagem.** Qualquer cliente os pode usar — um
  navegador, o curl, um proxy, um obtentor de imagens. Os URLs de imagens num README têm de
  estar codificados, porque o proxy de imagens obtém-nos **do lado do servidor**.
- **O menu de partilha, os excertos markdown, as ligações de issues, os READMEs ⇒ a forma
  codificada.** Sempre.
- **A forma legível é relegada para aquilo que o editor mostra** ✓ — é lá que a pessoa
  a lê e a altera ✓
  Quer uma cópia? A última linha do menu de partilha, com a etiqueta «Readable link» ✓
  ⇒ ninguém a cola por engano ✓
- **«Uma pessoa quer perceber, quer alterar» ⇒ o editor**
  (`/draw/explore/echarts`) ✓
  Mude lá um número ⇒ os parâmetros na barra de endereços acompanham-no ✓
  ⇒ está a editar **parâmetros**, não uma cadeia de vários KB ✓

As duas formas são o mesmo URL. A função `readableUrl()` da biblioteca é toda a
implementação da forma de *apresentação*:

```ts
export function readableUrl(u: string): string {
  // uma sequência de %XX pode ser um único carater UTF-8 ⇒ descodificar a sequência inteira de uma vez
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // esse & é literal dentro do parâmetro; descodificá-lo cortaria a query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Serve **apenas para apresentação** ✗ — enviá-la é exatamente a armadilha do ponto 3
acima ✓

E o lado da codificação mantém só o que tem de manter — vírgulas, dois-pontos e aspas são
válidos numa query string, por isso ficam como estão; caso contrário, um JSON de 11 KB
gastaria 9 KB em `%2C` e `%22`:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Usar uma ligação legível na linha de comandos

A forma legível é a que se copia. Há duas maneiras de a obter:

**URL já codificado (o que geramos) — basta usá-lo:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**A forma legível (chinês como chinês) — deixe a ferramenta codificar:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

O `wget` não tem `--data-urlencode`, por isso dê-lhe o URL já codificado — ou codifique
primeiro o valor:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Uma armadilha que vale a pena conhecer: **o `encodeURIComponent` deixa `(` e `)` em paz**, e um
> `)` solto dentro de uma ligação markdown termina a ligação. Por isso o payload codifica-os
> (`%28` / `%29`) — caso contrário, `[text](…MB/s (faster…)` nem chega a ser uma ligação.

## 5. Porque é que isto importa

Uma ligação é uma **frase sobre uma imagem**. Se a frase for uma parede de
`%E5%AD%A3%E5%BA%A6`, ninguém a lê, ninguém a edita, e um agente a quem se pede que
«corrija o título» tem de a descodificar primeiro.

⇒ Por isso, o «uma pessoa quer perceber, quer alterar» é **retirado do
URL** e entregue ao editor ✓
A ligação só tem de **abrir em qualquer lado** ✓ — é nisso que ela é boa ✓

E, depois de uma ligação ser **publicada** (numa issue, num README, numa janela de conversa, num proxy)
⇒ já não é para ninguém ler ✗ é uma coisa que uma máquina tem de abrir ⇒
por isso segue as regras da máquina ⇒ **codificada, sempre** ✓

A forma legível não desapareceu ✓ — apenas mudou para o editor ✓
É lá que a pessoa deve estar: mudar um número, corrigir um título, traduzir uma
frase — tudo ali ✓

Veja também: [modelos de gráficos e substituição de parâmetros](09-chart-templates/en.md).
