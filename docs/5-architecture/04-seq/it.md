---
x-title: Diagramma di sequenza — chi parla con chi, e in che ordine
x-desc: 'Diagramma di sequenza di x-cmd/draw (`/draw/seq`). I partecipanti in alto, un messaggio per riga, il tempo scende — l''ordine dei parametri `e=` è l''ordine dei messaggi. Parametri: `n=` partecipante, `e=` messaggio (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: diagramma di sequenza
x-keywords: diagramma di sequenza, draw, svg, uml, interazione, linea di vita
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramma di sequenza di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 04-seq'
---

# Diagramma di sequenza — chi parla con chi, e in che ordine

Un vero diagramma di sequenza: i partecipanti stanno in alto, ogni messaggio
cade su una riga, il tempo scorre verso il basso. **L'ordine dei parametri
`e=` nell'URL è l'ordine dei messaggi** — scriveteli come accadono.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Una richiesta](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parametri

| parametro | significato | predefinito |
|---|---|---|
| `n=` | un partecipante: `id;type;label[;sub][;pos]` — uno per partecipante | — |
| `e=` | un messaggio: `from;to[;label][;dash]` — ripetere nell'ordine in cui accadono | — |
| `f=` | un ramo: `kind;guard;start;end` — indici dei messaggi, estremi compresi | — |
| `title=` | titolo del diagramma | — |
| `w=` / `h=` | dimensione dell'area di disegno | dimensione naturale |
| `v=` | congelare la risposta a una versione | l'ultima |

I tipi di partecipante sono gli stessi di ovunque — `fe` (la vostra app),
`be` (un servizio), `db` (un archivio), `cloud`, `ext`, `sec`, `bus`, `svc` —
e colorano la casella di intestazione.

## 2. Come viene disegnato

- **I partecipanti** stanno su una riga; `pos` (`r0c0`, `r0c1`, …) dice quale colonna.
- **Le linee di vita** scendono dalla casella di ogni partecipante.
- **Un messaggio** è una freccia da una linea di vita all'altra, sulla propria riga.
- **Un ritorno** è la stessa freccia tratteggiata — scrivete `dash` come ultimo campo: `e=worker;app;200 with metadata;dash`.
- **Le barre di attivazione** — la barra sottile su una linea di vita — segnano il tratto in cui quel partecipante è occupato: va dal messaggio ricevuto al successivo che invia.

## 3. Frammenti — alt / else / opt / loop

Un ramo è una casella intorno ai messaggi che copre. `f=kind;guard;start;end`
dice quali: **gli indici dei messaggi sono l'ordine dei parametri `e=`**,
contati da zero.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** seguito da **`else`** condividono una casella, con un divisore tratteggiato fra i due rami — il modo UML di dire «ne accade uno».
- **`opt`** (facoltativo), **`loop`**, **`par`** e **`break`** sono caselle semplici.
- Il tipo è il primo campo, quindi l'etichetta sulla casella si legge `alt [ok]`.

## 4. Trabocchetti

- **L'ordine nell'URL è l'ordine nel tempo.** Il motore non ordina; disegna il messaggio 1 sulla prima riga, il messaggio 2 sulla seconda.
- **Un `+` in un'etichetta va codificato** (`%2B`) — in una query un `+` nudo significa uno spazio.
- **Un messaggio a un partecipante sconosciuto è un 400**, non una freccia omessa.
- **Un partecipante ha bisogno di un `pos`** (`r0c0`, `r0c1`, …), altrimenti finisce sopra un altro.
- **Gli indici di un frammento devono esistere** — `f=alt;ok;0;9` su tre messaggi è un 400, non una casella tagliata in silenzio.
