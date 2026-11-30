---
x-title: "Klassendiagramm — die Typen und wie sie zusammenhängen"
x-desc: "Klassendiagramm von x-cmd/draw (`/draw/class`). Klassen, Schnittstellen und Aufzählungen; die Mitglieder stehen im Knoten, eines je Zeile. Dasselbe URL-Modell wie beim Architekturdiagramm."
x-sidebar: "Klassendiagramm"
x-keywords: "Klassendiagramm, class diagram, 类图, draw, svg, uml, Typen"
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: "draw Klassendiagramm"
      inLanguage: "de"
      about: "x-cmd/draw 06-class"
---

# Klassendiagramm — die Typen und wie sie zusammenhängen

Die öffentlichen Typen einer Bibliothek, so gezeichnet, wie man sie in ein
Entwurfsdokument setzen würde: die Mitglieder in jedem Kasten, die Beziehungen
auf den Pfeilen.

```text
https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result
```

[![Klassendiagramm](https://x-cmd.com/draw/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)](https://x-cmd.com/draw/explore/class?n=draw;class;draw;spec:%20object%250Areturns:%20DrawResult;r0c0&n=arch;class;renderArch;url:%20URL%250Areturns:%20DrawResult;r1c0&n=result;class;DrawResult;svg:%20string%250Aversion:%20number%250AcacheControl:%20string;r1c1&e=draw;result&e=arch;result)

Das sind die eigenen Einstiege von draw: `draw()`, die Teile, die jedes
Diagramm zeichnen, und das `DrawResult`, das sie alle zurückgeben.

## 1. Parameter

| Parameter | Bedeutung | Vorgabe |
|---|---|---|
| `n=` | eine Klasse: `id;type;label;members;pos` | — |
| `e=` | eine Beziehung: `from;to[;label]` | — |
| `b=` | eine Gruppe: `label;id id …` | — |
| `title=` | Titel des Diagramms | — |
| `w=` / `h=` | Größe der Zeichenfläche | natürliche Größe |

## 2. Die Mitglieder schreiben

Die Mitgliederliste ist das vierte Feld des Knotens, **eines je Zeile, getrennt durch `%0A`**:

```
n=draw;class;draw;spec: object%0Areturns: DrawResult;r0c0
```

Zwei Zeilen: `spec: object` und `returns: DrawResult`. Eine Methode liest sich so,
wie man sie im Code schreiben würde — `greet(): void`.

Jede Zeile wird als **Mitgliederzeile** gezeichnet: der Name links, der Typ
rechts (dicktengleich, damit die Typen in der Spalte untereinander stehen).
Getrennt wird am ersten Doppelpunkt *außerhalb* der Klammern, sodass eine
Methode ihre Parameter behält: `charge(amount: Money): Result` ist das
Mitglied `charge(amount: Money)` vom Typ `Result`.

**Sichtbarkeit** — Eine Zeile beginnt mit `+`, `-` oder `#`, und draw setzt dieses Zeichen davor.
Ein wörtliches `+` muss als `%2B` geschrieben werden (in einer Abfrage steht
ein nacktes `+` für ein Leerzeichen).

**Beziehungen** — Die Beschriftung der Kante bestimmt die Notation: `extends` zeichnet eine
durchgezogene Linie mit einem hohlen Dreieck (Vererbung), `implements` eine
gestrichelte Linie mit einem hohlen Dreieck. Jede andere Beschriftung ist eine
gewöhnliche Assoziation.

## 3. Das Vokabular

| Typ | das ist |
|---|---|
| `class` | eine Klasse |
| `iface` | eine Schnittstelle |
| `enum` | eine Aufzählung |

## 4. Stolperstellen

- **Die Mitgliederliste ist das vierte Feld** — `id;type;name;members;pos`.
- **`%0A` ist ein Zeilenumbruch** — ein gewöhnliches Leerzeichen setzt die ganze Liste in eine Zeile.
- **Beziehungen sind Kanten, und die Beschriftung gibt man selbst** — `e=user;repo;implements`.
  draw kennt die Schlüsselwörter der jeweiligen Sprache nicht.
