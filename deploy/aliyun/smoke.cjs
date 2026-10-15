const assert = require('node:assert/strict');
const {chromium} = require('playwright');
(async () => {
  const browser = await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH ? {executablePath:process.env.CHROMIUM_PATH} : {}), args:['--enable-unsafe-swiftshader']});
  try {
    for (const mobile of [false,true]) {
      const context=await browser.newContext(mobile ? {viewport:{width:390,height:844},isMobile:true,hasTouch:true} : {viewport:{width:1440,height:1000}});
      const page=await context.newPage(); const errors=[],bad=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('response',r=>{if(r.status()>=400)bad.push([r.status(),r.url()]);});
      const response=await page.goto(process.env.BASE_URL || 'http://127.0.0.1:8769/',{waitUntil:'networkidle',timeout:60000});
      assert.equal(response.status(),200);
      try {
        await page.waitForFunction(()=>window.mapDiagnostics && window.mapDiagnostics.frames>30 && document.querySelector('#loading').hidden,{}, {timeout:180000});
      } catch (error) {
        console.error(JSON.stringify({mobile,errors,bad,state:await page.evaluate(()=>({loading:document.querySelector('#loading')?.innerText,diagnostics:window.mapDiagnostics,canvases:[...document.querySelectorAll('canvas')].map(c=>({width:c.width,height:c.height}))}))}));
        throw error;
      }
      // Exercise the visible replacement controls, never the hidden legacy [data-view] buttons.
      await page.locator('#lens-ring [data-lens="all"]').click();
      await page.waitForFunction(()=>document.querySelector('#lens-ring [data-lens="all"]').getAttribute('aria-current')==='true');
      assert.equal(await page.locator('#lens-ring [data-lens]').nth(2).innerText(),'居之林民宿');
      assert.equal(await page.locator('#capture,#guesthouse-shortcut').count(),0);
      await page.locator('#featured-cta').click();
      await page.locator('#card.show h2').waitFor({timeout:60000});
      assert.match(await page.locator('#card h2').innerText(),/居之林/);
      await page.locator('#card .close').click();
      await page.locator('#card').waitFor({state:'hidden'});
      await page.locator('#settings-toggle').click();
      assert.equal(await page.locator('#settings-toggle').getAttribute('aria-expanded'),'true');
      await page.locator('#settings-toggle').click();
      assert.equal(await page.locator('#settings-toggle').getAttribute('aria-expanded'),'false');
      for(const id of ['locate','north','settings-toggle']) {
        assert.equal((await page.locator('#'+id).textContent()).trim(),'');
        assert.equal(await page.locator('#'+id+' svg').count(),1);
      }
      await page.locator('#seal').click();
      assert.equal(await page.locator('#seal').getAttribute('aria-expanded'),'true');
      assert.equal(await page.locator('#petals .petal').count(),4);
      await page.locator('#seal').click();
      assert.equal(await page.locator('#seal').getAttribute('aria-expanded'),'false');
      assert.equal(await page.evaluate(()=>window.mapDiagnostics.drawCalls>0),true);
      assert.equal(await page.locator('.site-filing a').getAttribute('href'),'https://beian.miit.gov.cn/');
      assert.deepEqual(errors,[]); assert.deepEqual(bad,[]);
      console.log(JSON.stringify({mobile,title:await page.title(),rendered:true,errors,bad}));
      await context.close();
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
