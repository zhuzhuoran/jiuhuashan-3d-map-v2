// Tests the actual served bundle and the sticker toolbar geometry: ink-outlined groups, 44px targets, a tinted press.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {chromium, webkit} = require('playwright');
const root = path.resolve(__dirname, '..');
const engine = process.env.TEST_BROWSER === 'webkit' ? 'webkit' : 'chromium';
const out = path.join(root, 'build/precision-toolbar', `${engine}-${process.env.TOOLBAR_PHASE || 'after'}`);
const url = process.env.PREVIEW_URL || 'http://127.0.0.1:8773/';
fs.mkdirSync(out, {recursive: true});
const geodata = JSON.parse(fs.readFileSync(path.join(root,'site/data/geodata.json')));
const results = [], errors = [], measurements = [], interactions = [];
const near = (actual, expected, message, tolerance = .15) => assert(Math.abs(actual - expected) <= tolerance, `${message}: ${actual} vs ${expected}`);
async function check(name, fn) {
  try { await fn(); results.push({name, status:'passed'}); }
  catch (e) { results.push({name, status:'failed', error:e.message}); }
  console.log(JSON.stringify(results.at(-1)));
}
async function settled(page) {
  await page.waitForFunction(() => ['.stamp-row', '#topbar'].every(s => document.querySelector(s).getAnimations({subtree:true}).every(a => a.playState !== 'running')));
}
async function measure(page) {
  return page.evaluate(() => {
    const rect = e => e.getBoundingClientRect().toJSON();
    const buttons = [...document.querySelectorAll('.stamp-row .tool-button')].filter(e => e.getBoundingClientRect().width > 0).map(e => {
      const s = getComputedStyle(e), svg = e.querySelector('svg'), b = svg.getBBox(), r = svg.getBoundingClientRect();
      const line = svg.querySelector('circle, path');
      return {id:e.id, rect:rect(e), text:e.textContent.trim(), label:e.getAttribute('aria-label'), svg:{width:parseFloat(getComputedStyle(svg).width),height:parseFloat(getComputedStyle(svg).height),screenWidth:r.width,inkWidth:b.width*22/24,inkHeight:b.height*22/24,stroke:getComputedStyle(line).strokeWidth,vectorEffect:getComputedStyle(line).vectorEffect},background:s.backgroundColor,shadow:s.boxShadow};
    });
    const groups = [...document.querySelectorAll('.stamp-row .tool-group')].filter(e => e.getBoundingClientRect().width > 0).map(e => ({rect:rect(e),radius:getComputedStyle(e).borderRadius,padding:getComputedStyle(e).padding,background:getComputedStyle(e).backgroundColor,buttons:[...e.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width>0).map(b=>b.id)}));
    return {viewport:[innerWidth,innerHeight],buttons,groups};
  });
}
(async () => {
  const browser = engine === 'webkit' ? await webkit.launch() : await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--use-angle=metal']});
  try {
    for (const [name, width, height, mobile] of [['mobile',390,844,true],['desktop',1440,900,false]]) {
      if(process.env.TOOLBAR_VIEW&&process.env.TOOLBAR_VIEW!==name)continue;
      const context = await browser.newContext({viewport:{width,height},isMobile:mobile,hasTouch:mobile,deviceScaleFactor:2,reducedMotion:'no-preference',permissions:['geolocation'],geolocation:{latitude:geodata.geo.origin.lat,longitude:geodata.geo.origin.lon,accuracy:10}});
      await context.addInitScript(() => {localStorage.setItem('jiuhua.autoTier','0');localStorage.setItem('jiuhua.hintSeen','1');});
      const page = await context.newPage(); page.setDefaultTimeout(12000);
      page.on('pageerror', e => errors.push(e.message));
      await page.goto(url);
      await page.waitForFunction(() => window.mapDiagnostics && document.querySelector('#loading').hidden, null, {timeout:60000});
      if (await page.locator('#tour-skip').isVisible()) await page.locator('#tour-skip').click();
      await settled(page);
      await page.screenshot({path:path.join(out,`${name}.png`)});
      await page.locator('.stamp-row').screenshot({path:path.join(out,`${name}-toolbar.png`)});
      const m = await measure(page); measurements.push(m);
      await check(`${name}-approved-grouping-and-icon-geometry`, async () => {
        assert.equal(m.groups.length, mobile ? 3 : 4, 'navigation, optional desktop zoom, layers and the trip need separate surfaces');
        assert.deepEqual(m.groups.map(g=>g.buttons), mobile ? [['locate','north','top-view'],['settings-toggle'],['trip-open']] : [['locate','north','top-view'],['zoom-in','zoom-out'],['settings-toggle'],['trip-open']]);
        m.groups.forEach((g,i) => {near(g.rect.width,48.5,'group width',.6);assert.equal(g.radius,'15px');assert.equal(g.padding,'0px');if(i)near(g.rect.y-(m.groups[i-1].rect.y+m.groups[i-1].rect.height),10,'group gap',3.5);});
        for (const b of m.buttons) {near(b.rect.width,44,'touch width');near(b.rect.height,44,'touch height');assert.equal(b.text,'');assert(b.label);near(b.svg.width,22,'SVG width');near(Number.parseFloat(b.svg.stroke),2.1,'stroke',.01);assert.equal(b.svg.vectorEffect,'non-scaling-stroke');assert.equal(b.shadow,'none');}
        const icons = m.buttons.filter(b=>['locate','north','settings-toggle'].includes(b.id));
        assert(Math.max(...icons.map(b=>b.svg.inkWidth))/Math.min(...icons.map(b=>b.svg.inkWidth)) <= 1.06,'utility icon optical widths differ');
        for(const b of m.buttons.filter(b=>b.id.startsWith('zoom-')))near(b.svg.inkWidth,14,'zoom line length',.2);
        assert.equal(await page.locator('#topbar .chip').nth(2).innerText(),'居之林民宿');
        assert.equal(await page.locator('#guesthouse-shortcut,#capture').count(),0);
      });
      await check(`${name}-${mobile&&engine==='webkit'?'tap-states-and-keyboard-feedback':'consistent-press-release-and-states'}`, async () => {
        const activate=sel=>mobile?page.locator(sel).tap():page.locator(sel).click();
        const touch=mobile&&engine==='chromium'?await context.newCDPSession(page):null;
        const pressIds=mobile&&engine==='webkit'?[]:m.buttons.map(b=>b.id);
        for (const id of pressIds) {
          const button=page.locator('#'+id), r=await button.boundingBox();
          if(touch)await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2,id:1}]});
          else {await page.mouse.move(r.x+r.width/2,r.y+r.height/2);await page.mouse.down();}
          let held;
          try {
            held=await button.evaluate(e=>new Promise(resolve=>{const start=performance.now(),samples=[];function sample(){const s=getComputedStyle(e);samples.push({ms:performance.now()-start,scale:parseFloat(s.scale)||1,bg:s.backgroundColor,active:e.matches(':active'),pressed:e.dataset.pressed});if(performance.now()-start<450)requestAnimationFrame(sample);else resolve({...samples.at(-1),duration:s.transitionDuration,samples});}sample();}));
          } finally {if(touch)await touch.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});else{await page.mouse.move(r.x-30,r.y+r.height/2);await page.mouse.up();}}
          near(held.scale,1,id+' a press tints, it does not shrink '+JSON.stringify(held),.002);
          assert(held.active||held.pressed==='true',id+' must show its pressed state');
          if(id!=='settings-toggle'&&id!=='locate')assert.equal(held.bg,'rgba(37, 51, 31, 0.1)',id+' pressed tint');
          assert(held.duration.split(',').every(t=>parseFloat(t)===.08),id+' should enter in 80ms');
          const release=await button.evaluate(e=>new Promise(resolve=>{const start=performance.now(),samples=[];function frame(t){samples.push({ms:t-start,scale:parseFloat(getComputedStyle(e).scale)||1});if(t-start<1200&&(t-start<160||e.getAnimations().some(a=>a.playState==='running')))requestAnimationFrame(frame);else resolve({samples,duration:getComputedStyle(e).transitionDuration});}requestAnimationFrame(frame);}));
          assert(release.samples.every(s=>s.scale>=.999&&s.scale<=1.001),'no scale motion on release');
          near(release.samples.at(-1).scale,1,'settled scale',.002);
          assert(release.duration.split(',').every(t=>parseFloat(t)===.16),'release should take 160ms');
          interactions.push({viewport:name,id,held,release});
        }
        if(touch){
          const b=page.locator('#locate'),r=await b.boundingBox();
          await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+22,y:r.y+22,id:1}]});
          assert.equal(await b.getAttribute('data-pressed'),'true');
          await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:r.x+80,y:r.y+22,id:1}]});
          await page.waitForFunction(()=>!document.querySelector('#locate').hasAttribute('data-pressed'));
          await touch.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
          assert.equal(await b.getAttribute('aria-pressed'),'false','sliding out must not activate GPS');
        }
        await page.locator('#locate').focus();await page.keyboard.press(engine==='webkit'?'Alt+Tab':'Tab');
        assert.equal(await page.evaluate(()=>document.activeElement.id),'north');
        assert.equal(await page.locator('#north').evaluate(e=>getComputedStyle(e).outlineWidth),'3px');
        await activate('#settings-toggle');
        assert.equal(await page.locator('#settings-toggle').getAttribute('aria-expanded'),'true');
        await settled(page);
        const opened=await page.locator('#settings-toggle').evaluate(e=>({bg:getComputedStyle(e).backgroundColor,color:getComputedStyle(e).color,surface:getComputedStyle(e.parentElement).backgroundColor}));
        assert.equal(opened.bg,'rgb(245, 190, 50)','open layers light their button sun-yellow, like the active chip');
        assert.equal(opened.color,'rgb(37, 51, 31)');
        assert.equal(opened.surface,'rgb(255, 252, 242)');
        await activate('label.switch:first-of-type');assert.equal(await page.locator('#layer-buildings').isChecked(),false);
        await activate('label.switch:first-of-type');
        await page.keyboard.press('Escape');await settled(page);
        assert.equal(await page.locator('#settings-toggle').getAttribute('aria-expanded'),'false');
        await activate('#locate');await page.waitForFunction(()=>document.querySelector('#locate').getAttribute('aria-pressed')==='true');
        await page.waitForFunction(()=>getComputedStyle(document.querySelector('#locate')).color==='rgb(31, 98, 196)');
        assert.equal(await page.locator('#locate').getAttribute('aria-pressed'),'true');
        assert.equal(await page.locator('#locate .location-dot').evaluate(e=>getComputedStyle(e).fill),'rgb(31, 98, 196)');
        await activate('#locate');
        if (!mobile) {
          await page.locator('#north').hover();await page.waitForFunction(()=>getComputedStyle(document.querySelector('#north'),'::after').opacity==='1');
          const tip=await page.locator('#north').evaluate(e=>{const s=getComputedStyle(e,'::after');return{content:s.content,visibility:s.visibility,opacity:s.opacity};});
          assert(tip.content.includes('朝北'));assert.equal(tip.visibility,'visible');assert.equal(tip.opacity,'1');
          await page.screenshot({path:path.join(out,'desktop-hover.png')});
        }
        await page.emulateMedia({reducedMotion:'reduce'});
        const durations=await page.locator('#north').evaluate(e=>getComputedStyle(e).transitionDuration.split(',').map(parseFloat));
        assert(durations.every(t=>t<.001),'reduced-motion must remain respected');
      });
      await context.close();
    }
  } finally {
    fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({checkedAt:new Date().toISOString(),results,errors,measurements,interactions},null,2));
    await browser.close();
  }
  if(errors.length || results.some(r=>r.status!=='passed'))process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
