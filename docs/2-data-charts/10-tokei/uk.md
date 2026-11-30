---
x-title: Склад коду — числа tokei як діаграма
x-desc: 'Діаграма складу коду x-cmd/draw (`/draw/tokei`). Бере JSON з `tokei --output json` і малює один стовпець з накопиченням на мову: код, коментарі, порожні рядки. Параметри: `d=` json tokei, `title=`, `unit=`, `w=/h=`, `t=`, `scheme=`.'
x-sidebar: склад коду
x-keywords: склад коду, tokei, draw, svg, статистика репозиторію, статистика мов
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'діаграма складу коду draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 10-tokei'
---

# Склад коду — числа tokei як діаграма

`/draw/tokei` бере JSON, який друкує `tokei --output json`, і малює його:
один стовпець на мову, поділений на **код**, **коментарі** й **порожні рядки**.

## Приклади (URL дає те, що ви бачите; клацання відкриває перегляд)

### Мови одного репозиторію

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Склад коду](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

Та сама картина через звичайний стовпцевий вхід — `stack=1` і три ряди:

```text
https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![Склад коду · bar](https://x-cmd.com/draw?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore?type=bar&stack=1&labels=TypeScript,JavaScript,Shell,CSS,Markdown,JSON&series=code:4820,1687,640,210,180,95&series=comments:1180,298,120,40,760,0&series=blanks:940,71,88,35,120,12&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

## 1. Чотири способи розкласти

`?layout=` обирає форму. Типово це стовпець з накопиченням; три інші
розкладають дані так само, як [діаграма-метелик](../11-butterfly/en.md).

| `layout=` | що виходить |
|---|---|
| `bar` (типово) | один стовпець з накопиченням на мову — код, коментарі, порожні рядки — і, якщо у вході є кількість файлів, **лінія файлів на власній правій осі** (файли й рядки — не одна міра; одна вісь збрехала б) |
| `butterfly` | код ліворуч, коментарі + порожні рядки праворуч (одна шкала, щоб довжини порівнювались), файли лінією поверх лівого боку |
| `files` | кількість файлів ліворуч, три кількості рядків праворуч — дві шкали, бо одиниці різні |
| `tb` | ті самі дані сторч: стовпці ростуть угору й униз, а не ліворуч і праворуч |

```text
https://x-cmd.com/draw/tokei?layout=butterfly&langs=TypeScript:4820:1180:940:45,JavaScript:1687:298:71:12
```

## 2. Два способи передати числа

**Короткий — `langs=`, і його ми радимо:**

```text
https://x-cmd.com/draw/tokei?langs=TypeScript:4820:1180:940,JavaScript:1687:298:71
```

Кожен елемент — `мова:код:коментарі:порожні рядки[:файли]`, через кому;
останні три можна пропустити. Він приблизно у вісім разів коротший за форму JSON,
і людина — або агент — читає його, нічого не розкодовуючи. Необов'язкове четверте число —
**кількість файлів**: її малюють лінія файлів і розкладка `files`.

**Машинний — `d=`, JSON, який друкує `tokei --output json`:**

```text
https://x-cmd.com/draw/tokei?d={"TypeScript":{"code":4820,"comments":1180,"blanks":940},…}
```

З обох виходить одна картина. Форма JSON бере власний вивід tokei як є,
разом із подробицями по файлах: кількість записів `reports` і є кількістю файлів,
тож повний прогін tokei дає лінію файлів дарма. Форма властивостей — та, що потрібна в README.

## 3. Параметри

| параметр | зміст | типово |
|---|---|---|
| `langs=` | коротка форма: `Lang:code:comments:blanks[:files]`, через кому | — |
| `layout=` | `bar` (типово), `butterfly`, `files` або `tb` | `bar` |
| `d=` | форма JSON (власний вивід tokei або обрізана підмножина) | — |
| `title=` | заголовок діаграми | — |
| `unit=` | одиниця біля значень | — |
| `w=` / `h=` | розмір полотна | 760 × 440 |
| `t=` | вигляд (родини стовпців) | — |
| `scheme=` | `dark` / `light` | автоматично |

## 4. Вхід

`tokei --output json` друкує один об'єкт на мову:

```json
{"TypeScript":{"code":1200,"comments":300,"blanks":150}, ...}
```

Увесь вивід годиться — `reports` і `children` по файлах читаються й
відкидаються; використовуються лише три суми на мову. Обрізаний об'єкт лише з
цими трьома числами на мову теж годиться, і він потрібен,
коли URL має лишитися коротким.

Вхід робить за вас дві речі:

- рядок `Total`, який додає tokei, **не** малюють стовпцем;
- мови сортуються за сумою, **спершу найбільша**.

## 5. POST просто з tokei

Тіло POST — це JSON, тож усе вміщається в один канал:

```sh
tokei --output json | curl -X POST --data-binary @- https://x-cmd.com/draw/tokei
```

## 6. Лише те, що змінив PR

Для pull request запустіть tokei по файлах, яких торкається diff:

```sh
git diff --name-only origin/main… | xargs tokei --output json
```

і надішліть це. Діаграма покаже приріст, а не весь репозиторій —
число, яке перевіряльнику справді потрібне. Той самий прийом дає випуску
діаграму «що змінилося від минулого тега».

## 7. Пастки

- **Вхід мусить мати форму tokei** — об'єкт `мова → {code, comments, blanks}`. Усе інше — це 400, і в повідомленні вказано очікувану форму.
- **Порожні мови відкидаються** — мова з нулем коду, нулем коментарів і нулем порожніх рядків стовпця не отримує.
- **Рахуються рядки, не байти** — `code` у tokei — це кількість рядків коду; діаграма нічого не каже про розмір файлу.
- **`t=` обирає кольори, не форму** — діаграма завжди стовпець з накопиченням; іншу форму дає звичайний вхід `type=bar`.
