---
x-title: Diagramma a corde — un anello di archi, fasce tra loro
x-desc: 'Diagramma a corde di x-cmd/draw (`/draw/chord`): basta un solo `links=from,to,value;…` — i nodi nascono dai collegamenti, ognuno possiede un arco (lunghezza ∝ flusso totale) e ogni collegamento tira una fascia tra i due archi. Parametri: `links=`, `title=`, `w=`/`h=`.'
x-sidebar: diagramma a corde
x-keywords: diagramma a corde, draw, svg, relazioni a coppie, flusso, proporzioni
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramma a corde di draw'
      inLanguage: 'it'
      about: 'x-cmd/draw 03-chord'
---

# Diagramma a corde — un anello di archi, fasce tra loro

Un diagramma a corde mostra **i flussi a coppie dentro un gruppo di entità**. Ogni entità
possiede un arco dell'anello, di lunghezza proporzionale al flusso totale dell'entità
(in entrata + in uscita); ogni collegamento taglia una fetta dall'arco di origine e una dall'arco
di destinazione, e tira una fascia tra i due. Più larga è la fascia, più grande è il
flusso — chi tratta con chi, e quanto, in un solo sguardo.

draw lo disegna da sé: la corda di ECharts richiede una serie propria (una
funzione `renderItem`), e un URL può portare solo JSON puro, niente funzioni; la
disposizione circolare del sankey viene comunque ignorata dall'SSR. La corda è quindi un'implementazione a sé.

**Casi tipici**: generi musicali che si influenzano, squadre che si rivedono
il lavoro, moduli che si chiamano, flussi di passeggeri tra città — qualunque
relazione del tipo «tutti trattano con tutti», la controparte più simmetrica di un
sankey.

## Parametri

| parametro | significato | predefinito |
|---|---|---|
| `links=` | collegamenti: `from,to,value;from,to,value;…` (separati da punto e virgola, il valore deve essere > 0) | — |
| `title=` | titolo (disegnato in alto a sinistra) | — |
| `w=` / `h=` | dimensione della tela | 560×460 |

**Non serve un elenco di nodi**: ogni nome che compare in `links=` diventa un nodo
da solo, ordinato per flusso totale e colorato da una tavolozza rotante di 8 colori.

## Esempi

### Generi musicali che si influenzano

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460
```

[![Corde · generi](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&w=560&h=460)

La fascia Rock → Metal è il collegamento singolo più largo (34), e l'arco Classical mostra
tre fasce in entrata (Metal 21, Jazz 16, Folk 9) e poco di ritorno — chi
influenza chi si legge nelle fasce.

### Con un titolo, in un'altra misura

Gli stessi dati, più `title=`, su una tela di 760×620:

```text
https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620
```

[![Corde · generi con titolo](https://x-cmd.com/draw/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)](https://x-cmd.com/draw/explore/chord?links=Rock,Pop,28;Rock,Metal,34;Rock,Folk,12;Rock,Jazz,9;Pop,Electronic,31;Pop,Hip%20hop,22;Jazz,Classical,16;Classical,Folk,9;Hip%20hop,Electronic,26;Electronic,Metal,13;Metal,Classical,21&title=Music%20genres&w=760&h=620)

## Limiti

- **I valori devono essere > 0.** Le voci con zero, un negativo o un valore non numerico vengono saltate in silenzio — niente errore, semplicemente non si disegnano.
- **Restate intorno ai 20 nodi.** I nomi si raccolgono da `links=`; oltre i 20 gli archi si assottigliano e i nomi si affollano. Per relazioni più fitte usate un sankey (`type=sankey`) — la struttura da sinistra a destra scala meglio.
- **Direzione più debole di un sankey.** Le fasce si leggono nei due sensi; per una «conversione da A a B» il flusso sinistra-destra del sankey è più chiaro. La corda parla di «tra A e B».
- **Niente virgole nei nomi** — la virgola separa i campi; un nome che la contiene viene spezzato.

## In che cosa differisce dagli altri tipi

- **`type=sankey`**: orientato, da sinistra a destra, con stadi in mezzo — imbuti, conversioni, flussi di energia, tutto ciò che ha un monte e un valle chiari. La corda è rotonda e simmetrica; parla per relazioni a coppie.
- **`type=pie`**: una torta dice come si divide un intero; una corda dice come i membri di un gruppo scambiano tra loro.

Altro nella galleria: [/draw/demo/sankey](https://x-cmd.com/draw/demo/sankey).
