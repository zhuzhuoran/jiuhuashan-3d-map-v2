// Bottom band layout: filing hugs the bottom, seal sits just above it, nothing overlaps,
// and the altitude ruler is simplified (major ticks only, knob clear of its labels).
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const {chromium, webkit} = require('playwright');
const root = path.resolve(__dirname, '..');
const engine = process.env.TEST_BROWSER === 'webkit' ? 'webkit' : 'chromium';
const out = path.join(root, 'build/bottom-band', engine);
const url = process.env.PREVIEW_URL || 'http://127.0.0.1:8773/';
fs.mkdirSync(out, {recursive: true});
const results = [], errors = [];
const cases = [
  // name, width, height, mobile, simulated safe-area-inset-bottom (WeChat/iPhone home indicator)
  ['se', 320, 568, true, 0], ['phone', 390, 844, true, 0], ['phone-sb', 390, 844, true, 34],
  ['max-sb', 440, 956, true, 34], ['landscape', 667, 375, true, 0], ['desktop', 1440, 900, false, 0],
];
(async () => {
  const browser = engine === 'webkit' ? await webkit.launch() : await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', args:['--use-angle=metal']});
  try {
    for (const [name, width, height, mobile, sb] of cases) {
      const context = await browser.newContext({viewport:{width,height}, isMobile:mobile, hasTouch:mobile, deviceScaleFactor:2, reducedMotion:'reduce'});
      await context.addInitScript(() => {localStorage.setItem('jiuhua.autoTier','0');localStorage.setItem('jiuhua.sealSeen','1');});
      const page = await context.newPage(); page.setDefaultTimeout(15000);
      page.on('pageerror', e => errors.push(`${name}: ${e.message}`));
      await page.goto(url);
      await page.waitForFunction(() => window.mapDiagnostics && document.querySelector('#loading').hidden, null, {timeout:60000});
      if (await page.locator('#tour-skip').isVisible()) await page.locator('#tour-skip').click();
      if (sb) await page.addStyleTag({content:`:root{--sb:${sb}px!important}`});
      await page.locator('#gesture-tour').waitFor({state:'hidden'});
      await page.waitForFunction(() => document.querySelector('#scene-status').textContent !== '加载模型中');
      await page.waitForFunction(() => document.getAnimations().every(a => a.playState !== 'running' || a.effect?.getTiming().iterations === Infinity));
      await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      const m = await page.evaluate(() => {
        const box = (sel, pad = 0) => [...document.querySelectorAll(sel)].filter(e => {const s = getComputedStyle(e), r = e.getBoundingClientRect(); return r.width > 0 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > .05;}).map(e => {const r = e.getBoundingClientRect(); return {l:r.left-pad, t:r.top-pad, r:r.right+pad, b:r.bottom+pad, text:(e.textContent||'').trim().slice(0,12)};});
        const knobRing = parseFloat(getComputedStyle(document.querySelector('.ruler-knob')).getPropertyValue('--ring')) || 3.5;
        return {
          vh: innerHeight, vw: innerWidth,
          filing: box('.site-filing a')[0], seal: box('#seal')[0], status: box('.map-meta .status')[0],
          stops: box('.ruler-stop'), knob: box('.ruler-knob', knobRing)[0], alt: box('.ruler-alt')[0],
          tools: box('.stamp-row .tool-group'), lens: box('#lens-ring')[0],
          minorTicks: document.querySelectorAll('.ruler-scale i:not(.major)').length,
          ticks: document.querySelectorAll('.ruler-scale i').length,
        };
      });
      await page.screenshot({path:path.join(out, `${name}.png`)});
      const overlap = (a, b, gap = 2) => a && b && a.l < b.r + gap && b.l < a.r + gap && a.t < b.b + gap && b.t < a.b + gap;
      const check = async (label, fn) => {try {fn(); results.push({name:`${name}-${label}`, status:'passed'});} catch (e) {results.push({name:`${name}-${label}`, status:'failed', error:e.message});} console.log(JSON.stringify(results.at(-1)));};
      await check('filing-hugs-bottom', () => {
        assert(Math.abs(m.vh - m.filing.b) <= .5, `filing must touch the viewport bottom, gap ${m.vh - m.filing.b}px`);
        assert(m.filing.t >= 0 && m.filing.b <= m.vh + .5, 'filing must remain fully inside the page');
      });
      await check('no-overlap', () => {
        const named = [['filing',m.filing],['seal',m.seal],['status',m.status],['alt',m.alt],['lens',m.lens],['knob',m.knob],
          ...m.stops.map((s,i)=>[`stop${i}:${s.text}`,s]), ...m.tools.map((s,i)=>[`tool${i}`,s])];
        const hits = [];
        for (let i = 0; i < named.length; i++) for (let j = i + 1; j < named.length; j++) {
          const [an,a] = named[i], [bn,b] = named[j];
          if (overlap(a, b)) hits.push(`${an}×${bn}`);
        }
        assert.deepEqual(hits, [], JSON.stringify(m));
      });
      if (mobile && width < height) await check('seal-remains-clear-of-filing', () => {
        const gap = m.filing.t - m.seal.b;
        assert(gap >= 4 && gap <= 12 + Math.max(0, sb - 18), `seal-to-filing gap ${gap}`);
      });
      await check('ruler-is-simplified', () => {
        assert.equal(m.minorTicks, 0, 'minor ticks should be gone');
        assert(m.ticks <= 9, `too many ticks: ${m.ticks}`);
      });
      await context.close();
    }
  } finally {
    fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify({checkedAt:new Date().toISOString(), results, errors}, null, 2));
    await browser.close();
  }
  if (errors.length || results.some(r => r.status !== 'passed')) process.exitCode = 1;
})().catch(e => {console.error(e); process.exitCode = 1;});
