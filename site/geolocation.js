// Native browser coordinates are WGS84; do not feed GCJ-02 / BD-09 here.
export function mapPosition(coords,geo,{W,D}){
 const {longitude:lon,latitude:lat,accuracy}=coords;
 if(![lon,lat,accuracy].every(Number.isFinite)||Math.abs(lon)>180||Math.abs(lat)>90||accuracy<0)return null;
 const {origin,kx,ky}=geo;
 if(!origin||![origin.lon,origin.lat,kx,ky,W,D].every(Number.isFinite)||kx<=0||ky<=0||W<=0||D<=0)return null;
 const x=(lon-origin.lon)*kx,z=(origin.lat-lat)*ky;
 // Never clamp an outside fix onto the edge of the map.
 return {x,z,accuracy,inside:Math.abs(x)<=W/2&&Math.abs(z)<=D/2};
}

export function createLocationTracker({geo,terrain,onChange,geolocation=navigator.geolocation,
 secure=window.isSecureContext,doc=document,win=window,now=Date.now,
 schedule=setInterval,unschedule=clearInterval,maxAccuracy=100,maxAge=30000}){
 let enabled=false,watch=null,epoch=0,timer=null,state='',lastFix=0;
 const emit=(next,point=null)=>{const changed=next!==state;state=next;onChange({state,point,enabled,changed});};
 function clear(){epoch++;if(watch!==null){geolocation.clearWatch(watch);watch=null;}if(timer!==null){unschedule(timer);timer=null;}lastFix=0;}
 function stop(){enabled=false;clear();emit('off');}
 function watchPosition(){
  clear();emit('waiting');const token=epoch,started=now();
  timer=schedule(()=>{if(token!==epoch)return;if(now()-(lastFix||started)>maxAge&&state!=='stale'){emit('stale');}},5000);
  try{watch=geolocation.watchPosition(position=>{
   if(token!==epoch||!enabled)return;
   if(!Number.isFinite(position.timestamp)||now()-position.timestamp>maxAge||position.timestamp>now()+5000){emit('stale');return;}
   const point=mapPosition(position.coords,geo,terrain);
   if(!point){emit('unavailable');return;}
   lastFix=position.timestamp;
   if(point.accuracy>maxAccuracy){emit('inaccurate');return;}
   emit(point.inside?'inside':'outside',point.inside?point:null);
  },error=>{
   if(token!==epoch||!enabled)return;
   if(error.code===1){enabled=false;clear();emit('denied');}
   else emit(error.code===3?'timeout':'unavailable');
  },{enableHighAccuracy:true,maximumAge:0,timeout:15000});}
  catch{enabled=false;clear();emit('unavailable');}
 }
 function start(){
  if(enabled)return;
  if(!secure){emit('insecure');return;}
  if(!geolocation){emit('unsupported');return;}
  enabled=true;if(doc.hidden)emit('paused');else watchPosition();
 }
 function visibility(){if(!enabled)return;if(doc.hidden){clear();emit('paused');}else watchPosition();}
 doc.addEventListener('visibilitychange',visibility);win.addEventListener('pagehide',stop);
 return {start,stop,get enabled(){return enabled;},destroy(){stop();doc.removeEventListener('visibilitychange',visibility);win.removeEventListener('pagehide',stop);}};
}
