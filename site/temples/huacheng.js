// 化城寺: the data corrections the owner made on 2026-11-17, and the granite stair and terrace in front of the gate hall
// (灵官殿). The four-range temple itself (the halls, the gate front with its plaques and lanterns) is drawn by app.js on the
// mapped footprint; it publishes the gate's frame as kit.landmark('化城寺') for this module.
// Evidence: the owner's photos of the gate and forecourt (2026-11), Esri imagery, the owner's screenshot circles.
export const name = '化城寺';

export const corrections = {
 dropBuildings: [
  {id: 'overture-d74ded60-e71b-455c-8780-4703e39030ff', why: 'owner 2026-11-17, circled on a screenshot: no house stands on 化城广场 east of the pond; this roofprint was 娘娘塔, an open-air stone platform with trees (drawn by the showcase, site/showcase/huacheng.js)'}],
 movePlaces: {
  '娘娘塔': {to: [-1326.3, 173.2], confirmed: 'owner 2026-11-17', why: 'owner 2026-11-17 in the phone preview: 娘娘塔 is the open stone platform on the plaza\'s east edge, not the listing point in the middle of the plaza',
   note: '业主 2026-11-17 在手机预览里指认：娘娘塔是广场东缘的露天石台（没有屋顶，台上三棵梧桐），标签从广场中间的收录点移到石台上。'}}};

// The forecourt, in the gate's frame (local metres: +z from the temple toward the pond, x across; the gate's front wall
// is at z = hl). A broad granite stair comes straight down from a flagged terrace at the doors to the pond walkway, in
// three flights side by side between two smooth sloping ramps; halfway down each ramp a weathered stone lion sits on a
// tall rough plinth, facing the pond; at the foot a low landing a few steps above the walkway runs the full width. It
// fills the gap between the two mapped houses beside it (x −8 … 5.5): 12.4 m wide with its middle flight a metre west
// of the middle door, as on the photo; its foot about 15.5 m out from the mapped front. The ground under all of it is
// cut out of the terrain, so no grass shows through.
const XW = -8, XE = 5.5, zW = 53.6, xWest = z => XW - 1.5 * Math.min(1, Math.max(0, (z - 37.9) / 14.9)); // the west house's wall runs from x −8 to −9.5
const frameOf = L => { const c0 = Math.cos(L.rot), s0 = Math.sin(L.rot); return {c0, s0, local: (x, z) => { const dx = x - L.cx, dz = z - L.cz; return [dx * c0 - dz * s0, dx * s0 + dz * c0]; }}; };
// where the forecourt's stone lies (world x, z), declared before the roads are laid: their shoulders and pale bands stay off it
const coversOf = L => { const {c0, s0} = frameOf(L); return (x, z) => { const dx = x - L.cx, dz = z - L.cz, lx = dx * c0 - dz * s0, lz = dx * s0 + dz * c0; return lz > L.hl - 1.5 && (lz < 34 ? Math.abs(lx) < L.hw : lz < zW + .3 && lx > xWest(lz) && lx < XE); }; };

export function plan(kit) { const L = kit.landmark('化城寺'); if (!L) return; const covers = coversOf(L), {local} = frameOf(L);
 kit.reserve('huacheng-forecourt', {covers, under: (x, z) => covers(x, z) && local(x, z)[1] < zW - .5}); } // under: well inside, clear of the walkway's edge

export function build(kit) { const L = kit.landmark('化城寺'); if (!L) return;
 const {group: g, fine, y0, hw, hl, wp, gateFloor: yf} = L, {local} = frameOf(L), roadAt = kit.roadAt;
 const X0 = -7.2, X1 = 5.2, zF = 44.9, td = .36, tdF = .36, hrF = .15, FL = [[X0, -4.6], [-3.4, 1.4], [2.6, X1]], RA = [[-4.6, -3.4], [1.4, 2.6]];
 const terr = (x, z) => kit.heightAt(...wp(x, z)) - y0, walkAt = x => { const q = roadAt(...wp(x, 54.3), 2.6, -1, true); return q ? q[2] + .17 - y0 : terr(x, 53.5); };
 const wW = walkAt(XW), wE = walkAt(XE), wl = x => wW + (wE - wW) * (x - XW) / (XE - XW), wMin = Math.min(wW, wE);
 // landing: three steps above the walkway at its high end, and never under the lane that is mapped down the forecourt
 const lane = []; for (let z = zF - 7; z < zW - 2.5; z += .5) for (let x = X0; x <= X1; x += .5) { const q = roadAt(...wp(x, z), 1); if (q) lane.push([z, q[2] + .17 - y0]); }
 let yl = Math.max(wW, wE) + 3 * hrF, n = 26, hr = .22, zT = zF - n * td;
 for (let it = 0; it < 5; it++) { n = Math.max(12, Math.round((yf - yl) / .22)); hr = (yf - yl) / n; zT = zF - n * td; let need = 0;
  for (const [z, h] of lane) { const top = z < zT ? yf : z < zF ? yf - Math.min(n, Math.ceil((z - zT) / td)) * hr : yl; need = Math.max(need, h + .1 - top); }
  if (need < .01) break; yl += need; }
 const K = Math.ceil((yl - wMin) / hrF - 1e-6), zL = zW - K * tdF;
 let lo = 1e9; for (let z = hl; z <= zW; z += 2) for (let x = -hw; x <= hw; x += 2) lo = Math.min(lo, terr(x, z)); lo = Math.min(lo, wMin) - 1.5;
 // the ground cut: under the terrace, stair and landing, a little inside their edges, reaching in under the hall's front wall and porch floor
 const ci = kit.cutInset, cut = [[-5.9 + ci, hl - 2.2], [5.9 - ci, hl - 2.2], [5.9 - ci, hl - .6], [hw - ci, hl - .6], [hw - ci, 34 - ci], [XE - ci, 34 - ci], [XE - ci, zW], [xWest(zW) + ci, zW], [XW + ci, 37.9], [XW + ci, 34 - ci], [-hw + ci, 34 - ci], [-hw + ci, hl - .6], [-5.9 + ci, hl - .6]];
 kit.stairPlan({parent: g, fine, y0, frame: {at: wp, local, rot: L.rot, cx: L.cx, cz: L.cz}, tile: 2.4,
  porch: [-5.9, 5.9, hl - 1.5, hl], platforms: [[-hw, hw, hl, 34], [XW, XE, 34, zT]], parapets: [...[-1, 1].map(s => [s * (hw - .15), s * (hw + .15), hl + .1, 34]), [-hw, XW, 33.7, 34], [XE, hw, 33.7, 34]],
  runs: [{zTop: zT, zBottom: zF, n, tread: td, riser: hr, yTop: yf, yBottom: yl}], flights: FL, ramps: RA, lions: {run: 0, plinth: 1.2},
  cheeks: [{x: xWest, inner: X0, z: [zT, zW], out: -.4}, {x: () => X1, inner: XE, z: [zT, zF], out: .4}], // west along the house all the way down, east beside the flights
  landing: {x: [XW, XE], z: [zF, zL], y: yl}, foot: {K, tread: tdF, riser: hrF, walk: wl, x: [XW, XE], wW, wE}, lo, cut, surfX: X0,
  covers: coversOf(L), lane: [-Infinity, .5]}); } // down the stair walkers keep to the middle flight, clear of the east ramp and its lion
