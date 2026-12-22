// Serve site/ locally and run with Playwright on NODE_PATH.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');

const root = path.resolve(__dirname, '..'), build = path.join(root, 'build');
const url = process.env.PREVIEW_URL || 'http://127.0.0.1:8769/';
const data = JSON.parse(fs.readFileSync(path.join(root, 'site/data/geodata.json'), 'utf8'));
const results = [], errors = [];
const screenshot = (page, name) => page.screenshot({path: path.join(build, 'phase4-' + name + '.png')});
const shared = '#trip=%E5%8C%96%E5%9F%8E%E5%AF%BA,%E8%82%89%E8%BA%AB%E5%AE%9D%E6%AE%BF';
const temple = data.places.find(p => p.n === '化城寺');

async function ready(browser, {phone = true, trip = '', hash = '', evening = false, viewport} = {}) {
  const context = await browser.newContext({
    viewport: viewport ?? (phone ? {width: 390, height: 844} : {width: 1440, height: 900}),
    isMobile: phone, hasTouch: phone, reducedMotion: 'reduce',
  });
  await context.addInitScript(({trip, evening}) => {
    localStorage.setItem('jiuhua.autoTier', '0');
    localStorage.setItem('jiuhua.hintSeen', '1');
    localStorage.setItem('jiuhua.trip', trip);
    if (evening) Date.now = () => Date.parse('2026-12-04T09:15:00Z');
    let success;
    Object.defineProperty(navigator, 'geolocation', {value: {
      watchPosition(onFix) { success = onFix; return 1; }, clearWatch() { success = null; },
    }});
    window.testFix = ({lat, lon}) => success?.({coords: {latitude: lat, longitude: lon, accuracy: 10}, timestamp: Date.now()});
  }, {trip, evening});
  const page = await context.newPage();
  page.setDefaultTimeout(40000);
  page.on('pageerror', error => errors.push(error.message));
  const startupErrors = [];
  const logError = message => { if (message.type() === 'error') startupErrors.push(message.text()); };
  page.on('console', logError);
  await page.goto(url + hash);
  try {
    await page.waitForFunction(() => window.mapDiagnostics?.frames >= 3 && document.querySelector('#loading').hidden, null, {timeout: 90000});
  } catch (error) {
    await context.close();
    throw new Error('3D startup failed: ' + startupErrors.join(' | '), {cause: error});
  }
  page.off('console', logError);
  return page;
}

async function openSearch(page) {
  if (!await page.locator('#search').isVisible()) {
    const placesTab = page.locator('#tab-btn-places');
    if (await page.locator('#route-hud .rh-list').isVisible()) await page.locator('#route-hud .rh-list').click();
    if (await placesTab.isVisible() && !await page.locator('#panel').evaluate(panel => panel.classList.contains('closed'))) await placesTab.click();
    else await page.locator('#search-open').click();
  }
  await page.locator('#search').fill('');
}
async function choosePlace(page, name) {
  await openSearch(page);
  await page.locator('#search').fill(name);
  await page.locator('#place-list [data-name="' + name + '"]').first().click();
  await page.locator('#card.show h2').waitFor();
}
async function check(name, fn) {
  if (process.env.PHASE4_TEST_FILTER && !name.includes(process.env.PHASE4_TEST_FILTER)) return;
  const details = await fn();
  results.push({name, details});
  console.log('PASS ' + name, details ?? '');
}

async function main() {
  const {createPlaceSearch} = await import('../site/place-search.js');
  const {augmentPlaces} = await import('../site/map-data.js');
  augmentPlaces(data);
  const index = createPlaceSearch(data.places);
  const order = (query, point) => {
    const places = index.search(query);
    if (point) {
      const distance = p => Math.hypot(p.x - point.x, p.z - point.z);
      places.sort((a, b) => distance(a) - distance(b));
    }
    return places.map(p => p.n);
  };
  const checkOrder = (page, expected) => page.waitForFunction(
    expected => JSON.stringify([...document.querySelectorAll('#place-list .place-item')].map(b => b.dataset.name)) === JSON.stringify(expected),
    expected,
  );
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
  try {
    await check('add stops, show the 3D route, then preview a mixed itinerary', async () => {
      const page = await ready(browser, {phone: false});
      try {
        for (const name of ['化城寺', '肉身宝殿']) {
          await choosePlace(page, name);
          await page.locator('#card .trip-add').click();
          await page.locator('#card .close').click();
        }
        await page.locator('#trip-open').click();
        await page.locator('#trip .trip-plan').click();
        await page.locator('#route-detail .route-profile').waitFor();
        assert.equal(await page.locator('.rs-stop').count(), 3);
        await page.waitForFunction(() => document.querySelectorAll('.maplabel.route-stop').length === 3);
        assert.doesNotMatch(await page.locator('.pf-line').getAttribute('d'), /NaN|Infinity/);
        await screenshot(page, 'trip-route-desktop');
        await choosePlace(page, '天台');
        await page.locator('#card .trip-add').click();
        await page.locator('#card .close').click();
        await page.locator('#trip-open').click();
        await page.locator('#trip .trip-plan').click();
        assert.equal(await page.locator('.rh-leg').filter({hasText: '需乘车'}).count(), 1);
        assert.match(await page.locator('.route-stats').textContent(), /另有 1 段需乘车/);
        await page.locator('.route-play').click();
        await page.locator('#route-hud.playing').waitFor();
        assert.doesNotMatch(await page.locator('#route-detail').textContent(), /NaN|Infinity|undefined/);
      } finally { await page.context().close(); }
    });
    await check('shared trip startup import, hash change, local protection, adoption and share URL', async () => {
      const empty = await ready(browser, {hash: shared});
      try {
        assert.equal(await empty.evaluate(() => localStorage.getItem('jiuhua.trip')), '化城寺|肉身宝殿');
        assert.equal(await empty.locator('.route-title .rt-name').textContent(), '我的行程');
        assert.match(await empty.locator('#toast').textContent(), /已导入分享行程（2 处）/);
      } finally { await empty.context().close(); }
      const page = await ready(browser, {trip: '祇园寺', hash: shared});
      try {
        assert.equal(await page.evaluate(() => localStorage.getItem('jiuhua.trip')), '祇园寺');
        await page.locator('.route-title .rt-name').filter({hasText: '我的行程'}).waitFor();
        await choosePlace(page, '化城寺');
        await page.locator('#card .close').click();
        assert.equal(await page.evaluate(() => location.hash), shared);
        await page.reload();
        await page.locator('.route-title .rt-name').filter({hasText: '我的行程'}).waitFor();
        assert.deepEqual(await page.locator('.rs-stop strong').allTextContents(), ['三角洲车站', '化城寺', '肉身宝殿']);
        assert.equal(await page.evaluate(() => localStorage.getItem('jiuhua.trip')), '祇园寺');
        if (await page.locator('#route-hud .rh-list').isVisible()) await page.locator('#route-hud .rh-list').click();
        await page.locator('#tab-btn-trip').click();
        assert.match(await page.locator('.trip-shared').textContent(), /分享来的行程 · 2 处/);
        await screenshot(page, 'trip-phone');
        await page.locator('.trip-adopt').click();
        assert.equal(await page.evaluate(() => localStorage.getItem('jiuhua.trip')), '化城寺|肉身宝殿');
        assert.equal(await page.evaluate(() => location.hash), '');
        assert.equal(await page.locator('.trip-shared').count(), 0);
        await page.evaluate(() => {
          Object.defineProperty(navigator, 'share', {value: undefined});
          Object.defineProperty(navigator, 'clipboard', {value: {writeText: async url => { window.copied = url; }}});
        });
        await page.getByRole('button', {name: '分享我的行程'}).click();
        assert.equal(await page.evaluate(() => window.copied), url + shared);
        await page.evaluate(() => { location.hash = '#TRIP=天台,未识别'; });
        await page.waitForFunction(() => document.querySelector('#toast').textContent.includes('已忽略 1 个'));
        assert.equal(await page.evaluate(() => localStorage.getItem('jiuhua.trip')), '化城寺|肉身宝殿');
        await page.evaluate(() => { location.hash = '#化城寺'; });
        await page.locator('#card.show h2').filter({hasText: '化城寺'}).waitFor();
        await page.locator('#card .close').click();
        assert.equal(await page.evaluate(() => location.hash), '');
      } finally { await page.context().close(); }
    });
    await check('home-only shared trip explains how to add a destination', async () => {
      const page = await ready(browser, {hash: '#trip=三角洲车站'});
      try {
        assert.match(await page.locator('#toast').textContent(), /行程只有起点「三角洲车站」，再多加一处地点即可连成路线/);
        assert.doesNotMatch(await page.locator('#toast').textContent(), /步行较远/);
        assert.equal(await page.locator('#route-detail').getAttribute('hidden'), '');
      } finally { await page.context().close(); }
    });
    await check('place and GPS returns, honest Beijing cutoff and isolated live distance', async () => {
      const page = await ready(browser, {evening: true});
      try {
        await choosePlace(page, '化城寺');
        const outward = await page.locator('#card .walk-from').textContent();
        assert.equal((await page.locator('#card .walk-row').boundingBox()).height, 52);
        const times = outward.match(/从三角洲车站步行约 (\d+) 分钟.*回程约 (\d+) 分钟/);
        assert.ok(times);
        assert.notEqual(times[1], times[2]);
        await page.locator('#card .walk-back').click();
        assert.equal(await page.locator('.route-title .rt-name').textContent(), '步行回三角洲车站');
        assert.deepEqual(await page.locator('.rs-stop strong').allTextContents(), ['化城寺', '三角洲车站']);
        await page.locator('#panel-close').click();
        await page.locator('#locate').click();
        await page.evaluate(p => window.testFix(p), temple);
        await page.waitForFunction(() => document.querySelector('#locate').dataset.state === 'inside');
        await page.evaluate(() => { location.hash = '#三角洲车站'; });
        await page.locator('#card.show h2').filter({hasText: '三角洲车站'}).waitFor();
        const gpsReturn = page.getByRole('button', {name: /从我的位置回三角洲车站/});
        await gpsReturn.click();
        assert.deepEqual(await page.locator('.rs-stop strong').allTextContents(), ['我的位置', '三角洲车站']);
        // A grip swipe closes the sheet while retaining the route and its HUD.
        const live = page.locator('.rh-live'), status = page.locator('.rh-text small');
        const cdp = await page.context().newCDPSession(page);
        try {
          await page.waitForFunction(() => document.querySelector('#panel').getAnimations().every(a => a.playState !== 'running'));
          const grip = await page.locator('#panel > .sheet-grip').boundingBox();
          const y = grip.y + grip.height / 2, distance = (844 - y) * .6;
          const swipe = (type, dy) => cdp.send('Input.dispatchTouchEvent', {
            type, touchPoints: dy === undefined ? [] : [{x: 195, y: y + dy, id: 1}],
          });
          await swipe('touchStart', 0);
          for (let i = 1; i <= 6; i++) {
            await swipe('touchMove', distance * i / 6);
            await page.evaluate(() => new Promise(requestAnimationFrame));
          }
          await swipe('touchEnd');
        } finally { await cdp.detach(); }
        await live.waitFor();
        const beforeFix = await live.textContent();
        assert.match(beforeFix, /离「三角洲车站」约 \d+ 米（直线）/);
        const announcement = await status.textContent();
        await page.evaluate(p => window.testFix({...p, lon: p.lon + .004}), temple);
        await page.waitForFunction(before => document.querySelector('.rh-live').textContent !== before, beforeFix);
        assert.match(await live.textContent(), /离「三角洲车站」约 \d+\.\d{2} 公里（直线）/);
        assert.equal(await status.textContent(), announcement);
        assert.equal(await page.locator('.my-location span').textContent(), '我的位置');
        await screenshot(page, 'return-live-phone');
        await page.locator('#locate').evaluate(button => button.click());
        assert.equal(await live.getAttribute('hidden'), '');
        await page.locator('#locate').evaluate(button => button.click());
        await page.evaluate(p => window.testFix(p), temple);
        await live.waitFor();
        await page.locator('#route-hud .rh-play').click();
        assert.equal(await live.getAttribute('hidden'), '');
        await page.locator('#route-hud .rh-close').click();
        await page.locator('#locate').click();
        assert.equal(await live.getAttribute('hidden'), '');
        await choosePlace(page, '天台');
        const warn = page.locator('#card .cutoff-warn');
        assert.match(await warn.innerText(), /天台索道已过公示时段/);
        assert.match(await warn.innerText(), /花台索道在公示时段内/);
        assert.match(await warn.innerText(), /景交车末班因方向与季节而异，请以现场公示为准/);
        await warn.scrollIntoViewIfNeeded();
        await screenshot(page, 'return-cutoff-phone');
        return outward;
      } finally { await page.context().close(); }
    });
    await check('320 px walking and transfer rows contain every text line', async () => {
      const page = await ready(browser, {viewport: {width: 320, height: 568}});
      try {
        const measurements = [];
        for (const [name, selector] of [['朝阳庵', '.walk-row'], ['天台', '.walk-from']]) {
          await choosePlace(page, name);
          const measured = await page.locator('#card.show ' + selector).evaluate(row => {
            const outer = row.getBoundingClientRect(), labels = [...row.querySelectorAll('b, small, .walk-back')];
            const bounds = labels.flatMap(label => {
              const range = document.createRange();
              range.selectNodeContents(label);
              return [...range.getClientRects()];
            });
            const overflow = bounds.reduce((max, r) => Math.max(max, outer.top - r.top, r.bottom - outer.bottom,
              outer.left - r.left, r.right - outer.right), 0);
            return {height: outer.height, labels: labels.length, overflow};
          });
          assert.ok(measured.height >= 48 && measured.labels >= 2 && measured.overflow < .5, JSON.stringify({name, ...measured}));
          measurements.push({name, ...measured});
          await page.locator('#card .close').click();
        }
        return measurements;
      } finally { await page.context().close(); }
    });
    await check('facility chips use tap-time GPS or map center while typed search retains index order', async () => {
      const page = await ready(browser);
      try {
        await openSearch(page);
        const pick = q => page.locator('#hot-picks').getByRole('button', {name: q, exact: true}).click();
        await pick('公厕');
        assert.match(await page.locator('#list-summary').textContent(), /^5 个结果 · 按离画面中心由近到远/);
        await checkOrder(page, order('公厕', {x: -1630, z: -20}));
        await page.locator('#panel-close').click();
        await page.locator('#locate').click();
        await page.evaluate(p => window.testFix(p), temple);
        await page.waitForFunction(() => document.querySelector('#locate').dataset.state === 'inside');
        await openSearch(page);
        for (const q of ['公厕', '车站', '索道']) {
          await page.locator('#search').fill('');
          await pick(q);
          await checkOrder(page, order(q, temple));
          assert.match(await page.locator('#list-summary').textContent(), /^\d+ 个结果 · 按离我由近到远/);
          assert.match(await page.locator('#place-list small').first().textContent(), /^离我约 .*（直线）/);
          if (q === '公厕') await screenshot(page, 'nearby-phone');
        }
        await page.evaluate(p => window.testFix(p), data.places.find(p => p.n === '天台'));
        await checkOrder(page, order('索道', temple));
        await page.locator('#search').fill('公厕');
        await checkOrder(page, order('公厕'));
        assert.doesNotMatch(await page.locator('#list-summary').textContent(), /由近到远/);
      } finally { await page.context().close(); }
    });
    assert.deepEqual(errors, []);
  } finally {
    fs.writeFileSync(path.join(build, 'phase4-browser.json'), JSON.stringify({results, errors}, null, 2) + '\n');
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
