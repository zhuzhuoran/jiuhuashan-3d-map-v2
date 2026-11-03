var Wr=i=>String(i??"").normalize("NFKC").toLowerCase().replace(/[\s()（）·.,，。\-_/]+/g,""),nm=[["toilet",["\u516C\u5171\u5395\u6240","\u516C\u5395","\u5395\u6240","\u536B\u751F\u95F4","\u6D17\u624B\u95F4","wc"],i=>i.k==="\u516C\u5171\u5395\u6240"],["cable",["\u7D22\u9053","\u7F06\u8F66"],i=>i.category==="transport"&&/索道|缆车/.test(i.n)||i.k==="cable-car"],["bus",["\u666F\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u7AD9","\u5BA2\u8FD0\u7AD9","\u5DF4\u58EB\u7AD9","\u4E58\u8F66\u5904","\u8F66\u7AD9"],i=>i.category==="transport"&&/bus/.test(i.k)],["visitor",["\u6E38\u5BA2\u670D\u52A1\u5206\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3","\u6E38\u5BA2\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u7AD9"],i=>i.k==="\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3"],["ticket",["\u552E\u7968\u5904","\u552E\u7968\u70B9","\u552E\u7968\u4EAD","\u7968\u52A1"],i=>/售票/.test([i.n,...i.aliases||[]].join(" "))],["parking",["\u505C\u8F66\u573A","\u505C\u8F66\u5904","\u505C\u8F66\u4F4D","\u505C\u8F66"],i=>i.category==="service"&&/停车场|car park/.test(i.k)],["temple",["\u5BFA\u5E99","\u5BFA\u9662"],i=>i.category==="temple"],["hotel",["\u4F4F\u5BBF","\u9152\u5E97","\u65C5\u9986","\u65C5\u5E97"],i=>i.category==="hotel"],["guesthouse",["\u6C11\u5BBF","\u5BA2\u6808"],i=>i.category==="hotel"&&/民宿|客栈/.test(i.n+(i.k||""))],["sight",["\u666F\u70B9","\u666F\u89C2"],i=>["sight","nature"].includes(i.category)],["nature",["\u81EA\u7136\u666F\u89C2","\u5C71\u6C34\u666F\u89C2","\u5C71\u6C34"],i=>i.category==="nature"],["village",["\u6751\u843D","\u6751\u5E84","\u5730\u540D","\u793E\u533A"],i=>i.category==="village"],["service",["\u516C\u5171\u8BBE\u65BD","\u516C\u5171\u670D\u52A1"],i=>["service","transport"].includes(i.category)],["transport",["\u4EA4\u901A","\u4EA4\u901A\u8BBE\u65BD"],i=>i.category==="transport"]],Tx=nm.flatMap(([i,t])=>t.map(e=>({term:Wr(e),id:i}))).sort((i,t)=>t.term.length-i.term.length);function Ax(i){let t=[];for(let e of String(i??"").normalize("NFKC").toLowerCase().trim().split(/\s+/)){let n=Wr(e),s="";for(;n;){let r=Tx.find(a=>n.startsWith(a.term));r?(s&&t.push({text:s}),s="",t.push({group:r.id}),n=n.slice(r.term.length)):(s+=n[0],n=n.slice(1))}s&&t.push({text:s})}return t}function im(i){let t=new Set,e=[];for(let a of i){if(!a.n||!Number.isFinite(a.x)||!Number.isFinite(a.z))continue;let o=a.placeId||a.n;if(t.has(o))continue;t.add(o);let h=[a.n,a.displayName].filter(Boolean).map(Wr),c=[a.shortName,...a.aliases||[],a.viewing?.name].filter(Boolean).map(Wr),u=[...h,...c,a.address,a.zone,a.k].filter(Boolean).map(Wr),d=new Set(nm.filter(([,,g])=>g(a)).map(([g])=>g));e.push({place:a,names:h,aliases:c,texts:u,groups:d})}let n=null,s=new Map;function r(a){let o=String(a??"");if(o===n||(n=o,s=new Map,o.length>200))return s;let h=Wr(a),c=Ax(a);for(let u of e){let d=-1;if(!String(a??"").trim())d=0;else if(!h)d=-1;else if(u.names.includes(h))d=1e3;else if(u.aliases.includes(h))d=900;else if(c.length&&c.every(g=>g.group?u.groups.has(g.group):u.texts.some(m=>m.includes(g.text)))){let g=c.filter(m=>m.text);d=u.names.some(m=>m.startsWith(h))?800:u.names.some(m=>m.includes(h))?700:u.aliases.some(m=>m.includes(h))?600:g.some(m=>u.names.some(y=>y.includes(m.text)))?500:g.some(m=>u.aliases.some(y=>y.includes(m.text)))?400:200}s.set(u.place,d)}return s}return{score(a,o){return r(o).get(a)??-1},search(a,{accept:o=()=>!0}={}){let h=r(a);return e.filter(c=>h.get(c.place)>=0&&o(c.place)).sort((c,u)=>h.get(u.place)-h.get(c.place)||(u.place.featured?1:0)-(c.place.featured?1:0)||(c.place.p??99)-(u.place.p??99)||c.place.n.localeCompare(u.place.n,"zh-CN")).map(c=>c.place)}}}function sm(i,t,{delay:e=90}={}){let n=!1,s,r=()=>{clearTimeout(s),s=void 0},a=()=>{r(),n||t(i.value.trim())},o=u=>{r(),!(n||u?.isComposing)&&(s=setTimeout(a,e))},h=()=>{n=!0,r()},c=()=>{n=!1,o()};return i.addEventListener("input",o),i.addEventListener("compositionstart",h),i.addEventListener("compositionend",c),{flush:a,destroy(){r(),i.removeEventListener("input",o),i.removeEventListener("compositionstart",h),i.removeEventListener("compositionend",c)}}}function rm(i){let t=1/0,e=-1/0;for(let n=0;n<i.length;n++)i[n]<t&&(t=i[n]),i[n]>e&&(e=i[n]);return{min:t,max:e}}var om={"\u516C\u5395\uFF08\u4E09\u89D2\u6D32\u8F66\u7AD9\u505C\u8F66\u573A\u65C1\uFF09":609946470,"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":609892484,"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":609980796,"\u516C\u5171\u5395\u6240(AH-CIZ-0666)":609909660},Rx={"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":"facility:toilet-dongya","\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":"facility:toilet-huxingshan",\u864E\u5F62\u5C71\u8F66\u7AD9:"transport:huxingshan-station"},hl=i=>Rx[i]||`place:${i}`,am="\u4E1A\u4E3B\u6307\u8BA4 \xB7 \u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E";function lm(i){i.places.some(e=>e.n==="\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09")||i.places.push({n:"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09",shortName:"\u516C\u5395",category:"service",k:"\u516C\u5171\u5395\u6240",p:3,zone:"\u4E5D\u534E\u8857\uFF08\u9547\u533A\uFF09",x:-1424,z:-17,lon:117.8115+-1424/95950,lat:30.482- -17/110900,address:"\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1",quality:"owner_reported",src:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09",sources:[{name:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09\uFF0C\u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E",url:""}],sourceFamilies:["owner"],coordinateMethod:"\u6A21\u578B\u5E73\u9762\u5750\u6807\u6309\u9879\u76EE\u6295\u5F71\u6362\u7B97\u4E3A\u8FD1\u4F3C WGS84",modelQuality:"schematic",note:"\u8BBE\u65BD\u7531\u4E1A\u4E3B\u6307\u8BA4\uFF1B\u4F4D\u7F6E\u53CA\u5F53\u524D\u5F00\u653E\u72B6\u6001\u672A\u72EC\u7ACB\u6838\u5B9E\u3002",searchable:!0});let t=i.places.find(e=>e.n==="\u864E\u5F62\u5C71\u8F66\u7AD9");t&&(t.aliases=[...new Set([...t.aliases||[],"\u864E\u5F62\u5C71\u8F66\u7AD9\u552E\u7968\u5904","\u864E\u5F62\u5C71\u552E\u7968\u5904"])]);for(let e of i.places)e.placeId=hl(e.n);return i.places}function cm(i,t,e){for(let n=i;n;n=n.parent){if(n.userData?.placeId)return t.get(n.userData.placeId);if(n.userData?.landmark&&e.has(n.userData.landmark))return e.get(n.userData.landmark)}}function hm(i,t){if(i?.style==="temple")for(let e of[i.name,i.precinct,i.templeGuess]){let n=t.get(e);if(n?.category==="temple")return n}}function um(i,t,e,n){for(let s=i;s;s=s.parent){if(s.userData?.buildingId)return n.get(s.userData.buildingId);let r=s.userData?.triangleIds?.[t];if(r!==void 0)return e[r]}}var Fo={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cx=0,fm=1,Px=2;var Z0=1,xd=2,Cr=3,eo=0,xs=1,pn=2;var Kr=0,Ra=1,dm=2,pm=3,mm=4,Lx=5,wo=100,Ix=101,Dx=102,gm=103,xm=104,Ux=200,Nx=201,Ox=202,Fx=203,Af=204,Rf=205,Bx=206,zx=207,kx=208,Hx=209,Vx=210,Gx=211,Wx=212,Xx=213,qx=214,Yx=0,$x=1,Zx=2,$c=3,Jx=4,jx=5,Kx=6,Qx=7,yd=0,ty=1,ey=2,Qr=0,ny=1,iy=2,sy=3,_d=4,ry=5,oy=6;var J0=300,La=301,Ia=302,Cf=303,Pf=304,zh=306,no=1e3,Js=1001,Lf=1002,Ai=1003,ym=1004;var qu=1005;var gs=1006,ay=1007;var Sl=1008;var to=1009,ly=1010,cy=1011,vd=1012,j0=1013,Jr=1014,jr=1015,El=1016,K0=1017,Q0=1018,Ao=1020,hy=1021,js=1023,uy=1024,fy=1025,Ro=1026,Da=1027,dy=1028,tg=1029,py=1030,eg=1031,ng=1033,Yu=33776,$u=33777,Zu=33778,Ju=33779,_m=35840,vm=35841,Mm=35842,bm=35843,ig=36196,Sm=37492,Em=37496,wm=37808,Tm=37809,Am=37810,Rm=37811,Cm=37812,Pm=37813,Lm=37814,Im=37815,Dm=37816,Um=37817,Nm=37818,Om=37819,Fm=37820,Bm=37821,ju=36492,zm=36494,km=36495,my=36283,Hm=36284,Vm=36285,Gm=36286;var Zc=2300,Jc=2301,Ku=2302,Wm=2400,Xm=2401,qm=2402;var sg=3e3,Co=3001,gy=3200,xy=3201,kh=0,yy=1,ks="",Fn="srgb",Lr="srgb-linear",Md="display-p3",Hh="display-p3-linear",jc="linear",si="srgb",Kc="rec709",Qc="p3";var aa=7680;var Ym=519,_y=512,vy=513,My=514,rg=515,by=516,Sy=517,Ey=518,wy=519,If=35044;var $m="300 es",Df=1035,Pr=2e3,th=2001,pr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ji=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zm=1234567,xl=Math.PI/180,wl=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ji[i&255]+ji[i>>8&255]+ji[i>>16&255]+ji[i>>24&255]+"-"+ji[t&255]+ji[t>>8&255]+"-"+ji[t>>16&15|64]+ji[t>>24&255]+"-"+ji[e&63|128]+ji[e>>8&255]+"-"+ji[e>>16&255]+ji[e>>24&255]+ji[n&255]+ji[n>>8&255]+ji[n>>16&255]+ji[n>>24&255]).toLowerCase()}function Ri(i,t,e){return Math.max(t,Math.min(e,i))}function bd(i,t){return(i%t+t)%t}function Ty(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ay(i,t,e){return i!==t?(e-i)/(t-i):0}function yl(i,t,e){return(1-e)*i+e*t}function Ry(i,t,e,n){return yl(i,t,1-Math.exp(-e*n))}function Cy(i,t=1){return t-Math.abs(bd(i,t*2)-t)}function Py(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ly(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Iy(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Dy(i,t){return i+Math.random()*(t-i)}function Uy(i){return i*(.5-Math.random())}function Ny(i){i!==void 0&&(Zm=i);let t=Zm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Oy(i){return i*xl}function Fy(i){return i*wl}function Uf(i){return(i&i-1)===0&&i!==0}function By(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zy(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),h=a(e/2),c=r((t+n)/2),u=a((t+n)/2),d=r((t-n)/2),g=a((t-n)/2),m=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(o*u,h*d,h*g,o*c);break;case"YZY":i.set(h*g,o*u,h*d,o*c);break;case"ZXZ":i.set(h*d,h*g,o*u,o*c);break;case"XZX":i.set(o*u,h*y,h*m,o*c);break;case"YXY":i.set(h*m,o*u,h*y,o*c);break;case"ZYZ":i.set(h*y,h*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vh={DEG2RAD:xl,RAD2DEG:wl,generateUUID:dr,clamp:Ri,euclideanModulo:bd,mapLinear:Ty,inverseLerp:Ay,lerp:yl,damp:Ry,pingpong:Cy,smoothstep:Py,smootherstep:Ly,randInt:Iy,randFloat:Dy,randFloatSpread:Uy,seededRandom:Ny,degToRad:Oy,radToDeg:Fy,isPowerOfTwo:Uf,ceilPowerOfTwo:By,floorPowerOfTwo:eh,setQuaternionFromProperEuler:zy,normalize:Hn,denormalize:fr},ge=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class i{constructor(t,e,n,s,r,a,o,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c)}set(t,e,n,s,r,a,o,h,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=h,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],u=n[4],d=n[7],g=n[2],m=n[5],y=n[8],v=s[0],f=s[3],x=s[6],A=s[1],M=s[4],P=s[7],C=s[2],T=s[5],I=s[8];return r[0]=a*v+o*A+h*C,r[3]=a*f+o*M+h*T,r[6]=a*x+o*P+h*I,r[1]=c*v+u*A+d*C,r[4]=c*f+u*M+d*T,r[7]=c*x+u*P+d*I,r[2]=g*v+m*A+y*C,r[5]=g*f+m*M+y*T,r[8]=g*x+m*P+y*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*h+s*r*c-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8],d=u*a-o*c,g=o*h-u*r,m=c*r-a*h,y=e*d+n*g+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return t[0]=d*v,t[1]=(s*c-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=g*v,t[4]=(u*e-s*h)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*h-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*o)+a+t,-s*c,s*h,-s*(-c*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Qu.makeScale(t,e)),this}rotate(t){return this.premultiply(Qu.makeRotation(-t)),this}translate(t,e){return this.premultiply(Qu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Qu=new Sn;function og(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function nh(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ky(){let i=nh("canvas");return i.style.display="block",i}var Jm={};function _l(i){i in Jm||(Jm[i]=!0,console.warn(i))}var jm=new Sn().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Km=new Sn().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_c={[Lr]:{transfer:jc,primaries:Kc,toReference:i=>i,fromReference:i=>i},[Fn]:{transfer:si,primaries:Kc,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Hh]:{transfer:jc,primaries:Qc,toReference:i=>i.applyMatrix3(Km),fromReference:i=>i.applyMatrix3(jm)},[Md]:{transfer:si,primaries:Qc,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Km),fromReference:i=>i.applyMatrix3(jm).convertLinearToSRGB()}},Hy=new Set([Lr,Hh]),Vn={enabled:!0,_workingColorSpace:Lr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Hy.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=_c[t].toReference,s=_c[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return _c[i].primaries},getTransfer:function(i){return i===ks?jc:_c[i].transfer}};function Ca(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tf(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var la,ih=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{la===void 0&&(la=nh("canvas")),la.width=t.width,la.height=t.height;let n=la.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=la}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nh("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ca(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ca(e[n]/255)*255):e[n]=Ca(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vy=0,sh=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=dr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ef(s[a].image)):r.push(ef(s[a]))}else r=ef(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ef(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ih.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gy=0,Rs=class i extends pr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Js,s=Js,r=gs,a=Sl,o=js,h=to,c=i.DEFAULT_ANISOTROPY,u=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=dr(),this.name="",this.source=new sh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(_l("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Co?Fn:ks),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==J0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case no:t.x=t.x-Math.floor(t.x);break;case Js:t.x=t.x<0?0:1;break;case Lf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case no:t.y=t.y-Math.floor(t.y);break;case Js:t.y=t.y<0?0:1;break;case Lf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return _l("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Fn?Co:sg}set encoding(t){_l("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Co?Fn:ks}};Rs.DEFAULT_IMAGE=null;Rs.DEFAULT_MAPPING=J0;Rs.DEFAULT_ANISOTROPY=1;var Bn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],u=h[4],d=h[8],g=h[1],m=h[5],y=h[9],v=h[2],f=h[6],x=h[10];if(Math.abs(u-g)<.01&&Math.abs(d-v)<.01&&Math.abs(y-f)<.01){if(Math.abs(u+g)<.1&&Math.abs(d+v)<.1&&Math.abs(y+f)<.1&&Math.abs(c+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,P=(m+1)/2,C=(x+1)/2,T=(u+g)/4,I=(d+v)/4,q=(y+f)/4;return M>P&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=I/n):P>C?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=T/s,r=q/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=I/r,s=q/r),this.set(n,s,r,e),this}let A=Math.sqrt((f-y)*(f-y)+(d-v)*(d-v)+(g-u)*(g-u));return Math.abs(A)<.001&&(A=1),this.x=(f-y)/A,this.y=(d-v)/A,this.z=(g-u)/A,this.w=Math.acos((c+m+x-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nf=class extends pr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Bn(0,0,t,e),this.scissorTest=!1,this.viewport=new Bn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(_l("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Co?Fn:ks),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gs,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Rs(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new sh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ir=class extends Nf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rh=class extends Rs{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Of=class extends Rs{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let h=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],g=r[a+0],m=r[a+1],y=r[a+2],v=r[a+3];if(o===0){t[e+0]=h,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=g,t[e+1]=m,t[e+2]=y,t[e+3]=v;return}if(d!==v||h!==g||c!==m||u!==y){let f=1-o,x=h*g+c*m+u*y+d*v,A=x>=0?1:-1,M=1-x*x;if(M>Number.EPSILON){let C=Math.sqrt(M),T=Math.atan2(C,x*A);f=Math.sin(f*T)/C,o=Math.sin(o*T)/C}let P=o*A;if(h=h*f+g*P,c=c*f+m*P,u=u*f+y*P,d=d*f+v*P,f===1-o){let C=1/Math.sqrt(h*h+c*c+u*u+d*d);h*=C,c*=C,u*=C,d*=C}}t[e]=h,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],h=n[s+1],c=n[s+2],u=n[s+3],d=r[a],g=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+u*d+h*m-c*g,t[e+1]=h*y+u*g+c*d-o*m,t[e+2]=c*y+u*m+o*g-h*d,t[e+3]=u*y-o*d-h*g-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),g=h(n/2),m=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=g*u*d+c*m*y,this._y=c*m*d-g*u*y,this._z=c*u*y+g*m*d,this._w=c*u*d-g*m*y;break;case"YXZ":this._x=g*u*d+c*m*y,this._y=c*m*d-g*u*y,this._z=c*u*y-g*m*d,this._w=c*u*d+g*m*y;break;case"ZXY":this._x=g*u*d-c*m*y,this._y=c*m*d+g*u*y,this._z=c*u*y+g*m*d,this._w=c*u*d-g*m*y;break;case"ZYX":this._x=g*u*d-c*m*y,this._y=c*m*d+g*u*y,this._z=c*u*y-g*m*d,this._w=c*u*d+g*m*y;break;case"YZX":this._x=g*u*d+c*m*y,this._y=c*m*d+g*u*y,this._z=c*u*y-g*m*d,this._w=c*u*d-g*m*y;break;case"XZY":this._x=g*u*d-c*m*y,this._y=c*m*d-g*u*y,this._z=c*u*y+g*m*d,this._w=c*u*d+g*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],c=e[2],u=e[6],d=e[10],g=n+o+d;if(g>0){let m=.5/Math.sqrt(g+1);this._w=.25/m,this._x=(u-h)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-h)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(h+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(h+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ri(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*h,this._y=s*u+a*h+r*o-n*c,this._z=r*u+a*c+n*h-s*o,this._w=a*u-n*o-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(h),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,g=Math.sin(e*u)/c;return this._w=a*d+this._w*g,this._x=n*d+this._x*g,this._y=s*d+this._y*g,this._z=r*d+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Qm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Qm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+h*c+a*d-o*u,this.y=n+h*u+o*c-r*d,this.z=s+h*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nf.copy(this).projectOnVector(t),this.sub(nf)}reflect(t){return this.sub(nf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nf=new V,Qm=new ys,Qi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qs):qs.fromBufferAttribute(r,a),qs.applyMatrix4(t.matrixWorld),this.expandByPoint(qs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vc.copy(n.boundingBox)),vc.applyMatrix4(t.matrixWorld),this.union(vc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,qs),qs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ul),Mc.subVectors(this.max,ul),ca.subVectors(t.a,ul),ha.subVectors(t.b,ul),ua.subVectors(t.c,ul),Xr.subVectors(ha,ca),qr.subVectors(ua,ha),vo.subVectors(ca,ua);let e=[0,-Xr.z,Xr.y,0,-qr.z,qr.y,0,-vo.z,vo.y,Xr.z,0,-Xr.x,qr.z,0,-qr.x,vo.z,0,-vo.x,-Xr.y,Xr.x,0,-qr.y,qr.x,0,-vo.y,vo.x,0];return!sf(e,ca,ha,ua,Mc)||(e=[1,0,0,0,1,0,0,0,1],!sf(e,ca,ha,ua,Mc))?!1:(bc.crossVectors(Xr,qr),e=[bc.x,bc.y,bc.z],sf(e,ca,ha,ua,Mc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Er),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Er=[new V,new V,new V,new V,new V,new V,new V,new V],qs=new V,vc=new Qi,ca=new V,ha=new V,ua=new V,Xr=new V,qr=new V,vo=new V,ul=new V,Mc=new V,bc=new V,Mo=new V;function sf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mo.fromArray(i,r);let o=s.x*Math.abs(Mo.x)+s.y*Math.abs(Mo.y)+s.z*Math.abs(Mo.z),h=t.dot(Mo),c=e.dot(Mo),u=n.dot(Mo);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>o)return!1}return!0}var Wy=new Qi,fl=new V,rf=new V,_s=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wy.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fl.subVectors(t,this.center);let e=fl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fl.copy(t.center).add(rf)),this.expandByPoint(fl.copy(t.center).sub(rf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wr=new V,of=new V,Sc=new V,Yr=new V,af=new V,Ec=new V,lf=new V,Po=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wr.copy(this.origin).addScaledVector(this.direction,e),wr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){of.copy(t).add(e).multiplyScalar(.5),Sc.copy(e).sub(t).normalize(),Yr.copy(this.origin).sub(of);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Sc),o=Yr.dot(this.direction),h=-Yr.dot(Sc),c=Yr.lengthSq(),u=Math.abs(1-a*a),d,g,m,y;if(u>0)if(d=a*h-o,g=a*o-h,y=r*u,d>=0)if(g>=-y)if(g<=y){let v=1/u;d*=v,g*=v,m=d*(d+a*g+2*o)+g*(a*d+g+2*h)+c}else g=r,d=Math.max(0,-(a*g+o)),m=-d*d+g*(g+2*h)+c;else g=-r,d=Math.max(0,-(a*g+o)),m=-d*d+g*(g+2*h)+c;else g<=-y?(d=Math.max(0,-(-a*r+o)),g=d>0?-r:Math.min(Math.max(-r,-h),r),m=-d*d+g*(g+2*h)+c):g<=y?(d=0,g=Math.min(Math.max(-r,-h),r),m=g*(g+2*h)+c):(d=Math.max(0,-(a*r+o)),g=d>0?r:Math.min(Math.max(-r,-h),r),m=-d*d+g*(g+2*h)+c);else g=a>0?-r:r,d=Math.max(0,-(a*g+o)),m=-d*d+g*(g+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(of).addScaledVector(Sc,g),m}intersectSphere(t,e){wr.subVectors(t.center,this.origin);let n=wr.dot(this.direction),s=wr.dot(wr)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,h,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,s=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,s=(t.min.x-g.x)*c),u>=0?(r=(t.min.y-g.y)*u,a=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,a=(t.min.y-g.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-g.z)*d,h=(t.max.z-g.z)*d):(o=(t.max.z-g.z)*d,h=(t.min.z-g.z)*d),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wr)!==null}intersectTriangle(t,e,n,s,r){af.subVectors(e,t),Ec.subVectors(n,t),lf.crossVectors(af,Ec);let a=this.direction.dot(lf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yr.subVectors(this.origin,t);let h=o*this.direction.dot(Ec.crossVectors(Yr,Ec));if(h<0)return null;let c=o*this.direction.dot(af.cross(Yr));if(c<0||h+c>a)return null;let u=-o*Yr.dot(lf);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class i{constructor(t,e,n,s,r,a,o,h,c,u,d,g,m,y,v,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c,u,d,g,m,y,v,f)}set(t,e,n,s,r,a,o,h,c,u,d,g,m,y,v,f){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=h,x[2]=c,x[6]=u,x[10]=d,x[14]=g,x[3]=m,x[7]=y,x[11]=v,x[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/fa.setFromMatrixColumn(t,0).length(),r=1/fa.setFromMatrixColumn(t,1).length(),a=1/fa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let g=a*u,m=a*d,y=o*u,v=o*d;e[0]=h*u,e[4]=-h*d,e[8]=c,e[1]=m+y*c,e[5]=g-v*c,e[9]=-o*h,e[2]=v-g*c,e[6]=y+m*c,e[10]=a*h}else if(t.order==="YXZ"){let g=h*u,m=h*d,y=c*u,v=c*d;e[0]=g+v*o,e[4]=y*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-y,e[6]=v+g*o,e[10]=a*h}else if(t.order==="ZXY"){let g=h*u,m=h*d,y=c*u,v=c*d;e[0]=g-v*o,e[4]=-a*d,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*u,e[9]=v-g*o,e[2]=-a*c,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let g=a*u,m=a*d,y=o*u,v=o*d;e[0]=h*u,e[4]=y*c-m,e[8]=g*c+v,e[1]=h*d,e[5]=v*c+g,e[9]=m*c-y,e[2]=-c,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let g=a*h,m=a*c,y=o*h,v=o*c;e[0]=h*u,e[4]=v-g*d,e[8]=y*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+y,e[10]=g-v*d}else if(t.order==="XZY"){let g=a*h,m=a*c,y=o*h,v=o*c;e[0]=h*u,e[4]=-d,e[8]=c*u,e[1]=g*d+v,e[5]=a*u,e[9]=m*d-y,e[2]=y*d-m,e[6]=o*u,e[10]=v*d+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xy,t,qy)}lookAt(t,e,n){let s=this.elements;return Ts.subVectors(t,e),Ts.lengthSq()===0&&(Ts.z=1),Ts.normalize(),$r.crossVectors(n,Ts),$r.lengthSq()===0&&(Math.abs(n.z)===1?Ts.x+=1e-4:Ts.z+=1e-4,Ts.normalize(),$r.crossVectors(n,Ts)),$r.normalize(),wc.crossVectors(Ts,$r),s[0]=$r.x,s[4]=wc.x,s[8]=Ts.x,s[1]=$r.y,s[5]=wc.y,s[9]=Ts.y,s[2]=$r.z,s[6]=wc.z,s[10]=Ts.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],u=n[1],d=n[5],g=n[9],m=n[13],y=n[2],v=n[6],f=n[10],x=n[14],A=n[3],M=n[7],P=n[11],C=n[15],T=s[0],I=s[4],q=s[8],R=s[12],E=s[1],ot=s[5],dt=s[9],Ot=s[13],J=s[2],lt=s[6],vt=s[10],Kt=s[14],Ut=s[3],Vt=s[7],Ft=s[11],jt=s[15];return r[0]=a*T+o*E+h*J+c*Ut,r[4]=a*I+o*ot+h*lt+c*Vt,r[8]=a*q+o*dt+h*vt+c*Ft,r[12]=a*R+o*Ot+h*Kt+c*jt,r[1]=u*T+d*E+g*J+m*Ut,r[5]=u*I+d*ot+g*lt+m*Vt,r[9]=u*q+d*dt+g*vt+m*Ft,r[13]=u*R+d*Ot+g*Kt+m*jt,r[2]=y*T+v*E+f*J+x*Ut,r[6]=y*I+v*ot+f*lt+x*Vt,r[10]=y*q+v*dt+f*vt+x*Ft,r[14]=y*R+v*Ot+f*Kt+x*jt,r[3]=A*T+M*E+P*J+C*Ut,r[7]=A*I+M*ot+P*lt+C*Vt,r[11]=A*q+M*dt+P*vt+C*Ft,r[15]=A*R+M*Ot+P*Kt+C*jt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],c=t[13],u=t[2],d=t[6],g=t[10],m=t[14],y=t[3],v=t[7],f=t[11],x=t[15];return y*(+r*h*d-s*c*d-r*o*g+n*c*g+s*o*m-n*h*m)+v*(+e*h*m-e*c*g+r*a*g-s*a*m+s*c*u-r*h*u)+f*(+e*c*d-e*o*m-r*a*d+n*a*m+r*o*u-n*c*u)+x*(-s*o*u-e*h*d+e*o*g+s*a*d-n*a*g+n*h*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8],d=t[9],g=t[10],m=t[11],y=t[12],v=t[13],f=t[14],x=t[15],A=d*f*c-v*g*c+v*h*m-o*f*m-d*h*x+o*g*x,M=y*g*c-u*f*c-y*h*m+a*f*m+u*h*x-a*g*x,P=u*v*c-y*d*c+y*o*m-a*v*m-u*o*x+a*d*x,C=y*d*h-u*v*h-y*o*g+a*v*g+u*o*f-a*d*f,T=e*A+n*M+s*P+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=A*I,t[1]=(v*g*r-d*f*r-v*s*m+n*f*m+d*s*x-n*g*x)*I,t[2]=(o*f*r-v*h*r+v*s*c-n*f*c-o*s*x+n*h*x)*I,t[3]=(d*h*r-o*g*r-d*s*c+n*g*c+o*s*m-n*h*m)*I,t[4]=M*I,t[5]=(u*f*r-y*g*r+y*s*m-e*f*m-u*s*x+e*g*x)*I,t[6]=(y*h*r-a*f*r-y*s*c+e*f*c+a*s*x-e*h*x)*I,t[7]=(a*g*r-u*h*r+u*s*c-e*g*c-a*s*m+e*h*m)*I,t[8]=P*I,t[9]=(y*d*r-u*v*r-y*n*m+e*v*m+u*n*x-e*d*x)*I,t[10]=(a*v*r-y*o*r+y*n*c-e*v*c-a*n*x+e*o*x)*I,t[11]=(u*o*r-a*d*r-u*n*c+e*d*c+a*n*m-e*o*m)*I,t[12]=C*I,t[13]=(u*v*s-y*d*s+y*n*g-e*v*g-u*n*f+e*d*f)*I,t[14]=(y*o*s-a*v*s-y*n*h+e*v*h+a*n*f-e*o*f)*I,t[15]=(a*d*s-u*o*s+u*n*h-e*d*h-a*n*g+e*o*g)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,h=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*h,c*h+s*o,0,c*o+s*h,u*o+n,u*h-s*a,0,c*h-s*o,u*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,c=r+r,u=a+a,d=o+o,g=r*c,m=r*u,y=r*d,v=a*u,f=a*d,x=o*d,A=h*c,M=h*u,P=h*d,C=n.x,T=n.y,I=n.z;return s[0]=(1-(v+x))*C,s[1]=(m+P)*C,s[2]=(y-M)*C,s[3]=0,s[4]=(m-P)*T,s[5]=(1-(g+x))*T,s[6]=(f+A)*T,s[7]=0,s[8]=(y+M)*I,s[9]=(f-A)*I,s[10]=(1-(g+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=fa.set(s[0],s[1],s[2]).length(),a=fa.set(s[4],s[5],s[6]).length(),o=fa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ys.copy(this);let c=1/r,u=1/a,d=1/o;return Ys.elements[0]*=c,Ys.elements[1]*=c,Ys.elements[2]*=c,Ys.elements[4]*=u,Ys.elements[5]*=u,Ys.elements[6]*=u,Ys.elements[8]*=d,Ys.elements[9]*=d,Ys.elements[10]*=d,e.setFromRotationMatrix(Ys),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Pr){let h=this.elements,c=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),g=(n+s)/(n-s),m,y;if(o===Pr)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===th)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Pr){let h=this.elements,c=1/(e-t),u=1/(n-s),d=1/(a-r),g=(e+t)*c,m=(n+s)*u,y,v;if(o===Pr)y=(a+r)*d,v=-2*d;else if(o===th)y=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*c,h[4]=0,h[8]=0,h[12]=-g,h[1]=0,h[5]=2*u,h[9]=0,h[13]=-m,h[2]=0,h[6]=0,h[10]=v,h[14]=-y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fa=new V,Ys=new Un,Xy=new V(0,0,0),qy=new V(1,1,1),$r=new V,wc=new V,Ts=new V,t0=new Un,e0=new ys,oh=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],u=s[9],d=s[2],g=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ri(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ri(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ri(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ri(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ri(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ri(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return t0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(t0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return e0.setFromEuler(this),this.setFromQuaternion(e0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oh.DEFAULT_ORDER="XYZ";var Tl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yy=0,n0=new V,da=new ys,Tr=new Un,Tc=new V,dl=new V,$y=new V,Zy=new ys,i0=new V(1,0,0),s0=new V(0,1,0),r0=new V(0,0,1),Jy={type:"added"},jy={type:"removed"},xi=class i extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new oh,n=new ys,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Un},normalMatrix:{value:new Sn}}),this.matrix=new Un,this.matrixWorld=new Un,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.multiply(da),this}rotateOnWorldAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.premultiply(da),this}rotateX(t){return this.rotateOnAxis(i0,t)}rotateY(t){return this.rotateOnAxis(s0,t)}rotateZ(t){return this.rotateOnAxis(r0,t)}translateOnAxis(t,e){return n0.copy(t).applyQuaternion(this.quaternion),this.position.add(n0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(i0,t)}translateY(t){return this.translateOnAxis(s0,t)}translateZ(t){return this.translateOnAxis(r0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tc.copy(t):Tc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(dl,Tc,this.up):Tr.lookAt(Tc,dl,this.up),this.quaternion.setFromRotationMatrix(Tr),s&&(Tr.extractRotation(s.matrixWorld),da.setFromRotationMatrix(Tr),this.quaternion.premultiply(da.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Jy)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jy)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,t,$y),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dl,Zy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let d=h[c];r(t.shapes,d)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),g=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),g.length>0&&(n.skeletons=g),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let h=[];for(let c in o){let u=o[c];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xi.DEFAULT_UP=new V(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $s=new V,Ar=new V,cf=new V,Rr=new V,pa=new V,ma=new V,o0=new V,hf=new V,uf=new V,ff=new V,Ac=!1,Ea=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$s.subVectors(t,e),s.cross($s);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$s.subVectors(s,e),Ar.subVectors(n,e),cf.subVectors(t,e);let a=$s.dot($s),o=$s.dot(Ar),h=$s.dot(cf),c=Ar.dot(Ar),u=Ar.dot(cf),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let g=1/d,m=(c*h-o*u)*g,y=(a*u-o*h)*g;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rr)===null?!1:Rr.x>=0&&Rr.y>=0&&Rr.x+Rr.y<=1}static getUV(t,e,n,s,r,a,o,h){return Ac===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ac=!0),this.getInterpolation(t,e,n,s,r,a,o,h)}static getInterpolation(t,e,n,s,r,a,o,h){return this.getBarycoord(t,e,n,s,Rr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Rr.x),h.addScaledVector(a,Rr.y),h.addScaledVector(o,Rr.z),h)}static isFrontFacing(t,e,n,s){return $s.subVectors(n,e),Ar.subVectors(t,e),$s.cross(Ar).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $s.subVectors(this.c,this.b),Ar.subVectors(this.a,this.b),$s.cross(Ar).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Ac===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ac=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pa.subVectors(s,n),ma.subVectors(r,n),hf.subVectors(t,n);let h=pa.dot(hf),c=ma.dot(hf);if(h<=0&&c<=0)return e.copy(n);uf.subVectors(t,s);let u=pa.dot(uf),d=ma.dot(uf);if(u>=0&&d<=u)return e.copy(s);let g=h*d-u*c;if(g<=0&&h>=0&&u<=0)return a=h/(h-u),e.copy(n).addScaledVector(pa,a);ff.subVectors(t,r);let m=pa.dot(ff),y=ma.dot(ff);if(y>=0&&m<=y)return e.copy(r);let v=m*c-h*y;if(v<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(ma,o);let f=u*y-m*d;if(f<=0&&d-u>=0&&m-y>=0)return o0.subVectors(r,s),o=(d-u)/(d-u+(m-y)),e.copy(s).addScaledVector(o0,o);let x=1/(f+v+g);return a=v*x,o=g*x,e.copy(n).addScaledVector(pa,a).addScaledVector(ma,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zr={h:0,s:0,l:0},Rc={h:0,s:0,l:0};function df(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var un=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Vn.workingColorSpace){if(t=bd(t,1),e=Ri(e,0,1),n=Ri(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=df(a,r,t+1/3),this.g=df(a,r,t),this.b=df(a,r,t-1/3)}return Vn.toWorkingColorSpace(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=ag[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ca(t.r),this.g=Ca(t.g),this.b=Ca(t.b),this}copyLinearToSRGB(t){return this.r=tf(t.r),this.g=tf(t.g),this.b=tf(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Vn.fromWorkingColorSpace(Ki.copy(this),t),Math.round(Ri(Ki.r*255,0,255))*65536+Math.round(Ri(Ki.g*255,0,255))*256+Math.round(Ri(Ki.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vn.workingColorSpace){Vn.fromWorkingColorSpace(Ki.copy(this),e);let n=Ki.r,s=Ki.g,r=Ki.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,c,u=(o+a)/2;if(o===a)h=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return t.h=h,t.s=c,t.l=u,t}getRGB(t,e=Vn.workingColorSpace){return Vn.fromWorkingColorSpace(Ki.copy(this),e),t.r=Ki.r,t.g=Ki.g,t.b=Ki.b,t}getStyle(t=Fn){Vn.fromWorkingColorSpace(Ki.copy(this),t);let e=Ki.r,n=Ki.g,s=Ki.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zr),this.setHSL(Zr.h+t,Zr.s+e,Zr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zr),t.getHSL(Rc);let n=yl(Zr.h,Rc.h,e),s=yl(Zr.s,Rc.s,e),r=yl(Zr.l,Rc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new un;un.NAMES=ag;var Ky=0,mr=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ky++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=Ra,this.side=eo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Af,this.blendDst=Rf,this.blendEquation=wo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new un(0,0,0),this.blendAlpha=0,this.depthFunc=$c,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ra&&(n.blending=this.blending),this.side!==eo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Af&&(n.blendSrc=this.blendSrc),this.blendDst!==Rf&&(n.blendDst=this.blendDst),this.blendEquation!==wo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$c&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ym&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==aa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==aa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==aa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},hs=class extends mr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ti=new V,Cc=new ge,Yn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=If,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=jr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cc.fromBufferAttribute(this,e),Cc.applyMatrix3(t),this.setXY(e,Cc.x,Cc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix3(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix4(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyNormalMatrix(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.transformDirection(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==If&&(t.usage=this.usage),t}};var ah=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lh=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qe=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Qy=0,zs=new Un,pf=new xi,ga=new V,As=new Qi,pl=new Qi,Bi=new V,Rn=class i extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(og(t)?lh:ah)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zs.makeRotationFromQuaternion(t),this.applyMatrix4(zs),this}rotateX(t){return zs.makeRotationX(t),this.applyMatrix4(zs),this}rotateY(t){return zs.makeRotationY(t),this.applyMatrix4(zs),this}rotateZ(t){return zs.makeRotationZ(t),this.applyMatrix4(zs),this}translate(t,e,n){return zs.makeTranslation(t,e,n),this.applyMatrix4(zs),this}scale(t,e,n){return zs.makeScale(t,e,n),this.applyMatrix4(zs),this}lookAt(t){return pf.lookAt(t),pf.updateMatrix(),this.applyMatrix4(pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];As.setFromBufferAttribute(r),this.morphTargetsRelative?(Bi.addVectors(this.boundingBox.min,As.min),this.boundingBox.expandByPoint(Bi),Bi.addVectors(this.boundingBox.max,As.max),this.boundingBox.expandByPoint(Bi)):(this.boundingBox.expandByPoint(As.min),this.boundingBox.expandByPoint(As.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(As.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pl.setFromBufferAttribute(o),this.morphTargetsRelative?(Bi.addVectors(As.min,pl.min),As.expandByPoint(Bi),Bi.addVectors(As.max,pl.max),As.expandByPoint(Bi)):(As.expandByPoint(pl.min),As.expandByPoint(pl.max))}As.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Bi.fromBufferAttribute(o,c),h&&(ga.fromBufferAttribute(t,c),Bi.add(ga)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*o),4));let h=this.getAttribute("tangent").array,c=[],u=[];for(let E=0;E<o;E++)c[E]=new V,u[E]=new V;let d=new V,g=new V,m=new V,y=new ge,v=new ge,f=new ge,x=new V,A=new V;function M(E,ot,dt){d.fromArray(s,E*3),g.fromArray(s,ot*3),m.fromArray(s,dt*3),y.fromArray(a,E*2),v.fromArray(a,ot*2),f.fromArray(a,dt*2),g.sub(d),m.sub(d),v.sub(y),f.sub(y);let Ot=1/(v.x*f.y-f.x*v.y);isFinite(Ot)&&(x.copy(g).multiplyScalar(f.y).addScaledVector(m,-v.y).multiplyScalar(Ot),A.copy(m).multiplyScalar(v.x).addScaledVector(g,-f.x).multiplyScalar(Ot),c[E].add(x),c[ot].add(x),c[dt].add(x),u[E].add(A),u[ot].add(A),u[dt].add(A))}let P=this.groups;P.length===0&&(P=[{start:0,count:n.length}]);for(let E=0,ot=P.length;E<ot;++E){let dt=P[E],Ot=dt.start,J=dt.count;for(let lt=Ot,vt=Ot+J;lt<vt;lt+=3)M(n[lt+0],n[lt+1],n[lt+2])}let C=new V,T=new V,I=new V,q=new V;function R(E){I.fromArray(r,E*3),q.copy(I);let ot=c[E];C.copy(ot),C.sub(I.multiplyScalar(I.dot(ot))).normalize(),T.crossVectors(q,ot);let Ot=T.dot(u[E])<0?-1:1;h[E*4]=C.x,h[E*4+1]=C.y,h[E*4+2]=C.z,h[E*4+3]=Ot}for(let E=0,ot=P.length;E<ot;++E){let dt=P[E],Ot=dt.start,J=dt.count;for(let lt=Ot,vt=Ot+J;lt<vt;lt+=3)R(n[lt+0]),R(n[lt+1]),R(n[lt+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,m=n.count;g<m;g++)n.setXYZ(g,0,0,0);let s=new V,r=new V,a=new V,o=new V,h=new V,c=new V,u=new V,d=new V;if(t)for(let g=0,m=t.count;g<m;g+=3){let y=t.getX(g+0),v=t.getX(g+1),f=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),c.fromBufferAttribute(n,f),o.add(u),h.add(u),c.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let g=0,m=e.count;g<m;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(g+0,u.x,u.y,u.z),n.setXYZ(g+1,u.x,u.y,u.z),n.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(o,h){let c=o.array,u=o.itemSize,d=o.normalized,g=new c.constructor(h.length*u),m=0,y=0;for(let v=0,f=h.length;v<f;v++){o.isInterleavedBufferAttribute?m=h[v]*o.data.stride+o.offset:m=h[v]*u;for(let x=0;x<u;x++)g[y++]=c[m++]}return new Yn(g,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],c=t(h,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let h=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let g=c[u],m=t(g,n);h.push(m)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let d=0,g=c.length;d<g;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let g=0,m=d.length;g<m;g++)u.push(d[g].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},a0=new Un,bo=new Po,Pc=new _s,l0=new V,xa=new V,ya=new V,_a=new V,mf=new V,Lc=new V,Ic=new ge,Dc=new ge,Uc=new ge,c0=new V,h0=new V,u0=new V,Nc=new V,Oc=new V,Je=class extends xi{constructor(t=new Rn,e=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Lc.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=o[h],d=r[h];u!==0&&(mf.fromBufferAttribute(d,t),a?Lc.addScaledVector(mf,u):Lc.addScaledVector(mf.sub(e),u))}e.add(Lc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),bo.copy(t.ray).recast(t.near),!(Pc.containsPoint(bo.origin)===!1&&(bo.intersectSphere(Pc,l0)===null||bo.origin.distanceToSquared(l0)>(t.far-t.near)**2))&&(a0.copy(r).invert(),bo.copy(t.ray).applyMatrix4(a0),!(n.boundingBox!==null&&bo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bo)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,g=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,v=g.length;y<v;y++){let f=g[y],x=a[f.materialIndex],A=Math.max(f.start,m.start),M=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let P=A,C=M;P<C;P+=3){let T=o.getX(P),I=o.getX(P+1),q=o.getX(P+2);s=Fc(this,x,t,n,c,u,d,T,I,q),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let f=y,x=v;f<x;f+=3){let A=o.getX(f),M=o.getX(f+1),P=o.getX(f+2);s=Fc(this,a,t,n,c,u,d,A,M,P),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,v=g.length;y<v;y++){let f=g[y],x=a[f.materialIndex],A=Math.max(f.start,m.start),M=Math.min(h.count,Math.min(f.start+f.count,m.start+m.count));for(let P=A,C=M;P<C;P+=3){let T=P,I=P+1,q=P+2;s=Fc(this,x,t,n,c,u,d,T,I,q),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(h.count,m.start+m.count);for(let f=y,x=v;f<x;f+=3){let A=f,M=f+1,P=f+2;s=Fc(this,a,t,n,c,u,d,A,M,P),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function t_(i,t,e,n,s,r,a,o){let h;if(t.side===xs?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,t.side===eo,o),h===null)return null;Oc.copy(o),Oc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Oc);return c<e.near||c>e.far?null:{distance:c,point:Oc.clone(),object:i}}function Fc(i,t,e,n,s,r,a,o,h,c){i.getVertexPosition(o,xa),i.getVertexPosition(h,ya),i.getVertexPosition(c,_a);let u=t_(i,t,e,n,xa,ya,_a,Nc);if(u){s&&(Ic.fromBufferAttribute(s,o),Dc.fromBufferAttribute(s,h),Uc.fromBufferAttribute(s,c),u.uv=Ea.getInterpolation(Nc,xa,ya,_a,Ic,Dc,Uc,new ge)),r&&(Ic.fromBufferAttribute(r,o),Dc.fromBufferAttribute(r,h),Uc.fromBufferAttribute(r,c),u.uv1=Ea.getInterpolation(Nc,xa,ya,_a,Ic,Dc,Uc,new ge),u.uv2=u.uv1),a&&(c0.fromBufferAttribute(a,o),h0.fromBufferAttribute(a,h),u0.fromBufferAttribute(a,c),u.normal=Ea.getInterpolation(Nc,xa,ya,_a,c0,h0,u0,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:h,c,normal:new V,materialIndex:0};Ea.getNormal(xa,ya,_a,d.normal),u.face=d}return u}var Mi=class i extends Rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],u=[],d=[],g=0,m=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(d,2));function y(v,f,x,A,M,P,C,T,I,q,R){let E=P/I,ot=C/q,dt=P/2,Ot=C/2,J=T/2,lt=I+1,vt=q+1,Kt=0,Ut=0,Vt=new V;for(let Ft=0;Ft<vt;Ft++){let jt=Ft*ot-Ot;for(let Me=0;Me<lt;Me++){let Ct=Me*E-dt;Vt[v]=Ct*A,Vt[f]=jt*M,Vt[x]=J,c.push(Vt.x,Vt.y,Vt.z),Vt[v]=0,Vt[f]=0,Vt[x]=T>0?1:-1,u.push(Vt.x,Vt.y,Vt.z),d.push(Me/I),d.push(1-Ft/q),Kt+=1}}for(let Ft=0;Ft<q;Ft++)for(let jt=0;jt<I;jt++){let Me=g+jt+lt*Ft,Ct=g+jt+lt*(Ft+1),oe=g+(jt+1)+lt*(Ft+1),ue=g+(jt+1)+lt*Ft;h.push(Me,Ct,ue),h.push(Ct,oe,ue),Ut+=6}o.addGroup(m,Ut,R),m+=Ut,g+=Kt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ua(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ls(i){let t={};for(let e=0;e<i.length;e++){let n=Ua(i[e]);for(let s in n)t[s]=n[s]}return t}function e_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function lg(i){return i.getRenderTarget()===null?i.outputColorSpace:Vn.workingColorSpace}var Gh={clone:Ua,merge:ls},n_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qs=class extends mr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n_,this.fragmentShader=i_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ua(t.uniforms),this.uniformsGroups=e_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ch=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Un,this.projectionMatrix=new Un,this.projectionMatrixInverse=new Un,this.coordinateSystem=Pr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=class extends ch{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wl*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},va=-90,Ma=1,Ff=class extends xi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vi(va,Ma,t,e);s.layers=this.layers,this.add(s);let r=new Vi(va,Ma,t,e);r.layers=this.layers,this.add(r);let a=new Vi(va,Ma,t,e);a.layers=this.layers,this.add(a);let o=new Vi(va,Ma,t,e);o.layers=this.layers,this.add(o);let h=new Vi(va,Ma,t,e);h.layers=this.layers,this.add(h);let c=new Vi(va,Ma,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,h]=e;for(let c of e)this.remove(c);if(t===Pr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===th)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,c,u]=this.children,d=t.getRenderTarget(),g=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,g,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},hh=class extends Rs{constructor(t,e,n,s,r,a,o,h,c,u){t=t!==void 0?t:[],e=e!==void 0?e:La,super(t,e,n,s,r,a,o,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bf=class extends Ir{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(_l("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Co?Fn:ks),this.texture=new hh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new Qs({name:"CubemapFromEquirect",uniforms:Ua(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xs,blending:Kr});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===Sl&&(e.minFilter=gs),new Ff(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gf=new V,s_=new V,r_=new Sn,Zs=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gf.subVectors(n,e).cross(s_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r_.getNormalMatrix(t),s=this.coplanarPoint(gf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},So=new _s,Bc=new V,Al=class{constructor(t=new Zs,e=new Zs,n=new Zs,s=new Zs,r=new Zs,a=new Zs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pr){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],h=s[3],c=s[4],u=s[5],d=s[6],g=s[7],m=s[8],y=s[9],v=s[10],f=s[11],x=s[12],A=s[13],M=s[14],P=s[15];if(n[0].setComponents(h-r,g-c,f-m,P-x).normalize(),n[1].setComponents(h+r,g+c,f+m,P+x).normalize(),n[2].setComponents(h+a,g+u,f+y,P+A).normalize(),n[3].setComponents(h-a,g-u,f-y,P-A).normalize(),n[4].setComponents(h-o,g-d,f-v,P-M).normalize(),e===Pr)n[5].setComponents(h+o,g+d,f+v,P+M).normalize();else if(e===th)n[5].setComponents(o,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),So.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),So.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(So)}intersectsSprite(t){return So.center.set(0,0,0),So.radius=.7071067811865476,So.applyMatrix4(t.matrixWorld),this.intersectsSphere(So)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Bc.x=s.normal.x>0?t.max.x:t.min.x,Bc.y=s.normal.y>0?t.max.y:t.min.y,Bc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cg(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function o_(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,u){let d=c.array,g=c.usage,m=d.byteLength,y=i.createBuffer();i.bindBuffer(u,y),i.bufferData(u,d,g),c.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,u,d){let g=u.array,m=u._updateRange,y=u.updateRanges;if(i.bindBuffer(d,c),m.count===-1&&y.length===0&&i.bufferSubData(d,0,g),y.length!==0){for(let v=0,f=y.length;v<f;v++){let x=y[v];e?i.bufferSubData(d,x.start*g.BYTES_PER_ELEMENT,g,x.start,x.count):i.bufferSubData(d,x.start*g.BYTES_PER_ELEMENT,g.subarray(x.start,x.start+x.count))}u.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(d,m.offset*g.BYTES_PER_ELEMENT,g,m.offset,m.count):i.bufferSubData(d,m.offset*g.BYTES_PER_ELEMENT,g.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(i.deleteBuffer(u.buffer),n.delete(c))}function h(c,u){if(c.isGLBufferAttribute){let g=n.get(c);(!g||g.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=n.get(c);if(d===void 0)n.set(c,s(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,u),d.version=c.version}}return{get:a,remove:o,update:h}}var ts=class i extends Rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),h=Math.floor(s),c=o+1,u=h+1,d=t/o,g=e/h,m=[],y=[],v=[],f=[];for(let x=0;x<u;x++){let A=x*g-a;for(let M=0;M<c;M++){let P=M*d-r;y.push(P,-A,0),v.push(0,0,1),f.push(M/o),f.push(1-x/h)}}for(let x=0;x<h;x++)for(let A=0;A<o;A++){let M=A+c*x,P=A+c*(x+1),C=A+1+c*(x+1),T=A+1+c*x;m.push(M,P,T),m.push(P,C,T)}this.setIndex(m),this.setAttribute("position",new Qe(y,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},a_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l_=`#ifdef USE_ALPHAHASH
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
#endif`,c_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,f_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d_=`#ifdef USE_AOMAP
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
#endif`,p_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m_=`#ifdef USE_BATCHING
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
#endif`,g_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,x_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v_=`#ifdef USE_IRIDESCENCE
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
#endif`,M_=`#ifdef USE_BUMPMAP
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
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,P_=`#define PI 3.141592653589793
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
} // validated`,L_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,I_=`vec3 transformedNormal = objectNormal;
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
#endif`,D_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F_="gl_FragColor = linearToOutputTexel( gl_FragColor );",B_=`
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
}`,z_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$_=`#ifdef USE_GRADIENTMAP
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
}`,Z_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,J_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q_=`uniform bool receiveShadow;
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
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,ev=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rv=`PhysicalMaterial material;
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
#endif`,ov=`struct PhysicalMaterial {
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
}`,av=`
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
#endif`,lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,uv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,dv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,pv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xv=`#if defined( USE_POINTS_UV )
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
#endif`,yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mv=`#ifdef USE_MORPHNORMALS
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
#endif`,bv=`#ifdef USE_MORPHTARGETS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ev=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cv=`#ifdef USE_NORMALMAP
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
#endif`,Pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ov=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xv=`float getShadowMask() {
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
}`,qv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yv=`#ifdef USE_SKINNING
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
#endif`,$v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zv=`#ifdef USE_SKINNING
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
#endif`,Jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tM=`#ifdef USE_TRANSMISSION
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
#endif`,eM=`#ifdef USE_TRANSMISSION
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
#endif`,nM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,oM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aM=`uniform sampler2D t2D;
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
}`,lM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fM=`#include <common>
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
}`,dM=`#if DEPTH_PACKING == 3200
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
}`,pM=`#define DISTANCE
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
}`,mM=`#define DISTANCE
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
}`,gM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yM=`uniform float scale;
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
}`,_M=`uniform vec3 diffuse;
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
}`,vM=`#include <common>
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
}`,MM=`uniform vec3 diffuse;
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
}`,bM=`#define LAMBERT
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
}`,SM=`#define LAMBERT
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
}`,EM=`#define MATCAP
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
}`,wM=`#define MATCAP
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
}`,TM=`#define NORMAL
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
}`,AM=`#define NORMAL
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
}`,RM=`#define PHONG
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
}`,CM=`#define PHONG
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
}`,PM=`#define STANDARD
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
}`,LM=`#define STANDARD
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
}`,IM=`#define TOON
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
}`,DM=`#define TOON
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
}`,UM=`uniform float size;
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
}`,NM=`uniform vec3 diffuse;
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
}`,OM=`#include <common>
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
}`,FM=`uniform vec3 color;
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
}`,BM=`uniform float rotation;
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
}`,zM=`uniform vec3 diffuse;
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
}`,Mn={alphahash_fragment:a_,alphahash_pars_fragment:l_,alphamap_fragment:c_,alphamap_pars_fragment:h_,alphatest_fragment:u_,alphatest_pars_fragment:f_,aomap_fragment:d_,aomap_pars_fragment:p_,batching_pars_vertex:m_,batching_vertex:g_,begin_vertex:x_,beginnormal_vertex:y_,bsdfs:__,iridescence_fragment:v_,bumpmap_pars_fragment:M_,clipping_planes_fragment:b_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:E_,clipping_planes_vertex:w_,color_fragment:T_,color_pars_fragment:A_,color_pars_vertex:R_,color_vertex:C_,common:P_,cube_uv_reflection_fragment:L_,defaultnormal_vertex:I_,displacementmap_pars_vertex:D_,displacementmap_vertex:U_,emissivemap_fragment:N_,emissivemap_pars_fragment:O_,colorspace_fragment:F_,colorspace_pars_fragment:B_,envmap_fragment:z_,envmap_common_pars_fragment:k_,envmap_pars_fragment:H_,envmap_pars_vertex:V_,envmap_physical_pars_fragment:tv,envmap_vertex:G_,fog_vertex:W_,fog_pars_vertex:X_,fog_fragment:q_,fog_pars_fragment:Y_,gradientmap_pars_fragment:$_,lightmap_fragment:Z_,lightmap_pars_fragment:J_,lights_lambert_fragment:j_,lights_lambert_pars_fragment:K_,lights_pars_begin:Q_,lights_toon_fragment:ev,lights_toon_pars_fragment:nv,lights_phong_fragment:iv,lights_phong_pars_fragment:sv,lights_physical_fragment:rv,lights_physical_pars_fragment:ov,lights_fragment_begin:av,lights_fragment_maps:lv,lights_fragment_end:cv,logdepthbuf_fragment:hv,logdepthbuf_pars_fragment:uv,logdepthbuf_pars_vertex:fv,logdepthbuf_vertex:dv,map_fragment:pv,map_pars_fragment:mv,map_particle_fragment:gv,map_particle_pars_fragment:xv,metalnessmap_fragment:yv,metalnessmap_pars_fragment:_v,morphcolor_vertex:vv,morphnormal_vertex:Mv,morphtarget_pars_vertex:bv,morphtarget_vertex:Sv,normal_fragment_begin:Ev,normal_fragment_maps:wv,normal_pars_fragment:Tv,normal_pars_vertex:Av,normal_vertex:Rv,normalmap_pars_fragment:Cv,clearcoat_normal_fragment_begin:Pv,clearcoat_normal_fragment_maps:Lv,clearcoat_pars_fragment:Iv,iridescence_pars_fragment:Dv,opaque_fragment:Uv,packing:Nv,premultiplied_alpha_fragment:Ov,project_vertex:Fv,dithering_fragment:Bv,dithering_pars_fragment:zv,roughnessmap_fragment:kv,roughnessmap_pars_fragment:Hv,shadowmap_pars_fragment:Vv,shadowmap_pars_vertex:Gv,shadowmap_vertex:Wv,shadowmask_pars_fragment:Xv,skinbase_vertex:qv,skinning_pars_vertex:Yv,skinning_vertex:$v,skinnormal_vertex:Zv,specularmap_fragment:Jv,specularmap_pars_fragment:jv,tonemapping_fragment:Kv,tonemapping_pars_fragment:Qv,transmission_fragment:tM,transmission_pars_fragment:eM,uv_pars_fragment:nM,uv_pars_vertex:iM,uv_vertex:sM,worldpos_vertex:rM,background_vert:oM,background_frag:aM,backgroundCube_vert:lM,backgroundCube_frag:cM,cube_vert:hM,cube_frag:uM,depth_vert:fM,depth_frag:dM,distanceRGBA_vert:pM,distanceRGBA_frag:mM,equirect_vert:gM,equirect_frag:xM,linedashed_vert:yM,linedashed_frag:_M,meshbasic_vert:vM,meshbasic_frag:MM,meshlambert_vert:bM,meshlambert_frag:SM,meshmatcap_vert:EM,meshmatcap_frag:wM,meshnormal_vert:TM,meshnormal_frag:AM,meshphong_vert:RM,meshphong_frag:CM,meshphysical_vert:PM,meshphysical_frag:LM,meshtoon_vert:IM,meshtoon_frag:DM,points_vert:UM,points_frag:NM,shadow_vert:OM,shadow_frag:FM,sprite_vert:BM,sprite_frag:zM},Ae={common:{diffuse:{value:new un(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Sn}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Sn},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new un(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new un(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0},uvTransform:{value:new Sn}},sprite:{diffuse:{value:new un(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}}},cs={basic:{uniforms:ls([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Mn.meshbasic_vert,fragmentShader:Mn.meshbasic_frag},lambert:{uniforms:ls([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)}}]),vertexShader:Mn.meshlambert_vert,fragmentShader:Mn.meshlambert_frag},phong:{uniforms:ls([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)},specular:{value:new un(1118481)},shininess:{value:30}}]),vertexShader:Mn.meshphong_vert,fragmentShader:Mn.meshphong_frag},standard:{uniforms:ls([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag},toon:{uniforms:ls([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)}}]),vertexShader:Mn.meshtoon_vert,fragmentShader:Mn.meshtoon_frag},matcap:{uniforms:ls([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Mn.meshmatcap_vert,fragmentShader:Mn.meshmatcap_frag},points:{uniforms:ls([Ae.points,Ae.fog]),vertexShader:Mn.points_vert,fragmentShader:Mn.points_frag},dashed:{uniforms:ls([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mn.linedashed_vert,fragmentShader:Mn.linedashed_frag},depth:{uniforms:ls([Ae.common,Ae.displacementmap]),vertexShader:Mn.depth_vert,fragmentShader:Mn.depth_frag},normal:{uniforms:ls([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Mn.meshnormal_vert,fragmentShader:Mn.meshnormal_frag},sprite:{uniforms:ls([Ae.sprite,Ae.fog]),vertexShader:Mn.sprite_vert,fragmentShader:Mn.sprite_frag},background:{uniforms:{uvTransform:{value:new Sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mn.background_vert,fragmentShader:Mn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Mn.backgroundCube_vert,fragmentShader:Mn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mn.cube_vert,fragmentShader:Mn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mn.equirect_vert,fragmentShader:Mn.equirect_frag},distanceRGBA:{uniforms:ls([Ae.common,Ae.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mn.distanceRGBA_vert,fragmentShader:Mn.distanceRGBA_frag},shadow:{uniforms:ls([Ae.lights,Ae.fog,{color:{value:new un(0)},opacity:{value:1}}]),vertexShader:Mn.shadow_vert,fragmentShader:Mn.shadow_frag}};cs.physical={uniforms:ls([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Sn},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Sn},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Sn},sheen:{value:0},sheenColor:{value:new un(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Sn},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Sn},attenuationDistance:{value:0},attenuationColor:{value:new un(0)},specularColor:{value:new un(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Sn},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Sn}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag};var zc={r:0,b:0,g:0};function kM(i,t,e,n,s,r,a){let o=new un(0),h=r===!0?0:1,c,u,d=null,g=0,m=null;function y(f,x){let A=!1,M=x.isScene===!0?x.background:null;M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M===null?v(o,h):M&&M.isColor&&(v(M,1),A=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===zh)?(u===void 0&&(u=new Je(new Mi(1,1,1),new Qs({name:"BackgroundCubeMaterial",uniforms:Ua(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Vn.getTransfer(M.colorSpace)!==si,(d!==M||g!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,g=M.version,m=i.toneMapping),u.layers.enableAll(),f.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Je(new ts(2,2),new Qs({name:"BackgroundMaterial",uniforms:Ua(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:eo,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Vn.getTransfer(M.colorSpace)!==si,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||g!==M.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,g=M.version,m=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function v(f,x){f.getRGB(zc,lg(i)),n.buffers.color.setClear(zc.r,zc.g,zc.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(f,x=1){o.set(f),h=x,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,v(o,h)},render:y}}function HM(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},h=f(null),c=h,u=!1;function d(J,lt,vt,Kt,Ut){let Vt=!1;if(a){let Ft=v(Kt,vt,lt);c!==Ft&&(c=Ft,m(c.object)),Vt=x(J,Kt,vt,Ut),Vt&&A(J,Kt,vt,Ut)}else{let Ft=lt.wireframe===!0;(c.geometry!==Kt.id||c.program!==vt.id||c.wireframe!==Ft)&&(c.geometry=Kt.id,c.program=vt.id,c.wireframe=Ft,Vt=!0)}Ut!==null&&e.update(Ut,i.ELEMENT_ARRAY_BUFFER),(Vt||u)&&(u=!1,q(J,lt,vt,Kt),Ut!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Ut).buffer))}function g(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(J){return n.isWebGL2?i.bindVertexArray(J):r.bindVertexArrayOES(J)}function y(J){return n.isWebGL2?i.deleteVertexArray(J):r.deleteVertexArrayOES(J)}function v(J,lt,vt){let Kt=vt.wireframe===!0,Ut=o[J.id];Ut===void 0&&(Ut={},o[J.id]=Ut);let Vt=Ut[lt.id];Vt===void 0&&(Vt={},Ut[lt.id]=Vt);let Ft=Vt[Kt];return Ft===void 0&&(Ft=f(g()),Vt[Kt]=Ft),Ft}function f(J){let lt=[],vt=[],Kt=[];for(let Ut=0;Ut<s;Ut++)lt[Ut]=0,vt[Ut]=0,Kt[Ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:lt,enabledAttributes:vt,attributeDivisors:Kt,object:J,attributes:{},index:null}}function x(J,lt,vt,Kt){let Ut=c.attributes,Vt=lt.attributes,Ft=0,jt=vt.getAttributes();for(let Me in jt)if(jt[Me].location>=0){let oe=Ut[Me],ue=Vt[Me];if(ue===void 0&&(Me==="instanceMatrix"&&J.instanceMatrix&&(ue=J.instanceMatrix),Me==="instanceColor"&&J.instanceColor&&(ue=J.instanceColor)),oe===void 0||oe.attribute!==ue||ue&&oe.data!==ue.data)return!0;Ft++}return c.attributesNum!==Ft||c.index!==Kt}function A(J,lt,vt,Kt){let Ut={},Vt=lt.attributes,Ft=0,jt=vt.getAttributes();for(let Me in jt)if(jt[Me].location>=0){let oe=Vt[Me];oe===void 0&&(Me==="instanceMatrix"&&J.instanceMatrix&&(oe=J.instanceMatrix),Me==="instanceColor"&&J.instanceColor&&(oe=J.instanceColor));let ue={};ue.attribute=oe,oe&&oe.data&&(ue.data=oe.data),Ut[Me]=ue,Ft++}c.attributes=Ut,c.attributesNum=Ft,c.index=Kt}function M(){let J=c.newAttributes;for(let lt=0,vt=J.length;lt<vt;lt++)J[lt]=0}function P(J){C(J,0)}function C(J,lt){let vt=c.newAttributes,Kt=c.enabledAttributes,Ut=c.attributeDivisors;vt[J]=1,Kt[J]===0&&(i.enableVertexAttribArray(J),Kt[J]=1),Ut[J]!==lt&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](J,lt),Ut[J]=lt)}function T(){let J=c.newAttributes,lt=c.enabledAttributes;for(let vt=0,Kt=lt.length;vt<Kt;vt++)lt[vt]!==J[vt]&&(i.disableVertexAttribArray(vt),lt[vt]=0)}function I(J,lt,vt,Kt,Ut,Vt,Ft){Ft===!0?i.vertexAttribIPointer(J,lt,vt,Ut,Vt):i.vertexAttribPointer(J,lt,vt,Kt,Ut,Vt)}function q(J,lt,vt,Kt){if(n.isWebGL2===!1&&(J.isInstancedMesh||Kt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let Ut=Kt.attributes,Vt=vt.getAttributes(),Ft=lt.defaultAttributeValues;for(let jt in Vt){let Me=Vt[jt];if(Me.location>=0){let Ct=Ut[jt];if(Ct===void 0&&(jt==="instanceMatrix"&&J.instanceMatrix&&(Ct=J.instanceMatrix),jt==="instanceColor"&&J.instanceColor&&(Ct=J.instanceColor)),Ct!==void 0){let oe=Ct.normalized,ue=Ct.itemSize,be=e.get(Ct);if(be===void 0)continue;let Te=be.buffer,Ve=be.type,je=be.bytesPerElement,Pe=n.isWebGL2===!0&&(Ve===i.INT||Ve===i.UNSIGNED_INT||Ct.gpuType===j0);if(Ct.isInterleavedBufferAttribute){let Ye=Ct.data,tt=Ye.stride,Se=Ct.offset;if(Ye.isInstancedInterleavedBuffer){for(let ee=0;ee<Me.locationSize;ee++)C(Me.location+ee,Ye.meshPerAttribute);J.isInstancedMesh!==!0&&Kt._maxInstanceCount===void 0&&(Kt._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let ee=0;ee<Me.locationSize;ee++)P(Me.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ee=0;ee<Me.locationSize;ee++)I(Me.location+ee,ue/Me.locationSize,Ve,oe,tt*je,(Se+ue/Me.locationSize*ee)*je,Pe)}else{if(Ct.isInstancedBufferAttribute){for(let Ye=0;Ye<Me.locationSize;Ye++)C(Me.location+Ye,Ct.meshPerAttribute);J.isInstancedMesh!==!0&&Kt._maxInstanceCount===void 0&&(Kt._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Ye=0;Ye<Me.locationSize;Ye++)P(Me.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Ye=0;Ye<Me.locationSize;Ye++)I(Me.location+Ye,ue/Me.locationSize,Ve,oe,ue*je,ue/Me.locationSize*Ye*je,Pe)}}else if(Ft!==void 0){let oe=Ft[jt];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(Me.location,oe);break;case 3:i.vertexAttrib3fv(Me.location,oe);break;case 4:i.vertexAttrib4fv(Me.location,oe);break;default:i.vertexAttrib1fv(Me.location,oe)}}}}T()}function R(){dt();for(let J in o){let lt=o[J];for(let vt in lt){let Kt=lt[vt];for(let Ut in Kt)y(Kt[Ut].object),delete Kt[Ut];delete lt[vt]}delete o[J]}}function E(J){if(o[J.id]===void 0)return;let lt=o[J.id];for(let vt in lt){let Kt=lt[vt];for(let Ut in Kt)y(Kt[Ut].object),delete Kt[Ut];delete lt[vt]}delete o[J.id]}function ot(J){for(let lt in o){let vt=o[lt];if(vt[J.id]===void 0)continue;let Kt=vt[J.id];for(let Ut in Kt)y(Kt[Ut].object),delete Kt[Ut];delete vt[J.id]}}function dt(){Ot(),u=!0,c!==h&&(c=h,m(c.object))}function Ot(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:d,reset:dt,resetDefaultState:Ot,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:ot,initAttributes:M,enableAttribute:P,disableUnusedAttributes:T}}function VM(i,t,e,n){let s=n.isWebGL2,r;function a(u){r=u}function o(u,d){i.drawArrays(r,u,d),e.update(d,r,1)}function h(u,d,g){if(g===0)return;let m,y;if(s)m=i,y="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,u,d,g),e.update(d,r,g)}function c(u,d,g){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<g;y++)this.render(u[y],d[y]);else{m.multiDrawArraysWEBGL(r,u,0,d,0,g);let y=0;for(let v=0;v<g;v++)y+=d[v];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function GM(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",h=r(o);h!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let c=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),f=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,P=a||t.has("OES_texture_float"),C=M&&P,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:f,maxVaryings:x,maxFragmentUniforms:A,vertexTextures:M,floatFragmentTextures:P,floatVertexTextures:C,maxSamples:T}}function WM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Zs,o=new Sn,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,g){let m=d.length!==0||g||n!==0||s;return s=g,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,g){e=u(d,g,0)},this.setState=function(d,g,m){let y=d.clippingPlanes,v=d.clipIntersection,f=d.clipShadows,x=i.get(d);if(!s||y===null||y.length===0||r&&!f)r?u(null):c();else{let A=r?0:n,M=A*4,P=x.clippingState||null;h.value=P,P=u(y,g,M,m);for(let C=0;C!==M;++C)P[C]=e[C];x.clippingState=P,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,g,m,y){let v=d!==null?d.length:0,f=null;if(v!==0){if(f=h.value,y!==!0||f===null){let x=m+v*4,A=g.matrixWorldInverse;o.getNormalMatrix(A),(f===null||f.length<x)&&(f=new Float32Array(x));for(let M=0,P=m;M!==v;++M,P+=4)a.copy(d[M]).applyMatrix4(A,o),a.normal.toArray(f,P),f[P+3]=a.constant}h.value=f,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,f}}function XM(i){let t=new WeakMap;function e(a,o){return o===Cf?a.mapping=La:o===Pf&&(a.mapping=Ia),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Cf||o===Pf)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new Bf(h.height/2);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var uh=class extends ch{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,h=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wa=4,f0=[.125,.215,.35,.446,.526,.582],To=20,xf=new uh,d0=new un,yf=null,_f=0,vf=0,Eo=(1+Math.sqrt(5))/2,ba=1/Eo,p0=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Eo,ba),new V(0,Eo,-ba),new V(ba,0,Eo),new V(-ba,0,Eo),new V(Eo,ba,0),new V(-Eo,ba,0)],fh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yf=this._renderer.getRenderTarget(),_f=this._renderer.getActiveCubeFace(),vf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=x0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yf,_f,vf),t.scissorTest=!1,kc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===La||t.mapping===Ia?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yf=this._renderer.getRenderTarget(),_f=this._renderer.getActiveCubeFace(),vf=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gs,minFilter:gs,generateMipmaps:!1,type:El,format:js,colorSpace:Lr,depthBuffer:!1},s=m0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=m0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qM(r)),this._blurMaterial=YM(r,t,e)}return s}_compileMaterial(t){let e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,xf)}_sceneToCubeUV(t,e,n,s){let o=new Vi(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,g=u.toneMapping;u.getClearColor(d0),u.toneMapping=Qr,u.autoClear=!1;let m=new hs({name:"PMREM.Background",side:xs,depthWrite:!1,depthTest:!1}),y=new Je(new Mi,m),v=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,v=!0):(m.color.copy(d0),v=!0);for(let x=0;x<6;x++){let A=x%3;A===0?(o.up.set(0,h[x],0),o.lookAt(c[x],0,0)):A===1?(o.up.set(0,0,h[x]),o.lookAt(0,c[x],0)):(o.up.set(0,h[x],0),o.lookAt(0,0,c[x]));let M=this._cubeSize;kc(s,A*M,x>2?M:0,M,M),u.setRenderTarget(s),v&&u.render(y,o),u.render(t,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=g,u.autoClear=d,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===La||t.mapping===Ia;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=x0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=g0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let h=this._cubeSize;kc(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(a,xf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=p0[(s-1)%p0.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Je(this._lodPlanes[s],c),g=c.uniforms,m=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*To-1),v=r/y,f=isFinite(r)?1+Math.floor(u*v):To;f>To&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${To}`);let x=[],A=0;for(let I=0;I<To;++I){let q=I/v,R=Math.exp(-q*q/2);x.push(R),I===0?A+=R:I<f&&(A+=2*R)}for(let I=0;I<x.length;I++)x[I]=x[I]/A;g.envMap.value=t.texture,g.samples.value=f,g.weights.value=x,g.latitudinal.value=a==="latitudinal",o&&(g.poleAxis.value=o);let{_lodMax:M}=this;g.dTheta.value=y,g.mipInt.value=M-n;let P=this._sizeLods[s],C=3*P*(s>M-wa?s-M+wa:0),T=4*(this._cubeSize-P);kc(e,C,T,3*P,2*P),h.setRenderTarget(e),h.render(d,xf)}};function qM(i){let t=[],e=[],n=[],s=i,r=i-wa+1+f0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let h=1/o;a>i-wa?h=f0[a-i+wa-1]:a===0&&(h=0),n.push(h);let c=1/(o-2),u=-c,d=1+c,g=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,y=6,v=3,f=2,x=1,A=new Float32Array(v*y*m),M=new Float32Array(f*y*m),P=new Float32Array(x*y*m);for(let T=0;T<m;T++){let I=T%3*2/3-1,q=T>2?0:-1,R=[I,q,0,I+2/3,q,0,I+2/3,q+1,0,I,q,0,I+2/3,q+1,0,I,q+1,0];A.set(R,v*y*T),M.set(g,f*y*T);let E=[T,T,T,T,T,T];P.set(E,x*y*T)}let C=new Rn;C.setAttribute("position",new Yn(A,v)),C.setAttribute("uv",new Yn(M,f)),C.setAttribute("faceIndex",new Yn(P,x)),t.push(C),s>wa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function m0(i,t,e){let n=new Ir(i,t,e);return n.texture.mapping=zh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function kc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function YM(i,t,e){let n=new Float32Array(To),s=new V(0,1,0);return new Qs({name:"SphericalGaussianBlur",defines:{n:To,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sd(),fragmentShader:`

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
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function g0(){return new Qs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sd(),fragmentShader:`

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
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function x0(){return new Qs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kr,depthTest:!1,depthWrite:!1})}function Sd(){return`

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
	`}function $M(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let h=o.mapping,c=h===Cf||h===Pf,u=h===La||h===Ia;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new fh(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||u&&d&&s(d)){e===null&&(e=new fh(i));let g=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,g),o.addEventListener("dispose",r),g.texture}else return null}}}return o}function s(o){let h=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&h++;return h===c}function r(o){let h=o.target;h.removeEventListener("dispose",r);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ZM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function JM(i,t,e,n){let s={},r=new WeakMap;function a(d){let g=d.target;g.index!==null&&t.remove(g.index);for(let y in g.attributes)t.remove(g.attributes[y]);for(let y in g.morphAttributes){let v=g.morphAttributes[y];for(let f=0,x=v.length;f<x;f++)t.remove(v[f])}g.removeEventListener("dispose",a),delete s[g.id];let m=r.get(g);m&&(t.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function o(d,g){return s[g.id]===!0||(g.addEventListener("dispose",a),s[g.id]=!0,e.memory.geometries++),g}function h(d){let g=d.attributes;for(let y in g)t.update(g[y],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let y in m){let v=m[y];for(let f=0,x=v.length;f<x;f++)t.update(v[f],i.ARRAY_BUFFER)}}function c(d){let g=[],m=d.index,y=d.attributes.position,v=0;if(m!==null){let A=m.array;v=m.version;for(let M=0,P=A.length;M<P;M+=3){let C=A[M+0],T=A[M+1],I=A[M+2];g.push(C,T,T,I,I,C)}}else if(y!==void 0){let A=y.array;v=y.version;for(let M=0,P=A.length/3-1;M<P;M+=3){let C=M+0,T=M+1,I=M+2;g.push(C,T,T,I,I,C)}}else return;let f=new(og(g)?lh:ah)(g,1);f.version=v;let x=r.get(d);x&&t.remove(x),r.set(d,f)}function u(d){let g=r.get(d);if(g){let m=d.index;m!==null&&g.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:h,getWireframeAttribute:u}}function jM(i,t,e,n){let s=n.isWebGL2,r;function a(m){r=m}let o,h;function c(m){o=m.type,h=m.bytesPerElement}function u(m,y){i.drawElements(r,y,o,m*h),e.update(y,r,1)}function d(m,y,v){if(v===0)return;let f,x;if(s)f=i,x="drawElementsInstanced";else if(f=t.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",f===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,y,o,m*h,v),e.update(y,r,v)}function g(m,y,v){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<v;x++)this.render(m[x]/h,y[x]);else{f.multiDrawElementsWEBGL(r,y,0,o,m,0,v);let x=0;for(let A=0;A<v;A++)x+=y[A];e.update(x,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=g}function KM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function QM(i,t){return i[0]-t[0]}function tb(i,t){return Math.abs(t[1])-Math.abs(i[1])}function eb(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Bn,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function h(c,u,d){let g=c.morphTargetInfluences;if(t.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=m!==void 0?m.length:0,v=r.get(u);if(v===void 0||v.count!==y){let J=function(){dt.dispose(),r.delete(u),u.removeEventListener("dispose",J)};v!==void 0&&v.texture.dispose();let A=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,P=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],I=u.morphAttributes.color||[],q=0;A===!0&&(q=1),M===!0&&(q=2),P===!0&&(q=3);let R=u.attributes.position.count*q,E=1;R>t.maxTextureSize&&(E=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let ot=new Float32Array(R*E*4*y),dt=new rh(ot,R,E,y);dt.type=jr,dt.needsUpdate=!0;let Ot=q*4;for(let lt=0;lt<y;lt++){let vt=C[lt],Kt=T[lt],Ut=I[lt],Vt=R*E*4*lt;for(let Ft=0;Ft<vt.count;Ft++){let jt=Ft*Ot;A===!0&&(a.fromBufferAttribute(vt,Ft),ot[Vt+jt+0]=a.x,ot[Vt+jt+1]=a.y,ot[Vt+jt+2]=a.z,ot[Vt+jt+3]=0),M===!0&&(a.fromBufferAttribute(Kt,Ft),ot[Vt+jt+4]=a.x,ot[Vt+jt+5]=a.y,ot[Vt+jt+6]=a.z,ot[Vt+jt+7]=0),P===!0&&(a.fromBufferAttribute(Ut,Ft),ot[Vt+jt+8]=a.x,ot[Vt+jt+9]=a.y,ot[Vt+jt+10]=a.z,ot[Vt+jt+11]=Ut.itemSize===4?a.w:1)}}v={count:y,texture:dt,size:new ge(R,E)},r.set(u,v),u.addEventListener("dispose",J)}let f=0;for(let A=0;A<g.length;A++)f+=g[A];let x=u.morphTargetsRelative?1:1-f;d.getUniforms().setValue(i,"morphTargetBaseInfluence",x),d.getUniforms().setValue(i,"morphTargetInfluences",g),d.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=g===void 0?0:g.length,y=n[u.id];if(y===void 0||y.length!==m){y=[];for(let M=0;M<m;M++)y[M]=[M,0];n[u.id]=y}for(let M=0;M<m;M++){let P=y[M];P[0]=M,P[1]=g[M]}y.sort(tb);for(let M=0;M<8;M++)M<m&&y[M][1]?(o[M][0]=y[M][0],o[M][1]=y[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(QM);let v=u.morphAttributes.position,f=u.morphAttributes.normal,x=0;for(let M=0;M<8;M++){let P=o[M],C=P[0],T=P[1];C!==Number.MAX_SAFE_INTEGER&&T?(v&&u.getAttribute("morphTarget"+M)!==v[C]&&u.setAttribute("morphTarget"+M,v[C]),f&&u.getAttribute("morphNormal"+M)!==f[C]&&u.setAttribute("morphNormal"+M,f[C]),s[M]=T,x+=T):(v&&u.hasAttribute("morphTarget"+M)===!0&&u.deleteAttribute("morphTarget"+M),f&&u.hasAttribute("morphNormal"+M)===!0&&u.deleteAttribute("morphNormal"+M),s[M]=0)}let A=u.morphTargetsRelative?1:1-x;d.getUniforms().setValue(i,"morphTargetBaseInfluence",A),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:h}}function nb(i,t,e,n){let s=new WeakMap;function r(h){let c=n.render.frame,u=h.geometry,d=t.get(h,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let g=h.skeleton;s.get(g)!==c&&(g.update(),s.set(g,c))}return d}function a(){s=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var dh=class extends Rs{constructor(t,e,n,s,r,a,o,h,c,u){if(u=u!==void 0?u:Ro,u!==Ro&&u!==Da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ro&&(n=Jr),n===void 0&&u===Da&&(n=Ao),super(null,s,r,a,o,h,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ai,this.minFilter=h!==void 0?h:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},hg=new Rs,ug=new dh(1,1);ug.compareFunction=rg;var fg=new rh,dg=new Of,pg=new hh,y0=[],_0=[],v0=new Float32Array(16),M0=new Float32Array(9),b0=new Float32Array(4);function Fa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=y0[s];if(r===void 0&&(r=new Float32Array(s),y0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ci(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wh(i,t){let e=_0[t];e===void 0&&(e=new Int32Array(t),_0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ib(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2fv(this.addr,t),Pi(e,t)}}function rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ci(e,t))return;i.uniform3fv(this.addr,t),Pi(e,t)}}function ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4fv(this.addr,t),Pi(e,t)}}function ab(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;b0.set(n),i.uniformMatrix2fv(this.addr,!1,b0),Pi(e,n)}}function lb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;M0.set(n),i.uniformMatrix3fv(this.addr,!1,M0),Pi(e,n)}}function cb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;v0.set(n),i.uniformMatrix4fv(this.addr,!1,v0),Pi(e,n)}}function hb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ub(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2iv(this.addr,t),Pi(e,t)}}function fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3iv(this.addr,t),Pi(e,t)}}function db(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4iv(this.addr,t),Pi(e,t)}}function pb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2uiv(this.addr,t),Pi(e,t)}}function gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3uiv(this.addr,t),Pi(e,t)}}function xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4uiv(this.addr,t),Pi(e,t)}}function yb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?ug:hg;e.setTexture2D(t||r,s)}function _b(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dg,s)}function vb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||pg,s)}function Mb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fg,s)}function bb(i){switch(i){case 5126:return ib;case 35664:return sb;case 35665:return rb;case 35666:return ob;case 35674:return ab;case 35675:return lb;case 35676:return cb;case 5124:case 35670:return hb;case 35667:case 35671:return ub;case 35668:case 35672:return fb;case 35669:case 35673:return db;case 5125:return pb;case 36294:return mb;case 36295:return gb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return yb;case 35679:case 36299:case 36307:return _b;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return Mb}}function Sb(i,t){i.uniform1fv(this.addr,t)}function Eb(i,t){let e=Fa(t,this.size,2);i.uniform2fv(this.addr,e)}function wb(i,t){let e=Fa(t,this.size,3);i.uniform3fv(this.addr,e)}function Tb(i,t){let e=Fa(t,this.size,4);i.uniform4fv(this.addr,e)}function Ab(i,t){let e=Fa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rb(i,t){let e=Fa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cb(i,t){let e=Fa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Pb(i,t){i.uniform1iv(this.addr,t)}function Lb(i,t){i.uniform2iv(this.addr,t)}function Ib(i,t){i.uniform3iv(this.addr,t)}function Db(i,t){i.uniform4iv(this.addr,t)}function Ub(i,t){i.uniform1uiv(this.addr,t)}function Nb(i,t){i.uniform2uiv(this.addr,t)}function Ob(i,t){i.uniform3uiv(this.addr,t)}function Fb(i,t){i.uniform4uiv(this.addr,t)}function Bb(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||hg,r[a])}function zb(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||dg,r[a])}function kb(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||pg,r[a])}function Hb(i,t,e){let n=this.cache,s=t.length,r=Wh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||fg,r[a])}function Vb(i){switch(i){case 5126:return Sb;case 35664:return Eb;case 35665:return wb;case 35666:return Tb;case 35674:return Ab;case 35675:return Rb;case 35676:return Cb;case 5124:case 35670:return Pb;case 35667:case 35671:return Lb;case 35668:case 35672:return Ib;case 35669:case 35673:return Db;case 5125:return Ub;case 36294:return Nb;case 36295:return Ob;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return Bb;case 35679:case 36299:case 36307:return zb;case 35680:case 36300:case 36308:case 36293:return kb;case 36289:case 36303:case 36311:case 36292:return Hb}}var zf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bb(e.type)}},kf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vb(e.type)}},Hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mf=/(\w+)(\])?(\[|\.)?/g;function S0(i,t){i.seq.push(t),i.map[t.id]=t}function Gb(i,t,e){let n=i.name,s=n.length;for(Mf.lastIndex=0;;){let r=Mf.exec(n),a=Mf.lastIndex,o=r[1],h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){S0(e,c===void 0?new zf(o,i,t):new kf(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Hf(o),S0(e,d)),e=d}}}var Pa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Gb(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function E0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wb=37297,Xb=0;function qb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Yb(i){let t=Vn.getPrimaries(Vn.workingColorSpace),e=Vn.getPrimaries(i),n;switch(t===e?n="":t===Qc&&e===Kc?n="LinearDisplayP3ToLinearSRGB":t===Kc&&e===Qc&&(n="LinearSRGBToLinearDisplayP3"),i){case Lr:case Hh:return[n,"LinearTransferOETF"];case Fn:case Md:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function w0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+qb(i.getShaderSource(t),a)}else return s}function $b(i,t){let e=Yb(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Zb(i,t){let e;switch(t){case ny:e="Linear";break;case iy:e="Reinhard";break;case sy:e="OptimizedCineon";break;case _d:e="ACESFilmic";break;case oy:e="AgX";break;case ry:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Jb(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ta).join(`
`)}function jb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ta).join(`
`)}function Kb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ta(i){return i!==""}function T0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function A0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(i){return i.replace(t2,n2)}var e2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function n2(i,t){let e=Mn[t];if(e===void 0){let n=e2.get(t);if(n!==void 0)e=Mn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vf(e)}var i2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function R0(i){return i.replace(i2,s2)}function s2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function C0(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function r2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Z0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cr&&(t="SHADOWMAP_TYPE_VSM"),t}function o2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case La:case Ia:t="ENVMAP_TYPE_CUBE";break;case zh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function a2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ia:t="ENVMAP_MODE_REFRACTION";break}return t}function l2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yd:t="ENVMAP_BLENDING_MULTIPLY";break;case ty:t="ENVMAP_BLENDING_MIX";break;case ey:t="ENVMAP_BLENDING_ADD";break}return t}function c2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function h2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=r2(e),c=o2(e),u=a2(e),d=l2(e),g=c2(e),m=e.isWebGL2?"":Jb(e),y=jb(e),v=Kb(r),f=s.createProgram(),x,A,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ta).join(`
`),x.length>0&&(x+=`
`),A=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ta).join(`
`),A.length>0&&(A+=`
`)):(x=[C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),A=[m,C0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qr?"#define TONE_MAPPING":"",e.toneMapping!==Qr?Mn.tonemapping_pars_fragment:"",e.toneMapping!==Qr?Zb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Mn.colorspace_pars_fragment,$b("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),a=Vf(a),a=T0(a,e),a=A0(a,e),o=Vf(o),o=T0(o,e),o=A0(o,e),a=R0(a),o=R0(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,A=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===$m?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$m?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let P=M+x+a,C=M+A+o,T=E0(s,s.VERTEX_SHADER,P),I=E0(s,s.FRAGMENT_SHADER,C);s.attachShader(f,T),s.attachShader(f,I),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function q(dt){if(i.debug.checkShaderErrors){let Ot=s.getProgramInfoLog(f).trim(),J=s.getShaderInfoLog(T).trim(),lt=s.getShaderInfoLog(I).trim(),vt=!0,Kt=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(vt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,T,I);else{let Ut=w0(s,T,"vertex"),Vt=w0(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Program Info Log: `+Ot+`
`+Ut+`
`+Vt)}else Ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ot):(J===""||lt==="")&&(Kt=!1);Kt&&(dt.diagnostics={runnable:vt,programLog:Ot,vertexShader:{log:J,prefix:x},fragmentShader:{log:lt,prefix:A}})}s.deleteShader(T),s.deleteShader(I),R=new Pa(s,f),E=Qb(s,f)}let R;this.getUniforms=function(){return R===void 0&&q(this),R};let E;this.getAttributes=function(){return E===void 0&&q(this),E};let ot=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ot===!1&&(ot=s.getProgramParameter(f,Wb)),ot},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xb++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=I,this}var u2=0,Gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wf(t),e.set(t,n)),n}},Wf=class{constructor(t){this.id=u2++,this.code=t,this.usedTimes=0}};function f2(i,t,e,n,s,r,a){let o=new Tl,h=new Gf,c=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,g=s.vertexTextures,m=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(R){return R===0?"uv":`uv${R}`}function f(R,E,ot,dt,Ot){let J=dt.fog,lt=Ot.geometry,vt=R.isMeshStandardMaterial?dt.environment:null,Kt=(R.isMeshStandardMaterial?e:t).get(R.envMap||vt),Ut=Kt&&Kt.mapping===zh?Kt.image.height:null,Vt=y[R.type];R.precision!==null&&(m=s.getMaxPrecision(R.precision),m!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",m,"instead."));let Ft=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,jt=Ft!==void 0?Ft.length:0,Me=0;lt.morphAttributes.position!==void 0&&(Me=1),lt.morphAttributes.normal!==void 0&&(Me=2),lt.morphAttributes.color!==void 0&&(Me=3);let Ct,oe,ue,be;if(Vt){let He=cs[Vt];Ct=He.vertexShader,oe=He.fragmentShader}else Ct=R.vertexShader,oe=R.fragmentShader,h.update(R),ue=h.getVertexShaderID(R),be=h.getFragmentShaderID(R);let Te=i.getRenderTarget(),Ve=Ot.isInstancedMesh===!0,je=Ot.isBatchedMesh===!0,Pe=!!R.map,Ye=!!R.matcap,tt=!!Kt,Se=!!R.aoMap,ee=!!R.lightMap,bt=!!R.bumpMap,ne=!!R.normalMap,ze=!!R.displacementMap,Le=!!R.emissiveMap,O=!!R.metalnessMap,D=!!R.roughnessMap,pt=R.anisotropy>0,me=R.clearcoat>0,xe=R.iridescence>0,fe=R.sheen>0,qe=R.transmission>0,Re=pt&&!!R.anisotropyMap,re=me&&!!R.clearcoatMap,ke=me&&!!R.clearcoatNormalMap,ln=me&&!!R.clearcoatRoughnessMap,he=xe&&!!R.iridescenceMap,gn=xe&&!!R.iridescenceThicknessMap,K=fe&&!!R.sheenColorMap,Bt=fe&&!!R.sheenRoughnessMap,ve=!!R.specularMap,nt=!!R.specularColorMap,mt=!!R.specularIntensityMap,Jt=qe&&!!R.transmissionMap,de=qe&&!!R.thicknessMap,Zt=!!R.gradientMap,ct=!!R.alphaMap,G=R.alphaTest>0,Tt=!!R.alphaHash,$t=!!R.extensions,ie=!!lt.attributes.uv1,le=!!lt.attributes.uv2,De=!!lt.attributes.uv3,te=Qr;return R.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(te=i.toneMapping),{isWebGL2:u,shaderID:Vt,shaderType:R.type,shaderName:R.name,vertexShader:Ct,fragmentShader:oe,defines:R.defines,customVertexShaderID:ue,customFragmentShaderID:be,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:m,batching:je,instancing:Ve,instancingColor:Ve&&Ot.instanceColor!==null,supportsVertexTextures:g,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Lr,map:Pe,matcap:Ye,envMap:tt,envMapMode:tt&&Kt.mapping,envMapCubeUVHeight:Ut,aoMap:Se,lightMap:ee,bumpMap:bt,normalMap:ne,displacementMap:g&&ze,emissiveMap:Le,normalMapObjectSpace:ne&&R.normalMapType===yy,normalMapTangentSpace:ne&&R.normalMapType===kh,metalnessMap:O,roughnessMap:D,anisotropy:pt,anisotropyMap:Re,clearcoat:me,clearcoatMap:re,clearcoatNormalMap:ke,clearcoatRoughnessMap:ln,iridescence:xe,iridescenceMap:he,iridescenceThicknessMap:gn,sheen:fe,sheenColorMap:K,sheenRoughnessMap:Bt,specularMap:ve,specularColorMap:nt,specularIntensityMap:mt,transmission:qe,transmissionMap:Jt,thicknessMap:de,gradientMap:Zt,opaque:R.transparent===!1&&R.blending===Ra,alphaMap:ct,alphaTest:G,alphaHash:Tt,combine:R.combine,mapUv:Pe&&v(R.map.channel),aoMapUv:Se&&v(R.aoMap.channel),lightMapUv:ee&&v(R.lightMap.channel),bumpMapUv:bt&&v(R.bumpMap.channel),normalMapUv:ne&&v(R.normalMap.channel),displacementMapUv:ze&&v(R.displacementMap.channel),emissiveMapUv:Le&&v(R.emissiveMap.channel),metalnessMapUv:O&&v(R.metalnessMap.channel),roughnessMapUv:D&&v(R.roughnessMap.channel),anisotropyMapUv:Re&&v(R.anisotropyMap.channel),clearcoatMapUv:re&&v(R.clearcoatMap.channel),clearcoatNormalMapUv:ke&&v(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ln&&v(R.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&v(R.iridescenceMap.channel),iridescenceThicknessMapUv:gn&&v(R.iridescenceThicknessMap.channel),sheenColorMapUv:K&&v(R.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&v(R.sheenRoughnessMap.channel),specularMapUv:ve&&v(R.specularMap.channel),specularColorMapUv:nt&&v(R.specularColorMap.channel),specularIntensityMapUv:mt&&v(R.specularIntensityMap.channel),transmissionMapUv:Jt&&v(R.transmissionMap.channel),thicknessMapUv:de&&v(R.thicknessMap.channel),alphaMapUv:ct&&v(R.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(ne||pt),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,vertexUv1s:ie,vertexUv2s:le,vertexUv3s:De,pointsUvs:Ot.isPoints===!0&&!!lt.attributes.uv&&(Pe||ct),fog:!!J,useFog:R.fog===!0,fogExp2:J&&J.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:Ot.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:jt,morphTextureStride:Me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&ot.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Pe&&R.map.isVideoTexture===!0&&Vn.getTransfer(R.map.colorSpace)===si,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===pn,flipSided:R.side===xs,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionDerivatives:$t&&R.extensions.derivatives===!0,extensionFragDepth:$t&&R.extensions.fragDepth===!0,extensionDrawBuffers:$t&&R.extensions.drawBuffers===!0,extensionShaderTextureLOD:$t&&R.extensions.shaderTextureLOD===!0,extensionClipCullDistance:$t&&R.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()}}function x(R){let E=[];if(R.shaderID?E.push(R.shaderID):(E.push(R.customVertexShaderID),E.push(R.customFragmentShaderID)),R.defines!==void 0)for(let ot in R.defines)E.push(ot),E.push(R.defines[ot]);return R.isRawShaderMaterial===!1&&(A(E,R),M(E,R),E.push(i.outputColorSpace)),E.push(R.customProgramCacheKey),E.join()}function A(R,E){R.push(E.precision),R.push(E.outputColorSpace),R.push(E.envMapMode),R.push(E.envMapCubeUVHeight),R.push(E.mapUv),R.push(E.alphaMapUv),R.push(E.lightMapUv),R.push(E.aoMapUv),R.push(E.bumpMapUv),R.push(E.normalMapUv),R.push(E.displacementMapUv),R.push(E.emissiveMapUv),R.push(E.metalnessMapUv),R.push(E.roughnessMapUv),R.push(E.anisotropyMapUv),R.push(E.clearcoatMapUv),R.push(E.clearcoatNormalMapUv),R.push(E.clearcoatRoughnessMapUv),R.push(E.iridescenceMapUv),R.push(E.iridescenceThicknessMapUv),R.push(E.sheenColorMapUv),R.push(E.sheenRoughnessMapUv),R.push(E.specularMapUv),R.push(E.specularColorMapUv),R.push(E.specularIntensityMapUv),R.push(E.transmissionMapUv),R.push(E.thicknessMapUv),R.push(E.combine),R.push(E.fogExp2),R.push(E.sizeAttenuation),R.push(E.morphTargetsCount),R.push(E.morphAttributeCount),R.push(E.numDirLights),R.push(E.numPointLights),R.push(E.numSpotLights),R.push(E.numSpotLightMaps),R.push(E.numHemiLights),R.push(E.numRectAreaLights),R.push(E.numDirLightShadows),R.push(E.numPointLightShadows),R.push(E.numSpotLightShadows),R.push(E.numSpotLightShadowsWithMaps),R.push(E.numLightProbes),R.push(E.shadowMapType),R.push(E.toneMapping),R.push(E.numClippingPlanes),R.push(E.numClipIntersection),R.push(E.depthPacking)}function M(R,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),R.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),R.push(o.mask)}function P(R){let E=y[R.type],ot;if(E){let dt=cs[E];ot=Gh.clone(dt.uniforms)}else ot=R.uniforms;return ot}function C(R,E){let ot;for(let dt=0,Ot=c.length;dt<Ot;dt++){let J=c[dt];if(J.cacheKey===E){ot=J,++ot.usedTimes;break}}return ot===void 0&&(ot=new h2(i,E,R,r),c.push(ot)),ot}function T(R){if(--R.usedTimes===0){let E=c.indexOf(R);c[E]=c[c.length-1],c.pop(),R.destroy()}}function I(R){h.remove(R)}function q(){h.dispose()}return{getParameters:f,getProgramCacheKey:x,getUniforms:P,acquireProgram:C,releaseProgram:T,releaseShaderCache:I,programs:c,dispose:q}}function d2(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function p2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function P0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function L0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,g,m,y,v,f){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:g,material:m,groupOrder:y,renderOrder:d.renderOrder,z:v,group:f},i[t]=x):(x.id=d.id,x.object=d,x.geometry=g,x.material=m,x.groupOrder=y,x.renderOrder=d.renderOrder,x.z=v,x.group=f),t++,x}function o(d,g,m,y,v,f){let x=a(d,g,m,y,v,f);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):e.push(x)}function h(d,g,m,y,v,f){let x=a(d,g,m,y,v,f);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function c(d,g){e.length>1&&e.sort(d||p2),n.length>1&&n.sort(g||P0),s.length>1&&s.sort(g||P0)}function u(){for(let d=t,g=i.length;d<g;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:u,sort:c}}function m2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new L0,i.set(n,[a])):s>=r.length?(a=new L0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function g2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new un};break;case"SpotLight":e={position:new V,direction:new V,color:new un,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new un,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new un,groundColor:new un};break;case"RectAreaLight":e={color:new un,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function x2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var y2=0;function _2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v2(i,t){let e=new g2,n=x2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new V);let r=new V,a=new Un,o=new Un;function h(u,d){let g=0,m=0,y=0;for(let dt=0;dt<9;dt++)s.probe[dt].set(0,0,0);let v=0,f=0,x=0,A=0,M=0,P=0,C=0,T=0,I=0,q=0,R=0;u.sort(_2);let E=d===!0?Math.PI:1;for(let dt=0,Ot=u.length;dt<Ot;dt++){let J=u[dt],lt=J.color,vt=J.intensity,Kt=J.distance,Ut=J.shadow&&J.shadow.map?J.shadow.map.texture:null;if(J.isAmbientLight)g+=lt.r*vt*E,m+=lt.g*vt*E,y+=lt.b*vt*E;else if(J.isLightProbe){for(let Vt=0;Vt<9;Vt++)s.probe[Vt].addScaledVector(J.sh.coefficients[Vt],vt);R++}else if(J.isDirectionalLight){let Vt=e.get(J);if(Vt.color.copy(J.color).multiplyScalar(J.intensity*E),J.castShadow){let Ft=J.shadow,jt=n.get(J);jt.shadowBias=Ft.bias,jt.shadowNormalBias=Ft.normalBias,jt.shadowRadius=Ft.radius,jt.shadowMapSize=Ft.mapSize,s.directionalShadow[v]=jt,s.directionalShadowMap[v]=Ut,s.directionalShadowMatrix[v]=J.shadow.matrix,P++}s.directional[v]=Vt,v++}else if(J.isSpotLight){let Vt=e.get(J);Vt.position.setFromMatrixPosition(J.matrixWorld),Vt.color.copy(lt).multiplyScalar(vt*E),Vt.distance=Kt,Vt.coneCos=Math.cos(J.angle),Vt.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),Vt.decay=J.decay,s.spot[x]=Vt;let Ft=J.shadow;if(J.map&&(s.spotLightMap[I]=J.map,I++,Ft.updateMatrices(J),J.castShadow&&q++),s.spotLightMatrix[x]=Ft.matrix,J.castShadow){let jt=n.get(J);jt.shadowBias=Ft.bias,jt.shadowNormalBias=Ft.normalBias,jt.shadowRadius=Ft.radius,jt.shadowMapSize=Ft.mapSize,s.spotShadow[x]=jt,s.spotShadowMap[x]=Ut,T++}x++}else if(J.isRectAreaLight){let Vt=e.get(J);Vt.color.copy(lt).multiplyScalar(vt),Vt.halfWidth.set(J.width*.5,0,0),Vt.halfHeight.set(0,J.height*.5,0),s.rectArea[A]=Vt,A++}else if(J.isPointLight){let Vt=e.get(J);if(Vt.color.copy(J.color).multiplyScalar(J.intensity*E),Vt.distance=J.distance,Vt.decay=J.decay,J.castShadow){let Ft=J.shadow,jt=n.get(J);jt.shadowBias=Ft.bias,jt.shadowNormalBias=Ft.normalBias,jt.shadowRadius=Ft.radius,jt.shadowMapSize=Ft.mapSize,jt.shadowCameraNear=Ft.camera.near,jt.shadowCameraFar=Ft.camera.far,s.pointShadow[f]=jt,s.pointShadowMap[f]=Ut,s.pointShadowMatrix[f]=J.shadow.matrix,C++}s.point[f]=Vt,f++}else if(J.isHemisphereLight){let Vt=e.get(J);Vt.skyColor.copy(J.color).multiplyScalar(vt*E),Vt.groundColor.copy(J.groundColor).multiplyScalar(vt*E),s.hemi[M]=Vt,M++}}A>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=g,s.ambient[1]=m,s.ambient[2]=y;let ot=s.hash;(ot.directionalLength!==v||ot.pointLength!==f||ot.spotLength!==x||ot.rectAreaLength!==A||ot.hemiLength!==M||ot.numDirectionalShadows!==P||ot.numPointShadows!==C||ot.numSpotShadows!==T||ot.numSpotMaps!==I||ot.numLightProbes!==R)&&(s.directional.length=v,s.spot.length=x,s.rectArea.length=A,s.point.length=f,s.hemi.length=M,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=T+I-q,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=q,s.numLightProbes=R,ot.directionalLength=v,ot.pointLength=f,ot.spotLength=x,ot.rectAreaLength=A,ot.hemiLength=M,ot.numDirectionalShadows=P,ot.numPointShadows=C,ot.numSpotShadows=T,ot.numSpotMaps=I,ot.numLightProbes=R,s.version=y2++)}function c(u,d){let g=0,m=0,y=0,v=0,f=0,x=d.matrixWorldInverse;for(let A=0,M=u.length;A<M;A++){let P=u[A];if(P.isDirectionalLight){let C=s.directional[g];C.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(x),g++}else if(P.isSpotLight){let C=s.spot[y];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(x),y++}else if(P.isRectAreaLight){let C=s.rectArea[v];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(x),o.identity(),a.copy(P.matrixWorld),a.premultiply(x),o.extractRotation(a),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(P.isPointLight){let C=s.point[m];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(x),m++}else if(P.isHemisphereLight){let C=s.hemi[f];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(x),f++}}}return{setup:h,setupView:c,state:s}}function I0(i,t){let e=new v2(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(d){n.push(d)}function o(d){s.push(d)}function h(d){e.setup(n,d)}function c(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:h,setupLightsView:c,pushLight:a,pushShadow:o}}function M2(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),h;return o===void 0?(h=new I0(i,t),e.set(r,[h])):a>=o.length?(h=new I0(i,t),o.push(h)):h=o[a],h}function s(){e=new WeakMap}return{get:n,dispose:s}}var Xf=class extends mr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qf=class extends mr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},b2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S2=`uniform sampler2D shadow_pass;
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
}`;function E2(i,t,e){let n=new Al,s=new ge,r=new ge,a=new Bn,o=new Xf({depthPacking:xy}),h=new qf,c={},u=e.maxTextureSize,d={[eo]:xs,[xs]:eo,[pn]:pn},g=new Qs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:b2,fragmentShader:S2}),m=g.clone();m.defines.HORIZONTAL_PASS=1;let y=new Rn;y.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(y,g),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Z0;let x=this.type;this.render=function(T,I,q){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;let R=i.getRenderTarget(),E=i.getActiveCubeFace(),ot=i.getActiveMipmapLevel(),dt=i.state;dt.setBlending(Kr),dt.buffers.color.setClear(1,1,1,1),dt.buffers.depth.setTest(!0),dt.setScissorTest(!1);let Ot=x!==Cr&&this.type===Cr,J=x===Cr&&this.type!==Cr;for(let lt=0,vt=T.length;lt<vt;lt++){let Kt=T[lt],Ut=Kt.shadow;if(Ut===void 0){console.warn("THREE.WebGLShadowMap:",Kt,"has no shadow.");continue}if(Ut.autoUpdate===!1&&Ut.needsUpdate===!1)continue;s.copy(Ut.mapSize);let Vt=Ut.getFrameExtents();if(s.multiply(Vt),r.copy(Ut.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Vt.x),s.x=r.x*Vt.x,Ut.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Vt.y),s.y=r.y*Vt.y,Ut.mapSize.y=r.y)),Ut.map===null||Ot===!0||J===!0){let jt=this.type!==Cr?{minFilter:Ai,magFilter:Ai}:{};Ut.map!==null&&Ut.map.dispose(),Ut.map=new Ir(s.x,s.y,jt),Ut.map.texture.name=Kt.name+".shadowMap",Ut.camera.updateProjectionMatrix()}i.setRenderTarget(Ut.map),i.clear();let Ft=Ut.getViewportCount();for(let jt=0;jt<Ft;jt++){let Me=Ut.getViewport(jt);a.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),dt.viewport(a),Ut.updateMatrices(Kt,jt),n=Ut.getFrustum(),P(I,q,Ut.camera,Kt,this.type)}Ut.isPointLightShadow!==!0&&this.type===Cr&&A(Ut,q),Ut.needsUpdate=!1}x=this.type,f.needsUpdate=!1,i.setRenderTarget(R,E,ot)};function A(T,I){let q=t.update(v);g.defines.VSM_SAMPLES!==T.blurSamples&&(g.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,g.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ir(s.x,s.y)),g.uniforms.shadow_pass.value=T.map.texture,g.uniforms.resolution.value=T.mapSize,g.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(I,null,q,g,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(I,null,q,m,v,null)}function M(T,I,q,R){let E=null,ot=q.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(ot!==void 0)E=ot;else if(E=q.isPointLight===!0?h:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let dt=E.uuid,Ot=I.uuid,J=c[dt];J===void 0&&(J={},c[dt]=J);let lt=J[Ot];lt===void 0&&(lt=E.clone(),J[Ot]=lt,I.addEventListener("dispose",C)),E=lt}if(E.visible=I.visible,E.wireframe=I.wireframe,R===Cr?E.side=I.shadowSide!==null?I.shadowSide:I.side:E.side=I.shadowSide!==null?I.shadowSide:d[I.side],E.alphaMap=I.alphaMap,E.alphaTest=I.alphaTest,E.map=I.map,E.clipShadows=I.clipShadows,E.clippingPlanes=I.clippingPlanes,E.clipIntersection=I.clipIntersection,E.displacementMap=I.displacementMap,E.displacementScale=I.displacementScale,E.displacementBias=I.displacementBias,E.wireframeLinewidth=I.wireframeLinewidth,E.linewidth=I.linewidth,q.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let dt=i.properties.get(E);dt.light=q}return E}function P(T,I,q,R,E){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Cr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld);let Ot=t.update(T),J=T.material;if(Array.isArray(J)){let lt=Ot.groups;for(let vt=0,Kt=lt.length;vt<Kt;vt++){let Ut=lt[vt],Vt=J[Ut.materialIndex];if(Vt&&Vt.visible){let Ft=M(T,Vt,R,E);T.onBeforeShadow(i,T,I,q,Ot,Ft,Ut),i.renderBufferDirect(q,null,Ot,Ft,T,Ut),T.onAfterShadow(i,T,I,q,Ot,Ft,Ut)}}}else if(J.visible){let lt=M(T,J,R,E);T.onBeforeShadow(i,T,I,q,Ot,lt,null),i.renderBufferDirect(q,null,Ot,lt,T,null),T.onAfterShadow(i,T,I,q,Ot,lt,null)}}let dt=T.children;for(let Ot=0,J=dt.length;Ot<J;Ot++)P(dt[Ot],I,q,R,E)}function C(T){T.target.removeEventListener("dispose",C);for(let q in c){let R=c[q],E=T.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function w2(i,t,e){let n=e.isWebGL2;function s(){let G=!1,Tt=new Bn,$t=null,ie=new Bn(0,0,0,0);return{setMask:function(le){$t!==le&&!G&&(i.colorMask(le,le,le,le),$t=le)},setLocked:function(le){G=le},setClear:function(le,De,te,Ie,He){He===!0&&(le*=Ie,De*=Ie,te*=Ie),Tt.set(le,De,te,Ie),ie.equals(Tt)===!1&&(i.clearColor(le,De,te,Ie),ie.copy(Tt))},reset:function(){G=!1,$t=null,ie.set(-1,0,0,0)}}}function r(){let G=!1,Tt=null,$t=null,ie=null;return{setTest:function(le){le?je(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(le){Tt!==le&&!G&&(i.depthMask(le),Tt=le)},setFunc:function(le){if($t!==le){switch(le){case Yx:i.depthFunc(i.NEVER);break;case $x:i.depthFunc(i.ALWAYS);break;case Zx:i.depthFunc(i.LESS);break;case $c:i.depthFunc(i.LEQUAL);break;case Jx:i.depthFunc(i.EQUAL);break;case jx:i.depthFunc(i.GEQUAL);break;case Kx:i.depthFunc(i.GREATER);break;case Qx:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$t=le}},setLocked:function(le){G=le},setClear:function(le){ie!==le&&(i.clearDepth(le),ie=le)},reset:function(){G=!1,Tt=null,$t=null,ie=null}}}function a(){let G=!1,Tt=null,$t=null,ie=null,le=null,De=null,te=null,Ie=null,He=null;return{setTest:function(Fe){G||(Fe?je(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Fe){Tt!==Fe&&!G&&(i.stencilMask(Fe),Tt=Fe)},setFunc:function(Fe,sn,mn){($t!==Fe||ie!==sn||le!==mn)&&(i.stencilFunc(Fe,sn,mn),$t=Fe,ie=sn,le=mn)},setOp:function(Fe,sn,mn){(De!==Fe||te!==sn||Ie!==mn)&&(i.stencilOp(Fe,sn,mn),De=Fe,te=sn,Ie=mn)},setLocked:function(Fe){G=Fe},setClear:function(Fe){He!==Fe&&(i.clearStencil(Fe),He=Fe)},reset:function(){G=!1,Tt=null,$t=null,ie=null,le=null,De=null,te=null,Ie=null,He=null}}}let o=new s,h=new r,c=new a,u=new WeakMap,d=new WeakMap,g={},m={},y=new WeakMap,v=[],f=null,x=!1,A=null,M=null,P=null,C=null,T=null,I=null,q=null,R=new un(0,0,0),E=0,ot=!1,dt=null,Ot=null,J=null,lt=null,vt=null,Kt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Ut=!1,Vt=0,Ft=i.getParameter(i.VERSION);Ft.indexOf("WebGL")!==-1?(Vt=parseFloat(/^WebGL (\d)/.exec(Ft)[1]),Ut=Vt>=1):Ft.indexOf("OpenGL ES")!==-1&&(Vt=parseFloat(/^OpenGL ES (\d)/.exec(Ft)[1]),Ut=Vt>=2);let jt=null,Me={},Ct=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),ue=new Bn().fromArray(Ct),be=new Bn().fromArray(oe);function Te(G,Tt,$t,ie){let le=new Uint8Array(4),De=i.createTexture();i.bindTexture(G,De),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<$t;te++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(Tt,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Tt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return De}let Ve={};Ve[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ve[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),h.setClear(1),c.setClear(0),je(i.DEPTH_TEST),h.setFunc($c),Le(!1),O(fm),je(i.CULL_FACE),ne(Kr);function je(G){g[G]!==!0&&(i.enable(G),g[G]=!0)}function Pe(G){g[G]!==!1&&(i.disable(G),g[G]=!1)}function Ye(G,Tt){return m[G]!==Tt?(i.bindFramebuffer(G,Tt),m[G]=Tt,n&&(G===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Tt),G===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Tt)),!0):!1}function tt(G,Tt){let $t=v,ie=!1;if(G)if($t=y.get(Tt),$t===void 0&&($t=[],y.set(Tt,$t)),G.isWebGLMultipleRenderTargets){let le=G.texture;if($t.length!==le.length||$t[0]!==i.COLOR_ATTACHMENT0){for(let De=0,te=le.length;De<te;De++)$t[De]=i.COLOR_ATTACHMENT0+De;$t.length=le.length,ie=!0}}else $t[0]!==i.COLOR_ATTACHMENT0&&($t[0]=i.COLOR_ATTACHMENT0,ie=!0);else $t[0]!==i.BACK&&($t[0]=i.BACK,ie=!0);ie&&(e.isWebGL2?i.drawBuffers($t):t.get("WEBGL_draw_buffers").drawBuffersWEBGL($t))}function Se(G){return f!==G?(i.useProgram(G),f=G,!0):!1}let ee={[wo]:i.FUNC_ADD,[Ix]:i.FUNC_SUBTRACT,[Dx]:i.FUNC_REVERSE_SUBTRACT};if(n)ee[gm]=i.MIN,ee[xm]=i.MAX;else{let G=t.get("EXT_blend_minmax");G!==null&&(ee[gm]=G.MIN_EXT,ee[xm]=G.MAX_EXT)}let bt={[Ux]:i.ZERO,[Nx]:i.ONE,[Ox]:i.SRC_COLOR,[Af]:i.SRC_ALPHA,[Vx]:i.SRC_ALPHA_SATURATE,[kx]:i.DST_COLOR,[Bx]:i.DST_ALPHA,[Fx]:i.ONE_MINUS_SRC_COLOR,[Rf]:i.ONE_MINUS_SRC_ALPHA,[Hx]:i.ONE_MINUS_DST_COLOR,[zx]:i.ONE_MINUS_DST_ALPHA,[Gx]:i.CONSTANT_COLOR,[Wx]:i.ONE_MINUS_CONSTANT_COLOR,[Xx]:i.CONSTANT_ALPHA,[qx]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(G,Tt,$t,ie,le,De,te,Ie,He,Fe){if(G===Kr){x===!0&&(Pe(i.BLEND),x=!1);return}if(x===!1&&(je(i.BLEND),x=!0),G!==Lx){if(G!==A||Fe!==ot){if((M!==wo||T!==wo)&&(i.blendEquation(i.FUNC_ADD),M=wo,T=wo),Fe)switch(G){case Ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dm:i.blendFunc(i.ONE,i.ONE);break;case pm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case dm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}P=null,C=null,I=null,q=null,R.set(0,0,0),E=0,A=G,ot=Fe}return}le=le||Tt,De=De||$t,te=te||ie,(Tt!==M||le!==T)&&(i.blendEquationSeparate(ee[Tt],ee[le]),M=Tt,T=le),($t!==P||ie!==C||De!==I||te!==q)&&(i.blendFuncSeparate(bt[$t],bt[ie],bt[De],bt[te]),P=$t,C=ie,I=De,q=te),(Ie.equals(R)===!1||He!==E)&&(i.blendColor(Ie.r,Ie.g,Ie.b,He),R.copy(Ie),E=He),A=G,ot=!1}function ze(G,Tt){G.side===pn?Pe(i.CULL_FACE):je(i.CULL_FACE);let $t=G.side===xs;Tt&&($t=!$t),Le($t),G.blending===Ra&&G.transparent===!1?ne(Kr):ne(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),o.setMask(G.colorWrite);let ie=G.stencilWrite;c.setTest(ie),ie&&(c.setMask(G.stencilWriteMask),c.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),c.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?je(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(G){dt!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),dt=G)}function O(G){G!==Cx?(je(i.CULL_FACE),G!==Ot&&(G===fm?i.cullFace(i.BACK):G===Px?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),Ot=G}function D(G){G!==J&&(Ut&&i.lineWidth(G),J=G)}function pt(G,Tt,$t){G?(je(i.POLYGON_OFFSET_FILL),(lt!==Tt||vt!==$t)&&(i.polygonOffset(Tt,$t),lt=Tt,vt=$t)):Pe(i.POLYGON_OFFSET_FILL)}function me(G){G?je(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function xe(G){G===void 0&&(G=i.TEXTURE0+Kt-1),jt!==G&&(i.activeTexture(G),jt=G)}function fe(G,Tt,$t){$t===void 0&&(jt===null?$t=i.TEXTURE0+Kt-1:$t=jt);let ie=Me[$t];ie===void 0&&(ie={type:void 0,texture:void 0},Me[$t]=ie),(ie.type!==G||ie.texture!==Tt)&&(jt!==$t&&(i.activeTexture($t),jt=$t),i.bindTexture(G,Tt||Ve[G]),ie.type=G,ie.texture=Tt)}function qe(){let G=Me[jt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ln(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gn(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function K(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Bt(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(G){ue.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ue.copy(G))}function Jt(G){be.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),be.copy(G))}function de(G,Tt){let $t=d.get(Tt);$t===void 0&&($t=new WeakMap,d.set(Tt,$t));let ie=$t.get(G);ie===void 0&&(ie=i.getUniformBlockIndex(Tt,G.name),$t.set(G,ie))}function Zt(G,Tt){let ie=d.get(Tt).get(G);u.get(Tt)!==ie&&(i.uniformBlockBinding(Tt,ie,G.__bindingPointIndex),u.set(Tt,ie))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),g={},jt=null,Me={},m={},y=new WeakMap,v=[],f=null,x=!1,A=null,M=null,P=null,C=null,T=null,I=null,q=null,R=new un(0,0,0),E=0,ot=!1,dt=null,Ot=null,J=null,lt=null,vt=null,ue.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),o.reset(),h.reset(),c.reset()}return{buffers:{color:o,depth:h,stencil:c},enable:je,disable:Pe,bindFramebuffer:Ye,drawBuffers:tt,useProgram:Se,setBlending:ne,setMaterial:ze,setFlipSided:Le,setCullFace:O,setLineWidth:D,setPolygonOffset:pt,setScissorTest:me,activeTexture:xe,bindTexture:fe,unbindTexture:qe,compressedTexImage2D:Re,compressedTexImage3D:re,texImage2D:ve,texImage3D:nt,updateUBOMapping:de,uniformBlockBinding:Zt,texStorage2D:K,texStorage3D:Bt,texSubImage2D:ke,texSubImage3D:ln,compressedTexSubImage2D:he,compressedTexSubImage3D:gn,scissor:mt,viewport:Jt,reset:ct}}function T2(i,t,e,n,s,r,a){let o=s.isWebGL2,h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,g=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,D){return m?new OffscreenCanvas(O,D):nh("canvas")}function v(O,D,pt,me){let xe=1;if((O.width>me||O.height>me)&&(xe=me/Math.max(O.width,O.height)),xe<1||D===!0)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap){let fe=D?eh:Math.floor,qe=fe(xe*O.width),Re=fe(xe*O.height);d===void 0&&(d=y(qe,Re));let re=pt?y(qe,Re):d;return re.width=qe,re.height=Re,re.getContext("2d").drawImage(O,0,0,qe,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+qe+"x"+Re+")."),re}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),O;return O}function f(O){return Uf(O.width)&&Uf(O.height)}function x(O){return o?!1:O.wrapS!==Js||O.wrapT!==Js||O.minFilter!==Ai&&O.minFilter!==gs}function A(O,D){return O.generateMipmaps&&D&&O.minFilter!==Ai&&O.minFilter!==gs}function M(O){i.generateMipmap(O)}function P(O,D,pt,me,xe=!1){if(o===!1)return D;if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let fe=D;if(D===i.RED&&(pt===i.FLOAT&&(fe=i.R32F),pt===i.HALF_FLOAT&&(fe=i.R16F),pt===i.UNSIGNED_BYTE&&(fe=i.R8)),D===i.RED_INTEGER&&(pt===i.UNSIGNED_BYTE&&(fe=i.R8UI),pt===i.UNSIGNED_SHORT&&(fe=i.R16UI),pt===i.UNSIGNED_INT&&(fe=i.R32UI),pt===i.BYTE&&(fe=i.R8I),pt===i.SHORT&&(fe=i.R16I),pt===i.INT&&(fe=i.R32I)),D===i.RG&&(pt===i.FLOAT&&(fe=i.RG32F),pt===i.HALF_FLOAT&&(fe=i.RG16F),pt===i.UNSIGNED_BYTE&&(fe=i.RG8)),D===i.RGBA){let qe=xe?jc:Vn.getTransfer(me);pt===i.FLOAT&&(fe=i.RGBA32F),pt===i.HALF_FLOAT&&(fe=i.RGBA16F),pt===i.UNSIGNED_BYTE&&(fe=qe===si?i.SRGB8_ALPHA8:i.RGBA8),pt===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),pt===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&t.get("EXT_color_buffer_float"),fe}function C(O,D,pt){return A(O,pt)===!0||O.isFramebufferTexture&&O.minFilter!==Ai&&O.minFilter!==gs?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function T(O){return O===Ai||O===ym||O===qu?i.NEAREST:i.LINEAR}function I(O){let D=O.target;D.removeEventListener("dispose",I),R(D),D.isVideoTexture&&u.delete(D)}function q(O){let D=O.target;D.removeEventListener("dispose",q),ot(D)}function R(O){let D=n.get(O);if(D.__webglInit===void 0)return;let pt=O.source,me=g.get(pt);if(me){let xe=me[D.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&E(O),Object.keys(me).length===0&&g.delete(pt)}n.remove(O)}function E(O){let D=n.get(O);i.deleteTexture(D.__webglTexture);let pt=O.source,me=g.get(pt);delete me[D.__cacheKey],a.memory.textures--}function ot(O){let D=O.texture,pt=n.get(O),me=n.get(D);if(me.__webglTexture!==void 0&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(pt.__webglFramebuffer[xe]))for(let fe=0;fe<pt.__webglFramebuffer[xe].length;fe++)i.deleteFramebuffer(pt.__webglFramebuffer[xe][fe]);else i.deleteFramebuffer(pt.__webglFramebuffer[xe]);pt.__webglDepthbuffer&&i.deleteRenderbuffer(pt.__webglDepthbuffer[xe])}else{if(Array.isArray(pt.__webglFramebuffer))for(let xe=0;xe<pt.__webglFramebuffer.length;xe++)i.deleteFramebuffer(pt.__webglFramebuffer[xe]);else i.deleteFramebuffer(pt.__webglFramebuffer);if(pt.__webglDepthbuffer&&i.deleteRenderbuffer(pt.__webglDepthbuffer),pt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(pt.__webglMultisampledFramebuffer),pt.__webglColorRenderbuffer)for(let xe=0;xe<pt.__webglColorRenderbuffer.length;xe++)pt.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(pt.__webglColorRenderbuffer[xe]);pt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(pt.__webglDepthRenderbuffer)}if(O.isWebGLMultipleRenderTargets)for(let xe=0,fe=D.length;xe<fe;xe++){let qe=n.get(D[xe]);qe.__webglTexture&&(i.deleteTexture(qe.__webglTexture),a.memory.textures--),n.remove(D[xe])}n.remove(D),n.remove(O)}let dt=0;function Ot(){dt=0}function J(){let O=dt;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),dt+=1,O}function lt(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function vt(O,D){let pt=n.get(O);if(O.isVideoTexture&&ze(O),O.isRenderTargetTexture===!1&&O.version>0&&pt.__version!==O.version){let me=O.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(pt,O,D);return}}e.bindTexture(i.TEXTURE_2D,pt.__webglTexture,i.TEXTURE0+D)}function Kt(O,D){let pt=n.get(O);if(O.version>0&&pt.__version!==O.version){ue(pt,O,D);return}e.bindTexture(i.TEXTURE_2D_ARRAY,pt.__webglTexture,i.TEXTURE0+D)}function Ut(O,D){let pt=n.get(O);if(O.version>0&&pt.__version!==O.version){ue(pt,O,D);return}e.bindTexture(i.TEXTURE_3D,pt.__webglTexture,i.TEXTURE0+D)}function Vt(O,D){let pt=n.get(O);if(O.version>0&&pt.__version!==O.version){be(pt,O,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture,i.TEXTURE0+D)}let Ft={[no]:i.REPEAT,[Js]:i.CLAMP_TO_EDGE,[Lf]:i.MIRRORED_REPEAT},jt={[Ai]:i.NEAREST,[ym]:i.NEAREST_MIPMAP_NEAREST,[qu]:i.NEAREST_MIPMAP_LINEAR,[gs]:i.LINEAR,[ay]:i.LINEAR_MIPMAP_NEAREST,[Sl]:i.LINEAR_MIPMAP_LINEAR},Me={[_y]:i.NEVER,[wy]:i.ALWAYS,[vy]:i.LESS,[rg]:i.LEQUAL,[My]:i.EQUAL,[Ey]:i.GEQUAL,[by]:i.GREATER,[Sy]:i.NOTEQUAL};function Ct(O,D,pt){if(pt?(i.texParameteri(O,i.TEXTURE_WRAP_S,Ft[D.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Ft[D.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Ft[D.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,jt[D.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,jt[D.minFilter])):(i.texParameteri(O,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(O,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(D.wrapS!==Js||D.wrapT!==Js)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(O,i.TEXTURE_MAG_FILTER,T(D.magFilter)),i.texParameteri(O,i.TEXTURE_MIN_FILTER,T(D.minFilter)),D.minFilter!==Ai&&D.minFilter!==gs&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),D.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Me[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let me=t.get("EXT_texture_filter_anisotropic");if(D.magFilter===Ai||D.minFilter!==qu&&D.minFilter!==Sl||D.type===jr&&t.has("OES_texture_float_linear")===!1||o===!1&&D.type===El&&t.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(i.texParameterf(O,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function oe(O,D){let pt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",I));let me=D.source,xe=g.get(me);xe===void 0&&(xe={},g.set(me,xe));let fe=lt(D);if(fe!==O.__cacheKey){xe[fe]===void 0&&(xe[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,pt=!0),xe[fe].usedTimes++;let qe=xe[O.__cacheKey];qe!==void 0&&(xe[O.__cacheKey].usedTimes--,qe.usedTimes===0&&E(D)),O.__cacheKey=fe,O.__webglTexture=xe[fe].texture}return pt}function ue(O,D,pt){let me=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(me=i.TEXTURE_3D);let xe=oe(O,D),fe=D.source;e.bindTexture(me,O.__webglTexture,i.TEXTURE0+pt);let qe=n.get(fe);if(fe.version!==qe.__version||xe===!0){e.activeTexture(i.TEXTURE0+pt);let Re=Vn.getPrimaries(Vn.workingColorSpace),re=D.colorSpace===ks?null:Vn.getPrimaries(D.colorSpace),ke=D.colorSpace===ks||Re===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ln=x(D)&&f(D.image)===!1,he=v(D.image,ln,!1,s.maxTextureSize);he=Le(D,he);let gn=f(he)||o,K=r.convert(D.format,D.colorSpace),Bt=r.convert(D.type),ve=P(D.internalFormat,K,Bt,D.colorSpace,D.isVideoTexture);Ct(me,D,gn);let nt,mt=D.mipmaps,Jt=o&&D.isVideoTexture!==!0&&ve!==ig,de=qe.__version===void 0||xe===!0,Zt=C(D,he,gn);if(D.isDepthTexture)ve=i.DEPTH_COMPONENT,o?D.type===jr?ve=i.DEPTH_COMPONENT32F:D.type===Jr?ve=i.DEPTH_COMPONENT24:D.type===Ao?ve=i.DEPTH24_STENCIL8:ve=i.DEPTH_COMPONENT16:D.type===jr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Ro&&ve===i.DEPTH_COMPONENT&&D.type!==vd&&D.type!==Jr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=Jr,Bt=r.convert(D.type)),D.format===Da&&ve===i.DEPTH_COMPONENT&&(ve=i.DEPTH_STENCIL,D.type!==Ao&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=Ao,Bt=r.convert(D.type))),de&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,ve,he.width,he.height):e.texImage2D(i.TEXTURE_2D,0,ve,he.width,he.height,0,K,Bt,null));else if(D.isDataTexture)if(mt.length>0&&gn){Jt&&de&&e.texStorage2D(i.TEXTURE_2D,Zt,ve,mt[0].width,mt[0].height);for(let ct=0,G=mt.length;ct<G;ct++)nt=mt[ct],Jt?e.texSubImage2D(i.TEXTURE_2D,ct,0,0,nt.width,nt.height,K,Bt,nt.data):e.texImage2D(i.TEXTURE_2D,ct,ve,nt.width,nt.height,0,K,Bt,nt.data);D.generateMipmaps=!1}else Jt?(de&&e.texStorage2D(i.TEXTURE_2D,Zt,ve,he.width,he.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,K,Bt,he.data)):e.texImage2D(i.TEXTURE_2D,0,ve,he.width,he.height,0,K,Bt,he.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Jt&&de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,ve,mt[0].width,mt[0].height,he.depth);for(let ct=0,G=mt.length;ct<G;ct++)nt=mt[ct],D.format!==js?K!==null?Jt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,nt.width,nt.height,he.depth,K,nt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,ve,nt.width,nt.height,he.depth,0,nt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,nt.width,nt.height,he.depth,K,Bt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,ve,nt.width,nt.height,he.depth,0,K,Bt,nt.data)}else{Jt&&de&&e.texStorage2D(i.TEXTURE_2D,Zt,ve,mt[0].width,mt[0].height);for(let ct=0,G=mt.length;ct<G;ct++)nt=mt[ct],D.format!==js?K!==null?Jt?e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,nt.width,nt.height,K,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,ve,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?e.texSubImage2D(i.TEXTURE_2D,ct,0,0,nt.width,nt.height,K,Bt,nt.data):e.texImage2D(i.TEXTURE_2D,ct,ve,nt.width,nt.height,0,K,Bt,nt.data)}else if(D.isDataArrayTexture)Jt?(de&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,ve,he.width,he.height,he.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,K,Bt,he.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,he.width,he.height,he.depth,0,K,Bt,he.data);else if(D.isData3DTexture)Jt?(de&&e.texStorage3D(i.TEXTURE_3D,Zt,ve,he.width,he.height,he.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,K,Bt,he.data)):e.texImage3D(i.TEXTURE_3D,0,ve,he.width,he.height,he.depth,0,K,Bt,he.data);else if(D.isFramebufferTexture){if(de)if(Jt)e.texStorage2D(i.TEXTURE_2D,Zt,ve,he.width,he.height);else{let ct=he.width,G=he.height;for(let Tt=0;Tt<Zt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,ve,ct,G,0,K,Bt,null),ct>>=1,G>>=1}}else if(mt.length>0&&gn){Jt&&de&&e.texStorage2D(i.TEXTURE_2D,Zt,ve,mt[0].width,mt[0].height);for(let ct=0,G=mt.length;ct<G;ct++)nt=mt[ct],Jt?e.texSubImage2D(i.TEXTURE_2D,ct,0,0,K,Bt,nt):e.texImage2D(i.TEXTURE_2D,ct,ve,K,Bt,nt);D.generateMipmaps=!1}else Jt?(de&&e.texStorage2D(i.TEXTURE_2D,Zt,ve,he.width,he.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,K,Bt,he)):e.texImage2D(i.TEXTURE_2D,0,ve,K,Bt,he);A(D,gn)&&M(me),qe.__version=fe.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function be(O,D,pt){if(D.image.length!==6)return;let me=oe(O,D),xe=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+pt);let fe=n.get(xe);if(xe.version!==fe.__version||me===!0){e.activeTexture(i.TEXTURE0+pt);let qe=Vn.getPrimaries(Vn.workingColorSpace),Re=D.colorSpace===ks?null:Vn.getPrimaries(D.colorSpace),re=D.colorSpace===ks||qe===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ke=D.isCompressedTexture||D.image[0].isCompressedTexture,ln=D.image[0]&&D.image[0].isDataTexture,he=[];for(let ct=0;ct<6;ct++)!ke&&!ln?he[ct]=v(D.image[ct],!1,!0,s.maxCubemapSize):he[ct]=ln?D.image[ct].image:D.image[ct],he[ct]=Le(D,he[ct]);let gn=he[0],K=f(gn)||o,Bt=r.convert(D.format,D.colorSpace),ve=r.convert(D.type),nt=P(D.internalFormat,Bt,ve,D.colorSpace),mt=o&&D.isVideoTexture!==!0,Jt=fe.__version===void 0||me===!0,de=C(D,gn,K);Ct(i.TEXTURE_CUBE_MAP,D,K);let Zt;if(ke){mt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,nt,gn.width,gn.height);for(let ct=0;ct<6;ct++){Zt=he[ct].mipmaps;for(let G=0;G<Zt.length;G++){let Tt=Zt[G];D.format!==js?Bt!==null?mt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,G,0,0,Tt.width,Tt.height,Bt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,G,nt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,G,0,0,Tt.width,Tt.height,Bt,ve,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,G,nt,Tt.width,Tt.height,0,Bt,ve,Tt.data)}}}else{Zt=D.mipmaps,mt&&Jt&&(Zt.length>0&&de++,e.texStorage2D(i.TEXTURE_CUBE_MAP,de,nt,he[0].width,he[0].height));for(let ct=0;ct<6;ct++)if(ln){mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,he[ct].width,he[ct].height,Bt,ve,he[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,nt,he[ct].width,he[ct].height,0,Bt,ve,he[ct].data);for(let G=0;G<Zt.length;G++){let $t=Zt[G].image[ct].image;mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,G+1,0,0,$t.width,$t.height,Bt,ve,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,G+1,nt,$t.width,$t.height,0,Bt,ve,$t.data)}}else{mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Bt,ve,he[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,nt,Bt,ve,he[ct]);for(let G=0;G<Zt.length;G++){let Tt=Zt[G];mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,G+1,0,0,Bt,ve,Tt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,G+1,nt,Bt,ve,Tt.image[ct])}}}A(D,K)&&M(i.TEXTURE_CUBE_MAP),fe.__version=xe.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Te(O,D,pt,me,xe,fe){let qe=r.convert(pt.format,pt.colorSpace),Re=r.convert(pt.type),re=P(pt.internalFormat,qe,Re,pt.colorSpace);if(!n.get(D).__hasExternalTextures){let ln=Math.max(1,D.width>>fe),he=Math.max(1,D.height>>fe);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?e.texImage3D(xe,fe,re,ln,he,D.depth,0,qe,Re,null):e.texImage2D(xe,fe,re,ln,he,0,qe,Re,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),ne(D)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,xe,n.get(pt).__webglTexture,0,bt(D)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,xe,n.get(pt).__webglTexture,fe),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(O,D,pt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),D.depthBuffer&&!D.stencilBuffer){let me=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(pt||ne(D)){let xe=D.depthTexture;xe&&xe.isDepthTexture&&(xe.type===jr?me=i.DEPTH_COMPONENT32F:xe.type===Jr&&(me=i.DEPTH_COMPONENT24));let fe=bt(D);ne(D)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,me,D.width,D.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,me,D.width,D.height)}else i.renderbufferStorage(i.RENDERBUFFER,me,D.width,D.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,O)}else if(D.depthBuffer&&D.stencilBuffer){let me=bt(D);pt&&ne(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,D.width,D.height):ne(D)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,O)}else{let me=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let xe=0;xe<me.length;xe++){let fe=me[xe],qe=r.convert(fe.format,fe.colorSpace),Re=r.convert(fe.type),re=P(fe.internalFormat,qe,Re,fe.colorSpace),ke=bt(D);pt&&ne(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,re,D.width,D.height):ne(D)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,re,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,re,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),vt(D.depthTexture,0);let me=n.get(D.depthTexture).__webglTexture,xe=bt(D);if(D.depthTexture.format===Ro)ne(D)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(D.depthTexture.format===Da)ne(D)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Pe(O){let D=n.get(O),pt=O.isWebGLCubeRenderTarget===!0;if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(pt)throw new Error("target.depthTexture not supported in Cube render targets");je(D.__webglFramebuffer,O)}else if(pt){D.__webglDepthbuffer=[];for(let me=0;me<6;me++)e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[me]),D.__webglDepthbuffer[me]=i.createRenderbuffer(),Ve(D.__webglDepthbuffer[me],O,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer=i.createRenderbuffer(),Ve(D.__webglDepthbuffer,O,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(O,D,pt){let me=n.get(O);D!==void 0&&Te(me.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),pt!==void 0&&Pe(O)}function tt(O){let D=O.texture,pt=n.get(O),me=n.get(D);O.addEventListener("dispose",q),O.isWebGLMultipleRenderTargets!==!0&&(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=D.version,a.memory.textures++);let xe=O.isWebGLCubeRenderTarget===!0,fe=O.isWebGLMultipleRenderTargets===!0,qe=f(O)||o;if(xe){pt.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(o&&D.mipmaps&&D.mipmaps.length>0){pt.__webglFramebuffer[Re]=[];for(let re=0;re<D.mipmaps.length;re++)pt.__webglFramebuffer[Re][re]=i.createFramebuffer()}else pt.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(o&&D.mipmaps&&D.mipmaps.length>0){pt.__webglFramebuffer=[];for(let Re=0;Re<D.mipmaps.length;Re++)pt.__webglFramebuffer[Re]=i.createFramebuffer()}else pt.__webglFramebuffer=i.createFramebuffer();if(fe)if(s.drawBuffers){let Re=O.texture;for(let re=0,ke=Re.length;re<ke;re++){let ln=n.get(Re[re]);ln.__webglTexture===void 0&&(ln.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&O.samples>0&&ne(O)===!1){let Re=fe?D:[D];pt.__webglMultisampledFramebuffer=i.createFramebuffer(),pt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let re=0;re<Re.length;re++){let ke=Re[re];pt.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,pt.__webglColorRenderbuffer[re]);let ln=r.convert(ke.format,ke.colorSpace),he=r.convert(ke.type),gn=P(ke.internalFormat,ln,he,ke.colorSpace,O.isXRRenderTarget===!0),K=bt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,gn,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,pt.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(pt.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(pt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){e.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,D,qe);for(let Re=0;Re<6;Re++)if(o&&D.mipmaps&&D.mipmaps.length>0)for(let re=0;re<D.mipmaps.length;re++)Te(pt.__webglFramebuffer[Re][re],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,re);else Te(pt.__webglFramebuffer[Re],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);A(D,qe)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(fe){let Re=O.texture;for(let re=0,ke=Re.length;re<ke;re++){let ln=Re[re],he=n.get(ln);e.bindTexture(i.TEXTURE_2D,he.__webglTexture),Ct(i.TEXTURE_2D,ln,qe),Te(pt.__webglFramebuffer,O,ln,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),A(ln,qe)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let Re=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(o?Re=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Re,me.__webglTexture),Ct(Re,D,qe),o&&D.mipmaps&&D.mipmaps.length>0)for(let re=0;re<D.mipmaps.length;re++)Te(pt.__webglFramebuffer[re],O,D,i.COLOR_ATTACHMENT0,Re,re);else Te(pt.__webglFramebuffer,O,D,i.COLOR_ATTACHMENT0,Re,0);A(D,qe)&&M(Re),e.unbindTexture()}O.depthBuffer&&Pe(O)}function Se(O){let D=f(O)||o,pt=O.isWebGLMultipleRenderTargets===!0?O.texture:[O.texture];for(let me=0,xe=pt.length;me<xe;me++){let fe=pt[me];if(A(fe,D)){let qe=O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Re=n.get(fe).__webglTexture;e.bindTexture(qe,Re),M(qe),e.unbindTexture()}}}function ee(O){if(o&&O.samples>0&&ne(O)===!1){let D=O.isWebGLMultipleRenderTargets?O.texture:[O.texture],pt=O.width,me=O.height,xe=i.COLOR_BUFFER_BIT,fe=[],qe=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(O),re=O.isWebGLMultipleRenderTargets===!0;if(re)for(let ke=0;ke<D.length;ke++)e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ke=0;ke<D.length;ke++){fe.push(i.COLOR_ATTACHMENT0+ke),O.depthBuffer&&fe.push(qe);let ln=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(ln===!1&&(O.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),re&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ke]),ln===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[qe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[qe])),re){let he=n.get(D[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,pt,me,0,0,pt,me,xe,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ke=0;ke<D.length;ke++){e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ke]);let ln=n.get(D[ke]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,ln,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function bt(O){return Math.min(s.maxSamples,O.samples)}function ne(O){let D=n.get(O);return o&&O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ze(O){let D=a.render.frame;u.get(O)!==D&&(u.set(O,D),O.update())}function Le(O,D){let pt=O.colorSpace,me=O.format,xe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||O.format===Df||pt!==Lr&&pt!==ks&&(Vn.getTransfer(pt)===si?o===!1?t.has("EXT_sRGB")===!0&&me===js?(O.format=Df,O.minFilter=gs,O.generateMipmaps=!1):D=ih.sRGBToLinear(D):(me!==js||xe!==to)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",pt)),D}this.allocateTextureUnit=J,this.resetTextureUnits=Ot,this.setTexture2D=vt,this.setTexture2DArray=Kt,this.setTexture3D=Ut,this.setTextureCube=Vt,this.rebindTextures=Ye,this.setupRenderTarget=tt,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ne}function A2(i,t,e){let n=e.isWebGL2;function s(r,a=ks){let o,h=Vn.getTransfer(a);if(r===to)return i.UNSIGNED_BYTE;if(r===K0)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Q0)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ly)return i.BYTE;if(r===cy)return i.SHORT;if(r===vd)return i.UNSIGNED_SHORT;if(r===j0)return i.INT;if(r===Jr)return i.UNSIGNED_INT;if(r===jr)return i.FLOAT;if(r===El)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===hy)return i.ALPHA;if(r===js)return i.RGBA;if(r===uy)return i.LUMINANCE;if(r===fy)return i.LUMINANCE_ALPHA;if(r===Ro)return i.DEPTH_COMPONENT;if(r===Da)return i.DEPTH_STENCIL;if(r===Df)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===dy)return i.RED;if(r===tg)return i.RED_INTEGER;if(r===py)return i.RG;if(r===eg)return i.RG_INTEGER;if(r===ng)return i.RGBA_INTEGER;if(r===Yu||r===$u||r===Zu||r===Ju)if(h===si)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Yu)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===$u)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Zu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ju)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Yu)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===$u)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Zu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ju)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===_m||r===vm||r===Mm||r===bm)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===_m)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Mm)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===bm)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ig)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Sm||r===Em)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Sm)return h===si?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Em)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===wm||r===Tm||r===Am||r===Rm||r===Cm||r===Pm||r===Lm||r===Im||r===Dm||r===Um||r===Nm||r===Om||r===Fm||r===Bm)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===wm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Tm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Am)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Rm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Cm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Pm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Im)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Dm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Um)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Nm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Om)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Fm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bm)return h===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ju||r===zm||r===km)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ju)return h===si?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===zm)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===km)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===my||r===Hm||r===Vm||r===Gm)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ju)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Hm)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Vm)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gm)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ao?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Yf=class extends Vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},An=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},R2={type:"move"},vl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let f=e.getJointPose(v,n),x=this._getHandJoint(c,v);f!==null&&(x.matrix.fromArray(f.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=f.radius),x.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],g=u.position.distanceTo(d.position),m=.02,y=.005;c.inputState.pinching&&g>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(R2)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$f=class extends pr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,c=null,u=null,d=null,g=null,m=null,y=null,v=e.getContextAttributes(),f=null,x=null,A=[],M=[],P=new ge,C=null,T=new Vi;T.layers.enable(1),T.viewport=new Bn;let I=new Vi;I.layers.enable(2),I.viewport=new Bn;let q=[T,I],R=new Yf;R.layers.enable(1),R.layers.enable(2);let E=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ct){let oe=A[Ct];return oe===void 0&&(oe=new vl,A[Ct]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Ct){let oe=A[Ct];return oe===void 0&&(oe=new vl,A[Ct]=oe),oe.getGripSpace()},this.getHand=function(Ct){let oe=A[Ct];return oe===void 0&&(oe=new vl,A[Ct]=oe),oe.getHandSpace()};function dt(Ct){let oe=M.indexOf(Ct.inputSource);if(oe===-1)return;let ue=A[oe];ue!==void 0&&(ue.update(Ct.inputSource,Ct.frame,c||a),ue.dispatchEvent({type:Ct.type,data:Ct.inputSource}))}function Ot(){s.removeEventListener("select",dt),s.removeEventListener("selectstart",dt),s.removeEventListener("selectend",dt),s.removeEventListener("squeeze",dt),s.removeEventListener("squeezestart",dt),s.removeEventListener("squeezeend",dt),s.removeEventListener("end",Ot),s.removeEventListener("inputsourceschange",J);for(let Ct=0;Ct<A.length;Ct++){let oe=M[Ct];oe!==null&&(M[Ct]=null,A[Ct].disconnect(oe))}E=null,ot=null,t.setRenderTarget(f),m=null,g=null,d=null,s=null,x=null,Me.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ct){r=Ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ct){o=Ct,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Ct){c=Ct},this.getBaseLayer=function(){return g!==null?g:m},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Ct){if(s=Ct,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",dt),s.addEventListener("selectstart",dt),s.addEventListener("selectend",dt),s.addEventListener("squeeze",dt),s.addEventListener("squeezestart",dt),s.addEventListener("squeezeend",dt),s.addEventListener("end",Ot),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let oe={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,oe),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Ir(m.framebufferWidth,m.framebufferHeight,{format:js,type:to,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,ue=null,be=null;v.depth&&(be=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,oe=v.stencil?Da:Ro,ue=v.stencil?Ao:Jr);let Te={colorFormat:e.RGBA8,depthFormat:be,scaleFactor:r};d=new XRWebGLBinding(s,e),g=d.createProjectionLayer(Te),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),x=new Ir(g.textureWidth,g.textureHeight,{format:js,type:to,depthTexture:new dh(g.textureWidth,g.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let Ve=t.properties.get(x);Ve.__ignoreDepthValues=g.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function J(Ct){for(let oe=0;oe<Ct.removed.length;oe++){let ue=Ct.removed[oe],be=M.indexOf(ue);be>=0&&(M[be]=null,A[be].disconnect(ue))}for(let oe=0;oe<Ct.added.length;oe++){let ue=Ct.added[oe],be=M.indexOf(ue);if(be===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=M.length){M.push(ue),be=Ve;break}else if(M[Ve]===null){M[Ve]=ue,be=Ve;break}if(be===-1)break}let Te=A[be];Te&&Te.connect(ue)}}let lt=new V,vt=new V;function Kt(Ct,oe,ue){lt.setFromMatrixPosition(oe.matrixWorld),vt.setFromMatrixPosition(ue.matrixWorld);let be=lt.distanceTo(vt),Te=oe.projectionMatrix.elements,Ve=ue.projectionMatrix.elements,je=Te[14]/(Te[10]-1),Pe=Te[14]/(Te[10]+1),Ye=(Te[9]+1)/Te[5],tt=(Te[9]-1)/Te[5],Se=(Te[8]-1)/Te[0],ee=(Ve[8]+1)/Ve[0],bt=je*Se,ne=je*ee,ze=be/(-Se+ee),Le=ze*-Se;oe.matrixWorld.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.translateX(Le),Ct.translateZ(ze),Ct.matrixWorld.compose(Ct.position,Ct.quaternion,Ct.scale),Ct.matrixWorldInverse.copy(Ct.matrixWorld).invert();let O=je+ze,D=Pe+ze,pt=bt-Le,me=ne+(be-Le),xe=Ye*Pe/D*O,fe=tt*Pe/D*O;Ct.projectionMatrix.makePerspective(pt,me,xe,fe,O,D),Ct.projectionMatrixInverse.copy(Ct.projectionMatrix).invert()}function Ut(Ct,oe){oe===null?Ct.matrixWorld.copy(Ct.matrix):Ct.matrixWorld.multiplyMatrices(oe.matrixWorld,Ct.matrix),Ct.matrixWorldInverse.copy(Ct.matrixWorld).invert()}this.updateCamera=function(Ct){if(s===null)return;R.near=I.near=T.near=Ct.near,R.far=I.far=T.far=Ct.far,(E!==R.near||ot!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),E=R.near,ot=R.far);let oe=Ct.parent,ue=R.cameras;Ut(R,oe);for(let be=0;be<ue.length;be++)Ut(ue[be],oe);ue.length===2?Kt(R,T,I):R.projectionMatrix.copy(T.projectionMatrix),Vt(Ct,R,oe)};function Vt(Ct,oe,ue){ue===null?Ct.matrix.copy(oe.matrixWorld):(Ct.matrix.copy(ue.matrixWorld),Ct.matrix.invert(),Ct.matrix.multiply(oe.matrixWorld)),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.updateMatrixWorld(!0),Ct.projectionMatrix.copy(oe.projectionMatrix),Ct.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Ct.isPerspectiveCamera&&(Ct.fov=wl*2*Math.atan(1/Ct.projectionMatrix.elements[5]),Ct.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(g===null&&m===null))return h},this.setFoveation=function(Ct){h=Ct,g!==null&&(g.fixedFoveation=Ct),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Ct)};let Ft=null;function jt(Ct,oe){if(u=oe.getViewerPose(c||a),y=oe,u!==null){let ue=u.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let be=!1;ue.length!==R.cameras.length&&(R.cameras.length=0,be=!0);for(let Te=0;Te<ue.length;Te++){let Ve=ue[Te],je=null;if(m!==null)je=m.getViewport(Ve);else{let Ye=d.getViewSubImage(g,Ve);je=Ye.viewport,Te===0&&(t.setRenderTargetTextures(x,Ye.colorTexture,g.ignoreDepthValues?void 0:Ye.depthStencilTexture),t.setRenderTarget(x))}let Pe=q[Te];Pe===void 0&&(Pe=new Vi,Pe.layers.enable(Te),Pe.viewport=new Bn,q[Te]=Pe),Pe.matrix.fromArray(Ve.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ve.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(je.x,je.y,je.width,je.height),Te===0&&(R.matrix.copy(Pe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),be===!0&&R.cameras.push(Pe)}}for(let ue=0;ue<A.length;ue++){let be=M[ue],Te=A[ue];be!==null&&Te!==void 0&&Te.update(be,oe,c||a)}Ft&&Ft(Ct,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),y=null}let Me=new cg;Me.setAnimationLoop(jt),this.setAnimationLoop=function(Ct){Ft=Ct},this.dispose=function(){}}};function C2(i,t){function e(f,x){f.matrixAutoUpdate===!0&&f.updateMatrix(),x.value.copy(f.matrix)}function n(f,x){x.color.getRGB(f.fogColor.value,lg(i)),x.isFog?(f.fogNear.value=x.near,f.fogFar.value=x.far):x.isFogExp2&&(f.fogDensity.value=x.density)}function s(f,x,A,M,P){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(f,x):x.isMeshToonMaterial?(r(f,x),d(f,x)):x.isMeshPhongMaterial?(r(f,x),u(f,x)):x.isMeshStandardMaterial?(r(f,x),g(f,x),x.isMeshPhysicalMaterial&&m(f,x,P)):x.isMeshMatcapMaterial?(r(f,x),y(f,x)):x.isMeshDepthMaterial?r(f,x):x.isMeshDistanceMaterial?(r(f,x),v(f,x)):x.isMeshNormalMaterial?r(f,x):x.isLineBasicMaterial?(a(f,x),x.isLineDashedMaterial&&o(f,x)):x.isPointsMaterial?h(f,x,A,M):x.isSpriteMaterial?c(f,x):x.isShadowMaterial?(f.color.value.copy(x.color),f.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(f,x){f.opacity.value=x.opacity,x.color&&f.diffuse.value.copy(x.color),x.emissive&&f.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.bumpMap&&(f.bumpMap.value=x.bumpMap,e(x.bumpMap,f.bumpMapTransform),f.bumpScale.value=x.bumpScale,x.side===xs&&(f.bumpScale.value*=-1)),x.normalMap&&(f.normalMap.value=x.normalMap,e(x.normalMap,f.normalMapTransform),f.normalScale.value.copy(x.normalScale),x.side===xs&&f.normalScale.value.negate()),x.displacementMap&&(f.displacementMap.value=x.displacementMap,e(x.displacementMap,f.displacementMapTransform),f.displacementScale.value=x.displacementScale,f.displacementBias.value=x.displacementBias),x.emissiveMap&&(f.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,f.emissiveMapTransform)),x.specularMap&&(f.specularMap.value=x.specularMap,e(x.specularMap,f.specularMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest);let A=t.get(x).envMap;if(A&&(f.envMap.value=A,f.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=x.reflectivity,f.ior.value=x.ior,f.refractionRatio.value=x.refractionRatio),x.lightMap){f.lightMap.value=x.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;f.lightMapIntensity.value=x.lightMapIntensity*M,e(x.lightMap,f.lightMapTransform)}x.aoMap&&(f.aoMap.value=x.aoMap,f.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,f.aoMapTransform))}function a(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform))}function o(f,x){f.dashSize.value=x.dashSize,f.totalSize.value=x.dashSize+x.gapSize,f.scale.value=x.scale}function h(f,x,A,M){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.size.value=x.size*A,f.scale.value=M*.5,x.map&&(f.map.value=x.map,e(x.map,f.uvTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function c(f,x){f.diffuse.value.copy(x.color),f.opacity.value=x.opacity,f.rotation.value=x.rotation,x.map&&(f.map.value=x.map,e(x.map,f.mapTransform)),x.alphaMap&&(f.alphaMap.value=x.alphaMap,e(x.alphaMap,f.alphaMapTransform)),x.alphaTest>0&&(f.alphaTest.value=x.alphaTest)}function u(f,x){f.specular.value.copy(x.specular),f.shininess.value=Math.max(x.shininess,1e-4)}function d(f,x){x.gradientMap&&(f.gradientMap.value=x.gradientMap)}function g(f,x){f.metalness.value=x.metalness,x.metalnessMap&&(f.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,f.metalnessMapTransform)),f.roughness.value=x.roughness,x.roughnessMap&&(f.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,f.roughnessMapTransform)),t.get(x).envMap&&(f.envMapIntensity.value=x.envMapIntensity)}function m(f,x,A){f.ior.value=x.ior,x.sheen>0&&(f.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),f.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(f.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,f.sheenColorMapTransform)),x.sheenRoughnessMap&&(f.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,f.sheenRoughnessMapTransform))),x.clearcoat>0&&(f.clearcoat.value=x.clearcoat,f.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(f.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,f.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(f.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===xs&&f.clearcoatNormalScale.value.negate())),x.iridescence>0&&(f.iridescence.value=x.iridescence,f.iridescenceIOR.value=x.iridescenceIOR,f.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(f.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,f.iridescenceMapTransform)),x.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),x.transmission>0&&(f.transmission.value=x.transmission,f.transmissionSamplerMap.value=A.texture,f.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap&&(f.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,f.transmissionMapTransform)),f.thickness.value=x.thickness,x.thicknessMap&&(f.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=x.attenuationDistance,f.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(f.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(f.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=x.specularIntensity,f.specularColor.value.copy(x.specularColor),x.specularColorMap&&(f.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,f.specularColorMapTransform)),x.specularIntensityMap&&(f.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,f.specularIntensityMapTransform))}function y(f,x){x.matcap&&(f.matcap.value=x.matcap)}function v(f,x){let A=t.get(x).light;f.referencePosition.value.setFromMatrixPosition(A.matrixWorld),f.nearDistance.value=A.shadow.camera.near,f.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P2(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(A,M){let P=M.program;n.uniformBlockBinding(A,P)}function c(A,M){let P=s[A.id];P===void 0&&(y(A),P=u(A),s[A.id]=P,A.addEventListener("dispose",f));let C=M.program;n.updateUBOMapping(A,C);let T=t.render.frame;r[A.id]!==T&&(g(A),r[A.id]=T)}function u(A){let M=d();A.__bindingPointIndex=M;let P=i.createBuffer(),C=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,P),P}function d(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){let M=s[A.id],P=A.uniforms,C=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,I=P.length;T<I;T++){let q=Array.isArray(P[T])?P[T]:[P[T]];for(let R=0,E=q.length;R<E;R++){let ot=q[R];if(m(ot,T,R,C)===!0){let dt=ot.__offset,Ot=Array.isArray(ot.value)?ot.value:[ot.value],J=0;for(let lt=0;lt<Ot.length;lt++){let vt=Ot[lt],Kt=v(vt);typeof vt=="number"||typeof vt=="boolean"?(ot.__data[0]=vt,i.bufferSubData(i.UNIFORM_BUFFER,dt+J,ot.__data)):vt.isMatrix3?(ot.__data[0]=vt.elements[0],ot.__data[1]=vt.elements[1],ot.__data[2]=vt.elements[2],ot.__data[3]=0,ot.__data[4]=vt.elements[3],ot.__data[5]=vt.elements[4],ot.__data[6]=vt.elements[5],ot.__data[7]=0,ot.__data[8]=vt.elements[6],ot.__data[9]=vt.elements[7],ot.__data[10]=vt.elements[8],ot.__data[11]=0):(vt.toArray(ot.__data,J),J+=Kt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,dt,ot.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,M,P,C){let T=A.value,I=M+"_"+P;if(C[I]===void 0)return typeof T=="number"||typeof T=="boolean"?C[I]=T:C[I]=T.clone(),!0;{let q=C[I];if(typeof T=="number"||typeof T=="boolean"){if(q!==T)return C[I]=T,!0}else if(q.equals(T)===!1)return q.copy(T),!0}return!1}function y(A){let M=A.uniforms,P=0,C=16;for(let I=0,q=M.length;I<q;I++){let R=Array.isArray(M[I])?M[I]:[M[I]];for(let E=0,ot=R.length;E<ot;E++){let dt=R[E],Ot=Array.isArray(dt.value)?dt.value:[dt.value];for(let J=0,lt=Ot.length;J<lt;J++){let vt=Ot[J],Kt=v(vt),Ut=P%C;Ut!==0&&C-Ut<Kt.boundary&&(P+=C-Ut),dt.__data=new Float32Array(Kt.storage/Float32Array.BYTES_PER_ELEMENT),dt.__offset=P,P+=Kt.storage}}}let T=P%C;return T>0&&(P+=C-T),A.__size=P,A.__cache={},this}function v(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function f(A){let M=A.target;M.removeEventListener("dispose",f);let P=a.indexOf(M.__bindingPointIndex);a.splice(P,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:h,update:c,dispose:x}}var Rl=class{constructor(t={}){let{canvas:e=ky(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let g;n!==null?g=n.getContextAttributes().alpha:g=a;let m=new Uint32Array(4),y=new Int32Array(4),v=null,f=null,x=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this._useLegacyLights=!1,this.toneMapping=Qr,this.toneMappingExposure=1;let M=this,P=!1,C=0,T=0,I=null,q=-1,R=null,E=new Bn,ot=new Bn,dt=null,Ot=new un(0),J=0,lt=e.width,vt=e.height,Kt=1,Ut=null,Vt=null,Ft=new Bn(0,0,lt,vt),jt=new Bn(0,0,lt,vt),Me=!1,Ct=new Al,oe=!1,ue=!1,be=null,Te=new Un,Ve=new ge,je=new V,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ye(){return I===null?Kt:1}let tt=n;function Se(z,gt){for(let It=0;It<z.length;It++){let zt=z[It],Pt=e.getContext(zt,gt);if(Pt!==null)return Pt}return null}try{let z={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),tt===null){let gt=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&gt.shift(),tt=Se(gt,z),tt===null)throw Se(gt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&tt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),tt.getShaderPrecisionFormat===void 0&&(tt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let ee,bt,ne,ze,Le,O,D,pt,me,xe,fe,qe,Re,re,ke,ln,he,gn,K,Bt,ve,nt,mt,Jt;function de(){ee=new ZM(tt),bt=new GM(tt,ee,t),ee.init(bt),nt=new A2(tt,ee,bt),ne=new w2(tt,ee,bt),ze=new KM(tt),Le=new d2,O=new T2(tt,ee,ne,Le,bt,nt,ze),D=new XM(M),pt=new $M(M),me=new o_(tt,bt),mt=new HM(tt,ee,me,bt),xe=new JM(tt,me,ze,mt),fe=new nb(tt,xe,me,ze),K=new eb(tt,bt,O),ln=new WM(Le),qe=new f2(M,D,pt,ee,bt,mt,ln),Re=new C2(M,Le),re=new m2,ke=new M2(ee,bt),gn=new kM(M,D,pt,ne,fe,g,h),he=new E2(M,fe,bt),Jt=new P2(tt,ze,bt,ne),Bt=new VM(tt,ee,ze,bt),ve=new jM(tt,ee,ze,bt),ze.programs=qe.programs,M.capabilities=bt,M.extensions=ee,M.properties=Le,M.renderLists=re,M.shadowMap=he,M.state=ne,M.info=ze}de();let Zt=new $f(M,tt);this.xr=Zt,this.getContext=function(){return tt},this.getContextAttributes=function(){return tt.getContextAttributes()},this.forceContextLoss=function(){let z=ee.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=ee.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return Kt},this.setPixelRatio=function(z){z!==void 0&&(Kt=z,this.setSize(lt,vt,!1))},this.getSize=function(z){return z.set(lt,vt)},this.setSize=function(z,gt,It=!0){if(Zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}lt=z,vt=gt,e.width=Math.floor(z*Kt),e.height=Math.floor(gt*Kt),It===!0&&(e.style.width=z+"px",e.style.height=gt+"px"),this.setViewport(0,0,z,gt)},this.getDrawingBufferSize=function(z){return z.set(lt*Kt,vt*Kt).floor()},this.setDrawingBufferSize=function(z,gt,It){lt=z,vt=gt,Kt=It,e.width=Math.floor(z*It),e.height=Math.floor(gt*It),this.setViewport(0,0,z,gt)},this.getCurrentViewport=function(z){return z.copy(E)},this.getViewport=function(z){return z.copy(Ft)},this.setViewport=function(z,gt,It,zt){z.isVector4?Ft.set(z.x,z.y,z.z,z.w):Ft.set(z,gt,It,zt),ne.viewport(E.copy(Ft).multiplyScalar(Kt).floor())},this.getScissor=function(z){return z.copy(jt)},this.setScissor=function(z,gt,It,zt){z.isVector4?jt.set(z.x,z.y,z.z,z.w):jt.set(z,gt,It,zt),ne.scissor(ot.copy(jt).multiplyScalar(Kt).floor())},this.getScissorTest=function(){return Me},this.setScissorTest=function(z){ne.setScissorTest(Me=z)},this.setOpaqueSort=function(z){Ut=z},this.setTransparentSort=function(z){Vt=z},this.getClearColor=function(z){return z.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor.apply(gn,arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha.apply(gn,arguments)},this.clear=function(z=!0,gt=!0,It=!0){let zt=0;if(z){let Pt=!1;if(I!==null){let Ue=I.texture.format;Pt=Ue===ng||Ue===eg||Ue===tg}if(Pt){let Ue=I.texture.type,We=Ue===to||Ue===Jr||Ue===vd||Ue===Ao||Ue===K0||Ue===Q0,rn=gn.getClearColor(),on=gn.getClearAlpha(),fn=rn.r,hn=rn.g,an=rn.b;We?(m[0]=fn,m[1]=hn,m[2]=an,m[3]=on,tt.clearBufferuiv(tt.COLOR,0,m)):(y[0]=fn,y[1]=hn,y[2]=an,y[3]=on,tt.clearBufferiv(tt.COLOR,0,y))}else zt|=tt.COLOR_BUFFER_BIT}gt&&(zt|=tt.DEPTH_BUFFER_BIT),It&&(zt|=tt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt.clear(zt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),re.dispose(),ke.dispose(),Le.dispose(),D.dispose(),pt.dispose(),fe.dispose(),mt.dispose(),Jt.dispose(),qe.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",He),Zt.removeEventListener("sessionend",Fe),be&&(be.dispose(),be=null),sn.stop()};function ct(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let z=ze.autoReset,gt=he.enabled,It=he.autoUpdate,zt=he.needsUpdate,Pt=he.type;de(),ze.autoReset=z,he.enabled=gt,he.autoUpdate=It,he.needsUpdate=zt,he.type=Pt}function Tt(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function $t(z){let gt=z.target;gt.removeEventListener("dispose",$t),ie(gt)}function ie(z){le(z),Le.remove(z)}function le(z){let gt=Le.get(z).programs;gt!==void 0&&(gt.forEach(function(It){qe.releaseProgram(It)}),z.isShaderMaterial&&qe.releaseShaderCache(z))}this.renderBufferDirect=function(z,gt,It,zt,Pt,Ue){gt===null&&(gt=Pe);let We=Pt.isMesh&&Pt.matrixWorld.determinant()<0,rn=Nn(z,gt,It,zt,Pt);ne.setMaterial(zt,We);let on=It.index,fn=1;if(zt.wireframe===!0){if(on=xe.getWireframeAttribute(It),on===void 0)return;fn=2}let hn=It.drawRange,an=It.attributes.position,kn=hn.start*fn,bi=(hn.start+hn.count)*fn;Ue!==null&&(kn=Math.max(kn,Ue.start*fn),bi=Math.min(bi,(Ue.start+Ue.count)*fn)),on!==null?(kn=Math.max(kn,0),bi=Math.min(bi,on.count)):an!=null&&(kn=Math.max(kn,0),bi=Math.min(bi,an.count));let ri=bi-kn;if(ri<0||ri===1/0)return;mt.setup(Pt,zt,rn,It,on);let us,ni=Bt;if(on!==null&&(us=me.get(on),ni=ve,ni.setIndex(us)),Pt.isMesh)zt.wireframe===!0?(ne.setLineWidth(zt.wireframeLinewidth*Ye()),ni.setMode(tt.LINES)):ni.setMode(tt.TRIANGLES);else if(Pt.isLine){let yn=zt.linewidth;yn===void 0&&(yn=1),ne.setLineWidth(yn*Ye()),Pt.isLineSegments?ni.setMode(tt.LINES):Pt.isLineLoop?ni.setMode(tt.LINE_LOOP):ni.setMode(tt.LINE_STRIP)}else Pt.isPoints?ni.setMode(tt.POINTS):Pt.isSprite&&ni.setMode(tt.TRIANGLES);if(Pt.isBatchedMesh)ni.renderMultiDraw(Pt._multiDrawStarts,Pt._multiDrawCounts,Pt._multiDrawCount);else if(Pt.isInstancedMesh)ni.renderInstances(kn,ri,Pt.count);else if(It.isInstancedBufferGeometry){let yn=It._maxInstanceCount!==void 0?It._maxInstanceCount:1/0,ir=Math.min(It.instanceCount,yn);ni.renderInstances(kn,ri,ir)}else ni.render(kn,ri)};function De(z,gt,It){z.transparent===!0&&z.side===pn&&z.forceSinglePass===!1?(z.side=xs,z.needsUpdate=!0,ui(z,gt,It),z.side=eo,z.needsUpdate=!0,ui(z,gt,It),z.side=pn):ui(z,gt,It)}this.compile=function(z,gt,It=null){It===null&&(It=z),f=ke.get(It),f.init(),A.push(f),It.traverseVisible(function(Pt){Pt.isLight&&Pt.layers.test(gt.layers)&&(f.pushLight(Pt),Pt.castShadow&&f.pushShadow(Pt))}),z!==It&&z.traverseVisible(function(Pt){Pt.isLight&&Pt.layers.test(gt.layers)&&(f.pushLight(Pt),Pt.castShadow&&f.pushShadow(Pt))}),f.setupLights(M._useLegacyLights);let zt=new Set;return z.traverse(function(Pt){let Ue=Pt.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let rn=Ue[We];De(rn,It,Pt),zt.add(rn)}else De(Ue,It,Pt),zt.add(Ue)}),A.pop(),f=null,zt},this.compileAsync=function(z,gt,It=null){let zt=this.compile(z,gt,It);return new Promise(Pt=>{function Ue(){if(zt.forEach(function(We){Le.get(We).currentProgram.isReady()&&zt.delete(We)}),zt.size===0){Pt(z);return}setTimeout(Ue,10)}ee.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let te=null;function Ie(z){te&&te(z)}function He(){sn.stop()}function Fe(){sn.start()}let sn=new cg;sn.setAnimationLoop(Ie),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(z){te=z,Zt.setAnimationLoop(z),z===null?sn.stop():sn.start()},Zt.addEventListener("sessionstart",He),Zt.addEventListener("sessionend",Fe),this.render=function(z,gt){if(gt!==void 0&&gt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),gt.parent===null&&gt.matrixWorldAutoUpdate===!0&&gt.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(gt),gt=Zt.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,gt,I),f=ke.get(z,A.length),f.init(),A.push(f),Te.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),Ct.setFromProjectionMatrix(Te),ue=this.localClippingEnabled,oe=ln.init(this.clippingPlanes,ue),v=re.get(z,x.length),v.init(),x.push(v),mn(z,gt,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(Ut,Vt),this.info.render.frame++,oe===!0&&ln.beginShadows();let It=f.state.shadowsArray;if(he.render(It,z,gt),oe===!0&&ln.endShadows(),this.info.autoReset===!0&&this.info.reset(),gn.render(v,z),f.setupLights(M._useLegacyLights),gt.isArrayCamera){let zt=gt.cameras;for(let Pt=0,Ue=zt.length;Pt<Ue;Pt++){let We=zt[Pt];dn(v,z,We,We.viewport)}}else dn(v,z,gt);I!==null&&(O.updateMultisampleRenderTarget(I),O.updateRenderTargetMipmap(I)),z.isScene===!0&&z.onAfterRender(M,z,gt),mt.resetDefaultState(),q=-1,R=null,A.pop(),A.length>0?f=A[A.length-1]:f=null,x.pop(),x.length>0?v=x[x.length-1]:v=null};function mn(z,gt,It,zt){if(z.visible===!1)return;if(z.layers.test(gt.layers)){if(z.isGroup)It=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(gt);else if(z.isLight)f.pushLight(z),z.castShadow&&f.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||Ct.intersectsSprite(z)){zt&&je.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Te);let We=fe.update(z),rn=z.material;rn.visible&&v.push(z,We,rn,It,je.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||Ct.intersectsObject(z))){let We=fe.update(z),rn=z.material;if(zt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),je.copy(z.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),je.copy(We.boundingSphere.center)),je.applyMatrix4(z.matrixWorld).applyMatrix4(Te)),Array.isArray(rn)){let on=We.groups;for(let fn=0,hn=on.length;fn<hn;fn++){let an=on[fn],kn=rn[an.materialIndex];kn&&kn.visible&&v.push(z,We,kn,It,je.z,an)}}else rn.visible&&v.push(z,We,rn,It,je.z,null)}}let Ue=z.children;for(let We=0,rn=Ue.length;We<rn;We++)mn(Ue[We],gt,It,zt)}function dn(z,gt,It,zt){let Pt=z.opaque,Ue=z.transmissive,We=z.transparent;f.setupLightsView(It),oe===!0&&ln.setGlobalState(M.clippingPlanes,It),Ue.length>0&&Cn(Pt,Ue,gt,It),zt&&ne.viewport(E.copy(zt)),Pt.length>0&&Tn(Pt,gt,It),Ue.length>0&&Tn(Ue,gt,It),We.length>0&&Tn(We,gt,It),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Cn(z,gt,It,zt){if((It.isScene===!0?It.overrideMaterial:null)!==null)return;let Ue=bt.isWebGL2;be===null&&(be=new Ir(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?El:to,minFilter:Sl,samples:Ue?4:0})),M.getDrawingBufferSize(Ve),Ue?be.setSize(Ve.x,Ve.y):be.setSize(eh(Ve.x),eh(Ve.y));let We=M.getRenderTarget();M.setRenderTarget(be),M.getClearColor(Ot),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear();let rn=M.toneMapping;M.toneMapping=Qr,Tn(z,It,zt),O.updateMultisampleRenderTarget(be),O.updateRenderTargetMipmap(be);let on=!1;for(let fn=0,hn=gt.length;fn<hn;fn++){let an=gt[fn],kn=an.object,bi=an.geometry,ri=an.material,us=an.group;if(ri.side===pn&&kn.layers.test(zt.layers)){let ni=ri.side;ri.side=xs,ri.needsUpdate=!0,Gn(kn,It,zt,bi,ri,us),ri.side=ni,ri.needsUpdate=!0,on=!0}}on===!0&&(O.updateMultisampleRenderTarget(be),O.updateRenderTargetMipmap(be)),M.setRenderTarget(We),M.setClearColor(Ot,J),M.toneMapping=rn}function Tn(z,gt,It){let zt=gt.isScene===!0?gt.overrideMaterial:null;for(let Pt=0,Ue=z.length;Pt<Ue;Pt++){let We=z[Pt],rn=We.object,on=We.geometry,fn=zt===null?We.material:zt,hn=We.group;rn.layers.test(It.layers)&&Gn(rn,gt,It,on,fn,hn)}}function Gn(z,gt,It,zt,Pt,Ue){z.onBeforeRender(M,gt,It,zt,Pt,Ue),z.modelViewMatrix.multiplyMatrices(It.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Pt.onBeforeRender(M,gt,It,zt,z,Ue),Pt.transparent===!0&&Pt.side===pn&&Pt.forceSinglePass===!1?(Pt.side=xs,Pt.needsUpdate=!0,M.renderBufferDirect(It,gt,zt,Pt,z,Ue),Pt.side=eo,Pt.needsUpdate=!0,M.renderBufferDirect(It,gt,zt,Pt,z,Ue),Pt.side=pn):M.renderBufferDirect(It,gt,zt,Pt,z,Ue),z.onAfterRender(M,gt,It,zt,Pt,Ue)}function ui(z,gt,It){gt.isScene!==!0&&(gt=Pe);let zt=Le.get(z),Pt=f.state.lights,Ue=f.state.shadowsArray,We=Pt.state.version,rn=qe.getParameters(z,Pt.state,Ue,gt,It),on=qe.getProgramCacheKey(rn),fn=zt.programs;zt.environment=z.isMeshStandardMaterial?gt.environment:null,zt.fog=gt.fog,zt.envMap=(z.isMeshStandardMaterial?pt:D).get(z.envMap||zt.environment),fn===void 0&&(z.addEventListener("dispose",$t),fn=new Map,zt.programs=fn);let hn=fn.get(on);if(hn!==void 0){if(zt.currentProgram===hn&&zt.lightsStateVersion===We)return is(z,rn),hn}else rn.uniforms=qe.getUniforms(z),z.onBuild(It,rn,M),z.onBeforeCompile(rn,M),hn=qe.acquireProgram(rn,on),fn.set(on,hn),zt.uniforms=rn.uniforms;let an=zt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(an.clippingPlanes=ln.uniform),is(z,rn),zt.needsLights=$i(z),zt.lightsStateVersion=We,zt.needsLights&&(an.ambientLightColor.value=Pt.state.ambient,an.lightProbe.value=Pt.state.probe,an.directionalLights.value=Pt.state.directional,an.directionalLightShadows.value=Pt.state.directionalShadow,an.spotLights.value=Pt.state.spot,an.spotLightShadows.value=Pt.state.spotShadow,an.rectAreaLights.value=Pt.state.rectArea,an.ltc_1.value=Pt.state.rectAreaLTC1,an.ltc_2.value=Pt.state.rectAreaLTC2,an.pointLights.value=Pt.state.point,an.pointLightShadows.value=Pt.state.pointShadow,an.hemisphereLights.value=Pt.state.hemi,an.directionalShadowMap.value=Pt.state.directionalShadowMap,an.directionalShadowMatrix.value=Pt.state.directionalShadowMatrix,an.spotShadowMap.value=Pt.state.spotShadowMap,an.spotLightMatrix.value=Pt.state.spotLightMatrix,an.spotLightMap.value=Pt.state.spotLightMap,an.pointShadowMap.value=Pt.state.pointShadowMap,an.pointShadowMatrix.value=Pt.state.pointShadowMatrix),zt.currentProgram=hn,zt.uniformsList=null,hn}function ns(z){if(z.uniformsList===null){let gt=z.currentProgram.getUniforms();z.uniformsList=Pa.seqWithValue(gt.seq,z.uniforms)}return z.uniformsList}function is(z,gt){let It=Le.get(z);It.outputColorSpace=gt.outputColorSpace,It.batching=gt.batching,It.instancing=gt.instancing,It.instancingColor=gt.instancingColor,It.skinning=gt.skinning,It.morphTargets=gt.morphTargets,It.morphNormals=gt.morphNormals,It.morphColors=gt.morphColors,It.morphTargetsCount=gt.morphTargetsCount,It.numClippingPlanes=gt.numClippingPlanes,It.numIntersection=gt.numClipIntersection,It.vertexAlphas=gt.vertexAlphas,It.vertexTangents=gt.vertexTangents,It.toneMapping=gt.toneMapping}function Nn(z,gt,It,zt,Pt){gt.isScene!==!0&&(gt=Pe),O.resetTextureUnits();let Ue=gt.fog,We=zt.isMeshStandardMaterial?gt.environment:null,rn=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Lr,on=(zt.isMeshStandardMaterial?pt:D).get(zt.envMap||We),fn=zt.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,hn=!!It.attributes.tangent&&(!!zt.normalMap||zt.anisotropy>0),an=!!It.morphAttributes.position,kn=!!It.morphAttributes.normal,bi=!!It.morphAttributes.color,ri=Qr;zt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ri=M.toneMapping);let us=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,ni=us!==void 0?us.length:0,yn=Le.get(zt),ir=f.state.lights;if(oe===!0&&(ue===!0||z!==R)){let fi=z===R&&zt.id===q;ln.setState(zt,z,fi)}let Wn=!1;zt.version===yn.__version?(yn.needsLights&&yn.lightsStateVersion!==ir.state.version||yn.outputColorSpace!==rn||Pt.isBatchedMesh&&yn.batching===!1||!Pt.isBatchedMesh&&yn.batching===!0||Pt.isInstancedMesh&&yn.instancing===!1||!Pt.isInstancedMesh&&yn.instancing===!0||Pt.isSkinnedMesh&&yn.skinning===!1||!Pt.isSkinnedMesh&&yn.skinning===!0||Pt.isInstancedMesh&&yn.instancingColor===!0&&Pt.instanceColor===null||Pt.isInstancedMesh&&yn.instancingColor===!1&&Pt.instanceColor!==null||yn.envMap!==on||zt.fog===!0&&yn.fog!==Ue||yn.numClippingPlanes!==void 0&&(yn.numClippingPlanes!==ln.numPlanes||yn.numIntersection!==ln.numIntersection)||yn.vertexAlphas!==fn||yn.vertexTangents!==hn||yn.morphTargets!==an||yn.morphNormals!==kn||yn.morphColors!==bi||yn.toneMapping!==ri||bt.isWebGL2===!0&&yn.morphTargetsCount!==ni)&&(Wn=!0):(Wn=!0,yn.__version=zt.version);let fs=yn.currentProgram;Wn===!0&&(fs=ui(zt,gt,Pt));let Go=!1,Vs=!1,Ga=!1,Di=fs.getUniforms(),sr=yn.uniforms;if(ne.useProgram(fs.program)&&(Go=!0,Vs=!0,Ga=!0),zt.id!==q&&(q=zt.id,Vs=!0),Go||R!==z){Di.setValue(tt,"projectionMatrix",z.projectionMatrix),Di.setValue(tt,"viewMatrix",z.matrixWorldInverse);let fi=Di.map.cameraPosition;fi!==void 0&&fi.setValue(tt,je.setFromMatrixPosition(z.matrixWorld)),bt.logarithmicDepthBuffer&&Di.setValue(tt,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(zt.isMeshPhongMaterial||zt.isMeshToonMaterial||zt.isMeshLambertMaterial||zt.isMeshBasicMaterial||zt.isMeshStandardMaterial||zt.isShaderMaterial)&&Di.setValue(tt,"isOrthographic",z.isOrthographicCamera===!0),R!==z&&(R=z,Vs=!0,Ga=!0)}if(Pt.isSkinnedMesh){Di.setOptional(tt,Pt,"bindMatrix"),Di.setOptional(tt,Pt,"bindMatrixInverse");let fi=Pt.skeleton;fi&&(bt.floatVertexTextures?(fi.boneTexture===null&&fi.computeBoneTexture(),Di.setValue(tt,"boneTexture",fi.boneTexture,O)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Pt.isBatchedMesh&&(Di.setOptional(tt,Pt,"batchingTexture"),Di.setValue(tt,"batchingTexture",Pt._matricesTexture,O));let ds=It.morphAttributes;if((ds.position!==void 0||ds.normal!==void 0||ds.color!==void 0&&bt.isWebGL2===!0)&&K.update(Pt,It,fs),(Vs||yn.receiveShadow!==Pt.receiveShadow)&&(yn.receiveShadow=Pt.receiveShadow,Di.setValue(tt,"receiveShadow",Pt.receiveShadow)),zt.isMeshGouraudMaterial&&zt.envMap!==null&&(sr.envMap.value=on,sr.flipEnvMap.value=on.isCubeTexture&&on.isRenderTargetTexture===!1?-1:1),Vs&&(Di.setValue(tt,"toneMappingExposure",M.toneMappingExposure),yn.needsLights&&En(sr,Ga),Ue&&zt.fog===!0&&Re.refreshFogUniforms(sr,Ue),Re.refreshMaterialUniforms(sr,zt,Kt,vt,be),Pa.upload(tt,ns(yn),sr,O)),zt.isShaderMaterial&&zt.uniformsNeedUpdate===!0&&(Pa.upload(tt,ns(yn),sr,O),zt.uniformsNeedUpdate=!1),zt.isSpriteMaterial&&Di.setValue(tt,"center",Pt.center),Di.setValue(tt,"modelViewMatrix",Pt.modelViewMatrix),Di.setValue(tt,"normalMatrix",Pt.normalMatrix),Di.setValue(tt,"modelMatrix",Pt.matrixWorld),zt.isShaderMaterial||zt.isRawShaderMaterial){let fi=zt.uniformsGroups;for(let vr=0,_n=fi.length;vr<_n;vr++)if(bt.isWebGL2){let Cs=fi[vr];Jt.update(Cs,fs),Jt.bind(Cs,fs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return fs}function En(z,gt){z.ambientLightColor.needsUpdate=gt,z.lightProbe.needsUpdate=gt,z.directionalLights.needsUpdate=gt,z.directionalLightShadows.needsUpdate=gt,z.pointLights.needsUpdate=gt,z.pointLightShadows.needsUpdate=gt,z.spotLights.needsUpdate=gt,z.spotLightShadows.needsUpdate=gt,z.rectAreaLights.needsUpdate=gt,z.hemisphereLights.needsUpdate=gt}function $i(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(z,gt,It){Le.get(z.texture).__webglTexture=gt,Le.get(z.depthTexture).__webglTexture=It;let zt=Le.get(z);zt.__hasExternalTextures=!0,zt.__hasExternalTextures&&(zt.__autoAllocateDepthBuffer=It===void 0,zt.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),zt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(z,gt){let It=Le.get(z);It.__webglFramebuffer=gt,It.__useDefaultFramebuffer=gt===void 0},this.setRenderTarget=function(z,gt=0,It=0){I=z,C=gt,T=It;let zt=!0,Pt=null,Ue=!1,We=!1;if(z){let on=Le.get(z);on.__useDefaultFramebuffer!==void 0?(ne.bindFramebuffer(tt.FRAMEBUFFER,null),zt=!1):on.__webglFramebuffer===void 0?O.setupRenderTarget(z):on.__hasExternalTextures&&O.rebindTextures(z,Le.get(z.texture).__webglTexture,Le.get(z.depthTexture).__webglTexture);let fn=z.texture;(fn.isData3DTexture||fn.isDataArrayTexture||fn.isCompressedArrayTexture)&&(We=!0);let hn=Le.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(hn[gt])?Pt=hn[gt][It]:Pt=hn[gt],Ue=!0):bt.isWebGL2&&z.samples>0&&O.useMultisampledRTT(z)===!1?Pt=Le.get(z).__webglMultisampledFramebuffer:Array.isArray(hn)?Pt=hn[It]:Pt=hn,E.copy(z.viewport),ot.copy(z.scissor),dt=z.scissorTest}else E.copy(Ft).multiplyScalar(Kt).floor(),ot.copy(jt).multiplyScalar(Kt).floor(),dt=Me;if(ne.bindFramebuffer(tt.FRAMEBUFFER,Pt)&&bt.drawBuffers&&zt&&ne.drawBuffers(z,Pt),ne.viewport(E),ne.scissor(ot),ne.setScissorTest(dt),Ue){let on=Le.get(z.texture);tt.framebufferTexture2D(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,tt.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on.__webglTexture,It)}else if(We){let on=Le.get(z.texture),fn=gt||0;tt.framebufferTextureLayer(tt.FRAMEBUFFER,tt.COLOR_ATTACHMENT0,on.__webglTexture,It||0,fn)}q=-1},this.readRenderTargetPixels=function(z,gt,It,zt,Pt,Ue,We){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rn=Le.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&We!==void 0&&(rn=rn[We]),rn){ne.bindFramebuffer(tt.FRAMEBUFFER,rn);try{let on=z.texture,fn=on.format,hn=on.type;if(fn!==js&&nt.convert(fn)!==tt.getParameter(tt.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let an=hn===El&&(ee.has("EXT_color_buffer_half_float")||bt.isWebGL2&&ee.has("EXT_color_buffer_float"));if(hn!==to&&nt.convert(hn)!==tt.getParameter(tt.IMPLEMENTATION_COLOR_READ_TYPE)&&!(hn===jr&&(bt.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float")))&&!an){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}gt>=0&&gt<=z.width-zt&&It>=0&&It<=z.height-Pt&&tt.readPixels(gt,It,zt,Pt,nt.convert(fn),nt.convert(hn),Ue)}finally{let on=I!==null?Le.get(I).__webglFramebuffer:null;ne.bindFramebuffer(tt.FRAMEBUFFER,on)}}},this.copyFramebufferToTexture=function(z,gt,It=0){let zt=Math.pow(2,-It),Pt=Math.floor(gt.image.width*zt),Ue=Math.floor(gt.image.height*zt);O.setTexture2D(gt,0),tt.copyTexSubImage2D(tt.TEXTURE_2D,It,0,0,z.x,z.y,Pt,Ue),ne.unbindTexture()},this.copyTextureToTexture=function(z,gt,It,zt=0){let Pt=gt.image.width,Ue=gt.image.height,We=nt.convert(It.format),rn=nt.convert(It.type);O.setTexture2D(It,0),tt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,It.flipY),tt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,It.premultiplyAlpha),tt.pixelStorei(tt.UNPACK_ALIGNMENT,It.unpackAlignment),gt.isDataTexture?tt.texSubImage2D(tt.TEXTURE_2D,zt,z.x,z.y,Pt,Ue,We,rn,gt.image.data):gt.isCompressedTexture?tt.compressedTexSubImage2D(tt.TEXTURE_2D,zt,z.x,z.y,gt.mipmaps[0].width,gt.mipmaps[0].height,We,gt.mipmaps[0].data):tt.texSubImage2D(tt.TEXTURE_2D,zt,z.x,z.y,We,rn,gt.image),zt===0&&It.generateMipmaps&&tt.generateMipmap(tt.TEXTURE_2D),ne.unbindTexture()},this.copyTextureToTexture3D=function(z,gt,It,zt,Pt=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ue=z.max.x-z.min.x+1,We=z.max.y-z.min.y+1,rn=z.max.z-z.min.z+1,on=nt.convert(zt.format),fn=nt.convert(zt.type),hn;if(zt.isData3DTexture)O.setTexture3D(zt,0),hn=tt.TEXTURE_3D;else if(zt.isDataArrayTexture||zt.isCompressedArrayTexture)O.setTexture2DArray(zt,0),hn=tt.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}tt.pixelStorei(tt.UNPACK_FLIP_Y_WEBGL,zt.flipY),tt.pixelStorei(tt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,zt.premultiplyAlpha),tt.pixelStorei(tt.UNPACK_ALIGNMENT,zt.unpackAlignment);let an=tt.getParameter(tt.UNPACK_ROW_LENGTH),kn=tt.getParameter(tt.UNPACK_IMAGE_HEIGHT),bi=tt.getParameter(tt.UNPACK_SKIP_PIXELS),ri=tt.getParameter(tt.UNPACK_SKIP_ROWS),us=tt.getParameter(tt.UNPACK_SKIP_IMAGES),ni=It.isCompressedTexture?It.mipmaps[Pt]:It.image;tt.pixelStorei(tt.UNPACK_ROW_LENGTH,ni.width),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,ni.height),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,z.min.x),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,z.min.y),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,z.min.z),It.isDataTexture||It.isData3DTexture?tt.texSubImage3D(hn,Pt,gt.x,gt.y,gt.z,Ue,We,rn,on,fn,ni.data):It.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),tt.compressedTexSubImage3D(hn,Pt,gt.x,gt.y,gt.z,Ue,We,rn,on,ni.data)):tt.texSubImage3D(hn,Pt,gt.x,gt.y,gt.z,Ue,We,rn,on,fn,ni),tt.pixelStorei(tt.UNPACK_ROW_LENGTH,an),tt.pixelStorei(tt.UNPACK_IMAGE_HEIGHT,kn),tt.pixelStorei(tt.UNPACK_SKIP_PIXELS,bi),tt.pixelStorei(tt.UNPACK_SKIP_ROWS,ri),tt.pixelStorei(tt.UNPACK_SKIP_IMAGES,us),Pt===0&&zt.generateMipmaps&&tt.generateMipmap(hn),ne.unbindTexture()},this.initTexture=function(z){z.isCubeTexture?O.setTextureCube(z,0):z.isData3DTexture?O.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?O.setTexture2DArray(z,0):O.setTexture2D(z,0),ne.unbindTexture()},this.resetState=function(){C=0,T=0,I=null,ne.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Md?"display-p3":"srgb",e.unpackColorSpace=Vn.workingColorSpace===Hh?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Fn?Co:sg}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Co?Fn:Lr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Zf=class extends Rl{};Zf.prototype.isWebGL1Renderer=!0;var ph=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new un(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mh=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},gh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=If,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=dr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},as=new V,tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyMatrix4(t),this.setXYZ(e,as.x,as.y,as.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyNormalMatrix(t),this.setXYZ(e,as.x,as.y,as.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.transformDirection(t),this.setXYZ(e,as.x,as.y,as.z);return this}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var xh=class extends Rs{constructor(t=null,e=1,n=1,s,r,a,o,h,c=Ai,u=Ai,d,g){super(null,a,o,h,c,u,s,r,d,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cl=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sa=new Un,D0=new Un,Hc=[],U0=new Qi,L2=new Un,ml=new Je,gl=new _s,Dr=class extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cl(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sa),U0.copy(t.boundingBox).applyMatrix4(Sa),this.boundingBox.union(U0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sa),gl.copy(t.boundingSphere).applyMatrix4(Sa),this.boundingSphere.union(gl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ml.geometry=this.geometry,ml.material=this.material,ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gl.copy(this.boundingSphere),gl.applyMatrix4(n),t.ray.intersectsSphere(gl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sa),D0.multiplyMatrices(n,Sa),ml.matrixWorld=D0,ml.raycast(t,Hc);for(let a=0,o=Hc.length;a<o;a++){let h=Hc[a];h.instanceId=r,h.object=this,e.push(h)}Hc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var io=class extends mr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new un(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},N0=new V,O0=new V,F0=new Un,bf=new Po,Vc=new _s,Jf=class extends xi{constructor(t=new Rn,e=new io){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)N0.fromBufferAttribute(e,s-1),O0.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=N0.distanceTo(O0);t.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vc.copy(n.boundingSphere),Vc.applyMatrix4(s),Vc.radius+=r,t.ray.intersectsSphere(Vc)===!1)return;F0.copy(s).invert(),bf.copy(t.ray).applyMatrix4(F0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=new V,u=new V,d=new V,g=new V,m=this.isLineSegments?2:1,y=n.index,f=n.attributes.position;if(y!==null){let x=Math.max(0,a.start),A=Math.min(y.count,a.start+a.count);for(let M=x,P=A-1;M<P;M+=m){let C=y.getX(M),T=y.getX(M+1);if(c.fromBufferAttribute(f,C),u.fromBufferAttribute(f,T),bf.distanceSqToSegment(c,u,g,d)>h)continue;g.applyMatrix4(this.matrixWorld);let q=t.ray.origin.distanceTo(g);q<t.near||q>t.far||e.push({distance:q,point:d.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let x=Math.max(0,a.start),A=Math.min(f.count,a.start+a.count);for(let M=x,P=A-1;M<P;M+=m){if(c.fromBufferAttribute(f,M),u.fromBufferAttribute(f,M+1),bf.distanceSqToSegment(c,u,g,d)>h)continue;g.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(g);T<t.near||T>t.far||e.push({distance:T,point:d.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},B0=new V,z0=new V,Lo=class extends Jf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)B0.fromBufferAttribute(e,s),z0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+B0.distanceTo(z0);t.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var es=class extends Rs{constructor(t,e,n,s,r,a,o,h,c){super(t,e,n,s,r,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,h=r-1,c;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let u=n[s],g=n[s+1]-u,m=(a-u)/g;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=e||(a.isVector2?new ge:new V);return h.copy(o).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],a=[],o=new V,h=new Un;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),g=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),g<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Ri(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(h.makeRotationAxis(o,y))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ri(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],m*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Pl=class extends Hs{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(t,e){let n=e||new ge,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),g=h-this.aX,m=c-this.aY;h=g*u-m*d+this.aX,c=g*d+m*u+this.aY}return n.set(h,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jf=class extends Pl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ed(){let i=0,t=0,e=0,n=0;function s(r,a,o,h){i=r,t=o,e=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,c){s(a,o,c*(o-r),c*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,c,u,d){let g=(a-r)/c-(o-r)/(c+u)+(o-a)/u,m=(o-a)/u-(h-a)/(u+d)+(h-o)/d;g*=u,m*=u,s(a,o,g,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Gc=new V,Sf=new Ed,Ef=new Ed,wf=new Ed,Io=class extends Hs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Gc.subVectors(s[0],s[1]).add(s[0]),c=Gc);let d=s[o%r],g=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Gc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Gc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(g),m),f=Math.pow(g.distanceToSquared(u),m);v<1e-4&&(v=1),y<1e-4&&(y=v),f<1e-4&&(f=v),Sf.initNonuniformCatmullRom(c.x,d.x,g.x,u.x,y,v,f),Ef.initNonuniformCatmullRom(c.y,d.y,g.y,u.y,y,v,f),wf.initNonuniformCatmullRom(c.z,d.z,g.z,u.z,y,v,f)}else this.curveType==="catmullrom"&&(Sf.initCatmullRom(c.x,d.x,g.x,u.x,this.tension),Ef.initCatmullRom(c.y,d.y,g.y,u.y,this.tension),wf.initCatmullRom(c.z,d.z,g.z,u.z,this.tension));return n.set(Sf.calc(h),Ef.calc(h),wf.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function k0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,h=i*o;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*o+r*i+e}function I2(i,t){let e=1-i;return e*e*t}function D2(i,t){return 2*(1-i)*i*t}function U2(i,t){return i*i*t}function Ml(i,t,e,n){return I2(i,t)+D2(i,e)+U2(i,n)}function N2(i,t){let e=1-i;return e*e*e*t}function O2(i,t){let e=1-i;return 3*e*e*i*t}function F2(i,t){return 3*(1-i)*i*i*t}function B2(i,t){return i*i*i*t}function bl(i,t,e,n,s){return N2(i,t)+O2(i,e)+F2(i,n)+B2(i,s)}var yh=class extends Hs{constructor(t=new ge,e=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ge){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bl(t,s.x,r.x,a.x,o.x),bl(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kf=class extends Hs{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(bl(t,s.x,r.x,a.x,o.x),bl(t,s.y,r.y,a.y,o.y),bl(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_h=class extends Hs{constructor(t=new ge,e=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ge){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ge){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qf=class extends Hs{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vh=class extends Hs{constructor(t=new ge,e=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ge){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ml(t,s.x,r.x,a.x),Ml(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mh=class extends Hs{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ml(t,s.x,r.x,a.x),Ml(t,s.y,r.y,a.y),Ml(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends Hs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ge){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(k0(o,h.x,c.x,u.x,d.x),k0(o,h.y,c.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ge().fromArray(s))}return this}},Sh=Object.freeze({__proto__:null,ArcCurve:jf,CatmullRomCurve3:Io,CubicBezierCurve:yh,CubicBezierCurve3:Kf,EllipseCurve:Pl,LineCurve:_h,LineCurve3:Qf,QuadraticBezierCurve:vh,QuadraticBezierCurve3:Mh,SplineCurve:bh}),td=class extends Hs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),c=h===0?0:1-a/h;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(o);for(let c=0;c<h.length;c++){let u=h[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Sh[s.type]().fromJSON(s))}return this}},Eh=class extends td{constructor(t){super(),this.type="Path",this.currentPoint=new ge,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _h(this.currentPoint.clone(),new ge(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vh(this.currentPoint.clone(),new ge(t,e),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new yh(this.currentPoint.clone(),new ge(t,e),new ge(n,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new bh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+o,e+h,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,h){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,h),this}absellipse(t,e,n,s,r,a,o,h){let c=new Pl(t,e,n,s,r,a,o,h);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var wh=class i extends Rn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],h=[],c=new V,u=new ge;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let d=0,g=3;d<=e;d++,g+=3){let m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[g]/t+1)/2,u.y=(a[g+1]/t+1)/2,h.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gi=class i extends Rn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],g=[],m=[],y=0,v=[],f=n/2,x=0;A(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(g,3)),this.setAttribute("uv",new Qe(m,2));function A(){let P=new V,C=new V,T=0,I=(e-t)/n;for(let q=0;q<=r;q++){let R=[],E=q/r,ot=E*(e-t)+t;for(let dt=0;dt<=s;dt++){let Ot=dt/s,J=Ot*h+o,lt=Math.sin(J),vt=Math.cos(J);C.x=ot*lt,C.y=-E*n+f,C.z=ot*vt,d.push(C.x,C.y,C.z),P.set(lt,I,vt).normalize(),g.push(P.x,P.y,P.z),m.push(Ot,1-E),R.push(y++)}v.push(R)}for(let q=0;q<s;q++)for(let R=0;R<r;R++){let E=v[R][q],ot=v[R+1][q],dt=v[R+1][q+1],Ot=v[R][q+1];u.push(E,ot,Ot),u.push(ot,dt,Ot),T+=6}c.addGroup(x,T,0),x+=T}function M(P){let C=y,T=new ge,I=new V,q=0,R=P===!0?t:e,E=P===!0?1:-1;for(let dt=1;dt<=s;dt++)d.push(0,f*E,0),g.push(0,E,0),m.push(.5,.5),y++;let ot=y;for(let dt=0;dt<=s;dt++){let J=dt/s*h+o,lt=Math.cos(J),vt=Math.sin(J);I.x=R*vt,I.y=f*E,I.z=R*lt,d.push(I.x,I.y,I.z),g.push(0,E,0),T.x=lt*.5+.5,T.y=vt*.5*E+.5,m.push(T.x,T.y),y++}for(let dt=0;dt<s;dt++){let Ot=C+dt,J=ot+dt;P===!0?u.push(J,J+1,Ot):u.push(J+1,J,Ot),q+=3}c.addGroup(x,q,P===!0?1:2),x+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},so=class i extends Gi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ed=class i extends Rn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(A){let M=new V,P=new V,C=new V;for(let T=0;T<e.length;T+=3)m(e[T+0],M),m(e[T+1],P),m(e[T+2],C),h(M,P,C,A)}function h(A,M,P,C){let T=C+1,I=[];for(let q=0;q<=T;q++){I[q]=[];let R=A.clone().lerp(P,q/T),E=M.clone().lerp(P,q/T),ot=T-q;for(let dt=0;dt<=ot;dt++)dt===0&&q===T?I[q][dt]=R:I[q][dt]=R.clone().lerp(E,dt/ot)}for(let q=0;q<T;q++)for(let R=0;R<2*(T-q)-1;R++){let E=Math.floor(R/2);R%2===0?(g(I[q][E+1]),g(I[q+1][E]),g(I[q][E])):(g(I[q][E+1]),g(I[q+1][E+1]),g(I[q+1][E]))}}function c(A){let M=new V;for(let P=0;P<r.length;P+=3)M.x=r[P+0],M.y=r[P+1],M.z=r[P+2],M.normalize().multiplyScalar(A),r[P+0]=M.x,r[P+1]=M.y,r[P+2]=M.z}function u(){let A=new V;for(let M=0;M<r.length;M+=3){A.x=r[M+0],A.y=r[M+1],A.z=r[M+2];let P=f(A)/2/Math.PI+.5,C=x(A)/Math.PI+.5;a.push(P,1-C)}y(),d()}function d(){for(let A=0;A<a.length;A+=6){let M=a[A+0],P=a[A+2],C=a[A+4],T=Math.max(M,P,C),I=Math.min(M,P,C);T>.9&&I<.1&&(M<.2&&(a[A+0]+=1),P<.2&&(a[A+2]+=1),C<.2&&(a[A+4]+=1))}}function g(A){r.push(A.x,A.y,A.z)}function m(A,M){let P=A*3;M.x=t[P+0],M.y=t[P+1],M.z=t[P+2]}function y(){let A=new V,M=new V,P=new V,C=new V,T=new ge,I=new ge,q=new ge;for(let R=0,E=0;R<r.length;R+=9,E+=6){A.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),P.set(r[R+6],r[R+7],r[R+8]),T.set(a[E+0],a[E+1]),I.set(a[E+2],a[E+3]),q.set(a[E+4],a[E+5]),C.copy(A).add(M).add(P).divideScalar(3);let ot=f(C);v(T,E+0,A,ot),v(I,E+2,M,ot),v(q,E+4,P,ot)}}function v(A,M,P,C){C<0&&A.x===1&&(a[M]=A.x-1),P.x===0&&P.z===0&&(a[M]=C/2/Math.PI+.5)}function f(A){return Math.atan2(A.z,-A.x)}function x(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ur=class extends Eh{constructor(t){super(t),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Eh().fromJSON(s))}return this}},z2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=mg(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,c,u,d,g,m;if(n&&(r=W2(i,t,r,e)),i.length>80*e){o=c=i[0],h=u=i[1];for(let y=e;y<s;y+=e)d=i[y],g=i[y+1],d<o&&(o=d),g<h&&(h=g),d>c&&(c=d),g>u&&(u=g);m=Math.max(c-o,u-h),m=m!==0?32767/m:0}return Ll(r,a,e,o,h,m,0),a}};function mg(i,t,e,n,s){let r,a;if(s===eS(i,t,e,n)>0)for(r=t;r<e;r+=n)a=H0(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=H0(r,i[r],i[r+1],a);return a&&Xh(a,a.next)&&(Dl(a),a=a.next),a}function Do(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xh(e,e.next)||gi(e.prev,e,e.next)===0)){if(Dl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ll(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Z2(i,n,s,r);let o=i,h,c;for(;i.prev!==i.next;){if(h=i.prev,c=i.next,r?H2(i,n,s,r):k2(i)){t.push(h.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Dl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=V2(Do(i),t,e),Ll(i,t,e,n,s,r,2)):a===2&&G2(i,t,e,n,s,r):Ll(Do(i),t,e,n,s,r,1);break}}}function k2(i){let t=i.prev,e=i,n=i.next;if(gi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,h=e.y,c=n.y,u=s<r?s<a?s:a:r<a?r:a,d=o<h?o<c?o:c:h<c?h:c,g=s>r?s>a?s:a:r>a?r:a,m=o>h?o>c?o:c:h>c?h:c,y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=g&&y.y>=d&&y.y<=m&&Aa(s,o,r,h,a,c,y.x,y.y)&&gi(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function H2(i,t,e,n){let s=i.prev,r=i,a=i.next;if(gi(s,r,a)>=0)return!1;let o=s.x,h=r.x,c=a.x,u=s.y,d=r.y,g=a.y,m=o<h?o<c?o:c:h<c?h:c,y=u<d?u<g?u:g:d<g?d:g,v=o>h?o>c?o:c:h>c?h:c,f=u>d?u>g?u:g:d>g?d:g,x=nd(m,y,t,e,n),A=nd(v,f,t,e,n),M=i.prevZ,P=i.nextZ;for(;M&&M.z>=x&&P&&P.z<=A;){if(M.x>=m&&M.x<=v&&M.y>=y&&M.y<=f&&M!==s&&M!==a&&Aa(o,u,h,d,c,g,M.x,M.y)&&gi(M.prev,M,M.next)>=0||(M=M.prevZ,P.x>=m&&P.x<=v&&P.y>=y&&P.y<=f&&P!==s&&P!==a&&Aa(o,u,h,d,c,g,P.x,P.y)&&gi(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;M&&M.z>=x;){if(M.x>=m&&M.x<=v&&M.y>=y&&M.y<=f&&M!==s&&M!==a&&Aa(o,u,h,d,c,g,M.x,M.y)&&gi(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;P&&P.z<=A;){if(P.x>=m&&P.x<=v&&P.y>=y&&P.y<=f&&P!==s&&P!==a&&Aa(o,u,h,d,c,g,P.x,P.y)&&gi(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function V2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Xh(s,r)&&gg(s,n,n.next,r)&&Il(s,r)&&Il(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Dl(n),Dl(n.next),n=i=r),n=n.next}while(n!==i);return Do(n)}function G2(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&K2(a,o)){let h=xg(a,o);a=Do(a,a.next),h=Do(h,h.next),Ll(a,t,e,n,s,r,0),Ll(h,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function W2(i,t,e,n){let s=[],r,a,o,h,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,h=r<a-1?t[r+1]*n:i.length,c=mg(i,o,h,n,!1),c===c.next&&(c.steiner=!0),s.push(j2(c));for(s.sort(X2),r=0;r<s.length;r++)e=q2(s[r],e);return e}function X2(i,t){return i.x-t.x}function q2(i,t){let e=Y2(i,t);if(!e)return t;let n=xg(e,i);return Do(n,n.next),Do(e,e.next)}function Y2(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let g=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=r&&g>n&&(n=g,s=e.x<e.next.x?e:e.next,g===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,h=s.x,c=s.y,u=1/0,d;e=s;do r>=e.x&&e.x>=h&&r!==e.x&&Aa(a<c?r:n,a,h,c,a<c?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),Il(e,i)&&(d<u||d===u&&(e.x>s.x||e.x===s.x&&$2(s,e)))&&(s=e,u=d)),e=e.next;while(e!==o);return s}function $2(i,t){return gi(i.prev,i,t.prev)<0&&gi(t.next,i,i.next)<0}function Z2(i,t,e,n){let s=i;do s.z===0&&(s.z=nd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,J2(s)}function J2(i){let t,e,n,s,r,a,o,h,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(h=c;o>0||h>0&&n;)o!==0&&(h===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function nd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function j2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Aa(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function K2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Q2(i,t)&&(Il(i,t)&&Il(t,i)&&tS(i,t)&&(gi(i.prev,i,t.prev)||gi(i,t.prev,t))||Xh(i,t)&&gi(i.prev,i,i.next)>0&&gi(t.prev,t,t.next)>0)}function gi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xh(i,t){return i.x===t.x&&i.y===t.y}function gg(i,t,e,n){let s=Xc(gi(i,t,e)),r=Xc(gi(i,t,n)),a=Xc(gi(e,n,i)),o=Xc(gi(e,n,t));return!!(s!==r&&a!==o||s===0&&Wc(i,e,t)||r===0&&Wc(i,n,t)||a===0&&Wc(e,i,n)||o===0&&Wc(e,t,n))}function Wc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xc(i){return i>0?1:i<0?-1:0}function Q2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&gg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Il(i,t){return gi(i.prev,i,i.next)<0?gi(i,t,i.next)>=0&&gi(i,i.prev,t)>=0:gi(i,t,i.prev)<0||gi(i,i.next,t)<0}function tS(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function xg(i,t){let e=new id(i.i,i.x,i.y),n=new id(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function H0(i,t,e,n){let s=new id(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Dl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function id(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function eS(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];V0(t),G0(n,t);let a=t.length;e.forEach(V0);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,G0(n,e[h]);let o=z2.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};function V0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function G0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ul=class i extends Rn{constructor(t=new Ur([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,h=t.length;o<h;o++){let c=t[o];a(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){let h=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,f=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:nS,M,P=!1,C,T,I,q;x&&(M=x.getSpacedPoints(u),P=!0,g=!1,C=x.computeFrenetFrames(u,!1),T=new V,I=new V,q=new V),g||(f=0,m=0,y=0,v=0);let R=o.extractPoints(c),E=R.shape,ot=R.holes;if(!Ks.isClockWise(E)){E=E.reverse();for(let tt=0,Se=ot.length;tt<Se;tt++){let ee=ot[tt];Ks.isClockWise(ee)&&(ot[tt]=ee.reverse())}}let Ot=Ks.triangulateShape(E,ot),J=E;for(let tt=0,Se=ot.length;tt<Se;tt++){let ee=ot[tt];E=E.concat(ee)}function lt(tt,Se,ee){return Se||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(Se,ee)}let vt=E.length,Kt=Ot.length;function Ut(tt,Se,ee){let bt,ne,ze,Le=tt.x-Se.x,O=tt.y-Se.y,D=ee.x-tt.x,pt=ee.y-tt.y,me=Le*Le+O*O,xe=Le*pt-O*D;if(Math.abs(xe)>Number.EPSILON){let fe=Math.sqrt(me),qe=Math.sqrt(D*D+pt*pt),Re=Se.x-O/fe,re=Se.y+Le/fe,ke=ee.x-pt/qe,ln=ee.y+D/qe,he=((ke-Re)*pt-(ln-re)*D)/(Le*pt-O*D);bt=Re+Le*he-tt.x,ne=re+O*he-tt.y;let gn=bt*bt+ne*ne;if(gn<=2)return new ge(bt,ne);ze=Math.sqrt(gn/2)}else{let fe=!1;Le>Number.EPSILON?D>Number.EPSILON&&(fe=!0):Le<-Number.EPSILON?D<-Number.EPSILON&&(fe=!0):Math.sign(O)===Math.sign(pt)&&(fe=!0),fe?(bt=-O,ne=Le,ze=Math.sqrt(me)):(bt=Le,ne=O,ze=Math.sqrt(me/2))}return new ge(bt/ze,ne/ze)}let Vt=[];for(let tt=0,Se=J.length,ee=Se-1,bt=tt+1;tt<Se;tt++,ee++,bt++)ee===Se&&(ee=0),bt===Se&&(bt=0),Vt[tt]=Ut(J[tt],J[ee],J[bt]);let Ft=[],jt,Me=Vt.concat();for(let tt=0,Se=ot.length;tt<Se;tt++){let ee=ot[tt];jt=[];for(let bt=0,ne=ee.length,ze=ne-1,Le=bt+1;bt<ne;bt++,ze++,Le++)ze===ne&&(ze=0),Le===ne&&(Le=0),jt[bt]=Ut(ee[bt],ee[ze],ee[Le]);Ft.push(jt),Me=Me.concat(jt)}for(let tt=0;tt<f;tt++){let Se=tt/f,ee=m*Math.cos(Se*Math.PI/2),bt=y*Math.sin(Se*Math.PI/2)+v;for(let ne=0,ze=J.length;ne<ze;ne++){let Le=lt(J[ne],Vt[ne],bt);Te(Le.x,Le.y,-ee)}for(let ne=0,ze=ot.length;ne<ze;ne++){let Le=ot[ne];jt=Ft[ne];for(let O=0,D=Le.length;O<D;O++){let pt=lt(Le[O],jt[O],bt);Te(pt.x,pt.y,-ee)}}}let Ct=y+v;for(let tt=0;tt<vt;tt++){let Se=g?lt(E[tt],Me[tt],Ct):E[tt];P?(I.copy(C.normals[0]).multiplyScalar(Se.x),T.copy(C.binormals[0]).multiplyScalar(Se.y),q.copy(M[0]).add(I).add(T),Te(q.x,q.y,q.z)):Te(Se.x,Se.y,0)}for(let tt=1;tt<=u;tt++)for(let Se=0;Se<vt;Se++){let ee=g?lt(E[Se],Me[Se],Ct):E[Se];P?(I.copy(C.normals[tt]).multiplyScalar(ee.x),T.copy(C.binormals[tt]).multiplyScalar(ee.y),q.copy(M[tt]).add(I).add(T),Te(q.x,q.y,q.z)):Te(ee.x,ee.y,d/u*tt)}for(let tt=f-1;tt>=0;tt--){let Se=tt/f,ee=m*Math.cos(Se*Math.PI/2),bt=y*Math.sin(Se*Math.PI/2)+v;for(let ne=0,ze=J.length;ne<ze;ne++){let Le=lt(J[ne],Vt[ne],bt);Te(Le.x,Le.y,d+ee)}for(let ne=0,ze=ot.length;ne<ze;ne++){let Le=ot[ne];jt=Ft[ne];for(let O=0,D=Le.length;O<D;O++){let pt=lt(Le[O],jt[O],bt);P?Te(pt.x,pt.y+M[u-1].y,M[u-1].x+ee):Te(pt.x,pt.y,d+ee)}}}oe(),ue();function oe(){let tt=s.length/3;if(g){let Se=0,ee=vt*Se;for(let bt=0;bt<Kt;bt++){let ne=Ot[bt];Ve(ne[2]+ee,ne[1]+ee,ne[0]+ee)}Se=u+f*2,ee=vt*Se;for(let bt=0;bt<Kt;bt++){let ne=Ot[bt];Ve(ne[0]+ee,ne[1]+ee,ne[2]+ee)}}else{for(let Se=0;Se<Kt;Se++){let ee=Ot[Se];Ve(ee[2],ee[1],ee[0])}for(let Se=0;Se<Kt;Se++){let ee=Ot[Se];Ve(ee[0]+vt*u,ee[1]+vt*u,ee[2]+vt*u)}}n.addGroup(tt,s.length/3-tt,0)}function ue(){let tt=s.length/3,Se=0;be(J,Se),Se+=J.length;for(let ee=0,bt=ot.length;ee<bt;ee++){let ne=ot[ee];be(ne,Se),Se+=ne.length}n.addGroup(tt,s.length/3-tt,1)}function be(tt,Se){let ee=tt.length;for(;--ee>=0;){let bt=ee,ne=ee-1;ne<0&&(ne=tt.length-1);for(let ze=0,Le=u+f*2;ze<Le;ze++){let O=vt*ze,D=vt*(ze+1),pt=Se+bt+O,me=Se+ne+O,xe=Se+ne+D,fe=Se+bt+D;je(pt,me,xe,fe)}}}function Te(tt,Se,ee){h.push(tt),h.push(Se),h.push(ee)}function Ve(tt,Se,ee){Pe(tt),Pe(Se),Pe(ee);let bt=s.length/3,ne=A.generateTopUV(n,s,bt-3,bt-2,bt-1);Ye(ne[0]),Ye(ne[1]),Ye(ne[2])}function je(tt,Se,ee,bt){Pe(tt),Pe(Se),Pe(bt),Pe(Se),Pe(ee),Pe(bt);let ne=s.length/3,ze=A.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);Ye(ze[0]),Ye(ze[1]),Ye(ze[3]),Ye(ze[1]),Ye(ze[2]),Ye(ze[3])}function Pe(tt){s.push(h[tt*3+0]),s.push(h[tt*3+1]),s.push(h[tt*3+2])}function Ye(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return iS(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Sh[s.type]().fromJSON(s)),new i(n,t.options)}},nS={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],h=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new ge(r,a),new ge(o,h),new ge(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],h=t[e*3+2],c=t[n*3],u=t[n*3+1],d=t[n*3+2],g=t[s*3],m=t[s*3+1],y=t[s*3+2],v=t[r*3],f=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ge(a,1-h),new ge(c,1-d),new ge(g,1-y),new ge(v,1-x)]:[new ge(o,1-h),new ge(u,1-d),new ge(m,1-y),new ge(f,1-x)]}};function iS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Th=class i extends ed{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ah=class i extends Rn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],h=[],c=[],u=[],d=t,g=(e-t)/s,m=new V,y=new ge;for(let v=0;v<=s;v++){for(let f=0;f<=n;f++){let x=r+f/n*a;m.x=d*Math.cos(x),m.y=d*Math.sin(x),h.push(m.x,m.y,m.z),c.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,u.push(y.x,y.y)}d+=g}for(let v=0;v<s;v++){let f=v*(n+1);for(let x=0;x<n;x++){let A=x+f,M=A,P=A+n+1,C=A+n+2,T=A+1;o.push(M,P,T),o.push(P,C,T)}}this.setIndex(o),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Nl=class i extends Rn{constructor(t=new Ur([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,h=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,h,u),o+=h,h=0;this.setIndex(n),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2));function c(u){let d=s.length/3,g=u.extractPoints(e),m=g.shape,y=g.holes;Ks.isClockWise(m)===!1&&(m=m.reverse());for(let f=0,x=y.length;f<x;f++){let A=y[f];Ks.isClockWise(A)===!0&&(y[f]=A.reverse())}let v=Ks.triangulateShape(m,y);for(let f=0,x=y.length;f<x;f++){let A=y[f];m=m.concat(A)}for(let f=0,x=m.length;f<x;f++){let A=m[f];s.push(A.x,A.y,0),r.push(0,0,1),a.push(A.x,A.y)}for(let f=0,x=v.length;f<x;f++){let A=v[f],M=A[0]+d,P=A[1]+d,C=A[2]+d;n.push(M,P,C),h+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return sS(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function sS(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Wi=class i extends Rn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,u=[],d=new V,g=new V,m=[],y=[],v=[],f=[];for(let x=0;x<=n;x++){let A=[],M=x/n,P=0;x===0&&a===0?P=.5/e:x===n&&h===Math.PI&&(P=-.5/e);for(let C=0;C<=e;C++){let T=C/e;d.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),d.y=t*Math.cos(a+M*o),d.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),y.push(d.x,d.y,d.z),g.copy(d).normalize(),v.push(g.x,g.y,g.z),f.push(T+P,1-M),A.push(c++)}u.push(A)}for(let x=0;x<n;x++)for(let A=0;A<e;A++){let M=u[x][A+1],P=u[x][A],C=u[x+1][A],T=u[x+1][A+1];(x!==0||a>0)&&m.push(M,P,T),(x!==n-1||h<Math.PI)&&m.push(P,C,T)}this.setIndex(m),this.setAttribute("position",new Qe(y,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Na=class i extends Rn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],h=[],c=[],u=new V,d=new V,g=new V;for(let m=0;m<=n;m++)for(let y=0;y<=s;y++){let v=y/s*r,f=m/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(v),d.y=(t+e*Math.cos(f))*Math.sin(v),d.z=e*Math.sin(f),o.push(d.x,d.y,d.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),c.push(y/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let y=1;y<=s;y++){let v=(s+1)*m+y-1,f=(s+1)*(m-1)+y-1,x=(s+1)*(m-1)+y,A=(s+1)*m+y;a.push(v,f,A),a.push(f,x,A)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Rh=class i extends Rn{constructor(t=new Mh(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,h=new V,c=new ge,u=new V,d=[],g=[],m=[],y=[];v(),this.setIndex(y),this.setAttribute("position",new Qe(d,3)),this.setAttribute("normal",new Qe(g,3)),this.setAttribute("uv",new Qe(m,2));function v(){for(let M=0;M<e;M++)f(M);f(r===!1?e:0),A(),x()}function f(M){u=t.getPointAt(M/e,u);let P=a.normals[M],C=a.binormals[M];for(let T=0;T<=s;T++){let I=T/s*Math.PI*2,q=Math.sin(I),R=-Math.cos(I);h.x=R*P.x+q*C.x,h.y=R*P.y+q*C.y,h.z=R*P.z+q*C.z,h.normalize(),g.push(h.x,h.y,h.z),o.x=u.x+n*h.x,o.y=u.y+n*h.y,o.z=u.z+n*h.z,d.push(o.x,o.y,o.z)}}function x(){for(let M=1;M<=e;M++)for(let P=1;P<=s;P++){let C=(s+1)*(M-1)+(P-1),T=(s+1)*M+(P-1),I=(s+1)*M+P,q=(s+1)*(M-1)+P;y.push(C,T,q),y.push(T,I,q)}}function A(){for(let M=0;M<=e;M++)for(let P=0;P<=s;P++)c.x=M/e,c.y=P/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Sh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ch=class extends Rn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let a=t.attributes.position,o=t.index,h=t.groups;h.length===0&&(h=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=h.length;c<u;++c){let d=h[c],g=d.start,m=d.count;for(let y=g,v=g+m;y<v;y+=3)for(let f=0;f<3;f++){let x=o.getX(y+f),A=o.getX(y+(f+1)%3);s.fromBufferAttribute(a,x),r.fromBufferAttribute(a,A),W0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,h=a.count/3;o<h;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,d),W0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Qe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function W0(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Ph=class extends mr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new un(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Lh=class extends mr{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new un(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ih=class extends mr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function qc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Oa=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sd=class extends Oa{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wm,endingEnd:Wm}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xm:r=t,o=2*e-n;break;case qm:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Xm:a=t,h=2*n-e;break;case qm:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,u=this._offsetPrev,d=this._offsetNext,g=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),v=y*y,f=v*y,x=-g*f+2*g*v-g*y,A=(1+g)*f+(-1.5-2*g)*v+(-.5+g)*y+1,M=(-1-m)*f+(1.5+m)*v+.5*y,P=m*f-m*v;for(let C=0;C!==o;++C)r[C]=x*a[u+C]+A*a[c+C]+M*a[h+C]+P*a[d+C];return r}},rd=class extends Oa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,u=(n-e)/(s-e),d=1-u;for(let g=0;g!==o;++g)r[g]=a[c+g]*d+a[h+g]*u;return r}},od=class extends Oa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},er=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qc(e,this.TimeBufferType),this.values=qc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qc(t.times,Array),values:qc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new od(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zc:e=this.InterpolantFactoryMethodDiscrete;break;case Jc:e=this.InterpolantFactoryMethodLinear;break;case Ku:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zc;case this.InterpolantFactoryMethodLinear:return Jc;case this.InterpolantFactoryMethodSmooth:return Ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&rS(s))for(let o=0,h=s.length;o!==h;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ku,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)h=!0;else{let d=o*n,g=d-n,m=d+n;for(let y=0;y!==n;++y){let v=e[d+y];if(v!==e[g+y]||v!==e[m+y]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let d=o*n,g=a*n;for(let m=0;m!==n;++m)e[g+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,h=a*n,c=0;c!==n;++c)e[h+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};er.prototype.TimeBufferType=Float32Array;er.prototype.ValueBufferType=Float32Array;er.prototype.DefaultInterpolation=Jc;var Uo=class extends er{};Uo.prototype.ValueTypeName="bool";Uo.prototype.ValueBufferType=Array;Uo.prototype.DefaultInterpolation=Zc;Uo.prototype.InterpolantFactoryMethodLinear=void 0;Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends er{};ad.prototype.ValueTypeName="color";var ld=class extends er{};ld.prototype.ValueTypeName="number";var cd=class extends Oa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)ys.slerpFlat(r,0,a,c-o,a,c,h);return r}},Ol=class extends er{InterpolantFactoryMethodLinear(t){return new cd(this.times,this.values,this.getValueSize(),t)}};Ol.prototype.ValueTypeName="quaternion";Ol.prototype.DefaultInterpolation=Jc;Ol.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends er{};No.prototype.ValueTypeName="string";No.prototype.ValueBufferType=Array;No.prototype.DefaultInterpolation=Zc;No.prototype.InterpolantFactoryMethodLinear=void 0;No.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends er{};hd.prototype.ValueTypeName="vector";var ud=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,g=c.length;d<g;d+=2){let m=c[d],y=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null}}},oS=new ud,fd=class{constructor(t){this.manager=t!==void 0?t:oS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dh=class extends xi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new un(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Uh=class extends Dh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new un(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Tf=new Un,X0=new V,q0=new V,dd=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Al,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;X0.setFromMatrixPosition(t.matrixWorld),e.position.copy(X0),q0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(q0),e.updateMatrixWorld(),Tf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var pd=class extends dd{constructor(){super(new uh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nh=class extends Dh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.shadow=new pd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oh=class extends Rn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var wd="\\[\\]\\.:\\/",aS=new RegExp("["+wd+"]","g"),Td="[^"+wd+"]",lS="[^"+wd.replace("\\.","")+"]",cS=/((?:WC+[\/:])*)/.source.replace("WC",Td),hS=/(WCOD+)?/.source.replace("WCOD",lS),uS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Td),fS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Td),dS=new RegExp("^"+cS+hS+uS+fS+"$"),pS=["material","materials","bones","map"],md=class{constructor(t,e,n){let s=n||ci.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ci=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(aS,"")}static parseTrackName(t){let e=dS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ci.Composite=md;ci.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ci.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ci.prototype.GetterByBindingType=[ci.prototype._getValue_direct,ci.prototype._getValue_array,ci.prototype._getValue_arrayElement,ci.prototype._getValue_toArray];ci.prototype.SetterByBindingTypeAndVersioning=[[ci.prototype._setValue_direct,ci.prototype._setValue_direct_setNeedsUpdate,ci.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_array,ci.prototype._setValue_array_setNeedsUpdate,ci.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_arrayElement,ci.prototype._setValue_arrayElement_setNeedsUpdate,ci.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ci.prototype._setValue_fromArray,ci.prototype._setValue_fromArray_setNeedsUpdate,ci.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GS=new Float32Array(1);var Oo=class extends gh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Fh=class{constructor(t,e,n=0,s=1/0){this.ray=new Po(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return gd(t,this,n,e),n.sort(Y0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)gd(t[s],this,n,e);return n.sort(Y0),n}};function Y0(i,t){return i.distance-t.distance}function gd(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)gd(s[r],t,e,!0)}}var vs=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ri(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var $0=new V,Yc=new V,Bh=class{constructor(t=new V,e=new V){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){$0.subVectors(t,this.start),Yc.subVectors(this.end,this.start);let n=Yc.dot(Yc),r=Yc.dot($0)/n;return e&&(r=Ri(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var yg={type:"change"},Ad={type:"start"},_g={type:"end"},qh=new Po,vg=new Zs,mS=Math.cos(70*Vh.DEG2RAD),Yh=class extends pr{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Fo.ROTATE,MIDDLE:Fo.DOLLY,RIGHT:Fo.PAN},this.touches={ONE:Bo.ROTATE,TWO:Bo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(K){K.addEventListener("keydown",fe),this._domElementKeyEvents=K},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",fe),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(yg),n.update(),r=s.NONE},this.update=(function(){let K=new V,Bt=new ys().setFromUnitVectors(t.up,new V(0,1,0)),ve=Bt.clone().invert(),nt=new V,mt=new ys,Jt=new V,de=2*Math.PI;return function(ct=null){let G=n.object.position;K.copy(G).sub(n.target),K.applyQuaternion(Bt),o.setFromVector3(K),n.autoRotate&&r===s.NONE&&ot(R(ct)),n.enableDamping?(o.theta+=h.theta*n.dampingFactor,o.phi+=h.phi*n.dampingFactor):(o.theta+=h.theta,o.phi+=h.phi);let Tt=n.minAzimuthAngle,$t=n.maxAzimuthAngle;isFinite(Tt)&&isFinite($t)&&(Tt<-Math.PI?Tt+=de:Tt>Math.PI&&(Tt-=de),$t<-Math.PI?$t+=de:$t>Math.PI&&($t-=de),Tt<=$t?o.theta=Math.max(Tt,Math.min($t,o.theta)):o.theta=o.theta>(Tt+$t)/2?Math.max(Tt,o.theta):Math.min($t,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&T||n.object.isOrthographicCamera?o.radius=Vt(o.radius):o.radius=Vt(o.radius*c),K.setFromSpherical(o),K.applyQuaternion(ve),G.copy(n.target).add(K),n.object.lookAt(n.target),n.enableDamping===!0?(h.theta*=1-n.dampingFactor,h.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(h.set(0,0,0),u.set(0,0,0));let ie=!1;if(n.zoomToCursor&&T){let le=null;if(n.object.isPerspectiveCamera){let De=K.length();le=Vt(De*c);let te=De-le;n.object.position.addScaledVector(P,te),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let De=new V(C.x,C.y,0);De.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),ie=!0;let te=new V(C.x,C.y,0);te.unproject(n.object),n.object.position.sub(te).add(De),n.object.updateMatrixWorld(),le=K.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;le!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(le).add(n.object.position):(qh.origin.copy(n.object.position),qh.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(qh.direction))<mS?t.lookAt(n.target):(vg.setFromNormalAndCoplanarPoint(n.object.up,n.target),qh.intersectPlane(vg,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),ie=!0);return c=1,T=!1,ie||nt.distanceToSquared(n.object.position)>a||8*(1-mt.dot(n.object.quaternion))>a||Jt.distanceToSquared(n.target)>0?(n.dispatchEvent(yg),nt.copy(n.object.position),mt.copy(n.object.quaternion),Jt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",re),n.domElement.removeEventListener("pointerdown",Le),n.domElement.removeEventListener("pointercancel",D),n.domElement.removeEventListener("lostpointercapture",D),n.domElement.removeEventListener("wheel",xe),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",D),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",fe),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new vs,h=new vs,c=1,u=new V,d=new ge,g=new ge,m=new ge,y=new ge,v=new ge,f=new ge,x=new ge,A=new ge,M=new ge,P=new V,C=new ge,T=!1,I=[],q={};function R(K){return K!==null?2*Math.PI/60*n.autoRotateSpeed*K:2*Math.PI/60/60*n.autoRotateSpeed}function E(K){let Bt=Math.abs(K)/(100*Math.max(1,window.devicePixelRatio||1));return Math.pow(.95,n.zoomSpeed*Bt)}function ot(K){h.theta-=K}function dt(K){h.phi-=K}let Ot=(function(){let K=new V;return function(ve,nt){K.setFromMatrixColumn(nt,0),K.multiplyScalar(-ve),u.add(K)}})(),J=(function(){let K=new V;return function(ve,nt){n.screenSpacePanning===!0?K.setFromMatrixColumn(nt,1):(K.setFromMatrixColumn(nt,0),K.crossVectors(n.object.up,K)),K.multiplyScalar(ve),u.add(K)}})(),lt=(function(){let K=new V;return function(ve,nt){let mt=n.domElement;if(n.object.isPerspectiveCamera){let Jt=n.object.position;K.copy(Jt).sub(n.target);let de=K.length();de*=Math.tan(n.object.fov/2*Math.PI/180),Ot(2*ve*de/mt.clientHeight,n.object.matrix),J(2*nt*de/mt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(Ot(ve*(n.object.right-n.object.left)/n.object.zoom/mt.clientWidth,n.object.matrix),J(nt*(n.object.top-n.object.bottom)/n.object.zoom/mt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function vt(K){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Kt(K){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=K:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Ut(K,Bt){if(!n.zoomToCursor)return;T=!0;let ve=n.domElement.getBoundingClientRect(),nt=K-ve.left,mt=Bt-ve.top,Jt=ve.width,de=ve.height;C.x=nt/Jt*2-1,C.y=-(mt/de)*2+1,P.set(C.x,C.y,1).unproject(n.object).sub(n.object.position).normalize()}function Vt(K){return Math.max(n.minDistance,Math.min(n.maxDistance,K))}function Ft(K){d.set(K.clientX,K.clientY)}function jt(K){Ut(K.clientX,K.clientY),x.set(K.clientX,K.clientY)}function Me(K){y.set(K.clientX,K.clientY)}function Ct(K){g.set(K.clientX,K.clientY),m.subVectors(g,d).multiplyScalar(n.rotateSpeed);let Bt=n.domElement;ot(2*Math.PI*m.x/Bt.clientHeight),dt(2*Math.PI*m.y/Bt.clientHeight),d.copy(g),n.update()}function oe(K){A.set(K.clientX,K.clientY),M.subVectors(A,x),M.y>0?vt(E(M.y)):M.y<0&&Kt(E(M.y)),x.copy(A),n.update()}function ue(K){v.set(K.clientX,K.clientY),f.subVectors(v,y).multiplyScalar(n.panSpeed),lt(f.x,f.y),y.copy(v),n.update()}function be(K){Ut(K.clientX,K.clientY),K.deltaY<0?Kt(E(K.deltaY)):K.deltaY>0&&vt(E(K.deltaY)),n.update()}function Te(K){let Bt=!1;switch(K.code){case n.keys.UP:K.ctrlKey||K.metaKey||K.shiftKey?dt(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):lt(0,n.keyPanSpeed),Bt=!0;break;case n.keys.BOTTOM:K.ctrlKey||K.metaKey||K.shiftKey?dt(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):lt(0,-n.keyPanSpeed),Bt=!0;break;case n.keys.LEFT:K.ctrlKey||K.metaKey||K.shiftKey?ot(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):lt(n.keyPanSpeed,0),Bt=!0;break;case n.keys.RIGHT:K.ctrlKey||K.metaKey||K.shiftKey?ot(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):lt(-n.keyPanSpeed,0),Bt=!0;break}Bt&&(K.preventDefault(),n.update())}function Ve(K){if(I.length===1)d.set(K.pageX,K.pageY);else{let Bt=gn(K),ve=.5*(K.pageX+Bt.x),nt=.5*(K.pageY+Bt.y);d.set(ve,nt)}}function je(K){if(I.length===1)y.set(K.pageX,K.pageY);else{let Bt=gn(K),ve=.5*(K.pageX+Bt.x),nt=.5*(K.pageY+Bt.y);y.set(ve,nt)}}function Pe(K){let Bt=gn(K),ve=K.pageX-Bt.x,nt=K.pageY-Bt.y,mt=Math.sqrt(ve*ve+nt*nt);x.set(0,mt)}function Ye(K){n.enableZoom&&Pe(K),n.enablePan&&je(K)}function tt(K){n.enableZoom&&Pe(K),n.enableRotate&&Ve(K)}function Se(K){if(I.length==1)g.set(K.pageX,K.pageY);else{let ve=gn(K),nt=.5*(K.pageX+ve.x),mt=.5*(K.pageY+ve.y);g.set(nt,mt)}m.subVectors(g,d).multiplyScalar(n.rotateSpeed);let Bt=n.domElement;ot(2*Math.PI*m.x/Bt.clientHeight),dt(2*Math.PI*m.y/Bt.clientHeight),d.copy(g)}function ee(K){if(I.length===1)v.set(K.pageX,K.pageY);else{let Bt=gn(K),ve=.5*(K.pageX+Bt.x),nt=.5*(K.pageY+Bt.y);v.set(ve,nt)}f.subVectors(v,y).multiplyScalar(n.panSpeed),lt(f.x,f.y),y.copy(v)}function bt(K){let Bt=gn(K),ve=K.pageX-Bt.x,nt=K.pageY-Bt.y,mt=Math.sqrt(ve*ve+nt*nt);if(A.set(0,mt),mt<1||x.y<1){x.copy(A);return}M.set(0,Math.pow(A.y/x.y,n.zoomSpeed)),vt(M.y),x.copy(A);let Jt=(K.pageX+Bt.x)*.5,de=(K.pageY+Bt.y)*.5;Ut(Jt,de)}function ne(K){n.enableZoom&&bt(K),n.enablePan&&ee(K)}function ze(K){n.enableZoom&&bt(K),n.enableRotate&&Se(K)}function Le(K){n.enabled!==!1&&(I.length===0&&(n.domElement.setPointerCapture(K.pointerId),n.domElement.addEventListener("pointermove",O),n.domElement.addEventListener("pointerup",D)),ke(K),K.pointerType==="touch"?qe(K):pt(K))}function O(K){n.enabled!==!1&&(K.pointerType==="touch"?Re(K):me(K))}function D(K){if(!I.includes(K.pointerId))return;ln(K),I.length===0&&((!n.domElement.hasPointerCapture||n.domElement.hasPointerCapture(K.pointerId))&&n.domElement.releasePointerCapture(K.pointerId),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",D)),n.dispatchEvent(_g),r=s.NONE;let Bt=q[I[0]];Bt&&qe({pointerId:I[0],pageX:Bt.x,pageY:Bt.y})}function pt(K){let Bt;switch(K.button){case 0:Bt=n.mouseButtons.LEFT;break;case 1:Bt=n.mouseButtons.MIDDLE;break;case 2:Bt=n.mouseButtons.RIGHT;break;default:Bt=-1}switch(Bt){case Fo.DOLLY:if(n.enableZoom===!1)return;jt(K),r=s.DOLLY;break;case Fo.ROTATE:if(K.ctrlKey||K.metaKey||K.shiftKey){if(n.enablePan===!1)return;Me(K),r=s.PAN}else{if(n.enableRotate===!1)return;Ft(K),r=s.ROTATE}break;case Fo.PAN:if(K.ctrlKey||K.metaKey||K.shiftKey){if(n.enableRotate===!1)return;Ft(K),r=s.ROTATE}else{if(n.enablePan===!1)return;Me(K),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ad)}function me(K){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Ct(K);break;case s.DOLLY:if(n.enableZoom===!1)return;oe(K);break;case s.PAN:if(n.enablePan===!1)return;ue(K);break}}function xe(K){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(K.preventDefault(),n.dispatchEvent(Ad),be(K),n.dispatchEvent(_g))}function fe(K){n.enabled===!1||n.enablePan===!1||Te(K)}function qe(K){switch(he(K),I.length){case 1:switch(n.touches.ONE){case Bo.ROTATE:if(n.enableRotate===!1)return;Ve(K),r=s.TOUCH_ROTATE;break;case Bo.PAN:if(n.enablePan===!1)return;je(K),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Bo.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ye(K),r=s.TOUCH_DOLLY_PAN;break;case Bo.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;tt(K),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ad)}function Re(K){switch(he(K),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Se(K),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;ee(K),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ne(K),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ze(K),n.update();break;default:r=s.NONE}}function re(K){n.enabled!==!1&&K.preventDefault()}function ke(K){I.push(K.pointerId)}function ln(K){delete q[K.pointerId];for(let Bt=0;Bt<I.length;Bt++)if(I[Bt]==K.pointerId){I.splice(Bt,1);return}}function he(K){let Bt=q[K.pointerId];Bt===void 0&&(Bt=new ge,q[K.pointerId]=Bt),Bt.set(K.pageX,K.pageY)}function gn(K){let Bt=K.pointerId===I[0]?I[1]:I[0];return q[Bt]}n.domElement.addEventListener("contextmenu",re),n.domElement.addEventListener("pointerdown",Le),n.domElement.addEventListener("pointercancel",D),n.domElement.addEventListener("lostpointercapture",D),n.domElement.addEventListener("wheel",xe,{passive:!1}),this.update()}};function Mg(i,t,e){let n=new Yh(i,t),s=n.update.bind(n),r=new Set,a=null,o=()=>{a?.gesture||(a&&(a.gesture=!0),n.dispatchEvent({type:"gesturestart"}))};n.stopMotion=()=>{let c=i.position.clone(),u=n.target.clone(),d=n.enableDamping;n.enableDamping=!1,s(),i.position.copy(c),n.target.copy(u),n.enableDamping=d,s()},t.addEventListener("pointerdown",c=>{r.size||(a={id:c.pointerId,x:c.clientX,y:c.clientY,time:c.timeStamp,primary:c.button===0,tolerance:c.pointerType==="mouse"?5:8,label:c.target.closest?.(".maplabel button"),moved:!1,multiple:!1}),r.add(c.pointerId),t.setPointerCapture(c.pointerId),a&&r.size>1&&(a.multiple=!0,o())}),t.addEventListener("pointermove",c=>{a&&a.id===c.pointerId&&Math.hypot(c.clientX-a.x,c.clientY-a.y)>=a.tolerance&&(a.moved=!0,o())}),t.addEventListener("pointerup",c=>{let u=r.has(c.pointerId)&&r.size===1&&a&&a.id===c.pointerId&&a.primary&&!a.multiple&&!a.moved&&c.timeStamp-a.time<550&&Math.hypot(c.clientX-a.x,c.clientY-a.y)<a.tolerance,d=a?.label;r.delete(c.pointerId),r.size||(a=null),u&&(d?d.click():e(c))});let h=c=>{r.delete(c.pointerId)&&(a=null)};return t.addEventListener("pointercancel",h),t.addEventListener("lostpointercapture",h),t.addEventListener("wheel",o,{passive:!0,capture:!0}),t.addEventListener("click",c=>{(c.detail>0||c.pointerType)&&c.target.closest?.(".maplabel button")&&(c.preventDefault(),c.stopPropagation())},!0),n}var gS=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(6*i-15)+10)),Rd=new V;function bg(i,t,{now:e=()=>performance.now(),reducedMotion:n=!1}={}){let s=null,r=()=>{s=null};function a(h,c=1200,u=null,d=0){if(r(),t.stopMotion?.(),s={from:i.position.clone(),targetFrom:t.target.clone(),pos:h.pos.clone(),target:h.target.clone(),start:e(),duration:n?0:c,onDone:u,arrivalDelay:n?0:d,orbit:!!h.orbit},s.orbit){s.fromOrbit=new vs().setFromVector3(s.from.clone().sub(s.targetFrom)),s.toOrbit=new vs().setFromVector3(s.pos.clone().sub(s.target));let g=s.toOrbit.theta-s.fromOrbit.theta;s.toOrbit.theta=s.fromOrbit.theta+Math.atan2(Math.sin(g),Math.cos(g))}s.duration||o(s.start)}function o(h){if(!s)return!1;let c=s,u=c.duration?Math.max(0,Math.min(1,(h-c.start)/c.duration)):1,d=gS(u);if(t.target.lerpVectors(c.targetFrom,c.target,d),c.orbit){let g=c.fromOrbit,m=c.toOrbit,y=(v,f)=>v+(f-v)*d;i.position.copy(new V().setFromSpherical(new vs(y(g.radius,m.radius),y(g.phi,m.phi),y(g.theta,m.theta)))).add(t.target)}else{if(c.hop===void 0){c.offFrom=new vs().setFromVector3(c.from.clone().sub(c.targetFrom)),c.offTo=new vs().setFromVector3(c.pos.clone().sub(c.target));let v=c.offTo.theta-c.offFrom.theta;c.offTo.theta=c.offFrom.theta+Math.atan2(Math.sin(v),Math.cos(v));let f=c.offFrom.radius+c.offTo.radius||1;c.hop=Math.min(.45,c.targetFrom.distanceTo(c.target)/f*.5)}let g=c.offFrom,m=c.offTo,y=(v,f)=>v+(f-v)*d;Rd.setFromSpherical(new vs(y(g.radius,m.radius)*(1+c.hop*Math.sin(d*Math.PI)),y(g.phi,m.phi),y(g.theta,m.theta))),u===1&&Rd.copy(c.pos).sub(c.target),i.position.copy(t.target).add(Rd)}return u===1&&h>=c.start+c.duration+c.arrivalDelay&&(s=null,c.onDone?.()),!0}return{move:a,update:o,cancel:r,get active(){return!!s},get destination(){return s}}}function Sg(i,t,{width:e,depth:n,heightAt:s,cellSize:r=20,clearance:a=8,isCut:o=()=>!1,automatic:h=()=>!1}){let c=t.update.bind(t),u=new V,d=new V,g=new V,m=new Map,y=t.domElement,v=(C,T)=>Math.abs(C)<=e/2&&Math.abs(T)<=n/2,f=(C,T,I)=>Math.max(T,Math.min(I,C));t.minDistance=10,t.maxDistance=12500,t.minPolarAngle=Math.PI/180,t.maxPolarAngle=Math.PI*.482,t.screenSpacePanning=!1,t.zoomToCursor=!0;function x(C,T){if(T.y>=-1e-5)return null;let I=0,q=t.maxDistance;for(let[dt,Ot]of[["x",e],["z",n]])if(Math.abs(T[dt])<1e-8){if(Math.abs(C[dt])>Ot/2)return null}else{let J=(-Ot/2-C[dt])/T[dt],lt=(Ot/2-C[dt])/T[dt];I=Math.max(I,Math.min(J,lt)),q=Math.min(q,Math.max(J,lt))}if(q<=I)return null;let R=dt=>C.y+T.y*dt-s(C.x+T.x*dt,C.z+T.z*dt);if(R(I)<=0)return null;let E=Math.max(1,Math.ceil((q-I)*Math.hypot(T.x,T.z)/(r/2))),ot=I;for(let dt=1;dt<=E;dt++){let Ot=I+(q-I)*dt/E;if(R(Ot)<=0){for(let J=0;J<14;J++){let lt=(ot+Ot)/2;R(lt)>0?ot=lt:Ot=lt}return C.clone().addScaledVector(T,(ot+Ot)/2)}ot=Ot}return null}function A(C=!0){let T=t.target,I=i.position,q=f(T.x,-e/2,e/2)-T.x,R=f(T.z,-n/2,n/2)-T.z;if(T.x+=q,T.z+=R,I.x+=q,I.z+=R,C&&Math.abs(T.y-s(T.x,T.z))>.03){u.copy(T).sub(I).normalize();let ot=x(I,u);ot&&ot.distanceTo(I)>=t.minDistance&&T.copy(ot),T.y=s(T.x,T.z)}g.copy(I).sub(T);let E=g.length();(E<t.minDistance||E>t.maxDistance)&&(E<1e-8&&g.set(0,1,0),I.copy(T).add(g.setLength(f(E,t.minDistance,t.maxDistance)))),v(I.x,I.z)&&!o(I.x,I.z)&&(I.y=Math.max(I.y,s(I.x,I.z)+a)),i.lookAt(T),i.updateMatrixWorld()}t.update=(...C)=>{d.copy(i.position);let T=c(...C);return A(!h()),T||d.distanceToSquared(i.position)>1e-10};function M(C,T){let I=y.getBoundingClientRect();i.updateMatrixWorld(),u.set((C-I.left)/I.width*2-1,1-(T-I.top)/I.height*2,1).unproject(i).sub(i.position).normalize(),t.zoomToCursor=!!x(i.position,u)}y.addEventListener("wheel",C=>M(C.clientX,C.clientY),{capture:!0,passive:!0});for(let C of["pointerdown","pointermove"])y.addEventListener(C,T=>{if(C==="pointerdown"&&T.pointerType==="mouse"&&T.button===1&&M(T.clientX,T.clientY),T.pointerType==="touch"&&!(C==="pointermove"&&!m.has(T.pointerId))&&(m.set(T.pointerId,{x:T.clientX,y:T.clientY}),m.size===2)){let[I,q]=[...m.values()];M((I.x+q.x)/2,(I.y+q.y)/2)}},{capture:!0,passive:!0});for(let C of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(C,T=>m.delete(T.pointerId),!0);function P({base:C,scale:T=1,heading:I,polar:q}={}){C||A();let R=(C?.target||t.target).clone();g.copy(C?.pos||i.position).sub(R);let E=new vs().setFromVector3(g);return E.radius=f(E.radius*T,t.minDistance,t.maxDistance),I!==void 0&&(E.theta=-I),q!==void 0&&(E.phi=f(q,t.minPolarAngle,t.maxPolarAngle)),{target:R,pos:new V().setFromSpherical(E).add(R),orbit:!0}}return{pose:P,constrain:A,groundPoint:x}}var zo=class extends xi{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ge(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},za=new V,Eg=new Un,wg=new Un,Tg=new V,Ag=new V,$h=class{constructor(t={}){let e=this,n,s,r,a,o={objects:new WeakMap},h=t.element!==void 0?t.element:document.createElement("div");h.style.overflow="hidden",this.domElement=h,this.getSize=function(){return{width:n,height:s}},this.render=function(m,y){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Eg.copy(y.matrixWorldInverse),wg.multiplyMatrices(y.projectionMatrix,Eg),c(m,m,y),g(m)},this.setSize=function(m,y){n=m,s=y,r=n/2,a=s/2,h.style.width=m+"px",h.style.height=y+"px"};function c(m,y,v){if(m.isCSS2DObject){za.setFromMatrixPosition(m.matrixWorld),za.applyMatrix4(wg);let f=m.visible===!0&&za.z>=-1&&za.z<=1&&m.layers.test(v.layers)===!0;if(m.element.style.display=f===!0?"":"none",f===!0){m.onBeforeRender(e,y,v);let A=m.element;A.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(za.x*r+r)+"px,"+(-za.y*a+a)+"px)",A.parentNode!==h&&h.appendChild(A),m.onAfterRender(e,y,v)}let x={distanceToCameraSquared:u(v,m)};o.objects.set(m,x)}for(let f=0,x=m.children.length;f<x;f++)c(m.children[f],y,v)}function u(m,y){return Tg.setFromMatrixPosition(m.matrixWorld),Ag.setFromMatrixPosition(y.matrixWorld),Tg.distanceToSquared(Ag)}function d(m){let y=[];return m.traverse(function(v){v.isCSS2DObject&&y.push(v)}),y}function g(m){let y=d(m).sort(function(f,x){if(f.renderOrder!==x.renderOrder)return x.renderOrder-f.renderOrder;let A=o.objects.get(f).distanceToCameraSquared,M=o.objects.get(x).distanceToCameraSquared;return A-M}),v=y.length;for(let f=0,x=y.length;f<x;f++)y[f].element.style.zIndex=v-f}}};function Rg(){let i=document.querySelector("#gesture-tour"),t=document.querySelector("#tour-open"),e=document.querySelector("#tour-skip"),n=[...i.querySelectorAll(".tour-step")],s=[...i.querySelectorAll(".tour-progress i")],r=matchMedia("(prefers-reduced-motion:reduce)"),a=[],o;function h(){a.forEach(clearTimeout),a=[],cancelAnimationFrame(o)}function c(g){n.forEach((m,y)=>{m.classList.toggle("active",y===g),m.setAttribute("aria-hidden",String(y!==g)),s[y].classList.toggle("active",y===g)})}function u(){h(),i.classList.remove("show"),i.contains(document.activeElement)&&t.focus({preventScroll:!0}),a.push(setTimeout(()=>{i.hidden=!0},r.matches?0:600))}function d(){h(),i.classList.remove("show"),n.forEach(g=>g.classList.remove("active")),i.hidden=!1,i.offsetWidth,c(0),o=requestAnimationFrame(()=>i.classList.add("show")),a.push(setTimeout(()=>c(1),3800)),a.push(setTimeout(()=>c(2),6500)),a.push(setTimeout(u,9300))}return t.addEventListener("click",d),e.addEventListener("click",u),document.addEventListener("keydown",g=>{g.key==="Escape"&&!i.hidden&&u()}),document.addEventListener("pointerdown",g=>{!i.hidden&&g.target instanceof Element&&!g.target.closest("#gesture-tour,#tour-open")&&u()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&u()}),{start:d,stop:u}}var Cg=new Qi,Zh=new V,ka=class extends Oh{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Qe(t,3)),this.setAttribute("uv",new Qe(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Oo(e,6,1);return this.setAttribute("instanceStart",new tr(n,3,0)),this.setAttribute("instanceEnd",new tr(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Oo(e,6,1);return this.setAttribute("instanceColorStart",new tr(n,3,0)),this.setAttribute("instanceColorEnd",new tr(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Ch(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Cg.setFromBufferAttribute(e),this.boundingBox.union(Cg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zh)),Zh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ge(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};cs.line={uniforms:Gh.merge([Ae.common,Ae.fog,Ae.line]),vertexShader:`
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
		`};var ro=class extends Qs{constructor(t){super({type:"LineMaterial",uniforms:Gh.clone(cs.line.uniforms),vertexShader:cs.line.vertexShader,fragmentShader:cs.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var Pg=new V,Lg=new V,Xi=new Bn,qi=new Bn,gr=new Bn,Cd=new V,Pd=new Un,Yi=new Bh,Ig=new V,Jh=new Qi,jh=new _s,xr=new Bn,yr,ko;function Dg(i,t,e){return xr.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),xr.multiplyScalar(1/xr.w),xr.x=ko/e.width,xr.y=ko/e.height,xr.applyMatrix4(i.projectionMatrixInverse),xr.multiplyScalar(1/xr.w),Math.abs(Math.max(xr.x,xr.y))}function xS(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,h=a;o<h;o++){Yi.start.fromBufferAttribute(s,o),Yi.end.fromBufferAttribute(r,o),Yi.applyMatrix4(e);let c=new V,u=new V;yr.distanceSqToSegment(Yi.start,Yi.end,u,c),u.distanceTo(c)<ko*.5&&t.push({point:u,pointOnLine:c,distance:yr.origin.distanceTo(u),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function yS(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,h=o.attributes.instanceStart,c=o.attributes.instanceEnd,u=Math.min(o.instanceCount,h.count),d=-t.near;yr.at(1,gr),gr.w=1,gr.applyMatrix4(t.matrixWorldInverse),gr.applyMatrix4(n),gr.multiplyScalar(1/gr.w),gr.x*=r.x/2,gr.y*=r.y/2,gr.z=0,Cd.copy(gr),Pd.multiplyMatrices(t.matrixWorldInverse,a);for(let g=0,m=u;g<m;g++){if(Xi.fromBufferAttribute(h,g),qi.fromBufferAttribute(c,g),Xi.w=1,qi.w=1,Xi.applyMatrix4(Pd),qi.applyMatrix4(Pd),Xi.z>d&&qi.z>d)continue;if(Xi.z>d){let M=Xi.z-qi.z,P=(Xi.z-d)/M;Xi.lerp(qi,P)}else if(qi.z>d){let M=qi.z-Xi.z,P=(qi.z-d)/M;qi.lerp(Xi,P)}Xi.applyMatrix4(n),qi.applyMatrix4(n),Xi.multiplyScalar(1/Xi.w),qi.multiplyScalar(1/qi.w),Xi.x*=r.x/2,Xi.y*=r.y/2,qi.x*=r.x/2,qi.y*=r.y/2,Yi.start.copy(Xi),Yi.start.z=0,Yi.end.copy(qi),Yi.end.z=0;let v=Yi.closestPointToPointParameter(Cd,!0);Yi.at(v,Ig);let f=Vh.lerp(Xi.z,qi.z,v),x=f>=-1&&f<=1,A=Cd.distanceTo(Ig)<ko*.5;if(x&&A){Yi.start.fromBufferAttribute(h,g),Yi.end.fromBufferAttribute(c,g),Yi.start.applyMatrix4(a),Yi.end.applyMatrix4(a);let M=new V,P=new V;yr.distanceSqToSegment(Yi.start,Yi.end,P,M),e.push({point:P,pointOnLine:M,distance:yr.origin.distanceTo(P),object:i,face:null,faceIndex:g,uv:null,uv1:null})}}}var Kh=class extends Je{constructor(t=new ka,e=new ro({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,h=e.count;a<h;a++,o+=2)Pg.fromBufferAttribute(e,a),Lg.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Pg.distanceTo(Lg);let r=new Oo(s,2,1);return t.setAttribute("instanceDistanceStart",new tr(r,1,0)),t.setAttribute("instanceDistanceEnd",new tr(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;yr=t.ray;let a=this.matrixWorld,o=this.geometry,h=this.material;ko=h.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),jh.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=ko*.5;else{let d=Math.max(s.near,jh.distanceToPoint(yr.origin));c=Dg(s,d,h.resolution)}if(jh.radius+=c,yr.intersectsSphere(jh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Jh.copy(o.boundingBox).applyMatrix4(a);let u;if(n)u=ko*.5;else{let d=Math.max(s.near,Jh.distanceToPoint(yr.origin));u=Dg(s,d,h.resolution)}Jh.expandByScalar(u),yr.intersectsBox(Jh)!==!1&&(n?xS(this,e):yS(this,s,e))}};var Ha=class extends ka{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Qh=class extends Kh{constructor(t=new Ha,e=new ro({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function oo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,h=new Rn,c=0;for(let u=0;u<i.length;++u){let d=i[u],g=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),g++}if(g!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,m,u),c+=m}}if(e){let u=0,d=[];for(let g=0;g<i.length;++g){let m=i[g].index;for(let y=0;y<m.count;++y)d.push(m.getX(y)+u);u+=i[g].attributes.position.count}h.setIndex(d)}for(let u in r){let d=Ug(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;h.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[u]=[];for(let g=0;g<d;++g){let m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][g]);let y=Ug(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;h.morphAttributes[u].push(y)}}return h}function Ug(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let a=new t(r),o=0;for(let c=0;c<i.length;++c)a.set(i[c].array,o),o+=i[c].array.length;let h=new Yn(a,e,n);return s!==void 0&&(h.gpuType=s),h}function Ng(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),h={},c={},u=[],d=["getX","getY","getZ","getW"],g=["setX","setY","setZ","setW"];for(let A=0,M=o.length;A<M;A++){let P=o[A],C=i.attributes[P];h[P]=new Yn(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let T=i.morphAttributes[P];T&&(c[P]=new Yn(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized))}let m=t*.5,y=Math.log10(1/t),v=Math.pow(10,y),f=m*v;for(let A=0;A<r;A++){let M=n?n.getX(A):A,P="";for(let C=0,T=o.length;C<T;C++){let I=o[C],q=i.getAttribute(I),R=q.itemSize;for(let E=0;E<R;E++)P+=`${~~(q[d[E]](M)*v+f)},`}if(P in e)u.push(e[P]);else{for(let C=0,T=o.length;C<T;C++){let I=o[C],q=i.getAttribute(I),R=i.morphAttributes[I],E=q.itemSize,ot=h[I],dt=c[I];for(let Ot=0;Ot<E;Ot++){let J=d[Ot],lt=g[Ot];if(ot[lt](a,q[J](M)),R)for(let vt=0,Kt=R.length;vt<Kt;vt++)dt[vt][lt](a,R[vt][J](M))}}e[P]=a,u.push(a),a++}}let x=i.clone();for(let A in i.attributes){let M=h[A];if(x.setAttribute(A,new Yn(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),A in c)for(let P=0;P<c[A].length;P++){let C=c[A][P];x.morphAttributes[A][P]=new Yn(C.array.slice(0,a*C.itemSize),C.itemSize,C.normalized)}}return x.setIndex(u),x}var Ld=new V(-.4,.85,.35).normalize();function tu(i,t,e=0,n=0,s=0){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.translate(e,n,s),r.computeVertexNormals();let a=new un(t),o=r.attributes.normal,h=new Float32Array(o.count*3);for(let c=0;c<o.count;c++){let u=.62+.38*Math.max(0,o.getX(c)*Ld.x+o.getY(c)*Ld.y+o.getZ(c)*Ld.z);h[c*3]=a.r*u,h[c*3+1]=a.g*u,h[c*3+2]=a.b*u}return r.deleteAttribute("normal"),r.setAttribute("color",new Yn(h,3)),r}var ei=(i,t,e,n,s,r,a)=>tu(new Mi(i,t,e),n,s,r,a),Og="#e2862b",_S="#f0c8a0",vS="#3b4a63",MS="#7c5b3c",Fg="#f3e6c4",Ho="#466266",zg="#943f2d",kg="#eee8d8",Bg="#2e6fd0",bS="#7a4fc9",Id="#26282a";function SS(i){let t=new An;t.add(new Je(oo([ei(.3,.36,.19,Og,0,.64,0),ei(.22,.27,.1,MS,0,.66,.14),ei(.08,.33,.1,"#d27a22",-.195,.625,0),ei(.08,.33,.1,"#d27a22",.195,.625,0),tu(new Wi(.115,8,6),_S,0,.91,0),tu(new Gi(.17,.17,.025,10),Fg,0,.975,0),tu(new Gi(.09,.11,.08,10),Fg,0,1.02,0)]),i));let e=s=>{let r=new Je(ei(.11,.44,.13,vS,0,-.22,0),i);return r.position.set(s,.46,0),t.add(r),r},n=[e(-.075),e(.075)];return{group:t,px:34,real:1.65,base:[Og,1,1],box:[-.32,-1.12,.32,.22],swing(s){n[0].rotation.x=s*.55,n[1].rotation.x=-s*.55}}}function ES(i){let t=new An;return t.add(new Je(oo([ei(.34,.27,1,Bg,0,.195,0),ei(.352,.1,.8,Ho,0,.255,.04),ei(.3,.11,.02,Ho,0,.25,-.505),ei(.26,.09,.02,Ho,0,.26,.505),ei(.351,.025,.98,"#f7f5ee",0,.13,0),ei(.28,.03,.86,"#d9e6f7",0,.345,.02),ei(.36,.1,.14,Id,0,.06,-.32),ei(.36,.1,.14,Id,0,.06,.32),ei(.05,.03,.01,"#ffe9a8",-.11,.12,-.505),ei(.05,.03,.01,"#ffe9a8",.11,.12,-.505)]),i)),{group:t,px:64,real:11,base:[Bg,1.05,1.55],pitch:!0,box:[-.55,-.5,.55,.28]}}function wS(i){let t=new An;return t.add(new Je(oo([ei(.3,.3,.8,kg,0,.21,0),ei(.312,.12,.7,Ho,0,.25,0),ei(.26,.1,.012,Ho,0,.25,-.405),ei(.26,.1,.012,Ho,0,.25,.405),ei(.32,.05,.84,zg,0,.385,0),ei(.24,.06,.6,Id,0,.03,0)]),i)),{group:t,px:64,real:13,base:[bS,.95,1.3],pitch:!0,box:[-.5,-.55,.5,.28]}}function TS(i){let t=new An;return t.add(new Je(oo([ei(.12,.07,.2,"#3e514c",0,-.035,0),ei(.035,.24,.035,"#594937",0,-.19,0),ei(.44,.38,.38,zg,0,-.5,0),ei(.452,.14,.392,Ho,0,-.46,0),ei(.36,.04,.32,kg,0,-.29,0)]),i)),{group:t,px:76,real:3.8,box:[-.3,-.12,.3,.72]}}function Hg(i){let t=new An;t.visible=!1,t.renderOrder=1e6,i.add(t);let e=new hs({vertexColors:!0,transparent:!0,fog:!1,toneMapped:!1}),n=new hs({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),s=(f,x,A)=>{let M=new un(x),P=f.attributes.position.count,C=new Float32Array(P*4);for(let T=0;T<P;T++)C.set([M.r,M.g,M.b,A],T*4);return f.deleteAttribute("uv"),f.deleteAttribute("normal"),f.setAttribute("color",new Yn(C,4)),f},r=([f,x,A])=>new Je(oo([s(new wh(.34,24),f,.32),s(new Ah(.34,.42,24),"#ffffff",.92)]).rotateX(-Math.PI/2).scale(x,1,A).translate(0,.005,0),n),a={walk:SS(e),bus:ES(e),funicular:wS(e),cable:TS(e)};for(let f of Object.values(a))f.group.rotation.order="YXZ",f.group.visible=!1,t.add(f.group),f.base&&f.group.add(r(f.base));let o=-1,h=f=>{let x=f.info.render.frame;x!==o&&(o=x,f.state.buffers.depth.setMask(!0),f.clearDepth())};t.traverse(f=>{f.isGroup?f.renderOrder=1e6:f.isMesh&&(f.onBeforeRender=h,f.renderOrder=f.material===e?1:0)});let c=null,u=0,d=null,g=0,m=0,y=0,v=new V;return{get visible(){return t.visible},get mode(){return c},show(f,x){f!==c&&(c&&(a[c].group.visible=!1),c=f,a[c].group.visible=!0,t.visible=!0,u=x)},hide(){c&&(a[c].group.visible=!1),t.visible=!1,c=null,d=null,m=0},update(f,x,A,M,P,C,T){if(!c)return;let I=a[c],q=Math.min(1,(P-u)/320),R=q<1?.35+.65*(1+2.2*(q-1)**3+1.2*(q-1)**2):1,E=Math.max(I.real,I.px/T);if(y=E*T,t.position.copy(f),t.scale.setScalar(E*R),x!==null)if(d===null)d=x;else{let ot=Math.atan2(Math.sin(x-d),Math.cos(x-d));d+=ot*Math.min(1,C*10)}m+=((M?1:0)-m)*Math.min(1,C*8),M&&(g+=C*Math.PI*2*2.3),I.group.rotation.set(I.pitch?Math.max(-.5,Math.min(.5,A)):0,-(d??0),c==="cable"?Math.sin(P/320)*.05*m:0),I.swing?.(Math.sin(g)*m)},screenBox(f,x,A){if(!t.visible||!c||(v.copy(t.position).project(f),v.z<-1||v.z>1))return null;let M=(v.x+1)/2*x,P=(1-v.y)/2*A,C=a[c].box,T=y;return[M+C[0]*T,P+C[1]*T,M+C[2]*T,P+C[3]*T]}}}var Vg={walk:{name:"\u6B65\u884C",color:"#e2862b"},funicular:{name:"\u7F06\u8F66",color:"#7a4fc9"},cable:{name:"\u7D22\u9053",color:"#7a4fc9"},bus:{name:"\u666F\u4EA4\u8F66",color:"#2e6fd0"}},Dd={walk:1,funicular:1.3,cable:1.6,bus:2.5},AS={walk:1,funicular:1.3,cable:1.6,bus:2.4},RS='<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-7.5L14 16v5M8 12l2-4.5 3-.5 2.5 3.5L18 11M10.5 7.8 9 13"/></svg>',CS='<svg viewBox="0 0 24 24"><path d="M3 5.5 21 3M12 4.3V8M6.5 8h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16.5v-7A1.5 1.5 0 0 1 6.5 8zM5 12.5h14"/></svg>',PS='<svg viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="15" rx="2.5"/><path d="M4.5 11h15M8 18.5V21M16 18.5V21"/><circle cx="8.5" cy="15" r=".9"/><circle cx="15.5" cy="15" r=".9"/></svg>',Ud='<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',Gg='<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',LS='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',Va=i=>i>=1e3?`${(i/1e3).toFixed(1)} \u516C\u91CC`:`${Math.round(i/10)*10} \u7C73`;function tn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Wg(i){let{routes:t,world:e,camera:n,controls:s,hAt:r,realH:a=nt=>nt,fly:o,pose:h,cancelFlight:c,openPanel:u,closeSheetsForRoute:d,onFrame:g,isMobile:m,visibleRect:y}=i,v=document.querySelector("#route-list"),f=document.querySelector("#route-detail"),x=document.querySelector("#route-hud"),A=x.querySelector(".rh-stops"),M=x.querySelector(".rh-bar i"),P=new An;P.renderOrder=5,e.add(P);let C=[],T=null,I=[],q=[],R=null,E=null,ot=-1,dt=null,Ot=()=>{clearTimeout(dt),dt=null};function J(nt){let mt=nt.pts,Jt=[],de=nt.mode==="cable"?22:2.6,Zt=r(...mt[0])+de,ct=r(...mt.at(-1))+de,G=0,Tt=[];for(let ie=1;ie<mt.length;ie++){let le=Math.hypot(mt[ie][0]-mt[ie-1][0],mt[ie][1]-mt[ie-1][1]);Tt.push(le),G+=le}let $t=0;for(let ie=0;ie<mt.length;ie++)if(ie>0){let[le,De]=mt[ie-1],[te,Ie]=mt[ie],He=Tt[ie-1],Fe=Math.max(1,Math.ceil(He/6));for(let sn=1;sn<=Fe;sn++){let mn=sn/Fe,dn=le+(te-le)*mn,Cn=De+(Ie-De)*mn,Tn=$t+He*mn,Gn=r(dn,Cn)+2.6,ui=nt.mode==="cable"?Math.max(Gn+12,Zt+(ct-Zt)*(Tn/G)):Gn;Jt.push(new V(dn,ui,Cn))}$t+=He}else Jt.push(new V(mt[0][0],nt.mode==="cable"?Zt:r(...mt[0])+2.6,mt[0][1]));return Jt}function lt(nt,mt,Jt,de={}){let Zt=new Ha;Zt.setPositions(nt.flatMap(Tt=>[Tt.x,Tt.y,Tt.z]));let ct=new ro({color:mt,linewidth:Jt,transparent:!0,opacity:de.opacity??1,depthTest:de.depthTest??!0,depthWrite:!1,dashed:!!de.dashed,dashSize:9,gapSize:7});ct.resolution.set(innerWidth,innerHeight),C.push(ct);let G=new Qh(Zt,ct);return de.dashed&&G.computeLineDistances(),G.renderOrder=de.order??5,G.frustumCulled=!1,P.add(G),G}addEventListener("resize",()=>{for(let nt of C)nt.resolution.set(innerWidth,innerHeight)});function vt(nt){Kt();let mt=[];nt.legs.forEach((Zt,ct)=>Zt.parts.forEach(G=>{let Tt=Vg[G.mode].color,$t=G.mode!=="walk",ie=G.segments||[{pts:G.pts,estimated:!1}];for(let le of ie){let De=J({...G,pts:le.pts}),te=le.estimated,Ie={dashed:$t||te};lt(De,Tt,4,{...Ie,depthTest:!1,opacity:.38,order:4}),lt(De,"#ffffff",8.5,{...Ie,order:5}),lt(De,Tt,5,{...Ie,opacity:te?.75:1,order:6});for(let He of De)mt.push({p:He,mode:G.mode,leg:ct})}}));let Jt=new Map;nt.stops.forEach((Zt,ct)=>{Jt.has(Zt.place)||Jt.set(Zt.place,{s:Zt,idx:[]}),Jt.get(Zt.place).idx.push(ct)});let de=nt.stops.length-1;for(let{s:Zt,idx:ct}of Jt.values()){let G=tn("div","maplabel route-stop"+(ct.includes(0)?" start":ct.includes(de)?" end":"")),Tt=tn("button"),$t=tn("span","rs-name",Zt.n);Tt.type="button",Tt.title=Zt.n,Tt.tabIndex=-1,Tt.append(tn("span","rs-num"+(ct.length>1?" multi":""),ct.map(De=>De+1).join("\xB7")),$t),Tt.onclick=()=>Pe(ct[0]);let ie=tn("i");G.append(Tt,ie);let le=new zo(G);le.center.set(.5,1),le.position.set(Zt.x,r(Zt.x,Zt.z)+9,Zt.z),P.add(le);for(let De of ct)I[De]=G;q.push({box:G,b:Tt,name:$t,stem:ie,label:le,lift:0,rank:ct.includes(0)||ct.includes(de)?1:2+ct[0]/100})}Ut="",R=ue(nt,mt),document.body.classList.add("route-on")}function Kt(){for(let nt of[...P.children])P.remove(nt),nt.isLine2&&(nt.geometry.dispose(),nt.material.dispose()),nt.isCSS2DObject&&nt.element.remove();C.length=0,I=[],q=[],R=null,document.body.classList.remove("route-on")}let Ut="",Vt=0,Ft=null,jt=[],Me=-1e9,Ct=new V;function oe(nt){if(!q.length)return!1;n.updateMatrixWorld();let mt=n.matrixWorld.elements.map(te=>te.toFixed(1)).join()+n.projectionMatrix.elements.join()+innerWidth+"x"+innerHeight+":"+ot+":"+(tt.mode??"");if(mt===Ut&&nt-Vt<500)return!1;(!Ft||nt-Me>=500)&&(Ft=y(),jt=i.covers?.()??[],Me=nt),Ut=mt,Vt=nt;let Jt=Ft,de=innerWidth,Zt=innerHeight,ct=[],G=[],Tt=I[ot],$t=(te,Ie)=>Ie.some(He=>te[0]<He[2]&&te[2]>He[0]&&te[1]<He[3]&&te[3]>He[1]),ie=(te,Ie)=>[te[0]+Ie,te[1]+Ie,te[2]-Ie,te[3]-Ie],le=[...q].sort((te,Ie)=>(Ie.box===Tt)-(te.box===Tt)||te.rank-Ie.rank),De=tt.screenBox(n,de,Zt);De&&ct.push(De);for(let te of le){!te.bh&&te.b.offsetHeight&&(te.bw=te.b.offsetWidth,te.bh=te.b.offsetHeight,te.h=te.box.offsetHeight-te.lift,te.nw=te.name.offsetWidth,te.nh=te.name.offsetHeight),te.label.getWorldPosition(Ct).project(n),te.on=Ct.z>-1&&Ct.z<1;let Ie=te.bw||26,He=te.bh||26,Fe=(Ct.x+1)/2*de,sn=(1-Ct.y)/2*Zt-(te.h||36)+He/2,mn=Cn=>[Fe-Ie/2,sn-Cn-He/2,Fe+Ie/2,sn-Cn+He/2],dn=0;if(te.on){let Cn=mn(0),Tn=ct.filter(ui=>$t(ie(Cn,6),[ui])),Gn=Tn.length?Math.max(...Tn.map(ui=>Cn[3]-ui[1]+2)):0;Gn&&Gn<=2*He+6&&mn(Gn)[1]>=Jt.top&&!$t(ie(mn(Gn),4),ct)&&!$t(mn(Gn),jt)&&(dn=Math.round(Gn))}te.dot=mn(dn),te.on&&ct.push(te.dot),te.stemBox=te.on?[Fe-4,te.dot[3],Fe+4,(1-Ct.y)/2*Zt+5]:null,te.stemBox&&G.push(te.stemBox),dn!==te.lift&&(te.lift=dn,te.stem.style.height=dn?`${10+dn}px`:""),te.box.classList.toggle("veiled",!!De&&te.on&&$t([Fe-4,te.dot[3],Fe+4,(1-Ct.y)/2*Zt+6],[De]))}for(let te of le){let Ie=0;if(te.on){let He=te.nw||[...te.name.textContent].length*12+20,Fe=te.nh||22,[sn,mn,dn,Cn]=te.dot,Tn=(mn+Cn)/2,Gn=[[dn+3,Tn-Fe/2,dn+3+He,Tn+Fe/2],[sn-3-He,Tn-Fe/2,sn-3,Tn+Fe/2]],ui=En=>En[0]>=Jt.left+4&&En[2]<=Jt.right-4&&En[1]>=Jt.top+2&&En[3]<=Jt.bottom-2,ns=G.filter(En=>En!==te.stemBox),is=En=>ui(En)&&!$t(En,jt),Nn=Gn.findIndex(En=>is(En)&&!$t(En,ct)&&!$t(En,ns));Nn<0&&te.box===Tt&&(Nn=Gn.findIndex(En=>is(En)&&!(De&&$t(En,[De]))),Nn<0&&(Nn=Gn.findIndex(is)),Nn<0&&(Nn=Gn.findIndex(ui)),Nn<0&&(Nn=Math.max(0,Gn.findIndex(En=>En[0]>=0&&En[2]<=de)))),Nn>=0&&(Ie=Nn?-1:1,ct.push(Gn[Nn]))}te.box.classList.toggle("named",Ie!==0),te.box.classList.toggle("flip",Ie===-1)}return!0}function ue(nt,mt){let Jt=[],de=[],Zt=[],ct=0;mt.forEach((ie,le)=>{le&&(ct+=ie.p.distanceTo(mt[le-1].p)/Dd[ie.mode]),Jt.push(ie.p),de.push(ct),Zt.push(ie.mode)});let G=nt.stops.map((ie,le)=>{if(le===0)return 0;let De=0,te=1/0,Ie=mt.findLastIndex(He=>He.leg===le-1);for(let He=Math.max(0,Ie-40);He<=Ie;He++){let Fe=Math.hypot(Jt[He].x-ie.x,Jt[He].z-ie.z);Fe<te&&(te=Fe,De=He)}return de[De]}),Tt=nt.legs.map((ie,le)=>de[mt.findLastIndex(De=>De.leg===le)]),$t=[];for(let ie=1;ie<mt.length;ie++)mt[ie].mode!==mt[ie-1].mode&&mt[ie].leg===mt[ie-1].leg&&$t.push(de[ie-1]);return{pts:Jt,cum:de,modes:Zt,total:ct,stopAt:G,legEnd:Tt,switches:$t}}function be(nt,mt){let{pts:Jt,cum:de}=nt,Zt=0,ct=de.length-1;if(mt<=0)return Jt[0].clone();if(mt>=de[ct])return Jt[ct].clone();for(;ct-Zt>1;){let Tt=Zt+ct>>1;de[Tt]<=mt?Zt=Tt:ct=Tt}let G=(mt-de[Zt])/Math.max(1e-6,de[ct]-de[Zt]);return Jt[Zt].clone().lerp(Jt[ct],G)}function Te(nt,mt){let{cum:Jt,modes:de}=nt,Zt=0,ct=Jt.length-1;if(mt>=Jt[ct])return de[ct];for(;ct-Zt>1;){let G=Zt+ct>>1;Jt[G]<=mt?Zt=G:ct=G}return de[ct]}function Ve(nt){let mt=[];nt.legs.forEach(Nn=>Nn.parts.forEach(En=>En.pts.forEach(([$i,z],gt)=>{(gt%3===0||gt===En.pts.length-1)&&mt.push([$i,z,8,0,0])}))),nt.stops.forEach(Nn=>mt.push([Nn.x,Nn.z,9,15,38]));let Jt=mt.length,de=mt.reduce((Nn,En)=>Nn+En[0],0)/Jt,Zt=mt.reduce((Nn,En)=>Nn+En[1],0)/Jt,ct=0,G=0,Tt=0;for(let[Nn,En]of mt)ct+=(Nn-de)**2,G+=(En-Zt)**2,Tt+=(Nn-de)*(En-Zt);let $t=Math.atan2(2*Tt,ct-G)/2*180/Math.PI;for(;$t-25>90;)$t-=180;for(;25-$t>90;)$t+=180;let ie=52,le=y(),De=innerWidth,te=innerHeight,Ie=22,He=16,Fe={w:le.right-le.left,h:le.bottom-le.top},sn=(le.left+le.right)/2+le.shiftX,mn=(le.top+le.bottom)/2+le.shiftY,dn=new Vi(43,De/te,1,6e4),Cn=new V,Tn=new V,Gn=new V,ui=de,ns=Zt,is=1600;for(let Nn=0;Nn<30;Nn++){let En=h(ui,ns,is,$t,ie);dn.position.copy(En.pos),dn.lookAt(En.target),dn.updateMatrixWorld();let $i=1/0,z=-1/0,gt=1/0,It=-1/0;for(let[on,fn,hn,an,kn]of mt){Cn.set(on,(r(on,fn)+hn)*e.scale.y,fn).project(dn);let bi=(Cn.x+1)/2*De,ri=(1-Cn.y)/2*te;$i=Math.min($i,bi-an),z=Math.max(z,bi+an),gt=Math.min(gt,ri-kn),It=Math.max(It,ri)}let zt=Math.max((z-$i)/Math.max(80,Fe.w-2*Ie),(It-gt)/Math.max(60,Fe.h-2*He)),Pt=2*is*Math.tan(43*Math.PI/360)/te,Ue=($i+z)/2-sn,We=(gt+It)/2-mn;Tn.setFromMatrixColumn(dn.matrixWorld,0).setY(0).normalize(),Gn.setFromMatrixColumn(dn.matrixWorld,2).negate().setY(0).normalize();let rn=Pt/Math.cos(ie*Math.PI/180);if(ui+=(Tn.x*Ue*Pt-Gn.x*We*rn)*.85,ns+=(Tn.z*Ue*Pt-Gn.z*We*rn)*.85,is=Math.min(12e3,Math.max(250,is*Math.min(1.8,Math.max(.55,zt)))),Math.abs(zt-1)<.01&&Math.abs(Ue)<2&&Math.abs(We)<2)break}return h(ui,ns,is*1.06,$t,ie)}function je(){if(ze(),!T)return;let nt=Ve(T);o(nt,1500)}function Pe(nt){if(!T)return;ze();let mt=T.stops[nt];o(h(mt.x,mt.z,T.id==="tiantai-classic"?420:260,25,55),1300),Ye(nt)}function Ye(nt){ot=nt;for(let mt of new Set(I))mt.classList.toggle("active",mt===I[nt]);f.querySelectorAll(".rs-stop").forEach(mt=>mt.classList.toggle("active",+mt.dataset.i===nt)),ve()}let tt=Hg(i.scene??e.parent??e),Se={walk:"\u6B65\u884C",bus:"\u4E58\u666F\u4EA4\u8F66",funicular:"\u4E58\u7F06\u8F66",cable:"\u4E58\u7D22\u9053"},ee={bus:"\u666F\u4EA4\u8F66",funicular:"\u7F06\u8F66",cable:"\u7D22\u9053"},bt=(nt,mt)=>mt==="walk"?`\u4E0B${nt==="bus"?"\u8F66":ee[nt]}\u6B65\u884C`:nt==="walk"?`\u4E58${ee[mt]}`:`\u6362\u4E58${ee[mt]}`;function ne(){if(!T||!R)return;Ot(),c(),d(),s.stopMotion?.();let nt=Math.min(50,Math.max(22,R.total/90)),mt=T.id==="tiantai-classic"?430:250;E??={s:0,speed:R.total/nt,pause:1.2,stop:0,heading:null,dist:mt,camDist:mt},E.paused=!1,Ye(E.stop),ve()}function ze(){Ot(),!(!E||E.paused)&&(E.paused=!0,ve())}function Le(nt){if(E.pause>0)E.pause-=nt,E.pause<=0&&(E.switching=!1);else{let Fe=E.s,sn=E.stop+1,mn=sn<R.stopAt.length?R.stopAt[sn]:1/0,dn=Math.min(R.total,Fe+E.speed*nt),Cn=R.switches.find(Tn=>Tn>Fe&&Tn<=dn&&Tn<mn);Cn!==void 0?(dn=Cn,E.pause=.8,E.switching=!0):dn>=mn&&(dn=mn,E.stop=sn,E.pause=1.1),E.s=dn,E.stop===sn&&Ye(sn)}let mt=Te(R,E.s),Jt=Dd[mt];E.camDist+=(E.dist*AS[O()]-E.camDist)*Math.min(1,nt*.7);let de=E.camDist/E.dist,Zt=be(R,E.s),ct=be(R,E.s+Math.min(160*(E.speed/90),400*de/Jt)),G=Math.atan2(ct.x-Zt.x,-(ct.z-Zt.z));E.heading===null&&(E.heading=G);let Tt=G-E.heading;Tt=Math.atan2(Math.sin(Tt),Math.cos(Tt)),E.heading+=Tt*Math.min(1,nt*1.6/de);let $t=Zt.y*e.scale.y,ie=57*Math.PI/180,le=E.camDist,De=new V(Zt.x,$t,Zt.z),te=De.clone().add(new V(-Math.sin(E.heading)*le*Math.sin(ie),le*Math.cos(ie),Math.cos(E.heading)*le*Math.sin(ie))),Ie=Math.min(1,nt*3.2*Jt/de);s.target.lerp(De,Ie),n.position.lerp(te,Ie);let He=E.pause<=0&&E.stop+1<R.stopAt.length;He!==E.moving&&(E.moving=He,He&&(E.swapped=!1),ve()),Bt(E.s/R.total),E.s>=R.total&&E.pause<=0&&(E=null,Ye(-1),ve(!0),dt=setTimeout(()=>{dt=null,u("routes"),f.scrollTop=0,je()},400))}function O(){let nt=E.stop,mt=T.legs[nt];return mt&&nt>0&&E.s<=R.legEnd[nt-1]?mt.parts[0].mode:Te(R,E.s)}let D=new V;function pt(nt,mt){let Jt=O();Jt!==E.mode&&(E.fromMode=E.mode,E.mode=Jt,E.swapped=!!E.fromMode,tt.show(Jt,nt),ve());let de=be(R,E.s),Zt=r(de.x,de.z);D.set(de.x,(Jt==="cable"?Math.max(de.y,Zt+20):Zt+2.6)*e.scale.y,de.z);let ct=10/Dd[Jt],G=be(R,Math.max(0,E.s-ct)),Tt=be(R,Math.min(R.total,E.s+ct)),$t=Math.hypot(Tt.x-G.x,Tt.z-G.z),ie=$t>1?Math.atan2(Tt.x-G.x,-(Tt.z-G.z)):null,le=$t>1?Math.atan2((Tt.y-G.y)*e.scale.y,$t):0,De=innerHeight/(2*Math.max(1,n.position.distanceTo(D))*Math.tan(43*Math.PI/360));tt.update(D,ie,le,!E.paused&&E.pause<=0,nt,mt,De)}g((nt,mt)=>{if(!E||!R){tt.visible&&tt.hide();return}let Jt=Math.min(mt,64)/1e3;E.paused||Le(Jt),E&&pt(nt,Jt)}),s.addEventListener("gesturestart",ze);function me(nt){let mt=tn("button","route-card"+(nt.featured?" featured":""));return mt.type="button",mt.append(tn("span","rc-by",nt.by),tn("strong","",nt.name),tn("span","rc-meta",`${nt.duration} \xB7 \u6B65\u884C ${Va(nt.walkM)} \xB7 \u722C\u5347 ${nt.climb} \u7C73`)),nt.fit&&mt.append(tn("span","rc-fit","\u9002\u5408\uFF1A"+nt.fit)),mt.append(tn("span","rc-path",nt.stops.map(Jt=>Jt.n).filter((Jt,de,Zt)=>Zt.indexOf(Jt)===de).join(" \u2192 "))),mt.onclick=()=>ke(nt.id),mt}function xe(){v.replaceChildren(...t.map(me))}function fe(nt){let mt=[],Jt=[],de=[],Zt=0;nt.legs.forEach((Fe,sn)=>{de.push({s:Zt,i:sn}),Fe.parts.forEach(mn=>{if(mn.mode==="bus")return;let dn=J(mn);dn.forEach((Cn,Tn)=>{(Tn||!mt.length)&&(mt.length&&(Zt+=Math.hypot(Cn.x-dn[Math.max(0,Tn-1)].x,Cn.z-dn[Math.max(0,Tn-1)].z)),mt.push(Zt),Jt.push(a(Cn.y-2.6)))})})}),de.push({s:Zt,i:nt.stops.length-1});let ct=300,G=64,Tt=Math.min(...Jt),$t=Math.max(...Jt),ie=Math.max(40,$t-Tt),le=Fe=>Fe/Math.max(1,Zt)*ct,De=Fe=>G-6-(Fe-Tt)/ie*(G-16),te=mt.map((Fe,sn)=>`${sn?"L":"M"}${le(Fe).toFixed(1)} ${De(Jt[sn]).toFixed(1)}`).join(""),Ie=`<svg viewBox="0 0 ${ct} ${G}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-area" d="${te}L${ct} ${G}L0 ${G}Z"/><path class="pf-line" d="${te}"/>${de.map(Fe=>{let sn=mt.findIndex(dn=>dn>=Fe.s),mn=De(Jt[Math.max(0,sn===-1?Jt.length-1:sn)]);return`<circle cx="${le(Fe.s).toFixed(1)}" cy="${mn.toFixed(1)}" r="3"/>`}).join("")}</svg>`,He=tn("div","route-profile");return He.innerHTML=Ie,He.append(tn("span","pf-hi",`${Math.round($t)} \u7C73`),tn("span","pf-lo",`${Math.round(Tt)} \u7C73`),tn("span","pf-cap","\u6CBF\u9014\u6D77\u62D4")),He}function qe(nt){let mt=nt.parts.map(ct=>ct.mode==="walk"?`\u6B65\u884C${nt.minutesBy!=="\u4F30\u7B97"&&nt.parts.length===1?"\u7EA6 "+nt.minutes:"\u7EA6 "+ct.minutes} \u5206\u949F \xB7 ${Va(ct.m)}${ct.up>=15?` \xB7 \u4E0A\u5761 ${ct.up} \u7C73`:ct.down>=15?` \xB7 \u4E0B\u5761 ${ct.down} \u7C73`:""}`:ct.mode==="bus"?`\u5750${ct.line}\u7EA6 ${ct.minutes} \u5206\u949F \xB7 ${Va(ct.m)}`:`\u5750${ct.line}\u7EA6 ${ct.minutes} \u5206\u949F`),Jt=nt.parts.flatMap(ct=>ct.segments||[]).filter(ct=>ct.estimated).reduce((ct,G)=>ct+G.m,0),de=nt.parts.at(-1)?.segments?.at(-1),Zt=de?.estimated?de.m:0;return mt.join("\uFF0C\u518D")+(Jt>=1?` \xB7 \u542B\u7EA6 ${Va(Jt)}\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF08\u672A\u6838\u5B9E\u901A\u884C${Zt>=10?`\uFF0C\u672B\u6BB5\u7EA6 ${Va(Zt)}`:""}\uFF09`:"")}function Re(nt){let mt=nt.parts.find(Jt=>Jt.mode!=="walk")?.mode;return mt==="bus"?PS:mt?CS:RS}function re(nt){f.replaceChildren();let mt=tn("div","route-top"),Jt=tn("button","route-back","\u5168\u90E8\u8DEF\u7EBF");Jt.type="button",Jt.onclick=ln,mt.append(Jt,tn("span","rc-by",nt.by));let de=tn("div","route-stats"),Zt=nt.walkMinutes>=60?`\u7EA6 ${(nt.walkMinutes/60).toFixed(1)} \u5C0F\u65F6`:`\u7EA6 ${nt.walkMinutes} \u5206\u949F`;for(let[Ie,He]of[[nt.duration,"\u5168\u7A0B"],[Va(nt.walkM),"\u6B65\u884C"],[Zt,"\u6B65\u884C\u7528\u65F6"],[`${nt.climb} \u7C73`,"\u7D2F\u8BA1\u722C\u5347"]]){let Fe=tn("span");Fe.append(tn("b","",Ie),tn("small","",He)),de.append(Fe)}let ct=tn("div","route-actions"),G=tn("button","btn primary route-play");G.type="button",G.innerHTML=Ud,G.append("\u8DEF\u7EBF\u9884\u6F14"),G.onclick=()=>E&&!E.paused?ze():ne();let Tt=tn("button","btn ghost");Tt.type="button",Tt.innerHTML=LS,Tt.append("\u770B\u5168\u7A0B"),Tt.onclick=je,ct.append(G,Tt);let $t=tn("ol","route-steps");nt.stops.forEach((Ie,He)=>{let Fe=tn("li","rs-stop");Fe.dataset.i=He;let sn=tn("button");sn.type="button",sn.onclick=()=>Pe(He),sn.append(tn("span","rs-num",String(He+1)),tn("strong","",Ie.n)),Ie.note&&sn.append(tn("small","",Ie.note)),Fe.append(sn),$t.append(Fe);let mn=nt.legs[He];if(mn){let dn=tn("li","rs-leg"),Cn=tn("span","rs-icon");Cn.innerHTML=Re(mn);let Tn=tn("span","rs-leg-text",qe(mn));mn.note&&Tn.append(tn("em","",mn.note)),dn.append(Cn,Tn),$t.append(dn)}});let ie=tn("ul","route-tips");for(let Ie of nt.tips)ie.append(tn("li","",Ie));let le=tn("details","more");le.append(tn("summary","","\u8D44\u6599\u4E0E\u4F9D\u636E")),le.append(tn("p","","\u7EBF\u8DEF\u6CBF\u5730\u56FE\u4E0A\u7684\u6B65\u9053\u3001\u53F0\u9636\u548C\u8857\u9053\u7ED8\u5236\uFF1B\u5730\u56FE\u7F3A\u5931\u5904\u3001\u70B9\u4F4D\u5230\u8DEF\u7F51\u3001\u7A7F\u8FC7\u5E7F\u573A\u548C\u5317\u95E8\u95E8\u697C\u7B49\u5F3A\u5236\u8FDE\u63A5\u6BB5\u6309\u76F4\u7EBF\u793A\u610F\uFF08\u865A\u7EBF\uFF09\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6216\u5DF2\u6838\u5B9E\u53EF\u901A\u884C\u9053\u8DEF\uFF0C\u8BF7\u4EE5\u73B0\u573A\u9053\u8DEF\u4E3A\u51C6\u3002\u6B65\u884C\u65F6\u95F4\u6309\u8DDD\u79BB\u548C\u5761\u5EA6\u4F30\u7B97\uFF08\u53F0\u9636\u7528\u65F6\u589E\u52A0\u4E09\u6210\uFF09\uFF0C\u6BCF\u4E2A\u4EBA\u5FEB\u6162\u4E0D\u540C\uFF1B\u6807\u201C\u4E1A\u4E3B\u63D0\u4F9B\u201D\u7684\u4E3A\u5C45\u4E4B\u6797\u4E1A\u4E3B\u7ED9\u51FA\u7684\u65F6\u95F4\u3002\u7F06\u8F66\u3001\u7D22\u9053\u548C\u666F\u4EA4\u8F66\u7684\u4E58\u5750\u65F6\u95F4\u6309\u7EBF\u8DEF\u957F\u5EA6\u4F30\u7B97\uFF0C\u4E0D\u542B\u6392\u961F\u3002\u5F00\u653E\u548C\u8FD0\u884C\u65F6\u95F4\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6\u3002"));let De=tn("div","links");for(let Ie of nt.sources)if(Ie.url){let He=tn("a","",Ie.name);He.href=Ie.url,He.target="_blank",He.rel="noopener",De.append(He)}else De.append(tn("span","",Ie.name));le.append(De);let te=tn("p","route-summary route-legend","\u6A59\u8272\u5B9E\u7EBF\uFF1A\u5730\u56FE\u6B65\u9053\uFF1B\u6A59\u8272\u865A\u7EBF\uFF1A\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF0C\u672A\u6838\u5B9E\u53EF\u901A\u884C\uFF1B\u84DD\uFF0F\u7D2B\u865A\u7EBF\uFF1A\u4E58\u8F66\u6BB5\uFF08\u5176\u4E2D\u76F4\u7EBF\u63A5\u9A73\u89C1\u884C\u7A0B\u63D0\u793A\uFF09\u3002");f.append(mt,tn("h3","route-title",nt.name),de,ct,te,tn("p","route-summary",nt.summary),fe(nt),$t,tn("h4","","\u51FA\u53D1\u524D\u770B\u770B"),ie,le),f.scrollTop=0}function ke(nt){let mt=t.find(de=>de.id===nt);if(!mt)return;ze(),E=null,T=mt,ot=-1,u("routes"),v.hidden=!0,f.hidden=!1,re(mt),vt(mt),gn(mt),K="",ve();let Jt=Ve(mt);o(Jt,1600),f.focus?.({preventScroll:!0})}function ln(){let nt=T,mt=f.contains(document.activeElement);ze(),c(),E=null,T=null,Kt(),A.replaceChildren(),f.hidden=!0,v.hidden=!1,ve(),mt&&nt&&v.children[t.indexOf(nt)]?.focus?.({preventScroll:!0})}function he(nt){let mt=nt.parts.find(Jt=>Jt.mode!=="walk");return`${mt?Vg[mt.mode].name:"\u6B65\u884C"} ${nt.minutes} \u5206\u949F`}function gn(nt){A.replaceChildren(),nt.stops.forEach((mt,Jt)=>{let de=tn("li","rh-stop"+(Jt===0?" start":Jt===nt.stops.length-1?" end":""));de.dataset.i=Jt;let Zt=tn("button");Zt.type="button",Zt.onclick=()=>Pe(Jt),Zt.append(tn("span","rs-num",String(Jt+1)),tn("span","rh-name",mt.n)),de.append(Zt),A.append(de);let ct=nt.legs[Jt];if(ct){let G=tn("li","rh-leg");G.dataset.i=Jt;let Tt=tn("span","rs-icon");Tt.innerHTML=Re(ct),G.append(Tt,tn("span","",he(ct))),A.append(G)}})}let K="";function Bt(nt){M.style.transform=`scaleX(${Math.max(0,Math.min(1,nt)).toFixed(4)})`}function ve(nt){i.onPlaybackChange?.();let mt=!!E&&!E.paused,Jt=mt?"\u6682\u505C\u9884\u6F14":E?"\u7EE7\u7EED\u9884\u6F14":"\u8DEF\u7EBF\u9884\u6F14",de=f.querySelector(".route-play");if(de&&(de.innerHTML=mt?Gg:Ud,de.append(Jt)),!T){x.hidden=!0;return}let Zt=T.stops.length,ct=E?E.stop:ot,G=!!E?.moving,Tt=T.stops[Math.max(0,ct)],$t=T.stops[ct+1];x.querySelector("b").textContent=T.short;let ie=(te,Ie,He)=>{let Fe=tn("span","rh-where",te),sn=Ie?He?[tn("span","rh-note",Ie),Fe]:[Fe,tn("span","rh-note",Ie)]:[Fe];E?.paused&&sn.unshift(tn("span","rh-note","\u5DF2\u6682\u505C \xB7\xA0")),x.querySelector("small").replaceChildren(...sn)};E?G&&$t?ie(`${Se[E.mode]??"\u6B63\u5728"}\u524D\u5F80 ${$t.n}`):E.switching&&$t?ie(`\xA0\xB7 \u524D\u5F80 ${$t.n}`,bt(E.fromMode,E.mode),!0):ie(ct===0?`\u4ECE ${Tt.n} \u51FA\u53D1`:`${ct+1}/${Zt} \u5230\u8FBE ${Tt.n}`,E.swapped?`\xA0\xB7 ${bt(E.fromMode,E.mode)}`:""):ie(ct>=0?`${ct+1}/${Zt} \xB7 ${Tt.n}`:nt?"\u9884\u6F14\u5B8C\u6BD5 \xB7 \u53EF\u518D\u770B\u4E00\u6B21":`${Zt} \u7AD9 \xB7 ${T.duration} \xB7 \u70B9 \u25B6 \u5F00\u59CB\u9884\u6F14`);let le=x.querySelector(".rh-play");le.innerHTML=mt?Gg:Ud,le.setAttribute("aria-label",Jt),x.hidden=!1,x.classList.toggle("playing",mt),x.classList.toggle("live",!!E);for(let te of A.children){let Ie=+te.dataset.i,He=te.classList.contains("rh-stop");te.classList.toggle("done",!!nt||Ie<ct),He?(te.classList.toggle("current",Ie===ct),te.classList.toggle("next",!!E&&Ie===ct+1)):te.classList.toggle("moving",G&&Ie===ct)}Bt(E?E.s/R.total:nt?1:ct>=0&&R?R.stopAt[ct]/R.total:0);let De=`${T.id}:${ct}:${!!E}`;if(De!==K&&x.offsetParent){K=De;let te=A.querySelector(`.rh-stop[data-i="${Math.max(0,ct)}"]`);if(te){let Ie=parseFloat(globalThis.getComputedStyle?.(A).paddingLeft??12);A.scrollTo?.({left:Math.max(0,te.offsetLeft-Ie),behavior:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}}return x.querySelector(".rh-play").onclick=()=>E&&!E.paused?ze():ne(),x.querySelector(".rh-list").onclick=()=>{ze(),u("routes")},x.querySelector(".rh-close").onclick=ln,addEventListener("keydown",nt=>{nt.key==="Escape"&&E&&ze()}),xe(),{open:ke,close:ln,stopPreview:ze,startPreview:ne,updateLabels:oe,get labelObjects(){return q.map(nt=>nt.label)},get active(){return T},get previewing(){return!!E&&!E.paused},get canResume(){return!!E?.paused}}}var IS={\u53F2\u6599:"history",\u4FE1\u4EF0:"belief",\u4F20\u8BF4:"legend",\u5EFA\u7B51:"building",\u5730\u8C8C:"building",\u63D0\u793A:"tip"};function $n(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Nd(i){return $n("span","kind k-"+(IS[i]||"tip"),i)}var DS=i=>/^1\d{10}$/.test(i)?`${i.slice(0,3)} ${i.slice(3,7)} ${i.slice(7)}`:i;function Xg(i){let t=$n("p","guide-src");return t.append($n("span","","\u6765\u6E90\uFF1A")),i.forEach((e,n)=>{let s=$n("a","",e.name);s.href=e.url,s.target="_blank",s.rel="noopener",t.append(s),n<i.length-1&&t.append("\uFF1B")}),t}function qg(i){let t=$n("dl","guide-rows");for(let[e,n]of i)t.append($n("dt","",e),$n("dd","",n));return t}function Yg(i,t){let e=i.guide;if(!e){t.replaceChildren($n("p","empty","\u6E38\u89C8\u987B\u77E5\u6682\u65F6\u6CA1\u6709\u52A0\u8F7D\uFF0C\u5237\u65B0\u9875\u9762\u518D\u8BD5\u3002"));return}t.replaceChildren($n("p","guide-intro",`\u51FA\u53D1\u524D\u770B\u770B \xB7 \u5B98\u65B9\u8D44\u6599 ${e.verified} \u6838\u9A8C`));for(let r of e.sections){let a=$n("details","guide-sec"),o=$n("summary"),h=$n("div","guide-body");a.dataset.id=r.id,o.append($n("b","",r.title),$n("small","",r.teaser)),a.append(o,h);for(let[c,u]of r.paras||[]){let d=$n("p","story");d.append(Nd(c),u),h.append(d)}if(r.rows?.length&&h.append(qg(r.rows)),r.transitHours&&i.transit&&h.append($n("h4","","\u8FD0\u8425\u65F6\u95F4"),qg([...i.transit.routes.map(c=>[c.name,c.hours]),...i.transit.cableways.map(c=>[c.name,c.hours+(c.phone?` \xB7 \u54A8\u8BE2 ${c.phone}`:"")])])),r.items?.length){let c=$n("ul","guide-list");for(let u of r.items)c.append($n("li","",u));h.append(c)}if(r.phones?.length){let c=$n("ul","guide-phones");for(let[u,d,g]of r.phones){let m=$n("li"),y=$n("span","nums");for(let v of d){let f=$n("a","",DS(v));f.href="tel:"+v.replace(/\D/g,""),y.append(f)}m.append($n("span","who",u),y),g&&m.append($n("small","",g)),c.append(m)}h.append(c)}r.note&&h.append($n("p","guide-note",r.note)),r.sources?.length&&h.append(Xg(r.sources)),t.append(a)}let n=$n("div","guide-data");n.append(Xg([{name:"\xA9 OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},{name:"Overture Maps Foundation",url:"https://docs.overturemaps.org/attribution/"}]));let s=$n("button","","\u5730\u56FE\u6570\u636E\u6765\u6E90\u4E0E\u7CBE\u5EA6\u8BF4\u660E");s.id="guide-data",s.type="button",n.append(s),t.append(n)}function $g(i,t){if(i?.model?.kind!=="entrance-checkpoint")return null;let[e,n]=i.model.front,s=Math.hypot(e,n),r=e/s,a=n/s,o=[i.x,i.z],h=t(...o)+.55,c=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),u=(y,v)=>{let f=y-o[0],x=v-o[1];return[f*a-x*r,f*r+x*a]};return{origin:o,floor:h,fx:r,fz:a,local:u,world:(y,v)=>[o[0]+y*a+v*r,o[1]-y*r+v*a],outer:{x:18,z:14},height:(y,v,f)=>{if(Math.abs(y-o[0])>32||Math.abs(v-o[1])>32)return f;let[x,A]=u(y,v),M=(1-c((Math.abs(x)-10.3)/7.7))*(1-c((Math.abs(A)-6.2)/7.8));if(!M)return f;let P=h-.14-Math.min(.9,Math.max(0,A-2.7)*.45);return f+(P-f)*M},rotation:Math.atan2(r,a),viewAzimuth:Math.atan2(-r,a)*180/Math.PI}}function Zg(i,t,e,n,s){let r=[],a=[],o=[],h=i.outer.x*2,c=i.outer.z*2;for(let g=0;g<=c;g++)for(let m=0;m<=h;m++){let[y,v]=i.world(m-i.outer.x,g-i.outer.z);r.push(y,i.height(y,v,t(y,v)),v),a.push((y+e/2)/e,1-(v+n/2)/n)}for(let g=0;g<c;g++)for(let m=0;m<h;m++){let y=g*(h+1)+m,v=y+1,f=y+h+1,x=f+1;o.push(y,f,v,v,f,x)}let u=new Rn;u.setAttribute("position",new Qe(r,3)),u.setAttribute("uv",new Qe(a,2)),u.setIndex(o),u.computeVertexNormals();let d=new Je(u,s);return d.receiveShadow=!0,d}function US(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff322b",t.font='700 76px "PingFang SC",sans-serif',t.shadowColor="#ef1d16",t.shadowBlur=3,t.fillText("\u4E5D\u534E\u5C71\u98CE\u666F\u533A\u6B22\u8FCE\u60A8",512,48),t.shadowBlur=0,t.fillStyle="#d9cd8f",t.font='700 174px "Kaiti SC","STKaiti","Songti SC",serif',["\u4E5D","\u83EF","\u5C71"].forEach((n,s)=>t.fillText(n,s*224+112,208));let e=new es(i);return e.colorSpace=Fn,e.anisotropy=4,new hs({map:e,transparent:!0,alphaTest:.16,side:pn,toneMapped:!1})}function Jg(i,t,{signs:e=!0}={}){let n=new An;n.position.set(i.origin[0],i.floor,i.origin[1]),n.rotation.y=i.rotation,n.userData.landmark="\u666F\u533A\u68C0\u7968\u53E3";let s=new Mi(1,1,1),r=t("#40332d"),a=t("#373c3a"),o=t("#b9b2a4"),h=t("#9caeae"),c=t("#192626"),u=t("#e5dfcb"),d=t("#658b90"),g=t("#205b9c"),m=(y,v,f,x,A,M,P)=>{let C=new Je(s,P);return C.position.set(y,v+A/2,f),C.scale.set(x,A,M),C.castShadow=C.receiveShadow=!0,n.add(C),C};m(0,-.3,-.65,19.2,.3,7.5,o);for(let y=0;y<5;y++)m(0,-1.3,3.3+y*.4,19.2,1.3-(y+1)*.18,.4,o);m(0,-1.16,5.65,19.2,.15,1.1,o);for(let y of[-9.1,-4.2,4.2,9.1]){let v=Math.abs(y)<5?5.4:4.65;m(y,0,2.7,.7,.8,.7,o),m(y,.8,2.7,.46,v-.8,.46,r),m(y,0,-3.7,.38,3.9,.38,r)}m(0,3.85,-.5,18.8,.2,6.6,a);for(let[y,v,f]of[[0,9.6,5.4],[-6.9,5.7,4.65],[6.9,5.7,4.65]])m(y,f-.35,2.7,v-.6,.35,.5,r),m(y,f,2.8,v,.28,1.65,a);m(0,3.65,2.7,18.4,.23,.32,r),m(0,4.32,3.025,7.95,.93,.18,r),m(0,4.39,3.125,7.72,.78,.035,c);for(let y of[-2.85,0,2.85])m(y,5.68,2.7,.065,1.08,.065,c);for(let y of[-3.1,-1.1,.9,2.9])m(y,0,.35,.38,.98,1.55,h),m(y,.98,.35,.4,.1,1.6,c);for(let y of[-8.5,-5.6]){for(let v of[-3.1,-.6,1.9])m(y,0,v,.065,1.05,.065,c);m(y,1,-.6,.07,.085,5.2,c)}if(m(6.6,0,-.5,3.7,2.65,4.7,u),m(6.6,1.02,1.867,3.38,1.34,.04,d),m(4.73,1.02,-.5,.04,1.34,4.34,d),m(6.6,1,1.904,.09,1.4,.07,r),m(6.6,2.65,-.5,4,.19,4.95,a),m(5.55,0,2.35,.82,1.68,.6,g),m(5.55,1,2.66,.65,.48,.035,u),m(5.55,1.08,2.688,.44,.27,.018,c),e){let y=US(),v=(f,x,A,M,P,C,T,I,q)=>{let R=new ts(M,P),E=R.attributes.uv;for(let dt=0;dt<E.count;dt++)E.setXY(dt,(C+E.getX(dt)*I)/1024,1-(T+(1-E.getY(dt))*q)/512);let ot=new Je(R,y);ot.position.set(f,x,A),n.add(ot)};v(0,4.8,3.152,7.35,.69,0,0,1024,96),[-2.85,0,2.85].forEach((f,x)=>v(f,6.55,2.74,1.85,1.85,x*224,112,224,208))}return n.userData.checkpoint={width:19.2,depth:10.65,height:7.5,steps:5,validators:4,approximateDimensions:!0},n}function jg(i,t,e){let{width:n,depth:s,front:r}=i,[a,o]=r,h=(Ot,J)=>[i.x+o*Ot+a*J,i.z-a*Ot+o*J],c=-1/0;for(let Ot=-n/2;Ot<=n/2;Ot+=.5)for(let J=-s/2;J<=s/2;J+=.5)c=Math.max(c,t(...h(Ot,J)));c+=.12;let u=new An;u.position.set(i.x,c,i.z),u.rotation.y=Math.atan2(a,o),u.userData.modelId=i.id,u.userData.halfCourt={width:n,depth:s,baskets:1,approximateDimensions:!0};let d=[[-n/2,-s/2],[n/2,-s/2],[n/2,s/2],[-n/2,s/2]],g=[];for(let Ot=0;Ot<4;Ot++){let J=d[Ot],lt=d[(Ot+1)%4],vt=Math.ceil(Math.hypot(lt[0]-J[0],lt[1]-J[1]));for(let Kt=0;Kt<vt;Kt++){let Ut=J.map((Me,Ct)=>Me+(lt[Ct]-Me)*Kt/vt),Vt=J.map((Me,Ct)=>Me+(lt[Ct]-Me)*(Kt+1)/vt),Ft=t(...h(...Ut))-c-.08,jt=t(...h(...Vt))-c-.08;g.push(Ut[0],0,Ut[1],Vt[0],0,Vt[1],Ut[0],Ft,Ut[1],Vt[0],0,Vt[1],Vt[0],jt,Vt[1],Ut[0],Ft,Ut[1])}}let m=new Rn;m.setAttribute("position",new Qe(g,3)),m.computeVertexNormals();let y=new Je(m,e("#96968a",{side:pn}));y.castShadow=y.receiveShadow=!0,u.add(y);let v=document.createElement("canvas");v.width=v.height=512;let f=v.getContext("2d"),x=512/n;f.scale(x,512/s),f.translate(n/2,s/2),f.fillStyle="#78947a",f.fillRect(-n/2,-s/2,n,s),f.fillStyle="#537f91",f.fillRect(-5.75,-5,11.5,10),f.fillStyle="#b8785d",f.fillRect(-1.8,-5,3.6,4),f.strokeStyle="#f5f0df",f.lineWidth=.075,f.strokeRect(-5.75,-5,11.5,10),f.strokeRect(-1.8,-5,3.6,4),f.beginPath(),f.arc(0,-1,1.5,0,Math.PI),f.stroke(),f.save(),f.setLineDash([.2,.2]),f.beginPath(),f.arc(0,-1,1.5,Math.PI,2*Math.PI),f.stroke(),f.restore(),f.beginPath(),f.moveTo(-4.5,-5),f.lineTo(-4.5,-3.95),f.arc(0,-3.95,4.5,Math.PI,0,!0),f.lineTo(4.5,-5),f.stroke(),f.beginPath(),f.arc(0,5,1.2,Math.PI,2*Math.PI),f.stroke();let A=new es(v);A.colorSpace=Fn,A.anisotropy=4;let M=new Je(new ts(n,s).rotateX(-Math.PI/2),e("#ffffff",{map:A}));M.position.y=.01,M.receiveShadow=!0,u.add(M);let P=new An;P.name="single-basket",u.add(P);let C=new Mi(1,1,1),T=e("#42695c"),I=e("#e5e5db"),q=e("#58605a"),R=(Ot,J,lt,vt,Kt,Ut,Vt)=>{let Ft=new Je(C,Vt);return Ft.position.set(Ot,J+Kt/2,lt),Ft.scale.set(vt,Kt,Ut),Ft.castShadow=Ft.receiveShadow=!0,P.add(Ft),Ft};R(0,0,-5.2,.65,.15,.55,q),R(0,.15,-5.2,.2,3.45,.2,T),R(0,3.42,-4.75,.16,.16,1.05,T),R(0,2.82,-4.3,1.84,1.09,.1,q),R(0,2.86,-4.24,1.76,1.01,.025,I);for(let Ot of[-.3,.3])R(Ot,3.05,-4.22,.035,.45,.015,q);for(let Ot of[3.05,3.465])R(0,Ot,-4.22,.635,.035,.015,q);let E=new Je(new Na(.225,.035,6,20),e("#ce603b"));E.rotation.x=Math.PI/2,E.position.set(0,3.05,-3.98),E.castShadow=!0,P.add(E);let ot=[];for(let Ot=0;Ot<10;Ot++){let J=Ot*Math.PI/5,lt=(Ot+1)*Math.PI/5;ot.push(.225*Math.cos(J),3.04,-3.98+.225*Math.sin(J),.14*Math.cos(lt),2.63,-3.98+.14*Math.sin(lt)),ot.push(.14*Math.cos(J),2.63,-3.98+.14*Math.sin(J),.14*Math.cos(lt),2.63,-3.98+.14*Math.sin(lt))}let dt=new Rn;return dt.setAttribute("position",new Qe(ot,3)),P.add(new Lo(dt,new io({color:"#e8e1cb"}))),u}function Kg(i,{cellSize:t=400,enterDistance:e=2100,exitDistance:n=2500}={}){let s=i.geometry,r=s.attributes.position,a=s.index;if(Array.isArray(i.material)||s.groups.length||!r)return null;let o=a?a.count:r.count,h=new Map,c=new V;for(let y=0;y<o;y+=3){let v=a?a.getX(y):y,f=a?a.getX(y+1):y+1,x=a?a.getX(y+2):y+2,A=(r.getX(v)+r.getX(f)+r.getX(x))/3,M=(r.getZ(v)+r.getZ(f)+r.getZ(x))/3,P=Math.floor(A/t)+","+Math.floor(M/t),C=h.get(P);C||(C={indices:[],box:new Qi},h.set(P,C)),C.indices.push(v,f,x);for(let T of[v,f,x])C.box.expandByPoint(c.fromBufferAttribute(r,T))}let u=[];for(let{indices:y,box:v}of h.values()){let f=new Rn;for(let[P,C]of Object.entries(s.attributes))f.setAttribute(P,C);f.setIndex(y);let x=v.getCenter(new V),A=0;for(let P of y)A=Math.max(A,c.fromBufferAttribute(r,P).distanceToSquared(x));f.boundingBox=v,f.boundingSphere=new _s(x,Math.sqrt(A));let M=new Je(f,i.material);M.castShadow=i.castShadow,M.receiveShadow=i.receiveShadow,M.renderOrder=i.renderOrder,M.layers.mask=i.layers.mask,M.matrixAutoUpdate=!1,M.visible=!1,M.raycast=()=>{},i.add(M),u.push(M)}let d={...s.drawRange},g=i.raycast;i.raycast=function(y,v){if(!this.visible)return;let{start:f,count:x}=s.drawRange;s.setDrawRange(d.start,d.count);try{g.call(this,y,v)}finally{s.setDrawRange(f,x)}};let m=!1;return{mesh:i,chunks:u,get near(){return m},update(y){let v=m?y<n:y<e;if(v===m)return!1;m=v,s.setDrawRange(d.start,m?0:d.count);for(let f of u)f.visible=m;return!0}}}function NS(i){let t=i.filter(s=>Number.isFinite(s)&&s>0).sort((s,r)=>s-r);if(!t.length)return{mean:0,p90:0,slow:!1,fast:!1};let e=t.reduce((s,r)=>s+r,0)/t.length,n=t[Math.min(t.length-1,Math.floor(t.length*.9))];return{mean:e,p90:n,slow:e>34||n>50,fast:e<19.5&&n<24}}var eu=class{constructor(t){this.setCeiling(t,!0)}setCeiling(t,e=!1){this.ceiling=t,this.floor=Math.min(1,t),this.limit=e?t:Math.max(this.floor,Math.min(this.limit,t)),e&&(this.holdUntil=0,this.recoverAfter=0)}pixelRatio(t=!1){return t?this.ceiling:this.limit}observe(t,e){let n=NS(t);if(!n.mean||e<this.holdUntil)return{...n,action:"hold"};let s="hold";return n.slow?(this.recoverAfter=e+15e3,this.limit>this.floor+.01?(this.limit=Math.max(this.floor,Math.round((this.limit-.25)*100)/100),this.holdUntil=e+2500,s="resolution-down"):s="tier-down"):n.fast&&e>=this.recoverAfter&&this.limit<this.ceiling-.01&&(this.limit=Math.min(this.ceiling,Math.round((this.limit+.25)*100)/100),this.holdUntil=e+4e3,this.recoverAfter=e+15e3,s="resolution-up"),{...n,action:s}}};var Qg="button,a,input,select,textarea,label,summary";function t1({compact:i,closePanel:t=null}){let e=C=>document.querySelector(C),n=e("#panel"),s=e("#card"),r=e("#settings"),a=r?.querySelector(".settings-wrap"),o=0,h=()=>{dispatchEvent(new Event("sheetchange")),clearTimeout(o),o=setTimeout(()=>dispatchEvent(new Event("sheetchange")),500)},c=[{el:n,watch:n,grow:!0,open:()=>!n.classList.contains("closed"),close:()=>t?t():e("#panel-close")?.click(),grab:(C,T)=>C.closest(".sheet-grip")?"grip":C.closest(Qg)?null:T<24?"grip":C.closest(".panel-head")?"head":null},{el:s,watch:s,grow:!0,open:()=>s.classList.contains("show"),close:()=>s.querySelector(":scope > .close")?.click(),grab:(C,T)=>C.closest("button,input,select,textarea,label,summary")?null:T<24?"grip":C.closest(".card-head")?C.closest("a")?null:"head":C.closest(".card-hero")?"hero":null},{el:a,watch:r,grow:!1,open:()=>!r.classList.contains("collapsed"),close:()=>e("#settings-toggle")?.click(),grab:(C,T)=>C.closest(Qg)?null:T<24||C.closest(".settings-head")?"head":null}].filter(C=>C.el&&C.watch),u=C=>C.open()&&i()&&C.el.offsetWidth>innerWidth*.6,d=null,g=0,m=C=>{C.style.transition="",C.style.transform=""},y=C=>{try{d.s.el.setPointerCapture(C.pointerId)}catch{}},v=()=>{let C=d.trail[0],T=d.trail[d.trail.length-1];return T[0]>C[0]?(T[1]-C[1])/(T[0]-C[0]):0},f=C=>{let T=C.timeStamp;for(d.trail.push([T,C.clientY]);d.trail.length>2&&T-d.trail[0][0]>100;)d.trail.shift()};function x(C,T){if(T.isPrimary&&T.button===0&&(g=0),d||!T.isPrimary||T.button!==0||!(T.target instanceof Element)||!u(C))return;let I=C.grab(T.target,T.clientY-C.el.getBoundingClientRect().top);I&&(d={s:C,kind:I,id:T.pointerId,x0:T.clientX,y0:T.clientY,drag:!1,trail:[[T.timeStamp,T.clientY]],expanded:C.el.classList.contains("expanded")},I!=="hero"&&y(T))}function A(C){if(!d||C.pointerId!==d.id)return;let T=C.clientX-d.x0,I=C.clientY-d.y0;if(!d.drag){if(Math.hypot(T,I)<8)return;if(d.kind==="hero"&&Math.abs(I)<=Math.abs(T)){d=null;return}d.drag=!0,y(C),d.s.el.style.transition="none"}f(C);let q=d.s.grow&&!d.expanded,R=I>=0?I:q?I>-40?I:Math.max(-64,-40+(I+40)*.2):Math.max(-40,I*.35);d.s.el.style.transform=`translateY(${R}px)`}function M(C){if(!d||C.pointerId!==d.id)return;let{s:T,kind:I,drag:q,expanded:R}=d;if(!q){d=null,I==="grip"&&T.grow&&(g=performance.now()+350,T.el.classList.toggle("expanded"),h());return}f(C);let E=C.clientY-d.y0,ot=v(),dt=T.el.offsetHeight;d=null,m(T.el),E>0&&(E>90||ot>.6)?R&&T.grow&&E<=dt*.45?(T.el.classList.remove("expanded"),h()):T.close():E<0&&T.grow&&!R&&(E<-50||ot<-.5)&&(T.el.classList.add("expanded"),h()),g=performance.now()+350}function P(C){!d||C.pointerId!==d.id||(d.drag&&m(d.s.el),d=null)}for(let C of c){C.el.addEventListener("pointerdown",q=>x(C,q)),C.el.addEventListener("pointermove",A),C.el.addEventListener("pointerup",M),C.el.addEventListener("pointercancel",P),C.el.addEventListener("click",q=>{q.detail===0&&!q.pointerType||performance.now()<g&&(g=0,q.preventDefault(),q.stopPropagation())},!0),C.el.addEventListener("dragstart",q=>{d?.s===C&&q.preventDefault()}),C.grow||C.el.addEventListener("touchmove",q=>{d?.s===C&&d.kind!=="hero"&&q.preventDefault()},{passive:!1});let T=C.open(),I=0;new MutationObserver(()=>{let q=C.open();q!==T&&(T=q,clearTimeout(I),q?I&&(I=0,C.el.classList.remove("expanded"),h()):(d?.s===C&&(m(C.el),d=null),C.el.classList.contains("expanded")&&(I=setTimeout(()=>{I=0,C.open()||(C.el.classList.remove("expanded"),h())},480))))}).observe(C.watch,{attributes:!0,attributeFilter:["class"]})}}var kt=i=>document.querySelector(i),Li=i=>[...document.querySelectorAll(i)],ao={get(i){try{return localStorage.getItem("jiuhua."+i)}catch{return null}},set(i,t){try{localStorage.setItem("jiuhua."+i,t)}catch{}}},yi=(i,t,e)=>Math.min(e,Math.max(t,i)),Ii=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function we(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Vo(i){clearTimeout(i._t),i.hidden=!1,i.offsetWidth,i.classList.add("show")}function lo(i,t=440){i.classList.remove("show"),clearTimeout(i._t),i._t=setTimeout(()=>{i.classList.contains("show")||(i.hidden=!0)},t)}function nu(i){let t=kt("#toast");t.textContent=i,Vo(t),clearTimeout(nu.t),nu.t=setTimeout(()=>lo(t,400),3200)}function Od(i){let t=we("div","photo-credit"),e=[i.author&&`\u6444\u5F71\uFF1A${i.author}`,i.takenAt?`\u62CD\u6444\u4E8E ${i.takenAt}`:i.publishedAt?`\u6765\u6E90\u9875\u9762 ${i.publishedAt} \xB7 \u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E`:i.sourceUrl&&"\u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E"].filter(Boolean).join(" \xB7 ");e&&t.append(we("span","",e+" \xB7 "));for(let[n,s]of[[i.sourceName||"\u56FE\u7247\u51FA\u5904",i.sourceUrl],[i.license,i.licenseUrl]]){if(!n||!s)continue;let r=we("a","",n);r.href=s,r.target="_blank",r.rel="noopener noreferrer",t.lastChild?.tagName==="A"&&t.append(" \xB7 "),t.append(r)}return t}function e1({reducedMotion:i,onToggle:t,focusLost:e,restoreFocus:n,fallbackFocus:s}){function r(o,h,c="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",u=[],d=document.activeElement){let g=kt("#viewer"),m=g.querySelector(".viewer-strip"),y=g.querySelector(".viewer-count"),v=g.querySelector(".viewer-prev"),f=g.querySelector(".viewer-next");g.classList.contains("show")||(g._opener=d),g.setAttribute("aria-label",c+"\u7167\u7247");let x=g.querySelector(".viewer-caption");x||(x=we("div","viewer-caption"),x.onclick=I=>I.stopPropagation(),g.append(x));let A=o.map((I,q)=>{let R=we("img");return R.alt=u[q]?.alt||c+" \xB7 "+(q+1),R.decoding="async",R}),M=I=>{let q=A[I];q&&!q.hasAttribute("src")&&(q.src=o[I])};m.replaceChildren(...A.map(I=>{let q=we("div","slide");return q.append(I),q}));let P=()=>yi(Math.round(m.scrollLeft/Math.max(1,m.clientWidth)),0,o.length-1),C=()=>{let I=P();M(I),y.textContent=`${I+1} / ${o.length}`,x.replaceChildren();let q=u[I];x.hidden=!q,q&&(x.append(we("span","",q.alt)),q.sourceUrl&&x.append(Od(q)));let R=document.activeElement;v.hidden=f.hidden=o.length<2,v.disabled=I===0,f.disabled=I===o.length-1,(R===v&&v.disabled||R===f&&f.disabled)&&(f.disabled&&v.disabled?g.querySelector(".viewer-close"):R===v?f:v).focus({preventScroll:!0})};m.onscroll=C;let T=I=>{let q=yi(P()+I,0,o.length-1);M(q),m.scrollTo({left:q*m.clientWidth,behavior:i?"auto":"smooth"})};g._go=T,v.onclick=I=>{I.stopPropagation(),T(-1)},f.onclick=I=>{I.stopPropagation(),T(1)},g.onclick=a,Vo(g),m.scrollLeft=h*m.clientWidth,C(),t(),g.querySelector(".viewer-close").focus({preventScroll:!0})}function a(){let o=kt("#viewer"),h=o._opener,c=o.contains(document.activeElement);o._opener=null,lo(o,260),t(),(c||e())&&n(h,s())}return{open:r,close:a}}function n1({W:i,D:t,stats:e,transit:n,places:s}){let r=s.filter(o=>o.searchable&&["service","transport"].includes(o.category)).length,a=s.filter(o=>["sight","nature","village"].includes(o.category)).length;return`<p>\u672C\u6B21\u66F4\u65B0\uFF1A2026 \u5E74 9 \u6708 28 \u65E5\u3002\u8986\u76D6\u7EA6 ${(i/1e3).toFixed(2)} \xD7 ${(t/1e3).toFixed(2)} \u516C\u91CC\uFF0C\u91CD\u70B9\u4E3A\u4E5D\u534E\u8857\u3001\u767E\u5C81\u5BAB\u3001\u95F5\u56ED\u3001\u5929\u53F0\u4E0E\u82B1\u53F0\u3002\u5B83\u662F\u4F9D\u636E\u516C\u5F00\u8D44\u6599\u91CD\u5EFA\u7684\u53EF\u4EA4\u4E92\u6A21\u578B\uFF0C\u4E0D\u662F\u503E\u659C\u6444\u5F71\u6216\u5B9E\u6D4B\u6210\u679C\u3002</p>
<table><tr><th>\u5185\u5BB9</th><th>\u4F9D\u636E\u4E0E\u7CBE\u5EA6</th></tr>
<tr><td>\u5C45\u4E4B\u6797\u6C11\u5BBF</td><td>\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u4E0E\u822A\u62CD\u56FE\u624B\u5DE5\u5EFA\u6A21\uFF1B\u73B0\u6709\u536B\u661F\u5F71\u50CF\u65E9\u4E8E\u65B0\u5EFA\uFF0C\u843D\u4F4D\u6309\u95E8\u724C\u987A\u5E8F\u4F30\u8BA1\uFF0C\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002</td></tr>
<tr><td>${e.buildings} \u4E2A\u5EFA\u7B51\u8F6E\u5ED3</td><td>${e.osmBuildings} \u4E2A OpenStreetMap \u8F6E\u5ED3 + ${e.supplementaryBuildings} \u4E2A Overture \u5F71\u50CF\u8BC6\u522B\u8865\u5145\u8F6E\u5ED3\u3002\u697C\u5C42\u3001\u5899\u8272\u3001\u74E6\u8272\u3001\u9A6C\u5934\u5899\u3001\u62AB\u6A90\u3001\u5E97\u9762\u6309\u7247\u533A\u89C4\u5F8B\u5206\u914D\uFF08${e.levelsRankedByGlobfp||0} \u680B\u7684\u697C\u5C42\u9AD8\u4F4E\u987A\u5E8F\u53C2\u8003 3D-GloBFP \u4F30\u7B97\u9AD8\u5EA6\uFF09\uFF0C\u89C4\u5F8B\u6765\u81EA\u89C4\u5212\u6587\u4EF6\u4E0E\u516C\u5F00\u7167\u7247\uFF0C\u9010\u680B\u672A\u5B9E\u6D4B\u3002\u70B9\u5EFA\u7B51\u53EF\u770B\u4F9D\u636E\u3002</td></tr>
<tr><td>\u5730\u70B9\u6807\u6CE8</td><td>\u5BFA\u5E99 ${e.temples} \xB7 \u666F\u70B9\u5C71\u6C34\u4E0E\u6751\u843D ${a} \xB7 \u516C\u5171\u8BBE\u65BD ${r}\uFF08\u8F66\u7AD9\u3001\u7D22\u9053\u3001\u505C\u8F66\u573A\u3001\u516C\u5395\u3001\u6E38\u5BA2\u4E2D\u5FC3\u3001\u6D3E\u51FA\u6240\u3001\u533B\u9662\u7B49\uFF09\uFF1B\u53E6\u6709 ${e.halls} \u5904\u6BBF\u5802\u5C0F\u6807\u6CE8\u3002\u591A\u4E2A\u5E73\u53F0\u7684\u540C\u4E00\u5730\u70B9\u5DF2\u5408\u5E76\u3002\u9664\u5C45\u4E4B\u6797\u5916\uFF0C\u5176\u4ED6\u5546\u5BB6\u70B9\u4F4D\u5DF2\u4ECE\u5730\u56FE\u6570\u636E\u4E0E\u641C\u7D22\u4E2D\u79FB\u9664\u3002</td></tr>
<tr><td>\u771F\u5B9E\u5730\u5F62</td><td>Copernicus GLO-30\uFF082011\u20132015 \u96F7\u8FBE\u6D4B\u91CF\uFF09\uFF0C257\xD7257 \u7F51\u683C\u7EA6 21 m \u95F4\u8DDD\uFF1B\u4E0E SRTM \u76F8\u6BD4\u5CF0\u9876\u548C\u7D22\u9053\u9AD8\u5DEE\u66F4\u63A5\u8FD1\u5B98\u65B9\u6570\u636E\u3002\u5C40\u90E8\u4E0E\u5176\u4ED6\u9AD8\u7A0B\u6E90\u76F8\u5DEE 30 m \u4EE5\u4E0A\u7684\u683C\u70B9\u53D6\u56DB\u6E90\u4E2D\u4F4D\u6570\u3002\u4ECD\u662F\u8868\u9762\u6A21\u578B\uFF08\u542B\u6811\u51A0\uFF09\u3002</td></tr>
<tr><td>\u4E3B\u8981\u5BFA\u9662</td><td>\u5316\u57CE\u5BFA\u3001\u7947\u56ED\u5BFA\u3001\u8089\u8EAB\u5B9D\u6BBF\u3001\u767E\u5C81\u5BAB\u3001\u65C3\u6A80\u7985\u6797\u7B49\u7684\u5899\u8272\u3001\u74E6\u8272\u3001\u5C4B\u9876\u5F62\u5F0F\u4F9D\u636E\u5B98\u65B9\u89C4\u5212\u3001\u516C\u5F00\u7167\u7247\u4E0E\u536B\u661F\u5F71\u50CF\uFF1B\u6BBF\u4F53\u6BD4\u4F8B\u3001\u7EC6\u90E8\u4ECD\u5C5E\u590D\u539F\u3002</td></tr></table>
<h3>\u666F\u533A\u4EA4\u901A\uFF08\u5B98\u7F51 ${n?.retrieved||""}\uFF09</h3>${(n?.routes||[]).map(o=>`<p><b>${o.name}</b>\u3000${o.hours}<br><small>${o.stops.join(" \u2192 ")}${o.note?"\u3002"+o.note:""}</small></p>`).join("")}<p>${(n?.cableways||[]).map(o=>`${o.name} ${o.hours}`).join("\u3000\xB7\u3000")}<br><small>\u65C5\u6E38\u54A8\u8BE2 ${n?.hotlines?.\u65C5\u6E38\u54A8\u8BE2\u6295\u8BC9||""} \xB7 \u7D27\u6025\u6551\u63F4 ${n?.hotlines?.\u7D27\u6025\u6551\u63F4||""} \xB7 \u5C1A\u65E0\u516C\u5F00\u5750\u6807\u7684\u7AD9\u70B9\uFF1A${(n?.unlocatedStops||[]).join("\u3001")}</small></p>
<h3>\u5750\u6807\u4E0E\u6570\u636E\u8D28\u91CF</h3><p>\u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u7B49\u5E73\u53F0\u7684 GCJ-02 \u5750\u6807\u5747\u7528 coordtransform \u6362\u7B97\u4E3A WGS84\uFF0C\u539F\u59CB\u5750\u6807\u4FDD\u5B58\u5728\u6570\u636E\u4E2D\uFF1B\u6BCF\u4E2A\u6570\u636E\u96C6\u90FD\u7ECF\u8FC7\u72EC\u7ACB\u62BD\u68C0\u3002\u7EF4\u57FA\u6570\u636E\u7B49\u5F00\u653E\u6570\u636E\u4E2D\u7EA6 1 km \u504F\u79FB\u7684\u5BFA\u5E99\u70B9\uFF08\u767E\u5EA6\u5750\u6807\u8BEF\u6807\u4E3A WGS84\uFF09\u672A\u7528\u4E8E\u5B9A\u4F4D\u3002\u5730\u70B9\u5B9A\u4F4D\u4F9D\u636E\u53EF\u5728\u7B80\u4ECB\u5361\u7684\u201C\u8D44\u6599\u4E0E\u4F9D\u636E\u201D\u4E2D\u67E5\u770B\u3002</p>
<h3>\u8D44\u6599\u4E0E\u8BB8\u53EF</h3><p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors / ODbL</a> \xB7 <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps\uFF1A\u5EFA\u7B51 ODbL\uFF1B\u5730\u70B9 CDLA-Permissive 2.0</a> \xB7 <a href="https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model" target="_blank" rel="noopener">Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018\uFF0C\u7531 ESA \u5728 Copernicus \u8BA1\u5212\u4E0B\u63D0\u4F9B</a> \xB7 <a href="https://www.jiuhuashan.gov.cn/file_cz/54/202506/202506269aaa0b14711f440284eefd14e047a66e.pdf" target="_blank" rel="noopener">\u4E5D\u534E\u5C71\u5B98\u65B9\u5730\u8D28\u516C\u56ED\u89C4\u5212</a> \xB7 <a href="https://doi.org/10.5194/essd-16-5357-2024" target="_blank" rel="noopener">3D-GloBFP \u5EFA\u7B51\u9AD8\u5EA6\uFF08Che \u7B49 2024\uFF0CCC BY 4.0\uFF09</a>\uFF0C\u4EC5\u7528\u4E8E\u540C\u7247\u533A\u5185\u697C\u5C42\u9AD8\u4F4E\u6392\u5E8F \xB7 \u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u516C\u5F00\u9875\u9762\uFF08\u9010\u6761\u94FE\u63A5\u89C1\u5730\u70B9\u5361\u7247\uFF09</p><p>\u8865\u5145\u5EFA\u7B51\u7531 Qian Shi \u7B49\u7684\u4E1C\u4E9A\u5EFA\u7B51\u6570\u636E\u7ECF Overture \u63D0\u4F9B\uFF0C\u539F\u59CB\u6570\u636E\u4E3A <a href="https://doi.org/10.5281/zenodo.8174931" target="_blank" rel="noopener">CC BY 4.0</a>\uFF1B\u672C\u9879\u76EE\u505A\u4E86\u88C1\u526A\u3001\u53BB\u91CD\u4E0E\u5C4B\u9876\u91CD\u5EFA\u3002\u5B98\u65B9\u7167\u7247\u4E0E\u516C\u5F00\u7167\u7247\u4EC5\u7528\u4E8E\u5F52\u7EB3\u5916\u89C2\u89C4\u5F8B\uFF0C\u672A\u4F5C\u4E3A\u8D34\u56FE\u3002</p>`}function OS(i,t,{W:e,D:n}){let{longitude:s,latitude:r,accuracy:a}=i;if(![s,r,a].every(Number.isFinite)||Math.abs(s)>180||Math.abs(r)>90||a<0)return null;let{origin:o,kx:h,ky:c}=t;if(!o||![o.lon,o.lat,h,c,e,n].every(Number.isFinite)||h<=0||c<=0||e<=0||n<=0)return null;let u=(s-o.lon)*h,d=(o.lat-r)*c;return{x:u,z:d,accuracy:a,inside:Math.abs(u)<=e/2&&Math.abs(d)<=n/2}}function i1({geo:i,terrain:t,onChange:e,geolocation:n=navigator.geolocation,secure:s=window.isSecureContext,doc:r=document,win:a=window,now:o=Date.now,schedule:h=setInterval,unschedule:c=clearInterval,maxAccuracy:u=100,maxAge:d=3e4,retainAge:g=12e4,retryAfter:m=6e4,maxRetryAfter:y=24e4}){let v=!1,f=!1,x=null,A=0,M=null,P="",C=0,T=null,I=0,q=m,R=0,E=null,ot=!1,dt=null,Ot=5e3,J=()=>T&&o()-C<=g?T:null,lt=()=>T&&o()-C<=d;function vt(Ve,je=null,Pe=!1){let Ye=Ve!==P;P=Ve;let tt=je&&E?.point&&Math.hypot(je.x-E.point.x,je.z-E.point.z)<1&&Math.ceil(je.accuracy/10)===Math.ceil(E.point.accuracy/10);!Ye&&E?.enabled===v&&E.fresh===Pe&&(!je&&!E.point||tt)||(E={state:P,point:je,enabled:v,changed:Ye,fresh:Pe},e(E))}function Kt(){A++,x!==null&&(n.clearWatch(x),x=null)}function Ut(){dt=null,Kt(),M!==null&&(c(M),M=null)}function Vt(){T=null,C=0,R=0,ot=!1,Ot=5e3}function Ft(){!ot&&dt===null&&(dt=o()+Ot)}function jt(){v&&(v=!1,Ut(),Vt(),vt("off"))}function Me(){dt=null,Kt(),I=o();let Ve=A;vt("waiting",J());try{let je=n.watchPosition(Pe=>{if(Ve!==A||!v||r.hidden)return;if(I=o(),!Number.isFinite(Pe.timestamp)||o()-Pe.timestamp>d||Pe.timestamp>o()+5e3){Ft(),vt("stale",J());return}let Ye=OS(Pe.coords,i,t);if(!Ye){Ft(),vt("unavailable",J());return}if(Ye.accuracy>u){R++,(Ye.accuracy>u*2||R>=3)&&(T=null,C=0),vt(Ye.accuracy>=1e3?"approximate":"inaccurate",J());return}R=0,q=m,ot=!0,dt=null,Ot=5e3,T=Ye.inside?Ye:null,C=Pe.timestamp,vt(Ye.inside?"inside":"outside",T,!!T)},Pe=>{Ve!==A||!v||r.hidden||(Pe.code===1?(v=!1,Ut(),Vt(),vt("denied")):(Ft(),vt(Pe.code===3?"timeout":"unavailable",J())))},{enableHighAccuracy:!0,maximumAge:0,timeout:15e3});Ve===A&&v?x=je:n.clearWatch(je)}catch{v=!1,Ut(),Vt(),vt("unavailable")}}function Ct(){if(!v||r.hidden)return;if(dt!==null){o()>=dt&&(Ot=Math.min(6e4,Ot*2),Me());return}let Ve=J();P==="inside"&&!lt()?vt("stale",Ve):E?.point&&!Ve&&vt(P),o()-I>=q&&(q=Math.min(y,q*2),Me())}function oe(){M=h(Ct,5e3),Me()}function ue(){if(!(v||f)){if(!s){vt("insecure");return}if(!n){vt("unsupported");return}Vt(),q=m,v=!0,r.hidden?vt("paused"):oe()}}function be(){v&&(Ut(),r.hidden?vt("paused",J()):oe())}function Te(){v&&jt()}return r.addEventListener("visibilitychange",be),a.addEventListener("pagehide",Te),{start:ue,stop:jt,get enabled(){return v},destroy(){jt(),f=!0,r.removeEventListener("visibilitychange",be),a.removeEventListener("pagehide",Te)}}}var FS=Rg(),Fd=()=>matchMedia("(max-width:820px), (max-width:960px) and (orientation:landscape) and (max-height:520px)").matches,Ln=Fd(),nr=Ln||matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,Nr=[{name:"\u6D41\u7545",dpr:1,pbr:!1,blur:!1,hiShapes:!1,forest:0,bamboo:!1,trunkDist:0,detailDist:450,landmarkDist:2600,labelCap:16,shadows:!1},{name:"\u6807\u51C6",dpr:1.5,pbr:!1,blur:!1,hiShapes:!1,forest:1,bamboo:!0,trunkDist:1400,detailDist:900,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u9AD8\u6E05",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:2600,detailDist:2600,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u6781\u81F4",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:1e9,detailDist:1e9,landmarkDist:4e3,labelCap:null,shadows:!0}],Bd=nr?2:3,hi=+(ao.get("autoTier")??(nr?1:3));hi>=0&&hi<=Bd||(hi=nr?1:3);var _r=!1,Fl=matchMedia("(prefers-reduced-motion:reduce)").matches,BS=matchMedia("(hover:hover) and (pointer:fine)");function r1(i){let t=kt("#loading");t.hidden=!1,t.classList.remove("done"),t.classList.add("failed"),kt("#load-text").textContent=i;let e=kt("#reload");e.hidden=!1,e.onclick=()=>location.reload()}addEventListener("gesturestart",i=>i.preventDefault());function zS(){let i=kt("#reload");i.hidden||kt("#loading").classList.contains("failed")||(i.hidden=!0,kt("#load-text").textContent="\u8BFB\u53D6\u5730\u5F62\u4E0E\u771F\u5B9E\u5EFA\u7B51\u8F6E\u5ED3")}var s1=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i)));try{await kS()}catch(i){console.error(i),r1(/webgl/i.test(i.message)?"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u5730\u56FE\uFF08WebGL \u4E0D\u53EF\u7528\uFF09\u3002\u8BF7\u6362\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\uFF1B\u5728\u5FAE\u4FE1\u91CC\u53EF\u70B9\u53F3\u4E0A\u89D2\u201C\xB7\xB7\xB7\u201D\uFF0C\u9009\u201C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u201D\u3002":"\u5730\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"+i.message)}async function kS(){let i=["data/terrain.json?v=20261005-public-places","data/geodata.json?v=20261014-resident-half-court"],[t,e]=window.__JIUHUA_DATA__||await(window.__JIUHUA_PREFETCH__||Promise.all(i.map(async l=>{let p=await fetch(l);if(!p.ok)throw new Error(l);return p.json()})));zS(),e.water=e.water.filter(l=>!(l.kind==="stream"&&l.pts.every(p=>p[0]>=-1900&&p[0]<=-1195&&p[1]>=-165&&p[1]<=230)));for(let l of e.water){let p=l.pts;if(l.kind!=="river"||Math.hypot(p[0][0]+1226,p[0][1]+159)>5)continue;let _=p.findIndex(b=>b[1]<-761.7);if(_>0){let b=p[_-1],w=p[_],L=(-761.7-b[1])/(w[1]-b[1]);l.pts=[[b[0]+(w[0]-b[0])*L,-761.7],...p.slice(_)]}}e.areas.push({kind:"plaza",ring:[[-1338,-60],[-1372,10],[-1398,-1],[-1370,-70]]}),lm(e),e.roads.push({id:"lane-hushan-plaza",name:"",kind:"alley",width:1.5,drape:!0,pts:[[-1341.3,-48.2],[-1376,0]]}),e.roads.push({id:"lane-hushan-huacheng",name:"",kind:"alley",width:1.5,pts:[[-1376,0],[-1386,27],[-1385,56],[-1378,64],[-1357,101],[-1350.5,108],[-1350.5,114.5],[-1355.8,120.5],[-1355,126],[-1352,133],[-1349.5,140]]}),e.roads.push({id:"lane-police",name:"",kind:"alley",width:2,pts:[[-1408.5,-146.8],[-1424,-140],[-1450,-128.5],[-1475,-117],[-1481,-116.5],[-1487.5,-110]]}),e.roads.push({id:"lane-huacheng",name:"",kind:"alley",width:1.2,pts:[[-1330.4,238.6],[-1330.4,226.5],[-1330.6,224.6],[-1334.5,222.3],[-1341.5,219.6],[-1344.6,211],[-1347.6,205.6],[-1348.4,201]]});let{W:n,D:s,N:r}=t,a=Uint8Array.from(atob(t.h),l=>l.charCodeAt(0)),o=new DataView(a.buffer),h=new Float32Array(r*r);for(let l=0;l<h.length;l++)h[l]=o.getUint16(l*2,!0)/4;let c=1.6,u=c,d=rm(h).min;for(let l=0;l<h.length;l++)h[l]=d+(h[l]-d)*c;let g=l=>d+(l-d)/c;for(let l of e.buildings)l.base=d+(l.base-d)*c;function m(l,p){let _=yi((l+n/2)/n*(r-1),0,r-1.001),b=yi((p+s/2)/s*(r-1),0,r-1.001),w=_|0,L=b|0,N=_-w,W=b-L;return(h[L*r+w]*(1-N)+h[L*r+w+1]*N)*(1-W)+(h[(L+1)*r+w]*(1-N)+h[(L+1)*r+w+1]*N)*W}let y=e.places.find(l=>l.model?.kind==="entrance-checkpoint"),v=$g(y,m);function f(l,p){let _=m(l,p);return v?v.height(l,p,_):_}let x=new Rl({antialias:!(nr&&devicePixelRatio>=2),alpha:!0,powerPreference:"high-performance"});document.documentElement.classList.toggle("lite",!Nr[hi].blur);let A=()=>Math.min(devicePixelRatio,_r?.8:Nr[hi].dpr),M=new eu(A()),P=!1,C=0,T=()=>M.pixelRatio(P),I=()=>Nr[hi].shadows&&!Ln&&!nr;function q(l=!1,p=performance.now()){P=l;let _=T();Math.abs(x.getPixelRatio()-_)<.01||(x.setPixelRatio(_),C=p)}x.setPixelRatio(T()),x.outputColorSpace=Fn,x.toneMapping=_d,x.toneMappingExposure=1,x.shadowMap.enabled=I(),x.shadowMap.type=xd,kt("#stage").appendChild(x.domElement),x.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),r1("\u8BBE\u5907\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\uFF0C\u4E09\u7EF4\u753B\u9762\u5DF2\u505C\u6B62\u3002\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u70B9\u201C\u91CD\u65B0\u52A0\u8F7D\u201D\u3002")});let R=new $h;R.domElement.className="labels",kt("#stage").appendChild(R.domElement);let E=new An;E.matrixWorldAutoUpdate=!1;let ot=[],dt=!0,Ot=0,J=0,lt=!0,vt=[],Kt=0,Ut=new mh;Ut.fog=new ph("#f4dcc0",2e-4);let Vt=()=>{Ut.fog.density=.13/yi(ue.position.distanceTo(be.target),600,2e4)},Ft=new An,jt=new An,Me=new An,Ct=new An,oe=new An;Ut.add(Ft),Ft.add(jt,Me,Ct,oe);let ue=new Vi(43,1,.7,32e3),be=Mg(ue,kt("#stage"),W1);be.enableDamping=!0,be.dampingFactor=.075,Ut.add(new Uh("#fff6e8","#7a8a70",1.1));let Te=new Nh("#fff0d6",2.6);Te.position.set(-2600,1900,-1500),Te.castShadow=I(),Te.shadow.mapSize.set(4096,4096),Object.assign(Te.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:10,far:6500}),Te.shadow.bias=-1e-4,Te.shadow.normalBias=.7,Ut.add(Te,Te.target);let Ve=l=>new un(l),je=["roughness","metalness","roughnessMap","metalnessMap","envMapIntensity"],Pe=l=>{let p={...l};for(let _ of je)delete p[_];return p},Ye=(()=>{let l=new xh(new Uint8Array([168,168,168,255,214,214,214,255,255,255,255,255]),3,1);return l.minFilter=l.magFilter=Ai,l.needsUpdate=!0,l})();function tt(l={}){let p=new Lh({...Pe(l),gradientMap:Ye});return p.userData.params=l,p}let Se=["side","transparent","opacity","depthWrite","depthTest","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","vertexColors","map","emissiveMap","emissiveIntensity","fog","toneMapped","flatShading","name"];function ee(l,p){if(l.isMeshToonMaterial||!l.userData.params||l.isMeshStandardMaterial===p)return l;if(l.userData.twin)return l.userData.twin;let _=p?new Ph(l.userData.params):new Ih(Pe(l.userData.params));for(let b of Se)b in l&&b in _&&(_[b]=l[b]);return _.color?.copy(l.color),_.emissive?.copy(l.emissive),_.onBeforeCompile=l.onBeforeCompile,_.userData.params=l.userData.params,_.userData.twin=l,l.userData.twin=_,_}let bt=(l,p={})=>tt({color:l,roughness:.9,metalness:0,...p}),ne={},ze=null;function Le(l){return ne[l]??=l?{leaf:Wa(),pine:new so(1,1,6),trunk:new Gi(.18,.3,1,4,1,!0),bamboo:Wa(),lantern:new Wi(.24,10,8)}:{leaf:Wa(),pine:new so(1,1,6,1,!0),trunk:new Gi(.18,.3,1,3,1,!0),bamboo:Wa(),lantern:Wa().scale(.24,.24,.24)}}let O=bt("#b9b7a4"),D=bt("#594937"),pt=bt("#e0a83a",{roughness:.67}),me=bt("#c0452f"),xe=bt("#77889a"),fe=bt("#466266",{roughness:.3,metalness:.15}),qe=new Mi(1,1,1),Re=new Gi(1,1,1,8);function re(l,p,_,b,w,L,N,W){let H=new Je(qe,W);return H.position.set(p,_+L/2,b),H.scale.set(w,L,N),H.castShadow=!0,H.receiveShadow=!0,l.add(H),H}function ke(l,p,_,b,w,L,N){let W=new Je(Re,N);return W.position.set(p,_+L/2,b),W.scale.set(w,L,w),W.castShadow=!0,l.add(W),W}let ln=new Map;function he(l,p,_="#777865"){let b=ln.get(l);b||(b={p:[],c:[]},ln.set(l,b));let w=Ve(_);for(let L=1;L<p.length;L++)b.p.push(...p[L-1],...p[L]),b.c.push(w.r,w.g,w.b,w.r,w.g,w.b)}let gn=new Map,K=l=>{if(typeof l!="string")return Ve(l);let p=gn.get(l);return p||gn.set(l,p=Ve(l)),p};class Bt{constructor(){this.p=[],this.c=[],this.uv=[],this.ids=[]}tri(p,_,b,w="#ffffff",L=null,N=-1){this.p.push(p[0],p[1],p[2],_[0],_[1],_[2],b[0],b[1],b[2]);let W=K(w),H=W.r,U=W.g,Q=W.b;this.c.push(H,U,Q,H,U,Q,H,U,Q),L?this.uv.push(L[0][0],L[0][1],L[1][0],L[1][1],L[2][0],L[2][1]):this.uv.push(p[0]/8,p[2]/8,_[0]/8,_[2]/8,b[0]/8,b[2]/8),this.ids.push(N)}quad(p,_,b,w,L,N=null,W=-1){this.tri(p,_,b,L,N?[N[0],N[1],N[2]]:null,W),this.tri(p,b,w,L,N?[N[0],N[2],N[3]]:null,W)}mesh(p,_){let b=new Rn;b.setAttribute("position",new Qe(this.p,3)),b.setAttribute("color",new Qe(this.c,3)),b.setAttribute("uv",new Qe(this.uv,2)),b.computeVertexNormals();let w=new Je(b,p);return w.castShadow=!0,w.receiveShadow=!0,w.userData.triangleIds=this.ids,_.add(w),w}}let ve=l=>l*l*(3-2*l),nt=(()=>{let l=Ii(4711),p=256,_=new Float32Array(p*p);for(let w=0;w<_.length;w++)_[w]=l();let b=(w,L)=>{let N=Math.floor(w),W=Math.floor(L),H=w-N,U=L-W,Q=ve,X=(k,$)=>_[($&255)*p+(k&255)];return(X(N,W)*(1-Q(H))+X(N+1,W)*Q(H))*(1-Q(U))+(X(N,W+1)*(1-Q(H))+X(N+1,W+1)*Q(H))*Q(U)};return(w,L)=>.55*b(w/400+31,L/400+17)+.3*b(w/160+5,L/160+93)+.15*b(w/60+71,L/60+3)})(),mt=(l,p,_)=>_<100||_>1310?0:yi((nt(l,p)-.42)/.2,0,1),Jt=nr?1024:2048,de=document.createElement("canvas");de.width=de.height=Jt;let Zt=de.getContext("2d"),ct=(l,p)=>[(l+n/2)/n*Jt,(p+s/2)/s*Jt],G=document.createElement("canvas");G.width=G.height=1024;let Tt=G.getContext("2d"),$t=(l,p)=>[(l+n/2)/n*1024,(p+s/2)/s*1024];function ie(l,p,_,b=!1){l.beginPath(),p.forEach((w,L)=>{let N=_(...w);L?l.lineTo(...N):l.moveTo(...N)}),b&&l.closePath()}let le=Zt.createImageData(Jt,Jt),De=Ii(23),te=new V,Ie=new V(-.72,.53,-.42).normalize();for(let l=0;l<Jt;l++)for(let p=0;p<Jt;p++){let _=(p/Jt-.5)*n,b=(l/Jt-.5)*s,w=f(_,b),L=f(_+30,b),N=f(_-30,b),W=f(_,b+30),H=f(_,b-30),U=(L-N)/60,Q=(W-H)/60,X=yi(-(L+N+W+H-4*w)/900*14,-.22,.22);te.set(-U,1,-Q).normalize();let k=g(w),$=1/Math.sqrt(1+(U*U+Q*Q)/(c*c)),j=yi((1-$-.27)*2.8,0,.67)*(k>720?1:.35),at=(De()-.5)*10,ft=Math.sin(_*.008)*Math.cos(b*.007)*4,Dt=yi((k-430)/760,0,1),ut=Dt+(Math.floor(Dt*5)+ve(Math.min(1,Math.max(0,(Dt*5%1-.35)/.3)))-Dt*5)/5*.6,Xt=yi(1-ut*2,0,1),qt=yi(ut*2-1,0,1),St=Math.max(0,te.dot(Ie)),F=[0,1,2].map(it=>[136,184,96][it]*Xt+[86,146,74][it]*(1-Xt-qt)+[108,146,92][it]*qt+ft),rt=(.55+.55*St)*(1+X),yt=(l*Jt+p)*4;{let it=mt(_,b,k)*(1-j*1.4),xt=.82+.3*nt(_*7.3,b*7.3);if(it>0)for(let ht=0;ht<3;ht++)F[ht]+=([44,104,62][ht]*xt-F[ht])*ve(Math.min(1,it))*.78}for(let it=0;it<3;it++)le.data[yt+it]=(F[it]*(1-j)+[200,190,164][it]*j)*rt+[6,4,-6][it]*St+[-6,-2,8][it]*(1-St)+at;le.data[yt+3]=255}Zt.putImageData(le,0,0);for(let l of e.areas)["residential","religious","parking","water","grass","meadow","plaza","site"].includes(l.kind)&&(ie(Zt,l.ring,ct,!0),Zt.fillStyle={residential:"#b7b6a0",religious:"#bdb9a6",parking:"#92998f",water:"#4fa6d8",grass:"#849268",meadow:"#899767",plaza:"#b9b4a1",site:"#a9a89c"}[l.kind],Zt.fill(),["residential","religious","parking","water","plaza","site"].includes(l.kind)&&(ie(Tt,l.ring,$t,!0),Tt.fill()));Zt.lineJoin="round";for(let l of e.buildings)l.style==="rural"||l.style==="tiantai"||(ie(Zt,l.ring,ct,!0),Zt.strokeStyle="#a9a797",Zt.lineWidth=Math.max(1.2,7/n*Jt),Zt.stroke());for(let l of e.buildings)ie(Zt,l.ring,ct,!0),Zt.fillStyle="#bcbcaf",Zt.fill(),ie(Tt,l.ring,$t,!0),Tt.fill(),Tt.lineWidth=3,Tt.stroke();for(let l of e.roads)ie(Tt,l.pts,$t),Tt.lineWidth=Math.max(2,(l.width+7)/n*1024),Tt.stroke();for(let l of e.water)ie(Zt,l.pts,ct),Zt.strokeStyle="#4a9fd0",Zt.lineWidth=l.kind==="river"?3:1,Zt.stroke(),ie(Tt,l.pts,$t),Tt.lineWidth=5,Tt.stroke();let He=Tt.getImageData(0,0,1024,1024).data,Fe=(l,p)=>{let[_,b]=$t(l,p).map(Math.floor);return _<0||b<0||_>=1024||b>=1024||He[(b*1024+_)*4+3]>0},sn=nr?2048:4096,mn=document.createElement("canvas");mn.width=mn.height=sn;let dn=mn.getContext("2d"),Cn=new es(mn);Cn.flipY=!1,Cn.generateMipmaps=!1,Cn.minFilter=Cn.magFilter=gs;let Tn=new es(de);Tn.colorSpace=Fn,Tn.anisotropy=x.capabilities.getMaxAnisotropy();let Gn=new ts(n,s,r-1,r-1).rotateX(-Math.PI/2);for(let l=0;l<h.length;l++)Gn.attributes.position.setY(l,h[l]);Gn.computeVertexNormals();let ui=new Je(Gn,bt("#ffffff",{map:Tn}));ui.receiveShadow=!0,Ft.add(ui),v&&Ft.add(Zg(v,zd,n,s,bt("#ffffff",{map:Tn})));let ns={o:new Bn(0,0,1,0),s:new Bn(1,0,1,0)},is=v?{o:new Bn(...v.origin,v.fz,-v.fx),s:new Bn(-18,18,-14,14)}:{o:new Bn(0,0,1,0),s:new Bn(1,0,1,0)},Nn=(l,p)=>{let _=ns.o,b=ns.s,w=l-_.x,L=p-_.y,N=w*_.z+L*_.w,W=w*_.w-L*_.z;return N>b.x-3&&N<b.y+3&&W>b.z-3&&W<b.w+3};{let l=document.createElement("canvas");l.width=l.height=256;let p=l.getContext("2d"),_=p.createImageData(256,256),b=Ii(7),w=(U,Q)=>{let X=new Float32Array((U+1)*(U+1)),k=Ii(Q);for(let $=0;$<X.length;$++)X[$]=k();return($,j)=>{let at=$*U,ft=j*U,Dt=Math.floor(at),ut=Math.floor(ft),Xt=at-Dt,qt=ft-ut,St=rt=>rt*rt*(3-2*rt),F=(rt,yt)=>X[yt%U*(U+1)+rt%U];return(F(Dt,ut)*(1-St(Xt))+F(Dt+1,ut)*St(Xt))*(1-St(qt))+(F(Dt,ut+1)*(1-St(Xt))+F(Dt+1,ut+1)*St(Xt))*St(qt)}},L=w(64,11),N=w(16,12),W=w(8,13);for(let U=0;U<256;U++)for(let Q=0;Q<256;Q++){let X=Q/256,k=U/256,$=(U*256+Q)*4,j=.55*L(X,k)+.45*b();_.data[$]=j*255,_.data[$+1]=(.6*N(X,k)+.4*W(X,k))*255,_.data[$+2]=128,_.data[$+3]=255}p.putImageData(_,0,0);let H=new es(l);H.wrapS=H.wrapT=no,H.anisotropy=8,ui.material.onBeforeCompile=U=>{U.uniforms.detailMap={value:H},U.uniforms.roadMask={value:Cn},U.uniforms.terrainWD={value:new ge(n,s)},U.uniforms.cutO={value:ns.o},U.uniforms.cutS={value:ns.s},U.uniforms.checkpointO={value:is.o},U.uniforms.checkpointS={value:is.s},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vDetailPos=(modelMatrix*vec4(transformed,1.0)).xyz;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;uniform sampler2D detailMap;uniform vec4 cutO;uniform vec4 cutS;uniform sampler2D roadMask;uniform vec2 terrainWD;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(texture2D(roadMask,vDetailPos.xz/terrainWD+.5).r>.5)discard;
{vec2 dq=vDetailPos.xz-cutO.xy;float cu=dot(dq,cutO.zw),cv=dot(dq,vec2(cutO.w,-cutO.z));if(cu>cutS.x&&cu<cutS.y&&cv>cutS.z&&cv<cutS.w)discard;}`).replace("#include <map_fragment>",`#include <map_fragment>
{float near=smoothstep(1600.0,150.0,length(vDetailPos-cameraPosition));float fine=texture2D(detailMap,vDetailPos.xz/7.0).r;float mid=texture2D(detailMap,vDetailPos.xz/61.0).g;diffuseColor.rgb*=mix(1.0,0.74+0.38*fine+0.22*(mid-0.5),near);}`);let Q=U.fragmentShader;U.fragmentShader=Q.replace("uniform vec4 cutS;","uniform vec4 cutS;uniform vec4 checkpointO;uniform vec4 checkpointS;").replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{vec2 dq=vDetailPos.xz-checkpointO.xy;float cu=dot(dq,checkpointO.zw),cv=dot(dq,vec2(-checkpointO.w,checkpointO.z));if(cu>checkpointS.x&&cu<checkpointS.y&&cv>checkpointS.z&&cv<checkpointS.w)discard;}`)},ui.material.needsUpdate=!0}let En=new Bt,$i=[];for(let l=0;l<r;l++)$i.push([l,0]);for(let l=1;l<r;l++)$i.push([r-1,l]);for(let l=r-2;l>=0;l--)$i.push([l,r-1]);for(let l=r-2;l>=0;l--)$i.push([0,l]);for(let l=1;l<$i.length;l++){let[p,_]=$i[l-1],[b,w]=$i[l],L=-n/2+p*n/(r-1),N=-s/2+_*s/(r-1),W=-n/2+b*n/(r-1),H=-s/2+w*s/(r-1);En.quad([L,h[_*r+p],N],[W,h[w*r+b],H],[W,d-90,H],[L,d-90,N],"#8f8974")}{let l=En.mesh(bt("#ffffff",{vertexColors:!0,side:pn}),Ft),p=l.geometry.attributes.position,_=l.geometry.attributes.color,b=Ve("#6c6f5c"),w=Ve("#f3d6b2"),L=new un;for(let N=0;N<p.count;N++)L.copy(b).lerp(w,p.getY(N)<d-80?1:0),_.setXYZ(N,L.r,L.g,L.b);l.castShadow=l.receiveShadow=!1}kt("#load-text").textContent="\u6309\u771F\u5B9E\u8F6E\u5ED3\u91CD\u5EFA\u5C4B\u9876\u3001\u7A97\u6237\u548C\u6CBF\u8857\u7ACB\u9762",await s1();function z(l){let p=document.createElement("canvas");p.width=p.height=256;let _=p.getContext("2d");_.fillStyle=l==="roof"?"#e4e2da":"#e6e3d9",_.fillRect(0,0,256,256);let b=Ii(l==="roof"?44:98);for(let L=0;L<3500;L++)_.fillStyle=`rgba(${b()>.5?"255,255,255":"50,55,44"},${b()*.07})`,_.fillRect(b()*256,b()*256,1+b()*3,1+b()*2);if(l==="roof"){for(let L=0;L<256;L+=12)_.fillStyle="#e3dfd540",_.fillRect(L,0,3,256),_.fillStyle="#222c2c2c",_.fillRect(L+8,0,2,256);for(let L=0;L<256;L+=20)_.fillStyle="#23333122",_.fillRect(0,L,256,1)}let w=new es(p);return w.wrapS=w.wrapT=no,w.colorSpace=Fn,w.anisotropy=8,w}let gt={"#6A6F72":"#7b8da2","#8A4B35":"#a9483a","#B4623F":"#c9603d","#D9A93A":"#f6c02c","#7A2E26":"#b63a2a","#8C6A3E":"#b98a45","#3D4141":"#6f7f92","#C0582E":"#dc6435"},It={"#F0EEE8":"#fbf4e6","#D8D6CF":"#e6dece","#EAEAE6":"#f5efe2","#D8A035":"#f2b33a","#E4D9C4":"#f3e3c0"},zt=z("roof"),Pt=z("wall"),Ue=new Bt,We=new Bt,rn=new Bt,on=new Bt,fn=new Bt,hn=[],an=[],kn=[],bi=[],ri="overture-6eed6b02-0a6b-40b7-9326-5247a9383063",us=new Set([609757872,609561169,e.buildings.find(l=>l.id===ri)?.osmId,609909704,609909706]);for(let l of e.areas)for(let p of l.frame?.replaces||[])us.add(e.buildings.find(_=>_.id===p)?.osmId);let ni=["#D9A93A","#7A2E26","#C0582E"],yn=e.buildings.filter(l=>l.style==="temple"&&l.area>=240&&(ni.includes(l.roofColor)||l.osmId===609990009));for(let l of yn)us.add(l.osmId);let ir=om,Wn=new Set(Object.values(ir));for(let l of Wn)us.add(l);let fs=[],Go=[],Vs=(l,p)=>{let _=new un(l);return _.offsetHSL(0,0,p),"#"+_.getHexString()};for(let l=0;l<e.buildings.length;l++){let ce=function(Rt){let Wt=-(Rt[0]-qt)*Xt+(Rt[1]-St)*ut;return b+rt*yi(1-Math.abs(Wt)/F,0,1)},p=e.buildings[l];if(us.has(p.osmId))continue;let _=p.ring,b=p.base+p.wallHeight,w=Ii(p.osmId),L=w(),N=p.style==="temple",W=It[p.wallColor]||p.wallColor||(p.precinct==="\u767E\u5C81\u5BAB"?"#e8dfc2":p.kind==="temple"?p.roofColor==="gold"?"#cdb787":"#e6dbc1":"#ebe6d9"),H=gt[p.roofColor]||(p.roofColor?.startsWith("#")?p.roofColor:p.roofColor==="gold"?"#c1a14e":"#5b6062"),U=Vs(H,(L-.5)*.06),Q=p.levels||2,X=(p.wallHeight-.35)/Q,k=!!p.lattice,$=(p.eave??.5)*1.6,j=k?"#2f2721":"#56676a",at=k?"#3a3029":"#687675",ft=0;_.forEach((Rt,Wt)=>{let ye=_[(Wt+1)%_.length];ft+=Rt[0]*ye[1]-ye[0]*Rt[1]});let Dt=new Set(p.partyEdges||[]);for(let Rt=0;Rt<_.length;Rt++){let en=function(zn,Xn,wn,Ms,ss,Zn,na=.035,sl=null,hc=!1){let ia=Wt[0]+pe*Xn+et*na,Ni=Wt[1]+se*Xn+Ht*na,Ji=Ms/2,rs=hc?Ne:pe,br=hc?Ke:se;zn.quad([ia-rs*Ji,wn,Ni-br*Ji],[ia+rs*Ji,wn,Ni+br*Ji],[ia+rs*Ji,wn+ss,Ni+br*Ji],[ia-rs*Ji,wn+ss,Ni-br*Ji],Zn,sl)},Wt=_[Rt],ye=_[(Rt+1)%_.length],_e=Math.hypot(ye[0]-Wt[0],ye[1]-Wt[1]);if(_e<.1)continue;let Z=Math.min(p.base,f(...Wt)-.12),Et=Math.min(p.base,f(...ye)-.12),wt=N?p.base+.5:Math.min(p.base+.5,Z+1.2),Nt=N?p.base+.5:Math.min(p.base+.5,Et+1.2);if(Ue.quad([Wt[0],wt,Wt[1]],[ye[0],Nt,ye[1]],[ye[0],b,ye[1]],[Wt[0],b,Wt[1]],W,[[0,wt/8],[_e/8,Nt/8],[_e/8,b/8],[0,b/8]],l),(wt-Z>.25||Nt-Et>.25)&&rn.quad([Wt[0],Z,Wt[1]],[ye[0],Et,ye[1]],[ye[0],Nt,ye[1]],[Wt[0],wt,Wt[1]],"#9c9a93",null,l),Dt.has(Rt))continue;let et=(ft>0?1:-1)*(ye[1]-Wt[1])/_e,Ht=(ft>0?-1:1)*(ye[0]-Wt[0])/_e,pe=(ye[0]-Wt[0])/_e,se=(ye[1]-Wt[1])/_e,Ne=Ht,Ke=-et,cr=Rt===p.front&&p.frontDist!=null&&p.frontDist<14,Ds=p.shopfront&&cr&&_e>2.4;if(_e>2.4){let zn=Math.max(1,Math.floor(_e/(N?3.1:3.3))),Xn=N?0:-Math.floor((p.base+.35-Math.min(wt,Nt))/X);for(let wn=Xn;wn<Q;wn++)if(!(wn===0&&Ds))for(let Ms=0;Ms<zn;Ms++){if(Rt!==p.front||wn!==Q-1||Ms%2)continue;let ss=(Ms+.5)*_e/zn,Zn=p.base+.35+wn*X+(wn===0?.95:.8),na=Math.min(1.75,X*.54),sl=N?1.3:k?1.1:1.4;wn<0&&Zn<wt+(Nt-wt)*ss/_e+.35||en(on,ss,Zn,sl,na,(Ms+wn)%3?j:at,.055)}if(Rt===p.front&&!Ds&&!N&&_e>3&&(en(on,_e/2,p.base+.33,1.3,2.35,"#3a342d",.07),p.lanterns))for(let wn of[-1.15,1.15])fs.push([Wt[0]+pe*(_e/2+wn)+et*.45,p.base+2.45,Wt[1]+se*(_e/2+wn)+Ht*.45])}if(Ds){let zn=Math.max(1,Math.floor(_e/3.2)),Xn=_e/zn;for(let wn=0;wn<zn;wn++){let Ms=(wn+.5)*Xn;en(on,Ms,p.base+.42,Xn-.42,2.3,wn%2?"#2b2622":"#322b25",.06),p.lanterns&&wn<4&&fs.push([Wt[0]+pe*(Ms-Xn/2+.3)+et*.62,p.base+2.55,Wt[1]+se*(Ms-Xn/2+.3)+Ht*.62])}en(fn,_e/2,p.base+2.78,_e-.1,.42,p.style==="oldStreet"?"#7b2d22":"#6d5a45",.07)}}let[ut,Xt]=p.axis,[qt,St]=p.rectCenter,F=Math.max(.8,p.depth/2),rt=p.roofRise;if([541482372,538484526,538484527,538484528,609990014,609990009].includes(p.osmId))continue;let it=(Rt,Wt)=>[Rt/6,Wt/6],xt=p.area/Math.max(1,p.width*p.depth),ht=p.partyGable?.12:$,st=p.partyEave?Math.min($,.15):$;if(p.hip&&xt>.82){let Rt=p.width/2+ht,Wt=p.depth/2+st,ye=b-rt*st/F,_e=Math.max(0,p.width/2-p.depth/2),Z=(se,Ne,Ke)=>[qt+ut*se-Xt*Ne,Ke,St+Xt*se+ut*Ne],Et=Z(-Rt,-Wt,ye),wt=Z(Rt,-Wt,ye),Nt=Z(Rt,Wt,ye),et=Z(-Rt,Wt,ye),Ht=Z(-_e,0,b+rt),pe=Z(_e,0,b+rt);We.quad(Et,wt,pe,Ht,U,[it(-Rt,-Wt),it(Rt,-Wt),it(_e,0),it(-_e,0)],l),We.quad(Nt,et,Ht,pe,U,[it(Rt,Wt),it(-Rt,Wt),it(-_e,0),it(_e,0)],l),We.tri(wt,Nt,pe,Vs(H,-.03),[it(Rt,-Wt),it(Rt,Wt),it(_e,0)],l),We.tri(et,Et,Ht,Vs(H,-.03),[it(-Rt,Wt),it(-Rt,-Wt),it(-_e,0)],l);for(let[se,Ne]of[[Et,wt],[wt,Nt],[Nt,et],[et,Et],[Ht,pe],[Et,Ht],[wt,pe],[Nt,pe],[et,Ht]])hn.push(...se,...Ne);continue}let At=p.horseHead?1:1+2*ht/Math.max(2,p.width),Ce=1+2*st/Math.max(2,p.depth),Lt=Rt=>{let Wt=(Rt[0]-qt)*ut+(Rt[1]-St)*Xt,ye=-(Rt[0]-qt)*Xt+(Rt[1]-St)*ut,_e=Wt*At,Z=ye*Ce;return[qt+ut*_e-Xt*Z,b+rt*(1-Math.abs(Z)/F),St+Xt*_e+ut*Z,_e,Z]};for(let Rt=0;Rt<_.length;Rt++){let Wt=_[Rt],ye=_[(Rt+1)%_.length],_e=-(Wt[0]-qt)*Xt+(Wt[1]-St)*ut,Z=-(ye[0]-qt)*Xt+(ye[1]-St)*ut,Et=Math.hypot(ye[0]-Wt[0],ye[1]-Wt[1]),wt=_e*Z<0;if(wt&&p.horseHead&&Et>4){let et=Et>9?5:3,Ht=et===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let pe=0;pe<et;pe++){let se=pe/et,Ne=(pe+1)/et,Ke=[Wt[0]+(ye[0]-Wt[0])*se,Wt[1]+(ye[1]-Wt[1])*se],en=[Wt[0]+(ye[0]-Wt[0])*Ne,Wt[1]+(ye[1]-Wt[1])*Ne],cr=b+(rt+.95)*Ht[pe]+.25,Ds=Math.max(ce(Ke),ce(en))+.45,zn=Math.max(cr,Ds);Ue.quad([Ke[0],b,Ke[1]],[en[0],b,en[1]],[en[0],zn,en[1]],[Ke[0],zn,Ke[1]],W,null,l);let Xn=-(ye[1]-Wt[1])/Et*.3,wn=(ye[0]-Wt[0])/Et*.3;fn.quad([Ke[0]-Xn,zn-.04,Ke[1]-wn],[en[0]-Xn,zn-.04,en[1]-wn],[en[0],zn+.2,en[1]],[Ke[0],zn+.2,Ke[1]],"#3e4144"),fn.quad([Ke[0],zn+.2,Ke[1]],[en[0],zn+.2,en[1]],[en[0]+Xn,zn-.04,en[1]+wn],[Ke[0]+Xn,zn-.04,Ke[1]+wn],"#3e4144")}continue}let Nt=[Wt];if(wt){let et=_e/(_e-Z);Nt.push([Wt[0]+(ye[0]-Wt[0])*et,Wt[1]+(ye[1]-Wt[1])*et])}Nt.push(ye);for(let et=1;et<Nt.length;et++){let Ht=Nt[et-1],pe=Nt[et];Ue.quad([Ht[0],b,Ht[1]],[pe[0],b,pe[1]],[pe[0],ce(pe),pe[1]],[Ht[0],ce(Ht),Ht[1]],W,null,l)}}for(let Rt of p.roofTriangles){let Wt=Rt.map(Lt);We.tri(...Wt.map(ye=>ye.slice(0,3)),U,Wt.map(ye=>it(ye[3],ye[4])),l)}for(let Rt=0;Rt<_.length;Rt++){let Wt=Lt(_[Rt]),ye=Lt(_[(Rt+1)%_.length]);hn.push(Wt[0],Wt[1]+.06,Wt[2],ye[0],ye[1]+.06,ye[2])}}let Ga=Ue.mesh(bt("#ffffff",{vertexColors:!0,map:Pt,side:pn}),jt),Di=We.mesh(bt("#ffffff",{vertexColors:!0,map:zt,side:pn}),jt);if(kn.push(rn.mesh(bt("#ffffff",{vertexColors:!0,side:pn}),jt)),bi.push(on.mesh(bt("#ffffff",{vertexColors:!0,roughness:.4,metalness:.05,side:pn}),jt)),fn.mesh(bt("#ffffff",{vertexColors:!0,side:pn}),jt),kn.push(Ga,Di),fs.length){let l=ze=new Dr(Le(Nr[hi].hiShapes).lantern,tt({color:"#c8261c",emissive:"#8a1208",emissiveIntensity:.55,roughness:.5}),fs.length),p=new xi;fs.forEach((_,b)=>{p.position.set(..._),p.scale.set(1,1.25,1),p.updateMatrix(),l.setMatrixAt(b,p.matrix)}),jt.add(l),bi.push(l)}if(Go.length){let l=new Dr(new Mi(.8,.55,.3),bt("#d8d8d2",{roughness:.6}),Go.length),p=new xi;Go.forEach((_,b)=>{p.position.set(_[0],_[1],_[2]),p.rotation.set(0,_[3],0),p.updateMatrix(),l.setMatrixAt(b,p.matrix)}),jt.add(l)}let sr=new Rn;sr.setAttribute("position",new Qe(hn,3)),jt.add(new Lo(sr,new io({color:"#2b2420",transparent:!0,opacity:.9})));function ds(l,p,_,b,w,L,N,W=xe,{hip:H=!1,upturn:U=!1}={}){let Q=new Bt,X=w/2,k=L/2,$=H?Math.max(1,X-k*.8):X,j=[p-X,_+(U?.6:0),b-k],at=[p+X,_+(U?.6:0),b-k],ft=[p+X,_+(U?.6:0),b+k],Dt=[p-X,_+(U?.6:0),b+k],ut=[p-$,_+N,b],Xt=[p+$,_+N,b];Q.quad(j,at,Xt,ut,"#ffffff"),Q.quad(Dt,ut,Xt,ft,"#ffffff"),Q.tri(j,ut,Dt,"#ffffff"),Q.tri(at,ft,Xt,"#ffffff");let qt=W.clone();if(qt.map=zt,qt.side=pn,Q.mesh(qt,l),he(l,[ut,Xt],W===pt?"#ba9144":"#5b6459"),U)for(let[St,F,rt,yt]of[[p-X,b-k,-1,-1],[p+X,b-k,1,-1],[p-X,b+k,-1,1],[p+X,b+k,1,1]])he(l,[[St-rt*3,_+.03,F-yt*1.8],[St,_+.6,F],[St+rt*.65,_+1.05,F+yt*.5]],"#71694c")}function fi(l,p,_){let b=new An;return b.position.set(l,f(l,p),p),b.userData.landmark=_,b.userData.placeId=hl(_),jt.add(b),an.push(b),b}function vr(l,p,_,b){let w=Math.atan2(_,b),L=Math.cos(w),N=Math.sin(w);return{rot:w,wp:(W,H)=>[l+W*L+H*N,p-W*N+H*L]}}function _n(l,p,_,b,w,L,N,W){let H=(k,$,j)=>[[0,0],[k/8,0],[k/8,j/8],[0,j/8]],U=w-b,Q=_-p,X=N-L;l.quad([p,b,N],[_,b,N],[_,w,N],[p,w,N],W,H(Q,0,U)),l.quad([_,b,L],[p,b,L],[p,w,L],[_,w,L],W,H(Q,0,U)),l.quad([_,b,N],[_,b,L],[_,w,L],[_,w,N],W,H(X,0,U)),l.quad([p,b,L],[p,b,N],[p,w,N],[p,w,L],W,H(X,0,U)),l.quad([p,w,N],[_,w,N],[_,w,L],[p,w,L],W,[[p/8,N/8],[_/8,N/8],[_/8,L/8],[p/8,L/8]])}let Cs=new Map;{let l=e.buildings.find(p=>p.name==="\u5316\u57CE\u5BFA");if(l){let[p,_]=l.rectCenter,{rot:b,wp:w}=vr(p,_,-l.axis[0],-l.axis[1]),L=l.depth/2,N=l.width/2,W=l.width/58.75,H=fi(p,_,"\u5316\u57CE\u5BFA");H.rotation.y=b;let U=H.position.y,Q=It[l.wallColor]||l.wallColor||"#fbf4e6",X=gt[l.roofColor]||l.roofColor||"#7b8da2",k="#3e4144",$="#4a4f50",j=new Bt,at=new Bt,ft=new Bt,Dt=(yt,it,xt)=>{let ht=xt===Math.max?-1e9:1e9;for(let st=0;st<=4;st++)for(let At=-2;At<=2;At++)ht=xt(ht,f(...w(At*L/2,yt+(it-yt)*st/4)));return ht-U},ut=[{name:"\u7075\u5B98\u6BBF",hall:8,court:3.75,doc:3.7,h:6,rise:2.4,wing:2.6},{name:"\u5929\u738B\u6BBF",hall:9.5,court:4.5,doc:5.2,h:6.4,rise:2.85,wing:2.6},{name:"\u5927\u96C4\u5B9D\u6BBF",hall:11.5,court:7.5,doc:6.4,h:8,rise:3.45,wing:3},{name:"\u85CF\u7ECF\u697C",hall:14,court:0,doc:9.1,h:10.5,rise:4.2}],Xt=f(...w(0,N+6))-U,qt=N,St=-1e9;for(let yt of ut){yt.front=qt,yt.hallBack=qt-yt.hall*W,yt.back=yt.hallBack-yt.court*W,qt=yt.back,yt.y=Math.max(Xt+yt.doc,Dt(yt.back,yt.front,Math.max)+.3,St),St=yt.y;let it=Dt(yt.back,yt.front,Math.min)-1.2;_n(ft,-L,L,it,yt.y,yt.back,yt.front,"#b9b7a4")}let F=.8;for(let[yt,it]of ut.entries()){let xt=it.hallBack,ht=it.front,st=(xt+ht)/2,At=(ht-xt)/2,Ce=it.y+it.h,Lt=Ce+it.rise,ce=Ce-it.rise*F/At,Rt=Math.hypot(At+F,Lt-ce);_n(j,-L,L,it.y,Ce,xt,ht,Q);for(let Z of[-1,1])j.tri([Z*L,Ce,xt],[Z*L,Ce,ht],[Z*L,Lt,st],Q,[[0,0],[At/4,0],[At/8,it.rise/8]]);at.quad([-L,ce,ht+F],[L,ce,ht+F],[L,Lt,st],[-L,Lt,st],X,[[-L/6,0],[L/6,0],[L/6,Rt/6],[-L/6,Rt/6]]),at.quad([L,ce,xt-F],[-L,ce,xt-F],[-L,Lt,st],[L,Lt,st],X,[[L/6,0],[-L/6,0],[-L/6,Rt/6],[L/6,Rt/6]]),_n(ft,-L,L,Lt-.12,Lt+.32,st-.22,st+.22,$);let Wt=it.hall>9?5:3,ye=Wt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let Z of[-1,1])for(let Et=0;Et<Wt;Et++){let wt=xt+(ht-xt)*Et/Wt,Nt=xt+(ht-xt)*(Et+1)/Wt,et=Ce+(it.rise+.95)*ye[Et]+.3,Ht=Z*L-Z*.36,pe=Z*L+Z*.06,se=Z*L-Z*.48,Ne=Z*L+Z*.18;_n(j,Math.min(Ht,pe),Math.max(Ht,pe),Ce,et,wt,Nt,Q),_n(ft,Math.min(se,Ne),Math.max(se,Ne),et,et+.2,wt-.06,Nt+.06,k)}let _e=ht+.06;if(yt===0){for(let Z of[-L*.46,0,L*.46]){let Et=Z?2.6:3.3,wt=Z?3.7:4.5,Nt=new Ur;Nt.moveTo(-Et/2,0),Nt.lineTo(Et/2,0),Nt.lineTo(Et/2,wt-Et/2),Nt.absarc(0,wt-Et/2,Et/2,0,Math.PI,!1),Nt.lineTo(-Et/2,0);let et=new Je(new Nl(Nt,14),D);et.position.set(Z,it.y+.02,_e),H.add(et)}_n(ft,-2.2,2.2,it.y+4.9,it.y+5.7,_e,_e+.12,"#2b2622");for(let Z of[-L*.7,-L*.23,L*.23,L*.7]){let Et=new Je(new Wi(.42,10,7),me);Et.position.set(Z,Ce-.75,ht+.55),Et.scale.y=1.22,H.add(Et)}}else if(yt===1){_n(ft,-1.8,1.8,it.y,it.y+3.4,_e-.02,_e+.06,"#3a2a1f");for(let Z of[-1,1])_n(ft,Z*5.2-1.1,Z*5.2+1.1,it.y+1.4,it.y+3.2,_e-.02,_e+.05,"#3a3029")}else if(yt===2){for(let Et=0;Et<=5;Et++){let wt=-L+1.2+Et*(2*L-2.4)/5;ke(H,wt,it.y,ht+.42,.2,it.h-.1,me)}for(let Et=0;Et<5;Et++){let wt=-L+1.2+(Et+.5)*(2*L-2.4)/5,Nt=(2*L-2.4)/5-.5;_n(ft,wt-Nt/2,wt+Nt/2,it.y+.2,it.y+it.h*.72,_e-.02,_e+.05,"#8a3a2a");for(let et=1;et<4;et++)_n(ft,wt-Nt/2,wt+Nt/2,it.y+.2+et*it.h*.18-.04,it.y+.2+et*it.h*.18+.04,_e,_e+.08,"#4a2a20")}_n(ft,-2,2,Ce-1.3,Ce-.5,_e+.05,_e+.14,"#2b2622")}else{for(let Z of[ht+.05,xt-.05])for(let Et=0;Et<3;Et++)for(let wt=0;wt<5;wt++){let Nt=-L+(wt+.5)*2*L/5,et=it.y+.9+Et*3.3;_n(ft,Nt-.85,Nt+.85,et,et+1.7,Z-.03,Z+.03,"#3a2a1f"),_n(ft,Nt-.04,Nt+.04,et,et+1.7,Z-.05,Z+.05,"#5a4633")}for(let Z=1;Z<3;Z++)_n(ft,-L,L,it.y+Z*3.3+.2,it.y+Z*3.3+.38,ht,ht+.45,"#5a4633")}if(it.court>0){let Z=it.back,Et=it.hallBack,wt=it.wing;for(let se of[-1,1]){let Ne=se*L,Ke=se*(L-wt),en=yt===2?3.2:3.6,cr=it.y+en+1.1,Ds=it.y+en-.1;_n(j,Math.min(Ne,Ke),Math.max(Ne,Ke),it.y,it.y+en,Z+.02,Et-.02,Q),_n(j,Math.min(Ne,Ne-se*.3),Math.max(Ne,Ne-se*.3),it.y+en,cr,Z+.02,Et-.02,Q),at.quad([Ne,cr,Z],[Ne,cr,Et],[Ke-se*.6,Ds,Et],[Ke-se*.6,Ds,Z],X,[[Z/6,0],[Et/6,0],[Et/6,(wt+.6)/6],[Z/6,(wt+.6)/6]]);let zn=Ke-se*.05;if(yt===2)for(let Xn=0;Xn<4;Xn++){let wn=Z+(Et-Z)*(Xn+.5)/4;_n(ft,Math.min(zn,zn-se*.18),Math.max(zn,zn-se*.18),it.y+.3,it.y+2.3,wn-.55,wn+.55,"#77736a")}else for(let Xn=0;Xn<2;Xn++){let wn=Z+(Et-Z)*(Xn+.5)/2;_n(ft,Math.min(zn,zn-se*.06),Math.max(zn,zn-se*.06),it.y+1,it.y+2.6,wn-.7,wn+.7,"#3a3029")}}let Nt=ut[yt+1],et=Nt.y-it.y,Ht=Math.max(1,Math.ceil(et/.18)),pe=Math.min(.32,(Et-Z)*.7/Ht);for(let se=0;se<Ht;se++)_n(ft,-3,3,it.y-.05,Nt.y-se*et/Ht,Z+se*pe,Z+(se+1)*pe,"#c2bfb0")}}{let yt=ut[0],it=f(...w(0,N+3))-U,xt=yt.y-it;if(xt>.25){let ht=Math.ceil(xt/.17),st=.33;for(let At=0;At<ht;At++)_n(ft,-4.5,4.5,Math.min(it,Xt)-1,yt.y-(At+1)*xt/ht,N+At*st,N+(At+1)*st,"#c2bfb0");for(let At of[-1,1])_n(ft,At*5.4-.5,At*5.4+.5,it,it+.7,N+ht*st-1.1,N+ht*st-.1,"#9f9d92"),_n(ft,At*5.4-.35,At*5.4+.35,it+.7,it+1.8,N+ht*st-.95,N+ht*st-.25,"#9f9d92")}}j.mesh(bt("#ffffff",{vertexColors:!0,map:Pt,side:pn}),H),at.mesh(bt("#ffffff",{vertexColors:!0,map:zt,side:pn}),H),ft.mesh(bt("#ffffff",{vertexColors:!0,side:pn}),H),Cs.set("\u5316\u57CE\u5BFA",U+ut[2].y+ut[2].h+ut[2].rise);let rt=e.places.find(yt=>yt.n==="\u5316\u57CE\u5BFA");rt&&(rt.modelNote="\u6A21\u578B\u6309 OpenStreetMap \u5B9E\u6D4B\u5360\u5730\uFF08\u7EA6 59 \xD7 20 \u7C73\uFF0C\u8F74\u7EBF\u671D\u5411\u653E\u751F\u6C60\uFF09\u590D\u539F\u56DB\u8FDB\u9662\u843D\uFF1A\u7075\u5B98\u6BBF\u3001\u5929\u738B\u6BBF\u3001\u5927\u96C4\u5B9D\u6BBF\u3001\u85CF\u7ECF\u697C\uFF0C\u8FDB\u6DF1\u6309\u5B98\u65B9\u89C4\u5212\u6BD4\u4F8B\u7F29\u653E\uFF0C\u53F0\u57FA\u9010\u8FDB\u5347\u9AD8 3.7 / 1.5 / \u7EA6 1.2 / 2.7 \u7C73\uFF1B\u7B2C\u4E09\u3001\u56DB\u8FDB\u4E4B\u95F4\u4E3A\u7891\u5ECA\u9662\u3002\u5355\u4F53\u7ACB\u9762\u4E0E\u7EC6\u90E8\u4E3A\u8FD1\u4F3C\u3002")}}{let l=e.buildings.find(_=>_.id===ri),p=e.places.find(_=>_.n==="\u8089\u8EAB\u5B9D\u6BBF");if(l&&p){let[_,b]=l.rectCenter,{rot:w,wp:L}=vr(_,b,-l.axis[0],-l.axis[1]),N=l.depth,W=l.width,H=fi(_,b,"\u8089\u8EAB\u5B9D\u6BBF");H.rotation.y=w;let U=H.position.y,Q=bt("#55606a",{roughness:.7,metalness:.25}),X=-1e9,k=1e9;for(let qt=-2;qt<=2;qt++)for(let St=-2;St<=2;St++){let F=f(...L(qt*N/4,St*W/4));X=Math.max(X,F),k=Math.min(k,F)}let $=X-U+.9,j=N-3.6,at=W-3.6;re(H,0,k-U-1,0,N+1.2,$-(k-U-1),W+1.2,O),re(H,0,$,0,j,6.2,at,me),ds(H,0,$+6.2,0,N+1.2,W+1.2,2.4,Q,{hip:!0,upturn:!0}),re(H,0,$+6.2,0,j*.72,4.6,at*.72,me),ds(H,0,$+10.8,0,j*.72+2.6,at*.72+2.6,3.6,Q,{hip:!0,upturn:!0});let ft=[...Array(6)].map((qt,St)=>-(N/2-.45)+St*(N-.9)/5),Dt=[1,2,3,4].map(qt=>-(W/2-.45)+qt*(W-.9)/5);for(let qt of[-1,1]){for(let St of ft)ke(H,St,$,qt*(W/2-.45),.22,6.2,O);for(let St of Dt)ke(H,qt*(N/2-.45),$,St,.22,6.2,O)}for(let qt of[-j/3,0,j/3])re(H,qt,$+.1,at/2+.02,j/3-.5,4.3,.1,D);re(H,0,$+4.8,at/2+.08,2.6,.8,.12,pt);let ut=f(...L(0,W/2+2.5))-U,Xt=$-ut;if(Xt>.2){let qt=Math.ceil(Xt/.17);for(let St=0;St<qt;St++)re(H,0,ut-.6,W/2+.6+St*.32+.16,6,$-(St+1)*Xt/qt-(ut-.6),.32,O)}Cs.set("\u8089\u8EAB\u5B9D\u6BBF",U+$+14.4),p.modelNote="\u6309\u5B98\u65B9\u63CF\u8FF0\u590D\u539F\u5317\u5411\u5165\u53E3\u3001\u7EA2\u5899\u3001\u6DF1\u8272\u94C1\u74E6\u91CD\u6A90\u6B47\u5C71\u3001\u7EA6 15 \u7C73\u6BBF\u9AD8\u4E0E 20 \u6839\u5916\u56F4\u77F3\u67F1\uFF1B\u4E3B\u6BBF\u843D\u5728\u5730\u56FE\u70B9\u4F4D\u5904\u7684\u5F71\u50CF\u8BC6\u522B\u8F6E\u5ED3\u4E0A\uFF0C\u4E24\u4FA7\u9EC4\u5899\u914D\u6BBF\u6309\u5404\u81EA\u8F6E\u5ED3\u5EFA\u6A21\u3002\u6BBF\u4F53\u6BD4\u4F8B\u4E0E\u53F0\u9636\u4E3A\u8FD1\u4F3C\u3002"}}function di(l,p,_,{repeat:b=!1}={}){let w=document.createElement("canvas");w.width=l,w.height=p,_(w.getContext("2d"),l,p);let L=new es(w);return L.colorSpace=Fn,L.anisotropy=8,b&&(L.wrapS=L.wrapT=no),L}function Ps(l,p,_,b,w,L,N,{back:W=!1,emissive:H=0}={}){let U=new Je(new ts(w,L),tt({map:N,roughness:.6,emissive:H?"#ffffff":"#000000",emissiveMap:H?N:null,emissiveIntensity:H}));return U.position.set(p,_+L/2,b),W&&(U.rotation.y=Math.PI),l.add(U),U}let iu='"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';function zd(l,p){let _=yi((l+n/2)/n*(r-1),0,r-1.001),b=yi((p+s/2)/s*(r-1),0,r-1.001),w=_|0,L=b|0,N=_-w,W=b-L,H=h[L*r+w],U=h[L*r+w+1],Q=h[(L+1)*r+w],X=h[(L+1)*r+w+1];return N+W<=1?H+N*(U-H)+W*(Q-H):X+(1-N)*(Q-X)+(1-W)*(U-X)}function oi(l,p){let _=zd(l,p);return v?v.height(l,p,_):_}function kd(l,p,_,b,w=3.5,L=[]){let N=Ks.triangulateShape(p.map(U=>new ge(U[0],U[1])),L.map(U=>U.map(Q=>new ge(Q[0],Q[1])))),W=p.concat(...L),H=(U,Q,X)=>{if(Math.max(Math.hypot(U[0]-Q[0],U[1]-Q[1]),Math.hypot(Q[0]-X[0],Q[1]-X[1]),Math.hypot(X[0]-U[0],X[1]-U[1]))>w){let $=(Dt,ut)=>[(Dt[0]+ut[0])/2,(Dt[1]+ut[1])/2],j=$(U,Q),at=$(Q,X),ft=$(X,U);H(U,j,ft),H(j,Q,at),H(ft,at,X),H(j,at,ft);return}(Q[1]-U[1])*(X[0]-U[0])-(Q[0]-U[0])*(X[1]-U[1])<0&&([Q,X]=[X,Q]),l.tri([U[0],oi(...U)+_,U[1]],[Q[0],oi(...Q)+_,Q[1]],[X[0],oi(...X)+_,X[1]],b)};for(let[U,Q,X]of N)H(W[U],W[Q],W[X])}function Hd(l){let p=0;return l.forEach((_,b)=>{let w=l[(b+1)%l.length];p+=_[0]*w[1]-w[0]*_[1]}),p>0?1:-1}function Vd(l,p,{h:_=.3,w:b=.35,co:w="#a39e91"}={}){let L=Hd(p);for(let N=0;N<p.length;N++){let W=p[N],H=p[(N+1)%p.length],U=Math.hypot(H[0]-W[0],H[1]-W[1]);if(U<.05)continue;let Q=Math.ceil(U/2.5),X=-L*(H[1]-W[1])/U*b,k=L*(H[0]-W[0])/U*b;for(let $=0;$<Q;$++){let j=[W[0]+(H[0]-W[0])*$/Q,W[1]+(H[1]-W[1])*$/Q],at=[W[0]+(H[0]-W[0])*($+1)/Q,W[1]+(H[1]-W[1])*($+1)/Q],ft=oi(...j),Dt=oi(...at),ut=[j[0]+X,j[1]+k],Xt=[at[0]+X,at[1]+k],qt=oi(...ut),St=oi(...Xt);l.quad([j[0],ft-.25,j[1]],[at[0],Dt-.25,at[1]],[at[0],Dt+_,at[1]],[j[0],ft+_,j[1]],w),l.quad([j[0],ft+_,j[1]],[at[0],Dt+_,at[1]],[Xt[0],St+_,Xt[1]],[ut[0],qt+_,ut[1]],w),l.quad([ut[0],qt+_,ut[1]],[Xt[0],St+_,Xt[1]],[Xt[0],St+.08,Xt[1]],[ut[0],qt+.08,ut[1]],w)}}}{let l=e.areas.filter(_=>_.kind==="plaza"),p=e.areas.find(_=>_.id==="r4-plaza-lawn");if(l.length){let _=di(512,512,(U,Q)=>{let X=Ii(311),k=64;U.fillStyle="#7f7a70",U.fillRect(0,0,Q,Q);for(let $=0;$<16;$++)for(let j=-1;j<9;j++){let at=X(),ft=j*k+$%2*k/2,Dt=$*k/2,ut=((Math.floor((ft+k/4)/256)+Math.floor(Dt/256))%2+2)%2,Xt=ut?[172,166,153]:[188,182,168];U.fillStyle=`rgb(${Xt[0]+at*18|0},${Xt[1]+at*16|0},${Xt[2]+at*14|0})`,U.fillRect(ft+1.5,Dt+1.5,k-3,k/2-3)}U.fillStyle="#857f73",U.fillRect(0,0,Q,32),U.fillRect(0,0,32,Q),U.fillStyle="#c9c2b0",U.fillRect(0,32,Q,5),U.fillRect(32,0,5,Q),U.fillRect(0,0,Q,3),U.fillRect(0,0,3,Q);for(let $=0;$<12e3;$++)U.fillStyle=`rgba(${X()<.5?"255,255,255":"40,40,36"},${X()*.1})`,U.fillRect(X()*Q,X()*Q,1.5,1.5)},{repeat:!0}),b=new Bt,w=new Bt,L=(U,Q)=>{let X=!1;for(let k=0,$=Q.length-1;k<Q.length;$=k++){let j=Q[k],at=Q[$];j[1]>U[1]!=at[1]>U[1]&&U[0]<(at[0]-j[0])*(U[1]-j[1])/(at[1]-j[1])+j[0]&&(X=!X)}return X};for(let U of l)kd(b,U.ring,.16,"#ffffff",3.5,p&&p.ring.every(Q=>L(Q,U.ring))?[p.ring]:[]),Vd(w,U.ring);let N=b.mesh(bt("#ffffff",{map:_,roughness:.93}),Ft);if(N.castShadow=!1,p){let U=di(256,256,(F,rt)=>{let yt=Ii(77);F.fillStyle="#6f8b4f",F.fillRect(0,0,rt,rt);for(let it=0;it<6e3;it++)F.fillStyle=`rgba(${yt()<.5?"150,180,100":"50,80,40"},${.25*yt()})`,F.fillRect(yt()*rt,yt()*rt,1,2+yt()*3)},{repeat:!0}),Q=new Bt;kd(Q,p.ring,.24,"#ffffff",1.5);let X=Q.mesh(bt("#ffffff",{map:U,roughness:1}),Ft);X.castShadow=!1,Vd(w,p.ring,{h:.4,w:.3,co:"#b3ad9f"});let k=p.ring,$=[k.reduce((F,rt)=>F+rt[0],0)/k.length,k.reduce((F,rt)=>F+rt[1],0)/k.length],j=[k[1][0]-k[0][0],k[1][1]-k[0][1]],at=[k[2][0]-k[1][0],k[2][1]-k[1][1]],ft=Math.hypot(...j),Dt=Math.hypot(...at),ut=[j[0]/ft,j[1]/ft],Xt=[at[0]/Dt,at[1]/Dt],qt=[];for(let F=0;F<=128;F++){let rt=F/128*Math.PI*2;qt.push([$[0]+ut[0]*Math.cos(rt)*ft*.36+Xt[0]*Math.sin(rt)*Dt*.4,$[1]+ut[1]*Math.cos(rt)*ft*.36+Xt[1]*Math.sin(rt)*Dt*.4])}let St=new Bt;for(let F=1;F<qt.length;F++){let rt=qt[F-1],yt=qt[F],it=Math.hypot(yt[0]-rt[0],yt[1]-rt[1]),xt=-(yt[1]-rt[1])/it*.8,ht=(yt[0]-rt[0])/it*.8;St.quad([rt[0]-xt,oi(rt[0]-xt,rt[1]-ht)+.45,rt[1]-ht],[yt[0]-xt,oi(yt[0]-xt,yt[1]-ht)+.45,yt[1]-ht],[yt[0]+xt,oi(yt[0]+xt,yt[1]+ht)+.45,yt[1]+ht],[rt[0]+xt,oi(rt[0]+xt,rt[1]+ht)+.45,rt[1]+ht],"#c9c3b2")}St.mesh(bt("#ffffff",{vertexColors:!0,roughness:.95,side:pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Ft)}w.mesh(bt("#ffffff",{vertexColors:!0,roughness:.9,side:pn}),Ft);let W=[];for(let U of l){let Q=Hd(U.ring),X=8;for(let k=0;k<U.ring.length;k++){let $=U.ring[k],j=U.ring[(k+1)%U.ring.length],at=Math.hypot(j[0]-$[0],j[1]-$[1]);if(at<.05)continue;let ft=-Q*(j[1]-$[1])/at,Dt=Q*(j[0]-$[0])/at;for(let ut=X;ut<at;ut+=16){let Xt=$[0]+(j[0]-$[0])*ut/at+ft*1.2,qt=$[1]+(j[1]-$[1])*ut/at+Dt*1.2;W.push([Xt,oi(Xt,qt)+.16,qt])}X=((X-at)%16+16)%16}}if(W.length){let U=new xi,Q=new Dr(new Gi(.07,.11,4.2,6),bt("#34383a",{roughness:.5,metalness:.4}),W.length),X=new Dr(new Mi(.46,.62,.46),tt({color:"#f3e2b8",emissive:"#ffcf7a",emissiveIntensity:.45,roughness:.5}),W.length),k=new Dr(new so(.42,.34,4),bt("#2f3333"),W.length);W.forEach(($,j)=>{U.rotation.set(0,Math.PI/4,0),U.position.set($[0],$[1]+2.1,$[2]),U.updateMatrix(),Q.setMatrixAt(j,U.matrix),U.position.set($[0],$[1]+4.45,$[2]),U.updateMatrix(),X.setMatrixAt(j,U.matrix),U.position.set($[0],$[1]+4.93,$[2]),U.updateMatrix(),k.setMatrixAt(j,U.matrix)});for(let $ of[Q,X,k])$.castShadow=!0,oe.add($)}let H=e.places.find(U=>U.n==="\u795E\u5149\u5CAD\u5E7F\u573A");H&&(Cs.set(H.n,f(H.x,H.z)+3),H.modelNote="\u5E7F\u573A\u94FA\u88C5\u3001\u8DEF\u7F18\u3001\u706F\u67F1\u4E0E\u897F\u5317\u89D2\u8349\u576A\u6309\u536B\u661F\u5F71\u50CF\u793A\u610F\u590D\u539F\uFF1B\u94FA\u5730\u7EB9\u6837\u4E0E\u706F\u5177\u6837\u5F0F\u4E3A\u793A\u610F\u3002")}}for(let l of e.roads){if(l.model!=="stair")continue;let[p,_]=l.pts,b=Math.hypot(_[0]-p[0],_[1]-p[1]),w=l.width/2,L=.4,N=w-L,{rot:W,wp:H}=vr(p[0],p[1],(_[0]-p[0])/b,(_[1]-p[1])/b),U=fi(p[0],p[1],"\u4E09\u89D2\u6D32\u8F66\u7AD9");U.rotation.y=W;let Q=U.position.y,X=(rt,yt)=>{let[it,xt]=H(rt,yt);return Math.max(f(it,xt),oi(it,xt))},k=.25,$=Math.ceil(b/k),j=[];for(let rt=0;rt<=$;rt++){let yt=-1e9;for(let it=-w;it<=w+.01;it+=w/3)yt=Math.max(yt,X(it,Math.min(b,rt*k)));j.push(yt+.06)}for(let rt=$-1;rt>=0;rt--)j[rt]=Math.max(j[rt],j[rt+1]);let at=j[0],ft=j[$],Dt=Math.max(1,Math.round((at-ft)/.15)),ut=(at-ft)/Dt,Xt=bt("#bdb8aa",{roughness:.85}),qt=bt("#9d998b",{roughness:.9}),St=bt("#d2cdc0",{roughness:.8});for(let rt=0,yt=0,it=0;rt<Dt&&it<b;rt++){let xt=at-rt*ut;for(;yt<$&&j[yt]>xt-ut+1e-6;)yt++;let ht=Math.min(b,Math.max(it+.28,yt*k)),st=(it+ht)/2,At=1e9;for(let ce of[it,st,ht])for(let Rt of[-w,0,w])At=Math.min(At,X(Rt,ce));let Ce=At-.8-Q,Lt=xt-Q;re(U,0,Ce,st,2*N,Lt-Ce,ht-it,Xt);for(let ce of[-1,1])re(U,ce*(N+L/2),Ce,st,L,Lt+.85-Ce,ht-it,qt),re(U,ce*(N+L/2),Lt+.85,st,L+.1,.1,ht-it,St);it=ht}let F=e.places.find(rt=>rt.n==="\u4E09\u89D2\u6D32\u8F66\u7AD9");F&&(F.modelNote="\u8F66\u7AD9\u65C1\u4E0B\u5230\u795E\u5149\u5CAD\u5E7F\u573A\u7684\u53F0\u9636\u6309\u7528\u6237\u8BF4\u660E\u793A\u610F\u590D\u539F\uFF1A\u9AD8\u5DEE\u7EA6 12 \u7C73\uFF08\u5E7F\u573A\u5730\u9762\u5DF2\u6309\u6B64\u4FEE\u6B63\uFF09\uFF1B\u53F0\u9636\u5BBD\u5EA6\u3001\u7EA7\u6570\u548C\u8E0F\u6B65\u5C3A\u5BF8\u4E3A\u4F30\u8BA1\u3002")}{let l=e.buildings.find(_=>_.osmId===609909704),p=e.places.find(_=>_.n==="\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");if(l){let[_,b]=l.rectCenter,w=-l.axis[1],L=l.axis[0];f(_+w*6,b+L*6)>f(_-w*6,b-L*6)&&(w=-w,L=-L);let{rot:N,wp:W}=vr(_,b,w,L),H=fi(_,b,p?p.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");H.rotation.y=N;let U=H.position.y,Q=l.width,X=l.depth,k=-1e9,$=1e9;for(let Z=-3;Z<=3;Z++){k=Math.max(k,f(...W(Z*Q/6,-X/2)),f(...W(Z*Q/6,0)));for(let Et of[-X/2,0,X/2,X/2+4])$=Math.min($,f(...W(Z*Q/6,Et)))}let j=f(...W(0,X/2+3))-U,at=Math.max(k-U+.25,j+1.2),ft=$-U-1.2,Dt=bt("#b3312a",{roughness:.7}),ut=bt("#dcd9cf",{roughness:.6}),Xt=bt("#5d6a74",{roughness:.8}),qt=bt("#2a6184",{roughness:.7}),St=new An;St.position.y=at,H.add(St),re(H,0,ft,(-X/2+2.8)/2,Q-.2,at-ft,2.8+X/2,O);{let Z=at-j,Et=Math.max(1,Math.ceil(Z/.16)),wt=new Bt;for(let Nt=0;Nt<Et;Nt++){let et=at-(Nt+1)*Z/Et,Ht=2.8+Nt*.32;re(H,0,ft,Ht+.16,17,et-ft,.32,ut);for(let pe of[-1,1]){let se=pe*8.72;wt.quad([se-.14*pe,et,Ht],[se-.14*pe,et,Ht+.32],[se-.14*pe,et+.9,Ht+.32],[se-.14*pe,et+.9,Ht],"#e2dfd6"),wt.quad([se+.14*pe,et,Ht],[se+.14*pe,et,Ht+.32],[se+.14*pe,et+.9,Ht+.32],[se+.14*pe,et+.9,Ht],"#d6d3c9"),wt.quad([se-.14,et+.9,Ht],[se+.14,et+.9,Ht],[se+.14,et+.9,Ht+.32],[se-.14,et+.9,Ht+.32],"#eeebe3"),Nt%3===0&&re(H,se,et,Ht+.16,.3,1.15,.3,ut)}}wt.mesh(bt("#ffffff",{vertexColors:!0,roughness:.6,side:pn}),H)}let F=10.7,rt=9,yt=new Ur,it=(Z,Et,wt)=>{yt.lineTo(Z-Et,0),yt.lineTo(Z-Et,wt),yt.absarc(Z,wt,Et,Math.PI,0,!0),yt.lineTo(Z+Et,0)};yt.moveTo(-F,0),it(-6.8,1.9,3.9),it(0,2.7,5.2),it(6.8,1.9,3.9),yt.lineTo(F,0),yt.lineTo(F,rt),yt.lineTo(-F,rt),yt.lineTo(-F,0);let xt=new Je(new Ul(yt,{depth:1.5,bevelEnabled:!1,curveSegments:18}),Dt);xt.position.z=-.2,xt.castShadow=xt.receiveShadow=!0,St.add(xt);for(let[Z,Et,wt]of[[-6.8,1.9,3.9],[0,2.7,5.2],[6.8,1.9,3.9]]){let Nt=new Ur;Nt.moveTo(Z-Et-.32,0),Nt.lineTo(Z-Et-.32,wt),Nt.absarc(Z,wt,Et+.32,Math.PI,0,!0),Nt.lineTo(Z+Et+.32,0),Nt.lineTo(Z+Et,0),Nt.lineTo(Z+Et,wt),Nt.absarc(Z,wt,Et,0,Math.PI,!1),Nt.lineTo(Z-Et,0),Nt.lineTo(Z-Et-.32,0);let et=new Je(new Ul(Nt,{depth:.06,bevelEnabled:!1,curveSegments:18}),bt("#e4ddca",{roughness:.6}));et.position.z=1.3,St.add(et)}for(let Z of[-9.7,-3.8,3.8,9.7])re(St,Z,0,.55,Z*Z>40?2.3:2.5,.7,1.8,ut);let ht=Z=>di(128,700,(Et,wt,Nt)=>{Et.fillStyle="#a52a22",Et.fillRect(0,0,wt,Nt),Et.strokeStyle="#d9b04a",Et.lineWidth=5,Et.strokeRect(8,8,wt-16,Nt-16),Et.fillStyle="#f0c85a",Et.font=`700 70px ${iu}`,Et.textAlign="center",Et.textBaseline="middle",[...Z].forEach((et,Ht)=>Et.fillText(et,wt/2,50+Ht*(Nt-100)/(Z.length-1)))});Ps(St,-3.8,2.95,1.33,1.05,5.85,ht("\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B")),Ps(St,3.8,2.95,1.33,1.05,5.85,ht("\u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0"));let st=di(2048,160,(Z,Et,wt)=>{Z.fillStyle="#1f4f78",Z.fillRect(0,0,Et,wt),Z.fillStyle="#2f8466",Z.fillRect(0,0,Et,26),Z.fillRect(0,wt-26,Et,26),Z.fillStyle="#d8ad45",Z.fillRect(0,26,Et,5),Z.fillRect(0,wt-31,Et,5);let Nt=Ii(5);for(let et=40;et<Et;et+=170){Z.strokeStyle="#e8e4d6",Z.lineWidth=4,Z.beginPath(),Z.arc(et,wt/2,34,0,Math.PI*2),Z.stroke(),Z.fillStyle="#3a7fb0",Z.beginPath(),Z.arc(et,wt/2,26,0,Math.PI*2),Z.fill(),Z.fillStyle="#d8ad45",Z.beginPath(),Z.arc(et,wt/2,9,0,Math.PI*2),Z.fill(),Z.strokeStyle="#d8ad45",Z.lineWidth=5,Z.beginPath(),Z.moveTo(et+48,wt/2);for(let Ht=0;Ht<6;Ht++)Z.quadraticCurveTo(et+58+Ht*14,wt/2+(Ht%2?-22:22)*(.6+Nt()*.4),et+66+Ht*14,wt/2);Z.stroke()}for(let et=0;et<Et;et+=18)Z.fillStyle=et%36?"#f4f1e6":"#c44b3a",Z.fillRect(et,8,10,10),Z.fillRect(et,wt-18,10,10)});re(St,0,rt,.55,2*F+.5,1.75,1.75,qt),Ps(St,0,rt,1.43,2*F+.5,1.75,st),Ps(St,0,rt,-.33,2*F+.5,1.75,st,{back:!0});let At=di(840,250,(Z,Et,wt)=>{Z.fillStyle="#b8862f",Z.fillRect(0,0,Et,wt),Z.fillStyle="#e3bf62",Z.fillRect(10,10,Et-20,wt-20),Z.fillStyle="#161412",Z.fillRect(34,34,Et-68,wt-68),Z.fillStyle="#e6c25e",Z.font=`700 132px ${iu}`,Z.textAlign="center",Z.textBaseline="middle",["\u76E1","\u7121","\u9858","\u884C"].forEach((Nt,et)=>Z.fillText(Nt,Et*(.2+.2*et),wt/2+4))});Ps(St,0,rt+.15,1.5,4.2,1.25,At,{emissive:.12});let Ce=di(512,160,(Z,Et,wt)=>{Z.fillStyle="#2c6a52",Z.fillRect(0,0,Et,wt);for(let Nt=0;Nt<Et;Nt+=64)Z.fillStyle="#1f4f78",Z.fillRect(Nt+6,20,52,70),Z.fillStyle="#d8ad45",Z.fillRect(Nt+26,10,12,90),Z.fillStyle="#8a2f25",Z.fillRect(Nt+4,100,56,40);Z.fillStyle="#d8ad45",Z.fillRect(0,0,Et,6),Z.fillRect(0,wt-6,Et,6)});re(St,0,rt+1.75,.55,6.8,2.55,1.3,qt),Ps(St,0,rt+1.75,1.21,6.8,2.55,Ce),Ps(St,0,rt+1.75,-.11,6.8,2.55,Ce,{back:!0});let Lt=di(180,320,(Z,Et,wt)=>{Z.fillStyle="#c79a3c",Z.fillRect(0,0,Et,wt),Z.fillStyle="#1a1715",Z.fillRect(22,34,Et-44,wt-68),Z.fillStyle="#e6c25e",Z.font=`700 92px ${iu}`,Z.textAlign="center",Z.textBaseline="middle",Z.fillText("\u5C71",Et/2,wt*.33),Z.fillText("\u9580",Et/2,wt*.68)});Ps(St,0,rt+1.95,1.25,.8,1.45,Lt,{emissive:.12});for(let Z of[-1,1])re(St,Z*6.8,rt+1.75,.55,4.8,1.05,1.1,qt),Ps(St,Z*6.8,rt+1.75,1.11,4.8,1.05,Ce);ds(St,0,rt+4.3,.55,9.4,4.8,2.3,Xt,{hip:!0,upturn:!0});for(let Z of[-1,1])ds(St,Z*6.8,rt+2.8,.55,6.4,4.2,1.8,Xt,{hip:!0,upturn:!0}),ds(St,Z*10.4,rt+1.7,.55,3.6,3.8,1.5,Xt,{hip:!0,upturn:!0});{let Z=rt+4.3+2.3,Et=bt("#3d4a44",{roughness:.6,metalness:.2}),wt=new Je(new Wi(.26,12,10),pt);wt.position.set(0,Z+.55,.55),St.add(wt),ke(St,0,Z,.55,.08,.35,pt);for(let Nt of[-1,1]){let et=[];for(let Ne=0;Ne<=12;Ne++){let Ke=Ne/12;et.push(new V(Nt*(.45+Ke*2.1),Z+.12+Math.sin(Ke*Math.PI*2.2)*.22+(1-Ke)*.25,.55))}let Ht=new Je(new Rh(new Io(et),32,.09,6),Et);St.add(Ht);let pe=new Je(new Wi(.16,8,6),Et);pe.position.copy(et[0]),pe.position.y+=.12,St.add(pe);let se=re(St,Nt*2.78,Z-.1,.55,.28,.95,.32,Et);se.rotation.z=-Nt*.25}}let ce=di(128,128,(Z,Et)=>{Z.fillStyle="#22201e",Z.fillRect(0,0,Et,Et);for(let wt of[32,96])for(let Nt of[32,96]){let et=Z.createRadialGradient(wt-5,Nt-5,2,wt,Nt,15);et.addColorStop(0,"#77716a"),et.addColorStop(1,"#2a2724"),Z.fillStyle=et,Z.beginPath(),Z.arc(wt,Nt,13,0,Math.PI*2),Z.fill()}},{repeat:!0});ce.repeat.set(2,2);let Rt=new Ur,Wt=Z=>{let Et=Math.abs(Z);return Et<3.9?6.7+.9*(Z/3.9)**2:5.3+.9*((Et-7.15)/3.25)**2};Rt.moveTo(-10.4,0),Rt.lineTo(10.4,0);for(let Z=0;Z<=80;Z++){let Et=10.4-Z*20.8/80;Rt.lineTo(Et,Wt(Et))}Rt.lineTo(-10.4,0);let ye=new Je(new Nl(Rt,4),tt({map:ce,roughness:.55,metalness:.35,side:pn}));ye.position.z=-1.15,St.add(ye);for(let Z of[-1,1]){let Et=new Je(new Na(.24,.045,6,16),pt);Et.position.set(Z*.75,3.1,-1.08),St.add(Et)}let _e=bt("#cfcbc0",{roughness:.8});for(let Z of[-9.7,-3.8,3.8,9.7]){re(St,Z,0,2.05,1.15,1.25,1.25,ut);let Et=new An;Et.position.set(Z,1.25,2.05),St.add(Et),re(Et,0,0,-.05,.62,.75,.95,_e);let wt=new Je(new Wi(.4,10,8),_e);wt.position.set(0,1.05,.2),wt.scale.set(1,.95,.85),Et.add(wt);let Nt=new Je(new Wi(.47,10,8),_e);Nt.position.set(0,.95,.05),Nt.scale.set(1.05,1,.7),Et.add(Nt);let et=new Je(new Wi(.17,8,6),_e);et.position.set(Z<0?.22:-.22,.1,.42),Et.add(et)}for(let Z of[-1,1])re(St,Z*11.75,0,.1,1.7,4.2,.9,bt("#d6a13a")),re(St,Z*11.75,4.2,.1,2,.32,1.3,Xt);Cs.set(p?p.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8",U+at+17),p&&(p.modelNote="\u95E8\u697C\u6309\u7528\u6237\u63D0\u4F9B\u7684\u5B9E\u666F\u7167\u7247\u590D\u539F\uFF1A\u4E09\u62F1\u7EA2\u8272\u724C\u697C\u3001\u5185\u4FA7\u4E24\u67F1\u91D1\u5B57\u5BF9\u8054\uFF08\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B / \u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0\uFF09\u3001\u5F69\u753B\u989D\u678B\u3001\u4E2D\u533E\u201C\u884C\u9858\u7121\u76E1\u201D\u3001\u4E0A\u90E8\u201C\u5C71\u9580\u201D\u7AD6\u533E\u3001\u4E94\u5EA7\u5C4B\u9876\uFF0C\u62F1\u540E\u4E3A\u9ED1\u8272\u94C1\u9489\u5927\u95E8\uFF0C\u95E8\u524D\u77F3\u72EE\u4E0E\u6C49\u767D\u7389\u680F\u6746\u77F3\u9636\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002")}}{let l=e.buildings.find(b=>b.osmId===609909706),p=e.buildings.find(b=>b.osmId===609909704),_=e.places.find(b=>b.n==="\u8089\u8EAB\u5B9D\u6BBF-\u5730\u85CF\u7985\u5BFA");if(l){let[b,w]=l.rectCenter,L=-l.axis[0],N=-l.axis[1];p&&(p.center[0]-b)*L+(p.center[1]-w)*N<0&&(L=-L,N=-N);let{rot:W,wp:H}=vr(b,w,L,N),U=Math.cos(W),Q=Math.sin(W),X=([et,Ht])=>[(et-b)*U-(Ht-w)*Q,(et-b)*Q+(Ht-w)*U],k=l.ring.map(X),$=k.map(et=>et[0]),j=(Math.max(...$)-Math.min(...$))/2,at=(Math.max(...$)+Math.min(...$))/2,ft=k.filter(et=>Math.abs(et[0]-at)>j*.6),Dt=Math.max(...ft.map(et=>et[1])),ut=Math.min(...ft.map(et=>et[1])),Xt=Math.min(...k.map(et=>et[1])),qt=k.filter(et=>et[1]<ut-.5),St=fi(b,w,_?_.n:"\u5730\u85CF\u7985\u5BFA");St.rotation.y=W;let F=St.position.y,rt=bt("#a8302a",{roughness:.7}),yt=bt("#5d6a74",{roughness:.8}),it=bt("#d6a23c"),xt=bt("#4a2a22"),ht=[],st=1e9;for(let et=0;et<=6;et++)for(let Ht=0;Ht<=6;Ht++){let pe=f(...H(at-j+et*j/3,ut+(Dt-ut)*Ht/6));ht.push(pe),st=Math.min(st,pe)}ht.sort((et,Ht)=>et-Ht);let At=ht[Math.floor(ht.length*.7)]-F+.5,Ce=st-F-1.2,Lt=2*j,ce=Dt-ut,Rt=(Dt+ut)/2;re(St,at,Ce,Rt,Lt+1.6,At-Ce,ce+1.6,O);{let et=f(...H(at,Dt+4))-F,Ht=At-et;if(Ht>.2){let pe=Math.ceil(Ht/.16);for(let se=0;se<pe;se++)re(St,at,Ce,Dt+.8+se*.3+.15,10,At-(se+1)*Ht/pe-Ce,.3,O);for(let se of[-1,1])re(St,at+se*5.3,Ce,Dt+.8+pe*.15,.5,At+.9-Ce,pe*.3,O)}}let Wt=6.8;re(St,at,At,Rt,Lt-4.4,Wt,ce-4.4,it);let ye=di(256,256,(et,Ht)=>{et.fillStyle="#6b2a20",et.fillRect(0,0,Ht,Ht),et.strokeStyle="#3a1a14",et.lineWidth=3;for(let pe=8;pe<Ht;pe+=16)et.beginPath(),et.moveTo(pe,0),et.lineTo(pe,Ht*.7),et.stroke(),et.beginPath(),et.moveTo(0,pe*.7),et.lineTo(Ht,pe*.7),et.stroke();et.fillStyle="#5a221a",et.fillRect(0,Ht*.72,Ht,Ht*.28),et.strokeStyle="#c9a24a",et.lineWidth=4,et.strokeRect(4,4,Ht-8,Ht-8)}),_e=7;for(let et=0;et<_e;et++){let Ht=at-(Lt-4.4)/2+(et+.5)*(Lt-4.4)/_e;Ps(St,Ht,At+.15,Dt-2.2+.03,(Lt-4.4)/_e-.35,Wt*.75,ye)}for(let et=0;et<=8;et++){let Ht=at-Lt/2+.6+et*(Lt-1.2)/8;ke(St,Ht,At,Dt-.6,.3,Wt,rt),ke(St,Ht,At,ut+.6,.3,Wt,rt)}for(let et=1;et<7;et++){let Ht=ut+.6+et*(ce-1.2)/7;ke(St,at-Lt/2+.6,At,Ht,.3,Wt,rt),ke(St,at+Lt/2-.6,At,Ht,.3,Wt,rt)}re(St,at,At+Wt-.9,Dt-.6,Lt-.6,.9,.5,rt),ds(St,at,At+Wt,Rt,Lt+2.4,ce+2.4,3.1,yt,{hip:!0,upturn:!0});let Z=Lt*.6,Et=ce*.55,wt=5.4;re(St,at,At+Wt,Rt,Z,wt,Et,xt);for(let et=0;et<=6;et++)ke(St,at-Z/2+.3+et*(Z-.6)/6,At+Wt+2.2,Rt+Et/2+.25,.24,wt-2.2,rt);for(let et=0;et<6;et++){let Ht=at-Z/2+.3+(et+.5)*(Z-.6)/6;Ps(St,Ht,At+Wt+2.6,Rt+Et/2+.02,(Z-.6)/6-.4,2.2,ye)}let Nt=di(420,140,(et,Ht,pe)=>{et.fillStyle="#c79a3c",et.fillRect(0,0,Ht,pe),et.fillStyle="#1a1715",et.fillRect(16,16,Ht-32,pe-32),et.strokeStyle="#e6c25e",et.lineWidth=3,et.strokeRect(24,24,Ht-48,pe-48)});Ps(St,at,At+Wt+wt-1.6,Rt+Et/2+.35,3.6,1.2,Nt),ds(St,at,At+Wt+wt,Rt,Z+3.4,Et+3.4,3.8,yt,{hip:!0,upturn:!0});{let et=At+Wt+wt+3.8,Ht=bt("#3d4a44",{roughness:.6,metalness:.2}),pe=Math.max(1,(Z+3.4)/2-(Et+3.4)/2*.8);for(let Ne of[-1,1]){let Ke=re(St,at+Ne*pe,et-.15,Rt,.35,1.2,.4,Ht);Ke.rotation.z=-Ne*.25}ke(St,at,et,Rt,.1,.5,pt);let se=new Je(new Wi(.3,12,10),pt);se.position.set(at,et+.75,Rt),St.add(se)}if(qt.length){let et=qt.map(en=>en[0]),Ht=Math.max(...et)-Math.min(...et),pe=(Math.max(...et)+Math.min(...et))/2,se=(ut+Xt)/2,Ne=ut-Xt,Ke=Math.max(...[0,.5,1].map(en=>f(...H(pe,Xt+Ne*en))))-F;re(St,pe,Math.min(Ke,At)-1,se,Ht,Math.max(At,Ke+.3)-Math.min(Ke,At)+1+4.6,Ne,it),ds(St,pe,Math.max(At,Ke+.3)+4.6,se,Ht+1.6,Ne+1.6,2,yt,{hip:!0,upturn:!0})}Cs.set(_?_.n:"\u5730\u85CF\u7985\u5BFA",Math.max(Cs.get(_?.n)??0,F+At+Wt+wt+5)),_&&(_.modelNote="\u5317\u95E8\u540E\u7684\u5927\u6BBF\u6309\u7528\u6237\u6307\u8BA4\uFF08OSM way 609909706\uFF09\u505A\u6210\u91CD\u6A90\u6B47\u5C71\u6BBF\u5802\uFF1A\u77F3\u53F0\u57FA\u3001\u7EA2\u67F1\u56DE\u5ECA\u3001\u6728\u683C\u95E8\u3001\u9EC4\u5899\u3001\u4E0A\u5C42\u6728\u6784\u3002\u6BBF\u540D\u4E0E\u5C3A\u5BF8\u672A\u89C1\u516C\u5F00\u8D44\u6599\uFF0C\u5F62\u5236\u4E3A\u793A\u610F\uFF1B\u9662\u4E2D\u65B9\u4EAD\u6309\u536B\u661F\u5F71\u50CF\u4E0E\u5B9E\u666F\u7167\u7247\u8865\u51FA\u3002");{let[et,Ht]=[-1807,82],pe=fi(et,Ht,_?_.n:"\u5730\u85CF\u7985\u5BFA");pe.rotation.y=W,re(pe,0,-1.2,0,7.6,1.6,7.6,O);for(let Ke of[-1,1])for(let en of[-1,1])ke(pe,Ke*2.9,.4,en*2.9,.22,3.6,rt);re(pe,0,3.6,0,6.4,.45,6.4,bt("#2a6184",{roughness:.7})),ds(pe,0,4.05,0,8.6,8.6,2.8,yt,{hip:!0,upturn:!0});let se=new Je(new Wi(.28,12,10),pt);se.position.set(0,7.2,0),pe.add(se),ke(pe,0,6.8,0,.08,.4,pt);let Ne=bt("#6a5534",{roughness:.45,metalness:.55});ke(pe,0,.4,0,.7,1.1,Ne),ds(pe,0,1.5,0,1.7,1.7,.7,Ne,{hip:!0,upturn:!0})}}}let co=null;{let l=e.areas.find(_=>_.id==="r4-juzhilin-site"),p=e.places.find(_=>_.featured);if(l&&p){let ft=function(S,B,Y,_t,Gt,Yt=256){return di(Yt,Yt,(ae,Ee)=>{let Ze=Ii(S),Xe=[];for(let bn=0;bn<B;bn++)for(let Dn=0;Dn<B;Dn++)Xe.push([(Dn+.12+.76*Ze())*Ee/B,(bn+.12+.76*Ze())*Ee/B,at(Y[Math.floor(Ze()*Y.length)]),.86+.28*Ze()]);let cn=ae.createImageData(Ee,Ee),vn=at(_t);for(let bn=0;bn<Ee;bn++)for(let Dn=0;Dn<Ee;Dn++){let On=1e9,vi=1e9,Es=null;for(let os of Xe){let ur=Math.abs(Dn-os[0]),cl=Math.abs(bn-os[1]);ur=Math.min(ur,Ee-ur),cl=Math.min(cl,Ee-cl);let yc=ur*ur+cl*cl;yc<On?(vi=On,On=yc,Es=os):yc<vi&&(vi=yc)}let ws=(bn*Ee+Dn)*4,Bs=Math.sqrt(vi)-Math.sqrt(On),Gr=(Ze()-.5)*18;if(Bs<Gt)for(let os=0;os<3;os++)cn.data[ws+os]=vn[os]+Gr*.4;else{let os=Es[3]*(Bs<Gt+2.5?.82:1);for(let ur=0;ur<3;ur++)cn.data[ws+ur]=Es[2][ur]*os+Gr}cn.data[ws+3]=255}ae.putImageData(cn,0,0)},{repeat:!0})},Mt=function(S,B,Y,_t,Gt,Yt,ae,Ee=2){if(Y-B<.001||Gt-_t<.001||ae-Yt<.001)return;let Ze=Y-B,Xe=Gt-_t,cn=ae-Yt,vn=new Mi(Ze,Xe,cn),bn=vn.attributes.uv,Dn=[[cn,Xe,Yt,_t],[cn,Xe,Yt,_t],[Ze,cn,B,Yt],[Ze,cn,B,Yt],[Ze,Xe,B,_t],[Ze,Xe,B,_t]];for(let On=0;On<6;On++)for(let vi=0;vi<4;vi++){let Es=On*4+vi;bn.setXY(Es,(bn.getX(Es)*Dn[On][0]+Dn[On][2])/Ee,(bn.getY(Es)*Dn[On][1]+Dn[On][3])/Ee)}vn.translate((B+Y)/2,(_t+Gt)/2,-(Yt+ae)/2),Oi(vn,S)},Ei=function(S,B,Y,_t,Gt,Yt=[[0,0],[1,0],[1,1],[0,1]]){let ae=new Rn,Ee=[B,Y,_t,B,_t,Gt].map(kp).flat(),Ze=[0,1,2,0,2,3].map(Xe=>Yt[Xe]).flat();ae.setAttribute("position",new Qe(Ee,3)),ae.setAttribute("uv",new Qe(Ze,2)),ae.computeVertexNormals(),Oi(ae,S)},ax=function(S,B,Y,_t,Gt=[[0,0],[1,0],[.5,1]]){let Yt=new Rn;Yt.setAttribute("position",new Qe([B,Y,_t].map(kp).flat(),3)),Yt.setAttribute("uv",new Qe(Gt.flat(),2)),Yt.computeVertexNormals(),Oi(Yt,S)},Sr=function(S,B,Y=1.05){for(let _t=1;_t<S.length;_t++){let Gt=S[_t-1],Yt=S[_t],ae=B[_t-1],Ee=B[_t];Ei(hc,[Gt[0],ae,Gt[1]],[Yt[0],Ee,Yt[1]],[Yt[0],Ee+Y,Yt[1]],[Gt[0],ae+Y,Gt[1]]);let Ze=new Mi(1,1,1),Xe=Yt[0]-Gt[0],cn=Yt[1]-Gt[1],vn=Math.hypot(Xe,cn);Ze.scale(vn,.035,.05),Ze.rotateY(Math.atan2(cn,Xe)),Ze.rotateZ(0),Ze.translate((Gt[0]+Yt[0])/2,(ae+Ee)/2+Y,-(Gt[1]+Yt[1])/2),Oi(Ze,ia)}},pi=function(S,B,Y,_t=Ms){ps(_t,S,B,Y,.3,.42,10,.26),ki(_t,S,B+.62,Y+.18,.3,.28,.12)},Ws=function(S,B,Y,_t=.45){ps(Zn,S,B,Y,.05,.7,6),ps(ss,S,B+.7,Y,_t,.05,16)},Hr=function(S,B,Y,_t=.12,Gt=.35,Yt=1){Mt(Ji,S-_t/2,S+_t/2,B,B+Gt,Y-.02,Y+.04*Yt)},_=l.frame,b=_.origin,w=_.u,L=[w[1],-w[0]],N=_.length,W=_.depth,H=_.front,U=-9,Q=(S,B)=>[b[0]+w[0]*S+L[0]*B,b[1]+w[1]*S+L[1]*B],X=f(...Q(3,H))+.25,k=S=>f(...Q(S,H))+.25-X,$=(S,B)=>oi(...Q(S,B))-X;ns.o.set(b[0],b[1],w[0],w[1]),ns.s.set(0,N,H,W);let j=fi(b[0],b[1],p.n);j.position.y=X,j.rotation.y=Math.atan2(-L[0],-L[1]);let at=S=>[parseInt(S.slice(1,3),16),parseInt(S.slice(3,5),16),parseInt(S.slice(5,7),16)],Dt=ft(41,9,["#8e8b84","#7d7a73","#9a968d","#6f6d68","#a8a296"],"#c9c5bb",1.6),ut=ft(57,7,["#a8855f","#94765a","#b99c78","#7f6a55","#c2a784","#8c7b6b"],"#efe9dc",2.4),Xt=di(256,256,(S,B)=>{let Y=Ii(9);for(let _t=0;_t<16;_t++){let Gt=Y();S.fillStyle=`rgb(${104+Gt*18|0},${70+Gt*12|0},${48+Gt*9|0})`,S.fillRect(_t*16,0,16,B),S.fillStyle="#3b2618",S.fillRect(_t*16+14,0,2,B)}for(let _t=0;_t<2500;_t++)S.fillStyle=`rgba(40,22,12,${Y()*.12})`,S.fillRect(Y()*B,Y()*B,1,6+Y()*14)},{repeat:!0}),qt=di(256,256,(S,B)=>{let Y=Ii(13);for(let _t=0;_t<18;_t++){let Gt=_t*B/18;for(let Yt=-(_t*53%120);Yt<B;Yt+=120+_t*31%60){let ae=Y();S.fillStyle=`rgb(${120+ae*22|0},${80+ae*14|0},${60+ae*10|0})`,S.fillRect(Yt,Gt,118+_t*31%60,B/18-1.6)}}for(let _t=0;_t<3e3;_t++)S.fillStyle=`rgba(50,28,18,${Y()*.1})`,S.fillRect(Y()*B,Y()*B,10+Y()*20,1)},{repeat:!0}),St=di(256,256,(S,B)=>{let Y=Ii(21);S.fillStyle="#5e2716",S.fillRect(0,0,B,B);let _t=B/10,Gt=B/8;for(let Yt=0;Yt<8;Yt++)for(let ae=0;ae<10;ae++){let Ee=ae*_t,Ze=Yt*Gt,Xe=Y(),cn=S.createLinearGradient(Ee,0,Ee+_t,0),vn=[184+Xe*20,86+Xe*16,48+Xe*10];cn.addColorStop(0,`rgb(${vn[0]*.55|0},${vn[1]*.55|0},${vn[2]*.55|0})`),cn.addColorStop(.45,`rgb(${vn[0]|0},${vn[1]|0},${vn[2]|0})`),cn.addColorStop(.62,`rgb(${Math.min(255,vn[0]*1.14)|0},${vn[1]*1.12|0},${vn[2]*1.1|0})`),cn.addColorStop(1,`rgb(${vn[0]*.5|0},${vn[1]*.5|0},${vn[2]*.5|0})`),S.fillStyle=cn,S.fillRect(Ee+1,Ze+2,_t-2,Gt-2),S.fillStyle="rgba(40,14,6,.55)",S.fillRect(Ee,Ze,_t,3)}},{repeat:!0}),F=(S,B,Y)=>di(128,128,(_t,Gt)=>{let Yt=Ii(Y);_t.fillStyle=S,_t.fillRect(0,0,Gt,Gt);for(let ae=0;ae<3500;ae++)_t.fillStyle=B[Math.floor(Yt()*B.length)],_t.fillRect(Yt()*Gt,Yt()*Gt,1+Yt()*1.5,1+Yt()*1.5)},{repeat:!0}),rt=F("#cdc2ae",["#e6dccb","#a99b86","#bfb09a","#8f8270"],3),yt=F("#565f6b",["#79828d","#3c434c","#8b939c","#4a525c"],4),it=F("#edebe5",["#f6f4ef","#e2dfd7","#e8e5de"],5),xt=di(128,128,(S,B)=>{S.fillStyle="#d8d3c7",S.fillRect(0,0,B,B),S.strokeStyle="#b8b2a5",S.lineWidth=2;for(let Y=0;Y<=B;Y+=B/2)S.beginPath(),S.moveTo(Y,0),S.lineTo(Y,B),S.stroke(),S.beginPath(),S.moveTo(0,Y),S.lineTo(B,Y),S.stroke()},{repeat:!0}),ht=di(256,192,(S,B,Y)=>{let _t=S.createLinearGradient(0,0,0,Y);_t.addColorStop(0,"#ffe2ad"),_t.addColorStop(.55,"#f4bf73"),_t.addColorStop(1,"#c8813e"),S.fillStyle=_t,S.fillRect(0,0,B,Y),S.fillStyle="#f7ecd6",S.fillRect(B*.1,Y*.62,B*.46,Y*.2),S.fillStyle="#8a5a36",S.fillRect(B*.1,Y*.52,B*.46,Y*.1),S.fillStyle="#fff3d8",S.beginPath(),S.arc(B*.75,Y*.34,Y*.1,0,Math.PI*2),S.fill(),S.fillStyle="#6d4a30",S.fillRect(B*.72,Y*.44,B*.06,Y*.4),S.fillStyle="#2a2b2d",S.fillRect(0,0,B,7),S.fillRect(0,Y-7,B,7),S.fillRect(0,0,7,Y),S.fillRect(B-7,0,7,Y),S.fillRect(B/2-3,0,6,Y)}),st=(S,B={})=>tt({color:S,roughness:.85,side:pn,...B}),At=st("#ffffff",{map:it}),Ce=st("#223044"),Lt=st("#ffffff",{map:Xt,roughness:.75}),ce=st("#ffffff",{map:Dt,roughness:.95}),Rt=st("#ffffff",{map:ut,roughness:.95}),Wt=st("#ffffff",{map:St,roughness:.7}),ye=st("#8a3b21",{roughness:.7}),_e=st("#ffffff",{map:qt,roughness:.8}),Z=st("#ffffff",{map:rt}),Et=st("#ffffff",{map:yt}),wt=st("#ffffff",{map:xt}),Nt=st("#a9a99f"),et=st("#c9c4b8"),Ht=st("#2c2e31",{roughness:.5}),pe=st("#6e2c1f",{roughness:.6}),se=st("#4a4e52",{roughness:.6}),Ne=st("#ddd8cc"),Ke=st("#ebe8e0"),en=st("#8d3c26"),cr=st("#9a6a36"),Ds=st("#56683a"),zn=st("#3b5a33"),Xn=st("#5b4636"),wn=st("#bd8e78"),Ms=st("#a9763d"),ss=st("#6b4a30"),Zn=st("#26282b",{roughness:.45,metalness:.5}),na=st("#c93a24"),sl=st("#17344d",{roughness:.06,metalness:.45}),hc=tt({color:"#cfeee9",transparent:!0,opacity:.26,roughness:.05,metalness:.1,side:pn,depthWrite:!1}),ia=st("#8fe0d2",{emissive:"#7fe7d6",emissiveIntensity:.55}),Ni=st("#ffb24a",{emissive:"#ff9f2e",emissiveIntensity:2.2}),Ji=st("#ffdca0",{emissive:"#ffc46b",emissiveIntensity:1.8}),rs=tt({map:ht,emissive:"#ffffff",emissiveMap:ht,emissiveIntensity:.8,roughness:.25,side:pn}),br=new Map,Oi=(S,B)=>{br.has(B)||br.set(B,[]),br.get(B).push(S.index?S.toNonIndexed():S)},kp=([S,B,Y])=>[S,B,-Y],sa=(S,B,Y,_t,Gt,Yt)=>{let ae=new ts(Y-B,Gt-_t);ae.translate((B+Y)/2,(_t+Gt)/2,-Yt),Oi(ae,S)},uc=(S,B,Y,_t,Gt,Yt,ae)=>{let Ee=new ts(_t-Y,Yt-Gt);Ee.rotateY(ae*Math.PI/2),Ee.translate(B,(Gt+Yt)/2,-(Y+_t)/2),Oi(Ee,S)},ps=(S,B,Y,_t,Gt,Yt,ae=12,Ee=Gt)=>{let Ze=new Gi(Ee,Gt,Yt,ae);Ze.translate(B,Y+Yt/2,-_t),Oi(Ze,S)},ki=(S,B,Y,_t,Gt,Yt,ae)=>{let Ee=new Wi(1,10,7);Ee.scale(Gt,Yt,ae),Ee.translate(B,Y,-_t),Oi(Ee,S)},lx=(S,B,Y,_t,Gt=.5)=>{let Yt=Ii(Math.round(S*97+_t*13));for(let ae=S+.3;ae<B-.1;ae+=.55)ki(Yt()<.7?en:cr,ae,Y+.22,_t+(Yt()-.5)*Gt*.4,.38,.3+Yt()*.12,Gt*.55)},kr=(S,B,Y,_t,Gt,Yt=.55)=>{Mt(Ke,S,B,Y,Y+Yt,_t,Gt),lx(S,B,Y+Yt,(_t+Gt)/2,Gt-_t)},ra=(S,B,Y,_t,Gt,Yt)=>Sr([[S,B],[Y,_t]],[Gt,Gt],Yt),Qt=4.2,Oe=8.4,Jn=.6,Be=Math.min(k(32)+.45,0),jn=6.5,ii=24.5,mi=27.3,cx=38,$e=44.3,Kn=36.6,Ge=3.65,In=k($e),xn=Qt+1.4;for(let S=0;S<$e-1e-6;S+=1){let B=Math.min($e,S+1),Y=k(S),_t=k(B);Ei(Nt,[S,Y,1.2],[B,_t,1.2],[B,_t,H],[S,Y,H],[[S/2,.6],[B/2,.6],[B/2,-.4],[S/2,-.4]]),Ei(Nt,[S,U,H],[B,U,H],[B,_t,H],[S,Y,H])}Ei(Nt,[0,U,1.2],[0,U,H],[0,k(0),H],[0,k(0),1.2]),Mt(Ce,0,jn,U,.38,1,8.5),Mt(At,0,jn,.38,3.95,1,8.5,4),Mt(et,-.05,jn+.05,3.95,Qt,.95,8.5),Mt(Z,0,jn,Qt,Qt+.02,1,8.5);for(let S of[1.85,4.65])sa(rs,S-1.1,S+1.1,.95,3,.99),Mt(Ht,S-1.16,S+1.16,.89,.95,.94,1),Mt(Ht,S-1.16,S+1.16,3,3.06,.94,1);Hr(3.25,2.1,.97,.12,.32),Hr(.35,2.1,.97,.12,.32),Hr(jn-.35,2.1,.97,.12,.32),uc(rs,-.01,4.2,6.4,1,2.9,-1),ra(0,1.02,jn,1.02,Qt,1.05),ra(.02,1,.02,8.5,Qt,1.05),ra(jn-.02,1,jn-.02,4.6,Qt,1.05),ps(Ke,1.5,Qt,2.6,.78,.5,24),ki(en,1.5,Qt+.75,2.6,.62,.36,.62),pi(3.6,Qt,2.2,Zn),pi(4.6,Qt,2.5,Zn),Ws(4.1,Qt,3.2,.3),Mt(ce,jn,ii,U,Jn,1.2,4.6,3),Mt(wt,jn,ii,Jn,Jn+.04,1.75,4.6),Mt(ce,jn,ii,Jn,Jn+1.05,1.2,1.75,3),Mt(et,jn-.05,ii,Jn+1.05,Jn+1.15,1.15,1.8);let Du=(ii-jn)/5;for(let S=0;S<5;S++){let B=jn+(S+.5)*Du;sa(rs,B-1.15,B+1.15,Jn+.08,Jn+2.6,4.52),Mt(Ht,B-1.2,B+1.2,Jn+2.6,Jn+2.68,4.5,4.56),Mt(Ht,B-.03,B+.03,Jn+.08,Jn+2.6,4.49,4.53),pi(B-.75,Jn,3),pi(B+.75,Jn,3),Ws(B,Jn,2.6,.28),S&&Mt(ce,jn+S*Du-.2,jn+S*Du+.2,Jn,Jn+1.75,1.75,4.5,3)}Mt(At,jn,ii,Jn,3.9,4.6,10.5,4),Mt(Lt,jn,ii,Jn,3.62,4.52,4.6),Ei(Lt,[jn,3.85,4.6],[ii,3.85,4.6],[ii,3.62,3],[jn,3.62,3],[[0,0],[9,0],[9,.8],[0,.8]]),Mt(ss,jn,ii,3.44,3.64,2.95,3.05),Mt(Ni,jn,ii,3.4,3.45,2.98,3.06),Mt(et,jn,ii,3.9,Qt,4.45,10.5);let fc=k(25.9),Uu=Math.ceil((Qt-fc)/.165),hx=(Qt-fc)/Uu,Nu=1.3+Uu*.28;for(let S=0;S<Uu;S++){let B=1.3+S*.28,Y=fc+(S+1)*hx;Mt(Ne,ii+.4,mi-.4,U,Y,B,B+.28),Mt(Ni,ii+.4,mi-.4,Y-.07,Y-.035,B-.02,B+.01),Mt(At,ii,ii+.4,U,Y+.95,B,B+.28,4),Mt(At,mi-.4,mi,U,Y+.18,B,B+.28,4)}Sr([[mi-.2,1.3],[mi-.2,Nu]],[fc+.18,Qt+.18],.95),Mt(At,ii-.3,ii+.4,k(24.6)-.2,Jn+2.3,.3,1.3,4),Mt(At,mi-.4,mi+.3,k(27.4)-.2,Jn+2.3,.3,1.3,4),Mt(et,ii-.35,ii+.45,Jn+2.3,Jn+2.4,.25,1.35),Mt(et,mi-.45,mi+.35,Jn+2.3,Jn+2.4,.25,1.35);let hr=[29,30.8],dc=Math.max(0,Math.ceil((Be-k(29.9))/.16)),ux=dc?(Be-k(29.9))/dc:0,fx=1.2+dc*.3;Mt(ce,mi,hr[0],U,Be,1.2,5.6,3),Mt(ce,hr[1],Kn,U,Be,1.2,5.6,3),Mt(ce,hr[0],hr[1],U,Be,fx,5.6,3);for(let S=0;S<dc;S++){let B=1.2+S*.3;Mt(Ne,hr[0],hr[1],U,k(29.9)+(S+1)*ux,B,B+.3)}Mt(wt,mi,Kn,Be,Be+.04,1.75,5.6),Mt(ce,mi,hr[0],Be,Be+.85,1.2,1.7,3),Mt(ce,hr[1],Kn-.9,Be,Be+.85,1.2,1.7,3),Mt(et,mi,hr[0],Be+.85,Be+.95,1.15,1.75),Mt(et,hr[1],Kn-.9,Be+.85,Be+.95,1.15,1.75),Mt(At,mi,$e,Be,3.9,5.6,12.5,4),Mt(Lt,mi,Kn,Be,3.9,5.52,5.6);let pc=Math.min(3.5,3.6-Be-.2);for(let[S,B]of[[27.9,31.3],[31.9,35.9]]){sa(rs,S,B,Be+.05,Be+pc,5.5),Mt(Ht,S-.05,B+.05,Be+pc,Be+pc+.07,5.47,5.53);for(let Y=S+(B-S)/3;Y<B-.1;Y+=(B-S)/3)Mt(Ht,Y-.03,Y+.03,Be+.05,Be+pc,5.46,5.5)}for(let S of[32.3,33.1,33.9])ps(Zn,S,Be,4.9,.03,.9,5),ki(na,S,Be+1.05,4.9,.28,.34,.28);Mt(se,mi,Kn,3.9,Qt+.05,5.42,5.6),Mt(Ni,mi,Kn,3.86,3.9,5.44,5.52),Mt(ce,0,jn,U,Qt,8.5,W,3),Mt(ce,jn,ii,U,Qt,10.5,W,3),Mt(ce,ii,mi,U,Qt,Nu,W,3),Mt(ce,mi,cx,U,Qt,12.5,W,3),Mt(Z,0,4,Qt,Qt+.03,8.5,14.8);let qn=[4,18.5],nn=[5.2,14.2],Xs=7.8,Hp=2.6,Us=(nn[0]+nn[1])/2,Ns=Xs+Hp,rl=Hp/((nn[1]-nn[0])/2),Pn=.6,ol=.35,Vp=S=>Ns-rl*(S-Us),yo=Us+(Ns-Oe)/rl,li=[9.9,13.1],ms=[yo+.2,yo+3.4],Ou=ms[1]+.2;kr(jn+.1,qn[1]-.1,Qt,4.5,5.15,.5),Mt(At,qn[0],qn[1],Qt,Xs,nn[0],nn[1],4);for(let S=0;S<4;S++){let B=qn[0]+(S+.5)*(qn[1]-qn[0])/4;sa(rs,B-1.3,B+1.3,Qt+.45,Qt+2.85,nn[0]-.02),Mt(pe,B-1.42,B+1.42,Qt+.33,Qt+.45,nn[0]-.08,nn[0]),Mt(pe,B-1.42,B+1.42,Qt+2.85,Qt+2.97,nn[0]-.08,nn[0]),Mt(pe,B-1.42,B-1.3,Qt+.45,Qt+2.85,nn[0]-.08,nn[0]),Mt(pe,B+1.3,B+1.42,Qt+.45,Qt+2.85,nn[0]-.08,nn[0]),Mt(Ht,B-.03,B+.03,Qt+.45,Qt+2.85,nn[0]-.06,nn[0]-.02),Mt(Ht,B-1.3,B+1.3,Qt+2.2,Qt+2.25,nn[0]-.06,nn[0]-.02),S<3&&Hr(qn[0]+(S+1)*(qn[1]-qn[0])/4,Qt+1.9,nn[0]-.03,.12,.34)}Mt(pe,qn[0],qn[1],Xs-.5,Xs-.12,nn[0]-.08,nn[0]),Mt(Ni,qn[0],qn[1],Xs-.12,Xs-.06,nn[0]-.12,nn[0]-.02),uc(rs,qn[0]-.01,8.6,10.8,Qt+.8,Qt+2.6,-1);{let S=Xs-rl*Pn,B=qn[0]-ol,Y=qn[1]+ol,_t=(Y-B)/2,Gt=Math.hypot(Us-nn[0]+Pn,Ns-S)/2;Ei(Wt,[B,S,nn[0]-Pn],[Y,S,nn[0]-Pn],[Y,Ns,Us],[B,Ns,Us],[[0,Gt],[_t,Gt],[_t,0],[0,0]]),Ei(Wt,[Y,S,nn[1]+Pn],[B,S,nn[1]+Pn],[B,Ns,Us],[Y,Ns,Us],[[_t,Gt],[0,Gt],[0,0],[_t,0]]),Ei(ye,[B,S-.14,nn[0]-Pn],[Y,S-.14,nn[0]-Pn],[Y,S,nn[0]-Pn],[B,S,nn[0]-Pn]),Ei(ye,[Y,S-.14,nn[1]+Pn],[B,S-.14,nn[1]+Pn],[B,S,nn[1]+Pn],[Y,S,nn[1]+Pn]);let Yt=new Gi(.17,.17,Y-B+.3,10);Yt.rotateZ(Math.PI/2),Yt.translate((B+Y)/2,Ns+.06,-Us),Oi(Yt,ye);for(let[ae,Ee]of[[B-.1,-1],[Y+.1,1]]){let Ze=new Mi(.7,.24,.3);Ze.rotateZ(Ee*.55),Ze.translate(ae+Ee*.12,Ns+.25,-Us),Oi(Ze,ye)}for(let ae of qn){ax(At,[ae,Xs,nn[0]],[ae,Xs,nn[1]],[ae,Ns,Us]);for(let[Ee,Ze]of[[nn[0]-Pn,Us],[nn[1]+Pn,Us]]){let Xe=Xs-rl*Pn,cn=ae===qn[0]?-ol:ol;Ei(ye,[ae+cn,Xe,Ee],[ae+cn,Ns,Ze],[ae+cn,Ns+.2,Ze],[ae+cn,Xe+.2,Ee])}for(let Ee of[nn[0]-Pn,nn[1]+Pn]){let Ze=new Mi(.28,.5,.28),Xe=ae===qn[0]?-1:1;Ze.rotateZ(Xe*.5),Ze.translate(ae+Xe*(ol+.1),Xs-rl*Pn+.25,-Ee),Oi(Ze,ye)}}for(let[ae,Ee,Ze]of[[6,10.4,3],[12.6,17,3],[10.4,12.6,1]])for(let Xe=3-Ze;Xe<3;Xe++){let cn=yo-.8*Xe,vn=cn-.8,bn=Vp(vn)+.35;Mt(Lt,ae,Ee,Vp(cn)-.2,bn-.05,vn,cn,1),Mt(_e,ae-.03,Ee+.03,bn-.06,bn,vn-.02,cn+.05),Mt(Ni,ae,Ee,bn-.13,bn-.08,cn+.01,cn+.05)}for(let ae of[8.2,14.8])Hr(ae,Oe+.6,yo+.02,.14,.22);Mt(_e,qn[0],li[0],Oe-.3,Oe+.03,yo,nn[1]+Pn),Mt(_e,li[1],qn[1],Oe-.3,Oe+.03,yo,nn[1]+Pn),Mt(_e,li[0],li[1],Oe-.3,Oe+.03,yo,ms[0]),Mt(sl,li[0],li[1],Oe-.6,Oe-.08,ms[0],ms[1]),Mt(et,li[0]-.2,li[1]+.2,Oe-.1,Oe+.06,ms[1],ms[1]+.2),Mt(et,li[0]-.2,li[0],Oe-.1,Oe+.06,ms[0],ms[1]),Mt(et,li[1],li[1]+.2,Oe-.1,Oe+.06,ms[0],ms[1]),kr(7.4,li[0]-.3,Oe,ms[1]-.6,ms[1]+.9,.6),kr(li[1]+.3,15.6,Oe,ms[1]-.6,ms[1]+.9,.6)}let bs=[35.3,37.3];Mt(Rt,0,li[0]-.2,Qt,Oe,nn[1]+Pn,W,3),Mt(Rt,li[1]+.2,bs[0],Qt,Oe,nn[1]+Pn,W,3),Mt(Rt,li[0]-.2,li[1]+.2,Qt,Oe,Ou,W,3),Mt(Rt,li[0]-.2,li[1]+.2,Qt,Oe-.6,nn[1]+Pn,Ou,3),Mt(Rt,qn[1],20.5,Qt,Oe,12.5,nn[1]+Pn,3),Mt(Z,0,li[0]-.2,Oe,Oe+.03,nn[1]+Pn,W),Mt(Z,li[1]+.2,bs[0],Oe,Oe+.03,nn[1]+Pn,W),Mt(Z,li[0]-.2,li[1]+.2,Oe,Oe+.03,Ou,W),Mt(Z,qn[1],20.5,Oe,Oe+.03,12.5,nn[1]+Pn),Mt(_e,15.8,18.3,Oe+.02,Oe+.05,nn[1]+Pn,W-1),ra(0,nn[1]+Pn+.02,qn[0],nn[1]+Pn+.02,Oe,1.05);{for(let Y of[-1,1])for(let _t of[-1,1]){let Gt=new Mi(.06,2.3,.06);Gt.rotateX(_t*.18),Gt.translate(2.4+Y*1,Oe+1.1,-(19.5+_t*.2)),Oi(Gt,Zn)}Mt(Zn,2.4-1.05,2.4+1.05,Oe+2.2,Oe+2.26,19.5-.05,19.5+.05),Ei(se,[2.4-1.2,Oe+2.35,19.5-.8],[2.4+1.2,Oe+2.35,19.5-.8],[2.4+1.2,Oe+2.1,19.5+.8],[2.4-1.2,Oe+2.1,19.5+.8]),Mt(se,2.4-.8,2.4+.8,Oe+.55,Oe+.7,19.5-.25,19.5+.25)}Ws(6.5,Oe,21.5,.45),pi(5.8,Oe,21.5,Zn),pi(7.2,Oe,21.5,Zn),Mt(_e,qn[1],ii,Qt,Qt+.05,4.6,12.5),Mt(_e,ii,mi,Qt,Qt+.05,Nu,12.5),Mt(_e,mi,$e,Qt,Qt+.05,5.6,12.5),Mt(_e,Kn,$e,Qt,Qt+.05,Ge,5.6),ra(qn[1],4.62,ii,4.62,Qt,1.05),Sr([[mi,5.62],[Kn,5.62],[Kn,Ge+.02],[$e-.02,Ge+.02],[$e-.02,12.5]],[Qt,Qt,Qt,Qt,Qt],1.05);{ps(Xn,21.6,Qt,9.3,.16,1.6,8,.2);let Y=new Gi(.09,.13,1.4,6);Y.rotateZ(.7),Y.translate(21.6+.45,Qt+1.7,-9.3),Oi(Y,Xn);for(let[_t,Gt,Yt,ae]of[[-.6,1.2,.1,1],[.5,1.7,-.1,1.15],[1.2,2.25,.2,.9],[-.1,2.45,0,.95],[.3,3,.05,.7]])ki(zn,21.6+_t,Qt+Gt,9.3+Yt,ae,.22,ae*.8);Mt(At,21.6-1.3,21.6+1.3,Qt,Qt+.4,9.3-1.3,9.3+1.3,4),ki(en,21.6+.9,Qt+.55,9.3+.9,.5,.3,.45),ki(cr,21.6-.8,Qt+.55,9.3+.8,.45,.28,.4)}Mt(Et,23.5,33.5,Qt+.03,Qt+.08,9.1,11.2,1.5);for(let S of[25.2,28.6,32])for(let B of[9.4,10.2,11])Mt(wt,S-.45,S+.45,Qt+.05,Qt+.11,B-.28,B+.28,1);kr(19,22.8,Qt,11.4,12.3),kr(24.6,28.4,Qt+.02,11.55,12.3),kr(30.2,33.8,Qt+.02,11.55,12.3);for(let S of[26.2,31.2])Mt(wn,S,S+1.7,Qt+.05,Qt+.5,7.25,7.7,1);{let S=new Gi(.62,.72,.1,9);S.translate(28.9,Qt+.72,-7.5),Oi(S,ss),ps(ss,28.9,Qt+.05,7.5,.18,.67,7)}Ws(34.6,Qt+.05,8.2,.4),pi(33.9,Qt+.05,8.2,Zn),pi(35.3,Qt+.05,8.2,Zn),Ws(36.7,Qt+.05,10.2,.4),pi(36,Qt+.05,10.2,Zn),pi(37.4,Qt+.05,10.2,Zn),Ws(41.3,Qt+.05,8.4,.45),pi(40.6,Qt+.05,8.4,Zn),pi(42,Qt+.05,8.4,Zn),Ws(39.2,Qt+.05,5,.4),pi(38.5,Qt+.05,5,Zn),pi(39.9,Qt+.05,5,Zn);let Hi=[20.5,35],Qn=[12.5,18],Vr=7.6;Mt(At,Hi[0],Hi[1],Qt,Vr,Qn[0],Qn[1],4),Mt(se,Hi[0],Hi[1],Qt,Qt+.14,Qn[0]-.06,Qn[0]);for(let[S,B]of[[21.3,23.9],[25.5,28.1],[29.3,33.3]])sa(rs,S,B,Qt+.08,Qt+2.75,Qn[0]-.02),Mt(Ht,S-.06,B+.06,Qt+2.75,Qt+2.83,Qn[0]-.07,Qn[0]),Mt(Ht,S-.06,S,Qt+.08,Qt+2.75,Qn[0]-.07,Qn[0]),Mt(Ht,B,B+.06,Qt+.08,Qt+2.75,Qn[0]-.07,Qn[0]),Mt(Ht,(S+B)/2-.03,(S+B)/2+.03,Qt+.08,Qt+2.75,Qn[0]-.06,Qn[0]-.02);for(let S of[24.7,28.7,34.1])Hr(S,Qt+1.3,Qn[0]-.03,.06,1.3);Mt(se,Hi[0]-.3,Hi[1]+.3,Vr,Oe,Qn[0]-1,Qn[1]+.2),Mt(Ni,Hi[0]-.3,Hi[1]+.3,Vr-.05,Vr,Qn[0]-1,Qn[0]-.94),Mt(Ni,Hi[0]-.3,Hi[0]-.24,Vr-.05,Vr,Qn[0]-1,Qn[1]);for(let S=Hi[0]+1;S<Hi[1];S+=2.4)Mt(Ji,S-.09,S+.09,Vr-.03,Vr,Qn[0]-.62,Qn[0]-.44);Mt(Z,Hi[0],Hi[1],Oe,Oe+.03,Qn[0]-1,Qn[1]);{let S=[[qn[1],12.52],[Hi[0]-.3,12.52]];for(let B=1;B<=8;B++){let Y=B/8*Math.PI/2;S.push([Hi[0]-.3+2.2*Math.sin(Y),Qn[0]-.98+1*Math.cos(Y)])}S.push([Hi[1]+.3,Qn[0]-.98]),Sr(S,S.map(()=>Oe),1.05)}Ws(24,Oe+.03,14.5,.45),pi(23.3,Oe+.03,14.5,Zn),pi(24.7,Oe+.03,14.5,Zn),Ws(30,Oe+.03,15.2,.45),pi(29.3,Oe+.03,15.2,Zn),pi(30.7,Oe+.03,15.2,Zn);let dx=st("#34363a",{roughness:.95}),Gp=st("#e9e7df",{roughness:.8}),px=st("#2b3440"),Wp=st("#a8a39a",{roughness:.95}),mx=st("#bdb2a0",{roughness:.95}),gx=st("#ddd6c8",{roughness:.8}),Fu=st("#c9cdd1",{roughness:.35,metalness:.12}),Bu=st("#1f262c",{roughness:.1,metalness:.3}),zu=st("#18191b"),Xp=st("#f2f3f1",{roughness:.4}),xx=st("#3f7dff",{emissive:"#3d78ff",emissiveIntensity:1.6}),qp=st("#4c3a2c",{roughness:1}),yx=st("#2e4b2c",{roughness:.95}),Yp=st("#3a5b35",{roughness:.95}),_x=st("#4a6c3f",{roughness:.95}),$p=st("#5d5a55",{roughness:.7}),vx=st("#a8743f",{roughness:.6}),Zp=st("#eeebe4"),Mx=st("#6c6a66",{roughness:.9}),bx=st("#5f7a3e",{roughness:1}),Sx=st("#b9bbb8",{roughness:.5}),Jp=st("#d2311f",{emissive:"#8a150a",emissiveIntensity:.55,roughness:.6}),jp=st("#e67a2c",{emissive:"#8a3a0c",emissiveIntensity:.5,roughness:.6}),Ex=st("#e8c74c",{emissive:"#7d6414",emissiveIntensity:.45,roughness:.6}),al=(S,B,Y,_t,Gt=_t)=>{let Yt=new V(B[0],B[1],-B[2]),ae=new V(Y[0],Y[1],-Y[2]),Ee=ae.clone().sub(Yt),Ze=Ee.length(),Xe=new Gi(Gt,_t,Ze,7);Xe.translate(0,Ze/2,0),Xe.applyQuaternion(new ys().setFromUnitVectors(new V(0,1,0),Ee.normalize())),Xe.translate(Yt.x,Yt.y,Yt.z),Oi(Xe,S)},ku=(S,B=0)=>tt({map:S,roughness:.55,emissive:B?"#ffffff":"#000000",emissiveMap:B?S:null,emissiveIntensity:B,side:pn}),Hu=(S,B,Y,_t,Gt,Yt,{emissive:ae=0}={})=>{let Ee=new Je(new ts(Y-B,Gt-_t),ku(S,ae));return Ee.position.set((B+Y)/2,(_t+Gt)/2,-Yt+.01),j.add(Ee),Ee},Kp=(S,B,Y,_t,Gt,Yt,{emissive:ae=0}={})=>{let Ee=new Je(new ts(_t-Y,Yt-Gt),ku(S,ae));return Ee.rotation.y=Math.PI/2,Ee.position.set(B,(Gt+Yt)/2,-(Y+_t)/2),j.add(Ee),Ee},Vu='"Xingkai SC","STXingkai","Kaiti SC","STKaiti","KaiTi",serif',wi=S=>k(S)+.03,mc=In+3.3,Os=Qt-.9,ti=12.5,Fi=19.9,Gu=Math.max(1,Math.ceil((Be-In)/.165)),Qp=(Be-In)/Gu,gc=.38,Fs=$e-Gu*gc;Mt(At,Kn,$e,Be,3.9,Ge,5.6,4),Mt(ce,Kn,$e-.42,U,Be,Ge,5.6,3),Mt(Rt,Kn,$e-.01,U,Be+.06,Ge-.08,Ge,2),Mt(Lt,Kn,$e,Be+.06,3.9,Ge-.08,Ge,1),Mt(Lt,Kn-.08,Kn,Be,3.9,Ge,5.6,1);{let S=Fs+.35,B=$e-1.35;sa(rs,S,B,Be+.45,Be+2.85,Ge-.1);for(let[Y,_t,Gt,Yt]of[[S-.15,B+.15,Be+.3,Be+.45],[S-.15,B+.15,Be+2.85,Be+3],[S-.15,S,Be+.3,Be+3],[B,B+.15,Be+.3,Be+3],[(S+B)/2-.05,(S+B)/2+.05,Be+.45,Be+2.85]])Mt(vx,Y,_t,Gt,Yt,Ge-.17,Ge-.08);Mt(Ht,S-.25,B+.25,Be+.2,Be+3.1,Ge-.1,Ge-.08);for(let Y of[Kn+.8,$e-.6])Mt(Ji,Y-.03,Y+.03,Be+1.2,Be+2.6,Ge-.12,Ge-.08)}uc(rs,Kn-.09,Ge+.35,Ge+1.45,Be+.05,Be+2.55,-1),Mt(Ht,Kn-.12,Kn-.08,Be+2.55,Be+2.65,Ge+.3,Ge+1.5),Hu(di(128,72,(S,B,Y)=>{S.fillStyle="#1d3f6e",S.fillRect(0,0,B,Y),S.fillStyle="#fff",S.font='600 18px "PingFang SC",sans-serif',S.textAlign="center",S.fillText("\u51E4\u5F62\u65B0\u6751",B/2,28),S.font='700 28px "PingFang SC",sans-serif',S.fillText("19",B/2,62)}),$e-.55,$e-.2,Be+.1,Be+.32,Ge-.1),Mt(se,Kn,$e,3.9,Qt+.05,Ge-.35,Ge),Mt(Zp,Kn,$e,3.88,3.9,Ge-.33,Ge),Mt(Ni,Kn,$e,3.84,3.88,Ge-.35,Ge-.3);for(let S=0;S<Gu;S++){let B=$e-S*gc,Y=B-gc,_t=In+(S+1)*Qp;Mt(Wp,Y,B+.02,U,_t,1.75,Ge,1),Mt(Ht,Y,Y+.025,_t-.03,_t+.004,1.75,Ge)}Mt(gx,Kn,Fs,Be,Be+.04,1.75,Ge,1),Mt(ce,Kn,Fs,U,Be,1.75,Ge,3);{let S=Y=>Y<=Fs?Be+.9:In+(Math.floor(($e-Y)/gc)+1)*Qp+.9,B=Ii(733);for(let Y=Kn-.9;Y<$e-.01;Y+=.62){let _t=Math.min($e,Y+.6),Gt=S(Math.min(Y+.3,$e-.01))+(B()-.5)*.06;Mt(B()<.5?mx:Wp,Y,_t,U,Gt,1.2,1.75,1),Mt(et,Y-.01,_t+.01,Gt,Gt+.07,1.18,1.77)}for(let[Y,_t]of[[Fs-.8,1],[Fs+.5,.8],[Fs+2.6,1],[$e-.9,.8]]){let Gt=S(Y)+.07;ps($p,Y,Gt,1.48,.16*_t,.32*_t,10,.12*_t),ki($p,Y,Gt+.42*_t,1.48,.13*_t,.15*_t,.13*_t)}}{let S=Fs-1.45;Mt(At,S,S+.55,Be,Be+1.35,Ge-.6,Ge-.05,4),Mt(Ji,S+.04,S+.51,Be+1.35,Be+1.8,Ge-.56,Ge-.09),Mt(Ht,S,S+.55,Be+1.8,Be+1.86,Ge-.6,Ge-.05);for(let B of[.14,.27,.4])Mt(Ht,S+B,S+B+.02,Be+1.36,Be+1.79,Ge-.61,Ge-.59);Mt(Ke,S+.65,Fs,Be,Be+.4,Ge-.55,Ge-.05);for(let B=S+.8;B<Fs-.1;B+=.33)ki(Ds,B,Be+.72,Ge-.3,.3,.38,.26);ps(Xn,Fs-.35,Be+.4,Ge-.3,.05,1.4,6);for(let[B,Y]of[[0,1.9],[.2,1.6],[-.2,1.7]])ki(Ds,Fs-.35+B,Be+Y,Ge-.3,.35,.45,.3)}Mt(px,$e-.4,$e,U,In+1.25,Ge,12.5),Mt(At,$e-.4,$e,In+1.25,Be,Ge,12.5,4),Mt(se,$e-.35,$e+.12,3.9,Qt+.05,Ge,12.5),Mt(Ni,$e+.08,$e+.13,3.86,3.9,Ge,12.5),Kp(di(200,250,(S,B,Y)=>{S.fillStyle="#24211e",S.fillRect(0,0,B,Y),S.strokeStyle="#4a443c",S.lineWidth=4,S.strokeRect(6,6,B-12,Y-12),S.fillStyle="#d8b56a",S.font=`70px ${Vu}`,S.textAlign="center",S.textBaseline="middle",S.fillText("\u5C45",B*.4,Y*.24),S.fillText("\u4E4B",B*.62,Y*.5),S.fillText("\u6797",B*.42,Y*.76),S.font="10px sans-serif",S.fillText("JU ZHI LIN",B*.24,Y*.5)}),$e+.02,Ge+.3,Ge+1.2,In+1.75,In+2.85),Mt(se,$e,$e+.16,In+2.95,In+3.07,Ge+.6,Ge+.9);for(let[S,B]of[[Ge+2,Ge+4.2],[Ge+4.8,Ge+6.4]]){uc(rs,$e+.01,S,B,In+2.4,In+4.7,1);for(let[Y,_t,Gt,Yt]of[[S-.06,B+.06,In+2.34,In+2.4],[S-.06,B+.06,In+4.7,In+4.76],[S-.06,S,In+2.4,In+4.7],[B,B+.06,In+2.4,In+4.7],[(S+B)/2-.03,(S+B)/2+.03,In+2.4,In+4.7]])Mt(Ht,$e,$e+.07,Gt,Yt,Y,_t)}for(let S of[Ge+1.6,Ge+4.5,Ge+6.8])Mt(Ji,$e,$e+.05,In+2.6,In+4.2,S-.03,S+.03);Mt(Xp,$e,$e+.3,In+2.5,In+3.05,Ge+7.3,Ge+7.95),Kp(di(96,64,(S,B,Y)=>{S.fillStyle="#e9eae7",S.fillRect(0,0,B,Y),S.fillStyle="#55585a",S.beginPath(),S.arc(B*.42,Y/2,Y*.4,0,Math.PI*2),S.fill(),S.strokeStyle="#e9eae7",S.lineWidth=2;for(let _t=4;_t<Y*.4;_t+=4)S.beginPath(),S.arc(B*.42,Y/2,_t,0,Math.PI*2),S.stroke()}),$e+.31,Ge+7.32,Ge+7.93,In+2.52,In+3.03),Mt(Sx,$e,$e+.2,In+.85,In+1.95,Ge+7.4,Ge+8),ps(At,$e+.08,U,Ge+.1,.055,Qt-U-.3,8);let tm=S=>[(S[0]-b[0])*w[0]+(S[1]-b[1])*w[1],(S[0]-b[0])*L[0]+(S[1]-b[1])*L[1]],wx=S=>{let B=-1e9;for(let Y of e.roads)if(!["footway","path","steps","pedestrian"].includes(Y.kind))for(let _t=1;_t<Y.pts.length;_t++){let Gt=tm(Y.pts[_t-1]),Yt=tm(Y.pts[_t]);if((Gt[0]-S)*(Yt[0]-S)>0||Gt[0]===Yt[0])continue;let ae=Gt[1]+(Yt[1]-Gt[1])*(S-Gt[0])/(Yt[0]-Gt[0]);ae>-10&&ae<8&&(B=Math.max(B,ae+Y.width/2))}return B},xc=S=>Math.max(H,wx(S)-.3);for(let S=$e;S<N-1e-6;S+=.5){let B=Math.min(N,S+.5),Y=xc(S),_t=xc(B);Ei(dx,[S,wi(S),ti],[B,wi(B),ti],[B,wi(B),_t],[S,wi(S),Y],[[S/2,ti/2],[B/2,ti/2],[B/2,_t/2],[S/2,Y/2]]),Ei(Nt,[S,U,Y],[B,U,_t],[B,wi(B),_t],[S,wi(S),Y])}Ei(Nt,[N,U,xc(N)],[N,U,ti],[N,wi(N),ti],[N,wi(N),xc(N)]);let ll=[44.6,47.2,49.8,52.4,55,57.6],oa=ti-5.3,_i=ll[1];for(let S of ll)Ei(Gp,[S-.06,wi(S)+.02,ti-.05],[S+.06,wi(S)+.02,ti-.05],[S+.06,wi(S)+.02,oa],[S-.06,wi(S)+.02,oa]);for(let S=ll[0]-.06;S<ll.at(-1)+.06-1e-6;S+=.5){let B=Math.min(ll.at(-1)+.06,S+.5);Ei(Gp,[S,wi(S)+.02,oa+.06],[B,wi(B)+.02,oa+.06],[B,wi(B)+.02,oa-.06],[S,wi(S)+.02,oa-.06])}{let S=_i+1.3,B=.95,Y=ti-.4,_t=Y-4.7,Gt=wi(S);Mt(Fu,S-B,S+B,Gt+.34,Gt+1,_t,Y),Mt(Fu,S-B+.04,S+B-.04,Gt+.5,Gt+.98,_t-.02,_t+.3),Mt(Bu,S-B+.1,S+B-.1,Gt+1,Gt+1.56,_t+1.45,Y-.5),Mt(Fu,S-B+.14,S+B-.14,Gt+1.56,Gt+1.64,_t+1.5,Y-.55),Ei(Bu,[S-B+.1,Gt+1,_t+.85],[S+B-.1,Gt+1,_t+.85],[S+B-.14,Gt+1.56,_t+1.45],[S-B+.14,Gt+1.56,_t+1.45]),Mt(Ni,S-B+.2,S+B-.2,Gt+.84,Gt+.88,_t-.03,_t);for(let ae of[S-B+.04,S+B-.04])for(let Ee of[_t+.95,Y-.95]){let Ze=new Gi(.37,.37,.26,16);Ze.rotateZ(Math.PI/2),Ze.translate(ae,Gt+.37,-Ee),Oi(Ze,zu)}let Yt=wi(_i);Mt(Xp,_i-.3,_i+.3,Yt+.45,Yt+1.2,ti-.28,ti),Mt(Bu,_i-.1,_i+.1,Yt+.88,Yt+1.06,ti-.3,ti-.28),Mt(xx,_i-.26,_i-.22,Yt+.52,Yt+1.1,ti-.3,ti-.28),al(At,[$e,wi($e)+.14,ti-.08],[_i-.3,Yt+.14,ti-.08],.045),al(zu,[_i+.22,Yt+.52,ti-.3],[_i+.55,Yt+.08,ti-.9],.02),al(zu,[_i+.55,Yt+.08,ti-.9],[S-B,Gt+.8,Y-.7],.02)}let Ss=ti+.32,_o=ti+.58;Mt(ce,$e,N,U,mc,ti,Ss,2.4),Mt(et,$e,N,mc,mc+.08,ti-.05,Ss),Mt(ce,$e,N,mc,Os,Ss,_o,2.4),Mt(At,$e,N,Os,xn+.1,Ss,_o,4),Mt(et,$e,N,xn+.1,xn+.18,Ss-.04,_o+.04),Sr([[38,12.52],[$e,12.52],[$e,_o+.02],[N,_o+.02]],[xn+.1,xn+.1,xn+.1,xn+.1],1.05);{Mt(se,_i-1.85,_i+1.85,Os+.62,Os+1.72,Ss-.1,Ss),Hu(di(512,176,(S,B,Y)=>{S.fillStyle="#141414",S.fillRect(0,0,B,Y),S.strokeStyle="#3a3a3a",S.lineWidth=6,S.strokeRect(3,3,B-6,Y-6),S.fillStyle="#fbfbf6",S.shadowColor="#ffffff",S.shadowBlur=10,S.font=`120px ${Vu}`,S.textAlign="center",S.textBaseline="middle",S.fillText("\u5C45\u4E4B\u6797",B/2,Y/2+6)}),_i-1.75,_i+1.75,Os+.67,Os+1.67,Ss-.11,{emissive:.9}),Mt(se,_i-2.6,_i+2.6,Os+.1,Os+.5,Ss-.06,Ss),Hu(di(700,52,(S,B,Y)=>{S.fillStyle="#101318",S.fillRect(0,0,B,Y),S.fillStyle="#f5f7ff",S.shadowColor="#bcd0ff",S.shadowBlur=6,S.font='700 30px "PingFang SC",sans-serif',S.textBaseline="middle",S.fillText("173 5664 8281",18,Y/2+1),S.fillStyle="#3a3e46",S.fillRect(262,6,4,Y-12),S.fillStyle="#f5f7ff",S.font='700 32px "PingFang SC",sans-serif',S.fillText("\u9690\u4E8E\u5C71\u6797  \u5F52\u4E8E\u81EA\u7136",290,Y/2+1)}),_i-2.5,_i+2.5,Os+.13,Os+.47,Ss-.07,{emissive:1});for(let S of[_i-1.9,_i+1.9])Mt(Ji,S-.08,S+.08,Os-.8,Os-.5,Ss-.06,Ss)}Mt(ce,38,$e,U,xn,12.5,Fi,3),Mt(At,38,$e,Qt,xn+.1,12.42,12.5,4),Mt(At,37.92,38,Qt,xn+.1,12.5,14.1,4),Mt(ce,bs[0],38,U,xn,15.3,Fi,3),Mt(At,bs[0],38,Qt,xn+.1,15.22,15.3,4),Mt(Z,bs[0],38,xn,xn+.03,15.3,Fi),Mt(Z,38,$e,xn,xn+.03,12.5,Fi),Mt(ce,$e,N,U,xn,_o,Fi,3),Mt(Z,$e,N,xn,xn+.03,_o,Fi),Sr([[38,14.1],[38,12.52]],[xn+.1,xn+.1],1.05),Sr([[bs[0],15.32],[37.2,15.32]],[xn+.1,xn+.1],1.05),Ws(42.2,xn+.03,13.7,.45),pi(41.5,xn+.03,13.7,ss),pi(42.9,xn+.03,13.7,ss),ps(Zn,43.1,xn+.03,14.9,.03,2.2,6),ps(Zp,43.1,xn+1.2,14.9,.02,1.1,10,.13);for(let[S,B,Y]of[[39,40.8,17.2],[45.4,47.2,19.3]])Mt(wn,S,B,xn+.03,xn+.48,Y,Y+.45,1);Ws(51.5,xn+.03,15.6,.45),pi(50.8,xn+.03,15.6,ss),pi(52.2,xn+.03,15.6,ss),Mt(_e,bs[0]-.3,38,Qt,Qt+.05,12.5,15.3);{let S=Math.max(1,Math.ceil((xn-Qt)/.16)),B=(xn-Qt)/S,Y=Yt=>[36.4+1.6*(1-Math.cos(Math.PI*Yt/2)),12+2.35*Math.sin(Math.PI*Yt/2)],_t=[[],[]],Gt=[];for(let Yt=0;Yt<S;Yt++){let ae=Y(Yt/S),Ee=Y((Yt+1)/S),Ze=Qt+(Yt+1)*B,Xe=[(ae[0]+Ee[0])/2,(ae[1]+Ee[1])/2],cn=Math.hypot(Ee[0]-ae[0],Ee[1]-ae[1]),vn=new Mi(1.4,Ze-Qt+.3,Math.max(.28,cn));vn.translate(0,-(Ze-Qt+.3)/2,0),vn.rotateY(Math.atan2(Ee[0]-ae[0],-(Ee[1]-ae[1]))),vn.translate(Xe[0],Ze,-Xe[1]),Oi(vn,Ne);let bn=new Mi(1.36,.035,.03);bn.rotateY(Math.atan2(Ee[0]-ae[0],-(Ee[1]-ae[1]))),bn.translate(ae[0],Ze-.06,-ae[1]),Oi(bn,Ni);let Dn=-(Ee[1]-ae[1])/cn,On=(Ee[0]-ae[0])/cn;for(let vi of[0,1])_t[vi].push([Xe[0]+(vi?1:-1)*.72*Dn,Xe[1]+(vi?1:-1)*.72*On]);Gt.push(Ze)}for(let Yt of[0,1])Sr(_t[Yt],Gt.map(ae=>ae+.05),1)}for(let[S,B,Y]of[[35.55,13,.7],[35.75,14.2,.9],[36.2,15,.55]])ki(Mx,S,Qt+Y*.5,B,Y,Y*.7,Y*.8);Mt(bx,bs[0]-.3,36.2,Qt+.05,Qt+.08,12.6,15.2),ps(Xn,35.5,Qt,14.8,.06,1.6,6),ki(en,35.5,Qt+1.9,14.8,.55,.6,.5);{let S=Math.max(1,Math.ceil((Oe-xn)/.165)),B=(Oe-xn)/S,Y=.28,_t=bs[0]+S*Y;for(let Gt=0;Gt<S;Gt++){let Yt=_t-Gt*Y,ae=Yt-Y,Ee=xn+(Gt+1)*B;Mt(Ne,ae,Yt,xn,Ee,18.45,Fi-.02,1),Mt(Ni,ae-.01,ae+.01,Ee-.07,Ee-.04,18.47,Fi-.05)}Sr([[_t,18.43],[bs[0],18.43]],[xn+.05,Oe+.05],1)}Mt(Rt,bs[0],N,U,Oe,Fi,W,3),Mt(Z,bs[0],N,Oe,Oe+.03,Fi,W),ra(bs[0],Fi+.02,N,Fi+.02,Oe,1.05),kr(37.5,43.9,Oe,Fi+.4,Fi+1.3),kr(47.7,56,Oe,Fi+.4,Fi+1.3),Hr(45.5,xn+2.6,Fi-.03,.22,.4);{let Y=Ii(1771),_t=17,Gt=Oe;ps(Rt,45.8,Gt,21.3,1.1,.35,20),al(qp,[45.8,Gt,21.3],[45.8+.35,Gt+_t*.86,21.3-.25],.55,.16);let Yt=[[4.8,5.4],[6.6,6],[8.4,5.6],[10.2,4.9],[11.9,4.1],[13.5,3.1],[15,2.1],[16.3,1.1]],ae=[];for(let[Xe,cn]of Yt){let vn=Math.max(3,Math.round(cn*1.7)),bn=45.8+Xe*.02,Dn=21.3-Xe*.015;for(let On=0;On<vn*2;On++){let vi=On/(vn*2)*Math.PI*2+Y()*.9,Es=cn*(.25+.6*Y()),ws=bn+Math.cos(vi)*Es,Bs=Dn+Math.sin(vi)*Es*.9,Gr=Gt+Xe+(Y()-.3)*.9,os=cn*(.22+.16*Y())+.55;ki(Y()<.35?yx:Yp,ws,Gr,Bs,os,.75+.55*Y(),os*(.85+.3*Y())),Y()<.5&&ki(_x,ws+(Y()-.5)*.8,Gr+.55,Bs+(Y()-.5)*.8,os*.6,.45+.3*Y(),os*.55),Xe<12&&On%2&&al(qp,[bn,Gr-.3,Dn],[bn+(ws-bn)*.8,Gr-.1,Dn+(Bs-Dn)*.8],.12,.06),Xe<9&&On%2&&ae.push([ws-Math.cos(vi)*.6,Gr-.55,Bs-Math.sin(vi)*.6])}ki(Yp,bn,Gt+Xe+.35,Dn,cn*.4,.8,cn*.4)}let Ee=[Jp,jp,Ex,Jp,jp];for(let[Xe,cn,vn]of ae)for(let bn=0,Dn=3+Math.floor(Y()*3);bn<Dn;bn++){let On=.24+.06*Y();ki(Ee[Math.floor(Y()*Ee.length)],Xe,cn-.35-bn*.62,vn,On,On*.88,On)}let Ze=new Je(new ts(.5,2.2),ku(di(96,420,(Xe,cn,vn)=>{Xe.fillStyle="#f3efe6",Xe.fillRect(0,0,cn,vn),Xe.fillStyle="#1b1b1b",Xe.font=`62px ${Vu}`,Xe.textAlign="center",Xe.textBaseline="middle",[..."\u65E0\u4E8B\u5C0F\u795E\u4ED9"].forEach((bn,Dn)=>Xe.fillText(bn,cn/2,48+Dn*80))})));Ze.position.set(45.8+2.3,Gt+3.4,-(21.3-2.4)),Ze.rotation.y=1.2,j.add(Ze)}Mt(Ke,13.5,27,Oe,Oe+.45,W-1.3,W-.25);for(let S=13.8;S<26.8;S+=.62)ki(Ds,S,Oe+.95,W-.78,.42,.55,.42);for(let S of[16,16.9,17.8,18.7])pi(S,Oe+.03,W-2.1,ss);Mt(Lt,5,27,Oe,12.6,W-.22,W,1),Mt(se,5,27,12.6,12.72,W-.3,W);for(let S=6.5;S<27;S+=3)Hr(S,10.7,W-.25,.22,.42);let em={left:S=>S<1?k(0):S<nn[1]+Pn?Qt:Oe,right:S=>S<ti?wi(N):S<Fi?xn:Oe,back:()=>Oe},Wu=(S,B,Y,_t)=>{for(let Gt=1;Gt<B.length;Gt++){let[Yt,ae]=[B[Gt-1],B[Gt]],Ee=Y(Yt),Ze=Y(ae),Xe=$(Yt[0],Yt[1]),cn=$(ae[0],ae[1]);if(Math.max(Xe-Ee,cn-Ze)<.05)continue;let vn=[Yt[0],Math.min(Ee,Xe)-.3,Yt[1]],bn=[ae[0],Math.min(Ze,cn)-.3,ae[1]],Dn=[ae[0],Math.max(Ze,cn)+.15,ae[1]],On=[Yt[0],Math.max(Ee,Xe)+.15,Yt[1]],vi=Math.hypot(ae[0]-Yt[0],ae[1]-Yt[1]),Es=[[0,vn[1]/3],[vi/3,bn[1]/3],[vi/3,Dn[1]/3],[0,On[1]/3]];_t>0?Ei(S,vn,bn,Dn,On,Es):Ei(S,bn,vn,On,Dn,Es);let ws=-(ae[1]-Yt[1])/vi*.2,Bs=(ae[0]-Yt[0])/vi*.2;Ei(et,[Yt[0]-ws,On[1],Yt[1]-Bs],[ae[0]-ws,Dn[1],ae[1]-Bs],[ae[0]+ws,Dn[1],ae[1]+Bs],[Yt[0]+ws,On[1],Yt[1]+Bs])}},Xu=(S,B,Y=Math.ceil(Math.hypot(B[0]-S[0],B[1]-S[1])/1.25))=>[...Array(Y+1)].map((_t,Gt)=>[S[0]+(B[0]-S[0])*Gt/Y,S[1]+(B[1]-S[1])*Gt/Y]);Wu(Rt,Xu([0,H],[0,W]),S=>em.left(S[1]),1),Wu(ce,Xu([N,H],[N,W]),S=>em.right(S[1]),-1),Wu(Rt,Xu([0,W],[N,W]),()=>Oe,1);for(let[S,B]of br){let Y=0;for(let Xe of B)Y+=Xe.attributes.position.count;let _t=new Float32Array(Y*3),Gt=new Float32Array(Y*3),Yt=new Float32Array(Y*2),ae=0;for(let Xe of B)_t.set(Xe.attributes.position.array,ae*3),Gt.set(Xe.attributes.normal.array,ae*3),Xe.attributes.uv&&Yt.set(Xe.attributes.uv.array,ae*2),ae+=Xe.attributes.position.count;let Ee=new Rn;Ee.setAttribute("position",new Yn(_t,3)),Ee.setAttribute("normal",new Yn(Gt,3)),Ee.setAttribute("uv",new Yn(Yt,2)),Ee.computeBoundingSphere();let Ze=new Je(Ee,S);Ze.castShadow=!S.transparent&&S!==Ni&&S!==Ji,Ze.receiveShadow=!S.transparent,j.add(Ze)}{let S=new An,B=tt({color:"#c3302a",emissive:"#8f160f",emissiveIntensity:.55,roughness:.35}),Y=new Je(new Wi(1.5,24,16),B),_t=new Je(new so(1.32,3.2,24),B),Gt=new Je(new Wi(.62,16,12),tt({color:"#fff4dc",emissive:"#ffe3a8",emissiveIntensity:.6}));_t.rotation.x=Math.PI,_t.position.y=1.6,Y.position.y=3.9,Gt.position.set(0,3.9,1.2),S.add(_t,Y,Gt);let Yt=Q(25,11);S.position.set(Yt[0],X+15.5,Yt[1]),S.userData={base:X+15.5,head:5.4},oe.add(S),co=S}Cs.set(p.n,X+15.5+5.4),p.modelNote="\u4E09\u7EF4\u6A21\u578B\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u548C\u822A\u62CD\u56FE\u5EFA\u9020\uFF1A\u4E00\u5C42\u767D\u8272\u8F6C\u89D2\u623F\u3001\u4E94\u95F4\u5E26\u77F3\u5899\u5C0F\u9662\u7684\u5BA2\u623F\u3001\u706F\u5149\u76F4\u68AF\u4E0E\u73BB\u7483\u95E8\u5927\u5802\uFF1B\u4E1C\u5934\u8336\u5BA4\u4E34\u8DEF\u4E00\u9762\u4E3A\u77F3\u6750\u52D2\u811A\u3001\u6728\u9970\u9762\u548C\u6728\u6846\u5927\u7A97\uFF0C\u5165\u6237\u77F3\u9636\u6CBF\u8336\u5BA4\u5411\u897F\u4E0A\u5230\u524D\u9662\uFF0C\u5916\u4FA7\u662F\u5927\u5757\u82B1\u5C97\u5CA9\u6321\u5899\u548C\u5C0F\u77F3\u50E7\u50CF\uFF1B\u8336\u5BA4\u4E1C\u5C71\u5899\u767D\u5899\u6DF1\u84DD\u52D2\u811A\uFF0C\u6302\u201C\u5C45\u4E4B\u6797\u201D\u7AD6\u533E\uFF0C\u9762\u671D\u505C\u8F66\u573A\uFF1B\u505C\u8F66\u573A\u671D\u5357\uFF0C\u4E00\u6392\u8F66\u4F4D\u5782\u76F4\u4E8E\u5317\u4FA7\u4E24\u7EA7\u6BDB\u77F3\u6321\u5899\uFF0C\u8F66\u5934\u671D\u5357\uFF0C\u5145\u7535\u6869\u6302\u5728\u6321\u5899\u4E0A\u3001\u6B63\u4E0A\u65B9\u662F\u53D1\u5149\u62DB\u724C\u201C\u5C45\u4E4B\u6797\u201D\u548C\u201C173 5664 8281\u3000\u9690\u4E8E\u5C71\u6797 \u5F52\u4E8E\u81EA\u7136\u201D\uFF1B\u6321\u5899\u4E0A\u65B9\u662F\u6709\u684C\u6905\u7684\u5E73\u53F0\uFF0C\u7531\u4E8C\u5C42\u6728\u5E73\u53F0\u7ECF\u5F27\u5F62\u706F\u5149\u697C\u68AF\u4E0A\u53BB\uFF0C\u518D\u6CBF\u77F3\u5899\u76F4\u68AF\u4E0A\u5230\u4E09\u5C42\uFF0C\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u957F\u5728\u4E09\u5C42\uFF1B\u4E8C\u5C42\u7EA2\u9676\u74E6\u5761\u9876\u5BA2\u623F\u548C\u5E73\u9876\u767D\u8272\u697C\uFF0C\u524D\u6709\u7F57\u6C49\u677E\u3001\u767D\u8272\u82B1\u6C60\u3001\u783E\u77F3\u6C40\u6B65\u4E0E\u6728\u5E73\u53F0\uFF1B\u4E09\u5C42\u5C4B\u9876\u9732\u53F0\u6709\u74E6\u5C4B\u9762\u4E0A\u7684\u6728\u8D28\u9636\u68AF\u5EA7\u3001\u6C34\u666F\u6C60\u548C\u6728\u683C\u6805\u6321\u5899\u58C1\u706F\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002"}}{let l=e.buildings.find(p=>p.osmId===541482372);if(l){let p=fi(...l.rectCenter,"\u767E\u5C81\u5BAB");p.position.y=l.base,p.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let _=l.width,b=l.depth,w=new Bt,L=[[-_/2-1,-b/2-1],[_/2+1,-b/2-1],[_/2+1,b/2+1],[-_/2-1,b/2+1]],N=[[-_*.14,-b*.2],[_*.14,-b*.2],[_*.14,b*.2],[-_*.14,b*.2]],W=L.map((k,$)=>[(k[0]+N[$][0])*.5,(k[1]+N[$][1])*.5]),H=(k,$)=>[k[0],$,k[1]],U=l.wallHeight+.4,Q=U+3.1;for(let k=0;k<4;k++){let $=(k+1)%4;w.quad(H(L[k],U),H(L[$],U),H(W[$],Q),H(W[k],Q)),w.quad(H(W[k],Q),H(W[$],Q),H(N[$],U),H(N[k],U)),he(p,[H(W[k],Q+.08),H(W[$],Q+.08)],"#4e564c")}w.mesh(bt("#7b8da2",{map:zt,side:pn}),p);let X=new Bt;for(let k=0;k<4;k++){let $=(k+1)%4;X.quad(H(N[k],U-4),H(N[$],U-4),H(N[$],U),H(N[k],U),"#c7c4b4")}X.mesh(bt("#ffffff",{vertexColors:!0,side:pn}),p),re(p,0,U-4,0,_*.28,.15,b*.4,O);for(let k of[-1,1])for(let $=1;$<5;$++)re(p,0,$*3,k*(b/2+.24),_,.2,.6,O)}}function o1(l,{double:p=!1,roofCol:_="#f0b52e",wallCol:b="#f2b33a"}={}){let w=fi(...l.rectCenter,l.name||l.precinct||l.templeGuess||"\u5BFA\u9662");w.userData.buildingId=l.id,w.position.y=l.base,w.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let L=Math.cos(w.rotation.y),N=Math.sin(w.rotation.y),W=(Lt,ce)=>[l.rectCenter[0]+Lt*L+ce*N,l.rectCenter[1]-Lt*N+ce*L],H=l.width/2,U=l.depth/2,Q=Math.max(l.wallHeight,p?11:7.5),X=new Bt,k=new Bt,$=new Bt,j=new Bt,at=0;for(let[Lt,ce]of[[-H,-U],[H,-U],[H,U],[-H,U],[0,U],[0,-U]])at=Math.min(at,f(...W(Lt*1.1,ce*1.1))-l.base);let ft=.9;_n(X,-H-.6,H+.6,at-.5,ft,-U-.6,U+.6,"#d8d0bc"),_n(X,-H-.75,H+.75,ft-.12,ft+.05,-U-.75,U+.75,"#c4bba5");for(let Lt=0;Lt<4;Lt++)_n(X,-3.2,3.2,at-.5,ft-Lt*.22,U+.6+Lt*.38,U+.98+Lt*.38,"#d2cab5");let Dt=1.9,ut=H-Dt,Xt=U-Dt,qt=p?Q*.56:Q*.86;_n(k,-ut,ut,ft,qt,-Xt,Xt,b);let St="#b8332a",F=(Lt,ce,Rt,Wt)=>_n(k,Lt-.28,Lt+.28,Rt,Wt,ce-.28,ce+.28,St),rt=Math.max(2,Math.round(2*H/3.4)),yt=Math.max(2,Math.round(2*U/3.4));for(let Lt=0;Lt<=rt;Lt++){let ce=-H+.5+Lt*(2*H-1)/rt;F(ce,-U+.5,ft,qt),F(ce,U-.5,ft,qt)}for(let Lt=1;Lt<yt;Lt++){let ce=-U+.5+Lt*(2*U-1)/yt;F(-H+.5,ce,ft,qt),F(H-.5,ce,ft,qt)}let it=(Lt,ce,Rt,Wt,ye)=>{_n(j,Lt,ce,ye-.75,ye,Rt,Wt,"#2f6f6c"),_n(j,Lt-.01,ce+.01,ye-.85,ye-.75,Rt-.01,Wt+.01,"#e2b64a")};it(-H+.2,H-.2,-U+.2,-U+.75,qt),it(-H+.2,H-.2,U-.75,U-.2,qt),it(-H+.2,-H+.75,-U+.2,U-.2,qt),it(H-.75,H-.2,-U+.2,U-.2,qt);let xt=Math.max(3,Math.min(7,Math.round(2*ut/3.4)|1)),ht=2*ut/xt;for(let Lt=0;Lt<xt;Lt++){let ce=-ut+Lt*ht+.25,Rt=-ut+(Lt+1)*ht-.25;_n(j,ce,Rt,ft+.1,Math.min(qt-1,ft+4.2),Xt,Xt+.08,"#8e2a20");for(let Wt=1;Wt<4;Wt++){let ye=ft+.1+Wt*(Math.min(qt-1,ft+4.2)-ft-.1)/4;_n(j,ce,Rt,ye-.04,ye+.04,Xt+.08,Xt+.12,"#d9ad4c")}_n(j,(ce+Rt)/2-.04,(ce+Rt)/2+.04,ft+.1,Math.min(qt-1,ft+4.2),Xt+.08,Xt+.12,"#d9ad4c")}function st(Lt,ce,Rt,Wt,ye,_e=1.5){let Z=Rt+Wt*.48,Et=Rt+Wt,wt=Math.max(1,Lt-ce*.62),Nt=ce*.5,et=10,Ht=se=>_e*Math.pow(se,3),pe=(se,Ne)=>[se,Rt+Ht(Math.max(Math.abs(se)/Lt,Math.abs(Ne)/ce)),Ne];for(let se of[-1,1])for(let Ne=0;Ne<et;Ne++){let Ke=-1+2*Ne/et,en=-1+2*(Ne+1)/et;$.quad(pe(Ke*Lt,se*ce),pe(en*Lt,se*ce),[en*wt,Z,se*Nt],[Ke*wt,Z,se*Nt],ye)}for(let se of[-1,1])for(let Ne=0;Ne<et;Ne++){let Ke=-1+2*Ne/et,en=-1+2*(Ne+1)/et;$.quad(pe(se*Lt,Ke*ce),pe(se*Lt,en*ce),[se*wt,Z,en*Nt],[se*wt,Z,Ke*Nt],ye)}for(let se of[-1,1])$.quad([-wt,Z,se*Nt],[wt,Z,se*Nt],[wt+.15,Et,0],[-wt-.15,Et,0],ye);for(let se of[-1,1])k.tri([se*wt,Z,-Nt],[se*wt,Z,Nt],[se*wt,Et,0],St);_n(j,-wt-.4,wt+.4,Et-.15,Et+.55,-.32,.32,Vs(ye,-.18));for(let se of[-1,1])_n(j,se*(wt+.1)-.35,se*(wt+.1)+.35,Et,Et+1.7,-.3,.3,"#c9952e"),_n(j,se*(wt+.1)-(se>0?.9:-.5),se*(wt+.1)+(se>0?-.5:.9),Et+1.2,Et+1.7,-.26,.26,"#c9952e");for(let[se,Ne]of[[-1,-1],[1,-1],[1,1],[-1,1]])_n(j,se*Lt-.18,se*Lt+.18,Rt+_e-.05,Rt+_e+.45,Ne*ce-.18,Ne*ce+.18,Vs(ye,-.22))}let At=_,Ce=Math.max(l.roofRise||0,U*.55,3.5);if(p){let Lt=ut-.2,ce=Xt-.2;_n(k,-Lt,Lt,qt,Q,-ce,ce,b);for(let Nt=0;Nt<=rt;Nt++){let et=-Lt+Nt*2*Lt/rt;_n(k,et-.22,et+.22,qt+1.4,Q,ce,ce+.06,St),_n(k,et-.22,et+.22,qt+1.4,Q,-ce-.06,-ce,St)}let Rt=H+1.3,Wt=U+1.3,ye=qt+.2,_e=ye+1.9,Z=10,Et=Nt=>1.1*Math.pow(Nt,3),wt=(Nt,et)=>[Nt,ye+Et(Math.max(Math.abs(Nt)/Rt,Math.abs(et)/Wt)),et];for(let Nt of[-1,1])for(let et=0;et<Z;et++){let Ht=-1+2*et/Z,pe=-1+2*(et+1)/Z;$.quad(wt(Ht*Rt,Nt*Wt),wt(pe*Rt,Nt*Wt),[pe*Lt,_e,Nt*ce],[Ht*Lt,_e,Nt*ce],At)}for(let Nt of[-1,1])for(let et=0;et<Z;et++){let Ht=-1+2*et/Z,pe=-1+2*(et+1)/Z;$.quad(wt(Nt*Rt,Ht*Wt),wt(Nt*Rt,pe*Wt),[Nt*Lt,_e,pe*ce],[Nt*Lt,_e,Ht*ce],At)}it(-Lt,Lt,ce,ce+.1,Q),it(-Lt,Lt,-ce-.1,-ce,Q),st(Lt+1.6,ce+1.6,Q,Ce,At,1.6)}else st(H+1.4,U+1.4,qt+.15,Ce,At,1.5);X.mesh(bt("#ffffff",{vertexColors:!0}),w),k.mesh(bt("#ffffff",{vertexColors:!0,map:Pt,side:pn}),w),$.mesh(bt("#ffffff",{vertexColors:!0,map:zt,side:pn}),w),j.mesh(bt("#ffffff",{vertexColors:!0,side:pn}),w)}for(let l of Wn){let p=e.buildings.find(_=>_.osmId===l);if(p){let _=p.ring,b=p.base-.4,w=3.9,L=p.base+w,N=new Bt,W=new Bt,H=0;_.forEach((xt,ht)=>{let st=_[(ht+1)%_.length];H+=xt[0]*st[1]-st[0]*xt[1]});for(let xt=0;xt<_.length;xt++){let ht=_[xt],st=_[(xt+1)%_.length],At=Math.hypot(st[0]-ht[0],st[1]-ht[1]);N.quad([ht[0],b,ht[1]],[st[0],b,st[1]],[st[0],L,st[1]],[ht[0],L,ht[1]],"#f6f7f5",[[0,b/.6],[At/.6,b/.6],[At/.6,L/.6],[0,L/.6]]);let Ce=(H>0?1:-1)*(st[1]-ht[1])/At*.03,Lt=(H>0?-1:1)*(st[0]-ht[0])/At*.03;N.quad([ht[0]+Ce,b,ht[1]+Lt],[st[0]+Ce,b,st[1]+Lt],[st[0]+Ce,p.base+1.1,st[1]+Lt],[ht[0]+Ce,p.base+1.1,ht[1]+Lt],"#9aa2a6",[[0,0],[At/.6,0],[At/.6,1.5/.6],[0,1.5/.6]]);let ce=Ce*12,Rt=Lt*12;W.quad([ht[0]+ce,L,ht[1]+Rt],[st[0]+ce,L,st[1]+Rt],[st[0]+ce,L+.45,st[1]+Rt],[ht[0]+ce,L+.45,ht[1]+Rt],"#6f7a80")}let U=new Bt;for(let xt of Ks.triangulateShape(_.map(ht=>new ge(ht[0],ht[1])),[]))U.tri(...xt.map(ht=>[_[ht][0],L+.3,_[ht][1]]),"#b9bec0");let Q=_[p.front],X=_[(p.front+1)%_.length],k=Math.hypot(X[0]-Q[0],X[1]-Q[1]),$=(X[0]-Q[0])/k,j=(X[1]-Q[1])/k,at=(H>0?1:-1)*j,ft=(H>0?-1:1)*$,Dt=document.createElement("canvas");Dt.width=1024,Dt.height=256;let ut=Dt.getContext("2d");ut.fillStyle="#1f5fae",ut.fillRect(0,0,1024,128),ut.fillStyle="#fff",ut.font='bold 84px "PingFang SC","Noto Sans SC",sans-serif',ut.textAlign="center",ut.textBaseline="middle",ut.fillText("\u516C\u5171\u5395\u6240  WC",512,68);let Xt=(xt,ht,st)=>{ut.fillStyle=ht,ut.fillRect(xt,128,128,128),ut.fillStyle="#fff",ut.beginPath(),ut.arc(xt+64,158,14,0,7),ut.fill(),st?(ut.beginPath(),ut.moveTo(xt+64,174),ut.lineTo(xt+92,224),ut.lineTo(xt+36,224),ut.fill(),ut.fillRect(xt+52,224,8,22),ut.fillRect(xt+68,224,8,22)):(ut.fillRect(xt+48,174,32,46),ut.fillRect(xt+50,220,11,28),ut.fillRect(xt+67,220,11,28))};Xt(0,"#1f5fae",!1),Xt(128,"#d0342c",!0),ut.font='bold 92px "PingFang SC",sans-serif',ut.fillStyle="#1f5fae",ut.fillText("\u7537",320,194),ut.fillStyle="#d0342c",ut.fillText("\u5973",448,194);let qt=new es(Dt);qt.colorSpace=Fn,qt.anisotropy=8;let St=new Bt,F=(xt,ht,st,At,Ce,Lt,ce,Rt)=>{let Wt=Q[0]+$*ht+at*Lt,ye=Q[1]+j*ht+ft*Lt;xt.quad([Wt-$*At/2,st,ye-j*At/2],[Wt+$*At/2,st,ye+j*At/2],[Wt+$*At/2,st+Ce,ye+j*At/2],[Wt-$*At/2,st+Ce,ye-j*At/2],ce,Rt)},rt=Math.min(k*.7,7.5);F(St,k/2,p.base+2.75,rt,rt/8,.08,"#ffffff",[[0,.5],[1,.5],[1,1],[0,1]]);for(let[xt,ht]of[[0,.27],[1,.73]]){let st=k*ht;F(W,st,p.base,1.5,2.35,.06,"#2f3a40"),F(W,st,p.base,1.7,.12,.07,"#e9ece9"),F(W,st-.85,p.base,.12,2.47,.07,"#e9ece9"),F(W,st+.85,p.base,.12,2.47,.07,"#e9ece9"),F(St,st+(xt?-1.35:1.35),p.base+1.45,.62,.62,.09,"#ffffff",[[xt*.125,0],[xt*.125+.125,0],[xt*.125+.125,.5],[xt*.125,.5]])}F(St,k*.27,p.base+2.42,.5,.25,.09,"#ffffff",[[.25,.08],[.375,.08],[.375,.42],[.25,.42]]),F(St,k*.73,p.base+2.42,.5,.25,.09,"#ffffff",[[.375,.08],[.5,.08],[.5,.42],[.375,.42]]);let yt=(()=>{let xt=document.createElement("canvas");xt.width=xt.height=64;let ht=xt.getContext("2d");ht.fillStyle="#fff",ht.fillRect(0,0,64,64),ht.fillStyle="#c9cfd2",ht.fillRect(0,0,64,3),ht.fillRect(0,0,3,64);let st=new es(xt);return st.wrapS=st.wrapT=no,st.colorSpace=Fn,st})(),it=new An;it.userData.placeId=hl(Object.keys(ir).find(xt=>ir[xt]===l)),jt.add(it),an.push(it),N.mesh(bt("#ffffff",{vertexColors:!0,map:yt,side:pn}),it),W.mesh(bt("#ffffff",{vertexColors:!0,side:pn}),it),U.mesh(bt("#ffffff",{vertexColors:!0,side:pn}),it),St.mesh(new hs({map:qt,toneMapped:!1,side:pn,polygonOffset:!0,polygonOffsetFactor:-2}),it)}}{let _=oi(-1372,-25),b=new An;b.position.set(-1372,_,-25),b.rotation.y=Math.atan2(10,-37),b.userData.placeId=hl("\u864E\u5F62\u5C71\u8F66\u7AD9"),jt.add(b),an.push(b);let w=3,L=2.2,N=3.3,W=bt("#f6f4ee"),H=bt("#2a62c9"),U=bt("#33424a");re(b,0,-.6,0,w*2+.6,.6,L*2+.6,bt("#c9c3b3")),re(b,0,0,0,w*2,N,L*2,W),re(b,0,N,0,w*2+.8,.35,L*2+.8,bt("#d8dcdc")),re(b,0,N-.9,L+.03,w*2+.1,.75,.12,H),re(b,-.9,.95,L+.02,1.6,1.15,.08,bt("#7fa4b5")),re(b,-.9,.9,L+.2,1.9,.08,.4,U),re(b,1.25,0,L+.02,1,2.2,.08,U);let Q=document.createElement("canvas");Q.width=512,Q.height=96;let X=Q.getContext("2d");X.fillStyle="#2a62c9",X.fillRect(0,0,512,96),X.fillStyle="#fff",X.font='bold 64px "PingFang SC","Noto Sans SC",sans-serif',X.textAlign="center",X.textBaseline="middle",X.fillText("\u552E \u7968 \u5904",256,52);let k=new es(Q);k.colorSpace=Fn;let $=new Je(new ts(w*2-.4,.62),new hs({map:k,toneMapped:!1}));$.position.set(0,N-.52,L+.1),b.add($)}for(let l of yn){let p=l.area>=600,_=l.osmId===609990009?"#D9A93A":l.roofColor;o1(l,{double:p,roofCol:gt[_]||_,wallCol:It[l.wallColor]||l.wallColor||"#f2b33a"})}{let l=e.buildings.find(p=>p.name==="\u4E07\u4F5B\u5854");if(l){let p=fi(...l.center,"\u4E07\u4F5B\u5854");p.position.y=l.base;for(let _=0;_<7;_++){let b=6.2-_*.51;ke(p,0,_*4.3,0,b,3.5,pt);let w=new so(b+1.4,1.4,8),L=new Je(w,pt);L.position.y=_*4.3+4,p.add(L)}ke(p,0,30,0,.36,3,pt)}}function a1(l,p=2){let _=l;for(let b=0;b<p&&_.length>2;b++){let w=[_[0]];for(let L=1;L<_.length;L++){let N=_[L-1],W=_[L];w.push([N[0]*.75+W[0]*.25,N[1]*.75+W[1]*.25],[N[0]*.25+W[0]*.75,N[1]*.25+W[1]*.75])}w.push(_.at(-1)),_=w}return _}function l1(l,p){let _=0,b=[];for(let H=1;H<l.length;H++){let U=Math.hypot(l[H][0]-l[H-1][0],l[H][1]-l[H-1][1]);b.push(U),_+=U}let w=Math.max(1,Math.round(_/p)),L=[l[0]],N=0,W=0;for(let H=1;H<w;H++){let U=_*H/w;for(;N<b.length-1&&W+b[N]<U;)W+=b[N],N++;let Q=b[N]?(U-W)/b[N]:0,X=l[N],k=l[N+1];L.push([X[0]+(k[0]-X[0])*Q,X[1]+(k[1]-X[1])*Q])}return L.push(l.at(-1)),L}let Bl=new Map,zl=8,c1=(l,p)=>Math.floor(l/zl)+","+Math.floor(p/zl);function ho(l,p,_,b=-1,w=!1){let L=null,N=_,W=Math.floor(l/zl),H=Math.floor(p/zl);for(let U=-1;U<=1;U++)for(let Q=-1;Q<=1;Q++)for(let X of Bl.get(W+U+","+(H+Q))||[]){if(X[7]===b)continue;let k=X[2]-X[0],$=X[3]-X[1],j=k*k+$*$||1,at=yi(((l-X[0])*k+(p-X[1])*$)/j,0,1),ft=X[0]+k*at,Dt=X[1]+$*at,ut=Math.hypot(l-ft,p-Dt);ut<N&&(w||ut<X[6])&&(N=ut,L=[ft,Dt,X[4]+(X[5]-X[4])*at,X[6],X[7]])}return L}let su=0,Gd=[],Wd=[],h1=(l,p)=>[(l+n/2)/n,1-(p+s/2)/s];function Xd(l,p,_,b,w=null,{lift:L=.15,step:N=3,smooth:W=!0,level:H=!0,shoulder:U=2,bridge:Q=!1}={}){let X=l1(W?a1(l):l,N).filter((F,rt,yt)=>!rt||Math.hypot(F[0]-yt[rt-1][0],F[1]-yt[rt-1][1])>.05);if(X.length<2)return X;let k=p/2,$=w?Math.min(.6,p*.2):0,j=X.length,at=X.map(F=>oi(F[0],F[1]));if(Q){let F=ht=>ho(X[ht][0],X[ht][1],8)?.[2]??at[ht],rt=F(0),yt=F(j-1),it=0,xt=[0];for(let ht=1;ht<j;ht++)xt.push(it+=Math.hypot(X[ht][0]-X[ht-1][0],X[ht][1]-X[ht-1][1]));at=xt.map(ht=>rt+(yt-rt)*ht/(it||1))}else if(H){let F=Math.max(1,Math.round(8/N));at=at.map((it,xt)=>{let ht=0,st=0;for(let At=Math.max(0,xt-F);At<=Math.min(j-1,xt+F);At++)ht+=at[At],st++;return ht/st});let rt=[0];for(let it=1;it<j;it++)rt.push(rt[it-1]+Math.hypot(X[it][0]-X[it-1][0],X[it][1]-X[it-1][1]));let yt=X.map((it,xt)=>{let ht=xt===0||xt===j-1,st=ht?ho(it[0],it[1],k+3,-1,!0):ho(it[0],it[1],k+2);return st&&(ht||st[3]>=k+.2)?st[2]:null});for(let it of Wd){let xt=-1,ht=k+1.5;for(let st=0;st<j;st++){let At=Math.hypot(X[st][0]-it[0],X[st][1]-it[1]);At<ht&&(ht=At,xt=st)}xt>=0&&yt[xt]==null&&(yt[xt]=it[2])}at=at.map((it,xt)=>{if(yt[xt]!=null)return yt[xt];let ht=null,st=15;for(let Lt=0;Lt<j;Lt++)yt[Lt]!=null&&Math.abs(rt[Lt]-rt[xt])<st&&(st=Math.abs(rt[Lt]-rt[xt]),ht=yt[Lt]);if(ht==null)return it;let At=st/15,Ce=At*At*(3-2*At);return ht+(it-ht)*Ce})}let ft=X.map((F,rt)=>{let yt=X[Math.max(0,rt-1)],it=X[Math.min(j-1,rt+1)],xt=Math.hypot(it[0]-yt[0],it[1]-yt[1])||1;return[(it[0]-yt[0])/xt,(it[1]-yt[1])/xt]}),Dt=new Map,ut=F=>{if(!Dt.has(F)){let rt,yt;Dt.set(F,X.map((it,xt)=>{let ht=it[0]-ft[xt][1]*F,st=it[1]+ft[xt][0]*F;return xt&&(ht-rt)*ft[xt][0]+(st-yt)*ft[xt][1]<=0&&(ht=rt,st=yt),rt=ht,yt=st,[ht,st]}))}return Dt.get(F)},Xt=(F,rt,yt)=>{let[it,xt]=ut(rt)[F];return[it,H?yt:oi(it,xt)+yt-at[F],xt]},qt=F=>at[F]+L,St=F=>at[F]+L-.04;for(let F=1;F<j;F++)$&&(_.edge.quad(Xt(F-1,-k,St(F-1)),Xt(F,-k,St(F)),Xt(F,-k+$,St(F)),Xt(F-1,-k+$,St(F-1)),w),_.edge.quad(Xt(F-1,k-$,St(F-1)),Xt(F,k-$,St(F)),Xt(F,k,St(F)),Xt(F-1,k,St(F-1)),w)),_.fill.quad(Xt(F-1,-k+$,qt(F-1)),Xt(F,-k+$,qt(F)),Xt(F,k-$,qt(F)),Xt(F-1,k-$,qt(F-1)),b);for(let[F,rt]of[[0,-1],[j-1,1]]){let yt=X[F],it=Math.atan2(ft[F][1],ft[F][0]),xt=(ht,st,At)=>[yt[0]+Math.cos(ht)*st*rt,At,yt[1]+Math.sin(ht)*st*rt];for(let ht=0;ht<8;ht++){let st=it-Math.PI/2+Math.PI*ht/8,At=it-Math.PI/2+Math.PI*(ht+1)/8;_.fill.tri([yt[0],qt(F),yt[1]],xt(st,k-$,qt(F)),xt(At,k-$,qt(F)),b),$&&_.edge.quad(xt(st,k-$,St(F)),xt(At,k-$,St(F)),xt(At,k,St(F)),xt(st,k,St(F)),w)}}if(Q)for(let F of[-1,1])for(let rt=1;rt<j;rt++)_.edge.quad(Xt(rt-1,F*k,St(rt-1)),Xt(rt,F*k,St(rt)),Xt(rt,F*k,St(rt)-1),Xt(rt-1,F*k,St(rt-1)-1),"#cfc8b6");if(H&&_.skirt&&!Q){Gd.push({s:X,h:at,dir:ft,w:k,shoulder:U,lift:L,id:su,L:_,off:ut}),Wd.push([X[0][0],X[0][1],at[0]],[X[j-1][0],X[j-1][1],at[j-1]]),dn.lineCap=dn.lineJoin="round",dn.strokeStyle="#fff",dn.lineWidth=(p+U*1.1)/n*sn,dn.beginPath(),X.forEach((F,rt)=>{let yt=(F[0]+n/2)/n*sn,it=(F[1]+s/2)/s*sn;rt?dn.lineTo(yt,it):dn.moveTo(yt,it)}),dn.stroke();for(let F=1;F<j;F++){let rt=[X[F-1][0],X[F-1][1],X[F][0],X[F][1],at[F-1],at[F],k,su],yt=new Set;for(let it of[0,.25,.5,.75,1])yt.add(c1(X[F-1][0]+(X[F][0]-X[F-1][0])*it,X[F-1][1]+(X[F][1]-X[F-1][1])*it));for(let it of yt)Bl.has(it)||Bl.set(it,[]),Bl.get(it).push(rt)}}return su++,X}let Wo={fill:"#62676b",edge:"#d6d1c4"},qd={primary:{w:6.5,...Wo},tertiary:{w:4.6,...Wo},residential:{w:4,...Wo},unclassified:{w:4,...Wo},service:{w:3.4,...Wo},bus_stop:{w:3,...Wo},footway:{w:2.2,fill:"#d9d4c7",edge:"#9c9483"},path:{w:1.9,fill:"#e2bf84",edge:"#a27a45"},steps:{w:2.4,fill:"#cfc9bb",edge:"#8f8776"},alley:{w:1.2,fill:"#d3cec1",edge:"#8f887a"}},ru={primary:6,tertiary:5,residential:4,unclassified:4,service:3,bus_stop:3,footway:2,steps:2,alley:1,path:1},Yd=()=>({edge:new Bt,fill:new Bt,skirt:new Bt}),kl=Yd(),Hl=Yd(),$d=new Bt,ou={edge:new Bt,fill:new Bt,skirt:null},u1=l=>[l.pts[0],l.pts.at(-1)].filter(p=>e.roads.some(_=>_!==l&&_.pts.some((b,w)=>w&&w<_.pts.length-1&&Math.hypot(b[0]-p[0],b[1]-p[1])<6||w&&(()=>{let L=_.pts[w-1],N=b[0]-L[0],W=b[1]-L[1],H=N*N+W*W||1,U=yi(((p[0]-L[0])*N+(p[1]-L[1])*W)/H,.05,.95);return Math.hypot(p[0]-L[0]-N*U,p[1]-L[1]-W*U)<2})()))).length;for(let l of e.roads)l._ends=u1(l);for(let l of[...e.roads].sort((p,_)=>!!p.bridge-!!_.bridge||(ru[_.kind]||3)-(ru[p.kind]||3)||p._ends-_._ends)){if(l.model==="stair")continue;let p=qd[l.kind]||qd.service,_=["steps","path","footway","alley"].includes(l.kind),b=Math.max(l.width,p.w),w=ru[l.kind]||3,L=Xd(l.pts,b,_?Hl:kl,p.fill,p.edge,{lift:.14+w*.012+(l.drape?.12:0),step:l.drape?1:_?4:5,bridge:!!l.bridge,smooth:!l.bridge,level:!l.drape,shoulder:_?1.4:2.2});if(l.kind==="primary"||l.kind==="tertiary"){let N=L.map(W=>ho(W[0],W[1],1)?.[2]??oi(W[0],W[1]));for(let W=0;W+1<L.length;W+=3){let H=(N[W]+N[W+1])/2+.14+w*.012+.03;$d.quad(...[[L[W],-.11],[L[W+1],-.11],[L[W+1],.11],[L[W],.11]].map(([U,Q])=>{let X=[L[W+1][0]-L[W][0],L[W+1][1]-L[W][1]],k=Math.hypot(...X)||1;return[U[0]-X[1]/k*Q,H,U[1]+X[0]/k*Q]}),"#ffffff")}}if(l.kind==="steps"){let N=0;for(let W=1;W<L.length;W++){let H=L[W-1],U=L[W],Q=Math.hypot(U[0]-H[0],U[1]-H[1]),X=-(U[1]-H[1])/Q,k=(U[0]-H[0])/Q;for(let $=(.7-N%.7)/Q;$<1;$+=.7/Q){let j=H[0]+(U[0]-H[0])*$,at=H[1]+(U[1]-H[1])*$,ft=b*.4,Dt=(ho(j,at,1)?.[2]??oi(j,at))+.2+w*.012;he(Ct,[[j+X*ft,Dt,at+k*ft],[j-X*ft,Dt,at-k*ft]],"#9c8a6c")}N+=Q}}if(l.bridge)for(let N of[-1,1]){let W=l.pts.map((H,U)=>{let Q=l.pts[Math.min(U+1,l.pts.length-1)]||H,X=l.pts[Math.max(0,U-1)],k=Q[0]-X[0],$=Q[1]-X[1],j=Math.hypot(k,$)||1,at=H[0]-$/j*b/2*N,ft=H[1]+k/j*b/2*N;return[at,(ho(H[0],H[1],b)?.[2]??f(...H))+1.1,ft]});he(oe,W,"#ceccc0")}}for(let l of Gd){let{s:p,h:_,dir:b,w,shoulder:L,lift:N,id:W,L:H,off:U}=l,Q=p.length,X=(j,at,ft)=>{let[Dt,ut]=U(at)[j];return[Dt,ft??oi(Dt,ut),ut]},k=j=>{let at=ho(j[0],j[2],12,W);return at&&(j[1]=Math.min(j[1],at[2]-.15)),j},$=(j,at,ft,Dt)=>H.skirt.quad(...[j,at,ft,Dt].map(k),"#ffffff",[j,at,ft,Dt].map(ut=>h1(ut[0],ut[2])));for(let j of[-1,1])for(let at=1;at<Q;at++)$(X(at-1,j*w,_[at-1]+N-.06),X(at,j*w,_[at]+N-.06),X(at,j*(w+L)),X(at-1,j*(w+L)));for(let[j,at]of[[0,-1],[Q-1,1]]){let ft=p[j],Dt=b[j],ut=Math.atan2(Dt[1],Dt[0]),Xt=_[j]+N-.06;for(let qt=0;qt<8;qt++){let St=ut-Math.PI/2+Math.PI*qt/8,F=ut-Math.PI/2+Math.PI*(qt+1)/8,rt=it=>[ft[0]+Math.cos(it)*w*at,Xt,ft[1]+Math.sin(it)*w*at],yt=it=>{let xt=ft[0]+Math.cos(it)*(w+L)*at,ht=ft[1]+Math.sin(it)*(w+L)*at;return[xt,oi(xt,ht),ht]};$(rt(St),rt(F),yt(F),yt(St))}}}Cn.needsUpdate=!0;for(let l of e.water)Xd(l.pts,l.kind==="river"?5:1.8,ou,"#5fb4dc",l.kind==="river"?"#3f8fbd":null,{lift:.1,step:5,level:!1});let uo=l=>new hs({vertexColors:!0,side:pn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:l}),Zd=new hs({map:Tn,color:"#d9d9d9",side:pn});kl.skirt.mesh(Zd,Ft),Hl.skirt.mesh(Zd,Ct),kl.edge.mesh(uo(-2),Ft),Hl.edge.mesh(uo(-2),Ct),ou.edge.mesh(uo(-2),Ft),ou.fill.mesh(uo(-4),Ft),Hl.fill.mesh(uo(-4),Ct),kl.fill.mesh(uo(-6),Ft),$d.mesh(uo(-8),Ft);for(let l of e.areas.filter(p=>p.kind==="water")){let p=new Bt;for(let _ of l.triangles)p.tri(..._.map(b=>[b[0],f(...b)+.3,b[1]]),"#6b9290");p.mesh(bt("#ffffff",{vertexColors:!0,roughness:.25,side:pn}),Ft)}kt("#load-text").textContent="\u94FA\u8BBE\u5C71\u6797\u3001\u7F06\u8F66\u4E0E\u5730\u70B9\u6807\u8BB0",await s1();let f1=e.places.filter(l=>["\u4E0A\u95F5\u56ED","\u4E2D\u95F5\u56ED","\u4E0B\u95F5\u56ED","\u95F5\u56ED"].includes(l.n)).map(l=>[l.x,l.z]);function d1(l,p,_,b){if(_<420||_>1e3||b>1.1)return 0;let w=1e9;for(let[L,N]of f1)w=Math.min(w,Math.hypot(l-L,p-N));return w<900?.55:_<760&&w<2600?.12:0}let au=[],Vl=[],rr=Ii(892),Jd=nr?3600:16e3;for(let l=0;l<Jd*8&&Vl.length<Jd;l++){let p=(rr()-.5)*n*.998,_=(rr()-.5)*s*.998,b=f(p,_),w=g(b);if(Fe(p,_)||w<100||w>1310)continue;let L=Math.hypot(f(p+10,_)-f(p-10,_),f(p,_+10)-f(p,_-10))/20/c;if(L>1.7&&rr()<.84)continue;let N=mt(p,_,w);if(rr()>.06+.94*N*N)continue;let W=(6.5+rr()*6.7)*(N>.6?1.15:.9),H=d1(p,_,w,L);if(H&&rr()<H){au.push({x:p,z:_,h:b,s:9+rr()*4,r:rr()});continue}Vl.push({x:p,z:_,h:b,s:W,r:rr(),pine:rr()<.18+(w>800?.25:0)})}let fo=3,jd=(l,p)=>Math.min(fo-1,Math.max(0,Math.floor((l+n/2)/n*fo)))*fo+Math.min(fo-1,Math.max(0,Math.floor((p+s/2)/s*fo)));function Wa(){let l=new Th(1,0);l.deleteAttribute("normal"),l.deleteAttribute("uv");let p=Ng(l);return p.setAttribute("normal",p.getAttribute("position").clone()),p}let Gl=Le(Nr[hi].hiShapes),p1=bt("#686854"),m1=bt("#ffffff"),g1=bt("#ffffff"),x1=bt("#ffffff",{roughness:.85}),lu=nr?1:4,Kd=nr?1.35:1,Xa=[],cu=[...Array(fo*fo)].map(()=>({list:[],bamboo:[]}));for(let l of Vl)cu[jd(l.x,l.z)].list.push(l);for(let l of au)cu[jd(l.x,l.z)].bamboo.push(l);let Ui=new xi,Xo=new un,Wl=(l,p,_,b)=>{if(!_)return null;let w=new Dr(l,p,_);return w.receiveShadow=b,Me.add(w),w};for(let l of cu){let p=l.list,_=[0],b=[0];for(let k of p)_.push(_.at(-1)+(k.pine?0:1)),b.push(b.at(-1)+(k.pine?1:0));let w=Wl(Gl.trunk,p1,p.length,!1),L=Wl(Gl.leaf,m1,_.at(-1),!0),N=Wl(Gl.pine,g1,b.at(-1)*2,!0),W=Wl(Gl.bamboo,x1,l.bamboo.length*lu,!0),H=0,U=0,Q=0,X=0;for(let k of p){Ui.position.set(k.x,k.h+k.s*.35,k.z),Ui.rotation.set(0,k.r*6.28,0),Ui.scale.set(1,k.s*.7,1),Ui.updateMatrix(),w.setMatrixAt(H++,Ui.matrix);for(let $=0;$<2;$++)k.pine?(Ui.position.set(k.x,k.h+k.s*(.68+$*.36),k.z),Ui.scale.set(k.s*(.5-$*.12),k.s*.91,k.s*(.5-$*.12)),Xo.set(k.r>.5?"#2e7a52":"#3d8c5a"),Ui.updateMatrix(),N.setMatrixAt(Q,Ui.matrix),N.setColorAt(Q++,Xo)):$||(Ui.position.set(k.x,k.h+k.s*.72,k.z),Ui.scale.set(k.s*.74,k.s*.5,k.s*.72),Xo.set(k.r<.05?"#f0b23e":k.r>.965?"#e86a3f":["#5aa646","#78bb4e","#3f8f45","#93c95a"][Math.floor(k.r*4)]),Ui.updateMatrix(),L.setMatrixAt(U,Ui.matrix),L.setColorAt(U++,Xo))}for(let k of l.bamboo)for(let $=0;$<lu;$++){let j=k.r*6.28+$*1.9,at=$?2.2+(k.r*97+$*13)%1*1.8:0;Ui.position.set(k.x+Math.cos(j)*at,k.h+k.s*(.6-.05*$),k.z+Math.sin(j)*at),Ui.rotation.set(Math.sin(j)*.22,0,Math.cos(j)*.22),Ui.scale.set((2.1+.4*($*7%3))*Kd,k.s*.46*(1-.06*$),(2.1+.4*($*5%3))*Kd),Ui.updateMatrix(),W.setMatrixAt(X,Ui.matrix),Xo.set(["#8cc25a","#99ca62","#7fb852","#a6d16c"][($+Math.floor(k.r*4))%4]),W.setColorAt(X++,Xo)}for(let k of[w,L,N,W])k&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),k.computeBoundingSphere());Xa.push({trunk:w,crown:L,cone:N,bam:W,n:p.length,leafPre:_,pinePre:b,nb:l.bamboo.length})}function y1(l){for(let p of Xa){let _=Math.round(l*p.n);p.trunk&&(p.trunk.count=_),p.crown&&(p.crown.count=p.leafPre[_]),p.cone&&(p.cone.count=2*p.pinePre[_]),p.bam&&(p.bam.count=Math.round(l*p.nb)*lu)}}let Qd=null;function tp(){let l=Nr[hi],p=Qd??(l.forest>0&&!_r);Me.visible=p,kt("#layer-trees").checked=p,p&&y1(l.forest||1)}function _1(l){let p=Le(l);for(let _ of Xa)_.trunk&&(_.trunk.geometry=p.trunk),_.crown&&(_.crown.geometry=p.leaf),_.cone&&(_.cone.geometry=p.pine),_.bam&&(_.bam.geometry=p.bamboo);ze&&(ze.geometry=p.lantern)}function ep(){let l=Nr[hi];M.setCeiling(A(),!0),q(!1),dt=!0,Ut.traverse(_=>{_.isMesh&&_.material&&!Array.isArray(_.material)&&(_.material=ee(_.material,l.pbr))}),document.documentElement.classList.toggle("lite",!l.blur),_1(l.hiShapes),tp();for(let _ of Xa)_.bam&&(_.bam.visible=l.bamboo&&!_r);ip=_r?12:l.labelCap;let p=I();x.shadowMap.enabled!==p&&(x.shadowMap.enabled=Te.castShadow=p,Ut.traverse(_=>{if(_.material)for(let b of[].concat(_.material))b.needsUpdate=!0}))}let hu=[];for(let l of e.cables){let p=l.pts[0],_=l.pts.at(-1),b=Math.hypot(_[0]-p[0],_[1]-p[1]),w=[];for(let H=0;H<=90;H++){let U=H/90,Q=p[0]+(_[0]-p[0])*U,X=p[1]+(_[1]-p[1])*U,k=Math.max(f(Q,X)+13,f(...p)*(1-U)+f(..._)*U+23-Math.sin(U*Math.PI)*b*.017);w.push(new V(Q,k,X))}let L=new Io(w),N=-(_[1]-p[1])/b*2,W=(_[0]-p[0])/b*2;for(let H of[-1,1])he(oe,w.map(U=>[U.x+N*H,U.y,U.z+W*H]),"#3e514c");for(let H of[.2,.43,.67,.84]){let U=L.getPoint(H),Q=f(U.x,U.z);ke(oe,U.x,Q,U.z,.6,U.y-Q,O),re(oe,U.x,U.y-1,U.z,10,.65,1.2,O)}for(let H=0;H<6;H++){let U=new An;re(U,0,0,0,3.6,2.6,2.4,me),re(U,0,1,0,3.7,1,2.45,fe),re(U,0,2.8,0,.2,3,.2,D),oe.add(U),hu.push({g:U,curve:L,phase:H/6,kind:"cable"})}}for(let l of e.funicular){let p=[];for(let L=1;L<l.pts.length;L++){let N=l.pts[L-1],W=l.pts[L],H=Math.ceil(Math.hypot(W[0]-N[0],W[1]-N[1])/3);for(let U=0;U<H;U++){let Q=U/H,X=N[0]+(W[0]-N[0])*Q,k=N[1]+(W[1]-N[1])*Q;p.push(new V(X,f(X,k)+.8,k))}}let _=l.pts.at(-1);p.push(new V(_[0],f(..._)+.8,_[1]));let b=new Io(p);for(let L of[-1,1])he(oe,p.map(N=>[N.x,N.y,N.z+L*.8]),"#dad8c3");let w=new An;re(w,0,0,0,7,2.5,2.4,bt("#eee8d8")),re(w,0,.8,0,6.8,1.2,2.45,fe),re(w,0,2.3,0,7,.45,2.6,me),oe.add(w),hu.push({g:w,curve:b,phase:.4,kind:"funicular"})}{let l=[[/厕|洗手亭/,"wc"],[/停车场/,"park"],[/索道|缆车/,"cable"],[/加油站/,"fuel"],[/充电站/,"charge"],[/车站|客运站/,"bus"],[/售票|检票/,"ticket"],[/游客服务/,"info"],[/卫生院|医院/,"hospital"],[/药房|药堂/,"pharmacy"],[/派出所|公安|警/,"police"],[/小学|幼儿园|学校/,"school"],[/邮政|邮局/,"post"],[/银行/,"bank"]],p={wc:["#2f7fd0","WC"],park:["#2a62c9","P"],cable:["#7a52c2","\u7F06"],fuel:["#d9432f","\u6CB9"],charge:["#13a07a","\u7535"],bus:["#1d9a5b","bus"],ticket:["#e08a1e","\u7968"],info:["#2b8fd6","i"],hospital:["#ffffff","+r"],pharmacy:["#ffffff","+g"],police:["#1f4fa3","\u8B66"],school:["#e5a72e","\u5B66"],post:["#1a8a4a","\u90AE"],bank:["#c0392b","\xA5"]},_=Object.keys(p),b=document.createElement("canvas");b.width=b.height=512;let w=b.getContext("2d");_.forEach((j,at)=>{let[ft,Dt]=p[j],ut=at%4*128,Xt=Math.floor(at/4)*128;w.fillStyle=ft,w.fillRect(ut,Xt,128,128),w.strokeStyle="rgba(0,0,0,.18)",w.lineWidth=6,w.strokeRect(ut+3,Xt+3,122,122),w.fillStyle="#fff",w.textAlign="center",w.textBaseline="middle",Dt==="+r"||Dt==="+g"?(w.fillStyle=Dt==="+r"?"#d8312a":"#1f9a52",w.fillRect(ut+50,Xt+22,28,84),w.fillRect(ut+22,Xt+50,84,28)):Dt==="bus"?(w.beginPath(),w.roundRect(ut+22,Xt+26,84,66,10),w.fill(),w.fillStyle=ft,w.fillRect(ut+30,Xt+36,68,24),w.fillStyle="#fff",w.beginPath(),w.arc(ut+42,Xt+98,10,0,7),w.arc(ut+86,Xt+98,10,0,7),w.fill()):(w.font=`bold ${Dt.length>1&&/^[A-Z]/.test(Dt)?64:Dt==="i"?92:76}px "PingFang SC","Noto Sans SC",sans-serif`,w.fillText(Dt,ut+64,Xt+68))});let L=new es(b);L.colorSpace=Fn,L.anisotropy=8;let N=new Bt,W=new Bt,H=new Bt,U=(j,at,ft)=>{let Dt=!1;for(let ut=0,Xt=ft.length-1;ut<ft.length;Xt=ut++){let qt=ft[ut],St=ft[Xt];qt[1]>at!=St[1]>at&&j<(St[0]-qt[0])*(at-qt[1])/(St[1]-qt[1])+qt[0]&&(Dt=!Dt)}return Dt},Q=(j,at)=>{let ft=null,Dt=40;for(let ut of e.roads)if(!["footway","path","steps"].includes(ut.kind))for(let Xt=1;Xt<ut.pts.length;Xt++){let qt=ut.pts[Xt-1],St=ut.pts[Xt],F=St[0]-qt[0],rt=St[1]-qt[1],yt=F*F+rt*rt||1,it=yi(((j-qt[0])*F+(at-qt[1])*rt)/yt,0,1),xt=qt[0]+F*it,ht=qt[1]+rt*it,st=Math.hypot(j-xt,at-ht);st<Dt&&(Dt=st,ft={x:xt,z:ht,ux:F/Math.sqrt(yt),uz:rt/Math.sqrt(yt)})}return ft},X=(j,at,ft,Dt,ut,Xt,qt,St)=>{let F=[[at,Dt,Xt],[ft,Dt,Xt],[ft,Dt,qt],[at,Dt,qt],[at,ut,Xt],[ft,ut,Xt],[ft,ut,qt],[at,ut,qt]];for(let rt of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])j.quad(F[rt[0]],F[rt[1]],F[rt[2]],F[rt[3]],St)},k=(j,at,ft,Dt,ut,Xt,qt,St,F,rt)=>{let yt=-ut,it=Dt,xt=(st,At,Ce)=>[at+Dt*st+yt*At,Ce,ft+ut*st+it*At],ht=[xt(-Xt,-qt,St),xt(Xt,-qt,St),xt(Xt,qt,St),xt(-Xt,qt,St),xt(-Xt,-qt,F),xt(Xt,-qt,F),xt(Xt,qt,F),xt(-Xt,qt,F)];for(let st of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])j.quad(ht[st[0]],ht[st[1]],ht[st[2]],ht[st[3]],rt)};for(let j of e.places){if(j.category!=="service"&&j.category!=="transport")continue;let at=l.find(([Rt])=>Rt.test(j.n))?.[1];if(!at||/公司|营业厅/.test(j.n)||ir[j.n])continue;let ft=_.indexOf(at),Dt=ft%4/4,ut=1-Math.floor(ft/4)/4,Xt=[[Dt+.004,ut-.246],[Dt+.246,ut-.246],[Dt+.246,ut-.004],[Dt+.004,ut-.004]],qt=e.buildings.find(Rt=>Math.abs(Rt.rectCenter[0]-j.x)<40&&Math.abs(Rt.rectCenter[1]-j.z)<40&&U(j.x,j.z,Rt.ring)),St=oi(j.x,j.z),F=qt?Wn.has(qt.osmId)?qt.base+4.2:qt.base+qt.wallHeight+(qt.roofRise||0):St,rt=5.5,yt=F+(qt?1.5:7),it=rt/2;X(W,j.x-.18,j.x+.18,qt?F-.5:St,yt,j.z-.18,j.z+.18,"#5b6066");let xt=j.x-it,ht=j.x+it,st=j.z-it,At=j.z+it,Ce=yt,Lt=yt+rt;N.quad([xt,Ce,At],[ht,Ce,At],[ht,Lt,At],[xt,Lt,At],"#ffffff",Xt),N.quad([ht,Ce,st],[xt,Ce,st],[xt,Lt,st],[ht,Lt,st],"#ffffff",Xt),N.quad([ht,Ce,At],[ht,Ce,st],[ht,Lt,st],[ht,Lt,At],"#ffffff",Xt),N.quad([xt,Ce,st],[xt,Ce,At],[xt,Lt,At],[xt,Lt,st],"#ffffff",Xt);let ce=[[Dt+.12,ut-.12],[Dt+.13,ut-.12],[Dt+.13,ut-.13],[Dt+.12,ut-.13]];if(N.quad([xt,Lt,At],[ht,Lt,At],[ht,Lt,st],[xt,Lt,st],"#ffffff",ce),at==="bus"&&j.n!=="\u4E09\u89D2\u6D32\u8F66\u7AD9"){let Rt=Q(j.x,j.z);if(Rt){let Wt=Rt.x,ye=Rt.z,_e=oi(Wt,ye)+.45;k(H,Wt,ye,Rt.ux,Rt.uz,4.6,1.25,_e,_e+2.9,"#2fae6a"),k(H,Wt,ye,Rt.ux,Rt.uz,4.62,1.27,_e+1.55,_e+2.45,"#2b3a40"),k(H,Wt,ye,Rt.ux,Rt.uz,4.5,1.2,_e+2.9,_e+3.1,"#f4f1e8");for(let Z of[-2.9,2.9])for(let Et of[-1,1]){let wt=Wt+Rt.ux*Z-Rt.uz*1.2*Et,Nt=ye+Rt.uz*Z+Rt.ux*1.2*Et;k(H,wt,Nt,Rt.ux,Rt.uz,.5,.18,_e-.45,_e+.5,"#2a2a2a")}}}if(at==="fuel"){let Rt=St+5.2;X(H,j.x-6,j.x+6,Rt,Rt+.8,j.z-4.5,j.z+4.5,"#f4f1e8"),X(H,j.x-6.05,j.x+6.05,Rt+.15,Rt+.55,j.z-4.55,j.z+4.55,"#d9432f");for(let[Wt,ye]of[[-5,-3.5],[5,-3.5],[-5,3.5],[5,3.5]])X(H,j.x+Wt-.2,j.x+Wt+.2,St,Rt,j.z+ye-.2,j.z+ye+.2,"#e8e4da");for(let Wt of[-2.2,2.2])X(H,j.x+Wt-.5,j.x+Wt+.5,St,St+1.9,j.z-.35,j.z+.35,"#d9432f")}}let $=new An;oe.add($),bi.push(N.mesh(new hs({map:L,toneMapped:!1}),$),W.mesh(bt("#ffffff",{vertexColors:!0}),$)),H.p.length&&H.mesh(bt("#ffffff",{vertexColors:!0,side:pn}),$)}for(let[l,p]of ln){let _=new Rn;_.setAttribute("position",new Qe(p.p,3)),_.setAttribute("color",new Qe(p.c,3)),l.add(new Lo(_,new io({vertexColors:!0})))}if(v){let l=Jg(v,bt);jt.add(l),an.push(l),Cs.set(y.n,v.floor+7.5)}for(let l of e.siteModels||[])if(l.kind==="basketball-half-court"){let p=jg(l,oi,bt);jt.add(p),an.push(p)}{let l=new Map,p=w=>[w.type,w.color?.getHexString(),w.emissive?.getHexString(),w.emissiveIntensity,w.roughness,w.metalness,w.opacity,w.transparent,w.side,w.map?.uuid,w.emissiveMap?.uuid,w.vertexColors,w.flatShading,w.depthWrite,w.depthTest,w.alphaTest,w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits,w.fog,w.toneMapped].join("/"),_=w=>{let L=p(w);return l.has(L)||l.set(L,w),l.get(L)},b=w=>{for(let N of[...w.children])!N.isMesh&&N.children.length&&b(N);let L=new Map;for(let N of w.children){if(!N.isMesh||N.isInstancedMesh||N.isSkinnedMesh||Array.isArray(N.material)||N.children.length||!N.visible||Object.keys(N.geometry.morphAttributes).length)continue;N.material=_(N.material);let W=N.geometry,H=p(N.material)+"|"+Object.keys(W.attributes).sort().join()+"|"+!!W.index+"|"+N.castShadow+N.receiveShadow+"|"+N.renderOrder;L.has(H)||L.set(H,[]),L.get(H).push(N)}for(let N of L.values()){if(N.length<2)continue;let W=oo(N.map(U=>(U.matrixAutoUpdate&&U.updateMatrix(),U.geometry.clone().applyMatrix4(U.matrix))));if(!W)continue;let H=new Je(W,N[0].material);H.castShadow=N[0].castShadow,H.receiveShadow=N[0].receiveShadow,H.renderOrder=N[0].renderOrder;for(let U of N)w.remove(U);w.add(H)}};for(let w of jt.children)w.isGroup&&b(w)}for(let l of an)kn.push(l);let uu=[];if(x.capabilities.isWebGL2||x.extensions.has("OES_element_index_uint")){let l=[ui,...jt.children.filter(p=>p.isMesh&&!p.isInstancedMesh&&!p.material.transparent&&!p.children.length&&p.geometry.attributes.position.count>3e3)];for(let p of l){let _=Kg(p);_&&uu.push(_)}}Ft.traverse(l=>{l.isMesh&&(l.updateMatrix(),l.matrixAutoUpdate=!1)});let or=e.places.map(l=>({...l})),np=new Map(or.map(l=>[l.n,l])),v1=new Map(or.map(l=>[l.placeId,l])),fu=l=>l.quality?.startsWith("legacy")||["overture","unverified_listing","derived_area","owner_reported"].includes(l.quality),zi=null,Xl="all",qo="",M1=0,ql=0,ip=null,b1={temple:"\u5BFA",hotel:"\u5BBF",transport:"\u884C",nature:"\u5C71",sight:"\u666F",village:"\u6751",service:"\u516C"},S1={temple:["temple"],sight:["sight","nature","village"],service:["service","transport"]},sp=im(or),Mr=or.find(l=>l.featured),E1=l=>l.quality==="owner_reported"?am:l.featured?"\u4E1A\u4E3B\u63D0\u4F9B\u5B9E\u62CD \xB7 \u4F4D\u7F6E\u6309\u95E8\u724C\u4F30\u8BA1":l.qualityLabel||{converted_listing:"\u643A\u7A0B\u516C\u5F00\u5750\u6807 \xB7 \u5DF2\u6362\u7B97",mapped:"OpenStreetMap \u5730\u56FE\u8BB0\u5F55",multi_source:"\u591A\u4E2A\u5E73\u53F0\u5750\u6807\u76F8\u4E92\u5370\u8BC1",platform_listing:"\u516C\u5F00\u5E73\u53F0\u5750\u6807 \xB7 \u5355\u4E00\u6765\u6E90",unverified_listing:"\u5355\u4E00\u5E73\u53F0\u6536\u5F55 \xB7 \u4F4D\u7F6E\u4E0E\u8425\u4E1A\u72B6\u6001\u5F85\u6838",derived_area:"\u7531\u95E8\u724C\u5730\u5740\u8303\u56F4\u63A8\u7B97",overture:"\u516C\u5F00\u5730\u56FE\u8BB0\u5F55 \xB7 \u5F85\u590D\u6838",legacy_osm:"\u65E7\u7248\u5730\u56FE\u70B9 \xB7 \u5F85\u590D\u6838",user_confirmed:"\u7528\u6237\u5B9E\u5730\u786E\u8BA4"}[l.quality]||"\u65E7\u7248\u4F30\u8BA1\u4F4D\u7F6E \xB7 \u5F85\u6838",Yl=new Map;for(let l of e.buildings){let p=Math.floor(l.center[0]/60)+","+Math.floor(l.center[1]/60);Yl.has(p)||Yl.set(p,[]),Yl.get(p).push(l)}function w1(l,p=20){let _=null,b=p,w=Math.floor(l.x/60),L=Math.floor(l.z/60);for(let N=-1;N<=1;N++)for(let W=-1;W<=1;W++)for(let H of Yl.get(w+N+","+(L+W))||[]){let U=Math.hypot(l.x-H.center[0],l.z-H.center[1]);U<b&&(_=H,b=U)}return _}let rp=new Map(e.buildings.map(l=>[l.id,l])),T1='<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.2H9.6V20H5a1 1 0 0 1-1-1z"/></svg>',A1={featured:[14.84,9.2,51,44],area:[16.5,11.5,4,15],major:[14.84,8.9,26,38],small:[10.71,6.6,25,29],road:[10.2,6.2,18,20],plain:[12.24,7.5,32,33]};function R1(l,p){let[_,b,w,L]=A1[["featured","area","major","small","road"].find(W=>l.includes(W))||"plain"],N=w;for(let W of p)N+=W.codePointAt(0)>=11904?_:b;return[Math.ceil(N),L]}function du(l,p,_,b){let w=we("div","maplabel pin "+p);l.placeId&&(w.dataset.placeId=l.placeId),l.stem=p.includes("featured")?9:p.includes("area")||p.includes("road")?0:7;let L=we("button","");if(L.type="button",L.tabIndex=-1,l.featured){let W=we("span","lb-icon");W.innerHTML=T1,L.append(W)}L.append(_),b&&(L.onclick=b),w.append(L,we("i"));let N=new zo(w);return N.center.set(.5,1),l.label=N,l.el=w,[l.labelWidth,l.labelHeight]=R1(p,_),N}for(let l of or){if(!Number.isFinite(l.x)||!Number.isFinite(l.z)||!(l.searchable||l.featured))continue;let p=(l.featured?"featured ":"")+"c-"+l.category+(l.p===1&&!l.featured?" major":"")+(fu(l)?" estimated":"")+(l.category==="village"?" area":""),_=du(l,p,l.displayName||l.shortName||l.n,()=>Qo(l,!1));l.tier=l.featured||l.p===1?2:l.category==="temple"&&l.story?1:0;let b=l.n==="\u767E\u5C81\u5BAB"?e.buildings.find(L=>L.osmId===541482372):ir[l.n]?e.buildings.find(L=>L.osmId===ir[l.n]):null,w=b||l.buildingId&&rp.get(l.buildingId)||w1(l,l.featured?12:35);l.top=Cs.get(l.n)??(Wn.has(b?.osmId)?b.base+4.4:l.category==="village"?f(l.x,l.z)+40:w?w.base+w.wallHeight+w.roofRise:f(l.x,l.z)+(l.category==="temple"?22:l.featured?9:11)),_.position.set(b?b.center[0]:l.x,l.top+5,b?b.center[1]:l.z),l.nearest=w,l.limit=l.featured||l.p===1?1/0:l.category==="village"?2600:l.category==="temple"?l.story?3600:2600:l.category==="service"?1100:l.category==="transport"?l.p<=2?2400:1400:l.p<=2?3600:1900}let $l=[];for(let l of or)for(let p of l.halls||[]){let _={n:p.n,x:p.x,z:p.z,p:5,parent:l,limit:300,hall:!0};du(_,"small hall",p.n,()=>Qo(l,!1)),_.top=f(p.x,p.z)+9,_.label.position.set(p.x,_.top+4,p.z),$l.push(_)}{let l=new Map;for(let p of e.roads){if(!p.name||p.pts.length<2)continue;let _=0;for(let b=1;b<p.pts.length;b++)_+=Math.hypot(p.pts[b][0]-p.pts[b-1][0],p.pts[b][1]-p.pts[b-1][1]);(!l.has(p.name)||l.get(p.name).len<_)&&l.set(p.name,{r:p,len:_})}for(let[p,{r:_}]of l){let b=_.pts[Math.floor(_.pts.length/2)],w={n:p,x:b[0],z:b[1],p:4,limit:2200,road:!0};du(w,"road",p.replace(/\s*\(.*\)$/,""),null),w.top=f(b[0],b[1]),w.label.position.set(b[0],w.top+3,b[1]),$l.push(w)}}let C1=or.concat($l).filter(l=>l.label),op={temple:"temple",sight:"sight",nature:"sight",service:"service",transport:"service",village:"village"},Yo=new Set((ao.get("hiddenKinds")||"").split(",").filter(l=>Object.values(op).includes(l)));function P1(l){if(l.featured||l.road||l===zi)return!0;let p=op[(l.hall?l.parent:l).category];return!p||!Yo.has(p)}function ar(l,p,_=900,b=145,w=57){let L=new V(l,f(l,p)*Ft.scale.y,p),N=b*Math.PI/180,W=w*Math.PI/180;return{target:L,pos:L.clone().add(new V(-Math.sin(N)*_*Math.sin(W),_*Math.cos(W),Math.cos(N)*_*Math.sin(W)))}}let ai=null,$o=!1,ap=[],Si=bg(ue,be,{reducedMotion:Fl}),lp=Sg(ue,be,{width:n,depth:s,cellSize:Math.min(n,s)/(r-1),heightAt:(l,p)=>f(l,p)*Ft.scale.y,isCut:Nn,automatic:()=>Si.active||!!ai?.previewing}),Zo=we("div","my-location");Zo.append(we("span","","\u6211\u7684\u4F4D\u7F6E"),we("i"));let Or=new zo(Zo);Or.center.set(.5,1),Or.renderOrder=10,Or.visible=!1,Ut.add(Or);let Jo=kt("#locate"),L1=kt("#location-status"),pu=null,Zl=!1,lr=null,cp="",mu=new Set,gu={off:"\u5B9A\u4F4D\u5DF2\u5173\u95ED",waiting:"\u6B63\u5728\u83B7\u53D6\u4F4D\u7F6E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u6309\u94AE\u53EF\u5173\u95ED",inside:"\u5B9A\u4F4D\u5DF2\u5F00\u542F",outside:"\u60A8\u5DF2\u8D85\u51FA\u5730\u56FE\u8986\u76D6\u8303\u56F4\uFF0C\u8FD4\u56DE\u8303\u56F4\u540E\u4F1A\u81EA\u52A8\u663E\u793A",inaccurate:"\u5B9A\u4F4D\u7CBE\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u79FB\u81F3\u5F00\u9614\u5904",approximate:"\u4F4D\u7F6E\u7CBE\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u201C\u7CBE\u786E\u4F4D\u7F6E\u201D\u8BBE\u7F6E\u6216\u79FB\u81F3\u5F00\u9614\u5904",stale:"\u6682\u672A\u6536\u5230\u65B0\u4F4D\u7F6E\uFF0C\u6B63\u5728\u7B49\u5F85\u66F4\u65B0",timeout:"\u5B9A\u4F4D\u6682\u65F6\u8D85\u65F6\uFF0C\u6B63\u5728\u5C1D\u8BD5\u66F4\u65B0\uFF1B\u53EF\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1",unavailable:"\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1\uFF1B\u5FAE\u4FE1\u4E2D\u53EF\u5C1D\u8BD5\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00",denied:"\u672A\u83B7\u5F97\u5B9A\u4F4D\u6743\u9650\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u548C\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u5B9A\u4F4D\u540E\u91CD\u8BD5",insecure:"\u5B9A\u4F4D\u9700\u8981 HTTPS\uFF0C\u8BF7\u6253\u5F00\u7EBF\u4E0A\u5B89\u5168\u7F51\u5740",unsupported:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5B9A\u4F4D\uFF0C\u8BF7\u5C1D\u8BD5\u7CFB\u7EDF\u6D4F\u89C8\u5668",paused:"\u5B9A\u4F4D\u5DF2\u6682\u505C\uFF0C\u8FD4\u56DE\u9875\u9762\u540E\u7EE7\u7EED"},xu=i1({geo:e.geo,terrain:t,onChange:({state:l,point:p,enabled:_,changed:b,fresh:w})=>{pu=p,Or.visible=!!p,Zl=!0,Zo.classList.toggle("is-stale",!!p&&!w),Zo.firstChild.textContent=w?"\u6211\u7684\u4F4D\u7F6E":"\u4E0A\u6B21\u4F4D\u7F6E",Jo.setAttribute("aria-pressed",String(_)),Jo.setAttribute("aria-label",_?"\u5173\u95ED\u6211\u7684\u4F4D\u7F6E":"\u663E\u793A\u6211\u7684\u4F4D\u7F6E"),Jo.setAttribute("aria-busy",String(l==="waiting")),Jo.dataset.state=l;let L=[l,_,!!p,w].join(":");if(L!==cp){let N=p?Math.ceil(p.accuracy/10)*10:0;L1.textContent=p?w?`\u6211\u7684\u4F4D\u7F6E \xB7 \u7CBE\u5EA6\u7EA6 ${N} \u7C73\uFF08\u4EC5\u4F9B\u53C2\u8003\uFF09`:`${gu[l]}\uFF1B\u663E\u793A\u4E0A\u6B21\u4F4D\u7F6E\uFF0C\u975E\u5B9E\u65F6\u5B9A\u4F4D`:gu[l],cp=L}if((!_||["paused","outside","stale"].includes(l))&&(lr=null),b&&!["inside","paused","waiting","off"].includes(l)&&!mu.has(l)&&(mu.add(l),nu(gu[l])),p&&w&&lr!==null){let N=performance.now()-lr<2e4&&!ai?.previewing&&!Si.active;lr=null,N&&Gs(ar(p.x,p.z,650),1e3)}}});Jo.onclick=()=>{xu.enabled?xu.stop():(mu.clear(),lr=performance.now(),xu.start())},be.addEventListener("gesturestart",()=>{lr=null});function I1(){if(pu){let{x:l,z:p}=pu;Or.position.set(l,f(l,p)*Ft.scale.y+8,p),Or.updateMatrixWorld(!0)}}function Gs(l,p=1200,_=null,b=0){lr=null,ai?.stopPreview(),Si.move(l,p,_,b),$o&&Zi()}let hp=l=>yi(900+ue.position.distanceTo(l.pos)*.35,1100,2400),Ls=null;function up(){let l=Si.destination;Ls??={pos:(l?l.pos:ue.position).clone(),target:(l?l.target:be.target).clone(),view:kt("[data-view].active")?.dataset.view}}function D1(){let l=Ls;Ls=null,l&&(Gs(l,Math.round(hp(l)*1.2)),Li("[data-view]").forEach(p=>p.classList.toggle("active",p.dataset.view===l.view)),qa())}let yu=()=>{let l=be.target.clone().sub(ue.position);return Math.atan2(l.x,-l.z)*180/Math.PI};function _u(l=Ln?220:160){return ar(Mr.x,Mr.z,l,15,57)}function fp(l){return l.model?.kind==="entrance-checkpoint"&&v?ar(l.x,l.z,Ln?150:110,v.viewAzimuth,59):ar(l.x,l.z,l.category==="temple"?400:300,yu(),57)}function dp(l,p,_,b){let w=l.getBoundingClientRect(),L=p.getBoundingClientRect(),N=w.width/l.offsetWidth||1;l.style.setProperty(_,((L.left-w.left)/N-l.clientLeft).toFixed(2)+"px"),l.style.setProperty(b,(L.width/N).toFixed(2)+"px")}function qa(){let l=kt(".chip-track"),p=kt(".chip-track .chip.active");l.classList.toggle("has-active",!!p),p&&dp(l,p,"--chip-x","--chip-w")}function vu(){Li("[data-view]").forEach(l=>l.classList.remove("active")),qa()}let Mu=()=>ar(-1390,50,Ln?1550:1370,38,53);function Jl(l){let p=Si.destination?.orbit?Si.destination:null;return be.dispatchEvent({type:"gesturestart"}),lp.pose({...l,base:p})}function U1(l){return{town:Mu,all:()=>ar(-150,200,7800,110,51),top:()=>Jl({heading:0,polar:Math.PI/180}),baisui:()=>{let _=e.buildings.find(b=>b.osmId===541482372);return ar(..._.center,260,60,63)},juzhilin:()=>_u(),tiantai:()=>ar(773,1635,520,130,64)}[l]()}function bu(l,p=1200){Ls=null;let _=U1(l);Gs(_,p),Li("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===l)),qa()}Li("[data-view]").forEach(l=>l.onclick=()=>{bu(l.dataset.view),l.scrollIntoView?.({block:"nearest",inline:"nearest"})}),be.addEventListener("gesturestart",()=>{let l=!!Si.destination?.onDone;Si.cancel(),vu(),l&&!kt("#card").classList.contains("show")&&($a++,Kl(),Ls=null),Zi()}),be.addEventListener("gesturestart",()=>lp.constrain()),Gs(Mu(),0),kt("#north").onclick=()=>Gs(Jl({heading:0}),650),kt("#zoom-in").onclick=()=>Gs(Jl({scale:.65}),450),kt("#zoom-out").onclick=()=>Gs(Jl({scale:1/.65}),450);let jo=null,jl=null;function Ya(){jo&&delete jo.dataset.pressed,jo=null,jl=null}kt(".stamp-row").addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"||!l.isPrimary||l.button!==0)return;let p=l.target.closest(".tool-button");!p||p.disabled||(Ya(),jo=p,jl=l.pointerId,p.dataset.pressed="true")}),addEventListener("pointermove",l=>{if(!jo||l.pointerId!==jl)return;let p=jo.getBoundingClientRect();(l.clientX<p.left||l.clientX>p.right||l.clientY<p.top||l.clientY>p.bottom)&&Ya()},{passive:!0});for(let l of["pointerup","pointercancel","lostpointercapture"])addEventListener(l,p=>{p.pointerId===jl&&Ya()},!0);addEventListener("blur",Ya),document.addEventListener("visibilitychange",()=>{document.hidden&&Ya()});function Su(l){let p=we("div","links");for(let _ of l.sources||[]){if(!/^https:\/\//.test(_.url))continue;let b=we("a","",_.name);b.href=_.url,b.target="_blank",b.rel="noopener",p.append(b)}return p}function Kl(){zi?.el&&zi.el.classList.remove("selected"),zi=null;for(let l of Li(".place-item.selected"))l.classList.remove("selected")}let $a=0,Ql=l=>!!l?.isConnected&&!l.disabled&&!l.closest("[inert]")&&l.getClientRects().length>0&&getComputedStyle(l).visibility!=="hidden",Za=()=>{let l=document.activeElement;return!l||l===document.body||!Ql(l)};function po(l){if(!l)return;let p=()=>{Ql(l)&&document.activeElement!==l&&l.focus({preventScroll:!0})};p(),document.activeElement!==l&&requestAnimationFrame(p),clearTimeout(po.t),po.t=setTimeout(()=>{let _=document.activeElement;(!_||_===document.body||!Ql(_)||_.closest("#topbar,.panel-tabs"))&&p()},120)}function tc(...l){for(let p of l)if(Ql(p))return p.focus({preventScroll:!0}),!0;return!1}let Ja=null,ec=null,Eu=null;function pp(){let l=kt("#card"),p=document.activeElement;l.classList.contains("show")||l.contains(p)||(Ja=p&&p!==document.body?p:null,ec=p?.matches?.(".place-item")?p.dataset.name:null)}function Ko(l=!0){let p=kt("#card"),_=p.classList.contains("show"),b=p.contains(document.activeElement);if($a++,Si.cancel(),Kl(),lo(p),Zi(),l?D1():Ls=null,_&&(b||Za())){let w=ec&&[...Li("#place-list .place-item")].find(L=>L.dataset.name===ec);tc(Ja,w,!Ln&&!kt("#panel").classList.contains("closed")?kt('.panel-tabs [aria-selected="true"]'):null,kt("#search-open"))}Ja=ec=null}function ja(l){let p=kt("#settings"),_=!l&&p.querySelector(".settings-wrap").contains(document.activeElement);p.classList.toggle("collapsed",!l),kt("#settings-toggle").setAttribute("aria-expanded",l),$o&&Zi(),_&&po(kt("#settings-toggle"))}function wu(){let l=kt("#data-dialog");l.open&&(l.classList.add("closing"),setTimeout(()=>{l.classList.remove("closing"),l.close(),Zi()},190))}function Ka(l){Ln&&(l!=="directory"&&(kt("#panel").classList.add("closed"),kt("#search").blur(),Zi()),l!=="detail"&&Ko(!1),l!=="settings"&&ja(!1),l!=="data"&&wu())}let N1='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';function mp(l,p,{cat:_="",sub:b="",hero:w=null,featured:L=!1}={}){Ka("detail");let N=kt("#card"),W=N.classList.contains("show");N.replaceChildren(),N.classList.toggle("featured",L);let H=we("div","card-head"),U=we("div","card-content"+(W?" swap":"")),Q=we("button","close icon-btn");Q.innerHTML=N1,Q.setAttribute("aria-label","\u5173\u95ED\u5730\u70B9\u8BE6\u60C5"),Q.onclick=()=>Ko();let X=we("h2","",l);X.tabIndex=-1,H.append(we("span","tag"+(_?" c-"+_:""),p),X),b&&H.append(we("p","sub",b)),U.tabIndex=0,U.setAttribute("role","region"),U.setAttribute("aria-label","\u5730\u70B9\u8BE6\u7EC6\u5185\u5BB9");let k=document.activeElement,$=k===Ja||N.contains(k),j=we("div","sheet-grip");return j.setAttribute("aria-hidden","true"),w&&N.append(w),N.append(Q,H,U,j),W||Vo(N),Zi(),requestAnimationFrame(Zi),($||Za())&&po(X),U}let{open:gp,close:O1}=e1({reducedMotion:Fl,onToggle:()=>Zi(),focusLost:Za,restoreFocus:tc,fallbackFocus:()=>kt("#card .card-head h2")}),xp={temple:"\u5BFA\u9662",sight:"\u666F\u70B9",nature:"\u5C71\u6C34\u666F\u89C2",village:"\u6751\u843D\u5730\u540D",service:"\u516C\u5171\u670D\u52A1",transport:"\u4EA4\u901A",hotel:"\u4F4F\u5BBF"},F1="17356648281",yp="173 5664 8281";function _p(l){let p=we("details","more");return p.append(we("summary","",l)),p}function B1(l,p,_){let b=we("button","btn "+l);return b.type="button",b.innerHTML=p,b.append(_),b}let z1='<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>',k1='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',H1='<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>';function vp(l){let p=e.routes?.find(H=>H.id==="juzhilin-halfday"),_=ai?.canResume?ai.active:null,b=l.querySelector(".route-teaser"),w=_?"resume:"+_.id:p?"start":"";if((b?.dataset.kind||"")===w)return;if(!w){b?.remove();return}let L=we("button","route-teaser"),N=we("span","");L.type="button",L.dataset.kind=w,L.innerHTML=z1,_?(N.append(we("b","","\u7EE7\u7EED\u8DEF\u7EBF\u9884\u6F14"),we("small","",_.short+" \xB7 \u4ECE\u521A\u624D\u6682\u505C\u7684\u4F4D\u7F6E\u7EE7\u7EED")),L.onclick=()=>ai.canResume&&ai.active===_?ai.startPreview():ai.open(_.id)):(N.append(we("b","","\u4ECE\u8FD9\u91CC\u51FA\u53D1 \xB7 "+p.short),we("small","",`${p.duration} \xB7 \u8089\u8EAB\u5B9D\u6BBF \u2192 \u5316\u57CE\u5BFA \u2192 \u7F06\u8F66\u4E0A\u767E\u5C81\u5BAB \xB7 \u770B\u8DEF\u7EBF`)),L.onclick=()=>ai?.open(p.id)),L.append(N);let W=l.querySelector(".card-summary");if(b){let H=document.activeElement===b;b.replaceWith(L),H&&L.focus({preventScroll:!0})}else W?W.after(L):l.append(L)}function V1(){let l=kt("#card");l.classList.contains("show")&&l.classList.contains("featured")&&vp(l.querySelector(".card-content"))}function Qo(l,p){pp(),Kl(),zi=l,l.el&&l.el.classList.add("selected");let _=++$a,b=()=>{let N=null;if(l.featured){N=we("div","card-hero");let k=[["jzl-1",640],["jzl-2",541],["jzl-5",720],["jzl-6",540],["jzl-3",540],["jzl-4",640]],$=k.map(([j])=>{let at=`media/juzhilin/${j}.jpg`;return window.__JIUHUA_MEDIA__?.[at]||at});for(let[j,at]of $.entries()){let ft=we("a");ft.href=at,ft.target="_blank",ft.rel="noopener",ft.onclick=ut=>{ut.preventDefault(),gp($,j,void 0,void 0,ft)};let Dt=we("img");Dt.width=960,Dt.height=k[j][1],Dt.src=at,Dt.alt="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",Dt.loading="lazy",ft.append(Dt),N.append(ft)}}let W=[...l.photos||[],...l.viewing?.photos||[]];if(W.length){N=we("div","card-hero");let k=W,$=k.map(j=>window.__JIUHUA_MEDIA__?.[j.src]||j.src);for(let[j,at]of k.entries()){let ft=we("a");ft.href=$[j],ft.setAttribute("aria-label",at.alt+"\uFF0C\u70B9\u5F00\u653E\u5927"),ft.onclick=qt=>{qt.preventDefault(),gp($,j,l.n,k,ft)};let Dt=we("img"),ut=window.__JIUHUA_MEDIA__,Xt=at.thumb&&(ut?ut[at.thumb]:at.thumb);Dt.src=Xt||$[j],Dt.width=at.width,Dt.height=at.height,Dt.alt=at.alt,Dt.loading="lazy",ft.append(Dt),at.takenAt&&ft.append(we("span","photo-date",at.takenAt.slice(0,4)+"\u5E74\u5B9E\u62CD \xB7 \u70B9\u5F00\u653E\u5927")),N.append(ft)}}let H=mp(l.displayName||(l.featured?l.shortName:l.n),l.featured?"\u7CBE\u9009\u6C11\u5BBF \xB7 \u5B9E\u62CD\u5EFA\u6A21":xp[l.category]||"\u5730\u70B9",{cat:l.category,hero:N,featured:!!l.featured}),U=we("div","chips");(l.address||l.zone)&&U.append(we("span","",l.address||l.zone)),l.featured&&U.append(we("span","","\u4E1A\u4E3B\u5B9E\u62CD \xB7 \u4E09\u7EF4\u5EFA\u6A21")),U.append(we("span","",`\u6D77\u62D4\u7EA6 ${Math.round(g(f(l.x,l.z)))} m`)),l.halls?.length&&U.append(we("span","",`\u6BBF\u5802 ${l.halls.length} \u5904`)),l.transit?.length&&U.append(we("span","","\u666F\u533A\u4EA4\u901A\u7AD9\u70B9"));let Q=we("div","card-summary");if(Q.append(U),H.append(Q),l.featured&&vp(H),l.featured&&H.append(we("p","lead","\u4E09\u5C42\u9000\u53F0\u7684\u5C71\u5730\u6C11\u5BBF\uFF1A\u5C4B\u9876\u9732\u53F0\u8FDC\u773A\u4E5D\u534E\u8BF8\u5CF0\uFF0C\u4E8C\u5C42\u6728\u5E73\u53F0\u4E0E\u7F57\u6C49\u677E\u5C0F\u9662\uFF0C\u95E8\u524D\u505C\u8F66\u573A\u5E26\u5145\u7535\u6869\uFF0C\u6321\u5899\u4E0A\u65B9\u662F\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u3002")),l.highlight){let k=we("p","highlight");k.append(we("b","","\u770B\u70B9"),l.highlight),H.append(k)}if(l.note&&H.append(we("p","lead",l.note)),l.story?.length){let k=we("div","story-box");k.append(we("h4","",l.story.some($=>$.kind==="\u5730\u8C8C")?"\u5730\u8C8C\u770B\u70B9":"\u6587\u5316\u770B\u70B9"));for(let $ of l.story){let j=we("p","story");j.append(Nd($.kind),$.text),k.append(j)}H.append(k)}else l.architecture&&H.append(we("p","",l.architecture));if(l.transit?.length){let k=we("div","transit");for(let $ of l.transit)k.append(we("p","",`${$.route}${$.stop&&$.route!==$.stop?`\uFF08${$.stop}\u7AD9\uFF09`:""}\uFF1A${$.hours}`)),$.order&&k.append(we("small","",$.order)),$.phone&&k.append(we("small","",`\u54A8\u8BE2 ${$.phone}`));k.append(we("small","",`\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6 \xB7 \u4E5D\u534E\u5C71\u98CE\u666F\u533A\u5B98\u7F51 ${e.transit?.retrieved||""} \u67E5\u8BE2`)),H.append(k)}let X=_p(l.featured?"\u5EFA\u6A21\u8BF4\u660E":l.photos?.length?"\u8D44\u6599\u4E0E\u7167\u7247\u51FA\u5904":"\u8D44\u6599\u4E0E\u4F9D\u636E");if(l.storySources?.length){let k=Su({sources:l.storySources});k.prepend(we("span","","\u6587\u5B57\u51FA\u5904")),X.append(k)}if(l.halls?.length&&X.append(we("p","",`\u5BFA\u5185\u6BBF\u5802 ${l.halls.length} \u5904\uFF1A${l.halls.slice(0,8).map(k=>k.n).join("\u3001")}${l.halls.length>8?"\u7B49":""}\uFF1B\u9760\u8FD1\u65F6\u663E\u793A\u4E3A\u5C0F\u6807\u6CE8\u3002`)),l.photos?.length){let k=we("div","photo-credits");k.append(we("h4","",`\u5B9E\u62CD\u7167\u7247 \xB7 ${l.photos.length} \u5F20`));for(let $ of l.photos)k.append(we("p","",$.alt),Od($));X.append(k)}for(let k of[`\u5B9A\u4F4D\uFF1A${E1(l)}`,l.story?.length&&l.architecture,l.modelNote,l.positionNote,l.viewing?.source,l.aliases?.length&&!l.featured&&"\u5176\u4ED6\u540D\u79F0\uFF1A"+l.aliases.slice(0,4).join("\u3001"),l.category==="village"&&l.addressCount&&`\u7EA6 ${l.addressCount} \u4E2A\u516C\u5F00\u5730\u5740\u542B\u6B64\u5730\u540D\u3002`,l.quality?.startsWith("legacy")&&"\u6B64\u70B9\u6CBF\u7528\u539F\u7248\u5BFC\u89C8\u4F4D\u7F6E\uFF0C\u5C1A\u672A\u83B7\u5F97\u72EC\u7ACB\u5750\u6807\u8BC1\u636E\uFF1B\u865A\u7EBF\u6807\u6CE8\u8868\u793A\u5F85\u6838\u3002"])k&&X.append(we("p","",k));if(X.append(we("p","coords",`${l.lon?.toFixed(6)??""}\xB0E \xB7 ${l.lat?.toFixed(6)??""}\xB0N`),Su(l)),H.append(X),l.featured){let k=we("div","card-actions"),$=we("a","btn accent");$.href="tel:"+F1,$.innerHTML=H1,$.append(we("span","full","\u81F4\u7535 "+yp),we("span","short","\u81F4\u7535\u6C11\u5BBF")),$.setAttribute("aria-label","\u81F4\u7535\u5C45\u4E4B\u6797\u6C11\u5BBF "+yp),k.append($),Q.append(k)}};if(Ln&&(kt("#panel").classList.add("closed"),Zi()),Li(".place-item").forEach(N=>N.classList.toggle("selected",N.dataset.name===l.n)),!p){ai?.stopPreview(),Si.cancel(),b();return}let w=kt("#card");w.classList.contains("show")&&lo(w,440),up(),vu();let L=l.featured?_u():fp(l);kt("#flight-hint .fh-name").textContent=l.displayName||(l.featured?l.shortName:l.n),Gs(L,hp(L),()=>{if(_!==$a||zi!==l){Zi();return}w.classList.add("arrive"),b(),clearTimeout(w._arrive),w._arrive=setTimeout(()=>w.classList.remove("arrive"),1600)},150)}function G1(l){let p=hm(l,np);if(p){Qo(p,!1);return}pp(),ai?.stopPreview(),Si.cancel(),$a++,Kl();let _=l.positionQuality==="ml_roofprint",b=mp(l.name||l.precinct||l.templeGuess||"\u5BFA\u9662\u5EFA\u7B51","\u5BFA\u9662\u5EFA\u7B51",{cat:"temple",sub:l.precinct?`${l.precinct} \u5BFA\u9662\u8303\u56F4\u5185`:""}),w=we("div","chips");w.append(we("span","",`\u5360\u5730\u7EA6 ${Math.round(l.area)} m\xB2`),we("span","",`${l.levels||"-"} \u5C42`),we("span","",`\u5899\u9AD8 ${l.wallHeight.toFixed(1)} m`)),b.append(w);let L=_p("\u5916\u89C2\u4E0E\u6570\u636E\u4F9D\u636E");L.append(we("p","",_?"\u5E73\u9762\u8F6E\u5ED3\u6765\u81EA\u5F71\u50CF\u8BC6\u522B\uFF0C\u53EF\u80FD\u5305\u542B\u8BC6\u522B\u8BEF\u5DEE\u3002":"\u5E73\u9762\u5F62\u72B6\u4E0E\u671D\u5411\u6765\u81EA\u5730\u56FE\u8BB0\u5F55\u3002")),l.styleRule&&L.append(we("p","",`\u5916\u89C2\u4F9D\u636E\uFF08${{observed:"\u7167\u7247\u89C2\u5BDF",documented:"\u6587\u732E\u8BB0\u8F7D",inferred:"\u63A8\u65AD",secondary:"\u4E8C\u624B\u8D44\u6599"}[l.styleCertainty]||l.styleCertainty||"\u63A8\u65AD"}\uFF09\uFF1A${l.styleRule}\u3002\u9010\u680B\u697C\u5C42\u4E0E\u95E8\u7A97\u672A\u7ECF\u5B9E\u6D4B\u3002`)),L.append(Su({sources:[{name:"\u67E5\u770B\u5EFA\u7B51\u6570\u636E\u6765\u6E90",url:l.source}]})),b.append(L);let N=we("div","card-actions"),W=B1("ghost",k1,"\u73AF\u770B\u8FD9\u680B\u5EFA\u7B51");W.onclick=()=>{up(),Gs(ar(...l.center,Math.max(70,l.width*3),yu()+70,66)),vu()},N.append(W),b.append(N)}let Mp=new Fh,bp=new ge;function W1(l){if(Si.active||!jt.visible)return;bp.set(l.clientX/innerWidth*2-1,-l.clientY/innerHeight*2+1),Mp.setFromCamera(bp,ue);let p=Mp.intersectObjects(kn,!0)[0],_=p&&cm(p.object,v1,np);if(_){Qo(_,!1);return}let b=p&&um(p.object,p.faceIndex,e.buildings,rp);b?.style==="temple"?G1(b):Ln&&Ko()}let Sp=l=>Xl==="all"||(S1[Xl]||[Xl]).includes(l.category);function X1(l,p=qo){return Sp(l)&&sp.score(l,p)>=0}function nc(l){let p=kt("#place-list");p.classList.toggle("animate",!!l),p.replaceChildren();let _=sp.search(qo,{accept:w=>Sp(w)&&(Wr(qo)?!0:w.searchable||w===Mr)});kt("#list-summary").textContent=`${_.length} \u4E2A\u7ED3\u679C \xB7 \u53EF\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u516C\u5171\u8BBE\u65BD\u4E0E\u5C45\u4E4B\u6797`;let b=_.slice(0,qo?400:220);b.forEach((w,L)=>{let N=we("button","place-item"+(w===Mr?" featured":"")+(w===zi?" selected":""));l&&(N.style.animationDelay=Math.min(L,14)*16+"ms"),N.dataset.name=w.n,N.dataset.placeId=w.placeId,N.type="button",N.append(we("span","pi-icon c-"+w.category,w===Mr?"\u5BBF":b1[w.category]||"\xB7"));let W=we("span","pi-text");W.append(we("strong","",w.displayName||(w===Mr?w.shortName:w.n)),we("small",fu(w)?"estimate":"",w===Mr?`\u7CBE\u9009\u6C11\u5BBF \xB7 ${w.address}`:[xp[w.category],w.highlight||(w.viewing?`\u53EF\u8FDC\u773A${w.viewing.name}`:w.zone)].filter(Boolean).join(" \xB7 ")+(fu(w)?" \xB7 \u4F4D\u7F6E\u5F85\u6838":""))),N.append(W),N.onclick=()=>Qo(w,!0),p.append(N)}),_.length>b.length&&p.append(we("p","empty",`\u53E6\u6709 ${_.length-b.length} \u4E2A\u70B9\u4F4D\u672A\u5217\u51FA\uFF0C\u8BF7\u8F93\u5165\u540D\u79F0\u3001\u95E8\u724C\u6216\u6751\u540D\u7F29\u5C0F\u8303\u56F4\u3002`)),_.length||p.append(we("p","empty","\u6CA1\u6709\u5339\u914D\u7684\u5730\u70B9\u3002\u53EF\u4EE5\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u6751\u540D\u6216\u8F66\u7AD9\u3001\u516C\u5395\u3001\u505C\u8F66\u573A\uFF0C\u4F8B\u5982\u201C\u5316\u57CE\u5BFA\u201D\u201C\u51E4\u51F0\u677E\u201D\u201C\u8F66\u7AD9\u201D\u3002"))}let q1=sm(kt("#search"),l=>{qo=l,dt=!0,nc()}),Y1=()=>q1.flush();Li("[data-category]").forEach(l=>l.onclick=()=>{Y1(),Xl=l.dataset.category,Li("[data-category]").forEach(p=>p.classList.toggle("active",p===l)),nc(!0)}),nc();function Ep(){dp(kt(".panel-tabs"),kt(".panel-tabs .active"),"--tab-x","--tab-w")}function ic(l){let p=kt(".panel-tabs .active")?.dataset.tab;Li(".panel-tabs [data-tab]").forEach(_=>{let b=_.dataset.tab===l;_.classList.toggle("active",b),_.setAttribute("aria-selected",b),_.tabIndex=b?0:-1}),kt("#tab-routes").hidden=l!=="routes",kt("#tab-places").hidden=l!=="places",kt("#tab-guide").hidden=l!=="guide",l==="places"&&p!=="places"&&nc(!0),Ep()}function ta(l){let p=kt("#panel"),_=document.activeElement;p.classList.contains("closed")&&!p.contains(_)&&(Eu=_!==document.body?_:null),ai?.stopPreview(),!Ln&&(kt("#card").classList.contains("show")||Si.destination?.onDone)&&Ko(!1),Si.cancel(),l&&ic(l),Ka("directory"),p.classList.remove("closed"),Qa(),requestAnimationFrame(Ep);let b=kt(".tab-pane:not([hidden])");po(b?.id==="tab-places"?kt("#search"):b?.id==="tab-routes"&&!kt("#route-detail").hidden?kt("#route-detail"):kt('.panel-tabs [aria-selected="true"]'))}Li(".panel-tabs [data-tab]").forEach(l=>l.onclick=()=>ic(l.dataset.tab)),ic("routes"),Yg(e,kt("#guide")),kt(".panel-tabs").addEventListener("keydown",l=>{let p=Li(".panel-tabs [data-tab]"),_=p.indexOf(document.activeElement),b={ArrowLeft:_-1,ArrowRight:_+1,Home:0,End:p.length-1}[l.key];if(_<0||b===void 0)return;l.preventDefault();let w=p[(b+p.length)%p.length];ic(w.dataset.tab),w.focus()});function wp(){let l=kt("#panel"),p=l.contains(document.activeElement);return l.classList.add("closed"),kt("#search").blur(),Qa(),p}function Tu(l){(l||Za())&&tc(Eu,kt("#route-hud .rh-list"),kt("#search-open")),Eu=null}kt("#panel-close").onclick=()=>{let l=ai?.active&&!ai.canResume&&!kt("#tab-routes").hidden,p=wp();l&&(ai.close(),bu("town")),Tu(p)},kt("#search-open").onclick=()=>ta("places"),kt("#panel-open").onclick=()=>ta(kt(".panel-tabs .active")?.dataset.tab||"routes"),Ln&&kt("#panel").classList.add("closed"),kt("#featured-cta").onclick=()=>{Qo(Mr,!0),Li("[data-view]").forEach(l=>l.classList.toggle("active",l.id==="featured-cta")),qa()};let sc=()=>Ln&&kt("#panel").classList.contains("closed")&&kt("#panel").offsetWidth>innerWidth*.6,$1=document.body.appendChild(we("div","sb-probe")),rc=()=>{let l=kt("#panel .sheet-grip"),p=kt(".panel-tabs");return Math.round((l?.offsetHeight||20)+p.offsetHeight+14+$1.offsetHeight)},Tp=()=>sc()&&!document.body.matches(".card-open,.route-on,.settings-open,.map-chrome-hidden"),Au=null;kt("#panel").addEventListener("pointerdown",l=>{Au=sc()&&l.isPrimary?{id:l.pointerId,y:l.clientY}:null}),kt("#panel").addEventListener("pointerup",l=>{let p=Au;Au=null,p&&l.pointerId===p.id&&p.y-l.clientY>24&&sc()&&ta(kt(".panel-tabs .active")?.dataset.tab)}),kt("#panel").addEventListener("click",l=>{if(!sc())return;let p=l.target.closest(".panel-tabs [data-tab]");l.preventDefault(),l.stopPropagation(),ta(p?p.dataset.tab:kt(".panel-tabs .active")?.dataset.tab)},!0),kt("#settings-toggle").onclick=()=>{let l=kt("#settings").classList.contains("collapsed");l&&Ka("settings"),ja(l)},ja(!1);function Z1(){let l=innerWidth,p=innerHeight,_=kt("#panel"),b=kt("#card"),w=!_.classList.contains("closed"),L=kt("#route-hud"),N=kt(".stamp-row"),W=N,H=document.body.classList.contains("map-chrome-hidden")?0:Ln?kt("#topbar").getBoundingClientRect().bottom:0,U=p,Q=0,X=l,k=!!W?.offsetWidth&&getComputedStyle(W).visibility!=="hidden";if(Ln)w?_.offsetWidth>l*.6?U=_.offsetTop:X=_.offsetLeft:(Tp()&&(U=Math.min(U,p-rc())),l>p&&k&&(X=N.offsetLeft-8));else{Q=Ap(b.classList.contains("show")?b:w?_:null),k&&(X=N.offsetLeft-12);let $=kt(".map-meta");$.offsetHeight&&(U=Math.min(p,$.offsetTop-8))}return!L.hidden&&L.offsetParent&&(H=Math.max(H,L.getBoundingClientRect().bottom)),{left:Q,top:H,right:X,bottom:U,shiftX:Br.x,shiftY:Br.y}}let J1="#topbar,#map-hint,.stamp-tools,.tool-layers,.tool-panel,.map-meta>*,#route-hud,#flight-hint,.settings-wrap";function j1(){let l=[];for(let p of Li(J1)){if(!p.offsetWidth||p.closest(".is-hidden")||getComputedStyle(p).visibility==="hidden")continue;let _=p.getBoundingClientRect();l.push([_.left,_.top,_.right,_.bottom])}return l}ai=Wg({routes:e.routes||[],scene:Ut,world:Ft,camera:ue,controls:be,hAt:f,realH:g,fly:Gs,pose:ar,openPanel:ta,isMobile:()=>Ln,visibleRect:Z1,covers:j1,onFrame:l=>ap.push(l),cancelFlight:()=>{Si.destination?.onDone||Si.cancel()},onPlaybackChange:()=>{lr=null,$o&&Zi(),V1()},closeSheetsForRoute:()=>{let l=document.activeElement,p=Ln&&!kt("#panel").classList.contains("closed")&&kt("#panel").contains(l)||kt("#card").classList.contains("show")&&kt("#card").contains(l);Ko(!1),Ln&&kt("#panel").classList.add("closed"),Qa(),p&&po(kt("#route-hud .rh-play"))}}),kt("#route-hud .rh-close").onclick=()=>{let l=kt("#route-hud").contains(document.activeElement),p=kt("#card").classList.contains("show"),_=!!Si.destination?.onDone;ai.close(),p||_?Ls={...Mu(),view:"town"}:bu("town"),(l||Za())&&tc(p?kt("#card .card-head h2"):null,_?Ja:null,!Ln&&!kt("#panel").classList.contains("closed")?kt("#route-list .route-card"):null,kt("#search-open"))},t1({compact:Fd,closePanel:()=>Tu(wp())}),addEventListener("sheetchange",()=>Zi());for(let l of Li(".kind"))l.setAttribute("aria-pressed",String(!Yo.has(l.dataset.kind))),l.onclick=()=>{let p=l.dataset.kind,_=Yo.has(p);_?Yo.delete(p):Yo.add(p),l.setAttribute("aria-pressed",String(_)),l.classList.remove("flip"),l.offsetWidth,l.classList.add("flip"),ao.set("hiddenKinds",[...Yo].join(",")),dt=!0};kt("#layer-buildings").onchange=l=>jt.visible=l.target.checked,kt("#layer-trees").onchange=l=>{Qd=l.target.checked,tp()},kt("#layer-trails").onchange=l=>Ct.visible=l.target.checked,kt("#height").oninput=l=>{be.dispatchEvent({type:"gesturestart"});let p=Ft.scale.y;u=+l.target.value;let _=u/c;l.target.style.setProperty("--fill",(u-1)/.8*100+"%"),Ft.scale.y=_,kt("#height-value").textContent=u===1?"\u771F\u5B9E\u6BD4\u4F8B \xD71.0":`\u5730\u5F62\u589E\u5F3A \xD7${u.toFixed(1)}`;let b=f(be.target.x,be.target.z)*(_-p);if(be.target.y+=b,ue.position.y+=b,Ls){let w=f(Ls.target.x,Ls.target.z)*(_-p);Ls.target.y+=w,Ls.pos.y+=w}for(let w of or)w.label&&(w.label.position.y=(w.top+5)*_);for(let w of $l)w.label.position.y=(w.top+4)*_},kt("#data-content").innerHTML=n1({W:n,D:s,stats:e.stats,transit:e.transit,places:or});let oc=null;kt("#guide-data")?.addEventListener("click",l=>{oc=l.currentTarget,Ka("data"),kt("#data-dialog").showModal(),Zi()}),kt("#data-close").onclick=wu,kt("#data-dialog").onclick=l=>{l.target===kt("#data-dialog")&&wu()},kt("#data-dialog").addEventListener("close",()=>{$o&&(oc?(ta("guide"),po(oc)):Zi(),oc=null)});let K1=43,Fr={x:0,y:0},Br={x:0,y:0};function Ru(){let l=innerWidth,p=innerHeight,{x:_,y:b}=Fr,w=l+2*Math.abs(_),L=p+2*Math.abs(b);ue.aspect=w/L,ue.fov=Math.atan(Math.tan(K1*Math.PI/360)*L/p)*360/Math.PI,w>l+1||L>p+1?ue.setViewOffset(w,L,_>0?2*_:0,b>0?2*b:0,l,p):ue.clearViewOffset(),ue.updateProjectionMatrix()}function Ap(l){return l&&l.offsetWidth?l.offsetLeft+l.offsetWidth+12:0}function Zi(){let l=innerWidth,p=innerHeight,_=kt("#card"),b=kt("#panel"),w=document.body,L=!b.classList.contains("closed"),N=_.classList.contains("show"),W=!kt("#settings").classList.contains("collapsed"),H=!!Si.destination?.onDone,U=0,Q=0,X=kt("#viewer").classList.contains("show"),k=L||N||H||!!ai?.active||kt("#data-dialog").open||X,$=Ln?k||W:!!ai?.active;w.classList.toggle("panel-open",L),w.classList.toggle("card-open",N),w.classList.toggle("settings-open",W),w.classList.toggle("card-flight",H),w.classList.contains("map-chrome-hidden")!==$&&(w.classList.toggle("map-chrome-hidden",$),$&&FS.stop());for(let ft of Li(".map-chrome")){let Dt=Ln?ft.id==="settings"?k:$:$&&ft.matches("#topbar,#map-hint");if(ft.inert!==(Dt||X)&&(ft.inert=Dt||X),ft.classList.contains("is-hidden")!==Dt){ft.classList.toggle("is-hidden",Dt),ft.setAttribute("aria-hidden",String(Dt)),ft.matches("button")&&(ft.disabled=Dt);for(let ut of ft.querySelectorAll("button"))ut.disabled=Dt}}for(let ft of kt("#app").children){if(ft.id==="viewer"||ft.matches(".map-chrome,dialog"))continue;let Dt=X||ft.id==="panel"&&!Ln&&N;ft.inert!==Dt&&(ft.inert=Dt)}let j=kt("#flight-hint"),at=!Fl&&H&&!!j.querySelector(".fh-name").textContent;if(at&&!j.classList.contains("show")?Vo(j):!at&&j.classList.contains("show")&&lo(j,240),!Ln)U=-Ap(N?_:L||H?b:null)/2;else{let ft=N?_:L?b:null;if(ft&&ft.offsetWidth>l*.6){let Dt=kt("#topbar"),ut=$?ft===_?8:0:Dt.offsetTop+Dt.offsetHeight;Q=Math.max(0,p/2-(ut+ft.offsetTop)/2)}else if(ft)U=Math.max(0,(l-ft.offsetLeft)/2);else if(Ln&&!$&&b.offsetWidth>l*.6){let Dt=kt("#topbar");Q=Math.max(0,p/2-(Dt.offsetTop+Dt.offsetHeight+p-rc())/2)}}Br={x:U,y:Q},$o||(Fr={x:U,y:Q},Ru())}function Qa(){dt=!0,mo(),M.setCeiling(A()),q(P);let l=innerWidth,p=innerHeight,_=Fd(),b=_!==Ln;b&&(Ln=_,_&&(kt("#panel").classList.add("closed"),ja(!1)),x.shadowMap.enabled=Te.castShadow=I()),x.setSize(l,p),R.setSize(l,p);let w=!Ln&&!kt("#panel").classList.contains("closed");document.body.classList.toggle("with-panel",w),Ln&&document.documentElement.style.setProperty("--peek",rc()+"px"),Zi(),Ru(),qa(),b&&zi&&kt("#card").classList.contains("show")&&!Si.active&&Gs(zi.featured?_u():fp(zi),700)}function ea(){let l=window.visualViewport,p=l?l.height:innerHeight,_=document.activeElement===kt("#search"),b=Ln&&_&&l?Math.max(0,innerHeight-l.height-l.offsetTop):0;document.documentElement.style.setProperty("--visible-height",`${Math.round(p)}px`),document.documentElement.style.setProperty("--keyboard-inset",b>120?`${Math.round(b)}px`:"0px"),document.body.classList.toggle("keyboard-open",b>120)}window.visualViewport?.addEventListener("resize",ea),window.visualViewport?.addEventListener("scroll",ea),addEventListener("focusin",ea),addEventListener("focusout",()=>requestAnimationFrame(ea)),addEventListener("resize",ea),ea(),addEventListener("keydown",l=>{let p=kt("#viewer");if(!p.hidden){l.key==="Escape"?O1():(l.key==="ArrowLeft"||l.key==="ArrowRight")&&p._go(l.key==="ArrowLeft"?-1:1);return}if(l.key==="Escape"&&!kt("#data-dialog").open){let _=kt("#panel"),b=Ln&&!_.classList.contains("closed"),w=_.contains(document.activeElement);Ko(),Ka("detail"),Ln||ja(!1),b&&Tu(w)}}),addEventListener("resize",Qa),Qa();let tl=new V;function Rp(l,p=4,_=0){let b=ue.position,w=l.label.position,L=_?1-_/Math.max(_*1.2,b.distanceTo(w)):1;for(let N=2;N<24&&N/24<L;N++){let W=N/24,H=b.x+(w.x-b.x)*W,U=b.z+(w.z-b.z)*W;if(!(Math.abs(H)>n/2||Math.abs(U)>s/2)&&f(H,U)*Ft.scale.y>b.y+(w.y-b.y)*W+p)return!0}return!1}let Cp="#topbar,#map-hint,.stamp-tools,.tool-layers,.tool-panel,.map-meta,#route-hud,#flight-hint,#panel,#card,.settings-wrap";function Q1(l){let p=0,_=0;for(let b=l;b;b=b.offsetParent)p+=b.offsetLeft,_+=b.offsetTop;return[p,_,p+l.offsetWidth,_+l.offsetHeight]}function tx(){let l=innerWidth,p=innerHeight,_=!kt("#settings").classList.contains("collapsed");lt=!1,vt=[],Kt++;for(let b of Li(Cp)){if(!b.offsetWidth||b.closest(".is-hidden")||b.id==="panel"&&b.classList.contains("closed")&&!Tp()||(b.id==="card"||b.id==="flight-hint")&&!b.classList.contains("show")||b.matches(".settings-wrap")&&!_||getComputedStyle(b).visibility==="hidden")continue;let w=Q1(b);b.id==="panel"&&b.classList.contains("closed")&&(w[1]=p-rc()),b.matches(".sheet")?(Ln?b.offsetWidth>l*.6?(w[0]=0,w[2]=l):(w[1]=0,w[2]=l):w[0]=w[1]=0,w[3]=p):(w[0]<16&&(w[0]=0),l-w[2]<16&&(w[2]=l),w[1]<16&&(w[1]=0),p-w[3]<16&&(w[3]=p)),(b.matches(".sheet")||Ln&&b.matches(".settings-wrap"))&&w.push(1),vt.push(w)}}function mo(){lt=!0,mo.t||(dt=!0),clearTimeout(mo.t),mo.t=setTimeout(()=>{mo.t=0,lt=dt=!0},520)}{let l=new MutationObserver(mo),p=window.ResizeObserver&&new ResizeObserver(mo);l.observe(document.body,{attributes:!0,attributeFilter:["class"]});for(let _ of Li(Cp))l.observe(_,{attributes:!0,attributeFilter:["class","hidden"]}),p?.observe(_)}function ex(l,p){let _=l.pos;if(_&&_.ox===p.ox&&_.oy===p.oy&&_.len===p.len&&_.ang===p.ang)return;l.pos=p;let b=l.el.style;b.setProperty("--dx",p.ox+"px"),b.setProperty("--dy",p.oy+"px"),b.setProperty("--len",p.len+"px"),b.setProperty("--ang",p.ang+"deg")}let nx=l=>({ox:0,oy:-l.stem,len:l.stem,ang:-90});function ix(l,p=!1){J++;let _=!1;ot.length=0;let b=kt("#layer-labels").checked,w=[],L=innerWidth,N=innerHeight,W=ue.position,H=ip??(Ln?28:60);b&&!l&&lt&&tx();let U=l||(b?vt:[]),Q=U.filter(F=>F[4]),X=U.filter(F=>!F[4]),k=!kt("#panel").classList.contains("closed")&&!kt("#tab-places").hidden,$=document.body.classList.contains("route-on");for(let F of C1){let rt=F.label.position,yt=Math.hypot(rt.x-W.x,rt.y-W.y,rt.z-W.z),it=F===zi?2:F.tier||0,xt=b&&P1(F)&&(!$||F===zi)&&(yt<F.limit||F===zi||F.hall&&F.parent===zi&&yt<900)&&(F.road||F.hall||F.featured||F===zi||!k||X1(F,qo)),ht=0,st=0;if(xt){tl.copy(rt).project(ue),ht=(tl.x+1)*L/2,st=(1-tl.y)*N/2;let At=F.labelWidth/2,Ce=st-F.labelHeight;if(tl.z>1||tl.z<0||(it?ht<4||ht>L-4||st<4||st>N-8:ht<At+4||ht>L-At-4||Ce<4||st>N-18))xt=!1;else if(it){for(let Lt of it>1?Q:U)if(ht>Lt[0]&&ht<Lt[2]&&st>Lt[1]&&st<Lt[3]){xt=!1;break}}else for(let Lt of U)if(ht-At<Lt[2]&&ht+At>Lt[0]&&Ce<Lt[3]&&st+4>Lt[1]){xt=!1;break}}if(xt&&!F.road&&!F.featured){let At=it?Rp(F,F.occ?0:10,150):Rp(F);At!==F.occ?(F.occN=(F.occN||0)+1,F.occ===void 0||F.occN>=2?(F.occ=At,F.occN=0):_=!0):F.occN=0,F.occ&&(xt=!1)}w.push({p:F,dist:yt,x:ht,y:st,v:xt,tier:it})}w.sort((F,rt)=>!!rt.p.featured-!!F.p.featured||(rt.p===zi)-(F.p===zi)||rt.tier-F.tier||F.p.p-rt.p.p||F.dist-rt.dist),ql=0;let j=(F,rt)=>Math.max(0,Math.min(F[2],rt[2])-Math.max(F[0],rt[0]))*Math.max(0,Math.min(F[3],rt[3])-Math.max(F[1],rt[1])),at=(F,rt,yt)=>F>yt[0]&&F<yt[2]&&rt>yt[1]&&rt<yt[3],ft=(F,rt,yt,it,xt)=>{let ht=0,st=1,At=yt-F,Ce=it-rt;for(let[Lt,ce]of[[-At,F-xt[0]],[At,xt[2]-F],[-Ce,rt-xt[1]],[Ce,xt[3]-rt]])if(Lt){let Rt=ce/Lt;if(Lt<0){if(Rt>st)return!1;Rt>ht&&(ht=Rt)}else{if(Rt<ht)return!1;Rt<st&&(st=Rt)}}else if(ce<0)return!1;return st-ht>.02},Dt=(F,rt)=>{let yt=(it,xt,ht)=>(xt[0]-it[0])*(ht[1]-it[1])-(xt[1]-it[1])*(ht[0]-it[0]);return yt(F[0],F[1],rt[0])*yt(F[0],F[1],rt[1])<0&&yt(rt[0],rt[1],F[0])*yt(rt[0],rt[1],F[1])<0},ut=[],Xt=[],qt=w.filter(F=>F.v&&F.tier).map(F=>[F.x,F.y,F.p]),St=0;for(let F of w){let rt=null;if(F.v){let yt=F.p,it=yt.labelWidth/2,xt=yt.labelHeight-yt.stem,ht=[F.x,F.y],st=(At,Ce)=>{let Lt=[F.x+At-it,F.y+Ce-xt,F.x+At+it,F.y+Ce],ce=yi(F.x,Lt[0],Lt[2]),Rt=yi(F.y,Lt[1],Lt[3]),Wt=Math.hypot(ce-F.x,Rt-F.y);return{ox:Math.round(At*2)/2,oy:Math.round(Ce*2)/2,len:Wt<3?0:Math.round(Wt*2)/2,ang:Math.round(Math.atan2(Rt-F.y,ce-F.x)*180/Math.PI),r:Lt,t:[ce,Rt]}};if(F.tier){let At=[st(0,-yt.stem)],Ce=yt.pos;Ce&&At.push(st(Ce.ox,Ce.oy));let Lt=wt=>{let Nt=Math.max(0,2-wt.r[0])+Math.min(0,L-2-wt.r[2]),et=Math.max(0,2-wt.r[1])+Math.min(0,N-2-wt.r[3]);return Nt||et?st(wt.ox+Nt,wt.oy+et):null},ce=X.some(wt=>at(F.x,F.y,wt)),Rt=ce?280:190,Wt=yt.featured?7:4;for(let wt of ce?[10,26,48,76,110,150,200,250]:[10,26,48,76,110,150])for(let Nt=0;Nt<12;Nt++){let et=(Nt*30-90)*Math.PI/180,Ht=Math.cos(et),pe=Math.sin(et),se=Math.min(Math.abs(Ht)>.001?it/Math.abs(Ht):1e9,Math.abs(pe)>.001?xt/2/Math.abs(pe):1e9),Ne=st(Ht*(wt+se),pe*(wt+se)+xt/2);At.push(Ne);let Ke=Lt(Ne);Ke&&At.push(Ke)}for(let wt of X)if(!(Math.max(wt[0]-F.x,F.x-wt[2],wt[1]-F.y,F.y-wt[3])>40))for(let et of[st(0,wt[3]+4+xt-F.y),st(0,wt[1]-4-F.y),st(wt[0]-4-it-F.x,xt/2),st(wt[2]+4+it-F.x,xt/2)]){At.push(et);let Ht=Lt(et);Ht&&At.push(Ht)}let ye=null,_e=1/0,Z=null,Et=1/0;for(let wt of At){let Nt=wt.r;if(Nt[0]<1||Nt[2]>L-1||Nt[1]<1||Nt[3]>N-1||wt.len>Rt)continue;let et=.8*Math.max(0,wt.len-yt.stem);if(Ce){let Ne=Math.hypot(wt.ox-Ce.ox,wt.oy-Ce.oy);et+=p?1.2*Ne+4*Math.max(0,Ne-70):Ne<2?-2:0}if(et>=_e)continue;let Ht=[Nt[0]-2,Nt[1]-2,Nt[2]+2,Nt[3]+2],pe=0;for(let Ne of U)pe+=4*j(Nt,Ne);for(let Ne of ut)pe+=4*j(Ht,Ne);for(let[Ne,Ke,en]of qt)(en!==yt?at(Ne,Ke,[Ht[0]-3,Ht[1]-3,Ht[2]+3,Ht[3]+3]):wt!==At[0]&&at(Ne,Ke,[Ht[0]-Wt,Ht[1]-Wt,Ht[2]+Wt,Ht[3]+Wt]))&&(pe+=en===yt?3e3:1500);for(let[Ne,Ke]of Xt)ft(Ne[0],Ne[1],Ke[0],Ke[1],[Nt[0]+3,Nt[1]+3,Nt[2]-3,Nt[3]-3])&&(pe+=1200);if(F.tier<2&&pe||pe+et>=_e)continue;if(wt.len){let[Ne,Ke]=wt.t;for(let en of ut)ft(F.x,F.y,Ne,Ke,[en[0]+3,en[1]+3,en[2]-3,en[3]-3])&&(et+=1200);for(let en of Xt)Dt([ht,wt.t],en)&&(et+=600);for(let en of X)!at(F.x,F.y,en)&&ft(F.x,F.y,Ne,Ke,[en[0]-4,en[1]-4,en[2]+4,en[3]+4])&&(et+=900)}let se=pe+et;if(se<_e&&(_e=se,ye=wt),!pe&&se<Et&&(Et=se,Z=wt),se<=0)break}rt=F.tier>1?ye||At[0]:Z,rt?(ut.push([rt.r[0]-2,rt.r[1]-2,rt.r[2]+2,rt.r[3]+2]),rt.len&&Xt.push([ht,rt.t]),ql++):F.v=!1}else{let At=[F.x-it-2,F.y-yt.labelHeight-2,F.x+it+2,F.y+4];St>=H||ut.some(Ce=>j(At,Ce))||qt.some(([Ce,Lt])=>at(Ce,Lt,At))||Xt.some(([Ce,Lt])=>ft(Ce[0],Ce[1],Lt[0],Lt[1],At))?F.v=!1:(ut.push(At),St++,ql++)}}ex(F.p,rt||nx(F.p)),F.v?(F.p.label.parent||Ut.add(F.p.label),F.p.label.visible=!0,ot.push(F.p.label)):F.p.label.parent&&Ut.remove(F.p.label)}return _}function sx(){I1(),E.children=ot.filter(p=>p.parent).concat(ai?.labelObjects||[],Or),R.render(E,ue);let l=+Zo.style.zIndex||0;for(let p of ai?.labelObjects||[])if(p.element.classList.contains("named")){let _=1e3+(+p.element.style.zIndex||0);p.element.style.zIndex=_,l=Math.max(l,_+1)}Zo.style.zIndex=l,Ot++}let el=0,Pp=0,Cu=0,ac=!1,zr=0,go=0,nl=0,Is=[],il=16.7,xo=0,Pu=0,Lu=!0,Iu=!0,Lp=0,Ip=0,Dp=0,Up=new Un,Np=new Un,Op=new V,Fp=new ys;for(let l of["pointerdown","pointermove","wheel","keydown","input","change","click"])addEventListener(l,p=>{Cu=performance.now(),l!=="pointermove"&&!Jo.contains(p.target)&&(lr=null),["keydown","input","change","click"].includes(l)&&(dt=!0)},{capture:!0,passive:!0});function lc(l){go=l,zr=performance.now()+3e3,Is=[]}function cc(l,p){l=Math.max(0,Math.min(Bd,l));let _=hi,b=_r;hi=l,_r=p==="emergency",(l!==_||_r!==b)&&ep()}function Bp(l,p){if(l.action==="resolution-down"||l.action==="resolution-up")return q(!1,p),!0;if(l.action==="tier-down"){if(Lu=!1,hi>0)cc(go===2&&hi>nl?nl:hi-1,"slow");else if(!_r)cc(0,"emergency");else return!1;return ao.set("autoTier",hi),!0}return!1}function rx(l,p){if(!(p-C<500)){if(zr){if(p<zr-2200||(Is.push(Math.min(l,250)),p<zr||Is.length<12))return;let _=M.observe(Is,p);if(il=_.mean,xo=0,Bp(_,p)){lc(go===2&&hi>nl?2:1);return}if(zr=0,Is=[],Pu=p+3e3,go===1&&Lu&&_.fast&&M.limit===M.ceiling&&hi<Bd&&!_r){Lu=!1,nl=hi,cc(hi+1,"probe"),lc(2);return}go===2&&_.mean>22&&cc(nl,"probe-revert"),go=0,ao.set("autoTier",hi);return}if(il=xo?il+(Math.min(l,250)-il)*.05:Math.min(l,250),xo++,Is.push(Math.min(l,250)),Is.length>240&&Is.shift(),p>Pu&&xo>45){let _=M.observe(Is,p);Bp(_,p),xo=0,Is=[],Pu=p+3e3}}}document.addEventListener("visibilitychange",()=>{document.hidden&&(lr=null),el=0,ac=!1,Is=[],xo=0,dt=!0,!document.hidden&&zr&&lc(go)});function zp(l){if(requestAnimationFrame(zp),document.hidden){el=0;return}let p=el?l-el:16.7;el=l;for(let Q of ap)Q(l,p);Si.update(l);let _=be.update(),b=Fr.x!==Br.x||Fr.y!==Br.y;if(b){let Q=Fl?1:1-Math.pow(.86,p/16.7);for(let X of["x","y"])Fr[X]+=(Br[X]-Fr[X])*Q,Math.abs(Fr[X]-Br[X])<.4&&(Fr[X]=Br[X]);Ru()}let w=nr&&!zr&&!Si.active&&!_&&!b&&!ai?.previewing&&l-Cu>1500;if(w&&!dt&&!Zl&&l-Pp<(l-Cu>8e3?98:48)){ac=!1;return}ac&&!w?rx(p,l):zr||(Is=[],xo=0),ac=!0,Pp=l,q(w,l),Dp++;for(let Q of hu){let X=Fl?Q.phase:Q.kind==="funicular"?(Math.sin(l/16e3)*.5+.5)*.96+.02:(l/14e4+Q.phase)%1,k=Q.curve.getPoint(X);Q.g.position.copy(k),Q.kind==="cable"&&(Q.g.position.y-=5.5);let $=Q.curve.getTangent(X);Q.g.rotation.y=Math.atan2(-$.z,$.x)}let L=ue.position.distanceTo(be.target),N=Nr[hi];for(let Q of an)Q.visible=L<N.landmarkDist;for(let Q of uu)Q.update(L);for(let Q of Xa)Q.trunk&&(Q.trunk.visible=L<N.trunkDist);for(let Q of bi)Q.visible=L<N.detailDist;if(co){let Q=ue.position.distanceTo(co.position),X=yi(Q/160,1,26);co.scale.setScalar(X),co.rotation.y=l/1400;let k=Mr;k?.label&&(k.label.position.y=(co.userData.base+co.userData.head*X)*Ft.scale.y+2*X)}ue.updateMatrixWorld();let W=!Up.equals(ue.matrixWorld)||!Np.equals(ue.projectionMatrix);W&&(Iu=!0);let H=dt||Iu&&l-Lp>=110;if(H){let Q=ue.position.distanceTo(Op)>Math.max(.02,ue.position.distanceTo(be.target)*4e-4)||Fp.angleTo(ue.quaternion)>4e-4;Op.copy(ue.position),Fp.copy(ue.quaternion),Iu=ix(null,Q)||Q,Lp=l}if(H||W&&l-Ip>=110){Ip=l;let Q=be.target;Te.target.position.copy(Q),Te.position.set(Q.x-1200,Q.y+2100,Q.z-1300),kt("#north-arrow").style.transform=`rotate(${-yu()}deg)`,kt("#scene-status").textContent=L<350?"\u5EFA\u7B51\u8FD1\u666F \xB7 \u7EC6\u90E8\u590D\u539F":L<2100?"\u4E5D\u534E\u5C71\u8857\u533A \xB7 \u62D6\u52A8\u73AF\u770B":BS.matches?"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u53CC\u6307\u7F29\u653E";let X=L*2*Math.tan(43*Math.PI/360)/innerHeight*80;kt("#scale-line").textContent=X>1e3?`${(X/1e3).toFixed(1)} km`:`${Math.round(X/10)*10||5} m`}Vt(),x.render(Ut,ue);let U=ai?.updateLabels(l);(W||H||U||Zl)&&sx(),dt=Zl=!1,Up.copy(ue.matrixWorld),Np.copy(ue.projectionMatrix),++M1===30&&console.info("Map verification",JSON.stringify(window.mapDiagnostics))}function ox(){let l=kt("#map-hint");if(ao.get("hintSeen")||document.body.classList.contains("map-chrome-hidden"))return;ao.set("hintSeen","1"),Vo(l);let p=()=>{lo(l,260),removeEventListener("pointerdown",p,!0)};setTimeout(p,7e3),addEventListener("pointerdown",p,!0)}$o=!0,ep(),lc(1),kt("#loading").classList.add("done"),setTimeout(()=>{kt("#loading").hidden=!0,ox()},700),requestAnimationFrame(zp),window.mapDiagnostics={version:e.version,buildings:e.stats.buildings,places:or.length,businesses:e.stats.businesses,trees:Vl.length,bamboo:au.length,roads:e.roads.length,coordinateSystem:e.geo.crs,randomHouses:0,detailModel:"mapped footprints + area-rule facades; only \u5C45\u4E4B\u6797 named among businesses",signs:0,lanterns:fs.length,get drawCalls(){return x.info.render.calls},get frames(){return x.info.render.frame},get pixelRatio(){return x.getPixelRatio()},get quality(){return Nr[hi].name+(_r?"-":"")},get tier(){return hi},get frameMs(){return Math.round(il*10)/10},get triangles(){return x.info.render.triangles},get visibleLabels(){return ql},get resolutionLimit(){return M.limit},get idleResolution(){return P},get spatialMode(){return uu.some(l=>l.near)?"near":"far"},get labelPasses(){return Ot},get labelSelections(){return J},get labelCovers(){return vt.map(l=>l.map(Math.round))},get coverMeasures(){return Kt},get animationUpdates(){return Dp}}}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
