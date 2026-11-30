---
x-title: แผนภูมิอ้างอิงเจ็ดภาพ — ไปได้ไกลแค่ไหน
x-desc: 'ตัวอย่าง x-cmd/draw: แผนภูมิอ้างอิงสาธารณะเจ็ดภาพ (ตารางอันดับเอเจนต์ เครือข่ายบ้าน ไปป์ไลน์ CI เครือข่ายตัวละคร ภาพประกอบเคลื่อนไหว) ตรวจทีละภาพ — มี URL เมื่อวาดได้ และเหตุผลที่ตรงไปตรงมาเมื่อวาดไม่ได้'
x-sidebar: แผนภูมิอ้างอิง
x-keywords: 'แผนภูมิอ้างอิง, ตารางอันดับเอเจนต์, เครือข่ายบ้าน, ไปป์ไลน์ CI, เครือข่ายตัวละคร, ตัวอย่าง draw, frontierharness'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ตัวอย่าง draw: แผนภูมิอ้างอิง'
      inLanguage: 'th'
      about: 'x-cmd/draw 12-reference-examples'
---

# แผนภูมิอ้างอิงเจ็ดภาพ — ไปได้ไกลแค่ไหน

ทุกครั้งที่เห็นแผนภูมิของคนอื่น เราถามว่าเราวาดอันนั้นได้หรือไม่
หน้านี้ตรวจตัวอย่างสาธารณะเจ็ดรายการทีละรายการ **มี URL เมื่อวาดได้ และเหตุผลที่ตรงไปตรงมาเมื่อวาดไม่ได้**

ตัวอย่างได้แก่ ตารางอันดับเอเจนต์เขียนโค้ดด้วย AI ของ FrontierHarness
เครือข่ายบ้านแนว r/homelab ไปป์ไลน์ CI เครือข่ายตัวละคร และภาพประกอบ SVG
เคลื่อนไหวที่ illos.dev

ข้อมูลด้านล่างเป็นของจริง — ตารางอันดับใช้ผลประเมินที่ FrontierHarness เผยแพร่
เครือข่ายตัวละครใช้ชุดข้อมูลการปรากฏร่วมจากนวนิยาย

## 1. harness ของเอเจนต์เขียนโค้ดด้วย AI

> ตัวอย่าง: frontierharness.org — หนึ่งจุดต่อหนึ่ง harness
> อัตราผ่านเทียบกับต้นทุน

อันนี้คุ้มที่จะลอก เงินอยู่บนแกน x (ต้นทุนมัธยฐานต่องาน) คะแนนอยู่บนแกน y
(อัตราผ่าน) **ทุกจุดมีชื่อ** —
แผนภาพกระจายของตารางอันดับที่ไม่มีชื่ออ่านไม่ออก

```text
https://x-cmd.com/draw?type=scatter&x=3.47,3.28,18.34,2.43,4.58,3.46,4.75,3.65,4.72,1.05,3.24,2.9&y=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&names=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&logx=1&xname=Median%20cost%20per%20task%20%28USD%29&yname=Pass%20rate%20%28%25%29&title=AI%20coding%20agent%20harnesses&w=760
```

[![harness ของเอเจนต์เขียนโค้ดด้วย AI](https://x-cmd.com/draw?type=scatter&x=3.47,3.28,18.34,2.43,4.58,3.46,4.75,3.65,4.72,1.05,3.24,2.9&y=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&names=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&logx=1&xname=Median%20cost%20per%20task%20%28USD%29&yname=Pass%20rate%20%28%25%29&title=AI%20coding%20agent%20harnesses&w=760)](https://x-cmd.com/draw/explore?type=scatter&x=3.47,3.28,18.34,2.43,4.58,3.46,4.75,3.65,4.72,1.05,3.24,2.9&y=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&names=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&logx=1&xname=Median%20cost%20per%20task%20%28USD%29&yname=Pass%20rate%20%28%25%29&title=AI%20coding%20agent%20harnesses&w=760)

พารามิเตอร์ใหม่สองตัวรับแผนภูมินี้ `names=` ตั้งชื่อแต่ละจุด และ `logx=1`
วางแกน x บนมาตราส่วนลอการิทึม (ต้นทุนวิ่งจาก 1 ถึง 18 ดอลลาร์ — บนแกนเชิงเส้น
จุดสิบในสิบสองกองอยู่ที่หนึ่งในสามด้านซ้าย) แกนก็มีชื่อด้วย `xname=` /
`yname=`

## 2. ข้อมูลชุดเดียวกันในฐานะอันดับ

> ตัวอย่าง: ตารางอันดับบนไซต์เดียวกัน — ตารางลำดับ

การกระจายแสดงความสัมพันธ์ อันดับแสดงลำดับ ข้อมูลชุดเดียวกัน คนละหน้า

```text
https://x-cmd.com/draw?type=hbar&labels=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&values=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&title=Pass%20rate%20by%20harness%20%28%25%29&w=760
```

[![อัตราผ่านตาม harness](https://x-cmd.com/draw?type=hbar&labels=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&values=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&title=Pass%20rate%20by%20harness%20%28%25%29&w=760)](https://x-cmd.com/draw/explore?type=hbar&labels=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&values=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&title=Pass%20rate%20by%20harness%20%28%25%29&w=760)

แท่งเรียงตามอัตราผ่าน โดยมีค่าที่ปลาย — ใครนำ อ่านได้ในพริบตา
โดยไม่อ่านตำแหน่งจุด

## 3. เครือข่ายบ้าน

> ตัวอย่าง: Goblinmine/homelab-diagram — แผนภาพเครือข่ายแนว r/homelab

อันนั้นระดับโปสเตอร์ มีแผง ไอคอน ตาราง draw ไปไม่ถึงความหนาแน่นนั้น
แต่**ทอพอโลยี**คืองานที่ถนัด

```text
https://x-cmd.com/draw/arch2?n=inet;ext;Internet;WAN;r0c1&n=router;sec;Router;OpenWrt;r1c1&n=switch;svc;Switch;2.5G;r2c1&n=ap;fe;Wi-Fi%20AP;Wi-Fi%206;r2c3&n=nas;db;NAS;4x12TB;r3c0&n=ha;be;Home%20Assistant;automations;r3c1&n=jelly;fe;Jellyfin;media;r3c2&n=pihole;be;Pi-hole;DNS;r3c3&e=inet;router;WAN&e=router;switch;LAN&e=switch;ap;PoE&e=switch;nas;2.5G&e=switch;ha;2.5G&e=switch;jelly;2.5G&e=switch;pihole;2.5G&b=LAN%20192.168.1.0/24;router%20switch%20nas%20ha%20jelly%20pihole&b=Wi-Fi%20192.168.10.0/24;ap&title=Home%20network&w=760
```

[![เครือข่ายบ้าน](https://x-cmd.com/draw/arch2?n=inet;ext;Internet;WAN;r0c1&n=router;sec;Router;OpenWrt;r1c1&n=switch;svc;Switch;2.5G;r2c1&n=ap;fe;Wi-Fi%20AP;Wi-Fi%206;r2c3&n=nas;db;NAS;4x12TB;r3c0&n=ha;be;Home%20Assistant;automations;r3c1&n=jelly;fe;Jellyfin;media;r3c2&n=pihole;be;Pi-hole;DNS;r3c3&e=inet;router;WAN&e=router;switch;LAN&e=switch;ap;PoE&e=switch;nas;2.5G&e=switch;ha;2.5G&e=switch;jelly;2.5G&e=switch;pihole;2.5G&b=LAN%20192.168.1.0/24;router%20switch%20nas%20ha%20jelly%20pihole&b=Wi-Fi%20192.168.10.0/24;ap&title=Home%20network&w=760)](https://x-cmd.com/draw/explore/arch2?n=inet;ext;Internet;WAN;r0c1&n=router;sec;Router;OpenWrt;r1c1&n=switch;svc;Switch;2.5G;r2c1&n=ap;fe;Wi-Fi%20AP;Wi-Fi%206;r2c3&n=nas;db;NAS;4x12TB;r3c0&n=ha;be;Home%20Assistant;automations;r3c1&n=jelly;fe;Jellyfin;media;r3c2&n=pihole;be;Pi-hole;DNS;r3c3&e=inet;router;WAN&e=router;switch;LAN&e=switch;ap;PoE&e=switch;nas;2.5G&e=switch;ha;2.5G&e=switch;jelly;2.5G&e=switch;pihole;2.5G&b=LAN%20192.168.1.0/24;router%20switch%20nas%20ha%20jelly%20pihole&b=Wi-Fi%20192.168.10.0/24;ap&title=Home%20network&w=760)

เราเตอร์หนึ่ง สวิตช์หนึ่ง บริการสี่ จุดเข้าถึงหนึ่ง ซับเน็ตสองอยู่ในกรอบขอบเขต
คำบนเส้นเชื่อม (2.5G, PoE) เป็นข้อมูลของลิงก์ ไม่ใช่ของตกแต่ง

## 4. ไปป์ไลน์หนึ่งเส้น

> ตัวอย่าง: วิดีโอสั้นที่อธิบายกระบวนการ

แผนภาพกระบวนการพังเมื่อกล่องมากเกินความชัด แผนภาพกระแสของ draw
มีอยู่สามอย่างพอดี สถานะ การตัดสิน จุดจบ

```text
https://x-cmd.com/draw/lifecycle?n=commit;terminal;%E6%8F%90%E4%BA%A4;push%20/%20PR;r0c0&n=lint;state;%E9%9D%99%E6%80%81%E6%A3%80%E6%9F%A5;eslint%20%2B%20tsc;r1c0&n=lintok;decision;%E9%80%9A%E8%BF%87%3F;;r2c0&n=unit;state;%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95;vitest;r2c1&n=unitok;decision;%E9%80%9A%E8%BF%87%3F;;r3c1&n=build;state;%E6%9E%84%E5%BB%BA%E9%95%9C%E5%83%8F;docker%20buildx;r3c2&n=staging;state;%E9%83%A8%E7%BD%B2%20staging;k8s;r4c2&n=gate;decision;%E5%86%92%E7%83%9F%E9%80%9A%E8%BF%87%3F;;r5c2&n=prod;state;%E5%85%A8%E9%87%8F%E5%8F%91%E5%B8%83;canary;r6c2&n=done;terminal;%E4%B8%8A%E7%BA%BF;;r7c2&n=fail;terminal;%E5%A4%B1%E8%B4%A5;%E9%80%9A%E7%9F%A5%E4%BD%9C%E8%80%85;r3c0&e=commit;lint&e=lint;lintok&e=lintok;unit;%E6%98%AF&e=lintok;fail;%E5%90%A6&e=unit;unitok&e=unitok;build;%E6%98%AF&e=unitok;fail;%E5%90%A6&e=build;staging&e=staging;gate&e=gate;prod;%E6%98%AF&e=gate;fail;%E5%90%A6&e=prod;done&title=CI%20%E6%B5%81%E6%B0%B4%E7%BA%BF&w=760
```

[![ไปป์ไลน์ CI](https://x-cmd.com/draw/lifecycle?n=commit;terminal;%E6%8F%90%E4%BA%A4;push%20/%20PR;r0c0&n=lint;state;%E9%9D%99%E6%80%81%E6%A3%80%E6%9F%A5;eslint%20%2B%20tsc;r1c0&n=lintok;decision;%E9%80%9A%E8%BF%87%3F;;r2c0&n=unit;state;%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95;vitest;r2c1&n=unitok;decision;%E9%80%9A%E8%BF%87%3F;;r3c1&n=build;state;%E6%9E%84%E5%BB%BA%E9%95%9C%E5%83%8F;docker%20buildx;r3c2&n=staging;state;%E9%83%A8%E7%BD%B2%20staging;k8s;r4c2&n=gate;decision;%E5%86%92%E7%83%9F%E9%80%9A%E8%BF%87%3F;;r5c2&n=prod;state;%E5%85%A8%E9%87%8F%E5%8F%91%E5%B8%83;canary;r6c2&n=done;terminal;%E4%B8%8A%E7%BA%BF;;r7c2&n=fail;terminal;%E5%A4%B1%E8%B4%A5;%E9%80%9A%E7%9F%A5%E4%BD%9C%E8%80%85;r3c0&e=commit;lint&e=lint;lintok&e=lintok;unit;%E6%98%AF&e=lintok;fail;%E5%90%A6&e=unit;unitok&e=unitok;build;%E6%98%AF&e=unitok;fail;%E5%90%A6&e=build;staging&e=staging;gate&e=gate;prod;%E6%98%AF&e=gate;fail;%E5%90%A6&e=prod;done&title=CI%20%E6%B5%81%E6%B0%B4%E7%BA%BF&w=760)](https://x-cmd.com/draw/explore/lifecycle?n=commit;terminal;%E6%8F%90%E4%BA%A4;push%20/%20PR;r0c0&n=lint;state;%E9%9D%99%E6%80%81%E6%A3%80%E6%9F%A5;eslint%20%2B%20tsc;r1c0&n=lintok;decision;%E9%80%9A%E8%BF%87%3F;;r2c0&n=unit;state;%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95;vitest;r2c1&n=unitok;decision;%E9%80%9A%E8%BF%87%3F;;r3c1&n=build;state;%E6%9E%84%E5%BB%BA%E9%95%9C%E5%83%8F;docker%20buildx;r3c2&n=staging;state;%E9%83%A8%E7%BD%B2%20staging;k8s;r4c2&n=gate;decision;%E5%86%92%E7%83%9F%E9%80%9A%E8%BF%87%3F;;r5c2&n=prod;state;%E5%85%A8%E9%87%8F%E5%8F%91%E5%B8%83;canary;r6c2&n=done;terminal;%E4%B8%8A%E7%BA%BF;;r7c2&n=fail;terminal;%E5%A4%B1%E8%B4%A5;%E9%80%9A%E7%9F%A5%E4%BD%9C%E8%80%85;r3c0&e=commit;lint&e=lint;lintok&e=lintok;unit;%E6%98%AF&e=lintok;fail;%E5%90%A6&e=unit;unitok&e=unitok;build;%E6%98%AF&e=unitok;fail;%E5%90%A6&e=build;staging&e=staging;gate&e=gate;prod;%E6%98%AF&e=gate;fail;%E5%90%A6&e=prod;done&title=CI%20%E6%B5%81%E6%B0%B4%E7%BA%BF&w=760)

ข้าวหลามตัดของการตัดสินมี 是/否 บนเส้นขาออก —
ผู้อ่านไม่ต้องเดาว่าทางไหนเป็นทางไหน

## 5. เครือข่ายตัวละคร

> ตัวอย่าง: กราฟความสัมพันธ์ของตัวละครเกม

อันนี้ผ่านชั้นทับ ECharts (`/draw/echarts?d=…`) —
ชนิดแผนภูมิแกนยังไม่มีกราฟความสัมพันธ์
คนคือตัวละครที่ปรากฏร่วมบ่อยที่สุดในนวนิยาย สีคือตระกูล

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22:%7B%22text%22:%22Game%20of%20Thrones%20%5Cu2014%20who%20meets%20whom%22%7D,%22legend%22:%7B%22data%22:%5B%22Stark%22,%22Lannister%22,%22Targaryen%22%5D,%22bottom%22:6,%22left%22:%22center%22,%22textStyle%22:%7B%22fontSize%22:11%7D%7D,%22series%22:%5B%7B%22type%22:%22graph%22,%22layout%22:%22circular%22,%22roam%22:false,%22left%22:40,%22right%22:40,%22top%22:56,%22bottom%22:44,%22label%22:%7B%22show%22:true,%22fontSize%22:11,%22position%22:%22right%22%7D,%22labelLayout%22:%7B%22moveOverlap%22:%22shiftY%22,%22hideOverlap%22:false%7D,%22edgeSymbol%22:%5B%22none%22,%22none%22%5D,%22edgeLineStyle%22:%7B%22opacity%22:0.45%7D,%22categories%22:%5B%7B%22name%22:%22Stark%22%7D,%7B%22name%22:%22Lannister%22%7D,%7B%22name%22:%22Targaryen%22%7D%5D,%22data%22:%5B%7B%22name%22:%22Tyrion%22,%22symbolSize%22:32,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Jon%22,%22symbolSize%22:28,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Sansa%22,%22symbolSize%22:25,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Jaime%22,%22symbolSize%22:25,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Bran%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Robb%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Cersei%22,%22symbolSize%22:18,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Daenerys%22,%22symbolSize%22:19,%22category%22:%22Targaryen%22%7D%5D,%22links%22:%5B%7B%22source%22:%22Bran%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Jaime%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Sansa%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Cersei%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Tyrion%22%7D%5D%7D%5D%7D&w=760&h=440
```

[![Game of Thrones — ใครพบบ้าง](https://x-cmd.com/draw/echarts?d=%7B%22title%22:%7B%22text%22:%22Game%20of%20Thrones%20%5Cu2014%20who%20meets%20whom%22%7D,%22legend%22:%7B%22data%22:%5B%22Stark%22,%22Lannister%22,%22Targaryen%22%5D,%22bottom%22:6,%22left%22:%22center%22,%22textStyle%22:%7B%22fontSize%22:11%7D%7D,%22series%22:%5B%7B%22type%22:%22graph%22,%22layout%22:%22circular%22,%22roam%22:false,%22left%22:40,%22right%22:40,%22top%22:56,%22bottom%22:44,%22label%22:%7B%22show%22:true,%22fontSize%22:11,%22position%22:%22right%22%7D,%22labelLayout%22:%7B%22moveOverlap%22:%22shiftY%22,%22hideOverlap%22:false%7D,%22edgeSymbol%22:%5B%22none%22,%22none%22%5D,%22edgeLineStyle%22:%7B%22opacity%22:0.45%7D,%22categories%22:%5B%7B%22name%22:%22Stark%22%7D,%7B%22name%22:%22Lannister%22%7D,%7B%22name%22:%22Targaryen%22%7D%5D,%22data%22:%5B%7B%22name%22:%22Tyrion%22,%22symbolSize%22:32,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Jon%22,%22symbolSize%22:28,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Sansa%22,%22symbolSize%22:25,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Jaime%22,%22symbolSize%22:25,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Bran%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Robb%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Cersei%22,%22symbolSize%22:18,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Daenerys%22,%22symbolSize%22:19,%22category%22:%22Targaryen%22%7D%5D,%22links%22:%5B%7B%22source%22:%22Bran%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Jaime%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Sansa%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Cersei%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Tyrion%22%7D%5D%7D%5D%7D&w=760&h=440)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22:%7B%22text%22:%22Game%20of%20Thrones%20%5Cu2014%20who%20meets%20whom%22%7D,%22legend%22:%7B%22data%22:%5B%22Stark%22,%22Lannister%22,%22Targaryen%22%5D,%22bottom%22:6,%22left%22:%22center%22,%22textStyle%22:%7B%22fontSize%22:11%7D%7D,%22series%22:%5B%7B%22type%22:%22graph%22,%22layout%22:%22circular%22,%22roam%22:false,%22left%22:40,%22right%22:40,%22top%22:56,%22bottom%22:44,%22label%22:%7B%22show%22:true,%22fontSize%22:11,%22position%22:%22right%22%7D,%22labelLayout%22:%7B%22moveOverlap%22:%22shiftY%22,%22hideOverlap%22:false%7D,%22edgeSymbol%22:%5B%22none%22,%22none%22%5D,%22edgeLineStyle%22:%7B%22opacity%22:0.45%7D,%22categories%22:%5B%7B%22name%22:%22Stark%22%7D,%7B%22name%22:%22Lannister%22%7D,%7B%22name%22:%22Targaryen%22%7D%5D,%22data%22:%5B%7B%22name%22:%22Tyrion%22,%22symbolSize%22:32,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Jon%22,%22symbolSize%22:28,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Sansa%22,%22symbolSize%22:25,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Jaime%22,%22symbolSize%22:25,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Bran%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Robb%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Cersei%22,%22symbolSize%22:18,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Daenerys%22,%22symbolSize%22:19,%22category%22:%22Targaryen%22%7D%5D,%22links%22:%5B%7B%22source%22:%22Bran%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Jaime%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Sansa%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Cersei%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Tyrion%22%7D%5D%7D%5D%7D&w=760&h=440)

มีแค่แปดคน URL ต้องอยู่ใต้ 2.7KB ไม่เช่นนั้นพร็อกซี Camo ของ GitHub จะตอบ 414
(URL ยิ่งยาว ข้อมูลยิ่งมาก — นั่นคือราคาของ「แผนภูมิคือข้อมูล」)

## 6. ภาพประกอบ SVG เคลื่อนไหว — ไม่ใช่หน้าที่เราจะวาด

> ตัวอย่าง: illos.dev — ภาพประกอบเคลื่อนไหวสำหรับไซต์ผลิตภัณฑ์ (สไตล์ Shader,
> HUD, Isometric และ Interface)

นั่นไม่ใช่งานของ draw draw วาด**แผนภูมิ** ได้แก่ ข้อมูล การเปรียบเทียบ
ความสัมพันธ์ กระบวนการ illos วาด**ภาพประกอบ** ได้แก่ อารมณ์ ของตกแต่ง แบรนด์
ทั้งคู่เป็น「กราฟิก SVG」 แต่อันหนึ่งต้องแก้ได้ —
เปลี่ยนตัวเลขแล้วแผนภูมิเปลี่ยน — อีกอันแค่ต้องดูดี
การบังคับให้แผนภูมิแสร้งเป็นภาพประกอบไม่ทำให้ฝ่ายใดพอใจ

---

## หน้านี้มีไว้เพื่ออะไร

- **ตัวอย่างคือคำถาม ไม่ใช่สไตล์ให้ลอก** 「ตารางอันดับเอเจนต์」เป็นคำถามที่ draw
  ตอบได้ 「เครือข่ายตัวละคร」ต้องใช้ ECharts 「ภาพประกอบเคลื่อนไหว」ไม่ใช่คำถามของ
  draw เลย — แยกก่อนว่ากำลังดูชนิดไหน

- **ข้อมูลอยู่ในลิงก์** แผนภูมิทุกภาพที่นี่เป็น URL ที่วางลง issue ได้
  และตัวเลขแก้ได้ — เปลี่ยนหนึ่งค่า แผนภูมิก็เปลี่ยน

- **ข้อมูลจริงจึงโน้มน้าว** ตารางอันดับใช้ผลประเมินที่เผยแพร่
  ตัวละครมาจากนวนิยาย — แผนภูมิจากข้อมูลสมมติดูดีกว่าแผนภูมิจากข้อเท็จจริงเสมอ
