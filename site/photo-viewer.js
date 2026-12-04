import {$,clamp,node,reveal,conceal} from './dom.js';

export function photoCredit(photo){const credit=node('div','photo-credit');
 const text=[photo.author&&`摄影：${photo.author}`,photo.takenAt?`拍摄于 ${photo.takenAt}`:photo.publishedAt?`来源页面 ${photo.publishedAt} · 拍摄日期未注明`:photo.sourceUrl&&'拍摄日期未注明'].filter(Boolean).join(' · ');if(text)credit.append(node('span','',text+' · '));
 for(const [label,url]of [[photo.sourceName||'图片出处',photo.sourceUrl],[photo.license,photo.licenseUrl]]){if(!label||!/^https:\/\//.test(url))continue;const a=node('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';if(credit.lastChild?.tagName==='A')credit.append(' · ');credit.append(a);}return credit;}
// onToggle runs as the viewer opens and closes (app.js: syncViewShift, which makes the page behind it inert);
// fallbackFocus is where focus goes when the photo that opened the viewer is gone.

// The viewer owns the gesture state for the currently visible photo.
export function createPhotoViewer({reducedMotion,onToggle,focusLost,restoreFocus,fallbackFocus}){
 const v=$('#viewer'),strip=v.querySelector('.viewer-strip'),count=v.querySelector('.viewer-count');
 const prev=v.querySelector('.viewer-prev'),next=v.querySelector('.viewer-next'),close=v.querySelector('.viewer-close');
 const caption=node('div','viewer-caption');
 v.append(caption);
 let album=null,active=-1,opener=null;
 let scale=1,x=0,y=0,drag=null,pinch=null,lastTap=null,swallowUntil=0,pinching=false;

 function resetZoom(){
  const img=album?.images[active];
  if(img)img.style.transform='';
  scale=1;x=0;y=0;
  v.classList.remove('zoomed','gesturing');
 }

 function zoom(img,factor,tx,ty){
  const slide=strip.getBoundingClientRect();
  const maxX=Math.max(0,(img.offsetWidth*factor-slide.width)/2);
  const maxY=Math.max(0,(img.offsetHeight*factor-slide.height)/2);
  const dx=slide.width/2-img.offsetLeft-img.offsetWidth/2;
  const dy=slide.height/2-img.offsetTop-img.offsetHeight/2;
  scale=factor;
  x=maxX?clamp(tx,dx-maxX,dx+maxX):0;
  y=maxY?clamp(ty,dy-maxY,dy+maxY):0;
  v.classList.toggle('zoomed',scale>1.02);
  img.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';
 }

 function zoomAt(img,factor,cx,cy,baseX=x,baseY=y,baseScale=scale,moveX=0,moveY=0){
  const {left,top}=strip.getBoundingClientRect();
  const originX=cx-left-img.offsetLeft-img.offsetWidth/2-baseX;
  const originY=cy-top-img.offsetTop-img.offsetHeight/2-baseY;
  const ratio=factor/baseScale;
  zoom(img,factor,baseX+originX*(1-ratio)+moveX,baseY+originY*(1-ratio)+moveY);
 }

 function preloadAdjacent(opened,i){
  if(album!==opened||active!==i||typeof Image!=='function')return;
  for(const j of [i-1,i+1]){
   const src=opened.srcs[j];
   if(!src||opened.images[j].hasAttribute('src')||opened.preloaded.has(src))continue;
   const preload=new Image();
   opened.preloaded.set(src,preload);
   preload.src=src;
  }
 }

 function load(i){
  const img=album.images[i];
  if(img&&!img.hasAttribute('src'))img.src=album.srcs[i];
 }

 function update(){
  if(!album)return;
  const i=clamp(Math.round(strip.scrollLeft/Math.max(1,strip.clientWidth)),0,album.srcs.length-1);
  if(i===active)return;
  resetZoom();
  lastTap=null;
  active=i;
  load(i);
  const img=album.images[i];
  if(img.complete&&img.naturalWidth)preloadAdjacent(album,i);
  count.textContent=(i+1)+' / '+album.srcs.length;
  caption.replaceChildren();
  const photo=album.photos[i];
  caption.hidden=!photo;
  if(photo){
   caption.append(node('span','',photo.alt));
   if(photo.sourceUrl)caption.append(photoCredit(photo));
  }
  prev.hidden=next.hidden=album.srcs.length<2;
  prev.disabled=i===0;
  next.disabled=i===album.srcs.length-1;
  const focus=document.activeElement;
  if(focus===prev&&prev.disabled||focus===next&&next.disabled){
   (next.disabled&&prev.disabled?close:focus===prev?next:prev).focus({preventScroll:true});
  }
 }

 function go(direction){
  if(!album)return;
  const i=clamp(active+direction,0,album.srcs.length-1);
  resetZoom();
  load(i);
  strip.scrollTo({left:i*strip.clientWidth,behavior:reducedMotion?'auto':'smooth'});
 }
 strip.onscroll=update;
 v._go=go;
 prev.onclick=()=>go(-1);
 next.onclick=()=>go(1);
 close.onclick=closeViewer;

 function openViewer(srcs,start,title='居之林民宿实拍',photos=[],fromElement=document.activeElement){
  if(!srcs.length)return;
  const opening=!v.classList.contains('show');
  if(opening)opener=fromElement;
  cancelGestures();
  resetZoom();
  swallowUntil=0;
  v.classList.remove('chrome-hidden');
  v.setAttribute('aria-label',title+'照片');
  const opened={srcs,photos,preloaded:new Map(),images:[]};
  album=opened;
  active=-1;
  strip.replaceChildren(...srcs.map((_,i)=>{
   const slide=node('div','slide'),img=node('img');
   img.alt=photos[i]?.alt||title+' · '+(i+1);
   img.decoding='async';
   img.draggable=false;
   img.addEventListener('load',()=>preloadAdjacent(opened,i),{once:true});
   opened.images.push(img);
   slide.append(img);
   return slide;
  }));
  reveal(v);
  strip.scrollLeft=clamp(start,0,srcs.length-1)*strip.clientWidth;
  update();
  onToggle();
  close.focus({preventScroll:true});

  // Grow the photo from the thumbnail the visitor tapped.
  const from=opening&&fromElement?.getBoundingClientRect?.();
  if(from?.width&&!reducedMotion&&strip.animate){
   const W=innerWidth,H=innerHeight,k=Math.max(from.width/W,from.height/H);
   strip.animate([
    {transform:'translate('+(from.left+from.width/2-W/2)+'px,'+(from.top+from.height/2-H/2)+'px) scale('+k+')',opacity:.4},
    {transform:'none',opacity:1}
   ],{duration:360,easing:'cubic-bezier(.3,1.2,.5,1)'});
  }
 }

 function clearDrag(){
  const pointer=drag?.id;
  drag=null;
  if(pointer!==undefined&&v.hasPointerCapture?.(pointer))v.releasePointerCapture(pointer);
  strip.style.transform='';
  v.style.backgroundColor='';
  v.classList.remove('gesturing');
 }

 function cancelGestures(){
  const interrupted=drag?.moving||pinching;
  clearDrag();
  pinch=null;pinching=false;lastTap=null;
  if(scale<=1.02)resetZoom();
  if(interrupted)swallowUntil=performance.now()+350;
 }

 function closeViewer(){
  if(!album)return;
  const had=v.contains(document.activeElement),from=opener;
  cancelGestures();
  resetZoom();
  album=null;opener=null;
  conceal(v,260);
  onToggle();
  if(had||focusLost())restoreFocus(from,fallbackFocus());
 }

 v.addEventListener('click',e=>{
  if(!album||e.target.closest('button,a,.viewer-caption'))return;
  const now=performance.now();
  if(now<swallowUntil)return;
  const img=album.images[active];
  if(e.target!==img){closeViewer();return;}
  const second=lastTap&&now-lastTap.time<320&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<28;
  if(second){
   v.classList.toggle('chrome-hidden',lastTap.hidden);
   lastTap=null;
   if(scale>1.02)resetZoom();
   else zoomAt(img,2.2,e.clientX,e.clientY);
  }else{
   lastTap={time:now,x:e.clientX,y:e.clientY,hidden:v.classList.contains('chrome-hidden')};
   v.classList.toggle('chrome-hidden');
  }
 });

 v.addEventListener('pointerdown',e=>{
  if(!album||!e.isPrimary||e.button!==0||pinching||e.target.closest('button,a,.viewer-caption'))return;
  swallowUntil=0;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,pan:scale>1.02,tx:x,ty:y,moving:false};
 });

 v.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.moving){
   if(!drag.pan&&Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)){drag=null;return;}
   if(drag.pan?Math.hypot(dx,dy)<4:dy<12)return;
   drag.moving=true;
   v.classList.add('gesturing');
   try{v.setPointerCapture(e.pointerId);}catch{}
  }
  if(drag.pan){
   zoom(album.images[active],scale,drag.tx+dx,drag.ty+dy);
  }else{
   const pull=Math.max(0,dy);
   strip.style.transform='translateY('+pull+'px) scale('+(1-Math.min(pull,400)/1600)+')';
   v.style.backgroundColor='rgba(12,16,14,'+(.985-Math.min(pull,400)/600).toFixed(3)+')';
  }
 });

 function endDrag(e){
  if(!drag||e.pointerId!==drag.id)return;
  const {moving,pan,y:startY}=drag;
  clearDrag();
  if(!moving)return;
  lastTap=null;
  swallowUntil=performance.now()+350;
  if(!pan&&e.type==='pointerup'&&e.clientY-startY>110)closeViewer();
 }
 v.addEventListener('pointerup',endDrag);
 v.addEventListener('pointercancel',endDrag);

 function pair(touches){
  const a=touches[0],b=touches[1];
  return {
   x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2,
   distance:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
  };
 }
 strip.addEventListener('touchstart',e=>{
  if(!album||e.touches.length!==2)return;
  clearDrag();
  pinching=true;
  lastTap=null;
  const start=pair(e.touches);
  pinch={...start,tx:x,ty:y,scale};
  v.classList.add('gesturing');
 },{passive:true});

 strip.addEventListener('touchmove',e=>{
  if(!pinching)return;
  if(e.cancelable)e.preventDefault();
  if(!pinch||e.touches.length!==2)return;
  const p=pair(e.touches);
  const factor=clamp(pinch.scale*p.distance/Math.max(1,pinch.distance),1,3);
  zoomAt(album.images[active],factor,pinch.x,pinch.y,pinch.tx,pinch.ty,pinch.scale,p.x-pinch.x,p.y-pinch.y);
 },{passive:false});

 function endPinch(e){
  if(!pinching||e.touches.length>=2)return;
  pinch=null;
  if(e.touches.length)return;
  pinching=false;
  v.classList.remove('gesturing');
  if(scale<=1.02)resetZoom();
  swallowUntil=performance.now()+350;
 }
 strip.addEventListener('touchend',endPinch);
 strip.addEventListener('touchcancel',endPinch);
 const owner=v.ownerDocument;
 owner.defaultView?.addEventListener('blur',cancelGestures);
 owner.defaultView?.addEventListener('pagehide',cancelGestures);
 owner.addEventListener('visibilitychange',()=>{if(owner.hidden)cancelGestures();});

 return {open:openViewer,close:closeViewer};
}
