import json5 from 'json5';
const parse = json5.parse;
const wd = await import('wavedrom');
const onml = await import('onml');
const skins = {};
for (const n of ['default','narrow','narrower','narrowerer','lowkey','dark']) {
  const mod = await import(`wavedrom/skins/${n}.js`);
  Object.assign(skins, mod.default ?? mod);
}
const src = process.argv[2];
const source = parse(src);
source.config = { ...(source.config ?? {}), skin: 'dark' };
const tree = (wd.default ?? wd).renderAny(0, source, skins);
const svg = (onml.default ?? onml).s(tree);
console.log(svg.slice(0, 4000));
