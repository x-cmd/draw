---
x-title: 'Čitelné URL — zobrazovat dekódované, posílat zakódované'
x-desc: 'URL má dvě podoby: ta pro lidi používá původní znaky (čínštinu jako čínštinu, JSON jako JSON), ta pro stroje je vždy v procentovém kódování — query řetězec neunese surové ne-ASCII znaky a neescapovaná závorka uvnitř markdownového odkazu odkaz rozbije. Závěr: vše, co se posílá, je zakódované; čitelná podoba zůstává v editoru.'
x-sidebar: 'Čitelné URL'
x-keywords: 'url, kódování, percent-encoding, čitelné url, urlencode, query string, utf-8, zobrazení, odesílání'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Čitelné URL — zobrazovat dekódované, posílat zakódované'
      inLanguage: 'cs'
      about: 'Proč může URL vypadat jako JSON s čínštinou a proč přesto musí po síti cestovat v procentovém kódování'
---

# Čitelné URL — zobrazovat dekódované, posílat zakódované

---

## 1. Jedna URL, dva čtenáři

URL **čte** člověk a **posílá** stroj. Každý z nich potřebuje něco jiného.

| | co chce | proč |
|---|---|---|
| **čtení** (zobrazení) | původní znaky — čínštinu jako čínštinu, `{"title.text":"…"}` jako JSON | člověk musí na pohled poznat, co odkaz vykresluje |
| **odeslání** (po síti) | procentové kódování | query řetězec neunese surové ne-ASCII znaky a `&`, `=`, `#` by se braly jako oddělovače |

Dobrá zpráva: **prohlížeč už obojí dělá** ✓
V adresním řádku ukazuje dekódovanou podobu a po síti posílá zakódovanou.
Nikdy jste to nemuseli řešit — a stejně by se měl chovat i každý odkaz, který zveřejníte.

## 2. Co se rozbije, když kódování vynecháte

Dva tvrdé limity, oba změřené přímo na této službě:

```
?d={"title.text":"季度营收"}          →  400   (surová čínština v query: edge ji odmítne)
?d={"title.text":"test"}              →  200 ✓
?d=%7B%22title.text%22:%22季度营收%22%7D   →  400   (surová čínština)
?d=%7B%22title.text%22:%22test%22%7D       →  200 ✓
```

Stav 400 vrací přímo edge s **prázdným tělem** — k vykreslovači požadavek vůbec nedorazí. „Nechat UTF-8 tak, jak je“ tedy není otázka vkusu: od určité hranice se odkaz jednoduše neotevře.

Surové znaky `{`, `}`, `[`, `]`, `"` v cestě (path) nevadí, jenže ty samé znaky v **query** vidí proxy jako strukturu — a někteří klienti (například curl) URL se surovým `[` rovnou odmítnou odeslat.

### Kdo kóduje

Celá otázka zní vlastně takto: **ví program, který odkaz stahuje, že ho musí zakódovat?**

| odběratel | kóduje sám? |
|---|---|
| **prohlížeč** | **ano, vždy** — adresní řádek ukazuje dekódovanou podobu, požadavek nese zakódovanou |
| `curl` | ve výchozím stavu ne (surové bajty ⇒ 400 výše); `-G --data-urlencode` ⇒ 200 |
| obrázková proxy (GitHub camo) | stahuje **na straně serveru**, takže URL obrázku už musí dorazit zakódovaná |
| skript v libovolném jazyce | musí si o to říct (`urlencode`, `encodeURIComponent`, `--data-urlencode`, …) |

⇒ **Čitelný odkaz není „ošklivý na vykreslení“** — je **neodeslatelný**.
Prohlížeč ho zakóduje za vás ✓, ale jen tehdy, když ho otevíráte **vy** ✓
Jakmile **odkaz předáte někomu dalšímu** (do issue, README nebo chatu) ⇒ starost o kódování přechází na něj ✗
⇒ odkaz, který zveřejníte, si **musí nést kódování s sebou** ✓

## 3. Pravidlo, kterého se držíme

> **Vše, co se posílá ven, má procentové kódování; čitelná podoba zůstává v editoru.**

To je rozhodnutí z [hub#239](https://github.com/x-cmd-hub/draw/issues/239) ✓
Tři důvody, všechny ověřené měřením:

1. **Edge odmítá surové ne-ASCII znaky** — query se surovou čínštinou vrátí 400 s prázdným tělem ⇒ k vykreslovači se požadavek vůbec nedostane ✗
   ⇒ „nechat UTF-8 tak, jak je“ není otázka stylu: odkaz se zkrátka neotevře ✗
2. **Ne každý klient kóduje za vás** — prohlížeč vždy ✓; curl ve výchozím stavu **ne** ✗; proxy, SDK i chatovací okna selhávají každý po svém ⇒ „obvykle se otevře“ a „vždy se otevře“ jsou dvě různé věci ✓
3. **Markdown odkaz sežere** — surové `<`, `(` nebo `)` v cíli odkaz uřízne nebo rovnou zničí ⇒ GitHub pak vypíše surovou URL jako prostý text ⇒ **rozsypaný čaj na obrazovce** ([#237](https://github.com/x-cmd-hub/draw/issues/237) ✓)

Konkrétně v draw:

- **Každá URL, kterou generujeme, má procentové kódování.** Použije ji jakýkoli klient — prohlížeč, curl, proxy i stahovač obrázků. URL obrázků v README zakódované být musí, protože obrázková proxy je stahuje **na straně serveru**.
- **Nabídka sdílení, markdownové výstřižky, odkazy do issues, README ⇒ vždy zakódovaná podoba.** Bez výjimky.
- **Čitelná podoba ustupuje do zobrazení v editoru** ✓ — tam ji člověk čte a upravuje ✓
  Chcete si ji zkopírovat? Poslední řádek v nabídce sdílení s popiskem „Readable link“ ✓
  ⇒ nikdo ji omylem nevloží ven ✓
- **„Člověk tomu chce rozumět a chce to změnit“ ⇒ editor** (`/draw/explore/echarts`) ✓
  Změníte tam jedno číslo ⇒ parametry v adresním řádku se hned přizpůsobí ✓
  ⇒ upravujete **parametry**, ne několikakilobajtový řetězec ✓

Obě podoby představují tutéž URL. Funkce `readableUrl()` v knihovně je celá implementace *zobrazovací* podoby:

```ts
export function readableUrl(u: string): string {
  // sekvence %XX může tvořit jeden UTF-8 znak ⇒ dekódujeme celý úsek najednou
  const out = u.replace(/(?:%[0-9A-Fa-f]{2})+/g, (m) => {
    if (/%26/i.test(m)) return m;   // toto & je literál uvnitř parametru, po dekódování by rozřízlo query
    try { return decodeURIComponent(m); } catch { return m; }
  });
  return out;
}
```

⚠️ Slouží **pouze k zobrazení** ✗ — poslat ji dál znamená spadnout přesně do pasti z bodu 3 výše ✓

A kódovací strana kóduje jen to, co musí — čárky, dvojtečky a uvozovky jsou v query řetězci platné, takže zůstávají beze změny; jinak by 11KB JSON vyplýtval 9 KB jen na `%2C` a `%22`:

```
sent:     ?d=%7B"title.text":%22%E5%AD%A3%E5%BA%A6%E8%90%A5%E6%94%B6%22%7D
display:  ?d={"title.text":"季度营收"}
```

## 4. Použití čitelného odkazu z příkazové řádky

Zkopírovali jste si odkaz. Stáhnout ho lze dvěma způsoby:

**Už zakódovaná URL (ta, kterou generujeme) — stačí ji rovnou použít:**

```sh
wget 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -O out.svg
curl -s 'https://www.x-cmd.com/draw/echarts?tpl=scatter-compression&d=%7B%22title.text%22%3A%22…%22%7D' -o out.svg
```

**Čitelná podoba (původní znaky) — nechte nástroj, ať si ji zakóduje:**

```sh
curl -G 'https://www.x-cmd.com/draw/echarts' \
  --data-urlencode 'tpl=scatter-compression' \
  --data-urlencode 'd={"title.text":"Compression: speed vs ratio"}' \
  -o out.svg
```

`wget` přepínač `--data-urlencode` nemá, takže mu předejte už zakódovanou URL — nebo hodnotu nejprve zakódujte:

```sh
python3 -c 'import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))' '{"title.text":"…"}'
```

> Jedna past, o které se vyplatí vědět: **`encodeURIComponent` nechává `(` a `)` beze změny**, jenže holé `)` uvnitř markdownového odkazu odkaz ukončí. Proto je payload kóduje (`%28` / `%29`) — jinak `[text](…MB/s (faster…)` vůbec není platný odkaz.

## 5. Proč na tom záleží

Odkaz je **věta o obrázku**. Když je tou větou neprostupná zeď `%E5%AD%A3%E5%BA%A6`, nikdo ji nepřečte, nikdo ji neupraví a agent požádaný o „opravu titulku“ ji musí nejprve dekódovat.

⇒ Proto potřebu „člověk tomu chce rozumět a chce to změnit“ **snímáme z URL** a předáváme ji editoru ✓
Odkaz má jediný úkol: **otevřít se kdekoli** ✓ — v tom je dobrý ✓

A jakmile je odkaz **zveřejněný** (v issue, README, chatu nebo proxy) ⇒ už není určený nikomu ke čtení ✗ je to věc, kterou musí otevřít stroj ⇒ řídí se tedy pravidly stroje ⇒ **vždy zakódovaný** ✓

Čitelná podoba nezmizela ✓ — jen se přestěhovala do editoru ✓
Tam je místo pro člověka: změnit číslo, opravit titulek, přeložit větu — vše přímo tam ✓

Viz také: [šablony grafů a nahrazování parametrů](09-chart-templates/en.md).
