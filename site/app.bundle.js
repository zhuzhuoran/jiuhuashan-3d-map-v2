var Zr=i=>String(i??"").normalize("NFKC").toLowerCase().replace(/[\s()（）·.,，。\-_/]+/g,""),rm=[["toilet",["\u516C\u5171\u5395\u6240","\u516C\u5395","\u5395\u6240","\u536B\u751F\u95F4","\u6D17\u624B\u95F4","wc"],i=>i.k==="\u516C\u5171\u5395\u6240"],["cable",["\u7D22\u9053","\u7F06\u8F66"],i=>i.category==="transport"&&/索道|缆车/.test(i.n)||i.k==="cable-car"],["bus",["\u666F\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u7AD9","\u5BA2\u8FD0\u7AD9","\u5DF4\u58EB\u7AD9","\u4E58\u8F66\u5904","\u8F66\u7AD9"],i=>i.category==="transport"&&/bus/.test(i.k)],["visitor",["\u6E38\u5BA2\u670D\u52A1\u5206\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3","\u6E38\u5BA2\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u7AD9"],i=>i.k==="\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3"],["ticket",["\u552E\u7968\u5904","\u552E\u7968\u70B9","\u552E\u7968\u4EAD","\u7968\u52A1"],i=>/售票/.test([i.n,...i.aliases||[]].join(" "))],["parking",["\u505C\u8F66\u573A","\u505C\u8F66\u5904","\u505C\u8F66\u4F4D","\u505C\u8F66"],i=>i.category==="service"&&/停车场|car park/.test(i.k)],["temple",["\u5BFA\u5E99","\u5BFA\u9662"],i=>i.category==="temple"],["hotel",["\u4F4F\u5BBF","\u9152\u5E97","\u65C5\u9986","\u65C5\u5E97"],i=>i.category==="hotel"],["guesthouse",["\u6C11\u5BBF","\u5BA2\u6808"],i=>i.category==="hotel"&&/民宿|客栈/.test(i.n+(i.k||""))],["sight",["\u666F\u70B9","\u666F\u89C2"],i=>["sight","nature"].includes(i.category)],["nature",["\u81EA\u7136\u666F\u89C2","\u5C71\u6C34\u666F\u89C2","\u5C71\u6C34"],i=>i.category==="nature"],["village",["\u6751\u843D","\u6751\u5E84","\u5730\u540D","\u793E\u533A"],i=>i.category==="village"],["service",["\u516C\u5171\u8BBE\u65BD","\u516C\u5171\u670D\u52A1"],i=>["service","transport"].includes(i.category)],["transport",["\u4EA4\u901A","\u4EA4\u901A\u8BBE\u65BD"],i=>i.category==="transport"]],Ix=rm.flatMap(([i,t])=>t.map(e=>({term:Zr(e),id:i}))).sort((i,t)=>t.term.length-i.term.length);function Dx(i){let t=[];for(let e of String(i??"").normalize("NFKC").toLowerCase().trim().split(/\s+/)){let n=Zr(e),s="";for(;n;){let r=Ix.find(a=>n.startsWith(a.term));r?(s&&t.push({text:s}),s="",t.push({group:r.id}),n=n.slice(r.term.length)):(s+=n[0],n=n.slice(1))}s&&t.push({text:s})}return t}function om(i){let t=new Set,e=[];for(let a of i){if(!a.n||!Number.isFinite(a.x)||!Number.isFinite(a.z))continue;let o=a.placeId||a.n;if(t.has(o))continue;t.add(o);let c=[a.n,a.displayName].filter(Boolean).map(Zr),u=[a.shortName,...a.aliases||[],a.viewing?.name].filter(Boolean).map(Zr),h=[...c,...u,a.address,a.zone,a.k].filter(Boolean).map(Zr),d=new Set(rm.filter(([,,p])=>p(a)).map(([p])=>p));e.push({place:a,names:c,aliases:u,texts:h,groups:d})}let n=null,s=new Map;function r(a){let o=String(a??"");if(o===n||(n=o,s=new Map,o.length>200))return s;let c=Zr(a),u=Dx(a);for(let h of e){let d=-1;if(!String(a??"").trim())d=0;else if(!c)d=-1;else if(h.names.includes(c))d=1e3;else if(h.aliases.includes(c))d=900;else if(u.length&&u.every(p=>p.group?h.groups.has(p.group):h.texts.some(m=>m.includes(p.text)))){let p=u.filter(m=>m.text);d=h.names.some(m=>m.startsWith(c))?800:h.names.some(m=>m.includes(c))?700:h.aliases.some(m=>m.includes(c))?600:p.some(m=>h.names.some(y=>y.includes(m.text)))?500:p.some(m=>h.aliases.some(y=>y.includes(m.text)))?400:200}s.set(h.place,d)}return s}return{score(a,o){return r(o).get(a)??-1},search(a,{accept:o=()=>!0}={}){let c=r(a);return e.filter(u=>c.get(u.place)>=0&&o(u.place)).sort((u,h)=>c.get(h.place)-c.get(u.place)||(h.place.featured?1:0)-(u.place.featured?1:0)||(u.place.p??99)-(h.place.p??99)||u.place.n.localeCompare(h.place.n,"zh-CN")).map(u=>u.place)}}}function am(i,t,{delay:e=90}={}){let n=!1,s,r=()=>{clearTimeout(s),s=void 0},a=()=>{r(),n||t(i.value.trim())},o=h=>{r(),!(n||h?.isComposing)&&(s=setTimeout(a,e))},c=()=>{n=!0,r()},u=()=>{n=!1,o()};return i.addEventListener("input",o),i.addEventListener("compositionstart",c),i.addEventListener("compositionend",u),{flush:a,destroy(){r(),i.removeEventListener("input",o),i.removeEventListener("compositionstart",c),i.removeEventListener("compositionend",u)}}}function lm(i){let t=1/0,e=-1/0;for(let n=0;n<i.length;n++)i[n]<t&&(t=i[n]),i[n]>e&&(e=i[n]);return{min:t,max:e}}var cm={"\u516C\u5395\uFF08\u4E09\u89D2\u6D32\u8F66\u7AD9\u505C\u8F66\u573A\u65C1\uFF09":609946470,"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":609892484,"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":609980796,"\u516C\u5171\u5395\u6240(AH-CIZ-0666)":609909660},Ux={"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":"facility:toilet-dongya","\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":"facility:toilet-huxingshan",\u864E\u5F62\u5C71\u8F66\u7AD9:"transport:huxingshan-station"},gl=i=>Ux[i]||`place:${i}`,um="\u4E1A\u4E3B\u6307\u8BA4 \xB7 \u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E";function hm(i){i.places.some(e=>e.n==="\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09")||i.places.push({n:"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09",shortName:"\u516C\u5395",category:"service",k:"\u516C\u5171\u5395\u6240",p:3,zone:"\u4E5D\u534E\u8857\uFF08\u9547\u533A\uFF09",x:-1424,z:-17,lon:117.8115+-1424/95950,lat:30.482- -17/110900,address:"\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1",quality:"owner_reported",src:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09",sources:[{name:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09\uFF0C\u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E",url:""}],sourceFamilies:["owner"],coordinateMethod:"\u6A21\u578B\u5E73\u9762\u5750\u6807\u6309\u9879\u76EE\u6295\u5F71\u6362\u7B97\u4E3A\u8FD1\u4F3C WGS84",modelQuality:"schematic",note:"\u8BBE\u65BD\u7531\u4E1A\u4E3B\u6307\u8BA4\uFF1B\u4F4D\u7F6E\u53CA\u5F53\u524D\u5F00\u653E\u72B6\u6001\u672A\u72EC\u7ACB\u6838\u5B9E\u3002",searchable:!0});let t=i.places.find(e=>e.n==="\u864E\u5F62\u5C71\u8F66\u7AD9");t&&(t.aliases=[...new Set([...t.aliases||[],"\u864E\u5F62\u5C71\u8F66\u7AD9\u552E\u7968\u5904","\u864E\u5F62\u5C71\u552E\u7968\u5904"])]);for(let e of i.places)e.placeId=gl(e.n);return i.places}function fm(i,t,e){for(let n=i;n;n=n.parent){if(n.userData?.placeId)return t.get(n.userData.placeId);if(n.userData?.landmark&&e.has(n.userData.landmark))return e.get(n.userData.landmark)}}function dm(i,t){if(i?.style==="temple")for(let e of[i.name,i.precinct,i.templeGuess]){let n=t.get(e);if(n?.category==="temple")return n}}function pm(i,t,e,n){for(let s=i;s;s=s.parent){if(s.userData?.buildingId)return n.get(s.userData.buildingId);let r=s.userData?.triangleIds?.[t];if(r!==void 0)return e[r]}}var zo={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ko={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nx=0,mm=1,Ox=2;var K0=1,bd=2,Lr=3,oo=0,ts=1,pn=2;var io=0,Ca=1,gm=2,xm=3,ym=4,Fx=5,Ao=100,Bx=101,zx=102,vm=103,_m=104,kx=200,Hx=201,Vx=202,Gx=203,If=204,Df=205,Wx=206,Xx=207,qx=208,Yx=209,$x=210,Zx=211,Jx=212,jx=213,Kx=214,Qx=0,ty=1,ey=2,Qc=3,ny=4,iy=5,sy=6,ry=7,Sd=0,oy=1,ay=2,so=0,ly=1,cy=2,uy=3,Ed=4,hy=5,fy=6;var Q0=300,Ia=301,Da=302,Uf=303,Nf=304,Wu=306,ao=1e3,Ks=1001,Of=1002,Ai=1003,Mm=1004;var jh=1005;var ys=1006,dy=1007;var Cl=1008;var ro=1009,py=1010,my=1011,wd=1012,tg=1013,eo=1014,no=1015,Pl=1016,eg=1017,ng=1018,Co=1020,gy=1021,Qs=1023,xy=1024,yy=1025,Po=1026,Ua=1027,vy=1028,ig=1029,_y=1030,sg=1031,rg=1033,Kh=33776,Qh=33777,tf=33778,ef=33779,bm=35840,Sm=35841,Em=35842,wm=35843,og=36196,Tm=37492,Am=37496,Rm=37808,Cm=37809,Pm=37810,Lm=37811,Im=37812,Dm=37813,Um=37814,Nm=37815,Om=37816,Fm=37817,Bm=37818,zm=37819,km=37820,Hm=37821,nf=36492,Vm=36494,Gm=36495,My=36283,Wm=36284,Xm=36285,qm=36286;var tu=2300,eu=2301,sf=2302,Ym=2400,$m=2401,Zm=2402;var ag=3e3,Lo=3001,by=3200,Sy=3201,Xu=0,Ey=1,Vs="",On="srgb",Dr="srgb-linear",Td="display-p3",qu="display-p3-linear",nu="linear",ri="srgb",iu="rec709",su="p3";var la=7680;var Jm=519,wy=512,Ty=513,Ay=514,lg=515,Ry=516,Cy=517,Py=518,Ly=519,Ff=35044;var jm="300 es",Bf=1035,Ir=2e3,ru=2001,xr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Km=1234567,Sl=Math.PI/180,Ll=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ki[i&255]+Ki[i>>8&255]+Ki[i>>16&255]+Ki[i>>24&255]+"-"+Ki[t&255]+Ki[t>>8&255]+"-"+Ki[t>>16&15|64]+Ki[t>>24&255]+"-"+Ki[e&63|128]+Ki[e>>8&255]+"-"+Ki[e>>16&255]+Ki[e>>24&255]+Ki[n&255]+Ki[n>>8&255]+Ki[n>>16&255]+Ki[n>>24&255]).toLowerCase()}function Ri(i,t,e){return Math.max(t,Math.min(e,i))}function Ad(i,t){return(i%t+t)%t}function Iy(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dy(i,t,e){return i!==t?(e-i)/(t-i):0}function El(i,t,e){return(1-e)*i+e*t}function Uy(i,t,e,n){return El(i,t,1-Math.exp(-e*n))}function Ny(i,t=1){return t-Math.abs(Ad(i,t*2)-t)}function Oy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function By(i,t){return i+Math.floor(Math.random()*(t-i+1))}function zy(i,t){return i+Math.random()*(t-i)}function ky(i){return i*(.5-Math.random())}function Hy(i){i!==void 0&&(Km=i);let t=Km+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vy(i){return i*Sl}function Gy(i){return i*Ll}function zf(i){return(i&i-1)===0&&i!==0}function Wy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xy(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),u=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*p,o*u);break;case"YZY":i.set(c*p,o*h,c*d,o*u);break;case"ZXZ":i.set(c*d,c*p,o*h,o*u);break;case"XZX":i.set(o*h,c*y,c*m,o*u);break;case"YXY":i.set(c*m,o*h,c*y,o*u);break;case"ZYZ":i.set(c*y,c*m,o*h,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yu={DEG2RAD:Sl,RAD2DEG:Ll,generateUUID:gr,clamp:Ri,euclideanModulo:Ad,mapLinear:Iy,inverseLerp:Dy,lerp:El,damp:Uy,pingpong:Ny,smoothstep:Oy,smootherstep:Fy,randInt:By,randFloat:zy,randFloatSpread:ky,seededRandom:Hy,degToRad:Vy,radToDeg:Gy,isPowerOfTwo:zf,ceilPowerOfTwo:Wy,floorPowerOfTwo:ou,setQuaternionFromProperEuler:Xy,normalize:Hn,denormalize:mr},ge=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class i{constructor(t,e,n,s,r,a,o,c,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,u)}set(t,e,n,s,r,a,o,c,u){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],h=n[4],d=n[7],p=n[2],m=n[5],y=n[8],_=s[0],f=s[3],x=s[6],C=s[1],M=s[4],b=s[7],R=s[2],T=s[5],L=s[8];return r[0]=a*_+o*C+c*R,r[3]=a*f+o*M+c*T,r[6]=a*x+o*b+c*L,r[1]=u*_+h*C+d*R,r[4]=u*f+h*M+d*T,r[7]=u*x+h*b+d*L,r[2]=p*_+m*C+y*R,r[5]=p*f+m*M+y*T,r[8]=p*x+m*b+y*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],h=t[8];return e*a*h-e*o*u-n*r*h+n*o*c+s*r*u-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],h=t[8],d=h*a-o*u,p=o*c-h*r,m=u*r-a*c,y=e*d+n*p+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=d*_,t[1]=(s*u-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=p*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*c-u*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*o)+a+t,-s*u,s*c,-s*(-u*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(rf.makeScale(t,e)),this}rotate(t){return this.premultiply(rf.makeRotation(-t)),this}translate(t,e){return this.premultiply(rf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rf=new Sn;function cg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function au(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qy(){let i=au("canvas");return i.style.display="block",i}var Qm={};function wl(i){i in Qm||(Qm[i]=!0,console.warn(i))}var t0=new Sn().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),e0=new Sn().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ec={[Dr]:{transfer:nu,primaries:iu,toReference:i=>i,fromReference:i=>i},[On]:{transfer:ri,primaries:iu,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[qu]:{transfer:nu,primaries:su,toReference:i=>i.applyMatrix3(e0),fromReference:i=>i.applyMatrix3(t0)},[Td]:{transfer:ri,primaries:su,toReference:i=>i.convertSRGBToLinear().applyMatrix3(e0),fromReference:i=>i.applyMatrix3(t0).convertLinearToSRGB()}},Yy=new Set([Dr,qu]),Vn={enabled:!0,_workingColorSpace:Dr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Yy.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Ec[t].toReference,s=Ec[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ec[i].primaries},getTransfer:function(i){return i===Vs?nu:Ec[i].transfer}};function Pa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function of(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ca,lu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ca===void 0&&(ca=au("canvas")),ca.width=t.width,ca.height=t.height;let n=ca.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ca}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=au("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pa(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pa(e[n]/255)*255):e[n]=Pa(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$y=0,cu=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=gr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(af(s[a].image)):r.push(af(s[a]))}else r=af(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function af(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zy=0,Cs=class i extends xr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ks,s=Ks,r=ys,a=Cl,o=Qs,c=ro,u=i.DEFAULT_ANISOTROPY,h=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=gr(),this.name="",this.source=new cu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(wl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Lo?On:Vs),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Q0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ao:t.x=t.x-Math.floor(t.x);break;case Ks:t.x=t.x<0?0:1;break;case Of:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ao:t.y=t.y-Math.floor(t.y);break;case Ks:t.y=t.y<0?0:1;break;case Of:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return wl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===On?Lo:ag}set encoding(t){wl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Lo?On:Vs}};Cs.DEFAULT_IMAGE=null;Cs.DEFAULT_MAPPING=Q0;Cs.DEFAULT_ANISOTROPY=1;var Fn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,u=c[0],h=c[4],d=c[8],p=c[1],m=c[5],y=c[9],_=c[2],f=c[6],x=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(y-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(y+f)<.1&&Math.abs(u+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(u+1)/2,b=(m+1)/2,R=(x+1)/2,T=(h+p)/4,L=(d+_)/4,Y=(y+f)/4;return M>b&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=L/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=Y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=L/r,s=Y/r),this.set(n,s,r,e),this}let C=Math.sqrt((f-y)*(f-y)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(C)<.001&&(C=1),this.x=(f-y)/C,this.y=(d-_)/C,this.z=(p-h)/C,this.w=Math.acos((u+m+x-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kf=class extends xr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fn(0,0,t,e),this.scissorTest=!1,this.viewport=new Fn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(wl("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Lo?On:Vs),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ys,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Cs(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new cu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ur=class extends kf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},uu=class extends Cs{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hf=class extends Cs{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],u=n[s+1],h=n[s+2],d=n[s+3],p=r[a+0],m=r[a+1],y=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=u,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=y,t[e+3]=_;return}if(d!==_||c!==p||u!==m||h!==y){let f=1-o,x=c*p+u*m+h*y+d*_,C=x>=0?1:-1,M=1-x*x;if(M>Number.EPSILON){let R=Math.sqrt(M),T=Math.atan2(R,x*C);f=Math.sin(f*T)/R,o=Math.sin(o*T)/R}let b=o*C;if(c=c*f+p*b,u=u*f+m*b,h=h*f+y*b,d=d*f+_*b,f===1-o){let R=1/Math.sqrt(c*c+u*u+h*h+d*d);c*=R,u*=R,h*=R,d*=R}}t[e]=c,t[e+1]=u,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a],p=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+h*d+c*m-u*p,t[e+1]=c*y+h*p+u*d-o*m,t[e+2]=u*y+h*m+o*p-c*d,t[e+3]=h*y-o*d-c*p-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,u=o(n/2),h=o(s/2),d=o(r/2),p=c(n/2),m=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=p*h*d+u*m*y,this._y=u*m*d-p*h*y,this._z=u*h*y+p*m*d,this._w=u*h*d-p*m*y;break;case"YXZ":this._x=p*h*d+u*m*y,this._y=u*m*d-p*h*y,this._z=u*h*y-p*m*d,this._w=u*h*d+p*m*y;break;case"ZXY":this._x=p*h*d-u*m*y,this._y=u*m*d+p*h*y,this._z=u*h*y+p*m*d,this._w=u*h*d-p*m*y;break;case"ZYX":this._x=p*h*d-u*m*y,this._y=u*m*d+p*h*y,this._z=u*h*y-p*m*d,this._w=u*h*d+p*m*y;break;case"YZX":this._x=p*h*d+u*m*y,this._y=u*m*d+p*h*y,this._z=u*h*y-p*m*d,this._w=u*h*d-p*m*y;break;case"XZY":this._x=p*h*d-u*m*y,this._y=u*m*d-p*h*y,this._z=u*h*y+p*m*d,this._w=u*h*d+p*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],u=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ri(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,u=e._z,h=e._w;return this._x=n*h+a*o+s*u-r*c,this._y=s*h+a*c+r*o-n*u,this._z=r*h+a*u+n*c-s*o,this._w=a*h-n*o-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let u=Math.sqrt(c),h=Math.atan2(u,o),d=Math.sin((1-e)*h)/u,p=Math.sin(e*h)/u;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(n0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(n0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,u=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*u+a*d-o*h,this.y=n+c*h+o*u-r*d,this.z=s+c*d+r*h-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lf.copy(this).projectOnVector(t),this.sub(lf)}reflect(t){return this.sub(lf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lf=new V,n0=new vs,es=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($s.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($s.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$s.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,$s):$s.fromBufferAttribute(r,a),$s.applyMatrix4(t.matrixWorld),this.expandByPoint($s);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wc.copy(n.boundingBox)),wc.applyMatrix4(t.matrixWorld),this.union(wc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,$s),$s.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xl),Tc.subVectors(this.max,xl),ua.subVectors(t.a,xl),ha.subVectors(t.b,xl),fa.subVectors(t.c,xl),Jr.subVectors(ha,ua),jr.subVectors(fa,ha),bo.subVectors(ua,fa);let e=[0,-Jr.z,Jr.y,0,-jr.z,jr.y,0,-bo.z,bo.y,Jr.z,0,-Jr.x,jr.z,0,-jr.x,bo.z,0,-bo.x,-Jr.y,Jr.x,0,-jr.y,jr.x,0,-bo.y,bo.x,0];return!cf(e,ua,ha,fa,Tc)||(e=[1,0,0,0,1,0,0,0,1],!cf(e,ua,ha,fa,Tc))?!1:(Ac.crossVectors(Jr,jr),e=[Ac.x,Ac.y,Ac.z],cf(e,ua,ha,fa,Tc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$s).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($s).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Tr=[new V,new V,new V,new V,new V,new V,new V,new V],$s=new V,wc=new es,ua=new V,ha=new V,fa=new V,Jr=new V,jr=new V,bo=new V,xl=new V,Tc=new V,Ac=new V,So=new V;function cf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){So.fromArray(i,r);let o=s.x*Math.abs(So.x)+s.y*Math.abs(So.y)+s.z*Math.abs(So.z),c=t.dot(So),u=e.dot(So),h=n.dot(So);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>o)return!1}return!0}var Jy=new es,yl=new V,uf=new V,_s=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jy.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yl.subVectors(t,this.center);let e=yl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yl.copy(t.center).add(uf)),this.expandByPoint(yl.copy(t.center).sub(uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ar=new V,hf=new V,Rc=new V,Kr=new V,ff=new V,Cc=new V,df=new V,Io=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ar.copy(this.origin).addScaledVector(this.direction,e),Ar.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hf.copy(t).add(e).multiplyScalar(.5),Rc.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(hf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Rc),o=Kr.dot(this.direction),c=-Kr.dot(Rc),u=Kr.lengthSq(),h=Math.abs(1-a*a),d,p,m,y;if(h>0)if(d=a*c-o,p=a*o-c,y=r*h,d>=0)if(p>=-y)if(p<=y){let _=1/h;d*=_,p*=_,m=d*(d+a*p+2*o)+p*(a*d+p+2*c)+u}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+u;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+u;else p<=-y?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+u):p<=y?(d=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+u):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+u);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hf).addScaledVector(Rc,p),m}intersectSphere(t,e){Ar.subVectors(t.center,this.origin);let n=Ar.dot(this.direction),s=Ar.dot(Ar)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,s=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,s=(t.min.x-p.x)*u),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ar)!==null}intersectTriangle(t,e,n,s,r){ff.subVectors(e,t),Cc.subVectors(n,t),df.crossVectors(ff,Cc);let a=this.direction.dot(df),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kr.subVectors(this.origin,t);let c=o*this.direction.dot(Cc.crossVectors(Kr,Cc));if(c<0)return null;let u=o*this.direction.dot(ff.cross(Kr));if(u<0||c+u>a)return null;let h=-o*Kr.dot(df);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class i{constructor(t,e,n,s,r,a,o,c,u,h,d,p,m,y,_,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,u,h,d,p,m,y,_,f)}set(t,e,n,s,r,a,o,c,u,h,d,p,m,y,_,f){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=u,x[6]=h,x[10]=d,x[14]=p,x[3]=m,x[7]=y,x[11]=_,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/da.setFromMatrixColumn(t,0).length(),r=1/da.setFromMatrixColumn(t,1).length(),a=1/da.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,m=a*d,y=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=u,e[1]=m+y*u,e[5]=p-_*u,e[9]=-o*c,e[2]=_-p*u,e[6]=y+m*u,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,m=c*d,y=u*h,_=u*d;e[0]=p+_*o,e[4]=y*o-m,e[8]=a*u,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-y,e[6]=_+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,m=c*d,y=u*h,_=u*d;e[0]=p-_*o,e[4]=-a*d,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*u,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,m=a*d,y=o*h,_=o*d;e[0]=c*h,e[4]=y*u-m,e[8]=p*u+_,e[1]=c*d,e[5]=_*u+p,e[9]=m*u-y,e[2]=-u,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,m=a*u,y=o*c,_=o*u;e[0]=c*h,e[4]=_-p*d,e[8]=y*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-u*h,e[6]=m*d+y,e[10]=p-_*d}else if(t.order==="XZY"){let p=a*c,m=a*u,y=o*c,_=o*u;e[0]=c*h,e[4]=-d,e[8]=u*h,e[1]=p*d+_,e[5]=a*h,e[9]=m*d-y,e[2]=y*d-m,e[6]=o*h,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jy,t,Ky)}lookAt(t,e,n){let s=this.elements;return As.subVectors(t,e),As.lengthSq()===0&&(As.z=1),As.normalize(),Qr.crossVectors(n,As),Qr.lengthSq()===0&&(Math.abs(n.z)===1?As.x+=1e-4:As.z+=1e-4,As.normalize(),Qr.crossVectors(n,As)),Qr.normalize(),Pc.crossVectors(As,Qr),s[0]=Qr.x,s[4]=Pc.x,s[8]=As.x,s[1]=Qr.y,s[5]=Pc.y,s[9]=As.y,s[2]=Qr.z,s[6]=Pc.z,s[10]=As.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],h=n[1],d=n[5],p=n[9],m=n[13],y=n[2],_=n[6],f=n[10],x=n[14],C=n[3],M=n[7],b=n[11],R=n[15],T=s[0],L=s[4],Y=s[8],P=s[12],w=s[1],ot=s[5],pt=s[9],Ut=s[13],$=s[2],ct=s[6],Q=s[10],ut=s[14],xt=s[3],It=s[7],Tt=s[11],Jt=s[15];return r[0]=a*T+o*w+c*$+u*xt,r[4]=a*L+o*ot+c*ct+u*It,r[8]=a*Y+o*pt+c*Q+u*Tt,r[12]=a*P+o*Ut+c*ut+u*Jt,r[1]=h*T+d*w+p*$+m*xt,r[5]=h*L+d*ot+p*ct+m*It,r[9]=h*Y+d*pt+p*Q+m*Tt,r[13]=h*P+d*Ut+p*ut+m*Jt,r[2]=y*T+_*w+f*$+x*xt,r[6]=y*L+_*ot+f*ct+x*It,r[10]=y*Y+_*pt+f*Q+x*Tt,r[14]=y*P+_*Ut+f*ut+x*Jt,r[3]=C*T+M*w+b*$+R*xt,r[7]=C*L+M*ot+b*ct+R*It,r[11]=C*Y+M*pt+b*Q+R*Tt,r[15]=C*P+M*Ut+b*ut+R*Jt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],u=t[13],h=t[2],d=t[6],p=t[10],m=t[14],y=t[3],_=t[7],f=t[11],x=t[15];return y*(+r*c*d-s*u*d-r*o*p+n*u*p+s*o*m-n*c*m)+_*(+e*c*m-e*u*p+r*a*p-s*a*m+s*u*h-r*c*h)+f*(+e*u*d-e*o*m-r*a*d+n*a*m+r*o*h-n*u*h)+x*(-s*o*h-e*c*d+e*o*p+s*a*d-n*a*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],h=t[8],d=t[9],p=t[10],m=t[11],y=t[12],_=t[13],f=t[14],x=t[15],C=d*f*u-_*p*u+_*c*m-o*f*m-d*c*x+o*p*x,M=y*p*u-h*f*u-y*c*m+a*f*m+h*c*x-a*p*x,b=h*_*u-y*d*u+y*o*m-a*_*m-h*o*x+a*d*x,R=y*d*c-h*_*c-y*o*p+a*_*p+h*o*f-a*d*f,T=e*C+n*M+s*b+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/T;return t[0]=C*L,t[1]=(_*p*r-d*f*r-_*s*m+n*f*m+d*s*x-n*p*x)*L,t[2]=(o*f*r-_*c*r+_*s*u-n*f*u-o*s*x+n*c*x)*L,t[3]=(d*c*r-o*p*r-d*s*u+n*p*u+o*s*m-n*c*m)*L,t[4]=M*L,t[5]=(h*f*r-y*p*r+y*s*m-e*f*m-h*s*x+e*p*x)*L,t[6]=(y*c*r-a*f*r-y*s*u+e*f*u+a*s*x-e*c*x)*L,t[7]=(a*p*r-h*c*r+h*s*u-e*p*u-a*s*m+e*c*m)*L,t[8]=b*L,t[9]=(y*d*r-h*_*r-y*n*m+e*_*m+h*n*x-e*d*x)*L,t[10]=(a*_*r-y*o*r+y*n*u-e*_*u-a*n*x+e*o*x)*L,t[11]=(h*o*r-a*d*r-h*n*u+e*d*u+a*n*m-e*o*m)*L,t[12]=R*L,t[13]=(h*_*s-y*d*s+y*n*p-e*_*p-h*n*f+e*d*f)*L,t[14]=(y*o*s-a*_*s-y*n*c+e*_*c+a*n*f-e*o*f)*L,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*p+e*o*p)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*c,u*c+s*o,0,u*o+s*c,h*o+n,h*c-s*a,0,u*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,u=r+r,h=a+a,d=o+o,p=r*u,m=r*h,y=r*d,_=a*h,f=a*d,x=o*d,C=c*u,M=c*h,b=c*d,R=n.x,T=n.y,L=n.z;return s[0]=(1-(_+x))*R,s[1]=(m+b)*R,s[2]=(y-M)*R,s[3]=0,s[4]=(m-b)*T,s[5]=(1-(p+x))*T,s[6]=(f+C)*T,s[7]=0,s[8]=(y+M)*L,s[9]=(f-C)*L,s[10]=(1-(p+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=da.set(s[0],s[1],s[2]).length(),a=da.set(s[4],s[5],s[6]).length(),o=da.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zs.copy(this);let u=1/r,h=1/a,d=1/o;return Zs.elements[0]*=u,Zs.elements[1]*=u,Zs.elements[2]*=u,Zs.elements[4]*=h,Zs.elements[5]*=h,Zs.elements[6]*=h,Zs.elements[8]*=d,Zs.elements[9]*=d,Zs.elements[10]*=d,e.setFromRotationMatrix(Zs),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ir){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,y;if(o===Ir)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ru)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ir){let c=this.elements,u=1/(e-t),h=1/(n-s),d=1/(a-r),p=(e+t)*u,m=(n+s)*h,y,_;if(o===Ir)y=(a+r)*d,_=-2*d;else if(o===ru)y=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},da=new V,Zs=new Dn,jy=new V(0,0,0),Ky=new V(1,1,1),Qr=new V,Pc=new V,As=new V,i0=new Dn,s0=new vs,hu=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ri(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ri(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ri(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ri(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ri(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ri(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return i0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(i0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return s0.setFromEuler(this),this.setFromQuaternion(s0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hu.DEFAULT_ORDER="XYZ";var Il=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qy=0,r0=new V,pa=new vs,Rr=new Dn,Lc=new V,vl=new V,tv=new V,ev=new vs,o0=new V(1,0,0),a0=new V(0,1,0),l0=new V(0,0,1),nv={type:"added"},iv={type:"removed"},yi=class i extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new hu,n=new vs,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dn},normalMatrix:{value:new Sn}}),this.matrix=new Dn,this.matrixWorld=new Dn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.multiply(pa),this}rotateOnWorldAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.premultiply(pa),this}rotateX(t){return this.rotateOnAxis(o0,t)}rotateY(t){return this.rotateOnAxis(a0,t)}rotateZ(t){return this.rotateOnAxis(l0,t)}translateOnAxis(t,e){return r0.copy(t).applyQuaternion(this.quaternion),this.position.add(r0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(o0,t)}translateY(t){return this.translateOnAxis(a0,t)}translateZ(t){return this.translateOnAxis(l0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lc.copy(t):Lc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(vl,Lc,this.up):Rr.lookAt(Lc,vl,this.up),this.quaternion.setFromRotationMatrix(Rr),s&&(Rr.extractRotation(s.matrixWorld),pa.setFromRotationMatrix(Rr),this.quaternion.premultiply(pa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(nv)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(iv)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,t,tv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,ev,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let d=c[u];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),u=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let c=[];for(let u in o){let h=o[u];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yi.DEFAULT_UP=new V(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Js=new V,Cr=new V,pf=new V,Pr=new V,ma=new V,ga=new V,c0=new V,mf=new V,gf=new V,xf=new V,Ic=!1,wa=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Js.subVectors(t,e),s.cross(Js);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Js.subVectors(s,e),Cr.subVectors(n,e),pf.subVectors(t,e);let a=Js.dot(Js),o=Js.dot(Cr),c=Js.dot(pf),u=Cr.dot(Cr),h=Cr.dot(pf),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(u*c-o*h)*p,y=(a*h-o*c)*p;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getUV(t,e,n,s,r,a,o,c){return Ic===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ic=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Pr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pr.x),c.addScaledVector(a,Pr.y),c.addScaledVector(o,Pr.z),c)}static isFrontFacing(t,e,n,s){return Js.subVectors(n,e),Cr.subVectors(t,e),Js.cross(Cr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Js.subVectors(this.c,this.b),Cr.subVectors(this.a,this.b),Js.cross(Cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Ic===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ic=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ma.subVectors(s,n),ga.subVectors(r,n),mf.subVectors(t,n);let c=ma.dot(mf),u=ga.dot(mf);if(c<=0&&u<=0)return e.copy(n);gf.subVectors(t,s);let h=ma.dot(gf),d=ga.dot(gf);if(h>=0&&d<=h)return e.copy(s);let p=c*d-h*u;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ma,a);xf.subVectors(t,r);let m=ma.dot(xf),y=ga.dot(xf);if(y>=0&&m<=y)return e.copy(r);let _=m*u-c*y;if(_<=0&&u>=0&&y<=0)return o=u/(u-y),e.copy(n).addScaledVector(ga,o);let f=h*y-m*d;if(f<=0&&d-h>=0&&m-y>=0)return c0.subVectors(r,s),o=(d-h)/(d-h+(m-y)),e.copy(s).addScaledVector(c0,o);let x=1/(f+_+p);return a=_*x,o=p*x,e.copy(n).addScaledVector(ma,a).addScaledVector(ga,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},to={h:0,s:0,l:0},Dc={h:0,s:0,l:0};function yf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var on=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Vn.workingColorSpace){if(t=Ad(t,1),e=Ri(e,0,1),n=Ri(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yf(a,r,t+1/3),this.g=yf(a,r,t),this.b=yf(a,r,t-1/3)}return Vn.toWorkingColorSpace(this,s),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=ug[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}copyLinearToSRGB(t){return this.r=of(t.r),this.g=of(t.g),this.b=of(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return Vn.fromWorkingColorSpace(Qi.copy(this),t),Math.round(Ri(Qi.r*255,0,255))*65536+Math.round(Ri(Qi.g*255,0,255))*256+Math.round(Ri(Qi.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vn.workingColorSpace){Vn.fromWorkingColorSpace(Qi.copy(this),e);let n=Qi.r,s=Qi.g,r=Qi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,u,h=(o+a)/2;if(o===a)c=0,u=0;else{let d=a-o;switch(u=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=u,t.l=h,t}getRGB(t,e=Vn.workingColorSpace){return Vn.fromWorkingColorSpace(Qi.copy(this),e),t.r=Qi.r,t.g=Qi.g,t.b=Qi.b,t}getStyle(t=On){Vn.fromWorkingColorSpace(Qi.copy(this),t);let e=Qi.r,n=Qi.g,s=Qi.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(to),this.setHSL(to.h+t,to.s+e,to.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(to),t.getHSL(Dc);let n=El(to.h,Dc.h,e),s=El(to.s,Dc.s,e),r=El(to.l,Dc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qi=new on;on.NAMES=ug;var sv=0,yr=class extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=Ca,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=If,this.blendDst=Df,this.blendEquation=Ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new on(0,0,0),this.blendAlpha=0,this.depthFunc=Qc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ca&&(n.blending=this.blending),this.side!==oo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==If&&(n.blendSrc=this.blendSrc),this.blendDst!==Df&&(n.blendDst=this.blendDst),this.blendEquation!==Ao&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qc&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==la&&(n.stencilFail=this.stencilFail),this.stencilZFail!==la&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==la&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fs=class extends yr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new on(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ti=new V,Uc=new ge,Yn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ff,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=no,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Uc.fromBufferAttribute(this,e),Uc.applyMatrix3(t),this.setXY(e,Uc.x,Uc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix3(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix4(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyNormalMatrix(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.transformDirection(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ff&&(t.usage=this.usage),t}};var fu=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var du=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var rv=0,Hs=new Dn,vf=new yi,xa=new V,Rs=new es,_l=new es,Bi=new V,wn=class i extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cg(t)?du:fu)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hs.makeRotationFromQuaternion(t),this.applyMatrix4(Hs),this}rotateX(t){return Hs.makeRotationX(t),this.applyMatrix4(Hs),this}rotateY(t){return Hs.makeRotationY(t),this.applyMatrix4(Hs),this}rotateZ(t){return Hs.makeRotationZ(t),this.applyMatrix4(Hs),this}translate(t,e,n){return Hs.makeTranslation(t,e,n),this.applyMatrix4(Hs),this}scale(t,e,n){return Hs.makeScale(t,e,n),this.applyMatrix4(Hs),this}lookAt(t){return vf.lookAt(t),vf.updateMatrix(),this.applyMatrix4(vf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ke(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rs.setFromBufferAttribute(r),this.morphTargetsRelative?(Bi.addVectors(this.boundingBox.min,Rs.min),this.boundingBox.expandByPoint(Bi),Bi.addVectors(this.boundingBox.max,Rs.max),this.boundingBox.expandByPoint(Bi)):(this.boundingBox.expandByPoint(Rs.min),this.boundingBox.expandByPoint(Rs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Rs.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_l.setFromBufferAttribute(o),this.morphTargetsRelative?(Bi.addVectors(Rs.min,_l.min),Rs.expandByPoint(Bi),Bi.addVectors(Rs.max,_l.max),Rs.expandByPoint(Bi)):(Rs.expandByPoint(_l.min),Rs.expandByPoint(_l.max))}Rs.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)Bi.fromBufferAttribute(o,u),c&&(xa.fromBufferAttribute(t,u),Bi.add(xa)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,u=[],h=[];for(let w=0;w<o;w++)u[w]=new V,h[w]=new V;let d=new V,p=new V,m=new V,y=new ge,_=new ge,f=new ge,x=new V,C=new V;function M(w,ot,pt){d.fromArray(s,w*3),p.fromArray(s,ot*3),m.fromArray(s,pt*3),y.fromArray(a,w*2),_.fromArray(a,ot*2),f.fromArray(a,pt*2),p.sub(d),m.sub(d),_.sub(y),f.sub(y);let Ut=1/(_.x*f.y-f.x*_.y);isFinite(Ut)&&(x.copy(p).multiplyScalar(f.y).addScaledVector(m,-_.y).multiplyScalar(Ut),C.copy(m).multiplyScalar(_.x).addScaledVector(p,-f.x).multiplyScalar(Ut),u[w].add(x),u[ot].add(x),u[pt].add(x),h[w].add(C),h[ot].add(C),h[pt].add(C))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let w=0,ot=b.length;w<ot;++w){let pt=b[w],Ut=pt.start,$=pt.count;for(let ct=Ut,Q=Ut+$;ct<Q;ct+=3)M(n[ct+0],n[ct+1],n[ct+2])}let R=new V,T=new V,L=new V,Y=new V;function P(w){L.fromArray(r,w*3),Y.copy(L);let ot=u[w];R.copy(ot),R.sub(L.multiplyScalar(L.dot(ot))).normalize(),T.crossVectors(Y,ot);let Ut=T.dot(h[w])<0?-1:1;c[w*4]=R.x,c[w*4+1]=R.y,c[w*4+2]=R.z,c[w*4+3]=Ut}for(let w=0,ot=b.length;w<ot;++w){let pt=b[w],Ut=pt.start,$=pt.count;for(let ct=Ut,Q=Ut+$;ct<Q;ct+=3)P(n[ct+0]),P(n[ct+1]),P(n[ct+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,u=new V,h=new V,d=new V;if(t)for(let p=0,m=t.count;p<m;p+=3){let y=t.getX(p+0),_=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,f),o.add(h),c.add(h),u.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,u.x,u.y,u.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(o,c){let u=o.array,h=o.itemSize,d=o.normalized,p=new u.constructor(c.length*h),m=0,y=0;for(let _=0,f=c.length;_<f;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let x=0;x<h;x++)p[y++]=u[m++]}return new Yn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],u=t(c,n);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let c=[],u=r[o];for(let h=0,d=u.length;h<d;h++){let p=u[h],m=t(p,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let d=0,p=u.length;d<p;d++){let m=u[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],d=r[u];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,h=a.length;u<h;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},u0=new Dn,Eo=new Io,Nc=new _s,h0=new V,ya=new V,va=new V,_a=new V,_f=new V,Oc=new V,Fc=new ge,Bc=new ge,zc=new ge,f0=new V,d0=new V,p0=new V,kc=new V,Hc=new V,$e=class extends yi{constructor(t=new wn,e=new fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Oc.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let h=o[c],d=r[c];h!==0&&(_f.fromBufferAttribute(d,t),a?Oc.addScaledVector(_f,h):Oc.addScaledVector(_f.sub(e),h))}e.add(Oc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(r),Eo.copy(t.ray).recast(t.near),!(Nc.containsPoint(Eo.origin)===!1&&(Eo.intersectSphere(Nc,h0)===null||Eo.origin.distanceToSquared(h0)>(t.far-t.near)**2))&&(u0.copy(r).invert(),Eo.copy(t.ray).applyMatrix4(u0),!(n.boundingBox!==null&&Eo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Eo)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,_=p.length;y<_;y++){let f=p[y],x=a[f.materialIndex],C=Math.max(f.start,m.start),M=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=C,R=M;b<R;b+=3){let T=o.getX(b),L=o.getX(b+1),Y=o.getX(b+2);s=Vc(this,x,t,n,u,h,d,T,L,Y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=y,x=_;f<x;f+=3){let C=o.getX(f),M=o.getX(f+1),b=o.getX(f+2);s=Vc(this,a,t,n,u,h,d,C,M,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,_=p.length;y<_;y++){let f=p[y],x=a[f.materialIndex],C=Math.max(f.start,m.start),M=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let b=C,R=M;b<R;b+=3){let T=b,L=b+1,Y=b+2;s=Vc(this,x,t,n,u,h,d,T,L,Y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let f=y,x=_;f<x;f+=3){let C=f,M=f+1,b=f+2;s=Vc(this,a,t,n,u,h,d,C,M,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function ov(i,t,e,n,s,r,a,o){let c;if(t.side===ts?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===oo,o),c===null)return null;Hc.copy(o),Hc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Hc);return u<e.near||u>e.far?null:{distance:u,point:Hc.clone(),object:i}}function Vc(i,t,e,n,s,r,a,o,c,u){i.getVertexPosition(o,ya),i.getVertexPosition(c,va),i.getVertexPosition(u,_a);let h=ov(i,t,e,n,ya,va,_a,kc);if(h){s&&(Fc.fromBufferAttribute(s,o),Bc.fromBufferAttribute(s,c),zc.fromBufferAttribute(s,u),h.uv=wa.getInterpolation(kc,ya,va,_a,Fc,Bc,zc,new ge)),r&&(Fc.fromBufferAttribute(r,o),Bc.fromBufferAttribute(r,c),zc.fromBufferAttribute(r,u),h.uv1=wa.getInterpolation(kc,ya,va,_a,Fc,Bc,zc,new ge),h.uv2=h.uv1),a&&(f0.fromBufferAttribute(a,o),d0.fromBufferAttribute(a,c),p0.fromBufferAttribute(a,u),h.normal=wa.getInterpolation(kc,ya,va,_a,f0,d0,p0,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:u,normal:new V,materialIndex:0};wa.getNormal(ya,va,_a,d.normal),h.face=d}return h}var bi=class i extends wn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],h=[],d=[],p=0,m=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function y(_,f,x,C,M,b,R,T,L,Y,P){let w=b/L,ot=R/Y,pt=b/2,Ut=R/2,$=T/2,ct=L+1,Q=Y+1,ut=0,xt=0,It=new V;for(let Tt=0;Tt<Q;Tt++){let Jt=Tt*ot-Ut;for(let pe=0;pe<ct;pe++){let At=pe*w-pt;It[_]=At*C,It[f]=Jt*M,It[x]=$,u.push(It.x,It.y,It.z),It[_]=0,It[f]=0,It[x]=T>0?1:-1,h.push(It.x,It.y,It.z),d.push(pe/L),d.push(1-Tt/Y),ut+=1}}for(let Tt=0;Tt<Y;Tt++)for(let Jt=0;Jt<L;Jt++){let pe=p+Jt+ct*Tt,At=p+Jt+ct*(Tt+1),ie=p+(Jt+1)+ct*(Tt+1),he=p+(Jt+1)+ct*Tt;c.push(pe,At,he),c.push(At,ie,he),xt+=6}o.addGroup(m,xt,P),m+=xt,p+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Na(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function us(i){let t={};for(let e=0;e<i.length;e++){let n=Na(i[e]);for(let s in n)t[s]=n[s]}return t}function av(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hg(i){return i.getRenderTarget()===null?i.outputColorSpace:Vn.workingColorSpace}var $u={clone:Na,merge:us},lv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ps=class extends yr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lv,this.fragmentShader=cv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Na(t.uniforms),this.uniformsGroups=av(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},pu=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dn,this.projectionMatrix=new Dn,this.projectionMatrixInverse=new Dn,this.coordinateSystem=Ir}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=class extends pu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ma=-90,ba=1,Vf=class extends yi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vi(Ma,ba,t,e);s.layers=this.layers,this.add(s);let r=new Vi(Ma,ba,t,e);r.layers=this.layers,this.add(r);let a=new Vi(Ma,ba,t,e);a.layers=this.layers,this.add(a);let o=new Vi(Ma,ba,t,e);o.layers=this.layers,this.add(o);let c=new Vi(Ma,ba,t,e);c.layers=this.layers,this.add(c);let u=new Vi(Ma,ba,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let u of e)this.remove(u);if(t===Ir)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ru)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,u,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},mu=class extends Cs{constructor(t,e,n,s,r,a,o,c,u,h){t=t!==void 0?t:[],e=e!==void 0?e:Ia,super(t,e,n,s,r,a,o,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gf=class extends Ur{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(wl("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Lo?On:Vs),this.texture=new mu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ys}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new bi(5,5,5),r=new Ps({name:"CubemapFromEquirect",uniforms:Na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ts,blending:io});r.uniforms.tEquirect.value=e;let a=new $e(s,r),o=e.minFilter;return e.minFilter===Cl&&(e.minFilter=ys),new Vf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Mf=new V,uv=new V,hv=new Sn,js=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mf.subVectors(n,e).cross(uv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Mf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hv.getNormalMatrix(t),s=this.coplanarPoint(Mf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wo=new _s,Gc=new V,Dl=class{constructor(t=new js,e=new js,n=new js,s=new js,r=new js,a=new js){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ir){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],m=s[8],y=s[9],_=s[10],f=s[11],x=s[12],C=s[13],M=s[14],b=s[15];if(n[0].setComponents(c-r,p-u,f-m,b-x).normalize(),n[1].setComponents(c+r,p+u,f+m,b+x).normalize(),n[2].setComponents(c+a,p+h,f+y,b+C).normalize(),n[3].setComponents(c-a,p-h,f-y,b-C).normalize(),n[4].setComponents(c-o,p-d,f-_,b-M).normalize(),e===Ir)n[5].setComponents(c+o,p+d,f+_,b+M).normalize();else if(e===ru)n[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wo)}intersectsSprite(t){return wo.center.set(0,0,0),wo.radius=.7071067811865476,wo.applyMatrix4(t.matrixWorld),this.intersectsSphere(wo)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gc.x=s.normal.x>0?t.max.x:t.min.x,Gc.y=s.normal.y>0?t.max.y:t.min.y,Gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fg(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fv(i,t){let e=t.isWebGL2,n=new WeakMap;function s(u,h){let d=u.array,p=u.usage,m=d.byteLength,y=i.createBuffer();i.bindBuffer(h,y),i.bufferData(h,d,p),u.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version,size:m}}function r(u,h,d){let p=h.array,m=h._updateRange,y=h.updateRanges;if(i.bindBuffer(d,u),m.count===-1&&y.length===0&&i.bufferSubData(d,0,p),y.length!==0){for(let _=0,f=y.length;_<f;_++){let x=y[_];e?i.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count):i.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p.subarray(x.start,x.start+x.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=n.get(u);h&&(i.deleteBuffer(h.buffer),n.delete(u))}function c(u,h){if(u.isGLBufferAttribute){let p=n.get(u);(!p||p.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let d=n.get(u);if(d===void 0)n.set(u,s(u,h));else if(d.version<u.version){if(d.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,u,h),d.version=u.version}}return{get:a,remove:o,update:c}}var ns=class i extends wn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),u=o+1,h=c+1,d=t/o,p=e/c,m=[],y=[],_=[],f=[];for(let x=0;x<h;x++){let C=x*p-a;for(let M=0;M<u;M++){let b=M*d-r;y.push(b,-C,0),_.push(0,0,1),f.push(M/o),f.push(1-x/c)}}for(let x=0;x<c;x++)for(let C=0;C<o;C++){let M=C+u*x,b=C+u*(x+1),R=C+1+u*(x+1),T=C+1+u*x;m.push(M,b,T),m.push(b,R,T)}this.setIndex(m),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},dv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mv=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ev=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Tv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Av=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Iv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Uv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ov=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Fv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Bv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wv=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,e_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,n_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,o_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,f_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,v_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,S_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,R_=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,P_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,O_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,J_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,j_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,aM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,_M=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,MM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,TM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,AM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,RM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,CM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,PM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,LM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,IM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,DM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,UM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,FM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kM=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,HM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,VM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,WM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,XM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mn={alphahash_fragment:dv,alphahash_pars_fragment:pv,alphamap_fragment:mv,alphamap_pars_fragment:gv,alphatest_fragment:xv,alphatest_pars_fragment:yv,aomap_fragment:vv,aomap_pars_fragment:_v,batching_pars_vertex:Mv,batching_vertex:bv,begin_vertex:Sv,beginnormal_vertex:Ev,bsdfs:wv,iridescence_fragment:Tv,bumpmap_pars_fragment:Av,clipping_planes_fragment:Rv,clipping_planes_pars_fragment:Cv,clipping_planes_pars_vertex:Pv,clipping_planes_vertex:Lv,color_fragment:Iv,color_pars_fragment:Dv,color_pars_vertex:Uv,color_vertex:Nv,common:Ov,cube_uv_reflection_fragment:Fv,defaultnormal_vertex:Bv,displacementmap_pars_vertex:zv,displacementmap_vertex:kv,emissivemap_fragment:Hv,emissivemap_pars_fragment:Vv,colorspace_fragment:Gv,colorspace_pars_fragment:Wv,envmap_fragment:Xv,envmap_common_pars_fragment:qv,envmap_pars_fragment:Yv,envmap_pars_vertex:$v,envmap_physical_pars_fragment:o_,envmap_vertex:Zv,fog_vertex:Jv,fog_pars_vertex:jv,fog_fragment:Kv,fog_pars_fragment:Qv,gradientmap_pars_fragment:t_,lightmap_fragment:e_,lightmap_pars_fragment:n_,lights_lambert_fragment:i_,lights_lambert_pars_fragment:s_,lights_pars_begin:r_,lights_toon_fragment:a_,lights_toon_pars_fragment:l_,lights_phong_fragment:c_,lights_phong_pars_fragment:u_,lights_physical_fragment:h_,lights_physical_pars_fragment:f_,lights_fragment_begin:d_,lights_fragment_maps:p_,lights_fragment_end:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:x_,logdepthbuf_pars_vertex:y_,logdepthbuf_vertex:v_,map_fragment:__,map_pars_fragment:M_,map_particle_fragment:b_,map_particle_pars_fragment:S_,metalnessmap_fragment:E_,metalnessmap_pars_fragment:w_,morphcolor_vertex:T_,morphnormal_vertex:A_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:P_,normal_fragment_maps:L_,normal_pars_fragment:I_,normal_pars_vertex:D_,normal_vertex:U_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:O_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:z_,opaque_fragment:k_,packing:H_,premultiplied_alpha_fragment:V_,project_vertex:G_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:q_,roughnessmap_pars_fragment:Y_,shadowmap_pars_fragment:$_,shadowmap_pars_vertex:Z_,shadowmap_vertex:J_,shadowmask_pars_fragment:j_,skinbase_vertex:K_,skinning_pars_vertex:Q_,skinning_vertex:tM,skinnormal_vertex:eM,specularmap_fragment:nM,specularmap_pars_fragment:iM,tonemapping_fragment:sM,tonemapping_pars_fragment:rM,transmission_fragment:oM,transmission_pars_fragment:aM,uv_pars_fragment:lM,uv_pars_vertex:cM,uv_vertex:uM,worldpos_vertex:hM,background_vert:fM,background_frag:dM,backgroundCube_vert:pM,backgroundCube_frag:mM,cube_vert:gM,cube_frag:xM,depth_vert:yM,depth_frag:vM,distanceRGBA_vert:_M,distanceRGBA_frag:MM,equirect_vert:bM,equirect_frag:SM,linedashed_vert:EM,linedashed_frag:wM,meshbasic_vert:TM,meshbasic_frag:AM,meshlambert_vert:RM,meshlambert_frag:CM,meshmatcap_vert:PM,meshmatcap_frag:LM,meshnormal_vert:IM,meshnormal_frag:DM,meshphong_vert:UM,meshphong_frag:NM,meshphysical_vert:OM,meshphysical_frag:FM,meshtoon_vert:BM,meshtoon_frag:zM,points_vert:kM,points_frag:HM,shadow_vert:VM,shadow_frag:GM,sprite_vert:WM,sprite_frag:XM},Pe={common:{diffuse:{value:new on(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Sn}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Sn},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new on(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new on(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0},uvTransform:{value:new Sn}},sprite:{diffuse:{value:new on(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}}},hs={basic:{uniforms:us([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Mn.meshbasic_vert,fragmentShader:Mn.meshbasic_frag},lambert:{uniforms:us([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new on(0)}}]),vertexShader:Mn.meshlambert_vert,fragmentShader:Mn.meshlambert_frag},phong:{uniforms:us([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new on(0)},specular:{value:new on(1118481)},shininess:{value:30}}]),vertexShader:Mn.meshphong_vert,fragmentShader:Mn.meshphong_frag},standard:{uniforms:us([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new on(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag},toon:{uniforms:us([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new on(0)}}]),vertexShader:Mn.meshtoon_vert,fragmentShader:Mn.meshtoon_frag},matcap:{uniforms:us([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Mn.meshmatcap_vert,fragmentShader:Mn.meshmatcap_frag},points:{uniforms:us([Pe.points,Pe.fog]),vertexShader:Mn.points_vert,fragmentShader:Mn.points_frag},dashed:{uniforms:us([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mn.linedashed_vert,fragmentShader:Mn.linedashed_frag},depth:{uniforms:us([Pe.common,Pe.displacementmap]),vertexShader:Mn.depth_vert,fragmentShader:Mn.depth_frag},normal:{uniforms:us([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Mn.meshnormal_vert,fragmentShader:Mn.meshnormal_frag},sprite:{uniforms:us([Pe.sprite,Pe.fog]),vertexShader:Mn.sprite_vert,fragmentShader:Mn.sprite_frag},background:{uniforms:{uvTransform:{value:new Sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mn.background_vert,fragmentShader:Mn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Mn.backgroundCube_vert,fragmentShader:Mn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mn.cube_vert,fragmentShader:Mn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mn.equirect_vert,fragmentShader:Mn.equirect_frag},distanceRGBA:{uniforms:us([Pe.common,Pe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mn.distanceRGBA_vert,fragmentShader:Mn.distanceRGBA_frag},shadow:{uniforms:us([Pe.lights,Pe.fog,{color:{value:new on(0)},opacity:{value:1}}]),vertexShader:Mn.shadow_vert,fragmentShader:Mn.shadow_frag}};hs.physical={uniforms:us([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Sn},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Sn},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Sn},sheen:{value:0},sheenColor:{value:new on(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Sn},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Sn},attenuationDistance:{value:0},attenuationColor:{value:new on(0)},specularColor:{value:new on(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Sn},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Sn}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag};var Wc={r:0,b:0,g:0};function qM(i,t,e,n,s,r,a){let o=new on(0),c=r===!0?0:1,u,h,d=null,p=0,m=null;function y(f,x){let C=!1,M=x.isScene===!0?x.background:null;M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M===null?_(o,c):M&&M.isColor&&(_(M,1),C=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===Wu)?(h===void 0&&(h=new $e(new bi(1,1,1),new Ps({name:"BackgroundCubeMaterial",uniforms:Na(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=Vn.getTransfer(M.colorSpace)!==ri,(d!==M||p!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,p=M.version,m=i.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new $e(new ns(2,2),new Ps({name:"BackgroundMaterial",uniforms:Na(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Vn.getTransfer(M.colorSpace)!==ri,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,m=i.toneMapping),u.layers.enableAll(),f.unshift(u,u.geometry,u.material,0,0,null))}function _(f,x){f.getRGB(Wc,hg(i)),n.buffers.color.setClear(Wc.r,Wc.g,Wc.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(f,x=1){o.set(f),c=x,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,_(o,c)},render:y}}function YM(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=f(null),u=c,h=!1;function d($,ct,Q,ut,xt){let It=!1;if(a){let Tt=_(ut,Q,ct);u!==Tt&&(u=Tt,m(u.object)),It=x($,ut,Q,xt),It&&C($,ut,Q,xt)}else{let Tt=ct.wireframe===!0;(u.geometry!==ut.id||u.program!==Q.id||u.wireframe!==Tt)&&(u.geometry=ut.id,u.program=Q.id,u.wireframe=Tt,It=!0)}xt!==null&&e.update(xt,i.ELEMENT_ARRAY_BUFFER),(It||h)&&(h=!1,Y($,ct,Q,ut),xt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(xt).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m($){return n.isWebGL2?i.bindVertexArray($):r.bindVertexArrayOES($)}function y($){return n.isWebGL2?i.deleteVertexArray($):r.deleteVertexArrayOES($)}function _($,ct,Q){let ut=Q.wireframe===!0,xt=o[$.id];xt===void 0&&(xt={},o[$.id]=xt);let It=xt[ct.id];It===void 0&&(It={},xt[ct.id]=It);let Tt=It[ut];return Tt===void 0&&(Tt=f(p()),It[ut]=Tt),Tt}function f($){let ct=[],Q=[],ut=[];for(let xt=0;xt<s;xt++)ct[xt]=0,Q[xt]=0,ut[xt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ct,enabledAttributes:Q,attributeDivisors:ut,object:$,attributes:{},index:null}}function x($,ct,Q,ut){let xt=u.attributes,It=ct.attributes,Tt=0,Jt=Q.getAttributes();for(let pe in Jt)if(Jt[pe].location>=0){let ie=xt[pe],he=It[pe];if(he===void 0&&(pe==="instanceMatrix"&&$.instanceMatrix&&(he=$.instanceMatrix),pe==="instanceColor"&&$.instanceColor&&(he=$.instanceColor)),ie===void 0||ie.attribute!==he||he&&ie.data!==he.data)return!0;Tt++}return u.attributesNum!==Tt||u.index!==ut}function C($,ct,Q,ut){let xt={},It=ct.attributes,Tt=0,Jt=Q.getAttributes();for(let pe in Jt)if(Jt[pe].location>=0){let ie=It[pe];ie===void 0&&(pe==="instanceMatrix"&&$.instanceMatrix&&(ie=$.instanceMatrix),pe==="instanceColor"&&$.instanceColor&&(ie=$.instanceColor));let he={};he.attribute=ie,ie&&ie.data&&(he.data=ie.data),xt[pe]=he,Tt++}u.attributes=xt,u.attributesNum=Tt,u.index=ut}function M(){let $=u.newAttributes;for(let ct=0,Q=$.length;ct<Q;ct++)$[ct]=0}function b($){R($,0)}function R($,ct){let Q=u.newAttributes,ut=u.enabledAttributes,xt=u.attributeDivisors;Q[$]=1,ut[$]===0&&(i.enableVertexAttribArray($),ut[$]=1),xt[$]!==ct&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"]($,ct),xt[$]=ct)}function T(){let $=u.newAttributes,ct=u.enabledAttributes;for(let Q=0,ut=ct.length;Q<ut;Q++)ct[Q]!==$[Q]&&(i.disableVertexAttribArray(Q),ct[Q]=0)}function L($,ct,Q,ut,xt,It,Tt){Tt===!0?i.vertexAttribIPointer($,ct,Q,xt,It):i.vertexAttribPointer($,ct,Q,ut,xt,It)}function Y($,ct,Q,ut){if(n.isWebGL2===!1&&($.isInstancedMesh||ut.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let xt=ut.attributes,It=Q.getAttributes(),Tt=ct.defaultAttributeValues;for(let Jt in It){let pe=It[Jt];if(pe.location>=0){let At=xt[Jt];if(At===void 0&&(Jt==="instanceMatrix"&&$.instanceMatrix&&(At=$.instanceMatrix),Jt==="instanceColor"&&$.instanceColor&&(At=$.instanceColor)),At!==void 0){let ie=At.normalized,he=At.itemSize,Me=e.get(At);if(Me===void 0)continue;let Te=Me.buffer,He=Me.type,Ze=Me.bytesPerElement,Ie=n.isWebGL2===!0&&(He===i.INT||He===i.UNSIGNED_INT||At.gpuType===tg);if(At.isInterleavedBufferAttribute){let ce=At.data,X=ce.stride,se=At.offset;if(ce.isInstancedInterleavedBuffer){for(let kt=0;kt<pe.locationSize;kt++)R(pe.location+kt,ce.meshPerAttribute);$.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let kt=0;kt<pe.locationSize;kt++)b(pe.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let kt=0;kt<pe.locationSize;kt++)L(pe.location+kt,he/pe.locationSize,He,ie,X*Ze,(se+he/pe.locationSize*kt)*Ze,Ie)}else{if(At.isInstancedBufferAttribute){for(let ce=0;ce<pe.locationSize;ce++)R(pe.location+ce,At.meshPerAttribute);$.isInstancedMesh!==!0&&ut._maxInstanceCount===void 0&&(ut._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let ce=0;ce<pe.locationSize;ce++)b(pe.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ce=0;ce<pe.locationSize;ce++)L(pe.location+ce,he/pe.locationSize,He,ie,he*Ze,he/pe.locationSize*ce*Ze,Ie)}}else if(Tt!==void 0){let ie=Tt[Jt];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(pe.location,ie);break;case 3:i.vertexAttrib3fv(pe.location,ie);break;case 4:i.vertexAttrib4fv(pe.location,ie);break;default:i.vertexAttrib1fv(pe.location,ie)}}}}T()}function P(){pt();for(let $ in o){let ct=o[$];for(let Q in ct){let ut=ct[Q];for(let xt in ut)y(ut[xt].object),delete ut[xt];delete ct[Q]}delete o[$]}}function w($){if(o[$.id]===void 0)return;let ct=o[$.id];for(let Q in ct){let ut=ct[Q];for(let xt in ut)y(ut[xt].object),delete ut[xt];delete ct[Q]}delete o[$.id]}function ot($){for(let ct in o){let Q=o[ct];if(Q[$.id]===void 0)continue;let ut=Q[$.id];for(let xt in ut)y(ut[xt].object),delete ut[xt];delete Q[$.id]}}function pt(){Ut(),h=!0,u!==c&&(u=c,m(u.object))}function Ut(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:pt,resetDefaultState:Ut,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:ot,initAttributes:M,enableAttribute:b,disableUnusedAttributes:T}}function $M(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,p){if(p===0)return;let m,y;if(s)m=i,y="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,h,d,p),e.update(d,r,p)}function u(h,d,p){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<p;y++)this.render(h[y],d[y]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,p);let y=0;for(let _=0;_<p;_++)y+=d[_];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function ZM(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let u=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,b=a||t.has("OES_texture_float"),R=M&&b,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:u,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:f,maxVaryings:x,maxFragmentUniforms:C,vertexTextures:M,floatFragmentTextures:b,floatVertexTextures:R,maxSamples:T}}function JM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new js,o=new Sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,m){let y=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,x=i.get(d);if(!s||y===null||y.length===0||r&&!f)r?h(null):u();else{let C=r?0:n,M=C*4,b=x.clippingState||null;c.value=b,b=h(y,p,M,m);for(let R=0;R!==M;++R)b[R]=e[R];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,m,y){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=c.value,y!==!0||f===null){let x=m+_*4,C=p.matrixWorldInverse;o.getNormalMatrix(C),(f===null||f.length<x)&&(f=new Float32Array(x));for(let M=0,b=m;M!==_;++M,b+=4)a.copy(d[M]).applyMatrix4(C,o),a.normal.toArray(f,b),f[b+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function jM(i){let t=new WeakMap;function e(a,o){return o===Uf?a.mapping=Ia:o===Nf&&(a.mapping=Da),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Uf||o===Nf)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let u=new Gf(c.height/2);return u.fromEquirectangularTexture(i,a),t.set(a,u),a.addEventListener("dispose",s),e(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var gu=class extends pu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ta=4,m0=[.125,.215,.35,.446,.526,.582],Ro=20,bf=new gu,g0=new on,Sf=null,Ef=0,wf=0,To=(1+Math.sqrt(5))/2,Sa=1/To,x0=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,To,Sa),new V(0,To,-Sa),new V(Sa,0,To),new V(-Sa,0,To),new V(To,Sa,0),new V(-To,Sa,0)],xu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Sf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sf,Ef,wf),t.scissorTest=!1,Xc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ia||t.mapping===Da?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sf=this._renderer.getRenderTarget(),Ef=this._renderer.getActiveCubeFace(),wf=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ys,minFilter:ys,generateMipmaps:!1,type:Pl,format:Qs,colorSpace:Dr,depthBuffer:!1},s=y0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=y0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=KM(r)),this._blurMaterial=QM(r,t,e)}return s}_compileMaterial(t){let e=new $e(this._lodPlanes[0],t);this._renderer.compile(e,bf)}_sceneToCubeUV(t,e,n,s){let o=new Vi(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(g0),h.toneMapping=so,h.autoClear=!1;let m=new fs({name:"PMREM.Background",side:ts,depthWrite:!1,depthTest:!1}),y=new $e(new bi,m),_=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,_=!0):(m.color.copy(g0),_=!0);for(let x=0;x<6;x++){let C=x%3;C===0?(o.up.set(0,c[x],0),o.lookAt(u[x],0,0)):C===1?(o.up.set(0,0,c[x]),o.lookAt(0,u[x],0)):(o.up.set(0,c[x],0),o.lookAt(0,0,u[x]));let M=this._cubeSize;Xc(s,C*M,x>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(y,o),h.render(t,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ia||t.mapping===Da;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=v0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new $e(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Xc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,bf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=x0[(s-1)%x0.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new $e(this._lodPlanes[s],u),p=u.uniforms,m=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ro-1),_=r/y,f=isFinite(r)?1+Math.floor(h*_):Ro;f>Ro&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ro}`);let x=[],C=0;for(let L=0;L<Ro;++L){let Y=L/_,P=Math.exp(-Y*Y/2);x.push(P),L===0?C+=P:L<f&&(C+=2*P)}for(let L=0;L<x.length;L++)x[L]=x[L]/C;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=x,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:M}=this;p.dTheta.value=y,p.mipInt.value=M-n;let b=this._sizeLods[s],R=3*b*(s>M-Ta?s-M+Ta:0),T=4*(this._cubeSize-b);Xc(e,R,T,3*b,2*b),c.setRenderTarget(e),c.render(d,bf)}};function KM(i){let t=[],e=[],n=[],s=i,r=i-Ta+1+m0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ta?c=m0[a-i+Ta-1]:a===0&&(c=0),n.push(c);let u=1/(o-2),h=-u,d=1+u,p=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,y=6,_=3,f=2,x=1,C=new Float32Array(_*y*m),M=new Float32Array(f*y*m),b=new Float32Array(x*y*m);for(let T=0;T<m;T++){let L=T%3*2/3-1,Y=T>2?0:-1,P=[L,Y,0,L+2/3,Y,0,L+2/3,Y+1,0,L,Y,0,L+2/3,Y+1,0,L,Y+1,0];C.set(P,_*y*T),M.set(p,f*y*T);let w=[T,T,T,T,T,T];b.set(w,x*y*T)}let R=new wn;R.setAttribute("position",new Yn(C,_)),R.setAttribute("uv",new Yn(M,f)),R.setAttribute("faceIndex",new Yn(b,x)),t.push(R),s>Ta&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function y0(i,t,e){let n=new Ur(i,t,e);return n.texture.mapping=Wu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function QM(i,t,e){let n=new Float32Array(Ro),s=new V(0,1,0);return new Ps({name:"SphericalGaussianBlur",defines:{n:Ro,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:io,depthTest:!1,depthWrite:!1})}function v0(){return new Ps({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:io,depthTest:!1,depthWrite:!1})}function _0(){return new Ps({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:io,depthTest:!1,depthWrite:!1})}function Rd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tb(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,u=c===Uf||c===Nf,h=c===Ia||c===Da;if(u||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new xu(i)),d=u?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(u&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new xu(i));let p=u?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function s(o){let c=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&c++;return c===u}function r(o){let c=o.target;c.removeEventListener("dispose",r);let u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function eb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function nb(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);for(let y in p.morphAttributes){let _=p.morphAttributes[y];for(let f=0,x=_.length;f<x;f++)t.remove(_[f])}p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let y in p)t.update(p[y],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let y in m){let _=m[y];for(let f=0,x=_.length;f<x;f++)t.update(_[f],i.ARRAY_BUFFER)}}function u(d){let p=[],m=d.index,y=d.attributes.position,_=0;if(m!==null){let C=m.array;_=m.version;for(let M=0,b=C.length;M<b;M+=3){let R=C[M+0],T=C[M+1],L=C[M+2];p.push(R,T,T,L,L,R)}}else if(y!==void 0){let C=y.array;_=y.version;for(let M=0,b=C.length/3-1;M<b;M+=3){let R=M+0,T=M+1,L=M+2;p.push(R,T,T,L,L,R)}}else return;let f=new(cg(p)?du:fu)(p,1);f.version=_;let x=r.get(d);x&&t.remove(x),r.set(d,f)}function h(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&u(d)}else u(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function ib(i,t,e,n){let s=n.isWebGL2,r;function a(m){r=m}let o,c;function u(m){o=m.type,c=m.bytesPerElement}function h(m,y){i.drawElements(r,y,o,m*c),e.update(y,r,1)}function d(m,y,_){if(_===0)return;let f,x;if(s)f=i,x="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,y,o,m*c,_),e.update(y,r,_)}function p(m,y,_){if(_===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<_;x++)this.render(m[x]/c,y[x]);else{f.multiDrawElementsWEBGL(r,y,0,o,m,0,_);let x=0;for(let C=0;C<_;C++)x+=y[C];e.update(x,r,1)}}this.setMode=a,this.setIndex=u,this.render=h,this.renderInstances=d,this.renderMultiDraw=p}function sb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function rb(i,t){return i[0]-t[0]}function ob(i,t){return Math.abs(t[1])-Math.abs(i[1])}function ab(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Fn,o=[];for(let u=0;u<8;u++)o[u]=[u,0];function c(u,h,d){let p=u.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==y){let $=function(){pt.dispose(),r.delete(h),h.removeEventListener("dispose",$)};_!==void 0&&_.texture.dispose();let C=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],Y=0;C===!0&&(Y=1),M===!0&&(Y=2),b===!0&&(Y=3);let P=h.attributes.position.count*Y,w=1;P>t.maxTextureSize&&(w=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let ot=new Float32Array(P*w*4*y),pt=new uu(ot,P,w,y);pt.type=no,pt.needsUpdate=!0;let Ut=Y*4;for(let ct=0;ct<y;ct++){let Q=R[ct],ut=T[ct],xt=L[ct],It=P*w*4*ct;for(let Tt=0;Tt<Q.count;Tt++){let Jt=Tt*Ut;C===!0&&(a.fromBufferAttribute(Q,Tt),ot[It+Jt+0]=a.x,ot[It+Jt+1]=a.y,ot[It+Jt+2]=a.z,ot[It+Jt+3]=0),M===!0&&(a.fromBufferAttribute(ut,Tt),ot[It+Jt+4]=a.x,ot[It+Jt+5]=a.y,ot[It+Jt+6]=a.z,ot[It+Jt+7]=0),b===!0&&(a.fromBufferAttribute(xt,Tt),ot[It+Jt+8]=a.x,ot[It+Jt+9]=a.y,ot[It+Jt+10]=a.z,ot[It+Jt+11]=xt.itemSize===4?a.w:1)}}_={count:y,texture:pt,size:new ge(P,w)},r.set(h,_),h.addEventListener("dispose",$)}let f=0;for(let C=0;C<p.length;C++)f+=p[C];let x=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(i,"morphTargetBaseInfluence",x),d.getUniforms().setValue(i,"morphTargetInfluences",p),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let m=p===void 0?0:p.length,y=n[h.id];if(y===void 0||y.length!==m){y=[];for(let M=0;M<m;M++)y[M]=[M,0];n[h.id]=y}for(let M=0;M<m;M++){let b=y[M];b[0]=M,b[1]=p[M]}y.sort(ob);for(let M=0;M<8;M++)M<m&&y[M][1]?(o[M][0]=y[M][0],o[M][1]=y[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(rb);let _=h.morphAttributes.position,f=h.morphAttributes.normal,x=0;for(let M=0;M<8;M++){let b=o[M],R=b[0],T=b[1];R!==Number.MAX_SAFE_INTEGER&&T?(_&&h.getAttribute("morphTarget"+M)!==_[R]&&h.setAttribute("morphTarget"+M,_[R]),f&&h.getAttribute("morphNormal"+M)!==f[R]&&h.setAttribute("morphNormal"+M,f[R]),s[M]=T,x+=T):(_&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),f&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),s[M]=0)}let C=h.morphTargetsRelative?1:1-x;d.getUniforms().setValue(i,"morphTargetBaseInfluence",C),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function lb(i,t,e,n){let s=new WeakMap;function r(c){let u=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function a(){s=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:a}}var yu=class extends Cs{constructor(t,e,n,s,r,a,o,c,u,h){if(h=h!==void 0?h:Po,h!==Po&&h!==Ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Po&&(n=eo),n===void 0&&h===Ua&&(n=Co),super(null,s,r,a,o,c,h,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ai,this.minFilter=c!==void 0?c:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},dg=new Cs,pg=new yu(1,1);pg.compareFunction=lg;var mg=new uu,gg=new Hf,xg=new mu,M0=[],b0=[],S0=new Float32Array(16),E0=new Float32Array(9),w0=new Float32Array(4);function Ba(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=M0[s];if(r===void 0&&(r=new Float32Array(s),M0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ci(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zu(i,t){let e=b0[t];e===void 0&&(e=new Int32Array(t),b0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function cb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ub(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2fv(this.addr,t),Pi(e,t)}}function hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ci(e,t))return;i.uniform3fv(this.addr,t),Pi(e,t)}}function fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4fv(this.addr,t),Pi(e,t)}}function db(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;w0.set(n),i.uniformMatrix2fv(this.addr,!1,w0),Pi(e,n)}}function pb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;E0.set(n),i.uniformMatrix3fv(this.addr,!1,E0),Pi(e,n)}}function mb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;S0.set(n),i.uniformMatrix4fv(this.addr,!1,S0),Pi(e,n)}}function gb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2iv(this.addr,t),Pi(e,t)}}function yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3iv(this.addr,t),Pi(e,t)}}function vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4iv(this.addr,t),Pi(e,t)}}function _b(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2uiv(this.addr,t),Pi(e,t)}}function bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3uiv(this.addr,t),Pi(e,t)}}function Sb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4uiv(this.addr,t),Pi(e,t)}}function Eb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?pg:dg;e.setTexture2D(t||r,s)}function wb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gg,s)}function Tb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xg,s)}function Ab(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mg,s)}function Rb(i){switch(i){case 5126:return cb;case 35664:return ub;case 35665:return hb;case 35666:return fb;case 35674:return db;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return xb;case 35668:case 35672:return yb;case 35669:case 35673:return vb;case 5125:return _b;case 36294:return Mb;case 36295:return bb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Cb(i,t){i.uniform1fv(this.addr,t)}function Pb(i,t){let e=Ba(t,this.size,2);i.uniform2fv(this.addr,e)}function Lb(i,t){let e=Ba(t,this.size,3);i.uniform3fv(this.addr,e)}function Ib(i,t){let e=Ba(t,this.size,4);i.uniform4fv(this.addr,e)}function Db(i,t){let e=Ba(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ub(i,t){let e=Ba(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nb(i,t){let e=Ba(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ob(i,t){i.uniform1iv(this.addr,t)}function Fb(i,t){i.uniform2iv(this.addr,t)}function Bb(i,t){i.uniform3iv(this.addr,t)}function zb(i,t){i.uniform4iv(this.addr,t)}function kb(i,t){i.uniform1uiv(this.addr,t)}function Hb(i,t){i.uniform2uiv(this.addr,t)}function Vb(i,t){i.uniform3uiv(this.addr,t)}function Gb(i,t){i.uniform4uiv(this.addr,t)}function Wb(i,t,e){let n=this.cache,s=t.length,r=Zu(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||dg,r[a])}function Xb(i,t,e){let n=this.cache,s=t.length,r=Zu(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gg,r[a])}function qb(i,t,e){let n=this.cache,s=t.length,r=Zu(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||xg,r[a])}function Yb(i,t,e){let n=this.cache,s=t.length,r=Zu(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mg,r[a])}function $b(i){switch(i){case 5126:return Cb;case 35664:return Pb;case 35665:return Lb;case 35666:return Ib;case 35674:return Db;case 35675:return Ub;case 35676:return Nb;case 5124:case 35670:return Ob;case 35667:case 35671:return Fb;case 35668:case 35672:return Bb;case 35669:case 35673:return zb;case 5125:return kb;case 36294:return Hb;case 36295:return Vb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return Wb;case 35679:case 36299:case 36307:return Xb;case 35680:case 36300:case 36308:case 36293:return qb;case 36289:case 36303:case 36311:case 36292:return Yb}}var Wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rb(e.type)}},Xf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$b(e.type)}},qf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Tf=/(\w+)(\])?(\[|\.)?/g;function T0(i,t){i.seq.push(t),i.map[t.id]=t}function Zb(i,t,e){let n=i.name,s=n.length;for(Tf.lastIndex=0;;){let r=Tf.exec(n),a=Tf.lastIndex,o=r[1],c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){T0(e,u===void 0?new Wf(o,i,t):new Xf(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new qf(o),T0(e,d)),e=d}}}var La=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Zb(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function A0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jb=37297,jb=0;function Kb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Qb(i){let t=Vn.getPrimaries(Vn.workingColorSpace),e=Vn.getPrimaries(i),n;switch(t===e?n="":t===su&&e===iu?n="LinearDisplayP3ToLinearSRGB":t===iu&&e===su&&(n="LinearSRGBToLinearDisplayP3"),i){case Dr:case qu:return[n,"LinearTransferOETF"];case On:case Td:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function R0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Kb(i.getShaderSource(t),a)}else return s}function t2(i,t){let e=Qb(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function e2(i,t){let e;switch(t){case ly:e="Linear";break;case cy:e="Reinhard";break;case uy:e="OptimizedCineon";break;case Ed:e="ACESFilmic";break;case fy:e="AgX";break;case hy:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function n2(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Aa).join(`
`)}function i2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Aa).join(`
`)}function s2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Aa(i){return i!==""}function C0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function P0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yf(i){return i.replace(o2,l2)}var a2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function l2(i,t){let e=Mn[t];if(e===void 0){let n=a2.get(t);if(n!==void 0)e=Mn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yf(e)}var c2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(i){return i.replace(c2,u2)}function u2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function I0(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function h2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===K0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Lr&&(t="SHADOWMAP_TYPE_VSM"),t}function f2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ia:case Da:t="ENVMAP_TYPE_CUBE";break;case Wu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Da:t="ENVMAP_MODE_REFRACTION";break}return t}function p2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sd:t="ENVMAP_BLENDING_MULTIPLY";break;case oy:t="ENVMAP_BLENDING_MIX";break;case ay:t="ENVMAP_BLENDING_ADD";break}return t}function m2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function g2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=h2(e),u=f2(e),h=d2(e),d=p2(e),p=m2(e),m=e.isWebGL2?"":n2(e),y=i2(e),_=s2(r),f=s.createProgram(),x,C,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Aa).join(`
`),x.length>0&&(x+=`
`),C=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Aa).join(`
`),C.length>0&&(C+=`
`)):(x=[I0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),C=[m,I0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==so?"#define TONE_MAPPING":"",e.toneMapping!==so?Mn.tonemapping_pars_fragment:"",e.toneMapping!==so?e2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Mn.colorspace_pars_fragment,t2("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=Yf(a),a=C0(a,e),a=P0(a,e),o=Yf(o),o=C0(o,e),o=P0(o,e),a=L0(a),o=L0(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,C=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===jm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);let b=M+x+a,R=M+C+o,T=A0(s,s.VERTEX_SHADER,b),L=A0(s,s.FRAGMENT_SHADER,R);s.attachShader(f,T),s.attachShader(f,L),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function Y(pt){if(i.debug.checkShaderErrors){let Ut=s.getProgramInfoLog(f).trim(),$=s.getShaderInfoLog(T).trim(),ct=s.getShaderInfoLog(L).trim(),Q=!0,ut=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,T,L);else{let xt=R0(s,T,"vertex"),It=R0(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+Ut+`
`+xt+`
`+It)}else Ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ut):($===""||ct==="")&&(ut=!1);ut&&(pt.diagnostics={runnable:Q,programLog:Ut,vertexShader:{log:$,prefix:x},fragmentShader:{log:ct,prefix:C}})}s.deleteShader(T),s.deleteShader(L),P=new La(s,f),w=r2(s,f)}let P;this.getUniforms=function(){return P===void 0&&Y(this),P};let w;this.getAttributes=function(){return w===void 0&&Y(this),w};let ot=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ot===!1&&(ot=s.getProgramParameter(f,Jb)),ot},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jb++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=L,this}var x2=0,$f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Zf(t),e.set(t,n)),n}},Zf=class{constructor(t){this.id=x2++,this.code=t,this.usedTimes=0}};function y2(i,t,e,n,s,r,a){let o=new Il,c=new $f,u=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(P){return P===0?"uv":`uv${P}`}function f(P,w,ot,pt,Ut){let $=pt.fog,ct=Ut.geometry,Q=P.isMeshStandardMaterial?pt.environment:null,ut=(P.isMeshStandardMaterial?e:t).get(P.envMap||Q),xt=ut&&ut.mapping===Wu?ut.image.height:null,It=y[P.type];P.precision!==null&&(m=s.getMaxPrecision(P.precision),m!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",m,"instead."));let Tt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Jt=Tt!==void 0?Tt.length:0,pe=0;ct.morphAttributes.position!==void 0&&(pe=1),ct.morphAttributes.normal!==void 0&&(pe=2),ct.morphAttributes.color!==void 0&&(pe=3);let At,ie,he,Me;if(It){let Ge=hs[It];At=Ge.vertexShader,ie=Ge.fragmentShader}else At=P.vertexShader,ie=P.fragmentShader,c.update(P),he=c.getVertexShaderID(P),Me=c.getFragmentShaderID(P);let Te=i.getRenderTarget(),He=Ut.isInstancedMesh===!0,Ze=Ut.isBatchedMesh===!0,Ie=!!P.map,ce=!!P.matcap,X=!!ut,se=!!P.aoMap,kt=!!P.lightMap,Mt=!!P.bumpMap,Kt=!!P.normalMap,Se=!!P.displacementMap,Ae=!!P.emissiveMap,O=!!P.metalnessMap,D=!!P.roughnessMap,dt=P.anisotropy>0,ue=P.clearcoat>0,_e=P.iridescence>0,xe=P.sheen>0,Ye=P.transmission>0,Le=dt&&!!P.anisotropyMap,ae=ue&&!!P.clearcoatMap,Ve=ue&&!!P.clearcoatNormalMap,cn=ue&&!!P.clearcoatRoughnessMap,me=_e&&!!P.iridescenceMap,gn=_e&&!!P.iridescenceThicknessMap,et=xe&&!!P.sheenColorMap,Ht=xe&&!!P.sheenRoughnessMap,we=!!P.specularMap,it=!!P.specularColorMap,yt=!!P.specularIntensityMap,te=Ye&&!!P.transmissionMap,ye=Ye&&!!P.thicknessMap,Qt=!!P.gradientMap,ht=!!P.alphaMap,G=P.alphaTest>0,Pt=!!P.alphaHash,jt=!!P.extensions,re=!!ct.attributes.uv1,fe=!!ct.attributes.uv2,Ne=!!ct.attributes.uv3,ne=so;return P.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ne=i.toneMapping),{isWebGL2:h,shaderID:It,shaderType:P.type,shaderName:P.name,vertexShader:At,fragmentShader:ie,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:Me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:m,batching:Ze,instancing:He,instancingColor:He&&Ut.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Dr,map:Ie,matcap:ce,envMap:X,envMapMode:X&&ut.mapping,envMapCubeUVHeight:xt,aoMap:se,lightMap:kt,bumpMap:Mt,normalMap:Kt,displacementMap:p&&Se,emissiveMap:Ae,normalMapObjectSpace:Kt&&P.normalMapType===Ey,normalMapTangentSpace:Kt&&P.normalMapType===Xu,metalnessMap:O,roughnessMap:D,anisotropy:dt,anisotropyMap:Le,clearcoat:ue,clearcoatMap:ae,clearcoatNormalMap:Ve,clearcoatRoughnessMap:cn,iridescence:_e,iridescenceMap:me,iridescenceThicknessMap:gn,sheen:xe,sheenColorMap:et,sheenRoughnessMap:Ht,specularMap:we,specularColorMap:it,specularIntensityMap:yt,transmission:Ye,transmissionMap:te,thicknessMap:ye,gradientMap:Qt,opaque:P.transparent===!1&&P.blending===Ca,alphaMap:ht,alphaTest:G,alphaHash:Pt,combine:P.combine,mapUv:Ie&&_(P.map.channel),aoMapUv:se&&_(P.aoMap.channel),lightMapUv:kt&&_(P.lightMap.channel),bumpMapUv:Mt&&_(P.bumpMap.channel),normalMapUv:Kt&&_(P.normalMap.channel),displacementMapUv:Se&&_(P.displacementMap.channel),emissiveMapUv:Ae&&_(P.emissiveMap.channel),metalnessMapUv:O&&_(P.metalnessMap.channel),roughnessMapUv:D&&_(P.roughnessMap.channel),anisotropyMapUv:Le&&_(P.anisotropyMap.channel),clearcoatMapUv:ae&&_(P.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&_(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:cn&&_(P.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(P.iridescenceMap.channel),iridescenceThicknessMapUv:gn&&_(P.iridescenceThicknessMap.channel),sheenColorMapUv:et&&_(P.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&_(P.sheenRoughnessMap.channel),specularMapUv:we&&_(P.specularMap.channel),specularColorMapUv:it&&_(P.specularColorMap.channel),specularIntensityMapUv:yt&&_(P.specularIntensityMap.channel),transmissionMapUv:te&&_(P.transmissionMap.channel),thicknessMapUv:ye&&_(P.thicknessMap.channel),alphaMapUv:ht&&_(P.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Kt||dt),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,vertexUv1s:re,vertexUv2s:fe,vertexUv3s:Ne,pointsUvs:Ut.isPoints===!0&&!!ct.attributes.uv&&(Ie||ht),fog:!!$,useFog:P.fog===!0,fogExp2:$&&$.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:Ut.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Jt,morphTextureStride:pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&ot.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ie&&P.map.isVideoTexture===!0&&Vn.getTransfer(P.map.colorSpace)===ri,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===pn,flipSided:P.side===ts,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionDerivatives:jt&&P.extensions.derivatives===!0,extensionFragDepth:jt&&P.extensions.fragDepth===!0,extensionDrawBuffers:jt&&P.extensions.drawBuffers===!0,extensionShaderTextureLOD:jt&&P.extensions.shaderTextureLOD===!0,extensionClipCullDistance:jt&&P.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()}}function x(P){let w=[];if(P.shaderID?w.push(P.shaderID):(w.push(P.customVertexShaderID),w.push(P.customFragmentShaderID)),P.defines!==void 0)for(let ot in P.defines)w.push(ot),w.push(P.defines[ot]);return P.isRawShaderMaterial===!1&&(C(w,P),M(w,P),w.push(i.outputColorSpace)),w.push(P.customProgramCacheKey),w.join()}function C(P,w){P.push(w.precision),P.push(w.outputColorSpace),P.push(w.envMapMode),P.push(w.envMapCubeUVHeight),P.push(w.mapUv),P.push(w.alphaMapUv),P.push(w.lightMapUv),P.push(w.aoMapUv),P.push(w.bumpMapUv),P.push(w.normalMapUv),P.push(w.displacementMapUv),P.push(w.emissiveMapUv),P.push(w.metalnessMapUv),P.push(w.roughnessMapUv),P.push(w.anisotropyMapUv),P.push(w.clearcoatMapUv),P.push(w.clearcoatNormalMapUv),P.push(w.clearcoatRoughnessMapUv),P.push(w.iridescenceMapUv),P.push(w.iridescenceThicknessMapUv),P.push(w.sheenColorMapUv),P.push(w.sheenRoughnessMapUv),P.push(w.specularMapUv),P.push(w.specularColorMapUv),P.push(w.specularIntensityMapUv),P.push(w.transmissionMapUv),P.push(w.thicknessMapUv),P.push(w.combine),P.push(w.fogExp2),P.push(w.sizeAttenuation),P.push(w.morphTargetsCount),P.push(w.morphAttributeCount),P.push(w.numDirLights),P.push(w.numPointLights),P.push(w.numSpotLights),P.push(w.numSpotLightMaps),P.push(w.numHemiLights),P.push(w.numRectAreaLights),P.push(w.numDirLightShadows),P.push(w.numPointLightShadows),P.push(w.numSpotLightShadows),P.push(w.numSpotLightShadowsWithMaps),P.push(w.numLightProbes),P.push(w.shadowMapType),P.push(w.toneMapping),P.push(w.numClippingPlanes),P.push(w.numClipIntersection),P.push(w.depthPacking)}function M(P,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),P.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),P.push(o.mask)}function b(P){let w=y[P.type],ot;if(w){let pt=hs[w];ot=$u.clone(pt.uniforms)}else ot=P.uniforms;return ot}function R(P,w){let ot;for(let pt=0,Ut=u.length;pt<Ut;pt++){let $=u[pt];if($.cacheKey===w){ot=$,++ot.usedTimes;break}}return ot===void 0&&(ot=new g2(i,w,P,r),u.push(ot)),ot}function T(P){if(--P.usedTimes===0){let w=u.indexOf(P);u[w]=u[u.length-1],u.pop(),P.destroy()}}function L(P){c.remove(P)}function Y(){c.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:b,acquireProgram:R,releaseProgram:T,releaseShaderCache:L,programs:u,dispose:Y}}function v2(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function _2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function D0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function U0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,m,y,_,f){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:m,groupOrder:y,renderOrder:d.renderOrder,z:_,group:f},i[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=m,x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=_,x.group=f),t++,x}function o(d,p,m,y,_,f){let x=a(d,p,m,y,_,f);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):e.push(x)}function c(d,p,m,y,_,f){let x=a(d,p,m,y,_,f);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,p){e.length>1&&e.sort(d||_2),n.length>1&&n.sort(p||D0),s.length>1&&s.sort(p||D0)}function h(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:u}}function M2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new U0,i.set(n,[a])):s>=r.length?(a=new U0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function b2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new on};break;case"SpotLight":e={position:new V,direction:new V,color:new on,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new on,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new on,groundColor:new on};break;case"RectAreaLight":e={color:new on,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function S2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var E2=0;function w2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T2(i,t){let e=new b2,n=S2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new V);let r=new V,a=new Dn,o=new Dn;function c(h,d){let p=0,m=0,y=0;for(let pt=0;pt<9;pt++)s.probe[pt].set(0,0,0);let _=0,f=0,x=0,C=0,M=0,b=0,R=0,T=0,L=0,Y=0,P=0;h.sort(w2);let w=d===!0?Math.PI:1;for(let pt=0,Ut=h.length;pt<Ut;pt++){let $=h[pt],ct=$.color,Q=$.intensity,ut=$.distance,xt=$.shadow&&$.shadow.map?$.shadow.map.texture:null;if($.isAmbientLight)p+=ct.r*Q*w,m+=ct.g*Q*w,y+=ct.b*Q*w;else if($.isLightProbe){for(let It=0;It<9;It++)s.probe[It].addScaledVector($.sh.coefficients[It],Q);P++}else if($.isDirectionalLight){let It=e.get($);if(It.color.copy($.color).multiplyScalar($.intensity*w),$.castShadow){let Tt=$.shadow,Jt=n.get($);Jt.shadowBias=Tt.bias,Jt.shadowNormalBias=Tt.normalBias,Jt.shadowRadius=Tt.radius,Jt.shadowMapSize=Tt.mapSize,s.directionalShadow[_]=Jt,s.directionalShadowMap[_]=xt,s.directionalShadowMatrix[_]=$.shadow.matrix,b++}s.directional[_]=It,_++}else if($.isSpotLight){let It=e.get($);It.position.setFromMatrixPosition($.matrixWorld),It.color.copy(ct).multiplyScalar(Q*w),It.distance=ut,It.coneCos=Math.cos($.angle),It.penumbraCos=Math.cos($.angle*(1-$.penumbra)),It.decay=$.decay,s.spot[x]=It;let Tt=$.shadow;if($.map&&(s.spotLightMap[L]=$.map,L++,Tt.updateMatrices($),$.castShadow&&Y++),s.spotLightMatrix[x]=Tt.matrix,$.castShadow){let Jt=n.get($);Jt.shadowBias=Tt.bias,Jt.shadowNormalBias=Tt.normalBias,Jt.shadowRadius=Tt.radius,Jt.shadowMapSize=Tt.mapSize,s.spotShadow[x]=Jt,s.spotShadowMap[x]=xt,T++}x++}else if($.isRectAreaLight){let It=e.get($);It.color.copy(ct).multiplyScalar(Q),It.halfWidth.set($.width*.5,0,0),It.halfHeight.set(0,$.height*.5,0),s.rectArea[C]=It,C++}else if($.isPointLight){let It=e.get($);if(It.color.copy($.color).multiplyScalar($.intensity*w),It.distance=$.distance,It.decay=$.decay,$.castShadow){let Tt=$.shadow,Jt=n.get($);Jt.shadowBias=Tt.bias,Jt.shadowNormalBias=Tt.normalBias,Jt.shadowRadius=Tt.radius,Jt.shadowMapSize=Tt.mapSize,Jt.shadowCameraNear=Tt.camera.near,Jt.shadowCameraFar=Tt.camera.far,s.pointShadow[f]=Jt,s.pointShadowMap[f]=xt,s.pointShadowMatrix[f]=$.shadow.matrix,R++}s.point[f]=It,f++}else if($.isHemisphereLight){let It=e.get($);It.skyColor.copy($.color).multiplyScalar(Q*w),It.groundColor.copy($.groundColor).multiplyScalar(Q*w),s.hemi[M]=It,M++}}C>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pe.LTC_FLOAT_1,s.rectAreaLTC2=Pe.LTC_FLOAT_2):(s.rectAreaLTC1=Pe.LTC_HALF_1,s.rectAreaLTC2=Pe.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pe.LTC_FLOAT_1,s.rectAreaLTC2=Pe.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Pe.LTC_HALF_1,s.rectAreaLTC2=Pe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=y;let ot=s.hash;(ot.directionalLength!==_||ot.pointLength!==f||ot.spotLength!==x||ot.rectAreaLength!==C||ot.hemiLength!==M||ot.numDirectionalShadows!==b||ot.numPointShadows!==R||ot.numSpotShadows!==T||ot.numSpotMaps!==L||ot.numLightProbes!==P)&&(s.directional.length=_,s.spot.length=x,s.rectArea.length=C,s.point.length=f,s.hemi.length=M,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=T+L-Y,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=P,ot.directionalLength=_,ot.pointLength=f,ot.spotLength=x,ot.rectAreaLength=C,ot.hemiLength=M,ot.numDirectionalShadows=b,ot.numPointShadows=R,ot.numSpotShadows=T,ot.numSpotMaps=L,ot.numLightProbes=P,s.version=E2++)}function u(h,d){let p=0,m=0,y=0,_=0,f=0,x=d.matrixWorldInverse;for(let C=0,M=h.length;C<M;C++){let b=h[C];if(b.isDirectionalLight){let R=s.directional[p];R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(x),p++}else if(b.isSpotLight){let R=s.spot[y];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(x),y++}else if(b.isRectAreaLight){let R=s.rectArea[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),o.identity(),a.copy(b.matrixWorld),a.premultiply(x),o.extractRotation(a),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let R=s.point[m];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(x),m++}else if(b.isHemisphereLight){let R=s.hemi[f];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(x),f++}}}return{setup:c,setupView:u,state:s}}function N0(i,t){let e=new T2(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(d){n.push(d)}function o(d){s.push(d)}function c(d){e.setup(n,d)}function u(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function A2(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new N0(i,t),e.set(r,[c])):a>=o.length?(c=new N0(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Jf=class extends yr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=by,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jf=class extends yr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},R2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function P2(i,t,e){let n=new Dl,s=new ge,r=new ge,a=new Fn,o=new Jf({depthPacking:Sy}),c=new jf,u={},h=e.maxTextureSize,d={[oo]:ts,[ts]:oo,[pn]:pn},p=new Ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:R2,fragmentShader:C2}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new wn;y.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $e(y,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=K0;let x=this.type;this.render=function(T,L,Y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;let P=i.getRenderTarget(),w=i.getActiveCubeFace(),ot=i.getActiveMipmapLevel(),pt=i.state;pt.setBlending(io),pt.buffers.color.setClear(1,1,1,1),pt.buffers.depth.setTest(!0),pt.setScissorTest(!1);let Ut=x!==Lr&&this.type===Lr,$=x===Lr&&this.type!==Lr;for(let ct=0,Q=T.length;ct<Q;ct++){let ut=T[ct],xt=ut.shadow;if(xt===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(xt.autoUpdate===!1&&xt.needsUpdate===!1)continue;s.copy(xt.mapSize);let It=xt.getFrameExtents();if(s.multiply(It),r.copy(xt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/It.x),s.x=r.x*It.x,xt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/It.y),s.y=r.y*It.y,xt.mapSize.y=r.y)),xt.map===null||Ut===!0||$===!0){let Jt=this.type!==Lr?{minFilter:Ai,magFilter:Ai}:{};xt.map!==null&&xt.map.dispose(),xt.map=new Ur(s.x,s.y,Jt),xt.map.texture.name=ut.name+".shadowMap",xt.camera.updateProjectionMatrix()}i.setRenderTarget(xt.map),i.clear();let Tt=xt.getViewportCount();for(let Jt=0;Jt<Tt;Jt++){let pe=xt.getViewport(Jt);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),pt.viewport(a),xt.updateMatrices(ut,Jt),n=xt.getFrustum(),b(L,Y,xt.camera,ut,this.type)}xt.isPointLightShadow!==!0&&this.type===Lr&&C(xt,Y),xt.needsUpdate=!1}x=this.type,f.needsUpdate=!1,i.setRenderTarget(P,w,ot)};function C(T,L){let Y=t.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ur(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(L,null,Y,p,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(L,null,Y,m,_,null)}function M(T,L,Y,P){let w=null,ot=Y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(ot!==void 0)w=ot;else if(w=Y.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let pt=w.uuid,Ut=L.uuid,$=u[pt];$===void 0&&($={},u[pt]=$);let ct=$[Ut];ct===void 0&&(ct=w.clone(),$[Ut]=ct,L.addEventListener("dispose",R)),w=ct}if(w.visible=L.visible,w.wireframe=L.wireframe,P===Lr?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:d[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,Y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let pt=i.properties.get(w);pt.light=Y}return w}function b(T,L,Y,P,w){if(T.visible===!1)return;if(T.layers.test(L.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===Lr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld);let Ut=t.update(T),$=T.material;if(Array.isArray($)){let ct=Ut.groups;for(let Q=0,ut=ct.length;Q<ut;Q++){let xt=ct[Q],It=$[xt.materialIndex];if(It&&It.visible){let Tt=M(T,It,P,w);T.onBeforeShadow(i,T,L,Y,Ut,Tt,xt),i.renderBufferDirect(Y,null,Ut,Tt,T,xt),T.onAfterShadow(i,T,L,Y,Ut,Tt,xt)}}}else if($.visible){let ct=M(T,$,P,w);T.onBeforeShadow(i,T,L,Y,Ut,ct,null),i.renderBufferDirect(Y,null,Ut,ct,T,null),T.onAfterShadow(i,T,L,Y,Ut,ct,null)}}let pt=T.children;for(let Ut=0,$=pt.length;Ut<$;Ut++)b(pt[Ut],L,Y,P,w)}function R(T){T.target.removeEventListener("dispose",R);for(let Y in u){let P=u[Y],w=T.target.uuid;w in P&&(P[w].dispose(),delete P[w])}}}function L2(i,t,e){let n=e.isWebGL2;function s(){let G=!1,Pt=new Fn,jt=null,re=new Fn(0,0,0,0);return{setMask:function(fe){jt!==fe&&!G&&(i.colorMask(fe,fe,fe,fe),jt=fe)},setLocked:function(fe){G=fe},setClear:function(fe,Ne,ne,Ue,Ge){Ge===!0&&(fe*=Ue,Ne*=Ue,ne*=Ue),Pt.set(fe,Ne,ne,Ue),re.equals(Pt)===!1&&(i.clearColor(fe,Ne,ne,Ue),re.copy(Pt))},reset:function(){G=!1,jt=null,re.set(-1,0,0,0)}}}function r(){let G=!1,Pt=null,jt=null,re=null;return{setTest:function(fe){fe?Ze(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(fe){Pt!==fe&&!G&&(i.depthMask(fe),Pt=fe)},setFunc:function(fe){if(jt!==fe){switch(fe){case Qx:i.depthFunc(i.NEVER);break;case ty:i.depthFunc(i.ALWAYS);break;case ey:i.depthFunc(i.LESS);break;case Qc:i.depthFunc(i.LEQUAL);break;case ny:i.depthFunc(i.EQUAL);break;case iy:i.depthFunc(i.GEQUAL);break;case sy:i.depthFunc(i.GREATER);break;case ry:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}jt=fe}},setLocked:function(fe){G=fe},setClear:function(fe){re!==fe&&(i.clearDepth(fe),re=fe)},reset:function(){G=!1,Pt=null,jt=null,re=null}}}function a(){let G=!1,Pt=null,jt=null,re=null,fe=null,Ne=null,ne=null,Ue=null,Ge=null;return{setTest:function(ze){G||(ze?Ze(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(ze){Pt!==ze&&!G&&(i.stencilMask(ze),Pt=ze)},setFunc:function(ze,sn,mn){(jt!==ze||re!==sn||fe!==mn)&&(i.stencilFunc(ze,sn,mn),jt=ze,re=sn,fe=mn)},setOp:function(ze,sn,mn){(Ne!==ze||ne!==sn||Ue!==mn)&&(i.stencilOp(ze,sn,mn),Ne=ze,ne=sn,Ue=mn)},setLocked:function(ze){G=ze},setClear:function(ze){Ge!==ze&&(i.clearStencil(ze),Ge=ze)},reset:function(){G=!1,Pt=null,jt=null,re=null,fe=null,Ne=null,ne=null,Ue=null,Ge=null}}}let o=new s,c=new r,u=new a,h=new WeakMap,d=new WeakMap,p={},m={},y=new WeakMap,_=[],f=null,x=!1,C=null,M=null,b=null,R=null,T=null,L=null,Y=null,P=new on(0,0,0),w=0,ot=!1,pt=null,Ut=null,$=null,ct=null,Q=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),xt=!1,It=0,Tt=i.getParameter(i.VERSION);Tt.indexOf("WebGL")!==-1?(It=parseFloat(/^WebGL (\d)/.exec(Tt)[1]),xt=It>=1):Tt.indexOf("OpenGL ES")!==-1&&(It=parseFloat(/^OpenGL ES (\d)/.exec(Tt)[1]),xt=It>=2);let Jt=null,pe={},At=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),he=new Fn().fromArray(At),Me=new Fn().fromArray(ie);function Te(G,Pt,jt,re){let fe=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(G,Ne),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<jt;ne++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(Pt,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(Pt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return Ne}let He={};He[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(He[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),Ze(i.DEPTH_TEST),c.setFunc(Qc),Ae(!1),O(mm),Ze(i.CULL_FACE),Kt(io);function Ze(G){p[G]!==!0&&(i.enable(G),p[G]=!0)}function Ie(G){p[G]!==!1&&(i.disable(G),p[G]=!1)}function ce(G,Pt){return m[G]!==Pt?(i.bindFramebuffer(G,Pt),m[G]=Pt,n&&(G===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Pt),G===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Pt)),!0):!1}function X(G,Pt){let jt=_,re=!1;if(G)if(jt=y.get(Pt),jt===void 0&&(jt=[],y.set(Pt,jt)),G.isWebGLMultipleRenderTargets){let fe=G.texture;if(jt.length!==fe.length||jt[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,ne=fe.length;Ne<ne;Ne++)jt[Ne]=i.COLOR_ATTACHMENT0+Ne;jt.length=fe.length,re=!0}}else jt[0]!==i.COLOR_ATTACHMENT0&&(jt[0]=i.COLOR_ATTACHMENT0,re=!0);else jt[0]!==i.BACK&&(jt[0]=i.BACK,re=!0);re&&(e.isWebGL2?i.drawBuffers(jt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(jt))}function se(G){return f!==G?(i.useProgram(G),f=G,!0):!1}let kt={[Ao]:i.FUNC_ADD,[Bx]:i.FUNC_SUBTRACT,[zx]:i.FUNC_REVERSE_SUBTRACT};if(n)kt[vm]=i.MIN,kt[_m]=i.MAX;else{let G=t.get("EXT_blend_minmax");G!==null&&(kt[vm]=G.MIN_EXT,kt[_m]=G.MAX_EXT)}let Mt={[kx]:i.ZERO,[Hx]:i.ONE,[Vx]:i.SRC_COLOR,[If]:i.SRC_ALPHA,[$x]:i.SRC_ALPHA_SATURATE,[qx]:i.DST_COLOR,[Wx]:i.DST_ALPHA,[Gx]:i.ONE_MINUS_SRC_COLOR,[Df]:i.ONE_MINUS_SRC_ALPHA,[Yx]:i.ONE_MINUS_DST_COLOR,[Xx]:i.ONE_MINUS_DST_ALPHA,[Zx]:i.CONSTANT_COLOR,[Jx]:i.ONE_MINUS_CONSTANT_COLOR,[jx]:i.CONSTANT_ALPHA,[Kx]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(G,Pt,jt,re,fe,Ne,ne,Ue,Ge,ze){if(G===io){x===!0&&(Ie(i.BLEND),x=!1);return}if(x===!1&&(Ze(i.BLEND),x=!0),G!==Fx){if(G!==C||ze!==ot){if((M!==Ao||T!==Ao)&&(i.blendEquation(i.FUNC_ADD),M=Ao,T=Ao),ze)switch(G){case Ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gm:i.blendFunc(i.ONE,i.ONE);break;case xm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ym:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ym:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,R=null,L=null,Y=null,P.set(0,0,0),w=0,C=G,ot=ze}return}fe=fe||Pt,Ne=Ne||jt,ne=ne||re,(Pt!==M||fe!==T)&&(i.blendEquationSeparate(kt[Pt],kt[fe]),M=Pt,T=fe),(jt!==b||re!==R||Ne!==L||ne!==Y)&&(i.blendFuncSeparate(Mt[jt],Mt[re],Mt[Ne],Mt[ne]),b=jt,R=re,L=Ne,Y=ne),(Ue.equals(P)===!1||Ge!==w)&&(i.blendColor(Ue.r,Ue.g,Ue.b,Ge),P.copy(Ue),w=Ge),C=G,ot=!1}function Se(G,Pt){G.side===pn?Ie(i.CULL_FACE):Ze(i.CULL_FACE);let jt=G.side===ts;Pt&&(jt=!jt),Ae(jt),G.blending===Ca&&G.transparent===!1?Kt(io):Kt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),o.setMask(G.colorWrite);let re=G.stencilWrite;u.setTest(re),re&&(u.setMask(G.stencilWriteMask),u.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),u.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),dt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ze(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(G){pt!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),pt=G)}function O(G){G!==Nx?(Ze(i.CULL_FACE),G!==Ut&&(G===mm?i.cullFace(i.BACK):G===Ox?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),Ut=G}function D(G){G!==$&&(xt&&i.lineWidth(G),$=G)}function dt(G,Pt,jt){G?(Ze(i.POLYGON_OFFSET_FILL),(ct!==Pt||Q!==jt)&&(i.polygonOffset(Pt,jt),ct=Pt,Q=jt)):Ie(i.POLYGON_OFFSET_FILL)}function ue(G){G?Ze(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function _e(G){G===void 0&&(G=i.TEXTURE0+ut-1),Jt!==G&&(i.activeTexture(G),Jt=G)}function xe(G,Pt,jt){jt===void 0&&(Jt===null?jt=i.TEXTURE0+ut-1:jt=Jt);let re=pe[jt];re===void 0&&(re={type:void 0,texture:void 0},pe[jt]=re),(re.type!==G||re.texture!==Pt)&&(Jt!==jt&&(i.activeTexture(jt),Jt=jt),i.bindTexture(G,Pt||He[G]),re.type=G,re.texture=Pt)}function Ye(){let G=pe[Jt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ae(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ve(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function cn(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gn(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function et(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ht(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function yt(G){he.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),he.copy(G))}function te(G){Me.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Me.copy(G))}function ye(G,Pt){let jt=d.get(Pt);jt===void 0&&(jt=new WeakMap,d.set(Pt,jt));let re=jt.get(G);re===void 0&&(re=i.getUniformBlockIndex(Pt,G.name),jt.set(G,re))}function Qt(G,Pt){let re=d.get(Pt).get(G);h.get(Pt)!==re&&(i.uniformBlockBinding(Pt,re,G.__bindingPointIndex),h.set(Pt,re))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Jt=null,pe={},m={},y=new WeakMap,_=[],f=null,x=!1,C=null,M=null,b=null,R=null,T=null,L=null,Y=null,P=new on(0,0,0),w=0,ot=!1,pt=null,Ut=null,$=null,ct=null,Q=null,he.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:Ze,disable:Ie,bindFramebuffer:ce,drawBuffers:X,useProgram:se,setBlending:Kt,setMaterial:Se,setFlipSided:Ae,setCullFace:O,setLineWidth:D,setPolygonOffset:dt,setScissorTest:ue,activeTexture:_e,bindTexture:xe,unbindTexture:Ye,compressedTexImage2D:Le,compressedTexImage3D:ae,texImage2D:we,texImage3D:it,updateUBOMapping:ye,uniformBlockBinding:Qt,texStorage2D:et,texStorage3D:Ht,texSubImage2D:Ve,texSubImage3D:cn,compressedTexSubImage2D:me,compressedTexSubImage3D:gn,scissor:yt,viewport:te,reset:ht}}function I2(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,D){return m?new OffscreenCanvas(O,D):au("canvas")}function _(O,D,dt,ue){let _e=1;if((O.width>ue||O.height>ue)&&(_e=ue/Math.max(O.width,O.height)),_e<1||D===!0)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap){let xe=D?ou:Math.floor,Ye=xe(_e*O.width),Le=xe(_e*O.height);d===void 0&&(d=y(Ye,Le));let ae=dt?y(Ye,Le):d;return ae.width=Ye,ae.height=Le,ae.getContext("2d").drawImage(O,0,0,Ye,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+Ye+"x"+Le+")."),ae}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),O;return O}function f(O){return zf(O.width)&&zf(O.height)}function x(O){return o?!1:O.wrapS!==Ks||O.wrapT!==Ks||O.minFilter!==Ai&&O.minFilter!==ys}function C(O,D){return O.generateMipmaps&&D&&O.minFilter!==Ai&&O.minFilter!==ys}function M(O){i.generateMipmap(O)}function b(O,D,dt,ue,_e=!1){if(o===!1)return D;if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let xe=D;if(D===i.RED&&(dt===i.FLOAT&&(xe=i.R32F),dt===i.HALF_FLOAT&&(xe=i.R16F),dt===i.UNSIGNED_BYTE&&(xe=i.R8)),D===i.RED_INTEGER&&(dt===i.UNSIGNED_BYTE&&(xe=i.R8UI),dt===i.UNSIGNED_SHORT&&(xe=i.R16UI),dt===i.UNSIGNED_INT&&(xe=i.R32UI),dt===i.BYTE&&(xe=i.R8I),dt===i.SHORT&&(xe=i.R16I),dt===i.INT&&(xe=i.R32I)),D===i.RG&&(dt===i.FLOAT&&(xe=i.RG32F),dt===i.HALF_FLOAT&&(xe=i.RG16F),dt===i.UNSIGNED_BYTE&&(xe=i.RG8)),D===i.RGBA){let Ye=_e?nu:Vn.getTransfer(ue);dt===i.FLOAT&&(xe=i.RGBA32F),dt===i.HALF_FLOAT&&(xe=i.RGBA16F),dt===i.UNSIGNED_BYTE&&(xe=Ye===ri?i.SRGB8_ALPHA8:i.RGBA8),dt===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),dt===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&t.get("EXT_color_buffer_float"),xe}function R(O,D,dt){return C(O,dt)===!0||O.isFramebufferTexture&&O.minFilter!==Ai&&O.minFilter!==ys?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function T(O){return O===Ai||O===Mm||O===jh?i.NEAREST:i.LINEAR}function L(O){let D=O.target;D.removeEventListener("dispose",L),P(D),D.isVideoTexture&&h.delete(D)}function Y(O){let D=O.target;D.removeEventListener("dispose",Y),ot(D)}function P(O){let D=n.get(O);if(D.__webglInit===void 0)return;let dt=O.source,ue=p.get(dt);if(ue){let _e=ue[D.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&w(O),Object.keys(ue).length===0&&p.delete(dt)}n.remove(O)}function w(O){let D=n.get(O);i.deleteTexture(D.__webglTexture);let dt=O.source,ue=p.get(dt);delete ue[D.__cacheKey],a.memory.textures--}function ot(O){let D=O.texture,dt=n.get(O),ue=n.get(D);if(ue.__webglTexture!==void 0&&(i.deleteTexture(ue.__webglTexture),a.memory.textures--),O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(dt.__webglFramebuffer[_e]))for(let xe=0;xe<dt.__webglFramebuffer[_e].length;xe++)i.deleteFramebuffer(dt.__webglFramebuffer[_e][xe]);else i.deleteFramebuffer(dt.__webglFramebuffer[_e]);dt.__webglDepthbuffer&&i.deleteRenderbuffer(dt.__webglDepthbuffer[_e])}else{if(Array.isArray(dt.__webglFramebuffer))for(let _e=0;_e<dt.__webglFramebuffer.length;_e++)i.deleteFramebuffer(dt.__webglFramebuffer[_e]);else i.deleteFramebuffer(dt.__webglFramebuffer);if(dt.__webglDepthbuffer&&i.deleteRenderbuffer(dt.__webglDepthbuffer),dt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(dt.__webglMultisampledFramebuffer),dt.__webglColorRenderbuffer)for(let _e=0;_e<dt.__webglColorRenderbuffer.length;_e++)dt.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(dt.__webglColorRenderbuffer[_e]);dt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(dt.__webglDepthRenderbuffer)}if(O.isWebGLMultipleRenderTargets)for(let _e=0,xe=D.length;_e<xe;_e++){let Ye=n.get(D[_e]);Ye.__webglTexture&&(i.deleteTexture(Ye.__webglTexture),a.memory.textures--),n.remove(D[_e])}n.remove(D),n.remove(O)}let pt=0;function Ut(){pt=0}function $(){let O=pt;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),pt+=1,O}function ct(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function Q(O,D){let dt=n.get(O);if(O.isVideoTexture&&Se(O),O.isRenderTargetTexture===!1&&O.version>0&&dt.__version!==O.version){let ue=O.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(dt,O,D);return}}e.bindTexture(i.TEXTURE_2D,dt.__webglTexture,i.TEXTURE0+D)}function ut(O,D){let dt=n.get(O);if(O.version>0&&dt.__version!==O.version){he(dt,O,D);return}e.bindTexture(i.TEXTURE_2D_ARRAY,dt.__webglTexture,i.TEXTURE0+D)}function xt(O,D){let dt=n.get(O);if(O.version>0&&dt.__version!==O.version){he(dt,O,D);return}e.bindTexture(i.TEXTURE_3D,dt.__webglTexture,i.TEXTURE0+D)}function It(O,D){let dt=n.get(O);if(O.version>0&&dt.__version!==O.version){Me(dt,O,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture,i.TEXTURE0+D)}let Tt={[ao]:i.REPEAT,[Ks]:i.CLAMP_TO_EDGE,[Of]:i.MIRRORED_REPEAT},Jt={[Ai]:i.NEAREST,[Mm]:i.NEAREST_MIPMAP_NEAREST,[jh]:i.NEAREST_MIPMAP_LINEAR,[ys]:i.LINEAR,[dy]:i.LINEAR_MIPMAP_NEAREST,[Cl]:i.LINEAR_MIPMAP_LINEAR},pe={[wy]:i.NEVER,[Ly]:i.ALWAYS,[Ty]:i.LESS,[lg]:i.LEQUAL,[Ay]:i.EQUAL,[Py]:i.GEQUAL,[Ry]:i.GREATER,[Cy]:i.NOTEQUAL};function At(O,D,dt){if(dt?(i.texParameteri(O,i.TEXTURE_WRAP_S,Tt[D.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Tt[D.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Tt[D.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Jt[D.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Jt[D.minFilter])):(i.texParameteri(O,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(O,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(D.wrapS!==Ks||D.wrapT!==Ks)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(O,i.TEXTURE_MAG_FILTER,T(D.magFilter)),i.texParameteri(O,i.TEXTURE_MIN_FILTER,T(D.minFilter)),D.minFilter!==Ai&&D.minFilter!==ys&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),D.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,pe[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ue=t.get("EXT_texture_filter_anisotropic");if(D.magFilter===Ai||D.minFilter!==jh&&D.minFilter!==Cl||D.type===no&&t.has("OES_texture_float_linear")===!1||o===!1&&D.type===Pl&&t.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(i.texParameterf(O,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function ie(O,D){let dt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",L));let ue=D.source,_e=p.get(ue);_e===void 0&&(_e={},p.set(ue,_e));let xe=ct(D);if(xe!==O.__cacheKey){_e[xe]===void 0&&(_e[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,dt=!0),_e[xe].usedTimes++;let Ye=_e[O.__cacheKey];Ye!==void 0&&(_e[O.__cacheKey].usedTimes--,Ye.usedTimes===0&&w(D)),O.__cacheKey=xe,O.__webglTexture=_e[xe].texture}return dt}function he(O,D,dt){let ue=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ue=i.TEXTURE_3D);let _e=ie(O,D),xe=D.source;e.bindTexture(ue,O.__webglTexture,i.TEXTURE0+dt);let Ye=n.get(xe);if(xe.version!==Ye.__version||_e===!0){e.activeTexture(i.TEXTURE0+dt);let Le=Vn.getPrimaries(Vn.workingColorSpace),ae=D.colorSpace===Vs?null:Vn.getPrimaries(D.colorSpace),Ve=D.colorSpace===Vs||Le===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let cn=x(D)&&f(D.image)===!1,me=_(D.image,cn,!1,s.maxTextureSize);me=Ae(D,me);let gn=f(me)||o,et=r.convert(D.format,D.colorSpace),Ht=r.convert(D.type),we=b(D.internalFormat,et,Ht,D.colorSpace,D.isVideoTexture);At(ue,D,gn);let it,yt=D.mipmaps,te=o&&D.isVideoTexture!==!0&&we!==og,ye=Ye.__version===void 0||_e===!0,Qt=R(D,me,gn);if(D.isDepthTexture)we=i.DEPTH_COMPONENT,o?D.type===no?we=i.DEPTH_COMPONENT32F:D.type===eo?we=i.DEPTH_COMPONENT24:D.type===Co?we=i.DEPTH24_STENCIL8:we=i.DEPTH_COMPONENT16:D.type===no&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Po&&we===i.DEPTH_COMPONENT&&D.type!==wd&&D.type!==eo&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=eo,Ht=r.convert(D.type)),D.format===Ua&&we===i.DEPTH_COMPONENT&&(we=i.DEPTH_STENCIL,D.type!==Co&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=Co,Ht=r.convert(D.type))),ye&&(te?e.texStorage2D(i.TEXTURE_2D,1,we,me.width,me.height):e.texImage2D(i.TEXTURE_2D,0,we,me.width,me.height,0,et,Ht,null));else if(D.isDataTexture)if(yt.length>0&&gn){te&&ye&&e.texStorage2D(i.TEXTURE_2D,Qt,we,yt[0].width,yt[0].height);for(let ht=0,G=yt.length;ht<G;ht++)it=yt[ht],te?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,it.width,it.height,et,Ht,it.data):e.texImage2D(i.TEXTURE_2D,ht,we,it.width,it.height,0,et,Ht,it.data);D.generateMipmaps=!1}else te?(ye&&e.texStorage2D(i.TEXTURE_2D,Qt,we,me.width,me.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,et,Ht,me.data)):e.texImage2D(i.TEXTURE_2D,0,we,me.width,me.height,0,et,Ht,me.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){te&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,we,yt[0].width,yt[0].height,me.depth);for(let ht=0,G=yt.length;ht<G;ht++)it=yt[ht],D.format!==Qs?et!==null?te?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,it.width,it.height,me.depth,et,it.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,we,it.width,it.height,me.depth,0,it.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,it.width,it.height,me.depth,et,Ht,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,we,it.width,it.height,me.depth,0,et,Ht,it.data)}else{te&&ye&&e.texStorage2D(i.TEXTURE_2D,Qt,we,yt[0].width,yt[0].height);for(let ht=0,G=yt.length;ht<G;ht++)it=yt[ht],D.format!==Qs?et!==null?te?e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,it.width,it.height,et,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,we,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,it.width,it.height,et,Ht,it.data):e.texImage2D(i.TEXTURE_2D,ht,we,it.width,it.height,0,et,Ht,it.data)}else if(D.isDataArrayTexture)te?(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,we,me.width,me.height,me.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,et,Ht,me.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,we,me.width,me.height,me.depth,0,et,Ht,me.data);else if(D.isData3DTexture)te?(ye&&e.texStorage3D(i.TEXTURE_3D,Qt,we,me.width,me.height,me.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,et,Ht,me.data)):e.texImage3D(i.TEXTURE_3D,0,we,me.width,me.height,me.depth,0,et,Ht,me.data);else if(D.isFramebufferTexture){if(ye)if(te)e.texStorage2D(i.TEXTURE_2D,Qt,we,me.width,me.height);else{let ht=me.width,G=me.height;for(let Pt=0;Pt<Qt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,we,ht,G,0,et,Ht,null),ht>>=1,G>>=1}}else if(yt.length>0&&gn){te&&ye&&e.texStorage2D(i.TEXTURE_2D,Qt,we,yt[0].width,yt[0].height);for(let ht=0,G=yt.length;ht<G;ht++)it=yt[ht],te?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,et,Ht,it):e.texImage2D(i.TEXTURE_2D,ht,we,et,Ht,it);D.generateMipmaps=!1}else te?(ye&&e.texStorage2D(i.TEXTURE_2D,Qt,we,me.width,me.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,et,Ht,me)):e.texImage2D(i.TEXTURE_2D,0,we,et,Ht,me);C(D,gn)&&M(ue),Ye.__version=xe.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Me(O,D,dt){if(D.image.length!==6)return;let ue=ie(O,D),_e=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+dt);let xe=n.get(_e);if(_e.version!==xe.__version||ue===!0){e.activeTexture(i.TEXTURE0+dt);let Ye=Vn.getPrimaries(Vn.workingColorSpace),Le=D.colorSpace===Vs?null:Vn.getPrimaries(D.colorSpace),ae=D.colorSpace===Vs||Ye===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Ve=D.isCompressedTexture||D.image[0].isCompressedTexture,cn=D.image[0]&&D.image[0].isDataTexture,me=[];for(let ht=0;ht<6;ht++)!Ve&&!cn?me[ht]=_(D.image[ht],!1,!0,s.maxCubemapSize):me[ht]=cn?D.image[ht].image:D.image[ht],me[ht]=Ae(D,me[ht]);let gn=me[0],et=f(gn)||o,Ht=r.convert(D.format,D.colorSpace),we=r.convert(D.type),it=b(D.internalFormat,Ht,we,D.colorSpace),yt=o&&D.isVideoTexture!==!0,te=xe.__version===void 0||ue===!0,ye=R(D,gn,et);At(i.TEXTURE_CUBE_MAP,D,et);let Qt;if(Ve){yt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,it,gn.width,gn.height);for(let ht=0;ht<6;ht++){Qt=me[ht].mipmaps;for(let G=0;G<Qt.length;G++){let Pt=Qt[G];D.format!==Qs?Ht!==null?yt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,G,0,0,Pt.width,Pt.height,Ht,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,G,it,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,G,0,0,Pt.width,Pt.height,Ht,we,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,G,it,Pt.width,Pt.height,0,Ht,we,Pt.data)}}}else{Qt=D.mipmaps,yt&&te&&(Qt.length>0&&ye++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ye,it,me[0].width,me[0].height));for(let ht=0;ht<6;ht++)if(cn){yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,me[ht].width,me[ht].height,Ht,we,me[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,it,me[ht].width,me[ht].height,0,Ht,we,me[ht].data);for(let G=0;G<Qt.length;G++){let jt=Qt[G].image[ht].image;yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,G+1,0,0,jt.width,jt.height,Ht,we,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,G+1,it,jt.width,jt.height,0,Ht,we,jt.data)}}else{yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Ht,we,me[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,it,Ht,we,me[ht]);for(let G=0;G<Qt.length;G++){let Pt=Qt[G];yt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,G+1,0,0,Ht,we,Pt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,G+1,it,Ht,we,Pt.image[ht])}}}C(D,et)&&M(i.TEXTURE_CUBE_MAP),xe.__version=_e.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Te(O,D,dt,ue,_e,xe){let Ye=r.convert(dt.format,dt.colorSpace),Le=r.convert(dt.type),ae=b(dt.internalFormat,Ye,Le,dt.colorSpace);if(!n.get(D).__hasExternalTextures){let cn=Math.max(1,D.width>>xe),me=Math.max(1,D.height>>xe);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?e.texImage3D(_e,xe,ae,cn,me,D.depth,0,Ye,Le,null):e.texImage2D(_e,xe,ae,cn,me,0,Ye,Le,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Kt(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,_e,n.get(dt).__webglTexture,0,Mt(D)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,_e,n.get(dt).__webglTexture,xe),e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(O,D,dt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),D.depthBuffer&&!D.stencilBuffer){let ue=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(dt||Kt(D)){let _e=D.depthTexture;_e&&_e.isDepthTexture&&(_e.type===no?ue=i.DEPTH_COMPONENT32F:_e.type===eo&&(ue=i.DEPTH_COMPONENT24));let xe=Mt(D);Kt(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,ue,D.width,D.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,ue,D.width,D.height)}else i.renderbufferStorage(i.RENDERBUFFER,ue,D.width,D.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,O)}else if(D.depthBuffer&&D.stencilBuffer){let ue=Mt(D);dt&&Kt(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,i.DEPTH24_STENCIL8,D.width,D.height):Kt(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,i.DEPTH24_STENCIL8,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,O)}else{let ue=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let _e=0;_e<ue.length;_e++){let xe=ue[_e],Ye=r.convert(xe.format,xe.colorSpace),Le=r.convert(xe.type),ae=b(xe.internalFormat,Ye,Le,xe.colorSpace),Ve=Mt(D);dt&&Kt(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,ae,D.width,D.height):Kt(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ve,ae,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ae,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),Q(D.depthTexture,0);let ue=n.get(D.depthTexture).__webglTexture,_e=Mt(D);if(D.depthTexture.format===Po)Kt(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(D.depthTexture.format===Ua)Kt(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,_e):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ie(O){let D=n.get(O),dt=O.isWebGLCubeRenderTarget===!0;if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(dt)throw new Error("target.depthTexture not supported in Cube render targets");Ze(D.__webglFramebuffer,O)}else if(dt){D.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[ue]),D.__webglDepthbuffer[ue]=i.createRenderbuffer(),He(D.__webglDepthbuffer[ue],O,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer=i.createRenderbuffer(),He(D.__webglDepthbuffer,O,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(O,D,dt){let ue=n.get(O);D!==void 0&&Te(ue.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),dt!==void 0&&Ie(O)}function X(O){let D=O.texture,dt=n.get(O),ue=n.get(D);O.addEventListener("dispose",Y),O.isWebGLMultipleRenderTargets!==!0&&(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=D.version,a.memory.textures++);let _e=O.isWebGLCubeRenderTarget===!0,xe=O.isWebGLMultipleRenderTargets===!0,Ye=f(O)||o;if(_e){dt.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(o&&D.mipmaps&&D.mipmaps.length>0){dt.__webglFramebuffer[Le]=[];for(let ae=0;ae<D.mipmaps.length;ae++)dt.__webglFramebuffer[Le][ae]=i.createFramebuffer()}else dt.__webglFramebuffer[Le]=i.createFramebuffer()}else{if(o&&D.mipmaps&&D.mipmaps.length>0){dt.__webglFramebuffer=[];for(let Le=0;Le<D.mipmaps.length;Le++)dt.__webglFramebuffer[Le]=i.createFramebuffer()}else dt.__webglFramebuffer=i.createFramebuffer();if(xe)if(s.drawBuffers){let Le=O.texture;for(let ae=0,Ve=Le.length;ae<Ve;ae++){let cn=n.get(Le[ae]);cn.__webglTexture===void 0&&(cn.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&O.samples>0&&Kt(O)===!1){let Le=xe?D:[D];dt.__webglMultisampledFramebuffer=i.createFramebuffer(),dt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,dt.__webglMultisampledFramebuffer);for(let ae=0;ae<Le.length;ae++){let Ve=Le[ae];dt.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,dt.__webglColorRenderbuffer[ae]);let cn=r.convert(Ve.format,Ve.colorSpace),me=r.convert(Ve.type),gn=b(Ve.internalFormat,cn,me,Ve.colorSpace,O.isXRRenderTarget===!0),et=Mt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,gn,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,dt.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(dt.__webglDepthRenderbuffer=i.createRenderbuffer(),He(dt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){e.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),At(i.TEXTURE_CUBE_MAP,D,Ye);for(let Le=0;Le<6;Le++)if(o&&D.mipmaps&&D.mipmaps.length>0)for(let ae=0;ae<D.mipmaps.length;ae++)Te(dt.__webglFramebuffer[Le][ae],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ae);else Te(dt.__webglFramebuffer[Le],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);C(D,Ye)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xe){let Le=O.texture;for(let ae=0,Ve=Le.length;ae<Ve;ae++){let cn=Le[ae],me=n.get(cn);e.bindTexture(i.TEXTURE_2D,me.__webglTexture),At(i.TEXTURE_2D,cn,Ye),Te(dt.__webglFramebuffer,O,cn,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,0),C(cn,Ye)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let Le=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(o?Le=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Le,ue.__webglTexture),At(Le,D,Ye),o&&D.mipmaps&&D.mipmaps.length>0)for(let ae=0;ae<D.mipmaps.length;ae++)Te(dt.__webglFramebuffer[ae],O,D,i.COLOR_ATTACHMENT0,Le,ae);else Te(dt.__webglFramebuffer,O,D,i.COLOR_ATTACHMENT0,Le,0);C(D,Ye)&&M(Le),e.unbindTexture()}O.depthBuffer&&Ie(O)}function se(O){let D=f(O)||o,dt=O.isWebGLMultipleRenderTargets===!0?O.texture:[O.texture];for(let ue=0,_e=dt.length;ue<_e;ue++){let xe=dt[ue];if(C(xe,D)){let Ye=O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Le=n.get(xe).__webglTexture;e.bindTexture(Ye,Le),M(Ye),e.unbindTexture()}}}function kt(O){if(o&&O.samples>0&&Kt(O)===!1){let D=O.isWebGLMultipleRenderTargets?O.texture:[O.texture],dt=O.width,ue=O.height,_e=i.COLOR_BUFFER_BIT,xe=[],Ye=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(O),ae=O.isWebGLMultipleRenderTargets===!0;if(ae)for(let Ve=0;Ve<D.length;Ve++)e.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ve=0;Ve<D.length;Ve++){xe.push(i.COLOR_ATTACHMENT0+Ve),O.depthBuffer&&xe.push(Ye);let cn=Le.__ignoreDepthValues!==void 0?Le.__ignoreDepthValues:!1;if(cn===!1&&(O.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),ae&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ve]),cn===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ye]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ye])),ae){let me=n.get(D[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,dt,ue,0,0,dt,ue,_e,i.NEAREST),u&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Ve=0;Ve<D.length;Ve++){e.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ve]);let cn=n.get(D[Ve]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,cn,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}}function Mt(O){return Math.min(s.maxSamples,O.samples)}function Kt(O){let D=n.get(O);return o&&O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Se(O){let D=a.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function Ae(O,D){let dt=O.colorSpace,ue=O.format,_e=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||O.format===Bf||dt!==Dr&&dt!==Vs&&(Vn.getTransfer(dt)===ri?o===!1?t.has("EXT_sRGB")===!0&&ue===Qs?(O.format=Bf,O.minFilter=ys,O.generateMipmaps=!1):D=lu.sRGBToLinear(D):(ue!==Qs||_e!==ro)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",dt)),D}this.allocateTextureUnit=$,this.resetTextureUnits=Ut,this.setTexture2D=Q,this.setTexture2DArray=ut,this.setTexture3D=xt,this.setTextureCube=It,this.rebindTextures=ce,this.setupRenderTarget=X,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=Kt}function D2(i,t,e){let n=e.isWebGL2;function s(r,a=Vs){let o,c=Vn.getTransfer(a);if(r===ro)return i.UNSIGNED_BYTE;if(r===eg)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ng)return i.UNSIGNED_SHORT_5_5_5_1;if(r===py)return i.BYTE;if(r===my)return i.SHORT;if(r===wd)return i.UNSIGNED_SHORT;if(r===tg)return i.INT;if(r===eo)return i.UNSIGNED_INT;if(r===no)return i.FLOAT;if(r===Pl)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===gy)return i.ALPHA;if(r===Qs)return i.RGBA;if(r===xy)return i.LUMINANCE;if(r===yy)return i.LUMINANCE_ALPHA;if(r===Po)return i.DEPTH_COMPONENT;if(r===Ua)return i.DEPTH_STENCIL;if(r===Bf)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===vy)return i.RED;if(r===ig)return i.RED_INTEGER;if(r===_y)return i.RG;if(r===sg)return i.RG_INTEGER;if(r===rg)return i.RGBA_INTEGER;if(r===Kh||r===Qh||r===tf||r===ef)if(c===ri)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Kh)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Qh)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===tf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ef)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Kh)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Qh)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===tf)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ef)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bm||r===Sm||r===Em||r===wm)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===bm)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Em)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wm)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===og)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Tm||r===Am)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Tm)return c===ri?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Am)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Rm||r===Cm||r===Pm||r===Lm||r===Im||r===Dm||r===Um||r===Nm||r===Om||r===Fm||r===Bm||r===zm||r===km||r===Hm)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Rm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Cm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Pm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Lm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Im)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Um)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Nm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Om)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Fm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Bm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===km)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===nf||r===Vm||r===Gm)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===nf)return c===ri?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vm)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gm)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===My||r===Wm||r===Xm||r===qm)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===nf)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Wm)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xm)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===qm)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Co?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Kf=class extends Vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Rn=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},U2={type:"move"},Tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,n),x=this._getHandJoint(u,_);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,y=.005;u.inputState.pinching&&p>m+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=m-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(U2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Qf=class extends xr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,u=null,h=null,d=null,p=null,m=null,y=null,_=e.getContextAttributes(),f=null,x=null,C=[],M=[],b=new ge,R=null,T=new Vi;T.layers.enable(1),T.viewport=new Fn;let L=new Vi;L.layers.enable(2),L.viewport=new Fn;let Y=[T,L],P=new Kf;P.layers.enable(1),P.layers.enable(2);let w=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(At){let ie=C[At];return ie===void 0&&(ie=new Tl,C[At]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(At){let ie=C[At];return ie===void 0&&(ie=new Tl,C[At]=ie),ie.getGripSpace()},this.getHand=function(At){let ie=C[At];return ie===void 0&&(ie=new Tl,C[At]=ie),ie.getHandSpace()};function pt(At){let ie=M.indexOf(At.inputSource);if(ie===-1)return;let he=C[ie];he!==void 0&&(he.update(At.inputSource,At.frame,u||a),he.dispatchEvent({type:At.type,data:At.inputSource}))}function Ut(){s.removeEventListener("select",pt),s.removeEventListener("selectstart",pt),s.removeEventListener("selectend",pt),s.removeEventListener("squeeze",pt),s.removeEventListener("squeezestart",pt),s.removeEventListener("squeezeend",pt),s.removeEventListener("end",Ut),s.removeEventListener("inputsourceschange",$);for(let At=0;At<C.length;At++){let ie=M[At];ie!==null&&(M[At]=null,C[At].disconnect(ie))}w=null,ot=null,t.setRenderTarget(f),m=null,p=null,d=null,s=null,x=null,pe.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(At){r=At,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(At){o=At,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(At){u=At},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(At){if(s=At,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",pt),s.addEventListener("selectstart",pt),s.addEventListener("selectend",pt),s.addEventListener("squeeze",pt),s.addEventListener("squeezestart",pt),s.addEventListener("squeezeend",pt),s.addEventListener("end",Ut),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ie={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ie),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Ur(m.framebufferWidth,m.framebufferHeight,{format:Qs,type:ro,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let ie=null,he=null,Me=null;_.depth&&(Me=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ie=_.stencil?Ua:Po,he=_.stencil?Co:eo);let Te={colorFormat:e.RGBA8,depthFormat:Me,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Te),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new Ur(p.textureWidth,p.textureHeight,{format:Qs,type:ro,depthTexture:new yu(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let He=t.properties.get(x);He.__ignoreDepthValues=p.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function $(At){for(let ie=0;ie<At.removed.length;ie++){let he=At.removed[ie],Me=M.indexOf(he);Me>=0&&(M[Me]=null,C[Me].disconnect(he))}for(let ie=0;ie<At.added.length;ie++){let he=At.added[ie],Me=M.indexOf(he);if(Me===-1){for(let He=0;He<C.length;He++)if(He>=M.length){M.push(he),Me=He;break}else if(M[He]===null){M[He]=he,Me=He;break}if(Me===-1)break}let Te=C[Me];Te&&Te.connect(he)}}let ct=new V,Q=new V;function ut(At,ie,he){ct.setFromMatrixPosition(ie.matrixWorld),Q.setFromMatrixPosition(he.matrixWorld);let Me=ct.distanceTo(Q),Te=ie.projectionMatrix.elements,He=he.projectionMatrix.elements,Ze=Te[14]/(Te[10]-1),Ie=Te[14]/(Te[10]+1),ce=(Te[9]+1)/Te[5],X=(Te[9]-1)/Te[5],se=(Te[8]-1)/Te[0],kt=(He[8]+1)/He[0],Mt=Ze*se,Kt=Ze*kt,Se=Me/(-se+kt),Ae=Se*-se;ie.matrixWorld.decompose(At.position,At.quaternion,At.scale),At.translateX(Ae),At.translateZ(Se),At.matrixWorld.compose(At.position,At.quaternion,At.scale),At.matrixWorldInverse.copy(At.matrixWorld).invert();let O=Ze+Se,D=Ie+Se,dt=Mt-Ae,ue=Kt+(Me-Ae),_e=ce*Ie/D*O,xe=X*Ie/D*O;At.projectionMatrix.makePerspective(dt,ue,_e,xe,O,D),At.projectionMatrixInverse.copy(At.projectionMatrix).invert()}function xt(At,ie){ie===null?At.matrixWorld.copy(At.matrix):At.matrixWorld.multiplyMatrices(ie.matrixWorld,At.matrix),At.matrixWorldInverse.copy(At.matrixWorld).invert()}this.updateCamera=function(At){if(s===null)return;P.near=L.near=T.near=At.near,P.far=L.far=T.far=At.far,(w!==P.near||ot!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),w=P.near,ot=P.far);let ie=At.parent,he=P.cameras;xt(P,ie);for(let Me=0;Me<he.length;Me++)xt(he[Me],ie);he.length===2?ut(P,T,L):P.projectionMatrix.copy(T.projectionMatrix),It(At,P,ie)};function It(At,ie,he){he===null?At.matrix.copy(ie.matrixWorld):(At.matrix.copy(he.matrixWorld),At.matrix.invert(),At.matrix.multiply(ie.matrixWorld)),At.matrix.decompose(At.position,At.quaternion,At.scale),At.updateMatrixWorld(!0),At.projectionMatrix.copy(ie.projectionMatrix),At.projectionMatrixInverse.copy(ie.projectionMatrixInverse),At.isPerspectiveCamera&&(At.fov=Ll*2*Math.atan(1/At.projectionMatrix.elements[5]),At.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(At){c=At,p!==null&&(p.fixedFoveation=At),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=At)};let Tt=null;function Jt(At,ie){if(h=ie.getViewerPose(u||a),y=ie,h!==null){let he=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let Me=!1;he.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let Te=0;Te<he.length;Te++){let He=he[Te],Ze=null;if(m!==null)Ze=m.getViewport(He);else{let ce=d.getViewSubImage(p,He);Ze=ce.viewport,Te===0&&(t.setRenderTargetTextures(x,ce.colorTexture,p.ignoreDepthValues?void 0:ce.depthStencilTexture),t.setRenderTarget(x))}let Ie=Y[Te];Ie===void 0&&(Ie=new Vi,Ie.layers.enable(Te),Ie.viewport=new Fn,Y[Te]=Ie),Ie.matrix.fromArray(He.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(He.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Te===0&&(P.matrix.copy(Ie.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(Ie)}}for(let he=0;he<C.length;he++){let Me=M[he],Te=C[he];Me!==null&&Te!==void 0&&Te.update(Me,ie,u||a)}Tt&&Tt(At,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),y=null}let pe=new fg;pe.setAnimationLoop(Jt),this.setAnimationLoop=function(At){Tt=At},this.dispose=function(){}}};function N2(i,t){function e(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function n(f,x){x.color.getRGB(f.fogColor.value,hg(i)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function s(f,x,C,M,b){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(f,x):x.isMeshToonMaterial?(r(f,x),d(f,x)):x.isMeshPhongMaterial?(r(f,x),h(f,x)):x.isMeshStandardMaterial?(r(f,x),p(f,x),x.isMeshPhysicalMaterial&&m(f,x,b)):x.isMeshMatcapMaterial?(r(f,x),y(f,x)):x.isMeshDepthMaterial?r(f,x):x.isMeshDistanceMaterial?(r(f,x),_(f,x)):x.isMeshNormalMaterial?r(f,x):x.isLineBasicMaterial?(a(f,x),x.isLineDashedMaterial&&o(f,x)):x.isPointsMaterial?c(f,x,C,M):x.isSpriteMaterial?u(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,e(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===ts&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,e(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===ts&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,e(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,e(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);let C=t.get(x).envMap;if(C&&(f.envMap.value=C,f.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap){f.lightMap.value=x.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=x.lightMapIntensity*M,e(x.lightMap,f.lightMapTransform)}x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,f.aoMapTransform))}function a(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform))}function o(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function c(f,x,C,M){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*C,f.scale.value=M*.5,x.map&&(f.map.value=x.map,e(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function u(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function h(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function d(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function p(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,f.roughnessMapTransform)),t.get(x).envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function m(f,x,C){f.ior.value=x.ior,x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ts&&f.clearcoatNormalScale.value.negate())),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=C.texture,f.transmissionSamplerSize.value.set(C.width,C.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,f.specularIntensityMapTransform))}function y(f,x){x.matcap&&(f.matcap.value=x.matcap)}function _(f,x){let C=t.get(x).light;f.referencePosition.value.setFromMatrixPosition(C.matrixWorld),f.nearDistance.value=C.shadow.camera.near,f.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function O2(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(C,M){let b=M.program;n.uniformBlockBinding(C,b)}function u(C,M){let b=s[C.id];b===void 0&&(y(C),b=h(C),s[C.id]=b,C.addEventListener("dispose",f));let R=M.program;n.updateUBOMapping(C,R);let T=t.render.frame;r[C.id]!==T&&(p(C),r[C.id]=T)}function h(C){let M=d();C.__bindingPointIndex=M;let b=i.createBuffer(),R=C.__size,T=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){let M=s[C.id],b=C.uniforms,R=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,L=b.length;T<L;T++){let Y=Array.isArray(b[T])?b[T]:[b[T]];for(let P=0,w=Y.length;P<w;P++){let ot=Y[P];if(m(ot,T,P,R)===!0){let pt=ot.__offset,Ut=Array.isArray(ot.value)?ot.value:[ot.value],$=0;for(let ct=0;ct<Ut.length;ct++){let Q=Ut[ct],ut=_(Q);typeof Q=="number"||typeof Q=="boolean"?(ot.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,pt+$,ot.__data)):Q.isMatrix3?(ot.__data[0]=Q.elements[0],ot.__data[1]=Q.elements[1],ot.__data[2]=Q.elements[2],ot.__data[3]=0,ot.__data[4]=Q.elements[3],ot.__data[5]=Q.elements[4],ot.__data[6]=Q.elements[5],ot.__data[7]=0,ot.__data[8]=Q.elements[6],ot.__data[9]=Q.elements[7],ot.__data[10]=Q.elements[8],ot.__data[11]=0):(Q.toArray(ot.__data,$),$+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,pt,ot.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(C,M,b,R){let T=C.value,L=M+"_"+b;if(R[L]===void 0)return typeof T=="number"||typeof T=="boolean"?R[L]=T:R[L]=T.clone(),!0;{let Y=R[L];if(typeof T=="number"||typeof T=="boolean"){if(Y!==T)return R[L]=T,!0}else if(Y.equals(T)===!1)return Y.copy(T),!0}return!1}function y(C){let M=C.uniforms,b=0,R=16;for(let L=0,Y=M.length;L<Y;L++){let P=Array.isArray(M[L])?M[L]:[M[L]];for(let w=0,ot=P.length;w<ot;w++){let pt=P[w],Ut=Array.isArray(pt.value)?pt.value:[pt.value];for(let $=0,ct=Ut.length;$<ct;$++){let Q=Ut[$],ut=_(Q),xt=b%R;xt!==0&&R-xt<ut.boundary&&(b+=R-xt),pt.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),pt.__offset=b,b+=ut.storage}}}let T=b%R;return T>0&&(b+=R-T),C.__size=b,C.__cache={},this}function _(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function f(C){let M=C.target;M.removeEventListener("dispose",f);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:c,update:u,dispose:x}}var Ul=class{constructor(t={}){let{canvas:e=qy(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;let m=new Uint32Array(4),y=new Int32Array(4),_=null,f=null,x=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=On,this._useLegacyLights=!1,this.toneMapping=so,this.toneMappingExposure=1;let M=this,b=!1,R=0,T=0,L=null,Y=-1,P=null,w=new Fn,ot=new Fn,pt=null,Ut=new on(0),$=0,ct=e.width,Q=e.height,ut=1,xt=null,It=null,Tt=new Fn(0,0,ct,Q),Jt=new Fn(0,0,ct,Q),pe=!1,At=new Dl,ie=!1,he=!1,Me=null,Te=new Dn,He=new ge,Ze=new V,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function ce(){return L===null?ut:1}let X=n;function se(z,vt){for(let Ft=0;Ft<z.length;Ft++){let Vt=z[Ft],Nt=e.getContext(Vt,vt);if(Nt!==null)return Nt}return null}try{let z={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),X===null){let vt=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&vt.shift(),X=se(vt,z),X===null)throw se(vt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&X instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),X.getShaderPrecisionFormat===void 0&&(X.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let kt,Mt,Kt,Se,Ae,O,D,dt,ue,_e,xe,Ye,Le,ae,Ve,cn,me,gn,et,Ht,we,it,yt,te;function ye(){kt=new eb(X),Mt=new ZM(X,kt,t),kt.init(Mt),it=new D2(X,kt,Mt),Kt=new L2(X,kt,Mt),Se=new sb(X),Ae=new v2,O=new I2(X,kt,Kt,Ae,Mt,it,Se),D=new jM(M),dt=new tb(M),ue=new fv(X,Mt),yt=new YM(X,kt,ue,Mt),_e=new nb(X,ue,Se,yt),xe=new lb(X,_e,ue,Se),et=new ab(X,Mt,O),cn=new JM(Ae),Ye=new y2(M,D,dt,kt,Mt,yt,cn),Le=new N2(M,Ae),ae=new M2,Ve=new A2(kt,Mt),gn=new qM(M,D,dt,Kt,xe,p,c),me=new P2(M,xe,Mt),te=new O2(X,Se,Mt,Kt),Ht=new $M(X,kt,Se,Mt),we=new ib(X,kt,Se,Mt),Se.programs=Ye.programs,M.capabilities=Mt,M.extensions=kt,M.properties=Ae,M.renderLists=ae,M.shadowMap=me,M.state=Kt,M.info=Se}ye();let Qt=new Qf(M,X);this.xr=Qt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let z=kt.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=kt.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(z){z!==void 0&&(ut=z,this.setSize(ct,Q,!1))},this.getSize=function(z){return z.set(ct,Q)},this.setSize=function(z,vt,Ft=!0){if(Qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ct=z,Q=vt,e.width=Math.floor(z*ut),e.height=Math.floor(vt*ut),Ft===!0&&(e.style.width=z+"px",e.style.height=vt+"px"),this.setViewport(0,0,z,vt)},this.getDrawingBufferSize=function(z){return z.set(ct*ut,Q*ut).floor()},this.setDrawingBufferSize=function(z,vt,Ft){ct=z,Q=vt,ut=Ft,e.width=Math.floor(z*Ft),e.height=Math.floor(vt*Ft),this.setViewport(0,0,z,vt)},this.getCurrentViewport=function(z){return z.copy(w)},this.getViewport=function(z){return z.copy(Tt)},this.setViewport=function(z,vt,Ft,Vt){z.isVector4?Tt.set(z.x,z.y,z.z,z.w):Tt.set(z,vt,Ft,Vt),Kt.viewport(w.copy(Tt).multiplyScalar(ut).floor())},this.getScissor=function(z){return z.copy(Jt)},this.setScissor=function(z,vt,Ft,Vt){z.isVector4?Jt.set(z.x,z.y,z.z,z.w):Jt.set(z,vt,Ft,Vt),Kt.scissor(ot.copy(Jt).multiplyScalar(ut).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(z){Kt.setScissorTest(pe=z)},this.setOpaqueSort=function(z){xt=z},this.setTransparentSort=function(z){It=z},this.getClearColor=function(z){return z.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor.apply(gn,arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha.apply(gn,arguments)},this.clear=function(z=!0,vt=!0,Ft=!0){let Vt=0;if(z){let Nt=!1;if(L!==null){let Oe=L.texture.format;Nt=Oe===rg||Oe===sg||Oe===ig}if(Nt){let Oe=L.texture.type,Xe=Oe===ro||Oe===eo||Oe===wd||Oe===Co||Oe===eg||Oe===ng,rn=gn.getClearColor(),an=gn.getClearAlpha(),fn=rn.r,hn=rn.g,ln=rn.b;Xe?(m[0]=fn,m[1]=hn,m[2]=ln,m[3]=an,X.clearBufferuiv(X.COLOR,0,m)):(y[0]=fn,y[1]=hn,y[2]=ln,y[3]=an,X.clearBufferiv(X.COLOR,0,y))}else Vt|=X.COLOR_BUFFER_BIT}vt&&(Vt|=X.DEPTH_BUFFER_BIT),Ft&&(Vt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(Vt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),ae.dispose(),Ve.dispose(),Ae.dispose(),D.dispose(),dt.dispose(),xe.dispose(),yt.dispose(),te.dispose(),Ye.dispose(),Qt.dispose(),Qt.removeEventListener("sessionstart",Ge),Qt.removeEventListener("sessionend",ze),Me&&(Me.dispose(),Me=null),sn.stop()};function ht(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let z=Se.autoReset,vt=me.enabled,Ft=me.autoUpdate,Vt=me.needsUpdate,Nt=me.type;ye(),Se.autoReset=z,me.enabled=vt,me.autoUpdate=Ft,me.needsUpdate=Vt,me.type=Nt}function Pt(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function jt(z){let vt=z.target;vt.removeEventListener("dispose",jt),re(vt)}function re(z){fe(z),Ae.remove(z)}function fe(z){let vt=Ae.get(z).programs;vt!==void 0&&(vt.forEach(function(Ft){Ye.releaseProgram(Ft)}),z.isShaderMaterial&&Ye.releaseShaderCache(z))}this.renderBufferDirect=function(z,vt,Ft,Vt,Nt,Oe){vt===null&&(vt=Ie);let Xe=Nt.isMesh&&Nt.matrixWorld.determinant()<0,rn=Un(z,vt,Ft,Vt,Nt);Kt.setMaterial(Vt,Xe);let an=Ft.index,fn=1;if(Vt.wireframe===!0){if(an=_e.getWireframeAttribute(Ft),an===void 0)return;fn=2}let hn=Ft.drawRange,ln=Ft.attributes.position,kn=hn.start*fn,Si=(hn.start+hn.count)*fn;Oe!==null&&(kn=Math.max(kn,Oe.start*fn),Si=Math.min(Si,(Oe.start+Oe.count)*fn)),an!==null?(kn=Math.max(kn,0),Si=Math.min(Si,an.count)):ln!=null&&(kn=Math.max(kn,0),Si=Math.min(Si,ln.count));let ci=Si-kn;if(ci<0||ci===1/0)return;yt.setup(Nt,Vt,rn,Ft,an);let ds,ni=Ht;if(an!==null&&(ds=ue.get(an),ni=we,ni.setIndex(ds)),Nt.isMesh)Vt.wireframe===!0?(Kt.setLineWidth(Vt.wireframeLinewidth*ce()),ni.setMode(X.LINES)):ni.setMode(X.TRIANGLES);else if(Nt.isLine){let yn=Vt.linewidth;yn===void 0&&(yn=1),Kt.setLineWidth(yn*ce()),Nt.isLineSegments?ni.setMode(X.LINES):Nt.isLineLoop?ni.setMode(X.LINE_LOOP):ni.setMode(X.LINE_STRIP)}else Nt.isPoints?ni.setMode(X.POINTS):Nt.isSprite&&ni.setMode(X.TRIANGLES);if(Nt.isBatchedMesh)ni.renderMultiDraw(Nt._multiDrawStarts,Nt._multiDrawCounts,Nt._multiDrawCount);else if(Nt.isInstancedMesh)ni.renderInstances(kn,ci,Nt.count);else if(Ft.isInstancedBufferGeometry){let yn=Ft._maxInstanceCount!==void 0?Ft._maxInstanceCount:1/0,sr=Math.min(Ft.instanceCount,yn);ni.renderInstances(kn,ci,sr)}else ni.render(kn,ci)};function Ne(z,vt,Ft){z.transparent===!0&&z.side===pn&&z.forceSinglePass===!1?(z.side=ts,z.needsUpdate=!0,li(z,vt,Ft),z.side=oo,z.needsUpdate=!0,li(z,vt,Ft),z.side=pn):li(z,vt,Ft)}this.compile=function(z,vt,Ft=null){Ft===null&&(Ft=z),f=Ve.get(Ft),f.init(),C.push(f),Ft.traverseVisible(function(Nt){Nt.isLight&&Nt.layers.test(vt.layers)&&(f.pushLight(Nt),Nt.castShadow&&f.pushShadow(Nt))}),z!==Ft&&z.traverseVisible(function(Nt){Nt.isLight&&Nt.layers.test(vt.layers)&&(f.pushLight(Nt),Nt.castShadow&&f.pushShadow(Nt))}),f.setupLights(M._useLegacyLights);let Vt=new Set;return z.traverse(function(Nt){let Oe=Nt.material;if(Oe)if(Array.isArray(Oe))for(let Xe=0;Xe<Oe.length;Xe++){let rn=Oe[Xe];Ne(rn,Ft,Nt),Vt.add(rn)}else Ne(Oe,Ft,Nt),Vt.add(Oe)}),C.pop(),f=null,Vt},this.compileAsync=function(z,vt,Ft=null){let Vt=this.compile(z,vt,Ft);return new Promise(Nt=>{function Oe(){if(Vt.forEach(function(Xe){Ae.get(Xe).currentProgram.isReady()&&Vt.delete(Xe)}),Vt.size===0){Nt(z);return}setTimeout(Oe,10)}kt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let ne=null;function Ue(z){ne&&ne(z)}function Ge(){sn.stop()}function ze(){sn.start()}let sn=new fg;sn.setAnimationLoop(Ue),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(z){ne=z,Qt.setAnimationLoop(z),z===null?sn.stop():sn.start()},Qt.addEventListener("sessionstart",Ge),Qt.addEventListener("sessionend",ze),this.render=function(z,vt){if(vt!==void 0&&vt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),vt.parent===null&&vt.matrixWorldAutoUpdate===!0&&vt.updateMatrixWorld(),Qt.enabled===!0&&Qt.isPresenting===!0&&(Qt.cameraAutoUpdate===!0&&Qt.updateCamera(vt),vt=Qt.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,vt,L),f=Ve.get(z,C.length),f.init(),C.push(f),Te.multiplyMatrices(vt.projectionMatrix,vt.matrixWorldInverse),At.setFromProjectionMatrix(Te),he=this.localClippingEnabled,ie=cn.init(this.clippingPlanes,he),_=ae.get(z,x.length),_.init(),x.push(_),mn(z,vt,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(xt,It),this.info.render.frame++,ie===!0&&cn.beginShadows();let Ft=f.state.shadowsArray;if(me.render(Ft,z,vt),ie===!0&&cn.endShadows(),this.info.autoReset===!0&&this.info.reset(),gn.render(_,z),f.setupLights(M._useLegacyLights),vt.isArrayCamera){let Vt=vt.cameras;for(let Nt=0,Oe=Vt.length;Nt<Oe;Nt++){let Xe=Vt[Nt];dn(_,z,Xe,Xe.viewport)}}else dn(_,z,vt);L!==null&&(O.updateMultisampleRenderTarget(L),O.updateRenderTargetMipmap(L)),z.isScene===!0&&z.onAfterRender(M,z,vt),yt.resetDefaultState(),Y=-1,P=null,C.pop(),C.length>0?f=C[C.length-1]:f=null,x.pop(),x.length>0?_=x[x.length-1]:_=null};function mn(z,vt,Ft,Vt){if(z.visible===!1)return;if(z.layers.test(vt.layers)){if(z.isGroup)Ft=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(vt);else if(z.isLight)f.pushLight(z),z.castShadow&&f.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||At.intersectsSprite(z)){Vt&&Ze.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Te);let Xe=xe.update(z),rn=z.material;rn.visible&&_.push(z,Xe,rn,Ft,Ze.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||At.intersectsObject(z))){let Xe=xe.update(z),rn=z.material;if(Vt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Ze.copy(z.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Ze.copy(Xe.boundingSphere.center)),Ze.applyMatrix4(z.matrixWorld).applyMatrix4(Te)),Array.isArray(rn)){let an=Xe.groups;for(let fn=0,hn=an.length;fn<hn;fn++){let ln=an[fn],kn=rn[ln.materialIndex];kn&&kn.visible&&_.push(z,Xe,kn,Ft,Ze.z,ln)}}else rn.visible&&_.push(z,Xe,rn,Ft,Ze.z,null)}}let Oe=z.children;for(let Xe=0,rn=Oe.length;Xe<rn;Xe++)mn(Oe[Xe],vt,Ft,Vt)}function dn(z,vt,Ft,Vt){let Nt=z.opaque,Oe=z.transmissive,Xe=z.transparent;f.setupLightsView(Ft),ie===!0&&cn.setGlobalState(M.clippingPlanes,Ft),Oe.length>0&&Cn(Nt,Oe,vt,Ft),Vt&&Kt.viewport(w.copy(Vt)),Nt.length>0&&An(Nt,vt,Ft),Oe.length>0&&An(Oe,vt,Ft),Xe.length>0&&An(Xe,vt,Ft),Kt.buffers.depth.setTest(!0),Kt.buffers.depth.setMask(!0),Kt.buffers.color.setMask(!0),Kt.setPolygonOffset(!1)}function Cn(z,vt,Ft,Vt){if((Ft.isScene===!0?Ft.overrideMaterial:null)!==null)return;let Oe=Mt.isWebGL2;Me===null&&(Me=new Ur(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")?Pl:ro,minFilter:Cl,samples:Oe?4:0})),M.getDrawingBufferSize(He),Oe?Me.setSize(He.x,He.y):Me.setSize(ou(He.x),ou(He.y));let Xe=M.getRenderTarget();M.setRenderTarget(Me),M.getClearColor(Ut),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear();let rn=M.toneMapping;M.toneMapping=so,An(z,Ft,Vt),O.updateMultisampleRenderTarget(Me),O.updateRenderTargetMipmap(Me);let an=!1;for(let fn=0,hn=vt.length;fn<hn;fn++){let ln=vt[fn],kn=ln.object,Si=ln.geometry,ci=ln.material,ds=ln.group;if(ci.side===pn&&kn.layers.test(Vt.layers)){let ni=ci.side;ci.side=ts,ci.needsUpdate=!0,Gn(kn,Ft,Vt,Si,ci,ds),ci.side=ni,ci.needsUpdate=!0,an=!0}}an===!0&&(O.updateMultisampleRenderTarget(Me),O.updateRenderTargetMipmap(Me)),M.setRenderTarget(Xe),M.setClearColor(Ut,$),M.toneMapping=rn}function An(z,vt,Ft){let Vt=vt.isScene===!0?vt.overrideMaterial:null;for(let Nt=0,Oe=z.length;Nt<Oe;Nt++){let Xe=z[Nt],rn=Xe.object,an=Xe.geometry,fn=Vt===null?Xe.material:Vt,hn=Xe.group;rn.layers.test(Ft.layers)&&Gn(rn,vt,Ft,an,fn,hn)}}function Gn(z,vt,Ft,Vt,Nt,Oe){z.onBeforeRender(M,vt,Ft,Vt,Nt,Oe),z.modelViewMatrix.multiplyMatrices(Ft.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Nt.onBeforeRender(M,vt,Ft,Vt,z,Oe),Nt.transparent===!0&&Nt.side===pn&&Nt.forceSinglePass===!1?(Nt.side=ts,Nt.needsUpdate=!0,M.renderBufferDirect(Ft,vt,Vt,Nt,z,Oe),Nt.side=oo,Nt.needsUpdate=!0,M.renderBufferDirect(Ft,vt,Vt,Nt,z,Oe),Nt.side=pn):M.renderBufferDirect(Ft,vt,Vt,Nt,z,Oe),z.onAfterRender(M,vt,Ft,Vt,Nt,Oe)}function li(z,vt,Ft){vt.isScene!==!0&&(vt=Ie);let Vt=Ae.get(z),Nt=f.state.lights,Oe=f.state.shadowsArray,Xe=Nt.state.version,rn=Ye.getParameters(z,Nt.state,Oe,vt,Ft),an=Ye.getProgramCacheKey(rn),fn=Vt.programs;Vt.environment=z.isMeshStandardMaterial?vt.environment:null,Vt.fog=vt.fog,Vt.envMap=(z.isMeshStandardMaterial?dt:D).get(z.envMap||Vt.environment),fn===void 0&&(z.addEventListener("dispose",jt),fn=new Map,Vt.programs=fn);let hn=fn.get(an);if(hn!==void 0){if(Vt.currentProgram===hn&&Vt.lightsStateVersion===Xe)return rs(z,rn),hn}else rn.uniforms=Ye.getUniforms(z),z.onBuild(Ft,rn,M),z.onBeforeCompile(rn,M),hn=Ye.acquireProgram(rn,an),fn.set(an,hn),Vt.uniforms=rn.uniforms;let ln=Vt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(ln.clippingPlanes=cn.uniform),rs(z,rn),Vt.needsLights=$i(z),Vt.lightsStateVersion=Xe,Vt.needsLights&&(ln.ambientLightColor.value=Nt.state.ambient,ln.lightProbe.value=Nt.state.probe,ln.directionalLights.value=Nt.state.directional,ln.directionalLightShadows.value=Nt.state.directionalShadow,ln.spotLights.value=Nt.state.spot,ln.spotLightShadows.value=Nt.state.spotShadow,ln.rectAreaLights.value=Nt.state.rectArea,ln.ltc_1.value=Nt.state.rectAreaLTC1,ln.ltc_2.value=Nt.state.rectAreaLTC2,ln.pointLights.value=Nt.state.point,ln.pointLightShadows.value=Nt.state.pointShadow,ln.hemisphereLights.value=Nt.state.hemi,ln.directionalShadowMap.value=Nt.state.directionalShadowMap,ln.directionalShadowMatrix.value=Nt.state.directionalShadowMatrix,ln.spotShadowMap.value=Nt.state.spotShadowMap,ln.spotLightMatrix.value=Nt.state.spotLightMatrix,ln.spotLightMap.value=Nt.state.spotLightMap,ln.pointShadowMap.value=Nt.state.pointShadowMap,ln.pointShadowMatrix.value=Nt.state.pointShadowMatrix),Vt.currentProgram=hn,Vt.uniformsList=null,hn}function ss(z){if(z.uniformsList===null){let vt=z.currentProgram.getUniforms();z.uniformsList=La.seqWithValue(vt.seq,z.uniforms)}return z.uniformsList}function rs(z,vt){let Ft=Ae.get(z);Ft.outputColorSpace=vt.outputColorSpace,Ft.batching=vt.batching,Ft.instancing=vt.instancing,Ft.instancingColor=vt.instancingColor,Ft.skinning=vt.skinning,Ft.morphTargets=vt.morphTargets,Ft.morphNormals=vt.morphNormals,Ft.morphColors=vt.morphColors,Ft.morphTargetsCount=vt.morphTargetsCount,Ft.numClippingPlanes=vt.numClippingPlanes,Ft.numIntersection=vt.numClipIntersection,Ft.vertexAlphas=vt.vertexAlphas,Ft.vertexTangents=vt.vertexTangents,Ft.toneMapping=vt.toneMapping}function Un(z,vt,Ft,Vt,Nt){vt.isScene!==!0&&(vt=Ie),O.resetTextureUnits();let Oe=vt.fog,Xe=Vt.isMeshStandardMaterial?vt.environment:null,rn=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Dr,an=(Vt.isMeshStandardMaterial?dt:D).get(Vt.envMap||Xe),fn=Vt.vertexColors===!0&&!!Ft.attributes.color&&Ft.attributes.color.itemSize===4,hn=!!Ft.attributes.tangent&&(!!Vt.normalMap||Vt.anisotropy>0),ln=!!Ft.morphAttributes.position,kn=!!Ft.morphAttributes.normal,Si=!!Ft.morphAttributes.color,ci=so;Vt.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ci=M.toneMapping);let ds=Ft.morphAttributes.position||Ft.morphAttributes.normal||Ft.morphAttributes.color,ni=ds!==void 0?ds.length:0,yn=Ae.get(Vt),sr=f.state.lights;if(ie===!0&&(he===!0||z!==P)){let di=z===P&&Vt.id===Y;cn.setState(Vt,z,di)}let Wn=!1;Vt.version===yn.__version?(yn.needsLights&&yn.lightsStateVersion!==sr.state.version||yn.outputColorSpace!==rn||Nt.isBatchedMesh&&yn.batching===!1||!Nt.isBatchedMesh&&yn.batching===!0||Nt.isInstancedMesh&&yn.instancing===!1||!Nt.isInstancedMesh&&yn.instancing===!0||Nt.isSkinnedMesh&&yn.skinning===!1||!Nt.isSkinnedMesh&&yn.skinning===!0||Nt.isInstancedMesh&&yn.instancingColor===!0&&Nt.instanceColor===null||Nt.isInstancedMesh&&yn.instancingColor===!1&&Nt.instanceColor!==null||yn.envMap!==an||Vt.fog===!0&&yn.fog!==Oe||yn.numClippingPlanes!==void 0&&(yn.numClippingPlanes!==cn.numPlanes||yn.numIntersection!==cn.numIntersection)||yn.vertexAlphas!==fn||yn.vertexTangents!==hn||yn.morphTargets!==ln||yn.morphNormals!==kn||yn.morphColors!==Si||yn.toneMapping!==ci||Mt.isWebGL2===!0&&yn.morphTargetsCount!==ni)&&(Wn=!0):(Wn=!0,yn.__version=Vt.version);let ps=yn.currentProgram;Wn===!0&&(ps=li(Vt,vt,Nt));let qo=!1,Ws=!1,Ya=!1,Di=ps.getUniforms(),rr=yn.uniforms;if(Kt.useProgram(ps.program)&&(qo=!0,Ws=!0,Ya=!0),Vt.id!==Y&&(Y=Vt.id,Ws=!0),qo||P!==z){Di.setValue(X,"projectionMatrix",z.projectionMatrix),Di.setValue(X,"viewMatrix",z.matrixWorldInverse);let di=Di.map.cameraPosition;di!==void 0&&di.setValue(X,Ze.setFromMatrixPosition(z.matrixWorld)),Mt.logarithmicDepthBuffer&&Di.setValue(X,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Vt.isMeshPhongMaterial||Vt.isMeshToonMaterial||Vt.isMeshLambertMaterial||Vt.isMeshBasicMaterial||Vt.isMeshStandardMaterial||Vt.isShaderMaterial)&&Di.setValue(X,"isOrthographic",z.isOrthographicCamera===!0),P!==z&&(P=z,Ws=!0,Ya=!0)}if(Nt.isSkinnedMesh){Di.setOptional(X,Nt,"bindMatrix"),Di.setOptional(X,Nt,"bindMatrixInverse");let di=Nt.skeleton;di&&(Mt.floatVertexTextures?(di.boneTexture===null&&di.computeBoneTexture(),Di.setValue(X,"boneTexture",di.boneTexture,O)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Nt.isBatchedMesh&&(Di.setOptional(X,Nt,"batchingTexture"),Di.setValue(X,"batchingTexture",Nt._matricesTexture,O));let ms=Ft.morphAttributes;if((ms.position!==void 0||ms.normal!==void 0||ms.color!==void 0&&Mt.isWebGL2===!0)&&et.update(Nt,Ft,ps),(Ws||yn.receiveShadow!==Nt.receiveShadow)&&(yn.receiveShadow=Nt.receiveShadow,Di.setValue(X,"receiveShadow",Nt.receiveShadow)),Vt.isMeshGouraudMaterial&&Vt.envMap!==null&&(rr.envMap.value=an,rr.flipEnvMap.value=an.isCubeTexture&&an.isRenderTargetTexture===!1?-1:1),Ws&&(Di.setValue(X,"toneMappingExposure",M.toneMappingExposure),yn.needsLights&&En(rr,Ya),Oe&&Vt.fog===!0&&Le.refreshFogUniforms(rr,Oe),Le.refreshMaterialUniforms(rr,Vt,ut,Q,Me),La.upload(X,ss(yn),rr,O)),Vt.isShaderMaterial&&Vt.uniformsNeedUpdate===!0&&(La.upload(X,ss(yn),rr,O),Vt.uniformsNeedUpdate=!1),Vt.isSpriteMaterial&&Di.setValue(X,"center",Nt.center),Di.setValue(X,"modelViewMatrix",Nt.modelViewMatrix),Di.setValue(X,"normalMatrix",Nt.normalMatrix),Di.setValue(X,"modelMatrix",Nt.matrixWorld),Vt.isShaderMaterial||Vt.isRawShaderMaterial){let di=Vt.uniformsGroups;for(let Sr=0,vn=di.length;Sr<vn;Sr++)if(Mt.isWebGL2){let Ls=di[Sr];te.update(Ls,ps),te.bind(Ls,ps)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ps}function En(z,vt){z.ambientLightColor.needsUpdate=vt,z.lightProbe.needsUpdate=vt,z.directionalLights.needsUpdate=vt,z.directionalLightShadows.needsUpdate=vt,z.pointLights.needsUpdate=vt,z.pointLightShadows.needsUpdate=vt,z.spotLights.needsUpdate=vt,z.spotLightShadows.needsUpdate=vt,z.rectAreaLights.needsUpdate=vt,z.hemisphereLights.needsUpdate=vt}function $i(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(z,vt,Ft){Ae.get(z.texture).__webglTexture=vt,Ae.get(z.depthTexture).__webglTexture=Ft;let Vt=Ae.get(z);Vt.__hasExternalTextures=!0,Vt.__hasExternalTextures&&(Vt.__autoAllocateDepthBuffer=Ft===void 0,Vt.__autoAllocateDepthBuffer||kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Vt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(z,vt){let Ft=Ae.get(z);Ft.__webglFramebuffer=vt,Ft.__useDefaultFramebuffer=vt===void 0},this.setRenderTarget=function(z,vt=0,Ft=0){L=z,R=vt,T=Ft;let Vt=!0,Nt=null,Oe=!1,Xe=!1;if(z){let an=Ae.get(z);an.__useDefaultFramebuffer!==void 0?(Kt.bindFramebuffer(X.FRAMEBUFFER,null),Vt=!1):an.__webglFramebuffer===void 0?O.setupRenderTarget(z):an.__hasExternalTextures&&O.rebindTextures(z,Ae.get(z.texture).__webglTexture,Ae.get(z.depthTexture).__webglTexture);let fn=z.texture;(fn.isData3DTexture||fn.isDataArrayTexture||fn.isCompressedArrayTexture)&&(Xe=!0);let hn=Ae.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(hn[vt])?Nt=hn[vt][Ft]:Nt=hn[vt],Oe=!0):Mt.isWebGL2&&z.samples>0&&O.useMultisampledRTT(z)===!1?Nt=Ae.get(z).__webglMultisampledFramebuffer:Array.isArray(hn)?Nt=hn[Ft]:Nt=hn,w.copy(z.viewport),ot.copy(z.scissor),pt=z.scissorTest}else w.copy(Tt).multiplyScalar(ut).floor(),ot.copy(Jt).multiplyScalar(ut).floor(),pt=pe;if(Kt.bindFramebuffer(X.FRAMEBUFFER,Nt)&&Mt.drawBuffers&&Vt&&Kt.drawBuffers(z,Nt),Kt.viewport(w),Kt.scissor(ot),Kt.setScissorTest(pt),Oe){let an=Ae.get(z.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+vt,an.__webglTexture,Ft)}else if(Xe){let an=Ae.get(z.texture),fn=vt||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,an.__webglTexture,Ft||0,fn)}Y=-1},this.readRenderTargetPixels=function(z,vt,Ft,Vt,Nt,Oe,Xe){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rn=Ae.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Xe!==void 0&&(rn=rn[Xe]),rn){Kt.bindFramebuffer(X.FRAMEBUFFER,rn);try{let an=z.texture,fn=an.format,hn=an.type;if(fn!==Qs&&it.convert(fn)!==X.getParameter(X.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ln=hn===Pl&&(kt.has("EXT_color_buffer_half_float")||Mt.isWebGL2&&kt.has("EXT_color_buffer_float"));if(hn!==ro&&it.convert(hn)!==X.getParameter(X.IMPLEMENTATION_COLOR_READ_TYPE)&&!(hn===no&&(Mt.isWebGL2||kt.has("OES_texture_float")||kt.has("WEBGL_color_buffer_float")))&&!ln){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}vt>=0&&vt<=z.width-Vt&&Ft>=0&&Ft<=z.height-Nt&&X.readPixels(vt,Ft,Vt,Nt,it.convert(fn),it.convert(hn),Oe)}finally{let an=L!==null?Ae.get(L).__webglFramebuffer:null;Kt.bindFramebuffer(X.FRAMEBUFFER,an)}}},this.copyFramebufferToTexture=function(z,vt,Ft=0){let Vt=Math.pow(2,-Ft),Nt=Math.floor(vt.image.width*Vt),Oe=Math.floor(vt.image.height*Vt);O.setTexture2D(vt,0),X.copyTexSubImage2D(X.TEXTURE_2D,Ft,0,0,z.x,z.y,Nt,Oe),Kt.unbindTexture()},this.copyTextureToTexture=function(z,vt,Ft,Vt=0){let Nt=vt.image.width,Oe=vt.image.height,Xe=it.convert(Ft.format),rn=it.convert(Ft.type);O.setTexture2D(Ft,0),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Ft.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ft.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Ft.unpackAlignment),vt.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Vt,z.x,z.y,Nt,Oe,Xe,rn,vt.image.data):vt.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Vt,z.x,z.y,vt.mipmaps[0].width,vt.mipmaps[0].height,Xe,vt.mipmaps[0].data):X.texSubImage2D(X.TEXTURE_2D,Vt,z.x,z.y,Xe,rn,vt.image),Vt===0&&Ft.generateMipmaps&&X.generateMipmap(X.TEXTURE_2D),Kt.unbindTexture()},this.copyTextureToTexture3D=function(z,vt,Ft,Vt,Nt=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Oe=z.max.x-z.min.x+1,Xe=z.max.y-z.min.y+1,rn=z.max.z-z.min.z+1,an=it.convert(Vt.format),fn=it.convert(Vt.type),hn;if(Vt.isData3DTexture)O.setTexture3D(Vt,0),hn=X.TEXTURE_3D;else if(Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)O.setTexture2DArray(Vt,0),hn=X.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,Vt.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Vt.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,Vt.unpackAlignment);let ln=X.getParameter(X.UNPACK_ROW_LENGTH),kn=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Si=X.getParameter(X.UNPACK_SKIP_PIXELS),ci=X.getParameter(X.UNPACK_SKIP_ROWS),ds=X.getParameter(X.UNPACK_SKIP_IMAGES),ni=Ft.isCompressedTexture?Ft.mipmaps[Nt]:Ft.image;X.pixelStorei(X.UNPACK_ROW_LENGTH,ni.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ni.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,z.min.x),X.pixelStorei(X.UNPACK_SKIP_ROWS,z.min.y),X.pixelStorei(X.UNPACK_SKIP_IMAGES,z.min.z),Ft.isDataTexture||Ft.isData3DTexture?X.texSubImage3D(hn,Nt,vt.x,vt.y,vt.z,Oe,Xe,rn,an,fn,ni.data):Ft.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),X.compressedTexSubImage3D(hn,Nt,vt.x,vt.y,vt.z,Oe,Xe,rn,an,ni.data)):X.texSubImage3D(hn,Nt,vt.x,vt.y,vt.z,Oe,Xe,rn,an,fn,ni),X.pixelStorei(X.UNPACK_ROW_LENGTH,ln),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,kn),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Si),X.pixelStorei(X.UNPACK_SKIP_ROWS,ci),X.pixelStorei(X.UNPACK_SKIP_IMAGES,ds),Nt===0&&Vt.generateMipmaps&&X.generateMipmap(hn),Kt.unbindTexture()},this.initTexture=function(z){z.isCubeTexture?O.setTextureCube(z,0):z.isData3DTexture?O.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?O.setTexture2DArray(z,0):O.setTexture2D(z,0),Kt.unbindTexture()},this.resetState=function(){R=0,T=0,L=null,Kt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Td?"display-p3":"srgb",e.unpackColorSpace=Vn.workingColorSpace===qu?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===On?Lo:ag}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Lo?On:Dr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},td=class extends Ul{};td.prototype.isWebGL1Renderer=!0;var vu=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new on(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _u=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Mu=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ff,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=gr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cs=new V,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cs.fromBufferAttribute(this,e),cs.applyMatrix4(t),this.setXYZ(e,cs.x,cs.y,cs.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cs.fromBufferAttribute(this,e),cs.applyNormalMatrix(t),this.setXYZ(e,cs.x,cs.y,cs.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cs.fromBufferAttribute(this,e),cs.transformDirection(t),this.setXYZ(e,cs.x,cs.y,cs.z);return this}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var bu=class extends Cs{constructor(t=null,e=1,n=1,s,r,a,o,c,u=Ai,h=Ai,d,p){super(null,a,o,c,u,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nl=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ea=new Dn,O0=new Dn,qc=[],F0=new es,F2=new Dn,Ml=new $e,bl=new _s,Nr=class extends $e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nl(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,F2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ea),F0.copy(t.boundingBox).applyMatrix4(Ea),this.boundingBox.union(F0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ea),bl.copy(t.boundingSphere).applyMatrix4(Ea),this.boundingSphere.union(bl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ml.geometry=this.geometry,Ml.material=this.material,Ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(n),t.ray.intersectsSphere(bl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ea),O0.multiplyMatrices(n,Ea),Ml.matrixWorld=O0,Ml.raycast(t,qc);for(let a=0,o=qc.length;a<o;a++){let c=qc[a];c.instanceId=r,c.object=this,e.push(c)}qc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var lo=class extends yr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new on(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},B0=new V,z0=new V,k0=new Dn,Af=new Io,Yc=new _s,ed=class extends yi{constructor(t=new wn,e=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)B0.fromBufferAttribute(e,s-1),z0.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=B0.distanceTo(z0);t.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yc.copy(n.boundingSphere),Yc.applyMatrix4(s),Yc.radius+=r,t.ray.intersectsSphere(Yc)===!1)return;k0.copy(s).invert(),Af.copy(t.ray).applyMatrix4(k0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=new V,h=new V,d=new V,p=new V,m=this.isLineSegments?2:1,y=n.index,f=n.attributes.position;if(y!==null){let x=Math.max(0,a.start),C=Math.min(y.count,a.start+a.count);for(let M=x,b=C-1;M<b;M+=m){let R=y.getX(M),T=y.getX(M+1);if(u.fromBufferAttribute(f,R),h.fromBufferAttribute(f,T),Af.distanceSqToSegment(u,h,p,d)>c)continue;p.applyMatrix4(this.matrixWorld);let Y=t.ray.origin.distanceTo(p);Y<t.near||Y>t.far||e.push({distance:Y,point:d.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let x=Math.max(0,a.start),C=Math.min(f.count,a.start+a.count);for(let M=x,b=C-1;M<b;M+=m){if(u.fromBufferAttribute(f,M),h.fromBufferAttribute(f,M+1),Af.distanceSqToSegment(u,h,p,d)>c)continue;p.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(p);T<t.near||T>t.far||e.push({distance:T,point:d.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},H0=new V,V0=new V,Do=class extends ed{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)H0.fromBufferAttribute(e,s),V0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+H0.distanceTo(V0);t.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var is=class extends Cs{constructor(t,e,n,s,r,a,o,c,u){super(t,e,n,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,m=(a-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ge:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],a=[],o=new V,c=new Dn;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new V)}r[0]=new V,a[0]=new V;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Ri(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,y))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ri(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],m*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ol=class extends Gs{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new ge,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,m=u-this.aY;c=p*h-m*d+this.aX,u=p*d+m*h+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nd=class extends Ol{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,h,d){let p=(a-r)/u-(o-r)/(u+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+d)+(c-o)/d;p*=h,m*=h,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var $c=new V,Rf=new Cd,Cf=new Cd,Pf=new Cd,Uo=class extends Gs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:($c.subVectors(s[0],s[1]).add(s[0]),u=$c);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($c.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$c),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(h),m);_<1e-4&&(_=1),y<1e-4&&(y=_),f<1e-4&&(f=_),Rf.initNonuniformCatmullRom(u.x,d.x,p.x,h.x,y,_,f),Cf.initNonuniformCatmullRom(u.y,d.y,p.y,h.y,y,_,f),Pf.initNonuniformCatmullRom(u.z,d.z,p.z,h.z,y,_,f)}else this.curveType==="catmullrom"&&(Rf.initCatmullRom(u.x,d.x,p.x,h.x,this.tension),Cf.initCatmullRom(u.y,d.y,p.y,h.y,this.tension),Pf.initCatmullRom(u.z,d.z,p.z,h.z,this.tension));return n.set(Rf.calc(c),Cf.calc(c),Pf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function G0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function B2(i,t){let e=1-i;return e*e*t}function z2(i,t){return 2*(1-i)*i*t}function k2(i,t){return i*i*t}function Al(i,t,e,n){return B2(i,t)+z2(i,e)+k2(i,n)}function H2(i,t){let e=1-i;return e*e*e*t}function V2(i,t){let e=1-i;return 3*e*e*i*t}function G2(i,t){return 3*(1-i)*i*i*t}function W2(i,t){return i*i*i*t}function Rl(i,t,e,n,s){return H2(i,t)+V2(i,e)+G2(i,n)+W2(i,s)}var Su=class extends Gs{constructor(t=new ge,e=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ge){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rl(t,s.x,r.x,a.x,o.x),Rl(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},id=class extends Gs{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rl(t,s.x,r.x,a.x,o.x),Rl(t,s.y,r.y,a.y,o.y),Rl(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eu=class extends Gs{constructor(t=new ge,e=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ge){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ge){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sd=class extends Gs{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wu=class extends Gs{constructor(t=new ge,e=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ge){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Al(t,s.x,r.x,a.x),Al(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tu=class extends Gs{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Al(t,s.x,r.x,a.x),Al(t,s.y,r.y,a.y),Al(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Au=class extends Gs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ge){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(G0(o,c.x,u.x,h.x,d.x),G0(o,c.y,u.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ge().fromArray(s))}return this}},Ru=Object.freeze({__proto__:null,ArcCurve:nd,CatmullRomCurve3:Uo,CubicBezierCurve:Su,CubicBezierCurve3:id,EllipseCurve:Ol,LineCurve:Eu,LineCurve3:sd,QuadraticBezierCurve:wu,QuadraticBezierCurve3:Tu,SplineCurve:Au}),rd=class extends Gs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ru[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let u=0;u<c.length;u++){let h=c[u];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ru[s.type]().fromJSON(s))}return this}},Cu=class extends rd{constructor(t){super(),this.type="Path",this.currentPoint=new ge,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Eu(this.currentPoint.clone(),new ge(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new wu(this.currentPoint.clone(),new ge(t,e),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Su(this.currentPoint.clone(),new ge(t,e),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Au(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+u,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let u=new Ol(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Pu=class i extends wn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],u=new V,h=new ge;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let m=n+d/e*s;u.x=t*Math.cos(m),u.y=t*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gi=class i extends wn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],m=[],y=0,_=[],f=n/2,x=0;C(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(m,2));function C(){let b=new V,R=new V,T=0,L=(e-t)/n;for(let Y=0;Y<=r;Y++){let P=[],w=Y/r,ot=w*(e-t)+t;for(let pt=0;pt<=s;pt++){let Ut=pt/s,$=Ut*c+o,ct=Math.sin($),Q=Math.cos($);R.x=ot*ct,R.y=-w*n+f,R.z=ot*Q,d.push(R.x,R.y,R.z),b.set(ct,L,Q).normalize(),p.push(b.x,b.y,b.z),m.push(Ut,1-w),P.push(y++)}_.push(P)}for(let Y=0;Y<s;Y++)for(let P=0;P<r;P++){let w=_[P][Y],ot=_[P+1][Y],pt=_[P+1][Y+1],Ut=_[P][Y+1];h.push(w,ot,Ut),h.push(ot,pt,Ut),T+=6}u.addGroup(x,T,0),x+=T}function M(b){let R=y,T=new ge,L=new V,Y=0,P=b===!0?t:e,w=b===!0?1:-1;for(let pt=1;pt<=s;pt++)d.push(0,f*w,0),p.push(0,w,0),m.push(.5,.5),y++;let ot=y;for(let pt=0;pt<=s;pt++){let $=pt/s*c+o,ct=Math.cos($),Q=Math.sin($);L.x=P*Q,L.y=f*w,L.z=P*ct,d.push(L.x,L.y,L.z),p.push(0,w,0),T.x=ct*.5+.5,T.y=Q*.5*w+.5,m.push(T.x,T.y),y++}for(let pt=0;pt<s;pt++){let Ut=R+pt,$=ot+pt;b===!0?h.push($,$+1,Ut):h.push($+1,$,Ut),Y+=3}u.addGroup(x,Y,b===!0?1:2),x+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class i extends Gi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},od=class i extends wn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),u(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(C){let M=new V,b=new V,R=new V;for(let T=0;T<e.length;T+=3)m(e[T+0],M),m(e[T+1],b),m(e[T+2],R),c(M,b,R,C)}function c(C,M,b,R){let T=R+1,L=[];for(let Y=0;Y<=T;Y++){L[Y]=[];let P=C.clone().lerp(b,Y/T),w=M.clone().lerp(b,Y/T),ot=T-Y;for(let pt=0;pt<=ot;pt++)pt===0&&Y===T?L[Y][pt]=P:L[Y][pt]=P.clone().lerp(w,pt/ot)}for(let Y=0;Y<T;Y++)for(let P=0;P<2*(T-Y)-1;P++){let w=Math.floor(P/2);P%2===0?(p(L[Y][w+1]),p(L[Y+1][w]),p(L[Y][w])):(p(L[Y][w+1]),p(L[Y+1][w+1]),p(L[Y+1][w]))}}function u(C){let M=new V;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(C),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let C=new V;for(let M=0;M<r.length;M+=3){C.x=r[M+0],C.y=r[M+1],C.z=r[M+2];let b=f(C)/2/Math.PI+.5,R=x(C)/Math.PI+.5;a.push(b,1-R)}y(),d()}function d(){for(let C=0;C<a.length;C+=6){let M=a[C+0],b=a[C+2],R=a[C+4],T=Math.max(M,b,R),L=Math.min(M,b,R);T>.9&&L<.1&&(M<.2&&(a[C+0]+=1),b<.2&&(a[C+2]+=1),R<.2&&(a[C+4]+=1))}}function p(C){r.push(C.x,C.y,C.z)}function m(C,M){let b=C*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function y(){let C=new V,M=new V,b=new V,R=new V,T=new ge,L=new ge,Y=new ge;for(let P=0,w=0;P<r.length;P+=9,w+=6){C.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),T.set(a[w+0],a[w+1]),L.set(a[w+2],a[w+3]),Y.set(a[w+4],a[w+5]),R.copy(C).add(M).add(b).divideScalar(3);let ot=f(R);_(T,w+0,C,ot),_(L,w+2,M,ot),_(Y,w+4,b,ot)}}function _(C,M,b,R){R<0&&C.x===1&&(a[M]=C.x-1),b.x===0&&b.z===0&&(a[M]=R/2/Math.PI+.5)}function f(C){return Math.atan2(C.z,-C.x)}function x(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Or=class extends Cu{constructor(t){super(t),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cu().fromJSON(s))}return this}},X2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=yg(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,u,h,d,p,m;if(n&&(r=J2(i,t,r,e)),i.length>80*e){o=u=i[0],c=h=i[1];for(let y=e;y<s;y+=e)d=i[y],p=i[y+1],d<o&&(o=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p);m=Math.max(u-o,h-c),m=m!==0?32767/m:0}return Fl(r,a,e,o,c,m,0),a}};function yg(i,t,e,n,s){let r,a;if(s===aS(i,t,e,n)>0)for(r=t;r<e;r+=n)a=W0(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=W0(r,i[r],i[r+1],a);return a&&Ju(a,a.next)&&(zl(a),a=a.next),a}function No(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ju(e,e.next)||xi(e.prev,e,e.next)===0)){if(zl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&eS(i,n,s,r);let o=i,c,u;for(;i.prev!==i.next;){if(c=i.prev,u=i.next,r?Y2(i,n,s,r):q2(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),zl(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=$2(No(i),t,e),Fl(i,t,e,n,s,r,2)):a===2&&Z2(i,t,e,n,s,r):Fl(No(i),t,e,n,s,r,1);break}}}function q2(i){let t=i.prev,e=i,n=i.next;if(xi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<u?o:u:c<u?c:u,p=s>r?s>a?s:a:r>a?r:a,m=o>c?o>u?o:u:c>u?c:u,y=n.next;for(;y!==t;){if(y.x>=h&&y.x<=p&&y.y>=d&&y.y<=m&&Ra(s,o,r,c,a,u,y.x,y.y)&&xi(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Y2(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xi(s,r,a)>=0)return!1;let o=s.x,c=r.x,u=a.x,h=s.y,d=r.y,p=a.y,m=o<c?o<u?o:u:c<u?c:u,y=h<d?h<p?h:p:d<p?d:p,_=o>c?o>u?o:u:c>u?c:u,f=h>d?h>p?h:p:d>p?d:p,x=ad(m,y,t,e,n),C=ad(_,f,t,e,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=x&&b&&b.z<=C;){if(M.x>=m&&M.x<=_&&M.y>=y&&M.y<=f&&M!==s&&M!==a&&Ra(o,h,c,d,u,p,M.x,M.y)&&xi(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=m&&b.x<=_&&b.y>=y&&b.y<=f&&b!==s&&b!==a&&Ra(o,h,c,d,u,p,b.x,b.y)&&xi(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=x;){if(M.x>=m&&M.x<=_&&M.y>=y&&M.y<=f&&M!==s&&M!==a&&Ra(o,h,c,d,u,p,M.x,M.y)&&xi(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=C;){if(b.x>=m&&b.x<=_&&b.y>=y&&b.y<=f&&b!==s&&b!==a&&Ra(o,h,c,d,u,p,b.x,b.y)&&xi(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function $2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ju(s,r)&&vg(s,n,n.next,r)&&Bl(s,r)&&Bl(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zl(n),zl(n.next),n=i=r),n=n.next}while(n!==i);return No(n)}function Z2(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sS(a,o)){let c=_g(a,o);a=No(a,a.next),c=No(c,c.next),Fl(a,t,e,n,s,r,0),Fl(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function J2(i,t,e,n){let s=[],r,a,o,c,u;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,u=yg(i,o,c,n,!1),u===u.next&&(u.steiner=!0),s.push(iS(u));for(s.sort(j2),r=0;r<s.length;r++)e=K2(s[r],e);return e}function j2(i,t){return i.x-t.x}function K2(i,t){let e=Q2(i,t);if(!e)return t;let n=_g(e,i);return No(n,n.next),No(e,e.next)}function Q2(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,u=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ra(a<u?r:n,a,c,u,a<u?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Bl(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&tS(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function tS(i,t){return xi(i.prev,i,t.prev)<0&&xi(t.next,i,i.next)<0}function eS(i,t,e,n){let s=i;do s.z===0&&(s.z=ad(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,nS(s)}function nS(i){let t,e,n,s,r,a,o,c,u=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<u&&(o++,n=n.nextZ,!!n);t++);for(c=u;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,u*=2}while(a>1);return i}function ad(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function iS(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ra(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function sS(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!rS(i,t)&&(Bl(i,t)&&Bl(t,i)&&oS(i,t)&&(xi(i.prev,i,t.prev)||xi(i,t.prev,t))||Ju(i,t)&&xi(i.prev,i,i.next)>0&&xi(t.prev,t,t.next)>0)}function xi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ju(i,t){return i.x===t.x&&i.y===t.y}function vg(i,t,e,n){let s=Jc(xi(i,t,e)),r=Jc(xi(i,t,n)),a=Jc(xi(e,n,i)),o=Jc(xi(e,n,t));return!!(s!==r&&a!==o||s===0&&Zc(i,e,t)||r===0&&Zc(i,n,t)||a===0&&Zc(e,i,n)||o===0&&Zc(e,t,n))}function Zc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jc(i){return i>0?1:i<0?-1:0}function rS(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bl(i,t){return xi(i.prev,i,i.next)<0?xi(i,t,i.next)>=0&&xi(i,i.prev,t)>=0:xi(i,t,i.prev)<0||xi(i,i.next,t)<0}function oS(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _g(i,t){let e=new ld(i.i,i.x,i.y),n=new ld(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function W0(i,t,e,n){let s=new ld(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ld(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function aS(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var tr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];X0(t),q0(n,t);let a=t.length;e.forEach(X0);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,q0(n,e[c]);let o=X2.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function X0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function q0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var kl=class i extends wn{constructor(t=new Or([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let u=t[o];a(u)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let c=[],u=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:lS,M,b=!1,R,T,L,Y;x&&(M=x.getSpacedPoints(h),b=!0,p=!1,R=x.computeFrenetFrames(h,!1),T=new V,L=new V,Y=new V),p||(f=0,m=0,y=0,_=0);let P=o.extractPoints(u),w=P.shape,ot=P.holes;if(!tr.isClockWise(w)){w=w.reverse();for(let X=0,se=ot.length;X<se;X++){let kt=ot[X];tr.isClockWise(kt)&&(ot[X]=kt.reverse())}}let Ut=tr.triangulateShape(w,ot),$=w;for(let X=0,se=ot.length;X<se;X++){let kt=ot[X];w=w.concat(kt)}function ct(X,se,kt){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(se,kt)}let Q=w.length,ut=Ut.length;function xt(X,se,kt){let Mt,Kt,Se,Ae=X.x-se.x,O=X.y-se.y,D=kt.x-X.x,dt=kt.y-X.y,ue=Ae*Ae+O*O,_e=Ae*dt-O*D;if(Math.abs(_e)>Number.EPSILON){let xe=Math.sqrt(ue),Ye=Math.sqrt(D*D+dt*dt),Le=se.x-O/xe,ae=se.y+Ae/xe,Ve=kt.x-dt/Ye,cn=kt.y+D/Ye,me=((Ve-Le)*dt-(cn-ae)*D)/(Ae*dt-O*D);Mt=Le+Ae*me-X.x,Kt=ae+O*me-X.y;let gn=Mt*Mt+Kt*Kt;if(gn<=2)return new ge(Mt,Kt);Se=Math.sqrt(gn/2)}else{let xe=!1;Ae>Number.EPSILON?D>Number.EPSILON&&(xe=!0):Ae<-Number.EPSILON?D<-Number.EPSILON&&(xe=!0):Math.sign(O)===Math.sign(dt)&&(xe=!0),xe?(Mt=-O,Kt=Ae,Se=Math.sqrt(ue)):(Mt=Ae,Kt=O,Se=Math.sqrt(ue/2))}return new ge(Mt/Se,Kt/Se)}let It=[];for(let X=0,se=$.length,kt=se-1,Mt=X+1;X<se;X++,kt++,Mt++)kt===se&&(kt=0),Mt===se&&(Mt=0),It[X]=xt($[X],$[kt],$[Mt]);let Tt=[],Jt,pe=It.concat();for(let X=0,se=ot.length;X<se;X++){let kt=ot[X];Jt=[];for(let Mt=0,Kt=kt.length,Se=Kt-1,Ae=Mt+1;Mt<Kt;Mt++,Se++,Ae++)Se===Kt&&(Se=0),Ae===Kt&&(Ae=0),Jt[Mt]=xt(kt[Mt],kt[Se],kt[Ae]);Tt.push(Jt),pe=pe.concat(Jt)}for(let X=0;X<f;X++){let se=X/f,kt=m*Math.cos(se*Math.PI/2),Mt=y*Math.sin(se*Math.PI/2)+_;for(let Kt=0,Se=$.length;Kt<Se;Kt++){let Ae=ct($[Kt],It[Kt],Mt);Te(Ae.x,Ae.y,-kt)}for(let Kt=0,Se=ot.length;Kt<Se;Kt++){let Ae=ot[Kt];Jt=Tt[Kt];for(let O=0,D=Ae.length;O<D;O++){let dt=ct(Ae[O],Jt[O],Mt);Te(dt.x,dt.y,-kt)}}}let At=y+_;for(let X=0;X<Q;X++){let se=p?ct(w[X],pe[X],At):w[X];b?(L.copy(R.normals[0]).multiplyScalar(se.x),T.copy(R.binormals[0]).multiplyScalar(se.y),Y.copy(M[0]).add(L).add(T),Te(Y.x,Y.y,Y.z)):Te(se.x,se.y,0)}for(let X=1;X<=h;X++)for(let se=0;se<Q;se++){let kt=p?ct(w[se],pe[se],At):w[se];b?(L.copy(R.normals[X]).multiplyScalar(kt.x),T.copy(R.binormals[X]).multiplyScalar(kt.y),Y.copy(M[X]).add(L).add(T),Te(Y.x,Y.y,Y.z)):Te(kt.x,kt.y,d/h*X)}for(let X=f-1;X>=0;X--){let se=X/f,kt=m*Math.cos(se*Math.PI/2),Mt=y*Math.sin(se*Math.PI/2)+_;for(let Kt=0,Se=$.length;Kt<Se;Kt++){let Ae=ct($[Kt],It[Kt],Mt);Te(Ae.x,Ae.y,d+kt)}for(let Kt=0,Se=ot.length;Kt<Se;Kt++){let Ae=ot[Kt];Jt=Tt[Kt];for(let O=0,D=Ae.length;O<D;O++){let dt=ct(Ae[O],Jt[O],Mt);b?Te(dt.x,dt.y+M[h-1].y,M[h-1].x+kt):Te(dt.x,dt.y,d+kt)}}}ie(),he();function ie(){let X=s.length/3;if(p){let se=0,kt=Q*se;for(let Mt=0;Mt<ut;Mt++){let Kt=Ut[Mt];He(Kt[2]+kt,Kt[1]+kt,Kt[0]+kt)}se=h+f*2,kt=Q*se;for(let Mt=0;Mt<ut;Mt++){let Kt=Ut[Mt];He(Kt[0]+kt,Kt[1]+kt,Kt[2]+kt)}}else{for(let se=0;se<ut;se++){let kt=Ut[se];He(kt[2],kt[1],kt[0])}for(let se=0;se<ut;se++){let kt=Ut[se];He(kt[0]+Q*h,kt[1]+Q*h,kt[2]+Q*h)}}n.addGroup(X,s.length/3-X,0)}function he(){let X=s.length/3,se=0;Me($,se),se+=$.length;for(let kt=0,Mt=ot.length;kt<Mt;kt++){let Kt=ot[kt];Me(Kt,se),se+=Kt.length}n.addGroup(X,s.length/3-X,1)}function Me(X,se){let kt=X.length;for(;--kt>=0;){let Mt=kt,Kt=kt-1;Kt<0&&(Kt=X.length-1);for(let Se=0,Ae=h+f*2;Se<Ae;Se++){let O=Q*Se,D=Q*(Se+1),dt=se+Mt+O,ue=se+Kt+O,_e=se+Kt+D,xe=se+Mt+D;Ze(dt,ue,_e,xe)}}}function Te(X,se,kt){c.push(X),c.push(se),c.push(kt)}function He(X,se,kt){Ie(X),Ie(se),Ie(kt);let Mt=s.length/3,Kt=C.generateTopUV(n,s,Mt-3,Mt-2,Mt-1);ce(Kt[0]),ce(Kt[1]),ce(Kt[2])}function Ze(X,se,kt,Mt){Ie(X),Ie(se),Ie(Mt),Ie(se),Ie(kt),Ie(Mt);let Kt=s.length/3,Se=C.generateSideWallUV(n,s,Kt-6,Kt-3,Kt-2,Kt-1);ce(Se[0]),ce(Se[1]),ce(Se[3]),ce(Se[1]),ce(Se[2]),ce(Se[3])}function Ie(X){s.push(c[X*3+0]),s.push(c[X*3+1]),s.push(c[X*3+2])}function ce(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cS(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ru[s.type]().fromJSON(s)),new i(n,t.options)}},lS={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],u=t[s*3],h=t[s*3+1];return[new ge(r,a),new ge(o,c),new ge(u,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],u=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],m=t[s*3+1],y=t[s*3+2],_=t[r*3],f=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new ge(a,1-c),new ge(u,1-d),new ge(p,1-y),new ge(_,1-x)]:[new ge(o,1-c),new ge(h,1-d),new ge(m,1-y),new ge(f,1-x)]}};function cS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Lu=class i extends od{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Iu=class i extends wn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],u=[],h=[],d=t,p=(e-t)/s,m=new V,y=new ge;for(let _=0;_<=s;_++){for(let f=0;f<=n;f++){let x=r+f/n*a;m.x=d*Math.cos(x),m.y=d*Math.sin(x),c.push(m.x,m.y,m.z),u.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,h.push(y.x,y.y)}d+=p}for(let _=0;_<s;_++){let f=_*(n+1);for(let x=0;x<n;x++){let C=x+f,M=C,b=C+n+1,R=C+n+2,T=C+1;o.push(M,b,T),o.push(b,R,T)}}this.setIndex(o),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hl=class i extends wn{constructor(t=new Or([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)u(t);else for(let h=0;h<t.length;h++)u(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function u(h){let d=s.length/3,p=h.extractPoints(e),m=p.shape,y=p.holes;tr.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,x=y.length;f<x;f++){let C=y[f];tr.isClockWise(C)===!0&&(y[f]=C.reverse())}let _=tr.triangulateShape(m,y);for(let f=0,x=y.length;f<x;f++){let C=y[f];m=m.concat(C)}for(let f=0,x=m.length;f<x;f++){let C=m[f];s.push(C.x,C.y,0),r.push(0,0,1),a.push(C.x,C.y)}for(let f=0,x=_.length;f<x;f++){let C=_[f],M=C[0]+d,b=C[1]+d,R=C[2]+d;n.push(M,b,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return uS(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function uS(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Wi=class i extends wn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),u=0,h=[],d=new V,p=new V,m=[],y=[],_=[],f=[];for(let x=0;x<=n;x++){let C=[],M=x/n,b=0;x===0&&a===0?b=.5/e:x===n&&c===Math.PI&&(b=-.5/e);for(let R=0;R<=e;R++){let T=R/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),y.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),f.push(T+b,1-M),C.push(u++)}h.push(C)}for(let x=0;x<n;x++)for(let C=0;C<e;C++){let M=h[x][C+1],b=h[x][C],R=h[x+1][C],T=h[x+1][C+1];(x!==0||a>0)&&m.push(M,b,T),(x!==n-1||c<Math.PI)&&m.push(b,R,T)}this.setIndex(m),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oa=class i extends wn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],u=[],h=new V,d=new V,p=new V;for(let m=0;m<=n;m++)for(let y=0;y<=s;y++){let _=y/s*r,f=m/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(_),d.y=(t+e*Math.cos(f))*Math.sin(_),d.z=e*Math.sin(f),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),u.push(y/s),u.push(m/n)}for(let m=1;m<=n;m++)for(let y=1;y<=s;y++){let _=(s+1)*m+y-1,f=(s+1)*(m-1)+y-1,x=(s+1)*(m-1)+y,C=(s+1)*m+y;a.push(_,f,C),a.push(f,x,C)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Du=class i extends wn{constructor(t=new Tu(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,c=new V,u=new ge,h=new V,d=[],p=[],m=[],y=[];_(),this.setIndex(y),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(m,2));function _(){for(let M=0;M<e;M++)f(M);f(r===!1?e:0),C(),x()}function f(M){h=t.getPointAt(M/e,h);let b=a.normals[M],R=a.binormals[M];for(let T=0;T<=s;T++){let L=T/s*Math.PI*2,Y=Math.sin(L),P=-Math.cos(L);c.x=P*b.x+Y*R.x,c.y=P*b.y+Y*R.y,c.z=P*b.z+Y*R.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function x(){for(let M=1;M<=e;M++)for(let b=1;b<=s;b++){let R=(s+1)*(M-1)+(b-1),T=(s+1)*M+(b-1),L=(s+1)*M+b,Y=(s+1)*(M-1)+b;y.push(R,T,Y),y.push(T,L,Y)}}function C(){for(let M=0;M<=e;M++)for(let b=0;b<=s;b++)u.x=M/e,u.y=b/s,m.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ru[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Uu=class extends wn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let u=0,h=c.length;u<h;++u){let d=c[u],p=d.start,m=d.count;for(let y=p,_=p+m;y<_;y+=3)for(let f=0;f<3;f++){let x=o.getX(y+f),C=o.getX(y+(f+1)%3);s.fromBufferAttribute(a,x),r.fromBufferAttribute(a,C),Y0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let u=0;u<3;u++){let h=3*o+u,d=3*o+(u+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),Y0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ke(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Y0(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Nu=class extends yr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new on(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new on(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ou=class extends yr{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new on(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new on(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fu=class extends yr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new on(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new on(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function jc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function hS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fa=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cd=class extends Fa{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ym,endingEnd:Ym}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $m:r=t,o=2*e-n;break;case Zm:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $m:a=t,c=2*n-e;break;case Zm:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let u=(n-e)*.5,h=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),_=y*y,f=_*y,x=-p*f+2*p*_-p*y,C=(1+p)*f+(-1.5-2*p)*_+(-.5+p)*y+1,M=(-1-m)*f+(1.5+m)*_+.5*y,b=m*f-m*_;for(let R=0;R!==o;++R)r[R]=x*a[h+R]+C*a[u+R]+M*a[c+R]+b*a[d+R];return r}},ud=class extends Fa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[u+p]*d+a[c+p]*h;return r}},hd=class extends Fa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nr=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jc(e,this.TimeBufferType),this.values=jc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jc(t.times,Array),values:jc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ud(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tu:e=this.InterpolantFactoryMethodDiscrete;break;case eu:e=this.InterpolantFactoryMethodLinear;break;case sf:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tu;case this.InterpolantFactoryMethodLinear:return eu;case this.InterpolantFactoryMethodSmooth:return sf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&hS(s))for(let o=0,c=s.length;o!==c;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sf,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,u=t[o],h=t[o+1];if(u!==h&&(o!==1||u!==t[0]))if(s)c=!0;else{let d=o*n,p=d-n,m=d+n;for(let y=0;y!==n;++y){let _=e[d+y];if(_!==e[p+y]||_!==e[m+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,u=0;u!==n;++u)e[c+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};nr.prototype.TimeBufferType=Float32Array;nr.prototype.ValueBufferType=Float32Array;nr.prototype.DefaultInterpolation=eu;var Oo=class extends nr{};Oo.prototype.ValueTypeName="bool";Oo.prototype.ValueBufferType=Array;Oo.prototype.DefaultInterpolation=tu;Oo.prototype.InterpolantFactoryMethodLinear=void 0;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var fd=class extends nr{};fd.prototype.ValueTypeName="color";var dd=class extends nr{};dd.prototype.ValueTypeName="number";var pd=class extends Fa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),u=t*o;for(let h=u+o;u!==h;u+=4)vs.slerpFlat(r,0,a,u-o,a,u,c);return r}},Vl=class extends nr{InterpolantFactoryMethodLinear(t){return new pd(this.times,this.values,this.getValueSize(),t)}};Vl.prototype.ValueTypeName="quaternion";Vl.prototype.DefaultInterpolation=eu;Vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends nr{};Fo.prototype.ValueTypeName="string";Fo.prototype.ValueBufferType=Array;Fo.prototype.DefaultInterpolation=tu;Fo.prototype.InterpolantFactoryMethodLinear=void 0;Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var md=class extends nr{};md.prototype.ValueTypeName="vector";var gd=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return u.push(h,d),this},this.removeHandler=function(h){let d=u.indexOf(h);return d!==-1&&u.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=u.length;d<p;d+=2){let m=u[d],y=u[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return y}return null}}},fS=new gd,xd=class{constructor(t){this.manager=t!==void 0?t:fS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bu=class extends yi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new on(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},zu=class extends Bu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new on(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lf=new Dn,$0=new V,Z0=new V,yd=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Dn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dl,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$0.setFromMatrixPosition(t.matrixWorld),e.position.copy($0),Z0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Z0),e.updateMatrixWorld(),Lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var vd=class extends yd{constructor(){super(new gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ku=class extends Bu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new vd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Hu=class extends wn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Pd="\\[\\]\\.:\\/",dS=new RegExp("["+Pd+"]","g"),Ld="[^"+Pd+"]",pS="[^"+Pd.replace("\\.","")+"]",mS=/((?:WC+[\/:])*)/.source.replace("WC",Ld),gS=/(WCOD+)?/.source.replace("WCOD",pS),xS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),yS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),vS=new RegExp("^"+mS+gS+xS+yS+"$"),_S=["material","materials","bones","map"],_d=class{constructor(t,e,n){let s=n||fi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fi=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dS,"")}static parseTrackName(t){let e=vS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_S.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fi.Composite=_d;fi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fi.prototype.GetterByBindingType=[fi.prototype._getValue_direct,fi.prototype._getValue_array,fi.prototype._getValue_arrayElement,fi.prototype._getValue_toArray];fi.prototype.SetterByBindingTypeAndVersioning=[[fi.prototype._setValue_direct,fi.prototype._setValue_direct_setNeedsUpdate,fi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_array,fi.prototype._setValue_array_setNeedsUpdate,fi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_arrayElement,fi.prototype._setValue_arrayElement_setNeedsUpdate,fi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_fromArray,fi.prototype._setValue_fromArray_setNeedsUpdate,fi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $S=new Float32Array(1);var Bo=class extends Mu{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Vu=class{constructor(t,e,n=0,s=1/0){this.ray=new Io(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Md(t,this,n,e),n.sort(J0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Md(t[s],this,n,e);return n.sort(J0),n}};function J0(i,t){return i.distance-t.distance}function Md(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Md(s[r],t,e,!0)}}var zi=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ri(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var j0=new V,Kc=new V,Gu=class{constructor(t=new V,e=new V){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){j0.subVectors(t,this.start),Kc.subVectors(this.end,this.start);let n=Kc.dot(Kc),r=Kc.dot(j0)/n;return e&&(r=Ri(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Mg={type:"change"},Id={type:"start"},bg={type:"end"},ju=new Io,Sg=new js,MS=Math.cos(70*Yu.DEG2RAD),Ku=class extends xr{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zo.ROTATE,MIDDLE:zo.DOLLY,RIGHT:zo.PAN},this.touches={ONE:ko.ROTATE,TWO:ko.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(et){et.addEventListener("keydown",xe),this._domElementKeyEvents=et},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",xe),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Mg),n.update(),r=s.NONE},this.update=(function(){let et=new V,Ht=new vs().setFromUnitVectors(t.up,new V(0,1,0)),we=Ht.clone().invert(),it=new V,yt=new vs,te=new V,ye=2*Math.PI;return function(ht=null){let G=n.object.position;et.copy(G).sub(n.target),et.applyQuaternion(Ht),o.setFromVector3(et),n.autoRotate&&r===s.NONE&&ot(P(ht)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let Pt=n.minAzimuthAngle,jt=n.maxAzimuthAngle;isFinite(Pt)&&isFinite(jt)&&(Pt<-Math.PI?Pt+=ye:Pt>Math.PI&&(Pt-=ye),jt<-Math.PI?jt+=ye:jt>Math.PI&&(jt-=ye),Pt<=jt?o.theta=Math.max(Pt,Math.min(jt,o.theta)):o.theta=o.theta>(Pt+jt)/2?Math.max(Pt,o.theta):Math.min(jt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&T||n.object.isOrthographicCamera?o.radius=It(o.radius):o.radius=It(o.radius*u),et.setFromSpherical(o),et.applyQuaternion(we),G.copy(n.target).add(et),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let re=!1;if(n.zoomToCursor&&T){let fe=null;if(n.object.isPerspectiveCamera){let Ne=et.length();fe=It(Ne*u);let ne=Ne-fe;n.object.position.addScaledVector(b,ne),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Ne=new V(R.x,R.y,0);Ne.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/u)),n.object.updateProjectionMatrix(),re=!0;let ne=new V(R.x,R.y,0);ne.unproject(n.object),n.object.position.sub(ne).add(Ne),n.object.updateMatrixWorld(),fe=et.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;fe!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(fe).add(n.object.position):(ju.origin.copy(n.object.position),ju.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(ju.direction))<MS?t.lookAt(n.target):(Sg.setFromNormalAndCoplanarPoint(n.object.up,n.target),ju.intersectPlane(Sg,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/u)),n.object.updateProjectionMatrix(),re=!0);return u=1,T=!1,re||it.distanceToSquared(n.object.position)>a||8*(1-yt.dot(n.object.quaternion))>a||te.distanceToSquared(n.target)>0?(n.dispatchEvent(Mg),it.copy(n.object.position),yt.copy(n.object.quaternion),te.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ae),n.domElement.removeEventListener("pointerdown",Ae),n.domElement.removeEventListener("pointercancel",D),n.domElement.removeEventListener("lostpointercapture",D),n.domElement.removeEventListener("wheel",_e),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",D),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",xe),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new zi,c=new zi,u=1,h=new V,d=new ge,p=new ge,m=new ge,y=new ge,_=new ge,f=new ge,x=new ge,C=new ge,M=new ge,b=new V,R=new ge,T=!1,L=[],Y={};function P(et){return et!==null?2*Math.PI/60*n.autoRotateSpeed*et:2*Math.PI/60/60*n.autoRotateSpeed}function w(et){let Ht=Math.abs(et)/(100*Math.max(1,window.devicePixelRatio||1));return Math.pow(.95,n.zoomSpeed*Ht)}function ot(et){c.theta-=et}function pt(et){c.phi-=et}let Ut=(function(){let et=new V;return function(we,it){et.setFromMatrixColumn(it,0),et.multiplyScalar(-we),h.add(et)}})(),$=(function(){let et=new V;return function(we,it){n.screenSpacePanning===!0?et.setFromMatrixColumn(it,1):(et.setFromMatrixColumn(it,0),et.crossVectors(n.object.up,et)),et.multiplyScalar(we),h.add(et)}})(),ct=(function(){let et=new V;return function(we,it){let yt=n.domElement;if(n.object.isPerspectiveCamera){let te=n.object.position;et.copy(te).sub(n.target);let ye=et.length();ye*=Math.tan(n.object.fov/2*Math.PI/180),Ut(2*we*ye/yt.clientHeight,n.object.matrix),$(2*it*ye/yt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(Ut(we*(n.object.right-n.object.left)/n.object.zoom/yt.clientWidth,n.object.matrix),$(it*(n.object.top-n.object.bottom)/n.object.zoom/yt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function Q(et){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?u/=et:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function ut(et){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?u*=et:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function xt(et,Ht){if(!n.zoomToCursor)return;T=!0;let we=n.domElement.getBoundingClientRect(),it=et-we.left,yt=Ht-we.top,te=we.width,ye=we.height;R.x=it/te*2-1,R.y=-(yt/ye)*2+1,b.set(R.x,R.y,1).unproject(n.object).sub(n.object.position).normalize()}function It(et){return Math.max(n.minDistance,Math.min(n.maxDistance,et))}function Tt(et){d.set(et.clientX,et.clientY)}function Jt(et){xt(et.clientX,et.clientY),x.set(et.clientX,et.clientY)}function pe(et){y.set(et.clientX,et.clientY)}function At(et){p.set(et.clientX,et.clientY),m.subVectors(p,d).multiplyScalar(n.rotateSpeed);let Ht=n.domElement;ot(2*Math.PI*m.x/Ht.clientHeight),pt(2*Math.PI*m.y/Ht.clientHeight),d.copy(p),n.update()}function ie(et){C.set(et.clientX,et.clientY),M.subVectors(C,x),M.y>0?Q(w(M.y)):M.y<0&&ut(w(M.y)),x.copy(C),n.update()}function he(et){_.set(et.clientX,et.clientY),f.subVectors(_,y).multiplyScalar(n.panSpeed),ct(f.x,f.y),y.copy(_),n.update()}function Me(et){xt(et.clientX,et.clientY),et.deltaY<0?ut(w(et.deltaY)):et.deltaY>0&&Q(w(et.deltaY)),n.update()}function Te(et){let Ht=!1;switch(et.code){case n.keys.UP:et.ctrlKey||et.metaKey||et.shiftKey?pt(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ct(0,n.keyPanSpeed),Ht=!0;break;case n.keys.BOTTOM:et.ctrlKey||et.metaKey||et.shiftKey?pt(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ct(0,-n.keyPanSpeed),Ht=!0;break;case n.keys.LEFT:et.ctrlKey||et.metaKey||et.shiftKey?ot(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ct(n.keyPanSpeed,0),Ht=!0;break;case n.keys.RIGHT:et.ctrlKey||et.metaKey||et.shiftKey?ot(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ct(-n.keyPanSpeed,0),Ht=!0;break}Ht&&(et.preventDefault(),n.update())}function He(et){if(L.length===1)d.set(et.pageX,et.pageY);else{let Ht=gn(et),we=.5*(et.pageX+Ht.x),it=.5*(et.pageY+Ht.y);d.set(we,it)}}function Ze(et){if(L.length===1)y.set(et.pageX,et.pageY);else{let Ht=gn(et),we=.5*(et.pageX+Ht.x),it=.5*(et.pageY+Ht.y);y.set(we,it)}}function Ie(et){let Ht=gn(et),we=et.pageX-Ht.x,it=et.pageY-Ht.y,yt=Math.sqrt(we*we+it*it);x.set(0,yt)}function ce(et){n.enableZoom&&Ie(et),n.enablePan&&Ze(et)}function X(et){n.enableZoom&&Ie(et),n.enableRotate&&He(et)}function se(et){if(L.length==1)p.set(et.pageX,et.pageY);else{let we=gn(et),it=.5*(et.pageX+we.x),yt=.5*(et.pageY+we.y);p.set(it,yt)}m.subVectors(p,d).multiplyScalar(n.rotateSpeed);let Ht=n.domElement;ot(2*Math.PI*m.x/Ht.clientHeight),pt(2*Math.PI*m.y/Ht.clientHeight),d.copy(p)}function kt(et){if(L.length===1)_.set(et.pageX,et.pageY);else{let Ht=gn(et),we=.5*(et.pageX+Ht.x),it=.5*(et.pageY+Ht.y);_.set(we,it)}f.subVectors(_,y).multiplyScalar(n.panSpeed),ct(f.x,f.y),y.copy(_)}function Mt(et){let Ht=gn(et),we=et.pageX-Ht.x,it=et.pageY-Ht.y,yt=Math.sqrt(we*we+it*it);if(C.set(0,yt),yt<1||x.y<1){x.copy(C);return}M.set(0,Math.pow(C.y/x.y,n.zoomSpeed)),Q(M.y),x.copy(C);let te=(et.pageX+Ht.x)*.5,ye=(et.pageY+Ht.y)*.5;xt(te,ye)}function Kt(et){n.enableZoom&&Mt(et),n.enablePan&&kt(et)}function Se(et){n.enableZoom&&Mt(et),n.enableRotate&&se(et)}function Ae(et){n.enabled!==!1&&(L.length===0&&(n.domElement.setPointerCapture(et.pointerId),n.domElement.addEventListener("pointermove",O),n.domElement.addEventListener("pointerup",D)),Ve(et),et.pointerType==="touch"?Ye(et):dt(et))}function O(et){n.enabled!==!1&&(et.pointerType==="touch"?Le(et):ue(et))}function D(et){if(!L.includes(et.pointerId))return;cn(et),L.length===0&&((!n.domElement.hasPointerCapture||n.domElement.hasPointerCapture(et.pointerId))&&n.domElement.releasePointerCapture(et.pointerId),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",D)),n.dispatchEvent(bg),r=s.NONE;let Ht=Y[L[0]];Ht&&Ye({pointerId:L[0],pageX:Ht.x,pageY:Ht.y})}function dt(et){let Ht;switch(et.button){case 0:Ht=n.mouseButtons.LEFT;break;case 1:Ht=n.mouseButtons.MIDDLE;break;case 2:Ht=n.mouseButtons.RIGHT;break;default:Ht=-1}switch(Ht){case zo.DOLLY:if(n.enableZoom===!1)return;Jt(et),r=s.DOLLY;break;case zo.ROTATE:if(et.ctrlKey||et.metaKey||et.shiftKey){if(n.enablePan===!1)return;pe(et),r=s.PAN}else{if(n.enableRotate===!1)return;Tt(et),r=s.ROTATE}break;case zo.PAN:if(et.ctrlKey||et.metaKey||et.shiftKey){if(n.enableRotate===!1)return;Tt(et),r=s.ROTATE}else{if(n.enablePan===!1)return;pe(et),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Id)}function ue(et){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;At(et);break;case s.DOLLY:if(n.enableZoom===!1)return;ie(et);break;case s.PAN:if(n.enablePan===!1)return;he(et);break}}function _e(et){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(et.preventDefault(),n.dispatchEvent(Id),Me(et),n.dispatchEvent(bg))}function xe(et){n.enabled===!1||n.enablePan===!1||Te(et)}function Ye(et){switch(me(et),L.length){case 1:switch(n.touches.ONE){case ko.ROTATE:if(n.enableRotate===!1)return;He(et),r=s.TOUCH_ROTATE;break;case ko.PAN:if(n.enablePan===!1)return;Ze(et),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ko.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ce(et),r=s.TOUCH_DOLLY_PAN;break;case ko.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;X(et),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Id)}function Le(et){switch(me(et),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;se(et),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;kt(et),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Kt(et),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Se(et),n.update();break;default:r=s.NONE}}function ae(et){n.enabled!==!1&&et.preventDefault()}function Ve(et){L.push(et.pointerId)}function cn(et){delete Y[et.pointerId];for(let Ht=0;Ht<L.length;Ht++)if(L[Ht]==et.pointerId){L.splice(Ht,1);return}}function me(et){let Ht=Y[et.pointerId];Ht===void 0&&(Ht=new ge,Y[et.pointerId]=Ht),Ht.set(et.pageX,et.pageY)}function gn(et){let Ht=et.pointerId===L[0]?L[1]:L[0];return Y[Ht]}n.domElement.addEventListener("contextmenu",ae),n.domElement.addEventListener("pointerdown",Ae),n.domElement.addEventListener("pointercancel",D),n.domElement.addEventListener("lostpointercapture",D),n.domElement.addEventListener("wheel",_e,{passive:!1}),this.update()}};function Eg(i,t,e){let n=new Ku(i,t),s=n.update.bind(n),r=new Set,a=null,o=()=>{a?.gesture||(a&&(a.gesture=!0),n.dispatchEvent({type:"gesturestart"}))};n.stopMotion=()=>{let u=i.position.clone(),h=n.target.clone(),d=n.enableDamping;n.enableDamping=!1,s(),i.position.copy(u),n.target.copy(h),n.enableDamping=d,s()},t.addEventListener("pointerdown",u=>{r.size||(a={id:u.pointerId,x:u.clientX,y:u.clientY,time:u.timeStamp,primary:u.button===0,tolerance:u.pointerType==="mouse"?5:8,label:u.target.closest?.(".maplabel button"),moved:!1,multiple:!1}),r.add(u.pointerId),t.setPointerCapture(u.pointerId),a&&r.size>1&&(a.multiple=!0,o())}),t.addEventListener("pointermove",u=>{a&&a.id===u.pointerId&&Math.hypot(u.clientX-a.x,u.clientY-a.y)>=a.tolerance&&(a.moved=!0,o())}),t.addEventListener("pointerup",u=>{let h=r.has(u.pointerId)&&r.size===1&&a&&a.id===u.pointerId&&a.primary&&!a.multiple&&!a.moved&&u.timeStamp-a.time<550&&Math.hypot(u.clientX-a.x,u.clientY-a.y)<a.tolerance,d=a?.label;r.delete(u.pointerId),r.size||(a=null),h&&(d?d.click():e(u))});let c=u=>{r.delete(u.pointerId)&&(a=null)};return t.addEventListener("pointercancel",c),t.addEventListener("lostpointercapture",c),t.addEventListener("wheel",o,{passive:!0,capture:!0}),t.addEventListener("click",u=>{(u.detail>0||u.pointerType)&&u.target.closest?.(".maplabel button")&&(u.preventDefault(),u.stopPropagation())},!0),n}var bS=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(6*i-15)+10)),Dd=new V;function wg(i,t,{now:e=()=>performance.now(),reducedMotion:n=!1}={}){let s=null,r=()=>{s=null};function a(c,u=1200,h=null,d=0){if(r(),t.stopMotion?.(),s={from:i.position.clone(),targetFrom:t.target.clone(),pos:c.pos.clone(),target:c.target.clone(),start:e(),duration:n?0:u,onDone:h,arrivalDelay:n?0:d,orbit:!!c.orbit},s.orbit){s.fromOrbit=new zi().setFromVector3(s.from.clone().sub(s.targetFrom)),s.toOrbit=new zi().setFromVector3(s.pos.clone().sub(s.target));let p=s.toOrbit.theta-s.fromOrbit.theta;s.toOrbit.theta=s.fromOrbit.theta+Math.atan2(Math.sin(p),Math.cos(p))}s.duration||o(s.start)}function o(c){if(!s)return!1;let u=s,h=u.duration?Math.max(0,Math.min(1,(c-u.start)/u.duration)):1,d=bS(h);if(t.target.lerpVectors(u.targetFrom,u.target,d),u.orbit){let p=u.fromOrbit,m=u.toOrbit,y=(_,f)=>_+(f-_)*d;i.position.copy(new V().setFromSpherical(new zi(y(p.radius,m.radius),y(p.phi,m.phi),y(p.theta,m.theta)))).add(t.target)}else{if(u.hop===void 0){u.offFrom=new zi().setFromVector3(u.from.clone().sub(u.targetFrom)),u.offTo=new zi().setFromVector3(u.pos.clone().sub(u.target));let _=u.offTo.theta-u.offFrom.theta;u.offTo.theta=u.offFrom.theta+Math.atan2(Math.sin(_),Math.cos(_));let f=u.offFrom.radius+u.offTo.radius||1;u.hop=Math.min(.45,u.targetFrom.distanceTo(u.target)/f*.5)}let p=u.offFrom,m=u.offTo,y=(_,f)=>_+(f-_)*d;Dd.setFromSpherical(new zi(y(p.radius,m.radius)*(1+u.hop*Math.sin(d*Math.PI)),y(p.phi,m.phi),y(p.theta,m.theta))),h===1&&Dd.copy(u.pos).sub(u.target),i.position.copy(t.target).add(Dd)}return h===1&&c>=u.start+u.duration+u.arrivalDelay&&(s=null,u.onDone?.()),!0}return{move:a,update:o,cancel:r,get active(){return!!s},get destination(){return s}}}function Tg(i,t,{width:e,depth:n,heightAt:s,cellSize:r=20,clearance:a=8,isCut:o=()=>!1,automatic:c=()=>!1}){let u=t.update.bind(t),h=new V,d=new V,p=new V,m=new Map,y=t.domElement,_=(R,T)=>Math.abs(R)<=e/2&&Math.abs(T)<=n/2,f=(R,T,L)=>Math.max(T,Math.min(L,R));t.minDistance=10,t.maxDistance=12500,t.minPolarAngle=Math.PI/180,t.maxPolarAngle=Math.PI*.482,t.screenSpacePanning=!1,t.zoomToCursor=!0;function x(R,T){if(T.y>=-1e-5)return null;let L=0,Y=t.maxDistance;for(let[pt,Ut]of[["x",e],["z",n]])if(Math.abs(T[pt])<1e-8){if(Math.abs(R[pt])>Ut/2)return null}else{let $=(-Ut/2-R[pt])/T[pt],ct=(Ut/2-R[pt])/T[pt];L=Math.max(L,Math.min($,ct)),Y=Math.min(Y,Math.max($,ct))}if(Y<=L)return null;let P=pt=>R.y+T.y*pt-s(R.x+T.x*pt,R.z+T.z*pt);if(P(L)<=0)return null;let w=Math.max(1,Math.ceil((Y-L)*Math.hypot(T.x,T.z)/(r/2))),ot=L;for(let pt=1;pt<=w;pt++){let Ut=L+(Y-L)*pt/w;if(P(Ut)<=0){for(let $=0;$<14;$++){let ct=(ot+Ut)/2;P(ct)>0?ot=ct:Ut=ct}return R.clone().addScaledVector(T,(ot+Ut)/2)}ot=Ut}return null}function C(R=!0){let T=t.target,L=i.position,Y=f(T.x,-e/2,e/2)-T.x,P=f(T.z,-n/2,n/2)-T.z;if(T.x+=Y,T.z+=P,L.x+=Y,L.z+=P,R&&Math.abs(T.y-s(T.x,T.z))>.03){h.copy(T).sub(L).normalize();let ot=x(L,h);ot&&ot.distanceTo(L)>=t.minDistance&&T.copy(ot),T.y=s(T.x,T.z)}p.copy(L).sub(T);let w=p.length();(w<t.minDistance||w>t.maxDistance)&&(w<1e-8&&p.set(0,1,0),L.copy(T).add(p.setLength(f(w,t.minDistance,t.maxDistance)))),_(L.x,L.z)&&!o(L.x,L.z)&&(L.y=Math.max(L.y,s(L.x,L.z)+a)),i.lookAt(T),i.updateMatrixWorld()}t.update=(...R)=>{d.copy(i.position);let T=u(...R);return C(!c()),T||d.distanceToSquared(i.position)>1e-10};function M(R,T){let L=y.getBoundingClientRect();i.updateMatrixWorld(),h.set((R-L.left)/L.width*2-1,1-(T-L.top)/L.height*2,1).unproject(i).sub(i.position).normalize(),t.zoomToCursor=!!x(i.position,h)}y.addEventListener("wheel",R=>M(R.clientX,R.clientY),{capture:!0,passive:!0});for(let R of["pointerdown","pointermove"])y.addEventListener(R,T=>{if(R==="pointerdown"&&T.pointerType==="mouse"&&T.button===1&&M(T.clientX,T.clientY),T.pointerType==="touch"&&!(R==="pointermove"&&!m.has(T.pointerId))&&(m.set(T.pointerId,{x:T.clientX,y:T.clientY}),m.size===2)){let[L,Y]=[...m.values()];M((L.x+Y.x)/2,(L.y+Y.y)/2)}},{capture:!0,passive:!0});for(let R of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(R,T=>m.delete(T.pointerId),!0);function b({base:R,scale:T=1,heading:L,polar:Y}={}){R||C();let P=(R?.target||t.target).clone();p.copy(R?.pos||i.position).sub(P);let w=new zi().setFromVector3(p);return w.radius=f(w.radius*T,t.minDistance,t.maxDistance),L!==void 0&&(w.theta=-L),Y!==void 0&&(w.phi=f(Y,t.minPolarAngle,t.maxPolarAngle)),{target:P,pos:new V().setFromSpherical(w).add(P),orbit:!0}}return{pose:b,constrain:C,groundPoint:x}}var Ho=class extends yi{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ge(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},ka=new V,Ag=new Dn,Rg=new Dn,Cg=new V,Pg=new V,Qu=class{constructor(t={}){let e=this,n,s,r,a,o={objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:n,height:s}},this.render=function(m,y){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Ag.copy(y.matrixWorldInverse),Rg.multiplyMatrices(y.projectionMatrix,Ag),u(m,m,y),p(m)},this.setSize=function(m,y){n=m,s=y,r=n/2,a=s/2,c.style.width=m+"px",c.style.height=y+"px"};function u(m,y,_){if(m.isCSS2DObject){ka.setFromMatrixPosition(m.matrixWorld),ka.applyMatrix4(Rg);let f=m.visible===!0&&ka.z>=-1&&ka.z<=1&&m.layers.test(_.layers)===!0;if(m.element.style.display=f===!0?"":"none",f===!0){m.onBeforeRender(e,y,_);let C=m.element;C.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(ka.x*r+r)+"px,"+(-ka.y*a+a)+"px)",C.parentNode!==c&&c.appendChild(C),m.onAfterRender(e,y,_)}let x={distanceToCameraSquared:h(_,m)};o.objects.set(m,x)}for(let f=0,x=m.children.length;f<x;f++)u(m.children[f],y,_)}function h(m,y){return Cg.setFromMatrixPosition(m.matrixWorld),Pg.setFromMatrixPosition(y.matrixWorld),Cg.distanceToSquared(Pg)}function d(m){let y=[];return m.traverse(function(_){_.isCSS2DObject&&y.push(_)}),y}function p(m){let y=d(m).sort(function(f,x){if(f.renderOrder!==x.renderOrder)return x.renderOrder-f.renderOrder;let C=o.objects.get(f).distanceToCameraSquared,M=o.objects.get(x).distanceToCameraSquared;return C-M}),_=y.length;for(let f=0,x=y.length;f<x;f++)y[f].element.style.zIndex=_-f}}};function Lg(){let i=document.querySelector("#gesture-tour"),t=document.querySelector("#tour-open"),e=document.querySelector("#tour-skip"),n=[...i.querySelectorAll(".tour-step")],s=[...i.querySelectorAll(".tour-progress i")],r=matchMedia("(prefers-reduced-motion:reduce)"),a=[],o;function c(){a.forEach(clearTimeout),a=[],cancelAnimationFrame(o)}function u(p){n.forEach((m,y)=>{m.classList.toggle("active",y===p),m.setAttribute("aria-hidden",String(y!==p)),s[y].classList.toggle("active",y===p)})}function h(){c(),i.classList.remove("show"),i.contains(document.activeElement)&&t.focus({preventScroll:!0}),a.push(setTimeout(()=>{i.hidden=!0},r.matches?0:600))}function d(){c(),i.classList.remove("show"),n.forEach(p=>p.classList.remove("active")),i.hidden=!1,i.offsetWidth,u(0),o=requestAnimationFrame(()=>i.classList.add("show")),a.push(setTimeout(()=>u(1),3800)),a.push(setTimeout(()=>u(2),6500)),a.push(setTimeout(h,9300))}return t.addEventListener("click",d),e.addEventListener("click",h),document.addEventListener("keydown",p=>{p.key==="Escape"&&!i.hidden&&h()}),document.addEventListener("pointerdown",p=>{!i.hidden&&p.target instanceof Element&&!p.target.closest("#gesture-tour,#tour-open,#seal")&&h()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&h()}),{start:d,stop:h}}var Ig=new es,th=new V,Ha=class extends Hu{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ke(t,3)),this.setAttribute("uv",new Ke(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Bo(e,6,1);return this.setAttribute("instanceStart",new er(n,3,0)),this.setAttribute("instanceEnd",new er(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Bo(e,6,1);return this.setAttribute("instanceColorStart",new er(n,3,0)),this.setAttribute("instanceColorEnd",new er(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Uu(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Ig.setFromBufferAttribute(e),this.boundingBox.union(Ig))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)th.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(th)),th.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(th));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Pe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ge(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};hs.line={uniforms:$u.merge([Pe.common,Pe.fog,Pe.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var uo=class extends Ps{constructor(t){super({type:"LineMaterial",uniforms:$u.clone(hs.line.uniforms),vertexShader:hs.line.vertexShader,fragmentShader:hs.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var Dg=new V,Ug=new V,Xi=new Fn,qi=new Fn,vr=new Fn,Ud=new V,Nd=new Dn,Yi=new Gu,Ng=new V,eh=new es,nh=new _s,_r=new Fn,Mr,Vo;function Og(i,t,e){return _r.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),_r.multiplyScalar(1/_r.w),_r.x=Vo/e.width,_r.y=Vo/e.height,_r.applyMatrix4(i.projectionMatrixInverse),_r.multiplyScalar(1/_r.w),Math.abs(Math.max(_r.x,_r.y))}function SS(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,c=a;o<c;o++){Yi.start.fromBufferAttribute(s,o),Yi.end.fromBufferAttribute(r,o),Yi.applyMatrix4(e);let u=new V,h=new V;Mr.distanceSqToSegment(Yi.start,Yi.end,h,u),h.distanceTo(u)<Vo*.5&&t.push({point:h,pointOnLine:u,distance:Mr.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function ES(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,c=o.attributes.instanceStart,u=o.attributes.instanceEnd,h=Math.min(o.instanceCount,c.count),d=-t.near;Mr.at(1,vr),vr.w=1,vr.applyMatrix4(t.matrixWorldInverse),vr.applyMatrix4(n),vr.multiplyScalar(1/vr.w),vr.x*=r.x/2,vr.y*=r.y/2,vr.z=0,Ud.copy(vr),Nd.multiplyMatrices(t.matrixWorldInverse,a);for(let p=0,m=h;p<m;p++){if(Xi.fromBufferAttribute(c,p),qi.fromBufferAttribute(u,p),Xi.w=1,qi.w=1,Xi.applyMatrix4(Nd),qi.applyMatrix4(Nd),Xi.z>d&&qi.z>d)continue;if(Xi.z>d){let M=Xi.z-qi.z,b=(Xi.z-d)/M;Xi.lerp(qi,b)}else if(qi.z>d){let M=qi.z-Xi.z,b=(qi.z-d)/M;qi.lerp(Xi,b)}Xi.applyMatrix4(n),qi.applyMatrix4(n),Xi.multiplyScalar(1/Xi.w),qi.multiplyScalar(1/qi.w),Xi.x*=r.x/2,Xi.y*=r.y/2,qi.x*=r.x/2,qi.y*=r.y/2,Yi.start.copy(Xi),Yi.start.z=0,Yi.end.copy(qi),Yi.end.z=0;let _=Yi.closestPointToPointParameter(Ud,!0);Yi.at(_,Ng);let f=Yu.lerp(Xi.z,qi.z,_),x=f>=-1&&f<=1,C=Ud.distanceTo(Ng)<Vo*.5;if(x&&C){Yi.start.fromBufferAttribute(c,p),Yi.end.fromBufferAttribute(u,p),Yi.start.applyMatrix4(a),Yi.end.applyMatrix4(a);let M=new V,b=new V;Mr.distanceSqToSegment(Yi.start,Yi.end,b,M),e.push({point:b,pointOnLine:M,distance:Mr.origin.distanceTo(b),object:i,face:null,faceIndex:p,uv:null,uv1:null})}}}var ih=class extends $e{constructor(t=new Ha,e=new uo({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,c=e.count;a<c;a++,o+=2)Dg.fromBufferAttribute(e,a),Ug.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Dg.distanceTo(Ug);let r=new Bo(s,2,1);return t.setAttribute("instanceDistanceStart",new er(r,1,0)),t.setAttribute("instanceDistanceEnd",new er(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Mr=t.ray;let a=this.matrixWorld,o=this.geometry,c=this.material;Vo=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),nh.copy(o.boundingSphere).applyMatrix4(a);let u;if(n)u=Vo*.5;else{let d=Math.max(s.near,nh.distanceToPoint(Mr.origin));u=Og(s,d,c.resolution)}if(nh.radius+=u,Mr.intersectsSphere(nh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),eh.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=Vo*.5;else{let d=Math.max(s.near,eh.distanceToPoint(Mr.origin));h=Og(s,d,c.resolution)}eh.expandByScalar(h),Mr.intersectsBox(eh)!==!1&&(n?SS(this,e):ES(this,s,e))}};var Va=class extends Ha{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var sh=class extends ih{constructor(t=new Va,e=new uo({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function ho(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new wn,u=0;for(let h=0;h<i.length;++h){let d=i[h],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,m,h),u+=m}}if(e){let h=0,d=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let y=0;y<m.count;++y)d.push(m.getX(y)+h);h+=i[p].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Fg(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){let m=[];for(let _=0;_<a[h].length;++_)m.push(a[h][_][p]);let y=Fg(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(y)}}return c}function Fg(i){let t,e,n,s=-1,r=0;for(let u=0;u<i.length;++u){let h=i[u];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let u=0;u<i.length;++u)a.set(i[u].array,o),o+=i[u].array.length;let c=new Yn(a,e,n);return s!==void 0&&(c.gpuType=s),c}function Bg(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),c={},u={},h=[],d=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let C=0,M=o.length;C<M;C++){let b=o[C],R=i.attributes[b];c[b]=new Yn(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let T=i.morphAttributes[b];T&&(u[b]=new Yn(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized))}let m=t*.5,y=Math.log10(1/t),_=Math.pow(10,y),f=m*_;for(let C=0;C<r;C++){let M=n?n.getX(C):C,b="";for(let R=0,T=o.length;R<T;R++){let L=o[R],Y=i.getAttribute(L),P=Y.itemSize;for(let w=0;w<P;w++)b+=`${~~(Y[d[w]](M)*_+f)},`}if(b in e)h.push(e[b]);else{for(let R=0,T=o.length;R<T;R++){let L=o[R],Y=i.getAttribute(L),P=i.morphAttributes[L],w=Y.itemSize,ot=c[L],pt=u[L];for(let Ut=0;Ut<w;Ut++){let $=d[Ut],ct=p[Ut];if(ot[ct](a,Y[$](M)),P)for(let Q=0,ut=P.length;Q<ut;Q++)pt[Q][ct](a,P[Q][$](M))}}e[b]=a,h.push(a),a++}}let x=i.clone();for(let C in i.attributes){let M=c[C];if(x.setAttribute(C,new Yn(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),C in u)for(let b=0;b<u[C].length;b++){let R=u[C][b];x.morphAttributes[C][b]=new Yn(R.array.slice(0,a*R.itemSize),R.itemSize,R.normalized)}}return x.setIndex(h),x}var Od=new V(-.4,.85,.35).normalize();function rh(i,t,e=0,n=0,s=0){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.translate(e,n,s),r.computeVertexNormals();let a=new on(t),o=r.attributes.normal,c=new Float32Array(o.count*3);for(let u=0;u<o.count;u++){let h=.62+.38*Math.max(0,o.getX(u)*Od.x+o.getY(u)*Od.y+o.getZ(u)*Od.z);c[u*3]=a.r*h,c[u*3+1]=a.g*h,c[u*3+2]=a.b*h}return r.deleteAttribute("normal"),r.setAttribute("color",new Yn(c,3)),r}var ei=(i,t,e,n,s,r,a)=>rh(new bi(i,t,e),n,s,r,a),zg="#e2862b",wS="#f0c8a0",TS="#3b4a63",AS="#7c5b3c",kg="#f3e6c4",Go="#466266",Vg="#943f2d",Gg="#eee8d8",Hg="#2e6fd0",RS="#7a4fc9",Fd="#26282a";function CS(i){let t=new Rn;t.add(new $e(ho([ei(.3,.36,.19,zg,0,.64,0),ei(.22,.27,.1,AS,0,.66,.14),ei(.08,.33,.1,"#d27a22",-.195,.625,0),ei(.08,.33,.1,"#d27a22",.195,.625,0),rh(new Wi(.115,8,6),wS,0,.91,0),rh(new Gi(.17,.17,.025,10),kg,0,.975,0),rh(new Gi(.09,.11,.08,10),kg,0,1.02,0)]),i));let e=s=>{let r=new $e(ei(.11,.44,.13,TS,0,-.22,0),i);return r.position.set(s,.46,0),t.add(r),r},n=[e(-.075),e(.075)];return{group:t,px:34,real:1.65,base:[zg,1,1],box:[-.32,-1.12,.32,.22],swing(s){n[0].rotation.x=s*.55,n[1].rotation.x=-s*.55}}}function PS(i){let t=new Rn;return t.add(new $e(ho([ei(.34,.27,1,Hg,0,.195,0),ei(.352,.1,.8,Go,0,.255,.04),ei(.3,.11,.02,Go,0,.25,-.505),ei(.26,.09,.02,Go,0,.26,.505),ei(.351,.025,.98,"#f7f5ee",0,.13,0),ei(.28,.03,.86,"#d9e6f7",0,.345,.02),ei(.36,.1,.14,Fd,0,.06,-.32),ei(.36,.1,.14,Fd,0,.06,.32),ei(.05,.03,.01,"#ffe9a8",-.11,.12,-.505),ei(.05,.03,.01,"#ffe9a8",.11,.12,-.505)]),i)),{group:t,px:64,real:11,base:[Hg,1.05,1.55],pitch:!0,box:[-.55,-.5,.55,.28]}}function LS(i){let t=new Rn;return t.add(new $e(ho([ei(.3,.3,.8,Gg,0,.21,0),ei(.312,.12,.7,Go,0,.25,0),ei(.26,.1,.012,Go,0,.25,-.405),ei(.26,.1,.012,Go,0,.25,.405),ei(.32,.05,.84,Vg,0,.385,0),ei(.24,.06,.6,Fd,0,.03,0)]),i)),{group:t,px:64,real:13,base:[RS,.95,1.3],pitch:!0,box:[-.5,-.55,.5,.28]}}function IS(i){let t=new Rn;return t.add(new $e(ho([ei(.12,.07,.2,"#3e514c",0,-.035,0),ei(.035,.24,.035,"#594937",0,-.19,0),ei(.44,.38,.38,Vg,0,-.5,0),ei(.452,.14,.392,Go,0,-.46,0),ei(.36,.04,.32,Gg,0,-.29,0)]),i)),{group:t,px:76,real:3.8,box:[-.3,-.12,.3,.72]}}function Wg(i){let t=new Rn;t.visible=!1,t.renderOrder=1e6,i.add(t);let e=new fs({vertexColors:!0,transparent:!0,fog:!1,toneMapped:!1}),n=new fs({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),s=(f,x,C)=>{let M=new on(x),b=f.attributes.position.count,R=new Float32Array(b*4);for(let T=0;T<b;T++)R.set([M.r,M.g,M.b,C],T*4);return f.deleteAttribute("uv"),f.deleteAttribute("normal"),f.setAttribute("color",new Yn(R,4)),f},r=([f,x,C])=>new $e(ho([s(new Pu(.34,24),f,.32),s(new Iu(.34,.42,24),"#ffffff",.92)]).rotateX(-Math.PI/2).scale(x,1,C).translate(0,.005,0),n),a={walk:CS(e),bus:PS(e),funicular:LS(e),cable:IS(e)};for(let f of Object.values(a))f.group.rotation.order="YXZ",f.group.visible=!1,t.add(f.group),f.base&&f.group.add(r(f.base));let o=-1,c=f=>{let x=f.info.render.frame;x!==o&&(o=x,f.state.buffers.depth.setMask(!0),f.clearDepth())};t.traverse(f=>{f.isGroup?f.renderOrder=1e6:f.isMesh&&(f.onBeforeRender=c,f.renderOrder=f.material===e?1:0)});let u=null,h=0,d=null,p=0,m=0,y=0,_=new V;return{get visible(){return t.visible},get mode(){return u},show(f,x){f!==u&&(u&&(a[u].group.visible=!1),u=f,a[u].group.visible=!0,t.visible=!0,h=x)},hide(){u&&(a[u].group.visible=!1),t.visible=!1,u=null,d=null,m=0},update(f,x,C,M,b,R,T){if(!u)return;let L=a[u],Y=Math.min(1,(b-h)/320),P=Y<1?.35+.65*(1+2.2*(Y-1)**3+1.2*(Y-1)**2):1,w=Math.max(L.real,L.px/T);if(y=w*T,t.position.copy(f),t.scale.setScalar(w*P),x!==null)if(d===null)d=x;else{let ot=Math.atan2(Math.sin(x-d),Math.cos(x-d));d+=ot*Math.min(1,R*10)}m+=((M?1:0)-m)*Math.min(1,R*8),M&&(p+=R*Math.PI*2*2.3),L.group.rotation.set(L.pitch?Math.max(-.5,Math.min(.5,C)):0,-(d??0),u==="cable"?Math.sin(b/320)*.05*m:0),L.swing?.(Math.sin(p)*m)},screenBox(f,x,C){if(!t.visible||!u||(_.copy(t.position).project(f),_.z<-1||_.z>1))return null;let M=(_.x+1)/2*x,b=(1-_.y)/2*C,R=a[u].box,T=y;return[M+R[0]*T,b+R[1]*T,M+R[2]*T,b+R[3]*T]}}}var Xg={walk:{name:"\u6B65\u884C",color:"#e2862b"},funicular:{name:"\u7F06\u8F66",color:"#7a4fc9"},cable:{name:"\u7D22\u9053",color:"#7a4fc9"},bus:{name:"\u666F\u4EA4\u8F66",color:"#2e6fd0"}},Bd={walk:1,funicular:1.3,cable:1.6,bus:2.5},DS={walk:1,funicular:1.3,cable:1.6,bus:2.4},US='<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-7.5L14 16v5M8 12l2-4.5 3-.5 2.5 3.5L18 11M10.5 7.8 9 13"/></svg>',NS='<svg viewBox="0 0 24 24"><path d="M3 5.5 21 3M12 4.3V8M6.5 8h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16.5v-7A1.5 1.5 0 0 1 6.5 8zM5 12.5h14"/></svg>',OS='<svg viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="15" rx="2.5"/><path d="M4.5 11h15M8 18.5V21M16 18.5V21"/><circle cx="8.5" cy="15" r=".9"/><circle cx="15.5" cy="15" r=".9"/></svg>',zd='<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',qg='<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',FS='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',Ga=i=>i>=1e3?`${(i/1e3).toFixed(1)} \u516C\u91CC`:`${Math.round(i/10)*10} \u7C73`;function tn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Yg(i){let{routes:t,world:e,camera:n,controls:s,hAt:r,realH:a=it=>it,fly:o,pose:c,cancelFlight:u,openPanel:h,closeSheetsForRoute:d,onFrame:p,isMobile:m,visibleRect:y}=i,_=document.querySelector("#route-list"),f=document.querySelector("#route-detail"),x=document.querySelector("#route-hud"),C=x.querySelector(".rh-stops"),M=x.querySelector(".rh-bar i"),b=new Rn;b.renderOrder=5,e.add(b);let R=[],T=null,L=[],Y=[],P=null,w=null,ot=-1,pt=null,Ut=()=>{clearTimeout(pt),pt=null};function $(it){let yt=it.pts,te=[],ye=it.mode==="cable"?22:2.6,Qt=r(...yt[0])+ye,ht=r(...yt.at(-1))+ye,G=0,Pt=[];for(let re=1;re<yt.length;re++){let fe=Math.hypot(yt[re][0]-yt[re-1][0],yt[re][1]-yt[re-1][1]);Pt.push(fe),G+=fe}let jt=0;for(let re=0;re<yt.length;re++)if(re>0){let[fe,Ne]=yt[re-1],[ne,Ue]=yt[re],Ge=Pt[re-1],ze=Math.max(1,Math.ceil(Ge/6));for(let sn=1;sn<=ze;sn++){let mn=sn/ze,dn=fe+(ne-fe)*mn,Cn=Ne+(Ue-Ne)*mn,An=jt+Ge*mn,Gn=r(dn,Cn)+2.6,li=it.mode==="cable"?Math.max(Gn+12,Qt+(ht-Qt)*(An/G)):Gn;te.push(new V(dn,li,Cn))}jt+=Ge}else te.push(new V(yt[0][0],it.mode==="cable"?Qt:r(...yt[0])+2.6,yt[0][1]));return te}function ct(it,yt,te,ye={}){let Qt=new Va;Qt.setPositions(it.flatMap(Pt=>[Pt.x,Pt.y,Pt.z]));let ht=new uo({color:yt,linewidth:te,transparent:!0,opacity:ye.opacity??1,depthTest:ye.depthTest??!0,depthWrite:!1,dashed:!!ye.dashed,dashSize:9,gapSize:7});ht.resolution.set(innerWidth,innerHeight),R.push(ht);let G=new sh(Qt,ht);return ye.dashed&&G.computeLineDistances(),G.renderOrder=ye.order??5,G.frustumCulled=!1,b.add(G),G}addEventListener("resize",()=>{for(let it of R)it.resolution.set(innerWidth,innerHeight)});function Q(it){ut();let yt=[];it.legs.forEach((Qt,ht)=>Qt.parts.forEach(G=>{let Pt=Xg[G.mode].color,jt=G.mode!=="walk",re=G.segments||[{pts:G.pts,estimated:!1}];for(let fe of re){let Ne=$({...G,pts:fe.pts}),ne=fe.estimated,Ue={dashed:jt||ne};ct(Ne,Pt,4,{...Ue,depthTest:!1,opacity:.38,order:4}),ct(Ne,"#ffffff",8.5,{...Ue,order:5}),ct(Ne,Pt,5,{...Ue,opacity:ne?.75:1,order:6});for(let Ge of Ne)yt.push({p:Ge,mode:G.mode,leg:ht})}}));let te=new Map;it.stops.forEach((Qt,ht)=>{te.has(Qt.place)||te.set(Qt.place,{s:Qt,idx:[]}),te.get(Qt.place).idx.push(ht)});let ye=it.stops.length-1;for(let{s:Qt,idx:ht}of te.values()){let G=tn("div","maplabel route-stop"+(ht.includes(0)?" start":ht.includes(ye)?" end":"")),Pt=tn("button"),jt=tn("span","rs-name",Qt.n);Pt.type="button",Pt.title=Qt.n,Pt.tabIndex=-1,Pt.append(tn("span","rs-num"+(ht.length>1?" multi":""),ht.map(Ne=>Ne+1).join("\xB7")),jt),Pt.onclick=()=>Ie(ht[0]);let re=tn("i");G.append(Pt,re);let fe=new Ho(G);fe.center.set(.5,1),fe.position.set(Qt.x,r(Qt.x,Qt.z)+9,Qt.z),b.add(fe);for(let Ne of ht)L[Ne]=G;Y.push({box:G,b:Pt,name:jt,stem:re,label:fe,lift:0,rank:ht.includes(0)||ht.includes(ye)?1:2+ht[0]/100})}xt="",P=he(it,yt),document.body.classList.add("route-on")}function ut(){for(let it of[...b.children])b.remove(it),it.isLine2&&(it.geometry.dispose(),it.material.dispose()),it.isCSS2DObject&&it.element.remove();R.length=0,L=[],Y=[],P=null,document.body.classList.remove("route-on")}let xt="",It=0,Tt=null,Jt=[],pe=-1e9,At=new V;function ie(it){if(!Y.length)return!1;n.updateMatrixWorld();let yt=n.matrixWorld.elements.map(ne=>ne.toFixed(1)).join()+n.projectionMatrix.elements.join()+innerWidth+"x"+innerHeight+":"+ot+":"+(X.mode??"");if(yt===xt&&it-It<500)return!1;(!Tt||it-pe>=500)&&(Tt=y(),Jt=i.covers?.()??[],pe=it),xt=yt,It=it;let te=Tt,ye=innerWidth,Qt=innerHeight,ht=[],G=[],Pt=L[ot],jt=(ne,Ue)=>Ue.some(Ge=>ne[0]<Ge[2]&&ne[2]>Ge[0]&&ne[1]<Ge[3]&&ne[3]>Ge[1]),re=(ne,Ue)=>[ne[0]+Ue,ne[1]+Ue,ne[2]-Ue,ne[3]-Ue],fe=[...Y].sort((ne,Ue)=>(Ue.box===Pt)-(ne.box===Pt)||ne.rank-Ue.rank),Ne=X.screenBox(n,ye,Qt);Ne&&ht.push(Ne);for(let ne of fe){!ne.bh&&ne.b.offsetHeight&&(ne.bw=ne.b.offsetWidth,ne.bh=ne.b.offsetHeight,ne.h=ne.box.offsetHeight-ne.lift,ne.nw=ne.name.offsetWidth,ne.nh=ne.name.offsetHeight),ne.label.getWorldPosition(At).project(n),ne.on=At.z>-1&&At.z<1;let Ue=ne.bw||26,Ge=ne.bh||26,ze=(At.x+1)/2*ye,sn=(1-At.y)/2*Qt-(ne.h||36)+Ge/2,mn=Cn=>[ze-Ue/2,sn-Cn-Ge/2,ze+Ue/2,sn-Cn+Ge/2],dn=0;if(ne.on){let Cn=mn(0),An=ht.filter(li=>jt(re(Cn,6),[li])),Gn=An.length?Math.max(...An.map(li=>Cn[3]-li[1]+2)):0;Gn&&Gn<=2*Ge+6&&mn(Gn)[1]>=te.top&&!jt(re(mn(Gn),4),ht)&&!jt(mn(Gn),Jt)&&(dn=Math.round(Gn))}ne.dot=mn(dn),ne.on&&ht.push(ne.dot),ne.stemBox=ne.on?[ze-4,ne.dot[3],ze+4,(1-At.y)/2*Qt+5]:null,ne.stemBox&&G.push(ne.stemBox),dn!==ne.lift&&(ne.lift=dn,ne.stem.style.height=dn?`${10+dn}px`:""),ne.box.classList.toggle("veiled",!!Ne&&ne.on&&jt([ze-4,ne.dot[3],ze+4,(1-At.y)/2*Qt+6],[Ne]))}for(let ne of fe){let Ue=0;if(ne.on){let Ge=ne.nw||[...ne.name.textContent].length*12+20,ze=ne.nh||22,[sn,mn,dn,Cn]=ne.dot,An=(mn+Cn)/2,Gn=[[dn+3,An-ze/2,dn+3+Ge,An+ze/2],[sn-3-Ge,An-ze/2,sn-3,An+ze/2]],li=En=>En[0]>=te.left+4&&En[2]<=te.right-4&&En[1]>=te.top+2&&En[3]<=te.bottom-2,ss=G.filter(En=>En!==ne.stemBox),rs=En=>li(En)&&!jt(En,Jt),Un=Gn.findIndex(En=>rs(En)&&!jt(En,ht)&&!jt(En,ss));Un<0&&ne.box===Pt&&(Un=Gn.findIndex(En=>rs(En)&&!(Ne&&jt(En,[Ne]))),Un<0&&(Un=Gn.findIndex(rs)),Un<0&&(Un=Gn.findIndex(li)),Un<0&&(Un=Math.max(0,Gn.findIndex(En=>En[0]>=0&&En[2]<=ye)))),Un>=0&&(Ue=Un?-1:1,ht.push(Gn[Un]))}ne.box.classList.toggle("named",Ue!==0),ne.box.classList.toggle("flip",Ue===-1)}return!0}function he(it,yt){let te=[],ye=[],Qt=[],ht=0;yt.forEach((re,fe)=>{fe&&(ht+=re.p.distanceTo(yt[fe-1].p)/Bd[re.mode]),te.push(re.p),ye.push(ht),Qt.push(re.mode)});let G=it.stops.map((re,fe)=>{if(fe===0)return 0;let Ne=0,ne=1/0,Ue=yt.findLastIndex(Ge=>Ge.leg===fe-1);for(let Ge=Math.max(0,Ue-40);Ge<=Ue;Ge++){let ze=Math.hypot(te[Ge].x-re.x,te[Ge].z-re.z);ze<ne&&(ne=ze,Ne=Ge)}return ye[Ne]}),Pt=it.legs.map((re,fe)=>ye[yt.findLastIndex(Ne=>Ne.leg===fe)]),jt=[];for(let re=1;re<yt.length;re++)yt[re].mode!==yt[re-1].mode&&yt[re].leg===yt[re-1].leg&&jt.push(ye[re-1]);return{pts:te,cum:ye,modes:Qt,total:ht,stopAt:G,legEnd:Pt,switches:jt}}function Me(it,yt){let{pts:te,cum:ye}=it,Qt=0,ht=ye.length-1;if(yt<=0)return te[0].clone();if(yt>=ye[ht])return te[ht].clone();for(;ht-Qt>1;){let Pt=Qt+ht>>1;ye[Pt]<=yt?Qt=Pt:ht=Pt}let G=(yt-ye[Qt])/Math.max(1e-6,ye[ht]-ye[Qt]);return te[Qt].clone().lerp(te[ht],G)}function Te(it,yt){let{cum:te,modes:ye}=it,Qt=0,ht=te.length-1;if(yt>=te[ht])return ye[ht];for(;ht-Qt>1;){let G=Qt+ht>>1;te[G]<=yt?Qt=G:ht=G}return ye[ht]}function He(it){let yt=[];it.legs.forEach(Un=>Un.parts.forEach(En=>En.pts.forEach(([$i,z],vt)=>{(vt%3===0||vt===En.pts.length-1)&&yt.push([$i,z,8,0,0])}))),it.stops.forEach(Un=>yt.push([Un.x,Un.z,9,15,38]));let te=yt.length,ye=yt.reduce((Un,En)=>Un+En[0],0)/te,Qt=yt.reduce((Un,En)=>Un+En[1],0)/te,ht=0,G=0,Pt=0;for(let[Un,En]of yt)ht+=(Un-ye)**2,G+=(En-Qt)**2,Pt+=(Un-ye)*(En-Qt);let jt=Math.atan2(2*Pt,ht-G)/2*180/Math.PI;for(;jt-25>90;)jt-=180;for(;25-jt>90;)jt+=180;let re=52,fe=y(),Ne=innerWidth,ne=innerHeight,Ue=22,Ge=16,ze={w:fe.right-fe.left,h:fe.bottom-fe.top},sn=(fe.left+fe.right)/2+fe.shiftX,mn=(fe.top+fe.bottom)/2+fe.shiftY,dn=new Vi(43,Ne/ne,1,6e4),Cn=new V,An=new V,Gn=new V,li=ye,ss=Qt,rs=1600;for(let Un=0;Un<30;Un++){let En=c(li,ss,rs,jt,re);dn.position.copy(En.pos),dn.lookAt(En.target),dn.updateMatrixWorld();let $i=1/0,z=-1/0,vt=1/0,Ft=-1/0;for(let[an,fn,hn,ln,kn]of yt){Cn.set(an,(r(an,fn)+hn)*e.scale.y,fn).project(dn);let Si=(Cn.x+1)/2*Ne,ci=(1-Cn.y)/2*ne;$i=Math.min($i,Si-ln),z=Math.max(z,Si+ln),vt=Math.min(vt,ci-kn),Ft=Math.max(Ft,ci)}let Vt=Math.max((z-$i)/Math.max(80,ze.w-2*Ue),(Ft-vt)/Math.max(60,ze.h-2*Ge)),Nt=2*rs*Math.tan(43*Math.PI/360)/ne,Oe=($i+z)/2-sn,Xe=(vt+Ft)/2-mn;An.setFromMatrixColumn(dn.matrixWorld,0).setY(0).normalize(),Gn.setFromMatrixColumn(dn.matrixWorld,2).negate().setY(0).normalize();let rn=Nt/Math.cos(re*Math.PI/180);if(li+=(An.x*Oe*Nt-Gn.x*Xe*rn)*.85,ss+=(An.z*Oe*Nt-Gn.z*Xe*rn)*.85,rs=Math.min(12e3,Math.max(250,rs*Math.min(1.8,Math.max(.55,Vt)))),Math.abs(Vt-1)<.01&&Math.abs(Oe)<2&&Math.abs(Xe)<2)break}return c(li,ss,rs*1.06,jt,re)}function Ze(){if(Se(),!T)return;let it=He(T);o(it,1500)}function Ie(it){if(!T)return;Se();let yt=T.stops[it];o(c(yt.x,yt.z,T.id==="tiantai-classic"?420:260,25,55),1300),ce(it)}function ce(it){ot=it;for(let yt of new Set(L))yt.classList.toggle("active",yt===L[it]);f.querySelectorAll(".rs-stop").forEach(yt=>yt.classList.toggle("active",+yt.dataset.i===it)),we()}let X=Wg(i.scene??e.parent??e),se={walk:"\u6B65\u884C",bus:"\u4E58\u666F\u4EA4\u8F66",funicular:"\u4E58\u7F06\u8F66",cable:"\u4E58\u7D22\u9053"},kt={bus:"\u666F\u4EA4\u8F66",funicular:"\u7F06\u8F66",cable:"\u7D22\u9053"},Mt=(it,yt)=>yt==="walk"?`\u4E0B${it==="bus"?"\u8F66":kt[it]}\u6B65\u884C`:it==="walk"?`\u4E58${kt[yt]}`:`\u6362\u4E58${kt[yt]}`;function Kt(){if(!T||!P)return;Ut(),u(),d(),s.stopMotion?.();let it=Math.min(50,Math.max(22,P.total/90)),yt=T.id==="tiantai-classic"?430:250;w??={s:0,speed:P.total/it,pause:1.2,stop:0,heading:null,dist:yt,camDist:yt},w.paused=!1,ce(w.stop),we()}function Se(){Ut(),!(!w||w.paused)&&(w.paused=!0,we())}function Ae(it){if(w.pause>0)w.pause-=it,w.pause<=0&&(w.switching=!1);else{let ze=w.s,sn=w.stop+1,mn=sn<P.stopAt.length?P.stopAt[sn]:1/0,dn=Math.min(P.total,ze+w.speed*it),Cn=P.switches.find(An=>An>ze&&An<=dn&&An<mn);Cn!==void 0?(dn=Cn,w.pause=.8,w.switching=!0):dn>=mn&&(dn=mn,w.stop=sn,w.pause=1.1),w.s=dn,w.stop===sn&&ce(sn)}let yt=Te(P,w.s),te=Bd[yt];w.camDist+=(w.dist*DS[O()]-w.camDist)*Math.min(1,it*.7);let ye=w.camDist/w.dist,Qt=Me(P,w.s),ht=Me(P,w.s+Math.min(160*(w.speed/90),400*ye/te)),G=Math.atan2(ht.x-Qt.x,-(ht.z-Qt.z));w.heading===null&&(w.heading=G);let Pt=G-w.heading;Pt=Math.atan2(Math.sin(Pt),Math.cos(Pt)),w.heading+=Pt*Math.min(1,it*1.6/ye);let jt=Qt.y*e.scale.y,re=57*Math.PI/180,fe=w.camDist,Ne=new V(Qt.x,jt,Qt.z),ne=Ne.clone().add(new V(-Math.sin(w.heading)*fe*Math.sin(re),fe*Math.cos(re),Math.cos(w.heading)*fe*Math.sin(re))),Ue=Math.min(1,it*3.2*te/ye);s.target.lerp(Ne,Ue),n.position.lerp(ne,Ue);let Ge=w.pause<=0&&w.stop+1<P.stopAt.length;Ge!==w.moving&&(w.moving=Ge,Ge&&(w.swapped=!1),we()),Ht(w.s/P.total),w.s>=P.total&&w.pause<=0&&(w=null,ce(-1),we(!0),pt=setTimeout(()=>{pt=null,h("routes"),f.scrollTop=0,Ze()},400))}function O(){let it=w.stop,yt=T.legs[it];return yt&&it>0&&w.s<=P.legEnd[it-1]?yt.parts[0].mode:Te(P,w.s)}let D=new V;function dt(it,yt){let te=O();te!==w.mode&&(w.fromMode=w.mode,w.mode=te,w.swapped=!!w.fromMode,X.show(te,it),we());let ye=Me(P,w.s),Qt=r(ye.x,ye.z);D.set(ye.x,(te==="cable"?Math.max(ye.y,Qt+20):Qt+2.6)*e.scale.y,ye.z);let ht=10/Bd[te],G=Me(P,Math.max(0,w.s-ht)),Pt=Me(P,Math.min(P.total,w.s+ht)),jt=Math.hypot(Pt.x-G.x,Pt.z-G.z),re=jt>1?Math.atan2(Pt.x-G.x,-(Pt.z-G.z)):null,fe=jt>1?Math.atan2((Pt.y-G.y)*e.scale.y,jt):0,Ne=innerHeight/(2*Math.max(1,n.position.distanceTo(D))*Math.tan(43*Math.PI/360));X.update(D,re,fe,!w.paused&&w.pause<=0,it,yt,Ne)}p((it,yt)=>{if(!w||!P){X.visible&&X.hide();return}let te=Math.min(yt,64)/1e3;w.paused||Ae(te),w&&dt(it,te)}),s.addEventListener("gesturestart",Se);function ue(it){let yt=tn("button","route-card"+(it.featured?" featured":""));return yt.type="button",yt.append(tn("span","rc-by",it.by),tn("strong","",it.name),tn("span","rc-meta",`${it.duration} \xB7 \u6B65\u884C ${Ga(it.walkM)} \xB7 \u722C\u5347 ${it.climb} \u7C73`)),it.fit&&yt.append(tn("span","rc-fit","\u9002\u5408\uFF1A"+it.fit)),yt.append(tn("span","rc-path",it.stops.map(te=>te.n).filter((te,ye,Qt)=>Qt.indexOf(te)===ye).join(" \u2192 "))),yt.onclick=()=>Ve(it.id),yt}function _e(){_.replaceChildren(...t.map(ue))}function xe(it){let yt=[],te=[],ye=[],Qt=0;it.legs.forEach((ze,sn)=>{ye.push({s:Qt,i:sn}),ze.parts.forEach(mn=>{if(mn.mode==="bus")return;let dn=$(mn);dn.forEach((Cn,An)=>{(An||!yt.length)&&(yt.length&&(Qt+=Math.hypot(Cn.x-dn[Math.max(0,An-1)].x,Cn.z-dn[Math.max(0,An-1)].z)),yt.push(Qt),te.push(a(Cn.y-2.6)))})})}),ye.push({s:Qt,i:it.stops.length-1});let ht=300,G=64,Pt=Math.min(...te),jt=Math.max(...te),re=Math.max(40,jt-Pt),fe=ze=>ze/Math.max(1,Qt)*ht,Ne=ze=>G-6-(ze-Pt)/re*(G-16),ne=yt.map((ze,sn)=>`${sn?"L":"M"}${fe(ze).toFixed(1)} ${Ne(te[sn]).toFixed(1)}`).join(""),Ue=`<svg viewBox="0 0 ${ht} ${G}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-area" d="${ne}L${ht} ${G}L0 ${G}Z"/><path class="pf-line" d="${ne}"/>${ye.map(ze=>{let sn=yt.findIndex(dn=>dn>=ze.s),mn=Ne(te[Math.max(0,sn===-1?te.length-1:sn)]);return`<circle cx="${fe(ze.s).toFixed(1)}" cy="${mn.toFixed(1)}" r="3"/>`}).join("")}</svg>`,Ge=tn("div","route-profile");return Ge.innerHTML=Ue,Ge.append(tn("span","pf-hi",`${Math.round(jt)} \u7C73`),tn("span","pf-lo",`${Math.round(Pt)} \u7C73`),tn("span","pf-cap","\u6CBF\u9014\u6D77\u62D4")),Ge}function Ye(it){let yt=it.parts.map(ht=>ht.mode==="walk"?`\u6B65\u884C${it.minutesBy!=="\u4F30\u7B97"&&it.parts.length===1?"\u7EA6 "+it.minutes:"\u7EA6 "+ht.minutes} \u5206\u949F \xB7 ${Ga(ht.m)}${ht.up>=15?` \xB7 \u4E0A\u5761 ${ht.up} \u7C73`:ht.down>=15?` \xB7 \u4E0B\u5761 ${ht.down} \u7C73`:""}`:ht.mode==="bus"?`\u5750${ht.line}\u7EA6 ${ht.minutes} \u5206\u949F \xB7 ${Ga(ht.m)}`:`\u5750${ht.line}\u7EA6 ${ht.minutes} \u5206\u949F`),te=it.parts.flatMap(ht=>ht.segments||[]).filter(ht=>ht.estimated).reduce((ht,G)=>ht+G.m,0),ye=it.parts.at(-1)?.segments?.at(-1),Qt=ye?.estimated?ye.m:0;return yt.join("\uFF0C\u518D")+(te>=1?` \xB7 \u542B\u7EA6 ${Ga(te)}\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF08\u672A\u6838\u5B9E\u901A\u884C${Qt>=10?`\uFF0C\u672B\u6BB5\u7EA6 ${Ga(Qt)}`:""}\uFF09`:"")}function Le(it){let yt=it.parts.find(te=>te.mode!=="walk")?.mode;return yt==="bus"?OS:yt?NS:US}function ae(it){f.replaceChildren();let yt=tn("div","route-top"),te=tn("button","route-back","\u5168\u90E8\u8DEF\u7EBF");te.type="button",te.onclick=cn,yt.append(te,tn("span","rc-by",it.by));let ye=tn("div","route-stats"),Qt=it.walkMinutes>=60?`\u7EA6 ${(it.walkMinutes/60).toFixed(1)} \u5C0F\u65F6`:`\u7EA6 ${it.walkMinutes} \u5206\u949F`;for(let[Ue,Ge]of[[it.duration,"\u5168\u7A0B"],[Ga(it.walkM),"\u6B65\u884C"],[Qt,"\u6B65\u884C\u7528\u65F6"],[`${it.climb} \u7C73`,"\u7D2F\u8BA1\u722C\u5347"]]){let ze=tn("span");ze.append(tn("b","",Ue),tn("small","",Ge)),ye.append(ze)}let ht=tn("div","route-actions"),G=tn("button","btn primary route-play");G.type="button",G.innerHTML=zd,G.append("\u8DEF\u7EBF\u9884\u6F14"),G.onclick=()=>w&&!w.paused?Se():Kt();let Pt=tn("button","btn ghost");Pt.type="button",Pt.innerHTML=FS,Pt.append("\u770B\u5168\u7A0B"),Pt.onclick=Ze,ht.append(G,Pt);let jt=tn("ol","route-steps");it.stops.forEach((Ue,Ge)=>{let ze=tn("li","rs-stop");ze.dataset.i=Ge;let sn=tn("button");sn.type="button",sn.onclick=()=>Ie(Ge),sn.append(tn("span","rs-num",String(Ge+1)),tn("strong","",Ue.n)),Ue.note&&sn.append(tn("small","",Ue.note)),ze.append(sn),jt.append(ze);let mn=it.legs[Ge];if(mn){let dn=tn("li","rs-leg"),Cn=tn("span","rs-icon");Cn.innerHTML=Le(mn);let An=tn("span","rs-leg-text",Ye(mn));mn.note&&An.append(tn("em","",mn.note)),dn.append(Cn,An),jt.append(dn)}});let re=tn("ul","route-tips");for(let Ue of it.tips)re.append(tn("li","",Ue));let fe=tn("details","more");fe.append(tn("summary","","\u8D44\u6599\u4E0E\u4F9D\u636E")),fe.append(tn("p","","\u7EBF\u8DEF\u6CBF\u5730\u56FE\u4E0A\u7684\u6B65\u9053\u3001\u53F0\u9636\u548C\u8857\u9053\u7ED8\u5236\uFF1B\u5730\u56FE\u7F3A\u5931\u5904\u3001\u70B9\u4F4D\u5230\u8DEF\u7F51\u3001\u7A7F\u8FC7\u5E7F\u573A\u548C\u5317\u95E8\u95E8\u697C\u7B49\u5F3A\u5236\u8FDE\u63A5\u6BB5\u6309\u76F4\u7EBF\u793A\u610F\uFF08\u865A\u7EBF\uFF09\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6216\u5DF2\u6838\u5B9E\u53EF\u901A\u884C\u9053\u8DEF\uFF0C\u8BF7\u4EE5\u73B0\u573A\u9053\u8DEF\u4E3A\u51C6\u3002\u6B65\u884C\u65F6\u95F4\u6309\u8DDD\u79BB\u548C\u5761\u5EA6\u4F30\u7B97\uFF08\u53F0\u9636\u7528\u65F6\u589E\u52A0\u4E09\u6210\uFF09\uFF0C\u6BCF\u4E2A\u4EBA\u5FEB\u6162\u4E0D\u540C\uFF1B\u6807\u201C\u4E1A\u4E3B\u63D0\u4F9B\u201D\u7684\u4E3A\u5C45\u4E4B\u6797\u4E1A\u4E3B\u7ED9\u51FA\u7684\u65F6\u95F4\u3002\u7F06\u8F66\u3001\u7D22\u9053\u548C\u666F\u4EA4\u8F66\u7684\u4E58\u5750\u65F6\u95F4\u6309\u7EBF\u8DEF\u957F\u5EA6\u4F30\u7B97\uFF0C\u4E0D\u542B\u6392\u961F\u3002\u5F00\u653E\u548C\u8FD0\u884C\u65F6\u95F4\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6\u3002"));let Ne=tn("div","links");for(let Ue of it.sources)if(Ue.url){let Ge=tn("a","",Ue.name);Ge.href=Ue.url,Ge.target="_blank",Ge.rel="noopener",Ne.append(Ge)}else Ne.append(tn("span","",Ue.name));fe.append(Ne);let ne=tn("p","route-summary route-legend","\u6A59\u8272\u5B9E\u7EBF\uFF1A\u5730\u56FE\u6B65\u9053\uFF1B\u6A59\u8272\u865A\u7EBF\uFF1A\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF0C\u672A\u6838\u5B9E\u53EF\u901A\u884C\uFF1B\u84DD\uFF0F\u7D2B\u865A\u7EBF\uFF1A\u4E58\u8F66\u6BB5\uFF08\u5176\u4E2D\u76F4\u7EBF\u63A5\u9A73\u89C1\u884C\u7A0B\u63D0\u793A\uFF09\u3002");f.append(yt,tn("h3","route-title",it.name),ye,ht,ne,tn("p","route-summary",it.summary),xe(it),jt,tn("h4","","\u51FA\u53D1\u524D\u770B\u770B"),re,fe),f.scrollTop=0}function Ve(it){let yt=t.find(ye=>ye.id===it);if(!yt)return;Se(),w=null,T=yt,ot=-1,h("routes"),_.hidden=!0,f.hidden=!1,ae(yt),Q(yt),gn(yt),et="",we();let te=He(yt);o(te,1600),f.focus?.({preventScroll:!0})}function cn(){let it=T,yt=f.contains(document.activeElement);Se(),u(),w=null,T=null,ut(),C.replaceChildren(),f.hidden=!0,_.hidden=!1,we(),yt&&it&&_.children[t.indexOf(it)]?.focus?.({preventScroll:!0})}function me(it){let yt=it.parts.find(te=>te.mode!=="walk");return`${yt?Xg[yt.mode].name:"\u6B65\u884C"} ${it.minutes} \u5206\u949F`}function gn(it){C.replaceChildren(),it.stops.forEach((yt,te)=>{let ye=tn("li","rh-stop"+(te===0?" start":te===it.stops.length-1?" end":""));ye.dataset.i=te;let Qt=tn("button");Qt.type="button",Qt.onclick=()=>Ie(te),Qt.append(tn("span","rs-num",String(te+1)),tn("span","rh-name",yt.n)),ye.append(Qt),C.append(ye);let ht=it.legs[te];if(ht){let G=tn("li","rh-leg");G.dataset.i=te;let Pt=tn("span","rs-icon");Pt.innerHTML=Le(ht),G.append(Pt,tn("span","",me(ht))),C.append(G)}})}let et="";function Ht(it){M.style.transform=`scaleX(${Math.max(0,Math.min(1,it)).toFixed(4)})`}function we(it){i.onPlaybackChange?.();let yt=!!w&&!w.paused,te=yt?"\u6682\u505C\u9884\u6F14":w?"\u7EE7\u7EED\u9884\u6F14":"\u8DEF\u7EBF\u9884\u6F14",ye=f.querySelector(".route-play");if(ye&&(ye.innerHTML=yt?qg:zd,ye.append(te)),!T){x.hidden=!0;return}let Qt=T.stops.length,ht=w?w.stop:ot,G=!!w?.moving,Pt=T.stops[Math.max(0,ht)],jt=T.stops[ht+1];x.querySelector("b").textContent=T.short;let re=(ne,Ue,Ge)=>{let ze=tn("span","rh-where",ne),sn=Ue?Ge?[tn("span","rh-note",Ue),ze]:[ze,tn("span","rh-note",Ue)]:[ze];w?.paused&&sn.unshift(tn("span","rh-note","\u5DF2\u6682\u505C \xB7\xA0")),x.querySelector("small").replaceChildren(...sn)};w?G&&jt?re(`${se[w.mode]??"\u6B63\u5728"}\u524D\u5F80 ${jt.n}`):w.switching&&jt?re(`\xA0\xB7 \u524D\u5F80 ${jt.n}`,Mt(w.fromMode,w.mode),!0):re(ht===0?`\u4ECE ${Pt.n} \u51FA\u53D1`:`${ht+1}/${Qt} \u5230\u8FBE ${Pt.n}`,w.swapped?`\xA0\xB7 ${Mt(w.fromMode,w.mode)}`:""):re(ht>=0?`${ht+1}/${Qt} \xB7 ${Pt.n}`:it?"\u9884\u6F14\u5B8C\u6BD5 \xB7 \u53EF\u518D\u770B\u4E00\u6B21":`${Qt} \u7AD9 \xB7 ${T.duration} \xB7 \u70B9 \u25B6 \u5F00\u59CB\u9884\u6F14`);let fe=x.querySelector(".rh-play");fe.innerHTML=yt?qg:zd,fe.setAttribute("aria-label",te),x.hidden=!1,x.classList.toggle("playing",yt),x.classList.toggle("live",!!w);for(let ne of C.children){let Ue=+ne.dataset.i,Ge=ne.classList.contains("rh-stop");ne.classList.toggle("done",!!it||Ue<ht),Ge?(ne.classList.toggle("current",Ue===ht),ne.classList.toggle("next",!!w&&Ue===ht+1)):ne.classList.toggle("moving",G&&Ue===ht)}Ht(w?w.s/P.total:it?1:ht>=0&&P?P.stopAt[ht]/P.total:0);let Ne=`${T.id}:${ht}:${!!w}`;if(Ne!==et&&x.offsetParent){et=Ne;let ne=C.querySelector(`.rh-stop[data-i="${Math.max(0,ht)}"]`);if(ne){let Ue=parseFloat(globalThis.getComputedStyle?.(C).paddingLeft??12);C.scrollTo?.({left:Math.max(0,ne.offsetLeft-Ue),behavior:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}}return x.querySelector(".rh-play").onclick=()=>w&&!w.paused?Se():Kt(),x.querySelector(".rh-list").onclick=()=>{Se(),h("routes")},x.querySelector(".rh-close").onclick=cn,addEventListener("keydown",it=>{it.key==="Escape"&&w&&Se()}),_e(),{open:Ve,close:cn,stopPreview:Se,startPreview:Kt,updateLabels:ie,get labelObjects(){return Y.map(it=>it.label)},get active(){return T},get previewing(){return!!w&&!w.paused},get canResume(){return!!w?.paused}}}var BS={\u53F2\u6599:"history",\u4FE1\u4EF0:"belief",\u4F20\u8BF4:"legend",\u5EFA\u7B51:"building",\u5730\u8C8C:"building",\u63D0\u793A:"tip"};function $n(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function kd(i){return $n("span","kind k-"+(BS[i]||"tip"),i)}var zS=i=>/^1\d{10}$/.test(i)?`${i.slice(0,3)} ${i.slice(3,7)} ${i.slice(7)}`:i;function $g(i){let t=$n("p","guide-src");return t.append($n("span","","\u6765\u6E90\uFF1A")),i.forEach((e,n)=>{let s=$n("a","",e.name);s.href=e.url,s.target="_blank",s.rel="noopener",t.append(s),n<i.length-1&&t.append("\uFF1B")}),t}function Zg(i){let t=$n("dl","guide-rows");for(let[e,n]of i)t.append($n("dt","",e),$n("dd","",n));return t}function Jg(i,t){let e=i.guide;if(!e){t.replaceChildren($n("p","empty","\u6E38\u89C8\u987B\u77E5\u6682\u65F6\u6CA1\u6709\u52A0\u8F7D\uFF0C\u5237\u65B0\u9875\u9762\u518D\u8BD5\u3002"));return}t.replaceChildren($n("p","guide-intro",`\u51FA\u53D1\u524D\u770B\u770B \xB7 \u5B98\u65B9\u8D44\u6599 ${e.verified} \u6838\u9A8C`));for(let r of e.sections){let a=$n("details","guide-sec"),o=$n("summary"),c=$n("div","guide-body");a.dataset.id=r.id,o.append($n("b","",r.title),$n("small","",r.teaser)),a.append(o,c);for(let[u,h]of r.paras||[]){let d=$n("p","story");d.append(kd(u),h),c.append(d)}if(r.rows?.length&&c.append(Zg(r.rows)),r.transitHours&&i.transit&&c.append($n("h4","","\u8FD0\u8425\u65F6\u95F4"),Zg([...i.transit.routes.map(u=>[u.name,u.hours]),...i.transit.cableways.map(u=>[u.name,u.hours+(u.phone?` \xB7 \u54A8\u8BE2 ${u.phone}`:"")])])),r.items?.length){let u=$n("ul","guide-list");for(let h of r.items)u.append($n("li","",h));c.append(u)}if(r.phones?.length){let u=$n("ul","guide-phones");for(let[h,d,p]of r.phones){let m=$n("li"),y=$n("span","nums");for(let _ of d){let f=$n("a","",zS(_));f.href="tel:"+_.replace(/\D/g,""),y.append(f)}m.append($n("span","who",h),y),p&&m.append($n("small","",p)),u.append(m)}c.append(u)}r.note&&c.append($n("p","guide-note",r.note)),r.sources?.length&&c.append($g(r.sources)),t.append(a)}let n=$n("div","guide-data");n.append($g([{name:"\xA9 OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},{name:"Overture Maps Foundation",url:"https://docs.overturemaps.org/attribution/"}]));let s=$n("button","","\u5730\u56FE\u6570\u636E\u6765\u6E90\u4E0E\u7CBE\u5EA6\u8BF4\u660E");s.id="guide-data",s.type="button",n.append(s),t.append(n)}function jg(i,t){if(i?.model?.kind!=="entrance-checkpoint")return null;let[e,n]=i.model.front,s=Math.hypot(e,n),r=e/s,a=n/s,o=[i.x,i.z],c=t(...o)+.55,u=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),h=(y,_)=>{let f=y-o[0],x=_-o[1];return[f*a-x*r,f*r+x*a]};return{origin:o,floor:c,fx:r,fz:a,local:h,world:(y,_)=>[o[0]+y*a+_*r,o[1]-y*r+_*a],outer:{x:18,z:14},height:(y,_,f)=>{if(Math.abs(y-o[0])>32||Math.abs(_-o[1])>32)return f;let[x,C]=h(y,_),M=(1-u((Math.abs(x)-10.3)/7.7))*(1-u((Math.abs(C)-6.2)/7.8));if(!M)return f;let b=c-.14-Math.min(.9,Math.max(0,C-2.7)*.45);return f+(b-f)*M},rotation:Math.atan2(r,a),viewAzimuth:Math.atan2(-r,a)*180/Math.PI}}function Kg(i,t,e,n,s){let r=[],a=[],o=[],c=i.outer.x*2,u=i.outer.z*2;for(let p=0;p<=u;p++)for(let m=0;m<=c;m++){let[y,_]=i.world(m-i.outer.x,p-i.outer.z);r.push(y,i.height(y,_,t(y,_)),_),a.push((y+e/2)/e,1-(_+n/2)/n)}for(let p=0;p<u;p++)for(let m=0;m<c;m++){let y=p*(c+1)+m,_=y+1,f=y+c+1,x=f+1;o.push(y,f,_,_,f,x)}let h=new wn;h.setAttribute("position",new Ke(r,3)),h.setAttribute("uv",new Ke(a,2)),h.setIndex(o),h.computeVertexNormals();let d=new $e(h,s);return d.receiveShadow=!0,d}function kS(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff322b",t.font='700 76px "PingFang SC",sans-serif',t.shadowColor="#ef1d16",t.shadowBlur=3,t.fillText("\u4E5D\u534E\u5C71\u98CE\u666F\u533A\u6B22\u8FCE\u60A8",512,48),t.shadowBlur=0,t.fillStyle="#d9cd8f",t.font='700 174px "Kaiti SC","STKaiti","Songti SC",serif',["\u4E5D","\u83EF","\u5C71"].forEach((n,s)=>t.fillText(n,s*224+112,208));let e=new is(i);return e.colorSpace=On,e.anisotropy=4,new fs({map:e,transparent:!0,alphaTest:.16,side:pn,toneMapped:!1})}function Qg(i,t,{signs:e=!0}={}){let n=new Rn;n.position.set(i.origin[0],i.floor,i.origin[1]),n.rotation.y=i.rotation,n.userData.landmark="\u666F\u533A\u68C0\u7968\u53E3";let s=new bi(1,1,1),r=t("#40332d"),a=t("#373c3a"),o=t("#b9b2a4"),c=t("#9caeae"),u=t("#192626"),h=t("#e5dfcb"),d=t("#658b90"),p=t("#205b9c"),m=(y,_,f,x,C,M,b)=>{let R=new $e(s,b);return R.position.set(y,_+C/2,f),R.scale.set(x,C,M),R.castShadow=R.receiveShadow=!0,n.add(R),R};m(0,-.3,-.65,19.2,.3,7.5,o);for(let y=0;y<5;y++)m(0,-1.3,3.3+y*.4,19.2,1.3-(y+1)*.18,.4,o);m(0,-1.16,5.65,19.2,.15,1.1,o);for(let y of[-9.1,-4.2,4.2,9.1]){let _=Math.abs(y)<5?5.4:4.65;m(y,0,2.7,.7,.8,.7,o),m(y,.8,2.7,.46,_-.8,.46,r),m(y,0,-3.7,.38,3.9,.38,r)}m(0,3.85,-.5,18.8,.2,6.6,a);for(let[y,_,f]of[[0,9.6,5.4],[-6.9,5.7,4.65],[6.9,5.7,4.65]])m(y,f-.35,2.7,_-.6,.35,.5,r),m(y,f,2.8,_,.28,1.65,a);m(0,3.65,2.7,18.4,.23,.32,r),m(0,4.32,3.025,7.95,.93,.18,r),m(0,4.39,3.125,7.72,.78,.035,u);for(let y of[-2.85,0,2.85])m(y,5.68,2.7,.065,1.08,.065,u);for(let y of[-3.1,-1.1,.9,2.9])m(y,0,.35,.38,.98,1.55,c),m(y,.98,.35,.4,.1,1.6,u);for(let y of[-8.5,-5.6]){for(let _ of[-3.1,-.6,1.9])m(y,0,_,.065,1.05,.065,u);m(y,1,-.6,.07,.085,5.2,u)}if(m(6.6,0,-.5,3.7,2.65,4.7,h),m(6.6,1.02,1.867,3.38,1.34,.04,d),m(4.73,1.02,-.5,.04,1.34,4.34,d),m(6.6,1,1.904,.09,1.4,.07,r),m(6.6,2.65,-.5,4,.19,4.95,a),m(5.55,0,2.35,.82,1.68,.6,p),m(5.55,1,2.66,.65,.48,.035,h),m(5.55,1.08,2.688,.44,.27,.018,u),e){let y=kS(),_=(f,x,C,M,b,R,T,L,Y)=>{let P=new ns(M,b),w=P.attributes.uv;for(let pt=0;pt<w.count;pt++)w.setXY(pt,(R+w.getX(pt)*L)/1024,1-(T+(1-w.getY(pt))*Y)/512);let ot=new $e(P,y);ot.position.set(f,x,C),n.add(ot)};_(0,4.8,3.152,7.35,.69,0,0,1024,96),[-2.85,0,2.85].forEach((f,x)=>_(f,6.55,2.74,1.85,1.85,x*224,112,224,208))}return n.userData.checkpoint={width:19.2,depth:10.65,height:7.5,steps:5,validators:4,approximateDimensions:!0},n}function t1(i,t,e){let{width:n,depth:s,front:r}=i,[a,o]=r,c=(Ut,$)=>[i.x+o*Ut+a*$,i.z-a*Ut+o*$],u=-1/0;for(let Ut=-n/2;Ut<=n/2;Ut+=.5)for(let $=-s/2;$<=s/2;$+=.5)u=Math.max(u,t(...c(Ut,$)));u+=.12;let h=new Rn;h.position.set(i.x,u,i.z),h.rotation.y=Math.atan2(a,o),h.userData.modelId=i.id,h.userData.halfCourt={width:n,depth:s,baskets:1,approximateDimensions:!0};let d=[[-n/2,-s/2],[n/2,-s/2],[n/2,s/2],[-n/2,s/2]],p=[];for(let Ut=0;Ut<4;Ut++){let $=d[Ut],ct=d[(Ut+1)%4],Q=Math.ceil(Math.hypot(ct[0]-$[0],ct[1]-$[1]));for(let ut=0;ut<Q;ut++){let xt=$.map((pe,At)=>pe+(ct[At]-pe)*ut/Q),It=$.map((pe,At)=>pe+(ct[At]-pe)*(ut+1)/Q),Tt=t(...c(...xt))-u-.08,Jt=t(...c(...It))-u-.08;p.push(xt[0],0,xt[1],It[0],0,It[1],xt[0],Tt,xt[1],It[0],0,It[1],It[0],Jt,It[1],xt[0],Tt,xt[1])}}let m=new wn;m.setAttribute("position",new Ke(p,3)),m.computeVertexNormals();let y=new $e(m,e("#96968a",{side:pn}));y.castShadow=y.receiveShadow=!0,h.add(y);let _=document.createElement("canvas");_.width=_.height=512;let f=_.getContext("2d"),x=512/n;f.scale(x,512/s),f.translate(n/2,s/2),f.fillStyle="#78947a",f.fillRect(-n/2,-s/2,n,s),f.fillStyle="#537f91",f.fillRect(-5.75,-5,11.5,10),f.fillStyle="#b8785d",f.fillRect(-1.8,-5,3.6,4),f.strokeStyle="#f5f0df",f.lineWidth=.075,f.strokeRect(-5.75,-5,11.5,10),f.strokeRect(-1.8,-5,3.6,4),f.beginPath(),f.arc(0,-1,1.5,0,Math.PI),f.stroke(),f.save(),f.setLineDash([.2,.2]),f.beginPath(),f.arc(0,-1,1.5,Math.PI,2*Math.PI),f.stroke(),f.restore(),f.beginPath(),f.moveTo(-4.5,-5),f.lineTo(-4.5,-3.95),f.arc(0,-3.95,4.5,Math.PI,0,!0),f.lineTo(4.5,-5),f.stroke(),f.beginPath(),f.arc(0,5,1.2,Math.PI,2*Math.PI),f.stroke();let C=new is(_);C.colorSpace=On,C.anisotropy=4;let M=new $e(new ns(n,s).rotateX(-Math.PI/2),e("#ffffff",{map:C}));M.position.y=.01,M.receiveShadow=!0,h.add(M);let b=new Rn;b.name="single-basket",h.add(b);let R=new bi(1,1,1),T=e("#42695c"),L=e("#e5e5db"),Y=e("#58605a"),P=(Ut,$,ct,Q,ut,xt,It)=>{let Tt=new $e(R,It);return Tt.position.set(Ut,$+ut/2,ct),Tt.scale.set(Q,ut,xt),Tt.castShadow=Tt.receiveShadow=!0,b.add(Tt),Tt};P(0,0,-5.2,.65,.15,.55,Y),P(0,.15,-5.2,.2,3.45,.2,T),P(0,3.42,-4.75,.16,.16,1.05,T),P(0,2.82,-4.3,1.84,1.09,.1,Y),P(0,2.86,-4.24,1.76,1.01,.025,L);for(let Ut of[-.3,.3])P(Ut,3.05,-4.22,.035,.45,.015,Y);for(let Ut of[3.05,3.465])P(0,Ut,-4.22,.635,.035,.015,Y);let w=new $e(new Oa(.225,.035,6,20),e("#ce603b"));w.rotation.x=Math.PI/2,w.position.set(0,3.05,-3.98),w.castShadow=!0,b.add(w);let ot=[];for(let Ut=0;Ut<10;Ut++){let $=Ut*Math.PI/5,ct=(Ut+1)*Math.PI/5;ot.push(.225*Math.cos($),3.04,-3.98+.225*Math.sin($),.14*Math.cos(ct),2.63,-3.98+.14*Math.sin(ct)),ot.push(.14*Math.cos($),2.63,-3.98+.14*Math.sin($),.14*Math.cos(ct),2.63,-3.98+.14*Math.sin(ct))}let pt=new wn;return pt.setAttribute("position",new Ke(ot,3)),b.add(new Do(pt,new lo({color:"#e8e1cb"}))),h}function e1(i,{cellSize:t=400,enterDistance:e=2100,exitDistance:n=2500}={}){let s=i.geometry,r=s.attributes.position,a=s.index;if(Array.isArray(i.material)||s.groups.length||!r)return null;let o=a?a.count:r.count,c=new Map,u=new V;for(let y=0;y<o;y+=3){let _=a?a.getX(y):y,f=a?a.getX(y+1):y+1,x=a?a.getX(y+2):y+2,C=(r.getX(_)+r.getX(f)+r.getX(x))/3,M=(r.getZ(_)+r.getZ(f)+r.getZ(x))/3,b=Math.floor(C/t)+","+Math.floor(M/t),R=c.get(b);R||(R={indices:[],box:new es},c.set(b,R)),R.indices.push(_,f,x);for(let T of[_,f,x])R.box.expandByPoint(u.fromBufferAttribute(r,T))}let h=[];for(let{indices:y,box:_}of c.values()){let f=new wn;for(let[b,R]of Object.entries(s.attributes))f.setAttribute(b,R);f.setIndex(y);let x=_.getCenter(new V),C=0;for(let b of y)C=Math.max(C,u.fromBufferAttribute(r,b).distanceToSquared(x));f.boundingBox=_,f.boundingSphere=new _s(x,Math.sqrt(C));let M=new $e(f,i.material);M.castShadow=i.castShadow,M.receiveShadow=i.receiveShadow,M.renderOrder=i.renderOrder,M.layers.mask=i.layers.mask,M.matrixAutoUpdate=!1,M.visible=!1,M.raycast=()=>{},i.add(M),h.push(M)}let d={...s.drawRange},p=i.raycast;i.raycast=function(y,_){if(!this.visible)return;let{start:f,count:x}=s.drawRange;s.setDrawRange(d.start,d.count);try{p.call(this,y,_)}finally{s.setDrawRange(f,x)}};let m=!1;return{mesh:i,chunks:h,get near(){return m},update(y){let _=m?y<n:y<e;if(_===m)return!1;m=_,s.setDrawRange(d.start,m?0:d.count);for(let f of h)f.visible=m;return!0}}}function HS(i){let t=i.filter(s=>Number.isFinite(s)&&s>0).sort((s,r)=>s-r);if(!t.length)return{mean:0,p90:0,slow:!1,fast:!1};let e=t.reduce((s,r)=>s+r,0)/t.length,n=t[Math.min(t.length-1,Math.floor(t.length*.9))];return{mean:e,p90:n,slow:e>34||n>50,fast:e<19.5&&n<24}}var oh=class{constructor(t){this.setCeiling(t,!0)}setCeiling(t,e=!1){this.ceiling=t,this.floor=Math.min(1,t),this.limit=e?t:Math.max(this.floor,Math.min(this.limit,t)),e&&(this.holdUntil=0,this.recoverAfter=0)}pixelRatio(t=!1){return t?this.ceiling:this.limit}observe(t,e){let n=HS(t);if(!n.mean||e<this.holdUntil)return{...n,action:"hold"};let s="hold";return n.slow?(this.recoverAfter=e+15e3,this.limit>this.floor+.01?(this.limit=Math.max(this.floor,Math.round((this.limit-.25)*100)/100),this.holdUntil=e+2500,s="resolution-down"):s="tier-down"):n.fast&&e>=this.recoverAfter&&this.limit<this.ceiling-.01&&(this.limit=Math.min(this.ceiling,Math.round((this.limit+.25)*100)/100),this.holdUntil=e+4e3,this.recoverAfter=e+15e3,s="resolution-up"),{...n,action:s}}};var n1="button,a,input,select,textarea,label,summary";function i1({compact:i,closePanel:t=null}){let e=R=>document.querySelector(R),n=e("#panel"),s=e("#card"),r=e("#settings"),a=r?.querySelector(".settings-wrap"),o=0,c=()=>{dispatchEvent(new Event("sheetchange")),clearTimeout(o),o=setTimeout(()=>dispatchEvent(new Event("sheetchange")),500)},u=[{el:n,watch:n,grow:!0,open:()=>!n.classList.contains("closed"),close:()=>t?t():e("#panel-close")?.click(),grab:(R,T)=>R.closest(".sheet-grip")?"grip":R.closest(n1)?null:T<24?"grip":R.closest(".panel-head")?"head":null},{el:s,watch:s,grow:!0,open:()=>s.classList.contains("show"),close:()=>s.querySelector(":scope > .close")?.click(),grab:(R,T)=>R.closest("button,input,select,textarea,label,summary")?null:T<24?"grip":R.closest(".card-head")?R.closest("a")?null:"head":R.closest(".card-hero")?"hero":null},{el:a,watch:r,grow:!1,open:()=>!r.classList.contains("collapsed"),close:()=>e("#settings-toggle")?.click(),grab:(R,T)=>R.closest(n1)?null:T<24||R.closest(".settings-head")?"head":null}].filter(R=>R.el&&R.watch),h=R=>R.open()&&i()&&R.el.offsetWidth>innerWidth*.6,d=null,p=0,m=R=>{R.style.transition="",R.style.transform=""},y=R=>{try{d.s.el.setPointerCapture(R.pointerId)}catch{}},_=()=>{let R=d.trail[0],T=d.trail[d.trail.length-1];return T[0]>R[0]?(T[1]-R[1])/(T[0]-R[0]):0},f=R=>{let T=R.timeStamp;for(d.trail.push([T,R.clientY]);d.trail.length>2&&T-d.trail[0][0]>100;)d.trail.shift()};function x(R,T){if(T.isPrimary&&T.button===0&&(p=0),d||!T.isPrimary||T.button!==0||!(T.target instanceof Element)||!h(R))return;let L=R.grab(T.target,T.clientY-R.el.getBoundingClientRect().top);L&&(d={s:R,kind:L,id:T.pointerId,x0:T.clientX,y0:T.clientY,drag:!1,trail:[[T.timeStamp,T.clientY]],expanded:R.el.classList.contains("expanded")},L!=="hero"&&y(T))}function C(R){if(!d||R.pointerId!==d.id)return;let T=R.clientX-d.x0,L=R.clientY-d.y0;if(!d.drag){if(Math.hypot(T,L)<8)return;if(d.kind==="hero"&&Math.abs(L)<=Math.abs(T)){d=null;return}d.drag=!0,y(R),d.s.el.style.transition="none"}f(R);let Y=d.s.grow&&!d.expanded,P=L>=0?L:Y?L>-40?L:Math.max(-64,-40+(L+40)*.2):Math.max(-40,L*.35);d.s.el.style.transform=`translateY(${P}px)`}function M(R){if(!d||R.pointerId!==d.id)return;let{s:T,kind:L,drag:Y,expanded:P}=d;if(!Y){d=null,L==="grip"&&T.grow&&(p=performance.now()+350,T.el.classList.toggle("expanded"),c());return}f(R);let w=R.clientY-d.y0,ot=_(),pt=T.el.offsetHeight;d=null,m(T.el),w>0&&(w>90||ot>.6)?P&&T.grow&&w<=pt*.45?(T.el.classList.remove("expanded"),c()):T.close():w<0&&T.grow&&!P&&(w<-50||ot<-.5)&&(T.el.classList.add("expanded"),c()),p=performance.now()+350}function b(R){!d||R.pointerId!==d.id||(d.drag&&m(d.s.el),d=null)}for(let R of u){R.el.addEventListener("pointerdown",Y=>x(R,Y)),R.el.addEventListener("pointermove",C),R.el.addEventListener("pointerup",M),R.el.addEventListener("pointercancel",b),R.el.addEventListener("click",Y=>{Y.detail===0&&!Y.pointerType||performance.now()<p&&(p=0,Y.preventDefault(),Y.stopPropagation())},!0),R.el.addEventListener("dragstart",Y=>{d?.s===R&&Y.preventDefault()}),R.grow||R.el.addEventListener("touchmove",Y=>{d?.s===R&&d.kind!=="hero"&&Y.preventDefault()},{passive:!1});let T=R.open(),L=0;new MutationObserver(()=>{let Y=R.open();Y!==T&&(T=Y,clearTimeout(L),Y?L&&(L=0,R.el.classList.remove("expanded"),c()):(d?.s===R&&(m(R.el),d=null),R.el.classList.contains("expanded")&&(L=setTimeout(()=>{L=0,R.open()||(R.el.classList.remove("expanded"),c())},480))))}).observe(R.watch,{attributes:!0,attributeFilter:["class"]})}}var qt=i=>document.querySelector(i),Li=i=>[...document.querySelectorAll(i)],Wa={get(i){try{return localStorage.getItem("jiuhua."+i)}catch{return null}},set(i,t){try{localStorage.setItem("jiuhua."+i,t)}catch{}}},oi=(i,t,e)=>Math.min(e,Math.max(t,i)),Ii=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Ce(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Xa(i){clearTimeout(i._t),i.hidden=!1,i.offsetWidth,i.classList.add("show")}function Wo(i,t=440){i.classList.remove("show"),clearTimeout(i._t),i._t=setTimeout(()=>{i.classList.contains("show")||(i.hidden=!0)},t)}function ah(i){let t=qt("#toast");t.textContent=i,Xa(t),clearTimeout(ah.t),ah.t=setTimeout(()=>Wo(t,400),3200)}function Hd(i){let t=Ce("div","photo-credit"),e=[i.author&&`\u6444\u5F71\uFF1A${i.author}`,i.takenAt?`\u62CD\u6444\u4E8E ${i.takenAt}`:i.publishedAt?`\u6765\u6E90\u9875\u9762 ${i.publishedAt} \xB7 \u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E`:i.sourceUrl&&"\u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E"].filter(Boolean).join(" \xB7 ");e&&t.append(Ce("span","",e+" \xB7 "));for(let[n,s]of[[i.sourceName||"\u56FE\u7247\u51FA\u5904",i.sourceUrl],[i.license,i.licenseUrl]]){if(!n||!s)continue;let r=Ce("a","",n);r.href=s,r.target="_blank",r.rel="noopener noreferrer",t.lastChild?.tagName==="A"&&t.append(" \xB7 "),t.append(r)}return t}function s1({reducedMotion:i,onToggle:t,focusLost:e,restoreFocus:n,fallbackFocus:s}){function r(o,c,u="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",h=[],d=document.activeElement){let p=qt("#viewer"),m=p.querySelector(".viewer-strip"),y=p.querySelector(".viewer-count"),_=p.querySelector(".viewer-prev"),f=p.querySelector(".viewer-next");p.classList.contains("show")||(p._opener=d),p.setAttribute("aria-label",u+"\u7167\u7247");let x=p.querySelector(".viewer-caption");x||(x=Ce("div","viewer-caption"),x.onclick=L=>L.stopPropagation(),p.append(x));let C=o.map((L,Y)=>{let P=Ce("img");return P.alt=h[Y]?.alt||u+" \xB7 "+(Y+1),P.decoding="async",P}),M=L=>{let Y=C[L];Y&&!Y.hasAttribute("src")&&(Y.src=o[L])};m.replaceChildren(...C.map(L=>{let Y=Ce("div","slide");return Y.append(L),Y}));let b=()=>oi(Math.round(m.scrollLeft/Math.max(1,m.clientWidth)),0,o.length-1),R=()=>{let L=b();M(L),y.textContent=`${L+1} / ${o.length}`,x.replaceChildren();let Y=h[L];x.hidden=!Y,Y&&(x.append(Ce("span","",Y.alt)),Y.sourceUrl&&x.append(Hd(Y)));let P=document.activeElement;_.hidden=f.hidden=o.length<2,_.disabled=L===0,f.disabled=L===o.length-1,(P===_&&_.disabled||P===f&&f.disabled)&&(f.disabled&&_.disabled?p.querySelector(".viewer-close"):P===_?f:_).focus({preventScroll:!0})};m.onscroll=R;let T=L=>{let Y=oi(b()+L,0,o.length-1);M(Y),m.scrollTo({left:Y*m.clientWidth,behavior:i?"auto":"smooth"})};p._go=T,_.onclick=L=>{L.stopPropagation(),T(-1)},f.onclick=L=>{L.stopPropagation(),T(1)},p.onclick=a,Xa(p),m.scrollLeft=c*m.clientWidth,R(),t(),p.querySelector(".viewer-close").focus({preventScroll:!0})}function a(){let o=qt("#viewer"),c=o._opener,u=o.contains(document.activeElement);o._opener=null,Wo(o,260),t(),(u||e())&&n(c,s())}return{open:r,close:a}}function r1({W:i,D:t,stats:e,transit:n,places:s}){let r=s.filter(o=>o.searchable&&["service","transport"].includes(o.category)).length,a=s.filter(o=>["sight","nature","village"].includes(o.category)).length;return`<p>\u672C\u6B21\u66F4\u65B0\uFF1A2026 \u5E74 9 \u6708 28 \u65E5\u3002\u8986\u76D6\u7EA6 ${(i/1e3).toFixed(2)} \xD7 ${(t/1e3).toFixed(2)} \u516C\u91CC\uFF0C\u91CD\u70B9\u4E3A\u4E5D\u534E\u8857\u3001\u767E\u5C81\u5BAB\u3001\u95F5\u56ED\u3001\u5929\u53F0\u4E0E\u82B1\u53F0\u3002\u5B83\u662F\u4F9D\u636E\u516C\u5F00\u8D44\u6599\u91CD\u5EFA\u7684\u53EF\u4EA4\u4E92\u6A21\u578B\uFF0C\u4E0D\u662F\u503E\u659C\u6444\u5F71\u6216\u5B9E\u6D4B\u6210\u679C\u3002</p>
<table><tr><th>\u5185\u5BB9</th><th>\u4F9D\u636E\u4E0E\u7CBE\u5EA6</th></tr>
<tr><td>\u5C45\u4E4B\u6797\u6C11\u5BBF</td><td>\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u4E0E\u822A\u62CD\u56FE\u624B\u5DE5\u5EFA\u6A21\uFF1B\u73B0\u6709\u536B\u661F\u5F71\u50CF\u65E9\u4E8E\u65B0\u5EFA\uFF0C\u843D\u4F4D\u6309\u95E8\u724C\u987A\u5E8F\u4F30\u8BA1\uFF0C\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002</td></tr>
<tr><td>${e.buildings} \u4E2A\u5EFA\u7B51\u8F6E\u5ED3</td><td>${e.osmBuildings} \u4E2A OpenStreetMap \u8F6E\u5ED3 + ${e.supplementaryBuildings} \u4E2A Overture \u5F71\u50CF\u8BC6\u522B\u8865\u5145\u8F6E\u5ED3\u3002\u697C\u5C42\u3001\u5899\u8272\u3001\u74E6\u8272\u3001\u9A6C\u5934\u5899\u3001\u62AB\u6A90\u3001\u5E97\u9762\u6309\u7247\u533A\u89C4\u5F8B\u5206\u914D\uFF08${e.levelsRankedByGlobfp||0} \u680B\u7684\u697C\u5C42\u9AD8\u4F4E\u987A\u5E8F\u53C2\u8003 3D-GloBFP \u4F30\u7B97\u9AD8\u5EA6\uFF09\uFF0C\u89C4\u5F8B\u6765\u81EA\u89C4\u5212\u6587\u4EF6\u4E0E\u516C\u5F00\u7167\u7247\uFF0C\u9010\u680B\u672A\u5B9E\u6D4B\u3002\u70B9\u5EFA\u7B51\u53EF\u770B\u4F9D\u636E\u3002</td></tr>
<tr><td>\u5730\u70B9\u6807\u6CE8</td><td>\u5BFA\u5E99 ${e.temples} \xB7 \u666F\u70B9\u5C71\u6C34\u4E0E\u6751\u843D ${a} \xB7 \u516C\u5171\u8BBE\u65BD ${r}\uFF08\u8F66\u7AD9\u3001\u7D22\u9053\u3001\u505C\u8F66\u573A\u3001\u516C\u5395\u3001\u6E38\u5BA2\u4E2D\u5FC3\u3001\u6D3E\u51FA\u6240\u3001\u533B\u9662\u7B49\uFF09\uFF1B\u53E6\u6709 ${e.halls} \u5904\u6BBF\u5802\u5C0F\u6807\u6CE8\u3002\u591A\u4E2A\u5E73\u53F0\u7684\u540C\u4E00\u5730\u70B9\u5DF2\u5408\u5E76\u3002\u9664\u5C45\u4E4B\u6797\u5916\uFF0C\u5176\u4ED6\u5546\u5BB6\u70B9\u4F4D\u5DF2\u4ECE\u5730\u56FE\u6570\u636E\u4E0E\u641C\u7D22\u4E2D\u79FB\u9664\u3002</td></tr>
<tr><td>\u771F\u5B9E\u5730\u5F62</td><td>Copernicus GLO-30\uFF082011\u20132015 \u96F7\u8FBE\u6D4B\u91CF\uFF09\uFF0C257\xD7257 \u7F51\u683C\u7EA6 21 m \u95F4\u8DDD\uFF1B\u4E0E SRTM \u76F8\u6BD4\u5CF0\u9876\u548C\u7D22\u9053\u9AD8\u5DEE\u66F4\u63A5\u8FD1\u5B98\u65B9\u6570\u636E\u3002\u5C40\u90E8\u4E0E\u5176\u4ED6\u9AD8\u7A0B\u6E90\u76F8\u5DEE 30 m \u4EE5\u4E0A\u7684\u683C\u70B9\u53D6\u56DB\u6E90\u4E2D\u4F4D\u6570\u3002\u4ECD\u662F\u8868\u9762\u6A21\u578B\uFF08\u542B\u6811\u51A0\uFF09\u3002</td></tr>
<tr><td>\u4E3B\u8981\u5BFA\u9662</td><td>\u5316\u57CE\u5BFA\u3001\u7947\u56ED\u5BFA\u3001\u8089\u8EAB\u5B9D\u6BBF\u3001\u767E\u5C81\u5BAB\u3001\u65C3\u6A80\u7985\u6797\u7B49\u7684\u5899\u8272\u3001\u74E6\u8272\u3001\u5C4B\u9876\u5F62\u5F0F\u4F9D\u636E\u5B98\u65B9\u89C4\u5212\u3001\u516C\u5F00\u7167\u7247\u4E0E\u536B\u661F\u5F71\u50CF\uFF1B\u6BBF\u4F53\u6BD4\u4F8B\u3001\u7EC6\u90E8\u4ECD\u5C5E\u590D\u539F\u3002</td></tr></table>
<h3>\u666F\u533A\u4EA4\u901A\uFF08\u5B98\u7F51 ${n?.retrieved||""}\uFF09</h3>${(n?.routes||[]).map(o=>`<p><b>${o.name}</b>\u3000${o.hours}<br><small>${o.stops.join(" \u2192 ")}${o.note?"\u3002"+o.note:""}</small></p>`).join("")}<p>${(n?.cableways||[]).map(o=>`${o.name} ${o.hours}`).join("\u3000\xB7\u3000")}<br><small>\u65C5\u6E38\u54A8\u8BE2 ${n?.hotlines?.\u65C5\u6E38\u54A8\u8BE2\u6295\u8BC9||""} \xB7 \u7D27\u6025\u6551\u63F4 ${n?.hotlines?.\u7D27\u6025\u6551\u63F4||""} \xB7 \u5C1A\u65E0\u516C\u5F00\u5750\u6807\u7684\u7AD9\u70B9\uFF1A${(n?.unlocatedStops||[]).join("\u3001")}</small></p>
<h3>\u5750\u6807\u4E0E\u6570\u636E\u8D28\u91CF</h3><p>\u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u7B49\u5E73\u53F0\u7684 GCJ-02 \u5750\u6807\u5747\u7528 coordtransform \u6362\u7B97\u4E3A WGS84\uFF0C\u539F\u59CB\u5750\u6807\u4FDD\u5B58\u5728\u6570\u636E\u4E2D\uFF1B\u6BCF\u4E2A\u6570\u636E\u96C6\u90FD\u7ECF\u8FC7\u72EC\u7ACB\u62BD\u68C0\u3002\u7EF4\u57FA\u6570\u636E\u7B49\u5F00\u653E\u6570\u636E\u4E2D\u7EA6 1 km \u504F\u79FB\u7684\u5BFA\u5E99\u70B9\uFF08\u767E\u5EA6\u5750\u6807\u8BEF\u6807\u4E3A WGS84\uFF09\u672A\u7528\u4E8E\u5B9A\u4F4D\u3002\u5730\u70B9\u5B9A\u4F4D\u4F9D\u636E\u53EF\u5728\u7B80\u4ECB\u5361\u7684\u201C\u8D44\u6599\u4E0E\u4F9D\u636E\u201D\u4E2D\u67E5\u770B\u3002</p>
<h3>\u8D44\u6599\u4E0E\u8BB8\u53EF</h3><p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors / ODbL</a> \xB7 <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps\uFF1A\u5EFA\u7B51 ODbL\uFF1B\u5730\u70B9 CDLA-Permissive 2.0</a> \xB7 <a href="https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model" target="_blank" rel="noopener">Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018\uFF0C\u7531 ESA \u5728 Copernicus \u8BA1\u5212\u4E0B\u63D0\u4F9B</a> \xB7 <a href="https://www.jiuhuashan.gov.cn/file_cz/54/202506/202506269aaa0b14711f440284eefd14e047a66e.pdf" target="_blank" rel="noopener">\u4E5D\u534E\u5C71\u5B98\u65B9\u5730\u8D28\u516C\u56ED\u89C4\u5212</a> \xB7 <a href="https://doi.org/10.5194/essd-16-5357-2024" target="_blank" rel="noopener">3D-GloBFP \u5EFA\u7B51\u9AD8\u5EA6\uFF08Che \u7B49 2024\uFF0CCC BY 4.0\uFF09</a>\uFF0C\u4EC5\u7528\u4E8E\u540C\u7247\u533A\u5185\u697C\u5C42\u9AD8\u4F4E\u6392\u5E8F \xB7 \u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u516C\u5F00\u9875\u9762\uFF08\u9010\u6761\u94FE\u63A5\u89C1\u5730\u70B9\u5361\u7247\uFF09</p><p>\u8865\u5145\u5EFA\u7B51\u7531 Qian Shi \u7B49\u7684\u4E1C\u4E9A\u5EFA\u7B51\u6570\u636E\u7ECF Overture \u63D0\u4F9B\uFF0C\u539F\u59CB\u6570\u636E\u4E3A <a href="https://doi.org/10.5281/zenodo.8174931" target="_blank" rel="noopener">CC BY 4.0</a>\uFF1B\u672C\u9879\u76EE\u505A\u4E86\u88C1\u526A\u3001\u53BB\u91CD\u4E0E\u5C4B\u9876\u91CD\u5EFA\u3002\u5B98\u65B9\u7167\u7247\u4E0E\u516C\u5F00\u7167\u7247\u4EC5\u7528\u4E8E\u5F52\u7EB3\u5916\u89C2\u89C4\u5F8B\uFF0C\u672A\u4F5C\u4E3A\u8D34\u56FE\u3002</p>`}function VS(i,t,{W:e,D:n}){let{longitude:s,latitude:r,accuracy:a}=i;if(![s,r,a].every(Number.isFinite)||Math.abs(s)>180||Math.abs(r)>90||a<0)return null;let{origin:o,kx:c,ky:u}=t;if(!o||![o.lon,o.lat,c,u,e,n].every(Number.isFinite)||c<=0||u<=0||e<=0||n<=0)return null;let h=(s-o.lon)*c,d=(o.lat-r)*u;return{x:h,z:d,accuracy:a,inside:Math.abs(h)<=e/2&&Math.abs(d)<=n/2}}function o1({geo:i,terrain:t,onChange:e,geolocation:n=navigator.geolocation,secure:s=window.isSecureContext,doc:r=document,win:a=window,now:o=Date.now,schedule:c=setInterval,unschedule:u=clearInterval,maxAccuracy:h=100,maxAge:d=3e4,retainAge:p=12e4,retryAfter:m=6e4,maxRetryAfter:y=24e4}){let _=!1,f=!1,x=null,C=0,M=null,b="",R=0,T=null,L=0,Y=m,P=0,w=null,ot=!1,pt=null,Ut=5e3,$=()=>T&&o()-R<=p?T:null,ct=()=>T&&o()-R<=d;function Q(He,Ze=null,Ie=!1){let ce=He!==b;b=He;let X=Ze&&w?.point&&Math.hypot(Ze.x-w.point.x,Ze.z-w.point.z)<1&&Math.ceil(Ze.accuracy/10)===Math.ceil(w.point.accuracy/10);!ce&&w?.enabled===_&&w.fresh===Ie&&(!Ze&&!w.point||X)||(w={state:b,point:Ze,enabled:_,changed:ce,fresh:Ie},e(w))}function ut(){C++,x!==null&&(n.clearWatch(x),x=null)}function xt(){pt=null,ut(),M!==null&&(u(M),M=null)}function It(){T=null,R=0,P=0,ot=!1,Ut=5e3}function Tt(){!ot&&pt===null&&(pt=o()+Ut)}function Jt(){_&&(_=!1,xt(),It(),Q("off"))}function pe(){pt=null,ut(),L=o();let He=C;Q("waiting",$());try{let Ze=n.watchPosition(Ie=>{if(He!==C||!_||r.hidden)return;if(L=o(),!Number.isFinite(Ie.timestamp)||o()-Ie.timestamp>d||Ie.timestamp>o()+5e3){Tt(),Q("stale",$());return}let ce=VS(Ie.coords,i,t);if(!ce){Tt(),Q("unavailable",$());return}if(ce.accuracy>h){P++,(ce.accuracy>h*2||P>=3)&&(T=null,R=0),Q(ce.accuracy>=1e3?"approximate":"inaccurate",$());return}P=0,Y=m,ot=!0,pt=null,Ut=5e3,T=ce.inside?ce:null,R=Ie.timestamp,Q(ce.inside?"inside":"outside",T,!!T)},Ie=>{He!==C||!_||r.hidden||(Ie.code===1?(_=!1,xt(),It(),Q("denied")):(Tt(),Q(Ie.code===3?"timeout":"unavailable",$())))},{enableHighAccuracy:!0,maximumAge:0,timeout:15e3});He===C&&_?x=Ze:n.clearWatch(Ze)}catch{_=!1,xt(),It(),Q("unavailable")}}function At(){if(!_||r.hidden)return;if(pt!==null){o()>=pt&&(Ut=Math.min(6e4,Ut*2),pe());return}let He=$();b==="inside"&&!ct()?Q("stale",He):w?.point&&!He&&Q(b),o()-L>=Y&&(Y=Math.min(y,Y*2),pe())}function ie(){M=c(At,5e3),pe()}function he(){if(!(_||f)){if(!s){Q("insecure");return}if(!n){Q("unsupported");return}It(),Y=m,_=!0,r.hidden?Q("paused"):ie()}}function Me(){_&&(xt(),r.hidden?Q("paused",$()):ie())}function Te(){_&&Jt()}return r.addEventListener("visibilitychange",Me),a.addEventListener("pagehide",Te),{start:he,stop:Jt,get enabled(){return _},destroy(){Jt(),f=!0,r.removeEventListener("visibilitychange",Me),a.removeEventListener("pagehide",Te)}}}var Xo=(i,t,e)=>Math.min(e,Math.max(t,i));function a1(i,{onScrubStart:t,onScrub:e,onCommit:n,onCancel:s,onSelect:r,reducedMotion:a=!1}={}){let o=i.querySelector(".ruler-scale"),c=i.querySelector(".ruler-knob"),u=i.querySelector(".ruler-read"),h=i.querySelector(".ruler-alt b"),d=[...i.querySelectorAll(".ruler-stop")],p=[],m=[],y=null,_=null,f="";function x(){let Q=p.length;if(!Q)return;let ut=p[Q-1].alt,xt=p[0].alt,It=Math.max(1,ut-xt),Tt=Math.min(.2,.9/Math.max(1,Q-1));m=p.map(pe=>.05+(1-(pe.alt-xt)/It)*.9);for(let pe=Q-2;pe>=0;pe--)m[pe]=Math.max(m[pe],m[pe+1]+Tt);if(m[0]-.95>0){let pe=.9/(m[0]-m[Q-1]);m=m.map(At=>.05+(At-m[Q-1])*pe)}p.forEach((pe,At)=>{pe.button.style.top=(m[At]*100).toFixed(2)+"%"}),o.innerHTML="";for(let pe=Math.ceil(xt/100)*100;pe<=ut;pe+=100){let At=document.createElement("i");At.className="major",At.style.top=(C(b(pe))*100).toFixed(2)+"%",o.append(At)}c.setAttribute("aria-valuemin",Math.round(xt)),c.setAttribute("aria-valuemax",Math.round(ut))}let C=Q=>{let ut=Xo(Math.floor(Q),0,m.length-2),xt=Q-ut;return m[ut]+(m[ut+1]-m[ut])*xt};function M(Q){Q=Xo(Q,m[m.length-1],m[0]);for(let ut=0;ut<m.length-1;ut++)if(Q<=m[ut]&&Q>=m[ut+1])return ut+(m[ut]-Q)/(m[ut]-m[ut+1]||1);return 0}function b(Q){Q=Xo(Q,p[0].alt,p[p.length-1].alt);for(let ut=0;ut<p.length-1;ut++)if(Q<=p[ut+1].alt)return ut+(Q-p[ut].alt)/(p[ut+1].alt-p[ut].alt||1);return p.length-1}let R=Q=>{let ut=Xo(Math.floor(Q),0,p.length-2),xt=Q-ut;return p[ut].alt+(p[ut+1].alt-p[ut].alt)*xt},T=Q=>Xo(Math.round(Q),0,p.length-1);function L(Q,ut,xt){let It=C(Q);i.style.setProperty("--ky",(It*100).toFixed(3)+"%");let Tt=Math.round(ut);Tt!==_&&(_=Tt,h.textContent=`${Tt} m`,u.querySelector("b").textContent=`${Tt} m`,c.setAttribute("aria-valuenow",Math.round(Xo(Tt,p[0].alt,p.at(-1).alt))),c.setAttribute("aria-valuetext",`\u6D77\u62D4\u7EA6 ${Tt} \u7C73`)),u.querySelector("small").textContent=xt}function Y(Q){p=Q.map(ut=>({...ut,button:d.find(xt=>xt.dataset.view===ut.view)})).filter(ut=>ut.button).sort((ut,xt)=>ut.alt-xt.alt),x(),y||P(p[0].alt)}function P(Q){if(y||!p.length)return;let ut=b(Q),xt=T(ut),It=Math.abs(ut-xt)<.12&&Math.abs(Q-p[xt].alt)<40;L(ut,Q,It?p[xt].name:"")}function w(Q){f=Q||"";for(let ut of d)ut.classList.toggle("active",ut.dataset.view===f)}function ot(Q){let ut=i.getBoundingClientRect();return M((Q.clientY-ut.top)/ut.height)}function pt(Q){!p.length||y||Q.button>0||(Q.preventDefault(),c.setPointerCapture(Q.pointerId),y={id:Q.pointerId,u:M(parseFloat(i.style.getPropertyValue("--ky"))/100||m[0])},i.classList.add("dragging"),t?.(p),Ut(Q))}function Ut(Q){if(!y||Q.pointerId!==y.id)return;let ut=ot(Q);y.u=ut;let xt=T(ut),It=R(ut);L(ut,It,p[xt].name);for(let Tt of p)Tt.button.classList.toggle("near",Tt===p[xt]);e?.(ut,p)}function $(Q){if(!y||Q.pointerId!==y.id)return;let ut=T(y.u);y=null,i.classList.remove("dragging");for(let xt of p)xt.button.classList.remove("near");L(ut,p[ut].alt,p[ut].name),n?.(p[ut].view)}function ct(){if(!y)return;let Q=y.id;y=null,i.classList.remove("dragging");for(let ut of p)ut.button.classList.remove("near");c.hasPointerCapture?.(Q)&&c.releasePointerCapture(Q),s?.()}return c.addEventListener("pointerdown",pt),c.addEventListener("lostpointercapture",ct),i.addEventListener("pointerdown",Q=>{(Q.target===i||Q.target===o||Q.target.parentNode===o)&&pt(Q)}),i.addEventListener("pointermove",Ut),i.addEventListener("pointerup",$),i.addEventListener("pointercancel",ct),c.addEventListener("keydown",Q=>{if(Q.key==="Home"||Q.key==="End"){Q.preventDefault(),r?.(p[Q.key==="Home"?0:p.length-1]?.view);return}let ut={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[Q.key];if(!ut||!p.length)return;Q.preventDefault();let xt=Math.round(b(_??p[0].alt)),It=Xo(xt+ut,0,p.length-1);r?.(p[It].view)}),d.forEach(Q=>Q.addEventListener("click",()=>r?.(Q.dataset.view))),a&&i.classList.add("reduced"),{setStops:Y,setFromMap:P,setActive:w,cancel:ct,get dragging(){return!!y}}}function l1(i,{onSelect:t,reducedMotion:e=!1}={}){let n=i.querySelector(".lens-track"),s=[...n.querySelectorAll("[data-lens]")],r="town",a=!1,o=!1,c=null,u=!1,h=0,d=0,p=b=>b.offsetLeft+b.offsetWidth/2,m=b=>p(b)-n.clientWidth/2;function y(){d=0;let b=n.scrollLeft+n.clientWidth/2;for(let R of s){let T=(p(R)-b)/n.clientWidth,L=Math.abs(T);R.style.transform=`perspective(350px) rotateY(${-T*65}deg) scale(${Math.max(.65,1.16-L*.72)})`,R.style.opacity=String(Math.max(.22,1-L*1.55))}}function _(){d||(d=requestAnimationFrame(y))}function f(b,{center:R=!0,smooth:T=!1}={}){let L=s.find(Y=>Y.dataset.lens===b);if(!L){s.forEach(Y=>Y.removeAttribute("aria-current"));return}r=b,s.forEach(Y=>{Y===L?Y.setAttribute("aria-current","true"):Y.removeAttribute("aria-current")}),R&&!o&&n.scrollTo({left:m(L),behavior:T&&!e?"smooth":"auto"}),_()}function x(b,R){clearTimeout(h),a=!1,f(b,{smooth:!0}),t?.(b,R)}function C(){clearTimeout(h),h=setTimeout(()=>{if(!a||o)return;let b=n.scrollLeft+n.clientWidth/2,R=s.reduce((T,L)=>Math.abs(p(T)-b)<Math.abs(p(L)-b)?T:L);x(R.dataset.lens,"scroll")},140)}n.addEventListener("scroll",()=>{_(),a&&C()},{passive:!0}),n.addEventListener("pointerdown",b=>{b.button>0||(a=!0,o=!0,u=!1,clearTimeout(h),b.pointerType==="mouse"&&(c={id:b.pointerId,x:b.clientX,left:n.scrollLeft}))}),n.addEventListener("pointermove",b=>{if(!c||c.id!==b.pointerId)return;let R=b.clientX-c.x;Math.abs(R)>4&&(u=!0,n.setPointerCapture(b.pointerId),n.classList.add("dragging"),n.scrollLeft=c.left-R)});function M(b){b?.pointerType==="touch"&&(b.type==="pointercancel"||b.type==="lostpointercapture")||(o=!1,c=null,n.classList.remove("dragging"),C())}return n.addEventListener("touchstart",()=>{o=!0,a=!0,clearTimeout(h)},{passive:!0}),n.addEventListener("touchend",b=>{b.touches.length||M()},{passive:!0}),n.addEventListener("touchcancel",()=>{o=!1,a=!1,clearTimeout(h)},{passive:!0}),n.addEventListener("pointerup",M),n.addEventListener("pointercancel",M),n.addEventListener("lostpointercapture",M),n.addEventListener("click",b=>{if(u){b.preventDefault();return}let R=b.target.closest("[data-lens]");R&&x(R.dataset.lens,"click")}),n.addEventListener("wheel",b=>{Math.abs(b.deltaY)>Math.abs(b.deltaX)?(b.preventDefault(),a=!0,n.scrollLeft+=b.deltaY,C()):a=!0},{passive:!1}),n.addEventListener("keydown",b=>{let R=s.findIndex(T=>T.dataset.lens===r);if(b.key==="ArrowRight")R++;else if(b.key==="ArrowLeft")R--;else if(b.key==="Home")R=0;else if(b.key==="End")R=s.length-1;else return;b.preventDefault(),R=Math.max(0,Math.min(s.length-1,R)),x(s[R].dataset.lens,"keyboard"),s[R].focus({preventScroll:!0})}),new ResizeObserver(()=>{o?_():f(r)}).observe(n),f(r),{setActive:f}}function c1(){let i=new URLSearchParams(location.search);if(i.get("proto")!=="B")return null;let t=document.documentElement,e=i.get("ui")==="classic",n=matchMedia("(prefers-reduced-motion:reduce)");t.classList.add("proto-b"),t.classList.toggle("proto-b-classic",e);let s=document.createElement("link"),r=new Promise(b=>{s.onload=()=>b(!0),s.onerror=()=>b(!1)});s.rel="stylesheet",s.href="proto.css",document.head.append(s);let a=b=>document.querySelector(b),o={ui:e?"classic":"scroll",openingMs:0,openingSkipped:!1,outlineWidthCSS:1.25,outlineBatches:0,fullscreenPasses:0,palette:"jade / ochre / ink"};window.protoBDiagnostics=o;let c=b=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(b,0))),u=null;function h(){if(u)for(let b of document.querySelectorAll(".ink-title,.card-head h2,.panel-head h2,.route-title")){if(b.dataset.inkSplit)continue;b.dataset.inkSplit="1";let R=b.textContent;b.setAttribute("aria-label",R),u({target:b,by:"chars"});for(let T of b.children)T.setAttribute("aria-hidden","true")}}c(()=>{t.classList.add("ink-font");let b=document.createElement("link");b.rel="stylesheet",b.href="vendor/splitting/splitting.css",document.head.append(b);let R=document.createElement("script");R.src="vendor/splitting/splitting.min.js",R.async=!0,R.onload=()=>{u=window.Splitting,h()},document.head.append(R)});let d=new MutationObserver(h);for(let b of["#card","#route-detail"])d.observe(a(b),{childList:!0,subtree:!0});e||(a(".seal-face").textContent="\u4E5D\u534E\u5BFC\u89C8",a(".seal-hint").textContent="\u8F7B\u70B9\u5377\u7B7E\uFF0C\u6253\u5F00\u5BFC\u89C8");let p=document.createElement("div");p.className="ink-ui-choices",p.innerHTML="<p>\u5377\u7B7E\u4E0E\u5C71\u5F62\u5C3A</p><span>\u5370\u7AE0\u83DC\u5355\u6539\u4E3A\u7AD6\u6392\u5377\u7B7E\uFF1B\u6D77\u62D4\u5C3A\u6539\u4E3A\u5C71\u5F62\u523B\u5EA6\u3002</span>";for(let[b,R]of[["scroll","\u5377\u7B7E \xB7 \u5C71\u5F62\u5C3A"],["classic","\u539F\u5370\u7AE0 \xB7 \u7EBF\u6027\u5C3A"]]){let T=document.createElement("a"),L=new URL(location.href);b==="classic"?L.searchParams.set("ui","classic"):L.searchParams.delete("ui"),T.href=L.pathname+L.search+L.hash,T.textContent=R,T.setAttribute("aria-current",o.ui===b?"true":"false"),p.append(T)}a("#settings-body").append(p);let m=null,y,_=0;function f(b=!1){if(!m)return;o.openingMs=Math.round(performance.now()-_),o.openingSkipped=b,clearTimeout(y);let R=m.contains(document.activeElement);m.remove(),m=null,R&&a("#seal").focus({preventScroll:!0})}function x(){n.matches||(m=document.createElement("button"),m.type="button",m.className="ink-opening",m.setAttribute("aria-label","\u4E5D\u534E\u5C71\u6C34\u5C55\u5377\uFF0C\u8F7B\u70B9\u8DF3\u8FC7"),m.innerHTML='<span class="ink-leaf ink-leaf-top"><span></span></span><span class="ink-leaf ink-leaf-bottom"><span></span></span><span class="ink-front"><span class="ink-colophon">\u9752\u7EFF\u5C71\u6C34</span><strong class="ink-title">\u4E5D\u534E</strong><span class="ink-subtitle">\u4E00\u5377\u5C71\u8272 \xB7 \u968F\u624B\u6F2B\u6E38</span></span><span class="ink-skip">\u8F7B\u70B9\u4EFB\u610F\u5904\uFF0C\u8FDB\u5165\u5C71\u6C34</span>',document.body.append(m),h(),_=performance.now(),m.onclick=()=>f(!0),y=setTimeout(()=>f(),2550))}document.addEventListener("keydown",b=>{m&&b.key==="Escape"&&(b.stopImmediatePropagation(),f(!0))},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&f(!0)}),n.addEventListener("change",()=>{n.matches&&f(!0)});function C(b,R,T){b.uniforms.inkHeight={value:new ge(R,T)},b.uniforms.inkLow={value:new on("#b4b387")},b.uniforms.inkJade={value:new on("#719b87")},b.uniforms.inkHigh={value:new on("#365d59")},b.uniforms.inkPaper={value:new on("#e5dfc9")},b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying float vInkAltitude;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vInkAltitude=position.y;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
      varying float vInkAltitude; uniform vec2 inkHeight;
      uniform vec3 inkLow, inkJade, inkHigh, inkPaper;`).replace("#include <map_fragment>",`#include <map_fragment>
      // Use model elevation before the user's relief-scale transform; retain road/site cutouts.
      float inkH=inkHeight.x+(vInkAltitude-inkHeight.x)/inkHeight.y;
      float inkBand=clamp((inkH-360.0)/1000.0,0.0,1.0);
      vec3 inkRamp=mix(inkLow,inkJade,smoothstep(0.0,0.46,inkBand));
      inkRamp=mix(inkRamp,inkHigh,smoothstep(0.46,0.92,inkBand));
      float inkWash=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));
      float inkFold=smoothstep(0.07,0.48,inkWash);
      diffuseColor.rgb=mix(inkRamp*0.58,mix(inkRamp,inkPaper,0.3),inkFold);
      // Original terrain luminance preserves ridges/groves without its saturated green hue.
      diffuseColor.rgb*=0.92+0.08*sin(vDetailPos.x*0.014+vDetailPos.z*0.009);
      `)}function M({scene:b,terrain:R,built:T,forest:L,decor:Y,sun:P,ramp:w,featuredPin:ot,spatialBatches:pt,detailedGroups:Ut}){b.fog.color.set("#e9e3d2"),P.color.set("#f6f0df"),P.intensity=1.65;for(let ce of b.children)ce.isHemisphereLight&&(ce.color.set("#faf4e5"),ce.groundColor.set("#6c8075"),ce.intensity=1.35);w.image.data.set([110,110,110,255,190,190,190,255,255,255,255,255]),w.needsUpdate=!0;let $=new WeakSet,ct=(ce,X)=>{if($.has(ce))return;$.add(ce);let se=ce.onBeforeCompile;ce.onBeforeCompile=kt=>{se.call(ce,kt),kt.fragmentShader=kt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float inkL=dot(diffuseColor.rgb,vec3(0.2126,0.7152,0.0722));
          vec3 inkC=mix(vec3(0.035,0.063,0.057),vec3(0.77,0.74,0.64),clamp(inkL*1.18,0.0,1.0));
          ${X?"float inkRed=smoothstep(0.035,0.18,diffuseColor.r-max(diffuseColor.g,diffuseColor.b)); inkC=mix(inkC,vec3(0.49,0.057,0.035)*(0.7+inkL),inkRed);":""}
          diffuseColor.rgb=inkC;`)},ce.customProgramCacheKey=()=>"proto-b-wash-"+X,ce.emissive&&(ce.emissive.set("#000000"),ce.emissiveIntensity=0),ce.needsUpdate=!0},Q=new Map;for(let ce of Ut)ce.userData.landmark?.includes("\u5C45\u4E4B\u6797")&&ce.traverse(X=>{if(!X.material)return;let se=kt=>(Q.has(kt)||Q.set(kt,kt.clone()),Q.get(kt));X.material=Array.isArray(X.material)?X.material.map(se):se(X.material)});let ut=new Set(Q.values());for(let ce of[T,L,Y])ce.traverse(X=>{if(X.material&&!(ot&&X.parent===ot))for(let se of[].concat(X.material))ct(se,ut.has(se))});let xt=new WeakSet;L.traverse(ce=>{if(ce.material?.isMeshToonMaterial&&!xt.has(ce.material)){let X=ce.material,se=X.onBeforeCompile;xt.add(X),X.onBeforeCompile=kt=>{se(kt),kt.fragmentShader=kt.fragmentShader.replace("diffuseColor.rgb=inkC;","diffuseColor.rgb=mix(vec3(0.025,0.075,0.06),vec3(0.30,0.46,0.33),clamp(inkL*1.4,0.0,1.0));")},X.customProgramCacheKey=()=>"proto-b-forest"}}),ot&&ot.traverse(ce=>{ce.material&&(ce.material.toneMapped=!1,ce.material.fog=!1,ce.material.depthTest=!1,ce.renderOrder=20)});let It=new ge(innerWidth,innerHeight),Tt=new Ps({name:"B / building ink hull",side:ts,depthWrite:!1,uniforms:{cssViewport:{value:It},inkWidth:{value:o.outlineWidthCSS},ink:{value:new on("#263d36")}},vertexShader:`attribute vec3 inkNormal; uniform vec2 cssViewport; uniform float inkWidth;
        void main(){
          vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.0);
          vec2 n=(projectionMatrix*vec4(normalMatrix*inkNormal,0.0)).xy*cssViewport;
          n/=max(length(n),0.0001);
          p.xy+=n*(2.0*inkWidth/cssViewport)*p.w;
          p.z+=0.00001*p.w; gl_Position=p;
        }`,fragmentShader:`uniform vec3 ink; void main(){gl_FragColor=vec4(ink,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});Tt.toneMapped=!1;let Jt=[],pe=new WeakMap,At=new V;function ie(ce,X){let se=ce.geometry;!se?.attributes.normal||ce.isInstancedMesh||ce.material?.transparent||Array.isArray(ce.material)||(se.boundingSphere||se.computeBoundingSphere(),!(se.boundingSphere.radius<2||se.attributes.position.count<30)&&Jt.push({source:ce,batch:X,hull:null,center:se.boundingSphere.center,distance:1/0}))}for(let ce of pt)if(ce.mesh!==R&&ce.mesh.parent===T)for(let X of ce.chunks)ie(X,ce);for(let ce of Ut)ce.traverse(X=>{X.isMesh&&ie(X,null)});function he(ce){let X=ce.source.geometry,se=X.attributes.position,kt=X.attributes.normal,Mt=pe.get(se);if(!Mt){let Ae=new Map,O=new Array(se.count);for(let D=0;D<se.count;D++){let dt=`${Math.round(se.getX(D)*100)},${Math.round(se.getY(D)*100)},${Math.round(se.getZ(D)*100)}`;O[D]=dt;let ue=Ae.get(dt);ue||Ae.set(dt,ue=new V),ue.x+=kt.getX(D),ue.y+=kt.getY(D),ue.z+=kt.getZ(D)}Mt=new Ke(new Float32Array(se.count*3),3);for(let D=0;D<se.count;D++){let dt=Ae.get(O[D]);Mt.setXYZ(D,dt.x,dt.y,dt.z)}pe.set(se,Mt)}let Kt=new wn;Kt.setAttribute("position",se),Kt.setAttribute("normal",kt),Kt.setAttribute("inkNormal",Mt),Kt.setIndex(X.index),Kt.boundingSphere=X.boundingSphere,Kt.boundingBox=X.boundingBox;let Se=new $e(Kt,Tt);return Se.name="B near ink hull",Se.renderOrder=-1,Se.raycast=()=>{},Se.matrixAutoUpdate=!1,ce.source.add(Se),ce.hull=Se,Se}let Me=[],Te=-1/0,He=-1,Ze=!0;function Ie(ce,X,se,kt){if(It.set(innerWidth,innerHeight),kt-Te<160&&se===He&&ce<2100&&T.visible===Ze)return;Te=kt,He=se,Ze=T.visible;for(let Se of Me)Se.hull.visible=!1;if(Me=[],o.outlineBatches=0,ce>=2100||!T.visible)return;let Mt=[650,1e3,1400,1600][se],Kt=[24,36,48,60][se];for(let Se of Jt){if(Se.distance=1/0,Se.batch&&!Se.batch.near)continue;let Ae=!0;for(let D=Se.source;D;D=D.parent)if(!D.visible){Ae=!1;break}if(!Ae)continue;At.copy(Se.center).applyMatrix4(Se.source.matrixWorld);let O=At.distanceTo(X);O<Mt&&(Se.distance=O)}Jt.sort((Se,Ae)=>Se.distance-Ae.distance);for(let Se of Jt){if(!Number.isFinite(Se.distance)||Me.length>=Kt)break;(Se.hull||he(Se)).visible=!0,Me.push(Se)}o.outlineBatches=Me.length}return{update:Ie}}return{terrainShader:C,styleScene:M,ready:()=>c(async()=>{await r&&x()})}}var qa=c1(),u1=Lg(),Vd=()=>matchMedia("(max-width:820px), (max-width:960px) and (orientation:landscape) and (max-height:520px)").matches,Bn=Vd(),ir=Bn||matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,Fr=[{name:"\u6D41\u7545",dpr:1,pbr:!1,blur:!1,hiShapes:!1,forest:0,bamboo:!1,trunkDist:0,detailDist:450,landmarkDist:2600,labelCap:16,shadows:!1},{name:"\u6807\u51C6",dpr:1.5,pbr:!1,blur:!1,hiShapes:!1,forest:1,bamboo:!0,trunkDist:1400,detailDist:900,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u9AD8\u6E05",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:2600,detailDist:2600,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u6781\u81F4",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:1e9,detailDist:1e9,landmarkDist:4e3,labelCap:null,shadows:!0}],Gd=ir?2:3,ai=+(Wa.get("autoTier")??(ir?1:3));ai>=0&&ai<=Gd||(ai=ir?1:3);var br=!1,Br=matchMedia("(prefers-reduced-motion:reduce)").matches,GS=matchMedia("(hover:hover) and (pointer:fine)");function f1(i){let t=qt("#loading");t.hidden=!1,t.classList.remove("done"),t.classList.add("failed"),qt("#load-text").textContent=i;let e=qt("#reload");e.hidden=!1,e.onclick=()=>location.reload()}addEventListener("gesturestart",i=>i.preventDefault());function WS(){let i=qt("#reload");i.hidden||qt("#loading").classList.contains("failed")||(i.hidden=!0,qt("#load-text").textContent="\u8BFB\u53D6\u5730\u5F62\u4E0E\u771F\u5B9E\u5EFA\u7B51\u8F6E\u5ED3")}var h1=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i)));try{await XS()}catch(i){console.error(i),f1(/webgl/i.test(i.message)?"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u5730\u56FE\uFF08WebGL \u4E0D\u53EF\u7528\uFF09\u3002\u8BF7\u6362\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\uFF1B\u5728\u5FAE\u4FE1\u91CC\u53EF\u70B9\u53F3\u4E0A\u89D2\u201C\xB7\xB7\xB7\u201D\uFF0C\u9009\u201C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u201D\u3002":"\u5730\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"+i.message)}async function XS(){let i=["data/terrain.json?v=20261005-public-places","data/geodata.json?v=20261014-resident-half-court"],[t,e]=window.__JIUHUA_DATA__||await(window.__JIUHUA_PREFETCH__||Promise.all(i.map(async l=>{let g=await fetch(l);if(!g.ok)throw new Error(l);return g.json()})));WS(),e.water=e.water.filter(l=>!(l.kind==="stream"&&l.pts.every(g=>g[0]>=-1900&&g[0]<=-1195&&g[1]>=-165&&g[1]<=230)));for(let l of e.water){let g=l.pts;if(l.kind!=="river"||Math.hypot(g[0][0]+1226,g[0][1]+159)>5)continue;let v=g.findIndex(S=>S[1]<-761.7);if(v>0){let S=g[v-1],A=g[v],I=(-761.7-S[1])/(A[1]-S[1]);l.pts=[[S[0]+(A[0]-S[0])*I,-761.7],...g.slice(v)]}}e.areas.push({kind:"plaza",ring:[[-1338,-60],[-1372,10],[-1398,-1],[-1370,-70]]}),hm(e),e.roads.push({id:"lane-hushan-plaza",name:"",kind:"alley",width:1.5,drape:!0,pts:[[-1341.3,-48.2],[-1376,0]]}),e.roads.push({id:"lane-hushan-huacheng",name:"",kind:"alley",width:1.5,pts:[[-1376,0],[-1386,27],[-1385,56],[-1378,64],[-1357,101],[-1350.5,108],[-1350.5,114.5],[-1355.8,120.5],[-1355,126],[-1352,133],[-1349.5,140]]}),e.roads.push({id:"lane-police",name:"",kind:"alley",width:2,pts:[[-1408.5,-146.8],[-1424,-140],[-1450,-128.5],[-1475,-117],[-1481,-116.5],[-1487.5,-110]]}),e.roads.push({id:"lane-huacheng",name:"",kind:"alley",width:1.2,pts:[[-1330.4,238.6],[-1330.4,226.5],[-1330.6,224.6],[-1334.5,222.3],[-1341.5,219.6],[-1344.6,211],[-1347.6,205.6],[-1348.4,201]]});let{W:n,D:s,N:r}=t,a=Uint8Array.from(atob(t.h),l=>l.charCodeAt(0)),o=new DataView(a.buffer),c=new Float32Array(r*r);for(let l=0;l<c.length;l++)c[l]=o.getUint16(l*2,!0)/4;let u=1.6,h=u,d=lm(c).min;for(let l=0;l<c.length;l++)c[l]=d+(c[l]-d)*u;let p=l=>d+(l-d)/u;for(let l of e.buildings)l.base=d+(l.base-d)*u;function m(l,g){let v=oi((l+n/2)/n*(r-1),0,r-1.001),S=oi((g+s/2)/s*(r-1),0,r-1.001),A=v|0,I=S|0,N=v-A,W=S-I;return(c[I*r+A]*(1-N)+c[I*r+A+1]*N)*(1-W)+(c[(I+1)*r+A]*(1-N)+c[(I+1)*r+A+1]*N)*W}let y=e.places.find(l=>l.model?.kind==="entrance-checkpoint"),_=jg(y,m);function f(l,g){let v=m(l,g);return _?_.height(l,g,v):v}let x=new Ul({antialias:!(ir&&devicePixelRatio>=2),alpha:!0,powerPreference:"high-performance"});document.documentElement.classList.toggle("lite",!Fr[ai].blur);let C=()=>Math.min(devicePixelRatio,br?.8:Fr[ai].dpr),M=new oh(C()),b=!1,R=0,T=()=>M.pixelRatio(b),L=()=>Fr[ai].shadows&&!Bn&&!ir;function Y(l=!1,g=performance.now()){b=l;let v=T();Math.abs(x.getPixelRatio()-v)<.01||(x.setPixelRatio(v),R=g)}x.setPixelRatio(T()),x.outputColorSpace=On,x.toneMapping=Ed,x.toneMappingExposure=1,x.shadowMap.enabled=L(),x.shadowMap.type=bd,qt("#stage").appendChild(x.domElement),x.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),f1("\u8BBE\u5907\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\uFF0C\u4E09\u7EF4\u753B\u9762\u5DF2\u505C\u6B62\u3002\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u70B9\u201C\u91CD\u65B0\u52A0\u8F7D\u201D\u3002")});let P=new Qu;P.domElement.className="labels",qt("#stage").appendChild(P.domElement);let w=new Rn;w.matrixWorldAutoUpdate=!1;let ot=[],pt=!0,Ut=0,$=0,ct=!0,Q=[],ut=0,xt=new _u;xt.fog=new vu("#f4dcc0",2e-4);let It=()=>{xt.fog.density=.13/oi(he.position.distanceTo(Me.target),600,2e4)},Tt=new Rn,Jt=new Rn,pe=new Rn,At=new Rn,ie=new Rn;xt.add(Tt),Tt.add(Jt,pe,At,ie);let he=new Vi(43,1,.7,32e3),Me=Eg(he,qt("#stage"),j1);Me.enableDamping=!0,Me.dampingFactor=.075,xt.add(new zu("#fff6e8","#7a8a70",1.1));let Te=new ku("#fff0d6",2.6);Te.position.set(-2600,1900,-1500),Te.castShadow=L(),Te.shadow.mapSize.set(4096,4096),Object.assign(Te.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:10,far:6500}),Te.shadow.bias=-1e-4,Te.shadow.normalBias=.7,xt.add(Te,Te.target);let He=l=>new on(l),Ze=["roughness","metalness","roughnessMap","metalnessMap","envMapIntensity"],Ie=l=>{let g={...l};for(let v of Ze)delete g[v];return g},ce=(()=>{let l=new bu(new Uint8Array([168,168,168,255,214,214,214,255,255,255,255,255]),3,1);return l.minFilter=l.magFilter=Ai,l.needsUpdate=!0,l})();function X(l={}){let g=new Ou({...Ie(l),gradientMap:ce});return g.userData.params=l,g}let se=["side","transparent","opacity","depthWrite","depthTest","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","vertexColors","map","emissiveMap","emissiveIntensity","fog","toneMapped","flatShading","name"];function kt(l,g){if(l.isMeshToonMaterial||!l.userData.params||l.isMeshStandardMaterial===g)return l;if(l.userData.twin)return l.userData.twin;let v=g?new Nu(l.userData.params):new Fu(Ie(l.userData.params));for(let S of se)S in l&&S in v&&(v[S]=l[S]);return v.color?.copy(l.color),v.emissive?.copy(l.emissive),v.onBeforeCompile=l.onBeforeCompile,v.userData.params=l.userData.params,v.userData.twin=l,l.userData.twin=v,v}let Mt=(l,g={})=>X({color:l,roughness:.9,metalness:0,...g}),Kt={},Se=null;function Ae(l){return Kt[l]??=l?{leaf:$a(),pine:new co(1,1,6),trunk:new Gi(.18,.3,1,4,1,!0),bamboo:$a(),lantern:new Wi(.24,10,8)}:{leaf:$a(),pine:new co(1,1,6,1,!0),trunk:new Gi(.18,.3,1,3,1,!0),bamboo:$a(),lantern:$a().scale(.24,.24,.24)}}let O=Mt("#b9b7a4"),D=Mt("#594937"),dt=Mt("#e0a83a",{roughness:.67}),ue=Mt("#c0452f"),_e=Mt("#77889a"),xe=Mt("#466266",{roughness:.3,metalness:.15}),Ye=new bi(1,1,1),Le=new Gi(1,1,1,8);function ae(l,g,v,S,A,I,N,W){let H=new $e(Ye,W);return H.position.set(g,v+I/2,S),H.scale.set(A,I,N),H.castShadow=!0,H.receiveShadow=!0,l.add(H),H}function Ve(l,g,v,S,A,I,N){let W=new $e(Le,N);return W.position.set(g,v+I/2,S),W.scale.set(A,I,A),W.castShadow=!0,l.add(W),W}let cn=new Map;function me(l,g,v="#777865"){let S=cn.get(l);S||(S={p:[],c:[]},cn.set(l,S));let A=He(v);for(let I=1;I<g.length;I++)S.p.push(...g[I-1],...g[I]),S.c.push(A.r,A.g,A.b,A.r,A.g,A.b)}let gn=new Map,et=l=>{if(typeof l!="string")return He(l);let g=gn.get(l);return g||gn.set(l,g=He(l)),g};class Ht{constructor(){this.p=[],this.c=[],this.uv=[],this.ids=[]}tri(g,v,S,A="#ffffff",I=null,N=-1){this.p.push(g[0],g[1],g[2],v[0],v[1],v[2],S[0],S[1],S[2]);let W=et(A),H=W.r,U=W.g,J=W.b;this.c.push(H,U,J,H,U,J,H,U,J),I?this.uv.push(I[0][0],I[0][1],I[1][0],I[1][1],I[2][0],I[2][1]):this.uv.push(g[0]/8,g[2]/8,v[0]/8,v[2]/8,S[0]/8,S[2]/8),this.ids.push(N)}quad(g,v,S,A,I,N=null,W=-1){this.tri(g,v,S,I,N?[N[0],N[1],N[2]]:null,W),this.tri(g,S,A,I,N?[N[0],N[2],N[3]]:null,W)}mesh(g,v){let S=new wn;S.setAttribute("position",new Ke(this.p,3)),S.setAttribute("color",new Ke(this.c,3)),S.setAttribute("uv",new Ke(this.uv,2)),S.computeVertexNormals();let A=new $e(S,g);return A.castShadow=!0,A.receiveShadow=!0,A.userData.triangleIds=this.ids,v.add(A),A}}let we=l=>l*l*(3-2*l),it=(()=>{let l=Ii(4711),g=256,v=new Float32Array(g*g);for(let A=0;A<v.length;A++)v[A]=l();let S=(A,I)=>{let N=Math.floor(A),W=Math.floor(I),H=A-N,U=I-W,J=we,q=(k,K)=>v[(K&255)*g+(k&255)];return(q(N,W)*(1-J(H))+q(N+1,W)*J(H))*(1-J(U))+(q(N,W+1)*(1-J(H))+q(N+1,W+1)*J(H))*J(U)};return(A,I)=>.55*S(A/400+31,I/400+17)+.3*S(A/160+5,I/160+93)+.15*S(A/60+71,I/60+3)})(),yt=(l,g,v)=>v<100||v>1310?0:oi((it(l,g)-.42)/.2,0,1),te=ir?1024:2048,ye=document.createElement("canvas");ye.width=ye.height=te;let Qt=ye.getContext("2d"),ht=(l,g)=>[(l+n/2)/n*te,(g+s/2)/s*te],G=document.createElement("canvas");G.width=G.height=1024;let Pt=G.getContext("2d"),jt=(l,g)=>[(l+n/2)/n*1024,(g+s/2)/s*1024];function re(l,g,v,S=!1){l.beginPath(),g.forEach((A,I)=>{let N=v(...A);I?l.lineTo(...N):l.moveTo(...N)}),S&&l.closePath()}let fe=Qt.createImageData(te,te),Ne=Ii(23),ne=new V,Ue=new V(-.72,.53,-.42).normalize();for(let l=0;l<te;l++)for(let g=0;g<te;g++){let v=(g/te-.5)*n,S=(l/te-.5)*s,A=f(v,S),I=f(v+30,S),N=f(v-30,S),W=f(v,S+30),H=f(v,S-30),U=(I-N)/60,J=(W-H)/60,q=oi(-(I+N+W+H-4*A)/900*14,-.22,.22);ne.set(-U,1,-J).normalize();let k=p(A),K=1/Math.sqrt(1+(U*U+J*J)/(u*u)),tt=oi((1-K-.27)*2.8,0,.67)*(k>720?1:.35),lt=(Ne()-.5)*10,gt=Math.sin(v*.008)*Math.cos(S*.007)*4,Bt=oi((k-430)/760,0,1),mt=Bt+(Math.floor(Bt*5)+we(Math.min(1,Math.max(0,(Bt*5%1-.35)/.3)))-Bt*5)/5*.6,Yt=oi(1-mt*2,0,1),$t=oi(mt*2-1,0,1),wt=Math.max(0,ne.dot(Ue)),F=[0,1,2].map(st=>[136,184,96][st]*Yt+[86,146,74][st]*(1-Yt-$t)+[108,146,92][st]*$t+gt),at=(.55+.55*wt)*(1+q),bt=(l*te+g)*4;{let st=yt(v,S,k)*(1-tt*1.4),_t=.82+.3*it(v*7.3,S*7.3);if(st>0)for(let ft=0;ft<3;ft++)F[ft]+=([44,104,62][ft]*_t-F[ft])*we(Math.min(1,st))*.78}for(let st=0;st<3;st++)fe.data[bt+st]=(F[st]*(1-tt)+[200,190,164][st]*tt)*at+[6,4,-6][st]*wt+[-6,-2,8][st]*(1-wt)+lt;fe.data[bt+3]=255}Qt.putImageData(fe,0,0);for(let l of e.areas)["residential","religious","parking","water","grass","meadow","plaza","site"].includes(l.kind)&&(re(Qt,l.ring,ht,!0),Qt.fillStyle={residential:"#b7b6a0",religious:"#bdb9a6",parking:"#92998f",water:"#4fa6d8",grass:"#849268",meadow:"#899767",plaza:"#b9b4a1",site:"#a9a89c"}[l.kind],Qt.fill(),["residential","religious","parking","water","plaza","site"].includes(l.kind)&&(re(Pt,l.ring,jt,!0),Pt.fill()));Qt.lineJoin="round";for(let l of e.buildings)l.style==="rural"||l.style==="tiantai"||(re(Qt,l.ring,ht,!0),Qt.strokeStyle="#a9a797",Qt.lineWidth=Math.max(1.2,7/n*te),Qt.stroke());for(let l of e.buildings)re(Qt,l.ring,ht,!0),Qt.fillStyle="#bcbcaf",Qt.fill(),re(Pt,l.ring,jt,!0),Pt.fill(),Pt.lineWidth=3,Pt.stroke();for(let l of e.roads)re(Pt,l.pts,jt),Pt.lineWidth=Math.max(2,(l.width+7)/n*1024),Pt.stroke();for(let l of e.water)re(Qt,l.pts,ht),Qt.strokeStyle="#4a9fd0",Qt.lineWidth=l.kind==="river"?3:1,Qt.stroke(),re(Pt,l.pts,jt),Pt.lineWidth=5,Pt.stroke();let Ge=Pt.getImageData(0,0,1024,1024).data,ze=(l,g)=>{let[v,S]=jt(l,g).map(Math.floor);return v<0||S<0||v>=1024||S>=1024||Ge[(S*1024+v)*4+3]>0},sn=ir?2048:4096,mn=document.createElement("canvas");mn.width=mn.height=sn;let dn=mn.getContext("2d"),Cn=new is(mn);Cn.flipY=!1,Cn.generateMipmaps=!1,Cn.minFilter=Cn.magFilter=ys;let An=new is(ye);An.colorSpace=On,An.anisotropy=x.capabilities.getMaxAnisotropy();let Gn=new ns(n,s,r-1,r-1).rotateX(-Math.PI/2);for(let l=0;l<c.length;l++)Gn.attributes.position.setY(l,c[l]);Gn.computeVertexNormals();let li=new $e(Gn,Mt("#ffffff",{map:An}));li.receiveShadow=!0,Tt.add(li),_&&Tt.add(Kg(_,Wd,n,s,Mt("#ffffff",{map:An})));let ss={o:new Fn(0,0,1,0),s:new Fn(1,0,1,0)},rs=_?{o:new Fn(..._.origin,_.fz,-_.fx),s:new Fn(-18,18,-14,14)}:{o:new Fn(0,0,1,0),s:new Fn(1,0,1,0)},Un=(l,g)=>{let v=ss.o,S=ss.s,A=l-v.x,I=g-v.y,N=A*v.z+I*v.w,W=A*v.w-I*v.z;return N>S.x-3&&N<S.y+3&&W>S.z-3&&W<S.w+3};{let l=document.createElement("canvas");l.width=l.height=256;let g=l.getContext("2d"),v=g.createImageData(256,256),S=Ii(7),A=(U,J)=>{let q=new Float32Array((U+1)*(U+1)),k=Ii(J);for(let K=0;K<q.length;K++)q[K]=k();return(K,tt)=>{let lt=K*U,gt=tt*U,Bt=Math.floor(lt),mt=Math.floor(gt),Yt=lt-Bt,$t=gt-mt,wt=at=>at*at*(3-2*at),F=(at,bt)=>q[bt%U*(U+1)+at%U];return(F(Bt,mt)*(1-wt(Yt))+F(Bt+1,mt)*wt(Yt))*(1-wt($t))+(F(Bt,mt+1)*(1-wt(Yt))+F(Bt+1,mt+1)*wt(Yt))*wt($t)}},I=A(64,11),N=A(16,12),W=A(8,13);for(let U=0;U<256;U++)for(let J=0;J<256;J++){let q=J/256,k=U/256,K=(U*256+J)*4,tt=.55*I(q,k)+.45*S();v.data[K]=tt*255,v.data[K+1]=(.6*N(q,k)+.4*W(q,k))*255,v.data[K+2]=128,v.data[K+3]=255}g.putImageData(v,0,0);let H=new is(l);H.wrapS=H.wrapT=ao,H.anisotropy=8,li.material.onBeforeCompile=U=>{U.uniforms.detailMap={value:H},U.uniforms.roadMask={value:Cn},U.uniforms.terrainWD={value:new ge(n,s)},U.uniforms.cutO={value:ss.o},U.uniforms.cutS={value:ss.s},U.uniforms.checkpointO={value:rs.o},U.uniforms.checkpointS={value:rs.s},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vDetailPos=(modelMatrix*vec4(transformed,1.0)).xyz;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;uniform sampler2D detailMap;uniform vec4 cutO;uniform vec4 cutS;uniform sampler2D roadMask;uniform vec2 terrainWD;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(texture2D(roadMask,vDetailPos.xz/terrainWD+.5).r>.5)discard;
{vec2 dq=vDetailPos.xz-cutO.xy;float cu=dot(dq,cutO.zw),cv=dot(dq,vec2(cutO.w,-cutO.z));if(cu>cutS.x&&cu<cutS.y&&cv>cutS.z&&cv<cutS.w)discard;}`).replace("#include <map_fragment>",`#include <map_fragment>
{float near=smoothstep(1600.0,150.0,length(vDetailPos-cameraPosition));float fine=texture2D(detailMap,vDetailPos.xz/7.0).r;float mid=texture2D(detailMap,vDetailPos.xz/61.0).g;diffuseColor.rgb*=mix(1.0,0.74+0.38*fine+0.22*(mid-0.5),near);}`);let J=U.fragmentShader;U.fragmentShader=J.replace("uniform vec4 cutS;","uniform vec4 cutS;uniform vec4 checkpointO;uniform vec4 checkpointS;").replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{vec2 dq=vDetailPos.xz-checkpointO.xy;float cu=dot(dq,checkpointO.zw),cv=dot(dq,vec2(-checkpointO.w,checkpointO.z));if(cu>checkpointS.x&&cu<checkpointS.y&&cv>checkpointS.z&&cv<checkpointS.w)discard;}`),qa?.terrainShader(U,d,u)},li.material.needsUpdate=!0}let En=new Ht,$i=[];for(let l=0;l<r;l++)$i.push([l,0]);for(let l=1;l<r;l++)$i.push([r-1,l]);for(let l=r-2;l>=0;l--)$i.push([l,r-1]);for(let l=r-2;l>=0;l--)$i.push([0,l]);for(let l=1;l<$i.length;l++){let[g,v]=$i[l-1],[S,A]=$i[l],I=-n/2+g*n/(r-1),N=-s/2+v*s/(r-1),W=-n/2+S*n/(r-1),H=-s/2+A*s/(r-1);En.quad([I,c[v*r+g],N],[W,c[A*r+S],H],[W,d-90,H],[I,d-90,N],"#8f8974")}{let l=En.mesh(Mt("#ffffff",{vertexColors:!0,side:pn}),Tt),g=l.geometry.attributes.position,v=l.geometry.attributes.color,S=He("#6c6f5c"),A=He("#f3d6b2"),I=new on;for(let N=0;N<g.count;N++)I.copy(S).lerp(A,g.getY(N)<d-80?1:0),v.setXYZ(N,I.r,I.g,I.b);l.castShadow=l.receiveShadow=!1}qt("#load-text").textContent="\u6309\u771F\u5B9E\u8F6E\u5ED3\u91CD\u5EFA\u5C4B\u9876\u3001\u7A97\u6237\u548C\u6CBF\u8857\u7ACB\u9762",await h1();function z(l){let g=document.createElement("canvas");g.width=g.height=256;let v=g.getContext("2d");v.fillStyle=l==="roof"?"#e4e2da":"#e6e3d9",v.fillRect(0,0,256,256);let S=Ii(l==="roof"?44:98);for(let I=0;I<3500;I++)v.fillStyle=`rgba(${S()>.5?"255,255,255":"50,55,44"},${S()*.07})`,v.fillRect(S()*256,S()*256,1+S()*3,1+S()*2);if(l==="roof"){for(let I=0;I<256;I+=12)v.fillStyle="#e3dfd540",v.fillRect(I,0,3,256),v.fillStyle="#222c2c2c",v.fillRect(I+8,0,2,256);for(let I=0;I<256;I+=20)v.fillStyle="#23333122",v.fillRect(0,I,256,1)}let A=new is(g);return A.wrapS=A.wrapT=ao,A.colorSpace=On,A.anisotropy=8,A}let vt={"#6A6F72":"#7b8da2","#8A4B35":"#a9483a","#B4623F":"#c9603d","#D9A93A":"#f6c02c","#7A2E26":"#b63a2a","#8C6A3E":"#b98a45","#3D4141":"#6f7f92","#C0582E":"#dc6435"},Ft={"#F0EEE8":"#fbf4e6","#D8D6CF":"#e6dece","#EAEAE6":"#f5efe2","#D8A035":"#f2b33a","#E4D9C4":"#f3e3c0"},Vt=z("roof"),Nt=z("wall"),Oe=new Ht,Xe=new Ht,rn=new Ht,an=new Ht,fn=new Ht,hn=[],ln=[],kn=[],Si=[],ci="overture-6eed6b02-0a6b-40b7-9326-5247a9383063",ds=new Set([609757872,609561169,e.buildings.find(l=>l.id===ci)?.osmId,609909704,609909706]);for(let l of e.areas)for(let g of l.frame?.replaces||[])ds.add(e.buildings.find(v=>v.id===g)?.osmId);let ni=["#D9A93A","#7A2E26","#C0582E"],yn=e.buildings.filter(l=>l.style==="temple"&&l.area>=240&&(ni.includes(l.roofColor)||l.osmId===609990009));for(let l of yn)ds.add(l.osmId);let sr=cm,Wn=new Set(Object.values(sr));for(let l of Wn)ds.add(l);let ps=[],qo=[],Ws=(l,g)=>{let v=new on(l);return v.offsetHSL(0,0,g),"#"+v.getHexString()};for(let l=0;l<e.buildings.length;l++){let de=function(Dt){let Xt=-(Dt[0]-$t)*Yt+(Dt[1]-wt)*mt;return S+at*oi(1-Math.abs(Xt)/F,0,1)},g=e.buildings[l];if(ds.has(g.osmId))continue;let v=g.ring,S=g.base+g.wallHeight,A=Ii(g.osmId),I=A(),N=g.style==="temple",W=Ft[g.wallColor]||g.wallColor||(g.precinct==="\u767E\u5C81\u5BAB"?"#e8dfc2":g.kind==="temple"?g.roofColor==="gold"?"#cdb787":"#e6dbc1":"#ebe6d9"),H=vt[g.roofColor]||(g.roofColor?.startsWith("#")?g.roofColor:g.roofColor==="gold"?"#c1a14e":"#5b6062"),U=Ws(H,(I-.5)*.06),J=g.levels||2,q=(g.wallHeight-.35)/J,k=!!g.lattice,K=(g.eave??.5)*1.6,tt=k?"#2f2721":"#56676a",lt=k?"#3a3029":"#687675",gt=0;v.forEach((Dt,Xt)=>{let be=v[(Xt+1)%v.length];gt+=Dt[0]*be[1]-be[0]*Dt[1]});let Bt=new Set(g.partyEdges||[]);for(let Dt=0;Dt<v.length;Dt++){let en=function(zn,Xn,Tn,bs,os,Zn,ia=.035,ul=null,mc=!1){let sa=Xt[0]+ve*Xn+nt*ia,Ni=Xt[1]+oe*Xn+Gt*ia,ji=bs/2,as=mc?Fe:ve,Er=mc?Qe:oe;zn.quad([sa-as*ji,Tn,Ni-Er*ji],[sa+as*ji,Tn,Ni+Er*ji],[sa+as*ji,Tn+os,Ni+Er*ji],[sa-as*ji,Tn+os,Ni-Er*ji],Zn,ul)},Xt=v[Dt],be=v[(Dt+1)%v.length],Ee=Math.hypot(be[0]-Xt[0],be[1]-Xt[1]);if(Ee<.1)continue;let j=Math.min(g.base,f(...Xt)-.12),Rt=Math.min(g.base,f(...be)-.12),Ct=N?g.base+.5:Math.min(g.base+.5,j+1.2),zt=N?g.base+.5:Math.min(g.base+.5,Rt+1.2);if(Oe.quad([Xt[0],Ct,Xt[1]],[be[0],zt,be[1]],[be[0],S,be[1]],[Xt[0],S,Xt[1]],W,[[0,Ct/8],[Ee/8,zt/8],[Ee/8,S/8],[0,S/8]],l),(Ct-j>.25||zt-Rt>.25)&&rn.quad([Xt[0],j,Xt[1]],[be[0],Rt,be[1]],[be[0],zt,be[1]],[Xt[0],Ct,Xt[1]],"#9c9a93",null,l),Bt.has(Dt))continue;let nt=(gt>0?1:-1)*(be[1]-Xt[1])/Ee,Gt=(gt>0?-1:1)*(be[0]-Xt[0])/Ee,ve=(be[0]-Xt[0])/Ee,oe=(be[1]-Xt[1])/Ee,Fe=Gt,Qe=-nt,fr=Dt===g.front&&g.frontDist!=null&&g.frontDist<14,Ns=g.shopfront&&fr&&Ee>2.4;if(Ee>2.4){let zn=Math.max(1,Math.floor(Ee/(N?3.1:3.3))),Xn=N?0:-Math.floor((g.base+.35-Math.min(Ct,zt))/q);for(let Tn=Xn;Tn<J;Tn++)if(!(Tn===0&&Ns))for(let bs=0;bs<zn;bs++){if(Dt!==g.front||Tn!==J-1||bs%2)continue;let os=(bs+.5)*Ee/zn,Zn=g.base+.35+Tn*q+(Tn===0?.95:.8),ia=Math.min(1.75,q*.54),ul=N?1.3:k?1.1:1.4;Tn<0&&Zn<Ct+(zt-Ct)*os/Ee+.35||en(an,os,Zn,ul,ia,(bs+Tn)%3?tt:lt,.055)}if(Dt===g.front&&!Ns&&!N&&Ee>3&&(en(an,Ee/2,g.base+.33,1.3,2.35,"#3a342d",.07),g.lanterns))for(let Tn of[-1.15,1.15])ps.push([Xt[0]+ve*(Ee/2+Tn)+nt*.45,g.base+2.45,Xt[1]+oe*(Ee/2+Tn)+Gt*.45])}if(Ns){let zn=Math.max(1,Math.floor(Ee/3.2)),Xn=Ee/zn;for(let Tn=0;Tn<zn;Tn++){let bs=(Tn+.5)*Xn;en(an,bs,g.base+.42,Xn-.42,2.3,Tn%2?"#2b2622":"#322b25",.06),g.lanterns&&Tn<4&&ps.push([Xt[0]+ve*(bs-Xn/2+.3)+nt*.62,g.base+2.55,Xt[1]+oe*(bs-Xn/2+.3)+Gt*.62])}en(fn,Ee/2,g.base+2.78,Ee-.1,.42,g.style==="oldStreet"?"#7b2d22":"#6d5a45",.07)}}let[mt,Yt]=g.axis,[$t,wt]=g.rectCenter,F=Math.max(.8,g.depth/2),at=g.roofRise;if([541482372,538484526,538484527,538484528,609990014,609990009].includes(g.osmId))continue;let st=(Dt,Xt)=>[Dt/6,Xt/6],_t=g.area/Math.max(1,g.width*g.depth),ft=g.partyGable?.12:K,rt=g.partyEave?Math.min(K,.15):K;if(g.hip&&_t>.82){let Dt=g.width/2+ft,Xt=g.depth/2+rt,be=S-at*rt/F,Ee=Math.max(0,g.width/2-g.depth/2),j=(oe,Fe,Qe)=>[$t+mt*oe-Yt*Fe,Qe,wt+Yt*oe+mt*Fe],Rt=j(-Dt,-Xt,be),Ct=j(Dt,-Xt,be),zt=j(Dt,Xt,be),nt=j(-Dt,Xt,be),Gt=j(-Ee,0,S+at),ve=j(Ee,0,S+at);Xe.quad(Rt,Ct,ve,Gt,U,[st(-Dt,-Xt),st(Dt,-Xt),st(Ee,0),st(-Ee,0)],l),Xe.quad(zt,nt,Gt,ve,U,[st(Dt,Xt),st(-Dt,Xt),st(-Ee,0),st(Ee,0)],l),Xe.tri(Ct,zt,ve,Ws(H,-.03),[st(Dt,-Xt),st(Dt,Xt),st(Ee,0)],l),Xe.tri(nt,Rt,Gt,Ws(H,-.03),[st(-Dt,Xt),st(-Dt,-Xt),st(-Ee,0)],l);for(let[oe,Fe]of[[Rt,Ct],[Ct,zt],[zt,nt],[nt,Rt],[Gt,ve],[Rt,Gt],[Ct,ve],[zt,ve],[nt,Gt]])hn.push(...oe,...Fe);continue}let Lt=g.horseHead?1:1+2*ft/Math.max(2,g.width),De=1+2*rt/Math.max(2,g.depth),Ot=Dt=>{let Xt=(Dt[0]-$t)*mt+(Dt[1]-wt)*Yt,be=-(Dt[0]-$t)*Yt+(Dt[1]-wt)*mt,Ee=Xt*Lt,j=be*De;return[$t+mt*Ee-Yt*j,S+at*(1-Math.abs(j)/F),wt+Yt*Ee+mt*j,Ee,j]};for(let Dt=0;Dt<v.length;Dt++){let Xt=v[Dt],be=v[(Dt+1)%v.length],Ee=-(Xt[0]-$t)*Yt+(Xt[1]-wt)*mt,j=-(be[0]-$t)*Yt+(be[1]-wt)*mt,Rt=Math.hypot(be[0]-Xt[0],be[1]-Xt[1]),Ct=Ee*j<0;if(Ct&&g.horseHead&&Rt>4){let nt=Rt>9?5:3,Gt=nt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let ve=0;ve<nt;ve++){let oe=ve/nt,Fe=(ve+1)/nt,Qe=[Xt[0]+(be[0]-Xt[0])*oe,Xt[1]+(be[1]-Xt[1])*oe],en=[Xt[0]+(be[0]-Xt[0])*Fe,Xt[1]+(be[1]-Xt[1])*Fe],fr=S+(at+.95)*Gt[ve]+.25,Ns=Math.max(de(Qe),de(en))+.45,zn=Math.max(fr,Ns);Oe.quad([Qe[0],S,Qe[1]],[en[0],S,en[1]],[en[0],zn,en[1]],[Qe[0],zn,Qe[1]],W,null,l);let Xn=-(be[1]-Xt[1])/Rt*.3,Tn=(be[0]-Xt[0])/Rt*.3;fn.quad([Qe[0]-Xn,zn-.04,Qe[1]-Tn],[en[0]-Xn,zn-.04,en[1]-Tn],[en[0],zn+.2,en[1]],[Qe[0],zn+.2,Qe[1]],"#3e4144"),fn.quad([Qe[0],zn+.2,Qe[1]],[en[0],zn+.2,en[1]],[en[0]+Xn,zn-.04,en[1]+Tn],[Qe[0]+Xn,zn-.04,Qe[1]+Tn],"#3e4144")}continue}let zt=[Xt];if(Ct){let nt=Ee/(Ee-j);zt.push([Xt[0]+(be[0]-Xt[0])*nt,Xt[1]+(be[1]-Xt[1])*nt])}zt.push(be);for(let nt=1;nt<zt.length;nt++){let Gt=zt[nt-1],ve=zt[nt];Oe.quad([Gt[0],S,Gt[1]],[ve[0],S,ve[1]],[ve[0],de(ve),ve[1]],[Gt[0],de(Gt),Gt[1]],W,null,l)}}for(let Dt of g.roofTriangles){let Xt=Dt.map(Ot);Xe.tri(...Xt.map(be=>be.slice(0,3)),U,Xt.map(be=>st(be[3],be[4])),l)}for(let Dt=0;Dt<v.length;Dt++){let Xt=Ot(v[Dt]),be=Ot(v[(Dt+1)%v.length]);hn.push(Xt[0],Xt[1]+.06,Xt[2],be[0],be[1]+.06,be[2])}}let Ya=Oe.mesh(Mt("#ffffff",{vertexColors:!0,map:Nt,side:pn}),Jt),Di=Xe.mesh(Mt("#ffffff",{vertexColors:!0,map:Vt,side:pn}),Jt);if(kn.push(rn.mesh(Mt("#ffffff",{vertexColors:!0,side:pn}),Jt)),Si.push(an.mesh(Mt("#ffffff",{vertexColors:!0,roughness:.4,metalness:.05,side:pn}),Jt)),fn.mesh(Mt("#ffffff",{vertexColors:!0,side:pn}),Jt),kn.push(Ya,Di),ps.length){let l=Se=new Nr(Ae(Fr[ai].hiShapes).lantern,X({color:"#c8261c",emissive:"#8a1208",emissiveIntensity:.55,roughness:.5}),ps.length),g=new yi;ps.forEach((v,S)=>{g.position.set(...v),g.scale.set(1,1.25,1),g.updateMatrix(),l.setMatrixAt(S,g.matrix)}),Jt.add(l),Si.push(l)}if(qo.length){let l=new Nr(new bi(.8,.55,.3),Mt("#d8d8d2",{roughness:.6}),qo.length),g=new yi;qo.forEach((v,S)=>{g.position.set(v[0],v[1],v[2]),g.rotation.set(0,v[3],0),g.updateMatrix(),l.setMatrixAt(S,g.matrix)}),Jt.add(l)}let rr=new wn;rr.setAttribute("position",new Ke(hn,3)),Jt.add(new Do(rr,new lo({color:"#2b2420",transparent:!0,opacity:.9})));function ms(l,g,v,S,A,I,N,W=_e,{hip:H=!1,upturn:U=!1}={}){let J=new Ht,q=A/2,k=I/2,K=H?Math.max(1,q-k*.8):q,tt=[g-q,v+(U?.6:0),S-k],lt=[g+q,v+(U?.6:0),S-k],gt=[g+q,v+(U?.6:0),S+k],Bt=[g-q,v+(U?.6:0),S+k],mt=[g-K,v+N,S],Yt=[g+K,v+N,S];J.quad(tt,lt,Yt,mt,"#ffffff"),J.quad(Bt,mt,Yt,gt,"#ffffff"),J.tri(tt,mt,Bt,"#ffffff"),J.tri(lt,gt,Yt,"#ffffff");let $t=W.clone();if($t.map=Vt,$t.side=pn,J.mesh($t,l),me(l,[mt,Yt],W===dt?"#ba9144":"#5b6459"),U)for(let[wt,F,at,bt]of[[g-q,S-k,-1,-1],[g+q,S-k,1,-1],[g-q,S+k,-1,1],[g+q,S+k,1,1]])me(l,[[wt-at*3,v+.03,F-bt*1.8],[wt,v+.6,F],[wt+at*.65,v+1.05,F+bt*.5]],"#71694c")}function di(l,g,v){let S=new Rn;return S.position.set(l,f(l,g),g),S.userData.landmark=v,S.userData.placeId=gl(v),Jt.add(S),ln.push(S),S}function Sr(l,g,v,S){let A=Math.atan2(v,S),I=Math.cos(A),N=Math.sin(A);return{rot:A,wp:(W,H)=>[l+W*I+H*N,g-W*N+H*I]}}function vn(l,g,v,S,A,I,N,W){let H=(k,K,tt)=>[[0,0],[k/8,0],[k/8,tt/8],[0,tt/8]],U=A-S,J=v-g,q=N-I;l.quad([g,S,N],[v,S,N],[v,A,N],[g,A,N],W,H(J,0,U)),l.quad([v,S,I],[g,S,I],[g,A,I],[v,A,I],W,H(J,0,U)),l.quad([v,S,N],[v,S,I],[v,A,I],[v,A,N],W,H(q,0,U)),l.quad([g,S,I],[g,S,N],[g,A,N],[g,A,I],W,H(q,0,U)),l.quad([g,A,N],[v,A,N],[v,A,I],[g,A,I],W,[[g/8,N/8],[v/8,N/8],[v/8,I/8],[g/8,I/8]])}let Ls=new Map;{let l=e.buildings.find(g=>g.name==="\u5316\u57CE\u5BFA");if(l){let[g,v]=l.rectCenter,{rot:S,wp:A}=Sr(g,v,-l.axis[0],-l.axis[1]),I=l.depth/2,N=l.width/2,W=l.width/58.75,H=di(g,v,"\u5316\u57CE\u5BFA");H.rotation.y=S;let U=H.position.y,J=Ft[l.wallColor]||l.wallColor||"#fbf4e6",q=vt[l.roofColor]||l.roofColor||"#7b8da2",k="#3e4144",K="#4a4f50",tt=new Ht,lt=new Ht,gt=new Ht,Bt=(bt,st,_t)=>{let ft=_t===Math.max?-1e9:1e9;for(let rt=0;rt<=4;rt++)for(let Lt=-2;Lt<=2;Lt++)ft=_t(ft,f(...A(Lt*I/2,bt+(st-bt)*rt/4)));return ft-U},mt=[{name:"\u7075\u5B98\u6BBF",hall:8,court:3.75,doc:3.7,h:6,rise:2.4,wing:2.6},{name:"\u5929\u738B\u6BBF",hall:9.5,court:4.5,doc:5.2,h:6.4,rise:2.85,wing:2.6},{name:"\u5927\u96C4\u5B9D\u6BBF",hall:11.5,court:7.5,doc:6.4,h:8,rise:3.45,wing:3},{name:"\u85CF\u7ECF\u697C",hall:14,court:0,doc:9.1,h:10.5,rise:4.2}],Yt=f(...A(0,N+6))-U,$t=N,wt=-1e9;for(let bt of mt){bt.front=$t,bt.hallBack=$t-bt.hall*W,bt.back=bt.hallBack-bt.court*W,$t=bt.back,bt.y=Math.max(Yt+bt.doc,Bt(bt.back,bt.front,Math.max)+.3,wt),wt=bt.y;let st=Bt(bt.back,bt.front,Math.min)-1.2;vn(gt,-I,I,st,bt.y,bt.back,bt.front,"#b9b7a4")}let F=.8;for(let[bt,st]of mt.entries()){let _t=st.hallBack,ft=st.front,rt=(_t+ft)/2,Lt=(ft-_t)/2,De=st.y+st.h,Ot=De+st.rise,de=De-st.rise*F/Lt,Dt=Math.hypot(Lt+F,Ot-de);vn(tt,-I,I,st.y,De,_t,ft,J);for(let j of[-1,1])tt.tri([j*I,De,_t],[j*I,De,ft],[j*I,Ot,rt],J,[[0,0],[Lt/4,0],[Lt/8,st.rise/8]]);lt.quad([-I,de,ft+F],[I,de,ft+F],[I,Ot,rt],[-I,Ot,rt],q,[[-I/6,0],[I/6,0],[I/6,Dt/6],[-I/6,Dt/6]]),lt.quad([I,de,_t-F],[-I,de,_t-F],[-I,Ot,rt],[I,Ot,rt],q,[[I/6,0],[-I/6,0],[-I/6,Dt/6],[I/6,Dt/6]]),vn(gt,-I,I,Ot-.12,Ot+.32,rt-.22,rt+.22,K);let Xt=st.hall>9?5:3,be=Xt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let j of[-1,1])for(let Rt=0;Rt<Xt;Rt++){let Ct=_t+(ft-_t)*Rt/Xt,zt=_t+(ft-_t)*(Rt+1)/Xt,nt=De+(st.rise+.95)*be[Rt]+.3,Gt=j*I-j*.36,ve=j*I+j*.06,oe=j*I-j*.48,Fe=j*I+j*.18;vn(tt,Math.min(Gt,ve),Math.max(Gt,ve),De,nt,Ct,zt,J),vn(gt,Math.min(oe,Fe),Math.max(oe,Fe),nt,nt+.2,Ct-.06,zt+.06,k)}let Ee=ft+.06;if(bt===0){for(let j of[-I*.46,0,I*.46]){let Rt=j?2.6:3.3,Ct=j?3.7:4.5,zt=new Or;zt.moveTo(-Rt/2,0),zt.lineTo(Rt/2,0),zt.lineTo(Rt/2,Ct-Rt/2),zt.absarc(0,Ct-Rt/2,Rt/2,0,Math.PI,!1),zt.lineTo(-Rt/2,0);let nt=new $e(new Hl(zt,14),D);nt.position.set(j,st.y+.02,Ee),H.add(nt)}vn(gt,-2.2,2.2,st.y+4.9,st.y+5.7,Ee,Ee+.12,"#2b2622");for(let j of[-I*.7,-I*.23,I*.23,I*.7]){let Rt=new $e(new Wi(.42,10,7),ue);Rt.position.set(j,De-.75,ft+.55),Rt.scale.y=1.22,H.add(Rt)}}else if(bt===1){vn(gt,-1.8,1.8,st.y,st.y+3.4,Ee-.02,Ee+.06,"#3a2a1f");for(let j of[-1,1])vn(gt,j*5.2-1.1,j*5.2+1.1,st.y+1.4,st.y+3.2,Ee-.02,Ee+.05,"#3a3029")}else if(bt===2){for(let Rt=0;Rt<=5;Rt++){let Ct=-I+1.2+Rt*(2*I-2.4)/5;Ve(H,Ct,st.y,ft+.42,.2,st.h-.1,ue)}for(let Rt=0;Rt<5;Rt++){let Ct=-I+1.2+(Rt+.5)*(2*I-2.4)/5,zt=(2*I-2.4)/5-.5;vn(gt,Ct-zt/2,Ct+zt/2,st.y+.2,st.y+st.h*.72,Ee-.02,Ee+.05,"#8a3a2a");for(let nt=1;nt<4;nt++)vn(gt,Ct-zt/2,Ct+zt/2,st.y+.2+nt*st.h*.18-.04,st.y+.2+nt*st.h*.18+.04,Ee,Ee+.08,"#4a2a20")}vn(gt,-2,2,De-1.3,De-.5,Ee+.05,Ee+.14,"#2b2622")}else{for(let j of[ft+.05,_t-.05])for(let Rt=0;Rt<3;Rt++)for(let Ct=0;Ct<5;Ct++){let zt=-I+(Ct+.5)*2*I/5,nt=st.y+.9+Rt*3.3;vn(gt,zt-.85,zt+.85,nt,nt+1.7,j-.03,j+.03,"#3a2a1f"),vn(gt,zt-.04,zt+.04,nt,nt+1.7,j-.05,j+.05,"#5a4633")}for(let j=1;j<3;j++)vn(gt,-I,I,st.y+j*3.3+.2,st.y+j*3.3+.38,ft,ft+.45,"#5a4633")}if(st.court>0){let j=st.back,Rt=st.hallBack,Ct=st.wing;for(let oe of[-1,1]){let Fe=oe*I,Qe=oe*(I-Ct),en=bt===2?3.2:3.6,fr=st.y+en+1.1,Ns=st.y+en-.1;vn(tt,Math.min(Fe,Qe),Math.max(Fe,Qe),st.y,st.y+en,j+.02,Rt-.02,J),vn(tt,Math.min(Fe,Fe-oe*.3),Math.max(Fe,Fe-oe*.3),st.y+en,fr,j+.02,Rt-.02,J),lt.quad([Fe,fr,j],[Fe,fr,Rt],[Qe-oe*.6,Ns,Rt],[Qe-oe*.6,Ns,j],q,[[j/6,0],[Rt/6,0],[Rt/6,(Ct+.6)/6],[j/6,(Ct+.6)/6]]);let zn=Qe-oe*.05;if(bt===2)for(let Xn=0;Xn<4;Xn++){let Tn=j+(Rt-j)*(Xn+.5)/4;vn(gt,Math.min(zn,zn-oe*.18),Math.max(zn,zn-oe*.18),st.y+.3,st.y+2.3,Tn-.55,Tn+.55,"#77736a")}else for(let Xn=0;Xn<2;Xn++){let Tn=j+(Rt-j)*(Xn+.5)/2;vn(gt,Math.min(zn,zn-oe*.06),Math.max(zn,zn-oe*.06),st.y+1,st.y+2.6,Tn-.7,Tn+.7,"#3a3029")}}let zt=mt[bt+1],nt=zt.y-st.y,Gt=Math.max(1,Math.ceil(nt/.18)),ve=Math.min(.32,(Rt-j)*.7/Gt);for(let oe=0;oe<Gt;oe++)vn(gt,-3,3,st.y-.05,zt.y-oe*nt/Gt,j+oe*ve,j+(oe+1)*ve,"#c2bfb0")}}{let bt=mt[0],st=f(...A(0,N+3))-U,_t=bt.y-st;if(_t>.25){let ft=Math.ceil(_t/.17),rt=.33;for(let Lt=0;Lt<ft;Lt++)vn(gt,-4.5,4.5,Math.min(st,Yt)-1,bt.y-(Lt+1)*_t/ft,N+Lt*rt,N+(Lt+1)*rt,"#c2bfb0");for(let Lt of[-1,1])vn(gt,Lt*5.4-.5,Lt*5.4+.5,st,st+.7,N+ft*rt-1.1,N+ft*rt-.1,"#9f9d92"),vn(gt,Lt*5.4-.35,Lt*5.4+.35,st+.7,st+1.8,N+ft*rt-.95,N+ft*rt-.25,"#9f9d92")}}tt.mesh(Mt("#ffffff",{vertexColors:!0,map:Nt,side:pn}),H),lt.mesh(Mt("#ffffff",{vertexColors:!0,map:Vt,side:pn}),H),gt.mesh(Mt("#ffffff",{vertexColors:!0,side:pn}),H),Ls.set("\u5316\u57CE\u5BFA",U+mt[2].y+mt[2].h+mt[2].rise);let at=e.places.find(bt=>bt.n==="\u5316\u57CE\u5BFA");at&&(at.modelNote="\u6A21\u578B\u6309 OpenStreetMap \u5B9E\u6D4B\u5360\u5730\uFF08\u7EA6 59 \xD7 20 \u7C73\uFF0C\u8F74\u7EBF\u671D\u5411\u653E\u751F\u6C60\uFF09\u590D\u539F\u56DB\u8FDB\u9662\u843D\uFF1A\u7075\u5B98\u6BBF\u3001\u5929\u738B\u6BBF\u3001\u5927\u96C4\u5B9D\u6BBF\u3001\u85CF\u7ECF\u697C\uFF0C\u8FDB\u6DF1\u6309\u5B98\u65B9\u89C4\u5212\u6BD4\u4F8B\u7F29\u653E\uFF0C\u53F0\u57FA\u9010\u8FDB\u5347\u9AD8 3.7 / 1.5 / \u7EA6 1.2 / 2.7 \u7C73\uFF1B\u7B2C\u4E09\u3001\u56DB\u8FDB\u4E4B\u95F4\u4E3A\u7891\u5ECA\u9662\u3002\u5355\u4F53\u7ACB\u9762\u4E0E\u7EC6\u90E8\u4E3A\u8FD1\u4F3C\u3002")}}{let l=e.buildings.find(v=>v.id===ci),g=e.places.find(v=>v.n==="\u8089\u8EAB\u5B9D\u6BBF");if(l&&g){let[v,S]=l.rectCenter,{rot:A,wp:I}=Sr(v,S,-l.axis[0],-l.axis[1]),N=l.depth,W=l.width,H=di(v,S,"\u8089\u8EAB\u5B9D\u6BBF");H.rotation.y=A;let U=H.position.y,J=Mt("#55606a",{roughness:.7,metalness:.25}),q=-1e9,k=1e9;for(let $t=-2;$t<=2;$t++)for(let wt=-2;wt<=2;wt++){let F=f(...I($t*N/4,wt*W/4));q=Math.max(q,F),k=Math.min(k,F)}let K=q-U+.9,tt=N-3.6,lt=W-3.6;ae(H,0,k-U-1,0,N+1.2,K-(k-U-1),W+1.2,O),ae(H,0,K,0,tt,6.2,lt,ue),ms(H,0,K+6.2,0,N+1.2,W+1.2,2.4,J,{hip:!0,upturn:!0}),ae(H,0,K+6.2,0,tt*.72,4.6,lt*.72,ue),ms(H,0,K+10.8,0,tt*.72+2.6,lt*.72+2.6,3.6,J,{hip:!0,upturn:!0});let gt=[...Array(6)].map(($t,wt)=>-(N/2-.45)+wt*(N-.9)/5),Bt=[1,2,3,4].map($t=>-(W/2-.45)+$t*(W-.9)/5);for(let $t of[-1,1]){for(let wt of gt)Ve(H,wt,K,$t*(W/2-.45),.22,6.2,O);for(let wt of Bt)Ve(H,$t*(N/2-.45),K,wt,.22,6.2,O)}for(let $t of[-tt/3,0,tt/3])ae(H,$t,K+.1,lt/2+.02,tt/3-.5,4.3,.1,D);ae(H,0,K+4.8,lt/2+.08,2.6,.8,.12,dt);let mt=f(...I(0,W/2+2.5))-U,Yt=K-mt;if(Yt>.2){let $t=Math.ceil(Yt/.17);for(let wt=0;wt<$t;wt++)ae(H,0,mt-.6,W/2+.6+wt*.32+.16,6,K-(wt+1)*Yt/$t-(mt-.6),.32,O)}Ls.set("\u8089\u8EAB\u5B9D\u6BBF",U+K+14.4),g.modelNote="\u6309\u5B98\u65B9\u63CF\u8FF0\u590D\u539F\u5317\u5411\u5165\u53E3\u3001\u7EA2\u5899\u3001\u6DF1\u8272\u94C1\u74E6\u91CD\u6A90\u6B47\u5C71\u3001\u7EA6 15 \u7C73\u6BBF\u9AD8\u4E0E 20 \u6839\u5916\u56F4\u77F3\u67F1\uFF1B\u4E3B\u6BBF\u843D\u5728\u5730\u56FE\u70B9\u4F4D\u5904\u7684\u5F71\u50CF\u8BC6\u522B\u8F6E\u5ED3\u4E0A\uFF0C\u4E24\u4FA7\u9EC4\u5899\u914D\u6BBF\u6309\u5404\u81EA\u8F6E\u5ED3\u5EFA\u6A21\u3002\u6BBF\u4F53\u6BD4\u4F8B\u4E0E\u53F0\u9636\u4E3A\u8FD1\u4F3C\u3002"}}function pi(l,g,v,{repeat:S=!1}={}){let A=document.createElement("canvas");A.width=l,A.height=g,v(A.getContext("2d"),l,g);let I=new is(A);return I.colorSpace=On,I.anisotropy=8,S&&(I.wrapS=I.wrapT=ao),I}function Is(l,g,v,S,A,I,N,{back:W=!1,emissive:H=0}={}){let U=new $e(new ns(A,I),X({map:N,roughness:.6,emissive:H?"#ffffff":"#000000",emissiveMap:H?N:null,emissiveIntensity:H}));return U.position.set(g,v+I/2,S),W&&(U.rotation.y=Math.PI),l.add(U),U}let lh='"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';function Wd(l,g){let v=oi((l+n/2)/n*(r-1),0,r-1.001),S=oi((g+s/2)/s*(r-1),0,r-1.001),A=v|0,I=S|0,N=v-A,W=S-I,H=c[I*r+A],U=c[I*r+A+1],J=c[(I+1)*r+A],q=c[(I+1)*r+A+1];return N+W<=1?H+N*(U-H)+W*(J-H):q+(1-N)*(J-q)+(1-W)*(U-q)}function ui(l,g){let v=Wd(l,g);return _?_.height(l,g,v):v}function Xd(l,g,v,S,A=3.5,I=[]){let N=tr.triangulateShape(g.map(U=>new ge(U[0],U[1])),I.map(U=>U.map(J=>new ge(J[0],J[1])))),W=g.concat(...I),H=(U,J,q)=>{if(Math.max(Math.hypot(U[0]-J[0],U[1]-J[1]),Math.hypot(J[0]-q[0],J[1]-q[1]),Math.hypot(q[0]-U[0],q[1]-U[1]))>A){let K=(Bt,mt)=>[(Bt[0]+mt[0])/2,(Bt[1]+mt[1])/2],tt=K(U,J),lt=K(J,q),gt=K(q,U);H(U,tt,gt),H(tt,J,lt),H(gt,lt,q),H(tt,lt,gt);return}(J[1]-U[1])*(q[0]-U[0])-(J[0]-U[0])*(q[1]-U[1])<0&&([J,q]=[q,J]),l.tri([U[0],ui(...U)+v,U[1]],[J[0],ui(...J)+v,J[1]],[q[0],ui(...q)+v,q[1]],S)};for(let[U,J,q]of N)H(W[U],W[J],W[q])}function qd(l){let g=0;return l.forEach((v,S)=>{let A=l[(S+1)%l.length];g+=v[0]*A[1]-A[0]*v[1]}),g>0?1:-1}function Yd(l,g,{h:v=.3,w:S=.35,co:A="#a39e91"}={}){let I=qd(g);for(let N=0;N<g.length;N++){let W=g[N],H=g[(N+1)%g.length],U=Math.hypot(H[0]-W[0],H[1]-W[1]);if(U<.05)continue;let J=Math.ceil(U/2.5),q=-I*(H[1]-W[1])/U*S,k=I*(H[0]-W[0])/U*S;for(let K=0;K<J;K++){let tt=[W[0]+(H[0]-W[0])*K/J,W[1]+(H[1]-W[1])*K/J],lt=[W[0]+(H[0]-W[0])*(K+1)/J,W[1]+(H[1]-W[1])*(K+1)/J],gt=ui(...tt),Bt=ui(...lt),mt=[tt[0]+q,tt[1]+k],Yt=[lt[0]+q,lt[1]+k],$t=ui(...mt),wt=ui(...Yt);l.quad([tt[0],gt-.25,tt[1]],[lt[0],Bt-.25,lt[1]],[lt[0],Bt+v,lt[1]],[tt[0],gt+v,tt[1]],A),l.quad([tt[0],gt+v,tt[1]],[lt[0],Bt+v,lt[1]],[Yt[0],wt+v,Yt[1]],[mt[0],$t+v,mt[1]],A),l.quad([mt[0],$t+v,mt[1]],[Yt[0],wt+v,Yt[1]],[Yt[0],wt+.08,Yt[1]],[mt[0],$t+.08,mt[1]],A)}}}{let l=e.areas.filter(v=>v.kind==="plaza"),g=e.areas.find(v=>v.id==="r4-plaza-lawn");if(l.length){let v=pi(512,512,(U,J)=>{let q=Ii(311),k=64;U.fillStyle="#7f7a70",U.fillRect(0,0,J,J);for(let K=0;K<16;K++)for(let tt=-1;tt<9;tt++){let lt=q(),gt=tt*k+K%2*k/2,Bt=K*k/2,mt=((Math.floor((gt+k/4)/256)+Math.floor(Bt/256))%2+2)%2,Yt=mt?[172,166,153]:[188,182,168];U.fillStyle=`rgb(${Yt[0]+lt*18|0},${Yt[1]+lt*16|0},${Yt[2]+lt*14|0})`,U.fillRect(gt+1.5,Bt+1.5,k-3,k/2-3)}U.fillStyle="#857f73",U.fillRect(0,0,J,32),U.fillRect(0,0,32,J),U.fillStyle="#c9c2b0",U.fillRect(0,32,J,5),U.fillRect(32,0,5,J),U.fillRect(0,0,J,3),U.fillRect(0,0,3,J);for(let K=0;K<12e3;K++)U.fillStyle=`rgba(${q()<.5?"255,255,255":"40,40,36"},${q()*.1})`,U.fillRect(q()*J,q()*J,1.5,1.5)},{repeat:!0}),S=new Ht,A=new Ht,I=(U,J)=>{let q=!1;for(let k=0,K=J.length-1;k<J.length;K=k++){let tt=J[k],lt=J[K];tt[1]>U[1]!=lt[1]>U[1]&&U[0]<(lt[0]-tt[0])*(U[1]-tt[1])/(lt[1]-tt[1])+tt[0]&&(q=!q)}return q};for(let U of l)Xd(S,U.ring,.16,"#ffffff",3.5,g&&g.ring.every(J=>I(J,U.ring))?[g.ring]:[]),Yd(A,U.ring);let N=S.mesh(Mt("#ffffff",{map:v,roughness:.93}),Tt);if(N.castShadow=!1,g){let U=pi(256,256,(F,at)=>{let bt=Ii(77);F.fillStyle="#6f8b4f",F.fillRect(0,0,at,at);for(let st=0;st<6e3;st++)F.fillStyle=`rgba(${bt()<.5?"150,180,100":"50,80,40"},${.25*bt()})`,F.fillRect(bt()*at,bt()*at,1,2+bt()*3)},{repeat:!0}),J=new Ht;Xd(J,g.ring,.24,"#ffffff",1.5);let q=J.mesh(Mt("#ffffff",{map:U,roughness:1}),Tt);q.castShadow=!1,Yd(A,g.ring,{h:.4,w:.3,co:"#b3ad9f"});let k=g.ring,K=[k.reduce((F,at)=>F+at[0],0)/k.length,k.reduce((F,at)=>F+at[1],0)/k.length],tt=[k[1][0]-k[0][0],k[1][1]-k[0][1]],lt=[k[2][0]-k[1][0],k[2][1]-k[1][1]],gt=Math.hypot(...tt),Bt=Math.hypot(...lt),mt=[tt[0]/gt,tt[1]/gt],Yt=[lt[0]/Bt,lt[1]/Bt],$t=[];for(let F=0;F<=128;F++){let at=F/128*Math.PI*2;$t.push([K[0]+mt[0]*Math.cos(at)*gt*.36+Yt[0]*Math.sin(at)*Bt*.4,K[1]+mt[1]*Math.cos(at)*gt*.36+Yt[1]*Math.sin(at)*Bt*.4])}let wt=new Ht;for(let F=1;F<$t.length;F++){let at=$t[F-1],bt=$t[F],st=Math.hypot(bt[0]-at[0],bt[1]-at[1]),_t=-(bt[1]-at[1])/st*.8,ft=(bt[0]-at[0])/st*.8;wt.quad([at[0]-_t,ui(at[0]-_t,at[1]-ft)+.45,at[1]-ft],[bt[0]-_t,ui(bt[0]-_t,bt[1]-ft)+.45,bt[1]-ft],[bt[0]+_t,ui(bt[0]+_t,bt[1]+ft)+.45,bt[1]+ft],[at[0]+_t,ui(at[0]+_t,at[1]+ft)+.45,at[1]+ft],"#c9c3b2")}wt.mesh(Mt("#ffffff",{vertexColors:!0,roughness:.95,side:pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Tt)}A.mesh(Mt("#ffffff",{vertexColors:!0,roughness:.9,side:pn}),Tt);let W=[];for(let U of l){let J=qd(U.ring),q=8;for(let k=0;k<U.ring.length;k++){let K=U.ring[k],tt=U.ring[(k+1)%U.ring.length],lt=Math.hypot(tt[0]-K[0],tt[1]-K[1]);if(lt<.05)continue;let gt=-J*(tt[1]-K[1])/lt,Bt=J*(tt[0]-K[0])/lt;for(let mt=q;mt<lt;mt+=16){let Yt=K[0]+(tt[0]-K[0])*mt/lt+gt*1.2,$t=K[1]+(tt[1]-K[1])*mt/lt+Bt*1.2;W.push([Yt,ui(Yt,$t)+.16,$t])}q=((q-lt)%16+16)%16}}if(W.length){let U=new yi,J=new Nr(new Gi(.07,.11,4.2,6),Mt("#34383a",{roughness:.5,metalness:.4}),W.length),q=new Nr(new bi(.46,.62,.46),X({color:"#f3e2b8",emissive:"#ffcf7a",emissiveIntensity:.45,roughness:.5}),W.length),k=new Nr(new co(.42,.34,4),Mt("#2f3333"),W.length);W.forEach((K,tt)=>{U.rotation.set(0,Math.PI/4,0),U.position.set(K[0],K[1]+2.1,K[2]),U.updateMatrix(),J.setMatrixAt(tt,U.matrix),U.position.set(K[0],K[1]+4.45,K[2]),U.updateMatrix(),q.setMatrixAt(tt,U.matrix),U.position.set(K[0],K[1]+4.93,K[2]),U.updateMatrix(),k.setMatrixAt(tt,U.matrix)});for(let K of[J,q,k])K.castShadow=!0,ie.add(K)}let H=e.places.find(U=>U.n==="\u795E\u5149\u5CAD\u5E7F\u573A");H&&(Ls.set(H.n,f(H.x,H.z)+3),H.modelNote="\u5E7F\u573A\u94FA\u88C5\u3001\u8DEF\u7F18\u3001\u706F\u67F1\u4E0E\u897F\u5317\u89D2\u8349\u576A\u6309\u536B\u661F\u5F71\u50CF\u793A\u610F\u590D\u539F\uFF1B\u94FA\u5730\u7EB9\u6837\u4E0E\u706F\u5177\u6837\u5F0F\u4E3A\u793A\u610F\u3002")}}for(let l of e.roads){if(l.model!=="stair")continue;let[g,v]=l.pts,S=Math.hypot(v[0]-g[0],v[1]-g[1]),A=l.width/2,I=.4,N=A-I,{rot:W,wp:H}=Sr(g[0],g[1],(v[0]-g[0])/S,(v[1]-g[1])/S),U=di(g[0],g[1],"\u4E09\u89D2\u6D32\u8F66\u7AD9");U.rotation.y=W;let J=U.position.y,q=(at,bt)=>{let[st,_t]=H(at,bt);return Math.max(f(st,_t),ui(st,_t))},k=.25,K=Math.ceil(S/k),tt=[];for(let at=0;at<=K;at++){let bt=-1e9;for(let st=-A;st<=A+.01;st+=A/3)bt=Math.max(bt,q(st,Math.min(S,at*k)));tt.push(bt+.06)}for(let at=K-1;at>=0;at--)tt[at]=Math.max(tt[at],tt[at+1]);let lt=tt[0],gt=tt[K],Bt=Math.max(1,Math.round((lt-gt)/.15)),mt=(lt-gt)/Bt,Yt=Mt("#bdb8aa",{roughness:.85}),$t=Mt("#9d998b",{roughness:.9}),wt=Mt("#d2cdc0",{roughness:.8});for(let at=0,bt=0,st=0;at<Bt&&st<S;at++){let _t=lt-at*mt;for(;bt<K&&tt[bt]>_t-mt+1e-6;)bt++;let ft=Math.min(S,Math.max(st+.28,bt*k)),rt=(st+ft)/2,Lt=1e9;for(let de of[st,rt,ft])for(let Dt of[-A,0,A])Lt=Math.min(Lt,q(Dt,de));let De=Lt-.8-J,Ot=_t-J;ae(U,0,De,rt,2*N,Ot-De,ft-st,Yt);for(let de of[-1,1])ae(U,de*(N+I/2),De,rt,I,Ot+.85-De,ft-st,$t),ae(U,de*(N+I/2),Ot+.85,rt,I+.1,.1,ft-st,wt);st=ft}let F=e.places.find(at=>at.n==="\u4E09\u89D2\u6D32\u8F66\u7AD9");F&&(F.modelNote="\u8F66\u7AD9\u65C1\u4E0B\u5230\u795E\u5149\u5CAD\u5E7F\u573A\u7684\u53F0\u9636\u6309\u7528\u6237\u8BF4\u660E\u793A\u610F\u590D\u539F\uFF1A\u9AD8\u5DEE\u7EA6 12 \u7C73\uFF08\u5E7F\u573A\u5730\u9762\u5DF2\u6309\u6B64\u4FEE\u6B63\uFF09\uFF1B\u53F0\u9636\u5BBD\u5EA6\u3001\u7EA7\u6570\u548C\u8E0F\u6B65\u5C3A\u5BF8\u4E3A\u4F30\u8BA1\u3002")}{let l=e.buildings.find(v=>v.osmId===609909704),g=e.places.find(v=>v.n==="\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");if(l){let[v,S]=l.rectCenter,A=-l.axis[1],I=l.axis[0];f(v+A*6,S+I*6)>f(v-A*6,S-I*6)&&(A=-A,I=-I);let{rot:N,wp:W}=Sr(v,S,A,I),H=di(v,S,g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");H.rotation.y=N;let U=H.position.y,J=l.width,q=l.depth,k=-1e9,K=1e9;for(let j=-3;j<=3;j++){k=Math.max(k,f(...W(j*J/6,-q/2)),f(...W(j*J/6,0)));for(let Rt of[-q/2,0,q/2,q/2+4])K=Math.min(K,f(...W(j*J/6,Rt)))}let tt=f(...W(0,q/2+3))-U,lt=Math.max(k-U+.25,tt+1.2),gt=K-U-1.2,Bt=Mt("#b3312a",{roughness:.7}),mt=Mt("#dcd9cf",{roughness:.6}),Yt=Mt("#5d6a74",{roughness:.8}),$t=Mt("#2a6184",{roughness:.7}),wt=new Rn;wt.position.y=lt,H.add(wt),ae(H,0,gt,(-q/2+2.8)/2,J-.2,lt-gt,2.8+q/2,O);{let j=lt-tt,Rt=Math.max(1,Math.ceil(j/.16)),Ct=new Ht;for(let zt=0;zt<Rt;zt++){let nt=lt-(zt+1)*j/Rt,Gt=2.8+zt*.32;ae(H,0,gt,Gt+.16,17,nt-gt,.32,mt);for(let ve of[-1,1]){let oe=ve*8.72;Ct.quad([oe-.14*ve,nt,Gt],[oe-.14*ve,nt,Gt+.32],[oe-.14*ve,nt+.9,Gt+.32],[oe-.14*ve,nt+.9,Gt],"#e2dfd6"),Ct.quad([oe+.14*ve,nt,Gt],[oe+.14*ve,nt,Gt+.32],[oe+.14*ve,nt+.9,Gt+.32],[oe+.14*ve,nt+.9,Gt],"#d6d3c9"),Ct.quad([oe-.14,nt+.9,Gt],[oe+.14,nt+.9,Gt],[oe+.14,nt+.9,Gt+.32],[oe-.14,nt+.9,Gt+.32],"#eeebe3"),zt%3===0&&ae(H,oe,nt,Gt+.16,.3,1.15,.3,mt)}}Ct.mesh(Mt("#ffffff",{vertexColors:!0,roughness:.6,side:pn}),H)}let F=10.7,at=9,bt=new Or,st=(j,Rt,Ct)=>{bt.lineTo(j-Rt,0),bt.lineTo(j-Rt,Ct),bt.absarc(j,Ct,Rt,Math.PI,0,!0),bt.lineTo(j+Rt,0)};bt.moveTo(-F,0),st(-6.8,1.9,3.9),st(0,2.7,5.2),st(6.8,1.9,3.9),bt.lineTo(F,0),bt.lineTo(F,at),bt.lineTo(-F,at),bt.lineTo(-F,0);let _t=new $e(new kl(bt,{depth:1.5,bevelEnabled:!1,curveSegments:18}),Bt);_t.position.z=-.2,_t.castShadow=_t.receiveShadow=!0,wt.add(_t);for(let[j,Rt,Ct]of[[-6.8,1.9,3.9],[0,2.7,5.2],[6.8,1.9,3.9]]){let zt=new Or;zt.moveTo(j-Rt-.32,0),zt.lineTo(j-Rt-.32,Ct),zt.absarc(j,Ct,Rt+.32,Math.PI,0,!0),zt.lineTo(j+Rt+.32,0),zt.lineTo(j+Rt,0),zt.lineTo(j+Rt,Ct),zt.absarc(j,Ct,Rt,0,Math.PI,!1),zt.lineTo(j-Rt,0),zt.lineTo(j-Rt-.32,0);let nt=new $e(new kl(zt,{depth:.06,bevelEnabled:!1,curveSegments:18}),Mt("#e4ddca",{roughness:.6}));nt.position.z=1.3,wt.add(nt)}for(let j of[-9.7,-3.8,3.8,9.7])ae(wt,j,0,.55,j*j>40?2.3:2.5,.7,1.8,mt);let ft=j=>pi(128,700,(Rt,Ct,zt)=>{Rt.fillStyle="#a52a22",Rt.fillRect(0,0,Ct,zt),Rt.strokeStyle="#d9b04a",Rt.lineWidth=5,Rt.strokeRect(8,8,Ct-16,zt-16),Rt.fillStyle="#f0c85a",Rt.font=`700 70px ${lh}`,Rt.textAlign="center",Rt.textBaseline="middle",[...j].forEach((nt,Gt)=>Rt.fillText(nt,Ct/2,50+Gt*(zt-100)/(j.length-1)))});Is(wt,-3.8,2.95,1.33,1.05,5.85,ft("\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B")),Is(wt,3.8,2.95,1.33,1.05,5.85,ft("\u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0"));let rt=pi(2048,160,(j,Rt,Ct)=>{j.fillStyle="#1f4f78",j.fillRect(0,0,Rt,Ct),j.fillStyle="#2f8466",j.fillRect(0,0,Rt,26),j.fillRect(0,Ct-26,Rt,26),j.fillStyle="#d8ad45",j.fillRect(0,26,Rt,5),j.fillRect(0,Ct-31,Rt,5);let zt=Ii(5);for(let nt=40;nt<Rt;nt+=170){j.strokeStyle="#e8e4d6",j.lineWidth=4,j.beginPath(),j.arc(nt,Ct/2,34,0,Math.PI*2),j.stroke(),j.fillStyle="#3a7fb0",j.beginPath(),j.arc(nt,Ct/2,26,0,Math.PI*2),j.fill(),j.fillStyle="#d8ad45",j.beginPath(),j.arc(nt,Ct/2,9,0,Math.PI*2),j.fill(),j.strokeStyle="#d8ad45",j.lineWidth=5,j.beginPath(),j.moveTo(nt+48,Ct/2);for(let Gt=0;Gt<6;Gt++)j.quadraticCurveTo(nt+58+Gt*14,Ct/2+(Gt%2?-22:22)*(.6+zt()*.4),nt+66+Gt*14,Ct/2);j.stroke()}for(let nt=0;nt<Rt;nt+=18)j.fillStyle=nt%36?"#f4f1e6":"#c44b3a",j.fillRect(nt,8,10,10),j.fillRect(nt,Ct-18,10,10)});ae(wt,0,at,.55,2*F+.5,1.75,1.75,$t),Is(wt,0,at,1.43,2*F+.5,1.75,rt),Is(wt,0,at,-.33,2*F+.5,1.75,rt,{back:!0});let Lt=pi(840,250,(j,Rt,Ct)=>{j.fillStyle="#b8862f",j.fillRect(0,0,Rt,Ct),j.fillStyle="#e3bf62",j.fillRect(10,10,Rt-20,Ct-20),j.fillStyle="#161412",j.fillRect(34,34,Rt-68,Ct-68),j.fillStyle="#e6c25e",j.font=`700 132px ${lh}`,j.textAlign="center",j.textBaseline="middle",["\u76E1","\u7121","\u9858","\u884C"].forEach((zt,nt)=>j.fillText(zt,Rt*(.2+.2*nt),Ct/2+4))});Is(wt,0,at+.15,1.5,4.2,1.25,Lt,{emissive:.12});let De=pi(512,160,(j,Rt,Ct)=>{j.fillStyle="#2c6a52",j.fillRect(0,0,Rt,Ct);for(let zt=0;zt<Rt;zt+=64)j.fillStyle="#1f4f78",j.fillRect(zt+6,20,52,70),j.fillStyle="#d8ad45",j.fillRect(zt+26,10,12,90),j.fillStyle="#8a2f25",j.fillRect(zt+4,100,56,40);j.fillStyle="#d8ad45",j.fillRect(0,0,Rt,6),j.fillRect(0,Ct-6,Rt,6)});ae(wt,0,at+1.75,.55,6.8,2.55,1.3,$t),Is(wt,0,at+1.75,1.21,6.8,2.55,De),Is(wt,0,at+1.75,-.11,6.8,2.55,De,{back:!0});let Ot=pi(180,320,(j,Rt,Ct)=>{j.fillStyle="#c79a3c",j.fillRect(0,0,Rt,Ct),j.fillStyle="#1a1715",j.fillRect(22,34,Rt-44,Ct-68),j.fillStyle="#e6c25e",j.font=`700 92px ${lh}`,j.textAlign="center",j.textBaseline="middle",j.fillText("\u5C71",Rt/2,Ct*.33),j.fillText("\u9580",Rt/2,Ct*.68)});Is(wt,0,at+1.95,1.25,.8,1.45,Ot,{emissive:.12});for(let j of[-1,1])ae(wt,j*6.8,at+1.75,.55,4.8,1.05,1.1,$t),Is(wt,j*6.8,at+1.75,1.11,4.8,1.05,De);ms(wt,0,at+4.3,.55,9.4,4.8,2.3,Yt,{hip:!0,upturn:!0});for(let j of[-1,1])ms(wt,j*6.8,at+2.8,.55,6.4,4.2,1.8,Yt,{hip:!0,upturn:!0}),ms(wt,j*10.4,at+1.7,.55,3.6,3.8,1.5,Yt,{hip:!0,upturn:!0});{let j=at+4.3+2.3,Rt=Mt("#3d4a44",{roughness:.6,metalness:.2}),Ct=new $e(new Wi(.26,12,10),dt);Ct.position.set(0,j+.55,.55),wt.add(Ct),Ve(wt,0,j,.55,.08,.35,dt);for(let zt of[-1,1]){let nt=[];for(let Fe=0;Fe<=12;Fe++){let Qe=Fe/12;nt.push(new V(zt*(.45+Qe*2.1),j+.12+Math.sin(Qe*Math.PI*2.2)*.22+(1-Qe)*.25,.55))}let Gt=new $e(new Du(new Uo(nt),32,.09,6),Rt);wt.add(Gt);let ve=new $e(new Wi(.16,8,6),Rt);ve.position.copy(nt[0]),ve.position.y+=.12,wt.add(ve);let oe=ae(wt,zt*2.78,j-.1,.55,.28,.95,.32,Rt);oe.rotation.z=-zt*.25}}let de=pi(128,128,(j,Rt)=>{j.fillStyle="#22201e",j.fillRect(0,0,Rt,Rt);for(let Ct of[32,96])for(let zt of[32,96]){let nt=j.createRadialGradient(Ct-5,zt-5,2,Ct,zt,15);nt.addColorStop(0,"#77716a"),nt.addColorStop(1,"#2a2724"),j.fillStyle=nt,j.beginPath(),j.arc(Ct,zt,13,0,Math.PI*2),j.fill()}},{repeat:!0});de.repeat.set(2,2);let Dt=new Or,Xt=j=>{let Rt=Math.abs(j);return Rt<3.9?6.7+.9*(j/3.9)**2:5.3+.9*((Rt-7.15)/3.25)**2};Dt.moveTo(-10.4,0),Dt.lineTo(10.4,0);for(let j=0;j<=80;j++){let Rt=10.4-j*20.8/80;Dt.lineTo(Rt,Xt(Rt))}Dt.lineTo(-10.4,0);let be=new $e(new Hl(Dt,4),X({map:de,roughness:.55,metalness:.35,side:pn}));be.position.z=-1.15,wt.add(be);for(let j of[-1,1]){let Rt=new $e(new Oa(.24,.045,6,16),dt);Rt.position.set(j*.75,3.1,-1.08),wt.add(Rt)}let Ee=Mt("#cfcbc0",{roughness:.8});for(let j of[-9.7,-3.8,3.8,9.7]){ae(wt,j,0,2.05,1.15,1.25,1.25,mt);let Rt=new Rn;Rt.position.set(j,1.25,2.05),wt.add(Rt),ae(Rt,0,0,-.05,.62,.75,.95,Ee);let Ct=new $e(new Wi(.4,10,8),Ee);Ct.position.set(0,1.05,.2),Ct.scale.set(1,.95,.85),Rt.add(Ct);let zt=new $e(new Wi(.47,10,8),Ee);zt.position.set(0,.95,.05),zt.scale.set(1.05,1,.7),Rt.add(zt);let nt=new $e(new Wi(.17,8,6),Ee);nt.position.set(j<0?.22:-.22,.1,.42),Rt.add(nt)}for(let j of[-1,1])ae(wt,j*11.75,0,.1,1.7,4.2,.9,Mt("#d6a13a")),ae(wt,j*11.75,4.2,.1,2,.32,1.3,Yt);Ls.set(g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8",U+lt+17),g&&(g.modelNote="\u95E8\u697C\u6309\u7528\u6237\u63D0\u4F9B\u7684\u5B9E\u666F\u7167\u7247\u590D\u539F\uFF1A\u4E09\u62F1\u7EA2\u8272\u724C\u697C\u3001\u5185\u4FA7\u4E24\u67F1\u91D1\u5B57\u5BF9\u8054\uFF08\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B / \u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0\uFF09\u3001\u5F69\u753B\u989D\u678B\u3001\u4E2D\u533E\u201C\u884C\u9858\u7121\u76E1\u201D\u3001\u4E0A\u90E8\u201C\u5C71\u9580\u201D\u7AD6\u533E\u3001\u4E94\u5EA7\u5C4B\u9876\uFF0C\u62F1\u540E\u4E3A\u9ED1\u8272\u94C1\u9489\u5927\u95E8\uFF0C\u95E8\u524D\u77F3\u72EE\u4E0E\u6C49\u767D\u7389\u680F\u6746\u77F3\u9636\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002")}}{let l=e.buildings.find(S=>S.osmId===609909706),g=e.buildings.find(S=>S.osmId===609909704),v=e.places.find(S=>S.n==="\u8089\u8EAB\u5B9D\u6BBF-\u5730\u85CF\u7985\u5BFA");if(l){let[S,A]=l.rectCenter,I=-l.axis[0],N=-l.axis[1];g&&(g.center[0]-S)*I+(g.center[1]-A)*N<0&&(I=-I,N=-N);let{rot:W,wp:H}=Sr(S,A,I,N),U=Math.cos(W),J=Math.sin(W),q=([nt,Gt])=>[(nt-S)*U-(Gt-A)*J,(nt-S)*J+(Gt-A)*U],k=l.ring.map(q),K=k.map(nt=>nt[0]),tt=(Math.max(...K)-Math.min(...K))/2,lt=(Math.max(...K)+Math.min(...K))/2,gt=k.filter(nt=>Math.abs(nt[0]-lt)>tt*.6),Bt=Math.max(...gt.map(nt=>nt[1])),mt=Math.min(...gt.map(nt=>nt[1])),Yt=Math.min(...k.map(nt=>nt[1])),$t=k.filter(nt=>nt[1]<mt-.5),wt=di(S,A,v?v.n:"\u5730\u85CF\u7985\u5BFA");wt.rotation.y=W;let F=wt.position.y,at=Mt("#a8302a",{roughness:.7}),bt=Mt("#5d6a74",{roughness:.8}),st=Mt("#d6a23c"),_t=Mt("#4a2a22"),ft=[],rt=1e9;for(let nt=0;nt<=6;nt++)for(let Gt=0;Gt<=6;Gt++){let ve=f(...H(lt-tt+nt*tt/3,mt+(Bt-mt)*Gt/6));ft.push(ve),rt=Math.min(rt,ve)}ft.sort((nt,Gt)=>nt-Gt);let Lt=ft[Math.floor(ft.length*.7)]-F+.5,De=rt-F-1.2,Ot=2*tt,de=Bt-mt,Dt=(Bt+mt)/2;ae(wt,lt,De,Dt,Ot+1.6,Lt-De,de+1.6,O);{let nt=f(...H(lt,Bt+4))-F,Gt=Lt-nt;if(Gt>.2){let ve=Math.ceil(Gt/.16);for(let oe=0;oe<ve;oe++)ae(wt,lt,De,Bt+.8+oe*.3+.15,10,Lt-(oe+1)*Gt/ve-De,.3,O);for(let oe of[-1,1])ae(wt,lt+oe*5.3,De,Bt+.8+ve*.15,.5,Lt+.9-De,ve*.3,O)}}let Xt=6.8;ae(wt,lt,Lt,Dt,Ot-4.4,Xt,de-4.4,st);let be=pi(256,256,(nt,Gt)=>{nt.fillStyle="#6b2a20",nt.fillRect(0,0,Gt,Gt),nt.strokeStyle="#3a1a14",nt.lineWidth=3;for(let ve=8;ve<Gt;ve+=16)nt.beginPath(),nt.moveTo(ve,0),nt.lineTo(ve,Gt*.7),nt.stroke(),nt.beginPath(),nt.moveTo(0,ve*.7),nt.lineTo(Gt,ve*.7),nt.stroke();nt.fillStyle="#5a221a",nt.fillRect(0,Gt*.72,Gt,Gt*.28),nt.strokeStyle="#c9a24a",nt.lineWidth=4,nt.strokeRect(4,4,Gt-8,Gt-8)}),Ee=7;for(let nt=0;nt<Ee;nt++){let Gt=lt-(Ot-4.4)/2+(nt+.5)*(Ot-4.4)/Ee;Is(wt,Gt,Lt+.15,Bt-2.2+.03,(Ot-4.4)/Ee-.35,Xt*.75,be)}for(let nt=0;nt<=8;nt++){let Gt=lt-Ot/2+.6+nt*(Ot-1.2)/8;Ve(wt,Gt,Lt,Bt-.6,.3,Xt,at),Ve(wt,Gt,Lt,mt+.6,.3,Xt,at)}for(let nt=1;nt<7;nt++){let Gt=mt+.6+nt*(de-1.2)/7;Ve(wt,lt-Ot/2+.6,Lt,Gt,.3,Xt,at),Ve(wt,lt+Ot/2-.6,Lt,Gt,.3,Xt,at)}ae(wt,lt,Lt+Xt-.9,Bt-.6,Ot-.6,.9,.5,at),ms(wt,lt,Lt+Xt,Dt,Ot+2.4,de+2.4,3.1,bt,{hip:!0,upturn:!0});let j=Ot*.6,Rt=de*.55,Ct=5.4;ae(wt,lt,Lt+Xt,Dt,j,Ct,Rt,_t);for(let nt=0;nt<=6;nt++)Ve(wt,lt-j/2+.3+nt*(j-.6)/6,Lt+Xt+2.2,Dt+Rt/2+.25,.24,Ct-2.2,at);for(let nt=0;nt<6;nt++){let Gt=lt-j/2+.3+(nt+.5)*(j-.6)/6;Is(wt,Gt,Lt+Xt+2.6,Dt+Rt/2+.02,(j-.6)/6-.4,2.2,be)}let zt=pi(420,140,(nt,Gt,ve)=>{nt.fillStyle="#c79a3c",nt.fillRect(0,0,Gt,ve),nt.fillStyle="#1a1715",nt.fillRect(16,16,Gt-32,ve-32),nt.strokeStyle="#e6c25e",nt.lineWidth=3,nt.strokeRect(24,24,Gt-48,ve-48)});Is(wt,lt,Lt+Xt+Ct-1.6,Dt+Rt/2+.35,3.6,1.2,zt),ms(wt,lt,Lt+Xt+Ct,Dt,j+3.4,Rt+3.4,3.8,bt,{hip:!0,upturn:!0});{let nt=Lt+Xt+Ct+3.8,Gt=Mt("#3d4a44",{roughness:.6,metalness:.2}),ve=Math.max(1,(j+3.4)/2-(Rt+3.4)/2*.8);for(let Fe of[-1,1]){let Qe=ae(wt,lt+Fe*ve,nt-.15,Dt,.35,1.2,.4,Gt);Qe.rotation.z=-Fe*.25}Ve(wt,lt,nt,Dt,.1,.5,dt);let oe=new $e(new Wi(.3,12,10),dt);oe.position.set(lt,nt+.75,Dt),wt.add(oe)}if($t.length){let nt=$t.map(en=>en[0]),Gt=Math.max(...nt)-Math.min(...nt),ve=(Math.max(...nt)+Math.min(...nt))/2,oe=(mt+Yt)/2,Fe=mt-Yt,Qe=Math.max(...[0,.5,1].map(en=>f(...H(ve,Yt+Fe*en))))-F;ae(wt,ve,Math.min(Qe,Lt)-1,oe,Gt,Math.max(Lt,Qe+.3)-Math.min(Qe,Lt)+1+4.6,Fe,st),ms(wt,ve,Math.max(Lt,Qe+.3)+4.6,oe,Gt+1.6,Fe+1.6,2,bt,{hip:!0,upturn:!0})}Ls.set(v?v.n:"\u5730\u85CF\u7985\u5BFA",Math.max(Ls.get(v?.n)??0,F+Lt+Xt+Ct+5)),v&&(v.modelNote="\u5317\u95E8\u540E\u7684\u5927\u6BBF\u6309\u7528\u6237\u6307\u8BA4\uFF08OSM way 609909706\uFF09\u505A\u6210\u91CD\u6A90\u6B47\u5C71\u6BBF\u5802\uFF1A\u77F3\u53F0\u57FA\u3001\u7EA2\u67F1\u56DE\u5ECA\u3001\u6728\u683C\u95E8\u3001\u9EC4\u5899\u3001\u4E0A\u5C42\u6728\u6784\u3002\u6BBF\u540D\u4E0E\u5C3A\u5BF8\u672A\u89C1\u516C\u5F00\u8D44\u6599\uFF0C\u5F62\u5236\u4E3A\u793A\u610F\uFF1B\u9662\u4E2D\u65B9\u4EAD\u6309\u536B\u661F\u5F71\u50CF\u4E0E\u5B9E\u666F\u7167\u7247\u8865\u51FA\u3002");{let[nt,Gt]=[-1807,82],ve=di(nt,Gt,v?v.n:"\u5730\u85CF\u7985\u5BFA");ve.rotation.y=W,ae(ve,0,-1.2,0,7.6,1.6,7.6,O);for(let Qe of[-1,1])for(let en of[-1,1])Ve(ve,Qe*2.9,.4,en*2.9,.22,3.6,at);ae(ve,0,3.6,0,6.4,.45,6.4,Mt("#2a6184",{roughness:.7})),ms(ve,0,4.05,0,8.6,8.6,2.8,bt,{hip:!0,upturn:!0});let oe=new $e(new Wi(.28,12,10),dt);oe.position.set(0,7.2,0),ve.add(oe),Ve(ve,0,6.8,0,.08,.4,dt);let Fe=Mt("#6a5534",{roughness:.45,metalness:.55});Ve(ve,0,.4,0,.7,1.1,Fe),ms(ve,0,1.5,0,1.7,1.7,.7,Fe,{hip:!0,upturn:!0})}}}let zr=null;{let l=e.areas.find(v=>v.id==="r4-juzhilin-site"),g=e.places.find(v=>v.featured);if(l&&g){let gt=function(E,B,Z,St,Wt,Zt=256){return pi(Zt,Zt,(le,Re)=>{let je=Ii(E),qe=[];for(let bn=0;bn<B;bn++)for(let In=0;In<B;In++)qe.push([(In+.12+.76*je())*Re/B,(bn+.12+.76*je())*Re/B,lt(Z[Math.floor(je()*Z.length)]),.86+.28*je()]);let un=le.createImageData(Re,Re),_n=lt(St);for(let bn=0;bn<Re;bn++)for(let In=0;In<Re;In++){let Nn=1e9,Mi=1e9,ws=null;for(let ls of qe){let pr=Math.abs(In-ls[0]),ml=Math.abs(bn-ls[1]);pr=Math.min(pr,Re-pr),ml=Math.min(ml,Re-ml);let Sc=pr*pr+ml*ml;Sc<Nn?(Mi=Nn,Nn=Sc,ws=ls):Sc<Mi&&(Mi=Sc)}let Ts=(bn*Re+In)*4,ks=Math.sqrt(Mi)-Math.sqrt(Nn),$r=(je()-.5)*18;if(ks<Wt)for(let ls=0;ls<3;ls++)un.data[Ts+ls]=_n[ls]+$r*.4;else{let ls=ws[3]*(ks<Wt+2.5?.82:1);for(let pr=0;pr<3;pr++)un.data[Ts+pr]=ws[2][pr]*ls+$r}un.data[Ts+3]=255}le.putImageData(un,0,0)},{repeat:!0})},Et=function(E,B,Z,St,Wt,Zt,le,Re=2){if(Z-B<.001||Wt-St<.001||le-Zt<.001)return;let je=Z-B,qe=Wt-St,un=le-Zt,_n=new bi(je,qe,un),bn=_n.attributes.uv,In=[[un,qe,Zt,St],[un,qe,Zt,St],[je,un,B,Zt],[je,un,B,Zt],[je,qe,B,St],[je,qe,B,St]];for(let Nn=0;Nn<6;Nn++)for(let Mi=0;Mi<4;Mi++){let ws=Nn*4+Mi;bn.setXY(ws,(bn.getX(ws)*In[Nn][0]+In[Nn][2])/Re,(bn.getY(ws)*In[Nn][1]+In[Nn][3])/Re)}_n.translate((B+Z)/2,(St+Wt)/2,-(Zt+le)/2),Oi(_n,E)},Ei=function(E,B,Z,St,Wt,Zt=[[0,0],[1,0],[1,1],[0,1]]){let le=new wn,Re=[B,Z,St,B,St,Wt].map(Gp).flat(),je=[0,1,2,0,2,3].map(qe=>Zt[qe]).flat();le.setAttribute("position",new Ke(Re,3)),le.setAttribute("uv",new Ke(je,2)),le.computeVertexNormals(),Oi(le,E)},dx=function(E,B,Z,St,Wt=[[0,0],[1,0],[.5,1]]){let Zt=new wn;Zt.setAttribute("position",new Ke([B,Z,St].map(Gp).flat(),3)),Zt.setAttribute("uv",new Ke(Wt.flat(),2)),Zt.computeVertexNormals(),Oi(Zt,E)},wr=function(E,B,Z=1.05){for(let St=1;St<E.length;St++){let Wt=E[St-1],Zt=E[St],le=B[St-1],Re=B[St];Ei(mc,[Wt[0],le,Wt[1]],[Zt[0],Re,Zt[1]],[Zt[0],Re+Z,Zt[1]],[Wt[0],le+Z,Wt[1]]);let je=new bi(1,1,1),qe=Zt[0]-Wt[0],un=Zt[1]-Wt[1],_n=Math.hypot(qe,un);je.scale(_n,.035,.05),je.rotateY(Math.atan2(un,qe)),je.rotateZ(0),je.translate((Wt[0]+Zt[0])/2,(le+Re)/2+Z,-(Wt[1]+Zt[1])/2),Oi(je,sa)}},mi=function(E,B,Z,St=bs){gs(St,E,B,Z,.3,.42,10,.26),ki(St,E,B+.62,Z+.18,.3,.28,.12)},qs=function(E,B,Z,St=.45){gs(Zn,E,B,Z,.05,.7,6),gs(os,E,B+.7,Z,St,.05,16)},qr=function(E,B,Z,St=.12,Wt=.35,Zt=1){Et(ji,E-St/2,E+St/2,B,B+Wt,Z-.02,Z+.04*Zt)},v=l.frame,S=v.origin,A=v.u,I=[A[1],-A[0]],N=v.length,W=v.depth,H=v.front,U=-9,J=(E,B)=>[S[0]+A[0]*E+I[0]*B,S[1]+A[1]*E+I[1]*B],q=f(...J(3,H))+.25,k=E=>f(...J(E,H))+.25-q,K=(E,B)=>ui(...J(E,B))-q;ss.o.set(S[0],S[1],A[0],A[1]),ss.s.set(0,N,H,W);let tt=di(S[0],S[1],g.n);tt.position.y=q,tt.rotation.y=Math.atan2(-I[0],-I[1]);let lt=E=>[parseInt(E.slice(1,3),16),parseInt(E.slice(3,5),16),parseInt(E.slice(5,7),16)],Bt=gt(41,9,["#8e8b84","#7d7a73","#9a968d","#6f6d68","#a8a296"],"#c9c5bb",1.6),mt=gt(57,7,["#a8855f","#94765a","#b99c78","#7f6a55","#c2a784","#8c7b6b"],"#efe9dc",2.4),Yt=pi(256,256,(E,B)=>{let Z=Ii(9);for(let St=0;St<16;St++){let Wt=Z();E.fillStyle=`rgb(${104+Wt*18|0},${70+Wt*12|0},${48+Wt*9|0})`,E.fillRect(St*16,0,16,B),E.fillStyle="#3b2618",E.fillRect(St*16+14,0,2,B)}for(let St=0;St<2500;St++)E.fillStyle=`rgba(40,22,12,${Z()*.12})`,E.fillRect(Z()*B,Z()*B,1,6+Z()*14)},{repeat:!0}),$t=pi(256,256,(E,B)=>{let Z=Ii(13);for(let St=0;St<18;St++){let Wt=St*B/18;for(let Zt=-(St*53%120);Zt<B;Zt+=120+St*31%60){let le=Z();E.fillStyle=`rgb(${120+le*22|0},${80+le*14|0},${60+le*10|0})`,E.fillRect(Zt,Wt,118+St*31%60,B/18-1.6)}}for(let St=0;St<3e3;St++)E.fillStyle=`rgba(50,28,18,${Z()*.1})`,E.fillRect(Z()*B,Z()*B,10+Z()*20,1)},{repeat:!0}),wt=pi(256,256,(E,B)=>{let Z=Ii(21);E.fillStyle="#5e2716",E.fillRect(0,0,B,B);let St=B/10,Wt=B/8;for(let Zt=0;Zt<8;Zt++)for(let le=0;le<10;le++){let Re=le*St,je=Zt*Wt,qe=Z(),un=E.createLinearGradient(Re,0,Re+St,0),_n=[184+qe*20,86+qe*16,48+qe*10];un.addColorStop(0,`rgb(${_n[0]*.55|0},${_n[1]*.55|0},${_n[2]*.55|0})`),un.addColorStop(.45,`rgb(${_n[0]|0},${_n[1]|0},${_n[2]|0})`),un.addColorStop(.62,`rgb(${Math.min(255,_n[0]*1.14)|0},${_n[1]*1.12|0},${_n[2]*1.1|0})`),un.addColorStop(1,`rgb(${_n[0]*.5|0},${_n[1]*.5|0},${_n[2]*.5|0})`),E.fillStyle=un,E.fillRect(Re+1,je+2,St-2,Wt-2),E.fillStyle="rgba(40,14,6,.55)",E.fillRect(Re,je,St,3)}},{repeat:!0}),F=(E,B,Z)=>pi(128,128,(St,Wt)=>{let Zt=Ii(Z);St.fillStyle=E,St.fillRect(0,0,Wt,Wt);for(let le=0;le<3500;le++)St.fillStyle=B[Math.floor(Zt()*B.length)],St.fillRect(Zt()*Wt,Zt()*Wt,1+Zt()*1.5,1+Zt()*1.5)},{repeat:!0}),at=F("#cdc2ae",["#e6dccb","#a99b86","#bfb09a","#8f8270"],3),bt=F("#565f6b",["#79828d","#3c434c","#8b939c","#4a525c"],4),st=F("#edebe5",["#f6f4ef","#e2dfd7","#e8e5de"],5),_t=pi(128,128,(E,B)=>{E.fillStyle="#d8d3c7",E.fillRect(0,0,B,B),E.strokeStyle="#b8b2a5",E.lineWidth=2;for(let Z=0;Z<=B;Z+=B/2)E.beginPath(),E.moveTo(Z,0),E.lineTo(Z,B),E.stroke(),E.beginPath(),E.moveTo(0,Z),E.lineTo(B,Z),E.stroke()},{repeat:!0}),ft=pi(256,192,(E,B,Z)=>{let St=E.createLinearGradient(0,0,0,Z);St.addColorStop(0,"#ffe2ad"),St.addColorStop(.55,"#f4bf73"),St.addColorStop(1,"#c8813e"),E.fillStyle=St,E.fillRect(0,0,B,Z),E.fillStyle="#f7ecd6",E.fillRect(B*.1,Z*.62,B*.46,Z*.2),E.fillStyle="#8a5a36",E.fillRect(B*.1,Z*.52,B*.46,Z*.1),E.fillStyle="#fff3d8",E.beginPath(),E.arc(B*.75,Z*.34,Z*.1,0,Math.PI*2),E.fill(),E.fillStyle="#6d4a30",E.fillRect(B*.72,Z*.44,B*.06,Z*.4),E.fillStyle="#2a2b2d",E.fillRect(0,0,B,7),E.fillRect(0,Z-7,B,7),E.fillRect(0,0,7,Z),E.fillRect(B-7,0,7,Z),E.fillRect(B/2-3,0,6,Z)}),rt=(E,B={})=>X({color:E,roughness:.85,side:pn,...B}),Lt=rt("#ffffff",{map:st}),De=rt("#223044"),Ot=rt("#ffffff",{map:Yt,roughness:.75}),de=rt("#ffffff",{map:Bt,roughness:.95}),Dt=rt("#ffffff",{map:mt,roughness:.95}),Xt=rt("#ffffff",{map:wt,roughness:.7}),be=rt("#8a3b21",{roughness:.7}),Ee=rt("#ffffff",{map:$t,roughness:.8}),j=rt("#ffffff",{map:at}),Rt=rt("#ffffff",{map:bt}),Ct=rt("#ffffff",{map:_t}),zt=rt("#a9a99f"),nt=rt("#c9c4b8"),Gt=rt("#2c2e31",{roughness:.5}),ve=rt("#6e2c1f",{roughness:.6}),oe=rt("#4a4e52",{roughness:.6}),Fe=rt("#ddd8cc"),Qe=rt("#ebe8e0"),en=rt("#8d3c26"),fr=rt("#9a6a36"),Ns=rt("#56683a"),zn=rt("#3b5a33"),Xn=rt("#5b4636"),Tn=rt("#bd8e78"),bs=rt("#a9763d"),os=rt("#6b4a30"),Zn=rt("#26282b",{roughness:.45,metalness:.5}),ia=rt("#c93a24"),ul=rt("#17344d",{roughness:.06,metalness:.45}),mc=X({color:"#cfeee9",transparent:!0,opacity:.26,roughness:.05,metalness:.1,side:pn,depthWrite:!1}),sa=rt("#8fe0d2",{emissive:"#7fe7d6",emissiveIntensity:.55}),Ni=rt("#ffb24a",{emissive:"#ff9f2e",emissiveIntensity:2.2}),ji=rt("#ffdca0",{emissive:"#ffc46b",emissiveIntensity:1.8}),as=X({map:ft,emissive:"#ffffff",emissiveMap:ft,emissiveIntensity:.8,roughness:.25,side:pn}),Er=new Map,Oi=(E,B)=>{Er.has(B)||Er.set(B,[]),Er.get(B).push(E.index?E.toNonIndexed():E)},Gp=([E,B,Z])=>[E,B,-Z],ra=(E,B,Z,St,Wt,Zt)=>{let le=new ns(Z-B,Wt-St);le.translate((B+Z)/2,(St+Wt)/2,-Zt),Oi(le,E)},gc=(E,B,Z,St,Wt,Zt,le)=>{let Re=new ns(St-Z,Zt-Wt);Re.rotateY(le*Math.PI/2),Re.translate(B,(Wt+Zt)/2,-(Z+St)/2),Oi(Re,E)},gs=(E,B,Z,St,Wt,Zt,le=12,Re=Wt)=>{let je=new Gi(Re,Wt,Zt,le);je.translate(B,Z+Zt/2,-St),Oi(je,E)},ki=(E,B,Z,St,Wt,Zt,le)=>{let Re=new Wi(1,10,7);Re.scale(Wt,Zt,le),Re.translate(B,Z,-St),Oi(Re,E)},px=(E,B,Z,St,Wt=.5)=>{let Zt=Ii(Math.round(E*97+St*13));for(let le=E+.3;le<B-.1;le+=.55)ki(Zt()<.7?en:fr,le,Z+.22,St+(Zt()-.5)*Wt*.4,.38,.3+Zt()*.12,Wt*.55)},Xr=(E,B,Z,St,Wt,Zt=.55)=>{Et(Qe,E,B,Z,Z+Zt,St,Wt),px(E,B,Z+Zt,(St+Wt)/2,Wt-St)},oa=(E,B,Z,St,Wt,Zt)=>wr([[E,B],[Z,St]],[Wt,Wt],Zt),ee=4.2,Be=8.4,Jn=.6,ke=Math.min(k(32)+.45,0),jn=6.5,si=24.5,gi=27.3,mx=38,Je=44.3,Kn=36.6,We=3.65,Ln=k(Je),xn=ee+1.4;for(let E=0;E<Je-1e-6;E+=1){let B=Math.min(Je,E+1),Z=k(E),St=k(B);Ei(zt,[E,Z,1.2],[B,St,1.2],[B,St,H],[E,Z,H],[[E/2,.6],[B/2,.6],[B/2,-.4],[E/2,-.4]]),Ei(zt,[E,U,H],[B,U,H],[B,St,H],[E,Z,H])}Ei(zt,[0,U,1.2],[0,U,H],[0,k(0),H],[0,k(0),1.2]),Et(De,0,jn,U,.38,1,8.5),Et(Lt,0,jn,.38,3.95,1,8.5,4),Et(nt,-.05,jn+.05,3.95,ee,.95,8.5),Et(j,0,jn,ee,ee+.02,1,8.5);for(let E of[1.85,4.65])ra(as,E-1.1,E+1.1,.95,3,.99),Et(Gt,E-1.16,E+1.16,.89,.95,.94,1),Et(Gt,E-1.16,E+1.16,3,3.06,.94,1);qr(3.25,2.1,.97,.12,.32),qr(.35,2.1,.97,.12,.32),qr(jn-.35,2.1,.97,.12,.32),gc(as,-.01,4.2,6.4,1,2.9,-1),oa(0,1.02,jn,1.02,ee,1.05),oa(.02,1,.02,8.5,ee,1.05),oa(jn-.02,1,jn-.02,4.6,ee,1.05),gs(Qe,1.5,ee,2.6,.78,.5,24),ki(en,1.5,ee+.75,2.6,.62,.36,.62),mi(3.6,ee,2.2,Zn),mi(4.6,ee,2.5,Zn),qs(4.1,ee,3.2,.3),Et(de,jn,si,U,Jn,1.2,4.6,3),Et(Ct,jn,si,Jn,Jn+.04,1.75,4.6),Et(de,jn,si,Jn,Jn+1.05,1.2,1.75,3),Et(nt,jn-.05,si,Jn+1.05,Jn+1.15,1.15,1.8);let Bh=(si-jn)/5;for(let E=0;E<5;E++){let B=jn+(E+.5)*Bh;ra(as,B-1.15,B+1.15,Jn+.08,Jn+2.6,4.52),Et(Gt,B-1.2,B+1.2,Jn+2.6,Jn+2.68,4.5,4.56),Et(Gt,B-.03,B+.03,Jn+.08,Jn+2.6,4.49,4.53),mi(B-.75,Jn,3),mi(B+.75,Jn,3),qs(B,Jn,2.6,.28),E&&Et(de,jn+E*Bh-.2,jn+E*Bh+.2,Jn,Jn+1.75,1.75,4.5,3)}Et(Lt,jn,si,Jn,3.9,4.6,10.5,4),Et(Ot,jn,si,Jn,3.62,4.52,4.6),Ei(Ot,[jn,3.85,4.6],[si,3.85,4.6],[si,3.62,3],[jn,3.62,3],[[0,0],[9,0],[9,.8],[0,.8]]),Et(os,jn,si,3.44,3.64,2.95,3.05),Et(Ni,jn,si,3.4,3.45,2.98,3.06),Et(nt,jn,si,3.9,ee,4.45,10.5);let xc=k(25.9),zh=Math.ceil((ee-xc)/.165),gx=(ee-xc)/zh,kh=1.3+zh*.28;for(let E=0;E<zh;E++){let B=1.3+E*.28,Z=xc+(E+1)*gx;Et(Fe,si+.4,gi-.4,U,Z,B,B+.28),Et(Ni,si+.4,gi-.4,Z-.07,Z-.035,B-.02,B+.01),Et(Lt,si,si+.4,U,Z+.95,B,B+.28,4),Et(Lt,gi-.4,gi,U,Z+.18,B,B+.28,4)}wr([[gi-.2,1.3],[gi-.2,kh]],[xc+.18,ee+.18],.95),Et(Lt,si-.3,si+.4,k(24.6)-.2,Jn+2.3,.3,1.3,4),Et(Lt,gi-.4,gi+.3,k(27.4)-.2,Jn+2.3,.3,1.3,4),Et(nt,si-.35,si+.45,Jn+2.3,Jn+2.4,.25,1.35),Et(nt,gi-.45,gi+.35,Jn+2.3,Jn+2.4,.25,1.35);let dr=[29,30.8],yc=Math.max(0,Math.ceil((ke-k(29.9))/.16)),xx=yc?(ke-k(29.9))/yc:0,yx=1.2+yc*.3;Et(de,gi,dr[0],U,ke,1.2,5.6,3),Et(de,dr[1],Kn,U,ke,1.2,5.6,3),Et(de,dr[0],dr[1],U,ke,yx,5.6,3);for(let E=0;E<yc;E++){let B=1.2+E*.3;Et(Fe,dr[0],dr[1],U,k(29.9)+(E+1)*xx,B,B+.3)}Et(Ct,gi,Kn,ke,ke+.04,1.75,5.6),Et(de,gi,dr[0],ke,ke+.85,1.2,1.7,3),Et(de,dr[1],Kn-.9,ke,ke+.85,1.2,1.7,3),Et(nt,gi,dr[0],ke+.85,ke+.95,1.15,1.75),Et(nt,dr[1],Kn-.9,ke+.85,ke+.95,1.15,1.75),Et(Lt,gi,Je,ke,3.9,5.6,12.5,4),Et(Ot,gi,Kn,ke,3.9,5.52,5.6);let vc=Math.min(3.5,3.6-ke-.2);for(let[E,B]of[[27.9,31.3],[31.9,35.9]]){ra(as,E,B,ke+.05,ke+vc,5.5),Et(Gt,E-.05,B+.05,ke+vc,ke+vc+.07,5.47,5.53);for(let Z=E+(B-E)/3;Z<B-.1;Z+=(B-E)/3)Et(Gt,Z-.03,Z+.03,ke+.05,ke+vc,5.46,5.5)}for(let E of[32.3,33.1,33.9])gs(Zn,E,ke,4.9,.03,.9,5),ki(ia,E,ke+1.05,4.9,.28,.34,.28);Et(oe,gi,Kn,3.9,ee+.05,5.42,5.6),Et(Ni,gi,Kn,3.86,3.9,5.44,5.52),Et(de,0,jn,U,ee,8.5,W,3),Et(de,jn,si,U,ee,10.5,W,3),Et(de,si,gi,U,ee,kh,W,3),Et(de,gi,mx,U,ee,12.5,W,3),Et(j,0,4,ee,ee+.03,8.5,14.8);let qn=[4,18.5],nn=[5.2,14.2],Ys=7.8,Wp=2.6,Os=(nn[0]+nn[1])/2,Fs=Ys+Wp,hl=Wp/((nn[1]-nn[0])/2),Pn=.6,fl=.35,Xp=E=>Fs-hl*(E-Os),_o=Os+(Fs-Be)/hl,hi=[9.9,13.1],xs=[_o+.2,_o+3.4],Hh=xs[1]+.2;Xr(jn+.1,qn[1]-.1,ee,4.5,5.15,.5),Et(Lt,qn[0],qn[1],ee,Ys,nn[0],nn[1],4);for(let E=0;E<4;E++){let B=qn[0]+(E+.5)*(qn[1]-qn[0])/4;ra(as,B-1.3,B+1.3,ee+.45,ee+2.85,nn[0]-.02),Et(ve,B-1.42,B+1.42,ee+.33,ee+.45,nn[0]-.08,nn[0]),Et(ve,B-1.42,B+1.42,ee+2.85,ee+2.97,nn[0]-.08,nn[0]),Et(ve,B-1.42,B-1.3,ee+.45,ee+2.85,nn[0]-.08,nn[0]),Et(ve,B+1.3,B+1.42,ee+.45,ee+2.85,nn[0]-.08,nn[0]),Et(Gt,B-.03,B+.03,ee+.45,ee+2.85,nn[0]-.06,nn[0]-.02),Et(Gt,B-1.3,B+1.3,ee+2.2,ee+2.25,nn[0]-.06,nn[0]-.02),E<3&&qr(qn[0]+(E+1)*(qn[1]-qn[0])/4,ee+1.9,nn[0]-.03,.12,.34)}Et(ve,qn[0],qn[1],Ys-.5,Ys-.12,nn[0]-.08,nn[0]),Et(Ni,qn[0],qn[1],Ys-.12,Ys-.06,nn[0]-.12,nn[0]-.02),gc(as,qn[0]-.01,8.6,10.8,ee+.8,ee+2.6,-1);{let E=Ys-hl*Pn,B=qn[0]-fl,Z=qn[1]+fl,St=(Z-B)/2,Wt=Math.hypot(Os-nn[0]+Pn,Fs-E)/2;Ei(Xt,[B,E,nn[0]-Pn],[Z,E,nn[0]-Pn],[Z,Fs,Os],[B,Fs,Os],[[0,Wt],[St,Wt],[St,0],[0,0]]),Ei(Xt,[Z,E,nn[1]+Pn],[B,E,nn[1]+Pn],[B,Fs,Os],[Z,Fs,Os],[[St,Wt],[0,Wt],[0,0],[St,0]]),Ei(be,[B,E-.14,nn[0]-Pn],[Z,E-.14,nn[0]-Pn],[Z,E,nn[0]-Pn],[B,E,nn[0]-Pn]),Ei(be,[Z,E-.14,nn[1]+Pn],[B,E-.14,nn[1]+Pn],[B,E,nn[1]+Pn],[Z,E,nn[1]+Pn]);let Zt=new Gi(.17,.17,Z-B+.3,10);Zt.rotateZ(Math.PI/2),Zt.translate((B+Z)/2,Fs+.06,-Os),Oi(Zt,be);for(let[le,Re]of[[B-.1,-1],[Z+.1,1]]){let je=new bi(.7,.24,.3);je.rotateZ(Re*.55),je.translate(le+Re*.12,Fs+.25,-Os),Oi(je,be)}for(let le of qn){dx(Lt,[le,Ys,nn[0]],[le,Ys,nn[1]],[le,Fs,Os]);for(let[Re,je]of[[nn[0]-Pn,Os],[nn[1]+Pn,Os]]){let qe=Ys-hl*Pn,un=le===qn[0]?-fl:fl;Ei(be,[le+un,qe,Re],[le+un,Fs,je],[le+un,Fs+.2,je],[le+un,qe+.2,Re])}for(let Re of[nn[0]-Pn,nn[1]+Pn]){let je=new bi(.28,.5,.28),qe=le===qn[0]?-1:1;je.rotateZ(qe*.5),je.translate(le+qe*(fl+.1),Ys-hl*Pn+.25,-Re),Oi(je,be)}}for(let[le,Re,je]of[[6,10.4,3],[12.6,17,3],[10.4,12.6,1]])for(let qe=3-je;qe<3;qe++){let un=_o-.8*qe,_n=un-.8,bn=Xp(_n)+.35;Et(Ot,le,Re,Xp(un)-.2,bn-.05,_n,un,1),Et(Ee,le-.03,Re+.03,bn-.06,bn,_n-.02,un+.05),Et(Ni,le,Re,bn-.13,bn-.08,un+.01,un+.05)}for(let le of[8.2,14.8])qr(le,Be+.6,_o+.02,.14,.22);Et(Ee,qn[0],hi[0],Be-.3,Be+.03,_o,nn[1]+Pn),Et(Ee,hi[1],qn[1],Be-.3,Be+.03,_o,nn[1]+Pn),Et(Ee,hi[0],hi[1],Be-.3,Be+.03,_o,xs[0]),Et(ul,hi[0],hi[1],Be-.6,Be-.08,xs[0],xs[1]),Et(nt,hi[0]-.2,hi[1]+.2,Be-.1,Be+.06,xs[1],xs[1]+.2),Et(nt,hi[0]-.2,hi[0],Be-.1,Be+.06,xs[0],xs[1]),Et(nt,hi[1],hi[1]+.2,Be-.1,Be+.06,xs[0],xs[1]),Xr(7.4,hi[0]-.3,Be,xs[1]-.6,xs[1]+.9,.6),Xr(hi[1]+.3,15.6,Be,xs[1]-.6,xs[1]+.9,.6)}let Ss=[35.3,37.3];Et(Dt,0,hi[0]-.2,ee,Be,nn[1]+Pn,W,3),Et(Dt,hi[1]+.2,Ss[0],ee,Be,nn[1]+Pn,W,3),Et(Dt,hi[0]-.2,hi[1]+.2,ee,Be,Hh,W,3),Et(Dt,hi[0]-.2,hi[1]+.2,ee,Be-.6,nn[1]+Pn,Hh,3),Et(Dt,qn[1],20.5,ee,Be,12.5,nn[1]+Pn,3),Et(j,0,hi[0]-.2,Be,Be+.03,nn[1]+Pn,W),Et(j,hi[1]+.2,Ss[0],Be,Be+.03,nn[1]+Pn,W),Et(j,hi[0]-.2,hi[1]+.2,Be,Be+.03,Hh,W),Et(j,qn[1],20.5,Be,Be+.03,12.5,nn[1]+Pn),Et(Ee,15.8,18.3,Be+.02,Be+.05,nn[1]+Pn,W-1),oa(0,nn[1]+Pn+.02,qn[0],nn[1]+Pn+.02,Be,1.05);{for(let Z of[-1,1])for(let St of[-1,1]){let Wt=new bi(.06,2.3,.06);Wt.rotateX(St*.18),Wt.translate(2.4+Z*1,Be+1.1,-(19.5+St*.2)),Oi(Wt,Zn)}Et(Zn,2.4-1.05,2.4+1.05,Be+2.2,Be+2.26,19.5-.05,19.5+.05),Ei(oe,[2.4-1.2,Be+2.35,19.5-.8],[2.4+1.2,Be+2.35,19.5-.8],[2.4+1.2,Be+2.1,19.5+.8],[2.4-1.2,Be+2.1,19.5+.8]),Et(oe,2.4-.8,2.4+.8,Be+.55,Be+.7,19.5-.25,19.5+.25)}qs(6.5,Be,21.5,.45),mi(5.8,Be,21.5,Zn),mi(7.2,Be,21.5,Zn),Et(Ee,qn[1],si,ee,ee+.05,4.6,12.5),Et(Ee,si,gi,ee,ee+.05,kh,12.5),Et(Ee,gi,Je,ee,ee+.05,5.6,12.5),Et(Ee,Kn,Je,ee,ee+.05,We,5.6),oa(qn[1],4.62,si,4.62,ee,1.05),wr([[gi,5.62],[Kn,5.62],[Kn,We+.02],[Je-.02,We+.02],[Je-.02,12.5]],[ee,ee,ee,ee,ee],1.05);{gs(Xn,21.6,ee,9.3,.16,1.6,8,.2);let Z=new Gi(.09,.13,1.4,6);Z.rotateZ(.7),Z.translate(21.6+.45,ee+1.7,-9.3),Oi(Z,Xn);for(let[St,Wt,Zt,le]of[[-.6,1.2,.1,1],[.5,1.7,-.1,1.15],[1.2,2.25,.2,.9],[-.1,2.45,0,.95],[.3,3,.05,.7]])ki(zn,21.6+St,ee+Wt,9.3+Zt,le,.22,le*.8);Et(Lt,21.6-1.3,21.6+1.3,ee,ee+.4,9.3-1.3,9.3+1.3,4),ki(en,21.6+.9,ee+.55,9.3+.9,.5,.3,.45),ki(fr,21.6-.8,ee+.55,9.3+.8,.45,.28,.4)}Et(Rt,23.5,33.5,ee+.03,ee+.08,9.1,11.2,1.5);for(let E of[25.2,28.6,32])for(let B of[9.4,10.2,11])Et(Ct,E-.45,E+.45,ee+.05,ee+.11,B-.28,B+.28,1);Xr(19,22.8,ee,11.4,12.3),Xr(24.6,28.4,ee+.02,11.55,12.3),Xr(30.2,33.8,ee+.02,11.55,12.3);for(let E of[26.2,31.2])Et(Tn,E,E+1.7,ee+.05,ee+.5,7.25,7.7,1);{let E=new Gi(.62,.72,.1,9);E.translate(28.9,ee+.72,-7.5),Oi(E,os),gs(os,28.9,ee+.05,7.5,.18,.67,7)}qs(34.6,ee+.05,8.2,.4),mi(33.9,ee+.05,8.2,Zn),mi(35.3,ee+.05,8.2,Zn),qs(36.7,ee+.05,10.2,.4),mi(36,ee+.05,10.2,Zn),mi(37.4,ee+.05,10.2,Zn),qs(41.3,ee+.05,8.4,.45),mi(40.6,ee+.05,8.4,Zn),mi(42,ee+.05,8.4,Zn),qs(39.2,ee+.05,5,.4),mi(38.5,ee+.05,5,Zn),mi(39.9,ee+.05,5,Zn);let Hi=[20.5,35],Qn=[12.5,18],Yr=7.6;Et(Lt,Hi[0],Hi[1],ee,Yr,Qn[0],Qn[1],4),Et(oe,Hi[0],Hi[1],ee,ee+.14,Qn[0]-.06,Qn[0]);for(let[E,B]of[[21.3,23.9],[25.5,28.1],[29.3,33.3]])ra(as,E,B,ee+.08,ee+2.75,Qn[0]-.02),Et(Gt,E-.06,B+.06,ee+2.75,ee+2.83,Qn[0]-.07,Qn[0]),Et(Gt,E-.06,E,ee+.08,ee+2.75,Qn[0]-.07,Qn[0]),Et(Gt,B,B+.06,ee+.08,ee+2.75,Qn[0]-.07,Qn[0]),Et(Gt,(E+B)/2-.03,(E+B)/2+.03,ee+.08,ee+2.75,Qn[0]-.06,Qn[0]-.02);for(let E of[24.7,28.7,34.1])qr(E,ee+1.3,Qn[0]-.03,.06,1.3);Et(oe,Hi[0]-.3,Hi[1]+.3,Yr,Be,Qn[0]-1,Qn[1]+.2),Et(Ni,Hi[0]-.3,Hi[1]+.3,Yr-.05,Yr,Qn[0]-1,Qn[0]-.94),Et(Ni,Hi[0]-.3,Hi[0]-.24,Yr-.05,Yr,Qn[0]-1,Qn[1]);for(let E=Hi[0]+1;E<Hi[1];E+=2.4)Et(ji,E-.09,E+.09,Yr-.03,Yr,Qn[0]-.62,Qn[0]-.44);Et(j,Hi[0],Hi[1],Be,Be+.03,Qn[0]-1,Qn[1]);{let E=[[qn[1],12.52],[Hi[0]-.3,12.52]];for(let B=1;B<=8;B++){let Z=B/8*Math.PI/2;E.push([Hi[0]-.3+2.2*Math.sin(Z),Qn[0]-.98+1*Math.cos(Z)])}E.push([Hi[1]+.3,Qn[0]-.98]),wr(E,E.map(()=>Be),1.05)}qs(24,Be+.03,14.5,.45),mi(23.3,Be+.03,14.5,Zn),mi(24.7,Be+.03,14.5,Zn),qs(30,Be+.03,15.2,.45),mi(29.3,Be+.03,15.2,Zn),mi(30.7,Be+.03,15.2,Zn);let vx=rt("#34363a",{roughness:.95}),qp=rt("#e9e7df",{roughness:.8}),_x=rt("#2b3440"),Yp=rt("#a8a39a",{roughness:.95}),Mx=rt("#bdb2a0",{roughness:.95}),bx=rt("#ddd6c8",{roughness:.8}),Vh=rt("#c9cdd1",{roughness:.35,metalness:.12}),Gh=rt("#1f262c",{roughness:.1,metalness:.3}),Wh=rt("#18191b"),$p=rt("#f2f3f1",{roughness:.4}),Sx=rt("#3f7dff",{emissive:"#3d78ff",emissiveIntensity:1.6}),Zp=rt("#4c3a2c",{roughness:1}),Ex=rt("#2e4b2c",{roughness:.95}),Jp=rt("#3a5b35",{roughness:.95}),wx=rt("#4a6c3f",{roughness:.95}),jp=rt("#5d5a55",{roughness:.7}),Tx=rt("#a8743f",{roughness:.6}),Kp=rt("#eeebe4"),Ax=rt("#6c6a66",{roughness:.9}),Rx=rt("#5f7a3e",{roughness:1}),Cx=rt("#b9bbb8",{roughness:.5}),Qp=rt("#d2311f",{emissive:"#8a150a",emissiveIntensity:.55,roughness:.6}),tm=rt("#e67a2c",{emissive:"#8a3a0c",emissiveIntensity:.5,roughness:.6}),Px=rt("#e8c74c",{emissive:"#7d6414",emissiveIntensity:.45,roughness:.6}),dl=(E,B,Z,St,Wt=St)=>{let Zt=new V(B[0],B[1],-B[2]),le=new V(Z[0],Z[1],-Z[2]),Re=le.clone().sub(Zt),je=Re.length(),qe=new Gi(Wt,St,je,7);qe.translate(0,je/2,0),qe.applyQuaternion(new vs().setFromUnitVectors(new V(0,1,0),Re.normalize())),qe.translate(Zt.x,Zt.y,Zt.z),Oi(qe,E)},Xh=(E,B=0)=>X({map:E,roughness:.55,emissive:B?"#ffffff":"#000000",emissiveMap:B?E:null,emissiveIntensity:B,side:pn}),qh=(E,B,Z,St,Wt,Zt,{emissive:le=0}={})=>{let Re=new $e(new ns(Z-B,Wt-St),Xh(E,le));return Re.position.set((B+Z)/2,(St+Wt)/2,-Zt+.01),tt.add(Re),Re},em=(E,B,Z,St,Wt,Zt,{emissive:le=0}={})=>{let Re=new $e(new ns(St-Z,Zt-Wt),Xh(E,le));return Re.rotation.y=Math.PI/2,Re.position.set(B,(Wt+Zt)/2,-(Z+St)/2),tt.add(Re),Re},Yh='"Xingkai SC","STXingkai","Kaiti SC","STKaiti","KaiTi",serif',wi=E=>k(E)+.03,_c=Ln+3.3,Bs=ee-.9,ti=12.5,Fi=19.9,$h=Math.max(1,Math.ceil((ke-Ln)/.165)),nm=(ke-Ln)/$h,Mc=.38,zs=Je-$h*Mc;Et(Lt,Kn,Je,ke,3.9,We,5.6,4),Et(de,Kn,Je-.42,U,ke,We,5.6,3),Et(Dt,Kn,Je-.01,U,ke+.06,We-.08,We,2),Et(Ot,Kn,Je,ke+.06,3.9,We-.08,We,1),Et(Ot,Kn-.08,Kn,ke,3.9,We,5.6,1);{let E=zs+.35,B=Je-1.35;ra(as,E,B,ke+.45,ke+2.85,We-.1);for(let[Z,St,Wt,Zt]of[[E-.15,B+.15,ke+.3,ke+.45],[E-.15,B+.15,ke+2.85,ke+3],[E-.15,E,ke+.3,ke+3],[B,B+.15,ke+.3,ke+3],[(E+B)/2-.05,(E+B)/2+.05,ke+.45,ke+2.85]])Et(Tx,Z,St,Wt,Zt,We-.17,We-.08);Et(Gt,E-.25,B+.25,ke+.2,ke+3.1,We-.1,We-.08);for(let Z of[Kn+.8,Je-.6])Et(ji,Z-.03,Z+.03,ke+1.2,ke+2.6,We-.12,We-.08)}gc(as,Kn-.09,We+.35,We+1.45,ke+.05,ke+2.55,-1),Et(Gt,Kn-.12,Kn-.08,ke+2.55,ke+2.65,We+.3,We+1.5),qh(pi(128,72,(E,B,Z)=>{E.fillStyle="#1d3f6e",E.fillRect(0,0,B,Z),E.fillStyle="#fff",E.font='600 18px "PingFang SC",sans-serif',E.textAlign="center",E.fillText("\u51E4\u5F62\u65B0\u6751",B/2,28),E.font='700 28px "PingFang SC",sans-serif',E.fillText("19",B/2,62)}),Je-.55,Je-.2,ke+.1,ke+.32,We-.1),Et(oe,Kn,Je,3.9,ee+.05,We-.35,We),Et(Kp,Kn,Je,3.88,3.9,We-.33,We),Et(Ni,Kn,Je,3.84,3.88,We-.35,We-.3);for(let E=0;E<$h;E++){let B=Je-E*Mc,Z=B-Mc,St=Ln+(E+1)*nm;Et(Yp,Z,B+.02,U,St,1.75,We,1),Et(Gt,Z,Z+.025,St-.03,St+.004,1.75,We)}Et(bx,Kn,zs,ke,ke+.04,1.75,We,1),Et(de,Kn,zs,U,ke,1.75,We,3);{let E=Z=>Z<=zs?ke+.9:Ln+(Math.floor((Je-Z)/Mc)+1)*nm+.9,B=Ii(733);for(let Z=Kn-.9;Z<Je-.01;Z+=.62){let St=Math.min(Je,Z+.6),Wt=E(Math.min(Z+.3,Je-.01))+(B()-.5)*.06;Et(B()<.5?Mx:Yp,Z,St,U,Wt,1.2,1.75,1),Et(nt,Z-.01,St+.01,Wt,Wt+.07,1.18,1.77)}for(let[Z,St]of[[zs-.8,1],[zs+.5,.8],[zs+2.6,1],[Je-.9,.8]]){let Wt=E(Z)+.07;gs(jp,Z,Wt,1.48,.16*St,.32*St,10,.12*St),ki(jp,Z,Wt+.42*St,1.48,.13*St,.15*St,.13*St)}}{let E=zs-1.45;Et(Lt,E,E+.55,ke,ke+1.35,We-.6,We-.05,4),Et(ji,E+.04,E+.51,ke+1.35,ke+1.8,We-.56,We-.09),Et(Gt,E,E+.55,ke+1.8,ke+1.86,We-.6,We-.05);for(let B of[.14,.27,.4])Et(Gt,E+B,E+B+.02,ke+1.36,ke+1.79,We-.61,We-.59);Et(Qe,E+.65,zs,ke,ke+.4,We-.55,We-.05);for(let B=E+.8;B<zs-.1;B+=.33)ki(Ns,B,ke+.72,We-.3,.3,.38,.26);gs(Xn,zs-.35,ke+.4,We-.3,.05,1.4,6);for(let[B,Z]of[[0,1.9],[.2,1.6],[-.2,1.7]])ki(Ns,zs-.35+B,ke+Z,We-.3,.35,.45,.3)}Et(_x,Je-.4,Je,U,Ln+1.25,We,12.5),Et(Lt,Je-.4,Je,Ln+1.25,ke,We,12.5,4),Et(oe,Je-.35,Je+.12,3.9,ee+.05,We,12.5),Et(Ni,Je+.08,Je+.13,3.86,3.9,We,12.5),em(pi(200,250,(E,B,Z)=>{E.fillStyle="#24211e",E.fillRect(0,0,B,Z),E.strokeStyle="#4a443c",E.lineWidth=4,E.strokeRect(6,6,B-12,Z-12),E.fillStyle="#d8b56a",E.font=`70px ${Yh}`,E.textAlign="center",E.textBaseline="middle",E.fillText("\u5C45",B*.4,Z*.24),E.fillText("\u4E4B",B*.62,Z*.5),E.fillText("\u6797",B*.42,Z*.76),E.font="10px sans-serif",E.fillText("JU ZHI LIN",B*.24,Z*.5)}),Je+.02,We+.3,We+1.2,Ln+1.75,Ln+2.85),Et(oe,Je,Je+.16,Ln+2.95,Ln+3.07,We+.6,We+.9);for(let[E,B]of[[We+2,We+4.2],[We+4.8,We+6.4]]){gc(as,Je+.01,E,B,Ln+2.4,Ln+4.7,1);for(let[Z,St,Wt,Zt]of[[E-.06,B+.06,Ln+2.34,Ln+2.4],[E-.06,B+.06,Ln+4.7,Ln+4.76],[E-.06,E,Ln+2.4,Ln+4.7],[B,B+.06,Ln+2.4,Ln+4.7],[(E+B)/2-.03,(E+B)/2+.03,Ln+2.4,Ln+4.7]])Et(Gt,Je,Je+.07,Wt,Zt,Z,St)}for(let E of[We+1.6,We+4.5,We+6.8])Et(ji,Je,Je+.05,Ln+2.6,Ln+4.2,E-.03,E+.03);Et($p,Je,Je+.3,Ln+2.5,Ln+3.05,We+7.3,We+7.95),em(pi(96,64,(E,B,Z)=>{E.fillStyle="#e9eae7",E.fillRect(0,0,B,Z),E.fillStyle="#55585a",E.beginPath(),E.arc(B*.42,Z/2,Z*.4,0,Math.PI*2),E.fill(),E.strokeStyle="#e9eae7",E.lineWidth=2;for(let St=4;St<Z*.4;St+=4)E.beginPath(),E.arc(B*.42,Z/2,St,0,Math.PI*2),E.stroke()}),Je+.31,We+7.32,We+7.93,Ln+2.52,Ln+3.03),Et(Cx,Je,Je+.2,Ln+.85,Ln+1.95,We+7.4,We+8),gs(Lt,Je+.08,U,We+.1,.055,ee-U-.3,8);let im=E=>[(E[0]-S[0])*A[0]+(E[1]-S[1])*A[1],(E[0]-S[0])*I[0]+(E[1]-S[1])*I[1]],Lx=E=>{let B=-1e9;for(let Z of e.roads)if(!["footway","path","steps","pedestrian"].includes(Z.kind))for(let St=1;St<Z.pts.length;St++){let Wt=im(Z.pts[St-1]),Zt=im(Z.pts[St]);if((Wt[0]-E)*(Zt[0]-E)>0||Wt[0]===Zt[0])continue;let le=Wt[1]+(Zt[1]-Wt[1])*(E-Wt[0])/(Zt[0]-Wt[0]);le>-10&&le<8&&(B=Math.max(B,le+Z.width/2))}return B},bc=E=>Math.max(H,Lx(E)-.3);for(let E=Je;E<N-1e-6;E+=.5){let B=Math.min(N,E+.5),Z=bc(E),St=bc(B);Ei(vx,[E,wi(E),ti],[B,wi(B),ti],[B,wi(B),St],[E,wi(E),Z],[[E/2,ti/2],[B/2,ti/2],[B/2,St/2],[E/2,Z/2]]),Ei(zt,[E,U,Z],[B,U,St],[B,wi(B),St],[E,wi(E),Z])}Ei(zt,[N,U,bc(N)],[N,U,ti],[N,wi(N),ti],[N,wi(N),bc(N)]);let pl=[44.6,47.2,49.8,52.4,55,57.6],aa=ti-5.3,_i=pl[1];for(let E of pl)Ei(qp,[E-.06,wi(E)+.02,ti-.05],[E+.06,wi(E)+.02,ti-.05],[E+.06,wi(E)+.02,aa],[E-.06,wi(E)+.02,aa]);for(let E=pl[0]-.06;E<pl.at(-1)+.06-1e-6;E+=.5){let B=Math.min(pl.at(-1)+.06,E+.5);Ei(qp,[E,wi(E)+.02,aa+.06],[B,wi(B)+.02,aa+.06],[B,wi(B)+.02,aa-.06],[E,wi(E)+.02,aa-.06])}{let E=_i+1.3,B=.95,Z=ti-.4,St=Z-4.7,Wt=wi(E);Et(Vh,E-B,E+B,Wt+.34,Wt+1,St,Z),Et(Vh,E-B+.04,E+B-.04,Wt+.5,Wt+.98,St-.02,St+.3),Et(Gh,E-B+.1,E+B-.1,Wt+1,Wt+1.56,St+1.45,Z-.5),Et(Vh,E-B+.14,E+B-.14,Wt+1.56,Wt+1.64,St+1.5,Z-.55),Ei(Gh,[E-B+.1,Wt+1,St+.85],[E+B-.1,Wt+1,St+.85],[E+B-.14,Wt+1.56,St+1.45],[E-B+.14,Wt+1.56,St+1.45]),Et(Ni,E-B+.2,E+B-.2,Wt+.84,Wt+.88,St-.03,St);for(let le of[E-B+.04,E+B-.04])for(let Re of[St+.95,Z-.95]){let je=new Gi(.37,.37,.26,16);je.rotateZ(Math.PI/2),je.translate(le,Wt+.37,-Re),Oi(je,Wh)}let Zt=wi(_i);Et($p,_i-.3,_i+.3,Zt+.45,Zt+1.2,ti-.28,ti),Et(Gh,_i-.1,_i+.1,Zt+.88,Zt+1.06,ti-.3,ti-.28),Et(Sx,_i-.26,_i-.22,Zt+.52,Zt+1.1,ti-.3,ti-.28),dl(Lt,[Je,wi(Je)+.14,ti-.08],[_i-.3,Zt+.14,ti-.08],.045),dl(Wh,[_i+.22,Zt+.52,ti-.3],[_i+.55,Zt+.08,ti-.9],.02),dl(Wh,[_i+.55,Zt+.08,ti-.9],[E-B,Wt+.8,Z-.7],.02)}let Es=ti+.32,Mo=ti+.58;Et(de,Je,N,U,_c,ti,Es,2.4),Et(nt,Je,N,_c,_c+.08,ti-.05,Es),Et(de,Je,N,_c,Bs,Es,Mo,2.4),Et(Lt,Je,N,Bs,xn+.1,Es,Mo,4),Et(nt,Je,N,xn+.1,xn+.18,Es-.04,Mo+.04),wr([[38,12.52],[Je,12.52],[Je,Mo+.02],[N,Mo+.02]],[xn+.1,xn+.1,xn+.1,xn+.1],1.05);{Et(oe,_i-1.85,_i+1.85,Bs+.62,Bs+1.72,Es-.1,Es),qh(pi(512,176,(E,B,Z)=>{E.fillStyle="#141414",E.fillRect(0,0,B,Z),E.strokeStyle="#3a3a3a",E.lineWidth=6,E.strokeRect(3,3,B-6,Z-6),E.fillStyle="#fbfbf6",E.shadowColor="#ffffff",E.shadowBlur=10,E.font=`120px ${Yh}`,E.textAlign="center",E.textBaseline="middle",E.fillText("\u5C45\u4E4B\u6797",B/2,Z/2+6)}),_i-1.75,_i+1.75,Bs+.67,Bs+1.67,Es-.11,{emissive:.9}),Et(oe,_i-2.6,_i+2.6,Bs+.1,Bs+.5,Es-.06,Es),qh(pi(700,52,(E,B,Z)=>{E.fillStyle="#101318",E.fillRect(0,0,B,Z),E.fillStyle="#f5f7ff",E.shadowColor="#bcd0ff",E.shadowBlur=6,E.font='700 30px "PingFang SC",sans-serif',E.textBaseline="middle",E.fillText("173 5664 8281",18,Z/2+1),E.fillStyle="#3a3e46",E.fillRect(262,6,4,Z-12),E.fillStyle="#f5f7ff",E.font='700 32px "PingFang SC",sans-serif',E.fillText("\u9690\u4E8E\u5C71\u6797  \u5F52\u4E8E\u81EA\u7136",290,Z/2+1)}),_i-2.5,_i+2.5,Bs+.13,Bs+.47,Es-.07,{emissive:1});for(let E of[_i-1.9,_i+1.9])Et(ji,E-.08,E+.08,Bs-.8,Bs-.5,Es-.06,Es)}Et(de,38,Je,U,xn,12.5,Fi,3),Et(Lt,38,Je,ee,xn+.1,12.42,12.5,4),Et(Lt,37.92,38,ee,xn+.1,12.5,14.1,4),Et(de,Ss[0],38,U,xn,15.3,Fi,3),Et(Lt,Ss[0],38,ee,xn+.1,15.22,15.3,4),Et(j,Ss[0],38,xn,xn+.03,15.3,Fi),Et(j,38,Je,xn,xn+.03,12.5,Fi),Et(de,Je,N,U,xn,Mo,Fi,3),Et(j,Je,N,xn,xn+.03,Mo,Fi),wr([[38,14.1],[38,12.52]],[xn+.1,xn+.1],1.05),wr([[Ss[0],15.32],[37.2,15.32]],[xn+.1,xn+.1],1.05),qs(42.2,xn+.03,13.7,.45),mi(41.5,xn+.03,13.7,os),mi(42.9,xn+.03,13.7,os),gs(Zn,43.1,xn+.03,14.9,.03,2.2,6),gs(Kp,43.1,xn+1.2,14.9,.02,1.1,10,.13);for(let[E,B,Z]of[[39,40.8,17.2],[45.4,47.2,19.3]])Et(Tn,E,B,xn+.03,xn+.48,Z,Z+.45,1);qs(51.5,xn+.03,15.6,.45),mi(50.8,xn+.03,15.6,os),mi(52.2,xn+.03,15.6,os),Et(Ee,Ss[0]-.3,38,ee,ee+.05,12.5,15.3);{let E=Math.max(1,Math.ceil((xn-ee)/.16)),B=(xn-ee)/E,Z=Zt=>[36.4+1.6*(1-Math.cos(Math.PI*Zt/2)),12+2.35*Math.sin(Math.PI*Zt/2)],St=[[],[]],Wt=[];for(let Zt=0;Zt<E;Zt++){let le=Z(Zt/E),Re=Z((Zt+1)/E),je=ee+(Zt+1)*B,qe=[(le[0]+Re[0])/2,(le[1]+Re[1])/2],un=Math.hypot(Re[0]-le[0],Re[1]-le[1]),_n=new bi(1.4,je-ee+.3,Math.max(.28,un));_n.translate(0,-(je-ee+.3)/2,0),_n.rotateY(Math.atan2(Re[0]-le[0],-(Re[1]-le[1]))),_n.translate(qe[0],je,-qe[1]),Oi(_n,Fe);let bn=new bi(1.36,.035,.03);bn.rotateY(Math.atan2(Re[0]-le[0],-(Re[1]-le[1]))),bn.translate(le[0],je-.06,-le[1]),Oi(bn,Ni);let In=-(Re[1]-le[1])/un,Nn=(Re[0]-le[0])/un;for(let Mi of[0,1])St[Mi].push([qe[0]+(Mi?1:-1)*.72*In,qe[1]+(Mi?1:-1)*.72*Nn]);Wt.push(je)}for(let Zt of[0,1])wr(St[Zt],Wt.map(le=>le+.05),1)}for(let[E,B,Z]of[[35.55,13,.7],[35.75,14.2,.9],[36.2,15,.55]])ki(Ax,E,ee+Z*.5,B,Z,Z*.7,Z*.8);Et(Rx,Ss[0]-.3,36.2,ee+.05,ee+.08,12.6,15.2),gs(Xn,35.5,ee,14.8,.06,1.6,6),ki(en,35.5,ee+1.9,14.8,.55,.6,.5);{let E=Math.max(1,Math.ceil((Be-xn)/.165)),B=(Be-xn)/E,Z=.28,St=Ss[0]+E*Z;for(let Wt=0;Wt<E;Wt++){let Zt=St-Wt*Z,le=Zt-Z,Re=xn+(Wt+1)*B;Et(Fe,le,Zt,xn,Re,18.45,Fi-.02,1),Et(Ni,le-.01,le+.01,Re-.07,Re-.04,18.47,Fi-.05)}wr([[St,18.43],[Ss[0],18.43]],[xn+.05,Be+.05],1)}Et(Dt,Ss[0],N,U,Be,Fi,W,3),Et(j,Ss[0],N,Be,Be+.03,Fi,W),oa(Ss[0],Fi+.02,N,Fi+.02,Be,1.05),Xr(37.5,43.9,Be,Fi+.4,Fi+1.3),Xr(47.7,56,Be,Fi+.4,Fi+1.3),qr(45.5,xn+2.6,Fi-.03,.22,.4);{let Z=Ii(1771),St=17,Wt=Be;gs(Dt,45.8,Wt,21.3,1.1,.35,20),dl(Zp,[45.8,Wt,21.3],[45.8+.35,Wt+St*.86,21.3-.25],.55,.16);let Zt=[[4.8,5.4],[6.6,6],[8.4,5.6],[10.2,4.9],[11.9,4.1],[13.5,3.1],[15,2.1],[16.3,1.1]],le=[];for(let[qe,un]of Zt){let _n=Math.max(3,Math.round(un*1.7)),bn=45.8+qe*.02,In=21.3-qe*.015;for(let Nn=0;Nn<_n*2;Nn++){let Mi=Nn/(_n*2)*Math.PI*2+Z()*.9,ws=un*(.25+.6*Z()),Ts=bn+Math.cos(Mi)*ws,ks=In+Math.sin(Mi)*ws*.9,$r=Wt+qe+(Z()-.3)*.9,ls=un*(.22+.16*Z())+.55;ki(Z()<.35?Ex:Jp,Ts,$r,ks,ls,.75+.55*Z(),ls*(.85+.3*Z())),Z()<.5&&ki(wx,Ts+(Z()-.5)*.8,$r+.55,ks+(Z()-.5)*.8,ls*.6,.45+.3*Z(),ls*.55),qe<12&&Nn%2&&dl(Zp,[bn,$r-.3,In],[bn+(Ts-bn)*.8,$r-.1,In+(ks-In)*.8],.12,.06),qe<9&&Nn%2&&le.push([Ts-Math.cos(Mi)*.6,$r-.55,ks-Math.sin(Mi)*.6])}ki(Jp,bn,Wt+qe+.35,In,un*.4,.8,un*.4)}let Re=[Qp,tm,Px,Qp,tm];for(let[qe,un,_n]of le)for(let bn=0,In=3+Math.floor(Z()*3);bn<In;bn++){let Nn=.24+.06*Z();ki(Re[Math.floor(Z()*Re.length)],qe,un-.35-bn*.62,_n,Nn,Nn*.88,Nn)}let je=new $e(new ns(.5,2.2),Xh(pi(96,420,(qe,un,_n)=>{qe.fillStyle="#f3efe6",qe.fillRect(0,0,un,_n),qe.fillStyle="#1b1b1b",qe.font=`62px ${Yh}`,qe.textAlign="center",qe.textBaseline="middle",[..."\u65E0\u4E8B\u5C0F\u795E\u4ED9"].forEach((bn,In)=>qe.fillText(bn,un/2,48+In*80))})));je.position.set(45.8+2.3,Wt+3.4,-(21.3-2.4)),je.rotation.y=1.2,tt.add(je)}Et(Qe,13.5,27,Be,Be+.45,W-1.3,W-.25);for(let E=13.8;E<26.8;E+=.62)ki(Ns,E,Be+.95,W-.78,.42,.55,.42);for(let E of[16,16.9,17.8,18.7])mi(E,Be+.03,W-2.1,os);Et(Ot,5,27,Be,12.6,W-.22,W,1),Et(oe,5,27,12.6,12.72,W-.3,W);for(let E=6.5;E<27;E+=3)qr(E,10.7,W-.25,.22,.42);let sm={left:E=>E<1?k(0):E<nn[1]+Pn?ee:Be,right:E=>E<ti?wi(N):E<Fi?xn:Be,back:()=>Be},Zh=(E,B,Z,St)=>{for(let Wt=1;Wt<B.length;Wt++){let[Zt,le]=[B[Wt-1],B[Wt]],Re=Z(Zt),je=Z(le),qe=K(Zt[0],Zt[1]),un=K(le[0],le[1]);if(Math.max(qe-Re,un-je)<.05)continue;let _n=[Zt[0],Math.min(Re,qe)-.3,Zt[1]],bn=[le[0],Math.min(je,un)-.3,le[1]],In=[le[0],Math.max(je,un)+.15,le[1]],Nn=[Zt[0],Math.max(Re,qe)+.15,Zt[1]],Mi=Math.hypot(le[0]-Zt[0],le[1]-Zt[1]),ws=[[0,_n[1]/3],[Mi/3,bn[1]/3],[Mi/3,In[1]/3],[0,Nn[1]/3]];St>0?Ei(E,_n,bn,In,Nn,ws):Ei(E,bn,_n,Nn,In,ws);let Ts=-(le[1]-Zt[1])/Mi*.2,ks=(le[0]-Zt[0])/Mi*.2;Ei(nt,[Zt[0]-Ts,Nn[1],Zt[1]-ks],[le[0]-Ts,In[1],le[1]-ks],[le[0]+Ts,In[1],le[1]+ks],[Zt[0]+Ts,Nn[1],Zt[1]+ks])}},Jh=(E,B,Z=Math.ceil(Math.hypot(B[0]-E[0],B[1]-E[1])/1.25))=>[...Array(Z+1)].map((St,Wt)=>[E[0]+(B[0]-E[0])*Wt/Z,E[1]+(B[1]-E[1])*Wt/Z]);Zh(Dt,Jh([0,H],[0,W]),E=>sm.left(E[1]),1),Zh(de,Jh([N,H],[N,W]),E=>sm.right(E[1]),-1),Zh(Dt,Jh([0,W],[N,W]),()=>Be,1);for(let[E,B]of Er){let Z=0;for(let qe of B)Z+=qe.attributes.position.count;let St=new Float32Array(Z*3),Wt=new Float32Array(Z*3),Zt=new Float32Array(Z*2),le=0;for(let qe of B)St.set(qe.attributes.position.array,le*3),Wt.set(qe.attributes.normal.array,le*3),qe.attributes.uv&&Zt.set(qe.attributes.uv.array,le*2),le+=qe.attributes.position.count;let Re=new wn;Re.setAttribute("position",new Yn(St,3)),Re.setAttribute("normal",new Yn(Wt,3)),Re.setAttribute("uv",new Yn(Zt,2)),Re.computeBoundingSphere();let je=new $e(Re,E);je.castShadow=!E.transparent&&E!==Ni&&E!==ji,je.receiveShadow=!E.transparent,tt.add(je)}{let E=new Rn,B=X({color:"#c3302a",emissive:"#8f160f",emissiveIntensity:.55,roughness:.35}),Z=new $e(new Wi(1.5,24,16),B),St=new $e(new co(1.32,3.2,24),B),Wt=new $e(new Wi(.62,16,12),X({color:"#fff4dc",emissive:"#ffe3a8",emissiveIntensity:.6}));St.rotation.x=Math.PI,St.position.y=1.6,Z.position.y=3.9,Wt.position.set(0,3.9,1.2),E.add(St,Z,Wt);let Zt=J(25,11);E.position.set(Zt[0],q+15.5,Zt[1]),E.userData={base:q+15.5,head:5.4},ie.add(E),zr=E}Ls.set(g.n,q+15.5+5.4),g.modelNote="\u4E09\u7EF4\u6A21\u578B\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u548C\u822A\u62CD\u56FE\u5EFA\u9020\uFF1A\u4E00\u5C42\u767D\u8272\u8F6C\u89D2\u623F\u3001\u4E94\u95F4\u5E26\u77F3\u5899\u5C0F\u9662\u7684\u5BA2\u623F\u3001\u706F\u5149\u76F4\u68AF\u4E0E\u73BB\u7483\u95E8\u5927\u5802\uFF1B\u4E1C\u5934\u8336\u5BA4\u4E34\u8DEF\u4E00\u9762\u4E3A\u77F3\u6750\u52D2\u811A\u3001\u6728\u9970\u9762\u548C\u6728\u6846\u5927\u7A97\uFF0C\u5165\u6237\u77F3\u9636\u6CBF\u8336\u5BA4\u5411\u897F\u4E0A\u5230\u524D\u9662\uFF0C\u5916\u4FA7\u662F\u5927\u5757\u82B1\u5C97\u5CA9\u6321\u5899\u548C\u5C0F\u77F3\u50E7\u50CF\uFF1B\u8336\u5BA4\u4E1C\u5C71\u5899\u767D\u5899\u6DF1\u84DD\u52D2\u811A\uFF0C\u6302\u201C\u5C45\u4E4B\u6797\u201D\u7AD6\u533E\uFF0C\u9762\u671D\u505C\u8F66\u573A\uFF1B\u505C\u8F66\u573A\u671D\u5357\uFF0C\u4E00\u6392\u8F66\u4F4D\u5782\u76F4\u4E8E\u5317\u4FA7\u4E24\u7EA7\u6BDB\u77F3\u6321\u5899\uFF0C\u8F66\u5934\u671D\u5357\uFF0C\u5145\u7535\u6869\u6302\u5728\u6321\u5899\u4E0A\u3001\u6B63\u4E0A\u65B9\u662F\u53D1\u5149\u62DB\u724C\u201C\u5C45\u4E4B\u6797\u201D\u548C\u201C173 5664 8281\u3000\u9690\u4E8E\u5C71\u6797 \u5F52\u4E8E\u81EA\u7136\u201D\uFF1B\u6321\u5899\u4E0A\u65B9\u662F\u6709\u684C\u6905\u7684\u5E73\u53F0\uFF0C\u7531\u4E8C\u5C42\u6728\u5E73\u53F0\u7ECF\u5F27\u5F62\u706F\u5149\u697C\u68AF\u4E0A\u53BB\uFF0C\u518D\u6CBF\u77F3\u5899\u76F4\u68AF\u4E0A\u5230\u4E09\u5C42\uFF0C\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u957F\u5728\u4E09\u5C42\uFF1B\u4E8C\u5C42\u7EA2\u9676\u74E6\u5761\u9876\u5BA2\u623F\u548C\u5E73\u9876\u767D\u8272\u697C\uFF0C\u524D\u6709\u7F57\u6C49\u677E\u3001\u767D\u8272\u82B1\u6C60\u3001\u783E\u77F3\u6C40\u6B65\u4E0E\u6728\u5E73\u53F0\uFF1B\u4E09\u5C42\u5C4B\u9876\u9732\u53F0\u6709\u74E6\u5C4B\u9762\u4E0A\u7684\u6728\u8D28\u9636\u68AF\u5EA7\u3001\u6C34\u666F\u6C60\u548C\u6728\u683C\u6805\u6321\u5899\u58C1\u706F\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002"}}{let l=e.buildings.find(g=>g.osmId===541482372);if(l){let g=di(...l.rectCenter,"\u767E\u5C81\u5BAB");g.position.y=l.base,g.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let v=l.width,S=l.depth,A=new Ht,I=[[-v/2-1,-S/2-1],[v/2+1,-S/2-1],[v/2+1,S/2+1],[-v/2-1,S/2+1]],N=[[-v*.14,-S*.2],[v*.14,-S*.2],[v*.14,S*.2],[-v*.14,S*.2]],W=I.map((k,K)=>[(k[0]+N[K][0])*.5,(k[1]+N[K][1])*.5]),H=(k,K)=>[k[0],K,k[1]],U=l.wallHeight+.4,J=U+3.1;for(let k=0;k<4;k++){let K=(k+1)%4;A.quad(H(I[k],U),H(I[K],U),H(W[K],J),H(W[k],J)),A.quad(H(W[k],J),H(W[K],J),H(N[K],U),H(N[k],U)),me(g,[H(W[k],J+.08),H(W[K],J+.08)],"#4e564c")}A.mesh(Mt("#7b8da2",{map:Vt,side:pn}),g);let q=new Ht;for(let k=0;k<4;k++){let K=(k+1)%4;q.quad(H(N[k],U-4),H(N[K],U-4),H(N[K],U),H(N[k],U),"#c7c4b4")}q.mesh(Mt("#ffffff",{vertexColors:!0,side:pn}),g),ae(g,0,U-4,0,v*.28,.15,S*.4,O);for(let k of[-1,1])for(let K=1;K<5;K++)ae(g,0,K*3,k*(S/2+.24),v,.2,.6,O)}}function d1(l,{double:g=!1,roofCol:v="#f0b52e",wallCol:S="#f2b33a"}={}){let A=di(...l.rectCenter,l.name||l.precinct||l.templeGuess||"\u5BFA\u9662");A.userData.buildingId=l.id,A.position.y=l.base,A.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let I=Math.cos(A.rotation.y),N=Math.sin(A.rotation.y),W=(Ot,de)=>[l.rectCenter[0]+Ot*I+de*N,l.rectCenter[1]-Ot*N+de*I],H=l.width/2,U=l.depth/2,J=Math.max(l.wallHeight,g?11:7.5),q=new Ht,k=new Ht,K=new Ht,tt=new Ht,lt=0;for(let[Ot,de]of[[-H,-U],[H,-U],[H,U],[-H,U],[0,U],[0,-U]])lt=Math.min(lt,f(...W(Ot*1.1,de*1.1))-l.base);let gt=.9;vn(q,-H-.6,H+.6,lt-.5,gt,-U-.6,U+.6,"#d8d0bc"),vn(q,-H-.75,H+.75,gt-.12,gt+.05,-U-.75,U+.75,"#c4bba5");for(let Ot=0;Ot<4;Ot++)vn(q,-3.2,3.2,lt-.5,gt-Ot*.22,U+.6+Ot*.38,U+.98+Ot*.38,"#d2cab5");let Bt=1.9,mt=H-Bt,Yt=U-Bt,$t=g?J*.56:J*.86;vn(k,-mt,mt,gt,$t,-Yt,Yt,S);let wt="#b8332a",F=(Ot,de,Dt,Xt)=>vn(k,Ot-.28,Ot+.28,Dt,Xt,de-.28,de+.28,wt),at=Math.max(2,Math.round(2*H/3.4)),bt=Math.max(2,Math.round(2*U/3.4));for(let Ot=0;Ot<=at;Ot++){let de=-H+.5+Ot*(2*H-1)/at;F(de,-U+.5,gt,$t),F(de,U-.5,gt,$t)}for(let Ot=1;Ot<bt;Ot++){let de=-U+.5+Ot*(2*U-1)/bt;F(-H+.5,de,gt,$t),F(H-.5,de,gt,$t)}let st=(Ot,de,Dt,Xt,be)=>{vn(tt,Ot,de,be-.75,be,Dt,Xt,"#2f6f6c"),vn(tt,Ot-.01,de+.01,be-.85,be-.75,Dt-.01,Xt+.01,"#e2b64a")};st(-H+.2,H-.2,-U+.2,-U+.75,$t),st(-H+.2,H-.2,U-.75,U-.2,$t),st(-H+.2,-H+.75,-U+.2,U-.2,$t),st(H-.75,H-.2,-U+.2,U-.2,$t);let _t=Math.max(3,Math.min(7,Math.round(2*mt/3.4)|1)),ft=2*mt/_t;for(let Ot=0;Ot<_t;Ot++){let de=-mt+Ot*ft+.25,Dt=-mt+(Ot+1)*ft-.25;vn(tt,de,Dt,gt+.1,Math.min($t-1,gt+4.2),Yt,Yt+.08,"#8e2a20");for(let Xt=1;Xt<4;Xt++){let be=gt+.1+Xt*(Math.min($t-1,gt+4.2)-gt-.1)/4;vn(tt,de,Dt,be-.04,be+.04,Yt+.08,Yt+.12,"#d9ad4c")}vn(tt,(de+Dt)/2-.04,(de+Dt)/2+.04,gt+.1,Math.min($t-1,gt+4.2),Yt+.08,Yt+.12,"#d9ad4c")}function rt(Ot,de,Dt,Xt,be,Ee=1.5){let j=Dt+Xt*.48,Rt=Dt+Xt,Ct=Math.max(1,Ot-de*.62),zt=de*.5,nt=10,Gt=oe=>Ee*Math.pow(oe,3),ve=(oe,Fe)=>[oe,Dt+Gt(Math.max(Math.abs(oe)/Ot,Math.abs(Fe)/de)),Fe];for(let oe of[-1,1])for(let Fe=0;Fe<nt;Fe++){let Qe=-1+2*Fe/nt,en=-1+2*(Fe+1)/nt;K.quad(ve(Qe*Ot,oe*de),ve(en*Ot,oe*de),[en*Ct,j,oe*zt],[Qe*Ct,j,oe*zt],be)}for(let oe of[-1,1])for(let Fe=0;Fe<nt;Fe++){let Qe=-1+2*Fe/nt,en=-1+2*(Fe+1)/nt;K.quad(ve(oe*Ot,Qe*de),ve(oe*Ot,en*de),[oe*Ct,j,en*zt],[oe*Ct,j,Qe*zt],be)}for(let oe of[-1,1])K.quad([-Ct,j,oe*zt],[Ct,j,oe*zt],[Ct+.15,Rt,0],[-Ct-.15,Rt,0],be);for(let oe of[-1,1])k.tri([oe*Ct,j,-zt],[oe*Ct,j,zt],[oe*Ct,Rt,0],wt);vn(tt,-Ct-.4,Ct+.4,Rt-.15,Rt+.55,-.32,.32,Ws(be,-.18));for(let oe of[-1,1])vn(tt,oe*(Ct+.1)-.35,oe*(Ct+.1)+.35,Rt,Rt+1.7,-.3,.3,"#c9952e"),vn(tt,oe*(Ct+.1)-(oe>0?.9:-.5),oe*(Ct+.1)+(oe>0?-.5:.9),Rt+1.2,Rt+1.7,-.26,.26,"#c9952e");for(let[oe,Fe]of[[-1,-1],[1,-1],[1,1],[-1,1]])vn(tt,oe*Ot-.18,oe*Ot+.18,Dt+Ee-.05,Dt+Ee+.45,Fe*de-.18,Fe*de+.18,Ws(be,-.22))}let Lt=v,De=Math.max(l.roofRise||0,U*.55,3.5);if(g){let Ot=mt-.2,de=Yt-.2;vn(k,-Ot,Ot,$t,J,-de,de,S);for(let zt=0;zt<=at;zt++){let nt=-Ot+zt*2*Ot/at;vn(k,nt-.22,nt+.22,$t+1.4,J,de,de+.06,wt),vn(k,nt-.22,nt+.22,$t+1.4,J,-de-.06,-de,wt)}let Dt=H+1.3,Xt=U+1.3,be=$t+.2,Ee=be+1.9,j=10,Rt=zt=>1.1*Math.pow(zt,3),Ct=(zt,nt)=>[zt,be+Rt(Math.max(Math.abs(zt)/Dt,Math.abs(nt)/Xt)),nt];for(let zt of[-1,1])for(let nt=0;nt<j;nt++){let Gt=-1+2*nt/j,ve=-1+2*(nt+1)/j;K.quad(Ct(Gt*Dt,zt*Xt),Ct(ve*Dt,zt*Xt),[ve*Ot,Ee,zt*de],[Gt*Ot,Ee,zt*de],Lt)}for(let zt of[-1,1])for(let nt=0;nt<j;nt++){let Gt=-1+2*nt/j,ve=-1+2*(nt+1)/j;K.quad(Ct(zt*Dt,Gt*Xt),Ct(zt*Dt,ve*Xt),[zt*Ot,Ee,ve*de],[zt*Ot,Ee,Gt*de],Lt)}st(-Ot,Ot,de,de+.1,J),st(-Ot,Ot,-de-.1,-de,J),rt(Ot+1.6,de+1.6,J,De,Lt,1.6)}else rt(H+1.4,U+1.4,$t+.15,De,Lt,1.5);q.mesh(Mt("#ffffff",{vertexColors:!0}),A),k.mesh(Mt("#ffffff",{vertexColors:!0,map:Nt,side:pn}),A),K.mesh(Mt("#ffffff",{vertexColors:!0,map:Vt,side:pn}),A),tt.mesh(Mt("#ffffff",{vertexColors:!0,side:pn}),A)}for(let l of Wn){let g=e.buildings.find(v=>v.osmId===l);if(g){let v=g.ring,S=g.base-.4,A=3.9,I=g.base+A,N=new Ht,W=new Ht,H=0;v.forEach((_t,ft)=>{let rt=v[(ft+1)%v.length];H+=_t[0]*rt[1]-rt[0]*_t[1]});for(let _t=0;_t<v.length;_t++){let ft=v[_t],rt=v[(_t+1)%v.length],Lt=Math.hypot(rt[0]-ft[0],rt[1]-ft[1]);N.quad([ft[0],S,ft[1]],[rt[0],S,rt[1]],[rt[0],I,rt[1]],[ft[0],I,ft[1]],"#f6f7f5",[[0,S/.6],[Lt/.6,S/.6],[Lt/.6,I/.6],[0,I/.6]]);let De=(H>0?1:-1)*(rt[1]-ft[1])/Lt*.03,Ot=(H>0?-1:1)*(rt[0]-ft[0])/Lt*.03;N.quad([ft[0]+De,S,ft[1]+Ot],[rt[0]+De,S,rt[1]+Ot],[rt[0]+De,g.base+1.1,rt[1]+Ot],[ft[0]+De,g.base+1.1,ft[1]+Ot],"#9aa2a6",[[0,0],[Lt/.6,0],[Lt/.6,1.5/.6],[0,1.5/.6]]);let de=De*12,Dt=Ot*12;W.quad([ft[0]+de,I,ft[1]+Dt],[rt[0]+de,I,rt[1]+Dt],[rt[0]+de,I+.45,rt[1]+Dt],[ft[0]+de,I+.45,ft[1]+Dt],"#6f7a80")}let U=new Ht;for(let _t of tr.triangulateShape(v.map(ft=>new ge(ft[0],ft[1])),[]))U.tri(..._t.map(ft=>[v[ft][0],I+.3,v[ft][1]]),"#b9bec0");let J=v[g.front],q=v[(g.front+1)%v.length],k=Math.hypot(q[0]-J[0],q[1]-J[1]),K=(q[0]-J[0])/k,tt=(q[1]-J[1])/k,lt=(H>0?1:-1)*tt,gt=(H>0?-1:1)*K,Bt=document.createElement("canvas");Bt.width=1024,Bt.height=256;let mt=Bt.getContext("2d");mt.fillStyle="#1f5fae",mt.fillRect(0,0,1024,128),mt.fillStyle="#fff",mt.font='bold 84px "PingFang SC","Noto Sans SC",sans-serif',mt.textAlign="center",mt.textBaseline="middle",mt.fillText("\u516C\u5171\u5395\u6240  WC",512,68);let Yt=(_t,ft,rt)=>{mt.fillStyle=ft,mt.fillRect(_t,128,128,128),mt.fillStyle="#fff",mt.beginPath(),mt.arc(_t+64,158,14,0,7),mt.fill(),rt?(mt.beginPath(),mt.moveTo(_t+64,174),mt.lineTo(_t+92,224),mt.lineTo(_t+36,224),mt.fill(),mt.fillRect(_t+52,224,8,22),mt.fillRect(_t+68,224,8,22)):(mt.fillRect(_t+48,174,32,46),mt.fillRect(_t+50,220,11,28),mt.fillRect(_t+67,220,11,28))};Yt(0,"#1f5fae",!1),Yt(128,"#d0342c",!0),mt.font='bold 92px "PingFang SC",sans-serif',mt.fillStyle="#1f5fae",mt.fillText("\u7537",320,194),mt.fillStyle="#d0342c",mt.fillText("\u5973",448,194);let $t=new is(Bt);$t.colorSpace=On,$t.anisotropy=8;let wt=new Ht,F=(_t,ft,rt,Lt,De,Ot,de,Dt)=>{let Xt=J[0]+K*ft+lt*Ot,be=J[1]+tt*ft+gt*Ot;_t.quad([Xt-K*Lt/2,rt,be-tt*Lt/2],[Xt+K*Lt/2,rt,be+tt*Lt/2],[Xt+K*Lt/2,rt+De,be+tt*Lt/2],[Xt-K*Lt/2,rt+De,be-tt*Lt/2],de,Dt)},at=Math.min(k*.7,7.5);F(wt,k/2,g.base+2.75,at,at/8,.08,"#ffffff",[[0,.5],[1,.5],[1,1],[0,1]]);for(let[_t,ft]of[[0,.27],[1,.73]]){let rt=k*ft;F(W,rt,g.base,1.5,2.35,.06,"#2f3a40"),F(W,rt,g.base,1.7,.12,.07,"#e9ece9"),F(W,rt-.85,g.base,.12,2.47,.07,"#e9ece9"),F(W,rt+.85,g.base,.12,2.47,.07,"#e9ece9"),F(wt,rt+(_t?-1.35:1.35),g.base+1.45,.62,.62,.09,"#ffffff",[[_t*.125,0],[_t*.125+.125,0],[_t*.125+.125,.5],[_t*.125,.5]])}F(wt,k*.27,g.base+2.42,.5,.25,.09,"#ffffff",[[.25,.08],[.375,.08],[.375,.42],[.25,.42]]),F(wt,k*.73,g.base+2.42,.5,.25,.09,"#ffffff",[[.375,.08],[.5,.08],[.5,.42],[.375,.42]]);let bt=(()=>{let _t=document.createElement("canvas");_t.width=_t.height=64;let ft=_t.getContext("2d");ft.fillStyle="#fff",ft.fillRect(0,0,64,64),ft.fillStyle="#c9cfd2",ft.fillRect(0,0,64,3),ft.fillRect(0,0,3,64);let rt=new is(_t);return rt.wrapS=rt.wrapT=ao,rt.colorSpace=On,rt})(),st=new Rn;st.userData.placeId=gl(Object.keys(sr).find(_t=>sr[_t]===l)),Jt.add(st),ln.push(st),N.mesh(Mt("#ffffff",{vertexColors:!0,map:bt,side:pn}),st),W.mesh(Mt("#ffffff",{vertexColors:!0,side:pn}),st),U.mesh(Mt("#ffffff",{vertexColors:!0,side:pn}),st),wt.mesh(new fs({map:$t,toneMapped:!1,side:pn,polygonOffset:!0,polygonOffsetFactor:-2}),st)}}{let v=ui(-1372,-25),S=new Rn;S.position.set(-1372,v,-25),S.rotation.y=Math.atan2(10,-37),S.userData.placeId=gl("\u864E\u5F62\u5C71\u8F66\u7AD9"),Jt.add(S),ln.push(S);let A=3,I=2.2,N=3.3,W=Mt("#f6f4ee"),H=Mt("#2a62c9"),U=Mt("#33424a");ae(S,0,-.6,0,A*2+.6,.6,I*2+.6,Mt("#c9c3b3")),ae(S,0,0,0,A*2,N,I*2,W),ae(S,0,N,0,A*2+.8,.35,I*2+.8,Mt("#d8dcdc")),ae(S,0,N-.9,I+.03,A*2+.1,.75,.12,H),ae(S,-.9,.95,I+.02,1.6,1.15,.08,Mt("#7fa4b5")),ae(S,-.9,.9,I+.2,1.9,.08,.4,U),ae(S,1.25,0,I+.02,1,2.2,.08,U);let J=document.createElement("canvas");J.width=512,J.height=96;let q=J.getContext("2d");q.fillStyle="#2a62c9",q.fillRect(0,0,512,96),q.fillStyle="#fff",q.font='bold 64px "PingFang SC","Noto Sans SC",sans-serif',q.textAlign="center",q.textBaseline="middle",q.fillText("\u552E \u7968 \u5904",256,52);let k=new is(J);k.colorSpace=On;let K=new $e(new ns(A*2-.4,.62),new fs({map:k,toneMapped:!1}));K.position.set(0,N-.52,I+.1),S.add(K)}for(let l of yn){let g=l.area>=600,v=l.osmId===609990009?"#D9A93A":l.roofColor;d1(l,{double:g,roofCol:vt[v]||v,wallCol:Ft[l.wallColor]||l.wallColor||"#f2b33a"})}{let l=e.buildings.find(g=>g.name==="\u4E07\u4F5B\u5854");if(l){let g=di(...l.center,"\u4E07\u4F5B\u5854");g.position.y=l.base;for(let v=0;v<7;v++){let S=6.2-v*.51;Ve(g,0,v*4.3,0,S,3.5,dt);let A=new co(S+1.4,1.4,8),I=new $e(A,dt);I.position.y=v*4.3+4,g.add(I)}Ve(g,0,30,0,.36,3,dt)}}function p1(l,g=2){let v=l;for(let S=0;S<g&&v.length>2;S++){let A=[v[0]];for(let I=1;I<v.length;I++){let N=v[I-1],W=v[I];A.push([N[0]*.75+W[0]*.25,N[1]*.75+W[1]*.25],[N[0]*.25+W[0]*.75,N[1]*.25+W[1]*.75])}A.push(v.at(-1)),v=A}return v}function m1(l,g){let v=0,S=[];for(let H=1;H<l.length;H++){let U=Math.hypot(l[H][0]-l[H-1][0],l[H][1]-l[H-1][1]);S.push(U),v+=U}let A=Math.max(1,Math.round(v/g)),I=[l[0]],N=0,W=0;for(let H=1;H<A;H++){let U=v*H/A;for(;N<S.length-1&&W+S[N]<U;)W+=S[N],N++;let J=S[N]?(U-W)/S[N]:0,q=l[N],k=l[N+1];I.push([q[0]+(k[0]-q[0])*J,q[1]+(k[1]-q[1])*J])}return I.push(l.at(-1)),I}let Gl=new Map,Wl=8,g1=(l,g)=>Math.floor(l/Wl)+","+Math.floor(g/Wl);function fo(l,g,v,S=-1,A=!1){let I=null,N=v,W=Math.floor(l/Wl),H=Math.floor(g/Wl);for(let U=-1;U<=1;U++)for(let J=-1;J<=1;J++)for(let q of Gl.get(W+U+","+(H+J))||[]){if(q[7]===S)continue;let k=q[2]-q[0],K=q[3]-q[1],tt=k*k+K*K||1,lt=oi(((l-q[0])*k+(g-q[1])*K)/tt,0,1),gt=q[0]+k*lt,Bt=q[1]+K*lt,mt=Math.hypot(l-gt,g-Bt);mt<N&&(A||mt<q[6])&&(N=mt,I=[gt,Bt,q[4]+(q[5]-q[4])*lt,q[6],q[7]])}return I}let ch=0,$d=[],Zd=[],x1=(l,g)=>[(l+n/2)/n,1-(g+s/2)/s];function Jd(l,g,v,S,A=null,{lift:I=.15,step:N=3,smooth:W=!0,level:H=!0,shoulder:U=2,bridge:J=!1}={}){let q=m1(W?p1(l):l,N).filter((F,at,bt)=>!at||Math.hypot(F[0]-bt[at-1][0],F[1]-bt[at-1][1])>.05);if(q.length<2)return q;let k=g/2,K=A?Math.min(.6,g*.2):0,tt=q.length,lt=q.map(F=>ui(F[0],F[1]));if(J){let F=ft=>fo(q[ft][0],q[ft][1],8)?.[2]??lt[ft],at=F(0),bt=F(tt-1),st=0,_t=[0];for(let ft=1;ft<tt;ft++)_t.push(st+=Math.hypot(q[ft][0]-q[ft-1][0],q[ft][1]-q[ft-1][1]));lt=_t.map(ft=>at+(bt-at)*ft/(st||1))}else if(H){let F=Math.max(1,Math.round(8/N));lt=lt.map((st,_t)=>{let ft=0,rt=0;for(let Lt=Math.max(0,_t-F);Lt<=Math.min(tt-1,_t+F);Lt++)ft+=lt[Lt],rt++;return ft/rt});let at=[0];for(let st=1;st<tt;st++)at.push(at[st-1]+Math.hypot(q[st][0]-q[st-1][0],q[st][1]-q[st-1][1]));let bt=q.map((st,_t)=>{let ft=_t===0||_t===tt-1,rt=ft?fo(st[0],st[1],k+3,-1,!0):fo(st[0],st[1],k+2);return rt&&(ft||rt[3]>=k+.2)?rt[2]:null});for(let st of Zd){let _t=-1,ft=k+1.5;for(let rt=0;rt<tt;rt++){let Lt=Math.hypot(q[rt][0]-st[0],q[rt][1]-st[1]);Lt<ft&&(ft=Lt,_t=rt)}_t>=0&&bt[_t]==null&&(bt[_t]=st[2])}lt=lt.map((st,_t)=>{if(bt[_t]!=null)return bt[_t];let ft=null,rt=15;for(let Ot=0;Ot<tt;Ot++)bt[Ot]!=null&&Math.abs(at[Ot]-at[_t])<rt&&(rt=Math.abs(at[Ot]-at[_t]),ft=bt[Ot]);if(ft==null)return st;let Lt=rt/15,De=Lt*Lt*(3-2*Lt);return ft+(st-ft)*De})}let gt=q.map((F,at)=>{let bt=q[Math.max(0,at-1)],st=q[Math.min(tt-1,at+1)],_t=Math.hypot(st[0]-bt[0],st[1]-bt[1])||1;return[(st[0]-bt[0])/_t,(st[1]-bt[1])/_t]}),Bt=new Map,mt=F=>{if(!Bt.has(F)){let at,bt;Bt.set(F,q.map((st,_t)=>{let ft=st[0]-gt[_t][1]*F,rt=st[1]+gt[_t][0]*F;return _t&&(ft-at)*gt[_t][0]+(rt-bt)*gt[_t][1]<=0&&(ft=at,rt=bt),at=ft,bt=rt,[ft,rt]}))}return Bt.get(F)},Yt=(F,at,bt)=>{let[st,_t]=mt(at)[F];return[st,H?bt:ui(st,_t)+bt-lt[F],_t]},$t=F=>lt[F]+I,wt=F=>lt[F]+I-.04;for(let F=1;F<tt;F++)K&&(v.edge.quad(Yt(F-1,-k,wt(F-1)),Yt(F,-k,wt(F)),Yt(F,-k+K,wt(F)),Yt(F-1,-k+K,wt(F-1)),A),v.edge.quad(Yt(F-1,k-K,wt(F-1)),Yt(F,k-K,wt(F)),Yt(F,k,wt(F)),Yt(F-1,k,wt(F-1)),A)),v.fill.quad(Yt(F-1,-k+K,$t(F-1)),Yt(F,-k+K,$t(F)),Yt(F,k-K,$t(F)),Yt(F-1,k-K,$t(F-1)),S);for(let[F,at]of[[0,-1],[tt-1,1]]){let bt=q[F],st=Math.atan2(gt[F][1],gt[F][0]),_t=(ft,rt,Lt)=>[bt[0]+Math.cos(ft)*rt*at,Lt,bt[1]+Math.sin(ft)*rt*at];for(let ft=0;ft<8;ft++){let rt=st-Math.PI/2+Math.PI*ft/8,Lt=st-Math.PI/2+Math.PI*(ft+1)/8;v.fill.tri([bt[0],$t(F),bt[1]],_t(rt,k-K,$t(F)),_t(Lt,k-K,$t(F)),S),K&&v.edge.quad(_t(rt,k-K,wt(F)),_t(Lt,k-K,wt(F)),_t(Lt,k,wt(F)),_t(rt,k,wt(F)),A)}}if(J)for(let F of[-1,1])for(let at=1;at<tt;at++)v.edge.quad(Yt(at-1,F*k,wt(at-1)),Yt(at,F*k,wt(at)),Yt(at,F*k,wt(at)-1),Yt(at-1,F*k,wt(at-1)-1),"#cfc8b6");if(H&&v.skirt&&!J){$d.push({s:q,h:lt,dir:gt,w:k,shoulder:U,lift:I,id:ch,L:v,off:mt}),Zd.push([q[0][0],q[0][1],lt[0]],[q[tt-1][0],q[tt-1][1],lt[tt-1]]),dn.lineCap=dn.lineJoin="round",dn.strokeStyle="#fff",dn.lineWidth=(g+U*1.1)/n*sn,dn.beginPath(),q.forEach((F,at)=>{let bt=(F[0]+n/2)/n*sn,st=(F[1]+s/2)/s*sn;at?dn.lineTo(bt,st):dn.moveTo(bt,st)}),dn.stroke();for(let F=1;F<tt;F++){let at=[q[F-1][0],q[F-1][1],q[F][0],q[F][1],lt[F-1],lt[F],k,ch],bt=new Set;for(let st of[0,.25,.5,.75,1])bt.add(g1(q[F-1][0]+(q[F][0]-q[F-1][0])*st,q[F-1][1]+(q[F][1]-q[F-1][1])*st));for(let st of bt)Gl.has(st)||Gl.set(st,[]),Gl.get(st).push(at)}}return ch++,q}let Yo={fill:"#62676b",edge:"#d6d1c4"},jd={primary:{w:6.5,...Yo},tertiary:{w:4.6,...Yo},residential:{w:4,...Yo},unclassified:{w:4,...Yo},service:{w:3.4,...Yo},bus_stop:{w:3,...Yo},footway:{w:2.2,fill:"#d9d4c7",edge:"#9c9483"},path:{w:1.9,fill:"#e2bf84",edge:"#a27a45"},steps:{w:2.4,fill:"#cfc9bb",edge:"#8f8776"},alley:{w:1.2,fill:"#d3cec1",edge:"#8f887a"}},uh={primary:6,tertiary:5,residential:4,unclassified:4,service:3,bus_stop:3,footway:2,steps:2,alley:1,path:1},Kd=()=>({edge:new Ht,fill:new Ht,skirt:new Ht}),Xl=Kd(),ql=Kd(),Qd=new Ht,hh={edge:new Ht,fill:new Ht,skirt:null},y1=l=>[l.pts[0],l.pts.at(-1)].filter(g=>e.roads.some(v=>v!==l&&v.pts.some((S,A)=>A&&A<v.pts.length-1&&Math.hypot(S[0]-g[0],S[1]-g[1])<6||A&&(()=>{let I=v.pts[A-1],N=S[0]-I[0],W=S[1]-I[1],H=N*N+W*W||1,U=oi(((g[0]-I[0])*N+(g[1]-I[1])*W)/H,.05,.95);return Math.hypot(g[0]-I[0]-N*U,g[1]-I[1]-W*U)<2})()))).length;for(let l of e.roads)l._ends=y1(l);for(let l of[...e.roads].sort((g,v)=>!!g.bridge-!!v.bridge||(uh[v.kind]||3)-(uh[g.kind]||3)||g._ends-v._ends)){if(l.model==="stair")continue;let g=jd[l.kind]||jd.service,v=["steps","path","footway","alley"].includes(l.kind),S=Math.max(l.width,g.w),A=uh[l.kind]||3,I=Jd(l.pts,S,v?ql:Xl,g.fill,g.edge,{lift:.14+A*.012+(l.drape?.12:0),step:l.drape?1:v?4:5,bridge:!!l.bridge,smooth:!l.bridge,level:!l.drape,shoulder:v?1.4:2.2});if(l.kind==="primary"||l.kind==="tertiary"){let N=I.map(W=>fo(W[0],W[1],1)?.[2]??ui(W[0],W[1]));for(let W=0;W+1<I.length;W+=3){let H=(N[W]+N[W+1])/2+.14+A*.012+.03;Qd.quad(...[[I[W],-.11],[I[W+1],-.11],[I[W+1],.11],[I[W],.11]].map(([U,J])=>{let q=[I[W+1][0]-I[W][0],I[W+1][1]-I[W][1]],k=Math.hypot(...q)||1;return[U[0]-q[1]/k*J,H,U[1]+q[0]/k*J]}),"#ffffff")}}if(l.kind==="steps"){let N=0;for(let W=1;W<I.length;W++){let H=I[W-1],U=I[W],J=Math.hypot(U[0]-H[0],U[1]-H[1]),q=-(U[1]-H[1])/J,k=(U[0]-H[0])/J;for(let K=(.7-N%.7)/J;K<1;K+=.7/J){let tt=H[0]+(U[0]-H[0])*K,lt=H[1]+(U[1]-H[1])*K,gt=S*.4,Bt=(fo(tt,lt,1)?.[2]??ui(tt,lt))+.2+A*.012;me(At,[[tt+q*gt,Bt,lt+k*gt],[tt-q*gt,Bt,lt-k*gt]],"#9c8a6c")}N+=J}}if(l.bridge)for(let N of[-1,1]){let W=l.pts.map((H,U)=>{let J=l.pts[Math.min(U+1,l.pts.length-1)]||H,q=l.pts[Math.max(0,U-1)],k=J[0]-q[0],K=J[1]-q[1],tt=Math.hypot(k,K)||1,lt=H[0]-K/tt*S/2*N,gt=H[1]+k/tt*S/2*N;return[lt,(fo(H[0],H[1],S)?.[2]??f(...H))+1.1,gt]});me(ie,W,"#ceccc0")}}for(let l of $d){let{s:g,h:v,dir:S,w:A,shoulder:I,lift:N,id:W,L:H,off:U}=l,J=g.length,q=(tt,lt,gt)=>{let[Bt,mt]=U(lt)[tt];return[Bt,gt??ui(Bt,mt),mt]},k=tt=>{let lt=fo(tt[0],tt[2],12,W);return lt&&(tt[1]=Math.min(tt[1],lt[2]-.15)),tt},K=(tt,lt,gt,Bt)=>H.skirt.quad(...[tt,lt,gt,Bt].map(k),"#ffffff",[tt,lt,gt,Bt].map(mt=>x1(mt[0],mt[2])));for(let tt of[-1,1])for(let lt=1;lt<J;lt++)K(q(lt-1,tt*A,v[lt-1]+N-.06),q(lt,tt*A,v[lt]+N-.06),q(lt,tt*(A+I)),q(lt-1,tt*(A+I)));for(let[tt,lt]of[[0,-1],[J-1,1]]){let gt=g[tt],Bt=S[tt],mt=Math.atan2(Bt[1],Bt[0]),Yt=v[tt]+N-.06;for(let $t=0;$t<8;$t++){let wt=mt-Math.PI/2+Math.PI*$t/8,F=mt-Math.PI/2+Math.PI*($t+1)/8,at=st=>[gt[0]+Math.cos(st)*A*lt,Yt,gt[1]+Math.sin(st)*A*lt],bt=st=>{let _t=gt[0]+Math.cos(st)*(A+I)*lt,ft=gt[1]+Math.sin(st)*(A+I)*lt;return[_t,ui(_t,ft),ft]};K(at(wt),at(F),bt(F),bt(wt))}}}Cn.needsUpdate=!0;for(let l of e.water)Jd(l.pts,l.kind==="river"?5:1.8,hh,"#5fb4dc",l.kind==="river"?"#3f8fbd":null,{lift:.1,step:5,level:!1});let po=l=>new fs({vertexColors:!0,side:pn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:l}),tp=new fs({map:An,color:"#d9d9d9",side:pn});Xl.skirt.mesh(tp,Tt),ql.skirt.mesh(tp,At),Xl.edge.mesh(po(-2),Tt),ql.edge.mesh(po(-2),At),hh.edge.mesh(po(-2),Tt),hh.fill.mesh(po(-4),Tt),ql.fill.mesh(po(-4),At),Xl.fill.mesh(po(-6),Tt),Qd.mesh(po(-8),Tt);for(let l of e.areas.filter(g=>g.kind==="water")){let g=new Ht;for(let v of l.triangles)g.tri(...v.map(S=>[S[0],f(...S)+.3,S[1]]),"#6b9290");g.mesh(Mt("#ffffff",{vertexColors:!0,roughness:.25,side:pn}),Tt)}qt("#load-text").textContent="\u94FA\u8BBE\u5C71\u6797\u3001\u7F06\u8F66\u4E0E\u5730\u70B9\u6807\u8BB0",await h1();let v1=e.places.filter(l=>["\u4E0A\u95F5\u56ED","\u4E2D\u95F5\u56ED","\u4E0B\u95F5\u56ED","\u95F5\u56ED"].includes(l.n)).map(l=>[l.x,l.z]);function _1(l,g,v,S){if(v<420||v>1e3||S>1.1)return 0;let A=1e9;for(let[I,N]of v1)A=Math.min(A,Math.hypot(l-I,g-N));return A<900?.55:v<760&&A<2600?.12:0}let fh=[],Yl=[],or=Ii(892),ep=ir?3600:16e3;for(let l=0;l<ep*8&&Yl.length<ep;l++){let g=(or()-.5)*n*.998,v=(or()-.5)*s*.998,S=f(g,v),A=p(S);if(ze(g,v)||A<100||A>1310)continue;let I=Math.hypot(f(g+10,v)-f(g-10,v),f(g,v+10)-f(g,v-10))/20/u;if(I>1.7&&or()<.84)continue;let N=yt(g,v,A);if(or()>.06+.94*N*N)continue;let W=(6.5+or()*6.7)*(N>.6?1.15:.9),H=_1(g,v,A,I);if(H&&or()<H){fh.push({x:g,z:v,h:S,s:9+or()*4,r:or()});continue}Yl.push({x:g,z:v,h:S,s:W,r:or(),pine:or()<.18+(A>800?.25:0)})}let mo=3,np=(l,g)=>Math.min(mo-1,Math.max(0,Math.floor((l+n/2)/n*mo)))*mo+Math.min(mo-1,Math.max(0,Math.floor((g+s/2)/s*mo)));function $a(){let l=new Lu(1,0);l.deleteAttribute("normal"),l.deleteAttribute("uv");let g=Bg(l);return g.setAttribute("normal",g.getAttribute("position").clone()),g}let $l=Ae(Fr[ai].hiShapes),M1=Mt("#686854"),b1=Mt("#ffffff"),S1=Mt("#ffffff"),E1=Mt("#ffffff",{roughness:.85}),dh=ir?1:4,ip=ir?1.35:1,Za=[],ph=[...Array(mo*mo)].map(()=>({list:[],bamboo:[]}));for(let l of Yl)ph[np(l.x,l.z)].list.push(l);for(let l of fh)ph[np(l.x,l.z)].bamboo.push(l);let Ui=new yi,$o=new on,Zl=(l,g,v,S)=>{if(!v)return null;let A=new Nr(l,g,v);return A.receiveShadow=S,pe.add(A),A};for(let l of ph){let g=l.list,v=[0],S=[0];for(let k of g)v.push(v.at(-1)+(k.pine?0:1)),S.push(S.at(-1)+(k.pine?1:0));let A=Zl($l.trunk,M1,g.length,!1),I=Zl($l.leaf,b1,v.at(-1),!0),N=Zl($l.pine,S1,S.at(-1)*2,!0),W=Zl($l.bamboo,E1,l.bamboo.length*dh,!0),H=0,U=0,J=0,q=0;for(let k of g){Ui.position.set(k.x,k.h+k.s*.35,k.z),Ui.rotation.set(0,k.r*6.28,0),Ui.scale.set(1,k.s*.7,1),Ui.updateMatrix(),A.setMatrixAt(H++,Ui.matrix);for(let K=0;K<2;K++)k.pine?(Ui.position.set(k.x,k.h+k.s*(.68+K*.36),k.z),Ui.scale.set(k.s*(.5-K*.12),k.s*.91,k.s*(.5-K*.12)),$o.set(k.r>.5?"#2e7a52":"#3d8c5a"),Ui.updateMatrix(),N.setMatrixAt(J,Ui.matrix),N.setColorAt(J++,$o)):K||(Ui.position.set(k.x,k.h+k.s*.72,k.z),Ui.scale.set(k.s*.74,k.s*.5,k.s*.72),$o.set(k.r<.05?"#f0b23e":k.r>.965?"#e86a3f":["#5aa646","#78bb4e","#3f8f45","#93c95a"][Math.floor(k.r*4)]),Ui.updateMatrix(),I.setMatrixAt(U,Ui.matrix),I.setColorAt(U++,$o))}for(let k of l.bamboo)for(let K=0;K<dh;K++){let tt=k.r*6.28+K*1.9,lt=K?2.2+(k.r*97+K*13)%1*1.8:0;Ui.position.set(k.x+Math.cos(tt)*lt,k.h+k.s*(.6-.05*K),k.z+Math.sin(tt)*lt),Ui.rotation.set(Math.sin(tt)*.22,0,Math.cos(tt)*.22),Ui.scale.set((2.1+.4*(K*7%3))*ip,k.s*.46*(1-.06*K),(2.1+.4*(K*5%3))*ip),Ui.updateMatrix(),W.setMatrixAt(q,Ui.matrix),$o.set(["#8cc25a","#99ca62","#7fb852","#a6d16c"][(K+Math.floor(k.r*4))%4]),W.setColorAt(q++,$o)}for(let k of[A,I,N,W])k&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),k.computeBoundingSphere());Za.push({trunk:A,crown:I,cone:N,bam:W,n:g.length,leafPre:v,pinePre:S,nb:l.bamboo.length})}function w1(l){for(let g of Za){let v=Math.round(l*g.n);g.trunk&&(g.trunk.count=v),g.crown&&(g.crown.count=g.leafPre[v]),g.cone&&(g.cone.count=2*g.pinePre[v]),g.bam&&(g.bam.count=Math.round(l*g.nb)*dh)}}let sp=null;function rp(){let l=Fr[ai],g=sp??(l.forest>0&&!br);pe.visible=g,qt("#layer-trees").checked=g,g&&w1(l.forest||1)}function T1(l){let g=Ae(l);for(let v of Za)v.trunk&&(v.trunk.geometry=g.trunk),v.crown&&(v.crown.geometry=g.leaf),v.cone&&(v.cone.geometry=g.pine),v.bam&&(v.bam.geometry=g.bamboo);Se&&(Se.geometry=g.lantern)}function op(){let l=Fr[ai];M.setCeiling(C(),!0),Y(!1),pt=!0,xt.traverse(v=>{v.isMesh&&v.material&&!Array.isArray(v.material)&&(v.material=kt(v.material,l.pbr))}),document.documentElement.classList.toggle("lite",!l.blur),T1(l.hiShapes),rp();for(let v of Za)v.bam&&(v.bam.visible=l.bamboo&&!br);lp=br?12:l.labelCap;let g=L();x.shadowMap.enabled!==g&&(x.shadowMap.enabled=Te.castShadow=g,xt.traverse(v=>{if(v.material)for(let S of[].concat(v.material))S.needsUpdate=!0}))}let mh=[];for(let l of e.cables){let g=l.pts[0],v=l.pts.at(-1),S=Math.hypot(v[0]-g[0],v[1]-g[1]),A=[];for(let H=0;H<=90;H++){let U=H/90,J=g[0]+(v[0]-g[0])*U,q=g[1]+(v[1]-g[1])*U,k=Math.max(f(J,q)+13,f(...g)*(1-U)+f(...v)*U+23-Math.sin(U*Math.PI)*S*.017);A.push(new V(J,k,q))}let I=new Uo(A),N=-(v[1]-g[1])/S*2,W=(v[0]-g[0])/S*2;for(let H of[-1,1])me(ie,A.map(U=>[U.x+N*H,U.y,U.z+W*H]),"#3e514c");for(let H of[.2,.43,.67,.84]){let U=I.getPoint(H),J=f(U.x,U.z);Ve(ie,U.x,J,U.z,.6,U.y-J,O),ae(ie,U.x,U.y-1,U.z,10,.65,1.2,O)}for(let H=0;H<6;H++){let U=new Rn;ae(U,0,0,0,3.6,2.6,2.4,ue),ae(U,0,1,0,3.7,1,2.45,xe),ae(U,0,2.8,0,.2,3,.2,D),ie.add(U),mh.push({g:U,curve:I,phase:H/6,kind:"cable"})}}for(let l of e.funicular){let g=[];for(let I=1;I<l.pts.length;I++){let N=l.pts[I-1],W=l.pts[I],H=Math.ceil(Math.hypot(W[0]-N[0],W[1]-N[1])/3);for(let U=0;U<H;U++){let J=U/H,q=N[0]+(W[0]-N[0])*J,k=N[1]+(W[1]-N[1])*J;g.push(new V(q,f(q,k)+.8,k))}}let v=l.pts.at(-1);g.push(new V(v[0],f(...v)+.8,v[1]));let S=new Uo(g);for(let I of[-1,1])me(ie,g.map(N=>[N.x,N.y,N.z+I*.8]),"#dad8c3");let A=new Rn;ae(A,0,0,0,7,2.5,2.4,Mt("#eee8d8")),ae(A,0,.8,0,6.8,1.2,2.45,xe),ae(A,0,2.3,0,7,.45,2.6,ue),ie.add(A),mh.push({g:A,curve:S,phase:.4,kind:"funicular"})}{let l=[[/厕|洗手亭/,"wc"],[/停车场/,"park"],[/索道|缆车/,"cable"],[/加油站/,"fuel"],[/充电站/,"charge"],[/车站|客运站/,"bus"],[/售票|检票/,"ticket"],[/游客服务/,"info"],[/卫生院|医院/,"hospital"],[/药房|药堂/,"pharmacy"],[/派出所|公安|警/,"police"],[/小学|幼儿园|学校/,"school"],[/邮政|邮局/,"post"],[/银行/,"bank"]],g={wc:["#2f7fd0","WC"],park:["#2a62c9","P"],cable:["#7a52c2","\u7F06"],fuel:["#d9432f","\u6CB9"],charge:["#13a07a","\u7535"],bus:["#1d9a5b","bus"],ticket:["#e08a1e","\u7968"],info:["#2b8fd6","i"],hospital:["#ffffff","+r"],pharmacy:["#ffffff","+g"],police:["#1f4fa3","\u8B66"],school:["#e5a72e","\u5B66"],post:["#1a8a4a","\u90AE"],bank:["#c0392b","\xA5"]},v=Object.keys(g),S=document.createElement("canvas");S.width=S.height=512;let A=S.getContext("2d");v.forEach((tt,lt)=>{let[gt,Bt]=g[tt],mt=lt%4*128,Yt=Math.floor(lt/4)*128;A.fillStyle=gt,A.fillRect(mt,Yt,128,128),A.strokeStyle="rgba(0,0,0,.18)",A.lineWidth=6,A.strokeRect(mt+3,Yt+3,122,122),A.fillStyle="#fff",A.textAlign="center",A.textBaseline="middle",Bt==="+r"||Bt==="+g"?(A.fillStyle=Bt==="+r"?"#d8312a":"#1f9a52",A.fillRect(mt+50,Yt+22,28,84),A.fillRect(mt+22,Yt+50,84,28)):Bt==="bus"?(A.beginPath(),A.roundRect(mt+22,Yt+26,84,66,10),A.fill(),A.fillStyle=gt,A.fillRect(mt+30,Yt+36,68,24),A.fillStyle="#fff",A.beginPath(),A.arc(mt+42,Yt+98,10,0,7),A.arc(mt+86,Yt+98,10,0,7),A.fill()):(A.font=`bold ${Bt.length>1&&/^[A-Z]/.test(Bt)?64:Bt==="i"?92:76}px "PingFang SC","Noto Sans SC",sans-serif`,A.fillText(Bt,mt+64,Yt+68))});let I=new is(S);I.colorSpace=On,I.anisotropy=8;let N=new Ht,W=new Ht,H=new Ht,U=(tt,lt,gt)=>{let Bt=!1;for(let mt=0,Yt=gt.length-1;mt<gt.length;Yt=mt++){let $t=gt[mt],wt=gt[Yt];$t[1]>lt!=wt[1]>lt&&tt<(wt[0]-$t[0])*(lt-$t[1])/(wt[1]-$t[1])+$t[0]&&(Bt=!Bt)}return Bt},J=(tt,lt)=>{let gt=null,Bt=40;for(let mt of e.roads)if(!["footway","path","steps"].includes(mt.kind))for(let Yt=1;Yt<mt.pts.length;Yt++){let $t=mt.pts[Yt-1],wt=mt.pts[Yt],F=wt[0]-$t[0],at=wt[1]-$t[1],bt=F*F+at*at||1,st=oi(((tt-$t[0])*F+(lt-$t[1])*at)/bt,0,1),_t=$t[0]+F*st,ft=$t[1]+at*st,rt=Math.hypot(tt-_t,lt-ft);rt<Bt&&(Bt=rt,gt={x:_t,z:ft,ux:F/Math.sqrt(bt),uz:at/Math.sqrt(bt)})}return gt},q=(tt,lt,gt,Bt,mt,Yt,$t,wt)=>{let F=[[lt,Bt,Yt],[gt,Bt,Yt],[gt,Bt,$t],[lt,Bt,$t],[lt,mt,Yt],[gt,mt,Yt],[gt,mt,$t],[lt,mt,$t]];for(let at of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])tt.quad(F[at[0]],F[at[1]],F[at[2]],F[at[3]],wt)},k=(tt,lt,gt,Bt,mt,Yt,$t,wt,F,at)=>{let bt=-mt,st=Bt,_t=(rt,Lt,De)=>[lt+Bt*rt+bt*Lt,De,gt+mt*rt+st*Lt],ft=[_t(-Yt,-$t,wt),_t(Yt,-$t,wt),_t(Yt,$t,wt),_t(-Yt,$t,wt),_t(-Yt,-$t,F),_t(Yt,-$t,F),_t(Yt,$t,F),_t(-Yt,$t,F)];for(let rt of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])tt.quad(ft[rt[0]],ft[rt[1]],ft[rt[2]],ft[rt[3]],at)};for(let tt of e.places){if(tt.category!=="service"&&tt.category!=="transport")continue;let lt=l.find(([Dt])=>Dt.test(tt.n))?.[1];if(!lt||/公司|营业厅/.test(tt.n)||sr[tt.n])continue;let gt=v.indexOf(lt),Bt=gt%4/4,mt=1-Math.floor(gt/4)/4,Yt=[[Bt+.004,mt-.246],[Bt+.246,mt-.246],[Bt+.246,mt-.004],[Bt+.004,mt-.004]],$t=e.buildings.find(Dt=>Math.abs(Dt.rectCenter[0]-tt.x)<40&&Math.abs(Dt.rectCenter[1]-tt.z)<40&&U(tt.x,tt.z,Dt.ring)),wt=ui(tt.x,tt.z),F=$t?Wn.has($t.osmId)?$t.base+4.2:$t.base+$t.wallHeight+($t.roofRise||0):wt,at=5.5,bt=F+($t?1.5:7),st=at/2;q(W,tt.x-.18,tt.x+.18,$t?F-.5:wt,bt,tt.z-.18,tt.z+.18,"#5b6066");let _t=tt.x-st,ft=tt.x+st,rt=tt.z-st,Lt=tt.z+st,De=bt,Ot=bt+at;N.quad([_t,De,Lt],[ft,De,Lt],[ft,Ot,Lt],[_t,Ot,Lt],"#ffffff",Yt),N.quad([ft,De,rt],[_t,De,rt],[_t,Ot,rt],[ft,Ot,rt],"#ffffff",Yt),N.quad([ft,De,Lt],[ft,De,rt],[ft,Ot,rt],[ft,Ot,Lt],"#ffffff",Yt),N.quad([_t,De,rt],[_t,De,Lt],[_t,Ot,Lt],[_t,Ot,rt],"#ffffff",Yt);let de=[[Bt+.12,mt-.12],[Bt+.13,mt-.12],[Bt+.13,mt-.13],[Bt+.12,mt-.13]];if(N.quad([_t,Ot,Lt],[ft,Ot,Lt],[ft,Ot,rt],[_t,Ot,rt],"#ffffff",de),lt==="bus"&&tt.n!=="\u4E09\u89D2\u6D32\u8F66\u7AD9"){let Dt=J(tt.x,tt.z);if(Dt){let Xt=Dt.x,be=Dt.z,Ee=ui(Xt,be)+.45;k(H,Xt,be,Dt.ux,Dt.uz,4.6,1.25,Ee,Ee+2.9,"#2fae6a"),k(H,Xt,be,Dt.ux,Dt.uz,4.62,1.27,Ee+1.55,Ee+2.45,"#2b3a40"),k(H,Xt,be,Dt.ux,Dt.uz,4.5,1.2,Ee+2.9,Ee+3.1,"#f4f1e8");for(let j of[-2.9,2.9])for(let Rt of[-1,1]){let Ct=Xt+Dt.ux*j-Dt.uz*1.2*Rt,zt=be+Dt.uz*j+Dt.ux*1.2*Rt;k(H,Ct,zt,Dt.ux,Dt.uz,.5,.18,Ee-.45,Ee+.5,"#2a2a2a")}}}if(lt==="fuel"){let Dt=wt+5.2;q(H,tt.x-6,tt.x+6,Dt,Dt+.8,tt.z-4.5,tt.z+4.5,"#f4f1e8"),q(H,tt.x-6.05,tt.x+6.05,Dt+.15,Dt+.55,tt.z-4.55,tt.z+4.55,"#d9432f");for(let[Xt,be]of[[-5,-3.5],[5,-3.5],[-5,3.5],[5,3.5]])q(H,tt.x+Xt-.2,tt.x+Xt+.2,wt,Dt,tt.z+be-.2,tt.z+be+.2,"#e8e4da");for(let Xt of[-2.2,2.2])q(H,tt.x+Xt-.5,tt.x+Xt+.5,wt,wt+1.9,tt.z-.35,tt.z+.35,"#d9432f")}}let K=new Rn;ie.add(K),Si.push(N.mesh(new fs({map:I,toneMapped:!1}),K),W.mesh(Mt("#ffffff",{vertexColors:!0}),K)),H.p.length&&H.mesh(Mt("#ffffff",{vertexColors:!0,side:pn}),K)}for(let[l,g]of cn){let v=new wn;v.setAttribute("position",new Ke(g.p,3)),v.setAttribute("color",new Ke(g.c,3)),l.add(new Do(v,new lo({vertexColors:!0})))}if(_){let l=Qg(_,Mt);Jt.add(l),ln.push(l),Ls.set(y.n,_.floor+7.5)}for(let l of e.siteModels||[])if(l.kind==="basketball-half-court"){let g=t1(l,ui,Mt);Jt.add(g),ln.push(g)}{let l=new Map,g=A=>[A.type,A.color?.getHexString(),A.emissive?.getHexString(),A.emissiveIntensity,A.roughness,A.metalness,A.opacity,A.transparent,A.side,A.map?.uuid,A.emissiveMap?.uuid,A.vertexColors,A.flatShading,A.depthWrite,A.depthTest,A.alphaTest,A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits,A.fog,A.toneMapped].join("/"),v=A=>{let I=g(A);return l.has(I)||l.set(I,A),l.get(I)},S=A=>{for(let N of[...A.children])!N.isMesh&&N.children.length&&S(N);let I=new Map;for(let N of A.children){if(!N.isMesh||N.isInstancedMesh||N.isSkinnedMesh||Array.isArray(N.material)||N.children.length||!N.visible||Object.keys(N.geometry.morphAttributes).length)continue;N.material=v(N.material);let W=N.geometry,H=g(N.material)+"|"+Object.keys(W.attributes).sort().join()+"|"+!!W.index+"|"+N.castShadow+N.receiveShadow+"|"+N.renderOrder;I.has(H)||I.set(H,[]),I.get(H).push(N)}for(let N of I.values()){if(N.length<2)continue;let W=ho(N.map(U=>(U.matrixAutoUpdate&&U.updateMatrix(),U.geometry.clone().applyMatrix4(U.matrix))));if(!W)continue;let H=new $e(W,N[0].material);H.castShadow=N[0].castShadow,H.receiveShadow=N[0].receiveShadow,H.renderOrder=N[0].renderOrder;for(let U of N)A.remove(U);A.add(H)}};for(let A of Jt.children)A.isGroup&&S(A)}for(let l of ln)kn.push(l);let Jl=[];if(x.capabilities.isWebGL2||x.extensions.has("OES_element_index_uint")){let l=[li,...Jt.children.filter(g=>g.isMesh&&!g.isInstancedMesh&&!g.material.transparent&&!g.children.length&&g.geometry.attributes.position.count>3e3)];for(let g of l){let v=e1(g);v&&Jl.push(v)}}Tt.traverse(l=>{l.isMesh&&(l.updateMatrix(),l.matrixAutoUpdate=!1)});let A1=qa?.styleScene({scene:xt,terrain:li,built:Jt,forest:pe,decor:ie,sun:Te,ramp:ce,featuredPin:zr,spatialBatches:Jl,detailedGroups:ln});qa&&Tt.updateMatrixWorld(!0);let ar=e.places.map(l=>({...l})),ap=new Map(ar.map(l=>[l.n,l])),R1=new Map(ar.map(l=>[l.placeId,l])),gh=l=>l.quality?.startsWith("legacy")||["overture","unverified_listing","derived_area","owner_reported"].includes(l.quality),Zi=null,jl="all",Zo="",C1=0,Kl=0,lp=null,P1={temple:"\u5BFA",hotel:"\u5BBF",transport:"\u884C",nature:"\u5C71",sight:"\u666F",village:"\u6751",service:"\u516C"},L1={temple:["temple"],sight:["sight","nature","village"],service:["service","transport"]},cp=om(ar),lr=ar.find(l=>l.featured),I1=l=>l.quality==="owner_reported"?um:l.featured?"\u4E1A\u4E3B\u63D0\u4F9B\u5B9E\u62CD \xB7 \u4F4D\u7F6E\u6309\u95E8\u724C\u4F30\u8BA1":l.qualityLabel||{converted_listing:"\u643A\u7A0B\u516C\u5F00\u5750\u6807 \xB7 \u5DF2\u6362\u7B97",mapped:"OpenStreetMap \u5730\u56FE\u8BB0\u5F55",multi_source:"\u591A\u4E2A\u5E73\u53F0\u5750\u6807\u76F8\u4E92\u5370\u8BC1",platform_listing:"\u516C\u5F00\u5E73\u53F0\u5750\u6807 \xB7 \u5355\u4E00\u6765\u6E90",unverified_listing:"\u5355\u4E00\u5E73\u53F0\u6536\u5F55 \xB7 \u4F4D\u7F6E\u4E0E\u8425\u4E1A\u72B6\u6001\u5F85\u6838",derived_area:"\u7531\u95E8\u724C\u5730\u5740\u8303\u56F4\u63A8\u7B97",overture:"\u516C\u5F00\u5730\u56FE\u8BB0\u5F55 \xB7 \u5F85\u590D\u6838",legacy_osm:"\u65E7\u7248\u5730\u56FE\u70B9 \xB7 \u5F85\u590D\u6838",user_confirmed:"\u7528\u6237\u5B9E\u5730\u786E\u8BA4"}[l.quality]||"\u65E7\u7248\u4F30\u8BA1\u4F4D\u7F6E \xB7 \u5F85\u6838",Ql=new Map;for(let l of e.buildings){let g=Math.floor(l.center[0]/60)+","+Math.floor(l.center[1]/60);Ql.has(g)||Ql.set(g,[]),Ql.get(g).push(l)}function D1(l,g=20){let v=null,S=g,A=Math.floor(l.x/60),I=Math.floor(l.z/60);for(let N=-1;N<=1;N++)for(let W=-1;W<=1;W++)for(let H of Ql.get(A+N+","+(I+W))||[]){let U=Math.hypot(l.x-H.center[0],l.z-H.center[1]);U<S&&(v=H,S=U)}return v}let up=new Map(e.buildings.map(l=>[l.id,l])),U1='<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.2H9.6V20H5a1 1 0 0 1-1-1z"/></svg>',N1={featured:[14.85,9.5,48,39],area:[16.5,11.5,4,15],major:[14.04,8.8,34,34],small:[10.71,6.6,24,27],road:[10.2,6.2,18,20],plain:[12.24,7.5,29,31]};function O1(l,g){let[v,S,A,I]=N1[["featured","area","major","small","road"].find(W=>l.includes(W))||"plain"],N=A;for(let W of g)N+=W.codePointAt(0)>=11904?v:S;return[Math.ceil(N),I]}function xh(l,g,v,S){let A=Ce("div","maplabel pin "+g);l.placeId&&(A.dataset.placeId=l.placeId),l.stem=g.includes("featured")?9:g.includes("area")||g.includes("road")?0:7;let I=Ce("button","");if(I.type="button",I.tabIndex=-1,l.featured){let W=Ce("span","lb-icon");W.innerHTML=U1,I.append(W)}I.append(v),S&&(I.onclick=S),A.append(I,Ce("i"));let N=new Ho(A);return N.center.set(.5,1),l.label=N,l.el=A,[l.labelWidth,l.labelHeight]=O1(g,v),N}for(let l of ar){if(!Number.isFinite(l.x)||!Number.isFinite(l.z)||!(l.searchable||l.featured))continue;let g=(l.featured?"featured ":"")+"c-"+l.category+(l.p===1&&!l.featured?" major":"")+(gh(l)?" estimated":"")+(l.category==="village"?" area":""),v=xh(l,g,l.displayName||l.shortName||l.n,()=>go(l,!1));l.tier=l.featured||l.p===1?2:l.category==="temple"&&l.story?1:0;let S=l.n==="\u767E\u5C81\u5BAB"?e.buildings.find(I=>I.osmId===541482372):sr[l.n]?e.buildings.find(I=>I.osmId===sr[l.n]):null,A=S||l.buildingId&&up.get(l.buildingId)||D1(l,l.featured?12:35);l.top=Ls.get(l.n)??(Wn.has(S?.osmId)?S.base+4.4:l.category==="village"?f(l.x,l.z)+40:A?A.base+A.wallHeight+A.roofRise:f(l.x,l.z)+(l.category==="temple"?22:l.featured?9:11)),v.position.set(S?S.center[0]:l.x,l.top+5,S?S.center[1]:l.z),l.nearest=A,l.limit=l.featured||l.p===1?1/0:l.category==="village"?2600:l.category==="temple"||l.p<=2?3600:1900}let tc=[];for(let l of ar)for(let g of l.halls||[]){let v={n:g.n,x:g.x,z:g.z,p:5,parent:l,limit:300,hall:!0};xh(v,"small hall",g.n,()=>go(l,!1)),v.top=f(g.x,g.z)+9,v.label.position.set(g.x,v.top+4,g.z),tc.push(v)}{let l=new Map;for(let g of e.roads){if(!g.name||g.pts.length<2)continue;let v=0;for(let S=1;S<g.pts.length;S++)v+=Math.hypot(g.pts[S][0]-g.pts[S-1][0],g.pts[S][1]-g.pts[S-1][1]);(!l.has(g.name)||l.get(g.name).len<v)&&l.set(g.name,{r:g,len:v})}for(let[g,{r:v}]of l){let S=v.pts[Math.floor(v.pts.length/2)],A={n:g,x:S[0],z:S[1],p:4,limit:2200,road:!0};xh(A,"road",g.replace(/\s*\(.*\)$/,""),null),A.top=f(S[0],S[1]),A.label.position.set(S[0],A.top+3,S[1]),tc.push(A)}}let F1=ar.concat(tc).filter(l=>l.label);function cr(l,g,v=900,S=145,A=57){let I=new V(l,f(l,g)*Tt.scale.y,g),N=S*Math.PI/180,W=A*Math.PI/180;return{target:I,pos:I.clone().add(new V(-Math.sin(N)*v*Math.sin(W),v*Math.cos(W),Math.cos(N)*v*Math.sin(W)))}}let ii=null,Jo=!1,ur=null,hp=null,Ms=null,yh=[],vi=wg(he,Me,{reducedMotion:Br}),fp=Tg(he,Me,{width:n,depth:s,cellSize:Math.min(n,s)/(r-1),heightAt:(l,g)=>f(l,g)*Tt.scale.y,isCut:Un,automatic:()=>vi.active||!!ii?.previewing}),jo=Ce("div","my-location");jo.append(Ce("span","","\u6211\u7684\u4F4D\u7F6E"),Ce("i"));let kr=new Ho(jo);kr.center.set(.5,1),kr.renderOrder=10,kr.visible=!1,xt.add(kr);let Ko=qt("#locate"),B1=qt("#location-status"),vh=null,ec=!1,hr=null,dp="",_h=new Set,Mh={off:"\u5B9A\u4F4D\u5DF2\u5173\u95ED",waiting:"\u6B63\u5728\u83B7\u53D6\u4F4D\u7F6E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u6309\u94AE\u53EF\u5173\u95ED",inside:"\u5B9A\u4F4D\u5DF2\u5F00\u542F",outside:"\u60A8\u5DF2\u8D85\u51FA\u5730\u56FE\u8986\u76D6\u8303\u56F4\uFF0C\u8FD4\u56DE\u8303\u56F4\u540E\u4F1A\u81EA\u52A8\u663E\u793A",inaccurate:"\u5B9A\u4F4D\u7CBE\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u79FB\u81F3\u5F00\u9614\u5904",approximate:"\u4F4D\u7F6E\u7CBE\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u201C\u7CBE\u786E\u4F4D\u7F6E\u201D\u8BBE\u7F6E\u6216\u79FB\u81F3\u5F00\u9614\u5904",stale:"\u6682\u672A\u6536\u5230\u65B0\u4F4D\u7F6E\uFF0C\u6B63\u5728\u7B49\u5F85\u66F4\u65B0",timeout:"\u5B9A\u4F4D\u6682\u65F6\u8D85\u65F6\uFF0C\u6B63\u5728\u5C1D\u8BD5\u66F4\u65B0\uFF1B\u53EF\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1",unavailable:"\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1\uFF1B\u5FAE\u4FE1\u4E2D\u53EF\u5C1D\u8BD5\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00",denied:"\u672A\u83B7\u5F97\u5B9A\u4F4D\u6743\u9650\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u548C\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u5B9A\u4F4D\u540E\u91CD\u8BD5",insecure:"\u5B9A\u4F4D\u9700\u8981 HTTPS\uFF0C\u8BF7\u6253\u5F00\u7EBF\u4E0A\u5B89\u5168\u7F51\u5740",unsupported:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5B9A\u4F4D\uFF0C\u8BF7\u5C1D\u8BD5\u7CFB\u7EDF\u6D4F\u89C8\u5668",paused:"\u5B9A\u4F4D\u5DF2\u6682\u505C\uFF0C\u8FD4\u56DE\u9875\u9762\u540E\u7EE7\u7EED"},bh=o1({geo:e.geo,terrain:t,onChange:({state:l,point:g,enabled:v,changed:S,fresh:A})=>{vh=g,kr.visible=!!g,ec=!0,jo.classList.toggle("is-stale",!!g&&!A),jo.firstChild.textContent=A?"\u6211\u7684\u4F4D\u7F6E":"\u4E0A\u6B21\u4F4D\u7F6E",Ko.setAttribute("aria-pressed",String(v)),Ko.setAttribute("aria-label",v?"\u5173\u95ED\u6211\u7684\u4F4D\u7F6E":"\u663E\u793A\u6211\u7684\u4F4D\u7F6E"),Ko.setAttribute("aria-busy",String(l==="waiting")),Ko.dataset.state=l;let I=[l,v,!!g,A].join(":");if(I!==dp){let N=g?Math.ceil(g.accuracy/10)*10:0;B1.textContent=g?A?`\u6211\u7684\u4F4D\u7F6E \xB7 \u7CBE\u5EA6\u7EA6 ${N} \u7C73\uFF08\u4EC5\u4F9B\u53C2\u8003\uFF09`:`${Mh[l]}\uFF1B\u663E\u793A\u4E0A\u6B21\u4F4D\u7F6E\uFF0C\u975E\u5B9E\u65F6\u5B9A\u4F4D`:Mh[l],dp=I}if((!v||["paused","outside","stale"].includes(l))&&(hr=null),S&&!["inside","paused","waiting","off"].includes(l)&&!_h.has(l)&&(_h.add(l),ah(Mh[l])),g&&A&&hr!==null){let N=performance.now()-hr<2e4&&!ii?.previewing&&!vi.active;hr=null,N&&Xs(cr(g.x,g.z,650),1e3)}}});Ko.onclick=()=>{bh.enabled?bh.stop():(_h.clear(),hr=performance.now(),bh.start())},Me.addEventListener("gesturestart",()=>{hr=null});function z1(){if(vh){let{x:l,z:g}=vh;kr.position.set(l,f(l,g)*Tt.scale.y+8,g),kr.updateMatrixWorld(!0)}}function Xs(l,g=1200,v=null,S=0){Ms&&(ur?.cancel(),Ms=null),hr=null,ii?.stopPreview(),vi.move(l,g,v,S),Jo&&Ji()}let pp=l=>oi(900+he.position.distanceTo(l.pos)*.35,1100,2400),Ds=null;function mp(){let l=vi.destination;Ds??={pos:(l?l.pos:he.position).clone(),target:(l?l.target:Me.target).clone(),view:qt("[data-view].active")?.dataset.view}}function k1(){let l=Ds;Ds=null,l&&(Xs(l,Math.round(pp(l)*1.2)),Li("[data-view]").forEach(g=>g.classList.toggle("active",g.dataset.view===l.view)),nc())}let Sh=()=>{let l=Me.target.clone().sub(he.position);return Math.atan2(l.x,-l.z)*180/Math.PI};function Eh(l=Bn?220:160){return cr(lr.x,lr.z,l,15,57)}function gp(l){return l.model?.kind==="entrance-checkpoint"&&_?cr(l.x,l.z,Bn?150:110,_.viewAzimuth,59):cr(l.x,l.z,l.category==="temple"?400:300,Sh(),57)}function H1(l,g,v,S){let A=l.getBoundingClientRect(),I=g.getBoundingClientRect(),N=A.width/l.offsetWidth||1;l.style.setProperty(v,((I.left-A.left)/N-l.clientLeft).toFixed(2)+"px"),l.style.setProperty(S,(I.width/N).toFixed(2)+"px")}function nc(){let l=qt("[data-view].active")?.dataset.view;ur?.setActive(l),hp?.setActive(l,{smooth:!0})}function wh(){Li("[data-view]").forEach(l=>l.classList.remove("active")),nc()}let Th=()=>cr(-1390,50,Bn?1550:1370,38,53);function ic(l){let g=vi.destination?.orbit?vi.destination:null;return Me.dispatchEvent({type:"gesturestart"}),fp.pose({...l,base:g})}function Ah(l){return{town:Th,all:()=>cr(-150,200,7800,110,51),top:()=>ic({heading:0,polar:Math.PI/180}),baisui:()=>{let v=e.buildings.find(S=>S.osmId===541482372);return cr(...v.center,260,60,63)},juzhilin:()=>Eh(),tiantai:()=>cr(773,1635,520,130,64)}[l]()}function Qo(l,g=1200){Ds=null;let v=Ah(l);Xs(v,g),Li("[data-view]").forEach(S=>S.classList.toggle("active",S.dataset.view===l)),nc()}Li("[data-view]:not(.ruler-stop)").forEach(l=>l.onclick=()=>Qo(l.dataset.view)),Me.addEventListener("gesturestart",()=>{let l=!!vi.destination?.onDone;Ms&&(ur?.cancel(),Ms=null),vi.cancel(),wh(),l&&!qt("#card").classList.contains("show")&&(ja++,rc(),Ds=null),Ji()}),Me.addEventListener("gesturestart",()=>fp.constrain()),Xs(Th(),0),qt("#north").onclick=()=>Xs(ic({heading:0}),650),qt("#zoom-in").onclick=()=>Xs(ic({scale:.65}),450),qt("#zoom-out").onclick=()=>Xs(ic({scale:1/.65}),450);let ta=null,sc=null;function Ja(){ta&&delete ta.dataset.pressed,ta=null,sc=null}qt(".stamp-row").addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"||!l.isPrimary||l.button!==0)return;let g=l.target.closest(".tool-button");!g||g.disabled||(Ja(),ta=g,sc=l.pointerId,g.dataset.pressed="true")}),addEventListener("pointermove",l=>{if(!ta||l.pointerId!==sc)return;let g=ta.getBoundingClientRect();(l.clientX<g.left||l.clientX>g.right||l.clientY<g.top||l.clientY>g.bottom)&&Ja()},{passive:!0});for(let l of["pointerup","pointercancel","lostpointercapture"])addEventListener(l,g=>{g.pointerId===sc&&Ja()},!0);addEventListener("blur",Ja),document.addEventListener("visibilitychange",()=>{document.hidden&&Ja()});function Rh(l){let g=Ce("div","links");for(let v of l.sources||[]){if(!/^https:\/\//.test(v.url))continue;let S=Ce("a","",v.name);S.href=v.url,S.target="_blank",S.rel="noopener",g.append(S)}return g}function rc(){Zi?.el&&Zi.el.classList.remove("selected"),Zi=null;for(let l of Li(".place-item.selected"))l.classList.remove("selected")}let ja=0,Ch=l=>!!l?.isConnected&&!l.disabled&&!l.closest("[inert]")&&l.getClientRects().length>0&&getComputedStyle(l).visibility!=="hidden",Ka=()=>{let l=document.activeElement;return!l||l===document.body||!Ch(l)};function Qa(l){if(!l)return;let g=()=>{Ch(l)&&document.activeElement!==l&&l.focus({preventScroll:!0})};g(),document.activeElement!==l&&requestAnimationFrame(g)}function oc(...l){for(let g of l)if(Ch(g))return g.focus({preventScroll:!0}),!0;return!1}let tl=null,ac=null,Ph=null;function xp(){let l=qt("#card"),g=document.activeElement;l.classList.contains("show")||l.contains(g)||(tl=g&&g!==document.body?g:null,ac=g?.matches?.(".place-item")?g.dataset.name:null)}function ea(l=!0){let g=qt("#card"),v=g.classList.contains("show"),S=g.contains(document.activeElement);if(ja++,vi.cancel(),rc(),Wo(g),Ji(),l?k1():Ds=null,v&&(S||Ka())){let A=ac&&[...Li("#place-list .place-item")].find(I=>I.dataset.name===ac);oc(tl,A,!Bn&&!qt("#panel").classList.contains("closed")?qt('.panel-tabs [aria-selected="true"]'):null,qt("#panel-open"))}tl=ac=null}function el(l){let g=qt("#settings"),v=!l&&g.querySelector(".settings-wrap").contains(document.activeElement);g.classList.toggle("collapsed",!l),qt("#settings-toggle").setAttribute("aria-expanded",l),Jo&&Ji(),v&&Qa(qt("#settings-toggle"))}function Lh(){let l=qt("#data-dialog");l.open&&(l.classList.add("closing"),setTimeout(()=>{l.classList.remove("closing"),l.close(),Ji()},190))}function nl(l){Bn&&(l!=="directory"&&(qt("#panel").classList.add("closed"),qt("#search").blur(),Ji()),l!=="detail"&&ea(!1),l!=="settings"&&el(!1),l!=="data"&&Lh())}let V1='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';function yp(l,g,{cat:v="",sub:S="",hero:A=null,featured:I=!1}={}){nl("detail");let N=qt("#card"),W=N.classList.contains("show");N.replaceChildren(),N.classList.toggle("featured",I);let H=Ce("div","card-head"),U=Ce("div","card-content"+(W?" swap":"")),J=Ce("button","close icon-btn");J.innerHTML=V1,J.setAttribute("aria-label","\u5173\u95ED\u5730\u70B9\u8BE6\u60C5"),J.onclick=()=>ea();let q=Ce("h2","",l);q.tabIndex=-1,H.append(Ce("span","tag"+(v?" c-"+v:""),g),q),S&&H.append(Ce("p","sub",S)),U.tabIndex=0,U.setAttribute("role","region"),U.setAttribute("aria-label","\u5730\u70B9\u8BE6\u7EC6\u5185\u5BB9");let k=document.activeElement,K=k===tl||N.contains(k),tt=Ce("div","sheet-grip");return tt.setAttribute("aria-hidden","true"),A&&N.append(A),N.append(J,H,U,tt),W||Xa(N),Ji(),requestAnimationFrame(Ji),(K||Ka())&&Qa(q),U}let{open:vp,close:G1}=s1({reducedMotion:Br,onToggle:()=>Ji(),focusLost:Ka,restoreFocus:oc,fallbackFocus:()=>qt("#card .card-head h2")}),_p={temple:"\u5BFA\u9662",sight:"\u666F\u70B9",nature:"\u5C71\u6C34\u666F\u89C2",village:"\u6751\u843D\u5730\u540D",service:"\u516C\u5171\u670D\u52A1",transport:"\u4EA4\u901A",hotel:"\u4F4F\u5BBF"},W1="17356648281",Mp="173 5664 8281";function bp(l){let g=Ce("details","more");return g.append(Ce("summary","",l)),g}function X1(l,g,v){let S=Ce("button","btn "+l);return S.type="button",S.innerHTML=g,S.append(v),S}let q1='<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>',Y1='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',$1='<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>';function Sp(l){let g=e.routes?.find(H=>H.id==="juzhilin-halfday"),v=ii?.canResume?ii.active:null,S=l.querySelector(".route-teaser"),A=v?"resume:"+v.id:g?"start":"";if((S?.dataset.kind||"")===A)return;if(!A){S?.remove();return}let I=Ce("button","route-teaser"),N=Ce("span","");I.type="button",I.dataset.kind=A,I.innerHTML=q1,v?(N.append(Ce("b","","\u7EE7\u7EED\u8DEF\u7EBF\u9884\u6F14"),Ce("small","",v.short+" \xB7 \u4ECE\u521A\u624D\u6682\u505C\u7684\u4F4D\u7F6E\u7EE7\u7EED")),I.onclick=()=>ii.canResume&&ii.active===v?ii.startPreview():ii.open(v.id)):(N.append(Ce("b","","\u4ECE\u8FD9\u91CC\u51FA\u53D1 \xB7 "+g.short),Ce("small","",`${g.duration} \xB7 \u8089\u8EAB\u5B9D\u6BBF \u2192 \u5316\u57CE\u5BFA \u2192 \u7F06\u8F66\u4E0A\u767E\u5C81\u5BAB \xB7 \u770B\u8DEF\u7EBF`)),I.onclick=()=>ii?.open(g.id)),I.append(N);let W=l.querySelector(".card-summary");if(S){let H=document.activeElement===S;S.replaceWith(I),H&&I.focus({preventScroll:!0})}else W?W.after(I):l.append(I)}function Z1(){let l=qt("#card");l.classList.contains("show")&&l.classList.contains("featured")&&Sp(l.querySelector(".card-content"))}function go(l,g){xp(),rc(),Zi=l,l.el&&l.el.classList.add("selected");let v=++ja,S=()=>{let N=null;if(l.featured){N=Ce("div","card-hero");let k=[["jzl-1",640],["jzl-2",541],["jzl-5",720],["jzl-6",540],["jzl-3",540],["jzl-4",640]],K=k.map(([tt])=>{let lt=`media/juzhilin/${tt}.jpg`;return window.__JIUHUA_MEDIA__?.[lt]||lt});for(let[tt,lt]of K.entries()){let gt=Ce("a");gt.href=lt,gt.target="_blank",gt.rel="noopener",gt.onclick=mt=>{mt.preventDefault(),vp(K,tt,void 0,void 0,gt)};let Bt=Ce("img");Bt.width=960,Bt.height=k[tt][1],Bt.src=lt,Bt.alt="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",Bt.loading="lazy",gt.append(Bt),N.append(gt)}}let W=[...l.photos||[],...l.viewing?.photos||[]];if(W.length){N=Ce("div","card-hero");let k=W,K=k.map(tt=>window.__JIUHUA_MEDIA__?.[tt.src]||tt.src);for(let[tt,lt]of k.entries()){let gt=Ce("a");gt.href=K[tt],gt.setAttribute("aria-label",lt.alt+"\uFF0C\u70B9\u5F00\u653E\u5927"),gt.onclick=$t=>{$t.preventDefault(),vp(K,tt,l.n,k,gt)};let Bt=Ce("img"),mt=window.__JIUHUA_MEDIA__,Yt=lt.thumb&&(mt?mt[lt.thumb]:lt.thumb);Bt.src=Yt||K[tt],Bt.width=lt.width,Bt.height=lt.height,Bt.alt=lt.alt,Bt.loading="lazy",gt.append(Bt),lt.takenAt&&gt.append(Ce("span","photo-date",lt.takenAt.slice(0,4)+"\u5E74\u5B9E\u62CD \xB7 \u70B9\u5F00\u653E\u5927")),N.append(gt)}}let H=yp(l.displayName||(l.featured?l.shortName:l.n),l.featured?"\u7CBE\u9009\u6C11\u5BBF \xB7 \u5B9E\u62CD\u5EFA\u6A21":_p[l.category]||"\u5730\u70B9",{cat:l.category,hero:N,featured:!!l.featured}),U=Ce("div","chips");(l.address||l.zone)&&U.append(Ce("span","",l.address||l.zone)),l.featured&&U.append(Ce("span","","\u4E1A\u4E3B\u5B9E\u62CD \xB7 \u4E09\u7EF4\u5EFA\u6A21")),U.append(Ce("span","",`\u6D77\u62D4\u7EA6 ${Math.round(p(f(l.x,l.z)))} m`)),l.halls?.length&&U.append(Ce("span","",`\u6BBF\u5802 ${l.halls.length} \u5904`)),l.transit?.length&&U.append(Ce("span","","\u666F\u533A\u4EA4\u901A\u7AD9\u70B9"));let J=Ce("div","card-summary");if(J.append(U),H.append(J),l.featured&&Sp(H),l.featured&&H.append(Ce("p","lead","\u4E09\u5C42\u9000\u53F0\u7684\u5C71\u5730\u6C11\u5BBF\uFF1A\u5C4B\u9876\u9732\u53F0\u8FDC\u773A\u4E5D\u534E\u8BF8\u5CF0\uFF0C\u4E8C\u5C42\u6728\u5E73\u53F0\u4E0E\u7F57\u6C49\u677E\u5C0F\u9662\uFF0C\u95E8\u524D\u505C\u8F66\u573A\u5E26\u5145\u7535\u6869\uFF0C\u6321\u5899\u4E0A\u65B9\u662F\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u3002")),l.highlight){let k=Ce("p","highlight");k.append(Ce("b","","\u770B\u70B9"),l.highlight),H.append(k)}if(l.note&&H.append(Ce("p","lead",l.note)),l.story?.length){let k=Ce("div","story-box");k.append(Ce("h4","",l.story.some(K=>K.kind==="\u5730\u8C8C")?"\u5730\u8C8C\u770B\u70B9":"\u6587\u5316\u770B\u70B9"));for(let K of l.story){let tt=Ce("p","story");tt.append(kd(K.kind),K.text),k.append(tt)}H.append(k)}else l.architecture&&H.append(Ce("p","",l.architecture));if(l.transit?.length){let k=Ce("div","transit");for(let K of l.transit)k.append(Ce("p","",`${K.route}${K.stop&&K.route!==K.stop?`\uFF08${K.stop}\u7AD9\uFF09`:""}\uFF1A${K.hours}`)),K.order&&k.append(Ce("small","",K.order)),K.phone&&k.append(Ce("small","",`\u54A8\u8BE2 ${K.phone}`));k.append(Ce("small","",`\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6 \xB7 \u4E5D\u534E\u5C71\u98CE\u666F\u533A\u5B98\u7F51 ${e.transit?.retrieved||""} \u67E5\u8BE2`)),H.append(k)}let q=bp(l.featured?"\u5EFA\u6A21\u8BF4\u660E":l.photos?.length?"\u8D44\u6599\u4E0E\u7167\u7247\u51FA\u5904":"\u8D44\u6599\u4E0E\u4F9D\u636E");if(l.storySources?.length){let k=Rh({sources:l.storySources});k.prepend(Ce("span","","\u6587\u5B57\u51FA\u5904")),q.append(k)}if(l.halls?.length&&q.append(Ce("p","",`\u5BFA\u5185\u6BBF\u5802 ${l.halls.length} \u5904\uFF1A${l.halls.slice(0,8).map(k=>k.n).join("\u3001")}${l.halls.length>8?"\u7B49":""}\uFF1B\u9760\u8FD1\u65F6\u663E\u793A\u4E3A\u5C0F\u6807\u6CE8\u3002`)),l.photos?.length){let k=Ce("div","photo-credits");k.append(Ce("h4","",`\u5B9E\u62CD\u7167\u7247 \xB7 ${l.photos.length} \u5F20`));for(let K of l.photos)k.append(Ce("p","",K.alt),Hd(K));q.append(k)}for(let k of[`\u5B9A\u4F4D\uFF1A${I1(l)}`,l.story?.length&&l.architecture,l.modelNote,l.positionNote,l.viewing?.source,l.aliases?.length&&!l.featured&&"\u5176\u4ED6\u540D\u79F0\uFF1A"+l.aliases.slice(0,4).join("\u3001"),l.category==="village"&&l.addressCount&&`\u7EA6 ${l.addressCount} \u4E2A\u516C\u5F00\u5730\u5740\u542B\u6B64\u5730\u540D\u3002`,l.quality?.startsWith("legacy")&&"\u6B64\u70B9\u6CBF\u7528\u539F\u7248\u5BFC\u89C8\u4F4D\u7F6E\uFF0C\u5C1A\u672A\u83B7\u5F97\u72EC\u7ACB\u5750\u6807\u8BC1\u636E\uFF1B\u865A\u7EBF\u6807\u6CE8\u8868\u793A\u5F85\u6838\u3002"])k&&q.append(Ce("p","",k));if(q.append(Ce("p","coords",`${l.lon?.toFixed(6)??""}\xB0E \xB7 ${l.lat?.toFixed(6)??""}\xB0N`),Rh(l)),H.append(q),l.featured){let k=Ce("div","card-actions"),K=Ce("a","btn accent");K.href="tel:"+W1,K.innerHTML=$1,K.append(Ce("span","full","\u81F4\u7535 "+Mp),Ce("span","short","\u81F4\u7535\u6C11\u5BBF")),K.setAttribute("aria-label","\u81F4\u7535\u5C45\u4E4B\u6797\u6C11\u5BBF "+Mp),k.append(K),J.append(k)}};if(Bn&&(qt("#panel").classList.add("closed"),Ji()),Li(".place-item").forEach(N=>N.classList.toggle("selected",N.dataset.name===l.n)),!g){ii?.stopPreview(),vi.cancel(),S();return}let A=qt("#card");A.classList.contains("show")&&Wo(A,440),mp(),wh();let I=l.featured?Eh():gp(l);qt("#flight-hint .fh-name").textContent=l.displayName||(l.featured?l.shortName:l.n),Xs(I,pp(I),()=>{if(v!==ja||Zi!==l){Ji();return}A.classList.add("arrive"),S(),clearTimeout(A._arrive),A._arrive=setTimeout(()=>A.classList.remove("arrive"),1600)},150)}function J1(l){let g=dm(l,ap);if(g){go(g,!1);return}xp(),ii?.stopPreview(),vi.cancel(),ja++,rc();let v=l.positionQuality==="ml_roofprint",S=yp(l.name||l.precinct||l.templeGuess||"\u5BFA\u9662\u5EFA\u7B51","\u5BFA\u9662\u5EFA\u7B51",{cat:"temple",sub:l.precinct?`${l.precinct} \u5BFA\u9662\u8303\u56F4\u5185`:""}),A=Ce("div","chips");A.append(Ce("span","",`\u5360\u5730\u7EA6 ${Math.round(l.area)} m\xB2`),Ce("span","",`${l.levels||"-"} \u5C42`),Ce("span","",`\u5899\u9AD8 ${l.wallHeight.toFixed(1)} m`)),S.append(A);let I=bp("\u5916\u89C2\u4E0E\u6570\u636E\u4F9D\u636E");I.append(Ce("p","",v?"\u5E73\u9762\u8F6E\u5ED3\u6765\u81EA\u5F71\u50CF\u8BC6\u522B\uFF0C\u53EF\u80FD\u5305\u542B\u8BC6\u522B\u8BEF\u5DEE\u3002":"\u5E73\u9762\u5F62\u72B6\u4E0E\u671D\u5411\u6765\u81EA\u5730\u56FE\u8BB0\u5F55\u3002")),l.styleRule&&I.append(Ce("p","",`\u5916\u89C2\u4F9D\u636E\uFF08${{observed:"\u7167\u7247\u89C2\u5BDF",documented:"\u6587\u732E\u8BB0\u8F7D",inferred:"\u63A8\u65AD",secondary:"\u4E8C\u624B\u8D44\u6599"}[l.styleCertainty]||l.styleCertainty||"\u63A8\u65AD"}\uFF09\uFF1A${l.styleRule}\u3002\u9010\u680B\u697C\u5C42\u4E0E\u95E8\u7A97\u672A\u7ECF\u5B9E\u6D4B\u3002`)),I.append(Rh({sources:[{name:"\u67E5\u770B\u5EFA\u7B51\u6570\u636E\u6765\u6E90",url:l.source}]})),S.append(I);let N=Ce("div","card-actions"),W=X1("ghost",Y1,"\u73AF\u770B\u8FD9\u680B\u5EFA\u7B51");W.onclick=()=>{mp(),Xs(cr(...l.center,Math.max(70,l.width*3),Sh()+70,66)),wh()},N.append(W),S.append(N)}let Ep=new Vu,wp=new ge;function j1(l){if(vi.active||!Jt.visible)return;wp.set(l.clientX/innerWidth*2-1,-l.clientY/innerHeight*2+1),Ep.setFromCamera(wp,he);let g=Ep.intersectObjects(kn,!0)[0],v=g&&fm(g.object,R1,ap);if(v){go(v,!1);return}let S=g&&pm(g.object,g.faceIndex,e.buildings,up);S?.style==="temple"?J1(S):Bn&&ea()}let Tp=l=>jl==="all"||(L1[jl]||[jl]).includes(l.category);function K1(l,g=Zo){return Tp(l)&&cp.score(l,g)>=0}function lc(l){let g=qt("#place-list");g.classList.toggle("animate",!!l),g.replaceChildren();let v=cp.search(Zo,{accept:A=>Tp(A)&&(Zr(Zo)?!0:A.searchable||A===lr)});qt("#list-summary").textContent=`${v.length} \u4E2A\u7ED3\u679C \xB7 \u53EF\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u516C\u5171\u8BBE\u65BD\u4E0E\u5C45\u4E4B\u6797`;let S=v.slice(0,Zo?400:220);S.forEach((A,I)=>{let N=Ce("button","place-item"+(A===lr?" featured":"")+(A===Zi?" selected":""));l&&(N.style.animationDelay=Math.min(I,14)*16+"ms"),N.dataset.name=A.n,N.dataset.placeId=A.placeId,N.type="button",N.append(Ce("span","pi-icon c-"+A.category,A===lr?"\u5BBF":P1[A.category]||"\xB7"));let W=Ce("span","pi-text");W.append(Ce("strong","",A.displayName||(A===lr?A.shortName:A.n)),Ce("small",gh(A)?"estimate":"",A===lr?`\u7CBE\u9009\u6C11\u5BBF \xB7 ${A.address}`:[_p[A.category],A.highlight||(A.viewing?`\u53EF\u8FDC\u773A${A.viewing.name}`:A.zone)].filter(Boolean).join(" \xB7 ")+(gh(A)?" \xB7 \u4F4D\u7F6E\u5F85\u6838":""))),N.append(W),N.onclick=()=>go(A,!0),g.append(N)}),v.length>S.length&&g.append(Ce("p","empty",`\u53E6\u6709 ${v.length-S.length} \u4E2A\u70B9\u4F4D\u672A\u5217\u51FA\uFF0C\u8BF7\u8F93\u5165\u540D\u79F0\u3001\u95E8\u724C\u6216\u6751\u540D\u7F29\u5C0F\u8303\u56F4\u3002`)),v.length||g.append(Ce("p","empty","\u6CA1\u6709\u5339\u914D\u7684\u5730\u70B9\u3002\u53EF\u4EE5\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u6751\u540D\u6216\u8F66\u7AD9\u3001\u516C\u5395\u3001\u505C\u8F66\u573A\uFF0C\u4F8B\u5982\u201C\u5316\u57CE\u5BFA\u201D\u201C\u51E4\u51F0\u677E\u201D\u201C\u8F66\u7AD9\u201D\u3002"))}let Q1=am(qt("#search"),l=>{Zo=l,pt=!0,lc()}),tx=()=>Q1.flush();Li("[data-category]").forEach(l=>l.onclick=()=>{tx(),jl=l.dataset.category,Li("[data-category]").forEach(g=>g.classList.toggle("active",g===l)),lc(!0)}),lc();function Ap(){H1(qt(".panel-tabs"),qt(".panel-tabs .active"),"--tab-x","--tab-w")}function cc(l){let g=qt(".panel-tabs .active")?.dataset.tab;Li(".panel-tabs [data-tab]").forEach(v=>{let S=v.dataset.tab===l;v.classList.toggle("active",S),v.setAttribute("aria-selected",S),v.tabIndex=S?0:-1}),qt("#tab-routes").hidden=l!=="routes",qt("#tab-places").hidden=l!=="places",qt("#tab-guide").hidden=l!=="guide",l==="places"&&g!=="places"&&lc(!0),Ap()}function il(l){let g=qt("#panel"),v=document.activeElement;g.classList.contains("closed")&&!g.contains(v)&&(Ph=v!==document.body?v:null),ii?.stopPreview(),!Bn&&(qt("#card").classList.contains("show")||vi.destination?.onDone)&&ea(!1),vi.cancel(),l&&cc(l),nl("directory"),g.classList.remove("closed"),rl(),requestAnimationFrame(Ap);let S=qt(".tab-pane:not([hidden])");Qa(S?.id==="tab-places"?qt("#search"):S?.id==="tab-routes"&&!qt("#route-detail").hidden?qt("#route-detail"):qt('.panel-tabs [aria-selected="true"]'))}Li(".panel-tabs [data-tab]").forEach(l=>l.onclick=()=>cc(l.dataset.tab)),cc("routes"),Jg(e,qt("#guide")),qt(".panel-tabs").addEventListener("keydown",l=>{let g=Li(".panel-tabs [data-tab]"),v=g.indexOf(document.activeElement),S={ArrowLeft:v-1,ArrowRight:v+1,Home:0,End:g.length-1}[l.key];if(v<0||S===void 0)return;l.preventDefault();let A=g[(S+g.length)%g.length];cc(A.dataset.tab),A.focus()});function Rp(){let l=qt("#panel"),g=l.contains(document.activeElement);return l.classList.add("closed"),qt("#search").blur(),rl(),g}function Ih(l){(l||Ka())&&oc(Ph,qt("#route-hud .rh-list"),qt("#seal")),Ph=null}qt("#panel-close").onclick=()=>{let l=ii?.active&&!ii.canResume&&!qt("#tab-routes").hidden,g=Rp();l&&(ii.close(),Qo("town")),Ih(g)},qt("#panel-open").onclick=()=>il("places"),qt("#routes-open").onclick=()=>il("routes"),qt("#guide-open").onclick=()=>il("guide"),Bn&&qt("#panel").classList.add("closed"),qt("#settings-toggle").onclick=()=>{let l=qt("#settings").classList.contains("collapsed");l&&nl("settings"),el(l)},el(!1),hp=l1(qt("#lens-ring"),{reducedMotion:Br,onSelect(l,g){l==="juzhilin"&&g!=="scroll"?go(lr,!0):Qo(l)}});let Hr=qt(".seal-dock"),uc=qt("#seal");function Cp(){let l=Li(".petal"),g=l.length,v=Math.min(138,innerWidth/2-40);l.forEach((S,A)=>{let I=(172-A*164/(g-1))*Math.PI/180;S.style.setProperty("--x",`${(Math.cos(I)*v).toFixed(1)}px`),S.style.setProperty("--y",`${(-Math.sin(I)*150-22).toFixed(1)}px`)})}Cp(),addEventListener("resize",Cp);function sl(l){Hr.classList.toggle("open",l),document.body.classList.toggle("seal-open",l),uc.setAttribute("aria-expanded",String(l)),uc.setAttribute("aria-label",l?"\u6536\u8D77\u5BFC\u89C8\u83DC\u5355":"\u6253\u5F00\u5BFC\u89C8\u83DC\u5355\uFF1A\u627E\u5730\u70B9\u3001\u63A8\u8350\u8DEF\u7EBF\u3001\u5C45\u4E4B\u6797\u3001\u6E38\u89C8\u987B\u77E5"),l&&!Hr.classList.contains("seen")&&(Hr.classList.add("seen"),Wa.set("sealSeen","1")),qt("#petals").inert=!l,l&&requestAnimationFrame(()=>{Hr.classList.contains("open")&&qt(".petal")?.focus({preventScroll:!0})})}Wa.get("sealSeen")&&Hr.classList.add("seen"),qt("#petals").inert=!0,uc.onclick=()=>sl(!Hr.classList.contains("open")),qt(".seal-scrim").onclick=()=>sl(!1),Li(".petal").forEach(l=>l.addEventListener("click",()=>sl(!1))),addEventListener("keydown",l=>{l.key==="Escape"&&Hr.classList.contains("open")&&(l.preventDefault(),l.stopImmediatePropagation(),sl(!1),uc.focus({preventScroll:!0}))},!0),Me.addEventListener("gesturestart",()=>{Hr.classList.contains("open")&&sl(!1)});function ex(l,g,v){let S=v*v*(3-2*v),A=l.target.clone().lerp(g.target,S),I=new zi().setFromVector3(l.pos.clone().sub(l.target)),N=new zi().setFromVector3(g.pos.clone().sub(g.target)),W=N.theta-I.theta;N.theta=I.theta+Math.atan2(Math.sin(W),Math.cos(W));let H=Math.min(.6,l.target.distanceTo(g.target)/(I.radius+N.radius)*.5),U=(q,k)=>q+(k-q)*S,J=new V().setFromSpherical(new zi(U(I.radius,N.radius)*(1+H*Math.sin(S*Math.PI)),U(I.phi,N.phi),U(I.theta,N.theta)));return{target:A,pos:A.clone().add(J)}}ur=a1(qt("#ruler"),{reducedMotion:Br,onScrubStart(l){ii?.stopPreview(),vi.cancel(),Me.dispatchEvent({type:"gesturestart"}),Me.stopMotion?.(),Ms={poses:l.map(g=>Ah(g.view)),goal:null}},onScrub(l){if(!Ms)return;let g=oi(Math.floor(l),0,Ms.poses.length-2);Ms.goal=ex(Ms.poses[g],Ms.poses[g+1],oi(l-g,0,1))},onCommit(l){Ms=null,Qo(l,650)},onCancel(){Ms=null,Me.stopMotion?.()},onSelect(l){l==="juzhilin"?go(lr,!0):Qo(l)}}),yh.push((l,g)=>{let v=Ms?.goal;if(!v)return;let S=Br?1:1-Math.pow(.78,g/16.7);he.position.lerp(v.pos,S),Me.target.lerp(v.target,S)}),addEventListener("blur",()=>ur.cancel()),document.addEventListener("visibilitychange",()=>{document.hidden&&ur.cancel()}),ur.setStops(["town","juzhilin","baisui","tiantai"].map(l=>{let g=Ah(l),v=qt(`.ruler-stop[data-view="${l}"]`);return{view:l,name:v.textContent,alt:p(g.target.y/Tt.scale.y)}}));function nx(){let l=innerWidth,g=innerHeight,v=qt("#panel"),S=qt("#card"),A=!v.classList.contains("closed"),I=qt("#route-hud"),N=qt("#ruler"),W=N,H=document.body.classList.contains("map-chrome-hidden")?0:Bn?qt("#lens-ring").getBoundingClientRect().bottom:0,U=g,J=0,q=l,k=!!W?.offsetWidth&&getComputedStyle(W).visibility!=="hidden";if(Bn)A?v.offsetWidth>l*.6?U=v.offsetTop:q=v.offsetLeft:l>g&&k&&(q=N.offsetLeft-8);else{J=Pp(S.classList.contains("show")?S:A?v:null),k&&(q=N.offsetLeft-12);let K=qt(".map-meta");K.offsetHeight&&(U=Math.min(g,K.offsetTop-8))}return!I.hidden&&I.offsetParent&&(H=Math.max(H,I.getBoundingClientRect().bottom)),{left:J,top:H,right:q,bottom:U,shiftX:Gr.x,shiftY:Gr.y}}let ix="#lens-ring,#ruler,.ruler-alt,.stamp-tools,.tool-layers,.seal-dock,.map-meta>*,#route-hud,#flight-hint,.settings-wrap";function sx(){let l=[];for(let g of Li(ix)){if(!g.offsetWidth||g.closest(".is-hidden")||getComputedStyle(g).visibility==="hidden")continue;let v=g.getBoundingClientRect();l.push([v.left,v.top,v.right,v.bottom])}return l}ii=Yg({routes:e.routes||[],scene:xt,world:Tt,camera:he,controls:Me,hAt:f,realH:p,fly:Xs,pose:cr,openPanel:il,isMobile:()=>Bn,visibleRect:nx,covers:sx,onFrame:l=>yh.push(l),cancelFlight:()=>{vi.destination?.onDone||vi.cancel()},onPlaybackChange:()=>{hr=null,Jo&&Ji(),Z1()},closeSheetsForRoute:()=>{let l=document.activeElement,g=Bn&&!qt("#panel").classList.contains("closed")&&qt("#panel").contains(l)||qt("#card").classList.contains("show")&&qt("#card").contains(l);ea(!1),Bn&&qt("#panel").classList.add("closed"),rl(),g&&Qa(qt("#route-hud .rh-play"))}}),qt("#route-hud .rh-close").onclick=()=>{let l=qt("#route-hud").contains(document.activeElement),g=qt("#card").classList.contains("show"),v=!!vi.destination?.onDone;ii.close(),g||v?Ds={...Th(),view:"town"}:Qo("town"),(l||Ka())&&oc(g?qt("#card .card-head h2"):null,v?tl:null,!Bn&&!qt("#panel").classList.contains("closed")?qt("#route-list .route-card"):null,qt("#seal"))},i1({compact:Vd,closePanel:()=>Ih(Rp())}),addEventListener("sheetchange",()=>Ji()),qt("#layer-buildings").onchange=l=>Jt.visible=l.target.checked,qt("#layer-trees").onchange=l=>{sp=l.target.checked,rp()},qt("#layer-trails").onchange=l=>At.visible=l.target.checked,qt("#height").oninput=l=>{Me.dispatchEvent({type:"gesturestart"});let g=Tt.scale.y;h=+l.target.value;let v=h/u;l.target.style.setProperty("--fill",(h-1)/.8*100+"%"),Tt.scale.y=v,qt("#height-value").textContent=h===1?"\u771F\u5B9E\u6BD4\u4F8B \xD71.0":`\u5730\u5F62\u589E\u5F3A \xD7${h.toFixed(1)}`;let S=f(Me.target.x,Me.target.z)*(v-g);if(Me.target.y+=S,he.position.y+=S,Ds){let A=f(Ds.target.x,Ds.target.z)*(v-g);Ds.target.y+=A,Ds.pos.y+=A}for(let A of ar)A.label&&(A.label.position.y=(A.top+5)*v);for(let A of tc)A.label.position.y=(A.top+4)*v},qt("#data-content").innerHTML=r1({W:n,D:s,stats:e.stats,transit:e.transit,places:ar});let hc=null;qt("#guide-data")?.addEventListener("click",l=>{hc=l.currentTarget,nl("data"),qt("#data-dialog").showModal(),Ji()}),qt("#data-close").onclick=Lh,qt("#data-dialog").onclick=l=>{l.target===qt("#data-dialog")&&Lh()},qt("#data-dialog").addEventListener("close",()=>{Jo&&(hc?(il("guide"),Qa(hc)):Ji(),hc=null)});let rx=43,Vr={x:0,y:0},Gr={x:0,y:0};function Dh(){let l=innerWidth,g=innerHeight,{x:v,y:S}=Vr,A=l+2*Math.abs(v),I=g+2*Math.abs(S);he.aspect=A/I,he.fov=Math.atan(Math.tan(rx*Math.PI/360)*I/g)*360/Math.PI,A>l+1||I>g+1?he.setViewOffset(A,I,v>0?2*v:0,S>0?2*S:0,l,g):he.clearViewOffset(),he.updateProjectionMatrix()}function Pp(l){return l&&l.offsetWidth?l.offsetLeft+l.offsetWidth+12:0}function Ji(){let l=innerWidth,g=innerHeight,v=qt("#card"),S=qt("#panel"),A=document.body,I=!S.classList.contains("closed"),N=v.classList.contains("show"),W=!qt("#settings").classList.contains("collapsed"),H=!!vi.destination?.onDone,U=0,J=0,q=qt("#viewer").classList.contains("show"),k=I||N||H||!!ii?.active||qt("#data-dialog").open||q,K=Bn?k||W:!!ii?.active;A.classList.toggle("panel-open",I),A.classList.toggle("card-open",N),A.classList.toggle("settings-open",W),A.classList.toggle("card-flight",H),A.classList.contains("map-chrome-hidden")!==K&&(A.classList.toggle("map-chrome-hidden",K),K&&u1.stop());for(let gt of Li(".map-chrome")){let Bt=Bn?gt.id==="settings"?k:K:K&&gt.matches("#ruler,#lens-ring");if(gt.inert!==(Bt||q)&&(gt.inert=Bt||q),gt.classList.contains("is-hidden")!==Bt){gt.classList.toggle("is-hidden",Bt),gt.setAttribute("aria-hidden",String(Bt)),gt.matches("button")&&(gt.disabled=Bt);for(let mt of gt.querySelectorAll("button"))mt.disabled=Bt}}for(let gt of qt("#app").children){if(gt.id==="viewer"||gt.matches(".map-chrome,dialog"))continue;let Bt=q||gt.id==="panel"&&!Bn&&N;gt.inert!==Bt&&(gt.inert=Bt)}let tt=qt("#flight-hint"),lt=!Br&&H&&!!tt.querySelector(".fh-name").textContent;if(lt&&!tt.classList.contains("show")?Xa(tt):!lt&&tt.classList.contains("show")&&Wo(tt,240),!Bn)U=-Pp(N?v:I||H?S:null)/2;else{let gt=N?v:I?S:null;if(gt&&gt.offsetWidth>l*.6){let Bt=qt("#lens-ring"),mt=K?gt===v?8:0:Bt.offsetTop+Bt.offsetHeight;J=Math.max(0,g/2-(mt+gt.offsetTop)/2)}else gt&&(U=Math.max(0,(l-gt.offsetLeft)/2))}Gr={x:U,y:J},Jo||(Vr={x:U,y:J},Dh())}function rl(){pt=!0,xo(),M.setCeiling(C()),Y(b);let l=innerWidth,g=innerHeight,v=Vd(),S=v!==Bn;S&&(Bn=v,v&&(qt("#panel").classList.add("closed"),el(!1)),x.shadowMap.enabled=Te.castShadow=L()),x.setSize(l,g),P.setSize(l,g);let A=!Bn&&!qt("#panel").classList.contains("closed");document.body.classList.toggle("with-panel",A),Ji(),Dh(),nc(),S&&Zi&&qt("#card").classList.contains("show")&&!vi.active&&Xs(Zi.featured?Eh():gp(Zi),700)}function na(){let l=window.visualViewport,g=l?l.height:innerHeight,v=document.activeElement===qt("#search"),S=Bn&&v&&l?Math.max(0,innerHeight-l.height-l.offsetTop):0;document.documentElement.style.setProperty("--visible-height",`${Math.round(g)}px`),document.documentElement.style.setProperty("--keyboard-inset",S>120?`${Math.round(S)}px`:"0px"),document.body.classList.toggle("keyboard-open",S>120)}window.visualViewport?.addEventListener("resize",na),window.visualViewport?.addEventListener("scroll",na),addEventListener("focusin",na),addEventListener("focusout",()=>requestAnimationFrame(na)),addEventListener("resize",na),na(),addEventListener("keydown",l=>{let g=qt("#viewer");if(!g.hidden){l.key==="Escape"?G1():(l.key==="ArrowLeft"||l.key==="ArrowRight")&&g._go(l.key==="ArrowLeft"?-1:1);return}if(l.key==="Escape"&&!qt("#data-dialog").open){let v=qt("#panel"),S=Bn&&!v.classList.contains("closed"),A=v.contains(document.activeElement);ea(),nl("detail"),Bn||el(!1),S&&Ih(A)}}),addEventListener("resize",rl),rl();let ol=new V;function Lp(l,g=4,v=0){let S=he.position,A=l.label.position,I=v?1-v/Math.max(v*1.2,S.distanceTo(A)):1;for(let N=2;N<24&&N/24<I;N++){let W=N/24,H=S.x+(A.x-S.x)*W,U=S.z+(A.z-S.z)*W;if(!(Math.abs(H)>n/2||Math.abs(U)>s/2)&&f(H,U)*Tt.scale.y>S.y+(A.y-S.y)*W+g)return!0}return!1}let Ip="#lens-ring,#ruler,.ruler-alt,.stamp-tools,.tool-layers,.seal-dock,.map-meta,#route-hud,#flight-hint,#panel,#card,.settings-wrap";function ox(l){let g=0,v=0;for(let S=l;S;S=S.offsetParent)g+=S.offsetLeft,v+=S.offsetTop;return[g,v,g+l.offsetWidth,v+l.offsetHeight]}function ax(){let l=innerWidth,g=innerHeight,v=!qt("#settings").classList.contains("collapsed");ct=!1,Q=[],ut++;for(let S of Li(Ip)){if(!S.offsetWidth||S.closest(".is-hidden")||S.id==="panel"&&S.classList.contains("closed")||(S.id==="card"||S.id==="flight-hint")&&!S.classList.contains("show")||S.matches(".settings-wrap")&&!v||getComputedStyle(S).visibility==="hidden")continue;let A=ox(S);S.matches(".sheet")?(Bn?S.offsetWidth>l*.6?(A[0]=0,A[2]=l):(A[1]=0,A[2]=l):A[0]=A[1]=0,A[3]=g):(A[0]<16&&(A[0]=0),l-A[2]<16&&(A[2]=l),A[1]<16&&(A[1]=0),g-A[3]<16&&(A[3]=g)),(S.matches(".sheet")||Bn&&S.matches(".settings-wrap"))&&A.push(1),Q.push(A)}}function xo(){ct=!0,xo.t||(pt=!0),clearTimeout(xo.t),xo.t=setTimeout(()=>{xo.t=0,ct=pt=!0},520)}{let l=new MutationObserver(xo),g=window.ResizeObserver&&new ResizeObserver(xo);l.observe(document.body,{attributes:!0,attributeFilter:["class"]});for(let v of Li(Ip))l.observe(v,{attributes:!0,attributeFilter:["class","hidden"]}),g?.observe(v)}function lx(l,g){let v=l.pos;if(v&&v.ox===g.ox&&v.oy===g.oy&&v.len===g.len&&v.ang===g.ang)return;l.pos=g;let S=l.el.style;S.setProperty("--dx",g.ox+"px"),S.setProperty("--dy",g.oy+"px"),S.setProperty("--len",g.len+"px"),S.setProperty("--ang",g.ang+"deg")}let cx=l=>({ox:0,oy:-l.stem,len:l.stem,ang:-90});function ux(l,g=!1){$++;let v=!1;ot.length=0;let S=qt("#layer-labels").checked,A=[],I=innerWidth,N=innerHeight,W=he.position,H=lp??(Bn?28:60);S&&!l&&ct&&ax();let U=l||(S?Q:[]),J=U.filter(F=>F[4]),q=U.filter(F=>!F[4]),k=!qt("#panel").classList.contains("closed")&&!qt("#tab-places").hidden,K=document.body.classList.contains("route-on");for(let F of F1){let at=F.label.position,bt=Math.hypot(at.x-W.x,at.y-W.y,at.z-W.z),st=F===Zi?2:F.tier||0,_t=S&&(!K||F===Zi)&&(bt<F.limit||F===Zi||F.hall&&F.parent===Zi&&bt<900)&&(F.road||F.hall||F.featured||F===Zi||!k||K1(F,Zo)),ft=0,rt=0;if(_t){ol.copy(at).project(he),ft=(ol.x+1)*I/2,rt=(1-ol.y)*N/2;let Lt=F.labelWidth/2,De=rt-F.labelHeight;if(ol.z>1||ol.z<0||(st?ft<4||ft>I-4||rt<4||rt>N-8:ft<Lt+4||ft>I-Lt-4||De<4||rt>N-18))_t=!1;else if(st){for(let Ot of st>1?J:U)if(ft>Ot[0]&&ft<Ot[2]&&rt>Ot[1]&&rt<Ot[3]){_t=!1;break}}else for(let Ot of U)if(ft-Lt<Ot[2]&&ft+Lt>Ot[0]&&De<Ot[3]&&rt+4>Ot[1]){_t=!1;break}}if(_t&&!F.road&&!F.featured){let Lt=st?Lp(F,F.occ?0:10,150):Lp(F);Lt!==F.occ?(F.occN=(F.occN||0)+1,F.occ===void 0||F.occN>=2?(F.occ=Lt,F.occN=0):v=!0):F.occN=0,F.occ&&(_t=!1)}A.push({p:F,dist:bt,x:ft,y:rt,v:_t,tier:st})}A.sort((F,at)=>!!at.p.featured-!!F.p.featured||(at.p===Zi)-(F.p===Zi)||at.tier-F.tier||F.p.p-at.p.p||F.dist-at.dist),Kl=0;let tt=(F,at)=>Math.max(0,Math.min(F[2],at[2])-Math.max(F[0],at[0]))*Math.max(0,Math.min(F[3],at[3])-Math.max(F[1],at[1])),lt=(F,at,bt)=>F>bt[0]&&F<bt[2]&&at>bt[1]&&at<bt[3],gt=(F,at,bt,st,_t)=>{let ft=0,rt=1,Lt=bt-F,De=st-at;for(let[Ot,de]of[[-Lt,F-_t[0]],[Lt,_t[2]-F],[-De,at-_t[1]],[De,_t[3]-at]])if(Ot){let Dt=de/Ot;if(Ot<0){if(Dt>rt)return!1;Dt>ft&&(ft=Dt)}else{if(Dt<ft)return!1;Dt<rt&&(rt=Dt)}}else if(de<0)return!1;return rt-ft>.02},Bt=(F,at)=>{let bt=(st,_t,ft)=>(_t[0]-st[0])*(ft[1]-st[1])-(_t[1]-st[1])*(ft[0]-st[0]);return bt(F[0],F[1],at[0])*bt(F[0],F[1],at[1])<0&&bt(at[0],at[1],F[0])*bt(at[0],at[1],F[1])<0},mt=[],Yt=[],$t=A.filter(F=>F.v&&F.tier).map(F=>[F.x,F.y,F.p]),wt=0;for(let F of A){let at=null;if(F.v){let bt=F.p,st=bt.labelWidth/2,_t=bt.labelHeight-bt.stem,ft=[F.x,F.y],rt=(Lt,De)=>{let Ot=[F.x+Lt-st,F.y+De-_t,F.x+Lt+st,F.y+De],de=oi(F.x,Ot[0],Ot[2]),Dt=oi(F.y,Ot[1],Ot[3]),Xt=Math.hypot(de-F.x,Dt-F.y);return{ox:Math.round(Lt*2)/2,oy:Math.round(De*2)/2,len:Xt<3?0:Math.round(Xt*2)/2,ang:Math.round(Math.atan2(Dt-F.y,de-F.x)*180/Math.PI),r:Ot,t:[de,Dt]}};if(F.tier){let Lt=[rt(0,-bt.stem)],De=bt.pos;De&&Lt.push(rt(De.ox,De.oy));let Ot=Ct=>{let zt=Math.max(0,2-Ct.r[0])+Math.min(0,I-2-Ct.r[2]),nt=Math.max(0,2-Ct.r[1])+Math.min(0,N-2-Ct.r[3]);return zt||nt?rt(Ct.ox+zt,Ct.oy+nt):null},de=q.some(Ct=>lt(F.x,F.y,Ct)),Dt=de?280:190,Xt=bt.featured?7:4;for(let Ct of de?[10,26,48,76,110,150,200,250]:[10,26,48,76,110,150])for(let zt=0;zt<12;zt++){let nt=(zt*30-90)*Math.PI/180,Gt=Math.cos(nt),ve=Math.sin(nt),oe=Math.min(Math.abs(Gt)>.001?st/Math.abs(Gt):1e9,Math.abs(ve)>.001?_t/2/Math.abs(ve):1e9),Fe=rt(Gt*(Ct+oe),ve*(Ct+oe)+_t/2);Lt.push(Fe);let Qe=Ot(Fe);Qe&&Lt.push(Qe)}for(let Ct of q)if(!(Math.max(Ct[0]-F.x,F.x-Ct[2],Ct[1]-F.y,F.y-Ct[3])>40))for(let nt of[rt(0,Ct[3]+4+_t-F.y),rt(0,Ct[1]-4-F.y),rt(Ct[0]-4-st-F.x,_t/2),rt(Ct[2]+4+st-F.x,_t/2)]){Lt.push(nt);let Gt=Ot(nt);Gt&&Lt.push(Gt)}let be=null,Ee=1/0,j=null,Rt=1/0;for(let Ct of Lt){let zt=Ct.r;if(zt[0]<1||zt[2]>I-1||zt[1]<1||zt[3]>N-1||Ct.len>Dt)continue;let nt=.8*Math.max(0,Ct.len-bt.stem);if(De){let Fe=Math.hypot(Ct.ox-De.ox,Ct.oy-De.oy);nt+=g?1.2*Fe+4*Math.max(0,Fe-70):Fe<2?-2:0}if(nt>=Ee)continue;let Gt=[zt[0]-2,zt[1]-2,zt[2]+2,zt[3]+2],ve=0;for(let Fe of U)ve+=4*tt(zt,Fe);for(let Fe of mt)ve+=4*tt(Gt,Fe);for(let[Fe,Qe,en]of $t)(en!==bt?lt(Fe,Qe,[Gt[0]-3,Gt[1]-3,Gt[2]+3,Gt[3]+3]):Ct!==Lt[0]&&lt(Fe,Qe,[Gt[0]-Xt,Gt[1]-Xt,Gt[2]+Xt,Gt[3]+Xt]))&&(ve+=en===bt?3e3:1500);for(let[Fe,Qe]of Yt)gt(Fe[0],Fe[1],Qe[0],Qe[1],[zt[0]+3,zt[1]+3,zt[2]-3,zt[3]-3])&&(ve+=1200);if(F.tier<2&&ve||ve+nt>=Ee)continue;if(Ct.len){let[Fe,Qe]=Ct.t;for(let en of mt)gt(F.x,F.y,Fe,Qe,[en[0]+3,en[1]+3,en[2]-3,en[3]-3])&&(nt+=1200);for(let en of Yt)Bt([ft,Ct.t],en)&&(nt+=600);for(let en of q)!lt(F.x,F.y,en)&&gt(F.x,F.y,Fe,Qe,[en[0]-4,en[1]-4,en[2]+4,en[3]+4])&&(nt+=900)}let oe=ve+nt;if(oe<Ee&&(Ee=oe,be=Ct),!ve&&oe<Rt&&(Rt=oe,j=Ct),oe<=0)break}at=F.tier>1?be||Lt[0]:j,at?(mt.push([at.r[0]-2,at.r[1]-2,at.r[2]+2,at.r[3]+2]),at.len&&Yt.push([ft,at.t]),Kl++):F.v=!1}else{let Lt=[F.x-st-2,F.y-bt.labelHeight-2,F.x+st+2,F.y+4];wt>=H||mt.some(De=>tt(Lt,De))||$t.some(([De,Ot])=>lt(De,Ot,Lt))||Yt.some(([De,Ot])=>gt(De[0],De[1],Ot[0],Ot[1],Lt))?F.v=!1:(mt.push(Lt),wt++,Kl++)}}lx(F.p,at||cx(F.p)),F.v?(F.p.label.parent||xt.add(F.p.label),F.p.label.visible=!0,ot.push(F.p.label)):F.p.label.parent&&xt.remove(F.p.label)}return v}function hx(){z1(),w.children=ot.filter(g=>g.parent).concat(ii?.labelObjects||[],kr),P.render(w,he);let l=+jo.style.zIndex||0;for(let g of ii?.labelObjects||[])if(g.element.classList.contains("named")){let v=1e3+(+g.element.style.zIndex||0);g.element.style.zIndex=v,l=Math.max(l,v+1)}jo.style.zIndex=l,Ut++}let al=0,Dp=0,Uh=0,fc=!1,Wr=0,yo=0,ll=0,Us=[],cl=16.7,vo=0,Nh=0,Oh=!0,Fh=!0,Up=0,Np=0,Op=0,Fp=new Dn,Bp=new Dn,zp=new V,kp=new vs;for(let l of["pointerdown","pointermove","wheel","keydown","input","change","click"])addEventListener(l,g=>{Uh=performance.now(),l!=="pointermove"&&!Ko.contains(g.target)&&(hr=null),["keydown","input","change","click"].includes(l)&&(pt=!0)},{capture:!0,passive:!0});function dc(l){yo=l,Wr=performance.now()+3e3,Us=[]}function pc(l,g){l=Math.max(0,Math.min(Gd,l));let v=ai,S=br;ai=l,br=g==="emergency",(l!==v||br!==S)&&op()}function Hp(l,g){if(l.action==="resolution-down"||l.action==="resolution-up")return Y(!1,g),!0;if(l.action==="tier-down"){if(Oh=!1,ai>0)pc(yo===2&&ai>ll?ll:ai-1,"slow");else if(!br)pc(0,"emergency");else return!1;return Wa.set("autoTier",ai),!0}return!1}function fx(l,g){if(!(g-R<500)){if(Wr){if(g<Wr-2200||(Us.push(Math.min(l,250)),g<Wr||Us.length<12))return;let v=M.observe(Us,g);if(cl=v.mean,vo=0,Hp(v,g)){dc(yo===2&&ai>ll?2:1);return}if(Wr=0,Us=[],Nh=g+3e3,yo===1&&Oh&&v.fast&&M.limit===M.ceiling&&ai<Gd&&!br){Oh=!1,ll=ai,pc(ai+1,"probe"),dc(2);return}yo===2&&v.mean>22&&pc(ll,"probe-revert"),yo=0,Wa.set("autoTier",ai);return}if(cl=vo?cl+(Math.min(l,250)-cl)*.05:Math.min(l,250),vo++,Us.push(Math.min(l,250)),Us.length>240&&Us.shift(),g>Nh&&vo>45){let v=M.observe(Us,g);Hp(v,g),vo=0,Us=[],Nh=g+3e3}}}document.addEventListener("visibilitychange",()=>{document.hidden&&(hr=null),al=0,fc=!1,Us=[],vo=0,pt=!0,!document.hidden&&Wr&&dc(yo)});function Vp(l){if(requestAnimationFrame(Vp),document.hidden){al=0;return}let g=al?l-al:16.7;al=l;for(let J of yh)J(l,g);vi.update(l);let v=Me.update(),S=Vr.x!==Gr.x||Vr.y!==Gr.y;if(S){let J=Br?1:1-Math.pow(.86,g/16.7);for(let q of["x","y"])Vr[q]+=(Gr[q]-Vr[q])*J,Math.abs(Vr[q]-Gr[q])<.4&&(Vr[q]=Gr[q]);Dh()}let A=ir&&!Wr&&!vi.active&&!v&&!S&&!ii?.previewing&&l-Uh>1500;if(A&&!pt&&!ec&&l-Dp<(l-Uh>8e3?98:48)){fc=!1;return}fc&&!A?fx(g,l):Wr||(Us=[],vo=0),fc=!0,Dp=l,Y(A,l),Op++;for(let J of mh){let q=Br?J.phase:J.kind==="funicular"?(Math.sin(l/16e3)*.5+.5)*.96+.02:(l/14e4+J.phase)%1,k=J.curve.getPoint(q);J.g.position.copy(k),J.kind==="cable"&&(J.g.position.y-=5.5);let K=J.curve.getTangent(q);J.g.rotation.y=Math.atan2(-K.z,K.x)}let I=he.position.distanceTo(Me.target),N=Fr[ai];for(let J of ln)J.visible=I<N.landmarkDist;for(let J of Jl)J.update(I);for(let J of Za)J.trunk&&(J.trunk.visible=I<N.trunkDist);for(let J of Si)J.visible=I<N.detailDist;if(zr){let J=he.position.distanceTo(zr.position),q=oi(J/160,1,26);zr.scale.setScalar(q),zr.rotation.y=qa&&Br?0:l/1400;let k=lr;k?.label&&(k.label.position.y=(zr.userData.base+zr.userData.head*q)*Tt.scale.y+2*q)}A1?.update(I,Me.target,ai,l),he.updateMatrixWorld();let W=!Fp.equals(he.matrixWorld)||!Bp.equals(he.projectionMatrix);W&&(Fh=!0);let H=pt||Fh&&l-Up>=110;if(H){let J=he.position.distanceTo(zp)>Math.max(.02,he.position.distanceTo(Me.target)*4e-4)||kp.angleTo(he.quaternion)>4e-4;zp.copy(he.position),kp.copy(he.quaternion),Fh=ux(null,J)||J,Up=l}if(H||W&&l-Np>=110){Np=l;let J=Me.target;Te.target.position.copy(J),Te.position.set(J.x-1200,J.y+2100,J.z-1300),qt("#north-arrow").style.transform=`rotate(${-Sh()}deg)`,ur&&!ur.dragging&&ur.setFromMap(p(f(J.x,J.z))),qt("#scene-status").textContent=I<350?"\u5EFA\u7B51\u8FD1\u666F \xB7 \u7EC6\u90E8\u590D\u539F":I<2100?"\u4E5D\u534E\u5C71\u8857\u533A \xB7 \u62D6\u52A8\u73AF\u770B":GS.matches?"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u53CC\u6307\u7F29\u653E";let q=I*2*Math.tan(43*Math.PI/360)/innerHeight*80;qt("#scale-line").textContent=q>1e3?`${(q/1e3).toFixed(1)} km`:`${Math.round(q/10)*10||5} m`}It(),x.render(xt,he);let U=ii?.updateLabels(l);(W||H||U||ec)&&hx(),pt=ec=!1,Fp.copy(he.matrixWorld),Bp.copy(he.projectionMatrix),++C1===30&&console.info("Map verification",JSON.stringify(window.mapDiagnostics))}Jo=!0,op(),dc(1),qt("#loading").classList.add("done"),setTimeout(()=>{qt("#loading").hidden=!0,!qa&&!document.body.classList.contains("map-chrome-hidden")&&u1.start()},700),requestAnimationFrame(Vp),qa?.ready(),window.mapDiagnostics={version:e.version,buildings:e.stats.buildings,places:ar.length,businesses:e.stats.businesses,trees:Yl.length,bamboo:fh.length,roads:e.roads.length,coordinateSystem:e.geo.crs,randomHouses:0,detailModel:"mapped footprints + area-rule facades; only \u5C45\u4E4B\u6797 named among businesses",signs:0,lanterns:ps.length,get drawCalls(){return x.info.render.calls},get frames(){return x.info.render.frame},get pixelRatio(){return x.getPixelRatio()},get quality(){return Fr[ai].name+(br?"-":"")},get tier(){return ai},get frameMs(){return Math.round(cl*10)/10},get triangles(){return x.info.render.triangles},get visibleLabels(){return Kl},get resolutionLimit(){return M.limit},get idleResolution(){return b},get spatialMode(){return Jl.some(l=>l.near)?"near":"far"},get labelPasses(){return Ut},get labelSelections(){return $},get labelCovers(){return Q.map(l=>l.map(Math.round))},get coverMeasures(){return ut},get animationUpdates(){return Op}}}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
