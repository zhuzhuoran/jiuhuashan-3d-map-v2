var Yr=i=>String(i??"").normalize("NFKC").toLowerCase().replace(/[\s()（）·.,，。\-_/]+/g,""),sm=[["toilet",["\u516C\u5171\u5395\u6240","\u516C\u5395","\u5395\u6240","\u536B\u751F\u95F4","\u6D17\u624B\u95F4","wc"],i=>i.k==="\u516C\u5171\u5395\u6240"],["cable",["\u7D22\u9053","\u7F06\u8F66"],i=>i.category==="transport"&&/索道|缆车/.test(i.n)||i.k==="cable-car"],["bus",["\u666F\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u7AD9","\u5BA2\u8FD0\u7AD9","\u5DF4\u58EB\u7AD9","\u4E58\u8F66\u5904","\u8F66\u7AD9"],i=>i.category==="transport"&&/bus/.test(i.k)],["visitor",["\u6E38\u5BA2\u670D\u52A1\u5206\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3","\u6E38\u5BA2\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u7AD9"],i=>i.k==="\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3"],["ticket",["\u552E\u7968\u5904","\u552E\u7968\u70B9","\u552E\u7968\u4EAD","\u7968\u52A1"],i=>/售票/.test([i.n,...i.aliases||[]].join(" "))],["parking",["\u505C\u8F66\u573A","\u505C\u8F66\u5904","\u505C\u8F66\u4F4D","\u505C\u8F66"],i=>i.category==="service"&&/停车场|car park/.test(i.k)],["temple",["\u5BFA\u5E99","\u5BFA\u9662"],i=>i.category==="temple"],["hotel",["\u4F4F\u5BBF","\u9152\u5E97","\u65C5\u9986","\u65C5\u5E97"],i=>i.category==="hotel"],["guesthouse",["\u6C11\u5BBF","\u5BA2\u6808"],i=>i.category==="hotel"&&/民宿|客栈/.test(i.n+(i.k||""))],["sight",["\u666F\u70B9","\u666F\u89C2"],i=>["sight","nature"].includes(i.category)],["nature",["\u81EA\u7136\u666F\u89C2","\u5C71\u6C34\u666F\u89C2","\u5C71\u6C34"],i=>i.category==="nature"],["village",["\u6751\u843D","\u6751\u5E84","\u5730\u540D","\u793E\u533A"],i=>i.category==="village"],["service",["\u516C\u5171\u8BBE\u65BD","\u516C\u5171\u670D\u52A1"],i=>["service","transport"].includes(i.category)],["transport",["\u4EA4\u901A","\u4EA4\u901A\u8BBE\u65BD"],i=>i.category==="transport"]],Cx=sm.flatMap(([i,t])=>t.map(e=>({term:Yr(e),id:i}))).sort((i,t)=>t.term.length-i.term.length);function Px(i){let t=[];for(let e of String(i??"").normalize("NFKC").toLowerCase().trim().split(/\s+/)){let n=Yr(e),s="";for(;n;){let r=Cx.find(a=>n.startsWith(a.term));r?(s&&t.push({text:s}),s="",t.push({group:r.id}),n=n.slice(r.term.length)):(s+=n[0],n=n.slice(1))}s&&t.push({text:s})}return t}function rm(i){let t=new Set,e=[];for(let a of i){if(!a.n||!Number.isFinite(a.x)||!Number.isFinite(a.z))continue;let o=a.placeId||a.n;if(t.has(o))continue;t.add(o);let c=[a.n,a.displayName].filter(Boolean).map(Yr),h=[a.shortName,...a.aliases||[],a.viewing?.name].filter(Boolean).map(Yr),u=[...c,...h,a.address,a.zone,a.k].filter(Boolean).map(Yr),d=new Set(sm.filter(([,,p])=>p(a)).map(([p])=>p));e.push({place:a,names:c,aliases:h,texts:u,groups:d})}let n=null,s=new Map;function r(a){let o=String(a??"");if(o===n||(n=o,s=new Map,o.length>200))return s;let c=Yr(a),h=Px(a);for(let u of e){let d=-1;if(!String(a??"").trim())d=0;else if(!c)d=-1;else if(u.names.includes(c))d=1e3;else if(u.aliases.includes(c))d=900;else if(h.length&&h.every(p=>p.group?u.groups.has(p.group):u.texts.some(m=>m.includes(p.text)))){let p=h.filter(m=>m.text);d=u.names.some(m=>m.startsWith(c))?800:u.names.some(m=>m.includes(c))?700:u.aliases.some(m=>m.includes(c))?600:p.some(m=>u.names.some(y=>y.includes(m.text)))?500:p.some(m=>u.aliases.some(y=>y.includes(m.text)))?400:200}s.set(u.place,d)}return s}return{score(a,o){return r(o).get(a)??-1},search(a,{accept:o=()=>!0}={}){let c=r(a);return e.filter(h=>c.get(h.place)>=0&&o(h.place)).sort((h,u)=>c.get(u.place)-c.get(h.place)||(u.place.featured?1:0)-(h.place.featured?1:0)||(h.place.p??99)-(u.place.p??99)||h.place.n.localeCompare(u.place.n,"zh-CN")).map(h=>h.place)}}}function om(i,t,{delay:e=90}={}){let n=!1,s,r=()=>{clearTimeout(s),s=void 0},a=()=>{r(),n||t(i.value.trim())},o=u=>{r(),!(n||u?.isComposing)&&(s=setTimeout(a,e))},c=()=>{n=!0,r()},h=()=>{n=!1,o()};return i.addEventListener("input",o),i.addEventListener("compositionstart",c),i.addEventListener("compositionend",h),{flush:a,destroy(){r(),i.removeEventListener("input",o),i.removeEventListener("compositionstart",c),i.removeEventListener("compositionend",h)}}}function am(i){let t=1/0,e=-1/0;for(let n=0;n<i.length;n++)i[n]<t&&(t=i[n]),i[n]>e&&(e=i[n]);return{min:t,max:e}}var lm={"\u516C\u5395\uFF08\u4E09\u89D2\u6D32\u8F66\u7AD9\u505C\u8F66\u573A\u65C1\uFF09":609946470,"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":609892484,"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":609980796,"\u516C\u5171\u5395\u6240(AH-CIZ-0666)":609909660},Lx={"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":"facility:toilet-dongya","\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":"facility:toilet-huxingshan",\u864E\u5F62\u5C71\u8F66\u7AD9:"transport:huxingshan-station"},ml=i=>Lx[i]||`place:${i}`,cm="\u4E1A\u4E3B\u6307\u8BA4 \xB7 \u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E";function hm(i){i.places.some(e=>e.n==="\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09")||i.places.push({n:"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09",shortName:"\u516C\u5395",category:"service",k:"\u516C\u5171\u5395\u6240",p:3,zone:"\u4E5D\u534E\u8857\uFF08\u9547\u533A\uFF09",x:-1424,z:-17,lon:117.8115+-1424/95950,lat:30.482- -17/110900,address:"\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1",quality:"owner_reported",src:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09",sources:[{name:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09\uFF0C\u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E",url:""}],sourceFamilies:["owner"],coordinateMethod:"\u6A21\u578B\u5E73\u9762\u5750\u6807\u6309\u9879\u76EE\u6295\u5F71\u6362\u7B97\u4E3A\u8FD1\u4F3C WGS84",modelQuality:"schematic",note:"\u8BBE\u65BD\u7531\u4E1A\u4E3B\u6307\u8BA4\uFF1B\u4F4D\u7F6E\u53CA\u5F53\u524D\u5F00\u653E\u72B6\u6001\u672A\u72EC\u7ACB\u6838\u5B9E\u3002",searchable:!0});let t=i.places.find(e=>e.n==="\u864E\u5F62\u5C71\u8F66\u7AD9");t&&(t.aliases=[...new Set([...t.aliases||[],"\u864E\u5F62\u5C71\u8F66\u7AD9\u552E\u7968\u5904","\u864E\u5F62\u5C71\u552E\u7968\u5904"])]);for(let e of i.places)e.placeId=ml(e.n);return i.places}function um(i,t,e){for(let n=i;n;n=n.parent){if(n.userData?.placeId)return t.get(n.userData.placeId);if(n.userData?.landmark&&e.has(n.userData.landmark))return e.get(n.userData.landmark)}}function fm(i,t){if(i?.style==="temple")for(let e of[i.name,i.precinct,i.templeGuess]){let n=t.get(e);if(n?.category==="temple")return n}}function dm(i,t,e,n){for(let s=i;s;s=s.parent){if(s.userData?.buildingId)return n.get(s.userData.buildingId);let r=s.userData?.triangleIds?.[t];if(r!==void 0)return e[r]}}var zo={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ko={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ix=0,pm=1,Dx=2;var j0=1,Md=2,Lr=3,so=0,ys=1,pn=2;var eo=0,Ca=1,mm=2,gm=3,xm=4,Ux=5,Ao=100,Nx=101,Ox=102,ym=103,_m=104,Fx=200,Bx=201,zx=202,kx=203,Lf=204,If=205,Hx=206,Vx=207,Gx=208,Wx=209,Xx=210,qx=211,Yx=212,$x=213,Zx=214,Jx=0,jx=1,Kx=2,jc=3,Qx=4,ty=5,ey=6,ny=7,bd=0,iy=1,sy=2,no=0,ry=1,oy=2,ay=3,Sd=4,ly=5,cy=6;var K0=300,Ia=301,Da=302,Df=303,Uf=304,Vh=306,ro=1e3,js=1001,Nf=1002,Ai=1003,vm=1004;var Ju=1005;var xs=1006,hy=1007;var Rl=1008;var io=1009,uy=1010,fy=1011,Ed=1012,Q0=1013,Qr=1014,to=1015,Cl=1016,tg=1017,eg=1018,Co=1020,dy=1021,Ks=1023,py=1024,my=1025,Po=1026,Ua=1027,gy=1028,ng=1029,xy=1030,ig=1031,sg=1033,ju=33776,Ku=33777,Qu=33778,tf=33779,Mm=35840,bm=35841,Sm=35842,Em=35843,rg=36196,wm=37492,Tm=37496,Am=37808,Rm=37809,Cm=37810,Pm=37811,Lm=37812,Im=37813,Dm=37814,Um=37815,Nm=37816,Om=37817,Fm=37818,Bm=37819,zm=37820,km=37821,ef=36492,Hm=36494,Vm=36495,yy=36283,Gm=36284,Wm=36285,Xm=36286;var Kc=2300,Qc=2301,nf=2302,qm=2400,Ym=2401,$m=2402;var og=3e3,Lo=3001,_y=3200,vy=3201,Gh=0,My=1,Hs="",On="srgb",Dr="srgb-linear",wd="display-p3",Wh="display-p3-linear",th="linear",ri="srgb",eh="rec709",nh="p3";var la=7680;var Zm=519,by=512,Sy=513,Ey=514,ag=515,wy=516,Ty=517,Ay=518,Ry=519,Of=35044;var Jm="300 es",Ff=1035,Ir=2e3,ih=2001,xr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jm=1234567,bl=Math.PI/180,Pl=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ki[i&255]+Ki[i>>8&255]+Ki[i>>16&255]+Ki[i>>24&255]+"-"+Ki[t&255]+Ki[t>>8&255]+"-"+Ki[t>>16&15|64]+Ki[t>>24&255]+"-"+Ki[e&63|128]+Ki[e>>8&255]+"-"+Ki[e>>16&255]+Ki[e>>24&255]+Ki[n&255]+Ki[n>>8&255]+Ki[n>>16&255]+Ki[n>>24&255]).toLowerCase()}function Ri(i,t,e){return Math.max(t,Math.min(e,i))}function Td(i,t){return(i%t+t)%t}function Cy(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Py(i,t,e){return i!==t?(e-i)/(t-i):0}function Sl(i,t,e){return(1-e)*i+e*t}function Ly(i,t,e,n){return Sl(i,t,1-Math.exp(-e*n))}function Iy(i,t=1){return t-Math.abs(Td(i,t*2)-t)}function Dy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Uy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ny(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Oy(i,t){return i+Math.random()*(t-i)}function Fy(i){return i*(.5-Math.random())}function By(i){i!==void 0&&(jm=i);let t=jm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zy(i){return i*bl}function ky(i){return i*Pl}function Bf(i){return(i&i-1)===0&&i!==0}function Hy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vy(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),h=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*d,c*p,o*h);break;case"YZY":i.set(c*p,o*u,c*d,o*h);break;case"ZXZ":i.set(c*d,c*p,o*u,o*h);break;case"XZX":i.set(o*u,c*y,c*m,o*h);break;case"YXY":i.set(c*m,o*u,c*y,o*h);break;case"ZYZ":i.set(c*y,c*m,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xh={DEG2RAD:bl,RAD2DEG:Pl,generateUUID:gr,clamp:Ri,euclideanModulo:Td,mapLinear:Cy,inverseLerp:Py,lerp:Sl,damp:Ly,pingpong:Iy,smoothstep:Dy,smootherstep:Uy,randInt:Ny,randFloat:Oy,randFloatSpread:Fy,seededRandom:By,degToRad:zy,radToDeg:ky,isPowerOfTwo:Bf,ceilPowerOfTwo:Hy,floorPowerOfTwo:sh,setQuaternionFromProperEuler:Vy,normalize:Hn,denormalize:mr},xe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class i{constructor(t,e,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],u=n[4],d=n[7],p=n[2],m=n[5],y=n[8],v=s[0],f=s[3],x=s[6],C=s[1],M=s[4],T=s[7],R=s[2],A=s[5],I=s[8];return r[0]=a*v+o*C+c*R,r[3]=a*f+o*M+c*A,r[6]=a*x+o*T+c*I,r[1]=h*v+u*C+d*R,r[4]=h*f+u*M+d*A,r[7]=h*x+u*T+d*I,r[2]=p*v+m*C+y*R,r[5]=p*f+m*M+y*A,r[8]=p*x+m*T+y*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=u*a-o*h,p=o*c-u*r,m=h*r-a*c,y=e*d+n*p+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return t[0]=d*v,t[1]=(s*h-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=p*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sf.makeScale(t,e)),this}rotate(t){return this.premultiply(sf.makeRotation(-t)),this}translate(t,e){return this.premultiply(sf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sf=new Sn;function lg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function rh(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gy(){let i=rh("canvas");return i.style.display="block",i}var Km={};function El(i){i in Km||(Km[i]=!0,console.warn(i))}var Qm=new Sn().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),t0=new Sn().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),bc={[Dr]:{transfer:th,primaries:eh,toReference:i=>i,fromReference:i=>i},[On]:{transfer:ri,primaries:eh,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Wh]:{transfer:th,primaries:nh,toReference:i=>i.applyMatrix3(t0),fromReference:i=>i.applyMatrix3(Qm)},[wd]:{transfer:ri,primaries:nh,toReference:i=>i.convertSRGBToLinear().applyMatrix3(t0),fromReference:i=>i.applyMatrix3(Qm).convertLinearToSRGB()}},Wy=new Set([Dr,Wh]),Vn={enabled:!0,_workingColorSpace:Dr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Wy.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=bc[t].toReference,s=bc[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return bc[i].primaries},getTransfer:function(i){return i===Hs?th:bc[i].transfer}};function Pa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rf(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ca,oh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ca===void 0&&(ca=rh("canvas")),ca.width=t.width,ca.height=t.height;let n=ca.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ca}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=rh("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pa(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pa(e[n]/255)*255):e[n]=Pa(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xy=0,ah=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=gr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(of(s[a].image)):r.push(of(s[a]))}else r=of(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function of(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qy=0,Cs=class i extends xr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=js,s=js,r=xs,a=Rl,o=Ks,c=io,h=i.DEFAULT_ANISOTROPY,u=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=gr(),this.name="",this.source=new ah(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(El("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Lo?On:Hs),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==K0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ro:t.x=t.x-Math.floor(t.x);break;case js:t.x=t.x<0?0:1;break;case Nf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ro:t.y=t.y-Math.floor(t.y);break;case js:t.y=t.y<0?0:1;break;case Nf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return El("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===On?Lo:og}set encoding(t){El("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Lo?On:Hs}};Cs.DEFAULT_IMAGE=null;Cs.DEFAULT_MAPPING=K0;Cs.DEFAULT_ANISOTROPY=1;var Fn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],d=c[8],p=c[1],m=c[5],y=c[9],v=c[2],f=c[6],x=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-v)<.01&&Math.abs(y-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+v)<.1&&Math.abs(y+f)<.1&&Math.abs(h+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,T=(m+1)/2,R=(x+1)/2,A=(u+p)/4,I=(d+v)/4,q=(y+f)/4;return M>T&&M>R?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=I/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=A/s,r=q/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=q/r),this.set(n,s,r,e),this}let C=Math.sqrt((f-y)*(f-y)+(d-v)*(d-v)+(p-u)*(p-u));return Math.abs(C)<.001&&(C=1),this.x=(f-y)/C,this.y=(d-v)/C,this.z=(p-u)/C,this.w=Math.acos((h+m+x-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zf=class extends xr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fn(0,0,t,e),this.scissorTest=!1,this.viewport=new Fn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(El("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Lo?On:Hs),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xs,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Cs(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ah(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ur=class extends zf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},lh=class extends Cs{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kf=class extends Cs{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],p=r[a+0],m=r[a+1],y=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=y,t[e+3]=v;return}if(d!==v||c!==p||h!==m||u!==y){let f=1-o,x=c*p+h*m+u*y+d*v,C=x>=0?1:-1,M=1-x*x;if(M>Number.EPSILON){let R=Math.sqrt(M),A=Math.atan2(R,x*C);f=Math.sin(f*A)/R,o=Math.sin(o*A)/R}let T=o*C;if(c=c*f+p*T,h=h*f+m*T,u=u*f+y*T,d=d*f+v*T,f===1-o){let R=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=R,h*=R,u*=R,d*=R}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a],p=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+u*d+c*m-h*p,t[e+1]=c*y+u*p+h*d-o*m,t[e+2]=h*y+u*m+o*p-c*d,t[e+3]=u*y-o*d-c*p-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(s/2),d=o(r/2),p=c(n/2),m=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=p*u*d+h*m*y,this._y=h*m*d-p*u*y,this._z=h*u*y+p*m*d,this._w=h*u*d-p*m*y;break;case"YXZ":this._x=p*u*d+h*m*y,this._y=h*m*d-p*u*y,this._z=h*u*y-p*m*d,this._w=h*u*d+p*m*y;break;case"ZXY":this._x=p*u*d-h*m*y,this._y=h*m*d+p*u*y,this._z=h*u*y+p*m*d,this._w=h*u*d-p*m*y;break;case"ZYX":this._x=p*u*d-h*m*y,this._y=h*m*d+p*u*y,this._z=h*u*y-p*m*d,this._w=h*u*d+p*m*y;break;case"YZX":this._x=p*u*d+h*m*y,this._y=h*m*d+p*u*y,this._z=h*u*y-p*m*d,this._w=h*u*d-p*m*y;break;case"XZY":this._x=p*u*d-h*m*y,this._y=h*m*d-p*u*y,this._z=h*u*y+p*m*d,this._w=h*u*d+p*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],u=e[6],d=e[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ri(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-n*h,this._z=r*u+a*h+n*c-s*o,this._w=a*u-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),d=Math.sin((1-e)*u)/h,p=Math.sin(e*u)/h;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(e0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(e0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*h+a*d-o*u,this.y=n+c*u+o*h-r*d,this.z=s+c*d+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return af.copy(this).projectOnVector(t),this.sub(af)}reflect(t){return this.sub(af.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},af=new V,e0=new _s,ts=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ys.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ys.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ys.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ys):Ys.fromBufferAttribute(r,a),Ys.applyMatrix4(t.matrixWorld),this.expandByPoint(Ys);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sc.copy(n.boundingBox)),Sc.applyMatrix4(t.matrixWorld),this.union(Sc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ys),Ys.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gl),Ec.subVectors(this.max,gl),ha.subVectors(t.a,gl),ua.subVectors(t.b,gl),fa.subVectors(t.c,gl),$r.subVectors(ua,ha),Zr.subVectors(fa,ua),bo.subVectors(ha,fa);let e=[0,-$r.z,$r.y,0,-Zr.z,Zr.y,0,-bo.z,bo.y,$r.z,0,-$r.x,Zr.z,0,-Zr.x,bo.z,0,-bo.x,-$r.y,$r.x,0,-Zr.y,Zr.x,0,-bo.y,bo.x,0];return!lf(e,ha,ua,fa,Ec)||(e=[1,0,0,0,1,0,0,0,1],!lf(e,ha,ua,fa,Ec))?!1:(wc.crossVectors($r,Zr),e=[wc.x,wc.y,wc.z],lf(e,ha,ua,fa,Ec))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ys).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ys).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Tr=[new V,new V,new V,new V,new V,new V,new V,new V],Ys=new V,Sc=new ts,ha=new V,ua=new V,fa=new V,$r=new V,Zr=new V,bo=new V,gl=new V,Ec=new V,wc=new V,So=new V;function lf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){So.fromArray(i,r);let o=s.x*Math.abs(So.x)+s.y*Math.abs(So.y)+s.z*Math.abs(So.z),c=t.dot(So),h=e.dot(So),u=n.dot(So);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Yy=new ts,xl=new V,cf=new V,vs=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yy.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xl.subVectors(t,this.center);let e=xl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xl.copy(t.center).add(cf)),this.expandByPoint(xl.copy(t.center).sub(cf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ar=new V,hf=new V,Tc=new V,Jr=new V,uf=new V,Ac=new V,ff=new V,Io=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ar.copy(this.origin).addScaledVector(this.direction,e),Ar.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hf.copy(t).add(e).multiplyScalar(.5),Tc.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(hf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Tc),o=Jr.dot(this.direction),c=-Jr.dot(Tc),h=Jr.lengthSq(),u=Math.abs(1-a*a),d,p,m,y;if(u>0)if(d=a*c-o,p=a*o-c,y=r*u,d>=0)if(p>=-y)if(p<=y){let v=1/u;d*=v,p*=v,m=d*(d+a*p+2*o)+p*(a*d+p+2*c)+h}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+h;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+h;else p<=-y?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+h):p<=y?(d=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+h):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+h);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hf).addScaledVector(Tc,p),m}intersectSphere(t,e){Ar.subVectors(t.center,this.origin);let n=Ar.dot(this.direction),s=Ar.dot(Ar)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ar)!==null}intersectTriangle(t,e,n,s,r){uf.subVectors(e,t),Ac.subVectors(n,t),ff.crossVectors(uf,Ac);let a=this.direction.dot(ff),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jr.subVectors(this.origin,t);let c=o*this.direction.dot(Ac.crossVectors(Jr,Ac));if(c<0)return null;let h=o*this.direction.dot(uf.cross(Jr));if(h<0||c+h>a)return null;let u=-o*Jr.dot(ff);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class i{constructor(t,e,n,s,r,a,o,c,h,u,d,p,m,y,v,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,u,d,p,m,y,v,f)}set(t,e,n,s,r,a,o,c,h,u,d,p,m,y,v,f){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=h,x[6]=u,x[10]=d,x[14]=p,x[3]=m,x[7]=y,x[11]=v,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/da.setFromMatrixColumn(t,0).length(),r=1/da.setFromMatrixColumn(t,1).length(),a=1/da.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*u,m=a*d,y=o*u,v=o*d;e[0]=c*u,e[4]=-c*d,e[8]=h,e[1]=m+y*h,e[5]=p-v*h,e[9]=-o*c,e[2]=v-p*h,e[6]=y+m*h,e[10]=a*c}else if(t.order==="YXZ"){let p=c*u,m=c*d,y=h*u,v=h*d;e[0]=p+v*o,e[4]=y*o-m,e[8]=a*h,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-y,e[6]=v+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*u,m=c*d,y=h*u,v=h*d;e[0]=p-v*o,e[4]=-a*d,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*u,e[9]=v-p*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*u,m=a*d,y=o*u,v=o*d;e[0]=c*u,e[4]=y*h-m,e[8]=p*h+v,e[1]=c*d,e[5]=v*h+p,e[9]=m*h-y,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,m=a*h,y=o*c,v=o*h;e[0]=c*u,e[4]=v-p*d,e[8]=y*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=m*d+y,e[10]=p-v*d}else if(t.order==="XZY"){let p=a*c,m=a*h,y=o*c,v=o*h;e[0]=c*u,e[4]=-d,e[8]=h*u,e[1]=p*d+v,e[5]=a*u,e[9]=m*d-y,e[2]=y*d-m,e[6]=o*u,e[10]=v*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($y,t,Zy)}lookAt(t,e,n){let s=this.elements;return As.subVectors(t,e),As.lengthSq()===0&&(As.z=1),As.normalize(),jr.crossVectors(n,As),jr.lengthSq()===0&&(Math.abs(n.z)===1?As.x+=1e-4:As.z+=1e-4,As.normalize(),jr.crossVectors(n,As)),jr.normalize(),Rc.crossVectors(As,jr),s[0]=jr.x,s[4]=Rc.x,s[8]=As.x,s[1]=jr.y,s[5]=Rc.y,s[9]=As.y,s[2]=jr.z,s[6]=Rc.z,s[10]=As.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],u=n[1],d=n[5],p=n[9],m=n[13],y=n[2],v=n[6],f=n[10],x=n[14],C=n[3],M=n[7],T=n[11],R=n[15],A=s[0],I=s[4],q=s[8],P=s[12],E=s[1],at=s[5],pt=s[9],Ft=s[13],$=s[2],ct=s[6],et=s[10],ht=s[14],vt=s[3],Dt=s[7],Ct=s[11],Kt=s[15];return r[0]=a*A+o*E+c*$+h*vt,r[4]=a*I+o*at+c*ct+h*Dt,r[8]=a*q+o*pt+c*et+h*Ct,r[12]=a*P+o*Ft+c*ht+h*Kt,r[1]=u*A+d*E+p*$+m*vt,r[5]=u*I+d*at+p*ct+m*Dt,r[9]=u*q+d*pt+p*et+m*Ct,r[13]=u*P+d*Ft+p*ht+m*Kt,r[2]=y*A+v*E+f*$+x*vt,r[6]=y*I+v*at+f*ct+x*Dt,r[10]=y*q+v*pt+f*et+x*Ct,r[14]=y*P+v*Ft+f*ht+x*Kt,r[3]=C*A+M*E+T*$+R*vt,r[7]=C*I+M*at+T*ct+R*Dt,r[11]=C*q+M*pt+T*et+R*Ct,r[15]=C*P+M*Ft+T*ht+R*Kt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],u=t[2],d=t[6],p=t[10],m=t[14],y=t[3],v=t[7],f=t[11],x=t[15];return y*(+r*c*d-s*h*d-r*o*p+n*h*p+s*o*m-n*c*m)+v*(+e*c*m-e*h*p+r*a*p-s*a*m+s*h*u-r*c*u)+f*(+e*h*d-e*o*m-r*a*d+n*a*m+r*o*u-n*h*u)+x*(-s*o*u-e*c*d+e*o*p+s*a*d-n*a*p+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=t[9],p=t[10],m=t[11],y=t[12],v=t[13],f=t[14],x=t[15],C=d*f*h-v*p*h+v*c*m-o*f*m-d*c*x+o*p*x,M=y*p*h-u*f*h-y*c*m+a*f*m+u*c*x-a*p*x,T=u*v*h-y*d*h+y*o*m-a*v*m-u*o*x+a*d*x,R=y*d*c-u*v*c-y*o*p+a*v*p+u*o*f-a*d*f,A=e*C+n*M+s*T+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=C*I,t[1]=(v*p*r-d*f*r-v*s*m+n*f*m+d*s*x-n*p*x)*I,t[2]=(o*f*r-v*c*r+v*s*h-n*f*h-o*s*x+n*c*x)*I,t[3]=(d*c*r-o*p*r-d*s*h+n*p*h+o*s*m-n*c*m)*I,t[4]=M*I,t[5]=(u*f*r-y*p*r+y*s*m-e*f*m-u*s*x+e*p*x)*I,t[6]=(y*c*r-a*f*r-y*s*h+e*f*h+a*s*x-e*c*x)*I,t[7]=(a*p*r-u*c*r+u*s*h-e*p*h-a*s*m+e*c*m)*I,t[8]=T*I,t[9]=(y*d*r-u*v*r-y*n*m+e*v*m+u*n*x-e*d*x)*I,t[10]=(a*v*r-y*o*r+y*n*h-e*v*h-a*n*x+e*o*x)*I,t[11]=(u*o*r-a*d*r-u*n*h+e*d*h+a*n*m-e*o*m)*I,t[12]=R*I,t[13]=(u*v*s-y*d*s+y*n*p-e*v*p-u*n*f+e*d*f)*I,t[14]=(y*o*s-a*v*s-y*n*c+e*v*c+a*n*f-e*o*f)*I,t[15]=(a*d*s-u*o*s+u*n*c-e*d*c-a*n*p+e*o*p)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+n,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,u=a+a,d=o+o,p=r*h,m=r*u,y=r*d,v=a*u,f=a*d,x=o*d,C=c*h,M=c*u,T=c*d,R=n.x,A=n.y,I=n.z;return s[0]=(1-(v+x))*R,s[1]=(m+T)*R,s[2]=(y-M)*R,s[3]=0,s[4]=(m-T)*A,s[5]=(1-(p+x))*A,s[6]=(f+C)*A,s[7]=0,s[8]=(y+M)*I,s[9]=(f-C)*I,s[10]=(1-(p+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=da.set(s[0],s[1],s[2]).length(),a=da.set(s[4],s[5],s[6]).length(),o=da.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$s.copy(this);let h=1/r,u=1/a,d=1/o;return $s.elements[0]*=h,$s.elements[1]*=h,$s.elements[2]*=h,$s.elements[4]*=u,$s.elements[5]*=u,$s.elements[6]*=u,$s.elements[8]*=d,$s.elements[9]*=d,$s.elements[10]*=d,e.setFromRotationMatrix($s),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ir){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,y;if(o===Ir)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ih)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ir){let c=this.elements,h=1/(e-t),u=1/(n-s),d=1/(a-r),p=(e+t)*h,m=(n+s)*u,y,v;if(o===Ir)y=(a+r)*d,v=-2*d;else if(o===ih)y=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},da=new V,$s=new Dn,$y=new V(0,0,0),Zy=new V(1,1,1),jr=new V,Rc=new V,As=new V,n0=new Dn,i0=new _s,ch=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ri(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ri(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ri(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ri(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ri(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ri(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return n0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(n0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return i0.setFromEuler(this),this.setFromQuaternion(i0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ch.DEFAULT_ORDER="XYZ";var Ll=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jy=0,s0=new V,pa=new _s,Rr=new Dn,Cc=new V,yl=new V,jy=new V,Ky=new _s,r0=new V(1,0,0),o0=new V(0,1,0),a0=new V(0,0,1),Qy={type:"added"},t_={type:"removed"},yi=class i extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jy++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new ch,n=new _s,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dn},normalMatrix:{value:new Sn}}),this.matrix=new Dn,this.matrixWorld=new Dn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.multiply(pa),this}rotateOnWorldAxis(t,e){return pa.setFromAxisAngle(t,e),this.quaternion.premultiply(pa),this}rotateX(t){return this.rotateOnAxis(r0,t)}rotateY(t){return this.rotateOnAxis(o0,t)}rotateZ(t){return this.rotateOnAxis(a0,t)}translateOnAxis(t,e){return s0.copy(t).applyQuaternion(this.quaternion),this.position.add(s0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(r0,t)}translateY(t){return this.translateOnAxis(o0,t)}translateZ(t){return this.translateOnAxis(a0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cc.copy(t):Cc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(yl,Cc,this.up):Rr.lookAt(Cc,yl,this.up),this.quaternion.setFromRotationMatrix(Rr),s&&(Rr.extractRotation(s.matrixWorld),pa.setFromRotationMatrix(Rr),this.quaternion.premultiply(pa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Qy)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(t_)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,t,jy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,Ky,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yi.DEFAULT_UP=new V(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zs=new V,Cr=new V,df=new V,Pr=new V,ma=new V,ga=new V,l0=new V,pf=new V,mf=new V,gf=new V,Pc=!1,wa=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zs.subVectors(t,e),s.cross(Zs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zs.subVectors(s,e),Cr.subVectors(n,e),df.subVectors(t,e);let a=Zs.dot(Zs),o=Zs.dot(Cr),c=Zs.dot(df),h=Cr.dot(Cr),u=Cr.dot(df),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(h*c-o*u)*p,y=(a*u-o*c)*p;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getUV(t,e,n,s,r,a,o,c){return Pc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pc=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Pr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pr.x),c.addScaledVector(a,Pr.y),c.addScaledVector(o,Pr.z),c)}static isFrontFacing(t,e,n,s){return Zs.subVectors(n,e),Cr.subVectors(t,e),Zs.cross(Cr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zs.subVectors(this.c,this.b),Cr.subVectors(this.a,this.b),Zs.cross(Cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Pc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Pc=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ma.subVectors(s,n),ga.subVectors(r,n),pf.subVectors(t,n);let c=ma.dot(pf),h=ga.dot(pf);if(c<=0&&h<=0)return e.copy(n);mf.subVectors(t,s);let u=ma.dot(mf),d=ga.dot(mf);if(u>=0&&d<=u)return e.copy(s);let p=c*d-u*h;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(ma,a);gf.subVectors(t,r);let m=ma.dot(gf),y=ga.dot(gf);if(y>=0&&m<=y)return e.copy(r);let v=m*h-c*y;if(v<=0&&h>=0&&y<=0)return o=h/(h-y),e.copy(n).addScaledVector(ga,o);let f=u*y-m*d;if(f<=0&&d-u>=0&&m-y>=0)return l0.subVectors(r,s),o=(d-u)/(d-u+(m-y)),e.copy(s).addScaledVector(l0,o);let x=1/(f+v+p);return a=v*x,o=p*x,e.copy(n).addScaledVector(ma,a).addScaledVector(ga,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kr={h:0,s:0,l:0},Lc={h:0,s:0,l:0};function xf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var un=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Vn.workingColorSpace){if(t=Td(t,1),e=Ri(e,0,1),n=Ri(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xf(a,r,t+1/3),this.g=xf(a,r,t),this.b=xf(a,r,t-1/3)}return Vn.toWorkingColorSpace(this,s),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=cg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pa(t.r),this.g=Pa(t.g),this.b=Pa(t.b),this}copyLinearToSRGB(t){return this.r=rf(t.r),this.g=rf(t.g),this.b=rf(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return Vn.fromWorkingColorSpace(Qi.copy(this),t),Math.round(Ri(Qi.r*255,0,255))*65536+Math.round(Ri(Qi.g*255,0,255))*256+Math.round(Ri(Qi.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vn.workingColorSpace){Vn.fromWorkingColorSpace(Qi.copy(this),e);let n=Qi.r,s=Qi.g,r=Qi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let d=a-o;switch(h=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Vn.workingColorSpace){return Vn.fromWorkingColorSpace(Qi.copy(this),e),t.r=Qi.r,t.g=Qi.g,t.b=Qi.b,t}getStyle(t=On){Vn.fromWorkingColorSpace(Qi.copy(this),t);let e=Qi.r,n=Qi.g,s=Qi.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kr),this.setHSL(Kr.h+t,Kr.s+e,Kr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kr),t.getHSL(Lc);let n=Sl(Kr.h,Lc.h,e),s=Sl(Kr.s,Lc.s,e),r=Sl(Kr.l,Lc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qi=new un;un.NAMES=cg;var e_=0,yr=class extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=Ca,this.side=so,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lf,this.blendDst=If,this.blendEquation=Ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new un(0,0,0),this.blendAlpha=0,this.depthFunc=jc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ca&&(n.blending=this.blending),this.side!==so&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lf&&(n.blendSrc=this.blendSrc),this.blendDst!==If&&(n.blendDst=this.blendDst),this.blendEquation!==Ao&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jc&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==la&&(n.stencilFail=this.stencilFail),this.stencilZFail!==la&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==la&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},us=class extends yr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ti=new V,Ic=new xe,Yn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Of,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=to,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ic.fromBufferAttribute(this,e),Ic.applyMatrix3(t),this.setXY(e,Ic.x,Ic.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix3(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix4(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyNormalMatrix(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.transformDirection(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Of&&(t.usage=this.usage),t}};var hh=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var uh=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qe=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var n_=0,ks=new Dn,yf=new yi,xa=new V,Rs=new ts,_l=new ts,Bi=new V,Rn=class i extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lg(t)?uh:hh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ks.makeRotationFromQuaternion(t),this.applyMatrix4(ks),this}rotateX(t){return ks.makeRotationX(t),this.applyMatrix4(ks),this}rotateY(t){return ks.makeRotationY(t),this.applyMatrix4(ks),this}rotateZ(t){return ks.makeRotationZ(t),this.applyMatrix4(ks),this}translate(t,e,n){return ks.makeTranslation(t,e,n),this.applyMatrix4(ks),this}scale(t,e,n){return ks.makeScale(t,e,n),this.applyMatrix4(ks),this}lookAt(t){return yf.lookAt(t),yf.updateMatrix(),this.applyMatrix4(yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Rs.setFromBufferAttribute(r),this.morphTargetsRelative?(Bi.addVectors(this.boundingBox.min,Rs.min),this.boundingBox.expandByPoint(Bi),Bi.addVectors(this.boundingBox.max,Rs.max),this.boundingBox.expandByPoint(Bi)):(this.boundingBox.expandByPoint(Rs.min),this.boundingBox.expandByPoint(Rs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Rs.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_l.setFromBufferAttribute(o),this.morphTargetsRelative?(Bi.addVectors(Rs.min,_l.min),Rs.expandByPoint(Bi),Bi.addVectors(Rs.max,_l.max),Rs.expandByPoint(Bi)):(Rs.expandByPoint(_l.min),Rs.expandByPoint(_l.max))}Rs.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Bi.fromBufferAttribute(o,h),c&&(xa.fromBufferAttribute(t,h),Bi.add(xa)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],u=[];for(let E=0;E<o;E++)h[E]=new V,u[E]=new V;let d=new V,p=new V,m=new V,y=new xe,v=new xe,f=new xe,x=new V,C=new V;function M(E,at,pt){d.fromArray(s,E*3),p.fromArray(s,at*3),m.fromArray(s,pt*3),y.fromArray(a,E*2),v.fromArray(a,at*2),f.fromArray(a,pt*2),p.sub(d),m.sub(d),v.sub(y),f.sub(y);let Ft=1/(v.x*f.y-f.x*v.y);isFinite(Ft)&&(x.copy(p).multiplyScalar(f.y).addScaledVector(m,-v.y).multiplyScalar(Ft),C.copy(m).multiplyScalar(v.x).addScaledVector(p,-f.x).multiplyScalar(Ft),h[E].add(x),h[at].add(x),h[pt].add(x),u[E].add(C),u[at].add(C),u[pt].add(C))}let T=this.groups;T.length===0&&(T=[{start:0,count:n.length}]);for(let E=0,at=T.length;E<at;++E){let pt=T[E],Ft=pt.start,$=pt.count;for(let ct=Ft,et=Ft+$;ct<et;ct+=3)M(n[ct+0],n[ct+1],n[ct+2])}let R=new V,A=new V,I=new V,q=new V;function P(E){I.fromArray(r,E*3),q.copy(I);let at=h[E];R.copy(at),R.sub(I.multiplyScalar(I.dot(at))).normalize(),A.crossVectors(q,at);let Ft=A.dot(u[E])<0?-1:1;c[E*4]=R.x,c[E*4+1]=R.y,c[E*4+2]=R.z,c[E*4+3]=Ft}for(let E=0,at=T.length;E<at;++E){let pt=T[E],Ft=pt.start,$=pt.count;for(let ct=Ft,et=Ft+$;ct<et;ct+=3)P(n[ct+0]),P(n[ct+1]),P(n[ct+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,h=new V,u=new V,d=new V;if(t)for(let p=0,m=t.count;p<m;p+=3){let y=t.getX(p+0),v=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,f),o.add(u),c.add(u),h.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(f,h.x,h.y,h.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,d=o.normalized,p=new h.constructor(c.length*u),m=0,y=0;for(let v=0,f=c.length;v<f;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*u;for(let x=0;x<u;x++)p[y++]=h[m++]}return new Yn(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,d=h.length;u<d;u++){let p=h[u],m=t(p,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,p=h.length;d<p;d++){let m=h[d];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],d=r[h];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},c0=new Dn,Eo=new Io,Dc=new vs,h0=new V,ya=new V,_a=new V,va=new V,_f=new V,Uc=new V,Nc=new xe,Oc=new xe,Fc=new xe,u0=new V,f0=new V,d0=new V,Bc=new V,zc=new V,Je=class extends yi{constructor(t=new Rn,e=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Uc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=o[c],d=r[c];u!==0&&(_f.fromBufferAttribute(d,t),a?Uc.addScaledVector(_f,u):Uc.addScaledVector(_f.sub(e),u))}e.add(Uc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dc.copy(n.boundingSphere),Dc.applyMatrix4(r),Eo.copy(t.ray).recast(t.near),!(Dc.containsPoint(Eo.origin)===!1&&(Eo.intersectSphere(Dc,h0)===null||Eo.origin.distanceToSquared(h0)>(t.far-t.near)**2))&&(c0.copy(r).invert(),Eo.copy(t.ray).applyMatrix4(c0),!(n.boundingBox!==null&&Eo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Eo)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,v=p.length;y<v;y++){let f=p[y],x=a[f.materialIndex],C=Math.max(f.start,m.start),M=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let T=C,R=M;T<R;T+=3){let A=o.getX(T),I=o.getX(T+1),q=o.getX(T+2);s=kc(this,x,t,n,h,u,d,A,I,q),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let f=y,x=v;f<x;f+=3){let C=o.getX(f),M=o.getX(f+1),T=o.getX(f+2);s=kc(this,a,t,n,h,u,d,C,M,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,v=p.length;y<v;y++){let f=p[y],x=a[f.materialIndex],C=Math.max(f.start,m.start),M=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let T=C,R=M;T<R;T+=3){let A=T,I=T+1,q=T+2;s=kc(this,x,t,n,h,u,d,A,I,q),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let f=y,x=v;f<x;f+=3){let C=f,M=f+1,T=f+2;s=kc(this,a,t,n,h,u,d,C,M,T),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function i_(i,t,e,n,s,r,a,o){let c;if(t.side===ys?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===so,o),c===null)return null;zc.copy(o),zc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(zc);return h<e.near||h>e.far?null:{distance:h,point:zc.clone(),object:i}}function kc(i,t,e,n,s,r,a,o,c,h){i.getVertexPosition(o,ya),i.getVertexPosition(c,_a),i.getVertexPosition(h,va);let u=i_(i,t,e,n,ya,_a,va,Bc);if(u){s&&(Nc.fromBufferAttribute(s,o),Oc.fromBufferAttribute(s,c),Fc.fromBufferAttribute(s,h),u.uv=wa.getInterpolation(Bc,ya,_a,va,Nc,Oc,Fc,new xe)),r&&(Nc.fromBufferAttribute(r,o),Oc.fromBufferAttribute(r,c),Fc.fromBufferAttribute(r,h),u.uv1=wa.getInterpolation(Bc,ya,_a,va,Nc,Oc,Fc,new xe),u.uv2=u.uv1),a&&(u0.fromBufferAttribute(a,o),f0.fromBufferAttribute(a,c),d0.fromBufferAttribute(a,h),u.normal=wa.getInterpolation(Bc,ya,_a,va,u0,f0,d0,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new V,materialIndex:0};wa.getNormal(ya,_a,va,d.normal),u.face=d}return u}var bi=class i extends Rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],d=[],p=0,m=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(d,2));function y(v,f,x,C,M,T,R,A,I,q,P){let E=T/I,at=R/q,pt=T/2,Ft=R/2,$=A/2,ct=I+1,et=q+1,ht=0,vt=0,Dt=new V;for(let Ct=0;Ct<et;Ct++){let Kt=Ct*at-Ft;for(let me=0;me<ct;me++){let Rt=me*E-pt;Dt[v]=Rt*C,Dt[f]=Kt*M,Dt[x]=$,h.push(Dt.x,Dt.y,Dt.z),Dt[v]=0,Dt[f]=0,Dt[x]=A>0?1:-1,u.push(Dt.x,Dt.y,Dt.z),d.push(me/I),d.push(1-Ct/q),ht+=1}}for(let Ct=0;Ct<q;Ct++)for(let Kt=0;Kt<I;Kt++){let me=p+Kt+ct*Ct,Rt=p+Kt+ct*(Ct+1),oe=p+(Kt+1)+ct*(Ct+1),he=p+(Kt+1)+ct*Ct;c.push(me,Rt,he),c.push(Rt,oe,he),vt+=6}o.addGroup(m,vt,P),m+=vt,p+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Na(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cs(i){let t={};for(let e=0;e<i.length;e++){let n=Na(i[e]);for(let s in n)t[s]=n[s]}return t}function s_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hg(i){return i.getRenderTarget()===null?i.outputColorSpace:Vn.workingColorSpace}var qh={clone:Na,merge:cs},r_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tr=class extends yr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r_,this.fragmentShader=o_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Na(t.uniforms),this.uniformsGroups=s_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fh=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dn,this.projectionMatrix=new Dn,this.projectionMatrixInverse=new Dn,this.coordinateSystem=Ir}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=class extends fh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pl*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ma=-90,ba=1,Hf=class extends yi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vi(Ma,ba,t,e);s.layers=this.layers,this.add(s);let r=new Vi(Ma,ba,t,e);r.layers=this.layers,this.add(r);let a=new Vi(Ma,ba,t,e);a.layers=this.layers,this.add(a);let o=new Vi(Ma,ba,t,e);o.layers=this.layers,this.add(o);let c=new Vi(Ma,ba,t,e);c.layers=this.layers,this.add(c);let h=new Vi(Ma,ba,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Ir)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ih)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,p,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},dh=class extends Cs{constructor(t,e,n,s,r,a,o,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Ia,super(t,e,n,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vf=class extends Ur{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(El("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Lo?On:Hs),this.texture=new dh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new tr({name:"CubemapFromEquirect",uniforms:Na(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ys,blending:eo});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===Rl&&(e.minFilter=xs),new Hf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},vf=new V,a_=new V,l_=new Sn,Js=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vf.subVectors(n,e).cross(a_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(vf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||l_.getNormalMatrix(t),s=this.coplanarPoint(vf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wo=new vs,Hc=new V,Il=class{constructor(t=new Js,e=new Js,n=new Js,s=new Js,r=new Js,a=new Js){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ir){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],y=s[9],v=s[10],f=s[11],x=s[12],C=s[13],M=s[14],T=s[15];if(n[0].setComponents(c-r,p-h,f-m,T-x).normalize(),n[1].setComponents(c+r,p+h,f+m,T+x).normalize(),n[2].setComponents(c+a,p+u,f+y,T+C).normalize(),n[3].setComponents(c-a,p-u,f-y,T-C).normalize(),n[4].setComponents(c-o,p-d,f-v,T-M).normalize(),e===Ir)n[5].setComponents(c+o,p+d,f+v,T+M).normalize();else if(e===ih)n[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wo)}intersectsSprite(t){return wo.center.set(0,0,0),wo.radius=.7071067811865476,wo.applyMatrix4(t.matrixWorld),this.intersectsSphere(wo)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Hc.x=s.normal.x>0?t.max.x:t.min.x,Hc.y=s.normal.y>0?t.max.y:t.min.y,Hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ug(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function c_(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,u){let d=h.array,p=h.usage,m=d.byteLength,y=i.createBuffer();i.bindBuffer(u,y),i.bufferData(u,d,p),h.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,u,d){let p=u.array,m=u._updateRange,y=u.updateRanges;if(i.bindBuffer(d,h),m.count===-1&&y.length===0&&i.bufferSubData(d,0,p),y.length!==0){for(let v=0,f=y.length;v<f;v++){let x=y[v];e?i.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count):i.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p.subarray(x.start,x.start+x.count))}u.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);u&&(i.deleteBuffer(u.buffer),n.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let p=n.get(h);(!p||p.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let d=n.get(h);if(d===void 0)n.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,u),d.version=h.version}}return{get:a,remove:o,update:c}}var es=class i extends Rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,u=c+1,d=t/o,p=e/c,m=[],y=[],v=[],f=[];for(let x=0;x<u;x++){let C=x*p-a;for(let M=0;M<h;M++){let T=M*d-r;y.push(T,-C,0),v.push(0,0,1),f.push(M/o),f.push(1-x/c)}}for(let x=0;x<c;x++)for(let C=0;C<o;C++){let M=C+h*x,T=C+h*(x+1),R=C+1+h*(x+1),A=C+1+h*x;m.push(M,T,A),m.push(T,R,A)}this.setIndex(m),this.setAttribute("position",new Qe(y,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},h_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u_=`#ifdef USE_ALPHAHASH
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
#endif`,f_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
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
#endif`,x_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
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
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,v_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,S_=`#ifdef USE_IRIDESCENCE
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
#endif`,E_=`#ifdef USE_BUMPMAP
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
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,D_=`#define PI 3.141592653589793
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
} // validated`,U_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,N_=`vec3 transformedNormal = objectNormal;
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
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k_="gl_FragColor = linearToOutputTexel( gl_FragColor );",H_=`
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
}`,V_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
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
}`,K_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nv=`uniform bool receiveShadow;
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
#endif`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ov=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lv=`PhysicalMaterial material;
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
#endif`,cv=`struct PhysicalMaterial {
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
}`,hv=`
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,fv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,gv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vv=`#if defined( USE_POINTS_UV )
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
#endif`,Mv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ev=`#ifdef USE_MORPHNORMALS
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
#endif`,wv=`#ifdef USE_MORPHTARGETS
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
#endif`,Tv=`#ifdef USE_MORPHTARGETS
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
#endif`,Av=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iv=`#ifdef USE_NORMALMAP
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
#endif`,Dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$v=`float getShadowMask() {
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
}`,Zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,jv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kv=`#ifdef USE_SKINNING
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
#endif`,Qv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iM=`#ifdef USE_TRANSMISSION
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
#endif`,sM=`#ifdef USE_TRANSMISSION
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
#endif`,rM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hM=`uniform sampler2D t2D;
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mM=`#include <common>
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
}`,gM=`#if DEPTH_PACKING == 3200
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
}`,xM=`#define DISTANCE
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
}`,yM=`#define DISTANCE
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,MM=`uniform float scale;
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
}`,bM=`uniform vec3 diffuse;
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
}`,SM=`#include <common>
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
}`,EM=`uniform vec3 diffuse;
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
}`,wM=`#define LAMBERT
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
}`,TM=`#define LAMBERT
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
}`,AM=`#define MATCAP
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
}`,RM=`#define MATCAP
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
}`,CM=`#define NORMAL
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
}`,PM=`#define NORMAL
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
}`,LM=`#define PHONG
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
}`,IM=`#define PHONG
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
}`,DM=`#define STANDARD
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
}`,UM=`#define STANDARD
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
}`,NM=`#define TOON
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
}`,OM=`#define TOON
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
}`,FM=`uniform float size;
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
}`,BM=`uniform vec3 diffuse;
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
}`,zM=`#include <common>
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
}`,kM=`uniform vec3 color;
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
}`,HM=`uniform float rotation;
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
}`,VM=`uniform vec3 diffuse;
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
}`,Mn={alphahash_fragment:h_,alphahash_pars_fragment:u_,alphamap_fragment:f_,alphamap_pars_fragment:d_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:x_,batching_pars_vertex:y_,batching_vertex:__,begin_vertex:v_,beginnormal_vertex:M_,bsdfs:b_,iridescence_fragment:S_,bumpmap_pars_fragment:E_,clipping_planes_fragment:w_,clipping_planes_pars_fragment:T_,clipping_planes_pars_vertex:A_,clipping_planes_vertex:R_,color_fragment:C_,color_pars_fragment:P_,color_pars_vertex:L_,color_vertex:I_,common:D_,cube_uv_reflection_fragment:U_,defaultnormal_vertex:N_,displacementmap_pars_vertex:O_,displacementmap_vertex:F_,emissivemap_fragment:B_,emissivemap_pars_fragment:z_,colorspace_fragment:k_,colorspace_pars_fragment:H_,envmap_fragment:V_,envmap_common_pars_fragment:G_,envmap_pars_fragment:W_,envmap_pars_vertex:X_,envmap_physical_pars_fragment:iv,envmap_vertex:q_,fog_vertex:Y_,fog_pars_vertex:$_,fog_fragment:Z_,fog_pars_fragment:J_,gradientmap_pars_fragment:j_,lightmap_fragment:K_,lightmap_pars_fragment:Q_,lights_lambert_fragment:tv,lights_lambert_pars_fragment:ev,lights_pars_begin:nv,lights_toon_fragment:sv,lights_toon_pars_fragment:rv,lights_phong_fragment:ov,lights_phong_pars_fragment:av,lights_physical_fragment:lv,lights_physical_pars_fragment:cv,lights_fragment_begin:hv,lights_fragment_maps:uv,lights_fragment_end:fv,logdepthbuf_fragment:dv,logdepthbuf_pars_fragment:pv,logdepthbuf_pars_vertex:mv,logdepthbuf_vertex:gv,map_fragment:xv,map_pars_fragment:yv,map_particle_fragment:_v,map_particle_pars_fragment:vv,metalnessmap_fragment:Mv,metalnessmap_pars_fragment:bv,morphcolor_vertex:Sv,morphnormal_vertex:Ev,morphtarget_pars_vertex:wv,morphtarget_vertex:Tv,normal_fragment_begin:Av,normal_fragment_maps:Rv,normal_pars_fragment:Cv,normal_pars_vertex:Pv,normal_vertex:Lv,normalmap_pars_fragment:Iv,clearcoat_normal_fragment_begin:Dv,clearcoat_normal_fragment_maps:Uv,clearcoat_pars_fragment:Nv,iridescence_pars_fragment:Ov,opaque_fragment:Fv,packing:Bv,premultiplied_alpha_fragment:zv,project_vertex:kv,dithering_fragment:Hv,dithering_pars_fragment:Vv,roughnessmap_fragment:Gv,roughnessmap_pars_fragment:Wv,shadowmap_pars_fragment:Xv,shadowmap_pars_vertex:qv,shadowmap_vertex:Yv,shadowmask_pars_fragment:$v,skinbase_vertex:Zv,skinning_pars_vertex:Jv,skinning_vertex:jv,skinnormal_vertex:Kv,specularmap_fragment:Qv,specularmap_pars_fragment:tM,tonemapping_fragment:eM,tonemapping_pars_fragment:nM,transmission_fragment:iM,transmission_pars_fragment:sM,uv_pars_fragment:rM,uv_pars_vertex:oM,uv_vertex:aM,worldpos_vertex:lM,background_vert:cM,background_frag:hM,backgroundCube_vert:uM,backgroundCube_frag:fM,cube_vert:dM,cube_frag:pM,depth_vert:mM,depth_frag:gM,distanceRGBA_vert:xM,distanceRGBA_frag:yM,equirect_vert:_M,equirect_frag:vM,linedashed_vert:MM,linedashed_frag:bM,meshbasic_vert:SM,meshbasic_frag:EM,meshlambert_vert:wM,meshlambert_frag:TM,meshmatcap_vert:AM,meshmatcap_frag:RM,meshnormal_vert:CM,meshnormal_frag:PM,meshphong_vert:LM,meshphong_frag:IM,meshphysical_vert:DM,meshphysical_frag:UM,meshtoon_vert:NM,meshtoon_frag:OM,points_vert:FM,points_frag:BM,shadow_vert:zM,shadow_frag:kM,sprite_vert:HM,sprite_frag:VM},Ae={common:{diffuse:{value:new un(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Sn}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Sn},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new un(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new un(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0},uvTransform:{value:new Sn}},sprite:{diffuse:{value:new un(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}}},hs={basic:{uniforms:cs([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Mn.meshbasic_vert,fragmentShader:Mn.meshbasic_frag},lambert:{uniforms:cs([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)}}]),vertexShader:Mn.meshlambert_vert,fragmentShader:Mn.meshlambert_frag},phong:{uniforms:cs([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)},specular:{value:new un(1118481)},shininess:{value:30}}]),vertexShader:Mn.meshphong_vert,fragmentShader:Mn.meshphong_frag},standard:{uniforms:cs([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag},toon:{uniforms:cs([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)}}]),vertexShader:Mn.meshtoon_vert,fragmentShader:Mn.meshtoon_frag},matcap:{uniforms:cs([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Mn.meshmatcap_vert,fragmentShader:Mn.meshmatcap_frag},points:{uniforms:cs([Ae.points,Ae.fog]),vertexShader:Mn.points_vert,fragmentShader:Mn.points_frag},dashed:{uniforms:cs([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mn.linedashed_vert,fragmentShader:Mn.linedashed_frag},depth:{uniforms:cs([Ae.common,Ae.displacementmap]),vertexShader:Mn.depth_vert,fragmentShader:Mn.depth_frag},normal:{uniforms:cs([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Mn.meshnormal_vert,fragmentShader:Mn.meshnormal_frag},sprite:{uniforms:cs([Ae.sprite,Ae.fog]),vertexShader:Mn.sprite_vert,fragmentShader:Mn.sprite_frag},background:{uniforms:{uvTransform:{value:new Sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mn.background_vert,fragmentShader:Mn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Mn.backgroundCube_vert,fragmentShader:Mn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mn.cube_vert,fragmentShader:Mn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mn.equirect_vert,fragmentShader:Mn.equirect_frag},distanceRGBA:{uniforms:cs([Ae.common,Ae.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mn.distanceRGBA_vert,fragmentShader:Mn.distanceRGBA_frag},shadow:{uniforms:cs([Ae.lights,Ae.fog,{color:{value:new un(0)},opacity:{value:1}}]),vertexShader:Mn.shadow_vert,fragmentShader:Mn.shadow_frag}};hs.physical={uniforms:cs([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Sn},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Sn},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Sn},sheen:{value:0},sheenColor:{value:new un(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Sn},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Sn},attenuationDistance:{value:0},attenuationColor:{value:new un(0)},specularColor:{value:new un(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Sn},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Sn}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag};var Vc={r:0,b:0,g:0};function GM(i,t,e,n,s,r,a){let o=new un(0),c=r===!0?0:1,h,u,d=null,p=0,m=null;function y(f,x){let C=!1,M=x.isScene===!0?x.background:null;M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M===null?v(o,c):M&&M.isColor&&(v(M,1),C=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===Vh)?(u===void 0&&(u=new Je(new bi(1,1,1),new tr({name:"BackgroundCubeMaterial",uniforms:Na(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Vn.getTransfer(M.colorSpace)!==ri,(d!==M||p!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,m=i.toneMapping),u.layers.enableAll(),f.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Je(new es(2,2),new tr({name:"BackgroundMaterial",uniforms:Na(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:so,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=Vn.getTransfer(M.colorSpace)!==ri,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,p=M.version,m=i.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null))}function v(f,x){f.getRGB(Vc,hg(i)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(f,x=1){o.set(f),c=x,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,v(o,c)},render:y}}function WM(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=f(null),h=c,u=!1;function d($,ct,et,ht,vt){let Dt=!1;if(a){let Ct=v(ht,et,ct);h!==Ct&&(h=Ct,m(h.object)),Dt=x($,ht,et,vt),Dt&&C($,ht,et,vt)}else{let Ct=ct.wireframe===!0;(h.geometry!==ht.id||h.program!==et.id||h.wireframe!==Ct)&&(h.geometry=ht.id,h.program=et.id,h.wireframe=Ct,Dt=!0)}vt!==null&&e.update(vt,i.ELEMENT_ARRAY_BUFFER),(Dt||u)&&(u=!1,q($,ct,et,ht),vt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(vt).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m($){return n.isWebGL2?i.bindVertexArray($):r.bindVertexArrayOES($)}function y($){return n.isWebGL2?i.deleteVertexArray($):r.deleteVertexArrayOES($)}function v($,ct,et){let ht=et.wireframe===!0,vt=o[$.id];vt===void 0&&(vt={},o[$.id]=vt);let Dt=vt[ct.id];Dt===void 0&&(Dt={},vt[ct.id]=Dt);let Ct=Dt[ht];return Ct===void 0&&(Ct=f(p()),Dt[ht]=Ct),Ct}function f($){let ct=[],et=[],ht=[];for(let vt=0;vt<s;vt++)ct[vt]=0,et[vt]=0,ht[vt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ct,enabledAttributes:et,attributeDivisors:ht,object:$,attributes:{},index:null}}function x($,ct,et,ht){let vt=h.attributes,Dt=ct.attributes,Ct=0,Kt=et.getAttributes();for(let me in Kt)if(Kt[me].location>=0){let oe=vt[me],he=Dt[me];if(he===void 0&&(me==="instanceMatrix"&&$.instanceMatrix&&(he=$.instanceMatrix),me==="instanceColor"&&$.instanceColor&&(he=$.instanceColor)),oe===void 0||oe.attribute!==he||he&&oe.data!==he.data)return!0;Ct++}return h.attributesNum!==Ct||h.index!==ht}function C($,ct,et,ht){let vt={},Dt=ct.attributes,Ct=0,Kt=et.getAttributes();for(let me in Kt)if(Kt[me].location>=0){let oe=Dt[me];oe===void 0&&(me==="instanceMatrix"&&$.instanceMatrix&&(oe=$.instanceMatrix),me==="instanceColor"&&$.instanceColor&&(oe=$.instanceColor));let he={};he.attribute=oe,oe&&oe.data&&(he.data=oe.data),vt[me]=he,Ct++}h.attributes=vt,h.attributesNum=Ct,h.index=ht}function M(){let $=h.newAttributes;for(let ct=0,et=$.length;ct<et;ct++)$[ct]=0}function T($){R($,0)}function R($,ct){let et=h.newAttributes,ht=h.enabledAttributes,vt=h.attributeDivisors;et[$]=1,ht[$]===0&&(i.enableVertexAttribArray($),ht[$]=1),vt[$]!==ct&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"]($,ct),vt[$]=ct)}function A(){let $=h.newAttributes,ct=h.enabledAttributes;for(let et=0,ht=ct.length;et<ht;et++)ct[et]!==$[et]&&(i.disableVertexAttribArray(et),ct[et]=0)}function I($,ct,et,ht,vt,Dt,Ct){Ct===!0?i.vertexAttribIPointer($,ct,et,vt,Dt):i.vertexAttribPointer($,ct,et,ht,vt,Dt)}function q($,ct,et,ht){if(n.isWebGL2===!1&&($.isInstancedMesh||ht.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let vt=ht.attributes,Dt=et.getAttributes(),Ct=ct.defaultAttributeValues;for(let Kt in Dt){let me=Dt[Kt];if(me.location>=0){let Rt=vt[Kt];if(Rt===void 0&&(Kt==="instanceMatrix"&&$.instanceMatrix&&(Rt=$.instanceMatrix),Kt==="instanceColor"&&$.instanceColor&&(Rt=$.instanceColor)),Rt!==void 0){let oe=Rt.normalized,he=Rt.itemSize,Me=e.get(Rt);if(Me===void 0)continue;let Te=Me.buffer,Ve=Me.type,je=Me.bytesPerElement,Pe=n.isWebGL2===!0&&(Ve===i.INT||Ve===i.UNSIGNED_INT||Rt.gpuType===Q0);if(Rt.isInterleavedBufferAttribute){let Ye=Rt.data,tt=Ye.stride,Se=Rt.offset;if(Ye.isInstancedInterleavedBuffer){for(let ee=0;ee<me.locationSize;ee++)R(me.location+ee,Ye.meshPerAttribute);$.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let ee=0;ee<me.locationSize;ee++)T(me.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ee=0;ee<me.locationSize;ee++)I(me.location+ee,he/me.locationSize,Ve,oe,tt*je,(Se+he/me.locationSize*ee)*je,Pe)}else{if(Rt.isInstancedBufferAttribute){for(let Ye=0;Ye<me.locationSize;Ye++)R(me.location+Ye,Rt.meshPerAttribute);$.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Ye=0;Ye<me.locationSize;Ye++)T(me.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Ye=0;Ye<me.locationSize;Ye++)I(me.location+Ye,he/me.locationSize,Ve,oe,he*je,he/me.locationSize*Ye*je,Pe)}}else if(Ct!==void 0){let oe=Ct[Kt];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(me.location,oe);break;case 3:i.vertexAttrib3fv(me.location,oe);break;case 4:i.vertexAttrib4fv(me.location,oe);break;default:i.vertexAttrib1fv(me.location,oe)}}}}A()}function P(){pt();for(let $ in o){let ct=o[$];for(let et in ct){let ht=ct[et];for(let vt in ht)y(ht[vt].object),delete ht[vt];delete ct[et]}delete o[$]}}function E($){if(o[$.id]===void 0)return;let ct=o[$.id];for(let et in ct){let ht=ct[et];for(let vt in ht)y(ht[vt].object),delete ht[vt];delete ct[et]}delete o[$.id]}function at($){for(let ct in o){let et=o[ct];if(et[$.id]===void 0)continue;let ht=et[$.id];for(let vt in ht)y(ht[vt].object),delete ht[vt];delete et[$.id]}}function pt(){Ft(),u=!0,h!==c&&(h=c,m(h.object))}function Ft(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:pt,resetDefaultState:Ft,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:at,initAttributes:M,enableAttribute:T,disableUnusedAttributes:A}}function XM(i,t,e,n){let s=n.isWebGL2,r;function a(u){r=u}function o(u,d){i.drawArrays(r,u,d),e.update(d,r,1)}function c(u,d,p){if(p===0)return;let m,y;if(s)m=i,y="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,u,d,p),e.update(d,r,p)}function h(u,d,p){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<p;y++)this.render(u[y],d[y]);else{m.multiDrawArraysWEBGL(r,u,0,d,0,p);let y=0;for(let v=0;v<p;v++)y+=d[v];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function qM(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,T=a||t.has("OES_texture_float"),R=M&&T,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:f,maxVaryings:x,maxFragmentUniforms:C,vertexTextures:M,floatFragmentTextures:T,floatVertexTextures:R,maxSamples:A}}function YM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Js,o=new Sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,m){let y=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,x=i.get(d);if(!s||y===null||y.length===0||r&&!f)r?u(null):h();else{let C=r?0:n,M=C*4,T=x.clippingState||null;c.value=T,T=u(y,p,M,m);for(let R=0;R!==M;++R)T[R]=e[R];x.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,m,y){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=c.value,y!==!0||f===null){let x=m+v*4,C=p.matrixWorldInverse;o.getNormalMatrix(C),(f===null||f.length<x)&&(f=new Float32Array(x));for(let M=0,T=m;M!==v;++M,T+=4)a.copy(d[M]).applyMatrix4(C,o),a.normal.toArray(f,T),f[T+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function $M(i){let t=new WeakMap;function e(a,o){return o===Df?a.mapping=Ia:o===Uf&&(a.mapping=Da),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Df||o===Uf)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Vf(c.height/2);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ph=class extends fh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ta=4,p0=[.125,.215,.35,.446,.526,.582],Ro=20,Mf=new ph,m0=new un,bf=null,Sf=0,Ef=0,To=(1+Math.sqrt(5))/2,Sa=1/To,g0=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,To,Sa),new V(0,To,-Sa),new V(Sa,0,To),new V(-Sa,0,To),new V(To,Sa,0),new V(-To,Sa,0)],mh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){bf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),Ef=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bf,Sf,Ef),t.scissorTest=!1,Gc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ia||t.mapping===Da?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bf=this._renderer.getRenderTarget(),Sf=this._renderer.getActiveCubeFace(),Ef=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xs,minFilter:xs,generateMipmaps:!1,type:Cl,format:Ks,colorSpace:Dr,depthBuffer:!1},s=x0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=x0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ZM(r)),this._blurMaterial=JM(r,t,e)}return s}_compileMaterial(t){let e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,Mf)}_sceneToCubeUV(t,e,n,s){let o=new Vi(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(m0),u.toneMapping=no,u.autoClear=!1;let m=new us({name:"PMREM.Background",side:ys,depthWrite:!1,depthTest:!1}),y=new Je(new bi,m),v=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,v=!0):(m.color.copy(m0),v=!0);for(let x=0;x<6;x++){let C=x%3;C===0?(o.up.set(0,c[x],0),o.lookAt(h[x],0,0)):C===1?(o.up.set(0,0,c[x]),o.lookAt(0,h[x],0)):(o.up.set(0,c[x],0),o.lookAt(0,0,h[x]));let M=this._cubeSize;Gc(s,C*M,x>2?M:0,M,M),u.setRenderTarget(s),v&&u.render(y,o),u.render(t,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ia||t.mapping===Da;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=y0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Gc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Mf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=g0[(s-1)%g0.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Je(this._lodPlanes[s],h),p=h.uniforms,m=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ro-1),v=r/y,f=isFinite(r)?1+Math.floor(u*v):Ro;f>Ro&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Ro}`);let x=[],C=0;for(let I=0;I<Ro;++I){let q=I/v,P=Math.exp(-q*q/2);x.push(P),I===0?C+=P:I<f&&(C+=2*P)}for(let I=0;I<x.length;I++)x[I]=x[I]/C;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=x,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:M}=this;p.dTheta.value=y,p.mipInt.value=M-n;let T=this._sizeLods[s],R=3*T*(s>M-Ta?s-M+Ta:0),A=4*(this._cubeSize-T);Gc(e,R,A,3*T,2*T),c.setRenderTarget(e),c.render(d,Mf)}};function ZM(i){let t=[],e=[],n=[],s=i,r=i-Ta+1+p0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ta?c=p0[a-i+Ta-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),u=-h,d=1+h,p=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,y=6,v=3,f=2,x=1,C=new Float32Array(v*y*m),M=new Float32Array(f*y*m),T=new Float32Array(x*y*m);for(let A=0;A<m;A++){let I=A%3*2/3-1,q=A>2?0:-1,P=[I,q,0,I+2/3,q,0,I+2/3,q+1,0,I,q,0,I+2/3,q+1,0,I,q+1,0];C.set(P,v*y*A),M.set(p,f*y*A);let E=[A,A,A,A,A,A];T.set(E,x*y*A)}let R=new Rn;R.setAttribute("position",new Yn(C,v)),R.setAttribute("uv",new Yn(M,f)),R.setAttribute("faceIndex",new Yn(T,x)),t.push(R),s>Ta&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function x0(i,t,e){let n=new Ur(i,t,e);return n.texture.mapping=Vh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function JM(i,t,e){let n=new Float32Array(Ro),s=new V(0,1,0);return new tr({name:"SphericalGaussianBlur",defines:{n:Ro,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:eo,depthTest:!1,depthWrite:!1})}function y0(){return new tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ad(),fragmentShader:`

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
		`,blending:eo,depthTest:!1,depthWrite:!1})}function _0(){return new tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:eo,depthTest:!1,depthWrite:!1})}function Ad(){return`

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
	`}function jM(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===Df||c===Uf,u=c===Ia||c===Da;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new mh(i)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(h&&d&&d.height>0||u&&d&&s(d)){e===null&&(e=new mh(i));let p=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function KM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function QM(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);for(let y in p.morphAttributes){let v=p.morphAttributes[y];for(let f=0,x=v.length;f<x;f++)t.remove(v[f])}p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let y in p)t.update(p[y],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let y in m){let v=m[y];for(let f=0,x=v.length;f<x;f++)t.update(v[f],i.ARRAY_BUFFER)}}function h(d){let p=[],m=d.index,y=d.attributes.position,v=0;if(m!==null){let C=m.array;v=m.version;for(let M=0,T=C.length;M<T;M+=3){let R=C[M+0],A=C[M+1],I=C[M+2];p.push(R,A,A,I,I,R)}}else if(y!==void 0){let C=y.array;v=y.version;for(let M=0,T=C.length/3-1;M<T;M+=3){let R=M+0,A=M+1,I=M+2;p.push(R,A,A,I,I,R)}}else return;let f=new(lg(p)?uh:hh)(p,1);f.version=v;let x=r.get(d);x&&t.remove(x),r.set(d,f)}function u(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function tb(i,t,e,n){let s=n.isWebGL2,r;function a(m){r=m}let o,c;function h(m){o=m.type,c=m.bytesPerElement}function u(m,y){i.drawElements(r,y,o,m*c),e.update(y,r,1)}function d(m,y,v){if(v===0)return;let f,x;if(s)f=i,x="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,y,o,m*c,v),e.update(y,r,v)}function p(m,y,v){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<v;x++)this.render(m[x]/c,y[x]);else{f.multiDrawElementsWEBGL(r,y,0,o,m,0,v);let x=0;for(let C=0;C<v;C++)x+=y[C];e.update(x,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function eb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nb(i,t){return i[0]-t[0]}function ib(i,t){return Math.abs(t[1])-Math.abs(i[1])}function sb(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Fn,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,u,d){let p=h.morphTargetInfluences;if(t.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=m!==void 0?m.length:0,v=r.get(u);if(v===void 0||v.count!==y){let $=function(){pt.dispose(),r.delete(u),u.removeEventListener("dispose",$)};v!==void 0&&v.texture.dispose();let C=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,T=u.morphAttributes.color!==void 0,R=u.morphAttributes.position||[],A=u.morphAttributes.normal||[],I=u.morphAttributes.color||[],q=0;C===!0&&(q=1),M===!0&&(q=2),T===!0&&(q=3);let P=u.attributes.position.count*q,E=1;P>t.maxTextureSize&&(E=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let at=new Float32Array(P*E*4*y),pt=new lh(at,P,E,y);pt.type=to,pt.needsUpdate=!0;let Ft=q*4;for(let ct=0;ct<y;ct++){let et=R[ct],ht=A[ct],vt=I[ct],Dt=P*E*4*ct;for(let Ct=0;Ct<et.count;Ct++){let Kt=Ct*Ft;C===!0&&(a.fromBufferAttribute(et,Ct),at[Dt+Kt+0]=a.x,at[Dt+Kt+1]=a.y,at[Dt+Kt+2]=a.z,at[Dt+Kt+3]=0),M===!0&&(a.fromBufferAttribute(ht,Ct),at[Dt+Kt+4]=a.x,at[Dt+Kt+5]=a.y,at[Dt+Kt+6]=a.z,at[Dt+Kt+7]=0),T===!0&&(a.fromBufferAttribute(vt,Ct),at[Dt+Kt+8]=a.x,at[Dt+Kt+9]=a.y,at[Dt+Kt+10]=a.z,at[Dt+Kt+11]=vt.itemSize===4?a.w:1)}}v={count:y,texture:pt,size:new xe(P,E)},r.set(u,v),u.addEventListener("dispose",$)}let f=0;for(let C=0;C<p.length;C++)f+=p[C];let x=u.morphTargetsRelative?1:1-f;d.getUniforms().setValue(i,"morphTargetBaseInfluence",x),d.getUniforms().setValue(i,"morphTargetInfluences",p),d.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=p===void 0?0:p.length,y=n[u.id];if(y===void 0||y.length!==m){y=[];for(let M=0;M<m;M++)y[M]=[M,0];n[u.id]=y}for(let M=0;M<m;M++){let T=y[M];T[0]=M,T[1]=p[M]}y.sort(ib);for(let M=0;M<8;M++)M<m&&y[M][1]?(o[M][0]=y[M][0],o[M][1]=y[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(nb);let v=u.morphAttributes.position,f=u.morphAttributes.normal,x=0;for(let M=0;M<8;M++){let T=o[M],R=T[0],A=T[1];R!==Number.MAX_SAFE_INTEGER&&A?(v&&u.getAttribute("morphTarget"+M)!==v[R]&&u.setAttribute("morphTarget"+M,v[R]),f&&u.getAttribute("morphNormal"+M)!==f[R]&&u.setAttribute("morphNormal"+M,f[R]),s[M]=A,x+=A):(v&&u.hasAttribute("morphTarget"+M)===!0&&u.deleteAttribute("morphTarget"+M),f&&u.hasAttribute("morphNormal"+M)===!0&&u.deleteAttribute("morphNormal"+M),s[M]=0)}let C=u.morphTargetsRelative?1:1-x;d.getUniforms().setValue(i,"morphTargetBaseInfluence",C),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function rb(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var gh=class extends Cs{constructor(t,e,n,s,r,a,o,c,h,u){if(u=u!==void 0?u:Po,u!==Po&&u!==Ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Po&&(n=Qr),n===void 0&&u===Ua&&(n=Co),super(null,s,r,a,o,c,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ai,this.minFilter=c!==void 0?c:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fg=new Cs,dg=new gh(1,1);dg.compareFunction=ag;var pg=new lh,mg=new kf,gg=new dh,v0=[],M0=[],b0=new Float32Array(16),S0=new Float32Array(9),E0=new Float32Array(4);function Ba(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=v0[s];if(r===void 0&&(r=new Float32Array(s),v0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ci(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yh(i,t){let e=M0[t];e===void 0&&(e=new Int32Array(t),M0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ob(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ab(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2fv(this.addr,t),Pi(e,t)}}function lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ci(e,t))return;i.uniform3fv(this.addr,t),Pi(e,t)}}function cb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4fv(this.addr,t),Pi(e,t)}}function hb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;E0.set(n),i.uniformMatrix2fv(this.addr,!1,E0),Pi(e,n)}}function ub(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;S0.set(n),i.uniformMatrix3fv(this.addr,!1,S0),Pi(e,n)}}function fb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;b0.set(n),i.uniformMatrix4fv(this.addr,!1,b0),Pi(e,n)}}function db(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2iv(this.addr,t),Pi(e,t)}}function mb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3iv(this.addr,t),Pi(e,t)}}function gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4iv(this.addr,t),Pi(e,t)}}function xb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2uiv(this.addr,t),Pi(e,t)}}function _b(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3uiv(this.addr,t),Pi(e,t)}}function vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4uiv(this.addr,t),Pi(e,t)}}function Mb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?dg:fg;e.setTexture2D(t||r,s)}function bb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mg,s)}function Sb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gg,s)}function Eb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pg,s)}function wb(i){switch(i){case 5126:return ob;case 35664:return ab;case 35665:return lb;case 35666:return cb;case 35674:return hb;case 35675:return ub;case 35676:return fb;case 5124:case 35670:return db;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return xb;case 36294:return yb;case 36295:return _b;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return bb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return Eb}}function Tb(i,t){i.uniform1fv(this.addr,t)}function Ab(i,t){let e=Ba(t,this.size,2);i.uniform2fv(this.addr,e)}function Rb(i,t){let e=Ba(t,this.size,3);i.uniform3fv(this.addr,e)}function Cb(i,t){let e=Ba(t,this.size,4);i.uniform4fv(this.addr,e)}function Pb(i,t){let e=Ba(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lb(i,t){let e=Ba(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ib(i,t){let e=Ba(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Db(i,t){i.uniform1iv(this.addr,t)}function Ub(i,t){i.uniform2iv(this.addr,t)}function Nb(i,t){i.uniform3iv(this.addr,t)}function Ob(i,t){i.uniform4iv(this.addr,t)}function Fb(i,t){i.uniform1uiv(this.addr,t)}function Bb(i,t){i.uniform2uiv(this.addr,t)}function zb(i,t){i.uniform3uiv(this.addr,t)}function kb(i,t){i.uniform4uiv(this.addr,t)}function Hb(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||fg,r[a])}function Vb(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||mg,r[a])}function Gb(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||gg,r[a])}function Wb(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||pg,r[a])}function Xb(i){switch(i){case 5126:return Tb;case 35664:return Ab;case 35665:return Rb;case 35666:return Cb;case 35674:return Pb;case 35675:return Lb;case 35676:return Ib;case 5124:case 35670:return Db;case 35667:case 35671:return Ub;case 35668:case 35672:return Nb;case 35669:case 35673:return Ob;case 5125:return Fb;case 36294:return Bb;case 36295:return zb;case 36296:return kb;case 35678:case 36198:case 36298:case 36306:case 35682:return Hb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Wb}}var Gf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wb(e.type)}},Wf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xb(e.type)}},Xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wf=/(\w+)(\])?(\[|\.)?/g;function w0(i,t){i.seq.push(t),i.map[t.id]=t}function qb(i,t,e){let n=i.name,s=n.length;for(wf.lastIndex=0;;){let r=wf.exec(n),a=wf.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){w0(e,h===void 0?new Gf(o,i,t):new Wf(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Xf(o),w0(e,d)),e=d}}}var La=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);qb(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function T0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Yb=37297,$b=0;function Zb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Jb(i){let t=Vn.getPrimaries(Vn.workingColorSpace),e=Vn.getPrimaries(i),n;switch(t===e?n="":t===nh&&e===eh?n="LinearDisplayP3ToLinearSRGB":t===eh&&e===nh&&(n="LinearSRGBToLinearDisplayP3"),i){case Dr:case Wh:return[n,"LinearTransferOETF"];case On:case wd:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function A0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Zb(i.getShaderSource(t),a)}else return s}function jb(i,t){let e=Jb(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Kb(i,t){let e;switch(t){case ry:e="Linear";break;case oy:e="Reinhard";break;case ay:e="OptimizedCineon";break;case Sd:e="ACESFilmic";break;case cy:e="AgX";break;case ly:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Qb(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Aa).join(`
`)}function t2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Aa).join(`
`)}function e2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function n2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Aa(i){return i!==""}function R0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function C0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i2=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(i){return i.replace(i2,r2)}var s2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function r2(i,t){let e=Mn[t];if(e===void 0){let n=s2.get(t);if(n!==void 0)e=Mn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qf(e)}var o2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P0(i){return i.replace(o2,a2)}function a2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function L0(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function l2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===j0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Lr&&(t="SHADOWMAP_TYPE_VSM"),t}function c2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ia:case Da:t="ENVMAP_TYPE_CUBE";break;case Vh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function h2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Da:t="ENVMAP_MODE_REFRACTION";break}return t}function u2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bd:t="ENVMAP_BLENDING_MULTIPLY";break;case iy:t="ENVMAP_BLENDING_MIX";break;case sy:t="ENVMAP_BLENDING_ADD";break}return t}function f2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function d2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=l2(e),h=c2(e),u=h2(e),d=u2(e),p=f2(e),m=e.isWebGL2?"":Qb(e),y=t2(e),v=e2(r),f=s.createProgram(),x,C,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Aa).join(`
`),x.length>0&&(x+=`
`),C=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Aa).join(`
`),C.length>0&&(C+=`
`)):(x=[L0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Aa).join(`
`),C=[m,L0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==no?"#define TONE_MAPPING":"",e.toneMapping!==no?Mn.tonemapping_pars_fragment:"",e.toneMapping!==no?Kb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Mn.colorspace_pars_fragment,jb("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Aa).join(`
`)),a=qf(a),a=R0(a,e),a=C0(a,e),o=qf(o),o=R0(o,e),o=C0(o,e),a=P0(a),o=P0(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,C=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Jm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);let T=M+x+a,R=M+C+o,A=T0(s,s.VERTEX_SHADER,T),I=T0(s,s.FRAGMENT_SHADER,R);s.attachShader(f,A),s.attachShader(f,I),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function q(pt){if(i.debug.checkShaderErrors){let Ft=s.getProgramInfoLog(f).trim(),$=s.getShaderInfoLog(A).trim(),ct=s.getShaderInfoLog(I).trim(),et=!0,ht=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,A,I);else{let vt=A0(s,A,"vertex"),Dt=A0(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+Ft+`
`+vt+`
`+Dt)}else Ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ft):($===""||ct==="")&&(ht=!1);ht&&(pt.diagnostics={runnable:et,programLog:Ft,vertexShader:{log:$,prefix:x},fragmentShader:{log:ct,prefix:C}})}s.deleteShader(A),s.deleteShader(I),P=new La(s,f),E=n2(s,f)}let P;this.getUniforms=function(){return P===void 0&&q(this),P};let E;this.getAttributes=function(){return E===void 0&&q(this),E};let at=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return at===!1&&(at=s.getProgramParameter(f,Yb)),at},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$b++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=A,this.fragmentShader=I,this}var p2=0,Yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $f(t),e.set(t,n)),n}},$f=class{constructor(t){this.id=p2++,this.code=t,this.usedTimes=0}};function m2(i,t,e,n,s,r,a){let o=new Ll,c=new Yf,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(P){return P===0?"uv":`uv${P}`}function f(P,E,at,pt,Ft){let $=pt.fog,ct=Ft.geometry,et=P.isMeshStandardMaterial?pt.environment:null,ht=(P.isMeshStandardMaterial?e:t).get(P.envMap||et),vt=ht&&ht.mapping===Vh?ht.image.height:null,Dt=y[P.type];P.precision!==null&&(m=s.getMaxPrecision(P.precision),m!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",m,"instead."));let Ct=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Kt=Ct!==void 0?Ct.length:0,me=0;ct.morphAttributes.position!==void 0&&(me=1),ct.morphAttributes.normal!==void 0&&(me=2),ct.morphAttributes.color!==void 0&&(me=3);let Rt,oe,he,Me;if(Dt){let He=hs[Dt];Rt=He.vertexShader,oe=He.fragmentShader}else Rt=P.vertexShader,oe=P.fragmentShader,c.update(P),he=c.getVertexShaderID(P),Me=c.getFragmentShaderID(P);let Te=i.getRenderTarget(),Ve=Ft.isInstancedMesh===!0,je=Ft.isBatchedMesh===!0,Pe=!!P.map,Ye=!!P.matcap,tt=!!ht,Se=!!P.aoMap,ee=!!P.lightMap,Et=!!P.bumpMap,ne=!!P.normalMap,ze=!!P.displacementMap,Le=!!P.emissiveMap,O=!!P.metalnessMap,U=!!P.roughnessMap,gt=P.anisotropy>0,ge=P.clearcoat>0,ye=P.iridescence>0,fe=P.sheen>0,qe=P.transmission>0,Re=gt&&!!P.anisotropyMap,re=ge&&!!P.clearcoatMap,ke=ge&&!!P.clearcoatNormalMap,ln=ge&&!!P.clearcoatRoughnessMap,ue=ye&&!!P.iridescenceMap,gn=ye&&!!P.iridescenceThicknessMap,Q=fe&&!!P.sheenColorMap,kt=fe&&!!P.sheenRoughnessMap,be=!!P.specularMap,it=!!P.specularColorMap,xt=!!P.specularIntensityMap,jt=qe&&!!P.transmissionMap,de=qe&&!!P.thicknessMap,Jt=!!P.gradientMap,ut=!!P.alphaMap,G=P.alphaTest>0,Pt=!!P.alphaHash,Zt=!!P.extensions,ie=!!ct.attributes.uv1,le=!!ct.attributes.uv2,De=!!ct.attributes.uv3,te=no;return P.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(te=i.toneMapping),{isWebGL2:u,shaderID:Dt,shaderType:P.type,shaderName:P.name,vertexShader:Rt,fragmentShader:oe,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:Me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:m,batching:je,instancing:Ve,instancingColor:Ve&&Ft.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Dr,map:Pe,matcap:Ye,envMap:tt,envMapMode:tt&&ht.mapping,envMapCubeUVHeight:vt,aoMap:Se,lightMap:ee,bumpMap:Et,normalMap:ne,displacementMap:p&&ze,emissiveMap:Le,normalMapObjectSpace:ne&&P.normalMapType===My,normalMapTangentSpace:ne&&P.normalMapType===Gh,metalnessMap:O,roughnessMap:U,anisotropy:gt,anisotropyMap:Re,clearcoat:ge,clearcoatMap:re,clearcoatNormalMap:ke,clearcoatRoughnessMap:ln,iridescence:ye,iridescenceMap:ue,iridescenceThicknessMap:gn,sheen:fe,sheenColorMap:Q,sheenRoughnessMap:kt,specularMap:be,specularColorMap:it,specularIntensityMap:xt,transmission:qe,transmissionMap:jt,thicknessMap:de,gradientMap:Jt,opaque:P.transparent===!1&&P.blending===Ca,alphaMap:ut,alphaTest:G,alphaHash:Pt,combine:P.combine,mapUv:Pe&&v(P.map.channel),aoMapUv:Se&&v(P.aoMap.channel),lightMapUv:ee&&v(P.lightMap.channel),bumpMapUv:Et&&v(P.bumpMap.channel),normalMapUv:ne&&v(P.normalMap.channel),displacementMapUv:ze&&v(P.displacementMap.channel),emissiveMapUv:Le&&v(P.emissiveMap.channel),metalnessMapUv:O&&v(P.metalnessMap.channel),roughnessMapUv:U&&v(P.roughnessMap.channel),anisotropyMapUv:Re&&v(P.anisotropyMap.channel),clearcoatMapUv:re&&v(P.clearcoatMap.channel),clearcoatNormalMapUv:ke&&v(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ln&&v(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&v(P.iridescenceMap.channel),iridescenceThicknessMapUv:gn&&v(P.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&v(P.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(P.sheenRoughnessMap.channel),specularMapUv:be&&v(P.specularMap.channel),specularColorMapUv:it&&v(P.specularColorMap.channel),specularIntensityMapUv:xt&&v(P.specularIntensityMap.channel),transmissionMapUv:jt&&v(P.transmissionMap.channel),thicknessMapUv:de&&v(P.thicknessMap.channel),alphaMapUv:ut&&v(P.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(ne||gt),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,vertexUv1s:ie,vertexUv2s:le,vertexUv3s:De,pointsUvs:Ft.isPoints===!0&&!!ct.attributes.uv&&(Pe||ut),fog:!!$,useFog:P.fog===!0,fogExp2:$&&$.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:Ft.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Kt,morphTextureStride:me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&at.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Pe&&P.map.isVideoTexture===!0&&Vn.getTransfer(P.map.colorSpace)===ri,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===pn,flipSided:P.side===ys,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionDerivatives:Zt&&P.extensions.derivatives===!0,extensionFragDepth:Zt&&P.extensions.fragDepth===!0,extensionDrawBuffers:Zt&&P.extensions.drawBuffers===!0,extensionShaderTextureLOD:Zt&&P.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Zt&&P.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()}}function x(P){let E=[];if(P.shaderID?E.push(P.shaderID):(E.push(P.customVertexShaderID),E.push(P.customFragmentShaderID)),P.defines!==void 0)for(let at in P.defines)E.push(at),E.push(P.defines[at]);return P.isRawShaderMaterial===!1&&(C(E,P),M(E,P),E.push(i.outputColorSpace)),E.push(P.customProgramCacheKey),E.join()}function C(P,E){P.push(E.precision),P.push(E.outputColorSpace),P.push(E.envMapMode),P.push(E.envMapCubeUVHeight),P.push(E.mapUv),P.push(E.alphaMapUv),P.push(E.lightMapUv),P.push(E.aoMapUv),P.push(E.bumpMapUv),P.push(E.normalMapUv),P.push(E.displacementMapUv),P.push(E.emissiveMapUv),P.push(E.metalnessMapUv),P.push(E.roughnessMapUv),P.push(E.anisotropyMapUv),P.push(E.clearcoatMapUv),P.push(E.clearcoatNormalMapUv),P.push(E.clearcoatRoughnessMapUv),P.push(E.iridescenceMapUv),P.push(E.iridescenceThicknessMapUv),P.push(E.sheenColorMapUv),P.push(E.sheenRoughnessMapUv),P.push(E.specularMapUv),P.push(E.specularColorMapUv),P.push(E.specularIntensityMapUv),P.push(E.transmissionMapUv),P.push(E.thicknessMapUv),P.push(E.combine),P.push(E.fogExp2),P.push(E.sizeAttenuation),P.push(E.morphTargetsCount),P.push(E.morphAttributeCount),P.push(E.numDirLights),P.push(E.numPointLights),P.push(E.numSpotLights),P.push(E.numSpotLightMaps),P.push(E.numHemiLights),P.push(E.numRectAreaLights),P.push(E.numDirLightShadows),P.push(E.numPointLightShadows),P.push(E.numSpotLightShadows),P.push(E.numSpotLightShadowsWithMaps),P.push(E.numLightProbes),P.push(E.shadowMapType),P.push(E.toneMapping),P.push(E.numClippingPlanes),P.push(E.numClipIntersection),P.push(E.depthPacking)}function M(P,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),P.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),P.push(o.mask)}function T(P){let E=y[P.type],at;if(E){let pt=hs[E];at=qh.clone(pt.uniforms)}else at=P.uniforms;return at}function R(P,E){let at;for(let pt=0,Ft=h.length;pt<Ft;pt++){let $=h[pt];if($.cacheKey===E){at=$,++at.usedTimes;break}}return at===void 0&&(at=new d2(i,E,P,r),h.push(at)),at}function A(P){if(--P.usedTimes===0){let E=h.indexOf(P);h[E]=h[h.length-1],h.pop(),P.destroy()}}function I(P){c.remove(P)}function q(){c.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:T,acquireProgram:R,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:q}}function g2(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function x2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function I0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function D0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,m,y,v,f){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:m,groupOrder:y,renderOrder:d.renderOrder,z:v,group:f},i[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=m,x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=v,x.group=f),t++,x}function o(d,p,m,y,v,f){let x=a(d,p,m,y,v,f);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):e.push(x)}function c(d,p,m,y,v,f){let x=a(d,p,m,y,v,f);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,p){e.length>1&&e.sort(d||x2),n.length>1&&n.sort(p||I0),s.length>1&&s.sort(p||I0)}function u(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function y2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new D0,i.set(n,[a])):s>=r.length?(a=new D0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function _2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new un};break;case"SpotLight":e={position:new V,direction:new V,color:new un,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new un,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new un,groundColor:new un};break;case"RectAreaLight":e={color:new un,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function v2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var M2=0;function b2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function S2(i,t){let e=new _2,n=v2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new V);let r=new V,a=new Dn,o=new Dn;function c(u,d){let p=0,m=0,y=0;for(let pt=0;pt<9;pt++)s.probe[pt].set(0,0,0);let v=0,f=0,x=0,C=0,M=0,T=0,R=0,A=0,I=0,q=0,P=0;u.sort(b2);let E=d===!0?Math.PI:1;for(let pt=0,Ft=u.length;pt<Ft;pt++){let $=u[pt],ct=$.color,et=$.intensity,ht=$.distance,vt=$.shadow&&$.shadow.map?$.shadow.map.texture:null;if($.isAmbientLight)p+=ct.r*et*E,m+=ct.g*et*E,y+=ct.b*et*E;else if($.isLightProbe){for(let Dt=0;Dt<9;Dt++)s.probe[Dt].addScaledVector($.sh.coefficients[Dt],et);P++}else if($.isDirectionalLight){let Dt=e.get($);if(Dt.color.copy($.color).multiplyScalar($.intensity*E),$.castShadow){let Ct=$.shadow,Kt=n.get($);Kt.shadowBias=Ct.bias,Kt.shadowNormalBias=Ct.normalBias,Kt.shadowRadius=Ct.radius,Kt.shadowMapSize=Ct.mapSize,s.directionalShadow[v]=Kt,s.directionalShadowMap[v]=vt,s.directionalShadowMatrix[v]=$.shadow.matrix,T++}s.directional[v]=Dt,v++}else if($.isSpotLight){let Dt=e.get($);Dt.position.setFromMatrixPosition($.matrixWorld),Dt.color.copy(ct).multiplyScalar(et*E),Dt.distance=ht,Dt.coneCos=Math.cos($.angle),Dt.penumbraCos=Math.cos($.angle*(1-$.penumbra)),Dt.decay=$.decay,s.spot[x]=Dt;let Ct=$.shadow;if($.map&&(s.spotLightMap[I]=$.map,I++,Ct.updateMatrices($),$.castShadow&&q++),s.spotLightMatrix[x]=Ct.matrix,$.castShadow){let Kt=n.get($);Kt.shadowBias=Ct.bias,Kt.shadowNormalBias=Ct.normalBias,Kt.shadowRadius=Ct.radius,Kt.shadowMapSize=Ct.mapSize,s.spotShadow[x]=Kt,s.spotShadowMap[x]=vt,A++}x++}else if($.isRectAreaLight){let Dt=e.get($);Dt.color.copy(ct).multiplyScalar(et),Dt.halfWidth.set($.width*.5,0,0),Dt.halfHeight.set(0,$.height*.5,0),s.rectArea[C]=Dt,C++}else if($.isPointLight){let Dt=e.get($);if(Dt.color.copy($.color).multiplyScalar($.intensity*E),Dt.distance=$.distance,Dt.decay=$.decay,$.castShadow){let Ct=$.shadow,Kt=n.get($);Kt.shadowBias=Ct.bias,Kt.shadowNormalBias=Ct.normalBias,Kt.shadowRadius=Ct.radius,Kt.shadowMapSize=Ct.mapSize,Kt.shadowCameraNear=Ct.camera.near,Kt.shadowCameraFar=Ct.camera.far,s.pointShadow[f]=Kt,s.pointShadowMap[f]=vt,s.pointShadowMatrix[f]=$.shadow.matrix,R++}s.point[f]=Dt,f++}else if($.isHemisphereLight){let Dt=e.get($);Dt.skyColor.copy($.color).multiplyScalar(et*E),Dt.groundColor.copy($.groundColor).multiplyScalar(et*E),s.hemi[M]=Dt,M++}}C>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=y;let at=s.hash;(at.directionalLength!==v||at.pointLength!==f||at.spotLength!==x||at.rectAreaLength!==C||at.hemiLength!==M||at.numDirectionalShadows!==T||at.numPointShadows!==R||at.numSpotShadows!==A||at.numSpotMaps!==I||at.numLightProbes!==P)&&(s.directional.length=v,s.spot.length=x,s.rectArea.length=C,s.point.length=f,s.hemi.length=M,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=A+I-q,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=q,s.numLightProbes=P,at.directionalLength=v,at.pointLength=f,at.spotLength=x,at.rectAreaLength=C,at.hemiLength=M,at.numDirectionalShadows=T,at.numPointShadows=R,at.numSpotShadows=A,at.numSpotMaps=I,at.numLightProbes=P,s.version=M2++)}function h(u,d){let p=0,m=0,y=0,v=0,f=0,x=d.matrixWorldInverse;for(let C=0,M=u.length;C<M;C++){let T=u[C];if(T.isDirectionalLight){let R=s.directional[p];R.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(x),p++}else if(T.isSpotLight){let R=s.spot[y];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(x),y++}else if(T.isRectAreaLight){let R=s.rectArea[v];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),o.identity(),a.copy(T.matrixWorld),a.premultiply(x),o.extractRotation(a),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){let R=s.point[m];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(x),m++}else if(T.isHemisphereLight){let R=s.hemi[f];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(x),f++}}}return{setup:c,setupView:h,state:s}}function U0(i,t){let e=new S2(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(d){n.push(d)}function o(d){s.push(d)}function c(d){e.setup(n,d)}function h(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function E2(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new U0(i,t),e.set(r,[c])):a>=o.length?(c=new U0(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Zf=class extends yr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_y,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jf=class extends yr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},w2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T2=`uniform sampler2D shadow_pass;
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
}`;function A2(i,t,e){let n=new Il,s=new xe,r=new xe,a=new Fn,o=new Zf({depthPacking:vy}),c=new Jf,h={},u=e.maxTextureSize,d={[so]:ys,[ys]:so,[pn]:pn},p=new tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:w2,fragmentShader:T2}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new Rn;y.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(y,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=j0;let x=this.type;this.render=function(A,I,q){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let P=i.getRenderTarget(),E=i.getActiveCubeFace(),at=i.getActiveMipmapLevel(),pt=i.state;pt.setBlending(eo),pt.buffers.color.setClear(1,1,1,1),pt.buffers.depth.setTest(!0),pt.setScissorTest(!1);let Ft=x!==Lr&&this.type===Lr,$=x===Lr&&this.type!==Lr;for(let ct=0,et=A.length;ct<et;ct++){let ht=A[ct],vt=ht.shadow;if(vt===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(vt.autoUpdate===!1&&vt.needsUpdate===!1)continue;s.copy(vt.mapSize);let Dt=vt.getFrameExtents();if(s.multiply(Dt),r.copy(vt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Dt.x),s.x=r.x*Dt.x,vt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Dt.y),s.y=r.y*Dt.y,vt.mapSize.y=r.y)),vt.map===null||Ft===!0||$===!0){let Kt=this.type!==Lr?{minFilter:Ai,magFilter:Ai}:{};vt.map!==null&&vt.map.dispose(),vt.map=new Ur(s.x,s.y,Kt),vt.map.texture.name=ht.name+".shadowMap",vt.camera.updateProjectionMatrix()}i.setRenderTarget(vt.map),i.clear();let Ct=vt.getViewportCount();for(let Kt=0;Kt<Ct;Kt++){let me=vt.getViewport(Kt);a.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),pt.viewport(a),vt.updateMatrices(ht,Kt),n=vt.getFrustum(),T(I,q,vt.camera,ht,this.type)}vt.isPointLightShadow!==!0&&this.type===Lr&&C(vt,q),vt.needsUpdate=!1}x=this.type,f.needsUpdate=!1,i.setRenderTarget(P,E,at)};function C(A,I){let q=t.update(v);p.defines.VSM_SAMPLES!==A.blurSamples&&(p.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ur(s.x,s.y)),p.uniforms.shadow_pass.value=A.map.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,q,p,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,q,m,v,null)}function M(A,I,q,P){let E=null,at=q.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(at!==void 0)E=at;else if(E=q.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let pt=E.uuid,Ft=I.uuid,$=h[pt];$===void 0&&($={},h[pt]=$);let ct=$[Ft];ct===void 0&&(ct=E.clone(),$[Ft]=ct,I.addEventListener("dispose",R)),E=ct}if(E.visible=I.visible,E.wireframe=I.wireframe,P===Lr?E.side=I.shadowSide!==null?I.shadowSide:I.side:E.side=I.shadowSide!==null?I.shadowSide:d[I.side],E.alphaMap=I.alphaMap,E.alphaTest=I.alphaTest,E.map=I.map,E.clipShadows=I.clipShadows,E.clippingPlanes=I.clippingPlanes,E.clipIntersection=I.clipIntersection,E.displacementMap=I.displacementMap,E.displacementScale=I.displacementScale,E.displacementBias=I.displacementBias,E.wireframeLinewidth=I.wireframeLinewidth,E.linewidth=I.linewidth,q.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let pt=i.properties.get(E);pt.light=q}return E}function T(A,I,q,P,E){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Lr)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld);let Ft=t.update(A),$=A.material;if(Array.isArray($)){let ct=Ft.groups;for(let et=0,ht=ct.length;et<ht;et++){let vt=ct[et],Dt=$[vt.materialIndex];if(Dt&&Dt.visible){let Ct=M(A,Dt,P,E);A.onBeforeShadow(i,A,I,q,Ft,Ct,vt),i.renderBufferDirect(q,null,Ft,Ct,A,vt),A.onAfterShadow(i,A,I,q,Ft,Ct,vt)}}}else if($.visible){let ct=M(A,$,P,E);A.onBeforeShadow(i,A,I,q,Ft,ct,null),i.renderBufferDirect(q,null,Ft,ct,A,null),A.onAfterShadow(i,A,I,q,Ft,ct,null)}}let pt=A.children;for(let Ft=0,$=pt.length;Ft<$;Ft++)T(pt[Ft],I,q,P,E)}function R(A){A.target.removeEventListener("dispose",R);for(let q in h){let P=h[q],E=A.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function R2(i,t,e){let n=e.isWebGL2;function s(){let G=!1,Pt=new Fn,Zt=null,ie=new Fn(0,0,0,0);return{setMask:function(le){Zt!==le&&!G&&(i.colorMask(le,le,le,le),Zt=le)},setLocked:function(le){G=le},setClear:function(le,De,te,Ie,He){He===!0&&(le*=Ie,De*=Ie,te*=Ie),Pt.set(le,De,te,Ie),ie.equals(Pt)===!1&&(i.clearColor(le,De,te,Ie),ie.copy(Pt))},reset:function(){G=!1,Zt=null,ie.set(-1,0,0,0)}}}function r(){let G=!1,Pt=null,Zt=null,ie=null;return{setTest:function(le){le?je(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(le){Pt!==le&&!G&&(i.depthMask(le),Pt=le)},setFunc:function(le){if(Zt!==le){switch(le){case Jx:i.depthFunc(i.NEVER);break;case jx:i.depthFunc(i.ALWAYS);break;case Kx:i.depthFunc(i.LESS);break;case jc:i.depthFunc(i.LEQUAL);break;case Qx:i.depthFunc(i.EQUAL);break;case ty:i.depthFunc(i.GEQUAL);break;case ey:i.depthFunc(i.GREATER);break;case ny:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Zt=le}},setLocked:function(le){G=le},setClear:function(le){ie!==le&&(i.clearDepth(le),ie=le)},reset:function(){G=!1,Pt=null,Zt=null,ie=null}}}function a(){let G=!1,Pt=null,Zt=null,ie=null,le=null,De=null,te=null,Ie=null,He=null;return{setTest:function(Fe){G||(Fe?je(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Fe){Pt!==Fe&&!G&&(i.stencilMask(Fe),Pt=Fe)},setFunc:function(Fe,sn,mn){(Zt!==Fe||ie!==sn||le!==mn)&&(i.stencilFunc(Fe,sn,mn),Zt=Fe,ie=sn,le=mn)},setOp:function(Fe,sn,mn){(De!==Fe||te!==sn||Ie!==mn)&&(i.stencilOp(Fe,sn,mn),De=Fe,te=sn,Ie=mn)},setLocked:function(Fe){G=Fe},setClear:function(Fe){He!==Fe&&(i.clearStencil(Fe),He=Fe)},reset:function(){G=!1,Pt=null,Zt=null,ie=null,le=null,De=null,te=null,Ie=null,He=null}}}let o=new s,c=new r,h=new a,u=new WeakMap,d=new WeakMap,p={},m={},y=new WeakMap,v=[],f=null,x=!1,C=null,M=null,T=null,R=null,A=null,I=null,q=null,P=new un(0,0,0),E=0,at=!1,pt=null,Ft=null,$=null,ct=null,et=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),vt=!1,Dt=0,Ct=i.getParameter(i.VERSION);Ct.indexOf("WebGL")!==-1?(Dt=parseFloat(/^WebGL (\d)/.exec(Ct)[1]),vt=Dt>=1):Ct.indexOf("OpenGL ES")!==-1&&(Dt=parseFloat(/^OpenGL ES (\d)/.exec(Ct)[1]),vt=Dt>=2);let Kt=null,me={},Rt=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),he=new Fn().fromArray(Rt),Me=new Fn().fromArray(oe);function Te(G,Pt,Zt,ie){let le=new Uint8Array(4),De=i.createTexture();i.bindTexture(G,De),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<Zt;te++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(Pt,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Pt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return De}let Ve={};Ve[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ve[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),je(i.DEPTH_TEST),c.setFunc(jc),Le(!1),O(pm),je(i.CULL_FACE),ne(eo);function je(G){p[G]!==!0&&(i.enable(G),p[G]=!0)}function Pe(G){p[G]!==!1&&(i.disable(G),p[G]=!1)}function Ye(G,Pt){return m[G]!==Pt?(i.bindFramebuffer(G,Pt),m[G]=Pt,n&&(G===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Pt),G===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Pt)),!0):!1}function tt(G,Pt){let Zt=v,ie=!1;if(G)if(Zt=y.get(Pt),Zt===void 0&&(Zt=[],y.set(Pt,Zt)),G.isWebGLMultipleRenderTargets){let le=G.texture;if(Zt.length!==le.length||Zt[0]!==i.COLOR_ATTACHMENT0){for(let De=0,te=le.length;De<te;De++)Zt[De]=i.COLOR_ATTACHMENT0+De;Zt.length=le.length,ie=!0}}else Zt[0]!==i.COLOR_ATTACHMENT0&&(Zt[0]=i.COLOR_ATTACHMENT0,ie=!0);else Zt[0]!==i.BACK&&(Zt[0]=i.BACK,ie=!0);ie&&(e.isWebGL2?i.drawBuffers(Zt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Zt))}function Se(G){return f!==G?(i.useProgram(G),f=G,!0):!1}let ee={[Ao]:i.FUNC_ADD,[Nx]:i.FUNC_SUBTRACT,[Ox]:i.FUNC_REVERSE_SUBTRACT};if(n)ee[ym]=i.MIN,ee[_m]=i.MAX;else{let G=t.get("EXT_blend_minmax");G!==null&&(ee[ym]=G.MIN_EXT,ee[_m]=G.MAX_EXT)}let Et={[Fx]:i.ZERO,[Bx]:i.ONE,[zx]:i.SRC_COLOR,[Lf]:i.SRC_ALPHA,[Xx]:i.SRC_ALPHA_SATURATE,[Gx]:i.DST_COLOR,[Hx]:i.DST_ALPHA,[kx]:i.ONE_MINUS_SRC_COLOR,[If]:i.ONE_MINUS_SRC_ALPHA,[Wx]:i.ONE_MINUS_DST_COLOR,[Vx]:i.ONE_MINUS_DST_ALPHA,[qx]:i.CONSTANT_COLOR,[Yx]:i.ONE_MINUS_CONSTANT_COLOR,[$x]:i.CONSTANT_ALPHA,[Zx]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(G,Pt,Zt,ie,le,De,te,Ie,He,Fe){if(G===eo){x===!0&&(Pe(i.BLEND),x=!1);return}if(x===!1&&(je(i.BLEND),x=!0),G!==Ux){if(G!==C||Fe!==at){if((M!==Ao||A!==Ao)&&(i.blendEquation(i.FUNC_ADD),M=Ao,A=Ao),Fe)switch(G){case Ca:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mm:i.blendFunc(i.ONE,i.ONE);break;case gm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ca:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}T=null,R=null,I=null,q=null,P.set(0,0,0),E=0,C=G,at=Fe}return}le=le||Pt,De=De||Zt,te=te||ie,(Pt!==M||le!==A)&&(i.blendEquationSeparate(ee[Pt],ee[le]),M=Pt,A=le),(Zt!==T||ie!==R||De!==I||te!==q)&&(i.blendFuncSeparate(Et[Zt],Et[ie],Et[De],Et[te]),T=Zt,R=ie,I=De,q=te),(Ie.equals(P)===!1||He!==E)&&(i.blendColor(Ie.r,Ie.g,Ie.b,He),P.copy(Ie),E=He),C=G,at=!1}function ze(G,Pt){G.side===pn?Pe(i.CULL_FACE):je(i.CULL_FACE);let Zt=G.side===ys;Pt&&(Zt=!Zt),Le(Zt),G.blending===Ca&&G.transparent===!1?ne(eo):ne(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),o.setMask(G.colorWrite);let ie=G.stencilWrite;h.setTest(ie),ie&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),gt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?je(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(G){pt!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),pt=G)}function O(G){G!==Ix?(je(i.CULL_FACE),G!==Ft&&(G===pm?i.cullFace(i.BACK):G===Dx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),Ft=G}function U(G){G!==$&&(vt&&i.lineWidth(G),$=G)}function gt(G,Pt,Zt){G?(je(i.POLYGON_OFFSET_FILL),(ct!==Pt||et!==Zt)&&(i.polygonOffset(Pt,Zt),ct=Pt,et=Zt)):Pe(i.POLYGON_OFFSET_FILL)}function ge(G){G?je(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function ye(G){G===void 0&&(G=i.TEXTURE0+ht-1),Kt!==G&&(i.activeTexture(G),Kt=G)}function fe(G,Pt,Zt){Zt===void 0&&(Kt===null?Zt=i.TEXTURE0+ht-1:Zt=Kt);let ie=me[Zt];ie===void 0&&(ie={type:void 0,texture:void 0},me[Zt]=ie),(ie.type!==G||ie.texture!==Pt)&&(Kt!==Zt&&(i.activeTexture(Zt),Kt=Zt),i.bindTexture(G,Pt||Ve[G]),ie.type=G,ie.texture=Pt)}function qe(){let G=me[Kt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ln(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gn(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(G){he.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),he.copy(G))}function jt(G){Me.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Me.copy(G))}function de(G,Pt){let Zt=d.get(Pt);Zt===void 0&&(Zt=new WeakMap,d.set(Pt,Zt));let ie=Zt.get(G);ie===void 0&&(ie=i.getUniformBlockIndex(Pt,G.name),Zt.set(G,ie))}function Jt(G,Pt){let ie=d.get(Pt).get(G);u.get(Pt)!==ie&&(i.uniformBlockBinding(Pt,ie,G.__bindingPointIndex),u.set(Pt,ie))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Kt=null,me={},m={},y=new WeakMap,v=[],f=null,x=!1,C=null,M=null,T=null,R=null,A=null,I=null,q=null,P=new un(0,0,0),E=0,at=!1,pt=null,Ft=null,$=null,ct=null,et=null,he.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:je,disable:Pe,bindFramebuffer:Ye,drawBuffers:tt,useProgram:Se,setBlending:ne,setMaterial:ze,setFlipSided:Le,setCullFace:O,setLineWidth:U,setPolygonOffset:gt,setScissorTest:ge,activeTexture:ye,bindTexture:fe,unbindTexture:qe,compressedTexImage2D:Re,compressedTexImage3D:re,texImage2D:be,texImage3D:it,updateUBOMapping:de,uniformBlockBinding:Jt,texStorage2D:Q,texStorage3D:kt,texSubImage2D:ke,texSubImage3D:ln,compressedTexSubImage2D:ue,compressedTexSubImage3D:gn,scissor:xt,viewport:jt,reset:ut}}function C2(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,U){return m?new OffscreenCanvas(O,U):rh("canvas")}function v(O,U,gt,ge){let ye=1;if((O.width>ge||O.height>ge)&&(ye=ge/Math.max(O.width,O.height)),ye<1||U===!0)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap){let fe=U?sh:Math.floor,qe=fe(ye*O.width),Re=fe(ye*O.height);d===void 0&&(d=y(qe,Re));let re=gt?y(qe,Re):d;return re.width=qe,re.height=Re,re.getContext("2d").drawImage(O,0,0,qe,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+qe+"x"+Re+")."),re}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),O;return O}function f(O){return Bf(O.width)&&Bf(O.height)}function x(O){return o?!1:O.wrapS!==js||O.wrapT!==js||O.minFilter!==Ai&&O.minFilter!==xs}function C(O,U){return O.generateMipmaps&&U&&O.minFilter!==Ai&&O.minFilter!==xs}function M(O){i.generateMipmap(O)}function T(O,U,gt,ge,ye=!1){if(o===!1)return U;if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let fe=U;if(U===i.RED&&(gt===i.FLOAT&&(fe=i.R32F),gt===i.HALF_FLOAT&&(fe=i.R16F),gt===i.UNSIGNED_BYTE&&(fe=i.R8)),U===i.RED_INTEGER&&(gt===i.UNSIGNED_BYTE&&(fe=i.R8UI),gt===i.UNSIGNED_SHORT&&(fe=i.R16UI),gt===i.UNSIGNED_INT&&(fe=i.R32UI),gt===i.BYTE&&(fe=i.R8I),gt===i.SHORT&&(fe=i.R16I),gt===i.INT&&(fe=i.R32I)),U===i.RG&&(gt===i.FLOAT&&(fe=i.RG32F),gt===i.HALF_FLOAT&&(fe=i.RG16F),gt===i.UNSIGNED_BYTE&&(fe=i.RG8)),U===i.RGBA){let qe=ye?th:Vn.getTransfer(ge);gt===i.FLOAT&&(fe=i.RGBA32F),gt===i.HALF_FLOAT&&(fe=i.RGBA16F),gt===i.UNSIGNED_BYTE&&(fe=qe===ri?i.SRGB8_ALPHA8:i.RGBA8),gt===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),gt===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&t.get("EXT_color_buffer_float"),fe}function R(O,U,gt){return C(O,gt)===!0||O.isFramebufferTexture&&O.minFilter!==Ai&&O.minFilter!==xs?Math.log2(Math.max(U.width,U.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?U.mipmaps.length:1}function A(O){return O===Ai||O===vm||O===Ju?i.NEAREST:i.LINEAR}function I(O){let U=O.target;U.removeEventListener("dispose",I),P(U),U.isVideoTexture&&u.delete(U)}function q(O){let U=O.target;U.removeEventListener("dispose",q),at(U)}function P(O){let U=n.get(O);if(U.__webglInit===void 0)return;let gt=O.source,ge=p.get(gt);if(ge){let ye=ge[U.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&E(O),Object.keys(ge).length===0&&p.delete(gt)}n.remove(O)}function E(O){let U=n.get(O);i.deleteTexture(U.__webglTexture);let gt=O.source,ge=p.get(gt);delete ge[U.__cacheKey],a.memory.textures--}function at(O){let U=O.texture,gt=n.get(O),ge=n.get(U);if(ge.__webglTexture!==void 0&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(gt.__webglFramebuffer[ye]))for(let fe=0;fe<gt.__webglFramebuffer[ye].length;fe++)i.deleteFramebuffer(gt.__webglFramebuffer[ye][fe]);else i.deleteFramebuffer(gt.__webglFramebuffer[ye]);gt.__webglDepthbuffer&&i.deleteRenderbuffer(gt.__webglDepthbuffer[ye])}else{if(Array.isArray(gt.__webglFramebuffer))for(let ye=0;ye<gt.__webglFramebuffer.length;ye++)i.deleteFramebuffer(gt.__webglFramebuffer[ye]);else i.deleteFramebuffer(gt.__webglFramebuffer);if(gt.__webglDepthbuffer&&i.deleteRenderbuffer(gt.__webglDepthbuffer),gt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(gt.__webglMultisampledFramebuffer),gt.__webglColorRenderbuffer)for(let ye=0;ye<gt.__webglColorRenderbuffer.length;ye++)gt.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(gt.__webglColorRenderbuffer[ye]);gt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(gt.__webglDepthRenderbuffer)}if(O.isWebGLMultipleRenderTargets)for(let ye=0,fe=U.length;ye<fe;ye++){let qe=n.get(U[ye]);qe.__webglTexture&&(i.deleteTexture(qe.__webglTexture),a.memory.textures--),n.remove(U[ye])}n.remove(U),n.remove(O)}let pt=0;function Ft(){pt=0}function $(){let O=pt;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),pt+=1,O}function ct(O){let U=[];return U.push(O.wrapS),U.push(O.wrapT),U.push(O.wrapR||0),U.push(O.magFilter),U.push(O.minFilter),U.push(O.anisotropy),U.push(O.internalFormat),U.push(O.format),U.push(O.type),U.push(O.generateMipmaps),U.push(O.premultiplyAlpha),U.push(O.flipY),U.push(O.unpackAlignment),U.push(O.colorSpace),U.join()}function et(O,U){let gt=n.get(O);if(O.isVideoTexture&&ze(O),O.isRenderTargetTexture===!1&&O.version>0&&gt.__version!==O.version){let ge=O.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{he(gt,O,U);return}}e.bindTexture(i.TEXTURE_2D,gt.__webglTexture,i.TEXTURE0+U)}function ht(O,U){let gt=n.get(O);if(O.version>0&&gt.__version!==O.version){he(gt,O,U);return}e.bindTexture(i.TEXTURE_2D_ARRAY,gt.__webglTexture,i.TEXTURE0+U)}function vt(O,U){let gt=n.get(O);if(O.version>0&&gt.__version!==O.version){he(gt,O,U);return}e.bindTexture(i.TEXTURE_3D,gt.__webglTexture,i.TEXTURE0+U)}function Dt(O,U){let gt=n.get(O);if(O.version>0&&gt.__version!==O.version){Me(gt,O,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture,i.TEXTURE0+U)}let Ct={[ro]:i.REPEAT,[js]:i.CLAMP_TO_EDGE,[Nf]:i.MIRRORED_REPEAT},Kt={[Ai]:i.NEAREST,[vm]:i.NEAREST_MIPMAP_NEAREST,[Ju]:i.NEAREST_MIPMAP_LINEAR,[xs]:i.LINEAR,[hy]:i.LINEAR_MIPMAP_NEAREST,[Rl]:i.LINEAR_MIPMAP_LINEAR},me={[by]:i.NEVER,[Ry]:i.ALWAYS,[Sy]:i.LESS,[ag]:i.LEQUAL,[Ey]:i.EQUAL,[Ay]:i.GEQUAL,[wy]:i.GREATER,[Ty]:i.NOTEQUAL};function Rt(O,U,gt){if(gt?(i.texParameteri(O,i.TEXTURE_WRAP_S,Ct[U.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Ct[U.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Ct[U.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Kt[U.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Kt[U.minFilter])):(i.texParameteri(O,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(O,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(U.wrapS!==js||U.wrapT!==js)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(O,i.TEXTURE_MAG_FILTER,A(U.magFilter)),i.texParameteri(O,i.TEXTURE_MIN_FILTER,A(U.minFilter)),U.minFilter!==Ai&&U.minFilter!==xs&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),U.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,me[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ge=t.get("EXT_texture_filter_anisotropic");if(U.magFilter===Ai||U.minFilter!==Ju&&U.minFilter!==Rl||U.type===to&&t.has("OES_texture_float_linear")===!1||o===!1&&U.type===Cl&&t.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||n.get(U).__currentAnisotropy)&&(i.texParameterf(O,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy)}}function oe(O,U){let gt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,U.addEventListener("dispose",I));let ge=U.source,ye=p.get(ge);ye===void 0&&(ye={},p.set(ge,ye));let fe=ct(U);if(fe!==O.__cacheKey){ye[fe]===void 0&&(ye[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,gt=!0),ye[fe].usedTimes++;let qe=ye[O.__cacheKey];qe!==void 0&&(ye[O.__cacheKey].usedTimes--,qe.usedTimes===0&&E(U)),O.__cacheKey=fe,O.__webglTexture=ye[fe].texture}return gt}function he(O,U,gt){let ge=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ge=i.TEXTURE_3D);let ye=oe(O,U),fe=U.source;e.bindTexture(ge,O.__webglTexture,i.TEXTURE0+gt);let qe=n.get(fe);if(fe.version!==qe.__version||ye===!0){e.activeTexture(i.TEXTURE0+gt);let Re=Vn.getPrimaries(Vn.workingColorSpace),re=U.colorSpace===Hs?null:Vn.getPrimaries(U.colorSpace),ke=U.colorSpace===Hs||Re===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ln=x(U)&&f(U.image)===!1,ue=v(U.image,ln,!1,s.maxTextureSize);ue=Le(U,ue);let gn=f(ue)||o,Q=r.convert(U.format,U.colorSpace),kt=r.convert(U.type),be=T(U.internalFormat,Q,kt,U.colorSpace,U.isVideoTexture);Rt(ge,U,gn);let it,xt=U.mipmaps,jt=o&&U.isVideoTexture!==!0&&be!==rg,de=qe.__version===void 0||ye===!0,Jt=R(U,ue,gn);if(U.isDepthTexture)be=i.DEPTH_COMPONENT,o?U.type===to?be=i.DEPTH_COMPONENT32F:U.type===Qr?be=i.DEPTH_COMPONENT24:U.type===Co?be=i.DEPTH24_STENCIL8:be=i.DEPTH_COMPONENT16:U.type===to&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===Po&&be===i.DEPTH_COMPONENT&&U.type!==Ed&&U.type!==Qr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=Qr,kt=r.convert(U.type)),U.format===Ua&&be===i.DEPTH_COMPONENT&&(be=i.DEPTH_STENCIL,U.type!==Co&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=Co,kt=r.convert(U.type))),de&&(jt?e.texStorage2D(i.TEXTURE_2D,1,be,ue.width,ue.height):e.texImage2D(i.TEXTURE_2D,0,be,ue.width,ue.height,0,Q,kt,null));else if(U.isDataTexture)if(xt.length>0&&gn){jt&&de&&e.texStorage2D(i.TEXTURE_2D,Jt,be,xt[0].width,xt[0].height);for(let ut=0,G=xt.length;ut<G;ut++)it=xt[ut],jt?e.texSubImage2D(i.TEXTURE_2D,ut,0,0,it.width,it.height,Q,kt,it.data):e.texImage2D(i.TEXTURE_2D,ut,be,it.width,it.height,0,Q,kt,it.data);U.generateMipmaps=!1}else jt?(de&&e.texStorage2D(i.TEXTURE_2D,Jt,be,ue.width,ue.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,Q,kt,ue.data)):e.texImage2D(i.TEXTURE_2D,0,be,ue.width,ue.height,0,Q,kt,ue.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){jt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,be,xt[0].width,xt[0].height,ue.depth);for(let ut=0,G=xt.length;ut<G;ut++)it=xt[ut],U.format!==Ks?Q!==null?jt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,ue.depth,Q,it.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,be,it.width,it.height,ue.depth,0,it.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,ue.depth,Q,kt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,be,it.width,it.height,ue.depth,0,Q,kt,it.data)}else{jt&&de&&e.texStorage2D(i.TEXTURE_2D,Jt,be,xt[0].width,xt[0].height);for(let ut=0,G=xt.length;ut<G;ut++)it=xt[ut],U.format!==Ks?Q!==null?jt?e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,it.width,it.height,Q,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,be,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?e.texSubImage2D(i.TEXTURE_2D,ut,0,0,it.width,it.height,Q,kt,it.data):e.texImage2D(i.TEXTURE_2D,ut,be,it.width,it.height,0,Q,kt,it.data)}else if(U.isDataArrayTexture)jt?(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Jt,be,ue.width,ue.height,ue.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Q,kt,ue.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ue.width,ue.height,ue.depth,0,Q,kt,ue.data);else if(U.isData3DTexture)jt?(de&&e.texStorage3D(i.TEXTURE_3D,Jt,be,ue.width,ue.height,ue.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Q,kt,ue.data)):e.texImage3D(i.TEXTURE_3D,0,be,ue.width,ue.height,ue.depth,0,Q,kt,ue.data);else if(U.isFramebufferTexture){if(de)if(jt)e.texStorage2D(i.TEXTURE_2D,Jt,be,ue.width,ue.height);else{let ut=ue.width,G=ue.height;for(let Pt=0;Pt<Jt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,be,ut,G,0,Q,kt,null),ut>>=1,G>>=1}}else if(xt.length>0&&gn){jt&&de&&e.texStorage2D(i.TEXTURE_2D,Jt,be,xt[0].width,xt[0].height);for(let ut=0,G=xt.length;ut<G;ut++)it=xt[ut],jt?e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Q,kt,it):e.texImage2D(i.TEXTURE_2D,ut,be,Q,kt,it);U.generateMipmaps=!1}else jt?(de&&e.texStorage2D(i.TEXTURE_2D,Jt,be,ue.width,ue.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,kt,ue)):e.texImage2D(i.TEXTURE_2D,0,be,Q,kt,ue);C(U,gn)&&M(ge),qe.__version=fe.version,U.onUpdate&&U.onUpdate(U)}O.__version=U.version}function Me(O,U,gt){if(U.image.length!==6)return;let ge=oe(O,U),ye=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+gt);let fe=n.get(ye);if(ye.version!==fe.__version||ge===!0){e.activeTexture(i.TEXTURE0+gt);let qe=Vn.getPrimaries(Vn.workingColorSpace),Re=U.colorSpace===Hs?null:Vn.getPrimaries(U.colorSpace),re=U.colorSpace===Hs||qe===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ke=U.isCompressedTexture||U.image[0].isCompressedTexture,ln=U.image[0]&&U.image[0].isDataTexture,ue=[];for(let ut=0;ut<6;ut++)!ke&&!ln?ue[ut]=v(U.image[ut],!1,!0,s.maxCubemapSize):ue[ut]=ln?U.image[ut].image:U.image[ut],ue[ut]=Le(U,ue[ut]);let gn=ue[0],Q=f(gn)||o,kt=r.convert(U.format,U.colorSpace),be=r.convert(U.type),it=T(U.internalFormat,kt,be,U.colorSpace),xt=o&&U.isVideoTexture!==!0,jt=fe.__version===void 0||ge===!0,de=R(U,gn,Q);Rt(i.TEXTURE_CUBE_MAP,U,Q);let Jt;if(ke){xt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,it,gn.width,gn.height);for(let ut=0;ut<6;ut++){Jt=ue[ut].mipmaps;for(let G=0;G<Jt.length;G++){let Pt=Jt[G];U.format!==Ks?kt!==null?xt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G,0,0,Pt.width,Pt.height,kt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G,it,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G,0,0,Pt.width,Pt.height,kt,be,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G,it,Pt.width,Pt.height,0,kt,be,Pt.data)}}}else{Jt=U.mipmaps,xt&&jt&&(Jt.length>0&&de++,e.texStorage2D(i.TEXTURE_CUBE_MAP,de,it,ue[0].width,ue[0].height));for(let ut=0;ut<6;ut++)if(ln){xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,ue[ut].width,ue[ut].height,kt,be,ue[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,it,ue[ut].width,ue[ut].height,0,kt,be,ue[ut].data);for(let G=0;G<Jt.length;G++){let Zt=Jt[G].image[ut].image;xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G+1,0,0,Zt.width,Zt.height,kt,be,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G+1,it,Zt.width,Zt.height,0,kt,be,Zt.data)}}else{xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,kt,be,ue[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,it,kt,be,ue[ut]);for(let G=0;G<Jt.length;G++){let Pt=Jt[G];xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G+1,0,0,kt,be,Pt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G+1,it,kt,be,Pt.image[ut])}}}C(U,Q)&&M(i.TEXTURE_CUBE_MAP),fe.__version=ye.version,U.onUpdate&&U.onUpdate(U)}O.__version=U.version}function Te(O,U,gt,ge,ye,fe){let qe=r.convert(gt.format,gt.colorSpace),Re=r.convert(gt.type),re=T(gt.internalFormat,qe,Re,gt.colorSpace);if(!n.get(U).__hasExternalTextures){let ln=Math.max(1,U.width>>fe),ue=Math.max(1,U.height>>fe);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?e.texImage3D(ye,fe,re,ln,ue,U.depth,0,qe,Re,null):e.texImage2D(ye,fe,re,ln,ue,0,qe,Re,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),ne(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ye,n.get(gt).__webglTexture,0,Et(U)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ye,n.get(gt).__webglTexture,fe),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(O,U,gt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),U.depthBuffer&&!U.stencilBuffer){let ge=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(gt||ne(U)){let ye=U.depthTexture;ye&&ye.isDepthTexture&&(ye.type===to?ge=i.DEPTH_COMPONENT32F:ye.type===Qr&&(ge=i.DEPTH_COMPONENT24));let fe=Et(U);ne(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,ge,U.width,U.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ge,U.width,U.height)}else i.renderbufferStorage(i.RENDERBUFFER,ge,U.width,U.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,O)}else if(U.depthBuffer&&U.stencilBuffer){let ge=Et(U);gt&&ne(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,i.DEPTH24_STENCIL8,U.width,U.height):ne(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,i.DEPTH24_STENCIL8,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,O)}else{let ge=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let ye=0;ye<ge.length;ye++){let fe=ge[ye],qe=r.convert(fe.format,fe.colorSpace),Re=r.convert(fe.type),re=T(fe.internalFormat,qe,Re,fe.colorSpace),ke=Et(U);gt&&ne(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,re,U.width,U.height):ne(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,re,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,re,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(O,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(U.depthTexture).__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),et(U.depthTexture,0);let ge=n.get(U.depthTexture).__webglTexture,ye=Et(U);if(U.depthTexture.format===Po)ne(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(U.depthTexture.format===Ua)ne(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Pe(O){let U=n.get(O),gt=O.isWebGLCubeRenderTarget===!0;if(O.depthTexture&&!U.__autoAllocateDepthBuffer){if(gt)throw new Error("target.depthTexture not supported in Cube render targets");je(U.__webglFramebuffer,O)}else if(gt){U.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[ge]),U.__webglDepthbuffer[ge]=i.createRenderbuffer(),Ve(U.__webglDepthbuffer[ge],O,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=i.createRenderbuffer(),Ve(U.__webglDepthbuffer,O,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(O,U,gt){let ge=n.get(O);U!==void 0&&Te(ge.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),gt!==void 0&&Pe(O)}function tt(O){let U=O.texture,gt=n.get(O),ge=n.get(U);O.addEventListener("dispose",q),O.isWebGLMultipleRenderTargets!==!0&&(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=U.version,a.memory.textures++);let ye=O.isWebGLCubeRenderTarget===!0,fe=O.isWebGLMultipleRenderTargets===!0,qe=f(O)||o;if(ye){gt.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(o&&U.mipmaps&&U.mipmaps.length>0){gt.__webglFramebuffer[Re]=[];for(let re=0;re<U.mipmaps.length;re++)gt.__webglFramebuffer[Re][re]=i.createFramebuffer()}else gt.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(o&&U.mipmaps&&U.mipmaps.length>0){gt.__webglFramebuffer=[];for(let Re=0;Re<U.mipmaps.length;Re++)gt.__webglFramebuffer[Re]=i.createFramebuffer()}else gt.__webglFramebuffer=i.createFramebuffer();if(fe)if(s.drawBuffers){let Re=O.texture;for(let re=0,ke=Re.length;re<ke;re++){let ln=n.get(Re[re]);ln.__webglTexture===void 0&&(ln.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&O.samples>0&&ne(O)===!1){let Re=fe?U:[U];gt.__webglMultisampledFramebuffer=i.createFramebuffer(),gt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer);for(let re=0;re<Re.length;re++){let ke=Re[re];gt.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,gt.__webglColorRenderbuffer[re]);let ln=r.convert(ke.format,ke.colorSpace),ue=r.convert(ke.type),gn=T(ke.internalFormat,ln,ue,ke.colorSpace,O.isXRRenderTarget===!0),Q=Et(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,gn,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,gt.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(gt.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(gt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){e.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,U,qe);for(let Re=0;Re<6;Re++)if(o&&U.mipmaps&&U.mipmaps.length>0)for(let re=0;re<U.mipmaps.length;re++)Te(gt.__webglFramebuffer[Re][re],O,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,re);else Te(gt.__webglFramebuffer[Re],O,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);C(U,qe)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(fe){let Re=O.texture;for(let re=0,ke=Re.length;re<ke;re++){let ln=Re[re],ue=n.get(ln);e.bindTexture(i.TEXTURE_2D,ue.__webglTexture),Rt(i.TEXTURE_2D,ln,qe),Te(gt.__webglFramebuffer,O,ln,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),C(ln,qe)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let Re=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(o?Re=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Re,ge.__webglTexture),Rt(Re,U,qe),o&&U.mipmaps&&U.mipmaps.length>0)for(let re=0;re<U.mipmaps.length;re++)Te(gt.__webglFramebuffer[re],O,U,i.COLOR_ATTACHMENT0,Re,re);else Te(gt.__webglFramebuffer,O,U,i.COLOR_ATTACHMENT0,Re,0);C(U,qe)&&M(Re),e.unbindTexture()}O.depthBuffer&&Pe(O)}function Se(O){let U=f(O)||o,gt=O.isWebGLMultipleRenderTargets===!0?O.texture:[O.texture];for(let ge=0,ye=gt.length;ge<ye;ge++){let fe=gt[ge];if(C(fe,U)){let qe=O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Re=n.get(fe).__webglTexture;e.bindTexture(qe,Re),M(qe),e.unbindTexture()}}}function ee(O){if(o&&O.samples>0&&ne(O)===!1){let U=O.isWebGLMultipleRenderTargets?O.texture:[O.texture],gt=O.width,ge=O.height,ye=i.COLOR_BUFFER_BIT,fe=[],qe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(O),re=O.isWebGLMultipleRenderTargets===!0;if(re)for(let ke=0;ke<U.length;ke++)e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ke=0;ke<U.length;ke++){fe.push(i.COLOR_ATTACHMENT0+ke),O.depthBuffer&&fe.push(qe);let ln=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(ln===!1&&(O.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),re&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ke]),ln===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[qe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[qe])),re){let ue=n.get(U[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,gt,ge,0,0,gt,ge,ye,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ke=0;ke<U.length;ke++){e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ke]);let ln=n.get(U[ke]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,ln,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function Et(O){return Math.min(s.maxSamples,O.samples)}function ne(O){let U=n.get(O);return o&&O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function ze(O){let U=a.render.frame;u.get(O)!==U&&(u.set(O,U),O.update())}function Le(O,U){let gt=O.colorSpace,ge=O.format,ye=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||O.format===Ff||gt!==Dr&&gt!==Hs&&(Vn.getTransfer(gt)===ri?o===!1?t.has("EXT_sRGB")===!0&&ge===Ks?(O.format=Ff,O.minFilter=xs,O.generateMipmaps=!1):U=oh.sRGBToLinear(U):(ge!==Ks||ye!==io)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",gt)),U}this.allocateTextureUnit=$,this.resetTextureUnits=Ft,this.setTexture2D=et,this.setTexture2DArray=ht,this.setTexture3D=vt,this.setTextureCube=Dt,this.rebindTextures=Ye,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ne}function P2(i,t,e){let n=e.isWebGL2;function s(r,a=Hs){let o,c=Vn.getTransfer(a);if(r===io)return i.UNSIGNED_BYTE;if(r===tg)return i.UNSIGNED_SHORT_4_4_4_4;if(r===eg)return i.UNSIGNED_SHORT_5_5_5_1;if(r===uy)return i.BYTE;if(r===fy)return i.SHORT;if(r===Ed)return i.UNSIGNED_SHORT;if(r===Q0)return i.INT;if(r===Qr)return i.UNSIGNED_INT;if(r===to)return i.FLOAT;if(r===Cl)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===dy)return i.ALPHA;if(r===Ks)return i.RGBA;if(r===py)return i.LUMINANCE;if(r===my)return i.LUMINANCE_ALPHA;if(r===Po)return i.DEPTH_COMPONENT;if(r===Ua)return i.DEPTH_STENCIL;if(r===Ff)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===gy)return i.RED;if(r===ng)return i.RED_INTEGER;if(r===xy)return i.RG;if(r===ig)return i.RG_INTEGER;if(r===sg)return i.RGBA_INTEGER;if(r===ju||r===Ku||r===Qu||r===tf)if(c===ri)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ju)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ku)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Qu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===tf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ju)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ku)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Qu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===tf)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Mm||r===bm||r===Sm||r===Em)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Mm)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Sm)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Em)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===rg)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===wm||r===Tm)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===wm)return c===ri?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Tm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Am||r===Rm||r===Cm||r===Pm||r===Lm||r===Im||r===Dm||r===Um||r===Nm||r===Om||r===Fm||r===Bm||r===zm||r===km)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Am)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Cm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Pm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Im)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Um)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Nm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Om)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zm)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===km)return c===ri?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ef||r===Hm||r===Vm)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ef)return c===ri?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hm)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vm)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yy||r===Gm||r===Wm||r===Xm)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ef)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Gm)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wm)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xm)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Co?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var jf=class extends Vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},An=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},L2={type:"move"},wl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,n),x=this._getHandJoint(h,v);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,y=.005;h.inputState.pinching&&p>m+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=m-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kf=class extends xr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,d=null,p=null,m=null,y=null,v=e.getContextAttributes(),f=null,x=null,C=[],M=[],T=new xe,R=null,A=new Vi;A.layers.enable(1),A.viewport=new Fn;let I=new Vi;I.layers.enable(2),I.viewport=new Fn;let q=[A,I],P=new jf;P.layers.enable(1),P.layers.enable(2);let E=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Rt){let oe=C[Rt];return oe===void 0&&(oe=new wl,C[Rt]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Rt){let oe=C[Rt];return oe===void 0&&(oe=new wl,C[Rt]=oe),oe.getGripSpace()},this.getHand=function(Rt){let oe=C[Rt];return oe===void 0&&(oe=new wl,C[Rt]=oe),oe.getHandSpace()};function pt(Rt){let oe=M.indexOf(Rt.inputSource);if(oe===-1)return;let he=C[oe];he!==void 0&&(he.update(Rt.inputSource,Rt.frame,h||a),he.dispatchEvent({type:Rt.type,data:Rt.inputSource}))}function Ft(){s.removeEventListener("select",pt),s.removeEventListener("selectstart",pt),s.removeEventListener("selectend",pt),s.removeEventListener("squeeze",pt),s.removeEventListener("squeezestart",pt),s.removeEventListener("squeezeend",pt),s.removeEventListener("end",Ft),s.removeEventListener("inputsourceschange",$);for(let Rt=0;Rt<C.length;Rt++){let oe=M[Rt];oe!==null&&(M[Rt]=null,C[Rt].disconnect(oe))}E=null,at=null,t.setRenderTarget(f),m=null,p=null,d=null,s=null,x=null,me.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Rt){r=Rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Rt){o=Rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Rt){h=Rt},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Rt){if(s=Rt,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",pt),s.addEventListener("selectstart",pt),s.addEventListener("selectend",pt),s.addEventListener("squeeze",pt),s.addEventListener("squeezestart",pt),s.addEventListener("squeezeend",pt),s.addEventListener("end",Ft),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let oe={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,oe),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Ur(m.framebufferWidth,m.framebufferHeight,{format:Ks,type:io,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,he=null,Me=null;v.depth&&(Me=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,oe=v.stencil?Ua:Po,he=v.stencil?Co:Qr);let Te={colorFormat:e.RGBA8,depthFormat:Me,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(Te),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new Ur(p.textureWidth,p.textureHeight,{format:Ks,type:io,depthTexture:new gh(p.textureWidth,p.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let Ve=t.properties.get(x);Ve.__ignoreDepthValues=p.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function $(Rt){for(let oe=0;oe<Rt.removed.length;oe++){let he=Rt.removed[oe],Me=M.indexOf(he);Me>=0&&(M[Me]=null,C[Me].disconnect(he))}for(let oe=0;oe<Rt.added.length;oe++){let he=Rt.added[oe],Me=M.indexOf(he);if(Me===-1){for(let Ve=0;Ve<C.length;Ve++)if(Ve>=M.length){M.push(he),Me=Ve;break}else if(M[Ve]===null){M[Ve]=he,Me=Ve;break}if(Me===-1)break}let Te=C[Me];Te&&Te.connect(he)}}let ct=new V,et=new V;function ht(Rt,oe,he){ct.setFromMatrixPosition(oe.matrixWorld),et.setFromMatrixPosition(he.matrixWorld);let Me=ct.distanceTo(et),Te=oe.projectionMatrix.elements,Ve=he.projectionMatrix.elements,je=Te[14]/(Te[10]-1),Pe=Te[14]/(Te[10]+1),Ye=(Te[9]+1)/Te[5],tt=(Te[9]-1)/Te[5],Se=(Te[8]-1)/Te[0],ee=(Ve[8]+1)/Ve[0],Et=je*Se,ne=je*ee,ze=Me/(-Se+ee),Le=ze*-Se;oe.matrixWorld.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.translateX(Le),Rt.translateZ(ze),Rt.matrixWorld.compose(Rt.position,Rt.quaternion,Rt.scale),Rt.matrixWorldInverse.copy(Rt.matrixWorld).invert();let O=je+ze,U=Pe+ze,gt=Et-Le,ge=ne+(Me-Le),ye=Ye*Pe/U*O,fe=tt*Pe/U*O;Rt.projectionMatrix.makePerspective(gt,ge,ye,fe,O,U),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert()}function vt(Rt,oe){oe===null?Rt.matrixWorld.copy(Rt.matrix):Rt.matrixWorld.multiplyMatrices(oe.matrixWorld,Rt.matrix),Rt.matrixWorldInverse.copy(Rt.matrixWorld).invert()}this.updateCamera=function(Rt){if(s===null)return;P.near=I.near=A.near=Rt.near,P.far=I.far=A.far=Rt.far,(E!==P.near||at!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,at=P.far);let oe=Rt.parent,he=P.cameras;vt(P,oe);for(let Me=0;Me<he.length;Me++)vt(he[Me],oe);he.length===2?ht(P,A,I):P.projectionMatrix.copy(A.projectionMatrix),Dt(Rt,P,oe)};function Dt(Rt,oe,he){he===null?Rt.matrix.copy(oe.matrixWorld):(Rt.matrix.copy(he.matrixWorld),Rt.matrix.invert(),Rt.matrix.multiply(oe.matrixWorld)),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.updateMatrixWorld(!0),Rt.projectionMatrix.copy(oe.projectionMatrix),Rt.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Rt.isPerspectiveCamera&&(Rt.fov=Pl*2*Math.atan(1/Rt.projectionMatrix.elements[5]),Rt.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(Rt){c=Rt,p!==null&&(p.fixedFoveation=Rt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Rt)};let Ct=null;function Kt(Rt,oe){if(u=oe.getViewerPose(h||a),y=oe,u!==null){let he=u.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let Me=!1;he.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let Te=0;Te<he.length;Te++){let Ve=he[Te],je=null;if(m!==null)je=m.getViewport(Ve);else{let Ye=d.getViewSubImage(p,Ve);je=Ye.viewport,Te===0&&(t.setRenderTargetTextures(x,Ye.colorTexture,p.ignoreDepthValues?void 0:Ye.depthStencilTexture),t.setRenderTarget(x))}let Pe=q[Te];Pe===void 0&&(Pe=new Vi,Pe.layers.enable(Te),Pe.viewport=new Fn,q[Te]=Pe),Pe.matrix.fromArray(Ve.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ve.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(je.x,je.y,je.width,je.height),Te===0&&(P.matrix.copy(Pe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(Pe)}}for(let he=0;he<C.length;he++){let Me=M[he],Te=C[he];Me!==null&&Te!==void 0&&Te.update(Me,oe,h||a)}Ct&&Ct(Rt,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),y=null}let me=new ug;me.setAnimationLoop(Kt),this.setAnimationLoop=function(Rt){Ct=Rt},this.dispose=function(){}}};function I2(i,t){function e(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function n(f,x){x.color.getRGB(f.fogColor.value,hg(i)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function s(f,x,C,M,T){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(f,x):x.isMeshToonMaterial?(r(f,x),d(f,x)):x.isMeshPhongMaterial?(r(f,x),u(f,x)):x.isMeshStandardMaterial?(r(f,x),p(f,x),x.isMeshPhysicalMaterial&&m(f,x,T)):x.isMeshMatcapMaterial?(r(f,x),y(f,x)):x.isMeshDepthMaterial?r(f,x):x.isMeshDistanceMaterial?(r(f,x),v(f,x)):x.isMeshNormalMaterial?r(f,x):x.isLineBasicMaterial?(a(f,x),x.isLineDashedMaterial&&o(f,x)):x.isPointsMaterial?c(f,x,C,M):x.isSpriteMaterial?h(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,e(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===ys&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,e(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===ys&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,e(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,e(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);let C=t.get(x).envMap;if(C&&(f.envMap.value=C,f.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap){f.lightMap.value=x.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=x.lightMapIntensity*M,e(x.lightMap,f.lightMapTransform)}x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,f.aoMapTransform))}function a(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform))}function o(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function c(f,x,C,M){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*C,f.scale.value=M*.5,x.map&&(f.map.value=x.map,e(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function h(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function u(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function d(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function p(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,f.roughnessMapTransform)),t.get(x).envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function m(f,x,C){f.ior.value=x.ior,x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ys&&f.clearcoatNormalScale.value.negate())),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=C.texture,f.transmissionSamplerSize.value.set(C.width,C.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,f.specularIntensityMapTransform))}function y(f,x){x.matcap&&(f.matcap.value=x.matcap)}function v(f,x){let C=t.get(x).light;f.referencePosition.value.setFromMatrixPosition(C.matrixWorld),f.nearDistance.value=C.shadow.camera.near,f.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D2(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(C,M){let T=M.program;n.uniformBlockBinding(C,T)}function h(C,M){let T=s[C.id];T===void 0&&(y(C),T=u(C),s[C.id]=T,C.addEventListener("dispose",f));let R=M.program;n.updateUBOMapping(C,R);let A=t.render.frame;r[C.id]!==A&&(p(C),r[C.id]=A)}function u(C){let M=d();C.__bindingPointIndex=M;let T=i.createBuffer(),R=C.__size,A=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,T),T}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){let M=s[C.id],T=C.uniforms,R=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,I=T.length;A<I;A++){let q=Array.isArray(T[A])?T[A]:[T[A]];for(let P=0,E=q.length;P<E;P++){let at=q[P];if(m(at,A,P,R)===!0){let pt=at.__offset,Ft=Array.isArray(at.value)?at.value:[at.value],$=0;for(let ct=0;ct<Ft.length;ct++){let et=Ft[ct],ht=v(et);typeof et=="number"||typeof et=="boolean"?(at.__data[0]=et,i.bufferSubData(i.UNIFORM_BUFFER,pt+$,at.__data)):et.isMatrix3?(at.__data[0]=et.elements[0],at.__data[1]=et.elements[1],at.__data[2]=et.elements[2],at.__data[3]=0,at.__data[4]=et.elements[3],at.__data[5]=et.elements[4],at.__data[6]=et.elements[5],at.__data[7]=0,at.__data[8]=et.elements[6],at.__data[9]=et.elements[7],at.__data[10]=et.elements[8],at.__data[11]=0):(et.toArray(at.__data,$),$+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,pt,at.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(C,M,T,R){let A=C.value,I=M+"_"+T;if(R[I]===void 0)return typeof A=="number"||typeof A=="boolean"?R[I]=A:R[I]=A.clone(),!0;{let q=R[I];if(typeof A=="number"||typeof A=="boolean"){if(q!==A)return R[I]=A,!0}else if(q.equals(A)===!1)return q.copy(A),!0}return!1}function y(C){let M=C.uniforms,T=0,R=16;for(let I=0,q=M.length;I<q;I++){let P=Array.isArray(M[I])?M[I]:[M[I]];for(let E=0,at=P.length;E<at;E++){let pt=P[E],Ft=Array.isArray(pt.value)?pt.value:[pt.value];for(let $=0,ct=Ft.length;$<ct;$++){let et=Ft[$],ht=v(et),vt=T%R;vt!==0&&R-vt<ht.boundary&&(T+=R-vt),pt.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),pt.__offset=T,T+=ht.storage}}}let A=T%R;return A>0&&(T+=R-A),C.__size=T,C.__cache={},this}function v(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function f(C){let M=C.target;M.removeEventListener("dispose",f);let T=a.indexOf(M.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:c,update:h,dispose:x}}var Dl=class{constructor(t={}){let{canvas:e=Gy(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;let m=new Uint32Array(4),y=new Int32Array(4),v=null,f=null,x=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=On,this._useLegacyLights=!1,this.toneMapping=no,this.toneMappingExposure=1;let M=this,T=!1,R=0,A=0,I=null,q=-1,P=null,E=new Fn,at=new Fn,pt=null,Ft=new un(0),$=0,ct=e.width,et=e.height,ht=1,vt=null,Dt=null,Ct=new Fn(0,0,ct,et),Kt=new Fn(0,0,ct,et),me=!1,Rt=new Il,oe=!1,he=!1,Me=null,Te=new Dn,Ve=new xe,je=new V,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ye(){return I===null?ht:1}let tt=n;function Se(z,yt){for(let Ot=0;Ot<z.length;Ot++){let Ht=z[Ot],Ut=e.getContext(Ht,yt);if(Ut!==null)return Ut}return null}try{let z={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),tt===null){let yt=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&yt.shift(),tt=Se(yt,z),tt===null)throw Se(yt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&tt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),tt.getShaderPrecisionFormat===void 0&&(tt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let ee,Et,ne,ze,Le,O,U,gt,ge,ye,fe,qe,Re,re,ke,ln,ue,gn,Q,kt,be,it,xt,jt;function de(){ee=new KM(tt),Et=new qM(tt,ee,t),ee.init(Et),it=new P2(tt,ee,Et),ne=new R2(tt,ee,Et),ze=new eb(tt),Le=new g2,O=new C2(tt,ee,ne,Le,Et,it,ze),U=new $M(M),gt=new jM(M),ge=new c_(tt,Et),xt=new WM(tt,ee,ge,Et),ye=new QM(tt,ge,ze,xt),fe=new rb(tt,ye,ge,ze),Q=new sb(tt,Et,O),ln=new YM(Le),qe=new m2(M,U,gt,ee,Et,xt,ln),Re=new I2(M,Le),re=new y2,ke=new E2(ee,Et),gn=new GM(M,U,gt,ne,fe,p,c),ue=new A2(M,fe,Et),jt=new D2(tt,ze,Et,ne),kt=new XM(tt,ee,ze,Et),be=new tb(tt,ee,ze,Et),ze.programs=qe.programs,M.capabilities=Et,M.extensions=ee,M.properties=Le,M.renderLists=re,M.shadowMap=ue,M.state=ne,M.info=ze}de();let Jt=new Kf(M,tt);this.xr=Jt,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let z=ee.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=ee.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(z){z!==void 0&&(ht=z,this.setSize(ct,et,!1))},this.getSize=function(z){return z.set(ct,et)},this.setSize=function(z,yt,Ot=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ct=z,et=yt,e.width=Math.floor(z*ht),e.height=Math.floor(yt*ht),Ot===!0&&(e.style.width=z+"px",e.style.height=yt+"px"),this.setViewport(0,0,z,yt)},this.getDrawingBufferSize=function(z){return z.set(ct*ht,et*ht).floor()},this.setDrawingBufferSize=function(z,yt,Ot){ct=z,et=yt,ht=Ot,e.width=Math.floor(z*Ot),e.height=Math.floor(yt*Ot),this.setViewport(0,0,z,yt)},this.getCurrentViewport=function(z){return z.copy(E)},this.getViewport=function(z){return z.copy(Ct)},this.setViewport=function(z,yt,Ot,Ht){z.isVector4?Ct.set(z.x,z.y,z.z,z.w):Ct.set(z,yt,Ot,Ht),ne.viewport(E.copy(Ct).multiplyScalar(ht).floor())},this.getScissor=function(z){return z.copy(Kt)},this.setScissor=function(z,yt,Ot,Ht){z.isVector4?Kt.set(z.x,z.y,z.z,z.w):Kt.set(z,yt,Ot,Ht),ne.scissor(at.copy(Kt).multiplyScalar(ht).floor())},this.getScissorTest=function(){return me},this.setScissorTest=function(z){ne.setScissorTest(me=z)},this.setOpaqueSort=function(z){vt=z},this.setTransparentSort=function(z){Dt=z},this.getClearColor=function(z){return z.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor.apply(gn,arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha.apply(gn,arguments)},this.clear=function(z=!0,yt=!0,Ot=!0){let Ht=0;if(z){let Ut=!1;if(I!==null){let Ue=I.texture.format;Ut=Ue===sg||Ue===ig||Ue===ng}if(Ut){let Ue=I.texture.type,We=Ue===io||Ue===Qr||Ue===Ed||Ue===Co||Ue===tg||Ue===eg,rn=gn.getClearColor(),on=gn.getClearAlpha(),fn=rn.r,hn=rn.g,an=rn.b;We?(m[0]=fn,m[1]=hn,m[2]=an,m[3]=on,tt.clearBufferuiv(tt.COLOR,0,m)):(y[0]=fn,y[1]=hn,y[2]=an,y[3]=on,tt.clearBufferiv(tt.COLOR,0,y))}else Ht|=tt.COLOR_BUFFER_BIT}yt&&(Ht|=tt.DEPTH_BUFFER_BIT),Ot&&(Ht|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt.clear(Ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),re.dispose(),ke.dispose(),Le.dispose(),U.dispose(),gt.dispose(),fe.dispose(),xt.dispose(),jt.dispose(),qe.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",He),Jt.removeEventListener("sessionend",Fe),Me&&(Me.dispose(),Me=null),sn.stop()};function ut(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let z=ze.autoReset,yt=ue.enabled,Ot=ue.autoUpdate,Ht=ue.needsUpdate,Ut=ue.type;de(),ze.autoReset=z,ue.enabled=yt,ue.autoUpdate=Ot,ue.needsUpdate=Ht,ue.type=Ut}function Pt(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Zt(z){let yt=z.target;yt.removeEventListener("dispose",Zt),ie(yt)}function ie(z){le(z),Le.remove(z)}function le(z){let yt=Le.get(z).programs;yt!==void 0&&(yt.forEach(function(Ot){qe.releaseProgram(Ot)}),z.isShaderMaterial&&qe.releaseShaderCache(z))}this.renderBufferDirect=function(z,yt,Ot,Ht,Ut,Ue){yt===null&&(yt=Pe);let We=Ut.isMesh&&Ut.matrixWorld.determinant()<0,rn=Un(z,yt,Ot,Ht,Ut);ne.setMaterial(Ht,We);let on=Ot.index,fn=1;if(Ht.wireframe===!0){if(on=ye.getWireframeAttribute(Ot),on===void 0)return;fn=2}let hn=Ot.drawRange,an=Ot.attributes.position,kn=hn.start*fn,Si=(hn.start+hn.count)*fn;Ue!==null&&(kn=Math.max(kn,Ue.start*fn),Si=Math.min(Si,(Ue.start+Ue.count)*fn)),on!==null?(kn=Math.max(kn,0),Si=Math.min(Si,on.count)):an!=null&&(kn=Math.max(kn,0),Si=Math.min(Si,an.count));let ai=Si-kn;if(ai<0||ai===1/0)return;xt.setup(Ut,Ht,rn,Ot,on);let fs,ni=kt;if(on!==null&&(fs=ge.get(on),ni=be,ni.setIndex(fs)),Ut.isMesh)Ht.wireframe===!0?(ne.setLineWidth(Ht.wireframeLinewidth*Ye()),ni.setMode(tt.LINES)):ni.setMode(tt.TRIANGLES);else if(Ut.isLine){let yn=Ht.linewidth;yn===void 0&&(yn=1),ne.setLineWidth(yn*Ye()),Ut.isLineSegments?ni.setMode(tt.LINES):Ut.isLineLoop?ni.setMode(tt.LINE_LOOP):ni.setMode(tt.LINE_STRIP)}else Ut.isPoints?ni.setMode(tt.POINTS):Ut.isSprite&&ni.setMode(tt.TRIANGLES);if(Ut.isBatchedMesh)ni.renderMultiDraw(Ut._multiDrawStarts,Ut._multiDrawCounts,Ut._multiDrawCount);else if(Ut.isInstancedMesh)ni.renderInstances(kn,ai,Ut.count);else if(Ot.isInstancedBufferGeometry){let yn=Ot._maxInstanceCount!==void 0?Ot._maxInstanceCount:1/0,sr=Math.min(Ot.instanceCount,yn);ni.renderInstances(kn,ai,sr)}else ni.render(kn,ai)};function De(z,yt,Ot){z.transparent===!0&&z.side===pn&&z.forceSinglePass===!1?(z.side=ys,z.needsUpdate=!0,fi(z,yt,Ot),z.side=so,z.needsUpdate=!0,fi(z,yt,Ot),z.side=pn):fi(z,yt,Ot)}this.compile=function(z,yt,Ot=null){Ot===null&&(Ot=z),f=ke.get(Ot),f.init(),C.push(f),Ot.traverseVisible(function(Ut){Ut.isLight&&Ut.layers.test(yt.layers)&&(f.pushLight(Ut),Ut.castShadow&&f.pushShadow(Ut))}),z!==Ot&&z.traverseVisible(function(Ut){Ut.isLight&&Ut.layers.test(yt.layers)&&(f.pushLight(Ut),Ut.castShadow&&f.pushShadow(Ut))}),f.setupLights(M._useLegacyLights);let Ht=new Set;return z.traverse(function(Ut){let Ue=Ut.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let rn=Ue[We];De(rn,Ot,Ut),Ht.add(rn)}else De(Ue,Ot,Ut),Ht.add(Ue)}),C.pop(),f=null,Ht},this.compileAsync=function(z,yt,Ot=null){let Ht=this.compile(z,yt,Ot);return new Promise(Ut=>{function Ue(){if(Ht.forEach(function(We){Le.get(We).currentProgram.isReady()&&Ht.delete(We)}),Ht.size===0){Ut(z);return}setTimeout(Ue,10)}ee.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let te=null;function Ie(z){te&&te(z)}function He(){sn.stop()}function Fe(){sn.start()}let sn=new ug;sn.setAnimationLoop(Ie),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(z){te=z,Jt.setAnimationLoop(z),z===null?sn.stop():sn.start()},Jt.addEventListener("sessionstart",He),Jt.addEventListener("sessionend",Fe),this.render=function(z,yt){if(yt!==void 0&&yt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.parent===null&&yt.matrixWorldAutoUpdate===!0&&yt.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(yt),yt=Jt.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,yt,I),f=ke.get(z,C.length),f.init(),C.push(f),Te.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),Rt.setFromProjectionMatrix(Te),he=this.localClippingEnabled,oe=ln.init(this.clippingPlanes,he),v=re.get(z,x.length),v.init(),x.push(v),mn(z,yt,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(vt,Dt),this.info.render.frame++,oe===!0&&ln.beginShadows();let Ot=f.state.shadowsArray;if(ue.render(Ot,z,yt),oe===!0&&ln.endShadows(),this.info.autoReset===!0&&this.info.reset(),gn.render(v,z),f.setupLights(M._useLegacyLights),yt.isArrayCamera){let Ht=yt.cameras;for(let Ut=0,Ue=Ht.length;Ut<Ue;Ut++){let We=Ht[Ut];dn(v,z,We,We.viewport)}}else dn(v,z,yt);I!==null&&(O.updateMultisampleRenderTarget(I),O.updateRenderTargetMipmap(I)),z.isScene===!0&&z.onAfterRender(M,z,yt),xt.resetDefaultState(),q=-1,P=null,C.pop(),C.length>0?f=C[C.length-1]:f=null,x.pop(),x.length>0?v=x[x.length-1]:v=null};function mn(z,yt,Ot,Ht){if(z.visible===!1)return;if(z.layers.test(yt.layers)){if(z.isGroup)Ot=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(yt);else if(z.isLight)f.pushLight(z),z.castShadow&&f.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||Rt.intersectsSprite(z)){Ht&&je.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Te);let We=fe.update(z),rn=z.material;rn.visible&&v.push(z,We,rn,Ot,je.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||Rt.intersectsObject(z))){let We=fe.update(z),rn=z.material;if(Ht&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),je.copy(z.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),je.copy(We.boundingSphere.center)),je.applyMatrix4(z.matrixWorld).applyMatrix4(Te)),Array.isArray(rn)){let on=We.groups;for(let fn=0,hn=on.length;fn<hn;fn++){let an=on[fn],kn=rn[an.materialIndex];kn&&kn.visible&&v.push(z,We,kn,Ot,je.z,an)}}else rn.visible&&v.push(z,We,rn,Ot,je.z,null)}}let Ue=z.children;for(let We=0,rn=Ue.length;We<rn;We++)mn(Ue[We],yt,Ot,Ht)}function dn(z,yt,Ot,Ht){let Ut=z.opaque,Ue=z.transmissive,We=z.transparent;f.setupLightsView(Ot),oe===!0&&ln.setGlobalState(M.clippingPlanes,Ot),Ue.length>0&&Cn(Ut,Ue,yt,Ot),Ht&&ne.viewport(E.copy(Ht)),Ut.length>0&&Tn(Ut,yt,Ot),Ue.length>0&&Tn(Ue,yt,Ot),We.length>0&&Tn(We,yt,Ot),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Cn(z,yt,Ot,Ht){if((Ot.isScene===!0?Ot.overrideMaterial:null)!==null)return;let Ue=Et.isWebGL2;Me===null&&(Me=new Ur(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?Cl:io,minFilter:Rl,samples:Ue?4:0})),M.getDrawingBufferSize(Ve),Ue?Me.setSize(Ve.x,Ve.y):Me.setSize(sh(Ve.x),sh(Ve.y));let We=M.getRenderTarget();M.setRenderTarget(Me),M.getClearColor(Ft),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear();let rn=M.toneMapping;M.toneMapping=no,Tn(z,Ot,Ht),O.updateMultisampleRenderTarget(Me),O.updateRenderTargetMipmap(Me);let on=!1;for(let fn=0,hn=yt.length;fn<hn;fn++){let an=yt[fn],kn=an.object,Si=an.geometry,ai=an.material,fs=an.group;if(ai.side===pn&&kn.layers.test(Ht.layers)){let ni=ai.side;ai.side=ys,ai.needsUpdate=!0,Gn(kn,Ot,Ht,Si,ai,fs),ai.side=ni,ai.needsUpdate=!0,on=!0}}on===!0&&(O.updateMultisampleRenderTarget(Me),O.updateRenderTargetMipmap(Me)),M.setRenderTarget(We),M.setClearColor(Ft,$),M.toneMapping=rn}function Tn(z,yt,Ot){let Ht=yt.isScene===!0?yt.overrideMaterial:null;for(let Ut=0,Ue=z.length;Ut<Ue;Ut++){let We=z[Ut],rn=We.object,on=We.geometry,fn=Ht===null?We.material:Ht,hn=We.group;rn.layers.test(Ot.layers)&&Gn(rn,yt,Ot,on,fn,hn)}}function Gn(z,yt,Ot,Ht,Ut,Ue){z.onBeforeRender(M,yt,Ot,Ht,Ut,Ue),z.modelViewMatrix.multiplyMatrices(Ot.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Ut.onBeforeRender(M,yt,Ot,Ht,z,Ue),Ut.transparent===!0&&Ut.side===pn&&Ut.forceSinglePass===!1?(Ut.side=ys,Ut.needsUpdate=!0,M.renderBufferDirect(Ot,yt,Ht,Ut,z,Ue),Ut.side=so,Ut.needsUpdate=!0,M.renderBufferDirect(Ot,yt,Ht,Ut,z,Ue),Ut.side=pn):M.renderBufferDirect(Ot,yt,Ht,Ut,z,Ue),z.onAfterRender(M,yt,Ot,Ht,Ut,Ue)}function fi(z,yt,Ot){yt.isScene!==!0&&(yt=Pe);let Ht=Le.get(z),Ut=f.state.lights,Ue=f.state.shadowsArray,We=Ut.state.version,rn=qe.getParameters(z,Ut.state,Ue,yt,Ot),on=qe.getProgramCacheKey(rn),fn=Ht.programs;Ht.environment=z.isMeshStandardMaterial?yt.environment:null,Ht.fog=yt.fog,Ht.envMap=(z.isMeshStandardMaterial?gt:U).get(z.envMap||Ht.environment),fn===void 0&&(z.addEventListener("dispose",Zt),fn=new Map,Ht.programs=fn);let hn=fn.get(on);if(hn!==void 0){if(Ht.currentProgram===hn&&Ht.lightsStateVersion===We)return ss(z,rn),hn}else rn.uniforms=qe.getUniforms(z),z.onBuild(Ot,rn,M),z.onBeforeCompile(rn,M),hn=qe.acquireProgram(rn,on),fn.set(on,hn),Ht.uniforms=rn.uniforms;let an=Ht.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(an.clippingPlanes=ln.uniform),ss(z,rn),Ht.needsLights=$i(z),Ht.lightsStateVersion=We,Ht.needsLights&&(an.ambientLightColor.value=Ut.state.ambient,an.lightProbe.value=Ut.state.probe,an.directionalLights.value=Ut.state.directional,an.directionalLightShadows.value=Ut.state.directionalShadow,an.spotLights.value=Ut.state.spot,an.spotLightShadows.value=Ut.state.spotShadow,an.rectAreaLights.value=Ut.state.rectArea,an.ltc_1.value=Ut.state.rectAreaLTC1,an.ltc_2.value=Ut.state.rectAreaLTC2,an.pointLights.value=Ut.state.point,an.pointLightShadows.value=Ut.state.pointShadow,an.hemisphereLights.value=Ut.state.hemi,an.directionalShadowMap.value=Ut.state.directionalShadowMap,an.directionalShadowMatrix.value=Ut.state.directionalShadowMatrix,an.spotShadowMap.value=Ut.state.spotShadowMap,an.spotLightMatrix.value=Ut.state.spotLightMatrix,an.spotLightMap.value=Ut.state.spotLightMap,an.pointShadowMap.value=Ut.state.pointShadowMap,an.pointShadowMatrix.value=Ut.state.pointShadowMatrix),Ht.currentProgram=hn,Ht.uniformsList=null,hn}function is(z){if(z.uniformsList===null){let yt=z.currentProgram.getUniforms();z.uniformsList=La.seqWithValue(yt.seq,z.uniforms)}return z.uniformsList}function ss(z,yt){let Ot=Le.get(z);Ot.outputColorSpace=yt.outputColorSpace,Ot.batching=yt.batching,Ot.instancing=yt.instancing,Ot.instancingColor=yt.instancingColor,Ot.skinning=yt.skinning,Ot.morphTargets=yt.morphTargets,Ot.morphNormals=yt.morphNormals,Ot.morphColors=yt.morphColors,Ot.morphTargetsCount=yt.morphTargetsCount,Ot.numClippingPlanes=yt.numClippingPlanes,Ot.numIntersection=yt.numClipIntersection,Ot.vertexAlphas=yt.vertexAlphas,Ot.vertexTangents=yt.vertexTangents,Ot.toneMapping=yt.toneMapping}function Un(z,yt,Ot,Ht,Ut){yt.isScene!==!0&&(yt=Pe),O.resetTextureUnits();let Ue=yt.fog,We=Ht.isMeshStandardMaterial?yt.environment:null,rn=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Dr,on=(Ht.isMeshStandardMaterial?gt:U).get(Ht.envMap||We),fn=Ht.vertexColors===!0&&!!Ot.attributes.color&&Ot.attributes.color.itemSize===4,hn=!!Ot.attributes.tangent&&(!!Ht.normalMap||Ht.anisotropy>0),an=!!Ot.morphAttributes.position,kn=!!Ot.morphAttributes.normal,Si=!!Ot.morphAttributes.color,ai=no;Ht.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ai=M.toneMapping);let fs=Ot.morphAttributes.position||Ot.morphAttributes.normal||Ot.morphAttributes.color,ni=fs!==void 0?fs.length:0,yn=Le.get(Ht),sr=f.state.lights;if(oe===!0&&(he===!0||z!==P)){let di=z===P&&Ht.id===q;ln.setState(Ht,z,di)}let Wn=!1;Ht.version===yn.__version?(yn.needsLights&&yn.lightsStateVersion!==sr.state.version||yn.outputColorSpace!==rn||Ut.isBatchedMesh&&yn.batching===!1||!Ut.isBatchedMesh&&yn.batching===!0||Ut.isInstancedMesh&&yn.instancing===!1||!Ut.isInstancedMesh&&yn.instancing===!0||Ut.isSkinnedMesh&&yn.skinning===!1||!Ut.isSkinnedMesh&&yn.skinning===!0||Ut.isInstancedMesh&&yn.instancingColor===!0&&Ut.instanceColor===null||Ut.isInstancedMesh&&yn.instancingColor===!1&&Ut.instanceColor!==null||yn.envMap!==on||Ht.fog===!0&&yn.fog!==Ue||yn.numClippingPlanes!==void 0&&(yn.numClippingPlanes!==ln.numPlanes||yn.numIntersection!==ln.numIntersection)||yn.vertexAlphas!==fn||yn.vertexTangents!==hn||yn.morphTargets!==an||yn.morphNormals!==kn||yn.morphColors!==Si||yn.toneMapping!==ai||Et.isWebGL2===!0&&yn.morphTargetsCount!==ni)&&(Wn=!0):(Wn=!0,yn.__version=Ht.version);let ds=yn.currentProgram;Wn===!0&&(ds=fi(Ht,yt,Ut));let qo=!1,Gs=!1,qa=!1,Di=ds.getUniforms(),rr=yn.uniforms;if(ne.useProgram(ds.program)&&(qo=!0,Gs=!0,qa=!0),Ht.id!==q&&(q=Ht.id,Gs=!0),qo||P!==z){Di.setValue(tt,"projectionMatrix",z.projectionMatrix),Di.setValue(tt,"viewMatrix",z.matrixWorldInverse);let di=Di.map.cameraPosition;di!==void 0&&di.setValue(tt,je.setFromMatrixPosition(z.matrixWorld)),Et.logarithmicDepthBuffer&&Di.setValue(tt,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Ht.isMeshPhongMaterial||Ht.isMeshToonMaterial||Ht.isMeshLambertMaterial||Ht.isMeshBasicMaterial||Ht.isMeshStandardMaterial||Ht.isShaderMaterial)&&Di.setValue(tt,"isOrthographic",z.isOrthographicCamera===!0),P!==z&&(P=z,Gs=!0,qa=!0)}if(Ut.isSkinnedMesh){Di.setOptional(tt,Ut,"bindMatrix"),Di.setOptional(tt,Ut,"bindMatrixInverse");let di=Ut.skeleton;di&&(Et.floatVertexTextures?(di.boneTexture===null&&di.computeBoneTexture(),Di.setValue(tt,"boneTexture",di.boneTexture,O)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Ut.isBatchedMesh&&(Di.setOptional(tt,Ut,"batchingTexture"),Di.setValue(tt,"batchingTexture",Ut._matricesTexture,O));let ps=Ot.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0&&Et.isWebGL2===!0)&&Q.update(Ut,Ot,ds),(Gs||yn.receiveShadow!==Ut.receiveShadow)&&(yn.receiveShadow=Ut.receiveShadow,Di.setValue(tt,"receiveShadow",Ut.receiveShadow)),Ht.isMeshGouraudMaterial&&Ht.envMap!==null&&(rr.envMap.value=on,rr.flipEnvMap.value=on.isCubeTexture&&on.isRenderTargetTexture===!1?-1:1),Gs&&(Di.setValue(tt,"toneMappingExposure",M.toneMappingExposure),yn.needsLights&&En(rr,qa),Ue&&Ht.fog===!0&&Re.refreshFogUniforms(rr,Ue),Re.refreshMaterialUniforms(rr,Ht,ht,et,Me),La.upload(tt,is(yn),rr,O)),Ht.isShaderMaterial&&Ht.uniformsNeedUpdate===!0&&(La.upload(tt,is(yn),rr,O),Ht.uniformsNeedUpdate=!1),Ht.isSpriteMaterial&&Di.setValue(tt,"center",Ut.center),Di.setValue(tt,"modelViewMatrix",Ut.modelViewMatrix),Di.setValue(tt,"normalMatrix",Ut.normalMatrix),Di.setValue(tt,"modelMatrix",Ut.matrixWorld),Ht.isShaderMaterial||Ht.isRawShaderMaterial){let di=Ht.uniformsGroups;for(let Sr=0,_n=di.length;Sr<_n;Sr++)if(Et.isWebGL2){let Ps=di[Sr];jt.update(Ps,ds),jt.bind(Ps,ds)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ds}function En(z,yt){z.ambientLightColor.needsUpdate=yt,z.lightProbe.needsUpdate=yt,z.directionalLights.needsUpdate=yt,z.directionalLightShadows.needsUpdate=yt,z.pointLights.needsUpdate=yt,z.pointLightShadows.needsUpdate=yt,z.spotLights.needsUpdate=yt,z.spotLightShadows.needsUpdate=yt,z.rectAreaLights.needsUpdate=yt,z.hemisphereLights.needsUpdate=yt}function $i(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(z,yt,Ot){Le.get(z.texture).__webglTexture=yt,Le.get(z.depthTexture).__webglTexture=Ot;let Ht=Le.get(z);Ht.__hasExternalTextures=!0,Ht.__hasExternalTextures&&(Ht.__autoAllocateDepthBuffer=Ot===void 0,Ht.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ht.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(z,yt){let Ot=Le.get(z);Ot.__webglFramebuffer=yt,Ot.__useDefaultFramebuffer=yt===void 0},this.setRenderTarget=function(z,yt=0,Ot=0){I=z,R=yt,A=Ot;let Ht=!0,Ut=null,Ue=!1,We=!1;if(z){let on=Le.get(z);on.__useDefaultFramebuffer!==void 0?(ne.bindFramebuffer(tt.FRAMEBUFFER,null),Ht=!1):on.__webglFramebuffer===void 0?O.setupRenderTarget(z):on.__hasExternalTextures&&O.rebindTextures(z,Le.get(z.texture).__webglTexture,Le.get(z.depthTexture).__webglTexture);let fn=z.texture;(fn.isData3DTexture||fn.isDataArrayTexture||fn.isCompressedArrayTexture)&&(We=!0);let hn=Le.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(hn[yt])?Ut=hn[yt][Ot]:Ut=hn[yt],Ue=!0):Et.isWebGL2&&z.samples>0&&O.useMultisampledRTT(z)===!1?Ut=Le.get(z).__webglMultisampledFramebuffer:Array.isArray(hn)?Ut=hn[Ot]:Ut=hn,E.copy(z.viewport),at.copy(z.scissor),pt=z.scissorTest}else E.copy(Ct).multiplyScalar(ht).floor(),at.copy(Kt).multiplyScalar(ht).floor(),pt=me;if(ne.bindFramebuffer(tt.FRAMEBUFFER,Ut)&&Et.drawBuffers&&Ht&&ne.drawBuffers(z,Ut),ne.viewport(E),ne.scissor(at),ne.setScissorTest(pt),Ue){let on=Le.get(z.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+yt,on.__webglTexture,Ot)}else if(We){let on=Le.get(z.texture),fn=yt||0;tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,on.__webglTexture,Ot||0,fn)}q=-1},this.readRenderTargetPixels=function(z,yt,Ot,Ht,Ut,Ue,We){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rn=Le.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&We!==void 0&&(rn=rn[We]),rn){ne.bindFramebuffer(tt.FRAMEBUFFER,rn);try{let on=z.texture,fn=on.format,hn=on.type;if(fn!==Ks&&it.convert(fn)!==tt.getParameter(tt.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let an=hn===Cl&&(ee.has("EXT_color_buffer_half_float")||Et.isWebGL2&&ee.has("EXT_color_buffer_float"));if(hn!==io&&it.convert(hn)!==tt.getParameter(tt.IMPLEMENTATION_COLOR_READ_TYPE)&&!(hn===to&&(Et.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float")))&&!an){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}yt>=0&&yt<=z.width-Ht&&Ot>=0&&Ot<=z.height-Ut&&tt.readPixels(yt,Ot,Ht,Ut,it.convert(fn),it.convert(hn),Ue)}finally{let on=I!==null?Le.get(I).__webglFramebuffer:null;ne.bindFramebuffer(tt.FRAMEBUFFER,on)}}},this.copyFramebufferToTexture=function(z,yt,Ot=0){let Ht=Math.pow(2,-Ot),Ut=Math.floor(yt.image.width*Ht),Ue=Math.floor(yt.image.height*Ht);O.setTexture2D(yt,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,Ot,0,0,z.x,z.y,Ut,Ue),ne.unbindTexture()},this.copyTextureToTexture=function(z,yt,Ot,Ht=0){let Ut=yt.image.width,Ue=yt.image.height,We=it.convert(Ot.format),rn=it.convert(Ot.type);O.setTexture2D(Ot,0),tt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,Ot.flipY),tt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ot.premultiplyAlpha),tt.pixelStorei(tt.UNPACK_ALIGNMENT,Ot.unpackAlignment),yt.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,Ht,z.x,z.y,Ut,Ue,We,rn,yt.image.data):yt.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,Ht,z.x,z.y,yt.mipmaps[0].width,yt.mipmaps[0].height,We,yt.mipmaps[0].data):tt.texSubImage2D(tt.TEXTURE_2D,Ht,z.x,z.y,We,rn,yt.image),Ht===0&&Ot.generateMipmaps&&tt.generateMipmap(tt.TEXTURE_2D),ne.unbindTexture()},this.copyTextureToTexture3D=function(z,yt,Ot,Ht,Ut=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ue=z.max.x-z.min.x+1,We=z.max.y-z.min.y+1,rn=z.max.z-z.min.z+1,on=it.convert(Ht.format),fn=it.convert(Ht.type),hn;if(Ht.isData3DTexture)O.setTexture3D(Ht,0),hn=tt.TEXTURE_3D;else if(Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)O.setTexture2DArray(Ht,0),hn=tt.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}tt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,Ht.flipY),tt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ht.premultiplyAlpha),tt.pixelStorei(tt.UNPACK_ALIGNMENT,Ht.unpackAlignment);let an=tt.getParameter(tt.UNPACK_ROW_LENGTH),kn=tt.getParameter(tt.UNPACK_IMAGE_HEIGHT),Si=tt.getParameter(tt.UNPACK_SKIP_PIXELS),ai=tt.getParameter(tt.UNPACK_SKIP_ROWS),fs=tt.getParameter(tt.UNPACK_SKIP_IMAGES),ni=Ot.isCompressedTexture?Ot.mipmaps[Ut]:Ot.image;tt.pixelStorei(tt.UNPACK_ROW_LENGTH,ni.width),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,ni.height),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,z.min.x),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,z.min.y),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,z.min.z),Ot.isDataTexture||Ot.isData3DTexture?tt.texSubImage3D(hn,Ut,yt.x,yt.y,yt.z,Ue,We,rn,on,fn,ni.data):Ot.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),tt.compressedTexSubImage3D(hn,Ut,yt.x,yt.y,yt.z,Ue,We,rn,on,ni.data)):tt.texSubImage3D(hn,Ut,yt.x,yt.y,yt.z,Ue,We,rn,on,fn,ni),tt.pixelStorei(tt.UNPACK_ROW_LENGTH,an),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,kn),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,Si),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,ai),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,fs),Ut===0&&Ht.generateMipmaps&&tt.generateMipmap(hn),ne.unbindTexture()},this.initTexture=function(z){z.isCubeTexture?O.setTextureCube(z,0):z.isData3DTexture?O.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?O.setTexture2DArray(z,0):O.setTexture2D(z,0),ne.unbindTexture()},this.resetState=function(){R=0,A=0,I=null,ne.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===wd?"display-p3":"srgb",e.unpackColorSpace=Vn.workingColorSpace===Wh?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===On?Lo:og}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Lo?On:Dr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Qf=class extends Dl{};Qf.prototype.isWebGL1Renderer=!0;var xh=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new un(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var yh=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},_h=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Of,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=gr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=gr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ls=new V,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.applyMatrix4(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.applyNormalMatrix(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.transformDirection(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var vh=class extends Cs{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Ai,u=Ai,d,p){super(null,a,o,c,h,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ul=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ea=new Dn,N0=new Dn,Wc=[],O0=new ts,U2=new Dn,vl=new Je,Ml=new vs,Nr=class extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ul(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ea),O0.copy(t.boundingBox).applyMatrix4(Ea),this.boundingBox.union(O0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ea),Ml.copy(t.boundingSphere).applyMatrix4(Ea),this.boundingSphere.union(Ml)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(vl.geometry=this.geometry,vl.material=this.material,vl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(n),t.ray.intersectsSphere(Ml)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ea),N0.multiplyMatrices(n,Ea),vl.matrixWorld=N0,vl.raycast(t,Wc);for(let a=0,o=Wc.length;a<o;a++){let c=Wc[a];c.instanceId=r,c.object=this,e.push(c)}Wc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ul(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var oo=class extends yr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new un(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},F0=new V,B0=new V,z0=new Dn,Tf=new Io,Xc=new vs,td=class extends yi{constructor(t=new Rn,e=new oo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)F0.fromBufferAttribute(e,s-1),B0.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=F0.distanceTo(B0);t.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(s),Xc.radius+=r,t.ray.intersectsSphere(Xc)===!1)return;z0.copy(s).invert(),Tf.copy(t.ray).applyMatrix4(z0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=new V,u=new V,d=new V,p=new V,m=this.isLineSegments?2:1,y=n.index,f=n.attributes.position;if(y!==null){let x=Math.max(0,a.start),C=Math.min(y.count,a.start+a.count);for(let M=x,T=C-1;M<T;M+=m){let R=y.getX(M),A=y.getX(M+1);if(h.fromBufferAttribute(f,R),u.fromBufferAttribute(f,A),Tf.distanceSqToSegment(h,u,p,d)>c)continue;p.applyMatrix4(this.matrixWorld);let q=t.ray.origin.distanceTo(p);q<t.near||q>t.far||e.push({distance:q,point:d.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let x=Math.max(0,a.start),C=Math.min(f.count,a.start+a.count);for(let M=x,T=C-1;M<T;M+=m){if(h.fromBufferAttribute(f,M),u.fromBufferAttribute(f,M+1),Tf.distanceSqToSegment(h,u,p,d)>c)continue;p.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(p);A<t.near||A>t.far||e.push({distance:A,point:d.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},k0=new V,H0=new V,Do=class extends td{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)k0.fromBufferAttribute(e,s),H0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+k0.distanceTo(H0);t.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ns=class extends Cs{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],p=n[s+1]-u,m=(a-u)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new xe:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],a=[],o=new V,c=new Dn;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new V)}r[0]=new V,a[0]=new V;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Ri(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,y))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ri(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],m*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Nl=class extends Vs{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new xe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,m=h-this.aY;c=p*u-m*d+this.aX,h=p*d+m*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ed=class extends Nl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rd(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,d){let p=(a-r)/h-(o-r)/(h+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+d)+(c-o)/d;p*=u,m*=u,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var qc=new V,Af=new Rd,Rf=new Rd,Cf=new Rd,Uo=class extends Vs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(qc.subVectors(s[0],s[1]).add(s[0]),h=qc);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(qc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(h.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(u),m);v<1e-4&&(v=1),y<1e-4&&(y=v),f<1e-4&&(f=v),Af.initNonuniformCatmullRom(h.x,d.x,p.x,u.x,y,v,f),Rf.initNonuniformCatmullRom(h.y,d.y,p.y,u.y,y,v,f),Cf.initNonuniformCatmullRom(h.z,d.z,p.z,u.z,y,v,f)}else this.curveType==="catmullrom"&&(Af.initCatmullRom(h.x,d.x,p.x,u.x,this.tension),Rf.initCatmullRom(h.y,d.y,p.y,u.y,this.tension),Cf.initCatmullRom(h.z,d.z,p.z,u.z,this.tension));return n.set(Af.calc(c),Rf.calc(c),Cf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function V0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function N2(i,t){let e=1-i;return e*e*t}function O2(i,t){return 2*(1-i)*i*t}function F2(i,t){return i*i*t}function Tl(i,t,e,n){return N2(i,t)+O2(i,e)+F2(i,n)}function B2(i,t){let e=1-i;return e*e*e*t}function z2(i,t){let e=1-i;return 3*e*e*i*t}function k2(i,t){return 3*(1-i)*i*i*t}function H2(i,t){return i*i*i*t}function Al(i,t,e,n,s){return B2(i,t)+z2(i,e)+k2(i,n)+H2(i,s)}var Mh=class extends Vs{constructor(t=new xe,e=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xe){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Al(t,s.x,r.x,a.x,o.x),Al(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},nd=class extends Vs{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Al(t,s.x,r.x,a.x,o.x),Al(t,s.y,r.y,a.y,o.y),Al(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bh=class extends Vs{constructor(t=new xe,e=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xe){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xe){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},id=class extends Vs{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sh=class extends Vs{constructor(t=new xe,e=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xe){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Tl(t,s.x,r.x,a.x),Tl(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends Vs{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Tl(t,s.x,r.x,a.x),Tl(t,s.y,r.y,a.y),Tl(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wh=class extends Vs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xe){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(V0(o,c.x,h.x,u.x,d.x),V0(o,c.y,h.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xe().fromArray(s))}return this}},Th=Object.freeze({__proto__:null,ArcCurve:ed,CatmullRomCurve3:Uo,CubicBezierCurve:Mh,CubicBezierCurve3:nd,EllipseCurve:Nl,LineCurve:bh,LineCurve3:id,QuadraticBezierCurve:Sh,QuadraticBezierCurve3:Eh,SplineCurve:wh}),sd=class extends Vs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Th[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Th[s.type]().fromJSON(s))}return this}},Ah=class extends sd{constructor(t){super(),this.type="Path",this.currentPoint=new xe,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new bh(this.currentPoint.clone(),new xe(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Sh(this.currentPoint.clone(),new xe(t,e),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Mh(this.currentPoint.clone(),new xe(t,e),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new wh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new Nl(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Rh=class i extends Rn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],h=new V,u=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let m=n+d/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[p]/t+1)/2,u.y=(a[p+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gi=class i extends Rn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],m=[],y=0,v=[],f=n/2,x=0;C(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(p,3)),this.setAttribute("uv",new Qe(m,2));function C(){let T=new V,R=new V,A=0,I=(e-t)/n;for(let q=0;q<=r;q++){let P=[],E=q/r,at=E*(e-t)+t;for(let pt=0;pt<=s;pt++){let Ft=pt/s,$=Ft*c+o,ct=Math.sin($),et=Math.cos($);R.x=at*ct,R.y=-E*n+f,R.z=at*et,d.push(R.x,R.y,R.z),T.set(ct,I,et).normalize(),p.push(T.x,T.y,T.z),m.push(Ft,1-E),P.push(y++)}v.push(P)}for(let q=0;q<s;q++)for(let P=0;P<r;P++){let E=v[P][q],at=v[P+1][q],pt=v[P+1][q+1],Ft=v[P][q+1];u.push(E,at,Ft),u.push(at,pt,Ft),A+=6}h.addGroup(x,A,0),x+=A}function M(T){let R=y,A=new xe,I=new V,q=0,P=T===!0?t:e,E=T===!0?1:-1;for(let pt=1;pt<=s;pt++)d.push(0,f*E,0),p.push(0,E,0),m.push(.5,.5),y++;let at=y;for(let pt=0;pt<=s;pt++){let $=pt/s*c+o,ct=Math.cos($),et=Math.sin($);I.x=P*et,I.y=f*E,I.z=P*ct,d.push(I.x,I.y,I.z),p.push(0,E,0),A.x=ct*.5+.5,A.y=et*.5*E+.5,m.push(A.x,A.y),y++}for(let pt=0;pt<s;pt++){let Ft=R+pt,$=at+pt;T===!0?u.push($,$+1,Ft):u.push($+1,$,Ft),q+=3}h.addGroup(x,q,T===!0?1:2),x+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ao=class i extends Gi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rd=class i extends Rn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(C){let M=new V,T=new V,R=new V;for(let A=0;A<e.length;A+=3)m(e[A+0],M),m(e[A+1],T),m(e[A+2],R),c(M,T,R,C)}function c(C,M,T,R){let A=R+1,I=[];for(let q=0;q<=A;q++){I[q]=[];let P=C.clone().lerp(T,q/A),E=M.clone().lerp(T,q/A),at=A-q;for(let pt=0;pt<=at;pt++)pt===0&&q===A?I[q][pt]=P:I[q][pt]=P.clone().lerp(E,pt/at)}for(let q=0;q<A;q++)for(let P=0;P<2*(A-q)-1;P++){let E=Math.floor(P/2);P%2===0?(p(I[q][E+1]),p(I[q+1][E]),p(I[q][E])):(p(I[q][E+1]),p(I[q+1][E+1]),p(I[q+1][E]))}}function h(C){let M=new V;for(let T=0;T<r.length;T+=3)M.x=r[T+0],M.y=r[T+1],M.z=r[T+2],M.normalize().multiplyScalar(C),r[T+0]=M.x,r[T+1]=M.y,r[T+2]=M.z}function u(){let C=new V;for(let M=0;M<r.length;M+=3){C.x=r[M+0],C.y=r[M+1],C.z=r[M+2];let T=f(C)/2/Math.PI+.5,R=x(C)/Math.PI+.5;a.push(T,1-R)}y(),d()}function d(){for(let C=0;C<a.length;C+=6){let M=a[C+0],T=a[C+2],R=a[C+4],A=Math.max(M,T,R),I=Math.min(M,T,R);A>.9&&I<.1&&(M<.2&&(a[C+0]+=1),T<.2&&(a[C+2]+=1),R<.2&&(a[C+4]+=1))}}function p(C){r.push(C.x,C.y,C.z)}function m(C,M){let T=C*3;M.x=t[T+0],M.y=t[T+1],M.z=t[T+2]}function y(){let C=new V,M=new V,T=new V,R=new V,A=new xe,I=new xe,q=new xe;for(let P=0,E=0;P<r.length;P+=9,E+=6){C.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),T.set(r[P+6],r[P+7],r[P+8]),A.set(a[E+0],a[E+1]),I.set(a[E+2],a[E+3]),q.set(a[E+4],a[E+5]),R.copy(C).add(M).add(T).divideScalar(3);let at=f(R);v(A,E+0,C,at),v(I,E+2,M,at),v(q,E+4,T,at)}}function v(C,M,T,R){R<0&&C.x===1&&(a[M]=C.x-1),T.x===0&&T.z===0&&(a[M]=R/2/Math.PI+.5)}function f(C){return Math.atan2(C.z,-C.x)}function x(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Or=class extends Ah{constructor(t){super(t),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ah().fromJSON(s))}return this}},V2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xg(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h,u,d,p,m;if(n&&(r=Y2(i,t,r,e)),i.length>80*e){o=h=i[0],c=u=i[1];for(let y=e;y<s;y+=e)d=i[y],p=i[y+1],d<o&&(o=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p);m=Math.max(h-o,u-c),m=m!==0?32767/m:0}return Ol(r,a,e,o,c,m,0),a}};function xg(i,t,e,n,s){let r,a;if(s===sS(i,t,e,n)>0)for(r=t;r<e;r+=n)a=G0(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=G0(r,i[r],i[r+1],a);return a&&$h(a,a.next)&&(Bl(a),a=a.next),a}function No(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($h(e,e.next)||xi(e.prev,e,e.next)===0)){if(Bl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ol(i,t,e,n,s,r,a){if(!i)return;!a&&r&&K2(i,n,s,r);let o=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?W2(i,n,s,r):G2(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Bl(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=X2(No(i),t,e),Ol(i,t,e,n,s,r,2)):a===2&&q2(i,t,e,n,s,r):Ol(No(i),t,e,n,s,r,1);break}}}function G2(i){let t=i.prev,e=i,n=i.next;if(xi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,u=s<r?s<a?s:a:r<a?r:a,d=o<c?o<h?o:h:c<h?c:h,p=s>r?s>a?s:a:r>a?r:a,m=o>c?o>h?o:h:c>h?c:h,y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=p&&y.y>=d&&y.y<=m&&Ra(s,o,r,c,a,h,y.x,y.y)&&xi(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function W2(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xi(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,d=r.y,p=a.y,m=o<c?o<h?o:h:c<h?c:h,y=u<d?u<p?u:p:d<p?d:p,v=o>c?o>h?o:h:c>h?c:h,f=u>d?u>p?u:p:d>p?d:p,x=od(m,y,t,e,n),C=od(v,f,t,e,n),M=i.prevZ,T=i.nextZ;for(;M&&M.z>=x&&T&&T.z<=C;){if(M.x>=m&&M.x<=v&&M.y>=y&&M.y<=f&&M!==s&&M!==a&&Ra(o,u,c,d,h,p,M.x,M.y)&&xi(M.prev,M,M.next)>=0||(M=M.prevZ,T.x>=m&&T.x<=v&&T.y>=y&&T.y<=f&&T!==s&&T!==a&&Ra(o,u,c,d,h,p,T.x,T.y)&&xi(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;M&&M.z>=x;){if(M.x>=m&&M.x<=v&&M.y>=y&&M.y<=f&&M!==s&&M!==a&&Ra(o,u,c,d,h,p,M.x,M.y)&&xi(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;T&&T.z<=C;){if(T.x>=m&&T.x<=v&&T.y>=y&&T.y<=f&&T!==s&&T!==a&&Ra(o,u,c,d,h,p,T.x,T.y)&&xi(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function X2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!$h(s,r)&&yg(s,n,n.next,r)&&Fl(s,r)&&Fl(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Bl(n),Bl(n.next),n=i=r),n=n.next}while(n!==i);return No(n)}function q2(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&eS(a,o)){let c=_g(a,o);a=No(a,a.next),c=No(c,c.next),Ol(a,t,e,n,s,r,0),Ol(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Y2(i,t,e,n){let s=[],r,a,o,c,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=xg(i,o,c,n,!1),h===h.next&&(h.steiner=!0),s.push(tS(h));for(s.sort($2),r=0;r<s.length;r++)e=Z2(s[r],e);return e}function $2(i,t){return i.x-t.x}function Z2(i,t){let e=J2(i,t);if(!e)return t;let n=_g(e,i);return No(n,n.next),No(e,e.next)}function J2(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,h=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ra(a<h?r:n,a,c,h,a<h?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Fl(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&j2(s,e)))&&(s=e,u=d)),e=e.next;while(e!==o);return s}function j2(i,t){return xi(i.prev,i,t.prev)<0&&xi(t.next,i,i.next)<0}function K2(i,t,e,n){let s=i;do s.z===0&&(s.z=od(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Q2(s)}function Q2(i){let t,e,n,s,r,a,o,c,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(c=h;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function od(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tS(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ra(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function eS(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!nS(i,t)&&(Fl(i,t)&&Fl(t,i)&&iS(i,t)&&(xi(i.prev,i,t.prev)||xi(i,t.prev,t))||$h(i,t)&&xi(i.prev,i,i.next)>0&&xi(t.prev,t,t.next)>0)}function xi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $h(i,t){return i.x===t.x&&i.y===t.y}function yg(i,t,e,n){let s=$c(xi(i,t,e)),r=$c(xi(i,t,n)),a=$c(xi(e,n,i)),o=$c(xi(e,n,t));return!!(s!==r&&a!==o||s===0&&Yc(i,e,t)||r===0&&Yc(i,n,t)||a===0&&Yc(e,i,n)||o===0&&Yc(e,t,n))}function Yc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $c(i){return i>0?1:i<0?-1:0}function nS(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Fl(i,t){return xi(i.prev,i,i.next)<0?xi(i,t,i.next)>=0&&xi(i,i.prev,t)>=0:xi(i,t,i.prev)<0||xi(i,i.next,t)<0}function iS(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function _g(i,t){let e=new ad(i.i,i.x,i.y),n=new ad(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function G0(i,t,e,n){let s=new ad(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ad(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function sS(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];W0(t),X0(n,t);let a=t.length;e.forEach(W0);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,X0(n,e[c]);let o=V2.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function W0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function X0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var zl=class i extends Rn{constructor(t=new Or([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:rS,M,T=!1,R,A,I,q;x&&(M=x.getSpacedPoints(u),T=!0,p=!1,R=x.computeFrenetFrames(u,!1),A=new V,I=new V,q=new V),p||(f=0,m=0,y=0,v=0);let P=o.extractPoints(h),E=P.shape,at=P.holes;if(!Qs.isClockWise(E)){E=E.reverse();for(let tt=0,Se=at.length;tt<Se;tt++){let ee=at[tt];Qs.isClockWise(ee)&&(at[tt]=ee.reverse())}}let Ft=Qs.triangulateShape(E,at),$=E;for(let tt=0,Se=at.length;tt<Se;tt++){let ee=at[tt];E=E.concat(ee)}function ct(tt,Se,ee){return Se||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(Se,ee)}let et=E.length,ht=Ft.length;function vt(tt,Se,ee){let Et,ne,ze,Le=tt.x-Se.x,O=tt.y-Se.y,U=ee.x-tt.x,gt=ee.y-tt.y,ge=Le*Le+O*O,ye=Le*gt-O*U;if(Math.abs(ye)>Number.EPSILON){let fe=Math.sqrt(ge),qe=Math.sqrt(U*U+gt*gt),Re=Se.x-O/fe,re=Se.y+Le/fe,ke=ee.x-gt/qe,ln=ee.y+U/qe,ue=((ke-Re)*gt-(ln-re)*U)/(Le*gt-O*U);Et=Re+Le*ue-tt.x,ne=re+O*ue-tt.y;let gn=Et*Et+ne*ne;if(gn<=2)return new xe(Et,ne);ze=Math.sqrt(gn/2)}else{let fe=!1;Le>Number.EPSILON?U>Number.EPSILON&&(fe=!0):Le<-Number.EPSILON?U<-Number.EPSILON&&(fe=!0):Math.sign(O)===Math.sign(gt)&&(fe=!0),fe?(Et=-O,ne=Le,ze=Math.sqrt(ge)):(Et=Le,ne=O,ze=Math.sqrt(ge/2))}return new xe(Et/ze,ne/ze)}let Dt=[];for(let tt=0,Se=$.length,ee=Se-1,Et=tt+1;tt<Se;tt++,ee++,Et++)ee===Se&&(ee=0),Et===Se&&(Et=0),Dt[tt]=vt($[tt],$[ee],$[Et]);let Ct=[],Kt,me=Dt.concat();for(let tt=0,Se=at.length;tt<Se;tt++){let ee=at[tt];Kt=[];for(let Et=0,ne=ee.length,ze=ne-1,Le=Et+1;Et<ne;Et++,ze++,Le++)ze===ne&&(ze=0),Le===ne&&(Le=0),Kt[Et]=vt(ee[Et],ee[ze],ee[Le]);Ct.push(Kt),me=me.concat(Kt)}for(let tt=0;tt<f;tt++){let Se=tt/f,ee=m*Math.cos(Se*Math.PI/2),Et=y*Math.sin(Se*Math.PI/2)+v;for(let ne=0,ze=$.length;ne<ze;ne++){let Le=ct($[ne],Dt[ne],Et);Te(Le.x,Le.y,-ee)}for(let ne=0,ze=at.length;ne<ze;ne++){let Le=at[ne];Kt=Ct[ne];for(let O=0,U=Le.length;O<U;O++){let gt=ct(Le[O],Kt[O],Et);Te(gt.x,gt.y,-ee)}}}let Rt=y+v;for(let tt=0;tt<et;tt++){let Se=p?ct(E[tt],me[tt],Rt):E[tt];T?(I.copy(R.normals[0]).multiplyScalar(Se.x),A.copy(R.binormals[0]).multiplyScalar(Se.y),q.copy(M[0]).add(I).add(A),Te(q.x,q.y,q.z)):Te(Se.x,Se.y,0)}for(let tt=1;tt<=u;tt++)for(let Se=0;Se<et;Se++){let ee=p?ct(E[Se],me[Se],Rt):E[Se];T?(I.copy(R.normals[tt]).multiplyScalar(ee.x),A.copy(R.binormals[tt]).multiplyScalar(ee.y),q.copy(M[tt]).add(I).add(A),Te(q.x,q.y,q.z)):Te(ee.x,ee.y,d/u*tt)}for(let tt=f-1;tt>=0;tt--){let Se=tt/f,ee=m*Math.cos(Se*Math.PI/2),Et=y*Math.sin(Se*Math.PI/2)+v;for(let ne=0,ze=$.length;ne<ze;ne++){let Le=ct($[ne],Dt[ne],Et);Te(Le.x,Le.y,d+ee)}for(let ne=0,ze=at.length;ne<ze;ne++){let Le=at[ne];Kt=Ct[ne];for(let O=0,U=Le.length;O<U;O++){let gt=ct(Le[O],Kt[O],Et);T?Te(gt.x,gt.y+M[u-1].y,M[u-1].x+ee):Te(gt.x,gt.y,d+ee)}}}oe(),he();function oe(){let tt=s.length/3;if(p){let Se=0,ee=et*Se;for(let Et=0;Et<ht;Et++){let ne=Ft[Et];Ve(ne[2]+ee,ne[1]+ee,ne[0]+ee)}Se=u+f*2,ee=et*Se;for(let Et=0;Et<ht;Et++){let ne=Ft[Et];Ve(ne[0]+ee,ne[1]+ee,ne[2]+ee)}}else{for(let Se=0;Se<ht;Se++){let ee=Ft[Se];Ve(ee[2],ee[1],ee[0])}for(let Se=0;Se<ht;Se++){let ee=Ft[Se];Ve(ee[0]+et*u,ee[1]+et*u,ee[2]+et*u)}}n.addGroup(tt,s.length/3-tt,0)}function he(){let tt=s.length/3,Se=0;Me($,Se),Se+=$.length;for(let ee=0,Et=at.length;ee<Et;ee++){let ne=at[ee];Me(ne,Se),Se+=ne.length}n.addGroup(tt,s.length/3-tt,1)}function Me(tt,Se){let ee=tt.length;for(;--ee>=0;){let Et=ee,ne=ee-1;ne<0&&(ne=tt.length-1);for(let ze=0,Le=u+f*2;ze<Le;ze++){let O=et*ze,U=et*(ze+1),gt=Se+Et+O,ge=Se+ne+O,ye=Se+ne+U,fe=Se+Et+U;je(gt,ge,ye,fe)}}}function Te(tt,Se,ee){c.push(tt),c.push(Se),c.push(ee)}function Ve(tt,Se,ee){Pe(tt),Pe(Se),Pe(ee);let Et=s.length/3,ne=C.generateTopUV(n,s,Et-3,Et-2,Et-1);Ye(ne[0]),Ye(ne[1]),Ye(ne[2])}function je(tt,Se,ee,Et){Pe(tt),Pe(Se),Pe(Et),Pe(Se),Pe(ee),Pe(Et);let ne=s.length/3,ze=C.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);Ye(ze[0]),Ye(ze[1]),Ye(ze[3]),Ye(ze[1]),Ye(ze[2]),Ye(ze[3])}function Pe(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function Ye(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return oS(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Th[s.type]().fromJSON(s)),new i(n,t.options)}},rS={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new xe(r,a),new xe(o,c),new xe(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],d=t[n*3+2],p=t[s*3],m=t[s*3+1],y=t[s*3+2],v=t[r*3],f=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new xe(a,1-c),new xe(h,1-d),new xe(p,1-y),new xe(v,1-x)]:[new xe(o,1-c),new xe(u,1-d),new xe(m,1-y),new xe(f,1-x)]}};function oS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ch=class i extends rd{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ph=class i extends Rn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],h=[],u=[],d=t,p=(e-t)/s,m=new V,y=new xe;for(let v=0;v<=s;v++){for(let f=0;f<=n;f++){let x=r+f/n*a;m.x=d*Math.cos(x),m.y=d*Math.sin(x),c.push(m.x,m.y,m.z),h.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,u.push(y.x,y.y)}d+=p}for(let v=0;v<s;v++){let f=v*(n+1);for(let x=0;x<n;x++){let C=x+f,M=C,T=C+n+1,R=C+n+2,A=C+1;o.push(M,T,A),o.push(T,R,A)}}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},kl=class i extends Rn{constructor(t=new Or([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2));function h(u){let d=s.length/3,p=u.extractPoints(e),m=p.shape,y=p.holes;Qs.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,x=y.length;f<x;f++){let C=y[f];Qs.isClockWise(C)===!0&&(y[f]=C.reverse())}let v=Qs.triangulateShape(m,y);for(let f=0,x=y.length;f<x;f++){let C=y[f];m=m.concat(C)}for(let f=0,x=m.length;f<x;f++){let C=m[f];s.push(C.x,C.y,0),r.push(0,0,1),a.push(C.x,C.y)}for(let f=0,x=v.length;f<x;f++){let C=v[f],M=C[0]+d,T=C[1]+d,R=C[2]+d;n.push(M,T,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return aS(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function aS(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Wi=class i extends Rn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,u=[],d=new V,p=new V,m=[],y=[],v=[],f=[];for(let x=0;x<=n;x++){let C=[],M=x/n,T=0;x===0&&a===0?T=.5/e:x===n&&c===Math.PI&&(T=-.5/e);for(let R=0;R<=e;R++){let A=R/e;d.x=-t*Math.cos(s+A*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+A*r)*Math.sin(a+M*o),y.push(d.x,d.y,d.z),p.copy(d).normalize(),v.push(p.x,p.y,p.z),f.push(A+T,1-M),C.push(h++)}u.push(C)}for(let x=0;x<n;x++)for(let C=0;C<e;C++){let M=u[x][C+1],T=u[x][C],R=u[x+1][C],A=u[x+1][C+1];(x!==0||a>0)&&m.push(M,T,A),(x!==n-1||c<Math.PI)&&m.push(T,R,A)}this.setIndex(m),this.setAttribute("position",new Qe(y,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Oa=class i extends Rn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],h=[],u=new V,d=new V,p=new V;for(let m=0;m<=n;m++)for(let y=0;y<=s;y++){let v=y/s*r,f=m/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(v),d.y=(t+e*Math.cos(f))*Math.sin(v),d.z=e*Math.sin(f),o.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),h.push(y/s),h.push(m/n)}for(let m=1;m<=n;m++)for(let y=1;y<=s;y++){let v=(s+1)*m+y-1,f=(s+1)*(m-1)+y-1,x=(s+1)*(m-1)+y,C=(s+1)*m+y;a.push(v,f,C),a.push(f,x,C)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Lh=class i extends Rn{constructor(t=new Eh(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,c=new V,h=new xe,u=new V,d=[],p=[],m=[],y=[];v(),this.setIndex(y),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(p,3)),this.setAttribute("uv",new Qe(m,2));function v(){for(let M=0;M<e;M++)f(M);f(r===!1?e:0),C(),x()}function f(M){u=t.getPointAt(M/e,u);let T=a.normals[M],R=a.binormals[M];for(let A=0;A<=s;A++){let I=A/s*Math.PI*2,q=Math.sin(I),P=-Math.cos(I);c.x=P*T.x+q*R.x,c.y=P*T.y+q*R.y,c.z=P*T.z+q*R.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function x(){for(let M=1;M<=e;M++)for(let T=1;T<=s;T++){let R=(s+1)*(M-1)+(T-1),A=(s+1)*M+(T-1),I=(s+1)*M+T,q=(s+1)*(M-1)+T;y.push(R,A,q),y.push(A,I,q)}}function C(){for(let M=0;M<=e;M++)for(let T=0;T<=s;T++)h.x=M/e,h.y=T/s,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Th[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ih=class extends Rn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,u=c.length;h<u;++h){let d=c[h],p=d.start,m=d.count;for(let y=p,v=p+m;y<v;y+=3)for(let f=0;f<3;f++){let x=o.getX(y+f),C=o.getX(y+(f+1)%3);s.fromBufferAttribute(a,x),r.fromBufferAttribute(a,C),q0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let h=0;h<3;h++){let u=3*o+h,d=3*o+(h+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,d),q0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Qe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function q0(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Dh=class extends yr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new un(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Uh=class extends yr{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new un(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Nh=class extends yr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Zc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function lS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Fa=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ld=class extends Fa{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qm,endingEnd:qm}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ym:r=t,o=2*e-n;break;case $m:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ym:a=t,c=2*n-e;break;case $m:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),v=y*y,f=v*y,x=-p*f+2*p*v-p*y,C=(1+p)*f+(-1.5-2*p)*v+(-.5+p)*y+1,M=(-1-m)*f+(1.5+m)*v+.5*y,T=m*f-m*v;for(let R=0;R!==o;++R)r[R]=x*a[u+R]+C*a[h+R]+M*a[c+R]+T*a[d+R];return r}},cd=class extends Fa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(n-e)/(s-e),d=1-u;for(let p=0;p!==o;++p)r[p]=a[h+p]*d+a[c+p]*u;return r}},hd=class extends Fa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nr=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zc(e,this.TimeBufferType),this.values=Zc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zc(t.times,Array),values:Zc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ld(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kc:e=this.InterpolantFactoryMethodDiscrete;break;case Qc:e=this.InterpolantFactoryMethodLinear;break;case nf:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kc;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return nf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&lS(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nf,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)c=!0;else{let d=o*n,p=d-n,m=d+n;for(let y=0;y!==n;++y){let v=e[d+y];if(v!==e[p+y]||v!==e[m+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};nr.prototype.TimeBufferType=Float32Array;nr.prototype.ValueBufferType=Float32Array;nr.prototype.DefaultInterpolation=Qc;var Oo=class extends nr{};Oo.prototype.ValueTypeName="bool";Oo.prototype.ValueBufferType=Array;Oo.prototype.DefaultInterpolation=Kc;Oo.prototype.InterpolantFactoryMethodLinear=void 0;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ud=class extends nr{};ud.prototype.ValueTypeName="color";var fd=class extends nr{};fd.prototype.ValueTypeName="number";var dd=class extends Fa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)_s.slerpFlat(r,0,a,h-o,a,h,c);return r}},Hl=class extends nr{InterpolantFactoryMethodLinear(t){return new dd(this.times,this.values,this.getValueSize(),t)}};Hl.prototype.ValueTypeName="quaternion";Hl.prototype.DefaultInterpolation=Qc;Hl.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends nr{};Fo.prototype.ValueTypeName="string";Fo.prototype.ValueBufferType=Array;Fo.prototype.DefaultInterpolation=Kc;Fo.prototype.InterpolantFactoryMethodLinear=void 0;Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var pd=class extends nr{};pd.prototype.ValueTypeName="vector";var md=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=h.length;d<p;d+=2){let m=h[d],y=h[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null}}},cS=new md,gd=class{constructor(t){this.manager=t!==void 0?t:cS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oh=class extends yi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new un(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Fh=class extends Oh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new un(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Pf=new Dn,Y0=new V,$0=new V,xd=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new Dn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Y0.setFromMatrixPosition(t.matrixWorld),e.position.copy(Y0),$0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($0),e.updateMatrixWorld(),Pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yd=class extends xd{constructor(){super(new ph(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bh=class extends Oh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new yd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zh=class extends Rn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Cd="\\[\\]\\.:\\/",hS=new RegExp("["+Cd+"]","g"),Pd="[^"+Cd+"]",uS="[^"+Cd.replace("\\.","")+"]",fS=/((?:WC+[\/:])*)/.source.replace("WC",Pd),dS=/(WCOD+)?/.source.replace("WCOD",uS),pS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),mS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),gS=new RegExp("^"+fS+dS+pS+mS+"$"),xS=["material","materials","bones","map"],_d=class{constructor(t,e,n){let s=n||hi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},hi=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hS,"")}static parseTrackName(t){let e=gS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);xS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hi.Composite=_d;hi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hi.prototype.GetterByBindingType=[hi.prototype._getValue_direct,hi.prototype._getValue_array,hi.prototype._getValue_arrayElement,hi.prototype._getValue_toArray];hi.prototype.SetterByBindingTypeAndVersioning=[[hi.prototype._setValue_direct,hi.prototype._setValue_direct_setNeedsUpdate,hi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_array,hi.prototype._setValue_array_setNeedsUpdate,hi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_arrayElement,hi.prototype._setValue_arrayElement_setNeedsUpdate,hi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hi.prototype._setValue_fromArray,hi.prototype._setValue_fromArray_setNeedsUpdate,hi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var XS=new Float32Array(1);var Bo=class extends _h{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var kh=class{constructor(t,e,n=0,s=1/0){this.ray=new Io(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ll,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return vd(t,this,n,e),n.sort(Z0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vd(t[s],this,n,e);return n.sort(Z0),n}};function Z0(i,t){return i.distance-t.distance}function vd(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)vd(s[r],t,e,!0)}}var zi=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ri(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var J0=new V,Jc=new V,Hh=class{constructor(t=new V,e=new V){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){J0.subVectors(t,this.start),Jc.subVectors(this.end,this.start);let n=Jc.dot(Jc),r=Jc.dot(J0)/n;return e&&(r=Ri(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var vg={type:"change"},Ld={type:"start"},Mg={type:"end"},Zh=new Io,bg=new Js,yS=Math.cos(70*Xh.DEG2RAD),Jh=class extends xr{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zo.ROTATE,MIDDLE:zo.DOLLY,RIGHT:zo.PAN},this.touches={ONE:ko.ROTATE,TWO:ko.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(Q){Q.addEventListener("keydown",fe),this._domElementKeyEvents=Q},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",fe),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(vg),n.update(),r=s.NONE},this.update=(function(){let Q=new V,kt=new _s().setFromUnitVectors(t.up,new V(0,1,0)),be=kt.clone().invert(),it=new V,xt=new _s,jt=new V,de=2*Math.PI;return function(ut=null){let G=n.object.position;Q.copy(G).sub(n.target),Q.applyQuaternion(kt),o.setFromVector3(Q),n.autoRotate&&r===s.NONE&&at(P(ut)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let Pt=n.minAzimuthAngle,Zt=n.maxAzimuthAngle;isFinite(Pt)&&isFinite(Zt)&&(Pt<-Math.PI?Pt+=de:Pt>Math.PI&&(Pt-=de),Zt<-Math.PI?Zt+=de:Zt>Math.PI&&(Zt-=de),Pt<=Zt?o.theta=Math.max(Pt,Math.min(Zt,o.theta)):o.theta=o.theta>(Pt+Zt)/2?Math.max(Pt,o.theta):Math.min(Zt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&A||n.object.isOrthographicCamera?o.radius=Dt(o.radius):o.radius=Dt(o.radius*h),Q.setFromSpherical(o),Q.applyQuaternion(be),G.copy(n.target).add(Q),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0));let ie=!1;if(n.zoomToCursor&&A){let le=null;if(n.object.isPerspectiveCamera){let De=Q.length();le=Dt(De*h);let te=De-le;n.object.position.addScaledVector(T,te),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let De=new V(R.x,R.y,0);De.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),ie=!0;let te=new V(R.x,R.y,0);te.unproject(n.object),n.object.position.sub(te).add(De),n.object.updateMatrixWorld(),le=Q.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;le!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(le).add(n.object.position):(Zh.origin.copy(n.object.position),Zh.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Zh.direction))<yS?t.lookAt(n.target):(bg.setFromNormalAndCoplanarPoint(n.object.up,n.target),Zh.intersectPlane(bg,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),ie=!0);return h=1,A=!1,ie||it.distanceToSquared(n.object.position)>a||8*(1-xt.dot(n.object.quaternion))>a||jt.distanceToSquared(n.target)>0?(n.dispatchEvent(vg),it.copy(n.object.position),xt.copy(n.object.quaternion),jt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",re),n.domElement.removeEventListener("pointerdown",Le),n.domElement.removeEventListener("pointercancel",U),n.domElement.removeEventListener("lostpointercapture",U),n.domElement.removeEventListener("wheel",ye),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",U),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",fe),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new zi,c=new zi,h=1,u=new V,d=new xe,p=new xe,m=new xe,y=new xe,v=new xe,f=new xe,x=new xe,C=new xe,M=new xe,T=new V,R=new xe,A=!1,I=[],q={};function P(Q){return Q!==null?2*Math.PI/60*n.autoRotateSpeed*Q:2*Math.PI/60/60*n.autoRotateSpeed}function E(Q){let kt=Math.abs(Q)/(100*Math.max(1,window.devicePixelRatio||1));return Math.pow(.95,n.zoomSpeed*kt)}function at(Q){c.theta-=Q}function pt(Q){c.phi-=Q}let Ft=(function(){let Q=new V;return function(be,it){Q.setFromMatrixColumn(it,0),Q.multiplyScalar(-be),u.add(Q)}})(),$=(function(){let Q=new V;return function(be,it){n.screenSpacePanning===!0?Q.setFromMatrixColumn(it,1):(Q.setFromMatrixColumn(it,0),Q.crossVectors(n.object.up,Q)),Q.multiplyScalar(be),u.add(Q)}})(),ct=(function(){let Q=new V;return function(be,it){let xt=n.domElement;if(n.object.isPerspectiveCamera){let jt=n.object.position;Q.copy(jt).sub(n.target);let de=Q.length();de*=Math.tan(n.object.fov/2*Math.PI/180),Ft(2*be*de/xt.clientHeight,n.object.matrix),$(2*it*de/xt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(Ft(be*(n.object.right-n.object.left)/n.object.zoom/xt.clientWidth,n.object.matrix),$(it*(n.object.top-n.object.bottom)/n.object.zoom/xt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function et(Q){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h/=Q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function ht(Q){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h*=Q:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function vt(Q,kt){if(!n.zoomToCursor)return;A=!0;let be=n.domElement.getBoundingClientRect(),it=Q-be.left,xt=kt-be.top,jt=be.width,de=be.height;R.x=it/jt*2-1,R.y=-(xt/de)*2+1,T.set(R.x,R.y,1).unproject(n.object).sub(n.object.position).normalize()}function Dt(Q){return Math.max(n.minDistance,Math.min(n.maxDistance,Q))}function Ct(Q){d.set(Q.clientX,Q.clientY)}function Kt(Q){vt(Q.clientX,Q.clientY),x.set(Q.clientX,Q.clientY)}function me(Q){y.set(Q.clientX,Q.clientY)}function Rt(Q){p.set(Q.clientX,Q.clientY),m.subVectors(p,d).multiplyScalar(n.rotateSpeed);let kt=n.domElement;at(2*Math.PI*m.x/kt.clientHeight),pt(2*Math.PI*m.y/kt.clientHeight),d.copy(p),n.update()}function oe(Q){C.set(Q.clientX,Q.clientY),M.subVectors(C,x),M.y>0?et(E(M.y)):M.y<0&&ht(E(M.y)),x.copy(C),n.update()}function he(Q){v.set(Q.clientX,Q.clientY),f.subVectors(v,y).multiplyScalar(n.panSpeed),ct(f.x,f.y),y.copy(v),n.update()}function Me(Q){vt(Q.clientX,Q.clientY),Q.deltaY<0?ht(E(Q.deltaY)):Q.deltaY>0&&et(E(Q.deltaY)),n.update()}function Te(Q){let kt=!1;switch(Q.code){case n.keys.UP:Q.ctrlKey||Q.metaKey||Q.shiftKey?pt(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ct(0,n.keyPanSpeed),kt=!0;break;case n.keys.BOTTOM:Q.ctrlKey||Q.metaKey||Q.shiftKey?pt(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ct(0,-n.keyPanSpeed),kt=!0;break;case n.keys.LEFT:Q.ctrlKey||Q.metaKey||Q.shiftKey?at(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ct(n.keyPanSpeed,0),kt=!0;break;case n.keys.RIGHT:Q.ctrlKey||Q.metaKey||Q.shiftKey?at(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ct(-n.keyPanSpeed,0),kt=!0;break}kt&&(Q.preventDefault(),n.update())}function Ve(Q){if(I.length===1)d.set(Q.pageX,Q.pageY);else{let kt=gn(Q),be=.5*(Q.pageX+kt.x),it=.5*(Q.pageY+kt.y);d.set(be,it)}}function je(Q){if(I.length===1)y.set(Q.pageX,Q.pageY);else{let kt=gn(Q),be=.5*(Q.pageX+kt.x),it=.5*(Q.pageY+kt.y);y.set(be,it)}}function Pe(Q){let kt=gn(Q),be=Q.pageX-kt.x,it=Q.pageY-kt.y,xt=Math.sqrt(be*be+it*it);x.set(0,xt)}function Ye(Q){n.enableZoom&&Pe(Q),n.enablePan&&je(Q)}function tt(Q){n.enableZoom&&Pe(Q),n.enableRotate&&Ve(Q)}function Se(Q){if(I.length==1)p.set(Q.pageX,Q.pageY);else{let be=gn(Q),it=.5*(Q.pageX+be.x),xt=.5*(Q.pageY+be.y);p.set(it,xt)}m.subVectors(p,d).multiplyScalar(n.rotateSpeed);let kt=n.domElement;at(2*Math.PI*m.x/kt.clientHeight),pt(2*Math.PI*m.y/kt.clientHeight),d.copy(p)}function ee(Q){if(I.length===1)v.set(Q.pageX,Q.pageY);else{let kt=gn(Q),be=.5*(Q.pageX+kt.x),it=.5*(Q.pageY+kt.y);v.set(be,it)}f.subVectors(v,y).multiplyScalar(n.panSpeed),ct(f.x,f.y),y.copy(v)}function Et(Q){let kt=gn(Q),be=Q.pageX-kt.x,it=Q.pageY-kt.y,xt=Math.sqrt(be*be+it*it);if(C.set(0,xt),xt<1||x.y<1){x.copy(C);return}M.set(0,Math.pow(C.y/x.y,n.zoomSpeed)),et(M.y),x.copy(C);let jt=(Q.pageX+kt.x)*.5,de=(Q.pageY+kt.y)*.5;vt(jt,de)}function ne(Q){n.enableZoom&&Et(Q),n.enablePan&&ee(Q)}function ze(Q){n.enableZoom&&Et(Q),n.enableRotate&&Se(Q)}function Le(Q){n.enabled!==!1&&(I.length===0&&(n.domElement.setPointerCapture(Q.pointerId),n.domElement.addEventListener("pointermove",O),n.domElement.addEventListener("pointerup",U)),ke(Q),Q.pointerType==="touch"?qe(Q):gt(Q))}function O(Q){n.enabled!==!1&&(Q.pointerType==="touch"?Re(Q):ge(Q))}function U(Q){if(!I.includes(Q.pointerId))return;ln(Q),I.length===0&&((!n.domElement.hasPointerCapture||n.domElement.hasPointerCapture(Q.pointerId))&&n.domElement.releasePointerCapture(Q.pointerId),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",U)),n.dispatchEvent(Mg),r=s.NONE;let kt=q[I[0]];kt&&qe({pointerId:I[0],pageX:kt.x,pageY:kt.y})}function gt(Q){let kt;switch(Q.button){case 0:kt=n.mouseButtons.LEFT;break;case 1:kt=n.mouseButtons.MIDDLE;break;case 2:kt=n.mouseButtons.RIGHT;break;default:kt=-1}switch(kt){case zo.DOLLY:if(n.enableZoom===!1)return;Kt(Q),r=s.DOLLY;break;case zo.ROTATE:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(n.enablePan===!1)return;me(Q),r=s.PAN}else{if(n.enableRotate===!1)return;Ct(Q),r=s.ROTATE}break;case zo.PAN:if(Q.ctrlKey||Q.metaKey||Q.shiftKey){if(n.enableRotate===!1)return;Ct(Q),r=s.ROTATE}else{if(n.enablePan===!1)return;me(Q),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ld)}function ge(Q){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Rt(Q);break;case s.DOLLY:if(n.enableZoom===!1)return;oe(Q);break;case s.PAN:if(n.enablePan===!1)return;he(Q);break}}function ye(Q){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(Q.preventDefault(),n.dispatchEvent(Ld),Me(Q),n.dispatchEvent(Mg))}function fe(Q){n.enabled===!1||n.enablePan===!1||Te(Q)}function qe(Q){switch(ue(Q),I.length){case 1:switch(n.touches.ONE){case ko.ROTATE:if(n.enableRotate===!1)return;Ve(Q),r=s.TOUCH_ROTATE;break;case ko.PAN:if(n.enablePan===!1)return;je(Q),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ko.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ye(Q),r=s.TOUCH_DOLLY_PAN;break;case ko.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;tt(Q),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ld)}function Re(Q){switch(ue(Q),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Se(Q),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;ee(Q),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ne(Q),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ze(Q),n.update();break;default:r=s.NONE}}function re(Q){n.enabled!==!1&&Q.preventDefault()}function ke(Q){I.push(Q.pointerId)}function ln(Q){delete q[Q.pointerId];for(let kt=0;kt<I.length;kt++)if(I[kt]==Q.pointerId){I.splice(kt,1);return}}function ue(Q){let kt=q[Q.pointerId];kt===void 0&&(kt=new xe,q[Q.pointerId]=kt),kt.set(Q.pageX,Q.pageY)}function gn(Q){let kt=Q.pointerId===I[0]?I[1]:I[0];return q[kt]}n.domElement.addEventListener("contextmenu",re),n.domElement.addEventListener("pointerdown",Le),n.domElement.addEventListener("pointercancel",U),n.domElement.addEventListener("lostpointercapture",U),n.domElement.addEventListener("wheel",ye,{passive:!1}),this.update()}};function Sg(i,t,e){let n=new Jh(i,t),s=n.update.bind(n),r=new Set,a=null,o=()=>{a?.gesture||(a&&(a.gesture=!0),n.dispatchEvent({type:"gesturestart"}))};n.stopMotion=()=>{let h=i.position.clone(),u=n.target.clone(),d=n.enableDamping;n.enableDamping=!1,s(),i.position.copy(h),n.target.copy(u),n.enableDamping=d,s()},t.addEventListener("pointerdown",h=>{r.size||(a={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,primary:h.button===0,tolerance:h.pointerType==="mouse"?5:8,label:h.target.closest?.(".maplabel button"),moved:!1,multiple:!1}),r.add(h.pointerId),t.setPointerCapture(h.pointerId),a&&r.size>1&&(a.multiple=!0,o())}),t.addEventListener("pointermove",h=>{a&&a.id===h.pointerId&&Math.hypot(h.clientX-a.x,h.clientY-a.y)>=a.tolerance&&(a.moved=!0,o())}),t.addEventListener("pointerup",h=>{let u=r.has(h.pointerId)&&r.size===1&&a&&a.id===h.pointerId&&a.primary&&!a.multiple&&!a.moved&&h.timeStamp-a.time<550&&Math.hypot(h.clientX-a.x,h.clientY-a.y)<a.tolerance,d=a?.label;r.delete(h.pointerId),r.size||(a=null),u&&(d?d.click():e(h))});let c=h=>{r.delete(h.pointerId)&&(a=null)};return t.addEventListener("pointercancel",c),t.addEventListener("lostpointercapture",c),t.addEventListener("wheel",o,{passive:!0,capture:!0}),t.addEventListener("click",h=>{(h.detail>0||h.pointerType)&&h.target.closest?.(".maplabel button")&&(h.preventDefault(),h.stopPropagation())},!0),n}var _S=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(6*i-15)+10)),Id=new V;function Eg(i,t,{now:e=()=>performance.now(),reducedMotion:n=!1}={}){let s=null,r=()=>{s=null};function a(c,h=1200,u=null,d=0){if(r(),t.stopMotion?.(),s={from:i.position.clone(),targetFrom:t.target.clone(),pos:c.pos.clone(),target:c.target.clone(),start:e(),duration:n?0:h,onDone:u,arrivalDelay:n?0:d,orbit:!!c.orbit},s.orbit){s.fromOrbit=new zi().setFromVector3(s.from.clone().sub(s.targetFrom)),s.toOrbit=new zi().setFromVector3(s.pos.clone().sub(s.target));let p=s.toOrbit.theta-s.fromOrbit.theta;s.toOrbit.theta=s.fromOrbit.theta+Math.atan2(Math.sin(p),Math.cos(p))}s.duration||o(s.start)}function o(c){if(!s)return!1;let h=s,u=h.duration?Math.max(0,Math.min(1,(c-h.start)/h.duration)):1,d=_S(u);if(t.target.lerpVectors(h.targetFrom,h.target,d),h.orbit){let p=h.fromOrbit,m=h.toOrbit,y=(v,f)=>v+(f-v)*d;i.position.copy(new V().setFromSpherical(new zi(y(p.radius,m.radius),y(p.phi,m.phi),y(p.theta,m.theta)))).add(t.target)}else{if(h.hop===void 0){h.offFrom=new zi().setFromVector3(h.from.clone().sub(h.targetFrom)),h.offTo=new zi().setFromVector3(h.pos.clone().sub(h.target));let v=h.offTo.theta-h.offFrom.theta;h.offTo.theta=h.offFrom.theta+Math.atan2(Math.sin(v),Math.cos(v));let f=h.offFrom.radius+h.offTo.radius||1;h.hop=Math.min(.45,h.targetFrom.distanceTo(h.target)/f*.5)}let p=h.offFrom,m=h.offTo,y=(v,f)=>v+(f-v)*d;Id.setFromSpherical(new zi(y(p.radius,m.radius)*(1+h.hop*Math.sin(d*Math.PI)),y(p.phi,m.phi),y(p.theta,m.theta))),u===1&&Id.copy(h.pos).sub(h.target),i.position.copy(t.target).add(Id)}return u===1&&c>=h.start+h.duration+h.arrivalDelay&&(s=null,h.onDone?.()),!0}return{move:a,update:o,cancel:r,get active(){return!!s},get destination(){return s}}}function wg(i,t,{width:e,depth:n,heightAt:s,cellSize:r=20,clearance:a=8,isCut:o=()=>!1,automatic:c=()=>!1}){let h=t.update.bind(t),u=new V,d=new V,p=new V,m=new Map,y=t.domElement,v=(R,A)=>Math.abs(R)<=e/2&&Math.abs(A)<=n/2,f=(R,A,I)=>Math.max(A,Math.min(I,R));t.minDistance=10,t.maxDistance=12500,t.minPolarAngle=Math.PI/180,t.maxPolarAngle=Math.PI*.482,t.screenSpacePanning=!1,t.zoomToCursor=!0;function x(R,A){if(A.y>=-1e-5)return null;let I=0,q=t.maxDistance;for(let[pt,Ft]of[["x",e],["z",n]])if(Math.abs(A[pt])<1e-8){if(Math.abs(R[pt])>Ft/2)return null}else{let $=(-Ft/2-R[pt])/A[pt],ct=(Ft/2-R[pt])/A[pt];I=Math.max(I,Math.min($,ct)),q=Math.min(q,Math.max($,ct))}if(q<=I)return null;let P=pt=>R.y+A.y*pt-s(R.x+A.x*pt,R.z+A.z*pt);if(P(I)<=0)return null;let E=Math.max(1,Math.ceil((q-I)*Math.hypot(A.x,A.z)/(r/2))),at=I;for(let pt=1;pt<=E;pt++){let Ft=I+(q-I)*pt/E;if(P(Ft)<=0){for(let $=0;$<14;$++){let ct=(at+Ft)/2;P(ct)>0?at=ct:Ft=ct}return R.clone().addScaledVector(A,(at+Ft)/2)}at=Ft}return null}function C(R=!0){let A=t.target,I=i.position,q=f(A.x,-e/2,e/2)-A.x,P=f(A.z,-n/2,n/2)-A.z;if(A.x+=q,A.z+=P,I.x+=q,I.z+=P,R&&Math.abs(A.y-s(A.x,A.z))>.03){u.copy(A).sub(I).normalize();let at=x(I,u);at&&at.distanceTo(I)>=t.minDistance&&A.copy(at),A.y=s(A.x,A.z)}p.copy(I).sub(A);let E=p.length();(E<t.minDistance||E>t.maxDistance)&&(E<1e-8&&p.set(0,1,0),I.copy(A).add(p.setLength(f(E,t.minDistance,t.maxDistance)))),v(I.x,I.z)&&!o(I.x,I.z)&&(I.y=Math.max(I.y,s(I.x,I.z)+a)),i.lookAt(A),i.updateMatrixWorld()}t.update=(...R)=>{d.copy(i.position);let A=h(...R);return C(!c()),A||d.distanceToSquared(i.position)>1e-10};function M(R,A){let I=y.getBoundingClientRect();i.updateMatrixWorld(),u.set((R-I.left)/I.width*2-1,1-(A-I.top)/I.height*2,1).unproject(i).sub(i.position).normalize(),t.zoomToCursor=!!x(i.position,u)}y.addEventListener("wheel",R=>M(R.clientX,R.clientY),{capture:!0,passive:!0});for(let R of["pointerdown","pointermove"])y.addEventListener(R,A=>{if(R==="pointerdown"&&A.pointerType==="mouse"&&A.button===1&&M(A.clientX,A.clientY),A.pointerType==="touch"&&!(R==="pointermove"&&!m.has(A.pointerId))&&(m.set(A.pointerId,{x:A.clientX,y:A.clientY}),m.size===2)){let[I,q]=[...m.values()];M((I.x+q.x)/2,(I.y+q.y)/2)}},{capture:!0,passive:!0});for(let R of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(R,A=>m.delete(A.pointerId),!0);function T({base:R,scale:A=1,heading:I,polar:q}={}){R||C();let P=(R?.target||t.target).clone();p.copy(R?.pos||i.position).sub(P);let E=new zi().setFromVector3(p);return E.radius=f(E.radius*A,t.minDistance,t.maxDistance),I!==void 0&&(E.theta=-I),q!==void 0&&(E.phi=f(q,t.minPolarAngle,t.maxPolarAngle)),{target:P,pos:new V().setFromSpherical(E).add(P),orbit:!0}}return{pose:T,constrain:C,groundPoint:x}}var Ho=class extends yi{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new xe(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},ka=new V,Tg=new Dn,Ag=new Dn,Rg=new V,Cg=new V,jh=class{constructor(t={}){let e=this,n,s,r,a,o={objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:n,height:s}},this.render=function(m,y){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Tg.copy(y.matrixWorldInverse),Ag.multiplyMatrices(y.projectionMatrix,Tg),h(m,m,y),p(m)},this.setSize=function(m,y){n=m,s=y,r=n/2,a=s/2,c.style.width=m+"px",c.style.height=y+"px"};function h(m,y,v){if(m.isCSS2DObject){ka.setFromMatrixPosition(m.matrixWorld),ka.applyMatrix4(Ag);let f=m.visible===!0&&ka.z>=-1&&ka.z<=1&&m.layers.test(v.layers)===!0;if(m.element.style.display=f===!0?"":"none",f===!0){m.onBeforeRender(e,y,v);let C=m.element;C.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(ka.x*r+r)+"px,"+(-ka.y*a+a)+"px)",C.parentNode!==c&&c.appendChild(C),m.onAfterRender(e,y,v)}let x={distanceToCameraSquared:u(v,m)};o.objects.set(m,x)}for(let f=0,x=m.children.length;f<x;f++)h(m.children[f],y,v)}function u(m,y){return Rg.setFromMatrixPosition(m.matrixWorld),Cg.setFromMatrixPosition(y.matrixWorld),Rg.distanceToSquared(Cg)}function d(m){let y=[];return m.traverse(function(v){v.isCSS2DObject&&y.push(v)}),y}function p(m){let y=d(m).sort(function(f,x){if(f.renderOrder!==x.renderOrder)return x.renderOrder-f.renderOrder;let C=o.objects.get(f).distanceToCameraSquared,M=o.objects.get(x).distanceToCameraSquared;return C-M}),v=y.length;for(let f=0,x=y.length;f<x;f++)y[f].element.style.zIndex=v-f}}};function Pg(){let i=document.querySelector("#gesture-tour"),t=document.querySelector("#tour-open"),e=document.querySelector("#tour-skip"),n=[...i.querySelectorAll(".tour-step")],s=[...i.querySelectorAll(".tour-progress i")],r=matchMedia("(prefers-reduced-motion:reduce)"),a=[],o;function c(){a.forEach(clearTimeout),a=[],cancelAnimationFrame(o)}function h(p){n.forEach((m,y)=>{m.classList.toggle("active",y===p),m.setAttribute("aria-hidden",String(y!==p)),s[y].classList.toggle("active",y===p)})}function u(){c(),i.classList.remove("show"),i.contains(document.activeElement)&&t.focus({preventScroll:!0}),a.push(setTimeout(()=>{i.hidden=!0},r.matches?0:600))}function d(){c(),i.classList.remove("show"),n.forEach(p=>p.classList.remove("active")),i.hidden=!1,i.offsetWidth,h(0),o=requestAnimationFrame(()=>i.classList.add("show")),a.push(setTimeout(()=>h(1),3800)),a.push(setTimeout(()=>h(2),6500)),a.push(setTimeout(u,9300))}return t.addEventListener("click",d),e.addEventListener("click",u),document.addEventListener("keydown",p=>{p.key==="Escape"&&!i.hidden&&u()}),document.addEventListener("pointerdown",p=>{!i.hidden&&p.target instanceof Element&&!p.target.closest("#gesture-tour,#tour-open,#seal")&&u()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&u()}),{start:d,stop:u}}var Lg=new ts,Kh=new V,Ha=class extends zh{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Qe(t,3)),this.setAttribute("uv",new Qe(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Bo(e,6,1);return this.setAttribute("instanceStart",new er(n,3,0)),this.setAttribute("instanceEnd",new er(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Bo(e,6,1);return this.setAttribute("instanceColorStart",new er(n,3,0)),this.setAttribute("instanceColorEnd",new er(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ih(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Lg.setFromBufferAttribute(e),this.boundingBox.union(Lg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Kh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Kh)),Kh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new xe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};hs.line={uniforms:qh.merge([Ae.common,Ae.fog,Ae.line]),vertexShader:`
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
		`};var lo=class extends tr{constructor(t){super({type:"LineMaterial",uniforms:qh.clone(hs.line.uniforms),vertexShader:hs.line.vertexShader,fragmentShader:hs.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var Ig=new V,Dg=new V,Xi=new Fn,qi=new Fn,_r=new Fn,Dd=new V,Ud=new Dn,Yi=new Hh,Ug=new V,Qh=new ts,tu=new vs,vr=new Fn,Mr,Vo;function Ng(i,t,e){return vr.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),vr.multiplyScalar(1/vr.w),vr.x=Vo/e.width,vr.y=Vo/e.height,vr.applyMatrix4(i.projectionMatrixInverse),vr.multiplyScalar(1/vr.w),Math.abs(Math.max(vr.x,vr.y))}function vS(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,c=a;o<c;o++){Yi.start.fromBufferAttribute(s,o),Yi.end.fromBufferAttribute(r,o),Yi.applyMatrix4(e);let h=new V,u=new V;Mr.distanceSqToSegment(Yi.start,Yi.end,u,h),u.distanceTo(h)<Vo*.5&&t.push({point:u,pointOnLine:h,distance:Mr.origin.distanceTo(u),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function MS(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,c=o.attributes.instanceStart,h=o.attributes.instanceEnd,u=Math.min(o.instanceCount,c.count),d=-t.near;Mr.at(1,_r),_r.w=1,_r.applyMatrix4(t.matrixWorldInverse),_r.applyMatrix4(n),_r.multiplyScalar(1/_r.w),_r.x*=r.x/2,_r.y*=r.y/2,_r.z=0,Dd.copy(_r),Ud.multiplyMatrices(t.matrixWorldInverse,a);for(let p=0,m=u;p<m;p++){if(Xi.fromBufferAttribute(c,p),qi.fromBufferAttribute(h,p),Xi.w=1,qi.w=1,Xi.applyMatrix4(Ud),qi.applyMatrix4(Ud),Xi.z>d&&qi.z>d)continue;if(Xi.z>d){let M=Xi.z-qi.z,T=(Xi.z-d)/M;Xi.lerp(qi,T)}else if(qi.z>d){let M=qi.z-Xi.z,T=(qi.z-d)/M;qi.lerp(Xi,T)}Xi.applyMatrix4(n),qi.applyMatrix4(n),Xi.multiplyScalar(1/Xi.w),qi.multiplyScalar(1/qi.w),Xi.x*=r.x/2,Xi.y*=r.y/2,qi.x*=r.x/2,qi.y*=r.y/2,Yi.start.copy(Xi),Yi.start.z=0,Yi.end.copy(qi),Yi.end.z=0;let v=Yi.closestPointToPointParameter(Dd,!0);Yi.at(v,Ug);let f=Xh.lerp(Xi.z,qi.z,v),x=f>=-1&&f<=1,C=Dd.distanceTo(Ug)<Vo*.5;if(x&&C){Yi.start.fromBufferAttribute(c,p),Yi.end.fromBufferAttribute(h,p),Yi.start.applyMatrix4(a),Yi.end.applyMatrix4(a);let M=new V,T=new V;Mr.distanceSqToSegment(Yi.start,Yi.end,T,M),e.push({point:T,pointOnLine:M,distance:Mr.origin.distanceTo(T),object:i,face:null,faceIndex:p,uv:null,uv1:null})}}}var eu=class extends Je{constructor(t=new Ha,e=new lo({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,c=e.count;a<c;a++,o+=2)Ig.fromBufferAttribute(e,a),Dg.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Ig.distanceTo(Dg);let r=new Bo(s,2,1);return t.setAttribute("instanceDistanceStart",new er(r,1,0)),t.setAttribute("instanceDistanceEnd",new er(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Mr=t.ray;let a=this.matrixWorld,o=this.geometry,c=this.material;Vo=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),tu.copy(o.boundingSphere).applyMatrix4(a);let h;if(n)h=Vo*.5;else{let d=Math.max(s.near,tu.distanceToPoint(Mr.origin));h=Ng(s,d,c.resolution)}if(tu.radius+=h,Mr.intersectsSphere(tu)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Qh.copy(o.boundingBox).applyMatrix4(a);let u;if(n)u=Vo*.5;else{let d=Math.max(s.near,Qh.distanceToPoint(Mr.origin));u=Ng(s,d,c.resolution)}Qh.expandByScalar(u),Mr.intersectsBox(Qh)!==!1&&(n?vS(this,e):MS(this,s,e))}};var Va=class extends Ha{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var nu=class extends eu{constructor(t=new Va,e=new lo({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function co(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Rn,h=0;for(let u=0;u<i.length;++u){let d=i[u],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,u),h+=m}}if(e){let u=0,d=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let y=0;y<m.count;++y)d.push(m.getX(y)+u);u+=i[p].attributes.position.count}c.setIndex(d)}for(let u in r){let d=Og(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<d;++p){let m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][p]);let y=Og(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(y)}}return c}function Og(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let a=new t(r),o=0;for(let h=0;h<i.length;++h)a.set(i[h].array,o),o+=i[h].array.length;let c=new Yn(a,e,n);return s!==void 0&&(c.gpuType=s),c}function Fg(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),c={},h={},u=[],d=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let C=0,M=o.length;C<M;C++){let T=o[C],R=i.attributes[T];c[T]=new Yn(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let A=i.morphAttributes[T];A&&(h[T]=new Yn(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized))}let m=t*.5,y=Math.log10(1/t),v=Math.pow(10,y),f=m*v;for(let C=0;C<r;C++){let M=n?n.getX(C):C,T="";for(let R=0,A=o.length;R<A;R++){let I=o[R],q=i.getAttribute(I),P=q.itemSize;for(let E=0;E<P;E++)T+=`${~~(q[d[E]](M)*v+f)},`}if(T in e)u.push(e[T]);else{for(let R=0,A=o.length;R<A;R++){let I=o[R],q=i.getAttribute(I),P=i.morphAttributes[I],E=q.itemSize,at=c[I],pt=h[I];for(let Ft=0;Ft<E;Ft++){let $=d[Ft],ct=p[Ft];if(at[ct](a,q[$](M)),P)for(let et=0,ht=P.length;et<ht;et++)pt[et][ct](a,P[et][$](M))}}e[T]=a,u.push(a),a++}}let x=i.clone();for(let C in i.attributes){let M=c[C];if(x.setAttribute(C,new Yn(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),C in h)for(let T=0;T<h[C].length;T++){let R=h[C][T];x.morphAttributes[C][T]=new Yn(R.array.slice(0,a*R.itemSize),R.itemSize,R.normalized)}}return x.setIndex(u),x}var Nd=new V(-.4,.85,.35).normalize();function iu(i,t,e=0,n=0,s=0){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.translate(e,n,s),r.computeVertexNormals();let a=new un(t),o=r.attributes.normal,c=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let u=.62+.38*Math.max(0,o.getX(h)*Nd.x+o.getY(h)*Nd.y+o.getZ(h)*Nd.z);c[h*3]=a.r*u,c[h*3+1]=a.g*u,c[h*3+2]=a.b*u}return r.deleteAttribute("normal"),r.setAttribute("color",new Yn(c,3)),r}var ei=(i,t,e,n,s,r,a)=>iu(new bi(i,t,e),n,s,r,a),Bg="#e2862b",bS="#f0c8a0",SS="#3b4a63",ES="#7c5b3c",zg="#f3e6c4",Go="#466266",Hg="#943f2d",Vg="#eee8d8",kg="#2e6fd0",wS="#7a4fc9",Od="#26282a";function TS(i){let t=new An;t.add(new Je(co([ei(.3,.36,.19,Bg,0,.64,0),ei(.22,.27,.1,ES,0,.66,.14),ei(.08,.33,.1,"#d27a22",-.195,.625,0),ei(.08,.33,.1,"#d27a22",.195,.625,0),iu(new Wi(.115,8,6),bS,0,.91,0),iu(new Gi(.17,.17,.025,10),zg,0,.975,0),iu(new Gi(.09,.11,.08,10),zg,0,1.02,0)]),i));let e=s=>{let r=new Je(ei(.11,.44,.13,SS,0,-.22,0),i);return r.position.set(s,.46,0),t.add(r),r},n=[e(-.075),e(.075)];return{group:t,px:34,real:1.65,base:[Bg,1,1],box:[-.32,-1.12,.32,.22],swing(s){n[0].rotation.x=s*.55,n[1].rotation.x=-s*.55}}}function AS(i){let t=new An;return t.add(new Je(co([ei(.34,.27,1,kg,0,.195,0),ei(.352,.1,.8,Go,0,.255,.04),ei(.3,.11,.02,Go,0,.25,-.505),ei(.26,.09,.02,Go,0,.26,.505),ei(.351,.025,.98,"#f7f5ee",0,.13,0),ei(.28,.03,.86,"#d9e6f7",0,.345,.02),ei(.36,.1,.14,Od,0,.06,-.32),ei(.36,.1,.14,Od,0,.06,.32),ei(.05,.03,.01,"#ffe9a8",-.11,.12,-.505),ei(.05,.03,.01,"#ffe9a8",.11,.12,-.505)]),i)),{group:t,px:64,real:11,base:[kg,1.05,1.55],pitch:!0,box:[-.55,-.5,.55,.28]}}function RS(i){let t=new An;return t.add(new Je(co([ei(.3,.3,.8,Vg,0,.21,0),ei(.312,.12,.7,Go,0,.25,0),ei(.26,.1,.012,Go,0,.25,-.405),ei(.26,.1,.012,Go,0,.25,.405),ei(.32,.05,.84,Hg,0,.385,0),ei(.24,.06,.6,Od,0,.03,0)]),i)),{group:t,px:64,real:13,base:[wS,.95,1.3],pitch:!0,box:[-.5,-.55,.5,.28]}}function CS(i){let t=new An;return t.add(new Je(co([ei(.12,.07,.2,"#3e514c",0,-.035,0),ei(.035,.24,.035,"#594937",0,-.19,0),ei(.44,.38,.38,Hg,0,-.5,0),ei(.452,.14,.392,Go,0,-.46,0),ei(.36,.04,.32,Vg,0,-.29,0)]),i)),{group:t,px:76,real:3.8,box:[-.3,-.12,.3,.72]}}function Gg(i){let t=new An;t.visible=!1,t.renderOrder=1e6,i.add(t);let e=new us({vertexColors:!0,transparent:!0,fog:!1,toneMapped:!1}),n=new us({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),s=(f,x,C)=>{let M=new un(x),T=f.attributes.position.count,R=new Float32Array(T*4);for(let A=0;A<T;A++)R.set([M.r,M.g,M.b,C],A*4);return f.deleteAttribute("uv"),f.deleteAttribute("normal"),f.setAttribute("color",new Yn(R,4)),f},r=([f,x,C])=>new Je(co([s(new Rh(.34,24),f,.32),s(new Ph(.34,.42,24),"#ffffff",.92)]).rotateX(-Math.PI/2).scale(x,1,C).translate(0,.005,0),n),a={walk:TS(e),bus:AS(e),funicular:RS(e),cable:CS(e)};for(let f of Object.values(a))f.group.rotation.order="YXZ",f.group.visible=!1,t.add(f.group),f.base&&f.group.add(r(f.base));let o=-1,c=f=>{let x=f.info.render.frame;x!==o&&(o=x,f.state.buffers.depth.setMask(!0),f.clearDepth())};t.traverse(f=>{f.isGroup?f.renderOrder=1e6:f.isMesh&&(f.onBeforeRender=c,f.renderOrder=f.material===e?1:0)});let h=null,u=0,d=null,p=0,m=0,y=0,v=new V;return{get visible(){return t.visible},get mode(){return h},show(f,x){f!==h&&(h&&(a[h].group.visible=!1),h=f,a[h].group.visible=!0,t.visible=!0,u=x)},hide(){h&&(a[h].group.visible=!1),t.visible=!1,h=null,d=null,m=0},update(f,x,C,M,T,R,A){if(!h)return;let I=a[h],q=Math.min(1,(T-u)/320),P=q<1?.35+.65*(1+2.2*(q-1)**3+1.2*(q-1)**2):1,E=Math.max(I.real,I.px/A);if(y=E*A,t.position.copy(f),t.scale.setScalar(E*P),x!==null)if(d===null)d=x;else{let at=Math.atan2(Math.sin(x-d),Math.cos(x-d));d+=at*Math.min(1,R*10)}m+=((M?1:0)-m)*Math.min(1,R*8),M&&(p+=R*Math.PI*2*2.3),I.group.rotation.set(I.pitch?Math.max(-.5,Math.min(.5,C)):0,-(d??0),h==="cable"?Math.sin(T/320)*.05*m:0),I.swing?.(Math.sin(p)*m)},screenBox(f,x,C){if(!t.visible||!h||(v.copy(t.position).project(f),v.z<-1||v.z>1))return null;let M=(v.x+1)/2*x,T=(1-v.y)/2*C,R=a[h].box,A=y;return[M+R[0]*A,T+R[1]*A,M+R[2]*A,T+R[3]*A]}}}var Wg={walk:{name:"\u6B65\u884C",color:"#e2862b"},funicular:{name:"\u7F06\u8F66",color:"#7a4fc9"},cable:{name:"\u7D22\u9053",color:"#7a4fc9"},bus:{name:"\u666F\u4EA4\u8F66",color:"#2e6fd0"}},Fd={walk:1,funicular:1.3,cable:1.6,bus:2.5},PS={walk:1,funicular:1.3,cable:1.6,bus:2.4},LS='<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-7.5L14 16v5M8 12l2-4.5 3-.5 2.5 3.5L18 11M10.5 7.8 9 13"/></svg>',IS='<svg viewBox="0 0 24 24"><path d="M3 5.5 21 3M12 4.3V8M6.5 8h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16.5v-7A1.5 1.5 0 0 1 6.5 8zM5 12.5h14"/></svg>',DS='<svg viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="15" rx="2.5"/><path d="M4.5 11h15M8 18.5V21M16 18.5V21"/><circle cx="8.5" cy="15" r=".9"/><circle cx="15.5" cy="15" r=".9"/></svg>',Bd='<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',Xg='<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',US='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',Ga=i=>i>=1e3?`${(i/1e3).toFixed(1)} \u516C\u91CC`:`${Math.round(i/10)*10} \u7C73`;function tn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function qg(i){let{routes:t,world:e,camera:n,controls:s,hAt:r,realH:a=it=>it,fly:o,pose:c,cancelFlight:h,openPanel:u,closeSheetsForRoute:d,onFrame:p,isMobile:m,visibleRect:y}=i,v=document.querySelector("#route-list"),f=document.querySelector("#route-detail"),x=document.querySelector("#route-hud"),C=x.querySelector(".rh-stops"),M=x.querySelector(".rh-bar i"),T=new An;T.renderOrder=5,e.add(T);let R=[],A=null,I=[],q=[],P=null,E=null,at=-1,pt=null,Ft=()=>{clearTimeout(pt),pt=null};function $(it){let xt=it.pts,jt=[],de=it.mode==="cable"?22:2.6,Jt=r(...xt[0])+de,ut=r(...xt.at(-1))+de,G=0,Pt=[];for(let ie=1;ie<xt.length;ie++){let le=Math.hypot(xt[ie][0]-xt[ie-1][0],xt[ie][1]-xt[ie-1][1]);Pt.push(le),G+=le}let Zt=0;for(let ie=0;ie<xt.length;ie++)if(ie>0){let[le,De]=xt[ie-1],[te,Ie]=xt[ie],He=Pt[ie-1],Fe=Math.max(1,Math.ceil(He/6));for(let sn=1;sn<=Fe;sn++){let mn=sn/Fe,dn=le+(te-le)*mn,Cn=De+(Ie-De)*mn,Tn=Zt+He*mn,Gn=r(dn,Cn)+2.6,fi=it.mode==="cable"?Math.max(Gn+12,Jt+(ut-Jt)*(Tn/G)):Gn;jt.push(new V(dn,fi,Cn))}Zt+=He}else jt.push(new V(xt[0][0],it.mode==="cable"?Jt:r(...xt[0])+2.6,xt[0][1]));return jt}function ct(it,xt,jt,de={}){let Jt=new Va;Jt.setPositions(it.flatMap(Pt=>[Pt.x,Pt.y,Pt.z]));let ut=new lo({color:xt,linewidth:jt,transparent:!0,opacity:de.opacity??1,depthTest:de.depthTest??!0,depthWrite:!1,dashed:!!de.dashed,dashSize:9,gapSize:7});ut.resolution.set(innerWidth,innerHeight),R.push(ut);let G=new nu(Jt,ut);return de.dashed&&G.computeLineDistances(),G.renderOrder=de.order??5,G.frustumCulled=!1,T.add(G),G}addEventListener("resize",()=>{for(let it of R)it.resolution.set(innerWidth,innerHeight)});function et(it){ht();let xt=[];it.legs.forEach((Jt,ut)=>Jt.parts.forEach(G=>{let Pt=Wg[G.mode].color,Zt=G.mode!=="walk",ie=G.segments||[{pts:G.pts,estimated:!1}];for(let le of ie){let De=$({...G,pts:le.pts}),te=le.estimated,Ie={dashed:Zt||te};ct(De,Pt,4,{...Ie,depthTest:!1,opacity:.38,order:4}),ct(De,"#ffffff",8.5,{...Ie,order:5}),ct(De,Pt,5,{...Ie,opacity:te?.75:1,order:6});for(let He of De)xt.push({p:He,mode:G.mode,leg:ut})}}));let jt=new Map;it.stops.forEach((Jt,ut)=>{jt.has(Jt.place)||jt.set(Jt.place,{s:Jt,idx:[]}),jt.get(Jt.place).idx.push(ut)});let de=it.stops.length-1;for(let{s:Jt,idx:ut}of jt.values()){let G=tn("div","maplabel route-stop"+(ut.includes(0)?" start":ut.includes(de)?" end":"")),Pt=tn("button"),Zt=tn("span","rs-name",Jt.n);Pt.type="button",Pt.title=Jt.n,Pt.tabIndex=-1,Pt.append(tn("span","rs-num"+(ut.length>1?" multi":""),ut.map(De=>De+1).join("\xB7")),Zt),Pt.onclick=()=>Pe(ut[0]);let ie=tn("i");G.append(Pt,ie);let le=new Ho(G);le.center.set(.5,1),le.position.set(Jt.x,r(Jt.x,Jt.z)+9,Jt.z),T.add(le);for(let De of ut)I[De]=G;q.push({box:G,b:Pt,name:Zt,stem:ie,label:le,lift:0,rank:ut.includes(0)||ut.includes(de)?1:2+ut[0]/100})}vt="",P=he(it,xt),document.body.classList.add("route-on")}function ht(){for(let it of[...T.children])T.remove(it),it.isLine2&&(it.geometry.dispose(),it.material.dispose()),it.isCSS2DObject&&it.element.remove();R.length=0,I=[],q=[],P=null,document.body.classList.remove("route-on")}let vt="",Dt=0,Ct=null,Kt=[],me=-1e9,Rt=new V;function oe(it){if(!q.length)return!1;n.updateMatrixWorld();let xt=n.matrixWorld.elements.map(te=>te.toFixed(1)).join()+n.projectionMatrix.elements.join()+innerWidth+"x"+innerHeight+":"+at+":"+(tt.mode??"");if(xt===vt&&it-Dt<500)return!1;(!Ct||it-me>=500)&&(Ct=y(),Kt=i.covers?.()??[],me=it),vt=xt,Dt=it;let jt=Ct,de=innerWidth,Jt=innerHeight,ut=[],G=[],Pt=I[at],Zt=(te,Ie)=>Ie.some(He=>te[0]<He[2]&&te[2]>He[0]&&te[1]<He[3]&&te[3]>He[1]),ie=(te,Ie)=>[te[0]+Ie,te[1]+Ie,te[2]-Ie,te[3]-Ie],le=[...q].sort((te,Ie)=>(Ie.box===Pt)-(te.box===Pt)||te.rank-Ie.rank),De=tt.screenBox(n,de,Jt);De&&ut.push(De);for(let te of le){!te.bh&&te.b.offsetHeight&&(te.bw=te.b.offsetWidth,te.bh=te.b.offsetHeight,te.h=te.box.offsetHeight-te.lift,te.nw=te.name.offsetWidth,te.nh=te.name.offsetHeight),te.label.getWorldPosition(Rt).project(n),te.on=Rt.z>-1&&Rt.z<1;let Ie=te.bw||26,He=te.bh||26,Fe=(Rt.x+1)/2*de,sn=(1-Rt.y)/2*Jt-(te.h||36)+He/2,mn=Cn=>[Fe-Ie/2,sn-Cn-He/2,Fe+Ie/2,sn-Cn+He/2],dn=0;if(te.on){let Cn=mn(0),Tn=ut.filter(fi=>Zt(ie(Cn,6),[fi])),Gn=Tn.length?Math.max(...Tn.map(fi=>Cn[3]-fi[1]+2)):0;Gn&&Gn<=2*He+6&&mn(Gn)[1]>=jt.top&&!Zt(ie(mn(Gn),4),ut)&&!Zt(mn(Gn),Kt)&&(dn=Math.round(Gn))}te.dot=mn(dn),te.on&&ut.push(te.dot),te.stemBox=te.on?[Fe-4,te.dot[3],Fe+4,(1-Rt.y)/2*Jt+5]:null,te.stemBox&&G.push(te.stemBox),dn!==te.lift&&(te.lift=dn,te.stem.style.height=dn?`${10+dn}px`:""),te.box.classList.toggle("veiled",!!De&&te.on&&Zt([Fe-4,te.dot[3],Fe+4,(1-Rt.y)/2*Jt+6],[De]))}for(let te of le){let Ie=0;if(te.on){let He=te.nw||[...te.name.textContent].length*12+20,Fe=te.nh||22,[sn,mn,dn,Cn]=te.dot,Tn=(mn+Cn)/2,Gn=[[dn+3,Tn-Fe/2,dn+3+He,Tn+Fe/2],[sn-3-He,Tn-Fe/2,sn-3,Tn+Fe/2]],fi=En=>En[0]>=jt.left+4&&En[2]<=jt.right-4&&En[1]>=jt.top+2&&En[3]<=jt.bottom-2,is=G.filter(En=>En!==te.stemBox),ss=En=>fi(En)&&!Zt(En,Kt),Un=Gn.findIndex(En=>ss(En)&&!Zt(En,ut)&&!Zt(En,is));Un<0&&te.box===Pt&&(Un=Gn.findIndex(En=>ss(En)&&!(De&&Zt(En,[De]))),Un<0&&(Un=Gn.findIndex(ss)),Un<0&&(Un=Gn.findIndex(fi)),Un<0&&(Un=Math.max(0,Gn.findIndex(En=>En[0]>=0&&En[2]<=de)))),Un>=0&&(Ie=Un?-1:1,ut.push(Gn[Un]))}te.box.classList.toggle("named",Ie!==0),te.box.classList.toggle("flip",Ie===-1)}return!0}function he(it,xt){let jt=[],de=[],Jt=[],ut=0;xt.forEach((ie,le)=>{le&&(ut+=ie.p.distanceTo(xt[le-1].p)/Fd[ie.mode]),jt.push(ie.p),de.push(ut),Jt.push(ie.mode)});let G=it.stops.map((ie,le)=>{if(le===0)return 0;let De=0,te=1/0,Ie=xt.findLastIndex(He=>He.leg===le-1);for(let He=Math.max(0,Ie-40);He<=Ie;He++){let Fe=Math.hypot(jt[He].x-ie.x,jt[He].z-ie.z);Fe<te&&(te=Fe,De=He)}return de[De]}),Pt=it.legs.map((ie,le)=>de[xt.findLastIndex(De=>De.leg===le)]),Zt=[];for(let ie=1;ie<xt.length;ie++)xt[ie].mode!==xt[ie-1].mode&&xt[ie].leg===xt[ie-1].leg&&Zt.push(de[ie-1]);return{pts:jt,cum:de,modes:Jt,total:ut,stopAt:G,legEnd:Pt,switches:Zt}}function Me(it,xt){let{pts:jt,cum:de}=it,Jt=0,ut=de.length-1;if(xt<=0)return jt[0].clone();if(xt>=de[ut])return jt[ut].clone();for(;ut-Jt>1;){let Pt=Jt+ut>>1;de[Pt]<=xt?Jt=Pt:ut=Pt}let G=(xt-de[Jt])/Math.max(1e-6,de[ut]-de[Jt]);return jt[Jt].clone().lerp(jt[ut],G)}function Te(it,xt){let{cum:jt,modes:de}=it,Jt=0,ut=jt.length-1;if(xt>=jt[ut])return de[ut];for(;ut-Jt>1;){let G=Jt+ut>>1;jt[G]<=xt?Jt=G:ut=G}return de[ut]}function Ve(it){let xt=[];it.legs.forEach(Un=>Un.parts.forEach(En=>En.pts.forEach(([$i,z],yt)=>{(yt%3===0||yt===En.pts.length-1)&&xt.push([$i,z,8,0,0])}))),it.stops.forEach(Un=>xt.push([Un.x,Un.z,9,15,38]));let jt=xt.length,de=xt.reduce((Un,En)=>Un+En[0],0)/jt,Jt=xt.reduce((Un,En)=>Un+En[1],0)/jt,ut=0,G=0,Pt=0;for(let[Un,En]of xt)ut+=(Un-de)**2,G+=(En-Jt)**2,Pt+=(Un-de)*(En-Jt);let Zt=Math.atan2(2*Pt,ut-G)/2*180/Math.PI;for(;Zt-25>90;)Zt-=180;for(;25-Zt>90;)Zt+=180;let ie=52,le=y(),De=innerWidth,te=innerHeight,Ie=22,He=16,Fe={w:le.right-le.left,h:le.bottom-le.top},sn=(le.left+le.right)/2+le.shiftX,mn=(le.top+le.bottom)/2+le.shiftY,dn=new Vi(43,De/te,1,6e4),Cn=new V,Tn=new V,Gn=new V,fi=de,is=Jt,ss=1600;for(let Un=0;Un<30;Un++){let En=c(fi,is,ss,Zt,ie);dn.position.copy(En.pos),dn.lookAt(En.target),dn.updateMatrixWorld();let $i=1/0,z=-1/0,yt=1/0,Ot=-1/0;for(let[on,fn,hn,an,kn]of xt){Cn.set(on,(r(on,fn)+hn)*e.scale.y,fn).project(dn);let Si=(Cn.x+1)/2*De,ai=(1-Cn.y)/2*te;$i=Math.min($i,Si-an),z=Math.max(z,Si+an),yt=Math.min(yt,ai-kn),Ot=Math.max(Ot,ai)}let Ht=Math.max((z-$i)/Math.max(80,Fe.w-2*Ie),(Ot-yt)/Math.max(60,Fe.h-2*He)),Ut=2*ss*Math.tan(43*Math.PI/360)/te,Ue=($i+z)/2-sn,We=(yt+Ot)/2-mn;Tn.setFromMatrixColumn(dn.matrixWorld,0).setY(0).normalize(),Gn.setFromMatrixColumn(dn.matrixWorld,2).negate().setY(0).normalize();let rn=Ut/Math.cos(ie*Math.PI/180);if(fi+=(Tn.x*Ue*Ut-Gn.x*We*rn)*.85,is+=(Tn.z*Ue*Ut-Gn.z*We*rn)*.85,ss=Math.min(12e3,Math.max(250,ss*Math.min(1.8,Math.max(.55,Ht)))),Math.abs(Ht-1)<.01&&Math.abs(Ue)<2&&Math.abs(We)<2)break}return c(fi,is,ss*1.06,Zt,ie)}function je(){if(ze(),!A)return;let it=Ve(A);o(it,1500)}function Pe(it){if(!A)return;ze();let xt=A.stops[it];o(c(xt.x,xt.z,A.id==="tiantai-classic"?420:260,25,55),1300),Ye(it)}function Ye(it){at=it;for(let xt of new Set(I))xt.classList.toggle("active",xt===I[it]);f.querySelectorAll(".rs-stop").forEach(xt=>xt.classList.toggle("active",+xt.dataset.i===it)),be()}let tt=Gg(i.scene??e.parent??e),Se={walk:"\u6B65\u884C",bus:"\u4E58\u666F\u4EA4\u8F66",funicular:"\u4E58\u7F06\u8F66",cable:"\u4E58\u7D22\u9053"},ee={bus:"\u666F\u4EA4\u8F66",funicular:"\u7F06\u8F66",cable:"\u7D22\u9053"},Et=(it,xt)=>xt==="walk"?`\u4E0B${it==="bus"?"\u8F66":ee[it]}\u6B65\u884C`:it==="walk"?`\u4E58${ee[xt]}`:`\u6362\u4E58${ee[xt]}`;function ne(){if(!A||!P)return;Ft(),h(),d(),s.stopMotion?.();let it=Math.min(50,Math.max(22,P.total/90)),xt=A.id==="tiantai-classic"?430:250;E??={s:0,speed:P.total/it,pause:1.2,stop:0,heading:null,dist:xt,camDist:xt},E.paused=!1,Ye(E.stop),be()}function ze(){Ft(),!(!E||E.paused)&&(E.paused=!0,be())}function Le(it){if(E.pause>0)E.pause-=it,E.pause<=0&&(E.switching=!1);else{let Fe=E.s,sn=E.stop+1,mn=sn<P.stopAt.length?P.stopAt[sn]:1/0,dn=Math.min(P.total,Fe+E.speed*it),Cn=P.switches.find(Tn=>Tn>Fe&&Tn<=dn&&Tn<mn);Cn!==void 0?(dn=Cn,E.pause=.8,E.switching=!0):dn>=mn&&(dn=mn,E.stop=sn,E.pause=1.1),E.s=dn,E.stop===sn&&Ye(sn)}let xt=Te(P,E.s),jt=Fd[xt];E.camDist+=(E.dist*PS[O()]-E.camDist)*Math.min(1,it*.7);let de=E.camDist/E.dist,Jt=Me(P,E.s),ut=Me(P,E.s+Math.min(160*(E.speed/90),400*de/jt)),G=Math.atan2(ut.x-Jt.x,-(ut.z-Jt.z));E.heading===null&&(E.heading=G);let Pt=G-E.heading;Pt=Math.atan2(Math.sin(Pt),Math.cos(Pt)),E.heading+=Pt*Math.min(1,it*1.6/de);let Zt=Jt.y*e.scale.y,ie=57*Math.PI/180,le=E.camDist,De=new V(Jt.x,Zt,Jt.z),te=De.clone().add(new V(-Math.sin(E.heading)*le*Math.sin(ie),le*Math.cos(ie),Math.cos(E.heading)*le*Math.sin(ie))),Ie=Math.min(1,it*3.2*jt/de);s.target.lerp(De,Ie),n.position.lerp(te,Ie);let He=E.pause<=0&&E.stop+1<P.stopAt.length;He!==E.moving&&(E.moving=He,He&&(E.swapped=!1),be()),kt(E.s/P.total),E.s>=P.total&&E.pause<=0&&(E=null,Ye(-1),be(!0),pt=setTimeout(()=>{pt=null,u("routes"),f.scrollTop=0,je()},400))}function O(){let it=E.stop,xt=A.legs[it];return xt&&it>0&&E.s<=P.legEnd[it-1]?xt.parts[0].mode:Te(P,E.s)}let U=new V;function gt(it,xt){let jt=O();jt!==E.mode&&(E.fromMode=E.mode,E.mode=jt,E.swapped=!!E.fromMode,tt.show(jt,it),be());let de=Me(P,E.s),Jt=r(de.x,de.z);U.set(de.x,(jt==="cable"?Math.max(de.y,Jt+20):Jt+2.6)*e.scale.y,de.z);let ut=10/Fd[jt],G=Me(P,Math.max(0,E.s-ut)),Pt=Me(P,Math.min(P.total,E.s+ut)),Zt=Math.hypot(Pt.x-G.x,Pt.z-G.z),ie=Zt>1?Math.atan2(Pt.x-G.x,-(Pt.z-G.z)):null,le=Zt>1?Math.atan2((Pt.y-G.y)*e.scale.y,Zt):0,De=innerHeight/(2*Math.max(1,n.position.distanceTo(U))*Math.tan(43*Math.PI/360));tt.update(U,ie,le,!E.paused&&E.pause<=0,it,xt,De)}p((it,xt)=>{if(!E||!P){tt.visible&&tt.hide();return}let jt=Math.min(xt,64)/1e3;E.paused||Le(jt),E&&gt(it,jt)}),s.addEventListener("gesturestart",ze);function ge(it){let xt=tn("button","route-card"+(it.featured?" featured":""));return xt.type="button",xt.append(tn("span","rc-by",it.by),tn("strong","",it.name),tn("span","rc-meta",`${it.duration} \xB7 \u6B65\u884C ${Ga(it.walkM)} \xB7 \u722C\u5347 ${it.climb} \u7C73`)),it.fit&&xt.append(tn("span","rc-fit","\u9002\u5408\uFF1A"+it.fit)),xt.append(tn("span","rc-path",it.stops.map(jt=>jt.n).filter((jt,de,Jt)=>Jt.indexOf(jt)===de).join(" \u2192 "))),xt.onclick=()=>ke(it.id),xt}function ye(){v.replaceChildren(...t.map(ge))}function fe(it){let xt=[],jt=[],de=[],Jt=0;it.legs.forEach((Fe,sn)=>{de.push({s:Jt,i:sn}),Fe.parts.forEach(mn=>{if(mn.mode==="bus")return;let dn=$(mn);dn.forEach((Cn,Tn)=>{(Tn||!xt.length)&&(xt.length&&(Jt+=Math.hypot(Cn.x-dn[Math.max(0,Tn-1)].x,Cn.z-dn[Math.max(0,Tn-1)].z)),xt.push(Jt),jt.push(a(Cn.y-2.6)))})})}),de.push({s:Jt,i:it.stops.length-1});let ut=300,G=64,Pt=Math.min(...jt),Zt=Math.max(...jt),ie=Math.max(40,Zt-Pt),le=Fe=>Fe/Math.max(1,Jt)*ut,De=Fe=>G-6-(Fe-Pt)/ie*(G-16),te=xt.map((Fe,sn)=>`${sn?"L":"M"}${le(Fe).toFixed(1)} ${De(jt[sn]).toFixed(1)}`).join(""),Ie=`<svg viewBox="0 0 ${ut} ${G}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-area" d="${te}L${ut} ${G}L0 ${G}Z"/><path class="pf-line" d="${te}"/>${de.map(Fe=>{let sn=xt.findIndex(dn=>dn>=Fe.s),mn=De(jt[Math.max(0,sn===-1?jt.length-1:sn)]);return`<circle cx="${le(Fe.s).toFixed(1)}" cy="${mn.toFixed(1)}" r="3"/>`}).join("")}</svg>`,He=tn("div","route-profile");return He.innerHTML=Ie,He.append(tn("span","pf-hi",`${Math.round(Zt)} \u7C73`),tn("span","pf-lo",`${Math.round(Pt)} \u7C73`),tn("span","pf-cap","\u6CBF\u9014\u6D77\u62D4")),He}function qe(it){let xt=it.parts.map(ut=>ut.mode==="walk"?`\u6B65\u884C${it.minutesBy!=="\u4F30\u7B97"&&it.parts.length===1?"\u7EA6 "+it.minutes:"\u7EA6 "+ut.minutes} \u5206\u949F \xB7 ${Ga(ut.m)}${ut.up>=15?` \xB7 \u4E0A\u5761 ${ut.up} \u7C73`:ut.down>=15?` \xB7 \u4E0B\u5761 ${ut.down} \u7C73`:""}`:ut.mode==="bus"?`\u5750${ut.line}\u7EA6 ${ut.minutes} \u5206\u949F \xB7 ${Ga(ut.m)}`:`\u5750${ut.line}\u7EA6 ${ut.minutes} \u5206\u949F`),jt=it.parts.flatMap(ut=>ut.segments||[]).filter(ut=>ut.estimated).reduce((ut,G)=>ut+G.m,0),de=it.parts.at(-1)?.segments?.at(-1),Jt=de?.estimated?de.m:0;return xt.join("\uFF0C\u518D")+(jt>=1?` \xB7 \u542B\u7EA6 ${Ga(jt)}\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF08\u672A\u6838\u5B9E\u901A\u884C${Jt>=10?`\uFF0C\u672B\u6BB5\u7EA6 ${Ga(Jt)}`:""}\uFF09`:"")}function Re(it){let xt=it.parts.find(jt=>jt.mode!=="walk")?.mode;return xt==="bus"?DS:xt?IS:LS}function re(it){f.replaceChildren();let xt=tn("div","route-top"),jt=tn("button","route-back","\u5168\u90E8\u8DEF\u7EBF");jt.type="button",jt.onclick=ln,xt.append(jt,tn("span","rc-by",it.by));let de=tn("div","route-stats"),Jt=it.walkMinutes>=60?`\u7EA6 ${(it.walkMinutes/60).toFixed(1)} \u5C0F\u65F6`:`\u7EA6 ${it.walkMinutes} \u5206\u949F`;for(let[Ie,He]of[[it.duration,"\u5168\u7A0B"],[Ga(it.walkM),"\u6B65\u884C"],[Jt,"\u6B65\u884C\u7528\u65F6"],[`${it.climb} \u7C73`,"\u7D2F\u8BA1\u722C\u5347"]]){let Fe=tn("span");Fe.append(tn("b","",Ie),tn("small","",He)),de.append(Fe)}let ut=tn("div","route-actions"),G=tn("button","btn primary route-play");G.type="button",G.innerHTML=Bd,G.append("\u8DEF\u7EBF\u9884\u6F14"),G.onclick=()=>E&&!E.paused?ze():ne();let Pt=tn("button","btn ghost");Pt.type="button",Pt.innerHTML=US,Pt.append("\u770B\u5168\u7A0B"),Pt.onclick=je,ut.append(G,Pt);let Zt=tn("ol","route-steps");it.stops.forEach((Ie,He)=>{let Fe=tn("li","rs-stop");Fe.dataset.i=He;let sn=tn("button");sn.type="button",sn.onclick=()=>Pe(He),sn.append(tn("span","rs-num",String(He+1)),tn("strong","",Ie.n)),Ie.note&&sn.append(tn("small","",Ie.note)),Fe.append(sn),Zt.append(Fe);let mn=it.legs[He];if(mn){let dn=tn("li","rs-leg"),Cn=tn("span","rs-icon");Cn.innerHTML=Re(mn);let Tn=tn("span","rs-leg-text",qe(mn));mn.note&&Tn.append(tn("em","",mn.note)),dn.append(Cn,Tn),Zt.append(dn)}});let ie=tn("ul","route-tips");for(let Ie of it.tips)ie.append(tn("li","",Ie));let le=tn("details","more");le.append(tn("summary","","\u8D44\u6599\u4E0E\u4F9D\u636E")),le.append(tn("p","","\u7EBF\u8DEF\u6CBF\u5730\u56FE\u4E0A\u7684\u6B65\u9053\u3001\u53F0\u9636\u548C\u8857\u9053\u7ED8\u5236\uFF1B\u5730\u56FE\u7F3A\u5931\u5904\u3001\u70B9\u4F4D\u5230\u8DEF\u7F51\u3001\u7A7F\u8FC7\u5E7F\u573A\u548C\u5317\u95E8\u95E8\u697C\u7B49\u5F3A\u5236\u8FDE\u63A5\u6BB5\u6309\u76F4\u7EBF\u793A\u610F\uFF08\u865A\u7EBF\uFF09\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6216\u5DF2\u6838\u5B9E\u53EF\u901A\u884C\u9053\u8DEF\uFF0C\u8BF7\u4EE5\u73B0\u573A\u9053\u8DEF\u4E3A\u51C6\u3002\u6B65\u884C\u65F6\u95F4\u6309\u8DDD\u79BB\u548C\u5761\u5EA6\u4F30\u7B97\uFF08\u53F0\u9636\u7528\u65F6\u589E\u52A0\u4E09\u6210\uFF09\uFF0C\u6BCF\u4E2A\u4EBA\u5FEB\u6162\u4E0D\u540C\uFF1B\u6807\u201C\u4E1A\u4E3B\u63D0\u4F9B\u201D\u7684\u4E3A\u5C45\u4E4B\u6797\u4E1A\u4E3B\u7ED9\u51FA\u7684\u65F6\u95F4\u3002\u7F06\u8F66\u3001\u7D22\u9053\u548C\u666F\u4EA4\u8F66\u7684\u4E58\u5750\u65F6\u95F4\u6309\u7EBF\u8DEF\u957F\u5EA6\u4F30\u7B97\uFF0C\u4E0D\u542B\u6392\u961F\u3002\u5F00\u653E\u548C\u8FD0\u884C\u65F6\u95F4\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6\u3002"));let De=tn("div","links");for(let Ie of it.sources)if(Ie.url){let He=tn("a","",Ie.name);He.href=Ie.url,He.target="_blank",He.rel="noopener",De.append(He)}else De.append(tn("span","",Ie.name));le.append(De);let te=tn("p","route-summary route-legend","\u6A59\u8272\u5B9E\u7EBF\uFF1A\u5730\u56FE\u6B65\u9053\uFF1B\u6A59\u8272\u865A\u7EBF\uFF1A\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF0C\u672A\u6838\u5B9E\u53EF\u901A\u884C\uFF1B\u84DD\uFF0F\u7D2B\u865A\u7EBF\uFF1A\u4E58\u8F66\u6BB5\uFF08\u5176\u4E2D\u76F4\u7EBF\u63A5\u9A73\u89C1\u884C\u7A0B\u63D0\u793A\uFF09\u3002");f.append(xt,tn("h3","route-title",it.name),de,ut,te,tn("p","route-summary",it.summary),fe(it),Zt,tn("h4","","\u51FA\u53D1\u524D\u770B\u770B"),ie,le),f.scrollTop=0}function ke(it){let xt=t.find(de=>de.id===it);if(!xt)return;ze(),E=null,A=xt,at=-1,u("routes"),v.hidden=!0,f.hidden=!1,re(xt),et(xt),gn(xt),Q="",be();let jt=Ve(xt);o(jt,1600),f.focus?.({preventScroll:!0})}function ln(){let it=A,xt=f.contains(document.activeElement);ze(),h(),E=null,A=null,ht(),C.replaceChildren(),f.hidden=!0,v.hidden=!1,be(),xt&&it&&v.children[t.indexOf(it)]?.focus?.({preventScroll:!0})}function ue(it){let xt=it.parts.find(jt=>jt.mode!=="walk");return`${xt?Wg[xt.mode].name:"\u6B65\u884C"} ${it.minutes} \u5206\u949F`}function gn(it){C.replaceChildren(),it.stops.forEach((xt,jt)=>{let de=tn("li","rh-stop"+(jt===0?" start":jt===it.stops.length-1?" end":""));de.dataset.i=jt;let Jt=tn("button");Jt.type="button",Jt.onclick=()=>Pe(jt),Jt.append(tn("span","rs-num",String(jt+1)),tn("span","rh-name",xt.n)),de.append(Jt),C.append(de);let ut=it.legs[jt];if(ut){let G=tn("li","rh-leg");G.dataset.i=jt;let Pt=tn("span","rs-icon");Pt.innerHTML=Re(ut),G.append(Pt,tn("span","",ue(ut))),C.append(G)}})}let Q="";function kt(it){M.style.transform=`scaleX(${Math.max(0,Math.min(1,it)).toFixed(4)})`}function be(it){i.onPlaybackChange?.();let xt=!!E&&!E.paused,jt=xt?"\u6682\u505C\u9884\u6F14":E?"\u7EE7\u7EED\u9884\u6F14":"\u8DEF\u7EBF\u9884\u6F14",de=f.querySelector(".route-play");if(de&&(de.innerHTML=xt?Xg:Bd,de.append(jt)),!A){x.hidden=!0;return}let Jt=A.stops.length,ut=E?E.stop:at,G=!!E?.moving,Pt=A.stops[Math.max(0,ut)],Zt=A.stops[ut+1];x.querySelector("b").textContent=A.short;let ie=(te,Ie,He)=>{let Fe=tn("span","rh-where",te),sn=Ie?He?[tn("span","rh-note",Ie),Fe]:[Fe,tn("span","rh-note",Ie)]:[Fe];E?.paused&&sn.unshift(tn("span","rh-note","\u5DF2\u6682\u505C \xB7\xA0")),x.querySelector("small").replaceChildren(...sn)};E?G&&Zt?ie(`${Se[E.mode]??"\u6B63\u5728"}\u524D\u5F80 ${Zt.n}`):E.switching&&Zt?ie(`\xA0\xB7 \u524D\u5F80 ${Zt.n}`,Et(E.fromMode,E.mode),!0):ie(ut===0?`\u4ECE ${Pt.n} \u51FA\u53D1`:`${ut+1}/${Jt} \u5230\u8FBE ${Pt.n}`,E.swapped?`\xA0\xB7 ${Et(E.fromMode,E.mode)}`:""):ie(ut>=0?`${ut+1}/${Jt} \xB7 ${Pt.n}`:it?"\u9884\u6F14\u5B8C\u6BD5 \xB7 \u53EF\u518D\u770B\u4E00\u6B21":`${Jt} \u7AD9 \xB7 ${A.duration} \xB7 \u70B9 \u25B6 \u5F00\u59CB\u9884\u6F14`);let le=x.querySelector(".rh-play");le.innerHTML=xt?Xg:Bd,le.setAttribute("aria-label",jt),x.hidden=!1,x.classList.toggle("playing",xt),x.classList.toggle("live",!!E);for(let te of C.children){let Ie=+te.dataset.i,He=te.classList.contains("rh-stop");te.classList.toggle("done",!!it||Ie<ut),He?(te.classList.toggle("current",Ie===ut),te.classList.toggle("next",!!E&&Ie===ut+1)):te.classList.toggle("moving",G&&Ie===ut)}kt(E?E.s/P.total:it?1:ut>=0&&P?P.stopAt[ut]/P.total:0);let De=`${A.id}:${ut}:${!!E}`;if(De!==Q&&x.offsetParent){Q=De;let te=C.querySelector(`.rh-stop[data-i="${Math.max(0,ut)}"]`);if(te){let Ie=parseFloat(globalThis.getComputedStyle?.(C).paddingLeft??12);C.scrollTo?.({left:Math.max(0,te.offsetLeft-Ie),behavior:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}}return x.querySelector(".rh-play").onclick=()=>E&&!E.paused?ze():ne(),x.querySelector(".rh-list").onclick=()=>{ze(),u("routes")},x.querySelector(".rh-close").onclick=ln,addEventListener("keydown",it=>{it.key==="Escape"&&E&&ze()}),ye(),{open:ke,close:ln,stopPreview:ze,startPreview:ne,updateLabels:oe,get labelObjects(){return q.map(it=>it.label)},get active(){return A},get previewing(){return!!E&&!E.paused},get canResume(){return!!E?.paused}}}var NS={\u53F2\u6599:"history",\u4FE1\u4EF0:"belief",\u4F20\u8BF4:"legend",\u5EFA\u7B51:"building",\u5730\u8C8C:"building",\u63D0\u793A:"tip"};function $n(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function zd(i){return $n("span","kind k-"+(NS[i]||"tip"),i)}var OS=i=>/^1\d{10}$/.test(i)?`${i.slice(0,3)} ${i.slice(3,7)} ${i.slice(7)}`:i;function Yg(i){let t=$n("p","guide-src");return t.append($n("span","","\u6765\u6E90\uFF1A")),i.forEach((e,n)=>{let s=$n("a","",e.name);s.href=e.url,s.target="_blank",s.rel="noopener",t.append(s),n<i.length-1&&t.append("\uFF1B")}),t}function $g(i){let t=$n("dl","guide-rows");for(let[e,n]of i)t.append($n("dt","",e),$n("dd","",n));return t}function Zg(i,t){let e=i.guide;if(!e){t.replaceChildren($n("p","empty","\u6E38\u89C8\u987B\u77E5\u6682\u65F6\u6CA1\u6709\u52A0\u8F7D\uFF0C\u5237\u65B0\u9875\u9762\u518D\u8BD5\u3002"));return}t.replaceChildren($n("p","guide-intro",`\u51FA\u53D1\u524D\u770B\u770B \xB7 \u5B98\u65B9\u8D44\u6599 ${e.verified} \u6838\u9A8C`));for(let r of e.sections){let a=$n("details","guide-sec"),o=$n("summary"),c=$n("div","guide-body");a.dataset.id=r.id,o.append($n("b","",r.title),$n("small","",r.teaser)),a.append(o,c);for(let[h,u]of r.paras||[]){let d=$n("p","story");d.append(zd(h),u),c.append(d)}if(r.rows?.length&&c.append($g(r.rows)),r.transitHours&&i.transit&&c.append($n("h4","","\u8FD0\u8425\u65F6\u95F4"),$g([...i.transit.routes.map(h=>[h.name,h.hours]),...i.transit.cableways.map(h=>[h.name,h.hours+(h.phone?` \xB7 \u54A8\u8BE2 ${h.phone}`:"")])])),r.items?.length){let h=$n("ul","guide-list");for(let u of r.items)h.append($n("li","",u));c.append(h)}if(r.phones?.length){let h=$n("ul","guide-phones");for(let[u,d,p]of r.phones){let m=$n("li"),y=$n("span","nums");for(let v of d){let f=$n("a","",OS(v));f.href="tel:"+v.replace(/\D/g,""),y.append(f)}m.append($n("span","who",u),y),p&&m.append($n("small","",p)),h.append(m)}c.append(h)}r.note&&c.append($n("p","guide-note",r.note)),r.sources?.length&&c.append(Yg(r.sources)),t.append(a)}let n=$n("div","guide-data");n.append(Yg([{name:"\xA9 OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},{name:"Overture Maps Foundation",url:"https://docs.overturemaps.org/attribution/"}]));let s=$n("button","","\u5730\u56FE\u6570\u636E\u6765\u6E90\u4E0E\u7CBE\u5EA6\u8BF4\u660E");s.id="guide-data",s.type="button",n.append(s),t.append(n)}function Jg(i,t){if(i?.model?.kind!=="entrance-checkpoint")return null;let[e,n]=i.model.front,s=Math.hypot(e,n),r=e/s,a=n/s,o=[i.x,i.z],c=t(...o)+.55,h=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),u=(y,v)=>{let f=y-o[0],x=v-o[1];return[f*a-x*r,f*r+x*a]};return{origin:o,floor:c,fx:r,fz:a,local:u,world:(y,v)=>[o[0]+y*a+v*r,o[1]-y*r+v*a],outer:{x:18,z:14},height:(y,v,f)=>{if(Math.abs(y-o[0])>32||Math.abs(v-o[1])>32)return f;let[x,C]=u(y,v),M=(1-h((Math.abs(x)-10.3)/7.7))*(1-h((Math.abs(C)-6.2)/7.8));if(!M)return f;let T=c-.14-Math.min(.9,Math.max(0,C-2.7)*.45);return f+(T-f)*M},rotation:Math.atan2(r,a),viewAzimuth:Math.atan2(-r,a)*180/Math.PI}}function jg(i,t,e,n,s){let r=[],a=[],o=[],c=i.outer.x*2,h=i.outer.z*2;for(let p=0;p<=h;p++)for(let m=0;m<=c;m++){let[y,v]=i.world(m-i.outer.x,p-i.outer.z);r.push(y,i.height(y,v,t(y,v)),v),a.push((y+e/2)/e,1-(v+n/2)/n)}for(let p=0;p<h;p++)for(let m=0;m<c;m++){let y=p*(c+1)+m,v=y+1,f=y+c+1,x=f+1;o.push(y,f,v,v,f,x)}let u=new Rn;u.setAttribute("position",new Qe(r,3)),u.setAttribute("uv",new Qe(a,2)),u.setIndex(o),u.computeVertexNormals();let d=new Je(u,s);return d.receiveShadow=!0,d}function FS(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff322b",t.font='700 76px "PingFang SC",sans-serif',t.shadowColor="#ef1d16",t.shadowBlur=3,t.fillText("\u4E5D\u534E\u5C71\u98CE\u666F\u533A\u6B22\u8FCE\u60A8",512,48),t.shadowBlur=0,t.fillStyle="#d9cd8f",t.font='700 174px "Kaiti SC","STKaiti","Songti SC",serif',["\u4E5D","\u83EF","\u5C71"].forEach((n,s)=>t.fillText(n,s*224+112,208));let e=new ns(i);return e.colorSpace=On,e.anisotropy=4,new us({map:e,transparent:!0,alphaTest:.16,side:pn,toneMapped:!1})}function Kg(i,t,{signs:e=!0}={}){let n=new An;n.position.set(i.origin[0],i.floor,i.origin[1]),n.rotation.y=i.rotation,n.userData.landmark="\u666F\u533A\u68C0\u7968\u53E3";let s=new bi(1,1,1),r=t("#40332d"),a=t("#373c3a"),o=t("#b9b2a4"),c=t("#9caeae"),h=t("#192626"),u=t("#e5dfcb"),d=t("#658b90"),p=t("#205b9c"),m=(y,v,f,x,C,M,T)=>{let R=new Je(s,T);return R.position.set(y,v+C/2,f),R.scale.set(x,C,M),R.castShadow=R.receiveShadow=!0,n.add(R),R};m(0,-.3,-.65,19.2,.3,7.5,o);for(let y=0;y<5;y++)m(0,-1.3,3.3+y*.4,19.2,1.3-(y+1)*.18,.4,o);m(0,-1.16,5.65,19.2,.15,1.1,o);for(let y of[-9.1,-4.2,4.2,9.1]){let v=Math.abs(y)<5?5.4:4.65;m(y,0,2.7,.7,.8,.7,o),m(y,.8,2.7,.46,v-.8,.46,r),m(y,0,-3.7,.38,3.9,.38,r)}m(0,3.85,-.5,18.8,.2,6.6,a);for(let[y,v,f]of[[0,9.6,5.4],[-6.9,5.7,4.65],[6.9,5.7,4.65]])m(y,f-.35,2.7,v-.6,.35,.5,r),m(y,f,2.8,v,.28,1.65,a);m(0,3.65,2.7,18.4,.23,.32,r),m(0,4.32,3.025,7.95,.93,.18,r),m(0,4.39,3.125,7.72,.78,.035,h);for(let y of[-2.85,0,2.85])m(y,5.68,2.7,.065,1.08,.065,h);for(let y of[-3.1,-1.1,.9,2.9])m(y,0,.35,.38,.98,1.55,c),m(y,.98,.35,.4,.1,1.6,h);for(let y of[-8.5,-5.6]){for(let v of[-3.1,-.6,1.9])m(y,0,v,.065,1.05,.065,h);m(y,1,-.6,.07,.085,5.2,h)}if(m(6.6,0,-.5,3.7,2.65,4.7,u),m(6.6,1.02,1.867,3.38,1.34,.04,d),m(4.73,1.02,-.5,.04,1.34,4.34,d),m(6.6,1,1.904,.09,1.4,.07,r),m(6.6,2.65,-.5,4,.19,4.95,a),m(5.55,0,2.35,.82,1.68,.6,p),m(5.55,1,2.66,.65,.48,.035,u),m(5.55,1.08,2.688,.44,.27,.018,h),e){let y=FS(),v=(f,x,C,M,T,R,A,I,q)=>{let P=new es(M,T),E=P.attributes.uv;for(let pt=0;pt<E.count;pt++)E.setXY(pt,(R+E.getX(pt)*I)/1024,1-(A+(1-E.getY(pt))*q)/512);let at=new Je(P,y);at.position.set(f,x,C),n.add(at)};v(0,4.8,3.152,7.35,.69,0,0,1024,96),[-2.85,0,2.85].forEach((f,x)=>v(f,6.55,2.74,1.85,1.85,x*224,112,224,208))}return n.userData.checkpoint={width:19.2,depth:10.65,height:7.5,steps:5,validators:4,approximateDimensions:!0},n}function Qg(i,t,e){let{width:n,depth:s,front:r}=i,[a,o]=r,c=(Ft,$)=>[i.x+o*Ft+a*$,i.z-a*Ft+o*$],h=-1/0;for(let Ft=-n/2;Ft<=n/2;Ft+=.5)for(let $=-s/2;$<=s/2;$+=.5)h=Math.max(h,t(...c(Ft,$)));h+=.12;let u=new An;u.position.set(i.x,h,i.z),u.rotation.y=Math.atan2(a,o),u.userData.modelId=i.id,u.userData.halfCourt={width:n,depth:s,baskets:1,approximateDimensions:!0};let d=[[-n/2,-s/2],[n/2,-s/2],[n/2,s/2],[-n/2,s/2]],p=[];for(let Ft=0;Ft<4;Ft++){let $=d[Ft],ct=d[(Ft+1)%4],et=Math.ceil(Math.hypot(ct[0]-$[0],ct[1]-$[1]));for(let ht=0;ht<et;ht++){let vt=$.map((me,Rt)=>me+(ct[Rt]-me)*ht/et),Dt=$.map((me,Rt)=>me+(ct[Rt]-me)*(ht+1)/et),Ct=t(...c(...vt))-h-.08,Kt=t(...c(...Dt))-h-.08;p.push(vt[0],0,vt[1],Dt[0],0,Dt[1],vt[0],Ct,vt[1],Dt[0],0,Dt[1],Dt[0],Kt,Dt[1],vt[0],Ct,vt[1])}}let m=new Rn;m.setAttribute("position",new Qe(p,3)),m.computeVertexNormals();let y=new Je(m,e("#96968a",{side:pn}));y.castShadow=y.receiveShadow=!0,u.add(y);let v=document.createElement("canvas");v.width=v.height=512;let f=v.getContext("2d"),x=512/n;f.scale(x,512/s),f.translate(n/2,s/2),f.fillStyle="#78947a",f.fillRect(-n/2,-s/2,n,s),f.fillStyle="#537f91",f.fillRect(-5.75,-5,11.5,10),f.fillStyle="#b8785d",f.fillRect(-1.8,-5,3.6,4),f.strokeStyle="#f5f0df",f.lineWidth=.075,f.strokeRect(-5.75,-5,11.5,10),f.strokeRect(-1.8,-5,3.6,4),f.beginPath(),f.arc(0,-1,1.5,0,Math.PI),f.stroke(),f.save(),f.setLineDash([.2,.2]),f.beginPath(),f.arc(0,-1,1.5,Math.PI,2*Math.PI),f.stroke(),f.restore(),f.beginPath(),f.moveTo(-4.5,-5),f.lineTo(-4.5,-3.95),f.arc(0,-3.95,4.5,Math.PI,0,!0),f.lineTo(4.5,-5),f.stroke(),f.beginPath(),f.arc(0,5,1.2,Math.PI,2*Math.PI),f.stroke();let C=new ns(v);C.colorSpace=On,C.anisotropy=4;let M=new Je(new es(n,s).rotateX(-Math.PI/2),e("#ffffff",{map:C}));M.position.y=.01,M.receiveShadow=!0,u.add(M);let T=new An;T.name="single-basket",u.add(T);let R=new bi(1,1,1),A=e("#42695c"),I=e("#e5e5db"),q=e("#58605a"),P=(Ft,$,ct,et,ht,vt,Dt)=>{let Ct=new Je(R,Dt);return Ct.position.set(Ft,$+ht/2,ct),Ct.scale.set(et,ht,vt),Ct.castShadow=Ct.receiveShadow=!0,T.add(Ct),Ct};P(0,0,-5.2,.65,.15,.55,q),P(0,.15,-5.2,.2,3.45,.2,A),P(0,3.42,-4.75,.16,.16,1.05,A),P(0,2.82,-4.3,1.84,1.09,.1,q),P(0,2.86,-4.24,1.76,1.01,.025,I);for(let Ft of[-.3,.3])P(Ft,3.05,-4.22,.035,.45,.015,q);for(let Ft of[3.05,3.465])P(0,Ft,-4.22,.635,.035,.015,q);let E=new Je(new Oa(.225,.035,6,20),e("#ce603b"));E.rotation.x=Math.PI/2,E.position.set(0,3.05,-3.98),E.castShadow=!0,T.add(E);let at=[];for(let Ft=0;Ft<10;Ft++){let $=Ft*Math.PI/5,ct=(Ft+1)*Math.PI/5;at.push(.225*Math.cos($),3.04,-3.98+.225*Math.sin($),.14*Math.cos(ct),2.63,-3.98+.14*Math.sin(ct)),at.push(.14*Math.cos($),2.63,-3.98+.14*Math.sin($),.14*Math.cos(ct),2.63,-3.98+.14*Math.sin(ct))}let pt=new Rn;return pt.setAttribute("position",new Qe(at,3)),T.add(new Do(pt,new oo({color:"#e8e1cb"}))),u}function t1(i,{cellSize:t=400,enterDistance:e=2100,exitDistance:n=2500}={}){let s=i.geometry,r=s.attributes.position,a=s.index;if(Array.isArray(i.material)||s.groups.length||!r)return null;let o=a?a.count:r.count,c=new Map,h=new V;for(let y=0;y<o;y+=3){let v=a?a.getX(y):y,f=a?a.getX(y+1):y+1,x=a?a.getX(y+2):y+2,C=(r.getX(v)+r.getX(f)+r.getX(x))/3,M=(r.getZ(v)+r.getZ(f)+r.getZ(x))/3,T=Math.floor(C/t)+","+Math.floor(M/t),R=c.get(T);R||(R={indices:[],box:new ts},c.set(T,R)),R.indices.push(v,f,x);for(let A of[v,f,x])R.box.expandByPoint(h.fromBufferAttribute(r,A))}let u=[];for(let{indices:y,box:v}of c.values()){let f=new Rn;for(let[T,R]of Object.entries(s.attributes))f.setAttribute(T,R);f.setIndex(y);let x=v.getCenter(new V),C=0;for(let T of y)C=Math.max(C,h.fromBufferAttribute(r,T).distanceToSquared(x));f.boundingBox=v,f.boundingSphere=new vs(x,Math.sqrt(C));let M=new Je(f,i.material);M.castShadow=i.castShadow,M.receiveShadow=i.receiveShadow,M.renderOrder=i.renderOrder,M.layers.mask=i.layers.mask,M.matrixAutoUpdate=!1,M.visible=!1,M.raycast=()=>{},i.add(M),u.push(M)}let d={...s.drawRange},p=i.raycast;i.raycast=function(y,v){if(!this.visible)return;let{start:f,count:x}=s.drawRange;s.setDrawRange(d.start,d.count);try{p.call(this,y,v)}finally{s.setDrawRange(f,x)}};let m=!1;return{mesh:i,chunks:u,get near(){return m},update(y){let v=m?y<n:y<e;if(v===m)return!1;m=v,s.setDrawRange(d.start,m?0:d.count);for(let f of u)f.visible=m;return!0}}}function BS(i){let t=i.filter(s=>Number.isFinite(s)&&s>0).sort((s,r)=>s-r);if(!t.length)return{mean:0,p90:0,slow:!1,fast:!1};let e=t.reduce((s,r)=>s+r,0)/t.length,n=t[Math.min(t.length-1,Math.floor(t.length*.9))];return{mean:e,p90:n,slow:e>34||n>50,fast:e<19.5&&n<24}}var su=class{constructor(t){this.setCeiling(t,!0)}setCeiling(t,e=!1){this.ceiling=t,this.floor=Math.min(1,t),this.limit=e?t:Math.max(this.floor,Math.min(this.limit,t)),e&&(this.holdUntil=0,this.recoverAfter=0)}pixelRatio(t=!1){return t?this.ceiling:this.limit}observe(t,e){let n=BS(t);if(!n.mean||e<this.holdUntil)return{...n,action:"hold"};let s="hold";return n.slow?(this.recoverAfter=e+15e3,this.limit>this.floor+.01?(this.limit=Math.max(this.floor,Math.round((this.limit-.25)*100)/100),this.holdUntil=e+2500,s="resolution-down"):s="tier-down"):n.fast&&e>=this.recoverAfter&&this.limit<this.ceiling-.01&&(this.limit=Math.min(this.ceiling,Math.round((this.limit+.25)*100)/100),this.holdUntil=e+4e3,this.recoverAfter=e+15e3,s="resolution-up"),{...n,action:s}}};var e1="button,a,input,select,textarea,label,summary";function n1({compact:i,closePanel:t=null}){let e=R=>document.querySelector(R),n=e("#panel"),s=e("#card"),r=e("#settings"),a=r?.querySelector(".settings-wrap"),o=0,c=()=>{dispatchEvent(new Event("sheetchange")),clearTimeout(o),o=setTimeout(()=>dispatchEvent(new Event("sheetchange")),500)},h=[{el:n,watch:n,grow:!0,open:()=>!n.classList.contains("closed"),close:()=>t?t():e("#panel-close")?.click(),grab:(R,A)=>R.closest(".sheet-grip")?"grip":R.closest(e1)?null:A<24?"grip":R.closest(".panel-head")?"head":null},{el:s,watch:s,grow:!0,open:()=>s.classList.contains("show"),close:()=>s.querySelector(":scope > .close")?.click(),grab:(R,A)=>R.closest("button,input,select,textarea,label,summary")?null:A<24?"grip":R.closest(".card-head")?R.closest("a")?null:"head":R.closest(".card-hero")?"hero":null},{el:a,watch:r,grow:!1,open:()=>!r.classList.contains("collapsed"),close:()=>e("#settings-toggle")?.click(),grab:(R,A)=>R.closest(e1)?null:A<24||R.closest(".settings-head")?"head":null}].filter(R=>R.el&&R.watch),u=R=>R.open()&&i()&&R.el.offsetWidth>innerWidth*.6,d=null,p=0,m=R=>{R.style.transition="",R.style.transform=""},y=R=>{try{d.s.el.setPointerCapture(R.pointerId)}catch{}},v=()=>{let R=d.trail[0],A=d.trail[d.trail.length-1];return A[0]>R[0]?(A[1]-R[1])/(A[0]-R[0]):0},f=R=>{let A=R.timeStamp;for(d.trail.push([A,R.clientY]);d.trail.length>2&&A-d.trail[0][0]>100;)d.trail.shift()};function x(R,A){if(A.isPrimary&&A.button===0&&(p=0),d||!A.isPrimary||A.button!==0||!(A.target instanceof Element)||!u(R))return;let I=R.grab(A.target,A.clientY-R.el.getBoundingClientRect().top);I&&(d={s:R,kind:I,id:A.pointerId,x0:A.clientX,y0:A.clientY,drag:!1,trail:[[A.timeStamp,A.clientY]],expanded:R.el.classList.contains("expanded")},I!=="hero"&&y(A))}function C(R){if(!d||R.pointerId!==d.id)return;let A=R.clientX-d.x0,I=R.clientY-d.y0;if(!d.drag){if(Math.hypot(A,I)<8)return;if(d.kind==="hero"&&Math.abs(I)<=Math.abs(A)){d=null;return}d.drag=!0,y(R),d.s.el.style.transition="none"}f(R);let q=d.s.grow&&!d.expanded,P=I>=0?I:q?I>-40?I:Math.max(-64,-40+(I+40)*.2):Math.max(-40,I*.35);d.s.el.style.transform=`translateY(${P}px)`}function M(R){if(!d||R.pointerId!==d.id)return;let{s:A,kind:I,drag:q,expanded:P}=d;if(!q){d=null,I==="grip"&&A.grow&&(p=performance.now()+350,A.el.classList.toggle("expanded"),c());return}f(R);let E=R.clientY-d.y0,at=v(),pt=A.el.offsetHeight;d=null,m(A.el),E>0&&(E>90||at>.6)?P&&A.grow&&E<=pt*.45?(A.el.classList.remove("expanded"),c()):A.close():E<0&&A.grow&&!P&&(E<-50||at<-.5)&&(A.el.classList.add("expanded"),c()),p=performance.now()+350}function T(R){!d||R.pointerId!==d.id||(d.drag&&m(d.s.el),d=null)}for(let R of h){R.el.addEventListener("pointerdown",q=>x(R,q)),R.el.addEventListener("pointermove",C),R.el.addEventListener("pointerup",M),R.el.addEventListener("pointercancel",T),R.el.addEventListener("click",q=>{q.detail===0&&!q.pointerType||performance.now()<p&&(p=0,q.preventDefault(),q.stopPropagation())},!0),R.el.addEventListener("dragstart",q=>{d?.s===R&&q.preventDefault()}),R.grow||R.el.addEventListener("touchmove",q=>{d?.s===R&&d.kind!=="hero"&&q.preventDefault()},{passive:!1});let A=R.open(),I=0;new MutationObserver(()=>{let q=R.open();q!==A&&(A=q,clearTimeout(I),q?I&&(I=0,R.el.classList.remove("expanded"),c()):(d?.s===R&&(m(R.el),d=null),R.el.classList.contains("expanded")&&(I=setTimeout(()=>{I=0,R.open()||(R.el.classList.remove("expanded"),c())},480))))}).observe(R.watch,{attributes:!0,attributeFilter:["class"]})}}var Xt=i=>document.querySelector(i),Li=i=>[...document.querySelectorAll(i)],Wa={get(i){try{return localStorage.getItem("jiuhua."+i)}catch{return null}},set(i,t){try{localStorage.setItem("jiuhua."+i,t)}catch{}}},oi=(i,t,e)=>Math.min(e,Math.max(t,i)),Ii=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function we(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Xa(i){clearTimeout(i._t),i.hidden=!1,i.offsetWidth,i.classList.add("show")}function Wo(i,t=440){i.classList.remove("show"),clearTimeout(i._t),i._t=setTimeout(()=>{i.classList.contains("show")||(i.hidden=!0)},t)}function ru(i){let t=Xt("#toast");t.textContent=i,Xa(t),clearTimeout(ru.t),ru.t=setTimeout(()=>Wo(t,400),3200)}function kd(i){let t=we("div","photo-credit"),e=[i.author&&`\u6444\u5F71\uFF1A${i.author}`,i.takenAt?`\u62CD\u6444\u4E8E ${i.takenAt}`:i.publishedAt?`\u6765\u6E90\u9875\u9762 ${i.publishedAt} \xB7 \u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E`:i.sourceUrl&&"\u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E"].filter(Boolean).join(" \xB7 ");e&&t.append(we("span","",e+" \xB7 "));for(let[n,s]of[[i.sourceName||"\u56FE\u7247\u51FA\u5904",i.sourceUrl],[i.license,i.licenseUrl]]){if(!n||!s)continue;let r=we("a","",n);r.href=s,r.target="_blank",r.rel="noopener noreferrer",t.lastChild?.tagName==="A"&&t.append(" \xB7 "),t.append(r)}return t}function i1({reducedMotion:i,onToggle:t,focusLost:e,restoreFocus:n,fallbackFocus:s}){function r(o,c,h="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",u=[],d=document.activeElement){let p=Xt("#viewer"),m=p.querySelector(".viewer-strip"),y=p.querySelector(".viewer-count"),v=p.querySelector(".viewer-prev"),f=p.querySelector(".viewer-next");p.classList.contains("show")||(p._opener=d),p.setAttribute("aria-label",h+"\u7167\u7247");let x=p.querySelector(".viewer-caption");x||(x=we("div","viewer-caption"),x.onclick=I=>I.stopPropagation(),p.append(x));let C=o.map((I,q)=>{let P=we("img");return P.alt=u[q]?.alt||h+" \xB7 "+(q+1),P.decoding="async",P}),M=I=>{let q=C[I];q&&!q.hasAttribute("src")&&(q.src=o[I])};m.replaceChildren(...C.map(I=>{let q=we("div","slide");return q.append(I),q}));let T=()=>oi(Math.round(m.scrollLeft/Math.max(1,m.clientWidth)),0,o.length-1),R=()=>{let I=T();M(I),y.textContent=`${I+1} / ${o.length}`,x.replaceChildren();let q=u[I];x.hidden=!q,q&&(x.append(we("span","",q.alt)),q.sourceUrl&&x.append(kd(q)));let P=document.activeElement;v.hidden=f.hidden=o.length<2,v.disabled=I===0,f.disabled=I===o.length-1,(P===v&&v.disabled||P===f&&f.disabled)&&(f.disabled&&v.disabled?p.querySelector(".viewer-close"):P===v?f:v).focus({preventScroll:!0})};m.onscroll=R;let A=I=>{let q=oi(T()+I,0,o.length-1);M(q),m.scrollTo({left:q*m.clientWidth,behavior:i?"auto":"smooth"})};p._go=A,v.onclick=I=>{I.stopPropagation(),A(-1)},f.onclick=I=>{I.stopPropagation(),A(1)},p.onclick=a,Xa(p),m.scrollLeft=c*m.clientWidth,R(),t(),p.querySelector(".viewer-close").focus({preventScroll:!0})}function a(){let o=Xt("#viewer"),c=o._opener,h=o.contains(document.activeElement);o._opener=null,Wo(o,260),t(),(h||e())&&n(c,s())}return{open:r,close:a}}function s1({W:i,D:t,stats:e,transit:n,places:s}){let r=s.filter(o=>o.searchable&&["service","transport"].includes(o.category)).length,a=s.filter(o=>["sight","nature","village"].includes(o.category)).length;return`<p>\u672C\u6B21\u66F4\u65B0\uFF1A2026 \u5E74 9 \u6708 28 \u65E5\u3002\u8986\u76D6\u7EA6 ${(i/1e3).toFixed(2)} \xD7 ${(t/1e3).toFixed(2)} \u516C\u91CC\uFF0C\u91CD\u70B9\u4E3A\u4E5D\u534E\u8857\u3001\u767E\u5C81\u5BAB\u3001\u95F5\u56ED\u3001\u5929\u53F0\u4E0E\u82B1\u53F0\u3002\u5B83\u662F\u4F9D\u636E\u516C\u5F00\u8D44\u6599\u91CD\u5EFA\u7684\u53EF\u4EA4\u4E92\u6A21\u578B\uFF0C\u4E0D\u662F\u503E\u659C\u6444\u5F71\u6216\u5B9E\u6D4B\u6210\u679C\u3002</p>
<table><tr><th>\u5185\u5BB9</th><th>\u4F9D\u636E\u4E0E\u7CBE\u5EA6</th></tr>
<tr><td>\u5C45\u4E4B\u6797\u6C11\u5BBF</td><td>\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u4E0E\u822A\u62CD\u56FE\u624B\u5DE5\u5EFA\u6A21\uFF1B\u73B0\u6709\u536B\u661F\u5F71\u50CF\u65E9\u4E8E\u65B0\u5EFA\uFF0C\u843D\u4F4D\u6309\u95E8\u724C\u987A\u5E8F\u4F30\u8BA1\uFF0C\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002</td></tr>
<tr><td>${e.buildings} \u4E2A\u5EFA\u7B51\u8F6E\u5ED3</td><td>${e.osmBuildings} \u4E2A OpenStreetMap \u8F6E\u5ED3 + ${e.supplementaryBuildings} \u4E2A Overture \u5F71\u50CF\u8BC6\u522B\u8865\u5145\u8F6E\u5ED3\u3002\u697C\u5C42\u3001\u5899\u8272\u3001\u74E6\u8272\u3001\u9A6C\u5934\u5899\u3001\u62AB\u6A90\u3001\u5E97\u9762\u6309\u7247\u533A\u89C4\u5F8B\u5206\u914D\uFF08${e.levelsRankedByGlobfp||0} \u680B\u7684\u697C\u5C42\u9AD8\u4F4E\u987A\u5E8F\u53C2\u8003 3D-GloBFP \u4F30\u7B97\u9AD8\u5EA6\uFF09\uFF0C\u89C4\u5F8B\u6765\u81EA\u89C4\u5212\u6587\u4EF6\u4E0E\u516C\u5F00\u7167\u7247\uFF0C\u9010\u680B\u672A\u5B9E\u6D4B\u3002\u70B9\u5EFA\u7B51\u53EF\u770B\u4F9D\u636E\u3002</td></tr>
<tr><td>\u5730\u70B9\u6807\u6CE8</td><td>\u5BFA\u5E99 ${e.temples} \xB7 \u666F\u70B9\u5C71\u6C34\u4E0E\u6751\u843D ${a} \xB7 \u516C\u5171\u8BBE\u65BD ${r}\uFF08\u8F66\u7AD9\u3001\u7D22\u9053\u3001\u505C\u8F66\u573A\u3001\u516C\u5395\u3001\u6E38\u5BA2\u4E2D\u5FC3\u3001\u6D3E\u51FA\u6240\u3001\u533B\u9662\u7B49\uFF09\uFF1B\u53E6\u6709 ${e.halls} \u5904\u6BBF\u5802\u5C0F\u6807\u6CE8\u3002\u591A\u4E2A\u5E73\u53F0\u7684\u540C\u4E00\u5730\u70B9\u5DF2\u5408\u5E76\u3002\u9664\u5C45\u4E4B\u6797\u5916\uFF0C\u5176\u4ED6\u5546\u5BB6\u70B9\u4F4D\u5DF2\u4ECE\u5730\u56FE\u6570\u636E\u4E0E\u641C\u7D22\u4E2D\u79FB\u9664\u3002</td></tr>
<tr><td>\u771F\u5B9E\u5730\u5F62</td><td>Copernicus GLO-30\uFF082011\u20132015 \u96F7\u8FBE\u6D4B\u91CF\uFF09\uFF0C257\xD7257 \u7F51\u683C\u7EA6 21 m \u95F4\u8DDD\uFF1B\u4E0E SRTM \u76F8\u6BD4\u5CF0\u9876\u548C\u7D22\u9053\u9AD8\u5DEE\u66F4\u63A5\u8FD1\u5B98\u65B9\u6570\u636E\u3002\u5C40\u90E8\u4E0E\u5176\u4ED6\u9AD8\u7A0B\u6E90\u76F8\u5DEE 30 m \u4EE5\u4E0A\u7684\u683C\u70B9\u53D6\u56DB\u6E90\u4E2D\u4F4D\u6570\u3002\u4ECD\u662F\u8868\u9762\u6A21\u578B\uFF08\u542B\u6811\u51A0\uFF09\u3002</td></tr>
<tr><td>\u4E3B\u8981\u5BFA\u9662</td><td>\u5316\u57CE\u5BFA\u3001\u7947\u56ED\u5BFA\u3001\u8089\u8EAB\u5B9D\u6BBF\u3001\u767E\u5C81\u5BAB\u3001\u65C3\u6A80\u7985\u6797\u7B49\u7684\u5899\u8272\u3001\u74E6\u8272\u3001\u5C4B\u9876\u5F62\u5F0F\u4F9D\u636E\u5B98\u65B9\u89C4\u5212\u3001\u516C\u5F00\u7167\u7247\u4E0E\u536B\u661F\u5F71\u50CF\uFF1B\u6BBF\u4F53\u6BD4\u4F8B\u3001\u7EC6\u90E8\u4ECD\u5C5E\u590D\u539F\u3002</td></tr></table>
<h3>\u666F\u533A\u4EA4\u901A\uFF08\u5B98\u7F51 ${n?.retrieved||""}\uFF09</h3>${(n?.routes||[]).map(o=>`<p><b>${o.name}</b>\u3000${o.hours}<br><small>${o.stops.join(" \u2192 ")}${o.note?"\u3002"+o.note:""}</small></p>`).join("")}<p>${(n?.cableways||[]).map(o=>`${o.name} ${o.hours}`).join("\u3000\xB7\u3000")}<br><small>\u65C5\u6E38\u54A8\u8BE2 ${n?.hotlines?.\u65C5\u6E38\u54A8\u8BE2\u6295\u8BC9||""} \xB7 \u7D27\u6025\u6551\u63F4 ${n?.hotlines?.\u7D27\u6025\u6551\u63F4||""} \xB7 \u5C1A\u65E0\u516C\u5F00\u5750\u6807\u7684\u7AD9\u70B9\uFF1A${(n?.unlocatedStops||[]).join("\u3001")}</small></p>
<h3>\u5750\u6807\u4E0E\u6570\u636E\u8D28\u91CF</h3><p>\u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u7B49\u5E73\u53F0\u7684 GCJ-02 \u5750\u6807\u5747\u7528 coordtransform \u6362\u7B97\u4E3A WGS84\uFF0C\u539F\u59CB\u5750\u6807\u4FDD\u5B58\u5728\u6570\u636E\u4E2D\uFF1B\u6BCF\u4E2A\u6570\u636E\u96C6\u90FD\u7ECF\u8FC7\u72EC\u7ACB\u62BD\u68C0\u3002\u7EF4\u57FA\u6570\u636E\u7B49\u5F00\u653E\u6570\u636E\u4E2D\u7EA6 1 km \u504F\u79FB\u7684\u5BFA\u5E99\u70B9\uFF08\u767E\u5EA6\u5750\u6807\u8BEF\u6807\u4E3A WGS84\uFF09\u672A\u7528\u4E8E\u5B9A\u4F4D\u3002\u5730\u70B9\u5B9A\u4F4D\u4F9D\u636E\u53EF\u5728\u7B80\u4ECB\u5361\u7684\u201C\u8D44\u6599\u4E0E\u4F9D\u636E\u201D\u4E2D\u67E5\u770B\u3002</p>
<h3>\u8D44\u6599\u4E0E\u8BB8\u53EF</h3><p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors / ODbL</a> \xB7 <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps\uFF1A\u5EFA\u7B51 ODbL\uFF1B\u5730\u70B9 CDLA-Permissive 2.0</a> \xB7 <a href="https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model" target="_blank" rel="noopener">Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018\uFF0C\u7531 ESA \u5728 Copernicus \u8BA1\u5212\u4E0B\u63D0\u4F9B</a> \xB7 <a href="https://www.jiuhuashan.gov.cn/file_cz/54/202506/202506269aaa0b14711f440284eefd14e047a66e.pdf" target="_blank" rel="noopener">\u4E5D\u534E\u5C71\u5B98\u65B9\u5730\u8D28\u516C\u56ED\u89C4\u5212</a> \xB7 <a href="https://doi.org/10.5194/essd-16-5357-2024" target="_blank" rel="noopener">3D-GloBFP \u5EFA\u7B51\u9AD8\u5EA6\uFF08Che \u7B49 2024\uFF0CCC BY 4.0\uFF09</a>\uFF0C\u4EC5\u7528\u4E8E\u540C\u7247\u533A\u5185\u697C\u5C42\u9AD8\u4F4E\u6392\u5E8F \xB7 \u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u516C\u5F00\u9875\u9762\uFF08\u9010\u6761\u94FE\u63A5\u89C1\u5730\u70B9\u5361\u7247\uFF09</p><p>\u8865\u5145\u5EFA\u7B51\u7531 Qian Shi \u7B49\u7684\u4E1C\u4E9A\u5EFA\u7B51\u6570\u636E\u7ECF Overture \u63D0\u4F9B\uFF0C\u539F\u59CB\u6570\u636E\u4E3A <a href="https://doi.org/10.5281/zenodo.8174931" target="_blank" rel="noopener">CC BY 4.0</a>\uFF1B\u672C\u9879\u76EE\u505A\u4E86\u88C1\u526A\u3001\u53BB\u91CD\u4E0E\u5C4B\u9876\u91CD\u5EFA\u3002\u5B98\u65B9\u7167\u7247\u4E0E\u516C\u5F00\u7167\u7247\u4EC5\u7528\u4E8E\u5F52\u7EB3\u5916\u89C2\u89C4\u5F8B\uFF0C\u672A\u4F5C\u4E3A\u8D34\u56FE\u3002</p>`}function zS(i,t,{W:e,D:n}){let{longitude:s,latitude:r,accuracy:a}=i;if(![s,r,a].every(Number.isFinite)||Math.abs(s)>180||Math.abs(r)>90||a<0)return null;let{origin:o,kx:c,ky:h}=t;if(!o||![o.lon,o.lat,c,h,e,n].every(Number.isFinite)||c<=0||h<=0||e<=0||n<=0)return null;let u=(s-o.lon)*c,d=(o.lat-r)*h;return{x:u,z:d,accuracy:a,inside:Math.abs(u)<=e/2&&Math.abs(d)<=n/2}}function r1({geo:i,terrain:t,onChange:e,geolocation:n=navigator.geolocation,secure:s=window.isSecureContext,doc:r=document,win:a=window,now:o=Date.now,schedule:c=setInterval,unschedule:h=clearInterval,maxAccuracy:u=100,maxAge:d=3e4,retainAge:p=12e4,retryAfter:m=6e4,maxRetryAfter:y=24e4}){let v=!1,f=!1,x=null,C=0,M=null,T="",R=0,A=null,I=0,q=m,P=0,E=null,at=!1,pt=null,Ft=5e3,$=()=>A&&o()-R<=p?A:null,ct=()=>A&&o()-R<=d;function et(Ve,je=null,Pe=!1){let Ye=Ve!==T;T=Ve;let tt=je&&E?.point&&Math.hypot(je.x-E.point.x,je.z-E.point.z)<1&&Math.ceil(je.accuracy/10)===Math.ceil(E.point.accuracy/10);!Ye&&E?.enabled===v&&E.fresh===Pe&&(!je&&!E.point||tt)||(E={state:T,point:je,enabled:v,changed:Ye,fresh:Pe},e(E))}function ht(){C++,x!==null&&(n.clearWatch(x),x=null)}function vt(){pt=null,ht(),M!==null&&(h(M),M=null)}function Dt(){A=null,R=0,P=0,at=!1,Ft=5e3}function Ct(){!at&&pt===null&&(pt=o()+Ft)}function Kt(){v&&(v=!1,vt(),Dt(),et("off"))}function me(){pt=null,ht(),I=o();let Ve=C;et("waiting",$());try{let je=n.watchPosition(Pe=>{if(Ve!==C||!v||r.hidden)return;if(I=o(),!Number.isFinite(Pe.timestamp)||o()-Pe.timestamp>d||Pe.timestamp>o()+5e3){Ct(),et("stale",$());return}let Ye=zS(Pe.coords,i,t);if(!Ye){Ct(),et("unavailable",$());return}if(Ye.accuracy>u){P++,(Ye.accuracy>u*2||P>=3)&&(A=null,R=0),et(Ye.accuracy>=1e3?"approximate":"inaccurate",$());return}P=0,q=m,at=!0,pt=null,Ft=5e3,A=Ye.inside?Ye:null,R=Pe.timestamp,et(Ye.inside?"inside":"outside",A,!!A)},Pe=>{Ve!==C||!v||r.hidden||(Pe.code===1?(v=!1,vt(),Dt(),et("denied")):(Ct(),et(Pe.code===3?"timeout":"unavailable",$())))},{enableHighAccuracy:!0,maximumAge:0,timeout:15e3});Ve===C&&v?x=je:n.clearWatch(je)}catch{v=!1,vt(),Dt(),et("unavailable")}}function Rt(){if(!v||r.hidden)return;if(pt!==null){o()>=pt&&(Ft=Math.min(6e4,Ft*2),me());return}let Ve=$();T==="inside"&&!ct()?et("stale",Ve):E?.point&&!Ve&&et(T),o()-I>=q&&(q=Math.min(y,q*2),me())}function oe(){M=c(Rt,5e3),me()}function he(){if(!(v||f)){if(!s){et("insecure");return}if(!n){et("unsupported");return}Dt(),q=m,v=!0,r.hidden?et("paused"):oe()}}function Me(){v&&(vt(),r.hidden?et("paused",$()):oe())}function Te(){v&&Kt()}return r.addEventListener("visibilitychange",Me),a.addEventListener("pagehide",Te),{start:he,stop:Kt,get enabled(){return v},destroy(){Kt(),f=!0,r.removeEventListener("visibilitychange",Me),a.removeEventListener("pagehide",Te)}}}var Xo=(i,t,e)=>Math.min(e,Math.max(t,i));function o1(i,{onScrubStart:t,onScrub:e,onCommit:n,onCancel:s,onSelect:r,reducedMotion:a=!1}={}){let o=i.querySelector(".ruler-scale"),c=i.querySelector(".ruler-knob"),h=i.querySelector(".ruler-read"),u=i.querySelector(".ruler-alt b"),d=[...i.querySelectorAll(".ruler-stop")],p=[],m=[],y=null,v=null,f="";function x(){let et=p.length;if(!et)return;let ht=p[et-1].alt,vt=p[0].alt,Dt=Math.max(1,ht-vt),Ct=Math.min(.2,.9/Math.max(1,et-1));m=p.map(me=>.05+(1-(me.alt-vt)/Dt)*.9);for(let me=et-2;me>=0;me--)m[me]=Math.max(m[me],m[me+1]+Ct);if(m[0]-.95>0){let me=.9/(m[0]-m[et-1]);m=m.map(Rt=>.05+(Rt-m[et-1])*me)}p.forEach((me,Rt)=>{me.button.style.top=(m[Rt]*100).toFixed(2)+"%"}),o.innerHTML="";for(let me=Math.ceil(vt/100)*100;me<=ht;me+=100){let Rt=document.createElement("i");Rt.className="major",Rt.style.top=(C(T(me))*100).toFixed(2)+"%",o.append(Rt)}c.setAttribute("aria-valuemin",Math.round(vt)),c.setAttribute("aria-valuemax",Math.round(ht))}let C=et=>{let ht=Xo(Math.floor(et),0,m.length-2),vt=et-ht;return m[ht]+(m[ht+1]-m[ht])*vt};function M(et){et=Xo(et,m[m.length-1],m[0]);for(let ht=0;ht<m.length-1;ht++)if(et<=m[ht]&&et>=m[ht+1])return ht+(m[ht]-et)/(m[ht]-m[ht+1]||1);return 0}function T(et){et=Xo(et,p[0].alt,p[p.length-1].alt);for(let ht=0;ht<p.length-1;ht++)if(et<=p[ht+1].alt)return ht+(et-p[ht].alt)/(p[ht+1].alt-p[ht].alt||1);return p.length-1}let R=et=>{let ht=Xo(Math.floor(et),0,p.length-2),vt=et-ht;return p[ht].alt+(p[ht+1].alt-p[ht].alt)*vt},A=et=>Xo(Math.round(et),0,p.length-1);function I(et,ht,vt){let Dt=C(et);i.style.setProperty("--ky",(Dt*100).toFixed(3)+"%");let Ct=Math.round(ht);Ct!==v&&(v=Ct,u.textContent=`${Ct} m`,h.querySelector("b").textContent=`${Ct} m`,c.setAttribute("aria-valuenow",Math.round(Xo(Ct,p[0].alt,p.at(-1).alt))),c.setAttribute("aria-valuetext",`\u6D77\u62D4\u7EA6 ${Ct} \u7C73`)),h.querySelector("small").textContent=vt}function q(et){p=et.map(ht=>({...ht,button:d.find(vt=>vt.dataset.view===ht.view)})).filter(ht=>ht.button).sort((ht,vt)=>ht.alt-vt.alt),x(),y||P(p[0].alt)}function P(et){if(y||!p.length)return;let ht=T(et),vt=A(ht),Dt=Math.abs(ht-vt)<.12&&Math.abs(et-p[vt].alt)<40;I(ht,et,Dt?p[vt].name:"")}function E(et){f=et||"";for(let ht of d)ht.classList.toggle("active",ht.dataset.view===f)}function at(et){let ht=i.getBoundingClientRect();return M((et.clientY-ht.top)/ht.height)}function pt(et){!p.length||y||et.button>0||(et.preventDefault(),c.setPointerCapture(et.pointerId),y={id:et.pointerId,u:M(parseFloat(i.style.getPropertyValue("--ky"))/100||m[0])},i.classList.add("dragging"),t?.(p),Ft(et))}function Ft(et){if(!y||et.pointerId!==y.id)return;let ht=at(et);y.u=ht;let vt=A(ht),Dt=R(ht);I(ht,Dt,p[vt].name);for(let Ct of p)Ct.button.classList.toggle("near",Ct===p[vt]);e?.(ht,p)}function $(et){if(!y||et.pointerId!==y.id)return;let ht=A(y.u);y=null,i.classList.remove("dragging");for(let vt of p)vt.button.classList.remove("near");I(ht,p[ht].alt,p[ht].name),n?.(p[ht].view)}function ct(){if(!y)return;let et=y.id;y=null,i.classList.remove("dragging");for(let ht of p)ht.button.classList.remove("near");c.hasPointerCapture?.(et)&&c.releasePointerCapture(et),s?.()}return c.addEventListener("pointerdown",pt),c.addEventListener("lostpointercapture",ct),i.addEventListener("pointerdown",et=>{(et.target===i||et.target===o||et.target.parentNode===o)&&pt(et)}),i.addEventListener("pointermove",Ft),i.addEventListener("pointerup",$),i.addEventListener("pointercancel",ct),c.addEventListener("keydown",et=>{if(et.key==="Home"||et.key==="End"){et.preventDefault(),r?.(p[et.key==="Home"?0:p.length-1]?.view);return}let ht={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[et.key];if(!ht||!p.length)return;et.preventDefault();let vt=Math.round(T(v??p[0].alt)),Dt=Xo(vt+ht,0,p.length-1);r?.(p[Dt].view)}),d.forEach(et=>et.addEventListener("click",()=>r?.(et.dataset.view))),a&&i.classList.add("reduced"),{setStops:q,setFromMap:P,setActive:E,cancel:ct,get dragging(){return!!y}}}function a1(i,{onSelect:t,reducedMotion:e=!1}={}){let n=i.querySelector(".lens-track"),s=[...n.querySelectorAll("[data-lens]")],r="town",a=!1,o=!1,c=null,h=!1,u=0,d=0,p=T=>T.offsetLeft+T.offsetWidth/2,m=T=>p(T)-n.clientWidth/2;function y(){d=0;let T=n.scrollLeft+n.clientWidth/2;for(let R of s){let A=(p(R)-T)/n.clientWidth,I=Math.abs(A);R.style.transform=`perspective(350px) rotateY(${-A*65}deg) scale(${Math.max(.65,1.16-I*.72)})`,R.style.opacity=String(Math.max(.22,1-I*1.55))}}function v(){d||(d=requestAnimationFrame(y))}function f(T,{center:R=!0,smooth:A=!1}={}){let I=s.find(q=>q.dataset.lens===T);if(!I){s.forEach(q=>q.removeAttribute("aria-current"));return}r=T,s.forEach(q=>{q===I?q.setAttribute("aria-current","true"):q.removeAttribute("aria-current")}),R&&!o&&n.scrollTo({left:m(I),behavior:A&&!e?"smooth":"auto"}),v()}function x(T,R){clearTimeout(u),a=!1,f(T,{smooth:!0}),t?.(T,R)}function C(){clearTimeout(u),u=setTimeout(()=>{if(!a||o)return;let T=n.scrollLeft+n.clientWidth/2,R=s.reduce((A,I)=>Math.abs(p(A)-T)<Math.abs(p(I)-T)?A:I);x(R.dataset.lens,"scroll")},140)}n.addEventListener("scroll",()=>{v(),a&&C()},{passive:!0}),n.addEventListener("pointerdown",T=>{T.button>0||(a=!0,o=!0,h=!1,clearTimeout(u),T.pointerType==="mouse"&&(c={id:T.pointerId,x:T.clientX,left:n.scrollLeft}))}),n.addEventListener("pointermove",T=>{if(!c||c.id!==T.pointerId)return;let R=T.clientX-c.x;Math.abs(R)>4&&(h=!0,n.setPointerCapture(T.pointerId),n.classList.add("dragging"),n.scrollLeft=c.left-R)});function M(T){T?.pointerType==="touch"&&(T.type==="pointercancel"||T.type==="lostpointercapture")||(o=!1,c=null,n.classList.remove("dragging"),C())}return n.addEventListener("touchstart",()=>{o=!0,a=!0,clearTimeout(u)},{passive:!0}),n.addEventListener("touchend",T=>{T.touches.length||M()},{passive:!0}),n.addEventListener("touchcancel",()=>{o=!1,a=!1,clearTimeout(u)},{passive:!0}),n.addEventListener("pointerup",M),n.addEventListener("pointercancel",M),n.addEventListener("lostpointercapture",M),n.addEventListener("click",T=>{if(h){T.preventDefault();return}let R=T.target.closest("[data-lens]");R&&x(R.dataset.lens,"click")}),n.addEventListener("wheel",T=>{Math.abs(T.deltaY)>Math.abs(T.deltaX)?(T.preventDefault(),a=!0,n.scrollLeft+=T.deltaY,C()):a=!0},{passive:!1}),n.addEventListener("keydown",T=>{let R=s.findIndex(A=>A.dataset.lens===r);if(T.key==="ArrowRight")R++;else if(T.key==="ArrowLeft")R--;else if(T.key==="Home")R=0;else if(T.key==="End")R=s.length-1;else return;T.preventDefault(),R=Math.max(0,Math.min(s.length-1,R)),x(s[R].dataset.lens,"keyboard"),s[R].focus({preventScroll:!0})}),new ResizeObserver(()=>{o?v():f(r)}).observe(n),f(r),{setActive:f}}var l1=Pg(),Hd=()=>matchMedia("(max-width:820px), (max-width:960px) and (orientation:landscape) and (max-height:520px)").matches,Bn=Hd(),ir=Bn||matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,Fr=[{name:"\u6D41\u7545",dpr:1,pbr:!1,blur:!1,hiShapes:!1,forest:0,bamboo:!1,trunkDist:0,detailDist:450,landmarkDist:2600,labelCap:16,shadows:!1},{name:"\u6807\u51C6",dpr:1.5,pbr:!1,blur:!1,hiShapes:!1,forest:1,bamboo:!0,trunkDist:1400,detailDist:900,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u9AD8\u6E05",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:2600,detailDist:2600,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u6781\u81F4",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:1e9,detailDist:1e9,landmarkDist:4e3,labelCap:null,shadows:!0}],Vd=ir?2:3,ui=+(Wa.get("autoTier")??(ir?1:3));ui>=0&&ui<=Vd||(ui=ir?1:3);var br=!1,ho=matchMedia("(prefers-reduced-motion:reduce)").matches,kS=matchMedia("(hover:hover) and (pointer:fine)");function h1(i){let t=Xt("#loading");t.hidden=!1,t.classList.remove("done"),t.classList.add("failed"),Xt("#load-text").textContent=i;let e=Xt("#reload");e.hidden=!1,e.onclick=()=>location.reload()}addEventListener("gesturestart",i=>i.preventDefault());function HS(){let i=Xt("#reload");i.hidden||Xt("#loading").classList.contains("failed")||(i.hidden=!0,Xt("#load-text").textContent="\u8BFB\u53D6\u5730\u5F62\u4E0E\u771F\u5B9E\u5EFA\u7B51\u8F6E\u5ED3")}var c1=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i)));try{await VS()}catch(i){console.error(i),h1(/webgl/i.test(i.message)?"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u5730\u56FE\uFF08WebGL \u4E0D\u53EF\u7528\uFF09\u3002\u8BF7\u6362\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\uFF1B\u5728\u5FAE\u4FE1\u91CC\u53EF\u70B9\u53F3\u4E0A\u89D2\u201C\xB7\xB7\xB7\u201D\uFF0C\u9009\u201C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u201D\u3002":"\u5730\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"+i.message)}async function VS(){let i=["data/terrain.json?v=20261005-public-places","data/geodata.json?v=20261014-resident-half-court"],[t,e]=window.__JIUHUA_DATA__||await(window.__JIUHUA_PREFETCH__||Promise.all(i.map(async l=>{let g=await fetch(l);if(!g.ok)throw new Error(l);return g.json()})));HS(),e.water=e.water.filter(l=>!(l.kind==="stream"&&l.pts.every(g=>g[0]>=-1900&&g[0]<=-1195&&g[1]>=-165&&g[1]<=230)));for(let l of e.water){let g=l.pts;if(l.kind!=="river"||Math.hypot(g[0][0]+1226,g[0][1]+159)>5)continue;let _=g.findIndex(b=>b[1]<-761.7);if(_>0){let b=g[_-1],w=g[_],L=(-761.7-b[1])/(w[1]-b[1]);l.pts=[[b[0]+(w[0]-b[0])*L,-761.7],...g.slice(_)]}}e.areas.push({kind:"plaza",ring:[[-1338,-60],[-1372,10],[-1398,-1],[-1370,-70]]}),hm(e),e.roads.push({id:"lane-hushan-plaza",name:"",kind:"alley",width:1.5,drape:!0,pts:[[-1341.3,-48.2],[-1376,0]]}),e.roads.push({id:"lane-hushan-huacheng",name:"",kind:"alley",width:1.5,pts:[[-1376,0],[-1386,27],[-1385,56],[-1378,64],[-1357,101],[-1350.5,108],[-1350.5,114.5],[-1355.8,120.5],[-1355,126],[-1352,133],[-1349.5,140]]}),e.roads.push({id:"lane-police",name:"",kind:"alley",width:2,pts:[[-1408.5,-146.8],[-1424,-140],[-1450,-128.5],[-1475,-117],[-1481,-116.5],[-1487.5,-110]]}),e.roads.push({id:"lane-huacheng",name:"",kind:"alley",width:1.2,pts:[[-1330.4,238.6],[-1330.4,226.5],[-1330.6,224.6],[-1334.5,222.3],[-1341.5,219.6],[-1344.6,211],[-1347.6,205.6],[-1348.4,201]]});let{W:n,D:s,N:r}=t,a=Uint8Array.from(atob(t.h),l=>l.charCodeAt(0)),o=new DataView(a.buffer),c=new Float32Array(r*r);for(let l=0;l<c.length;l++)c[l]=o.getUint16(l*2,!0)/4;let h=1.6,u=h,d=am(c).min;for(let l=0;l<c.length;l++)c[l]=d+(c[l]-d)*h;let p=l=>d+(l-d)/h;for(let l of e.buildings)l.base=d+(l.base-d)*h;function m(l,g){let _=oi((l+n/2)/n*(r-1),0,r-1.001),b=oi((g+s/2)/s*(r-1),0,r-1.001),w=_|0,L=b|0,N=_-w,W=b-L;return(c[L*r+w]*(1-N)+c[L*r+w+1]*N)*(1-W)+(c[(L+1)*r+w]*(1-N)+c[(L+1)*r+w+1]*N)*W}let y=e.places.find(l=>l.model?.kind==="entrance-checkpoint"),v=Jg(y,m);function f(l,g){let _=m(l,g);return v?v.height(l,g,_):_}let x=new Dl({antialias:!(ir&&devicePixelRatio>=2),alpha:!0,powerPreference:"high-performance"});document.documentElement.classList.toggle("lite",!Fr[ui].blur);let C=()=>Math.min(devicePixelRatio,br?.8:Fr[ui].dpr),M=new su(C()),T=!1,R=0,A=()=>M.pixelRatio(T),I=()=>Fr[ui].shadows&&!Bn&&!ir;function q(l=!1,g=performance.now()){T=l;let _=A();Math.abs(x.getPixelRatio()-_)<.01||(x.setPixelRatio(_),R=g)}x.setPixelRatio(A()),x.outputColorSpace=On,x.toneMapping=Sd,x.toneMappingExposure=1,x.shadowMap.enabled=I(),x.shadowMap.type=Md,Xt("#stage").appendChild(x.domElement),x.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),h1("\u8BBE\u5907\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\uFF0C\u4E09\u7EF4\u753B\u9762\u5DF2\u505C\u6B62\u3002\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u70B9\u201C\u91CD\u65B0\u52A0\u8F7D\u201D\u3002")});let P=new jh;P.domElement.className="labels",Xt("#stage").appendChild(P.domElement);let E=new An;E.matrixWorldAutoUpdate=!1;let at=[],pt=!0,Ft=0,$=0,ct=!0,et=[],ht=0,vt=new yh;vt.fog=new xh("#f4dcc0",2e-4);let Dt=()=>{vt.fog.density=.13/oi(he.position.distanceTo(Me.target),600,2e4)},Ct=new An,Kt=new An,me=new An,Rt=new An,oe=new An;vt.add(Ct),Ct.add(Kt,me,Rt,oe);let he=new Vi(43,1,.7,32e3),Me=Sg(he,Xt("#stage"),$1);Me.enableDamping=!0,Me.dampingFactor=.075,vt.add(new Fh("#fff6e8","#7a8a70",1.1));let Te=new Bh("#fff0d6",2.6);Te.position.set(-2600,1900,-1500),Te.castShadow=I(),Te.shadow.mapSize.set(4096,4096),Object.assign(Te.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:10,far:6500}),Te.shadow.bias=-1e-4,Te.shadow.normalBias=.7,vt.add(Te,Te.target);let Ve=l=>new un(l),je=["roughness","metalness","roughnessMap","metalnessMap","envMapIntensity"],Pe=l=>{let g={...l};for(let _ of je)delete g[_];return g},Ye=(()=>{let l=new vh(new Uint8Array([168,168,168,255,214,214,214,255,255,255,255,255]),3,1);return l.minFilter=l.magFilter=Ai,l.needsUpdate=!0,l})();function tt(l={}){let g=new Uh({...Pe(l),gradientMap:Ye});return g.userData.params=l,g}let Se=["side","transparent","opacity","depthWrite","depthTest","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","vertexColors","map","emissiveMap","emissiveIntensity","fog","toneMapped","flatShading","name"];function ee(l,g){if(l.isMeshToonMaterial||!l.userData.params||l.isMeshStandardMaterial===g)return l;if(l.userData.twin)return l.userData.twin;let _=g?new Dh(l.userData.params):new Nh(Pe(l.userData.params));for(let b of Se)b in l&&b in _&&(_[b]=l[b]);return _.color?.copy(l.color),_.emissive?.copy(l.emissive),_.onBeforeCompile=l.onBeforeCompile,_.userData.params=l.userData.params,_.userData.twin=l,l.userData.twin=_,_}let Et=(l,g={})=>tt({color:l,roughness:.9,metalness:0,...g}),ne={},ze=null;function Le(l){return ne[l]??=l?{leaf:Ya(),pine:new ao(1,1,6),trunk:new Gi(.18,.3,1,4,1,!0),bamboo:Ya(),lantern:new Wi(.24,10,8)}:{leaf:Ya(),pine:new ao(1,1,6,1,!0),trunk:new Gi(.18,.3,1,3,1,!0),bamboo:Ya(),lantern:Ya().scale(.24,.24,.24)}}let O=Et("#b9b7a4"),U=Et("#594937"),gt=Et("#e0a83a",{roughness:.67}),ge=Et("#c0452f"),ye=Et("#77889a"),fe=Et("#466266",{roughness:.3,metalness:.15}),qe=new bi(1,1,1),Re=new Gi(1,1,1,8);function re(l,g,_,b,w,L,N,W){let H=new Je(qe,W);return H.position.set(g,_+L/2,b),H.scale.set(w,L,N),H.castShadow=!0,H.receiveShadow=!0,l.add(H),H}function ke(l,g,_,b,w,L,N){let W=new Je(Re,N);return W.position.set(g,_+L/2,b),W.scale.set(w,L,w),W.castShadow=!0,l.add(W),W}let ln=new Map;function ue(l,g,_="#777865"){let b=ln.get(l);b||(b={p:[],c:[]},ln.set(l,b));let w=Ve(_);for(let L=1;L<g.length;L++)b.p.push(...g[L-1],...g[L]),b.c.push(w.r,w.g,w.b,w.r,w.g,w.b)}let gn=new Map,Q=l=>{if(typeof l!="string")return Ve(l);let g=gn.get(l);return g||gn.set(l,g=Ve(l)),g};class kt{constructor(){this.p=[],this.c=[],this.uv=[],this.ids=[]}tri(g,_,b,w="#ffffff",L=null,N=-1){this.p.push(g[0],g[1],g[2],_[0],_[1],_[2],b[0],b[1],b[2]);let W=Q(w),H=W.r,D=W.g,Z=W.b;this.c.push(H,D,Z,H,D,Z,H,D,Z),L?this.uv.push(L[0][0],L[0][1],L[1][0],L[1][1],L[2][0],L[2][1]):this.uv.push(g[0]/8,g[2]/8,_[0]/8,_[2]/8,b[0]/8,b[2]/8),this.ids.push(N)}quad(g,_,b,w,L,N=null,W=-1){this.tri(g,_,b,L,N?[N[0],N[1],N[2]]:null,W),this.tri(g,b,w,L,N?[N[0],N[2],N[3]]:null,W)}mesh(g,_){let b=new Rn;b.setAttribute("position",new Qe(this.p,3)),b.setAttribute("color",new Qe(this.c,3)),b.setAttribute("uv",new Qe(this.uv,2)),b.computeVertexNormals();let w=new Je(b,g);return w.castShadow=!0,w.receiveShadow=!0,w.userData.triangleIds=this.ids,_.add(w),w}}let be=l=>l*l*(3-2*l),it=(()=>{let l=Ii(4711),g=256,_=new Float32Array(g*g);for(let w=0;w<_.length;w++)_[w]=l();let b=(w,L)=>{let N=Math.floor(w),W=Math.floor(L),H=w-N,D=L-W,Z=be,X=(k,j)=>_[(j&255)*g+(k&255)];return(X(N,W)*(1-Z(H))+X(N+1,W)*Z(H))*(1-Z(D))+(X(N,W+1)*(1-Z(H))+X(N+1,W+1)*Z(H))*Z(D)};return(w,L)=>.55*b(w/400+31,L/400+17)+.3*b(w/160+5,L/160+93)+.15*b(w/60+71,L/60+3)})(),xt=(l,g,_)=>_<100||_>1310?0:oi((it(l,g)-.42)/.2,0,1),jt=ir?1024:2048,de=document.createElement("canvas");de.width=de.height=jt;let Jt=de.getContext("2d"),ut=(l,g)=>[(l+n/2)/n*jt,(g+s/2)/s*jt],G=document.createElement("canvas");G.width=G.height=1024;let Pt=G.getContext("2d"),Zt=(l,g)=>[(l+n/2)/n*1024,(g+s/2)/s*1024];function ie(l,g,_,b=!1){l.beginPath(),g.forEach((w,L)=>{let N=_(...w);L?l.lineTo(...N):l.moveTo(...N)}),b&&l.closePath()}let le=Jt.createImageData(jt,jt),De=Ii(23),te=new V,Ie=new V(-.72,.53,-.42).normalize();for(let l=0;l<jt;l++)for(let g=0;g<jt;g++){let _=(g/jt-.5)*n,b=(l/jt-.5)*s,w=f(_,b),L=f(_+30,b),N=f(_-30,b),W=f(_,b+30),H=f(_,b-30),D=(L-N)/60,Z=(W-H)/60,X=oi(-(L+N+W+H-4*w)/900*14,-.22,.22);te.set(-D,1,-Z).normalize();let k=p(w),j=1/Math.sqrt(1+(D*D+Z*Z)/(h*h)),K=oi((1-j-.27)*2.8,0,.67)*(k>720?1:.35),lt=(De()-.5)*10,mt=Math.sin(_*.008)*Math.cos(b*.007)*4,Bt=oi((k-430)/760,0,1),dt=Bt+(Math.floor(Bt*5)+be(Math.min(1,Math.max(0,(Bt*5%1-.35)/.3)))-Bt*5)/5*.6,qt=oi(1-dt*2,0,1),Yt=oi(dt*2-1,0,1),wt=Math.max(0,te.dot(Ie)),F=[0,1,2].map(st=>[136,184,96][st]*qt+[86,146,74][st]*(1-qt-Yt)+[108,146,92][st]*Yt+mt),ot=(.55+.55*wt)*(1+X),Mt=(l*jt+g)*4;{let st=xt(_,b,k)*(1-K*1.4),_t=.82+.3*it(_*7.3,b*7.3);if(st>0)for(let ft=0;ft<3;ft++)F[ft]+=([44,104,62][ft]*_t-F[ft])*be(Math.min(1,st))*.78}for(let st=0;st<3;st++)le.data[Mt+st]=(F[st]*(1-K)+[200,190,164][st]*K)*ot+[6,4,-6][st]*wt+[-6,-2,8][st]*(1-wt)+lt;le.data[Mt+3]=255}Jt.putImageData(le,0,0);for(let l of e.areas)["residential","religious","parking","water","grass","meadow","plaza","site"].includes(l.kind)&&(ie(Jt,l.ring,ut,!0),Jt.fillStyle={residential:"#b7b6a0",religious:"#bdb9a6",parking:"#92998f",water:"#4fa6d8",grass:"#849268",meadow:"#899767",plaza:"#b9b4a1",site:"#a9a89c"}[l.kind],Jt.fill(),["residential","religious","parking","water","plaza","site"].includes(l.kind)&&(ie(Pt,l.ring,Zt,!0),Pt.fill()));Jt.lineJoin="round";for(let l of e.buildings)l.style==="rural"||l.style==="tiantai"||(ie(Jt,l.ring,ut,!0),Jt.strokeStyle="#a9a797",Jt.lineWidth=Math.max(1.2,7/n*jt),Jt.stroke());for(let l of e.buildings)ie(Jt,l.ring,ut,!0),Jt.fillStyle="#bcbcaf",Jt.fill(),ie(Pt,l.ring,Zt,!0),Pt.fill(),Pt.lineWidth=3,Pt.stroke();for(let l of e.roads)ie(Pt,l.pts,Zt),Pt.lineWidth=Math.max(2,(l.width+7)/n*1024),Pt.stroke();for(let l of e.water)ie(Jt,l.pts,ut),Jt.strokeStyle="#4a9fd0",Jt.lineWidth=l.kind==="river"?3:1,Jt.stroke(),ie(Pt,l.pts,Zt),Pt.lineWidth=5,Pt.stroke();let He=Pt.getImageData(0,0,1024,1024).data,Fe=(l,g)=>{let[_,b]=Zt(l,g).map(Math.floor);return _<0||b<0||_>=1024||b>=1024||He[(b*1024+_)*4+3]>0},sn=ir?2048:4096,mn=document.createElement("canvas");mn.width=mn.height=sn;let dn=mn.getContext("2d"),Cn=new ns(mn);Cn.flipY=!1,Cn.generateMipmaps=!1,Cn.minFilter=Cn.magFilter=xs;let Tn=new ns(de);Tn.colorSpace=On,Tn.anisotropy=x.capabilities.getMaxAnisotropy();let Gn=new es(n,s,r-1,r-1).rotateX(-Math.PI/2);for(let l=0;l<c.length;l++)Gn.attributes.position.setY(l,c[l]);Gn.computeVertexNormals();let fi=new Je(Gn,Et("#ffffff",{map:Tn}));fi.receiveShadow=!0,Ct.add(fi),v&&Ct.add(jg(v,Gd,n,s,Et("#ffffff",{map:Tn})));let is={o:new Fn(0,0,1,0),s:new Fn(1,0,1,0)},ss=v?{o:new Fn(...v.origin,v.fz,-v.fx),s:new Fn(-18,18,-14,14)}:{o:new Fn(0,0,1,0),s:new Fn(1,0,1,0)},Un=(l,g)=>{let _=is.o,b=is.s,w=l-_.x,L=g-_.y,N=w*_.z+L*_.w,W=w*_.w-L*_.z;return N>b.x-3&&N<b.y+3&&W>b.z-3&&W<b.w+3};{let l=document.createElement("canvas");l.width=l.height=256;let g=l.getContext("2d"),_=g.createImageData(256,256),b=Ii(7),w=(D,Z)=>{let X=new Float32Array((D+1)*(D+1)),k=Ii(Z);for(let j=0;j<X.length;j++)X[j]=k();return(j,K)=>{let lt=j*D,mt=K*D,Bt=Math.floor(lt),dt=Math.floor(mt),qt=lt-Bt,Yt=mt-dt,wt=ot=>ot*ot*(3-2*ot),F=(ot,Mt)=>X[Mt%D*(D+1)+ot%D];return(F(Bt,dt)*(1-wt(qt))+F(Bt+1,dt)*wt(qt))*(1-wt(Yt))+(F(Bt,dt+1)*(1-wt(qt))+F(Bt+1,dt+1)*wt(qt))*wt(Yt)}},L=w(64,11),N=w(16,12),W=w(8,13);for(let D=0;D<256;D++)for(let Z=0;Z<256;Z++){let X=Z/256,k=D/256,j=(D*256+Z)*4,K=.55*L(X,k)+.45*b();_.data[j]=K*255,_.data[j+1]=(.6*N(X,k)+.4*W(X,k))*255,_.data[j+2]=128,_.data[j+3]=255}g.putImageData(_,0,0);let H=new ns(l);H.wrapS=H.wrapT=ro,H.anisotropy=8,fi.material.onBeforeCompile=D=>{D.uniforms.detailMap={value:H},D.uniforms.roadMask={value:Cn},D.uniforms.terrainWD={value:new xe(n,s)},D.uniforms.cutO={value:is.o},D.uniforms.cutS={value:is.s},D.uniforms.checkpointO={value:ss.o},D.uniforms.checkpointS={value:ss.s},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vDetailPos=(modelMatrix*vec4(transformed,1.0)).xyz;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;uniform sampler2D detailMap;uniform vec4 cutO;uniform vec4 cutS;uniform sampler2D roadMask;uniform vec2 terrainWD;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(texture2D(roadMask,vDetailPos.xz/terrainWD+.5).r>.5)discard;
{vec2 dq=vDetailPos.xz-cutO.xy;float cu=dot(dq,cutO.zw),cv=dot(dq,vec2(cutO.w,-cutO.z));if(cu>cutS.x&&cu<cutS.y&&cv>cutS.z&&cv<cutS.w)discard;}`).replace("#include <map_fragment>",`#include <map_fragment>
{float near=smoothstep(1600.0,150.0,length(vDetailPos-cameraPosition));float fine=texture2D(detailMap,vDetailPos.xz/7.0).r;float mid=texture2D(detailMap,vDetailPos.xz/61.0).g;diffuseColor.rgb*=mix(1.0,0.74+0.38*fine+0.22*(mid-0.5),near);}`);let Z=D.fragmentShader;D.fragmentShader=Z.replace("uniform vec4 cutS;","uniform vec4 cutS;uniform vec4 checkpointO;uniform vec4 checkpointS;").replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{vec2 dq=vDetailPos.xz-checkpointO.xy;float cu=dot(dq,checkpointO.zw),cv=dot(dq,vec2(-checkpointO.w,checkpointO.z));if(cu>checkpointS.x&&cu<checkpointS.y&&cv>checkpointS.z&&cv<checkpointS.w)discard;}`)},fi.material.needsUpdate=!0}let En=new kt,$i=[];for(let l=0;l<r;l++)$i.push([l,0]);for(let l=1;l<r;l++)$i.push([r-1,l]);for(let l=r-2;l>=0;l--)$i.push([l,r-1]);for(let l=r-2;l>=0;l--)$i.push([0,l]);for(let l=1;l<$i.length;l++){let[g,_]=$i[l-1],[b,w]=$i[l],L=-n/2+g*n/(r-1),N=-s/2+_*s/(r-1),W=-n/2+b*n/(r-1),H=-s/2+w*s/(r-1);En.quad([L,c[_*r+g],N],[W,c[w*r+b],H],[W,d-90,H],[L,d-90,N],"#8f8974")}{let l=En.mesh(Et("#ffffff",{vertexColors:!0,side:pn}),Ct),g=l.geometry.attributes.position,_=l.geometry.attributes.color,b=Ve("#6c6f5c"),w=Ve("#f3d6b2"),L=new un;for(let N=0;N<g.count;N++)L.copy(b).lerp(w,g.getY(N)<d-80?1:0),_.setXYZ(N,L.r,L.g,L.b);l.castShadow=l.receiveShadow=!1}Xt("#load-text").textContent="\u6309\u771F\u5B9E\u8F6E\u5ED3\u91CD\u5EFA\u5C4B\u9876\u3001\u7A97\u6237\u548C\u6CBF\u8857\u7ACB\u9762",await c1();function z(l){let g=document.createElement("canvas");g.width=g.height=256;let _=g.getContext("2d");_.fillStyle=l==="roof"?"#e4e2da":"#e6e3d9",_.fillRect(0,0,256,256);let b=Ii(l==="roof"?44:98);for(let L=0;L<3500;L++)_.fillStyle=`rgba(${b()>.5?"255,255,255":"50,55,44"},${b()*.07})`,_.fillRect(b()*256,b()*256,1+b()*3,1+b()*2);if(l==="roof"){for(let L=0;L<256;L+=12)_.fillStyle="#e3dfd540",_.fillRect(L,0,3,256),_.fillStyle="#222c2c2c",_.fillRect(L+8,0,2,256);for(let L=0;L<256;L+=20)_.fillStyle="#23333122",_.fillRect(0,L,256,1)}let w=new ns(g);return w.wrapS=w.wrapT=ro,w.colorSpace=On,w.anisotropy=8,w}let yt={"#6A6F72":"#7b8da2","#8A4B35":"#a9483a","#B4623F":"#c9603d","#D9A93A":"#f6c02c","#7A2E26":"#b63a2a","#8C6A3E":"#b98a45","#3D4141":"#6f7f92","#C0582E":"#dc6435"},Ot={"#F0EEE8":"#fbf4e6","#D8D6CF":"#e6dece","#EAEAE6":"#f5efe2","#D8A035":"#f2b33a","#E4D9C4":"#f3e3c0"},Ht=z("roof"),Ut=z("wall"),Ue=new kt,We=new kt,rn=new kt,on=new kt,fn=new kt,hn=[],an=[],kn=[],Si=[],ai="overture-6eed6b02-0a6b-40b7-9326-5247a9383063",fs=new Set([609757872,609561169,e.buildings.find(l=>l.id===ai)?.osmId,609909704,609909706]);for(let l of e.areas)for(let g of l.frame?.replaces||[])fs.add(e.buildings.find(_=>_.id===g)?.osmId);let ni=["#D9A93A","#7A2E26","#C0582E"],yn=e.buildings.filter(l=>l.style==="temple"&&l.area>=240&&(ni.includes(l.roofColor)||l.osmId===609990009));for(let l of yn)fs.add(l.osmId);let sr=lm,Wn=new Set(Object.values(sr));for(let l of Wn)fs.add(l);let ds=[],qo=[],Gs=(l,g)=>{let _=new un(l);return _.offsetHSL(0,0,g),"#"+_.getHexString()};for(let l=0;l<e.buildings.length;l++){let ce=function(It){let Wt=-(It[0]-Yt)*qt+(It[1]-wt)*dt;return b+ot*oi(1-Math.abs(Wt)/F,0,1)},g=e.buildings[l];if(fs.has(g.osmId))continue;let _=g.ring,b=g.base+g.wallHeight,w=Ii(g.osmId),L=w(),N=g.style==="temple",W=Ot[g.wallColor]||g.wallColor||(g.precinct==="\u767E\u5C81\u5BAB"?"#e8dfc2":g.kind==="temple"?g.roofColor==="gold"?"#cdb787":"#e6dbc1":"#ebe6d9"),H=yt[g.roofColor]||(g.roofColor?.startsWith("#")?g.roofColor:g.roofColor==="gold"?"#c1a14e":"#5b6062"),D=Gs(H,(L-.5)*.06),Z=g.levels||2,X=(g.wallHeight-.35)/Z,k=!!g.lattice,j=(g.eave??.5)*1.6,K=k?"#2f2721":"#56676a",lt=k?"#3a3029":"#687675",mt=0;_.forEach((It,Wt)=>{let _e=_[(Wt+1)%_.length];mt+=It[0]*_e[1]-_e[0]*It[1]});let Bt=new Set(g.partyEdges||[]);for(let It=0;It<_.length;It++){let en=function(zn,Xn,wn,bs,rs,Zn,ia=.035,cl=null,dc=!1){let sa=Wt[0]+pe*Xn+nt*ia,Ni=Wt[1]+se*Xn+Vt*ia,ji=bs/2,os=dc?Ne:pe,Er=dc?Ke:se;zn.quad([sa-os*ji,wn,Ni-Er*ji],[sa+os*ji,wn,Ni+Er*ji],[sa+os*ji,wn+rs,Ni+Er*ji],[sa-os*ji,wn+rs,Ni-Er*ji],Zn,cl)},Wt=_[It],_e=_[(It+1)%_.length],ve=Math.hypot(_e[0]-Wt[0],_e[1]-Wt[1]);if(ve<.1)continue;let J=Math.min(g.base,f(...Wt)-.12),Tt=Math.min(g.base,f(..._e)-.12),At=N?g.base+.5:Math.min(g.base+.5,J+1.2),zt=N?g.base+.5:Math.min(g.base+.5,Tt+1.2);if(Ue.quad([Wt[0],At,Wt[1]],[_e[0],zt,_e[1]],[_e[0],b,_e[1]],[Wt[0],b,Wt[1]],W,[[0,At/8],[ve/8,zt/8],[ve/8,b/8],[0,b/8]],l),(At-J>.25||zt-Tt>.25)&&rn.quad([Wt[0],J,Wt[1]],[_e[0],Tt,_e[1]],[_e[0],zt,_e[1]],[Wt[0],At,Wt[1]],"#9c9a93",null,l),Bt.has(It))continue;let nt=(mt>0?1:-1)*(_e[1]-Wt[1])/ve,Vt=(mt>0?-1:1)*(_e[0]-Wt[0])/ve,pe=(_e[0]-Wt[0])/ve,se=(_e[1]-Wt[1])/ve,Ne=Vt,Ke=-nt,fr=It===g.front&&g.frontDist!=null&&g.frontDist<14,Us=g.shopfront&&fr&&ve>2.4;if(ve>2.4){let zn=Math.max(1,Math.floor(ve/(N?3.1:3.3))),Xn=N?0:-Math.floor((g.base+.35-Math.min(At,zt))/X);for(let wn=Xn;wn<Z;wn++)if(!(wn===0&&Us))for(let bs=0;bs<zn;bs++){if(It!==g.front||wn!==Z-1||bs%2)continue;let rs=(bs+.5)*ve/zn,Zn=g.base+.35+wn*X+(wn===0?.95:.8),ia=Math.min(1.75,X*.54),cl=N?1.3:k?1.1:1.4;wn<0&&Zn<At+(zt-At)*rs/ve+.35||en(on,rs,Zn,cl,ia,(bs+wn)%3?K:lt,.055)}if(It===g.front&&!Us&&!N&&ve>3&&(en(on,ve/2,g.base+.33,1.3,2.35,"#3a342d",.07),g.lanterns))for(let wn of[-1.15,1.15])ds.push([Wt[0]+pe*(ve/2+wn)+nt*.45,g.base+2.45,Wt[1]+se*(ve/2+wn)+Vt*.45])}if(Us){let zn=Math.max(1,Math.floor(ve/3.2)),Xn=ve/zn;for(let wn=0;wn<zn;wn++){let bs=(wn+.5)*Xn;en(on,bs,g.base+.42,Xn-.42,2.3,wn%2?"#2b2622":"#322b25",.06),g.lanterns&&wn<4&&ds.push([Wt[0]+pe*(bs-Xn/2+.3)+nt*.62,g.base+2.55,Wt[1]+se*(bs-Xn/2+.3)+Vt*.62])}en(fn,ve/2,g.base+2.78,ve-.1,.42,g.style==="oldStreet"?"#7b2d22":"#6d5a45",.07)}}let[dt,qt]=g.axis,[Yt,wt]=g.rectCenter,F=Math.max(.8,g.depth/2),ot=g.roofRise;if([541482372,538484526,538484527,538484528,609990014,609990009].includes(g.osmId))continue;let st=(It,Wt)=>[It/6,Wt/6],_t=g.area/Math.max(1,g.width*g.depth),ft=g.partyGable?.12:j,rt=g.partyEave?Math.min(j,.15):j;if(g.hip&&_t>.82){let It=g.width/2+ft,Wt=g.depth/2+rt,_e=b-ot*rt/F,ve=Math.max(0,g.width/2-g.depth/2),J=(se,Ne,Ke)=>[Yt+dt*se-qt*Ne,Ke,wt+qt*se+dt*Ne],Tt=J(-It,-Wt,_e),At=J(It,-Wt,_e),zt=J(It,Wt,_e),nt=J(-It,Wt,_e),Vt=J(-ve,0,b+ot),pe=J(ve,0,b+ot);We.quad(Tt,At,pe,Vt,D,[st(-It,-Wt),st(It,-Wt),st(ve,0),st(-ve,0)],l),We.quad(zt,nt,Vt,pe,D,[st(It,Wt),st(-It,Wt),st(-ve,0),st(ve,0)],l),We.tri(At,zt,pe,Gs(H,-.03),[st(It,-Wt),st(It,Wt),st(ve,0)],l),We.tri(nt,Tt,Vt,Gs(H,-.03),[st(-It,Wt),st(-It,-Wt),st(-ve,0)],l);for(let[se,Ne]of[[Tt,At],[At,zt],[zt,nt],[nt,Tt],[Vt,pe],[Tt,Vt],[At,pe],[zt,pe],[nt,Vt]])hn.push(...se,...Ne);continue}let Lt=g.horseHead?1:1+2*ft/Math.max(2,g.width),Ce=1+2*rt/Math.max(2,g.depth),Nt=It=>{let Wt=(It[0]-Yt)*dt+(It[1]-wt)*qt,_e=-(It[0]-Yt)*qt+(It[1]-wt)*dt,ve=Wt*Lt,J=_e*Ce;return[Yt+dt*ve-qt*J,b+ot*(1-Math.abs(J)/F),wt+qt*ve+dt*J,ve,J]};for(let It=0;It<_.length;It++){let Wt=_[It],_e=_[(It+1)%_.length],ve=-(Wt[0]-Yt)*qt+(Wt[1]-wt)*dt,J=-(_e[0]-Yt)*qt+(_e[1]-wt)*dt,Tt=Math.hypot(_e[0]-Wt[0],_e[1]-Wt[1]),At=ve*J<0;if(At&&g.horseHead&&Tt>4){let nt=Tt>9?5:3,Vt=nt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let pe=0;pe<nt;pe++){let se=pe/nt,Ne=(pe+1)/nt,Ke=[Wt[0]+(_e[0]-Wt[0])*se,Wt[1]+(_e[1]-Wt[1])*se],en=[Wt[0]+(_e[0]-Wt[0])*Ne,Wt[1]+(_e[1]-Wt[1])*Ne],fr=b+(ot+.95)*Vt[pe]+.25,Us=Math.max(ce(Ke),ce(en))+.45,zn=Math.max(fr,Us);Ue.quad([Ke[0],b,Ke[1]],[en[0],b,en[1]],[en[0],zn,en[1]],[Ke[0],zn,Ke[1]],W,null,l);let Xn=-(_e[1]-Wt[1])/Tt*.3,wn=(_e[0]-Wt[0])/Tt*.3;fn.quad([Ke[0]-Xn,zn-.04,Ke[1]-wn],[en[0]-Xn,zn-.04,en[1]-wn],[en[0],zn+.2,en[1]],[Ke[0],zn+.2,Ke[1]],"#3e4144"),fn.quad([Ke[0],zn+.2,Ke[1]],[en[0],zn+.2,en[1]],[en[0]+Xn,zn-.04,en[1]+wn],[Ke[0]+Xn,zn-.04,Ke[1]+wn],"#3e4144")}continue}let zt=[Wt];if(At){let nt=ve/(ve-J);zt.push([Wt[0]+(_e[0]-Wt[0])*nt,Wt[1]+(_e[1]-Wt[1])*nt])}zt.push(_e);for(let nt=1;nt<zt.length;nt++){let Vt=zt[nt-1],pe=zt[nt];Ue.quad([Vt[0],b,Vt[1]],[pe[0],b,pe[1]],[pe[0],ce(pe),pe[1]],[Vt[0],ce(Vt),Vt[1]],W,null,l)}}for(let It of g.roofTriangles){let Wt=It.map(Nt);We.tri(...Wt.map(_e=>_e.slice(0,3)),D,Wt.map(_e=>st(_e[3],_e[4])),l)}for(let It=0;It<_.length;It++){let Wt=Nt(_[It]),_e=Nt(_[(It+1)%_.length]);hn.push(Wt[0],Wt[1]+.06,Wt[2],_e[0],_e[1]+.06,_e[2])}}let qa=Ue.mesh(Et("#ffffff",{vertexColors:!0,map:Ut,side:pn}),Kt),Di=We.mesh(Et("#ffffff",{vertexColors:!0,map:Ht,side:pn}),Kt);if(kn.push(rn.mesh(Et("#ffffff",{vertexColors:!0,side:pn}),Kt)),Si.push(on.mesh(Et("#ffffff",{vertexColors:!0,roughness:.4,metalness:.05,side:pn}),Kt)),fn.mesh(Et("#ffffff",{vertexColors:!0,side:pn}),Kt),kn.push(qa,Di),ds.length){let l=ze=new Nr(Le(Fr[ui].hiShapes).lantern,tt({color:"#c8261c",emissive:"#8a1208",emissiveIntensity:.55,roughness:.5}),ds.length),g=new yi;ds.forEach((_,b)=>{g.position.set(..._),g.scale.set(1,1.25,1),g.updateMatrix(),l.setMatrixAt(b,g.matrix)}),Kt.add(l),Si.push(l)}if(qo.length){let l=new Nr(new bi(.8,.55,.3),Et("#d8d8d2",{roughness:.6}),qo.length),g=new yi;qo.forEach((_,b)=>{g.position.set(_[0],_[1],_[2]),g.rotation.set(0,_[3],0),g.updateMatrix(),l.setMatrixAt(b,g.matrix)}),Kt.add(l)}let rr=new Rn;rr.setAttribute("position",new Qe(hn,3)),Kt.add(new Do(rr,new oo({color:"#2b2420",transparent:!0,opacity:.9})));function ps(l,g,_,b,w,L,N,W=ye,{hip:H=!1,upturn:D=!1}={}){let Z=new kt,X=w/2,k=L/2,j=H?Math.max(1,X-k*.8):X,K=[g-X,_+(D?.6:0),b-k],lt=[g+X,_+(D?.6:0),b-k],mt=[g+X,_+(D?.6:0),b+k],Bt=[g-X,_+(D?.6:0),b+k],dt=[g-j,_+N,b],qt=[g+j,_+N,b];Z.quad(K,lt,qt,dt,"#ffffff"),Z.quad(Bt,dt,qt,mt,"#ffffff"),Z.tri(K,dt,Bt,"#ffffff"),Z.tri(lt,mt,qt,"#ffffff");let Yt=W.clone();if(Yt.map=Ht,Yt.side=pn,Z.mesh(Yt,l),ue(l,[dt,qt],W===gt?"#ba9144":"#5b6459"),D)for(let[wt,F,ot,Mt]of[[g-X,b-k,-1,-1],[g+X,b-k,1,-1],[g-X,b+k,-1,1],[g+X,b+k,1,1]])ue(l,[[wt-ot*3,_+.03,F-Mt*1.8],[wt,_+.6,F],[wt+ot*.65,_+1.05,F+Mt*.5]],"#71694c")}function di(l,g,_){let b=new An;return b.position.set(l,f(l,g),g),b.userData.landmark=_,b.userData.placeId=ml(_),Kt.add(b),an.push(b),b}function Sr(l,g,_,b){let w=Math.atan2(_,b),L=Math.cos(w),N=Math.sin(w);return{rot:w,wp:(W,H)=>[l+W*L+H*N,g-W*N+H*L]}}function _n(l,g,_,b,w,L,N,W){let H=(k,j,K)=>[[0,0],[k/8,0],[k/8,K/8],[0,K/8]],D=w-b,Z=_-g,X=N-L;l.quad([g,b,N],[_,b,N],[_,w,N],[g,w,N],W,H(Z,0,D)),l.quad([_,b,L],[g,b,L],[g,w,L],[_,w,L],W,H(Z,0,D)),l.quad([_,b,N],[_,b,L],[_,w,L],[_,w,N],W,H(X,0,D)),l.quad([g,b,L],[g,b,N],[g,w,N],[g,w,L],W,H(X,0,D)),l.quad([g,w,N],[_,w,N],[_,w,L],[g,w,L],W,[[g/8,N/8],[_/8,N/8],[_/8,L/8],[g/8,L/8]])}let Ps=new Map;{let l=e.buildings.find(g=>g.name==="\u5316\u57CE\u5BFA");if(l){let[g,_]=l.rectCenter,{rot:b,wp:w}=Sr(g,_,-l.axis[0],-l.axis[1]),L=l.depth/2,N=l.width/2,W=l.width/58.75,H=di(g,_,"\u5316\u57CE\u5BFA");H.rotation.y=b;let D=H.position.y,Z=Ot[l.wallColor]||l.wallColor||"#fbf4e6",X=yt[l.roofColor]||l.roofColor||"#7b8da2",k="#3e4144",j="#4a4f50",K=new kt,lt=new kt,mt=new kt,Bt=(Mt,st,_t)=>{let ft=_t===Math.max?-1e9:1e9;for(let rt=0;rt<=4;rt++)for(let Lt=-2;Lt<=2;Lt++)ft=_t(ft,f(...w(Lt*L/2,Mt+(st-Mt)*rt/4)));return ft-D},dt=[{name:"\u7075\u5B98\u6BBF",hall:8,court:3.75,doc:3.7,h:6,rise:2.4,wing:2.6},{name:"\u5929\u738B\u6BBF",hall:9.5,court:4.5,doc:5.2,h:6.4,rise:2.85,wing:2.6},{name:"\u5927\u96C4\u5B9D\u6BBF",hall:11.5,court:7.5,doc:6.4,h:8,rise:3.45,wing:3},{name:"\u85CF\u7ECF\u697C",hall:14,court:0,doc:9.1,h:10.5,rise:4.2}],qt=f(...w(0,N+6))-D,Yt=N,wt=-1e9;for(let Mt of dt){Mt.front=Yt,Mt.hallBack=Yt-Mt.hall*W,Mt.back=Mt.hallBack-Mt.court*W,Yt=Mt.back,Mt.y=Math.max(qt+Mt.doc,Bt(Mt.back,Mt.front,Math.max)+.3,wt),wt=Mt.y;let st=Bt(Mt.back,Mt.front,Math.min)-1.2;_n(mt,-L,L,st,Mt.y,Mt.back,Mt.front,"#b9b7a4")}let F=.8;for(let[Mt,st]of dt.entries()){let _t=st.hallBack,ft=st.front,rt=(_t+ft)/2,Lt=(ft-_t)/2,Ce=st.y+st.h,Nt=Ce+st.rise,ce=Ce-st.rise*F/Lt,It=Math.hypot(Lt+F,Nt-ce);_n(K,-L,L,st.y,Ce,_t,ft,Z);for(let J of[-1,1])K.tri([J*L,Ce,_t],[J*L,Ce,ft],[J*L,Nt,rt],Z,[[0,0],[Lt/4,0],[Lt/8,st.rise/8]]);lt.quad([-L,ce,ft+F],[L,ce,ft+F],[L,Nt,rt],[-L,Nt,rt],X,[[-L/6,0],[L/6,0],[L/6,It/6],[-L/6,It/6]]),lt.quad([L,ce,_t-F],[-L,ce,_t-F],[-L,Nt,rt],[L,Nt,rt],X,[[L/6,0],[-L/6,0],[-L/6,It/6],[L/6,It/6]]),_n(mt,-L,L,Nt-.12,Nt+.32,rt-.22,rt+.22,j);let Wt=st.hall>9?5:3,_e=Wt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let J of[-1,1])for(let Tt=0;Tt<Wt;Tt++){let At=_t+(ft-_t)*Tt/Wt,zt=_t+(ft-_t)*(Tt+1)/Wt,nt=Ce+(st.rise+.95)*_e[Tt]+.3,Vt=J*L-J*.36,pe=J*L+J*.06,se=J*L-J*.48,Ne=J*L+J*.18;_n(K,Math.min(Vt,pe),Math.max(Vt,pe),Ce,nt,At,zt,Z),_n(mt,Math.min(se,Ne),Math.max(se,Ne),nt,nt+.2,At-.06,zt+.06,k)}let ve=ft+.06;if(Mt===0){for(let J of[-L*.46,0,L*.46]){let Tt=J?2.6:3.3,At=J?3.7:4.5,zt=new Or;zt.moveTo(-Tt/2,0),zt.lineTo(Tt/2,0),zt.lineTo(Tt/2,At-Tt/2),zt.absarc(0,At-Tt/2,Tt/2,0,Math.PI,!1),zt.lineTo(-Tt/2,0);let nt=new Je(new kl(zt,14),U);nt.position.set(J,st.y+.02,ve),H.add(nt)}_n(mt,-2.2,2.2,st.y+4.9,st.y+5.7,ve,ve+.12,"#2b2622");for(let J of[-L*.7,-L*.23,L*.23,L*.7]){let Tt=new Je(new Wi(.42,10,7),ge);Tt.position.set(J,Ce-.75,ft+.55),Tt.scale.y=1.22,H.add(Tt)}}else if(Mt===1){_n(mt,-1.8,1.8,st.y,st.y+3.4,ve-.02,ve+.06,"#3a2a1f");for(let J of[-1,1])_n(mt,J*5.2-1.1,J*5.2+1.1,st.y+1.4,st.y+3.2,ve-.02,ve+.05,"#3a3029")}else if(Mt===2){for(let Tt=0;Tt<=5;Tt++){let At=-L+1.2+Tt*(2*L-2.4)/5;ke(H,At,st.y,ft+.42,.2,st.h-.1,ge)}for(let Tt=0;Tt<5;Tt++){let At=-L+1.2+(Tt+.5)*(2*L-2.4)/5,zt=(2*L-2.4)/5-.5;_n(mt,At-zt/2,At+zt/2,st.y+.2,st.y+st.h*.72,ve-.02,ve+.05,"#8a3a2a");for(let nt=1;nt<4;nt++)_n(mt,At-zt/2,At+zt/2,st.y+.2+nt*st.h*.18-.04,st.y+.2+nt*st.h*.18+.04,ve,ve+.08,"#4a2a20")}_n(mt,-2,2,Ce-1.3,Ce-.5,ve+.05,ve+.14,"#2b2622")}else{for(let J of[ft+.05,_t-.05])for(let Tt=0;Tt<3;Tt++)for(let At=0;At<5;At++){let zt=-L+(At+.5)*2*L/5,nt=st.y+.9+Tt*3.3;_n(mt,zt-.85,zt+.85,nt,nt+1.7,J-.03,J+.03,"#3a2a1f"),_n(mt,zt-.04,zt+.04,nt,nt+1.7,J-.05,J+.05,"#5a4633")}for(let J=1;J<3;J++)_n(mt,-L,L,st.y+J*3.3+.2,st.y+J*3.3+.38,ft,ft+.45,"#5a4633")}if(st.court>0){let J=st.back,Tt=st.hallBack,At=st.wing;for(let se of[-1,1]){let Ne=se*L,Ke=se*(L-At),en=Mt===2?3.2:3.6,fr=st.y+en+1.1,Us=st.y+en-.1;_n(K,Math.min(Ne,Ke),Math.max(Ne,Ke),st.y,st.y+en,J+.02,Tt-.02,Z),_n(K,Math.min(Ne,Ne-se*.3),Math.max(Ne,Ne-se*.3),st.y+en,fr,J+.02,Tt-.02,Z),lt.quad([Ne,fr,J],[Ne,fr,Tt],[Ke-se*.6,Us,Tt],[Ke-se*.6,Us,J],X,[[J/6,0],[Tt/6,0],[Tt/6,(At+.6)/6],[J/6,(At+.6)/6]]);let zn=Ke-se*.05;if(Mt===2)for(let Xn=0;Xn<4;Xn++){let wn=J+(Tt-J)*(Xn+.5)/4;_n(mt,Math.min(zn,zn-se*.18),Math.max(zn,zn-se*.18),st.y+.3,st.y+2.3,wn-.55,wn+.55,"#77736a")}else for(let Xn=0;Xn<2;Xn++){let wn=J+(Tt-J)*(Xn+.5)/2;_n(mt,Math.min(zn,zn-se*.06),Math.max(zn,zn-se*.06),st.y+1,st.y+2.6,wn-.7,wn+.7,"#3a3029")}}let zt=dt[Mt+1],nt=zt.y-st.y,Vt=Math.max(1,Math.ceil(nt/.18)),pe=Math.min(.32,(Tt-J)*.7/Vt);for(let se=0;se<Vt;se++)_n(mt,-3,3,st.y-.05,zt.y-se*nt/Vt,J+se*pe,J+(se+1)*pe,"#c2bfb0")}}{let Mt=dt[0],st=f(...w(0,N+3))-D,_t=Mt.y-st;if(_t>.25){let ft=Math.ceil(_t/.17),rt=.33;for(let Lt=0;Lt<ft;Lt++)_n(mt,-4.5,4.5,Math.min(st,qt)-1,Mt.y-(Lt+1)*_t/ft,N+Lt*rt,N+(Lt+1)*rt,"#c2bfb0");for(let Lt of[-1,1])_n(mt,Lt*5.4-.5,Lt*5.4+.5,st,st+.7,N+ft*rt-1.1,N+ft*rt-.1,"#9f9d92"),_n(mt,Lt*5.4-.35,Lt*5.4+.35,st+.7,st+1.8,N+ft*rt-.95,N+ft*rt-.25,"#9f9d92")}}K.mesh(Et("#ffffff",{vertexColors:!0,map:Ut,side:pn}),H),lt.mesh(Et("#ffffff",{vertexColors:!0,map:Ht,side:pn}),H),mt.mesh(Et("#ffffff",{vertexColors:!0,side:pn}),H),Ps.set("\u5316\u57CE\u5BFA",D+dt[2].y+dt[2].h+dt[2].rise);let ot=e.places.find(Mt=>Mt.n==="\u5316\u57CE\u5BFA");ot&&(ot.modelNote="\u6A21\u578B\u6309 OpenStreetMap \u5B9E\u6D4B\u5360\u5730\uFF08\u7EA6 59 \xD7 20 \u7C73\uFF0C\u8F74\u7EBF\u671D\u5411\u653E\u751F\u6C60\uFF09\u590D\u539F\u56DB\u8FDB\u9662\u843D\uFF1A\u7075\u5B98\u6BBF\u3001\u5929\u738B\u6BBF\u3001\u5927\u96C4\u5B9D\u6BBF\u3001\u85CF\u7ECF\u697C\uFF0C\u8FDB\u6DF1\u6309\u5B98\u65B9\u89C4\u5212\u6BD4\u4F8B\u7F29\u653E\uFF0C\u53F0\u57FA\u9010\u8FDB\u5347\u9AD8 3.7 / 1.5 / \u7EA6 1.2 / 2.7 \u7C73\uFF1B\u7B2C\u4E09\u3001\u56DB\u8FDB\u4E4B\u95F4\u4E3A\u7891\u5ECA\u9662\u3002\u5355\u4F53\u7ACB\u9762\u4E0E\u7EC6\u90E8\u4E3A\u8FD1\u4F3C\u3002")}}{let l=e.buildings.find(_=>_.id===ai),g=e.places.find(_=>_.n==="\u8089\u8EAB\u5B9D\u6BBF");if(l&&g){let[_,b]=l.rectCenter,{rot:w,wp:L}=Sr(_,b,-l.axis[0],-l.axis[1]),N=l.depth,W=l.width,H=di(_,b,"\u8089\u8EAB\u5B9D\u6BBF");H.rotation.y=w;let D=H.position.y,Z=Et("#55606a",{roughness:.7,metalness:.25}),X=-1e9,k=1e9;for(let Yt=-2;Yt<=2;Yt++)for(let wt=-2;wt<=2;wt++){let F=f(...L(Yt*N/4,wt*W/4));X=Math.max(X,F),k=Math.min(k,F)}let j=X-D+.9,K=N-3.6,lt=W-3.6;re(H,0,k-D-1,0,N+1.2,j-(k-D-1),W+1.2,O),re(H,0,j,0,K,6.2,lt,ge),ps(H,0,j+6.2,0,N+1.2,W+1.2,2.4,Z,{hip:!0,upturn:!0}),re(H,0,j+6.2,0,K*.72,4.6,lt*.72,ge),ps(H,0,j+10.8,0,K*.72+2.6,lt*.72+2.6,3.6,Z,{hip:!0,upturn:!0});let mt=[...Array(6)].map((Yt,wt)=>-(N/2-.45)+wt*(N-.9)/5),Bt=[1,2,3,4].map(Yt=>-(W/2-.45)+Yt*(W-.9)/5);for(let Yt of[-1,1]){for(let wt of mt)ke(H,wt,j,Yt*(W/2-.45),.22,6.2,O);for(let wt of Bt)ke(H,Yt*(N/2-.45),j,wt,.22,6.2,O)}for(let Yt of[-K/3,0,K/3])re(H,Yt,j+.1,lt/2+.02,K/3-.5,4.3,.1,U);re(H,0,j+4.8,lt/2+.08,2.6,.8,.12,gt);let dt=f(...L(0,W/2+2.5))-D,qt=j-dt;if(qt>.2){let Yt=Math.ceil(qt/.17);for(let wt=0;wt<Yt;wt++)re(H,0,dt-.6,W/2+.6+wt*.32+.16,6,j-(wt+1)*qt/Yt-(dt-.6),.32,O)}Ps.set("\u8089\u8EAB\u5B9D\u6BBF",D+j+14.4),g.modelNote="\u6309\u5B98\u65B9\u63CF\u8FF0\u590D\u539F\u5317\u5411\u5165\u53E3\u3001\u7EA2\u5899\u3001\u6DF1\u8272\u94C1\u74E6\u91CD\u6A90\u6B47\u5C71\u3001\u7EA6 15 \u7C73\u6BBF\u9AD8\u4E0E 20 \u6839\u5916\u56F4\u77F3\u67F1\uFF1B\u4E3B\u6BBF\u843D\u5728\u5730\u56FE\u70B9\u4F4D\u5904\u7684\u5F71\u50CF\u8BC6\u522B\u8F6E\u5ED3\u4E0A\uFF0C\u4E24\u4FA7\u9EC4\u5899\u914D\u6BBF\u6309\u5404\u81EA\u8F6E\u5ED3\u5EFA\u6A21\u3002\u6BBF\u4F53\u6BD4\u4F8B\u4E0E\u53F0\u9636\u4E3A\u8FD1\u4F3C\u3002"}}function pi(l,g,_,{repeat:b=!1}={}){let w=document.createElement("canvas");w.width=l,w.height=g,_(w.getContext("2d"),l,g);let L=new ns(w);return L.colorSpace=On,L.anisotropy=8,b&&(L.wrapS=L.wrapT=ro),L}function Ls(l,g,_,b,w,L,N,{back:W=!1,emissive:H=0}={}){let D=new Je(new es(w,L),tt({map:N,roughness:.6,emissive:H?"#ffffff":"#000000",emissiveMap:H?N:null,emissiveIntensity:H}));return D.position.set(g,_+L/2,b),W&&(D.rotation.y=Math.PI),l.add(D),D}let ou='"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';function Gd(l,g){let _=oi((l+n/2)/n*(r-1),0,r-1.001),b=oi((g+s/2)/s*(r-1),0,r-1.001),w=_|0,L=b|0,N=_-w,W=b-L,H=c[L*r+w],D=c[L*r+w+1],Z=c[(L+1)*r+w],X=c[(L+1)*r+w+1];return N+W<=1?H+N*(D-H)+W*(Z-H):X+(1-N)*(Z-X)+(1-W)*(D-X)}function li(l,g){let _=Gd(l,g);return v?v.height(l,g,_):_}function Wd(l,g,_,b,w=3.5,L=[]){let N=Qs.triangulateShape(g.map(D=>new xe(D[0],D[1])),L.map(D=>D.map(Z=>new xe(Z[0],Z[1])))),W=g.concat(...L),H=(D,Z,X)=>{if(Math.max(Math.hypot(D[0]-Z[0],D[1]-Z[1]),Math.hypot(Z[0]-X[0],Z[1]-X[1]),Math.hypot(X[0]-D[0],X[1]-D[1]))>w){let j=(Bt,dt)=>[(Bt[0]+dt[0])/2,(Bt[1]+dt[1])/2],K=j(D,Z),lt=j(Z,X),mt=j(X,D);H(D,K,mt),H(K,Z,lt),H(mt,lt,X),H(K,lt,mt);return}(Z[1]-D[1])*(X[0]-D[0])-(Z[0]-D[0])*(X[1]-D[1])<0&&([Z,X]=[X,Z]),l.tri([D[0],li(...D)+_,D[1]],[Z[0],li(...Z)+_,Z[1]],[X[0],li(...X)+_,X[1]],b)};for(let[D,Z,X]of N)H(W[D],W[Z],W[X])}function Xd(l){let g=0;return l.forEach((_,b)=>{let w=l[(b+1)%l.length];g+=_[0]*w[1]-w[0]*_[1]}),g>0?1:-1}function qd(l,g,{h:_=.3,w:b=.35,co:w="#a39e91"}={}){let L=Xd(g);for(let N=0;N<g.length;N++){let W=g[N],H=g[(N+1)%g.length],D=Math.hypot(H[0]-W[0],H[1]-W[1]);if(D<.05)continue;let Z=Math.ceil(D/2.5),X=-L*(H[1]-W[1])/D*b,k=L*(H[0]-W[0])/D*b;for(let j=0;j<Z;j++){let K=[W[0]+(H[0]-W[0])*j/Z,W[1]+(H[1]-W[1])*j/Z],lt=[W[0]+(H[0]-W[0])*(j+1)/Z,W[1]+(H[1]-W[1])*(j+1)/Z],mt=li(...K),Bt=li(...lt),dt=[K[0]+X,K[1]+k],qt=[lt[0]+X,lt[1]+k],Yt=li(...dt),wt=li(...qt);l.quad([K[0],mt-.25,K[1]],[lt[0],Bt-.25,lt[1]],[lt[0],Bt+_,lt[1]],[K[0],mt+_,K[1]],w),l.quad([K[0],mt+_,K[1]],[lt[0],Bt+_,lt[1]],[qt[0],wt+_,qt[1]],[dt[0],Yt+_,dt[1]],w),l.quad([dt[0],Yt+_,dt[1]],[qt[0],wt+_,qt[1]],[qt[0],wt+.08,qt[1]],[dt[0],Yt+.08,dt[1]],w)}}}{let l=e.areas.filter(_=>_.kind==="plaza"),g=e.areas.find(_=>_.id==="r4-plaza-lawn");if(l.length){let _=pi(512,512,(D,Z)=>{let X=Ii(311),k=64;D.fillStyle="#7f7a70",D.fillRect(0,0,Z,Z);for(let j=0;j<16;j++)for(let K=-1;K<9;K++){let lt=X(),mt=K*k+j%2*k/2,Bt=j*k/2,dt=((Math.floor((mt+k/4)/256)+Math.floor(Bt/256))%2+2)%2,qt=dt?[172,166,153]:[188,182,168];D.fillStyle=`rgb(${qt[0]+lt*18|0},${qt[1]+lt*16|0},${qt[2]+lt*14|0})`,D.fillRect(mt+1.5,Bt+1.5,k-3,k/2-3)}D.fillStyle="#857f73",D.fillRect(0,0,Z,32),D.fillRect(0,0,32,Z),D.fillStyle="#c9c2b0",D.fillRect(0,32,Z,5),D.fillRect(32,0,5,Z),D.fillRect(0,0,Z,3),D.fillRect(0,0,3,Z);for(let j=0;j<12e3;j++)D.fillStyle=`rgba(${X()<.5?"255,255,255":"40,40,36"},${X()*.1})`,D.fillRect(X()*Z,X()*Z,1.5,1.5)},{repeat:!0}),b=new kt,w=new kt,L=(D,Z)=>{let X=!1;for(let k=0,j=Z.length-1;k<Z.length;j=k++){let K=Z[k],lt=Z[j];K[1]>D[1]!=lt[1]>D[1]&&D[0]<(lt[0]-K[0])*(D[1]-K[1])/(lt[1]-K[1])+K[0]&&(X=!X)}return X};for(let D of l)Wd(b,D.ring,.16,"#ffffff",3.5,g&&g.ring.every(Z=>L(Z,D.ring))?[g.ring]:[]),qd(w,D.ring);let N=b.mesh(Et("#ffffff",{map:_,roughness:.93}),Ct);if(N.castShadow=!1,g){let D=pi(256,256,(F,ot)=>{let Mt=Ii(77);F.fillStyle="#6f8b4f",F.fillRect(0,0,ot,ot);for(let st=0;st<6e3;st++)F.fillStyle=`rgba(${Mt()<.5?"150,180,100":"50,80,40"},${.25*Mt()})`,F.fillRect(Mt()*ot,Mt()*ot,1,2+Mt()*3)},{repeat:!0}),Z=new kt;Wd(Z,g.ring,.24,"#ffffff",1.5);let X=Z.mesh(Et("#ffffff",{map:D,roughness:1}),Ct);X.castShadow=!1,qd(w,g.ring,{h:.4,w:.3,co:"#b3ad9f"});let k=g.ring,j=[k.reduce((F,ot)=>F+ot[0],0)/k.length,k.reduce((F,ot)=>F+ot[1],0)/k.length],K=[k[1][0]-k[0][0],k[1][1]-k[0][1]],lt=[k[2][0]-k[1][0],k[2][1]-k[1][1]],mt=Math.hypot(...K),Bt=Math.hypot(...lt),dt=[K[0]/mt,K[1]/mt],qt=[lt[0]/Bt,lt[1]/Bt],Yt=[];for(let F=0;F<=128;F++){let ot=F/128*Math.PI*2;Yt.push([j[0]+dt[0]*Math.cos(ot)*mt*.36+qt[0]*Math.sin(ot)*Bt*.4,j[1]+dt[1]*Math.cos(ot)*mt*.36+qt[1]*Math.sin(ot)*Bt*.4])}let wt=new kt;for(let F=1;F<Yt.length;F++){let ot=Yt[F-1],Mt=Yt[F],st=Math.hypot(Mt[0]-ot[0],Mt[1]-ot[1]),_t=-(Mt[1]-ot[1])/st*.8,ft=(Mt[0]-ot[0])/st*.8;wt.quad([ot[0]-_t,li(ot[0]-_t,ot[1]-ft)+.45,ot[1]-ft],[Mt[0]-_t,li(Mt[0]-_t,Mt[1]-ft)+.45,Mt[1]-ft],[Mt[0]+_t,li(Mt[0]+_t,Mt[1]+ft)+.45,Mt[1]+ft],[ot[0]+_t,li(ot[0]+_t,ot[1]+ft)+.45,ot[1]+ft],"#c9c3b2")}wt.mesh(Et("#ffffff",{vertexColors:!0,roughness:.95,side:pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Ct)}w.mesh(Et("#ffffff",{vertexColors:!0,roughness:.9,side:pn}),Ct);let W=[];for(let D of l){let Z=Xd(D.ring),X=8;for(let k=0;k<D.ring.length;k++){let j=D.ring[k],K=D.ring[(k+1)%D.ring.length],lt=Math.hypot(K[0]-j[0],K[1]-j[1]);if(lt<.05)continue;let mt=-Z*(K[1]-j[1])/lt,Bt=Z*(K[0]-j[0])/lt;for(let dt=X;dt<lt;dt+=16){let qt=j[0]+(K[0]-j[0])*dt/lt+mt*1.2,Yt=j[1]+(K[1]-j[1])*dt/lt+Bt*1.2;W.push([qt,li(qt,Yt)+.16,Yt])}X=((X-lt)%16+16)%16}}if(W.length){let D=new yi,Z=new Nr(new Gi(.07,.11,4.2,6),Et("#34383a",{roughness:.5,metalness:.4}),W.length),X=new Nr(new bi(.46,.62,.46),tt({color:"#f3e2b8",emissive:"#ffcf7a",emissiveIntensity:.45,roughness:.5}),W.length),k=new Nr(new ao(.42,.34,4),Et("#2f3333"),W.length);W.forEach((j,K)=>{D.rotation.set(0,Math.PI/4,0),D.position.set(j[0],j[1]+2.1,j[2]),D.updateMatrix(),Z.setMatrixAt(K,D.matrix),D.position.set(j[0],j[1]+4.45,j[2]),D.updateMatrix(),X.setMatrixAt(K,D.matrix),D.position.set(j[0],j[1]+4.93,j[2]),D.updateMatrix(),k.setMatrixAt(K,D.matrix)});for(let j of[Z,X,k])j.castShadow=!0,oe.add(j)}let H=e.places.find(D=>D.n==="\u795E\u5149\u5CAD\u5E7F\u573A");H&&(Ps.set(H.n,f(H.x,H.z)+3),H.modelNote="\u5E7F\u573A\u94FA\u88C5\u3001\u8DEF\u7F18\u3001\u706F\u67F1\u4E0E\u897F\u5317\u89D2\u8349\u576A\u6309\u536B\u661F\u5F71\u50CF\u793A\u610F\u590D\u539F\uFF1B\u94FA\u5730\u7EB9\u6837\u4E0E\u706F\u5177\u6837\u5F0F\u4E3A\u793A\u610F\u3002")}}for(let l of e.roads){if(l.model!=="stair")continue;let[g,_]=l.pts,b=Math.hypot(_[0]-g[0],_[1]-g[1]),w=l.width/2,L=.4,N=w-L,{rot:W,wp:H}=Sr(g[0],g[1],(_[0]-g[0])/b,(_[1]-g[1])/b),D=di(g[0],g[1],"\u4E09\u89D2\u6D32\u8F66\u7AD9");D.rotation.y=W;let Z=D.position.y,X=(ot,Mt)=>{let[st,_t]=H(ot,Mt);return Math.max(f(st,_t),li(st,_t))},k=.25,j=Math.ceil(b/k),K=[];for(let ot=0;ot<=j;ot++){let Mt=-1e9;for(let st=-w;st<=w+.01;st+=w/3)Mt=Math.max(Mt,X(st,Math.min(b,ot*k)));K.push(Mt+.06)}for(let ot=j-1;ot>=0;ot--)K[ot]=Math.max(K[ot],K[ot+1]);let lt=K[0],mt=K[j],Bt=Math.max(1,Math.round((lt-mt)/.15)),dt=(lt-mt)/Bt,qt=Et("#bdb8aa",{roughness:.85}),Yt=Et("#9d998b",{roughness:.9}),wt=Et("#d2cdc0",{roughness:.8});for(let ot=0,Mt=0,st=0;ot<Bt&&st<b;ot++){let _t=lt-ot*dt;for(;Mt<j&&K[Mt]>_t-dt+1e-6;)Mt++;let ft=Math.min(b,Math.max(st+.28,Mt*k)),rt=(st+ft)/2,Lt=1e9;for(let ce of[st,rt,ft])for(let It of[-w,0,w])Lt=Math.min(Lt,X(It,ce));let Ce=Lt-.8-Z,Nt=_t-Z;re(D,0,Ce,rt,2*N,Nt-Ce,ft-st,qt);for(let ce of[-1,1])re(D,ce*(N+L/2),Ce,rt,L,Nt+.85-Ce,ft-st,Yt),re(D,ce*(N+L/2),Nt+.85,rt,L+.1,.1,ft-st,wt);st=ft}let F=e.places.find(ot=>ot.n==="\u4E09\u89D2\u6D32\u8F66\u7AD9");F&&(F.modelNote="\u8F66\u7AD9\u65C1\u4E0B\u5230\u795E\u5149\u5CAD\u5E7F\u573A\u7684\u53F0\u9636\u6309\u7528\u6237\u8BF4\u660E\u793A\u610F\u590D\u539F\uFF1A\u9AD8\u5DEE\u7EA6 12 \u7C73\uFF08\u5E7F\u573A\u5730\u9762\u5DF2\u6309\u6B64\u4FEE\u6B63\uFF09\uFF1B\u53F0\u9636\u5BBD\u5EA6\u3001\u7EA7\u6570\u548C\u8E0F\u6B65\u5C3A\u5BF8\u4E3A\u4F30\u8BA1\u3002")}{let l=e.buildings.find(_=>_.osmId===609909704),g=e.places.find(_=>_.n==="\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");if(l){let[_,b]=l.rectCenter,w=-l.axis[1],L=l.axis[0];f(_+w*6,b+L*6)>f(_-w*6,b-L*6)&&(w=-w,L=-L);let{rot:N,wp:W}=Sr(_,b,w,L),H=di(_,b,g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");H.rotation.y=N;let D=H.position.y,Z=l.width,X=l.depth,k=-1e9,j=1e9;for(let J=-3;J<=3;J++){k=Math.max(k,f(...W(J*Z/6,-X/2)),f(...W(J*Z/6,0)));for(let Tt of[-X/2,0,X/2,X/2+4])j=Math.min(j,f(...W(J*Z/6,Tt)))}let K=f(...W(0,X/2+3))-D,lt=Math.max(k-D+.25,K+1.2),mt=j-D-1.2,Bt=Et("#b3312a",{roughness:.7}),dt=Et("#dcd9cf",{roughness:.6}),qt=Et("#5d6a74",{roughness:.8}),Yt=Et("#2a6184",{roughness:.7}),wt=new An;wt.position.y=lt,H.add(wt),re(H,0,mt,(-X/2+2.8)/2,Z-.2,lt-mt,2.8+X/2,O);{let J=lt-K,Tt=Math.max(1,Math.ceil(J/.16)),At=new kt;for(let zt=0;zt<Tt;zt++){let nt=lt-(zt+1)*J/Tt,Vt=2.8+zt*.32;re(H,0,mt,Vt+.16,17,nt-mt,.32,dt);for(let pe of[-1,1]){let se=pe*8.72;At.quad([se-.14*pe,nt,Vt],[se-.14*pe,nt,Vt+.32],[se-.14*pe,nt+.9,Vt+.32],[se-.14*pe,nt+.9,Vt],"#e2dfd6"),At.quad([se+.14*pe,nt,Vt],[se+.14*pe,nt,Vt+.32],[se+.14*pe,nt+.9,Vt+.32],[se+.14*pe,nt+.9,Vt],"#d6d3c9"),At.quad([se-.14,nt+.9,Vt],[se+.14,nt+.9,Vt],[se+.14,nt+.9,Vt+.32],[se-.14,nt+.9,Vt+.32],"#eeebe3"),zt%3===0&&re(H,se,nt,Vt+.16,.3,1.15,.3,dt)}}At.mesh(Et("#ffffff",{vertexColors:!0,roughness:.6,side:pn}),H)}let F=10.7,ot=9,Mt=new Or,st=(J,Tt,At)=>{Mt.lineTo(J-Tt,0),Mt.lineTo(J-Tt,At),Mt.absarc(J,At,Tt,Math.PI,0,!0),Mt.lineTo(J+Tt,0)};Mt.moveTo(-F,0),st(-6.8,1.9,3.9),st(0,2.7,5.2),st(6.8,1.9,3.9),Mt.lineTo(F,0),Mt.lineTo(F,ot),Mt.lineTo(-F,ot),Mt.lineTo(-F,0);let _t=new Je(new zl(Mt,{depth:1.5,bevelEnabled:!1,curveSegments:18}),Bt);_t.position.z=-.2,_t.castShadow=_t.receiveShadow=!0,wt.add(_t);for(let[J,Tt,At]of[[-6.8,1.9,3.9],[0,2.7,5.2],[6.8,1.9,3.9]]){let zt=new Or;zt.moveTo(J-Tt-.32,0),zt.lineTo(J-Tt-.32,At),zt.absarc(J,At,Tt+.32,Math.PI,0,!0),zt.lineTo(J+Tt+.32,0),zt.lineTo(J+Tt,0),zt.lineTo(J+Tt,At),zt.absarc(J,At,Tt,0,Math.PI,!1),zt.lineTo(J-Tt,0),zt.lineTo(J-Tt-.32,0);let nt=new Je(new zl(zt,{depth:.06,bevelEnabled:!1,curveSegments:18}),Et("#e4ddca",{roughness:.6}));nt.position.z=1.3,wt.add(nt)}for(let J of[-9.7,-3.8,3.8,9.7])re(wt,J,0,.55,J*J>40?2.3:2.5,.7,1.8,dt);let ft=J=>pi(128,700,(Tt,At,zt)=>{Tt.fillStyle="#a52a22",Tt.fillRect(0,0,At,zt),Tt.strokeStyle="#d9b04a",Tt.lineWidth=5,Tt.strokeRect(8,8,At-16,zt-16),Tt.fillStyle="#f0c85a",Tt.font=`700 70px ${ou}`,Tt.textAlign="center",Tt.textBaseline="middle",[...J].forEach((nt,Vt)=>Tt.fillText(nt,At/2,50+Vt*(zt-100)/(J.length-1)))});Ls(wt,-3.8,2.95,1.33,1.05,5.85,ft("\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B")),Ls(wt,3.8,2.95,1.33,1.05,5.85,ft("\u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0"));let rt=pi(2048,160,(J,Tt,At)=>{J.fillStyle="#1f4f78",J.fillRect(0,0,Tt,At),J.fillStyle="#2f8466",J.fillRect(0,0,Tt,26),J.fillRect(0,At-26,Tt,26),J.fillStyle="#d8ad45",J.fillRect(0,26,Tt,5),J.fillRect(0,At-31,Tt,5);let zt=Ii(5);for(let nt=40;nt<Tt;nt+=170){J.strokeStyle="#e8e4d6",J.lineWidth=4,J.beginPath(),J.arc(nt,At/2,34,0,Math.PI*2),J.stroke(),J.fillStyle="#3a7fb0",J.beginPath(),J.arc(nt,At/2,26,0,Math.PI*2),J.fill(),J.fillStyle="#d8ad45",J.beginPath(),J.arc(nt,At/2,9,0,Math.PI*2),J.fill(),J.strokeStyle="#d8ad45",J.lineWidth=5,J.beginPath(),J.moveTo(nt+48,At/2);for(let Vt=0;Vt<6;Vt++)J.quadraticCurveTo(nt+58+Vt*14,At/2+(Vt%2?-22:22)*(.6+zt()*.4),nt+66+Vt*14,At/2);J.stroke()}for(let nt=0;nt<Tt;nt+=18)J.fillStyle=nt%36?"#f4f1e6":"#c44b3a",J.fillRect(nt,8,10,10),J.fillRect(nt,At-18,10,10)});re(wt,0,ot,.55,2*F+.5,1.75,1.75,Yt),Ls(wt,0,ot,1.43,2*F+.5,1.75,rt),Ls(wt,0,ot,-.33,2*F+.5,1.75,rt,{back:!0});let Lt=pi(840,250,(J,Tt,At)=>{J.fillStyle="#b8862f",J.fillRect(0,0,Tt,At),J.fillStyle="#e3bf62",J.fillRect(10,10,Tt-20,At-20),J.fillStyle="#161412",J.fillRect(34,34,Tt-68,At-68),J.fillStyle="#e6c25e",J.font=`700 132px ${ou}`,J.textAlign="center",J.textBaseline="middle",["\u76E1","\u7121","\u9858","\u884C"].forEach((zt,nt)=>J.fillText(zt,Tt*(.2+.2*nt),At/2+4))});Ls(wt,0,ot+.15,1.5,4.2,1.25,Lt,{emissive:.12});let Ce=pi(512,160,(J,Tt,At)=>{J.fillStyle="#2c6a52",J.fillRect(0,0,Tt,At);for(let zt=0;zt<Tt;zt+=64)J.fillStyle="#1f4f78",J.fillRect(zt+6,20,52,70),J.fillStyle="#d8ad45",J.fillRect(zt+26,10,12,90),J.fillStyle="#8a2f25",J.fillRect(zt+4,100,56,40);J.fillStyle="#d8ad45",J.fillRect(0,0,Tt,6),J.fillRect(0,At-6,Tt,6)});re(wt,0,ot+1.75,.55,6.8,2.55,1.3,Yt),Ls(wt,0,ot+1.75,1.21,6.8,2.55,Ce),Ls(wt,0,ot+1.75,-.11,6.8,2.55,Ce,{back:!0});let Nt=pi(180,320,(J,Tt,At)=>{J.fillStyle="#c79a3c",J.fillRect(0,0,Tt,At),J.fillStyle="#1a1715",J.fillRect(22,34,Tt-44,At-68),J.fillStyle="#e6c25e",J.font=`700 92px ${ou}`,J.textAlign="center",J.textBaseline="middle",J.fillText("\u5C71",Tt/2,At*.33),J.fillText("\u9580",Tt/2,At*.68)});Ls(wt,0,ot+1.95,1.25,.8,1.45,Nt,{emissive:.12});for(let J of[-1,1])re(wt,J*6.8,ot+1.75,.55,4.8,1.05,1.1,Yt),Ls(wt,J*6.8,ot+1.75,1.11,4.8,1.05,Ce);ps(wt,0,ot+4.3,.55,9.4,4.8,2.3,qt,{hip:!0,upturn:!0});for(let J of[-1,1])ps(wt,J*6.8,ot+2.8,.55,6.4,4.2,1.8,qt,{hip:!0,upturn:!0}),ps(wt,J*10.4,ot+1.7,.55,3.6,3.8,1.5,qt,{hip:!0,upturn:!0});{let J=ot+4.3+2.3,Tt=Et("#3d4a44",{roughness:.6,metalness:.2}),At=new Je(new Wi(.26,12,10),gt);At.position.set(0,J+.55,.55),wt.add(At),ke(wt,0,J,.55,.08,.35,gt);for(let zt of[-1,1]){let nt=[];for(let Ne=0;Ne<=12;Ne++){let Ke=Ne/12;nt.push(new V(zt*(.45+Ke*2.1),J+.12+Math.sin(Ke*Math.PI*2.2)*.22+(1-Ke)*.25,.55))}let Vt=new Je(new Lh(new Uo(nt),32,.09,6),Tt);wt.add(Vt);let pe=new Je(new Wi(.16,8,6),Tt);pe.position.copy(nt[0]),pe.position.y+=.12,wt.add(pe);let se=re(wt,zt*2.78,J-.1,.55,.28,.95,.32,Tt);se.rotation.z=-zt*.25}}let ce=pi(128,128,(J,Tt)=>{J.fillStyle="#22201e",J.fillRect(0,0,Tt,Tt);for(let At of[32,96])for(let zt of[32,96]){let nt=J.createRadialGradient(At-5,zt-5,2,At,zt,15);nt.addColorStop(0,"#77716a"),nt.addColorStop(1,"#2a2724"),J.fillStyle=nt,J.beginPath(),J.arc(At,zt,13,0,Math.PI*2),J.fill()}},{repeat:!0});ce.repeat.set(2,2);let It=new Or,Wt=J=>{let Tt=Math.abs(J);return Tt<3.9?6.7+.9*(J/3.9)**2:5.3+.9*((Tt-7.15)/3.25)**2};It.moveTo(-10.4,0),It.lineTo(10.4,0);for(let J=0;J<=80;J++){let Tt=10.4-J*20.8/80;It.lineTo(Tt,Wt(Tt))}It.lineTo(-10.4,0);let _e=new Je(new kl(It,4),tt({map:ce,roughness:.55,metalness:.35,side:pn}));_e.position.z=-1.15,wt.add(_e);for(let J of[-1,1]){let Tt=new Je(new Oa(.24,.045,6,16),gt);Tt.position.set(J*.75,3.1,-1.08),wt.add(Tt)}let ve=Et("#cfcbc0",{roughness:.8});for(let J of[-9.7,-3.8,3.8,9.7]){re(wt,J,0,2.05,1.15,1.25,1.25,dt);let Tt=new An;Tt.position.set(J,1.25,2.05),wt.add(Tt),re(Tt,0,0,-.05,.62,.75,.95,ve);let At=new Je(new Wi(.4,10,8),ve);At.position.set(0,1.05,.2),At.scale.set(1,.95,.85),Tt.add(At);let zt=new Je(new Wi(.47,10,8),ve);zt.position.set(0,.95,.05),zt.scale.set(1.05,1,.7),Tt.add(zt);let nt=new Je(new Wi(.17,8,6),ve);nt.position.set(J<0?.22:-.22,.1,.42),Tt.add(nt)}for(let J of[-1,1])re(wt,J*11.75,0,.1,1.7,4.2,.9,Et("#d6a13a")),re(wt,J*11.75,4.2,.1,2,.32,1.3,qt);Ps.set(g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8",D+lt+17),g&&(g.modelNote="\u95E8\u697C\u6309\u7528\u6237\u63D0\u4F9B\u7684\u5B9E\u666F\u7167\u7247\u590D\u539F\uFF1A\u4E09\u62F1\u7EA2\u8272\u724C\u697C\u3001\u5185\u4FA7\u4E24\u67F1\u91D1\u5B57\u5BF9\u8054\uFF08\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B / \u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0\uFF09\u3001\u5F69\u753B\u989D\u678B\u3001\u4E2D\u533E\u201C\u884C\u9858\u7121\u76E1\u201D\u3001\u4E0A\u90E8\u201C\u5C71\u9580\u201D\u7AD6\u533E\u3001\u4E94\u5EA7\u5C4B\u9876\uFF0C\u62F1\u540E\u4E3A\u9ED1\u8272\u94C1\u9489\u5927\u95E8\uFF0C\u95E8\u524D\u77F3\u72EE\u4E0E\u6C49\u767D\u7389\u680F\u6746\u77F3\u9636\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002")}}{let l=e.buildings.find(b=>b.osmId===609909706),g=e.buildings.find(b=>b.osmId===609909704),_=e.places.find(b=>b.n==="\u8089\u8EAB\u5B9D\u6BBF-\u5730\u85CF\u7985\u5BFA");if(l){let[b,w]=l.rectCenter,L=-l.axis[0],N=-l.axis[1];g&&(g.center[0]-b)*L+(g.center[1]-w)*N<0&&(L=-L,N=-N);let{rot:W,wp:H}=Sr(b,w,L,N),D=Math.cos(W),Z=Math.sin(W),X=([nt,Vt])=>[(nt-b)*D-(Vt-w)*Z,(nt-b)*Z+(Vt-w)*D],k=l.ring.map(X),j=k.map(nt=>nt[0]),K=(Math.max(...j)-Math.min(...j))/2,lt=(Math.max(...j)+Math.min(...j))/2,mt=k.filter(nt=>Math.abs(nt[0]-lt)>K*.6),Bt=Math.max(...mt.map(nt=>nt[1])),dt=Math.min(...mt.map(nt=>nt[1])),qt=Math.min(...k.map(nt=>nt[1])),Yt=k.filter(nt=>nt[1]<dt-.5),wt=di(b,w,_?_.n:"\u5730\u85CF\u7985\u5BFA");wt.rotation.y=W;let F=wt.position.y,ot=Et("#a8302a",{roughness:.7}),Mt=Et("#5d6a74",{roughness:.8}),st=Et("#d6a23c"),_t=Et("#4a2a22"),ft=[],rt=1e9;for(let nt=0;nt<=6;nt++)for(let Vt=0;Vt<=6;Vt++){let pe=f(...H(lt-K+nt*K/3,dt+(Bt-dt)*Vt/6));ft.push(pe),rt=Math.min(rt,pe)}ft.sort((nt,Vt)=>nt-Vt);let Lt=ft[Math.floor(ft.length*.7)]-F+.5,Ce=rt-F-1.2,Nt=2*K,ce=Bt-dt,It=(Bt+dt)/2;re(wt,lt,Ce,It,Nt+1.6,Lt-Ce,ce+1.6,O);{let nt=f(...H(lt,Bt+4))-F,Vt=Lt-nt;if(Vt>.2){let pe=Math.ceil(Vt/.16);for(let se=0;se<pe;se++)re(wt,lt,Ce,Bt+.8+se*.3+.15,10,Lt-(se+1)*Vt/pe-Ce,.3,O);for(let se of[-1,1])re(wt,lt+se*5.3,Ce,Bt+.8+pe*.15,.5,Lt+.9-Ce,pe*.3,O)}}let Wt=6.8;re(wt,lt,Lt,It,Nt-4.4,Wt,ce-4.4,st);let _e=pi(256,256,(nt,Vt)=>{nt.fillStyle="#6b2a20",nt.fillRect(0,0,Vt,Vt),nt.strokeStyle="#3a1a14",nt.lineWidth=3;for(let pe=8;pe<Vt;pe+=16)nt.beginPath(),nt.moveTo(pe,0),nt.lineTo(pe,Vt*.7),nt.stroke(),nt.beginPath(),nt.moveTo(0,pe*.7),nt.lineTo(Vt,pe*.7),nt.stroke();nt.fillStyle="#5a221a",nt.fillRect(0,Vt*.72,Vt,Vt*.28),nt.strokeStyle="#c9a24a",nt.lineWidth=4,nt.strokeRect(4,4,Vt-8,Vt-8)}),ve=7;for(let nt=0;nt<ve;nt++){let Vt=lt-(Nt-4.4)/2+(nt+.5)*(Nt-4.4)/ve;Ls(wt,Vt,Lt+.15,Bt-2.2+.03,(Nt-4.4)/ve-.35,Wt*.75,_e)}for(let nt=0;nt<=8;nt++){let Vt=lt-Nt/2+.6+nt*(Nt-1.2)/8;ke(wt,Vt,Lt,Bt-.6,.3,Wt,ot),ke(wt,Vt,Lt,dt+.6,.3,Wt,ot)}for(let nt=1;nt<7;nt++){let Vt=dt+.6+nt*(ce-1.2)/7;ke(wt,lt-Nt/2+.6,Lt,Vt,.3,Wt,ot),ke(wt,lt+Nt/2-.6,Lt,Vt,.3,Wt,ot)}re(wt,lt,Lt+Wt-.9,Bt-.6,Nt-.6,.9,.5,ot),ps(wt,lt,Lt+Wt,It,Nt+2.4,ce+2.4,3.1,Mt,{hip:!0,upturn:!0});let J=Nt*.6,Tt=ce*.55,At=5.4;re(wt,lt,Lt+Wt,It,J,At,Tt,_t);for(let nt=0;nt<=6;nt++)ke(wt,lt-J/2+.3+nt*(J-.6)/6,Lt+Wt+2.2,It+Tt/2+.25,.24,At-2.2,ot);for(let nt=0;nt<6;nt++){let Vt=lt-J/2+.3+(nt+.5)*(J-.6)/6;Ls(wt,Vt,Lt+Wt+2.6,It+Tt/2+.02,(J-.6)/6-.4,2.2,_e)}let zt=pi(420,140,(nt,Vt,pe)=>{nt.fillStyle="#c79a3c",nt.fillRect(0,0,Vt,pe),nt.fillStyle="#1a1715",nt.fillRect(16,16,Vt-32,pe-32),nt.strokeStyle="#e6c25e",nt.lineWidth=3,nt.strokeRect(24,24,Vt-48,pe-48)});Ls(wt,lt,Lt+Wt+At-1.6,It+Tt/2+.35,3.6,1.2,zt),ps(wt,lt,Lt+Wt+At,It,J+3.4,Tt+3.4,3.8,Mt,{hip:!0,upturn:!0});{let nt=Lt+Wt+At+3.8,Vt=Et("#3d4a44",{roughness:.6,metalness:.2}),pe=Math.max(1,(J+3.4)/2-(Tt+3.4)/2*.8);for(let Ne of[-1,1]){let Ke=re(wt,lt+Ne*pe,nt-.15,It,.35,1.2,.4,Vt);Ke.rotation.z=-Ne*.25}ke(wt,lt,nt,It,.1,.5,gt);let se=new Je(new Wi(.3,12,10),gt);se.position.set(lt,nt+.75,It),wt.add(se)}if(Yt.length){let nt=Yt.map(en=>en[0]),Vt=Math.max(...nt)-Math.min(...nt),pe=(Math.max(...nt)+Math.min(...nt))/2,se=(dt+qt)/2,Ne=dt-qt,Ke=Math.max(...[0,.5,1].map(en=>f(...H(pe,qt+Ne*en))))-F;re(wt,pe,Math.min(Ke,Lt)-1,se,Vt,Math.max(Lt,Ke+.3)-Math.min(Ke,Lt)+1+4.6,Ne,st),ps(wt,pe,Math.max(Lt,Ke+.3)+4.6,se,Vt+1.6,Ne+1.6,2,Mt,{hip:!0,upturn:!0})}Ps.set(_?_.n:"\u5730\u85CF\u7985\u5BFA",Math.max(Ps.get(_?.n)??0,F+Lt+Wt+At+5)),_&&(_.modelNote="\u5317\u95E8\u540E\u7684\u5927\u6BBF\u6309\u7528\u6237\u6307\u8BA4\uFF08OSM way 609909706\uFF09\u505A\u6210\u91CD\u6A90\u6B47\u5C71\u6BBF\u5802\uFF1A\u77F3\u53F0\u57FA\u3001\u7EA2\u67F1\u56DE\u5ECA\u3001\u6728\u683C\u95E8\u3001\u9EC4\u5899\u3001\u4E0A\u5C42\u6728\u6784\u3002\u6BBF\u540D\u4E0E\u5C3A\u5BF8\u672A\u89C1\u516C\u5F00\u8D44\u6599\uFF0C\u5F62\u5236\u4E3A\u793A\u610F\uFF1B\u9662\u4E2D\u65B9\u4EAD\u6309\u536B\u661F\u5F71\u50CF\u4E0E\u5B9E\u666F\u7167\u7247\u8865\u51FA\u3002");{let[nt,Vt]=[-1807,82],pe=di(nt,Vt,_?_.n:"\u5730\u85CF\u7985\u5BFA");pe.rotation.y=W,re(pe,0,-1.2,0,7.6,1.6,7.6,O);for(let Ke of[-1,1])for(let en of[-1,1])ke(pe,Ke*2.9,.4,en*2.9,.22,3.6,ot);re(pe,0,3.6,0,6.4,.45,6.4,Et("#2a6184",{roughness:.7})),ps(pe,0,4.05,0,8.6,8.6,2.8,Mt,{hip:!0,upturn:!0});let se=new Je(new Wi(.28,12,10),gt);se.position.set(0,7.2,0),pe.add(se),ke(pe,0,6.8,0,.08,.4,gt);let Ne=Et("#6a5534",{roughness:.45,metalness:.55});ke(pe,0,.4,0,.7,1.1,Ne),ps(pe,0,1.5,0,1.7,1.7,.7,Ne,{hip:!0,upturn:!0})}}}let uo=null;{let l=e.areas.find(_=>_.id==="r4-juzhilin-site"),g=e.places.find(_=>_.featured);if(l&&g){let mt=function(S,B,Y,bt,Gt,$t=256){return pi($t,$t,(ae,Ee)=>{let Ze=Ii(S),Xe=[];for(let bn=0;bn<B;bn++)for(let In=0;In<B;In++)Xe.push([(In+.12+.76*Ze())*Ee/B,(bn+.12+.76*Ze())*Ee/B,lt(Y[Math.floor(Ze()*Y.length)]),.86+.28*Ze()]);let cn=ae.createImageData(Ee,Ee),vn=lt(bt);for(let bn=0;bn<Ee;bn++)for(let In=0;In<Ee;In++){let Nn=1e9,Mi=1e9,ws=null;for(let as of Xe){let pr=Math.abs(In-as[0]),pl=Math.abs(bn-as[1]);pr=Math.min(pr,Ee-pr),pl=Math.min(pl,Ee-pl);let Mc=pr*pr+pl*pl;Mc<Nn?(Mi=Nn,Nn=Mc,ws=as):Mc<Mi&&(Mi=Mc)}let Ts=(bn*Ee+In)*4,zs=Math.sqrt(Mi)-Math.sqrt(Nn),qr=(Ze()-.5)*18;if(zs<Gt)for(let as=0;as<3;as++)cn.data[Ts+as]=vn[as]+qr*.4;else{let as=ws[3]*(zs<Gt+2.5?.82:1);for(let pr=0;pr<3;pr++)cn.data[Ts+pr]=ws[2][pr]*as+qr}cn.data[Ts+3]=255}ae.putImageData(cn,0,0)},{repeat:!0})},St=function(S,B,Y,bt,Gt,$t,ae,Ee=2){if(Y-B<.001||Gt-bt<.001||ae-$t<.001)return;let Ze=Y-B,Xe=Gt-bt,cn=ae-$t,vn=new bi(Ze,Xe,cn),bn=vn.attributes.uv,In=[[cn,Xe,$t,bt],[cn,Xe,$t,bt],[Ze,cn,B,$t],[Ze,cn,B,$t],[Ze,Xe,B,bt],[Ze,Xe,B,bt]];for(let Nn=0;Nn<6;Nn++)for(let Mi=0;Mi<4;Mi++){let ws=Nn*4+Mi;bn.setXY(ws,(bn.getX(ws)*In[Nn][0]+In[Nn][2])/Ee,(bn.getY(ws)*In[Nn][1]+In[Nn][3])/Ee)}vn.translate((B+Y)/2,(bt+Gt)/2,-($t+ae)/2),Oi(vn,S)},Ei=function(S,B,Y,bt,Gt,$t=[[0,0],[1,0],[1,1],[0,1]]){let ae=new Rn,Ee=[B,Y,bt,B,bt,Gt].map(Vp).flat(),Ze=[0,1,2,0,2,3].map(Xe=>$t[Xe]).flat();ae.setAttribute("position",new Qe(Ee,3)),ae.setAttribute("uv",new Qe(Ze,2)),ae.computeVertexNormals(),Oi(ae,S)},hx=function(S,B,Y,bt,Gt=[[0,0],[1,0],[.5,1]]){let $t=new Rn;$t.setAttribute("position",new Qe([B,Y,bt].map(Vp).flat(),3)),$t.setAttribute("uv",new Qe(Gt.flat(),2)),$t.computeVertexNormals(),Oi($t,S)},wr=function(S,B,Y=1.05){for(let bt=1;bt<S.length;bt++){let Gt=S[bt-1],$t=S[bt],ae=B[bt-1],Ee=B[bt];Ei(dc,[Gt[0],ae,Gt[1]],[$t[0],Ee,$t[1]],[$t[0],Ee+Y,$t[1]],[Gt[0],ae+Y,Gt[1]]);let Ze=new bi(1,1,1),Xe=$t[0]-Gt[0],cn=$t[1]-Gt[1],vn=Math.hypot(Xe,cn);Ze.scale(vn,.035,.05),Ze.rotateY(Math.atan2(cn,Xe)),Ze.rotateZ(0),Ze.translate((Gt[0]+$t[0])/2,(ae+Ee)/2+Y,-(Gt[1]+$t[1])/2),Oi(Ze,sa)}},mi=function(S,B,Y,bt=bs){ms(bt,S,B,Y,.3,.42,10,.26),ki(bt,S,B+.62,Y+.18,.3,.28,.12)},Xs=function(S,B,Y,bt=.45){ms(Zn,S,B,Y,.05,.7,6),ms(rs,S,B+.7,Y,bt,.05,16)},Wr=function(S,B,Y,bt=.12,Gt=.35,$t=1){St(ji,S-bt/2,S+bt/2,B,B+Gt,Y-.02,Y+.04*$t)},_=l.frame,b=_.origin,w=_.u,L=[w[1],-w[0]],N=_.length,W=_.depth,H=_.front,D=-9,Z=(S,B)=>[b[0]+w[0]*S+L[0]*B,b[1]+w[1]*S+L[1]*B],X=f(...Z(3,H))+.25,k=S=>f(...Z(S,H))+.25-X,j=(S,B)=>li(...Z(S,B))-X;is.o.set(b[0],b[1],w[0],w[1]),is.s.set(0,N,H,W);let K=di(b[0],b[1],g.n);K.position.y=X,K.rotation.y=Math.atan2(-L[0],-L[1]);let lt=S=>[parseInt(S.slice(1,3),16),parseInt(S.slice(3,5),16),parseInt(S.slice(5,7),16)],Bt=mt(41,9,["#8e8b84","#7d7a73","#9a968d","#6f6d68","#a8a296"],"#c9c5bb",1.6),dt=mt(57,7,["#a8855f","#94765a","#b99c78","#7f6a55","#c2a784","#8c7b6b"],"#efe9dc",2.4),qt=pi(256,256,(S,B)=>{let Y=Ii(9);for(let bt=0;bt<16;bt++){let Gt=Y();S.fillStyle=`rgb(${104+Gt*18|0},${70+Gt*12|0},${48+Gt*9|0})`,S.fillRect(bt*16,0,16,B),S.fillStyle="#3b2618",S.fillRect(bt*16+14,0,2,B)}for(let bt=0;bt<2500;bt++)S.fillStyle=`rgba(40,22,12,${Y()*.12})`,S.fillRect(Y()*B,Y()*B,1,6+Y()*14)},{repeat:!0}),Yt=pi(256,256,(S,B)=>{let Y=Ii(13);for(let bt=0;bt<18;bt++){let Gt=bt*B/18;for(let $t=-(bt*53%120);$t<B;$t+=120+bt*31%60){let ae=Y();S.fillStyle=`rgb(${120+ae*22|0},${80+ae*14|0},${60+ae*10|0})`,S.fillRect($t,Gt,118+bt*31%60,B/18-1.6)}}for(let bt=0;bt<3e3;bt++)S.fillStyle=`rgba(50,28,18,${Y()*.1})`,S.fillRect(Y()*B,Y()*B,10+Y()*20,1)},{repeat:!0}),wt=pi(256,256,(S,B)=>{let Y=Ii(21);S.fillStyle="#5e2716",S.fillRect(0,0,B,B);let bt=B/10,Gt=B/8;for(let $t=0;$t<8;$t++)for(let ae=0;ae<10;ae++){let Ee=ae*bt,Ze=$t*Gt,Xe=Y(),cn=S.createLinearGradient(Ee,0,Ee+bt,0),vn=[184+Xe*20,86+Xe*16,48+Xe*10];cn.addColorStop(0,`rgb(${vn[0]*.55|0},${vn[1]*.55|0},${vn[2]*.55|0})`),cn.addColorStop(.45,`rgb(${vn[0]|0},${vn[1]|0},${vn[2]|0})`),cn.addColorStop(.62,`rgb(${Math.min(255,vn[0]*1.14)|0},${vn[1]*1.12|0},${vn[2]*1.1|0})`),cn.addColorStop(1,`rgb(${vn[0]*.5|0},${vn[1]*.5|0},${vn[2]*.5|0})`),S.fillStyle=cn,S.fillRect(Ee+1,Ze+2,bt-2,Gt-2),S.fillStyle="rgba(40,14,6,.55)",S.fillRect(Ee,Ze,bt,3)}},{repeat:!0}),F=(S,B,Y)=>pi(128,128,(bt,Gt)=>{let $t=Ii(Y);bt.fillStyle=S,bt.fillRect(0,0,Gt,Gt);for(let ae=0;ae<3500;ae++)bt.fillStyle=B[Math.floor($t()*B.length)],bt.fillRect($t()*Gt,$t()*Gt,1+$t()*1.5,1+$t()*1.5)},{repeat:!0}),ot=F("#cdc2ae",["#e6dccb","#a99b86","#bfb09a","#8f8270"],3),Mt=F("#565f6b",["#79828d","#3c434c","#8b939c","#4a525c"],4),st=F("#edebe5",["#f6f4ef","#e2dfd7","#e8e5de"],5),_t=pi(128,128,(S,B)=>{S.fillStyle="#d8d3c7",S.fillRect(0,0,B,B),S.strokeStyle="#b8b2a5",S.lineWidth=2;for(let Y=0;Y<=B;Y+=B/2)S.beginPath(),S.moveTo(Y,0),S.lineTo(Y,B),S.stroke(),S.beginPath(),S.moveTo(0,Y),S.lineTo(B,Y),S.stroke()},{repeat:!0}),ft=pi(256,192,(S,B,Y)=>{let bt=S.createLinearGradient(0,0,0,Y);bt.addColorStop(0,"#ffe2ad"),bt.addColorStop(.55,"#f4bf73"),bt.addColorStop(1,"#c8813e"),S.fillStyle=bt,S.fillRect(0,0,B,Y),S.fillStyle="#f7ecd6",S.fillRect(B*.1,Y*.62,B*.46,Y*.2),S.fillStyle="#8a5a36",S.fillRect(B*.1,Y*.52,B*.46,Y*.1),S.fillStyle="#fff3d8",S.beginPath(),S.arc(B*.75,Y*.34,Y*.1,0,Math.PI*2),S.fill(),S.fillStyle="#6d4a30",S.fillRect(B*.72,Y*.44,B*.06,Y*.4),S.fillStyle="#2a2b2d",S.fillRect(0,0,B,7),S.fillRect(0,Y-7,B,7),S.fillRect(0,0,7,Y),S.fillRect(B-7,0,7,Y),S.fillRect(B/2-3,0,6,Y)}),rt=(S,B={})=>tt({color:S,roughness:.85,side:pn,...B}),Lt=rt("#ffffff",{map:st}),Ce=rt("#223044"),Nt=rt("#ffffff",{map:qt,roughness:.75}),ce=rt("#ffffff",{map:Bt,roughness:.95}),It=rt("#ffffff",{map:dt,roughness:.95}),Wt=rt("#ffffff",{map:wt,roughness:.7}),_e=rt("#8a3b21",{roughness:.7}),ve=rt("#ffffff",{map:Yt,roughness:.8}),J=rt("#ffffff",{map:ot}),Tt=rt("#ffffff",{map:Mt}),At=rt("#ffffff",{map:_t}),zt=rt("#a9a99f"),nt=rt("#c9c4b8"),Vt=rt("#2c2e31",{roughness:.5}),pe=rt("#6e2c1f",{roughness:.6}),se=rt("#4a4e52",{roughness:.6}),Ne=rt("#ddd8cc"),Ke=rt("#ebe8e0"),en=rt("#8d3c26"),fr=rt("#9a6a36"),Us=rt("#56683a"),zn=rt("#3b5a33"),Xn=rt("#5b4636"),wn=rt("#bd8e78"),bs=rt("#a9763d"),rs=rt("#6b4a30"),Zn=rt("#26282b",{roughness:.45,metalness:.5}),ia=rt("#c93a24"),cl=rt("#17344d",{roughness:.06,metalness:.45}),dc=tt({color:"#cfeee9",transparent:!0,opacity:.26,roughness:.05,metalness:.1,side:pn,depthWrite:!1}),sa=rt("#8fe0d2",{emissive:"#7fe7d6",emissiveIntensity:.55}),Ni=rt("#ffb24a",{emissive:"#ff9f2e",emissiveIntensity:2.2}),ji=rt("#ffdca0",{emissive:"#ffc46b",emissiveIntensity:1.8}),os=tt({map:ft,emissive:"#ffffff",emissiveMap:ft,emissiveIntensity:.8,roughness:.25,side:pn}),Er=new Map,Oi=(S,B)=>{Er.has(B)||Er.set(B,[]),Er.get(B).push(S.index?S.toNonIndexed():S)},Vp=([S,B,Y])=>[S,B,-Y],ra=(S,B,Y,bt,Gt,$t)=>{let ae=new es(Y-B,Gt-bt);ae.translate((B+Y)/2,(bt+Gt)/2,-$t),Oi(ae,S)},pc=(S,B,Y,bt,Gt,$t,ae)=>{let Ee=new es(bt-Y,$t-Gt);Ee.rotateY(ae*Math.PI/2),Ee.translate(B,(Gt+$t)/2,-(Y+bt)/2),Oi(Ee,S)},ms=(S,B,Y,bt,Gt,$t,ae=12,Ee=Gt)=>{let Ze=new Gi(Ee,Gt,$t,ae);Ze.translate(B,Y+$t/2,-bt),Oi(Ze,S)},ki=(S,B,Y,bt,Gt,$t,ae)=>{let Ee=new Wi(1,10,7);Ee.scale(Gt,$t,ae),Ee.translate(B,Y,-bt),Oi(Ee,S)},ux=(S,B,Y,bt,Gt=.5)=>{let $t=Ii(Math.round(S*97+bt*13));for(let ae=S+.3;ae<B-.1;ae+=.55)ki($t()<.7?en:fr,ae,Y+.22,bt+($t()-.5)*Gt*.4,.38,.3+$t()*.12,Gt*.55)},Gr=(S,B,Y,bt,Gt,$t=.55)=>{St(Ke,S,B,Y,Y+$t,bt,Gt),ux(S,B,Y+$t,(bt+Gt)/2,Gt-bt)},oa=(S,B,Y,bt,Gt,$t)=>wr([[S,B],[Y,bt]],[Gt,Gt],$t),Qt=4.2,Oe=8.4,Jn=.6,Be=Math.min(k(32)+.45,0),jn=6.5,si=24.5,gi=27.3,fx=38,$e=44.3,Kn=36.6,Ge=3.65,Ln=k($e),xn=Qt+1.4;for(let S=0;S<$e-1e-6;S+=1){let B=Math.min($e,S+1),Y=k(S),bt=k(B);Ei(zt,[S,Y,1.2],[B,bt,1.2],[B,bt,H],[S,Y,H],[[S/2,.6],[B/2,.6],[B/2,-.4],[S/2,-.4]]),Ei(zt,[S,D,H],[B,D,H],[B,bt,H],[S,Y,H])}Ei(zt,[0,D,1.2],[0,D,H],[0,k(0),H],[0,k(0),1.2]),St(Ce,0,jn,D,.38,1,8.5),St(Lt,0,jn,.38,3.95,1,8.5,4),St(nt,-.05,jn+.05,3.95,Qt,.95,8.5),St(J,0,jn,Qt,Qt+.02,1,8.5);for(let S of[1.85,4.65])ra(os,S-1.1,S+1.1,.95,3,.99),St(Vt,S-1.16,S+1.16,.89,.95,.94,1),St(Vt,S-1.16,S+1.16,3,3.06,.94,1);Wr(3.25,2.1,.97,.12,.32),Wr(.35,2.1,.97,.12,.32),Wr(jn-.35,2.1,.97,.12,.32),pc(os,-.01,4.2,6.4,1,2.9,-1),oa(0,1.02,jn,1.02,Qt,1.05),oa(.02,1,.02,8.5,Qt,1.05),oa(jn-.02,1,jn-.02,4.6,Qt,1.05),ms(Ke,1.5,Qt,2.6,.78,.5,24),ki(en,1.5,Qt+.75,2.6,.62,.36,.62),mi(3.6,Qt,2.2,Zn),mi(4.6,Qt,2.5,Zn),Xs(4.1,Qt,3.2,.3),St(ce,jn,si,D,Jn,1.2,4.6,3),St(At,jn,si,Jn,Jn+.04,1.75,4.6),St(ce,jn,si,Jn,Jn+1.05,1.2,1.75,3),St(nt,jn-.05,si,Jn+1.05,Jn+1.15,1.15,1.8);let Fu=(si-jn)/5;for(let S=0;S<5;S++){let B=jn+(S+.5)*Fu;ra(os,B-1.15,B+1.15,Jn+.08,Jn+2.6,4.52),St(Vt,B-1.2,B+1.2,Jn+2.6,Jn+2.68,4.5,4.56),St(Vt,B-.03,B+.03,Jn+.08,Jn+2.6,4.49,4.53),mi(B-.75,Jn,3),mi(B+.75,Jn,3),Xs(B,Jn,2.6,.28),S&&St(ce,jn+S*Fu-.2,jn+S*Fu+.2,Jn,Jn+1.75,1.75,4.5,3)}St(Lt,jn,si,Jn,3.9,4.6,10.5,4),St(Nt,jn,si,Jn,3.62,4.52,4.6),Ei(Nt,[jn,3.85,4.6],[si,3.85,4.6],[si,3.62,3],[jn,3.62,3],[[0,0],[9,0],[9,.8],[0,.8]]),St(rs,jn,si,3.44,3.64,2.95,3.05),St(Ni,jn,si,3.4,3.45,2.98,3.06),St(nt,jn,si,3.9,Qt,4.45,10.5);let mc=k(25.9),Bu=Math.ceil((Qt-mc)/.165),dx=(Qt-mc)/Bu,zu=1.3+Bu*.28;for(let S=0;S<Bu;S++){let B=1.3+S*.28,Y=mc+(S+1)*dx;St(Ne,si+.4,gi-.4,D,Y,B,B+.28),St(Ni,si+.4,gi-.4,Y-.07,Y-.035,B-.02,B+.01),St(Lt,si,si+.4,D,Y+.95,B,B+.28,4),St(Lt,gi-.4,gi,D,Y+.18,B,B+.28,4)}wr([[gi-.2,1.3],[gi-.2,zu]],[mc+.18,Qt+.18],.95),St(Lt,si-.3,si+.4,k(24.6)-.2,Jn+2.3,.3,1.3,4),St(Lt,gi-.4,gi+.3,k(27.4)-.2,Jn+2.3,.3,1.3,4),St(nt,si-.35,si+.45,Jn+2.3,Jn+2.4,.25,1.35),St(nt,gi-.45,gi+.35,Jn+2.3,Jn+2.4,.25,1.35);let dr=[29,30.8],gc=Math.max(0,Math.ceil((Be-k(29.9))/.16)),px=gc?(Be-k(29.9))/gc:0,mx=1.2+gc*.3;St(ce,gi,dr[0],D,Be,1.2,5.6,3),St(ce,dr[1],Kn,D,Be,1.2,5.6,3),St(ce,dr[0],dr[1],D,Be,mx,5.6,3);for(let S=0;S<gc;S++){let B=1.2+S*.3;St(Ne,dr[0],dr[1],D,k(29.9)+(S+1)*px,B,B+.3)}St(At,gi,Kn,Be,Be+.04,1.75,5.6),St(ce,gi,dr[0],Be,Be+.85,1.2,1.7,3),St(ce,dr[1],Kn-.9,Be,Be+.85,1.2,1.7,3),St(nt,gi,dr[0],Be+.85,Be+.95,1.15,1.75),St(nt,dr[1],Kn-.9,Be+.85,Be+.95,1.15,1.75),St(Lt,gi,$e,Be,3.9,5.6,12.5,4),St(Nt,gi,Kn,Be,3.9,5.52,5.6);let xc=Math.min(3.5,3.6-Be-.2);for(let[S,B]of[[27.9,31.3],[31.9,35.9]]){ra(os,S,B,Be+.05,Be+xc,5.5),St(Vt,S-.05,B+.05,Be+xc,Be+xc+.07,5.47,5.53);for(let Y=S+(B-S)/3;Y<B-.1;Y+=(B-S)/3)St(Vt,Y-.03,Y+.03,Be+.05,Be+xc,5.46,5.5)}for(let S of[32.3,33.1,33.9])ms(Zn,S,Be,4.9,.03,.9,5),ki(ia,S,Be+1.05,4.9,.28,.34,.28);St(se,gi,Kn,3.9,Qt+.05,5.42,5.6),St(Ni,gi,Kn,3.86,3.9,5.44,5.52),St(ce,0,jn,D,Qt,8.5,W,3),St(ce,jn,si,D,Qt,10.5,W,3),St(ce,si,gi,D,Qt,zu,W,3),St(ce,gi,fx,D,Qt,12.5,W,3),St(J,0,4,Qt,Qt+.03,8.5,14.8);let qn=[4,18.5],nn=[5.2,14.2],qs=7.8,Gp=2.6,Ns=(nn[0]+nn[1])/2,Os=qs+Gp,hl=Gp/((nn[1]-nn[0])/2),Pn=.6,ul=.35,Wp=S=>Os-hl*(S-Ns),vo=Ns+(Os-Oe)/hl,ci=[9.9,13.1],gs=[vo+.2,vo+3.4],ku=gs[1]+.2;Gr(jn+.1,qn[1]-.1,Qt,4.5,5.15,.5),St(Lt,qn[0],qn[1],Qt,qs,nn[0],nn[1],4);for(let S=0;S<4;S++){let B=qn[0]+(S+.5)*(qn[1]-qn[0])/4;ra(os,B-1.3,B+1.3,Qt+.45,Qt+2.85,nn[0]-.02),St(pe,B-1.42,B+1.42,Qt+.33,Qt+.45,nn[0]-.08,nn[0]),St(pe,B-1.42,B+1.42,Qt+2.85,Qt+2.97,nn[0]-.08,nn[0]),St(pe,B-1.42,B-1.3,Qt+.45,Qt+2.85,nn[0]-.08,nn[0]),St(pe,B+1.3,B+1.42,Qt+.45,Qt+2.85,nn[0]-.08,nn[0]),St(Vt,B-.03,B+.03,Qt+.45,Qt+2.85,nn[0]-.06,nn[0]-.02),St(Vt,B-1.3,B+1.3,Qt+2.2,Qt+2.25,nn[0]-.06,nn[0]-.02),S<3&&Wr(qn[0]+(S+1)*(qn[1]-qn[0])/4,Qt+1.9,nn[0]-.03,.12,.34)}St(pe,qn[0],qn[1],qs-.5,qs-.12,nn[0]-.08,nn[0]),St(Ni,qn[0],qn[1],qs-.12,qs-.06,nn[0]-.12,nn[0]-.02),pc(os,qn[0]-.01,8.6,10.8,Qt+.8,Qt+2.6,-1);{let S=qs-hl*Pn,B=qn[0]-ul,Y=qn[1]+ul,bt=(Y-B)/2,Gt=Math.hypot(Ns-nn[0]+Pn,Os-S)/2;Ei(Wt,[B,S,nn[0]-Pn],[Y,S,nn[0]-Pn],[Y,Os,Ns],[B,Os,Ns],[[0,Gt],[bt,Gt],[bt,0],[0,0]]),Ei(Wt,[Y,S,nn[1]+Pn],[B,S,nn[1]+Pn],[B,Os,Ns],[Y,Os,Ns],[[bt,Gt],[0,Gt],[0,0],[bt,0]]),Ei(_e,[B,S-.14,nn[0]-Pn],[Y,S-.14,nn[0]-Pn],[Y,S,nn[0]-Pn],[B,S,nn[0]-Pn]),Ei(_e,[Y,S-.14,nn[1]+Pn],[B,S-.14,nn[1]+Pn],[B,S,nn[1]+Pn],[Y,S,nn[1]+Pn]);let $t=new Gi(.17,.17,Y-B+.3,10);$t.rotateZ(Math.PI/2),$t.translate((B+Y)/2,Os+.06,-Ns),Oi($t,_e);for(let[ae,Ee]of[[B-.1,-1],[Y+.1,1]]){let Ze=new bi(.7,.24,.3);Ze.rotateZ(Ee*.55),Ze.translate(ae+Ee*.12,Os+.25,-Ns),Oi(Ze,_e)}for(let ae of qn){hx(Lt,[ae,qs,nn[0]],[ae,qs,nn[1]],[ae,Os,Ns]);for(let[Ee,Ze]of[[nn[0]-Pn,Ns],[nn[1]+Pn,Ns]]){let Xe=qs-hl*Pn,cn=ae===qn[0]?-ul:ul;Ei(_e,[ae+cn,Xe,Ee],[ae+cn,Os,Ze],[ae+cn,Os+.2,Ze],[ae+cn,Xe+.2,Ee])}for(let Ee of[nn[0]-Pn,nn[1]+Pn]){let Ze=new bi(.28,.5,.28),Xe=ae===qn[0]?-1:1;Ze.rotateZ(Xe*.5),Ze.translate(ae+Xe*(ul+.1),qs-hl*Pn+.25,-Ee),Oi(Ze,_e)}}for(let[ae,Ee,Ze]of[[6,10.4,3],[12.6,17,3],[10.4,12.6,1]])for(let Xe=3-Ze;Xe<3;Xe++){let cn=vo-.8*Xe,vn=cn-.8,bn=Wp(vn)+.35;St(Nt,ae,Ee,Wp(cn)-.2,bn-.05,vn,cn,1),St(ve,ae-.03,Ee+.03,bn-.06,bn,vn-.02,cn+.05),St(Ni,ae,Ee,bn-.13,bn-.08,cn+.01,cn+.05)}for(let ae of[8.2,14.8])Wr(ae,Oe+.6,vo+.02,.14,.22);St(ve,qn[0],ci[0],Oe-.3,Oe+.03,vo,nn[1]+Pn),St(ve,ci[1],qn[1],Oe-.3,Oe+.03,vo,nn[1]+Pn),St(ve,ci[0],ci[1],Oe-.3,Oe+.03,vo,gs[0]),St(cl,ci[0],ci[1],Oe-.6,Oe-.08,gs[0],gs[1]),St(nt,ci[0]-.2,ci[1]+.2,Oe-.1,Oe+.06,gs[1],gs[1]+.2),St(nt,ci[0]-.2,ci[0],Oe-.1,Oe+.06,gs[0],gs[1]),St(nt,ci[1],ci[1]+.2,Oe-.1,Oe+.06,gs[0],gs[1]),Gr(7.4,ci[0]-.3,Oe,gs[1]-.6,gs[1]+.9,.6),Gr(ci[1]+.3,15.6,Oe,gs[1]-.6,gs[1]+.9,.6)}let Ss=[35.3,37.3];St(It,0,ci[0]-.2,Qt,Oe,nn[1]+Pn,W,3),St(It,ci[1]+.2,Ss[0],Qt,Oe,nn[1]+Pn,W,3),St(It,ci[0]-.2,ci[1]+.2,Qt,Oe,ku,W,3),St(It,ci[0]-.2,ci[1]+.2,Qt,Oe-.6,nn[1]+Pn,ku,3),St(It,qn[1],20.5,Qt,Oe,12.5,nn[1]+Pn,3),St(J,0,ci[0]-.2,Oe,Oe+.03,nn[1]+Pn,W),St(J,ci[1]+.2,Ss[0],Oe,Oe+.03,nn[1]+Pn,W),St(J,ci[0]-.2,ci[1]+.2,Oe,Oe+.03,ku,W),St(J,qn[1],20.5,Oe,Oe+.03,12.5,nn[1]+Pn),St(ve,15.8,18.3,Oe+.02,Oe+.05,nn[1]+Pn,W-1),oa(0,nn[1]+Pn+.02,qn[0],nn[1]+Pn+.02,Oe,1.05);{for(let Y of[-1,1])for(let bt of[-1,1]){let Gt=new bi(.06,2.3,.06);Gt.rotateX(bt*.18),Gt.translate(2.4+Y*1,Oe+1.1,-(19.5+bt*.2)),Oi(Gt,Zn)}St(Zn,2.4-1.05,2.4+1.05,Oe+2.2,Oe+2.26,19.5-.05,19.5+.05),Ei(se,[2.4-1.2,Oe+2.35,19.5-.8],[2.4+1.2,Oe+2.35,19.5-.8],[2.4+1.2,Oe+2.1,19.5+.8],[2.4-1.2,Oe+2.1,19.5+.8]),St(se,2.4-.8,2.4+.8,Oe+.55,Oe+.7,19.5-.25,19.5+.25)}Xs(6.5,Oe,21.5,.45),mi(5.8,Oe,21.5,Zn),mi(7.2,Oe,21.5,Zn),St(ve,qn[1],si,Qt,Qt+.05,4.6,12.5),St(ve,si,gi,Qt,Qt+.05,zu,12.5),St(ve,gi,$e,Qt,Qt+.05,5.6,12.5),St(ve,Kn,$e,Qt,Qt+.05,Ge,5.6),oa(qn[1],4.62,si,4.62,Qt,1.05),wr([[gi,5.62],[Kn,5.62],[Kn,Ge+.02],[$e-.02,Ge+.02],[$e-.02,12.5]],[Qt,Qt,Qt,Qt,Qt],1.05);{ms(Xn,21.6,Qt,9.3,.16,1.6,8,.2);let Y=new Gi(.09,.13,1.4,6);Y.rotateZ(.7),Y.translate(21.6+.45,Qt+1.7,-9.3),Oi(Y,Xn);for(let[bt,Gt,$t,ae]of[[-.6,1.2,.1,1],[.5,1.7,-.1,1.15],[1.2,2.25,.2,.9],[-.1,2.45,0,.95],[.3,3,.05,.7]])ki(zn,21.6+bt,Qt+Gt,9.3+$t,ae,.22,ae*.8);St(Lt,21.6-1.3,21.6+1.3,Qt,Qt+.4,9.3-1.3,9.3+1.3,4),ki(en,21.6+.9,Qt+.55,9.3+.9,.5,.3,.45),ki(fr,21.6-.8,Qt+.55,9.3+.8,.45,.28,.4)}St(Tt,23.5,33.5,Qt+.03,Qt+.08,9.1,11.2,1.5);for(let S of[25.2,28.6,32])for(let B of[9.4,10.2,11])St(At,S-.45,S+.45,Qt+.05,Qt+.11,B-.28,B+.28,1);Gr(19,22.8,Qt,11.4,12.3),Gr(24.6,28.4,Qt+.02,11.55,12.3),Gr(30.2,33.8,Qt+.02,11.55,12.3);for(let S of[26.2,31.2])St(wn,S,S+1.7,Qt+.05,Qt+.5,7.25,7.7,1);{let S=new Gi(.62,.72,.1,9);S.translate(28.9,Qt+.72,-7.5),Oi(S,rs),ms(rs,28.9,Qt+.05,7.5,.18,.67,7)}Xs(34.6,Qt+.05,8.2,.4),mi(33.9,Qt+.05,8.2,Zn),mi(35.3,Qt+.05,8.2,Zn),Xs(36.7,Qt+.05,10.2,.4),mi(36,Qt+.05,10.2,Zn),mi(37.4,Qt+.05,10.2,Zn),Xs(41.3,Qt+.05,8.4,.45),mi(40.6,Qt+.05,8.4,Zn),mi(42,Qt+.05,8.4,Zn),Xs(39.2,Qt+.05,5,.4),mi(38.5,Qt+.05,5,Zn),mi(39.9,Qt+.05,5,Zn);let Hi=[20.5,35],Qn=[12.5,18],Xr=7.6;St(Lt,Hi[0],Hi[1],Qt,Xr,Qn[0],Qn[1],4),St(se,Hi[0],Hi[1],Qt,Qt+.14,Qn[0]-.06,Qn[0]);for(let[S,B]of[[21.3,23.9],[25.5,28.1],[29.3,33.3]])ra(os,S,B,Qt+.08,Qt+2.75,Qn[0]-.02),St(Vt,S-.06,B+.06,Qt+2.75,Qt+2.83,Qn[0]-.07,Qn[0]),St(Vt,S-.06,S,Qt+.08,Qt+2.75,Qn[0]-.07,Qn[0]),St(Vt,B,B+.06,Qt+.08,Qt+2.75,Qn[0]-.07,Qn[0]),St(Vt,(S+B)/2-.03,(S+B)/2+.03,Qt+.08,Qt+2.75,Qn[0]-.06,Qn[0]-.02);for(let S of[24.7,28.7,34.1])Wr(S,Qt+1.3,Qn[0]-.03,.06,1.3);St(se,Hi[0]-.3,Hi[1]+.3,Xr,Oe,Qn[0]-1,Qn[1]+.2),St(Ni,Hi[0]-.3,Hi[1]+.3,Xr-.05,Xr,Qn[0]-1,Qn[0]-.94),St(Ni,Hi[0]-.3,Hi[0]-.24,Xr-.05,Xr,Qn[0]-1,Qn[1]);for(let S=Hi[0]+1;S<Hi[1];S+=2.4)St(ji,S-.09,S+.09,Xr-.03,Xr,Qn[0]-.62,Qn[0]-.44);St(J,Hi[0],Hi[1],Oe,Oe+.03,Qn[0]-1,Qn[1]);{let S=[[qn[1],12.52],[Hi[0]-.3,12.52]];for(let B=1;B<=8;B++){let Y=B/8*Math.PI/2;S.push([Hi[0]-.3+2.2*Math.sin(Y),Qn[0]-.98+1*Math.cos(Y)])}S.push([Hi[1]+.3,Qn[0]-.98]),wr(S,S.map(()=>Oe),1.05)}Xs(24,Oe+.03,14.5,.45),mi(23.3,Oe+.03,14.5,Zn),mi(24.7,Oe+.03,14.5,Zn),Xs(30,Oe+.03,15.2,.45),mi(29.3,Oe+.03,15.2,Zn),mi(30.7,Oe+.03,15.2,Zn);let gx=rt("#34363a",{roughness:.95}),Xp=rt("#e9e7df",{roughness:.8}),xx=rt("#2b3440"),qp=rt("#a8a39a",{roughness:.95}),yx=rt("#bdb2a0",{roughness:.95}),_x=rt("#ddd6c8",{roughness:.8}),Hu=rt("#c9cdd1",{roughness:.35,metalness:.12}),Vu=rt("#1f262c",{roughness:.1,metalness:.3}),Gu=rt("#18191b"),Yp=rt("#f2f3f1",{roughness:.4}),vx=rt("#3f7dff",{emissive:"#3d78ff",emissiveIntensity:1.6}),$p=rt("#4c3a2c",{roughness:1}),Mx=rt("#2e4b2c",{roughness:.95}),Zp=rt("#3a5b35",{roughness:.95}),bx=rt("#4a6c3f",{roughness:.95}),Jp=rt("#5d5a55",{roughness:.7}),Sx=rt("#a8743f",{roughness:.6}),jp=rt("#eeebe4"),Ex=rt("#6c6a66",{roughness:.9}),wx=rt("#5f7a3e",{roughness:1}),Tx=rt("#b9bbb8",{roughness:.5}),Kp=rt("#d2311f",{emissive:"#8a150a",emissiveIntensity:.55,roughness:.6}),Qp=rt("#e67a2c",{emissive:"#8a3a0c",emissiveIntensity:.5,roughness:.6}),Ax=rt("#e8c74c",{emissive:"#7d6414",emissiveIntensity:.45,roughness:.6}),fl=(S,B,Y,bt,Gt=bt)=>{let $t=new V(B[0],B[1],-B[2]),ae=new V(Y[0],Y[1],-Y[2]),Ee=ae.clone().sub($t),Ze=Ee.length(),Xe=new Gi(Gt,bt,Ze,7);Xe.translate(0,Ze/2,0),Xe.applyQuaternion(new _s().setFromUnitVectors(new V(0,1,0),Ee.normalize())),Xe.translate($t.x,$t.y,$t.z),Oi(Xe,S)},Wu=(S,B=0)=>tt({map:S,roughness:.55,emissive:B?"#ffffff":"#000000",emissiveMap:B?S:null,emissiveIntensity:B,side:pn}),Xu=(S,B,Y,bt,Gt,$t,{emissive:ae=0}={})=>{let Ee=new Je(new es(Y-B,Gt-bt),Wu(S,ae));return Ee.position.set((B+Y)/2,(bt+Gt)/2,-$t+.01),K.add(Ee),Ee},tm=(S,B,Y,bt,Gt,$t,{emissive:ae=0}={})=>{let Ee=new Je(new es(bt-Y,$t-Gt),Wu(S,ae));return Ee.rotation.y=Math.PI/2,Ee.position.set(B,(Gt+$t)/2,-(Y+bt)/2),K.add(Ee),Ee},qu='"Xingkai SC","STXingkai","Kaiti SC","STKaiti","KaiTi",serif',wi=S=>k(S)+.03,yc=Ln+3.3,Fs=Qt-.9,ti=12.5,Fi=19.9,Yu=Math.max(1,Math.ceil((Be-Ln)/.165)),em=(Be-Ln)/Yu,_c=.38,Bs=$e-Yu*_c;St(Lt,Kn,$e,Be,3.9,Ge,5.6,4),St(ce,Kn,$e-.42,D,Be,Ge,5.6,3),St(It,Kn,$e-.01,D,Be+.06,Ge-.08,Ge,2),St(Nt,Kn,$e,Be+.06,3.9,Ge-.08,Ge,1),St(Nt,Kn-.08,Kn,Be,3.9,Ge,5.6,1);{let S=Bs+.35,B=$e-1.35;ra(os,S,B,Be+.45,Be+2.85,Ge-.1);for(let[Y,bt,Gt,$t]of[[S-.15,B+.15,Be+.3,Be+.45],[S-.15,B+.15,Be+2.85,Be+3],[S-.15,S,Be+.3,Be+3],[B,B+.15,Be+.3,Be+3],[(S+B)/2-.05,(S+B)/2+.05,Be+.45,Be+2.85]])St(Sx,Y,bt,Gt,$t,Ge-.17,Ge-.08);St(Vt,S-.25,B+.25,Be+.2,Be+3.1,Ge-.1,Ge-.08);for(let Y of[Kn+.8,$e-.6])St(ji,Y-.03,Y+.03,Be+1.2,Be+2.6,Ge-.12,Ge-.08)}pc(os,Kn-.09,Ge+.35,Ge+1.45,Be+.05,Be+2.55,-1),St(Vt,Kn-.12,Kn-.08,Be+2.55,Be+2.65,Ge+.3,Ge+1.5),Xu(pi(128,72,(S,B,Y)=>{S.fillStyle="#1d3f6e",S.fillRect(0,0,B,Y),S.fillStyle="#fff",S.font='600 18px "PingFang SC",sans-serif',S.textAlign="center",S.fillText("\u51E4\u5F62\u65B0\u6751",B/2,28),S.font='700 28px "PingFang SC",sans-serif',S.fillText("19",B/2,62)}),$e-.55,$e-.2,Be+.1,Be+.32,Ge-.1),St(se,Kn,$e,3.9,Qt+.05,Ge-.35,Ge),St(jp,Kn,$e,3.88,3.9,Ge-.33,Ge),St(Ni,Kn,$e,3.84,3.88,Ge-.35,Ge-.3);for(let S=0;S<Yu;S++){let B=$e-S*_c,Y=B-_c,bt=Ln+(S+1)*em;St(qp,Y,B+.02,D,bt,1.75,Ge,1),St(Vt,Y,Y+.025,bt-.03,bt+.004,1.75,Ge)}St(_x,Kn,Bs,Be,Be+.04,1.75,Ge,1),St(ce,Kn,Bs,D,Be,1.75,Ge,3);{let S=Y=>Y<=Bs?Be+.9:Ln+(Math.floor(($e-Y)/_c)+1)*em+.9,B=Ii(733);for(let Y=Kn-.9;Y<$e-.01;Y+=.62){let bt=Math.min($e,Y+.6),Gt=S(Math.min(Y+.3,$e-.01))+(B()-.5)*.06;St(B()<.5?yx:qp,Y,bt,D,Gt,1.2,1.75,1),St(nt,Y-.01,bt+.01,Gt,Gt+.07,1.18,1.77)}for(let[Y,bt]of[[Bs-.8,1],[Bs+.5,.8],[Bs+2.6,1],[$e-.9,.8]]){let Gt=S(Y)+.07;ms(Jp,Y,Gt,1.48,.16*bt,.32*bt,10,.12*bt),ki(Jp,Y,Gt+.42*bt,1.48,.13*bt,.15*bt,.13*bt)}}{let S=Bs-1.45;St(Lt,S,S+.55,Be,Be+1.35,Ge-.6,Ge-.05,4),St(ji,S+.04,S+.51,Be+1.35,Be+1.8,Ge-.56,Ge-.09),St(Vt,S,S+.55,Be+1.8,Be+1.86,Ge-.6,Ge-.05);for(let B of[.14,.27,.4])St(Vt,S+B,S+B+.02,Be+1.36,Be+1.79,Ge-.61,Ge-.59);St(Ke,S+.65,Bs,Be,Be+.4,Ge-.55,Ge-.05);for(let B=S+.8;B<Bs-.1;B+=.33)ki(Us,B,Be+.72,Ge-.3,.3,.38,.26);ms(Xn,Bs-.35,Be+.4,Ge-.3,.05,1.4,6);for(let[B,Y]of[[0,1.9],[.2,1.6],[-.2,1.7]])ki(Us,Bs-.35+B,Be+Y,Ge-.3,.35,.45,.3)}St(xx,$e-.4,$e,D,Ln+1.25,Ge,12.5),St(Lt,$e-.4,$e,Ln+1.25,Be,Ge,12.5,4),St(se,$e-.35,$e+.12,3.9,Qt+.05,Ge,12.5),St(Ni,$e+.08,$e+.13,3.86,3.9,Ge,12.5),tm(pi(200,250,(S,B,Y)=>{S.fillStyle="#24211e",S.fillRect(0,0,B,Y),S.strokeStyle="#4a443c",S.lineWidth=4,S.strokeRect(6,6,B-12,Y-12),S.fillStyle="#d8b56a",S.font=`70px ${qu}`,S.textAlign="center",S.textBaseline="middle",S.fillText("\u5C45",B*.4,Y*.24),S.fillText("\u4E4B",B*.62,Y*.5),S.fillText("\u6797",B*.42,Y*.76),S.font="10px sans-serif",S.fillText("JU ZHI LIN",B*.24,Y*.5)}),$e+.02,Ge+.3,Ge+1.2,Ln+1.75,Ln+2.85),St(se,$e,$e+.16,Ln+2.95,Ln+3.07,Ge+.6,Ge+.9);for(let[S,B]of[[Ge+2,Ge+4.2],[Ge+4.8,Ge+6.4]]){pc(os,$e+.01,S,B,Ln+2.4,Ln+4.7,1);for(let[Y,bt,Gt,$t]of[[S-.06,B+.06,Ln+2.34,Ln+2.4],[S-.06,B+.06,Ln+4.7,Ln+4.76],[S-.06,S,Ln+2.4,Ln+4.7],[B,B+.06,Ln+2.4,Ln+4.7],[(S+B)/2-.03,(S+B)/2+.03,Ln+2.4,Ln+4.7]])St(Vt,$e,$e+.07,Gt,$t,Y,bt)}for(let S of[Ge+1.6,Ge+4.5,Ge+6.8])St(ji,$e,$e+.05,Ln+2.6,Ln+4.2,S-.03,S+.03);St(Yp,$e,$e+.3,Ln+2.5,Ln+3.05,Ge+7.3,Ge+7.95),tm(pi(96,64,(S,B,Y)=>{S.fillStyle="#e9eae7",S.fillRect(0,0,B,Y),S.fillStyle="#55585a",S.beginPath(),S.arc(B*.42,Y/2,Y*.4,0,Math.PI*2),S.fill(),S.strokeStyle="#e9eae7",S.lineWidth=2;for(let bt=4;bt<Y*.4;bt+=4)S.beginPath(),S.arc(B*.42,Y/2,bt,0,Math.PI*2),S.stroke()}),$e+.31,Ge+7.32,Ge+7.93,Ln+2.52,Ln+3.03),St(Tx,$e,$e+.2,Ln+.85,Ln+1.95,Ge+7.4,Ge+8),ms(Lt,$e+.08,D,Ge+.1,.055,Qt-D-.3,8);let nm=S=>[(S[0]-b[0])*w[0]+(S[1]-b[1])*w[1],(S[0]-b[0])*L[0]+(S[1]-b[1])*L[1]],Rx=S=>{let B=-1e9;for(let Y of e.roads)if(!["footway","path","steps","pedestrian"].includes(Y.kind))for(let bt=1;bt<Y.pts.length;bt++){let Gt=nm(Y.pts[bt-1]),$t=nm(Y.pts[bt]);if((Gt[0]-S)*($t[0]-S)>0||Gt[0]===$t[0])continue;let ae=Gt[1]+($t[1]-Gt[1])*(S-Gt[0])/($t[0]-Gt[0]);ae>-10&&ae<8&&(B=Math.max(B,ae+Y.width/2))}return B},vc=S=>Math.max(H,Rx(S)-.3);for(let S=$e;S<N-1e-6;S+=.5){let B=Math.min(N,S+.5),Y=vc(S),bt=vc(B);Ei(gx,[S,wi(S),ti],[B,wi(B),ti],[B,wi(B),bt],[S,wi(S),Y],[[S/2,ti/2],[B/2,ti/2],[B/2,bt/2],[S/2,Y/2]]),Ei(zt,[S,D,Y],[B,D,bt],[B,wi(B),bt],[S,wi(S),Y])}Ei(zt,[N,D,vc(N)],[N,D,ti],[N,wi(N),ti],[N,wi(N),vc(N)]);let dl=[44.6,47.2,49.8,52.4,55,57.6],aa=ti-5.3,vi=dl[1];for(let S of dl)Ei(Xp,[S-.06,wi(S)+.02,ti-.05],[S+.06,wi(S)+.02,ti-.05],[S+.06,wi(S)+.02,aa],[S-.06,wi(S)+.02,aa]);for(let S=dl[0]-.06;S<dl.at(-1)+.06-1e-6;S+=.5){let B=Math.min(dl.at(-1)+.06,S+.5);Ei(Xp,[S,wi(S)+.02,aa+.06],[B,wi(B)+.02,aa+.06],[B,wi(B)+.02,aa-.06],[S,wi(S)+.02,aa-.06])}{let S=vi+1.3,B=.95,Y=ti-.4,bt=Y-4.7,Gt=wi(S);St(Hu,S-B,S+B,Gt+.34,Gt+1,bt,Y),St(Hu,S-B+.04,S+B-.04,Gt+.5,Gt+.98,bt-.02,bt+.3),St(Vu,S-B+.1,S+B-.1,Gt+1,Gt+1.56,bt+1.45,Y-.5),St(Hu,S-B+.14,S+B-.14,Gt+1.56,Gt+1.64,bt+1.5,Y-.55),Ei(Vu,[S-B+.1,Gt+1,bt+.85],[S+B-.1,Gt+1,bt+.85],[S+B-.14,Gt+1.56,bt+1.45],[S-B+.14,Gt+1.56,bt+1.45]),St(Ni,S-B+.2,S+B-.2,Gt+.84,Gt+.88,bt-.03,bt);for(let ae of[S-B+.04,S+B-.04])for(let Ee of[bt+.95,Y-.95]){let Ze=new Gi(.37,.37,.26,16);Ze.rotateZ(Math.PI/2),Ze.translate(ae,Gt+.37,-Ee),Oi(Ze,Gu)}let $t=wi(vi);St(Yp,vi-.3,vi+.3,$t+.45,$t+1.2,ti-.28,ti),St(Vu,vi-.1,vi+.1,$t+.88,$t+1.06,ti-.3,ti-.28),St(vx,vi-.26,vi-.22,$t+.52,$t+1.1,ti-.3,ti-.28),fl(Lt,[$e,wi($e)+.14,ti-.08],[vi-.3,$t+.14,ti-.08],.045),fl(Gu,[vi+.22,$t+.52,ti-.3],[vi+.55,$t+.08,ti-.9],.02),fl(Gu,[vi+.55,$t+.08,ti-.9],[S-B,Gt+.8,Y-.7],.02)}let Es=ti+.32,Mo=ti+.58;St(ce,$e,N,D,yc,ti,Es,2.4),St(nt,$e,N,yc,yc+.08,ti-.05,Es),St(ce,$e,N,yc,Fs,Es,Mo,2.4),St(Lt,$e,N,Fs,xn+.1,Es,Mo,4),St(nt,$e,N,xn+.1,xn+.18,Es-.04,Mo+.04),wr([[38,12.52],[$e,12.52],[$e,Mo+.02],[N,Mo+.02]],[xn+.1,xn+.1,xn+.1,xn+.1],1.05);{St(se,vi-1.85,vi+1.85,Fs+.62,Fs+1.72,Es-.1,Es),Xu(pi(512,176,(S,B,Y)=>{S.fillStyle="#141414",S.fillRect(0,0,B,Y),S.strokeStyle="#3a3a3a",S.lineWidth=6,S.strokeRect(3,3,B-6,Y-6),S.fillStyle="#fbfbf6",S.shadowColor="#ffffff",S.shadowBlur=10,S.font=`120px ${qu}`,S.textAlign="center",S.textBaseline="middle",S.fillText("\u5C45\u4E4B\u6797",B/2,Y/2+6)}),vi-1.75,vi+1.75,Fs+.67,Fs+1.67,Es-.11,{emissive:.9}),St(se,vi-2.6,vi+2.6,Fs+.1,Fs+.5,Es-.06,Es),Xu(pi(700,52,(S,B,Y)=>{S.fillStyle="#101318",S.fillRect(0,0,B,Y),S.fillStyle="#f5f7ff",S.shadowColor="#bcd0ff",S.shadowBlur=6,S.font='700 30px "PingFang SC",sans-serif',S.textBaseline="middle",S.fillText("173 5664 8281",18,Y/2+1),S.fillStyle="#3a3e46",S.fillRect(262,6,4,Y-12),S.fillStyle="#f5f7ff",S.font='700 32px "PingFang SC",sans-serif',S.fillText("\u9690\u4E8E\u5C71\u6797  \u5F52\u4E8E\u81EA\u7136",290,Y/2+1)}),vi-2.5,vi+2.5,Fs+.13,Fs+.47,Es-.07,{emissive:1});for(let S of[vi-1.9,vi+1.9])St(ji,S-.08,S+.08,Fs-.8,Fs-.5,Es-.06,Es)}St(ce,38,$e,D,xn,12.5,Fi,3),St(Lt,38,$e,Qt,xn+.1,12.42,12.5,4),St(Lt,37.92,38,Qt,xn+.1,12.5,14.1,4),St(ce,Ss[0],38,D,xn,15.3,Fi,3),St(Lt,Ss[0],38,Qt,xn+.1,15.22,15.3,4),St(J,Ss[0],38,xn,xn+.03,15.3,Fi),St(J,38,$e,xn,xn+.03,12.5,Fi),St(ce,$e,N,D,xn,Mo,Fi,3),St(J,$e,N,xn,xn+.03,Mo,Fi),wr([[38,14.1],[38,12.52]],[xn+.1,xn+.1],1.05),wr([[Ss[0],15.32],[37.2,15.32]],[xn+.1,xn+.1],1.05),Xs(42.2,xn+.03,13.7,.45),mi(41.5,xn+.03,13.7,rs),mi(42.9,xn+.03,13.7,rs),ms(Zn,43.1,xn+.03,14.9,.03,2.2,6),ms(jp,43.1,xn+1.2,14.9,.02,1.1,10,.13);for(let[S,B,Y]of[[39,40.8,17.2],[45.4,47.2,19.3]])St(wn,S,B,xn+.03,xn+.48,Y,Y+.45,1);Xs(51.5,xn+.03,15.6,.45),mi(50.8,xn+.03,15.6,rs),mi(52.2,xn+.03,15.6,rs),St(ve,Ss[0]-.3,38,Qt,Qt+.05,12.5,15.3);{let S=Math.max(1,Math.ceil((xn-Qt)/.16)),B=(xn-Qt)/S,Y=$t=>[36.4+1.6*(1-Math.cos(Math.PI*$t/2)),12+2.35*Math.sin(Math.PI*$t/2)],bt=[[],[]],Gt=[];for(let $t=0;$t<S;$t++){let ae=Y($t/S),Ee=Y(($t+1)/S),Ze=Qt+($t+1)*B,Xe=[(ae[0]+Ee[0])/2,(ae[1]+Ee[1])/2],cn=Math.hypot(Ee[0]-ae[0],Ee[1]-ae[1]),vn=new bi(1.4,Ze-Qt+.3,Math.max(.28,cn));vn.translate(0,-(Ze-Qt+.3)/2,0),vn.rotateY(Math.atan2(Ee[0]-ae[0],-(Ee[1]-ae[1]))),vn.translate(Xe[0],Ze,-Xe[1]),Oi(vn,Ne);let bn=new bi(1.36,.035,.03);bn.rotateY(Math.atan2(Ee[0]-ae[0],-(Ee[1]-ae[1]))),bn.translate(ae[0],Ze-.06,-ae[1]),Oi(bn,Ni);let In=-(Ee[1]-ae[1])/cn,Nn=(Ee[0]-ae[0])/cn;for(let Mi of[0,1])bt[Mi].push([Xe[0]+(Mi?1:-1)*.72*In,Xe[1]+(Mi?1:-1)*.72*Nn]);Gt.push(Ze)}for(let $t of[0,1])wr(bt[$t],Gt.map(ae=>ae+.05),1)}for(let[S,B,Y]of[[35.55,13,.7],[35.75,14.2,.9],[36.2,15,.55]])ki(Ex,S,Qt+Y*.5,B,Y,Y*.7,Y*.8);St(wx,Ss[0]-.3,36.2,Qt+.05,Qt+.08,12.6,15.2),ms(Xn,35.5,Qt,14.8,.06,1.6,6),ki(en,35.5,Qt+1.9,14.8,.55,.6,.5);{let S=Math.max(1,Math.ceil((Oe-xn)/.165)),B=(Oe-xn)/S,Y=.28,bt=Ss[0]+S*Y;for(let Gt=0;Gt<S;Gt++){let $t=bt-Gt*Y,ae=$t-Y,Ee=xn+(Gt+1)*B;St(Ne,ae,$t,xn,Ee,18.45,Fi-.02,1),St(Ni,ae-.01,ae+.01,Ee-.07,Ee-.04,18.47,Fi-.05)}wr([[bt,18.43],[Ss[0],18.43]],[xn+.05,Oe+.05],1)}St(It,Ss[0],N,D,Oe,Fi,W,3),St(J,Ss[0],N,Oe,Oe+.03,Fi,W),oa(Ss[0],Fi+.02,N,Fi+.02,Oe,1.05),Gr(37.5,43.9,Oe,Fi+.4,Fi+1.3),Gr(47.7,56,Oe,Fi+.4,Fi+1.3),Wr(45.5,xn+2.6,Fi-.03,.22,.4);{let Y=Ii(1771),bt=17,Gt=Oe;ms(It,45.8,Gt,21.3,1.1,.35,20),fl($p,[45.8,Gt,21.3],[45.8+.35,Gt+bt*.86,21.3-.25],.55,.16);let $t=[[4.8,5.4],[6.6,6],[8.4,5.6],[10.2,4.9],[11.9,4.1],[13.5,3.1],[15,2.1],[16.3,1.1]],ae=[];for(let[Xe,cn]of $t){let vn=Math.max(3,Math.round(cn*1.7)),bn=45.8+Xe*.02,In=21.3-Xe*.015;for(let Nn=0;Nn<vn*2;Nn++){let Mi=Nn/(vn*2)*Math.PI*2+Y()*.9,ws=cn*(.25+.6*Y()),Ts=bn+Math.cos(Mi)*ws,zs=In+Math.sin(Mi)*ws*.9,qr=Gt+Xe+(Y()-.3)*.9,as=cn*(.22+.16*Y())+.55;ki(Y()<.35?Mx:Zp,Ts,qr,zs,as,.75+.55*Y(),as*(.85+.3*Y())),Y()<.5&&ki(bx,Ts+(Y()-.5)*.8,qr+.55,zs+(Y()-.5)*.8,as*.6,.45+.3*Y(),as*.55),Xe<12&&Nn%2&&fl($p,[bn,qr-.3,In],[bn+(Ts-bn)*.8,qr-.1,In+(zs-In)*.8],.12,.06),Xe<9&&Nn%2&&ae.push([Ts-Math.cos(Mi)*.6,qr-.55,zs-Math.sin(Mi)*.6])}ki(Zp,bn,Gt+Xe+.35,In,cn*.4,.8,cn*.4)}let Ee=[Kp,Qp,Ax,Kp,Qp];for(let[Xe,cn,vn]of ae)for(let bn=0,In=3+Math.floor(Y()*3);bn<In;bn++){let Nn=.24+.06*Y();ki(Ee[Math.floor(Y()*Ee.length)],Xe,cn-.35-bn*.62,vn,Nn,Nn*.88,Nn)}let Ze=new Je(new es(.5,2.2),Wu(pi(96,420,(Xe,cn,vn)=>{Xe.fillStyle="#f3efe6",Xe.fillRect(0,0,cn,vn),Xe.fillStyle="#1b1b1b",Xe.font=`62px ${qu}`,Xe.textAlign="center",Xe.textBaseline="middle",[..."\u65E0\u4E8B\u5C0F\u795E\u4ED9"].forEach((bn,In)=>Xe.fillText(bn,cn/2,48+In*80))})));Ze.position.set(45.8+2.3,Gt+3.4,-(21.3-2.4)),Ze.rotation.y=1.2,K.add(Ze)}St(Ke,13.5,27,Oe,Oe+.45,W-1.3,W-.25);for(let S=13.8;S<26.8;S+=.62)ki(Us,S,Oe+.95,W-.78,.42,.55,.42);for(let S of[16,16.9,17.8,18.7])mi(S,Oe+.03,W-2.1,rs);St(Nt,5,27,Oe,12.6,W-.22,W,1),St(se,5,27,12.6,12.72,W-.3,W);for(let S=6.5;S<27;S+=3)Wr(S,10.7,W-.25,.22,.42);let im={left:S=>S<1?k(0):S<nn[1]+Pn?Qt:Oe,right:S=>S<ti?wi(N):S<Fi?xn:Oe,back:()=>Oe},$u=(S,B,Y,bt)=>{for(let Gt=1;Gt<B.length;Gt++){let[$t,ae]=[B[Gt-1],B[Gt]],Ee=Y($t),Ze=Y(ae),Xe=j($t[0],$t[1]),cn=j(ae[0],ae[1]);if(Math.max(Xe-Ee,cn-Ze)<.05)continue;let vn=[$t[0],Math.min(Ee,Xe)-.3,$t[1]],bn=[ae[0],Math.min(Ze,cn)-.3,ae[1]],In=[ae[0],Math.max(Ze,cn)+.15,ae[1]],Nn=[$t[0],Math.max(Ee,Xe)+.15,$t[1]],Mi=Math.hypot(ae[0]-$t[0],ae[1]-$t[1]),ws=[[0,vn[1]/3],[Mi/3,bn[1]/3],[Mi/3,In[1]/3],[0,Nn[1]/3]];bt>0?Ei(S,vn,bn,In,Nn,ws):Ei(S,bn,vn,Nn,In,ws);let Ts=-(ae[1]-$t[1])/Mi*.2,zs=(ae[0]-$t[0])/Mi*.2;Ei(nt,[$t[0]-Ts,Nn[1],$t[1]-zs],[ae[0]-Ts,In[1],ae[1]-zs],[ae[0]+Ts,In[1],ae[1]+zs],[$t[0]+Ts,Nn[1],$t[1]+zs])}},Zu=(S,B,Y=Math.ceil(Math.hypot(B[0]-S[0],B[1]-S[1])/1.25))=>[...Array(Y+1)].map((bt,Gt)=>[S[0]+(B[0]-S[0])*Gt/Y,S[1]+(B[1]-S[1])*Gt/Y]);$u(It,Zu([0,H],[0,W]),S=>im.left(S[1]),1),$u(ce,Zu([N,H],[N,W]),S=>im.right(S[1]),-1),$u(It,Zu([0,W],[N,W]),()=>Oe,1);for(let[S,B]of Er){let Y=0;for(let Xe of B)Y+=Xe.attributes.position.count;let bt=new Float32Array(Y*3),Gt=new Float32Array(Y*3),$t=new Float32Array(Y*2),ae=0;for(let Xe of B)bt.set(Xe.attributes.position.array,ae*3),Gt.set(Xe.attributes.normal.array,ae*3),Xe.attributes.uv&&$t.set(Xe.attributes.uv.array,ae*2),ae+=Xe.attributes.position.count;let Ee=new Rn;Ee.setAttribute("position",new Yn(bt,3)),Ee.setAttribute("normal",new Yn(Gt,3)),Ee.setAttribute("uv",new Yn($t,2)),Ee.computeBoundingSphere();let Ze=new Je(Ee,S);Ze.castShadow=!S.transparent&&S!==Ni&&S!==ji,Ze.receiveShadow=!S.transparent,K.add(Ze)}{let S=new An,B=tt({color:"#c3302a",emissive:"#8f160f",emissiveIntensity:.55,roughness:.35}),Y=new Je(new Wi(1.5,24,16),B),bt=new Je(new ao(1.32,3.2,24),B),Gt=new Je(new Wi(.62,16,12),tt({color:"#fff4dc",emissive:"#ffe3a8",emissiveIntensity:.6}));bt.rotation.x=Math.PI,bt.position.y=1.6,Y.position.y=3.9,Gt.position.set(0,3.9,1.2),S.add(bt,Y,Gt);let $t=Z(25,11);S.position.set($t[0],X+15.5,$t[1]),S.userData={base:X+15.5,head:5.4},oe.add(S),uo=S}Ps.set(g.n,X+15.5+5.4),g.modelNote="\u4E09\u7EF4\u6A21\u578B\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u548C\u822A\u62CD\u56FE\u5EFA\u9020\uFF1A\u4E00\u5C42\u767D\u8272\u8F6C\u89D2\u623F\u3001\u4E94\u95F4\u5E26\u77F3\u5899\u5C0F\u9662\u7684\u5BA2\u623F\u3001\u706F\u5149\u76F4\u68AF\u4E0E\u73BB\u7483\u95E8\u5927\u5802\uFF1B\u4E1C\u5934\u8336\u5BA4\u4E34\u8DEF\u4E00\u9762\u4E3A\u77F3\u6750\u52D2\u811A\u3001\u6728\u9970\u9762\u548C\u6728\u6846\u5927\u7A97\uFF0C\u5165\u6237\u77F3\u9636\u6CBF\u8336\u5BA4\u5411\u897F\u4E0A\u5230\u524D\u9662\uFF0C\u5916\u4FA7\u662F\u5927\u5757\u82B1\u5C97\u5CA9\u6321\u5899\u548C\u5C0F\u77F3\u50E7\u50CF\uFF1B\u8336\u5BA4\u4E1C\u5C71\u5899\u767D\u5899\u6DF1\u84DD\u52D2\u811A\uFF0C\u6302\u201C\u5C45\u4E4B\u6797\u201D\u7AD6\u533E\uFF0C\u9762\u671D\u505C\u8F66\u573A\uFF1B\u505C\u8F66\u573A\u671D\u5357\uFF0C\u4E00\u6392\u8F66\u4F4D\u5782\u76F4\u4E8E\u5317\u4FA7\u4E24\u7EA7\u6BDB\u77F3\u6321\u5899\uFF0C\u8F66\u5934\u671D\u5357\uFF0C\u5145\u7535\u6869\u6302\u5728\u6321\u5899\u4E0A\u3001\u6B63\u4E0A\u65B9\u662F\u53D1\u5149\u62DB\u724C\u201C\u5C45\u4E4B\u6797\u201D\u548C\u201C173 5664 8281\u3000\u9690\u4E8E\u5C71\u6797 \u5F52\u4E8E\u81EA\u7136\u201D\uFF1B\u6321\u5899\u4E0A\u65B9\u662F\u6709\u684C\u6905\u7684\u5E73\u53F0\uFF0C\u7531\u4E8C\u5C42\u6728\u5E73\u53F0\u7ECF\u5F27\u5F62\u706F\u5149\u697C\u68AF\u4E0A\u53BB\uFF0C\u518D\u6CBF\u77F3\u5899\u76F4\u68AF\u4E0A\u5230\u4E09\u5C42\uFF0C\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u957F\u5728\u4E09\u5C42\uFF1B\u4E8C\u5C42\u7EA2\u9676\u74E6\u5761\u9876\u5BA2\u623F\u548C\u5E73\u9876\u767D\u8272\u697C\uFF0C\u524D\u6709\u7F57\u6C49\u677E\u3001\u767D\u8272\u82B1\u6C60\u3001\u783E\u77F3\u6C40\u6B65\u4E0E\u6728\u5E73\u53F0\uFF1B\u4E09\u5C42\u5C4B\u9876\u9732\u53F0\u6709\u74E6\u5C4B\u9762\u4E0A\u7684\u6728\u8D28\u9636\u68AF\u5EA7\u3001\u6C34\u666F\u6C60\u548C\u6728\u683C\u6805\u6321\u5899\u58C1\u706F\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002"}}{let l=e.buildings.find(g=>g.osmId===541482372);if(l){let g=di(...l.rectCenter,"\u767E\u5C81\u5BAB");g.position.y=l.base,g.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let _=l.width,b=l.depth,w=new kt,L=[[-_/2-1,-b/2-1],[_/2+1,-b/2-1],[_/2+1,b/2+1],[-_/2-1,b/2+1]],N=[[-_*.14,-b*.2],[_*.14,-b*.2],[_*.14,b*.2],[-_*.14,b*.2]],W=L.map((k,j)=>[(k[0]+N[j][0])*.5,(k[1]+N[j][1])*.5]),H=(k,j)=>[k[0],j,k[1]],D=l.wallHeight+.4,Z=D+3.1;for(let k=0;k<4;k++){let j=(k+1)%4;w.quad(H(L[k],D),H(L[j],D),H(W[j],Z),H(W[k],Z)),w.quad(H(W[k],Z),H(W[j],Z),H(N[j],D),H(N[k],D)),ue(g,[H(W[k],Z+.08),H(W[j],Z+.08)],"#4e564c")}w.mesh(Et("#7b8da2",{map:Ht,side:pn}),g);let X=new kt;for(let k=0;k<4;k++){let j=(k+1)%4;X.quad(H(N[k],D-4),H(N[j],D-4),H(N[j],D),H(N[k],D),"#c7c4b4")}X.mesh(Et("#ffffff",{vertexColors:!0,side:pn}),g),re(g,0,D-4,0,_*.28,.15,b*.4,O);for(let k of[-1,1])for(let j=1;j<5;j++)re(g,0,j*3,k*(b/2+.24),_,.2,.6,O)}}function u1(l,{double:g=!1,roofCol:_="#f0b52e",wallCol:b="#f2b33a"}={}){let w=di(...l.rectCenter,l.name||l.precinct||l.templeGuess||"\u5BFA\u9662");w.userData.buildingId=l.id,w.position.y=l.base,w.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let L=Math.cos(w.rotation.y),N=Math.sin(w.rotation.y),W=(Nt,ce)=>[l.rectCenter[0]+Nt*L+ce*N,l.rectCenter[1]-Nt*N+ce*L],H=l.width/2,D=l.depth/2,Z=Math.max(l.wallHeight,g?11:7.5),X=new kt,k=new kt,j=new kt,K=new kt,lt=0;for(let[Nt,ce]of[[-H,-D],[H,-D],[H,D],[-H,D],[0,D],[0,-D]])lt=Math.min(lt,f(...W(Nt*1.1,ce*1.1))-l.base);let mt=.9;_n(X,-H-.6,H+.6,lt-.5,mt,-D-.6,D+.6,"#d8d0bc"),_n(X,-H-.75,H+.75,mt-.12,mt+.05,-D-.75,D+.75,"#c4bba5");for(let Nt=0;Nt<4;Nt++)_n(X,-3.2,3.2,lt-.5,mt-Nt*.22,D+.6+Nt*.38,D+.98+Nt*.38,"#d2cab5");let Bt=1.9,dt=H-Bt,qt=D-Bt,Yt=g?Z*.56:Z*.86;_n(k,-dt,dt,mt,Yt,-qt,qt,b);let wt="#b8332a",F=(Nt,ce,It,Wt)=>_n(k,Nt-.28,Nt+.28,It,Wt,ce-.28,ce+.28,wt),ot=Math.max(2,Math.round(2*H/3.4)),Mt=Math.max(2,Math.round(2*D/3.4));for(let Nt=0;Nt<=ot;Nt++){let ce=-H+.5+Nt*(2*H-1)/ot;F(ce,-D+.5,mt,Yt),F(ce,D-.5,mt,Yt)}for(let Nt=1;Nt<Mt;Nt++){let ce=-D+.5+Nt*(2*D-1)/Mt;F(-H+.5,ce,mt,Yt),F(H-.5,ce,mt,Yt)}let st=(Nt,ce,It,Wt,_e)=>{_n(K,Nt,ce,_e-.75,_e,It,Wt,"#2f6f6c"),_n(K,Nt-.01,ce+.01,_e-.85,_e-.75,It-.01,Wt+.01,"#e2b64a")};st(-H+.2,H-.2,-D+.2,-D+.75,Yt),st(-H+.2,H-.2,D-.75,D-.2,Yt),st(-H+.2,-H+.75,-D+.2,D-.2,Yt),st(H-.75,H-.2,-D+.2,D-.2,Yt);let _t=Math.max(3,Math.min(7,Math.round(2*dt/3.4)|1)),ft=2*dt/_t;for(let Nt=0;Nt<_t;Nt++){let ce=-dt+Nt*ft+.25,It=-dt+(Nt+1)*ft-.25;_n(K,ce,It,mt+.1,Math.min(Yt-1,mt+4.2),qt,qt+.08,"#8e2a20");for(let Wt=1;Wt<4;Wt++){let _e=mt+.1+Wt*(Math.min(Yt-1,mt+4.2)-mt-.1)/4;_n(K,ce,It,_e-.04,_e+.04,qt+.08,qt+.12,"#d9ad4c")}_n(K,(ce+It)/2-.04,(ce+It)/2+.04,mt+.1,Math.min(Yt-1,mt+4.2),qt+.08,qt+.12,"#d9ad4c")}function rt(Nt,ce,It,Wt,_e,ve=1.5){let J=It+Wt*.48,Tt=It+Wt,At=Math.max(1,Nt-ce*.62),zt=ce*.5,nt=10,Vt=se=>ve*Math.pow(se,3),pe=(se,Ne)=>[se,It+Vt(Math.max(Math.abs(se)/Nt,Math.abs(Ne)/ce)),Ne];for(let se of[-1,1])for(let Ne=0;Ne<nt;Ne++){let Ke=-1+2*Ne/nt,en=-1+2*(Ne+1)/nt;j.quad(pe(Ke*Nt,se*ce),pe(en*Nt,se*ce),[en*At,J,se*zt],[Ke*At,J,se*zt],_e)}for(let se of[-1,1])for(let Ne=0;Ne<nt;Ne++){let Ke=-1+2*Ne/nt,en=-1+2*(Ne+1)/nt;j.quad(pe(se*Nt,Ke*ce),pe(se*Nt,en*ce),[se*At,J,en*zt],[se*At,J,Ke*zt],_e)}for(let se of[-1,1])j.quad([-At,J,se*zt],[At,J,se*zt],[At+.15,Tt,0],[-At-.15,Tt,0],_e);for(let se of[-1,1])k.tri([se*At,J,-zt],[se*At,J,zt],[se*At,Tt,0],wt);_n(K,-At-.4,At+.4,Tt-.15,Tt+.55,-.32,.32,Gs(_e,-.18));for(let se of[-1,1])_n(K,se*(At+.1)-.35,se*(At+.1)+.35,Tt,Tt+1.7,-.3,.3,"#c9952e"),_n(K,se*(At+.1)-(se>0?.9:-.5),se*(At+.1)+(se>0?-.5:.9),Tt+1.2,Tt+1.7,-.26,.26,"#c9952e");for(let[se,Ne]of[[-1,-1],[1,-1],[1,1],[-1,1]])_n(K,se*Nt-.18,se*Nt+.18,It+ve-.05,It+ve+.45,Ne*ce-.18,Ne*ce+.18,Gs(_e,-.22))}let Lt=_,Ce=Math.max(l.roofRise||0,D*.55,3.5);if(g){let Nt=dt-.2,ce=qt-.2;_n(k,-Nt,Nt,Yt,Z,-ce,ce,b);for(let zt=0;zt<=ot;zt++){let nt=-Nt+zt*2*Nt/ot;_n(k,nt-.22,nt+.22,Yt+1.4,Z,ce,ce+.06,wt),_n(k,nt-.22,nt+.22,Yt+1.4,Z,-ce-.06,-ce,wt)}let It=H+1.3,Wt=D+1.3,_e=Yt+.2,ve=_e+1.9,J=10,Tt=zt=>1.1*Math.pow(zt,3),At=(zt,nt)=>[zt,_e+Tt(Math.max(Math.abs(zt)/It,Math.abs(nt)/Wt)),nt];for(let zt of[-1,1])for(let nt=0;nt<J;nt++){let Vt=-1+2*nt/J,pe=-1+2*(nt+1)/J;j.quad(At(Vt*It,zt*Wt),At(pe*It,zt*Wt),[pe*Nt,ve,zt*ce],[Vt*Nt,ve,zt*ce],Lt)}for(let zt of[-1,1])for(let nt=0;nt<J;nt++){let Vt=-1+2*nt/J,pe=-1+2*(nt+1)/J;j.quad(At(zt*It,Vt*Wt),At(zt*It,pe*Wt),[zt*Nt,ve,pe*ce],[zt*Nt,ve,Vt*ce],Lt)}st(-Nt,Nt,ce,ce+.1,Z),st(-Nt,Nt,-ce-.1,-ce,Z),rt(Nt+1.6,ce+1.6,Z,Ce,Lt,1.6)}else rt(H+1.4,D+1.4,Yt+.15,Ce,Lt,1.5);X.mesh(Et("#ffffff",{vertexColors:!0}),w),k.mesh(Et("#ffffff",{vertexColors:!0,map:Ut,side:pn}),w),j.mesh(Et("#ffffff",{vertexColors:!0,map:Ht,side:pn}),w),K.mesh(Et("#ffffff",{vertexColors:!0,side:pn}),w)}for(let l of Wn){let g=e.buildings.find(_=>_.osmId===l);if(g){let _=g.ring,b=g.base-.4,w=3.9,L=g.base+w,N=new kt,W=new kt,H=0;_.forEach((_t,ft)=>{let rt=_[(ft+1)%_.length];H+=_t[0]*rt[1]-rt[0]*_t[1]});for(let _t=0;_t<_.length;_t++){let ft=_[_t],rt=_[(_t+1)%_.length],Lt=Math.hypot(rt[0]-ft[0],rt[1]-ft[1]);N.quad([ft[0],b,ft[1]],[rt[0],b,rt[1]],[rt[0],L,rt[1]],[ft[0],L,ft[1]],"#f6f7f5",[[0,b/.6],[Lt/.6,b/.6],[Lt/.6,L/.6],[0,L/.6]]);let Ce=(H>0?1:-1)*(rt[1]-ft[1])/Lt*.03,Nt=(H>0?-1:1)*(rt[0]-ft[0])/Lt*.03;N.quad([ft[0]+Ce,b,ft[1]+Nt],[rt[0]+Ce,b,rt[1]+Nt],[rt[0]+Ce,g.base+1.1,rt[1]+Nt],[ft[0]+Ce,g.base+1.1,ft[1]+Nt],"#9aa2a6",[[0,0],[Lt/.6,0],[Lt/.6,1.5/.6],[0,1.5/.6]]);let ce=Ce*12,It=Nt*12;W.quad([ft[0]+ce,L,ft[1]+It],[rt[0]+ce,L,rt[1]+It],[rt[0]+ce,L+.45,rt[1]+It],[ft[0]+ce,L+.45,ft[1]+It],"#6f7a80")}let D=new kt;for(let _t of Qs.triangulateShape(_.map(ft=>new xe(ft[0],ft[1])),[]))D.tri(..._t.map(ft=>[_[ft][0],L+.3,_[ft][1]]),"#b9bec0");let Z=_[g.front],X=_[(g.front+1)%_.length],k=Math.hypot(X[0]-Z[0],X[1]-Z[1]),j=(X[0]-Z[0])/k,K=(X[1]-Z[1])/k,lt=(H>0?1:-1)*K,mt=(H>0?-1:1)*j,Bt=document.createElement("canvas");Bt.width=1024,Bt.height=256;let dt=Bt.getContext("2d");dt.fillStyle="#1f5fae",dt.fillRect(0,0,1024,128),dt.fillStyle="#fff",dt.font='bold 84px "PingFang SC","Noto Sans SC",sans-serif',dt.textAlign="center",dt.textBaseline="middle",dt.fillText("\u516C\u5171\u5395\u6240  WC",512,68);let qt=(_t,ft,rt)=>{dt.fillStyle=ft,dt.fillRect(_t,128,128,128),dt.fillStyle="#fff",dt.beginPath(),dt.arc(_t+64,158,14,0,7),dt.fill(),rt?(dt.beginPath(),dt.moveTo(_t+64,174),dt.lineTo(_t+92,224),dt.lineTo(_t+36,224),dt.fill(),dt.fillRect(_t+52,224,8,22),dt.fillRect(_t+68,224,8,22)):(dt.fillRect(_t+48,174,32,46),dt.fillRect(_t+50,220,11,28),dt.fillRect(_t+67,220,11,28))};qt(0,"#1f5fae",!1),qt(128,"#d0342c",!0),dt.font='bold 92px "PingFang SC",sans-serif',dt.fillStyle="#1f5fae",dt.fillText("\u7537",320,194),dt.fillStyle="#d0342c",dt.fillText("\u5973",448,194);let Yt=new ns(Bt);Yt.colorSpace=On,Yt.anisotropy=8;let wt=new kt,F=(_t,ft,rt,Lt,Ce,Nt,ce,It)=>{let Wt=Z[0]+j*ft+lt*Nt,_e=Z[1]+K*ft+mt*Nt;_t.quad([Wt-j*Lt/2,rt,_e-K*Lt/2],[Wt+j*Lt/2,rt,_e+K*Lt/2],[Wt+j*Lt/2,rt+Ce,_e+K*Lt/2],[Wt-j*Lt/2,rt+Ce,_e-K*Lt/2],ce,It)},ot=Math.min(k*.7,7.5);F(wt,k/2,g.base+2.75,ot,ot/8,.08,"#ffffff",[[0,.5],[1,.5],[1,1],[0,1]]);for(let[_t,ft]of[[0,.27],[1,.73]]){let rt=k*ft;F(W,rt,g.base,1.5,2.35,.06,"#2f3a40"),F(W,rt,g.base,1.7,.12,.07,"#e9ece9"),F(W,rt-.85,g.base,.12,2.47,.07,"#e9ece9"),F(W,rt+.85,g.base,.12,2.47,.07,"#e9ece9"),F(wt,rt+(_t?-1.35:1.35),g.base+1.45,.62,.62,.09,"#ffffff",[[_t*.125,0],[_t*.125+.125,0],[_t*.125+.125,.5],[_t*.125,.5]])}F(wt,k*.27,g.base+2.42,.5,.25,.09,"#ffffff",[[.25,.08],[.375,.08],[.375,.42],[.25,.42]]),F(wt,k*.73,g.base+2.42,.5,.25,.09,"#ffffff",[[.375,.08],[.5,.08],[.5,.42],[.375,.42]]);let Mt=(()=>{let _t=document.createElement("canvas");_t.width=_t.height=64;let ft=_t.getContext("2d");ft.fillStyle="#fff",ft.fillRect(0,0,64,64),ft.fillStyle="#c9cfd2",ft.fillRect(0,0,64,3),ft.fillRect(0,0,3,64);let rt=new ns(_t);return rt.wrapS=rt.wrapT=ro,rt.colorSpace=On,rt})(),st=new An;st.userData.placeId=ml(Object.keys(sr).find(_t=>sr[_t]===l)),Kt.add(st),an.push(st),N.mesh(Et("#ffffff",{vertexColors:!0,map:Mt,side:pn}),st),W.mesh(Et("#ffffff",{vertexColors:!0,side:pn}),st),D.mesh(Et("#ffffff",{vertexColors:!0,side:pn}),st),wt.mesh(new us({map:Yt,toneMapped:!1,side:pn,polygonOffset:!0,polygonOffsetFactor:-2}),st)}}{let _=li(-1372,-25),b=new An;b.position.set(-1372,_,-25),b.rotation.y=Math.atan2(10,-37),b.userData.placeId=ml("\u864E\u5F62\u5C71\u8F66\u7AD9"),Kt.add(b),an.push(b);let w=3,L=2.2,N=3.3,W=Et("#f6f4ee"),H=Et("#2a62c9"),D=Et("#33424a");re(b,0,-.6,0,w*2+.6,.6,L*2+.6,Et("#c9c3b3")),re(b,0,0,0,w*2,N,L*2,W),re(b,0,N,0,w*2+.8,.35,L*2+.8,Et("#d8dcdc")),re(b,0,N-.9,L+.03,w*2+.1,.75,.12,H),re(b,-.9,.95,L+.02,1.6,1.15,.08,Et("#7fa4b5")),re(b,-.9,.9,L+.2,1.9,.08,.4,D),re(b,1.25,0,L+.02,1,2.2,.08,D);let Z=document.createElement("canvas");Z.width=512,Z.height=96;let X=Z.getContext("2d");X.fillStyle="#2a62c9",X.fillRect(0,0,512,96),X.fillStyle="#fff",X.font='bold 64px "PingFang SC","Noto Sans SC",sans-serif',X.textAlign="center",X.textBaseline="middle",X.fillText("\u552E \u7968 \u5904",256,52);let k=new ns(Z);k.colorSpace=On;let j=new Je(new es(w*2-.4,.62),new us({map:k,toneMapped:!1}));j.position.set(0,N-.52,L+.1),b.add(j)}for(let l of yn){let g=l.area>=600,_=l.osmId===609990009?"#D9A93A":l.roofColor;u1(l,{double:g,roofCol:yt[_]||_,wallCol:Ot[l.wallColor]||l.wallColor||"#f2b33a"})}{let l=e.buildings.find(g=>g.name==="\u4E07\u4F5B\u5854");if(l){let g=di(...l.center,"\u4E07\u4F5B\u5854");g.position.y=l.base;for(let _=0;_<7;_++){let b=6.2-_*.51;ke(g,0,_*4.3,0,b,3.5,gt);let w=new ao(b+1.4,1.4,8),L=new Je(w,gt);L.position.y=_*4.3+4,g.add(L)}ke(g,0,30,0,.36,3,gt)}}function f1(l,g=2){let _=l;for(let b=0;b<g&&_.length>2;b++){let w=[_[0]];for(let L=1;L<_.length;L++){let N=_[L-1],W=_[L];w.push([N[0]*.75+W[0]*.25,N[1]*.75+W[1]*.25],[N[0]*.25+W[0]*.75,N[1]*.25+W[1]*.75])}w.push(_.at(-1)),_=w}return _}function d1(l,g){let _=0,b=[];for(let H=1;H<l.length;H++){let D=Math.hypot(l[H][0]-l[H-1][0],l[H][1]-l[H-1][1]);b.push(D),_+=D}let w=Math.max(1,Math.round(_/g)),L=[l[0]],N=0,W=0;for(let H=1;H<w;H++){let D=_*H/w;for(;N<b.length-1&&W+b[N]<D;)W+=b[N],N++;let Z=b[N]?(D-W)/b[N]:0,X=l[N],k=l[N+1];L.push([X[0]+(k[0]-X[0])*Z,X[1]+(k[1]-X[1])*Z])}return L.push(l.at(-1)),L}let Vl=new Map,Gl=8,p1=(l,g)=>Math.floor(l/Gl)+","+Math.floor(g/Gl);function fo(l,g,_,b=-1,w=!1){let L=null,N=_,W=Math.floor(l/Gl),H=Math.floor(g/Gl);for(let D=-1;D<=1;D++)for(let Z=-1;Z<=1;Z++)for(let X of Vl.get(W+D+","+(H+Z))||[]){if(X[7]===b)continue;let k=X[2]-X[0],j=X[3]-X[1],K=k*k+j*j||1,lt=oi(((l-X[0])*k+(g-X[1])*j)/K,0,1),mt=X[0]+k*lt,Bt=X[1]+j*lt,dt=Math.hypot(l-mt,g-Bt);dt<N&&(w||dt<X[6])&&(N=dt,L=[mt,Bt,X[4]+(X[5]-X[4])*lt,X[6],X[7]])}return L}let au=0,Yd=[],$d=[],m1=(l,g)=>[(l+n/2)/n,1-(g+s/2)/s];function Zd(l,g,_,b,w=null,{lift:L=.15,step:N=3,smooth:W=!0,level:H=!0,shoulder:D=2,bridge:Z=!1}={}){let X=d1(W?f1(l):l,N).filter((F,ot,Mt)=>!ot||Math.hypot(F[0]-Mt[ot-1][0],F[1]-Mt[ot-1][1])>.05);if(X.length<2)return X;let k=g/2,j=w?Math.min(.6,g*.2):0,K=X.length,lt=X.map(F=>li(F[0],F[1]));if(Z){let F=ft=>fo(X[ft][0],X[ft][1],8)?.[2]??lt[ft],ot=F(0),Mt=F(K-1),st=0,_t=[0];for(let ft=1;ft<K;ft++)_t.push(st+=Math.hypot(X[ft][0]-X[ft-1][0],X[ft][1]-X[ft-1][1]));lt=_t.map(ft=>ot+(Mt-ot)*ft/(st||1))}else if(H){let F=Math.max(1,Math.round(8/N));lt=lt.map((st,_t)=>{let ft=0,rt=0;for(let Lt=Math.max(0,_t-F);Lt<=Math.min(K-1,_t+F);Lt++)ft+=lt[Lt],rt++;return ft/rt});let ot=[0];for(let st=1;st<K;st++)ot.push(ot[st-1]+Math.hypot(X[st][0]-X[st-1][0],X[st][1]-X[st-1][1]));let Mt=X.map((st,_t)=>{let ft=_t===0||_t===K-1,rt=ft?fo(st[0],st[1],k+3,-1,!0):fo(st[0],st[1],k+2);return rt&&(ft||rt[3]>=k+.2)?rt[2]:null});for(let st of $d){let _t=-1,ft=k+1.5;for(let rt=0;rt<K;rt++){let Lt=Math.hypot(X[rt][0]-st[0],X[rt][1]-st[1]);Lt<ft&&(ft=Lt,_t=rt)}_t>=0&&Mt[_t]==null&&(Mt[_t]=st[2])}lt=lt.map((st,_t)=>{if(Mt[_t]!=null)return Mt[_t];let ft=null,rt=15;for(let Nt=0;Nt<K;Nt++)Mt[Nt]!=null&&Math.abs(ot[Nt]-ot[_t])<rt&&(rt=Math.abs(ot[Nt]-ot[_t]),ft=Mt[Nt]);if(ft==null)return st;let Lt=rt/15,Ce=Lt*Lt*(3-2*Lt);return ft+(st-ft)*Ce})}let mt=X.map((F,ot)=>{let Mt=X[Math.max(0,ot-1)],st=X[Math.min(K-1,ot+1)],_t=Math.hypot(st[0]-Mt[0],st[1]-Mt[1])||1;return[(st[0]-Mt[0])/_t,(st[1]-Mt[1])/_t]}),Bt=new Map,dt=F=>{if(!Bt.has(F)){let ot,Mt;Bt.set(F,X.map((st,_t)=>{let ft=st[0]-mt[_t][1]*F,rt=st[1]+mt[_t][0]*F;return _t&&(ft-ot)*mt[_t][0]+(rt-Mt)*mt[_t][1]<=0&&(ft=ot,rt=Mt),ot=ft,Mt=rt,[ft,rt]}))}return Bt.get(F)},qt=(F,ot,Mt)=>{let[st,_t]=dt(ot)[F];return[st,H?Mt:li(st,_t)+Mt-lt[F],_t]},Yt=F=>lt[F]+L,wt=F=>lt[F]+L-.04;for(let F=1;F<K;F++)j&&(_.edge.quad(qt(F-1,-k,wt(F-1)),qt(F,-k,wt(F)),qt(F,-k+j,wt(F)),qt(F-1,-k+j,wt(F-1)),w),_.edge.quad(qt(F-1,k-j,wt(F-1)),qt(F,k-j,wt(F)),qt(F,k,wt(F)),qt(F-1,k,wt(F-1)),w)),_.fill.quad(qt(F-1,-k+j,Yt(F-1)),qt(F,-k+j,Yt(F)),qt(F,k-j,Yt(F)),qt(F-1,k-j,Yt(F-1)),b);for(let[F,ot]of[[0,-1],[K-1,1]]){let Mt=X[F],st=Math.atan2(mt[F][1],mt[F][0]),_t=(ft,rt,Lt)=>[Mt[0]+Math.cos(ft)*rt*ot,Lt,Mt[1]+Math.sin(ft)*rt*ot];for(let ft=0;ft<8;ft++){let rt=st-Math.PI/2+Math.PI*ft/8,Lt=st-Math.PI/2+Math.PI*(ft+1)/8;_.fill.tri([Mt[0],Yt(F),Mt[1]],_t(rt,k-j,Yt(F)),_t(Lt,k-j,Yt(F)),b),j&&_.edge.quad(_t(rt,k-j,wt(F)),_t(Lt,k-j,wt(F)),_t(Lt,k,wt(F)),_t(rt,k,wt(F)),w)}}if(Z)for(let F of[-1,1])for(let ot=1;ot<K;ot++)_.edge.quad(qt(ot-1,F*k,wt(ot-1)),qt(ot,F*k,wt(ot)),qt(ot,F*k,wt(ot)-1),qt(ot-1,F*k,wt(ot-1)-1),"#cfc8b6");if(H&&_.skirt&&!Z){Yd.push({s:X,h:lt,dir:mt,w:k,shoulder:D,lift:L,id:au,L:_,off:dt}),$d.push([X[0][0],X[0][1],lt[0]],[X[K-1][0],X[K-1][1],lt[K-1]]),dn.lineCap=dn.lineJoin="round",dn.strokeStyle="#fff",dn.lineWidth=(g+D*1.1)/n*sn,dn.beginPath(),X.forEach((F,ot)=>{let Mt=(F[0]+n/2)/n*sn,st=(F[1]+s/2)/s*sn;ot?dn.lineTo(Mt,st):dn.moveTo(Mt,st)}),dn.stroke();for(let F=1;F<K;F++){let ot=[X[F-1][0],X[F-1][1],X[F][0],X[F][1],lt[F-1],lt[F],k,au],Mt=new Set;for(let st of[0,.25,.5,.75,1])Mt.add(p1(X[F-1][0]+(X[F][0]-X[F-1][0])*st,X[F-1][1]+(X[F][1]-X[F-1][1])*st));for(let st of Mt)Vl.has(st)||Vl.set(st,[]),Vl.get(st).push(ot)}}return au++,X}let Yo={fill:"#62676b",edge:"#d6d1c4"},Jd={primary:{w:6.5,...Yo},tertiary:{w:4.6,...Yo},residential:{w:4,...Yo},unclassified:{w:4,...Yo},service:{w:3.4,...Yo},bus_stop:{w:3,...Yo},footway:{w:2.2,fill:"#d9d4c7",edge:"#9c9483"},path:{w:1.9,fill:"#e2bf84",edge:"#a27a45"},steps:{w:2.4,fill:"#cfc9bb",edge:"#8f8776"},alley:{w:1.2,fill:"#d3cec1",edge:"#8f887a"}},lu={primary:6,tertiary:5,residential:4,unclassified:4,service:3,bus_stop:3,footway:2,steps:2,alley:1,path:1},jd=()=>({edge:new kt,fill:new kt,skirt:new kt}),Wl=jd(),Xl=jd(),Kd=new kt,cu={edge:new kt,fill:new kt,skirt:null},g1=l=>[l.pts[0],l.pts.at(-1)].filter(g=>e.roads.some(_=>_!==l&&_.pts.some((b,w)=>w&&w<_.pts.length-1&&Math.hypot(b[0]-g[0],b[1]-g[1])<6||w&&(()=>{let L=_.pts[w-1],N=b[0]-L[0],W=b[1]-L[1],H=N*N+W*W||1,D=oi(((g[0]-L[0])*N+(g[1]-L[1])*W)/H,.05,.95);return Math.hypot(g[0]-L[0]-N*D,g[1]-L[1]-W*D)<2})()))).length;for(let l of e.roads)l._ends=g1(l);for(let l of[...e.roads].sort((g,_)=>!!g.bridge-!!_.bridge||(lu[_.kind]||3)-(lu[g.kind]||3)||g._ends-_._ends)){if(l.model==="stair")continue;let g=Jd[l.kind]||Jd.service,_=["steps","path","footway","alley"].includes(l.kind),b=Math.max(l.width,g.w),w=lu[l.kind]||3,L=Zd(l.pts,b,_?Xl:Wl,g.fill,g.edge,{lift:.14+w*.012+(l.drape?.12:0),step:l.drape?1:_?4:5,bridge:!!l.bridge,smooth:!l.bridge,level:!l.drape,shoulder:_?1.4:2.2});if(l.kind==="primary"||l.kind==="tertiary"){let N=L.map(W=>fo(W[0],W[1],1)?.[2]??li(W[0],W[1]));for(let W=0;W+1<L.length;W+=3){let H=(N[W]+N[W+1])/2+.14+w*.012+.03;Kd.quad(...[[L[W],-.11],[L[W+1],-.11],[L[W+1],.11],[L[W],.11]].map(([D,Z])=>{let X=[L[W+1][0]-L[W][0],L[W+1][1]-L[W][1]],k=Math.hypot(...X)||1;return[D[0]-X[1]/k*Z,H,D[1]+X[0]/k*Z]}),"#ffffff")}}if(l.kind==="steps"){let N=0;for(let W=1;W<L.length;W++){let H=L[W-1],D=L[W],Z=Math.hypot(D[0]-H[0],D[1]-H[1]),X=-(D[1]-H[1])/Z,k=(D[0]-H[0])/Z;for(let j=(.7-N%.7)/Z;j<1;j+=.7/Z){let K=H[0]+(D[0]-H[0])*j,lt=H[1]+(D[1]-H[1])*j,mt=b*.4,Bt=(fo(K,lt,1)?.[2]??li(K,lt))+.2+w*.012;ue(Rt,[[K+X*mt,Bt,lt+k*mt],[K-X*mt,Bt,lt-k*mt]],"#9c8a6c")}N+=Z}}if(l.bridge)for(let N of[-1,1]){let W=l.pts.map((H,D)=>{let Z=l.pts[Math.min(D+1,l.pts.length-1)]||H,X=l.pts[Math.max(0,D-1)],k=Z[0]-X[0],j=Z[1]-X[1],K=Math.hypot(k,j)||1,lt=H[0]-j/K*b/2*N,mt=H[1]+k/K*b/2*N;return[lt,(fo(H[0],H[1],b)?.[2]??f(...H))+1.1,mt]});ue(oe,W,"#ceccc0")}}for(let l of Yd){let{s:g,h:_,dir:b,w,shoulder:L,lift:N,id:W,L:H,off:D}=l,Z=g.length,X=(K,lt,mt)=>{let[Bt,dt]=D(lt)[K];return[Bt,mt??li(Bt,dt),dt]},k=K=>{let lt=fo(K[0],K[2],12,W);return lt&&(K[1]=Math.min(K[1],lt[2]-.15)),K},j=(K,lt,mt,Bt)=>H.skirt.quad(...[K,lt,mt,Bt].map(k),"#ffffff",[K,lt,mt,Bt].map(dt=>m1(dt[0],dt[2])));for(let K of[-1,1])for(let lt=1;lt<Z;lt++)j(X(lt-1,K*w,_[lt-1]+N-.06),X(lt,K*w,_[lt]+N-.06),X(lt,K*(w+L)),X(lt-1,K*(w+L)));for(let[K,lt]of[[0,-1],[Z-1,1]]){let mt=g[K],Bt=b[K],dt=Math.atan2(Bt[1],Bt[0]),qt=_[K]+N-.06;for(let Yt=0;Yt<8;Yt++){let wt=dt-Math.PI/2+Math.PI*Yt/8,F=dt-Math.PI/2+Math.PI*(Yt+1)/8,ot=st=>[mt[0]+Math.cos(st)*w*lt,qt,mt[1]+Math.sin(st)*w*lt],Mt=st=>{let _t=mt[0]+Math.cos(st)*(w+L)*lt,ft=mt[1]+Math.sin(st)*(w+L)*lt;return[_t,li(_t,ft),ft]};j(ot(wt),ot(F),Mt(F),Mt(wt))}}}Cn.needsUpdate=!0;for(let l of e.water)Zd(l.pts,l.kind==="river"?5:1.8,cu,"#5fb4dc",l.kind==="river"?"#3f8fbd":null,{lift:.1,step:5,level:!1});let po=l=>new us({vertexColors:!0,side:pn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:l}),Qd=new us({map:Tn,color:"#d9d9d9",side:pn});Wl.skirt.mesh(Qd,Ct),Xl.skirt.mesh(Qd,Rt),Wl.edge.mesh(po(-2),Ct),Xl.edge.mesh(po(-2),Rt),cu.edge.mesh(po(-2),Ct),cu.fill.mesh(po(-4),Ct),Xl.fill.mesh(po(-4),Rt),Wl.fill.mesh(po(-6),Ct),Kd.mesh(po(-8),Ct);for(let l of e.areas.filter(g=>g.kind==="water")){let g=new kt;for(let _ of l.triangles)g.tri(..._.map(b=>[b[0],f(...b)+.3,b[1]]),"#6b9290");g.mesh(Et("#ffffff",{vertexColors:!0,roughness:.25,side:pn}),Ct)}Xt("#load-text").textContent="\u94FA\u8BBE\u5C71\u6797\u3001\u7F06\u8F66\u4E0E\u5730\u70B9\u6807\u8BB0",await c1();let x1=e.places.filter(l=>["\u4E0A\u95F5\u56ED","\u4E2D\u95F5\u56ED","\u4E0B\u95F5\u56ED","\u95F5\u56ED"].includes(l.n)).map(l=>[l.x,l.z]);function y1(l,g,_,b){if(_<420||_>1e3||b>1.1)return 0;let w=1e9;for(let[L,N]of x1)w=Math.min(w,Math.hypot(l-L,g-N));return w<900?.55:_<760&&w<2600?.12:0}let hu=[],ql=[],or=Ii(892),tp=ir?3600:16e3;for(let l=0;l<tp*8&&ql.length<tp;l++){let g=(or()-.5)*n*.998,_=(or()-.5)*s*.998,b=f(g,_),w=p(b);if(Fe(g,_)||w<100||w>1310)continue;let L=Math.hypot(f(g+10,_)-f(g-10,_),f(g,_+10)-f(g,_-10))/20/h;if(L>1.7&&or()<.84)continue;let N=xt(g,_,w);if(or()>.06+.94*N*N)continue;let W=(6.5+or()*6.7)*(N>.6?1.15:.9),H=y1(g,_,w,L);if(H&&or()<H){hu.push({x:g,z:_,h:b,s:9+or()*4,r:or()});continue}ql.push({x:g,z:_,h:b,s:W,r:or(),pine:or()<.18+(w>800?.25:0)})}let mo=3,ep=(l,g)=>Math.min(mo-1,Math.max(0,Math.floor((l+n/2)/n*mo)))*mo+Math.min(mo-1,Math.max(0,Math.floor((g+s/2)/s*mo)));function Ya(){let l=new Ch(1,0);l.deleteAttribute("normal"),l.deleteAttribute("uv");let g=Fg(l);return g.setAttribute("normal",g.getAttribute("position").clone()),g}let Yl=Le(Fr[ui].hiShapes),_1=Et("#686854"),v1=Et("#ffffff"),M1=Et("#ffffff"),b1=Et("#ffffff",{roughness:.85}),uu=ir?1:4,np=ir?1.35:1,$a=[],fu=[...Array(mo*mo)].map(()=>({list:[],bamboo:[]}));for(let l of ql)fu[ep(l.x,l.z)].list.push(l);for(let l of hu)fu[ep(l.x,l.z)].bamboo.push(l);let Ui=new yi,$o=new un,$l=(l,g,_,b)=>{if(!_)return null;let w=new Nr(l,g,_);return w.receiveShadow=b,me.add(w),w};for(let l of fu){let g=l.list,_=[0],b=[0];for(let k of g)_.push(_.at(-1)+(k.pine?0:1)),b.push(b.at(-1)+(k.pine?1:0));let w=$l(Yl.trunk,_1,g.length,!1),L=$l(Yl.leaf,v1,_.at(-1),!0),N=$l(Yl.pine,M1,b.at(-1)*2,!0),W=$l(Yl.bamboo,b1,l.bamboo.length*uu,!0),H=0,D=0,Z=0,X=0;for(let k of g){Ui.position.set(k.x,k.h+k.s*.35,k.z),Ui.rotation.set(0,k.r*6.28,0),Ui.scale.set(1,k.s*.7,1),Ui.updateMatrix(),w.setMatrixAt(H++,Ui.matrix);for(let j=0;j<2;j++)k.pine?(Ui.position.set(k.x,k.h+k.s*(.68+j*.36),k.z),Ui.scale.set(k.s*(.5-j*.12),k.s*.91,k.s*(.5-j*.12)),$o.set(k.r>.5?"#2e7a52":"#3d8c5a"),Ui.updateMatrix(),N.setMatrixAt(Z,Ui.matrix),N.setColorAt(Z++,$o)):j||(Ui.position.set(k.x,k.h+k.s*.72,k.z),Ui.scale.set(k.s*.74,k.s*.5,k.s*.72),$o.set(k.r<.05?"#f0b23e":k.r>.965?"#e86a3f":["#5aa646","#78bb4e","#3f8f45","#93c95a"][Math.floor(k.r*4)]),Ui.updateMatrix(),L.setMatrixAt(D,Ui.matrix),L.setColorAt(D++,$o))}for(let k of l.bamboo)for(let j=0;j<uu;j++){let K=k.r*6.28+j*1.9,lt=j?2.2+(k.r*97+j*13)%1*1.8:0;Ui.position.set(k.x+Math.cos(K)*lt,k.h+k.s*(.6-.05*j),k.z+Math.sin(K)*lt),Ui.rotation.set(Math.sin(K)*.22,0,Math.cos(K)*.22),Ui.scale.set((2.1+.4*(j*7%3))*np,k.s*.46*(1-.06*j),(2.1+.4*(j*5%3))*np),Ui.updateMatrix(),W.setMatrixAt(X,Ui.matrix),$o.set(["#8cc25a","#99ca62","#7fb852","#a6d16c"][(j+Math.floor(k.r*4))%4]),W.setColorAt(X++,$o)}for(let k of[w,L,N,W])k&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),k.computeBoundingSphere());$a.push({trunk:w,crown:L,cone:N,bam:W,n:g.length,leafPre:_,pinePre:b,nb:l.bamboo.length})}function S1(l){for(let g of $a){let _=Math.round(l*g.n);g.trunk&&(g.trunk.count=_),g.crown&&(g.crown.count=g.leafPre[_]),g.cone&&(g.cone.count=2*g.pinePre[_]),g.bam&&(g.bam.count=Math.round(l*g.nb)*uu)}}let ip=null;function sp(){let l=Fr[ui],g=ip??(l.forest>0&&!br);me.visible=g,Xt("#layer-trees").checked=g,g&&S1(l.forest||1)}function E1(l){let g=Le(l);for(let _ of $a)_.trunk&&(_.trunk.geometry=g.trunk),_.crown&&(_.crown.geometry=g.leaf),_.cone&&(_.cone.geometry=g.pine),_.bam&&(_.bam.geometry=g.bamboo);ze&&(ze.geometry=g.lantern)}function rp(){let l=Fr[ui];M.setCeiling(C(),!0),q(!1),pt=!0,vt.traverse(_=>{_.isMesh&&_.material&&!Array.isArray(_.material)&&(_.material=ee(_.material,l.pbr))}),document.documentElement.classList.toggle("lite",!l.blur),E1(l.hiShapes),sp();for(let _ of $a)_.bam&&(_.bam.visible=l.bamboo&&!br);ap=br?12:l.labelCap;let g=I();x.shadowMap.enabled!==g&&(x.shadowMap.enabled=Te.castShadow=g,vt.traverse(_=>{if(_.material)for(let b of[].concat(_.material))b.needsUpdate=!0}))}let du=[];for(let l of e.cables){let g=l.pts[0],_=l.pts.at(-1),b=Math.hypot(_[0]-g[0],_[1]-g[1]),w=[];for(let H=0;H<=90;H++){let D=H/90,Z=g[0]+(_[0]-g[0])*D,X=g[1]+(_[1]-g[1])*D,k=Math.max(f(Z,X)+13,f(...g)*(1-D)+f(..._)*D+23-Math.sin(D*Math.PI)*b*.017);w.push(new V(Z,k,X))}let L=new Uo(w),N=-(_[1]-g[1])/b*2,W=(_[0]-g[0])/b*2;for(let H of[-1,1])ue(oe,w.map(D=>[D.x+N*H,D.y,D.z+W*H]),"#3e514c");for(let H of[.2,.43,.67,.84]){let D=L.getPoint(H),Z=f(D.x,D.z);ke(oe,D.x,Z,D.z,.6,D.y-Z,O),re(oe,D.x,D.y-1,D.z,10,.65,1.2,O)}for(let H=0;H<6;H++){let D=new An;re(D,0,0,0,3.6,2.6,2.4,ge),re(D,0,1,0,3.7,1,2.45,fe),re(D,0,2.8,0,.2,3,.2,U),oe.add(D),du.push({g:D,curve:L,phase:H/6,kind:"cable"})}}for(let l of e.funicular){let g=[];for(let L=1;L<l.pts.length;L++){let N=l.pts[L-1],W=l.pts[L],H=Math.ceil(Math.hypot(W[0]-N[0],W[1]-N[1])/3);for(let D=0;D<H;D++){let Z=D/H,X=N[0]+(W[0]-N[0])*Z,k=N[1]+(W[1]-N[1])*Z;g.push(new V(X,f(X,k)+.8,k))}}let _=l.pts.at(-1);g.push(new V(_[0],f(..._)+.8,_[1]));let b=new Uo(g);for(let L of[-1,1])ue(oe,g.map(N=>[N.x,N.y,N.z+L*.8]),"#dad8c3");let w=new An;re(w,0,0,0,7,2.5,2.4,Et("#eee8d8")),re(w,0,.8,0,6.8,1.2,2.45,fe),re(w,0,2.3,0,7,.45,2.6,ge),oe.add(w),du.push({g:w,curve:b,phase:.4,kind:"funicular"})}{let l=[[/厕|洗手亭/,"wc"],[/停车场/,"park"],[/索道|缆车/,"cable"],[/加油站/,"fuel"],[/充电站/,"charge"],[/车站|客运站/,"bus"],[/售票|检票/,"ticket"],[/游客服务/,"info"],[/卫生院|医院/,"hospital"],[/药房|药堂/,"pharmacy"],[/派出所|公安|警/,"police"],[/小学|幼儿园|学校/,"school"],[/邮政|邮局/,"post"],[/银行/,"bank"]],g={wc:["#2f7fd0","WC"],park:["#2a62c9","P"],cable:["#7a52c2","\u7F06"],fuel:["#d9432f","\u6CB9"],charge:["#13a07a","\u7535"],bus:["#1d9a5b","bus"],ticket:["#e08a1e","\u7968"],info:["#2b8fd6","i"],hospital:["#ffffff","+r"],pharmacy:["#ffffff","+g"],police:["#1f4fa3","\u8B66"],school:["#e5a72e","\u5B66"],post:["#1a8a4a","\u90AE"],bank:["#c0392b","\xA5"]},_=Object.keys(g),b=document.createElement("canvas");b.width=b.height=512;let w=b.getContext("2d");_.forEach((K,lt)=>{let[mt,Bt]=g[K],dt=lt%4*128,qt=Math.floor(lt/4)*128;w.fillStyle=mt,w.fillRect(dt,qt,128,128),w.strokeStyle="rgba(0,0,0,.18)",w.lineWidth=6,w.strokeRect(dt+3,qt+3,122,122),w.fillStyle="#fff",w.textAlign="center",w.textBaseline="middle",Bt==="+r"||Bt==="+g"?(w.fillStyle=Bt==="+r"?"#d8312a":"#1f9a52",w.fillRect(dt+50,qt+22,28,84),w.fillRect(dt+22,qt+50,84,28)):Bt==="bus"?(w.beginPath(),w.roundRect(dt+22,qt+26,84,66,10),w.fill(),w.fillStyle=mt,w.fillRect(dt+30,qt+36,68,24),w.fillStyle="#fff",w.beginPath(),w.arc(dt+42,qt+98,10,0,7),w.arc(dt+86,qt+98,10,0,7),w.fill()):(w.font=`bold ${Bt.length>1&&/^[A-Z]/.test(Bt)?64:Bt==="i"?92:76}px "PingFang SC","Noto Sans SC",sans-serif`,w.fillText(Bt,dt+64,qt+68))});let L=new ns(b);L.colorSpace=On,L.anisotropy=8;let N=new kt,W=new kt,H=new kt,D=(K,lt,mt)=>{let Bt=!1;for(let dt=0,qt=mt.length-1;dt<mt.length;qt=dt++){let Yt=mt[dt],wt=mt[qt];Yt[1]>lt!=wt[1]>lt&&K<(wt[0]-Yt[0])*(lt-Yt[1])/(wt[1]-Yt[1])+Yt[0]&&(Bt=!Bt)}return Bt},Z=(K,lt)=>{let mt=null,Bt=40;for(let dt of e.roads)if(!["footway","path","steps"].includes(dt.kind))for(let qt=1;qt<dt.pts.length;qt++){let Yt=dt.pts[qt-1],wt=dt.pts[qt],F=wt[0]-Yt[0],ot=wt[1]-Yt[1],Mt=F*F+ot*ot||1,st=oi(((K-Yt[0])*F+(lt-Yt[1])*ot)/Mt,0,1),_t=Yt[0]+F*st,ft=Yt[1]+ot*st,rt=Math.hypot(K-_t,lt-ft);rt<Bt&&(Bt=rt,mt={x:_t,z:ft,ux:F/Math.sqrt(Mt),uz:ot/Math.sqrt(Mt)})}return mt},X=(K,lt,mt,Bt,dt,qt,Yt,wt)=>{let F=[[lt,Bt,qt],[mt,Bt,qt],[mt,Bt,Yt],[lt,Bt,Yt],[lt,dt,qt],[mt,dt,qt],[mt,dt,Yt],[lt,dt,Yt]];for(let ot of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])K.quad(F[ot[0]],F[ot[1]],F[ot[2]],F[ot[3]],wt)},k=(K,lt,mt,Bt,dt,qt,Yt,wt,F,ot)=>{let Mt=-dt,st=Bt,_t=(rt,Lt,Ce)=>[lt+Bt*rt+Mt*Lt,Ce,mt+dt*rt+st*Lt],ft=[_t(-qt,-Yt,wt),_t(qt,-Yt,wt),_t(qt,Yt,wt),_t(-qt,Yt,wt),_t(-qt,-Yt,F),_t(qt,-Yt,F),_t(qt,Yt,F),_t(-qt,Yt,F)];for(let rt of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])K.quad(ft[rt[0]],ft[rt[1]],ft[rt[2]],ft[rt[3]],ot)};for(let K of e.places){if(K.category!=="service"&&K.category!=="transport")continue;let lt=l.find(([It])=>It.test(K.n))?.[1];if(!lt||/公司|营业厅/.test(K.n)||sr[K.n])continue;let mt=_.indexOf(lt),Bt=mt%4/4,dt=1-Math.floor(mt/4)/4,qt=[[Bt+.004,dt-.246],[Bt+.246,dt-.246],[Bt+.246,dt-.004],[Bt+.004,dt-.004]],Yt=e.buildings.find(It=>Math.abs(It.rectCenter[0]-K.x)<40&&Math.abs(It.rectCenter[1]-K.z)<40&&D(K.x,K.z,It.ring)),wt=li(K.x,K.z),F=Yt?Wn.has(Yt.osmId)?Yt.base+4.2:Yt.base+Yt.wallHeight+(Yt.roofRise||0):wt,ot=5.5,Mt=F+(Yt?1.5:7),st=ot/2;X(W,K.x-.18,K.x+.18,Yt?F-.5:wt,Mt,K.z-.18,K.z+.18,"#5b6066");let _t=K.x-st,ft=K.x+st,rt=K.z-st,Lt=K.z+st,Ce=Mt,Nt=Mt+ot;N.quad([_t,Ce,Lt],[ft,Ce,Lt],[ft,Nt,Lt],[_t,Nt,Lt],"#ffffff",qt),N.quad([ft,Ce,rt],[_t,Ce,rt],[_t,Nt,rt],[ft,Nt,rt],"#ffffff",qt),N.quad([ft,Ce,Lt],[ft,Ce,rt],[ft,Nt,rt],[ft,Nt,Lt],"#ffffff",qt),N.quad([_t,Ce,rt],[_t,Ce,Lt],[_t,Nt,Lt],[_t,Nt,rt],"#ffffff",qt);let ce=[[Bt+.12,dt-.12],[Bt+.13,dt-.12],[Bt+.13,dt-.13],[Bt+.12,dt-.13]];if(N.quad([_t,Nt,Lt],[ft,Nt,Lt],[ft,Nt,rt],[_t,Nt,rt],"#ffffff",ce),lt==="bus"&&K.n!=="\u4E09\u89D2\u6D32\u8F66\u7AD9"){let It=Z(K.x,K.z);if(It){let Wt=It.x,_e=It.z,ve=li(Wt,_e)+.45;k(H,Wt,_e,It.ux,It.uz,4.6,1.25,ve,ve+2.9,"#2fae6a"),k(H,Wt,_e,It.ux,It.uz,4.62,1.27,ve+1.55,ve+2.45,"#2b3a40"),k(H,Wt,_e,It.ux,It.uz,4.5,1.2,ve+2.9,ve+3.1,"#f4f1e8");for(let J of[-2.9,2.9])for(let Tt of[-1,1]){let At=Wt+It.ux*J-It.uz*1.2*Tt,zt=_e+It.uz*J+It.ux*1.2*Tt;k(H,At,zt,It.ux,It.uz,.5,.18,ve-.45,ve+.5,"#2a2a2a")}}}if(lt==="fuel"){let It=wt+5.2;X(H,K.x-6,K.x+6,It,It+.8,K.z-4.5,K.z+4.5,"#f4f1e8"),X(H,K.x-6.05,K.x+6.05,It+.15,It+.55,K.z-4.55,K.z+4.55,"#d9432f");for(let[Wt,_e]of[[-5,-3.5],[5,-3.5],[-5,3.5],[5,3.5]])X(H,K.x+Wt-.2,K.x+Wt+.2,wt,It,K.z+_e-.2,K.z+_e+.2,"#e8e4da");for(let Wt of[-2.2,2.2])X(H,K.x+Wt-.5,K.x+Wt+.5,wt,wt+1.9,K.z-.35,K.z+.35,"#d9432f")}}let j=new An;oe.add(j),Si.push(N.mesh(new us({map:L,toneMapped:!1}),j),W.mesh(Et("#ffffff",{vertexColors:!0}),j)),H.p.length&&H.mesh(Et("#ffffff",{vertexColors:!0,side:pn}),j)}for(let[l,g]of ln){let _=new Rn;_.setAttribute("position",new Qe(g.p,3)),_.setAttribute("color",new Qe(g.c,3)),l.add(new Do(_,new oo({vertexColors:!0})))}if(v){let l=Kg(v,Et);Kt.add(l),an.push(l),Ps.set(y.n,v.floor+7.5)}for(let l of e.siteModels||[])if(l.kind==="basketball-half-court"){let g=Qg(l,li,Et);Kt.add(g),an.push(g)}{let l=new Map,g=w=>[w.type,w.color?.getHexString(),w.emissive?.getHexString(),w.emissiveIntensity,w.roughness,w.metalness,w.opacity,w.transparent,w.side,w.map?.uuid,w.emissiveMap?.uuid,w.vertexColors,w.flatShading,w.depthWrite,w.depthTest,w.alphaTest,w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits,w.fog,w.toneMapped].join("/"),_=w=>{let L=g(w);return l.has(L)||l.set(L,w),l.get(L)},b=w=>{for(let N of[...w.children])!N.isMesh&&N.children.length&&b(N);let L=new Map;for(let N of w.children){if(!N.isMesh||N.isInstancedMesh||N.isSkinnedMesh||Array.isArray(N.material)||N.children.length||!N.visible||Object.keys(N.geometry.morphAttributes).length)continue;N.material=_(N.material);let W=N.geometry,H=g(N.material)+"|"+Object.keys(W.attributes).sort().join()+"|"+!!W.index+"|"+N.castShadow+N.receiveShadow+"|"+N.renderOrder;L.has(H)||L.set(H,[]),L.get(H).push(N)}for(let N of L.values()){if(N.length<2)continue;let W=co(N.map(D=>(D.matrixAutoUpdate&&D.updateMatrix(),D.geometry.clone().applyMatrix4(D.matrix))));if(!W)continue;let H=new Je(W,N[0].material);H.castShadow=N[0].castShadow,H.receiveShadow=N[0].receiveShadow,H.renderOrder=N[0].renderOrder;for(let D of N)w.remove(D);w.add(H)}};for(let w of Kt.children)w.isGroup&&b(w)}for(let l of an)kn.push(l);let pu=[];if(x.capabilities.isWebGL2||x.extensions.has("OES_element_index_uint")){let l=[fi,...Kt.children.filter(g=>g.isMesh&&!g.isInstancedMesh&&!g.material.transparent&&!g.children.length&&g.geometry.attributes.position.count>3e3)];for(let g of l){let _=t1(g);_&&pu.push(_)}}Ct.traverse(l=>{l.isMesh&&(l.updateMatrix(),l.matrixAutoUpdate=!1)});let ar=e.places.map(l=>({...l})),op=new Map(ar.map(l=>[l.n,l])),w1=new Map(ar.map(l=>[l.placeId,l])),mu=l=>l.quality?.startsWith("legacy")||["overture","unverified_listing","derived_area","owner_reported"].includes(l.quality),Zi=null,Zl="all",Zo="",T1=0,Jl=0,ap=null,A1={temple:"\u5BFA",hotel:"\u5BBF",transport:"\u884C",nature:"\u5C71",sight:"\u666F",village:"\u6751",service:"\u516C"},R1={temple:["temple"],sight:["sight","nature","village"],service:["service","transport"]},lp=rm(ar),lr=ar.find(l=>l.featured),C1=l=>l.quality==="owner_reported"?cm:l.featured?"\u4E1A\u4E3B\u63D0\u4F9B\u5B9E\u62CD \xB7 \u4F4D\u7F6E\u6309\u95E8\u724C\u4F30\u8BA1":l.qualityLabel||{converted_listing:"\u643A\u7A0B\u516C\u5F00\u5750\u6807 \xB7 \u5DF2\u6362\u7B97",mapped:"OpenStreetMap \u5730\u56FE\u8BB0\u5F55",multi_source:"\u591A\u4E2A\u5E73\u53F0\u5750\u6807\u76F8\u4E92\u5370\u8BC1",platform_listing:"\u516C\u5F00\u5E73\u53F0\u5750\u6807 \xB7 \u5355\u4E00\u6765\u6E90",unverified_listing:"\u5355\u4E00\u5E73\u53F0\u6536\u5F55 \xB7 \u4F4D\u7F6E\u4E0E\u8425\u4E1A\u72B6\u6001\u5F85\u6838",derived_area:"\u7531\u95E8\u724C\u5730\u5740\u8303\u56F4\u63A8\u7B97",overture:"\u516C\u5F00\u5730\u56FE\u8BB0\u5F55 \xB7 \u5F85\u590D\u6838",legacy_osm:"\u65E7\u7248\u5730\u56FE\u70B9 \xB7 \u5F85\u590D\u6838",user_confirmed:"\u7528\u6237\u5B9E\u5730\u786E\u8BA4"}[l.quality]||"\u65E7\u7248\u4F30\u8BA1\u4F4D\u7F6E \xB7 \u5F85\u6838",jl=new Map;for(let l of e.buildings){let g=Math.floor(l.center[0]/60)+","+Math.floor(l.center[1]/60);jl.has(g)||jl.set(g,[]),jl.get(g).push(l)}function P1(l,g=20){let _=null,b=g,w=Math.floor(l.x/60),L=Math.floor(l.z/60);for(let N=-1;N<=1;N++)for(let W=-1;W<=1;W++)for(let H of jl.get(w+N+","+(L+W))||[]){let D=Math.hypot(l.x-H.center[0],l.z-H.center[1]);D<b&&(_=H,b=D)}return _}let cp=new Map(e.buildings.map(l=>[l.id,l])),L1='<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.2H9.6V20H5a1 1 0 0 1-1-1z"/></svg>',I1={featured:[14.85,9.5,48,39],area:[16.5,11.5,4,15],major:[14.04,8.8,34,34],small:[10.71,6.6,24,27],road:[10.2,6.2,18,20],plain:[12.24,7.5,29,31]};function D1(l,g){let[_,b,w,L]=I1[["featured","area","major","small","road"].find(W=>l.includes(W))||"plain"],N=w;for(let W of g)N+=W.codePointAt(0)>=11904?_:b;return[Math.ceil(N),L]}function gu(l,g,_,b){let w=we("div","maplabel pin "+g);l.placeId&&(w.dataset.placeId=l.placeId),l.stem=g.includes("featured")?9:g.includes("area")||g.includes("road")?0:7;let L=we("button","");if(L.type="button",L.tabIndex=-1,l.featured){let W=we("span","lb-icon");W.innerHTML=L1,L.append(W)}L.append(_),b&&(L.onclick=b),w.append(L,we("i"));let N=new Ho(w);return N.center.set(.5,1),l.label=N,l.el=w,[l.labelWidth,l.labelHeight]=D1(g,_),N}for(let l of ar){if(!Number.isFinite(l.x)||!Number.isFinite(l.z)||!(l.searchable||l.featured))continue;let g=(l.featured?"featured ":"")+"c-"+l.category+(l.p===1&&!l.featured?" major":"")+(mu(l)?" estimated":"")+(l.category==="village"?" area":""),_=gu(l,g,l.displayName||l.shortName||l.n,()=>go(l,!1));l.tier=l.featured||l.p===1?2:l.category==="temple"&&l.story?1:0;let b=l.n==="\u767E\u5C81\u5BAB"?e.buildings.find(L=>L.osmId===541482372):sr[l.n]?e.buildings.find(L=>L.osmId===sr[l.n]):null,w=b||l.buildingId&&cp.get(l.buildingId)||P1(l,l.featured?12:35);l.top=Ps.get(l.n)??(Wn.has(b?.osmId)?b.base+4.4:l.category==="village"?f(l.x,l.z)+40:w?w.base+w.wallHeight+w.roofRise:f(l.x,l.z)+(l.category==="temple"?22:l.featured?9:11)),_.position.set(b?b.center[0]:l.x,l.top+5,b?b.center[1]:l.z),l.nearest=w,l.limit=l.featured||l.p===1?1/0:l.category==="village"?2600:l.category==="temple"||l.p<=2?3600:1900}let Kl=[];for(let l of ar)for(let g of l.halls||[]){let _={n:g.n,x:g.x,z:g.z,p:5,parent:l,limit:300,hall:!0};gu(_,"small hall",g.n,()=>go(l,!1)),_.top=f(g.x,g.z)+9,_.label.position.set(g.x,_.top+4,g.z),Kl.push(_)}{let l=new Map;for(let g of e.roads){if(!g.name||g.pts.length<2)continue;let _=0;for(let b=1;b<g.pts.length;b++)_+=Math.hypot(g.pts[b][0]-g.pts[b-1][0],g.pts[b][1]-g.pts[b-1][1]);(!l.has(g.name)||l.get(g.name).len<_)&&l.set(g.name,{r:g,len:_})}for(let[g,{r:_}]of l){let b=_.pts[Math.floor(_.pts.length/2)],w={n:g,x:b[0],z:b[1],p:4,limit:2200,road:!0};gu(w,"road",g.replace(/\s*\(.*\)$/,""),null),w.top=f(b[0],b[1]),w.label.position.set(b[0],w.top+3,b[1]),Kl.push(w)}}let U1=ar.concat(Kl).filter(l=>l.label);function cr(l,g,_=900,b=145,w=57){let L=new V(l,f(l,g)*Ct.scale.y,g),N=b*Math.PI/180,W=w*Math.PI/180;return{target:L,pos:L.clone().add(new V(-Math.sin(N)*_*Math.sin(W),_*Math.cos(W),Math.cos(N)*_*Math.sin(W)))}}let ii=null,Jo=!1,hr=null,hp=null,Ms=null,xu=[],_i=Eg(he,Me,{reducedMotion:ho}),up=wg(he,Me,{width:n,depth:s,cellSize:Math.min(n,s)/(r-1),heightAt:(l,g)=>f(l,g)*Ct.scale.y,isCut:Un,automatic:()=>_i.active||!!ii?.previewing}),jo=we("div","my-location");jo.append(we("span","","\u6211\u7684\u4F4D\u7F6E"),we("i"));let Br=new Ho(jo);Br.center.set(.5,1),Br.renderOrder=10,Br.visible=!1,vt.add(Br);let Ko=Xt("#locate"),N1=Xt("#location-status"),yu=null,Ql=!1,ur=null,fp="",_u=new Set,vu={off:"\u5B9A\u4F4D\u5DF2\u5173\u95ED",waiting:"\u6B63\u5728\u83B7\u53D6\u4F4D\u7F6E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u6309\u94AE\u53EF\u5173\u95ED",inside:"\u5B9A\u4F4D\u5DF2\u5F00\u542F",outside:"\u60A8\u5DF2\u8D85\u51FA\u5730\u56FE\u8986\u76D6\u8303\u56F4\uFF0C\u8FD4\u56DE\u8303\u56F4\u540E\u4F1A\u81EA\u52A8\u663E\u793A",inaccurate:"\u5B9A\u4F4D\u7CBE\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u79FB\u81F3\u5F00\u9614\u5904",approximate:"\u4F4D\u7F6E\u7CBE\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u201C\u7CBE\u786E\u4F4D\u7F6E\u201D\u8BBE\u7F6E\u6216\u79FB\u81F3\u5F00\u9614\u5904",stale:"\u6682\u672A\u6536\u5230\u65B0\u4F4D\u7F6E\uFF0C\u6B63\u5728\u7B49\u5F85\u66F4\u65B0",timeout:"\u5B9A\u4F4D\u6682\u65F6\u8D85\u65F6\uFF0C\u6B63\u5728\u5C1D\u8BD5\u66F4\u65B0\uFF1B\u53EF\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1",unavailable:"\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1\uFF1B\u5FAE\u4FE1\u4E2D\u53EF\u5C1D\u8BD5\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00",denied:"\u672A\u83B7\u5F97\u5B9A\u4F4D\u6743\u9650\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u548C\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u5B9A\u4F4D\u540E\u91CD\u8BD5",insecure:"\u5B9A\u4F4D\u9700\u8981 HTTPS\uFF0C\u8BF7\u6253\u5F00\u7EBF\u4E0A\u5B89\u5168\u7F51\u5740",unsupported:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5B9A\u4F4D\uFF0C\u8BF7\u5C1D\u8BD5\u7CFB\u7EDF\u6D4F\u89C8\u5668",paused:"\u5B9A\u4F4D\u5DF2\u6682\u505C\uFF0C\u8FD4\u56DE\u9875\u9762\u540E\u7EE7\u7EED"},Mu=r1({geo:e.geo,terrain:t,onChange:({state:l,point:g,enabled:_,changed:b,fresh:w})=>{yu=g,Br.visible=!!g,Ql=!0,jo.classList.toggle("is-stale",!!g&&!w),jo.firstChild.textContent=w?"\u6211\u7684\u4F4D\u7F6E":"\u4E0A\u6B21\u4F4D\u7F6E",Ko.setAttribute("aria-pressed",String(_)),Ko.setAttribute("aria-label",_?"\u5173\u95ED\u6211\u7684\u4F4D\u7F6E":"\u663E\u793A\u6211\u7684\u4F4D\u7F6E"),Ko.setAttribute("aria-busy",String(l==="waiting")),Ko.dataset.state=l;let L=[l,_,!!g,w].join(":");if(L!==fp){let N=g?Math.ceil(g.accuracy/10)*10:0;N1.textContent=g?w?`\u6211\u7684\u4F4D\u7F6E \xB7 \u7CBE\u5EA6\u7EA6 ${N} \u7C73\uFF08\u4EC5\u4F9B\u53C2\u8003\uFF09`:`${vu[l]}\uFF1B\u663E\u793A\u4E0A\u6B21\u4F4D\u7F6E\uFF0C\u975E\u5B9E\u65F6\u5B9A\u4F4D`:vu[l],fp=L}if((!_||["paused","outside","stale"].includes(l))&&(ur=null),b&&!["inside","paused","waiting","off"].includes(l)&&!_u.has(l)&&(_u.add(l),ru(vu[l])),g&&w&&ur!==null){let N=performance.now()-ur<2e4&&!ii?.previewing&&!_i.active;ur=null,N&&Ws(cr(g.x,g.z,650),1e3)}}});Ko.onclick=()=>{Mu.enabled?Mu.stop():(_u.clear(),ur=performance.now(),Mu.start())},Me.addEventListener("gesturestart",()=>{ur=null});function O1(){if(yu){let{x:l,z:g}=yu;Br.position.set(l,f(l,g)*Ct.scale.y+8,g),Br.updateMatrixWorld(!0)}}function Ws(l,g=1200,_=null,b=0){Ms&&(hr?.cancel(),Ms=null),ur=null,ii?.stopPreview(),_i.move(l,g,_,b),Jo&&Ji()}let dp=l=>oi(900+he.position.distanceTo(l.pos)*.35,1100,2400),Is=null;function pp(){let l=_i.destination;Is??={pos:(l?l.pos:he.position).clone(),target:(l?l.target:Me.target).clone(),view:Xt("[data-view].active")?.dataset.view}}function F1(){let l=Is;Is=null,l&&(Ws(l,Math.round(dp(l)*1.2)),Li("[data-view]").forEach(g=>g.classList.toggle("active",g.dataset.view===l.view)),tc())}let bu=()=>{let l=Me.target.clone().sub(he.position);return Math.atan2(l.x,-l.z)*180/Math.PI};function Su(l=Bn?220:160){return cr(lr.x,lr.z,l,15,57)}function mp(l){return l.model?.kind==="entrance-checkpoint"&&v?cr(l.x,l.z,Bn?150:110,v.viewAzimuth,59):cr(l.x,l.z,l.category==="temple"?400:300,bu(),57)}function B1(l,g,_,b){let w=l.getBoundingClientRect(),L=g.getBoundingClientRect(),N=w.width/l.offsetWidth||1;l.style.setProperty(_,((L.left-w.left)/N-l.clientLeft).toFixed(2)+"px"),l.style.setProperty(b,(L.width/N).toFixed(2)+"px")}function tc(){let l=Xt("[data-view].active")?.dataset.view;hr?.setActive(l),hp?.setActive(l,{smooth:!0})}function Eu(){Li("[data-view]").forEach(l=>l.classList.remove("active")),tc()}let wu=()=>cr(-1390,50,Bn?1550:1370,38,53);function ec(l){let g=_i.destination?.orbit?_i.destination:null;return Me.dispatchEvent({type:"gesturestart"}),up.pose({...l,base:g})}function Tu(l){return{town:wu,all:()=>cr(-150,200,7800,110,51),top:()=>ec({heading:0,polar:Math.PI/180}),baisui:()=>{let _=e.buildings.find(b=>b.osmId===541482372);return cr(..._.center,260,60,63)},juzhilin:()=>Su(),tiantai:()=>cr(773,1635,520,130,64)}[l]()}function Qo(l,g=1200){Is=null;let _=Tu(l);Ws(_,g),Li("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===l)),tc()}Li("[data-view]:not(.ruler-stop)").forEach(l=>l.onclick=()=>Qo(l.dataset.view)),Me.addEventListener("gesturestart",()=>{let l=!!_i.destination?.onDone;Ms&&(hr?.cancel(),Ms=null),_i.cancel(),Eu(),l&&!Xt("#card").classList.contains("show")&&(Ja++,ic(),Is=null),Ji()}),Me.addEventListener("gesturestart",()=>up.constrain()),Ws(wu(),0),Xt("#north").onclick=()=>Ws(ec({heading:0}),650),Xt("#zoom-in").onclick=()=>Ws(ec({scale:.65}),450),Xt("#zoom-out").onclick=()=>Ws(ec({scale:1/.65}),450);let ta=null,nc=null;function Za(){ta&&delete ta.dataset.pressed,ta=null,nc=null}Xt(".stamp-row").addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"||!l.isPrimary||l.button!==0)return;let g=l.target.closest(".tool-button");!g||g.disabled||(Za(),ta=g,nc=l.pointerId,g.dataset.pressed="true")}),addEventListener("pointermove",l=>{if(!ta||l.pointerId!==nc)return;let g=ta.getBoundingClientRect();(l.clientX<g.left||l.clientX>g.right||l.clientY<g.top||l.clientY>g.bottom)&&Za()},{passive:!0});for(let l of["pointerup","pointercancel","lostpointercapture"])addEventListener(l,g=>{g.pointerId===nc&&Za()},!0);addEventListener("blur",Za),document.addEventListener("visibilitychange",()=>{document.hidden&&Za()});function Au(l){let g=we("div","links");for(let _ of l.sources||[]){if(!/^https:\/\//.test(_.url))continue;let b=we("a","",_.name);b.href=_.url,b.target="_blank",b.rel="noopener",g.append(b)}return g}function ic(){Zi?.el&&Zi.el.classList.remove("selected"),Zi=null;for(let l of Li(".place-item.selected"))l.classList.remove("selected")}let Ja=0,Ru=l=>!!l?.isConnected&&!l.disabled&&!l.closest("[inert]")&&l.getClientRects().length>0&&getComputedStyle(l).visibility!=="hidden",ja=()=>{let l=document.activeElement;return!l||l===document.body||!Ru(l)};function Ka(l){if(!l)return;let g=()=>{Ru(l)&&document.activeElement!==l&&l.focus({preventScroll:!0})};g(),document.activeElement!==l&&requestAnimationFrame(g)}function sc(...l){for(let g of l)if(Ru(g))return g.focus({preventScroll:!0}),!0;return!1}let Qa=null,rc=null,Cu=null;function gp(){let l=Xt("#card"),g=document.activeElement;l.classList.contains("show")||l.contains(g)||(Qa=g&&g!==document.body?g:null,rc=g?.matches?.(".place-item")?g.dataset.name:null)}function ea(l=!0){let g=Xt("#card"),_=g.classList.contains("show"),b=g.contains(document.activeElement);if(Ja++,_i.cancel(),ic(),Wo(g),Ji(),l?F1():Is=null,_&&(b||ja())){let w=rc&&[...Li("#place-list .place-item")].find(L=>L.dataset.name===rc);sc(Qa,w,!Bn&&!Xt("#panel").classList.contains("closed")?Xt('.panel-tabs [aria-selected="true"]'):null,Xt("#panel-open"))}Qa=rc=null}function tl(l){let g=Xt("#settings"),_=!l&&g.querySelector(".settings-wrap").contains(document.activeElement);g.classList.toggle("collapsed",!l),Xt("#settings-toggle").setAttribute("aria-expanded",l),Jo&&Ji(),_&&Ka(Xt("#settings-toggle"))}function Pu(){let l=Xt("#data-dialog");l.open&&(l.classList.add("closing"),setTimeout(()=>{l.classList.remove("closing"),l.close(),Ji()},190))}function el(l){Bn&&(l!=="directory"&&(Xt("#panel").classList.add("closed"),Xt("#search").blur(),Ji()),l!=="detail"&&ea(!1),l!=="settings"&&tl(!1),l!=="data"&&Pu())}let z1='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';function xp(l,g,{cat:_="",sub:b="",hero:w=null,featured:L=!1}={}){el("detail");let N=Xt("#card"),W=N.classList.contains("show");N.replaceChildren(),N.classList.toggle("featured",L);let H=we("div","card-head"),D=we("div","card-content"+(W?" swap":"")),Z=we("button","close icon-btn");Z.innerHTML=z1,Z.setAttribute("aria-label","\u5173\u95ED\u5730\u70B9\u8BE6\u60C5"),Z.onclick=()=>ea();let X=we("h2","",l);X.tabIndex=-1,H.append(we("span","tag"+(_?" c-"+_:""),g),X),b&&H.append(we("p","sub",b)),D.tabIndex=0,D.setAttribute("role","region"),D.setAttribute("aria-label","\u5730\u70B9\u8BE6\u7EC6\u5185\u5BB9");let k=document.activeElement,j=k===Qa||N.contains(k),K=we("div","sheet-grip");return K.setAttribute("aria-hidden","true"),w&&N.append(w),N.append(Z,H,D,K),W||Xa(N),Ji(),requestAnimationFrame(Ji),(j||ja())&&Ka(X),D}let{open:yp,close:k1}=i1({reducedMotion:ho,onToggle:()=>Ji(),focusLost:ja,restoreFocus:sc,fallbackFocus:()=>Xt("#card .card-head h2")}),_p={temple:"\u5BFA\u9662",sight:"\u666F\u70B9",nature:"\u5C71\u6C34\u666F\u89C2",village:"\u6751\u843D\u5730\u540D",service:"\u516C\u5171\u670D\u52A1",transport:"\u4EA4\u901A",hotel:"\u4F4F\u5BBF"},H1="17356648281",vp="173 5664 8281";function Mp(l){let g=we("details","more");return g.append(we("summary","",l)),g}function V1(l,g,_){let b=we("button","btn "+l);return b.type="button",b.innerHTML=g,b.append(_),b}let G1='<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>',W1='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',X1='<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>';function bp(l){let g=e.routes?.find(H=>H.id==="juzhilin-halfday"),_=ii?.canResume?ii.active:null,b=l.querySelector(".route-teaser"),w=_?"resume:"+_.id:g?"start":"";if((b?.dataset.kind||"")===w)return;if(!w){b?.remove();return}let L=we("button","route-teaser"),N=we("span","");L.type="button",L.dataset.kind=w,L.innerHTML=G1,_?(N.append(we("b","","\u7EE7\u7EED\u8DEF\u7EBF\u9884\u6F14"),we("small","",_.short+" \xB7 \u4ECE\u521A\u624D\u6682\u505C\u7684\u4F4D\u7F6E\u7EE7\u7EED")),L.onclick=()=>ii.canResume&&ii.active===_?ii.startPreview():ii.open(_.id)):(N.append(we("b","","\u4ECE\u8FD9\u91CC\u51FA\u53D1 \xB7 "+g.short),we("small","",`${g.duration} \xB7 \u8089\u8EAB\u5B9D\u6BBF \u2192 \u5316\u57CE\u5BFA \u2192 \u7F06\u8F66\u4E0A\u767E\u5C81\u5BAB \xB7 \u770B\u8DEF\u7EBF`)),L.onclick=()=>ii?.open(g.id)),L.append(N);let W=l.querySelector(".card-summary");if(b){let H=document.activeElement===b;b.replaceWith(L),H&&L.focus({preventScroll:!0})}else W?W.after(L):l.append(L)}function q1(){let l=Xt("#card");l.classList.contains("show")&&l.classList.contains("featured")&&bp(l.querySelector(".card-content"))}function go(l,g){gp(),ic(),Zi=l,l.el&&l.el.classList.add("selected");let _=++Ja,b=()=>{let N=null;if(l.featured){N=we("div","card-hero");let k=[["jzl-1",640],["jzl-2",541],["jzl-5",720],["jzl-6",540],["jzl-3",540],["jzl-4",640]],j=k.map(([K])=>{let lt=`media/juzhilin/${K}.jpg`;return window.__JIUHUA_MEDIA__?.[lt]||lt});for(let[K,lt]of j.entries()){let mt=we("a");mt.href=lt,mt.target="_blank",mt.rel="noopener",mt.onclick=dt=>{dt.preventDefault(),yp(j,K,void 0,void 0,mt)};let Bt=we("img");Bt.width=960,Bt.height=k[K][1],Bt.src=lt,Bt.alt="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",Bt.loading="lazy",mt.append(Bt),N.append(mt)}}let W=[...l.photos||[],...l.viewing?.photos||[]];if(W.length){N=we("div","card-hero");let k=W,j=k.map(K=>window.__JIUHUA_MEDIA__?.[K.src]||K.src);for(let[K,lt]of k.entries()){let mt=we("a");mt.href=j[K],mt.setAttribute("aria-label",lt.alt+"\uFF0C\u70B9\u5F00\u653E\u5927"),mt.onclick=Yt=>{Yt.preventDefault(),yp(j,K,l.n,k,mt)};let Bt=we("img"),dt=window.__JIUHUA_MEDIA__,qt=lt.thumb&&(dt?dt[lt.thumb]:lt.thumb);Bt.src=qt||j[K],Bt.width=lt.width,Bt.height=lt.height,Bt.alt=lt.alt,Bt.loading="lazy",mt.append(Bt),lt.takenAt&&mt.append(we("span","photo-date",lt.takenAt.slice(0,4)+"\u5E74\u5B9E\u62CD \xB7 \u70B9\u5F00\u653E\u5927")),N.append(mt)}}let H=xp(l.displayName||(l.featured?l.shortName:l.n),l.featured?"\u7CBE\u9009\u6C11\u5BBF \xB7 \u5B9E\u62CD\u5EFA\u6A21":_p[l.category]||"\u5730\u70B9",{cat:l.category,hero:N,featured:!!l.featured}),D=we("div","chips");(l.address||l.zone)&&D.append(we("span","",l.address||l.zone)),l.featured&&D.append(we("span","","\u4E1A\u4E3B\u5B9E\u62CD \xB7 \u4E09\u7EF4\u5EFA\u6A21")),D.append(we("span","",`\u6D77\u62D4\u7EA6 ${Math.round(p(f(l.x,l.z)))} m`)),l.halls?.length&&D.append(we("span","",`\u6BBF\u5802 ${l.halls.length} \u5904`)),l.transit?.length&&D.append(we("span","","\u666F\u533A\u4EA4\u901A\u7AD9\u70B9"));let Z=we("div","card-summary");if(Z.append(D),H.append(Z),l.featured&&bp(H),l.featured&&H.append(we("p","lead","\u4E09\u5C42\u9000\u53F0\u7684\u5C71\u5730\u6C11\u5BBF\uFF1A\u5C4B\u9876\u9732\u53F0\u8FDC\u773A\u4E5D\u534E\u8BF8\u5CF0\uFF0C\u4E8C\u5C42\u6728\u5E73\u53F0\u4E0E\u7F57\u6C49\u677E\u5C0F\u9662\uFF0C\u95E8\u524D\u505C\u8F66\u573A\u5E26\u5145\u7535\u6869\uFF0C\u6321\u5899\u4E0A\u65B9\u662F\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u3002")),l.highlight){let k=we("p","highlight");k.append(we("b","","\u770B\u70B9"),l.highlight),H.append(k)}if(l.note&&H.append(we("p","lead",l.note)),l.story?.length){let k=we("div","story-box");k.append(we("h4","",l.story.some(j=>j.kind==="\u5730\u8C8C")?"\u5730\u8C8C\u770B\u70B9":"\u6587\u5316\u770B\u70B9"));for(let j of l.story){let K=we("p","story");K.append(zd(j.kind),j.text),k.append(K)}H.append(k)}else l.architecture&&H.append(we("p","",l.architecture));if(l.transit?.length){let k=we("div","transit");for(let j of l.transit)k.append(we("p","",`${j.route}${j.stop&&j.route!==j.stop?`\uFF08${j.stop}\u7AD9\uFF09`:""}\uFF1A${j.hours}`)),j.order&&k.append(we("small","",j.order)),j.phone&&k.append(we("small","",`\u54A8\u8BE2 ${j.phone}`));k.append(we("small","",`\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6 \xB7 \u4E5D\u534E\u5C71\u98CE\u666F\u533A\u5B98\u7F51 ${e.transit?.retrieved||""} \u67E5\u8BE2`)),H.append(k)}let X=Mp(l.featured?"\u5EFA\u6A21\u8BF4\u660E":l.photos?.length?"\u8D44\u6599\u4E0E\u7167\u7247\u51FA\u5904":"\u8D44\u6599\u4E0E\u4F9D\u636E");if(l.storySources?.length){let k=Au({sources:l.storySources});k.prepend(we("span","","\u6587\u5B57\u51FA\u5904")),X.append(k)}if(l.halls?.length&&X.append(we("p","",`\u5BFA\u5185\u6BBF\u5802 ${l.halls.length} \u5904\uFF1A${l.halls.slice(0,8).map(k=>k.n).join("\u3001")}${l.halls.length>8?"\u7B49":""}\uFF1B\u9760\u8FD1\u65F6\u663E\u793A\u4E3A\u5C0F\u6807\u6CE8\u3002`)),l.photos?.length){let k=we("div","photo-credits");k.append(we("h4","",`\u5B9E\u62CD\u7167\u7247 \xB7 ${l.photos.length} \u5F20`));for(let j of l.photos)k.append(we("p","",j.alt),kd(j));X.append(k)}for(let k of[`\u5B9A\u4F4D\uFF1A${C1(l)}`,l.story?.length&&l.architecture,l.modelNote,l.positionNote,l.viewing?.source,l.aliases?.length&&!l.featured&&"\u5176\u4ED6\u540D\u79F0\uFF1A"+l.aliases.slice(0,4).join("\u3001"),l.category==="village"&&l.addressCount&&`\u7EA6 ${l.addressCount} \u4E2A\u516C\u5F00\u5730\u5740\u542B\u6B64\u5730\u540D\u3002`,l.quality?.startsWith("legacy")&&"\u6B64\u70B9\u6CBF\u7528\u539F\u7248\u5BFC\u89C8\u4F4D\u7F6E\uFF0C\u5C1A\u672A\u83B7\u5F97\u72EC\u7ACB\u5750\u6807\u8BC1\u636E\uFF1B\u865A\u7EBF\u6807\u6CE8\u8868\u793A\u5F85\u6838\u3002"])k&&X.append(we("p","",k));if(X.append(we("p","coords",`${l.lon?.toFixed(6)??""}\xB0E \xB7 ${l.lat?.toFixed(6)??""}\xB0N`),Au(l)),H.append(X),l.featured){let k=we("div","card-actions"),j=we("a","btn accent");j.href="tel:"+H1,j.innerHTML=X1,j.append(we("span","full","\u81F4\u7535 "+vp),we("span","short","\u81F4\u7535\u6C11\u5BBF")),j.setAttribute("aria-label","\u81F4\u7535\u5C45\u4E4B\u6797\u6C11\u5BBF "+vp),k.append(j),Z.append(k)}};if(Bn&&(Xt("#panel").classList.add("closed"),Ji()),Li(".place-item").forEach(N=>N.classList.toggle("selected",N.dataset.name===l.n)),!g){ii?.stopPreview(),_i.cancel(),b();return}let w=Xt("#card");w.classList.contains("show")&&Wo(w,440),pp(),Eu();let L=l.featured?Su():mp(l);Xt("#flight-hint .fh-name").textContent=l.displayName||(l.featured?l.shortName:l.n),Ws(L,dp(L),()=>{if(_!==Ja||Zi!==l){Ji();return}w.classList.add("arrive"),b(),clearTimeout(w._arrive),w._arrive=setTimeout(()=>w.classList.remove("arrive"),1600)},150)}function Y1(l){let g=fm(l,op);if(g){go(g,!1);return}gp(),ii?.stopPreview(),_i.cancel(),Ja++,ic();let _=l.positionQuality==="ml_roofprint",b=xp(l.name||l.precinct||l.templeGuess||"\u5BFA\u9662\u5EFA\u7B51","\u5BFA\u9662\u5EFA\u7B51",{cat:"temple",sub:l.precinct?`${l.precinct} \u5BFA\u9662\u8303\u56F4\u5185`:""}),w=we("div","chips");w.append(we("span","",`\u5360\u5730\u7EA6 ${Math.round(l.area)} m\xB2`),we("span","",`${l.levels||"-"} \u5C42`),we("span","",`\u5899\u9AD8 ${l.wallHeight.toFixed(1)} m`)),b.append(w);let L=Mp("\u5916\u89C2\u4E0E\u6570\u636E\u4F9D\u636E");L.append(we("p","",_?"\u5E73\u9762\u8F6E\u5ED3\u6765\u81EA\u5F71\u50CF\u8BC6\u522B\uFF0C\u53EF\u80FD\u5305\u542B\u8BC6\u522B\u8BEF\u5DEE\u3002":"\u5E73\u9762\u5F62\u72B6\u4E0E\u671D\u5411\u6765\u81EA\u5730\u56FE\u8BB0\u5F55\u3002")),l.styleRule&&L.append(we("p","",`\u5916\u89C2\u4F9D\u636E\uFF08${{observed:"\u7167\u7247\u89C2\u5BDF",documented:"\u6587\u732E\u8BB0\u8F7D",inferred:"\u63A8\u65AD",secondary:"\u4E8C\u624B\u8D44\u6599"}[l.styleCertainty]||l.styleCertainty||"\u63A8\u65AD"}\uFF09\uFF1A${l.styleRule}\u3002\u9010\u680B\u697C\u5C42\u4E0E\u95E8\u7A97\u672A\u7ECF\u5B9E\u6D4B\u3002`)),L.append(Au({sources:[{name:"\u67E5\u770B\u5EFA\u7B51\u6570\u636E\u6765\u6E90",url:l.source}]})),b.append(L);let N=we("div","card-actions"),W=V1("ghost",W1,"\u73AF\u770B\u8FD9\u680B\u5EFA\u7B51");W.onclick=()=>{pp(),Ws(cr(...l.center,Math.max(70,l.width*3),bu()+70,66)),Eu()},N.append(W),b.append(N)}let Sp=new kh,Ep=new xe;function $1(l){if(_i.active||!Kt.visible)return;Ep.set(l.clientX/innerWidth*2-1,-l.clientY/innerHeight*2+1),Sp.setFromCamera(Ep,he);let g=Sp.intersectObjects(kn,!0)[0],_=g&&um(g.object,w1,op);if(_){go(_,!1);return}let b=g&&dm(g.object,g.faceIndex,e.buildings,cp);b?.style==="temple"?Y1(b):Bn&&ea()}let wp=l=>Zl==="all"||(R1[Zl]||[Zl]).includes(l.category);function Z1(l,g=Zo){return wp(l)&&lp.score(l,g)>=0}function oc(l){let g=Xt("#place-list");g.classList.toggle("animate",!!l),g.replaceChildren();let _=lp.search(Zo,{accept:w=>wp(w)&&(Yr(Zo)?!0:w.searchable||w===lr)});Xt("#list-summary").textContent=`${_.length} \u4E2A\u7ED3\u679C \xB7 \u53EF\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u516C\u5171\u8BBE\u65BD\u4E0E\u5C45\u4E4B\u6797`;let b=_.slice(0,Zo?400:220);b.forEach((w,L)=>{let N=we("button","place-item"+(w===lr?" featured":"")+(w===Zi?" selected":""));l&&(N.style.animationDelay=Math.min(L,14)*16+"ms"),N.dataset.name=w.n,N.dataset.placeId=w.placeId,N.type="button",N.append(we("span","pi-icon c-"+w.category,w===lr?"\u5BBF":A1[w.category]||"\xB7"));let W=we("span","pi-text");W.append(we("strong","",w.displayName||(w===lr?w.shortName:w.n)),we("small",mu(w)?"estimate":"",w===lr?`\u7CBE\u9009\u6C11\u5BBF \xB7 ${w.address}`:[_p[w.category],w.highlight||(w.viewing?`\u53EF\u8FDC\u773A${w.viewing.name}`:w.zone)].filter(Boolean).join(" \xB7 ")+(mu(w)?" \xB7 \u4F4D\u7F6E\u5F85\u6838":""))),N.append(W),N.onclick=()=>go(w,!0),g.append(N)}),_.length>b.length&&g.append(we("p","empty",`\u53E6\u6709 ${_.length-b.length} \u4E2A\u70B9\u4F4D\u672A\u5217\u51FA\uFF0C\u8BF7\u8F93\u5165\u540D\u79F0\u3001\u95E8\u724C\u6216\u6751\u540D\u7F29\u5C0F\u8303\u56F4\u3002`)),_.length||g.append(we("p","empty","\u6CA1\u6709\u5339\u914D\u7684\u5730\u70B9\u3002\u53EF\u4EE5\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u6751\u540D\u6216\u8F66\u7AD9\u3001\u516C\u5395\u3001\u505C\u8F66\u573A\uFF0C\u4F8B\u5982\u201C\u5316\u57CE\u5BFA\u201D\u201C\u51E4\u51F0\u677E\u201D\u201C\u8F66\u7AD9\u201D\u3002"))}let J1=om(Xt("#search"),l=>{Zo=l,pt=!0,oc()}),j1=()=>J1.flush();Li("[data-category]").forEach(l=>l.onclick=()=>{j1(),Zl=l.dataset.category,Li("[data-category]").forEach(g=>g.classList.toggle("active",g===l)),oc(!0)}),oc();function Tp(){B1(Xt(".panel-tabs"),Xt(".panel-tabs .active"),"--tab-x","--tab-w")}function ac(l){let g=Xt(".panel-tabs .active")?.dataset.tab;Li(".panel-tabs [data-tab]").forEach(_=>{let b=_.dataset.tab===l;_.classList.toggle("active",b),_.setAttribute("aria-selected",b),_.tabIndex=b?0:-1}),Xt("#tab-routes").hidden=l!=="routes",Xt("#tab-places").hidden=l!=="places",Xt("#tab-guide").hidden=l!=="guide",l==="places"&&g!=="places"&&oc(!0),Tp()}function nl(l){let g=Xt("#panel"),_=document.activeElement;g.classList.contains("closed")&&!g.contains(_)&&(Cu=_!==document.body?_:null),ii?.stopPreview(),!Bn&&(Xt("#card").classList.contains("show")||_i.destination?.onDone)&&ea(!1),_i.cancel(),l&&ac(l),el("directory"),g.classList.remove("closed"),sl(),requestAnimationFrame(Tp);let b=Xt(".tab-pane:not([hidden])");Ka(b?.id==="tab-places"?Xt("#search"):b?.id==="tab-routes"&&!Xt("#route-detail").hidden?Xt("#route-detail"):Xt('.panel-tabs [aria-selected="true"]'))}Li(".panel-tabs [data-tab]").forEach(l=>l.onclick=()=>ac(l.dataset.tab)),ac("routes"),Zg(e,Xt("#guide")),Xt(".panel-tabs").addEventListener("keydown",l=>{let g=Li(".panel-tabs [data-tab]"),_=g.indexOf(document.activeElement),b={ArrowLeft:_-1,ArrowRight:_+1,Home:0,End:g.length-1}[l.key];if(_<0||b===void 0)return;l.preventDefault();let w=g[(b+g.length)%g.length];ac(w.dataset.tab),w.focus()});function Ap(){let l=Xt("#panel"),g=l.contains(document.activeElement);return l.classList.add("closed"),Xt("#search").blur(),sl(),g}function Lu(l){(l||ja())&&sc(Cu,Xt("#route-hud .rh-list"),Xt("#seal")),Cu=null}Xt("#panel-close").onclick=()=>{let l=ii?.active&&!ii.canResume&&!Xt("#tab-routes").hidden,g=Ap();l&&(ii.close(),Qo("town")),Lu(g)},Xt("#panel-open").onclick=()=>nl("places"),Xt("#routes-open").onclick=()=>nl("routes"),Xt("#guide-open").onclick=()=>nl("guide"),Bn&&Xt("#panel").classList.add("closed"),Xt("#settings-toggle").onclick=()=>{let l=Xt("#settings").classList.contains("collapsed");l&&el("settings"),tl(l)},tl(!1),hp=a1(Xt("#lens-ring"),{reducedMotion:ho,onSelect(l,g){l==="juzhilin"&&g!=="scroll"?go(lr,!0):Qo(l)}});let zr=Xt(".seal-dock"),lc=Xt("#seal");function Rp(){let l=Li(".petal"),g=l.length,_=Math.min(138,innerWidth/2-40);l.forEach((b,w)=>{let L=(172-w*164/(g-1))*Math.PI/180;b.style.setProperty("--x",`${(Math.cos(L)*_).toFixed(1)}px`),b.style.setProperty("--y",`${(-Math.sin(L)*150-22).toFixed(1)}px`)})}Rp(),addEventListener("resize",Rp);function il(l){zr.classList.toggle("open",l),document.body.classList.toggle("seal-open",l),lc.setAttribute("aria-expanded",String(l)),lc.setAttribute("aria-label",l?"\u6536\u8D77\u5BFC\u89C8\u83DC\u5355":"\u6253\u5F00\u5BFC\u89C8\u83DC\u5355\uFF1A\u627E\u5730\u70B9\u3001\u63A8\u8350\u8DEF\u7EBF\u3001\u5C45\u4E4B\u6797\u3001\u6E38\u89C8\u987B\u77E5"),l&&!zr.classList.contains("seen")&&(zr.classList.add("seen"),Wa.set("sealSeen","1")),Xt("#petals").inert=!l,l&&requestAnimationFrame(()=>{zr.classList.contains("open")&&Xt(".petal")?.focus({preventScroll:!0})})}Wa.get("sealSeen")&&zr.classList.add("seen"),Xt("#petals").inert=!0,lc.onclick=()=>il(!zr.classList.contains("open")),Xt(".seal-scrim").onclick=()=>il(!1),Li(".petal").forEach(l=>l.addEventListener("click",()=>il(!1))),addEventListener("keydown",l=>{l.key==="Escape"&&zr.classList.contains("open")&&(l.preventDefault(),l.stopImmediatePropagation(),il(!1),lc.focus({preventScroll:!0}))},!0),Me.addEventListener("gesturestart",()=>{zr.classList.contains("open")&&il(!1)});function K1(l,g,_){let b=_*_*(3-2*_),w=l.target.clone().lerp(g.target,b),L=new zi().setFromVector3(l.pos.clone().sub(l.target)),N=new zi().setFromVector3(g.pos.clone().sub(g.target)),W=N.theta-L.theta;N.theta=L.theta+Math.atan2(Math.sin(W),Math.cos(W));let H=Math.min(.6,l.target.distanceTo(g.target)/(L.radius+N.radius)*.5),D=(X,k)=>X+(k-X)*b,Z=new V().setFromSpherical(new zi(D(L.radius,N.radius)*(1+H*Math.sin(b*Math.PI)),D(L.phi,N.phi),D(L.theta,N.theta)));return{target:w,pos:w.clone().add(Z)}}hr=o1(Xt("#ruler"),{reducedMotion:ho,onScrubStart(l){ii?.stopPreview(),_i.cancel(),Me.dispatchEvent({type:"gesturestart"}),Me.stopMotion?.(),Ms={poses:l.map(g=>Tu(g.view)),goal:null}},onScrub(l){if(!Ms)return;let g=oi(Math.floor(l),0,Ms.poses.length-2);Ms.goal=K1(Ms.poses[g],Ms.poses[g+1],oi(l-g,0,1))},onCommit(l){Ms=null,Qo(l,650)},onCancel(){Ms=null,Me.stopMotion?.()},onSelect(l){l==="juzhilin"?go(lr,!0):Qo(l)}}),xu.push((l,g)=>{let _=Ms?.goal;if(!_)return;let b=ho?1:1-Math.pow(.78,g/16.7);he.position.lerp(_.pos,b),Me.target.lerp(_.target,b)}),addEventListener("blur",()=>hr.cancel()),document.addEventListener("visibilitychange",()=>{document.hidden&&hr.cancel()}),hr.setStops(["town","juzhilin","baisui","tiantai"].map(l=>{let g=Tu(l),_=Xt(`.ruler-stop[data-view="${l}"]`);return{view:l,name:_.textContent,alt:p(g.target.y/Ct.scale.y)}}));function Q1(){let l=innerWidth,g=innerHeight,_=Xt("#panel"),b=Xt("#card"),w=!_.classList.contains("closed"),L=Xt("#route-hud"),N=Xt("#ruler"),W=N,H=document.body.classList.contains("map-chrome-hidden")?0:Bn?Xt("#lens-ring").getBoundingClientRect().bottom:0,D=g,Z=0,X=l,k=!!W?.offsetWidth&&getComputedStyle(W).visibility!=="hidden";if(Bn)w?_.offsetWidth>l*.6?D=_.offsetTop:X=_.offsetLeft:l>g&&k&&(X=N.offsetLeft-8);else{Z=Cp(b.classList.contains("show")?b:w?_:null),k&&(X=N.offsetLeft-12);let j=Xt(".map-meta");j.offsetHeight&&(D=Math.min(g,j.offsetTop-8))}return!L.hidden&&L.offsetParent&&(H=Math.max(H,L.getBoundingClientRect().bottom)),{left:Z,top:H,right:X,bottom:D,shiftX:Hr.x,shiftY:Hr.y}}let tx="#lens-ring,#ruler,.ruler-alt,.stamp-tools,.tool-layers,.seal-dock,.map-meta>*,#route-hud,#flight-hint,.settings-wrap";function ex(){let l=[];for(let g of Li(tx)){if(!g.offsetWidth||g.closest(".is-hidden")||getComputedStyle(g).visibility==="hidden")continue;let _=g.getBoundingClientRect();l.push([_.left,_.top,_.right,_.bottom])}return l}ii=qg({routes:e.routes||[],scene:vt,world:Ct,camera:he,controls:Me,hAt:f,realH:p,fly:Ws,pose:cr,openPanel:nl,isMobile:()=>Bn,visibleRect:Q1,covers:ex,onFrame:l=>xu.push(l),cancelFlight:()=>{_i.destination?.onDone||_i.cancel()},onPlaybackChange:()=>{ur=null,Jo&&Ji(),q1()},closeSheetsForRoute:()=>{let l=document.activeElement,g=Bn&&!Xt("#panel").classList.contains("closed")&&Xt("#panel").contains(l)||Xt("#card").classList.contains("show")&&Xt("#card").contains(l);ea(!1),Bn&&Xt("#panel").classList.add("closed"),sl(),g&&Ka(Xt("#route-hud .rh-play"))}}),Xt("#route-hud .rh-close").onclick=()=>{let l=Xt("#route-hud").contains(document.activeElement),g=Xt("#card").classList.contains("show"),_=!!_i.destination?.onDone;ii.close(),g||_?Is={...wu(),view:"town"}:Qo("town"),(l||ja())&&sc(g?Xt("#card .card-head h2"):null,_?Qa:null,!Bn&&!Xt("#panel").classList.contains("closed")?Xt("#route-list .route-card"):null,Xt("#seal"))},n1({compact:Hd,closePanel:()=>Lu(Ap())}),addEventListener("sheetchange",()=>Ji()),Xt("#layer-buildings").onchange=l=>Kt.visible=l.target.checked,Xt("#layer-trees").onchange=l=>{ip=l.target.checked,sp()},Xt("#layer-trails").onchange=l=>Rt.visible=l.target.checked,Xt("#height").oninput=l=>{Me.dispatchEvent({type:"gesturestart"});let g=Ct.scale.y;u=+l.target.value;let _=u/h;l.target.style.setProperty("--fill",(u-1)/.8*100+"%"),Ct.scale.y=_,Xt("#height-value").textContent=u===1?"\u771F\u5B9E\u6BD4\u4F8B \xD71.0":`\u5730\u5F62\u589E\u5F3A \xD7${u.toFixed(1)}`;let b=f(Me.target.x,Me.target.z)*(_-g);if(Me.target.y+=b,he.position.y+=b,Is){let w=f(Is.target.x,Is.target.z)*(_-g);Is.target.y+=w,Is.pos.y+=w}for(let w of ar)w.label&&(w.label.position.y=(w.top+5)*_);for(let w of Kl)w.label.position.y=(w.top+4)*_},Xt("#data-content").innerHTML=s1({W:n,D:s,stats:e.stats,transit:e.transit,places:ar});let cc=null;Xt("#guide-data")?.addEventListener("click",l=>{cc=l.currentTarget,el("data"),Xt("#data-dialog").showModal(),Ji()}),Xt("#data-close").onclick=Pu,Xt("#data-dialog").onclick=l=>{l.target===Xt("#data-dialog")&&Pu()},Xt("#data-dialog").addEventListener("close",()=>{Jo&&(cc?(nl("guide"),Ka(cc)):Ji(),cc=null)});let nx=43,kr={x:0,y:0},Hr={x:0,y:0};function Iu(){let l=innerWidth,g=innerHeight,{x:_,y:b}=kr,w=l+2*Math.abs(_),L=g+2*Math.abs(b);he.aspect=w/L,he.fov=Math.atan(Math.tan(nx*Math.PI/360)*L/g)*360/Math.PI,w>l+1||L>g+1?he.setViewOffset(w,L,_>0?2*_:0,b>0?2*b:0,l,g):he.clearViewOffset(),he.updateProjectionMatrix()}function Cp(l){return l&&l.offsetWidth?l.offsetLeft+l.offsetWidth+12:0}function Ji(){let l=innerWidth,g=innerHeight,_=Xt("#card"),b=Xt("#panel"),w=document.body,L=!b.classList.contains("closed"),N=_.classList.contains("show"),W=!Xt("#settings").classList.contains("collapsed"),H=!!_i.destination?.onDone,D=0,Z=0,X=Xt("#viewer").classList.contains("show"),k=L||N||H||!!ii?.active||Xt("#data-dialog").open||X,j=Bn?k||W:!!ii?.active;w.classList.toggle("panel-open",L),w.classList.toggle("card-open",N),w.classList.toggle("settings-open",W),w.classList.toggle("card-flight",H),w.classList.contains("map-chrome-hidden")!==j&&(w.classList.toggle("map-chrome-hidden",j),j&&l1.stop());for(let mt of Li(".map-chrome")){let Bt=Bn?mt.id==="settings"?k:j:j&&mt.matches("#ruler,#lens-ring");if(mt.inert!==(Bt||X)&&(mt.inert=Bt||X),mt.classList.contains("is-hidden")!==Bt){mt.classList.toggle("is-hidden",Bt),mt.setAttribute("aria-hidden",String(Bt)),mt.matches("button")&&(mt.disabled=Bt);for(let dt of mt.querySelectorAll("button"))dt.disabled=Bt}}for(let mt of Xt("#app").children){if(mt.id==="viewer"||mt.matches(".map-chrome,dialog"))continue;let Bt=X||mt.id==="panel"&&!Bn&&N;mt.inert!==Bt&&(mt.inert=Bt)}let K=Xt("#flight-hint"),lt=!ho&&H&&!!K.querySelector(".fh-name").textContent;if(lt&&!K.classList.contains("show")?Xa(K):!lt&&K.classList.contains("show")&&Wo(K,240),!Bn)D=-Cp(N?_:L||H?b:null)/2;else{let mt=N?_:L?b:null;if(mt&&mt.offsetWidth>l*.6){let Bt=Xt("#lens-ring"),dt=j?mt===_?8:0:Bt.offsetTop+Bt.offsetHeight;Z=Math.max(0,g/2-(dt+mt.offsetTop)/2)}else mt&&(D=Math.max(0,(l-mt.offsetLeft)/2))}Hr={x:D,y:Z},Jo||(kr={x:D,y:Z},Iu())}function sl(){pt=!0,xo(),M.setCeiling(C()),q(T);let l=innerWidth,g=innerHeight,_=Hd(),b=_!==Bn;b&&(Bn=_,_&&(Xt("#panel").classList.add("closed"),tl(!1)),x.shadowMap.enabled=Te.castShadow=I()),x.setSize(l,g),P.setSize(l,g);let w=!Bn&&!Xt("#panel").classList.contains("closed");document.body.classList.toggle("with-panel",w),Ji(),Iu(),tc(),b&&Zi&&Xt("#card").classList.contains("show")&&!_i.active&&Ws(Zi.featured?Su():mp(Zi),700)}function na(){let l=window.visualViewport,g=l?l.height:innerHeight,_=document.activeElement===Xt("#search"),b=Bn&&_&&l?Math.max(0,innerHeight-l.height-l.offsetTop):0;document.documentElement.style.setProperty("--visible-height",`${Math.round(g)}px`),document.documentElement.style.setProperty("--keyboard-inset",b>120?`${Math.round(b)}px`:"0px"),document.body.classList.toggle("keyboard-open",b>120)}window.visualViewport?.addEventListener("resize",na),window.visualViewport?.addEventListener("scroll",na),addEventListener("focusin",na),addEventListener("focusout",()=>requestAnimationFrame(na)),addEventListener("resize",na),na(),addEventListener("keydown",l=>{let g=Xt("#viewer");if(!g.hidden){l.key==="Escape"?k1():(l.key==="ArrowLeft"||l.key==="ArrowRight")&&g._go(l.key==="ArrowLeft"?-1:1);return}if(l.key==="Escape"&&!Xt("#data-dialog").open){let _=Xt("#panel"),b=Bn&&!_.classList.contains("closed"),w=_.contains(document.activeElement);ea(),el("detail"),Bn||tl(!1),b&&Lu(w)}}),addEventListener("resize",sl),sl();let rl=new V;function Pp(l,g=4,_=0){let b=he.position,w=l.label.position,L=_?1-_/Math.max(_*1.2,b.distanceTo(w)):1;for(let N=2;N<24&&N/24<L;N++){let W=N/24,H=b.x+(w.x-b.x)*W,D=b.z+(w.z-b.z)*W;if(!(Math.abs(H)>n/2||Math.abs(D)>s/2)&&f(H,D)*Ct.scale.y>b.y+(w.y-b.y)*W+g)return!0}return!1}let Lp="#lens-ring,#ruler,.ruler-alt,.stamp-tools,.tool-layers,.seal-dock,.map-meta,#route-hud,#flight-hint,#panel,#card,.settings-wrap";function ix(l){let g=0,_=0;for(let b=l;b;b=b.offsetParent)g+=b.offsetLeft,_+=b.offsetTop;return[g,_,g+l.offsetWidth,_+l.offsetHeight]}function sx(){let l=innerWidth,g=innerHeight,_=!Xt("#settings").classList.contains("collapsed");ct=!1,et=[],ht++;for(let b of Li(Lp)){if(!b.offsetWidth||b.closest(".is-hidden")||b.id==="panel"&&b.classList.contains("closed")||(b.id==="card"||b.id==="flight-hint")&&!b.classList.contains("show")||b.matches(".settings-wrap")&&!_||getComputedStyle(b).visibility==="hidden")continue;let w=ix(b);b.matches(".sheet")?(Bn?b.offsetWidth>l*.6?(w[0]=0,w[2]=l):(w[1]=0,w[2]=l):w[0]=w[1]=0,w[3]=g):(w[0]<16&&(w[0]=0),l-w[2]<16&&(w[2]=l),w[1]<16&&(w[1]=0),g-w[3]<16&&(w[3]=g)),(b.matches(".sheet")||Bn&&b.matches(".settings-wrap"))&&w.push(1),et.push(w)}}function xo(){ct=!0,xo.t||(pt=!0),clearTimeout(xo.t),xo.t=setTimeout(()=>{xo.t=0,ct=pt=!0},520)}{let l=new MutationObserver(xo),g=window.ResizeObserver&&new ResizeObserver(xo);l.observe(document.body,{attributes:!0,attributeFilter:["class"]});for(let _ of Li(Lp))l.observe(_,{attributes:!0,attributeFilter:["class","hidden"]}),g?.observe(_)}function rx(l,g){let _=l.pos;if(_&&_.ox===g.ox&&_.oy===g.oy&&_.len===g.len&&_.ang===g.ang)return;l.pos=g;let b=l.el.style;b.setProperty("--dx",g.ox+"px"),b.setProperty("--dy",g.oy+"px"),b.setProperty("--len",g.len+"px"),b.setProperty("--ang",g.ang+"deg")}let ox=l=>({ox:0,oy:-l.stem,len:l.stem,ang:-90});function ax(l,g=!1){$++;let _=!1;at.length=0;let b=Xt("#layer-labels").checked,w=[],L=innerWidth,N=innerHeight,W=he.position,H=ap??(Bn?28:60);b&&!l&&ct&&sx();let D=l||(b?et:[]),Z=D.filter(F=>F[4]),X=D.filter(F=>!F[4]),k=!Xt("#panel").classList.contains("closed")&&!Xt("#tab-places").hidden,j=document.body.classList.contains("route-on");for(let F of U1){let ot=F.label.position,Mt=Math.hypot(ot.x-W.x,ot.y-W.y,ot.z-W.z),st=F===Zi?2:F.tier||0,_t=b&&(!j||F===Zi)&&(Mt<F.limit||F===Zi||F.hall&&F.parent===Zi&&Mt<900)&&(F.road||F.hall||F.featured||F===Zi||!k||Z1(F,Zo)),ft=0,rt=0;if(_t){rl.copy(ot).project(he),ft=(rl.x+1)*L/2,rt=(1-rl.y)*N/2;let Lt=F.labelWidth/2,Ce=rt-F.labelHeight;if(rl.z>1||rl.z<0||(st?ft<4||ft>L-4||rt<4||rt>N-8:ft<Lt+4||ft>L-Lt-4||Ce<4||rt>N-18))_t=!1;else if(st){for(let Nt of st>1?Z:D)if(ft>Nt[0]&&ft<Nt[2]&&rt>Nt[1]&&rt<Nt[3]){_t=!1;break}}else for(let Nt of D)if(ft-Lt<Nt[2]&&ft+Lt>Nt[0]&&Ce<Nt[3]&&rt+4>Nt[1]){_t=!1;break}}if(_t&&!F.road&&!F.featured){let Lt=st?Pp(F,F.occ?0:10,150):Pp(F);Lt!==F.occ?(F.occN=(F.occN||0)+1,F.occ===void 0||F.occN>=2?(F.occ=Lt,F.occN=0):_=!0):F.occN=0,F.occ&&(_t=!1)}w.push({p:F,dist:Mt,x:ft,y:rt,v:_t,tier:st})}w.sort((F,ot)=>!!ot.p.featured-!!F.p.featured||(ot.p===Zi)-(F.p===Zi)||ot.tier-F.tier||F.p.p-ot.p.p||F.dist-ot.dist),Jl=0;let K=(F,ot)=>Math.max(0,Math.min(F[2],ot[2])-Math.max(F[0],ot[0]))*Math.max(0,Math.min(F[3],ot[3])-Math.max(F[1],ot[1])),lt=(F,ot,Mt)=>F>Mt[0]&&F<Mt[2]&&ot>Mt[1]&&ot<Mt[3],mt=(F,ot,Mt,st,_t)=>{let ft=0,rt=1,Lt=Mt-F,Ce=st-ot;for(let[Nt,ce]of[[-Lt,F-_t[0]],[Lt,_t[2]-F],[-Ce,ot-_t[1]],[Ce,_t[3]-ot]])if(Nt){let It=ce/Nt;if(Nt<0){if(It>rt)return!1;It>ft&&(ft=It)}else{if(It<ft)return!1;It<rt&&(rt=It)}}else if(ce<0)return!1;return rt-ft>.02},Bt=(F,ot)=>{let Mt=(st,_t,ft)=>(_t[0]-st[0])*(ft[1]-st[1])-(_t[1]-st[1])*(ft[0]-st[0]);return Mt(F[0],F[1],ot[0])*Mt(F[0],F[1],ot[1])<0&&Mt(ot[0],ot[1],F[0])*Mt(ot[0],ot[1],F[1])<0},dt=[],qt=[],Yt=w.filter(F=>F.v&&F.tier).map(F=>[F.x,F.y,F.p]),wt=0;for(let F of w){let ot=null;if(F.v){let Mt=F.p,st=Mt.labelWidth/2,_t=Mt.labelHeight-Mt.stem,ft=[F.x,F.y],rt=(Lt,Ce)=>{let Nt=[F.x+Lt-st,F.y+Ce-_t,F.x+Lt+st,F.y+Ce],ce=oi(F.x,Nt[0],Nt[2]),It=oi(F.y,Nt[1],Nt[3]),Wt=Math.hypot(ce-F.x,It-F.y);return{ox:Math.round(Lt*2)/2,oy:Math.round(Ce*2)/2,len:Wt<3?0:Math.round(Wt*2)/2,ang:Math.round(Math.atan2(It-F.y,ce-F.x)*180/Math.PI),r:Nt,t:[ce,It]}};if(F.tier){let Lt=[rt(0,-Mt.stem)],Ce=Mt.pos;Ce&&Lt.push(rt(Ce.ox,Ce.oy));let Nt=At=>{let zt=Math.max(0,2-At.r[0])+Math.min(0,L-2-At.r[2]),nt=Math.max(0,2-At.r[1])+Math.min(0,N-2-At.r[3]);return zt||nt?rt(At.ox+zt,At.oy+nt):null},ce=X.some(At=>lt(F.x,F.y,At)),It=ce?280:190,Wt=Mt.featured?7:4;for(let At of ce?[10,26,48,76,110,150,200,250]:[10,26,48,76,110,150])for(let zt=0;zt<12;zt++){let nt=(zt*30-90)*Math.PI/180,Vt=Math.cos(nt),pe=Math.sin(nt),se=Math.min(Math.abs(Vt)>.001?st/Math.abs(Vt):1e9,Math.abs(pe)>.001?_t/2/Math.abs(pe):1e9),Ne=rt(Vt*(At+se),pe*(At+se)+_t/2);Lt.push(Ne);let Ke=Nt(Ne);Ke&&Lt.push(Ke)}for(let At of X)if(!(Math.max(At[0]-F.x,F.x-At[2],At[1]-F.y,F.y-At[3])>40))for(let nt of[rt(0,At[3]+4+_t-F.y),rt(0,At[1]-4-F.y),rt(At[0]-4-st-F.x,_t/2),rt(At[2]+4+st-F.x,_t/2)]){Lt.push(nt);let Vt=Nt(nt);Vt&&Lt.push(Vt)}let _e=null,ve=1/0,J=null,Tt=1/0;for(let At of Lt){let zt=At.r;if(zt[0]<1||zt[2]>L-1||zt[1]<1||zt[3]>N-1||At.len>It)continue;let nt=.8*Math.max(0,At.len-Mt.stem);if(Ce){let Ne=Math.hypot(At.ox-Ce.ox,At.oy-Ce.oy);nt+=g?1.2*Ne+4*Math.max(0,Ne-70):Ne<2?-2:0}if(nt>=ve)continue;let Vt=[zt[0]-2,zt[1]-2,zt[2]+2,zt[3]+2],pe=0;for(let Ne of D)pe+=4*K(zt,Ne);for(let Ne of dt)pe+=4*K(Vt,Ne);for(let[Ne,Ke,en]of Yt)(en!==Mt?lt(Ne,Ke,[Vt[0]-3,Vt[1]-3,Vt[2]+3,Vt[3]+3]):At!==Lt[0]&&lt(Ne,Ke,[Vt[0]-Wt,Vt[1]-Wt,Vt[2]+Wt,Vt[3]+Wt]))&&(pe+=en===Mt?3e3:1500);for(let[Ne,Ke]of qt)mt(Ne[0],Ne[1],Ke[0],Ke[1],[zt[0]+3,zt[1]+3,zt[2]-3,zt[3]-3])&&(pe+=1200);if(F.tier<2&&pe||pe+nt>=ve)continue;if(At.len){let[Ne,Ke]=At.t;for(let en of dt)mt(F.x,F.y,Ne,Ke,[en[0]+3,en[1]+3,en[2]-3,en[3]-3])&&(nt+=1200);for(let en of qt)Bt([ft,At.t],en)&&(nt+=600);for(let en of X)!lt(F.x,F.y,en)&&mt(F.x,F.y,Ne,Ke,[en[0]-4,en[1]-4,en[2]+4,en[3]+4])&&(nt+=900)}let se=pe+nt;if(se<ve&&(ve=se,_e=At),!pe&&se<Tt&&(Tt=se,J=At),se<=0)break}ot=F.tier>1?_e||Lt[0]:J,ot?(dt.push([ot.r[0]-2,ot.r[1]-2,ot.r[2]+2,ot.r[3]+2]),ot.len&&qt.push([ft,ot.t]),Jl++):F.v=!1}else{let Lt=[F.x-st-2,F.y-Mt.labelHeight-2,F.x+st+2,F.y+4];wt>=H||dt.some(Ce=>K(Lt,Ce))||Yt.some(([Ce,Nt])=>lt(Ce,Nt,Lt))||qt.some(([Ce,Nt])=>mt(Ce[0],Ce[1],Nt[0],Nt[1],Lt))?F.v=!1:(dt.push(Lt),wt++,Jl++)}}rx(F.p,ot||ox(F.p)),F.v?(F.p.label.parent||vt.add(F.p.label),F.p.label.visible=!0,at.push(F.p.label)):F.p.label.parent&&vt.remove(F.p.label)}return _}function lx(){O1(),E.children=at.filter(g=>g.parent).concat(ii?.labelObjects||[],Br),P.render(E,he);let l=+jo.style.zIndex||0;for(let g of ii?.labelObjects||[])if(g.element.classList.contains("named")){let _=1e3+(+g.element.style.zIndex||0);g.element.style.zIndex=_,l=Math.max(l,_+1)}jo.style.zIndex=l,Ft++}let ol=0,Ip=0,Du=0,hc=!1,Vr=0,yo=0,al=0,Ds=[],ll=16.7,_o=0,Uu=0,Nu=!0,Ou=!0,Dp=0,Up=0,Np=0,Op=new Dn,Fp=new Dn,Bp=new V,zp=new _s;for(let l of["pointerdown","pointermove","wheel","keydown","input","change","click"])addEventListener(l,g=>{Du=performance.now(),l!=="pointermove"&&!Ko.contains(g.target)&&(ur=null),["keydown","input","change","click"].includes(l)&&(pt=!0)},{capture:!0,passive:!0});function uc(l){yo=l,Vr=performance.now()+3e3,Ds=[]}function fc(l,g){l=Math.max(0,Math.min(Vd,l));let _=ui,b=br;ui=l,br=g==="emergency",(l!==_||br!==b)&&rp()}function kp(l,g){if(l.action==="resolution-down"||l.action==="resolution-up")return q(!1,g),!0;if(l.action==="tier-down"){if(Nu=!1,ui>0)fc(yo===2&&ui>al?al:ui-1,"slow");else if(!br)fc(0,"emergency");else return!1;return Wa.set("autoTier",ui),!0}return!1}function cx(l,g){if(!(g-R<500)){if(Vr){if(g<Vr-2200||(Ds.push(Math.min(l,250)),g<Vr||Ds.length<12))return;let _=M.observe(Ds,g);if(ll=_.mean,_o=0,kp(_,g)){uc(yo===2&&ui>al?2:1);return}if(Vr=0,Ds=[],Uu=g+3e3,yo===1&&Nu&&_.fast&&M.limit===M.ceiling&&ui<Vd&&!br){Nu=!1,al=ui,fc(ui+1,"probe"),uc(2);return}yo===2&&_.mean>22&&fc(al,"probe-revert"),yo=0,Wa.set("autoTier",ui);return}if(ll=_o?ll+(Math.min(l,250)-ll)*.05:Math.min(l,250),_o++,Ds.push(Math.min(l,250)),Ds.length>240&&Ds.shift(),g>Uu&&_o>45){let _=M.observe(Ds,g);kp(_,g),_o=0,Ds=[],Uu=g+3e3}}}document.addEventListener("visibilitychange",()=>{document.hidden&&(ur=null),ol=0,hc=!1,Ds=[],_o=0,pt=!0,!document.hidden&&Vr&&uc(yo)});function Hp(l){if(requestAnimationFrame(Hp),document.hidden){ol=0;return}let g=ol?l-ol:16.7;ol=l;for(let Z of xu)Z(l,g);_i.update(l);let _=Me.update(),b=kr.x!==Hr.x||kr.y!==Hr.y;if(b){let Z=ho?1:1-Math.pow(.86,g/16.7);for(let X of["x","y"])kr[X]+=(Hr[X]-kr[X])*Z,Math.abs(kr[X]-Hr[X])<.4&&(kr[X]=Hr[X]);Iu()}let w=ir&&!Vr&&!_i.active&&!_&&!b&&!ii?.previewing&&l-Du>1500;if(w&&!pt&&!Ql&&l-Ip<(l-Du>8e3?98:48)){hc=!1;return}hc&&!w?cx(g,l):Vr||(Ds=[],_o=0),hc=!0,Ip=l,q(w,l),Np++;for(let Z of du){let X=ho?Z.phase:Z.kind==="funicular"?(Math.sin(l/16e3)*.5+.5)*.96+.02:(l/14e4+Z.phase)%1,k=Z.curve.getPoint(X);Z.g.position.copy(k),Z.kind==="cable"&&(Z.g.position.y-=5.5);let j=Z.curve.getTangent(X);Z.g.rotation.y=Math.atan2(-j.z,j.x)}let L=he.position.distanceTo(Me.target),N=Fr[ui];for(let Z of an)Z.visible=L<N.landmarkDist;for(let Z of pu)Z.update(L);for(let Z of $a)Z.trunk&&(Z.trunk.visible=L<N.trunkDist);for(let Z of Si)Z.visible=L<N.detailDist;if(uo){let Z=he.position.distanceTo(uo.position),X=oi(Z/160,1,26);uo.scale.setScalar(X),uo.rotation.y=l/1400;let k=lr;k?.label&&(k.label.position.y=(uo.userData.base+uo.userData.head*X)*Ct.scale.y+2*X)}he.updateMatrixWorld();let W=!Op.equals(he.matrixWorld)||!Fp.equals(he.projectionMatrix);W&&(Ou=!0);let H=pt||Ou&&l-Dp>=110;if(H){let Z=he.position.distanceTo(Bp)>Math.max(.02,he.position.distanceTo(Me.target)*4e-4)||zp.angleTo(he.quaternion)>4e-4;Bp.copy(he.position),zp.copy(he.quaternion),Ou=ax(null,Z)||Z,Dp=l}if(H||W&&l-Up>=110){Up=l;let Z=Me.target;Te.target.position.copy(Z),Te.position.set(Z.x-1200,Z.y+2100,Z.z-1300),Xt("#north-arrow").style.transform=`rotate(${-bu()}deg)`,hr&&!hr.dragging&&hr.setFromMap(p(f(Z.x,Z.z))),Xt("#scene-status").textContent=L<350?"\u5EFA\u7B51\u8FD1\u666F \xB7 \u7EC6\u90E8\u590D\u539F":L<2100?"\u4E5D\u534E\u5C71\u8857\u533A \xB7 \u62D6\u52A8\u73AF\u770B":kS.matches?"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u53CC\u6307\u7F29\u653E";let X=L*2*Math.tan(43*Math.PI/360)/innerHeight*80;Xt("#scale-line").textContent=X>1e3?`${(X/1e3).toFixed(1)} km`:`${Math.round(X/10)*10||5} m`}Dt(),x.render(vt,he);let D=ii?.updateLabels(l);(W||H||D||Ql)&&lx(),pt=Ql=!1,Op.copy(he.matrixWorld),Fp.copy(he.projectionMatrix),++T1===30&&console.info("Map verification",JSON.stringify(window.mapDiagnostics))}Jo=!0,rp(),uc(1),Xt("#loading").classList.add("done"),setTimeout(()=>{Xt("#loading").hidden=!0,document.body.classList.contains("map-chrome-hidden")||l1.start()},700),requestAnimationFrame(Hp),window.mapDiagnostics={version:e.version,buildings:e.stats.buildings,places:ar.length,businesses:e.stats.businesses,trees:ql.length,bamboo:hu.length,roads:e.roads.length,coordinateSystem:e.geo.crs,randomHouses:0,detailModel:"mapped footprints + area-rule facades; only \u5C45\u4E4B\u6797 named among businesses",signs:0,lanterns:ds.length,get drawCalls(){return x.info.render.calls},get frames(){return x.info.render.frame},get pixelRatio(){return x.getPixelRatio()},get quality(){return Fr[ui].name+(br?"-":"")},get tier(){return ui},get frameMs(){return Math.round(ll*10)/10},get triangles(){return x.info.render.triangles},get visibleLabels(){return Jl},get resolutionLimit(){return M.limit},get idleResolution(){return T},get spatialMode(){return pu.some(l=>l.near)?"near":"far"},get labelPasses(){return Ft},get labelSelections(){return $},get labelCovers(){return et.map(l=>l.map(Math.round))},get coverMeasures(){return ht},get animationUpdates(){return Np}}}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
