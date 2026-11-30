---
x-title: URL dei diagrammi — una grammatica, otto tipi
x-desc: 'Come si scrive l''URL di un diagramma draw: `n=` nodo (`id;type;label[;sub][;pos]`), `e=` arco (`from;to[;label][;variant]`), `b=` gruppo (`label;id id`). Una grammatica per archmap, arch2, seq, uc, dataflow, lifecycle, erd e class — più la tabella dei tipi di nodo di ogni tipo.'
x-sidebar: URL dei diagrammi
x-keywords: "url del diagramma, diagramma di architettura, diagramma di sequenza, caso d'uso, ERD, diagramma delle classi, ciclo di vita, flusso di dati, sintassi dei nodi, diagram url"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL dei diagrammi draw — una grammatica, otto tipi'
      inLanguage: 'it'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# URL dei diagrammi — una grammatica, otto tipi

I grafici di dati prendono parametri piatti (`labels=`, `values=`, `series=`).
I diagrammi prendono una **tabella delle proprietà**: ogni nodo, ogni arco e
ogni gruppo è una riga `id;type;label` separata da punto e virgola.

Il senso di questa pagina: **si impara una volta sola.** Diagrammi di
architettura, diagrammi di sequenza, diagrammi dei casi d'uso, flusso di dati,
ciclo di vita, ERD e diagrammi delle classi leggono gli stessi tre parametri,
nello stesso ordine, con gli stessi separatori. Cambia solo il *vocabolario* —
quali nomi di tipo accetta un tipo di diagramma.

## 1. Le tre righe

```text
n=id;type;label[;sub][;pos]     one node     (repeat it)
e=from;to[;label][;variant]      one edge     (repeat it)
b=label;id id …                  one group    (repeat it)
```

### n= — un nodo

| campo | obbligatorio | che cos'è |
|---|---|---|
| `id` | sì | il nome usato in `e=` e `b=`. Lettere, cifre, punto, trattino, trattino basso; non può iniziare con un segno di punteggiatura |
| `type` | sì | che cosa il nodo *è* — decide colore, badge e forma. Ogni tipo ha il proprio vocabolario (§3) |
| `label` | sì | il testo sul nodo |
| `sub` | no | una seconda riga più piccola. `%0A` al suo interno aggiunge altre righe — così una tabella ERD elenca i campi |
| `pos` | no | dove va. Una cella `r0c1`, un'estensione `r0c1w2`, o pixel `p40,80[,120x48]`. Se si omette, il motore dispone il grafo a strati (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
posizione = riga 1, colonna 0, larga due colonne.

I punti e virgola finali si ignorano — `n=api;be;API Gateway;;` è lo stesso nodo.

### e= — un arco

```text
e=from;to[;label][;variant]
```

`from` e `to` sono id di nodo; entrambi devono esistere, altrimenti è un 400. `label` è il
testo sulla linea. `variant` decide come si disegna la linea:

| tipo | variant | che cosa disegna |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | la linea che porta il flusso principale (più scura, più pesante) |
| gli stessi | `dash` | una linea secondaria (tratteggiata) |
| seq | `dash` | una risposta — l'ultimo campo della riga del messaggio |
| uc | — | un'etichetta `<<include>>` / `<<extend>>` disegna la linea tratteggiata |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — un gruppo

```text
b=label;id id …
```

Tutto ciò che è nominato dopo il punto e virgola viene incorniciato insieme
sotto quell'etichetta: un confine di sistema in un diagramma di architettura,
una corsia in un diagramma di sequenza, la scatola del sistema in un diagramma
dei casi d'uso. Gli id devono già esistere — un gruppo non crea mai nodi.
Scrivi `b=` più di una volta per disegnare più di un gruppo.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

Un **terzo campo** facoltativo sceglie il colore della cornice — un numero di
tavolozza 1–10 (`b=AWS Region;cdn lb api;9`). Se lo ometti, draw sceglie un
colore che i tipi di nodo del diagramma non usano, così una cornice non si
confonde mai con le scatole che circonda.

## 2. Posizioni

| forma | significato |
|---|---|
| `r0c1` | riga 0, colonna 1 |
| `r0c1w2` | riga 0, colonna 1, larga due colonne |
| `r1c0h2` | riga 1, colonna 0, alta due righe |
| `p40,80` | 40 pixel da sinistra, 80 dall'alto |
| `p40,80,120x48` | la stessa, con una scatola esatta di 120×48 |

Le celle si contano da zero. Due nodi nella stessa cella sono un 400.

**Se ometti la posizione**, il motore piazza i nodi da solo — per le viste di
architettura, ciclo di vita, flusso di dati e classi significa un **layout a
strati**: ordinati per dipendenza (sorgenti prima, pozzi ultimi), ordinati
dentro uno strato perché gli archi non si incrocino, e allineati ai vicini. I
gruppi (`b=`) diventano scatole strette proprie — i nodi estranei non vengono
mai trascinati dentro. Un diagramma senza alcuna posizione resta leggibile:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (il predefinito) mette gli strati affiancati — un'architettura si legge da sinistra a destra.
- `dir=tb` li impila — una macchina a stati si legge dall'alto in basso.
- `grid=N` chiede invece la griglia: N per riga, nell'ordine in cui li hai scritti.
- Se dai la posizione solo ad alcuni nodi, gli altri finiscono accanto ai vicini, non nell'angolo in alto a sinistra.

> **Per chi usa la libreria**: il pacchetto `@x-cmd/draw` porta il posizionamento
> *generico* (riempire la griglia nell'ordine di scrittura) — gli algoritmi
> migliori non sono pubblicati con esso. La libreria lascia un punto di innesto:
> chi chiama può inserire il proprio motore (`renderArchCore({ layout })`).
> Nell'URL non c'è un parametro di motore — scegliere il motore è affare di chi chiama.

In un **diagramma di sequenza** la posizione è la colonna in cui sta il
partecipante (`r0c0`, `r0c1`, … — una riga, molte colonne). In un **diagramma
dei casi d'uso** la posizione è facoltativa; se la ometti, gli attori si
allineano a sinistra e i casi d'uso in una colonna a destra.

## 3. Il vocabolario di ogni tipo

Stessa grammatica, nomi di tipo diversi. È l'unica cosa da cercare per tipo.

| tipo | percorso | tipi di nodo | come appaiono |
|---|---|---|---|
| Architettura | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | riquadro colorato + badge di tipo |
| Architettura (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | riquadro semplice |
| Sequenza | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | riquadro di intestazione sopra una linea di vita |
| Caso d'uso | `/draw/uc` | `actor` `uc` | omino / ovale |
| Flusso di dati | `/draw/dataflow` | `process` `store` `source` `sink` | rettangolo / cilindro / cerchio |
| Ciclo di vita | `/draw/lifecycle` | `state` `decision` `terminal` | cerchio / rombo / cerchio |
| ERD | `/draw/erd` | `table` `view` | riquadro con elenco dei campi |
| Classe | `/draw/class` | `class` `iface` `enum` | riquadro con elenco dei membri |

Gli otto tipi di architettura:

| tipo | è |
|---|---|
| `fe` | front end — browser, app, UI |
| `be` | back end — servizio, worker, API |
| `db` | database — Postgres, Redis, uno store |
| `cloud` | cloud o servizio gestito |
| `sec` | sicurezza — auth, gateway, WAF |
| `bus` | bus — coda, topic, stream |
| `svc` | servizio generico |
| `ext` | sistema esterno — una terza parte |

Usare un tipo che quel tipo di diagramma non conosce è un 400 con l'elenco di
quelli che conosce — l'errore dice che cosa scrivere.

## 4. Un esempio svolto

Un flusso di dati, quattro nodi, tre archi, uno store:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — una sorgente, senza seconda riga, a riga 0 colonna 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — un processo con una riga secondaria.
- `e=raw;extract;rows` — un arco con etichetta. Entrambi gli id esistono, quindi si disegna.
- `store` è uno `store`, quindi riceve la forma a cilindro; `dash` è un `process`, quindi riceve un rettangolo.

La stessa grammatica con un altro vocabolario è un diagramma dei casi d'uso:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Testo su più righe

Un `%0A` nel campo `sub` spezza la riga. Così una tabella ERD elenca i campi
e una classe elenca i membri:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

In **ERD** e **class** ogni riga è disegnata come una fila: il nome a sinistra,
il tipo a destra in un carattere a spaziatura fissa, e davanti un badge di chiave.
La riga si spezza al primo due punti *fuori* dalle parentesi, così un metodo
tiene i parametri — `charge(amount: Money): Result` è il membro
`charge(amount: Money)` di tipo `Result`.

| riga | si legge come |
|---|---|
| `id:int (pk)` | nome `id`, tipo `int`, chiave primaria |
| `user_id:int (fk)` | nome `user_id`, tipo `int`, chiave esterna |
| `slug:text (uk)` | nome `slug`, tipo `text`, chiave univoca |
| `greet(): void` | nome `greet()`, tipo `void` |
| `+ id:int` | il `+` è un marcatore di visibilità UML (scrivi `%2B` in un URL) |

## 6. Codifica

I separatori `;` `=` `,` `:` `/` `@` e `-` restano come sono. Tutto il resto
che ha un significato in un URL va sottoposto a escape:

| carattere | scrivilo come | perché |
|---|---|---|
| spazio | `%20` | `+` significa anche spazio in una query string, quindi non scrivere mai un `+` grezzo |
| `+` | `%2B` | un più letterale |
| `&` | `%26` | separa i parametri |
| `#` | `%23` | inizia il frammento |
| `<` `>` | `%3C` `%3E` | per `<<include>>` |
| a capo | `%0A` | per il testo su più righe |

## 7. Provalo nel browser

Ogni tipo di diagramma ha una pagina explore: `/draw/explore/arch2?n=…` (e lo
stesso per `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`,
`mindmap`).

La pagina mostra il diagramma e i suoi **parametri come tabella modificabile** —
una riga per `n=` / `e=` / `b=`. Cambia un valore e il diagramma si ridisegna
mentre scrivi; aggiungi una riga per aggiungere un nodo o un arco; cancella una
riga per toglierne uno. Se qualcosa è sbagliato, il reclamo del server compare
alla lettera ("unknown type
"Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)") mentre il diagramma
tiene l'ultima versione che si è disegnata.

**Copy Markdown** / **Copy HTML** danno poi l'URL appena costruito — il
diagramma come link, non come l'immagine di un diagramma.

## 8. Flag di rendering

| parametro | che cosa fa |
|---|---|
| `legend=0` | nessuna legenda in basso |
| `paper=1` | stende una griglia tenue di quadrati sotto il diagramma — un diagramma grande ha un "foglio di carta" su cui posarsi |
| `dir=lr\|tb` | la direzione del layout automatico: strati affiancati (predefinito) o impilati |
| `bstyle=tint\|dash\|faint\|glow\|plain` | come si disegnano i gruppi (`b=`): regione tinta (predefinito, senza bordo) / cornice tratteggiata / tratti più tenui / linea luminosa / solo l'etichetta |
| `title=` | il titolo del diagramma |
| `w=` / `h=` | larghezza / altezza minime |
| `v=N` | congelare la risposta a una versione |

**Dove va il titolo.** Ogni tipo di grafico — quelli di base e lo strato ECharts
allo stesso modo — mette il titolo **in alto a sinistra** e riserva la fascia
sotto, così il tracciato non inizia mai al di sotto. Nello strato ECharts la
posizione del titolo si può sovrascrivere (`title.left` / `title.top`); se lo
fai, la fascia è riservata a partire da dove lo metti.

## 9. Altri tipi, altre grammatiche

Tre percorsi di diagramma non usano la tabella delle proprietà, perché hanno
uno standard proprio:

| percorso | parametro | che cosa prende |
|---|---|---|
| `/draw/mindmap` | `n=` | un percorso: `n=Root/Child/Grandchild`, uno per ramo |
| `/draw/mermaid` | `m=` | una sorgente di flowchart Mermaid |
| `/draw/gantt`, `/draw/gantt2` | `m=` | una sorgente di Gantt Mermaid |

## 10. Insidie

- **Un arco può puntare solo a un nodo che esiste.** Un refuso in un id è un 400, mai una linea scartata in silenzio.
- **Un `n=` per nodo.** Gli id ripetuti sono un 400.
- **Un gruppo elenca gli id, non li crea.**
- **Le posizioni sono celle, non pixel**, salvo che si scriva la forma `p`.
- **Il vocabolario dei tipi vale per tipo di diagramma.** `process` non è un tipo in un diagramma di architettura; `fe` non è un tipo in un diagramma di flusso di dati.
- **Un'etichetta più larga del varco tra due nodi allontana le colonne** — il motore allarga la colonna perché l'etichetta abbia spazio, invece di finire sopra un nodo.
