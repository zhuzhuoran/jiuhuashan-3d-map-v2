// 今天: one block under the recommended routes with what a visitor plans the day around — the weather, sunrise and
// sunset worked out on this device, when the temples stop receiving visitors (游览须知), and the hours of the cable car
// and ropeways from the transit data. All in Beijing time, as guidance; the notices on site decide. The weather comes
// from our own server (weather_proxy.py, 高德's forecast for 青阳县); without it, or without a network, the block simply
// has no weather rows.

// Sunrise and sunset (NOAA's simplified solar position, about a minute's accuracy at this latitude), for a flat horizon
// at 九华街: ridges in the way make the real sunrise later in the valley, and 天台's height makes it a little earlier.
export function sunTimes(date, lat = 30.48, lon = 117.81) {
  const rad = Math.PI / 180, day = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), 0, 0)) / 864e5);
  const g = 2 * Math.PI / 365 * (day - 1);
  const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const cosH = (Math.cos(90.833 * rad) - Math.sin(lat * rad) * Math.sin(decl)) / (Math.cos(lat * rad) * Math.cos(decl));
  if (Math.abs(cosH) > 1) return null;
  const ha = Math.acos(cosH) / rad, noon = 720 - 4 * lon - eqTime;  // minutes after UTC midnight
  const bj = m => Math.round(m + 480);  // Beijing time
  return {rise: bj(noon - 4 * ha), set: bj(noon + 4 * ha)};
}

// 高德 forecasts by district, and 青阳县's numbers are for the county town on the plain. The sky (sun, cloud, rain) is
// shared across the county well enough; the temperature is not: up on the mountain it is colder by about 0.6 degrees
// for every 100 metres climbed, so the county's highs and lows are carried up to 九华街 and to 天台 by height.
export const COUNTY_ALT = 30, LAPSE = 0.6;
const atHeight = (t, alt) => Math.round(t - (alt - COUNTY_ALT) / 100 * LAPSE);
const sky = d => !d.night || d.night === d.day ? d.day : `${d.day}转${d.night}`;
const span = (d, alt) => `约 ${atHeight(d.low, alt)}–${atHeight(d.high, alt)}°`;

// weather: the server's answer; date: today in Beijing as YYYY-MM-DD; alts: {street, top} heights in metres
export function weatherRows(weather, date, alts) {
  const days = weather?.days || [], i = days.findIndex(d => d.date === date);
  if (i < 0 || !Number.isFinite(days[i].high) || !Number.isFinite(days[i].low)) return [];
  const today = days[i], next = days[i + 1], rows = [['天气', sky(today)], ['九华街', span(today, alts.street)], ['天台', span(today, alts.top)]];
  if (next && Number.isFinite(next.high) && Number.isFinite(next.low)) rows.push(['明天', `${sky(next)} · 九华街${span(next, alts.street)}`]);
  return rows;
}

const clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const WEEK = '日一二三四五六';

export function renderToday(box, transit, now = new Date(), weather = null, alts = {street: 620, top: 1300}) {
  // the date as it is in 九华山, whatever the device's own time zone
  const bj = new Date(now.getTime() + (now.getTimezoneOffset() + 480) * 6e4);
  const sun = sunTimes(bj), date = `${bj.getFullYear()}-${String(bj.getMonth() + 1).padStart(2, '0')}-${String(bj.getDate()).padStart(2, '0')}`;
  const wx = weatherRows(weather, date, alts), rows = [...wx];
  if (sun) rows.push(['日出', clock(sun.rise)], ['日落', clock(sun.set)]);
  rows.push(['寺院', '17:00 停止接待']);
  for (const c of transit?.cableways || []) rows.push([c.name, c.hours]);
  box.replaceChildren();
  const head = document.createElement('div'); head.className = 'today-head';
  const h = document.createElement('h4'); h.textContent = '今天';
  const d = document.createElement('span'); d.textContent = `${bj.getMonth() + 1} 月 ${bj.getDate()} 日 · 周${WEEK[bj.getDay()]}`;
  head.append(h, d);
  const dl = document.createElement('dl'); dl.className = 'today-rows';
  for (const [k, v] of rows) { const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = k; dd.textContent = v; row.append(dt, dd); dl.append(row); }
  const note = document.createElement('p'); note.className = 'today-note';
  note.textContent = (wx.length ? '天气取自高德的青阳县预报；九华街、天台的气温按海拔从县城推算（每高 100 米约低 0.6 度），山上更容易起雾、下雨。' : '') + '北京时间。日出日落按九华街平地估算，群山遮挡时会晚一些；运营时间以现场公示为准。';
  box.append(head, dl, note);
}
