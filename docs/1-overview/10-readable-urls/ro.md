---
x-title: 'URL-uri lizibile — afișați-le decodate, trimiteți-le codificate'
x-desc: 'Un URL are două forme: cea pe care o citește omul folosește caracterele originale (chineza ca chineză, JSON ca JSON), cea pe care o primește mașina este întotdeauna codificată procentual — query string-ul nu poate purta non-ASCII brut, iar o paranteză pătrată brută într-un link markdown mănâncă linkul. Concluzia: tot ce se trimite este codificat, forma lizibilă rămâne în editor.'
x-sidebar: 'URL-uri lizibile'
x-keywords: 'url, codificare, percent-encoding, codificare procentuală, lizibil, urlencode, query string, utf-8, afișare, trimitere'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'URL-uri lizibile — afișați-le decodate, trimiteți-le codificate'
      inLanguage: 'ro'
      about: 'De ce un URL poate arăta ca un JSON cu chineză și totuși trebuie codificat procentual pe rețea'
---

# URL-uri lizibile — afișați-le decodate, trimiteți-le codificate

---

## 1. Un URL, doi cititori

Un URL este **citit** de un om și **trimis** de o mașină. Cei doi vor lucruri diferite.

| | vrea | de ce |
|---|---|---|
| **citire** (afișare) | caracterele originale — chineza ca chineză, `{"title.text":"…"}` ca JSON | omul trebuie să poată vedea ce arată linkul |
| **trimitere** (pe rețea) | codificare procentuală | query string-ul nu poate purta non-ASCII brut, iar `&`, `=`, `#` ar fi citite ca delimitatori |

Vestea bună: **browserul le face deja pe amândouă** ✓
Vă arată forma decodată în bara de adrese și trimite forma codificată.
Nu a trebuit niciodată să vă gândiți la asta — și nici un link pe care îl publicați nu ar trebui să o ceară.

## 2. Ce se strică dacă săriți peste codificare

Două limite stricte, ambele măsurate pe acest serviciu:

```
?d={"title.text":"季度营收"}          →  400   (chineză brută în query: edge-ul o respinge)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (chineză brută)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

Eroarea 400 vine de la edge, cu **corp gol** — cererea nu ajunge niciodată la
motorul de randare. Așadar „păstrați UTF-8 așa cum este” nu e o chestiune de stil: dincolo de un
anumit punct, linkul pur și simplu nu se deschide.

`{`, `}`, `[`, `]`, `"` brute într-un path nu sunt o problemă, dar aceleași caractere într-un
**query** sunt văzute de un proxy drept structură — iar unii clienți (curl printre
ei) refuză să trimită un URL care conține un `[` brut.

### Cine codifică

Aceasta este, de fapt, toată întrebarea: **știe programul care preia linkul
că trebuie să codifice?**

| client | codifică singur? |
|---|---|
| **browserul** | **da, întotdeauna** — bara de adrese arată forma decodată, cererea poartă forma codificată |
| `curl` | nu, nu implicit (octeți bruți ⇒ 400-ul de mai sus); `-G --data-urlencode` ⇒ 200 |
| un proxy de imagini (GitHub camo) | preia **pe partea de server**, deci URL-ul imaginii trebuie să ajungă deja codificat |
| un script în orice limbaj | trebuie să i se ceară (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Un link lizibil nu este „urât de randat”** — este **imposibil de trimis**.
Browserul îl codifică pentru dumneavoastră ✓, dar asta doar când **îl deschideți chiar dumneavoastră** ✓
În clipa în care **dați linkul altcuiva** (într-un issue, un README, o fereastră de chat)
⇒ munca de codificare trece la acea persoană ✗
⇒ un link publicat trebuie să **își poarte propria codificare** ✓

## 3. Regula pe care o urmăm

> **Tot ce se trimite este codificat procentual; forma lizibilă rămâne în editor.**

Aceasta este hotărârea din [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Trei motive, toate măsurate:

1. **Edge-ul refuză non-ASCII brut** — un query cu chineză brută întoarce
   400 cu corp gol ⇒ cererea nu ajunge niciodată la motorul de randare ✗
   ⇒ „păstrați UTF-8 așa cum este” nu e o chestiune de stil: linkul pur și simplu
   nu se deschide ✗
2. **Nu orice client codifică pentru dumneavoastră** — browserul întotdeauna ✓; curl
   **nu** o face implicit ✗; proxy-urile, SDK-urile și ferestrele de chat eșuează fiecare
   în felul lor ⇒ „de obicei se deschide” și „se deschide întotdeauna” sunt lucruri diferite ✓
3. **Markdown-ul mănâncă linkul** — un `<`, `(` sau `)` brut în țintă
   taie linkul sau îl strică de tot ⇒ GitHub afișează atunci URL-ul brut ca
   text literal ⇒ **gunoi pe ecran**
   ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Concret, în draw:

- **Fiecare URL pe care îl generăm este codificat procentual.** Orice client îl poate folosi — un
  browser, curl, un proxy, un descărcător de imagini. URL-urile imaginilor dintr-un README trebuie să fie
  codificate, deoarece proxy-ul de imagini le preia **pe partea de server**.
- **Meniul de partajare, fragmentele markdown, linkurile de issue, README-urile ⇒ forma
  codificată.** Întotdeauna.
- **Forma lizibilă este retrogradată la ceea ce arată editorul** ✓ — acolo o
  citește și o modifică omul ✓
  Vreți o copie a ei? Ultimul rând din meniul de partajare, etichetat „Readable link” ✓
  ⇒ nimeni nu o lipește din greșeală ✓
- **„Omul vrea să înțeleagă, vrea să modifice” ⇒ editorul**
  (`/draw/explore/echarts`) ✓
  Schimbați acolo un număr ⇒ parametrii din bara de adrese îl urmează ✓
  ⇒ editați **parametri**, nu un șir de câțiva KB ✓

Cele două forme sunt același URL. Funcția `readableUrl()` din bibliotecă este întreaga
implementare a formei de *afișare*:

```ts
export function readableUrl(u: string): string {
  // o înșiruire de %XX poate fi un singur caracter UTF-8 ⇒ se decodează întreaga înșiruire deodată
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // acel & este literal în parametru; decodat, ar tăia query-ul
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Este **doar pentru afișare** ✗ — trimiterea ei este exact capcana de la punctul 3
de mai sus ✓

Iar partea de codificare păstrează doar ce trebuie — virgulele, două puncte și ghilimelele sunt
permise într-un query string, deci rămân așa cum sunt; altfel un JSON de 11 KB
ar consuma 9 KB pe `%2C` și `%22`:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Folosirea unui link lizibil din linia de comandă

Forma lizibilă este cea pe care o copiați. Există două moduri de a o prelua:

**URL deja codificat (cel pe care îl generăm) — folosiți-l ca atare:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**Forma lizibilă (chineza ca chineză) — lăsați unealta să codifice:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` nu are `--data-urlencode`, așa că dați-i URL-ul codificat — sau codificați mai întâi
valoarea:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> O capcană bună de știut: **`encodeURIComponent` lasă `(` și `)` neatinse**, iar un
> `)` singur într-un link markdown încheie linkul. De aceea payload-ul le codifică
> (`%28` / `%29`) — altfel `[text](…MB/s (faster…)` nu mai este deloc un link.

## 5. De ce contează

Un link este o **propoziție despre o imagine**. Dacă propoziția e un zid de
`%E5%AD%A3%E5%BA%A6`, nimeni nu o citește, nimeni nu o editează, iar un agent căruia i se cere să
„corecteze titlul” trebuie mai întâi să o decodeze.

⇒ Așadar „omul vrea să înțeleagă, vrea să modifice” este **scos din
URL** și dat editorului ✓
Linkul trebuie doar să **se deschidă oriunde** ✓ — la asta se pricepe ✓

Iar odată ce un link este **publicat** (un issue, un README, o fereastră de chat, un proxy)
⇒ nu mai este pentru ca cineva să îl citească ✗ este un lucru pe care o mașină trebuie să îl deschidă ⇒
deci urmează regulile mașinii ⇒ **codificat, întotdeauna** ✓

Forma lizibilă nu a dispărut ✓ — doar s-a mutat în editor ✓
Acolo își are omul locul: să schimbe un număr, să corecteze un titlu, să traducă o
propoziție — totul se face acolo ✓

Consultați și: [șabloane de grafice și înlocuirea parametrilor](09-chart-templates/en.md).
