// 球面图的入口(单独的子路径 ✓)——
// 浏览器端只要投影 + 底图,不必把整个库都打进包里 ✓(d3-geo + 底图 ~15KB gzip ✓)。
export {
  globeProjection, globeLandPath, globeCountryPath, globeAreaPath, globeGraticule, globePoint, globeArc,
  globeAngle, globeCentroid, globeCountryLabels, GLOBE_COUNTRIES, DEFAULT_VIEW, ARC_LABEL_MAX,
  type GlobeView, type GlobeCountry, type GlobePathOpts, type GlobeLabel,
} from './render/globe-proj.js';
export {
  COUNTRIES, resolveCountry, regionKey, parseRegionKey,
  type CountryKeys,
} from './render/globe-keys.js';
export {
  GLOBE_REGIONS, resolveRegion,
  type GlobeRegion,
} from './render/globe-regions.js';
export {
  resolveGlobeArea, allGlobeAreas,
  type GlobeArea,
} from './render/globe-areas.js';
// 地球仪那张(正射投影 + 国界 + 节点/连线)—— 底图就在上面那几个模块里,
// 放在这个入口是为了让浏览器端「要画球面就引这一个」✓
// (主入口 @x-cmd/draw/client 只给类型,不带这几百 KB 的底图 ✓)
export {
  renderEarthGlobe, earthSceneFromUrl,
  type EarthScene, type EarthOpts, type EarthNode, type EarthLink,
} from './render/globe-earth.js';
