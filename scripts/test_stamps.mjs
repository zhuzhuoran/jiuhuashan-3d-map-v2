import assert from 'node:assert/strict';
import test from 'node:test';
import {createStamps} from '../site/stamps.js';

const first = {n: '化城寺', id: 'huacheng', x: 0, z: 0};
const second = {n: '祇园寺', id: 'qiyuan', x: 9, z: 0};
const fix = {x: 0, z: 0, accuracy: 10};

function fixture(temples, saved, allTemples = temples, storage = new Map([['stamps', saved]])) {
  const stamps = createStamps({
    temples, allTemples,
    store: storage,
    nameOf: p => p.n,
    now: () => Date.parse('2026-05-01T16:30:00Z'),
  });
  const date = key => storage.get('stamp.' + key);
  return {stamps, date, storage};
}

function useDocument(t) {
  const previous = globalThis.document;
  globalThis.document = {
    createElement() {
      const style = new Map();
      style.setProperty = style.set.bind(style);
      return {
        children: [],
        dataset: {},
        style,
        attributes: new Map(),
        append(child) { this.children.push(child); },
        setAttribute(name, value) { this.attributes.set(name, value); },
      };
    },
  };
  t.after(() => {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  });
}

test('a stamp after midnight in Beijing records the new date and uses the ID', () => {
  const {stamps, date, storage} = fixture([first]);
  assert.equal(stamps.check(fix), first);
  assert.equal(date('huacheng'), '2026-05-02');
  assert.equal(storage.get('stamps'), undefined);
});

test('repeated fixes at a stamped temple do not cascade to a temple 9 m away', () => {
  const {stamps, date} = fixture([first, second]);
  assert.equal(stamps.check(fix), first);
  assert.equal(stamps.check(fix), null);
  assert.equal(date('huacheng'), '2026-05-02');
  assert.equal(date('qiyuan'), undefined);
  assert.equal(stamps.check({...fix, x: 9}), second);
});

test('a temple exactly 70 m away is within reach', () => {
  const {stamps} = fixture([first]);
  assert.equal(stamps.check({...fix, x: 70.01}), null);
  assert.equal(stamps.check({...fix, x: 70}), first);
});

test('placeId takes precedence over id and a legacy id migrates on read', () => {
  const p = {...first, placeId:'place:化城寺'};
  const {stamps, date, storage} = fixture([p], '{"huacheng":"2026-04-30"}');
  assert.equal(stamps.has(p), true);
  assert.equal(date(p.placeId), '2026-04-30');
  assert.equal(storage.get('stamps'), '{"huacheng":"2026-04-30"}');
  const fresh = fixture([p]);
  assert.equal(fresh.stamps.check(fix), p);
  assert.equal(fresh.date(p.placeId), '2026-05-02');
});

test('a non-stamp temple blocks its eligible neighbor 18.8 m away', () => {
  const other = {n:'大厦庵', x:18.8, z:0};
  const {stamps} = fixture([first], undefined, [first, other]);
  assert.equal(stamps.check({...fix, x:18.8}), null);
  assert.equal(stamps.count, 0);
  assert.equal(stamps.check(fix), first);
});

test('alias migration preserves other temples and leaves the legacy map alone', () => {
  const p = {...first, placeId:'place:化城寺', aliases:['旧化城寺']};
  const legacy = '{"place:旧化城寺":"2026-04-30","qiyuan":"2026-05-01"}';
  const migrated = fixture([p, second], legacy);
  migrated.storage.set('stamp.qiyuan', '2026-04-29');
  assert.equal(migrated.stamps.has(p), true);
  assert.equal(migrated.stamps.has(second), true);
  assert.equal(migrated.date('qiyuan'), '2026-04-29');
  assert.equal(migrated.date(p.placeId), '2026-04-30');
  assert.equal(migrated.storage.get('stamps'), legacy);
});

test('interleaved writes from two tabs keep both stamps and update both counts immediately', () => {
  const storage = new Map([['stamps', '{}']]), temples = [first, second];
  const a = fixture(temples, undefined, temples, storage);
  const b = fixture(temples, undefined, temples, storage);
  assert.equal(a.stamps.count, 0);
  assert.equal(b.stamps.count, 0);
  const write = storage.set.bind(storage);
  storage.set = (key, value) => {
    if (key === 'stamp.huacheng') {
      assert.equal(b.stamps.check({...fix, x:9}), second);
      assert.equal(a.stamps.has(second), true);
    }
    return write(key, value);
  };
  assert.equal(a.stamps.check(fix), first);
  assert.equal(a.date('huacheng'), '2026-05-02');
  assert.equal(a.date('qiyuan'), '2026-05-02');
  assert.equal(a.stamps.count, 2);
  assert.equal(b.stamps.count, 2);
  assert.equal(b.stamps.has(first), true);
  assert.equal(storage.get('stamps'), '{}');
});

test('seal tilt stays within six degrees for positive and negative hashes', t => {
  useDocument(t);
  const places = Array.from({length: 100}, (_, i) => ({n: '九华山集章寺院' + i}));
  const {stamps} = fixture(places);
  for (const place of places) {
    const angle = Number.parseInt(stamps.seal(place).style.get('--tilt'), 10);
    assert.ok(angle >= -6 && angle <= 6, `${place.n}: ${angle}°`);
  }
});

for (const raw of ['null', '[]', '123', '{bad']) {
  test(`corrupt stamp storage ${raw} can be replaced by a valid collection`, () => {
    const {stamps, date, storage} = fixture([first], raw);
    assert.equal(stamps.count, 0);
    assert.equal(stamps.check(fix), first);
    assert.equal(date('huacheng'), '2026-05-02');
    assert.equal(storage.get('stamps'), raw);
  });
}

test('malformed dates and non-string values in a stored collection are ignored', () => {
  const {stamps} = fixture([first, second], '{"huacheng":"2026-02-30","qiyuan":true}');
  assert.equal(stamps.count, 0);
});

test('a legacy name or alias is migrated to the stable ID when read', t => {
  useDocument(t);
  const temple = {...first, aliases: ['旧化城寺']};
  for (const name of [temple.n, ...temple.aliases]) {
    const {stamps, date} = fixture([temple], JSON.stringify({[name]: '2026-04-30'}));
    assert.equal(stamps.has(temple), true);
    assert.equal(date('huacheng'), '2026-04-30');
    assert.equal(stamps.seal(temple).attributes.get('aria-label'), '化城寺：2026-04-30 已盖章');
    assert.equal(stamps.check(fix), null);
  }
});

test('five- and six-character names fit the seal text slots', t => {
  useDocument(t);
  const temples = [{n: '五百罗汉堂'}, {n: '九华五百罗汉'}];
  const {stamps} = fixture(temples);
  for (const p of temples) {
    const [name] = stamps.seal(p).children;
    assert.equal(name.textContent, p.n);
    assert.equal(Number(name.dataset.len), p.n.length);
  }
});

test('storage write failures retain the stamp in session and never double-celebrate', () => {
  let pops = 0;
  const brokenStore = {get: () => null, set: () => {}};
  const stamps = createStamps({
    temples: [first],
    store: brokenStore,
    nameOf: p => p.n,
    onStamp: () => { pops++; },
    now: () => Date.parse('2026-05-01T16:30:00Z'),
  });
  assert.equal(stamps.check(fix), first);
  assert.equal(stamps.has(first), true);
  assert.equal(stamps.count, 1);
  assert.equal(pops, 1);
  assert.equal(stamps.check({...fix, x: 2}), null);
  assert.equal(pops, 1);
});

test('per-temple alias keys migrate after a temple rename', () => {
  const renamed = {...first, placeId: 'place:新化城寺', aliases: ['旧化城寺']};
  const storage = new Map([['stamp.place:旧化城寺', '2026-04-28']]);
  const {stamps, date} = fixture([renamed], undefined, [renamed], storage);
  assert.equal(stamps.has(renamed), true);
  assert.equal(stamps.count, 1);
  assert.equal(date('place:新化城寺'), '2026-04-28');
  assert.equal(stamps.check(fix), null);
});
