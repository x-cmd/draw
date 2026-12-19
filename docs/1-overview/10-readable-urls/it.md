---
x-title: 'URL leggibili — mostrarli decodificati, inviarli codificati'
x-desc: 'Un URL ha due forme: quella che leggono le persone usa i caratteri originali (il cinese come cinese, il JSON come JSON), quella che ricevono le macchine usa sempre la codifica percentuale — la query string non può trasportare caratteri non-ASCII grezzi, e una parentesi nuda in un link markdown si mangia il link. Conclusione: tutto ciò che viene inviato è codificato, la forma leggibile resta nell''editor.'
x-sidebar: 'URL leggibili'
x-keywords: 'url, codifica, percent-encoding, leggibile, urlencode, query string, utf-8, visualizzazione, invio'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL leggibili — mostrarli decodificati, inviarli codificati'
      inLanguage: 'it'
      about: 'Perché un URL può apparire come JSON con caratteri cinesi, e perché in rete deve comunque viaggiare in codifica percentuale'
---

# URL leggibili — mostrarli decodificati, inviarli codificati

---

## 1. Un URL, due lettori

Un URL viene **letto** da una persona e **inviato** da una macchina. I due vogliono cose diverse.

| | cosa vuole | perché |
|---|---|---|
| **lettura** (visualizzazione) | i caratteri originali — il cinese come cinese, `{"title.text":"…"}` come JSON | chi legge deve capire a colpo d'occhio che cosa mostra il link |
| **invio** (in rete) | codifica percentuale | la query string non può contenere non-ASCII grezzo, e `&`, `=`, `#` verrebbero letti come delimitatori |

La buona notizia: **il browser fa già entrambe le cose** ✓
Nella barra degli indirizzi ti mostra la forma decodificata e sulla rete invia quella codificata.
Non hai mai dovuto pensarci — e non dovrebbe costringerti a farlo nemmeno un link che pubblichi.

## 2. Cosa si rompe se salti la codifica

Due limiti netti, entrambi misurati su questo servizio:

```
?d={"title.text":"季度营收"}          →  400   (cinese grezzo nella query: l'edge lo rifiuta)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (cinese grezzo)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

Il 400 arriva dall'edge, con un **corpo vuoto** — la richiesta non raggiunge mai il renderer. Quindi «tenere l'UTF-8 così com'è» non è una questione di stile: oltre una certa soglia il link semplicemente non si apre.

Caratteri `{`, `}`, `[`, `]`, `"` grezzi nel percorso (path) vanno bene, ma gli stessi caratteri in una **query** vengono visti da un proxy come struttura — e alcuni client (tra cui curl) si rifiutano persino di inviare un URL che contenga una `[` non codificata.

### Chi codifica

Il punto è tutto qui: **il programma che scarica il link sa di doverlo codificare?**

| client | codifica da solo? |
|---|---|
| **il browser** | **sì, sempre** — la barra degli indirizzi mostra la forma decodificata, la richiesta trasporta quella codificata |
| `curl` | no, non per impostazione predefinita (byte grezzi ⇒ il 400 qui sopra); `-G --data-urlencode` ⇒ 200 |
| un proxy di immagini (GitHub camo) | scarica **lato server**, quindi l'URL dell'immagine deve arrivare già codificato |
| uno script in qualsiasi linguaggio | deve chiederlo esplicitamente (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Un link leggibile non è «brutto da renderizzare»** — è **impossibile da inviare**.
Il browser lo codifica per te ✓, ma solo quando lo apri **tu** ✓
Nel momento in cui **passi il link a qualcun altro** (una issue, un README, una chat) ⇒ l'onere della codifica passa a lui ✗
⇒ un link pubblicato deve **portarsi dietro la propria codifica** ✓

## 3. La regola che seguiamo

> **Tutto ciò che viene inviato usa la codifica percentuale; la forma leggibile resta nell'editor.**

È la decisione stabilita in [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Tre motivi, tutti verificati sul campo:

1. **L'edge rifiuta il non-ASCII grezzo** — una query con caratteri cinesi grezzi torna indietro con 400 e corpo vuoto ⇒ la richiesta non arriva mai al renderer ✗
   ⇒ «tenere l'UTF-8 così com'è» non è una scelta estetica: il link proprio non si apre ✗
2. **Non tutti i client codificano al posto tuo** — il browser lo fa sempre ✓; curl di default **no** ✗; proxy, SDK e finestre di chat falliscono ciascuno a modo suo ⇒ «di solito si apre» e «si apre sempre» sono due cose diverse ✓
3. **Markdown si mangia il link** — un `<`, `(` o `)` grezzo nella destinazione tronca il link o lo rompe del tutto ⇒ GitHub allora stampa l'URL grezzo come testo letterale ⇒ **spazzatura sullo schermo** ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

In concreto, in draw:

- **Ogni URL che generiamo usa la codifica percentuale.** Qualsiasi client può usarlo — browser, curl, proxy, image fetcher. Gli URL delle immagini in un README devono essere codificati, perché il proxy delle immagini li scarica **lato server**.
- **Il menu di condivisione, gli snippet markdown, i link per le issue, i README ⇒ sempre la forma codificata.** Senza eccezioni.
- **La forma leggibile passa a essere ciò che mostra l'editor** ✓ — è lì che una persona la legge e la modifica ✓
  Vuoi copiarla? L'ultima riga del menu di condivisione, etichettata «Readable link» ✓
  ⇒ nessuno la incolla per sbaglio ✓
- **«Una persona vuole capirlo, vuole modificarlo» ⇒ l'editor** (`/draw/explore/echarts`) ✓
  Cambi un numero lì ⇒ i parametri nella barra degli indirizzi si aggiornano di conseguenza ✓
  ⇒ stai modificando **parametri**, non una stringa di diversi KB ✓

Le due forme sono lo stesso URL. `readableUrl()` nella libreria è l'intera implementazione della forma di *visualizzazione*:

```ts
export function readableUrl(u: string): string {
  // una sequenza di %XX può essere un singolo carattere UTF-8 ⇒ decodifica l'intera sequenza insieme
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // quel & è un letterale nel parametro: decodificarlo spezzerebbe la query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Serve **solo per la visualizzazione** ✗ — inviarla significa cadere esattamente nella trappola del punto 3 qui sopra ✓

E il lato di codifica converte solo l'indispensabile — virgole, due punti e virgolette sono validi in una query string, quindi restano come sono; altrimenti un JSON da 11 KB sprecherebbe 9 KB solo in `%2C` e `%22`:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Usare un link leggibile da riga di comando

Hai copiato il link. Ci sono due modi per scaricarlo:

**URL già codificato (quello che generiamo noi) — usalo direttamente:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**Forma leggibile (caratteri originali) — lascia che sia lo strumento a codificarla:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` non ha `--data-urlencode`, quindi passagli l'URL codificato — oppure codifica prima il valore:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Una trappola da tenere a mente: **`encodeURIComponent` lascia invariati `(` e `)`**, e una `)` nuda dentro un link markdown chiude il link in anticipo. Per questo il payload li codifica (`%28` / `%29`) — altrimenti `[text](…MB/s (faster…)` smette del tutto di essere un link.

## 5. Perché è importante

Un link è **una frase su un'immagine**. Se quella frase è un muro di `%E5%AD%A3%E5%BA%A6`, nessuno la legge, nessuno la modifica, e un agente a cui chiedi di «correggere il titolo» deve prima decodificarla.

⇒ Così il compito «una persona vuole capirlo, vuole cambiarlo» viene **tolto dall'URL** e affidato all'editor ✓
Al link resta un solo compito: **aprirsi ovunque** ✓ — che è ciò che sa fare meglio ✓

E una volta che un link viene **pubblicato** (in una issue, un README, una chat, un proxy) ⇒ non è più lì per essere letto da qualcuno ✗ è qualcosa che deve aprire una macchina ⇒ quindi segue le regole della macchina ⇒ **codificato, sempre** ✓

La forma leggibile non è sparita ✓ — si è solo spostata nell'editor ✓
È quello il posto pensato per le persone: cambiare un numero, sistemare un titolo, tradurre una frase — tutto lì ✓

Vedi anche: [modelli di grafici e sostituzione dei parametri](09-chart-templates/en.md).
