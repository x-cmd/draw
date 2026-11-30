---
x-title: 'Diagramma di architettura — le celle si piazzano, le linee le traccia il motore'
x-desc: 'Diagramma di architettura di x-cmd/draw (`/draw/archmap`). Nodi su una griglia, archi tracciati dal motore, gruppi con confine. Parametri: `n=` nodo (`id;type;label[;sub][;pos]`), `e=` arco (`from;to[;label][;variant]`), `b=` confine (`label;id id`), `t=` stile (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'diagramma di architettura'
x-keywords: 'diagramma di architettura, architecture diagram, draw, svg, topologia, progettazione di sistemi, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw diagramma di architettura'
      inLanguage: 'it'
      about: 'x-cmd/draw 01-archmap'
---

# Diagramma di architettura — le celle si piazzano, le linee le traccia il motore

Si danno i nomi alle caselle e si dice quale punta a quale. Il motore misura le
caselle, le dispone sulla griglia indicata, traccia le linee intorno e disegna
i gruppi di confine. Niente viene posizionato a mano.

## Esempi (ciò che si vede è ciò che consegna l'URL; un clic apre la pagina interattiva)

### Un'applicazione web a tre livelli

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

La casella `Data Layer` è un **confine**: i due nodi nominati dentro sono
incorniciati insieme, e si vede quale livello appartiene a chi.

### Lo stesso diagramma negli altri due stili

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` toglie i riempimenti e lascia il disegno a tratto — quello che regge una
fotocopia. `soft` (sotto) è la versione in tinte tenui:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Una topologia Kubernetes con un confine di spazio dei nomi

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parametri

| parametro | significato | predefinito |
|---|---|---|
| `n=` | un nodo: `id;type;label[;sublabel][;position]` — uno per nodo | — |
| `e=` | un arco: `from;to[;label][;variant]` | — |
| `b=` | un confine: `label;id id …` | — |
| `t=` | stile: `base`, `mono` (disegno a tratto) o `soft` (tinte tenui) | `base` |
| `grid=` | forza la griglia a 1–12 colonne | automatico |
| `title=` | titolo del diagramma | — |
| `w=` / `h=` | larghezza minima / altezza minima | dimensione naturale |
| `v=` | blocca la risposta a una versione | l'ultima |

## 2. Un volto più nuovo: `/draw/arch2`

Lo stesso modello di URL (`n=` / `e=` / `b=`), un altro volto — i tipi di nodo
ricevono un colore, ogni nodo porta un distintivo di tipo e il diagramma
finisce con una legenda:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` non cambia e resta dov'è; `/draw/arch2` è quello da prendere
quando il diagramma deve essere mostrato. Nella v2 le cornici di confine sono
colorate — un colore si sceglie con un terzo campo facoltativo
(`b=AWS Region;cdn lb api;9`), oppure draw ne sceglie uno che i tipi di nodo
non usano. Gli archi che devono aggirare una casella restano dentro la cornice
a cui appartengono.

## 3. La riga del nodo

```
n=id;type;label[;sublabel][;position]
```

- **id** — il nome usato in `e=` e `b=`. Lettere, cifre, punto, trattino, trattino basso; non può iniziare con una cifra o con un segno di punteggiatura.
- **type** — che cos'è la casella; decide il colore e l'icona:

| tipo | è |
|---|---|
| `fe` | interfaccia — browser, applicazione, schermata |
| `be` | server — servizio, processo, API |
| `db` | base di dati — Postgres, Redis, un archivio |
| `cloud` | nuvola o servizio gestito |
| `ext` | sistema esterno — un terzo |
| `sec` | sicurezza — autenticazione, gateway, WAF |
| `bus` | bus — coda, argomento, flusso |
| `svc` | servizio generico |

- **label** — il testo nella casella.
- **sublabel** — la seconda riga, più piccola, facoltativa.
- **position** — dove va la casella, facoltativo. Una cella `r0c1` (riga 0, colonna 1) o `r0c1w2` per coprire due colonne; oppure pixel `p40,80` o `p40,80,120x48` per una casella esatta.

Senza posizione il motore dispone le caselle da solo, nell'ordine indicato
(`/draw/arch2` fa di meglio: dispone il grafo a strati — ordinati per
dipendenza, pochi incroci — vedi
[URL dei diagrammi](../../1-overview/06-diagram-urls/en.md)).

## 4. La riga dell'arco

```
e=from;to[;label][;variant]
```

- **from** / **to** — id di nodo. Entrambi devono esistere.
- **label** — testo sulla linea.
- **variant** — `main` per la linea del flusso principale, `dash` per una secondaria.

## 5. La riga del confine

```
b=label;id id …
```

Tutto ciò che è nominato dopo il punto e virgola viene incorniciato insieme
sotto quel nome. Un confine senza membri è un 400.

## 6. Trabocchetti

- **Un arco può puntare solo a un nodo che esiste** — un id scritto male è un 400, non una linea che sparisce in silenzio.
- **Un `n=` per nodo.** Gli id ripetuti sono un 400; ogni casella ha bisogno del proprio id.
- **Un confine elenca i membri per id**, separati da spazi — non crea i nodi.
- **Le posizioni sono celle, non pixel**, salvo che si scriva la forma `p`. Un nodo senza posizione lo dispone il motore.
- **`grid=` fissa il numero di colonne** (1–12) dei nodi disposti; i nodi con una cella esplicita restano al loro posto.
