// 九华集章: with 我的位置 switched on, walking up to a temple stamps it into a small collection kept on this device (no
// account, nothing uploaded). Only a fresh, reasonably accurate fix inside the temple's reach counts, so the stamp means
// "I was here". The collection lives in 我的行程: stamps gathered in red, the rest waiting in grey.
import {placeId} from './map-data.js';

const REACH = 70, MAX_ACCURACY = 60;  // metres from the temple's point; worst fix accuracy accepted
const LEGACY_KEY = 'stamps';
const today = (now = Date.now()) => new Date(now + 480 * 6e4).toISOString().slice(0, 10);
const keyOf = p => p.placeId || p.id || p.n;
const stampKey = p => 'stamp.' + keyOf(p);
function validDate(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const time = Date.parse(date);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date;
}

// A tilt per temple, the same every time, so a page of stamps looks pressed by hand rather than laid out by machine.
const tilt = n => { let h = 0; for (const c of n) h = (h * 31 + c.codePointAt(0)) | 0; return (((h % 13) + 13) % 13) - 6; };

export function createStamps({temples, allTemples = temples, store, nameOf, onStamp, now = Date.now}) {
  const mem = Object.create(null);
  let legacyRaw, legacy;
  function legacyStamps() {
    const raw = store.get(LEGACY_KEY);
    if (raw !== legacyRaw) {
      legacyRaw = raw; legacy = null;
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) legacy = parsed;
      } catch {}
    }
    return legacy;
  }
  const isTemple = p => temples.includes(p);
  const altIds = p => {
    const aliases = p.aliases || [];
    return [keyOf(p), p.n, p.id, ...aliases, ...aliases.map(placeId)].filter(Boolean);
  };
  function dateOf(p) {
    const key = stampKey(p), current = store.get(key);
    if (validDate(current)) { mem[key] = current; return current; }
    if (validDate(mem[key])) return mem[key];
    const ids = altIds(p);
    for (const id of ids) {
      const altKey = 'stamp.' + id;
      if (altKey === key) continue;
      const found = store.get(altKey);
      if (validDate(found)) { mem[key] = found; store.set(key, found); return found; }
    }
    const old = legacyStamps();
    if (!old) return '';
    const legacyKey = ids.find(k => validDate(old[k]));
    if (legacyKey === undefined) return '';
    // Other tabs may still read the legacy map. Only write this temple's new key.
    const found = old[legacyKey];
    mem[key] = found;
    store.set(key, found);
    return found;
  }
  const has = p => !!dateOf(p);

  // A fix belongs to the nearest temple within reach, even if it already has a stamp.
  function check(point) {
    if (!point || !(point.accuracy <= MAX_ACCURACY)) return null;
    let best = null, bd = REACH;
    for (const p of allTemples) { const d = Math.hypot(p.x - point.x, p.z - point.z); if (d <= bd) { bd = d; best = p; } }
    if (!best || !isTemple(best) || has(best)) return null;
    const date = today(now()), key = stampKey(best);
    mem[key] = date;
    store.set(key, date);
    onStamp?.(best);
    return best;
  }

  function seal(p, small = false) {
    const date = dateOf(p), on = !!date, s = document.createElement(small ? 'span' : 'button');
    s.className = 'seal' + (on ? ' on' : '') + (small ? ' small' : '');
    s.style.setProperty('--tilt', tilt(p.n) + 'deg');
    const name = nameOf(p).replace(/[(（].*$/, '');
    // Read top to bottom from the right, with up to three characters per column.
    const t = document.createElement('span'), shown = name.slice(0, 6); t.className = 'seal-name'; t.dataset.len = shown.length; t.textContent = shown; s.append(t);
    if (!small) { s.type = 'button'; s.setAttribute('aria-label', on ? `${name}：${date} 已盖章` : `${name}：还没盖章`); }
    return s;
  }

  // The collection, for 我的行程. pick(p) opens that temple's card.
  function render(box, pick) {
    const stamps = temples.map(p => ({place:p, date:dateOf(p)}));
    const n = stamps.filter(stamp => stamp.date).length, head = document.createElement('div'); head.className = 'stamps-head';
    const h = document.createElement('h3'); h.textContent = '九华集章';
    const count = document.createElement('span'); count.className = 'stamps-count'; count.textContent = `${n} / ${temples.length}`;
    head.append(h, count);
    const note = document.createElement('p'); note.className = 'stamps-note';
    note.textContent = n ? '到了寺院，点右侧定位按钮，走到寺门附近就会自动盖章。只记在这台手机上。' : '到了寺院，点右侧定位按钮打开“我的位置”，走到寺门附近会自动盖上一枚章。只记在这台手机上，不上传。';
    const grid = document.createElement('div'); grid.className = 'stamps-grid';
    stamps.sort((a, b) => Boolean(b.date) - Boolean(a.date) || a.date.localeCompare(b.date) || (a.place.p || 9) - (b.place.p || 9));
    for (const {place} of stamps) { const s = seal(place); s.onclick = () => pick(place); grid.append(s); }
    box.replaceChildren(head, note, grid);
  }

  // One line for a temple's card: stamped on which day, or how to get the stamp.
  function cardLine(p) {
    if (!isTemple(p)) return null;
    const date = dateOf(p), row = document.createElement('p'); row.className = 'stamp-line' + (date ? ' on' : '');
    const [, m, d] = date.split('-').map(Number);
    row.append(seal(p, true), document.createTextNode(date ? `已盖章 · ${m} 月 ${d} 日` : '集章：到这里打开“我的位置”，走近寺门自动盖章'));
    return row;
  }
  return {check, render, cardLine, seal, has, isTemple, get count() { return temples.filter(has).length; }};
}
