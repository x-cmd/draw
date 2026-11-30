---
x-title: Žebříček a motýlí žebříček — dva modely na řádek
x-desc: 'Žebříček (type=ladder) a motýlí žebříček (type=butterfly-ladder) v x-cmd/draw: dva modely na řádek, třídy (S/A/B/C) sdružují sousední řádky. Data mohou žít v souboru (src=), takže tisíc řádků nerozbije délku URL.'
x-sidebar: Žebříček
x-keywords: žebříček, motýlí žebříček, třída, žebříček hardwaru, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Žebříček a motýlí žebříček — dva modely na řádek'
      inLanguage: 'cs'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Žebříček a motýlí žebříček — dva modely na řádek

## Dva grafy

| graf | tvar | kdy |
|---|---|---|
| **Žebříček** `type=ladder` | jedna strana, seřazená | žebříček jednoho výrobce (GPU, CPU) |
| **Motýlí žebříček** `type=butterfly-ladder` | obě křídla tvoří jeden žebříček | dva výrobci proti sobě (NVIDIA proti AMD/Intel) |

Rozdíl oproti `type=butterfly`: butterfly je **obecný** graf se dvěma řadami (populační pyramidy, „zapnuto vs vypnuto“ podle věku) a obě strany **sdílejí jednu sadu popisků řádků**. Žebříček potřebuje **dva modely na řádek** a umí **třídy** — to je jiná sémantika a jiný způsob čtení.

## Datový model: každá strana je seznam jména a hodnoty

Jména a hodnoty už nežijí zvlášť (staré `labels=` bylo paralelní pole, takže řádek ukázal jen jedno jméno):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- `label` / `value` jsou u každé položky povinné, `tier` je volitelný
- Existuje i krátký tvar (jména a hodnoty oddělené čárkou; čárce uvnitř jména se vyhněte):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Třídy: vlastnost řádku

`tier` není součást jména — řádky se stejnou třídou **sedí u sebe**, mezi třídami vede oddělovací čára a jméno třídy (S / A / B / C) je vytištěné ve sloupci vlevo.

Čte se to jako „nejdřív třída, potom kdo je v ní silnější“.

## Řazení je celkové, ale rozpadá se na dvě skupiny

Karty obou křídel tvoří **jeden žebříček** — seřazený **celkově** podle síly, ne dva samostatné žebříčky:

| `match=` | jak se řadí | co čtete |
|---|---|---|
| `rank` (výchozí) | **úplně přesazené**: jeden žebříček, nejsilnější první; **každý řádek drží jedinou kartu**, na své straně, druhá strana je prázdná | jeden žebříček, který projdete shora dolů |
| `value` | **spárované**: každá karta vpravo se **zvedne** na řádek, jehož levá karta je právě silnější (`left[n] >= right > left[n+1]`); pravá strana zůstává v pořadí | „tyhle dvě jsou skoro stejné — která je rychlejší?“ |
| `tier` | **po třídách**: nejdřív se vše seřadí celkově, potom se pravé křídlo zvedá **blok po bloku**, takže karty stejné třídy sdílejí řádek; blok má tolik řádků jako delší strana, takže **kterékoli křídlo může nechat mezery** | „stejná třída vedle sebe — a kde jedno křídlo nic nemá, řádek zůstane prázdný“ |

| `ticks=` | které linky stupnice nakreslit (`1000,2000,3000`); bez toho se vyberou samy | kde stojí čísla |
| `stripbrand=1` | sundat značku ze jmen (`GeForce RTX 5090` → `RTX 5090`) — barva už říká NVIDIA | kratší jména |
| `color=` | barva strany (nebo jedné karty); výchozí rozhodne jméno: **NVIDIA zelená, AMD červená, Intel modrá** | barvy značek |

V režimu `rank` obě křídla **sdílejí jednu stupnici**, takže se jejich délky dají srovnávat napříč.

## Data v souboru: `src=`

Žebříček může mít tisíc řádků — na URL moc (prohlížeče končí u pár tisíc znaků, proxy u pár KB). Specifikace proto může žít v souboru JSON a URL nese jen odkaz:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

Stejná pravidla jako `?src=` u onepage: odkazy github blob se samy převedou na raw; adresy loopback a soukromé adresy se odmítnou; strop je 1MB.

## Související

- [graf butterfly](../11-butterfly/en.md) — obecný graf se dvěma řadami
- [vodorovný pruh](../03-hbar/en.md) — žebříček z jedné strany
