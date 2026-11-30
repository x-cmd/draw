---
x-title: Диаграмма вариантов использования — кто пользуется и зачем
x-desc: 'Диаграмма вариантов использования x-cmd/draw (`/draw/uc`). Актёры-человечки, овальные варианты использования, граница системы и зависимости `<<include>>` / `<<extend>>`. Параметры: `n=` элемент (`id;actor|label` или `id;uc|label`), `e=` ассоциация, `b=` граница, `title=`, `w=/h=`.'
x-sidebar: диаграмма вариантов использования
x-keywords: 'диаграмма вариантов использования, draw, svg, uml, актёр, граница системы'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'диаграмма вариантов использования draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 03-uc'
---

# Диаграмма вариантов использования — кто пользуется и зачем

Слева актёры человечками, справа варианты использования овалами, а сама система — рамкой вокруг них.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![Для чего нужен draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Параметры

| параметр | смысл | по умолчанию |
| --- | --- | --- |
| `n=` | элемент: `id;actor\|label[;sub]` или `id;uc\|label[;sub]` | — |
| `e=` | ассоциация: `from;to[;label]` | — |
| `b=` | граница системы: `label;id id …` | — |
| `actors=` | поставить актёров справа, а не слева | `left` |
| `title=` | заголовок диаграммы | — |
| `w=` / `h=` | размер холста | естественный размер |
| `v=` | зафиксировать ответ на версии | последняя |

## 2. Как это рисуется

- **Актёры** — человечки в колонке; **варианты использования** — овалы в своей колонке. `actors=right` меняет стороны местами.
- **Ассоциации ортогональны** — выходят от актёра, идут по просвету между колонками и входят в овал, так что актёр, достигающий нескольких вариантов, никогда не рисует поверх овала.
- **Ассоциация** — сплошная линия. Подпись `<<include>>` или `<<extend>>` делает её пунктирной зависимостью — так UML говорит «этому варианту всегда нужен тот».
- **Граница системы** (`b=`) — пунктирная рамка вокруг вариантов использования.

## 3. Ловушки

- **Вид — это `actor` или `uc`** — всё остальное даёт 400.
- **Граница обрамляет только варианты использования** — если поместить внутрь актёра, рамка обойдёт и его.
- **Варианты использования стоят в одной колонке** — порядок в URL есть порядок сверху.
- **`+` в подписи нужно кодировать** (`%2B`), как и везде.
