---
x-title: 'Діаграма-метелик — два ряди, спина до спини'
x-desc: 'Діаграма-метелик x-cmd/draw (`/draw?type=butterfly`). Два ряди стовпчиків дзеркаляться навколо спільної центральної осі; кожен бік може бути з накопиченням, і будь-який може нести лінію на власній шкалі. Параметри: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'діаграма-метелик'
x-keywords: 'діаграма-метелик, butterfly chart, діаграма-торнадо, статево-вікова піраміда, розбіжна стовпчикова, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw діаграма-метелик'
      inLanguage: 'uk'
      about: 'x-cmd/draw 11-butterfly'
---

# Діаграма-метелик — два ряди, спина до спини

Горизонтальна стовпчикова діаграма відповідає лише на питання «який стовпчик
довший». Порівняти дві речі поруч означає дві діаграми. **Діаграма-метелик**
кладе обидва ряди спина до спини навколо однієї центральної осі: довжини
порівнюються прямо, і місця треба вдвічі менше.

Та сама побудова має й інші назви: **діаграма-торнадо**, коли категорії
впорядковані за величиною, **статево-вікова піраміда** для віку × статі і
ширше **розбіжна стовпчикова діаграма** для всього навколо нульової лінії.
draw називає її діаграмою-метеликом.

## Приклади (видно те, що віддає URL; клацання відкриває інтерактивну сторінку)

### Відкриті проти закритих, за віком

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Два рушії: пікова пам’ять проти даних на диску

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Населення за віком — та сама діаграма вертикально

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Стовпчики проти лінії — різні одиниці, різні шкали

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Та сама діаграма, чотири вигляди — чисто / доріжка / поділки / обидва

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Власні назви кожного боку (для рейтингу)

Типово обидва боки ділять один набір назв рядків. Рейтинг, у якого ліве крило —
картки NVIDIA, а праве — картки AMD, потребує **двох різних назв моделі в
рядку**. Дайте кожному боку його власні:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Щойно в боку з’являються власні назви, спільний стовпець підписів зникає —
кожен бік підписано на його зовнішньому краї. У формі JSON це `left.labels` /
`right.labels`.

## 1. Параметри

| параметр | значення | типово |
|---|---|---|
| `labels=` | категорії — рядки за `lr`, стовпці за `tb` | — |
| `llabels=` | власні назви рядків **лівого** боку (рейтинг, де в рядку картка NVIDIA і картка AMD) | спільні `labels` |
| `rlabels=` | власні назви рядків **правого** боку | спільні `labels` |
| `left=` | перший ряд: `Name:v,v,v` або `name:v,v;name:v,v`, щоб скласти стос | — |
| `right=` | другий ряд, та сама форма | — |
| `line=` | лінія на власній шкалі: `Name:v,v,v` | — |
| `lineside=` | у якій половині лежить лінія: `left` / `right` | `right` |
| `dir=` | `lr` (стовпчики ліворуч і праворуч) або `tb` (стовпчики вгору і вниз) | `lr` |
| `title=` | заголовок діаграми | — |
| `unit=` | одиниця, показана в легенді | — |
| `w=` / `h=` | розмір полотна | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | родина стилю: `base` (типово — чисто: без доріжки і без поділок), `track` (слабка доріжка за кожним стовпчиком), `grid` (вертикальні поділки), `scale` (обидва) | `base` |
| `d=` | форма JSON (нижче) | — |

**Форма JSON** — для того, чого коротка форма сказати не може:

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

Бік із кількома сегментами використовує `"segments": [{"name": "code", "values": [...]}, …]`
— вони наростають від центру назовні.

## 2. Чотири варіанти

Одна форма даних покриває всі:

| варіант | як попросити |
|---|---|
| **простий** — два ряди, спина до спини | `left=` + `right=` |
| **з накопиченням** — кожен бік є стосом сегментів | `left=code:1,2;comments:3,4` (крапка з комою між сегментами) |
| **вертикально** — категорії стають стовпцями | `dir=tb` |
| **стовпчики проти лінії** — один бік є лінією | `line=Name:v,v,v&lineside=right` (і не задавайте стовпчики того боку) |
| **лінія поверх стовпчиків** — у лінії своя шкала | `line=…` разом із `left=`/`right=` |

Обидва боки ділять **одну шкалу** стовпчиків — у цьому весь сенс, довжини
порівнянні. Лінія завжди отримує **свою шкалу**, бо її одиниця зазвичай інша.

## 3. Чотири вигляди (`t=`)

Доріжка і набір поділок — «порожні речі»: частина доріжки, до якої стовпчик не
дістає, сіра, а на поділках немає чисел. Читач бере сіре за частину даних, а
лінії — за лишені риштування. Тому **типовий вигляд чистий** — стовпчики,
значення на кінці кожного стовпчика і легенда:

| `t=` | вигляд | коли |
|---|---|---|
| `base` (типово) | без доріжки, без поділок | звичайний випадок |
| `track` | додає слабку доріжку за кожним стовпчиком | щоб показати, як далеко цей бік міг би сягнути |
| `grid` | додає вертикальні поділки з обох боків | щоб показати кроки шкали |
| `scale` | доріжка + поділки | повний вигляд «це лінійка» |

Значення й так стоять на кінці кожного стовпчика, тож відмова від доріжки і
ліній **не втрачає відомостей** — самі стовпчики досі читаються.

## 4. На сторінці explore

`/draw/explore?type=butterfly&…` показує діаграму та її параметри редагованою
таблицею: рядок на категорію, стовпець на сегмент. Змінене значення перемальовує
діаграму; URL іде слідом.

## 5. Пастки

- **Одиниця належить легенді, не осі.** Пишіть `left=peak memory (GB):…`, а не `unit=GB`: хто бачить «1k» під віссю, ніяк не дізнається, що це мегабайти. Легенда — єдине місце, куди дивляться.
- **Обидва боки ділять шкалу стовпчиків.** Якщо один бік у GB, а інший у байтах, малюнок бреше. Спершу переведіть одиниці або покладіть друге число на лінію.
- **`+` в URL — це пробіл.** Назву, що починається з плюса, треба записати як `%2B`.
- **Назви — це те, що порівнюють.** `Opened` і `Closed` кращі за `ряд A` і `ряд B`.
