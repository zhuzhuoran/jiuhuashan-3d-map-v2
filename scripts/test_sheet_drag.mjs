import assert from 'node:assert/strict';
import test from 'node:test';
import {JSDOM} from 'jsdom';
import {setupSheetDrag} from '../site/sheet-drag.js';

function fixture(t, compact = true, width = 390) {
  const dom = new JSDOM('<section id="panel"><div class="sheet-grip"></div><button id="panel-close">Close</button><button id="action">Action</button></section><section id="card" class="show"><div class="card-bar"><a class="nav" href="#navigate">导航</a><button class="close"></button></div><div class="card-hero"><a href="#photo"><img alt="地点实拍"></a></div></section><section id="settings" class="collapsed"><div class="settings-wrap"></div><button id="settings-toggle"></button></section>');
  const globals = {document:dom.window.document,Element:dom.window.Element,Event:dom.window.Event,MutationObserver:dom.window.MutationObserver,innerWidth:390,dispatchEvent:dom.window.dispatchEvent.bind(dom.window)};
  const saved = Object.keys(globals).map(k=>[k,Object.getOwnPropertyDescriptor(globalThis,k)]);
  for (const [k,v] of Object.entries(globals)) Object.defineProperty(globalThis,k,{value:v,writable:true,configurable:true});
  const panel = dom.window.document.querySelector('#panel'), grip = panel.querySelector('.sheet-grip');
  const card = dom.window.document.querySelector('#card'), hero = card.querySelector('.card-hero');
  Object.defineProperties(panel,{offsetWidth:{value:width},offsetHeight:{value:500}});
  Object.defineProperties(card,{offsetWidth:{value:width},offsetHeight:{value:500}});
  panel.getBoundingClientRect=()=>({top:300});
  card.getBoundingClientRect=panel.getBoundingClientRect;
  let closed=0, actions=0, cardCloses=0;
  const captures=[];
  card.setPointerCapture=id=>captures.push(id);
  card.querySelector('.card-bar > .close').onclick=()=>{cardCloses++;card.classList.remove('show');};
  panel.querySelector('#panel-close').onclick=()=>{closed++;panel.classList.add('closed');};
  panel.querySelector('#action').onclick=()=>actions++;
  setupSheetDrag({compact:()=>compact});
  const pointer=(target,type,y,id=1,x=195)=>{
    const e=new dom.window.MouseEvent(type,{bubbles:true,cancelable:true,button:0,clientX:x,clientY:y});
    Object.defineProperties(e,{pointerId:{value:id},isPrimary:{value:true}});target.dispatchEvent(e);
  };
  // The module notifies again after its animation and cleans up an expanded closed sheet after 480 ms.
  // Let those callbacks finish while their document is still installed, then restore the host globals.
  t.after(async()=>{await new Promise(r=>setTimeout(r,600));dom.window.close();for(const [k,p]of saved)p?Object.defineProperty(globalThis,k,p):delete globalThis[k];});
  return {panel,grip,card,hero,captures,pointer,document:dom.window.document,get closed(){return closed;},get actions(){return actions;},get cardCloses(){return cardCloses;}};
}

test('a grip tap resizes the sheet and consumes its generated click', t=>{
  const f=fixture(t);f.pointer(f.grip,'pointerdown',310);f.pointer(f.grip,'pointerup',310);
  assert(f.panel.classList.contains('expanded'));
  const click=new f.document.defaultView.MouseEvent('click',{bubbles:true,cancelable:true,detail:1});
  f.grip.dispatchEvent(click);assert(click.defaultPrevented);
});

test('a fresh tap immediately after resizing still activates its button', t=>{
  const f=fixture(t);f.pointer(f.grip,'pointerdown',310);f.pointer(f.grip,'pointerup',310);
  // Touch browsers can omit a generated click after a drag: the next actual press must work regardless.
  const button=f.document.querySelector('#action');f.pointer(button,'pointerdown',400,2);f.pointer(button,'pointerup',400,2);button.click();
  assert.equal(f.actions,1);
});

test('keyboard activation after resizing is not treated as a drag click', t=>{
  const f=fixture(t);f.pointer(f.grip,'pointerdown',310);f.pointer(f.grip,'pointerup',310);
  // Enter/Space produces a click with detail 0 and no pointerType.
  f.document.querySelector('#action').click();assert.equal(f.actions,1);
});

test('a downward drag closes through the sheet control and cancelled drags stay open', t=>{
  const f=fixture(t);f.pointer(f.grip,'pointerdown',310);f.pointer(f.grip,'pointermove',430);f.pointer(f.grip,'pointercancel',430);
  assert.equal(f.closed,0);assert.equal(f.panel.style.transform,'');
  f.pointer(f.grip,'pointerdown',310,2);f.pointer(f.grip,'pointermove',450,2);f.pointer(f.grip,'pointerup',450,2);
  assert.equal(f.closed,1);assert.equal(f.panel.style.transform,'');
});

test('desktop sheets do not respond to portrait drag gestures', t=>{
  const f=fixture(t,false);f.pointer(f.grip,'pointerdown',310);f.pointer(f.grip,'pointermove',450);f.pointer(f.grip,'pointerup',450);
  assert.equal(f.closed,0);assert(!f.panel.classList.contains('expanded'));assert.equal(f.panel.style.transform,'');
});

test('a downward place-card drag captures after movement and closes through the nested button', t=>{
  const f=fixture(t);f.pointer(f.hero,'pointerdown',310);
  assert.deepEqual(f.captures,[]);
  f.pointer(f.hero,'pointermove',450);
  assert.deepEqual(f.captures,[1]);assert.equal(f.card.style.transform,'translateY(140px)');
  f.pointer(f.card,'pointerup',450);
  assert.equal(f.cardCloses,1);assert.equal(f.card.style.transform,'');assert(!f.card.classList.contains('show'));
});

test('a sideways swipe inside the card grip strip leaves the photo gesture alone', t=>{
  const f=fixture(t);f.pointer(f.hero,'pointerdown',310);
  f.pointer(f.hero,'pointermove',313,1,280);f.pointer(f.hero,'pointerup',313,1,280);
  assert.deepEqual(f.captures,[]);assert.equal(f.cardCloses,0);assert.equal(f.card.style.transform,'');
  assert(f.card.classList.contains('show'));assert(!f.card.classList.contains('expanded'));
  f.pointer(f.card,'pointerdown',310,2);f.pointer(f.card,'pointerup',310,2);
  assert(f.card.classList.contains('expanded'));
});

for (const selector of ['.card-bar a.nav', '.card-hero a']) {
  test(`a tap inside the top 24 pixels activates ${selector} without expanding the card`, t=>{
    const f=fixture(t), link=f.card.querySelector(selector), target=link.firstElementChild||link;
    let clicks=0;
    link.addEventListener('click', e=>{assert(!e.defaultPrevented);e.preventDefault();clicks++;});
    f.pointer(target,'pointerdown',310);f.pointer(target,'pointerup',310);
    target.dispatchEvent(new f.document.defaultView.MouseEvent('click',{bubbles:true,cancelable:true,detail:1}));
    assert.equal(clicks,1);assert(!f.card.classList.contains('expanded'));assert.deepEqual(f.captures,[]);
  });
}


test('narrow landscape side sheets keep their horizontal layout', t=>{
  const f=fixture(t,true,180);f.pointer(f.grip,'pointerdown',310);f.pointer(f.grip,'pointermove',450);f.pointer(f.grip,'pointerup',450);
  assert.equal(f.closed,0);assert(!f.panel.classList.contains('expanded'));assert.equal(f.panel.style.transform,'');
});
