---
x-title: Діаграма послідовності — хто з ким говорить і в якому порядку
x-desc: 'Діаграма послідовності x-cmd/draw (`/draw/seq`). Учасники зверху, одне повідомлення на рядок, час іде вниз — порядок параметрів `e=` є порядком повідомлень. Параметри: `n=` учасник, `e=` повідомлення (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: діаграма послідовності
x-keywords: діаграма послідовності, draw, svg, uml, взаємодія, лінія життя
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'діаграма послідовності draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 04-seq'
---

# Діаграма послідовності — хто з ким говорить і в якому порядку

Справжня діаграма послідовності: учасники стоять зверху, кожне повідомлення
падає на свій рядок, час іде вниз. **Порядок параметрів `e=` в URL — це порядок
повідомлень** — пишіть їх так, як вони відбуваються.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Один запит](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Параметри

| параметр | зміст | типово |
|---|---|---|
| `n=` | учасник: `id;type;label[;sub][;pos]` — по одному на учасника | — |
| `e=` | повідомлення: `from;to[;label][;dash]` — повторюйте в порядку подій | — |
| `f=` | гілка: `kind;guard;start;end` — індекси повідомлень, обидва кінці включно | — |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | розмір полотна | природний розмір |
| `v=` | заморозити відповідь на версії | найновіша |

Типи учасників ті самі, що й скрізь — `fe` (ваш застосунок), `be` (служба),
`db` (сховище), `cloud`, `ext`, `sec`, `bus`, `svc` — і вони фарбують рамку
заголовка.

## 2. Як це малюється

- **Учасники** стоять в одному ряду; `pos` (`r0c0`, `r0c1`, …) каже, який це стовпець.
- **Лінії життя** спадають із рамки кожного учасника.
- **Повідомлення** — стрілка з однієї лінії життя на іншу, на своєму рядку.
- **Повернення** — та сама стрілка пунктиром: останнім полем напишіть `dash`: `e=worker;app;200 with metadata;dash`.
- **Смуги активації** — тонка смуга на лінії життя — позначають відрізок, коли учасник зайнятий: від отриманого повідомлення до наступного, яке він надсилає.

## 3. Фрагменти — alt / else / opt / loop

Гілка — рамка навколо повідомлень, які вона охоплює.
`f=kind;guard;start;end` каже які: **індекси повідомлень — це порядок
параметрів `e=`**, рахунок від нуля.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** із наступним **`else`** ділять одну рамку, з пунктирним роздільником між двома гілками — спосіб UML сказати «відбувається одне з цього».
- **`opt`** (необов'язковий), **`loop`**, **`par`** і **`break`** — прості рамки.
- Вид — перше поле, тож підпис на рамці читається як `alt [ok]`.

## 4. Пастки

- **Порядок в URL — це порядок у часі.** Рушій не сортує: повідомлення 1 малює в першому рядку, повідомлення 2 у другому.
- **`+` у підписі треба кодувати** (`%2B`) — у query голий `+` означає пробіл.
- **Повідомлення невідомому учаснику — це 400**, а не зникла стрілка.
- **Учаснику потрібен `pos`** (`r0c0`, `r0c1`, …), інакше він ляже поверх іншого.
- **Індекси фрагмента мають існувати** — `f=alt;ok;0;9` на трьох повідомленнях це 400, а не мовчки обрізана рамка.
