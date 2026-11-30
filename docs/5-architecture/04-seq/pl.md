---
x-title: Diagram sekwencji — kto z kim rozmawia i w jakiej kolejności
x-desc: 'Diagram sekwencji x-cmd/draw (`/draw/seq`). Uczestnicy u góry, jedna wiadomość na wiersz, czas biegnie w dół — kolejność parametrów `e=` jest kolejnością wiadomości. Parametry: `n=` uczestnik, `e=` wiadomość (`from;to[;label][;dash]`), `title=`, `w=/h=`.'
x-sidebar: diagram sekwencji
x-keywords: diagram sekwencji, draw, svg, uml, interakcja, linia życia
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagram sekwencji draw'
      inLanguage: 'pl'
      about: 'x-cmd/draw 04-seq'
---

# Diagram sekwencji — kto z kim rozmawia i w jakiej kolejności

Prawdziwy diagram sekwencji: uczestnicy siedzą u góry, każda wiadomość spada
na osobny wiersz, czas biegnie w dół. **Kolejność parametrów `e=` w URL jest
kolejnością wiadomości** — pisz je tak, jak się dzieją.

```text
https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request
```

[![Jedno żądanie](https://x-cmd.com/draw/draw/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)](https://x-cmd.com/draw/explore/seq?n=app;fe;Your%20app;;r0c0&n=worker;be;Worker;;r0c1&n=specs;be;specs/;parse%20%2B%20validate;r0c2&n=render;be;render/;draw%20the%20SVG;r0c3&e=app;worker;GET%20/draw%3Ftype=pie&e=worker;specs;parse%20the%20spec&e=specs;worker;spec;dash&e=worker;render;draw&e=render;worker;SVG;dash&e=worker;app;200%20with%20metadata;dash&title=One%20request)

## 1. Parametry

| parametr | znaczenie | domyślnie |
|---|---|---|
| `n=` | uczestnik: `id;type;label[;sub][;pos]` — jeden na uczestnika | — |
| `e=` | wiadomość: `from;to[;label][;dash]` — powtarzaj w kolejności zdarzeń | — |
| `f=` | gałąź: `kind;guard;start;end` — indeksy wiadomości, z oboma końcami | — |
| `title=` | tytuł diagramu | — |
| `w=` / `h=` | rozmiar płótna | rozmiar naturalny |
| `v=` | zamrozić odpowiedź na wersji | najnowsza |

Typy uczestników są te same co wszędzie — `fe` (twoja aplikacja), `be`
(usługa), `db` (magazyn), `cloud`, `ext`, `sec`, `bus`, `svc` — i barwią pole
nagłówka.

## 2. Jak to jest rysowane

- **Uczestnicy** stoją w jednym rzędzie; `pos` (`r0c0`, `r0c1`, …) mówi, która to kolumna.
- **Linie życia** opadają z pola każdego uczestnika.
- **Wiadomość** to strzałka z jednej linii życia na drugą, na własnym wierszu.
- **Powrót** to ta sama strzałka kreskowana — jako ostatnie pole napisz `dash`: `e=worker;app;200 with metadata;dash`.
- **Paski aktywacji** — cienki pasek na linii życia — znaczą odcinek, w którym uczestnik jest zajęty: od odebranej wiadomości do następnej, którą wysyła.

## 3. Fragmenty — alt / else / opt / loop

Gałąź to ramka wokół wiadomości, które obejmuje. `f=kind;guard;start;end` mówi
które: **indeksy wiadomości to kolejność parametrów `e=`**, liczona od zera.

```text
f=alt;ok;0;2
f=else;overloaded;3;4
```

- **`alt`** z następującym **`else`** dzielą jedną ramkę, z kreskowanym podziałem między dwiema gałęziami — umlowy sposób powiedzenia „dzieje się jedno z tych”.
- **`opt`** (opcjonalny), **`loop`**, **`par`** i **`break`** to zwykłe ramki.
- Rodzaj jest pierwszym polem, więc etykieta na ramce czyta się `alt [ok]`.

## 4. Pułapki

- **Kolejność w URL jest kolejnością w czasie.** Silnik nie sortuje; rysuje wiadomość 1 w pierwszym wierszu, wiadomość 2 w drugim.
- **`+` w etykiecie trzeba zakodować** (`%2B`) — w query goły `+` znaczy spację.
- **Wiadomość do nieznanego uczestnika to 400**, nie pominięta strzałka.
- **Uczestnik potrzebuje `pos`** (`r0c0`, `r0c1`, …), inaczej wyląduje na innym.
- **Indeksy fragmentu muszą istnieć** — `f=alt;ok;0;9` przy trzech wiadomościach to 400, nie po cichu obcięta ramka.
