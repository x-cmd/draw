---
x-title: เคมี — สาย SMILES หนึ่งเส้น หนึ่งโมเลกุล
x-desc: 'เคมีของ x-cmd/draw (`/draw/chem`): จาก SMILES เป็นสูตรโครงสร้าง จัดวางโดย smilesdrawer (มากับบริการ ไม่มี API ภายนอก). พารามิเตอร์: `smiles=` (จำเป็น, นามแฝง `s=`), `w=` (120–1600), `h=` (120–1200), `theme=dark|light`. ลอง CCO สำหรับเอทานอล แอสไพริน และพาราเซตามอล'
x-sidebar: เคมี
x-keywords: โครงสร้างเคมี, แผนภาพโมเลกุล, SMILES, เคมี, draw, svg, แอสไพริน, เอทานอล
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'เคมีของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 02-chemistry'
---

# เคมี — สาย SMILES หนึ่งเส้น หนึ่งโมเลกุล

ส่งสาย SMILES เข้าไป โมเลกุลกลับมา: `/draw/chem?smiles=CCO` คือเอทานอล. การจัดวางเป็นของ smilesdrawer (MIT) และภาพวาดโดยบริการ — ไม่มี API เคมีภายนอก และไลบรารีจัดวางขนาด ~200 KB โหลดเมื่อต้องใช้ มีแต่ที่อยู่นี้ที่จ่ายให้

ไซต์มีพาเลตสองชุด: มืด (ค่าเริ่มต้น) รองด้วยการ์ดมืด สว่างปล่อยหน้าให้ขาว. อะตอมมีสีของธาตุ (ออกซิเจนสีแดง ไนโตรเจนสีน้ำเงิน กำมะถันสีเหลือง …) และในหน้าสำรวจกดที่อะตอมเพื่อดูชื่อได้

## พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `smiles=` | สาย SMILES (จำเป็น; นามแฝง `s=`) | — |
| `w=` / `h=` | ขนาดผ้าใบ (w: 120–1600; h: 120–1200) | 400×360 |
| `theme=` | `dark` / `light` | dark |

`scheme=light` เท่ากับ `theme=light`.

## ตัวอย่าง

### เอทานอล

```text
https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420
```

[![เอทานอล](https://x-cmd.com/draw/chem?smiles=CCO&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CCO&w=560&h=420)

### แอสไพริน

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420
```

[![แอสไพริน](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29Oc1ccccc1C%28%3DO%29O&w=560&h=420)

### พาราเซตามอล

```text
https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420
```

[![พาราเซตามอล](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)](https://x-cmd.com/draw/explore/chem?smiles=CC%28%3DO%29NC1%3DCC%3DC%28C%3DC1%29O&w=560&h=420)

### โมเลกุลเพิ่ม (ลิงก์แกลเลอรี)

[เบนซีน](https://x-cmd.com/draw/chem?smiles=c1ccccc1) ·
[กรดแอซีติก](https://x-cmd.com/draw/chem?smiles=CC%28%3DO%29O) ·
[คาเฟอีน](https://x-cmd.com/draw/chem?smiles=Cn1cnc2c1c%28%3DO%29n%28C%29c%28%3DO%29n2C) ·
[ไอบูโพรเฟน](https://x-cmd.com/draw/chem?smiles=CC%28C%29Cc1ccc%28cc1%29C%28C%29C%28%3DO%29O) ·
[นิโคติน](https://x-cmd.com/draw/chem?smiles=CN1CCCC1c2cccnc2) ·
[โดพามีน](https://x-cmd.com/draw/chem?smiles=NCCc1ccc%28O%29c%28O%29c1) ·
[กลูโคส](https://x-cmd.com/draw/chem?smiles=OC%5BC%40H%5D1OC%28O%29%5BC%40H%5D%28O%29%5BC%40%40H%5D%28O%29%5BC%40%40H%5D1O) ·
[ซูโครส](https://x-cmd.com/draw/chem?smiles=OCC1OC%28CO%29C%28O%29C%28O%29C1O) ·
[เพนิซิลลิน](https://x-cmd.com/draw/chem?smiles=CC1%28C%29S%5BC%40%40H%5D2%5BC%40H%5D%28NC%28%3DO%29Cc3ccccc3%29C%28%3DO%29N2%5BC%40H%5D1C%28%3DO%29O) ·
[คอเลสเตอรอล](https://x-cmd.com/draw/chem?smiles=CC%28C%29CCCC%28C%29C1CCC2C3CC%3DC4CC%28O%29CCC4%28C%29C3CCC12C)

## ขีดจำกัด

- **SMILES ต้องแปลได้.** สายที่เสียคืน 400 พร้อมข้อผิดพลาดของ smilesdrawer เอง. อย่าลืมเข้ารหัส URL อักขระอย่างช่องว่าง `#` และ `%` (`%3DO` คือ `=O` ที่เข้ารหัสแล้ว).
- **โมเลกุลใหญ่จะเบียด.** อะตอมเป็นสิบ (คอเลสเตอรอล, ATP) จะแน่น. ให้ผ้าใบใหญ่กว่าค่าเริ่มต้น (`w=760&h=560`).
- **`theme` ตามหน้า.** ค่าเริ่มต้น dark สำหรับ README มืด. `theme=light` (หรือ `scheme=light`) สำหรับหน้าเอกสารขาว.

## ต่างจากชนิดอื่นอย่างไร

นี่ไม่ใช่แผนภูมิสถิติ แต่เป็น**แผนภาพโครงสร้าง**: ข้อมูลไม่ใช่ค่าตัวเลข แต่เป็นว่าอะตอมต่อกันอย่างไร. และเพราะสาย SMILES เป็นข้อความบรรทัดเดียว ภาพทั้งใบจึงเป็น URL เดียว — เอกสารกำกับยา บทเรียนเคมี ภาพร่างโมเลกุลใน README วางลิงก์แล้วได้ภาพ

ในแกลเลอรีมีอีก: [/draw/demo/chem](https://x-cmd.com/draw/demo/chem).
