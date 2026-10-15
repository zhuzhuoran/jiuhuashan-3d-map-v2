// Scheme A: a horizontally scrollable lens ring. Native touch scrolling + mouse dragging,
// one selected view per settled gesture; external camera selection never triggers another flight.
export function setupLensRing(root,{onSelect,reducedMotion=false}={}){
 const track=root.querySelector('.lens-track'),buttons=[...track.querySelectorAll('[data-lens]')];
 let current='town',driven=false,held=false,mouse=null,moved=false,timer=0,frame=0;
 const centerOf=b=>b.offsetLeft+b.offsetWidth/2;
 const leftOf=b=>centerOf(b)-track.clientWidth/2;
 function paint(){frame=0;const center=track.scrollLeft+track.clientWidth/2;for(const b of buttons){const d=(centerOf(b)-center)/track.clientWidth,k=Math.abs(d);b.style.transform=`perspective(350px) rotateY(${-d*65}deg) scale(${Math.max(.65,1.16-k*.72)})`;b.style.opacity=String(Math.max(.22,1-k*1.55));}}
 function render(){if(!frame)frame=requestAnimationFrame(paint);}
 function setActive(view,{center=true,smooth=false}={}){
  const b=buttons.find(b=>b.dataset.lens===view);if(!b){buttons.forEach(b=>b.removeAttribute('aria-current'));return;}
  current=view;buttons.forEach(x=>{if(x===b)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current');});
  if(center&&!held){track.scrollTo({left:leftOf(b),behavior:smooth&&!reducedMotion?'smooth':'auto'});}render();
 }
 function pick(view,source){clearTimeout(timer);driven=false;setActive(view,{smooth:true});onSelect?.(view,source);}
 function settle(){clearTimeout(timer);timer=setTimeout(()=>{if(!driven||held)return;const c=track.scrollLeft+track.clientWidth/2;const b=buttons.reduce((a,b)=>Math.abs(centerOf(a)-c)<Math.abs(centerOf(b)-c)?a:b);pick(b.dataset.lens,'scroll');},140);}
 track.addEventListener('scroll',()=>{render();if(driven)settle();},{passive:true});
 track.addEventListener('pointerdown',e=>{if(e.button>0)return;driven=true;held=true;moved=false;clearTimeout(timer);if(e.pointerType==='mouse'){mouse={id:e.pointerId,x:e.clientX,left:track.scrollLeft};}});
 track.addEventListener('pointermove',e=>{if(!mouse||mouse.id!==e.pointerId)return;const dx=e.clientX-mouse.x;if(Math.abs(dx)>4){moved=true;track.setPointerCapture(e.pointerId);track.classList.add('dragging');track.scrollLeft=mouse.left-dx;}});
 function release(e){if(e?.pointerType==='touch'&&(e.type==='pointercancel'||e.type==='lostpointercapture'))return;held=false;mouse=null;track.classList.remove('dragging');settle();}
 // Native touch scrolling cancels Pointer Events before the finger lifts. Keep ownership
 // until touchend; otherwise a busy frame can settle to the old item mid-swipe.
 track.addEventListener('touchstart',()=>{held=true;driven=true;clearTimeout(timer);},{passive:true});
 track.addEventListener('touchend',e=>{if(!e.touches.length)release();},{passive:true});
 track.addEventListener('touchcancel',()=>{held=false;driven=false;clearTimeout(timer);},{passive:true});
 track.addEventListener('pointerup',release);track.addEventListener('pointercancel',release);track.addEventListener('lostpointercapture',release);
 track.addEventListener('click',e=>{if(moved){e.preventDefault();return;}const b=e.target.closest('[data-lens]');if(b)pick(b.dataset.lens,'click');});
 track.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();driven=true;track.scrollLeft+=e.deltaY;settle();}else driven=true;},{passive:false});
 track.addEventListener('keydown',e=>{let n=buttons.findIndex(b=>b.dataset.lens===current);if(e.key==='ArrowRight')n++;else if(e.key==='ArrowLeft')n--;else if(e.key==='Home')n=0;else if(e.key==='End')n=buttons.length-1;else return;e.preventDefault();n=Math.max(0,Math.min(buttons.length-1,n));pick(buttons[n].dataset.lens,'keyboard');buttons[n].focus({preventScroll:true});});
 new ResizeObserver(()=>{if(!held)setActive(current);else render();}).observe(track);
 setActive(current);return{setActive};
}
