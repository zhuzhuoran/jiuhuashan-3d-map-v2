// 今天: one block under the recommended routes with what a visitor plans the day around — sunrise and sunset worked out
// on this device (no network: a WeChat page may have none), when the temples stop receiving visitors (游览须知), and the
// hours of the cable car and ropeways from the transit data. All in Beijing time, as guidance; the notices on site decide.

// Sunrise and sunset (NOAA's simplified solar position, about a minute's accuracy at this latitude), for a flat horizon
// at 九华街: ridges in the way make the real sunrise later in the valley, and 天台's height makes it a little earlier.
export function sunTimes(date, lat = 30.48, lon = 117.81) {
  const bj = new Date(date.getTime() + 480 * 6e4), year = bj.getUTCFullYear();
  const rad = Math.PI / 180, day = Math.floor((Date.UTC(year, bj.getUTCMonth(), bj.getUTCDate()) - Date.UTC(year, 0, 0)) / 864e5);
  const g = 2 * Math.PI / 365 * (day - 1);
  const eqTime = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const cosH = (Math.cos(90.833 * rad) - Math.sin(lat * rad) * Math.sin(decl)) / (Math.cos(lat * rad) * Math.cos(decl));
  if (Math.abs(cosH) > 1) return null;
  const ha = Math.acos(cosH) / rad, noon = 720 - 4 * lon - eqTime;  // minutes after UTC midnight
  const beijingMinutes = m => Math.round(m + 480);
  return {rise: beijingMinutes(noon - 4 * ha), set: beijingMinutes(noon + 4 * ha)};
}

const clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const WEEK = '日一二三四五六';

// Compare the clock only with a single unconditional interval. Qualified schedules keep the source wording.
export function transitStatus({route, hours}, now) {
  const text = String(hours || '').trim();
  if (!text) return null;
  const span = /^(\d{1,2}):([0-5]\d)\s*[–—-]\s*(\d{1,2}):([0-5]\d)$/.exec(text);
  const [from, to] = span ? [+span[1] * 60 + +span[2], +span[3] * 60 + +span[4]] : [];
  if (!span || from >= to || to > 1440) {
    const times = text.split(/[，；;]\s*(?=[^，；;:()（）]+\s*\d{1,2}:\d{2})/);
    return ['schedule', route + ' · 班次参考', times];
  }
  if (now < from) return ['shut', route + '未到公示时段', clock(from) + ' 起'];
  if (now >= to) return ['shut', route + '已过公示时段', clock(to) + ' 结束'];
  return [to - now <= 60 ? 'soon' : 'ok', route + '在公示时段内', '约 ' + clock(to) + ' 结束'];
}

export function returnCutoffNotices(transit, nowMinutes) {
  const rows = (transit?.cableways || [])
    .map(c => transitStatus({route: c.name, hours: c.hours}, nowMinutes))
    .filter(row => row?.[0] === 'soon' || row?.[0] === 'shut');
  if (rows.length) {
    const busSource = transit.routes?.find(r => r.id === 'bus')?.sources?.[0];
    rows.push(['reference', '景交车末班因方向与季节而异，请以现场公示为准', busSource]);
  }
  return rows;
}

export function renderToday(box, transit, now = new Date()) {
  // the date as it is in 九华山, whatever the device's own time zone
  const bj = new Date(now.getTime() + 480 * 6e4);
  const sun = sunTimes(now), rows = [];
  if (sun) rows.push(['日出', clock(sun.rise)], ['日落', clock(sun.set)]);
  rows.push(['寺院', '17:00 停止接待']);
  for (const c of transit?.cableways || []) rows.push([c.name, c.hours]);
  box.replaceChildren();
  const head = document.createElement('div'); head.className = 'today-head';
  const h = document.createElement('h4'); h.textContent = '今天';
  const d = document.createElement('span'); d.textContent = `${bj.getUTCMonth() + 1} 月 ${bj.getUTCDate()} 日 · 周${WEEK[bj.getUTCDay()]}`;
  head.append(h, d);
  const dl = document.createElement('dl'); dl.className = 'today-rows';
  for (const [k, v] of rows) { const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = k; dd.textContent = v; row.append(dt, dd); dl.append(row); }
  const note = document.createElement('p'); note.className = 'today-note';
  note.textContent = '北京时间。日出日落按九华街平地估算，群山遮挡时会晚一些；运营时间以现场公示为准。';
  box.append(head, dl, note);
}
