---
x-title: 'Grafico a farfalla — due serie, schiena contro schiena'
x-desc: 'Grafico a farfalla di x-cmd/draw (`/draw?type=butterfly`). Due serie di barre si specchiano attorno a un asse centrale condiviso; ogni lato può essere impilato e uno dei due può portare una linea sulla propria scala. Parametri: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'grafico a farfalla'
x-keywords: 'grafico a farfalla, butterfly chart, grafico tornado, piramide della popolazione, barre divergenti, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw grafico a farfalla'
      inLanguage: 'it'
      about: 'x-cmd/draw 11-butterfly'
---

# Grafico a farfalla — due serie, schiena contro schiena

Un grafico a barre orizzontali risponde solo a «quale è più lungo». Confrontare
due cose affiancate significa due grafici. Un **grafico a farfalla** mette le
due serie schiena contro schiena attorno a un unico asse centrale: le lunghezze
si confrontano direttamente e occupa metà dello spazio.

La stessa costruzione ha altri nomi: **grafico tornado** quando le categorie
sono ordinate per grandezza, **piramide della popolazione** per età × sesso, e
più in generale **grafico a barre divergenti** per qualunque cosa intorno a una
linea dello zero. draw lo chiama grafico a farfalla.

## Esempi (ciò che si vede è ciò che consegna l'URL; un clic apre la pagina interattiva)

### Aperti contro chiusi, per anzianità

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Due motori: memoria di picco contro dati su disco

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Popolazione per età — lo stesso grafico in verticale

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Barre contro una linea — unità diverse, scale diverse

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Lo stesso grafico, quattro aspetti — pulito / traccia / tacche / entrambi

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Nomi propri di ciascun lato (per una classifica)

Di solito i due lati condividono un solo insieme di nomi di riga. Una
classifica la cui ala sinistra sono schede NVIDIA e la cui ala destra sono
schede AMD ha bisogno di **due nomi di modello diversi per riga**. Date quindi
a ciascun lato i propri:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Appena un lato ha nomi propri, la colonna di etichette condivisa sparisce:
ogni lato è etichettato sul bordo esterno. Nella forma JSON sono `left.labels`
/ `right.labels`.

## 1. Parametri

| parametro | significato | predefinito |
|---|---|---|
| `labels=` | le categorie — righe in `lr`, colonne in `tb` | — |
| `llabels=` | i nomi di riga propri del lato **sinistro** (una classifica in cui una riga è una scheda NVIDIA e una AMD) | i `labels` condivisi |
| `rlabels=` | i nomi di riga propri del lato **destro** | i `labels` condivisi |
| `left=` | la prima serie: `Name:v,v,v`, oppure `name:v,v;name:v,v` per impilare | — |
| `right=` | la seconda serie, stessa forma | — |
| `line=` | una linea sulla propria scala: `Name:v,v,v` | — |
| `lineside=` | in quale metà sta la linea: `left` / `right` | `right` |
| `dir=` | `lr` (barre a sinistra e a destra) oppure `tb` (barre in alto e in basso) | `lr` |
| `title=` | titolo del grafico | — |
| `unit=` | unità, mostrata nella legenda | — |
| `w=` / `h=` | dimensione del quadro | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | famiglia di stile: `base` (predefinito — pulito: niente traccia, niente tacche), `track` (una traccia leggera dietro ogni barra), `grid` (le tacche verticali), `scale` (entrambe) | `base` |
| `d=` | la forma JSON (sotto) | — |

**La forma JSON** — per tutto ciò che la forma breve non può dire:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

Un lato con più segmenti usa `"segments": [{"name": "code", "values": [...]}, …]`
— si impilano verso l'esterno a partire dal centro.

## 2. Le quattro varianti

Una sola forma dei dati le copre tutte:

| variante | come chiederla |
|---|---|
| **semplice** — due serie, schiena contro schiena | `left=` + `right=` |
| **impilata** — ogni lato è una pila di segmenti | `left=code:1,2;comments:3,4` (punto e virgola tra i segmenti) |
| **in verticale** — le categorie diventano colonne | `dir=tb` |
| **barre contro una linea** — un lato è una linea | `line=Name:v,v,v&lineside=right` (e si omettono le barre di quel lato) |
| **una linea sopra le barre** — la linea ha la propria scala | `line=…` insieme a `left=`/`right=` |

I due lati condividono **una scala** per le barre: è proprio il senso, le
lunghezze sono confrontabili. Una linea ha sempre **la propria scala**, perché
la sua unità di solito è un'altra.

## 3. I quattro aspetti (`t=`)

Una traccia e un insieme di tacche sono «cose vuote»: la parte di traccia che
la barra non raggiunge è grigia, e le tacche non portano numeri. Chi legge
prende il grigio per una parte dei dati e le linee per un'impalcatura rimasta.
Per questo il **predefinito è pulito** — barre, il valore in cima a ogni barra
e una legenda:

| `t=` | aspetto | quando |
|---|---|---|
| `base` (predefinito) | niente traccia, niente tacche | il caso solito |
| `track` | aggiunge una traccia leggera dietro ogni barra | per mostrare fin dove questo lato potrebbe arrivare |
| `grid` | aggiunge le tacche verticali sui due lati | per mostrare gli intervalli della scala |
| `scale` | traccia + tacche | l'aspetto pieno di «questo è un righello» |

I valori stanno comunque in cima a ogni barra, quindi togliere traccia e linee
**non perde informazione**: le sole barre si leggono ancora.

## 4. Nella pagina explore

`/draw/explore?type=butterfly&…` mostra il grafico e i suoi parametri come
tabella modificabile: una riga per categoria, una colonna per segmento. Un
valore cambiato ridisegna il grafico; l'URL segue.

## 5. Trabocchetti

- **L'unità sta nella legenda, non sull'asse.** Si scrive `left=peak memory (GB):…`, non `unit=GB`: chi trova «1k» sotto un asse non ha modo di sapere che significa megabyte. La legenda è l'unico posto che si guarda.
- **I due lati condividono la scala delle barre.** Se un lato è in GB e l'altro in byte, la figura mente. Convertire prima, oppure mettere il secondo numero su una linea.
- **`+` in un URL è uno spazio.** Un nome che inizia con un più va scritto `%2B`.
- **I nomi sono ciò che si confronta.** `Opened` e `Closed` battono `serie A` e `serie B`.
