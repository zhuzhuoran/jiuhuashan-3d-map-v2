// =====================================================================================================================
// TEMPLES: one module per temple (huacheng.js, roushen.js, qiyuan.js, baisui.js, dongya.js, tiantai.js, ganlu.js).
// This comment is the whole contract: a temple module needs nothing from app.js. Edit only your own module file; do not
// edit this file, kit.js, corrections.js or app.js (if the kit lacks something, say so in your report).
// =====================================================================================================================
//
// WHAT CHANGED IN KIT v2 (2026-11-17). Your module keeps working unchanged; these are the differences you will see:
//  - ROOFS (hall, gateTower, pavilion) are rebuilt: deep eaves with a visible thickness (fascia) and a dark underside
//    (soffit), a concave sweep from the ridge down to the eave, corners that rise AND push out (飞檐翘角) with upturned horns
//    on the corner ridges, a main ridge with end ornaments; 歇山 shows its triangular 山花 gable over the lower slope. Your
//    `lift` is now the corner rise in metres (`upturn` is the same thing; 0 = straight corners); new: `project` (how far the
//    corners push out; default upturn × .55), `overhang` (eave beyond the walls; default .09 × (width + depth)/2 + .6,
//    1.4–3 m), `ridge: false` (no ridge bar), `ridgeColor`, `soffit` (underside colour). Beyond 1.9 km the map shows the
//    v1 roof instead (same cost as before); budgets count the near roof.
//  - 重檐 halls: the upper storey is sized from the hall, not the porch (upperWidth / upperDepth, default 75 % × 68 %), and
//    always shows at least 1.6 m of wall between the lower roof and the upper eave (height is raised if needed). New:
//    `upperWall` (a colour, or 'lattice' for a dark timber lattice storey), `band` (a coloured band where the upper storey
//    meets the lower roof), `skirtRise`. hall `podiumFace: 'stone'` gives a coursed-stone podium instead of plain stone.
//  - pavilion: two-tier drums are a short dark lattice band with red posts (`drumHeight` 1.1, `drumColor`).
//  - NEW court() + corrections.courts: level stone ground cut into the slope (retaining wall / cut bank / balustrade with
//    gaps); inside it kit.heightAt / groundAt return its level, so halls, stairs, the showcase's props and paving, street life
//    and the MAPPED buildings standing in it (corrections.courts only) all sit on it, no grey plinth skirts.
//  - NEW pool(): a sunken pool cut into the ground (level water, wall, coping, balustrade).   NEW block(): plain multi-storey
//    blocks with a grid of hooded windows that light up at dusk (甘露寺's range).
//  - NEW corrections.ground: paint bare granite, forest, paving or grass into the ground texture (and remove the pale pads).
//  - wall gates take `base` (the opening's sill above the ground: a tunnel gate high in a podium wall). gateTower and block
//    windows glow in 傍晚亮灯.
//  - kit.levelAt(x, z): the level of a court or terrace at a point (else null) — read heights from it (or from a builder's
//    result: terrace.y, court.y, pool.level, hall.floor) instead of hard-coding y for props.
//  - cheaper: generic stairs merge side-by-side flights under their ramps and sample their cheek walls every 2.2 m (3.3 m on
//    phones); phones drop pavilion rails and gateTower stepped gables.
//
// 1. A MODULE
//   export const name = '肉身宝殿';            // the temple's place name in the map data (already set in the stubs)
//   export const corrections = {…};            // data fixes, section 3 (plain data, applied before anything is drawn)
//   export function plan(kit) {}               // optional, rarely needed: before the roads are laid (section 5, reserve)
//   export function build(kit) {}              // optional: hand-built structures, section 4. kit is bound to this temple
// app.js applies every module's corrections right after loading the data, in the order huacheng, roushen, qiyuan,
// baisui, dongya, tiantai, ganlu; calls plan() after its own landmarks are drawn; calls build() after the roads, the
// 放生池 and 化城寺's forecourt are laid (before street life and the evening lights are set up, so emissive parts glow at
// dusk). A correction entry that fails validation is skipped with a console warning; a build() that throws is logged
// and skipped. Neither stops the map. scripts/test_temples.sh fails on both: run it before you report.
//
// 2. COORDINATES
//   World metres. x grows to the EAST, z grows to the SOUTH, y is up. (The map data's x/z, e.g. 肉身宝殿 (-1750.87, 368.03).)
//   facing: the compass bearing, in degrees, the FRONT of a structure looks toward: 0 north (−z), 90 east (+x),
//     180 south (+z), 270 west (−x). Default 180. Or toward: [x, z], a point the front looks at.
//   Local frame of a structure (frame.at / frame.local in what a builder returns): +z is out of the front, +x is to the
//     RIGHT of a person standing in front of it and looking at it, origin at the centre of its footprint.
//   Heights: absolute scene y. The scene's relief is exaggerated 1.6× (about its lowest point); buildings are not
//     stretched, so sizes you give (wall heights, stair rises) are true metres, but ground heights are scene heights.
//     Never type a y from a survey: leave y out (every builder sits itself on the ground), or derive it from
//     kit.heightAt(x, z) (the ground as drawn) / kit.groundAt(x, z) (the smooth ground; footprints use this one).
//   Reading a position off a dossier's satellite_outlines.png: north is up; the image is 1100 px across and spans
//     2 × the half-width the dossier names (e.g. 200 m → 0.18 m/px); white grid lines every 20 m are labelled in map
//     metres, "x -1780" along the top (x grows to the right) and "z 320" down the left side (z grows downward). Take the
//     two labelled lines either side of a point and interpolate. Expect ±3 m; the imagery itself may be shifted a few
//     metres against the map (several dossiers see the OSM outlines 5–10 m east of the roofs), so re-seat a structure on
//     the roof it belongs to, not on the outline. Red outlines are temple footprints, yellow ones houses, dashed white
//     lines the mapped paths, pink dots the place pins.
//
// 3. CORRECTIONS (data). Every entry has why: a short string naming its evidence (≥ 8 characters), e.g.
//   'sat_hall roof x -1792..-1774, z 313..338; local_01 (2019): faces north' or 'owner 2026-11-17, circled on a screenshot'.
//   Building ids are the map data's: 'osm-way-…' (OpenStreetMap) or 'overture-…' (machine-detected roofprints).
//   dropBuildings: [{id, why}]                 delete a footprint (false roofprint on trees, duplicate outline…).
//   moveBuildings: {id: {by: [dx, dz] | to: [x, z] (its fitted rectangle's new centre) | ring: [[x, z], …], why}}
//                                              shift a footprint or replace its outline; centre, fitted rectangle, area,
//                                              roof triangles and base (ground height) are recomputed.
//   restyle: {id: {…fields, why}}              change how the generic renderer draws a footprint. Allowed fields (these
//                                              are what the renderers read; anything else is rejected):
//     wallColor   hex. '#F0EEE8' lime white, '#D8A035' temple ochre (drawn #edb54a), '#E4D9C4' cream; any other hex as is
//     roofColor   hex. '#6A6F72' blue-grey 黛瓦, '#8A4B35' terracotta, '#B4623F' clay, '#8C6A3E' brown, '#3D4141' dark,
//                 glazes '#D9A93A' gold, '#7A2E26' maroon, '#C0582E' orange; any other hex as is
//     levels (storeys: window rows), wallHeight (m), roofRise (m), hip (true: hipped roof when the outline is near a
//     rectangle; false: gables), horseHead (stepped 马头墙 gables), eave (overhang, × 1.6 m), lattice (dark lattice windows),
//     lanterns (red lanterns at the door), pentEave, balcony, shopfront, rooftopRoom, style ('temple' | 'xincun' | 'minyuan'
//     | 'oldStreet' | 'mainRoad' | 'rural' | 'tiantai'; 'temple' = no plinth, no door, temple windows, and the building
//     card opens on tap), kind ('temple' | 'house'), name, precinct, templeGuess, front (index of the street-facing edge:
//     ring[front] → ring[front + 1]), frontDist, partyGable, partyEave, partyEdges, eaveRoom, styleRule, styleCertainty.
//     PALACE HALLS: a footprint with style 'temple', area ≥ 240 m² and roofColor one of the three glazes is drawn by
//     kit.hall() with its defaults (red gallery, 歇山, 重檐 when ≥ 600 m²) instead of as a house. To control the look, claim
//     it and build it yourself.
//   addBuildings: [{id: 'temple-<pinyin>-<what>', ring: [[x, z], …], facing?, …the fields above, why}]
//                                              a footprint the data lacks, drawn by the generic renderer. Defaults: kind and
//                                              style 'temple', levels 2, wallHeight levels × 3.15, wallColor '#D8A035',
//                                              roofColor '#6A6F72', hip, lattice; front = the edge facing `facing`.
//   claims: [{id, why}]                        footprints you build by hand in build(): not drawn by the generic renderer
//                                              (nor as a palace hall), but kept in the data (labels, minimap, ground paint).
//                                              Claim an added building to give a hall a footprint on the minimap.
//   movePlaces: {placeName: {to: [x, z], confirmed?: 'owner YYYY-MM-DD', note?, why}}
//                                              re-seat a pin and its label. quality becomes 'user_confirmed' only with
//                                              confirmed (the owner said so); lon/lat follow; the old position is kept in
//                                              previousPosition. note (plain Chinese) is shown on the place card as the
//                                              position note; without it, why is shown, so write why in Chinese too then.
//   dropPlaces: [{name, why}]
//   moveHalls: [{place, name, to: [x, z], why}], dropHalls: [{place, name, why}]
//                                              the small hall labels (a place's `halls` list) shown near a temple.
//   modelNotes: {placeName: '中文…'}          the card's "how this was modelled" text; say what is approximate.
//   ground: [{polygon, kind: 'rock' | 'forest' | 'paved' | 'grass', why}]
//                                              painted into the ground texture over everything but the footprints' own
//                                              pads: 'rock' bare granite with cracks (summits, cliffs), 'forest' canopy
//                                              (and trees may grow there), 'paved' stone, 'grass'. Paint only; no 3D change.
//   courts: [{id, polygon, y?, height?, balustrade?, gaps?, openEdges?, paving?, wallColor?, pattern?, why}]
//                                              level courts known BEFORE the map's buildings are drawn: mapped footprints whose
//                                              centre lies in one stand on its level (no plinth skirt). The kit builds them
//                                              (court(), section 4) before your build() runs. y default: mean ground at the
//                                              corners + height.
//   areas: {areaId: {ring: [[x, z], …] | drop: true, why}}   reshape or delete a map area (G.areas: plaza, grass, …; e.g.
//                                              'r4-plaza-xianglushi'): its outline drives the ground paint, the tree mask,
//                                              street life's standing groups and app.js's plaza paving.
//   dropLandmarks: [{key, why}]               switch off a hand-built landmark app.js draws inline, to rebuild it:
//     'roushen-hall'       肉身宝殿 main hall (red 重檐) on overture-6eed6b02…, ~50 m SE of the real hall (its roofprint stays claimed
//                          only while the landmark is on: drop or claim it yourself)
//     'roushen-north-gate' 肉身宝殿北门 牌楼 on osm-way-609909704;  'dizang-hall' the 重檐 hall on osm-way-609909706 (also
//                          drops its pavilion);  'dizang-pavilion' the square 香亭 at (-1807, 82);
//     'baisui-block'       百岁宫 osm-way-541482372's ring roof and floor bands (its walls are then drawn with a normal roof)
//     'sanjiaozhou-stair'  the stair app.js draws for road r5-sanjiaozhou-steps (model 'stair'); the road stays in the data
//     'wanfo-pagoda'       万佛塔's seven gold cylinders on osm-way-609561169 (the footprint is never extruded either way)
//   Other hand-built things near the six temples, not switchable: the paving and lamps of the plaza areas (reshape one
//   with `areas`); palace halls (rule above) on 祇园寺 osm-way-609990014 / 609990009 and 古拜经台 541481979.
//
// 4. THE KIT (build(kit)). Every builder takes one options object and returns {group, triangles, …}. Units: metres,
//   degrees, hex colours or a COLORS name. Common options: at [x, z] (centre of the footprint) or footprint: id (sit on a
//   mapped footprint: its fitted rectangle, its base; facing then defaults to the outline's long-side normal, so give
//   facing), facing / toward, y (absolute datum, rarely needed), place (the place a tap opens; default your temple),
//   label (a place name: its map label floats above this structure), lite (phone shapes; default kit.lowPower).
//   Parts under ~1 m (plaques, couplets, lanterns, lions, balustrades, finials, inscriptions) go in a child group the map
//   hides beyond 560 m (450 m on 流畅); the rest stays to 2.6 km (流畅) / 4 km. Nothing adds lights or shadows; lanterns
//   and plaques are emissive and glow at dusk.
//   COLORS: roofs darkTile #5f5a55, greyBrown #7a6c60, blueGrey #61748a, ironGrey #55606a, brownTile #6e5646,
//     redTile #a93c2e, yellowGlaze #efba36, orangeGlaze #d3663c, greenGlaze #5f8a4a, greenYellowGlaze #b9b14a;
//     walls templeYellow #f2b33a, ochre #e3a53a, mustard #e0a92e, lime #fbf4e6, white #f6f2e8, templeRed #a8302a,
//     pinkMauve #c29a9a, grey #b9b4a6; column #b8332a, greenColumn #3f7f5a, beam #2f6f6c, beamLine #e2b64a,
//     door #8e2a20, darkDoor #4a2a22, granite #b9b7a4, marble #e4e0d6, gold #e0a83a, black #1a1715.
//   Triangles quoted below: desktop / phone, for the parameter sets shown in scripts/temples-preview (?b=…).
//
//   hall({…}) a temple hall: stone podium with front steps, columns, walls, doors, 歇山 / 庑殿 / 悬山 roof, one or two eaves.
//     v2 roof options: upturn (= lift) · project · overhang · ridge · ridgeColor · soffit · upperWall · band · upperWidth ·
//     upperDepth · skirtRise · podiumFace 'stone' (see WHAT CHANGED above; defaults there)
//     width 14, depth 10 (across the front / front to back, m; footprint: its rectangle) · eaves 1 | 2 (重檐)
//     height: eave height above the podium foot (default eaves 2 ? 11 : 7.5; the lower eave of 重檐 at 0.56 of it, a
//       single eave's column tops at 0.86) · wallHeight: a minimum for height (the palace halls pass the footprint's)
//     podium .9 (m) · podiumColor #d8d0bc · podiumCap #c4bba5 · steps round(podium / .225) · stepWidth 6.4 · stepColor #d2cab5
//     porch 'gallery' (columns all round, walls galleryDepth inside) | 'front' (columns along the front only) | 'none'
//       (walls at the edge, no columns) · galleryDepth 1.9 · columns #b8332a | false · wallColor #f2b33a
//     beam #2f6f6c, beamLine #e2b64a (the painted band on the column tops)
//     doors: omitted → lattice doors across the front wall (doorColor #8e2a20); {count 3, shape 'rect' | 'arch', width,
//       height, color, lattice} spread evenly; or [{x, w, h, shape, color, frame, lattice}] placed (x local, h from the floor)
//     windows: {shape 'round' | 'arch' | 'rect', count (per side wall, default one per ~4 m), size 1, height .55 (fraction
//       of the storey), color #3a2f28, frame #e9e2cf, front (per side, in the front wall's end bays; default 0)}
//     roof 'xieshan' | 'hip' | 'gable' · roofColor #f0b52e · roofEdge (a 剪边 band along the eaves and the ridge in this
//       colour: two-colour roofs) · rise (default max(roofRise, depth × .275, 3.5)) · lift (corner sweep, m; 1.5, 重檐 1.6
//       upper / 1.1 lower) · ornaments true (鸱吻 and corner tips) · gableColor #b8332a (the 山花 triangle)
//     upperLattice: a colour → a lattice window band on the upper storey (重檐) · finial 'spike' (肉身宝殿's) | 'pearl'
//     plaque / plaques: {text, x 0, y (m above the podium; default centred over the doors, or on the upper storey of
//       重檐), width ≤ 4.2, height width × .32, …the plaque() styling} · lanterns: n (in the middle column bays)
//     returns frame {at(lx, lz) → [x, z], local(x, z) → [lx, lz], y(ly) → absolute y, rot, facing, centre, width, depth},
//       floor (absolute podium top), eave, ridge (absolute). Defaults (v2) 872 / 468; 20 × 14 重檐 庑殿 1,450 / 650; 40 × 30 with every option ≤ 3,600 (v1: 616, 1,200, 3,000).
//   gateTower({…}) a storeyed gate block (祇园寺's 山门): a plain walled block with a pitched roof and stepped gable walls;
//     on its front a gate bay with an arched door and 1–3 stacked eave roofs, each 12 % narrower and higher, the top one on
//     a short tower above the block's roof.
//     width 12, depth 7 (the whole block) · storeys 3 · storeyHeight 3.2 · roofs 3 · towerWidth min(width, 7) (the gate bay)
//     wallColor #e3a53a · roofColor #efba36 (the tiers) · wingRoofColor #7a6c60 (the block) · stepGables true
//     projection .35 (bay proud of the wall) · doors 1 | 3 · doorWidth ≤ 2.4 · doorHeight ≤ 3.6 · doorColor #4a2a22
//     doorFrame #c9bfa8 · windowColor #2b2622 · windowSize .7 (square windows on the upper floors of the block)
//     beam #5a3a2a (bracket band under each tier) · lift · rise (top roof) · ornaments · gableColor · plinthColor #b9b4a6
//     plaque {…} under the top tier (black field, gold characters by default) · returns frame, ridge, front (local z of
//     the bay's face). Defaults (v2) 1,302 / 532; 4 × 3 single-roof gate 708 / 234; 30 × 12 five storeys ≤ 2,000.
//   pavilion({…}) an open pavilion (亭, 钟楼, 鼓楼) on columns with an upturned concave roof and a finial.
//     plan 'square' | 'hex' | 'oct' | 'round' · size 4 (square: side; others: across the corners) · height 3.2 (columns)
//     tiers 1 | 2 (a lower skirt eave and a short drum under the top roof) · roofColor #5f5a55 · columns #b8332a
//     beam #2f6f6c · drumColor #3a2a22 and drumHeight 1.1 (tier 2: a dark lattice band with red posts) · lift = upturn
//     (corner rise; default .45 × radius, .7–1.5; round: 0) · project · rise · rail true (a bench rail
//     between the columns, open at the front) · podiumColor #bdb7a8 · floorColor #cfc9b8 · finial true
//     deck: {height (m), columns #3f7f5a, color #b8b3a6, floor #c9c3b2, rail #d9d4c7, railEdge, opening true (front open)}
//       a raised platform on tall columns with a balustrade (东崖禅寺's pavilion on its green dragon columns)
//     plaque {…} under the front eave · returns frame, floor, ridge. Square (v2) 370 / 204; two-tier oct ≤ 1,300; on a deck 1,212 / 700 (hex 8 m); round ≤ 800.
//   pagoda({…}) a storeyed pagoda (塔): k sides, storeys narrowing upward, each a body with an opening on its faces, a
//     bracket band and an upturned eave (the pavilion's roof language, cut off under the next storey; the top one a full
//     roof); a railed balcony (平座) on every storey above the first; an optional ground veranda (副阶); a finial (塔刹).
//     sides 8 · storeys 7 · height 33 (ground to finial tip) · radius 4.8 (the lowest storey's body, to its corners) ·
//     taper .75 (top storey ÷ lowest) · overhang .38 × radius (1.2–2.4) · upturn (= lift; corner rise, default .22 × (radius
//     + overhang), .6–1.6) · rise (top roof, default (top radius + overhang) × .62) · bodyColor #7a6642 · eaveColor #5a564c
//     (the tiles) · trimColor (bracket bands, balcony slabs; default bodyColor darker) · railColor (default bodyColor lighter)
//     · ridgeColor · windowColor #2a2520 · doors 'all' | 'front' | false (a dark opening on every face, or the front only;
//     phones: the front only) · balcony true | false | {depth .9, railHeight 1} · podium (m; 1.2 with a veranda, else .6) ·
//     podiumRadius · podiumColor #77736b · stairColor #9a8f84 · stairWidth 2.4 (front steps down from the podium)
//     veranda: true | {radius 7.6 (the column ring, to its corners; 2 × sides columns), height 4.2 (columns), eave (skirt
//       roof's corner radius; default radius + .9 × overhang), rise (skirt), columns (colour; default bodyColor), porch true
//       (a gable roof over the front stair, its gable to the front), rail true (a balustrade round the podium, open at the
//       stair)} — the ground storey stands inside it; the other storeys share what is left: 62 % wall, 38 % eave rise
//     finial true | false | {height 12 % of height, color} (drum, three rings on a mast, a gourd, a spike)
//     lit false: true when a photo shows it lit at night — walls glow faintly and the openings fully at dusk (傍晚亮灯)
//     skyline false: true for a landmark seen across the mountain — the far silhouette (shown beyond 1.9 km, where the near
//       form hides) is hung beside the structure's group, not in it, so the landmark distance (2.6 / 4 km) does not hide
//       it; it stays drawn in the whole-mountain view (+228 triangles, 1 draw call, not counted in the budget)
//     Near detail: everything in the mid group (hidden beyond 1.9 km), rails and balustrades in the near group (560 m).
//     returns frame, floor, eaves [absolute y, lowest first], top (finial tip), far (the far group), farTriangles.
//     万佛塔 (8 × 7, 33 m, veranda, lit) 3,694 / 1,650, far 228; without a veranda ≈ 3,100 / 1,350.
//   stair({…}) a stone stair from a foot point up to a top point (it faces the foot), cutting the terrain under it.
//     top [x, z], foot [x, z] (centres of its top and bottom edges) · topY, footY (absolute; default the ground there)
//     width 4 · flights 1 (side by side) · ramp (width of the smooth ramp 礓磋 between flights; 1.2 when flights > 1)
//     riser .16 (target; the count is rounded so the rise divides evenly) · landings 0 (flat landings, evenly spaced)
//     landingDepth 1.6 · topLanding 0, footLanding 0 (flat stone at either end, m) · tread = what the length leaves
//     cheeks 'wall' (stone side walls cheekHeight .5 above the nosings, never lower than the ground outside) |
//       'balustrade' (a low kerb with a white balustrade: railColor #e4e0d6, railEdge (a coloured line, 东崖's red),
//       railHeight .95) | 'none' · cheekWidth .4 · lions false | 'ramps' (one halfway down each ramp, the 化城寺 way) |
//       'foot' (a pair beside the foot) | 'both' · lionPlinth 1.2 · colors {flag, edge, riser, tread: [3], ramp, cheek,
//       plinth, plinthCap} · cut true (hide the terrain under it)
//     returns surface(x, z) → absolute y of the stone (null off it), covers(x, z), info {width, risers, riser, tread,
//       rise, runs, slope (deg), steep (tread < .26 m)}. Walkers on a mapped path that crosses it walk on its steps
//       (on its middle flight). Cost ≈ 4 triangles per riser per flight + 12 per metre of cheek wall + rails:
//       12 m single flight 250; 15 m, 3 flights, 2 lions 840; 30 m ridge stair with balustrades 1,450 / 1,090.
//   wall({…}) a wall along a path, following the ground: plastered (yellow / white, tile coping, windows) or stone
//     (coursed / rubble, tiered like a podium), with arched gates.
//     path [[x, z], …] · closed false · kind 'plaster' | 'stone' · height 3.2 · thickness .45 (stone .8)
//     color #e3a53a (stone #b3ab9b) · cap true · capColor #4b5663 (plaster) · pattern 'coursed' | 'rubble' (stone)
//     tiers [{height, setback (m, toward the inside), thickness}] (stone) · inside 'left' | 'right' of the path's direction
//     topY (absolute: a level top instead of following the ground; the retaining wall of a terrace)
//     windows {every 6, size .9, y (m above the ground; default mid-height of the top tier), shape 'round' | 'square',
//       color #3a3430, frame #d9d0bb}
//     gates [{at (metres along the path from its first point; the opening must lie on one straight piece), width 2.4,
//       height 3 (keep it ≥ .3 m under the wall, or the lowest tier, it goes through), base 0 (the sill above the
//       ground: the wall continues under the opening), plaque {…} (side 'back' for the
//       other face)}] · balustrade {color, edge, height 1, every 1.9} on the top · step 2 (sampling)
//     returns length. 10 m plain 54; with round windows 134 / 102; stone with a balustrade 184 / 144.
//   terrace({…}) a flat stone platform: paving on top, retaining walls down to the ground (and up to it where the
//     terrace is cut into a slope), an optional balustrade; registers its top for walkers.
//     polygon [[x, z], …] (simple, open) · height .6 above the highest ground under it, or y (absolute top)
//     paving #b5ae9f · edgeColor #9d978a · pattern 'coursed' | 'rubble' (sides) · balustrade {color, edge, height, every}
//     openEdges [i, …] (edge i runs polygon[i] → polygon[i + 1]; no balustrade there: where a stair arrives)
//     cut (default: when the ground rises above the top) · returns y, covers, surface. 10 × 10 m 34; with a
//     balustrade 346 / 274. On a slope give y (e.g. a hall's floor, or kit.heightAt at its door): with the default
//     height the top is level with the HIGHEST ground under it and the downhill side becomes a tall wall.
//   court({…}) level stone ground: polygon (simple, open), y (absolute) or height (added to the mean ground at the
//     corners), paving #b8b1a2, wallColor #a39d90, pattern 'coursed' | 'rubble', wallThickness .5, balustrade {color, edge,
//     height, always} (by default only along edges standing ≥ .5 m above the ground outside), gaps [{at: [x, z], width 3}]
//     (no balustrade there: where stairs arrive), openEdges [i, …], cut true (hide the terrain inside), id (a corrections
//     court's id: built once). Returns y, covers, surface. 20 × 14 m with a balustrade 362 / 238.
//   pool({…}) a sunken pool: polygon or at + radius 5 (24-gon, 14 on phones), level (water; default .7 m under the rim's
//     lowest ground), freeboard .7, rim .45 (coping width), pattern 'rubble' | 'dressed' (wall), wallColor #8d887c, coping
//     #c9c3b4, water #4f5d3c, balustrade {color, height .9, edge}, gaps [{at, width 2}]. Returns level, ring, rimTop.
//     r 5 with a balustrade 800 / 358, without 18 + 4 per side. (The showcase does not know pools: its pond options are
//     化城寺's only.)
//   block({…}) a plain multi-storey block: at/footprint, facing, width 30 (along the front), depth 10, storeys 3 or a
//     list [5, 5, 4] (sections along the front, each on its own ground, stepping up a slope), storeyHeight 3.1, wallColor
//     #E8A92A, roofColor #5F5A55, footing #8f8a7e, stepGables true, windows {every 3.4, hood true, back true, color
//     #3d342f} (lit at dusk), drive (a section index with a 3-bay drive-through), label. Returns frame, front (local z of
//     the front face), sectionX(i), sectionY(i). 30 × 10 × 3 storeys 268 / 66; 70 m [5, 5, 4] 906 / 226.
//   plaque({…}) a gilt board standing alone (on a wall, a gate, a rock): at, facing, y (absolute bottom; default ground
//     + 3), width 2.4, height (width × .32; vertical width × 3.2), text (written in reading order), rtl true (horizontal
//     boards are drawn right to left, as old plaques read; false for modern left-to-right text), vertical false,
//     shape 'rect' | 'round' (a roundel: one character), field #1e3c86, ink #f2d070, frame #b98a2c, rule #e8c565,
//     dark #9b6e22, font (a CSS font list; default Songti), weight 700, backing true (a board behind). 12 triangles.
//   couplets({…}) two vertical strips either side of a door: at (centre between them), facing, y (absolute bottom;
//     default ground + .6), gap 2.6 (centre to centre), width .32, height 2.6, texts [right, left] (as seen facing them;
//     '' → brush marks standing for characters), field #b02a20, ink (#f2d070 with text, #2a1a14 for marks). 4 triangles.
//   lanterns({…}) red paper lanterns in a row along local x: at, facing, y (absolute centre; default ground + 3.3),
//     count 2, spacing 2.4, radius .38, color #d0321f. 150 / 86 each.
//   flagpole({…}) at, height 12, color (#d22b20; pennant #e8b923), pennant false (a long vertical banner), flagWidth,
//     flagHeight, poleColor #e8e6e0, y. 52.
//   rock({…}) a bare granite boulder or slab, sunk a little: at, facing, size [w, h, d] [4, 2.6, 3.2], kind 'boulder' |
//     'slab', seed 7, color #aaa597, inscription {text, vertical true, color #b8231b, width, height, x, y, rtl, font} on a
//     dressed face toward facing ("非人间"). 80 / 20 (+2 for an inscription).
//   lion({…}) a seated stone lion on a plinth, facing `facing`: at, plinth 1, scale 1, y. 130.
//   Escape hatches, for a part no builder makes (keep it in the toy style: boxes, flat colours, no textures of your own):
//     kit.group(x, z, place) a group standing on the ground, already in the scene (add meshes to it), kit.fine(group) its near-detail
//     child, kit.Batch / kit.slab (geometry: batch.quad(a, b, c, d, '#hex'), slab(batch, x0, x1, y0, y1, z0, z1, '#hex')),
//     kit.material(hex, {vertexColors: true, map: kit.textures.wall | roof | houseRoof | granite | coursed | rubble}),
//     kit.count('what', group) (adds its triangles to your budget), kit.lanternAt, kit.lionAt, kit.signSheet,
//     kit.stairPlan (the full stair engine 化城寺 uses: see huacheng.js). kit.stats → {triangles, structures}.
//   Also on kit: name, levelAt(x, z) (court / terrace level or null), heightAt(x, z), groundAt(x, z) (both return a court's
//     level inside one), lowPower, COLORS, SERIF, roadAt(x, z, r) → [x, z, y, w, id] | null
//     (the nearest laid road point within r m), landmark(name) (frames app.js publishes; only '化城寺' so far).
//
// 5. plan(kit): kit.reserve(id, {covers(x, z) → bool, under?(x, z)}) keeps road shoulders off ground your stonework will
//   cover, and hides the pale path band there (under, default covers). Needed only where a stair or terrace sits across a
//   mapped path (化城寺's forecourt does). Builders do not exist yet in plan().
//
// 6. BUDGET per temple (everything build() makes, kit.stats.triangles): ≤ 4,000 triangles on desktops, ≤ 2,000 on phones
//   (kit.lowPower: the builders choose lighter shapes themselves; check both with the preview's ?low=1); about 40 draw
//   calls (each structure is 4–6 after app.js merges same-material meshes; a builder call is a structure). Small parts
//   are hidden beyond 560 m. No lights, shadow maps, post-processing, textures or fonts of your own. The console warns when
//   a temple is over budget; mapDiagnostics.temples lists each temple's triangles. (化城寺's forecourt predates the budget.)
//
// 7. SEE IT: python3 -m http.server <port> --bind 127.0.0.1 from the repo root, then
//   /scripts/temples-preview/index.html?b=hall (hall, gateTower, pavilion, stair, wall, terrace, signs, rock, lion;
//   &dusk=1 evening, &low=1 phone shapes, &v=2 one parameter set close up): every builder beside a 1.7 m figure, in the
//   map's light. In the map itself: rebuild a dev bundle the way build/showcase/kit/mkdev.sh does (it does not touch
//   site/app.bundle.js) and fly there; scripts/build_web.sh is run once by the coordinator, not by you.
//
// 8. WORKED EXAMPLE (肉身宝殿 numbers from its dossier; illustration, not the decided design)
//   export const name = '肉身宝殿';
//   export const corrections = {
//    movePlaces: {'肉身宝殿': {to: [-1783, 330], why: 'sat_hall: the hall roof x -1792..-1774, z 313..338; 月身塔 pin on it; dossier §0'}},
//    dropBuildings: [{id: 'overture-020e02c2-1e72-40f4-ba68-980cb1a3ccce', why: 'ml_roofprint on the south group, not the hall (dossier §6)'}],
//    addBuildings: [{id: 'temple-roushen-hall', ring: [[-1792, 313], [-1774, 313], [-1774, 338], [-1792, 338]], facing: 0, levels: 2, why: 'sat_hall roof outline'}],
//    claims: [{id: 'temple-roushen-hall', why: 'drawn by build(): the 重檐 hall of local_01'}],
//    dropLandmarks: [{key: 'roushen-hall', why: 'the old hall stood on the wrong roofprint (dossier §0)'}],
//    modelNotes: {'肉身宝殿': '主殿按 2019 年实拍照片和卫星影像复原：重檐、深色瓦、粉紫色下层墙……尺寸为估计。'}};
//   export function build(kit) {
//    const h = kit.hall({at: [-1783, 325.5], facing: 0, width: 18, depth: 25, eaves: 2, porch: 'front', wallColor: 'pinkMauve',
//     roofColor: 'darkTile', finial: 'spike', lanterns: 2, upperLattice: '#3a2a20', label: '肉身宝殿',
//     plaques: [{text: '護國月身寶塔', field: '#1a1715'}, {text: '東南第一山', field: '#5a3a22', width: 3, y: 3.6}]});
//    const [fx, fz] = h.frame.at(0, 12.5 + 6);                   // 6 m out from the front edge
//    kit.stair({top: h.frame.at(0, 12.5 + .6), foot: [fx, fz], topY: h.floor, width: 9, cheeks: 'balustrade', lions: 'foot'});
//    kit.pavilion({at: [-1786, 306], facing: 0, tiers: 2, size: 4.4});   // 钟楼
//    kit.pavilion({at: [-1755, 300], facing: 0, tiers: 2, size: 4.4});   // 鼓楼
//    kit.flagpole({at: h.frame.at(11, 16)});
//   }
//
// 9. GOOD TO KNOW
//   - Props (censers, steles, bonsai, relief walls, dragon pillars, stone lanterns, people's things) belong to the
//     showcase spot for your temple (site/showcase/<temple>.js, kinds in site/showcase/props.js) when your brief
//     includes it; build architecture here. Do not put the same thing in both (both have a flagpole and lions).
//   - The ground under every footprint is painted (paving in town, grass outside) from the data: dropping, moving and
//     adding buildings repaints it. Hand-built structures are not painted under; give them a terrace or a claimed
//     footprint if the ground under them should read as paved.
//   - Tapping a kit structure opens the card of `place`; tapping a generic temple-style footprint opens a building card.
//   - A label follows its place pin (movePlaces); label: on a builder only sets how high it floats.
//   - Stairs and terraces do not change the routes or the walking times: they follow the mapped paths.
//   - Satellite imagery is undated; where a dossier marks something UNKNOWN or "ask the owner", keep it simple and say
//     so in modelNotes rather than inventing it.
// =====================================================================================================================
import * as huacheng from './huacheng.js';
import * as roushen from './roushen.js';
import * as qiyuan from './qiyuan.js';
import * as baisui from './baisui.js';
import * as dongya from './dongya.js';
import * as tiantai from './tiantai.js';
import * as ganlu from './ganlu.js';
import * as zhantan from './zhantan.js';
import * as changsheng from './changsheng.js';
import * as shangchantang from './shangchantang.js';
import * as xiaotiantai from './xiaotiantai.js';
import * as tonghui from './tonghui.js';
import * as fahua from './fahua.js';
import * as taibai from './taibai.js';
import * as julong from './julong.js';
import * as huatian from './huatian.js';
import * as xitian from './xitian.js';
import * as longchi from './longchi.js';
import * as huixiangge from './huixiangge.js';
import * as wanfota from './wanfota.js';
import * as shenguang from './shenguang.js';
import * as fuhu from './fuhu.js';
import * as laohudong from './laohudong.js';
import * as lianshe from './lianshe.js';
import * as chaoyin from './chaoyin.js';
import * as shengman from './shengman.js';
import * as jieyin from './jieyin.js';
import * as lianhua from './lianhua.js';
import * as jiulian from './jiulian.js';
import * as xiangshan from './xiangshan.js';
import * as minyuan from './minyuan.js';
import * as haihui from './haihui.js';
import * as dajue from './dajue.js';
import * as huiju from './huiju.js';
import * as huayandong from './huayandong.js';
import * as jixiang from './jixiang.js';
import * as cuiyun from './cuiyun.js';
import * as zhenru from './zhenru.js';
import * as zhaoyin from './zhaoyin.js';
import * as wenshudong from './wenshudong.js';
import {applyCorrections, rebaseBuildings, pointIn} from './corrections.js';
export {createKit, Batch, slab, paintTex, speckle, paintTileTexture, paintHouseRoof, COLORS, SERIF} from './kit.js';
export {LANDMARKS, STYLE_FIELDS, validateModule, ringProblem, ringsOverlap, makeBuilding, applyCorrections} from './corrections.js';

export const TEMPLES = [huacheng, roushen, qiyuan, baisui, dongya, tiantai, ganlu,
 // second batch (2026-11): smaller temples, a lighter treatment, each from its own dossier
 zhantan, changsheng, shangchantang, xiaotiantai, tonghui, fahua, taibai, julong, huatian, xitian, longchi, huixiangge, wanfota, shenguang, fuhu, laohudong, lianshe, chaoyin, shengman, jieyin, lianhua, jiulian, xiangshan, minyuan, haihui, dajue, huiju, huayandong, jixiang, cuiyun, zhenru, zhaoyin, wenshudong];
export const BUDGET = {desktop: 4000, phone: 2000, nearDistance: 560};

// app.js: const temples = createTemples(G) right after the data is loaded (applies every module's corrections), then
// temples.rebase(height) once the terrain is decoded, temples.plan(kit) before the roads are laid, temples.build(kit)
// after them. A module that throws is reported in the console and skipped; the map still loads.
export function createTemples(G, modules = TEMPLES) {
 const state = applyCorrections(G, modules), run = (m, phase, kit) => { try { m[phase](kit.scope(m.name)); } catch (e) { console.error(`[temples] ${m.name}.${phase}() failed:`, e); } };
 return {claims: state.claims, applied: state.applied, problems: state.problems, ground: state.ground, skip: key => state.skip.has(key), rebase: height => rebaseBuildings(G, height),
  // the courts' levels (absolute scene y): given, or the mean ground at their corners plus `height`; levelAt(x, z) → y | null
  resolveCourts(groundAt) { const list = state.courts.map(c => { const ys = c.polygon.map(p => groundAt(...p)); return {...c, y: c.y ?? ys.reduce((a, b) => a + b, 0) / ys.length + (c.height ?? 0)}; });
   return {list, levelAt: (x, z) => { for (const c of list) if (pointIn(c.polygon, x, z)) return c.y; return null; }}; },
  plan(kit) { for (const m of modules) if (m.plan) run(m, 'plan', kit); },
  build(kit) { for (const c of kit.dataCourts) { try { kit.scope(c.temple).court(c); } catch (e) { console.error(`[temples] court ${c.id} failed:`, e); } }
   for (const m of modules) { if (!m.build) continue; run(m, 'build', kit); const t = kit.scope(m.name).stats.triangles, cap = kit.lowPower ? BUDGET.phone : BUDGET.desktop;
   if (t > cap && m.name !== '化城寺') console.warn(`[temples] ${m.name} uses ${t} triangles, over the ${cap} budget`); } }}; }
