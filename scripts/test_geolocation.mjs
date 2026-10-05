import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mapPosition,createLocationTracker} from '../site/geolocation.js';
const geo={origin:{lon:117.8115,lat:30.482},kx:95950,ky:110900},terrain={W:5469.2,D:5545};
const coords=(x=0,z=0,accuracy=10)=>({longitude:geo.origin.lon+x/geo.kx,latitude:geo.origin.lat-z/geo.ky,accuracy});
function fixture(options={}){
 let clock=100000,success,failure,interval,cleared=[],calls=0;
 const doc=new EventTarget(),win=new EventTarget();doc.hidden=false;const changes=[];
 const geolocation={watchPosition(s,f,o){success=s;failure=f;calls++;assert.equal(o.maximumAge,0);return calls-1;},clearWatch(id){cleared.push(id);}};
 const tracker=createLocationTracker({geo,terrain,doc,win,geolocation,secure:true,now:()=>clock,schedule:f=>(interval=f,1),unschedule:()=>{interval=null;},onChange:s=>changes.push(s),...options});
 return {tracker,doc,win,changes,cleared,get calls(){return calls;},get state(){return changes.at(-1);},fix(x=0,z=0,accuracy=10,timestamp=clock){success({coords:coords(x,z,accuracy),timestamp});},error(code){failure({code});},advance(ms){clock+=ms;interval?.();},savedSuccess(){return success;}};
}
test('WGS84 origin and east/south axes match map data',()=>{
 assert.deepEqual(mapPosition(coords(),geo,terrain),{x:0,z:0,accuracy:10,inside:true});
 const p=mapPosition(coords(400,-500),geo,terrain);assert.ok(Math.abs(p.x-400)<1e-7);assert.ok(Math.abs(p.z+500)<1e-7);
});
test('all four outside edges remain outside and are not clamped',()=>{
 for(const [x,z]of [[3000,0],[-3000,0],[0,3000],[0,-3000]])assert.equal(mapPosition(coords(x,z),geo,terrain).inside,false);
});
test('invalid fixes do not become markers',()=>{for(const c of [{...coords(),latitude:NaN},{...coords(),accuracy:-1},{...coords(),longitude:190}])assert.equal(mapPosition(c,geo,terrain),null);});
test('user starts one watch; continuous fixes and outside/reentry',()=>{const f=fixture();assert.equal(f.calls,0);f.tracker.start();f.tracker.start();assert.equal(f.calls,1);f.fix();assert.equal(f.state.state,'inside');f.fix(200,300);assert.ok(Math.abs(f.state.point.x-200)<1e-7);f.fix(4000);assert.equal(f.state.state,'outside');assert.equal(f.state.point,null);assert.equal(f.tracker.enabled,true);f.fix();assert.equal(f.state.state,'inside');});
test('poor accuracy and expired fixes hide marker',()=>{const f=fixture();f.tracker.start();f.fix();f.fix(0,0,101);assert.equal(f.state.state,'inaccurate');f.fix(0,0,10,0);assert.equal(f.state.state,'stale');assert.equal(f.state.point,null);});
test('silent watch becomes stale and recovers',()=>{const f=fixture();f.tracker.start();f.fix();f.advance(31000);assert.equal(f.state.state,'stale');assert.equal(f.state.point,null);f.fix();assert.equal(f.state.state,'inside');});
test('denial clears watch including id zero; explicit retry works',()=>{const f=fixture();f.tracker.start();f.error(1);assert.equal(f.state.state,'denied');assert.equal(f.tracker.enabled,false);assert.deepEqual(f.cleared,[0]);f.tracker.start();assert.equal(f.calls,2);});
test('timeout/unavailable hide marker and watch can recover',()=>{for(const code of [2,3]){const f=fixture();f.tracker.start();f.fix();f.error(code);assert.equal(f.state.point,null);assert.equal(f.tracker.enabled,true);f.fix();assert.equal(f.state.state,'inside');}});
test('stop rejects late callbacks',()=>{const f=fixture();f.tracker.start();const callback=f.savedSuccess();f.tracker.stop();callback({coords:coords(),timestamp:100000});assert.equal(f.state.state,'off');assert.deepEqual(f.cleared,[0]);});
test('hidden pauses watch, visible resumes; old callbacks ignored',()=>{const f=fixture();f.tracker.start();f.fix();const callback=f.savedSuccess();f.doc.hidden=true;f.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(f.state.state,'paused');callback({coords:coords(),timestamp:100000});assert.equal(f.state.state,'paused');f.doc.hidden=false;f.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(f.calls,2);f.fix();assert.equal(f.state.state,'inside');});
test('pagehide stops; returning does not silently reenable',()=>{const f=fixture();f.tracker.start();f.win.dispatchEvent(new Event('pagehide'));assert.equal(f.tracker.enabled,false);f.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(f.calls,1);});
test('insecure/unsupported contexts never request permission',()=>{for(const [options,state]of [[{secure:false},'insecure'],[{geolocation:null},'unsupported']]){const f=fixture(options);f.tracker.start();assert.equal(f.calls,0);assert.equal(f.state.state,state);}});
test('destroy removes lifecycle listeners',()=>{const f=fixture();f.tracker.start();f.tracker.destroy();f.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(f.calls,1);assert.equal(f.state.state,'off');});
