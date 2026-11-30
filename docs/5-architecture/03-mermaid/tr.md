---
x-title: Akış diyagramı — Mermaid kaynağı girer, diyagram çıkar
x-desc: 'x-cmd/draw akış diyagramı (`/draw/mermaid`). Mermaid sözdizimi girer, SVG çıkar. Parametreler: `m=` kaynak, `t=` biçem (mono/soft), `title=`, `w=/h=`.'
x-sidebar: akış diyagramı
x-keywords: akış diyagramı, 流程图, mermaid, draw, svg, karar ağacı, diyagram
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw akış diyagramı'
      inLanguage: 'tr'
      about: 'x-cmd/draw 03-mermaid'
---

# Akış diyagramı — Mermaid kaynağı girer, diyagram çıkar

Diyagram Mermaid sözdizimiyle yazılır ve motor onu çizer — tarayıcı yok, ekran görüntüsü adımı yok, sonuç da diğer her grafikle aynı SVG düzeneğidir.

## Örnekler (görünen, URL'in verdiğidir; incelemek için tıklayın)

### Bir oturum açma karar akışı

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![oturum açma akışı](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` bir karardır, `[Send code]` bir kutudur, `|yes|` bir kenar etiketidir.

### Bir sipariş akışı

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![sipariş akışı](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Bir düğüm grubu

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![Edge grubu](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

`subgraph` bloğu, iki düğümün çevresindeki `EDGE` kutusu oldu.

## 1. Parametreler

| parametre | anlam | varsayılan |
|---|---|---|
| `m=` | Mermaid kaynağı | — |
| `t=` | biçem: `mono` çizgi resmi, `soft` pastel | — |
| `title=` | diyagram başlığı | — |
| `w=` / `h=` | en küçük genişlik / yükseklik | doğal boyut |
| `v=` | yanıtı bir sürümde dondurmak | en yeni |

## 2. Hangi diyagramlar desteklenir

Tek giriş, kaynağın ilk anahtar sözcüğüne göre dağıtılır — her aile, eşleşen draw türünün parametrelerine çevrilir ve o motor tarafından çizilir (biçemler, etkileşim, PNG ve önbellek her yerde aynıdır):

| ilk anahtar sözcük | şöyle çizilir |
|---|---|
| `graph` / `flowchart` | akış diyagramı (düğüm biçimleri, kenarlar, subgraph sınırları) |
| `gantt` | [Gantt çizelgesi](../../6-schedule/01-gantt) |
| `sequenceDiagram` | sıra diyagramı (katılımcılar, iletiler, alt/else/loop/opt/par/break kutuları) |
| `stateDiagram` / `stateDiagram-v2` | durum diyagramı (durumlar, geçişler, `[*]` başlangıç/bitiş, bileşik durumlar) |
| `erDiagram` | ER diyagramı (alan tabloları, PK/FK, 1:N karga ayağı) |
| `classDiagram` | sınıf diyagramı (üye tabloları, görünürlük, extends/implements için içi boş üçgenler) |
| `mindmap` | zihin haritası (girintili ağaç) |
| `pie` | pasta grafik |
| `sankey-beta` | sankey diyagramı |
| `quadrantChart` | çeyrek grafik |
| `xychart-beta` | çubuk / çizgi grafik |
| `radar-beta` | radar grafik |
| `timeline` | zaman çizelgesi (bölümler + olaylar) |
| `journey` | kullanıcı yolculuğu (bölümler + görevler + memnuniyet) |
| `gitGraph` | git çizgesi (işlemeler, dallar, birleştirmeler, etiketler) |
| `kanban` | kanban panosu (sütunlar + kartlar) |
| `block-beta` | blok diyagramı (ızgara, gruplar, oklar) |
| `packet-beta` | paket diyagramı (bit alanı ızgarası) |
| `requirementDiagram` | gereksinim diyagramı (kutular + satisfies/verifies) |
| `C4Context` ve yakınları | C4 bağlam / kapsayıcı / bileşen / dinamik / dağıtım |

Akış diyagramlarında alt küme şudur:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — yön. `LR` soldan sağa, `TD` yukarıdan aşağı gider. `RL` ve `BT` de çalışır.
- **Düğüm biçimleri** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Kenarlar** — `-->` ok, `---` düz çizgi, `-.->` noktalı, `==>` kalın. `-->|label|` kenara metin koyar.
- **Alt çizgeler** — `subgraph Name … end` içindeki düğümlerin çevresinde bir sınır grubu olur.

Sıra diyagramlarında: `participant` / `actor` tarafları bildirir, `->>` ve `-->>` iletileri çizer (kesikli olan yanıttır) ve `alt` / `else` / `loop` / `opt` / `par` / `break` dal kutuları olur. `note`, `autonumber` ve `activate` şimdilik yok sayılır.

Bu, mermaid v12 diyagram ailelerini kapsar (yalnızca seyrek `treemap`, `zenuml` ve `info` eksiktir — yanlış bir şey çizmek yerine 400 ile başarısız olurlar).

## 3. Tuzaklar

- **Kaynak `m=` içine URL kodlu girer** — `>` `%3E` olur, boşluk `%20`, satır sonu `%0A`. Kaynak içindeki ham `&` parametreyi böler.
- **İlk anahtar sözcük diyagramı seçer** — ilk satır ne diyorsa o çizilir; bilinmeyen bir aile, desteklenen listenin eklendiği bir 400 olur.
- **Bir `subgraph` bloğu tek gruptur** — içindeki düğümler kenarlarıyla birlikte kutulanır; bloktan çıkan bir kenar hâlâ ona ait sayılır.
- **Biçim sözdizimi katıdır** — baklava için `{…}`, silindir için `[(…)]`; yersiz bir parantez biçimi ya da ayrıştırmayı değiştirir.

## 4. İlgili

Aynı motor [mimari diyagramı](../01-archmap) da çizer. Kutuları ızgaraya elle koymak için Mermaid yerine `n=` / `e=` yazılır.
