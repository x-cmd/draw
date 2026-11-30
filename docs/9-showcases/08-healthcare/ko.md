---
x-title: 의료 — 대기 시간, 병상 점유, 경로
x-desc: 'x-cmd/draw 사례: 의료. 진료과별 대기 시간, 외래 방문, 병상 점유, 증례 구성, 나이에 대한 재원 일수, 환자 경로, 임상 시스템의 실제 URL.'
x-sidebar: 의료
x-keywords: 의료 차트, 병원 패널, 환자 데이터, draw 사례, svg
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'draw 사례 의료'
      inLanguage: 'ko'
      about: 'x-cmd/draw showcase 08-healthcare'
---

# 의료 — 대기 시간, 병상 점유, 경로

병원 벽에 걸리는 패널과, 병동 회의에서 실제로 다투는 두 그림.

### 진료과별 대기 시간 — 순위

```text
https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min
```

[![진료과별 대기 시간](https://x-cmd.com/draw?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)](https://x-cmd.com/draw/explore?type=hbar&title=Waiting%20time%20by%20department&labels=Cardiology,Orthopaedics,Paediatrics,Neurology,Oncology&values=42,35,28,51,63&unit=min)

단위는 모서리에 있고, 가장 긴 대기는 눈이 먼저 가는 자리에 있다.

### 한 해의 외래 방문 — 추세

```text
https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300
```

[![외래 방문](https://x-cmd.com/draw?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)](https://x-cmd.com/draw/explore?type=area&t=evil&title=Outpatient%20visits&labels=Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec&values=12400,11800,13100,14200,13800,14900,15600,15100,16200,17400,18100,19300)

열두 달의 건수를 선 아래로 채운다.

### 병상 점유 — 지금 하나의 숫자

```text
https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100
```

[![병상 점유](https://x-cmd.com/draw?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)](https://x-cmd.com/draw/explore?type=gauge&t=reliability&title=Bed%20occupancy&value=78&max=100)

reliability 스타일. 고리가 나뉘어 있고 눈금이 있어 78%가 78%로 읽힌다.

### 증례 구성 — 원그래프

```text
https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25
```

[![증례 구성](https://x-cmd.com/draw?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)](https://x-cmd.com/draw/explore?type=pie&t=market-mono&title=Case%20mix&labels=Cardiac,Respiratory,Orthopaedic,Neuro,Other&values=18,22,25,15,20&unit=%25)

회색 도넛은 브리핑 자료에 깨끗이 찍힌다.

### 나이에 대한 재원 일수 — 산점도

```text
https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days
```

[![나이에 대한 재원 일수](https://x-cmd.com/draw?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)](https://x-cmd.com/draw/explore?type=scatter&title=Length%20of%20stay%20vs%20age&x=24,31,45,52,58,63,67,71,74,79&y=3,4,5,6,7,8,9,10,12,14&unit=days)

환자 한 명에 점 하나. 기울기가 이야기이다.

### 환자 경로 — 결정 나무

```text
https://x-cmd.com/draw/mermaid?graph TD
  Patient[Patient arrives] --> Triage[Triage]
  Triage -->|minor| GP[GP consult]
  Triage -->|urgent| ED[Emergency]
  ED --> Ward[Ward admission]
  GP --> Discharge[Discharge]
```

[![환자 경로](https://x-cmd.com/draw/mermaid?graph TD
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

Mermaid 소스를 넣으면 그림이 나온다.

### 임상 시스템 — 무엇이 무엇과 말하는가

```text
https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr
```

[![임상 시스템](https://x-cmd.com/draw/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)](https://x-cmd.com/draw/explore/archmap?n=portal;fe;Patient%20portal;r0c0&n=his;be;Hospital%20system;r1c0&n=lab;be;Laboratory;r1c1&n=pharm;db;Pharmacy;r2c0&n=ehr;db;Records;r2c1&e=portal;his&e=his;lab&e=his;pharm&e=his;ehr&b=Clinical%20core;his%20lab%20pharm%20ehr)

아키텍처 그림. 임상 핵심을 경계로 둘러싼다.


## 무엇에 어떤 그림을

| 질문 | 그림 | 참조 |
|---|---|---|
| 어느 진료과가 정원을 넘었나? | 가로 막대 | [hbar](../../2-data-charts/03-hbar/en.md) |
| 건수 추세는 어떤가? | 영역 | [area](../../2-data-charts/05-area/en.md) |
| 병상은 지금 얼마나 찼나? | 게이지 | [gauge](../../2-data-charts/07-gauge/en.md) |
| 증례 구성은 무엇인가? | 원그래프 | [pie](../../2-data-charts/01-pie/en.md) |
| 나이가 재원 일수를 밀어 올리나? | 산점도 | [scatter](../../2-data-charts/08-scatter/en.md) |
| 환자는 무엇을 거치나? | 흐름도 | [mermaid](../../5-architecture/03-mermaid/en.md) |
| 무엇이 무엇과 말하는가? | 아키텍처 그림 | [archmap](../../5-architecture/01-archmap/en.md) |
