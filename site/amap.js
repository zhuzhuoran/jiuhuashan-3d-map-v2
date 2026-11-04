// 高德导航: a place's point handed to 高德地图, which takes the visitor there by car, bus or on foot from wherever they
// are. Our map is WGS84 (the coordinates OSM and GPS use); 高德 draws its maps in GCJ-02, the shifted coordinates
// required for maps published in China, so the point is shifted with the published GCJ-02 formula first. No key is
// needed: it is a plain link to 高德's own page, which opens the app when it is installed (callnative) and otherwise
// shows the point on 高德's mobile web map, inside WeChat too.
const A = 6378245, EE = 0.006693421622965943;

export function toGcj(lon, lat) {
  const x = lon - 105, y = lat - 35, s = Math.sqrt(Math.abs(x)), PI = Math.PI;
  let dLat = -100 + 2 * x + 3 * y + .2 * y * y + .1 * x * y + .2 * s;
  let dLon = 300 + x + 2 * y + .1 * x * x + .1 * x * y + .1 * s;
  const w = (20 * Math.sin(6 * x * PI) + 20 * Math.sin(2 * x * PI)) * 2 / 3;
  dLat += w + (20 * Math.sin(y * PI) + 40 * Math.sin(y / 3 * PI)) * 2 / 3 + (160 * Math.sin(y / 12 * PI) + 320 * Math.sin(y * PI / 30)) * 2 / 3;
  dLon += w + (20 * Math.sin(x * PI) + 40 * Math.sin(x / 3 * PI)) * 2 / 3 + (150 * Math.sin(x / 12 * PI) + 300 * Math.sin(x / 30 * PI)) * 2 / 3;
  const r = lat / 180 * PI, m = 1 - EE * Math.sin(r) ** 2, sm = Math.sqrt(m);
  return [lon + dLon * 180 / (A / sm * Math.cos(r) * PI), lat + dLat * 180 / (A * (1 - EE) / (m * sm) * PI)];
}

// x east, z south, in metres from the data's origin (geolocation.js does the opposite)
export function lonLatOf({x, z}, {origin, kx, ky}) { return [origin.lon + x / kx, origin.lat - z / ky]; }

export function amapUrl(p, name, geo) {
  const [lon, lat] = toGcj(...lonLatOf(p, geo));
  const q = new URLSearchParams({position: `${lon.toFixed(6)},${lat.toFixed(6)}`, name, src: 'jiuhuashan-3d-map', coordinate: 'gaode', callnative: '1'});
  return 'https://uri.amap.com/marker?' + q;
}
