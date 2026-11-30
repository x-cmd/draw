---
x-title: Diagramm-URLs — eine Grammatik, acht Arten
x-desc: 'So schreibst du die URL eines draw-Diagramms: `n=` Knoten (`id;type;label[;sub][;pos]`), `e=` Kante (`from;to[;label][;variant]`), `b=` Gruppe (`label;id id`). Eine Grammatik für archmap, arch2, seq, uc, dataflow, lifecycle, erd und class — plus die Tabelle der Knotentypen jeder Art.'
x-sidebar: Diagramm-URLs
x-keywords: Diagramm-URL, Architekturdiagramm, Sequenzdiagramm, Anwendungsfall, ERD, Klassendiagramm, Lebenszyklus, Datenfluss, Knotensyntax, diagram url
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Diagramm-URLs — eine Grammatik, acht Arten'
      inLanguage: 'de'
      about: 'x-cmd/draw 01-overview-06-diagram-urls'
---

# Diagramm-URLs — eine Grammatik, acht Arten

Die Datencharts nehmen flache Parameter (`labels=`, `values=`, `series=`). Die
Diagramme nehmen eine **Eigenschaftstabelle**: jeder Knoten, jede Kante und
jede Gruppe ist eine Zeile `id;type;label`, getrennt durch Semikolons.

Der Punkt dieser Seite: **du lernst das nur einmal.** Architekturdiagramme,
Sequenzdiagramme, Anwendungsfalldiagramme, Datenfluss, Lebenszyklus, ERD und
Klassendiagramme lesen dieselben drei Parameter, in derselben Reihenfolge, mit
denselben Trennzeichen. Nur das *Vokabular* wechselt — welche Typnamen eine
Art akzeptiert.

## 1. Die drei Zeilen

```text
n=id;type;label[;sub][;pos]     one node     (repeat it)
e=from;to[;label][;variant]      one edge     (repeat it)
b=label;id id …                  one group    (repeat it)
```

### n= — ein Knoten

| Feld | Pflicht | was es ist |
|---|---|---|
| `id` | ja | der Name, den du in `e=` und `b=` benutzt. Buchstaben, Ziffern, Punkt, Bindestrich, Unterstrich; er darf nicht mit einem Satzzeichen beginnen |
| `type` | ja | was der Knoten *ist* — bestimmt Farbe, Badge und Form. Jede Art hat ihr eigenes Vokabular (§3) |
| `label` | ja | der Text auf dem Knoten |
| `sub` | nein | eine kleinere zweite Zeile. `%0A` darin erzeugt weitere Zeilen — so listet eine ERD-Tabelle ihre Felder |
| `pos` | nein | wohin er kommt. Eine Gitterzelle `r0c1`, eine Spanne `r0c1w2` oder Pixel `p40,80[,120x48]`. Weglassen, und die Engine legt den Graphen in Schichten aus (§2) |

```text
n=api;be;API Gateway;auth;r1c0w2
```

`id` = `api`, `type` = `be`, `label` = `API Gateway`, `sub` = `auth`,
Position = Zeile 1, Spalte 0, zwei Spalten breit.

Nachgestellte Semikolons werden ignoriert — `n=api;be;API Gateway;;` ist derselbe Knoten.

### e= — eine Kante

```text
e=from;to[;label][;variant]
```

`from` und `to` sind Knoten-Ids; beide müssen existieren, sonst ist es ein 400. `label` ist der
Text auf der Linie. `variant` legt fest, wie die Linie gezeichnet wird:

| Art | variant | was sie zeichnet |
|---|---|---|
| archmap, arch2, dataflow, lifecycle, erd, class | `main` | die Linie, die den Hauptfluss trägt (dunkler, kräftiger) |
| dieselben | `dash` | eine Nebenlinie (gestrichelt) |
| seq | `dash` | eine Antwort — das letzte Feld der Nachrichtenzeile |
| uc | — | ein Label `<<include>>` / `<<extend>>` zeichnet die Linie gestrichelt |

```text
e=web;api;GET /draw?type=pie
e=api;api;main flow;main
```

### b= — eine Gruppe

```text
b=label;id id …
```

Alles, was nach dem Semikolon genannt wird, wird unter diesem Label zusammen eingerahmt: eine
Systemgrenze in einem Architekturdiagramm, eine Swimlane in einem Sequenzdiagramm,
die Systembox in einem Anwendungsfalldiagramm. Die Ids müssen schon existieren —
eine Gruppe erzeugt nie Knoten. Schreibe `b=` mehr als einmal, um mehr als eine
Gruppe zu zeichnen.

```text
b=Data Layer;pg cache
b=Namespace;p1 p2
```

Ein optionales **drittes Feld** wählt die Farbe des Rahmens — eine Palettennummer 1–10
(`b=AWS Region;cdn lb api;9`). Weglassen, und draw wählt eine Farbe, die die
Knotentypen des Diagramms nicht benutzen, damit ein Rahmen nie mit den Kästen verschmilzt,
die er umgibt.

## 2. Positionen

| Form | Bedeutung |
|---|---|
| `r0c1` | Zeile 0, Spalte 1 |
| `r0c1w2` | Zeile 0, Spalte 1, zwei Spalten breit |
| `r1c0h2` | Zeile 1, Spalte 0, zwei Zeilen hoch |
| `p40,80` | 40 Pixel von links, 80 von oben |
| `p40,80,120x48` | dasselbe, mit einer exakten Box von 120×48 |

Gitterzellen zählen ab null. Zwei Knoten in derselben Zelle sind ein 400.

**Lässt du die Position weg**, platziert die Engine die Knoten selbst — bei den
Architektur-, Lebenszyklus-, Datenfluss- und Klassenansichten heißt das ein **geschichtetes
Layout**: nach Abhängigkeit gereiht (Quellen zuerst, Senken zuletzt), innerhalb einer
Schicht so geordnet, dass Kanten sich nicht kreuzen, und an ihren Nachbarn ausgerichtet. Gruppen
(`b=`) werden eigene enge Kästen — fremde Knoten geraten nie hinein. Ein Diagramm ganz ohne
Position bleibt lesbar:

```text
https://x-cmd.com/draw/arch2?n=web;fe;Browser&n=gw;be;API%20Gateway&n=auth;be;Auth%20Service&n=db;db;Postgres&e=web;gw&e=gw;auth&e=auth;db
```

- `dir=lr` (der Standard) legt die Schichten nebeneinander — eine Architektur liest sich
  von links nach rechts.
- `dir=tb` stapelt sie — eine Zustandsmaschine liest sich von oben nach unten.
- `grid=N` verlangt stattdessen das Gitter: N pro Zeile, in der Reihenfolge, in der du sie geschrieben hast.
- Gibst du nur manchen Knoten eine Position, landen die übrigen neben ihren
  Nachbarn, nicht in der linken oberen Ecke.

> **Für Bibliotheksnutzer**: das Paket `@x-cmd/draw` liefert die *generische* Platzierung
> (das Gitter in der Schreibreihenfolge füllen) — die besseren Algorithmen werden nicht
> mit ihm veröffentlicht. Die Bibliothek lässt einen Einhängepunkt: Aufrufer können ihre
> eigene Engine einstecken (`renderArchCore({ layout })`). In der
> URL gibt es keinen Engine-Parameter — die Wahl der Engine ist Sache des Aufrufers.

In einem **Sequenzdiagramm** ist die Position die Spalte, in der der Teilnehmer steht
(`r0c0`, `r0c1`, … — eine Zeile, viele Spalten). In einem **Anwendungsfalldiagramm**
ist die Position optional; lässt du sie weg, reihen sich die Akteure links und
die Anwendungsfälle in einer Spalte rechts.

## 3. Das Vokabular jeder Art

Dieselbe Grammatik, andere Typnamen. Das ist das Einzige, das du pro Art
nachschlagen musst.

| Art | Pfad | Knotentypen | wie sie aussehen |
|---|---|---|---|
| Architektur | `/draw/arch2` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | farbiges Kästchen + Typ-Badge |
| Architektur (v1) | `/draw/archmap` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | schlichtes Kästchen |
| Sequenz | `/draw/seq` | `fe` `be` `db` `cloud` `sec` `bus` `svc` `ext` | Kopfkästchen über einer Lebenslinie |
| Anwendungsfall | `/draw/uc` | `actor` `uc` | Strichmännchen / Oval |
| Datenfluss | `/draw/dataflow` | `process` `store` `source` `sink` | Rechteck / Zylinder / Kreis |
| Lebenszyklus | `/draw/lifecycle` | `state` `decision` `terminal` | Kreis / Raute / Kreis |
| ERD | `/draw/erd` | `table` `view` | Kästchen mit Feldliste |
| Klasse | `/draw/class` | `class` `iface` `enum` | Kästchen mit Mitgliederliste |

Die acht Architekturtypen:

| Typ | er ist |
|---|---|
| `fe` | Frontend — Browser, App, UI |
| `be` | Backend — Dienst, Worker, API |
| `db` | Datenbank — Postgres, Redis, ein Speicher |
| `cloud` | Cloud oder verwalteter Dienst |
| `sec` | Sicherheit — Auth, Gateway, WAF |
| `bus` | Bus — Queue, Topic, Stream |
| `svc` | generischer Dienst |
| `ext` | externes System — ein Dritter |

Ein Typ, den eine Art nicht kennt, ist ein 400 mit der Liste der Typen, die sie
kennt — der Fehler sagt dir, was du schreiben sollst.

## 4. Ein ausgearbeitetes Beispiel

Ein Datenfluss, vier Knoten, drei Kanten, ein Speicher:

```text
https://x-cmd.com/draw/dataflow?n=raw;source;raw/orders.csv;;r0c0&n=extract;process;Extract rows;read %2B validate;r1c0&n=store;store;warehouse/orders;parquet;r2c0&n=dash;process;BI dashboard;;r2c1&e=raw;extract;rows&e=extract;store;write parquet&e=store;dash;query
```

- `n=raw;source;raw/orders.csv;;r0c0` — eine Quelle, keine zweite Zeile, in Zeile 0
  Spalte 0.
- `n=extract;process;Extract rows;read %2B validate;r1c0` — ein Prozess mit einer
  Unterzeile.
- `e=raw;extract;rows` — eine beschriftete Kante. Beide Ids existieren, also wird sie gezeichnet.
- `store` ist ein `store`, also bekommt es die Zylinderform; `dash` ist ein `process`,
  also bekommt es ein Rechteck.

Dieselbe Grammatik mit anderem Vokabular ist ein Anwendungsfalldiagramm:

```text
https://x-cmd.com/draw/uc?n=dev;actor;Developer&n=chart;uc;Render a chart&e=dev;chart&b=draw;chart
```

## 5. Mehrzeiliger Text

Ein `%0A` im Feld `sub` bricht die Zeile. So listet eine ERD-Tabelle
ihre Felder und eine Klasse ihre Mitglieder:

```text
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
n=user;class;User;id:int%0Aname:string%0Agreet(): void;r0c0
```

In **ERD** und **class** wird jede Zeile als eine Reihe gezeichnet: der Name links,
der Typ rechts in einer dicktengleichen Schrift, und davor ein Schlüssel-Badge. Die
Zeile teilt sich am ersten Doppelpunkt *außerhalb* von Klammern, damit eine Methode ihre
Parameter behält — `charge(amount: Money): Result` ist das Mitglied
`charge(amount: Money)` vom Typ `Result`.

| Zeile | liest sich als |
|---|---|
| `id:int (pk)` | Name `id`, Typ `int`, Primärschlüssel |
| `user_id:int (fk)` | Name `user_id`, Typ `int`, Fremdschlüssel |
| `slug:text (uk)` | Name `slug`, Typ `text`, eindeutiger Schlüssel |
| `greet(): void` | Name `greet()`, Typ `void` |
| `+ id:int` | das `+` ist eine UML-Sichtbarkeitsmarkierung (in einer URL `%2B` schreiben) |

## 6. Kodierung

Die Trennzeichen `;` `=` `,` `:` `/` `@` und `-` bleiben, wie sie sind. Alles
andere, das in einer URL Bedeutung hat, muss escaped werden:

| Zeichen | schreibe es als | warum |
|---|---|---|
| Leerzeichen | `%20` | `+` bedeutet in einem Query-String ebenfalls Leerzeichen, also nie ein rohes `+` schreiben |
| `+` | `%2B` | ein literales Plus |
| `&` | `%26` | es trennt Parameter |
| `#` | `%23` | es beginnt das Fragment |
| `<` `>` | `%3C` `%3E` | für `<<include>>` |
| Zeilenumbruch | `%0A` | für mehrzeiligen Text |

## 7. Im Browser ausprobieren

Jede Diagrammart hat eine Explore-Seite: `/draw/explore/arch2?n=…` (und
dasselbe für `seq`, `uc`, `erd`, `class`, `dataflow`, `lifecycle`, `archmap`,
`mindmap`).

Die Seite zeigt das Diagramm und seine **Parameter als bearbeitbare Tabelle** — eine
Zeile pro `n=` / `e=` / `b=`. Ändere einen Wert, und das Diagramm zeichnet sich beim
Tippen neu; füge eine Zeile hinzu, um einen Knoten oder eine Kante hinzuzufügen; lösche eine
Zeile, um eines zu entfernen. Liegt etwas falsch, erscheint die eigene Beschwerde des Servers
wörtlich ("unknown type
"Postgres" (one of ext/fe/be/db/cloud/sec/bus/svc)"), während das Diagramm
die letzte Version behält, die sich gezeichnet hat.

**Copy Markdown** / **Copy HTML** geben dir dann die URL, die du gerade gebaut hast —
das Diagramm als Link, nicht als Bild eines Diagramms.

## 8. Darstellungsoptionen

| Parameter | was er tut |
|---|---|
| `legend=0` | keine Legende unten |
| `paper=1` | legt ein schwaches Quadratgitter unter das Diagramm — ein großes Diagramm bekommt ein "Blatt Papier", auf dem es liegt |
| `dir=lr\|tb` | die Richtung des automatischen Layouts: Schichten nebeneinander (Standard) oder gestapelt |
| `bstyle=tint\|dash\|faint\|glow\|plain` | wie Gruppen (`b=`) gezeichnet werden: getönte Fläche (Standard, kein Rand) / gestrichelter Rahmen / blassere Striche / leuchtende Linie / nur das Label |
| `title=` | der Titel des Diagramms |
| `w=` / `h=` | Mindestbreite / Mindesthöhe |
| `v=N` | die Antwort auf eine Version einfrieren |

**Wohin der Titel kommt.** Jeder Charttyp — die Kernarten und die ECharts-
Überlagerung gleichermaßen — setzt seinen Titel **oben links** und reserviert das Band darunter,
damit die Zeichnung nie darunter beginnt. In der ECharts-Schicht darfst du die Titelposition
überschreiben (`title.left` / `title.top`); tust du das, wird das Band
von der Stelle reserviert, an die du ihn setzt.

## 9. Andere Arten, andere Grammatiken

Drei Diagrammpfade benutzen die Eigenschaftstabelle nicht, weil sie einen
eigenen Standard haben:

| Pfad | Parameter | was er nimmt |
|---|---|---|
| `/draw/mindmap` | `n=` | ein Pfad: `n=Root/Child/Grandchild`, einer pro Zweig |
| `/draw/mermaid` | `m=` | ein Mermaid-Flowchart-Quelltext |
| `/draw/gantt`, `/draw/gantt2` | `m=` | ein Mermaid-Gantt-Quelltext |

## 10. Fallstricke

- **Eine Kante kann nur auf einen Knoten zeigen, der existiert.** Ein Tippfehler in einer Id ist ein 400,
  nie eine stillschweigend weggelassene Linie.
- **Ein `n=` pro Knoten.** Wiederholte Ids sind ein 400.
- **Eine Gruppe listet Ids auf, sie erzeugt sie nicht.**
- **Positionen sind Gitterzellen, keine Pixel**, außer du schreibst die Form `p`.
- **Das Typvokabular gilt pro Art.** `process` ist in einem
  Architekturdiagramm kein Typ; `fe` ist in einem Datenflussdiagramm kein Typ.
- **Ein Label, das breiter ist als die Lücke zwischen zwei Knoten, schiebt die Spalten
  auseinander** — die Engine verbreitert die Spalte, damit das Label Platz hat, statt
  auf einem Knoten zu landen.
