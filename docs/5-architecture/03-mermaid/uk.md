---
x-title: Блок-схема — джерело Mermaid всередину, схема назовні
x-desc: 'Блок-схема x-cmd/draw (`/draw/mermaid`). Синтаксис Mermaid всередину, SVG назовні. Параметри: `m=` джерело, `t=` стиль (mono/soft), `title=`, `w=/h=`.'
x-sidebar: блок-схема
x-keywords: блок-схема, 流程图, mermaid, draw, svg, дерево рішень, діаграма
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'блок-схема draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 03-mermaid'
---

# Блок-схема — джерело Mermaid всередину, схема назовні

Схему пишуть синтаксисом Mermaid, і рушій її малює — без браузера, без кроку зі знімком екрана, і результат — та сама SVG-механіка, що й у будь-якої іншої діаграми.

## Приклади (те, що видно, те й віддає URL; натисніть, щоб роздивитися)

### Потік рішення під час входу

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![потік входу](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` — це рішення, `[Send code]` — рамка, `|yes|` — підпис ребра.

### Потік замовлення

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![потік замовлення](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Група вузлів

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![група Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Блок `subgraph` став рамкою `EDGE` навколо двох вузлів.

## 1. Параметри

| параметр | значення | усталено |
|---|---|---|
| `m=` | джерело Mermaid | — |
| `t=` | стиль: `mono` для штрихового малюнка, `soft` для пастелі | — |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | найменші ширина / висота | природний розмір |
| `v=` | заморозити відповідь на версії | найновіша |

## 2. Які діаграми підтримуються

Один вхід, який розподіляється за першим ключовим словом джерела — кожну родину перекладають у параметри відповідного виду draw і малює її рушій (стилі, взаємодія, PNG і кеш скрізь однакові):

| перше ключове слово | малюється як |
|---|---|
| `graph` / `flowchart` | блок-схема (форми вузлів, ребра, межі subgraph) |
| `gantt` | [діаграма Ґанта](../../6-schedule/01-gantt) |
| `sequenceDiagram` | діаграма послідовності (учасники, повідомлення, рамки alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | діаграма станів (стани, переходи, `[*]` початок/кінець, складені стани) |
| `erDiagram` | ER-діаграма (таблиці полів, PK/FK, воронячі лапки 1:N) |
| `classDiagram` | діаграма класів (таблиці членів, видимість, порожнисті трикутники для extends/implements) |
| `mindmap` | карта думок (дерево з відступами) |
| `pie` | секторна діаграма |
| `sankey-beta` | діаграма sankey |
| `quadrantChart` | діаграма квадрантів |
| `xychart-beta` | стовпчикова / лінійна діаграма |
| `radar-beta` | пелюсткова діаграма |
| `timeline` | часова шкала (розділи + події) |
| `journey` | шлях користувача (розділи + завдання + задоволеність) |
| `gitGraph` | граф git (коміти, гілки, злиття, мітки) |
| `kanban` | дошка kanban (стовпці + картки) |
| `block-beta` | блокова діаграма (сітка, групи, стрілки) |
| `packet-beta` | діаграма пакета (сітка бітових полів) |
| `requirementDiagram` | діаграма вимог (рамки + satisfies/verifies) |
| `C4Context` і споріднені | C4 контекст / контейнер / компонент / динаміка / розгортання |

Для блок-схем підмножина така:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — напрям. `LR` іде зліва направо, `TD` згори вниз. `RL` і `BT` теж працюють.
- **Форми вузлів** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Ребра** — `-->` для стрілки, `---` для простої лінії, `-.->` пунктир, `==>` жирна. `-->|label|` кладе текст на ребро.
- **Підграфи** — `subgraph Name … end` стає межовою групою навколо вузлів усередині.

У діаграмах послідовності: `participant` / `actor` оголошують сторони, `->>` і `-->>` малюють повідомлення (пунктирне — відповідь), а `alt` / `else` / `loop` / `opt` / `par` / `break` стають рамками розгалуження. `note`, `autonumber` і `activate` поки що ігноруються.

Цим покрито родини діаграм mermaid v12 (бракує лише рідкісних `treemap`, `zenuml` і `info` — вони завершуються з 400, а не малюють щось хибне).

## 3. Пастки

- **Джерело кладуть у `m=` у кодуванні URL** — `>` стає `%3E`, пробіл `%20`, новий рядок `%0A`. Сирий `&` усередині джерела розрізає параметр.
- **Перше ключове слово обирає діаграму** — малюється те, що каже перший рядок; невідома родина — це 400 із доданим переліком підтримуваних.
- **Блок `subgraph` — одна група** — вузли всередині обрамлені разом, разом із ребрами; ребро, яке залишає блок, усе одно належить йому.
- **Синтаксис форм суворий** — `{…}` для ромба, `[(…)]` для циліндра; зайва дужка змінює форму або розбір.

## 4. Пов’язане

Той самий рушій малює [архітектурну діаграму](../01-archmap) — щоб самотужки розкласти рамки по сітці, записують `n=` / `e=` замість Mermaid.
