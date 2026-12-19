---
x-title: 'Kde leží obrana — data, URL a odchozí požadavky'
x-desc: 'draw ukládá celý graf do URL, takže samotná URL je obsahem. Obrana proto nespočívá v „blokování útoků“, ale ve třech místech: kde se řetězce skládají do HTML, kde URL vstupuje do navigace a kde něco stahujeme jménem uživatele. Tato stránka shrnuje, co už je hotové, a dělá z toho kontrolní seznam pro příště, až přibude další výstup.'
x-sidebar: 'Kde leží obrana'
x-keywords: 'bezpečnost, obrana, xss, ssrf, escapování, kódování, csp, referrer, soukromí, draw, x-cmd/draw'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Kde leží obrana — data, URL a odchozí požadavky'
      inLanguage: 'cs'
      about: 'Kde x-cmd/draw soustředí obranu: vkládání řetězců do HTML, URL v navigaci a odchozí požadavky jménem uživatele'
---

# Kde leží obrana — data, URL a odchozí požadavky

---

## 0. Jedna věc k zapamatování: **URL jsou data**

Odkaz v draw nese **celý graf** (`?d=<the full chart JSON>` / `?tpl=<template>&d=<your change>`)
⇒ **odkaz je samotný obsah** ⇒ a z toho plynou důsledky:

| Důsledek | Co děláme |
|---|---|
| Odesláním odkazu odesíláte obsah | Vše, co odchází ven, je **percent-encoded** (hub#239) — čitelná podoba zůstává jen v editoru pro člověka |
| Skript třetí strany na stránce si může přečíst celý graf | **Žádné skripty třetích stran na stránkách, jejichž URL nese data** (reklamy se počítají ⇒ žádné reklamy v editoru) |
| Odkaz v logu nebo analytice znamená obsah v cizím systému | Telemetrie a chybové logy zaznamenávají **pouze cestu a kategorii, nikdy query** |

Všechno níže vychází z tohoto jediného faktu.

## 1. Kde se řetězce skládají do HTML

Stránky se skládají zřetězením řetězců (`views/*.html` obsahuje sloty, strana v TypeScriptu je vyplňuje)
⇒ **neošetřený slot znamená injekci**.

**Pravidlo: cokoli nám dal uživatel, projde přes `esc()` dřív, než se to dostane do HTML.**

- Jedna escapovací funkce bezpečná v textu i v atributech: `&` `<` `>` `"` `'`
- Atributy jsou vždy v dvojitých uvozovkách, takže je nelze uzavřít
- „Od uživatele“ zahrnuje: názvy, podtituly, názvy řad, názvy kategorií, hodnoty, příkazy terminálu, text anotací, položky legendy — **cokoli může přijít v URL**

**Díry, na které jsme už narazili** (všechny zaznamenané v [hub#244](https://github.com/x-cmd-hub/draw/issues/244)):

- Stránka terminálu vložila surové query do `value="…"` ⇒ jediné `"` uzavřelo atribut a připojilo obsluhu události
- Stránka anotací vložila JSON přímo do `<div>` ⇒ JSON **neošetřuje** `<` ani `/` ⇒ `</div><script>` uzavřelo div
- V editoru grafů šly **názvy řad / názvy kategorií / hodnoty** do `innerHTML` bez escapování
- U Ganttovy karty vypadlo `start` / `end`, zatímco všechna ostatní pole ve stejné funkci ošetřená byla

⇒ **Ponaučení**: když se escapuje až v místě volání, zapomene se na ten příští slot
⇒ proto **přidání slotu je bezpečnostní revize** (kontrolní seznam je v sekci 8).

## 2. Kde URL vstupuje do navigace

Adresa od uživatele skončí v `href` / `src` / `location` / `window.open`
⇒ **pravidlo: povolené jsou pouze `http:` a `https:`.**

- `javascript:` / `data:` / `vbscript:` se odmítají
  (`new URL('javascript:alert(1)')` je *přijme* ⇒ nekontrolovat znamená nechránit)
- Kontrola proběhne jednou na serveru a podruhé v prohlížeči před vložením do `href` ⇒ obrana do hloubky

**A ta hlubší věc**: jakýkoli skript třetí strany na stránce si umí přečíst `location.href` — celou URL
⇒ **žádné skripty třetích stran na stránkách, jejichž URL nese data** (mnohem silnější než jakákoli politika referreru).

## 3. Kde stahujeme jménem uživatele

Některé endpointy stahují soubor pro uživatele (`?src=<a link to a file>`) ⇒ to je **požadavek, který posíláme za něj**
⇒ **pravidlo: povolené protokoly + kontrola rozsahu adres + nová kontrola při každém přesměrování + časový limit + strop velikosti.**

| Brána | Jak |
|---|---|
| Protokol | Pouze `http:` / `https:` ⇒ `file:` `gopher:` `data:` `javascript:` se dál vůbec nedostanou |
| Adresa | Posuzuje se **podle adresního rozsahu**, ne podle prefixu řetězce ⇒ `10.` `127.` `172.16/12` `192.168/16` `169.254/16` `100.64/10` `0.0.0.0/8`, IPv6 `::1` `fc00::/7` `fe80::/10` a IPv4 mapované do IPv6 |
| Přesměrování | **Nenásledují se automaticky** ⇒ sledujeme je sami ⇒ **každý skok se znovu ověří** ⇒ veřejná URL s 302 na `169.254.169.254` je stejně odmítnuta |
| Čas | Časový limit ⇒ pomalý upstream nemůže zaseknout stránku |
| Velikost | Stažené tělo má strop ⇒ 1MB |

Tato implementace žije přímo v **knihovně**, takže Worker webu i vlastní HTTP vrstva knihovny sdílejí **jedinou** kopii.

## 4. Stropy velikosti a tvaru

Vykreslování je drahá práce ⇒ proto má vlastní brány:

| Brána | Příklad |
|---|---|
| Délka parametrů | `?d=` 16000 znaků · `?m=` (mermaid) 6000 · QR 1000 · stažená specifikace 1MB · tělo požadavku 64KB |
| Rozměr plátna | Sevřený na 200–1600 × 140–1200 ⇒ nelze ho zneužít jako zesilovač |
| Čas | Odchozí požadavky mají časový limit |

## 5. Mezipaměť (cache)

Chyba v cache znamená **ukázat graf jednoho člověka někomu jinému**, proto:

- **Klíč cache obsahuje celé query** ⇒ dvě různá `?d=` se nikdy nepomíchají
- **Obsahové adresování plus kontrola integrity** ⇒ pozměněný archiv už neodpovídá otisku ⇒ odmítnuto
- **Negativní cache je výslovně vypnutá** ⇒ neplatný hash nelze „předehřát“, krátkodobý rate-limit nelze zamrazit
- **Ověřené odpovědi nikdy nevstupují do veřejné cache** ⇒ `no-store` + `Vary: Authorization`

## 6. Ověřování a soukromí

| | Co děláme |
|---|---|
| Ověřování | **Zcela delegované na hub** ⇒ žádné lokální porovnávání hesel, žádné pevně zakódované tajemství |
| Cookies | **Žádné** ⇒ žádná fixace relace, není potřeba CSRF token |
| Telemetrie | Pouze **kategorie** (stránka/vykreslení/PNG/druh grafu) a stavový kód ⇒ žádné query, žádná IP, žádný user-agent, žádné cookie |
| Chybové logy | Zásobník volání jde do serverového logu; klient dostane jen `internal error (ref <rid>)` ⇒ žádný stack, žádné interní cesty ⇒ a **query se neloguje** |
| Třetí strany | Žádné skripty třetích stran na stránkách nesoucích data; reklamní skript má `Referer` nastavený na `no-referrer` ⇒ neposílá se ani cesta |

## 7. Hlavičky odpovědi (co by CSP nejprve vyžadovalo)

**Web dnes nemá CSP / `nosniff` / `X-Frame-Options`** — ne proto, že by se zapomnělo, ale proto, že CSP **zatím není možné nasadit**:

1. Editor grafů obsahuje **5 volání `new Function`** (spouštějí **vlastní statické zdrojové kódy funkcí z knihovny** dodané serverem — ne uživatelská data).
   ⇒ **Ve chvíli, kdy by do tohoto datového ostrova pronikl parametr z URL, šlo by o RCE na klientu** ⇒ nejprve je třeba přejít na přímý import.
2. **Dva inline bloky `<script>`** (pevná IIFE a zdroj jedné zkompilované funkce) ⇒ přesunout do souboru nebo použít nonce/hash.
3. Skripty třetích stran (Scalar z CDN, statistický skript) potřebují **SRI**.

⇒ Dobrá zpráva: nikde v kódu **nejsou obsluhy událostí v HTML atributech** ⇒ `script-src` kvůli nim nepotřebuje `unsafe-inline`.

⇒ Pořadí: ① odstranit volání `new Function` ② vyvést inline skripty do externích souborů ③ nasadit CSP ④ doplnit `nosniff` / `Referrer-Policy` / `X-Frame-Options` / `Permissions-Policy`.

## 8. Šest otázek před přidáním nového výstupu

Tohle je část stránky určená k běžnému používání.

1. **Pochází tato hodnota od uživatele?** ⇒ je před vstupem do HTML ošetřená přes `esc()`? kontroluje se schéma před vložením do `href`/`src`?
2. **Nese URL této stránky data?** ⇒ pokud ano, **žádné skripty třetích stran** (včetně reklam).
3. **Zadal tuto adresu uživatel?** ⇒ stahujeme ji za něj? ⇒ kontroluje se protokol / adresní rozsah / každý skok přesměrování?
4. **Má tato hodnota strop?** ⇒ délka, počet, hloubka, časový limit.
5. **Bude se tato odpověď ukládat do cache?** ⇒ nese klíč cache tento rozdíl? ⇒ pokud odpověď obsahuje data, nesmí do veřejné cache.
6. **Skončí to v logu nebo v analytice?** ⇒ pokud je tam query, zapisujete uživatelův obsah do cizího systému ⇒ nedělejte to.

⇒ Váháte-li, otevřete kontrolní seznam v [hub#244](https://github.com/x-cmd-hub/draw/issues/244)
⇒ Našli jste díru? Zapište ji do issue (s **reprodukcí** a **měřením**) ⇒ opravte ji ve **sdílené vrstvě**
(jedna oprava v knihovně pomůže webu i CLI zároveň).

---

Viz také: [Čitelné URL](10-readable-urls/en.md) · [Šablony grafů a nahrazování parametrů](09-chart-templates/en.md) · [Vlastní nasazení](05-self-hosting/en.md)
