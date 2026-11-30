---
x-title: Sağlık — bekleme süreleri, doluluk ve yollar
x-desc: 'x-cmd/draw örneği: sağlık. Bölüme göre bekleme süresi, ayaktan başvurular, yatak doluluğu, olgu karması, yaşa göre yatış süresi, hasta yolu ve klinik sistemler için gerçek URL''ler.'
x-sidebar: sağlık
x-keywords: sağlık grafiği, hastane paneli, hasta verisi, draw örneği, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw örneği sağlık'
      inLanguage: 'tr'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# Sağlık — bekleme süreleri, doluluk ve yollar

Bir hastane duvarındaki paneller ve bir servis toplantısının gerçekten tartıştığı iki diyagram.

### Bölüme göre bekleme süresi — sıralama

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![Bölüme göre bekleme süresi](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

Birim köşede durur; en uzun bekleme gözün önce gittiği yerdedir.

### Yıl boyunca ayaktan başvurular — eğilim

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![Ayaktan başvurular](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

On iki ayın hacmi, çizginin altında doldurulmuş.

### Yatak doluluğu — tek sayı, şu an

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![Yatak doluluğu](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

reliability biçimi: ölçekli parçalı bir halka, böylece 78% 78% olarak okunur.

### Olgu karması — pasta

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![Olgu karması](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

Gri halka bir notta temiz basılır.

### Yaşa göre yatış süresi — saçılım

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![Yaşa göre yatış süresi](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

Hasta başına bir nokta; eğim hikâyedir.

### Hasta yolu — bir karar ağacı

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![Hasta yolu](https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])](https://x-cmd.com/draw/explore/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge])

Mermaid kaynağı girer, diyagram çıkar.

### Klinik sistemler — kim neyle konuşur

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![Klinik sistemler](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

Mimari diyagram: klinik çekirdeğin çevresinde bir sınır.


## Hangi grafik ne için

| soru | grafik | başvuru |
|---|---|---|
| Hangi bölüm kapasitenin üstünde? | yatay çubuk | [hbar](../../2-data-charts/03-hbar/en.md) |
| Hacim nasıl gidiyor? | alan | [area](../../2-data-charts/05-area/en.md) |
| Yataklar şu an ne kadar dolu? | gösterge | [gauge](../../2-data-charts/07-gauge/en.md) |
| Olgu karması nedir? | pasta | [pie](../../2-data-charts/01-pie/en.md) |
| Yaş yatışı uzatıyor mu? | saçılım | [scatter](../../2-data-charts/08-scatter/en.md) |
| Bir hasta nelerden geçer? | akış şeması | [mermaid](../../5-architecture/03-mermaid/en.md) |
| Ne neyle konuşur? | mimari diyagram | [archmap](../../5-architecture/01-archmap/en.md) |
