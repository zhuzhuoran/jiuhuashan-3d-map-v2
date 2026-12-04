// Small DOM and utility helpers shared by app.js.
// Safari 15 can run the map before it has these array methods.
if (typeof Array.prototype.at !== 'function') {
  Object.defineProperty(Array.prototype, 'at', {configurable:true,writable:true,value:function at(index) {
    const i = Math.trunc(index) || 0, offset = i < 0 ? this.length + i : i;
    return offset >= 0 && offset < this.length ? this[offset] : undefined;
  }});
}
if (typeof Array.prototype.findLastIndex !== 'function') {
  Object.defineProperty(Array.prototype, 'findLastIndex', {configurable:true,writable:true,value:function findLastIndex(predicate, thisArg) {
    if (typeof predicate !== 'function') throw new TypeError('Expected a predicate');
    for (let i = this.length - 1; i >= 0; i--) if (predicate.call(thisArg,this[i],i,this)) return i;
    return -1;
  }});
}

export const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
export const store={get(k){try{return localStorage.getItem('jiuhua.'+k);}catch{return null;}},set(k,v){try{localStorage.setItem('jiuhua.'+k,v);}catch{}}};
export const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export function node(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
// Panels slide/fade in and out: `hidden` is only set once the exit transition has finished.
export function reveal(el){clearTimeout(el._t);el.hidden=false;void el.offsetWidth;el.classList.add('show');}
export function conceal(el,ms=440){el.classList.remove('show');clearTimeout(el._t);el._t=setTimeout(()=>{if(!el.classList.contains('show'))el.hidden=true;},ms);}
export function toast(s){const t=$('#toast');t.textContent=s;reveal(t);clearTimeout(toast.t);toast.t=setTimeout(()=>conceal(t,400),3200);}

export const dialogIsOpen = dialog => dialog.hasAttribute('open');
let fallbackDialog = null;
function focusDialog(dialog) {
  (dialog.querySelector('[autofocus]') || dialog.querySelector('button,input') || dialog).focus();
}
function keepDialogFocus(event) {
  if (!fallbackDialog.dialog.contains(event.target)) focusDialog(fallbackDialog.dialog);
}
function escapeDialog(event) {
  if (event.key !== 'Escape') return;
  event.preventDefault();
  event.stopPropagation();
  dismissDialog(fallbackDialog.dialog);
}
function closeDialogForm(event) {
  if (!event.target.matches('form[method="dialog"]')) return;
  event.preventDefault();
  dismissDialog(event.currentTarget);
}
export function showDialog(dialog) {
  if (dialogIsOpen(dialog)) return;
  if (typeof dialog.showModal === 'function') { dialog.showModal(); return; }
  if (fallbackDialog) dismissDialog(fallbackDialog.dialog);
  const background = [], opener = document.activeElement;
  for (let branch = dialog; branch !== document.body && branch.parentElement; branch = branch.parentElement) {
    for (const sibling of branch.parentElement.children) {
      if (sibling === branch) continue;
      background.push([sibling, sibling.hasAttribute('inert')]);
      sibling.setAttribute('inert', '');
      sibling.setAttribute('data-dialog-background', '');
    }
  }
  fallbackDialog = {dialog, opener, background};
  dialog.setAttribute('data-dialog-fallback', '');
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.addEventListener('submit', closeDialogForm);
  dialog.setAttribute('open', '');
  document.addEventListener('keydown', escapeDialog, true);
  document.addEventListener('focusin', keepDialogFocus);
  focusDialog(dialog);
}
export function dismissDialog(dialog) {
  if (!dialogIsOpen(dialog)) return;
  if (!dialog.hasAttribute('data-dialog-fallback') && typeof dialog.close === 'function') { dialog.close(); return; }
  if (fallbackDialog?.dialog === dialog) {
    const {opener, background} = fallbackDialog;
    fallbackDialog = null;
    document.removeEventListener('keydown', escapeDialog, true);
    document.removeEventListener('focusin', keepDialogFocus);
    for (const [el, wasInert] of background) {
      el.toggleAttribute('inert', wasInert);
      el.removeAttribute('data-dialog-background');
    }
    dialog.removeAttribute('open');
    if (opener?.isConnected) opener.focus();
  } else {
    dialog.removeAttribute('open');
  }
  dialog.dispatchEvent(new Event('close'));
}
