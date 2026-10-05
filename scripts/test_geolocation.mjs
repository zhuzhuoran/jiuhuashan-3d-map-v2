import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {mapPosition,createLocationTracker} from '../site/geolocation.js';
const data=JSON.parse(readFileSync(new URL('../site/data/geodata.json',import.meta.url)));
const terrain=JSON.parse(readFileSync(new URL('../site/data/terrain.json',import.meta.url))),geo=data.geo;
const coords=(x=0,z=0,accuracy=10)=>({longitude:geo.origin.lon+x/geo.kx,latitude:geo.origin.lat-z/geo.ky,accuracy});
function fixture(options={}){
 let clock=100000,success,failure,calls=0,timerId=0;
 const intervals=new Map(),cleared=[],doc=new EventTarget(),win=new EventTarget(),changes=[];doc.hidden=false;
 const geolocation={watchPosition(s,f,o){success=s;failure=f;calls++;assert.equal(o.maximumAge,0);return calls-1;},clearWatch(id){cleared.push(id);}};
 const tracker=createLocationTracker({geo,terrain,doc,win,geolocation,secure:true,now:()=>clock,schedule:f=>{intervals.set(++timerId,f);return timerId;},unschedule:id=>intervals.delete(id),onChange:s=>changes.push(s),...options});
 return {tracker,doc,win,changes,cleared,get calls(){return calls;},get timers(){return intervals.size;},get clock(){return clock;},get state(){return changes.at(-1);},fix(x=0,z=0,accuracy=10,timestamp=clock){success({coords:coords(x,z,accuracy),timestamp});},error(code){failure({code});},advance(ms){clock+=ms;for(const f of [...intervals.values()])f();},savedSuccess(){return success;},savedError(){return failure;}};
}
test('real map origin, east/south axes and place coordinates agree',()=>{
 assert.deepEqual(mapPosition(coords(),geo,terrain),{x:0,z:0,accuracy:10,inside:true});
 for(const place of data.places.filter(p=>Number.isFinite(p.lon)&&Number.isFinite(p.lat)&&Number.isFinite(p.x)&&Number.isFinite(p.z))){
  const p=mapPosition({longitude:place.lon,latitude:place.lat,accuracy:10},geo,terrain);
  assert.ok(Math.hypot(p.x-place.x,p.z-place.z)<.02,place.n);
 }
});
test('all four outside edges remain outside and are not clamped',()=>{
 for(const [x,z]of [[terrain.W,0],[-terrain.W,0],[0,terrain.D],[0,-terrain.D]])assert.equal(mapPosition(coords(x,z),geo,terrain).inside,false);
});
test('invalid fixes do not become markers',()=>{for(const c of [{...coords(),latitude:NaN},{...coords(),accuracy:-1},{...coords(),longitude:190}])assert.equal(mapPosition(c,geo,terrain),null);});
test('no prompt on load; start is idempotent; outside/reentry updates',()=>{const f=fixture();assert.equal(f.calls,0);f.tracker.start();f.tracker.start();assert.equal(f.calls,1);assert.equal(f.timers,1);f.fix();assert.equal(f.state.state,'inside');f.fix(200,300);assert.ok(Math.abs(f.state.point.x-200)<1e-7);f.fix(terrain.W);assert.equal(f.state.state,'outside');assert.equal(f.state.point,null);assert.equal(f.tracker.enabled,true);f.fix();assert.equal(f.state.state,'inside');});
test('brief precision wobble retains only the previous reliable fix',()=>{const f=fixture();f.tracker.start();f.fix(50);f.fix(90,0,101);assert.equal(f.state.state,'inaccurate');assert.equal(f.state.fresh,false);assert.ok(Math.abs(f.state.point.x-50)<1e-7);f.fix(100,0,101);assert.ok(f.state.point);f.fix(110,0,101);assert.equal(f.state.point,null);f.fix();assert.equal(f.state.fresh,true);});
test('single severely inaccurate/approximate fix hides marker and explains settings',()=>{for(const accuracy of [201,3000]){const f=fixture();f.tracker.start();f.fix();f.fix(0,0,accuracy);assert.equal(f.state.point,null);assert.equal(f.state.state,accuracy>=1000?'approximate':'inaccurate');}});
test('inaccurate first fix is never displayed',()=>{const f=fixture();f.tracker.start();f.fix(0,0,101);assert.equal(f.state.point,null);});
test('fresh fix after one bad fix resets the accuracy buffer',()=>{const f=fixture();f.tracker.start();f.fix();f.fix(0,0,101);f.fix();f.fix(0,0,101);f.fix(0,0,101);assert.ok(f.state.point);});
test('old/future timestamps never replace the reliable position',()=>{const f=fixture();f.tracker.start();f.fix(30);for(const time of [0,f.clock+6000,NaN]){f.fix(200,0,10,time);assert.equal(f.state.state,'stale');assert.ok(Math.abs(f.state.point.x-30)<1e-7);assert.equal(f.state.fresh,false);}});
test('quiet watch retains a grey last location then requests a fresh fix',()=>{const f=fixture();f.tracker.start();f.fix();f.advance(31000);assert.equal(f.state.state,'stale');assert.ok(f.state.point);assert.equal(f.state.fresh,false);assert.equal(f.calls,1);f.advance(29000);assert.equal(f.calls,2);assert.deepEqual(f.cleared,[0]);assert.ok(f.state.point);assert.equal(f.timers,1);f.fix();assert.equal(f.state.state,'inside');assert.equal(f.state.fresh,true);});
test('retry delay grows to four minutes without new results',()=>{const f=fixture();f.tracker.start();f.advance(60000);assert.equal(f.calls,2);f.advance(60000);assert.equal(f.calls,2);f.advance(60000);assert.equal(f.calls,3);f.advance(239999);assert.equal(f.calls,3);f.advance(1);assert.equal(f.calls,4);assert.equal(f.timers,1);});
test('a successful fix resets retry backoff',()=>{const f=fixture();f.tracker.start();f.advance(60000);f.advance(120000);f.fix();f.advance(60000);assert.equal(f.calls,4);});
test('last location expires after two minutes even with repeated errors',()=>{const f=fixture();f.tracker.start();f.fix();f.error(3);f.advance(60000);f.error(2);f.advance(60001);assert.equal(f.state.point,null);});
test('timeout/unavailable retain recent fix as previous position and recover',()=>{for(const code of [2,3]){const f=fixture();f.tracker.start();f.fix();f.error(code);assert.ok(f.state.point);assert.equal(f.state.fresh,false);assert.equal(f.tracker.enabled,true);f.fix();assert.equal(f.state.state,'inside');assert.equal(f.state.fresh,true);}});
test('errors after outside fix cannot resurrect old inside position',()=>{const f=fixture();f.tracker.start();f.fix();f.fix(terrain.W);f.error(3);assert.equal(f.state.point,null);});
test('denial discards cached position and clears watch including id zero',()=>{const f=fixture();f.tracker.start();f.fix();f.error(1);assert.equal(f.state.state,'denied');assert.equal(f.state.point,null);assert.equal(f.tracker.enabled,false);assert.deepEqual(f.cleared,[0]);assert.equal(f.timers,0);f.tracker.start();assert.equal(f.calls,2);});
test('stop rejects late success and error callbacks',()=>{const f=fixture();f.tracker.start();const success=f.savedSuccess(),failure=f.savedError();f.tracker.stop();success({coords:coords(),timestamp:f.clock});failure({code:1});assert.equal(f.state.state,'off');assert.equal(f.timers,0);assert.deepEqual(f.cleared,[0]);});
test('watch replacement rejects old callbacks',()=>{const f=fixture();f.tracker.start();const callback=f.savedSuccess();f.advance(60000);callback({coords:coords(),timestamp:f.clock});assert.equal(f.state.state,'waiting');f.fix();assert.equal(f.state.state,'inside');});
test('hidden pauses timers, visible retains last point and resumes one watch',()=>{const f=fixture();f.tracker.start();f.fix();const callback=f.savedSuccess();f.doc.hidden=true;f.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(f.state.state,'paused');assert.equal(f.timers,0);callback({coords:coords(),timestamp:f.clock});assert.equal(f.state.state,'paused');f.doc.hidden=false;f.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(f.calls,2);assert.equal(f.timers,1);assert.ok(f.state.point);assert.equal(f.state.fresh,false);f.fix();assert.equal(f.state.state,'inside');});
test('long background absence does not revive an expired position',()=>{const f=fixture();f.tracker.start();f.fix();f.doc.hidden=true;f.doc.dispatchEvent(new Event('visibilitychange'));f.advance(180000);assert.equal(f.calls,1);f.doc.hidden=false;f.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(f.state.point,null);});
test('pagehide without opt-in has no status or toast side effects',()=>{const f=fixture();f.win.dispatchEvent(new Event('pagehide'));f.tracker.destroy();assert.equal(f.changes.length,0);assert.equal(f.calls,0);});
test('pagehide stops; back/forward does not silently reenable',()=>{const f=fixture();f.tracker.start();f.win.dispatchEvent(new Event('pagehide'));assert.equal(f.tracker.enabled,false);f.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(f.calls,1);assert.equal(f.timers,0);});
test('insecure/unsupported contexts never request permission',()=>{for(const [options,state]of [[{secure:false},'insecure'],[{geolocation:null},'unsupported']]){const f=fixture(options);f.tracker.start();assert.equal(f.calls,0);assert.equal(f.state.state,state);}});
test('destroy removes listeners and prevents later starts',()=>{const f=fixture();f.tracker.start();f.tracker.destroy();f.doc.dispatchEvent(new Event('visibilitychange'));f.tracker.start();assert.equal(f.calls,1);assert.equal(f.state.state,'off');assert.equal(f.timers,0);});
test('sub-metre jitter avoids UI work but refreshes the position timestamp',()=>{const f=fixture();f.tracker.start();f.fix();const count=f.changes.length;f.advance(25000);f.fix(.2);assert.equal(f.changes.length,count);f.advance(10000);assert.equal(f.state.state,'inside');f.fix(1.2);assert.equal(f.changes.length,count+1);});
test('watch setup exceptions stop timers and leave a usable retry button',()=>{const f=fixture({geolocation:{watchPosition(){throw new Error('unavailable');},clearWatch(){}}});f.tracker.start();assert.equal(f.state.state,'unavailable');assert.equal(f.tracker.enabled,false);assert.equal(f.timers,0);});
test('synchronous permission denial also clears the returned watch id',()=>{const ids=[];const f=fixture({geolocation:{watchPosition(s,e){e({code:1});return 0;},clearWatch(id){ids.push(id);}}});f.tracker.start();assert.equal(f.state.state,'denied');assert.equal(f.timers,0);assert.deepEqual(ids,[0]);});
