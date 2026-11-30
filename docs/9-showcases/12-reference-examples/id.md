---
x-title: Tujuh grafik acuan — seberapa jauh kita sampai
x-desc: 'Contoh x-cmd/draw: tujuh grafik acuan publik (papan peringkat agen, jaringan rumah, alur CI, jaringan tokoh, ilustrasi animasi) diperiksa satu per satu — URL bila kita bisa, alasan yang jujur bila tidak.'
x-sidebar: grafik acuan
x-keywords: 'grafik acuan, papan peringkat agen, jaringan rumah, alur CI, jaringan tokoh, contoh draw, frontierharness'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Contoh draw: grafik acuan'
      inLanguage: 'id'
      about: 'x-cmd/draw 12-reference-examples'
---

# Tujuh grafik acuan — seberapa jauh kita sampai

Setiap kali melihat grafik orang lain, kami bertanya: bisakah kami menggambar
itu? Halaman ini memeriksa tujuh acuan publik satu per satu: **URL bila kami bisa, alasan yang jujur bila tidak**.

Acuannya: papan peringkat agen pemrograman AI dari FrontierHarness, jaringan
rumah bergaya r/homelab, alur CI, jaringan tokoh, dan ilustrasi SVG animasi di
illos.dev.

Data di bawah ini nyata — papan peringkat memakai hasil evaluasi yang
diterbitkan FrontierHarness, jaringan tokoh memakai himpunan data kemunculan
bersama dari novel.

## 1. Harness agen pemrograman AI

> Acuan: frontierharness.org — satu titik per harness, tingkat lulus terhadap
> biaya.

Yang ini layak ditiru: uang di sumbu x (biaya median per tugas), nilai di
sumbu y (tingkat lulus). **Setiap titik membawa namanya** — sebaran papan
peringkat tidak terbaca tanpa nama.

```text
https://x-cmd.com/draw?type=scatter&x=3.47,3.28,18.34,2.43,4.58,3.46,4.75,3.65,4.72,1.05,3.24,2.9&y=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&names=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&logx=1&xname=Median%20cost%20per%20task%20%28USD%29&yname=Pass%20rate%20%28%25%29&title=AI%20coding%20agent%20harnesses&w=760
```

[![Harness agen pemrograman AI](https://x-cmd.com/draw?type=scatter&x=3.47,3.28,18.34,2.43,4.58,3.46,4.75,3.65,4.72,1.05,3.24,2.9&y=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&names=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&logx=1&xname=Median%20cost%20per%20task%20%28USD%29&yname=Pass%20rate%20%28%25%29&title=AI%20coding%20agent%20harnesses&w=760)](https://x-cmd.com/draw/explore?type=scatter&x=3.47,3.28,18.34,2.43,4.58,3.46,4.75,3.65,4.72,1.05,3.24,2.9&y=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&names=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&logx=1&xname=Median%20cost%20per%20task%20%28USD%29&yname=Pass%20rate%20%28%25%29&title=AI%20coding%20agent%20harnesses&w=760)

Dua parameter baru menopang grafik ini: `names=` menamai tiap titik, dan
`logx=1` menaruh sumbu x pada skala log (biaya berjalan dari 1 sampai 18 dolar
— pada sumbu linear sepuluh dari dua belas titik menumpuk di sepertiga kiri).
Sumbu juga punya nama: `xname=` / `yname=`.

## 2. Data yang sama sebagai peringkat

> Acuan: papan peringkat di situs yang sama — tabel urutan.

Sebaran menunjukkan hubungan, peringkat menunjukkan urutan. Data yang sama,
wajah lain:

```text
https://x-cmd.com/draw?type=hbar&labels=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&values=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&title=Pass%20rate%20by%20harness%20%28%25%29&w=760
```

[![Tingkat lulus menurut harness](https://x-cmd.com/draw?type=hbar&labels=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&values=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&title=Pass%20rate%20by%20harness%20%28%25%29&w=760)](https://x-cmd.com/draw/explore?type=hbar&labels=codex,dsh-creator,claude-code,pi-responses,dsh-ptc,dsh-standard,oh-my-pi,kimi-code,dsh-minimal,exo,opencode,hermes&values=66.7,63.3,63.3,60.0,60.0,60.0,56.7,56.7,56.7,53.3,50.0,50.0&title=Pass%20rate%20by%20harness%20%28%25%29&w=760)

Batang diurutkan menurut tingkat lulus dengan nilai di ujung — siapa yang di
depan terbaca sekilas, tanpa membaca posisi titik.

## 3. Jaringan rumah

> Acuan: Goblinmine/homelab-diagram — diagram jaringan bergaya r/homelab.

Yang itu setara poster: panel, ikon, tabel. draw tidak mencapai kepadatan itu,
tetapi **topologi** adalah keahliannya:

```text
https://x-cmd.com/draw/arch2?n=inet;ext;Internet;WAN;r0c1&n=router;sec;Router;OpenWrt;r1c1&n=switch;svc;Switch;2.5G;r2c1&n=ap;fe;Wi-Fi%20AP;Wi-Fi%206;r2c3&n=nas;db;NAS;4x12TB;r3c0&n=ha;be;Home%20Assistant;automations;r3c1&n=jelly;fe;Jellyfin;media;r3c2&n=pihole;be;Pi-hole;DNS;r3c3&e=inet;router;WAN&e=router;switch;LAN&e=switch;ap;PoE&e=switch;nas;2.5G&e=switch;ha;2.5G&e=switch;jelly;2.5G&e=switch;pihole;2.5G&b=LAN%20192.168.1.0/24;router%20switch%20nas%20ha%20jelly%20pihole&b=Wi-Fi%20192.168.10.0/24;ap&title=Home%20network&w=760
```

[![Jaringan rumah](https://x-cmd.com/draw/arch2?n=inet;ext;Internet;WAN;r0c1&n=router;sec;Router;OpenWrt;r1c1&n=switch;svc;Switch;2.5G;r2c1&n=ap;fe;Wi-Fi%20AP;Wi-Fi%206;r2c3&n=nas;db;NAS;4x12TB;r3c0&n=ha;be;Home%20Assistant;automations;r3c1&n=jelly;fe;Jellyfin;media;r3c2&n=pihole;be;Pi-hole;DNS;r3c3&e=inet;router;WAN&e=router;switch;LAN&e=switch;ap;PoE&e=switch;nas;2.5G&e=switch;ha;2.5G&e=switch;jelly;2.5G&e=switch;pihole;2.5G&b=LAN%20192.168.1.0/24;router%20switch%20nas%20ha%20jelly%20pihole&b=Wi-Fi%20192.168.10.0/24;ap&title=Home%20network&w=760)](https://x-cmd.com/draw/explore/arch2?n=inet;ext;Internet;WAN;r0c1&n=router;sec;Router;OpenWrt;r1c1&n=switch;svc;Switch;2.5G;r2c1&n=ap;fe;Wi-Fi%20AP;Wi-Fi%206;r2c3&n=nas;db;NAS;4x12TB;r3c0&n=ha;be;Home%20Assistant;automations;r3c1&n=jelly;fe;Jellyfin;media;r3c2&n=pihole;be;Pi-hole;DNS;r3c3&e=inet;router;WAN&e=router;switch;LAN&e=switch;ap;PoE&e=switch;nas;2.5G&e=switch;ha;2.5G&e=switch;jelly;2.5G&e=switch;pihole;2.5G&b=LAN%20192.168.1.0/24;router%20switch%20nas%20ha%20jelly%20pihole&b=Wi-Fi%20192.168.10.0/24;ap&title=Home%20network&w=760)

Satu router, satu switch, empat layanan, dan satu titik akses; dua subnet
dalam bingkai batas. Kata pada sisi (2.5G, PoE) adalah informasi tentang
tautan, bukan hiasan.

## 4. Satu alur

> Acuan: video pendek yang menjelaskan sebuah proses.

Diagram proses keliru ketika kotak lebih banyak daripada kejelasan. Diagram
alur draw punya tepat tiga hal: keadaan, keputusan, terminal:

```text
https://x-cmd.com/draw/lifecycle?n=commit;terminal;%E6%8F%90%E4%BA%A4;push%20/%20PR;r0c0&n=lint;state;%E9%9D%99%E6%80%81%E6%A3%80%E6%9F%A5;eslint%20%2B%20tsc;r1c0&n=lintok;decision;%E9%80%9A%E8%BF%87%3F;;r2c0&n=unit;state;%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95;vitest;r2c1&n=unitok;decision;%E9%80%9A%E8%BF%87%3F;;r3c1&n=build;state;%E6%9E%84%E5%BB%BA%E9%95%9C%E5%83%8F;docker%20buildx;r3c2&n=staging;state;%E9%83%A8%E7%BD%B2%20staging;k8s;r4c2&n=gate;decision;%E5%86%92%E7%83%9F%E9%80%9A%E8%BF%87%3F;;r5c2&n=prod;state;%E5%85%A8%E9%87%8F%E5%8F%91%E5%B8%83;canary;r6c2&n=done;terminal;%E4%B8%8A%E7%BA%BF;;r7c2&n=fail;terminal;%E5%A4%B1%E8%B4%A5;%E9%80%9A%E7%9F%A5%E4%BD%9C%E8%80%85;r3c0&e=commit;lint&e=lint;lintok&e=lintok;unit;%E6%98%AF&e=lintok;fail;%E5%90%A6&e=unit;unitok&e=unitok;build;%E6%98%AF&e=unitok;fail;%E5%90%A6&e=build;staging&e=staging;gate&e=gate;prod;%E6%98%AF&e=gate;fail;%E5%90%A6&e=prod;done&title=CI%20%E6%B5%81%E6%B0%B4%E7%BA%BF&w=760
```

[![Alur CI](https://x-cmd.com/draw/lifecycle?n=commit;terminal;%E6%8F%90%E4%BA%A4;push%20/%20PR;r0c0&n=lint;state;%E9%9D%99%E6%80%81%E6%A3%80%E6%9F%A5;eslint%20%2B%20tsc;r1c0&n=lintok;decision;%E9%80%9A%E8%BF%87%3F;;r2c0&n=unit;state;%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95;vitest;r2c1&n=unitok;decision;%E9%80%9A%E8%BF%87%3F;;r3c1&n=build;state;%E6%9E%84%E5%BB%BA%E9%95%9C%E5%83%8F;docker%20buildx;r3c2&n=staging;state;%E9%83%A8%E7%BD%B2%20staging;k8s;r4c2&n=gate;decision;%E5%86%92%E7%83%9F%E9%80%9A%E8%BF%87%3F;;r5c2&n=prod;state;%E5%85%A8%E9%87%8F%E5%8F%91%E5%B8%83;canary;r6c2&n=done;terminal;%E4%B8%8A%E7%BA%BF;;r7c2&n=fail;terminal;%E5%A4%B1%E8%B4%A5;%E9%80%9A%E7%9F%A5%E4%BD%9C%E8%80%85;r3c0&e=commit;lint&e=lint;lintok&e=lintok;unit;%E6%98%AF&e=lintok;fail;%E5%90%A6&e=unit;unitok&e=unitok;build;%E6%98%AF&e=unitok;fail;%E5%90%A6&e=build;staging&e=staging;gate&e=gate;prod;%E6%98%AF&e=gate;fail;%E5%90%A6&e=prod;done&title=CI%20%E6%B5%81%E6%B0%B4%E7%BA%BF&w=760)](https://x-cmd.com/draw/explore/lifecycle?n=commit;terminal;%E6%8F%90%E4%BA%A4;push%20/%20PR;r0c0&n=lint;state;%E9%9D%99%E6%80%81%E6%A3%80%E6%9F%A5;eslint%20%2B%20tsc;r1c0&n=lintok;decision;%E9%80%9A%E8%BF%87%3F;;r2c0&n=unit;state;%E5%8D%95%E5%85%83%E6%B5%8B%E8%AF%95;vitest;r2c1&n=unitok;decision;%E9%80%9A%E8%BF%87%3F;;r3c1&n=build;state;%E6%9E%84%E5%BB%BA%E9%95%9C%E5%83%8F;docker%20buildx;r3c2&n=staging;state;%E9%83%A8%E7%BD%B2%20staging;k8s;r4c2&n=gate;decision;%E5%86%92%E7%83%9F%E9%80%9A%E8%BF%87%3F;;r5c2&n=prod;state;%E5%85%A8%E9%87%8F%E5%8F%91%E5%B8%83;canary;r6c2&n=done;terminal;%E4%B8%8A%E7%BA%BF;;r7c2&n=fail;terminal;%E5%A4%B1%E8%B4%A5;%E9%80%9A%E7%9F%A5%E4%BD%9C%E8%80%85;r3c0&e=commit;lint&e=lint;lintok&e=lintok;unit;%E6%98%AF&e=lintok;fail;%E5%90%A6&e=unit;unitok&e=unitok;build;%E6%98%AF&e=unitok;fail;%E5%90%A6&e=build;staging&e=staging;gate&e=gate;prod;%E6%98%AF&e=gate;fail;%E5%90%A6&e=prod;done&title=CI%20%E6%B5%81%E6%B0%B4%E7%BA%BF&w=760)

Belah ketupat keputusan membawa 是/否 pada sisi keluarnya — pembaca tidak perlu
menebak jalan yang mana.

## 5. Jaringan tokoh

> Acuan: graf hubungan tokoh permainan.

Yang ini lewat lapisan ECharts (`/draw/echarts?d=…`) — jenis grafik inti belum
punya graf hubungan. Orang-orangnya adalah tokoh yang paling sering muncul
bersama dalam novel; warnanya adalah wangsa mereka:

```text
https://x-cmd.com/draw/echarts?d=%7B%22title%22:%7B%22text%22:%22Game%20of%20Thrones%20%5Cu2014%20who%20meets%20whom%22%7D,%22legend%22:%7B%22data%22:%5B%22Stark%22,%22Lannister%22,%22Targaryen%22%5D,%22bottom%22:6,%22left%22:%22center%22,%22textStyle%22:%7B%22fontSize%22:11%7D%7D,%22series%22:%5B%7B%22type%22:%22graph%22,%22layout%22:%22circular%22,%22roam%22:false,%22left%22:40,%22right%22:40,%22top%22:56,%22bottom%22:44,%22label%22:%7B%22show%22:true,%22fontSize%22:11,%22position%22:%22right%22%7D,%22labelLayout%22:%7B%22moveOverlap%22:%22shiftY%22,%22hideOverlap%22:false%7D,%22edgeSymbol%22:%5B%22none%22,%22none%22%5D,%22edgeLineStyle%22:%7B%22opacity%22:0.45%7D,%22categories%22:%5B%7B%22name%22:%22Stark%22%7D,%7B%22name%22:%22Lannister%22%7D,%7B%22name%22:%22Targaryen%22%7D%5D,%22data%22:%5B%7B%22name%22:%22Tyrion%22,%22symbolSize%22:32,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Jon%22,%22symbolSize%22:28,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Sansa%22,%22symbolSize%22:25,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Jaime%22,%22symbolSize%22:25,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Bran%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Robb%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Cersei%22,%22symbolSize%22:18,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Daenerys%22,%22symbolSize%22:19,%22category%22:%22Targaryen%22%7D%5D,%22links%22:%5B%7B%22source%22:%22Bran%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Jaime%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Sansa%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Cersei%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Tyrion%22%7D%5D%7D%5D%7D&w=760&h=440
```

[![Game of Thrones — siapa bertemu siapa](https://x-cmd.com/draw/echarts?d=%7B%22title%22:%7B%22text%22:%22Game%20of%20Thrones%20%5Cu2014%20who%20meets%20whom%22%7D,%22legend%22:%7B%22data%22:%5B%22Stark%22,%22Lannister%22,%22Targaryen%22%5D,%22bottom%22:6,%22left%22:%22center%22,%22textStyle%22:%7B%22fontSize%22:11%7D%7D,%22series%22:%5B%7B%22type%22:%22graph%22,%22layout%22:%22circular%22,%22roam%22:false,%22left%22:40,%22right%22:40,%22top%22:56,%22bottom%22:44,%22label%22:%7B%22show%22:true,%22fontSize%22:11,%22position%22:%22right%22%7D,%22labelLayout%22:%7B%22moveOverlap%22:%22shiftY%22,%22hideOverlap%22:false%7D,%22edgeSymbol%22:%5B%22none%22,%22none%22%5D,%22edgeLineStyle%22:%7B%22opacity%22:0.45%7D,%22categories%22:%5B%7B%22name%22:%22Stark%22%7D,%7B%22name%22:%22Lannister%22%7D,%7B%22name%22:%22Targaryen%22%7D%5D,%22data%22:%5B%7B%22name%22:%22Tyrion%22,%22symbolSize%22:32,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Jon%22,%22symbolSize%22:28,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Sansa%22,%22symbolSize%22:25,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Jaime%22,%22symbolSize%22:25,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Bran%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Robb%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Cersei%22,%22symbolSize%22:18,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Daenerys%22,%22symbolSize%22:19,%22category%22:%22Targaryen%22%7D%5D,%22links%22:%5B%7B%22source%22:%22Bran%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Jaime%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Sansa%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Cersei%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Tyrion%22%7D%5D%7D%5D%7D&w=760&h=440)](https://x-cmd.com/draw/explore/echarts?d=%7B%22title%22:%7B%22text%22:%22Game%20of%20Thrones%20%5Cu2014%20who%20meets%20whom%22%7D,%22legend%22:%7B%22data%22:%5B%22Stark%22,%22Lannister%22,%22Targaryen%22%5D,%22bottom%22:6,%22left%22:%22center%22,%22textStyle%22:%7B%22fontSize%22:11%7D%7D,%22series%22:%5B%7B%22type%22:%22graph%22,%22layout%22:%22circular%22,%22roam%22:false,%22left%22:40,%22right%22:40,%22top%22:56,%22bottom%22:44,%22label%22:%7B%22show%22:true,%22fontSize%22:11,%22position%22:%22right%22%7D,%22labelLayout%22:%7B%22moveOverlap%22:%22shiftY%22,%22hideOverlap%22:false%7D,%22edgeSymbol%22:%5B%22none%22,%22none%22%5D,%22edgeLineStyle%22:%7B%22opacity%22:0.45%7D,%22categories%22:%5B%7B%22name%22:%22Stark%22%7D,%7B%22name%22:%22Lannister%22%7D,%7B%22name%22:%22Targaryen%22%7D%5D,%22data%22:%5B%7B%22name%22:%22Tyrion%22,%22symbolSize%22:32,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Jon%22,%22symbolSize%22:28,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Sansa%22,%22symbolSize%22:25,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Jaime%22,%22symbolSize%22:25,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Bran%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Robb%22,%22symbolSize%22:24,%22category%22:%22Stark%22%7D,%7B%22name%22:%22Cersei%22,%22symbolSize%22:18,%22category%22:%22Lannister%22%7D,%7B%22name%22:%22Daenerys%22,%22symbolSize%22:19,%22category%22:%22Targaryen%22%7D%5D,%22links%22:%5B%7B%22source%22:%22Bran%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Cersei%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Jaime%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Sansa%22%7D,%7B%22source%22:%22Robb%22,%22target%22:%22Tyrion%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Bran%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Cersei%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jaime%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Jon%22%7D,%7B%22source%22:%22Sansa%22,%22target%22:%22Tyrion%22%7D%5D%7D%5D%7D&w=760&h=440)

Hanya delapan: URL harus tetap di bawah 2.7KB atau proksi Camo GitHub menjawab
414 (makin panjang URL, makin banyak data yang dibawanya — itulah harga dari
«grafik adalah datanya»).

## 6. Ilustrasi SVG animasi — bukan bagian kita untuk menggambar

> Acuan: illos.dev — ilustrasi animasi untuk situs produk (gaya Shader, HUD,
> Isometric, dan Interface).

Itu bukan pekerjaan draw. draw menggambar **grafik**: data, perbandingan,
hubungan, proses. illos menggambar **ilustrasi**: suasana, hiasan, merek.
Keduanya «grafis SVG», tetapi yang satu harus tetap dapat diubah — ubah
angkanya dan grafiknya berubah — dan yang lain hanya harus tampak bagus.
Memaksa grafik menyamar sebagai ilustrasi tidak memuaskan keduanya.

---

## Untuk apa halaman ini

- **Acuan adalah pertanyaan, bukan gaya yang ditiru.** «Papan peringkat agen»
  adalah pertanyaan yang dapat dijawab draw; «jaringan tokoh» butuh ECharts;
  «ilustrasi animasi» sama sekali bukan pertanyaan draw — tentukan dulu jenis
  yang sedang dilihat.

- **Data tinggal di tautan.** Setiap grafik di sini adalah URL yang dapat
  ditempel ke issue, dan angkanya dapat diubah — ubah satu dan grafiknya
  berubah.

- **Data nyata yang meyakinkan.** Papan peringkat memakai hasil evaluasi yang
  diterbitkan, tokohnya berasal dari novel — grafik dari data mainan selalu
  tampak lebih bagus daripada grafik dari fakta.
