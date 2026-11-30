---
x-title: 'Architekturdiagramm — Zellen von Hand, Linien von der Maschine'
x-desc: 'Architekturdiagramm von x-cmd/draw (`/draw/archmap`). Knoten auf einem Gitter, Kanten von der Maschine geführt, Gruppen als Grenzen. Parameter: `n=` Knoten (`id;type;label[;sub][;pos]`), `e=` Kante (`from;to[;label][;variant]`), `b=` Grenze (`label;id id`), `t=` Stil (base/mono/soft), `grid=`, `title=`, `w=/h=`.'
x-sidebar: 'Architekturdiagramm'
x-keywords: 'Architekturdiagramm, architecture diagram, draw, svg, Topologie, Systementwurf, kubernetes'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw Architekturdiagramm'
      inLanguage: 'de'
      about: 'x-cmd/draw 01-archmap'
---

# Architekturdiagramm — Zellen von Hand, Linien von der Maschine

Die Kästen bekommen einen Namen, und es steht fest, welcher auf welchen zeigt.
Die Maschine misst die Kästen, packt sie auf das vorgegebene Gitter, führt die
Linien um sie herum und zeichnet die Grenzgruppen. Nichts wird von Hand
platziert.

## Beispiele (was zu sehen ist, liefert die URL; ein Klick öffnet die interaktive Seite)

### Eine Webanwendung in drei Schichten

```text
https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app](https://x-cmd.com/draw/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

Der Kasten `Data Layer` ist eine **Grenze**: die beiden darin genannten Knoten
werden gemeinsam eingerahmt, sodass zu sehen ist, welche Schicht wem gehört.

### Dasselbe Diagramm in den beiden anderen Stilen

```text
https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · mono](https://x-cmd.com/draw/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=mono&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

`mono` lässt die Füllungen weg und behält die Strichzeichnung — die Fassung,
die eine Fotokopie übersteht. `soft` (unten) ist die pastellfarbene Fassung:

```text
https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache
```

[![Three-tier web app · soft](https://x-cmd.com/draw/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)](https://x-cmd.com/draw/explore/archmap?t=soft&n=web;fe;Browser;r0c0&n=cdn;cloud;CDN;r0c1&n=gw;be;API%20Gateway;auth;r0c2&n=auth;be;Auth%20Service;r1c1&n=render;be;Chart%20Render;r1c2&n=pg;db;Postgres;r2c1&n=cache;db;Redis;r2c2&e=web;cdn&e=cdn;gw&e=gw;auth&e=gw;render&e=auth;pg&e=render;pg&e=render;cache&b=Data%20Layer;pg%20cache)

### Eine Kubernetes-Topologie mit einer Namensraum-Grenze

```text
https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560
```

[![Kubernetes topology](https://x-cmd.com/draw/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)](https://x-cmd.com/draw/explore/archmap?n=ing;cloud;Ingress;r0c0&n=svc;cloud;Service;r0c1&n=p1;be;Pod%20api-a;r1c0&n=p2;be;Pod%20api-b;r1c1&n=db;db;StatefulSet;r2c0&n=tw;fe;Web%20UI;r0c2&e=tw;svc&e=ing;svc&e=svc;p1&e=svc;p2&e=p1;db&e=p2;db&b=Namespace;p1%20p2&title=Kubernetes%20topology&w=560)

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `n=` | ein Knoten: `id;type;label[;sublabel][;position]` — je Knoten einmal | — |
| `e=` | eine Kante: `from;to[;label][;variant]` | — |
| `b=` | eine Grenze: `label;id id …` | — |
| `t=` | Stil: `base`, `mono` (Strichzeichnung) oder `soft` (pastell) | `base` |
| `grid=` | erzwingt 1–12 Spalten | automatisch |
| `title=` | Titel des Diagramms | — |
| `w=` / `h=` | Mindestbreite / Mindesthöhe | natürliche Größe |
| `v=` | die Antwort auf eine Version festnageln | die neueste |

## 2. Eine neuere Ansicht: `/draw/arch2`

Dasselbe URL-Modell (`n=` / `e=` / `b=`), anderes Gesicht — die Knotentypen
bekommen Farben, jeder Knoten trägt ein Typabzeichen, und das Diagramm endet
mit einer Legende:

```text
https://x-cmd.com/draw/arch2?n=api;be;API%20Gateway;auth;r1c0w2
```

`/draw/archmap` bleibt unverändert an seinem Platz; `/draw/arch2` ist die
Fassung, die man nimmt, wenn das Diagramm vor Leute soll. In v2 sind die
Grenzrahmen farbig — eine Farbe steht im optionalen dritten Feld
(`b=AWS Region;cdn lb api;9`), oder draw wählt eine Farbe, die die Knotentypen
nicht benutzen. Kanten, die um einen Kasten herum müssen, bleiben in dem
Rahmen, zu dem sie gehören.

## 3. Die Knotenzeile

```
n=id;type;label[;sublabel][;position]
```

- **id** — der Name in `e=` und `b=`. Buchstaben, Ziffern, Punkt, Bindestrich, Unterstrich; er darf nicht mit einer Ziffer oder einem Satzzeichen beginnen.
- **type** — was der Kasten ist; das entscheidet über Farbe und Symbol:

| Typ | das ist |
|---|---|
| `fe` | Oberfläche — Browser, App, Bedienfläche |
| `be` | Server — Dienst, Prozess, API |
| `db` | Datenbank — Postgres, Redis, ein Speicher |
| `cloud` | Cloud oder verwalteter Dienst |
| `ext` | fremdes System — ein Dritter |
| `sec` | Sicherheit — Anmeldung, Gateway, WAF |
| `bus` | Bus — Warteschlange, Thema, Datenstrom |
| `svc` | allgemeiner Dienst |

- **label** — der Text im Kasten.
- **sublabel** — die kleinere zweite Zeile, optional.
- **position** — wohin der Kasten kommt, optional. Eine Gitterzelle `r0c1` (Zeile 0, Spalte 1) oder `r0c1w2`, um zwei Spalten zu überspannen; oder Pixel `p40,80` oder `p40,80,120x48` für einen genauen Kasten.

Ohne Position packt die Maschine die Kästen selbst, in der angegebenen
Reihenfolge (`/draw/arch2` macht es besser: es legt den Graphen in Schichten
aus — nach Abhängigkeit geordnet, wenige Kreuzungen — siehe
[Diagramm-URLs](../../1-overview/06-diagram-urls/en.md)).

## 4. Die Kantenzeile

```
e=from;to[;label][;variant]
```

- **from** / **to** — Knoten-Ids. Beide müssen existieren.
- **label** — Text auf der Linie.
- **variant** — `main` für die Linie des Hauptflusses, `dash` für eine Nebenlinie.

## 5. Die Grenzzeile

```
b=label;id id …
```

Alles, was nach dem Semikolon genannt ist, wird unter dem Namen gemeinsam
eingerahmt. Eine Grenze ohne Mitglieder ist ein 400.

## 6. Stolpersteine

- **Eine Kante darf nur auf einen Knoten zeigen, den es gibt** — ein Tippfehler in einer Id ist ein 400, keine still verschwundene Linie.
- **Ein `n=` je Knoten.** Wiederholte Ids sind ein 400; jeder Kasten braucht eine eigene Id.
- **Eine Grenze zählt Mitglieder per Id auf**, durch Leerzeichen getrennt — sie legt die Knoten nicht an.
- **Positionen sind Gitterzellen, keine Pixel**, außer in der Form `p`. Ein Knoten ohne Position wird von der Maschine gepackt.
- **`grid=` setzt die Spaltenzahl** (1–12) für die gepackten Knoten; Knoten mit einer festen Zelle bleiben an ihrem Platz.
