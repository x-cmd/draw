---
x-title: Calendario — un mes, una semana, un año, más horarios y planificaciones
x-desc: 'Calendario de x-cmd/draw (`/draw?type=calendar`): mes, semana, año, dos meses, tres meses, horario de clases y planificación del proyecto — la URL lleva el contenido.'
x-sidebar: calendario
x-keywords: calendario, vista mensual, vista semanal, vista anual, horario, horario de clases, tipo gantt, draw
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'calendario de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 12-calendar'
---

# Calendario — un mes, una semana, un año, más horarios y planificaciones

Horarios de clases, agendas de trabajo, vistas de semana y de mes: todas son tablas de **un tramo de tiempo × una celda**. draw las convierte en un solo tipo de gráfico: el mismo mecanismo de cuadrícula, el contenido en la URL.

La composición sigue el calendario de Apple: tarjeta blanca, filetes finísimos, un número de día pequeño y sobrio, **hoy en un disco rojo**, los números del fin de semana en gris y un punto de color más un nombre por evento. Con muchas categorías la leyenda baja a la fila inferior.

## Siete formas

| `layout=` | qué | aspecto |
|---|---|---|
| `month` | vista mensual | un mes, 7 columnas, los eventos de cada día en su celda |
| `week` | vista semanal | una cuadrícula de tiempo: las columnas son días, las filas son franjas |
| `year` | vista anual | 12 meses en pequeño, un punto en los días que tienen algo |
| `bimonth` | dos meses | en paralelo (celdas estrechas, solo puntos) |
| `quarter` | tres meses | en paralelo, notas debajo (`npos=right` las pone al lado) |
| `course` | horario de clases | la cuadrícula semanal, pero empezando en lunes (`ws=1`) y las filas son las horas de clase |
| `plan` | tablero de planificación | las filas son elementos con un rango de fechas, las columnas son días, una línea roja marca hoy |

## Parámetros

| parámetro | significado |
|---|---|
| `layout=` | una de las siete de arriba |
| `start=` | la fecha ancla (`YYYY-MM-DD`) — qué mes, semana o año |
| `ev=` | un evento: `fecha;tipo;etiqueta[;hora o fecha final]`, repetible |
| `day=` | el tipo propio de un día: `fecha;work\|rest\|holiday[;nombre]`, repetible |
| `note=` | una nota: `fecha (o YYYY-MM);texto`, repetible |
| `months=` | qué meses muestra la vista de dos o tres meses (`2026-10,2026-11`) |
| `periods=` | las filas de la cuadrícula semanal o de clases (horas de inicio de cada franja) |
| `ws=` | en qué día empieza la semana: `0`=domingo (por defecto), `1`=lunes |
| `npos=` | adónde van las notas en la vista de tres meses: `below` (por defecto)/`right`/`left` |
| `title=` `w=` `h=` `t=` | título, tamaño, estilo |

El tipo de evento elige el color y aparece en la leyenda: `work`, `meeting`, `review`, `release`, `focus`, `travel`, `health`, `personal`, `class`, `oncall`.

## Ejemplos

### Un mes

```text
https://x-cmd.com/draw?type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-02;review;%E9%9C%80%E6%B1%82%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-03;review;%E4%BB%A3%E7%A0%81%E8%AF%84%E5%AE%A1;10:00&ev=2026-11-03;focus;%E5%86%99%E6%96%87%E6%A1%A3;15:00&ev=2026-11-04;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-04;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;16:00&ev=2026-11-05;release;%E5%8F%91%20v0.3.1;11:00&ev=2026-11-05;oncall;%E5%80%BC%E7%8F%AD%E4%BA%A4%E6%8E%A5;14:30&ev=2026-11-06;work;%E5%8F%8C%E5%91%A8%E8%BF%AD%E4%BB%A3%E8%AE%A1%E5%88%92;10:00&ev=2026-11-06;health;%E7%9C%8B%E7%89%99%E5%8C%BB;16:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00&ev=2026-11-16;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-16;review;%E5%AD%A3%E5%BA%A6%E5%9B%9E%E9%A1%BE;15:00&ev=2026-11-17;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-17;oncall;%E5%80%BC%E7%8F%AD;11:00&ev=2026-11-18;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-18;review;%E7%81%B0%E5%BA%A6%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-19;release;%E5%8F%91%20v0.4.0;10:00&ev=2026-11-19;health;%E4%BD%93%E6%A3%80;16:00&ev=2026-11-20;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-20;focus;%E6%8A%80%E6%9C%AF%E5%80%BA;14:00&ev=2026-11-23;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-23;meeting;%E9%9D%A2%E8%AF%95;11:00&ev=2026-11-24;oncall;%E5%80%BC%E7%8F%AD;10:00&ev=2026-11-24;focus;%E6%96%87%E6%A1%A3%E5%86%B2%E5%88%BA;15:00&ev=2026-11-25;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-25;work;%E8%B7%AF%E7%BA%BF%E5%9B%BE;14:00&ev=2026-11-26;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-26;oncall;%E5%80%BC%E7%8F%AD;16:00&ev=2026-11-27;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-27;release;%E5%8F%91%20v0.4.1;15:00
```

[![Un equipo en noviembre](https://x-cmd.com/draw?type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-02;review;%E9%9C%80%E6%B1%82%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-03;review;%E4%BB%A3%E7%A0%81%E8%AF%84%E5%AE%A1;10:00&ev=2026-11-03;focus;%E5%86%99%E6%96%87%E6%A1%A3;15:00&ev=2026-11-04;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-04;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;16:00&ev=2026-11-05;release;%E5%8F%91%20v0.3.1;11:00&ev=2026-11-05;oncall;%E5%80%BC%E7%8F%AD%E4%BA%A4%E6%8E%A5;14:30&ev=2026-11-06;work;%E5%8F%8C%E5%91%A8%E8%BF%AD%E4%BB%A3%E8%AE%A1%E5%88%92;10:00&ev=2026-11-06;health;%E7%9C%8B%E7%89%99%E5%8C%BB;16:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00&ev=2026-11-16;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-16;review;%E5%AD%A3%E5%BA%A6%E5%9B%9E%E9%A1%BE;15:00&ev=2026-11-17;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-17;oncall;%E5%80%BC%E7%8F%AD;11:00&ev=2026-11-18;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-18;review;%E7%81%B0%E5%BA%A6%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-19;release;%E5%8F%91%20v0.4.0;10:00&ev=2026-11-19;health;%E4%BD%93%E6%A3%80;16:00&ev=2026-11-20;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-20;focus;%E6%8A%80%E6%9C%AF%E5%80%BA;14:00&ev=2026-11-23;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-23;meeting;%E9%9D%A2%E8%AF%95;11:00&ev=2026-11-24;oncall;%E5%80%BC%E7%8F%AD;10:00&ev=2026-11-24;focus;%E6%96%87%E6%A1%A3%E5%86%B2%E5%88%BA;15:00&ev=2026-11-25;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-25;work;%E8%B7%AF%E7%BA%BF%E5%9B%BE;14:00&ev=2026-11-26;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-26;oncall;%E5%80%BC%E7%8F%AD;16:00&ev=2026-11-27;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-27;release;%E5%8F%91%20v0.4.1;15:00)](https://x-cmd.com/draw/explore?type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-02;review;%E9%9C%80%E6%B1%82%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-03;review;%E4%BB%A3%E7%A0%81%E8%AF%84%E5%AE%A1;10:00&ev=2026-11-03;focus;%E5%86%99%E6%96%87%E6%A1%A3;15:00&ev=2026-11-04;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-04;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;16:00&ev=2026-11-05;release;%E5%8F%91%20v0.3.1;11:00&ev=2026-11-05;oncall;%E5%80%BC%E7%8F%AD%E4%BA%A4%E6%8E%A5;14:30&ev=2026-11-06;work;%E5%8F%8C%E5%91%A8%E8%BF%AD%E4%BB%A3%E8%AE%A1%E5%88%92;10:00&ev=2026-11-06;health;%E7%9C%8B%E7%89%99%E5%8C%BB;16:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00&ev=2026-11-16;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-16;review;%E5%AD%A3%E5%BA%A6%E5%9B%9E%E9%A1%BE;15:00&ev=2026-11-17;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-17;oncall;%E5%80%BC%E7%8F%AD;11:00&ev=2026-11-18;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-18;review;%E7%81%B0%E5%BA%A6%E8%AF%84%E5%AE%A1;14:00&ev=2026-11-19;release;%E5%8F%91%20v0.4.0;10:00&ev=2026-11-19;health;%E4%BD%93%E6%A3%80;16:00&ev=2026-11-20;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-20;focus;%E6%8A%80%E6%9C%AF%E5%80%BA;14:00&ev=2026-11-23;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-23;meeting;%E9%9D%A2%E8%AF%95;11:00&ev=2026-11-24;oncall;%E5%80%BC%E7%8F%AD;10:00&ev=2026-11-24;focus;%E6%96%87%E6%A1%A3%E5%86%B2%E5%88%BA;15:00&ev=2026-11-25;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-25;work;%E8%B7%AF%E7%BA%BF%E5%9B%BE;14:00&ev=2026-11-26;meeting;%E5%AE%A2%E6%88%B7%E6%B2%9F%E9%80%9A;10:00&ev=2026-11-26;oncall;%E5%80%BC%E7%8F%AD;16:00&ev=2026-11-27;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-27;release;%E5%8F%91%20v0.4.1;15:00)

La vista mensual deja fuera la hora: las celdas son demasiado estrechas y el nombre pesa más. Las horas viven en la vista semanal.

### Una semana

```text
https://x-cmd.com/draw?type=calendar&layout=week&start=2026-11-09&w=760&h=460&periods=09:00,10:00,11:00,14:00,15:00,16:00,17:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00
```

[![Una semana de trabajo](https://x-cmd.com/draw?type=calendar&layout=week&start=2026-11-09&w=760&h=460&periods=09:00,10:00,11:00,14:00,15:00,16:00,17:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00)](https://x-cmd.com/draw/explore?type=calendar&layout=week&start=2026-11-09&w=760&h=460&periods=09:00,10:00,11:00,14:00,15:00,16:00,17:00&ev=2026-11-09;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-09;review;%E6%9E%B6%E6%9E%84%E8%AF%84%E5%AE%A1;15:00&ev=2026-11-10;travel;%E5%87%BA%E5%B7%AE%E4%B8%8A%E6%B5%B7;08:00&ev=2026-11-10;oncall;%E5%80%BC%E7%8F%AD;20:00&ev=2026-11-11;class;%E7%AE%97%E6%B3%95%E8%AF%BE;19:00&ev=2026-11-12;meeting;%E5%9B%A2%E9%98%9F%E5%91%A8%E4%BC%9A;09:30&ev=2026-11-12;release;%E5%8F%91%20v0.3.2;11:00&ev=2026-11-13;meeting;%E4%B8%8E%E8%AE%BE%E8%AE%A1%E5%AF%B9%E4%B8%80%E7%89%88;10:00&ev=2026-11-13;focus;%E6%80%A7%E8%83%BD%E4%BC%98%E5%8C%96;14:00)

En la vista semanal un evento cae en la columna de su día y en la fila de su franja.

## Tropiezos

- **Las celdas estrechas no llevan texto.** En las vistas de dos y tres meses una celda mide unos cincuenta píxeles de ancho, así que solo se dibujan puntos; los nombres viven en la vista semanal y en las notas.
- **El nombre de un festivo ocupa sitio.** El tercer campo de `day=` es el nombre del festivo ("国庆"); uno largo aplasta el número del día.
- **¿El cuarto campo de `ev=` es una hora o una fecha final?** Por el contenido: `14:00` es una hora, `2026-11-09` es una fecha final (la usa el tablero de planificación). Las dos no chocan nunca.
