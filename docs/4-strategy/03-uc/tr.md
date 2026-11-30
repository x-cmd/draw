---
x-title: 'Kullanım senaryosu diyagramı — kim kullanır, ne için'
x-desc: 'x-cmd/draw kullanım senaryosu diyagramı (`/draw/uc`). Çöp adam aktörler, oval senaryolar, bir sistem sınırı ve `<<include>>` / `<<extend>>` bağımlılıkları. Parametreler: `n=` öğe (`id;actor|label` ya da `id;uc|label`), `e=` ilişki, `b=` sınır, `title=`, `w=/h=`.'
x-sidebar: kullanım senaryosu diyagramı
x-keywords: 'kullanım senaryosu, draw, svg, uml, aktör, sistem sınırı'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw kullanım senaryosu diyagramı'
      inLanguage: 'tr'
      about: 'x-cmd/draw 03-uc'
---

# Kullanım senaryosu diyagramı — kim kullanır, ne için

Solda çöp adam aktörler, sağda oval kullanım senaryoları, sistemin kendisi de çevrelerinde bir kutu.

```text
https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for
```

[![draw ne işe yarar](https://x-cmd.com/draw/draw/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)](https://x-cmd.com/draw/explore/uc?n=caller;actor;Your%20app%20or%20CI&n=agent;actor;AI%20agent&n=writer;actor;README%20or%20docs&n=ops;actor;Self-host%20operator&n=uc1;uc;Render%20a%20chart;GET%20/draw%3Ftype=...&n=uc2;uc;Store%20a%20short%20link;POST%20/draw&n=uc3;uc;Embed%20the%20SVG;markdown%20%2B%20img&n=uc4;uc;Run%20it%20yourself;npm%20%2B%20wrangler&e=caller;uc1&e=caller;uc2&e=agent;uc1&e=writer;uc3&e=ops;uc4&e=uc1;uc2;%3C%3Cinclude%3E%3E&b=draw;uc1%20uc2%20uc3%20uc4&title=What%20draw%20is%20for)

## 1. Parametreler

| parametre | anlamı | varsayılan |
| --- | --- | --- |
| `n=` | bir öğe: `id;actor\|label[;sub]` ya da `id;uc\|label[;sub]` | — |
| `e=` | bir ilişki: `from;to[;label]` | — |
| `b=` | sistem sınırı: `label;id id …` | — |
| `actors=` | aktörleri sol yerine sağa koy | `left` |
| `title=` | diyagram başlığı | — |
| `w=` / `h=` | tuval boyutu | doğal boyut |
| `v=` | yanıtı bir sürümde dondur | en son |

## 2. Nasıl çizilir

- **Aktörler** bir sütunda çöp adamdır; **kullanım senaryoları** kendi sütunlarında ovaldir. `actors=right` iki tarafı değiştirir.
- **İlişkiler diktir** — aktörden çıkar, iki sütunun arasındaki boşluktan iner ve ovale girer; böylece birkaç senaryoya uzanan bir aktör hiçbir zaman bir ovalin üstünden çizmez.
- **Bir ilişki** düz bir çizgidir. `<<include>>` ya da `<<extend>>` etiketi onu kesikli bir bağımlılığa çevirir — UML'nin «bu senaryo her zaman ötekine ihtiyaç duyar» deme yoludur.
- **Sistem sınırı** (`b=`) kullanım senaryolarının çevresindeki kesikli kutudur.

## 3. Tuzaklar

- **Tür `actor` ya da `uc` olur** — başka her şey 400 döner.
- **Bir sınır yalnız senaryoları çerçeveler** — içine aktör koyarsanız kutu aktörü de sarar.
- **Senaryolar tek sütunda istiflenir** — URL'deki sıra yukarıdan aşağı sıradır.
- **Etiketteki bir `+` kodlanmalıdır** (`%2B`), her yerde olduğu gibi.
