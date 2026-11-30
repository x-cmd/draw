---
x-title: 'Diagram kasus penggunaan — siapa yang memakai, dan untuk apa'
x-desc: 'Diagram kasus penggunaan x-cmd/draw (`/draw/uc`). Aktor berupa figur tongkat, kasus penggunaan berupa oval, batas sistem, dan dependensi `<<include>>` / `<<extend>>`. Parameter: `n=` elemen (`id;actor|label` atau `id;uc|label`), `e=` asosiasi, `b=` batas, `title=`, `w=/h=`.'
x-sidebar: diagram kasus penggunaan
x-keywords: 'diagram kasus penggunaan, draw, svg, uml, aktor, batas sistem'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram kasus penggunaan draw'
      inLanguage: 'id'
      about: 'x-cmd/draw 03-uc'
---

# Diagram kasus penggunaan — siapa yang memakai, dan untuk apa

Aktor di kiri sebagai figur tongkat, kasus penggunaan di kanan sebagai oval, sistemnya sendiri dikotaki di sekelilingnya.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![Untuk apa draw](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parameter

| parameter | arti | bawaan |
| --- | --- | --- |
| `n=` | sebuah elemen: `id;actor\|label[;sub]` atau `id;uc\|label[;sub]` | — |
| `e=` | sebuah asosiasi: `from;to[;label]` | — |
| `b=` | batas sistem: `label;id id …` | — |
| `actors=` | letakkan aktor di kanan, bukan di kiri | `left` |
| `title=` | judul diagram | — |
| `w=` / `h=` | ukuran kanvas | ukuran alami |
| `v=` | bekukan respons pada suatu versi | terbaru |

## 2. Cara menggambarnya

- **Aktor** adalah figur tongkat dalam satu kolom; **kasus penggunaan** adalah oval di kolomnya sendiri. `actors=right` menukar kedua sisi.
- **Asosiasi bersifat ortogonal** — keluar dari aktor, menyusuri celah di antara dua kolom, lalu masuk ke oval, sehingga satu aktor yang menjangkau beberapa kasus penggunaan tidak pernah menggambar di atas oval.
- **Asosiasi** adalah garis biasa. Label `<<include>>` atau `<<extend>>` mengubahnya menjadi dependensi putus-putus — cara UML mengatakan "kasus penggunaan ini selalu membutuhkan yang itu".
- **Batas sistem** (`b=`) adalah kotak putus-putus di sekeliling kasus penggunaan.

## 3. Jebakan

- **Jenisnya `actor` atau `uc`** — yang lain menghasilkan 400.
- **Batas hanya membingkai kasus penggunaan** — memasukkan aktor ke dalamnya menggambar kotak di sekeliling aktor juga.
- **Kasus penggunaan ditumpuk dalam satu kolom** — urutan di URL adalah urutan dari atas.
- **`+` di dalam label harus dikodekan** (`%2B`), seperti di tempat lain.
