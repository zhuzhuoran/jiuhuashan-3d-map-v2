// Screenshots of the served site for a person (or Claude) to look at after a change: the opening view on a desktop and
// on a phone, then each place given on the command line opened through its share link (#化城寺 opens its card).
// Fails on page errors, console errors or failed requests, so a picture that looks right but logged an error still fails.
// Run by scripts/verify.sh; on its own: BASE_URL=http://127.0.0.1:8769/ node scripts/verify_screens.cjs 化城寺 居之林
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');

const root = path.resolve(__dirname, '..');
const out = process.env.VERIFY_OUT || path.join(root, 'build/verify');
const base = process.env.BASE_URL || 'http://127.0.0.1:8769/';
const places = process.argv.slice(2);
const sizes = [
  {name: 'desktop', options: {viewport: {width: 1440, height: 900}}},
  {name: 'phone', options: {viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true}},
];
fs.mkdirSync(out, {recursive: true});

(async () => {
  const browser = await chromium.launch({headless: true, ...(process.env.CHROMIUM_PATH ? {executablePath: process.env.CHROMIUM_PATH} : {}), args: ['--enable-unsafe-swiftshader']});
  const shots = [], problems = [];
  try {
    for (const size of sizes) {
      const context = await browser.newContext({...size.options, deviceScaleFactor: 1, reducedMotion: 'reduce'});
      // the same start state the browser tests use: fixed quality tier, first-visit hint already seen
      await context.addInitScript(() => { localStorage.setItem('jiuhua.autoTier', '0'); localStorage.setItem('jiuhua.hintSeen', '1'); });
      const page = await context.newPage();
      page.on('pageerror', e => problems.push(`${size.name}: page error: ${e.message}`));
      page.on('console', m => { if (m.type() === 'error') problems.push(`${size.name}: console error: ${m.text()}`); });
      page.on('response', r => { if (r.status() >= 400) problems.push(`${size.name}: ${r.status()} ${r.url()}`); });
      const settle = async () => {
        await page.waitForFunction(() => window.mapDiagnostics && window.mapDiagnostics.frames > 30 && document.querySelector('#loading').hidden, null, {timeout: 180000});
        if (await page.locator('#tour-skip').isVisible().catch(() => false)) await page.locator('#tour-skip').click();
        await page.waitForTimeout(1500); // let the camera and the label layout come to rest
        await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      };
      const shoot = async label => {
        const file = path.join(out, `${size.name}-${label}.png`);
        await page.screenshot({path: file});
        shots.push(path.relative(root, file));
      };
      await page.goto(base, {waitUntil: 'networkidle', timeout: 60000});
      await settle();
      await shoot('home');
      for (const place of places) {
        await page.goto(`${base}#${encodeURIComponent(place)}`, {waitUntil: 'networkidle', timeout: 60000});
        await page.reload({waitUntil: 'networkidle'}); // a hash change alone does not reopen the page
        await settle();
        const opened = await page.locator('#card.show h2').innerText({timeout: 15000}).catch(() => '');
        if (!opened) problems.push(`${size.name}: #${place} did not open a place card`);
        await shoot(place.replace(/[\\/:*?"<>|\s]+/g, '_'));
      }
      await context.close();
    }
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(out, 'screens.json'), JSON.stringify({checkedAt: new Date().toISOString(), base, shots, problems}, null, 2) + '\n');
  for (const s of shots) console.log(`screenshot: ${s}`);
  for (const p of problems) console.error(`problem: ${p}`);
  process.exit(problems.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
