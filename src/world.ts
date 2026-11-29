// 世界的国家与年份数据 —— 单独一个入口。
//
// 为什么单独:球面的底图(GeoJSON)有半兆多,浏览器端只要「哪个国家、哪一年、
// 多少人口/人均 GDP」这张表时,不必把那半兆一起下载 ⇒ 这一个入口只有十几 KB。
export { WORLD_COUNTRIES, WORLD_YEAR, type WorldCountry } from './world-data.js';
