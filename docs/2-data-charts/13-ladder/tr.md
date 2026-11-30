---
x-title: Merdiven ve kelebek merdiven — satır başına iki model
x-desc: 'x-cmd/draw içinde merdiven (type=ladder) ve kelebek merdiven (type=butterfly-ladder): satır başına iki model, kademeler (S/A/B/C) ardışık satırları toplar. Veri bir dosyada durabilir (src=), bin satır URL''yi şişirmez.'
x-sidebar: Merdiven
x-keywords: merdiven, kelebek merdiven, kademe, donanım sıralaması, src, draw, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'Merdiven ve kelebek merdiven — satır başına iki model'
      inLanguage: 'tr'
      about: 'x-cmd/draw 2-data-charts 12-ladder'
---

# Merdiven ve kelebek merdiven — satır başına iki model

## İki grafik

| grafik | biçim | ne zaman |
|---|---|---|
| **Merdiven** `type=ladder` | tek yan, sıralı | bir üreticinin sıralaması (GPU, CPU) |
| **Kelebek merdiven** `type=butterfly-ladder` | iki kanat tek merdiven olur | iki üretici karşı karşıya (NVIDIA ile AMD/Intel) |

`type=butterfly` ile fark: butterfly **genel** bir iki dizili grafiktir (nüfus piramitleri, yaşa göre «açık karşı kapalı») ve iki yan **tek bir satır etiketi takımı paylaşır**. Merdiven **satır başına iki model** ister ve **kademelere ayrılabilir** — başka bir anlam, başka bir okuma.

## Veri modeli: her yan ad ve değer listesidir

Adlar ve değerler artık ayrı durmaz (eski `labels=` paralel bir diziydi, bir satır yalnızca bir ad gösterebilirdi):

```json
{
  "type": "butterfly-ladder",
  "title": "NVIDIA vs AMD/Intel · GPU index",
  "left":  {"name": "NVIDIA",    "items": [{"label": "GeForce RTX 5090", "value": 3264, "tier": "S"}]},
  "right": {"name": "AMD/Intel", "items": [{"label": "Radeon RX 7900 XTX", "value": 2095, "tier": "S"}]}
}
```

- Her öğede `label` / `value` zorunlu, `tier` isteğe bağlı
- Kısa bir biçim de var (adlar ve değerler virgülle ayrılır; adların içine virgül koymayın):

```
?type=butterfly-ladder
&left=NVIDIA:3264,2851&right=AMD/Intel:2095,1875
&llabels=GeForce RTX 5090,GeForce RTX 4090
&rlabels=Radeon RX 7900 XTX,Radeon RX 7900 XT
&ltiers=S,S&rtiers=S,S
```

## Kademeler: satırın bir özelliği

`tier` adın parçası değildir — aynı kademedeki satırlar **bir arada durur**, kademeler arasında bir ayraç çizgisi geçer ve kademe adı (S / A / B / C) soldaki sütuna basılır.

Okuma şöyledir: «önce kademe, sonra içinde kim daha güçlü».

## Sıralama geneldir, ama iki gruba ayrılır

İki kanadın kartları **tek bir merdiven** kurar — güce göre **topluca** sıralanır, iki ayrı sıralama değil:

| `match=` | nasıl sıralanır | ne okunur |
|---|---|---|
| `rank` (varsayılan) | **tamamen kayık**: tek merdiven, en güçlü başta; **her satır tek kart tutar**, kendi yanında, öteki yan boş | yukarıdan aşağı taranan tek merdiven |
| `value` | **eşleşmiş**: sağdaki her kart, sol kartı tam daha güçlü olan satıra **kaldırılır** (`left[n] >= right > left[n+1]`); sağ kendi sırasında kalır | «bu ikisi aşağı yukarı eşit — hangisi daha hızlı?» |
| `tier` | **kademeye göre**: önce her şey topluca sıralanır, sonra sağ kanat **blok blok** kaldırılır, aynı kademenin kartları bir satırı paylaşır; bir blok, uzun yan kadar satır alır, bu yüzden **iki kanat da boşluk bırakabilir** | «aynı kademe yan yana — bir kanatta bir şey yoksa satır boş kalır» |

| `ticks=` | hangi ölçek çizgileri çizilsin (`1000,2000,3000`); verilmezse seçilir | sayılar nerede durur |
| `stripbrand=1` | adlardan markayı düşür (`GeForce RTX 5090` → `RTX 5090`) — renk zaten NVIDIA der | daha kısa adlar |
| `color=` | bir yanın (ya da tek kartın) rengi; varsayılanı ad belirler: **NVIDIA yeşil, AMD kırmızı, Intel mavi** | marka renkleri |

`rank` kipinde iki kanat **tek ölçek paylaşır**, uzunluklar kanatlar arasında karşılaştırılır.

## Dosyadaki veri: `src=`

Bir merdivenin bin satırı olabilir — URL için fazla (tarayıcılar birkaç bin karakterde, vekiller birkaç KB'de keser). Belirtim bir JSON dosyasında durabilir, URL yalnızca bağlantıyı taşır:

```
?type=butterfly-ladder&src=https://raw.githubusercontent.com/x-cmd/draw/main/examples/ladder-gpu.json
```

onepage'in `?src=` kurallarıyla aynı: github blob bağlantıları kendiliğinden raw olur; loopback ve özel adresler reddedilir; en çok 1MB.

## İlgili

- [kelebek grafik](../11-butterfly/en.md) — genel iki dizili grafik
- [yatay çubuk](../03-hbar/en.md) — tek yanlı sıralama
