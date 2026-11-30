---
x-title: Grafik kuadran — matriks keputusan 2×2
x-desc: 'Referensi cepat x-cmd/draw `type=quadrant`. Keluarga diagram keputusan bisnis: matriks 2×2 (BCG, Eisenhower) dan silang dua sumbu (penentuan prioritas). Parameter: `quadrants=` empat nama sel, `quaddescs=` empat catatan, `quadlabels=` label tambahan per sel, `frame=box|cross`, `xlabel=`/`ylabel=` judul sumbu, `xlow=`/`xhigh=`/`ylow=`/`yhigh=` ujung sumbu, `items=` titik (`name@x,y`, 0..1).'
x-sidebar: grafik kuadran
x-keywords: grafik kuadran, draw, svg, matriks BCG, matriks Eisenhower, matriks keputusan, matriks 2x2, prioritas
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'grafik kuadran draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 01-quadrant'
---

# Grafik kuadran — matriks keputusan 2×2

Dua bingkai, satu jenis grafik.

**Bingkai matriks** (`frame=box`, bawaan bila sel diberikan) — empat
sel berlabel di panel bersudut membulat, dua sumbu berpanah. Matriks pertumbuhan
dan pangsa BCG:

```text
https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matriks BCG](https://x-cmd.com/draw?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=BCG%20growth-share%20matrix&quadrants=Question%20marks%2CStars%2CDogs%2CCash%20cows&quaddescs=High%20growth%20%C2%B7%20low%20share%20%E2%80%94%20double%20down%20or%20walk%20away%3BHigh%20growth%20%C2%B7%20high%20share%20%E2%80%94%20invest%20to%20defend%20share%3BLow%20growth%20%C2%B7%20low%20share%20%E2%80%94%20cut%20or%20divest%2C%20stop%20funding%3BLow%20growth%20%C2%B7%20high%20share%20%E2%80%94%20harvest%20cash%2C%20feed%20the%20core&xlabel=Relative%20market%20share&ylabel=Market%20growth%20rate&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

Matriks mendesak-penting Eisenhower:

```text
https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High
```

[![Matriks Eisenhower](https://x-cmd.com/draw?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)](https://x-cmd.com/draw/explore?type=quadrant&title=Eisenhower%20urgency-importance%20matrix&quadrants=Do%20first%2CSchedule%2CDelegate%2CEliminate&quaddescs=Important%2C%20not%20urgent%20%E2%80%94%20schedule%20fixed%20time%3BImportant%20and%20urgent%20%E2%80%94%20do%20now%2C%20fully%20staffed%3BUrgent%2C%20not%20important%20%E2%80%94%20delegate%20or%20automate%3BNeither%20%E2%80%94%20do%20less%2C%20review%20regularly&xlabel=Importance&ylabel=Urgency&xlow=Low&xhigh=High&ylow=Low&yhigh=High)

**Bingkai silang** (`frame=cross`) — hanya dua sumbu berpanah yang bersilang di
tengah, label di keempat ujung, titik diletakkan menurut koordinat. Pakai saat
tidak ada sel, hanya sumbu dan butir — misalnya mengurutkan inisiatif menurut biaya
terhadap nilai strategis:

```text
https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26
```

[![Penentuan prioritas](https://x-cmd.com/draw?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)](https://x-cmd.com/draw/explore?type=quadrant&frame=cross&title=Initiative%20priority&ylabel=Strategic%20value&xlabel=Cost%20to%20deliver&ylow=Low&yhigh=High&xlow=Low&xhigh=High&items=Platform%20rebuild%400.22%2C0.86%3BAI%20support%400.42%2C0.62%3BChannel%20partnerships%400.72%2C0.44%3BBrand%20campaigns%400.84%2C0.26)

---

## Parameter

| parameter | arti | bawaan |
| --- | --- | --- |
| `quadrants=` | empat nama sel, dipisah koma — **kiri atas, kanan atas, kiri bawah, kanan bawah** | — |
| `quaddescs=` | empat catatan sel, dipisah **titik koma** (urutan sama) | — |
| `quadlabels=` | label tambahan per sel: empat kelompok dipisah `;`, label di dalam kelompok dengan `\|` | — |
| `frame=` | `box` (matriks) atau `cross` (hanya sumbu) | `box` bila ada sel, selain itu `cross` |
| `xlabel=` / `ylabel=` | judul sumbu, digambar di samping ujung positif | — |
| `xlow=` / `xhigh=` | label ujung sumbu mendatar | `低` / `高` |
| `ylow=` / `yhigh=` | label ujung sumbu tegak | `低` / `高` |
| `items=` | titik: `name@x,y`, dipisah titik koma; `x`/`y` bernilai 0..1 | — |
| `d=` | seluruh spesifikasi sebagai JSON | — |
| `title=` | judul grafik | — |

Sel **opsional**: grafik yang hanya punya label sumbu menggambar bingkai silang,
dan yang hanya punya `items=` menggambar sumbu plus titik.

## Bentuk `d=`

```json
{
  "title": "BCG 增长-份额矩阵",
  "xlabel": "相对市场份额", "ylabel": "市场增长率",
  "xlow": "低", "xhigh": "高", "ylow": "低", "yhigh": "高",
  "groups": [
    { "name": "问题业务", "note": "高增长 · 低份额 —— 要么投钱翻盘,要么及时止损" },
    { "name": "明星业务", "note": "高增长 · 高份额 —— 加投资源守住份额" },
    { "name": "瘦狗业务", "note": "低增长 · 低份额 —— 收缩或剥离,别再投钱" },
    { "name": "现金牛", "note": "低增长 · 高份额 —— 收割现金,反哺主业" }
  ],
  "items": [{ "name": "新业务", "x": 0.82, "y": 0.86 }]
}
```

Sel boleh membawa nama, catatan, dan label samping tambahan:

```json
{ "name": "Q3.新市场创新", "note": "新兴市场", "labels": ["新兴市场", "早期采用者"] }
```

---

## Jebakan

- **Urutan sel tetap**: kiri atas, kanan atas, kiri bawah, kanan bawah — urutan saat Anda membacanya. Urutan yang salah bukan galat, hanya grafik yang berbeda.
- **Tepat empat sel bila Anda memberi sel**: kurang atau lebih menghasilkan 400. Tanpa sel sama sekali Anda mendapat bingkai silang (hanya sumbu).
- **`quaddescs=` dipisah titik koma** — catatan sering berisi koma, dan koma dicadangkan untuk nama sel.
- **Koordinat titik adalah 0..1** (0 = ujung rendah sumbu, 1 = ujung tinggi); nilai di luar rentang dijepit, tidak ditolak.
- **Label ujung sumbu bawaan 低/高** — untuk pembaca non-Tionghoa, atur `xlow`/`xhigh`/`ylow`/`yhigh`.
