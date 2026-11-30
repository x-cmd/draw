---
x-title: Lebenszyklusdiagramm — die Zustände und die Übergänge dazwischen
x-desc: 'Lebenszyklusdiagramm von x-cmd/draw (`/draw/lifecycle`). Zustände, Entscheidungen und Enden; jede Kante sagt, was den Übergang auslöst. Dasselbe URL-Modell wie das Architekturdiagramm.'
x-sidebar: Lebenszyklusdiagramm
x-keywords: 'Lebenszyklusdiagramm, Zustandsautomat, draw, svg, lifecycle diagram'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Lebenszyklusdiagramm'
      inLanguage: 'de'
      about: 'x-cmd/draw 04-lifecycle'
---

# Lebenszyklusdiagramm — die Zustände und die Übergänge dazwischen

Ein Zustandsautomat, gezeichnet wie du ihn skizzieren würdest: Zustände, die Entscheidung dazwischen und der Auslöser auf jedem Pfeil.

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen
```

[![Lebenszyklus](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen)

Dieses hier ist das Leben eines Pull Requests: geöffnet, in Prüfung, CI entscheidet.

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
| --- | --- | --- |
| `n=` | ein Knoten: `id;type;label[;sub][;pos]` | — |
| `e=` | ein Übergang: `from;to[;trigger]` | — |
| `b=` | eine Gruppe: `label;id id …` | — |
| `title=` | Diagrammtitel | — |
| `w=` / `h=` | Leinwandgröße | natürliche Größe |

## 2. Das Vokabular

| Typ | er ist | Form |
| --- | --- | --- |
| `state` | ein Zustand, in dem die Sache sein kann | Kreis |
| `decision` | eine Verzweigung | Raute |
| `terminal` | wo es anfängt oder endet | Kreis |

Die Pfeilbeschriftung ist der Auslöser — `payment ok`, `fail`, `reopen`. Das macht aus dem Bild einen Zustandsautomaten und kein Flussdiagramm.

## 3. Fallstricke

- **Der Typ muss einer der drei sein** — `state`, `decision` oder `terminal`.
- **Den Auslöser auf die Kante schreiben** — ohne ihn sieht der Leser nicht, was den Übergang verursacht hat.
- **Ein Zyklus ist in Ordnung** — `e=closed;open;reopen` zeichnet eine Linie zurück, und der Router führt sie um die Kästen herum.
