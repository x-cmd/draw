---
x-title: Діаграма варіантів використання — хто користується і навіщо
x-desc: 'Діаграма варіантів використання x-cmd/draw (`/draw/uc`). Актори-чоловічки, овальні варіанти використання, межа системи та залежності `<<include>>` / `<<extend>>`. Параметри: `n=` елемент (`id;actor|label` або `id;uc|label`), `e=` асоціація, `b=` межа, `title=`, `w=/h=`.'
x-sidebar: діаграма варіантів використання
x-keywords: 'діаграма варіантів використання, draw, svg, uml, актор, межа системи'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'діаграма варіантів використання draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 03-uc'
---

# Діаграма варіантів використання — хто користується і навіщо

Ліворуч актори чоловічками, праворуч варіанти використання овалами, а сама система — рамкою навколо них.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![Для чого потрібен draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Параметри

| параметр | значення | типово |
| --- | --- | --- |
| `n=` | елемент: `id;actor\|label[;sub]` або `id;uc\|label[;sub]` | — |
| `e=` | асоціація: `from;to[;label]` | — |
| `b=` | межа системи: `label;id id …` | — |
| `actors=` | поставити акторів праворуч, а не ліворуч | `left` |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | розмір полотна | природний розмір |
| `v=` | зафіксувати відповідь на версії | остання |

## 2. Як це малюється

- **Актори** — чоловічки в колонці; **варіанти використання** — овали у своїй колонці. `actors=right` міняє боки місцями.
- **Асоціації ортогональні** — виходять від актора, йдуть просвітом між колонками і входять в овал, тож актор, що сягає кількох варіантів, ніколи не малює поверх овалу.
- **Асоціація** — суцільна лінія. Підпис `<<include>>` або `<<extend>>` робить її пунктирною залежністю — так UML каже «цьому варіанту завжди потрібен той».
- **Межа системи** (`b=`) — пунктирна рамка навколо варіантів використання.

## 3. Пастки

- **Вид — це `actor` або `uc`** — усе інше дає 400.
- **Межа обрамляє лише варіанти використання** — якщо вмістити актора, рамка обійде і його.
- **Варіанти використання стоять в одній колонці** — порядок в URL є порядком згори.
- **`+` у підписі треба кодувати** (`%2B`), як і скрізь.
