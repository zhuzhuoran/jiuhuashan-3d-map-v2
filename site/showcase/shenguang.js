// 神光岭广场: what stands on the stage plaza and the upper terrace. The levels, walls and stairs are built in ../temples/shenguang.js
// (its courts give the props their heights through levelAt). Evidence: build/showcase/ref/shenguang/ (the owner's photos of
// 2026-11-17). Only what owner_2, owner_3, owner_4 and owner_7 show is placed; positions are read off those photos (±6 m, the
// satellite image is older than all of it). The big props are given scale .8 so they stand at their true size (the map draws small
// things 1.25× larger; these are building-sized, beside a wall of known length).
//   relief wall    owner_4, owner_3: the scroll-shaped wall under the lawn platform, its flat back on the platform's south-east edge.
//   event stage    owner_2, owner_3, owner_4: red platform with the framed screen, in front of the wall's north-east half.
//                  It is an event set dated 2025 and may be temporary.
//   lantern towers owner_2: a two-mast tower on the left (south-west) just behind the top step, one mast on the right a little
//                  further back, standing behind the stall row.
//   stalls         owner_2: left, a navy two-storey container nearest the steps, then three white single-storey kiosks; right, three
//                  cream/white two-storey containers (the first two with a roof terrace, the third with a glass upper floor), then
//                  three white single-storey kiosks. Counts beyond the first two on each side are read from a row partly hidden
//                  by the lantern towers and may be off by one or two.
//   sculpture      owner_2: the ring of plum-blossom and fan shapes on a black post, on the axis a few metres behind the top step.
//   heart          owner_2: the big red heart, left of the axis about 18 m behind the top step.
//   kiosk          owner_3: the small timber kiosk at the top of the stage stair, on its north-east side.
// Not here: benches, bins, lamps, flags, people and plants (none placed from imagination); no tap notes (the place has no story).
import {FRAME, LEVEL} from '../temples/shenguang.js';

const {P} = FRAME, S = .8;
// yaw (degrees, 0 = east, 90 = north) of a facing direction given in the frame (l, q)
const yawOf = (dl, dq) => { const x = dl * FRAME.L[0] + dq * FRAME.Q[0], z = dl * FRAME.L[1] + dq * FRAME.Q[1]; return +(Math.atan2(-z, x) * 180 / Math.PI).toFixed(1); };
const at = (l, q) => { const [x, z] = P(l, q); return {x, z}; };
// a point s metres along an edge (frame points a → b), pushed in metres toward the plaza's inside (sign: which side is inside)
const along = (a, b, s, inset, sign) => { const d = [b[0] - a[0], b[1] - a[1]], len = Math.hypot(...d), u = [d[0] / len, d[1] / len], n = [-u[1] * sign, u[0] * sign];
 return {p: [a[0] + u[0] * s + n[0] * inset, a[1] + u[1] * s + n[1] * inset], n}; };
// the plaza's side edges (frame): south-west from the flight's south end toward the wall, north-east from its north end
const SW = [[8, -76.2], [19.5, -49.6]], NE = [[-14.1, -71.7], [-28.3, -30.2]];
const stall = (edge, sign, s, variant) => { const {p, n} = along(...edge, s, 1.8, sign); return {kind: 'containerStall', variant, ...at(...p), yaw: yawOf(...n), scale: S, w: 6, d: 3, on: 'stage plaza'}; };
// the axis: from the middle of the flight's top edge toward the wall
const M0 = [(-14.1 + 8) / 2, (-71.7 - 76.2) / 2], AX = [.2, .98], LEFT = [.98, -.2], ax = (d, side) => [M0[0] + AX[0] * d + LEFT[0] * side, M0[1] + AX[1] * d + LEFT[1] * side];
const toFlight = yawOf(-AX[0], -AX[1]), toPlaza = yawOf(0, -1);

export const shenguang = {
  id: 'shenguang',
  place: '神光岭广场',   // the geodata place (it has no story, so there are no tap notes)
  centre: [-1900, -68],   // the middle of the stage plaza, map metres; the distance cut-off is measured from here
  notes: {},
  picks: [],
  paving: [],
  props: [
    // owner_4, owner_3: the relief wall, back on the platform's south-east edge (l -17..18.5), as high as the platform over the plaza
    {kind: 'reliefWall', ...at(.75, -10.5), yaw: toPlaza, w: 35.5, h: +(LEVEL.platform - LEVEL.plaza).toFixed(2), y: LEVEL.plaza, on: 'stage plaza, against the terrace'},
    // owner_2 (measured against the people by it), owner_3, owner_4: the stage in the wall's NORTH-EAST half, its framed decor (about
    // 10.5 m wide, 4.3 m high; the prop's true-size defaults) centred about 11.5 m from the wall's north-east end (l -17), the platform's
    // back 0.35 m in front of the relief; the prop's decor sits 1.44 m toward its −z (north-east) of its origin
    {kind: 'eventStage', ...at(-17 + 11.5 + 1.44, -10.5 - .85 - .35 - 3), yaw: toPlaza, scale: S, on: 'reliefWall'},   // `on`: it stands against the wall (the overlap check),
    // owner_2: lantern towers — the two-mast one front left, the single one right, behind the stall row
    {kind: 'lanternTower', variant: 'pair', ...at(...ax(6, 8)), yaw: yawOf(...AX), scale: S, h: 12, on: 'stage plaza'},
    {kind: 'lanternTower', variant: 'single', ...at(...along(...NE, 8.2, -2.6, -1).p), yaw: yawOf(.946, .324), scale: S, h: 12, on: 'bank behind the stalls'},
    // owner_2: the sculpture on the axis and the heart left of it
    {kind: 'ringSculpture', ...at(...ax(8, 0)), yaw: toFlight, scale: S, h: 7, on: 'stage plaza'},
    {kind: 'heartSculpture', ...at(...ax(18, 9)), yaw: toFlight - 25, scale: S, h: 2, on: 'stage plaza'},
    // owner_2: the stall rows, nearest the steps first
    stall(SW, 1, 11, 'navy'), stall(SW, 1, 17.2, 'white1'), stall(SW, 1, 23.4, 'white1'), stall(SW, 1, 29.6, 'white1'),
    stall(NE, -1, 4.6, 'white2'), stall(NE, -1, 10.8, 'white2'), stall(NE, -1, 17, 'white2'), stall(NE, -1, 23.2, 'white1'), stall(NE, -1, 29.4, 'white1'), stall(NE, -1, 35.6, 'white1'),
    // owner_3: the timber kiosk at the top of the stage stair, north-east side, on the upper terrace
    {kind: 'timberKiosk', ...at(-28, -6.5), yaw: toPlaza, scale: S, w: 4, d: 3, on: 'upper terrace'},
  ],
  fences: [],
  effects: {},
};
