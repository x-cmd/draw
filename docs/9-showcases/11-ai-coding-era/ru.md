---
x-title: 'Эпоха кода с ИИ — один человек, вся картина'
x-desc: 'Витрина x-cmd/draw: что нужно тому, кто строит в одиночку, или маленькой команде, чтобы держать весь проект, пока код приходит быстро. Состав кода репозитория и diff, архитектура, файлы, которых коснулось изменение, форма работы — каждый из них URL, который можно вставить.'
x-sidebar: код с ИИ
x-keywords: 'код с ИИ, кто строит в одиночку, обзор проекта, состав кода, tokei, диаграмма архитектуры, витрина draw, макровид'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'витрина draw эпохи кода с ИИ'
      inLanguage: 'ru'
      about: 'x-cmd/draw 11-ai-coding-era'
---

# Эпоха кода с ИИ — один человек, вся картина

Код теперь приходит быстро. Агент его пишет, вы его смотрите, он уходит. Теряется вид *макро*: вчера вы написали триста строк, и формы проекта в голове уже нет — и никто другой её не держит.

Быть сразу архитектором, менеджером продукта и менеджером проекта значит, что картину вам должны вернуть. Для этого и нужны диаграммы: не код, а форма кода.

Каждая картинка ниже — настоящий проект, сам draw, и каждая — URL, который можно вставить в issue, в заметку к выпуску или в README.

## Проект с одного взгляда

### Из чего он состоит

Состав всего репозитория: код, комментарии и пустые строки по языкам, число файлов — линия на своей оси (файлы и строки — разные величины, одна ось солжёт).

```text
https://x-cmd.com/draw/tokei?langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Code%20composition&w=760
```

[![Состав кода](https://x-cmd.com/draw/tokei?langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Code%20composition&w=760)](https://x-cmd.com/draw/explore/tokei?langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Code%20composition)

### Файлы против строк

Те же данные вразворот: сколько **файлов** занимает язык против того, сколько в нём **строк**. Язык со многими строками в немногих файлах — другой зверь, чем язык с обратным соотношением, и это видно только когда оба числа стоят рядом.

```text
https://x-cmd.com/draw/tokei?layout=files&langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Files%20vs%20lines&w=760
```

[![Файлы против строк](https://x-cmd.com/draw/tokei?layout=files&langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Files%20vs%20lines&w=760)](https://x-cmd.com/draw/explore/tokei?layout=files&langs=TypeScript%3A24096%3A9638%3A1071%3A118%2CMarkdown%3A0%3A19928%3A8107%3A409%2CJson%3A4866%3A0%3A0%3A6%2CJavaScript%3A2621%3A473%3A166%3A27%2CYaml%3A1884%3A0%3A104%3A43&title=Files%20vs%20lines)

## Форма кода

### Архитектура

Где лежат части и кто кого вызывает. Эта картинка говорит, положил ли агент новое в нужный слой:

```text
https://x-cmd.com/draw/arch2?n=client;ext;Your%20app%20or%20CI;GET%20/draw%3Ftype%3D...;r0c0&n=worker;fe;Edge%20worker;src/index.ts%20%C2%B7%20fetch%20handler;r0c1&n=handler;be;handler.ts;route%20%E2%86%92%20respond;r1c1&n=specs;be;specs/;parse%20%2B%20validate;r2c0&n=store;db;store.ts;short%20links%20%E2%86%92%20Git%20repo;r2c1&n=render;be;render/;draw%20the%20SVG;r3c0&n=styles;be;styles/;skins%20%2B%20families;r4c0&n=png;be;png.ts;resvg%20%E2%86%92%20PNG;r4c2&e=client;worker;HTTPS&e=worker;handler;same%20core&e=handler;specs;spec&e=handler;store;short%20link&e=handler;render;render&e=render;styles;skin&e=render;png;format%3Dpng&b=Edge%20runtime%20%E2%80%94%20Cloudflare%20Worker;worker%20handler%20specs%20store%20render%20styles&title=Inside%20draw&w=760
```

[![Архитектура](https://x-cmd.com/draw/arch2?n=client;ext;Your%20app%20or%20CI;GET%20/draw%3Ftype%3D...;r0c0&n=worker;fe;Edge%20worker;src/index.ts%20%C2%B7%20fetch%20handler;r0c1&n=handler;be;handler.ts;route%20%E2%86%92%20respond;r1c1&n=specs;be;specs/;parse%20%2B%20validate;r2c0&n=store;db;store.ts;short%20links%20%E2%86%92%20Git%20repo;r2c1&n=render;be;render/;draw%20the%20SVG;r3c0&n=styles;be;styles/;skins%20%2B%20families;r4c0&n=png;be;png.ts;resvg%20%E2%86%92%20PNG;r4c2&e=client;worker;HTTPS&e=worker;handler;same%20core&e=handler;specs;spec&e=handler;store;short%20link&e=handler;render;render&e=render;styles;skin&e=render;png;format%3Dpng&b=Edge%20runtime%20%E2%80%94%20Cloudflare%20Worker;worker%20handler%20specs%20store%20render%20styles&title=Inside%20draw&w=760)](https://x-cmd.com/draw/explore/arch2?n=client;ext;Your%20app%20or%20CI;GET%20/draw%3Ftype%3D...;r0c0&n=worker;fe;Edge%20worker;src/index.ts%20%C2%B7%20fetch%20handler;r0c1&n=handler;be;handler.ts;route%20%E2%86%92%20respond;r1c1&n=specs;be;specs/;parse%20%2B%20validate;r2c0&n=store;db;store.ts;short%20links%20%E2%86%92%20Git%20repo;r2c1&n=render;be;render/;draw%20the%20SVG;r3c0&n=styles;be;styles/;skins%20%2B%20families;r4c0&n=png;be;png.ts;resvg%20%E2%86%92%20PNG;r4c2&e=client;worker;HTTPS&e=worker;handler;same%20core&e=handler;specs;spec&e=handler;store;short%20link&e=handler;render;render&e=render;styles;skin&e=render;png;format%3Dpng&b=Edge%20runtime%20%E2%80%94%20Cloudflare%20Worker;worker%20handler%20specs%20store%20render%20styles&title=Inside%20draw&w=760)

### Папки, которые важны

Дерево модулей как карта мыслей — второй уровень картины, тот, что говорит, куда принадлежит новый файл:

```text
https://x-cmd.com/draw/mindmap?n=draw/src/handler.ts&n=draw/src/render&n=draw/src/specs&n=draw/src/styles&n=draw/src/store.ts&n=draw/test&n=draw/docs&style=tree&title=Where%20the%20code%20lives&w=560
```

[![Папки, которые важны](https://x-cmd.com/draw/mindmap?n=draw/src/handler.ts&n=draw/src/render&n=draw/src/specs&n=draw/src/styles&n=draw/src/store.ts&n=draw/test&n=draw/docs&style=tree&title=Where%20the%20code%20lives&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/handler.ts&n=draw/src/render&n=draw/src/specs&n=draw/src/styles&n=draw/src/store.ts&n=draw/test&n=draw/docs&style=tree&title=Where%20the%20code%20lives)

## Одно изменение, проверенное

### Что написал агент

Состав файлов, которых коснулось изменение — прирост, не весь репозиторий. Эта картинка отвечает, не написал ли он снова триста строк комментариев.

```text
https://x-cmd.com/draw/tokei?langs=TypeScript%3A1820%3A420%3A160%3A9%2CTypeScript%20tests%3A240%3A60%3A40%3A2&title=What%20the%20last%20PR%20touched&w=560
```

### Файлы, которых он коснулся

```text
https://x-cmd.com/draw/mindmap?n=draw/src/render/butterfly.ts&n=draw/src/render/tokei.ts&n=draw/src/specs/butterfly.ts&n=draw/test/butterfly.test.ts&n=draw/docs/2-data-charts/11-butterfly/en.md&style=tree&title=Files%20the%20last%20PR%20touched&w=560
```

[![Файлы, которых коснулся последний PR](https://x-cmd.com/draw/mindmap?n=draw/src/render/butterfly.ts&n=draw/src/render/tokei.ts&n=draw/src/specs/butterfly.ts&n=draw/test/butterfly.test.ts&n=draw/docs/2-data-charts/11-butterfly/en.md&style=tree&title=Files%20the%20last%20PR%20touched&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/render/butterfly.ts&n=draw/src/render/tokei.ts&n=draw/src/specs/butterfly.ts&n=draw/test/butterfly.test.ts&n=draw/docs/2-data-charts/11-butterfly/en.md&style=tree&title=Files%20the%20last%20PR%20touched)

## Куда идёт проект

### План

```text
https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![План спринта](https://x-cmd.com/draw/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt2?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan)

### Где изменение сидит в жизни issue

```text
https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen&title=Issue%20life&w=560
```

[![Жизнь issue](https://x-cmd.com/draw/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen&title=Issue%20life&w=560)](https://x-cmd.com/draw/explore/lifecycle?n=open;state;Open;;r0c0&n=review;state;In%20review;;r1c0&n=ci;decision;CI%20green%3F;;r1c1&n=merged;terminal;Merged;;r2c0&n=closed;terminal;Closed;;r2c2&e=open;review;opened&e=review;ci&e=ci;merged;pass&e=ci;closed;fail&e=closed;open;reopen&title=Issue%20life)

## Какая диаграмма отвечает на какой вопрос

| вопрос | диаграмма |
| --- | --- |
| Из чего состоит этот проект? | состав кода — `tokei` |
| Сколько файлов против скольких строк? | файлы против строк — `tokei?layout=files` |
| Чего коснулось это изменение? | состав diff — `tokei` |
| Где живёт код? | дерево модулей — `mindmap` |
| Как части складываются? | архитектура — `arch2` |
| Что происходит, когда приходит запрос? | последовательность — `seq` |
| Что система делает для кого? | сценарии использования — `uc` |
| Где это изменение в плане? | гант — `gantt2` |
| В каком состоянии этот issue? | жизненный цикл — `lifecycle` |
| Как сравниваются числа? | бабочка — `butterfly` |

Каждая из них — URL. Вставьте её в issue, и картинка будет там для того, кто прочитает следующим, включая агента, который возьмёт работу.
