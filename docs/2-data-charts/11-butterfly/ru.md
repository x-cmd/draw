---
x-title: 'Диаграмма-бабочка — два ряда, спина к спине'
x-desc: 'Диаграмма-бабочка x-cmd/draw (`/draw?type=butterfly`). Два ряда столбцов зеркалятся вокруг общей центральной оси; каждая сторона может быть составной, и любая может нести линию на своей шкале. Параметры: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'диаграмма-бабочка'
x-keywords: 'диаграмма-бабочка, butterfly chart, диаграмма-торнадо, половозрастная пирамида, расходящаяся столбчатая, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw диаграмма-бабочка'
      inLanguage: 'ru'
      about: 'x-cmd/draw 11-butterfly'
---

# Диаграмма-бабочка — два ряда, спина к спине

Горизонтальная столбчатая диаграмма отвечает только на вопрос «какой столбец
длиннее». Сравнить две величины рядом — значит нарисовать две диаграммы.
**Диаграмма-бабочка** ставит оба ряда спина к спине вокруг одной центральной
оси: длины сравниваются прямо, и места уходит вдвое меньше.

Та же конструкция известна и под другими именами: **диаграмма-торнадо**, когда
категории упорядочены по величине, **половозрастная пирамида** для возраста ×
пола и в более широком смысле **расходящаяся столбчатая диаграмма** для всего,
что строится вокруг нулевой линии. draw называет её диаграммой-бабочкой.

## Примеры (видно то, что отдаёт URL; щелчок открывает интерактивную страницу)

### Открытые против закрытых, по возрасту

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### Два движка: пиковая память против данных на диске

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### Население по возрасту — та же диаграмма стоя

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### Столбцы против линии — разные единицы, разные шкалы

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### Та же диаграмма, четыре вида — чисто / дорожка / деления / оба

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. Свои имена у каждой стороны (для рейтинга)

По умолчанию обе стороны делят один набор имён строк. Рейтинг, у которого левое
крыло — карты NVIDIA, а правое — карты AMD, требует **двух разных имён модели
в строке**. Дайте каждой стороне свои:

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

Как только у стороны появляются свои имена, общий столбец подписей пропадает —
каждая сторона подписана у своего внешнего края. В форме JSON это
`left.labels` / `right.labels`.

## 1. Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `labels=` | категории — строки при `lr`, столбцы при `tb` | — |
| `llabels=` | собственные имена строк **левой** стороны (рейтинг, где в строке карта NVIDIA и карта AMD) | общие `labels` |
| `rlabels=` | собственные имена строк **правой** стороны | общие `labels` |
| `left=` | первый ряд: `Name:v,v,v` или `name:v,v;name:v,v`, чтобы сложить стопку | — |
| `right=` | второй ряд, та же форма | — |
| `line=` | линия на своей шкале: `Name:v,v,v` | — |
| `lineside=` | в какой половине лежит линия: `left` / `right` | `right` |
| `dir=` | `lr` (столбцы влево и вправо) или `tb` (столбцы вверх и вниз) | `lr` |
| `title=` | заголовок диаграммы | — |
| `unit=` | единица, показанная в легенде | — |
| `w=` / `h=` | размер полотна | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | семейство стиля: `base` (по умолчанию — чисто: без дорожки и без делений), `track` (слабая дорожка за каждым столбцом), `grid` (вертикальные деления), `scale` (и то и другое) | `base` |
| `d=` | форма JSON (ниже) | — |

**Форма JSON** — для того, чего короткая форма сказать не может:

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

Сторона из нескольких сегментов использует `"segments": [{"name": "code", "values": [...]}, …]`
— они наращиваются от центра наружу.

## 2. Четыре варианта

Одна форма данных покрывает все:

| вариант | как попросить |
|---|---|
| **простой** — два ряда, спина к спине | `left=` + `right=` |
| **составной** — каждая сторона стопка сегментов | `left=code:1,2;comments:3,4` (точка с запятой между сегментами) |
| **стоя** — категории становятся столбцами | `dir=tb` |
| **столбцы против линии** — одна сторона это линия | `line=Name:v,v,v&lineside=right` (и не задавайте столбцы этой стороны) |
| **линия поверх столбцов** — у линии своя шкала | `line=…` вместе с `left=`/`right=` |

Обе стороны делят **одну шкалу** столбцов — в этом весь смысл, длины
сравнимы. Линия всегда получает **свою шкалу**, потому что единица у неё
обычно другая.

## 3. Четыре вида (`t=`)

Дорожка и набор делений — «пустые вещи»: часть дорожки, до которой столбец не
дотягивается, серая, а у делений нет чисел. Читатель принимает серое за часть
данных, а линии — за оставшиеся леса. Поэтому **вид по умолчанию чистый** —
столбцы, значение на конце каждого столбца и легенда:

| `t=` | вид | когда |
|---|---|---|
| `base` (по умолчанию) | без дорожки, без делений | обычный случай |
| `track` | добавляет слабую дорожку за каждым столбцом | чтобы показать, докуда эта сторона могла бы дотянуться |
| `grid` | добавляет вертикальные деления с обеих сторон | чтобы показать шаги шкалы |
| `scale` | дорожка + деления | полный вид «это линейка» |

Значения и так стоят на конце каждого столбца, так что отказ от дорожки и линий
**не теряет сведений** — одни столбцы всё ещё читаются.

## 4. На странице explore

`/draw/explore?type=butterfly&…` показывает диаграмму и её параметры
редактируемой таблицей: строка на категорию, столбец на сегмент. Изменённое
значение перерисовывает диаграмму; URL следует за ним.

## 5. Ловушки

- **Единица принадлежит легенде, а не оси.** Пишите `left=peak memory (GB):…`, а не `unit=GB`: кто видит «1k» под осью, никак не узнает, что это мегабайты. Легенда — единственное место, куда смотрят.
- **Обе стороны делят шкалу столбцов.** Если одна сторона в GB, а другая в байтах, рисунок врёт. Сначала переведите единицы или положите второе число на линию.
- **`+` в URL — это пробел.** Имя, которое начинается с плюса, нужно записать как `%2B`.
- **Имена — это то, что сравнивают.** `Opened` и `Closed` лучше, чем `ряд A` и `ряд B`.
