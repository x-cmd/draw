---
x-title: 'Lesbare URLs — dekodiert anzeigen, kodiert senden'
x-desc: 'Eine URL hat zwei Formen: die zum Lesen nutzt die Originalzeichen (Chinesisch als Chinesisch, JSON als JSON), die für Maschinen ist immer prozentkodiert — der Query-String verträgt kein rohes Nicht-ASCII, und eine nackte Klammer in einem Markdown-Link frisst den Link. Fazit: alles, was gesendet wird, ist kodiert; die lesbare Form bleibt im Editor.'
x-sidebar: 'Lesbare URLs'
x-keywords: 'url, kodierung, percent-encoding, prozentkodierung, lesbar, urlencode, query string, utf-8, anzeige, senden'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Lesbare URLs — dekodiert anzeigen, kodiert senden'
      inLanguage: 'de'
      about: 'Warum eine URL wie JSON mit chinesischen Zeichen aussehen kann und auf der Leitung trotzdem prozentkodiert sein muss'
---

# Lesbare URLs — dekodiert anzeigen, kodiert senden

---

## 1. Eine URL, zwei Leser

Eine URL wird von einem Menschen **gelesen** und von einer Maschine **gesendet**. Beide wollen etwas anderes.

| | braucht | warum |
|---|---|---|
| **Lesen** (Anzeige) | die Originalzeichen — Chinesisch als Chinesisch, `{"title.text":"…"}` als JSON | ein Mensch muss erkennen können, was der Link zeigt |
| **Senden** (über die Leitung) | prozentkodiert | der Query-String verträgt kein rohes Nicht-ASCII, und `&`, `=`, `#` würden als Trennzeichen gelesen |

Die gute Nachricht: **der Browser erledigt beides längst** ✓
In der Adressleiste zeigt er dir die dekodierte Form, über das Netz schickt er die kodierte.
Du musstest nie darüber nachdenken — und ein Link, den du veröffentlichst, sollte das genauso wenig verlangen.

## 2. Was kaputtgeht, wenn du die Kodierung weglässt

Zwei harte Grenzen, beide direkt an diesem Dienst gemessen:

```
?d={"title.text":"季度营收"}          →  400   (rohes Chinesisch im Query: am Edge abgewiesen)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (rohes Chinesisch)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

Der 400-Fehler kommt direkt vom Edge, mit **leerem Body** — die Anfrage erreicht den
Renderer gar nicht erst. „UTF-8 einfach unverändert lassen“ ist also keine Stilfrage: ab einem
bestimmten Punkt lässt sich der Link schlicht nicht öffnen.

Rohe `{`, `}`, `[`, `]`, `"` im Pfad sind harmlos, aber dieselben Zeichen in einem
**Query** hält ein Proxy für Struktur — und manche Clients (darunter `curl`)
weigern sich von vornherein, eine URL mit einem rohen `[` zu senden.

### Wer kodiert

Darauf läuft am Ende alles hinaus: **weiß das Programm, das den Link abruft,
dass es vorher kodieren muss?**

| Aufrufer | kodiert selbst? |
|---|---|
| **der Browser** | **ja, immer** — die Adressleiste zeigt die dekodierte Form, die Anfrage trägt die kodierte |
| `curl` | nein, standardmäßig nicht (rohe Bytes ⇒ der 400 oben); `-G --data-urlencode` ⇒ 200 |
| ein Bild-Proxy (GitHub Camo) | ruft das Bild **serverseitig** ab, die Bild-URL muss also bereits kodiert ankommen |
| ein Skript in beliebiger Sprache | muss es explizit anfordern (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Ein lesbarer Link wird nicht etwa „hässlich gerendert“** — er lässt sich **gar nicht senden**.
Der Browser kodiert ihn für dich ✓, aber nur, wenn **du selbst** ihn öffnest ✓
Sobald du **den Link weitergibst** (in einem Issue, einem README, einem Chatfenster)
⇒ landet die Kodierarbeit beim Gegenüber ✗
⇒ ein veröffentlichter Link muss **seine Kodierung selbst mitbringen** ✓

## 3. Die Regel, an die wir uns halten

> **Alles, was gesendet wird, ist prozentkodiert; die lesbare Form bleibt im Editor.**

Das ist die Festlegung aus [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Drei Gründe, alle nachgemessen:

1. **Das Edge weist rohes Nicht-ASCII ab** — ein Query mit rohen chinesischen Zeichen liefert
   400 mit leerem Body ⇒ die Anfrage kommt nie beim Renderer an ✗
   ⇒ „UTF-8 unverändert lassen“ ist keine Stilfrage: der Link geht schlicht
   nicht auf ✗
2. **Nicht jeder Client kodiert für dich** — der Browser tut es immer ✓; `curl` tut es
   standardmäßig **nicht** ✗; Proxys, SDKs und Chatfenster scheitern jeweils auf
   ihre eigene Art ⇒ „geht meistens auf“ und „geht immer auf“ sind zweierlei ✓
3. **Markdown frisst den Link** — ein rohes `<`, `(` oder `)` im Linkziel
   schneidet den Link ab oder zerstört ihn komplett ⇒ GitHub gibt die rohe URL dann als
   bloßen Text aus ⇒ **Zeichensalat auf dem Bildschirm**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Konkret heißt das in draw:

- **Jede URL, die wir erzeugen, ist prozentkodiert.** Jeder Client kommt damit klar —
  Browser, `curl`, Proxy oder Bildabruf. Die Bild-URLs in einem README müssen
  kodiert sein, weil der Bild-Proxy sie **serverseitig** abruft.
- **Teilen-Menü, Markdown-Snippets, Issue-Links, READMEs ⇒ immer die
  kodierte Form.** Ausnahmslos.
- **Die lesbare Form ist nur noch die Anzeige im Editor** ✓ — dort liest ein
  Mensch sie und ändert sie ✓
  Du willst sie trotzdem kopieren? Die letzte Zeile im Teilen-Menü, beschriftet mit „Readable link“ ✓
  ⇒ niemand fügt sie aus Versehen irgendwo ein ✓
- **„Ein Mensch will es verstehen, will es ändern“ ⇒ ab in den Editor**
  (`/draw/explore/echarts`) ✓
  Änderst du dort eine Zahl ⇒ ziehen die Parameter in der Adressleiste mit ✓
  ⇒ du bearbeitest **Parameter**, keinen mehrere Kilobyte langen String ✓

Beide Formen beschreiben dieselbe URL. `readableUrl()` in der Bibliothek ist die gesamte
Implementierung der *Anzeigeform*:

```ts
export function readableUrl(u: string): string {
  // Eine Folge von %XX kann ein einzelnes UTF-8-Zeichen sein ⇒ am Stück dekodieren
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // Dieses & ist ein Literal im Parameter; Dekodieren würde den Query zerschneiden
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Sie dient **ausschließlich der Anzeige** ✗ — wer sie verschickt, tappt genau in die Falle aus Punkt 3
oben ✓

Und die Kodierseite kodiert nur das Nötige — Kommas, Doppelpunkte und Anführungszeichen sind
in einem Query-String erlaubt und bleiben stehen; sonst würde ein 11 KB großes JSON
allein 9 KB für `%2C` und `%22` verbrauchen:

```
gesendet: ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
Anzeige:  ?d={"title.text":"季度营收"}
```

## 4. Einen lesbaren Link auf der Kommandozeile nutzen

Angenommen, du hast eine der Formen kopiert. Es gibt zwei Wege, sie abzurufen:

**Fertig kodierte URL (die wir erzeugen) — direkt verwenden:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**Die lesbare Form (Chinesisch im Klartext) — das Werkzeug kodieren lassen:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` kennt kein `--data-urlencode` — übergib ihm also gleich die kodierte URL oder kodiere den
Wert vorab:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Eine Stolperfalle, die man kennen sollte: **`encodeURIComponent` lässt `(` und `)` unangetastet**, und eine
> nackte `)` mitten in einem Markdown-Link beendet den Link vorzeitig. Deshalb kodiert der Payload auch Klammern
> (`%28` / `%29`) — sonst ist `[text](…MB/s (faster…)` überhaupt kein gültiger Link mehr.

## 5. Warum das wichtig ist

Ein Link ist ein **Satz über ein Bild**. Besteht dieser Satz aus einer Wand von
`%E5%AD%A3%E5%BA%A6`, liest ihn niemand, bearbeitet ihn niemand, und ein Agent mit dem Auftrag
„korrigiere den Titel“ muss ihn zuerst mühsam dekodieren.

⇒ Deshalb nehmen wir „ein Mensch will es verstehen und ändern“ **von der
URL herunter** und übergeben diese Aufgabe dem Editor ✓
Der Link selbst muss nur noch **überall aufgehen** ✓ — genau darin ist er stark ✓

Und sobald ein Link **veröffentlicht** wird (in einem Issue, README, Chatfenster oder Proxy)
⇒ ist er nicht mehr zum Lesen für Menschen da ✗, sondern etwas, das eine Maschine öffnen muss ⇒
also gelten die Regeln der Maschine ⇒ **immer kodiert** ✓

Die lesbare Form ist nicht verschwunden ✓ — sie ist nur in den Editor umgezogen ✓
Genau dorthin gehört der Mensch: eine Zahl ändern, einen Titel korrigieren, einen
Satz übersetzen — alles direkt dort ✓

Siehe auch: [Diagrammvorlagen und Parameterersetzung](09-chart-templates/en.md).
