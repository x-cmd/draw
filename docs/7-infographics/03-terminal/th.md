---
x-title: เทอร์มินัล — เซสชันบรรทัดคำสั่ง วาดเป็นหน้าต่าง macOS
x-desc: 'เทอร์มินัลของ x-cmd/draw (`/draw/tty`) หนึ่งบรรทัดคำสั่งพร้อมผลลัพธ์ วาดเป็นหน้าต่างสไตล์ Apple (ไฟสัญญาณและแถบชื่อเรื่อง) โดยคืนลำดับ ANSI กลับเป็นสี พารามิเตอร์: `cmd=` (มินิเชลล์ในตัวรันจริง), `out=` (ผลลัพธ์ ANSI ดิบ), `cols=`/`rows=`, `title=`, `theme=`'
x-sidebar: เทอร์มินัล
x-keywords: ภาพหน้าจอเทอร์มินัล, tty, ANSI, draw, svg, รูปใน README, บรรทัดคำสั่ง, cli
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'เทอร์มินัลของ draw'
      inLanguage: 'th'
      about: 'x-cmd/draw 03-terminal'
---

# เทอร์มินัล — เซสชันบรรทัดคำสั่ง วาดเป็นหน้าต่าง macOS

ปัญหาเก่าของการแปะ «ภาพหน้าจอเทอร์มินัล» ลง README บิตแมพเก่าเร็ว เปลี่ยนธีมทีไรต้องถ่ายใหม่ และแก้ไม่ได้
`/draw/tty` **วาดเซสชันบรรทัดคำสั่งเป็น SVG** หน้าต่างมุมมนพร้อมไฟแดง เหลือง เขียว และแถบชื่อเรื่อง ข้างล่างเป็นคำสั่งหนึ่งบรรทัด (พร้อมพรอมต์ `$` และเคอร์เซอร์) แล้วจึงเป็นผลลัพธ์ และ **ลำดับ ANSI ในผลลัพธ์ถูกคืนเป็นสี** (ตัวหนา ตัวจาง 256 สี และสีจริง รู้จักทั้งหมด)

ให้ `out=` แล้วผลลัพธ์ของคุณถูกใช้ตามตัวอักษร ถ้าไม่ให้ **มินิเชลล์ในตัวจะรันคำสั่งจริง** `help` คือวิธีใช้ `echo` คือสะท้อน `clear` คือล้างจอ (ในภาพนิ่งนั่นคือคำอธิบายหนึ่งบรรทัด) และ `draw <kind> --labels A,B --values 1,2` วาดข้อมูลเป็นศิลปะอักขระยูนิโค้ด คำสั่งที่ไม่รู้จักได้กฎเก่า `command not found: xxx` — ใช้เป็นภาพได้สบาย

## พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `cmd=` | บรรทัดคำสั่ง (บรรทัดในหน้าต่าง) | — |
| `out=` | ผลลัพธ์ (อาจมีลำดับ ANSI) ถ้าให้มา มินิเชลล์ถูกข้าม | มินิเชลล์รัน `cmd=` |
| `cols=` | ความกว้างของหน้าต่าง เป็นคอลัมน์อักขระ (20–200) | 72 |
| `rows=` | ความสูงของหน้าต่าง เป็นบรรทัด (1–200 ส่วนเกินถูกตัด) | 24 |
| `title=` | ข้อความแถบชื่อเรื่อง | คำสั่งนั้นเอง |
| `theme=` | `dark` / `light` | dark |

## ตัวอย่าง

### แผนภูมิในเชลล์

```text
https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58
```

[![เทอร์มินัล · แผนภูมิในเชลล์](https://x-cmd.com/draw/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=draw%20bar%20--labels%20Mon%2CTue%2CWed%2CThu%20--values%2012%2C30%2C18%2C25&cols=58)

มินิเชลล์รู้จักแผนภูมิหกชนิด — `bar hbar pie line area gauge` — ดังนั้นภาพเดิมเปลี่ยนเมื่อ `--labels`/`--values` เปลี่ยน

### มินิเชลล์อธิบายตัวเอง

```text
https://x-cmd.com/draw/tty?cmd=help&cols=58
```

[![เทอร์มินัล · help](https://x-cmd.com/draw/tty?cmd=help&cols=58)](https://x-cmd.com/draw/explore/tty?cmd=help&cols=58)

### ผลลัพธ์ของคุณเอง ANSI และแถบชื่อเรื่อง

ด้วย `out=` คุณส่งผลลัพธ์ดิบ (เข้ารหัสใน URL ขึ้นบรรทัดใหม่เป็น `%0A` ESC เป็น `%1B`) แล้วลำดับ ANSI กลับมาเป็นสี นี่คือทางที่ถูกสำหรับแปะบันทึก CI และการรันทดสอบ

```text
https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12
```

[![เทอร์มินัล · ผลลัพธ์ CI](https://x-cmd.com/draw/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)](https://x-cmd.com/draw/explore/tty?cmd=python3%20-m%20pytest&out=%1B%5B1mcollected%203%20items%1B%5B0m%0A%0Atest_api.py%20%1B%5B32m...%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_web.py%20%1B%5B32m..%1B%5B0m%20%1B%5B32mPASSED%1B%5B0m%0Atest_db.py%20%1B%5B31mF%1B%5B0m%20%1B%5B31mFAILED%1B%5B0m%0A%0A%1B%5B31m1%20failed%2C%202%20passed%20in%200.42s%1B%5B0m&title=ci%20%C2%B7%20pytest&cols=64&rows=12)

`title=` เปลี่ยนแถบชื่อเรื่อง (ถ้าไม่ให้ จะใช้คำสั่ง) `rows=12` ย่อหน้าต่างเหลือสิบสองบรรทัด

## ข้อจำกัด

- **มินิเชลล์ทำได้ไม่กี่อย่าง** `help` / `echo` / `clear` / `draw …` ถ้าต้องการผลลัพธ์จริง ให้ส่งข้อความที่คำสั่งพิมพ์จริงผ่าน `out=`
- **`rows=` ตัดทิ้ง** ส่วนเกินถูกตัดจากด้านล่าง ถ้าต้องการภาพครบ ให้เพิ่ม `rows=` หรือตัดผลลัพธ์ให้สั้น
- **อักขระกว้างเอเชียตะวันออกนับเป็นสองคอลัมน์** และการตัดบรรทัดพยายามตกที่ช่องว่าง (ถ้าไม่ได้ก็ตัดแข็ง) ผลลัพธ์ CJK จึงยังเรียงตรง
- **`out=` ต้องเข้ารหัส** `%` เองคือ `%25` ขึ้นบรรทัดใหม่คือ `%0A` ESC คือ `%1B` อักขระควบคุมดิบอยู่ไม่รอดใน URL

## ต่างจากชนิดอื่นอย่างไร

ชนิดอื่นวาด**ข้อมูล** เทอร์มินัลวาด**เซสชัน** ไม่ใช่แผนภูมิสถิติ แต่เป็นหลักฐานของคำสั่ง คู่ของมันคือหน้าโต้ตอบ [/draw/explore/tty](https://x-cmd.com/draw/explore/tty) หน้าต่างอยู่ซ้าย คำสั่งและผลลัพธ์แก้ได้ทางขวา แล้วคัดลอก URL ของภาพเมื่อหน้าตาลงตัว

มีอีกในแกลเลอรี [/draw/demo/info](https://x-cmd.com/draw/demo/info)
