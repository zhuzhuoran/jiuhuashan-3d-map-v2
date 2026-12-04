import test from 'node:test';
import assert from 'node:assert/strict';
import {encodeTripHash, parseTripHash} from '../site/trip-url.js';
import {returnCutoffNotices} from '../site/today.js';

const places = ['化城寺', '肉身宝殿', ...Array.from({length: 13}, (_, i) => `地点 ${i + 1}`)].map(n => ({n}));
const resolve = name => places.find(p => p.n === (name === '化城' ? '化城寺' : name));

test('trip URLs round-trip Chinese place names, preserve order and cap at twelve', () => {
  assert.equal(encodeTripHash(places), '#trip=' + places.slice(0, 12).map(p => encodeURIComponent(p.n)).join(','));
  assert.deepEqual(parseTripHash(encodeTripHash(places), resolve), {places: places.slice(0, 12), dropped: 0});
  assert.deepEqual(parseTripHash('TRIP=' + places.map(p => p.n).join('%2c'), resolve), {places: places.slice(0, 12), dropped: 3});
});

test('mixed separators, malformed URI and aliases are handled independently', () => {
  assert.deepEqual(parseTripHash('#TrIp=化城寺%2C%XZ,化城,未知,肉身宝殿,', resolve), {places: places.slice(0, 2), dropped: 3});
  for (const hash of ['', '#化城寺', '#trip=', '#trip=未知,%XZ']) assert.equal(parseTripHash(hash, resolve), null);
});

test('return notices follow Beijing cableway cutoffs and give the bus source as reference', () => {
  const source = {url: 'https://example.com/traffic'};
  const transit = {cableways: [
    {name: '天台索道', hours: '8:00–17:00'},
    {name: '花台索道', hours: '8:00–17:30'},
    {name: '临时索道', hours: '周末 8:00–17:00'},
  ], routes: [{id: 'bus', hours: '上山 6:00–17:00，下山 6:30–17:30', sources: [source]}]};
  assert.deepEqual(returnCutoffNotices(null, 1200), []);
  assert.deepEqual(returnCutoffNotices(transit, 720), []);
  assert.deepEqual(returnCutoffNotices(transit, 959), []);
  assert.deepEqual(returnCutoffNotices(transit, 960).map(r => r[0]), ['soon', 'reference']);
  assert.deepEqual(returnCutoffNotices(transit, 990).map(r => r[0]), ['soon', 'soon', 'reference']);
  const evening = returnCutoffNotices(transit, 1035);
  assert.deepEqual(evening.map(r => r[0]), ['shut', 'soon', 'reference']);
  assert.deepEqual(evening.at(-1), ['reference', '景交车末班因方向与季节而异，请以现场公示为准', source]);
});
