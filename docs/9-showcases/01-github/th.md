---
x-title: 'GitHub — issue, pull request และ release'
x-desc: 'ตู้โชว์ของ x-cmd/draw: issue, pull request และ release บน GitHub ภาพที่ควรแนบคือแผนภาพกรณีใช้งาน แผนภาพลำดับ องค์ประกอบโค้ดของ diff ไฟล์ที่ PR แตะ สถาปัตยกรรมของฐานโค้ด และโฟลเดอร์ที่สำคัญ'
x-sidebar: GitHub
x-keywords: 'issue บน GitHub, pull request, บันทึก release, ตู้โชว์ draw, สถาปัตยกรรมจากโค้ด'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ตู้โชว์ draw บน GitHub'
      inLanguage: 'th'
      about: 'x-cmd/draw 01-github'
---

# GitHub — issue, pull request และ release

ไม่มีใครอ่านแผนภูมิจำนวนดาว สิ่งที่ผู้อ่านต้องการบน issue, pull request หรือ release คือภาพของสิ่งนั้นเอง: มันทำอะไร อะไรเปลี่ยนไป โค้ดตอนนี้หน้าตาเป็นอย่างไร

## ทำไมต้องเป็นลิงก์ ไม่ใช่ภาพหน้าจอ

GitHub คือที่แรกที่ลิงก์ของแผนภูมิควรอยู่ และเหตุผลไม่ใช่เพราะมันดูดีที่นั่น แต่เพราะบน GitHub ทุกอย่างเป็นข้อความอยู่แล้ว: diff, ความเห็น, บันทึก release URL ตกลงไปในโลกนั้นโดยไม่ขอให้ใครเปลี่ยนนิสัย และมันซื้อสามสิ่งที่ภาพหน้าจอมีไม่ได้

- **ตรวจทานได้** คุณแก้พารามิเตอร์หนึ่งตัวใน pull request แล้วภาพก็เปลี่ยนตาม ภาพหน้าจอทำได้แค่ถูกแทนที่
- **เทียบส่วนต่างได้** สองลิงก์ที่ต่างกันหนึ่งพารามิเตอร์จะต่างกันหนึ่งอักขระ ดังนั้นแผนภูมิใน pull request คือการเปลี่ยนแปลงที่คนอ่านได้
- **บอตอ่านได้** เอเจนต์ที่อ่าน issue ไปดึงลิงก์แล้วหยิบตัวเลขออกมาได้ แทนที่จะอ่านจากพิกเซล — SVG ฝังข้อมูลที่ใช้วาดมันไว้ ดังนั้นลิงก์แกะกลับเป็นข้อกำหนดที่มันมาจากนั้นได้

นั่นคือเหตุผลที่ลิงก์ชนะภาพหน้าจอทุกที่ที่เครื่องจักรอ่านหน้าเดียวกับคนได้ ความคิดทั่วไปนี้มีชื่อและร่างข้อกำหนด: [datalink.ac](https://datalink.ac) — *ข้อมูลในลิงก์*

## issue — มันควรทำอะไร

### แผนภาพกรณีใช้งาน

ผู้กระทำอยู่ซ้าย กรณีใช้งานอยู่ในระบบ มีขอบเขตหนึ่งเส้นล้อมระบบเอง:

```text
https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3
```

[![แผนภาพกรณีใช้งาน](https://x-cmd.com/draw/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)](https://x-cmd.com/draw/explore/archmap?n=caller;ext;Your%20app;r0c0&n=uc1;be;Render%20a%20chart;r1c0&n=uc2;be;Store%20it%20as%20a%20short%20link;r1c1&n=uc3;be;Deploy%20it%20yourself;r1c2&e=caller;uc1&e=caller;uc2&e=caller;uc3&b=draw;uc1%20uc2%20uc3)

### แผนภาพลำดับ

เวลาวิ่งจากซ้ายไปขวา: วัตถุคือกล่อง ข้อความคือลูกศร

```text
https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560
```

[![แผนภาพลำดับ](https://x-cmd.com/draw/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)](https://x-cmd.com/draw/explore/mermaid?m=graph%20LR%0A%20%20App%5BYour%20app%5D%20--%3E%7CGET%20%2Fdraw%3Ftype%3Dpie%7C%20Edge%5BEdge%20worker%5D%0A%20%20Edge%20--%3E%7Cparse%20the%20spec%7C%20Spec%5Bspecs%2F%5D%0A%20%20Edge%20--%3E%7Crender%7C%20Render%5Brender%2F%5D%0A%20%20Render%20--%3E%7CSVG%7C%20Edge%0A%20%20Edge%20--%3E%7C200%20OK%7C%20App&w=560)

## PR — อะไรเปลี่ยนไป

### องค์ประกอบของโค้ด

รัน `tokei` บนไฟล์ที่ diff แตะ แล้วเข้าแผนภูมิทันที:

```text
https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440
```

[![องค์ประกอบของโค้ด](https://x-cmd.com/draw/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)](https://x-cmd.com/draw/explore/tokei?d=%7B%22TypeScript%22%3A%7B%22code%22%3A4820%2C%22comments%22%3A1180%2C%22blanks%22%3A940%7D%2C%22JavaScript%22%3A%7B%22code%22%3A1687%2C%22comments%22%3A298%2C%22blanks%22%3A71%7D%2C%22Shell%22%3A%7B%22code%22%3A640%2C%22comments%22%3A120%2C%22blanks%22%3A88%7D%2C%22CSS%22%3A%7B%22code%22%3A210%2C%22comments%22%3A40%2C%22blanks%22%3A35%7D%2C%22Markdown%22%3A%7B%22code%22%3A180%2C%22comments%22%3A760%2C%22blanks%22%3A120%7D%2C%22JSON%22%3A%7B%22code%22%3A95%2C%22comments%22%3A0%2C%22blanks%22%3A12%7D%7D&title=Code%20composition%20%C2%B7%20v0.3.0&w=760&h=440)

แท่งแบ่งเป็น `code`, `comments` และ `blanks` — ส่วนที่เพิ่มขึ้นซึ่งผู้ตรวจทานต้องการจริง ไม่ใช่ทั้งที่เก็บ

### ไฟล์ที่มันแตะ

```text
https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560
```

[![ไฟล์ที่เปลี่ยน](https://x-cmd.com/draw/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/render/tokei.ts&n=draw/src/handler.ts&n=draw/test/tokei.test.ts&n=draw/docs/2-data-charts/10-tokei/en.md&style=tree&title=Files%20changed%20in%20%2331&w=560)

## release — ฐานโค้ดตอนนี้หน้าตาเป็นอย่างไร

### สถาปัตยกรรม

อ่านโค้ด แล้ววางกล่องบนตารางและตั้งชื่อเส้นเชื่อม:

```text
https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles
```

[![แผนภาพสถาปัตยกรรม](https://x-cmd.com/draw/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)](https://x-cmd.com/draw/explore/archmap?n=edge;fe;Edge%20worker;r0c0&n=specs;be;specs/;r1c0&n=render;be;render/;r1c1&n=styles;be;styles/;r1c2&n=store;db;store.ts;r2c0&n=fonts;db;fonts;r2c1&n=geo;db;vendor%20geojson;r2c2&e=edge;specs&e=edge;render&e=edge;styles&e=render;store&e=render;fonts&e=render;geo&b=Draw%20core;specs%20render%20styles)

### โฟลเดอร์ที่สำคัญ

```text
https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560
```

[![ผังที่เก็บ](https://x-cmd.com/draw/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/src/specs&n=draw/src/render&n=draw/src/styles&n=draw/src/store.ts&n=draw/src/handler.ts&n=draw/test&n=draw/docs&style=tree&title=Repository%20layout&w=560)

## แผนภูมิไหนสำหรับคำถามไหน

| คำถาม | แผนภูมิ | อ้างอิง |
| --- | --- | --- |
| สิ่งนี้ทำอะไร และเพื่อใคร? | แผนภาพสถาปัตยกรรม | [archmap](../../5-architecture/01-archmap/en.md) |
| ใครทำอะไร? | แผนภาพกรณีใช้งาน | [archmap](../../5-architecture/01-archmap/en.md) |
| อะไรเกิดขึ้น และตามลำดับใด? | ผังงาน | [mermaid](../../5-architecture/03-mermaid/en.md) |
| PR นี้เพิ่มอะไร? | องค์ประกอบของโค้ด | [tokei](../../2-data-charts/10-tokei/en.md) |
| มันแตะไฟล์ไหน? | แผนที่ความคิด | [mindmap](../../5-architecture/02-mindmap/en.md) |
| โครงการหน้าตาเป็นอย่างไร? | แผนภาพสถาปัตยกรรม | [archmap](../../5-architecture/01-archmap/en.md) |
| โครงการจัดวางอย่างไร? | แผนที่ความคิด | [mindmap](../../5-architecture/02-mindmap/en.md) |
