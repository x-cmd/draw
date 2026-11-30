---
x-title: Химия — одна строка SMILES, одна молекула
x-desc: 'Химия x-cmd/draw (`/draw/chem`): из SMILES структурная формула, раскладка smilesdrawer (едет со службой — без внешнего API). Параметры: `smiles=` (обязателен, псевдоним `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Попробуйте CCO для этанола, аспирина и парацетамола.'
x-sidebar: химия
x-keywords: химическая структура, диаграмма молекулы, SMILES, химия, draw, svg, аспирин, этанол
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'химия draw'
      inLanguage: 'ru'
      about: 'x-cmd/draw 02-chemistry'
---

# Химия — одна строка SMILES, одна молекула

Дайте строку SMILES — вернётся молекула: `/draw/chem?smiles=CCO` это этанол. Раскладку делает smilesdrawer (MIT), а рисунок — служба. Внешнего химического API нет, и библиотека раскладки размером ~200 KB грузится лениво: платит за неё только этот адрес.

С сайтом идут две палитры: тёмная (по умолчанию) подкладывает тёмную карточку, светлая оставляет страницу белой. Атомы несут цвета элементов (кислород красный, азот синий, сера жёлтая, …), а на странице просмотра можно нажать атом и увидеть его имя.

## Параметры

| параметр | смысл | по умолчанию |
|---|---|---|
| `smiles=` | строка SMILES (обязательна; псевдоним `s=`) | — |
| `w=` / `h=` | размер полотна (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` то же, что `theme=light`.

## Примеры

### Этанол

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Этанол](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Аспирин

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Аспирин](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Парацетамол

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Парацетамол](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Другие молекулы (ссылки в галерею)

[Бензол](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Уксусная кислота](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Кофеин](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ибупрофен](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Никотин](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Дофамин](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Глюкоза](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Сахароза](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Пенициллин](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Холестерин](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Пределы

- **SMILES должен разбираться.** Плохая строка возвращает 400 с собственной ошибкой smilesdrawer; символы вроде пробела, `#` и `%` нужно кодировать в URL (`%3DO` — это закодированное `=O`).
- **Большие молекулы теснятся.** Десятки атомов (холестерин, ATP) становятся плотными; дайте им полотно крупнее (`w=760&h=560`), чем размер по умолчанию.
- **`theme` идёт за страницей.** По умолчанию dark для тёмного README; `theme=light` (или `scheme=light`) для белой страницы документа.

## Чем отличается от других видов

Это не статистический график, это **диаграмма структуры**: данные — не значения, а то, как связаны атомы. И раз строка SMILES — одна строка текста, вся картина — один URL. Вкладыши лекарств, учебные материалы по химии, набросок молекулы в README — всё вставляется.

Ещё в галерее: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
