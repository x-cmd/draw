---
x-title: Kompas empat panah — label yang memancar keluar
x-desc: 'Referensi singkat x-cmd/draw `type=compass`. Satu titik pusat dengan empat panah berlabel (atas / kanan / bawah / kiri) — diagram bisnis keluarga kuadran yang lain, di samping matriks 2×2. Parameter: `up=`, `right=`, `down=`, `left=` (masing-masing `label` atau `label:note`), `center=`, `title=`.'
x-sidebar: grafik kompas
x-keywords: 'grafik kompas, empat panah, draw, svg, keputusan bisnis, compass chart'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'grafik kompas draw'
      inLanguage: 'id'
      about: 'x-cmd/draw grafik kompas'
---

# Kompas empat panah — label yang memancar keluar

```text
https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources
```

[![Grafik kompas](https://x-cmd.com/draw?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)](https://x-cmd.com/draw/explore?type=compass&title=Four%20options%20for%20a%20business%20unit&center=Core%20business&up=Invest%3A%20grow%20share&right=Hold%3A%20protect%20cash&down=Shrink%3A%20cut%20cost&left=Exit%3A%20free%20resources)

Satu titik di tengah, empat panah ke luar (atas / kanan / bawah / kiri), masing-masing membawa label. Grafik kuadran memotong bidang menjadi empat wilayah, yang ini mengirim empat panah dari tengah — satu keluarga, bentuk lain.

Pemakaian bisnis: empat pilihan untuk sebuah unit bisnis (investasi, tahan, pangkas, keluar), unit itu sendiri di tengah.

---

## Parameter

| parameter | arti | bawaan |
| --- | --- | --- |
| `up=` / `right=` / `down=` / `left=` | label arah itu; `label:note` untuk baris kedua | — |
| `center=` | kata di tengah | — |
| `title=` | judul grafik | — |
| `d=` | seluruh spesifikasi sebagai JSON | — |

Arah yang tidak berisi apa-apa tidak digambar.

## Bentuk `d=`

```json
{
  "title": "业务单元的四个选项",
  "center": "核心业务",
  "up": { "label": "加大投入", "note": "抢份额" },
  "right": { "label": "维持现状", "note": "守现金流" },
  "down": { "label": "收缩规模", "note": "降成本" },
  "left": { "label": "退出市场", "note": "腾资源" }
}
```

---

## Jebakan

- **Paling sedikit satu arah** — kompas kosong menghasilkan 400.
- **`up=Self:from within`** — titik dua memisahkan label dari catatan; titik dua di dalam label tidak mungkin.
- **Bukan kuadran**: kuadran memotong bidang menjadi empat wilayah sepanjang dua sumbu, kompas mengirim empat panah dari satu pusat.
