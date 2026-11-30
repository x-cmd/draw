---
x-title: 'แผนภูมิผีเสื้อ — สองชุด หลังชนหลัง'
x-desc: 'แผนภูมิผีเสื้อของ x-cmd/draw (`/draw?type=butterfly`) แท่งสองชุดสะท้อนรอบแกนกลางร่วม แต่ละข้างซ้อนได้ และข้างใดข้างหนึ่งวางเส้นบนสเกลของตัวเองได้ พารามิเตอร์: `labels=`, `left=`, `right=`, `line=`, `lineside=`, `dir=lr|tb`, `title=`, `unit=`, `w=/h=`.'
x-sidebar: 'แผนภูมิผีเสื้อ'
x-keywords: 'แผนภูมิผีเสื้อ, butterfly chart, แผนภูมิทอร์นาโด, พีระมิดประชากร, แท่งแยกออก, draw, svg'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw แผนภูมิผีเสื้อ'
      inLanguage: 'th'
      about: 'x-cmd/draw 11-butterfly'
---

# แผนภูมิผีเสื้อ — สองชุด หลังชนหลัง

แผนภูมิแท่งแนวนอนตอบได้แค่ «อันไหนยาวกว่า» การเทียบสองสิ่งเคียงกันคือการวาดสองรูป
**แผนภูมิผีเสื้อ** วางสองชุดหลังชนหลังรอบแกนกลางอันเดียว ความยาวเทียบกันได้ทันที
และกินที่แค่ครึ่ง

รูปเดียวกันนี้มีชื่ออื่น **แผนภูมิทอร์นาโด** เมื่อเรียงหมวดตามขนาด **พีระมิดประชากร**
สำหรับอายุ × เพศ และกว้างกว่านั้นคือ **แผนภูมิแท่งแยกออก** สำหรับสิ่งที่แผ่ออกจาก
เส้นศูนย์ draw เรียกรูปนี้ว่าแผนภูมิผีเสื้อ

## ตัวอย่าง (สิ่งที่เห็นคือสิ่งที่ URL ให้ คลิกเพื่อเปิดหน้าโต้ตอบ)

### เปิดเทียบปิด ตามอายุ

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

### สองระบบฐานข้อมูล: หน่วยความจำสูงสุดเทียบข้อมูลบนดิสก์

```text
https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440
```

[![Memory vs disk](https://x-cmd.com/draw?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory%20vs%20disk%20per%20engine&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08)

### ประชากรตามอายุ — แผนภูมิเดียวกันตั้งขึ้น

```text
https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440
```

[![Population by age](https://x-cmd.com/draw?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&dir=tb&title=Population%20by%20age&labels=0-19,20-39,40-59,60-79&left=Male:51,48,42,35&right=Female:49,52,58,65)

### แท่งเทียบเส้น — หน่วยต่างกัน สเกลก็ต่างกัน

```text
https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440
```

[![Memory, disk and report time](https://x-cmd.com/draw?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Memory,%20disk%20and%20report%20time&labels=duckdb,sqlite&left=peak%20memory%20(GB):0.32,0.04&right=data%20on%20disk%20(GB):0.37,3.08&line=report%20time%20(ms):536,49178&lineside=right)

### แผนภูมิเดียวกัน สี่หน้าตา — โล่ง / ราง / ขีด / ทั้งคู่

```text
https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed](https://x-cmd.com/draw?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

```text
https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440
```

[![Issues opened vs closed, with scale](https://x-cmd.com/draw?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6&w=760&h=440)](https://x-cmd.com/draw/explore?type=butterfly&t=scale&title=Issues%20opened%20vs%20closed&labels=0-30d,30-60d,60-90d,90-180d,180-360d,360-720d&left=Opened:7,8,2,7,6,7&right=Closed:5,6,2,7,5,6)

## 0. ชื่อของแต่ละข้าง (สำหรับตารางอันดับ)

ค่าเริ่มต้น สองข้างใช้ชื่อแถวชุดเดียวกัน ตารางอันดับที่ปีกซ้ายเป็นการ์ดจอ NVIDIA
และปีกขวาเป็นการ์ดจอ AMD ต้องการ **ชื่อรุ่นสองชื่อที่ต่างกันในแถวเดียว** จึงให้แต่ละ
ข้างมีชื่อของตน

```
https://x-cmd.com/draw?type=butterfly&title=Ladder:%20left%20NVIDIA,%20right%20AMD&llabels=RTX%205090,RTX%204090,RTX%204080&rlabels=RX%207900%20XTX,RX%207800%20XT,RX%209060&left=NVIDIA:3261,2863,2210&right=AMD:2092,1875,1690&w=1100&h=420
```

[![Ladder: left NVIDIA, right AMD](https://x-cmd.com/draw?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)](https://x-cmd.com/draw/explore?type=butterfly&title=Ladder%3A%20left%20NVIDIA%2C%20right%20AMD&llabels=RTX%205090%2CRTX%204090%2CRTX%204080&rlabels=RX%207900%20XTX%2CRX%207800%20XT%2CRX%209060&left=NVIDIA%3A3261%2C2863%2C2210&right=AMD%3A2092%2C1875%2C1690&w=1100&h=420)

พอข้างใดข้างหนึ่งมีชื่อของตนเอง คอลัมน์ป้ายที่ใช้ร่วมกันจะหายไป แต่ละข้างถูกติดป้าย
ที่ขอบด้านนอก ในรูป JSON คือ `left.labels` / `right.labels`

## 1. พารามิเตอร์

| พารามิเตอร์ | ความหมาย | ค่าเริ่มต้น |
|---|---|---|
| `labels=` | หมวด — เป็นแถวเมื่อ `lr` เป็นคอลัมน์เมื่อ `tb` | — |
| `llabels=` | ชื่อแถวของข้าง **ซ้าย** (ตารางอันดับที่แถวหนึ่งเป็นการ์ด NVIDIA กับการ์ด AMD) | `labels` ที่ใช้ร่วม |
| `rlabels=` | ชื่อแถวของข้าง **ขวา** | `labels` ที่ใช้ร่วม |
| `left=` | ชุดแรก: `Name:v,v,v` หรือ `name:v,v;name:v,v` เมื่อจะซ้อน | — |
| `right=` | ชุดที่สอง รูปแบบเดียวกัน | — |
| `line=` | เส้นบนสเกลของตนเอง: `Name:v,v,v` | — |
| `lineside=` | เส้นอยู่ครึ่งไหน: `left` / `right` | `right` |
| `dir=` | `lr` (แท่งไปซ้ายและขวา) หรือ `tb` (แท่งขึ้นและลง) | `lr` |
| `title=` | ชื่อแผนภูมิ | — |
| `unit=` | หน่วย แสดงในคำอธิบายสัญลักษณ์ | — |
| `w=` / `h=` | ขนาดผืนผ้าใบ | 640 × 420 |
| `scheme=` | `dark` / `light` | auto |
| `t=` | ครอบครัวสไตล์: `base` (ค่าเริ่มต้น — โล่ง: ไม่มีราง ไม่มีขีด), `track` (รางจางหลังแท่งแต่ละแท่ง), `grid` (ขีดตั้ง), `scale` (ทั้งคู่) | `base` |
| `d=` | รูป JSON (ด้านล่าง) | — |

**รูป JSON** — สำหรับสิ่งที่รูปแบบสั้นพูดไม่ได้

```text
https://x-cmd.com/draw?type=butterfly&d={"labels":["duckdb","sqlite"],"left":{"name":"peak memory (GB)","values":[0.32,0.04]},"right":{"name":"on disk (GB)","values":[0.37,3.08]},"line":{"name":"report (ms)","values":[536,49178],"side":"right"}}
```

```json
{
  "labels": ["duckdb", "sqlite"],
  "left":  { "name": "peak memory (GB)", "values": [0.32, 0.04] },
  "right": { "name": "on disk (GB)", "values": [0.37, 3.08] },
  "line":  { "name": "report (ms)", "values": [536, 49178], "side": "right" },
  "dir": "lr"
}
```

ข้างที่มีหลายท่อนใช้ `"segments": [{"name": "code", "values": [...]}, …]`
ท่อนซ้อนออกจากศูนย์กลาง

## 2. สี่แบบ

ข้อมูลรูปแบบเดียวครอบทั้งสี่

| แบบ | ขออย่างไร |
|---|---|
| **ธรรมดา** — สองชุดหลังชนหลัง | `left=` + `right=` |
| **ซ้อน** — แต่ละข้างเป็นกองท่อน | `left=code:1,2;comments:3,4` (อัฒภาคคั่นท่อน) |
| **ตั้งขึ้น** — หมวดกลายเป็นคอลัมน์ | `dir=tb` |
| **แท่งเทียบเส้น** — ข้างหนึ่งเป็นเส้น | `line=Name:v,v,v&lineside=right` (และไม่ใส่แท่งของข้างนั้น) |
| **เส้นทับแท่ง** — เส้นมีสเกลของตนเอง | `line=…` พร้อมกับ `left=`/`right=` |

สองข้างใช้ **สเกลเดียว** สำหรับแท่ง นี่คือจุดหมายของรูป ความยาวเทียบกันได้
เส้นได้ **สเกลของตนเอง** เสมอ เพราะหน่วยมักไม่เหมือนกัน

## 3. สี่หน้าตา (`t=`)

รางและชุดขีดเป็น «สิ่งว่าง» ทั้งคู่ ส่วนของรางที่แท่งไปไม่ถึงเป็นสีเทา และขีดไม่มีตัวเลข
ผู้อ่านนึกว่าสีเทาเป็นส่วนของข้อมูล และนึกว่าเส้นเป็นโครงที่ค้างอยู่ ดังนั้น
**ค่าเริ่มต้นจึงโล่ง** มีแค่แท่ง ค่าที่ปลายแท่ง และคำอธิบายสัญลักษณ์

| `t=` | หน้าตา | เมื่อใด |
|---|---|---|
| `base` (ค่าเริ่มต้น) | ไม่มีราง ไม่มีขีด | กรณีปกติ |
| `track` | เติมรางจางหลังแท่งแต่ละแท่ง | เพื่อให้เห็นว่าข้างนี้ไปได้ไกลแค่ไหน |
| `grid` | เติมขีดตั้งทั้งสองข้าง | เพื่อให้เห็นช่วงของสเกล |
| `scale` | ราง + ขีด | หน้าตาเต็มของ «นี่คือไม้บรรทัด» |

ค่าอยู่ที่ปลายแท่งอยู่แล้ว การตัดรางและเส้น **จึงไม่เสียข้อมูล** เหลือแค่แท่งก็ยังอ่านออก

## 4. ในหน้า explore

`/draw/explore?type=butterfly&…` แสดงแผนภูมิและพารามิเตอร์เป็นตารางที่แก้ได้
หนึ่งแถวต่อหนึ่งหมวด หนึ่งคอลัมน์ต่อหนึ่งท่อน เปลี่ยนค่าแล้วแผนภูมิวาดใหม่ URL ตามไป

## 5. กับดัก

- **หน่วยอยู่ที่คำอธิบายสัญลักษณ์ ไม่วางบนแกน** เขียน `left=peak memory (GB):…` ไม่ใช่ `unit=GB` คนที่เห็น «1k» ใต้แกนไม่มีทางรู้ว่านั่นคือเมกะไบต์ คำอธิบายสัญลักษณ์คือที่เดียวที่เขาดู
- **สองข้างใช้สเกลของแท่งร่วมกัน** ถ้าข้างหนึ่งเป็น GB อีกข้างเป็นไบต์ รูปนั้นโกหก แปลงก่อน หรือเอาตัวเลขที่สองไปไว้บนเส้น
- **`+` ใน URL คือช่องว่าง** ชื่อที่ขึ้นต้นด้วยเครื่องหมายบวกต้องเขียนเป็น `%2B`
- **ชื่อคือสิ่งที่ผู้อ่านเอามาเทียบ** `Opened` กับ `Closed` ดีกว่า `ชุด A` กับ `ชุด B`
