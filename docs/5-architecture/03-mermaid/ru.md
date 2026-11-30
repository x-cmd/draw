---
x-title: Блок-схема — исходник Mermaid внутрь, схема наружу
x-desc: 'Блок-схема x-cmd/draw (`/draw/mermaid`). Синтаксис Mermaid внутрь, SVG наружу. Параметры: `m=` исходник, `t=` стиль (mono/soft), `title=`, `w=/h=`.'
x-sidebar: блок-схема
x-keywords: блок-схема, 流程图, mermaid, draw, svg, дерево решений, диаграмма
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'блок-схема draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 03-mermaid'
---

# Блок-схема — исходник Mermaid внутрь, схема наружу

Схему пишут синтаксисом Mermaid, и движок её рисует — без браузера, без шага со снимком экрана, и результат — та же SVG-машинерия, что и у любой другой диаграммы.

## Примеры (что видно, то и отдаёт URL; нажмите, чтобы изучить)

### Поток решения при входе

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560
```

[![поток входа](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20Login%5BUser%20login%5D%20--%3E%20MFA%7BMFA%20enabled%3F%7D%0A%20%20MFA%20--%3E%7Cyes%7C%20Code%5BSend%20code%5D%0A%20%20Code%20--%3E%20Verify%5BVerify%5D%0A%20%20Verify%20--%3E%7Cpass%7C%20Session%5BIssue%20session%5D%0A%20%20Verify%20--%3E%7Cfail%7C%20Lock%5BLock%20account%5D%0A%20%20MFA%20--%3E%7Cno%7C%20Session&t=mono&title=Login%20flow&w=560)

`{MFA enabled?}` — это решение, `[Send code]` — рамка, `|yes|` — подпись ребра.

### Поток заказа

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560
```

[![поток заказа](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20Order%5BOrder%20placed%5D%20--%3E%20Pay%7BPayment%20ok%3F%7D%0A%20%20Pay%20--%3E%7Cyes%7C%20Pack%5BPack%20%26%20ship%5D%0A%20%20Pay%20--%3E%7Cno%7C%20Retry%5BRetry%20later%5D%0A%20%20Pack%20--%3E%20Track%5BTracking%20sent%5D&w=560)

### Группа узлов

```text
https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560
```

[![группа Edge](https://x-cmd.com/draw/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20TD%0A%20%20subgraph%20Edge%0A%20%20%20%20CDN%5BCDN%5D%20--%3E%20GW%5BGateway%5D%0A%20%20end%0A%20%20GW%20--%3E%20API%5BAPI%5D&w=560)

Блок `subgraph` стал рамкой `EDGE` вокруг двух узлов.

## 1. Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `m=` | исходник Mermaid | — |
| `t=` | стиль: `mono` для штрихового рисунка, `soft` для пастели | — |
| `title=` | заголовок диаграммы | — |
| `w=` / `h=` | минимальные ширина / высота | естественный размер |
| `v=` | заморозить ответ на версии | последняя |

## 2. Какие диаграммы поддерживаются

Один вход, разводимый по первому ключевому слову исходника — каждое семейство переводится в параметры подходящего вида draw и рисуется его движком (стили, интерактив, PNG и кэш везде одни и те же):

| первое ключевое слово | рисуется как |
|---|---|
| `graph` / `flowchart` | блок-схема (формы узлов, рёбра, границы subgraph) |
| `gantt` | [диаграмма Ганта](../../6-schedule/01-gantt) |
| `sequenceDiagram` | диаграмма последовательности (участники, сообщения, рамки alt/else/loop/opt/par/break) |
| `stateDiagram` / `stateDiagram-v2` | диаграмма состояний (состояния, переходы, `[*]` начало/конец, составные состояния) |
| `erDiagram` | ER-диаграмма (таблицы полей, PK/FK, вороньи лапки 1:N) |
| `classDiagram` | диаграмма классов (таблицы членов, видимость, полые треугольники для extends/implements) |
| `mindmap` | карта мыслей (дерево с отступами) |
| `pie` | круговая диаграмма |
| `sankey-beta` | диаграмма sankey |
| `quadrantChart` | диаграмма квадрантов |
| `xychart-beta` | столбчатая / линейная диаграмма |
| `radar-beta` | лепестковая диаграмма |
| `timeline` | временная шкала (разделы + события) |
| `journey` | путь пользователя (разделы + задачи + удовлетворённость) |
| `gitGraph` | граф git (коммиты, ветки, слияния, метки) |
| `kanban` | доска kanban (столбцы + карточки) |
| `block-beta` | блочная диаграмма (сетка, группы, стрелки) |
| `packet-beta` | диаграмма пакета (сетка битовых полей) |
| `requirementDiagram` | диаграмма требований (рамки + satisfies/verifies) |
| `C4Context` и родственные | C4 контекст / контейнер / компонент / динамика / развёртывание |

Для блок-схем подмножество такое:

- `graph LR` / `graph TD` / `flowchart LR` / `flowchart TD` — направление. `LR` идёт слева направо, `TD` сверху вниз. `RL` и `BT` тоже работают.
- **Формы узлов** — `[Box]`, `{Diamond}`, `([Round])`, `[(Cylinder)]`, `([Stadium])`, `[[Subroutine]]`.
- **Рёбра** — `-->` для стрелки, `---` для простой линии, `-.->` пунктир, `==>` жирная. `-->|label|` кладёт текст на ребро.
- **Подграфы** — `subgraph Name … end` становится граничной группой вокруг узлов внутри.

В диаграммах последовательности: `participant` / `actor` объявляют стороны, `->>` и `-->>` рисуют сообщения (пунктирное — ответ), а `alt` / `else` / `loop` / `opt` / `par` / `break` становятся рамками ветвления. `note`, `autonumber` и `activate` пока игнорируются.

Этим покрыты семейства диаграмм mermaid v12 (не хватает только редких `treemap`, `zenuml` и `info` — они завершаются с 400, а не рисуют что-то неверное).

## 3. Ловушки

- **Исходник кладётся в `m=` в кодировке URL** — `>` становится `%3E`, пробел `%20`, перевод строки `%0A`. Сырой `&` внутри исходника разрезает параметр.
- **Первое ключевое слово выбирает диаграмму** — рисуется то, что говорит первая строка; неизвестное семейство — это 400 с приложенным списком поддерживаемых.
- **Блок `subgraph` — одна группа** — узлы внутри обрамлены вместе, вместе с рёбрами; ребро, которое покидает блок, всё равно считается его.
- **Синтаксис форм строгий** — `{…}` для ромба, `[(…)]` для цилиндра; лишняя скобка меняет форму или разбор.

## 4. Связанное

Тот же движок рисует [архитектурную диаграмму](../01-archmap) — чтобы разложить рамки по сетке самостоятельно, записывают `n=` / `e=` вместо Mermaid.
