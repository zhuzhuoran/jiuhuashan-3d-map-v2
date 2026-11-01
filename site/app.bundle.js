var Zr=i=>String(i??"").normalize("NFKC").toLowerCase().replace(/[\s()（）·.,，。\-_/]+/g,""),um=[["toilet",["\u516C\u5171\u5395\u6240","\u516C\u5395","\u5395\u6240","\u536B\u751F\u95F4","\u6D17\u624B\u95F4","wc"],i=>i.k==="\u516C\u5171\u5395\u6240"],["cable",["\u7D22\u9053","\u7F06\u8F66"],i=>i.category==="transport"&&/索道|缆车/.test(i.n)||i.k==="cable-car"],["bus",["\u666F\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u7AD9","\u5BA2\u8FD0\u7AD9","\u5DF4\u58EB\u7AD9","\u4E58\u8F66\u5904","\u8F66\u7AD9"],i=>i.category==="transport"&&/bus/.test(i.k)],["visitor",["\u6E38\u5BA2\u670D\u52A1\u5206\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3","\u6E38\u5BA2\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u7AD9"],i=>i.k==="\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3"],["ticket",["\u552E\u7968\u5904","\u552E\u7968\u70B9","\u552E\u7968\u4EAD","\u7968\u52A1"],i=>/售票/.test([i.n,...i.aliases||[]].join(" "))],["parking",["\u505C\u8F66\u573A","\u505C\u8F66\u5904","\u505C\u8F66\u4F4D","\u505C\u8F66"],i=>i.category==="service"&&/停车场|car park/.test(i.k)],["temple",["\u5BFA\u5E99","\u5BFA\u9662"],i=>i.category==="temple"],["hotel",["\u4F4F\u5BBF","\u9152\u5E97","\u65C5\u9986","\u65C5\u5E97"],i=>i.category==="hotel"],["guesthouse",["\u6C11\u5BBF","\u5BA2\u6808"],i=>i.category==="hotel"&&/民宿|客栈/.test(i.n+(i.k||""))],["sight",["\u666F\u70B9","\u666F\u89C2"],i=>["sight","nature"].includes(i.category)],["nature",["\u81EA\u7136\u666F\u89C2","\u5C71\u6C34\u666F\u89C2","\u5C71\u6C34"],i=>i.category==="nature"],["village",["\u6751\u843D","\u6751\u5E84","\u5730\u540D","\u793E\u533A"],i=>i.category==="village"],["service",["\u516C\u5171\u8BBE\u65BD","\u516C\u5171\u670D\u52A1"],i=>["service","transport"].includes(i.category)],["transport",["\u4EA4\u901A","\u4EA4\u901A\u8BBE\u65BD"],i=>i.category==="transport"]],Bx=um.flatMap(([i,t])=>t.map(e=>({term:Zr(e),id:i}))).sort((i,t)=>t.term.length-i.term.length);function zx(i){let t=[];for(let e of String(i??"").normalize("NFKC").toLowerCase().trim().split(/\s+/)){let n=Zr(e),s="";for(;n;){let r=Bx.find(a=>n.startsWith(a.term));r?(s&&t.push({text:s}),s="",t.push({group:r.id}),n=n.slice(r.term.length)):(s+=n[0],n=n.slice(1))}s&&t.push({text:s})}return t}function hm(i){let t=new Set,e=[];for(let a of i){if(!a.n||!Number.isFinite(a.x)||!Number.isFinite(a.z))continue;let o=a.placeId||a.n;if(t.has(o))continue;t.add(o);let c=[a.n,a.displayName].filter(Boolean).map(Zr),u=[a.shortName,...a.aliases||[],a.viewing?.name].filter(Boolean).map(Zr),h=[...c,...u,a.address,a.zone,a.k].filter(Boolean).map(Zr),d=new Set(um.filter(([,,p])=>p(a)).map(([p])=>p));e.push({place:a,names:c,aliases:u,texts:h,groups:d})}let n=null,s=new Map;function r(a){let o=String(a??"");if(o===n||(n=o,s=new Map,o.length>200))return s;let c=Zr(a),u=zx(a);for(let h of e){let d=-1;if(!String(a??"").trim())d=0;else if(!c)d=-1;else if(h.names.includes(c))d=1e3;else if(h.aliases.includes(c))d=900;else if(u.length&&u.every(p=>p.group?h.groups.has(p.group):h.texts.some(m=>m.includes(p.text)))){let p=u.filter(m=>m.text);d=h.names.some(m=>m.startsWith(c))?800:h.names.some(m=>m.includes(c))?700:h.aliases.some(m=>m.includes(c))?600:p.some(m=>h.names.some(y=>y.includes(m.text)))?500:p.some(m=>h.aliases.some(y=>y.includes(m.text)))?400:200}s.set(h.place,d)}return s}return{score(a,o){return r(o).get(a)??-1},search(a,{accept:o=()=>!0}={}){let c=r(a);return e.filter(u=>c.get(u.place)>=0&&o(u.place)).sort((u,h)=>c.get(h.place)-c.get(u.place)||(h.place.featured?1:0)-(u.place.featured?1:0)||(u.place.p??99)-(h.place.p??99)||u.place.n.localeCompare(h.place.n,"zh-CN")).map(u=>u.place)}}}function fm(i,t,{delay:e=90}={}){let n=!1,s,r=()=>{clearTimeout(s),s=void 0},a=()=>{r(),n||t(i.value.trim())},o=h=>{r(),!(n||h?.isComposing)&&(s=setTimeout(a,e))},c=()=>{n=!0,r()},u=()=>{n=!1,o()};return i.addEventListener("input",o),i.addEventListener("compositionstart",c),i.addEventListener("compositionend",u),{flush:a,destroy(){r(),i.removeEventListener("input",o),i.removeEventListener("compositionstart",c),i.removeEventListener("compositionend",u)}}}function dm(i){let t=1/0,e=-1/0;for(let n=0;n<i.length;n++)i[n]<t&&(t=i[n]),i[n]>e&&(e=i[n]);return{min:t,max:e}}var pm={"\u516C\u5395\uFF08\u4E09\u89D2\u6D32\u8F66\u7AD9\u505C\u8F66\u573A\u65C1\uFF09":609946470,"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":609892484,"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":609980796,"\u516C\u5171\u5395\u6240(AH-CIZ-0666)":609909660},kx={"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":"facility:toilet-dongya","\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":"facility:toilet-huxingshan",\u864E\u5F62\u5C71\u8F66\u7AD9:"transport:huxingshan-station"},xl=i=>kx[i]||`place:${i}`,mm="\u4E1A\u4E3B\u6307\u8BA4 \xB7 \u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E";function gm(i){i.places.some(e=>e.n==="\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09")||i.places.push({n:"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09",shortName:"\u516C\u5395",category:"service",k:"\u516C\u5171\u5395\u6240",p:3,zone:"\u4E5D\u534E\u8857\uFF08\u9547\u533A\uFF09",x:-1424,z:-17,lon:117.8115+-1424/95950,lat:30.482- -17/110900,address:"\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1",quality:"owner_reported",src:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09",sources:[{name:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09\uFF0C\u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E",url:""}],sourceFamilies:["owner"],coordinateMethod:"\u6A21\u578B\u5E73\u9762\u5750\u6807\u6309\u9879\u76EE\u6295\u5F71\u6362\u7B97\u4E3A\u8FD1\u4F3C WGS84",modelQuality:"schematic",note:"\u8BBE\u65BD\u7531\u4E1A\u4E3B\u6307\u8BA4\uFF1B\u4F4D\u7F6E\u53CA\u5F53\u524D\u5F00\u653E\u72B6\u6001\u672A\u72EC\u7ACB\u6838\u5B9E\u3002",searchable:!0});let t=i.places.find(e=>e.n==="\u864E\u5F62\u5C71\u8F66\u7AD9");t&&(t.aliases=[...new Set([...t.aliases||[],"\u864E\u5F62\u5C71\u8F66\u7AD9\u552E\u7968\u5904","\u864E\u5F62\u5C71\u552E\u7968\u5904"])]);for(let e of i.places)e.placeId=xl(e.n);return i.places}function xm(i,t,e){for(let n=i;n;n=n.parent){if(n.userData?.placeId)return t.get(n.userData.placeId);if(n.userData?.landmark&&e.has(n.userData.landmark))return e.get(n.userData.landmark)}}function ym(i,t){if(i?.style==="temple")for(let e of[i.name,i.precinct,i.templeGuess]){let n=t.get(e);if(n?.category==="temple")return n}}function vm(i,t,e,n){for(let s=i;s;s=s.parent){if(s.userData?.buildingId)return n.get(s.userData.buildingId);let r=s.userData?.triangleIds?.[t];if(r!==void 0)return e[r]}}var Ho={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Vo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hx=0,_m=1,Vx=2;var ig=1,wd=2,Ir=3,oo=0,ts=1,pn=2;var io=0,Da=1,Mm=2,bm=3,Sm=4,Gx=5,Co=100,Wx=101,Xx=102,Em=103,wm=104,qx=200,Yx=201,$x=202,Zx=203,Nf=204,Of=205,Jx=206,jx=207,Kx=208,Qx=209,ty=210,ey=211,ny=212,iy=213,sy=214,ry=0,oy=1,ay=2,tu=3,ly=4,cy=5,uy=6,hy=7,Td=0,fy=1,dy=2,so=0,py=1,my=2,gy=3,Ad=4,xy=5,yy=6;var sg=300,Oa=301,Fa=302,Ff=303,Bf=304,qu=306,ao=1e3,js=1001,zf=1002,Ri=1003,Tm=1004;var tf=1005;var ms=1006,vy=1007;var Pl=1008;var ro=1009,_y=1010,My=1011,Rd=1012,rg=1013,eo=1014,no=1015,Ll=1016,og=1017,ag=1018,Lo=1020,by=1021,Ks=1023,Sy=1024,Ey=1025,Io=1026,Ba=1027,wy=1028,lg=1029,Ty=1030,cg=1031,ug=1033,ef=33776,nf=33777,sf=33778,rf=33779,Am=35840,Rm=35841,Cm=35842,Pm=35843,hg=36196,Lm=37492,Im=37496,Dm=37808,Um=37809,Nm=37810,Om=37811,Fm=37812,Bm=37813,zm=37814,km=37815,Hm=37816,Vm=37817,Gm=37818,Wm=37819,Xm=37820,qm=37821,of=36492,Ym=36494,$m=36495,Ay=36283,Zm=36284,Jm=36285,jm=36286;var eu=2300,nu=2301,af=2302,Km=2400,Qm=2401,t0=2402;var fg=3e3,Do=3001,Ry=3200,Cy=3201,Yu=0,Py=1,ks="",Fn="srgb",Ur="srgb-linear",Cd="display-p3",$u="display-p3-linear",iu="linear",oi="srgb",su="rec709",ru="p3";var fa=7680;var e0=519,Ly=512,Iy=513,Dy=514,dg=515,Uy=516,Ny=517,Oy=518,Fy=519,kf=35044;var n0="300 es",Hf=1035,Dr=2e3,ou=2001,pr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],i0=1234567,El=Math.PI/180,Il=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ki[i&255]+Ki[i>>8&255]+Ki[i>>16&255]+Ki[i>>24&255]+"-"+Ki[t&255]+Ki[t>>8&255]+"-"+Ki[t>>16&15|64]+Ki[t>>24&255]+"-"+Ki[e&63|128]+Ki[e>>8&255]+"-"+Ki[e>>16&255]+Ki[e>>24&255]+Ki[n&255]+Ki[n>>8&255]+Ki[n>>16&255]+Ki[n>>24&255]).toLowerCase()}function Ci(i,t,e){return Math.max(t,Math.min(e,i))}function Pd(i,t){return(i%t+t)%t}function By(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zy(i,t,e){return i!==t?(e-i)/(t-i):0}function wl(i,t,e){return(1-e)*i+e*t}function ky(i,t,e,n){return wl(i,t,1-Math.exp(-e*n))}function Hy(i,t=1){return t-Math.abs(Pd(i,t*2)-t)}function Vy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wy(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xy(i,t){return i+Math.random()*(t-i)}function qy(i){return i*(.5-Math.random())}function Yy(i){i!==void 0&&(i0=i);let t=i0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $y(i){return i*El}function Zy(i){return i*Il}function Vf(i){return(i&i-1)===0&&i!==0}function Jy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function au(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jy(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),u=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),p=a((t-n)/2),m=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*d,c*p,o*u);break;case"YZY":i.set(c*p,o*h,c*d,o*u);break;case"ZXZ":i.set(c*d,c*p,o*h,o*u);break;case"XZX":i.set(o*h,c*y,c*m,o*u);break;case"YXY":i.set(c*m,o*h,c*y,o*u);break;case"ZYZ":i.set(c*y,c*m,o*h,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Zu={DEG2RAD:El,RAD2DEG:Il,generateUUID:dr,clamp:Ci,euclideanModulo:Pd,mapLinear:By,inverseLerp:zy,lerp:wl,damp:ky,pingpong:Hy,smoothstep:Vy,smootherstep:Gy,randInt:Wy,randFloat:Xy,randFloatSpread:qy,seededRandom:Yy,degToRad:$y,radToDeg:Zy,isPowerOfTwo:Vf,ceilPowerOfTwo:Jy,floorPowerOfTwo:au,setQuaternionFromProperEuler:jy,normalize:Wn,denormalize:fr},xe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ci(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class i{constructor(t,e,n,s,r,a,o,c,u){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,u)}set(t,e,n,s,r,a,o,c,u){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],h=n[4],d=n[7],p=n[2],m=n[5],y=n[8],_=s[0],f=s[3],x=s[6],C=s[1],M=s[4],b=s[7],w=s[2],R=s[5],L=s[8];return r[0]=a*_+o*C+c*w,r[3]=a*f+o*M+c*R,r[6]=a*x+o*b+c*L,r[1]=u*_+h*C+d*w,r[4]=u*f+h*M+d*R,r[7]=u*x+h*b+d*L,r[2]=p*_+m*C+y*w,r[5]=p*f+m*M+y*R,r[8]=p*x+m*b+y*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],h=t[8];return e*a*h-e*o*u-n*r*h+n*o*c+s*r*u-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],h=t[8],d=h*a-o*u,p=o*c-h*r,m=u*r-a*c,y=e*d+n*p+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=d*_,t[1]=(s*u-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=p*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*c-u*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*o)+a+t,-s*u,s*c,-s*(-u*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lf.makeScale(t,e)),this}rotate(t){return this.premultiply(lf.makeRotation(-t)),this}translate(t,e){return this.premultiply(lf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lf=new Sn;function pg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lu(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ky(){let i=lu("canvas");return i.style.display="block",i}var s0={};function Tl(i){i in s0||(s0[i]=!0,console.warn(i))}var r0=new Sn().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),o0=new Sn().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wc={[Ur]:{transfer:iu,primaries:su,toReference:i=>i,fromReference:i=>i},[Fn]:{transfer:oi,primaries:su,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[$u]:{transfer:iu,primaries:ru,toReference:i=>i.applyMatrix3(o0),fromReference:i=>i.applyMatrix3(r0)},[Cd]:{transfer:oi,primaries:ru,toReference:i=>i.convertSRGBToLinear().applyMatrix3(o0),fromReference:i=>i.applyMatrix3(r0).convertLinearToSRGB()}},Qy=new Set([Ur,$u]),Xn={enabled:!0,_workingColorSpace:Ur,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Qy.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=wc[t].toReference,s=wc[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return wc[i].primaries},getTransfer:function(i){return i===ks?iu:wc[i].transfer}};function Ua(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cf(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var da,cu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{da===void 0&&(da=lu("canvas")),da.width=t.width,da.height=t.height;let n=da.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=da}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lu("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ua(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ua(e[n]/255)*255):e[n]=Ua(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tv=0,uu=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=dr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uf(s[a].image)):r.push(uf(s[a]))}else r=uf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ev=0,Ts=class i extends pr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=js,s=js,r=ms,a=Pl,o=Ks,c=ro,u=i.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=dr(),this.name="",this.source=new uu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Tl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Do?Fn:ks),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ao:t.x=t.x-Math.floor(t.x);break;case js:t.x=t.x<0?0:1;break;case zf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ao:t.y=t.y-Math.floor(t.y);break;case js:t.y=t.y<0?0:1;break;case zf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Tl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Fn?Do:fg}set encoding(t){Tl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Do?Fn:ks}};Ts.DEFAULT_IMAGE=null;Ts.DEFAULT_MAPPING=sg;Ts.DEFAULT_ANISOTROPY=1;var Bn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,u=c[0],h=c[4],d=c[8],p=c[1],m=c[5],y=c[9],_=c[2],f=c[6],x=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(y-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(y+f)<.1&&Math.abs(u+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(u+1)/2,b=(m+1)/2,w=(x+1)/2,R=(h+p)/4,L=(d+_)/4,q=(y+f)/4;return M>b&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=L/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=q/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=L/r,s=q/r),this.set(n,s,r,e),this}let C=Math.sqrt((f-y)*(f-y)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(C)<.001&&(C=1),this.x=(f-y)/C,this.y=(d-_)/C,this.z=(p-h)/C,this.w=Math.acos((u+m+x-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gf=class extends pr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Bn(0,0,t,e),this.scissorTest=!1,this.viewport=new Bn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Tl("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Do?Fn:ks),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ms,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ts(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new uu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nr=class extends Gf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},hu=class extends Ts{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wf=class extends Ts{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],u=n[s+1],h=n[s+2],d=n[s+3],p=r[a+0],m=r[a+1],y=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=u,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=y,t[e+3]=_;return}if(d!==_||c!==p||u!==m||h!==y){let f=1-o,x=c*p+u*m+h*y+d*_,C=x>=0?1:-1,M=1-x*x;if(M>Number.EPSILON){let w=Math.sqrt(M),R=Math.atan2(w,x*C);f=Math.sin(f*R)/w,o=Math.sin(o*R)/w}let b=o*C;if(c=c*f+p*b,u=u*f+m*b,h=h*f+y*b,d=d*f+_*b,f===1-o){let w=1/Math.sqrt(c*c+u*u+h*h+d*d);c*=w,u*=w,h*=w,d*=w}}t[e]=c,t[e+1]=u,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a],p=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+h*d+c*m-u*p,t[e+1]=c*y+h*p+u*d-o*m,t[e+2]=u*y+h*m+o*p-c*d,t[e+3]=h*y-o*d-c*p-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,u=o(n/2),h=o(s/2),d=o(r/2),p=c(n/2),m=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=p*h*d+u*m*y,this._y=u*m*d-p*h*y,this._z=u*h*y+p*m*d,this._w=u*h*d-p*m*y;break;case"YXZ":this._x=p*h*d+u*m*y,this._y=u*m*d-p*h*y,this._z=u*h*y-p*m*d,this._w=u*h*d+p*m*y;break;case"ZXY":this._x=p*h*d-u*m*y,this._y=u*m*d+p*h*y,this._z=u*h*y+p*m*d,this._w=u*h*d-p*m*y;break;case"ZYX":this._x=p*h*d-u*m*y,this._y=u*m*d+p*h*y,this._z=u*h*y-p*m*d,this._w=u*h*d+p*m*y;break;case"YZX":this._x=p*h*d+u*m*y,this._y=u*m*d+p*h*y,this._z=u*h*y-p*m*d,this._w=u*h*d-p*m*y;break;case"XZY":this._x=p*h*d-u*m*y,this._y=u*m*d-p*h*y,this._z=u*h*y+p*m*d,this._w=u*h*d+p*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],u=e[2],h=e[6],d=e[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ci(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,u=e._z,h=e._w;return this._x=n*h+a*o+s*u-r*c,this._y=s*h+a*c+r*o-n*u,this._z=r*h+a*u+n*c-s*o,this._w=a*h-n*o-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let u=Math.sqrt(c),h=Math.atan2(u,o),d=Math.sin((1-e)*h)/u,p=Math.sin(e*h)/u;return this._w=a*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(a0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(a0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,u=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+c*u+a*d-o*h,this.y=n+c*h+o*u-r*d,this.z=s+c*d+r*h-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hf.copy(this).projectOnVector(t),this.sub(hf)}reflect(t){return this.sub(hf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ci(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hf=new V,a0=new gs,es=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ys.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ys.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ys.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ys):Ys.fromBufferAttribute(r,a),Ys.applyMatrix4(t.matrixWorld),this.expandByPoint(Ys);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tc.copy(n.boundingBox)),Tc.applyMatrix4(t.matrixWorld),this.union(Tc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ys),Ys.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yl),Ac.subVectors(this.max,yl),pa.subVectors(t.a,yl),ma.subVectors(t.b,yl),ga.subVectors(t.c,yl),Jr.subVectors(ma,pa),jr.subVectors(ga,ma),Eo.subVectors(pa,ga);let e=[0,-Jr.z,Jr.y,0,-jr.z,jr.y,0,-Eo.z,Eo.y,Jr.z,0,-Jr.x,jr.z,0,-jr.x,Eo.z,0,-Eo.x,-Jr.y,Jr.x,0,-jr.y,jr.x,0,-Eo.y,Eo.x,0];return!ff(e,pa,ma,ga,Ac)||(e=[1,0,0,0,1,0,0,0,1],!ff(e,pa,ma,ga,Ac))?!1:(Rc.crossVectors(Jr,jr),e=[Rc.x,Rc.y,Rc.z],ff(e,pa,ma,ga,Ac))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ys).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ys).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ar=[new V,new V,new V,new V,new V,new V,new V,new V],Ys=new V,Tc=new es,pa=new V,ma=new V,ga=new V,Jr=new V,jr=new V,Eo=new V,yl=new V,Ac=new V,Rc=new V,wo=new V;function ff(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wo.fromArray(i,r);let o=s.x*Math.abs(wo.x)+s.y*Math.abs(wo.y)+s.z*Math.abs(wo.z),c=t.dot(wo),u=e.dot(wo),h=n.dot(wo);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>o)return!1}return!0}var nv=new es,vl=new V,df=new V,xs=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vl.subVectors(t,this.center);let e=vl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(df.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vl.copy(t.center).add(df)),this.expandByPoint(vl.copy(t.center).sub(df))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rr=new V,pf=new V,Cc=new V,Kr=new V,mf=new V,Pc=new V,gf=new V,Uo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rr.copy(this.origin).addScaledVector(this.direction,e),Rr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pf.copy(t).add(e).multiplyScalar(.5),Cc.copy(e).sub(t).normalize(),Kr.copy(this.origin).sub(pf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Cc),o=Kr.dot(this.direction),c=-Kr.dot(Cc),u=Kr.lengthSq(),h=Math.abs(1-a*a),d,p,m,y;if(h>0)if(d=a*c-o,p=a*o-c,y=r*h,d>=0)if(p>=-y)if(p<=y){let _=1/h;d*=_,p*=_,m=d*(d+a*p+2*o)+p*(a*d+p+2*c)+u}else p=r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+u;else p=-r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+u;else p<=-y?(d=Math.max(0,-(-a*r+o)),p=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+u):p<=y?(d=0,p=Math.min(Math.max(-r,-c),r),m=p*(p+2*c)+u):(d=Math.max(0,-(a*r+o)),p=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+p*(p+2*c)+u);else p=a>0?-r:r,d=Math.max(0,-(a*p+o)),m=-d*d+p*(p+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pf).addScaledVector(Cc,p),m}intersectSphere(t,e){Rr.subVectors(t.center,this.origin);let n=Rr.dot(this.direction),s=Rr.dot(Rr)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return u>=0?(n=(t.min.x-p.x)*u,s=(t.max.x-p.x)*u):(n=(t.max.x-p.x)*u,s=(t.min.x-p.x)*u),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rr)!==null}intersectTriangle(t,e,n,s,r){mf.subVectors(e,t),Pc.subVectors(n,t),gf.crossVectors(mf,Pc);let a=this.direction.dot(gf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kr.subVectors(this.origin,t);let c=o*this.direction.dot(Pc.crossVectors(Kr,Pc));if(c<0)return null;let u=o*this.direction.dot(mf.cross(Kr));if(u<0||c+u>a)return null;let h=-o*Kr.dot(gf);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Nn=class i{constructor(t,e,n,s,r,a,o,c,u,h,d,p,m,y,_,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,u,h,d,p,m,y,_,f)}set(t,e,n,s,r,a,o,c,u,h,d,p,m,y,_,f){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=u,x[6]=h,x[10]=d,x[14]=p,x[3]=m,x[7]=y,x[11]=_,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xa.setFromMatrixColumn(t,0).length(),r=1/xa.setFromMatrixColumn(t,1).length(),a=1/xa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=a*h,m=a*d,y=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=u,e[1]=m+y*u,e[5]=p-_*u,e[9]=-o*c,e[2]=_-p*u,e[6]=y+m*u,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,m=c*d,y=u*h,_=u*d;e[0]=p+_*o,e[4]=y*o-m,e[8]=a*u,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-y,e[6]=_+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,m=c*d,y=u*h,_=u*d;e[0]=p-_*o,e[4]=-a*d,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*u,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,m=a*d,y=o*h,_=o*d;e[0]=c*h,e[4]=y*u-m,e[8]=p*u+_,e[1]=c*d,e[5]=_*u+p,e[9]=m*u-y,e[2]=-u,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,m=a*u,y=o*c,_=o*u;e[0]=c*h,e[4]=_-p*d,e[8]=y*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-u*h,e[6]=m*d+y,e[10]=p-_*d}else if(t.order==="XZY"){let p=a*c,m=a*u,y=o*c,_=o*u;e[0]=c*h,e[4]=-d,e[8]=u*h,e[1]=p*d+_,e[5]=a*h,e[9]=m*d-y,e[2]=y*d-m,e[6]=o*h,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iv,t,sv)}lookAt(t,e,n){let s=this.elements;return Es.subVectors(t,e),Es.lengthSq()===0&&(Es.z=1),Es.normalize(),Qr.crossVectors(n,Es),Qr.lengthSq()===0&&(Math.abs(n.z)===1?Es.x+=1e-4:Es.z+=1e-4,Es.normalize(),Qr.crossVectors(n,Es)),Qr.normalize(),Lc.crossVectors(Es,Qr),s[0]=Qr.x,s[4]=Lc.x,s[8]=Es.x,s[1]=Qr.y,s[5]=Lc.y,s[9]=Es.y,s[2]=Qr.z,s[6]=Lc.z,s[10]=Es.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],h=n[1],d=n[5],p=n[9],m=n[13],y=n[2],_=n[6],f=n[10],x=n[14],C=n[3],M=n[7],b=n[11],w=n[15],R=s[0],L=s[4],q=s[8],P=s[12],T=s[1],lt=s[5],mt=s[9],Ot=s[13],Z=s[2],ut=s[6],tt=s[10],ht=s[14],_t=s[3],Dt=s[7],At=s[11],Zt=s[15];return r[0]=a*R+o*T+c*Z+u*_t,r[4]=a*L+o*lt+c*ut+u*Dt,r[8]=a*q+o*mt+c*tt+u*At,r[12]=a*P+o*Ot+c*ht+u*Zt,r[1]=h*R+d*T+p*Z+m*_t,r[5]=h*L+d*lt+p*ut+m*Dt,r[9]=h*q+d*mt+p*tt+m*At,r[13]=h*P+d*Ot+p*ht+m*Zt,r[2]=y*R+_*T+f*Z+x*_t,r[6]=y*L+_*lt+f*ut+x*Dt,r[10]=y*q+_*mt+f*tt+x*At,r[14]=y*P+_*Ot+f*ht+x*Zt,r[3]=C*R+M*T+b*Z+w*_t,r[7]=C*L+M*lt+b*ut+w*Dt,r[11]=C*q+M*mt+b*tt+w*At,r[15]=C*P+M*Ot+b*ht+w*Zt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],u=t[13],h=t[2],d=t[6],p=t[10],m=t[14],y=t[3],_=t[7],f=t[11],x=t[15];return y*(+r*c*d-s*u*d-r*o*p+n*u*p+s*o*m-n*c*m)+_*(+e*c*m-e*u*p+r*a*p-s*a*m+s*u*h-r*c*h)+f*(+e*u*d-e*o*m-r*a*d+n*a*m+r*o*h-n*u*h)+x*(-s*o*h-e*c*d+e*o*p+s*a*d-n*a*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],h=t[8],d=t[9],p=t[10],m=t[11],y=t[12],_=t[13],f=t[14],x=t[15],C=d*f*u-_*p*u+_*c*m-o*f*m-d*c*x+o*p*x,M=y*p*u-h*f*u-y*c*m+a*f*m+h*c*x-a*p*x,b=h*_*u-y*d*u+y*o*m-a*_*m-h*o*x+a*d*x,w=y*d*c-h*_*c-y*o*p+a*_*p+h*o*f-a*d*f,R=e*C+n*M+s*b+r*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=C*L,t[1]=(_*p*r-d*f*r-_*s*m+n*f*m+d*s*x-n*p*x)*L,t[2]=(o*f*r-_*c*r+_*s*u-n*f*u-o*s*x+n*c*x)*L,t[3]=(d*c*r-o*p*r-d*s*u+n*p*u+o*s*m-n*c*m)*L,t[4]=M*L,t[5]=(h*f*r-y*p*r+y*s*m-e*f*m-h*s*x+e*p*x)*L,t[6]=(y*c*r-a*f*r-y*s*u+e*f*u+a*s*x-e*c*x)*L,t[7]=(a*p*r-h*c*r+h*s*u-e*p*u-a*s*m+e*c*m)*L,t[8]=b*L,t[9]=(y*d*r-h*_*r-y*n*m+e*_*m+h*n*x-e*d*x)*L,t[10]=(a*_*r-y*o*r+y*n*u-e*_*u-a*n*x+e*o*x)*L,t[11]=(h*o*r-a*d*r-h*n*u+e*d*u+a*n*m-e*o*m)*L,t[12]=w*L,t[13]=(h*_*s-y*d*s+y*n*p-e*_*p-h*n*f+e*d*f)*L,t[14]=(y*o*s-a*_*s-y*n*c+e*_*c+a*n*f-e*o*f)*L,t[15]=(a*d*s-h*o*s+h*n*c-e*d*c-a*n*p+e*o*p)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,u=r*a,h=r*o;return this.set(u*a+n,u*o-s*c,u*c+s*o,0,u*o+s*c,h*o+n,h*c-s*a,0,u*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,u=r+r,h=a+a,d=o+o,p=r*u,m=r*h,y=r*d,_=a*h,f=a*d,x=o*d,C=c*u,M=c*h,b=c*d,w=n.x,R=n.y,L=n.z;return s[0]=(1-(_+x))*w,s[1]=(m+b)*w,s[2]=(y-M)*w,s[3]=0,s[4]=(m-b)*R,s[5]=(1-(p+x))*R,s[6]=(f+C)*R,s[7]=0,s[8]=(y+M)*L,s[9]=(f-C)*L,s[10]=(1-(p+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xa.set(s[0],s[1],s[2]).length(),a=xa.set(s[4],s[5],s[6]).length(),o=xa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$s.copy(this);let u=1/r,h=1/a,d=1/o;return $s.elements[0]*=u,$s.elements[1]*=u,$s.elements[2]*=u,$s.elements[4]*=h,$s.elements[5]*=h,$s.elements[6]*=h,$s.elements[8]*=d,$s.elements[9]*=d,$s.elements[10]*=d,e.setFromRotationMatrix($s),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Dr){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,y;if(o===Dr)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ou)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Dr){let c=this.elements,u=1/(e-t),h=1/(n-s),d=1/(a-r),p=(e+t)*u,m=(n+s)*h,y,_;if(o===Dr)y=(a+r)*d,_=-2*d;else if(o===ou)y=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xa=new V,$s=new Nn,iv=new V(0,0,0),sv=new V(1,1,1),Qr=new V,Lc=new V,Es=new V,l0=new Nn,c0=new gs,fu=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ci(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ci(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ci(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ci(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ci(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ci(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return l0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(l0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return c0.setFromEuler(this),this.setFromQuaternion(c0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fu.DEFAULT_ORDER="XYZ";var Dl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rv=0,u0=new V,ya=new gs,Cr=new Nn,Ic=new V,_l=new V,ov=new V,av=new gs,h0=new V(1,0,0),f0=new V(0,1,0),d0=new V(0,0,1),lv={type:"added"},cv={type:"removed"},yi=class i extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rv++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new fu,n=new gs,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nn},normalMatrix:{value:new Sn}}),this.matrix=new Nn,this.matrixWorld=new Nn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ya.setFromAxisAngle(t,e),this.quaternion.multiply(ya),this}rotateOnWorldAxis(t,e){return ya.setFromAxisAngle(t,e),this.quaternion.premultiply(ya),this}rotateX(t){return this.rotateOnAxis(h0,t)}rotateY(t){return this.rotateOnAxis(f0,t)}rotateZ(t){return this.rotateOnAxis(d0,t)}translateOnAxis(t,e){return u0.copy(t).applyQuaternion(this.quaternion),this.position.add(u0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(h0,t)}translateY(t){return this.translateOnAxis(f0,t)}translateZ(t){return this.translateOnAxis(d0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ic.copy(t):Ic.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(_l,Ic,this.up):Cr.lookAt(Ic,_l,this.up),this.quaternion.setFromRotationMatrix(Cr),s&&(Cr.extractRotation(s.matrixWorld),ya.setFromRotationMatrix(Cr),this.quaternion.premultiply(ya.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(lv)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cv)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,t,ov),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,av,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let d=c[u];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),u=a(t.textures),h=a(t.images),d=a(t.shapes),p=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let c=[];for(let u in o){let h=o[u];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yi.DEFAULT_UP=new V(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zs=new V,Pr=new V,xf=new V,Lr=new V,va=new V,_a=new V,p0=new V,yf=new V,vf=new V,_f=new V,Dc=!1,Ca=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zs.subVectors(t,e),s.cross(Zs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zs.subVectors(s,e),Pr.subVectors(n,e),xf.subVectors(t,e);let a=Zs.dot(Zs),o=Zs.dot(Pr),c=Zs.dot(xf),u=Pr.dot(Pr),h=Pr.dot(xf),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(u*c-o*h)*p,y=(a*h-o*c)*p;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Lr)===null?!1:Lr.x>=0&&Lr.y>=0&&Lr.x+Lr.y<=1}static getUV(t,e,n,s,r,a,o,c){return Dc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dc=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Lr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Lr.x),c.addScaledVector(a,Lr.y),c.addScaledVector(o,Lr.z),c)}static isFrontFacing(t,e,n,s){return Zs.subVectors(n,e),Pr.subVectors(t,e),Zs.cross(Pr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zs.subVectors(this.c,this.b),Pr.subVectors(this.a,this.b),Zs.cross(Pr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Dc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Dc=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;va.subVectors(s,n),_a.subVectors(r,n),yf.subVectors(t,n);let c=va.dot(yf),u=_a.dot(yf);if(c<=0&&u<=0)return e.copy(n);vf.subVectors(t,s);let h=va.dot(vf),d=_a.dot(vf);if(h>=0&&d<=h)return e.copy(s);let p=c*d-h*u;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(va,a);_f.subVectors(t,r);let m=va.dot(_f),y=_a.dot(_f);if(y>=0&&m<=y)return e.copy(r);let _=m*u-c*y;if(_<=0&&u>=0&&y<=0)return o=u/(u-y),e.copy(n).addScaledVector(_a,o);let f=h*y-m*d;if(f<=0&&d-h>=0&&m-y>=0)return p0.subVectors(r,s),o=(d-h)/(d-h+(m-y)),e.copy(s).addScaledVector(p0,o);let x=1/(f+_+p);return a=_*x,o=p*x,e.copy(n).addScaledVector(va,a).addScaledVector(_a,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},to={h:0,s:0,l:0},Uc={h:0,s:0,l:0};function Mf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var on=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Xn.workingColorSpace){if(t=Pd(t,1),e=Ci(e,0,1),n=Ci(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mf(a,r,t+1/3),this.g=Mf(a,r,t),this.b=Mf(a,r,t-1/3)}return Xn.toWorkingColorSpace(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=mg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ua(t.r),this.g=Ua(t.g),this.b=Ua(t.b),this}copyLinearToSRGB(t){return this.r=cf(t.r),this.g=cf(t.g),this.b=cf(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Xn.fromWorkingColorSpace(Qi.copy(this),t),Math.round(Ci(Qi.r*255,0,255))*65536+Math.round(Ci(Qi.g*255,0,255))*256+Math.round(Ci(Qi.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xn.workingColorSpace){Xn.fromWorkingColorSpace(Qi.copy(this),e);let n=Qi.r,s=Qi.g,r=Qi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,u,h=(o+a)/2;if(o===a)c=0,u=0;else{let d=a-o;switch(u=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=u,t.l=h,t}getRGB(t,e=Xn.workingColorSpace){return Xn.fromWorkingColorSpace(Qi.copy(this),e),t.r=Qi.r,t.g=Qi.g,t.b=Qi.b,t}getStyle(t=Fn){Xn.fromWorkingColorSpace(Qi.copy(this),t);let e=Qi.r,n=Qi.g,s=Qi.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(to),this.setHSL(to.h+t,to.s+e,to.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(to),t.getHSL(Uc);let n=wl(to.h,Uc.h,e),s=wl(to.s,Uc.s,e),r=wl(to.l,Uc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qi=new on;on.NAMES=mg;var uv=0,mr=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=Da,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=Of,this.blendEquation=Co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new on(0,0,0),this.blendAlpha=0,this.depthFunc=tu,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=e0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Da&&(n.blending=this.blending),this.side!==oo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nf&&(n.blendSrc=this.blendSrc),this.blendDst!==Of&&(n.blendDst=this.blendDst),this.blendEquation!==Co&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==tu&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==e0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},us=class extends mr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new on(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ti=new V,Nc=new xe,$n=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=no,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nc.fromBufferAttribute(this,e),Nc.applyMatrix3(t),this.setXY(e,Nc.x,Nc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix3(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix4(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyNormalMatrix(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.transformDirection(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Wn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Wn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),n=Wn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),n=Wn(n,this.array),s=Wn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Wn(e,this.array),n=Wn(n,this.array),s=Wn(s,this.array),r=Wn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kf&&(t.usage=this.usage),t}};var du=class extends $n{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pu=class extends $n{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var tn=class extends $n{constructor(t,e,n){super(new Float32Array(t),e,n)}};var hv=0,zs=new Nn,bf=new yi,Ma=new V,ws=new es,Ml=new es,ki=new V,Cn=class i extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pg(t)?pu:du)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zs.makeRotationFromQuaternion(t),this.applyMatrix4(zs),this}rotateX(t){return zs.makeRotationX(t),this.applyMatrix4(zs),this}rotateY(t){return zs.makeRotationY(t),this.applyMatrix4(zs),this}rotateZ(t){return zs.makeRotationZ(t),this.applyMatrix4(zs),this}translate(t,e,n){return zs.makeTranslation(t,e,n),this.applyMatrix4(zs),this}scale(t,e,n){return zs.makeScale(t,e,n),this.applyMatrix4(zs),this}lookAt(t){return bf.lookAt(t),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new tn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ws.setFromBufferAttribute(r),this.morphTargetsRelative?(ki.addVectors(this.boundingBox.min,ws.min),this.boundingBox.expandByPoint(ki),ki.addVectors(this.boundingBox.max,ws.max),this.boundingBox.expandByPoint(ki)):(this.boundingBox.expandByPoint(ws.min),this.boundingBox.expandByPoint(ws.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(ws.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ml.setFromBufferAttribute(o),this.morphTargetsRelative?(ki.addVectors(ws.min,Ml.min),ws.expandByPoint(ki),ki.addVectors(ws.max,Ml.max),ws.expandByPoint(ki)):(ws.expandByPoint(Ml.min),ws.expandByPoint(Ml.max))}ws.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)ki.fromBufferAttribute(o,u),c&&(Ma.fromBufferAttribute(t,u),ki.add(Ma)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $n(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,u=[],h=[];for(let T=0;T<o;T++)u[T]=new V,h[T]=new V;let d=new V,p=new V,m=new V,y=new xe,_=new xe,f=new xe,x=new V,C=new V;function M(T,lt,mt){d.fromArray(s,T*3),p.fromArray(s,lt*3),m.fromArray(s,mt*3),y.fromArray(a,T*2),_.fromArray(a,lt*2),f.fromArray(a,mt*2),p.sub(d),m.sub(d),_.sub(y),f.sub(y);let Ot=1/(_.x*f.y-f.x*_.y);isFinite(Ot)&&(x.copy(p).multiplyScalar(f.y).addScaledVector(m,-_.y).multiplyScalar(Ot),C.copy(m).multiplyScalar(_.x).addScaledVector(p,-f.x).multiplyScalar(Ot),u[T].add(x),u[lt].add(x),u[mt].add(x),h[T].add(C),h[lt].add(C),h[mt].add(C))}let b=this.groups;b.length===0&&(b=[{start:0,count:n.length}]);for(let T=0,lt=b.length;T<lt;++T){let mt=b[T],Ot=mt.start,Z=mt.count;for(let ut=Ot,tt=Ot+Z;ut<tt;ut+=3)M(n[ut+0],n[ut+1],n[ut+2])}let w=new V,R=new V,L=new V,q=new V;function P(T){L.fromArray(r,T*3),q.copy(L);let lt=u[T];w.copy(lt),w.sub(L.multiplyScalar(L.dot(lt))).normalize(),R.crossVectors(q,lt);let Ot=R.dot(h[T])<0?-1:1;c[T*4]=w.x,c[T*4+1]=w.y,c[T*4+2]=w.z,c[T*4+3]=Ot}for(let T=0,lt=b.length;T<lt;++T){let mt=b[T],Ot=mt.start,Z=mt.count;for(let ut=Ot,tt=Ot+Z;ut<tt;ut+=3)P(n[ut+0]),P(n[ut+1]),P(n[ut+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $n(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,u=new V,h=new V,d=new V;if(t)for(let p=0,m=t.count;p<m;p+=3){let y=t.getX(p+0),_=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,f),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,f),o.add(h),c.add(h),u.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,u.x,u.y,u.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,c){let u=o.array,h=o.itemSize,d=o.normalized,p=new u.constructor(c.length*h),m=0,y=0;for(let _=0,f=c.length;_<f;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let x=0;x<h;x++)p[y++]=u[m++]}return new $n(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],u=t(c,n);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let c=[],u=r[o];for(let h=0,d=u.length;h<d;h++){let p=u[h],m=t(p,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let d=0,p=u.length;d<p;d++){let m=u[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],d=r[u];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,h=a.length;u<h;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},m0=new Nn,To=new Uo,Oc=new xs,g0=new V,ba=new V,Sa=new V,Ea=new V,Sf=new V,Fc=new V,Bc=new xe,zc=new xe,kc=new xe,x0=new V,y0=new V,v0=new V,Hc=new V,Vc=new V,Je=class extends yi{constructor(t=new Cn,e=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Fc.set(0,0,0);for(let c=0,u=r.length;c<u;c++){let h=o[c],d=r[c];h!==0&&(Sf.fromBufferAttribute(d,t),a?Fc.addScaledVector(Sf,h):Fc.addScaledVector(Sf.sub(e),h))}e.add(Fc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(r),To.copy(t.ray).recast(t.near),!(Oc.containsPoint(To.origin)===!1&&(To.intersectSphere(Oc,g0)===null||To.origin.distanceToSquared(g0)>(t.far-t.near)**2))&&(m0.copy(r).invert(),To.copy(t.ray).applyMatrix4(m0),!(n.boundingBox!==null&&To.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,To)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,_=p.length;y<_;y++){let f=p[y],x=a[f.materialIndex],C=Math.max(f.start,m.start),M=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=C,w=M;b<w;b+=3){let R=o.getX(b),L=o.getX(b+1),q=o.getX(b+2);s=Gc(this,x,t,n,u,h,d,R,L,q),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=y,x=_;f<x;f+=3){let C=o.getX(f),M=o.getX(f+1),b=o.getX(f+2);s=Gc(this,a,t,n,u,h,d,C,M,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,_=p.length;y<_;y++){let f=p[y],x=a[f.materialIndex],C=Math.max(f.start,m.start),M=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let b=C,w=M;b<w;b+=3){let R=b,L=b+1,q=b+2;s=Gc(this,x,t,n,u,h,d,R,L,q),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let f=y,x=_;f<x;f+=3){let C=f,M=f+1,b=f+2;s=Gc(this,a,t,n,u,h,d,C,M,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function fv(i,t,e,n,s,r,a,o){let c;if(t.side===ts?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===oo,o),c===null)return null;Vc.copy(o),Vc.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Vc);return u<e.near||u>e.far?null:{distance:u,point:Vc.clone(),object:i}}function Gc(i,t,e,n,s,r,a,o,c,u){i.getVertexPosition(o,ba),i.getVertexPosition(c,Sa),i.getVertexPosition(u,Ea);let h=fv(i,t,e,n,ba,Sa,Ea,Hc);if(h){s&&(Bc.fromBufferAttribute(s,o),zc.fromBufferAttribute(s,c),kc.fromBufferAttribute(s,u),h.uv=Ca.getInterpolation(Hc,ba,Sa,Ea,Bc,zc,kc,new xe)),r&&(Bc.fromBufferAttribute(r,o),zc.fromBufferAttribute(r,c),kc.fromBufferAttribute(r,u),h.uv1=Ca.getInterpolation(Hc,ba,Sa,Ea,Bc,zc,kc,new xe),h.uv2=h.uv1),a&&(x0.fromBufferAttribute(a,o),y0.fromBufferAttribute(a,c),v0.fromBufferAttribute(a,u),h.normal=Ca.getInterpolation(Hc,ba,Sa,Ea,x0,y0,v0,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:u,normal:new V,materialIndex:0};Ca.getNormal(ba,Sa,Ea,d.normal),h.face=d}return h}var Mi=class i extends Cn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],h=[],d=[],p=0,m=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tn(u,3)),this.setAttribute("normal",new tn(h,3)),this.setAttribute("uv",new tn(d,2));function y(_,f,x,C,M,b,w,R,L,q,P){let T=b/L,lt=w/q,mt=b/2,Ot=w/2,Z=R/2,ut=L+1,tt=q+1,ht=0,_t=0,Dt=new V;for(let At=0;At<tt;At++){let Zt=At*lt-Ot;for(let pe=0;pe<ut;pe++){let Ct=pe*T-mt;Dt[_]=Ct*C,Dt[f]=Zt*M,Dt[x]=Z,u.push(Dt.x,Dt.y,Dt.z),Dt[_]=0,Dt[f]=0,Dt[x]=R>0?1:-1,h.push(Dt.x,Dt.y,Dt.z),d.push(pe/L),d.push(1-At/q),ht+=1}}for(let At=0;At<q;At++)for(let Zt=0;Zt<L;Zt++){let pe=p+Zt+ut*At,Ct=p+Zt+ut*(At+1),se=p+(Zt+1)+ut*(At+1),ce=p+(Zt+1)+ut*At;c.push(pe,Ct,ce),c.push(Ct,se,ce),_t+=6}o.addGroup(m,_t,P),m+=_t,p+=ht}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function za(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ls(i){let t={};for(let e=0;e<i.length;e++){let n=za(i[e]);for(let s in n)t[s]=n[s]}return t}function dv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gg(i){return i.getRenderTarget()===null?i.outputColorSpace:Xn.workingColorSpace}var Ju={clone:za,merge:ls},pv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,As=class extends mr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pv,this.fragmentShader=mv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=za(t.uniforms),this.uniformsGroups=dv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mu=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nn,this.projectionMatrix=new Nn,this.projectionMatrixInverse=new Nn,this.coordinateSystem=Dr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=class extends mu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(El*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(El*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(El*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wa=-90,Ta=1,Xf=class extends yi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wi(wa,Ta,t,e);s.layers=this.layers,this.add(s);let r=new Wi(wa,Ta,t,e);r.layers=this.layers,this.add(r);let a=new Wi(wa,Ta,t,e);a.layers=this.layers,this.add(a);let o=new Wi(wa,Ta,t,e);o.layers=this.layers,this.add(o);let c=new Wi(wa,Ta,t,e);c.layers=this.layers,this.add(c);let u=new Wi(wa,Ta,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let u of e)this.remove(u);if(t===Dr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ou)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,u,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},gu=class extends Ts{constructor(t,e,n,s,r,a,o,c,u,h){t=t!==void 0?t:[],e=e!==void 0?e:Oa,super(t,e,n,s,r,a,o,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qf=class extends Nr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Tl("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Do?Fn:ks),this.texture=new gu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ms}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new As({name:"CubemapFromEquirect",uniforms:za(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ts,blending:io});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===Pl&&(e.minFilter=ms),new Xf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ef=new V,gv=new V,xv=new Sn,Js=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ef.subVectors(n,e).cross(gv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ef),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xv.getNormalMatrix(t),s=this.coplanarPoint(Ef).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ao=new xs,Wc=new V,Ul=class{constructor(t=new Js,e=new Js,n=new Js,s=new Js,r=new Js,a=new Js){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dr){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],m=s[8],y=s[9],_=s[10],f=s[11],x=s[12],C=s[13],M=s[14],b=s[15];if(n[0].setComponents(c-r,p-u,f-m,b-x).normalize(),n[1].setComponents(c+r,p+u,f+m,b+x).normalize(),n[2].setComponents(c+a,p+h,f+y,b+C).normalize(),n[3].setComponents(c-a,p-h,f-y,b-C).normalize(),n[4].setComponents(c-o,p-d,f-_,b-M).normalize(),e===Dr)n[5].setComponents(c+o,p+d,f+_,b+M).normalize();else if(e===ou)n[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ao.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ao.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ao)}intersectsSprite(t){return Ao.center.set(0,0,0),Ao.radius=.7071067811865476,Ao.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ao)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Wc.x=s.normal.x>0?t.max.x:t.min.x,Wc.y=s.normal.y>0?t.max.y:t.min.y,Wc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xg(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yv(i,t){let e=t.isWebGL2,n=new WeakMap;function s(u,h){let d=u.array,p=u.usage,m=d.byteLength,y=i.createBuffer();i.bindBuffer(h,y),i.bufferData(h,d,p),u.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(d instanceof Uint16Array)if(u.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version,size:m}}function r(u,h,d){let p=h.array,m=h._updateRange,y=h.updateRanges;if(i.bindBuffer(d,u),m.count===-1&&y.length===0&&i.bufferSubData(d,0,p),y.length!==0){for(let _=0,f=y.length;_<f;_++){let x=y[_];e?i.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count):i.bufferSubData(d,x.start*p.BYTES_PER_ELEMENT,p.subarray(x.start,x.start+x.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):i.bufferSubData(d,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),n.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=n.get(u);h&&(i.deleteBuffer(h.buffer),n.delete(u))}function c(u,h){if(u.isGLBufferAttribute){let p=n.get(u);(!p||p.version<u.version)&&n.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}u.isInterleavedBufferAttribute&&(u=u.data);let d=n.get(u);if(d===void 0)n.set(u,s(u,h));else if(d.version<u.version){if(d.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,u,h),d.version=u.version}}return{get:a,remove:o,update:c}}var ns=class i extends Cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),u=o+1,h=c+1,d=t/o,p=e/c,m=[],y=[],_=[],f=[];for(let x=0;x<h;x++){let C=x*p-a;for(let M=0;M<u;M++){let b=M*d-r;y.push(b,-C,0),_.push(0,0,1),f.push(M/o),f.push(1-x/c)}}for(let x=0;x<c;x++)for(let C=0;C<o;C++){let M=C+u*x,b=C+u*(x+1),w=C+1+u*(x+1),R=C+1+u*x;m.push(M,b,R),m.push(b,w,R)}this.setIndex(m),this.setAttribute("position",new tn(y,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},vv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_v=`#ifdef USE_ALPHAHASH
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
#endif`,Mv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sv=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wv=`#ifdef USE_AOMAP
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
#endif`,Tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Av=`#ifdef USE_BATCHING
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
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iv=`#ifdef USE_IRIDESCENCE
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
#endif`,Dv=`#ifdef USE_BUMPMAP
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Hv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Vv=`#define PI 3.141592653589793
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
} // validated`,Gv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wv=`vec3 transformedNormal = objectNormal;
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
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jv=`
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
}`,jv=`#ifdef USE_ENVMAP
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
#endif`,Kv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qv=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,l_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x_=`PhysicalMaterial material;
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
#endif`,y_=`struct PhysicalMaterial {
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
}`,v_=`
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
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
#endif`,M_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,w_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,C_=`#if defined( USE_POINTS_UV )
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
#endif`,P_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D_=`#ifdef USE_MORPHNORMALS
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
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,N_=`#ifdef USE_MORPHTARGETS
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
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iM=`float getShadowMask() {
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
}`,sM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rM=`#ifdef USE_SKINNING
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
#endif`,oM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aM=`#ifdef USE_SKINNING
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
#endif`,lM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fM=`#ifdef USE_TRANSMISSION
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
#endif`,dM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vM=`uniform sampler2D t2D;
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
}`,_M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EM=`#include <common>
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
}`,wM=`#if DEPTH_PACKING == 3200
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
}`,TM=`#define DISTANCE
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
}`,AM=`#define DISTANCE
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
}`,RM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`uniform float scale;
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
}`,LM=`uniform vec3 diffuse;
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
}`,IM=`#include <common>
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
}`,DM=`uniform vec3 diffuse;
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
}`,UM=`#define LAMBERT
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
}`,NM=`#define LAMBERT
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
}`,OM=`#define MATCAP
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
}`,FM=`#define MATCAP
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
}`,BM=`#define NORMAL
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
}`,zM=`#define NORMAL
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
}`,kM=`#define PHONG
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
}`,HM=`#define PHONG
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
}`,VM=`#define STANDARD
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
}`,GM=`#define STANDARD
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
}`,WM=`#define TOON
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
}`,XM=`#define TOON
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
}`,qM=`uniform float size;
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
}`,YM=`uniform vec3 diffuse;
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
}`,$M=`#include <common>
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
}`,ZM=`uniform vec3 color;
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
}`,JM=`uniform float rotation;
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
}`,jM=`uniform vec3 diffuse;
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
}`,Mn={alphahash_fragment:vv,alphahash_pars_fragment:_v,alphamap_fragment:Mv,alphamap_pars_fragment:bv,alphatest_fragment:Sv,alphatest_pars_fragment:Ev,aomap_fragment:wv,aomap_pars_fragment:Tv,batching_pars_vertex:Av,batching_vertex:Rv,begin_vertex:Cv,beginnormal_vertex:Pv,bsdfs:Lv,iridescence_fragment:Iv,bumpmap_pars_fragment:Dv,clipping_planes_fragment:Uv,clipping_planes_pars_fragment:Nv,clipping_planes_pars_vertex:Ov,clipping_planes_vertex:Fv,color_fragment:Bv,color_pars_fragment:zv,color_pars_vertex:kv,color_vertex:Hv,common:Vv,cube_uv_reflection_fragment:Gv,defaultnormal_vertex:Wv,displacementmap_pars_vertex:Xv,displacementmap_vertex:qv,emissivemap_fragment:Yv,emissivemap_pars_fragment:$v,colorspace_fragment:Zv,colorspace_pars_fragment:Jv,envmap_fragment:jv,envmap_common_pars_fragment:Kv,envmap_pars_fragment:Qv,envmap_pars_vertex:t_,envmap_physical_pars_fragment:f_,envmap_vertex:e_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:r_,gradientmap_pars_fragment:o_,lightmap_fragment:a_,lightmap_pars_fragment:l_,lights_lambert_fragment:c_,lights_lambert_pars_fragment:u_,lights_pars_begin:h_,lights_toon_fragment:d_,lights_toon_pars_fragment:p_,lights_phong_fragment:m_,lights_phong_pars_fragment:g_,lights_physical_fragment:x_,lights_physical_pars_fragment:y_,lights_fragment_begin:v_,lights_fragment_maps:__,lights_fragment_end:M_,logdepthbuf_fragment:b_,logdepthbuf_pars_fragment:S_,logdepthbuf_pars_vertex:E_,logdepthbuf_vertex:w_,map_fragment:T_,map_pars_fragment:A_,map_particle_fragment:R_,map_particle_pars_fragment:C_,metalnessmap_fragment:P_,metalnessmap_pars_fragment:L_,morphcolor_vertex:I_,morphnormal_vertex:D_,morphtarget_pars_vertex:U_,morphtarget_vertex:N_,normal_fragment_begin:O_,normal_fragment_maps:F_,normal_pars_fragment:B_,normal_pars_vertex:z_,normal_vertex:k_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:G_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:q_,packing:Y_,premultiplied_alpha_fragment:$_,project_vertex:Z_,dithering_fragment:J_,dithering_pars_fragment:j_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:Q_,shadowmap_pars_fragment:tM,shadowmap_pars_vertex:eM,shadowmap_vertex:nM,shadowmask_pars_fragment:iM,skinbase_vertex:sM,skinning_pars_vertex:rM,skinning_vertex:oM,skinnormal_vertex:aM,specularmap_fragment:lM,specularmap_pars_fragment:cM,tonemapping_fragment:uM,tonemapping_pars_fragment:hM,transmission_fragment:fM,transmission_pars_fragment:dM,uv_pars_fragment:pM,uv_pars_vertex:mM,uv_vertex:gM,worldpos_vertex:xM,background_vert:yM,background_frag:vM,backgroundCube_vert:_M,backgroundCube_frag:MM,cube_vert:bM,cube_frag:SM,depth_vert:EM,depth_frag:wM,distanceRGBA_vert:TM,distanceRGBA_frag:AM,equirect_vert:RM,equirect_frag:CM,linedashed_vert:PM,linedashed_frag:LM,meshbasic_vert:IM,meshbasic_frag:DM,meshlambert_vert:UM,meshlambert_frag:NM,meshmatcap_vert:OM,meshmatcap_frag:FM,meshnormal_vert:BM,meshnormal_frag:zM,meshphong_vert:kM,meshphong_frag:HM,meshphysical_vert:VM,meshphysical_frag:GM,meshtoon_vert:WM,meshtoon_frag:XM,points_vert:qM,points_frag:YM,shadow_vert:$M,shadow_frag:ZM,sprite_vert:JM,sprite_frag:jM},Ae={common:{diffuse:{value:new on(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Sn}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Sn},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new on(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new on(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0},uvTransform:{value:new Sn}},sprite:{diffuse:{value:new on(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}}},cs={basic:{uniforms:ls([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Mn.meshbasic_vert,fragmentShader:Mn.meshbasic_frag},lambert:{uniforms:ls([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new on(0)}}]),vertexShader:Mn.meshlambert_vert,fragmentShader:Mn.meshlambert_frag},phong:{uniforms:ls([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new on(0)},specular:{value:new on(1118481)},shininess:{value:30}}]),vertexShader:Mn.meshphong_vert,fragmentShader:Mn.meshphong_frag},standard:{uniforms:ls([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new on(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag},toon:{uniforms:ls([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new on(0)}}]),vertexShader:Mn.meshtoon_vert,fragmentShader:Mn.meshtoon_frag},matcap:{uniforms:ls([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Mn.meshmatcap_vert,fragmentShader:Mn.meshmatcap_frag},points:{uniforms:ls([Ae.points,Ae.fog]),vertexShader:Mn.points_vert,fragmentShader:Mn.points_frag},dashed:{uniforms:ls([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mn.linedashed_vert,fragmentShader:Mn.linedashed_frag},depth:{uniforms:ls([Ae.common,Ae.displacementmap]),vertexShader:Mn.depth_vert,fragmentShader:Mn.depth_frag},normal:{uniforms:ls([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Mn.meshnormal_vert,fragmentShader:Mn.meshnormal_frag},sprite:{uniforms:ls([Ae.sprite,Ae.fog]),vertexShader:Mn.sprite_vert,fragmentShader:Mn.sprite_frag},background:{uniforms:{uvTransform:{value:new Sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mn.background_vert,fragmentShader:Mn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Mn.backgroundCube_vert,fragmentShader:Mn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mn.cube_vert,fragmentShader:Mn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mn.equirect_vert,fragmentShader:Mn.equirect_frag},distanceRGBA:{uniforms:ls([Ae.common,Ae.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mn.distanceRGBA_vert,fragmentShader:Mn.distanceRGBA_frag},shadow:{uniforms:ls([Ae.lights,Ae.fog,{color:{value:new on(0)},opacity:{value:1}}]),vertexShader:Mn.shadow_vert,fragmentShader:Mn.shadow_frag}};cs.physical={uniforms:ls([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Sn},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Sn},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Sn},sheen:{value:0},sheenColor:{value:new on(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Sn},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Sn},attenuationDistance:{value:0},attenuationColor:{value:new on(0)},specularColor:{value:new on(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Sn},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Sn}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag};var Xc={r:0,b:0,g:0};function KM(i,t,e,n,s,r,a){let o=new on(0),c=r===!0?0:1,u,h,d=null,p=0,m=null;function y(f,x){let C=!1,M=x.isScene===!0?x.background:null;M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M===null?_(o,c):M&&M.isColor&&(_(M,1),C=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===qu)?(h===void 0&&(h=new Je(new Mi(1,1,1),new As({name:"BackgroundCubeMaterial",uniforms:za(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=Xn.getTransfer(M.colorSpace)!==oi,(d!==M||p!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,p=M.version,m=i.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new Je(new ns(2,2),new As({name:"BackgroundMaterial",uniforms:za(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Xn.getTransfer(M.colorSpace)!==oi,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,m=i.toneMapping),u.layers.enableAll(),f.unshift(u,u.geometry,u.material,0,0,null))}function _(f,x){f.getRGB(Xc,gg(i)),n.buffers.color.setClear(Xc.r,Xc.g,Xc.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(f,x=1){o.set(f),c=x,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(f){c=f,_(o,c)},render:y}}function QM(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=f(null),u=c,h=!1;function d(Z,ut,tt,ht,_t){let Dt=!1;if(a){let At=_(ht,tt,ut);u!==At&&(u=At,m(u.object)),Dt=x(Z,ht,tt,_t),Dt&&C(Z,ht,tt,_t)}else{let At=ut.wireframe===!0;(u.geometry!==ht.id||u.program!==tt.id||u.wireframe!==At)&&(u.geometry=ht.id,u.program=tt.id,u.wireframe=At,Dt=!0)}_t!==null&&e.update(_t,i.ELEMENT_ARRAY_BUFFER),(Dt||h)&&(h=!1,q(Z,ut,tt,ht),_t!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(_t).buffer))}function p(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(Z){return n.isWebGL2?i.bindVertexArray(Z):r.bindVertexArrayOES(Z)}function y(Z){return n.isWebGL2?i.deleteVertexArray(Z):r.deleteVertexArrayOES(Z)}function _(Z,ut,tt){let ht=tt.wireframe===!0,_t=o[Z.id];_t===void 0&&(_t={},o[Z.id]=_t);let Dt=_t[ut.id];Dt===void 0&&(Dt={},_t[ut.id]=Dt);let At=Dt[ht];return At===void 0&&(At=f(p()),Dt[ht]=At),At}function f(Z){let ut=[],tt=[],ht=[];for(let _t=0;_t<s;_t++)ut[_t]=0,tt[_t]=0,ht[_t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ut,enabledAttributes:tt,attributeDivisors:ht,object:Z,attributes:{},index:null}}function x(Z,ut,tt,ht){let _t=u.attributes,Dt=ut.attributes,At=0,Zt=tt.getAttributes();for(let pe in Zt)if(Zt[pe].location>=0){let se=_t[pe],ce=Dt[pe];if(ce===void 0&&(pe==="instanceMatrix"&&Z.instanceMatrix&&(ce=Z.instanceMatrix),pe==="instanceColor"&&Z.instanceColor&&(ce=Z.instanceColor)),se===void 0||se.attribute!==ce||ce&&se.data!==ce.data)return!0;At++}return u.attributesNum!==At||u.index!==ht}function C(Z,ut,tt,ht){let _t={},Dt=ut.attributes,At=0,Zt=tt.getAttributes();for(let pe in Zt)if(Zt[pe].location>=0){let se=Dt[pe];se===void 0&&(pe==="instanceMatrix"&&Z.instanceMatrix&&(se=Z.instanceMatrix),pe==="instanceColor"&&Z.instanceColor&&(se=Z.instanceColor));let ce={};ce.attribute=se,se&&se.data&&(ce.data=se.data),_t[pe]=ce,At++}u.attributes=_t,u.attributesNum=At,u.index=ht}function M(){let Z=u.newAttributes;for(let ut=0,tt=Z.length;ut<tt;ut++)Z[ut]=0}function b(Z){w(Z,0)}function w(Z,ut){let tt=u.newAttributes,ht=u.enabledAttributes,_t=u.attributeDivisors;tt[Z]=1,ht[Z]===0&&(i.enableVertexAttribArray(Z),ht[Z]=1),_t[Z]!==ut&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](Z,ut),_t[Z]=ut)}function R(){let Z=u.newAttributes,ut=u.enabledAttributes;for(let tt=0,ht=ut.length;tt<ht;tt++)ut[tt]!==Z[tt]&&(i.disableVertexAttribArray(tt),ut[tt]=0)}function L(Z,ut,tt,ht,_t,Dt,At){At===!0?i.vertexAttribIPointer(Z,ut,tt,_t,Dt):i.vertexAttribPointer(Z,ut,tt,ht,_t,Dt)}function q(Z,ut,tt,ht){if(n.isWebGL2===!1&&(Z.isInstancedMesh||ht.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let _t=ht.attributes,Dt=tt.getAttributes(),At=ut.defaultAttributeValues;for(let Zt in Dt){let pe=Dt[Zt];if(pe.location>=0){let Ct=_t[Zt];if(Ct===void 0&&(Zt==="instanceMatrix"&&Z.instanceMatrix&&(Ct=Z.instanceMatrix),Zt==="instanceColor"&&Z.instanceColor&&(Ct=Z.instanceColor)),Ct!==void 0){let se=Ct.normalized,ce=Ct.itemSize,Me=e.get(Ct);if(Me===void 0)continue;let we=Me.buffer,Ve=Me.type,qe=Me.bytesPerElement,De=n.isWebGL2===!0&&(Ve===i.INT||Ve===i.UNSIGNED_INT||Ct.gpuType===rg);if(Ct.isInterleavedBufferAttribute){let Ye=Ct.data,nt=Ye.stride,_e=Ct.offset;if(Ye.isInstancedInterleavedBuffer){for(let Qt=0;Qt<pe.locationSize;Qt++)w(pe.location+Qt,Ye.meshPerAttribute);Z.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let Qt=0;Qt<pe.locationSize;Qt++)b(pe.location+Qt);i.bindBuffer(i.ARRAY_BUFFER,we);for(let Qt=0;Qt<pe.locationSize;Qt++)L(pe.location+Qt,ce/pe.locationSize,Ve,se,nt*qe,(_e+ce/pe.locationSize*Qt)*qe,De)}else{if(Ct.isInstancedBufferAttribute){for(let Ye=0;Ye<pe.locationSize;Ye++)w(pe.location+Ye,Ct.meshPerAttribute);Z.isInstancedMesh!==!0&&ht._maxInstanceCount===void 0&&(ht._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Ye=0;Ye<pe.locationSize;Ye++)b(pe.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,we);for(let Ye=0;Ye<pe.locationSize;Ye++)L(pe.location+Ye,ce/pe.locationSize,Ve,se,ce*qe,ce/pe.locationSize*Ye*qe,De)}}else if(At!==void 0){let se=At[Zt];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(pe.location,se);break;case 3:i.vertexAttrib3fv(pe.location,se);break;case 4:i.vertexAttrib4fv(pe.location,se);break;default:i.vertexAttrib1fv(pe.location,se)}}}}R()}function P(){mt();for(let Z in o){let ut=o[Z];for(let tt in ut){let ht=ut[tt];for(let _t in ht)y(ht[_t].object),delete ht[_t];delete ut[tt]}delete o[Z]}}function T(Z){if(o[Z.id]===void 0)return;let ut=o[Z.id];for(let tt in ut){let ht=ut[tt];for(let _t in ht)y(ht[_t].object),delete ht[_t];delete ut[tt]}delete o[Z.id]}function lt(Z){for(let ut in o){let tt=o[ut];if(tt[Z.id]===void 0)continue;let ht=tt[Z.id];for(let _t in ht)y(ht[_t].object),delete ht[_t];delete tt[Z.id]}}function mt(){Ot(),h=!0,u!==c&&(u=c,m(u.object))}function Ot(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:mt,resetDefaultState:Ot,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:lt,initAttributes:M,enableAttribute:b,disableUnusedAttributes:R}}function tb(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,p){if(p===0)return;let m,y;if(s)m=i,y="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,h,d,p),e.update(d,r,p)}function u(h,d,p){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<p;y++)this.render(h[y],d[y]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,p);let y=0;for(let _=0;_<p;_++)y+=d[_];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function eb(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let u=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,b=a||t.has("OES_texture_float"),w=M&&b,R=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:u,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:f,maxVaryings:x,maxFragmentUniforms:C,vertexTextures:M,floatFragmentTextures:b,floatVertexTextures:w,maxSamples:R}}function nb(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Js,o=new Sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,m){let y=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,x=i.get(d);if(!s||y===null||y.length===0||r&&!f)r?h(null):u();else{let C=r?0:n,M=C*4,b=x.clippingState||null;c.value=b,b=h(y,p,M,m);for(let w=0;w!==M;++w)b[w]=e[w];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,m,y){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=c.value,y!==!0||f===null){let x=m+_*4,C=p.matrixWorldInverse;o.getNormalMatrix(C),(f===null||f.length<x)&&(f=new Float32Array(x));for(let M=0,b=m;M!==_;++M,b+=4)a.copy(d[M]).applyMatrix4(C,o),a.normal.toArray(f,b),f[b+3]=a.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function ib(i){let t=new WeakMap;function e(a,o){return o===Ff?a.mapping=Oa:o===Bf&&(a.mapping=Fa),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ff||o===Bf)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let u=new qf(c.height/2);return u.fromEquirectangularTexture(i,a),t.set(a,u),a.addEventListener("dispose",s),e(u.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xu=class extends mu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pa=4,_0=[.125,.215,.35,.446,.526,.582],Po=20,wf=new xu,M0=new on,Tf=null,Af=0,Rf=0,Ro=(1+Math.sqrt(5))/2,Aa=1/Ro,b0=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Ro,Aa),new V(0,Ro,-Aa),new V(Aa,0,Ro),new V(-Aa,0,Ro),new V(Ro,Aa,0),new V(-Ro,Aa,0)],yu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Tf=this._renderer.getRenderTarget(),Af=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tf,Af,Rf),t.scissorTest=!1,qc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oa||t.mapping===Fa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tf=this._renderer.getRenderTarget(),Af=this._renderer.getActiveCubeFace(),Rf=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ms,minFilter:ms,generateMipmaps:!1,type:Ll,format:Ks,colorSpace:Ur,depthBuffer:!1},s=S0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=S0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sb(r)),this._blurMaterial=rb(r,t,e)}return s}_compileMaterial(t){let e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,wf)}_sceneToCubeUV(t,e,n,s){let o=new Wi(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(M0),h.toneMapping=so,h.autoClear=!1;let m=new us({name:"PMREM.Background",side:ts,depthWrite:!1,depthTest:!1}),y=new Je(new Mi,m),_=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,_=!0):(m.color.copy(M0),_=!0);for(let x=0;x<6;x++){let C=x%3;C===0?(o.up.set(0,c[x],0),o.lookAt(u[x],0,0)):C===1?(o.up.set(0,0,c[x]),o.lookAt(0,u[x],0)):(o.up.set(0,c[x],0),o.lookAt(0,0,u[x]));let M=this._cubeSize;qc(s,C*M,x>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(y,o),h.render(t,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Oa||t.mapping===Fa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=E0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;qc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,wf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=b0[(s-1)%b0.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Je(this._lodPlanes[s],u),p=u.uniforms,m=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Po-1),_=r/y,f=isFinite(r)?1+Math.floor(h*_):Po;f>Po&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Po}`);let x=[],C=0;for(let L=0;L<Po;++L){let q=L/_,P=Math.exp(-q*q/2);x.push(P),L===0?C+=P:L<f&&(C+=2*P)}for(let L=0;L<x.length;L++)x[L]=x[L]/C;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=x,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:M}=this;p.dTheta.value=y,p.mipInt.value=M-n;let b=this._sizeLods[s],w=3*b*(s>M-Pa?s-M+Pa:0),R=4*(this._cubeSize-b);qc(e,w,R,3*b,2*b),c.setRenderTarget(e),c.render(d,wf)}};function sb(i){let t=[],e=[],n=[],s=i,r=i-Pa+1+_0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Pa?c=_0[a-i+Pa-1]:a===0&&(c=0),n.push(c);let u=1/(o-2),h=-u,d=1+u,p=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,y=6,_=3,f=2,x=1,C=new Float32Array(_*y*m),M=new Float32Array(f*y*m),b=new Float32Array(x*y*m);for(let R=0;R<m;R++){let L=R%3*2/3-1,q=R>2?0:-1,P=[L,q,0,L+2/3,q,0,L+2/3,q+1,0,L,q,0,L+2/3,q+1,0,L,q+1,0];C.set(P,_*y*R),M.set(p,f*y*R);let T=[R,R,R,R,R,R];b.set(T,x*y*R)}let w=new Cn;w.setAttribute("position",new $n(C,_)),w.setAttribute("uv",new $n(M,f)),w.setAttribute("faceIndex",new $n(b,x)),t.push(w),s>Pa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function S0(i,t,e){let n=new Nr(i,t,e);return n.texture.mapping=qu,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rb(i,t,e){let n=new Float32Array(Po),s=new V(0,1,0);return new As({name:"SphericalGaussianBlur",defines:{n:Po,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:io,depthTest:!1,depthWrite:!1})}function E0(){return new As({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:io,depthTest:!1,depthWrite:!1})}function w0(){return new As({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:io,depthTest:!1,depthWrite:!1})}function Ld(){return`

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
	`}function ob(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,u=c===Ff||c===Bf,h=c===Oa||c===Fa;if(u||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new yu(i)),d=u?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(u&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new yu(i));let p=u?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function s(o){let c=0,u=6;for(let h=0;h<u;h++)o[h]!==void 0&&c++;return c===u}function r(o){let c=o.target;c.removeEventListener("dispose",r);let u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ab(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lb(i,t,e,n){let s={},r=new WeakMap;function a(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let y in p.attributes)t.remove(p.attributes[y]);for(let y in p.morphAttributes){let _=p.morphAttributes[y];for(let f=0,x=_.length;f<x;f++)t.remove(_[f])}p.removeEventListener("dispose",a),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(d){let p=d.attributes;for(let y in p)t.update(p[y],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let y in m){let _=m[y];for(let f=0,x=_.length;f<x;f++)t.update(_[f],i.ARRAY_BUFFER)}}function u(d){let p=[],m=d.index,y=d.attributes.position,_=0;if(m!==null){let C=m.array;_=m.version;for(let M=0,b=C.length;M<b;M+=3){let w=C[M+0],R=C[M+1],L=C[M+2];p.push(w,R,R,L,L,w)}}else if(y!==void 0){let C=y.array;_=y.version;for(let M=0,b=C.length/3-1;M<b;M+=3){let w=M+0,R=M+1,L=M+2;p.push(w,R,R,L,L,w)}}else return;let f=new(pg(p)?pu:du)(p,1);f.version=_;let x=r.get(d);x&&t.remove(x),r.set(d,f)}function h(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&u(d)}else u(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function cb(i,t,e,n){let s=n.isWebGL2,r;function a(m){r=m}let o,c;function u(m){o=m.type,c=m.bytesPerElement}function h(m,y){i.drawElements(r,y,o,m*c),e.update(y,r,1)}function d(m,y,_){if(_===0)return;let f,x;if(s)f=i,x="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,y,o,m*c,_),e.update(y,r,_)}function p(m,y,_){if(_===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<_;x++)this.render(m[x]/c,y[x]);else{f.multiDrawElementsWEBGL(r,y,0,o,m,0,_);let x=0;for(let C=0;C<_;C++)x+=y[C];e.update(x,r,1)}}this.setMode=a,this.setIndex=u,this.render=h,this.renderInstances=d,this.renderMultiDraw=p}function ub(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hb(i,t){return i[0]-t[0]}function fb(i,t){return Math.abs(t[1])-Math.abs(i[1])}function db(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Bn,o=[];for(let u=0;u<8;u++)o[u]=[u,0];function c(u,h,d){let p=u.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=m!==void 0?m.length:0,_=r.get(h);if(_===void 0||_.count!==y){let Z=function(){mt.dispose(),r.delete(h),h.removeEventListener("dispose",Z)};_!==void 0&&_.texture.dispose();let C=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],L=h.morphAttributes.color||[],q=0;C===!0&&(q=1),M===!0&&(q=2),b===!0&&(q=3);let P=h.attributes.position.count*q,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let lt=new Float32Array(P*T*4*y),mt=new hu(lt,P,T,y);mt.type=no,mt.needsUpdate=!0;let Ot=q*4;for(let ut=0;ut<y;ut++){let tt=w[ut],ht=R[ut],_t=L[ut],Dt=P*T*4*ut;for(let At=0;At<tt.count;At++){let Zt=At*Ot;C===!0&&(a.fromBufferAttribute(tt,At),lt[Dt+Zt+0]=a.x,lt[Dt+Zt+1]=a.y,lt[Dt+Zt+2]=a.z,lt[Dt+Zt+3]=0),M===!0&&(a.fromBufferAttribute(ht,At),lt[Dt+Zt+4]=a.x,lt[Dt+Zt+5]=a.y,lt[Dt+Zt+6]=a.z,lt[Dt+Zt+7]=0),b===!0&&(a.fromBufferAttribute(_t,At),lt[Dt+Zt+8]=a.x,lt[Dt+Zt+9]=a.y,lt[Dt+Zt+10]=a.z,lt[Dt+Zt+11]=_t.itemSize===4?a.w:1)}}_={count:y,texture:mt,size:new xe(P,T)},r.set(h,_),h.addEventListener("dispose",Z)}let f=0;for(let C=0;C<p.length;C++)f+=p[C];let x=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(i,"morphTargetBaseInfluence",x),d.getUniforms().setValue(i,"morphTargetInfluences",p),d.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let m=p===void 0?0:p.length,y=n[h.id];if(y===void 0||y.length!==m){y=[];for(let M=0;M<m;M++)y[M]=[M,0];n[h.id]=y}for(let M=0;M<m;M++){let b=y[M];b[0]=M,b[1]=p[M]}y.sort(fb);for(let M=0;M<8;M++)M<m&&y[M][1]?(o[M][0]=y[M][0],o[M][1]=y[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(hb);let _=h.morphAttributes.position,f=h.morphAttributes.normal,x=0;for(let M=0;M<8;M++){let b=o[M],w=b[0],R=b[1];w!==Number.MAX_SAFE_INTEGER&&R?(_&&h.getAttribute("morphTarget"+M)!==_[w]&&h.setAttribute("morphTarget"+M,_[w]),f&&h.getAttribute("morphNormal"+M)!==f[w]&&h.setAttribute("morphNormal"+M,f[w]),s[M]=R,x+=R):(_&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),f&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),s[M]=0)}let C=h.morphTargetsRelative?1:1-x;d.getUniforms().setValue(i,"morphTargetBaseInfluence",C),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function pb(i,t,e,n){let s=new WeakMap;function r(c){let u=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function a(){s=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:a}}var vu=class extends Ts{constructor(t,e,n,s,r,a,o,c,u,h){if(h=h!==void 0?h:Io,h!==Io&&h!==Ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Io&&(n=eo),n===void 0&&h===Ba&&(n=Lo),super(null,s,r,a,o,c,h,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ri,this.minFilter=c!==void 0?c:Ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yg=new Ts,vg=new vu(1,1);vg.compareFunction=dg;var _g=new hu,Mg=new Wf,bg=new gu,T0=[],A0=[],R0=new Float32Array(16),C0=new Float32Array(9),P0=new Float32Array(4);function Va(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=T0[s];if(r===void 0&&(r=new Float32Array(s),T0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Li(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ju(i,t){let e=A0[t];e===void 0&&(e=new Int32Array(t),A0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;i.uniform2fv(this.addr,t),Li(e,t)}}function xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pi(e,t))return;i.uniform3fv(this.addr,t),Li(e,t)}}function yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;i.uniform4fv(this.addr,t),Li(e,t)}}function vb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Li(e,t)}else{if(Pi(e,n))return;P0.set(n),i.uniformMatrix2fv(this.addr,!1,P0),Li(e,n)}}function _b(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Li(e,t)}else{if(Pi(e,n))return;C0.set(n),i.uniformMatrix3fv(this.addr,!1,C0),Li(e,n)}}function Mb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Li(e,t)}else{if(Pi(e,n))return;R0.set(n),i.uniformMatrix4fv(this.addr,!1,R0),Li(e,n)}}function bb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;i.uniform2iv(this.addr,t),Li(e,t)}}function Eb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pi(e,t))return;i.uniform3iv(this.addr,t),Li(e,t)}}function wb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;i.uniform4iv(this.addr,t),Li(e,t)}}function Tb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ab(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pi(e,t))return;i.uniform2uiv(this.addr,t),Li(e,t)}}function Rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pi(e,t))return;i.uniform3uiv(this.addr,t),Li(e,t)}}function Cb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pi(e,t))return;i.uniform4uiv(this.addr,t),Li(e,t)}}function Pb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?vg:yg;e.setTexture2D(t||r,s)}function Lb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Mg,s)}function Ib(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||bg,s)}function Db(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_g,s)}function Ub(i){switch(i){case 5126:return mb;case 35664:return gb;case 35665:return xb;case 35666:return yb;case 35674:return vb;case 35675:return _b;case 35676:return Mb;case 5124:case 35670:return bb;case 35667:case 35671:return Sb;case 35668:case 35672:return Eb;case 35669:case 35673:return wb;case 5125:return Tb;case 36294:return Ab;case 36295:return Rb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Ib;case 36289:case 36303:case 36311:case 36292:return Db}}function Nb(i,t){i.uniform1fv(this.addr,t)}function Ob(i,t){let e=Va(t,this.size,2);i.uniform2fv(this.addr,e)}function Fb(i,t){let e=Va(t,this.size,3);i.uniform3fv(this.addr,e)}function Bb(i,t){let e=Va(t,this.size,4);i.uniform4fv(this.addr,e)}function zb(i,t){let e=Va(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kb(i,t){let e=Va(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hb(i,t){let e=Va(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vb(i,t){i.uniform1iv(this.addr,t)}function Gb(i,t){i.uniform2iv(this.addr,t)}function Wb(i,t){i.uniform3iv(this.addr,t)}function Xb(i,t){i.uniform4iv(this.addr,t)}function qb(i,t){i.uniform1uiv(this.addr,t)}function Yb(i,t){i.uniform2uiv(this.addr,t)}function $b(i,t){i.uniform3uiv(this.addr,t)}function Zb(i,t){i.uniform4uiv(this.addr,t)}function Jb(i,t,e){let n=this.cache,s=t.length,r=ju(e,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Li(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||yg,r[a])}function jb(i,t,e){let n=this.cache,s=t.length,r=ju(e,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Li(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Mg,r[a])}function Kb(i,t,e){let n=this.cache,s=t.length,r=ju(e,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Li(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||bg,r[a])}function Qb(i,t,e){let n=this.cache,s=t.length,r=ju(e,s);Pi(n,r)||(i.uniform1iv(this.addr,r),Li(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_g,r[a])}function t2(i){switch(i){case 5126:return Nb;case 35664:return Ob;case 35665:return Fb;case 35666:return Bb;case 35674:return zb;case 35675:return kb;case 35676:return Hb;case 5124:case 35670:return Vb;case 35667:case 35671:return Gb;case 35668:case 35672:return Wb;case 35669:case 35673:return Xb;case 5125:return qb;case 36294:return Yb;case 36295:return $b;case 36296:return Zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Jb;case 35679:case 36299:case 36307:return jb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return Qb}}var Yf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ub(e.type)}},$f=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t2(e.type)}},Zf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Cf=/(\w+)(\])?(\[|\.)?/g;function L0(i,t){i.seq.push(t),i.map[t.id]=t}function e2(i,t,e){let n=i.name,s=n.length;for(Cf.lastIndex=0;;){let r=Cf.exec(n),a=Cf.lastIndex,o=r[1],c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){L0(e,u===void 0?new Yf(o,i,t):new $f(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Zf(o),L0(e,d)),e=d}}}var Na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);e2(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function I0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var n2=37297,i2=0;function s2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function r2(i){let t=Xn.getPrimaries(Xn.workingColorSpace),e=Xn.getPrimaries(i),n;switch(t===e?n="":t===ru&&e===su?n="LinearDisplayP3ToLinearSRGB":t===su&&e===ru&&(n="LinearSRGBToLinearDisplayP3"),i){case Ur:case $u:return[n,"LinearTransferOETF"];case Fn:case Cd:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function D0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+s2(i.getShaderSource(t),a)}else return s}function o2(i,t){let e=r2(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function a2(i,t){let e;switch(t){case py:e="Linear";break;case my:e="Reinhard";break;case gy:e="OptimizedCineon";break;case Ad:e="ACESFilmic";break;case yy:e="AgX";break;case xy:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function l2(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(La).join(`
`)}function c2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(La).join(`
`)}function u2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function U0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function N0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jf(i){return i.replace(f2,p2)}var d2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function p2(i,t){let e=Mn[t];if(e===void 0){let n=d2.get(t);if(n!==void 0)e=Mn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Jf(e)}var m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function O0(i){return i.replace(m2,g2)}function g2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F0(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function x2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ig?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ir&&(t="SHADOWMAP_TYPE_VSM"),t}function y2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Oa:case Fa:t="ENVMAP_TYPE_CUBE";break;case qu:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fa:t="ENVMAP_MODE_REFRACTION";break}return t}function _2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Td:t="ENVMAP_BLENDING_MULTIPLY";break;case fy:t="ENVMAP_BLENDING_MIX";break;case dy:t="ENVMAP_BLENDING_ADD";break}return t}function M2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function b2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=x2(e),u=y2(e),h=v2(e),d=_2(e),p=M2(e),m=e.isWebGL2?"":l2(e),y=c2(e),_=u2(r),f=s.createProgram(),x,C,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(La).join(`
`),x.length>0&&(x+=`
`),C=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(La).join(`
`),C.length>0&&(C+=`
`)):(x=[F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),C=[m,F0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==so?"#define TONE_MAPPING":"",e.toneMapping!==so?Mn.tonemapping_pars_fragment:"",e.toneMapping!==so?a2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Mn.colorspace_pars_fragment,o2("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=Jf(a),a=U0(a,e),a=N0(a,e),o=Jf(o),o=U0(o,e),o=N0(o,e),a=O0(a),o=O0(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,C=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===n0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===n0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);let b=M+x+a,w=M+C+o,R=I0(s,s.VERTEX_SHADER,b),L=I0(s,s.FRAGMENT_SHADER,w);s.attachShader(f,R),s.attachShader(f,L),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function q(mt){if(i.debug.checkShaderErrors){let Ot=s.getProgramInfoLog(f).trim(),Z=s.getShaderInfoLog(R).trim(),ut=s.getShaderInfoLog(L).trim(),tt=!0,ht=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,R,L);else{let _t=D0(s,R,"vertex"),Dt=D0(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+Ot+`
`+_t+`
`+Dt)}else Ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ot):(Z===""||ut==="")&&(ht=!1);ht&&(mt.diagnostics={runnable:tt,programLog:Ot,vertexShader:{log:Z,prefix:x},fragmentShader:{log:ut,prefix:C}})}s.deleteShader(R),s.deleteShader(L),P=new Na(s,f),T=h2(s,f)}let P;this.getUniforms=function(){return P===void 0&&q(this),P};let T;this.getAttributes=function(){return T===void 0&&q(this),T};let lt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return lt===!1&&(lt=s.getProgramParameter(f,n2)),lt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i2++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=R,this.fragmentShader=L,this}var S2=0,jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kf(t),e.set(t,n)),n}},Kf=class{constructor(t){this.id=S2++,this.code=t,this.usedTimes=0}};function E2(i,t,e,n,s,r,a){let o=new Dl,c=new jf,u=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(P){return P===0?"uv":`uv${P}`}function f(P,T,lt,mt,Ot){let Z=mt.fog,ut=Ot.geometry,tt=P.isMeshStandardMaterial?mt.environment:null,ht=(P.isMeshStandardMaterial?e:t).get(P.envMap||tt),_t=ht&&ht.mapping===qu?ht.image.height:null,Dt=y[P.type];P.precision!==null&&(m=s.getMaxPrecision(P.precision),m!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",m,"instead."));let At=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Zt=At!==void 0?At.length:0,pe=0;ut.morphAttributes.position!==void 0&&(pe=1),ut.morphAttributes.normal!==void 0&&(pe=2),ut.morphAttributes.color!==void 0&&(pe=3);let Ct,se,ce,Me;if(Dt){let ke=cs[Dt];Ct=ke.vertexShader,se=ke.fragmentShader}else Ct=P.vertexShader,se=P.fragmentShader,c.update(P),ce=c.getVertexShaderID(P),Me=c.getFragmentShaderID(P);let we=i.getRenderTarget(),Ve=Ot.isInstancedMesh===!0,qe=Ot.isBatchedMesh===!0,De=!!P.map,Ye=!!P.matcap,nt=!!ht,_e=!!P.aoMap,Qt=!!P.lightMap,be=!!P.bumpMap,ft=!!P.normalMap,He=!!P.displacementMap,Pe=!!P.emissiveMap,O=!!P.metalnessMap,D=!!P.roughnessMap,St=P.anisotropy>0,le=P.clearcoat>0,he=P.iridescence>0,me=P.sheen>0,We=P.transmission>0,Re=St&&!!P.anisotropyMap,ze=le&&!!P.clearcoatMap,ye=le&&!!P.clearcoatNormalMap,$e=le&&!!P.clearcoatRoughnessMap,ge=he&&!!P.iridescenceMap,hn=he&&!!P.iridescenceThicknessMap,K=me&&!!P.sheenColorMap,fe=me&&!!P.sheenRoughnessMap,Jt=!!P.specularMap,it=!!P.specularColorMap,xt=!!P.specularIntensityMap,te=We&&!!P.transmissionMap,oe=We&&!!P.thicknessMap,ee=!!P.gradientMap,ot=!!P.alphaMap,G=P.alphaTest>0,Ft=!!P.alphaHash,kt=!!P.extensions,ae=!!ut.attributes.uv1,ie=!!ut.attributes.uv2,Le=!!ut.attributes.uv3,Kt=so;return P.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Kt=i.toneMapping),{isWebGL2:h,shaderID:Dt,shaderType:P.type,shaderName:P.name,vertexShader:Ct,fragmentShader:se,defines:P.defines,customVertexShaderID:ce,customFragmentShaderID:Me,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:m,batching:qe,instancing:Ve,instancingColor:Ve&&Ot.instanceColor!==null,supportsVertexTextures:p,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ur,map:De,matcap:Ye,envMap:nt,envMapMode:nt&&ht.mapping,envMapCubeUVHeight:_t,aoMap:_e,lightMap:Qt,bumpMap:be,normalMap:ft,displacementMap:p&&He,emissiveMap:Pe,normalMapObjectSpace:ft&&P.normalMapType===Py,normalMapTangentSpace:ft&&P.normalMapType===Yu,metalnessMap:O,roughnessMap:D,anisotropy:St,anisotropyMap:Re,clearcoat:le,clearcoatMap:ze,clearcoatNormalMap:ye,clearcoatRoughnessMap:$e,iridescence:he,iridescenceMap:ge,iridescenceThicknessMap:hn,sheen:me,sheenColorMap:K,sheenRoughnessMap:fe,specularMap:Jt,specularColorMap:it,specularIntensityMap:xt,transmission:We,transmissionMap:te,thicknessMap:oe,gradientMap:ee,opaque:P.transparent===!1&&P.blending===Da,alphaMap:ot,alphaTest:G,alphaHash:Ft,combine:P.combine,mapUv:De&&_(P.map.channel),aoMapUv:_e&&_(P.aoMap.channel),lightMapUv:Qt&&_(P.lightMap.channel),bumpMapUv:be&&_(P.bumpMap.channel),normalMapUv:ft&&_(P.normalMap.channel),displacementMapUv:He&&_(P.displacementMap.channel),emissiveMapUv:Pe&&_(P.emissiveMap.channel),metalnessMapUv:O&&_(P.metalnessMap.channel),roughnessMapUv:D&&_(P.roughnessMap.channel),anisotropyMapUv:Re&&_(P.anisotropyMap.channel),clearcoatMapUv:ze&&_(P.clearcoatMap.channel),clearcoatNormalMapUv:ye&&_(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&_(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(P.iridescenceMap.channel),iridescenceThicknessMapUv:hn&&_(P.iridescenceThicknessMap.channel),sheenColorMapUv:K&&_(P.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(P.sheenRoughnessMap.channel),specularMapUv:Jt&&_(P.specularMap.channel),specularColorMapUv:it&&_(P.specularColorMap.channel),specularIntensityMapUv:xt&&_(P.specularIntensityMap.channel),transmissionMapUv:te&&_(P.transmissionMap.channel),thicknessMapUv:oe&&_(P.thicknessMap.channel),alphaMapUv:ot&&_(P.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(ft||St),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,vertexUv1s:ae,vertexUv2s:ie,vertexUv3s:Le,pointsUvs:Ot.isPoints===!0&&!!ut.attributes.uv&&(De||ot),fog:!!Z,useFog:P.fog===!0,fogExp2:Z&&Z.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:Ot.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Zt,morphTextureStride:pe,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&lt.length>0,shadowMapType:i.shadowMap.type,toneMapping:Kt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:De&&P.map.isVideoTexture===!0&&Xn.getTransfer(P.map.colorSpace)===oi,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===pn,flipSided:P.side===ts,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionDerivatives:kt&&P.extensions.derivatives===!0,extensionFragDepth:kt&&P.extensions.fragDepth===!0,extensionDrawBuffers:kt&&P.extensions.drawBuffers===!0,extensionShaderTextureLOD:kt&&P.extensions.shaderTextureLOD===!0,extensionClipCullDistance:kt&&P.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()}}function x(P){let T=[];if(P.shaderID?T.push(P.shaderID):(T.push(P.customVertexShaderID),T.push(P.customFragmentShaderID)),P.defines!==void 0)for(let lt in P.defines)T.push(lt),T.push(P.defines[lt]);return P.isRawShaderMaterial===!1&&(C(T,P),M(T,P),T.push(i.outputColorSpace)),T.push(P.customProgramCacheKey),T.join()}function C(P,T){P.push(T.precision),P.push(T.outputColorSpace),P.push(T.envMapMode),P.push(T.envMapCubeUVHeight),P.push(T.mapUv),P.push(T.alphaMapUv),P.push(T.lightMapUv),P.push(T.aoMapUv),P.push(T.bumpMapUv),P.push(T.normalMapUv),P.push(T.displacementMapUv),P.push(T.emissiveMapUv),P.push(T.metalnessMapUv),P.push(T.roughnessMapUv),P.push(T.anisotropyMapUv),P.push(T.clearcoatMapUv),P.push(T.clearcoatNormalMapUv),P.push(T.clearcoatRoughnessMapUv),P.push(T.iridescenceMapUv),P.push(T.iridescenceThicknessMapUv),P.push(T.sheenColorMapUv),P.push(T.sheenRoughnessMapUv),P.push(T.specularMapUv),P.push(T.specularColorMapUv),P.push(T.specularIntensityMapUv),P.push(T.transmissionMapUv),P.push(T.thicknessMapUv),P.push(T.combine),P.push(T.fogExp2),P.push(T.sizeAttenuation),P.push(T.morphTargetsCount),P.push(T.morphAttributeCount),P.push(T.numDirLights),P.push(T.numPointLights),P.push(T.numSpotLights),P.push(T.numSpotLightMaps),P.push(T.numHemiLights),P.push(T.numRectAreaLights),P.push(T.numDirLightShadows),P.push(T.numPointLightShadows),P.push(T.numSpotLightShadows),P.push(T.numSpotLightShadowsWithMaps),P.push(T.numLightProbes),P.push(T.shadowMapType),P.push(T.toneMapping),P.push(T.numClippingPlanes),P.push(T.numClipIntersection),P.push(T.depthPacking)}function M(P,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),P.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),P.push(o.mask)}function b(P){let T=y[P.type],lt;if(T){let mt=cs[T];lt=Ju.clone(mt.uniforms)}else lt=P.uniforms;return lt}function w(P,T){let lt;for(let mt=0,Ot=u.length;mt<Ot;mt++){let Z=u[mt];if(Z.cacheKey===T){lt=Z,++lt.usedTimes;break}}return lt===void 0&&(lt=new b2(i,T,P,r),u.push(lt)),lt}function R(P){if(--P.usedTimes===0){let T=u.indexOf(P);u[T]=u[u.length-1],u.pop(),P.destroy()}}function L(P){c.remove(P)}function q(){c.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:b,acquireProgram:w,releaseProgram:R,releaseShaderCache:L,programs:u,dispose:q}}function w2(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function T2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function B0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function z0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,p,m,y,_,f){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:m,groupOrder:y,renderOrder:d.renderOrder,z:_,group:f},i[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=m,x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=_,x.group=f),t++,x}function o(d,p,m,y,_,f){let x=a(d,p,m,y,_,f);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):e.push(x)}function c(d,p,m,y,_,f){let x=a(d,p,m,y,_,f);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,p){e.length>1&&e.sort(d||T2),n.length>1&&n.sort(p||B0),s.length>1&&s.sort(p||B0)}function h(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:u}}function A2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new z0,i.set(n,[a])):s>=r.length?(a=new z0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function R2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new on};break;case"SpotLight":e={position:new V,direction:new V,color:new on,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new on,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new on,groundColor:new on};break;case"RectAreaLight":e={color:new on,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function C2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var P2=0;function L2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I2(i,t){let e=new R2,n=C2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new V);let r=new V,a=new Nn,o=new Nn;function c(h,d){let p=0,m=0,y=0;for(let mt=0;mt<9;mt++)s.probe[mt].set(0,0,0);let _=0,f=0,x=0,C=0,M=0,b=0,w=0,R=0,L=0,q=0,P=0;h.sort(L2);let T=d===!0?Math.PI:1;for(let mt=0,Ot=h.length;mt<Ot;mt++){let Z=h[mt],ut=Z.color,tt=Z.intensity,ht=Z.distance,_t=Z.shadow&&Z.shadow.map?Z.shadow.map.texture:null;if(Z.isAmbientLight)p+=ut.r*tt*T,m+=ut.g*tt*T,y+=ut.b*tt*T;else if(Z.isLightProbe){for(let Dt=0;Dt<9;Dt++)s.probe[Dt].addScaledVector(Z.sh.coefficients[Dt],tt);P++}else if(Z.isDirectionalLight){let Dt=e.get(Z);if(Dt.color.copy(Z.color).multiplyScalar(Z.intensity*T),Z.castShadow){let At=Z.shadow,Zt=n.get(Z);Zt.shadowBias=At.bias,Zt.shadowNormalBias=At.normalBias,Zt.shadowRadius=At.radius,Zt.shadowMapSize=At.mapSize,s.directionalShadow[_]=Zt,s.directionalShadowMap[_]=_t,s.directionalShadowMatrix[_]=Z.shadow.matrix,b++}s.directional[_]=Dt,_++}else if(Z.isSpotLight){let Dt=e.get(Z);Dt.position.setFromMatrixPosition(Z.matrixWorld),Dt.color.copy(ut).multiplyScalar(tt*T),Dt.distance=ht,Dt.coneCos=Math.cos(Z.angle),Dt.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),Dt.decay=Z.decay,s.spot[x]=Dt;let At=Z.shadow;if(Z.map&&(s.spotLightMap[L]=Z.map,L++,At.updateMatrices(Z),Z.castShadow&&q++),s.spotLightMatrix[x]=At.matrix,Z.castShadow){let Zt=n.get(Z);Zt.shadowBias=At.bias,Zt.shadowNormalBias=At.normalBias,Zt.shadowRadius=At.radius,Zt.shadowMapSize=At.mapSize,s.spotShadow[x]=Zt,s.spotShadowMap[x]=_t,R++}x++}else if(Z.isRectAreaLight){let Dt=e.get(Z);Dt.color.copy(ut).multiplyScalar(tt),Dt.halfWidth.set(Z.width*.5,0,0),Dt.halfHeight.set(0,Z.height*.5,0),s.rectArea[C]=Dt,C++}else if(Z.isPointLight){let Dt=e.get(Z);if(Dt.color.copy(Z.color).multiplyScalar(Z.intensity*T),Dt.distance=Z.distance,Dt.decay=Z.decay,Z.castShadow){let At=Z.shadow,Zt=n.get(Z);Zt.shadowBias=At.bias,Zt.shadowNormalBias=At.normalBias,Zt.shadowRadius=At.radius,Zt.shadowMapSize=At.mapSize,Zt.shadowCameraNear=At.camera.near,Zt.shadowCameraFar=At.camera.far,s.pointShadow[f]=Zt,s.pointShadowMap[f]=_t,s.pointShadowMatrix[f]=Z.shadow.matrix,w++}s.point[f]=Dt,f++}else if(Z.isHemisphereLight){let Dt=e.get(Z);Dt.skyColor.copy(Z.color).multiplyScalar(tt*T),Dt.groundColor.copy(Z.groundColor).multiplyScalar(tt*T),s.hemi[M]=Dt,M++}}C>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=m,s.ambient[2]=y;let lt=s.hash;(lt.directionalLength!==_||lt.pointLength!==f||lt.spotLength!==x||lt.rectAreaLength!==C||lt.hemiLength!==M||lt.numDirectionalShadows!==b||lt.numPointShadows!==w||lt.numSpotShadows!==R||lt.numSpotMaps!==L||lt.numLightProbes!==P)&&(s.directional.length=_,s.spot.length=x,s.rectArea.length=C,s.point.length=f,s.hemi.length=M,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=w,s.pointShadowMap.length=w,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=w,s.spotLightMatrix.length=R+L-q,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=q,s.numLightProbes=P,lt.directionalLength=_,lt.pointLength=f,lt.spotLength=x,lt.rectAreaLength=C,lt.hemiLength=M,lt.numDirectionalShadows=b,lt.numPointShadows=w,lt.numSpotShadows=R,lt.numSpotMaps=L,lt.numLightProbes=P,s.version=P2++)}function u(h,d){let p=0,m=0,y=0,_=0,f=0,x=d.matrixWorldInverse;for(let C=0,M=h.length;C<M;C++){let b=h[C];if(b.isDirectionalLight){let w=s.directional[p];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(x),p++}else if(b.isSpotLight){let w=s.spot[y];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(x),y++}else if(b.isRectAreaLight){let w=s.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),o.identity(),a.copy(b.matrixWorld),a.premultiply(x),o.extractRotation(a),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let w=s.point[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(x),m++}else if(b.isHemisphereLight){let w=s.hemi[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(x),f++}}}return{setup:c,setupView:u,state:s}}function k0(i,t){let e=new I2(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(d){n.push(d)}function o(d){s.push(d)}function c(d){e.setup(n,d)}function u(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function D2(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new k0(i,t),e.set(r,[c])):a>=o.length?(c=new k0(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Qf=class extends mr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ry,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},td=class extends mr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},U2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N2=`uniform sampler2D shadow_pass;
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
}`;function O2(i,t,e){let n=new Ul,s=new xe,r=new xe,a=new Bn,o=new Qf({depthPacking:Cy}),c=new td,u={},h=e.maxTextureSize,d={[oo]:ts,[ts]:oo,[pn]:pn},p=new As({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:U2,fragmentShader:N2}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let y=new Cn;y.setAttribute("position",new $n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Je(y,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ig;let x=this.type;this.render=function(R,L,q){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||R.length===0)return;let P=i.getRenderTarget(),T=i.getActiveCubeFace(),lt=i.getActiveMipmapLevel(),mt=i.state;mt.setBlending(io),mt.buffers.color.setClear(1,1,1,1),mt.buffers.depth.setTest(!0),mt.setScissorTest(!1);let Ot=x!==Ir&&this.type===Ir,Z=x===Ir&&this.type!==Ir;for(let ut=0,tt=R.length;ut<tt;ut++){let ht=R[ut],_t=ht.shadow;if(_t===void 0){console.warn("THREE.WebGLShadowMap:",ht,"has no shadow.");continue}if(_t.autoUpdate===!1&&_t.needsUpdate===!1)continue;s.copy(_t.mapSize);let Dt=_t.getFrameExtents();if(s.multiply(Dt),r.copy(_t.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Dt.x),s.x=r.x*Dt.x,_t.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Dt.y),s.y=r.y*Dt.y,_t.mapSize.y=r.y)),_t.map===null||Ot===!0||Z===!0){let Zt=this.type!==Ir?{minFilter:Ri,magFilter:Ri}:{};_t.map!==null&&_t.map.dispose(),_t.map=new Nr(s.x,s.y,Zt),_t.map.texture.name=ht.name+".shadowMap",_t.camera.updateProjectionMatrix()}i.setRenderTarget(_t.map),i.clear();let At=_t.getViewportCount();for(let Zt=0;Zt<At;Zt++){let pe=_t.getViewport(Zt);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),mt.viewport(a),_t.updateMatrices(ht,Zt),n=_t.getFrustum(),b(L,q,_t.camera,ht,this.type)}_t.isPointLightShadow!==!0&&this.type===Ir&&C(_t,q),_t.needsUpdate=!1}x=this.type,f.needsUpdate=!1,i.setRenderTarget(P,T,lt)};function C(R,L){let q=t.update(_);p.defines.VSM_SAMPLES!==R.blurSamples&&(p.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Nr(s.x,s.y)),p.uniforms.shadow_pass.value=R.map.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(L,null,q,p,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(L,null,q,m,_,null)}function M(R,L,q,P){let T=null,lt=q.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(lt!==void 0)T=lt;else if(T=q.isPointLight===!0?c:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let mt=T.uuid,Ot=L.uuid,Z=u[mt];Z===void 0&&(Z={},u[mt]=Z);let ut=Z[Ot];ut===void 0&&(ut=T.clone(),Z[Ot]=ut,L.addEventListener("dispose",w)),T=ut}if(T.visible=L.visible,T.wireframe=L.wireframe,P===Ir?T.side=L.shadowSide!==null?L.shadowSide:L.side:T.side=L.shadowSide!==null?L.shadowSide:d[L.side],T.alphaMap=L.alphaMap,T.alphaTest=L.alphaTest,T.map=L.map,T.clipShadows=L.clipShadows,T.clippingPlanes=L.clippingPlanes,T.clipIntersection=L.clipIntersection,T.displacementMap=L.displacementMap,T.displacementScale=L.displacementScale,T.displacementBias=L.displacementBias,T.wireframeLinewidth=L.wireframeLinewidth,T.linewidth=L.linewidth,q.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let mt=i.properties.get(T);mt.light=q}return T}function b(R,L,q,P,T){if(R.visible===!1)return;if(R.layers.test(L.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&T===Ir)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld);let Ot=t.update(R),Z=R.material;if(Array.isArray(Z)){let ut=Ot.groups;for(let tt=0,ht=ut.length;tt<ht;tt++){let _t=ut[tt],Dt=Z[_t.materialIndex];if(Dt&&Dt.visible){let At=M(R,Dt,P,T);R.onBeforeShadow(i,R,L,q,Ot,At,_t),i.renderBufferDirect(q,null,Ot,At,R,_t),R.onAfterShadow(i,R,L,q,Ot,At,_t)}}}else if(Z.visible){let ut=M(R,Z,P,T);R.onBeforeShadow(i,R,L,q,Ot,ut,null),i.renderBufferDirect(q,null,Ot,ut,R,null),R.onAfterShadow(i,R,L,q,Ot,ut,null)}}let mt=R.children;for(let Ot=0,Z=mt.length;Ot<Z;Ot++)b(mt[Ot],L,q,P,T)}function w(R){R.target.removeEventListener("dispose",w);for(let q in u){let P=u[q],T=R.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function F2(i,t,e){let n=e.isWebGL2;function s(){let G=!1,Ft=new Bn,kt=null,ae=new Bn(0,0,0,0);return{setMask:function(ie){kt!==ie&&!G&&(i.colorMask(ie,ie,ie,ie),kt=ie)},setLocked:function(ie){G=ie},setClear:function(ie,Le,Kt,Ie,ke){ke===!0&&(ie*=Ie,Le*=Ie,Kt*=Ie),Ft.set(ie,Le,Kt,Ie),ae.equals(Ft)===!1&&(i.clearColor(ie,Le,Kt,Ie),ae.copy(Ft))},reset:function(){G=!1,kt=null,ae.set(-1,0,0,0)}}}function r(){let G=!1,Ft=null,kt=null,ae=null;return{setTest:function(ie){ie?qe(i.DEPTH_TEST):De(i.DEPTH_TEST)},setMask:function(ie){Ft!==ie&&!G&&(i.depthMask(ie),Ft=ie)},setFunc:function(ie){if(kt!==ie){switch(ie){case ry:i.depthFunc(i.NEVER);break;case oy:i.depthFunc(i.ALWAYS);break;case ay:i.depthFunc(i.LESS);break;case tu:i.depthFunc(i.LEQUAL);break;case ly:i.depthFunc(i.EQUAL);break;case cy:i.depthFunc(i.GEQUAL);break;case uy:i.depthFunc(i.GREATER);break;case hy:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=ie}},setLocked:function(ie){G=ie},setClear:function(ie){ae!==ie&&(i.clearDepth(ie),ae=ie)},reset:function(){G=!1,Ft=null,kt=null,ae=null}}}function a(){let G=!1,Ft=null,kt=null,ae=null,ie=null,Le=null,Kt=null,Ie=null,ke=null;return{setTest:function(Fe){G||(Fe?qe(i.STENCIL_TEST):De(i.STENCIL_TEST))},setMask:function(Fe){Ft!==Fe&&!G&&(i.stencilMask(Fe),Ft=Fe)},setFunc:function(Fe,an,mn){(kt!==Fe||ae!==an||ie!==mn)&&(i.stencilFunc(Fe,an,mn),kt=Fe,ae=an,ie=mn)},setOp:function(Fe,an,mn){(Le!==Fe||Kt!==an||Ie!==mn)&&(i.stencilOp(Fe,an,mn),Le=Fe,Kt=an,Ie=mn)},setLocked:function(Fe){G=Fe},setClear:function(Fe){ke!==Fe&&(i.clearStencil(Fe),ke=Fe)},reset:function(){G=!1,Ft=null,kt=null,ae=null,ie=null,Le=null,Kt=null,Ie=null,ke=null}}}let o=new s,c=new r,u=new a,h=new WeakMap,d=new WeakMap,p={},m={},y=new WeakMap,_=[],f=null,x=!1,C=null,M=null,b=null,w=null,R=null,L=null,q=null,P=new on(0,0,0),T=0,lt=!1,mt=null,Ot=null,Z=null,ut=null,tt=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),_t=!1,Dt=0,At=i.getParameter(i.VERSION);At.indexOf("WebGL")!==-1?(Dt=parseFloat(/^WebGL (\d)/.exec(At)[1]),_t=Dt>=1):At.indexOf("OpenGL ES")!==-1&&(Dt=parseFloat(/^OpenGL ES (\d)/.exec(At)[1]),_t=Dt>=2);let Zt=null,pe={},Ct=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),ce=new Bn().fromArray(Ct),Me=new Bn().fromArray(se);function we(G,Ft,kt,ae){let ie=new Uint8Array(4),Le=i.createTexture();i.bindTexture(G,Le),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<kt;Kt++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ft,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(Ft+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return Le}let Ve={};Ve[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ve[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),qe(i.DEPTH_TEST),c.setFunc(tu),Pe(!1),O(_m),qe(i.CULL_FACE),ft(io);function qe(G){p[G]!==!0&&(i.enable(G),p[G]=!0)}function De(G){p[G]!==!1&&(i.disable(G),p[G]=!1)}function Ye(G,Ft){return m[G]!==Ft?(i.bindFramebuffer(G,Ft),m[G]=Ft,n&&(G===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Ft),G===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Ft)),!0):!1}function nt(G,Ft){let kt=_,ae=!1;if(G)if(kt=y.get(Ft),kt===void 0&&(kt=[],y.set(Ft,kt)),G.isWebGLMultipleRenderTargets){let ie=G.texture;if(kt.length!==ie.length||kt[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,Kt=ie.length;Le<Kt;Le++)kt[Le]=i.COLOR_ATTACHMENT0+Le;kt.length=ie.length,ae=!0}}else kt[0]!==i.COLOR_ATTACHMENT0&&(kt[0]=i.COLOR_ATTACHMENT0,ae=!0);else kt[0]!==i.BACK&&(kt[0]=i.BACK,ae=!0);ae&&(e.isWebGL2?i.drawBuffers(kt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(kt))}function _e(G){return f!==G?(i.useProgram(G),f=G,!0):!1}let Qt={[Co]:i.FUNC_ADD,[Wx]:i.FUNC_SUBTRACT,[Xx]:i.FUNC_REVERSE_SUBTRACT};if(n)Qt[Em]=i.MIN,Qt[wm]=i.MAX;else{let G=t.get("EXT_blend_minmax");G!==null&&(Qt[Em]=G.MIN_EXT,Qt[wm]=G.MAX_EXT)}let be={[qx]:i.ZERO,[Yx]:i.ONE,[$x]:i.SRC_COLOR,[Nf]:i.SRC_ALPHA,[ty]:i.SRC_ALPHA_SATURATE,[Kx]:i.DST_COLOR,[Jx]:i.DST_ALPHA,[Zx]:i.ONE_MINUS_SRC_COLOR,[Of]:i.ONE_MINUS_SRC_ALPHA,[Qx]:i.ONE_MINUS_DST_COLOR,[jx]:i.ONE_MINUS_DST_ALPHA,[ey]:i.CONSTANT_COLOR,[ny]:i.ONE_MINUS_CONSTANT_COLOR,[iy]:i.CONSTANT_ALPHA,[sy]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(G,Ft,kt,ae,ie,Le,Kt,Ie,ke,Fe){if(G===io){x===!0&&(De(i.BLEND),x=!1);return}if(x===!1&&(qe(i.BLEND),x=!0),G!==Gx){if(G!==C||Fe!==lt){if((M!==Co||R!==Co)&&(i.blendEquation(i.FUNC_ADD),M=Co,R=Co),Fe)switch(G){case Da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mm:i.blendFunc(i.ONE,i.ONE);break;case bm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case bm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}b=null,w=null,L=null,q=null,P.set(0,0,0),T=0,C=G,lt=Fe}return}ie=ie||Ft,Le=Le||kt,Kt=Kt||ae,(Ft!==M||ie!==R)&&(i.blendEquationSeparate(Qt[Ft],Qt[ie]),M=Ft,R=ie),(kt!==b||ae!==w||Le!==L||Kt!==q)&&(i.blendFuncSeparate(be[kt],be[ae],be[Le],be[Kt]),b=kt,w=ae,L=Le,q=Kt),(Ie.equals(P)===!1||ke!==T)&&(i.blendColor(Ie.r,Ie.g,Ie.b,ke),P.copy(Ie),T=ke),C=G,lt=!1}function He(G,Ft){G.side===pn?De(i.CULL_FACE):qe(i.CULL_FACE);let kt=G.side===ts;Ft&&(kt=!kt),Pe(kt),G.blending===Da&&G.transparent===!1?ft(io):ft(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),o.setMask(G.colorWrite);let ae=G.stencilWrite;u.setTest(ae),ae&&(u.setMask(G.stencilWriteMask),u.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),u.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),St(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?qe(i.SAMPLE_ALPHA_TO_COVERAGE):De(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(G){mt!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),mt=G)}function O(G){G!==Hx?(qe(i.CULL_FACE),G!==Ot&&(G===_m?i.cullFace(i.BACK):G===Vx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):De(i.CULL_FACE),Ot=G}function D(G){G!==Z&&(_t&&i.lineWidth(G),Z=G)}function St(G,Ft,kt){G?(qe(i.POLYGON_OFFSET_FILL),(ut!==Ft||tt!==kt)&&(i.polygonOffset(Ft,kt),ut=Ft,tt=kt)):De(i.POLYGON_OFFSET_FILL)}function le(G){G?qe(i.SCISSOR_TEST):De(i.SCISSOR_TEST)}function he(G){G===void 0&&(G=i.TEXTURE0+ht-1),Zt!==G&&(i.activeTexture(G),Zt=G)}function me(G,Ft,kt){kt===void 0&&(Zt===null?kt=i.TEXTURE0+ht-1:kt=Zt);let ae=pe[kt];ae===void 0&&(ae={type:void 0,texture:void 0},pe[kt]=ae),(ae.type!==G||ae.texture!==Ft)&&(Zt!==kt&&(i.activeTexture(kt),Zt=kt),i.bindTexture(G,Ft||Ve[G]),ae.type=G,ae.texture=Ft)}function We(){let G=pe[Zt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ze(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function $e(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ge(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function hn(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Jt(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function it(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(G){ce.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ce.copy(G))}function te(G){Me.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Me.copy(G))}function oe(G,Ft){let kt=d.get(Ft);kt===void 0&&(kt=new WeakMap,d.set(Ft,kt));let ae=kt.get(G);ae===void 0&&(ae=i.getUniformBlockIndex(Ft,G.name),kt.set(G,ae))}function ee(G,Ft){let ae=d.get(Ft).get(G);h.get(Ft)!==ae&&(i.uniformBlockBinding(Ft,ae,G.__bindingPointIndex),h.set(Ft,ae))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},Zt=null,pe={},m={},y=new WeakMap,_=[],f=null,x=!1,C=null,M=null,b=null,w=null,R=null,L=null,q=null,P=new on(0,0,0),T=0,lt=!1,mt=null,Ot=null,Z=null,ut=null,tt=null,ce.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:qe,disable:De,bindFramebuffer:Ye,drawBuffers:nt,useProgram:_e,setBlending:ft,setMaterial:He,setFlipSided:Pe,setCullFace:O,setLineWidth:D,setPolygonOffset:St,setScissorTest:le,activeTexture:he,bindTexture:me,unbindTexture:We,compressedTexImage2D:Re,compressedTexImage3D:ze,texImage2D:Jt,texImage3D:it,updateUBOMapping:oe,uniformBlockBinding:ee,texStorage2D:K,texStorage3D:fe,texSubImage2D:ye,texSubImage3D:$e,compressedTexSubImage2D:ge,compressedTexSubImage3D:hn,scissor:xt,viewport:te,reset:ot}}function B2(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,D){return m?new OffscreenCanvas(O,D):lu("canvas")}function _(O,D,St,le){let he=1;if((O.width>le||O.height>le)&&(he=le/Math.max(O.width,O.height)),he<1||D===!0)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap){let me=D?au:Math.floor,We=me(he*O.width),Re=me(he*O.height);d===void 0&&(d=y(We,Re));let ze=St?y(We,Re):d;return ze.width=We,ze.height=Re,ze.getContext("2d").drawImage(O,0,0,We,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+We+"x"+Re+")."),ze}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),O;return O}function f(O){return Vf(O.width)&&Vf(O.height)}function x(O){return o?!1:O.wrapS!==js||O.wrapT!==js||O.minFilter!==Ri&&O.minFilter!==ms}function C(O,D){return O.generateMipmaps&&D&&O.minFilter!==Ri&&O.minFilter!==ms}function M(O){i.generateMipmap(O)}function b(O,D,St,le,he=!1){if(o===!1)return D;if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let me=D;if(D===i.RED&&(St===i.FLOAT&&(me=i.R32F),St===i.HALF_FLOAT&&(me=i.R16F),St===i.UNSIGNED_BYTE&&(me=i.R8)),D===i.RED_INTEGER&&(St===i.UNSIGNED_BYTE&&(me=i.R8UI),St===i.UNSIGNED_SHORT&&(me=i.R16UI),St===i.UNSIGNED_INT&&(me=i.R32UI),St===i.BYTE&&(me=i.R8I),St===i.SHORT&&(me=i.R16I),St===i.INT&&(me=i.R32I)),D===i.RG&&(St===i.FLOAT&&(me=i.RG32F),St===i.HALF_FLOAT&&(me=i.RG16F),St===i.UNSIGNED_BYTE&&(me=i.RG8)),D===i.RGBA){let We=he?iu:Xn.getTransfer(le);St===i.FLOAT&&(me=i.RGBA32F),St===i.HALF_FLOAT&&(me=i.RGBA16F),St===i.UNSIGNED_BYTE&&(me=We===oi?i.SRGB8_ALPHA8:i.RGBA8),St===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),St===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&t.get("EXT_color_buffer_float"),me}function w(O,D,St){return C(O,St)===!0||O.isFramebufferTexture&&O.minFilter!==Ri&&O.minFilter!==ms?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function R(O){return O===Ri||O===Tm||O===tf?i.NEAREST:i.LINEAR}function L(O){let D=O.target;D.removeEventListener("dispose",L),P(D),D.isVideoTexture&&h.delete(D)}function q(O){let D=O.target;D.removeEventListener("dispose",q),lt(D)}function P(O){let D=n.get(O);if(D.__webglInit===void 0)return;let St=O.source,le=p.get(St);if(le){let he=le[D.__cacheKey];he.usedTimes--,he.usedTimes===0&&T(O),Object.keys(le).length===0&&p.delete(St)}n.remove(O)}function T(O){let D=n.get(O);i.deleteTexture(D.__webglTexture);let St=O.source,le=p.get(St);delete le[D.__cacheKey],a.memory.textures--}function lt(O){let D=O.texture,St=n.get(O),le=n.get(D);if(le.__webglTexture!==void 0&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(St.__webglFramebuffer[he]))for(let me=0;me<St.__webglFramebuffer[he].length;me++)i.deleteFramebuffer(St.__webglFramebuffer[he][me]);else i.deleteFramebuffer(St.__webglFramebuffer[he]);St.__webglDepthbuffer&&i.deleteRenderbuffer(St.__webglDepthbuffer[he])}else{if(Array.isArray(St.__webglFramebuffer))for(let he=0;he<St.__webglFramebuffer.length;he++)i.deleteFramebuffer(St.__webglFramebuffer[he]);else i.deleteFramebuffer(St.__webglFramebuffer);if(St.__webglDepthbuffer&&i.deleteRenderbuffer(St.__webglDepthbuffer),St.__webglMultisampledFramebuffer&&i.deleteFramebuffer(St.__webglMultisampledFramebuffer),St.__webglColorRenderbuffer)for(let he=0;he<St.__webglColorRenderbuffer.length;he++)St.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(St.__webglColorRenderbuffer[he]);St.__webglDepthRenderbuffer&&i.deleteRenderbuffer(St.__webglDepthRenderbuffer)}if(O.isWebGLMultipleRenderTargets)for(let he=0,me=D.length;he<me;he++){let We=n.get(D[he]);We.__webglTexture&&(i.deleteTexture(We.__webglTexture),a.memory.textures--),n.remove(D[he])}n.remove(D),n.remove(O)}let mt=0;function Ot(){mt=0}function Z(){let O=mt;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),mt+=1,O}function ut(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function tt(O,D){let St=n.get(O);if(O.isVideoTexture&&He(O),O.isRenderTargetTexture===!1&&O.version>0&&St.__version!==O.version){let le=O.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(St,O,D);return}}e.bindTexture(i.TEXTURE_2D,St.__webglTexture,i.TEXTURE0+D)}function ht(O,D){let St=n.get(O);if(O.version>0&&St.__version!==O.version){ce(St,O,D);return}e.bindTexture(i.TEXTURE_2D_ARRAY,St.__webglTexture,i.TEXTURE0+D)}function _t(O,D){let St=n.get(O);if(O.version>0&&St.__version!==O.version){ce(St,O,D);return}e.bindTexture(i.TEXTURE_3D,St.__webglTexture,i.TEXTURE0+D)}function Dt(O,D){let St=n.get(O);if(O.version>0&&St.__version!==O.version){Me(St,O,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture,i.TEXTURE0+D)}let At={[ao]:i.REPEAT,[js]:i.CLAMP_TO_EDGE,[zf]:i.MIRRORED_REPEAT},Zt={[Ri]:i.NEAREST,[Tm]:i.NEAREST_MIPMAP_NEAREST,[tf]:i.NEAREST_MIPMAP_LINEAR,[ms]:i.LINEAR,[vy]:i.LINEAR_MIPMAP_NEAREST,[Pl]:i.LINEAR_MIPMAP_LINEAR},pe={[Ly]:i.NEVER,[Fy]:i.ALWAYS,[Iy]:i.LESS,[dg]:i.LEQUAL,[Dy]:i.EQUAL,[Oy]:i.GEQUAL,[Uy]:i.GREATER,[Ny]:i.NOTEQUAL};function Ct(O,D,St){if(St?(i.texParameteri(O,i.TEXTURE_WRAP_S,At[D.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,At[D.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,At[D.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,Zt[D.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,Zt[D.minFilter])):(i.texParameteri(O,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(O,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(D.wrapS!==js||D.wrapT!==js)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(O,i.TEXTURE_MAG_FILTER,R(D.magFilter)),i.texParameteri(O,i.TEXTURE_MIN_FILTER,R(D.minFilter)),D.minFilter!==Ri&&D.minFilter!==ms&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),D.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,pe[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let le=t.get("EXT_texture_filter_anisotropic");if(D.magFilter===Ri||D.minFilter!==tf&&D.minFilter!==Pl||D.type===no&&t.has("OES_texture_float_linear")===!1||o===!1&&D.type===Ll&&t.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(i.texParameterf(O,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function se(O,D){let St=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",L));let le=D.source,he=p.get(le);he===void 0&&(he={},p.set(le,he));let me=ut(D);if(me!==O.__cacheKey){he[me]===void 0&&(he[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,St=!0),he[me].usedTimes++;let We=he[O.__cacheKey];We!==void 0&&(he[O.__cacheKey].usedTimes--,We.usedTimes===0&&T(D)),O.__cacheKey=me,O.__webglTexture=he[me].texture}return St}function ce(O,D,St){let le=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(le=i.TEXTURE_3D);let he=se(O,D),me=D.source;e.bindTexture(le,O.__webglTexture,i.TEXTURE0+St);let We=n.get(me);if(me.version!==We.__version||he===!0){e.activeTexture(i.TEXTURE0+St);let Re=Xn.getPrimaries(Xn.workingColorSpace),ze=D.colorSpace===ks?null:Xn.getPrimaries(D.colorSpace),ye=D.colorSpace===ks||Re===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let $e=x(D)&&f(D.image)===!1,ge=_(D.image,$e,!1,s.maxTextureSize);ge=Pe(D,ge);let hn=f(ge)||o,K=r.convert(D.format,D.colorSpace),fe=r.convert(D.type),Jt=b(D.internalFormat,K,fe,D.colorSpace,D.isVideoTexture);Ct(le,D,hn);let it,xt=D.mipmaps,te=o&&D.isVideoTexture!==!0&&Jt!==hg,oe=We.__version===void 0||he===!0,ee=w(D,ge,hn);if(D.isDepthTexture)Jt=i.DEPTH_COMPONENT,o?D.type===no?Jt=i.DEPTH_COMPONENT32F:D.type===eo?Jt=i.DEPTH_COMPONENT24:D.type===Lo?Jt=i.DEPTH24_STENCIL8:Jt=i.DEPTH_COMPONENT16:D.type===no&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Io&&Jt===i.DEPTH_COMPONENT&&D.type!==Rd&&D.type!==eo&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=eo,fe=r.convert(D.type)),D.format===Ba&&Jt===i.DEPTH_COMPONENT&&(Jt=i.DEPTH_STENCIL,D.type!==Lo&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=Lo,fe=r.convert(D.type))),oe&&(te?e.texStorage2D(i.TEXTURE_2D,1,Jt,ge.width,ge.height):e.texImage2D(i.TEXTURE_2D,0,Jt,ge.width,ge.height,0,K,fe,null));else if(D.isDataTexture)if(xt.length>0&&hn){te&&oe&&e.texStorage2D(i.TEXTURE_2D,ee,Jt,xt[0].width,xt[0].height);for(let ot=0,G=xt.length;ot<G;ot++)it=xt[ot],te?e.texSubImage2D(i.TEXTURE_2D,ot,0,0,it.width,it.height,K,fe,it.data):e.texImage2D(i.TEXTURE_2D,ot,Jt,it.width,it.height,0,K,fe,it.data);D.generateMipmaps=!1}else te?(oe&&e.texStorage2D(i.TEXTURE_2D,ee,Jt,ge.width,ge.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ge.width,ge.height,K,fe,ge.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,ge.width,ge.height,0,K,fe,ge.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){te&&oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,Jt,xt[0].width,xt[0].height,ge.depth);for(let ot=0,G=xt.length;ot<G;ot++)it=xt[ot],D.format!==Ks?K!==null?te?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,it.width,it.height,ge.depth,K,it.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,Jt,it.width,it.height,ge.depth,0,it.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,it.width,it.height,ge.depth,K,fe,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,Jt,it.width,it.height,ge.depth,0,K,fe,it.data)}else{te&&oe&&e.texStorage2D(i.TEXTURE_2D,ee,Jt,xt[0].width,xt[0].height);for(let ot=0,G=xt.length;ot<G;ot++)it=xt[ot],D.format!==Ks?K!==null?te?e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,it.width,it.height,K,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,Jt,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?e.texSubImage2D(i.TEXTURE_2D,ot,0,0,it.width,it.height,K,fe,it.data):e.texImage2D(i.TEXTURE_2D,ot,Jt,it.width,it.height,0,K,fe,it.data)}else if(D.isDataArrayTexture)te?(oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,Jt,ge.width,ge.height,ge.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,K,fe,ge.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,ge.width,ge.height,ge.depth,0,K,fe,ge.data);else if(D.isData3DTexture)te?(oe&&e.texStorage3D(i.TEXTURE_3D,ee,Jt,ge.width,ge.height,ge.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,K,fe,ge.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,ge.width,ge.height,ge.depth,0,K,fe,ge.data);else if(D.isFramebufferTexture){if(oe)if(te)e.texStorage2D(i.TEXTURE_2D,ee,Jt,ge.width,ge.height);else{let ot=ge.width,G=ge.height;for(let Ft=0;Ft<ee;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,Jt,ot,G,0,K,fe,null),ot>>=1,G>>=1}}else if(xt.length>0&&hn){te&&oe&&e.texStorage2D(i.TEXTURE_2D,ee,Jt,xt[0].width,xt[0].height);for(let ot=0,G=xt.length;ot<G;ot++)it=xt[ot],te?e.texSubImage2D(i.TEXTURE_2D,ot,0,0,K,fe,it):e.texImage2D(i.TEXTURE_2D,ot,Jt,K,fe,it);D.generateMipmaps=!1}else te?(oe&&e.texStorage2D(i.TEXTURE_2D,ee,Jt,ge.width,ge.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,K,fe,ge)):e.texImage2D(i.TEXTURE_2D,0,Jt,K,fe,ge);C(D,hn)&&M(le),We.__version=me.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Me(O,D,St){if(D.image.length!==6)return;let le=se(O,D),he=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+St);let me=n.get(he);if(he.version!==me.__version||le===!0){e.activeTexture(i.TEXTURE0+St);let We=Xn.getPrimaries(Xn.workingColorSpace),Re=D.colorSpace===ks?null:Xn.getPrimaries(D.colorSpace),ze=D.colorSpace===ks||We===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let ye=D.isCompressedTexture||D.image[0].isCompressedTexture,$e=D.image[0]&&D.image[0].isDataTexture,ge=[];for(let ot=0;ot<6;ot++)!ye&&!$e?ge[ot]=_(D.image[ot],!1,!0,s.maxCubemapSize):ge[ot]=$e?D.image[ot].image:D.image[ot],ge[ot]=Pe(D,ge[ot]);let hn=ge[0],K=f(hn)||o,fe=r.convert(D.format,D.colorSpace),Jt=r.convert(D.type),it=b(D.internalFormat,fe,Jt,D.colorSpace),xt=o&&D.isVideoTexture!==!0,te=me.__version===void 0||le===!0,oe=w(D,hn,K);Ct(i.TEXTURE_CUBE_MAP,D,K);let ee;if(ye){xt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,it,hn.width,hn.height);for(let ot=0;ot<6;ot++){ee=ge[ot].mipmaps;for(let G=0;G<ee.length;G++){let Ft=ee[G];D.format!==Ks?fe!==null?xt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,G,0,0,Ft.width,Ft.height,fe,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,G,it,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,G,0,0,Ft.width,Ft.height,fe,Jt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,G,it,Ft.width,Ft.height,0,fe,Jt,Ft.data)}}}else{ee=D.mipmaps,xt&&te&&(ee.length>0&&oe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,it,ge[0].width,ge[0].height));for(let ot=0;ot<6;ot++)if($e){xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ge[ot].width,ge[ot].height,fe,Jt,ge[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,it,ge[ot].width,ge[ot].height,0,fe,Jt,ge[ot].data);for(let G=0;G<ee.length;G++){let kt=ee[G].image[ot].image;xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,G+1,0,0,kt.width,kt.height,fe,Jt,kt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,G+1,it,kt.width,kt.height,0,fe,Jt,kt.data)}}else{xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,fe,Jt,ge[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,it,fe,Jt,ge[ot]);for(let G=0;G<ee.length;G++){let Ft=ee[G];xt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,G+1,0,0,fe,Jt,Ft.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,G+1,it,fe,Jt,Ft.image[ot])}}}C(D,K)&&M(i.TEXTURE_CUBE_MAP),me.__version=he.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function we(O,D,St,le,he,me){let We=r.convert(St.format,St.colorSpace),Re=r.convert(St.type),ze=b(St.internalFormat,We,Re,St.colorSpace);if(!n.get(D).__hasExternalTextures){let $e=Math.max(1,D.width>>me),ge=Math.max(1,D.height>>me);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?e.texImage3D(he,me,ze,$e,ge,D.depth,0,We,Re,null):e.texImage2D(he,me,ze,$e,ge,0,We,Re,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),ft(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,he,n.get(St).__webglTexture,0,be(D)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,he,n.get(St).__webglTexture,me),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(O,D,St){if(i.bindRenderbuffer(i.RENDERBUFFER,O),D.depthBuffer&&!D.stencilBuffer){let le=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(St||ft(D)){let he=D.depthTexture;he&&he.isDepthTexture&&(he.type===no?le=i.DEPTH_COMPONENT32F:he.type===eo&&(le=i.DEPTH_COMPONENT24));let me=be(D);ft(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,le,D.width,D.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,me,le,D.width,D.height)}else i.renderbufferStorage(i.RENDERBUFFER,le,D.width,D.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,O)}else if(D.depthBuffer&&D.stencilBuffer){let le=be(D);St&&ft(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,i.DEPTH24_STENCIL8,D.width,D.height):ft(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,i.DEPTH24_STENCIL8,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,O)}else{let le=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let he=0;he<le.length;he++){let me=le[he],We=r.convert(me.format,me.colorSpace),Re=r.convert(me.type),ze=b(me.internalFormat,We,Re,me.colorSpace),ye=be(D);St&&ft(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,ze,D.width,D.height):ft(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,ze,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,ze,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),tt(D.depthTexture,0);let le=n.get(D.depthTexture).__webglTexture,he=be(D);if(D.depthTexture.format===Io)ft(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(D.depthTexture.format===Ba)ft(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function De(O){let D=n.get(O),St=O.isWebGLCubeRenderTarget===!0;if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(St)throw new Error("target.depthTexture not supported in Cube render targets");qe(D.__webglFramebuffer,O)}else if(St){D.__webglDepthbuffer=[];for(let le=0;le<6;le++)e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[le]),D.__webglDepthbuffer[le]=i.createRenderbuffer(),Ve(D.__webglDepthbuffer[le],O,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer=i.createRenderbuffer(),Ve(D.__webglDepthbuffer,O,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(O,D,St){let le=n.get(O);D!==void 0&&we(le.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),St!==void 0&&De(O)}function nt(O){let D=O.texture,St=n.get(O),le=n.get(D);O.addEventListener("dispose",q),O.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=D.version,a.memory.textures++);let he=O.isWebGLCubeRenderTarget===!0,me=O.isWebGLMultipleRenderTargets===!0,We=f(O)||o;if(he){St.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(o&&D.mipmaps&&D.mipmaps.length>0){St.__webglFramebuffer[Re]=[];for(let ze=0;ze<D.mipmaps.length;ze++)St.__webglFramebuffer[Re][ze]=i.createFramebuffer()}else St.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(o&&D.mipmaps&&D.mipmaps.length>0){St.__webglFramebuffer=[];for(let Re=0;Re<D.mipmaps.length;Re++)St.__webglFramebuffer[Re]=i.createFramebuffer()}else St.__webglFramebuffer=i.createFramebuffer();if(me)if(s.drawBuffers){let Re=O.texture;for(let ze=0,ye=Re.length;ze<ye;ze++){let $e=n.get(Re[ze]);$e.__webglTexture===void 0&&($e.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&O.samples>0&&ft(O)===!1){let Re=me?D:[D];St.__webglMultisampledFramebuffer=i.createFramebuffer(),St.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer);for(let ze=0;ze<Re.length;ze++){let ye=Re[ze];St.__webglColorRenderbuffer[ze]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,St.__webglColorRenderbuffer[ze]);let $e=r.convert(ye.format,ye.colorSpace),ge=r.convert(ye.type),hn=b(ye.internalFormat,$e,ge,ye.colorSpace,O.isXRRenderTarget===!0),K=be(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,hn,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ze,i.RENDERBUFFER,St.__webglColorRenderbuffer[ze])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(St.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(St.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){e.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,D,We);for(let Re=0;Re<6;Re++)if(o&&D.mipmaps&&D.mipmaps.length>0)for(let ze=0;ze<D.mipmaps.length;ze++)we(St.__webglFramebuffer[Re][ze],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ze);else we(St.__webglFramebuffer[Re],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);C(D,We)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(me){let Re=O.texture;for(let ze=0,ye=Re.length;ze<ye;ze++){let $e=Re[ze],ge=n.get($e);e.bindTexture(i.TEXTURE_2D,ge.__webglTexture),Ct(i.TEXTURE_2D,$e,We),we(St.__webglFramebuffer,O,$e,i.COLOR_ATTACHMENT0+ze,i.TEXTURE_2D,0),C($e,We)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let Re=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(o?Re=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Re,le.__webglTexture),Ct(Re,D,We),o&&D.mipmaps&&D.mipmaps.length>0)for(let ze=0;ze<D.mipmaps.length;ze++)we(St.__webglFramebuffer[ze],O,D,i.COLOR_ATTACHMENT0,Re,ze);else we(St.__webglFramebuffer,O,D,i.COLOR_ATTACHMENT0,Re,0);C(D,We)&&M(Re),e.unbindTexture()}O.depthBuffer&&De(O)}function _e(O){let D=f(O)||o,St=O.isWebGLMultipleRenderTargets===!0?O.texture:[O.texture];for(let le=0,he=St.length;le<he;le++){let me=St[le];if(C(me,D)){let We=O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Re=n.get(me).__webglTexture;e.bindTexture(We,Re),M(We),e.unbindTexture()}}}function Qt(O){if(o&&O.samples>0&&ft(O)===!1){let D=O.isWebGLMultipleRenderTargets?O.texture:[O.texture],St=O.width,le=O.height,he=i.COLOR_BUFFER_BIT,me=[],We=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(O),ze=O.isWebGLMultipleRenderTargets===!0;if(ze)for(let ye=0;ye<D.length;ye++)e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ye=0;ye<D.length;ye++){me.push(i.COLOR_ATTACHMENT0+ye),O.depthBuffer&&me.push(We);let $e=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if($e===!1&&(O.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),ze&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ye]),$e===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[We]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[We])),ze){let ge=n.get(D[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,St,le,0,0,St,le,he,i.NEAREST),u&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ze)for(let ye=0;ye<D.length;ye++){e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ye]);let $e=n.get(D[ye]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,$e,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function be(O){return Math.min(s.maxSamples,O.samples)}function ft(O){let D=n.get(O);return o&&O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function He(O){let D=a.render.frame;h.get(O)!==D&&(h.set(O,D),O.update())}function Pe(O,D){let St=O.colorSpace,le=O.format,he=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||O.format===Hf||St!==Ur&&St!==ks&&(Xn.getTransfer(St)===oi?o===!1?t.has("EXT_sRGB")===!0&&le===Ks?(O.format=Hf,O.minFilter=ms,O.generateMipmaps=!1):D=cu.sRGBToLinear(D):(le!==Ks||he!==ro)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",St)),D}this.allocateTextureUnit=Z,this.resetTextureUnits=Ot,this.setTexture2D=tt,this.setTexture2DArray=ht,this.setTexture3D=_t,this.setTextureCube=Dt,this.rebindTextures=Ye,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ft}function z2(i,t,e){let n=e.isWebGL2;function s(r,a=ks){let o,c=Xn.getTransfer(a);if(r===ro)return i.UNSIGNED_BYTE;if(r===og)return i.UNSIGNED_SHORT_4_4_4_4;if(r===ag)return i.UNSIGNED_SHORT_5_5_5_1;if(r===_y)return i.BYTE;if(r===My)return i.SHORT;if(r===Rd)return i.UNSIGNED_SHORT;if(r===rg)return i.INT;if(r===eo)return i.UNSIGNED_INT;if(r===no)return i.FLOAT;if(r===Ll)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===by)return i.ALPHA;if(r===Ks)return i.RGBA;if(r===Sy)return i.LUMINANCE;if(r===Ey)return i.LUMINANCE_ALPHA;if(r===Io)return i.DEPTH_COMPONENT;if(r===Ba)return i.DEPTH_STENCIL;if(r===Hf)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===wy)return i.RED;if(r===lg)return i.RED_INTEGER;if(r===Ty)return i.RG;if(r===cg)return i.RG_INTEGER;if(r===ug)return i.RGBA_INTEGER;if(r===ef||r===nf||r===sf||r===rf)if(c===oi)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ef)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===nf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===sf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===rf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ef)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===nf)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===sf)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===rf)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Am||r===Rm||r===Cm||r===Pm)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Am)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Rm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Cm)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Pm)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===hg)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Lm||r===Im)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Lm)return c===oi?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Im)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Dm||r===Um||r===Nm||r===Om||r===Fm||r===Bm||r===zm||r===km||r===Hm||r===Vm||r===Gm||r===Wm||r===Xm||r===qm)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Dm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Um)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Nm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Om)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Fm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Bm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===zm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===km)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Hm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Vm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Wm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Xm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qm)return c===oi?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===of||r===Ym||r===$m)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===of)return c===oi?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ym)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===$m)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ay||r===Zm||r===Jm||r===jm)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===of)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Zm)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jm)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jm)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Lo?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var ed=class extends Wi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Rn=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},k2={type:"move"},Al=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let _ of t.hand.values()){let f=e.getJointPose(_,n),x=this._getHandJoint(u,_);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let h=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,y=.005;u.inputState.pinching&&p>m+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&p<=m-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nd=class extends pr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,u=null,h=null,d=null,p=null,m=null,y=null,_=e.getContextAttributes(),f=null,x=null,C=[],M=[],b=new xe,w=null,R=new Wi;R.layers.enable(1),R.viewport=new Bn;let L=new Wi;L.layers.enable(2),L.viewport=new Bn;let q=[R,L],P=new ed;P.layers.enable(1),P.layers.enable(2);let T=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ct){let se=C[Ct];return se===void 0&&(se=new Al,C[Ct]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Ct){let se=C[Ct];return se===void 0&&(se=new Al,C[Ct]=se),se.getGripSpace()},this.getHand=function(Ct){let se=C[Ct];return se===void 0&&(se=new Al,C[Ct]=se),se.getHandSpace()};function mt(Ct){let se=M.indexOf(Ct.inputSource);if(se===-1)return;let ce=C[se];ce!==void 0&&(ce.update(Ct.inputSource,Ct.frame,u||a),ce.dispatchEvent({type:Ct.type,data:Ct.inputSource}))}function Ot(){s.removeEventListener("select",mt),s.removeEventListener("selectstart",mt),s.removeEventListener("selectend",mt),s.removeEventListener("squeeze",mt),s.removeEventListener("squeezestart",mt),s.removeEventListener("squeezeend",mt),s.removeEventListener("end",Ot),s.removeEventListener("inputsourceschange",Z);for(let Ct=0;Ct<C.length;Ct++){let se=M[Ct];se!==null&&(M[Ct]=null,C[Ct].disconnect(se))}T=null,lt=null,t.setRenderTarget(f),m=null,p=null,d=null,s=null,x=null,pe.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ct){r=Ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ct){o=Ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Ct){u=Ct},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Ct){if(s=Ct,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",mt),s.addEventListener("selectstart",mt),s.addEventListener("selectend",mt),s.addEventListener("squeeze",mt),s.addEventListener("squeezestart",mt),s.addEventListener("squeezeend",mt),s.addEventListener("end",Ot),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let se={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,se),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Nr(m.framebufferWidth,m.framebufferHeight,{format:Ks,type:ro,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let se=null,ce=null,Me=null;_.depth&&(Me=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,se=_.stencil?Ba:Io,ce=_.stencil?Lo:eo);let we={colorFormat:e.RGBA8,depthFormat:Me,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(we),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new Nr(p.textureWidth,p.textureHeight,{format:Ks,type:ro,depthTexture:new vu(p.textureWidth,p.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let Ve=t.properties.get(x);Ve.__ignoreDepthValues=p.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function Z(Ct){for(let se=0;se<Ct.removed.length;se++){let ce=Ct.removed[se],Me=M.indexOf(ce);Me>=0&&(M[Me]=null,C[Me].disconnect(ce))}for(let se=0;se<Ct.added.length;se++){let ce=Ct.added[se],Me=M.indexOf(ce);if(Me===-1){for(let Ve=0;Ve<C.length;Ve++)if(Ve>=M.length){M.push(ce),Me=Ve;break}else if(M[Ve]===null){M[Ve]=ce,Me=Ve;break}if(Me===-1)break}let we=C[Me];we&&we.connect(ce)}}let ut=new V,tt=new V;function ht(Ct,se,ce){ut.setFromMatrixPosition(se.matrixWorld),tt.setFromMatrixPosition(ce.matrixWorld);let Me=ut.distanceTo(tt),we=se.projectionMatrix.elements,Ve=ce.projectionMatrix.elements,qe=we[14]/(we[10]-1),De=we[14]/(we[10]+1),Ye=(we[9]+1)/we[5],nt=(we[9]-1)/we[5],_e=(we[8]-1)/we[0],Qt=(Ve[8]+1)/Ve[0],be=qe*_e,ft=qe*Qt,He=Me/(-_e+Qt),Pe=He*-_e;se.matrixWorld.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.translateX(Pe),Ct.translateZ(He),Ct.matrixWorld.compose(Ct.position,Ct.quaternion,Ct.scale),Ct.matrixWorldInverse.copy(Ct.matrixWorld).invert();let O=qe+He,D=De+He,St=be-Pe,le=ft+(Me-Pe),he=Ye*De/D*O,me=nt*De/D*O;Ct.projectionMatrix.makePerspective(St,le,he,me,O,D),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert()}function _t(Ct,se){se===null?Ct.matrixWorld.copy(Ct.matrix):Ct.matrixWorld.multiplyMatrices(se.matrixWorld,Ct.matrix),Ct.matrixWorldInverse.copy(Ct.matrixWorld).invert()}this.updateCamera=function(Ct){if(s===null)return;P.near=L.near=R.near=Ct.near,P.far=L.far=R.far=Ct.far,(T!==P.near||lt!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),T=P.near,lt=P.far);let se=Ct.parent,ce=P.cameras;_t(P,se);for(let Me=0;Me<ce.length;Me++)_t(ce[Me],se);ce.length===2?ht(P,R,L):P.projectionMatrix.copy(R.projectionMatrix),Dt(Ct,P,se)};function Dt(Ct,se,ce){ce===null?Ct.matrix.copy(se.matrixWorld):(Ct.matrix.copy(ce.matrixWorld),Ct.matrix.invert(),Ct.matrix.multiply(se.matrixWorld)),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.updateMatrixWorld(!0),Ct.projectionMatrix.copy(se.projectionMatrix),Ct.projectionMatrixInverse.copy(se.projectionMatrixInverse),Ct.isPerspectiveCamera&&(Ct.fov=Il*2*Math.atan(1/Ct.projectionMatrix.elements[5]),Ct.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(Ct){c=Ct,p!==null&&(p.fixedFoveation=Ct),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Ct)};let At=null;function Zt(Ct,se){if(h=se.getViewerPose(u||a),y=se,h!==null){let ce=h.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let Me=!1;ce.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let we=0;we<ce.length;we++){let Ve=ce[we],qe=null;if(m!==null)qe=m.getViewport(Ve);else{let Ye=d.getViewSubImage(p,Ve);qe=Ye.viewport,we===0&&(t.setRenderTargetTextures(x,Ye.colorTexture,p.ignoreDepthValues?void 0:Ye.depthStencilTexture),t.setRenderTarget(x))}let De=q[we];De===void 0&&(De=new Wi,De.layers.enable(we),De.viewport=new Bn,q[we]=De),De.matrix.fromArray(Ve.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ve.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(qe.x,qe.y,qe.width,qe.height),we===0&&(P.matrix.copy(De.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(De)}}for(let ce=0;ce<C.length;ce++){let Me=M[ce],we=C[ce];Me!==null&&we!==void 0&&we.update(Me,se,u||a)}At&&At(Ct,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),y=null}let pe=new xg;pe.setAnimationLoop(Zt),this.setAnimationLoop=function(Ct){At=Ct},this.dispose=function(){}}};function H2(i,t){function e(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function n(f,x){x.color.getRGB(f.fogColor.value,gg(i)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function s(f,x,C,M,b){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(f,x):x.isMeshToonMaterial?(r(f,x),d(f,x)):x.isMeshPhongMaterial?(r(f,x),h(f,x)):x.isMeshStandardMaterial?(r(f,x),p(f,x),x.isMeshPhysicalMaterial&&m(f,x,b)):x.isMeshMatcapMaterial?(r(f,x),y(f,x)):x.isMeshDepthMaterial?r(f,x):x.isMeshDistanceMaterial?(r(f,x),_(f,x)):x.isMeshNormalMaterial?r(f,x):x.isLineBasicMaterial?(a(f,x),x.isLineDashedMaterial&&o(f,x)):x.isPointsMaterial?c(f,x,C,M):x.isSpriteMaterial?u(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,e(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===ts&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,e(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===ts&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,e(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,e(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);let C=t.get(x).envMap;if(C&&(f.envMap.value=C,f.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap){f.lightMap.value=x.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=x.lightMapIntensity*M,e(x.lightMap,f.lightMapTransform)}x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,f.aoMapTransform))}function a(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform))}function o(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function c(f,x,C,M){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*C,f.scale.value=M*.5,x.map&&(f.map.value=x.map,e(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function u(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function h(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function d(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function p(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,f.roughnessMapTransform)),t.get(x).envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function m(f,x,C){f.ior.value=x.ior,x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ts&&f.clearcoatNormalScale.value.negate())),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=C.texture,f.transmissionSamplerSize.value.set(C.width,C.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,f.specularIntensityMapTransform))}function y(f,x){x.matcap&&(f.matcap.value=x.matcap)}function _(f,x){let C=t.get(x).light;f.referencePosition.value.setFromMatrixPosition(C.matrixWorld),f.nearDistance.value=C.shadow.camera.near,f.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V2(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(C,M){let b=M.program;n.uniformBlockBinding(C,b)}function u(C,M){let b=s[C.id];b===void 0&&(y(C),b=h(C),s[C.id]=b,C.addEventListener("dispose",f));let w=M.program;n.updateUBOMapping(C,w);let R=t.render.frame;r[C.id]!==R&&(p(C),r[C.id]=R)}function h(C){let M=d();C.__bindingPointIndex=M;let b=i.createBuffer(),w=C.__size,R=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){let M=s[C.id],b=C.uniforms,w=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,L=b.length;R<L;R++){let q=Array.isArray(b[R])?b[R]:[b[R]];for(let P=0,T=q.length;P<T;P++){let lt=q[P];if(m(lt,R,P,w)===!0){let mt=lt.__offset,Ot=Array.isArray(lt.value)?lt.value:[lt.value],Z=0;for(let ut=0;ut<Ot.length;ut++){let tt=Ot[ut],ht=_(tt);typeof tt=="number"||typeof tt=="boolean"?(lt.__data[0]=tt,i.bufferSubData(i.UNIFORM_BUFFER,mt+Z,lt.__data)):tt.isMatrix3?(lt.__data[0]=tt.elements[0],lt.__data[1]=tt.elements[1],lt.__data[2]=tt.elements[2],lt.__data[3]=0,lt.__data[4]=tt.elements[3],lt.__data[5]=tt.elements[4],lt.__data[6]=tt.elements[5],lt.__data[7]=0,lt.__data[8]=tt.elements[6],lt.__data[9]=tt.elements[7],lt.__data[10]=tt.elements[8],lt.__data[11]=0):(tt.toArray(lt.__data,Z),Z+=ht.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,mt,lt.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(C,M,b,w){let R=C.value,L=M+"_"+b;if(w[L]===void 0)return typeof R=="number"||typeof R=="boolean"?w[L]=R:w[L]=R.clone(),!0;{let q=w[L];if(typeof R=="number"||typeof R=="boolean"){if(q!==R)return w[L]=R,!0}else if(q.equals(R)===!1)return q.copy(R),!0}return!1}function y(C){let M=C.uniforms,b=0,w=16;for(let L=0,q=M.length;L<q;L++){let P=Array.isArray(M[L])?M[L]:[M[L]];for(let T=0,lt=P.length;T<lt;T++){let mt=P[T],Ot=Array.isArray(mt.value)?mt.value:[mt.value];for(let Z=0,ut=Ot.length;Z<ut;Z++){let tt=Ot[Z],ht=_(tt),_t=b%w;_t!==0&&w-_t<ht.boundary&&(b+=w-_t),mt.__data=new Float32Array(ht.storage/Float32Array.BYTES_PER_ELEMENT),mt.__offset=b,b+=ht.storage}}}let R=b%w;return R>0&&(b+=w-R),C.__size=b,C.__cache={},this}function _(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function f(C){let M=C.target;M.removeEventListener("dispose",f);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let C in s)i.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:c,update:u,dispose:x}}var Nl=class{constructor(t={}){let{canvas:e=Ky(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;let m=new Uint32Array(4),y=new Int32Array(4),_=null,f=null,x=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this._useLegacyLights=!1,this.toneMapping=so,this.toneMappingExposure=1;let M=this,b=!1,w=0,R=0,L=null,q=-1,P=null,T=new Bn,lt=new Bn,mt=null,Ot=new on(0),Z=0,ut=e.width,tt=e.height,ht=1,_t=null,Dt=null,At=new Bn(0,0,ut,tt),Zt=new Bn(0,0,ut,tt),pe=!1,Ct=new Ul,se=!1,ce=!1,Me=null,we=new Nn,Ve=new xe,qe=new V,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ye(){return L===null?ht:1}let nt=n;function _e(F,yt){for(let Nt=0;Nt<F.length;Nt++){let Ht=F[Nt],It=e.getContext(Ht,yt);if(It!==null)return It}return null}try{let F={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),nt===null){let yt=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&yt.shift(),nt=_e(yt,F),nt===null)throw _e(yt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&nt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),nt.getShaderPrecisionFormat===void 0&&(nt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Qt,be,ft,He,Pe,O,D,St,le,he,me,We,Re,ze,ye,$e,ge,hn,K,fe,Jt,it,xt,te;function oe(){Qt=new ab(nt),be=new eb(nt,Qt,t),Qt.init(be),it=new z2(nt,Qt,be),ft=new F2(nt,Qt,be),He=new ub(nt),Pe=new w2,O=new B2(nt,Qt,ft,Pe,be,it,He),D=new ib(M),St=new ob(M),le=new yv(nt,be),xt=new QM(nt,Qt,le,be),he=new lb(nt,le,He,xt),me=new pb(nt,he,le,He),K=new db(nt,be,O),$e=new nb(Pe),We=new E2(M,D,St,Qt,be,xt,$e),Re=new H2(M,Pe),ze=new A2,ye=new D2(Qt,be),hn=new KM(M,D,St,ft,me,p,c),ge=new O2(M,me,be),te=new V2(nt,He,be,ft),fe=new tb(nt,Qt,He,be),Jt=new cb(nt,Qt,He,be),He.programs=We.programs,M.capabilities=be,M.extensions=Qt,M.properties=Pe,M.renderLists=ze,M.shadowMap=ge,M.state=ft,M.info=He}oe();let ee=new nd(M,nt);this.xr=ee,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){let F=Qt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Qt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(F){F!==void 0&&(ht=F,this.setSize(ut,tt,!1))},this.getSize=function(F){return F.set(ut,tt)},this.setSize=function(F,yt,Nt=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ut=F,tt=yt,e.width=Math.floor(F*ht),e.height=Math.floor(yt*ht),Nt===!0&&(e.style.width=F+"px",e.style.height=yt+"px"),this.setViewport(0,0,F,yt)},this.getDrawingBufferSize=function(F){return F.set(ut*ht,tt*ht).floor()},this.setDrawingBufferSize=function(F,yt,Nt){ut=F,tt=yt,ht=Nt,e.width=Math.floor(F*Nt),e.height=Math.floor(yt*Nt),this.setViewport(0,0,F,yt)},this.getCurrentViewport=function(F){return F.copy(T)},this.getViewport=function(F){return F.copy(At)},this.setViewport=function(F,yt,Nt,Ht){F.isVector4?At.set(F.x,F.y,F.z,F.w):At.set(F,yt,Nt,Ht),ft.viewport(T.copy(At).multiplyScalar(ht).floor())},this.getScissor=function(F){return F.copy(Zt)},this.setScissor=function(F,yt,Nt,Ht){F.isVector4?Zt.set(F.x,F.y,F.z,F.w):Zt.set(F,yt,Nt,Ht),ft.scissor(lt.copy(Zt).multiplyScalar(ht).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(F){ft.setScissorTest(pe=F)},this.setOpaqueSort=function(F){_t=F},this.setTransparentSort=function(F){Dt=F},this.getClearColor=function(F){return F.copy(hn.getClearColor())},this.setClearColor=function(){hn.setClearColor.apply(hn,arguments)},this.getClearAlpha=function(){return hn.getClearAlpha()},this.setClearAlpha=function(){hn.setClearAlpha.apply(hn,arguments)},this.clear=function(F=!0,yt=!0,Nt=!0){let Ht=0;if(F){let It=!1;if(L!==null){let Ne=L.texture.format;It=Ne===ug||Ne===cg||Ne===lg}if(It){let Ne=L.texture.type,Ze=Ne===ro||Ne===eo||Ne===Rd||Ne===Lo||Ne===og||Ne===ag,en=hn.getClearColor(),ln=hn.getClearAlpha(),dn=en.r,un=en.g,fn=en.b;Ze?(m[0]=dn,m[1]=un,m[2]=fn,m[3]=ln,nt.clearBufferuiv(nt.COLOR,0,m)):(y[0]=dn,y[1]=un,y[2]=fn,y[3]=ln,nt.clearBufferiv(nt.COLOR,0,y))}else Ht|=nt.COLOR_BUFFER_BIT}yt&&(Ht|=nt.DEPTH_BUFFER_BIT),Nt&&(Ht|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt.clear(Ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),ze.dispose(),ye.dispose(),Pe.dispose(),D.dispose(),St.dispose(),me.dispose(),xt.dispose(),te.dispose(),We.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",ke),ee.removeEventListener("sessionend",Fe),Me&&(Me.dispose(),Me=null),an.stop()};function ot(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let F=He.autoReset,yt=ge.enabled,Nt=ge.autoUpdate,Ht=ge.needsUpdate,It=ge.type;oe(),He.autoReset=F,ge.enabled=yt,ge.autoUpdate=Nt,ge.needsUpdate=Ht,ge.type=It}function Ft(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function kt(F){let yt=F.target;yt.removeEventListener("dispose",kt),ae(yt)}function ae(F){ie(F),Pe.remove(F)}function ie(F){let yt=Pe.get(F).programs;yt!==void 0&&(yt.forEach(function(Nt){We.releaseProgram(Nt)}),F.isShaderMaterial&&We.releaseShaderCache(F))}this.renderBufferDirect=function(F,yt,Nt,Ht,It,Ne){yt===null&&(yt=De);let Ze=It.isMesh&&It.matrixWorld.determinant()<0,en=Ln(F,yt,Nt,Ht,It);ft.setMaterial(Ht,Ze);let ln=Nt.index,dn=1;if(Ht.wireframe===!0){if(ln=he.getWireframeAttribute(Nt),ln===void 0)return;dn=2}let un=Nt.drawRange,fn=Nt.attributes.position,In=un.start*dn,Si=(un.start+un.count)*dn;Ne!==null&&(In=Math.max(In,Ne.start*dn),Si=Math.min(Si,(Ne.start+Ne.count)*dn)),ln!==null?(In=Math.max(In,0),Si=Math.min(Si,ln.count)):fn!=null&&(In=Math.max(In,0),Si=Math.min(Si,fn.count));let Jn=Si-In;if(Jn<0||Jn===1/0)return;xt.setup(It,Ht,en,Nt,ln);let Rs,Gn=fe;if(ln!==null&&(Rs=le.get(ln),Gn=Jt,Gn.setIndex(Rs)),It.isMesh)Ht.wireframe===!0?(ft.setLineWidth(Ht.wireframeLinewidth*Ye()),Gn.setMode(nt.LINES)):Gn.setMode(nt.TRIANGLES);else if(It.isLine){let vn=Ht.linewidth;vn===void 0&&(vn=1),ft.setLineWidth(vn*Ye()),It.isLineSegments?Gn.setMode(nt.LINES):It.isLineLoop?Gn.setMode(nt.LINE_LOOP):Gn.setMode(nt.LINE_STRIP)}else It.isPoints?Gn.setMode(nt.POINTS):It.isSprite&&Gn.setMode(nt.TRIANGLES);if(It.isBatchedMesh)Gn.renderMultiDraw(It._multiDrawStarts,It._multiDrawCounts,It._multiDrawCount);else if(It.isInstancedMesh)Gn.renderInstances(In,Jn,It.count);else if(Nt.isInstancedBufferGeometry){let vn=Nt._maxInstanceCount!==void 0?Nt._maxInstanceCount:1/0,Zo=Math.min(Nt.instanceCount,vn);Gn.renderInstances(In,Jn,Zo)}else Gn.render(In,Jn)};function Le(F,yt,Nt){F.transparent===!0&&F.side===pn&&F.forceSinglePass===!1?(F.side=ts,F.needsUpdate=!0,bi(F,yt,Nt),F.side=oo,F.needsUpdate=!0,bi(F,yt,Nt),F.side=pn):bi(F,yt,Nt)}this.compile=function(F,yt,Nt=null){Nt===null&&(Nt=F),f=ye.get(Nt),f.init(),C.push(f),Nt.traverseVisible(function(It){It.isLight&&It.layers.test(yt.layers)&&(f.pushLight(It),It.castShadow&&f.pushShadow(It))}),F!==Nt&&F.traverseVisible(function(It){It.isLight&&It.layers.test(yt.layers)&&(f.pushLight(It),It.castShadow&&f.pushShadow(It))}),f.setupLights(M._useLegacyLights);let Ht=new Set;return F.traverse(function(It){let Ne=It.material;if(Ne)if(Array.isArray(Ne))for(let Ze=0;Ze<Ne.length;Ze++){let en=Ne[Ze];Le(en,Nt,It),Ht.add(en)}else Le(Ne,Nt,It),Ht.add(Ne)}),C.pop(),f=null,Ht},this.compileAsync=function(F,yt,Nt=null){let Ht=this.compile(F,yt,Nt);return new Promise(It=>{function Ne(){if(Ht.forEach(function(Ze){Pe.get(Ze).currentProgram.isReady()&&Ht.delete(Ze)}),Ht.size===0){It(F);return}setTimeout(Ne,10)}Qt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Kt=null;function Ie(F){Kt&&Kt(F)}function ke(){an.stop()}function Fe(){an.start()}let an=new xg;an.setAnimationLoop(Ie),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(F){Kt=F,ee.setAnimationLoop(F),F===null?an.stop():an.start()},ee.addEventListener("sessionstart",ke),ee.addEventListener("sessionend",Fe),this.render=function(F,yt){if(yt!==void 0&&yt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),yt.parent===null&&yt.matrixWorldAutoUpdate===!0&&yt.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(yt),yt=ee.getCamera()),F.isScene===!0&&F.onBeforeRender(M,F,yt,L),f=ye.get(F,C.length),f.init(),C.push(f),we.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),Ct.setFromProjectionMatrix(we),ce=this.localClippingEnabled,se=$e.init(this.clippingPlanes,ce),_=ze.get(F,x.length),_.init(),x.push(_),mn(F,yt,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(_t,Dt),this.info.render.frame++,se===!0&&$e.beginShadows();let Nt=f.state.shadowsArray;if(ge.render(Nt,F,yt),se===!0&&$e.endShadows(),this.info.autoReset===!0&&this.info.reset(),hn.render(_,F),f.setupLights(M._useLegacyLights),yt.isArrayCamera){let Ht=yt.cameras;for(let It=0,Ne=Ht.length;It<Ne;It++){let Ze=Ht[It];gn(_,F,Ze,Ze.viewport)}}else gn(_,F,yt);L!==null&&(O.updateMultisampleRenderTarget(L),O.updateRenderTargetMipmap(L)),F.isScene===!0&&F.onAfterRender(M,F,yt),xt.resetDefaultState(),q=-1,P=null,C.pop(),C.length>0?f=C[C.length-1]:f=null,x.pop(),x.length>0?_=x[x.length-1]:_=null};function mn(F,yt,Nt,Ht){if(F.visible===!1)return;if(F.layers.test(yt.layers)){if(F.isGroup)Nt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(yt);else if(F.isLight)f.pushLight(F),F.castShadow&&f.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||Ct.intersectsSprite(F)){Ht&&qe.setFromMatrixPosition(F.matrixWorld).applyMatrix4(we);let Ze=me.update(F),en=F.material;en.visible&&_.push(F,Ze,en,Nt,qe.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||Ct.intersectsObject(F))){let Ze=me.update(F),en=F.material;if(Ht&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),qe.copy(F.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),qe.copy(Ze.boundingSphere.center)),qe.applyMatrix4(F.matrixWorld).applyMatrix4(we)),Array.isArray(en)){let ln=Ze.groups;for(let dn=0,un=ln.length;dn<un;dn++){let fn=ln[dn],In=en[fn.materialIndex];In&&In.visible&&_.push(F,Ze,In,Nt,qe.z,fn)}}else en.visible&&_.push(F,Ze,en,Nt,qe.z,null)}}let Ne=F.children;for(let Ze=0,en=Ne.length;Ze<en;Ze++)mn(Ne[Ze],yt,Nt,Ht)}function gn(F,yt,Nt,Ht){let It=F.opaque,Ne=F.transmissive,Ze=F.transparent;f.setupLightsView(Nt),se===!0&&$e.setGlobalState(M.clippingPlanes,Nt),Ne.length>0&&An(It,Ne,yt,Nt),Ht&&ft.viewport(T.copy(Ht)),It.length>0&&En(It,yt,Nt),Ne.length>0&&En(Ne,yt,Nt),Ze.length>0&&En(Ze,yt,Nt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function An(F,yt,Nt,Ht){if((Nt.isScene===!0?Nt.overrideMaterial:null)!==null)return;let Ne=be.isWebGL2;Me===null&&(Me=new Nr(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")?Ll:ro,minFilter:Pl,samples:Ne?4:0})),M.getDrawingBufferSize(Ve),Ne?Me.setSize(Ve.x,Ve.y):Me.setSize(au(Ve.x),au(Ve.y));let Ze=M.getRenderTarget();M.setRenderTarget(Me),M.getClearColor(Ot),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear();let en=M.toneMapping;M.toneMapping=so,En(F,Nt,Ht),O.updateMultisampleRenderTarget(Me),O.updateRenderTargetMipmap(Me);let ln=!1;for(let dn=0,un=yt.length;dn<un;dn++){let fn=yt[dn],In=fn.object,Si=fn.geometry,Jn=fn.material,Rs=fn.group;if(Jn.side===pn&&In.layers.test(Ht.layers)){let Gn=Jn.side;Jn.side=ts,Jn.needsUpdate=!0,kn(In,Nt,Ht,Si,Jn,Rs),Jn.side=Gn,Jn.needsUpdate=!0,ln=!0}}ln===!0&&(O.updateMultisampleRenderTarget(Me),O.updateRenderTargetMipmap(Me)),M.setRenderTarget(Ze),M.setClearColor(Ot,Z),M.toneMapping=en}function En(F,yt,Nt){let Ht=yt.isScene===!0?yt.overrideMaterial:null;for(let It=0,Ne=F.length;It<Ne;It++){let Ze=F[It],en=Ze.object,ln=Ze.geometry,dn=Ht===null?Ze.material:Ht,un=Ze.group;en.layers.test(Nt.layers)&&kn(en,yt,Nt,ln,dn,un)}}function kn(F,yt,Nt,Ht,It,Ne){F.onBeforeRender(M,yt,Nt,Ht,It,Ne),F.modelViewMatrix.multiplyMatrices(Nt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),It.onBeforeRender(M,yt,Nt,Ht,F,Ne),It.transparent===!0&&It.side===pn&&It.forceSinglePass===!1?(It.side=ts,It.needsUpdate=!0,M.renderBufferDirect(Nt,yt,Ht,It,F,Ne),It.side=oo,It.needsUpdate=!0,M.renderBufferDirect(Nt,yt,Ht,It,F,Ne),It.side=pn):M.renderBufferDirect(Nt,yt,Ht,It,F,Ne),F.onAfterRender(M,yt,Nt,Ht,It,Ne)}function bi(F,yt,Nt){yt.isScene!==!0&&(yt=De);let Ht=Pe.get(F),It=f.state.lights,Ne=f.state.shadowsArray,Ze=It.state.version,en=We.getParameters(F,It.state,Ne,yt,Nt),ln=We.getProgramCacheKey(en),dn=Ht.programs;Ht.environment=F.isMeshStandardMaterial?yt.environment:null,Ht.fog=yt.fog,Ht.envMap=(F.isMeshStandardMaterial?St:D).get(F.envMap||Ht.environment),dn===void 0&&(F.addEventListener("dispose",kt),dn=new Map,Ht.programs=dn);let un=dn.get(ln);if(un!==void 0){if(Ht.currentProgram===un&&Ht.lightsStateVersion===Ze)return Ai(F,en),un}else en.uniforms=We.getUniforms(F),F.onBuild(Nt,en,M),F.onBeforeCompile(en,M),un=We.acquireProgram(en,ln),dn.set(ln,un),Ht.uniforms=en.uniforms;let fn=Ht.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(fn.clippingPlanes=$e.uniform),Ai(F,en),Ht.needsLights=Vs(F),Ht.lightsStateVersion=Ze,Ht.needsLights&&(fn.ambientLightColor.value=It.state.ambient,fn.lightProbe.value=It.state.probe,fn.directionalLights.value=It.state.directional,fn.directionalLightShadows.value=It.state.directionalShadow,fn.spotLights.value=It.state.spot,fn.spotLightShadows.value=It.state.spotShadow,fn.rectAreaLights.value=It.state.rectArea,fn.ltc_1.value=It.state.rectAreaLTC1,fn.ltc_2.value=It.state.rectAreaLTC2,fn.pointLights.value=It.state.point,fn.pointLightShadows.value=It.state.pointShadow,fn.hemisphereLights.value=It.state.hemi,fn.directionalShadowMap.value=It.state.directionalShadowMap,fn.directionalShadowMatrix.value=It.state.directionalShadowMatrix,fn.spotShadowMap.value=It.state.spotShadowMap,fn.spotLightMatrix.value=It.state.spotLightMatrix,fn.spotLightMap.value=It.state.spotLightMap,fn.pointShadowMap.value=It.state.pointShadowMap,fn.pointShadowMatrix.value=It.state.pointShadowMatrix),Ht.currentProgram=un,Ht.uniformsList=null,un}function hs(F){if(F.uniformsList===null){let yt=F.currentProgram.getUniforms();F.uniformsList=Na.seqWithValue(yt.seq,F.uniforms)}return F.uniformsList}function Ai(F,yt){let Nt=Pe.get(F);Nt.outputColorSpace=yt.outputColorSpace,Nt.batching=yt.batching,Nt.instancing=yt.instancing,Nt.instancingColor=yt.instancingColor,Nt.skinning=yt.skinning,Nt.morphTargets=yt.morphTargets,Nt.morphNormals=yt.morphNormals,Nt.morphColors=yt.morphColors,Nt.morphTargetsCount=yt.morphTargetsCount,Nt.numClippingPlanes=yt.numClippingPlanes,Nt.numIntersection=yt.numClipIntersection,Nt.vertexAlphas=yt.vertexAlphas,Nt.vertexTangents=yt.vertexTangents,Nt.toneMapping=yt.toneMapping}function Ln(F,yt,Nt,Ht,It){yt.isScene!==!0&&(yt=De),O.resetTextureUnits();let Ne=yt.fog,Ze=Ht.isMeshStandardMaterial?yt.environment:null,en=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ur,ln=(Ht.isMeshStandardMaterial?St:D).get(Ht.envMap||Ze),dn=Ht.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,un=!!Nt.attributes.tangent&&(!!Ht.normalMap||Ht.anisotropy>0),fn=!!Nt.morphAttributes.position,In=!!Nt.morphAttributes.normal,Si=!!Nt.morphAttributes.color,Jn=so;Ht.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Jn=M.toneMapping);let Rs=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,Gn=Rs!==void 0?Rs.length:0,vn=Pe.get(Ht),Zo=f.state.lights;if(se===!0&&(ce===!0||F!==P)){let fi=F===P&&Ht.id===q;$e.setState(Ht,F,fi)}let Hn=!1;Ht.version===vn.__version?(vn.needsLights&&vn.lightsStateVersion!==Zo.state.version||vn.outputColorSpace!==en||It.isBatchedMesh&&vn.batching===!1||!It.isBatchedMesh&&vn.batching===!0||It.isInstancedMesh&&vn.instancing===!1||!It.isInstancedMesh&&vn.instancing===!0||It.isSkinnedMesh&&vn.skinning===!1||!It.isSkinnedMesh&&vn.skinning===!0||It.isInstancedMesh&&vn.instancingColor===!0&&It.instanceColor===null||It.isInstancedMesh&&vn.instancingColor===!1&&It.instanceColor!==null||vn.envMap!==ln||Ht.fog===!0&&vn.fog!==Ne||vn.numClippingPlanes!==void 0&&(vn.numClippingPlanes!==$e.numPlanes||vn.numIntersection!==$e.numIntersection)||vn.vertexAlphas!==dn||vn.vertexTangents!==un||vn.morphTargets!==fn||vn.morphNormals!==In||vn.morphColors!==Si||vn.toneMapping!==Jn||be.isWebGL2===!0&&vn.morphTargetsCount!==Gn)&&(Hn=!0):(Hn=!0,vn.__version=Ht.version);let Cs=vn.currentProgram;Hn===!0&&(Cs=bi(Ht,yt,It));let _r=!1,Mr=!1,br=!1,Ni=Cs.getUniforms(),Sr=vn.uniforms;if(ft.useProgram(Cs.program)&&(_r=!0,Mr=!0,br=!0),Ht.id!==q&&(q=Ht.id,Mr=!0),_r||P!==F){Ni.setValue(nt,"projectionMatrix",F.projectionMatrix),Ni.setValue(nt,"viewMatrix",F.matrixWorldInverse);let fi=Ni.map.cameraPosition;fi!==void 0&&fi.setValue(nt,qe.setFromMatrixPosition(F.matrixWorld)),be.logarithmicDepthBuffer&&Ni.setValue(nt,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(Ht.isMeshPhongMaterial||Ht.isMeshToonMaterial||Ht.isMeshLambertMaterial||Ht.isMeshBasicMaterial||Ht.isMeshStandardMaterial||Ht.isShaderMaterial)&&Ni.setValue(nt,"isOrthographic",F.isOrthographicCamera===!0),P!==F&&(P=F,Mr=!0,br=!0)}if(It.isSkinnedMesh){Ni.setOptional(nt,It,"bindMatrix"),Ni.setOptional(nt,It,"bindMatrixInverse");let fi=It.skeleton;fi&&(be.floatVertexTextures?(fi.boneTexture===null&&fi.computeBoneTexture(),Ni.setValue(nt,"boneTexture",fi.boneTexture,O)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}It.isBatchedMesh&&(Ni.setOptional(nt,It,"batchingTexture"),Ni.setValue(nt,"batchingTexture",It._matricesTexture,O));let Jo=Nt.morphAttributes;if((Jo.position!==void 0||Jo.normal!==void 0||Jo.color!==void 0&&be.isWebGL2===!0)&&K.update(It,Nt,Cs),(Mr||vn.receiveShadow!==It.receiveShadow)&&(vn.receiveShadow=It.receiveShadow,Ni.setValue(nt,"receiveShadow",It.receiveShadow)),Ht.isMeshGouraudMaterial&&Ht.envMap!==null&&(Sr.envMap.value=ln,Sr.flipEnvMap.value=ln.isCubeTexture&&ln.isRenderTargetTexture===!1?-1:1),Mr&&(Ni.setValue(nt,"toneMappingExposure",M.toneMappingExposure),vn.needsLights&&wn(Sr,br),Ne&&Ht.fog===!0&&Re.refreshFogUniforms(Sr,Ne),Re.refreshMaterialUniforms(Sr,Ht,ht,tt,Me),Na.upload(nt,hs(vn),Sr,O)),Ht.isShaderMaterial&&Ht.uniformsNeedUpdate===!0&&(Na.upload(nt,hs(vn),Sr,O),Ht.uniformsNeedUpdate=!1),Ht.isSpriteMaterial&&Ni.setValue(nt,"center",It.center),Ni.setValue(nt,"modelViewMatrix",It.modelViewMatrix),Ni.setValue(nt,"normalMatrix",It.normalMatrix),Ni.setValue(nt,"modelMatrix",It.matrixWorld),Ht.isShaderMaterial||Ht.isRawShaderMaterial){let fi=Ht.uniformsGroups;for(let fs=0,fo=fi.length;fs<fo;fs++)if(be.isWebGL2){let xn=fi[fs];te.update(xn,Cs),te.bind(xn,Cs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Cs}function wn(F,yt){F.ambientLightColor.needsUpdate=yt,F.lightProbe.needsUpdate=yt,F.directionalLights.needsUpdate=yt,F.directionalLightShadows.needsUpdate=yt,F.pointLights.needsUpdate=yt,F.pointLightShadows.needsUpdate=yt,F.spotLights.needsUpdate=yt,F.spotLightShadows.needsUpdate=yt,F.rectAreaLights.needsUpdate=yt,F.hemisphereLights.needsUpdate=yt}function Vs(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(F,yt,Nt){Pe.get(F.texture).__webglTexture=yt,Pe.get(F.depthTexture).__webglTexture=Nt;let Ht=Pe.get(F);Ht.__hasExternalTextures=!0,Ht.__hasExternalTextures&&(Ht.__autoAllocateDepthBuffer=Nt===void 0,Ht.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ht.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(F,yt){let Nt=Pe.get(F);Nt.__webglFramebuffer=yt,Nt.__useDefaultFramebuffer=yt===void 0},this.setRenderTarget=function(F,yt=0,Nt=0){L=F,w=yt,R=Nt;let Ht=!0,It=null,Ne=!1,Ze=!1;if(F){let ln=Pe.get(F);ln.__useDefaultFramebuffer!==void 0?(ft.bindFramebuffer(nt.FRAMEBUFFER,null),Ht=!1):ln.__webglFramebuffer===void 0?O.setupRenderTarget(F):ln.__hasExternalTextures&&O.rebindTextures(F,Pe.get(F.texture).__webglTexture,Pe.get(F.depthTexture).__webglTexture);let dn=F.texture;(dn.isData3DTexture||dn.isDataArrayTexture||dn.isCompressedArrayTexture)&&(Ze=!0);let un=Pe.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(un[yt])?It=un[yt][Nt]:It=un[yt],Ne=!0):be.isWebGL2&&F.samples>0&&O.useMultisampledRTT(F)===!1?It=Pe.get(F).__webglMultisampledFramebuffer:Array.isArray(un)?It=un[Nt]:It=un,T.copy(F.viewport),lt.copy(F.scissor),mt=F.scissorTest}else T.copy(At).multiplyScalar(ht).floor(),lt.copy(Zt).multiplyScalar(ht).floor(),mt=pe;if(ft.bindFramebuffer(nt.FRAMEBUFFER,It)&&be.drawBuffers&&Ht&&ft.drawBuffers(F,It),ft.viewport(T),ft.scissor(lt),ft.setScissorTest(mt),Ne){let ln=Pe.get(F.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ln.__webglTexture,Nt)}else if(Ze){let ln=Pe.get(F.texture),dn=yt||0;nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,ln.__webglTexture,Nt||0,dn)}q=-1},this.readRenderTargetPixels=function(F,yt,Nt,Ht,It,Ne,Ze){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let en=Pe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Ze!==void 0&&(en=en[Ze]),en){ft.bindFramebuffer(nt.FRAMEBUFFER,en);try{let ln=F.texture,dn=ln.format,un=ln.type;if(dn!==Ks&&it.convert(dn)!==nt.getParameter(nt.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let fn=un===Ll&&(Qt.has("EXT_color_buffer_half_float")||be.isWebGL2&&Qt.has("EXT_color_buffer_float"));if(un!==ro&&it.convert(un)!==nt.getParameter(nt.IMPLEMENTATION_COLOR_READ_TYPE)&&!(un===no&&(be.isWebGL2||Qt.has("OES_texture_float")||Qt.has("WEBGL_color_buffer_float")))&&!fn){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}yt>=0&&yt<=F.width-Ht&&Nt>=0&&Nt<=F.height-It&&nt.readPixels(yt,Nt,Ht,It,it.convert(dn),it.convert(un),Ne)}finally{let ln=L!==null?Pe.get(L).__webglFramebuffer:null;ft.bindFramebuffer(nt.FRAMEBUFFER,ln)}}},this.copyFramebufferToTexture=function(F,yt,Nt=0){let Ht=Math.pow(2,-Nt),It=Math.floor(yt.image.width*Ht),Ne=Math.floor(yt.image.height*Ht);O.setTexture2D(yt,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,Nt,0,0,F.x,F.y,It,Ne),ft.unbindTexture()},this.copyTextureToTexture=function(F,yt,Nt,Ht=0){let It=yt.image.width,Ne=yt.image.height,Ze=it.convert(Nt.format),en=it.convert(Nt.type);O.setTexture2D(Nt,0),nt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,Nt.flipY),nt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Nt.premultiplyAlpha),nt.pixelStorei(nt.UNPACK_ALIGNMENT,Nt.unpackAlignment),yt.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,Ht,F.x,F.y,It,Ne,Ze,en,yt.image.data):yt.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,Ht,F.x,F.y,yt.mipmaps[0].width,yt.mipmaps[0].height,Ze,yt.mipmaps[0].data):nt.texSubImage2D(nt.TEXTURE_2D,Ht,F.x,F.y,Ze,en,yt.image),Ht===0&&Nt.generateMipmaps&&nt.generateMipmap(nt.TEXTURE_2D),ft.unbindTexture()},this.copyTextureToTexture3D=function(F,yt,Nt,Ht,It=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ne=F.max.x-F.min.x+1,Ze=F.max.y-F.min.y+1,en=F.max.z-F.min.z+1,ln=it.convert(Ht.format),dn=it.convert(Ht.type),un;if(Ht.isData3DTexture)O.setTexture3D(Ht,0),un=nt.TEXTURE_3D;else if(Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)O.setTexture2DArray(Ht,0),un=nt.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}nt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,Ht.flipY),nt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ht.premultiplyAlpha),nt.pixelStorei(nt.UNPACK_ALIGNMENT,Ht.unpackAlignment);let fn=nt.getParameter(nt.UNPACK_ROW_LENGTH),In=nt.getParameter(nt.UNPACK_IMAGE_HEIGHT),Si=nt.getParameter(nt.UNPACK_SKIP_PIXELS),Jn=nt.getParameter(nt.UNPACK_SKIP_ROWS),Rs=nt.getParameter(nt.UNPACK_SKIP_IMAGES),Gn=Nt.isCompressedTexture?Nt.mipmaps[It]:Nt.image;nt.pixelStorei(nt.UNPACK_ROW_LENGTH,Gn.width),nt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Gn.height),nt.pixelStorei(nt.UNPACK_SKIP_PIXELS,F.min.x),nt.pixelStorei(nt.UNPACK_SKIP_ROWS,F.min.y),nt.pixelStorei(nt.UNPACK_SKIP_IMAGES,F.min.z),Nt.isDataTexture||Nt.isData3DTexture?nt.texSubImage3D(un,It,yt.x,yt.y,yt.z,Ne,Ze,en,ln,dn,Gn.data):Nt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),nt.compressedTexSubImage3D(un,It,yt.x,yt.y,yt.z,Ne,Ze,en,ln,Gn.data)):nt.texSubImage3D(un,It,yt.x,yt.y,yt.z,Ne,Ze,en,ln,dn,Gn),nt.pixelStorei(nt.UNPACK_ROW_LENGTH,fn),nt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,In),nt.pixelStorei(nt.UNPACK_SKIP_PIXELS,Si),nt.pixelStorei(nt.UNPACK_SKIP_ROWS,Jn),nt.pixelStorei(nt.UNPACK_SKIP_IMAGES,Rs),It===0&&Ht.generateMipmaps&&nt.generateMipmap(un),ft.unbindTexture()},this.initTexture=function(F){F.isCubeTexture?O.setTextureCube(F,0):F.isData3DTexture?O.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?O.setTexture2DArray(F,0):O.setTexture2D(F,0),ft.unbindTexture()},this.resetState=function(){w=0,R=0,L=null,ft.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Cd?"display-p3":"srgb",e.unpackColorSpace=Xn.workingColorSpace===$u?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Fn?Do:fg}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Do?Fn:Ur}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},id=class extends Nl{};id.prototype.isWebGL1Renderer=!0;var _u=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new on(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Mu=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new on(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bu=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},Su=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},as=new V,tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyMatrix4(t),this.setXYZ(e,as.x,as.y,as.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyNormalMatrix(t),this.setXYZ(e,as.x,as.y,as.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.transformDirection(t),this.setXYZ(e,as.x,as.y,as.z);return this}setX(t,e){return this.normalized&&(e=Wn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Wn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Wn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Wn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Wn(e,this.array),n=Wn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Wn(e,this.array),n=Wn(n,this.array),s=Wn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Wn(e,this.array),n=Wn(n,this.array),s=Wn(s,this.array),r=Wn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Eu=class extends Ts{constructor(t=null,e=1,n=1,s,r,a,o,c,u=Ri,h=Ri,d,p){super(null,a,o,c,u,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ol=class extends $n{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ra=new Nn,H0=new Nn,Yc=[],V0=new es,G2=new Nn,bl=new Je,Sl=new xs,Or=class extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ol(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,G2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new es),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),V0.copy(t.boundingBox).applyMatrix4(Ra),this.boundingBox.union(V0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),Sl.copy(t.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(Sl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(bl.geometry=this.geometry,bl.material=this.material,bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sl.copy(this.boundingSphere),Sl.applyMatrix4(n),t.ray.intersectsSphere(Sl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ra),H0.multiplyMatrices(n,Ra),bl.matrixWorld=H0,bl.raycast(t,Yc);for(let a=0,o=Yc.length;a<o;a++){let c=Yc[a];c.instanceId=r,c.object=this,e.push(c)}Yc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ol(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var lo=class extends mr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new on(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},G0=new V,W0=new V,X0=new Nn,Pf=new Uo,$c=new xs,sd=class extends yi{constructor(t=new Cn,e=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)G0.fromBufferAttribute(e,s-1),W0.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=G0.distanceTo(W0);t.setAttribute("lineDistance",new tn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$c.copy(n.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,t.ray.intersectsSphere($c)===!1)return;X0.copy(s).invert(),Pf.copy(t.ray).applyMatrix4(X0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=new V,h=new V,d=new V,p=new V,m=this.isLineSegments?2:1,y=n.index,f=n.attributes.position;if(y!==null){let x=Math.max(0,a.start),C=Math.min(y.count,a.start+a.count);for(let M=x,b=C-1;M<b;M+=m){let w=y.getX(M),R=y.getX(M+1);if(u.fromBufferAttribute(f,w),h.fromBufferAttribute(f,R),Pf.distanceSqToSegment(u,h,p,d)>c)continue;p.applyMatrix4(this.matrixWorld);let q=t.ray.origin.distanceTo(p);q<t.near||q>t.far||e.push({distance:q,point:d.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let x=Math.max(0,a.start),C=Math.min(f.count,a.start+a.count);for(let M=x,b=C-1;M<b;M+=m){if(u.fromBufferAttribute(f,M),h.fromBufferAttribute(f,M+1),Pf.distanceSqToSegment(u,h,p,d)>c)continue;p.applyMatrix4(this.matrixWorld);let R=t.ray.origin.distanceTo(p);R<t.near||R>t.far||e.push({distance:R,point:d.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},q0=new V,Y0=new V,No=class extends sd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)q0.fromBufferAttribute(e,s),Y0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+q0.distanceTo(Y0);t.setAttribute("lineDistance",new tn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var is=class extends Ts{constructor(t,e,n,s,r,a,o,c,u){super(t,e,n,s,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,u;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,m=(a-h)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new xe:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],a=[],o=new V,c=new Nn;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new V)}r[0]=new V,a[0]=new V;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),p<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Ci(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,y))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ci(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],m*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fl=class extends Hs{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new xe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,m=u-this.aY;c=p*h-m*d+this.aX,u=p*d+m*h+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},rd=class extends Fl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Id(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,u){s(a,o,u*(o-r),u*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,u,h,d){let p=(a-r)/u-(o-r)/(u+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+d)+(c-o)/d;p*=h,m*=h,s(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Zc=new V,Lf=new Id,If=new Id,Df=new Id,Oo=class extends Hs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let u,h;this.closed||o>0?u=s[(o-1)%r]:(Zc.subVectors(s[0],s[1]).add(s[0]),u=Zc);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(p),m),f=Math.pow(p.distanceToSquared(h),m);_<1e-4&&(_=1),y<1e-4&&(y=_),f<1e-4&&(f=_),Lf.initNonuniformCatmullRom(u.x,d.x,p.x,h.x,y,_,f),If.initNonuniformCatmullRom(u.y,d.y,p.y,h.y,y,_,f),Df.initNonuniformCatmullRom(u.z,d.z,p.z,h.z,y,_,f)}else this.curveType==="catmullrom"&&(Lf.initCatmullRom(u.x,d.x,p.x,h.x,this.tension),If.initCatmullRom(u.y,d.y,p.y,h.y,this.tension),Df.initCatmullRom(u.z,d.z,p.z,h.z,this.tension));return n.set(Lf.calc(c),If.calc(c),Df.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function W2(i,t){let e=1-i;return e*e*t}function X2(i,t){return 2*(1-i)*i*t}function q2(i,t){return i*i*t}function Rl(i,t,e,n){return W2(i,t)+X2(i,e)+q2(i,n)}function Y2(i,t){let e=1-i;return e*e*e*t}function $2(i,t){let e=1-i;return 3*e*e*i*t}function Z2(i,t){return 3*(1-i)*i*i*t}function J2(i,t){return i*i*i*t}function Cl(i,t,e,n,s){return Y2(i,t)+$2(i,e)+Z2(i,n)+J2(i,s)}var wu=class extends Hs{constructor(t=new xe,e=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xe){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cl(t,s.x,r.x,a.x,o.x),Cl(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},od=class extends Hs{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Cl(t,s.x,r.x,a.x,o.x),Cl(t,s.y,r.y,a.y,o.y),Cl(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Tu=class extends Hs{constructor(t=new xe,e=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xe){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xe){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ad=class extends Hs{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Au=class extends Hs{constructor(t=new xe,e=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xe){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rl(t,s.x,r.x,a.x),Rl(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ru=class extends Hs{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Rl(t,s.x,r.x,a.x),Rl(t,s.y,r.y,a.y),Rl(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cu=class extends Hs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xe){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],u=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set($0(o,c.x,u.x,h.x,d.x),$0(o,c.y,u.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xe().fromArray(s))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:rd,CatmullRomCurve3:Oo,CubicBezierCurve:wu,CubicBezierCurve3:od,EllipseCurve:Fl,LineCurve:Tu,LineCurve3:ad,QuadraticBezierCurve:Au,QuadraticBezierCurve3:Ru,SplineCurve:Cu}),ld=class extends Hs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let u=0;u<c.length;u++){let h=c[u];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Pu[s.type]().fromJSON(s))}return this}},Lu=class extends ld{constructor(t){super(),this.type="Path",this.currentPoint=new xe,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Tu(this.currentPoint.clone(),new xe(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Au(this.currentPoint.clone(),new xe(t,e),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new wu(this.currentPoint.clone(),new xe(t,e),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+u,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let u=new Fl(t,e,n,s,r,a,o,c);if(this.curves.length>0){let d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);let h=u.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Iu=class i extends Cn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],u=new V,h=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let m=n+d/e*s;u.x=t*Math.cos(m),u.y=t*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new tn(a,3)),this.setAttribute("normal",new tn(o,3)),this.setAttribute("uv",new tn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xi=class i extends Cn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],m=[],y=0,_=[],f=n/2,x=0;C(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new tn(d,3)),this.setAttribute("normal",new tn(p,3)),this.setAttribute("uv",new tn(m,2));function C(){let b=new V,w=new V,R=0,L=(e-t)/n;for(let q=0;q<=r;q++){let P=[],T=q/r,lt=T*(e-t)+t;for(let mt=0;mt<=s;mt++){let Ot=mt/s,Z=Ot*c+o,ut=Math.sin(Z),tt=Math.cos(Z);w.x=lt*ut,w.y=-T*n+f,w.z=lt*tt,d.push(w.x,w.y,w.z),b.set(ut,L,tt).normalize(),p.push(b.x,b.y,b.z),m.push(Ot,1-T),P.push(y++)}_.push(P)}for(let q=0;q<s;q++)for(let P=0;P<r;P++){let T=_[P][q],lt=_[P+1][q],mt=_[P+1][q+1],Ot=_[P][q+1];h.push(T,lt,Ot),h.push(lt,mt,Ot),R+=6}u.addGroup(x,R,0),x+=R}function M(b){let w=y,R=new xe,L=new V,q=0,P=b===!0?t:e,T=b===!0?1:-1;for(let mt=1;mt<=s;mt++)d.push(0,f*T,0),p.push(0,T,0),m.push(.5,.5),y++;let lt=y;for(let mt=0;mt<=s;mt++){let Z=mt/s*c+o,ut=Math.cos(Z),tt=Math.sin(Z);L.x=P*tt,L.y=f*T,L.z=P*ut,d.push(L.x,L.y,L.z),p.push(0,T,0),R.x=ut*.5+.5,R.y=tt*.5*T+.5,m.push(R.x,R.y),y++}for(let mt=0;mt<s;mt++){let Ot=w+mt,Z=lt+mt;b===!0?h.push(Z,Z+1,Ot):h.push(Z+1,Z,Ot),q+=3}u.addGroup(x,q,b===!0?1:2),x+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},co=class i extends Xi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cd=class i extends Cn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),u(n),h(),this.setAttribute("position",new tn(r,3)),this.setAttribute("normal",new tn(r.slice(),3)),this.setAttribute("uv",new tn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(C){let M=new V,b=new V,w=new V;for(let R=0;R<e.length;R+=3)m(e[R+0],M),m(e[R+1],b),m(e[R+2],w),c(M,b,w,C)}function c(C,M,b,w){let R=w+1,L=[];for(let q=0;q<=R;q++){L[q]=[];let P=C.clone().lerp(b,q/R),T=M.clone().lerp(b,q/R),lt=R-q;for(let mt=0;mt<=lt;mt++)mt===0&&q===R?L[q][mt]=P:L[q][mt]=P.clone().lerp(T,mt/lt)}for(let q=0;q<R;q++)for(let P=0;P<2*(R-q)-1;P++){let T=Math.floor(P/2);P%2===0?(p(L[q][T+1]),p(L[q+1][T]),p(L[q][T])):(p(L[q][T+1]),p(L[q+1][T+1]),p(L[q+1][T]))}}function u(C){let M=new V;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(C),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let C=new V;for(let M=0;M<r.length;M+=3){C.x=r[M+0],C.y=r[M+1],C.z=r[M+2];let b=f(C)/2/Math.PI+.5,w=x(C)/Math.PI+.5;a.push(b,1-w)}y(),d()}function d(){for(let C=0;C<a.length;C+=6){let M=a[C+0],b=a[C+2],w=a[C+4],R=Math.max(M,b,w),L=Math.min(M,b,w);R>.9&&L<.1&&(M<.2&&(a[C+0]+=1),b<.2&&(a[C+2]+=1),w<.2&&(a[C+4]+=1))}}function p(C){r.push(C.x,C.y,C.z)}function m(C,M){let b=C*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function y(){let C=new V,M=new V,b=new V,w=new V,R=new xe,L=new xe,q=new xe;for(let P=0,T=0;P<r.length;P+=9,T+=6){C.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),R.set(a[T+0],a[T+1]),L.set(a[T+2],a[T+3]),q.set(a[T+4],a[T+5]),w.copy(C).add(M).add(b).divideScalar(3);let lt=f(w);_(R,T+0,C,lt),_(L,T+2,M,lt),_(q,T+4,b,lt)}}function _(C,M,b,w){w<0&&C.x===1&&(a[M]=C.x-1),b.x===0&&b.z===0&&(a[M]=w/2/Math.PI+.5)}function f(C){return Math.atan2(C.z,-C.x)}function x(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Fr=class extends Lu{constructor(t){super(t),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Lu().fromJSON(s))}return this}},j2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Sg(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,u,h,d,p,m;if(n&&(r=nS(i,t,r,e)),i.length>80*e){o=u=i[0],c=h=i[1];for(let y=e;y<s;y+=e)d=i[y],p=i[y+1],d<o&&(o=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p);m=Math.max(u-o,h-c),m=m!==0?32767/m:0}return Bl(r,a,e,o,c,m,0),a}};function Sg(i,t,e,n,s){let r,a;if(s===dS(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Z0(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Z0(r,i[r],i[r+1],a);return a&&Ku(a,a.next)&&(kl(a),a=a.next),a}function Fo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ku(e,e.next)||xi(e.prev,e,e.next)===0)){if(kl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Bl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&aS(i,n,s,r);let o=i,c,u;for(;i.prev!==i.next;){if(c=i.prev,u=i.next,r?Q2(i,n,s,r):K2(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(u.i/e|0),kl(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=tS(Fo(i),t,e),Bl(i,t,e,n,s,r,2)):a===2&&eS(i,t,e,n,s,r):Bl(Fo(i),t,e,n,s,r,1);break}}}function K2(i){let t=i.prev,e=i,n=i.next;if(xi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,u=n.y,h=s<r?s<a?s:a:r<a?r:a,d=o<c?o<u?o:u:c<u?c:u,p=s>r?s>a?s:a:r>a?r:a,m=o>c?o>u?o:u:c>u?c:u,y=n.next;for(;y!==t;){if(y.x>=h&&y.x<=p&&y.y>=d&&y.y<=m&&Ia(s,o,r,c,a,u,y.x,y.y)&&xi(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Q2(i,t,e,n){let s=i.prev,r=i,a=i.next;if(xi(s,r,a)>=0)return!1;let o=s.x,c=r.x,u=a.x,h=s.y,d=r.y,p=a.y,m=o<c?o<u?o:u:c<u?c:u,y=h<d?h<p?h:p:d<p?d:p,_=o>c?o>u?o:u:c>u?c:u,f=h>d?h>p?h:p:d>p?d:p,x=ud(m,y,t,e,n),C=ud(_,f,t,e,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=x&&b&&b.z<=C;){if(M.x>=m&&M.x<=_&&M.y>=y&&M.y<=f&&M!==s&&M!==a&&Ia(o,h,c,d,u,p,M.x,M.y)&&xi(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=m&&b.x<=_&&b.y>=y&&b.y<=f&&b!==s&&b!==a&&Ia(o,h,c,d,u,p,b.x,b.y)&&xi(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=x;){if(M.x>=m&&M.x<=_&&M.y>=y&&M.y<=f&&M!==s&&M!==a&&Ia(o,h,c,d,u,p,M.x,M.y)&&xi(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=C;){if(b.x>=m&&b.x<=_&&b.y>=y&&b.y<=f&&b!==s&&b!==a&&Ia(o,h,c,d,u,p,b.x,b.y)&&xi(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function tS(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ku(s,r)&&Eg(s,n,n.next,r)&&zl(s,r)&&zl(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),kl(n),kl(n.next),n=i=r),n=n.next}while(n!==i);return Fo(n)}function eS(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&uS(a,o)){let c=wg(a,o);a=Fo(a,a.next),c=Fo(c,c.next),Bl(a,t,e,n,s,r,0),Bl(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nS(i,t,e,n){let s=[],r,a,o,c,u;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,u=Sg(i,o,c,n,!1),u===u.next&&(u.steiner=!0),s.push(cS(u));for(s.sort(iS),r=0;r<s.length;r++)e=sS(s[r],e);return e}function iS(i,t){return i.x-t.x}function sS(i,t){let e=rS(i,t);if(!e)return t;let n=wg(e,i);return Fo(n,n.next),Fo(e,e.next)}function rS(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let p=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>n&&(n=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,u=s.y,h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ia(a<u?r:n,a,c,u,a<u?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),zl(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&oS(s,e)))&&(s=e,h=d)),e=e.next;while(e!==o);return s}function oS(i,t){return xi(i.prev,i,t.prev)<0&&xi(t.next,i,i.next)<0}function aS(i,t,e,n){let s=i;do s.z===0&&(s.z=ud(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lS(s)}function lS(i){let t,e,n,s,r,a,o,c,u=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<u&&(o++,n=n.nextZ,!!n);t++);for(c=u;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,u*=2}while(a>1);return i}function ud(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cS(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ia(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function uS(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hS(i,t)&&(zl(i,t)&&zl(t,i)&&fS(i,t)&&(xi(i.prev,i,t.prev)||xi(i,t.prev,t))||Ku(i,t)&&xi(i.prev,i,i.next)>0&&xi(t.prev,t,t.next)>0)}function xi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ku(i,t){return i.x===t.x&&i.y===t.y}function Eg(i,t,e,n){let s=jc(xi(i,t,e)),r=jc(xi(i,t,n)),a=jc(xi(e,n,i)),o=jc(xi(e,n,t));return!!(s!==r&&a!==o||s===0&&Jc(i,e,t)||r===0&&Jc(i,n,t)||a===0&&Jc(e,i,n)||o===0&&Jc(e,t,n))}function Jc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jc(i){return i>0?1:i<0?-1:0}function hS(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Eg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zl(i,t){return xi(i.prev,i,i.next)<0?xi(i,t,i.next)>=0&&xi(i,i.prev,t)>=0:xi(i,t,i.prev)<0||xi(i,i.next,t)<0}function fS(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wg(i,t){let e=new hd(i.i,i.x,i.y),n=new hd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Z0(i,t,e,n){let s=new hd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function kl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hd(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dS(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];J0(t),j0(n,t);let a=t.length;e.forEach(J0);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,j0(n,e[c]);let o=j2.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function J0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function j0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hl=class i extends Cn{constructor(t=new Fr([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let u=t[o];a(u)}this.setAttribute("position",new tn(s,3)),this.setAttribute("uv",new tn(r,2)),this.computeVertexNormals();function a(o){let c=[],u=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:pS,M,b=!1,w,R,L,q;x&&(M=x.getSpacedPoints(h),b=!0,p=!1,w=x.computeFrenetFrames(h,!1),R=new V,L=new V,q=new V),p||(f=0,m=0,y=0,_=0);let P=o.extractPoints(u),T=P.shape,lt=P.holes;if(!Qs.isClockWise(T)){T=T.reverse();for(let nt=0,_e=lt.length;nt<_e;nt++){let Qt=lt[nt];Qs.isClockWise(Qt)&&(lt[nt]=Qt.reverse())}}let Ot=Qs.triangulateShape(T,lt),Z=T;for(let nt=0,_e=lt.length;nt<_e;nt++){let Qt=lt[nt];T=T.concat(Qt)}function ut(nt,_e,Qt){return _e||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(_e,Qt)}let tt=T.length,ht=Ot.length;function _t(nt,_e,Qt){let be,ft,He,Pe=nt.x-_e.x,O=nt.y-_e.y,D=Qt.x-nt.x,St=Qt.y-nt.y,le=Pe*Pe+O*O,he=Pe*St-O*D;if(Math.abs(he)>Number.EPSILON){let me=Math.sqrt(le),We=Math.sqrt(D*D+St*St),Re=_e.x-O/me,ze=_e.y+Pe/me,ye=Qt.x-St/We,$e=Qt.y+D/We,ge=((ye-Re)*St-($e-ze)*D)/(Pe*St-O*D);be=Re+Pe*ge-nt.x,ft=ze+O*ge-nt.y;let hn=be*be+ft*ft;if(hn<=2)return new xe(be,ft);He=Math.sqrt(hn/2)}else{let me=!1;Pe>Number.EPSILON?D>Number.EPSILON&&(me=!0):Pe<-Number.EPSILON?D<-Number.EPSILON&&(me=!0):Math.sign(O)===Math.sign(St)&&(me=!0),me?(be=-O,ft=Pe,He=Math.sqrt(le)):(be=Pe,ft=O,He=Math.sqrt(le/2))}return new xe(be/He,ft/He)}let Dt=[];for(let nt=0,_e=Z.length,Qt=_e-1,be=nt+1;nt<_e;nt++,Qt++,be++)Qt===_e&&(Qt=0),be===_e&&(be=0),Dt[nt]=_t(Z[nt],Z[Qt],Z[be]);let At=[],Zt,pe=Dt.concat();for(let nt=0,_e=lt.length;nt<_e;nt++){let Qt=lt[nt];Zt=[];for(let be=0,ft=Qt.length,He=ft-1,Pe=be+1;be<ft;be++,He++,Pe++)He===ft&&(He=0),Pe===ft&&(Pe=0),Zt[be]=_t(Qt[be],Qt[He],Qt[Pe]);At.push(Zt),pe=pe.concat(Zt)}for(let nt=0;nt<f;nt++){let _e=nt/f,Qt=m*Math.cos(_e*Math.PI/2),be=y*Math.sin(_e*Math.PI/2)+_;for(let ft=0,He=Z.length;ft<He;ft++){let Pe=ut(Z[ft],Dt[ft],be);we(Pe.x,Pe.y,-Qt)}for(let ft=0,He=lt.length;ft<He;ft++){let Pe=lt[ft];Zt=At[ft];for(let O=0,D=Pe.length;O<D;O++){let St=ut(Pe[O],Zt[O],be);we(St.x,St.y,-Qt)}}}let Ct=y+_;for(let nt=0;nt<tt;nt++){let _e=p?ut(T[nt],pe[nt],Ct):T[nt];b?(L.copy(w.normals[0]).multiplyScalar(_e.x),R.copy(w.binormals[0]).multiplyScalar(_e.y),q.copy(M[0]).add(L).add(R),we(q.x,q.y,q.z)):we(_e.x,_e.y,0)}for(let nt=1;nt<=h;nt++)for(let _e=0;_e<tt;_e++){let Qt=p?ut(T[_e],pe[_e],Ct):T[_e];b?(L.copy(w.normals[nt]).multiplyScalar(Qt.x),R.copy(w.binormals[nt]).multiplyScalar(Qt.y),q.copy(M[nt]).add(L).add(R),we(q.x,q.y,q.z)):we(Qt.x,Qt.y,d/h*nt)}for(let nt=f-1;nt>=0;nt--){let _e=nt/f,Qt=m*Math.cos(_e*Math.PI/2),be=y*Math.sin(_e*Math.PI/2)+_;for(let ft=0,He=Z.length;ft<He;ft++){let Pe=ut(Z[ft],Dt[ft],be);we(Pe.x,Pe.y,d+Qt)}for(let ft=0,He=lt.length;ft<He;ft++){let Pe=lt[ft];Zt=At[ft];for(let O=0,D=Pe.length;O<D;O++){let St=ut(Pe[O],Zt[O],be);b?we(St.x,St.y+M[h-1].y,M[h-1].x+Qt):we(St.x,St.y,d+Qt)}}}se(),ce();function se(){let nt=s.length/3;if(p){let _e=0,Qt=tt*_e;for(let be=0;be<ht;be++){let ft=Ot[be];Ve(ft[2]+Qt,ft[1]+Qt,ft[0]+Qt)}_e=h+f*2,Qt=tt*_e;for(let be=0;be<ht;be++){let ft=Ot[be];Ve(ft[0]+Qt,ft[1]+Qt,ft[2]+Qt)}}else{for(let _e=0;_e<ht;_e++){let Qt=Ot[_e];Ve(Qt[2],Qt[1],Qt[0])}for(let _e=0;_e<ht;_e++){let Qt=Ot[_e];Ve(Qt[0]+tt*h,Qt[1]+tt*h,Qt[2]+tt*h)}}n.addGroup(nt,s.length/3-nt,0)}function ce(){let nt=s.length/3,_e=0;Me(Z,_e),_e+=Z.length;for(let Qt=0,be=lt.length;Qt<be;Qt++){let ft=lt[Qt];Me(ft,_e),_e+=ft.length}n.addGroup(nt,s.length/3-nt,1)}function Me(nt,_e){let Qt=nt.length;for(;--Qt>=0;){let be=Qt,ft=Qt-1;ft<0&&(ft=nt.length-1);for(let He=0,Pe=h+f*2;He<Pe;He++){let O=tt*He,D=tt*(He+1),St=_e+be+O,le=_e+ft+O,he=_e+ft+D,me=_e+be+D;qe(St,le,he,me)}}}function we(nt,_e,Qt){c.push(nt),c.push(_e),c.push(Qt)}function Ve(nt,_e,Qt){De(nt),De(_e),De(Qt);let be=s.length/3,ft=C.generateTopUV(n,s,be-3,be-2,be-1);Ye(ft[0]),Ye(ft[1]),Ye(ft[2])}function qe(nt,_e,Qt,be){De(nt),De(_e),De(be),De(_e),De(Qt),De(be);let ft=s.length/3,He=C.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);Ye(He[0]),Ye(He[1]),Ye(He[3]),Ye(He[1]),Ye(He[2]),Ye(He[3])}function De(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function Ye(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mS(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pu[s.type]().fromJSON(s)),new i(n,t.options)}},pS={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],u=t[s*3],h=t[s*3+1];return[new xe(r,a),new xe(o,c),new xe(u,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],u=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],m=t[s*3+1],y=t[s*3+2],_=t[r*3],f=t[r*3+1],x=t[r*3+2];return Math.abs(o-h)<Math.abs(a-u)?[new xe(a,1-c),new xe(u,1-d),new xe(p,1-y),new xe(_,1-x)]:[new xe(o,1-c),new xe(h,1-d),new xe(m,1-y),new xe(f,1-x)]}};function mS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Du=class i extends cd{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Uu=class i extends Cn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],u=[],h=[],d=t,p=(e-t)/s,m=new V,y=new xe;for(let _=0;_<=s;_++){for(let f=0;f<=n;f++){let x=r+f/n*a;m.x=d*Math.cos(x),m.y=d*Math.sin(x),c.push(m.x,m.y,m.z),u.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,h.push(y.x,y.y)}d+=p}for(let _=0;_<s;_++){let f=_*(n+1);for(let x=0;x<n;x++){let C=x+f,M=C,b=C+n+1,w=C+n+2,R=C+1;o.push(M,b,R),o.push(b,w,R)}}this.setIndex(o),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vl=class i extends Cn{constructor(t=new Fr([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)u(t);else for(let h=0;h<t.length;h++)u(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new tn(s,3)),this.setAttribute("normal",new tn(r,3)),this.setAttribute("uv",new tn(a,2));function u(h){let d=s.length/3,p=h.extractPoints(e),m=p.shape,y=p.holes;Qs.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,x=y.length;f<x;f++){let C=y[f];Qs.isClockWise(C)===!0&&(y[f]=C.reverse())}let _=Qs.triangulateShape(m,y);for(let f=0,x=y.length;f<x;f++){let C=y[f];m=m.concat(C)}for(let f=0,x=m.length;f<x;f++){let C=m[f];s.push(C.x,C.y,0),r.push(0,0,1),a.push(C.x,C.y)}for(let f=0,x=_.length;f<x;f++){let C=_[f],M=C[0]+d,b=C[1]+d,w=C[2]+d;n.push(M,b,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return gS(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function gS(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ii=class i extends Cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),u=0,h=[],d=new V,p=new V,m=[],y=[],_=[],f=[];for(let x=0;x<=n;x++){let C=[],M=x/n,b=0;x===0&&a===0?b=.5/e:x===n&&c===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let R=w/e;d.x=-t*Math.cos(s+R*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+R*r)*Math.sin(a+M*o),y.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),f.push(R+b,1-M),C.push(u++)}h.push(C)}for(let x=0;x<n;x++)for(let C=0;C<e;C++){let M=h[x][C+1],b=h[x][C],w=h[x+1][C],R=h[x+1][C+1];(x!==0||a>0)&&m.push(M,b,R),(x!==n-1||c<Math.PI)&&m.push(b,w,R)}this.setIndex(m),this.setAttribute("position",new tn(y,3)),this.setAttribute("normal",new tn(_,3)),this.setAttribute("uv",new tn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ka=class i extends Cn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],u=[],h=new V,d=new V,p=new V;for(let m=0;m<=n;m++)for(let y=0;y<=s;y++){let _=y/s*r,f=m/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(_),d.y=(t+e*Math.cos(f))*Math.sin(_),d.z=e*Math.sin(f),o.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(d,h).normalize(),c.push(p.x,p.y,p.z),u.push(y/s),u.push(m/n)}for(let m=1;m<=n;m++)for(let y=1;y<=s;y++){let _=(s+1)*m+y-1,f=(s+1)*(m-1)+y-1,x=(s+1)*(m-1)+y,C=(s+1)*m+y;a.push(_,f,C),a.push(f,x,C)}this.setIndex(a),this.setAttribute("position",new tn(o,3)),this.setAttribute("normal",new tn(c,3)),this.setAttribute("uv",new tn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Nu=class i extends Cn{constructor(t=new Ru(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,c=new V,u=new xe,h=new V,d=[],p=[],m=[],y=[];_(),this.setIndex(y),this.setAttribute("position",new tn(d,3)),this.setAttribute("normal",new tn(p,3)),this.setAttribute("uv",new tn(m,2));function _(){for(let M=0;M<e;M++)f(M);f(r===!1?e:0),C(),x()}function f(M){h=t.getPointAt(M/e,h);let b=a.normals[M],w=a.binormals[M];for(let R=0;R<=s;R++){let L=R/s*Math.PI*2,q=Math.sin(L),P=-Math.cos(L);c.x=P*b.x+q*w.x,c.y=P*b.y+q*w.y,c.z=P*b.z+q*w.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function x(){for(let M=1;M<=e;M++)for(let b=1;b<=s;b++){let w=(s+1)*(M-1)+(b-1),R=(s+1)*M+(b-1),L=(s+1)*M+b,q=(s+1)*(M-1)+b;y.push(w,R,q),y.push(R,L,q)}}function C(){for(let M=0;M<=e;M++)for(let b=0;b<=s;b++)u.x=M/e,u.y=b/s,m.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Pu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ou=class extends Cn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let u=0,h=c.length;u<h;++u){let d=c[u],p=d.start,m=d.count;for(let y=p,_=p+m;y<_;y+=3)for(let f=0;f<3;f++){let x=o.getX(y+f),C=o.getX(y+(f+1)%3);s.fromBufferAttribute(a,x),r.fromBufferAttribute(a,C),K0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let u=0;u<3;u++){let h=3*o+u,d=3*o+(u+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),K0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new tn(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function K0(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Fu=class extends mr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new on(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new on(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bu=class extends mr{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new on(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new on(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var zu=class extends mr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new on(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new on(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yu,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Td,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Kc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function xS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ha=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fd=class extends Ha{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Km,endingEnd:Km}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qm:r=t,o=2*e-n;break;case t0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qm:a=t,c=2*n-e;break;case t0:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let u=(n-e)*.5,h=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),_=y*y,f=_*y,x=-p*f+2*p*_-p*y,C=(1+p)*f+(-1.5-2*p)*_+(-.5+p)*y+1,M=(-1-m)*f+(1.5+m)*_+.5*y,b=m*f-m*_;for(let w=0;w!==o;++w)r[w]=x*a[h+w]+C*a[u+w]+M*a[c+w]+b*a[d+w];return r}},dd=class extends Ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==o;++p)r[p]=a[u+p]*d+a[c+p]*h;return r}},pd=class extends Ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},er=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kc(e,this.TimeBufferType),this.values=Kc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kc(t.times,Array),values:Kc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case eu:e=this.InterpolantFactoryMethodDiscrete;break;case nu:e=this.InterpolantFactoryMethodLinear;break;case af:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eu;case this.InterpolantFactoryMethodLinear:return nu;case this.InterpolantFactoryMethodSmooth:return af}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&xS(s))for(let o=0,c=s.length;o!==c;++o){let u=s[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===af,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,u=t[o],h=t[o+1];if(u!==h&&(o!==1||u!==t[0]))if(s)c=!0;else{let d=o*n,p=d-n,m=d+n;for(let y=0;y!==n;++y){let _=e[d+y];if(_!==e[p+y]||_!==e[m+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,p=a*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,u=0;u!==n;++u)e[c+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};er.prototype.TimeBufferType=Float32Array;er.prototype.ValueBufferType=Float32Array;er.prototype.DefaultInterpolation=nu;var Bo=class extends er{};Bo.prototype.ValueTypeName="bool";Bo.prototype.ValueBufferType=Array;Bo.prototype.DefaultInterpolation=eu;Bo.prototype.InterpolantFactoryMethodLinear=void 0;Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var md=class extends er{};md.prototype.ValueTypeName="color";var gd=class extends er{};gd.prototype.ValueTypeName="number";var xd=class extends Ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),u=t*o;for(let h=u+o;u!==h;u+=4)gs.slerpFlat(r,0,a,u-o,a,u,c);return r}},Gl=class extends er{InterpolantFactoryMethodLinear(t){return new xd(this.times,this.values,this.getValueSize(),t)}};Gl.prototype.ValueTypeName="quaternion";Gl.prototype.DefaultInterpolation=nu;Gl.prototype.InterpolantFactoryMethodSmooth=void 0;var zo=class extends er{};zo.prototype.ValueTypeName="string";zo.prototype.ValueBufferType=Array;zo.prototype.DefaultInterpolation=eu;zo.prototype.InterpolantFactoryMethodLinear=void 0;zo.prototype.InterpolantFactoryMethodSmooth=void 0;var yd=class extends er{};yd.prototype.ValueTypeName="vector";var vd=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return u.push(h,d),this},this.removeHandler=function(h){let d=u.indexOf(h);return d!==-1&&u.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=u.length;d<p;d+=2){let m=u[d],y=u[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return y}return null}}},yS=new vd,_d=class{constructor(t){this.manager=t!==void 0?t:yS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_d.DEFAULT_MATERIAL_NAME="__DEFAULT";var ku=class extends yi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new on(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Hu=class extends ku{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new on(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uf=new Nn,Q0=new V,tg=new V,Md=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new Nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ul,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Q0.setFromMatrixPosition(t.matrixWorld),e.position.copy(Q0),tg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tg),e.updateMatrixWorld(),Uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bd=class extends Md{constructor(){super(new xu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vu=class extends ku{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yi.DEFAULT_UP),this.updateMatrix(),this.target=new yi,this.shadow=new bd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Gu=class extends Cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Dd="\\[\\]\\.:\\/",vS=new RegExp("["+Dd+"]","g"),Ud="[^"+Dd+"]",_S="[^"+Dd.replace("\\.","")+"]",MS=/((?:WC+[\/:])*)/.source.replace("WC",Ud),bS=/(WCOD+)?/.source.replace("WCOD",_S),SS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ud),ES=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ud),wS=new RegExp("^"+MS+bS+SS+ES+"$"),TS=["material","materials","bones","map"],Sd=class{constructor(t,e,n){let s=n||ui.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ui=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vS,"")}static parseTrackName(t){let e=wS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);TS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ui.Composite=Sd;ui.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ui.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ui.prototype.GetterByBindingType=[ui.prototype._getValue_direct,ui.prototype._getValue_array,ui.prototype._getValue_arrayElement,ui.prototype._getValue_toArray];ui.prototype.SetterByBindingTypeAndVersioning=[[ui.prototype._setValue_direct,ui.prototype._setValue_direct_setNeedsUpdate,ui.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_array,ui.prototype._setValue_array_setNeedsUpdate,ui.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_arrayElement,ui.prototype._setValue_arrayElement_setNeedsUpdate,ui.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_fromArray,ui.prototype._setValue_fromArray_setNeedsUpdate,ui.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iE=new Float32Array(1);var ko=class extends Su{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Wu=class{constructor(t,e,n=0,s=1/0){this.ray=new Uo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Dl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Ed(t,this,n,e),n.sort(eg),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ed(t[s],this,n,e);return n.sort(eg),n}};function eg(i,t){return i.distance-t.distance}function Ed(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Ed(s[r],t,e,!0)}}var Hi=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ci(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ng=new V,Qc=new V,Xu=class{constructor(t=new V,e=new V){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){ng.subVectors(t,this.start),Qc.subVectors(this.end,this.start);let n=Qc.dot(Qc),r=Qc.dot(ng)/n;return e&&(r=Ci(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Tg={type:"change"},Nd={type:"start"},Ag={type:"end"},Qu=new Uo,Rg=new Js,AS=Math.cos(70*Zu.DEG2RAD),th=class extends pr{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ho.ROTATE,MIDDLE:Ho.DOLLY,RIGHT:Ho.PAN},this.touches={ONE:Vo.ROTATE,TWO:Vo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(K){K.addEventListener("keydown",me),this._domElementKeyEvents=K},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",me),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Tg),n.update(),r=s.NONE},this.update=(function(){let K=new V,fe=new gs().setFromUnitVectors(t.up,new V(0,1,0)),Jt=fe.clone().invert(),it=new V,xt=new gs,te=new V,oe=2*Math.PI;return function(ot=null){let G=n.object.position;K.copy(G).sub(n.target),K.applyQuaternion(fe),o.setFromVector3(K),n.autoRotate&&r===s.NONE&&lt(P(ot)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let Ft=n.minAzimuthAngle,kt=n.maxAzimuthAngle;isFinite(Ft)&&isFinite(kt)&&(Ft<-Math.PI?Ft+=oe:Ft>Math.PI&&(Ft-=oe),kt<-Math.PI?kt+=oe:kt>Math.PI&&(kt-=oe),Ft<=kt?o.theta=Math.max(Ft,Math.min(kt,o.theta)):o.theta=o.theta>(Ft+kt)/2?Math.max(Ft,o.theta):Math.min(kt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&R||n.object.isOrthographicCamera?o.radius=Dt(o.radius):o.radius=Dt(o.radius*u),K.setFromSpherical(o),K.applyQuaternion(Jt),G.copy(n.target).add(K),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let ae=!1;if(n.zoomToCursor&&R){let ie=null;if(n.object.isPerspectiveCamera){let Le=K.length();ie=Dt(Le*u);let Kt=Le-ie;n.object.position.addScaledVector(b,Kt),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let Le=new V(w.x,w.y,0);Le.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/u)),n.object.updateProjectionMatrix(),ae=!0;let Kt=new V(w.x,w.y,0);Kt.unproject(n.object),n.object.position.sub(Kt).add(Le),n.object.updateMatrixWorld(),ie=K.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;ie!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(ie).add(n.object.position):(Qu.origin.copy(n.object.position),Qu.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Qu.direction))<AS?t.lookAt(n.target):(Rg.setFromNormalAndCoplanarPoint(n.object.up,n.target),Qu.intersectPlane(Rg,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/u)),n.object.updateProjectionMatrix(),ae=!0);return u=1,R=!1,ae||it.distanceToSquared(n.object.position)>a||8*(1-xt.dot(n.object.quaternion))>a||te.distanceToSquared(n.target)>0?(n.dispatchEvent(Tg),it.copy(n.object.position),xt.copy(n.object.quaternion),te.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ze),n.domElement.removeEventListener("pointerdown",Pe),n.domElement.removeEventListener("pointercancel",D),n.domElement.removeEventListener("lostpointercapture",D),n.domElement.removeEventListener("wheel",he),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",D),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",me),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new Hi,c=new Hi,u=1,h=new V,d=new xe,p=new xe,m=new xe,y=new xe,_=new xe,f=new xe,x=new xe,C=new xe,M=new xe,b=new V,w=new xe,R=!1,L=[],q={};function P(K){return K!==null?2*Math.PI/60*n.autoRotateSpeed*K:2*Math.PI/60/60*n.autoRotateSpeed}function T(K){let fe=Math.abs(K)/(100*Math.max(1,window.devicePixelRatio||1));return Math.pow(.95,n.zoomSpeed*fe)}function lt(K){c.theta-=K}function mt(K){c.phi-=K}let Ot=(function(){let K=new V;return function(Jt,it){K.setFromMatrixColumn(it,0),K.multiplyScalar(-Jt),h.add(K)}})(),Z=(function(){let K=new V;return function(Jt,it){n.screenSpacePanning===!0?K.setFromMatrixColumn(it,1):(K.setFromMatrixColumn(it,0),K.crossVectors(n.object.up,K)),K.multiplyScalar(Jt),h.add(K)}})(),ut=(function(){let K=new V;return function(Jt,it){let xt=n.domElement;if(n.object.isPerspectiveCamera){let te=n.object.position;K.copy(te).sub(n.target);let oe=K.length();oe*=Math.tan(n.object.fov/2*Math.PI/180),Ot(2*Jt*oe/xt.clientHeight,n.object.matrix),Z(2*it*oe/xt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(Ot(Jt*(n.object.right-n.object.left)/n.object.zoom/xt.clientWidth,n.object.matrix),Z(it*(n.object.top-n.object.bottom)/n.object.zoom/xt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function tt(K){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?u/=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function ht(K){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?u*=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function _t(K,fe){if(!n.zoomToCursor)return;R=!0;let Jt=n.domElement.getBoundingClientRect(),it=K-Jt.left,xt=fe-Jt.top,te=Jt.width,oe=Jt.height;w.x=it/te*2-1,w.y=-(xt/oe)*2+1,b.set(w.x,w.y,1).unproject(n.object).sub(n.object.position).normalize()}function Dt(K){return Math.max(n.minDistance,Math.min(n.maxDistance,K))}function At(K){d.set(K.clientX,K.clientY)}function Zt(K){_t(K.clientX,K.clientY),x.set(K.clientX,K.clientY)}function pe(K){y.set(K.clientX,K.clientY)}function Ct(K){p.set(K.clientX,K.clientY),m.subVectors(p,d).multiplyScalar(n.rotateSpeed);let fe=n.domElement;lt(2*Math.PI*m.x/fe.clientHeight),mt(2*Math.PI*m.y/fe.clientHeight),d.copy(p),n.update()}function se(K){C.set(K.clientX,K.clientY),M.subVectors(C,x),M.y>0?tt(T(M.y)):M.y<0&&ht(T(M.y)),x.copy(C),n.update()}function ce(K){_.set(K.clientX,K.clientY),f.subVectors(_,y).multiplyScalar(n.panSpeed),ut(f.x,f.y),y.copy(_),n.update()}function Me(K){_t(K.clientX,K.clientY),K.deltaY<0?ht(T(K.deltaY)):K.deltaY>0&&tt(T(K.deltaY)),n.update()}function we(K){let fe=!1;switch(K.code){case n.keys.UP:K.ctrlKey||K.metaKey||K.shiftKey?mt(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ut(0,n.keyPanSpeed),fe=!0;break;case n.keys.BOTTOM:K.ctrlKey||K.metaKey||K.shiftKey?mt(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ut(0,-n.keyPanSpeed),fe=!0;break;case n.keys.LEFT:K.ctrlKey||K.metaKey||K.shiftKey?lt(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ut(n.keyPanSpeed,0),fe=!0;break;case n.keys.RIGHT:K.ctrlKey||K.metaKey||K.shiftKey?lt(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ut(-n.keyPanSpeed,0),fe=!0;break}fe&&(K.preventDefault(),n.update())}function Ve(K){if(L.length===1)d.set(K.pageX,K.pageY);else{let fe=hn(K),Jt=.5*(K.pageX+fe.x),it=.5*(K.pageY+fe.y);d.set(Jt,it)}}function qe(K){if(L.length===1)y.set(K.pageX,K.pageY);else{let fe=hn(K),Jt=.5*(K.pageX+fe.x),it=.5*(K.pageY+fe.y);y.set(Jt,it)}}function De(K){let fe=hn(K),Jt=K.pageX-fe.x,it=K.pageY-fe.y,xt=Math.sqrt(Jt*Jt+it*it);x.set(0,xt)}function Ye(K){n.enableZoom&&De(K),n.enablePan&&qe(K)}function nt(K){n.enableZoom&&De(K),n.enableRotate&&Ve(K)}function _e(K){if(L.length==1)p.set(K.pageX,K.pageY);else{let Jt=hn(K),it=.5*(K.pageX+Jt.x),xt=.5*(K.pageY+Jt.y);p.set(it,xt)}m.subVectors(p,d).multiplyScalar(n.rotateSpeed);let fe=n.domElement;lt(2*Math.PI*m.x/fe.clientHeight),mt(2*Math.PI*m.y/fe.clientHeight),d.copy(p)}function Qt(K){if(L.length===1)_.set(K.pageX,K.pageY);else{let fe=hn(K),Jt=.5*(K.pageX+fe.x),it=.5*(K.pageY+fe.y);_.set(Jt,it)}f.subVectors(_,y).multiplyScalar(n.panSpeed),ut(f.x,f.y),y.copy(_)}function be(K){let fe=hn(K),Jt=K.pageX-fe.x,it=K.pageY-fe.y,xt=Math.sqrt(Jt*Jt+it*it);if(C.set(0,xt),xt<1||x.y<1){x.copy(C);return}M.set(0,Math.pow(C.y/x.y,n.zoomSpeed)),tt(M.y),x.copy(C);let te=(K.pageX+fe.x)*.5,oe=(K.pageY+fe.y)*.5;_t(te,oe)}function ft(K){n.enableZoom&&be(K),n.enablePan&&Qt(K)}function He(K){n.enableZoom&&be(K),n.enableRotate&&_e(K)}function Pe(K){n.enabled!==!1&&(L.length===0&&(n.domElement.setPointerCapture(K.pointerId),n.domElement.addEventListener("pointermove",O),n.domElement.addEventListener("pointerup",D)),ye(K),K.pointerType==="touch"?We(K):St(K))}function O(K){n.enabled!==!1&&(K.pointerType==="touch"?Re(K):le(K))}function D(K){if(!L.includes(K.pointerId))return;$e(K),L.length===0&&((!n.domElement.hasPointerCapture||n.domElement.hasPointerCapture(K.pointerId))&&n.domElement.releasePointerCapture(K.pointerId),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",D)),n.dispatchEvent(Ag),r=s.NONE;let fe=q[L[0]];fe&&We({pointerId:L[0],pageX:fe.x,pageY:fe.y})}function St(K){let fe;switch(K.button){case 0:fe=n.mouseButtons.LEFT;break;case 1:fe=n.mouseButtons.MIDDLE;break;case 2:fe=n.mouseButtons.RIGHT;break;default:fe=-1}switch(fe){case Ho.DOLLY:if(n.enableZoom===!1)return;Zt(K),r=s.DOLLY;break;case Ho.ROTATE:if(K.ctrlKey||K.metaKey||K.shiftKey){if(n.enablePan===!1)return;pe(K),r=s.PAN}else{if(n.enableRotate===!1)return;At(K),r=s.ROTATE}break;case Ho.PAN:if(K.ctrlKey||K.metaKey||K.shiftKey){if(n.enableRotate===!1)return;At(K),r=s.ROTATE}else{if(n.enablePan===!1)return;pe(K),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Nd)}function le(K){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Ct(K);break;case s.DOLLY:if(n.enableZoom===!1)return;se(K);break;case s.PAN:if(n.enablePan===!1)return;ce(K);break}}function he(K){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(K.preventDefault(),n.dispatchEvent(Nd),Me(K),n.dispatchEvent(Ag))}function me(K){n.enabled===!1||n.enablePan===!1||we(K)}function We(K){switch(ge(K),L.length){case 1:switch(n.touches.ONE){case Vo.ROTATE:if(n.enableRotate===!1)return;Ve(K),r=s.TOUCH_ROTATE;break;case Vo.PAN:if(n.enablePan===!1)return;qe(K),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Vo.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ye(K),r=s.TOUCH_DOLLY_PAN;break;case Vo.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;nt(K),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Nd)}function Re(K){switch(ge(K),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;_e(K),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;Qt(K),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ft(K),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;He(K),n.update();break;default:r=s.NONE}}function ze(K){n.enabled!==!1&&K.preventDefault()}function ye(K){L.push(K.pointerId)}function $e(K){delete q[K.pointerId];for(let fe=0;fe<L.length;fe++)if(L[fe]==K.pointerId){L.splice(fe,1);return}}function ge(K){let fe=q[K.pointerId];fe===void 0&&(fe=new xe,q[K.pointerId]=fe),fe.set(K.pageX,K.pageY)}function hn(K){let fe=K.pointerId===L[0]?L[1]:L[0];return q[fe]}n.domElement.addEventListener("contextmenu",ze),n.domElement.addEventListener("pointerdown",Pe),n.domElement.addEventListener("pointercancel",D),n.domElement.addEventListener("lostpointercapture",D),n.domElement.addEventListener("wheel",he,{passive:!1}),this.update()}};function Cg(i,t,e){let n=new th(i,t),s=n.update.bind(n),r=new Set,a=null,o=()=>{a?.gesture||(a&&(a.gesture=!0),n.dispatchEvent({type:"gesturestart"}))};n.stopMotion=()=>{let u=i.position.clone(),h=n.target.clone(),d=n.enableDamping;n.enableDamping=!1,s(),i.position.copy(u),n.target.copy(h),n.enableDamping=d,s()},t.addEventListener("pointerdown",u=>{r.size||(a={id:u.pointerId,x:u.clientX,y:u.clientY,time:u.timeStamp,primary:u.button===0,tolerance:u.pointerType==="mouse"?5:8,label:u.target.closest?.(".maplabel button"),moved:!1,multiple:!1}),r.add(u.pointerId),t.setPointerCapture(u.pointerId),a&&r.size>1&&(a.multiple=!0,o())}),t.addEventListener("pointermove",u=>{a&&a.id===u.pointerId&&Math.hypot(u.clientX-a.x,u.clientY-a.y)>=a.tolerance&&(a.moved=!0,o())}),t.addEventListener("pointerup",u=>{let h=r.has(u.pointerId)&&r.size===1&&a&&a.id===u.pointerId&&a.primary&&!a.multiple&&!a.moved&&u.timeStamp-a.time<550&&Math.hypot(u.clientX-a.x,u.clientY-a.y)<a.tolerance,d=a?.label;r.delete(u.pointerId),r.size||(a=null),h&&(d?d.click():e(u))});let c=u=>{r.delete(u.pointerId)&&(a=null)};return t.addEventListener("pointercancel",c),t.addEventListener("lostpointercapture",c),t.addEventListener("wheel",o,{passive:!0,capture:!0}),t.addEventListener("click",u=>{(u.detail>0||u.pointerType)&&u.target.closest?.(".maplabel button")&&(u.preventDefault(),u.stopPropagation())},!0),n}var RS=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(6*i-15)+10)),Od=new V;function Pg(i,t,{now:e=()=>performance.now(),reducedMotion:n=!1}={}){let s=null,r=()=>{s=null};function a(c,u=1200,h=null,d=0){if(r(),t.stopMotion?.(),s={from:i.position.clone(),targetFrom:t.target.clone(),pos:c.pos.clone(),target:c.target.clone(),start:e(),duration:n?0:u,onDone:h,arrivalDelay:n?0:d,orbit:!!c.orbit},s.orbit){s.fromOrbit=new Hi().setFromVector3(s.from.clone().sub(s.targetFrom)),s.toOrbit=new Hi().setFromVector3(s.pos.clone().sub(s.target));let p=s.toOrbit.theta-s.fromOrbit.theta;s.toOrbit.theta=s.fromOrbit.theta+Math.atan2(Math.sin(p),Math.cos(p))}s.duration||o(s.start)}function o(c){if(!s)return!1;let u=s,h=u.duration?Math.max(0,Math.min(1,(c-u.start)/u.duration)):1,d=RS(h);if(t.target.lerpVectors(u.targetFrom,u.target,d),u.orbit){let p=u.fromOrbit,m=u.toOrbit,y=(_,f)=>_+(f-_)*d;i.position.copy(new V().setFromSpherical(new Hi(y(p.radius,m.radius),y(p.phi,m.phi),y(p.theta,m.theta)))).add(t.target)}else{if(u.hop===void 0){u.offFrom=new Hi().setFromVector3(u.from.clone().sub(u.targetFrom)),u.offTo=new Hi().setFromVector3(u.pos.clone().sub(u.target));let _=u.offTo.theta-u.offFrom.theta;u.offTo.theta=u.offFrom.theta+Math.atan2(Math.sin(_),Math.cos(_));let f=u.offFrom.radius+u.offTo.radius||1;u.hop=Math.min(.45,u.targetFrom.distanceTo(u.target)/f*.5)}let p=u.offFrom,m=u.offTo,y=(_,f)=>_+(f-_)*d;Od.setFromSpherical(new Hi(y(p.radius,m.radius)*(1+u.hop*Math.sin(d*Math.PI)),y(p.phi,m.phi),y(p.theta,m.theta))),h===1&&Od.copy(u.pos).sub(u.target),i.position.copy(t.target).add(Od)}return h===1&&c>=u.start+u.duration+u.arrivalDelay&&(s=null,u.onDone?.()),!0}return{move:a,update:o,cancel:r,get active(){return!!s},get destination(){return s}}}function Lg(i,t,{width:e,depth:n,heightAt:s,cellSize:r=20,clearance:a=8,isCut:o=()=>!1,automatic:c=()=>!1}){let u=t.update.bind(t),h=new V,d=new V,p=new V,m=new Map,y=t.domElement,_=(w,R)=>Math.abs(w)<=e/2&&Math.abs(R)<=n/2,f=(w,R,L)=>Math.max(R,Math.min(L,w));t.minDistance=10,t.maxDistance=12500,t.minPolarAngle=Math.PI/180,t.maxPolarAngle=Math.PI*.482,t.screenSpacePanning=!1,t.zoomToCursor=!0;function x(w,R){if(R.y>=-1e-5)return null;let L=0,q=t.maxDistance;for(let[mt,Ot]of[["x",e],["z",n]])if(Math.abs(R[mt])<1e-8){if(Math.abs(w[mt])>Ot/2)return null}else{let Z=(-Ot/2-w[mt])/R[mt],ut=(Ot/2-w[mt])/R[mt];L=Math.max(L,Math.min(Z,ut)),q=Math.min(q,Math.max(Z,ut))}if(q<=L)return null;let P=mt=>w.y+R.y*mt-s(w.x+R.x*mt,w.z+R.z*mt);if(P(L)<=0)return null;let T=Math.max(1,Math.ceil((q-L)*Math.hypot(R.x,R.z)/(r/2))),lt=L;for(let mt=1;mt<=T;mt++){let Ot=L+(q-L)*mt/T;if(P(Ot)<=0){for(let Z=0;Z<14;Z++){let ut=(lt+Ot)/2;P(ut)>0?lt=ut:Ot=ut}return w.clone().addScaledVector(R,(lt+Ot)/2)}lt=Ot}return null}function C(w=!0){let R=t.target,L=i.position,q=f(R.x,-e/2,e/2)-R.x,P=f(R.z,-n/2,n/2)-R.z;if(R.x+=q,R.z+=P,L.x+=q,L.z+=P,w&&Math.abs(R.y-s(R.x,R.z))>.03){h.copy(R).sub(L).normalize();let lt=x(L,h);lt&&lt.distanceTo(L)>=t.minDistance&&R.copy(lt),R.y=s(R.x,R.z)}p.copy(L).sub(R);let T=p.length();(T<t.minDistance||T>t.maxDistance)&&(T<1e-8&&p.set(0,1,0),L.copy(R).add(p.setLength(f(T,t.minDistance,t.maxDistance)))),_(L.x,L.z)&&!o(L.x,L.z)&&(L.y=Math.max(L.y,s(L.x,L.z)+a)),i.lookAt(R),i.updateMatrixWorld()}t.update=(...w)=>{d.copy(i.position);let R=u(...w);return C(!c()),R||d.distanceToSquared(i.position)>1e-10};function M(w,R){let L=y.getBoundingClientRect();i.updateMatrixWorld(),h.set((w-L.left)/L.width*2-1,1-(R-L.top)/L.height*2,1).unproject(i).sub(i.position).normalize(),t.zoomToCursor=!!x(i.position,h)}y.addEventListener("wheel",w=>M(w.clientX,w.clientY),{capture:!0,passive:!0});for(let w of["pointerdown","pointermove"])y.addEventListener(w,R=>{if(w==="pointerdown"&&R.pointerType==="mouse"&&R.button===1&&M(R.clientX,R.clientY),R.pointerType==="touch"&&!(w==="pointermove"&&!m.has(R.pointerId))&&(m.set(R.pointerId,{x:R.clientX,y:R.clientY}),m.size===2)){let[L,q]=[...m.values()];M((L.x+q.x)/2,(L.y+q.y)/2)}},{capture:!0,passive:!0});for(let w of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(w,R=>m.delete(R.pointerId),!0);function b({base:w,scale:R=1,heading:L,polar:q}={}){w||C();let P=(w?.target||t.target).clone();p.copy(w?.pos||i.position).sub(P);let T=new Hi().setFromVector3(p);return T.radius=f(T.radius*R,t.minDistance,t.maxDistance),L!==void 0&&(T.theta=-L),q!==void 0&&(T.phi=f(q,t.minPolarAngle,t.maxPolarAngle)),{target:P,pos:new V().setFromSpherical(T).add(P),orbit:!0}}return{pose:b,constrain:C,groundPoint:x}}var Wo=class extends yi{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new xe(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},Ga=new V,Ig=new Nn,Dg=new Nn,Ug=new V,Ng=new V,eh=class{constructor(t={}){let e=this,n,s,r,a,o={objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:n,height:s}},this.render=function(m,y){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Ig.copy(y.matrixWorldInverse),Dg.multiplyMatrices(y.projectionMatrix,Ig),u(m,m,y),p(m)},this.setSize=function(m,y){n=m,s=y,r=n/2,a=s/2,c.style.width=m+"px",c.style.height=y+"px"};function u(m,y,_){if(m.isCSS2DObject){Ga.setFromMatrixPosition(m.matrixWorld),Ga.applyMatrix4(Dg);let f=m.visible===!0&&Ga.z>=-1&&Ga.z<=1&&m.layers.test(_.layers)===!0;if(m.element.style.display=f===!0?"":"none",f===!0){m.onBeforeRender(e,y,_);let C=m.element;C.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(Ga.x*r+r)+"px,"+(-Ga.y*a+a)+"px)",C.parentNode!==c&&c.appendChild(C),m.onAfterRender(e,y,_)}let x={distanceToCameraSquared:h(_,m)};o.objects.set(m,x)}for(let f=0,x=m.children.length;f<x;f++)u(m.children[f],y,_)}function h(m,y){return Ug.setFromMatrixPosition(m.matrixWorld),Ng.setFromMatrixPosition(y.matrixWorld),Ug.distanceToSquared(Ng)}function d(m){let y=[];return m.traverse(function(_){_.isCSS2DObject&&y.push(_)}),y}function p(m){let y=d(m).sort(function(f,x){if(f.renderOrder!==x.renderOrder)return x.renderOrder-f.renderOrder;let C=o.objects.get(f).distanceToCameraSquared,M=o.objects.get(x).distanceToCameraSquared;return C-M}),_=y.length;for(let f=0,x=y.length;f<x;f++)y[f].element.style.zIndex=_-f}}};function Og(){let i=document.querySelector("#gesture-tour"),t=document.querySelector("#tour-open"),e=document.querySelector("#tour-skip"),n=[...i.querySelectorAll(".tour-step")],s=[...i.querySelectorAll(".tour-progress i")],r=matchMedia("(prefers-reduced-motion:reduce)"),a=[],o;function c(){a.forEach(clearTimeout),a=[],cancelAnimationFrame(o)}function u(p){n.forEach((m,y)=>{m.classList.toggle("active",y===p),m.setAttribute("aria-hidden",String(y!==p)),s[y].classList.toggle("active",y===p)})}function h(){c(),i.classList.remove("show"),i.contains(document.activeElement)&&t.focus({preventScroll:!0}),a.push(setTimeout(()=>{i.hidden=!0},r.matches?0:600))}function d(){c(),i.classList.remove("show"),n.forEach(p=>p.classList.remove("active")),i.hidden=!1,i.offsetWidth,u(0),o=requestAnimationFrame(()=>i.classList.add("show")),a.push(setTimeout(()=>u(1),3800)),a.push(setTimeout(()=>u(2),6500)),a.push(setTimeout(h,9300))}return t.addEventListener("click",d),e.addEventListener("click",h),document.addEventListener("keydown",p=>{p.key==="Escape"&&!i.hidden&&h()}),document.addEventListener("pointerdown",p=>{!i.hidden&&p.target instanceof Element&&!p.target.closest("#gesture-tour,#tour-open,#seal")&&h()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&h()}),{start:d,stop:h}}var Fg=new es,nh=new V,Wa=class extends Gu{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new tn(t,3)),this.setAttribute("uv",new tn(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ko(e,6,1);return this.setAttribute("instanceStart",new tr(n,3,0)),this.setAttribute("instanceEnd",new tr(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new ko(e,6,1);return this.setAttribute("instanceColorStart",new tr(n,3,0)),this.setAttribute("instanceColorEnd",new tr(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ou(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Fg.setFromBufferAttribute(e),this.boundingBox.union(Fg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)nh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nh)),nh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(nh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new xe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};cs.line={uniforms:Ju.merge([Ae.common,Ae.fog,Ae.line]),vertexShader:`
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
		`};var uo=class extends As{constructor(t){super({type:"LineMaterial",uniforms:Ju.clone(cs.line.uniforms),vertexShader:cs.line.vertexShader,fragmentShader:cs.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var Bg=new V,zg=new V,qi=new Bn,Yi=new Bn,gr=new Bn,Fd=new V,Bd=new Nn,$i=new Xu,kg=new V,ih=new es,sh=new xs,xr=new Bn,yr,Xo;function Hg(i,t,e){return xr.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),xr.multiplyScalar(1/xr.w),xr.x=Xo/e.width,xr.y=Xo/e.height,xr.applyMatrix4(i.projectionMatrixInverse),xr.multiplyScalar(1/xr.w),Math.abs(Math.max(xr.x,xr.y))}function CS(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,c=a;o<c;o++){$i.start.fromBufferAttribute(s,o),$i.end.fromBufferAttribute(r,o),$i.applyMatrix4(e);let u=new V,h=new V;yr.distanceSqToSegment($i.start,$i.end,h,u),h.distanceTo(u)<Xo*.5&&t.push({point:h,pointOnLine:u,distance:yr.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function PS(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,c=o.attributes.instanceStart,u=o.attributes.instanceEnd,h=Math.min(o.instanceCount,c.count),d=-t.near;yr.at(1,gr),gr.w=1,gr.applyMatrix4(t.matrixWorldInverse),gr.applyMatrix4(n),gr.multiplyScalar(1/gr.w),gr.x*=r.x/2,gr.y*=r.y/2,gr.z=0,Fd.copy(gr),Bd.multiplyMatrices(t.matrixWorldInverse,a);for(let p=0,m=h;p<m;p++){if(qi.fromBufferAttribute(c,p),Yi.fromBufferAttribute(u,p),qi.w=1,Yi.w=1,qi.applyMatrix4(Bd),Yi.applyMatrix4(Bd),qi.z>d&&Yi.z>d)continue;if(qi.z>d){let M=qi.z-Yi.z,b=(qi.z-d)/M;qi.lerp(Yi,b)}else if(Yi.z>d){let M=Yi.z-qi.z,b=(Yi.z-d)/M;Yi.lerp(qi,b)}qi.applyMatrix4(n),Yi.applyMatrix4(n),qi.multiplyScalar(1/qi.w),Yi.multiplyScalar(1/Yi.w),qi.x*=r.x/2,qi.y*=r.y/2,Yi.x*=r.x/2,Yi.y*=r.y/2,$i.start.copy(qi),$i.start.z=0,$i.end.copy(Yi),$i.end.z=0;let _=$i.closestPointToPointParameter(Fd,!0);$i.at(_,kg);let f=Zu.lerp(qi.z,Yi.z,_),x=f>=-1&&f<=1,C=Fd.distanceTo(kg)<Xo*.5;if(x&&C){$i.start.fromBufferAttribute(c,p),$i.end.fromBufferAttribute(u,p),$i.start.applyMatrix4(a),$i.end.applyMatrix4(a);let M=new V,b=new V;yr.distanceSqToSegment($i.start,$i.end,b,M),e.push({point:b,pointOnLine:M,distance:yr.origin.distanceTo(b),object:i,face:null,faceIndex:p,uv:null,uv1:null})}}}var rh=class extends Je{constructor(t=new Wa,e=new uo({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,c=e.count;a<c;a++,o+=2)Bg.fromBufferAttribute(e,a),zg.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Bg.distanceTo(zg);let r=new ko(s,2,1);return t.setAttribute("instanceDistanceStart",new tr(r,1,0)),t.setAttribute("instanceDistanceEnd",new tr(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;yr=t.ray;let a=this.matrixWorld,o=this.geometry,c=this.material;Xo=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),sh.copy(o.boundingSphere).applyMatrix4(a);let u;if(n)u=Xo*.5;else{let d=Math.max(s.near,sh.distanceToPoint(yr.origin));u=Hg(s,d,c.resolution)}if(sh.radius+=u,yr.intersectsSphere(sh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ih.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=Xo*.5;else{let d=Math.max(s.near,ih.distanceToPoint(yr.origin));h=Hg(s,d,c.resolution)}ih.expandByScalar(h),yr.intersectsBox(ih)!==!1&&(n?CS(this,e):PS(this,s,e))}};var Xa=class extends Wa{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var oh=class extends rh{constructor(t=new Xa,e=new uo({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function ho(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Cn,u=0;for(let h=0;h<i.length;++h){let d=i[h],p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,m,h),u+=m}}if(e){let h=0,d=[];for(let p=0;p<i.length;++p){let m=i[p].index;for(let y=0;y<m.count;++y)d.push(m.getX(y)+h);h+=i[p].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Vg(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){let m=[];for(let _=0;_<a[h].length;++_)m.push(a[h][_][p]);let y=Vg(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(y)}}return c}function Vg(i){let t,e,n,s=-1,r=0;for(let u=0;u<i.length;++u){let h=i[u];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new t(r),o=0;for(let u=0;u<i.length;++u)a.set(i[u].array,o),o+=i[u].array.length;let c=new $n(a,e,n);return s!==void 0&&(c.gpuType=s),c}function Gg(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),c={},u={},h=[],d=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let C=0,M=o.length;C<M;C++){let b=o[C],w=i.attributes[b];c[b]=new $n(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);let R=i.morphAttributes[b];R&&(u[b]=new $n(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized))}let m=t*.5,y=Math.log10(1/t),_=Math.pow(10,y),f=m*_;for(let C=0;C<r;C++){let M=n?n.getX(C):C,b="";for(let w=0,R=o.length;w<R;w++){let L=o[w],q=i.getAttribute(L),P=q.itemSize;for(let T=0;T<P;T++)b+=`${~~(q[d[T]](M)*_+f)},`}if(b in e)h.push(e[b]);else{for(let w=0,R=o.length;w<R;w++){let L=o[w],q=i.getAttribute(L),P=i.morphAttributes[L],T=q.itemSize,lt=c[L],mt=u[L];for(let Ot=0;Ot<T;Ot++){let Z=d[Ot],ut=p[Ot];if(lt[ut](a,q[Z](M)),P)for(let tt=0,ht=P.length;tt<ht;tt++)mt[tt][ut](a,P[tt][Z](M))}}e[b]=a,h.push(a),a++}}let x=i.clone();for(let C in i.attributes){let M=c[C];if(x.setAttribute(C,new $n(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),C in u)for(let b=0;b<u[C].length;b++){let w=u[C][b];x.morphAttributes[C][b]=new $n(w.array.slice(0,a*w.itemSize),w.itemSize,w.normalized)}}return x.setIndex(h),x}var zd=new V(-.4,.85,.35).normalize();function ah(i,t,e=0,n=0,s=0){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.translate(e,n,s),r.computeVertexNormals();let a=new on(t),o=r.attributes.normal,c=new Float32Array(o.count*3);for(let u=0;u<o.count;u++){let h=.62+.38*Math.max(0,o.getX(u)*zd.x+o.getY(u)*zd.y+o.getZ(u)*zd.z);c[u*3]=a.r*h,c[u*3+1]=a.g*h,c[u*3+2]=a.b*h}return r.deleteAttribute("normal"),r.setAttribute("color",new $n(c,3)),r}var ii=(i,t,e,n,s,r,a)=>ah(new Mi(i,t,e),n,s,r,a),Wg="#e2862b",LS="#f0c8a0",IS="#3b4a63",DS="#7c5b3c",Xg="#f3e6c4",qo="#466266",Yg="#943f2d",$g="#eee8d8",qg="#2e6fd0",US="#7a4fc9",kd="#26282a";function NS(i){let t=new Rn;t.add(new Je(ho([ii(.3,.36,.19,Wg,0,.64,0),ii(.22,.27,.1,DS,0,.66,.14),ii(.08,.33,.1,"#d27a22",-.195,.625,0),ii(.08,.33,.1,"#d27a22",.195,.625,0),ah(new Ii(.115,8,6),LS,0,.91,0),ah(new Xi(.17,.17,.025,10),Xg,0,.975,0),ah(new Xi(.09,.11,.08,10),Xg,0,1.02,0)]),i));let e=s=>{let r=new Je(ii(.11,.44,.13,IS,0,-.22,0),i);return r.position.set(s,.46,0),t.add(r),r},n=[e(-.075),e(.075)];return{group:t,px:34,real:1.65,base:[Wg,1,1],box:[-.32,-1.12,.32,.22],swing(s){n[0].rotation.x=s*.55,n[1].rotation.x=-s*.55}}}function OS(i){let t=new Rn;return t.add(new Je(ho([ii(.34,.27,1,qg,0,.195,0),ii(.352,.1,.8,qo,0,.255,.04),ii(.3,.11,.02,qo,0,.25,-.505),ii(.26,.09,.02,qo,0,.26,.505),ii(.351,.025,.98,"#f7f5ee",0,.13,0),ii(.28,.03,.86,"#d9e6f7",0,.345,.02),ii(.36,.1,.14,kd,0,.06,-.32),ii(.36,.1,.14,kd,0,.06,.32),ii(.05,.03,.01,"#ffe9a8",-.11,.12,-.505),ii(.05,.03,.01,"#ffe9a8",.11,.12,-.505)]),i)),{group:t,px:64,real:11,base:[qg,1.05,1.55],pitch:!0,box:[-.55,-.5,.55,.28]}}function FS(i){let t=new Rn;return t.add(new Je(ho([ii(.3,.3,.8,$g,0,.21,0),ii(.312,.12,.7,qo,0,.25,0),ii(.26,.1,.012,qo,0,.25,-.405),ii(.26,.1,.012,qo,0,.25,.405),ii(.32,.05,.84,Yg,0,.385,0),ii(.24,.06,.6,kd,0,.03,0)]),i)),{group:t,px:64,real:13,base:[US,.95,1.3],pitch:!0,box:[-.5,-.55,.5,.28]}}function BS(i){let t=new Rn;return t.add(new Je(ho([ii(.12,.07,.2,"#3e514c",0,-.035,0),ii(.035,.24,.035,"#594937",0,-.19,0),ii(.44,.38,.38,Yg,0,-.5,0),ii(.452,.14,.392,qo,0,-.46,0),ii(.36,.04,.32,$g,0,-.29,0)]),i)),{group:t,px:76,real:3.8,box:[-.3,-.12,.3,.72]}}function Zg(i){let t=new Rn;t.visible=!1,t.renderOrder=1e6,i.add(t);let e=new us({vertexColors:!0,transparent:!0,fog:!1,toneMapped:!1}),n=new us({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),s=(f,x,C)=>{let M=new on(x),b=f.attributes.position.count,w=new Float32Array(b*4);for(let R=0;R<b;R++)w.set([M.r,M.g,M.b,C],R*4);return f.deleteAttribute("uv"),f.deleteAttribute("normal"),f.setAttribute("color",new $n(w,4)),f},r=([f,x,C])=>new Je(ho([s(new Iu(.34,24),f,.32),s(new Uu(.34,.42,24),"#ffffff",.92)]).rotateX(-Math.PI/2).scale(x,1,C).translate(0,.005,0),n),a={walk:NS(e),bus:OS(e),funicular:FS(e),cable:BS(e)};for(let f of Object.values(a))f.group.rotation.order="YXZ",f.group.visible=!1,t.add(f.group),f.base&&f.group.add(r(f.base));let o=-1,c=f=>{let x=f.info.render.frame;x!==o&&(o=x,f.state.buffers.depth.setMask(!0),f.clearDepth())};t.traverse(f=>{f.isGroup?f.renderOrder=1e6:f.isMesh&&(f.onBeforeRender=c,f.renderOrder=f.material===e?1:0)});let u=null,h=0,d=null,p=0,m=0,y=0,_=new V;return{get visible(){return t.visible},get mode(){return u},show(f,x){f!==u&&(u&&(a[u].group.visible=!1),u=f,a[u].group.visible=!0,t.visible=!0,h=x)},hide(){u&&(a[u].group.visible=!1),t.visible=!1,u=null,d=null,m=0},update(f,x,C,M,b,w,R){if(!u)return;let L=a[u],q=Math.min(1,(b-h)/320),P=q<1?.35+.65*(1+2.2*(q-1)**3+1.2*(q-1)**2):1,T=Math.max(L.real,L.px/R);if(y=T*R,t.position.copy(f),t.scale.setScalar(T*P),x!==null)if(d===null)d=x;else{let lt=Math.atan2(Math.sin(x-d),Math.cos(x-d));d+=lt*Math.min(1,w*10)}m+=((M?1:0)-m)*Math.min(1,w*8),M&&(p+=w*Math.PI*2*2.3),L.group.rotation.set(L.pitch?Math.max(-.5,Math.min(.5,C)):0,-(d??0),u==="cable"?Math.sin(b/320)*.05*m:0),L.swing?.(Math.sin(p)*m)},screenBox(f,x,C){if(!t.visible||!u||(_.copy(t.position).project(f),_.z<-1||_.z>1))return null;let M=(_.x+1)/2*x,b=(1-_.y)/2*C,w=a[u].box,R=y;return[M+w[0]*R,b+w[1]*R,M+w[2]*R,b+w[3]*R]}}}var Jg={walk:{name:"\u6B65\u884C",color:"#e2862b"},funicular:{name:"\u7F06\u8F66",color:"#7a4fc9"},cable:{name:"\u7D22\u9053",color:"#7a4fc9"},bus:{name:"\u666F\u4EA4\u8F66",color:"#2e6fd0"}},Hd={walk:1,funicular:1.3,cable:1.6,bus:2.5},zS={walk:1,funicular:1.3,cable:1.6,bus:2.4},kS='<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-7.5L14 16v5M8 12l2-4.5 3-.5 2.5 3.5L18 11M10.5 7.8 9 13"/></svg>',HS='<svg viewBox="0 0 24 24"><path d="M3 5.5 21 3M12 4.3V8M6.5 8h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16.5v-7A1.5 1.5 0 0 1 6.5 8zM5 12.5h14"/></svg>',VS='<svg viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="15" rx="2.5"/><path d="M4.5 11h15M8 18.5V21M16 18.5V21"/><circle cx="8.5" cy="15" r=".9"/><circle cx="15.5" cy="15" r=".9"/></svg>',Vd='<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',jg='<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',GS='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',qa=i=>i>=1e3?`${(i/1e3).toFixed(1)} \u516C\u91CC`:`${Math.round(i/10)*10} \u7C73`;function nn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Kg(i){let{routes:t,world:e,camera:n,controls:s,hAt:r,realH:a=it=>it,fly:o,pose:c,cancelFlight:u,openPanel:h,closeSheetsForRoute:d,onFrame:p,isMobile:m,visibleRect:y}=i,_=document.querySelector("#route-list"),f=document.querySelector("#route-detail"),x=document.querySelector("#route-hud"),C=x.querySelector(".rh-stops"),M=x.querySelector(".rh-bar i"),b=new Rn;b.renderOrder=5,e.add(b);let w=[],R=null,L=[],q=[],P=null,T=null,lt=-1,mt=null,Ot=()=>{clearTimeout(mt),mt=null};function Z(it){let xt=it.pts,te=[],oe=it.mode==="cable"?22:2.6,ee=r(...xt[0])+oe,ot=r(...xt.at(-1))+oe,G=0,Ft=[];for(let ae=1;ae<xt.length;ae++){let ie=Math.hypot(xt[ae][0]-xt[ae-1][0],xt[ae][1]-xt[ae-1][1]);Ft.push(ie),G+=ie}let kt=0;for(let ae=0;ae<xt.length;ae++)if(ae>0){let[ie,Le]=xt[ae-1],[Kt,Ie]=xt[ae],ke=Ft[ae-1],Fe=Math.max(1,Math.ceil(ke/6));for(let an=1;an<=Fe;an++){let mn=an/Fe,gn=ie+(Kt-ie)*mn,An=Le+(Ie-Le)*mn,En=kt+ke*mn,kn=r(gn,An)+2.6,bi=it.mode==="cable"?Math.max(kn+12,ee+(ot-ee)*(En/G)):kn;te.push(new V(gn,bi,An))}kt+=ke}else te.push(new V(xt[0][0],it.mode==="cable"?ee:r(...xt[0])+2.6,xt[0][1]));return te}function ut(it,xt,te,oe={}){let ee=new Xa;ee.setPositions(it.flatMap(Ft=>[Ft.x,Ft.y,Ft.z]));let ot=new uo({color:xt,linewidth:te,transparent:!0,opacity:oe.opacity??1,depthTest:oe.depthTest??!0,depthWrite:!1,dashed:!!oe.dashed,dashSize:9,gapSize:7});ot.resolution.set(innerWidth,innerHeight),w.push(ot);let G=new oh(ee,ot);return oe.dashed&&G.computeLineDistances(),G.renderOrder=oe.order??5,G.frustumCulled=!1,b.add(G),G}addEventListener("resize",()=>{for(let it of w)it.resolution.set(innerWidth,innerHeight)});function tt(it){ht();let xt=[];it.legs.forEach((ee,ot)=>ee.parts.forEach(G=>{let Ft=Jg[G.mode].color,kt=G.mode!=="walk",ae=G.segments||[{pts:G.pts,estimated:!1}];for(let ie of ae){let Le=Z({...G,pts:ie.pts}),Kt=ie.estimated,Ie={dashed:kt||Kt};ut(Le,Ft,4,{...Ie,depthTest:!1,opacity:.38,order:4}),ut(Le,"#ffffff",8.5,{...Ie,order:5}),ut(Le,Ft,5,{...Ie,opacity:Kt?.75:1,order:6});for(let ke of Le)xt.push({p:ke,mode:G.mode,leg:ot})}}));let te=new Map;it.stops.forEach((ee,ot)=>{te.has(ee.place)||te.set(ee.place,{s:ee,idx:[]}),te.get(ee.place).idx.push(ot)});let oe=it.stops.length-1;for(let{s:ee,idx:ot}of te.values()){let G=nn("div","maplabel route-stop"+(ot.includes(0)?" start":ot.includes(oe)?" end":"")),Ft=nn("button"),kt=nn("span","rs-name",ee.n);Ft.type="button",Ft.title=ee.n,Ft.tabIndex=-1,Ft.append(nn("span","rs-num"+(ot.length>1?" multi":""),ot.map(Le=>Le+1).join("\xB7")),kt),Ft.onclick=()=>De(ot[0]);let ae=nn("i");G.append(Ft,ae);let ie=new Wo(G);ie.center.set(.5,1),ie.position.set(ee.x,r(ee.x,ee.z)+9,ee.z),b.add(ie);for(let Le of ot)L[Le]=G;q.push({box:G,b:Ft,name:kt,stem:ae,label:ie,lift:0,rank:ot.includes(0)||ot.includes(oe)?1:2+ot[0]/100})}_t="",P=ce(it,xt),document.body.classList.add("route-on")}function ht(){for(let it of[...b.children])b.remove(it),it.isLine2&&(it.geometry.dispose(),it.material.dispose()),it.isCSS2DObject&&it.element.remove();w.length=0,L=[],q=[],P=null,document.body.classList.remove("route-on")}let _t="",Dt=0,At=null,Zt=[],pe=-1e9,Ct=new V;function se(it){if(!q.length)return!1;n.updateMatrixWorld();let xt=n.matrixWorld.elements.map(Kt=>Kt.toFixed(1)).join()+n.projectionMatrix.elements.join()+innerWidth+"x"+innerHeight+":"+lt+":"+(nt.mode??"");if(xt===_t&&it-Dt<500)return!1;(!At||it-pe>=500)&&(At=y(),Zt=i.covers?.()??[],pe=it),_t=xt,Dt=it;let te=At,oe=innerWidth,ee=innerHeight,ot=[],G=[],Ft=L[lt],kt=(Kt,Ie)=>Ie.some(ke=>Kt[0]<ke[2]&&Kt[2]>ke[0]&&Kt[1]<ke[3]&&Kt[3]>ke[1]),ae=(Kt,Ie)=>[Kt[0]+Ie,Kt[1]+Ie,Kt[2]-Ie,Kt[3]-Ie],ie=[...q].sort((Kt,Ie)=>(Ie.box===Ft)-(Kt.box===Ft)||Kt.rank-Ie.rank),Le=nt.screenBox(n,oe,ee);Le&&ot.push(Le);for(let Kt of ie){!Kt.bh&&Kt.b.offsetHeight&&(Kt.bw=Kt.b.offsetWidth,Kt.bh=Kt.b.offsetHeight,Kt.h=Kt.box.offsetHeight-Kt.lift,Kt.nw=Kt.name.offsetWidth,Kt.nh=Kt.name.offsetHeight),Kt.label.getWorldPosition(Ct).project(n),Kt.on=Ct.z>-1&&Ct.z<1;let Ie=Kt.bw||26,ke=Kt.bh||26,Fe=(Ct.x+1)/2*oe,an=(1-Ct.y)/2*ee-(Kt.h||36)+ke/2,mn=An=>[Fe-Ie/2,an-An-ke/2,Fe+Ie/2,an-An+ke/2],gn=0;if(Kt.on){let An=mn(0),En=ot.filter(bi=>kt(ae(An,6),[bi])),kn=En.length?Math.max(...En.map(bi=>An[3]-bi[1]+2)):0;kn&&kn<=2*ke+6&&mn(kn)[1]>=te.top&&!kt(ae(mn(kn),4),ot)&&!kt(mn(kn),Zt)&&(gn=Math.round(kn))}Kt.dot=mn(gn),Kt.on&&ot.push(Kt.dot),Kt.stemBox=Kt.on?[Fe-4,Kt.dot[3],Fe+4,(1-Ct.y)/2*ee+5]:null,Kt.stemBox&&G.push(Kt.stemBox),gn!==Kt.lift&&(Kt.lift=gn,Kt.stem.style.height=gn?`${10+gn}px`:""),Kt.box.classList.toggle("veiled",!!Le&&Kt.on&&kt([Fe-4,Kt.dot[3],Fe+4,(1-Ct.y)/2*ee+6],[Le]))}for(let Kt of ie){let Ie=0;if(Kt.on){let ke=Kt.nw||[...Kt.name.textContent].length*12+20,Fe=Kt.nh||22,[an,mn,gn,An]=Kt.dot,En=(mn+An)/2,kn=[[gn+3,En-Fe/2,gn+3+ke,En+Fe/2],[an-3-ke,En-Fe/2,an-3,En+Fe/2]],bi=wn=>wn[0]>=te.left+4&&wn[2]<=te.right-4&&wn[1]>=te.top+2&&wn[3]<=te.bottom-2,hs=G.filter(wn=>wn!==Kt.stemBox),Ai=wn=>bi(wn)&&!kt(wn,Zt),Ln=kn.findIndex(wn=>Ai(wn)&&!kt(wn,ot)&&!kt(wn,hs));Ln<0&&Kt.box===Ft&&(Ln=kn.findIndex(wn=>Ai(wn)&&!(Le&&kt(wn,[Le]))),Ln<0&&(Ln=kn.findIndex(Ai)),Ln<0&&(Ln=kn.findIndex(bi)),Ln<0&&(Ln=Math.max(0,kn.findIndex(wn=>wn[0]>=0&&wn[2]<=oe)))),Ln>=0&&(Ie=Ln?-1:1,ot.push(kn[Ln]))}Kt.box.classList.toggle("named",Ie!==0),Kt.box.classList.toggle("flip",Ie===-1)}return!0}function ce(it,xt){let te=[],oe=[],ee=[],ot=0;xt.forEach((ae,ie)=>{ie&&(ot+=ae.p.distanceTo(xt[ie-1].p)/Hd[ae.mode]),te.push(ae.p),oe.push(ot),ee.push(ae.mode)});let G=it.stops.map((ae,ie)=>{if(ie===0)return 0;let Le=0,Kt=1/0,Ie=xt.findLastIndex(ke=>ke.leg===ie-1);for(let ke=Math.max(0,Ie-40);ke<=Ie;ke++){let Fe=Math.hypot(te[ke].x-ae.x,te[ke].z-ae.z);Fe<Kt&&(Kt=Fe,Le=ke)}return oe[Le]}),Ft=it.legs.map((ae,ie)=>oe[xt.findLastIndex(Le=>Le.leg===ie)]),kt=[];for(let ae=1;ae<xt.length;ae++)xt[ae].mode!==xt[ae-1].mode&&xt[ae].leg===xt[ae-1].leg&&kt.push(oe[ae-1]);return{pts:te,cum:oe,modes:ee,total:ot,stopAt:G,legEnd:Ft,switches:kt}}function Me(it,xt){let{pts:te,cum:oe}=it,ee=0,ot=oe.length-1;if(xt<=0)return te[0].clone();if(xt>=oe[ot])return te[ot].clone();for(;ot-ee>1;){let Ft=ee+ot>>1;oe[Ft]<=xt?ee=Ft:ot=Ft}let G=(xt-oe[ee])/Math.max(1e-6,oe[ot]-oe[ee]);return te[ee].clone().lerp(te[ot],G)}function we(it,xt){let{cum:te,modes:oe}=it,ee=0,ot=te.length-1;if(xt>=te[ot])return oe[ot];for(;ot-ee>1;){let G=ee+ot>>1;te[G]<=xt?ee=G:ot=G}return oe[ot]}function Ve(it){let xt=[];it.legs.forEach(Ln=>Ln.parts.forEach(wn=>wn.pts.forEach(([Vs,F],yt)=>{(yt%3===0||yt===wn.pts.length-1)&&xt.push([Vs,F,8,0,0])}))),it.stops.forEach(Ln=>xt.push([Ln.x,Ln.z,9,15,38]));let te=xt.length,oe=xt.reduce((Ln,wn)=>Ln+wn[0],0)/te,ee=xt.reduce((Ln,wn)=>Ln+wn[1],0)/te,ot=0,G=0,Ft=0;for(let[Ln,wn]of xt)ot+=(Ln-oe)**2,G+=(wn-ee)**2,Ft+=(Ln-oe)*(wn-ee);let kt=Math.atan2(2*Ft,ot-G)/2*180/Math.PI;for(;kt-25>90;)kt-=180;for(;25-kt>90;)kt+=180;let ae=52,ie=y(),Le=innerWidth,Kt=innerHeight,Ie=22,ke=16,Fe={w:ie.right-ie.left,h:ie.bottom-ie.top},an=(ie.left+ie.right)/2+ie.shiftX,mn=(ie.top+ie.bottom)/2+ie.shiftY,gn=new Wi(43,Le/Kt,1,6e4),An=new V,En=new V,kn=new V,bi=oe,hs=ee,Ai=1600;for(let Ln=0;Ln<30;Ln++){let wn=c(bi,hs,Ai,kt,ae);gn.position.copy(wn.pos),gn.lookAt(wn.target),gn.updateMatrixWorld();let Vs=1/0,F=-1/0,yt=1/0,Nt=-1/0;for(let[ln,dn,un,fn,In]of xt){An.set(ln,(r(ln,dn)+un)*e.scale.y,dn).project(gn);let Si=(An.x+1)/2*Le,Jn=(1-An.y)/2*Kt;Vs=Math.min(Vs,Si-fn),F=Math.max(F,Si+fn),yt=Math.min(yt,Jn-In),Nt=Math.max(Nt,Jn)}let Ht=Math.max((F-Vs)/Math.max(80,Fe.w-2*Ie),(Nt-yt)/Math.max(60,Fe.h-2*ke)),It=2*Ai*Math.tan(43*Math.PI/360)/Kt,Ne=(Vs+F)/2-an,Ze=(yt+Nt)/2-mn;En.setFromMatrixColumn(gn.matrixWorld,0).setY(0).normalize(),kn.setFromMatrixColumn(gn.matrixWorld,2).negate().setY(0).normalize();let en=It/Math.cos(ae*Math.PI/180);if(bi+=(En.x*Ne*It-kn.x*Ze*en)*.85,hs+=(En.z*Ne*It-kn.z*Ze*en)*.85,Ai=Math.min(12e3,Math.max(250,Ai*Math.min(1.8,Math.max(.55,Ht)))),Math.abs(Ht-1)<.01&&Math.abs(Ne)<2&&Math.abs(Ze)<2)break}return c(bi,hs,Ai*1.06,kt,ae)}function qe(){if(He(),!R)return;let it=Ve(R);o(it,1500)}function De(it){if(!R)return;He();let xt=R.stops[it];o(c(xt.x,xt.z,R.id==="tiantai-classic"?420:260,25,55),1300),Ye(it)}function Ye(it){lt=it;for(let xt of new Set(L))xt.classList.toggle("active",xt===L[it]);f.querySelectorAll(".rs-stop").forEach(xt=>xt.classList.toggle("active",+xt.dataset.i===it)),Jt()}let nt=Zg(i.scene??e.parent??e),_e={walk:"\u6B65\u884C",bus:"\u4E58\u666F\u4EA4\u8F66",funicular:"\u4E58\u7F06\u8F66",cable:"\u4E58\u7D22\u9053"},Qt={bus:"\u666F\u4EA4\u8F66",funicular:"\u7F06\u8F66",cable:"\u7D22\u9053"},be=(it,xt)=>xt==="walk"?`\u4E0B${it==="bus"?"\u8F66":Qt[it]}\u6B65\u884C`:it==="walk"?`\u4E58${Qt[xt]}`:`\u6362\u4E58${Qt[xt]}`;function ft(){if(!R||!P)return;Ot(),u(),d(),s.stopMotion?.();let it=Math.min(50,Math.max(22,P.total/90)),xt=R.id==="tiantai-classic"?430:250;T??={s:0,speed:P.total/it,pause:1.2,stop:0,heading:null,dist:xt,camDist:xt},T.paused=!1,Ye(T.stop),Jt()}function He(){Ot(),!(!T||T.paused)&&(T.paused=!0,Jt())}function Pe(it){if(T.pause>0)T.pause-=it,T.pause<=0&&(T.switching=!1);else{let Fe=T.s,an=T.stop+1,mn=an<P.stopAt.length?P.stopAt[an]:1/0,gn=Math.min(P.total,Fe+T.speed*it),An=P.switches.find(En=>En>Fe&&En<=gn&&En<mn);An!==void 0?(gn=An,T.pause=.8,T.switching=!0):gn>=mn&&(gn=mn,T.stop=an,T.pause=1.1),T.s=gn,T.stop===an&&Ye(an)}let xt=we(P,T.s),te=Hd[xt];T.camDist+=(T.dist*zS[O()]-T.camDist)*Math.min(1,it*.7);let oe=T.camDist/T.dist,ee=Me(P,T.s),ot=Me(P,T.s+Math.min(160*(T.speed/90),400*oe/te)),G=Math.atan2(ot.x-ee.x,-(ot.z-ee.z));T.heading===null&&(T.heading=G);let Ft=G-T.heading;Ft=Math.atan2(Math.sin(Ft),Math.cos(Ft)),T.heading+=Ft*Math.min(1,it*1.6/oe);let kt=ee.y*e.scale.y,ae=57*Math.PI/180,ie=T.camDist,Le=new V(ee.x,kt,ee.z),Kt=Le.clone().add(new V(-Math.sin(T.heading)*ie*Math.sin(ae),ie*Math.cos(ae),Math.cos(T.heading)*ie*Math.sin(ae))),Ie=Math.min(1,it*3.2*te/oe);s.target.lerp(Le,Ie),n.position.lerp(Kt,Ie);let ke=T.pause<=0&&T.stop+1<P.stopAt.length;ke!==T.moving&&(T.moving=ke,ke&&(T.swapped=!1),Jt()),fe(T.s/P.total),T.s>=P.total&&T.pause<=0&&(T=null,Ye(-1),Jt(!0),mt=setTimeout(()=>{mt=null,h("routes"),f.scrollTop=0,qe()},400))}function O(){let it=T.stop,xt=R.legs[it];return xt&&it>0&&T.s<=P.legEnd[it-1]?xt.parts[0].mode:we(P,T.s)}let D=new V;function St(it,xt){let te=O();te!==T.mode&&(T.fromMode=T.mode,T.mode=te,T.swapped=!!T.fromMode,nt.show(te,it),Jt());let oe=Me(P,T.s),ee=r(oe.x,oe.z);D.set(oe.x,(te==="cable"?Math.max(oe.y,ee+20):ee+2.6)*e.scale.y,oe.z);let ot=10/Hd[te],G=Me(P,Math.max(0,T.s-ot)),Ft=Me(P,Math.min(P.total,T.s+ot)),kt=Math.hypot(Ft.x-G.x,Ft.z-G.z),ae=kt>1?Math.atan2(Ft.x-G.x,-(Ft.z-G.z)):null,ie=kt>1?Math.atan2((Ft.y-G.y)*e.scale.y,kt):0,Le=innerHeight/(2*Math.max(1,n.position.distanceTo(D))*Math.tan(43*Math.PI/360));nt.update(D,ae,ie,!T.paused&&T.pause<=0,it,xt,Le)}p((it,xt)=>{if(!T||!P){nt.visible&&nt.hide();return}let te=Math.min(xt,64)/1e3;T.paused||Pe(te),T&&St(it,te)}),s.addEventListener("gesturestart",He);function le(it){let xt=nn("button","route-card"+(it.featured?" featured":""));return xt.type="button",xt.append(nn("span","rc-by",it.by),nn("strong","",it.name),nn("span","rc-meta",`${it.duration} \xB7 \u6B65\u884C ${qa(it.walkM)} \xB7 \u722C\u5347 ${it.climb} \u7C73`)),it.fit&&xt.append(nn("span","rc-fit","\u9002\u5408\uFF1A"+it.fit)),xt.append(nn("span","rc-path",it.stops.map(te=>te.n).filter((te,oe,ee)=>ee.indexOf(te)===oe).join(" \u2192 "))),xt.onclick=()=>ye(it.id),xt}function he(){_.replaceChildren(...t.map(le))}function me(it){let xt=[],te=[],oe=[],ee=0;it.legs.forEach((Fe,an)=>{oe.push({s:ee,i:an}),Fe.parts.forEach(mn=>{if(mn.mode==="bus")return;let gn=Z(mn);gn.forEach((An,En)=>{(En||!xt.length)&&(xt.length&&(ee+=Math.hypot(An.x-gn[Math.max(0,En-1)].x,An.z-gn[Math.max(0,En-1)].z)),xt.push(ee),te.push(a(An.y-2.6)))})})}),oe.push({s:ee,i:it.stops.length-1});let ot=300,G=64,Ft=Math.min(...te),kt=Math.max(...te),ae=Math.max(40,kt-Ft),ie=Fe=>Fe/Math.max(1,ee)*ot,Le=Fe=>G-6-(Fe-Ft)/ae*(G-16),Kt=xt.map((Fe,an)=>`${an?"L":"M"}${ie(Fe).toFixed(1)} ${Le(te[an]).toFixed(1)}`).join(""),Ie=`<svg viewBox="0 0 ${ot} ${G}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-area" d="${Kt}L${ot} ${G}L0 ${G}Z"/><path class="pf-line" d="${Kt}"/>${oe.map(Fe=>{let an=xt.findIndex(gn=>gn>=Fe.s),mn=Le(te[Math.max(0,an===-1?te.length-1:an)]);return`<circle cx="${ie(Fe.s).toFixed(1)}" cy="${mn.toFixed(1)}" r="3"/>`}).join("")}</svg>`,ke=nn("div","route-profile");return ke.innerHTML=Ie,ke.append(nn("span","pf-hi",`${Math.round(kt)} \u7C73`),nn("span","pf-lo",`${Math.round(Ft)} \u7C73`),nn("span","pf-cap","\u6CBF\u9014\u6D77\u62D4")),ke}function We(it){let xt=it.parts.map(ot=>ot.mode==="walk"?`\u6B65\u884C${it.minutesBy!=="\u4F30\u7B97"&&it.parts.length===1?"\u7EA6 "+it.minutes:"\u7EA6 "+ot.minutes} \u5206\u949F \xB7 ${qa(ot.m)}${ot.up>=15?` \xB7 \u4E0A\u5761 ${ot.up} \u7C73`:ot.down>=15?` \xB7 \u4E0B\u5761 ${ot.down} \u7C73`:""}`:ot.mode==="bus"?`\u5750${ot.line}\u7EA6 ${ot.minutes} \u5206\u949F \xB7 ${qa(ot.m)}`:`\u5750${ot.line}\u7EA6 ${ot.minutes} \u5206\u949F`),te=it.parts.flatMap(ot=>ot.segments||[]).filter(ot=>ot.estimated).reduce((ot,G)=>ot+G.m,0),oe=it.parts.at(-1)?.segments?.at(-1),ee=oe?.estimated?oe.m:0;return xt.join("\uFF0C\u518D")+(te>=1?` \xB7 \u542B\u7EA6 ${qa(te)}\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF08\u672A\u6838\u5B9E\u901A\u884C${ee>=10?`\uFF0C\u672B\u6BB5\u7EA6 ${qa(ee)}`:""}\uFF09`:"")}function Re(it){let xt=it.parts.find(te=>te.mode!=="walk")?.mode;return xt==="bus"?VS:xt?HS:kS}function ze(it){f.replaceChildren();let xt=nn("div","route-top"),te=nn("button","route-back","\u5168\u90E8\u8DEF\u7EBF");te.type="button",te.onclick=$e,xt.append(te,nn("span","rc-by",it.by));let oe=nn("div","route-stats"),ee=it.walkMinutes>=60?`\u7EA6 ${(it.walkMinutes/60).toFixed(1)} \u5C0F\u65F6`:`\u7EA6 ${it.walkMinutes} \u5206\u949F`;for(let[Ie,ke]of[[it.duration,"\u5168\u7A0B"],[qa(it.walkM),"\u6B65\u884C"],[ee,"\u6B65\u884C\u7528\u65F6"],[`${it.climb} \u7C73`,"\u7D2F\u8BA1\u722C\u5347"]]){let Fe=nn("span");Fe.append(nn("b","",Ie),nn("small","",ke)),oe.append(Fe)}let ot=nn("div","route-actions"),G=nn("button","btn primary route-play");G.type="button",G.innerHTML=Vd,G.append("\u8DEF\u7EBF\u9884\u6F14"),G.onclick=()=>T&&!T.paused?He():ft();let Ft=nn("button","btn ghost");Ft.type="button",Ft.innerHTML=GS,Ft.append("\u770B\u5168\u7A0B"),Ft.onclick=qe,ot.append(G,Ft);let kt=nn("ol","route-steps");it.stops.forEach((Ie,ke)=>{let Fe=nn("li","rs-stop");Fe.dataset.i=ke;let an=nn("button");an.type="button",an.onclick=()=>De(ke),an.append(nn("span","rs-num",String(ke+1)),nn("strong","",Ie.n)),Ie.note&&an.append(nn("small","",Ie.note)),Fe.append(an),kt.append(Fe);let mn=it.legs[ke];if(mn){let gn=nn("li","rs-leg"),An=nn("span","rs-icon");An.innerHTML=Re(mn);let En=nn("span","rs-leg-text",We(mn));mn.note&&En.append(nn("em","",mn.note)),gn.append(An,En),kt.append(gn)}});let ae=nn("ul","route-tips");for(let Ie of it.tips)ae.append(nn("li","",Ie));let ie=nn("details","more");ie.append(nn("summary","","\u8D44\u6599\u4E0E\u4F9D\u636E")),ie.append(nn("p","","\u7EBF\u8DEF\u6CBF\u5730\u56FE\u4E0A\u7684\u6B65\u9053\u3001\u53F0\u9636\u548C\u8857\u9053\u7ED8\u5236\uFF1B\u5730\u56FE\u7F3A\u5931\u5904\u3001\u70B9\u4F4D\u5230\u8DEF\u7F51\u3001\u7A7F\u8FC7\u5E7F\u573A\u548C\u5317\u95E8\u95E8\u697C\u7B49\u5F3A\u5236\u8FDE\u63A5\u6BB5\u6309\u76F4\u7EBF\u793A\u610F\uFF08\u865A\u7EBF\uFF09\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6216\u5DF2\u6838\u5B9E\u53EF\u901A\u884C\u9053\u8DEF\uFF0C\u8BF7\u4EE5\u73B0\u573A\u9053\u8DEF\u4E3A\u51C6\u3002\u6B65\u884C\u65F6\u95F4\u6309\u8DDD\u79BB\u548C\u5761\u5EA6\u4F30\u7B97\uFF08\u53F0\u9636\u7528\u65F6\u589E\u52A0\u4E09\u6210\uFF09\uFF0C\u6BCF\u4E2A\u4EBA\u5FEB\u6162\u4E0D\u540C\uFF1B\u6807\u201C\u4E1A\u4E3B\u63D0\u4F9B\u201D\u7684\u4E3A\u5C45\u4E4B\u6797\u4E1A\u4E3B\u7ED9\u51FA\u7684\u65F6\u95F4\u3002\u7F06\u8F66\u3001\u7D22\u9053\u548C\u666F\u4EA4\u8F66\u7684\u4E58\u5750\u65F6\u95F4\u6309\u7EBF\u8DEF\u957F\u5EA6\u4F30\u7B97\uFF0C\u4E0D\u542B\u6392\u961F\u3002\u5F00\u653E\u548C\u8FD0\u884C\u65F6\u95F4\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6\u3002"));let Le=nn("div","links");for(let Ie of it.sources)if(Ie.url){let ke=nn("a","",Ie.name);ke.href=Ie.url,ke.target="_blank",ke.rel="noopener",Le.append(ke)}else Le.append(nn("span","",Ie.name));ie.append(Le);let Kt=nn("p","route-summary route-legend","\u6A59\u8272\u5B9E\u7EBF\uFF1A\u5730\u56FE\u6B65\u9053\uFF1B\u6A59\u8272\u865A\u7EBF\uFF1A\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF0C\u672A\u6838\u5B9E\u53EF\u901A\u884C\uFF1B\u84DD\uFF0F\u7D2B\u865A\u7EBF\uFF1A\u4E58\u8F66\u6BB5\uFF08\u5176\u4E2D\u76F4\u7EBF\u63A5\u9A73\u89C1\u884C\u7A0B\u63D0\u793A\uFF09\u3002");f.append(xt,nn("h3","route-title",it.name),oe,ot,Kt,nn("p","route-summary",it.summary),me(it),kt,nn("h4","","\u51FA\u53D1\u524D\u770B\u770B"),ae,ie),f.scrollTop=0}function ye(it){let xt=t.find(oe=>oe.id===it);if(!xt)return;He(),T=null,R=xt,lt=-1,h("routes"),_.hidden=!0,f.hidden=!1,ze(xt),tt(xt),hn(xt),K="",Jt();let te=Ve(xt);o(te,1600),f.focus?.({preventScroll:!0})}function $e(){let it=R,xt=f.contains(document.activeElement);He(),u(),T=null,R=null,ht(),C.replaceChildren(),f.hidden=!0,_.hidden=!1,Jt(),xt&&it&&_.children[t.indexOf(it)]?.focus?.({preventScroll:!0})}function ge(it){let xt=it.parts.find(te=>te.mode!=="walk");return`${xt?Jg[xt.mode].name:"\u6B65\u884C"} ${it.minutes} \u5206\u949F`}function hn(it){C.replaceChildren(),it.stops.forEach((xt,te)=>{let oe=nn("li","rh-stop"+(te===0?" start":te===it.stops.length-1?" end":""));oe.dataset.i=te;let ee=nn("button");ee.type="button",ee.onclick=()=>De(te),ee.append(nn("span","rs-num",String(te+1)),nn("span","rh-name",xt.n)),oe.append(ee),C.append(oe);let ot=it.legs[te];if(ot){let G=nn("li","rh-leg");G.dataset.i=te;let Ft=nn("span","rs-icon");Ft.innerHTML=Re(ot),G.append(Ft,nn("span","",ge(ot))),C.append(G)}})}let K="";function fe(it){M.style.transform=`scaleX(${Math.max(0,Math.min(1,it)).toFixed(4)})`}function Jt(it){i.onPlaybackChange?.();let xt=!!T&&!T.paused,te=xt?"\u6682\u505C\u9884\u6F14":T?"\u7EE7\u7EED\u9884\u6F14":"\u8DEF\u7EBF\u9884\u6F14",oe=f.querySelector(".route-play");if(oe&&(oe.innerHTML=xt?jg:Vd,oe.append(te)),!R){x.hidden=!0;return}let ee=R.stops.length,ot=T?T.stop:lt,G=!!T?.moving,Ft=R.stops[Math.max(0,ot)],kt=R.stops[ot+1];x.querySelector("b").textContent=R.short;let ae=(Kt,Ie,ke)=>{let Fe=nn("span","rh-where",Kt),an=Ie?ke?[nn("span","rh-note",Ie),Fe]:[Fe,nn("span","rh-note",Ie)]:[Fe];T?.paused&&an.unshift(nn("span","rh-note","\u5DF2\u6682\u505C \xB7\xA0")),x.querySelector("small").replaceChildren(...an)};T?G&&kt?ae(`${_e[T.mode]??"\u6B63\u5728"}\u524D\u5F80 ${kt.n}`):T.switching&&kt?ae(`\xA0\xB7 \u524D\u5F80 ${kt.n}`,be(T.fromMode,T.mode),!0):ae(ot===0?`\u4ECE ${Ft.n} \u51FA\u53D1`:`${ot+1}/${ee} \u5230\u8FBE ${Ft.n}`,T.swapped?`\xA0\xB7 ${be(T.fromMode,T.mode)}`:""):ae(ot>=0?`${ot+1}/${ee} \xB7 ${Ft.n}`:it?"\u9884\u6F14\u5B8C\u6BD5 \xB7 \u53EF\u518D\u770B\u4E00\u6B21":`${ee} \u7AD9 \xB7 ${R.duration} \xB7 \u70B9 \u25B6 \u5F00\u59CB\u9884\u6F14`);let ie=x.querySelector(".rh-play");ie.innerHTML=xt?jg:Vd,ie.setAttribute("aria-label",te),x.hidden=!1,x.classList.toggle("playing",xt),x.classList.toggle("live",!!T);for(let Kt of C.children){let Ie=+Kt.dataset.i,ke=Kt.classList.contains("rh-stop");Kt.classList.toggle("done",!!it||Ie<ot),ke?(Kt.classList.toggle("current",Ie===ot),Kt.classList.toggle("next",!!T&&Ie===ot+1)):Kt.classList.toggle("moving",G&&Ie===ot)}fe(T?T.s/P.total:it?1:ot>=0&&P?P.stopAt[ot]/P.total:0);let Le=`${R.id}:${ot}:${!!T}`;if(Le!==K&&x.offsetParent){K=Le;let Kt=C.querySelector(`.rh-stop[data-i="${Math.max(0,ot)}"]`);if(Kt){let Ie=parseFloat(globalThis.getComputedStyle?.(C).paddingLeft??12);C.scrollTo?.({left:Math.max(0,Kt.offsetLeft-Ie),behavior:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}}return x.querySelector(".rh-play").onclick=()=>T&&!T.paused?He():ft(),x.querySelector(".rh-list").onclick=()=>{He(),h("routes")},x.querySelector(".rh-close").onclick=$e,addEventListener("keydown",it=>{it.key==="Escape"&&T&&He()}),he(),{open:ye,close:$e,stopPreview:He,startPreview:ft,updateLabels:se,get labelObjects(){return q.map(it=>it.label)},get active(){return R},get previewing(){return!!T&&!T.paused},get canResume(){return!!T?.paused}}}var WS={\u53F2\u6599:"history",\u4FE1\u4EF0:"belief",\u4F20\u8BF4:"legend",\u5EFA\u7B51:"building",\u5730\u8C8C:"building",\u63D0\u793A:"tip"};function Zn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Gd(i){return Zn("span","kind k-"+(WS[i]||"tip"),i)}var XS=i=>/^1\d{10}$/.test(i)?`${i.slice(0,3)} ${i.slice(3,7)} ${i.slice(7)}`:i;function Qg(i){let t=Zn("p","guide-src");return t.append(Zn("span","","\u6765\u6E90\uFF1A")),i.forEach((e,n)=>{let s=Zn("a","",e.name);s.href=e.url,s.target="_blank",s.rel="noopener",t.append(s),n<i.length-1&&t.append("\uFF1B")}),t}function t1(i){let t=Zn("dl","guide-rows");for(let[e,n]of i)t.append(Zn("dt","",e),Zn("dd","",n));return t}function e1(i,t){let e=i.guide;if(!e){t.replaceChildren(Zn("p","empty","\u6E38\u89C8\u987B\u77E5\u6682\u65F6\u6CA1\u6709\u52A0\u8F7D\uFF0C\u5237\u65B0\u9875\u9762\u518D\u8BD5\u3002"));return}t.replaceChildren(Zn("p","guide-intro",`\u51FA\u53D1\u524D\u770B\u770B \xB7 \u5B98\u65B9\u8D44\u6599 ${e.verified} \u6838\u9A8C`));for(let r of e.sections){let a=Zn("details","guide-sec"),o=Zn("summary"),c=Zn("div","guide-body");a.dataset.id=r.id,o.append(Zn("b","",r.title),Zn("small","",r.teaser)),a.append(o,c);for(let[u,h]of r.paras||[]){let d=Zn("p","story");d.append(Gd(u),h),c.append(d)}if(r.rows?.length&&c.append(t1(r.rows)),r.transitHours&&i.transit&&c.append(Zn("h4","","\u8FD0\u8425\u65F6\u95F4"),t1([...i.transit.routes.map(u=>[u.name,u.hours]),...i.transit.cableways.map(u=>[u.name,u.hours+(u.phone?` \xB7 \u54A8\u8BE2 ${u.phone}`:"")])])),r.items?.length){let u=Zn("ul","guide-list");for(let h of r.items)u.append(Zn("li","",h));c.append(u)}if(r.phones?.length){let u=Zn("ul","guide-phones");for(let[h,d,p]of r.phones){let m=Zn("li"),y=Zn("span","nums");for(let _ of d){let f=Zn("a","",XS(_));f.href="tel:"+_.replace(/\D/g,""),y.append(f)}m.append(Zn("span","who",h),y),p&&m.append(Zn("small","",p)),u.append(m)}c.append(u)}r.note&&c.append(Zn("p","guide-note",r.note)),r.sources?.length&&c.append(Qg(r.sources)),t.append(a)}let n=Zn("div","guide-data");n.append(Qg([{name:"\xA9 OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},{name:"Overture Maps Foundation",url:"https://docs.overturemaps.org/attribution/"}]));let s=Zn("button","","\u5730\u56FE\u6570\u636E\u6765\u6E90\u4E0E\u7CBE\u5EA6\u8BF4\u660E");s.id="guide-data",s.type="button",n.append(s),t.append(n)}function n1(i,t){if(i?.model?.kind!=="entrance-checkpoint")return null;let[e,n]=i.model.front,s=Math.hypot(e,n),r=e/s,a=n/s,o=[i.x,i.z],c=t(...o)+.55,u=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),h=(y,_)=>{let f=y-o[0],x=_-o[1];return[f*a-x*r,f*r+x*a]};return{origin:o,floor:c,fx:r,fz:a,local:h,world:(y,_)=>[o[0]+y*a+_*r,o[1]-y*r+_*a],outer:{x:18,z:14},height:(y,_,f)=>{if(Math.abs(y-o[0])>32||Math.abs(_-o[1])>32)return f;let[x,C]=h(y,_),M=(1-u((Math.abs(x)-10.3)/7.7))*(1-u((Math.abs(C)-6.2)/7.8));if(!M)return f;let b=c-.14-Math.min(.9,Math.max(0,C-2.7)*.45);return f+(b-f)*M},rotation:Math.atan2(r,a),viewAzimuth:Math.atan2(-r,a)*180/Math.PI}}function i1(i,t,e,n,s){let r=[],a=[],o=[],c=i.outer.x*2,u=i.outer.z*2;for(let p=0;p<=u;p++)for(let m=0;m<=c;m++){let[y,_]=i.world(m-i.outer.x,p-i.outer.z);r.push(y,i.height(y,_,t(y,_)),_),a.push((y+e/2)/e,1-(_+n/2)/n)}for(let p=0;p<u;p++)for(let m=0;m<c;m++){let y=p*(c+1)+m,_=y+1,f=y+c+1,x=f+1;o.push(y,f,_,_,f,x)}let h=new Cn;h.setAttribute("position",new tn(r,3)),h.setAttribute("uv",new tn(a,2)),h.setIndex(o),h.computeVertexNormals();let d=new Je(h,s);return d.receiveShadow=!0,d}function qS(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff322b",t.font='700 76px "PingFang SC",sans-serif',t.shadowColor="#ef1d16",t.shadowBlur=3,t.fillText("\u4E5D\u534E\u5C71\u98CE\u666F\u533A\u6B22\u8FCE\u60A8",512,48),t.shadowBlur=0,t.fillStyle="#d9cd8f",t.font='700 174px "Kaiti SC","STKaiti","Songti SC",serif',["\u4E5D","\u83EF","\u5C71"].forEach((n,s)=>t.fillText(n,s*224+112,208));let e=new is(i);return e.colorSpace=Fn,e.anisotropy=4,new us({map:e,transparent:!0,alphaTest:.16,side:pn,toneMapped:!1})}function s1(i,t,{signs:e=!0}={}){let n=new Rn;n.position.set(i.origin[0],i.floor,i.origin[1]),n.rotation.y=i.rotation,n.userData.landmark="\u666F\u533A\u68C0\u7968\u53E3";let s=new Mi(1,1,1),r=t("#40332d"),a=t("#373c3a"),o=t("#b9b2a4"),c=t("#9caeae"),u=t("#192626"),h=t("#e5dfcb"),d=t("#658b90"),p=t("#205b9c"),m=(y,_,f,x,C,M,b)=>{let w=new Je(s,b);return w.position.set(y,_+C/2,f),w.scale.set(x,C,M),w.castShadow=w.receiveShadow=!0,n.add(w),w};m(0,-.3,-.65,19.2,.3,7.5,o);for(let y=0;y<5;y++)m(0,-1.3,3.3+y*.4,19.2,1.3-(y+1)*.18,.4,o);m(0,-1.16,5.65,19.2,.15,1.1,o);for(let y of[-9.1,-4.2,4.2,9.1]){let _=Math.abs(y)<5?5.4:4.65;m(y,0,2.7,.7,.8,.7,o),m(y,.8,2.7,.46,_-.8,.46,r),m(y,0,-3.7,.38,3.9,.38,r)}m(0,3.85,-.5,18.8,.2,6.6,a);for(let[y,_,f]of[[0,9.6,5.4],[-6.9,5.7,4.65],[6.9,5.7,4.65]])m(y,f-.35,2.7,_-.6,.35,.5,r),m(y,f,2.8,_,.28,1.65,a);m(0,3.65,2.7,18.4,.23,.32,r),m(0,4.32,3.025,7.95,.93,.18,r),m(0,4.39,3.125,7.72,.78,.035,u);for(let y of[-2.85,0,2.85])m(y,5.68,2.7,.065,1.08,.065,u);for(let y of[-3.1,-1.1,.9,2.9])m(y,0,.35,.38,.98,1.55,c),m(y,.98,.35,.4,.1,1.6,u);for(let y of[-8.5,-5.6]){for(let _ of[-3.1,-.6,1.9])m(y,0,_,.065,1.05,.065,u);m(y,1,-.6,.07,.085,5.2,u)}if(m(6.6,0,-.5,3.7,2.65,4.7,h),m(6.6,1.02,1.867,3.38,1.34,.04,d),m(4.73,1.02,-.5,.04,1.34,4.34,d),m(6.6,1,1.904,.09,1.4,.07,r),m(6.6,2.65,-.5,4,.19,4.95,a),m(5.55,0,2.35,.82,1.68,.6,p),m(5.55,1,2.66,.65,.48,.035,h),m(5.55,1.08,2.688,.44,.27,.018,u),e){let y=qS(),_=(f,x,C,M,b,w,R,L,q)=>{let P=new ns(M,b),T=P.attributes.uv;for(let mt=0;mt<T.count;mt++)T.setXY(mt,(w+T.getX(mt)*L)/1024,1-(R+(1-T.getY(mt))*q)/512);let lt=new Je(P,y);lt.position.set(f,x,C),n.add(lt)};_(0,4.8,3.152,7.35,.69,0,0,1024,96),[-2.85,0,2.85].forEach((f,x)=>_(f,6.55,2.74,1.85,1.85,x*224,112,224,208))}return n.userData.checkpoint={width:19.2,depth:10.65,height:7.5,steps:5,validators:4,approximateDimensions:!0},n}function r1(i,t,e){let{width:n,depth:s,front:r}=i,[a,o]=r,c=(Ot,Z)=>[i.x+o*Ot+a*Z,i.z-a*Ot+o*Z],u=-1/0;for(let Ot=-n/2;Ot<=n/2;Ot+=.5)for(let Z=-s/2;Z<=s/2;Z+=.5)u=Math.max(u,t(...c(Ot,Z)));u+=.12;let h=new Rn;h.position.set(i.x,u,i.z),h.rotation.y=Math.atan2(a,o),h.userData.modelId=i.id,h.userData.halfCourt={width:n,depth:s,baskets:1,approximateDimensions:!0};let d=[[-n/2,-s/2],[n/2,-s/2],[n/2,s/2],[-n/2,s/2]],p=[];for(let Ot=0;Ot<4;Ot++){let Z=d[Ot],ut=d[(Ot+1)%4],tt=Math.ceil(Math.hypot(ut[0]-Z[0],ut[1]-Z[1]));for(let ht=0;ht<tt;ht++){let _t=Z.map((pe,Ct)=>pe+(ut[Ct]-pe)*ht/tt),Dt=Z.map((pe,Ct)=>pe+(ut[Ct]-pe)*(ht+1)/tt),At=t(...c(..._t))-u-.08,Zt=t(...c(...Dt))-u-.08;p.push(_t[0],0,_t[1],Dt[0],0,Dt[1],_t[0],At,_t[1],Dt[0],0,Dt[1],Dt[0],Zt,Dt[1],_t[0],At,_t[1])}}let m=new Cn;m.setAttribute("position",new tn(p,3)),m.computeVertexNormals();let y=new Je(m,e("#96968a",{side:pn}));y.castShadow=y.receiveShadow=!0,h.add(y);let _=document.createElement("canvas");_.width=_.height=512;let f=_.getContext("2d"),x=512/n;f.scale(x,512/s),f.translate(n/2,s/2),f.fillStyle="#78947a",f.fillRect(-n/2,-s/2,n,s),f.fillStyle="#537f91",f.fillRect(-5.75,-5,11.5,10),f.fillStyle="#b8785d",f.fillRect(-1.8,-5,3.6,4),f.strokeStyle="#f5f0df",f.lineWidth=.075,f.strokeRect(-5.75,-5,11.5,10),f.strokeRect(-1.8,-5,3.6,4),f.beginPath(),f.arc(0,-1,1.5,0,Math.PI),f.stroke(),f.save(),f.setLineDash([.2,.2]),f.beginPath(),f.arc(0,-1,1.5,Math.PI,2*Math.PI),f.stroke(),f.restore(),f.beginPath(),f.moveTo(-4.5,-5),f.lineTo(-4.5,-3.95),f.arc(0,-3.95,4.5,Math.PI,0,!0),f.lineTo(4.5,-5),f.stroke(),f.beginPath(),f.arc(0,5,1.2,Math.PI,2*Math.PI),f.stroke();let C=new is(_);C.colorSpace=Fn,C.anisotropy=4;let M=new Je(new ns(n,s).rotateX(-Math.PI/2),e("#ffffff",{map:C}));M.position.y=.01,M.receiveShadow=!0,h.add(M);let b=new Rn;b.name="single-basket",h.add(b);let w=new Mi(1,1,1),R=e("#42695c"),L=e("#e5e5db"),q=e("#58605a"),P=(Ot,Z,ut,tt,ht,_t,Dt)=>{let At=new Je(w,Dt);return At.position.set(Ot,Z+ht/2,ut),At.scale.set(tt,ht,_t),At.castShadow=At.receiveShadow=!0,b.add(At),At};P(0,0,-5.2,.65,.15,.55,q),P(0,.15,-5.2,.2,3.45,.2,R),P(0,3.42,-4.75,.16,.16,1.05,R),P(0,2.82,-4.3,1.84,1.09,.1,q),P(0,2.86,-4.24,1.76,1.01,.025,L);for(let Ot of[-.3,.3])P(Ot,3.05,-4.22,.035,.45,.015,q);for(let Ot of[3.05,3.465])P(0,Ot,-4.22,.635,.035,.015,q);let T=new Je(new ka(.225,.035,6,20),e("#ce603b"));T.rotation.x=Math.PI/2,T.position.set(0,3.05,-3.98),T.castShadow=!0,b.add(T);let lt=[];for(let Ot=0;Ot<10;Ot++){let Z=Ot*Math.PI/5,ut=(Ot+1)*Math.PI/5;lt.push(.225*Math.cos(Z),3.04,-3.98+.225*Math.sin(Z),.14*Math.cos(ut),2.63,-3.98+.14*Math.sin(ut)),lt.push(.14*Math.cos(Z),2.63,-3.98+.14*Math.sin(Z),.14*Math.cos(ut),2.63,-3.98+.14*Math.sin(ut))}let mt=new Cn;return mt.setAttribute("position",new tn(lt,3)),b.add(new No(mt,new lo({color:"#e8e1cb"}))),h}function o1(i,{cellSize:t=400,enterDistance:e=2100,exitDistance:n=2500}={}){let s=i.geometry,r=s.attributes.position,a=s.index;if(Array.isArray(i.material)||s.groups.length||!r)return null;let o=a?a.count:r.count,c=new Map,u=new V;for(let y=0;y<o;y+=3){let _=a?a.getX(y):y,f=a?a.getX(y+1):y+1,x=a?a.getX(y+2):y+2,C=(r.getX(_)+r.getX(f)+r.getX(x))/3,M=(r.getZ(_)+r.getZ(f)+r.getZ(x))/3,b=Math.floor(C/t)+","+Math.floor(M/t),w=c.get(b);w||(w={indices:[],box:new es},c.set(b,w)),w.indices.push(_,f,x);for(let R of[_,f,x])w.box.expandByPoint(u.fromBufferAttribute(r,R))}let h=[];for(let{indices:y,box:_}of c.values()){let f=new Cn;for(let[b,w]of Object.entries(s.attributes))f.setAttribute(b,w);f.setIndex(y);let x=_.getCenter(new V),C=0;for(let b of y)C=Math.max(C,u.fromBufferAttribute(r,b).distanceToSquared(x));f.boundingBox=_,f.boundingSphere=new xs(x,Math.sqrt(C));let M=new Je(f,i.material);M.castShadow=i.castShadow,M.receiveShadow=i.receiveShadow,M.renderOrder=i.renderOrder,M.layers.mask=i.layers.mask,M.matrixAutoUpdate=!1,M.visible=!1,M.raycast=()=>{},i.add(M),h.push(M)}let d={...s.drawRange},p=i.raycast;i.raycast=function(y,_){if(!this.visible)return;let{start:f,count:x}=s.drawRange;s.setDrawRange(d.start,d.count);try{p.call(this,y,_)}finally{s.setDrawRange(f,x)}};let m=!1;return{mesh:i,chunks:h,get near(){return m},update(y){let _=m?y<n:y<e;if(_===m)return!1;m=_,s.setDrawRange(d.start,m?0:d.count);for(let f of h)f.visible=m;return!0}}}function YS(i){let t=i.filter(s=>Number.isFinite(s)&&s>0).sort((s,r)=>s-r);if(!t.length)return{mean:0,p90:0,slow:!1,fast:!1};let e=t.reduce((s,r)=>s+r,0)/t.length,n=t[Math.min(t.length-1,Math.floor(t.length*.9))];return{mean:e,p90:n,slow:e>34||n>50,fast:e<19.5&&n<24}}var lh=class{constructor(t){this.setCeiling(t,!0)}setCeiling(t,e=!1){this.ceiling=t,this.floor=Math.min(1,t),this.limit=e?t:Math.max(this.floor,Math.min(this.limit,t)),e&&(this.holdUntil=0,this.recoverAfter=0)}pixelRatio(t=!1){return t?this.ceiling:this.limit}observe(t,e){let n=YS(t);if(!n.mean||e<this.holdUntil)return{...n,action:"hold"};let s="hold";return n.slow?(this.recoverAfter=e+15e3,this.limit>this.floor+.01?(this.limit=Math.max(this.floor,Math.round((this.limit-.25)*100)/100),this.holdUntil=e+2500,s="resolution-down"):s="tier-down"):n.fast&&e>=this.recoverAfter&&this.limit<this.ceiling-.01&&(this.limit=Math.min(this.ceiling,Math.round((this.limit+.25)*100)/100),this.holdUntil=e+4e3,this.recoverAfter=e+15e3,s="resolution-up"),{...n,action:s}}};var a1="button,a,input,select,textarea,label,summary";function l1({compact:i,closePanel:t=null}){let e=w=>document.querySelector(w),n=e("#panel"),s=e("#card"),r=e("#settings"),a=r?.querySelector(".settings-wrap"),o=0,c=()=>{dispatchEvent(new Event("sheetchange")),clearTimeout(o),o=setTimeout(()=>dispatchEvent(new Event("sheetchange")),500)},u=[{el:n,watch:n,grow:!0,open:()=>!n.classList.contains("closed"),close:()=>t?t():e("#panel-close")?.click(),grab:(w,R)=>w.closest(".sheet-grip")?"grip":w.closest(a1)?null:R<24?"grip":w.closest(".panel-head")?"head":null},{el:s,watch:s,grow:!0,open:()=>s.classList.contains("show"),close:()=>s.querySelector(":scope > .close")?.click(),grab:(w,R)=>w.closest("button,input,select,textarea,label,summary")?null:R<24?"grip":w.closest(".card-head")?w.closest("a")?null:"head":w.closest(".card-hero")?"hero":null},{el:a,watch:r,grow:!1,open:()=>!r.classList.contains("collapsed"),close:()=>e("#settings-toggle")?.click(),grab:(w,R)=>w.closest(a1)?null:R<24||w.closest(".settings-head")?"head":null}].filter(w=>w.el&&w.watch),h=w=>w.open()&&i()&&w.el.offsetWidth>innerWidth*.6,d=null,p=0,m=w=>{w.style.transition="",w.style.transform=""},y=w=>{try{d.s.el.setPointerCapture(w.pointerId)}catch{}},_=()=>{let w=d.trail[0],R=d.trail[d.trail.length-1];return R[0]>w[0]?(R[1]-w[1])/(R[0]-w[0]):0},f=w=>{let R=w.timeStamp;for(d.trail.push([R,w.clientY]);d.trail.length>2&&R-d.trail[0][0]>100;)d.trail.shift()};function x(w,R){if(R.isPrimary&&R.button===0&&(p=0),d||!R.isPrimary||R.button!==0||!(R.target instanceof Element)||!h(w))return;let L=w.grab(R.target,R.clientY-w.el.getBoundingClientRect().top);L&&(d={s:w,kind:L,id:R.pointerId,x0:R.clientX,y0:R.clientY,drag:!1,trail:[[R.timeStamp,R.clientY]],expanded:w.el.classList.contains("expanded")},L!=="hero"&&y(R))}function C(w){if(!d||w.pointerId!==d.id)return;let R=w.clientX-d.x0,L=w.clientY-d.y0;if(!d.drag){if(Math.hypot(R,L)<8)return;if(d.kind==="hero"&&Math.abs(L)<=Math.abs(R)){d=null;return}d.drag=!0,y(w),d.s.el.style.transition="none"}f(w);let q=d.s.grow&&!d.expanded,P=L>=0?L:q?L>-40?L:Math.max(-64,-40+(L+40)*.2):Math.max(-40,L*.35);d.s.el.style.transform=`translateY(${P}px)`}function M(w){if(!d||w.pointerId!==d.id)return;let{s:R,kind:L,drag:q,expanded:P}=d;if(!q){d=null,L==="grip"&&R.grow&&(p=performance.now()+350,R.el.classList.toggle("expanded"),c());return}f(w);let T=w.clientY-d.y0,lt=_(),mt=R.el.offsetHeight;d=null,m(R.el),T>0&&(T>90||lt>.6)?P&&R.grow&&T<=mt*.45?(R.el.classList.remove("expanded"),c()):R.close():T<0&&R.grow&&!P&&(T<-50||lt<-.5)&&(R.el.classList.add("expanded"),c()),p=performance.now()+350}function b(w){!d||w.pointerId!==d.id||(d.drag&&m(d.s.el),d=null)}for(let w of u){w.el.addEventListener("pointerdown",q=>x(w,q)),w.el.addEventListener("pointermove",C),w.el.addEventListener("pointerup",M),w.el.addEventListener("pointercancel",b),w.el.addEventListener("click",q=>{q.detail===0&&!q.pointerType||performance.now()<p&&(p=0,q.preventDefault(),q.stopPropagation())},!0),w.el.addEventListener("dragstart",q=>{d?.s===w&&q.preventDefault()}),w.grow||w.el.addEventListener("touchmove",q=>{d?.s===w&&d.kind!=="hero"&&q.preventDefault()},{passive:!1});let R=w.open(),L=0;new MutationObserver(()=>{let q=w.open();q!==R&&(R=q,clearTimeout(L),q?L&&(L=0,w.el.classList.remove("expanded"),c()):(d?.s===w&&(m(w.el),d=null),w.el.classList.contains("expanded")&&(L=setTimeout(()=>{L=0,w.open()||(w.el.classList.remove("expanded"),c())},480))))}).observe(w.watch,{attributes:!0,attributeFilter:["class"]})}}var Gt=i=>document.querySelector(i),Di=i=>[...document.querySelectorAll(i)],Ya={get(i){try{return localStorage.getItem("jiuhua."+i)}catch{return null}},set(i,t){try{localStorage.setItem("jiuhua."+i,t)}catch{}}},ai=(i,t,e)=>Math.min(e,Math.max(t,i)),Ui=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Te(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function $a(i){clearTimeout(i._t),i.hidden=!1,i.offsetWidth,i.classList.add("show")}function Yo(i,t=440){i.classList.remove("show"),clearTimeout(i._t),i._t=setTimeout(()=>{i.classList.contains("show")||(i.hidden=!0)},t)}function ch(i){let t=Gt("#toast");t.textContent=i,$a(t),clearTimeout(ch.t),ch.t=setTimeout(()=>Yo(t,400),3200)}function Wd(i){let t=Te("div","photo-credit"),e=[i.author&&`\u6444\u5F71\uFF1A${i.author}`,i.takenAt?`\u62CD\u6444\u4E8E ${i.takenAt}`:i.publishedAt?`\u6765\u6E90\u9875\u9762 ${i.publishedAt} \xB7 \u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E`:i.sourceUrl&&"\u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E"].filter(Boolean).join(" \xB7 ");e&&t.append(Te("span","",e+" \xB7 "));for(let[n,s]of[[i.sourceName||"\u56FE\u7247\u51FA\u5904",i.sourceUrl],[i.license,i.licenseUrl]]){if(!n||!s)continue;let r=Te("a","",n);r.href=s,r.target="_blank",r.rel="noopener noreferrer",t.lastChild?.tagName==="A"&&t.append(" \xB7 "),t.append(r)}return t}function c1({reducedMotion:i,onToggle:t,focusLost:e,restoreFocus:n,fallbackFocus:s}){function r(o,c,u="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",h=[],d=document.activeElement){let p=Gt("#viewer"),m=p.querySelector(".viewer-strip"),y=p.querySelector(".viewer-count"),_=p.querySelector(".viewer-prev"),f=p.querySelector(".viewer-next");p.classList.contains("show")||(p._opener=d),p.setAttribute("aria-label",u+"\u7167\u7247");let x=p.querySelector(".viewer-caption");x||(x=Te("div","viewer-caption"),x.onclick=L=>L.stopPropagation(),p.append(x));let C=o.map((L,q)=>{let P=Te("img");return P.alt=h[q]?.alt||u+" \xB7 "+(q+1),P.decoding="async",P}),M=L=>{let q=C[L];q&&!q.hasAttribute("src")&&(q.src=o[L])};m.replaceChildren(...C.map(L=>{let q=Te("div","slide");return q.append(L),q}));let b=()=>ai(Math.round(m.scrollLeft/Math.max(1,m.clientWidth)),0,o.length-1),w=()=>{let L=b();M(L),y.textContent=`${L+1} / ${o.length}`,x.replaceChildren();let q=h[L];x.hidden=!q,q&&(x.append(Te("span","",q.alt)),q.sourceUrl&&x.append(Wd(q)));let P=document.activeElement;_.hidden=f.hidden=o.length<2,_.disabled=L===0,f.disabled=L===o.length-1,(P===_&&_.disabled||P===f&&f.disabled)&&(f.disabled&&_.disabled?p.querySelector(".viewer-close"):P===_?f:_).focus({preventScroll:!0})};m.onscroll=w;let R=L=>{let q=ai(b()+L,0,o.length-1);M(q),m.scrollTo({left:q*m.clientWidth,behavior:i?"auto":"smooth"})};p._go=R,_.onclick=L=>{L.stopPropagation(),R(-1)},f.onclick=L=>{L.stopPropagation(),R(1)},p.onclick=a,$a(p),m.scrollLeft=c*m.clientWidth,w(),t(),p.querySelector(".viewer-close").focus({preventScroll:!0})}function a(){let o=Gt("#viewer"),c=o._opener,u=o.contains(document.activeElement);o._opener=null,Yo(o,260),t(),(u||e())&&n(c,s())}return{open:r,close:a}}function u1({W:i,D:t,stats:e,transit:n,places:s}){let r=s.filter(o=>o.searchable&&["service","transport"].includes(o.category)).length,a=s.filter(o=>["sight","nature","village"].includes(o.category)).length;return`<p>\u672C\u6B21\u66F4\u65B0\uFF1A2026 \u5E74 9 \u6708 28 \u65E5\u3002\u8986\u76D6\u7EA6 ${(i/1e3).toFixed(2)} \xD7 ${(t/1e3).toFixed(2)} \u516C\u91CC\uFF0C\u91CD\u70B9\u4E3A\u4E5D\u534E\u8857\u3001\u767E\u5C81\u5BAB\u3001\u95F5\u56ED\u3001\u5929\u53F0\u4E0E\u82B1\u53F0\u3002\u5B83\u662F\u4F9D\u636E\u516C\u5F00\u8D44\u6599\u91CD\u5EFA\u7684\u53EF\u4EA4\u4E92\u6A21\u578B\uFF0C\u4E0D\u662F\u503E\u659C\u6444\u5F71\u6216\u5B9E\u6D4B\u6210\u679C\u3002</p>
<table><tr><th>\u5185\u5BB9</th><th>\u4F9D\u636E\u4E0E\u7CBE\u5EA6</th></tr>
<tr><td>\u5C45\u4E4B\u6797\u6C11\u5BBF</td><td>\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u4E0E\u822A\u62CD\u56FE\u624B\u5DE5\u5EFA\u6A21\uFF1B\u73B0\u6709\u536B\u661F\u5F71\u50CF\u65E9\u4E8E\u65B0\u5EFA\uFF0C\u843D\u4F4D\u6309\u95E8\u724C\u987A\u5E8F\u4F30\u8BA1\uFF0C\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002</td></tr>
<tr><td>${e.buildings} \u4E2A\u5EFA\u7B51\u8F6E\u5ED3</td><td>${e.osmBuildings} \u4E2A OpenStreetMap \u8F6E\u5ED3 + ${e.supplementaryBuildings} \u4E2A Overture \u5F71\u50CF\u8BC6\u522B\u8865\u5145\u8F6E\u5ED3\u3002\u697C\u5C42\u3001\u5899\u8272\u3001\u74E6\u8272\u3001\u9A6C\u5934\u5899\u3001\u62AB\u6A90\u3001\u5E97\u9762\u6309\u7247\u533A\u89C4\u5F8B\u5206\u914D\uFF08${e.levelsRankedByGlobfp||0} \u680B\u7684\u697C\u5C42\u9AD8\u4F4E\u987A\u5E8F\u53C2\u8003 3D-GloBFP \u4F30\u7B97\u9AD8\u5EA6\uFF09\uFF0C\u89C4\u5F8B\u6765\u81EA\u89C4\u5212\u6587\u4EF6\u4E0E\u516C\u5F00\u7167\u7247\uFF0C\u9010\u680B\u672A\u5B9E\u6D4B\u3002\u70B9\u5EFA\u7B51\u53EF\u770B\u4F9D\u636E\u3002</td></tr>
<tr><td>\u5730\u70B9\u6807\u6CE8</td><td>\u5BFA\u5E99 ${e.temples} \xB7 \u666F\u70B9\u5C71\u6C34\u4E0E\u6751\u843D ${a} \xB7 \u516C\u5171\u8BBE\u65BD ${r}\uFF08\u8F66\u7AD9\u3001\u7D22\u9053\u3001\u505C\u8F66\u573A\u3001\u516C\u5395\u3001\u6E38\u5BA2\u4E2D\u5FC3\u3001\u6D3E\u51FA\u6240\u3001\u533B\u9662\u7B49\uFF09\uFF1B\u53E6\u6709 ${e.halls} \u5904\u6BBF\u5802\u5C0F\u6807\u6CE8\u3002\u591A\u4E2A\u5E73\u53F0\u7684\u540C\u4E00\u5730\u70B9\u5DF2\u5408\u5E76\u3002\u9664\u5C45\u4E4B\u6797\u5916\uFF0C\u5176\u4ED6\u5546\u5BB6\u70B9\u4F4D\u5DF2\u4ECE\u5730\u56FE\u6570\u636E\u4E0E\u641C\u7D22\u4E2D\u79FB\u9664\u3002</td></tr>
<tr><td>\u771F\u5B9E\u5730\u5F62</td><td>Copernicus GLO-30\uFF082011\u20132015 \u96F7\u8FBE\u6D4B\u91CF\uFF09\uFF0C257\xD7257 \u7F51\u683C\u7EA6 21 m \u95F4\u8DDD\uFF1B\u4E0E SRTM \u76F8\u6BD4\u5CF0\u9876\u548C\u7D22\u9053\u9AD8\u5DEE\u66F4\u63A5\u8FD1\u5B98\u65B9\u6570\u636E\u3002\u5C40\u90E8\u4E0E\u5176\u4ED6\u9AD8\u7A0B\u6E90\u76F8\u5DEE 30 m \u4EE5\u4E0A\u7684\u683C\u70B9\u53D6\u56DB\u6E90\u4E2D\u4F4D\u6570\u3002\u4ECD\u662F\u8868\u9762\u6A21\u578B\uFF08\u542B\u6811\u51A0\uFF09\u3002</td></tr>
<tr><td>\u4E3B\u8981\u5BFA\u9662</td><td>\u5316\u57CE\u5BFA\u3001\u7947\u56ED\u5BFA\u3001\u8089\u8EAB\u5B9D\u6BBF\u3001\u767E\u5C81\u5BAB\u3001\u65C3\u6A80\u7985\u6797\u7B49\u7684\u5899\u8272\u3001\u74E6\u8272\u3001\u5C4B\u9876\u5F62\u5F0F\u4F9D\u636E\u5B98\u65B9\u89C4\u5212\u3001\u516C\u5F00\u7167\u7247\u4E0E\u536B\u661F\u5F71\u50CF\uFF1B\u6BBF\u4F53\u6BD4\u4F8B\u3001\u7EC6\u90E8\u4ECD\u5C5E\u590D\u539F\u3002</td></tr></table>
<h3>\u666F\u533A\u4EA4\u901A\uFF08\u5B98\u7F51 ${n?.retrieved||""}\uFF09</h3>${(n?.routes||[]).map(o=>`<p><b>${o.name}</b>\u3000${o.hours}<br><small>${o.stops.join(" \u2192 ")}${o.note?"\u3002"+o.note:""}</small></p>`).join("")}<p>${(n?.cableways||[]).map(o=>`${o.name} ${o.hours}`).join("\u3000\xB7\u3000")}<br><small>\u65C5\u6E38\u54A8\u8BE2 ${n?.hotlines?.\u65C5\u6E38\u54A8\u8BE2\u6295\u8BC9||""} \xB7 \u7D27\u6025\u6551\u63F4 ${n?.hotlines?.\u7D27\u6025\u6551\u63F4||""} \xB7 \u5C1A\u65E0\u516C\u5F00\u5750\u6807\u7684\u7AD9\u70B9\uFF1A${(n?.unlocatedStops||[]).join("\u3001")}</small></p>
<h3>\u5750\u6807\u4E0E\u6570\u636E\u8D28\u91CF</h3><p>\u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u7B49\u5E73\u53F0\u7684 GCJ-02 \u5750\u6807\u5747\u7528 coordtransform \u6362\u7B97\u4E3A WGS84\uFF0C\u539F\u59CB\u5750\u6807\u4FDD\u5B58\u5728\u6570\u636E\u4E2D\uFF1B\u6BCF\u4E2A\u6570\u636E\u96C6\u90FD\u7ECF\u8FC7\u72EC\u7ACB\u62BD\u68C0\u3002\u7EF4\u57FA\u6570\u636E\u7B49\u5F00\u653E\u6570\u636E\u4E2D\u7EA6 1 km \u504F\u79FB\u7684\u5BFA\u5E99\u70B9\uFF08\u767E\u5EA6\u5750\u6807\u8BEF\u6807\u4E3A WGS84\uFF09\u672A\u7528\u4E8E\u5B9A\u4F4D\u3002\u5730\u70B9\u5B9A\u4F4D\u4F9D\u636E\u53EF\u5728\u7B80\u4ECB\u5361\u7684\u201C\u8D44\u6599\u4E0E\u4F9D\u636E\u201D\u4E2D\u67E5\u770B\u3002</p>
<h3>\u8D44\u6599\u4E0E\u8BB8\u53EF</h3><p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors / ODbL</a> \xB7 <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps\uFF1A\u5EFA\u7B51 ODbL\uFF1B\u5730\u70B9 CDLA-Permissive 2.0</a> \xB7 <a href="https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model" target="_blank" rel="noopener">Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018\uFF0C\u7531 ESA \u5728 Copernicus \u8BA1\u5212\u4E0B\u63D0\u4F9B</a> \xB7 <a href="https://www.jiuhuashan.gov.cn/file_cz/54/202506/202506269aaa0b14711f440284eefd14e047a66e.pdf" target="_blank" rel="noopener">\u4E5D\u534E\u5C71\u5B98\u65B9\u5730\u8D28\u516C\u56ED\u89C4\u5212</a> \xB7 <a href="https://doi.org/10.5194/essd-16-5357-2024" target="_blank" rel="noopener">3D-GloBFP \u5EFA\u7B51\u9AD8\u5EA6\uFF08Che \u7B49 2024\uFF0CCC BY 4.0\uFF09</a>\uFF0C\u4EC5\u7528\u4E8E\u540C\u7247\u533A\u5185\u697C\u5C42\u9AD8\u4F4E\u6392\u5E8F \xB7 \u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u516C\u5F00\u9875\u9762\uFF08\u9010\u6761\u94FE\u63A5\u89C1\u5730\u70B9\u5361\u7247\uFF09</p><p>\u8865\u5145\u5EFA\u7B51\u7531 Qian Shi \u7B49\u7684\u4E1C\u4E9A\u5EFA\u7B51\u6570\u636E\u7ECF Overture \u63D0\u4F9B\uFF0C\u539F\u59CB\u6570\u636E\u4E3A <a href="https://doi.org/10.5281/zenodo.8174931" target="_blank" rel="noopener">CC BY 4.0</a>\uFF1B\u672C\u9879\u76EE\u505A\u4E86\u88C1\u526A\u3001\u53BB\u91CD\u4E0E\u5C4B\u9876\u91CD\u5EFA\u3002\u5B98\u65B9\u7167\u7247\u4E0E\u516C\u5F00\u7167\u7247\u4EC5\u7528\u4E8E\u5F52\u7EB3\u5916\u89C2\u89C4\u5F8B\uFF0C\u672A\u4F5C\u4E3A\u8D34\u56FE\u3002</p>`}function $S(i,t,{W:e,D:n}){let{longitude:s,latitude:r,accuracy:a}=i;if(![s,r,a].every(Number.isFinite)||Math.abs(s)>180||Math.abs(r)>90||a<0)return null;let{origin:o,kx:c,ky:u}=t;if(!o||![o.lon,o.lat,c,u,e,n].every(Number.isFinite)||c<=0||u<=0||e<=0||n<=0)return null;let h=(s-o.lon)*c,d=(o.lat-r)*u;return{x:h,z:d,accuracy:a,inside:Math.abs(h)<=e/2&&Math.abs(d)<=n/2}}function h1({geo:i,terrain:t,onChange:e,geolocation:n=navigator.geolocation,secure:s=window.isSecureContext,doc:r=document,win:a=window,now:o=Date.now,schedule:c=setInterval,unschedule:u=clearInterval,maxAccuracy:h=100,maxAge:d=3e4,retainAge:p=12e4,retryAfter:m=6e4,maxRetryAfter:y=24e4}){let _=!1,f=!1,x=null,C=0,M=null,b="",w=0,R=null,L=0,q=m,P=0,T=null,lt=!1,mt=null,Ot=5e3,Z=()=>R&&o()-w<=p?R:null,ut=()=>R&&o()-w<=d;function tt(Ve,qe=null,De=!1){let Ye=Ve!==b;b=Ve;let nt=qe&&T?.point&&Math.hypot(qe.x-T.point.x,qe.z-T.point.z)<1&&Math.ceil(qe.accuracy/10)===Math.ceil(T.point.accuracy/10);!Ye&&T?.enabled===_&&T.fresh===De&&(!qe&&!T.point||nt)||(T={state:b,point:qe,enabled:_,changed:Ye,fresh:De},e(T))}function ht(){C++,x!==null&&(n.clearWatch(x),x=null)}function _t(){mt=null,ht(),M!==null&&(u(M),M=null)}function Dt(){R=null,w=0,P=0,lt=!1,Ot=5e3}function At(){!lt&&mt===null&&(mt=o()+Ot)}function Zt(){_&&(_=!1,_t(),Dt(),tt("off"))}function pe(){mt=null,ht(),L=o();let Ve=C;tt("waiting",Z());try{let qe=n.watchPosition(De=>{if(Ve!==C||!_||r.hidden)return;if(L=o(),!Number.isFinite(De.timestamp)||o()-De.timestamp>d||De.timestamp>o()+5e3){At(),tt("stale",Z());return}let Ye=$S(De.coords,i,t);if(!Ye){At(),tt("unavailable",Z());return}if(Ye.accuracy>h){P++,(Ye.accuracy>h*2||P>=3)&&(R=null,w=0),tt(Ye.accuracy>=1e3?"approximate":"inaccurate",Z());return}P=0,q=m,lt=!0,mt=null,Ot=5e3,R=Ye.inside?Ye:null,w=De.timestamp,tt(Ye.inside?"inside":"outside",R,!!R)},De=>{Ve!==C||!_||r.hidden||(De.code===1?(_=!1,_t(),Dt(),tt("denied")):(At(),tt(De.code===3?"timeout":"unavailable",Z())))},{enableHighAccuracy:!0,maximumAge:0,timeout:15e3});Ve===C&&_?x=qe:n.clearWatch(qe)}catch{_=!1,_t(),Dt(),tt("unavailable")}}function Ct(){if(!_||r.hidden)return;if(mt!==null){o()>=mt&&(Ot=Math.min(6e4,Ot*2),pe());return}let Ve=Z();b==="inside"&&!ut()?tt("stale",Ve):T?.point&&!Ve&&tt(b),o()-L>=q&&(q=Math.min(y,q*2),pe())}function se(){M=c(Ct,5e3),pe()}function ce(){if(!(_||f)){if(!s){tt("insecure");return}if(!n){tt("unsupported");return}Dt(),q=m,_=!0,r.hidden?tt("paused"):se()}}function Me(){_&&(_t(),r.hidden?tt("paused",Z()):se())}function we(){_&&Zt()}return r.addEventListener("visibilitychange",Me),a.addEventListener("pagehide",we),{start:ce,stop:Zt,get enabled(){return _},destroy(){Zt(),f=!0,r.removeEventListener("visibilitychange",Me),a.removeEventListener("pagehide",we)}}}var $o=(i,t,e)=>Math.min(e,Math.max(t,i));function f1(i,{onScrubStart:t,onScrub:e,onCommit:n,onCancel:s,onSelect:r,reducedMotion:a=!1}={}){let o=i.querySelector(".ruler-scale"),c=i.querySelector(".ruler-knob"),u=i.querySelector(".ruler-read"),h=i.querySelector(".ruler-alt b"),d=[...i.querySelectorAll(".ruler-stop")],p=[],m=[],y=null,_=null,f="";function x(){let tt=p.length;if(!tt)return;let ht=p[tt-1].alt,_t=p[0].alt,Dt=Math.max(1,ht-_t),At=Math.min(.2,.9/Math.max(1,tt-1));m=p.map(pe=>.05+(1-(pe.alt-_t)/Dt)*.9);for(let pe=tt-2;pe>=0;pe--)m[pe]=Math.max(m[pe],m[pe+1]+At);if(m[0]-.95>0){let pe=.9/(m[0]-m[tt-1]);m=m.map(Ct=>.05+(Ct-m[tt-1])*pe)}p.forEach((pe,Ct)=>{pe.button.style.top=(m[Ct]*100).toFixed(2)+"%"}),o.innerHTML="";for(let pe=Math.ceil(_t/100)*100;pe<=ht;pe+=100){let Ct=document.createElement("i");Ct.className="major",Ct.style.top=(C(b(pe))*100).toFixed(2)+"%",o.append(Ct)}c.setAttribute("aria-valuemin",Math.round(_t)),c.setAttribute("aria-valuemax",Math.round(ht))}let C=tt=>{let ht=$o(Math.floor(tt),0,m.length-2),_t=tt-ht;return m[ht]+(m[ht+1]-m[ht])*_t};function M(tt){tt=$o(tt,m[m.length-1],m[0]);for(let ht=0;ht<m.length-1;ht++)if(tt<=m[ht]&&tt>=m[ht+1])return ht+(m[ht]-tt)/(m[ht]-m[ht+1]||1);return 0}function b(tt){tt=$o(tt,p[0].alt,p[p.length-1].alt);for(let ht=0;ht<p.length-1;ht++)if(tt<=p[ht+1].alt)return ht+(tt-p[ht].alt)/(p[ht+1].alt-p[ht].alt||1);return p.length-1}let w=tt=>{let ht=$o(Math.floor(tt),0,p.length-2),_t=tt-ht;return p[ht].alt+(p[ht+1].alt-p[ht].alt)*_t},R=tt=>$o(Math.round(tt),0,p.length-1);function L(tt,ht,_t){let Dt=C(tt);i.style.setProperty("--ky",(Dt*100).toFixed(3)+"%");let At=Math.round(ht);At!==_&&(_=At,h.textContent=`${At} m`,u.querySelector("b").textContent=`${At} m`,c.setAttribute("aria-valuenow",Math.round($o(At,p[0].alt,p.at(-1).alt))),c.setAttribute("aria-valuetext",`\u6D77\u62D4\u7EA6 ${At} \u7C73`)),u.querySelector("small").textContent=_t}function q(tt){p=tt.map(ht=>({...ht,button:d.find(_t=>_t.dataset.view===ht.view)})).filter(ht=>ht.button).sort((ht,_t)=>ht.alt-_t.alt),x(),y||P(p[0].alt)}function P(tt){if(y||!p.length)return;let ht=b(tt),_t=R(ht),Dt=Math.abs(ht-_t)<.12&&Math.abs(tt-p[_t].alt)<40;L(ht,tt,Dt?p[_t].name:"")}function T(tt){f=tt||"";for(let ht of d)ht.classList.toggle("active",ht.dataset.view===f)}function lt(tt){let ht=i.getBoundingClientRect();return M((tt.clientY-ht.top)/ht.height)}function mt(tt){!p.length||y||tt.button>0||(tt.preventDefault(),c.setPointerCapture(tt.pointerId),y={id:tt.pointerId,u:M(parseFloat(i.style.getPropertyValue("--ky"))/100||m[0])},i.classList.add("dragging"),t?.(p),Ot(tt))}function Ot(tt){if(!y||tt.pointerId!==y.id)return;let ht=lt(tt);y.u=ht;let _t=R(ht),Dt=w(ht);L(ht,Dt,p[_t].name);for(let At of p)At.button.classList.toggle("near",At===p[_t]);e?.(ht,p)}function Z(tt){if(!y||tt.pointerId!==y.id)return;let ht=R(y.u);y=null,i.classList.remove("dragging");for(let _t of p)_t.button.classList.remove("near");L(ht,p[ht].alt,p[ht].name),n?.(p[ht].view)}function ut(){if(!y)return;let tt=y.id;y=null,i.classList.remove("dragging");for(let ht of p)ht.button.classList.remove("near");c.hasPointerCapture?.(tt)&&c.releasePointerCapture(tt),s?.()}return c.addEventListener("pointerdown",mt),c.addEventListener("lostpointercapture",ut),i.addEventListener("pointerdown",tt=>{(tt.target===i||tt.target===o||tt.target.parentNode===o)&&mt(tt)}),i.addEventListener("pointermove",Ot),i.addEventListener("pointerup",Z),i.addEventListener("pointercancel",ut),c.addEventListener("keydown",tt=>{if(tt.key==="Home"||tt.key==="End"){tt.preventDefault(),r?.(p[tt.key==="Home"?0:p.length-1]?.view);return}let ht={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[tt.key];if(!ht||!p.length)return;tt.preventDefault();let _t=Math.round(b(_??p[0].alt)),Dt=$o(_t+ht,0,p.length-1);r?.(p[Dt].view)}),d.forEach(tt=>tt.addEventListener("click",()=>r?.(tt.dataset.view))),a&&i.classList.add("reduced"),{setStops:q,setFromMap:P,setActive:T,cancel:ut,get dragging(){return!!y}}}function d1(i,{onSelect:t,reducedMotion:e=!1}={}){let n=i.querySelector(".lens-track"),s=[...n.querySelectorAll("[data-lens]")],r="town",a=!1,o=!1,c=null,u=!1,h=0,d=0,p=b=>b.offsetLeft+b.offsetWidth/2,m=b=>p(b)-n.clientWidth/2;function y(){d=0;let b=n.scrollLeft+n.clientWidth/2;for(let w of s){let R=(p(w)-b)/n.clientWidth,L=Math.abs(R);w.style.transform=`perspective(350px) rotateY(${-R*65}deg) scale(${Math.max(.65,1.16-L*.72)})`,w.style.opacity=String(Math.max(.22,1-L*1.55))}}function _(){d||(d=requestAnimationFrame(y))}function f(b,{center:w=!0,smooth:R=!1}={}){let L=s.find(q=>q.dataset.lens===b);if(!L){s.forEach(q=>q.removeAttribute("aria-current"));return}r=b,s.forEach(q=>{q===L?q.setAttribute("aria-current","true"):q.removeAttribute("aria-current")}),w&&!o&&n.scrollTo({left:m(L),behavior:R&&!e?"smooth":"auto"}),_()}function x(b,w){clearTimeout(h),a=!1,f(b,{smooth:!0}),t?.(b,w)}function C(){clearTimeout(h),h=setTimeout(()=>{if(!a||o)return;let b=n.scrollLeft+n.clientWidth/2,w=s.reduce((R,L)=>Math.abs(p(R)-b)<Math.abs(p(L)-b)?R:L);x(w.dataset.lens,"scroll")},140)}n.addEventListener("scroll",()=>{_(),a&&C()},{passive:!0}),n.addEventListener("pointerdown",b=>{b.button>0||(a=!0,o=!0,u=!1,clearTimeout(h),b.pointerType==="mouse"&&(c={id:b.pointerId,x:b.clientX,left:n.scrollLeft}))}),n.addEventListener("pointermove",b=>{if(!c||c.id!==b.pointerId)return;let w=b.clientX-c.x;Math.abs(w)>4&&(u=!0,n.setPointerCapture(b.pointerId),n.classList.add("dragging"),n.scrollLeft=c.left-w)});function M(b){b?.pointerType==="touch"&&(b.type==="pointercancel"||b.type==="lostpointercapture")||(o=!1,c=null,n.classList.remove("dragging"),C())}return n.addEventListener("touchstart",()=>{o=!0,a=!0,clearTimeout(h)},{passive:!0}),n.addEventListener("touchend",b=>{b.touches.length||M()},{passive:!0}),n.addEventListener("touchcancel",()=>{o=!1,a=!1,clearTimeout(h)},{passive:!0}),n.addEventListener("pointerup",M),n.addEventListener("pointercancel",M),n.addEventListener("lostpointercapture",M),n.addEventListener("click",b=>{if(u){b.preventDefault();return}let w=b.target.closest("[data-lens]");w&&x(w.dataset.lens,"click")}),n.addEventListener("wheel",b=>{Math.abs(b.deltaY)>Math.abs(b.deltaX)?(b.preventDefault(),a=!0,n.scrollLeft+=b.deltaY,C()):a=!0},{passive:!1}),n.addEventListener("keydown",b=>{let w=s.findIndex(R=>R.dataset.lens===r);if(b.key==="ArrowRight")w++;else if(b.key==="ArrowLeft")w--;else if(b.key==="Home")w=0;else if(b.key==="End")w=s.length-1;else return;b.preventDefault(),w=Math.max(0,Math.min(s.length-1,w)),x(s[w].dataset.lens,"keyboard"),s[w].focus({preventScroll:!0})}),new ResizeObserver(()=>{o?_():f(r)}).observe(n),f(r),{setActive:f}}var p1=`
float cloudHash(vec2 p) {
  vec2 q = fract(p * vec2(0.137, 0.173));
  q += dot(q, q.yx + 19.19);
  return fract((q.x + q.y) * (q.x + 0.37));
}
float cloudNoise(vec2 p) {
  vec2 cell = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(cloudHash(cell), cloudHash(cell + vec2(1.0, 0.0)), f.x),
             mix(cloudHash(cell + vec2(0.0, 1.0)), cloudHash(cell + vec2(1.0)), f.x), f.y);
}
float cloudBillow(vec2 p) {
  return cloudNoise(p) * 0.72 + cloudNoise(p * 2.07 + vec2(13.2, 7.1)) * 0.28;
}
`,m1=`
uniform float cloudDrift;
uniform float cloudTop;
uniform float terrainScale;
uniform vec3 dawnFocus;
`,ZS=`
${m1}
varying vec3 vDawnWorld;
${p1}
// Integral of clamp(x, 0, 1). The analytic average along a sight line avoids
// ray marching and stays finite when the camera looks along the cloud surface.
float cloudIntegral(float x) {
  float ramp = clamp(x, 0.0, 1.0);
  return ramp * ramp * 0.5 + max(x - 1.0, 0.0);
}
`,JS=`
#ifdef USE_FOG
  vec3 ray = vDawnWorld - cameraPosition;
  float distanceToEye = length(ray);
  vec2 drift = vec2(cloudDrift, cloudDrift * 0.31);
  float billow = cloudBillow(vDawnWorld.xz * 0.0018 + drift);
  float ceiling = cloudTop + (billow - 0.5) * 170.0;
  float a = (ceiling - cameraPosition.y / terrainScale) / 190.0;
  float b = (ceiling - vDawnWorld.y / terrainScale) / 190.0;
  float meanDensity = abs(b - a) < 0.001 ? clamp(a, 0.0, 1.0)
    : (cloudIntegral(b) - cloudIntegral(a)) / (b - a);
  // A clearing over the town keeps roads and labels useful. The surrounding
  // valleys fill with cloud; the guesthouse has its own smaller break in it.
  float townClear = 1.0 - smoothstep(260.0, 1000.0, length(vDawnWorld.xz - vec2(-1390.0, 50.0)));
  float lodgeClear = 1.0 - smoothstep(45.0, 200.0, length(vDawnWorld.xz - dawnFocus.xz));
  float clearing = max(townClear * 0.91, lodgeClear * 0.97);
  float opticalDepth = max(0.0, meanDensity) * distanceToEye * 0.0028
    * (0.65 + billow * 0.7) * (1.0 - clearing);
  float cloudAmount = (1.0 - exp(-opticalDepth)) * smoothstep(65.0, 350.0, distanceToEye);
  float airAmount = (1.0 - exp(-distanceToEye * 0.000045)) * (1.0 - lodgeClear * 0.65);
  // Fog is applied after Three's output conversion, just like its stock fog.
  // fogColor is supplied in that same output space by r160.
  vec3 cloudColor = mix(fogColor, vec3(0.83, 0.86, 0.91), 0.38 + clamp(b * 0.23, 0.0, 0.36));
  cloudColor = mix(cloudColor, vec3(0.96, 0.91, 0.84), billow * 0.25);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, airAmount);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, cloudColor, cloudAmount);
#endif
`,jS={dawn:{zenith:"#34486b",upper:"#a9b1c7",horizon:"#f2c6a6",cloud:"#d9dce5",sun:"#fff5dc",elevation:.085,light:"#ffc68a",intensity:1.65},noon:{zenith:"#4c88b7",upper:"#a2c5df",horizon:"#e4e7e3",cloud:"#e3e8ed",sun:"#ffffff",elevation:.85,light:"#fff4df",intensity:2.1},dusk:{zenith:"#343e60",upper:"#a593b0",horizon:"#e7a081",cloud:"#c2c4d6",sun:"#ffe3a7",elevation:.055,light:"#ffb277",intensity:1.3}};function g1({scene:i,camera:t,world:e,sun:n,hMin:s,focus:r,reducedMotion:a=!1,timeOfDay:o="dawn"}){let c={cloudDrift:{value:0},cloudTop:{value:s+(820-s)*1.6},terrainScale:{value:e.scale.y},dawnFocus:{value:new V(r.x,r.y,r.z)},skyZenith:{value:new on},skyUpper:{value:new on},skyHorizon:{value:new on},skyCloud:{value:new on},skySun:{value:new on},sunDirection:{value:new V}},u=new Je(new Ii(16e3,32,16),new As({name:"proto-a-dawn-sky",uniforms:c,side:ts,depthWrite:!1,fog:!1,toneMapped:!1,vertexShader:`
      varying vec3 vSkyDirection;
      void main() {
        vSkyDirection = position;
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = clip.xyww;
      }
    `,fragmentShader:`
      ${m1}
      uniform vec3 skyZenith, skyUpper, skyHorizon, skyCloud, skySun, sunDirection;
      varying vec3 vSkyDirection;
      ${p1}
      void main() {
        vec3 ray = normalize(vSkyDirection);
        float height = max(ray.y, 0.0);
        vec3 skyColor = mix(skyHorizon, skyUpper, smoothstep(0.0, 0.20, height));
        skyColor = mix(skyColor, skyZenith, smoothstep(0.10, 0.70, height));
        float angleToSun = length(ray - sunDirection);
        float halo = exp(-angleToSun * 17.0) * 0.32 + exp(-angleToSun * 70.0) * 0.36;
        skyColor = mix(skyColor, skySun, clamp(halo, 0.0, 1.0));
        skyColor = mix(skyColor, skySun, 1.0 - smoothstep(0.012, 0.016, angleToSun));
        // Continue the cloud sea into the sky's lower hemisphere, in this SAME
        // draw call. A single plane intersection, no mesh sheet or ray march.
        float below = 1.0 - smoothstep(-0.10, 0.015, ray.y);
        float reach = clamp((cameraPosition.y - cloudTop * terrainScale) / max(-ray.y, 0.025), 0.0, 24000.0);
        vec2 p = cameraPosition.xz + ray.xz * reach;
        float cloud = cloudBillow(p * 0.0018 + vec2(cloudDrift, cloudDrift * 0.31));
        vec3 seaColor = mix(skyCloud * 0.96, skyHorizon, cloud * 0.35 + 0.08);
        skyColor = mix(skyColor, seaColor, below);
        gl_FragColor = vec4(skyColor, 1.0);
        #include <colorspace_fragment>
      }
    `}));u.name="proto-a-sky",u.frustumCulled=!1,u.renderOrder=-1e3,u.raycast=()=>{},i.add(u),i.fog=new Mu("#f2c6a6",1e4,32e3);let h=i.children.find(b=>b.isHemisphereLight);h&&(h.color.set("#d9e2f5"),h.groundColor.set("#636e79"),h.intensity=1.05);let d=new WeakSet,p=0,m=0;function y(b){if(!b||!b.fog||b.isShaderMaterial||d.has(b))return;d.add(b),p++;let w=b.onBeforeCompile,R=b.customProgramCacheKey();b.onBeforeCompile=function(L,q){w.call(this,L,q);for(let P of["cloudDrift","cloudTop","terrainScale","dawnFocus"])L.uniforms[P]=c[P];L.vertexShader=L.vertexShader.replace("#include <fog_pars_vertex>",`#include <fog_pars_vertex>
varying vec3 vDawnWorld;`).replace("#include <fog_vertex>",`
          #include <fog_vertex>
          vec4 dawnPosition = vec4(transformed, 1.0);
          #ifdef USE_BATCHING
            dawnPosition = batchingMatrix * dawnPosition;
          #endif
          #ifdef USE_INSTANCING
            dawnPosition = instanceMatrix * dawnPosition;
          #endif
          vDawnWorld = (modelMatrix * dawnPosition).xyz;
        `),L.fragmentShader=L.fragmentShader.replace("#include <fog_pars_fragment>",`#include <fog_pars_fragment>
`+ZS).replace("#include <fog_fragment>",JS).replace("#include <emissivemap_fragment>",`
          #include <emissivemap_fragment>
          // A soft, local pool of morning light on existing surfaces. This
          // stays visible on the terrain even when distant building LODs hide.
          float dawnPool = 1.0 - smoothstep(30.0, 145.0, length((vDawnWorld.xz - dawnFocus.xz) * vec2(1.0, 1.25)));
          totalEmissiveRadiance += vec3(0.34, 0.15, 0.035) * dawnPool * dawnPool;
        `)},b.customProgramCacheKey=()=>R+"/proto-a-height-cloud-v1",b.needsUpdate=!0}function _(b){b.traverse(w=>{if(w.material)for(let R of[].concat(w.material))y(R)})}function f(b){for(let w of b)w.emissive.set("#ffc16e"),w.emissiveIntensity=.46,w.emissiveMap=w.map||null,m++}let x;function C(b){let w=jS[b];if(!w)return!1;x=b;for(let[R,L]of Object.entries({skyZenith:w.zenith,skyUpper:w.upper,skyHorizon:w.horizon,skyCloud:w.cloud,skySun:w.sun}))c[R].value.set(L);return c.sunDirection.value.set(.82,w.elevation,.574).normalize(),i.fog.color.set(w.horizon),n.color.set(w.light),n.intensity=w.intensity,!0}return C(o),{applyTo:_,warmHomestay:f,setTimeOfDay:C,diagnostics:{skyDrawCalls:1,extraRenderPasses:0,noiseTextureBytes:0,get materials(){return p},get warmMaterials(){return m},get cloudDrift(){return c.cloudDrift.value},get cloudTop(){return c.cloudTop.value*c.terrainScale.value},get timeOfDay(){return x}},update(b,w){c.cloudDrift.value=a?0:b*3e-6,c.terrainScale.value=e.scale.y,u.position.copy(t.position),n.target.position.copy(w),n.position.copy(w).addScaledVector(c.sunDirection.value,3800)}}}function x1({camera:i,controls:t,flight:e,start:n,destination:s,reducedMotion:r,stage:a,onFinish:o=()=>{}}){let c=r?0:3600,u=r?"reduced-motion":"ready",h=null,d=null,p=0,m=()=>u==="ready"||u==="flying",y=document.createElement("button");y.type="button",y.className="proto-a-skip",y.textContent="\u4E91\u6D77\u65E5\u51FA \xB7 \u8F7B\u89E6\u8DF3\u8FC7",y.setAttribute("aria-label","\u8DF3\u8FC7\u4E91\u6D77\u5F00\u573A\uFF0C\u76F4\u8FBE\u4E5D\u534E\u8857");function _(){document.removeEventListener("pointerdown",C,!0),document.removeEventListener("wheel",x,!0),document.removeEventListener("keydown",M,!0),y.remove()}function f(b,w=!1){m()&&(u=b,p=d===null?0:performance.now()-d,_(),w&&(e.move(s,0),t.update()),o())}function x(){f("skipped",!0)}function C(b){m()&&(a.contains(b.target)&&(b.preventDefault(),b.stopImmediatePropagation()),x())}function M(b){b.key==="Escape"&&(b.preventDefault(),x())}return r?(e.move(s,0),t.update()):(i.position.copy(n.pos),t.target.copy(n.target),t.update(),a.parentElement.append(y),y.onclick=x,document.addEventListener("pointerdown",C,!0),document.addEventListener("wheel",x,{capture:!0,passive:!0}),document.addEventListener("keydown",M,!0)),{get active(){return m()},get diagnostics(){return{state:u,duration:c,elapsed:Math.round(p),cameraY:i.position.y}},afterRender(){u==="ready"?(u="flying",d=performance.now(),e.move(s,c),h=e.destination):u==="flying"&&e.destination!==h&&f(e.active?"interrupted":"complete")}}}var zr=document.documentElement.classList.contains("proto-a"),Xd=Og(),qd=()=>matchMedia("(max-width:820px), (max-width:960px) and (orientation:landscape) and (max-height:520px)").matches,zn=qd(),ir=zn||matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,Br=[{name:"\u6D41\u7545",dpr:1,pbr:!1,blur:!1,hiShapes:!1,forest:0,bamboo:!1,trunkDist:0,detailDist:450,landmarkDist:2600,labelCap:16,shadows:!1},{name:"\u6807\u51C6",dpr:1.5,pbr:!1,blur:!1,hiShapes:!1,forest:1,bamboo:!0,trunkDist:1400,detailDist:900,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u9AD8\u6E05",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:2600,detailDist:2600,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u6781\u81F4",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:1e9,detailDist:1e9,landmarkDist:4e3,labelCap:null,shadows:!0}],Yd=ir?2:3,$d=zr?"protoAAutoTier":"autoTier",hi=+(Ya.get($d)??(ir?1:3));hi>=0&&hi<=Yd||(hi=ir?1:3);var vr=!1,nr=matchMedia("(prefers-reduced-motion:reduce)").matches,KS=matchMedia("(hover:hover) and (pointer:fine)");function v1(i){let t=Gt("#loading");t.hidden=!1,t.classList.remove("done"),t.classList.add("failed"),Gt("#load-text").textContent=i;let e=Gt("#reload");e.hidden=!1,e.onclick=()=>location.reload()}addEventListener("gesturestart",i=>i.preventDefault());function QS(){let i=Gt("#reload");i.hidden||Gt("#loading").classList.contains("failed")||(i.hidden=!0,Gt("#load-text").textContent="\u8BFB\u53D6\u5730\u5F62\u4E0E\u771F\u5B9E\u5EFA\u7B51\u8F6E\u5ED3")}var y1=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i)));try{await tE()}catch(i){console.error(i),v1(/webgl/i.test(i.message)?"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u5730\u56FE\uFF08WebGL \u4E0D\u53EF\u7528\uFF09\u3002\u8BF7\u6362\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\uFF1B\u5728\u5FAE\u4FE1\u91CC\u53EF\u70B9\u53F3\u4E0A\u89D2\u201C\xB7\xB7\xB7\u201D\uFF0C\u9009\u201C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u201D\u3002":"\u5730\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"+i.message)}async function tE(){let i=["data/terrain.json?v=20261005-public-places","data/geodata.json?v=20261014-resident-half-court"],[t,e]=window.__JIUHUA_DATA__||await(window.__JIUHUA_PREFETCH__||Promise.all(i.map(async l=>{let g=await fetch(l);if(!g.ok)throw new Error(l);return g.json()})));QS(),e.water=e.water.filter(l=>!(l.kind==="stream"&&l.pts.every(g=>g[0]>=-1900&&g[0]<=-1195&&g[1]>=-165&&g[1]<=230)));for(let l of e.water){let g=l.pts;if(l.kind!=="river"||Math.hypot(g[0][0]+1226,g[0][1]+159)>5)continue;let v=g.findIndex(S=>S[1]<-761.7);if(v>0){let S=g[v-1],A=g[v],I=(-761.7-S[1])/(A[1]-S[1]);l.pts=[[S[0]+(A[0]-S[0])*I,-761.7],...g.slice(v)]}}e.areas.push({kind:"plaza",ring:[[-1338,-60],[-1372,10],[-1398,-1],[-1370,-70]]}),gm(e),e.roads.push({id:"lane-hushan-plaza",name:"",kind:"alley",width:1.5,drape:!0,pts:[[-1341.3,-48.2],[-1376,0]]}),e.roads.push({id:"lane-hushan-huacheng",name:"",kind:"alley",width:1.5,pts:[[-1376,0],[-1386,27],[-1385,56],[-1378,64],[-1357,101],[-1350.5,108],[-1350.5,114.5],[-1355.8,120.5],[-1355,126],[-1352,133],[-1349.5,140]]}),e.roads.push({id:"lane-police",name:"",kind:"alley",width:2,pts:[[-1408.5,-146.8],[-1424,-140],[-1450,-128.5],[-1475,-117],[-1481,-116.5],[-1487.5,-110]]}),e.roads.push({id:"lane-huacheng",name:"",kind:"alley",width:1.2,pts:[[-1330.4,238.6],[-1330.4,226.5],[-1330.6,224.6],[-1334.5,222.3],[-1341.5,219.6],[-1344.6,211],[-1347.6,205.6],[-1348.4,201]]});let{W:n,D:s,N:r}=t,a=Uint8Array.from(atob(t.h),l=>l.charCodeAt(0)),o=new DataView(a.buffer),c=new Float32Array(r*r);for(let l=0;l<c.length;l++)c[l]=o.getUint16(l*2,!0)/4;let u=1.6,h=u,d=dm(c).min;for(let l=0;l<c.length;l++)c[l]=d+(c[l]-d)*u;let p=l=>d+(l-d)/u;for(let l of e.buildings)l.base=d+(l.base-d)*u;function m(l,g){let v=ai((l+n/2)/n*(r-1),0,r-1.001),S=ai((g+s/2)/s*(r-1),0,r-1.001),A=v|0,I=S|0,N=v-A,W=S-I;return(c[I*r+A]*(1-N)+c[I*r+A+1]*N)*(1-W)+(c[(I+1)*r+A]*(1-N)+c[(I+1)*r+A+1]*N)*W}let y=e.places.find(l=>l.model?.kind==="entrance-checkpoint"),_=n1(y,m);function f(l,g){let v=m(l,g);return _?_.height(l,g,v):v}let x=new Nl({antialias:!(ir&&devicePixelRatio>=2),alpha:!0,powerPreference:"high-performance"});document.documentElement.classList.toggle("lite",!Br[hi].blur);let C=()=>Math.min(devicePixelRatio,vr?.8:Br[hi].dpr),M=new lh(C()),b=!1,w=0,R=()=>M.pixelRatio(b),L=()=>Br[hi].shadows&&!zn&&!ir;function q(l=!1,g=performance.now()){b=l;let v=R();Math.abs(x.getPixelRatio()-v)<.01||(x.setPixelRatio(v),w=g)}x.setPixelRatio(R()),x.outputColorSpace=Fn,x.toneMapping=Ad,x.toneMappingExposure=1,x.shadowMap.enabled=L(),x.shadowMap.type=wd,Gt("#stage").appendChild(x.domElement),x.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),v1("\u8BBE\u5907\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\uFF0C\u4E09\u7EF4\u753B\u9762\u5DF2\u505C\u6B62\u3002\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u70B9\u201C\u91CD\u65B0\u52A0\u8F7D\u201D\u3002")});let P=new eh;P.domElement.className="labels",Gt("#stage").appendChild(P.domElement);let T=new Rn;T.matrixWorldAutoUpdate=!1;let lt=[],mt=!0,Ot=0,Z=0,ut=!0,tt=[],ht=0,_t=new bu;_t.fog=new _u("#f4dcc0",2e-4);let Dt=()=>{zr||(_t.fog.density=.13/ai(ce.position.distanceTo(Me.target),600,2e4))},At=new Rn,Zt=new Rn,pe=new Rn,Ct=new Rn,se=new Rn;_t.add(At),At.add(Zt,pe,Ct,se);let ce=new Wi(43,1,.7,32e3),Me=Cg(ce,Gt("#stage"),ix);Me.enableDamping=!0,Me.dampingFactor=.075,_t.add(new Hu("#fff6e8","#7a8a70",1.1));let we=new Vu("#fff0d6",2.6);we.position.set(-2600,1900,-1500),we.castShadow=L(),we.shadow.mapSize.set(4096,4096),Object.assign(we.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:10,far:6500}),we.shadow.bias=-1e-4,we.shadow.normalBias=.7,_t.add(we,we.target);let Ve=zr?g1({scene:_t,camera:ce,world:At,sun:we,hMin:d,focus:(()=>{let l=e.places.find(g=>g.featured);return{x:l.x,y:f(l.x,l.z),z:l.z}})(),reducedMotion:nr}):null,qe=l=>new on(l),De=["roughness","metalness","roughnessMap","metalnessMap","envMapIntensity"],Ye=l=>{let g={...l};for(let v of De)delete g[v];return g},nt=(()=>{let l=new Eu(new Uint8Array([168,168,168,255,214,214,214,255,255,255,255,255]),3,1);return l.minFilter=l.magFilter=Ri,l.needsUpdate=!0,l})();function _e(l={}){let g=new Bu({...Ye(l),gradientMap:nt});return g.userData.params=l,g}let Qt=["side","transparent","opacity","depthWrite","depthTest","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","vertexColors","map","emissiveMap","emissiveIntensity","fog","toneMapped","flatShading","name"];function be(l,g){if(l.isMeshToonMaterial||!l.userData.params||l.isMeshStandardMaterial===g)return l;if(l.userData.twin)return l.userData.twin;let v=g?new Fu(l.userData.params):new zu(Ye(l.userData.params));for(let S of Qt)S in l&&S in v&&(v[S]=l[S]);return v.color?.copy(l.color),v.emissive?.copy(l.emissive),v.onBeforeCompile=l.onBeforeCompile,v.userData.params=l.userData.params,v.userData.twin=l,l.userData.twin=v,v}let ft=(l,g={})=>_e({color:l,roughness:.9,metalness:0,...g}),He={},Pe=null;function O(l){return He[l]??=l?{leaf:Za(),pine:new co(1,1,6),trunk:new Xi(.18,.3,1,4,1,!0),bamboo:Za(),lantern:new Ii(.24,10,8)}:{leaf:Za(),pine:new co(1,1,6,1,!0),trunk:new Xi(.18,.3,1,3,1,!0),bamboo:Za(),lantern:Za().scale(.24,.24,.24)}}let D=ft("#b9b7a4"),St=ft("#594937"),le=ft("#e0a83a",{roughness:.67}),he=ft("#c0452f"),me=ft("#77889a"),We=ft("#466266",{roughness:.3,metalness:.15}),Re=new Mi(1,1,1),ze=new Xi(1,1,1,8);function ye(l,g,v,S,A,I,N,W){let H=new Je(Re,W);return H.position.set(g,v+I/2,S),H.scale.set(A,I,N),H.castShadow=!0,H.receiveShadow=!0,l.add(H),H}function $e(l,g,v,S,A,I,N){let W=new Je(ze,N);return W.position.set(g,v+I/2,S),W.scale.set(A,I,A),W.castShadow=!0,l.add(W),W}let ge=new Map;function hn(l,g,v="#777865"){let S=ge.get(l);S||(S={p:[],c:[]},ge.set(l,S));let A=qe(v);for(let I=1;I<g.length;I++)S.p.push(...g[I-1],...g[I]),S.c.push(A.r,A.g,A.b,A.r,A.g,A.b)}let K=new Map,fe=l=>{if(typeof l!="string")return qe(l);let g=K.get(l);return g||K.set(l,g=qe(l)),g};class Jt{constructor(){this.p=[],this.c=[],this.uv=[],this.ids=[]}tri(g,v,S,A="#ffffff",I=null,N=-1){this.p.push(g[0],g[1],g[2],v[0],v[1],v[2],S[0],S[1],S[2]);let W=fe(A),H=W.r,U=W.g,J=W.b;this.c.push(H,U,J,H,U,J,H,U,J),I?this.uv.push(I[0][0],I[0][1],I[1][0],I[1][1],I[2][0],I[2][1]):this.uv.push(g[0]/8,g[2]/8,v[0]/8,v[2]/8,S[0]/8,S[2]/8),this.ids.push(N)}quad(g,v,S,A,I,N=null,W=-1){this.tri(g,v,S,I,N?[N[0],N[1],N[2]]:null,W),this.tri(g,S,A,I,N?[N[0],N[2],N[3]]:null,W)}mesh(g,v){let S=new Cn;S.setAttribute("position",new tn(this.p,3)),S.setAttribute("color",new tn(this.c,3)),S.setAttribute("uv",new tn(this.uv,2)),S.computeVertexNormals();let A=new Je(S,g);return A.castShadow=!0,A.receiveShadow=!0,A.userData.triangleIds=this.ids,v.add(A),A}}let it=l=>l*l*(3-2*l),xt=(()=>{let l=Ui(4711),g=256,v=new Float32Array(g*g);for(let A=0;A<v.length;A++)v[A]=l();let S=(A,I)=>{let N=Math.floor(A),W=Math.floor(I),H=A-N,U=I-W,J=it,X=(k,j)=>v[(j&255)*g+(k&255)];return(X(N,W)*(1-J(H))+X(N+1,W)*J(H))*(1-J(U))+(X(N,W+1)*(1-J(H))+X(N+1,W+1)*J(H))*J(U)};return(A,I)=>.55*S(A/400+31,I/400+17)+.3*S(A/160+5,I/160+93)+.15*S(A/60+71,I/60+3)})(),te=(l,g,v)=>v<100||v>1310?0:ai((xt(l,g)-.42)/.2,0,1),oe=ir?1024:2048,ee=document.createElement("canvas");ee.width=ee.height=oe;let ot=ee.getContext("2d"),G=(l,g)=>[(l+n/2)/n*oe,(g+s/2)/s*oe],Ft=document.createElement("canvas");Ft.width=Ft.height=1024;let kt=Ft.getContext("2d"),ae=(l,g)=>[(l+n/2)/n*1024,(g+s/2)/s*1024];function ie(l,g,v,S=!1){l.beginPath(),g.forEach((A,I)=>{let N=v(...A);I?l.lineTo(...N):l.moveTo(...N)}),S&&l.closePath()}let Le=ot.createImageData(oe,oe),Kt=Ui(23),Ie=new V,ke=new V(-.72,.53,-.42).normalize();for(let l=0;l<oe;l++)for(let g=0;g<oe;g++){let v=(g/oe-.5)*n,S=(l/oe-.5)*s,A=f(v,S),I=f(v+30,S),N=f(v-30,S),W=f(v,S+30),H=f(v,S-30),U=(I-N)/60,J=(W-H)/60,X=ai(-(I+N+W+H-4*A)/900*14,-.22,.22);Ie.set(-U,1,-J).normalize();let k=p(A),j=1/Math.sqrt(1+(U*U+J*J)/(u*u)),Q=ai((1-j-.27)*2.8,0,.67)*(k>720?1:.35),ct=(Kt()-.5)*10,gt=Math.sin(v*.008)*Math.cos(S*.007)*4,Bt=ai((k-430)/760,0,1),pt=Bt+(Math.floor(Bt*5)+it(Math.min(1,Math.max(0,(Bt*5%1-.35)/.3)))-Bt*5)/5*.6,qt=ai(1-pt*2,0,1),Yt=ai(pt*2-1,0,1),wt=Math.max(0,Ie.dot(ke)),B=[0,1,2].map(st=>[136,184,96][st]*qt+[86,146,74][st]*(1-qt-Yt)+[108,146,92][st]*Yt+gt),at=(.55+.55*wt)*(1+X),Mt=(l*oe+g)*4;{let st=te(v,S,k)*(1-Q*1.4),vt=.82+.3*xt(v*7.3,S*7.3);if(st>0)for(let dt=0;dt<3;dt++)B[dt]+=([44,104,62][dt]*vt-B[dt])*it(Math.min(1,st))*.78}for(let st=0;st<3;st++)Le.data[Mt+st]=(B[st]*(1-Q)+[200,190,164][st]*Q)*at+[6,4,-6][st]*wt+[-6,-2,8][st]*(1-wt)+ct;Le.data[Mt+3]=255}ot.putImageData(Le,0,0);for(let l of e.areas)["residential","religious","parking","water","grass","meadow","plaza","site"].includes(l.kind)&&(ie(ot,l.ring,G,!0),ot.fillStyle={residential:"#b7b6a0",religious:"#bdb9a6",parking:"#92998f",water:"#4fa6d8",grass:"#849268",meadow:"#899767",plaza:"#b9b4a1",site:"#a9a89c"}[l.kind],ot.fill(),["residential","religious","parking","water","plaza","site"].includes(l.kind)&&(ie(kt,l.ring,ae,!0),kt.fill()));ot.lineJoin="round";for(let l of e.buildings)l.style==="rural"||l.style==="tiantai"||(ie(ot,l.ring,G,!0),ot.strokeStyle="#a9a797",ot.lineWidth=Math.max(1.2,7/n*oe),ot.stroke());for(let l of e.buildings)ie(ot,l.ring,G,!0),ot.fillStyle="#bcbcaf",ot.fill(),ie(kt,l.ring,ae,!0),kt.fill(),kt.lineWidth=3,kt.stroke();for(let l of e.roads)ie(kt,l.pts,ae),kt.lineWidth=Math.max(2,(l.width+7)/n*1024),kt.stroke();for(let l of e.water)ie(ot,l.pts,G),ot.strokeStyle="#4a9fd0",ot.lineWidth=l.kind==="river"?3:1,ot.stroke(),ie(kt,l.pts,ae),kt.lineWidth=5,kt.stroke();let Fe=kt.getImageData(0,0,1024,1024).data,an=(l,g)=>{let[v,S]=ae(l,g).map(Math.floor);return v<0||S<0||v>=1024||S>=1024||Fe[(S*1024+v)*4+3]>0},mn=ir?2048:4096,gn=document.createElement("canvas");gn.width=gn.height=mn;let An=gn.getContext("2d"),En=new is(gn);En.flipY=!1,En.generateMipmaps=!1,En.minFilter=En.magFilter=ms;let kn=new is(ee);kn.colorSpace=Fn,kn.anisotropy=x.capabilities.getMaxAnisotropy();let bi=new ns(n,s,r-1,r-1).rotateX(-Math.PI/2);for(let l=0;l<c.length;l++)bi.attributes.position.setY(l,c[l]);bi.computeVertexNormals();let hs=new Je(bi,ft("#ffffff",{map:kn}));hs.receiveShadow=!0,At.add(hs),_&&At.add(i1(_,Zd,n,s,ft("#ffffff",{map:kn})));let Ai={o:new Bn(0,0,1,0),s:new Bn(1,0,1,0)},Ln=_?{o:new Bn(..._.origin,_.fz,-_.fx),s:new Bn(-18,18,-14,14)}:{o:new Bn(0,0,1,0),s:new Bn(1,0,1,0)},wn=(l,g)=>{let v=Ai.o,S=Ai.s,A=l-v.x,I=g-v.y,N=A*v.z+I*v.w,W=A*v.w-I*v.z;return N>S.x-3&&N<S.y+3&&W>S.z-3&&W<S.w+3};{let l=document.createElement("canvas");l.width=l.height=256;let g=l.getContext("2d"),v=g.createImageData(256,256),S=Ui(7),A=(U,J)=>{let X=new Float32Array((U+1)*(U+1)),k=Ui(J);for(let j=0;j<X.length;j++)X[j]=k();return(j,Q)=>{let ct=j*U,gt=Q*U,Bt=Math.floor(ct),pt=Math.floor(gt),qt=ct-Bt,Yt=gt-pt,wt=at=>at*at*(3-2*at),B=(at,Mt)=>X[Mt%U*(U+1)+at%U];return(B(Bt,pt)*(1-wt(qt))+B(Bt+1,pt)*wt(qt))*(1-wt(Yt))+(B(Bt,pt+1)*(1-wt(qt))+B(Bt+1,pt+1)*wt(qt))*wt(Yt)}},I=A(64,11),N=A(16,12),W=A(8,13);for(let U=0;U<256;U++)for(let J=0;J<256;J++){let X=J/256,k=U/256,j=(U*256+J)*4,Q=.55*I(X,k)+.45*S();v.data[j]=Q*255,v.data[j+1]=(.6*N(X,k)+.4*W(X,k))*255,v.data[j+2]=128,v.data[j+3]=255}g.putImageData(v,0,0);let H=new is(l);H.wrapS=H.wrapT=ao,H.anisotropy=8,hs.material.onBeforeCompile=U=>{U.uniforms.detailMap={value:H},U.uniforms.roadMask={value:En},U.uniforms.terrainWD={value:new xe(n,s)},U.uniforms.cutO={value:Ai.o},U.uniforms.cutS={value:Ai.s},U.uniforms.checkpointO={value:Ln.o},U.uniforms.checkpointS={value:Ln.s},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vDetailPos=(modelMatrix*vec4(transformed,1.0)).xyz;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;uniform sampler2D detailMap;uniform vec4 cutO;uniform vec4 cutS;uniform sampler2D roadMask;uniform vec2 terrainWD;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(texture2D(roadMask,vDetailPos.xz/terrainWD+.5).r>.5)discard;
{vec2 dq=vDetailPos.xz-cutO.xy;float cu=dot(dq,cutO.zw),cv=dot(dq,vec2(cutO.w,-cutO.z));if(cu>cutS.x&&cu<cutS.y&&cv>cutS.z&&cv<cutS.w)discard;}`).replace("#include <map_fragment>",`#include <map_fragment>
{float near=smoothstep(1600.0,150.0,length(vDetailPos-cameraPosition));float fine=texture2D(detailMap,vDetailPos.xz/7.0).r;float mid=texture2D(detailMap,vDetailPos.xz/61.0).g;diffuseColor.rgb*=mix(1.0,0.74+0.38*fine+0.22*(mid-0.5),near);}`);let J=U.fragmentShader;U.fragmentShader=J.replace("uniform vec4 cutS;","uniform vec4 cutS;uniform vec4 checkpointO;uniform vec4 checkpointS;").replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{vec2 dq=vDetailPos.xz-checkpointO.xy;float cu=dot(dq,checkpointO.zw),cv=dot(dq,vec2(-checkpointO.w,checkpointO.z));if(cu>checkpointS.x&&cu<checkpointS.y&&cv>checkpointS.z&&cv<checkpointS.w)discard;}`)},hs.material.needsUpdate=!0}let Vs=new Jt,F=[];for(let l=0;l<r;l++)F.push([l,0]);for(let l=1;l<r;l++)F.push([r-1,l]);for(let l=r-2;l>=0;l--)F.push([l,r-1]);for(let l=r-2;l>=0;l--)F.push([0,l]);for(let l=1;l<F.length;l++){let[g,v]=F[l-1],[S,A]=F[l],I=-n/2+g*n/(r-1),N=-s/2+v*s/(r-1),W=-n/2+S*n/(r-1),H=-s/2+A*s/(r-1);Vs.quad([I,c[v*r+g],N],[W,c[A*r+S],H],[W,d-90,H],[I,d-90,N],"#8f8974")}{let l=Vs.mesh(ft("#ffffff",{vertexColors:!0,side:pn}),At),g=l.geometry.attributes.position,v=l.geometry.attributes.color,S=qe("#6c6f5c"),A=qe("#f3d6b2"),I=new on;for(let N=0;N<g.count;N++)I.copy(S).lerp(A,g.getY(N)<d-80?1:0),v.setXYZ(N,I.r,I.g,I.b);l.castShadow=l.receiveShadow=!1}Gt("#load-text").textContent="\u6309\u771F\u5B9E\u8F6E\u5ED3\u91CD\u5EFA\u5C4B\u9876\u3001\u7A97\u6237\u548C\u6CBF\u8857\u7ACB\u9762",await y1();function yt(l){let g=document.createElement("canvas");g.width=g.height=256;let v=g.getContext("2d");v.fillStyle=l==="roof"?"#e4e2da":"#e6e3d9",v.fillRect(0,0,256,256);let S=Ui(l==="roof"?44:98);for(let I=0;I<3500;I++)v.fillStyle=`rgba(${S()>.5?"255,255,255":"50,55,44"},${S()*.07})`,v.fillRect(S()*256,S()*256,1+S()*3,1+S()*2);if(l==="roof"){for(let I=0;I<256;I+=12)v.fillStyle="#e3dfd540",v.fillRect(I,0,3,256),v.fillStyle="#222c2c2c",v.fillRect(I+8,0,2,256);for(let I=0;I<256;I+=20)v.fillStyle="#23333122",v.fillRect(0,I,256,1)}let A=new is(g);return A.wrapS=A.wrapT=ao,A.colorSpace=Fn,A.anisotropy=8,A}let Nt={"#6A6F72":"#7b8da2","#8A4B35":"#a9483a","#B4623F":"#c9603d","#D9A93A":"#f6c02c","#7A2E26":"#b63a2a","#8C6A3E":"#b98a45","#3D4141":"#6f7f92","#C0582E":"#dc6435"},Ht={"#F0EEE8":"#fbf4e6","#D8D6CF":"#e6dece","#EAEAE6":"#f5efe2","#D8A035":"#f2b33a","#E4D9C4":"#f3e3c0"},It=yt("roof"),Ne=yt("wall"),Ze=new Jt,en=new Jt,ln=new Jt,dn=new Jt,un=new Jt,fn=[],In=[],Si=[],Jn=[],Rs="overture-6eed6b02-0a6b-40b7-9326-5247a9383063",Gn=new Set([609757872,609561169,e.buildings.find(l=>l.id===Rs)?.osmId,609909704,609909706]);for(let l of e.areas)for(let g of l.frame?.replaces||[])Gn.add(e.buildings.find(v=>v.id===g)?.osmId);let vn=["#D9A93A","#7A2E26","#C0582E"],Zo=e.buildings.filter(l=>l.style==="temple"&&l.area>=240&&(vn.includes(l.roofColor)||l.osmId===609990009));for(let l of Zo)Gn.add(l.osmId);let Hn=pm,Cs=new Set(Object.values(Hn));for(let l of Cs)Gn.add(l);let _r=[],Mr=[],br=(l,g)=>{let v=new on(l);return v.offsetHSL(0,0,g),"#"+v.getHexString()};for(let l=0;l<e.buildings.length;l++){let ue=function(Lt){let Wt=-(Lt[0]-Yt)*qt+(Lt[1]-wt)*pt;return S+at*ai(1-Math.abs(Wt)/B,0,1)},g=e.buildings[l];if(Gn.has(g.osmId))continue;let v=g.ring,S=g.base+g.wallHeight,A=Ui(g.osmId),I=A(),N=g.style==="temple",W=Ht[g.wallColor]||g.wallColor||(g.precinct==="\u767E\u5C81\u5BAB"?"#e8dfc2":g.kind==="temple"?g.roofColor==="gold"?"#cdb787":"#e6dbc1":"#ebe6d9"),H=Nt[g.roofColor]||(g.roofColor?.startsWith("#")?g.roofColor:g.roofColor==="gold"?"#c1a14e":"#5b6062"),U=br(H,(I-.5)*.06),J=g.levels||2,X=(g.wallHeight-.35)/J,k=!!g.lattice,j=(g.eave??.5)*1.6,Q=k?"#2f2721":"#56676a",ct=k?"#3a3029":"#687675",gt=0;v.forEach((Lt,Wt)=>{let ve=v[(Wt+1)%v.length];gt+=Lt[0]*ve[1]-ve[0]*Lt[1]});let Bt=new Set(g.partyEdges||[]);for(let Lt=0;Lt<v.length;Lt++){let sn=function(Vn,qn,Tn,vs,ss,jn,aa=.035,hl=null,gc=!1){let la=Wt[0]+de*qn+et*aa,Fi=Wt[1]+ne*qn+Vt*aa,ji=vs/2,rs=gc?Ue:de,wr=gc?Qe:ne;Vn.quad([la-rs*ji,Tn,Fi-wr*ji],[la+rs*ji,Tn,Fi+wr*ji],[la+rs*ji,Tn+ss,Fi+wr*ji],[la-rs*ji,Tn+ss,Fi-wr*ji],jn,hl)},Wt=v[Lt],ve=v[(Lt+1)%v.length],Se=Math.hypot(ve[0]-Wt[0],ve[1]-Wt[1]);if(Se<.1)continue;let $=Math.min(g.base,f(...Wt)-.12),Rt=Math.min(g.base,f(...ve)-.12),Tt=N?g.base+.5:Math.min(g.base+.5,$+1.2),zt=N?g.base+.5:Math.min(g.base+.5,Rt+1.2);if(Ze.quad([Wt[0],Tt,Wt[1]],[ve[0],zt,ve[1]],[ve[0],S,ve[1]],[Wt[0],S,Wt[1]],W,[[0,Tt/8],[Se/8,zt/8],[Se/8,S/8],[0,S/8]],l),(Tt-$>.25||zt-Rt>.25)&&ln.quad([Wt[0],$,Wt[1]],[ve[0],Rt,ve[1]],[ve[0],zt,ve[1]],[Wt[0],Tt,Wt[1]],"#9c9a93",null,l),Bt.has(Lt))continue;let et=(gt>0?1:-1)*(ve[1]-Wt[1])/Se,Vt=(gt>0?-1:1)*(ve[0]-Wt[0])/Se,de=(ve[0]-Wt[0])/Se,ne=(ve[1]-Wt[1])/Se,Ue=Vt,Qe=-et,cr=Lt===g.front&&g.frontDist!=null&&g.frontDist<14,Ds=g.shopfront&&cr&&Se>2.4;if(Se>2.4){let Vn=Math.max(1,Math.floor(Se/(N?3.1:3.3))),qn=N?0:-Math.floor((g.base+.35-Math.min(Tt,zt))/X);for(let Tn=qn;Tn<J;Tn++)if(!(Tn===0&&Ds))for(let vs=0;vs<Vn;vs++){if(Lt!==g.front||Tn!==J-1||vs%2)continue;let ss=(vs+.5)*Se/Vn,jn=g.base+.35+Tn*X+(Tn===0?.95:.8),aa=Math.min(1.75,X*.54),hl=N?1.3:k?1.1:1.4;Tn<0&&jn<Tt+(zt-Tt)*ss/Se+.35||sn(dn,ss,jn,hl,aa,(vs+Tn)%3?Q:ct,.055)}if(Lt===g.front&&!Ds&&!N&&Se>3&&(sn(dn,Se/2,g.base+.33,1.3,2.35,"#3a342d",.07),g.lanterns))for(let Tn of[-1.15,1.15])_r.push([Wt[0]+de*(Se/2+Tn)+et*.45,g.base+2.45,Wt[1]+ne*(Se/2+Tn)+Vt*.45])}if(Ds){let Vn=Math.max(1,Math.floor(Se/3.2)),qn=Se/Vn;for(let Tn=0;Tn<Vn;Tn++){let vs=(Tn+.5)*qn;sn(dn,vs,g.base+.42,qn-.42,2.3,Tn%2?"#2b2622":"#322b25",.06),g.lanterns&&Tn<4&&_r.push([Wt[0]+de*(vs-qn/2+.3)+et*.62,g.base+2.55,Wt[1]+ne*(vs-qn/2+.3)+Vt*.62])}sn(un,Se/2,g.base+2.78,Se-.1,.42,g.style==="oldStreet"?"#7b2d22":"#6d5a45",.07)}}let[pt,qt]=g.axis,[Yt,wt]=g.rectCenter,B=Math.max(.8,g.depth/2),at=g.roofRise;if([541482372,538484526,538484527,538484528,609990014,609990009].includes(g.osmId))continue;let st=(Lt,Wt)=>[Lt/6,Wt/6],vt=g.area/Math.max(1,g.width*g.depth),dt=g.partyGable?.12:j,rt=g.partyEave?Math.min(j,.15):j;if(g.hip&&vt>.82){let Lt=g.width/2+dt,Wt=g.depth/2+rt,ve=S-at*rt/B,Se=Math.max(0,g.width/2-g.depth/2),$=(ne,Ue,Qe)=>[Yt+pt*ne-qt*Ue,Qe,wt+qt*ne+pt*Ue],Rt=$(-Lt,-Wt,ve),Tt=$(Lt,-Wt,ve),zt=$(Lt,Wt,ve),et=$(-Lt,Wt,ve),Vt=$(-Se,0,S+at),de=$(Se,0,S+at);en.quad(Rt,Tt,de,Vt,U,[st(-Lt,-Wt),st(Lt,-Wt),st(Se,0),st(-Se,0)],l),en.quad(zt,et,Vt,de,U,[st(Lt,Wt),st(-Lt,Wt),st(-Se,0),st(Se,0)],l),en.tri(Tt,zt,de,br(H,-.03),[st(Lt,-Wt),st(Lt,Wt),st(Se,0)],l),en.tri(et,Rt,Vt,br(H,-.03),[st(-Lt,Wt),st(-Lt,-Wt),st(-Se,0)],l);for(let[ne,Ue]of[[Rt,Tt],[Tt,zt],[zt,et],[et,Rt],[Vt,de],[Rt,Vt],[Tt,de],[zt,de],[et,Vt]])fn.push(...ne,...Ue);continue}let Pt=g.horseHead?1:1+2*dt/Math.max(2,g.width),Ce=1+2*rt/Math.max(2,g.depth),Ut=Lt=>{let Wt=(Lt[0]-Yt)*pt+(Lt[1]-wt)*qt,ve=-(Lt[0]-Yt)*qt+(Lt[1]-wt)*pt,Se=Wt*Pt,$=ve*Ce;return[Yt+pt*Se-qt*$,S+at*(1-Math.abs($)/B),wt+qt*Se+pt*$,Se,$]};for(let Lt=0;Lt<v.length;Lt++){let Wt=v[Lt],ve=v[(Lt+1)%v.length],Se=-(Wt[0]-Yt)*qt+(Wt[1]-wt)*pt,$=-(ve[0]-Yt)*qt+(ve[1]-wt)*pt,Rt=Math.hypot(ve[0]-Wt[0],ve[1]-Wt[1]),Tt=Se*$<0;if(Tt&&g.horseHead&&Rt>4){let et=Rt>9?5:3,Vt=et===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let de=0;de<et;de++){let ne=de/et,Ue=(de+1)/et,Qe=[Wt[0]+(ve[0]-Wt[0])*ne,Wt[1]+(ve[1]-Wt[1])*ne],sn=[Wt[0]+(ve[0]-Wt[0])*Ue,Wt[1]+(ve[1]-Wt[1])*Ue],cr=S+(at+.95)*Vt[de]+.25,Ds=Math.max(ue(Qe),ue(sn))+.45,Vn=Math.max(cr,Ds);Ze.quad([Qe[0],S,Qe[1]],[sn[0],S,sn[1]],[sn[0],Vn,sn[1]],[Qe[0],Vn,Qe[1]],W,null,l);let qn=-(ve[1]-Wt[1])/Rt*.3,Tn=(ve[0]-Wt[0])/Rt*.3;un.quad([Qe[0]-qn,Vn-.04,Qe[1]-Tn],[sn[0]-qn,Vn-.04,sn[1]-Tn],[sn[0],Vn+.2,sn[1]],[Qe[0],Vn+.2,Qe[1]],"#3e4144"),un.quad([Qe[0],Vn+.2,Qe[1]],[sn[0],Vn+.2,sn[1]],[sn[0]+qn,Vn-.04,sn[1]+Tn],[Qe[0]+qn,Vn-.04,Qe[1]+Tn],"#3e4144")}continue}let zt=[Wt];if(Tt){let et=Se/(Se-$);zt.push([Wt[0]+(ve[0]-Wt[0])*et,Wt[1]+(ve[1]-Wt[1])*et])}zt.push(ve);for(let et=1;et<zt.length;et++){let Vt=zt[et-1],de=zt[et];Ze.quad([Vt[0],S,Vt[1]],[de[0],S,de[1]],[de[0],ue(de),de[1]],[Vt[0],ue(Vt),Vt[1]],W,null,l)}}for(let Lt of g.roofTriangles){let Wt=Lt.map(Ut);en.tri(...Wt.map(ve=>ve.slice(0,3)),U,Wt.map(ve=>st(ve[3],ve[4])),l)}for(let Lt=0;Lt<v.length;Lt++){let Wt=Ut(v[Lt]),ve=Ut(v[(Lt+1)%v.length]);fn.push(Wt[0],Wt[1]+.06,Wt[2],ve[0],ve[1]+.06,ve[2])}}let Ni=Ze.mesh(ft("#ffffff",{vertexColors:!0,map:Ne,side:pn}),Zt),Sr=en.mesh(ft("#ffffff",{vertexColors:!0,map:It,side:pn}),Zt);if(Si.push(ln.mesh(ft("#ffffff",{vertexColors:!0,side:pn}),Zt)),Jn.push(dn.mesh(ft("#ffffff",{vertexColors:!0,roughness:.4,metalness:.05,side:pn}),Zt)),un.mesh(ft("#ffffff",{vertexColors:!0,side:pn}),Zt),Si.push(Ni,Sr),_r.length){let l=Pe=new Or(O(Br[hi].hiShapes).lantern,_e({color:"#c8261c",emissive:"#8a1208",emissiveIntensity:.55,roughness:.5}),_r.length),g=new yi;_r.forEach((v,S)=>{g.position.set(...v),g.scale.set(1,1.25,1),g.updateMatrix(),l.setMatrixAt(S,g.matrix)}),Zt.add(l),Jn.push(l)}if(Mr.length){let l=new Or(new Mi(.8,.55,.3),ft("#d8d8d2",{roughness:.6}),Mr.length),g=new yi;Mr.forEach((v,S)=>{g.position.set(v[0],v[1],v[2]),g.rotation.set(0,v[3],0),g.updateMatrix(),l.setMatrixAt(S,g.matrix)}),Zt.add(l)}let Jo=new Cn;Jo.setAttribute("position",new tn(fn,3)),Zt.add(new No(Jo,new lo({color:"#2b2420",transparent:!0,opacity:.9})));function fi(l,g,v,S,A,I,N,W=me,{hip:H=!1,upturn:U=!1}={}){let J=new Jt,X=A/2,k=I/2,j=H?Math.max(1,X-k*.8):X,Q=[g-X,v+(U?.6:0),S-k],ct=[g+X,v+(U?.6:0),S-k],gt=[g+X,v+(U?.6:0),S+k],Bt=[g-X,v+(U?.6:0),S+k],pt=[g-j,v+N,S],qt=[g+j,v+N,S];J.quad(Q,ct,qt,pt,"#ffffff"),J.quad(Bt,pt,qt,gt,"#ffffff"),J.tri(Q,pt,Bt,"#ffffff"),J.tri(ct,gt,qt,"#ffffff");let Yt=W.clone();if(Yt.map=It,Yt.side=pn,J.mesh(Yt,l),hn(l,[pt,qt],W===le?"#ba9144":"#5b6459"),U)for(let[wt,B,at,Mt]of[[g-X,S-k,-1,-1],[g+X,S-k,1,-1],[g-X,S+k,-1,1],[g+X,S+k,1,1]])hn(l,[[wt-at*3,v+.03,B-Mt*1.8],[wt,v+.6,B],[wt+at*.65,v+1.05,B+Mt*.5]],"#71694c")}function fs(l,g,v){let S=new Rn;return S.position.set(l,f(l,g),g),S.userData.landmark=v,S.userData.placeId=xl(v),Zt.add(S),In.push(S),S}function fo(l,g,v,S){let A=Math.atan2(v,S),I=Math.cos(A),N=Math.sin(A);return{rot:A,wp:(W,H)=>[l+W*I+H*N,g-W*N+H*I]}}function xn(l,g,v,S,A,I,N,W){let H=(k,j,Q)=>[[0,0],[k/8,0],[k/8,Q/8],[0,Q/8]],U=A-S,J=v-g,X=N-I;l.quad([g,S,N],[v,S,N],[v,A,N],[g,A,N],W,H(J,0,U)),l.quad([v,S,I],[g,S,I],[g,A,I],[v,A,I],W,H(J,0,U)),l.quad([v,S,N],[v,S,I],[v,A,I],[v,A,N],W,H(X,0,U)),l.quad([g,S,I],[g,S,N],[g,A,N],[g,A,I],W,H(X,0,U)),l.quad([g,A,N],[v,A,N],[v,A,I],[g,A,I],W,[[g/8,N/8],[v/8,N/8],[v/8,I/8],[g/8,I/8]])}let Er=new Map;{let l=e.buildings.find(g=>g.name==="\u5316\u57CE\u5BFA");if(l){let[g,v]=l.rectCenter,{rot:S,wp:A}=fo(g,v,-l.axis[0],-l.axis[1]),I=l.depth/2,N=l.width/2,W=l.width/58.75,H=fs(g,v,"\u5316\u57CE\u5BFA");H.rotation.y=S;let U=H.position.y,J=Ht[l.wallColor]||l.wallColor||"#fbf4e6",X=Nt[l.roofColor]||l.roofColor||"#7b8da2",k="#3e4144",j="#4a4f50",Q=new Jt,ct=new Jt,gt=new Jt,Bt=(Mt,st,vt)=>{let dt=vt===Math.max?-1e9:1e9;for(let rt=0;rt<=4;rt++)for(let Pt=-2;Pt<=2;Pt++)dt=vt(dt,f(...A(Pt*I/2,Mt+(st-Mt)*rt/4)));return dt-U},pt=[{name:"\u7075\u5B98\u6BBF",hall:8,court:3.75,doc:3.7,h:6,rise:2.4,wing:2.6},{name:"\u5929\u738B\u6BBF",hall:9.5,court:4.5,doc:5.2,h:6.4,rise:2.85,wing:2.6},{name:"\u5927\u96C4\u5B9D\u6BBF",hall:11.5,court:7.5,doc:6.4,h:8,rise:3.45,wing:3},{name:"\u85CF\u7ECF\u697C",hall:14,court:0,doc:9.1,h:10.5,rise:4.2}],qt=f(...A(0,N+6))-U,Yt=N,wt=-1e9;for(let Mt of pt){Mt.front=Yt,Mt.hallBack=Yt-Mt.hall*W,Mt.back=Mt.hallBack-Mt.court*W,Yt=Mt.back,Mt.y=Math.max(qt+Mt.doc,Bt(Mt.back,Mt.front,Math.max)+.3,wt),wt=Mt.y;let st=Bt(Mt.back,Mt.front,Math.min)-1.2;xn(gt,-I,I,st,Mt.y,Mt.back,Mt.front,"#b9b7a4")}let B=.8;for(let[Mt,st]of pt.entries()){let vt=st.hallBack,dt=st.front,rt=(vt+dt)/2,Pt=(dt-vt)/2,Ce=st.y+st.h,Ut=Ce+st.rise,ue=Ce-st.rise*B/Pt,Lt=Math.hypot(Pt+B,Ut-ue);xn(Q,-I,I,st.y,Ce,vt,dt,J);for(let $ of[-1,1])Q.tri([$*I,Ce,vt],[$*I,Ce,dt],[$*I,Ut,rt],J,[[0,0],[Pt/4,0],[Pt/8,st.rise/8]]);ct.quad([-I,ue,dt+B],[I,ue,dt+B],[I,Ut,rt],[-I,Ut,rt],X,[[-I/6,0],[I/6,0],[I/6,Lt/6],[-I/6,Lt/6]]),ct.quad([I,ue,vt-B],[-I,ue,vt-B],[-I,Ut,rt],[I,Ut,rt],X,[[I/6,0],[-I/6,0],[-I/6,Lt/6],[I/6,Lt/6]]),xn(gt,-I,I,Ut-.12,Ut+.32,rt-.22,rt+.22,j);let Wt=st.hall>9?5:3,ve=Wt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let $ of[-1,1])for(let Rt=0;Rt<Wt;Rt++){let Tt=vt+(dt-vt)*Rt/Wt,zt=vt+(dt-vt)*(Rt+1)/Wt,et=Ce+(st.rise+.95)*ve[Rt]+.3,Vt=$*I-$*.36,de=$*I+$*.06,ne=$*I-$*.48,Ue=$*I+$*.18;xn(Q,Math.min(Vt,de),Math.max(Vt,de),Ce,et,Tt,zt,J),xn(gt,Math.min(ne,Ue),Math.max(ne,Ue),et,et+.2,Tt-.06,zt+.06,k)}let Se=dt+.06;if(Mt===0){for(let $ of[-I*.46,0,I*.46]){let Rt=$?2.6:3.3,Tt=$?3.7:4.5,zt=new Fr;zt.moveTo(-Rt/2,0),zt.lineTo(Rt/2,0),zt.lineTo(Rt/2,Tt-Rt/2),zt.absarc(0,Tt-Rt/2,Rt/2,0,Math.PI,!1),zt.lineTo(-Rt/2,0);let et=new Je(new Vl(zt,14),St);et.position.set($,st.y+.02,Se),H.add(et)}xn(gt,-2.2,2.2,st.y+4.9,st.y+5.7,Se,Se+.12,"#2b2622");for(let $ of[-I*.7,-I*.23,I*.23,I*.7]){let Rt=new Je(new Ii(.42,10,7),he);Rt.position.set($,Ce-.75,dt+.55),Rt.scale.y=1.22,H.add(Rt)}}else if(Mt===1){xn(gt,-1.8,1.8,st.y,st.y+3.4,Se-.02,Se+.06,"#3a2a1f");for(let $ of[-1,1])xn(gt,$*5.2-1.1,$*5.2+1.1,st.y+1.4,st.y+3.2,Se-.02,Se+.05,"#3a3029")}else if(Mt===2){for(let Rt=0;Rt<=5;Rt++){let Tt=-I+1.2+Rt*(2*I-2.4)/5;$e(H,Tt,st.y,dt+.42,.2,st.h-.1,he)}for(let Rt=0;Rt<5;Rt++){let Tt=-I+1.2+(Rt+.5)*(2*I-2.4)/5,zt=(2*I-2.4)/5-.5;xn(gt,Tt-zt/2,Tt+zt/2,st.y+.2,st.y+st.h*.72,Se-.02,Se+.05,"#8a3a2a");for(let et=1;et<4;et++)xn(gt,Tt-zt/2,Tt+zt/2,st.y+.2+et*st.h*.18-.04,st.y+.2+et*st.h*.18+.04,Se,Se+.08,"#4a2a20")}xn(gt,-2,2,Ce-1.3,Ce-.5,Se+.05,Se+.14,"#2b2622")}else{for(let $ of[dt+.05,vt-.05])for(let Rt=0;Rt<3;Rt++)for(let Tt=0;Tt<5;Tt++){let zt=-I+(Tt+.5)*2*I/5,et=st.y+.9+Rt*3.3;xn(gt,zt-.85,zt+.85,et,et+1.7,$-.03,$+.03,"#3a2a1f"),xn(gt,zt-.04,zt+.04,et,et+1.7,$-.05,$+.05,"#5a4633")}for(let $=1;$<3;$++)xn(gt,-I,I,st.y+$*3.3+.2,st.y+$*3.3+.38,dt,dt+.45,"#5a4633")}if(st.court>0){let $=st.back,Rt=st.hallBack,Tt=st.wing;for(let ne of[-1,1]){let Ue=ne*I,Qe=ne*(I-Tt),sn=Mt===2?3.2:3.6,cr=st.y+sn+1.1,Ds=st.y+sn-.1;xn(Q,Math.min(Ue,Qe),Math.max(Ue,Qe),st.y,st.y+sn,$+.02,Rt-.02,J),xn(Q,Math.min(Ue,Ue-ne*.3),Math.max(Ue,Ue-ne*.3),st.y+sn,cr,$+.02,Rt-.02,J),ct.quad([Ue,cr,$],[Ue,cr,Rt],[Qe-ne*.6,Ds,Rt],[Qe-ne*.6,Ds,$],X,[[$/6,0],[Rt/6,0],[Rt/6,(Tt+.6)/6],[$/6,(Tt+.6)/6]]);let Vn=Qe-ne*.05;if(Mt===2)for(let qn=0;qn<4;qn++){let Tn=$+(Rt-$)*(qn+.5)/4;xn(gt,Math.min(Vn,Vn-ne*.18),Math.max(Vn,Vn-ne*.18),st.y+.3,st.y+2.3,Tn-.55,Tn+.55,"#77736a")}else for(let qn=0;qn<2;qn++){let Tn=$+(Rt-$)*(qn+.5)/2;xn(gt,Math.min(Vn,Vn-ne*.06),Math.max(Vn,Vn-ne*.06),st.y+1,st.y+2.6,Tn-.7,Tn+.7,"#3a3029")}}let zt=pt[Mt+1],et=zt.y-st.y,Vt=Math.max(1,Math.ceil(et/.18)),de=Math.min(.32,(Rt-$)*.7/Vt);for(let ne=0;ne<Vt;ne++)xn(gt,-3,3,st.y-.05,zt.y-ne*et/Vt,$+ne*de,$+(ne+1)*de,"#c2bfb0")}}{let Mt=pt[0],st=f(...A(0,N+3))-U,vt=Mt.y-st;if(vt>.25){let dt=Math.ceil(vt/.17),rt=.33;for(let Pt=0;Pt<dt;Pt++)xn(gt,-4.5,4.5,Math.min(st,qt)-1,Mt.y-(Pt+1)*vt/dt,N+Pt*rt,N+(Pt+1)*rt,"#c2bfb0");for(let Pt of[-1,1])xn(gt,Pt*5.4-.5,Pt*5.4+.5,st,st+.7,N+dt*rt-1.1,N+dt*rt-.1,"#9f9d92"),xn(gt,Pt*5.4-.35,Pt*5.4+.35,st+.7,st+1.8,N+dt*rt-.95,N+dt*rt-.25,"#9f9d92")}}Q.mesh(ft("#ffffff",{vertexColors:!0,map:Ne,side:pn}),H),ct.mesh(ft("#ffffff",{vertexColors:!0,map:It,side:pn}),H),gt.mesh(ft("#ffffff",{vertexColors:!0,side:pn}),H),Er.set("\u5316\u57CE\u5BFA",U+pt[2].y+pt[2].h+pt[2].rise);let at=e.places.find(Mt=>Mt.n==="\u5316\u57CE\u5BFA");at&&(at.modelNote="\u6A21\u578B\u6309 OpenStreetMap \u5B9E\u6D4B\u5360\u5730\uFF08\u7EA6 59 \xD7 20 \u7C73\uFF0C\u8F74\u7EBF\u671D\u5411\u653E\u751F\u6C60\uFF09\u590D\u539F\u56DB\u8FDB\u9662\u843D\uFF1A\u7075\u5B98\u6BBF\u3001\u5929\u738B\u6BBF\u3001\u5927\u96C4\u5B9D\u6BBF\u3001\u85CF\u7ECF\u697C\uFF0C\u8FDB\u6DF1\u6309\u5B98\u65B9\u89C4\u5212\u6BD4\u4F8B\u7F29\u653E\uFF0C\u53F0\u57FA\u9010\u8FDB\u5347\u9AD8 3.7 / 1.5 / \u7EA6 1.2 / 2.7 \u7C73\uFF1B\u7B2C\u4E09\u3001\u56DB\u8FDB\u4E4B\u95F4\u4E3A\u7891\u5ECA\u9662\u3002\u5355\u4F53\u7ACB\u9762\u4E0E\u7EC6\u90E8\u4E3A\u8FD1\u4F3C\u3002")}}{let l=e.buildings.find(v=>v.id===Rs),g=e.places.find(v=>v.n==="\u8089\u8EAB\u5B9D\u6BBF");if(l&&g){let[v,S]=l.rectCenter,{rot:A,wp:I}=fo(v,S,-l.axis[0],-l.axis[1]),N=l.depth,W=l.width,H=fs(v,S,"\u8089\u8EAB\u5B9D\u6BBF");H.rotation.y=A;let U=H.position.y,J=ft("#55606a",{roughness:.7,metalness:.25}),X=-1e9,k=1e9;for(let Yt=-2;Yt<=2;Yt++)for(let wt=-2;wt<=2;wt++){let B=f(...I(Yt*N/4,wt*W/4));X=Math.max(X,B),k=Math.min(k,B)}let j=X-U+.9,Q=N-3.6,ct=W-3.6;ye(H,0,k-U-1,0,N+1.2,j-(k-U-1),W+1.2,D),ye(H,0,j,0,Q,6.2,ct,he),fi(H,0,j+6.2,0,N+1.2,W+1.2,2.4,J,{hip:!0,upturn:!0}),ye(H,0,j+6.2,0,Q*.72,4.6,ct*.72,he),fi(H,0,j+10.8,0,Q*.72+2.6,ct*.72+2.6,3.6,J,{hip:!0,upturn:!0});let gt=[...Array(6)].map((Yt,wt)=>-(N/2-.45)+wt*(N-.9)/5),Bt=[1,2,3,4].map(Yt=>-(W/2-.45)+Yt*(W-.9)/5);for(let Yt of[-1,1]){for(let wt of gt)$e(H,wt,j,Yt*(W/2-.45),.22,6.2,D);for(let wt of Bt)$e(H,Yt*(N/2-.45),j,wt,.22,6.2,D)}for(let Yt of[-Q/3,0,Q/3])ye(H,Yt,j+.1,ct/2+.02,Q/3-.5,4.3,.1,St);ye(H,0,j+4.8,ct/2+.08,2.6,.8,.12,le);let pt=f(...I(0,W/2+2.5))-U,qt=j-pt;if(qt>.2){let Yt=Math.ceil(qt/.17);for(let wt=0;wt<Yt;wt++)ye(H,0,pt-.6,W/2+.6+wt*.32+.16,6,j-(wt+1)*qt/Yt-(pt-.6),.32,D)}Er.set("\u8089\u8EAB\u5B9D\u6BBF",U+j+14.4),g.modelNote="\u6309\u5B98\u65B9\u63CF\u8FF0\u590D\u539F\u5317\u5411\u5165\u53E3\u3001\u7EA2\u5899\u3001\u6DF1\u8272\u94C1\u74E6\u91CD\u6A90\u6B47\u5C71\u3001\u7EA6 15 \u7C73\u6BBF\u9AD8\u4E0E 20 \u6839\u5916\u56F4\u77F3\u67F1\uFF1B\u4E3B\u6BBF\u843D\u5728\u5730\u56FE\u70B9\u4F4D\u5904\u7684\u5F71\u50CF\u8BC6\u522B\u8F6E\u5ED3\u4E0A\uFF0C\u4E24\u4FA7\u9EC4\u5899\u914D\u6BBF\u6309\u5404\u81EA\u8F6E\u5ED3\u5EFA\u6A21\u3002\u6BBF\u4F53\u6BD4\u4F8B\u4E0E\u53F0\u9636\u4E3A\u8FD1\u4F3C\u3002"}}function di(l,g,v,{repeat:S=!1}={}){let A=document.createElement("canvas");A.width=l,A.height=g,v(A.getContext("2d"),l,g);let I=new is(A);return I.colorSpace=Fn,I.anisotropy=8,S&&(I.wrapS=I.wrapT=ao),I}function Ps(l,g,v,S,A,I,N,{back:W=!1,emissive:H=0}={}){let U=new Je(new ns(A,I),_e({map:N,roughness:.6,emissive:H?"#ffffff":"#000000",emissiveMap:H?N:null,emissiveIntensity:H}));return U.position.set(g,v+I/2,S),W&&(U.rotation.y=Math.PI),l.add(U),U}let uh='"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';function Zd(l,g){let v=ai((l+n/2)/n*(r-1),0,r-1.001),S=ai((g+s/2)/s*(r-1),0,r-1.001),A=v|0,I=S|0,N=v-A,W=S-I,H=c[I*r+A],U=c[I*r+A+1],J=c[(I+1)*r+A],X=c[(I+1)*r+A+1];return N+W<=1?H+N*(U-H)+W*(J-H):X+(1-N)*(J-X)+(1-W)*(U-X)}function li(l,g){let v=Zd(l,g);return _?_.height(l,g,v):v}function Jd(l,g,v,S,A=3.5,I=[]){let N=Qs.triangulateShape(g.map(U=>new xe(U[0],U[1])),I.map(U=>U.map(J=>new xe(J[0],J[1])))),W=g.concat(...I),H=(U,J,X)=>{if(Math.max(Math.hypot(U[0]-J[0],U[1]-J[1]),Math.hypot(J[0]-X[0],J[1]-X[1]),Math.hypot(X[0]-U[0],X[1]-U[1]))>A){let j=(Bt,pt)=>[(Bt[0]+pt[0])/2,(Bt[1]+pt[1])/2],Q=j(U,J),ct=j(J,X),gt=j(X,U);H(U,Q,gt),H(Q,J,ct),H(gt,ct,X),H(Q,ct,gt);return}(J[1]-U[1])*(X[0]-U[0])-(J[0]-U[0])*(X[1]-U[1])<0&&([J,X]=[X,J]),l.tri([U[0],li(...U)+v,U[1]],[J[0],li(...J)+v,J[1]],[X[0],li(...X)+v,X[1]],S)};for(let[U,J,X]of N)H(W[U],W[J],W[X])}function jd(l){let g=0;return l.forEach((v,S)=>{let A=l[(S+1)%l.length];g+=v[0]*A[1]-A[0]*v[1]}),g>0?1:-1}function Kd(l,g,{h:v=.3,w:S=.35,co:A="#a39e91"}={}){let I=jd(g);for(let N=0;N<g.length;N++){let W=g[N],H=g[(N+1)%g.length],U=Math.hypot(H[0]-W[0],H[1]-W[1]);if(U<.05)continue;let J=Math.ceil(U/2.5),X=-I*(H[1]-W[1])/U*S,k=I*(H[0]-W[0])/U*S;for(let j=0;j<J;j++){let Q=[W[0]+(H[0]-W[0])*j/J,W[1]+(H[1]-W[1])*j/J],ct=[W[0]+(H[0]-W[0])*(j+1)/J,W[1]+(H[1]-W[1])*(j+1)/J],gt=li(...Q),Bt=li(...ct),pt=[Q[0]+X,Q[1]+k],qt=[ct[0]+X,ct[1]+k],Yt=li(...pt),wt=li(...qt);l.quad([Q[0],gt-.25,Q[1]],[ct[0],Bt-.25,ct[1]],[ct[0],Bt+v,ct[1]],[Q[0],gt+v,Q[1]],A),l.quad([Q[0],gt+v,Q[1]],[ct[0],Bt+v,ct[1]],[qt[0],wt+v,qt[1]],[pt[0],Yt+v,pt[1]],A),l.quad([pt[0],Yt+v,pt[1]],[qt[0],wt+v,qt[1]],[qt[0],wt+.08,qt[1]],[pt[0],Yt+.08,pt[1]],A)}}}{let l=e.areas.filter(v=>v.kind==="plaza"),g=e.areas.find(v=>v.id==="r4-plaza-lawn");if(l.length){let v=di(512,512,(U,J)=>{let X=Ui(311),k=64;U.fillStyle="#7f7a70",U.fillRect(0,0,J,J);for(let j=0;j<16;j++)for(let Q=-1;Q<9;Q++){let ct=X(),gt=Q*k+j%2*k/2,Bt=j*k/2,pt=((Math.floor((gt+k/4)/256)+Math.floor(Bt/256))%2+2)%2,qt=pt?[172,166,153]:[188,182,168];U.fillStyle=`rgb(${qt[0]+ct*18|0},${qt[1]+ct*16|0},${qt[2]+ct*14|0})`,U.fillRect(gt+1.5,Bt+1.5,k-3,k/2-3)}U.fillStyle="#857f73",U.fillRect(0,0,J,32),U.fillRect(0,0,32,J),U.fillStyle="#c9c2b0",U.fillRect(0,32,J,5),U.fillRect(32,0,5,J),U.fillRect(0,0,J,3),U.fillRect(0,0,3,J);for(let j=0;j<12e3;j++)U.fillStyle=`rgba(${X()<.5?"255,255,255":"40,40,36"},${X()*.1})`,U.fillRect(X()*J,X()*J,1.5,1.5)},{repeat:!0}),S=new Jt,A=new Jt,I=(U,J)=>{let X=!1;for(let k=0,j=J.length-1;k<J.length;j=k++){let Q=J[k],ct=J[j];Q[1]>U[1]!=ct[1]>U[1]&&U[0]<(ct[0]-Q[0])*(U[1]-Q[1])/(ct[1]-Q[1])+Q[0]&&(X=!X)}return X};for(let U of l)Jd(S,U.ring,.16,"#ffffff",3.5,g&&g.ring.every(J=>I(J,U.ring))?[g.ring]:[]),Kd(A,U.ring);let N=S.mesh(ft("#ffffff",{map:v,roughness:.93}),At);if(N.castShadow=!1,g){let U=di(256,256,(B,at)=>{let Mt=Ui(77);B.fillStyle="#6f8b4f",B.fillRect(0,0,at,at);for(let st=0;st<6e3;st++)B.fillStyle=`rgba(${Mt()<.5?"150,180,100":"50,80,40"},${.25*Mt()})`,B.fillRect(Mt()*at,Mt()*at,1,2+Mt()*3)},{repeat:!0}),J=new Jt;Jd(J,g.ring,.24,"#ffffff",1.5);let X=J.mesh(ft("#ffffff",{map:U,roughness:1}),At);X.castShadow=!1,Kd(A,g.ring,{h:.4,w:.3,co:"#b3ad9f"});let k=g.ring,j=[k.reduce((B,at)=>B+at[0],0)/k.length,k.reduce((B,at)=>B+at[1],0)/k.length],Q=[k[1][0]-k[0][0],k[1][1]-k[0][1]],ct=[k[2][0]-k[1][0],k[2][1]-k[1][1]],gt=Math.hypot(...Q),Bt=Math.hypot(...ct),pt=[Q[0]/gt,Q[1]/gt],qt=[ct[0]/Bt,ct[1]/Bt],Yt=[];for(let B=0;B<=128;B++){let at=B/128*Math.PI*2;Yt.push([j[0]+pt[0]*Math.cos(at)*gt*.36+qt[0]*Math.sin(at)*Bt*.4,j[1]+pt[1]*Math.cos(at)*gt*.36+qt[1]*Math.sin(at)*Bt*.4])}let wt=new Jt;for(let B=1;B<Yt.length;B++){let at=Yt[B-1],Mt=Yt[B],st=Math.hypot(Mt[0]-at[0],Mt[1]-at[1]),vt=-(Mt[1]-at[1])/st*.8,dt=(Mt[0]-at[0])/st*.8;wt.quad([at[0]-vt,li(at[0]-vt,at[1]-dt)+.45,at[1]-dt],[Mt[0]-vt,li(Mt[0]-vt,Mt[1]-dt)+.45,Mt[1]-dt],[Mt[0]+vt,li(Mt[0]+vt,Mt[1]+dt)+.45,Mt[1]+dt],[at[0]+vt,li(at[0]+vt,at[1]+dt)+.45,at[1]+dt],"#c9c3b2")}wt.mesh(ft("#ffffff",{vertexColors:!0,roughness:.95,side:pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),At)}A.mesh(ft("#ffffff",{vertexColors:!0,roughness:.9,side:pn}),At);let W=[];for(let U of l){let J=jd(U.ring),X=8;for(let k=0;k<U.ring.length;k++){let j=U.ring[k],Q=U.ring[(k+1)%U.ring.length],ct=Math.hypot(Q[0]-j[0],Q[1]-j[1]);if(ct<.05)continue;let gt=-J*(Q[1]-j[1])/ct,Bt=J*(Q[0]-j[0])/ct;for(let pt=X;pt<ct;pt+=16){let qt=j[0]+(Q[0]-j[0])*pt/ct+gt*1.2,Yt=j[1]+(Q[1]-j[1])*pt/ct+Bt*1.2;W.push([qt,li(qt,Yt)+.16,Yt])}X=((X-ct)%16+16)%16}}if(W.length){let U=new yi,J=new Or(new Xi(.07,.11,4.2,6),ft("#34383a",{roughness:.5,metalness:.4}),W.length),X=new Or(new Mi(.46,.62,.46),_e({color:"#f3e2b8",emissive:"#ffcf7a",emissiveIntensity:.45,roughness:.5}),W.length),k=new Or(new co(.42,.34,4),ft("#2f3333"),W.length);W.forEach((j,Q)=>{U.rotation.set(0,Math.PI/4,0),U.position.set(j[0],j[1]+2.1,j[2]),U.updateMatrix(),J.setMatrixAt(Q,U.matrix),U.position.set(j[0],j[1]+4.45,j[2]),U.updateMatrix(),X.setMatrixAt(Q,U.matrix),U.position.set(j[0],j[1]+4.93,j[2]),U.updateMatrix(),k.setMatrixAt(Q,U.matrix)});for(let j of[J,X,k])j.castShadow=!0,se.add(j)}let H=e.places.find(U=>U.n==="\u795E\u5149\u5CAD\u5E7F\u573A");H&&(Er.set(H.n,f(H.x,H.z)+3),H.modelNote="\u5E7F\u573A\u94FA\u88C5\u3001\u8DEF\u7F18\u3001\u706F\u67F1\u4E0E\u897F\u5317\u89D2\u8349\u576A\u6309\u536B\u661F\u5F71\u50CF\u793A\u610F\u590D\u539F\uFF1B\u94FA\u5730\u7EB9\u6837\u4E0E\u706F\u5177\u6837\u5F0F\u4E3A\u793A\u610F\u3002")}}for(let l of e.roads){if(l.model!=="stair")continue;let[g,v]=l.pts,S=Math.hypot(v[0]-g[0],v[1]-g[1]),A=l.width/2,I=.4,N=A-I,{rot:W,wp:H}=fo(g[0],g[1],(v[0]-g[0])/S,(v[1]-g[1])/S),U=fs(g[0],g[1],"\u4E09\u89D2\u6D32\u8F66\u7AD9");U.rotation.y=W;let J=U.position.y,X=(at,Mt)=>{let[st,vt]=H(at,Mt);return Math.max(f(st,vt),li(st,vt))},k=.25,j=Math.ceil(S/k),Q=[];for(let at=0;at<=j;at++){let Mt=-1e9;for(let st=-A;st<=A+.01;st+=A/3)Mt=Math.max(Mt,X(st,Math.min(S,at*k)));Q.push(Mt+.06)}for(let at=j-1;at>=0;at--)Q[at]=Math.max(Q[at],Q[at+1]);let ct=Q[0],gt=Q[j],Bt=Math.max(1,Math.round((ct-gt)/.15)),pt=(ct-gt)/Bt,qt=ft("#bdb8aa",{roughness:.85}),Yt=ft("#9d998b",{roughness:.9}),wt=ft("#d2cdc0",{roughness:.8});for(let at=0,Mt=0,st=0;at<Bt&&st<S;at++){let vt=ct-at*pt;for(;Mt<j&&Q[Mt]>vt-pt+1e-6;)Mt++;let dt=Math.min(S,Math.max(st+.28,Mt*k)),rt=(st+dt)/2,Pt=1e9;for(let ue of[st,rt,dt])for(let Lt of[-A,0,A])Pt=Math.min(Pt,X(Lt,ue));let Ce=Pt-.8-J,Ut=vt-J;ye(U,0,Ce,rt,2*N,Ut-Ce,dt-st,qt);for(let ue of[-1,1])ye(U,ue*(N+I/2),Ce,rt,I,Ut+.85-Ce,dt-st,Yt),ye(U,ue*(N+I/2),Ut+.85,rt,I+.1,.1,dt-st,wt);st=dt}let B=e.places.find(at=>at.n==="\u4E09\u89D2\u6D32\u8F66\u7AD9");B&&(B.modelNote="\u8F66\u7AD9\u65C1\u4E0B\u5230\u795E\u5149\u5CAD\u5E7F\u573A\u7684\u53F0\u9636\u6309\u7528\u6237\u8BF4\u660E\u793A\u610F\u590D\u539F\uFF1A\u9AD8\u5DEE\u7EA6 12 \u7C73\uFF08\u5E7F\u573A\u5730\u9762\u5DF2\u6309\u6B64\u4FEE\u6B63\uFF09\uFF1B\u53F0\u9636\u5BBD\u5EA6\u3001\u7EA7\u6570\u548C\u8E0F\u6B65\u5C3A\u5BF8\u4E3A\u4F30\u8BA1\u3002")}{let l=e.buildings.find(v=>v.osmId===609909704),g=e.places.find(v=>v.n==="\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");if(l){let[v,S]=l.rectCenter,A=-l.axis[1],I=l.axis[0];f(v+A*6,S+I*6)>f(v-A*6,S-I*6)&&(A=-A,I=-I);let{rot:N,wp:W}=fo(v,S,A,I),H=fs(v,S,g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");H.rotation.y=N;let U=H.position.y,J=l.width,X=l.depth,k=-1e9,j=1e9;for(let $=-3;$<=3;$++){k=Math.max(k,f(...W($*J/6,-X/2)),f(...W($*J/6,0)));for(let Rt of[-X/2,0,X/2,X/2+4])j=Math.min(j,f(...W($*J/6,Rt)))}let Q=f(...W(0,X/2+3))-U,ct=Math.max(k-U+.25,Q+1.2),gt=j-U-1.2,Bt=ft("#b3312a",{roughness:.7}),pt=ft("#dcd9cf",{roughness:.6}),qt=ft("#5d6a74",{roughness:.8}),Yt=ft("#2a6184",{roughness:.7}),wt=new Rn;wt.position.y=ct,H.add(wt),ye(H,0,gt,(-X/2+2.8)/2,J-.2,ct-gt,2.8+X/2,D);{let $=ct-Q,Rt=Math.max(1,Math.ceil($/.16)),Tt=new Jt;for(let zt=0;zt<Rt;zt++){let et=ct-(zt+1)*$/Rt,Vt=2.8+zt*.32;ye(H,0,gt,Vt+.16,17,et-gt,.32,pt);for(let de of[-1,1]){let ne=de*8.72;Tt.quad([ne-.14*de,et,Vt],[ne-.14*de,et,Vt+.32],[ne-.14*de,et+.9,Vt+.32],[ne-.14*de,et+.9,Vt],"#e2dfd6"),Tt.quad([ne+.14*de,et,Vt],[ne+.14*de,et,Vt+.32],[ne+.14*de,et+.9,Vt+.32],[ne+.14*de,et+.9,Vt],"#d6d3c9"),Tt.quad([ne-.14,et+.9,Vt],[ne+.14,et+.9,Vt],[ne+.14,et+.9,Vt+.32],[ne-.14,et+.9,Vt+.32],"#eeebe3"),zt%3===0&&ye(H,ne,et,Vt+.16,.3,1.15,.3,pt)}}Tt.mesh(ft("#ffffff",{vertexColors:!0,roughness:.6,side:pn}),H)}let B=10.7,at=9,Mt=new Fr,st=($,Rt,Tt)=>{Mt.lineTo($-Rt,0),Mt.lineTo($-Rt,Tt),Mt.absarc($,Tt,Rt,Math.PI,0,!0),Mt.lineTo($+Rt,0)};Mt.moveTo(-B,0),st(-6.8,1.9,3.9),st(0,2.7,5.2),st(6.8,1.9,3.9),Mt.lineTo(B,0),Mt.lineTo(B,at),Mt.lineTo(-B,at),Mt.lineTo(-B,0);let vt=new Je(new Hl(Mt,{depth:1.5,bevelEnabled:!1,curveSegments:18}),Bt);vt.position.z=-.2,vt.castShadow=vt.receiveShadow=!0,wt.add(vt);for(let[$,Rt,Tt]of[[-6.8,1.9,3.9],[0,2.7,5.2],[6.8,1.9,3.9]]){let zt=new Fr;zt.moveTo($-Rt-.32,0),zt.lineTo($-Rt-.32,Tt),zt.absarc($,Tt,Rt+.32,Math.PI,0,!0),zt.lineTo($+Rt+.32,0),zt.lineTo($+Rt,0),zt.lineTo($+Rt,Tt),zt.absarc($,Tt,Rt,0,Math.PI,!1),zt.lineTo($-Rt,0),zt.lineTo($-Rt-.32,0);let et=new Je(new Hl(zt,{depth:.06,bevelEnabled:!1,curveSegments:18}),ft("#e4ddca",{roughness:.6}));et.position.z=1.3,wt.add(et)}for(let $ of[-9.7,-3.8,3.8,9.7])ye(wt,$,0,.55,$*$>40?2.3:2.5,.7,1.8,pt);let dt=$=>di(128,700,(Rt,Tt,zt)=>{Rt.fillStyle="#a52a22",Rt.fillRect(0,0,Tt,zt),Rt.strokeStyle="#d9b04a",Rt.lineWidth=5,Rt.strokeRect(8,8,Tt-16,zt-16),Rt.fillStyle="#f0c85a",Rt.font=`700 70px ${uh}`,Rt.textAlign="center",Rt.textBaseline="middle",[...$].forEach((et,Vt)=>Rt.fillText(et,Tt/2,50+Vt*(zt-100)/($.length-1)))});Ps(wt,-3.8,2.95,1.33,1.05,5.85,dt("\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B")),Ps(wt,3.8,2.95,1.33,1.05,5.85,dt("\u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0"));let rt=di(2048,160,($,Rt,Tt)=>{$.fillStyle="#1f4f78",$.fillRect(0,0,Rt,Tt),$.fillStyle="#2f8466",$.fillRect(0,0,Rt,26),$.fillRect(0,Tt-26,Rt,26),$.fillStyle="#d8ad45",$.fillRect(0,26,Rt,5),$.fillRect(0,Tt-31,Rt,5);let zt=Ui(5);for(let et=40;et<Rt;et+=170){$.strokeStyle="#e8e4d6",$.lineWidth=4,$.beginPath(),$.arc(et,Tt/2,34,0,Math.PI*2),$.stroke(),$.fillStyle="#3a7fb0",$.beginPath(),$.arc(et,Tt/2,26,0,Math.PI*2),$.fill(),$.fillStyle="#d8ad45",$.beginPath(),$.arc(et,Tt/2,9,0,Math.PI*2),$.fill(),$.strokeStyle="#d8ad45",$.lineWidth=5,$.beginPath(),$.moveTo(et+48,Tt/2);for(let Vt=0;Vt<6;Vt++)$.quadraticCurveTo(et+58+Vt*14,Tt/2+(Vt%2?-22:22)*(.6+zt()*.4),et+66+Vt*14,Tt/2);$.stroke()}for(let et=0;et<Rt;et+=18)$.fillStyle=et%36?"#f4f1e6":"#c44b3a",$.fillRect(et,8,10,10),$.fillRect(et,Tt-18,10,10)});ye(wt,0,at,.55,2*B+.5,1.75,1.75,Yt),Ps(wt,0,at,1.43,2*B+.5,1.75,rt),Ps(wt,0,at,-.33,2*B+.5,1.75,rt,{back:!0});let Pt=di(840,250,($,Rt,Tt)=>{$.fillStyle="#b8862f",$.fillRect(0,0,Rt,Tt),$.fillStyle="#e3bf62",$.fillRect(10,10,Rt-20,Tt-20),$.fillStyle="#161412",$.fillRect(34,34,Rt-68,Tt-68),$.fillStyle="#e6c25e",$.font=`700 132px ${uh}`,$.textAlign="center",$.textBaseline="middle",["\u76E1","\u7121","\u9858","\u884C"].forEach((zt,et)=>$.fillText(zt,Rt*(.2+.2*et),Tt/2+4))});Ps(wt,0,at+.15,1.5,4.2,1.25,Pt,{emissive:.12});let Ce=di(512,160,($,Rt,Tt)=>{$.fillStyle="#2c6a52",$.fillRect(0,0,Rt,Tt);for(let zt=0;zt<Rt;zt+=64)$.fillStyle="#1f4f78",$.fillRect(zt+6,20,52,70),$.fillStyle="#d8ad45",$.fillRect(zt+26,10,12,90),$.fillStyle="#8a2f25",$.fillRect(zt+4,100,56,40);$.fillStyle="#d8ad45",$.fillRect(0,0,Rt,6),$.fillRect(0,Tt-6,Rt,6)});ye(wt,0,at+1.75,.55,6.8,2.55,1.3,Yt),Ps(wt,0,at+1.75,1.21,6.8,2.55,Ce),Ps(wt,0,at+1.75,-.11,6.8,2.55,Ce,{back:!0});let Ut=di(180,320,($,Rt,Tt)=>{$.fillStyle="#c79a3c",$.fillRect(0,0,Rt,Tt),$.fillStyle="#1a1715",$.fillRect(22,34,Rt-44,Tt-68),$.fillStyle="#e6c25e",$.font=`700 92px ${uh}`,$.textAlign="center",$.textBaseline="middle",$.fillText("\u5C71",Rt/2,Tt*.33),$.fillText("\u9580",Rt/2,Tt*.68)});Ps(wt,0,at+1.95,1.25,.8,1.45,Ut,{emissive:.12});for(let $ of[-1,1])ye(wt,$*6.8,at+1.75,.55,4.8,1.05,1.1,Yt),Ps(wt,$*6.8,at+1.75,1.11,4.8,1.05,Ce);fi(wt,0,at+4.3,.55,9.4,4.8,2.3,qt,{hip:!0,upturn:!0});for(let $ of[-1,1])fi(wt,$*6.8,at+2.8,.55,6.4,4.2,1.8,qt,{hip:!0,upturn:!0}),fi(wt,$*10.4,at+1.7,.55,3.6,3.8,1.5,qt,{hip:!0,upturn:!0});{let $=at+4.3+2.3,Rt=ft("#3d4a44",{roughness:.6,metalness:.2}),Tt=new Je(new Ii(.26,12,10),le);Tt.position.set(0,$+.55,.55),wt.add(Tt),$e(wt,0,$,.55,.08,.35,le);for(let zt of[-1,1]){let et=[];for(let Ue=0;Ue<=12;Ue++){let Qe=Ue/12;et.push(new V(zt*(.45+Qe*2.1),$+.12+Math.sin(Qe*Math.PI*2.2)*.22+(1-Qe)*.25,.55))}let Vt=new Je(new Nu(new Oo(et),32,.09,6),Rt);wt.add(Vt);let de=new Je(new Ii(.16,8,6),Rt);de.position.copy(et[0]),de.position.y+=.12,wt.add(de);let ne=ye(wt,zt*2.78,$-.1,.55,.28,.95,.32,Rt);ne.rotation.z=-zt*.25}}let ue=di(128,128,($,Rt)=>{$.fillStyle="#22201e",$.fillRect(0,0,Rt,Rt);for(let Tt of[32,96])for(let zt of[32,96]){let et=$.createRadialGradient(Tt-5,zt-5,2,Tt,zt,15);et.addColorStop(0,"#77716a"),et.addColorStop(1,"#2a2724"),$.fillStyle=et,$.beginPath(),$.arc(Tt,zt,13,0,Math.PI*2),$.fill()}},{repeat:!0});ue.repeat.set(2,2);let Lt=new Fr,Wt=$=>{let Rt=Math.abs($);return Rt<3.9?6.7+.9*($/3.9)**2:5.3+.9*((Rt-7.15)/3.25)**2};Lt.moveTo(-10.4,0),Lt.lineTo(10.4,0);for(let $=0;$<=80;$++){let Rt=10.4-$*20.8/80;Lt.lineTo(Rt,Wt(Rt))}Lt.lineTo(-10.4,0);let ve=new Je(new Vl(Lt,4),_e({map:ue,roughness:.55,metalness:.35,side:pn}));ve.position.z=-1.15,wt.add(ve);for(let $ of[-1,1]){let Rt=new Je(new ka(.24,.045,6,16),le);Rt.position.set($*.75,3.1,-1.08),wt.add(Rt)}let Se=ft("#cfcbc0",{roughness:.8});for(let $ of[-9.7,-3.8,3.8,9.7]){ye(wt,$,0,2.05,1.15,1.25,1.25,pt);let Rt=new Rn;Rt.position.set($,1.25,2.05),wt.add(Rt),ye(Rt,0,0,-.05,.62,.75,.95,Se);let Tt=new Je(new Ii(.4,10,8),Se);Tt.position.set(0,1.05,.2),Tt.scale.set(1,.95,.85),Rt.add(Tt);let zt=new Je(new Ii(.47,10,8),Se);zt.position.set(0,.95,.05),zt.scale.set(1.05,1,.7),Rt.add(zt);let et=new Je(new Ii(.17,8,6),Se);et.position.set($<0?.22:-.22,.1,.42),Rt.add(et)}for(let $ of[-1,1])ye(wt,$*11.75,0,.1,1.7,4.2,.9,ft("#d6a13a")),ye(wt,$*11.75,4.2,.1,2,.32,1.3,qt);Er.set(g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8",U+ct+17),g&&(g.modelNote="\u95E8\u697C\u6309\u7528\u6237\u63D0\u4F9B\u7684\u5B9E\u666F\u7167\u7247\u590D\u539F\uFF1A\u4E09\u62F1\u7EA2\u8272\u724C\u697C\u3001\u5185\u4FA7\u4E24\u67F1\u91D1\u5B57\u5BF9\u8054\uFF08\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B / \u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0\uFF09\u3001\u5F69\u753B\u989D\u678B\u3001\u4E2D\u533E\u201C\u884C\u9858\u7121\u76E1\u201D\u3001\u4E0A\u90E8\u201C\u5C71\u9580\u201D\u7AD6\u533E\u3001\u4E94\u5EA7\u5C4B\u9876\uFF0C\u62F1\u540E\u4E3A\u9ED1\u8272\u94C1\u9489\u5927\u95E8\uFF0C\u95E8\u524D\u77F3\u72EE\u4E0E\u6C49\u767D\u7389\u680F\u6746\u77F3\u9636\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002")}}{let l=e.buildings.find(S=>S.osmId===609909706),g=e.buildings.find(S=>S.osmId===609909704),v=e.places.find(S=>S.n==="\u8089\u8EAB\u5B9D\u6BBF-\u5730\u85CF\u7985\u5BFA");if(l){let[S,A]=l.rectCenter,I=-l.axis[0],N=-l.axis[1];g&&(g.center[0]-S)*I+(g.center[1]-A)*N<0&&(I=-I,N=-N);let{rot:W,wp:H}=fo(S,A,I,N),U=Math.cos(W),J=Math.sin(W),X=([et,Vt])=>[(et-S)*U-(Vt-A)*J,(et-S)*J+(Vt-A)*U],k=l.ring.map(X),j=k.map(et=>et[0]),Q=(Math.max(...j)-Math.min(...j))/2,ct=(Math.max(...j)+Math.min(...j))/2,gt=k.filter(et=>Math.abs(et[0]-ct)>Q*.6),Bt=Math.max(...gt.map(et=>et[1])),pt=Math.min(...gt.map(et=>et[1])),qt=Math.min(...k.map(et=>et[1])),Yt=k.filter(et=>et[1]<pt-.5),wt=fs(S,A,v?v.n:"\u5730\u85CF\u7985\u5BFA");wt.rotation.y=W;let B=wt.position.y,at=ft("#a8302a",{roughness:.7}),Mt=ft("#5d6a74",{roughness:.8}),st=ft("#d6a23c"),vt=ft("#4a2a22"),dt=[],rt=1e9;for(let et=0;et<=6;et++)for(let Vt=0;Vt<=6;Vt++){let de=f(...H(ct-Q+et*Q/3,pt+(Bt-pt)*Vt/6));dt.push(de),rt=Math.min(rt,de)}dt.sort((et,Vt)=>et-Vt);let Pt=dt[Math.floor(dt.length*.7)]-B+.5,Ce=rt-B-1.2,Ut=2*Q,ue=Bt-pt,Lt=(Bt+pt)/2;ye(wt,ct,Ce,Lt,Ut+1.6,Pt-Ce,ue+1.6,D);{let et=f(...H(ct,Bt+4))-B,Vt=Pt-et;if(Vt>.2){let de=Math.ceil(Vt/.16);for(let ne=0;ne<de;ne++)ye(wt,ct,Ce,Bt+.8+ne*.3+.15,10,Pt-(ne+1)*Vt/de-Ce,.3,D);for(let ne of[-1,1])ye(wt,ct+ne*5.3,Ce,Bt+.8+de*.15,.5,Pt+.9-Ce,de*.3,D)}}let Wt=6.8;ye(wt,ct,Pt,Lt,Ut-4.4,Wt,ue-4.4,st);let ve=di(256,256,(et,Vt)=>{et.fillStyle="#6b2a20",et.fillRect(0,0,Vt,Vt),et.strokeStyle="#3a1a14",et.lineWidth=3;for(let de=8;de<Vt;de+=16)et.beginPath(),et.moveTo(de,0),et.lineTo(de,Vt*.7),et.stroke(),et.beginPath(),et.moveTo(0,de*.7),et.lineTo(Vt,de*.7),et.stroke();et.fillStyle="#5a221a",et.fillRect(0,Vt*.72,Vt,Vt*.28),et.strokeStyle="#c9a24a",et.lineWidth=4,et.strokeRect(4,4,Vt-8,Vt-8)}),Se=7;for(let et=0;et<Se;et++){let Vt=ct-(Ut-4.4)/2+(et+.5)*(Ut-4.4)/Se;Ps(wt,Vt,Pt+.15,Bt-2.2+.03,(Ut-4.4)/Se-.35,Wt*.75,ve)}for(let et=0;et<=8;et++){let Vt=ct-Ut/2+.6+et*(Ut-1.2)/8;$e(wt,Vt,Pt,Bt-.6,.3,Wt,at),$e(wt,Vt,Pt,pt+.6,.3,Wt,at)}for(let et=1;et<7;et++){let Vt=pt+.6+et*(ue-1.2)/7;$e(wt,ct-Ut/2+.6,Pt,Vt,.3,Wt,at),$e(wt,ct+Ut/2-.6,Pt,Vt,.3,Wt,at)}ye(wt,ct,Pt+Wt-.9,Bt-.6,Ut-.6,.9,.5,at),fi(wt,ct,Pt+Wt,Lt,Ut+2.4,ue+2.4,3.1,Mt,{hip:!0,upturn:!0});let $=Ut*.6,Rt=ue*.55,Tt=5.4;ye(wt,ct,Pt+Wt,Lt,$,Tt,Rt,vt);for(let et=0;et<=6;et++)$e(wt,ct-$/2+.3+et*($-.6)/6,Pt+Wt+2.2,Lt+Rt/2+.25,.24,Tt-2.2,at);for(let et=0;et<6;et++){let Vt=ct-$/2+.3+(et+.5)*($-.6)/6;Ps(wt,Vt,Pt+Wt+2.6,Lt+Rt/2+.02,($-.6)/6-.4,2.2,ve)}let zt=di(420,140,(et,Vt,de)=>{et.fillStyle="#c79a3c",et.fillRect(0,0,Vt,de),et.fillStyle="#1a1715",et.fillRect(16,16,Vt-32,de-32),et.strokeStyle="#e6c25e",et.lineWidth=3,et.strokeRect(24,24,Vt-48,de-48)});Ps(wt,ct,Pt+Wt+Tt-1.6,Lt+Rt/2+.35,3.6,1.2,zt),fi(wt,ct,Pt+Wt+Tt,Lt,$+3.4,Rt+3.4,3.8,Mt,{hip:!0,upturn:!0});{let et=Pt+Wt+Tt+3.8,Vt=ft("#3d4a44",{roughness:.6,metalness:.2}),de=Math.max(1,($+3.4)/2-(Rt+3.4)/2*.8);for(let Ue of[-1,1]){let Qe=ye(wt,ct+Ue*de,et-.15,Lt,.35,1.2,.4,Vt);Qe.rotation.z=-Ue*.25}$e(wt,ct,et,Lt,.1,.5,le);let ne=new Je(new Ii(.3,12,10),le);ne.position.set(ct,et+.75,Lt),wt.add(ne)}if(Yt.length){let et=Yt.map(sn=>sn[0]),Vt=Math.max(...et)-Math.min(...et),de=(Math.max(...et)+Math.min(...et))/2,ne=(pt+qt)/2,Ue=pt-qt,Qe=Math.max(...[0,.5,1].map(sn=>f(...H(de,qt+Ue*sn))))-B;ye(wt,de,Math.min(Qe,Pt)-1,ne,Vt,Math.max(Pt,Qe+.3)-Math.min(Qe,Pt)+1+4.6,Ue,st),fi(wt,de,Math.max(Pt,Qe+.3)+4.6,ne,Vt+1.6,Ue+1.6,2,Mt,{hip:!0,upturn:!0})}Er.set(v?v.n:"\u5730\u85CF\u7985\u5BFA",Math.max(Er.get(v?.n)??0,B+Pt+Wt+Tt+5)),v&&(v.modelNote="\u5317\u95E8\u540E\u7684\u5927\u6BBF\u6309\u7528\u6237\u6307\u8BA4\uFF08OSM way 609909706\uFF09\u505A\u6210\u91CD\u6A90\u6B47\u5C71\u6BBF\u5802\uFF1A\u77F3\u53F0\u57FA\u3001\u7EA2\u67F1\u56DE\u5ECA\u3001\u6728\u683C\u95E8\u3001\u9EC4\u5899\u3001\u4E0A\u5C42\u6728\u6784\u3002\u6BBF\u540D\u4E0E\u5C3A\u5BF8\u672A\u89C1\u516C\u5F00\u8D44\u6599\uFF0C\u5F62\u5236\u4E3A\u793A\u610F\uFF1B\u9662\u4E2D\u65B9\u4EAD\u6309\u536B\u661F\u5F71\u50CF\u4E0E\u5B9E\u666F\u7167\u7247\u8865\u51FA\u3002");{let[et,Vt]=[-1807,82],de=fs(et,Vt,v?v.n:"\u5730\u85CF\u7985\u5BFA");de.rotation.y=W,ye(de,0,-1.2,0,7.6,1.6,7.6,D);for(let Qe of[-1,1])for(let sn of[-1,1])$e(de,Qe*2.9,.4,sn*2.9,.22,3.6,at);ye(de,0,3.6,0,6.4,.45,6.4,ft("#2a6184",{roughness:.7})),fi(de,0,4.05,0,8.6,8.6,2.8,Mt,{hip:!0,upturn:!0});let ne=new Je(new Ii(.28,12,10),le);ne.position.set(0,7.2,0),de.add(ne),$e(de,0,6.8,0,.08,.4,le);let Ue=ft("#6a5534",{roughness:.45,metalness:.55});$e(de,0,.4,0,.7,1.1,Ue),fi(de,0,1.5,0,1.7,1.7,.7,Ue,{hip:!0,upturn:!0})}}}let po=null;{let l=e.areas.find(v=>v.id==="r4-juzhilin-site"),g=e.places.find(v=>v.featured);if(l&&g){let gt=function(E,z,Y,bt,Xt,$t=256){return di($t,$t,(re,Ee)=>{let Ke=Ui(E),Xe=[];for(let bn=0;bn<z;bn++)for(let Un=0;Un<z;Un++)Xe.push([(Un+.12+.76*Ke())*Ee/z,(bn+.12+.76*Ke())*Ee/z,ct(Y[Math.floor(Ke()*Y.length)]),.86+.28*Ke()]);let cn=re.createImageData(Ee,Ee),_n=ct(bt);for(let bn=0;bn<Ee;bn++)for(let Un=0;Un<Ee;Un++){let On=1e9,_i=1e9,bs=null;for(let os of Xe){let hr=Math.abs(Un-os[0]),gl=Math.abs(bn-os[1]);hr=Math.min(hr,Ee-hr),gl=Math.min(gl,Ee-gl);let Ec=hr*hr+gl*gl;Ec<On?(_i=On,On=Ec,bs=os):Ec<_i&&(_i=Ec)}let Ss=(bn*Ee+Un)*4,Bs=Math.sqrt(_i)-Math.sqrt(On),$r=(Ke()-.5)*18;if(Bs<Xt)for(let os=0;os<3;os++)cn.data[Ss+os]=_n[os]+$r*.4;else{let os=bs[3]*(Bs<Xt+2.5?.82:1);for(let hr=0;hr<3;hr++)cn.data[Ss+hr]=bs[2][hr]*os+$r}cn.data[Ss+3]=255}re.putImageData(cn,0,0)},{repeat:!0})},Et=function(E,z,Y,bt,Xt,$t,re,Ee=2){if(Y-z<.001||Xt-bt<.001||re-$t<.001)return;let Ke=Y-z,Xe=Xt-bt,cn=re-$t,_n=new Mi(Ke,Xe,cn),bn=_n.attributes.uv,Un=[[cn,Xe,$t,bt],[cn,Xe,$t,bt],[Ke,cn,z,$t],[Ke,cn,z,$t],[Ke,Xe,z,bt],[Ke,Xe,z,bt]];for(let On=0;On<6;On++)for(let _i=0;_i<4;_i++){let bs=On*4+_i;bn.setXY(bs,(bn.getX(bs)*Un[On][0]+Un[On][2])/Ee,(bn.getY(bs)*Un[On][1]+Un[On][3])/Ee)}_n.translate((z+Y)/2,(bt+Xt)/2,-($t+re)/2),Bi(_n,E)},Ei=function(E,z,Y,bt,Xt,$t=[[0,0],[1,0],[1,1],[0,1]]){let re=new Cn,Ee=[z,Y,bt,z,bt,Xt].map($p).flat(),Ke=[0,1,2,0,2,3].map(Xe=>$t[Xe]).flat();re.setAttribute("position",new tn(Ee,3)),re.setAttribute("uv",new tn(Ke,2)),re.computeVertexNormals(),Bi(re,E)},vx=function(E,z,Y,bt,Xt=[[0,0],[1,0],[.5,1]]){let $t=new Cn;$t.setAttribute("position",new tn([z,Y,bt].map($p).flat(),3)),$t.setAttribute("uv",new tn(Xt.flat(),2)),$t.computeVertexNormals(),Bi($t,E)},Tr=function(E,z,Y=1.05){for(let bt=1;bt<E.length;bt++){let Xt=E[bt-1],$t=E[bt],re=z[bt-1],Ee=z[bt];Ei(gc,[Xt[0],re,Xt[1]],[$t[0],Ee,$t[1]],[$t[0],Ee+Y,$t[1]],[Xt[0],re+Y,Xt[1]]);let Ke=new Mi(1,1,1),Xe=$t[0]-Xt[0],cn=$t[1]-Xt[1],_n=Math.hypot(Xe,cn);Ke.scale(_n,.035,.05),Ke.rotateY(Math.atan2(cn,Xe)),Ke.rotateZ(0),Ke.translate((Xt[0]+$t[0])/2,(re+Ee)/2+Y,-(Xt[1]+$t[1])/2),Bi(Ke,la)}},mi=function(E,z,Y,bt=vs){ds(bt,E,z,Y,.3,.42,10,.26),Vi(bt,E,z+.62,Y+.18,.3,.28,.12)},Xs=function(E,z,Y,bt=.45){ds(jn,E,z,Y,.05,.7,6),ds(ss,E,z+.7,Y,bt,.05,16)},qr=function(E,z,Y,bt=.12,Xt=.35,$t=1){Et(ji,E-bt/2,E+bt/2,z,z+Xt,Y-.02,Y+.04*$t)},v=l.frame,S=v.origin,A=v.u,I=[A[1],-A[0]],N=v.length,W=v.depth,H=v.front,U=-9,J=(E,z)=>[S[0]+A[0]*E+I[0]*z,S[1]+A[1]*E+I[1]*z],X=f(...J(3,H))+.25,k=E=>f(...J(E,H))+.25-X,j=(E,z)=>li(...J(E,z))-X;Ai.o.set(S[0],S[1],A[0],A[1]),Ai.s.set(0,N,H,W);let Q=fs(S[0],S[1],g.n);Q.position.y=X,Q.rotation.y=Math.atan2(-I[0],-I[1]);let ct=E=>[parseInt(E.slice(1,3),16),parseInt(E.slice(3,5),16),parseInt(E.slice(5,7),16)],Bt=gt(41,9,["#8e8b84","#7d7a73","#9a968d","#6f6d68","#a8a296"],"#c9c5bb",1.6),pt=gt(57,7,["#a8855f","#94765a","#b99c78","#7f6a55","#c2a784","#8c7b6b"],"#efe9dc",2.4),qt=di(256,256,(E,z)=>{let Y=Ui(9);for(let bt=0;bt<16;bt++){let Xt=Y();E.fillStyle=`rgb(${104+Xt*18|0},${70+Xt*12|0},${48+Xt*9|0})`,E.fillRect(bt*16,0,16,z),E.fillStyle="#3b2618",E.fillRect(bt*16+14,0,2,z)}for(let bt=0;bt<2500;bt++)E.fillStyle=`rgba(40,22,12,${Y()*.12})`,E.fillRect(Y()*z,Y()*z,1,6+Y()*14)},{repeat:!0}),Yt=di(256,256,(E,z)=>{let Y=Ui(13);for(let bt=0;bt<18;bt++){let Xt=bt*z/18;for(let $t=-(bt*53%120);$t<z;$t+=120+bt*31%60){let re=Y();E.fillStyle=`rgb(${120+re*22|0},${80+re*14|0},${60+re*10|0})`,E.fillRect($t,Xt,118+bt*31%60,z/18-1.6)}}for(let bt=0;bt<3e3;bt++)E.fillStyle=`rgba(50,28,18,${Y()*.1})`,E.fillRect(Y()*z,Y()*z,10+Y()*20,1)},{repeat:!0}),wt=di(256,256,(E,z)=>{let Y=Ui(21);E.fillStyle="#5e2716",E.fillRect(0,0,z,z);let bt=z/10,Xt=z/8;for(let $t=0;$t<8;$t++)for(let re=0;re<10;re++){let Ee=re*bt,Ke=$t*Xt,Xe=Y(),cn=E.createLinearGradient(Ee,0,Ee+bt,0),_n=[184+Xe*20,86+Xe*16,48+Xe*10];cn.addColorStop(0,`rgb(${_n[0]*.55|0},${_n[1]*.55|0},${_n[2]*.55|0})`),cn.addColorStop(.45,`rgb(${_n[0]|0},${_n[1]|0},${_n[2]|0})`),cn.addColorStop(.62,`rgb(${Math.min(255,_n[0]*1.14)|0},${_n[1]*1.12|0},${_n[2]*1.1|0})`),cn.addColorStop(1,`rgb(${_n[0]*.5|0},${_n[1]*.5|0},${_n[2]*.5|0})`),E.fillStyle=cn,E.fillRect(Ee+1,Ke+2,bt-2,Xt-2),E.fillStyle="rgba(40,14,6,.55)",E.fillRect(Ee,Ke,bt,3)}},{repeat:!0}),B=(E,z,Y)=>di(128,128,(bt,Xt)=>{let $t=Ui(Y);bt.fillStyle=E,bt.fillRect(0,0,Xt,Xt);for(let re=0;re<3500;re++)bt.fillStyle=z[Math.floor($t()*z.length)],bt.fillRect($t()*Xt,$t()*Xt,1+$t()*1.5,1+$t()*1.5)},{repeat:!0}),at=B("#cdc2ae",["#e6dccb","#a99b86","#bfb09a","#8f8270"],3),Mt=B("#565f6b",["#79828d","#3c434c","#8b939c","#4a525c"],4),st=B("#edebe5",["#f6f4ef","#e2dfd7","#e8e5de"],5),vt=di(128,128,(E,z)=>{E.fillStyle="#d8d3c7",E.fillRect(0,0,z,z),E.strokeStyle="#b8b2a5",E.lineWidth=2;for(let Y=0;Y<=z;Y+=z/2)E.beginPath(),E.moveTo(Y,0),E.lineTo(Y,z),E.stroke(),E.beginPath(),E.moveTo(0,Y),E.lineTo(z,Y),E.stroke()},{repeat:!0}),dt=di(256,192,(E,z,Y)=>{let bt=E.createLinearGradient(0,0,0,Y);bt.addColorStop(0,"#ffe2ad"),bt.addColorStop(.55,"#f4bf73"),bt.addColorStop(1,"#c8813e"),E.fillStyle=bt,E.fillRect(0,0,z,Y),E.fillStyle="#f7ecd6",E.fillRect(z*.1,Y*.62,z*.46,Y*.2),E.fillStyle="#8a5a36",E.fillRect(z*.1,Y*.52,z*.46,Y*.1),E.fillStyle="#fff3d8",E.beginPath(),E.arc(z*.75,Y*.34,Y*.1,0,Math.PI*2),E.fill(),E.fillStyle="#6d4a30",E.fillRect(z*.72,Y*.44,z*.06,Y*.4),E.fillStyle="#2a2b2d",E.fillRect(0,0,z,7),E.fillRect(0,Y-7,z,7),E.fillRect(0,0,7,Y),E.fillRect(z-7,0,7,Y),E.fillRect(z/2-3,0,6,Y)}),rt=(E,z={})=>_e({color:E,roughness:.85,side:pn,...z}),Pt=rt("#ffffff",{map:st}),Ce=rt("#223044"),Ut=rt("#ffffff",{map:qt,roughness:.75}),ue=rt("#ffffff",{map:Bt,roughness:.95}),Lt=rt("#ffffff",{map:pt,roughness:.95}),Wt=rt("#ffffff",{map:wt,roughness:.7}),ve=rt("#8a3b21",{roughness:.7}),Se=rt("#ffffff",{map:Yt,roughness:.8}),$=rt("#ffffff",{map:at}),Rt=rt("#ffffff",{map:Mt}),Tt=rt("#ffffff",{map:vt}),zt=rt("#a9a99f"),et=rt("#c9c4b8"),Vt=rt("#2c2e31",{roughness:.5}),de=rt("#6e2c1f",{roughness:.6}),ne=rt("#4a4e52",{roughness:.6}),Ue=rt("#ddd8cc"),Qe=rt("#ebe8e0"),sn=rt("#8d3c26"),cr=rt("#9a6a36"),Ds=rt("#56683a"),Vn=rt("#3b5a33"),qn=rt("#5b4636"),Tn=rt("#bd8e78"),vs=rt("#a9763d"),ss=rt("#6b4a30"),jn=rt("#26282b",{roughness:.45,metalness:.5}),aa=rt("#c93a24"),hl=rt("#17344d",{roughness:.06,metalness:.45}),gc=_e({color:"#cfeee9",transparent:!0,opacity:.26,roughness:.05,metalness:.1,side:pn,depthWrite:!1}),la=rt("#8fe0d2",{emissive:"#7fe7d6",emissiveIntensity:.55}),Fi=rt("#ffb24a",{emissive:"#ff9f2e",emissiveIntensity:2.2}),ji=rt("#ffdca0",{emissive:"#ffc46b",emissiveIntensity:1.8}),rs=_e({map:dt,emissive:"#ffffff",emissiveMap:dt,emissiveIntensity:.8,roughness:.25,side:pn});Ve?.warmHomestay([Pt,Wt,ve,Se,$,Tt,Ue,Qe]);let wr=new Map,Bi=(E,z)=>{wr.has(z)||wr.set(z,[]),wr.get(z).push(E.index?E.toNonIndexed():E)},$p=([E,z,Y])=>[E,z,-Y],ca=(E,z,Y,bt,Xt,$t)=>{let re=new ns(Y-z,Xt-bt);re.translate((z+Y)/2,(bt+Xt)/2,-$t),Bi(re,E)},xc=(E,z,Y,bt,Xt,$t,re)=>{let Ee=new ns(bt-Y,$t-Xt);Ee.rotateY(re*Math.PI/2),Ee.translate(z,(Xt+$t)/2,-(Y+bt)/2),Bi(Ee,E)},ds=(E,z,Y,bt,Xt,$t,re=12,Ee=Xt)=>{let Ke=new Xi(Ee,Xt,$t,re);Ke.translate(z,Y+$t/2,-bt),Bi(Ke,E)},Vi=(E,z,Y,bt,Xt,$t,re)=>{let Ee=new Ii(1,10,7);Ee.scale(Xt,$t,re),Ee.translate(z,Y,-bt),Bi(Ee,E)},_x=(E,z,Y,bt,Xt=.5)=>{let $t=Ui(Math.round(E*97+bt*13));for(let re=E+.3;re<z-.1;re+=.55)Vi($t()<.7?sn:cr,re,Y+.22,bt+($t()-.5)*Xt*.4,.38,.3+$t()*.12,Xt*.55)},Xr=(E,z,Y,bt,Xt,$t=.55)=>{Et(Qe,E,z,Y,Y+$t,bt,Xt),_x(E,z,Y+$t,(bt+Xt)/2,Xt-bt)},ua=(E,z,Y,bt,Xt,$t)=>Tr([[E,z],[Y,bt]],[Xt,Xt],$t),jt=4.2,Oe=8.4,Kn=.6,Be=Math.min(k(32)+.45,0),Qn=6.5,ri=24.5,gi=27.3,Mx=38,je=44.3,ti=36.6,Ge=3.65,Dn=k(je),yn=jt+1.4;for(let E=0;E<je-1e-6;E+=1){let z=Math.min(je,E+1),Y=k(E),bt=k(z);Ei(zt,[E,Y,1.2],[z,bt,1.2],[z,bt,H],[E,Y,H],[[E/2,.6],[z/2,.6],[z/2,-.4],[E/2,-.4]]),Ei(zt,[E,U,H],[z,U,H],[z,bt,H],[E,Y,H])}Ei(zt,[0,U,1.2],[0,U,H],[0,k(0),H],[0,k(0),1.2]),Et(Ce,0,Qn,U,.38,1,8.5),Et(Pt,0,Qn,.38,3.95,1,8.5,4),Et(et,-.05,Qn+.05,3.95,jt,.95,8.5),Et($,0,Qn,jt,jt+.02,1,8.5);for(let E of[1.85,4.65])ca(rs,E-1.1,E+1.1,.95,3,.99),Et(Vt,E-1.16,E+1.16,.89,.95,.94,1),Et(Vt,E-1.16,E+1.16,3,3.06,.94,1);qr(3.25,2.1,.97,.12,.32),qr(.35,2.1,.97,.12,.32),qr(Qn-.35,2.1,.97,.12,.32),xc(rs,-.01,4.2,6.4,1,2.9,-1),ua(0,1.02,Qn,1.02,jt,1.05),ua(.02,1,.02,8.5,jt,1.05),ua(Qn-.02,1,Qn-.02,4.6,jt,1.05),ds(Qe,1.5,jt,2.6,.78,.5,24),Vi(sn,1.5,jt+.75,2.6,.62,.36,.62),mi(3.6,jt,2.2,jn),mi(4.6,jt,2.5,jn),Xs(4.1,jt,3.2,.3),Et(ue,Qn,ri,U,Kn,1.2,4.6,3),Et(Tt,Qn,ri,Kn,Kn+.04,1.75,4.6),Et(ue,Qn,ri,Kn,Kn+1.05,1.2,1.75,3),Et(et,Qn-.05,ri,Kn+1.05,Kn+1.15,1.15,1.8);let Hh=(ri-Qn)/5;for(let E=0;E<5;E++){let z=Qn+(E+.5)*Hh;ca(rs,z-1.15,z+1.15,Kn+.08,Kn+2.6,4.52),Et(Vt,z-1.2,z+1.2,Kn+2.6,Kn+2.68,4.5,4.56),Et(Vt,z-.03,z+.03,Kn+.08,Kn+2.6,4.49,4.53),mi(z-.75,Kn,3),mi(z+.75,Kn,3),Xs(z,Kn,2.6,.28),E&&Et(ue,Qn+E*Hh-.2,Qn+E*Hh+.2,Kn,Kn+1.75,1.75,4.5,3)}Et(Pt,Qn,ri,Kn,3.9,4.6,10.5,4),Et(Ut,Qn,ri,Kn,3.62,4.52,4.6),Ei(Ut,[Qn,3.85,4.6],[ri,3.85,4.6],[ri,3.62,3],[Qn,3.62,3],[[0,0],[9,0],[9,.8],[0,.8]]),Et(ss,Qn,ri,3.44,3.64,2.95,3.05),Et(Fi,Qn,ri,3.4,3.45,2.98,3.06),Et(et,Qn,ri,3.9,jt,4.45,10.5);let yc=k(25.9),Vh=Math.ceil((jt-yc)/.165),bx=(jt-yc)/Vh,Gh=1.3+Vh*.28;for(let E=0;E<Vh;E++){let z=1.3+E*.28,Y=yc+(E+1)*bx;Et(Ue,ri+.4,gi-.4,U,Y,z,z+.28),Et(Fi,ri+.4,gi-.4,Y-.07,Y-.035,z-.02,z+.01),Et(Pt,ri,ri+.4,U,Y+.95,z,z+.28,4),Et(Pt,gi-.4,gi,U,Y+.18,z,z+.28,4)}Tr([[gi-.2,1.3],[gi-.2,Gh]],[yc+.18,jt+.18],.95),Et(Pt,ri-.3,ri+.4,k(24.6)-.2,Kn+2.3,.3,1.3,4),Et(Pt,gi-.4,gi+.3,k(27.4)-.2,Kn+2.3,.3,1.3,4),Et(et,ri-.35,ri+.45,Kn+2.3,Kn+2.4,.25,1.35),Et(et,gi-.45,gi+.35,Kn+2.3,Kn+2.4,.25,1.35);let ur=[29,30.8],vc=Math.max(0,Math.ceil((Be-k(29.9))/.16)),Sx=vc?(Be-k(29.9))/vc:0,Ex=1.2+vc*.3;Et(ue,gi,ur[0],U,Be,1.2,5.6,3),Et(ue,ur[1],ti,U,Be,1.2,5.6,3),Et(ue,ur[0],ur[1],U,Be,Ex,5.6,3);for(let E=0;E<vc;E++){let z=1.2+E*.3;Et(Ue,ur[0],ur[1],U,k(29.9)+(E+1)*Sx,z,z+.3)}Et(Tt,gi,ti,Be,Be+.04,1.75,5.6),Et(ue,gi,ur[0],Be,Be+.85,1.2,1.7,3),Et(ue,ur[1],ti-.9,Be,Be+.85,1.2,1.7,3),Et(et,gi,ur[0],Be+.85,Be+.95,1.15,1.75),Et(et,ur[1],ti-.9,Be+.85,Be+.95,1.15,1.75),Et(Pt,gi,je,Be,3.9,5.6,12.5,4),Et(Ut,gi,ti,Be,3.9,5.52,5.6);let _c=Math.min(3.5,3.6-Be-.2);for(let[E,z]of[[27.9,31.3],[31.9,35.9]]){ca(rs,E,z,Be+.05,Be+_c,5.5),Et(Vt,E-.05,z+.05,Be+_c,Be+_c+.07,5.47,5.53);for(let Y=E+(z-E)/3;Y<z-.1;Y+=(z-E)/3)Et(Vt,Y-.03,Y+.03,Be+.05,Be+_c,5.46,5.5)}for(let E of[32.3,33.1,33.9])ds(jn,E,Be,4.9,.03,.9,5),Vi(aa,E,Be+1.05,4.9,.28,.34,.28);Et(ne,gi,ti,3.9,jt+.05,5.42,5.6),Et(Fi,gi,ti,3.86,3.9,5.44,5.52),Et(ue,0,Qn,U,jt,8.5,W,3),Et(ue,Qn,ri,U,jt,10.5,W,3),Et(ue,ri,gi,U,jt,Gh,W,3),Et(ue,gi,Mx,U,jt,12.5,W,3),Et($,0,4,jt,jt+.03,8.5,14.8);let Yn=[4,18.5],rn=[5.2,14.2],qs=7.8,Zp=2.6,Us=(rn[0]+rn[1])/2,Ns=qs+Zp,fl=Zp/((rn[1]-rn[0])/2),Pn=.6,dl=.35,Jp=E=>Ns-fl*(E-Us),bo=Us+(Ns-Oe)/fl,ci=[9.9,13.1],ps=[bo+.2,bo+3.4],Wh=ps[1]+.2;Xr(Qn+.1,Yn[1]-.1,jt,4.5,5.15,.5),Et(Pt,Yn[0],Yn[1],jt,qs,rn[0],rn[1],4);for(let E=0;E<4;E++){let z=Yn[0]+(E+.5)*(Yn[1]-Yn[0])/4;ca(rs,z-1.3,z+1.3,jt+.45,jt+2.85,rn[0]-.02),Et(de,z-1.42,z+1.42,jt+.33,jt+.45,rn[0]-.08,rn[0]),Et(de,z-1.42,z+1.42,jt+2.85,jt+2.97,rn[0]-.08,rn[0]),Et(de,z-1.42,z-1.3,jt+.45,jt+2.85,rn[0]-.08,rn[0]),Et(de,z+1.3,z+1.42,jt+.45,jt+2.85,rn[0]-.08,rn[0]),Et(Vt,z-.03,z+.03,jt+.45,jt+2.85,rn[0]-.06,rn[0]-.02),Et(Vt,z-1.3,z+1.3,jt+2.2,jt+2.25,rn[0]-.06,rn[0]-.02),E<3&&qr(Yn[0]+(E+1)*(Yn[1]-Yn[0])/4,jt+1.9,rn[0]-.03,.12,.34)}Et(de,Yn[0],Yn[1],qs-.5,qs-.12,rn[0]-.08,rn[0]),Et(Fi,Yn[0],Yn[1],qs-.12,qs-.06,rn[0]-.12,rn[0]-.02),xc(rs,Yn[0]-.01,8.6,10.8,jt+.8,jt+2.6,-1);{let E=qs-fl*Pn,z=Yn[0]-dl,Y=Yn[1]+dl,bt=(Y-z)/2,Xt=Math.hypot(Us-rn[0]+Pn,Ns-E)/2;Ei(Wt,[z,E,rn[0]-Pn],[Y,E,rn[0]-Pn],[Y,Ns,Us],[z,Ns,Us],[[0,Xt],[bt,Xt],[bt,0],[0,0]]),Ei(Wt,[Y,E,rn[1]+Pn],[z,E,rn[1]+Pn],[z,Ns,Us],[Y,Ns,Us],[[bt,Xt],[0,Xt],[0,0],[bt,0]]),Ei(ve,[z,E-.14,rn[0]-Pn],[Y,E-.14,rn[0]-Pn],[Y,E,rn[0]-Pn],[z,E,rn[0]-Pn]),Ei(ve,[Y,E-.14,rn[1]+Pn],[z,E-.14,rn[1]+Pn],[z,E,rn[1]+Pn],[Y,E,rn[1]+Pn]);let $t=new Xi(.17,.17,Y-z+.3,10);$t.rotateZ(Math.PI/2),$t.translate((z+Y)/2,Ns+.06,-Us),Bi($t,ve);for(let[re,Ee]of[[z-.1,-1],[Y+.1,1]]){let Ke=new Mi(.7,.24,.3);Ke.rotateZ(Ee*.55),Ke.translate(re+Ee*.12,Ns+.25,-Us),Bi(Ke,ve)}for(let re of Yn){vx(Pt,[re,qs,rn[0]],[re,qs,rn[1]],[re,Ns,Us]);for(let[Ee,Ke]of[[rn[0]-Pn,Us],[rn[1]+Pn,Us]]){let Xe=qs-fl*Pn,cn=re===Yn[0]?-dl:dl;Ei(ve,[re+cn,Xe,Ee],[re+cn,Ns,Ke],[re+cn,Ns+.2,Ke],[re+cn,Xe+.2,Ee])}for(let Ee of[rn[0]-Pn,rn[1]+Pn]){let Ke=new Mi(.28,.5,.28),Xe=re===Yn[0]?-1:1;Ke.rotateZ(Xe*.5),Ke.translate(re+Xe*(dl+.1),qs-fl*Pn+.25,-Ee),Bi(Ke,ve)}}for(let[re,Ee,Ke]of[[6,10.4,3],[12.6,17,3],[10.4,12.6,1]])for(let Xe=3-Ke;Xe<3;Xe++){let cn=bo-.8*Xe,_n=cn-.8,bn=Jp(_n)+.35;Et(Ut,re,Ee,Jp(cn)-.2,bn-.05,_n,cn,1),Et(Se,re-.03,Ee+.03,bn-.06,bn,_n-.02,cn+.05),Et(Fi,re,Ee,bn-.13,bn-.08,cn+.01,cn+.05)}for(let re of[8.2,14.8])qr(re,Oe+.6,bo+.02,.14,.22);Et(Se,Yn[0],ci[0],Oe-.3,Oe+.03,bo,rn[1]+Pn),Et(Se,ci[1],Yn[1],Oe-.3,Oe+.03,bo,rn[1]+Pn),Et(Se,ci[0],ci[1],Oe-.3,Oe+.03,bo,ps[0]),Et(hl,ci[0],ci[1],Oe-.6,Oe-.08,ps[0],ps[1]),Et(et,ci[0]-.2,ci[1]+.2,Oe-.1,Oe+.06,ps[1],ps[1]+.2),Et(et,ci[0]-.2,ci[0],Oe-.1,Oe+.06,ps[0],ps[1]),Et(et,ci[1],ci[1]+.2,Oe-.1,Oe+.06,ps[0],ps[1]),Xr(7.4,ci[0]-.3,Oe,ps[1]-.6,ps[1]+.9,.6),Xr(ci[1]+.3,15.6,Oe,ps[1]-.6,ps[1]+.9,.6)}let _s=[35.3,37.3];Et(Lt,0,ci[0]-.2,jt,Oe,rn[1]+Pn,W,3),Et(Lt,ci[1]+.2,_s[0],jt,Oe,rn[1]+Pn,W,3),Et(Lt,ci[0]-.2,ci[1]+.2,jt,Oe,Wh,W,3),Et(Lt,ci[0]-.2,ci[1]+.2,jt,Oe-.6,rn[1]+Pn,Wh,3),Et(Lt,Yn[1],20.5,jt,Oe,12.5,rn[1]+Pn,3),Et($,0,ci[0]-.2,Oe,Oe+.03,rn[1]+Pn,W),Et($,ci[1]+.2,_s[0],Oe,Oe+.03,rn[1]+Pn,W),Et($,ci[0]-.2,ci[1]+.2,Oe,Oe+.03,Wh,W),Et($,Yn[1],20.5,Oe,Oe+.03,12.5,rn[1]+Pn),Et(Se,15.8,18.3,Oe+.02,Oe+.05,rn[1]+Pn,W-1),ua(0,rn[1]+Pn+.02,Yn[0],rn[1]+Pn+.02,Oe,1.05);{for(let Y of[-1,1])for(let bt of[-1,1]){let Xt=new Mi(.06,2.3,.06);Xt.rotateX(bt*.18),Xt.translate(2.4+Y*1,Oe+1.1,-(19.5+bt*.2)),Bi(Xt,jn)}Et(jn,2.4-1.05,2.4+1.05,Oe+2.2,Oe+2.26,19.5-.05,19.5+.05),Ei(ne,[2.4-1.2,Oe+2.35,19.5-.8],[2.4+1.2,Oe+2.35,19.5-.8],[2.4+1.2,Oe+2.1,19.5+.8],[2.4-1.2,Oe+2.1,19.5+.8]),Et(ne,2.4-.8,2.4+.8,Oe+.55,Oe+.7,19.5-.25,19.5+.25)}Xs(6.5,Oe,21.5,.45),mi(5.8,Oe,21.5,jn),mi(7.2,Oe,21.5,jn),Et(Se,Yn[1],ri,jt,jt+.05,4.6,12.5),Et(Se,ri,gi,jt,jt+.05,Gh,12.5),Et(Se,gi,je,jt,jt+.05,5.6,12.5),Et(Se,ti,je,jt,jt+.05,Ge,5.6),ua(Yn[1],4.62,ri,4.62,jt,1.05),Tr([[gi,5.62],[ti,5.62],[ti,Ge+.02],[je-.02,Ge+.02],[je-.02,12.5]],[jt,jt,jt,jt,jt],1.05);{ds(qn,21.6,jt,9.3,.16,1.6,8,.2);let Y=new Xi(.09,.13,1.4,6);Y.rotateZ(.7),Y.translate(21.6+.45,jt+1.7,-9.3),Bi(Y,qn);for(let[bt,Xt,$t,re]of[[-.6,1.2,.1,1],[.5,1.7,-.1,1.15],[1.2,2.25,.2,.9],[-.1,2.45,0,.95],[.3,3,.05,.7]])Vi(Vn,21.6+bt,jt+Xt,9.3+$t,re,.22,re*.8);Et(Pt,21.6-1.3,21.6+1.3,jt,jt+.4,9.3-1.3,9.3+1.3,4),Vi(sn,21.6+.9,jt+.55,9.3+.9,.5,.3,.45),Vi(cr,21.6-.8,jt+.55,9.3+.8,.45,.28,.4)}Et(Rt,23.5,33.5,jt+.03,jt+.08,9.1,11.2,1.5);for(let E of[25.2,28.6,32])for(let z of[9.4,10.2,11])Et(Tt,E-.45,E+.45,jt+.05,jt+.11,z-.28,z+.28,1);Xr(19,22.8,jt,11.4,12.3),Xr(24.6,28.4,jt+.02,11.55,12.3),Xr(30.2,33.8,jt+.02,11.55,12.3);for(let E of[26.2,31.2])Et(Tn,E,E+1.7,jt+.05,jt+.5,7.25,7.7,1);{let E=new Xi(.62,.72,.1,9);E.translate(28.9,jt+.72,-7.5),Bi(E,ss),ds(ss,28.9,jt+.05,7.5,.18,.67,7)}Xs(34.6,jt+.05,8.2,.4),mi(33.9,jt+.05,8.2,jn),mi(35.3,jt+.05,8.2,jn),Xs(36.7,jt+.05,10.2,.4),mi(36,jt+.05,10.2,jn),mi(37.4,jt+.05,10.2,jn),Xs(41.3,jt+.05,8.4,.45),mi(40.6,jt+.05,8.4,jn),mi(42,jt+.05,8.4,jn),Xs(39.2,jt+.05,5,.4),mi(38.5,jt+.05,5,jn),mi(39.9,jt+.05,5,jn);let Gi=[20.5,35],ei=[12.5,18],Yr=7.6;Et(Pt,Gi[0],Gi[1],jt,Yr,ei[0],ei[1],4),Et(ne,Gi[0],Gi[1],jt,jt+.14,ei[0]-.06,ei[0]);for(let[E,z]of[[21.3,23.9],[25.5,28.1],[29.3,33.3]])ca(rs,E,z,jt+.08,jt+2.75,ei[0]-.02),Et(Vt,E-.06,z+.06,jt+2.75,jt+2.83,ei[0]-.07,ei[0]),Et(Vt,E-.06,E,jt+.08,jt+2.75,ei[0]-.07,ei[0]),Et(Vt,z,z+.06,jt+.08,jt+2.75,ei[0]-.07,ei[0]),Et(Vt,(E+z)/2-.03,(E+z)/2+.03,jt+.08,jt+2.75,ei[0]-.06,ei[0]-.02);for(let E of[24.7,28.7,34.1])qr(E,jt+1.3,ei[0]-.03,.06,1.3);Et(ne,Gi[0]-.3,Gi[1]+.3,Yr,Oe,ei[0]-1,ei[1]+.2),Et(Fi,Gi[0]-.3,Gi[1]+.3,Yr-.05,Yr,ei[0]-1,ei[0]-.94),Et(Fi,Gi[0]-.3,Gi[0]-.24,Yr-.05,Yr,ei[0]-1,ei[1]);for(let E=Gi[0]+1;E<Gi[1];E+=2.4)Et(ji,E-.09,E+.09,Yr-.03,Yr,ei[0]-.62,ei[0]-.44);Et($,Gi[0],Gi[1],Oe,Oe+.03,ei[0]-1,ei[1]);{let E=[[Yn[1],12.52],[Gi[0]-.3,12.52]];for(let z=1;z<=8;z++){let Y=z/8*Math.PI/2;E.push([Gi[0]-.3+2.2*Math.sin(Y),ei[0]-.98+1*Math.cos(Y)])}E.push([Gi[1]+.3,ei[0]-.98]),Tr(E,E.map(()=>Oe),1.05)}Xs(24,Oe+.03,14.5,.45),mi(23.3,Oe+.03,14.5,jn),mi(24.7,Oe+.03,14.5,jn),Xs(30,Oe+.03,15.2,.45),mi(29.3,Oe+.03,15.2,jn),mi(30.7,Oe+.03,15.2,jn);let wx=rt("#34363a",{roughness:.95}),jp=rt("#e9e7df",{roughness:.8}),Tx=rt("#2b3440"),Kp=rt("#a8a39a",{roughness:.95}),Ax=rt("#bdb2a0",{roughness:.95}),Rx=rt("#ddd6c8",{roughness:.8}),Xh=rt("#c9cdd1",{roughness:.35,metalness:.12}),qh=rt("#1f262c",{roughness:.1,metalness:.3}),Yh=rt("#18191b"),Qp=rt("#f2f3f1",{roughness:.4}),Cx=rt("#3f7dff",{emissive:"#3d78ff",emissiveIntensity:1.6}),tm=rt("#4c3a2c",{roughness:1}),Px=rt("#2e4b2c",{roughness:.95}),em=rt("#3a5b35",{roughness:.95}),Lx=rt("#4a6c3f",{roughness:.95}),nm=rt("#5d5a55",{roughness:.7}),Ix=rt("#a8743f",{roughness:.6}),im=rt("#eeebe4"),Dx=rt("#6c6a66",{roughness:.9}),Ux=rt("#5f7a3e",{roughness:1}),Nx=rt("#b9bbb8",{roughness:.5}),sm=rt("#d2311f",{emissive:"#8a150a",emissiveIntensity:.55,roughness:.6}),rm=rt("#e67a2c",{emissive:"#8a3a0c",emissiveIntensity:.5,roughness:.6}),Ox=rt("#e8c74c",{emissive:"#7d6414",emissiveIntensity:.45,roughness:.6}),pl=(E,z,Y,bt,Xt=bt)=>{let $t=new V(z[0],z[1],-z[2]),re=new V(Y[0],Y[1],-Y[2]),Ee=re.clone().sub($t),Ke=Ee.length(),Xe=new Xi(Xt,bt,Ke,7);Xe.translate(0,Ke/2,0),Xe.applyQuaternion(new gs().setFromUnitVectors(new V(0,1,0),Ee.normalize())),Xe.translate($t.x,$t.y,$t.z),Bi(Xe,E)},$h=(E,z=0)=>_e({map:E,roughness:.55,emissive:z?"#ffffff":"#000000",emissiveMap:z?E:null,emissiveIntensity:z,side:pn}),Zh=(E,z,Y,bt,Xt,$t,{emissive:re=0}={})=>{let Ee=new Je(new ns(Y-z,Xt-bt),$h(E,re));return Ee.position.set((z+Y)/2,(bt+Xt)/2,-$t+.01),Q.add(Ee),Ee},om=(E,z,Y,bt,Xt,$t,{emissive:re=0}={})=>{let Ee=new Je(new ns(bt-Y,$t-Xt),$h(E,re));return Ee.rotation.y=Math.PI/2,Ee.position.set(z,(Xt+$t)/2,-(Y+bt)/2),Q.add(Ee),Ee},Jh='"Xingkai SC","STXingkai","Kaiti SC","STKaiti","KaiTi",serif',wi=E=>k(E)+.03,Mc=Dn+3.3,Os=jt-.9,ni=12.5,zi=19.9,jh=Math.max(1,Math.ceil((Be-Dn)/.165)),am=(Be-Dn)/jh,bc=.38,Fs=je-jh*bc;Et(Pt,ti,je,Be,3.9,Ge,5.6,4),Et(ue,ti,je-.42,U,Be,Ge,5.6,3),Et(Lt,ti,je-.01,U,Be+.06,Ge-.08,Ge,2),Et(Ut,ti,je,Be+.06,3.9,Ge-.08,Ge,1),Et(Ut,ti-.08,ti,Be,3.9,Ge,5.6,1);{let E=Fs+.35,z=je-1.35;ca(rs,E,z,Be+.45,Be+2.85,Ge-.1);for(let[Y,bt,Xt,$t]of[[E-.15,z+.15,Be+.3,Be+.45],[E-.15,z+.15,Be+2.85,Be+3],[E-.15,E,Be+.3,Be+3],[z,z+.15,Be+.3,Be+3],[(E+z)/2-.05,(E+z)/2+.05,Be+.45,Be+2.85]])Et(Ix,Y,bt,Xt,$t,Ge-.17,Ge-.08);Et(Vt,E-.25,z+.25,Be+.2,Be+3.1,Ge-.1,Ge-.08);for(let Y of[ti+.8,je-.6])Et(ji,Y-.03,Y+.03,Be+1.2,Be+2.6,Ge-.12,Ge-.08)}xc(rs,ti-.09,Ge+.35,Ge+1.45,Be+.05,Be+2.55,-1),Et(Vt,ti-.12,ti-.08,Be+2.55,Be+2.65,Ge+.3,Ge+1.5),Zh(di(128,72,(E,z,Y)=>{E.fillStyle="#1d3f6e",E.fillRect(0,0,z,Y),E.fillStyle="#fff",E.font='600 18px "PingFang SC",sans-serif',E.textAlign="center",E.fillText("\u51E4\u5F62\u65B0\u6751",z/2,28),E.font='700 28px "PingFang SC",sans-serif',E.fillText("19",z/2,62)}),je-.55,je-.2,Be+.1,Be+.32,Ge-.1),Et(ne,ti,je,3.9,jt+.05,Ge-.35,Ge),Et(im,ti,je,3.88,3.9,Ge-.33,Ge),Et(Fi,ti,je,3.84,3.88,Ge-.35,Ge-.3);for(let E=0;E<jh;E++){let z=je-E*bc,Y=z-bc,bt=Dn+(E+1)*am;Et(Kp,Y,z+.02,U,bt,1.75,Ge,1),Et(Vt,Y,Y+.025,bt-.03,bt+.004,1.75,Ge)}Et(Rx,ti,Fs,Be,Be+.04,1.75,Ge,1),Et(ue,ti,Fs,U,Be,1.75,Ge,3);{let E=Y=>Y<=Fs?Be+.9:Dn+(Math.floor((je-Y)/bc)+1)*am+.9,z=Ui(733);for(let Y=ti-.9;Y<je-.01;Y+=.62){let bt=Math.min(je,Y+.6),Xt=E(Math.min(Y+.3,je-.01))+(z()-.5)*.06;Et(z()<.5?Ax:Kp,Y,bt,U,Xt,1.2,1.75,1),Et(et,Y-.01,bt+.01,Xt,Xt+.07,1.18,1.77)}for(let[Y,bt]of[[Fs-.8,1],[Fs+.5,.8],[Fs+2.6,1],[je-.9,.8]]){let Xt=E(Y)+.07;ds(nm,Y,Xt,1.48,.16*bt,.32*bt,10,.12*bt),Vi(nm,Y,Xt+.42*bt,1.48,.13*bt,.15*bt,.13*bt)}}{let E=Fs-1.45;Et(Pt,E,E+.55,Be,Be+1.35,Ge-.6,Ge-.05,4),Et(ji,E+.04,E+.51,Be+1.35,Be+1.8,Ge-.56,Ge-.09),Et(Vt,E,E+.55,Be+1.8,Be+1.86,Ge-.6,Ge-.05);for(let z of[.14,.27,.4])Et(Vt,E+z,E+z+.02,Be+1.36,Be+1.79,Ge-.61,Ge-.59);Et(Qe,E+.65,Fs,Be,Be+.4,Ge-.55,Ge-.05);for(let z=E+.8;z<Fs-.1;z+=.33)Vi(Ds,z,Be+.72,Ge-.3,.3,.38,.26);ds(qn,Fs-.35,Be+.4,Ge-.3,.05,1.4,6);for(let[z,Y]of[[0,1.9],[.2,1.6],[-.2,1.7]])Vi(Ds,Fs-.35+z,Be+Y,Ge-.3,.35,.45,.3)}Et(Tx,je-.4,je,U,Dn+1.25,Ge,12.5),Et(Pt,je-.4,je,Dn+1.25,Be,Ge,12.5,4),Et(ne,je-.35,je+.12,3.9,jt+.05,Ge,12.5),Et(Fi,je+.08,je+.13,3.86,3.9,Ge,12.5),om(di(200,250,(E,z,Y)=>{E.fillStyle="#24211e",E.fillRect(0,0,z,Y),E.strokeStyle="#4a443c",E.lineWidth=4,E.strokeRect(6,6,z-12,Y-12),E.fillStyle="#d8b56a",E.font=`70px ${Jh}`,E.textAlign="center",E.textBaseline="middle",E.fillText("\u5C45",z*.4,Y*.24),E.fillText("\u4E4B",z*.62,Y*.5),E.fillText("\u6797",z*.42,Y*.76),E.font="10px sans-serif",E.fillText("JU ZHI LIN",z*.24,Y*.5)}),je+.02,Ge+.3,Ge+1.2,Dn+1.75,Dn+2.85),Et(ne,je,je+.16,Dn+2.95,Dn+3.07,Ge+.6,Ge+.9);for(let[E,z]of[[Ge+2,Ge+4.2],[Ge+4.8,Ge+6.4]]){xc(rs,je+.01,E,z,Dn+2.4,Dn+4.7,1);for(let[Y,bt,Xt,$t]of[[E-.06,z+.06,Dn+2.34,Dn+2.4],[E-.06,z+.06,Dn+4.7,Dn+4.76],[E-.06,E,Dn+2.4,Dn+4.7],[z,z+.06,Dn+2.4,Dn+4.7],[(E+z)/2-.03,(E+z)/2+.03,Dn+2.4,Dn+4.7]])Et(Vt,je,je+.07,Xt,$t,Y,bt)}for(let E of[Ge+1.6,Ge+4.5,Ge+6.8])Et(ji,je,je+.05,Dn+2.6,Dn+4.2,E-.03,E+.03);Et(Qp,je,je+.3,Dn+2.5,Dn+3.05,Ge+7.3,Ge+7.95),om(di(96,64,(E,z,Y)=>{E.fillStyle="#e9eae7",E.fillRect(0,0,z,Y),E.fillStyle="#55585a",E.beginPath(),E.arc(z*.42,Y/2,Y*.4,0,Math.PI*2),E.fill(),E.strokeStyle="#e9eae7",E.lineWidth=2;for(let bt=4;bt<Y*.4;bt+=4)E.beginPath(),E.arc(z*.42,Y/2,bt,0,Math.PI*2),E.stroke()}),je+.31,Ge+7.32,Ge+7.93,Dn+2.52,Dn+3.03),Et(Nx,je,je+.2,Dn+.85,Dn+1.95,Ge+7.4,Ge+8),ds(Pt,je+.08,U,Ge+.1,.055,jt-U-.3,8);let lm=E=>[(E[0]-S[0])*A[0]+(E[1]-S[1])*A[1],(E[0]-S[0])*I[0]+(E[1]-S[1])*I[1]],Fx=E=>{let z=-1e9;for(let Y of e.roads)if(!["footway","path","steps","pedestrian"].includes(Y.kind))for(let bt=1;bt<Y.pts.length;bt++){let Xt=lm(Y.pts[bt-1]),$t=lm(Y.pts[bt]);if((Xt[0]-E)*($t[0]-E)>0||Xt[0]===$t[0])continue;let re=Xt[1]+($t[1]-Xt[1])*(E-Xt[0])/($t[0]-Xt[0]);re>-10&&re<8&&(z=Math.max(z,re+Y.width/2))}return z},Sc=E=>Math.max(H,Fx(E)-.3);for(let E=je;E<N-1e-6;E+=.5){let z=Math.min(N,E+.5),Y=Sc(E),bt=Sc(z);Ei(wx,[E,wi(E),ni],[z,wi(z),ni],[z,wi(z),bt],[E,wi(E),Y],[[E/2,ni/2],[z/2,ni/2],[z/2,bt/2],[E/2,Y/2]]),Ei(zt,[E,U,Y],[z,U,bt],[z,wi(z),bt],[E,wi(E),Y])}Ei(zt,[N,U,Sc(N)],[N,U,ni],[N,wi(N),ni],[N,wi(N),Sc(N)]);let ml=[44.6,47.2,49.8,52.4,55,57.6],ha=ni-5.3,vi=ml[1];for(let E of ml)Ei(jp,[E-.06,wi(E)+.02,ni-.05],[E+.06,wi(E)+.02,ni-.05],[E+.06,wi(E)+.02,ha],[E-.06,wi(E)+.02,ha]);for(let E=ml[0]-.06;E<ml.at(-1)+.06-1e-6;E+=.5){let z=Math.min(ml.at(-1)+.06,E+.5);Ei(jp,[E,wi(E)+.02,ha+.06],[z,wi(z)+.02,ha+.06],[z,wi(z)+.02,ha-.06],[E,wi(E)+.02,ha-.06])}{let E=vi+1.3,z=.95,Y=ni-.4,bt=Y-4.7,Xt=wi(E);Et(Xh,E-z,E+z,Xt+.34,Xt+1,bt,Y),Et(Xh,E-z+.04,E+z-.04,Xt+.5,Xt+.98,bt-.02,bt+.3),Et(qh,E-z+.1,E+z-.1,Xt+1,Xt+1.56,bt+1.45,Y-.5),Et(Xh,E-z+.14,E+z-.14,Xt+1.56,Xt+1.64,bt+1.5,Y-.55),Ei(qh,[E-z+.1,Xt+1,bt+.85],[E+z-.1,Xt+1,bt+.85],[E+z-.14,Xt+1.56,bt+1.45],[E-z+.14,Xt+1.56,bt+1.45]),Et(Fi,E-z+.2,E+z-.2,Xt+.84,Xt+.88,bt-.03,bt);for(let re of[E-z+.04,E+z-.04])for(let Ee of[bt+.95,Y-.95]){let Ke=new Xi(.37,.37,.26,16);Ke.rotateZ(Math.PI/2),Ke.translate(re,Xt+.37,-Ee),Bi(Ke,Yh)}let $t=wi(vi);Et(Qp,vi-.3,vi+.3,$t+.45,$t+1.2,ni-.28,ni),Et(qh,vi-.1,vi+.1,$t+.88,$t+1.06,ni-.3,ni-.28),Et(Cx,vi-.26,vi-.22,$t+.52,$t+1.1,ni-.3,ni-.28),pl(Pt,[je,wi(je)+.14,ni-.08],[vi-.3,$t+.14,ni-.08],.045),pl(Yh,[vi+.22,$t+.52,ni-.3],[vi+.55,$t+.08,ni-.9],.02),pl(Yh,[vi+.55,$t+.08,ni-.9],[E-z,Xt+.8,Y-.7],.02)}let Ms=ni+.32,So=ni+.58;Et(ue,je,N,U,Mc,ni,Ms,2.4),Et(et,je,N,Mc,Mc+.08,ni-.05,Ms),Et(ue,je,N,Mc,Os,Ms,So,2.4),Et(Pt,je,N,Os,yn+.1,Ms,So,4),Et(et,je,N,yn+.1,yn+.18,Ms-.04,So+.04),Tr([[38,12.52],[je,12.52],[je,So+.02],[N,So+.02]],[yn+.1,yn+.1,yn+.1,yn+.1],1.05);{Et(ne,vi-1.85,vi+1.85,Os+.62,Os+1.72,Ms-.1,Ms),Zh(di(512,176,(E,z,Y)=>{E.fillStyle="#141414",E.fillRect(0,0,z,Y),E.strokeStyle="#3a3a3a",E.lineWidth=6,E.strokeRect(3,3,z-6,Y-6),E.fillStyle="#fbfbf6",E.shadowColor="#ffffff",E.shadowBlur=10,E.font=`120px ${Jh}`,E.textAlign="center",E.textBaseline="middle",E.fillText("\u5C45\u4E4B\u6797",z/2,Y/2+6)}),vi-1.75,vi+1.75,Os+.67,Os+1.67,Ms-.11,{emissive:.9}),Et(ne,vi-2.6,vi+2.6,Os+.1,Os+.5,Ms-.06,Ms),Zh(di(700,52,(E,z,Y)=>{E.fillStyle="#101318",E.fillRect(0,0,z,Y),E.fillStyle="#f5f7ff",E.shadowColor="#bcd0ff",E.shadowBlur=6,E.font='700 30px "PingFang SC",sans-serif',E.textBaseline="middle",E.fillText("173 5664 8281",18,Y/2+1),E.fillStyle="#3a3e46",E.fillRect(262,6,4,Y-12),E.fillStyle="#f5f7ff",E.font='700 32px "PingFang SC",sans-serif',E.fillText("\u9690\u4E8E\u5C71\u6797  \u5F52\u4E8E\u81EA\u7136",290,Y/2+1)}),vi-2.5,vi+2.5,Os+.13,Os+.47,Ms-.07,{emissive:1});for(let E of[vi-1.9,vi+1.9])Et(ji,E-.08,E+.08,Os-.8,Os-.5,Ms-.06,Ms)}Et(ue,38,je,U,yn,12.5,zi,3),Et(Pt,38,je,jt,yn+.1,12.42,12.5,4),Et(Pt,37.92,38,jt,yn+.1,12.5,14.1,4),Et(ue,_s[0],38,U,yn,15.3,zi,3),Et(Pt,_s[0],38,jt,yn+.1,15.22,15.3,4),Et($,_s[0],38,yn,yn+.03,15.3,zi),Et($,38,je,yn,yn+.03,12.5,zi),Et(ue,je,N,U,yn,So,zi,3),Et($,je,N,yn,yn+.03,So,zi),Tr([[38,14.1],[38,12.52]],[yn+.1,yn+.1],1.05),Tr([[_s[0],15.32],[37.2,15.32]],[yn+.1,yn+.1],1.05),Xs(42.2,yn+.03,13.7,.45),mi(41.5,yn+.03,13.7,ss),mi(42.9,yn+.03,13.7,ss),ds(jn,43.1,yn+.03,14.9,.03,2.2,6),ds(im,43.1,yn+1.2,14.9,.02,1.1,10,.13);for(let[E,z,Y]of[[39,40.8,17.2],[45.4,47.2,19.3]])Et(Tn,E,z,yn+.03,yn+.48,Y,Y+.45,1);Xs(51.5,yn+.03,15.6,.45),mi(50.8,yn+.03,15.6,ss),mi(52.2,yn+.03,15.6,ss),Et(Se,_s[0]-.3,38,jt,jt+.05,12.5,15.3);{let E=Math.max(1,Math.ceil((yn-jt)/.16)),z=(yn-jt)/E,Y=$t=>[36.4+1.6*(1-Math.cos(Math.PI*$t/2)),12+2.35*Math.sin(Math.PI*$t/2)],bt=[[],[]],Xt=[];for(let $t=0;$t<E;$t++){let re=Y($t/E),Ee=Y(($t+1)/E),Ke=jt+($t+1)*z,Xe=[(re[0]+Ee[0])/2,(re[1]+Ee[1])/2],cn=Math.hypot(Ee[0]-re[0],Ee[1]-re[1]),_n=new Mi(1.4,Ke-jt+.3,Math.max(.28,cn));_n.translate(0,-(Ke-jt+.3)/2,0),_n.rotateY(Math.atan2(Ee[0]-re[0],-(Ee[1]-re[1]))),_n.translate(Xe[0],Ke,-Xe[1]),Bi(_n,Ue);let bn=new Mi(1.36,.035,.03);bn.rotateY(Math.atan2(Ee[0]-re[0],-(Ee[1]-re[1]))),bn.translate(re[0],Ke-.06,-re[1]),Bi(bn,Fi);let Un=-(Ee[1]-re[1])/cn,On=(Ee[0]-re[0])/cn;for(let _i of[0,1])bt[_i].push([Xe[0]+(_i?1:-1)*.72*Un,Xe[1]+(_i?1:-1)*.72*On]);Xt.push(Ke)}for(let $t of[0,1])Tr(bt[$t],Xt.map(re=>re+.05),1)}for(let[E,z,Y]of[[35.55,13,.7],[35.75,14.2,.9],[36.2,15,.55]])Vi(Dx,E,jt+Y*.5,z,Y,Y*.7,Y*.8);Et(Ux,_s[0]-.3,36.2,jt+.05,jt+.08,12.6,15.2),ds(qn,35.5,jt,14.8,.06,1.6,6),Vi(sn,35.5,jt+1.9,14.8,.55,.6,.5);{let E=Math.max(1,Math.ceil((Oe-yn)/.165)),z=(Oe-yn)/E,Y=.28,bt=_s[0]+E*Y;for(let Xt=0;Xt<E;Xt++){let $t=bt-Xt*Y,re=$t-Y,Ee=yn+(Xt+1)*z;Et(Ue,re,$t,yn,Ee,18.45,zi-.02,1),Et(Fi,re-.01,re+.01,Ee-.07,Ee-.04,18.47,zi-.05)}Tr([[bt,18.43],[_s[0],18.43]],[yn+.05,Oe+.05],1)}Et(Lt,_s[0],N,U,Oe,zi,W,3),Et($,_s[0],N,Oe,Oe+.03,zi,W),ua(_s[0],zi+.02,N,zi+.02,Oe,1.05),Xr(37.5,43.9,Oe,zi+.4,zi+1.3),Xr(47.7,56,Oe,zi+.4,zi+1.3),qr(45.5,yn+2.6,zi-.03,.22,.4);{let Y=Ui(1771),bt=17,Xt=Oe;ds(Lt,45.8,Xt,21.3,1.1,.35,20),pl(tm,[45.8,Xt,21.3],[45.8+.35,Xt+bt*.86,21.3-.25],.55,.16);let $t=[[4.8,5.4],[6.6,6],[8.4,5.6],[10.2,4.9],[11.9,4.1],[13.5,3.1],[15,2.1],[16.3,1.1]],re=[];for(let[Xe,cn]of $t){let _n=Math.max(3,Math.round(cn*1.7)),bn=45.8+Xe*.02,Un=21.3-Xe*.015;for(let On=0;On<_n*2;On++){let _i=On/(_n*2)*Math.PI*2+Y()*.9,bs=cn*(.25+.6*Y()),Ss=bn+Math.cos(_i)*bs,Bs=Un+Math.sin(_i)*bs*.9,$r=Xt+Xe+(Y()-.3)*.9,os=cn*(.22+.16*Y())+.55;Vi(Y()<.35?Px:em,Ss,$r,Bs,os,.75+.55*Y(),os*(.85+.3*Y())),Y()<.5&&Vi(Lx,Ss+(Y()-.5)*.8,$r+.55,Bs+(Y()-.5)*.8,os*.6,.45+.3*Y(),os*.55),Xe<12&&On%2&&pl(tm,[bn,$r-.3,Un],[bn+(Ss-bn)*.8,$r-.1,Un+(Bs-Un)*.8],.12,.06),Xe<9&&On%2&&re.push([Ss-Math.cos(_i)*.6,$r-.55,Bs-Math.sin(_i)*.6])}Vi(em,bn,Xt+Xe+.35,Un,cn*.4,.8,cn*.4)}let Ee=[sm,rm,Ox,sm,rm];for(let[Xe,cn,_n]of re)for(let bn=0,Un=3+Math.floor(Y()*3);bn<Un;bn++){let On=.24+.06*Y();Vi(Ee[Math.floor(Y()*Ee.length)],Xe,cn-.35-bn*.62,_n,On,On*.88,On)}let Ke=new Je(new ns(.5,2.2),$h(di(96,420,(Xe,cn,_n)=>{Xe.fillStyle="#f3efe6",Xe.fillRect(0,0,cn,_n),Xe.fillStyle="#1b1b1b",Xe.font=`62px ${Jh}`,Xe.textAlign="center",Xe.textBaseline="middle",[..."\u65E0\u4E8B\u5C0F\u795E\u4ED9"].forEach((bn,Un)=>Xe.fillText(bn,cn/2,48+Un*80))})));Ke.position.set(45.8+2.3,Xt+3.4,-(21.3-2.4)),Ke.rotation.y=1.2,Q.add(Ke)}Et(Qe,13.5,27,Oe,Oe+.45,W-1.3,W-.25);for(let E=13.8;E<26.8;E+=.62)Vi(Ds,E,Oe+.95,W-.78,.42,.55,.42);for(let E of[16,16.9,17.8,18.7])mi(E,Oe+.03,W-2.1,ss);Et(Ut,5,27,Oe,12.6,W-.22,W,1),Et(ne,5,27,12.6,12.72,W-.3,W);for(let E=6.5;E<27;E+=3)qr(E,10.7,W-.25,.22,.42);let cm={left:E=>E<1?k(0):E<rn[1]+Pn?jt:Oe,right:E=>E<ni?wi(N):E<zi?yn:Oe,back:()=>Oe},Kh=(E,z,Y,bt)=>{for(let Xt=1;Xt<z.length;Xt++){let[$t,re]=[z[Xt-1],z[Xt]],Ee=Y($t),Ke=Y(re),Xe=j($t[0],$t[1]),cn=j(re[0],re[1]);if(Math.max(Xe-Ee,cn-Ke)<.05)continue;let _n=[$t[0],Math.min(Ee,Xe)-.3,$t[1]],bn=[re[0],Math.min(Ke,cn)-.3,re[1]],Un=[re[0],Math.max(Ke,cn)+.15,re[1]],On=[$t[0],Math.max(Ee,Xe)+.15,$t[1]],_i=Math.hypot(re[0]-$t[0],re[1]-$t[1]),bs=[[0,_n[1]/3],[_i/3,bn[1]/3],[_i/3,Un[1]/3],[0,On[1]/3]];bt>0?Ei(E,_n,bn,Un,On,bs):Ei(E,bn,_n,On,Un,bs);let Ss=-(re[1]-$t[1])/_i*.2,Bs=(re[0]-$t[0])/_i*.2;Ei(et,[$t[0]-Ss,On[1],$t[1]-Bs],[re[0]-Ss,Un[1],re[1]-Bs],[re[0]+Ss,Un[1],re[1]+Bs],[$t[0]+Ss,On[1],$t[1]+Bs])}},Qh=(E,z,Y=Math.ceil(Math.hypot(z[0]-E[0],z[1]-E[1])/1.25))=>[...Array(Y+1)].map((bt,Xt)=>[E[0]+(z[0]-E[0])*Xt/Y,E[1]+(z[1]-E[1])*Xt/Y]);Kh(Lt,Qh([0,H],[0,W]),E=>cm.left(E[1]),1),Kh(ue,Qh([N,H],[N,W]),E=>cm.right(E[1]),-1),Kh(Lt,Qh([0,W],[N,W]),()=>Oe,1);for(let[E,z]of wr){let Y=0;for(let Xe of z)Y+=Xe.attributes.position.count;let bt=new Float32Array(Y*3),Xt=new Float32Array(Y*3),$t=new Float32Array(Y*2),re=0;for(let Xe of z)bt.set(Xe.attributes.position.array,re*3),Xt.set(Xe.attributes.normal.array,re*3),Xe.attributes.uv&&$t.set(Xe.attributes.uv.array,re*2),re+=Xe.attributes.position.count;let Ee=new Cn;Ee.setAttribute("position",new $n(bt,3)),Ee.setAttribute("normal",new $n(Xt,3)),Ee.setAttribute("uv",new $n($t,2)),Ee.computeBoundingSphere();let Ke=new Je(Ee,E);Ke.castShadow=!E.transparent&&E!==Fi&&E!==ji,Ke.receiveShadow=!E.transparent,Q.add(Ke)}{let E=new Rn,z=_e({color:"#c3302a",emissive:"#8f160f",emissiveIntensity:.55,roughness:.35}),Y=new Je(new Ii(1.5,24,16),z),bt=new Je(new co(1.32,3.2,24),z),Xt=new Je(new Ii(.62,16,12),_e({color:"#fff4dc",emissive:"#ffe3a8",emissiveIntensity:.6}));bt.rotation.x=Math.PI,bt.position.y=1.6,Y.position.y=3.9,Xt.position.set(0,3.9,1.2),E.add(bt,Y,Xt);let $t=J(25,11);E.position.set($t[0],X+15.5,$t[1]),E.userData={base:X+15.5,head:5.4},se.add(E),po=E}Er.set(g.n,X+15.5+5.4),g.modelNote="\u4E09\u7EF4\u6A21\u578B\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u548C\u822A\u62CD\u56FE\u5EFA\u9020\uFF1A\u4E00\u5C42\u767D\u8272\u8F6C\u89D2\u623F\u3001\u4E94\u95F4\u5E26\u77F3\u5899\u5C0F\u9662\u7684\u5BA2\u623F\u3001\u706F\u5149\u76F4\u68AF\u4E0E\u73BB\u7483\u95E8\u5927\u5802\uFF1B\u4E1C\u5934\u8336\u5BA4\u4E34\u8DEF\u4E00\u9762\u4E3A\u77F3\u6750\u52D2\u811A\u3001\u6728\u9970\u9762\u548C\u6728\u6846\u5927\u7A97\uFF0C\u5165\u6237\u77F3\u9636\u6CBF\u8336\u5BA4\u5411\u897F\u4E0A\u5230\u524D\u9662\uFF0C\u5916\u4FA7\u662F\u5927\u5757\u82B1\u5C97\u5CA9\u6321\u5899\u548C\u5C0F\u77F3\u50E7\u50CF\uFF1B\u8336\u5BA4\u4E1C\u5C71\u5899\u767D\u5899\u6DF1\u84DD\u52D2\u811A\uFF0C\u6302\u201C\u5C45\u4E4B\u6797\u201D\u7AD6\u533E\uFF0C\u9762\u671D\u505C\u8F66\u573A\uFF1B\u505C\u8F66\u573A\u671D\u5357\uFF0C\u4E00\u6392\u8F66\u4F4D\u5782\u76F4\u4E8E\u5317\u4FA7\u4E24\u7EA7\u6BDB\u77F3\u6321\u5899\uFF0C\u8F66\u5934\u671D\u5357\uFF0C\u5145\u7535\u6869\u6302\u5728\u6321\u5899\u4E0A\u3001\u6B63\u4E0A\u65B9\u662F\u53D1\u5149\u62DB\u724C\u201C\u5C45\u4E4B\u6797\u201D\u548C\u201C173 5664 8281\u3000\u9690\u4E8E\u5C71\u6797 \u5F52\u4E8E\u81EA\u7136\u201D\uFF1B\u6321\u5899\u4E0A\u65B9\u662F\u6709\u684C\u6905\u7684\u5E73\u53F0\uFF0C\u7531\u4E8C\u5C42\u6728\u5E73\u53F0\u7ECF\u5F27\u5F62\u706F\u5149\u697C\u68AF\u4E0A\u53BB\uFF0C\u518D\u6CBF\u77F3\u5899\u76F4\u68AF\u4E0A\u5230\u4E09\u5C42\uFF0C\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u957F\u5728\u4E09\u5C42\uFF1B\u4E8C\u5C42\u7EA2\u9676\u74E6\u5761\u9876\u5BA2\u623F\u548C\u5E73\u9876\u767D\u8272\u697C\uFF0C\u524D\u6709\u7F57\u6C49\u677E\u3001\u767D\u8272\u82B1\u6C60\u3001\u783E\u77F3\u6C40\u6B65\u4E0E\u6728\u5E73\u53F0\uFF1B\u4E09\u5C42\u5C4B\u9876\u9732\u53F0\u6709\u74E6\u5C4B\u9762\u4E0A\u7684\u6728\u8D28\u9636\u68AF\u5EA7\u3001\u6C34\u666F\u6C60\u548C\u6728\u683C\u6805\u6321\u5899\u58C1\u706F\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002"}}{let l=e.buildings.find(g=>g.osmId===541482372);if(l){let g=fs(...l.rectCenter,"\u767E\u5C81\u5BAB");g.position.y=l.base,g.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let v=l.width,S=l.depth,A=new Jt,I=[[-v/2-1,-S/2-1],[v/2+1,-S/2-1],[v/2+1,S/2+1],[-v/2-1,S/2+1]],N=[[-v*.14,-S*.2],[v*.14,-S*.2],[v*.14,S*.2],[-v*.14,S*.2]],W=I.map((k,j)=>[(k[0]+N[j][0])*.5,(k[1]+N[j][1])*.5]),H=(k,j)=>[k[0],j,k[1]],U=l.wallHeight+.4,J=U+3.1;for(let k=0;k<4;k++){let j=(k+1)%4;A.quad(H(I[k],U),H(I[j],U),H(W[j],J),H(W[k],J)),A.quad(H(W[k],J),H(W[j],J),H(N[j],U),H(N[k],U)),hn(g,[H(W[k],J+.08),H(W[j],J+.08)],"#4e564c")}A.mesh(ft("#7b8da2",{map:It,side:pn}),g);let X=new Jt;for(let k=0;k<4;k++){let j=(k+1)%4;X.quad(H(N[k],U-4),H(N[j],U-4),H(N[j],U),H(N[k],U),"#c7c4b4")}X.mesh(ft("#ffffff",{vertexColors:!0,side:pn}),g),ye(g,0,U-4,0,v*.28,.15,S*.4,D);for(let k of[-1,1])for(let j=1;j<5;j++)ye(g,0,j*3,k*(S/2+.24),v,.2,.6,D)}}function _1(l,{double:g=!1,roofCol:v="#f0b52e",wallCol:S="#f2b33a"}={}){let A=fs(...l.rectCenter,l.name||l.precinct||l.templeGuess||"\u5BFA\u9662");A.userData.buildingId=l.id,A.position.y=l.base,A.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let I=Math.cos(A.rotation.y),N=Math.sin(A.rotation.y),W=(Ut,ue)=>[l.rectCenter[0]+Ut*I+ue*N,l.rectCenter[1]-Ut*N+ue*I],H=l.width/2,U=l.depth/2,J=Math.max(l.wallHeight,g?11:7.5),X=new Jt,k=new Jt,j=new Jt,Q=new Jt,ct=0;for(let[Ut,ue]of[[-H,-U],[H,-U],[H,U],[-H,U],[0,U],[0,-U]])ct=Math.min(ct,f(...W(Ut*1.1,ue*1.1))-l.base);let gt=.9;xn(X,-H-.6,H+.6,ct-.5,gt,-U-.6,U+.6,"#d8d0bc"),xn(X,-H-.75,H+.75,gt-.12,gt+.05,-U-.75,U+.75,"#c4bba5");for(let Ut=0;Ut<4;Ut++)xn(X,-3.2,3.2,ct-.5,gt-Ut*.22,U+.6+Ut*.38,U+.98+Ut*.38,"#d2cab5");let Bt=1.9,pt=H-Bt,qt=U-Bt,Yt=g?J*.56:J*.86;xn(k,-pt,pt,gt,Yt,-qt,qt,S);let wt="#b8332a",B=(Ut,ue,Lt,Wt)=>xn(k,Ut-.28,Ut+.28,Lt,Wt,ue-.28,ue+.28,wt),at=Math.max(2,Math.round(2*H/3.4)),Mt=Math.max(2,Math.round(2*U/3.4));for(let Ut=0;Ut<=at;Ut++){let ue=-H+.5+Ut*(2*H-1)/at;B(ue,-U+.5,gt,Yt),B(ue,U-.5,gt,Yt)}for(let Ut=1;Ut<Mt;Ut++){let ue=-U+.5+Ut*(2*U-1)/Mt;B(-H+.5,ue,gt,Yt),B(H-.5,ue,gt,Yt)}let st=(Ut,ue,Lt,Wt,ve)=>{xn(Q,Ut,ue,ve-.75,ve,Lt,Wt,"#2f6f6c"),xn(Q,Ut-.01,ue+.01,ve-.85,ve-.75,Lt-.01,Wt+.01,"#e2b64a")};st(-H+.2,H-.2,-U+.2,-U+.75,Yt),st(-H+.2,H-.2,U-.75,U-.2,Yt),st(-H+.2,-H+.75,-U+.2,U-.2,Yt),st(H-.75,H-.2,-U+.2,U-.2,Yt);let vt=Math.max(3,Math.min(7,Math.round(2*pt/3.4)|1)),dt=2*pt/vt;for(let Ut=0;Ut<vt;Ut++){let ue=-pt+Ut*dt+.25,Lt=-pt+(Ut+1)*dt-.25;xn(Q,ue,Lt,gt+.1,Math.min(Yt-1,gt+4.2),qt,qt+.08,"#8e2a20");for(let Wt=1;Wt<4;Wt++){let ve=gt+.1+Wt*(Math.min(Yt-1,gt+4.2)-gt-.1)/4;xn(Q,ue,Lt,ve-.04,ve+.04,qt+.08,qt+.12,"#d9ad4c")}xn(Q,(ue+Lt)/2-.04,(ue+Lt)/2+.04,gt+.1,Math.min(Yt-1,gt+4.2),qt+.08,qt+.12,"#d9ad4c")}function rt(Ut,ue,Lt,Wt,ve,Se=1.5){let $=Lt+Wt*.48,Rt=Lt+Wt,Tt=Math.max(1,Ut-ue*.62),zt=ue*.5,et=10,Vt=ne=>Se*Math.pow(ne,3),de=(ne,Ue)=>[ne,Lt+Vt(Math.max(Math.abs(ne)/Ut,Math.abs(Ue)/ue)),Ue];for(let ne of[-1,1])for(let Ue=0;Ue<et;Ue++){let Qe=-1+2*Ue/et,sn=-1+2*(Ue+1)/et;j.quad(de(Qe*Ut,ne*ue),de(sn*Ut,ne*ue),[sn*Tt,$,ne*zt],[Qe*Tt,$,ne*zt],ve)}for(let ne of[-1,1])for(let Ue=0;Ue<et;Ue++){let Qe=-1+2*Ue/et,sn=-1+2*(Ue+1)/et;j.quad(de(ne*Ut,Qe*ue),de(ne*Ut,sn*ue),[ne*Tt,$,sn*zt],[ne*Tt,$,Qe*zt],ve)}for(let ne of[-1,1])j.quad([-Tt,$,ne*zt],[Tt,$,ne*zt],[Tt+.15,Rt,0],[-Tt-.15,Rt,0],ve);for(let ne of[-1,1])k.tri([ne*Tt,$,-zt],[ne*Tt,$,zt],[ne*Tt,Rt,0],wt);xn(Q,-Tt-.4,Tt+.4,Rt-.15,Rt+.55,-.32,.32,br(ve,-.18));for(let ne of[-1,1])xn(Q,ne*(Tt+.1)-.35,ne*(Tt+.1)+.35,Rt,Rt+1.7,-.3,.3,"#c9952e"),xn(Q,ne*(Tt+.1)-(ne>0?.9:-.5),ne*(Tt+.1)+(ne>0?-.5:.9),Rt+1.2,Rt+1.7,-.26,.26,"#c9952e");for(let[ne,Ue]of[[-1,-1],[1,-1],[1,1],[-1,1]])xn(Q,ne*Ut-.18,ne*Ut+.18,Lt+Se-.05,Lt+Se+.45,Ue*ue-.18,Ue*ue+.18,br(ve,-.22))}let Pt=v,Ce=Math.max(l.roofRise||0,U*.55,3.5);if(g){let Ut=pt-.2,ue=qt-.2;xn(k,-Ut,Ut,Yt,J,-ue,ue,S);for(let zt=0;zt<=at;zt++){let et=-Ut+zt*2*Ut/at;xn(k,et-.22,et+.22,Yt+1.4,J,ue,ue+.06,wt),xn(k,et-.22,et+.22,Yt+1.4,J,-ue-.06,-ue,wt)}let Lt=H+1.3,Wt=U+1.3,ve=Yt+.2,Se=ve+1.9,$=10,Rt=zt=>1.1*Math.pow(zt,3),Tt=(zt,et)=>[zt,ve+Rt(Math.max(Math.abs(zt)/Lt,Math.abs(et)/Wt)),et];for(let zt of[-1,1])for(let et=0;et<$;et++){let Vt=-1+2*et/$,de=-1+2*(et+1)/$;j.quad(Tt(Vt*Lt,zt*Wt),Tt(de*Lt,zt*Wt),[de*Ut,Se,zt*ue],[Vt*Ut,Se,zt*ue],Pt)}for(let zt of[-1,1])for(let et=0;et<$;et++){let Vt=-1+2*et/$,de=-1+2*(et+1)/$;j.quad(Tt(zt*Lt,Vt*Wt),Tt(zt*Lt,de*Wt),[zt*Ut,Se,de*ue],[zt*Ut,Se,Vt*ue],Pt)}st(-Ut,Ut,ue,ue+.1,J),st(-Ut,Ut,-ue-.1,-ue,J),rt(Ut+1.6,ue+1.6,J,Ce,Pt,1.6)}else rt(H+1.4,U+1.4,Yt+.15,Ce,Pt,1.5);X.mesh(ft("#ffffff",{vertexColors:!0}),A),k.mesh(ft("#ffffff",{vertexColors:!0,map:Ne,side:pn}),A),j.mesh(ft("#ffffff",{vertexColors:!0,map:It,side:pn}),A),Q.mesh(ft("#ffffff",{vertexColors:!0,side:pn}),A)}for(let l of Cs){let g=e.buildings.find(v=>v.osmId===l);if(g){let v=g.ring,S=g.base-.4,A=3.9,I=g.base+A,N=new Jt,W=new Jt,H=0;v.forEach((vt,dt)=>{let rt=v[(dt+1)%v.length];H+=vt[0]*rt[1]-rt[0]*vt[1]});for(let vt=0;vt<v.length;vt++){let dt=v[vt],rt=v[(vt+1)%v.length],Pt=Math.hypot(rt[0]-dt[0],rt[1]-dt[1]);N.quad([dt[0],S,dt[1]],[rt[0],S,rt[1]],[rt[0],I,rt[1]],[dt[0],I,dt[1]],"#f6f7f5",[[0,S/.6],[Pt/.6,S/.6],[Pt/.6,I/.6],[0,I/.6]]);let Ce=(H>0?1:-1)*(rt[1]-dt[1])/Pt*.03,Ut=(H>0?-1:1)*(rt[0]-dt[0])/Pt*.03;N.quad([dt[0]+Ce,S,dt[1]+Ut],[rt[0]+Ce,S,rt[1]+Ut],[rt[0]+Ce,g.base+1.1,rt[1]+Ut],[dt[0]+Ce,g.base+1.1,dt[1]+Ut],"#9aa2a6",[[0,0],[Pt/.6,0],[Pt/.6,1.5/.6],[0,1.5/.6]]);let ue=Ce*12,Lt=Ut*12;W.quad([dt[0]+ue,I,dt[1]+Lt],[rt[0]+ue,I,rt[1]+Lt],[rt[0]+ue,I+.45,rt[1]+Lt],[dt[0]+ue,I+.45,dt[1]+Lt],"#6f7a80")}let U=new Jt;for(let vt of Qs.triangulateShape(v.map(dt=>new xe(dt[0],dt[1])),[]))U.tri(...vt.map(dt=>[v[dt][0],I+.3,v[dt][1]]),"#b9bec0");let J=v[g.front],X=v[(g.front+1)%v.length],k=Math.hypot(X[0]-J[0],X[1]-J[1]),j=(X[0]-J[0])/k,Q=(X[1]-J[1])/k,ct=(H>0?1:-1)*Q,gt=(H>0?-1:1)*j,Bt=document.createElement("canvas");Bt.width=1024,Bt.height=256;let pt=Bt.getContext("2d");pt.fillStyle="#1f5fae",pt.fillRect(0,0,1024,128),pt.fillStyle="#fff",pt.font='bold 84px "PingFang SC","Noto Sans SC",sans-serif',pt.textAlign="center",pt.textBaseline="middle",pt.fillText("\u516C\u5171\u5395\u6240  WC",512,68);let qt=(vt,dt,rt)=>{pt.fillStyle=dt,pt.fillRect(vt,128,128,128),pt.fillStyle="#fff",pt.beginPath(),pt.arc(vt+64,158,14,0,7),pt.fill(),rt?(pt.beginPath(),pt.moveTo(vt+64,174),pt.lineTo(vt+92,224),pt.lineTo(vt+36,224),pt.fill(),pt.fillRect(vt+52,224,8,22),pt.fillRect(vt+68,224,8,22)):(pt.fillRect(vt+48,174,32,46),pt.fillRect(vt+50,220,11,28),pt.fillRect(vt+67,220,11,28))};qt(0,"#1f5fae",!1),qt(128,"#d0342c",!0),pt.font='bold 92px "PingFang SC",sans-serif',pt.fillStyle="#1f5fae",pt.fillText("\u7537",320,194),pt.fillStyle="#d0342c",pt.fillText("\u5973",448,194);let Yt=new is(Bt);Yt.colorSpace=Fn,Yt.anisotropy=8;let wt=new Jt,B=(vt,dt,rt,Pt,Ce,Ut,ue,Lt)=>{let Wt=J[0]+j*dt+ct*Ut,ve=J[1]+Q*dt+gt*Ut;vt.quad([Wt-j*Pt/2,rt,ve-Q*Pt/2],[Wt+j*Pt/2,rt,ve+Q*Pt/2],[Wt+j*Pt/2,rt+Ce,ve+Q*Pt/2],[Wt-j*Pt/2,rt+Ce,ve-Q*Pt/2],ue,Lt)},at=Math.min(k*.7,7.5);B(wt,k/2,g.base+2.75,at,at/8,.08,"#ffffff",[[0,.5],[1,.5],[1,1],[0,1]]);for(let[vt,dt]of[[0,.27],[1,.73]]){let rt=k*dt;B(W,rt,g.base,1.5,2.35,.06,"#2f3a40"),B(W,rt,g.base,1.7,.12,.07,"#e9ece9"),B(W,rt-.85,g.base,.12,2.47,.07,"#e9ece9"),B(W,rt+.85,g.base,.12,2.47,.07,"#e9ece9"),B(wt,rt+(vt?-1.35:1.35),g.base+1.45,.62,.62,.09,"#ffffff",[[vt*.125,0],[vt*.125+.125,0],[vt*.125+.125,.5],[vt*.125,.5]])}B(wt,k*.27,g.base+2.42,.5,.25,.09,"#ffffff",[[.25,.08],[.375,.08],[.375,.42],[.25,.42]]),B(wt,k*.73,g.base+2.42,.5,.25,.09,"#ffffff",[[.375,.08],[.5,.08],[.5,.42],[.375,.42]]);let Mt=(()=>{let vt=document.createElement("canvas");vt.width=vt.height=64;let dt=vt.getContext("2d");dt.fillStyle="#fff",dt.fillRect(0,0,64,64),dt.fillStyle="#c9cfd2",dt.fillRect(0,0,64,3),dt.fillRect(0,0,3,64);let rt=new is(vt);return rt.wrapS=rt.wrapT=ao,rt.colorSpace=Fn,rt})(),st=new Rn;st.userData.placeId=xl(Object.keys(Hn).find(vt=>Hn[vt]===l)),Zt.add(st),In.push(st),N.mesh(ft("#ffffff",{vertexColors:!0,map:Mt,side:pn}),st),W.mesh(ft("#ffffff",{vertexColors:!0,side:pn}),st),U.mesh(ft("#ffffff",{vertexColors:!0,side:pn}),st),wt.mesh(new us({map:Yt,toneMapped:!1,side:pn,polygonOffset:!0,polygonOffsetFactor:-2}),st)}}{let v=li(-1372,-25),S=new Rn;S.position.set(-1372,v,-25),S.rotation.y=Math.atan2(10,-37),S.userData.placeId=xl("\u864E\u5F62\u5C71\u8F66\u7AD9"),Zt.add(S),In.push(S);let A=3,I=2.2,N=3.3,W=ft("#f6f4ee"),H=ft("#2a62c9"),U=ft("#33424a");ye(S,0,-.6,0,A*2+.6,.6,I*2+.6,ft("#c9c3b3")),ye(S,0,0,0,A*2,N,I*2,W),ye(S,0,N,0,A*2+.8,.35,I*2+.8,ft("#d8dcdc")),ye(S,0,N-.9,I+.03,A*2+.1,.75,.12,H),ye(S,-.9,.95,I+.02,1.6,1.15,.08,ft("#7fa4b5")),ye(S,-.9,.9,I+.2,1.9,.08,.4,U),ye(S,1.25,0,I+.02,1,2.2,.08,U);let J=document.createElement("canvas");J.width=512,J.height=96;let X=J.getContext("2d");X.fillStyle="#2a62c9",X.fillRect(0,0,512,96),X.fillStyle="#fff",X.font='bold 64px "PingFang SC","Noto Sans SC",sans-serif',X.textAlign="center",X.textBaseline="middle",X.fillText("\u552E \u7968 \u5904",256,52);let k=new is(J);k.colorSpace=Fn;let j=new Je(new ns(A*2-.4,.62),new us({map:k,toneMapped:!1}));j.position.set(0,N-.52,I+.1),S.add(j)}for(let l of Zo){let g=l.area>=600,v=l.osmId===609990009?"#D9A93A":l.roofColor;_1(l,{double:g,roofCol:Nt[v]||v,wallCol:Ht[l.wallColor]||l.wallColor||"#f2b33a"})}{let l=e.buildings.find(g=>g.name==="\u4E07\u4F5B\u5854");if(l){let g=fs(...l.center,"\u4E07\u4F5B\u5854");g.position.y=l.base;for(let v=0;v<7;v++){let S=6.2-v*.51;$e(g,0,v*4.3,0,S,3.5,le);let A=new co(S+1.4,1.4,8),I=new Je(A,le);I.position.y=v*4.3+4,g.add(I)}$e(g,0,30,0,.36,3,le)}}function M1(l,g=2){let v=l;for(let S=0;S<g&&v.length>2;S++){let A=[v[0]];for(let I=1;I<v.length;I++){let N=v[I-1],W=v[I];A.push([N[0]*.75+W[0]*.25,N[1]*.75+W[1]*.25],[N[0]*.25+W[0]*.75,N[1]*.25+W[1]*.75])}A.push(v.at(-1)),v=A}return v}function b1(l,g){let v=0,S=[];for(let H=1;H<l.length;H++){let U=Math.hypot(l[H][0]-l[H-1][0],l[H][1]-l[H-1][1]);S.push(U),v+=U}let A=Math.max(1,Math.round(v/g)),I=[l[0]],N=0,W=0;for(let H=1;H<A;H++){let U=v*H/A;for(;N<S.length-1&&W+S[N]<U;)W+=S[N],N++;let J=S[N]?(U-W)/S[N]:0,X=l[N],k=l[N+1];I.push([X[0]+(k[0]-X[0])*J,X[1]+(k[1]-X[1])*J])}return I.push(l.at(-1)),I}let Wl=new Map,Xl=8,S1=(l,g)=>Math.floor(l/Xl)+","+Math.floor(g/Xl);function mo(l,g,v,S=-1,A=!1){let I=null,N=v,W=Math.floor(l/Xl),H=Math.floor(g/Xl);for(let U=-1;U<=1;U++)for(let J=-1;J<=1;J++)for(let X of Wl.get(W+U+","+(H+J))||[]){if(X[7]===S)continue;let k=X[2]-X[0],j=X[3]-X[1],Q=k*k+j*j||1,ct=ai(((l-X[0])*k+(g-X[1])*j)/Q,0,1),gt=X[0]+k*ct,Bt=X[1]+j*ct,pt=Math.hypot(l-gt,g-Bt);pt<N&&(A||pt<X[6])&&(N=pt,I=[gt,Bt,X[4]+(X[5]-X[4])*ct,X[6],X[7]])}return I}let hh=0,Qd=[],tp=[],E1=(l,g)=>[(l+n/2)/n,1-(g+s/2)/s];function ep(l,g,v,S,A=null,{lift:I=.15,step:N=3,smooth:W=!0,level:H=!0,shoulder:U=2,bridge:J=!1}={}){let X=b1(W?M1(l):l,N).filter((B,at,Mt)=>!at||Math.hypot(B[0]-Mt[at-1][0],B[1]-Mt[at-1][1])>.05);if(X.length<2)return X;let k=g/2,j=A?Math.min(.6,g*.2):0,Q=X.length,ct=X.map(B=>li(B[0],B[1]));if(J){let B=dt=>mo(X[dt][0],X[dt][1],8)?.[2]??ct[dt],at=B(0),Mt=B(Q-1),st=0,vt=[0];for(let dt=1;dt<Q;dt++)vt.push(st+=Math.hypot(X[dt][0]-X[dt-1][0],X[dt][1]-X[dt-1][1]));ct=vt.map(dt=>at+(Mt-at)*dt/(st||1))}else if(H){let B=Math.max(1,Math.round(8/N));ct=ct.map((st,vt)=>{let dt=0,rt=0;for(let Pt=Math.max(0,vt-B);Pt<=Math.min(Q-1,vt+B);Pt++)dt+=ct[Pt],rt++;return dt/rt});let at=[0];for(let st=1;st<Q;st++)at.push(at[st-1]+Math.hypot(X[st][0]-X[st-1][0],X[st][1]-X[st-1][1]));let Mt=X.map((st,vt)=>{let dt=vt===0||vt===Q-1,rt=dt?mo(st[0],st[1],k+3,-1,!0):mo(st[0],st[1],k+2);return rt&&(dt||rt[3]>=k+.2)?rt[2]:null});for(let st of tp){let vt=-1,dt=k+1.5;for(let rt=0;rt<Q;rt++){let Pt=Math.hypot(X[rt][0]-st[0],X[rt][1]-st[1]);Pt<dt&&(dt=Pt,vt=rt)}vt>=0&&Mt[vt]==null&&(Mt[vt]=st[2])}ct=ct.map((st,vt)=>{if(Mt[vt]!=null)return Mt[vt];let dt=null,rt=15;for(let Ut=0;Ut<Q;Ut++)Mt[Ut]!=null&&Math.abs(at[Ut]-at[vt])<rt&&(rt=Math.abs(at[Ut]-at[vt]),dt=Mt[Ut]);if(dt==null)return st;let Pt=rt/15,Ce=Pt*Pt*(3-2*Pt);return dt+(st-dt)*Ce})}let gt=X.map((B,at)=>{let Mt=X[Math.max(0,at-1)],st=X[Math.min(Q-1,at+1)],vt=Math.hypot(st[0]-Mt[0],st[1]-Mt[1])||1;return[(st[0]-Mt[0])/vt,(st[1]-Mt[1])/vt]}),Bt=new Map,pt=B=>{if(!Bt.has(B)){let at,Mt;Bt.set(B,X.map((st,vt)=>{let dt=st[0]-gt[vt][1]*B,rt=st[1]+gt[vt][0]*B;return vt&&(dt-at)*gt[vt][0]+(rt-Mt)*gt[vt][1]<=0&&(dt=at,rt=Mt),at=dt,Mt=rt,[dt,rt]}))}return Bt.get(B)},qt=(B,at,Mt)=>{let[st,vt]=pt(at)[B];return[st,H?Mt:li(st,vt)+Mt-ct[B],vt]},Yt=B=>ct[B]+I,wt=B=>ct[B]+I-.04;for(let B=1;B<Q;B++)j&&(v.edge.quad(qt(B-1,-k,wt(B-1)),qt(B,-k,wt(B)),qt(B,-k+j,wt(B)),qt(B-1,-k+j,wt(B-1)),A),v.edge.quad(qt(B-1,k-j,wt(B-1)),qt(B,k-j,wt(B)),qt(B,k,wt(B)),qt(B-1,k,wt(B-1)),A)),v.fill.quad(qt(B-1,-k+j,Yt(B-1)),qt(B,-k+j,Yt(B)),qt(B,k-j,Yt(B)),qt(B-1,k-j,Yt(B-1)),S);for(let[B,at]of[[0,-1],[Q-1,1]]){let Mt=X[B],st=Math.atan2(gt[B][1],gt[B][0]),vt=(dt,rt,Pt)=>[Mt[0]+Math.cos(dt)*rt*at,Pt,Mt[1]+Math.sin(dt)*rt*at];for(let dt=0;dt<8;dt++){let rt=st-Math.PI/2+Math.PI*dt/8,Pt=st-Math.PI/2+Math.PI*(dt+1)/8;v.fill.tri([Mt[0],Yt(B),Mt[1]],vt(rt,k-j,Yt(B)),vt(Pt,k-j,Yt(B)),S),j&&v.edge.quad(vt(rt,k-j,wt(B)),vt(Pt,k-j,wt(B)),vt(Pt,k,wt(B)),vt(rt,k,wt(B)),A)}}if(J)for(let B of[-1,1])for(let at=1;at<Q;at++)v.edge.quad(qt(at-1,B*k,wt(at-1)),qt(at,B*k,wt(at)),qt(at,B*k,wt(at)-1),qt(at-1,B*k,wt(at-1)-1),"#cfc8b6");if(H&&v.skirt&&!J){Qd.push({s:X,h:ct,dir:gt,w:k,shoulder:U,lift:I,id:hh,L:v,off:pt}),tp.push([X[0][0],X[0][1],ct[0]],[X[Q-1][0],X[Q-1][1],ct[Q-1]]),An.lineCap=An.lineJoin="round",An.strokeStyle="#fff",An.lineWidth=(g+U*1.1)/n*mn,An.beginPath(),X.forEach((B,at)=>{let Mt=(B[0]+n/2)/n*mn,st=(B[1]+s/2)/s*mn;at?An.lineTo(Mt,st):An.moveTo(Mt,st)}),An.stroke();for(let B=1;B<Q;B++){let at=[X[B-1][0],X[B-1][1],X[B][0],X[B][1],ct[B-1],ct[B],k,hh],Mt=new Set;for(let st of[0,.25,.5,.75,1])Mt.add(S1(X[B-1][0]+(X[B][0]-X[B-1][0])*st,X[B-1][1]+(X[B][1]-X[B-1][1])*st));for(let st of Mt)Wl.has(st)||Wl.set(st,[]),Wl.get(st).push(at)}}return hh++,X}let jo={fill:"#62676b",edge:"#d6d1c4"},np={primary:{w:6.5,...jo},tertiary:{w:4.6,...jo},residential:{w:4,...jo},unclassified:{w:4,...jo},service:{w:3.4,...jo},bus_stop:{w:3,...jo},footway:{w:2.2,fill:"#d9d4c7",edge:"#9c9483"},path:{w:1.9,fill:"#e2bf84",edge:"#a27a45"},steps:{w:2.4,fill:"#cfc9bb",edge:"#8f8776"},alley:{w:1.2,fill:"#d3cec1",edge:"#8f887a"}},fh={primary:6,tertiary:5,residential:4,unclassified:4,service:3,bus_stop:3,footway:2,steps:2,alley:1,path:1},ip=()=>({edge:new Jt,fill:new Jt,skirt:new Jt}),ql=ip(),Yl=ip(),sp=new Jt,dh={edge:new Jt,fill:new Jt,skirt:null},w1=l=>[l.pts[0],l.pts.at(-1)].filter(g=>e.roads.some(v=>v!==l&&v.pts.some((S,A)=>A&&A<v.pts.length-1&&Math.hypot(S[0]-g[0],S[1]-g[1])<6||A&&(()=>{let I=v.pts[A-1],N=S[0]-I[0],W=S[1]-I[1],H=N*N+W*W||1,U=ai(((g[0]-I[0])*N+(g[1]-I[1])*W)/H,.05,.95);return Math.hypot(g[0]-I[0]-N*U,g[1]-I[1]-W*U)<2})()))).length;for(let l of e.roads)l._ends=w1(l);for(let l of[...e.roads].sort((g,v)=>!!g.bridge-!!v.bridge||(fh[v.kind]||3)-(fh[g.kind]||3)||g._ends-v._ends)){if(l.model==="stair")continue;let g=np[l.kind]||np.service,v=["steps","path","footway","alley"].includes(l.kind),S=Math.max(l.width,g.w),A=fh[l.kind]||3,I=ep(l.pts,S,v?Yl:ql,g.fill,g.edge,{lift:.14+A*.012+(l.drape?.12:0),step:l.drape?1:v?4:5,bridge:!!l.bridge,smooth:!l.bridge,level:!l.drape,shoulder:v?1.4:2.2});if(l.kind==="primary"||l.kind==="tertiary"){let N=I.map(W=>mo(W[0],W[1],1)?.[2]??li(W[0],W[1]));for(let W=0;W+1<I.length;W+=3){let H=(N[W]+N[W+1])/2+.14+A*.012+.03;sp.quad(...[[I[W],-.11],[I[W+1],-.11],[I[W+1],.11],[I[W],.11]].map(([U,J])=>{let X=[I[W+1][0]-I[W][0],I[W+1][1]-I[W][1]],k=Math.hypot(...X)||1;return[U[0]-X[1]/k*J,H,U[1]+X[0]/k*J]}),"#ffffff")}}if(l.kind==="steps"){let N=0;for(let W=1;W<I.length;W++){let H=I[W-1],U=I[W],J=Math.hypot(U[0]-H[0],U[1]-H[1]),X=-(U[1]-H[1])/J,k=(U[0]-H[0])/J;for(let j=(.7-N%.7)/J;j<1;j+=.7/J){let Q=H[0]+(U[0]-H[0])*j,ct=H[1]+(U[1]-H[1])*j,gt=S*.4,Bt=(mo(Q,ct,1)?.[2]??li(Q,ct))+.2+A*.012;hn(Ct,[[Q+X*gt,Bt,ct+k*gt],[Q-X*gt,Bt,ct-k*gt]],"#9c8a6c")}N+=J}}if(l.bridge)for(let N of[-1,1]){let W=l.pts.map((H,U)=>{let J=l.pts[Math.min(U+1,l.pts.length-1)]||H,X=l.pts[Math.max(0,U-1)],k=J[0]-X[0],j=J[1]-X[1],Q=Math.hypot(k,j)||1,ct=H[0]-j/Q*S/2*N,gt=H[1]+k/Q*S/2*N;return[ct,(mo(H[0],H[1],S)?.[2]??f(...H))+1.1,gt]});hn(se,W,"#ceccc0")}}for(let l of Qd){let{s:g,h:v,dir:S,w:A,shoulder:I,lift:N,id:W,L:H,off:U}=l,J=g.length,X=(Q,ct,gt)=>{let[Bt,pt]=U(ct)[Q];return[Bt,gt??li(Bt,pt),pt]},k=Q=>{let ct=mo(Q[0],Q[2],12,W);return ct&&(Q[1]=Math.min(Q[1],ct[2]-.15)),Q},j=(Q,ct,gt,Bt)=>H.skirt.quad(...[Q,ct,gt,Bt].map(k),"#ffffff",[Q,ct,gt,Bt].map(pt=>E1(pt[0],pt[2])));for(let Q of[-1,1])for(let ct=1;ct<J;ct++)j(X(ct-1,Q*A,v[ct-1]+N-.06),X(ct,Q*A,v[ct]+N-.06),X(ct,Q*(A+I)),X(ct-1,Q*(A+I)));for(let[Q,ct]of[[0,-1],[J-1,1]]){let gt=g[Q],Bt=S[Q],pt=Math.atan2(Bt[1],Bt[0]),qt=v[Q]+N-.06;for(let Yt=0;Yt<8;Yt++){let wt=pt-Math.PI/2+Math.PI*Yt/8,B=pt-Math.PI/2+Math.PI*(Yt+1)/8,at=st=>[gt[0]+Math.cos(st)*A*ct,qt,gt[1]+Math.sin(st)*A*ct],Mt=st=>{let vt=gt[0]+Math.cos(st)*(A+I)*ct,dt=gt[1]+Math.sin(st)*(A+I)*ct;return[vt,li(vt,dt),dt]};j(at(wt),at(B),Mt(B),Mt(wt))}}}En.needsUpdate=!0;for(let l of e.water)ep(l.pts,l.kind==="river"?5:1.8,dh,"#5fb4dc",l.kind==="river"?"#3f8fbd":null,{lift:.1,step:5,level:!1});let go=l=>new us({vertexColors:!0,side:pn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:l}),rp=new us({map:kn,color:"#d9d9d9",side:pn});ql.skirt.mesh(rp,At),Yl.skirt.mesh(rp,Ct),ql.edge.mesh(go(-2),At),Yl.edge.mesh(go(-2),Ct),dh.edge.mesh(go(-2),At),dh.fill.mesh(go(-4),At),Yl.fill.mesh(go(-4),Ct),ql.fill.mesh(go(-6),At),sp.mesh(go(-8),At);for(let l of e.areas.filter(g=>g.kind==="water")){let g=new Jt;for(let v of l.triangles)g.tri(...v.map(S=>[S[0],f(...S)+.3,S[1]]),"#6b9290");g.mesh(ft("#ffffff",{vertexColors:!0,roughness:.25,side:pn}),At)}Gt("#load-text").textContent="\u94FA\u8BBE\u5C71\u6797\u3001\u7F06\u8F66\u4E0E\u5730\u70B9\u6807\u8BB0",await y1();let T1=e.places.filter(l=>["\u4E0A\u95F5\u56ED","\u4E2D\u95F5\u56ED","\u4E0B\u95F5\u56ED","\u95F5\u56ED"].includes(l.n)).map(l=>[l.x,l.z]);function A1(l,g,v,S){if(v<420||v>1e3||S>1.1)return 0;let A=1e9;for(let[I,N]of T1)A=Math.min(A,Math.hypot(l-I,g-N));return A<900?.55:v<760&&A<2600?.12:0}let ph=[],$l=[],sr=Ui(892),op=ir?3600:16e3;for(let l=0;l<op*8&&$l.length<op;l++){let g=(sr()-.5)*n*.998,v=(sr()-.5)*s*.998,S=f(g,v),A=p(S);if(an(g,v)||A<100||A>1310)continue;let I=Math.hypot(f(g+10,v)-f(g-10,v),f(g,v+10)-f(g,v-10))/20/u;if(I>1.7&&sr()<.84)continue;let N=te(g,v,A);if(sr()>.06+.94*N*N)continue;let W=(6.5+sr()*6.7)*(N>.6?1.15:.9),H=A1(g,v,A,I);if(H&&sr()<H){ph.push({x:g,z:v,h:S,s:9+sr()*4,r:sr()});continue}$l.push({x:g,z:v,h:S,s:W,r:sr(),pine:sr()<.18+(A>800?.25:0)})}let xo=3,ap=(l,g)=>Math.min(xo-1,Math.max(0,Math.floor((l+n/2)/n*xo)))*xo+Math.min(xo-1,Math.max(0,Math.floor((g+s/2)/s*xo)));function Za(){let l=new Du(1,0);l.deleteAttribute("normal"),l.deleteAttribute("uv");let g=Gg(l);return g.setAttribute("normal",g.getAttribute("position").clone()),g}let Zl=O(Br[hi].hiShapes),R1=ft("#686854"),C1=ft("#ffffff"),P1=ft("#ffffff"),L1=ft("#ffffff",{roughness:.85}),mh=ir?1:4,lp=ir?1.35:1,Ja=[],gh=[...Array(xo*xo)].map(()=>({list:[],bamboo:[]}));for(let l of $l)gh[ap(l.x,l.z)].list.push(l);for(let l of ph)gh[ap(l.x,l.z)].bamboo.push(l);let Oi=new yi,Ko=new on,Jl=(l,g,v,S)=>{if(!v)return null;let A=new Or(l,g,v);return A.receiveShadow=S,pe.add(A),A};for(let l of gh){let g=l.list,v=[0],S=[0];for(let k of g)v.push(v.at(-1)+(k.pine?0:1)),S.push(S.at(-1)+(k.pine?1:0));let A=Jl(Zl.trunk,R1,g.length,!1),I=Jl(Zl.leaf,C1,v.at(-1),!0),N=Jl(Zl.pine,P1,S.at(-1)*2,!0),W=Jl(Zl.bamboo,L1,l.bamboo.length*mh,!0),H=0,U=0,J=0,X=0;for(let k of g){Oi.position.set(k.x,k.h+k.s*.35,k.z),Oi.rotation.set(0,k.r*6.28,0),Oi.scale.set(1,k.s*.7,1),Oi.updateMatrix(),A.setMatrixAt(H++,Oi.matrix);for(let j=0;j<2;j++)k.pine?(Oi.position.set(k.x,k.h+k.s*(.68+j*.36),k.z),Oi.scale.set(k.s*(.5-j*.12),k.s*.91,k.s*(.5-j*.12)),Ko.set(k.r>.5?"#2e7a52":"#3d8c5a"),Oi.updateMatrix(),N.setMatrixAt(J,Oi.matrix),N.setColorAt(J++,Ko)):j||(Oi.position.set(k.x,k.h+k.s*.72,k.z),Oi.scale.set(k.s*.74,k.s*.5,k.s*.72),Ko.set(k.r<.05?"#f0b23e":k.r>.965?"#e86a3f":["#5aa646","#78bb4e","#3f8f45","#93c95a"][Math.floor(k.r*4)]),Oi.updateMatrix(),I.setMatrixAt(U,Oi.matrix),I.setColorAt(U++,Ko))}for(let k of l.bamboo)for(let j=0;j<mh;j++){let Q=k.r*6.28+j*1.9,ct=j?2.2+(k.r*97+j*13)%1*1.8:0;Oi.position.set(k.x+Math.cos(Q)*ct,k.h+k.s*(.6-.05*j),k.z+Math.sin(Q)*ct),Oi.rotation.set(Math.sin(Q)*.22,0,Math.cos(Q)*.22),Oi.scale.set((2.1+.4*(j*7%3))*lp,k.s*.46*(1-.06*j),(2.1+.4*(j*5%3))*lp),Oi.updateMatrix(),W.setMatrixAt(X,Oi.matrix),Ko.set(["#8cc25a","#99ca62","#7fb852","#a6d16c"][(j+Math.floor(k.r*4))%4]),W.setColorAt(X++,Ko)}for(let k of[A,I,N,W])k&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),k.computeBoundingSphere());Ja.push({trunk:A,crown:I,cone:N,bam:W,n:g.length,leafPre:v,pinePre:S,nb:l.bamboo.length})}function I1(l){for(let g of Ja){let v=Math.round(l*g.n);g.trunk&&(g.trunk.count=v),g.crown&&(g.crown.count=g.leafPre[v]),g.cone&&(g.cone.count=2*g.pinePre[v]),g.bam&&(g.bam.count=Math.round(l*g.nb)*mh)}}let cp=null;function up(){let l=Br[hi],g=cp??(l.forest>0&&!vr);pe.visible=g,Gt("#layer-trees").checked=g,g&&I1(l.forest||1)}function D1(l){let g=O(l);for(let v of Ja)v.trunk&&(v.trunk.geometry=g.trunk),v.crown&&(v.crown.geometry=g.leaf),v.cone&&(v.cone.geometry=g.pine),v.bam&&(v.bam.geometry=g.bamboo);Pe&&(Pe.geometry=g.lantern)}function hp(){let l=Br[hi];M.setCeiling(C(),!0),q(!1),mt=!0,_t.traverse(v=>{v.isMesh&&v.material&&!Array.isArray(v.material)&&(v.material=be(v.material,l.pbr))}),document.documentElement.classList.toggle("lite",!l.blur),D1(l.hiShapes),up();for(let v of Ja)v.bam&&(v.bam.visible=l.bamboo&&!vr);dp=vr?12:l.labelCap;let g=L();x.shadowMap.enabled!==g&&(x.shadowMap.enabled=we.castShadow=g,_t.traverse(v=>{if(v.material)for(let S of[].concat(v.material))S.needsUpdate=!0}))}let xh=[];for(let l of e.cables){let g=l.pts[0],v=l.pts.at(-1),S=Math.hypot(v[0]-g[0],v[1]-g[1]),A=[];for(let H=0;H<=90;H++){let U=H/90,J=g[0]+(v[0]-g[0])*U,X=g[1]+(v[1]-g[1])*U,k=Math.max(f(J,X)+13,f(...g)*(1-U)+f(...v)*U+23-Math.sin(U*Math.PI)*S*.017);A.push(new V(J,k,X))}let I=new Oo(A),N=-(v[1]-g[1])/S*2,W=(v[0]-g[0])/S*2;for(let H of[-1,1])hn(se,A.map(U=>[U.x+N*H,U.y,U.z+W*H]),"#3e514c");for(let H of[.2,.43,.67,.84]){let U=I.getPoint(H),J=f(U.x,U.z);$e(se,U.x,J,U.z,.6,U.y-J,D),ye(se,U.x,U.y-1,U.z,10,.65,1.2,D)}for(let H=0;H<6;H++){let U=new Rn;ye(U,0,0,0,3.6,2.6,2.4,he),ye(U,0,1,0,3.7,1,2.45,We),ye(U,0,2.8,0,.2,3,.2,St),se.add(U),xh.push({g:U,curve:I,phase:H/6,kind:"cable"})}}for(let l of e.funicular){let g=[];for(let I=1;I<l.pts.length;I++){let N=l.pts[I-1],W=l.pts[I],H=Math.ceil(Math.hypot(W[0]-N[0],W[1]-N[1])/3);for(let U=0;U<H;U++){let J=U/H,X=N[0]+(W[0]-N[0])*J,k=N[1]+(W[1]-N[1])*J;g.push(new V(X,f(X,k)+.8,k))}}let v=l.pts.at(-1);g.push(new V(v[0],f(...v)+.8,v[1]));let S=new Oo(g);for(let I of[-1,1])hn(se,g.map(N=>[N.x,N.y,N.z+I*.8]),"#dad8c3");let A=new Rn;ye(A,0,0,0,7,2.5,2.4,ft("#eee8d8")),ye(A,0,.8,0,6.8,1.2,2.45,We),ye(A,0,2.3,0,7,.45,2.6,he),se.add(A),xh.push({g:A,curve:S,phase:.4,kind:"funicular"})}{let l=[[/厕|洗手亭/,"wc"],[/停车场/,"park"],[/索道|缆车/,"cable"],[/加油站/,"fuel"],[/充电站/,"charge"],[/车站|客运站/,"bus"],[/售票|检票/,"ticket"],[/游客服务/,"info"],[/卫生院|医院/,"hospital"],[/药房|药堂/,"pharmacy"],[/派出所|公安|警/,"police"],[/小学|幼儿园|学校/,"school"],[/邮政|邮局/,"post"],[/银行/,"bank"]],g={wc:["#2f7fd0","WC"],park:["#2a62c9","P"],cable:["#7a52c2","\u7F06"],fuel:["#d9432f","\u6CB9"],charge:["#13a07a","\u7535"],bus:["#1d9a5b","bus"],ticket:["#e08a1e","\u7968"],info:["#2b8fd6","i"],hospital:["#ffffff","+r"],pharmacy:["#ffffff","+g"],police:["#1f4fa3","\u8B66"],school:["#e5a72e","\u5B66"],post:["#1a8a4a","\u90AE"],bank:["#c0392b","\xA5"]},v=Object.keys(g),S=document.createElement("canvas");S.width=S.height=512;let A=S.getContext("2d");v.forEach((Q,ct)=>{let[gt,Bt]=g[Q],pt=ct%4*128,qt=Math.floor(ct/4)*128;A.fillStyle=gt,A.fillRect(pt,qt,128,128),A.strokeStyle="rgba(0,0,0,.18)",A.lineWidth=6,A.strokeRect(pt+3,qt+3,122,122),A.fillStyle="#fff",A.textAlign="center",A.textBaseline="middle",Bt==="+r"||Bt==="+g"?(A.fillStyle=Bt==="+r"?"#d8312a":"#1f9a52",A.fillRect(pt+50,qt+22,28,84),A.fillRect(pt+22,qt+50,84,28)):Bt==="bus"?(A.beginPath(),A.roundRect(pt+22,qt+26,84,66,10),A.fill(),A.fillStyle=gt,A.fillRect(pt+30,qt+36,68,24),A.fillStyle="#fff",A.beginPath(),A.arc(pt+42,qt+98,10,0,7),A.arc(pt+86,qt+98,10,0,7),A.fill()):(A.font=`bold ${Bt.length>1&&/^[A-Z]/.test(Bt)?64:Bt==="i"?92:76}px "PingFang SC","Noto Sans SC",sans-serif`,A.fillText(Bt,pt+64,qt+68))});let I=new is(S);I.colorSpace=Fn,I.anisotropy=8;let N=new Jt,W=new Jt,H=new Jt,U=(Q,ct,gt)=>{let Bt=!1;for(let pt=0,qt=gt.length-1;pt<gt.length;qt=pt++){let Yt=gt[pt],wt=gt[qt];Yt[1]>ct!=wt[1]>ct&&Q<(wt[0]-Yt[0])*(ct-Yt[1])/(wt[1]-Yt[1])+Yt[0]&&(Bt=!Bt)}return Bt},J=(Q,ct)=>{let gt=null,Bt=40;for(let pt of e.roads)if(!["footway","path","steps"].includes(pt.kind))for(let qt=1;qt<pt.pts.length;qt++){let Yt=pt.pts[qt-1],wt=pt.pts[qt],B=wt[0]-Yt[0],at=wt[1]-Yt[1],Mt=B*B+at*at||1,st=ai(((Q-Yt[0])*B+(ct-Yt[1])*at)/Mt,0,1),vt=Yt[0]+B*st,dt=Yt[1]+at*st,rt=Math.hypot(Q-vt,ct-dt);rt<Bt&&(Bt=rt,gt={x:vt,z:dt,ux:B/Math.sqrt(Mt),uz:at/Math.sqrt(Mt)})}return gt},X=(Q,ct,gt,Bt,pt,qt,Yt,wt)=>{let B=[[ct,Bt,qt],[gt,Bt,qt],[gt,Bt,Yt],[ct,Bt,Yt],[ct,pt,qt],[gt,pt,qt],[gt,pt,Yt],[ct,pt,Yt]];for(let at of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])Q.quad(B[at[0]],B[at[1]],B[at[2]],B[at[3]],wt)},k=(Q,ct,gt,Bt,pt,qt,Yt,wt,B,at)=>{let Mt=-pt,st=Bt,vt=(rt,Pt,Ce)=>[ct+Bt*rt+Mt*Pt,Ce,gt+pt*rt+st*Pt],dt=[vt(-qt,-Yt,wt),vt(qt,-Yt,wt),vt(qt,Yt,wt),vt(-qt,Yt,wt),vt(-qt,-Yt,B),vt(qt,-Yt,B),vt(qt,Yt,B),vt(-qt,Yt,B)];for(let rt of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])Q.quad(dt[rt[0]],dt[rt[1]],dt[rt[2]],dt[rt[3]],at)};for(let Q of e.places){if(Q.category!=="service"&&Q.category!=="transport")continue;let ct=l.find(([Lt])=>Lt.test(Q.n))?.[1];if(!ct||/公司|营业厅/.test(Q.n)||Hn[Q.n])continue;let gt=v.indexOf(ct),Bt=gt%4/4,pt=1-Math.floor(gt/4)/4,qt=[[Bt+.004,pt-.246],[Bt+.246,pt-.246],[Bt+.246,pt-.004],[Bt+.004,pt-.004]],Yt=e.buildings.find(Lt=>Math.abs(Lt.rectCenter[0]-Q.x)<40&&Math.abs(Lt.rectCenter[1]-Q.z)<40&&U(Q.x,Q.z,Lt.ring)),wt=li(Q.x,Q.z),B=Yt?Cs.has(Yt.osmId)?Yt.base+4.2:Yt.base+Yt.wallHeight+(Yt.roofRise||0):wt,at=5.5,Mt=B+(Yt?1.5:7),st=at/2;X(W,Q.x-.18,Q.x+.18,Yt?B-.5:wt,Mt,Q.z-.18,Q.z+.18,"#5b6066");let vt=Q.x-st,dt=Q.x+st,rt=Q.z-st,Pt=Q.z+st,Ce=Mt,Ut=Mt+at;N.quad([vt,Ce,Pt],[dt,Ce,Pt],[dt,Ut,Pt],[vt,Ut,Pt],"#ffffff",qt),N.quad([dt,Ce,rt],[vt,Ce,rt],[vt,Ut,rt],[dt,Ut,rt],"#ffffff",qt),N.quad([dt,Ce,Pt],[dt,Ce,rt],[dt,Ut,rt],[dt,Ut,Pt],"#ffffff",qt),N.quad([vt,Ce,rt],[vt,Ce,Pt],[vt,Ut,Pt],[vt,Ut,rt],"#ffffff",qt);let ue=[[Bt+.12,pt-.12],[Bt+.13,pt-.12],[Bt+.13,pt-.13],[Bt+.12,pt-.13]];if(N.quad([vt,Ut,Pt],[dt,Ut,Pt],[dt,Ut,rt],[vt,Ut,rt],"#ffffff",ue),ct==="bus"&&Q.n!=="\u4E09\u89D2\u6D32\u8F66\u7AD9"){let Lt=J(Q.x,Q.z);if(Lt){let Wt=Lt.x,ve=Lt.z,Se=li(Wt,ve)+.45;k(H,Wt,ve,Lt.ux,Lt.uz,4.6,1.25,Se,Se+2.9,"#2fae6a"),k(H,Wt,ve,Lt.ux,Lt.uz,4.62,1.27,Se+1.55,Se+2.45,"#2b3a40"),k(H,Wt,ve,Lt.ux,Lt.uz,4.5,1.2,Se+2.9,Se+3.1,"#f4f1e8");for(let $ of[-2.9,2.9])for(let Rt of[-1,1]){let Tt=Wt+Lt.ux*$-Lt.uz*1.2*Rt,zt=ve+Lt.uz*$+Lt.ux*1.2*Rt;k(H,Tt,zt,Lt.ux,Lt.uz,.5,.18,Se-.45,Se+.5,"#2a2a2a")}}}if(ct==="fuel"){let Lt=wt+5.2;X(H,Q.x-6,Q.x+6,Lt,Lt+.8,Q.z-4.5,Q.z+4.5,"#f4f1e8"),X(H,Q.x-6.05,Q.x+6.05,Lt+.15,Lt+.55,Q.z-4.55,Q.z+4.55,"#d9432f");for(let[Wt,ve]of[[-5,-3.5],[5,-3.5],[-5,3.5],[5,3.5]])X(H,Q.x+Wt-.2,Q.x+Wt+.2,wt,Lt,Q.z+ve-.2,Q.z+ve+.2,"#e8e4da");for(let Wt of[-2.2,2.2])X(H,Q.x+Wt-.5,Q.x+Wt+.5,wt,wt+1.9,Q.z-.35,Q.z+.35,"#d9432f")}}let j=new Rn;se.add(j),Jn.push(N.mesh(new us({map:I,toneMapped:!1}),j),W.mesh(ft("#ffffff",{vertexColors:!0}),j)),H.p.length&&H.mesh(ft("#ffffff",{vertexColors:!0,side:pn}),j)}for(let[l,g]of ge){let v=new Cn;v.setAttribute("position",new tn(g.p,3)),v.setAttribute("color",new tn(g.c,3)),l.add(new No(v,new lo({vertexColors:!0})))}if(_){let l=s1(_,ft);Zt.add(l),In.push(l),Er.set(y.n,_.floor+7.5)}for(let l of e.siteModels||[])if(l.kind==="basketball-half-court"){let g=r1(l,li,ft);Zt.add(g),In.push(g)}{let l=new Map,g=A=>[A.type,A.color?.getHexString(),A.emissive?.getHexString(),A.emissiveIntensity,A.roughness,A.metalness,A.opacity,A.transparent,A.side,A.map?.uuid,A.emissiveMap?.uuid,A.vertexColors,A.flatShading,A.depthWrite,A.depthTest,A.alphaTest,A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits,A.fog,A.toneMapped].join("/"),v=A=>{let I=g(A);return l.has(I)||l.set(I,A),l.get(I)},S=A=>{for(let N of[...A.children])!N.isMesh&&N.children.length&&S(N);let I=new Map;for(let N of A.children){if(!N.isMesh||N.isInstancedMesh||N.isSkinnedMesh||Array.isArray(N.material)||N.children.length||!N.visible||Object.keys(N.geometry.morphAttributes).length)continue;N.material=v(N.material);let W=N.geometry,H=g(N.material)+"|"+Object.keys(W.attributes).sort().join()+"|"+!!W.index+"|"+N.castShadow+N.receiveShadow+"|"+N.renderOrder;I.has(H)||I.set(H,[]),I.get(H).push(N)}for(let N of I.values()){if(N.length<2)continue;let W=ho(N.map(U=>(U.matrixAutoUpdate&&U.updateMatrix(),U.geometry.clone().applyMatrix4(U.matrix))));if(!W)continue;let H=new Je(W,N[0].material);H.castShadow=N[0].castShadow,H.receiveShadow=N[0].receiveShadow,H.renderOrder=N[0].renderOrder;for(let U of N)A.remove(U);A.add(H)}};for(let A of Zt.children)A.isGroup&&S(A)}for(let l of In)Si.push(l);let yh=[];if(x.capabilities.isWebGL2||x.extensions.has("OES_element_index_uint")){let l=[hs,...Zt.children.filter(g=>g.isMesh&&!g.isInstancedMesh&&!g.material.transparent&&!g.children.length&&g.geometry.attributes.position.count>3e3)];for(let g of l){let v=o1(g);v&&yh.push(v)}}At.traverse(l=>{l.isMesh&&(l.updateMatrix(),l.matrixAutoUpdate=!1)}),Ve?.applyTo(At);let rr=e.places.map(l=>({...l})),fp=new Map(rr.map(l=>[l.n,l])),U1=new Map(rr.map(l=>[l.placeId,l])),vh=l=>l.quality?.startsWith("legacy")||["overture","unverified_listing","derived_area","owner_reported"].includes(l.quality),Zi=null,jl="all",Qo="",N1=0,Kl=0,dp=null,O1={temple:"\u5BFA",hotel:"\u5BBF",transport:"\u884C",nature:"\u5C71",sight:"\u666F",village:"\u6751",service:"\u516C"},F1={temple:["temple"],sight:["sight","nature","village"],service:["service","transport"]},pp=hm(rr),or=rr.find(l=>l.featured),B1=l=>l.quality==="owner_reported"?mm:l.featured?"\u4E1A\u4E3B\u63D0\u4F9B\u5B9E\u62CD \xB7 \u4F4D\u7F6E\u6309\u95E8\u724C\u4F30\u8BA1":l.qualityLabel||{converted_listing:"\u643A\u7A0B\u516C\u5F00\u5750\u6807 \xB7 \u5DF2\u6362\u7B97",mapped:"OpenStreetMap \u5730\u56FE\u8BB0\u5F55",multi_source:"\u591A\u4E2A\u5E73\u53F0\u5750\u6807\u76F8\u4E92\u5370\u8BC1",platform_listing:"\u516C\u5F00\u5E73\u53F0\u5750\u6807 \xB7 \u5355\u4E00\u6765\u6E90",unverified_listing:"\u5355\u4E00\u5E73\u53F0\u6536\u5F55 \xB7 \u4F4D\u7F6E\u4E0E\u8425\u4E1A\u72B6\u6001\u5F85\u6838",derived_area:"\u7531\u95E8\u724C\u5730\u5740\u8303\u56F4\u63A8\u7B97",overture:"\u516C\u5F00\u5730\u56FE\u8BB0\u5F55 \xB7 \u5F85\u590D\u6838",legacy_osm:"\u65E7\u7248\u5730\u56FE\u70B9 \xB7 \u5F85\u590D\u6838",user_confirmed:"\u7528\u6237\u5B9E\u5730\u786E\u8BA4"}[l.quality]||"\u65E7\u7248\u4F30\u8BA1\u4F4D\u7F6E \xB7 \u5F85\u6838",Ql=new Map;for(let l of e.buildings){let g=Math.floor(l.center[0]/60)+","+Math.floor(l.center[1]/60);Ql.has(g)||Ql.set(g,[]),Ql.get(g).push(l)}function z1(l,g=20){let v=null,S=g,A=Math.floor(l.x/60),I=Math.floor(l.z/60);for(let N=-1;N<=1;N++)for(let W=-1;W<=1;W++)for(let H of Ql.get(A+N+","+(I+W))||[]){let U=Math.hypot(l.x-H.center[0],l.z-H.center[1]);U<S&&(v=H,S=U)}return v}let mp=new Map(e.buildings.map(l=>[l.id,l])),k1='<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.2H9.6V20H5a1 1 0 0 1-1-1z"/></svg>',H1={featured:[14.85,9.5,48,39],area:[16.5,11.5,4,15],major:[14.04,8.8,34,34],small:[10.71,6.6,24,27],road:[10.2,6.2,18,20],plain:[12.24,7.5,29,31]};function V1(l,g){let[v,S,A,I]=H1[["featured","area","major","small","road"].find(W=>l.includes(W))||"plain"],N=A;for(let W of g)N+=W.codePointAt(0)>=11904?v:S;return[Math.ceil(N),I]}function _h(l,g,v,S){let A=Te("div","maplabel pin "+g);l.placeId&&(A.dataset.placeId=l.placeId),l.stem=g.includes("featured")?9:g.includes("area")||g.includes("road")?0:7;let I=Te("button","");if(I.type="button",I.tabIndex=-1,l.featured){let W=Te("span","lb-icon");W.innerHTML=k1,I.append(W)}I.append(v),S&&(I.onclick=S),A.append(I,Te("i"));let N=new Wo(A);return N.center.set(.5,1),l.label=N,l.el=A,[l.labelWidth,l.labelHeight]=V1(g,v),N}for(let l of rr){if(!Number.isFinite(l.x)||!Number.isFinite(l.z)||!(l.searchable||l.featured))continue;let g=(l.featured?"featured ":"")+"c-"+l.category+(l.p===1&&!l.featured?" major":"")+(vh(l)?" estimated":"")+(l.category==="village"?" area":""),v=_h(l,g,l.displayName||l.shortName||l.n,()=>yo(l,!1));l.tier=l.featured||l.p===1?2:l.category==="temple"&&l.story?1:0;let S=l.n==="\u767E\u5C81\u5BAB"?e.buildings.find(I=>I.osmId===541482372):Hn[l.n]?e.buildings.find(I=>I.osmId===Hn[l.n]):null,A=S||l.buildingId&&mp.get(l.buildingId)||z1(l,l.featured?12:35);l.top=Er.get(l.n)??(Cs.has(S?.osmId)?S.base+4.4:l.category==="village"?f(l.x,l.z)+40:A?A.base+A.wallHeight+A.roofRise:f(l.x,l.z)+(l.category==="temple"?22:l.featured?9:11)),v.position.set(S?S.center[0]:l.x,l.top+5,S?S.center[1]:l.z),l.nearest=A,l.limit=l.featured||l.p===1?1/0:l.category==="village"?2600:l.category==="temple"||l.p<=2?3600:1900}let tc=[];for(let l of rr)for(let g of l.halls||[]){let v={n:g.n,x:g.x,z:g.z,p:5,parent:l,limit:300,hall:!0};_h(v,"small hall",g.n,()=>yo(l,!1)),v.top=f(g.x,g.z)+9,v.label.position.set(g.x,v.top+4,g.z),tc.push(v)}{let l=new Map;for(let g of e.roads){if(!g.name||g.pts.length<2)continue;let v=0;for(let S=1;S<g.pts.length;S++)v+=Math.hypot(g.pts[S][0]-g.pts[S-1][0],g.pts[S][1]-g.pts[S-1][1]);(!l.has(g.name)||l.get(g.name).len<v)&&l.set(g.name,{r:g,len:v})}for(let[g,{r:v}]of l){let S=v.pts[Math.floor(v.pts.length/2)],A={n:g,x:S[0],z:S[1],p:4,limit:2200,road:!0};_h(A,"road",g.replace(/\s*\(.*\)$/,""),null),A.top=f(S[0],S[1]),A.label.position.set(S[0],A.top+3,S[1]),tc.push(A)}}let G1=rr.concat(tc).filter(l=>l.label);function Gs(l,g,v=900,S=145,A=57){let I=new V(l,f(l,g)*At.scale.y,g),N=S*Math.PI/180,W=A*Math.PI/180;return{target:I,pos:I.clone().add(new V(-Math.sin(N)*v*Math.sin(W),v*Math.cos(W),Math.cos(N)*v*Math.sin(W)))}}let si=null,ta=!1,ar=null,gp=null,ys=null,Mh=[],pi=Pg(ce,Me,{reducedMotion:nr}),xp=Lg(ce,Me,{width:n,depth:s,cellSize:Math.min(n,s)/(r-1),heightAt:(l,g)=>f(l,g)*At.scale.y,isCut:wn,automatic:()=>pi.active||!!si?.previewing}),ea=Te("div","my-location");ea.append(Te("span","","\u6211\u7684\u4F4D\u7F6E"),Te("i"));let kr=new Wo(ea);kr.center.set(.5,1),kr.renderOrder=10,kr.visible=!1,_t.add(kr);let na=Gt("#locate"),W1=Gt("#location-status"),bh=null,ec=!1,lr=null,yp="",Sh=new Set,Eh={off:"\u5B9A\u4F4D\u5DF2\u5173\u95ED",waiting:"\u6B63\u5728\u83B7\u53D6\u4F4D\u7F6E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u6309\u94AE\u53EF\u5173\u95ED",inside:"\u5B9A\u4F4D\u5DF2\u5F00\u542F",outside:"\u60A8\u5DF2\u8D85\u51FA\u5730\u56FE\u8986\u76D6\u8303\u56F4\uFF0C\u8FD4\u56DE\u8303\u56F4\u540E\u4F1A\u81EA\u52A8\u663E\u793A",inaccurate:"\u5B9A\u4F4D\u7CBE\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u79FB\u81F3\u5F00\u9614\u5904",approximate:"\u4F4D\u7F6E\u7CBE\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u201C\u7CBE\u786E\u4F4D\u7F6E\u201D\u8BBE\u7F6E\u6216\u79FB\u81F3\u5F00\u9614\u5904",stale:"\u6682\u672A\u6536\u5230\u65B0\u4F4D\u7F6E\uFF0C\u6B63\u5728\u7B49\u5F85\u66F4\u65B0",timeout:"\u5B9A\u4F4D\u6682\u65F6\u8D85\u65F6\uFF0C\u6B63\u5728\u5C1D\u8BD5\u66F4\u65B0\uFF1B\u53EF\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1",unavailable:"\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1\uFF1B\u5FAE\u4FE1\u4E2D\u53EF\u5C1D\u8BD5\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00",denied:"\u672A\u83B7\u5F97\u5B9A\u4F4D\u6743\u9650\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u548C\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u5B9A\u4F4D\u540E\u91CD\u8BD5",insecure:"\u5B9A\u4F4D\u9700\u8981 HTTPS\uFF0C\u8BF7\u6253\u5F00\u7EBF\u4E0A\u5B89\u5168\u7F51\u5740",unsupported:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5B9A\u4F4D\uFF0C\u8BF7\u5C1D\u8BD5\u7CFB\u7EDF\u6D4F\u89C8\u5668",paused:"\u5B9A\u4F4D\u5DF2\u6682\u505C\uFF0C\u8FD4\u56DE\u9875\u9762\u540E\u7EE7\u7EED"},wh=h1({geo:e.geo,terrain:t,onChange:({state:l,point:g,enabled:v,changed:S,fresh:A})=>{bh=g,kr.visible=!!g,ec=!0,ea.classList.toggle("is-stale",!!g&&!A),ea.firstChild.textContent=A?"\u6211\u7684\u4F4D\u7F6E":"\u4E0A\u6B21\u4F4D\u7F6E",na.setAttribute("aria-pressed",String(v)),na.setAttribute("aria-label",v?"\u5173\u95ED\u6211\u7684\u4F4D\u7F6E":"\u663E\u793A\u6211\u7684\u4F4D\u7F6E"),na.setAttribute("aria-busy",String(l==="waiting")),na.dataset.state=l;let I=[l,v,!!g,A].join(":");if(I!==yp){let N=g?Math.ceil(g.accuracy/10)*10:0;W1.textContent=g?A?`\u6211\u7684\u4F4D\u7F6E \xB7 \u7CBE\u5EA6\u7EA6 ${N} \u7C73\uFF08\u4EC5\u4F9B\u53C2\u8003\uFF09`:`${Eh[l]}\uFF1B\u663E\u793A\u4E0A\u6B21\u4F4D\u7F6E\uFF0C\u975E\u5B9E\u65F6\u5B9A\u4F4D`:Eh[l],yp=I}if((!v||["paused","outside","stale"].includes(l))&&(lr=null),S&&!["inside","paused","waiting","off"].includes(l)&&!Sh.has(l)&&(Sh.add(l),ch(Eh[l])),g&&A&&lr!==null){let N=performance.now()-lr<2e4&&!si?.previewing&&!pi.active;lr=null,N&&Ws(Gs(g.x,g.z,650),1e3)}}});na.onclick=()=>{wh.enabled?wh.stop():(Sh.clear(),lr=performance.now(),wh.start())},Me.addEventListener("gesturestart",()=>{lr=null});function X1(){if(bh){let{x:l,z:g}=bh;kr.position.set(l,f(l,g)*At.scale.y+8,g),kr.updateMatrixWorld(!0)}}function Ws(l,g=1200,v=null,S=0){ys&&(ar?.cancel(),ys=null),lr=null,si?.stopPreview(),pi.move(l,g,v,S),ta&&Ji()}let vp=l=>ai(900+ce.position.distanceTo(l.pos)*.35,1100,2400),Ls=null;function _p(){let l=pi.destination;Ls??={pos:(l?l.pos:ce.position).clone(),target:(l?l.target:Me.target).clone(),view:Gt("[data-view].active")?.dataset.view}}function q1(){let l=Ls;Ls=null,l&&(Ws(l,Math.round(vp(l)*1.2)),Di("[data-view]").forEach(g=>g.classList.toggle("active",g.dataset.view===l.view)),nc())}let Th=()=>{let l=Me.target.clone().sub(ce.position);return Math.atan2(l.x,-l.z)*180/Math.PI};function Ah(l=zn?220:160){return Gs(or.x,or.z,l,15,57)}function Mp(l){return l.model?.kind==="entrance-checkpoint"&&_?Gs(l.x,l.z,zn?150:110,_.viewAzimuth,59):Gs(l.x,l.z,l.category==="temple"?400:300,Th(),57)}function Y1(l,g,v,S){let A=l.getBoundingClientRect(),I=g.getBoundingClientRect(),N=A.width/l.offsetWidth||1;l.style.setProperty(v,((I.left-A.left)/N-l.clientLeft).toFixed(2)+"px"),l.style.setProperty(S,(I.width/N).toFixed(2)+"px")}function nc(){let l=Gt("[data-view].active")?.dataset.view;ar?.setActive(l),gp?.setActive(l,{smooth:!0})}function Rh(){Di("[data-view]").forEach(l=>l.classList.remove("active")),nc()}let ic=()=>Gs(-1390,50,zn?1550:1370,zr?125:38,zr?84:53);function sc(l){let g=pi.destination?.orbit?pi.destination:null;return Me.dispatchEvent({type:"gesturestart"}),xp.pose({...l,base:g})}function Ch(l){return{town:ic,all:()=>Gs(-150,200,7800,110,51),top:()=>sc({heading:0,polar:Math.PI/180}),baisui:()=>{let v=e.buildings.find(S=>S.osmId===541482372);return Gs(...v.center,260,60,63)},juzhilin:()=>Ah(),tiantai:()=>Gs(773,1635,520,130,64)}[l]()}function ia(l,g=1200){Ls=null;let v=Ch(l);Ws(v,g),Di("[data-view]").forEach(S=>S.classList.toggle("active",S.dataset.view===l)),nc()}Di("[data-view]:not(.ruler-stop)").forEach(l=>l.onclick=()=>ia(l.dataset.view)),Me.addEventListener("gesturestart",()=>{let l=!!pi.destination?.onDone;ys&&(ar?.cancel(),ys=null),pi.cancel(),Rh(),l&&!Gt("#card").classList.contains("show")&&(Ka++,oc(),Ls=null),Ji()}),Me.addEventListener("gesturestart",()=>xp.constrain()),Ws(ic(),0),Gt("#north").onclick=()=>Ws(sc({heading:0}),650),Gt("#zoom-in").onclick=()=>Ws(sc({scale:.65}),450),Gt("#zoom-out").onclick=()=>Ws(sc({scale:1/.65}),450);let sa=null,rc=null;function ja(){sa&&delete sa.dataset.pressed,sa=null,rc=null}Gt(".stamp-row").addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"||!l.isPrimary||l.button!==0)return;let g=l.target.closest(".tool-button");!g||g.disabled||(ja(),sa=g,rc=l.pointerId,g.dataset.pressed="true")}),addEventListener("pointermove",l=>{if(!sa||l.pointerId!==rc)return;let g=sa.getBoundingClientRect();(l.clientX<g.left||l.clientX>g.right||l.clientY<g.top||l.clientY>g.bottom)&&ja()},{passive:!0});for(let l of["pointerup","pointercancel","lostpointercapture"])addEventListener(l,g=>{g.pointerId===rc&&ja()},!0);addEventListener("blur",ja),document.addEventListener("visibilitychange",()=>{document.hidden&&ja()});function Ph(l){let g=Te("div","links");for(let v of l.sources||[]){if(!/^https:\/\//.test(v.url))continue;let S=Te("a","",v.name);S.href=v.url,S.target="_blank",S.rel="noopener",g.append(S)}return g}function oc(){Zi?.el&&Zi.el.classList.remove("selected"),Zi=null;for(let l of Di(".place-item.selected"))l.classList.remove("selected")}let Ka=0,Lh=l=>!!l?.isConnected&&!l.disabled&&!l.closest("[inert]")&&l.getClientRects().length>0&&getComputedStyle(l).visibility!=="hidden",Qa=()=>{let l=document.activeElement;return!l||l===document.body||!Lh(l)};function tl(l){if(!l)return;let g=()=>{Lh(l)&&document.activeElement!==l&&l.focus({preventScroll:!0})};g(),document.activeElement!==l&&requestAnimationFrame(g)}function ac(...l){for(let g of l)if(Lh(g))return g.focus({preventScroll:!0}),!0;return!1}let el=null,lc=null,Ih=null;function bp(){let l=Gt("#card"),g=document.activeElement;l.classList.contains("show")||l.contains(g)||(el=g&&g!==document.body?g:null,lc=g?.matches?.(".place-item")?g.dataset.name:null)}function ra(l=!0){let g=Gt("#card"),v=g.classList.contains("show"),S=g.contains(document.activeElement);if(Ka++,pi.cancel(),oc(),Yo(g),Ji(),l?q1():Ls=null,v&&(S||Qa())){let A=lc&&[...Di("#place-list .place-item")].find(I=>I.dataset.name===lc);ac(el,A,!zn&&!Gt("#panel").classList.contains("closed")?Gt('.panel-tabs [aria-selected="true"]'):null,Gt("#panel-open"))}el=lc=null}function nl(l){let g=Gt("#settings"),v=!l&&g.querySelector(".settings-wrap").contains(document.activeElement);g.classList.toggle("collapsed",!l),Gt("#settings-toggle").setAttribute("aria-expanded",l),ta&&Ji(),v&&tl(Gt("#settings-toggle"))}function Dh(){let l=Gt("#data-dialog");l.open&&(l.classList.add("closing"),setTimeout(()=>{l.classList.remove("closing"),l.close(),Ji()},190))}function il(l){zn&&(l!=="directory"&&(Gt("#panel").classList.add("closed"),Gt("#search").blur(),Ji()),l!=="detail"&&ra(!1),l!=="settings"&&nl(!1),l!=="data"&&Dh())}let $1='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';function Sp(l,g,{cat:v="",sub:S="",hero:A=null,featured:I=!1}={}){il("detail");let N=Gt("#card"),W=N.classList.contains("show");N.replaceChildren(),N.classList.toggle("featured",I);let H=Te("div","card-head"),U=Te("div","card-content"+(W?" swap":"")),J=Te("button","close icon-btn");J.innerHTML=$1,J.setAttribute("aria-label","\u5173\u95ED\u5730\u70B9\u8BE6\u60C5"),J.onclick=()=>ra();let X=Te("h2","",l);X.tabIndex=-1,H.append(Te("span","tag"+(v?" c-"+v:""),g),X),S&&H.append(Te("p","sub",S)),U.tabIndex=0,U.setAttribute("role","region"),U.setAttribute("aria-label","\u5730\u70B9\u8BE6\u7EC6\u5185\u5BB9");let k=document.activeElement,j=k===el||N.contains(k),Q=Te("div","sheet-grip");return Q.setAttribute("aria-hidden","true"),A&&N.append(A),N.append(J,H,U,Q),W||$a(N),Ji(),requestAnimationFrame(Ji),(j||Qa())&&tl(X),U}let{open:Ep,close:Z1}=c1({reducedMotion:nr,onToggle:()=>Ji(),focusLost:Qa,restoreFocus:ac,fallbackFocus:()=>Gt("#card .card-head h2")}),wp={temple:"\u5BFA\u9662",sight:"\u666F\u70B9",nature:"\u5C71\u6C34\u666F\u89C2",village:"\u6751\u843D\u5730\u540D",service:"\u516C\u5171\u670D\u52A1",transport:"\u4EA4\u901A",hotel:"\u4F4F\u5BBF"},J1="17356648281",Tp="173 5664 8281";function Ap(l){let g=Te("details","more");return g.append(Te("summary","",l)),g}function j1(l,g,v){let S=Te("button","btn "+l);return S.type="button",S.innerHTML=g,S.append(v),S}let K1='<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>',Q1='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',tx='<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>';function Rp(l){let g=e.routes?.find(H=>H.id==="juzhilin-halfday"),v=si?.canResume?si.active:null,S=l.querySelector(".route-teaser"),A=v?"resume:"+v.id:g?"start":"";if((S?.dataset.kind||"")===A)return;if(!A){S?.remove();return}let I=Te("button","route-teaser"),N=Te("span","");I.type="button",I.dataset.kind=A,I.innerHTML=K1,v?(N.append(Te("b","","\u7EE7\u7EED\u8DEF\u7EBF\u9884\u6F14"),Te("small","",v.short+" \xB7 \u4ECE\u521A\u624D\u6682\u505C\u7684\u4F4D\u7F6E\u7EE7\u7EED")),I.onclick=()=>si.canResume&&si.active===v?si.startPreview():si.open(v.id)):(N.append(Te("b","","\u4ECE\u8FD9\u91CC\u51FA\u53D1 \xB7 "+g.short),Te("small","",`${g.duration} \xB7 \u8089\u8EAB\u5B9D\u6BBF \u2192 \u5316\u57CE\u5BFA \u2192 \u7F06\u8F66\u4E0A\u767E\u5C81\u5BAB \xB7 \u770B\u8DEF\u7EBF`)),I.onclick=()=>si?.open(g.id)),I.append(N);let W=l.querySelector(".card-summary");if(S){let H=document.activeElement===S;S.replaceWith(I),H&&I.focus({preventScroll:!0})}else W?W.after(I):l.append(I)}function ex(){let l=Gt("#card");l.classList.contains("show")&&l.classList.contains("featured")&&Rp(l.querySelector(".card-content"))}function yo(l,g){bp(),oc(),Zi=l,l.el&&l.el.classList.add("selected");let v=++Ka,S=()=>{let N=null;if(l.featured){N=Te("div","card-hero");let k=[["jzl-1",640],["jzl-2",541],["jzl-5",720],["jzl-6",540],["jzl-3",540],["jzl-4",640]],j=k.map(([Q])=>{let ct=`media/juzhilin/${Q}.jpg`;return window.__JIUHUA_MEDIA__?.[ct]||ct});for(let[Q,ct]of j.entries()){let gt=Te("a");gt.href=ct,gt.target="_blank",gt.rel="noopener",gt.onclick=pt=>{pt.preventDefault(),Ep(j,Q,void 0,void 0,gt)};let Bt=Te("img");Bt.width=960,Bt.height=k[Q][1],Bt.src=ct,Bt.alt="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",Bt.loading="lazy",gt.append(Bt),N.append(gt)}}let W=[...l.photos||[],...l.viewing?.photos||[]];if(W.length){N=Te("div","card-hero");let k=W,j=k.map(Q=>window.__JIUHUA_MEDIA__?.[Q.src]||Q.src);for(let[Q,ct]of k.entries()){let gt=Te("a");gt.href=j[Q],gt.setAttribute("aria-label",ct.alt+"\uFF0C\u70B9\u5F00\u653E\u5927"),gt.onclick=Yt=>{Yt.preventDefault(),Ep(j,Q,l.n,k,gt)};let Bt=Te("img"),pt=window.__JIUHUA_MEDIA__,qt=ct.thumb&&(pt?pt[ct.thumb]:ct.thumb);Bt.src=qt||j[Q],Bt.width=ct.width,Bt.height=ct.height,Bt.alt=ct.alt,Bt.loading="lazy",gt.append(Bt),ct.takenAt&&gt.append(Te("span","photo-date",ct.takenAt.slice(0,4)+"\u5E74\u5B9E\u62CD \xB7 \u70B9\u5F00\u653E\u5927")),N.append(gt)}}let H=Sp(l.displayName||(l.featured?l.shortName:l.n),l.featured?"\u7CBE\u9009\u6C11\u5BBF \xB7 \u5B9E\u62CD\u5EFA\u6A21":wp[l.category]||"\u5730\u70B9",{cat:l.category,hero:N,featured:!!l.featured}),U=Te("div","chips");(l.address||l.zone)&&U.append(Te("span","",l.address||l.zone)),l.featured&&U.append(Te("span","","\u4E1A\u4E3B\u5B9E\u62CD \xB7 \u4E09\u7EF4\u5EFA\u6A21")),U.append(Te("span","",`\u6D77\u62D4\u7EA6 ${Math.round(p(f(l.x,l.z)))} m`)),l.halls?.length&&U.append(Te("span","",`\u6BBF\u5802 ${l.halls.length} \u5904`)),l.transit?.length&&U.append(Te("span","","\u666F\u533A\u4EA4\u901A\u7AD9\u70B9"));let J=Te("div","card-summary");if(J.append(U),H.append(J),l.featured&&Rp(H),l.featured&&H.append(Te("p","lead","\u4E09\u5C42\u9000\u53F0\u7684\u5C71\u5730\u6C11\u5BBF\uFF1A\u5C4B\u9876\u9732\u53F0\u8FDC\u773A\u4E5D\u534E\u8BF8\u5CF0\uFF0C\u4E8C\u5C42\u6728\u5E73\u53F0\u4E0E\u7F57\u6C49\u677E\u5C0F\u9662\uFF0C\u95E8\u524D\u505C\u8F66\u573A\u5E26\u5145\u7535\u6869\uFF0C\u6321\u5899\u4E0A\u65B9\u662F\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u3002")),l.highlight){let k=Te("p","highlight");k.append(Te("b","","\u770B\u70B9"),l.highlight),H.append(k)}if(l.note&&H.append(Te("p","lead",l.note)),l.story?.length){let k=Te("div","story-box");k.append(Te("h4","",l.story.some(j=>j.kind==="\u5730\u8C8C")?"\u5730\u8C8C\u770B\u70B9":"\u6587\u5316\u770B\u70B9"));for(let j of l.story){let Q=Te("p","story");Q.append(Gd(j.kind),j.text),k.append(Q)}H.append(k)}else l.architecture&&H.append(Te("p","",l.architecture));if(l.transit?.length){let k=Te("div","transit");for(let j of l.transit)k.append(Te("p","",`${j.route}${j.stop&&j.route!==j.stop?`\uFF08${j.stop}\u7AD9\uFF09`:""}\uFF1A${j.hours}`)),j.order&&k.append(Te("small","",j.order)),j.phone&&k.append(Te("small","",`\u54A8\u8BE2 ${j.phone}`));k.append(Te("small","",`\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6 \xB7 \u4E5D\u534E\u5C71\u98CE\u666F\u533A\u5B98\u7F51 ${e.transit?.retrieved||""} \u67E5\u8BE2`)),H.append(k)}let X=Ap(l.featured?"\u5EFA\u6A21\u8BF4\u660E":l.photos?.length?"\u8D44\u6599\u4E0E\u7167\u7247\u51FA\u5904":"\u8D44\u6599\u4E0E\u4F9D\u636E");if(l.storySources?.length){let k=Ph({sources:l.storySources});k.prepend(Te("span","","\u6587\u5B57\u51FA\u5904")),X.append(k)}if(l.halls?.length&&X.append(Te("p","",`\u5BFA\u5185\u6BBF\u5802 ${l.halls.length} \u5904\uFF1A${l.halls.slice(0,8).map(k=>k.n).join("\u3001")}${l.halls.length>8?"\u7B49":""}\uFF1B\u9760\u8FD1\u65F6\u663E\u793A\u4E3A\u5C0F\u6807\u6CE8\u3002`)),l.photos?.length){let k=Te("div","photo-credits");k.append(Te("h4","",`\u5B9E\u62CD\u7167\u7247 \xB7 ${l.photos.length} \u5F20`));for(let j of l.photos)k.append(Te("p","",j.alt),Wd(j));X.append(k)}for(let k of[`\u5B9A\u4F4D\uFF1A${B1(l)}`,l.story?.length&&l.architecture,l.modelNote,l.positionNote,l.viewing?.source,l.aliases?.length&&!l.featured&&"\u5176\u4ED6\u540D\u79F0\uFF1A"+l.aliases.slice(0,4).join("\u3001"),l.category==="village"&&l.addressCount&&`\u7EA6 ${l.addressCount} \u4E2A\u516C\u5F00\u5730\u5740\u542B\u6B64\u5730\u540D\u3002`,l.quality?.startsWith("legacy")&&"\u6B64\u70B9\u6CBF\u7528\u539F\u7248\u5BFC\u89C8\u4F4D\u7F6E\uFF0C\u5C1A\u672A\u83B7\u5F97\u72EC\u7ACB\u5750\u6807\u8BC1\u636E\uFF1B\u865A\u7EBF\u6807\u6CE8\u8868\u793A\u5F85\u6838\u3002"])k&&X.append(Te("p","",k));if(X.append(Te("p","coords",`${l.lon?.toFixed(6)??""}\xB0E \xB7 ${l.lat?.toFixed(6)??""}\xB0N`),Ph(l)),H.append(X),l.featured){let k=Te("div","card-actions"),j=Te("a","btn accent");j.href="tel:"+J1,j.innerHTML=tx,j.append(Te("span","full","\u81F4\u7535 "+Tp),Te("span","short","\u81F4\u7535\u6C11\u5BBF")),j.setAttribute("aria-label","\u81F4\u7535\u5C45\u4E4B\u6797\u6C11\u5BBF "+Tp),k.append(j),J.append(k)}};if(zn&&(Gt("#panel").classList.add("closed"),Ji()),Di(".place-item").forEach(N=>N.classList.toggle("selected",N.dataset.name===l.n)),!g){si?.stopPreview(),pi.cancel(),S();return}let A=Gt("#card");A.classList.contains("show")&&Yo(A,440),_p(),Rh();let I=l.featured?Ah():Mp(l);Gt("#flight-hint .fh-name").textContent=l.displayName||(l.featured?l.shortName:l.n),Ws(I,vp(I),()=>{if(v!==Ka||Zi!==l){Ji();return}A.classList.add("arrive"),S(),clearTimeout(A._arrive),A._arrive=setTimeout(()=>A.classList.remove("arrive"),1600)},150)}function nx(l){let g=ym(l,fp);if(g){yo(g,!1);return}bp(),si?.stopPreview(),pi.cancel(),Ka++,oc();let v=l.positionQuality==="ml_roofprint",S=Sp(l.name||l.precinct||l.templeGuess||"\u5BFA\u9662\u5EFA\u7B51","\u5BFA\u9662\u5EFA\u7B51",{cat:"temple",sub:l.precinct?`${l.precinct} \u5BFA\u9662\u8303\u56F4\u5185`:""}),A=Te("div","chips");A.append(Te("span","",`\u5360\u5730\u7EA6 ${Math.round(l.area)} m\xB2`),Te("span","",`${l.levels||"-"} \u5C42`),Te("span","",`\u5899\u9AD8 ${l.wallHeight.toFixed(1)} m`)),S.append(A);let I=Ap("\u5916\u89C2\u4E0E\u6570\u636E\u4F9D\u636E");I.append(Te("p","",v?"\u5E73\u9762\u8F6E\u5ED3\u6765\u81EA\u5F71\u50CF\u8BC6\u522B\uFF0C\u53EF\u80FD\u5305\u542B\u8BC6\u522B\u8BEF\u5DEE\u3002":"\u5E73\u9762\u5F62\u72B6\u4E0E\u671D\u5411\u6765\u81EA\u5730\u56FE\u8BB0\u5F55\u3002")),l.styleRule&&I.append(Te("p","",`\u5916\u89C2\u4F9D\u636E\uFF08${{observed:"\u7167\u7247\u89C2\u5BDF",documented:"\u6587\u732E\u8BB0\u8F7D",inferred:"\u63A8\u65AD",secondary:"\u4E8C\u624B\u8D44\u6599"}[l.styleCertainty]||l.styleCertainty||"\u63A8\u65AD"}\uFF09\uFF1A${l.styleRule}\u3002\u9010\u680B\u697C\u5C42\u4E0E\u95E8\u7A97\u672A\u7ECF\u5B9E\u6D4B\u3002`)),I.append(Ph({sources:[{name:"\u67E5\u770B\u5EFA\u7B51\u6570\u636E\u6765\u6E90",url:l.source}]})),S.append(I);let N=Te("div","card-actions"),W=j1("ghost",Q1,"\u73AF\u770B\u8FD9\u680B\u5EFA\u7B51");W.onclick=()=>{_p(),Ws(Gs(...l.center,Math.max(70,l.width*3),Th()+70,66)),Rh()},N.append(W),S.append(N)}let Cp=new Wu,Pp=new xe;function ix(l){if(pi.active||!Zt.visible)return;Pp.set(l.clientX/innerWidth*2-1,-l.clientY/innerHeight*2+1),Cp.setFromCamera(Pp,ce);let g=Cp.intersectObjects(Si,!0)[0],v=g&&xm(g.object,U1,fp);if(v){yo(v,!1);return}let S=g&&vm(g.object,g.faceIndex,e.buildings,mp);S?.style==="temple"?nx(S):zn&&ra()}let Lp=l=>jl==="all"||(F1[jl]||[jl]).includes(l.category);function sx(l,g=Qo){return Lp(l)&&pp.score(l,g)>=0}function cc(l){let g=Gt("#place-list");g.classList.toggle("animate",!!l),g.replaceChildren();let v=pp.search(Qo,{accept:A=>Lp(A)&&(Zr(Qo)?!0:A.searchable||A===or)});Gt("#list-summary").textContent=`${v.length} \u4E2A\u7ED3\u679C \xB7 \u53EF\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u516C\u5171\u8BBE\u65BD\u4E0E\u5C45\u4E4B\u6797`;let S=v.slice(0,Qo?400:220);S.forEach((A,I)=>{let N=Te("button","place-item"+(A===or?" featured":"")+(A===Zi?" selected":""));l&&(N.style.animationDelay=Math.min(I,14)*16+"ms"),N.dataset.name=A.n,N.dataset.placeId=A.placeId,N.type="button",N.append(Te("span","pi-icon c-"+A.category,A===or?"\u5BBF":O1[A.category]||"\xB7"));let W=Te("span","pi-text");W.append(Te("strong","",A.displayName||(A===or?A.shortName:A.n)),Te("small",vh(A)?"estimate":"",A===or?`\u7CBE\u9009\u6C11\u5BBF \xB7 ${A.address}`:[wp[A.category],A.highlight||(A.viewing?`\u53EF\u8FDC\u773A${A.viewing.name}`:A.zone)].filter(Boolean).join(" \xB7 ")+(vh(A)?" \xB7 \u4F4D\u7F6E\u5F85\u6838":""))),N.append(W),N.onclick=()=>yo(A,!0),g.append(N)}),v.length>S.length&&g.append(Te("p","empty",`\u53E6\u6709 ${v.length-S.length} \u4E2A\u70B9\u4F4D\u672A\u5217\u51FA\uFF0C\u8BF7\u8F93\u5165\u540D\u79F0\u3001\u95E8\u724C\u6216\u6751\u540D\u7F29\u5C0F\u8303\u56F4\u3002`)),v.length||g.append(Te("p","empty","\u6CA1\u6709\u5339\u914D\u7684\u5730\u70B9\u3002\u53EF\u4EE5\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u6751\u540D\u6216\u8F66\u7AD9\u3001\u516C\u5395\u3001\u505C\u8F66\u573A\uFF0C\u4F8B\u5982\u201C\u5316\u57CE\u5BFA\u201D\u201C\u51E4\u51F0\u677E\u201D\u201C\u8F66\u7AD9\u201D\u3002"))}let rx=fm(Gt("#search"),l=>{Qo=l,mt=!0,cc()}),ox=()=>rx.flush();Di("[data-category]").forEach(l=>l.onclick=()=>{ox(),jl=l.dataset.category,Di("[data-category]").forEach(g=>g.classList.toggle("active",g===l)),cc(!0)}),cc();function Ip(){Y1(Gt(".panel-tabs"),Gt(".panel-tabs .active"),"--tab-x","--tab-w")}function uc(l){let g=Gt(".panel-tabs .active")?.dataset.tab;Di(".panel-tabs [data-tab]").forEach(v=>{let S=v.dataset.tab===l;v.classList.toggle("active",S),v.setAttribute("aria-selected",S),v.tabIndex=S?0:-1}),Gt("#tab-routes").hidden=l!=="routes",Gt("#tab-places").hidden=l!=="places",Gt("#tab-guide").hidden=l!=="guide",l==="places"&&g!=="places"&&cc(!0),Ip()}function sl(l){let g=Gt("#panel"),v=document.activeElement;g.classList.contains("closed")&&!g.contains(v)&&(Ih=v!==document.body?v:null),si?.stopPreview(),!zn&&(Gt("#card").classList.contains("show")||pi.destination?.onDone)&&ra(!1),pi.cancel(),l&&uc(l),il("directory"),g.classList.remove("closed"),ol(),requestAnimationFrame(Ip);let S=Gt(".tab-pane:not([hidden])");tl(S?.id==="tab-places"?Gt("#search"):S?.id==="tab-routes"&&!Gt("#route-detail").hidden?Gt("#route-detail"):Gt('.panel-tabs [aria-selected="true"]'))}Di(".panel-tabs [data-tab]").forEach(l=>l.onclick=()=>uc(l.dataset.tab)),uc("routes"),e1(e,Gt("#guide")),Gt(".panel-tabs").addEventListener("keydown",l=>{let g=Di(".panel-tabs [data-tab]"),v=g.indexOf(document.activeElement),S={ArrowLeft:v-1,ArrowRight:v+1,Home:0,End:g.length-1}[l.key];if(v<0||S===void 0)return;l.preventDefault();let A=g[(S+g.length)%g.length];uc(A.dataset.tab),A.focus()});function Dp(){let l=Gt("#panel"),g=l.contains(document.activeElement);return l.classList.add("closed"),Gt("#search").blur(),ol(),g}function Uh(l){(l||Qa())&&ac(Ih,Gt("#route-hud .rh-list"),Gt("#seal")),Ih=null}Gt("#panel-close").onclick=()=>{let l=si?.active&&!si.canResume&&!Gt("#tab-routes").hidden,g=Dp();l&&(si.close(),ia("town")),Uh(g)},Gt("#panel-open").onclick=()=>sl("places"),Gt("#routes-open").onclick=()=>sl("routes"),Gt("#guide-open").onclick=()=>sl("guide"),zn&&Gt("#panel").classList.add("closed"),Gt("#settings-toggle").onclick=()=>{let l=Gt("#settings").classList.contains("collapsed");l&&il("settings"),nl(l)},nl(!1),gp=d1(Gt("#lens-ring"),{reducedMotion:nr,onSelect(l,g){l==="juzhilin"&&g!=="scroll"?yo(or,!0):ia(l)}});let Hr=Gt(".seal-dock"),hc=Gt("#seal");function Up(){let l=Di(".petal"),g=l.length,v=Math.min(138,innerWidth/2-40);l.forEach((S,A)=>{let I=(172-A*164/(g-1))*Math.PI/180;S.style.setProperty("--x",`${(Math.cos(I)*v).toFixed(1)}px`),S.style.setProperty("--y",`${(-Math.sin(I)*150-22).toFixed(1)}px`)})}Up(),addEventListener("resize",Up);function rl(l){Hr.classList.toggle("open",l),document.body.classList.toggle("seal-open",l),hc.setAttribute("aria-expanded",String(l)),hc.setAttribute("aria-label",l?"\u6536\u8D77\u5BFC\u89C8\u83DC\u5355":"\u6253\u5F00\u5BFC\u89C8\u83DC\u5355\uFF1A\u627E\u5730\u70B9\u3001\u63A8\u8350\u8DEF\u7EBF\u3001\u5C45\u4E4B\u6797\u3001\u6E38\u89C8\u987B\u77E5"),l&&!Hr.classList.contains("seen")&&(Hr.classList.add("seen"),Ya.set("sealSeen","1")),Gt("#petals").inert=!l,l&&requestAnimationFrame(()=>{Hr.classList.contains("open")&&Gt(".petal")?.focus({preventScroll:!0})})}Ya.get("sealSeen")&&Hr.classList.add("seen"),Gt("#petals").inert=!0,hc.onclick=()=>rl(!Hr.classList.contains("open")),Gt(".seal-scrim").onclick=()=>rl(!1),Di(".petal").forEach(l=>l.addEventListener("click",()=>rl(!1))),addEventListener("keydown",l=>{l.key==="Escape"&&Hr.classList.contains("open")&&(l.preventDefault(),l.stopImmediatePropagation(),rl(!1),hc.focus({preventScroll:!0}))},!0),Me.addEventListener("gesturestart",()=>{Hr.classList.contains("open")&&rl(!1)});function ax(l,g,v){let S=v*v*(3-2*v),A=l.target.clone().lerp(g.target,S),I=new Hi().setFromVector3(l.pos.clone().sub(l.target)),N=new Hi().setFromVector3(g.pos.clone().sub(g.target)),W=N.theta-I.theta;N.theta=I.theta+Math.atan2(Math.sin(W),Math.cos(W));let H=Math.min(.6,l.target.distanceTo(g.target)/(I.radius+N.radius)*.5),U=(X,k)=>X+(k-X)*S,J=new V().setFromSpherical(new Hi(U(I.radius,N.radius)*(1+H*Math.sin(S*Math.PI)),U(I.phi,N.phi),U(I.theta,N.theta)));return{target:A,pos:A.clone().add(J)}}ar=f1(Gt("#ruler"),{reducedMotion:nr,onScrubStart(l){si?.stopPreview(),pi.cancel(),Me.dispatchEvent({type:"gesturestart"}),Me.stopMotion?.(),ys={poses:l.map(g=>Ch(g.view)),goal:null}},onScrub(l){if(!ys)return;let g=ai(Math.floor(l),0,ys.poses.length-2);ys.goal=ax(ys.poses[g],ys.poses[g+1],ai(l-g,0,1))},onCommit(l){ys=null,ia(l,650)},onCancel(){ys=null,Me.stopMotion?.()},onSelect(l){l==="juzhilin"?yo(or,!0):ia(l)}}),Mh.push((l,g)=>{let v=ys?.goal;if(!v)return;let S=nr?1:1-Math.pow(.78,g/16.7);ce.position.lerp(v.pos,S),Me.target.lerp(v.target,S)}),addEventListener("blur",()=>ar.cancel()),document.addEventListener("visibilitychange",()=>{document.hidden&&ar.cancel()}),ar.setStops(["town","juzhilin","baisui","tiantai"].map(l=>{let g=Ch(l),v=Gt(`.ruler-stop[data-view="${l}"]`);return{view:l,name:v.textContent,alt:p(g.target.y/At.scale.y)}}));function lx(){let l=innerWidth,g=innerHeight,v=Gt("#panel"),S=Gt("#card"),A=!v.classList.contains("closed"),I=Gt("#route-hud"),N=Gt("#ruler"),W=N,H=document.body.classList.contains("map-chrome-hidden")?0:zn?Gt("#lens-ring").getBoundingClientRect().bottom:0,U=g,J=0,X=l,k=!!W?.offsetWidth&&getComputedStyle(W).visibility!=="hidden";if(zn)A?v.offsetWidth>l*.6?U=v.offsetTop:X=v.offsetLeft:l>g&&k&&(X=N.offsetLeft-8);else{J=Np(S.classList.contains("show")?S:A?v:null),k&&(X=N.offsetLeft-12);let j=Gt(".map-meta");j.offsetHeight&&(U=Math.min(g,j.offsetTop-8))}return!I.hidden&&I.offsetParent&&(H=Math.max(H,I.getBoundingClientRect().bottom)),{left:J,top:H,right:X,bottom:U,shiftX:Gr.x,shiftY:Gr.y}}let cx="#lens-ring,#ruler,.ruler-alt,.stamp-tools,.tool-layers,.seal-dock,.map-meta>*,#route-hud,#flight-hint,.settings-wrap";function ux(){let l=[];for(let g of Di(cx)){if(!g.offsetWidth||g.closest(".is-hidden")||getComputedStyle(g).visibility==="hidden")continue;let v=g.getBoundingClientRect();l.push([v.left,v.top,v.right,v.bottom])}return l}si=Kg({routes:e.routes||[],scene:_t,world:At,camera:ce,controls:Me,hAt:f,realH:p,fly:Ws,pose:Gs,openPanel:sl,isMobile:()=>zn,visibleRect:lx,covers:ux,onFrame:l=>Mh.push(l),cancelFlight:()=>{pi.destination?.onDone||pi.cancel()},onPlaybackChange:()=>{lr=null,ta&&Ji(),ex()},closeSheetsForRoute:()=>{let l=document.activeElement,g=zn&&!Gt("#panel").classList.contains("closed")&&Gt("#panel").contains(l)||Gt("#card").classList.contains("show")&&Gt("#card").contains(l);ra(!1),zn&&Gt("#panel").classList.add("closed"),ol(),g&&tl(Gt("#route-hud .rh-play"))}}),Gt("#route-hud .rh-close").onclick=()=>{let l=Gt("#route-hud").contains(document.activeElement),g=Gt("#card").classList.contains("show"),v=!!pi.destination?.onDone;si.close(),g||v?Ls={...ic(),view:"town"}:ia("town"),(l||Qa())&&ac(g?Gt("#card .card-head h2"):null,v?el:null,!zn&&!Gt("#panel").classList.contains("closed")?Gt("#route-list .route-card"):null,Gt("#seal"))},l1({compact:qd,closePanel:()=>Uh(Dp())}),addEventListener("sheetchange",()=>Ji()),Gt("#layer-buildings").onchange=l=>Zt.visible=l.target.checked,Gt("#layer-trees").onchange=l=>{cp=l.target.checked,up()},Gt("#layer-trails").onchange=l=>Ct.visible=l.target.checked,Gt("#height").oninput=l=>{Me.dispatchEvent({type:"gesturestart"});let g=At.scale.y;h=+l.target.value;let v=h/u;l.target.style.setProperty("--fill",(h-1)/.8*100+"%"),At.scale.y=v,Gt("#height-value").textContent=h===1?"\u771F\u5B9E\u6BD4\u4F8B \xD71.0":`\u5730\u5F62\u589E\u5F3A \xD7${h.toFixed(1)}`;let S=f(Me.target.x,Me.target.z)*(v-g);if(Me.target.y+=S,ce.position.y+=S,Ls){let A=f(Ls.target.x,Ls.target.z)*(v-g);Ls.target.y+=A,Ls.pos.y+=A}for(let A of rr)A.label&&(A.label.position.y=(A.top+5)*v);for(let A of tc)A.label.position.y=(A.top+4)*v},Gt("#data-content").innerHTML=u1({W:n,D:s,stats:e.stats,transit:e.transit,places:rr});let fc=null;Gt("#guide-data")?.addEventListener("click",l=>{fc=l.currentTarget,il("data"),Gt("#data-dialog").showModal(),Ji()}),Gt("#data-close").onclick=Dh,Gt("#data-dialog").onclick=l=>{l.target===Gt("#data-dialog")&&Dh()},Gt("#data-dialog").addEventListener("close",()=>{ta&&(fc?(sl("guide"),tl(fc)):Ji(),fc=null)});let hx=43,Vr={x:0,y:0},Gr={x:0,y:0};function Nh(){let l=innerWidth,g=innerHeight,{x:v,y:S}=Vr,A=l+2*Math.abs(v),I=g+2*Math.abs(S);ce.aspect=A/I,ce.fov=Math.atan(Math.tan(hx*Math.PI/360)*I/g)*360/Math.PI,A>l+1||I>g+1?ce.setViewOffset(A,I,v>0?2*v:0,S>0?2*S:0,l,g):ce.clearViewOffset(),ce.updateProjectionMatrix()}function Np(l){return l&&l.offsetWidth?l.offsetLeft+l.offsetWidth+12:0}function Ji(){let l=innerWidth,g=innerHeight,v=Gt("#card"),S=Gt("#panel"),A=document.body,I=!S.classList.contains("closed"),N=v.classList.contains("show"),W=!Gt("#settings").classList.contains("collapsed"),H=!!pi.destination?.onDone,U=0,J=0,X=Gt("#viewer").classList.contains("show"),k=I||N||H||!!si?.active||Gt("#data-dialog").open||X,j=zn?k||W:!!si?.active;A.classList.toggle("panel-open",I),A.classList.toggle("card-open",N),A.classList.toggle("settings-open",W),A.classList.toggle("card-flight",H),A.classList.contains("map-chrome-hidden")!==j&&(A.classList.toggle("map-chrome-hidden",j),j&&Xd.stop());for(let gt of Di(".map-chrome")){let Bt=zn?gt.id==="settings"?k:j:j&&gt.matches("#ruler,#lens-ring");if(gt.inert!==(Bt||X)&&(gt.inert=Bt||X),gt.classList.contains("is-hidden")!==Bt){gt.classList.toggle("is-hidden",Bt),gt.setAttribute("aria-hidden",String(Bt)),gt.matches("button")&&(gt.disabled=Bt);for(let pt of gt.querySelectorAll("button"))pt.disabled=Bt}}for(let gt of Gt("#app").children){if(gt.id==="viewer"||gt.matches(".map-chrome,dialog"))continue;let Bt=X||gt.id==="panel"&&!zn&&N;gt.inert!==Bt&&(gt.inert=Bt)}let Q=Gt("#flight-hint"),ct=!nr&&H&&!!Q.querySelector(".fh-name").textContent;if(ct&&!Q.classList.contains("show")?$a(Q):!ct&&Q.classList.contains("show")&&Yo(Q,240),!zn)U=-Np(N?v:I||H?S:null)/2;else{let gt=N?v:I?S:null;if(gt&&gt.offsetWidth>l*.6){let Bt=Gt("#lens-ring"),pt=j?gt===v?8:0:Bt.offsetTop+Bt.offsetHeight;J=Math.max(0,g/2-(pt+gt.offsetTop)/2)}else gt&&(U=Math.max(0,(l-gt.offsetLeft)/2))}Gr={x:U,y:J},ta||(Vr={x:U,y:J},Nh())}function ol(){mt=!0,vo(),M.setCeiling(C()),q(b);let l=innerWidth,g=innerHeight,v=qd(),S=v!==zn;S&&(zn=v,v&&(Gt("#panel").classList.add("closed"),nl(!1)),x.shadowMap.enabled=we.castShadow=L()),x.setSize(l,g),P.setSize(l,g);let A=!zn&&!Gt("#panel").classList.contains("closed");document.body.classList.toggle("with-panel",A),Ji(),Nh(),nc(),S&&Zi&&Gt("#card").classList.contains("show")&&!pi.active&&Ws(Zi.featured?Ah():Mp(Zi),700)}function oa(){let l=window.visualViewport,g=l?l.height:innerHeight,v=document.activeElement===Gt("#search"),S=zn&&v&&l?Math.max(0,innerHeight-l.height-l.offsetTop):0;document.documentElement.style.setProperty("--visible-height",`${Math.round(g)}px`),document.documentElement.style.setProperty("--keyboard-inset",S>120?`${Math.round(S)}px`:"0px"),document.body.classList.toggle("keyboard-open",S>120)}window.visualViewport?.addEventListener("resize",oa),window.visualViewport?.addEventListener("scroll",oa),addEventListener("focusin",oa),addEventListener("focusout",()=>requestAnimationFrame(oa)),addEventListener("resize",oa),oa(),addEventListener("keydown",l=>{let g=Gt("#viewer");if(!g.hidden){l.key==="Escape"?Z1():(l.key==="ArrowLeft"||l.key==="ArrowRight")&&g._go(l.key==="ArrowLeft"?-1:1);return}if(l.key==="Escape"&&!Gt("#data-dialog").open){let v=Gt("#panel"),S=zn&&!v.classList.contains("closed"),A=v.contains(document.activeElement);ra(),il("detail"),zn||nl(!1),S&&Uh(A)}}),addEventListener("resize",ol),ol();let al=new V;function Op(l,g=4,v=0){let S=ce.position,A=l.label.position,I=v?1-v/Math.max(v*1.2,S.distanceTo(A)):1;for(let N=2;N<24&&N/24<I;N++){let W=N/24,H=S.x+(A.x-S.x)*W,U=S.z+(A.z-S.z)*W;if(!(Math.abs(H)>n/2||Math.abs(U)>s/2)&&f(H,U)*At.scale.y>S.y+(A.y-S.y)*W+g)return!0}return!1}let Fp="#lens-ring,#ruler,.ruler-alt,.stamp-tools,.tool-layers,.seal-dock,.map-meta,#route-hud,#flight-hint,#panel,#card,.settings-wrap";function fx(l){let g=0,v=0;for(let S=l;S;S=S.offsetParent)g+=S.offsetLeft,v+=S.offsetTop;return[g,v,g+l.offsetWidth,v+l.offsetHeight]}function dx(){let l=innerWidth,g=innerHeight,v=!Gt("#settings").classList.contains("collapsed");ut=!1,tt=[],ht++;for(let S of Di(Fp)){if(!S.offsetWidth||S.closest(".is-hidden")||S.id==="panel"&&S.classList.contains("closed")||(S.id==="card"||S.id==="flight-hint")&&!S.classList.contains("show")||S.matches(".settings-wrap")&&!v||getComputedStyle(S).visibility==="hidden")continue;let A=fx(S);S.matches(".sheet")?(zn?S.offsetWidth>l*.6?(A[0]=0,A[2]=l):(A[1]=0,A[2]=l):A[0]=A[1]=0,A[3]=g):(A[0]<16&&(A[0]=0),l-A[2]<16&&(A[2]=l),A[1]<16&&(A[1]=0),g-A[3]<16&&(A[3]=g)),(S.matches(".sheet")||zn&&S.matches(".settings-wrap"))&&A.push(1),tt.push(A)}}function vo(){ut=!0,vo.t||(mt=!0),clearTimeout(vo.t),vo.t=setTimeout(()=>{vo.t=0,ut=mt=!0},520)}{let l=new MutationObserver(vo),g=window.ResizeObserver&&new ResizeObserver(vo);l.observe(document.body,{attributes:!0,attributeFilter:["class"]});for(let v of Di(Fp))l.observe(v,{attributes:!0,attributeFilter:["class","hidden"]}),g?.observe(v)}function px(l,g){let v=l.pos;if(v&&v.ox===g.ox&&v.oy===g.oy&&v.len===g.len&&v.ang===g.ang)return;l.pos=g;let S=l.el.style;S.setProperty("--dx",g.ox+"px"),S.setProperty("--dy",g.oy+"px"),S.setProperty("--len",g.len+"px"),S.setProperty("--ang",g.ang+"deg")}let mx=l=>({ox:0,oy:-l.stem,len:l.stem,ang:-90});function gx(l,g=!1){Z++;let v=!1;lt.length=0;let S=Gt("#layer-labels").checked,A=[],I=innerWidth,N=innerHeight,W=ce.position,H=dp??(zn?28:60);S&&!l&&ut&&dx();let U=l||(S?tt:[]),J=U.filter(B=>B[4]),X=U.filter(B=>!B[4]),k=!Gt("#panel").classList.contains("closed")&&!Gt("#tab-places").hidden,j=document.body.classList.contains("route-on");for(let B of G1){let at=B.label.position,Mt=Math.hypot(at.x-W.x,at.y-W.y,at.z-W.z),st=B===Zi?2:B.tier||0,vt=S&&(!j||B===Zi)&&(Mt<B.limit||B===Zi||B.hall&&B.parent===Zi&&Mt<900)&&(B.road||B.hall||B.featured||B===Zi||!k||sx(B,Qo)),dt=0,rt=0;if(vt){al.copy(at).project(ce),dt=(al.x+1)*I/2,rt=(1-al.y)*N/2;let Pt=B.labelWidth/2,Ce=rt-B.labelHeight;if(al.z>1||al.z<0||(st?dt<4||dt>I-4||rt<4||rt>N-8:dt<Pt+4||dt>I-Pt-4||Ce<4||rt>N-18))vt=!1;else if(st){for(let Ut of st>1?J:U)if(dt>Ut[0]&&dt<Ut[2]&&rt>Ut[1]&&rt<Ut[3]){vt=!1;break}}else for(let Ut of U)if(dt-Pt<Ut[2]&&dt+Pt>Ut[0]&&Ce<Ut[3]&&rt+4>Ut[1]){vt=!1;break}}if(vt&&!B.road&&!B.featured){let Pt=st?Op(B,B.occ?0:10,150):Op(B);Pt!==B.occ?(B.occN=(B.occN||0)+1,B.occ===void 0||B.occN>=2?(B.occ=Pt,B.occN=0):v=!0):B.occN=0,B.occ&&(vt=!1)}A.push({p:B,dist:Mt,x:dt,y:rt,v:vt,tier:st})}A.sort((B,at)=>!!at.p.featured-!!B.p.featured||(at.p===Zi)-(B.p===Zi)||at.tier-B.tier||B.p.p-at.p.p||B.dist-at.dist),Kl=0;let Q=(B,at)=>Math.max(0,Math.min(B[2],at[2])-Math.max(B[0],at[0]))*Math.max(0,Math.min(B[3],at[3])-Math.max(B[1],at[1])),ct=(B,at,Mt)=>B>Mt[0]&&B<Mt[2]&&at>Mt[1]&&at<Mt[3],gt=(B,at,Mt,st,vt)=>{let dt=0,rt=1,Pt=Mt-B,Ce=st-at;for(let[Ut,ue]of[[-Pt,B-vt[0]],[Pt,vt[2]-B],[-Ce,at-vt[1]],[Ce,vt[3]-at]])if(Ut){let Lt=ue/Ut;if(Ut<0){if(Lt>rt)return!1;Lt>dt&&(dt=Lt)}else{if(Lt<dt)return!1;Lt<rt&&(rt=Lt)}}else if(ue<0)return!1;return rt-dt>.02},Bt=(B,at)=>{let Mt=(st,vt,dt)=>(vt[0]-st[0])*(dt[1]-st[1])-(vt[1]-st[1])*(dt[0]-st[0]);return Mt(B[0],B[1],at[0])*Mt(B[0],B[1],at[1])<0&&Mt(at[0],at[1],B[0])*Mt(at[0],at[1],B[1])<0},pt=[],qt=[],Yt=A.filter(B=>B.v&&B.tier).map(B=>[B.x,B.y,B.p]),wt=0;for(let B of A){let at=null;if(B.v){let Mt=B.p,st=Mt.labelWidth/2,vt=Mt.labelHeight-Mt.stem,dt=[B.x,B.y],rt=(Pt,Ce)=>{let Ut=[B.x+Pt-st,B.y+Ce-vt,B.x+Pt+st,B.y+Ce],ue=ai(B.x,Ut[0],Ut[2]),Lt=ai(B.y,Ut[1],Ut[3]),Wt=Math.hypot(ue-B.x,Lt-B.y);return{ox:Math.round(Pt*2)/2,oy:Math.round(Ce*2)/2,len:Wt<3?0:Math.round(Wt*2)/2,ang:Math.round(Math.atan2(Lt-B.y,ue-B.x)*180/Math.PI),r:Ut,t:[ue,Lt]}};if(B.tier){let Pt=[rt(0,-Mt.stem)],Ce=Mt.pos;Ce&&Pt.push(rt(Ce.ox,Ce.oy));let Ut=Tt=>{let zt=Math.max(0,2-Tt.r[0])+Math.min(0,I-2-Tt.r[2]),et=Math.max(0,2-Tt.r[1])+Math.min(0,N-2-Tt.r[3]);return zt||et?rt(Tt.ox+zt,Tt.oy+et):null},ue=X.some(Tt=>ct(B.x,B.y,Tt)),Lt=ue?280:190,Wt=Mt.featured?7:4;for(let Tt of ue?[10,26,48,76,110,150,200,250]:[10,26,48,76,110,150])for(let zt=0;zt<12;zt++){let et=(zt*30-90)*Math.PI/180,Vt=Math.cos(et),de=Math.sin(et),ne=Math.min(Math.abs(Vt)>.001?st/Math.abs(Vt):1e9,Math.abs(de)>.001?vt/2/Math.abs(de):1e9),Ue=rt(Vt*(Tt+ne),de*(Tt+ne)+vt/2);Pt.push(Ue);let Qe=Ut(Ue);Qe&&Pt.push(Qe)}for(let Tt of X)if(!(Math.max(Tt[0]-B.x,B.x-Tt[2],Tt[1]-B.y,B.y-Tt[3])>40))for(let et of[rt(0,Tt[3]+4+vt-B.y),rt(0,Tt[1]-4-B.y),rt(Tt[0]-4-st-B.x,vt/2),rt(Tt[2]+4+st-B.x,vt/2)]){Pt.push(et);let Vt=Ut(et);Vt&&Pt.push(Vt)}let ve=null,Se=1/0,$=null,Rt=1/0;for(let Tt of Pt){let zt=Tt.r;if(zt[0]<1||zt[2]>I-1||zt[1]<1||zt[3]>N-1||Tt.len>Lt)continue;let et=.8*Math.max(0,Tt.len-Mt.stem);if(Ce){let Ue=Math.hypot(Tt.ox-Ce.ox,Tt.oy-Ce.oy);et+=g?1.2*Ue+4*Math.max(0,Ue-70):Ue<2?-2:0}if(et>=Se)continue;let Vt=[zt[0]-2,zt[1]-2,zt[2]+2,zt[3]+2],de=0;for(let Ue of U)de+=4*Q(zt,Ue);for(let Ue of pt)de+=4*Q(Vt,Ue);for(let[Ue,Qe,sn]of Yt)(sn!==Mt?ct(Ue,Qe,[Vt[0]-3,Vt[1]-3,Vt[2]+3,Vt[3]+3]):Tt!==Pt[0]&&ct(Ue,Qe,[Vt[0]-Wt,Vt[1]-Wt,Vt[2]+Wt,Vt[3]+Wt]))&&(de+=sn===Mt?3e3:1500);for(let[Ue,Qe]of qt)gt(Ue[0],Ue[1],Qe[0],Qe[1],[zt[0]+3,zt[1]+3,zt[2]-3,zt[3]-3])&&(de+=1200);if(B.tier<2&&de||de+et>=Se)continue;if(Tt.len){let[Ue,Qe]=Tt.t;for(let sn of pt)gt(B.x,B.y,Ue,Qe,[sn[0]+3,sn[1]+3,sn[2]-3,sn[3]-3])&&(et+=1200);for(let sn of qt)Bt([dt,Tt.t],sn)&&(et+=600);for(let sn of X)!ct(B.x,B.y,sn)&&gt(B.x,B.y,Ue,Qe,[sn[0]-4,sn[1]-4,sn[2]+4,sn[3]+4])&&(et+=900)}let ne=de+et;if(ne<Se&&(Se=ne,ve=Tt),!de&&ne<Rt&&(Rt=ne,$=Tt),ne<=0)break}at=B.tier>1?ve||Pt[0]:$,at?(pt.push([at.r[0]-2,at.r[1]-2,at.r[2]+2,at.r[3]+2]),at.len&&qt.push([dt,at.t]),Kl++):B.v=!1}else{let Pt=[B.x-st-2,B.y-Mt.labelHeight-2,B.x+st+2,B.y+4];wt>=H||pt.some(Ce=>Q(Pt,Ce))||Yt.some(([Ce,Ut])=>ct(Ce,Ut,Pt))||qt.some(([Ce,Ut])=>gt(Ce[0],Ce[1],Ut[0],Ut[1],Pt))?B.v=!1:(pt.push(Pt),wt++,Kl++)}}px(B.p,at||mx(B.p)),B.v?(B.p.label.parent||_t.add(B.p.label),B.p.label.visible=!0,lt.push(B.p.label)):B.p.label.parent&&_t.remove(B.p.label)}return v}function xx(){X1(),T.children=lt.filter(g=>g.parent).concat(si?.labelObjects||[],kr),P.render(T,ce);let l=+ea.style.zIndex||0;for(let g of si?.labelObjects||[])if(g.element.classList.contains("named")){let v=1e3+(+g.element.style.zIndex||0);g.element.style.zIndex=v,l=Math.max(l,v+1)}ea.style.zIndex=l,Ot++}let ll=0,Bp=0,Oh=0,dc=!1,Wr=0,_o=0,cl=0,Is=[],ul=16.7,Mo=0,Fh=0,Bh=!0,zh=!0,zp=0,kp=0,Hp=0,Vp=new Nn,Gp=new Nn,Wp=new V,Xp=new gs;for(let l of["pointerdown","pointermove","wheel","keydown","input","change","click"])addEventListener(l,g=>{Oh=performance.now(),l!=="pointermove"&&!na.contains(g.target)&&(lr=null),["keydown","input","change","click"].includes(l)&&(mt=!0)},{capture:!0,passive:!0});function pc(l){_o=l,Wr=performance.now()+3e3,Is=[]}function mc(l,g){l=Math.max(0,Math.min(Yd,l));let v=hi,S=vr;hi=l,vr=g==="emergency",(l!==v||vr!==S)&&hp()}function qp(l,g){if(l.action==="resolution-down"||l.action==="resolution-up")return q(!1,g),!0;if(l.action==="tier-down"){if(Bh=!1,hi>0)mc(_o===2&&hi>cl?cl:hi-1,"slow");else if(!vr)mc(0,"emergency");else return!1;return Ya.set($d,hi),!0}return!1}function yx(l,g){if(!(g-w<500)){if(Wr){if(g<Wr-2200||(Is.push(Math.min(l,250)),g<Wr||Is.length<12))return;let v=M.observe(Is,g);if(ul=v.mean,Mo=0,qp(v,g)){pc(_o===2&&hi>cl?2:1);return}if(Wr=0,Is=[],Fh=g+3e3,_o===1&&Bh&&v.fast&&M.limit===M.ceiling&&hi<Yd&&!vr){Bh=!1,cl=hi,mc(hi+1,"probe"),pc(2);return}_o===2&&v.mean>22&&mc(cl,"probe-revert"),_o=0,Ya.set($d,hi);return}if(ul=Mo?ul+(Math.min(l,250)-ul)*.05:Math.min(l,250),Mo++,Is.push(Math.min(l,250)),Is.length>240&&Is.shift(),g>Fh&&Mo>45){let v=M.observe(Is,g);qp(v,g),Mo=0,Is=[],Fh=g+3e3}}}document.addEventListener("visibilitychange",()=>{document.hidden&&(lr=null),ll=0,dc=!1,Is=[],Mo=0,mt=!0,!document.hidden&&Wr&&pc(_o)});function Yp(l){if(requestAnimationFrame(Yp),document.hidden){ll=0;return}let g=ll?l-ll:16.7;ll=l;for(let J of Mh)J(l,g);pi.update(l);let v=Me.update(),S=Vr.x!==Gr.x||Vr.y!==Gr.y;if(S){let J=nr?1:1-Math.pow(.86,g/16.7);for(let X of["x","y"])Vr[X]+=(Gr[X]-Vr[X])*J,Math.abs(Vr[X]-Gr[X])<.4&&(Vr[X]=Gr[X]);Nh()}let A=ir&&!Wr&&!pi.active&&!v&&!S&&!si?.previewing&&l-Oh>1500;if(A&&!mt&&!ec&&l-Bp<(l-Oh>8e3?98:48)){dc=!1;return}dc&&!A?yx(g,l):Wr||(Is=[],Mo=0),dc=!0,Bp=l,q(A,l),Hp++;for(let J of xh){let X=nr?J.phase:J.kind==="funicular"?(Math.sin(l/16e3)*.5+.5)*.96+.02:(l/14e4+J.phase)%1,k=J.curve.getPoint(X);J.g.position.copy(k),J.kind==="cable"&&(J.g.position.y-=5.5);let j=J.curve.getTangent(X);J.g.rotation.y=Math.atan2(-j.z,j.x)}let I=ce.position.distanceTo(Me.target),N=Br[hi];for(let J of In)J.visible=I<N.landmarkDist;for(let J of yh)J.update(I);for(let J of Ja)J.trunk&&(J.trunk.visible=I<N.trunkDist);for(let J of Jn)J.visible=I<N.detailDist;if(po){let J=ce.position.distanceTo(po.position),X=ai(J/160,1,26);po.scale.setScalar(X),po.rotation.y=zr&&nr?0:l/1400;let k=or;k?.label&&(k.label.position.y=(po.userData.base+po.userData.head*X)*At.scale.y+2*X)}ce.updateMatrixWorld();let W=!Vp.equals(ce.matrixWorld)||!Gp.equals(ce.projectionMatrix);W&&(zh=!0);let H=mt||zh&&l-zp>=110;if(H){let J=ce.position.distanceTo(Wp)>Math.max(.02,ce.position.distanceTo(Me.target)*4e-4)||Xp.angleTo(ce.quaternion)>4e-4;Wp.copy(ce.position),Xp.copy(ce.quaternion),zh=gx(null,J)||J,zp=l}if(H||W&&l-kp>=110){kp=l;let J=Me.target;we.target.position.copy(J),we.position.set(J.x-1200,J.y+2100,J.z-1300),Gt("#north-arrow").style.transform=`rotate(${-Th()}deg)`,ar&&!ar.dragging&&ar.setFromMap(p(f(J.x,J.z))),Gt("#scene-status").textContent=I<350?"\u5EFA\u7B51\u8FD1\u666F \xB7 \u7EC6\u90E8\u590D\u539F":I<2100?"\u4E5D\u534E\u5C71\u8857\u533A \xB7 \u62D6\u52A8\u73AF\u770B":KS.matches?"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u53CC\u6307\u7F29\u653E";let X=I*2*Math.tan(43*Math.PI/360)/innerHeight*80;Gt("#scale-line").textContent=X>1e3?`${(X/1e3).toFixed(1)} km`:`${Math.round(X/10)*10||5} m`}Dt(),Ve?.update(l,Me.target),x.render(_t,ce),zr&&(Gt("#stage").classList.add("proto-a-ready"),kh.afterRender());let U=si?.updateLabels(l);(W||H||U||ec)&&xx(),mt=ec=!1,Vp.copy(ce.matrixWorld),Gp.copy(ce.projectionMatrix),++N1===30&&console.info("Map verification",JSON.stringify(window.mapDiagnostics))}let kh=zr?x1({camera:ce,controls:Me,flight:pi,start:Gs(-250,-300,8200,116,78),destination:ic(),reducedMotion:nr,stage:Gt("#stage"),onFinish:()=>requestAnimationFrame(()=>{Gt("#loading").hidden&&!document.body.classList.contains("map-chrome-hidden")&&Xd.start()})}):null;ta=!0,hp(),pc(1),Gt("#loading").classList.add("done"),setTimeout(()=>{Gt("#loading").hidden=!0,!kh?.active&&!document.body.classList.contains("map-chrome-hidden")&&Xd.start()},700),requestAnimationFrame(Yp),window.mapDiagnostics={version:e.version,buildings:e.stats.buildings,places:rr.length,businesses:e.stats.businesses,trees:$l.length,bamboo:ph.length,roads:e.roads.length,coordinateSystem:e.geo.crs,randomHouses:0,detailModel:"mapped footprints + area-rule facades; only \u5C45\u4E4B\u6797 named among businesses",signs:0,lanterns:_r.length,get drawCalls(){return x.info.render.calls},get frames(){return x.info.render.frame},get pixelRatio(){return x.getPixelRatio()},get quality(){return Br[hi].name+(vr?"-":"")},get tier(){return hi},get frameMs(){return Math.round(ul*10)/10},get triangles(){return x.info.render.triangles},get visibleLabels(){return Kl},get resolutionLimit(){return M.limit},get idleResolution(){return b},get spatialMode(){return yh.some(l=>l.near)?"near":"far"},get labelPasses(){return Ot},get labelSelections(){return Z},get labelCovers(){return tt.map(l=>l.map(Math.round))},get coverMeasures(){return ht},get animationUpdates(){return Hp}},zr&&(window.protoADiagnostics={atmosphere:Ve.diagnostics,get opening(){return kh.diagnostics},setTimeOfDay:Ve.setTimeOfDay})}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
