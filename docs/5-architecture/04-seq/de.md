---
x-title: Sequenzdiagramm — wer mit wem spricht, und in welcher Reihenfolge
x-desc: 'Sequenzdiagramm von x-cmd/draw (`/draw/seq`). Teilnehmer oben, eine Nachricht pro Zeile, die Zeit läuft nach unten — die Reihenfolge der Parameter `e=` ist die Reihenfolge der Nachrichten. Parameter: `n=` Teilnehmer, `e=` Nachricht (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: Sequenzdiagramm
x-keywords: Sequenzdiagramm, draw, svg, uml, Interaktion, Lebenslinie
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Sequenzdiagramm von draw'
      inLanguage: 'de'
      about: 'x-cmd/draw 04-seq'
---

# Sequenzdiagramm — wer mit wem spricht, und in welcher Reihenfolge

Ein echtes Sequenzdiagramm: die Teilnehmer sitzen oben in einer Reihe, jede
Nachricht fällt auf eine eigene Zeile, die Zeit läuft nach unten. **Die
Reihenfolge der Parameter `e=` in der URL ist die Reihenfolge der Nachrichten**
— schreiben Sie sie so, wie sie geschehen.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Eine Anfrage](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parameter

| Parameter | Bedeutung | Voreinstellung |
|---|---|---|
| `n=` | ein Teilnehmer: `id;type;label[;sub][;pos]` — einer je Teilnehmer | — |
| `e=` | eine Nachricht: `from;to[;label][;dash]` — in der Reihenfolge des Geschehens wiederholen | — |
| `f=` | ein Zweig: `kind;guard;start;end` — Nachrichtenindizes, beide Enden eingeschlossen | — |
| `title=` | Titel des Diagramms | — |
| `w=` / `h=` | Größe der Zeichenfläche | natürliche Größe |
| `v=` | die Antwort auf eine Version einfrieren | neueste |

Die Teilnehmertypen sind dieselben wie überall — `fe` (Ihre Anwendung),
`be` (ein Dienst), `db` (ein Speicher), `cloud`, `ext`, `sec`, `bus`, `svc` —
und sie färben das Kopfkästchen.

## 2. Wie es gezeichnet wird

- **Teilnehmer** stehen in einer Zeile; `pos` (`r0c0`, `r0c1`, …) sagt, welche Spalte.
- **Lebenslinien** fallen aus jedem Teilnehmerkästchen.
- **Eine Nachricht** ist ein Pfeil von einer Lebenslinie zur anderen, auf einer eigenen Zeile.
- **Eine Rückkehr** ist derselbe Pfeil gestrichelt — schreiben Sie `dash` als letztes Feld: `e=worker;app;200 with metadata;dash`.
- **Aktivierungsbalken** — der dünne Balken auf einer Lebenslinie — markieren die Spanne, in der dieser Teilnehmer beschäftigt ist: von der Nachricht, die er empfing, bis zur nächsten, die er sendet.

## 3. Fragmente — alt / else / opt / loop

Ein Zweig ist ein Kasten um die Nachrichten, die er umfasst.
`f=kind;guard;start;end` sagt welche: **die Nachrichtenindizes sind die
Reihenfolge der Parameter `e=`**, von null gezählt.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** mit einem folgenden **`else`** teilen sich einen Kasten, mit einer gestrichelten Trennlinie zwischen den beiden Zweigen — die UML-Art zu sagen „eines davon geschieht“.
- **`opt`** (optional), **`loop`**, **`par`** und **`break`** sind schlichte Kästen.
- Die Art ist das erste Feld, daher liest sich die Beschriftung auf dem Kasten als `alt [ok]`.

## 4. Fallstricke

- **Die URL-Reihenfolge ist die Zeitreihenfolge.** Die Engine sortiert nicht; sie zeichnet Nachricht 1 in die erste Zeile, Nachricht 2 in die zweite.
- **Ein `+` in einer Beschriftung muss kodiert werden** (`%2B`) — in einem Query-String bedeutet ein nacktes `+` ein Leerzeichen.
- **Eine Nachricht an einen unbekannten Teilnehmer ist ein 400**, kein weggelassener Pfeil.
- **Ein Teilnehmer braucht ein `pos`** (`r0c0`, `r0c1`, …), sonst landet er auf einem anderen.
- **Die Indizes eines Fragments müssen existieren** — `f=alt;ok;0;9` bei drei Nachrichten ist ein 400, kein still beschnittener Kasten.
