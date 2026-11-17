// The registry of showcase spots (精品点), and the contract a spot's data file follows. index.js builds every spot listed here, so adding a
// temple means writing site/showcase/<slug>.js and listing it in SPOTS below (one import line and one array entry); nothing in index.js,
// props.js or ambience.js changes. A spot with nothing in it builds nothing and costs nothing (no draw call, no per-frame work).
//
// ---------------------------------------------------------------------------------------------------------------------------------
// A SPOT (plain data, world metres: x east, z south, y up; heights come from the terrain unless a prop says otherwise)
//
//   id        'huacheng' ...  a short unique name (the key in counts.spots)
//   centre    [x, z]          the middle of the spot. Its distance cut-off is measured from here: the spot is hidden when the camera's
//                             target is farther than 1,100 m (800 m on phones; 6 % hysteresis) and its effects stop updating
//   pond      true            only 化城寺: the spot owns the pond that app.js passes to createShowcase (ring, level, rail). The pond's
//                             koi and ripples are built, and the paving is cut round it. No other spot has water.
//   notes     {key: {title, text}}   the stickers a tap shows. Every sentence must be backed by a source (the tests check the 化城寺 ones
//                             against geodata.json); a spot may leave it empty. A prop or pick with no note answers no tap.
//   picks     [{x, z, up?, r, note}] invisible tap spheres: centre `up` m (default 3) above the ground at (x, z), radius r, note key
//   paving    [area, ...]     the paved ground; each area (below) is cut round the houses and its own `exclude` rings. All the areas of
//                             a spot are one mesh, one draw call.
//   props     [prop, ...]     the things standing about (below)
//   fences    [fence, ...]    runs of a segment prop (balustrade, wall, rail, lantern wire) laid along a path (below)
//   effects   {pigeons?, smoke?, flags?, koi?, ripples?, birds?}   moving things, all optional (below)
//
//   A paving AREA
//     polygon   [[x, z], ...]  the paved outline. For 'arcs' it must be convex (a concave outline only keeps slabs whose four corners
//                              are inside it). Make it generous: house walls, `exclude` rings and the pond cut it back.
//     pattern   'arcs'   slabs in concentric rings round `centre` (the pond's centroid when the spot has a pond, else the polygon's
//                        centroid), the courses 0.5 m deep with their joints staggered: the 化城寺 plaza
//               'bond'   running bond: straight rows `slab.depth` wide (default 0.6 m) along `direction`, slabs lenMin-lenMax long (1.2-1.6),
//                        each row's joints staggered by a random start
//               'flags'  large square flagstones, a grid of `slab.size` metres (default 1.2) with aligned joints, along `direction`
//     centre    [x, z]   (arcs) the middle of the arcs; (bond, flags) the point the grid is measured from
//     direction degrees  (bond, flags) the way the rows run, in the yaw convention below: 0 = east, 90 = north (default 0)
//     slab      {depth?, lenMin?, lenMax?, size?}   slab size in metres (arcs: depth .5; bond: depth .6; flags: size 1.2)
//     tones     ['#rrggbb', ...]  slab colours (each slab picks one and is shaded a little; ~7 % take the fourth), default four warm greys
//     joint     colour of the joints between slabs (desktops draw them; phones do not), default '#5e5a53'
//     kerb      false to leave off the 0.05 m-high kerb where the paving meets open ground (default on); kerbColor '#6b665c'
//     exclude   [[[x, z], ...], ...]  rings of stonework built elsewhere (a stair, a terrace): the slabs stop at their outline and no
//                        prop or pigeon is put inside them (keep props 0.3 m clear)
//     lift      metres the slabs ride above the ground (default 0.2); they stand on the highest ground within half a metre, so slabs at a
//                        wall or stair never sink under a grass bank. seed: changes the random joints (default 3)
//   Paved ground is also what props stand on: a prop on a paved slab is lifted by `lift`. heightAt does not know terraces and stair
//   landings built elsewhere: a prop that stands on one gives its own height with `y`.
//
//   A PROP  {kind, x, z, yaw?, scale?, color?, w?, d?, h?, variant?, n?, mirror?, y?, name?, note?, group?, filler?, on?}
//     kind     one of PROP_KINDS (props.js; the preview is scripts/showcase-preview/props.html?kind=...)
//     x, z     where it stands. yaw: degrees about the vertical (THREE rotateY): 0 faces east (+x), 90 faces north (-z), -90 south, 180 west
//              (a prop's front is its +x side). scale multiplies the map's own 1.25 enlargement (the fence kinds, platform, steps, lotus
//              pad, wish tree and plane tree are drawn at true size)
//     color, w, d, h, variant, n   the options of the kinds that take them: each kind's comment in props.js names them (color: a parasol's
//              canopy, a flag's cloth, a stone's tone, the characters on a stele; w, d, h: size in metres; variant: the second form of a
//              kind such as flagpole 'pennant', pagodaCenser 'bells'; n: tiers). Kinds ignore the options they do not use.
//     y        absolute height of the prop's base in metres, for a prop standing on a terrace, landing or stair top that the terrain
//              does not know. Without it the prop stands on the lowest ground under its footprint (plus the paving's lift on paved ground).
//     name     a label other parts of the spot refer to (a censer's name is how `effects.smoke` attaches smoke to it)
//     note     key into `notes`; a noted prop answers a tap (a bounding sphere; the stone platform an oriented box)
//     group    'temple' | 'pond' | 'plaza' | any word. Only 'pond' means anything (left out when the spot has no pond)
//     filler   true: a lowPower build may leave this one out (every third filler)
//     on       free text for the reader (what the prop stands on); it has no effect, use `y`
//
//   A FENCE  {kind, path: [[x, z], ...], closed?, face?, y?, scale?, color?, variant?, h?, group?, id?}
//     kind is one of FENCE_KINDS (props.js): whiteBalustrade, redClothFence, chainRail, reliefWall, yellowWall, lanternWire. Each edge of
//     `path` is cut into whole segments (about 1.8 m for the rails, 3 m for the walls and the lantern wire; stretched a little so they meet
//     exactly), every segment a prop standing on the ground (or at height `y`), so a fence follows a slope in steps. The front of a segment
//     faces the left of the way of travel seen on the map with north up (face: 'right' for the other side); closed: true joins the last
//     point to the first. scale makes the segments bigger and fewer. Corners are plain butt joints: put a vertex at the corner.
//     lanternWire hangs from a wire at the prop's top (1.2 m): set y to the eave height minus 1.2.
//
//   EFFECTS
//     pigeons  {count?, spread?, hubs?: [{x, z, s, w}]}   needs paving; they stand on the slabs, 130 on desktops (the plaza's number is a
//                                judgement), 55 on phones. 2 draw calls. Only where a dossier photographs birds in numbers.
//     smoke    [{prop: name, scale?, dy?} | {x, z, y?, scale?}]  incense smoke: out of the top of the named censer prop (pagodaCenser,
//                                tripodCenser, kioskCenser report where their smoke leaves them; dy lifts it), or from a point
//                                (y m above the ground). 1 draw call however many sources.
//     flags    [{x, z, yaw?, height?, colors?}]  a tall pole with a waving five-colour banner (幡). 2 draw calls. Only where photographed.
//     koi, ripples, birds   化城寺 only (they need the pond).
//
// COST. Each spot must stay within 8 draw calls: the paving 1, the props 1 (every prop, fence segment included, is merged into one mesh),
// props with a lit part (glow) +1, their dusk halos +1, the dusk light pools +1 (only stone lanterns, lanterns and lamps), smoke 1, flags 2,
// pigeons 2, the pond's koi 2 and ripples 1. A spot with pigeons has to do without something else. Triangles: keep a spot under about
// 26,000 on desktops and 13,000 on phones (the 化城寺 plaza is 24,700 / 10,700; a 1.8 m balustrade segment is ~80, so 100 m of fence ~4,400).
// The camera shows at most two spots at once in practice (they are hundreds of metres apart; each has its own cut-off).
//
// EVIDENCE. A spot is dressed only from what the dossier (build/showcase/ref/<temple>/dossier.md, sections 3 and 5) and its photos show;
// say in a comment above each group of props which photo it comes from and what is only estimated. Nothing imagined: the first version of
// the 化城寺 spot was imagined and the owner threw it out.
//
// Things the dossiers say are NOT yet known (positions, which way a gate faces, sizes) must be asked of the owner, not guessed: a spot
// that is partly known should leave out what it does not know. Props go on the TERRAIN the map has; terraces, stairs and the halls
// themselves are built in app.js / site/temples (not here), so props that stand on them need `y`.
// ---------------------------------------------------------------------------------------------------------------------------------
import {huacheng} from './huacheng.js';
import {roushen} from './roushen.js';
import {qiyuan} from './qiyuan.js';
import {baisui} from './baisui.js';
import {dongya} from './dongya.js';
import {tiantai} from './tiantai.js';
import {ganlu} from './ganlu.js';
import {zhantan} from './zhantan.js';
import {changsheng} from './changsheng.js';
import {shangchantang} from './shangchantang.js';
import {xiaotiantai} from './xiaotiantai.js';
import {tonghui} from './tonghui.js';
import {fahua} from './fahua.js';
import {taibai} from './taibai.js';
import {julong} from './julong.js';
import {huatian} from './huatian.js';
import {xitian} from './xitian.js';
import {longchi} from './longchi.js';
import {huixiangge} from './huixiangge.js';
import {wanfota} from './wanfota.js';
import {shenguang} from './shenguang.js';
import {fuhu} from './fuhu.js';
import {laohudong} from './laohudong.js';
import {lianshe} from './lianshe.js';
import {chaoyin} from './chaoyin.js';
import {shengman} from './shengman.js';
import {jieyin} from './jieyin.js';
import {lianhua} from './lianhua.js';
import {jiulian} from './jiulian.js';
import {xiangshan} from './xiangshan.js';
import {minyuan} from './minyuan.js';
import {haihui} from './haihui.js';
import {dajue} from './dajue.js';
import {huiju} from './huiju.js';
import {huayandong} from './huayandong.js';
import {jixiang} from './jixiang.js';
import {cuiyun} from './cuiyun.js';
import {zhenru} from './zhenru.js';
import {zhaoyin} from './zhaoyin.js';
import {wenshudong} from './wenshudong.js';

export const SPOTS = [huacheng, roushen, qiyuan, baisui, dongya, tiantai, ganlu,
  zhantan, changsheng, shangchantang, xiaotiantai, tonghui, fahua, taibai, julong, huatian, xitian, longchi, huixiangge, wanfota, shenguang, fuhu, laohudong, lianshe, chaoyin, shengman, jieyin, lianhua, jiulian, xiangshan, minyuan, haihui, dajue, huiju, huayandong, jixiang, cuiyun, zhenru, zhaoyin, wenshudong];
