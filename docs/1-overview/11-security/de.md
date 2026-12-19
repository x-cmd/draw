---
x-title: 'Wo die Abwehr sitzt — Daten, URLs und ausgehende Anfragen'
x-desc: 'draw packt das gesamte Diagramm in die URL, also ist die URL selbst der Inhalt. Bei der Absicherung geht es daher nicht um allgemeines „Angriffe blockieren“, sondern um drei Stellen: wo Zeichenketten in HTML eingesetzt werden, wo eine URL in die Navigation gelangt und wo wir im Auftrag des Nutzers etwas abrufen. Diese Seite führt auf, was bereits umgesetzt ist, und macht daraus eine Checkliste für jeden neuen Ausgang.'
x-sidebar: 'Wo die Abwehr sitzt'
x-keywords: 'sicherheit, abwehr, xss, ssrf, escaping, kodierung, csp, referrer, datenschutz, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Wo die Abwehr sitzt — Daten, URLs und ausgehende Anfragen'
      inLanguage: 'de'
      about: 'Wo x-cmd/draw seinen Sicherheitsaufwand konzentriert: Einsetzen in HTML, URLs in der Navigation und ausgehende Anfragen im Auftrag des Nutzers'
---

# Wo die Abwehr sitzt — Daten, URLs und ausgehende Anfragen

---

## 0. Der eine Satz, den man sich merken muss: **die URL ist die Daten**

Ein draw-Link trägt das **gesamte Diagramm** (`?d=<the full chart JSON>` / `?tpl=<template>&d=<your change>`)
⇒ **der Link ist der Inhalt** ⇒ und das hat Folgen:

| Folge | Was wir tun |
|---|---|
| Wer den Link verschickt, verschickt den Inhalt | Alles, was nach außen geht, wird **prozentkodiert** (hub#239) — die lesbare Form bleibt im Editor, für Menschen |
| Ein Drittanbieter-Skript auf der Seite kann das gesamte Diagramm mitlesen | **Keine Drittanbieter-Skripte auf Seiten, deren URL Daten trägt** (Werbung zählt dazu ⇒ keine Werbung auf den Editor-Seiten) |
| Ein Link in einem Log oder einer Statistikzeile ist Inhalt im System eines anderen | Telemetrie und Fehlerlogs erfassen **nur Pfad und Kategorie, niemals den Query-Teil** |

Alles Weitere folgt aus dieser einen Tatsache.

## 1. Wo Zeichenketten in HTML eingesetzt werden

Die Seiten werden per Zeichenkettenverkettung zusammengebaut (`views/*.html` hält die Platzhalter bereit, die TypeScript-Seite füllt sie)
⇒ **ein nicht maskierter Platzhalter ist eine Injection**.

**Die Regel: Alles, was vom Nutzer kommt, durchläuft `esc()`, bevor es ins HTML gelangt.**

- Eine einzige Escape-Funktion, die sowohl im Text- als auch im Attributkontext sicher ist: `&` `<` `>` `"` `'`
- Attribute stehen immer in doppelten Anführungszeichen und lassen sich daher nicht schließen
- „Vom Nutzer stammend“ umfasst: Titel, Untertitel, Reihennamen, Kategorienamen, Werte, Terminalbefehle, Anmerkungstexte, Legendennamen — **alles, was über eine URL hereinkommen kann**

**Die Lücken, in die wir bereits getreten sind** (alle festgehalten in [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- Die Terminalseite hat den rohen Query-String in `value="…"` eingesetzt ⇒ ein einziges `"` schloss das Attribut und hängte einen Event-Handler an
- Die Anmerkungsseite hat ein JSON-Objekt direkt in ein `<div>` gesetzt ⇒ JSON maskiert weder `<` noch `/` ⇒ `</div><script>` schloss das `div`
- Im Diagramm-Editor wanderten **Reihennamen / Kategorienamen / Werte** unmaskiert in `innerHTML`
- Auf der Gantt-Karte wurden `start` / `end` vergessen, während jedes andere Feld in derselben Funktion maskiert war

⇒ **Die Lehre daraus**: Wenn Escaping an der Aufrufstelle passiert, wird genau der nächste neue Platzhalter vergessen
⇒ deshalb gilt: **Einen Platzhalter hinzuzufügen ist ein Security-Review** (die Checkliste steht in Abschnitt 8).

## 2. Wo eine URL in die Navigation gelangt

Eine vom Nutzer übergebene Adresse landet in `href` / `src` / `location` / `window.open`
⇒ **die Regel: Nur `http:` und `https:` sind erlaubt.**

- `javascript:` / `data:` / `vbscript:` werden abgewiesen
  (`new URL('javascript:alert(1)')` *akzeptiert* sie ⇒ nicht zu prüfen heißt nicht zu schützen)
- Einmal auf dem Server geprüft und noch einmal im Browser, bevor die Adresse in ein `href` gelangt ⇒ Verteidigung in der Tiefe

**Und der tiefere Punkt**: Jedes Drittanbieter-Skript auf der Seite kann `location.href` lesen — also die gesamte URL
⇒ **keine Drittanbieter-Skripte auf Seiten, deren URL Daten trägt** (weit wirksamer als jede Referrer-Policy).

## 3. Wo wir im Auftrag des Nutzers abrufen

Einige Endpunkte laden für den Nutzer eine Datei nach (`?src=<a link to a file>`) ⇒ das ist **eine Anfrage, die wir in seinem Namen stellen**
⇒ **die Regel: Protokoll-Allowlist + Adressbereichsprüfung + erneute Prüfung bei jedem Hop + Zeitlimit + Größenlimit.**

| Schranke | Umsetzung |
|---|---|
| Protokoll | Nur `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` kommen gar nicht erst so weit |
| Adresse | Geprüft **nach Adressbereich**, nicht per String-Präfix ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10` sowie IPv4-abgebildetes IPv6 |
| Weiterleitungen | **Nicht automatisch verfolgt** ⇒ wir folgen ihnen selbst ⇒ **jeder Hop wird neu geprüft** ⇒ eine öffentliche URL mit 302 auf `169.254.169.254` wird trotzdem abgewiesen |
| Zeit | Ein Timeout ⇒ ein langsamer Upstream kann die Seite nicht blockieren |
| Größe | Der abgerufene Body ist gedeckelt ⇒ 1MB |

Diese Implementierung liegt in der **Bibliothek**, sodass der Worker der Website und die eigene HTTP-Schicht der Bibliothek **dieselbe** Implementierung nutzen.

## 4. Schranken für Größe und Form

Das Rendern ist die teure Arbeit ⇒ dafür gibt es feste Schranken:

| Schranke | Beispiel |
|---|---|
| Parameterlänge | `?d=` 16000 Zeichen · `?m=` (mermaid) 6000 · QR 1000 · abgerufene Spezifikation 1MB · Request-Body 64KB |
| Größe der Zeichenfläche | Begrenzt auf 200–1600 × 140–1200 ⇒ lässt sich nicht als Verstärker missbrauchen |
| Zeit | Ausgehende Anfragen laufen in ein Timeout |

## 5. Caching

Ein Cache-Fehler bedeutet, **das Diagramm einer Person einer anderen zu zeigen**, daher:

- **Der Cache-Schlüssel enthält den gesamten Query-String** ⇒ zwei verschiedene `?d=` vermischen sich nie
- **Inhaltsadressierung plus Integritätsprüfung** ⇒ ein manipuliertes Archiv passt nicht mehr zu seinem Fingerabdruck ⇒ abgewiesen
- **Negatives Caching ist explizit abgeschaltet** ⇒ ein ungültiger Hash lässt sich nicht „vorwärmen“, ein kurzer Rate-Limit-Ausschlag friert nicht fest
- **Authentifizierte Antworten landen niemals in einem öffentlichen Cache** ⇒ `no-store` + `Vary: Authorization`

## 6. Authentifizierung und Datenschutz

| | Was wir tun |
|---|---|
| Authentifizierung | **Vollständig an hub delegiert** ⇒ kein lokaler Passwortvergleich, kein hartkodiertes Geheimnis |
| Cookies | **Keine** ⇒ keine Session-Fixation, kein CSRF-Token nötig |
| Telemetrie | Nur die **Kategorie** (Seite/Render/PNG/Diagrammart) und der Statuscode ⇒ kein Query, keine IP, kein User-Agent, kein Cookie |
| Fehlerlogs | Der Stacktrace geht ins Serverlog; der Client erhält nur `internal error (ref <rid>)` ⇒ kein Stacktrace, keine internen Pfade ⇒ und **der Query-Teil wird nicht geloggt** |
| Drittanbieter | Keine Drittanbieter-Skripte auf datentragenden Seiten; der `Referer` des Werbeskripts steht auf `no-referrer` ⇒ nicht einmal der Pfad wird mitgeschickt |

## 7. Antwort-Header (was eine CSP zuerst bräuchte)

**Die Website setzt heute noch keine CSP / `nosniff` / `X-Frame-Options`** — nicht weil es vergessen wurde, sondern weil eine CSP **noch nicht möglich ist**:

1. Der Diagramm-Editor enthält **5 `new Function`-Aufrufe** (sie führen die vom Server ausgelieferten **eigenen statischen Funktionsquellen der Bibliothek** aus — keine Nutzerdaten).
   ⇒ **Sobald ein URL-Parameter diese Dateninsel erreichen kann, entsteht clientseitige RCE** ⇒ zuerst auf direkte Imports umstellen.
2. **Zwei Inline-`<script>`-Blöcke** (ein festes IIFE und der Quelltext einer einkompilierten Funktion) ⇒ in eine Datei auslagern oder Nonce/Hash verwenden.
3. Drittanbieter-Skripte (Scalar vom CDN, das Statistikskript) benötigen **SRI**.

⇒ Die gute Nachricht: Es gibt nirgendwo **Event-Handler in HTML-Attributen** ⇒ `script-src` braucht dafür kein `unsafe-inline`.

⇒ Reihenfolge: ① `new Function`-Aufrufe entfernen ② Inline-Skripte auslagern ③ dann die CSP ④ danach `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Sechs Fragen vor jedem neuen Ausgang

Dieser Abschnitt ist zum Nachschlagen im Alltag gedacht.

1. **Kommt dieser Wert vom Nutzer?** ⇒ maskiert, bevor er ins HTML gelangt? Schema geprüft, bevor er in `href`/`src` landet?
2. **Trägt die URL dieser Seite Daten?** ⇒ falls ja: **keine Drittanbieter-Skripte** (Werbung eingeschlossen).
3. **Kommt diese Adresse vom Nutzer?** ⇒ rufen wir sie für ihn ab? ⇒ Protokoll / Adressbereich / jeder Hop geprüft?
4. **Hat dieser Wert eine Obergrenze?** ⇒ Länge, Anzahl, Tiefe, Timeout.
5. **Wird diese Antwort gecacht?** ⇒ bildet der Cache-Schlüssel den Unterschied ab? ⇒ wenn sie Daten trägt, darf sie nicht in einen öffentlichen Cache gelangen.
6. **Landet der Wert in einem Log oder in der Analyse?** ⇒ wenn ein Query enthalten ist, schreibst du Nutzerinhalte in ein fremdes System ⇒ lass es.

⇒ Im Zweifel die Checkliste in [hub#244](https://github.com/x-cmd-hub/draw/issues/244) aufschlagen
⇒ Eine Lücke gefunden? Als Issue erfassen (mit **Reproduktion** und **Messung**) ⇒ in der **gemeinsamen Schicht** beheben
(einmal in der Bibliothek gelöst, profitieren Website und CLI gleichermaßen).

---

Siehe auch: [Lesbare URLs](10-readable-urls/en.md) · [Diagrammvorlagen und Parameterersetzung](09-chart-templates/en.md) · [Selbst bereitstellen](05-self-hosting/en.md)
