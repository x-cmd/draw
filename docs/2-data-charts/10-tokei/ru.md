---
x-title: Состав кода — числа tokei как диаграмма
x-desc: 'Диаграмма состава кода x-cmd/draw (`/draw/tokei`). Берёт JSON из `tokei --output json` и рисует по столбцу с накоплением на язык: код, комментарии, пустые строки. Параметры: `d=` json tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: состав кода
x-keywords: состав кода, tokei, draw, svg, статистика репозитория, статистика языков
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'диаграмма состава кода draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 10-tokei'
---

# Состав кода — числа tokei как диаграмма

`/draw/tokei` берёт JSON, который печатает `tokei --output json`, и рисует его:
один столбец на язык, разделённый на **код**, **комментарии** и **пустые строки**.

## Примеры (URL даёт то, что вы видите; щелчок открывает просмотр)

### Языки одного репозитория

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Состав кода](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Та же картина через обычный столбцовый вход — `stack=1` и три ряда:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Состав кода · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Четыре способа разложить

`?layout=` выбирает форму. По умолчанию это столбец с накоплением; три остальных
раскладывают данные так же, как [диаграмма-бабочка](../11-butterfly/en.md).

| `layout=` | что получается |
|---|---|
| `bar` (по умолчанию) | один столбец с накоплением на язык — код, комментарии, пустые строки — и, если во входе есть число файлов, **линия файлов на собственной правой оси** (файлы и строки — не одна мера; одна ось солгала бы) |
| `butterfly` | код слева, комментарии + пустые строки справа (одна шкала, чтобы длины сравнивались), файлы линией поверх левой стороны |
| `files` | число файлов слева, три числа строк справа — две шкалы, потому что единицы разные |
| `tb` | те же данные стоя: столбцы растут вверх и вниз, а не влево и вправо |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Два способа передать числа

**Короткий — `langs=`, и его мы советуем:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Каждый элемент — `язык:код:комментарии:пустые строки[:файлы]`, через запятую;
последние три можно опустить. Он примерно в восемь раз короче формы JSON,
и человек — или агент — читает его, ничего не раскодируя. Необязательное четвёртое число —
**число файлов**: его рисуют линия файлов и раскладка `files`.

**Машинный — `d=`, JSON, который печатает `tokei --output json`:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

Из обоих выходит одна картина. Форма JSON берёт собственный вывод tokei как есть,
включая подробности по файлам: число записей `reports` и есть число файлов,
так что полный прогон tokei даёт линию файлов даром. Форма свойств — та, что нужна в README.

## 3. Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `langs=` | короткая форма: `Lang:code:comments:blanks[:files]`, через запятую | — |
| `layout=` | `bar` (по умолчанию), `butterfly`, `files` или `tb` | `bar` |
| `d=` | форма JSON (собственный вывод tokei или урезанное подмножество) | — |
| `title=` | заголовок диаграммы | — |
| `unit=` | единица рядом со значениями | — |
| `w=` / `h=` | размер холста | 760 × 440 |
| `t=` | облик (семейства столбцов) | — |
| `scheme=` | `dark` / `light` | автоматически |

## 4. Вход

`tokei --output json` печатает один объект на язык:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

Весь вывод годится — `reports` и `children` по файлам читаются и
отбрасываются; используются только три суммы на язык. Урезанный объект только с
этими тремя числами на язык тоже годится, и он нужен,
когда URL должен остаться коротким.

Вход делает за вас две вещи:

- строку `Total`, которую добавляет tokei, **не** рисуют столбцом;
- языки сортируются по сумме, **сначала самый большой**.

## 5. POST прямо из tokei

Тело POST — это JSON, так что всё умещается в один канал:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Только то, что изменил PR

Для pull request запустите tokei по файлам, которых касается diff:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

и отправьте это. Диаграмма покажет прирост, а не весь репозиторий —
число, которое проверяющему действительно нужно. Тот же приём даёт выпуску
диаграмму «что изменилось с прошлого тега».

## 7. Ловушки

- **Вход должен иметь форму tokei** — объект `язык → {code, comments, blanks}`. Всё иное — это 400, и в сообщении указана ожидаемая форма.
- **Пустые языки отбрасываются** — язык с нулём кода, нулём комментариев и нулём пустых строк столбца не получает.
- **Считаются строки, не байты** — `code` в tokei — это число строк кода; диаграмма ничего не говорит о размере файла.
- **`t=` выбирает цвета, не форму** — диаграмма всегда столбец с накоплением; другую форму даёт обычный вход `type=bar`.
