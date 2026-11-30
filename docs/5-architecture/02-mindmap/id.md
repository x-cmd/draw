---
x-title: Peta pikiran — pohon jalur, empat bentuk
x-desc: 'Peta pikiran x-cmd/draw (`/draw/mindmap`). Pohon ditulis sebagai jalur yang dipisah garis miring; induk disimpulkan mesin. Parameter: `n=` jalur (`root/branch/leaf`), `style=` (organic/tree/radial/bubble), `t=`, `title=`, `w=/h=`.'
x-sidebar: peta pikiran
x-keywords: peta pikiran, 思维导图, draw, svg, diagram pohon, peta jalan, peta fitur
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'peta pikiran draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 02-mindmap'
---

# Peta pikiran — pohon jalur, empat bentuk

Pohon ditulis sebagai jalur yang dipisah garis miring. Mesin menghitung induk yang dipakai bersama dan menatanya — dalam satu dari empat bentuk.

## Contoh (yang terlihat adalah yang URL berikan; klik untuk menjelajah)

### Peta fitur

```text
https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560
```

[![peta fitur draw](https://x-cmd.com/draw/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)](https://x-cmd.com/draw/explore/mindmap?n=draw/Charts/Pie&n=draw/Charts/Bar%20and%20Line&n=draw/Charts/Sankey&n=draw/Arch/Archmap&n=draw/Arch/Mindmap&n=draw/Ecosystem/Skill&n=draw/Ecosystem/Data%20link&w=560)

### Pohon yang sama sebagai daftar (`style=tree`)

```text
https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560
```

[![daftar peluncuran](https://x-cmd.com/draw/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Launch/Legal/Privacy%20check&n=Launch/Eng/Tests&n=Launch/Eng/Perf&n=Launch/Docs/Changelog&n=Launch/Docs/Post%20copy&style=tree&title=Launch%20checklist&w=560)

### Bentang sebagai peta radial (`style=radial`)

```text
https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560
```

[![penyedia dan agen AI](https://x-cmd.com/draw/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)](https://x-cmd.com/draw/explore/mindmap?n=AI/Providers/OpenAI&n=AI/Providers/Anthropic&n=AI/Open/DeepSeek&n=AI/Agents/Claude%20Code&n=AI/Agents/Codex&style=radial&w=560)

### Peta dengan banyak label pendek (`style=bubble`)

```text
https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560
```

[![peta produk](https://x-cmd.com/draw/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)](https://x-cmd.com/draw/explore/mindmap?n=Product/Features/Speed&n=Product/Features/Privacy&n=Product/Features/Integrations&n=Product/Markets/EU&n=Product/Markets/US&n=Product/Pricing/Free&n=Product/Pricing/Pro&style=bubble&title=Product%20map&w=560)

## 1. Parameter

| parameter | arti | bawaan |
|---|---|---|
| `n=` | satu jalur per daun: `root/branch/leaf` — ulang untuk tiap daun | — |
| `style=` | bentuk: `organic`, `tree`, `radial`, atau `bubble` | `organic` |
| `t=` | kulit (keluarga warna) | — |
| `title=` | judul diagram | — |
| `w=` / `h=` | lebar / tinggi minimum | ukuran alami |
| `v=` | membekukan jawaban pada suatu versi | yang terbaru |

## 2. Cara menulis pohon

Satu `n=` per daun, dipisah garis miring:

```
n=Launch/Eng/Tests
n=Launch/Eng/Perf
n=Launch/Docs/Changelog
```

Jalur yang berbagi awalan berbagi induk. **Induk tidak pernah ditulis** — `Launch` dan `Launch/Eng` disimpulkan, lalu mesin mengurutkannya menurut jumlah anak.

Sebuah daun juga boleh memuat `/` sendiri bila label yang tampil harus berbeda dari jalur — itulah satu-satunya kasus di mana jalur bukan pohonnya.

## 3. Empat bentuk

| `style=` | tampilannya | dipakai untuk |
|---|---|---|
| `organic` | cabang menyebar dari akar di kiri | peta fitur, bentang |
| `tree` | pohon dari atas ke bawah, induk di atas anak | daftar periksa, kerangka |
| `radial` | akar di tengah, cabang memancar | taksonomi, peta pikiran |
| `bubble` | kapsul membulat, tersusun rapat | banyak label pendek |

## 4. Jebakan

- **Akar butuh cabang** — satu jalur tanpa kedalaman menjadi 400; pohon butuh sedikitnya dua tingkat.
- **Jalur adalah seluruh masukan**: simpul yang tidak berbagi awalan dengan jalur lain menjadi akar kedua, dan itu jarang yang dimaksud.
- **`style=` bukan tema** — ia mengubah tata letak. Warna datang dari `t=`.
- **Urutan tidak berpengaruh** — mesin mengurutkan menurut ukuran subpohon, bukan menurut urutan penulisan jalur.
