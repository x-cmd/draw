---
x-title: "Diagramma delle classi — i tipi e come stanno insieme"
x-desc: "Diagramma delle classi di x-cmd/draw (`/draw/class`). Classi, interfacce ed enumerazioni; i membri stanno nel nodo, uno per riga. Lo stesso modello di URL del diagramma di architettura."
x-sidebar: "diagramma delle classi"
x-keywords: "diagramma delle classi, class diagram, 类图, draw, svg, uml, tipi"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw diagramma delle classi"
      inLanguage: "it"
      about: "x-cmd/draw 06-class"
---

# Diagramma delle classi — i tipi e come stanno insieme

I tipi pubblici di una libreria, disegnati come si metterebbero in un
documento di progetto: i membri dentro ogni riquadro, le relazioni sulle
frecce.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Diagramma delle classi](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Sono i punti d'ingresso dello stesso draw: `draw()`, le parti che disegnano
ogni diagramma e il `DrawResult` che tutte restituiscono.

## 1. Parametri

| parametro | significato | predefinito |
|---|---|---|
| `n=` | una classe: `id;type;label;members;pos` | — |
| `e=` | una relazione: `from;to[;label]` | — |
| `b=` | un gruppo: `label;id id …` | — |
| `title=` | titolo del diagramma | — |
| `w=` / `h=` | dimensione dell'area di disegno | dimensione naturale |

## 2. Scrivere i membri

L'elenco dei membri è il quarto campo del nodo, **uno per riga, separati da `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Due righe: `spec: object` e `returns: DrawResult`. Un metodo si legge come
lo si scriverebbe nel codice — `greet(): void`.

Ogni riga è disegnata come una **riga di membro**: il nome a sinistra, il
tipo a destra (a spaziatura fissa, così i tipi si allineano nella colonna). Il
taglio cade sul primo due punti *fuori* dalle parentesi, quindi un metodo
tiene i suoi parametri: `charge(amount: Money): Result` è il membro
`charge(amount: Money)` di tipo `Result`.

**Visibilità** — Se la riga inizia con `+`, `-` o `#`, draw mette quel segno davanti. Un
`+` letterale va scritto `%2B` (nell'indirizzo un `+` nudo significa spazio).

**Relazioni** — L'etichetta dell'arco decide la notazione: `extends` disegna una linea
continua con un triangolo vuoto (ereditarietà), `implements` una linea
tratteggiata con un triangolo vuoto. Qualsiasi altra etichetta è
un'associazione ordinaria.

## 3. Il vocabolario

| tipo | che cos'è |
|---|---|
| `class` | una classe |
| `iface` | un'interfaccia |
| `enum` | un'enumerazione |

## 4. Trabocchetti

- **L'elenco dei membri è il quarto campo** — `id;type;name;members;pos`.
- **`%0A` è un a capo** — uno spazio normale mette tutto l'elenco su una riga.
- **Le relazioni sono archi, e l'etichetta è propria** — `e=user;repo;implements`.
  draw non conosce le parole chiave del linguaggio.
