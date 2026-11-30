---
x-title: Diagramă Gantt — un calendar în câteva rânduri
x-desc: 'Diagramă Gantt x-cmd/draw (`/draw/gantt`). Calendarul se scrie ca text: secțiuni, sarcini, durate, dependențe. Parametri: sursa `m=`, `scale=` (day/week/month), `t=`, `title=`, `w=/h=`.'
x-sidebar: diagramă Gantt
x-keywords: 'diagramă Gantt, calendar de proiect, draw, svg, plan de sprint, jalon'
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagramă Gantt draw'
      inLanguage: 'ro'
      about: 'x-cmd/draw 01-gantt'
---

# Diagramă Gantt — un calendar în câteva rânduri

Calendarul se scrie ca text: secțiuni, sarcini, durate și dependențe. Motorul îl preface într-o diagramă.

## Exemple (ce vedeți este ce dă URL-ul; faceți clic ca să deschideți explore)

### Un plan de sprint

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560
```

[![Plan de sprint](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Dev%0A%20%20Design%20%3Adone%2C%20a1%2C%202026-11-01%2C%203d%0A%20%20Build%20%3Aactive%2C%20a2%2C%20after%20a1%2C%205d%0A%20%20Ship%20%3Amilestone%2C%20m1%2C%202026-11-10%2C%200d%0A%20%20section%20QA%0A%20%20Regression%20%3Acrit%2C%20b1%2C%20after%20a2%2C%203d&title=Sprint%20plan&w=560)

`Design` este gata, `Build` este activ și începe în clipa în care se termină `a1`, `Ship` este un jalon, iar `Regression` este calea critică.

### Un plan de lansare pe două secțiuni

```text
https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560
```

[![Plan de lansare](https://x-cmd.com/draw/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)](https://x-cmd.com/draw/explore/gantt?m=dateFormat%20YYYY-MM-DD%0A%20%20section%20Design%0A%20%20Wireframes%20%3Adone%2C%20w1%2C%202026-09-01%2C%2010d%0A%20%20Visual%20design%20%3Acrit%2C%20w2%2C%202026-09-15%2C%2012d%0A%20%20section%20Build%0A%20%20Backend%20%3Aactive%2C%20b1%2C%202026-10-01%2C%2020d%0A%20%20Frontend%20%3Ab2%2C%20after%20b1%2C%2015d%0A%20%20Launch%20%3Amilestone%2C%20m1%2C%202026-11-20%2C%200d&title=Launch%20plan&w=560)

## 1. Parametri

| parametru | înțeles | implicit |
| --- | --- | --- |
| `m=` | sursa Gantt | — |
| `scale=` | axa timpului: `day`, `week` sau `month` | automat |
| `t=` | înveliș (familie de culori) | — |
| `title=` | titlul diagramei | — |
| `w=` / `h=` | lățime / înălțime minime | mărime naturală |
| `v=` | înghețați răspunsul la o versiune | cea mai recentă |

## 2. Formatul sursei

```
dateFormat YYYY-MM-DD
  section Dev
  Design :done, a1, 2026-11-01, 3d
  Build :active, a2, after a1, 5d
  Ship :milestone, m1, 2026-11-10, 0d
  section QA
  Regression :crit, b1, after a2, 3d
```

- **`dateFormat`** — se înțelege doar `YYYY-MM-DD`. Un alt format declarat este ignorat; datele în sine trebuie să rămână `YYYY-MM-DD`.
- **`section <name>`** — o bandă de sarcini în diagramă.
- **Un rând de sarcină** — `Name :status, id, start, duration`. Tot ce urmează după două puncte este opțional, în afară de sarcina însăși.

| parte | înțeles |
| --- | --- |
| stare | `done`, `active`, `crit` (sau `critical`), `milestone` |
| identificator | numele prin care celelalte sarcini depind de ea |
| început | o dată (`2026-11-01`), sau `after <id>` ca să înceapă când acea sarcină se termină |
| durată | `3d`, `2w`, `8h` — sau o dată de sfârșit |

Ordinea stegulețelor și a identificatorului este liberă, și puteți adăuga și un procent de finalizare oriunde după două puncte:

```
Wireframes :done, w1, 2026-09-01, 10d, 100%
Backend :active, b1, 2026-10-01, 20d, 40%
```

## 3. Capcane

- **Sursa intră în `m=` codificată pentru URL** — rândurile noi devin `%0A` și spațiile `%20`; un `&` sau o `,` crude în numele sarcinii rup analiza.
- **Identificatorii sarcinilor trebuie să fie unici** — `after <id>` trimite la o sarcină definită mai devreme.
- **Un `milestone` are lungime zero** — scrieți `0d`.
- **Se citesc doar date `YYYY-MM-DD`** — orice altceva este un 400, nu o presupunere.
- **De o sarcină fără identificator nu se poate depinde** — se desenează totuși, doar că nu are un nume spre care să se arate.

## 4. Înrudit

Același motor desenează o sursă Mermaid `gantt` înmânată către [capătul diagramei de flux](../../5-architecture/03-mermaid).
