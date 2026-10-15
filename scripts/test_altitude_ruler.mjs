import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../site/altitude-ruler.js',import.meta.url),'utf8');
const {setupRuler}=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
function fixture(){
 const dom=new JSDOM(`<nav><div class="ruler-scale"></div>${['town','juzhilin','baisui','tiantai'].map(v=>`<button class="ruler-stop" data-view="${v}">${v}</button>`).join('')}<div class="ruler-knob" tabindex="0"></div><output class="ruler-read"><b></b><small></small></output><div class="ruler-alt"><b></b></div></nav>`);
 globalThis.document=dom.window.document;const el=document.querySelector('nav'),knob=el.querySelector('.ruler-knob'),calls=[];
 el.getBoundingClientRect=()=>({top:0,height:500});knob.setPointerCapture=()=>{};knob.releasePointerCapture=()=>{};
 const r=setupRuler(el,{onScrubStart:()=>calls.push('start'),onScrub:u=>calls.push(['move',u]),onCommit:v=>calls.push(['commit',v]),onCancel:()=>calls.push('cancel'),onSelect:v=>calls.push(['select',v])});
 r.setStops(['town','juzhilin','baisui','tiantai'].map((view,i)=>({view,name:view,alt:[610,619,850,1306][i]})));
 const fire=(type,y,id=1)=>{const e=new dom.window.Event(type,{bubbles:true,cancelable:true});Object.assign(e,{clientY:y,pointerId:id,button:0});knob.dispatchEvent(e);};
 return {dom,el,knob,r,calls,fire};
}
test('one pointer move emits exactly one continuous camera update before pointerup',()=>{
 const f=fixture();f.fire('pointerdown',475);f.calls.length=0;f.fire('pointermove',280);
 assert.equal(f.calls.length,1);assert.equal(f.calls[0][0],'move');assert(f.calls[0][1]>0);assert(f.r.dragging);
 f.fire('pointerup',280);assert.equal(f.calls.at(-1)[0],'commit');assert(!f.r.dragging);
});
test('pointer cancel and lost capture cancel without snapping to a new place',()=>{
 for(const type of ['pointercancel','lostpointercapture']){const f=fixture();f.fire('pointerdown',475);f.fire('pointermove',150);f.calls.length=0;f.fire(type,150);assert.deepEqual(f.calls,['cancel']);assert(!f.r.dragging);}
});
test('second touch does not steal the first drag',()=>{const f=fixture();f.fire('pointerdown',475);f.calls.length=0;f.fire('pointerdown',100,2);assert.equal(f.calls.length,0);f.fire('pointermove',250);assert.equal(f.calls.length,1);});
test('home and end work by keyboard, map readout stays within slider ARIA range',()=>{
 const f=fixture();f.r.setFromMap(220);assert.equal(+f.knob.getAttribute('aria-valuenow'),610);
 f.knob.dispatchEvent(new f.dom.window.KeyboardEvent('keydown',{key:'End',bubbles:true}));assert.deepEqual(f.calls.at(-1),['select','tiantai']);
 f.knob.dispatchEvent(new f.dom.window.KeyboardEvent('keydown',{key:'Home',bubbles:true}));assert.deepEqual(f.calls.at(-1),['select','town']);
});
