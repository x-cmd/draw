---
x-title: Scala e scala a farfalla — due modelli per riga
x-desc: 'La scala (type=ladder) e la scala a farfalla (type=butterfly-ladder) di x-cmd/draw: due modelli per riga, con fasce (S/A/B/C) che raggruppano le righe consecutive. I dati possono stare in un file (src=), così mille righe non fanno scoppiare l''URL.'
x-sidebar: Scala
x-keywords: scala, scala a farfalla, fascia, classifica hardware, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Scala e scala a farfalla — due modelli per riga'
      inLanguage: 'it'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Scala e scala a farfalla — due modelli per riga

## Due grafici

| grafico | forma | quando |
|---|---|---|
| **Scala** `type=ladder` | un lato, in classifica | la classifica di un produttore (GPU, CPU) |
| **Scala a farfalla** `type=butterfly-ladder` | le due ali formano una scala | due produttori testa a testa (NVIDIA contro AMD/Intel) |

La differenza da `type=butterfly`: butterfly è un grafico **generale** a due serie (piramidi della popolazione, «acceso contro spento» per età) e i due lati **condividono un solo insieme di etichette di riga**. Una scala vuole **due modelli per riga** e può essere **a fasce** — un'altra semantica e un altro modo di leggere.

## Il modello dei dati: ogni lato è un elenco di nome e valore

Nomi e valori non stanno più separati (il vecchio `labels=` era un array parallelo, quindi una riga mostrava un solo nome):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` sono obbligatori su ogni voce, `tier` è facoltativo
- C'è anche una forma breve (nomi e valori separati da virgole; evitare le virgole dentro i nomi):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Fasce: una proprietà della riga

`tier` non fa parte del nome — le righe della stessa fascia **stanno insieme**, fra le fasce corre una linea di separazione e il nome della fascia (S / A / B / C) è stampato nella colonna a sinistra.

Si legge come «prima la fascia, poi chi è più forte dentro».

## L'ordine è globale, ma si divide in due gruppi

Le schede delle due ali formano **una scala** — ordinata **nel complesso** per forza, non due classifiche separate:

| `match=` | come si ordina | che cosa si legge |
|---|---|---|
| `rank` (predefinito) | **del tutto sfalsata**: una scala, il più forte per primo; **ogni riga tiene una sola scheda**, sul proprio lato, l'altro lato vuoto | una scala che si scorre dall'alto in basso |
| `value` | **accoppiata**: ogni scheda a destra viene **sollevata** sulla riga la cui scheda a sinistra è appena più forte (`left[n] >= right > left[n+1]`); la destra resta in ordine | «queste due sono circa pari — qual è la più veloce?» |
| `tier` | **per fascia**: prima si ordina tutto nel complesso, poi l'ala destra viene sollevata **blocco per blocco**, così le schede della stessa fascia condividono la riga; un blocco prende tante righe quante il lato più lungo, quindi **entrambe le ali possono lasciare vuoti** | «stessa fascia, affiancate — e dove un'ala non ha nulla, la riga resta vuota» |

| `ticks=` | quali linee di scala disegnare (`1000,2000,3000`); se non si danno, vengono scelte | dove stanno i numeri |
| `stripbrand=1` | togliere la marca dai nomi (`GeForce RTX 5090` → `RTX 5090`) — il colore dice già NVIDIA | nomi più corti |
| `color=` | il colore di un lato (o di una sola scheda); in modo predefinito decide il nome: **NVIDIA verde, AMD rosso, Intel blu** | colori di marca |

Nella modalità `rank` le due ali **condividono una scala**, quindi le lunghezze si confrontano da un'ala all'altra.

## Dati in un file: `src=`

Una scala può avere mille righe — troppe per un URL (i browser tagliano a qualche migliaio di caratteri, i proxy a qualche KB). La specifica può quindi stare in un file JSON e l'URL porta solo il collegamento:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

Le stesse regole del `?src=` di onepage: i collegamenti blob di github diventano raw da soli; gli indirizzi di loopback e quelli privati sono rifiutati; al massimo 1MB.

## Correlati

- [grafico a farfalla](../11-butterfly/en.md) — il grafico generale a due serie
- [barra orizzontale](../03-hbar/en.md) — una classifica da un solo lato
