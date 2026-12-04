import assert from 'node:assert/strict';
import test from 'node:test';
import {JSDOM} from 'jsdom';
import {createPhotoViewer} from '../site/photo-viewer.js';

function fixture(t){
 const dom=new JSDOM('<div id="viewer" hidden><div class="viewer-strip"></div><span class="viewer-count"></span><button class="viewer-prev"></button><button class="viewer-next"></button><button class="viewer-close"></button></div>');
 const saved={document:globalThis.document,Image:globalThis.Image};
 globalThis.document=dom.window.document;
 const preloaded=[];
 globalThis.Image=class {set src(value){preloaded.push(value);}};
 const v=document.querySelector('#viewer'),strip=v.querySelector('.viewer-strip');
 Object.defineProperty(strip,'clientWidth',{value:800});
 strip.scrollTo=({left})=>{strip.scrollLeft=left;strip.onscroll();};
 const viewer=createPhotoViewer({reducedMotion:true,onToggle(){},focusLost:()=>false,restoreFocus(){},fallbackFocus:()=>null});
 t.after(()=>{
  clearTimeout(v._t);
  dom.window.close();
  for(const [key,value] of Object.entries(saved)){
   if(value===undefined)delete globalThis[key];else globalThis[key]=value;
  }
 });
 return {v,strip,viewer,preloaded,win:dom.window,images:()=>[...strip.querySelectorAll('img')],load:img=>img.dispatchEvent(new dom.window.Event('load'))};
}
const srcs=['a.jpg','b.jpg','c.jpg','d.jpg'];

test('adjacent originals preload only after the active image loads, off DOM and once per album',t=>{
 const f=fixture(t);
 f.viewer.open(srcs,1);
 const images=f.images();
 assert.deepEqual(images.map(img=>img.getAttribute('src')),[null,srcs[1],null,null]);
 assert.deepEqual(f.preloaded,[]);
 f.load(images[1]);
 assert.deepEqual(f.preloaded,[srcs[0],srcs[2]]);
 assert.deepEqual(images.map(img=>img.getAttribute('src')),[null,srcs[1],null,null]);
 f.v.querySelector('.viewer-next').click();
 f.load(images[2]);
 assert.deepEqual(f.preloaded,[srcs[0],srcs[2],srcs[3]]);
});

test('a stale active image cannot start neighboring downloads once the album closes',t=>{
 const f=fixture(t);
 f.viewer.open(srcs,1);
 const images=f.images();
 f.viewer.close();
 f.load(images[1]);
 assert.deepEqual(f.preloaded,[]);
});

test('image taps toggle captions, double taps zoom, and a backdrop tap closes',t=>{
 const f=fixture(t);
 f.viewer.open(srcs,1,'测试照片',[null,{alt:'说明'}]);
 const image=f.images()[1];
 image.click();
 assert(f.v.classList.contains('chrome-hidden'));
 image.click();
 assert(f.v.classList.contains('zoomed'));
 assert(!f.v.classList.contains('chrome-hidden'));
 f.v.querySelector('.viewer-next').click();
 assert(!f.v.classList.contains('zoomed'));
 f.strip.click();
 assert(!f.v.classList.contains('show'));
});

test('blur cancels an interrupted pull and the next pull can close the viewer',t=>{
 const f=fixture(t);
 f.viewer.open(srcs,0);
 const pointer=(type,id,y)=>f.strip.dispatchEvent(Object.assign(new f.win.Event(type,{bubbles:true}),{
  isPrimary:true,button:0,pointerId:id,clientX:150,clientY:y
 }));
 pointer('pointerdown',1,100);
 pointer('pointermove',1,170);
 assert(f.v.classList.contains('gesturing'));
 assert.match(f.strip.style.transform,/translateY\(70px\)/);
 f.win.dispatchEvent(new f.win.Event('blur'));
 assert(!f.v.classList.contains('gesturing'));
 assert.equal(f.strip.style.transform,'');
 assert.equal(f.v.style.backgroundColor,'');
 pointer('pointermove',1,245);
 assert.equal(f.strip.style.transform,'');
 pointer('pointerdown',2,100);
 pointer('pointermove',2,240);
 pointer('pointerup',2,240);
 assert(!f.v.classList.contains('show'));
});

test('pagehide and a hidden document release a half-finished pinch',t=>{
 const f=fixture(t);
 f.viewer.open(srcs,0);
 const touch=(type,xs)=>f.strip.dispatchEvent(Object.assign(new f.win.Event(type,{bubbles:true,cancelable:true}),{
  touches:xs.map(clientX=>({clientX,clientY:100}))
 }));
 touch('touchstart',[100,150]);
 touch('touchmove',[75,175]);
 assert(f.v.classList.contains('zoomed'));
 assert(f.v.classList.contains('gesturing'));
 f.win.dispatchEvent(new f.win.Event('pagehide'));
 assert(!f.v.classList.contains('gesturing'));
 assert(f.v.classList.contains('zoomed'));
 const transform=f.images()[0].style.transform;
 touch('touchmove',[50,200]);
 assert.equal(f.images()[0].style.transform,transform);
 touch('touchstart',[100,150]);
 touch('touchmove',[75,175]);
 assert(f.v.classList.contains('gesturing'));
 assert.match(f.images()[0].style.transform,/scale\(3\)/);
 Object.defineProperty(f.win.document,'hidden',{value:true});
 f.win.document.dispatchEvent(new f.win.Event('visibilitychange'));
 assert(!f.v.classList.contains('gesturing'));
});
