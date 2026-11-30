---
x-title: 'GitHub — Issues, Pull Requests und Releases'
x-desc: 'Showcase von x-cmd/draw: GitHub-Issues, Pull Requests und Releases. Die Bilder, die sich lohnen: ein Anwendungsfalldiagramm, ein Sequenzdiagramm, die Codezusammensetzung eines Diffs, die Dateien, die ein PR berührt hat, die Architektur der Codebasis und die Ordner, auf die es ankommt.'
x-sidebar: GitHub
x-keywords: 'GitHub-Issue, Pull Request, Release Notes, draw-Showcase, Architektur aus Code'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw-Showcase auf GitHub'
      inLanguage: 'de'
      about: 'x-cmd/draw 01-github'
---

# GitHub — Issues, Pull Requests und Releases

Ein Diagramm der Sternzahlen liest niemand. Was eine Leserin auf einem Issue, in einem Pull Request oder zu einem Release will, ist ein Bild der Sache selbst: was sie tut, was sich geändert hat, wie der Code jetzt aussieht.

## Warum ein Link und kein Screenshot

GitHub ist der erste Ort, an den ein Diagrammlink gehört — und der Grund ist nicht, dass er dort gut aussieht. Auf GitHub ist schon alles Text: ein Diff, ein Kommentar, eine Release Note. Eine URL fällt in diese Welt, ohne dass jemand eine Gewohnheit ändert, und sie kauft drei Dinge, die ein Screenshot nicht haben kann.

- **Er lässt sich reviewen.** Änderst du im Pull Request einen Parameter, ändert sich das Bild mit. Ein Screenshot lässt sich nur ersetzen.
- **Er lässt sich diffen.** Zwei Links, die sich in einem Parameter unterscheiden, unterscheiden sich in einem Zeichen, also ist ein Diagramm im Pull Request eine Änderung, die jemand lesen kann.
- **Ein Bot kann ihn lesen.** Ein Agent, der das Issue liest, kann den Link holen und die Zahlen herausnehmen, statt sie von den Pixeln abzulesen — das SVG trägt die Daten in sich, aus denen es gezeichnet wurde, der Link lässt sich also zurück in die Spezifikation lesen, aus der er kam.

Genau deshalb schlägt ein Link einen Screenshot überall dort, wo eine Maschine dieselbe Seite lesen kann wie ein Mensch. Die allgemeine Idee hat einen Namen und einen Spezifikationsentwurf: [datalink.ac](https://datalink.ac) — *Daten im Link*.

## Ein Issue — was soll es tun?

### Anwendungsfalldiagramm

Die Akteure links, die Anwendungsfälle im System, eine Grenze um das System selbst:

```text
https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3
```

[![Anwendungsfalldiagramm](https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)](https://x-cmd.com/draw/explore/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)

### Sequenzdiagramm

Die Zeit läuft von links nach rechts: die Objekte sind die Kästen, die Nachrichten die Pfeile.

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560
```

[![Sequenzdiagramm](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)

## Ein PR — was hat sich geändert?

### Codezusammensetzung

`tokei` über die Dateien, die der Diff berührt, direkt ins Diagramm:

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Codezusammensetzung](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Der Balken teilt sich in `code`, `comments` und `blanks` — der Zuwachs, den eine Review wirklich will, nicht das ganze Repository.

### Die Dateien, die es berührt hat

```text
https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560
```

[![Geänderte Dateien](https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)

## Ein Release — wie die Codebasis jetzt aussieht

### Architektur

Lies den Code, dann setze die Kästen auf ein Raster und benenne die Kanten:

```text
https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles
```

[![Architekturdiagramm](https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)](https://x-cmd.com/draw/explore/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)

### Die Ordner, auf die es ankommt

```text
https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560
```

[![Aufbau des Repositorys](https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)

## Welches Diagramm wofür

| Frage | Diagramm | Verweis |
| --- | --- | --- |
| Was tut dieses Ding, und für wen? | Architekturdiagramm | [archmap](../../5-architecture/01-archmap/en.md) |
| Wer tut was? | Anwendungsfalldiagramm | [archmap](../../5-architecture/01-archmap/en.md) |
| Was passiert, und in welcher Reihenfolge? | Ablaufdiagramm | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Was hat dieser PR hinzugefügt? | Codezusammensetzung | [tokei](../../2-data-charts/10-tokei/en.md) |
| Welche Dateien hat er berührt? | Mindmap | [mindmap](../../5-architecture/02-mindmap/en.md) |
| Wie sieht das Projekt aus? | Architekturdiagramm | [archmap](../../5-architecture/01-archmap/en.md) |
| Wie ist das Projekt aufgeteilt? | Mindmap | [mindmap](../../5-architecture/02-mindmap/en.md) |
