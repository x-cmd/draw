---
x-title: 'URLs legíveis — exiba decodificadas, envie codificadas'
x-desc: 'Uma URL tem duas formas: a que a pessoa lê usa os caracteres originais (chinês como chinês, JSON como JSON), a que a máquina recebe é sempre codificada em porcentagem — a query string não aceita não-ASCII cru, e um colchete cru dentro de um link markdown engole o link. Conclusão: tudo que é enviado vai codificado, a forma legível fica no editor.'
x-sidebar: 'URLs legíveis'
x-keywords: 'url, codificação, percent-encoding, codificação por porcentagem, legível, urlencode, query string, utf-8, exibir, enviar'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URLs legíveis — exiba decodificadas, envie codificadas'
      inLanguage: 'pt-BR'
      about: 'Por que uma URL pode parecer um JSON com chinês e, ainda assim, precisa ir codificada em porcentagem pela rede'
---

# URLs legíveis — exiba decodificadas, envie codificadas

---

## 1. Uma URL, dois leitores

Uma URL é **lida** por uma pessoa e **enviada** por uma máquina. Os dois querem coisas diferentes.

| | quer | por quê |
|---|---|---|
| **ler** (exibição) | os caracteres originais — chinês como chinês, `{"title.text":"…"}` como JSON | a pessoa precisa saber o que o link mostra |
| **enviar** (na rede) | codificação em porcentagem | a query string não aceita não-ASCII cru, e `&`, `=`, `#` seriam lidos como delimitadores |

A boa notícia: **o navegador já faz as duas coisas** ✓
Ele mostra a forma decodificada na barra de endereço e envia a forma codificada.
Você nunca precisou pensar nisso — e um link que você publica também não deveria exigir isso.

## 2. O que quebra se você pular a codificação

Dois limites rígidos, ambos medidos neste serviço:

```
?d={"title.text":"季度营收"}          →  400   (chinês cru na query: a borda não aceita)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (chinês cru)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

O 400 vem da borda (edge), com **corpo vazio** — a requisição nunca chega ao
renderizador. Então "manter o UTF-8 como está" não é questão de estilo: a partir de certo
ponto o link simplesmente não abre.

`{`, `}`, `[`, `]`, `"` crus num caminho (path) não causam problema, mas os mesmos caracteres numa
**query** são vistos como estrutura por um proxy — e alguns clientes (o curl entre
eles) se recusam a enviar uma URL que contenha um `[` cru.

### Quem codifica

No fundo, a pergunta é esta: **o programa que busca o link sabe
que precisa codificar?**

| cliente | codifica sozinho? |
|---|---|
| **o navegador** | **sim, sempre** — a barra de endereço mostra a forma decodificada, a requisição leva a codificada |
| `curl` | não, não por padrão (bytes crus ⇒ o 400 acima); `-G --data-urlencode` ⇒ 200 |
| um proxy de imagens (GitHub camo) | busca **no lado do servidor**, então a URL da imagem precisa chegar já codificada |
| um script em qualquer linguagem | é preciso pedir (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Um link legível não é "feio de renderizar"** — ele é **impossível de enviar**.
O navegador codifica para você ✓, mas só quando **você** o abre ✓
No momento em que você **entrega o link a outra pessoa** (numa issue, num README, numa janela de chat)
⇒ o trabalho de codificar passa para ela ✗
⇒ um link publicado precisa **levar a própria codificação** ✓

## 3. A regra que seguimos

> **Tudo que é enviado vai codificado em porcentagem; a forma legível fica no editor.**

Essa é a decisão de [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Três motivos, todos medidos:

1. **A borda recusa não-ASCII cru** — uma query com chinês cru volta
   400 com corpo vazio ⇒ a requisição nunca chega ao renderizador ✗
   ⇒ "manter o UTF-8 como está" não é questão de estilo: o link simplesmente
   não abre ✗
2. **Nem todo cliente codifica por você** — o navegador sempre ✓; o curl **não**
   por padrão ✗; proxies, SDKs e janelas de chat têm cada um a sua forma de falhar
   ⇒ "geralmente abre" e "sempre abre" são coisas diferentes ✓
3. **O markdown engole o link** — um `<`, `(` ou `)` cru dentro do destino
   trunca o link ou o mata de vez ⇒ o GitHub então imprime a URL crua como
   texto literal ⇒ **lixo na tela**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Na prática, no draw:

- **Toda URL que geramos é codificada em porcentagem.** Qualquer cliente pode usá-la — um
  navegador, o curl, um proxy, um buscador de imagens. As URLs de imagem de um README precisam
  estar codificadas, porque o proxy de imagens as busca **no lado do servidor**.
- **O menu de compartilhar, os trechos markdown, os links de issue, os READMEs ⇒ a forma
  codificada.** Sempre.
- **A forma legível é rebaixada ao que o editor mostra** ✓ — é lá que a pessoa
  lê e altera ✓
  Quer uma cópia dela? A última linha do menu de compartilhar, rotulada "Readable link" ✓
  ⇒ ninguém cola isso por acidente ✓
- **"Uma pessoa quer entender, quer alterar" ⇒ o editor**
  (`/draw/explore/echarts`) ✓
  Mude um número lá ⇒ os parâmetros na barra de endereço acompanham ✓
  ⇒ você edita **parâmetros**, não uma string de vários KB ✓

As duas formas são a mesma URL. A função `readableUrl()` da biblioteca é toda a
implementação da forma de *exibição*:

```ts
export function readableUrl(u: string): string {
  // uma sequência de %XX pode ser um único caractere UTF-8 ⇒ decodificar a sequência inteira de uma vez
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // esse & é literal dentro do parâmetro; decodificá-lo cortaria a query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Ela serve **só para exibição** ✗ — enviá-la é exatamente a armadilha do ponto 3
acima ✓

E o lado da codificação mantém só o que precisa — vírgulas, dois-pontos e aspas são
válidos numa query string, então ficam como estão; do contrário um JSON de 11 KB
gastaria 9 KB com `%2C` e `%22`:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Usando um link legível na linha de comando

A forma legível é a que você copia. Há duas maneiras de buscá-la:

**URL já codificada (a que geramos) — é só usar:**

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

O `wget` não tem `--data-urlencode`, então passe a URL já codificada — ou codifique o
valor antes:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Uma armadilha que vale conhecer: **o `encodeURIComponent` deixa `(` e `)` em paz**, e um
> `)` solto dentro de um link markdown encerra o link. Por isso o payload os codifica
> (`%28` / `%29`) — senão `[text](…MB/s (faster…)` nem chega a ser um link.

## 5. Por que isso importa

Um link é uma **frase sobre uma imagem**. Se a frase é uma parede de
`%E5%AD%A3%E5%BA%A6`, ninguém lê, ninguém edita, e um agente a quem se pede para
"corrigir o título" precisa decodificá-la primeiro.

⇒ Então o "uma pessoa quer entender, quer alterar" é **retirado da
URL** e entregue ao editor ✓
O link só precisa **abrir em qualquer lugar** ✓ — é nisso que ele é bom ✓

E, depois que um link é **publicado** (numa issue, num README, numa janela de chat, num proxy)
⇒ ele não é mais para ninguém ler ✗ é uma coisa que uma máquina precisa abrir ⇒
então segue as regras da máquina ⇒ **codificado, sempre** ✓

A forma legível não sumiu ✓ — só mudou para o editor ✓
É lá que a pessoa deve estar: mudar um número, corrigir um título, traduzir uma
frase — tudo ali ✓

Veja também: [modelos de gráficos e substituição de parâmetros](09-chart-templates/en.md).
