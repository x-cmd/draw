---
x-title: 'Dove sono le difese — dati, URL e richieste in uscita'
x-desc: 'draw mette l''intero grafico nell''URL, quindi l''URL è il contenuto. Le difese non riguardano dunque il "bloccare gli attacchi", ma tre punti precisi: dove le stringhe vengono incollate nell''HTML, dove un URL raggiunge la navigazione e dove scarichiamo qualcosa per conto dell''utente. Questa pagina elenca il lavoro già fatto e lo trasforma in una checklist per la prossima volta che si aggiunge un punto di uscita.'
x-sidebar: 'Dove sono le difese'
x-keywords: 'sicurezza, difesa, xss, ssrf, escaping, codifica, csp, referrer, privacy, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Dove sono le difese — dati, URL e richieste in uscita'
      inLanguage: 'it'
      about: 'Dove x-cmd/draw concentra il lavoro sulla sicurezza: inserimento nell''HTML, URL che arrivano alla navigazione e richieste in uscita per conto dell''utente'
---

# Dove sono le difese — dati, URL e richieste in uscita

---

## 0. L'unica cosa da ricordare: **l'URL sono i dati**

Un link di draw trasporta l'**intero grafico** (`?d=<the full chart JSON>` / `?tpl=<template>&d=<your change>`)
⇒ **il link è il contenuto** ⇒ e questo ha delle conseguenze:

| Conseguenza | Cosa facciamo |
|---|---|
| Inviare il link significa inviare il contenuto | Tutto ciò che esce è **codificato in percent-encoding** (hub#239) — la forma leggibile resta nell'editor, per le persone |
| Uno script di terze parti sulla pagina può leggere l'intero grafico | **Nessuno script di terze parti sulle pagine il cui URL trasporta dati** (gli annunci contano ⇒ niente annunci nelle pagine dell'editor) |
| Un link che finisce in un log o in una riga di analytics è contenuto nel sistema di qualcun altro | Telemetria e log degli errori registrano **il percorso e la categoria, mai la query** |

Tutto ciò che segue deriva da questo unico fatto.

## 1. Dove le stringhe vengono incollate nell'HTML

Le pagine sono assemblate per concatenazione di stringhe (`views/*.html` contiene gli slot, il lato TypeScript li riempie)
⇒ **uno slot senza escape è un'iniezione**.

**La regola: qualsiasi dato fornito dall'utente passa per `esc()` prima di arrivare all'HTML.**

- Un unico escaper sicuro sia nel testo sia negli attributi: `&` `<` `>` `"` `'`
- Gli attributi sono sempre racchiusi tra doppi apici, quindi non possono essere chiusi
- "Fornito dall'utente" copre: titoli, sottotitoli, nomi delle serie, nomi delle categorie, valori, comandi del terminale, testo delle annotazioni, voci della legenda — **qualsiasi cosa possa arrivare tramite URL**

**I buchi in cui siamo già incappati** (tutti registrati in [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- La pagina del terminale incollava la query grezza in `value="…"` ⇒ un singolo `"` chiudeva l'attributo e agganciava un gestore di eventi
- La pagina delle annotazioni incollava un blocco JSON dentro un `<div>` ⇒ JSON **non** fa l'escape di `<` o `/` ⇒ `</div><script>` chiudeva il div
- Nell'editor dei grafici **nomi delle serie / nomi delle categorie / valori** finivano in `innerHTML` senza escape
- Nella scheda Gantt mancava l'escape su `start` / `end`, mentre tutti gli altri campi della stessa funzione erano protetti

⇒ **La lezione**: quando l'escape è lasciato al punto di chiamata, il prossimo slot è quello che verrà dimenticato
⇒ quindi **aggiungere uno slot equivale a una revisione di sicurezza** (la checklist è nella sezione 8).

## 2. Dove un URL raggiunge la navigazione

Un indirizzo fornito dall'utente finisce in `href` / `src` / `location` / `window.open`
⇒ **la regola: sono consentiti solo `http:` e `https:`.**

- `javascript:` / `data:` / `vbscript:` vengono rifiutati
  (`new URL('javascript:alert(1)')` li *accetta* ⇒ non controllare significa non difendere)
- Controllato una volta sul server e una seconda nel browser prima di arrivare a un `href` ⇒ difesa in profondità

**E il punto più profondo**: qualsiasi script di terze parti sulla pagina può leggere `location.href` — l'intero URL
⇒ **nessuno script di terze parti sulle pagine il cui URL trasporta dati** (molto più efficace di qualsiasi referrer policy).

## 3. Dove scarichiamo qualcosa per conto dell'utente

Alcuni endpoint scaricano un file per l'utente (`?src=<a link to a file>`) ⇒ è **una richiesta che facciamo al posto suo**
⇒ **la regola: allowlist dei protocolli + controllo dei range di indirizzi + ricontrollo a ogni hop + timeout + tetto sulla dimensione.**

| Barriera | Come |
|---|---|
| Protocollo | Solo `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` non arrivano nemmeno oltre |
| Indirizzo | Valutato **per intervallo di indirizzi**, non per prefisso di stringa ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10` e IPv4 mappati in IPv6 |
| Redirect | **Non seguiti in automatico** ⇒ li seguiamo noi ⇒ **ogni hop viene ricontrollato** ⇒ un URL pubblico che risponde 302 verso `169.254.169.254` viene comunque rifiutato |
| Tempo | Un timeout ⇒ un upstream lento non può bloccare la pagina |
| Dimensione | Il corpo scaricato ha un tetto massimo ⇒ 1MB |

Questa implementazione vive nella **libreria**, così il Worker del sito e il livello HTTP della libreria condividono **un'unica** copia.

## 4. Limiti su dimensioni e forma

Il rendering è il lavoro più costoso ⇒ quindi ha le sue barriere:

| Barriera | Esempio |
|---|---|
| Lunghezza dei parametri | `?d=` 16000 caratteri · `?m=` (mermaid) 6000 · QR 1000 · specifica scaricata 1MB · corpo della richiesta 64KB |
| Dimensione del canvas | Vincolata a 200–1600 × 140–1200 ⇒ non può essere usata come amplificatore |
| Tempo | Le richieste in uscita hanno un timeout |

## 5. Cache

Un errore di cache significa **mostrare il grafico di una persona a un'altra**, perciò:

- **La chiave di cache contiene l'intera query** ⇒ due `?d=` diversi non si mescolano mai
- **Indirizzamento per contenuto più verifica d'integrità** ⇒ un archivio manomesso non corrisponde più alla sua impronta ⇒ rifiutato
- **Il negative caching è esplicitamente disattivato** ⇒ un hash errato non può essere "pre-riscaldato" e un picco temporaneo di rate-limit non resta congelato
- **Le risposte autenticate non entrano mai in una cache pubblica** ⇒ `no-store` + `Vary: Authorization`

## 6. Autenticazione e privacy

| | Cosa facciamo |
|---|---|
| Autenticazione | **Interamente delegata a hub** ⇒ nessun confronto locale di password, nessun segreto cablato nel codice |
| Cookie | **Nessuno** ⇒ niente session fixation, nessun bisogno di token CSRF |
| Telemetria | Solo la **categoria** (pagina/render/PNG/tipo di grafico) e lo status code ⇒ niente query, niente IP, niente user agent, niente cookie |
| Log degli errori | Lo stack trace va nel log del server; il client riceve solo `internal error (ref <rid>)` ⇒ niente stack, niente percorsi interni ⇒ e **la query non viene registrata** |
| Terze parti | Nessuno script di terze parti sulle pagine che trasportano dati; il `Referer` dello script pubblicitario è `no-referrer` ⇒ non viene inviato nemmeno il percorso |

## 7. Header di risposta (cosa servirebbe prima per una CSP)

**Oggi il sito non ha CSP / `nosniff` / `X-Frame-Options`** — non per dimenticanza, ma perché una CSP **non è ancora applicabile**:

1. L'editor dei grafici contiene **5 chiamate a `new Function`** (eseguono **sorgenti statici di funzioni interne alla libreria** inviati dal server — non dati dell'utente).
   ⇒ **Nel momento in cui un parametro URL riuscisse a raggiungere quell'isola di dati, diventerebbe RCE lato client** ⇒ vanno prima importate direttamente.
2. **Due blocchi `<script>` inline** (una IIFE fissa e il sorgente di una funzione compilata) ⇒ spostarli in un file esterno, oppure usare nonce/hash.
3. Gli script di terze parti (Scalar da CDN, lo script delle statistiche) richiedono **SRI**.

⇒ La buona notizia: **non ci sono gestori di eventi negli attributi HTML** da nessuna parte ⇒ `script-src` non ha bisogno di `unsafe-inline` per quelli.

⇒ Ordine dei lavori: ① eliminare le chiamate `new Function` ② spostare fuori gli script inline ③ attivare la CSP ④ aggiungere `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Sei domande da porsi prima di aggiungere un punto di uscita

Questa è la parte della pagina pensata per essere usata davvero.

1. **Questo valore è fornito dall'utente?** ⇒ passa dall'escape prima di entrare nell'HTML? lo schema viene controllato prima di finire in `href`/`src`?
2. **L'URL di questa pagina trasporta dati?** ⇒ se sì, **niente script di terze parti** (annunci inclusi).
3. **Questo indirizzo è fornito dall'utente?** ⇒ lo scarichiamo per conto suo? ⇒ protocollo / range di indirizzi / ogni hop vengono controllati?
4. **Questo valore ha un tetto massimo?** ⇒ lunghezza, conteggio, profondità, timeout.
5. **Questa risposta verrà messa in cache?** ⇒ la chiave di cache cattura la differenza? ⇒ se trasporta dati, non deve entrare in una cache pubblica.
6. **Finirà in un log o negli analytics?** ⇒ se contiene una query, stai scrivendo il contenuto dell'utente nel sistema di qualcun altro ⇒ non farlo.

⇒ Nel dubbio, apri la checklist in [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ Hai trovato un buco? Registralo in una issue (con **riproduzione** e **misurazione**) ⇒ correggilo nel **livello condiviso**
(una sola correzione nella libreria va a vantaggio sia del sito sia della CLI).

---

Vedi anche: [URL leggibili](10-readable-urls/en.md) · [Modelli di grafico e sostituzione dei parametri](09-chart-templates/en.md) · [Distribuiscilo in autonomia](05-self-hosting/en.md)
