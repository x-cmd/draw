---
x-title: Composizione del codice — i numeri di tokei come grafico
x-desc: 'Grafico della composizione del codice di x-cmd/draw (`/draw/tokei`). Prende il JSON di `tokei --output json` e disegna una colonna impilata per linguaggio: codice, commenti, righe vuote. Parametri: `d=` il json di tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: composizione del codice
x-keywords: composizione del codice, tokei, draw, svg, statistiche del repository, statistiche dei linguaggi
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'grafico della composizione del codice di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 10-tokei'
---

# Composizione del codice — i numeri di tokei come grafico

`/draw/tokei` prende il JSON che stampa `tokei --output json` e lo disegna:
una colonna per linguaggio, divisa in **codice**, **commenti** e **righe vuote**.

## Esempi (l'URL dà ciò che si vede; il clic apre la vista)

### I linguaggi di un repository

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Composizione del codice](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

La stessa figura attraverso l'endpoint a barre ordinario — `stack=1` e tre serie:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Composizione del codice · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Quattro modi di disporlo

`?layout=` sceglie la forma. Quella predefinita è la colonna impilata; le altre tre
distendono i dati come fa un [grafico a farfalla](../11-butterfly/en.md).

| `layout=` | che cosa si ottiene |
|---|---|
| `bar` (predefinito) | una colonna impilata per linguaggio — codice, commenti, righe vuote — e, quando l'ingresso ha i conteggi dei file, una **linea dei file sul proprio asse destro** (file e righe non sono la stessa misura; un solo asse mentirebbe) |
| `butterfly` | codice a sinistra, commenti + righe vuote a destra (una scala, così le lunghezze si confrontano), i file come linea sopra il lato sinistro |
| `files` | conteggi dei file a sinistra, i tre conteggi di righe a destra — due scale, perché le unità differiscono |
| `tb` | gli stessi dati in piedi: le barre crescono verso l'alto e verso il basso invece che a sinistra e a destra |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Due modi di consegnare i numeri

**Quello corto — `langs=`, ed è quello che consigliamo:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Ogni voce è `linguaggio:codice:commenti:righe vuote[:file]`, separata da virgole;
le ultime tre si possono omettere. È circa otto volte più corta della forma JSON,
e una persona — o un agente — la legge senza dover togliere gli escape. Il quarto numero, facoltativo, è il
**conteggio dei file**, quello che disegnano la linea dei file e la disposizione `files`.

**Quello per la macchina — `d=`, il JSON che stampa `tokei --output json`:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Da entrambi esce la stessa figura. La forma JSON prende l'uscita propria di tokei così com'è,
dettaglio per file compreso: il numero di voci `reports` è il conteggio dei file,
quindi un'esecuzione completa di tokei regala la linea dei file. La forma a proprietà è quella da mettere in un README.

## 3. Parametri

| parametro | significato | predefinito |
|---|---|---|
| `langs=` | la forma corta: `Lang:code:comments:blanks[:files]`, separata da virgole | — |
| `layout=` | `bar` (predefinito), `butterfly`, `files` o `tb` | `bar` |
| `d=` | la forma JSON (l'uscita propria di tokei, o un sottoinsieme ridotto) | — |
| `title=` | titolo del grafico | — |
| `unit=` | unità mostrata accanto ai valori | — |
| `w=` / `h=` | dimensione della tela | 760 × 440 |
| `t=` | aspetto (le famiglie di barre) | — |
| `scheme=` | `dark` / `light` | automatico |

## 4. L'ingresso

`tokei --output json` stampa un oggetto per linguaggio:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

L'uscita intera funziona — `reports` e `children` per file vengono letti e
ignorati; si usano solo i tre totali per linguaggio. Un oggetto ridotto con
solo quei tre numeri per linguaggio funziona anch'esso, ed è quello che serve
quando l'URL deve restare corto.

L'endpoint fa due cose al posto vostro:

- la riga `Total` che tokei aggiunge **non** viene disegnata come colonna;
- i linguaggi sono ordinati per il loro totale, **il più grande per primo**.

## 5. POST diretto da tokei

Il corpo di un POST è il JSON, quindi il tutto è una pipe:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Solo ciò che la PR ha cambiato

Per una pull request, eseguite tokei sui file che il diff tocca:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

e inviate quello. Il grafico mostra allora l'incremento, non l'intero repository —
il numero che chi revisiona vuole davvero. Lo stesso trucco dà a una
versione il grafico «che cosa è cambiato dall'ultimo tag».

## 7. Insidie

- **L'ingresso deve avere la forma di tokei** — un oggetto `linguaggio → {code, comments, blanks}`. Qualsiasi altra cosa è un 400, con la forma attesa nel messaggio.
- **I linguaggi vuoti vengono scartati** — un linguaggio con zero codice, zero commenti e zero righe vuote non riceve una colonna.
- **I conti sono righe, non byte** — il `code` di tokei è il numero di righe di codice; il grafico non dice nulla sulla dimensione del file.
- **`t=` sceglie i colori, non la forma** — il grafico è sempre una colonna impilata; per una forma diversa usate l'endpoint ordinario `type=bar`.
