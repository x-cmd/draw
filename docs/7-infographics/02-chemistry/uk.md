---
x-title: Хімія — один рядок SMILES, одна молекула
x-desc: 'Хімія x-cmd/draw (`/draw/chem`): зі SMILES структурна формула, розклад smilesdrawer (їде зі службою — без зовнішнього API). Параметри: `smiles=` (обов''язковий, псевдонім `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. Спробуйте CCO для етанолу, аспірину й парацетамолу.'
x-sidebar: хімія
x-keywords: хімічна структура, діаграма молекули, SMILES, хімія, draw, svg, аспірин, етанол
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'хімія draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 02-chemistry'
---

# Хімія — один рядок SMILES, одна молекула

Дайте рядок SMILES — повернеться молекула: `/draw/chem?smiles=CCO` це етанол. Розклад робить smilesdrawer (MIT), а малюнок — служба. Зовнішнього хімічного API немає, і бібліотека розкладу розміром ~200 KB вантажиться ліниво: платить за неї лише ця адреса.

Із сайтом ідуть дві палітри: темна (усталено) підкладає темну картку, світла лишає сторінку білою. Атоми несуть кольори елементів (кисень червоний, азот синій, сірка жовта, …), а на сторінці перегляду можна натиснути атом і побачити його назву.

## Параметри

| параметр | значення | усталено |
|---|---|---|
| `smiles=` | рядок SMILES (обов'язковий; псевдонім `s=`) | — |
| `w=` / `h=` | розмір полотна (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` те саме, що `theme=light`.

## Приклади

### Етанол

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![Етанол](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### Аспірин

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![Аспірин](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### Парацетамол

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![Парацетамол](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### Інші молекули (посилання в галерею)

[Бензол](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[Оцтова кислота](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[Кофеїн](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[Ібупрофен](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[Нікотин](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[Дофамін](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[Глюкоза](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[Сахароза](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[Пеніцилін](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[Холестерин](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## Межі

- **SMILES має розбиратися.** Поганий рядок повертає 400 із власною помилкою smilesdrawer; символи на кшталт пробілу, `#` і `%` треба кодувати в URL (`%3DO` — це закодоване `=O`).
- **Великі молекули тисняться.** Десятки атомів (холестерин, ATP) стають щільними; дайте їм полотно більше (`w=760&h=560`), ніж усталений розмір.
- **`theme` іде за сторінкою.** Усталено dark для темного README; `theme=light` (або `scheme=light`) для білої сторінки документа.

## Чим відрізняється від інших видів

Це не статистичний графік, це **діаграма структури**: дані — не значення, а те, як зв'язані атоми. І оскільки рядок SMILES — один рядок тексту, весь малюнок — один URL. Інструкції до ліків, навчальні матеріали з хімії, нарис молекули в README — усе вставляється.

Ще в галереї: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
