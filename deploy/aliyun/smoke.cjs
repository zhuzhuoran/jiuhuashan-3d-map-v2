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
      // The quick-place chips fly the camera and light the chosen one; 居之林民宿 is the third.
      await page.locator('#topbar .chip[data-view="all"]').click();
      await page.waitForFunction(()=>document.querySelector('#topbar .chip[data-view="all"]').classList.contains('active'));
      assert.equal(await page.locator('#topbar .chip').nth(2).innerText(),'居之林民宿');
      assert.equal(await page.locator('#capture,#guesthouse-shortcut').count(),0);
      // The card becomes actionable in the click itself, independent of a long camera flight.
      const quickCard=await page.locator('#featured-cta').evaluate(button=>{
        button.click();
        return !!document.querySelector('#card.show .card-bar .nav');
      });
      assert.equal(quickCard,true);
      await page.locator('#card.show h2').waitFor({timeout:60000});
      assert.match(await page.locator('#card h2').innerText(),/居之林/);
      await page.locator('#card .close').click();
      await page.locator('#card').waitFor({state:'hidden'});
      await page.locator('#settings-toggle').click();
      assert.equal(await page.locator('#settings-toggle').getAttribute('aria-expanded'),'true');
      assert.equal(await page.locator('[data-sheet-zoom="in"]').isVisible(),mobile);
      await page.locator('#settings-toggle').click();
      assert.equal(await page.locator('#settings-toggle').getAttribute('aria-expanded'),'false');
      for(const id of ['locate','north','settings-toggle']) {
        assert.equal((await page.locator('#'+id).textContent()).trim(),'');
        assert.equal(await page.locator('#'+id+' svg').count(),1);
      }
      // The search pill opens 找地点 with the search box focused; on a phone the directory then goes back to its strip.
      await page.locator('#search-open').click();
      await page.waitForFunction(()=>!document.querySelector('#panel').classList.contains('closed')&&document.activeElement?.id==='search');
      assert.equal(await page.locator('.panel-tabs .active').innerText(),'找地点');
      await page.locator('[data-category="temple"]').click();
      await page.locator('#hot-picks').getByRole('button',{name:'公厕',exact:true}).click();
      assert.equal(await page.locator('[data-category="all"]').getAttribute('aria-pressed'),'true');
      assert.equal(await page.locator('#place-list .place-item').count(),5);
      await page.locator('[data-category="temple"]').click();
      assert.equal(await page.locator('#search').inputValue(),'');
      assert.ok(await page.locator('#place-list .place-item .c-temple').count()>0);
      assert.equal(await page.locator('#hot-picks').isVisible(),true);

      await page.locator('#hot-picks').getByRole('button',{name:'公厕',exact:true}).click();
      await page.locator('#search').fill('化城寺');
      await page.locator('[data-category="temple"]').click();
      assert.equal(await page.locator('#search').inputValue(),'化城寺');
      assert.match(await page.locator('#place-list .place-item').first().innerText(),/化城寺/);
      if(mobile){
        await page.keyboard.press('Escape');
        await page.waitForFunction(()=>document.querySelector('#panel').classList.contains('closed'));
        await page.locator('.panel-tabs [data-tab="guide"]').click();
        await page.waitForFunction(()=>!document.querySelector('#panel').classList.contains('closed'));
        assert.equal(await page.locator('#tour-open').isVisible(),true);
      }
      assert.equal(await page.locator('#seal,#lens-ring,#ruler').count(),0);
      assert.equal(await page.evaluate(()=>window.mapDiagnostics.drawCalls>0),true);
      assert.equal(await page.locator('.site-filing a').getAttribute('href'),'https://beian.miit.gov.cn/');
      assert.deepEqual(errors,[]); assert.deepEqual(bad,[]);
      console.log(JSON.stringify({mobile,title:await page.title(),rendered:true,errors,bad}));
      await context.close();
    }
    const fallback=await browser.newPage({viewport:{width:390,height:844}});
    await fallback.addInitScript(()=>{
      const getContext=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        if(type.includes('webgl'))return null;
        return getContext.call(this,type,...args);
      };
    });
    await fallback.goto(process.env.BASE_URL || 'http://127.0.0.1:8769/');
    await fallback.locator('#basic-guide[open]').waitFor({timeout:60000});
    assert.match(await fallback.locator('#basic-guide-lodge a').getAttribute('href'),/^https:\/\/uri\.amap\.com\//);
    assert.equal(await fallback.locator('#basic-guide-routes details').count(),2);
    await fallback.locator('#basic-guide-search').fill('化城寺');
    assert.match(await fallback.locator('#basic-guide-places li').first().innerText(),/化城寺/);
    await fallback.locator('#basic-guide button[type="submit"]').click();
    await fallback.locator('#basic-guide-open').click();
    await fallback.locator('#basic-guide[open]').waitFor();
    console.log(JSON.stringify({basicGuideWithoutWebGL:true}));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exit(1);});
