// 预览:日历那几张(事件名折行/节日名截断)—— #185。
// 用法: npx tsx scripts/preview-calendar.mjs
import { draw, svgToPng } from '../src/lib.ts';
import { writeFileSync } from 'node:fs';

const CASES = {
  'cal-month': 'type=calendar&layout=month&start=2026-11-01&w=760&h=520&ev=2026-11-02;meeting;Team%20standup;09:30&ev=2026-11-03;review;Code%20review;10:00&ev=2026-11-05;release;Ship%20v0.3.1;11:00&ev=2026-11-06;work;Sprint%20planning;10:00&ev=2026-11-09;review;Architecture%20review;15:00&ev=2026-11-10;travel;Trip%20to%20Shanghai;08:00&ev=2026-11-11;class;Algorithms%20class;19:00&ev=2026-11-13;focus;Performance%20work;14:00&title=A%20team%20in%20November',
  'cal-course': 'type=calendar&layout=course&start=2026-11-02&ws=1&w=760&h=520&periods=08:00,09:40,11:20,14:00,15:40,17:20,19:00&ev=2026-11-02;class;Algorithms%20%26%20analysis;08:00&ev=2026-11-03;class;Database%20systems;08:00&ev=2026-11-04;class;Compilers;10:00&ev=2026-11-06;class;Computer%20networks;10:00&ev=2026-11-07;class;Algorithms%20%26%20analysis;08:00&title=Course%20timetable',
  'cal-quarter': 'type=calendar&layout=quarter&start=2026-10-01&w=1240&h=560&day=2026-10-01;holiday;National%20Day&day=2026-10-02;holiday;National%20Day&day=2026-09-20;workday;Make-up%20workday&ev=2026-11-12;release;Ship%20v0.3.2;11:00&ev=2026-12-25;personal;Christmas;10:00&note=2026-10;National%20Day%20holiday;%2010-10%20is%20a%20make-up%20workday&title=Three%20months',
  'cal-plan': 'type=calendar&layout=plan&start=2026-11-01&w=900&h=420&ev=2026-11-02;work;Requirements%20%26%20competitors;2026-11-06&ev=2026-11-05;work;API%20freeze;2026-11-13&ev=2026-11-25;focus;%E6%8A%80%E6%9C%AF%E5%80%BA%E5%81%BF%E8%BF%98;2026-12-05&title=Release%20schedule',
};

for (const [name, q] of Object.entries(CASES)) {
  try {
    const { svg } = draw(q);
    writeFileSync(`/tmp/${name}.svg`, svg);
    writeFileSync(`/tmp/${name}.png`, await svgToPng(svg, 'light'));
    console.log(`/tmp/${name}.png`);
  } catch (e) {
    console.log(`${name}: 渲染失败 — ${e.message}`);
  }
}
