import assert from 'node:assert/strict';
import test from 'node:test';
import {JSDOM} from 'jsdom';
import {createPhotoViewer} from '../site/photo-viewer.js';

function fixture(t) {
 const dom=new JSDOM('<button id="opener">Photo</button><div id="viewer" hidden><div class="viewer-strip"></div><span class="viewer-count"></span><button class="viewer-prev">Previous</button><button class="viewer-next">Next</button><button class="viewer-close">Close</button></div>');
 const saved=Object.getOwnPropertyDescriptor(globalThis,'document');
 globalThis.document=dom.window.document;
 const v=document.querySelector('#viewer'),strip=v.querySelector('.viewer-strip');
 Object.defineProperty(strip,'clientWidth',{value:800});
 strip.scrollTo=({left})=>{strip.scrollLeft=left;strip.onscroll?.();};
 const viewer=createPhotoViewer({reducedMotion:true,onToggle(){},focusLost:()=>false,restoreFocus(){},fallbackFocus:()=>null});
 t.after(()=>{clearTimeout(v._t);dom.window.close();if(saved)Object.defineProperty(globalThis,'document',saved);else delete globalThis.document;});
 return {viewer,v,strip,loaded:()=>[...strip.querySelectorAll('img[src]')].map(img=>img.getAttribute('src'))};
}
const sources=['media/test-a.jpg','media/test-b.jpg','media/test-c.jpg'];

test('initializing the viewer requests no photos and opening a later photo loads only that original',t=>{
 const f=fixture(t);assert.deepEqual(f.loaded(),[]);
 f.viewer.open(sources,2,'测试地点');
 assert.deepEqual(f.loaded(),[sources[2]]);
 assert.equal(f.v.querySelector('.viewer-count').textContent,'3 / 3');
 assert.equal(f.v.querySelector('.viewer-next').disabled,true);
});

test('next and previous load the requested original without loading the rest of the album',t=>{
 const f=fixture(t);f.viewer.open(sources,0,'测试地点');
 assert.deepEqual(f.loaded(),[sources[0]]);
 f.v.querySelector('.viewer-next').click();
 assert.deepEqual(f.loaded(),sources.slice(0,2));
 assert.equal(f.v.querySelector('.viewer-count').textContent,'2 / 3');
 f.v.querySelector('.viewer-prev').click();
 assert.deepEqual(f.loaded(),sources.slice(0,2));
 assert.equal(f.v.querySelector('.viewer-count').textContent,'1 / 3');
});

test('swiping loads the newly visible photo and updates its caption',t=>{
 const f=fixture(t);f.viewer.open(sources,0,'测试地点',sources.map((src,i)=>({src,alt:`说明 ${i+1}`})));
 f.strip.scrollLeft=1600;f.strip.onscroll();
 assert.deepEqual(f.loaded(),[sources[0],sources[2]]);
 assert.equal(f.v.querySelector('.viewer-caption').textContent,'说明 3');
});

test('reopening another album resets the slides and loads only its selected photo',t=>{
 const f=fixture(t);f.viewer.open(sources,1,'测试地点');f.viewer.close();
 f.viewer.open(['media/other.jpg'],0,'另一地点');
 assert.deepEqual(f.loaded(),['media/other.jpg']);
 assert.equal(f.v.querySelectorAll('.slide').length,1);
 assert.equal(f.v.querySelector('.viewer-prev').hidden,true);
 assert.equal(f.v.querySelector('.viewer-next').hidden,true);
});
