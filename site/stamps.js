// 九华集章: with 我的位置 switched on, walking up to a temple stamps it into a small collection kept on this device (no
// account, nothing uploaded). Only a fresh, reasonably accurate fix inside the temple's reach counts, so the stamp means
// "I was here". The collection lives in 我的行程: stamps gathered in red, the rest waiting in grey.
const REACH = 70, MAX_ACCURACY = 60;  // metres from the temple's point; worst fix accuracy accepted
const KEY = 'stamps';

// A tilt per temple, the same every time, so a page of stamps looks pressed by hand rather than laid out by machine.
const tilt = n => { let h = 0; for (const c of n) h = (h * 31 + c.codePointAt(0)) | 0; return (h % 13) - 6; };

export function createStamps({temples, store, nameOf, onStamp}) {
  let got = {};
  try { got = JSON.parse(store.get(KEY) || '{}') || {}; } catch { got = {}; }
  const save = () => store.set(KEY, JSON.stringify(got));
  const isTemple = p => temples.includes(p);
  const has = p => !!got[p.n];
  const today = () => new Date(Date.now() + (new Date().getTimezoneOffset() + 480) * 6e4).toISOString().slice(0, 10);

  // A fix from the location tracker: stamp the nearest unstamped temple within reach, if any.
  function check(point) {
    if (!point || !(point.accuracy <= MAX_ACCURACY)) return null;
    let best = null, bd = REACH;
    for (const p of temples) { if (has(p)) continue; const d = Math.hypot(p.x - point.x, p.z - point.z); if (d <= bd) { bd = d; best = p; } }
    if (!best) return null;
    got[best.n] = today(); save(); onStamp?.(best);
    return best;
  }

  function seal(p, small = false) {
    const on = has(p), s = document.createElement(small ? 'span' : 'button');
    s.className = 'seal' + (on ? ' on' : '') + (small ? ' small' : '');
    s.style.setProperty('--tilt', tilt(p.n) + 'deg');
    const name = nameOf(p).replace(/[(（].*$/, '');
    // up to four characters, read top to bottom from the right as on a real seal: four go in two columns of two
    const t = document.createElement('span'), shown = name.length > 4 ? name.slice(0, 4) : name; t.className = 'seal-name'; t.dataset.len = shown.length; t.textContent = shown; s.append(t);
    if (!small) { s.type = 'button'; s.setAttribute('aria-label', on ? `${name}：${got[p.n]} 已盖章` : `${name}：还没盖章`); }
    return s;
  }

  // The collection, for 我的行程. pick(p) opens that temple's card.
  function render(box, pick) {
    const n = temples.filter(has).length, head = document.createElement('div'); head.className = 'stamps-head';
    const h = document.createElement('h3'); h.textContent = '九华集章';
    const count = document.createElement('span'); count.className = 'stamps-count'; count.textContent = `${n} / ${temples.length}`;
    head.append(h, count);
    const note = document.createElement('p'); note.className = 'stamps-note';
    note.textContent = n ? '到了寺院，点右侧定位按钮，走到寺门附近就会自动盖章。只记在这台手机上。' : '到了寺院，点右侧定位按钮打开“我的位置”，走到寺门附近会自动盖上一枚章。只记在这台手机上，不上传。';
    const grid = document.createElement('div'); grid.className = 'stamps-grid';
    const order = [...temples].sort((a, b) => has(b) - has(a) || (got[a.n] || '').localeCompare(got[b.n] || '') || (a.p || 9) - (b.p || 9));
    for (const p of order) { const s = seal(p); s.onclick = () => pick(p); grid.append(s); }
    box.replaceChildren(head, note, grid);
  }

  // One line for a temple's card: stamped on which day, or how to get the stamp.
  function cardLine(p) {
    if (!isTemple(p)) return null;
    const row = document.createElement('p'); row.className = 'stamp-line' + (has(p) ? ' on' : '');
    const [, m, d] = (got[p.n] || '').split('-').map(Number);
    row.append(seal(p, true), document.createTextNode(has(p) ? `已盖章 · ${m} 月 ${d} 日` : '集章：到这里打开“我的位置”，走近寺门自动盖章'));
    return row;
  }
  return {check, render, cardLine, seal, has, isTemple, get count() { return temples.filter(has).length; }};
}
