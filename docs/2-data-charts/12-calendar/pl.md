---
x-title: Kalendarz — miesiąc, tydzień, rok oraz plany zajęć i harmonogramy
x-desc: 'Kalendarz x-cmd/draw (`/draw?type=calendar`): miesiąc, tydzień, rok, dwa miesiące, trzy miesiące, plan zajęć i harmonogram projektu — treść niesie URL.'
x-sidebar: kalendarz
x-keywords: kalendarz, widok miesiąca, widok tygodnia, widok roku, plan zajęć, harmonogram, podobny do gantta, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'kalendarz draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 12-calendar'
---

# Kalendarz — miesiąc, tydzień, rok oraz plany zajęć i harmonogramy

Plany zajęć, harmonogramy pracy, widoki tygodnia i miesiąca — to wszystko tabele **odcinek czasu × komórka**. draw robi z nich jeden typ wykresu: ten sam mechanizm siatki, treść w URL.

Układ idzie za kalendarzem Apple: biała karta, włoskowe linie, mały powściągliwy numer dnia, **dziś w czerwonym krążku**, numery weekendu na szaro i jedna kolorowa kropka plus nazwa na zdarzenie. Przy wielu kategoriach legenda schodzi do dolnego wiersza.

## Siedem kształtów

| `layout=` | co | wygląd |
|---|---|---|
| `month` | widok miesiąca | jeden miesiąc, 7 kolumn, zdarzenia każdego dnia w jego komórce |
| `week` | widok tygodnia | siatka czasu: kolumny to dni, wiersze to przedziały |
| `year` | widok roku | 12 małych miesięcy, kropka przy dniach, które coś mają |
| `bimonth` | dwa miesiące | obok siebie (wąskie komórki, same kropki) |
| `quarter` | trzy miesiące | obok siebie, uwagi pod spodem (`npos=right` kładzie je z boku) |
| `course` | plan zajęć | siatka tygodnia, ale od poniedziałku (`ws=1`), a wiersze to godziny lekcyjne |
| `plan` | tablica harmonogramu | wiersze to pozycje z zakresem dat, kolumny to dni, czerwona linia znaczy dziś |

## Parametry

| parametr | znaczenie |
|---|---|
| `layout=` | jeden z siedmiu wyżej |
| `start=` | data odniesienia (`YYYY-MM-DD`) — który miesiąc, tydzień albo rok |
| `ev=` | zdarzenie: `data;rodzaj;etykieta[;godzina albo data końcowa]`, powtarzalne |
| `day=` | własny rodzaj dnia: `data;work\|rest\|holiday[;nazwa]`, powtarzalne |
| `note=` | uwaga: `data (albo YYYY-MM);tekst`, powtarzalne |
| `months=` | które miesiące pokazuje widok dwóch lub trzech miesięcy (`2026-10,2026-11`) |
| `periods=` | wiersze siatki tygodnia i planu zajęć (godziny początku przedziałów) |
| `ws=` | od którego dnia zaczyna się tydzień: `0`=niedziela (domyślnie), `1`=poniedziałek |
| `npos=` | dokąd idą uwagi w widoku trzech miesięcy: `below` (domyślnie)/`right`/`left` |
| `title=` `w=` `h=` `t=` | tytuł, rozmiar, styl |

Rodzaj zdarzenia wybiera kolor i pojawia się w legendzie: `work`, `meeting`, `review`, `release`, `focus`, `travel`, `health`, `personal`, `class`, `oncall`.

## Przykłady

### Miesiąc

```text
https://x-cmd.com/draw?type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-02;review;%E9%9C%80%E6%B1%82%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-03;review;%E4%BB%A3%E7%A0%81%E8%AF%84%E5%AE%A1;10:00&ev=2026-11-03;focus;%E5%86%99%E6%96%87%E6%A1%A3;15:00&ev=2026-11-04;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-04;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;16:00&ev=2026-11-05;release;%E5%8F%91%20v0.3.1;11:00&ev=2026-11-05;oncall;%E5%80%BC%E7%8F%AD%E4%BA%A4%E6%8E%A5;14:30&ev=2026-11-06;work;%E5%8F%8C%E5%91%A8%E8%BF%AD%E4%BB%A3%E8%AE%A1%E5%88%92;10:00&ev=2026-11-06;health;%E7%9C%8B%E7%89%99%E5%8C%BB;16:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00&ev=2026-11-16;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-16;review;%E5%AD%A3%E5%BA%A6%E5%9B%9E%E9%A1%BE;15:00&ev=2026-11-17;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-17;oncall;%E5%80%BC%E7%8F%AD;11:00&ev=2026-11-18;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-18;review;%E7%81%B0%E5%BA%A6%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-19;release;%E5%8F%91%20v0.4.0;10:00&ev=2026-11-19;health;%E4%BD%93%E6%A3%80;16:00&ev=2026-11-20;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-20;focus;%E6%8A%80%E6%9C%AF%E5%80%BA;14:00&ev=2026-11-23;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-23;meeting;%E9%9D%A2%E8%AF%95;11:00&ev=2026-11-24;oncall;%E5%80%BC%E7%8F%AD;10:00&ev=2026-11-24;focus;%E6%96%87%E6%A1%A3%E5%86%B2%E5%88%BA;15:00&ev=2026-11-25;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-25;work;%E8%B7%AF%E7%BA%BF%E5%9B%BE;14:00&ev=2026-11-26;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-26;oncall;%E5%80%BC%E7%8F%AD;16:00&ev=2026-11-27;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-27;release;%E5%8F%91%20v0.4.1;15:00
```

[![Zespół w listopadzie](https://x-cmd.com/draw?type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-02;review;%E9%9C%80%E6%B1%82%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-03;review;%E4%BB%A3%E7%A0%81%E8%AF%84%E5%AE%A1;10:00&ev=2026-11-03;focus;%E5%86%99%E6%96%87%E6%A1%A3;15:00&ev=2026-11-04;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-04;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;16:00&ev=2026-11-05;release;%E5%8F%91%20v0.3.1;11:00&ev=2026-11-05;oncall;%E5%80%BC%E7%8F%AD%E4%BA%A4%E6%8E%A5;14:30&ev=2026-11-06;work;%E5%8F%8C%E5%91%A8%E8%BF%AD%E4%BB%A3%E8%AE%A1%E5%88%92;10:00&ev=2026-11-06;health;%E7%9C%8B%E7%89%99%E5%8C%BB;16:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00&ev=2026-11-16;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-16;review;%E5%AD%A3%E5%BA%A6%E5%9B%9E%E9%A1%BE;15:00&ev=2026-11-17;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-17;oncall;%E5%80%BC%E7%8F%AD;11:00&ev=2026-11-18;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-18;review;%E7%81%B0%E5%BA%A6%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-19;release;%E5%8F%91%20v0.4.0;10:00&ev=2026-11-19;health;%E4%BD%93%E6%A3%80;16:00&ev=2026-11-20;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-20;focus;%E6%8A%80%E6%9C%AF%E5%80%BA;14:00&ev=2026-11-23;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-23;meeting;%E9%9D%A2%E8%AF%95;11:00&ev=2026-11-24;oncall;%E5%80%BC%E7%8F%AD;10:00&ev=2026-11-24;focus;%E6%96%87%E6%A1%A3%E5%86%B2%E5%88%BA;15:00&ev=2026-11-25;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-25;work;%E8%B7%AF%E7%BA%BF%E5%9B%BE;14:00&ev=2026-11-26;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-26;oncall;%E5%80%BC%E7%8F%AD;16:00&ev=2026-11-27;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-27;release;%E5%8F%91%20v0.4.1;15:00)](https://x-cmd.com/draw/explore?type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-02;review;%E9%9C%80%E6%B1%82%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-03;review;%E4%BB%A3%E7%A0%81%E8%AF%84%E5%AE%A1;10:00&ev=2026-11-03;focus;%E5%86%99%E6%96%87%E6%A1%A3;15:00&ev=2026-11-04;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-04;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;16:00&ev=2026-11-05;release;%E5%8F%91%20v0.3.1;11:00&ev=2026-11-05;oncall;%E5%80%BC%E7%8F%AD%E4%BA%A4%E6%8E%A5;14:30&ev=2026-11-06;work;%E5%8F%8C%E5%91%A8%E8%BF%AD%E4%BB%A3%E8%AE%A1%E5%88%92;10:00&ev=2026-11-06;health;%E7%9C%8B%E7%89%99%E5%8C%BB;16:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00&ev=2026-11-16;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-16;review;%E5%AD%A3%E5%BA%A6%E5%9B%9E%E9%A1%BE;15:00&ev=2026-11-17;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-17;oncall;%E5%80%BC%E7%8F%AD;11:00&ev=2026-11-18;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-18;review;%E7%81%B0%E5%BA%A6%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-19;release;%E5%8F%91%20v0.4.0;10:00&ev=2026-11-19;health;%E4%BD%93%E6%A3%80;16:00&ev=2026-11-20;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-20;focus;%E6%8A%80%E6%9C%AF%E5%80%BA;14:00&ev=2026-11-23;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-23;meeting;%E9%9D%A2%E8%AF%95;11:00&ev=2026-11-24;oncall;%E5%80%BC%E7%8F%AD;10:00&ev=2026-11-24;focus;%E6%96%87%E6%A1%A3%E5%86%B2%E5%88%BA;15:00&ev=2026-11-25;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-25;work;%E8%B7%AF%E7%BA%BF%E5%9B%BE;14:00&ev=2026-11-26;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-26;oncall;%E5%80%BC%E7%8F%AD;16:00&ev=2026-11-27;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-27;release;%E5%8F%91%20v0.4.1;15:00)

Widok miesiąca pomija godzinę — komórki są na nią za wąskie, a nazwa waży więcej. Godziny żyją w widoku tygodnia.

### Tydzień

```text
https://x-cmd.com/draw?type=calendar&layout=week&start=2026-11-09&w=760&h=460&periods=09:00,10:00,11:00,14:00,15:00,16:00,17:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00
```

[![Jeden tydzień pracy](https://x-cmd.com/draw?type=calendar&layout=week&start=2026-11-09&w=760&h=460&periods=09:00,10:00,11:00,14:00,15:00,16:00,17:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00)](https://x-cmd.com/draw/explore?type=calendar&layout=week&start=2026-11-09&w=760&h=460&periods=09:00,10:00,11:00,14:00,15:00,16:00,17:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00)

W widoku tygodnia zdarzenie wpada w kolumnę swojego dnia i w wiersz swojego przedziału.

## Pułapki

- **Wąskie komórki nie dostają tekstu.** W widoku dwóch i trzech miesięcy komórka ma około pięćdziesięciu pikseli szerokości, więc rysowane są tylko kropki; nazwy żyją w widoku tygodnia i w uwagach.
- **Nazwa święta zajmuje miejsce.** Trzecie pole `day=` to nazwa święta („国庆”); długa tłoczy numer dnia.
- **Czy czwarte pole `ev=` to godzina, czy data końcowa?** Po treści: `14:00` to godzina, `2026-11-09` to data końcowa (używa jej tablica harmonogramu). Te dwa nigdy się nie zderzają.
