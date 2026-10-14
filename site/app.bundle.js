var Gr=i=>String(i??"").normalize("NFKC").toLowerCase().replace(/[\s()（）·.,，。\-_/]+/g,""),Qp=[["toilet",["\u516C\u5171\u5395\u6240","\u516C\u5395","\u5395\u6240","\u536B\u751F\u95F4","\u6D17\u624B\u95F4","wc"],i=>i.k==="\u516C\u5171\u5395\u6240"],["cable",["\u7D22\u9053","\u7F06\u8F66"],i=>i.category==="transport"&&/索道|缆车/.test(i.n)||i.k==="cable-car"],["bus",["\u666F\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u7AD9","\u5BA2\u8FD0\u7AD9","\u5DF4\u58EB\u7AD9","\u4E58\u8F66\u5904","\u8F66\u7AD9"],i=>i.category==="transport"&&/bus/.test(i.k)],["visitor",["\u6E38\u5BA2\u670D\u52A1\u5206\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3","\u6E38\u5BA2\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u7AD9"],i=>i.k==="\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3"],["ticket",["\u552E\u7968\u5904","\u552E\u7968\u70B9","\u552E\u7968\u4EAD","\u7968\u52A1"],i=>/售票/.test([i.n,...i.aliases||[]].join(" "))],["parking",["\u505C\u8F66\u573A","\u505C\u8F66\u5904","\u505C\u8F66\u4F4D","\u505C\u8F66"],i=>i.category==="service"&&/停车场|car park/.test(i.k)],["temple",["\u5BFA\u5E99","\u5BFA\u9662"],i=>i.category==="temple"],["hotel",["\u4F4F\u5BBF","\u9152\u5E97","\u65C5\u9986","\u65C5\u5E97"],i=>i.category==="hotel"],["guesthouse",["\u6C11\u5BBF","\u5BA2\u6808"],i=>i.category==="hotel"&&/民宿|客栈/.test(i.n+(i.k||""))],["sight",["\u666F\u70B9","\u666F\u89C2"],i=>["sight","nature"].includes(i.category)],["nature",["\u81EA\u7136\u666F\u89C2","\u5C71\u6C34\u666F\u89C2","\u5C71\u6C34"],i=>i.category==="nature"],["village",["\u6751\u843D","\u6751\u5E84","\u5730\u540D","\u793E\u533A"],i=>i.category==="village"],["service",["\u516C\u5171\u8BBE\u65BD","\u516C\u5171\u670D\u52A1"],i=>["service","transport"].includes(i.category)],["transport",["\u4EA4\u901A","\u4EA4\u901A\u8BBE\u65BD"],i=>i.category==="transport"]],Mx=Qp.flatMap(([i,t])=>t.map(e=>({term:Gr(e),id:i}))).sort((i,t)=>t.term.length-i.term.length);function bx(i){let t=[];for(let e of String(i??"").normalize("NFKC").toLowerCase().trim().split(/\s+/)){let n=Gr(e),s="";for(;n;){let r=Mx.find(a=>n.startsWith(a.term));r?(s&&t.push({text:s}),s="",t.push({group:r.id}),n=n.slice(r.term.length)):(s+=n[0],n=n.slice(1))}s&&t.push({text:s})}return t}function tm(i){let t=new Set,e=[];for(let a of i){if(!a.n||!Number.isFinite(a.x)||!Number.isFinite(a.z))continue;let o=a.placeId||a.n;if(t.has(o))continue;t.add(o);let l=[a.n,a.displayName].filter(Boolean).map(Gr),h=[a.shortName,...a.aliases||[],a.viewing?.name].filter(Boolean).map(Gr),u=[...l,...h,a.address,a.zone,a.k].filter(Boolean).map(Gr),f=new Set(Qp.filter(([,,m])=>m(a)).map(([m])=>m));e.push({place:a,names:l,aliases:h,texts:u,groups:f})}let n=null,s=new Map;function r(a){let o=String(a??"");if(o===n||(n=o,s=new Map,o.length>200))return s;let l=Gr(a),h=bx(a);for(let u of e){let f=-1;if(!String(a??"").trim())f=0;else if(!l)f=-1;else if(u.names.includes(l))f=1e3;else if(u.aliases.includes(l))f=900;else if(h.length&&h.every(m=>m.group?u.groups.has(m.group):u.texts.some(p=>p.includes(m.text)))){let m=h.filter(p=>p.text);f=u.names.some(p=>p.startsWith(l))?800:u.names.some(p=>p.includes(l))?700:u.aliases.some(p=>p.includes(l))?600:m.some(p=>u.names.some(y=>y.includes(p.text)))?500:m.some(p=>u.aliases.some(y=>y.includes(p.text)))?400:200}s.set(u.place,f)}return s}return{score(a,o){return r(o).get(a)??-1},search(a,{accept:o=()=>!0}={}){let l=r(a);return e.filter(h=>l.get(h.place)>=0&&o(h.place)).sort((h,u)=>l.get(u.place)-l.get(h.place)||(u.place.featured?1:0)-(h.place.featured?1:0)||(h.place.p??99)-(u.place.p??99)||h.place.n.localeCompare(u.place.n,"zh-CN")).map(h=>h.place)}}}function em(i,t,{delay:e=90}={}){let n=!1,s,r=()=>{clearTimeout(s),s=void 0},a=()=>{r(),n||t(i.value.trim())},o=u=>{r(),!(n||u?.isComposing)&&(s=setTimeout(a,e))},l=()=>{n=!0,r()},h=()=>{n=!1,o()};return i.addEventListener("input",o),i.addEventListener("compositionstart",l),i.addEventListener("compositionend",h),{flush:a,destroy(){r(),i.removeEventListener("input",o),i.removeEventListener("compositionstart",l),i.removeEventListener("compositionend",h)}}}function nm(i){let t=1/0,e=-1/0;for(let n=0;n<i.length;n++)i[n]<t&&(t=i[n]),i[n]>e&&(e=i[n]);return{min:t,max:e}}var im={"\u516C\u5395\uFF08\u4E09\u89D2\u6D32\u8F66\u7AD9\u505C\u8F66\u573A\u65C1\uFF09":609946470,"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":609892484,"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":609980796,"\u516C\u5171\u5395\u6240(AH-CIZ-0666)":609909660},Sx={"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":"facility:toilet-dongya","\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":"facility:toilet-huxingshan",\u864E\u5F62\u5C71\u8F66\u7AD9:"transport:huxingshan-station"},rl=i=>Sx[i]||`place:${i}`,sm="\u4E1A\u4E3B\u6307\u8BA4 \xB7 \u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E";function rm(i){i.places.some(e=>e.n==="\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09")||i.places.push({n:"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09",shortName:"\u516C\u5395",category:"service",k:"\u516C\u5171\u5395\u6240",p:3,zone:"\u4E5D\u534E\u8857\uFF08\u9547\u533A\uFF09",x:-1424,z:-17,lon:117.8115+-1424/95950,lat:30.482- -17/110900,address:"\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1",quality:"owner_reported",src:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09",sources:[{name:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09\uFF0C\u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E",url:""}],sourceFamilies:["owner"],coordinateMethod:"\u6A21\u578B\u5E73\u9762\u5750\u6807\u6309\u9879\u76EE\u6295\u5F71\u6362\u7B97\u4E3A\u8FD1\u4F3C WGS84",modelQuality:"schematic",note:"\u8BBE\u65BD\u7531\u4E1A\u4E3B\u6307\u8BA4\uFF1B\u4F4D\u7F6E\u53CA\u5F53\u524D\u5F00\u653E\u72B6\u6001\u672A\u72EC\u7ACB\u6838\u5B9E\u3002",searchable:!0});let t=i.places.find(e=>e.n==="\u864E\u5F62\u5C71\u8F66\u7AD9");t&&(t.aliases=[...new Set([...t.aliases||[],"\u864E\u5F62\u5C71\u8F66\u7AD9\u552E\u7968\u5904","\u864E\u5F62\u5C71\u552E\u7968\u5904"])]);for(let e of i.places)e.placeId=rl(e.n);return i.places}function om(i,t,e){for(let n=i;n;n=n.parent){if(n.userData?.placeId)return t.get(n.userData.placeId);if(n.userData?.landmark&&e.has(n.userData.landmark))return e.get(n.userData.landmark)}}function am(i,t){if(i?.style==="temple")for(let e of[i.name,i.precinct,i.templeGuess]){let n=t.get(e);if(n?.category==="temple")return n}}function lm(i,t,e,n){for(let s=i;s;s=s.parent){if(s.userData?.buildingId)return n.get(s.userData.buildingId);let r=s.userData?.triangleIds?.[t];if(r!==void 0)return e[r]}}var No={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ex=0,cm=1,wx=2;var q0=1,pd=2,Tr=3,to=0,ps=1,mn=2;var jr=0,ba=1,hm=2,um=3,fm=4,Tx=5,So=100,Ax=101,Rx=102,dm=103,pm=104,Cx=200,Px=201,Lx=202,Ix=203,Ef=204,wf=205,Dx=206,Ux=207,Nx=208,Ox=209,Fx=210,Bx=211,zx=212,kx=213,Hx=214,Vx=0,Gx=1,Wx=2,Vc=3,Xx=4,qx=5,Yx=6,$x=7,md=0,Zx=1,Jx=2,Kr=0,jx=1,Kx=2,Qx=3,gd=4,ty=5,ey=6;var Y0=300,wa=301,Ta=302,Tf=303,Af=304,Dh=306,eo=1e3,Js=1001,Rf=1002,Ai=1003,mm=1004;var Gu=1005;var ds=1006,ny=1007;var yl=1008;var Qr=1009,iy=1010,sy=1011,xd=1012,$0=1013,Zr=1014,Jr=1015,_l=1016,Z0=1017,J0=1018,wo=1020,ry=1021,js=1023,oy=1024,ay=1025,To=1026,Aa=1027,ly=1028,j0=1029,cy=1030,K0=1031,Q0=1033,Wu=33776,Xu=33777,qu=33778,Yu=33779,gm=35840,xm=35841,ym=35842,_m=35843,tg=36196,vm=37492,Mm=37496,bm=37808,Sm=37809,Em=37810,wm=37811,Tm=37812,Am=37813,Rm=37814,Cm=37815,Pm=37816,Lm=37817,Im=37818,Dm=37819,Um=37820,Nm=37821,$u=36492,Om=36494,Fm=36495,hy=36283,Bm=36284,zm=36285,km=36286;var Gc=2300,Wc=2301,Zu=2302,Hm=2400,Vm=2401,Gm=2402;var eg=3e3,Ao=3001,uy=3200,fy=3201,Uh=0,dy=1,Os="",On="srgb",Rr="srgb-linear",yd="display-p3",Nh="display-p3-linear",Xc="linear",li="srgb",qc="rec709",Yc="p3";var ea=7680;var Wm=519,py=512,my=513,gy=514,ng=515,xy=516,yy=517,_y=518,vy=519,Cf=35044;var Xm="300 es",Pf=1035,Ar=2e3,$c=2001,fr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ji=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qm=1234567,fl=Math.PI/180,vl=180/Math.PI;function ur(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ji[i&255]+ji[i>>8&255]+ji[i>>16&255]+ji[i>>24&255]+"-"+ji[t&255]+ji[t>>8&255]+"-"+ji[t>>16&15|64]+ji[t>>24&255]+"-"+ji[e&63|128]+ji[e>>8&255]+"-"+ji[e>>16&255]+ji[e>>24&255]+ji[n&255]+ji[n>>8&255]+ji[n>>16&255]+ji[n>>24&255]).toLowerCase()}function Ri(i,t,e){return Math.max(t,Math.min(e,i))}function _d(i,t){return(i%t+t)%t}function My(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function by(i,t,e){return i!==t?(e-i)/(t-i):0}function dl(i,t,e){return(1-e)*i+e*t}function Sy(i,t,e,n){return dl(i,t,1-Math.exp(-e*n))}function Ey(i,t=1){return t-Math.abs(_d(i,t*2)-t)}function wy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ty(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ay(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ry(i,t){return i+Math.random()*(t-i)}function Cy(i){return i*(.5-Math.random())}function Py(i){i!==void 0&&(qm=i);let t=qm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ly(i){return i*fl}function Iy(i){return i*vl}function Lf(i){return(i&i-1)===0&&i!==0}function Dy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zc(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uy(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),m=a((t-n)/2),p=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(o*u,l*f,l*m,o*h);break;case"YZY":i.set(l*m,o*u,l*f,o*h);break;case"ZXZ":i.set(l*f,l*m,o*u,o*h);break;case"XZX":i.set(o*u,l*y,l*p,o*h);break;case"YXY":i.set(l*p,o*u,l*y,o*h);break;case"ZYZ":i.set(l*y,l*p,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Oh={DEG2RAD:fl,RAD2DEG:vl,generateUUID:ur,clamp:Ri,euclideanModulo:_d,mapLinear:My,inverseLerp:by,lerp:dl,damp:Sy,pingpong:Ey,smoothstep:wy,smootherstep:Ty,randInt:Ay,randFloat:Ry,randFloatSpread:Cy,seededRandom:Py,degToRad:Ly,radToDeg:Iy,isPowerOfTwo:Lf,ceilPowerOfTwo:Dy,floorPowerOfTwo:Zc,setQuaternionFromProperEuler:Uy,normalize:Gn,denormalize:hr},fe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],f=n[7],m=n[2],p=n[5],y=n[8],_=s[0],d=s[3],x=s[6],A=s[1],M=s[4],P=s[7],C=s[2],T=s[5],D=s[8];return r[0]=a*_+o*A+l*C,r[3]=a*d+o*M+l*T,r[6]=a*x+o*P+l*D,r[1]=h*_+u*A+f*C,r[4]=h*d+u*M+f*T,r[7]=h*x+u*P+f*D,r[2]=m*_+p*A+y*C,r[5]=m*d+p*M+y*T,r[8]=m*x+p*P+y*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=u*a-o*h,m=o*l-u*r,p=h*r-a*l,y=e*f+n*m+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return t[0]=f*_,t[1]=(s*h-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=m*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ju.makeScale(t,e)),this}rotate(t){return this.premultiply(Ju.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ju.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ju=new En;function ig(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ny(){let i=Jc("canvas");return i.style.display="block",i}var Ym={};function pl(i){i in Ym||(Ym[i]=!0,console.warn(i))}var $m=new En().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Zm=new En().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),dc={[Rr]:{transfer:Xc,primaries:qc,toReference:i=>i,fromReference:i=>i},[On]:{transfer:li,primaries:qc,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Nh]:{transfer:Xc,primaries:Yc,toReference:i=>i.applyMatrix3(Zm),fromReference:i=>i.applyMatrix3($m)},[yd]:{transfer:li,primaries:Yc,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Zm),fromReference:i=>i.applyMatrix3($m).convertLinearToSRGB()}},Oy=new Set([Rr,Nh]),Wn={enabled:!0,_workingColorSpace:Rr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Oy.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=dc[t].toReference,s=dc[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return dc[i].primaries},getTransfer:function(i){return i===Os?Xc:dc[i].transfer}};function Sa(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ju(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var na,jc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{na===void 0&&(na=Jc("canvas")),na.width=t.width,na.height=t.height;let n=na.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=na}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Sa(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Sa(e[n]/255)*255):e[n]=Sa(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fy=0,Kc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=ur(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ku(s[a].image)):r.push(Ku(s[a]))}else r=Ku(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ku(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var By=0,ws=class i extends fr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Js,s=Js,r=ds,a=yl,o=js,l=Qr,h=i.DEFAULT_ANISOTROPY,u=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=ur(),this.name="",this.source=new Kc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new En,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(pl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Ao?On:Os),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Y0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case eo:t.x=t.x-Math.floor(t.x);break;case Js:t.x=t.x<0?0:1;break;case Rf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case eo:t.y=t.y-Math.floor(t.y);break;case Js:t.y=t.y<0?0:1;break;case Rf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return pl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===On?Ao:eg}set encoding(t){pl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ao?On:Os}};ws.DEFAULT_IMAGE=null;ws.DEFAULT_MAPPING=Y0;ws.DEFAULT_ANISOTROPY=1;var Fn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],f=l[8],m=l[1],p=l[5],y=l[9],_=l[2],d=l[6],x=l[10];if(Math.abs(u-m)<.01&&Math.abs(f-_)<.01&&Math.abs(y-d)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+_)<.1&&Math.abs(y+d)<.1&&Math.abs(h+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,P=(p+1)/2,C=(x+1)/2,T=(u+m)/4,D=(f+_)/4,Y=(y+d)/4;return M>P&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=D/n):P>C?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=T/s,r=Y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=D/r,s=Y/r),this.set(n,s,r,e),this}let A=Math.sqrt((d-y)*(d-y)+(f-_)*(f-_)+(m-u)*(m-u));return Math.abs(A)<.001&&(A=1),this.x=(d-y)/A,this.y=(f-_)/A,this.z=(m-u)/A,this.w=Math.acos((h+p+x-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},If=class extends fr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fn(0,0,t,e),this.scissorTest=!1,this.viewport=new Fn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(pl("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ao?On:Os),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ds,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new ws(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Kc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cr=class extends If{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qc=class extends ws{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Df=class extends ws{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=Js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],m=r[a+0],p=r[a+1],y=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=m,t[e+1]=p,t[e+2]=y,t[e+3]=_;return}if(f!==_||l!==m||h!==p||u!==y){let d=1-o,x=l*m+h*p+u*y+f*_,A=x>=0?1:-1,M=1-x*x;if(M>Number.EPSILON){let C=Math.sqrt(M),T=Math.atan2(C,x*A);d=Math.sin(d*T)/C,o=Math.sin(o*T)/C}let P=o*A;if(l=l*d+m*P,h=h*d+p*P,u=u*d+y*P,f=f*d+_*P,d===1-o){let C=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=C,h*=C,u*=C,f*=C}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],f=r[a],m=r[a+1],p=r[a+2],y=r[a+3];return t[e]=o*y+u*f+l*p-h*m,t[e+1]=l*y+u*m+h*f-o*p,t[e+2]=h*y+u*p+o*m-l*f,t[e+3]=u*y-o*f-l*m-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),f=o(r/2),m=l(n/2),p=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=m*u*f+h*p*y,this._y=h*p*f-m*u*y,this._z=h*u*y+m*p*f,this._w=h*u*f-m*p*y;break;case"YXZ":this._x=m*u*f+h*p*y,this._y=h*p*f-m*u*y,this._z=h*u*y-m*p*f,this._w=h*u*f+m*p*y;break;case"ZXY":this._x=m*u*f-h*p*y,this._y=h*p*f+m*u*y,this._z=h*u*y+m*p*f,this._w=h*u*f-m*p*y;break;case"ZYX":this._x=m*u*f-h*p*y,this._y=h*p*f+m*u*y,this._z=h*u*y-m*p*f,this._w=h*u*f+m*p*y;break;case"YZX":this._x=m*u*f+h*p*y,this._y=h*p*f+m*u*y,this._z=h*u*y-m*p*f,this._w=h*u*f-m*p*y;break;case"XZY":this._x=m*u*f-h*p*y,this._y=h*p*f-m*u*y,this._z=h*u*y+m*p*f,this._w=h*u*f+m*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],f=e[10],m=n+o+f;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ri(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),f=Math.sin((1-e)*u)/h,m=Math.sin(e*u)/h;return this._w=a*f+this._w*m,this._x=n*f+this._x*m,this._y=s*f+this._y*m,this._z=r*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*h+a*f-o*u,this.y=n+l*u+o*h-r*f,this.z=s+l*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qu.copy(this).projectOnVector(t),this.sub(Qu)}reflect(t){return this.sub(Qu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qu=new G,Jm=new ms,Qi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qs):qs.fromBufferAttribute(r,a),qs.applyMatrix4(t.matrixWorld),this.expandByPoint(qs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(t.matrixWorld),this.union(pc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,qs),qs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ol),mc.subVectors(this.max,ol),ia.subVectors(t.a,ol),sa.subVectors(t.b,ol),ra.subVectors(t.c,ol),Wr.subVectors(sa,ia),Xr.subVectors(ra,sa),yo.subVectors(ia,ra);let e=[0,-Wr.z,Wr.y,0,-Xr.z,Xr.y,0,-yo.z,yo.y,Wr.z,0,-Wr.x,Xr.z,0,-Xr.x,yo.z,0,-yo.x,-Wr.y,Wr.x,0,-Xr.y,Xr.x,0,-yo.y,yo.x,0];return!tf(e,ia,sa,ra,mc)||(e=[1,0,0,0,1,0,0,0,1],!tf(e,ia,sa,ra,mc))?!1:(gc.crossVectors(Wr,Xr),e=[gc.x,gc.y,gc.z],tf(e,ia,sa,ra,mc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mr=[new G,new G,new G,new G,new G,new G,new G,new G],qs=new G,pc=new Qi,ia=new G,sa=new G,ra=new G,Wr=new G,Xr=new G,yo=new G,ol=new G,mc=new G,gc=new G,_o=new G;function tf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_o.fromArray(i,r);let o=s.x*Math.abs(_o.x)+s.y*Math.abs(_o.y)+s.z*Math.abs(_o.z),l=t.dot(_o),h=e.dot(_o),u=n.dot(_o);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var zy=new Qi,al=new G,ef=new G,gs=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zy.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;al.subVectors(t,this.center);let e=al.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(al,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ef.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(al.copy(t.center).add(ef)),this.expandByPoint(al.copy(t.center).sub(ef))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},br=new G,nf=new G,xc=new G,qr=new G,sf=new G,yc=new G,rf=new G,Ro=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,br)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=br.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(br.copy(this.origin).addScaledVector(this.direction,e),br.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nf.copy(t).add(e).multiplyScalar(.5),xc.copy(e).sub(t).normalize(),qr.copy(this.origin).sub(nf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xc),o=qr.dot(this.direction),l=-qr.dot(xc),h=qr.lengthSq(),u=Math.abs(1-a*a),f,m,p,y;if(u>0)if(f=a*l-o,m=a*o-l,y=r*u,f>=0)if(m>=-y)if(m<=y){let _=1/u;f*=_,m*=_,p=f*(f+a*m+2*o)+m*(a*f+m+2*l)+h}else m=r,f=Math.max(0,-(a*m+o)),p=-f*f+m*(m+2*l)+h;else m=-r,f=Math.max(0,-(a*m+o)),p=-f*f+m*(m+2*l)+h;else m<=-y?(f=Math.max(0,-(-a*r+o)),m=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+h):m<=y?(f=0,m=Math.min(Math.max(-r,-l),r),p=m*(m+2*l)+h):(f=Math.max(0,-(a*r+o)),m=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+m*(m+2*l)+h);else m=a>0?-r:r,f=Math.max(0,-(a*m+o)),p=-f*f+m*(m+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(nf).addScaledVector(xc,m),p}intersectSphere(t,e){br.subVectors(t.center,this.origin);let n=br.dot(this.direction),s=br.dot(br)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),u>=0?(r=(t.min.y-m.y)*u,a=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,a=(t.min.y-m.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-m.z)*f,l=(t.max.z-m.z)*f):(o=(t.max.z-m.z)*f,l=(t.min.z-m.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,br)!==null}intersectTriangle(t,e,n,s,r){sf.subVectors(e,t),yc.subVectors(n,t),rf.crossVectors(sf,yc);let a=this.direction.dot(rf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qr.subVectors(this.origin,t);let l=o*this.direction.dot(yc.crossVectors(qr,yc));if(l<0)return null;let h=o*this.direction.dot(sf.cross(qr));if(h<0||l+h>a)return null;let u=-o*qr.dot(rf);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class i{constructor(t,e,n,s,r,a,o,l,h,u,f,m,p,y,_,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,u,f,m,p,y,_,d)}set(t,e,n,s,r,a,o,l,h,u,f,m,p,y,_,d){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=l,x[2]=h,x[6]=u,x[10]=f,x[14]=m,x[3]=p,x[7]=y,x[11]=_,x[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/oa.setFromMatrixColumn(t,0).length(),r=1/oa.setFromMatrixColumn(t,1).length(),a=1/oa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let m=a*u,p=a*f,y=o*u,_=o*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=p+y*h,e[5]=m-_*h,e[9]=-o*l,e[2]=_-m*h,e[6]=y+p*h,e[10]=a*l}else if(t.order==="YXZ"){let m=l*u,p=l*f,y=h*u,_=h*f;e[0]=m+_*o,e[4]=y*o-p,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-y,e[6]=_+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*u,p=l*f,y=h*u,_=h*f;e[0]=m-_*o,e[4]=-a*f,e[8]=y+p*o,e[1]=p+y*o,e[5]=a*u,e[9]=_-m*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*u,p=a*f,y=o*u,_=o*f;e[0]=l*u,e[4]=y*h-p,e[8]=m*h+_,e[1]=l*f,e[5]=_*h+m,e[9]=p*h-y,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,p=a*h,y=o*l,_=o*h;e[0]=l*u,e[4]=_-m*f,e[8]=y*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=p*f+y,e[10]=m-_*f}else if(t.order==="XZY"){let m=a*l,p=a*h,y=o*l,_=o*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=m*f+_,e[5]=a*u,e[9]=p*f-y,e[2]=y*f-p,e[6]=o*u,e[10]=_*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ky,t,Hy)}lookAt(t,e,n){let s=this.elements;return Ss.subVectors(t,e),Ss.lengthSq()===0&&(Ss.z=1),Ss.normalize(),Yr.crossVectors(n,Ss),Yr.lengthSq()===0&&(Math.abs(n.z)===1?Ss.x+=1e-4:Ss.z+=1e-4,Ss.normalize(),Yr.crossVectors(n,Ss)),Yr.normalize(),_c.crossVectors(Ss,Yr),s[0]=Yr.x,s[4]=_c.x,s[8]=Ss.x,s[1]=Yr.y,s[5]=_c.y,s[9]=Ss.y,s[2]=Yr.z,s[6]=_c.z,s[10]=Ss.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],f=n[5],m=n[9],p=n[13],y=n[2],_=n[6],d=n[10],x=n[14],A=n[3],M=n[7],P=n[11],C=n[15],T=s[0],D=s[4],Y=s[8],R=s[12],S=s[1],st=s[5],pt=s[9],Ut=s[13],$=s[2],ot=s[6],yt=s[10],zt=s[14],$t=s[3],St=s[7],Wt=s[11],oe=s[15];return r[0]=a*T+o*S+l*$+h*$t,r[4]=a*D+o*st+l*ot+h*St,r[8]=a*Y+o*pt+l*yt+h*Wt,r[12]=a*R+o*Ut+l*zt+h*oe,r[1]=u*T+f*S+m*$+p*$t,r[5]=u*D+f*st+m*ot+p*St,r[9]=u*Y+f*pt+m*yt+p*Wt,r[13]=u*R+f*Ut+m*zt+p*oe,r[2]=y*T+_*S+d*$+x*$t,r[6]=y*D+_*st+d*ot+x*St,r[10]=y*Y+_*pt+d*yt+x*Wt,r[14]=y*R+_*Ut+d*zt+x*oe,r[3]=A*T+M*S+P*$+C*$t,r[7]=A*D+M*st+P*ot+C*St,r[11]=A*Y+M*pt+P*yt+C*Wt,r[15]=A*R+M*Ut+P*zt+C*oe,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],f=t[6],m=t[10],p=t[14],y=t[3],_=t[7],d=t[11],x=t[15];return y*(+r*l*f-s*h*f-r*o*m+n*h*m+s*o*p-n*l*p)+_*(+e*l*p-e*h*m+r*a*m-s*a*p+s*h*u-r*l*u)+d*(+e*h*f-e*o*p-r*a*f+n*a*p+r*o*u-n*h*u)+x*(-s*o*u-e*l*f+e*o*m+s*a*f-n*a*m+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=t[9],m=t[10],p=t[11],y=t[12],_=t[13],d=t[14],x=t[15],A=f*d*h-_*m*h+_*l*p-o*d*p-f*l*x+o*m*x,M=y*m*h-u*d*h-y*l*p+a*d*p+u*l*x-a*m*x,P=u*_*h-y*f*h+y*o*p-a*_*p-u*o*x+a*f*x,C=y*f*l-u*_*l-y*o*m+a*_*m+u*o*d-a*f*d,T=e*A+n*M+s*P+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/T;return t[0]=A*D,t[1]=(_*m*r-f*d*r-_*s*p+n*d*p+f*s*x-n*m*x)*D,t[2]=(o*d*r-_*l*r+_*s*h-n*d*h-o*s*x+n*l*x)*D,t[3]=(f*l*r-o*m*r-f*s*h+n*m*h+o*s*p-n*l*p)*D,t[4]=M*D,t[5]=(u*d*r-y*m*r+y*s*p-e*d*p-u*s*x+e*m*x)*D,t[6]=(y*l*r-a*d*r-y*s*h+e*d*h+a*s*x-e*l*x)*D,t[7]=(a*m*r-u*l*r+u*s*h-e*m*h-a*s*p+e*l*p)*D,t[8]=P*D,t[9]=(y*f*r-u*_*r-y*n*p+e*_*p+u*n*x-e*f*x)*D,t[10]=(a*_*r-y*o*r+y*n*h-e*_*h-a*n*x+e*o*x)*D,t[11]=(u*o*r-a*f*r-u*n*h+e*f*h+a*n*p-e*o*p)*D,t[12]=C*D,t[13]=(u*_*s-y*f*s+y*n*m-e*_*m-u*n*d+e*f*d)*D,t[14]=(y*o*s-a*_*s-y*n*l+e*_*l+a*n*d-e*o*d)*D,t[15]=(a*f*s-u*o*s+u*n*l-e*f*l-a*n*m+e*o*m)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,f=o+o,m=r*h,p=r*u,y=r*f,_=a*u,d=a*f,x=o*f,A=l*h,M=l*u,P=l*f,C=n.x,T=n.y,D=n.z;return s[0]=(1-(_+x))*C,s[1]=(p+P)*C,s[2]=(y-M)*C,s[3]=0,s[4]=(p-P)*T,s[5]=(1-(m+x))*T,s[6]=(d+A)*T,s[7]=0,s[8]=(y+M)*D,s[9]=(d-A)*D,s[10]=(1-(m+_))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=oa.set(s[0],s[1],s[2]).length(),a=oa.set(s[4],s[5],s[6]).length(),o=oa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ys.copy(this);let h=1/r,u=1/a,f=1/o;return Ys.elements[0]*=h,Ys.elements[1]*=h,Ys.elements[2]*=h,Ys.elements[4]*=u,Ys.elements[5]*=u,Ys.elements[6]*=u,Ys.elements[8]*=f,Ys.elements[9]*=f,Ys.elements[10]*=f,e.setFromRotationMatrix(Ys),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ar){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),p,y;if(o===Ar)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===$c)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ar){let l=this.elements,h=1/(e-t),u=1/(n-s),f=1/(a-r),m=(e+t)*h,p=(n+s)*u,y,_;if(o===Ar)y=(a+r)*f,_=-2*f;else if(o===$c)y=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},oa=new G,Ys=new Un,ky=new G(0,0,0),Hy=new G(1,1,1),Yr=new G,_c=new G,Ss=new G,jm=new Un,Km=new ms,th=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],f=s[2],m=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ri(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ri(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ri(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ri(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ri(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ri(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Km.setFromEuler(this),this.setFromQuaternion(Km,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};th.DEFAULT_ORDER="XYZ";var Ml=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vy=0,Qm=new G,aa=new ms,Sr=new Un,vc=new G,ll=new G,Gy=new G,Wy=new ms,t0=new G(1,0,0),e0=new G(0,1,0),n0=new G(0,0,1),Xy={type:"added"},qy={type:"removed"},xi=class i extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vy++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new th,n=new ms,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Un},normalMatrix:{value:new En}}),this.matrix=new Un,this.matrixWorld=new Un,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return aa.setFromAxisAngle(t,e),this.quaternion.multiply(aa),this}rotateOnWorldAxis(t,e){return aa.setFromAxisAngle(t,e),this.quaternion.premultiply(aa),this}rotateX(t){return this.rotateOnAxis(t0,t)}rotateY(t){return this.rotateOnAxis(e0,t)}rotateZ(t){return this.rotateOnAxis(n0,t)}translateOnAxis(t,e){return Qm.copy(t).applyQuaternion(this.quaternion),this.position.add(Qm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(t0,t)}translateY(t){return this.translateOnAxis(e0,t)}translateZ(t){return this.translateOnAxis(n0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vc.copy(t):vc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(ll,vc,this.up):Sr.lookAt(vc,ll,this.up),this.quaternion.setFromRotationMatrix(Sr),s&&(Sr.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(Sr),this.quaternion.premultiply(aa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Xy)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qy)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Sr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,t,Gy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,Wy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),m=a(t.skeletons),p=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xi.DEFAULT_UP=new G(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $s=new G,Er=new G,of=new G,wr=new G,la=new G,ca=new G,i0=new G,af=new G,lf=new G,cf=new G,Mc=!1,ya=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$s.subVectors(t,e),s.cross($s);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$s.subVectors(s,e),Er.subVectors(n,e),of.subVectors(t,e);let a=$s.dot($s),o=$s.dot(Er),l=$s.dot(of),h=Er.dot(Er),u=Er.dot(of),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let m=1/f,p=(h*l-o*u)*m,y=(a*u-o*l)*m;return r.set(1-p-y,y,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wr)===null?!1:wr.x>=0&&wr.y>=0&&wr.x+wr.y<=1}static getUV(t,e,n,s,r,a,o,l){return Mc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Mc=!0),this.getInterpolation(t,e,n,s,r,a,o,l)}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wr.x),l.addScaledVector(a,wr.y),l.addScaledVector(o,wr.z),l)}static isFrontFacing(t,e,n,s){return $s.subVectors(n,e),Er.subVectors(t,e),$s.cross(Er).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $s.subVectors(this.c,this.b),Er.subVectors(this.a,this.b),$s.cross(Er).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Mc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Mc=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;la.subVectors(s,n),ca.subVectors(r,n),af.subVectors(t,n);let l=la.dot(af),h=ca.dot(af);if(l<=0&&h<=0)return e.copy(n);lf.subVectors(t,s);let u=la.dot(lf),f=ca.dot(lf);if(u>=0&&f<=u)return e.copy(s);let m=l*f-u*h;if(m<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(la,a);cf.subVectors(t,r);let p=la.dot(cf),y=ca.dot(cf);if(y>=0&&p<=y)return e.copy(r);let _=p*h-l*y;if(_<=0&&h>=0&&y<=0)return o=h/(h-y),e.copy(n).addScaledVector(ca,o);let d=u*y-p*f;if(d<=0&&f-u>=0&&p-y>=0)return i0.subVectors(r,s),o=(f-u)/(f-u+(p-y)),e.copy(s).addScaledVector(i0,o);let x=1/(d+_+m);return a=_*x,o=m*x,e.copy(n).addScaledVector(la,a).addScaledVector(ca,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$r={h:0,s:0,l:0},bc={h:0,s:0,l:0};function hf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Wn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Wn.workingColorSpace){if(t=_d(t,1),e=Ri(e,0,1),n=Ri(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hf(a,r,t+1/3),this.g=hf(a,r,t),this.b=hf(a,r,t-1/3)}return Wn.toWorkingColorSpace(this,s),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=sg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sa(t.r),this.g=Sa(t.g),this.b=Sa(t.b),this}copyLinearToSRGB(t){return this.r=ju(t.r),this.g=ju(t.g),this.b=ju(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return Wn.fromWorkingColorSpace(Ki.copy(this),t),Math.round(Ri(Ki.r*255,0,255))*65536+Math.round(Ri(Ki.g*255,0,255))*256+Math.round(Ri(Ki.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wn.workingColorSpace){Wn.fromWorkingColorSpace(Ki.copy(this),e);let n=Ki.r,s=Ki.g,r=Ki.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Wn.workingColorSpace){return Wn.fromWorkingColorSpace(Ki.copy(this),e),t.r=Ki.r,t.g=Ki.g,t.b=Ki.b,t}getStyle(t=On){Wn.fromWorkingColorSpace(Ki.copy(this),t);let e=Ki.r,n=Ki.g,s=Ki.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($r),this.setHSL($r.h+t,$r.s+e,$r.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($r),t.getHSL(bc);let n=dl($r.h,bc.h,e),s=dl($r.s,bc.s,e),r=dl($r.l,bc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ki=new fn;fn.NAMES=sg;var Yy=0,dr=class extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=ba,this.side=to,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=wf,this.blendEquation=So,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fn(0,0,0),this.blendAlpha=0,this.depthFunc=Vc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ea,this.stencilZFail=ea,this.stencilZPass=ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ba&&(n.blending=this.blending),this.side!==to&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ef&&(n.blendSrc=this.blendSrc),this.blendDst!==wf&&(n.blendDst=this.blendDst),this.blendEquation!==So&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vc&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ea&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ea&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ea&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ls=class extends dr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ei=new G,Sc=new fe,Yn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Jr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sc.fromBufferAttribute(this,e),Sc.applyMatrix3(t),this.setXY(e,Sc.x,Sc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyMatrix3(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyMatrix4(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyNormalMatrix(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.transformDirection(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cf&&(t.usage=this.usage),t}};var eh=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var nh=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var $y=0,Ns=new Un,uf=new xi,ha=new G,Es=new Qi,cl=new Qi,Bi=new G,An=class i extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ig(t)?nh:eh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new En().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ns.makeRotationFromQuaternion(t),this.applyMatrix4(Ns),this}rotateX(t){return Ns.makeRotationX(t),this.applyMatrix4(Ns),this}rotateY(t){return Ns.makeRotationY(t),this.applyMatrix4(Ns),this}rotateZ(t){return Ns.makeRotationZ(t),this.applyMatrix4(Ns),this}translate(t,e,n){return Ns.makeTranslation(t,e,n),this.applyMatrix4(Ns),this}scale(t,e,n){return Ns.makeScale(t,e,n),this.applyMatrix4(Ns),this}lookAt(t){return uf.lookAt(t),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ke(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Es.setFromBufferAttribute(r),this.morphTargetsRelative?(Bi.addVectors(this.boundingBox.min,Es.min),this.boundingBox.expandByPoint(Bi),Bi.addVectors(this.boundingBox.max,Es.max),this.boundingBox.expandByPoint(Bi)):(this.boundingBox.expandByPoint(Es.min),this.boundingBox.expandByPoint(Es.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Es.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];cl.setFromBufferAttribute(o),this.morphTargetsRelative?(Bi.addVectors(Es.min,cl.min),Es.expandByPoint(Bi),Bi.addVectors(Es.max,cl.max),Es.expandByPoint(Bi)):(Es.expandByPoint(cl.min),Es.expandByPoint(cl.max))}Es.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Bi.fromBufferAttribute(o,h),l&&(ha.fromBufferAttribute(t,h),Bi.add(ha)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,h=[],u=[];for(let S=0;S<o;S++)h[S]=new G,u[S]=new G;let f=new G,m=new G,p=new G,y=new fe,_=new fe,d=new fe,x=new G,A=new G;function M(S,st,pt){f.fromArray(s,S*3),m.fromArray(s,st*3),p.fromArray(s,pt*3),y.fromArray(a,S*2),_.fromArray(a,st*2),d.fromArray(a,pt*2),m.sub(f),p.sub(f),_.sub(y),d.sub(y);let Ut=1/(_.x*d.y-d.x*_.y);isFinite(Ut)&&(x.copy(m).multiplyScalar(d.y).addScaledVector(p,-_.y).multiplyScalar(Ut),A.copy(p).multiplyScalar(_.x).addScaledVector(m,-d.x).multiplyScalar(Ut),h[S].add(x),h[st].add(x),h[pt].add(x),u[S].add(A),u[st].add(A),u[pt].add(A))}let P=this.groups;P.length===0&&(P=[{start:0,count:n.length}]);for(let S=0,st=P.length;S<st;++S){let pt=P[S],Ut=pt.start,$=pt.count;for(let ot=Ut,yt=Ut+$;ot<yt;ot+=3)M(n[ot+0],n[ot+1],n[ot+2])}let C=new G,T=new G,D=new G,Y=new G;function R(S){D.fromArray(r,S*3),Y.copy(D);let st=h[S];C.copy(st),C.sub(D.multiplyScalar(D.dot(st))).normalize(),T.crossVectors(Y,st);let Ut=T.dot(u[S])<0?-1:1;l[S*4]=C.x,l[S*4+1]=C.y,l[S*4+2]=C.z,l[S*4+3]=Ut}for(let S=0,st=P.length;S<st;++S){let pt=P[S],Ut=pt.start,$=pt.count;for(let ot=Ut,yt=Ut+$;ot<yt;ot+=3)R(n[ot+0]),R(n[ot+1]),R(n[ot+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,h=new G,u=new G,f=new G;if(t)for(let m=0,p=t.count;m<p;m+=3){let y=t.getX(m+0),_=t.getX(m+1),d=t.getX(m+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,d),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,d),o.add(u),l.add(u),h.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,h.x,h.y,h.z)}else for(let m=0,p=e.count;m<p;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,f=o.normalized,m=new h.constructor(l.length*u),p=0,y=0;for(let _=0,d=l.length;_<d;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let x=0;x<u;x++)m[y++]=h[p++]}return new Yn(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let m=h[u],p=t(m,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,m=h.length;f<m;f++){let p=h[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let m=0,p=f.length;m<p;m++)u.push(f[m].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},s0=new Un,vo=new Ro,Ec=new gs,r0=new G,ua=new G,fa=new G,da=new G,ff=new G,wc=new G,Tc=new fe,Ac=new fe,Rc=new fe,o0=new G,a0=new G,l0=new G,Cc=new G,Pc=new G,Ze=class extends xi{constructor(t=new An,e=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){wc.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],f=r[l];u!==0&&(ff.fromBufferAttribute(f,t),a?wc.addScaledVector(ff,u):wc.addScaledVector(ff.sub(e),u))}e.add(wc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(r),vo.copy(t.ray).recast(t.near),!(Ec.containsPoint(vo.origin)===!1&&(vo.intersectSphere(Ec,r0)===null||vo.origin.distanceToSquared(r0)>(t.far-t.near)**2))&&(s0.copy(r).invert(),vo.copy(t.ray).applyMatrix4(s0),!(n.boundingBox!==null&&vo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vo)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,m=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,_=m.length;y<_;y++){let d=m[y],x=a[d.materialIndex],A=Math.max(d.start,p.start),M=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let P=A,C=M;P<C;P+=3){let T=o.getX(P),D=o.getX(P+1),Y=o.getX(P+2);s=Lc(this,x,t,n,h,u,f,T,D,Y),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let y=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let d=y,x=_;d<x;d+=3){let A=o.getX(d),M=o.getX(d+1),P=o.getX(d+2);s=Lc(this,a,t,n,h,u,f,A,M,P),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,_=m.length;y<_;y++){let d=m[y],x=a[d.materialIndex],A=Math.max(d.start,p.start),M=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let P=A,C=M;P<C;P+=3){let T=P,D=P+1,Y=P+2;s=Lc(this,x,t,n,h,u,f,T,D,Y),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let y=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let d=y,x=_;d<x;d+=3){let A=d,M=d+1,P=d+2;s=Lc(this,a,t,n,h,u,f,A,M,P),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Zy(i,t,e,n,s,r,a,o){let l;if(t.side===ps?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===to,o),l===null)return null;Pc.copy(o),Pc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Pc);return h<e.near||h>e.far?null:{distance:h,point:Pc.clone(),object:i}}function Lc(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,ua),i.getVertexPosition(l,fa),i.getVertexPosition(h,da);let u=Zy(i,t,e,n,ua,fa,da,Cc);if(u){s&&(Tc.fromBufferAttribute(s,o),Ac.fromBufferAttribute(s,l),Rc.fromBufferAttribute(s,h),u.uv=ya.getInterpolation(Cc,ua,fa,da,Tc,Ac,Rc,new fe)),r&&(Tc.fromBufferAttribute(r,o),Ac.fromBufferAttribute(r,l),Rc.fromBufferAttribute(r,h),u.uv1=ya.getInterpolation(Cc,ua,fa,da,Tc,Ac,Rc,new fe),u.uv2=u.uv1),a&&(o0.fromBufferAttribute(a,o),a0.fromBufferAttribute(a,l),l0.fromBufferAttribute(a,h),u.normal=ya.getInterpolation(Cc,ua,fa,da,o0,a0,l0,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new G,materialIndex:0};ya.getNormal(ua,fa,da,f.normal),u.face=f}return u}var vi=class i extends An{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],m=0,p=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function y(_,d,x,A,M,P,C,T,D,Y,R){let S=P/D,st=C/Y,pt=P/2,Ut=C/2,$=T/2,ot=D+1,yt=Y+1,zt=0,$t=0,St=new G;for(let Wt=0;Wt<yt;Wt++){let oe=Wt*st-Ut;for(let _e=0;_e<ot;_e++){let At=_e*S-pt;St[_]=At*A,St[d]=oe*M,St[x]=$,h.push(St.x,St.y,St.z),St[_]=0,St[d]=0,St[x]=T>0?1:-1,u.push(St.x,St.y,St.z),f.push(_e/D),f.push(1-Wt/Y),zt+=1}}for(let Wt=0;Wt<Y;Wt++)for(let oe=0;oe<D;oe++){let _e=m+oe+ot*Wt,At=m+oe+ot*(Wt+1),kt=m+(oe+1)+ot*(Wt+1),ge=m+(oe+1)+ot*Wt;l.push(_e,At,ge),l.push(At,kt,ge),$t+=6}o.addGroup(p,$t,R),p+=$t,m+=zt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ra(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function os(i){let t={};for(let e=0;e<i.length;e++){let n=Ra(i[e]);for(let s in n)t[s]=n[s]}return t}function Jy(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rg(i){return i.getRenderTarget()===null?i.outputColorSpace:Wn.workingColorSpace}var Fh={clone:Ra,merge:os},jy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ky=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qs=class extends dr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jy,this.fragmentShader=Ky,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ra(t.uniforms),this.uniformsGroups=Jy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ih=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Un,this.projectionMatrix=new Un,this.projectionMatrixInverse=new Un,this.coordinateSystem=Ar}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=class extends ih{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vl*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pa=-90,ma=1,Uf=class extends xi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hi(pa,ma,t,e);s.layers=this.layers,this.add(s);let r=new Hi(pa,ma,t,e);r.layers=this.layers,this.add(r);let a=new Hi(pa,ma,t,e);a.layers=this.layers,this.add(a);let o=new Hi(pa,ma,t,e);o.layers=this.layers,this.add(o);let l=new Hi(pa,ma,t,e);l.layers=this.layers,this.add(l);let h=new Hi(pa,ma,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Ar)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$c)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,m,p),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},sh=class extends ws{constructor(t,e,n,s,r,a,o,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:wa,super(t,e,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nf=class extends Cr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(pl("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ao?On:Os),this.texture=new sh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ds}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vi(5,5,5),r=new Qs({name:"CubemapFromEquirect",uniforms:Ra(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ps,blending:jr});r.uniforms.tEquirect.value=e;let a=new Ze(s,r),o=e.minFilter;return e.minFilter===yl&&(e.minFilter=ds),new Uf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},df=new G,Qy=new G,t_=new En,Zs=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=df.subVectors(n,e).cross(Qy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(df),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||t_.getNormalMatrix(t),s=this.coplanarPoint(df).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mo=new gs,Ic=new G,bl=class{constructor(t=new Zs,e=new Zs,n=new Zs,s=new Zs,r=new Zs,a=new Zs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ar){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],u=s[5],f=s[6],m=s[7],p=s[8],y=s[9],_=s[10],d=s[11],x=s[12],A=s[13],M=s[14],P=s[15];if(n[0].setComponents(l-r,m-h,d-p,P-x).normalize(),n[1].setComponents(l+r,m+h,d+p,P+x).normalize(),n[2].setComponents(l+a,m+u,d+y,P+A).normalize(),n[3].setComponents(l-a,m-u,d-y,P-A).normalize(),n[4].setComponents(l-o,m-f,d-_,P-M).normalize(),e===Ar)n[5].setComponents(l+o,m+f,d+_,P+M).normalize();else if(e===$c)n[5].setComponents(o,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mo)}intersectsSprite(t){return Mo.center.set(0,0,0),Mo.radius=.7071067811865476,Mo.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mo)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ic.x=s.normal.x>0?t.max.x:t.min.x,Ic.y=s.normal.y>0?t.max.y:t.min.y,Ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function og(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e_(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,u){let f=h.array,m=h.usage,p=f.byteLength,y=i.createBuffer();i.bindBuffer(u,y),i.bufferData(u,f,m),h.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:y,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:p}}function r(h,u,f){let m=u.array,p=u._updateRange,y=u.updateRanges;if(i.bindBuffer(f,h),p.count===-1&&y.length===0&&i.bufferSubData(f,0,m),y.length!==0){for(let _=0,d=y.length;_<d;_++){let x=y[_];e?i.bufferSubData(f,x.start*m.BYTES_PER_ELEMENT,m,x.start,x.count):i.bufferSubData(f,x.start*m.BYTES_PER_ELEMENT,m.subarray(x.start,x.start+x.count))}u.clearUpdateRanges()}p.count!==-1&&(e?i.bufferSubData(f,p.offset*m.BYTES_PER_ELEMENT,m,p.offset,p.count):i.bufferSubData(f,p.offset*m.BYTES_PER_ELEMENT,m.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);u&&(i.deleteBuffer(u.buffer),n.delete(h))}function l(h,u){if(h.isGLBufferAttribute){let m=n.get(h);(!m||m.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let f=n.get(h);if(f===void 0)n.set(h,s(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,u),f.version=h.version}}return{get:a,remove:o,update:l}}var ts=class i extends An{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,f=t/o,m=e/l,p=[],y=[],_=[],d=[];for(let x=0;x<u;x++){let A=x*m-a;for(let M=0;M<h;M++){let P=M*f-r;y.push(P,-A,0),_.push(0,0,1),d.push(M/o),d.push(1-x/l)}}for(let x=0;x<l;x++)for(let A=0;A<o;A++){let M=A+h*x,P=A+h*(x+1),C=A+1+h*(x+1),T=A+1+h*x;p.push(M,P,T),p.push(P,C,T)}this.setIndex(p),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},n_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i_=`#ifdef USE_ALPHAHASH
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
#endif`,s_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,a_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l_=`#ifdef USE_AOMAP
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
#endif`,c_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h_=`#ifdef USE_BATCHING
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
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m_=`#ifdef USE_IRIDESCENCE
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
#endif`,g_=`#ifdef USE_BUMPMAP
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,E_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,w_=`#define PI 3.141592653589793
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
} // validated`,T_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,A_=`vec3 transformedNormal = objectNormal;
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
#endif`,R_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",D_=`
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
}`,U_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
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
}`,W_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,X_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$_=`uniform bool receiveShadow;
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
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,J_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tv=`PhysicalMaterial material;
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
#endif`,ev=`struct PhysicalMaterial {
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
}`,nv=`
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
#endif`,iv=`#if defined( RE_IndirectDiffuse )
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ov=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,lv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fv=`#if defined( USE_POINTS_UV )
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
#endif`,dv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gv=`#ifdef USE_MORPHNORMALS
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
#endif`,xv=`#ifdef USE_MORPHTARGETS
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
#endif`,yv=`#ifdef USE_MORPHTARGETS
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
#endif`,_v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ev=`#ifdef USE_NORMALMAP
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
#endif`,wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ov=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kv=`float getShadowMask() {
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
}`,Hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Gv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zv=`#ifdef USE_TRANSMISSION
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
#endif`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nM=`uniform sampler2D t2D;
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
}`,iM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aM=`#include <common>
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
}`,lM=`#if DEPTH_PACKING == 3200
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
}`,cM=`#define DISTANCE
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
}`,hM=`#define DISTANCE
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`uniform float scale;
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
}`,pM=`uniform vec3 diffuse;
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
}`,mM=`#include <common>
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
}`,gM=`uniform vec3 diffuse;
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
}`,xM=`#define LAMBERT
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
}`,yM=`#define LAMBERT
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
}`,_M=`#define MATCAP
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
}`,vM=`#define MATCAP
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
}`,MM=`#define NORMAL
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
}`,bM=`#define NORMAL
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
}`,SM=`#define PHONG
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
}`,EM=`#define PHONG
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
}`,wM=`#define STANDARD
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
}`,TM=`#define STANDARD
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
}`,AM=`#define TOON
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
}`,RM=`#define TOON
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
}`,CM=`uniform float size;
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
}`,PM=`uniform vec3 diffuse;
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
}`,LM=`#include <common>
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
}`,IM=`uniform vec3 color;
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
}`,DM=`uniform float rotation;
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
}`,UM=`uniform vec3 diffuse;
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
}`,bn={alphahash_fragment:n_,alphahash_pars_fragment:i_,alphamap_fragment:s_,alphamap_pars_fragment:r_,alphatest_fragment:o_,alphatest_pars_fragment:a_,aomap_fragment:l_,aomap_pars_fragment:c_,batching_pars_vertex:h_,batching_vertex:u_,begin_vertex:f_,beginnormal_vertex:d_,bsdfs:p_,iridescence_fragment:m_,bumpmap_pars_fragment:g_,clipping_planes_fragment:x_,clipping_planes_pars_fragment:y_,clipping_planes_pars_vertex:__,clipping_planes_vertex:v_,color_fragment:M_,color_pars_fragment:b_,color_pars_vertex:S_,color_vertex:E_,common:w_,cube_uv_reflection_fragment:T_,defaultnormal_vertex:A_,displacementmap_pars_vertex:R_,displacementmap_vertex:C_,emissivemap_fragment:P_,emissivemap_pars_fragment:L_,colorspace_fragment:I_,colorspace_pars_fragment:D_,envmap_fragment:U_,envmap_common_pars_fragment:N_,envmap_pars_fragment:O_,envmap_pars_vertex:F_,envmap_physical_pars_fragment:Z_,envmap_vertex:B_,fog_vertex:z_,fog_pars_vertex:k_,fog_fragment:H_,fog_pars_fragment:V_,gradientmap_pars_fragment:G_,lightmap_fragment:W_,lightmap_pars_fragment:X_,lights_lambert_fragment:q_,lights_lambert_pars_fragment:Y_,lights_pars_begin:$_,lights_toon_fragment:J_,lights_toon_pars_fragment:j_,lights_phong_fragment:K_,lights_phong_pars_fragment:Q_,lights_physical_fragment:tv,lights_physical_pars_fragment:ev,lights_fragment_begin:nv,lights_fragment_maps:iv,lights_fragment_end:sv,logdepthbuf_fragment:rv,logdepthbuf_pars_fragment:ov,logdepthbuf_pars_vertex:av,logdepthbuf_vertex:lv,map_fragment:cv,map_pars_fragment:hv,map_particle_fragment:uv,map_particle_pars_fragment:fv,metalnessmap_fragment:dv,metalnessmap_pars_fragment:pv,morphcolor_vertex:mv,morphnormal_vertex:gv,morphtarget_pars_vertex:xv,morphtarget_vertex:yv,normal_fragment_begin:_v,normal_fragment_maps:vv,normal_pars_fragment:Mv,normal_pars_vertex:bv,normal_vertex:Sv,normalmap_pars_fragment:Ev,clearcoat_normal_fragment_begin:wv,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:Av,iridescence_pars_fragment:Rv,opaque_fragment:Cv,packing:Pv,premultiplied_alpha_fragment:Lv,project_vertex:Iv,dithering_fragment:Dv,dithering_pars_fragment:Uv,roughnessmap_fragment:Nv,roughnessmap_pars_fragment:Ov,shadowmap_pars_fragment:Fv,shadowmap_pars_vertex:Bv,shadowmap_vertex:zv,shadowmask_pars_fragment:kv,skinbase_vertex:Hv,skinning_pars_vertex:Vv,skinning_vertex:Gv,skinnormal_vertex:Wv,specularmap_fragment:Xv,specularmap_pars_fragment:qv,tonemapping_fragment:Yv,tonemapping_pars_fragment:$v,transmission_fragment:Zv,transmission_pars_fragment:Jv,uv_pars_fragment:jv,uv_pars_vertex:Kv,uv_vertex:Qv,worldpos_vertex:tM,background_vert:eM,background_frag:nM,backgroundCube_vert:iM,backgroundCube_frag:sM,cube_vert:rM,cube_frag:oM,depth_vert:aM,depth_frag:lM,distanceRGBA_vert:cM,distanceRGBA_frag:hM,equirect_vert:uM,equirect_frag:fM,linedashed_vert:dM,linedashed_frag:pM,meshbasic_vert:mM,meshbasic_frag:gM,meshlambert_vert:xM,meshlambert_frag:yM,meshmatcap_vert:_M,meshmatcap_frag:vM,meshnormal_vert:MM,meshnormal_frag:bM,meshphong_vert:SM,meshphong_frag:EM,meshphysical_vert:wM,meshphysical_frag:TM,meshtoon_vert:AM,meshtoon_frag:RM,points_vert:CM,points_frag:PM,shadow_vert:LM,shadow_frag:IM,sprite_vert:DM,sprite_frag:UM},Ae={common:{diffuse:{value:new fn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new En}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new En}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new En}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new En},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new En},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new En},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new En}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new En}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new En}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0},uvTransform:{value:new En}},sprite:{diffuse:{value:new fn(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}}},as={basic:{uniforms:os([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:bn.meshbasic_vert,fragmentShader:bn.meshbasic_frag},lambert:{uniforms:os([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new fn(0)}}]),vertexShader:bn.meshlambert_vert,fragmentShader:bn.meshlambert_frag},phong:{uniforms:os([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new fn(0)},specular:{value:new fn(1118481)},shininess:{value:30}}]),vertexShader:bn.meshphong_vert,fragmentShader:bn.meshphong_frag},standard:{uniforms:os([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new fn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag},toon:{uniforms:os([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new fn(0)}}]),vertexShader:bn.meshtoon_vert,fragmentShader:bn.meshtoon_frag},matcap:{uniforms:os([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:bn.meshmatcap_vert,fragmentShader:bn.meshmatcap_frag},points:{uniforms:os([Ae.points,Ae.fog]),vertexShader:bn.points_vert,fragmentShader:bn.points_frag},dashed:{uniforms:os([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bn.linedashed_vert,fragmentShader:bn.linedashed_frag},depth:{uniforms:os([Ae.common,Ae.displacementmap]),vertexShader:bn.depth_vert,fragmentShader:bn.depth_frag},normal:{uniforms:os([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:bn.meshnormal_vert,fragmentShader:bn.meshnormal_frag},sprite:{uniforms:os([Ae.sprite,Ae.fog]),vertexShader:bn.sprite_vert,fragmentShader:bn.sprite_frag},background:{uniforms:{uvTransform:{value:new En},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bn.background_vert,fragmentShader:bn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:bn.backgroundCube_vert,fragmentShader:bn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bn.cube_vert,fragmentShader:bn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bn.equirect_vert,fragmentShader:bn.equirect_frag},distanceRGBA:{uniforms:os([Ae.common,Ae.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bn.distanceRGBA_vert,fragmentShader:bn.distanceRGBA_frag},shadow:{uniforms:os([Ae.lights,Ae.fog,{color:{value:new fn(0)},opacity:{value:1}}]),vertexShader:bn.shadow_vert,fragmentShader:bn.shadow_frag}};as.physical={uniforms:os([as.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new En},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new En},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new En},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new En},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new En},sheen:{value:0},sheenColor:{value:new fn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new En},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new En},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new En},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new En},attenuationDistance:{value:0},attenuationColor:{value:new fn(0)},specularColor:{value:new fn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new En},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new En},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new En}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag};var Dc={r:0,b:0,g:0};function NM(i,t,e,n,s,r,a){let o=new fn(0),l=r===!0?0:1,h,u,f=null,m=0,p=null;function y(d,x){let A=!1,M=x.isScene===!0?x.background:null;M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M===null?_(o,l):M&&M.isColor&&(_(M,1),A=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===Dh)?(u===void 0&&(u=new Ze(new vi(1,1,1),new Qs({name:"BackgroundCubeMaterial",uniforms:Ra(as.backgroundCube.uniforms),vertexShader:as.backgroundCube.vertexShader,fragmentShader:as.backgroundCube.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Wn.getTransfer(M.colorSpace)!==li,(f!==M||m!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,m=M.version,p=i.toneMapping),u.layers.enableAll(),d.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Ze(new ts(2,2),new Qs({name:"BackgroundMaterial",uniforms:Ra(as.background.uniforms),vertexShader:as.background.vertexShader,fragmentShader:as.background.fragmentShader,side:to,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=Wn.getTransfer(M.colorSpace)!==li,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||m!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,m=M.version,p=i.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null))}function _(d,x){d.getRGB(Dc,rg(i)),n.buffers.color.setClear(Dc.r,Dc.g,Dc.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(d,x=1){o.set(d),l=x,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,_(o,l)},render:y}}function OM(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=d(null),h=l,u=!1;function f($,ot,yt,zt,$t){let St=!1;if(a){let Wt=_(zt,yt,ot);h!==Wt&&(h=Wt,p(h.object)),St=x($,zt,yt,$t),St&&A($,zt,yt,$t)}else{let Wt=ot.wireframe===!0;(h.geometry!==zt.id||h.program!==yt.id||h.wireframe!==Wt)&&(h.geometry=zt.id,h.program=yt.id,h.wireframe=Wt,St=!0)}$t!==null&&e.update($t,i.ELEMENT_ARRAY_BUFFER),(St||u)&&(u=!1,Y($,ot,yt,zt),$t!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($t).buffer))}function m(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function p($){return n.isWebGL2?i.bindVertexArray($):r.bindVertexArrayOES($)}function y($){return n.isWebGL2?i.deleteVertexArray($):r.deleteVertexArrayOES($)}function _($,ot,yt){let zt=yt.wireframe===!0,$t=o[$.id];$t===void 0&&($t={},o[$.id]=$t);let St=$t[ot.id];St===void 0&&(St={},$t[ot.id]=St);let Wt=St[zt];return Wt===void 0&&(Wt=d(m()),St[zt]=Wt),Wt}function d($){let ot=[],yt=[],zt=[];for(let $t=0;$t<s;$t++)ot[$t]=0,yt[$t]=0,zt[$t]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ot,enabledAttributes:yt,attributeDivisors:zt,object:$,attributes:{},index:null}}function x($,ot,yt,zt){let $t=h.attributes,St=ot.attributes,Wt=0,oe=yt.getAttributes();for(let _e in oe)if(oe[_e].location>=0){let kt=$t[_e],ge=St[_e];if(ge===void 0&&(_e==="instanceMatrix"&&$.instanceMatrix&&(ge=$.instanceMatrix),_e==="instanceColor"&&$.instanceColor&&(ge=$.instanceColor)),kt===void 0||kt.attribute!==ge||ge&&kt.data!==ge.data)return!0;Wt++}return h.attributesNum!==Wt||h.index!==zt}function A($,ot,yt,zt){let $t={},St=ot.attributes,Wt=0,oe=yt.getAttributes();for(let _e in oe)if(oe[_e].location>=0){let kt=St[_e];kt===void 0&&(_e==="instanceMatrix"&&$.instanceMatrix&&(kt=$.instanceMatrix),_e==="instanceColor"&&$.instanceColor&&(kt=$.instanceColor));let ge={};ge.attribute=kt,kt&&kt.data&&(ge.data=kt.data),$t[_e]=ge,Wt++}h.attributes=$t,h.attributesNum=Wt,h.index=zt}function M(){let $=h.newAttributes;for(let ot=0,yt=$.length;ot<yt;ot++)$[ot]=0}function P($){C($,0)}function C($,ot){let yt=h.newAttributes,zt=h.enabledAttributes,$t=h.attributeDivisors;yt[$]=1,zt[$]===0&&(i.enableVertexAttribArray($),zt[$]=1),$t[$]!==ot&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"]($,ot),$t[$]=ot)}function T(){let $=h.newAttributes,ot=h.enabledAttributes;for(let yt=0,zt=ot.length;yt<zt;yt++)ot[yt]!==$[yt]&&(i.disableVertexAttribArray(yt),ot[yt]=0)}function D($,ot,yt,zt,$t,St,Wt){Wt===!0?i.vertexAttribIPointer($,ot,yt,$t,St):i.vertexAttribPointer($,ot,yt,zt,$t,St)}function Y($,ot,yt,zt){if(n.isWebGL2===!1&&($.isInstancedMesh||zt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let $t=zt.attributes,St=yt.getAttributes(),Wt=ot.defaultAttributeValues;for(let oe in St){let _e=St[oe];if(_e.location>=0){let At=$t[oe];if(At===void 0&&(oe==="instanceMatrix"&&$.instanceMatrix&&(At=$.instanceMatrix),oe==="instanceColor"&&$.instanceColor&&(At=$.instanceColor)),At!==void 0){let kt=At.normalized,ge=At.itemSize,Re=e.get(At);if(Re===void 0)continue;let Pe=Re.buffer,Xe=Re.type,Je=Re.bytesPerElement,Ie=n.isWebGL2===!0&&(Xe===i.INT||Xe===i.UNSIGNED_INT||At.gpuType===$0);if(At.isInterleavedBufferAttribute){let Be=At.data,et=Be.stride,Se=At.offset;if(Be.isInstancedInterleavedBuffer){for(let ct=0;ct<_e.locationSize;ct++)C(_e.location+ct,Be.meshPerAttribute);$.isInstancedMesh!==!0&&zt._maxInstanceCount===void 0&&(zt._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let ct=0;ct<_e.locationSize;ct++)P(_e.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let ct=0;ct<_e.locationSize;ct++)D(_e.location+ct,ge/_e.locationSize,Xe,kt,et*Je,(Se+ge/_e.locationSize*ct)*Je,Ie)}else{if(At.isInstancedBufferAttribute){for(let Be=0;Be<_e.locationSize;Be++)C(_e.location+Be,At.meshPerAttribute);$.isInstancedMesh!==!0&&zt._maxInstanceCount===void 0&&(zt._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Be=0;Be<_e.locationSize;Be++)P(_e.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Be=0;Be<_e.locationSize;Be++)D(_e.location+Be,ge/_e.locationSize,Xe,kt,ge*Je,ge/_e.locationSize*Be*Je,Ie)}}else if(Wt!==void 0){let kt=Wt[oe];if(kt!==void 0)switch(kt.length){case 2:i.vertexAttrib2fv(_e.location,kt);break;case 3:i.vertexAttrib3fv(_e.location,kt);break;case 4:i.vertexAttrib4fv(_e.location,kt);break;default:i.vertexAttrib1fv(_e.location,kt)}}}}T()}function R(){pt();for(let $ in o){let ot=o[$];for(let yt in ot){let zt=ot[yt];for(let $t in zt)y(zt[$t].object),delete zt[$t];delete ot[yt]}delete o[$]}}function S($){if(o[$.id]===void 0)return;let ot=o[$.id];for(let yt in ot){let zt=ot[yt];for(let $t in zt)y(zt[$t].object),delete zt[$t];delete ot[yt]}delete o[$.id]}function st($){for(let ot in o){let yt=o[ot];if(yt[$.id]===void 0)continue;let zt=yt[$.id];for(let $t in zt)y(zt[$t].object),delete zt[$t];delete yt[$.id]}}function pt(){Ut(),u=!0,h!==l&&(h=l,p(h.object))}function Ut(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:pt,resetDefaultState:Ut,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:st,initAttributes:M,enableAttribute:P,disableUnusedAttributes:T}}function FM(i,t,e,n){let s=n.isWebGL2,r;function a(u){r=u}function o(u,f){i.drawArrays(r,u,f),e.update(f,r,1)}function l(u,f,m){if(m===0)return;let p,y;if(s)p=i,y="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[y](r,u,f,m),e.update(f,r,m)}function h(u,f,m){if(m===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<m;y++)this.render(u[y],f[y]);else{p.multiDrawArraysWEBGL(r,u,0,f,0,m);let y=0;for(let _=0;_<m;_++)y+=f[_];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function BM(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,P=a||t.has("OES_texture_float"),C=M&&P,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:p,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:d,maxVaryings:x,maxFragmentUniforms:A,vertexTextures:M,floatFragmentTextures:P,floatVertexTextures:C,maxSamples:T}}function zM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Zs,o=new En,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let p=f.length!==0||m||n!==0||s;return s=m,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,m){e=u(f,m,0)},this.setState=function(f,m,p){let y=f.clippingPlanes,_=f.clipIntersection,d=f.clipShadows,x=i.get(f);if(!s||y===null||y.length===0||r&&!d)r?u(null):h();else{let A=r?0:n,M=A*4,P=x.clippingState||null;l.value=P,P=u(y,m,M,p);for(let C=0;C!==M;++C)P[C]=e[C];x.clippingState=P,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=A}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,m,p,y){let _=f!==null?f.length:0,d=null;if(_!==0){if(d=l.value,y!==!0||d===null){let x=p+_*4,A=m.matrixWorldInverse;o.getNormalMatrix(A),(d===null||d.length<x)&&(d=new Float32Array(x));for(let M=0,P=p;M!==_;++M,P+=4)a.copy(f[M]).applyMatrix4(A,o),a.normal.toArray(d,P),d[P+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,d}}function kM(i){let t=new WeakMap;function e(a,o){return o===Tf?a.mapping=wa:o===Af&&(a.mapping=Ta),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Tf||o===Af)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Nf(l.height/2);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var rh=class extends ih{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},_a=4,c0=[.125,.215,.35,.446,.526,.582],Eo=20,pf=new rh,h0=new fn,mf=null,gf=0,xf=0,bo=(1+Math.sqrt(5))/2,ga=1/bo,u0=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,bo,ga),new G(0,bo,-ga),new G(ga,0,bo),new G(-ga,0,bo),new G(bo,ga,0),new G(-bo,ga,0)],oh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){mf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),xf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=d0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mf,gf,xf),t.scissorTest=!1,Uc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wa||t.mapping===Ta?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mf=this._renderer.getRenderTarget(),gf=this._renderer.getActiveCubeFace(),xf=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ds,minFilter:ds,generateMipmaps:!1,type:_l,format:js,colorSpace:Rr,depthBuffer:!1},s=f0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=f0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=HM(r)),this._blurMaterial=VM(r,t,e)}return s}_compileMaterial(t){let e=new Ze(this._lodPlanes[0],t);this._renderer.compile(e,pf)}_sceneToCubeUV(t,e,n,s){let o=new Hi(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(h0),u.toneMapping=Kr,u.autoClear=!1;let p=new ls({name:"PMREM.Background",side:ps,depthWrite:!1,depthTest:!1}),y=new Ze(new vi,p),_=!1,d=t.background;d?d.isColor&&(p.color.copy(d),t.background=null,_=!0):(p.color.copy(h0),_=!0);for(let x=0;x<6;x++){let A=x%3;A===0?(o.up.set(0,l[x],0),o.lookAt(h[x],0,0)):A===1?(o.up.set(0,0,l[x]),o.lookAt(0,h[x],0)):(o.up.set(0,l[x],0),o.lookAt(0,0,h[x]));let M=this._cubeSize;Uc(s,A*M,x>2?M:0,M,M),u.setRenderTarget(s),_&&u.render(y,o),u.render(t,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===wa||t.mapping===Ta;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=d0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Uc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,pf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=u0[(s-1)%u0.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ze(this._lodPlanes[s],h),m=h.uniforms,p=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Eo-1),_=r/y,d=isFinite(r)?1+Math.floor(u*_):Eo;d>Eo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Eo}`);let x=[],A=0;for(let D=0;D<Eo;++D){let Y=D/_,R=Math.exp(-Y*Y/2);x.push(R),D===0?A+=R:D<d&&(A+=2*R)}for(let D=0;D<x.length;D++)x[D]=x[D]/A;m.envMap.value=t.texture,m.samples.value=d,m.weights.value=x,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:M}=this;m.dTheta.value=y,m.mipInt.value=M-n;let P=this._sizeLods[s],C=3*P*(s>M-_a?s-M+_a:0),T=4*(this._cubeSize-P);Uc(e,C,T,3*P,2*P),l.setRenderTarget(e),l.render(f,pf)}};function HM(i){let t=[],e=[],n=[],s=i,r=i-_a+1+c0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-_a?l=c0[a-i+_a-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),u=-h,f=1+h,m=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,y=6,_=3,d=2,x=1,A=new Float32Array(_*y*p),M=new Float32Array(d*y*p),P=new Float32Array(x*y*p);for(let T=0;T<p;T++){let D=T%3*2/3-1,Y=T>2?0:-1,R=[D,Y,0,D+2/3,Y,0,D+2/3,Y+1,0,D,Y,0,D+2/3,Y+1,0,D,Y+1,0];A.set(R,_*y*T),M.set(m,d*y*T);let S=[T,T,T,T,T,T];P.set(S,x*y*T)}let C=new An;C.setAttribute("position",new Yn(A,_)),C.setAttribute("uv",new Yn(M,d)),C.setAttribute("faceIndex",new Yn(P,x)),t.push(C),s>_a&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function f0(i,t,e){let n=new Cr(i,t,e);return n.texture.mapping=Dh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function VM(i,t,e){let n=new Float32Array(Eo),s=new G(0,1,0);return new Qs({name:"SphericalGaussianBlur",defines:{n:Eo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vd(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function d0(){return new Qs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vd(),fragmentShader:`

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
		`,blending:jr,depthTest:!1,depthWrite:!1})}function p0(){return new Qs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jr,depthTest:!1,depthWrite:!1})}function vd(){return`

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
	`}function GM(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===Tf||l===Af,u=l===wa||l===Ta;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new oh(i)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(h&&f&&f.height>0||u&&f&&s(f)){e===null&&(e=new oh(i));let m=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,m),o.addEventListener("dispose",r),m.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function WM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function XM(i,t,e,n){let s={},r=new WeakMap;function a(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let y in m.attributes)t.remove(m.attributes[y]);for(let y in m.morphAttributes){let _=m.morphAttributes[y];for(let d=0,x=_.length;d<x;d++)t.remove(_[d])}m.removeEventListener("dispose",a),delete s[m.id];let p=r.get(m);p&&(t.remove(p),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(f,m){return s[m.id]===!0||(m.addEventListener("dispose",a),s[m.id]=!0,e.memory.geometries++),m}function l(f){let m=f.attributes;for(let y in m)t.update(m[y],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let y in p){let _=p[y];for(let d=0,x=_.length;d<x;d++)t.update(_[d],i.ARRAY_BUFFER)}}function h(f){let m=[],p=f.index,y=f.attributes.position,_=0;if(p!==null){let A=p.array;_=p.version;for(let M=0,P=A.length;M<P;M+=3){let C=A[M+0],T=A[M+1],D=A[M+2];m.push(C,T,T,D,D,C)}}else if(y!==void 0){let A=y.array;_=y.version;for(let M=0,P=A.length/3-1;M<P;M+=3){let C=M+0,T=M+1,D=M+2;m.push(C,T,T,D,D,C)}}else return;let d=new(ig(m)?nh:eh)(m,1);d.version=_;let x=r.get(f);x&&t.remove(x),r.set(f,d)}function u(f){let m=r.get(f);if(m){let p=f.index;p!==null&&m.version<p.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function qM(i,t,e,n){let s=n.isWebGL2,r;function a(p){r=p}let o,l;function h(p){o=p.type,l=p.bytesPerElement}function u(p,y){i.drawElements(r,y,o,p*l),e.update(y,r,1)}function f(p,y,_){if(_===0)return;let d,x;if(s)d=i,x="drawElementsInstanced";else if(d=t.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[x](r,y,o,p*l,_),e.update(y,r,_)}function m(p,y,_){if(_===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<_;x++)this.render(p[x]/l,y[x]);else{d.multiDrawElementsWEBGL(r,y,0,o,p,0,_);let x=0;for(let A=0;A<_;A++)x+=y[A];e.update(x,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=m}function YM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $M(i,t){return i[0]-t[0]}function ZM(i,t){return Math.abs(t[1])-Math.abs(i[1])}function JM(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Fn,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,u,f){let m=h.morphTargetInfluences;if(t.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=p!==void 0?p.length:0,_=r.get(u);if(_===void 0||_.count!==y){let $=function(){pt.dispose(),r.delete(u),u.removeEventListener("dispose",$)};_!==void 0&&_.texture.dispose();let A=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,P=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],D=u.morphAttributes.color||[],Y=0;A===!0&&(Y=1),M===!0&&(Y=2),P===!0&&(Y=3);let R=u.attributes.position.count*Y,S=1;R>t.maxTextureSize&&(S=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let st=new Float32Array(R*S*4*y),pt=new Qc(st,R,S,y);pt.type=Jr,pt.needsUpdate=!0;let Ut=Y*4;for(let ot=0;ot<y;ot++){let yt=C[ot],zt=T[ot],$t=D[ot],St=R*S*4*ot;for(let Wt=0;Wt<yt.count;Wt++){let oe=Wt*Ut;A===!0&&(a.fromBufferAttribute(yt,Wt),st[St+oe+0]=a.x,st[St+oe+1]=a.y,st[St+oe+2]=a.z,st[St+oe+3]=0),M===!0&&(a.fromBufferAttribute(zt,Wt),st[St+oe+4]=a.x,st[St+oe+5]=a.y,st[St+oe+6]=a.z,st[St+oe+7]=0),P===!0&&(a.fromBufferAttribute($t,Wt),st[St+oe+8]=a.x,st[St+oe+9]=a.y,st[St+oe+10]=a.z,st[St+oe+11]=$t.itemSize===4?a.w:1)}}_={count:y,texture:pt,size:new fe(R,S)},r.set(u,_),u.addEventListener("dispose",$)}let d=0;for(let A=0;A<m.length;A++)d+=m[A];let x=u.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",x),f.getUniforms().setValue(i,"morphTargetInfluences",m),f.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let p=m===void 0?0:m.length,y=n[u.id];if(y===void 0||y.length!==p){y=[];for(let M=0;M<p;M++)y[M]=[M,0];n[u.id]=y}for(let M=0;M<p;M++){let P=y[M];P[0]=M,P[1]=m[M]}y.sort(ZM);for(let M=0;M<8;M++)M<p&&y[M][1]?(o[M][0]=y[M][0],o[M][1]=y[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort($M);let _=u.morphAttributes.position,d=u.morphAttributes.normal,x=0;for(let M=0;M<8;M++){let P=o[M],C=P[0],T=P[1];C!==Number.MAX_SAFE_INTEGER&&T?(_&&u.getAttribute("morphTarget"+M)!==_[C]&&u.setAttribute("morphTarget"+M,_[C]),d&&u.getAttribute("morphNormal"+M)!==d[C]&&u.setAttribute("morphNormal"+M,d[C]),s[M]=T,x+=T):(_&&u.hasAttribute("morphTarget"+M)===!0&&u.deleteAttribute("morphTarget"+M),d&&u.hasAttribute("morphNormal"+M)===!0&&u.deleteAttribute("morphNormal"+M),s[M]=0)}let A=u.morphTargetsRelative?1:1-x;f.getUniforms().setValue(i,"morphTargetBaseInfluence",A),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function jM(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return f}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var ah=class extends ws{constructor(t,e,n,s,r,a,o,l,h,u){if(u=u!==void 0?u:To,u!==To&&u!==Aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===To&&(n=Zr),n===void 0&&u===Aa&&(n=wo),super(null,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ai,this.minFilter=l!==void 0?l:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ag=new ws,lg=new ah(1,1);lg.compareFunction=ng;var cg=new Qc,hg=new Df,ug=new sh,m0=[],g0=[],x0=new Float32Array(16),y0=new Float32Array(9),_0=new Float32Array(4);function La(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=m0[s];if(r===void 0&&(r=new Float32Array(s),m0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ci(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bh(i,t){let e=g0[t];e===void 0&&(e=new Int32Array(t),g0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function KM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function QM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2fv(this.addr,t),Pi(e,t)}}function tb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ci(e,t))return;i.uniform3fv(this.addr,t),Pi(e,t)}}function eb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4fv(this.addr,t),Pi(e,t)}}function nb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;_0.set(n),i.uniformMatrix2fv(this.addr,!1,_0),Pi(e,n)}}function ib(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;y0.set(n),i.uniformMatrix3fv(this.addr,!1,y0),Pi(e,n)}}function sb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;x0.set(n),i.uniformMatrix4fv(this.addr,!1,x0),Pi(e,n)}}function rb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2iv(this.addr,t),Pi(e,t)}}function ab(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3iv(this.addr,t),Pi(e,t)}}function lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4iv(this.addr,t),Pi(e,t)}}function cb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2uiv(this.addr,t),Pi(e,t)}}function ub(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3uiv(this.addr,t),Pi(e,t)}}function fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4uiv(this.addr,t),Pi(e,t)}}function db(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?lg:ag;e.setTexture2D(t||r,s)}function pb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hg,s)}function mb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ug,s)}function gb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cg,s)}function xb(i){switch(i){case 5126:return KM;case 35664:return QM;case 35665:return tb;case 35666:return eb;case 35674:return nb;case 35675:return ib;case 35676:return sb;case 5124:case 35670:return rb;case 35667:case 35671:return ob;case 35668:case 35672:return ab;case 35669:case 35673:return lb;case 5125:return cb;case 36294:return hb;case 36295:return ub;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return pb;case 35680:case 36300:case 36308:case 36293:return mb;case 36289:case 36303:case 36311:case 36292:return gb}}function yb(i,t){i.uniform1fv(this.addr,t)}function _b(i,t){let e=La(t,this.size,2);i.uniform2fv(this.addr,e)}function vb(i,t){let e=La(t,this.size,3);i.uniform3fv(this.addr,e)}function Mb(i,t){let e=La(t,this.size,4);i.uniform4fv(this.addr,e)}function bb(i,t){let e=La(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sb(i,t){let e=La(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Eb(i,t){let e=La(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wb(i,t){i.uniform1iv(this.addr,t)}function Tb(i,t){i.uniform2iv(this.addr,t)}function Ab(i,t){i.uniform3iv(this.addr,t)}function Rb(i,t){i.uniform4iv(this.addr,t)}function Cb(i,t){i.uniform1uiv(this.addr,t)}function Pb(i,t){i.uniform2uiv(this.addr,t)}function Lb(i,t){i.uniform3uiv(this.addr,t)}function Ib(i,t){i.uniform4uiv(this.addr,t)}function Db(i,t,e){let n=this.cache,s=t.length,r=Bh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ag,r[a])}function Ub(i,t,e){let n=this.cache,s=t.length,r=Bh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hg,r[a])}function Nb(i,t,e){let n=this.cache,s=t.length,r=Bh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ug,r[a])}function Ob(i,t,e){let n=this.cache,s=t.length,r=Bh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cg,r[a])}function Fb(i){switch(i){case 5126:return yb;case 35664:return _b;case 35665:return vb;case 35666:return Mb;case 35674:return bb;case 35675:return Sb;case 35676:return Eb;case 5124:case 35670:return wb;case 35667:case 35671:return Tb;case 35668:case 35672:return Ab;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Lb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Nb;case 36289:case 36303:case 36311:case 36292:return Ob}}var Of=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xb(e.type)}},Ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fb(e.type)}},Bf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yf=/(\w+)(\])?(\[|\.)?/g;function v0(i,t){i.seq.push(t),i.map[t.id]=t}function Bb(i,t,e){let n=i.name,s=n.length;for(yf.lastIndex=0;;){let r=yf.exec(n),a=yf.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){v0(e,h===void 0?new Of(o,i,t):new Ff(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Bf(o),v0(e,f)),e=f}}}var Ea=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Bb(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function M0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zb=37297,kb=0;function Hb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Vb(i){let t=Wn.getPrimaries(Wn.workingColorSpace),e=Wn.getPrimaries(i),n;switch(t===e?n="":t===Yc&&e===qc?n="LinearDisplayP3ToLinearSRGB":t===qc&&e===Yc&&(n="LinearSRGBToLinearDisplayP3"),i){case Rr:case Nh:return[n,"LinearTransferOETF"];case On:case yd:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function b0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hb(i.getShaderSource(t),a)}else return s}function Gb(i,t){let e=Vb(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Wb(i,t){let e;switch(t){case jx:e="Linear";break;case Kx:e="Reinhard";break;case Qx:e="OptimizedCineon";break;case gd:e="ACESFilmic";break;case ey:e="AgX";break;case ty:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Xb(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(va).join(`
`)}function qb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(va).join(`
`)}function Yb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $b(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function va(i){return i!==""}function S0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function E0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(i){return i.replace(Zb,jb)}var Jb=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function jb(i,t){let e=bn[t];if(e===void 0){let n=Jb.get(t);if(n!==void 0)e=bn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return zf(e)}var Kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w0(i){return i.replace(Kb,Qb)}function Qb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function T0(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===q0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tr&&(t="SHADOWMAP_TYPE_VSM"),t}function e2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wa:case Ta:t="ENVMAP_TYPE_CUBE";break;case Dh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ta:t="ENVMAP_MODE_REFRACTION";break}return t}function i2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case md:t="ENVMAP_BLENDING_MULTIPLY";break;case Zx:t="ENVMAP_BLENDING_MIX";break;case Jx:t="ENVMAP_BLENDING_ADD";break}return t}function s2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function r2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=t2(e),h=e2(e),u=n2(e),f=i2(e),m=s2(e),p=e.isWebGL2?"":Xb(e),y=qb(e),_=Yb(r),d=s.createProgram(),x,A,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(va).join(`
`),x.length>0&&(x+=`
`),A=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(va).join(`
`),A.length>0&&(A+=`
`)):(x=[T0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),A=[p,T0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Kr?"#define TONE_MAPPING":"",e.toneMapping!==Kr?bn.tonemapping_pars_fragment:"",e.toneMapping!==Kr?Wb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",bn.colorspace_pars_fragment,Gb("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(va).join(`
`)),a=zf(a),a=S0(a,e),a=E0(a,e),o=zf(o),o=S0(o,e),o=E0(o,e),a=w0(a),o=w0(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,A=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Xm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let P=M+x+a,C=M+A+o,T=M0(s,s.VERTEX_SHADER,P),D=M0(s,s.FRAGMENT_SHADER,C);s.attachShader(d,T),s.attachShader(d,D),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function Y(pt){if(i.debug.checkShaderErrors){let Ut=s.getProgramInfoLog(d).trim(),$=s.getShaderInfoLog(T).trim(),ot=s.getShaderInfoLog(D).trim(),yt=!0,zt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(yt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,T,D);else{let $t=b0(s,T,"vertex"),St=b0(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Program Info Log: `+Ut+`
`+$t+`
`+St)}else Ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ut):($===""||ot==="")&&(zt=!1);zt&&(pt.diagnostics={runnable:yt,programLog:Ut,vertexShader:{log:$,prefix:x},fragmentShader:{log:ot,prefix:A}})}s.deleteShader(T),s.deleteShader(D),R=new Ea(s,d),S=$b(s,d)}let R;this.getUniforms=function(){return R===void 0&&Y(this),R};let S;this.getAttributes=function(){return S===void 0&&Y(this),S};let st=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return st===!1&&(st=s.getProgramParameter(d,zb)),st},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kb++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=T,this.fragmentShader=D,this}var o2=0,kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hf(t),e.set(t,n)),n}},Hf=class{constructor(t){this.id=o2++,this.code=t,this.usedTimes=0}};function a2(i,t,e,n,s,r,a){let o=new Ml,l=new kf,h=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(R){return R===0?"uv":`uv${R}`}function d(R,S,st,pt,Ut){let $=pt.fog,ot=Ut.geometry,yt=R.isMeshStandardMaterial?pt.environment:null,zt=(R.isMeshStandardMaterial?e:t).get(R.envMap||yt),$t=zt&&zt.mapping===Dh?zt.image.height:null,St=y[R.type];R.precision!==null&&(p=s.getMaxPrecision(R.precision),p!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",p,"instead."));let Wt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,oe=Wt!==void 0?Wt.length:0,_e=0;ot.morphAttributes.position!==void 0&&(_e=1),ot.morphAttributes.normal!==void 0&&(_e=2),ot.morphAttributes.color!==void 0&&(_e=3);let At,kt,ge,Re;if(St){let He=as[St];At=He.vertexShader,kt=He.fragmentShader}else At=R.vertexShader,kt=R.fragmentShader,l.update(R),ge=l.getVertexShaderID(R),Re=l.getFragmentShaderID(R);let Pe=i.getRenderTarget(),Xe=Ut.isInstancedMesh===!0,Je=Ut.isBatchedMesh===!0,Ie=!!R.map,Be=!!R.matcap,et=!!zt,Se=!!R.aoMap,ct=!!R.lightMap,ye=!!R.bumpMap,Kt=!!R.normalMap,ke=!!R.displacementMap,be=!!R.emissiveMap,O=!!R.metalnessMap,I=!!R.roughnessMap,_t=R.anisotropy>0,me=R.clearcoat>0,de=R.iridescence>0,ue=R.sheen>0,We=R.transmission>0,Jt=_t&&!!R.anisotropyMap,we=me&&!!R.clearcoatMap,Qe=me&&!!R.clearcoatNormalMap,rn=me&&!!R.clearcoatRoughnessMap,pe=de&&!!R.iridescenceMap,yn=de&&!!R.iridescenceThicknessMap,W=ue&&!!R.sheenColorMap,le=ue&&!!R.sheenRoughnessMap,Me=!!R.specularMap,nt=!!R.specularColorMap,ft=!!R.specularIntensityMap,Qt=We&&!!R.transmissionMap,ee=We&&!!R.thicknessMap,ne=!!R.gradientMap,ht=!!R.alphaMap,V=R.alphaTest>0,Dt=!!R.alphaHash,Gt=!!R.extensions,re=!!ot.attributes.uv1,ce=!!ot.attributes.uv2,De=!!ot.attributes.uv3,te=Kr;return R.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(te=i.toneMapping),{isWebGL2:u,shaderID:St,shaderType:R.type,shaderName:R.name,vertexShader:At,fragmentShader:kt,defines:R.defines,customVertexShaderID:ge,customFragmentShaderID:Re,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:p,batching:Je,instancing:Xe,instancingColor:Xe&&Ut.instanceColor!==null,supportsVertexTextures:m,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Rr,map:Ie,matcap:Be,envMap:et,envMapMode:et&&zt.mapping,envMapCubeUVHeight:$t,aoMap:Se,lightMap:ct,bumpMap:ye,normalMap:Kt,displacementMap:m&&ke,emissiveMap:be,normalMapObjectSpace:Kt&&R.normalMapType===dy,normalMapTangentSpace:Kt&&R.normalMapType===Uh,metalnessMap:O,roughnessMap:I,anisotropy:_t,anisotropyMap:Jt,clearcoat:me,clearcoatMap:we,clearcoatNormalMap:Qe,clearcoatRoughnessMap:rn,iridescence:de,iridescenceMap:pe,iridescenceThicknessMap:yn,sheen:ue,sheenColorMap:W,sheenRoughnessMap:le,specularMap:Me,specularColorMap:nt,specularIntensityMap:ft,transmission:We,transmissionMap:Qt,thicknessMap:ee,gradientMap:ne,opaque:R.transparent===!1&&R.blending===ba,alphaMap:ht,alphaTest:V,alphaHash:Dt,combine:R.combine,mapUv:Ie&&_(R.map.channel),aoMapUv:Se&&_(R.aoMap.channel),lightMapUv:ct&&_(R.lightMap.channel),bumpMapUv:ye&&_(R.bumpMap.channel),normalMapUv:Kt&&_(R.normalMap.channel),displacementMapUv:ke&&_(R.displacementMap.channel),emissiveMapUv:be&&_(R.emissiveMap.channel),metalnessMapUv:O&&_(R.metalnessMap.channel),roughnessMapUv:I&&_(R.roughnessMap.channel),anisotropyMapUv:Jt&&_(R.anisotropyMap.channel),clearcoatMapUv:we&&_(R.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&_(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rn&&_(R.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(R.iridescenceMap.channel),iridescenceThicknessMapUv:yn&&_(R.iridescenceThicknessMap.channel),sheenColorMapUv:W&&_(R.sheenColorMap.channel),sheenRoughnessMapUv:le&&_(R.sheenRoughnessMap.channel),specularMapUv:Me&&_(R.specularMap.channel),specularColorMapUv:nt&&_(R.specularColorMap.channel),specularIntensityMapUv:ft&&_(R.specularIntensityMap.channel),transmissionMapUv:Qt&&_(R.transmissionMap.channel),thicknessMapUv:ee&&_(R.thicknessMap.channel),alphaMapUv:ht&&_(R.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Kt||_t),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,vertexUv1s:re,vertexUv2s:ce,vertexUv3s:De,pointsUvs:Ut.isPoints===!0&&!!ot.attributes.uv&&(Ie||ht),fog:!!$,useFog:R.fog===!0,fogExp2:$&&$.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:Ut.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:_e,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:R.dithering,shadowMapEnabled:i.shadowMap.enabled&&st.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ie&&R.map.isVideoTexture===!0&&Wn.getTransfer(R.map.colorSpace)===li,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===mn,flipSided:R.side===ps,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionDerivatives:Gt&&R.extensions.derivatives===!0,extensionFragDepth:Gt&&R.extensions.fragDepth===!0,extensionDrawBuffers:Gt&&R.extensions.drawBuffers===!0,extensionShaderTextureLOD:Gt&&R.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Gt&&R.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()}}function x(R){let S=[];if(R.shaderID?S.push(R.shaderID):(S.push(R.customVertexShaderID),S.push(R.customFragmentShaderID)),R.defines!==void 0)for(let st in R.defines)S.push(st),S.push(R.defines[st]);return R.isRawShaderMaterial===!1&&(A(S,R),M(S,R),S.push(i.outputColorSpace)),S.push(R.customProgramCacheKey),S.join()}function A(R,S){R.push(S.precision),R.push(S.outputColorSpace),R.push(S.envMapMode),R.push(S.envMapCubeUVHeight),R.push(S.mapUv),R.push(S.alphaMapUv),R.push(S.lightMapUv),R.push(S.aoMapUv),R.push(S.bumpMapUv),R.push(S.normalMapUv),R.push(S.displacementMapUv),R.push(S.emissiveMapUv),R.push(S.metalnessMapUv),R.push(S.roughnessMapUv),R.push(S.anisotropyMapUv),R.push(S.clearcoatMapUv),R.push(S.clearcoatNormalMapUv),R.push(S.clearcoatRoughnessMapUv),R.push(S.iridescenceMapUv),R.push(S.iridescenceThicknessMapUv),R.push(S.sheenColorMapUv),R.push(S.sheenRoughnessMapUv),R.push(S.specularMapUv),R.push(S.specularColorMapUv),R.push(S.specularIntensityMapUv),R.push(S.transmissionMapUv),R.push(S.thicknessMapUv),R.push(S.combine),R.push(S.fogExp2),R.push(S.sizeAttenuation),R.push(S.morphTargetsCount),R.push(S.morphAttributeCount),R.push(S.numDirLights),R.push(S.numPointLights),R.push(S.numSpotLights),R.push(S.numSpotLightMaps),R.push(S.numHemiLights),R.push(S.numRectAreaLights),R.push(S.numDirLightShadows),R.push(S.numPointLightShadows),R.push(S.numSpotLightShadows),R.push(S.numSpotLightShadowsWithMaps),R.push(S.numLightProbes),R.push(S.shadowMapType),R.push(S.toneMapping),R.push(S.numClippingPlanes),R.push(S.numClipIntersection),R.push(S.depthPacking)}function M(R,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),R.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),R.push(o.mask)}function P(R){let S=y[R.type],st;if(S){let pt=as[S];st=Fh.clone(pt.uniforms)}else st=R.uniforms;return st}function C(R,S){let st;for(let pt=0,Ut=h.length;pt<Ut;pt++){let $=h[pt];if($.cacheKey===S){st=$,++st.usedTimes;break}}return st===void 0&&(st=new r2(i,S,R,r),h.push(st)),st}function T(R){if(--R.usedTimes===0){let S=h.indexOf(R);h[S]=h[h.length-1],h.pop(),R.destroy()}}function D(R){l.remove(R)}function Y(){l.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:P,acquireProgram:C,releaseProgram:T,releaseShaderCache:D,programs:h,dispose:Y}}function l2(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function c2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function A0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function R0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,m,p,y,_,d){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:m,material:p,groupOrder:y,renderOrder:f.renderOrder,z:_,group:d},i[t]=x):(x.id=f.id,x.object=f,x.geometry=m,x.material=p,x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=_,x.group=d),t++,x}function o(f,m,p,y,_,d){let x=a(f,m,p,y,_,d);p.transmission>0?n.push(x):p.transparent===!0?s.push(x):e.push(x)}function l(f,m,p,y,_,d){let x=a(f,m,p,y,_,d);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,m){e.length>1&&e.sort(f||c2),n.length>1&&n.sort(m||A0),s.length>1&&s.sort(m||A0)}function u(){for(let f=t,m=i.length;f<m;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function h2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new R0,i.set(n,[a])):s>=r.length?(a=new R0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function u2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new fn};break;case"SpotLight":e={position:new G,direction:new G,color:new fn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new fn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new fn,groundColor:new fn};break;case"RectAreaLight":e={color:new fn,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function f2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var d2=0;function p2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function m2(i,t){let e=new u2,n=f2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new G);let r=new G,a=new Un,o=new Un;function l(u,f){let m=0,p=0,y=0;for(let pt=0;pt<9;pt++)s.probe[pt].set(0,0,0);let _=0,d=0,x=0,A=0,M=0,P=0,C=0,T=0,D=0,Y=0,R=0;u.sort(p2);let S=f===!0?Math.PI:1;for(let pt=0,Ut=u.length;pt<Ut;pt++){let $=u[pt],ot=$.color,yt=$.intensity,zt=$.distance,$t=$.shadow&&$.shadow.map?$.shadow.map.texture:null;if($.isAmbientLight)m+=ot.r*yt*S,p+=ot.g*yt*S,y+=ot.b*yt*S;else if($.isLightProbe){for(let St=0;St<9;St++)s.probe[St].addScaledVector($.sh.coefficients[St],yt);R++}else if($.isDirectionalLight){let St=e.get($);if(St.color.copy($.color).multiplyScalar($.intensity*S),$.castShadow){let Wt=$.shadow,oe=n.get($);oe.shadowBias=Wt.bias,oe.shadowNormalBias=Wt.normalBias,oe.shadowRadius=Wt.radius,oe.shadowMapSize=Wt.mapSize,s.directionalShadow[_]=oe,s.directionalShadowMap[_]=$t,s.directionalShadowMatrix[_]=$.shadow.matrix,P++}s.directional[_]=St,_++}else if($.isSpotLight){let St=e.get($);St.position.setFromMatrixPosition($.matrixWorld),St.color.copy(ot).multiplyScalar(yt*S),St.distance=zt,St.coneCos=Math.cos($.angle),St.penumbraCos=Math.cos($.angle*(1-$.penumbra)),St.decay=$.decay,s.spot[x]=St;let Wt=$.shadow;if($.map&&(s.spotLightMap[D]=$.map,D++,Wt.updateMatrices($),$.castShadow&&Y++),s.spotLightMatrix[x]=Wt.matrix,$.castShadow){let oe=n.get($);oe.shadowBias=Wt.bias,oe.shadowNormalBias=Wt.normalBias,oe.shadowRadius=Wt.radius,oe.shadowMapSize=Wt.mapSize,s.spotShadow[x]=oe,s.spotShadowMap[x]=$t,T++}x++}else if($.isRectAreaLight){let St=e.get($);St.color.copy(ot).multiplyScalar(yt),St.halfWidth.set($.width*.5,0,0),St.halfHeight.set(0,$.height*.5,0),s.rectArea[A]=St,A++}else if($.isPointLight){let St=e.get($);if(St.color.copy($.color).multiplyScalar($.intensity*S),St.distance=$.distance,St.decay=$.decay,$.castShadow){let Wt=$.shadow,oe=n.get($);oe.shadowBias=Wt.bias,oe.shadowNormalBias=Wt.normalBias,oe.shadowRadius=Wt.radius,oe.shadowMapSize=Wt.mapSize,oe.shadowCameraNear=Wt.camera.near,oe.shadowCameraFar=Wt.camera.far,s.pointShadow[d]=oe,s.pointShadowMap[d]=$t,s.pointShadowMatrix[d]=$.shadow.matrix,C++}s.point[d]=St,d++}else if($.isHemisphereLight){let St=e.get($);St.skyColor.copy($.color).multiplyScalar(yt*S),St.groundColor.copy($.groundColor).multiplyScalar(yt*S),s.hemi[M]=St,M++}}A>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=m,s.ambient[1]=p,s.ambient[2]=y;let st=s.hash;(st.directionalLength!==_||st.pointLength!==d||st.spotLength!==x||st.rectAreaLength!==A||st.hemiLength!==M||st.numDirectionalShadows!==P||st.numPointShadows!==C||st.numSpotShadows!==T||st.numSpotMaps!==D||st.numLightProbes!==R)&&(s.directional.length=_,s.spot.length=x,s.rectArea.length=A,s.point.length=d,s.hemi.length=M,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=T+D-Y,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=R,st.directionalLength=_,st.pointLength=d,st.spotLength=x,st.rectAreaLength=A,st.hemiLength=M,st.numDirectionalShadows=P,st.numPointShadows=C,st.numSpotShadows=T,st.numSpotMaps=D,st.numLightProbes=R,s.version=d2++)}function h(u,f){let m=0,p=0,y=0,_=0,d=0,x=f.matrixWorldInverse;for(let A=0,M=u.length;A<M;A++){let P=u[A];if(P.isDirectionalLight){let C=s.directional[m];C.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(x),m++}else if(P.isSpotLight){let C=s.spot[y];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(x),y++}else if(P.isRectAreaLight){let C=s.rectArea[_];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(x),o.identity(),a.copy(P.matrixWorld),a.premultiply(x),o.extractRotation(a),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),_++}else if(P.isPointLight){let C=s.point[p];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(x),p++}else if(P.isHemisphereLight){let C=s.hemi[d];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(x),d++}}}return{setup:l,setupView:h,state:s}}function C0(i,t){let e=new m2(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function l(f){e.setup(n,f)}function h(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function g2(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new C0(i,t),e.set(r,[l])):a>=o.length?(l=new C0(i,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var Vf=class extends dr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Gf=class extends dr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},x2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y2=`uniform sampler2D shadow_pass;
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
}`;function _2(i,t,e){let n=new bl,s=new fe,r=new fe,a=new Fn,o=new Vf({depthPacking:fy}),l=new Gf,h={},u=e.maxTextureSize,f={[to]:ps,[ps]:to,[mn]:mn},m=new Qs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:x2,fragmentShader:y2}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let y=new An;y.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ze(y,m),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=q0;let x=this.type;this.render=function(T,D,Y){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let R=i.getRenderTarget(),S=i.getActiveCubeFace(),st=i.getActiveMipmapLevel(),pt=i.state;pt.setBlending(jr),pt.buffers.color.setClear(1,1,1,1),pt.buffers.depth.setTest(!0),pt.setScissorTest(!1);let Ut=x!==Tr&&this.type===Tr,$=x===Tr&&this.type!==Tr;for(let ot=0,yt=T.length;ot<yt;ot++){let zt=T[ot],$t=zt.shadow;if($t===void 0){console.warn("THREE.WebGLShadowMap:",zt,"has no shadow.");continue}if($t.autoUpdate===!1&&$t.needsUpdate===!1)continue;s.copy($t.mapSize);let St=$t.getFrameExtents();if(s.multiply(St),r.copy($t.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/St.x),s.x=r.x*St.x,$t.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/St.y),s.y=r.y*St.y,$t.mapSize.y=r.y)),$t.map===null||Ut===!0||$===!0){let oe=this.type!==Tr?{minFilter:Ai,magFilter:Ai}:{};$t.map!==null&&$t.map.dispose(),$t.map=new Cr(s.x,s.y,oe),$t.map.texture.name=zt.name+".shadowMap",$t.camera.updateProjectionMatrix()}i.setRenderTarget($t.map),i.clear();let Wt=$t.getViewportCount();for(let oe=0;oe<Wt;oe++){let _e=$t.getViewport(oe);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),pt.viewport(a),$t.updateMatrices(zt,oe),n=$t.getFrustum(),P(D,Y,$t.camera,zt,this.type)}$t.isPointLightShadow!==!0&&this.type===Tr&&A($t,Y),$t.needsUpdate=!1}x=this.type,d.needsUpdate=!1,i.setRenderTarget(R,S,st)};function A(T,D){let Y=t.update(_);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Cr(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(D,null,Y,m,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(D,null,Y,p,_,null)}function M(T,D,Y,R){let S=null,st=Y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(st!==void 0)S=st;else if(S=Y.isPointLight===!0?l:o,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let pt=S.uuid,Ut=D.uuid,$=h[pt];$===void 0&&($={},h[pt]=$);let ot=$[Ut];ot===void 0&&(ot=S.clone(),$[Ut]=ot,D.addEventListener("dispose",C)),S=ot}if(S.visible=D.visible,S.wireframe=D.wireframe,R===Tr?S.side=D.shadowSide!==null?D.shadowSide:D.side:S.side=D.shadowSide!==null?D.shadowSide:f[D.side],S.alphaMap=D.alphaMap,S.alphaTest=D.alphaTest,S.map=D.map,S.clipShadows=D.clipShadows,S.clippingPlanes=D.clippingPlanes,S.clipIntersection=D.clipIntersection,S.displacementMap=D.displacementMap,S.displacementScale=D.displacementScale,S.displacementBias=D.displacementBias,S.wireframeLinewidth=D.wireframeLinewidth,S.linewidth=D.linewidth,Y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let pt=i.properties.get(S);pt.light=Y}return S}function P(T,D,Y,R,S){if(T.visible===!1)return;if(T.layers.test(D.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Tr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld);let Ut=t.update(T),$=T.material;if(Array.isArray($)){let ot=Ut.groups;for(let yt=0,zt=ot.length;yt<zt;yt++){let $t=ot[yt],St=$[$t.materialIndex];if(St&&St.visible){let Wt=M(T,St,R,S);T.onBeforeShadow(i,T,D,Y,Ut,Wt,$t),i.renderBufferDirect(Y,null,Ut,Wt,T,$t),T.onAfterShadow(i,T,D,Y,Ut,Wt,$t)}}}else if($.visible){let ot=M(T,$,R,S);T.onBeforeShadow(i,T,D,Y,Ut,ot,null),i.renderBufferDirect(Y,null,Ut,ot,T,null),T.onAfterShadow(i,T,D,Y,Ut,ot,null)}}let pt=T.children;for(let Ut=0,$=pt.length;Ut<$;Ut++)P(pt[Ut],D,Y,R,S)}function C(T){T.target.removeEventListener("dispose",C);for(let Y in h){let R=h[Y],S=T.target.uuid;S in R&&(R[S].dispose(),delete R[S])}}}function v2(i,t,e){let n=e.isWebGL2;function s(){let V=!1,Dt=new Fn,Gt=null,re=new Fn(0,0,0,0);return{setMask:function(ce){Gt!==ce&&!V&&(i.colorMask(ce,ce,ce,ce),Gt=ce)},setLocked:function(ce){V=ce},setClear:function(ce,De,te,Ue,He){He===!0&&(ce*=Ue,De*=Ue,te*=Ue),Dt.set(ce,De,te,Ue),re.equals(Dt)===!1&&(i.clearColor(ce,De,te,Ue),re.copy(Dt))},reset:function(){V=!1,Gt=null,re.set(-1,0,0,0)}}}function r(){let V=!1,Dt=null,Gt=null,re=null;return{setTest:function(ce){ce?Je(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(ce){Dt!==ce&&!V&&(i.depthMask(ce),Dt=ce)},setFunc:function(ce){if(Gt!==ce){switch(ce){case Vx:i.depthFunc(i.NEVER);break;case Gx:i.depthFunc(i.ALWAYS);break;case Wx:i.depthFunc(i.LESS);break;case Vc:i.depthFunc(i.LEQUAL);break;case Xx:i.depthFunc(i.EQUAL);break;case qx:i.depthFunc(i.GEQUAL);break;case Yx:i.depthFunc(i.GREATER);break;case $x:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Gt=ce}},setLocked:function(ce){V=ce},setClear:function(ce){re!==ce&&(i.clearDepth(ce),re=ce)},reset:function(){V=!1,Dt=null,Gt=null,re=null}}}function a(){let V=!1,Dt=null,Gt=null,re=null,ce=null,De=null,te=null,Ue=null,He=null;return{setTest:function(Ne){V||(Ne?Je(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Ne){Dt!==Ne&&!V&&(i.stencilMask(Ne),Dt=Ne)},setFunc:function(Ne,on,un){(Gt!==Ne||re!==on||ce!==un)&&(i.stencilFunc(Ne,on,un),Gt=Ne,re=on,ce=un)},setOp:function(Ne,on,un){(De!==Ne||te!==on||Ue!==un)&&(i.stencilOp(Ne,on,un),De=Ne,te=on,Ue=un)},setLocked:function(Ne){V=Ne},setClear:function(Ne){He!==Ne&&(i.clearStencil(Ne),He=Ne)},reset:function(){V=!1,Dt=null,Gt=null,re=null,ce=null,De=null,te=null,Ue=null,He=null}}}let o=new s,l=new r,h=new a,u=new WeakMap,f=new WeakMap,m={},p={},y=new WeakMap,_=[],d=null,x=!1,A=null,M=null,P=null,C=null,T=null,D=null,Y=null,R=new fn(0,0,0),S=0,st=!1,pt=null,Ut=null,$=null,ot=null,yt=null,zt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$t=!1,St=0,Wt=i.getParameter(i.VERSION);Wt.indexOf("WebGL")!==-1?(St=parseFloat(/^WebGL (\d)/.exec(Wt)[1]),$t=St>=1):Wt.indexOf("OpenGL ES")!==-1&&(St=parseFloat(/^OpenGL ES (\d)/.exec(Wt)[1]),$t=St>=2);let oe=null,_e={},At=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),ge=new Fn().fromArray(At),Re=new Fn().fromArray(kt);function Pe(V,Dt,Gt,re){let ce=new Uint8Array(4),De=i.createTexture();i.bindTexture(V,De),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<Gt;te++)n&&(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)?i.texImage3D(Dt,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(Dt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return De}let Xe={};Xe[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Xe[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Xe[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xe[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Je(i.DEPTH_TEST),l.setFunc(Vc),be(!1),O(cm),Je(i.CULL_FACE),Kt(jr);function Je(V){m[V]!==!0&&(i.enable(V),m[V]=!0)}function Ie(V){m[V]!==!1&&(i.disable(V),m[V]=!1)}function Be(V,Dt){return p[V]!==Dt?(i.bindFramebuffer(V,Dt),p[V]=Dt,n&&(V===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Dt),V===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Dt)),!0):!1}function et(V,Dt){let Gt=_,re=!1;if(V)if(Gt=y.get(Dt),Gt===void 0&&(Gt=[],y.set(Dt,Gt)),V.isWebGLMultipleRenderTargets){let ce=V.texture;if(Gt.length!==ce.length||Gt[0]!==i.COLOR_ATTACHMENT0){for(let De=0,te=ce.length;De<te;De++)Gt[De]=i.COLOR_ATTACHMENT0+De;Gt.length=ce.length,re=!0}}else Gt[0]!==i.COLOR_ATTACHMENT0&&(Gt[0]=i.COLOR_ATTACHMENT0,re=!0);else Gt[0]!==i.BACK&&(Gt[0]=i.BACK,re=!0);re&&(e.isWebGL2?i.drawBuffers(Gt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Gt))}function Se(V){return d!==V?(i.useProgram(V),d=V,!0):!1}let ct={[So]:i.FUNC_ADD,[Ax]:i.FUNC_SUBTRACT,[Rx]:i.FUNC_REVERSE_SUBTRACT};if(n)ct[dm]=i.MIN,ct[pm]=i.MAX;else{let V=t.get("EXT_blend_minmax");V!==null&&(ct[dm]=V.MIN_EXT,ct[pm]=V.MAX_EXT)}let ye={[Cx]:i.ZERO,[Px]:i.ONE,[Lx]:i.SRC_COLOR,[Ef]:i.SRC_ALPHA,[Fx]:i.SRC_ALPHA_SATURATE,[Nx]:i.DST_COLOR,[Dx]:i.DST_ALPHA,[Ix]:i.ONE_MINUS_SRC_COLOR,[wf]:i.ONE_MINUS_SRC_ALPHA,[Ox]:i.ONE_MINUS_DST_COLOR,[Ux]:i.ONE_MINUS_DST_ALPHA,[Bx]:i.CONSTANT_COLOR,[zx]:i.ONE_MINUS_CONSTANT_COLOR,[kx]:i.CONSTANT_ALPHA,[Hx]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(V,Dt,Gt,re,ce,De,te,Ue,He,Ne){if(V===jr){x===!0&&(Ie(i.BLEND),x=!1);return}if(x===!1&&(Je(i.BLEND),x=!0),V!==Tx){if(V!==A||Ne!==st){if((M!==So||T!==So)&&(i.blendEquation(i.FUNC_ADD),M=So,T=So),Ne)switch(V){case ba:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hm:i.blendFunc(i.ONE,i.ONE);break;case um:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case um:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}P=null,C=null,D=null,Y=null,R.set(0,0,0),S=0,A=V,st=Ne}return}ce=ce||Dt,De=De||Gt,te=te||re,(Dt!==M||ce!==T)&&(i.blendEquationSeparate(ct[Dt],ct[ce]),M=Dt,T=ce),(Gt!==P||re!==C||De!==D||te!==Y)&&(i.blendFuncSeparate(ye[Gt],ye[re],ye[De],ye[te]),P=Gt,C=re,D=De,Y=te),(Ue.equals(R)===!1||He!==S)&&(i.blendColor(Ue.r,Ue.g,Ue.b,He),R.copy(Ue),S=He),A=V,st=!1}function ke(V,Dt){V.side===mn?Ie(i.CULL_FACE):Je(i.CULL_FACE);let Gt=V.side===ps;Dt&&(Gt=!Gt),be(Gt),V.blending===ba&&V.transparent===!1?Kt(jr):Kt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),o.setMask(V.colorWrite);let re=V.stencilWrite;h.setTest(re),re&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),_t(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Je(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(V){pt!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),pt=V)}function O(V){V!==Ex?(Je(i.CULL_FACE),V!==Ut&&(V===cm?i.cullFace(i.BACK):V===wx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),Ut=V}function I(V){V!==$&&($t&&i.lineWidth(V),$=V)}function _t(V,Dt,Gt){V?(Je(i.POLYGON_OFFSET_FILL),(ot!==Dt||yt!==Gt)&&(i.polygonOffset(Dt,Gt),ot=Dt,yt=Gt)):Ie(i.POLYGON_OFFSET_FILL)}function me(V){V?Je(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function de(V){V===void 0&&(V=i.TEXTURE0+zt-1),oe!==V&&(i.activeTexture(V),oe=V)}function ue(V,Dt,Gt){Gt===void 0&&(oe===null?Gt=i.TEXTURE0+zt-1:Gt=oe);let re=_e[Gt];re===void 0&&(re={type:void 0,texture:void 0},_e[Gt]=re),(re.type!==V||re.texture!==Dt)&&(oe!==Gt&&(i.activeTexture(Gt),oe=Gt),i.bindTexture(V,Dt||Xe[V]),re.type=V,re.texture=Dt)}function We(){let V=_e[oe];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Jt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Qe(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rn(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yn(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(V){ge.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ge.copy(V))}function Qt(V){Re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Re.copy(V))}function ee(V,Dt){let Gt=f.get(Dt);Gt===void 0&&(Gt=new WeakMap,f.set(Dt,Gt));let re=Gt.get(V);re===void 0&&(re=i.getUniformBlockIndex(Dt,V.name),Gt.set(V,re))}function ne(V,Dt){let re=f.get(Dt).get(V);u.get(Dt)!==re&&(i.uniformBlockBinding(Dt,re,V.__bindingPointIndex),u.set(Dt,re))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},oe=null,_e={},p={},y=new WeakMap,_=[],d=null,x=!1,A=null,M=null,P=null,C=null,T=null,D=null,Y=null,R=new fn(0,0,0),S=0,st=!1,pt=null,Ut=null,$=null,ot=null,yt=null,ge.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Je,disable:Ie,bindFramebuffer:Be,drawBuffers:et,useProgram:Se,setBlending:Kt,setMaterial:ke,setFlipSided:be,setCullFace:O,setLineWidth:I,setPolygonOffset:_t,setScissorTest:me,activeTexture:de,bindTexture:ue,unbindTexture:We,compressedTexImage2D:Jt,compressedTexImage3D:we,texImage2D:Me,texImage3D:nt,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:W,texStorage3D:le,texSubImage2D:Qe,texSubImage3D:rn,compressedTexSubImage2D:pe,compressedTexSubImage3D:yn,scissor:ft,viewport:Qt,reset:ht}}function M2(i,t,e,n,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,f,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,I){return p?new OffscreenCanvas(O,I):Jc("canvas")}function _(O,I,_t,me){let de=1;if((O.width>me||O.height>me)&&(de=me/Math.max(O.width,O.height)),de<1||I===!0)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap){let ue=I?Zc:Math.floor,We=ue(de*O.width),Jt=ue(de*O.height);f===void 0&&(f=y(We,Jt));let we=_t?y(We,Jt):f;return we.width=We,we.height=Jt,we.getContext("2d").drawImage(O,0,0,We,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+We+"x"+Jt+")."),we}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),O;return O}function d(O){return Lf(O.width)&&Lf(O.height)}function x(O){return o?!1:O.wrapS!==Js||O.wrapT!==Js||O.minFilter!==Ai&&O.minFilter!==ds}function A(O,I){return O.generateMipmaps&&I&&O.minFilter!==Ai&&O.minFilter!==ds}function M(O){i.generateMipmap(O)}function P(O,I,_t,me,de=!1){if(o===!1)return I;if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ue=I;if(I===i.RED&&(_t===i.FLOAT&&(ue=i.R32F),_t===i.HALF_FLOAT&&(ue=i.R16F),_t===i.UNSIGNED_BYTE&&(ue=i.R8)),I===i.RED_INTEGER&&(_t===i.UNSIGNED_BYTE&&(ue=i.R8UI),_t===i.UNSIGNED_SHORT&&(ue=i.R16UI),_t===i.UNSIGNED_INT&&(ue=i.R32UI),_t===i.BYTE&&(ue=i.R8I),_t===i.SHORT&&(ue=i.R16I),_t===i.INT&&(ue=i.R32I)),I===i.RG&&(_t===i.FLOAT&&(ue=i.RG32F),_t===i.HALF_FLOAT&&(ue=i.RG16F),_t===i.UNSIGNED_BYTE&&(ue=i.RG8)),I===i.RGBA){let We=de?Xc:Wn.getTransfer(me);_t===i.FLOAT&&(ue=i.RGBA32F),_t===i.HALF_FLOAT&&(ue=i.RGBA16F),_t===i.UNSIGNED_BYTE&&(ue=We===li?i.SRGB8_ALPHA8:i.RGBA8),_t===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),_t===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ue}function C(O,I,_t){return A(O,_t)===!0||O.isFramebufferTexture&&O.minFilter!==Ai&&O.minFilter!==ds?Math.log2(Math.max(I.width,I.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?I.mipmaps.length:1}function T(O){return O===Ai||O===mm||O===Gu?i.NEAREST:i.LINEAR}function D(O){let I=O.target;I.removeEventListener("dispose",D),R(I),I.isVideoTexture&&u.delete(I)}function Y(O){let I=O.target;I.removeEventListener("dispose",Y),st(I)}function R(O){let I=n.get(O);if(I.__webglInit===void 0)return;let _t=O.source,me=m.get(_t);if(me){let de=me[I.__cacheKey];de.usedTimes--,de.usedTimes===0&&S(O),Object.keys(me).length===0&&m.delete(_t)}n.remove(O)}function S(O){let I=n.get(O);i.deleteTexture(I.__webglTexture);let _t=O.source,me=m.get(_t);delete me[I.__cacheKey],a.memory.textures--}function st(O){let I=O.texture,_t=n.get(O),me=n.get(I);if(me.__webglTexture!==void 0&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(_t.__webglFramebuffer[de]))for(let ue=0;ue<_t.__webglFramebuffer[de].length;ue++)i.deleteFramebuffer(_t.__webglFramebuffer[de][ue]);else i.deleteFramebuffer(_t.__webglFramebuffer[de]);_t.__webglDepthbuffer&&i.deleteRenderbuffer(_t.__webglDepthbuffer[de])}else{if(Array.isArray(_t.__webglFramebuffer))for(let de=0;de<_t.__webglFramebuffer.length;de++)i.deleteFramebuffer(_t.__webglFramebuffer[de]);else i.deleteFramebuffer(_t.__webglFramebuffer);if(_t.__webglDepthbuffer&&i.deleteRenderbuffer(_t.__webglDepthbuffer),_t.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_t.__webglMultisampledFramebuffer),_t.__webglColorRenderbuffer)for(let de=0;de<_t.__webglColorRenderbuffer.length;de++)_t.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(_t.__webglColorRenderbuffer[de]);_t.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_t.__webglDepthRenderbuffer)}if(O.isWebGLMultipleRenderTargets)for(let de=0,ue=I.length;de<ue;de++){let We=n.get(I[de]);We.__webglTexture&&(i.deleteTexture(We.__webglTexture),a.memory.textures--),n.remove(I[de])}n.remove(I),n.remove(O)}let pt=0;function Ut(){pt=0}function $(){let O=pt;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),pt+=1,O}function ot(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()}function yt(O,I){let _t=n.get(O);if(O.isVideoTexture&&ke(O),O.isRenderTargetTexture===!1&&O.version>0&&_t.__version!==O.version){let me=O.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(_t,O,I);return}}e.bindTexture(i.TEXTURE_2D,_t.__webglTexture,i.TEXTURE0+I)}function zt(O,I){let _t=n.get(O);if(O.version>0&&_t.__version!==O.version){ge(_t,O,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,_t.__webglTexture,i.TEXTURE0+I)}function $t(O,I){let _t=n.get(O);if(O.version>0&&_t.__version!==O.version){ge(_t,O,I);return}e.bindTexture(i.TEXTURE_3D,_t.__webglTexture,i.TEXTURE0+I)}function St(O,I){let _t=n.get(O);if(O.version>0&&_t.__version!==O.version){Re(_t,O,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture,i.TEXTURE0+I)}let Wt={[eo]:i.REPEAT,[Js]:i.CLAMP_TO_EDGE,[Rf]:i.MIRRORED_REPEAT},oe={[Ai]:i.NEAREST,[mm]:i.NEAREST_MIPMAP_NEAREST,[Gu]:i.NEAREST_MIPMAP_LINEAR,[ds]:i.LINEAR,[ny]:i.LINEAR_MIPMAP_NEAREST,[yl]:i.LINEAR_MIPMAP_LINEAR},_e={[py]:i.NEVER,[vy]:i.ALWAYS,[my]:i.LESS,[ng]:i.LEQUAL,[gy]:i.EQUAL,[_y]:i.GEQUAL,[xy]:i.GREATER,[yy]:i.NOTEQUAL};function At(O,I,_t){if(_t?(i.texParameteri(O,i.TEXTURE_WRAP_S,Wt[I.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Wt[I.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Wt[I.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,oe[I.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,oe[I.minFilter])):(i.texParameteri(O,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(O,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(I.wrapS!==Js||I.wrapT!==Js)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(O,i.TEXTURE_MAG_FILTER,T(I.magFilter)),i.texParameteri(O,i.TEXTURE_MIN_FILTER,T(I.minFilter)),I.minFilter!==Ai&&I.minFilter!==ds&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),I.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,_e[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let me=t.get("EXT_texture_filter_anisotropic");if(I.magFilter===Ai||I.minFilter!==Gu&&I.minFilter!==yl||I.type===Jr&&t.has("OES_texture_float_linear")===!1||o===!1&&I.type===_l&&t.has("OES_texture_half_float_linear")===!1)return;(I.anisotropy>1||n.get(I).__currentAnisotropy)&&(i.texParameterf(O,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy)}}function kt(O,I){let _t=!1;O.__webglInit===void 0&&(O.__webglInit=!0,I.addEventListener("dispose",D));let me=I.source,de=m.get(me);de===void 0&&(de={},m.set(me,de));let ue=ot(I);if(ue!==O.__cacheKey){de[ue]===void 0&&(de[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,_t=!0),de[ue].usedTimes++;let We=de[O.__cacheKey];We!==void 0&&(de[O.__cacheKey].usedTimes--,We.usedTimes===0&&S(I)),O.__cacheKey=ue,O.__webglTexture=de[ue].texture}return _t}function ge(O,I,_t){let me=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(me=i.TEXTURE_3D);let de=kt(O,I),ue=I.source;e.bindTexture(me,O.__webglTexture,i.TEXTURE0+_t);let We=n.get(ue);if(ue.version!==We.__version||de===!0){e.activeTexture(i.TEXTURE0+_t);let Jt=Wn.getPrimaries(Wn.workingColorSpace),we=I.colorSpace===Os?null:Wn.getPrimaries(I.colorSpace),Qe=I.colorSpace===Os||Jt===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let rn=x(I)&&d(I.image)===!1,pe=_(I.image,rn,!1,s.maxTextureSize);pe=be(I,pe);let yn=d(pe)||o,W=r.convert(I.format,I.colorSpace),le=r.convert(I.type),Me=P(I.internalFormat,W,le,I.colorSpace,I.isVideoTexture);At(me,I,yn);let nt,ft=I.mipmaps,Qt=o&&I.isVideoTexture!==!0&&Me!==tg,ee=We.__version===void 0||de===!0,ne=C(I,pe,yn);if(I.isDepthTexture)Me=i.DEPTH_COMPONENT,o?I.type===Jr?Me=i.DEPTH_COMPONENT32F:I.type===Zr?Me=i.DEPTH_COMPONENT24:I.type===wo?Me=i.DEPTH24_STENCIL8:Me=i.DEPTH_COMPONENT16:I.type===Jr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),I.format===To&&Me===i.DEPTH_COMPONENT&&I.type!==xd&&I.type!==Zr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),I.type=Zr,le=r.convert(I.type)),I.format===Aa&&Me===i.DEPTH_COMPONENT&&(Me=i.DEPTH_STENCIL,I.type!==wo&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),I.type=wo,le=r.convert(I.type))),ee&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Me,pe.width,pe.height):e.texImage2D(i.TEXTURE_2D,0,Me,pe.width,pe.height,0,W,le,null));else if(I.isDataTexture)if(ft.length>0&&yn){Qt&&ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,ft[0].width,ft[0].height);for(let ht=0,V=ft.length;ht<V;ht++)nt=ft[ht],Qt?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,nt.width,nt.height,W,le,nt.data):e.texImage2D(i.TEXTURE_2D,ht,Me,nt.width,nt.height,0,W,le,nt.data);I.generateMipmaps=!1}else Qt?(ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,pe.width,pe.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,pe.width,pe.height,W,le,pe.data)):e.texImage2D(i.TEXTURE_2D,0,Me,pe.width,pe.height,0,W,le,pe.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Qt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,Me,ft[0].width,ft[0].height,pe.depth);for(let ht=0,V=ft.length;ht<V;ht++)nt=ft[ht],I.format!==js?W!==null?Qt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,nt.width,nt.height,pe.depth,W,nt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Me,nt.width,nt.height,pe.depth,0,nt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,nt.width,nt.height,pe.depth,W,le,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Me,nt.width,nt.height,pe.depth,0,W,le,nt.data)}else{Qt&&ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,ft[0].width,ft[0].height);for(let ht=0,V=ft.length;ht<V;ht++)nt=ft[ht],I.format!==js?W!==null?Qt?e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,nt.width,nt.height,W,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Me,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,nt.width,nt.height,W,le,nt.data):e.texImage2D(i.TEXTURE_2D,ht,Me,nt.width,nt.height,0,W,le,nt.data)}else if(I.isDataArrayTexture)Qt?(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,Me,pe.width,pe.height,pe.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,W,le,pe.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,pe.width,pe.height,pe.depth,0,W,le,pe.data);else if(I.isData3DTexture)Qt?(ee&&e.texStorage3D(i.TEXTURE_3D,ne,Me,pe.width,pe.height,pe.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,W,le,pe.data)):e.texImage3D(i.TEXTURE_3D,0,Me,pe.width,pe.height,pe.depth,0,W,le,pe.data);else if(I.isFramebufferTexture){if(ee)if(Qt)e.texStorage2D(i.TEXTURE_2D,ne,Me,pe.width,pe.height);else{let ht=pe.width,V=pe.height;for(let Dt=0;Dt<ne;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Me,ht,V,0,W,le,null),ht>>=1,V>>=1}}else if(ft.length>0&&yn){Qt&&ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,ft[0].width,ft[0].height);for(let ht=0,V=ft.length;ht<V;ht++)nt=ft[ht],Qt?e.texSubImage2D(i.TEXTURE_2D,ht,0,0,W,le,nt):e.texImage2D(i.TEXTURE_2D,ht,Me,W,le,nt);I.generateMipmaps=!1}else Qt?(ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,pe.width,pe.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,W,le,pe)):e.texImage2D(i.TEXTURE_2D,0,Me,W,le,pe);A(I,yn)&&M(me),We.__version=ue.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function Re(O,I,_t){if(I.image.length!==6)return;let me=kt(O,I),de=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_t);let ue=n.get(de);if(de.version!==ue.__version||me===!0){e.activeTexture(i.TEXTURE0+_t);let We=Wn.getPrimaries(Wn.workingColorSpace),Jt=I.colorSpace===Os?null:Wn.getPrimaries(I.colorSpace),we=I.colorSpace===Os||We===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Qe=I.isCompressedTexture||I.image[0].isCompressedTexture,rn=I.image[0]&&I.image[0].isDataTexture,pe=[];for(let ht=0;ht<6;ht++)!Qe&&!rn?pe[ht]=_(I.image[ht],!1,!0,s.maxCubemapSize):pe[ht]=rn?I.image[ht].image:I.image[ht],pe[ht]=be(I,pe[ht]);let yn=pe[0],W=d(yn)||o,le=r.convert(I.format,I.colorSpace),Me=r.convert(I.type),nt=P(I.internalFormat,le,Me,I.colorSpace),ft=o&&I.isVideoTexture!==!0,Qt=ue.__version===void 0||me===!0,ee=C(I,yn,W);At(i.TEXTURE_CUBE_MAP,I,W);let ne;if(Qe){ft&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,nt,yn.width,yn.height);for(let ht=0;ht<6;ht++){ne=pe[ht].mipmaps;for(let V=0;V<ne.length;V++){let Dt=ne[V];I.format!==js?le!==null?ft?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,V,0,0,Dt.width,Dt.height,le,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,V,nt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,V,0,0,Dt.width,Dt.height,le,Me,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,V,nt,Dt.width,Dt.height,0,le,Me,Dt.data)}}}else{ne=I.mipmaps,ft&&Qt&&(ne.length>0&&ee++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,nt,pe[0].width,pe[0].height));for(let ht=0;ht<6;ht++)if(rn){ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,pe[ht].width,pe[ht].height,le,Me,pe[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,nt,pe[ht].width,pe[ht].height,0,le,Me,pe[ht].data);for(let V=0;V<ne.length;V++){let Gt=ne[V].image[ht].image;ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,V+1,0,0,Gt.width,Gt.height,le,Me,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,V+1,nt,Gt.width,Gt.height,0,le,Me,Gt.data)}}else{ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,le,Me,pe[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,nt,le,Me,pe[ht]);for(let V=0;V<ne.length;V++){let Dt=ne[V];ft?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,V+1,0,0,le,Me,Dt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,V+1,nt,le,Me,Dt.image[ht])}}}A(I,W)&&M(i.TEXTURE_CUBE_MAP),ue.__version=de.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function Pe(O,I,_t,me,de,ue){let We=r.convert(_t.format,_t.colorSpace),Jt=r.convert(_t.type),we=P(_t.internalFormat,We,Jt,_t.colorSpace);if(!n.get(I).__hasExternalTextures){let rn=Math.max(1,I.width>>ue),pe=Math.max(1,I.height>>ue);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?e.texImage3D(de,ue,we,rn,pe,I.depth,0,We,Jt,null):e.texImage2D(de,ue,we,rn,pe,0,We,Jt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Kt(I)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,de,n.get(_t).__webglTexture,0,ye(I)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,de,n.get(_t).__webglTexture,ue),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(O,I,_t){if(i.bindRenderbuffer(i.RENDERBUFFER,O),I.depthBuffer&&!I.stencilBuffer){let me=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(_t||Kt(I)){let de=I.depthTexture;de&&de.isDepthTexture&&(de.type===Jr?me=i.DEPTH_COMPONENT32F:de.type===Zr&&(me=i.DEPTH_COMPONENT24));let ue=ye(I);Kt(I)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,me,I.width,I.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,me,I.width,I.height)}else i.renderbufferStorage(i.RENDERBUFFER,me,I.width,I.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,O)}else if(I.depthBuffer&&I.stencilBuffer){let me=ye(I);_t&&Kt(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,I.width,I.height):Kt(I)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,i.DEPTH24_STENCIL8,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,O)}else{let me=I.isWebGLMultipleRenderTargets===!0?I.texture:[I.texture];for(let de=0;de<me.length;de++){let ue=me[de],We=r.convert(ue.format,ue.colorSpace),Jt=r.convert(ue.type),we=P(ue.internalFormat,We,Jt,ue.colorSpace),Qe=ye(I);_t&&Kt(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,we,I.width,I.height):Kt(I)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,we,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,we,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(O,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(I.depthTexture).__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),yt(I.depthTexture,0);let me=n.get(I.depthTexture).__webglTexture,de=ye(I);if(I.depthTexture.format===To)Kt(I)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(I.depthTexture.format===Aa)Kt(I)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function Ie(O){let I=n.get(O),_t=O.isWebGLCubeRenderTarget===!0;if(O.depthTexture&&!I.__autoAllocateDepthBuffer){if(_t)throw new Error("target.depthTexture not supported in Cube render targets");Je(I.__webglFramebuffer,O)}else if(_t){I.__webglDepthbuffer=[];for(let me=0;me<6;me++)e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[me]),I.__webglDepthbuffer[me]=i.createRenderbuffer(),Xe(I.__webglDepthbuffer[me],O,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer=i.createRenderbuffer(),Xe(I.__webglDepthbuffer,O,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(O,I,_t){let me=n.get(O);I!==void 0&&Pe(me.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),_t!==void 0&&Ie(O)}function et(O){let I=O.texture,_t=n.get(O),me=n.get(I);O.addEventListener("dispose",Y),O.isWebGLMultipleRenderTargets!==!0&&(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=I.version,a.memory.textures++);let de=O.isWebGLCubeRenderTarget===!0,ue=O.isWebGLMultipleRenderTargets===!0,We=d(O)||o;if(de){_t.__webglFramebuffer=[];for(let Jt=0;Jt<6;Jt++)if(o&&I.mipmaps&&I.mipmaps.length>0){_t.__webglFramebuffer[Jt]=[];for(let we=0;we<I.mipmaps.length;we++)_t.__webglFramebuffer[Jt][we]=i.createFramebuffer()}else _t.__webglFramebuffer[Jt]=i.createFramebuffer()}else{if(o&&I.mipmaps&&I.mipmaps.length>0){_t.__webglFramebuffer=[];for(let Jt=0;Jt<I.mipmaps.length;Jt++)_t.__webglFramebuffer[Jt]=i.createFramebuffer()}else _t.__webglFramebuffer=i.createFramebuffer();if(ue)if(s.drawBuffers){let Jt=O.texture;for(let we=0,Qe=Jt.length;we<Qe;we++){let rn=n.get(Jt[we]);rn.__webglTexture===void 0&&(rn.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&O.samples>0&&Kt(O)===!1){let Jt=ue?I:[I];_t.__webglMultisampledFramebuffer=i.createFramebuffer(),_t.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer);for(let we=0;we<Jt.length;we++){let Qe=Jt[we];_t.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,_t.__webglColorRenderbuffer[we]);let rn=r.convert(Qe.format,Qe.colorSpace),pe=r.convert(Qe.type),yn=P(Qe.internalFormat,rn,pe,Qe.colorSpace,O.isXRRenderTarget===!0),W=ye(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,yn,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,_t.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(_t.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(_t.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){e.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),At(i.TEXTURE_CUBE_MAP,I,We);for(let Jt=0;Jt<6;Jt++)if(o&&I.mipmaps&&I.mipmaps.length>0)for(let we=0;we<I.mipmaps.length;we++)Pe(_t.__webglFramebuffer[Jt][we],O,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,we);else Pe(_t.__webglFramebuffer[Jt],O,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,0);A(I,We)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ue){let Jt=O.texture;for(let we=0,Qe=Jt.length;we<Qe;we++){let rn=Jt[we],pe=n.get(rn);e.bindTexture(i.TEXTURE_2D,pe.__webglTexture),At(i.TEXTURE_2D,rn,We),Pe(_t.__webglFramebuffer,O,rn,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,0),A(rn,We)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let Jt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(o?Jt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Jt,me.__webglTexture),At(Jt,I,We),o&&I.mipmaps&&I.mipmaps.length>0)for(let we=0;we<I.mipmaps.length;we++)Pe(_t.__webglFramebuffer[we],O,I,i.COLOR_ATTACHMENT0,Jt,we);else Pe(_t.__webglFramebuffer,O,I,i.COLOR_ATTACHMENT0,Jt,0);A(I,We)&&M(Jt),e.unbindTexture()}O.depthBuffer&&Ie(O)}function Se(O){let I=d(O)||o,_t=O.isWebGLMultipleRenderTargets===!0?O.texture:[O.texture];for(let me=0,de=_t.length;me<de;me++){let ue=_t[me];if(A(ue,I)){let We=O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Jt=n.get(ue).__webglTexture;e.bindTexture(We,Jt),M(We),e.unbindTexture()}}}function ct(O){if(o&&O.samples>0&&Kt(O)===!1){let I=O.isWebGLMultipleRenderTargets?O.texture:[O.texture],_t=O.width,me=O.height,de=i.COLOR_BUFFER_BIT,ue=[],We=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Jt=n.get(O),we=O.isWebGLMultipleRenderTargets===!0;if(we)for(let Qe=0;Qe<I.length;Qe++)e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Qe=0;Qe<I.length;Qe++){ue.push(i.COLOR_ATTACHMENT0+Qe),O.depthBuffer&&ue.push(We);let rn=Jt.__ignoreDepthValues!==void 0?Jt.__ignoreDepthValues:!1;if(rn===!1&&(O.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),we&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Qe]),rn===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[We]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[We])),we){let pe=n.get(I[Qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,_t,me,0,0,_t,me,de,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ue)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Qe=0;Qe<I.length;Qe++){e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Qe]);let rn=n.get(I[Qe]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,rn,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}}function ye(O){return Math.min(s.maxSamples,O.samples)}function Kt(O){let I=n.get(O);return o&&O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ke(O){let I=a.render.frame;u.get(O)!==I&&(u.set(O,I),O.update())}function be(O,I){let _t=O.colorSpace,me=O.format,de=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||O.format===Pf||_t!==Rr&&_t!==Os&&(Wn.getTransfer(_t)===li?o===!1?t.has("EXT_sRGB")===!0&&me===js?(O.format=Pf,O.minFilter=ds,O.generateMipmaps=!1):I=jc.sRGBToLinear(I):(me!==js||de!==Qr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",_t)),I}this.allocateTextureUnit=$,this.resetTextureUnits=Ut,this.setTexture2D=yt,this.setTexture2DArray=zt,this.setTexture3D=$t,this.setTextureCube=St,this.rebindTextures=Be,this.setupRenderTarget=et,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Kt}function b2(i,t,e){let n=e.isWebGL2;function s(r,a=Os){let o,l=Wn.getTransfer(a);if(r===Qr)return i.UNSIGNED_BYTE;if(r===Z0)return i.UNSIGNED_SHORT_4_4_4_4;if(r===J0)return i.UNSIGNED_SHORT_5_5_5_1;if(r===iy)return i.BYTE;if(r===sy)return i.SHORT;if(r===xd)return i.UNSIGNED_SHORT;if(r===$0)return i.INT;if(r===Zr)return i.UNSIGNED_INT;if(r===Jr)return i.FLOAT;if(r===_l)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ry)return i.ALPHA;if(r===js)return i.RGBA;if(r===oy)return i.LUMINANCE;if(r===ay)return i.LUMINANCE_ALPHA;if(r===To)return i.DEPTH_COMPONENT;if(r===Aa)return i.DEPTH_STENCIL;if(r===Pf)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ly)return i.RED;if(r===j0)return i.RED_INTEGER;if(r===cy)return i.RG;if(r===K0)return i.RG_INTEGER;if(r===Q0)return i.RGBA_INTEGER;if(r===Wu||r===Xu||r===qu||r===Yu)if(l===li)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Wu)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===qu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Yu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Wu)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xu)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===qu)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Yu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===gm||r===xm||r===ym||r===_m)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===gm)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===xm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ym)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_m)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===tg)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===vm||r===Mm)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===vm)return l===li?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Mm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===bm||r===Sm||r===Em||r===wm||r===Tm||r===Am||r===Rm||r===Cm||r===Pm||r===Lm||r===Im||r===Dm||r===Um||r===Nm)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===bm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Sm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Em)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===wm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Am)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Cm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Pm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Lm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Im)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Dm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Um)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nm)return l===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$u||r===Om||r===Fm)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===$u)return l===li?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Om)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Fm)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===hy||r===Bm||r===zm||r===km)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===$u)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Bm)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===zm)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===km)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===wo?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Wf=class extends Hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Tn=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},S2={type:"move"},ml=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let _ of t.hand.values()){let d=e.getJointPose(_,n),x=this._getHandJoint(h,_);d!==null&&(x.matrix.fromArray(d.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=d.radius),x.visible=d!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],m=u.position.distanceTo(f.position),p=.02,y=.005;h.inputState.pinching&&m>p+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=p-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xf=class extends fr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,m=null,p=null,y=null,_=e.getContextAttributes(),d=null,x=null,A=[],M=[],P=new fe,C=null,T=new Hi;T.layers.enable(1),T.viewport=new Fn;let D=new Hi;D.layers.enable(2),D.viewport=new Fn;let Y=[T,D],R=new Wf;R.layers.enable(1),R.layers.enable(2);let S=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(At){let kt=A[At];return kt===void 0&&(kt=new ml,A[At]=kt),kt.getTargetRaySpace()},this.getControllerGrip=function(At){let kt=A[At];return kt===void 0&&(kt=new ml,A[At]=kt),kt.getGripSpace()},this.getHand=function(At){let kt=A[At];return kt===void 0&&(kt=new ml,A[At]=kt),kt.getHandSpace()};function pt(At){let kt=M.indexOf(At.inputSource);if(kt===-1)return;let ge=A[kt];ge!==void 0&&(ge.update(At.inputSource,At.frame,h||a),ge.dispatchEvent({type:At.type,data:At.inputSource}))}function Ut(){s.removeEventListener("select",pt),s.removeEventListener("selectstart",pt),s.removeEventListener("selectend",pt),s.removeEventListener("squeeze",pt),s.removeEventListener("squeezestart",pt),s.removeEventListener("squeezeend",pt),s.removeEventListener("end",Ut),s.removeEventListener("inputsourceschange",$);for(let At=0;At<A.length;At++){let kt=M[At];kt!==null&&(M[At]=null,A[At].disconnect(kt))}S=null,st=null,t.setRenderTarget(d),p=null,m=null,f=null,s=null,x=null,_e.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(At){r=At,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(At){o=At,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(At){h=At},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(At){if(s=At,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",pt),s.addEventListener("selectstart",pt),s.addEventListener("selectend",pt),s.addEventListener("squeeze",pt),s.addEventListener("squeezestart",pt),s.addEventListener("squeezeend",pt),s.addEventListener("end",Ut),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let kt={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Cr(p.framebufferWidth,p.framebufferHeight,{format:js,type:Qr,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let kt=null,ge=null,Re=null;_.depth&&(Re=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=_.stencil?Aa:To,ge=_.stencil?wo:Zr);let Pe={colorFormat:e.RGBA8,depthFormat:Re,scaleFactor:r};f=new XRWebGLBinding(s,e),m=f.createProjectionLayer(Pe),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),x=new Cr(m.textureWidth,m.textureHeight,{format:js,type:Qr,depthTexture:new ah(m.textureWidth,m.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0});let Xe=t.properties.get(x);Xe.__ignoreDepthValues=m.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function $(At){for(let kt=0;kt<At.removed.length;kt++){let ge=At.removed[kt],Re=M.indexOf(ge);Re>=0&&(M[Re]=null,A[Re].disconnect(ge))}for(let kt=0;kt<At.added.length;kt++){let ge=At.added[kt],Re=M.indexOf(ge);if(Re===-1){for(let Xe=0;Xe<A.length;Xe++)if(Xe>=M.length){M.push(ge),Re=Xe;break}else if(M[Xe]===null){M[Xe]=ge,Re=Xe;break}if(Re===-1)break}let Pe=A[Re];Pe&&Pe.connect(ge)}}let ot=new G,yt=new G;function zt(At,kt,ge){ot.setFromMatrixPosition(kt.matrixWorld),yt.setFromMatrixPosition(ge.matrixWorld);let Re=ot.distanceTo(yt),Pe=kt.projectionMatrix.elements,Xe=ge.projectionMatrix.elements,Je=Pe[14]/(Pe[10]-1),Ie=Pe[14]/(Pe[10]+1),Be=(Pe[9]+1)/Pe[5],et=(Pe[9]-1)/Pe[5],Se=(Pe[8]-1)/Pe[0],ct=(Xe[8]+1)/Xe[0],ye=Je*Se,Kt=Je*ct,ke=Re/(-Se+ct),be=ke*-Se;kt.matrixWorld.decompose(At.position,At.quaternion,At.scale),At.translateX(be),At.translateZ(ke),At.matrixWorld.compose(At.position,At.quaternion,At.scale),At.matrixWorldInverse.copy(At.matrixWorld).invert();let O=Je+ke,I=Ie+ke,_t=ye-be,me=Kt+(Re-be),de=Be*Ie/I*O,ue=et*Ie/I*O;At.projectionMatrix.makePerspective(_t,me,de,ue,O,I),At.projectionMatrixInverse.copy(At.projectionMatrix).invert()}function $t(At,kt){kt===null?At.matrixWorld.copy(At.matrix):At.matrixWorld.multiplyMatrices(kt.matrixWorld,At.matrix),At.matrixWorldInverse.copy(At.matrixWorld).invert()}this.updateCamera=function(At){if(s===null)return;R.near=D.near=T.near=At.near,R.far=D.far=T.far=At.far,(S!==R.near||st!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),S=R.near,st=R.far);let kt=At.parent,ge=R.cameras;$t(R,kt);for(let Re=0;Re<ge.length;Re++)$t(ge[Re],kt);ge.length===2?zt(R,T,D):R.projectionMatrix.copy(T.projectionMatrix),St(At,R,kt)};function St(At,kt,ge){ge===null?At.matrix.copy(kt.matrixWorld):(At.matrix.copy(ge.matrixWorld),At.matrix.invert(),At.matrix.multiply(kt.matrixWorld)),At.matrix.decompose(At.position,At.quaternion,At.scale),At.updateMatrixWorld(!0),At.projectionMatrix.copy(kt.projectionMatrix),At.projectionMatrixInverse.copy(kt.projectionMatrixInverse),At.isPerspectiveCamera&&(At.fov=vl*2*Math.atan(1/At.projectionMatrix.elements[5]),At.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(m===null&&p===null))return l},this.setFoveation=function(At){l=At,m!==null&&(m.fixedFoveation=At),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=At)};let Wt=null;function oe(At,kt){if(u=kt.getViewerPose(h||a),y=kt,u!==null){let ge=u.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Re=!1;ge.length!==R.cameras.length&&(R.cameras.length=0,Re=!0);for(let Pe=0;Pe<ge.length;Pe++){let Xe=ge[Pe],Je=null;if(p!==null)Je=p.getViewport(Xe);else{let Be=f.getViewSubImage(m,Xe);Je=Be.viewport,Pe===0&&(t.setRenderTargetTextures(x,Be.colorTexture,m.ignoreDepthValues?void 0:Be.depthStencilTexture),t.setRenderTarget(x))}let Ie=Y[Pe];Ie===void 0&&(Ie=new Hi,Ie.layers.enable(Pe),Ie.viewport=new Fn,Y[Pe]=Ie),Ie.matrix.fromArray(Xe.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Xe.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Je.x,Je.y,Je.width,Je.height),Pe===0&&(R.matrix.copy(Ie.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Re===!0&&R.cameras.push(Ie)}}for(let ge=0;ge<A.length;ge++){let Re=M[ge],Pe=A[ge];Re!==null&&Pe!==void 0&&Pe.update(Re,kt,h||a)}Wt&&Wt(At,kt),kt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:kt}),y=null}let _e=new og;_e.setAnimationLoop(oe),this.setAnimationLoop=function(At){Wt=At},this.dispose=function(){}}};function E2(i,t){function e(d,x){d.matrixAutoUpdate===!0&&d.updateMatrix(),x.value.copy(d.matrix)}function n(d,x){x.color.getRGB(d.fogColor.value,rg(i)),x.isFog?(d.fogNear.value=x.near,d.fogFar.value=x.far):x.isFogExp2&&(d.fogDensity.value=x.density)}function s(d,x,A,M,P){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(d,x):x.isMeshToonMaterial?(r(d,x),f(d,x)):x.isMeshPhongMaterial?(r(d,x),u(d,x)):x.isMeshStandardMaterial?(r(d,x),m(d,x),x.isMeshPhysicalMaterial&&p(d,x,P)):x.isMeshMatcapMaterial?(r(d,x),y(d,x)):x.isMeshDepthMaterial?r(d,x):x.isMeshDistanceMaterial?(r(d,x),_(d,x)):x.isMeshNormalMaterial?r(d,x):x.isLineBasicMaterial?(a(d,x),x.isLineDashedMaterial&&o(d,x)):x.isPointsMaterial?l(d,x,A,M):x.isSpriteMaterial?h(d,x):x.isShadowMaterial?(d.color.value.copy(x.color),d.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(d,x){d.opacity.value=x.opacity,x.color&&d.diffuse.value.copy(x.color),x.emissive&&d.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(d.map.value=x.map,e(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,e(x.alphaMap,d.alphaMapTransform)),x.bumpMap&&(d.bumpMap.value=x.bumpMap,e(x.bumpMap,d.bumpMapTransform),d.bumpScale.value=x.bumpScale,x.side===ps&&(d.bumpScale.value*=-1)),x.normalMap&&(d.normalMap.value=x.normalMap,e(x.normalMap,d.normalMapTransform),d.normalScale.value.copy(x.normalScale),x.side===ps&&d.normalScale.value.negate()),x.displacementMap&&(d.displacementMap.value=x.displacementMap,e(x.displacementMap,d.displacementMapTransform),d.displacementScale.value=x.displacementScale,d.displacementBias.value=x.displacementBias),x.emissiveMap&&(d.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,d.emissiveMapTransform)),x.specularMap&&(d.specularMap.value=x.specularMap,e(x.specularMap,d.specularMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest);let A=t.get(x).envMap;if(A&&(d.envMap.value=A,d.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=x.reflectivity,d.ior.value=x.ior,d.refractionRatio.value=x.refractionRatio),x.lightMap){d.lightMap.value=x.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=x.lightMapIntensity*M,e(x.lightMap,d.lightMapTransform)}x.aoMap&&(d.aoMap.value=x.aoMap,d.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,d.aoMapTransform))}function a(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,x.map&&(d.map.value=x.map,e(x.map,d.mapTransform))}function o(d,x){d.dashSize.value=x.dashSize,d.totalSize.value=x.dashSize+x.gapSize,d.scale.value=x.scale}function l(d,x,A,M){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.size.value=x.size*A,d.scale.value=M*.5,x.map&&(d.map.value=x.map,e(x.map,d.uvTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,e(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function h(d,x){d.diffuse.value.copy(x.color),d.opacity.value=x.opacity,d.rotation.value=x.rotation,x.map&&(d.map.value=x.map,e(x.map,d.mapTransform)),x.alphaMap&&(d.alphaMap.value=x.alphaMap,e(x.alphaMap,d.alphaMapTransform)),x.alphaTest>0&&(d.alphaTest.value=x.alphaTest)}function u(d,x){d.specular.value.copy(x.specular),d.shininess.value=Math.max(x.shininess,1e-4)}function f(d,x){x.gradientMap&&(d.gradientMap.value=x.gradientMap)}function m(d,x){d.metalness.value=x.metalness,x.metalnessMap&&(d.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,d.metalnessMapTransform)),d.roughness.value=x.roughness,x.roughnessMap&&(d.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,d.roughnessMapTransform)),t.get(x).envMap&&(d.envMapIntensity.value=x.envMapIntensity)}function p(d,x,A){d.ior.value=x.ior,x.sheen>0&&(d.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),d.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(d.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,d.sheenColorMapTransform)),x.sheenRoughnessMap&&(d.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,d.sheenRoughnessMapTransform))),x.clearcoat>0&&(d.clearcoat.value=x.clearcoat,d.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(d.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,d.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(d.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ps&&d.clearcoatNormalScale.value.negate())),x.iridescence>0&&(d.iridescence.value=x.iridescence,d.iridescenceIOR.value=x.iridescenceIOR,d.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(d.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,d.iridescenceMapTransform)),x.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),x.transmission>0&&(d.transmission.value=x.transmission,d.transmissionSamplerMap.value=A.texture,d.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap&&(d.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,d.transmissionMapTransform)),d.thickness.value=x.thickness,x.thicknessMap&&(d.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=x.attenuationDistance,d.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(d.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(d.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=x.specularIntensity,d.specularColor.value.copy(x.specularColor),x.specularColorMap&&(d.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,d.specularColorMapTransform)),x.specularIntensityMap&&(d.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,d.specularIntensityMapTransform))}function y(d,x){x.matcap&&(d.matcap.value=x.matcap)}function _(d,x){let A=t.get(x).light;d.referencePosition.value.setFromMatrixPosition(A.matrixWorld),d.nearDistance.value=A.shadow.camera.near,d.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w2(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(A,M){let P=M.program;n.uniformBlockBinding(A,P)}function h(A,M){let P=s[A.id];P===void 0&&(y(A),P=u(A),s[A.id]=P,A.addEventListener("dispose",d));let C=M.program;n.updateUBOMapping(A,C);let T=t.render.frame;r[A.id]!==T&&(m(A),r[A.id]=T)}function u(A){let M=f();A.__bindingPointIndex=M;let P=i.createBuffer(),C=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,P),P}function f(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let M=s[A.id],P=A.uniforms,C=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,D=P.length;T<D;T++){let Y=Array.isArray(P[T])?P[T]:[P[T]];for(let R=0,S=Y.length;R<S;R++){let st=Y[R];if(p(st,T,R,C)===!0){let pt=st.__offset,Ut=Array.isArray(st.value)?st.value:[st.value],$=0;for(let ot=0;ot<Ut.length;ot++){let yt=Ut[ot],zt=_(yt);typeof yt=="number"||typeof yt=="boolean"?(st.__data[0]=yt,i.bufferSubData(i.UNIFORM_BUFFER,pt+$,st.__data)):yt.isMatrix3?(st.__data[0]=yt.elements[0],st.__data[1]=yt.elements[1],st.__data[2]=yt.elements[2],st.__data[3]=0,st.__data[4]=yt.elements[3],st.__data[5]=yt.elements[4],st.__data[6]=yt.elements[5],st.__data[7]=0,st.__data[8]=yt.elements[6],st.__data[9]=yt.elements[7],st.__data[10]=yt.elements[8],st.__data[11]=0):(yt.toArray(st.__data,$),$+=zt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,pt,st.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,M,P,C){let T=A.value,D=M+"_"+P;if(C[D]===void 0)return typeof T=="number"||typeof T=="boolean"?C[D]=T:C[D]=T.clone(),!0;{let Y=C[D];if(typeof T=="number"||typeof T=="boolean"){if(Y!==T)return C[D]=T,!0}else if(Y.equals(T)===!1)return Y.copy(T),!0}return!1}function y(A){let M=A.uniforms,P=0,C=16;for(let D=0,Y=M.length;D<Y;D++){let R=Array.isArray(M[D])?M[D]:[M[D]];for(let S=0,st=R.length;S<st;S++){let pt=R[S],Ut=Array.isArray(pt.value)?pt.value:[pt.value];for(let $=0,ot=Ut.length;$<ot;$++){let yt=Ut[$],zt=_(yt),$t=P%C;$t!==0&&C-$t<zt.boundary&&(P+=C-$t),pt.__data=new Float32Array(zt.storage/Float32Array.BYTES_PER_ELEMENT),pt.__offset=P,P+=zt.storage}}}let T=P%C;return T>0&&(P+=C-T),A.__size=P,A.__cache={},this}function _(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function d(A){let M=A.target;M.removeEventListener("dispose",d);let P=a.indexOf(M.__bindingPointIndex);a.splice(P,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:h,dispose:x}}var Sl=class{constructor(t={}){let{canvas:e=Ny(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let m;n!==null?m=n.getContextAttributes().alpha:m=a;let p=new Uint32Array(4),y=new Int32Array(4),_=null,d=null,x=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=On,this._useLegacyLights=!1,this.toneMapping=Kr,this.toneMappingExposure=1;let M=this,P=!1,C=0,T=0,D=null,Y=-1,R=null,S=new Fn,st=new Fn,pt=null,Ut=new fn(0),$=0,ot=e.width,yt=e.height,zt=1,$t=null,St=null,Wt=new Fn(0,0,ot,yt),oe=new Fn(0,0,ot,yt),_e=!1,At=new bl,kt=!1,ge=!1,Re=null,Pe=new Un,Xe=new fe,Je=new G,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Be(){return D===null?zt:1}let et=n;function Se(z,gt){for(let Pt=0;Pt<z.length;Pt++){let Ft=z[Pt],Lt=e.getContext(Ft,gt);if(Lt!==null)return Lt}return null}try{let z={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",V,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),et===null){let gt=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&gt.shift(),et=Se(gt,z),et===null)throw Se(gt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&et instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),et.getShaderPrecisionFormat===void 0&&(et.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let ct,ye,Kt,ke,be,O,I,_t,me,de,ue,We,Jt,we,Qe,rn,pe,yn,W,le,Me,nt,ft,Qt;function ee(){ct=new WM(et),ye=new BM(et,ct,t),ct.init(ye),nt=new b2(et,ct,ye),Kt=new v2(et,ct,ye),ke=new YM(et),be=new l2,O=new M2(et,ct,Kt,be,ye,nt,ke),I=new kM(M),_t=new GM(M),me=new e_(et,ye),ft=new OM(et,ct,me,ye),de=new XM(et,me,ke,ft),ue=new jM(et,de,me,ke),W=new JM(et,ye,O),rn=new zM(be),We=new a2(M,I,_t,ct,ye,ft,rn),Jt=new E2(M,be),we=new h2,Qe=new g2(ct,ye),yn=new NM(M,I,_t,Kt,ue,m,l),pe=new _2(M,ue,ye),Qt=new w2(et,ke,ye,Kt),le=new FM(et,ct,ke,ye),Me=new qM(et,ct,ke,ye),ke.programs=We.programs,M.capabilities=ye,M.extensions=ct,M.properties=be,M.renderLists=we,M.shadowMap=pe,M.state=Kt,M.info=ke}ee();let ne=new Xf(M,et);this.xr=ne,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let z=ct.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=ct.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return zt},this.setPixelRatio=function(z){z!==void 0&&(zt=z,this.setSize(ot,yt,!1))},this.getSize=function(z){return z.set(ot,yt)},this.setSize=function(z,gt,Pt=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ot=z,yt=gt,e.width=Math.floor(z*zt),e.height=Math.floor(gt*zt),Pt===!0&&(e.style.width=z+"px",e.style.height=gt+"px"),this.setViewport(0,0,z,gt)},this.getDrawingBufferSize=function(z){return z.set(ot*zt,yt*zt).floor()},this.setDrawingBufferSize=function(z,gt,Pt){ot=z,yt=gt,zt=Pt,e.width=Math.floor(z*Pt),e.height=Math.floor(gt*Pt),this.setViewport(0,0,z,gt)},this.getCurrentViewport=function(z){return z.copy(S)},this.getViewport=function(z){return z.copy(Wt)},this.setViewport=function(z,gt,Pt,Ft){z.isVector4?Wt.set(z.x,z.y,z.z,z.w):Wt.set(z,gt,Pt,Ft),Kt.viewport(S.copy(Wt).multiplyScalar(zt).floor())},this.getScissor=function(z){return z.copy(oe)},this.setScissor=function(z,gt,Pt,Ft){z.isVector4?oe.set(z.x,z.y,z.z,z.w):oe.set(z,gt,Pt,Ft),Kt.scissor(st.copy(oe).multiplyScalar(zt).floor())},this.getScissorTest=function(){return _e},this.setScissorTest=function(z){Kt.setScissorTest(_e=z)},this.setOpaqueSort=function(z){$t=z},this.setTransparentSort=function(z){St=z},this.getClearColor=function(z){return z.copy(yn.getClearColor())},this.setClearColor=function(){yn.setClearColor.apply(yn,arguments)},this.getClearAlpha=function(){return yn.getClearAlpha()},this.setClearAlpha=function(){yn.setClearAlpha.apply(yn,arguments)},this.clear=function(z=!0,gt=!0,Pt=!0){let Ft=0;if(z){let Lt=!1;if(D!==null){let Le=D.texture.format;Lt=Le===Q0||Le===K0||Le===j0}if(Lt){let Le=D.texture.type,$e=Le===Qr||Le===Zr||Le===xd||Le===wo||Le===Z0||Le===J0,en=yn.getClearColor(),an=yn.getClearAlpha(),dn=en.r,ln=en.g,hn=en.b;$e?(p[0]=dn,p[1]=ln,p[2]=hn,p[3]=an,et.clearBufferuiv(et.COLOR,0,p)):(y[0]=dn,y[1]=ln,y[2]=hn,y[3]=an,et.clearBufferiv(et.COLOR,0,y))}else Ft|=et.COLOR_BUFFER_BIT}gt&&(Ft|=et.DEPTH_BUFFER_BIT),Pt&&(Ft|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et.clear(Ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",V,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),we.dispose(),Qe.dispose(),be.dispose(),I.dispose(),_t.dispose(),ue.dispose(),ft.dispose(),Qt.dispose(),We.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",He),ne.removeEventListener("sessionend",Ne),Re&&(Re.dispose(),Re=null),on.stop()};function ht(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let z=ke.autoReset,gt=pe.enabled,Pt=pe.autoUpdate,Ft=pe.needsUpdate,Lt=pe.type;ee(),ke.autoReset=z,pe.enabled=gt,pe.autoUpdate=Pt,pe.needsUpdate=Ft,pe.type=Lt}function Dt(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Gt(z){let gt=z.target;gt.removeEventListener("dispose",Gt),re(gt)}function re(z){ce(z),be.remove(z)}function ce(z){let gt=be.get(z).programs;gt!==void 0&&(gt.forEach(function(Pt){We.releaseProgram(Pt)}),z.isShaderMaterial&&We.releaseShaderCache(z))}this.renderBufferDirect=function(z,gt,Pt,Ft,Lt,Le){gt===null&&(gt=Ie);let $e=Lt.isMesh&&Lt.matrixWorld.determinant()<0,en=Ln(z,gt,Pt,Ft,Lt);Kt.setMaterial(Ft,$e);let an=Pt.index,dn=1;if(Ft.wireframe===!0){if(an=de.getWireframeAttribute(Pt),an===void 0)return;dn=2}let ln=Pt.drawRange,hn=Pt.attributes.position,Vn=ln.start*dn,wi=(ln.start+ln.count)*dn;Le!==null&&(Vn=Math.max(Vn,Le.start*dn),wi=Math.min(wi,(Le.start+Le.count)*dn)),an!==null?(Vn=Math.max(Vn,0),wi=Math.min(wi,an.count)):hn!=null&&(Vn=Math.max(Vn,0),wi=Math.min(wi,hn.count));let Zn=wi-Vn;if(Zn<0||Zn===1/0)return;ft.setup(Lt,Ft,en,Pt,an);let ks,Jn=le;if(an!==null&&(ks=me.get(an),Jn=Me,Jn.setIndex(ks)),Lt.isMesh)Ft.wireframe===!0?(Kt.setLineWidth(Ft.wireframeLinewidth*Be()),Jn.setMode(et.LINES)):Jn.setMode(et.TRIANGLES);else if(Lt.isLine){let pn=Ft.linewidth;pn===void 0&&(pn=1),Kt.setLineWidth(pn*Be()),Lt.isLineSegments?Jn.setMode(et.LINES):Lt.isLineLoop?Jn.setMode(et.LINE_LOOP):Jn.setMode(et.LINE_STRIP)}else Lt.isPoints?Jn.setMode(et.POINTS):Lt.isSprite&&Jn.setMode(et.TRIANGLES);if(Lt.isBatchedMesh)Jn.renderMultiDraw(Lt._multiDrawStarts,Lt._multiDrawCounts,Lt._multiDrawCount);else if(Lt.isInstancedMesh)Jn.renderInstances(Vn,Zn,Lt.count);else if(Pt.isInstancedBufferGeometry){let pn=Pt._maxInstanceCount!==void 0?Pt._maxInstanceCount:1/0,Dr=Math.min(Pt.instanceCount,pn);Jn.renderInstances(Vn,Zn,Dr)}else Jn.render(Vn,Zn)};function De(z,gt,Pt){z.transparent===!0&&z.side===mn&&z.forceSinglePass===!1?(z.side=ps,z.needsUpdate=!0,ci(z,gt,Pt),z.side=to,z.needsUpdate=!0,ci(z,gt,Pt),z.side=mn):ci(z,gt,Pt)}this.compile=function(z,gt,Pt=null){Pt===null&&(Pt=z),d=Qe.get(Pt),d.init(),A.push(d),Pt.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(gt.layers)&&(d.pushLight(Lt),Lt.castShadow&&d.pushShadow(Lt))}),z!==Pt&&z.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(gt.layers)&&(d.pushLight(Lt),Lt.castShadow&&d.pushShadow(Lt))}),d.setupLights(M._useLegacyLights);let Ft=new Set;return z.traverse(function(Lt){let Le=Lt.material;if(Le)if(Array.isArray(Le))for(let $e=0;$e<Le.length;$e++){let en=Le[$e];De(en,Pt,Lt),Ft.add(en)}else De(Le,Pt,Lt),Ft.add(Le)}),A.pop(),d=null,Ft},this.compileAsync=function(z,gt,Pt=null){let Ft=this.compile(z,gt,Pt);return new Promise(Lt=>{function Le(){if(Ft.forEach(function($e){be.get($e).currentProgram.isReady()&&Ft.delete($e)}),Ft.size===0){Lt(z);return}setTimeout(Le,10)}ct.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let te=null;function Ue(z){te&&te(z)}function He(){on.stop()}function Ne(){on.start()}let on=new og;on.setAnimationLoop(Ue),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(z){te=z,ne.setAnimationLoop(z),z===null?on.stop():on.start()},ne.addEventListener("sessionstart",He),ne.addEventListener("sessionend",Ne),this.render=function(z,gt){if(gt!==void 0&&gt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),gt.parent===null&&gt.matrixWorldAutoUpdate===!0&&gt.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(gt),gt=ne.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,gt,D),d=Qe.get(z,A.length),d.init(),A.push(d),Pe.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),At.setFromProjectionMatrix(Pe),ge=this.localClippingEnabled,kt=rn.init(this.clippingPlanes,ge),_=we.get(z,x.length),_.init(),x.push(_),un(z,gt,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort($t,St),this.info.render.frame++,kt===!0&&rn.beginShadows();let Pt=d.state.shadowsArray;if(pe.render(Pt,z,gt),kt===!0&&rn.endShadows(),this.info.autoReset===!0&&this.info.reset(),yn.render(_,z),d.setupLights(M._useLegacyLights),gt.isArrayCamera){let Ft=gt.cameras;for(let Lt=0,Le=Ft.length;Lt<Le;Lt++){let $e=Ft[Lt];gn(_,z,$e,$e.viewport)}}else gn(_,z,gt);D!==null&&(O.updateMultisampleRenderTarget(D),O.updateRenderTargetMipmap(D)),z.isScene===!0&&z.onAfterRender(M,z,gt),ft.resetDefaultState(),Y=-1,R=null,A.pop(),A.length>0?d=A[A.length-1]:d=null,x.pop(),x.length>0?_=x[x.length-1]:_=null};function un(z,gt,Pt,Ft){if(z.visible===!1)return;if(z.layers.test(gt.layers)){if(z.isGroup)Pt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(gt);else if(z.isLight)d.pushLight(z),z.castShadow&&d.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||At.intersectsSprite(z)){Ft&&Je.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Pe);let $e=ue.update(z),en=z.material;en.visible&&_.push(z,$e,en,Pt,Je.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||At.intersectsObject(z))){let $e=ue.update(z),en=z.material;if(Ft&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Je.copy(z.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Je.copy($e.boundingSphere.center)),Je.applyMatrix4(z.matrixWorld).applyMatrix4(Pe)),Array.isArray(en)){let an=$e.groups;for(let dn=0,ln=an.length;dn<ln;dn++){let hn=an[dn],Vn=en[hn.materialIndex];Vn&&Vn.visible&&_.push(z,$e,Vn,Pt,Je.z,hn)}}else en.visible&&_.push(z,$e,en,Pt,Je.z,null)}}let Le=z.children;for(let $e=0,en=Le.length;$e<en;$e++)un(Le[$e],gt,Pt,Ft)}function gn(z,gt,Pt,Ft){let Lt=z.opaque,Le=z.transmissive,$e=z.transparent;d.setupLightsView(Pt),kt===!0&&rn.setGlobalState(M.clippingPlanes,Pt),Le.length>0&&Pn(Lt,Le,gt,Pt),Ft&&Kt.viewport(S.copy(Ft)),Lt.length>0&&Rn(Lt,gt,Pt),Le.length>0&&Rn(Le,gt,Pt),$e.length>0&&Rn($e,gt,Pt),Kt.buffers.depth.setTest(!0),Kt.buffers.depth.setMask(!0),Kt.buffers.color.setMask(!0),Kt.setPolygonOffset(!1)}function Pn(z,gt,Pt,Ft){if((Pt.isScene===!0?Pt.overrideMaterial:null)!==null)return;let Le=ye.isWebGL2;Re===null&&(Re=new Cr(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")?_l:Qr,minFilter:yl,samples:Le?4:0})),M.getDrawingBufferSize(Xe),Le?Re.setSize(Xe.x,Xe.y):Re.setSize(Zc(Xe.x),Zc(Xe.y));let $e=M.getRenderTarget();M.setRenderTarget(Re),M.getClearColor(Ut),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear();let en=M.toneMapping;M.toneMapping=Kr,Rn(z,Pt,Ft),O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re);let an=!1;for(let dn=0,ln=gt.length;dn<ln;dn++){let hn=gt[dn],Vn=hn.object,wi=hn.geometry,Zn=hn.material,ks=hn.group;if(Zn.side===mn&&Vn.layers.test(Ft.layers)){let Jn=Zn.side;Zn.side=ps,Zn.needsUpdate=!0,Bn(Vn,Pt,Ft,wi,Zn,ks),Zn.side=Jn,Zn.needsUpdate=!0,an=!0}}an===!0&&(O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re)),M.setRenderTarget($e),M.setClearColor(Ut,$),M.toneMapping=en}function Rn(z,gt,Pt){let Ft=gt.isScene===!0?gt.overrideMaterial:null;for(let Lt=0,Le=z.length;Lt<Le;Lt++){let $e=z[Lt],en=$e.object,an=$e.geometry,dn=Ft===null?$e.material:Ft,ln=$e.group;en.layers.test(Pt.layers)&&Bn(en,gt,Pt,an,dn,ln)}}function Bn(z,gt,Pt,Ft,Lt,Le){z.onBeforeRender(M,gt,Pt,Ft,Lt,Le),z.modelViewMatrix.multiplyMatrices(Pt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Lt.onBeforeRender(M,gt,Pt,Ft,z,Le),Lt.transparent===!0&&Lt.side===mn&&Lt.forceSinglePass===!1?(Lt.side=ps,Lt.needsUpdate=!0,M.renderBufferDirect(Pt,gt,Ft,Lt,z,Le),Lt.side=to,Lt.needsUpdate=!0,M.renderBufferDirect(Pt,gt,Ft,Lt,z,Le),Lt.side=mn):M.renderBufferDirect(Pt,gt,Ft,Lt,z,Le),z.onAfterRender(M,gt,Pt,Ft,Lt,Le)}function ci(z,gt,Pt){gt.isScene!==!0&&(gt=Ie);let Ft=be.get(z),Lt=d.state.lights,Le=d.state.shadowsArray,$e=Lt.state.version,en=We.getParameters(z,Lt.state,Le,gt,Pt),an=We.getProgramCacheKey(en),dn=Ft.programs;Ft.environment=z.isMeshStandardMaterial?gt.environment:null,Ft.fog=gt.fog,Ft.envMap=(z.isMeshStandardMaterial?_t:I).get(z.envMap||Ft.environment),dn===void 0&&(z.addEventListener("dispose",Gt),dn=new Map,Ft.programs=dn);let ln=dn.get(an);if(ln!==void 0){if(Ft.currentProgram===ln&&Ft.lightsStateVersion===$e)return cs(z,en),ln}else en.uniforms=We.getUniforms(z),z.onBuild(Pt,en,M),z.onBeforeCompile(en,M),ln=We.acquireProgram(en,an),dn.set(an,ln),Ft.uniforms=en.uniforms;let hn=Ft.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(hn.clippingPlanes=rn.uniform),cs(z,en),Ft.needsLights=zs(z),Ft.lightsStateVersion=$e,Ft.needsLights&&(hn.ambientLightColor.value=Lt.state.ambient,hn.lightProbe.value=Lt.state.probe,hn.directionalLights.value=Lt.state.directional,hn.directionalLightShadows.value=Lt.state.directionalShadow,hn.spotLights.value=Lt.state.spot,hn.spotLightShadows.value=Lt.state.spotShadow,hn.rectAreaLights.value=Lt.state.rectArea,hn.ltc_1.value=Lt.state.rectAreaLTC1,hn.ltc_2.value=Lt.state.rectAreaLTC2,hn.pointLights.value=Lt.state.point,hn.pointLightShadows.value=Lt.state.pointShadow,hn.hemisphereLights.value=Lt.state.hemi,hn.directionalShadowMap.value=Lt.state.directionalShadowMap,hn.directionalShadowMatrix.value=Lt.state.directionalShadowMatrix,hn.spotShadowMap.value=Lt.state.spotShadowMap,hn.spotLightMatrix.value=Lt.state.spotLightMatrix,hn.spotLightMap.value=Lt.state.spotLightMap,hn.pointShadowMap.value=Lt.state.pointShadowMap,hn.pointShadowMatrix.value=Lt.state.pointShadowMatrix),Ft.currentProgram=ln,Ft.uniformsList=null,ln}function Bs(z){if(z.uniformsList===null){let gt=z.currentProgram.getUniforms();z.uniformsList=Ea.seqWithValue(gt.seq,z.uniforms)}return z.uniformsList}function cs(z,gt){let Pt=be.get(z);Pt.outputColorSpace=gt.outputColorSpace,Pt.batching=gt.batching,Pt.instancing=gt.instancing,Pt.instancingColor=gt.instancingColor,Pt.skinning=gt.skinning,Pt.morphTargets=gt.morphTargets,Pt.morphNormals=gt.morphNormals,Pt.morphColors=gt.morphColors,Pt.morphTargetsCount=gt.morphTargetsCount,Pt.numClippingPlanes=gt.numClippingPlanes,Pt.numIntersection=gt.numClipIntersection,Pt.vertexAlphas=gt.vertexAlphas,Pt.vertexTangents=gt.vertexTangents,Pt.toneMapping=gt.toneMapping}function Ln(z,gt,Pt,Ft,Lt){gt.isScene!==!0&&(gt=Ie),O.resetTextureUnits();let Le=gt.fog,$e=Ft.isMeshStandardMaterial?gt.environment:null,en=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Rr,an=(Ft.isMeshStandardMaterial?_t:I).get(Ft.envMap||$e),dn=Ft.vertexColors===!0&&!!Pt.attributes.color&&Pt.attributes.color.itemSize===4,ln=!!Pt.attributes.tangent&&(!!Ft.normalMap||Ft.anisotropy>0),hn=!!Pt.morphAttributes.position,Vn=!!Pt.morphAttributes.normal,wi=!!Pt.morphAttributes.color,Zn=Kr;Ft.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Zn=M.toneMapping);let ks=Pt.morphAttributes.position||Pt.morphAttributes.normal||Pt.morphAttributes.color,Jn=ks!==void 0?ks.length:0,pn=be.get(Ft),Dr=d.state.lights;if(kt===!0&&(ge===!0||z!==R)){let Di=z===R&&Ft.id===Y;rn.setState(Ft,z,Di)}let zn=!1;Ft.version===pn.__version?(pn.needsLights&&pn.lightsStateVersion!==Dr.state.version||pn.outputColorSpace!==en||Lt.isBatchedMesh&&pn.batching===!1||!Lt.isBatchedMesh&&pn.batching===!0||Lt.isInstancedMesh&&pn.instancing===!1||!Lt.isInstancedMesh&&pn.instancing===!0||Lt.isSkinnedMesh&&pn.skinning===!1||!Lt.isSkinnedMesh&&pn.skinning===!0||Lt.isInstancedMesh&&pn.instancingColor===!0&&Lt.instanceColor===null||Lt.isInstancedMesh&&pn.instancingColor===!1&&Lt.instanceColor!==null||pn.envMap!==an||Ft.fog===!0&&pn.fog!==Le||pn.numClippingPlanes!==void 0&&(pn.numClippingPlanes!==rn.numPlanes||pn.numIntersection!==rn.numIntersection)||pn.vertexAlphas!==dn||pn.vertexTangents!==ln||pn.morphTargets!==hn||pn.morphNormals!==Vn||pn.morphColors!==wi||pn.toneMapping!==Zn||ye.isWebGL2===!0&&pn.morphTargetsCount!==Jn)&&(zn=!0):(zn=!0,pn.__version=Ft.version);let Hs=pn.currentProgram;zn===!0&&(Hs=ci(Ft,gt,Lt));let Ur=!1,ao=!1,Ba=!1,Ti=Hs.getUniforms(),Ii=pn.uniforms;if(Kt.useProgram(Hs.program)&&(Ur=!0,ao=!0,Ba=!0),Ft.id!==Y&&(Y=Ft.id,ao=!0),Ur||R!==z){Ti.setValue(et,"projectionMatrix",z.projectionMatrix),Ti.setValue(et,"viewMatrix",z.matrixWorldInverse);let Di=Ti.map.cameraPosition;Di!==void 0&&Di.setValue(et,Je.setFromMatrixPosition(z.matrixWorld)),ye.logarithmicDepthBuffer&&Ti.setValue(et,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(Ft.isMeshPhongMaterial||Ft.isMeshToonMaterial||Ft.isMeshLambertMaterial||Ft.isMeshBasicMaterial||Ft.isMeshStandardMaterial||Ft.isShaderMaterial)&&Ti.setValue(et,"isOrthographic",z.isOrthographicCamera===!0),R!==z&&(R=z,ao=!0,Ba=!0)}if(Lt.isSkinnedMesh){Ti.setOptional(et,Lt,"bindMatrix"),Ti.setOptional(et,Lt,"bindMatrixInverse");let Di=Lt.skeleton;Di&&(ye.floatVertexTextures?(Di.boneTexture===null&&Di.computeBoneTexture(),Ti.setValue(et,"boneTexture",Di.boneTexture,O)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Lt.isBatchedMesh&&(Ti.setOptional(et,Lt,"batchingTexture"),Ti.setValue(et,"batchingTexture",Lt._matricesTexture,O));let hs=Pt.morphAttributes;if((hs.position!==void 0||hs.normal!==void 0||hs.color!==void 0&&ye.isWebGL2===!0)&&W.update(Lt,Pt,Hs),(ao||pn.receiveShadow!==Lt.receiveShadow)&&(pn.receiveShadow=Lt.receiveShadow,Ti.setValue(et,"receiveShadow",Lt.receiveShadow)),Ft.isMeshGouraudMaterial&&Ft.envMap!==null&&(Ii.envMap.value=an,Ii.flipEnvMap.value=an.isCubeTexture&&an.isRenderTargetTexture===!1?-1:1),ao&&(Ti.setValue(et,"toneMappingExposure",M.toneMappingExposure),pn.needsLights&&_n(Ii,Ba),Le&&Ft.fog===!0&&Jt.refreshFogUniforms(Ii,Le),Jt.refreshMaterialUniforms(Ii,Ft,zt,yt,Re),Ea.upload(et,Bs(pn),Ii,O)),Ft.isShaderMaterial&&Ft.uniformsNeedUpdate===!0&&(Ea.upload(et,Bs(pn),Ii,O),Ft.uniformsNeedUpdate=!1),Ft.isSpriteMaterial&&Ti.setValue(et,"center",Lt.center),Ti.setValue(et,"modelViewMatrix",Lt.modelViewMatrix),Ti.setValue(et,"normalMatrix",Lt.normalMatrix),Ti.setValue(et,"modelMatrix",Lt.matrixWorld),Ft.isShaderMaterial||Ft.isRawShaderMaterial){let Di=Ft.uniformsGroups;for(let xn=0,Vs=Di.length;xn<Vs;xn++)if(ye.isWebGL2){let jn=Di[xn];Qt.update(jn,Hs),Qt.bind(jn,Hs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Hs}function _n(z,gt){z.ambientLightColor.needsUpdate=gt,z.lightProbe.needsUpdate=gt,z.directionalLights.needsUpdate=gt,z.directionalLightShadows.needsUpdate=gt,z.pointLights.needsUpdate=gt,z.pointLightShadows.needsUpdate=gt,z.spotLights.needsUpdate=gt,z.spotLightShadows.needsUpdate=gt,z.rectAreaLights.needsUpdate=gt,z.hemisphereLights.needsUpdate=gt}function zs(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(z,gt,Pt){be.get(z.texture).__webglTexture=gt,be.get(z.depthTexture).__webglTexture=Pt;let Ft=be.get(z);Ft.__hasExternalTextures=!0,Ft.__hasExternalTextures&&(Ft.__autoAllocateDepthBuffer=Pt===void 0,Ft.__autoAllocateDepthBuffer||ct.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ft.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(z,gt){let Pt=be.get(z);Pt.__webglFramebuffer=gt,Pt.__useDefaultFramebuffer=gt===void 0},this.setRenderTarget=function(z,gt=0,Pt=0){D=z,C=gt,T=Pt;let Ft=!0,Lt=null,Le=!1,$e=!1;if(z){let an=be.get(z);an.__useDefaultFramebuffer!==void 0?(Kt.bindFramebuffer(et.FRAMEBUFFER,null),Ft=!1):an.__webglFramebuffer===void 0?O.setupRenderTarget(z):an.__hasExternalTextures&&O.rebindTextures(z,be.get(z.texture).__webglTexture,be.get(z.depthTexture).__webglTexture);let dn=z.texture;(dn.isData3DTexture||dn.isDataArrayTexture||dn.isCompressedArrayTexture)&&($e=!0);let ln=be.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(ln[gt])?Lt=ln[gt][Pt]:Lt=ln[gt],Le=!0):ye.isWebGL2&&z.samples>0&&O.useMultisampledRTT(z)===!1?Lt=be.get(z).__webglMultisampledFramebuffer:Array.isArray(ln)?Lt=ln[Pt]:Lt=ln,S.copy(z.viewport),st.copy(z.scissor),pt=z.scissorTest}else S.copy(Wt).multiplyScalar(zt).floor(),st.copy(oe).multiplyScalar(zt).floor(),pt=_e;if(Kt.bindFramebuffer(et.FRAMEBUFFER,Lt)&&ye.drawBuffers&&Ft&&Kt.drawBuffers(z,Lt),Kt.viewport(S),Kt.scissor(st),Kt.setScissorTest(pt),Le){let an=be.get(z.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+gt,an.__webglTexture,Pt)}else if($e){let an=be.get(z.texture),dn=gt||0;et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,an.__webglTexture,Pt||0,dn)}Y=-1},this.readRenderTargetPixels=function(z,gt,Pt,Ft,Lt,Le,$e){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let en=be.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&$e!==void 0&&(en=en[$e]),en){Kt.bindFramebuffer(et.FRAMEBUFFER,en);try{let an=z.texture,dn=an.format,ln=an.type;if(dn!==js&&nt.convert(dn)!==et.getParameter(et.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let hn=ln===_l&&(ct.has("EXT_color_buffer_half_float")||ye.isWebGL2&&ct.has("EXT_color_buffer_float"));if(ln!==Qr&&nt.convert(ln)!==et.getParameter(et.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ln===Jr&&(ye.isWebGL2||ct.has("OES_texture_float")||ct.has("WEBGL_color_buffer_float")))&&!hn){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}gt>=0&&gt<=z.width-Ft&&Pt>=0&&Pt<=z.height-Lt&&et.readPixels(gt,Pt,Ft,Lt,nt.convert(dn),nt.convert(ln),Le)}finally{let an=D!==null?be.get(D).__webglFramebuffer:null;Kt.bindFramebuffer(et.FRAMEBUFFER,an)}}},this.copyFramebufferToTexture=function(z,gt,Pt=0){let Ft=Math.pow(2,-Pt),Lt=Math.floor(gt.image.width*Ft),Le=Math.floor(gt.image.height*Ft);O.setTexture2D(gt,0),et.copyTexSubImage2D(et.TEXTURE_2D,Pt,0,0,z.x,z.y,Lt,Le),Kt.unbindTexture()},this.copyTextureToTexture=function(z,gt,Pt,Ft=0){let Lt=gt.image.width,Le=gt.image.height,$e=nt.convert(Pt.format),en=nt.convert(Pt.type);O.setTexture2D(Pt,0),et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,Pt.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Pt.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,Pt.unpackAlignment),gt.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Ft,z.x,z.y,Lt,Le,$e,en,gt.image.data):gt.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Ft,z.x,z.y,gt.mipmaps[0].width,gt.mipmaps[0].height,$e,gt.mipmaps[0].data):et.texSubImage2D(et.TEXTURE_2D,Ft,z.x,z.y,$e,en,gt.image),Ft===0&&Pt.generateMipmaps&&et.generateMipmap(et.TEXTURE_2D),Kt.unbindTexture()},this.copyTextureToTexture3D=function(z,gt,Pt,Ft,Lt=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Le=z.max.x-z.min.x+1,$e=z.max.y-z.min.y+1,en=z.max.z-z.min.z+1,an=nt.convert(Ft.format),dn=nt.convert(Ft.type),ln;if(Ft.isData3DTexture)O.setTexture3D(Ft,0),ln=et.TEXTURE_3D;else if(Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)O.setTexture2DArray(Ft,0),ln=et.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,Ft.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ft.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,Ft.unpackAlignment);let hn=et.getParameter(et.UNPACK_ROW_LENGTH),Vn=et.getParameter(et.UNPACK_IMAGE_HEIGHT),wi=et.getParameter(et.UNPACK_SKIP_PIXELS),Zn=et.getParameter(et.UNPACK_SKIP_ROWS),ks=et.getParameter(et.UNPACK_SKIP_IMAGES),Jn=Pt.isCompressedTexture?Pt.mipmaps[Lt]:Pt.image;et.pixelStorei(et.UNPACK_ROW_LENGTH,Jn.width),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Jn.height),et.pixelStorei(et.UNPACK_SKIP_PIXELS,z.min.x),et.pixelStorei(et.UNPACK_SKIP_ROWS,z.min.y),et.pixelStorei(et.UNPACK_SKIP_IMAGES,z.min.z),Pt.isDataTexture||Pt.isData3DTexture?et.texSubImage3D(ln,Lt,gt.x,gt.y,gt.z,Le,$e,en,an,dn,Jn.data):Pt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),et.compressedTexSubImage3D(ln,Lt,gt.x,gt.y,gt.z,Le,$e,en,an,Jn.data)):et.texSubImage3D(ln,Lt,gt.x,gt.y,gt.z,Le,$e,en,an,dn,Jn),et.pixelStorei(et.UNPACK_ROW_LENGTH,hn),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Vn),et.pixelStorei(et.UNPACK_SKIP_PIXELS,wi),et.pixelStorei(et.UNPACK_SKIP_ROWS,Zn),et.pixelStorei(et.UNPACK_SKIP_IMAGES,ks),Lt===0&&Ft.generateMipmaps&&et.generateMipmap(ln),Kt.unbindTexture()},this.initTexture=function(z){z.isCubeTexture?O.setTextureCube(z,0):z.isData3DTexture?O.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?O.setTexture2DArray(z,0):O.setTexture2D(z,0),Kt.unbindTexture()},this.resetState=function(){C=0,T=0,D=null,Kt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===yd?"display-p3":"srgb",e.unpackColorSpace=Wn.workingColorSpace===Nh?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===On?Ao:eg}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ao?On:Rr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},qf=class extends Sl{};qf.prototype.isWebGL1Renderer=!0;var lh=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new fn(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ch=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},hh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ur()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ur()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ur()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rs=new G,tr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyMatrix4(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.applyNormalMatrix(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)rs.fromBufferAttribute(this,e),rs.transformDirection(t),this.setXYZ(e,rs.x,rs.y,rs.z);return this}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var uh=class extends ws{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Ai,u=Ai,f,m){super(null,a,o,l,h,u,s,r,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var El=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xa=new Un,P0=new Un,Nc=[],L0=new Qi,T2=new Un,hl=new Ze,ul=new gs,Pr=class extends Ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new El(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,T2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xa),L0.copy(t.boundingBox).applyMatrix4(xa),this.boundingBox.union(L0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xa),ul.copy(t.boundingSphere).applyMatrix4(xa),this.boundingSphere.union(ul)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(hl.geometry=this.geometry,hl.material=this.material,hl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ul.copy(this.boundingSphere),ul.applyMatrix4(n),t.ray.intersectsSphere(ul)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xa),P0.multiplyMatrices(n,xa),hl.matrixWorld=P0,hl.raycast(t,Nc);for(let a=0,o=Nc.length;a<o;a++){let l=Nc[a];l.instanceId=r,l.object=this,e.push(l)}Nc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new El(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var no=class extends dr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},I0=new G,D0=new G,U0=new Un,_f=new Ro,Oc=new gs,Yf=class extends xi{constructor(t=new An,e=new no){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)I0.fromBufferAttribute(e,s-1),D0.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=I0.distanceTo(D0);t.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,t.ray.intersectsSphere(Oc)===!1)return;U0.copy(s).invert(),_f.copy(t.ray).applyMatrix4(U0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=new G,u=new G,f=new G,m=new G,p=this.isLineSegments?2:1,y=n.index,d=n.attributes.position;if(y!==null){let x=Math.max(0,a.start),A=Math.min(y.count,a.start+a.count);for(let M=x,P=A-1;M<P;M+=p){let C=y.getX(M),T=y.getX(M+1);if(h.fromBufferAttribute(d,C),u.fromBufferAttribute(d,T),_f.distanceSqToSegment(h,u,m,f)>l)continue;m.applyMatrix4(this.matrixWorld);let Y=t.ray.origin.distanceTo(m);Y<t.near||Y>t.far||e.push({distance:Y,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let x=Math.max(0,a.start),A=Math.min(d.count,a.start+a.count);for(let M=x,P=A-1;M<P;M+=p){if(h.fromBufferAttribute(d,M),u.fromBufferAttribute(d,M+1),_f.distanceSqToSegment(h,u,m,f)>l)continue;m.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(m);T<t.near||T>t.far||e.push({distance:T,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},N0=new G,O0=new G,Co=class extends Yf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)N0.fromBufferAttribute(e,s),O0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+N0.distanceTo(O0);t.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var es=class extends ws{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],m=n[s+1]-u,p=(a-u)/m;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new fe:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,s=[],r=[],a=[],o=new G,l=new Un;for(let p=0;p<=t;p++){let y=p/t;s[p]=this.getTangentAt(y,new G)}r[0]=new G,a[0]=new G;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),m<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Ri(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,y))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ri(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let y=1;y<=t;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],p*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wl=class extends Fs{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let n=e||new fe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,p=h-this.aY;l=m*u-p*f+this.aX,h=m*f+p*u+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$f=class extends wl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Md(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,u,f){let m=(a-r)/h-(o-r)/(h+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+f)+(l-o)/f;m*=u,p*=u,s(a,o,m,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Fc=new G,vf=new Md,Mf=new Md,bf=new Md,Po=class extends Fs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Fc.subVectors(s[0],s[1]).add(s[0]),h=Fc);let f=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,y=Math.pow(h.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(m),p),d=Math.pow(m.distanceToSquared(u),p);_<1e-4&&(_=1),y<1e-4&&(y=_),d<1e-4&&(d=_),vf.initNonuniformCatmullRom(h.x,f.x,m.x,u.x,y,_,d),Mf.initNonuniformCatmullRom(h.y,f.y,m.y,u.y,y,_,d),bf.initNonuniformCatmullRom(h.z,f.z,m.z,u.z,y,_,d)}else this.curveType==="catmullrom"&&(vf.initCatmullRom(h.x,f.x,m.x,u.x,this.tension),Mf.initCatmullRom(h.y,f.y,m.y,u.y,this.tension),bf.initCatmullRom(h.z,f.z,m.z,u.z,this.tension));return n.set(vf.calc(l),Mf.calc(l),bf.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function F0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function A2(i,t){let e=1-i;return e*e*t}function R2(i,t){return 2*(1-i)*i*t}function C2(i,t){return i*i*t}function gl(i,t,e,n){return A2(i,t)+R2(i,e)+C2(i,n)}function P2(i,t){let e=1-i;return e*e*e*t}function L2(i,t){let e=1-i;return 3*e*e*i*t}function I2(i,t){return 3*(1-i)*i*i*t}function D2(i,t){return i*i*i*t}function xl(i,t,e,n,s){return P2(i,t)+L2(i,e)+I2(i,n)+D2(i,s)}var fh=class extends Fs{constructor(t=new fe,e=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new fe){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xl(t,s.x,r.x,a.x,o.x),xl(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zf=class extends Fs{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xl(t,s.x,r.x,a.x,o.x),xl(t,s.y,r.y,a.y,o.y),xl(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dh=class extends Fs{constructor(t=new fe,e=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new fe){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new fe){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jf=class extends Fs{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ph=class extends Fs{constructor(t=new fe,e=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new fe){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gl(t,s.x,r.x,a.x),gl(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mh=class extends Fs{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(gl(t,s.x,r.x,a.x),gl(t,s.y,r.y,a.y),gl(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gh=class extends Fs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new fe){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(F0(o,l.x,h.x,u.x,f.x),F0(o,l.y,h.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new fe().fromArray(s))}return this}},xh=Object.freeze({__proto__:null,ArcCurve:$f,CatmullRomCurve3:Po,CubicBezierCurve:fh,CubicBezierCurve3:Zf,EllipseCurve:wl,LineCurve:dh,LineCurve3:Jf,QuadraticBezierCurve:ph,QuadraticBezierCurve3:mh,SplineCurve:gh}),jf=class extends Fs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let u=l[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xh[s.type]().fromJSON(s))}return this}},yh=class extends jf{constructor(t){super(),this.type="Path",this.currentPoint=new fe,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new dh(this.currentPoint.clone(),new fe(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ph(this.currentPoint.clone(),new fe(t,e),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new fh(this.currentPoint.clone(),new fe(t,e),new fe(n,s),new fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new gh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let h=new wl(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var _h=class i extends An{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new G,u=new fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,m=3;f<=e;f++,m+=3){let p=n+f/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[m]/t+1)/2,u.y=(a[m+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vi=class i extends An{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],m=[],p=[],y=0,_=[],d=n/2,x=0;A(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(p,2));function A(){let P=new G,C=new G,T=0,D=(e-t)/n;for(let Y=0;Y<=r;Y++){let R=[],S=Y/r,st=S*(e-t)+t;for(let pt=0;pt<=s;pt++){let Ut=pt/s,$=Ut*l+o,ot=Math.sin($),yt=Math.cos($);C.x=st*ot,C.y=-S*n+d,C.z=st*yt,f.push(C.x,C.y,C.z),P.set(ot,D,yt).normalize(),m.push(P.x,P.y,P.z),p.push(Ut,1-S),R.push(y++)}_.push(R)}for(let Y=0;Y<s;Y++)for(let R=0;R<r;R++){let S=_[R][Y],st=_[R+1][Y],pt=_[R+1][Y+1],Ut=_[R][Y+1];u.push(S,st,Ut),u.push(st,pt,Ut),T+=6}h.addGroup(x,T,0),x+=T}function M(P){let C=y,T=new fe,D=new G,Y=0,R=P===!0?t:e,S=P===!0?1:-1;for(let pt=1;pt<=s;pt++)f.push(0,d*S,0),m.push(0,S,0),p.push(.5,.5),y++;let st=y;for(let pt=0;pt<=s;pt++){let $=pt/s*l+o,ot=Math.cos($),yt=Math.sin($);D.x=R*yt,D.y=d*S,D.z=R*ot,f.push(D.x,D.y,D.z),m.push(0,S,0),T.x=ot*.5+.5,T.y=yt*.5*S+.5,p.push(T.x,T.y),y++}for(let pt=0;pt<s;pt++){let Ut=C+pt,$=st+pt;P===!0?u.push($,$+1,Ut):u.push($+1,$,Ut),Y+=3}h.addGroup(x,Y,P===!0?1:2),x+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class i extends Vi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kf=class i extends An{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(A){let M=new G,P=new G,C=new G;for(let T=0;T<e.length;T+=3)p(e[T+0],M),p(e[T+1],P),p(e[T+2],C),l(M,P,C,A)}function l(A,M,P,C){let T=C+1,D=[];for(let Y=0;Y<=T;Y++){D[Y]=[];let R=A.clone().lerp(P,Y/T),S=M.clone().lerp(P,Y/T),st=T-Y;for(let pt=0;pt<=st;pt++)pt===0&&Y===T?D[Y][pt]=R:D[Y][pt]=R.clone().lerp(S,pt/st)}for(let Y=0;Y<T;Y++)for(let R=0;R<2*(T-Y)-1;R++){let S=Math.floor(R/2);R%2===0?(m(D[Y][S+1]),m(D[Y+1][S]),m(D[Y][S])):(m(D[Y][S+1]),m(D[Y+1][S+1]),m(D[Y+1][S]))}}function h(A){let M=new G;for(let P=0;P<r.length;P+=3)M.x=r[P+0],M.y=r[P+1],M.z=r[P+2],M.normalize().multiplyScalar(A),r[P+0]=M.x,r[P+1]=M.y,r[P+2]=M.z}function u(){let A=new G;for(let M=0;M<r.length;M+=3){A.x=r[M+0],A.y=r[M+1],A.z=r[M+2];let P=d(A)/2/Math.PI+.5,C=x(A)/Math.PI+.5;a.push(P,1-C)}y(),f()}function f(){for(let A=0;A<a.length;A+=6){let M=a[A+0],P=a[A+2],C=a[A+4],T=Math.max(M,P,C),D=Math.min(M,P,C);T>.9&&D<.1&&(M<.2&&(a[A+0]+=1),P<.2&&(a[A+2]+=1),C<.2&&(a[A+4]+=1))}}function m(A){r.push(A.x,A.y,A.z)}function p(A,M){let P=A*3;M.x=t[P+0],M.y=t[P+1],M.z=t[P+2]}function y(){let A=new G,M=new G,P=new G,C=new G,T=new fe,D=new fe,Y=new fe;for(let R=0,S=0;R<r.length;R+=9,S+=6){A.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),P.set(r[R+6],r[R+7],r[R+8]),T.set(a[S+0],a[S+1]),D.set(a[S+2],a[S+3]),Y.set(a[S+4],a[S+5]),C.copy(A).add(M).add(P).divideScalar(3);let st=d(C);_(T,S+0,A,st),_(D,S+2,M,st),_(Y,S+4,P,st)}}function _(A,M,P,C){C<0&&A.x===1&&(a[M]=A.x-1),P.x===0&&P.z===0&&(a[M]=C/2/Math.PI+.5)}function d(A){return Math.atan2(A.z,-A.x)}function x(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Lr=class extends yh{constructor(t){super(t),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new yh().fromJSON(s))}return this}},U2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=fg(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h,u,f,m,p;if(n&&(r=z2(i,t,r,e)),i.length>80*e){o=h=i[0],l=u=i[1];for(let y=e;y<s;y+=e)f=i[y],m=i[y+1],f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m);p=Math.max(h-o,u-l),p=p!==0?32767/p:0}return Tl(r,a,e,o,l,p,0),a}};function fg(i,t,e,n,s){let r,a;if(s===J2(i,t,e,n)>0)for(r=t;r<e;r+=n)a=B0(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=B0(r,i[r],i[r+1],a);return a&&zh(a,a.next)&&(Rl(a),a=a.next),a}function Lo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zh(e,e.next)||gi(e.prev,e,e.next)===0)){if(Rl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Tl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&W2(i,n,s,r);let o=i,l,h;for(;i.prev!==i.next;){if(l=i.prev,h=i.next,r?O2(i,n,s,r):N2(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Rl(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=F2(Lo(i),t,e),Tl(i,t,e,n,s,r,2)):a===2&&B2(i,t,e,n,s,r):Tl(Lo(i),t,e,n,s,r,1);break}}}function N2(i){let t=i.prev,e=i,n=i.next;if(gi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,h=n.y,u=s<r?s<a?s:a:r<a?r:a,f=o<l?o<h?o:h:l<h?l:h,m=s>r?s>a?s:a:r>a?r:a,p=o>l?o>h?o:h:l>h?l:h,y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=m&&y.y>=f&&y.y<=p&&Ma(s,o,r,l,a,h,y.x,y.y)&&gi(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function O2(i,t,e,n){let s=i.prev,r=i,a=i.next;if(gi(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,u=s.y,f=r.y,m=a.y,p=o<l?o<h?o:h:l<h?l:h,y=u<f?u<m?u:m:f<m?f:m,_=o>l?o>h?o:h:l>h?l:h,d=u>f?u>m?u:m:f>m?f:m,x=Qf(p,y,t,e,n),A=Qf(_,d,t,e,n),M=i.prevZ,P=i.nextZ;for(;M&&M.z>=x&&P&&P.z<=A;){if(M.x>=p&&M.x<=_&&M.y>=y&&M.y<=d&&M!==s&&M!==a&&Ma(o,u,l,f,h,m,M.x,M.y)&&gi(M.prev,M,M.next)>=0||(M=M.prevZ,P.x>=p&&P.x<=_&&P.y>=y&&P.y<=d&&P!==s&&P!==a&&Ma(o,u,l,f,h,m,P.x,P.y)&&gi(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;M&&M.z>=x;){if(M.x>=p&&M.x<=_&&M.y>=y&&M.y<=d&&M!==s&&M!==a&&Ma(o,u,l,f,h,m,M.x,M.y)&&gi(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;P&&P.z<=A;){if(P.x>=p&&P.x<=_&&P.y>=y&&P.y<=d&&P!==s&&P!==a&&Ma(o,u,l,f,h,m,P.x,P.y)&&gi(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function F2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!zh(s,r)&&dg(s,n,n.next,r)&&Al(s,r)&&Al(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Rl(n),Rl(n.next),n=i=r),n=n.next}while(n!==i);return Lo(n)}function B2(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Y2(a,o)){let l=pg(a,o);a=Lo(a,a.next),l=Lo(l,l.next),Tl(a,t,e,n,s,r,0),Tl(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function z2(i,t,e,n){let s=[],r,a,o,l,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,h=fg(i,o,l,n,!1),h===h.next&&(h.steiner=!0),s.push(q2(h));for(s.sort(k2),r=0;r<s.length;r++)e=H2(s[r],e);return e}function k2(i,t){return i.x-t.x}function H2(i,t){let e=V2(i,t);if(!e)return t;let n=pg(e,i);return Lo(n,n.next),Lo(e,e.next)}function V2(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let m=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=r&&m>n&&(n=m,s=e.x<e.next.x?e:e.next,m===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,h=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ma(a<h?r:n,a,l,h,a<h?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Al(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&G2(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function G2(i,t){return gi(i.prev,i,t.prev)<0&&gi(t.next,i,i.next)<0}function W2(i,t,e,n){let s=i;do s.z===0&&(s.z=Qf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,X2(s)}function X2(i){let t,e,n,s,r,a,o,l,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(l=h;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function Qf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function q2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ma(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Y2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$2(i,t)&&(Al(i,t)&&Al(t,i)&&Z2(i,t)&&(gi(i.prev,i,t.prev)||gi(i,t.prev,t))||zh(i,t)&&gi(i.prev,i,i.next)>0&&gi(t.prev,t,t.next)>0)}function gi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zh(i,t){return i.x===t.x&&i.y===t.y}function dg(i,t,e,n){let s=zc(gi(i,t,e)),r=zc(gi(i,t,n)),a=zc(gi(e,n,i)),o=zc(gi(e,n,t));return!!(s!==r&&a!==o||s===0&&Bc(i,e,t)||r===0&&Bc(i,n,t)||a===0&&Bc(e,i,n)||o===0&&Bc(e,t,n))}function Bc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zc(i){return i>0?1:i<0?-1:0}function $2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&dg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Al(i,t){return gi(i.prev,i,i.next)<0?gi(i,t,i.next)>=0&&gi(i,i.prev,t)>=0:gi(i,t,i.prev)<0||gi(i,i.next,t)<0}function Z2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pg(i,t){let e=new td(i.i,i.x,i.y),n=new td(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function B0(i,t,e,n){let s=new td(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Rl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function td(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function J2(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];z0(t),k0(n,t);let a=t.length;e.forEach(z0);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,k0(n,e[l]);let o=U2.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function z0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function k0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Cl=class i extends An{constructor(t=new Lr([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:j2,M,P=!1,C,T,D,Y;x&&(M=x.getSpacedPoints(u),P=!0,m=!1,C=x.computeFrenetFrames(u,!1),T=new G,D=new G,Y=new G),m||(d=0,p=0,y=0,_=0);let R=o.extractPoints(h),S=R.shape,st=R.holes;if(!Ks.isClockWise(S)){S=S.reverse();for(let et=0,Se=st.length;et<Se;et++){let ct=st[et];Ks.isClockWise(ct)&&(st[et]=ct.reverse())}}let Ut=Ks.triangulateShape(S,st),$=S;for(let et=0,Se=st.length;et<Se;et++){let ct=st[et];S=S.concat(ct)}function ot(et,Se,ct){return Se||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(Se,ct)}let yt=S.length,zt=Ut.length;function $t(et,Se,ct){let ye,Kt,ke,be=et.x-Se.x,O=et.y-Se.y,I=ct.x-et.x,_t=ct.y-et.y,me=be*be+O*O,de=be*_t-O*I;if(Math.abs(de)>Number.EPSILON){let ue=Math.sqrt(me),We=Math.sqrt(I*I+_t*_t),Jt=Se.x-O/ue,we=Se.y+be/ue,Qe=ct.x-_t/We,rn=ct.y+I/We,pe=((Qe-Jt)*_t-(rn-we)*I)/(be*_t-O*I);ye=Jt+be*pe-et.x,Kt=we+O*pe-et.y;let yn=ye*ye+Kt*Kt;if(yn<=2)return new fe(ye,Kt);ke=Math.sqrt(yn/2)}else{let ue=!1;be>Number.EPSILON?I>Number.EPSILON&&(ue=!0):be<-Number.EPSILON?I<-Number.EPSILON&&(ue=!0):Math.sign(O)===Math.sign(_t)&&(ue=!0),ue?(ye=-O,Kt=be,ke=Math.sqrt(me)):(ye=be,Kt=O,ke=Math.sqrt(me/2))}return new fe(ye/ke,Kt/ke)}let St=[];for(let et=0,Se=$.length,ct=Se-1,ye=et+1;et<Se;et++,ct++,ye++)ct===Se&&(ct=0),ye===Se&&(ye=0),St[et]=$t($[et],$[ct],$[ye]);let Wt=[],oe,_e=St.concat();for(let et=0,Se=st.length;et<Se;et++){let ct=st[et];oe=[];for(let ye=0,Kt=ct.length,ke=Kt-1,be=ye+1;ye<Kt;ye++,ke++,be++)ke===Kt&&(ke=0),be===Kt&&(be=0),oe[ye]=$t(ct[ye],ct[ke],ct[be]);Wt.push(oe),_e=_e.concat(oe)}for(let et=0;et<d;et++){let Se=et/d,ct=p*Math.cos(Se*Math.PI/2),ye=y*Math.sin(Se*Math.PI/2)+_;for(let Kt=0,ke=$.length;Kt<ke;Kt++){let be=ot($[Kt],St[Kt],ye);Pe(be.x,be.y,-ct)}for(let Kt=0,ke=st.length;Kt<ke;Kt++){let be=st[Kt];oe=Wt[Kt];for(let O=0,I=be.length;O<I;O++){let _t=ot(be[O],oe[O],ye);Pe(_t.x,_t.y,-ct)}}}let At=y+_;for(let et=0;et<yt;et++){let Se=m?ot(S[et],_e[et],At):S[et];P?(D.copy(C.normals[0]).multiplyScalar(Se.x),T.copy(C.binormals[0]).multiplyScalar(Se.y),Y.copy(M[0]).add(D).add(T),Pe(Y.x,Y.y,Y.z)):Pe(Se.x,Se.y,0)}for(let et=1;et<=u;et++)for(let Se=0;Se<yt;Se++){let ct=m?ot(S[Se],_e[Se],At):S[Se];P?(D.copy(C.normals[et]).multiplyScalar(ct.x),T.copy(C.binormals[et]).multiplyScalar(ct.y),Y.copy(M[et]).add(D).add(T),Pe(Y.x,Y.y,Y.z)):Pe(ct.x,ct.y,f/u*et)}for(let et=d-1;et>=0;et--){let Se=et/d,ct=p*Math.cos(Se*Math.PI/2),ye=y*Math.sin(Se*Math.PI/2)+_;for(let Kt=0,ke=$.length;Kt<ke;Kt++){let be=ot($[Kt],St[Kt],ye);Pe(be.x,be.y,f+ct)}for(let Kt=0,ke=st.length;Kt<ke;Kt++){let be=st[Kt];oe=Wt[Kt];for(let O=0,I=be.length;O<I;O++){let _t=ot(be[O],oe[O],ye);P?Pe(_t.x,_t.y+M[u-1].y,M[u-1].x+ct):Pe(_t.x,_t.y,f+ct)}}}kt(),ge();function kt(){let et=s.length/3;if(m){let Se=0,ct=yt*Se;for(let ye=0;ye<zt;ye++){let Kt=Ut[ye];Xe(Kt[2]+ct,Kt[1]+ct,Kt[0]+ct)}Se=u+d*2,ct=yt*Se;for(let ye=0;ye<zt;ye++){let Kt=Ut[ye];Xe(Kt[0]+ct,Kt[1]+ct,Kt[2]+ct)}}else{for(let Se=0;Se<zt;Se++){let ct=Ut[Se];Xe(ct[2],ct[1],ct[0])}for(let Se=0;Se<zt;Se++){let ct=Ut[Se];Xe(ct[0]+yt*u,ct[1]+yt*u,ct[2]+yt*u)}}n.addGroup(et,s.length/3-et,0)}function ge(){let et=s.length/3,Se=0;Re($,Se),Se+=$.length;for(let ct=0,ye=st.length;ct<ye;ct++){let Kt=st[ct];Re(Kt,Se),Se+=Kt.length}n.addGroup(et,s.length/3-et,1)}function Re(et,Se){let ct=et.length;for(;--ct>=0;){let ye=ct,Kt=ct-1;Kt<0&&(Kt=et.length-1);for(let ke=0,be=u+d*2;ke<be;ke++){let O=yt*ke,I=yt*(ke+1),_t=Se+ye+O,me=Se+Kt+O,de=Se+Kt+I,ue=Se+ye+I;Je(_t,me,de,ue)}}}function Pe(et,Se,ct){l.push(et),l.push(Se),l.push(ct)}function Xe(et,Se,ct){Ie(et),Ie(Se),Ie(ct);let ye=s.length/3,Kt=A.generateTopUV(n,s,ye-3,ye-2,ye-1);Be(Kt[0]),Be(Kt[1]),Be(Kt[2])}function Je(et,Se,ct,ye){Ie(et),Ie(Se),Ie(ye),Ie(Se),Ie(ct),Ie(ye);let Kt=s.length/3,ke=A.generateSideWallUV(n,s,Kt-6,Kt-3,Kt-2,Kt-1);Be(ke[0]),Be(ke[1]),Be(ke[3]),Be(ke[1]),Be(ke[2]),Be(ke[3])}function Ie(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Be(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return K2(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xh[s.type]().fromJSON(s)),new i(n,t.options)}},j2={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new fe(r,a),new fe(o,l),new fe(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[n*3],u=t[n*3+1],f=t[n*3+2],m=t[s*3],p=t[s*3+1],y=t[s*3+2],_=t[r*3],d=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new fe(a,1-l),new fe(h,1-f),new fe(m,1-y),new fe(_,1-x)]:[new fe(o,1-l),new fe(u,1-f),new fe(p,1-y),new fe(d,1-x)]}};function K2(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vh=class i extends Kf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Mh=class i extends An{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],h=[],u=[],f=t,m=(e-t)/s,p=new G,y=new fe;for(let _=0;_<=s;_++){for(let d=0;d<=n;d++){let x=r+d/n*a;p.x=f*Math.cos(x),p.y=f*Math.sin(x),l.push(p.x,p.y,p.z),h.push(0,0,1),y.x=(p.x/e+1)/2,y.y=(p.y/e+1)/2,u.push(y.x,y.y)}f+=m}for(let _=0;_<s;_++){let d=_*(n+1);for(let x=0;x<n;x++){let A=x+d,M=A,P=A+n+1,C=A+n+2,T=A+1;o.push(M,P,T),o.push(P,C,T)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Pl=class i extends An{constructor(t=new Lr([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function h(u){let f=s.length/3,m=u.extractPoints(e),p=m.shape,y=m.holes;Ks.isClockWise(p)===!1&&(p=p.reverse());for(let d=0,x=y.length;d<x;d++){let A=y[d];Ks.isClockWise(A)===!0&&(y[d]=A.reverse())}let _=Ks.triangulateShape(p,y);for(let d=0,x=y.length;d<x;d++){let A=y[d];p=p.concat(A)}for(let d=0,x=p.length;d<x;d++){let A=p[d];s.push(A.x,A.y,0),r.push(0,0,1),a.push(A.x,A.y)}for(let d=0,x=_.length;d<x;d++){let A=_[d],M=A[0]+f,P=A[1]+f,C=A[2]+f;n.push(M,P,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Q2(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Q2(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Gi=class i extends An{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],f=new G,m=new G,p=[],y=[],_=[],d=[];for(let x=0;x<=n;x++){let A=[],M=x/n,P=0;x===0&&a===0?P=.5/e:x===n&&l===Math.PI&&(P=-.5/e);for(let C=0;C<=e;C++){let T=C/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),y.push(f.x,f.y,f.z),m.copy(f).normalize(),_.push(m.x,m.y,m.z),d.push(T+P,1-M),A.push(h++)}u.push(A)}for(let x=0;x<n;x++)for(let A=0;A<e;A++){let M=u[x][A+1],P=u[x][A],C=u[x+1][A],T=u[x+1][A+1];(x!==0||a>0)&&p.push(M,P,T),(x!==n-1||l<Math.PI)&&p.push(P,C,T)}this.setIndex(p),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ca=class i extends An{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],h=[],u=new G,f=new G,m=new G;for(let p=0;p<=n;p++)for(let y=0;y<=s;y++){let _=y/s*r,d=p/n*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(_),f.y=(t+e*Math.cos(d))*Math.sin(_),f.z=e*Math.sin(d),o.push(f.x,f.y,f.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(f,u).normalize(),l.push(m.x,m.y,m.z),h.push(y/s),h.push(p/n)}for(let p=1;p<=n;p++)for(let y=1;y<=s;y++){let _=(s+1)*p+y-1,d=(s+1)*(p-1)+y-1,x=(s+1)*(p-1)+y,A=(s+1)*p+y;a.push(_,d,A),a.push(d,x,A)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var bh=class i extends An{constructor(t=new mh(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,l=new G,h=new fe,u=new G,f=[],m=[],p=[],y=[];_(),this.setIndex(y),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(m,3)),this.setAttribute("uv",new Ke(p,2));function _(){for(let M=0;M<e;M++)d(M);d(r===!1?e:0),A(),x()}function d(M){u=t.getPointAt(M/e,u);let P=a.normals[M],C=a.binormals[M];for(let T=0;T<=s;T++){let D=T/s*Math.PI*2,Y=Math.sin(D),R=-Math.cos(D);l.x=R*P.x+Y*C.x,l.y=R*P.y+Y*C.y,l.z=R*P.z+Y*C.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,f.push(o.x,o.y,o.z)}}function x(){for(let M=1;M<=e;M++)for(let P=1;P<=s;P++){let C=(s+1)*(M-1)+(P-1),T=(s+1)*M+(P-1),D=(s+1)*M+P,Y=(s+1)*(M-1)+P;y.push(C,T,Y),y.push(T,D,Y)}}function A(){for(let M=0;M<=e;M++)for(let P=0;P<=s;P++)h.x=M/e,h.y=P/s,p.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new xh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Sh=class extends An{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new G,r=new G;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,u=l.length;h<u;++h){let f=l[h],m=f.start,p=f.count;for(let y=m,_=m+p;y<_;y+=3)for(let d=0;d<3;d++){let x=o.getX(y+d),A=o.getX(y+(d+1)%3);s.fromBufferAttribute(a,x),r.fromBufferAttribute(a,A),H0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let h=0;h<3;h++){let u=3*o+h,f=3*o+(h+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,f),H0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ke(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function H0(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Eh=class extends dr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new fn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wh=class extends dr{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new fn(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Th=class extends dr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function kc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Pa=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ed=class extends Pa{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hm,endingEnd:Hm}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vm:r=t,o=2*e-n;break;case Gm:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vm:a=t,l=2*n-e;break;case Gm:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,p=this._weightNext,y=(n-e)/(s-e),_=y*y,d=_*y,x=-m*d+2*m*_-m*y,A=(1+m)*d+(-1.5-2*m)*_+(-.5+m)*y+1,M=(-1-p)*d+(1.5+p)*_+.5*y,P=p*d-p*_;for(let C=0;C!==o;++C)r[C]=x*a[u+C]+A*a[h+C]+M*a[l+C]+P*a[f+C];return r}},nd=class extends Pa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(s-e),f=1-u;for(let m=0;m!==o;++m)r[m]=a[h+m]*f+a[l+m]*u;return r}},id=class extends Pa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},er=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kc(e,this.TimeBufferType),this.values=kc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kc(t.times,Array),values:kc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new id(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ed(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gc:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case Zu:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gc;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return Zu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&tS(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zu,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let f=o*n,m=f-n,p=f+n;for(let y=0;y!==n;++y){let _=e[f+y];if(_!==e[m+y]||_!==e[p+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,m=a*n;for(let p=0;p!==n;++p)e[m+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};er.prototype.TimeBufferType=Float32Array;er.prototype.ValueBufferType=Float32Array;er.prototype.DefaultInterpolation=Wc;var Io=class extends er{};Io.prototype.ValueTypeName="bool";Io.prototype.ValueBufferType=Array;Io.prototype.DefaultInterpolation=Gc;Io.prototype.InterpolantFactoryMethodLinear=void 0;Io.prototype.InterpolantFactoryMethodSmooth=void 0;var sd=class extends er{};sd.prototype.ValueTypeName="color";var rd=class extends er{};rd.prototype.ValueTypeName="number";var od=class extends Pa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)ms.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ll=class extends er{InterpolantFactoryMethodLinear(t){return new od(this.times,this.values,this.getValueSize(),t)}};Ll.prototype.ValueTypeName="quaternion";Ll.prototype.DefaultInterpolation=Wc;Ll.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends er{};Do.prototype.ValueTypeName="string";Do.prototype.ValueBufferType=Array;Do.prototype.DefaultInterpolation=Gc;Do.prototype.InterpolantFactoryMethodLinear=void 0;Do.prototype.InterpolantFactoryMethodSmooth=void 0;var ad=class extends er{};ad.prototype.ValueTypeName="vector";var ld=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=h.length;f<m;f+=2){let p=h[f],y=h[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return y}return null}}},eS=new ld,cd=class{constructor(t){this.manager=t!==void 0?t:eS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};cd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ah=class extends xi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fn(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Rh=class extends Ah{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sf=new Un,V0=new G,G0=new G,hd=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bl,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;V0.setFromMatrixPosition(t.matrixWorld),e.position.copy(V0),G0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(G0),e.updateMatrixWorld(),Sf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ud=class extends hd{constructor(){super(new rh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ch=class extends Ah{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.shadow=new ud}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ph=class extends An{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var bd="\\[\\]\\.:\\/",nS=new RegExp("["+bd+"]","g"),Sd="[^"+bd+"]",iS="[^"+bd.replace("\\.","")+"]",sS=/((?:WC+[\/:])*)/.source.replace("WC",Sd),rS=/(WCOD+)?/.source.replace("WCOD",iS),oS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),aS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),lS=new RegExp("^"+sS+rS+oS+aS+"$"),cS=["material","materials","bones","map"],fd=class{constructor(t,e,n){let s=n||fi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fi=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nS,"")}static parseTrackName(t){let e=lS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fi.Composite=fd;fi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fi.prototype.GetterByBindingType=[fi.prototype._getValue_direct,fi.prototype._getValue_array,fi.prototype._getValue_arrayElement,fi.prototype._getValue_toArray];fi.prototype.SetterByBindingTypeAndVersioning=[[fi.prototype._setValue_direct,fi.prototype._setValue_direct_setNeedsUpdate,fi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_array,fi.prototype._setValue_array_setNeedsUpdate,fi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_arrayElement,fi.prototype._setValue_arrayElement_setNeedsUpdate,fi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_fromArray,fi.prototype._setValue_fromArray_setNeedsUpdate,fi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BS=new Float32Array(1);var Uo=class extends hh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Lh=class{constructor(t,e,n=0,s=1/0){this.ray=new Ro(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ml,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return dd(t,this,n,e),n.sort(W0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)dd(t[s],this,n,e);return n.sort(W0),n}};function W0(i,t){return i.distance-t.distance}function dd(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)dd(s[r],t,e,!0)}}var xs=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ri(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var X0=new G,Hc=new G,Ih=class{constructor(t=new G,e=new G){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){X0.subVectors(t,this.start),Hc.subVectors(this.end,this.start);let n=Hc.dot(Hc),r=Hc.dot(X0)/n;return e&&(r=Ri(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var mg={type:"change"},Ed={type:"start"},gg={type:"end"},kh=new Ro,xg=new Zs,hS=Math.cos(70*Oh.DEG2RAD),Hh=class extends fr{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:No.ROTATE,MIDDLE:No.DOLLY,RIGHT:No.PAN},this.touches={ONE:Oo.ROTATE,TWO:Oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(W){W.addEventListener("keydown",ue),this._domElementKeyEvents=W},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ue),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(mg),n.update(),r=s.NONE},this.update=(function(){let W=new G,le=new ms().setFromUnitVectors(t.up,new G(0,1,0)),Me=le.clone().invert(),nt=new G,ft=new ms,Qt=new G,ee=2*Math.PI;return function(ht=null){let V=n.object.position;W.copy(V).sub(n.target),W.applyQuaternion(le),o.setFromVector3(W),n.autoRotate&&r===s.NONE&&st(R(ht)),n.enableDamping?(o.theta+=l.theta*n.dampingFactor,o.phi+=l.phi*n.dampingFactor):(o.theta+=l.theta,o.phi+=l.phi);let Dt=n.minAzimuthAngle,Gt=n.maxAzimuthAngle;isFinite(Dt)&&isFinite(Gt)&&(Dt<-Math.PI?Dt+=ee:Dt>Math.PI&&(Dt-=ee),Gt<-Math.PI?Gt+=ee:Gt>Math.PI&&(Gt-=ee),Dt<=Gt?o.theta=Math.max(Dt,Math.min(Gt,o.theta)):o.theta=o.theta>(Dt+Gt)/2?Math.max(Dt,o.theta):Math.min(Gt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&T||n.object.isOrthographicCamera?o.radius=St(o.radius):o.radius=St(o.radius*h),W.setFromSpherical(o),W.applyQuaternion(Me),V.copy(n.target).add(W),n.object.lookAt(n.target),n.enableDamping===!0?(l.theta*=1-n.dampingFactor,l.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(l.set(0,0,0),u.set(0,0,0));let re=!1;if(n.zoomToCursor&&T){let ce=null;if(n.object.isPerspectiveCamera){let De=W.length();ce=St(De*h);let te=De-ce;n.object.position.addScaledVector(P,te),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let De=new G(C.x,C.y,0);De.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),re=!0;let te=new G(C.x,C.y,0);te.unproject(n.object),n.object.position.sub(te).add(De),n.object.updateMatrixWorld(),ce=W.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;ce!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(ce).add(n.object.position):(kh.origin.copy(n.object.position),kh.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(kh.direction))<hS?t.lookAt(n.target):(xg.setFromNormalAndCoplanarPoint(n.object.up,n.target),kh.intersectPlane(xg,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),re=!0);return h=1,T=!1,re||nt.distanceToSquared(n.object.position)>a||8*(1-ft.dot(n.object.quaternion))>a||Qt.distanceToSquared(n.target)>0?(n.dispatchEvent(mg),nt.copy(n.object.position),ft.copy(n.object.quaternion),Qt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",we),n.domElement.removeEventListener("pointerdown",be),n.domElement.removeEventListener("pointercancel",I),n.domElement.removeEventListener("lostpointercapture",I),n.domElement.removeEventListener("wheel",de),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",I),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",ue),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new xs,l=new xs,h=1,u=new G,f=new fe,m=new fe,p=new fe,y=new fe,_=new fe,d=new fe,x=new fe,A=new fe,M=new fe,P=new G,C=new fe,T=!1,D=[],Y={};function R(W){return W!==null?2*Math.PI/60*n.autoRotateSpeed*W:2*Math.PI/60/60*n.autoRotateSpeed}function S(W){let le=Math.abs(W)/(100*Math.max(1,window.devicePixelRatio||1));return Math.pow(.95,n.zoomSpeed*le)}function st(W){l.theta-=W}function pt(W){l.phi-=W}let Ut=(function(){let W=new G;return function(Me,nt){W.setFromMatrixColumn(nt,0),W.multiplyScalar(-Me),u.add(W)}})(),$=(function(){let W=new G;return function(Me,nt){n.screenSpacePanning===!0?W.setFromMatrixColumn(nt,1):(W.setFromMatrixColumn(nt,0),W.crossVectors(n.object.up,W)),W.multiplyScalar(Me),u.add(W)}})(),ot=(function(){let W=new G;return function(Me,nt){let ft=n.domElement;if(n.object.isPerspectiveCamera){let Qt=n.object.position;W.copy(Qt).sub(n.target);let ee=W.length();ee*=Math.tan(n.object.fov/2*Math.PI/180),Ut(2*Me*ee/ft.clientHeight,n.object.matrix),$(2*nt*ee/ft.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(Ut(Me*(n.object.right-n.object.left)/n.object.zoom/ft.clientWidth,n.object.matrix),$(nt*(n.object.top-n.object.bottom)/n.object.zoom/ft.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function yt(W){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h/=W:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function zt(W){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h*=W:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function $t(W,le){if(!n.zoomToCursor)return;T=!0;let Me=n.domElement.getBoundingClientRect(),nt=W-Me.left,ft=le-Me.top,Qt=Me.width,ee=Me.height;C.x=nt/Qt*2-1,C.y=-(ft/ee)*2+1,P.set(C.x,C.y,1).unproject(n.object).sub(n.object.position).normalize()}function St(W){return Math.max(n.minDistance,Math.min(n.maxDistance,W))}function Wt(W){f.set(W.clientX,W.clientY)}function oe(W){$t(W.clientX,W.clientY),x.set(W.clientX,W.clientY)}function _e(W){y.set(W.clientX,W.clientY)}function At(W){m.set(W.clientX,W.clientY),p.subVectors(m,f).multiplyScalar(n.rotateSpeed);let le=n.domElement;st(2*Math.PI*p.x/le.clientHeight),pt(2*Math.PI*p.y/le.clientHeight),f.copy(m),n.update()}function kt(W){A.set(W.clientX,W.clientY),M.subVectors(A,x),M.y>0?yt(S(M.y)):M.y<0&&zt(S(M.y)),x.copy(A),n.update()}function ge(W){_.set(W.clientX,W.clientY),d.subVectors(_,y).multiplyScalar(n.panSpeed),ot(d.x,d.y),y.copy(_),n.update()}function Re(W){$t(W.clientX,W.clientY),W.deltaY<0?zt(S(W.deltaY)):W.deltaY>0&&yt(S(W.deltaY)),n.update()}function Pe(W){let le=!1;switch(W.code){case n.keys.UP:W.ctrlKey||W.metaKey||W.shiftKey?pt(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ot(0,n.keyPanSpeed),le=!0;break;case n.keys.BOTTOM:W.ctrlKey||W.metaKey||W.shiftKey?pt(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ot(0,-n.keyPanSpeed),le=!0;break;case n.keys.LEFT:W.ctrlKey||W.metaKey||W.shiftKey?st(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ot(n.keyPanSpeed,0),le=!0;break;case n.keys.RIGHT:W.ctrlKey||W.metaKey||W.shiftKey?st(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ot(-n.keyPanSpeed,0),le=!0;break}le&&(W.preventDefault(),n.update())}function Xe(W){if(D.length===1)f.set(W.pageX,W.pageY);else{let le=yn(W),Me=.5*(W.pageX+le.x),nt=.5*(W.pageY+le.y);f.set(Me,nt)}}function Je(W){if(D.length===1)y.set(W.pageX,W.pageY);else{let le=yn(W),Me=.5*(W.pageX+le.x),nt=.5*(W.pageY+le.y);y.set(Me,nt)}}function Ie(W){let le=yn(W),Me=W.pageX-le.x,nt=W.pageY-le.y,ft=Math.sqrt(Me*Me+nt*nt);x.set(0,ft)}function Be(W){n.enableZoom&&Ie(W),n.enablePan&&Je(W)}function et(W){n.enableZoom&&Ie(W),n.enableRotate&&Xe(W)}function Se(W){if(D.length==1)m.set(W.pageX,W.pageY);else{let Me=yn(W),nt=.5*(W.pageX+Me.x),ft=.5*(W.pageY+Me.y);m.set(nt,ft)}p.subVectors(m,f).multiplyScalar(n.rotateSpeed);let le=n.domElement;st(2*Math.PI*p.x/le.clientHeight),pt(2*Math.PI*p.y/le.clientHeight),f.copy(m)}function ct(W){if(D.length===1)_.set(W.pageX,W.pageY);else{let le=yn(W),Me=.5*(W.pageX+le.x),nt=.5*(W.pageY+le.y);_.set(Me,nt)}d.subVectors(_,y).multiplyScalar(n.panSpeed),ot(d.x,d.y),y.copy(_)}function ye(W){let le=yn(W),Me=W.pageX-le.x,nt=W.pageY-le.y,ft=Math.sqrt(Me*Me+nt*nt);if(A.set(0,ft),ft<1||x.y<1){x.copy(A);return}M.set(0,Math.pow(A.y/x.y,n.zoomSpeed)),yt(M.y),x.copy(A);let Qt=(W.pageX+le.x)*.5,ee=(W.pageY+le.y)*.5;$t(Qt,ee)}function Kt(W){n.enableZoom&&ye(W),n.enablePan&&ct(W)}function ke(W){n.enableZoom&&ye(W),n.enableRotate&&Se(W)}function be(W){n.enabled!==!1&&(D.length===0&&(n.domElement.setPointerCapture(W.pointerId),n.domElement.addEventListener("pointermove",O),n.domElement.addEventListener("pointerup",I)),Qe(W),W.pointerType==="touch"?We(W):_t(W))}function O(W){n.enabled!==!1&&(W.pointerType==="touch"?Jt(W):me(W))}function I(W){if(!D.includes(W.pointerId))return;rn(W),D.length===0&&((!n.domElement.hasPointerCapture||n.domElement.hasPointerCapture(W.pointerId))&&n.domElement.releasePointerCapture(W.pointerId),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",I)),n.dispatchEvent(gg),r=s.NONE;let le=Y[D[0]];le&&We({pointerId:D[0],pageX:le.x,pageY:le.y})}function _t(W){let le;switch(W.button){case 0:le=n.mouseButtons.LEFT;break;case 1:le=n.mouseButtons.MIDDLE;break;case 2:le=n.mouseButtons.RIGHT;break;default:le=-1}switch(le){case No.DOLLY:if(n.enableZoom===!1)return;oe(W),r=s.DOLLY;break;case No.ROTATE:if(W.ctrlKey||W.metaKey||W.shiftKey){if(n.enablePan===!1)return;_e(W),r=s.PAN}else{if(n.enableRotate===!1)return;Wt(W),r=s.ROTATE}break;case No.PAN:if(W.ctrlKey||W.metaKey||W.shiftKey){if(n.enableRotate===!1)return;Wt(W),r=s.ROTATE}else{if(n.enablePan===!1)return;_e(W),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ed)}function me(W){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;At(W);break;case s.DOLLY:if(n.enableZoom===!1)return;kt(W);break;case s.PAN:if(n.enablePan===!1)return;ge(W);break}}function de(W){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(W.preventDefault(),n.dispatchEvent(Ed),Re(W),n.dispatchEvent(gg))}function ue(W){n.enabled===!1||n.enablePan===!1||Pe(W)}function We(W){switch(pe(W),D.length){case 1:switch(n.touches.ONE){case Oo.ROTATE:if(n.enableRotate===!1)return;Xe(W),r=s.TOUCH_ROTATE;break;case Oo.PAN:if(n.enablePan===!1)return;Je(W),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Oo.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Be(W),r=s.TOUCH_DOLLY_PAN;break;case Oo.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;et(W),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Ed)}function Jt(W){switch(pe(W),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Se(W),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;ct(W),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Kt(W),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ke(W),n.update();break;default:r=s.NONE}}function we(W){n.enabled!==!1&&W.preventDefault()}function Qe(W){D.push(W.pointerId)}function rn(W){delete Y[W.pointerId];for(let le=0;le<D.length;le++)if(D[le]==W.pointerId){D.splice(le,1);return}}function pe(W){let le=Y[W.pointerId];le===void 0&&(le=new fe,Y[W.pointerId]=le),le.set(W.pageX,W.pageY)}function yn(W){let le=W.pointerId===D[0]?D[1]:D[0];return Y[le]}n.domElement.addEventListener("contextmenu",we),n.domElement.addEventListener("pointerdown",be),n.domElement.addEventListener("pointercancel",I),n.domElement.addEventListener("lostpointercapture",I),n.domElement.addEventListener("wheel",de,{passive:!1}),this.update()}};function yg(i,t,e){let n=new Hh(i,t),s=n.update.bind(n),r=new Set,a=null,o=()=>{a?.gesture||(a&&(a.gesture=!0),n.dispatchEvent({type:"gesturestart"}))};n.stopMotion=()=>{let h=i.position.clone(),u=n.target.clone(),f=n.enableDamping;n.enableDamping=!1,s(),i.position.copy(h),n.target.copy(u),n.enableDamping=f,s()},t.addEventListener("pointerdown",h=>{r.size||(a={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,primary:h.button===0,tolerance:h.pointerType==="mouse"?5:8,label:h.target.closest?.(".maplabel button"),moved:!1,multiple:!1}),r.add(h.pointerId),t.setPointerCapture(h.pointerId),a&&r.size>1&&(a.multiple=!0,o())}),t.addEventListener("pointermove",h=>{a&&a.id===h.pointerId&&Math.hypot(h.clientX-a.x,h.clientY-a.y)>=a.tolerance&&(a.moved=!0,o())}),t.addEventListener("pointerup",h=>{let u=r.has(h.pointerId)&&r.size===1&&a&&a.id===h.pointerId&&a.primary&&!a.multiple&&!a.moved&&h.timeStamp-a.time<550&&Math.hypot(h.clientX-a.x,h.clientY-a.y)<a.tolerance,f=a?.label;r.delete(h.pointerId),r.size||(a=null),u&&(f?f.click():e(h))});let l=h=>{r.delete(h.pointerId)&&(a=null)};return t.addEventListener("pointercancel",l),t.addEventListener("lostpointercapture",l),t.addEventListener("wheel",o,{passive:!0,capture:!0}),t.addEventListener("click",h=>{(h.detail>0||h.pointerType)&&h.target.closest?.(".maplabel button")&&(h.preventDefault(),h.stopPropagation())},!0),n}var uS=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(6*i-15)+10)),wd=new G;function _g(i,t,{now:e=()=>performance.now(),reducedMotion:n=!1}={}){let s=null,r=()=>{s=null};function a(l,h=1200,u=null,f=0){if(r(),t.stopMotion?.(),s={from:i.position.clone(),targetFrom:t.target.clone(),pos:l.pos.clone(),target:l.target.clone(),start:e(),duration:n?0:h,onDone:u,arrivalDelay:n?0:f,orbit:!!l.orbit},s.orbit){s.fromOrbit=new xs().setFromVector3(s.from.clone().sub(s.targetFrom)),s.toOrbit=new xs().setFromVector3(s.pos.clone().sub(s.target));let m=s.toOrbit.theta-s.fromOrbit.theta;s.toOrbit.theta=s.fromOrbit.theta+Math.atan2(Math.sin(m),Math.cos(m))}s.duration||o(s.start)}function o(l){if(!s)return!1;let h=s,u=h.duration?Math.max(0,Math.min(1,(l-h.start)/h.duration)):1,f=uS(u);if(t.target.lerpVectors(h.targetFrom,h.target,f),h.orbit){let m=h.fromOrbit,p=h.toOrbit,y=(_,d)=>_+(d-_)*f;i.position.copy(new G().setFromSpherical(new xs(y(m.radius,p.radius),y(m.phi,p.phi),y(m.theta,p.theta)))).add(t.target)}else{if(h.hop===void 0){h.offFrom=new xs().setFromVector3(h.from.clone().sub(h.targetFrom)),h.offTo=new xs().setFromVector3(h.pos.clone().sub(h.target));let _=h.offTo.theta-h.offFrom.theta;h.offTo.theta=h.offFrom.theta+Math.atan2(Math.sin(_),Math.cos(_));let d=h.offFrom.radius+h.offTo.radius||1;h.hop=Math.min(.45,h.targetFrom.distanceTo(h.target)/d*.5)}let m=h.offFrom,p=h.offTo,y=(_,d)=>_+(d-_)*f;wd.setFromSpherical(new xs(y(m.radius,p.radius)*(1+h.hop*Math.sin(f*Math.PI)),y(m.phi,p.phi),y(m.theta,p.theta))),u===1&&wd.copy(h.pos).sub(h.target),i.position.copy(t.target).add(wd)}return u===1&&l>=h.start+h.duration+h.arrivalDelay&&(s=null,h.onDone?.()),!0}return{move:a,update:o,cancel:r,get active(){return!!s},get destination(){return s}}}function vg(i,t,{width:e,depth:n,heightAt:s,cellSize:r=20,clearance:a=8,isCut:o=()=>!1,automatic:l=()=>!1}){let h=t.update.bind(t),u=new G,f=new G,m=new G,p=new Map,y=t.domElement,_=(C,T)=>Math.abs(C)<=e/2&&Math.abs(T)<=n/2,d=(C,T,D)=>Math.max(T,Math.min(D,C));t.minDistance=10,t.maxDistance=12500,t.minPolarAngle=Math.PI/180,t.maxPolarAngle=Math.PI*.482,t.screenSpacePanning=!1,t.zoomToCursor=!0;function x(C,T){if(T.y>=-1e-5)return null;let D=0,Y=t.maxDistance;for(let[pt,Ut]of[["x",e],["z",n]])if(Math.abs(T[pt])<1e-8){if(Math.abs(C[pt])>Ut/2)return null}else{let $=(-Ut/2-C[pt])/T[pt],ot=(Ut/2-C[pt])/T[pt];D=Math.max(D,Math.min($,ot)),Y=Math.min(Y,Math.max($,ot))}if(Y<=D)return null;let R=pt=>C.y+T.y*pt-s(C.x+T.x*pt,C.z+T.z*pt);if(R(D)<=0)return null;let S=Math.max(1,Math.ceil((Y-D)*Math.hypot(T.x,T.z)/(r/2))),st=D;for(let pt=1;pt<=S;pt++){let Ut=D+(Y-D)*pt/S;if(R(Ut)<=0){for(let $=0;$<14;$++){let ot=(st+Ut)/2;R(ot)>0?st=ot:Ut=ot}return C.clone().addScaledVector(T,(st+Ut)/2)}st=Ut}return null}function A(C=!0){let T=t.target,D=i.position,Y=d(T.x,-e/2,e/2)-T.x,R=d(T.z,-n/2,n/2)-T.z;if(T.x+=Y,T.z+=R,D.x+=Y,D.z+=R,C&&Math.abs(T.y-s(T.x,T.z))>.03){u.copy(T).sub(D).normalize();let st=x(D,u);st&&st.distanceTo(D)>=t.minDistance&&T.copy(st),T.y=s(T.x,T.z)}m.copy(D).sub(T);let S=m.length();(S<t.minDistance||S>t.maxDistance)&&(S<1e-8&&m.set(0,1,0),D.copy(T).add(m.setLength(d(S,t.minDistance,t.maxDistance)))),_(D.x,D.z)&&!o(D.x,D.z)&&(D.y=Math.max(D.y,s(D.x,D.z)+a)),i.lookAt(T),i.updateMatrixWorld()}t.update=(...C)=>{f.copy(i.position);let T=h(...C);return A(!l()),T||f.distanceToSquared(i.position)>1e-10};function M(C,T){let D=y.getBoundingClientRect();i.updateMatrixWorld(),u.set((C-D.left)/D.width*2-1,1-(T-D.top)/D.height*2,1).unproject(i).sub(i.position).normalize(),t.zoomToCursor=!!x(i.position,u)}y.addEventListener("wheel",C=>M(C.clientX,C.clientY),{capture:!0,passive:!0});for(let C of["pointerdown","pointermove"])y.addEventListener(C,T=>{if(C==="pointerdown"&&T.pointerType==="mouse"&&T.button===1&&M(T.clientX,T.clientY),T.pointerType==="touch"&&!(C==="pointermove"&&!p.has(T.pointerId))&&(p.set(T.pointerId,{x:T.clientX,y:T.clientY}),p.size===2)){let[D,Y]=[...p.values()];M((D.x+Y.x)/2,(D.y+Y.y)/2)}},{capture:!0,passive:!0});for(let C of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(C,T=>p.delete(T.pointerId),!0);function P({base:C,scale:T=1,heading:D,polar:Y}={}){C||A();let R=(C?.target||t.target).clone();m.copy(C?.pos||i.position).sub(R);let S=new xs().setFromVector3(m);return S.radius=d(S.radius*T,t.minDistance,t.maxDistance),D!==void 0&&(S.theta=-D),Y!==void 0&&(S.phi=d(Y,t.minPolarAngle,t.maxPolarAngle)),{target:R,pos:new G().setFromSpherical(S).add(R),orbit:!0}}return{pose:P,constrain:A,groundPoint:x}}var Fo=class extends xi{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new fe(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},Da=new G,Mg=new Un,bg=new Un,Sg=new G,Eg=new G,Vh=class{constructor(t={}){let e=this,n,s,r,a,o={objects:new WeakMap},l=t.element!==void 0?t.element:document.createElement("div");l.style.overflow="hidden",this.domElement=l,this.getSize=function(){return{width:n,height:s}},this.render=function(p,y){p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),Mg.copy(y.matrixWorldInverse),bg.multiplyMatrices(y.projectionMatrix,Mg),h(p,p,y),m(p)},this.setSize=function(p,y){n=p,s=y,r=n/2,a=s/2,l.style.width=p+"px",l.style.height=y+"px"};function h(p,y,_){if(p.isCSS2DObject){Da.setFromMatrixPosition(p.matrixWorld),Da.applyMatrix4(bg);let d=p.visible===!0&&Da.z>=-1&&Da.z<=1&&p.layers.test(_.layers)===!0;if(p.element.style.display=d===!0?"":"none",d===!0){p.onBeforeRender(e,y,_);let A=p.element;A.style.transform="translate("+-100*p.center.x+"%,"+-100*p.center.y+"%)translate("+(Da.x*r+r)+"px,"+(-Da.y*a+a)+"px)",A.parentNode!==l&&l.appendChild(A),p.onAfterRender(e,y,_)}let x={distanceToCameraSquared:u(_,p)};o.objects.set(p,x)}for(let d=0,x=p.children.length;d<x;d++)h(p.children[d],y,_)}function u(p,y){return Sg.setFromMatrixPosition(p.matrixWorld),Eg.setFromMatrixPosition(y.matrixWorld),Sg.distanceToSquared(Eg)}function f(p){let y=[];return p.traverse(function(_){_.isCSS2DObject&&y.push(_)}),y}function m(p){let y=f(p).sort(function(d,x){if(d.renderOrder!==x.renderOrder)return x.renderOrder-d.renderOrder;let A=o.objects.get(d).distanceToCameraSquared,M=o.objects.get(x).distanceToCameraSquared;return A-M}),_=y.length;for(let d=0,x=y.length;d<x;d++)y[d].element.style.zIndex=_-d}}};function wg(){let i=document.querySelector("#gesture-tour"),t=document.querySelector("#help-open"),e=document.querySelector("#tour-skip"),n=[...i.querySelectorAll(".tour-step")],s=[...i.querySelectorAll(".tour-progress i")],r=matchMedia("(prefers-reduced-motion:reduce)"),a=[],o;function l(){a.forEach(clearTimeout),a=[],cancelAnimationFrame(o)}function h(m){n.forEach((p,y)=>{p.classList.toggle("active",y===m),p.setAttribute("aria-hidden",String(y!==m)),s[y].classList.toggle("active",y===m)})}function u(){l(),i.classList.remove("show"),i.contains(document.activeElement)&&t.focus({preventScroll:!0}),a.push(setTimeout(()=>{i.hidden=!0},r.matches?0:600))}function f(){l(),i.classList.remove("show"),n.forEach(m=>m.classList.remove("active")),i.hidden=!1,i.offsetWidth,h(0),o=requestAnimationFrame(()=>i.classList.add("show")),a.push(setTimeout(()=>h(1),3800)),a.push(setTimeout(()=>h(2),6500)),a.push(setTimeout(u,9300))}return t.addEventListener("click",f),e.addEventListener("click",u),document.addEventListener("keydown",m=>{m.key==="Escape"&&!i.hidden&&u()}),document.addEventListener("pointerdown",m=>{!i.hidden&&m.target instanceof Element&&!m.target.closest("#gesture-tour,#help-open")&&u()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&u()}),{start:f,stop:u}}var Tg=new Qi,Gh=new G,Ua=class extends Ph{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ke(t,3)),this.setAttribute("uv",new Ke(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Uo(e,6,1);return this.setAttribute("instanceStart",new tr(n,3,0)),this.setAttribute("instanceEnd",new tr(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Uo(e,6,1);return this.setAttribute("instanceColorStart",new tr(n,3,0)),this.setAttribute("instanceColorEnd",new tr(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Sh(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Tg.setFromBufferAttribute(e),this.boundingBox.union(Tg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gh)),Gh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new fe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};as.line={uniforms:Fh.merge([Ae.common,Ae.fog,Ae.line]),vertexShader:`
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
		`};var so=class extends Qs{constructor(t){super({type:"LineMaterial",uniforms:Fh.clone(as.line.uniforms),vertexShader:as.line.vertexShader,fragmentShader:as.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var Ag=new G,Rg=new G,Wi=new Fn,Xi=new Fn,pr=new Fn,Td=new G,Ad=new Un,qi=new Ih,Cg=new G,Wh=new Qi,Xh=new gs,mr=new Fn,gr,Bo;function Pg(i,t,e){return mr.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),mr.multiplyScalar(1/mr.w),mr.x=Bo/e.width,mr.y=Bo/e.height,mr.applyMatrix4(i.projectionMatrixInverse),mr.multiplyScalar(1/mr.w),Math.abs(Math.max(mr.x,mr.y))}function fS(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){qi.start.fromBufferAttribute(s,o),qi.end.fromBufferAttribute(r,o),qi.applyMatrix4(e);let h=new G,u=new G;gr.distanceSqToSegment(qi.start,qi.end,u,h),u.distanceTo(h)<Bo*.5&&t.push({point:u,pointOnLine:h,distance:gr.origin.distanceTo(u),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function dS(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,h=o.attributes.instanceEnd,u=Math.min(o.instanceCount,l.count),f=-t.near;gr.at(1,pr),pr.w=1,pr.applyMatrix4(t.matrixWorldInverse),pr.applyMatrix4(n),pr.multiplyScalar(1/pr.w),pr.x*=r.x/2,pr.y*=r.y/2,pr.z=0,Td.copy(pr),Ad.multiplyMatrices(t.matrixWorldInverse,a);for(let m=0,p=u;m<p;m++){if(Wi.fromBufferAttribute(l,m),Xi.fromBufferAttribute(h,m),Wi.w=1,Xi.w=1,Wi.applyMatrix4(Ad),Xi.applyMatrix4(Ad),Wi.z>f&&Xi.z>f)continue;if(Wi.z>f){let M=Wi.z-Xi.z,P=(Wi.z-f)/M;Wi.lerp(Xi,P)}else if(Xi.z>f){let M=Xi.z-Wi.z,P=(Xi.z-f)/M;Xi.lerp(Wi,P)}Wi.applyMatrix4(n),Xi.applyMatrix4(n),Wi.multiplyScalar(1/Wi.w),Xi.multiplyScalar(1/Xi.w),Wi.x*=r.x/2,Wi.y*=r.y/2,Xi.x*=r.x/2,Xi.y*=r.y/2,qi.start.copy(Wi),qi.start.z=0,qi.end.copy(Xi),qi.end.z=0;let _=qi.closestPointToPointParameter(Td,!0);qi.at(_,Cg);let d=Oh.lerp(Wi.z,Xi.z,_),x=d>=-1&&d<=1,A=Td.distanceTo(Cg)<Bo*.5;if(x&&A){qi.start.fromBufferAttribute(l,m),qi.end.fromBufferAttribute(h,m),qi.start.applyMatrix4(a),qi.end.applyMatrix4(a);let M=new G,P=new G;gr.distanceSqToSegment(qi.start,qi.end,P,M),e.push({point:P,pointOnLine:M,distance:gr.origin.distanceTo(P),object:i,face:null,faceIndex:m,uv:null,uv1:null})}}}var qh=class extends Ze{constructor(t=new Ua,e=new so({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)Ag.fromBufferAttribute(e,a),Rg.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Ag.distanceTo(Rg);let r=new Uo(s,2,1);return t.setAttribute("instanceDistanceStart",new tr(r,1,0)),t.setAttribute("instanceDistanceEnd",new tr(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;gr=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;Bo=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Xh.copy(o.boundingSphere).applyMatrix4(a);let h;if(n)h=Bo*.5;else{let f=Math.max(s.near,Xh.distanceToPoint(gr.origin));h=Pg(s,f,l.resolution)}if(Xh.radius+=h,gr.intersectsSphere(Xh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Wh.copy(o.boundingBox).applyMatrix4(a);let u;if(n)u=Bo*.5;else{let f=Math.max(s.near,Wh.distanceToPoint(gr.origin));u=Pg(s,f,l.resolution)}Wh.expandByScalar(u),gr.intersectsBox(Wh)!==!1&&(n?fS(this,e):dS(this,s,e))}};var Na=class extends Ua{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Yh=class extends qh{constructor(t=new Na,e=new so({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function ro(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new An,h=0;for(let u=0;u<i.length;++u){let f=i[u],m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,u),h+=p}}if(e){let u=0,f=[];for(let m=0;m<i.length;++m){let p=i[m].index;for(let y=0;y<p.count;++y)f.push(p.getX(y)+u);u+=i[m].attributes.position.count}l.setIndex(f)}for(let u in r){let f=Lg(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<f;++m){let p=[];for(let _=0;_<a[u].length;++_)p.push(a[u][_][m]);let y=Lg(p);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(y)}}return l}function Lg(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let a=new t(r),o=0;for(let h=0;h<i.length;++h)a.set(i[h].array,o),o+=i[h].array.length;let l=new Yn(a,e,n);return s!==void 0&&(l.gpuType=s),l}function Ig(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),l={},h={},u=[],f=["getX","getY","getZ","getW"],m=["setX","setY","setZ","setW"];for(let A=0,M=o.length;A<M;A++){let P=o[A],C=i.attributes[P];l[P]=new Yn(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let T=i.morphAttributes[P];T&&(h[P]=new Yn(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized))}let p=t*.5,y=Math.log10(1/t),_=Math.pow(10,y),d=p*_;for(let A=0;A<r;A++){let M=n?n.getX(A):A,P="";for(let C=0,T=o.length;C<T;C++){let D=o[C],Y=i.getAttribute(D),R=Y.itemSize;for(let S=0;S<R;S++)P+=`${~~(Y[f[S]](M)*_+d)},`}if(P in e)u.push(e[P]);else{for(let C=0,T=o.length;C<T;C++){let D=o[C],Y=i.getAttribute(D),R=i.morphAttributes[D],S=Y.itemSize,st=l[D],pt=h[D];for(let Ut=0;Ut<S;Ut++){let $=f[Ut],ot=m[Ut];if(st[ot](a,Y[$](M)),R)for(let yt=0,zt=R.length;yt<zt;yt++)pt[yt][ot](a,R[yt][$](M))}}e[P]=a,u.push(a),a++}}let x=i.clone();for(let A in i.attributes){let M=l[A];if(x.setAttribute(A,new Yn(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),A in h)for(let P=0;P<h[A].length;P++){let C=h[A][P];x.morphAttributes[A][P]=new Yn(C.array.slice(0,a*C.itemSize),C.itemSize,C.normalized)}}return x.setIndex(u),x}var Rd=new G(-.4,.85,.35).normalize();function $h(i,t,e=0,n=0,s=0){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.translate(e,n,s),r.computeVertexNormals();let a=new fn(t),o=r.attributes.normal,l=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let u=.62+.38*Math.max(0,o.getX(h)*Rd.x+o.getY(h)*Rd.y+o.getZ(h)*Rd.z);l[h*3]=a.r*u,l[h*3+1]=a.g*u,l[h*3+2]=a.b*u}return r.deleteAttribute("normal"),r.setAttribute("color",new Yn(l,3)),r}var si=(i,t,e,n,s,r,a)=>$h(new vi(i,t,e),n,s,r,a),Dg="#e2862b",pS="#f0c8a0",mS="#3b4a63",gS="#7c5b3c",Ug="#f3e6c4",zo="#466266",Og="#943f2d",Fg="#eee8d8",Ng="#2e6fd0",xS="#7a4fc9",Cd="#26282a";function yS(i){let t=new Tn;t.add(new Ze(ro([si(.3,.36,.19,Dg,0,.64,0),si(.22,.27,.1,gS,0,.66,.14),si(.08,.33,.1,"#d27a22",-.195,.625,0),si(.08,.33,.1,"#d27a22",.195,.625,0),$h(new Gi(.115,8,6),pS,0,.91,0),$h(new Vi(.17,.17,.025,10),Ug,0,.975,0),$h(new Vi(.09,.11,.08,10),Ug,0,1.02,0)]),i));let e=s=>{let r=new Ze(si(.11,.44,.13,mS,0,-.22,0),i);return r.position.set(s,.46,0),t.add(r),r},n=[e(-.075),e(.075)];return{group:t,px:34,real:1.65,base:[Dg,1,1],box:[-.32,-1.12,.32,.22],swing(s){n[0].rotation.x=s*.55,n[1].rotation.x=-s*.55}}}function _S(i){let t=new Tn;return t.add(new Ze(ro([si(.34,.27,1,Ng,0,.195,0),si(.352,.1,.8,zo,0,.255,.04),si(.3,.11,.02,zo,0,.25,-.505),si(.26,.09,.02,zo,0,.26,.505),si(.351,.025,.98,"#f7f5ee",0,.13,0),si(.28,.03,.86,"#d9e6f7",0,.345,.02),si(.36,.1,.14,Cd,0,.06,-.32),si(.36,.1,.14,Cd,0,.06,.32),si(.05,.03,.01,"#ffe9a8",-.11,.12,-.505),si(.05,.03,.01,"#ffe9a8",.11,.12,-.505)]),i)),{group:t,px:64,real:11,base:[Ng,1.05,1.55],pitch:!0,box:[-.55,-.5,.55,.28]}}function vS(i){let t=new Tn;return t.add(new Ze(ro([si(.3,.3,.8,Fg,0,.21,0),si(.312,.12,.7,zo,0,.25,0),si(.26,.1,.012,zo,0,.25,-.405),si(.26,.1,.012,zo,0,.25,.405),si(.32,.05,.84,Og,0,.385,0),si(.24,.06,.6,Cd,0,.03,0)]),i)),{group:t,px:64,real:13,base:[xS,.95,1.3],pitch:!0,box:[-.5,-.55,.5,.28]}}function MS(i){let t=new Tn;return t.add(new Ze(ro([si(.12,.07,.2,"#3e514c",0,-.035,0),si(.035,.24,.035,"#594937",0,-.19,0),si(.44,.38,.38,Og,0,-.5,0),si(.452,.14,.392,zo,0,-.46,0),si(.36,.04,.32,Fg,0,-.29,0)]),i)),{group:t,px:76,real:3.8,box:[-.3,-.12,.3,.72]}}function Bg(i){let t=new Tn;t.visible=!1,t.renderOrder=1e6,i.add(t);let e=new ls({vertexColors:!0,transparent:!0,fog:!1,toneMapped:!1}),n=new ls({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),s=(d,x,A)=>{let M=new fn(x),P=d.attributes.position.count,C=new Float32Array(P*4);for(let T=0;T<P;T++)C.set([M.r,M.g,M.b,A],T*4);return d.deleteAttribute("uv"),d.deleteAttribute("normal"),d.setAttribute("color",new Yn(C,4)),d},r=([d,x,A])=>new Ze(ro([s(new _h(.34,24),d,.32),s(new Mh(.34,.42,24),"#ffffff",.92)]).rotateX(-Math.PI/2).scale(x,1,A).translate(0,.005,0),n),a={walk:yS(e),bus:_S(e),funicular:vS(e),cable:MS(e)};for(let d of Object.values(a))d.group.rotation.order="YXZ",d.group.visible=!1,t.add(d.group),d.base&&d.group.add(r(d.base));let o=-1,l=d=>{let x=d.info.render.frame;x!==o&&(o=x,d.state.buffers.depth.setMask(!0),d.clearDepth())};t.traverse(d=>{d.isGroup?d.renderOrder=1e6:d.isMesh&&(d.onBeforeRender=l,d.renderOrder=d.material===e?1:0)});let h=null,u=0,f=null,m=0,p=0,y=0,_=new G;return{get visible(){return t.visible},get mode(){return h},show(d,x){d!==h&&(h&&(a[h].group.visible=!1),h=d,a[h].group.visible=!0,t.visible=!0,u=x)},hide(){h&&(a[h].group.visible=!1),t.visible=!1,h=null,f=null,p=0},update(d,x,A,M,P,C,T){if(!h)return;let D=a[h],Y=Math.min(1,(P-u)/320),R=Y<1?.35+.65*(1+2.2*(Y-1)**3+1.2*(Y-1)**2):1,S=Math.max(D.real,D.px/T);if(y=S*T,t.position.copy(d),t.scale.setScalar(S*R),x!==null)if(f===null)f=x;else{let st=Math.atan2(Math.sin(x-f),Math.cos(x-f));f+=st*Math.min(1,C*10)}p+=((M?1:0)-p)*Math.min(1,C*8),M&&(m+=C*Math.PI*2*2.3),D.group.rotation.set(D.pitch?Math.max(-.5,Math.min(.5,A)):0,-(f??0),h==="cable"?Math.sin(P/320)*.05*p:0),D.swing?.(Math.sin(m)*p)},screenBox(d,x,A){if(!t.visible||!h||(_.copy(t.position).project(d),_.z<-1||_.z>1))return null;let M=(_.x+1)/2*x,P=(1-_.y)/2*A,C=a[h].box,T=y;return[M+C[0]*T,P+C[1]*T,M+C[2]*T,P+C[3]*T]}}}var zg={walk:{name:"\u6B65\u884C",color:"#e2862b"},funicular:{name:"\u7F06\u8F66",color:"#7a4fc9"},cable:{name:"\u7D22\u9053",color:"#7a4fc9"},bus:{name:"\u666F\u4EA4\u8F66",color:"#2e6fd0"}},Pd={walk:1,funicular:1.3,cable:1.6,bus:2.5},bS={walk:1,funicular:1.3,cable:1.6,bus:2.4},SS='<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-7.5L14 16v5M8 12l2-4.5 3-.5 2.5 3.5L18 11M10.5 7.8 9 13"/></svg>',ES='<svg viewBox="0 0 24 24"><path d="M3 5.5 21 3M12 4.3V8M6.5 8h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16.5v-7A1.5 1.5 0 0 1 6.5 8zM5 12.5h14"/></svg>',wS='<svg viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="15" rx="2.5"/><path d="M4.5 11h15M8 18.5V21M16 18.5V21"/><circle cx="8.5" cy="15" r=".9"/><circle cx="15.5" cy="15" r=".9"/></svg>',Ld='<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',kg='<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',TS='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',Oa=i=>i>=1e3?`${(i/1e3).toFixed(1)} \u516C\u91CC`:`${Math.round(i/10)*10} \u7C73`;function tn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Hg(i){let{routes:t,world:e,camera:n,controls:s,hAt:r,realH:a=nt=>nt,fly:o,pose:l,cancelFlight:h,openPanel:u,closeSheetsForRoute:f,onFrame:m,isMobile:p,visibleRect:y}=i,_=document.querySelector("#route-list"),d=document.querySelector("#route-detail"),x=document.querySelector("#route-hud"),A=x.querySelector(".rh-stops"),M=x.querySelector(".rh-bar i"),P=new Tn;P.renderOrder=5,e.add(P);let C=[],T=null,D=[],Y=[],R=null,S=null,st=-1,pt=null,Ut=()=>{clearTimeout(pt),pt=null};function $(nt){let ft=nt.pts,Qt=[],ee=nt.mode==="cable"?22:2.6,ne=r(...ft[0])+ee,ht=r(...ft.at(-1))+ee,V=0,Dt=[];for(let re=1;re<ft.length;re++){let ce=Math.hypot(ft[re][0]-ft[re-1][0],ft[re][1]-ft[re-1][1]);Dt.push(ce),V+=ce}let Gt=0;for(let re=0;re<ft.length;re++)if(re>0){let[ce,De]=ft[re-1],[te,Ue]=ft[re],He=Dt[re-1],Ne=Math.max(1,Math.ceil(He/6));for(let on=1;on<=Ne;on++){let un=on/Ne,gn=ce+(te-ce)*un,Pn=De+(Ue-De)*un,Rn=Gt+He*un,Bn=r(gn,Pn)+2.6,ci=nt.mode==="cable"?Math.max(Bn+12,ne+(ht-ne)*(Rn/V)):Bn;Qt.push(new G(gn,ci,Pn))}Gt+=He}else Qt.push(new G(ft[0][0],nt.mode==="cable"?ne:r(...ft[0])+2.6,ft[0][1]));return Qt}function ot(nt,ft,Qt,ee={}){let ne=new Na;ne.setPositions(nt.flatMap(Dt=>[Dt.x,Dt.y,Dt.z]));let ht=new so({color:ft,linewidth:Qt,transparent:!0,opacity:ee.opacity??1,depthTest:ee.depthTest??!0,depthWrite:!1,dashed:!!ee.dashed,dashSize:9,gapSize:7});ht.resolution.set(innerWidth,innerHeight),C.push(ht);let V=new Yh(ne,ht);return ee.dashed&&V.computeLineDistances(),V.renderOrder=ee.order??5,V.frustumCulled=!1,P.add(V),V}addEventListener("resize",()=>{for(let nt of C)nt.resolution.set(innerWidth,innerHeight)});function yt(nt){zt();let ft=[];nt.legs.forEach((ne,ht)=>ne.parts.forEach(V=>{let Dt=zg[V.mode].color,Gt=V.mode!=="walk",re=V.segments||[{pts:V.pts,estimated:!1}];for(let ce of re){let De=$({...V,pts:ce.pts}),te=ce.estimated,Ue={dashed:Gt||te};ot(De,Dt,4,{...Ue,depthTest:!1,opacity:.38,order:4}),ot(De,"#ffffff",8.5,{...Ue,order:5}),ot(De,Dt,5,{...Ue,opacity:te?.75:1,order:6});for(let He of De)ft.push({p:He,mode:V.mode,leg:ht})}}));let Qt=new Map;nt.stops.forEach((ne,ht)=>{Qt.has(ne.place)||Qt.set(ne.place,{s:ne,idx:[]}),Qt.get(ne.place).idx.push(ht)});let ee=nt.stops.length-1;for(let{s:ne,idx:ht}of Qt.values()){let V=tn("div","maplabel route-stop"+(ht.includes(0)?" start":ht.includes(ee)?" end":"")),Dt=tn("button"),Gt=tn("span","rs-name",ne.n);Dt.type="button",Dt.title=ne.n,Dt.tabIndex=-1,Dt.append(tn("span","rs-num"+(ht.length>1?" multi":""),ht.map(De=>De+1).join("\xB7")),Gt),Dt.onclick=()=>Ie(ht[0]);let re=tn("i");V.append(Dt,re);let ce=new Fo(V);ce.center.set(.5,1),ce.position.set(ne.x,r(ne.x,ne.z)+9,ne.z),P.add(ce);for(let De of ht)D[De]=V;Y.push({box:V,b:Dt,name:Gt,stem:re,label:ce,lift:0,rank:ht.includes(0)||ht.includes(ee)?1:2+ht[0]/100})}$t="",R=ge(nt,ft),document.body.classList.add("route-on")}function zt(){for(let nt of[...P.children])P.remove(nt),nt.isLine2&&(nt.geometry.dispose(),nt.material.dispose()),nt.isCSS2DObject&&nt.element.remove();C.length=0,D=[],Y=[],R=null,document.body.classList.remove("route-on")}let $t="",St=0,Wt=null,oe=[],_e=-1e9,At=new G;function kt(nt){if(!Y.length)return!1;n.updateMatrixWorld();let ft=n.matrixWorld.elements.map(te=>te.toFixed(1)).join()+n.projectionMatrix.elements.join()+innerWidth+"x"+innerHeight+":"+st+":"+(et.mode??"");if(ft===$t&&nt-St<500)return!1;(!Wt||nt-_e>=500)&&(Wt=y(),oe=i.covers?.()??[],_e=nt),$t=ft,St=nt;let Qt=Wt,ee=innerWidth,ne=innerHeight,ht=[],V=[],Dt=D[st],Gt=(te,Ue)=>Ue.some(He=>te[0]<He[2]&&te[2]>He[0]&&te[1]<He[3]&&te[3]>He[1]),re=(te,Ue)=>[te[0]+Ue,te[1]+Ue,te[2]-Ue,te[3]-Ue],ce=[...Y].sort((te,Ue)=>(Ue.box===Dt)-(te.box===Dt)||te.rank-Ue.rank),De=et.screenBox(n,ee,ne);De&&ht.push(De);for(let te of ce){!te.bh&&te.b.offsetHeight&&(te.bw=te.b.offsetWidth,te.bh=te.b.offsetHeight,te.h=te.box.offsetHeight-te.lift,te.nw=te.name.offsetWidth,te.nh=te.name.offsetHeight),te.label.getWorldPosition(At).project(n),te.on=At.z>-1&&At.z<1;let Ue=te.bw||26,He=te.bh||26,Ne=(At.x+1)/2*ee,on=(1-At.y)/2*ne-(te.h||36)+He/2,un=Pn=>[Ne-Ue/2,on-Pn-He/2,Ne+Ue/2,on-Pn+He/2],gn=0;if(te.on){let Pn=un(0),Rn=ht.filter(ci=>Gt(re(Pn,6),[ci])),Bn=Rn.length?Math.max(...Rn.map(ci=>Pn[3]-ci[1]+2)):0;Bn&&Bn<=2*He+6&&un(Bn)[1]>=Qt.top&&!Gt(re(un(Bn),4),ht)&&!Gt(un(Bn),oe)&&(gn=Math.round(Bn))}te.dot=un(gn),te.on&&ht.push(te.dot),te.stemBox=te.on?[Ne-4,te.dot[3],Ne+4,(1-At.y)/2*ne+5]:null,te.stemBox&&V.push(te.stemBox),gn!==te.lift&&(te.lift=gn,te.stem.style.height=gn?`${10+gn}px`:""),te.box.classList.toggle("veiled",!!De&&te.on&&Gt([Ne-4,te.dot[3],Ne+4,(1-At.y)/2*ne+6],[De]))}for(let te of ce){let Ue=0;if(te.on){let He=te.nw||[...te.name.textContent].length*12+20,Ne=te.nh||22,[on,un,gn,Pn]=te.dot,Rn=(un+Pn)/2,Bn=[[gn+3,Rn-Ne/2,gn+3+He,Rn+Ne/2],[on-3-He,Rn-Ne/2,on-3,Rn+Ne/2]],ci=_n=>_n[0]>=Qt.left+4&&_n[2]<=Qt.right-4&&_n[1]>=Qt.top+2&&_n[3]<=Qt.bottom-2,Bs=V.filter(_n=>_n!==te.stemBox),cs=_n=>ci(_n)&&!Gt(_n,oe),Ln=Bn.findIndex(_n=>cs(_n)&&!Gt(_n,ht)&&!Gt(_n,Bs));Ln<0&&te.box===Dt&&(Ln=Bn.findIndex(_n=>cs(_n)&&!(De&&Gt(_n,[De]))),Ln<0&&(Ln=Bn.findIndex(cs)),Ln<0&&(Ln=Bn.findIndex(ci)),Ln<0&&(Ln=Math.max(0,Bn.findIndex(_n=>_n[0]>=0&&_n[2]<=ee)))),Ln>=0&&(Ue=Ln?-1:1,ht.push(Bn[Ln]))}te.box.classList.toggle("named",Ue!==0),te.box.classList.toggle("flip",Ue===-1)}return!0}function ge(nt,ft){let Qt=[],ee=[],ne=[],ht=0;ft.forEach((re,ce)=>{ce&&(ht+=re.p.distanceTo(ft[ce-1].p)/Pd[re.mode]),Qt.push(re.p),ee.push(ht),ne.push(re.mode)});let V=nt.stops.map((re,ce)=>{if(ce===0)return 0;let De=0,te=1/0,Ue=ft.findLastIndex(He=>He.leg===ce-1);for(let He=Math.max(0,Ue-40);He<=Ue;He++){let Ne=Math.hypot(Qt[He].x-re.x,Qt[He].z-re.z);Ne<te&&(te=Ne,De=He)}return ee[De]}),Dt=nt.legs.map((re,ce)=>ee[ft.findLastIndex(De=>De.leg===ce)]),Gt=[];for(let re=1;re<ft.length;re++)ft[re].mode!==ft[re-1].mode&&ft[re].leg===ft[re-1].leg&&Gt.push(ee[re-1]);return{pts:Qt,cum:ee,modes:ne,total:ht,stopAt:V,legEnd:Dt,switches:Gt}}function Re(nt,ft){let{pts:Qt,cum:ee}=nt,ne=0,ht=ee.length-1;if(ft<=0)return Qt[0].clone();if(ft>=ee[ht])return Qt[ht].clone();for(;ht-ne>1;){let Dt=ne+ht>>1;ee[Dt]<=ft?ne=Dt:ht=Dt}let V=(ft-ee[ne])/Math.max(1e-6,ee[ht]-ee[ne]);return Qt[ne].clone().lerp(Qt[ht],V)}function Pe(nt,ft){let{cum:Qt,modes:ee}=nt,ne=0,ht=Qt.length-1;if(ft>=Qt[ht])return ee[ht];for(;ht-ne>1;){let V=ne+ht>>1;Qt[V]<=ft?ne=V:ht=V}return ee[ht]}function Xe(nt){let ft=[];nt.legs.forEach(Ln=>Ln.parts.forEach(_n=>_n.pts.forEach(([zs,z],gt)=>{(gt%3===0||gt===_n.pts.length-1)&&ft.push([zs,z,8,0,0])}))),nt.stops.forEach(Ln=>ft.push([Ln.x,Ln.z,9,15,38]));let Qt=ft.length,ee=ft.reduce((Ln,_n)=>Ln+_n[0],0)/Qt,ne=ft.reduce((Ln,_n)=>Ln+_n[1],0)/Qt,ht=0,V=0,Dt=0;for(let[Ln,_n]of ft)ht+=(Ln-ee)**2,V+=(_n-ne)**2,Dt+=(Ln-ee)*(_n-ne);let Gt=Math.atan2(2*Dt,ht-V)/2*180/Math.PI;for(;Gt-25>90;)Gt-=180;for(;25-Gt>90;)Gt+=180;let re=52,ce=y(),De=innerWidth,te=innerHeight,Ue=22,He=16,Ne={w:ce.right-ce.left,h:ce.bottom-ce.top},on=(ce.left+ce.right)/2+ce.shiftX,un=(ce.top+ce.bottom)/2+ce.shiftY,gn=new Hi(43,De/te,1,6e4),Pn=new G,Rn=new G,Bn=new G,ci=ee,Bs=ne,cs=1600;for(let Ln=0;Ln<30;Ln++){let _n=l(ci,Bs,cs,Gt,re);gn.position.copy(_n.pos),gn.lookAt(_n.target),gn.updateMatrixWorld();let zs=1/0,z=-1/0,gt=1/0,Pt=-1/0;for(let[an,dn,ln,hn,Vn]of ft){Pn.set(an,(r(an,dn)+ln)*e.scale.y,dn).project(gn);let wi=(Pn.x+1)/2*De,Zn=(1-Pn.y)/2*te;zs=Math.min(zs,wi-hn),z=Math.max(z,wi+hn),gt=Math.min(gt,Zn-Vn),Pt=Math.max(Pt,Zn)}let Ft=Math.max((z-zs)/Math.max(80,Ne.w-2*Ue),(Pt-gt)/Math.max(60,Ne.h-2*He)),Lt=2*cs*Math.tan(43*Math.PI/360)/te,Le=(zs+z)/2-on,$e=(gt+Pt)/2-un;Rn.setFromMatrixColumn(gn.matrixWorld,0).setY(0).normalize(),Bn.setFromMatrixColumn(gn.matrixWorld,2).negate().setY(0).normalize();let en=Lt/Math.cos(re*Math.PI/180);if(ci+=(Rn.x*Le*Lt-Bn.x*$e*en)*.85,Bs+=(Rn.z*Le*Lt-Bn.z*$e*en)*.85,cs=Math.min(12e3,Math.max(250,cs*Math.min(1.8,Math.max(.55,Ft)))),Math.abs(Ft-1)<.01&&Math.abs(Le)<2&&Math.abs($e)<2)break}return l(ci,Bs,cs*1.06,Gt,re)}function Je(){if(ke(),!T)return;let nt=Xe(T);o(nt,1500)}function Ie(nt){if(!T)return;ke();let ft=T.stops[nt];o(l(ft.x,ft.z,T.id==="tiantai-classic"?420:260,25,55),1300),Be(nt)}function Be(nt){st=nt;for(let ft of new Set(D))ft.classList.toggle("active",ft===D[nt]);d.querySelectorAll(".rs-stop").forEach(ft=>ft.classList.toggle("active",+ft.dataset.i===nt)),Me()}let et=Bg(i.scene??e.parent??e),Se={walk:"\u6B65\u884C",bus:"\u4E58\u666F\u4EA4\u8F66",funicular:"\u4E58\u7F06\u8F66",cable:"\u4E58\u7D22\u9053"},ct={bus:"\u666F\u4EA4\u8F66",funicular:"\u7F06\u8F66",cable:"\u7D22\u9053"},ye=(nt,ft)=>ft==="walk"?`\u4E0B${nt==="bus"?"\u8F66":ct[nt]}\u6B65\u884C`:nt==="walk"?`\u4E58${ct[ft]}`:`\u6362\u4E58${ct[ft]}`;function Kt(){if(!T||!R)return;Ut(),h(),f(),s.stopMotion?.();let nt=Math.min(50,Math.max(22,R.total/90)),ft=T.id==="tiantai-classic"?430:250;S??={s:0,speed:R.total/nt,pause:1.2,stop:0,heading:null,dist:ft,camDist:ft},S.paused=!1,Be(S.stop),Me()}function ke(){Ut(),!(!S||S.paused)&&(S.paused=!0,Me())}function be(nt){if(S.pause>0)S.pause-=nt,S.pause<=0&&(S.switching=!1);else{let Ne=S.s,on=S.stop+1,un=on<R.stopAt.length?R.stopAt[on]:1/0,gn=Math.min(R.total,Ne+S.speed*nt),Pn=R.switches.find(Rn=>Rn>Ne&&Rn<=gn&&Rn<un);Pn!==void 0?(gn=Pn,S.pause=.8,S.switching=!0):gn>=un&&(gn=un,S.stop=on,S.pause=1.1),S.s=gn,S.stop===on&&Be(on)}let ft=Pe(R,S.s),Qt=Pd[ft];S.camDist+=(S.dist*bS[O()]-S.camDist)*Math.min(1,nt*.7);let ee=S.camDist/S.dist,ne=Re(R,S.s),ht=Re(R,S.s+Math.min(160*(S.speed/90),400*ee/Qt)),V=Math.atan2(ht.x-ne.x,-(ht.z-ne.z));S.heading===null&&(S.heading=V);let Dt=V-S.heading;Dt=Math.atan2(Math.sin(Dt),Math.cos(Dt)),S.heading+=Dt*Math.min(1,nt*1.6/ee);let Gt=ne.y*e.scale.y,re=57*Math.PI/180,ce=S.camDist,De=new G(ne.x,Gt,ne.z),te=De.clone().add(new G(-Math.sin(S.heading)*ce*Math.sin(re),ce*Math.cos(re),Math.cos(S.heading)*ce*Math.sin(re))),Ue=Math.min(1,nt*3.2*Qt/ee);s.target.lerp(De,Ue),n.position.lerp(te,Ue);let He=S.pause<=0&&S.stop+1<R.stopAt.length;He!==S.moving&&(S.moving=He,He&&(S.swapped=!1),Me()),le(S.s/R.total),S.s>=R.total&&S.pause<=0&&(S=null,Be(-1),Me(!0),pt=setTimeout(()=>{pt=null,u("routes"),d.scrollTop=0,Je()},400))}function O(){let nt=S.stop,ft=T.legs[nt];return ft&&nt>0&&S.s<=R.legEnd[nt-1]?ft.parts[0].mode:Pe(R,S.s)}let I=new G;function _t(nt,ft){let Qt=O();Qt!==S.mode&&(S.fromMode=S.mode,S.mode=Qt,S.swapped=!!S.fromMode,et.show(Qt,nt),Me());let ee=Re(R,S.s),ne=r(ee.x,ee.z);I.set(ee.x,(Qt==="cable"?Math.max(ee.y,ne+20):ne+2.6)*e.scale.y,ee.z);let ht=10/Pd[Qt],V=Re(R,Math.max(0,S.s-ht)),Dt=Re(R,Math.min(R.total,S.s+ht)),Gt=Math.hypot(Dt.x-V.x,Dt.z-V.z),re=Gt>1?Math.atan2(Dt.x-V.x,-(Dt.z-V.z)):null,ce=Gt>1?Math.atan2((Dt.y-V.y)*e.scale.y,Gt):0,De=innerHeight/(2*Math.max(1,n.position.distanceTo(I))*Math.tan(43*Math.PI/360));et.update(I,re,ce,!S.paused&&S.pause<=0,nt,ft,De)}m((nt,ft)=>{if(!S||!R){et.visible&&et.hide();return}let Qt=Math.min(ft,64)/1e3;S.paused||be(Qt),S&&_t(nt,Qt)}),s.addEventListener("gesturestart",ke);function me(nt){let ft=tn("button","route-card"+(nt.featured?" featured":""));return ft.type="button",ft.append(tn("span","rc-by",nt.by),tn("strong","",nt.name),tn("span","rc-meta",`${nt.duration} \xB7 \u6B65\u884C ${Oa(nt.walkM)} \xB7 \u722C\u5347 ${nt.climb} \u7C73`)),nt.fit&&ft.append(tn("span","rc-fit","\u9002\u5408\uFF1A"+nt.fit)),ft.append(tn("span","rc-path",nt.stops.map(Qt=>Qt.n).filter((Qt,ee,ne)=>ne.indexOf(Qt)===ee).join(" \u2192 "))),ft.onclick=()=>Qe(nt.id),ft}function de(){_.replaceChildren(...t.map(me))}function ue(nt){let ft=[],Qt=[],ee=[],ne=0;nt.legs.forEach((Ne,on)=>{ee.push({s:ne,i:on}),Ne.parts.forEach(un=>{if(un.mode==="bus")return;let gn=$(un);gn.forEach((Pn,Rn)=>{(Rn||!ft.length)&&(ft.length&&(ne+=Math.hypot(Pn.x-gn[Math.max(0,Rn-1)].x,Pn.z-gn[Math.max(0,Rn-1)].z)),ft.push(ne),Qt.push(a(Pn.y-2.6)))})})}),ee.push({s:ne,i:nt.stops.length-1});let ht=300,V=64,Dt=Math.min(...Qt),Gt=Math.max(...Qt),re=Math.max(40,Gt-Dt),ce=Ne=>Ne/Math.max(1,ne)*ht,De=Ne=>V-6-(Ne-Dt)/re*(V-16),te=ft.map((Ne,on)=>`${on?"L":"M"}${ce(Ne).toFixed(1)} ${De(Qt[on]).toFixed(1)}`).join(""),Ue=`<svg viewBox="0 0 ${ht} ${V}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-area" d="${te}L${ht} ${V}L0 ${V}Z"/><path class="pf-line" d="${te}"/>${ee.map(Ne=>{let on=ft.findIndex(gn=>gn>=Ne.s),un=De(Qt[Math.max(0,on===-1?Qt.length-1:on)]);return`<circle cx="${ce(Ne.s).toFixed(1)}" cy="${un.toFixed(1)}" r="3"/>`}).join("")}</svg>`,He=tn("div","route-profile");return He.innerHTML=Ue,He.append(tn("span","pf-hi",`${Math.round(Gt)} \u7C73`),tn("span","pf-lo",`${Math.round(Dt)} \u7C73`),tn("span","pf-cap","\u6CBF\u9014\u6D77\u62D4")),He}function We(nt){let ft=nt.parts.map(ht=>ht.mode==="walk"?`\u6B65\u884C${nt.minutesBy!=="\u4F30\u7B97"&&nt.parts.length===1?"\u7EA6 "+nt.minutes:"\u7EA6 "+ht.minutes} \u5206\u949F \xB7 ${Oa(ht.m)}${ht.up>=15?` \xB7 \u4E0A\u5761 ${ht.up} \u7C73`:ht.down>=15?` \xB7 \u4E0B\u5761 ${ht.down} \u7C73`:""}`:ht.mode==="bus"?`\u5750${ht.line}\u7EA6 ${ht.minutes} \u5206\u949F \xB7 ${Oa(ht.m)}`:`\u5750${ht.line}\u7EA6 ${ht.minutes} \u5206\u949F`),Qt=nt.parts.flatMap(ht=>ht.segments||[]).filter(ht=>ht.estimated).reduce((ht,V)=>ht+V.m,0),ee=nt.parts.at(-1)?.segments?.at(-1),ne=ee?.estimated?ee.m:0;return ft.join("\uFF0C\u518D")+(Qt>=1?` \xB7 \u542B\u7EA6 ${Oa(Qt)}\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF08\u672A\u6838\u5B9E\u901A\u884C${ne>=10?`\uFF0C\u672B\u6BB5\u7EA6 ${Oa(ne)}`:""}\uFF09`:"")}function Jt(nt){let ft=nt.parts.find(Qt=>Qt.mode!=="walk")?.mode;return ft==="bus"?wS:ft?ES:SS}function we(nt){d.replaceChildren();let ft=tn("div","route-top"),Qt=tn("button","route-back","\u5168\u90E8\u8DEF\u7EBF");Qt.type="button",Qt.onclick=rn,ft.append(Qt,tn("span","rc-by",nt.by));let ee=tn("div","route-stats"),ne=nt.walkMinutes>=60?`\u7EA6 ${(nt.walkMinutes/60).toFixed(1)} \u5C0F\u65F6`:`\u7EA6 ${nt.walkMinutes} \u5206\u949F`;for(let[Ue,He]of[[nt.duration,"\u5168\u7A0B"],[Oa(nt.walkM),"\u6B65\u884C"],[ne,"\u6B65\u884C\u7528\u65F6"],[`${nt.climb} \u7C73`,"\u7D2F\u8BA1\u722C\u5347"]]){let Ne=tn("span");Ne.append(tn("b","",Ue),tn("small","",He)),ee.append(Ne)}let ht=tn("div","route-actions"),V=tn("button","btn primary route-play");V.type="button",V.innerHTML=Ld,V.append("\u8DEF\u7EBF\u9884\u6F14"),V.onclick=()=>S&&!S.paused?ke():Kt();let Dt=tn("button","btn ghost");Dt.type="button",Dt.innerHTML=TS,Dt.append("\u770B\u5168\u7A0B"),Dt.onclick=Je,ht.append(V,Dt);let Gt=tn("ol","route-steps");nt.stops.forEach((Ue,He)=>{let Ne=tn("li","rs-stop");Ne.dataset.i=He;let on=tn("button");on.type="button",on.onclick=()=>Ie(He),on.append(tn("span","rs-num",String(He+1)),tn("strong","",Ue.n)),Ue.note&&on.append(tn("small","",Ue.note)),Ne.append(on),Gt.append(Ne);let un=nt.legs[He];if(un){let gn=tn("li","rs-leg"),Pn=tn("span","rs-icon");Pn.innerHTML=Jt(un);let Rn=tn("span","rs-leg-text",We(un));un.note&&Rn.append(tn("em","",un.note)),gn.append(Pn,Rn),Gt.append(gn)}});let re=tn("ul","route-tips");for(let Ue of nt.tips)re.append(tn("li","",Ue));let ce=tn("details","more");ce.append(tn("summary","","\u8D44\u6599\u4E0E\u4F9D\u636E")),ce.append(tn("p","","\u7EBF\u8DEF\u6CBF\u5730\u56FE\u4E0A\u7684\u6B65\u9053\u3001\u53F0\u9636\u548C\u8857\u9053\u7ED8\u5236\uFF1B\u5730\u56FE\u7F3A\u5931\u5904\u3001\u70B9\u4F4D\u5230\u8DEF\u7F51\u3001\u7A7F\u8FC7\u5E7F\u573A\u548C\u5317\u95E8\u95E8\u697C\u7B49\u5F3A\u5236\u8FDE\u63A5\u6BB5\u6309\u76F4\u7EBF\u793A\u610F\uFF08\u865A\u7EBF\uFF09\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6216\u5DF2\u6838\u5B9E\u53EF\u901A\u884C\u9053\u8DEF\uFF0C\u8BF7\u4EE5\u73B0\u573A\u9053\u8DEF\u4E3A\u51C6\u3002\u6B65\u884C\u65F6\u95F4\u6309\u8DDD\u79BB\u548C\u5761\u5EA6\u4F30\u7B97\uFF08\u53F0\u9636\u7528\u65F6\u589E\u52A0\u4E09\u6210\uFF09\uFF0C\u6BCF\u4E2A\u4EBA\u5FEB\u6162\u4E0D\u540C\uFF1B\u6807\u201C\u4E1A\u4E3B\u63D0\u4F9B\u201D\u7684\u4E3A\u5C45\u4E4B\u6797\u4E1A\u4E3B\u7ED9\u51FA\u7684\u65F6\u95F4\u3002\u7F06\u8F66\u3001\u7D22\u9053\u548C\u666F\u4EA4\u8F66\u7684\u4E58\u5750\u65F6\u95F4\u6309\u7EBF\u8DEF\u957F\u5EA6\u4F30\u7B97\uFF0C\u4E0D\u542B\u6392\u961F\u3002\u5F00\u653E\u548C\u8FD0\u884C\u65F6\u95F4\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6\u3002"));let De=tn("div","links");for(let Ue of nt.sources)if(Ue.url){let He=tn("a","",Ue.name);He.href=Ue.url,He.target="_blank",He.rel="noopener",De.append(He)}else De.append(tn("span","",Ue.name));ce.append(De);let te=tn("p","route-summary route-legend","\u6A59\u8272\u5B9E\u7EBF\uFF1A\u5730\u56FE\u6B65\u9053\uFF1B\u6A59\u8272\u865A\u7EBF\uFF1A\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF0C\u672A\u6838\u5B9E\u53EF\u901A\u884C\uFF1B\u84DD\uFF0F\u7D2B\u865A\u7EBF\uFF1A\u4E58\u8F66\u6BB5\uFF08\u5176\u4E2D\u76F4\u7EBF\u63A5\u9A73\u89C1\u884C\u7A0B\u63D0\u793A\uFF09\u3002");d.append(ft,tn("h3","route-title",nt.name),ee,ht,te,tn("p","route-summary",nt.summary),ue(nt),Gt,tn("h4","","\u51FA\u53D1\u524D\u770B\u770B"),re,ce),d.scrollTop=0}function Qe(nt){let ft=t.find(ee=>ee.id===nt);if(!ft)return;ke(),S=null,T=ft,st=-1,u("routes"),_.hidden=!0,d.hidden=!1,we(ft),yt(ft),yn(ft),W="",Me();let Qt=Xe(ft);o(Qt,1600),d.focus?.({preventScroll:!0})}function rn(){let nt=T,ft=d.contains(document.activeElement);ke(),h(),S=null,T=null,zt(),A.replaceChildren(),d.hidden=!0,_.hidden=!1,Me(),ft&&nt&&_.children[t.indexOf(nt)]?.focus?.({preventScroll:!0})}function pe(nt){let ft=nt.parts.find(Qt=>Qt.mode!=="walk");return`${ft?zg[ft.mode].name:"\u6B65\u884C"} ${nt.minutes} \u5206\u949F`}function yn(nt){A.replaceChildren(),nt.stops.forEach((ft,Qt)=>{let ee=tn("li","rh-stop"+(Qt===0?" start":Qt===nt.stops.length-1?" end":""));ee.dataset.i=Qt;let ne=tn("button");ne.type="button",ne.onclick=()=>Ie(Qt),ne.append(tn("span","rs-num",String(Qt+1)),tn("span","rh-name",ft.n)),ee.append(ne),A.append(ee);let ht=nt.legs[Qt];if(ht){let V=tn("li","rh-leg");V.dataset.i=Qt;let Dt=tn("span","rs-icon");Dt.innerHTML=Jt(ht),V.append(Dt,tn("span","",pe(ht))),A.append(V)}})}let W="";function le(nt){M.style.transform=`scaleX(${Math.max(0,Math.min(1,nt)).toFixed(4)})`}function Me(nt){i.onPlaybackChange?.();let ft=!!S&&!S.paused,Qt=ft?"\u6682\u505C\u9884\u6F14":S?"\u7EE7\u7EED\u9884\u6F14":"\u8DEF\u7EBF\u9884\u6F14",ee=d.querySelector(".route-play");if(ee&&(ee.innerHTML=ft?kg:Ld,ee.append(Qt)),!T){x.hidden=!0;return}let ne=T.stops.length,ht=S?S.stop:st,V=!!S?.moving,Dt=T.stops[Math.max(0,ht)],Gt=T.stops[ht+1];x.querySelector("b").textContent=T.short;let re=(te,Ue,He)=>{let Ne=tn("span","rh-where",te),on=Ue?He?[tn("span","rh-note",Ue),Ne]:[Ne,tn("span","rh-note",Ue)]:[Ne];S?.paused&&on.unshift(tn("span","rh-note","\u5DF2\u6682\u505C \xB7\xA0")),x.querySelector("small").replaceChildren(...on)};S?V&&Gt?re(`${Se[S.mode]??"\u6B63\u5728"}\u524D\u5F80 ${Gt.n}`):S.switching&&Gt?re(`\xA0\xB7 \u524D\u5F80 ${Gt.n}`,ye(S.fromMode,S.mode),!0):re(ht===0?`\u4ECE ${Dt.n} \u51FA\u53D1`:`${ht+1}/${ne} \u5230\u8FBE ${Dt.n}`,S.swapped?`\xA0\xB7 ${ye(S.fromMode,S.mode)}`:""):re(ht>=0?`${ht+1}/${ne} \xB7 ${Dt.n}`:nt?"\u9884\u6F14\u5B8C\u6BD5 \xB7 \u53EF\u518D\u770B\u4E00\u6B21":`${ne} \u7AD9 \xB7 ${T.duration} \xB7 \u70B9 \u25B6 \u5F00\u59CB\u9884\u6F14`);let ce=x.querySelector(".rh-play");ce.innerHTML=ft?kg:Ld,ce.setAttribute("aria-label",Qt),x.hidden=!1,x.classList.toggle("playing",ft),x.classList.toggle("live",!!S);for(let te of A.children){let Ue=+te.dataset.i,He=te.classList.contains("rh-stop");te.classList.toggle("done",!!nt||Ue<ht),He?(te.classList.toggle("current",Ue===ht),te.classList.toggle("next",!!S&&Ue===ht+1)):te.classList.toggle("moving",V&&Ue===ht)}le(S?S.s/R.total:nt?1:ht>=0&&R?R.stopAt[ht]/R.total:0);let De=`${T.id}:${ht}:${!!S}`;if(De!==W&&x.offsetParent){W=De;let te=A.querySelector(`.rh-stop[data-i="${Math.max(0,ht)}"]`);if(te){let Ue=parseFloat(globalThis.getComputedStyle?.(A).paddingLeft??12);A.scrollTo?.({left:Math.max(0,te.offsetLeft-Ue),behavior:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}}return x.querySelector(".rh-play").onclick=()=>S&&!S.paused?ke():Kt(),x.querySelector(".rh-list").onclick=()=>{ke(),u("routes")},x.querySelector(".rh-close").onclick=rn,addEventListener("keydown",nt=>{nt.key==="Escape"&&S&&ke()}),de(),{open:Qe,close:rn,stopPreview:ke,startPreview:Kt,updateLabels:kt,get labelObjects(){return Y.map(nt=>nt.label)},get active(){return T},get previewing(){return!!S&&!S.paused},get canResume(){return!!S?.paused}}}var AS={\u53F2\u6599:"history",\u4FE1\u4EF0:"belief",\u4F20\u8BF4:"legend",\u5EFA\u7B51:"building",\u5730\u8C8C:"building",\u63D0\u793A:"tip"};function $n(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Id(i){return $n("span","kind k-"+(AS[i]||"tip"),i)}var RS=i=>/^1\d{10}$/.test(i)?`${i.slice(0,3)} ${i.slice(3,7)} ${i.slice(7)}`:i;function Vg(i){let t=$n("p","guide-src");return t.append($n("span","","\u6765\u6E90\uFF1A")),i.forEach((e,n)=>{let s=$n("a","",e.name);s.href=e.url,s.target="_blank",s.rel="noopener",t.append(s),n<i.length-1&&t.append("\uFF1B")}),t}function Gg(i){let t=$n("dl","guide-rows");for(let[e,n]of i)t.append($n("dt","",e),$n("dd","",n));return t}function Wg(i,t){let e=i.guide;if(!e){t.replaceChildren($n("p","empty","\u6E38\u89C8\u987B\u77E5\u6682\u65F6\u6CA1\u6709\u52A0\u8F7D\uFF0C\u5237\u65B0\u9875\u9762\u518D\u8BD5\u3002"));return}t.replaceChildren($n("p","guide-intro",`\u51FA\u53D1\u524D\u770B\u770B \xB7 \u5B98\u65B9\u8D44\u6599 ${e.verified} \u6838\u9A8C`));for(let r of e.sections){let a=$n("details","guide-sec"),o=$n("summary"),l=$n("div","guide-body");a.dataset.id=r.id,o.append($n("b","",r.title),$n("small","",r.teaser)),a.append(o,l);for(let[h,u]of r.paras||[]){let f=$n("p","story");f.append(Id(h),u),l.append(f)}if(r.rows?.length&&l.append(Gg(r.rows)),r.transitHours&&i.transit&&l.append($n("h4","","\u8FD0\u8425\u65F6\u95F4"),Gg([...i.transit.routes.map(h=>[h.name,h.hours]),...i.transit.cableways.map(h=>[h.name,h.hours+(h.phone?` \xB7 \u54A8\u8BE2 ${h.phone}`:"")])])),r.items?.length){let h=$n("ul","guide-list");for(let u of r.items)h.append($n("li","",u));l.append(h)}if(r.phones?.length){let h=$n("ul","guide-phones");for(let[u,f,m]of r.phones){let p=$n("li"),y=$n("span","nums");for(let _ of f){let d=$n("a","",RS(_));d.href="tel:"+_.replace(/\D/g,""),y.append(d)}p.append($n("span","who",u),y),m&&p.append($n("small","",m)),h.append(p)}l.append(h)}r.note&&l.append($n("p","guide-note",r.note)),r.sources?.length&&l.append(Vg(r.sources)),t.append(a)}let n=$n("div","guide-data");n.append(Vg([{name:"\xA9 OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},{name:"Overture Maps Foundation",url:"https://docs.overturemaps.org/attribution/"}]));let s=$n("button","","\u5730\u56FE\u6570\u636E\u6765\u6E90\u4E0E\u7CBE\u5EA6\u8BF4\u660E");s.id="guide-data",s.type="button",n.append(s),t.append(n)}function Xg(i,t){if(i?.model?.kind!=="entrance-checkpoint")return null;let[e,n]=i.model.front,s=Math.hypot(e,n),r=e/s,a=n/s,o=[i.x,i.z],l=t(...o)+.55,h=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),u=(y,_)=>{let d=y-o[0],x=_-o[1];return[d*a-x*r,d*r+x*a]};return{origin:o,floor:l,fx:r,fz:a,local:u,world:(y,_)=>[o[0]+y*a+_*r,o[1]-y*r+_*a],outer:{x:18,z:14},height:(y,_,d)=>{if(Math.abs(y-o[0])>32||Math.abs(_-o[1])>32)return d;let[x,A]=u(y,_),M=(1-h((Math.abs(x)-10.3)/7.7))*(1-h((Math.abs(A)-6.2)/7.8));if(!M)return d;let P=l-.14-Math.min(.9,Math.max(0,A-2.7)*.45);return d+(P-d)*M},rotation:Math.atan2(r,a),viewAzimuth:Math.atan2(-r,a)*180/Math.PI}}function qg(i,t,e,n,s){let r=[],a=[],o=[],l=i.outer.x*2,h=i.outer.z*2;for(let m=0;m<=h;m++)for(let p=0;p<=l;p++){let[y,_]=i.world(p-i.outer.x,m-i.outer.z);r.push(y,i.height(y,_,t(y,_)),_),a.push((y+e/2)/e,1-(_+n/2)/n)}for(let m=0;m<h;m++)for(let p=0;p<l;p++){let y=m*(l+1)+p,_=y+1,d=y+l+1,x=d+1;o.push(y,d,_,_,d,x)}let u=new An;u.setAttribute("position",new Ke(r,3)),u.setAttribute("uv",new Ke(a,2)),u.setIndex(o),u.computeVertexNormals();let f=new Ze(u,s);return f.receiveShadow=!0,f}function CS(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff322b",t.font='700 76px "PingFang SC",sans-serif',t.shadowColor="#ef1d16",t.shadowBlur=3,t.fillText("\u4E5D\u534E\u5C71\u98CE\u666F\u533A\u6B22\u8FCE\u60A8",512,48),t.shadowBlur=0,t.fillStyle="#d9cd8f",t.font='700 174px "Kaiti SC","STKaiti","Songti SC",serif',["\u4E5D","\u83EF","\u5C71"].forEach((n,s)=>t.fillText(n,s*224+112,208));let e=new es(i);return e.colorSpace=On,e.anisotropy=4,new ls({map:e,transparent:!0,alphaTest:.16,side:mn,toneMapped:!1})}function Yg(i,t,{signs:e=!0}={}){let n=new Tn;n.position.set(i.origin[0],i.floor,i.origin[1]),n.rotation.y=i.rotation,n.userData.landmark="\u666F\u533A\u68C0\u7968\u53E3";let s=new vi(1,1,1),r=t("#40332d"),a=t("#373c3a"),o=t("#b9b2a4"),l=t("#9caeae"),h=t("#192626"),u=t("#e5dfcb"),f=t("#658b90"),m=t("#205b9c"),p=(y,_,d,x,A,M,P)=>{let C=new Ze(s,P);return C.position.set(y,_+A/2,d),C.scale.set(x,A,M),C.castShadow=C.receiveShadow=!0,n.add(C),C};p(0,-.3,-.65,19.2,.3,7.5,o);for(let y=0;y<5;y++)p(0,-1.3,3.3+y*.4,19.2,1.3-(y+1)*.18,.4,o);p(0,-1.16,5.65,19.2,.15,1.1,o);for(let y of[-9.1,-4.2,4.2,9.1]){let _=Math.abs(y)<5?5.4:4.65;p(y,0,2.7,.7,.8,.7,o),p(y,.8,2.7,.46,_-.8,.46,r),p(y,0,-3.7,.38,3.9,.38,r)}p(0,3.85,-.5,18.8,.2,6.6,a);for(let[y,_,d]of[[0,9.6,5.4],[-6.9,5.7,4.65],[6.9,5.7,4.65]])p(y,d-.35,2.7,_-.6,.35,.5,r),p(y,d,2.8,_,.28,1.65,a);p(0,3.65,2.7,18.4,.23,.32,r),p(0,4.32,3.025,7.95,.93,.18,r),p(0,4.39,3.125,7.72,.78,.035,h);for(let y of[-2.85,0,2.85])p(y,5.68,2.7,.065,1.08,.065,h);for(let y of[-3.1,-1.1,.9,2.9])p(y,0,.35,.38,.98,1.55,l),p(y,.98,.35,.4,.1,1.6,h);for(let y of[-8.5,-5.6]){for(let _ of[-3.1,-.6,1.9])p(y,0,_,.065,1.05,.065,h);p(y,1,-.6,.07,.085,5.2,h)}if(p(6.6,0,-.5,3.7,2.65,4.7,u),p(6.6,1.02,1.867,3.38,1.34,.04,f),p(4.73,1.02,-.5,.04,1.34,4.34,f),p(6.6,1,1.904,.09,1.4,.07,r),p(6.6,2.65,-.5,4,.19,4.95,a),p(5.55,0,2.35,.82,1.68,.6,m),p(5.55,1,2.66,.65,.48,.035,u),p(5.55,1.08,2.688,.44,.27,.018,h),e){let y=CS(),_=(d,x,A,M,P,C,T,D,Y)=>{let R=new ts(M,P),S=R.attributes.uv;for(let pt=0;pt<S.count;pt++)S.setXY(pt,(C+S.getX(pt)*D)/1024,1-(T+(1-S.getY(pt))*Y)/512);let st=new Ze(R,y);st.position.set(d,x,A),n.add(st)};_(0,4.8,3.152,7.35,.69,0,0,1024,96),[-2.85,0,2.85].forEach((d,x)=>_(d,6.55,2.74,1.85,1.85,x*224,112,224,208))}return n.userData.checkpoint={width:19.2,depth:10.65,height:7.5,steps:5,validators:4,approximateDimensions:!0},n}function $g(i,t,e){let{width:n,depth:s,front:r}=i,[a,o]=r,l=(Ut,$)=>[i.x+o*Ut+a*$,i.z-a*Ut+o*$],h=-1/0;for(let Ut=-n/2;Ut<=n/2;Ut+=.5)for(let $=-s/2;$<=s/2;$+=.5)h=Math.max(h,t(...l(Ut,$)));h+=.12;let u=new Tn;u.position.set(i.x,h,i.z),u.rotation.y=Math.atan2(a,o),u.userData.modelId=i.id,u.userData.halfCourt={width:n,depth:s,baskets:1,approximateDimensions:!0};let f=[[-n/2,-s/2],[n/2,-s/2],[n/2,s/2],[-n/2,s/2]],m=[];for(let Ut=0;Ut<4;Ut++){let $=f[Ut],ot=f[(Ut+1)%4],yt=Math.ceil(Math.hypot(ot[0]-$[0],ot[1]-$[1]));for(let zt=0;zt<yt;zt++){let $t=$.map((_e,At)=>_e+(ot[At]-_e)*zt/yt),St=$.map((_e,At)=>_e+(ot[At]-_e)*(zt+1)/yt),Wt=t(...l(...$t))-h-.08,oe=t(...l(...St))-h-.08;m.push($t[0],0,$t[1],St[0],0,St[1],$t[0],Wt,$t[1],St[0],0,St[1],St[0],oe,St[1],$t[0],Wt,$t[1])}}let p=new An;p.setAttribute("position",new Ke(m,3)),p.computeVertexNormals();let y=new Ze(p,e("#96968a",{side:mn}));y.castShadow=y.receiveShadow=!0,u.add(y);let _=document.createElement("canvas");_.width=_.height=512;let d=_.getContext("2d"),x=512/n;d.scale(x,512/s),d.translate(n/2,s/2),d.fillStyle="#78947a",d.fillRect(-n/2,-s/2,n,s),d.fillStyle="#537f91",d.fillRect(-5.75,-5,11.5,10),d.fillStyle="#b8785d",d.fillRect(-1.8,-5,3.6,4),d.strokeStyle="#f5f0df",d.lineWidth=.075,d.strokeRect(-5.75,-5,11.5,10),d.strokeRect(-1.8,-5,3.6,4),d.beginPath(),d.arc(0,-1,1.5,0,Math.PI),d.stroke(),d.save(),d.setLineDash([.2,.2]),d.beginPath(),d.arc(0,-1,1.5,Math.PI,2*Math.PI),d.stroke(),d.restore(),d.beginPath(),d.moveTo(-4.5,-5),d.lineTo(-4.5,-3.95),d.arc(0,-3.95,4.5,Math.PI,0,!0),d.lineTo(4.5,-5),d.stroke(),d.beginPath(),d.arc(0,5,1.2,Math.PI,2*Math.PI),d.stroke();let A=new es(_);A.colorSpace=On,A.anisotropy=4;let M=new Ze(new ts(n,s).rotateX(-Math.PI/2),e("#ffffff",{map:A}));M.position.y=.01,M.receiveShadow=!0,u.add(M);let P=new Tn;P.name="single-basket",u.add(P);let C=new vi(1,1,1),T=e("#42695c"),D=e("#e5e5db"),Y=e("#58605a"),R=(Ut,$,ot,yt,zt,$t,St)=>{let Wt=new Ze(C,St);return Wt.position.set(Ut,$+zt/2,ot),Wt.scale.set(yt,zt,$t),Wt.castShadow=Wt.receiveShadow=!0,P.add(Wt),Wt};R(0,0,-5.2,.65,.15,.55,Y),R(0,.15,-5.2,.2,3.45,.2,T),R(0,3.42,-4.75,.16,.16,1.05,T),R(0,2.82,-4.3,1.84,1.09,.1,Y),R(0,2.86,-4.24,1.76,1.01,.025,D);for(let Ut of[-.3,.3])R(Ut,3.05,-4.22,.035,.45,.015,Y);for(let Ut of[3.05,3.465])R(0,Ut,-4.22,.635,.035,.015,Y);let S=new Ze(new Ca(.225,.035,6,20),e("#ce603b"));S.rotation.x=Math.PI/2,S.position.set(0,3.05,-3.98),S.castShadow=!0,P.add(S);let st=[];for(let Ut=0;Ut<10;Ut++){let $=Ut*Math.PI/5,ot=(Ut+1)*Math.PI/5;st.push(.225*Math.cos($),3.04,-3.98+.225*Math.sin($),.14*Math.cos(ot),2.63,-3.98+.14*Math.sin(ot)),st.push(.14*Math.cos($),2.63,-3.98+.14*Math.sin($),.14*Math.cos(ot),2.63,-3.98+.14*Math.sin(ot))}let pt=new An;return pt.setAttribute("position",new Ke(st,3)),P.add(new Co(pt,new no({color:"#e8e1cb"}))),u}function Zg(i,{cellSize:t=400,enterDistance:e=2100,exitDistance:n=2500}={}){let s=i.geometry,r=s.attributes.position,a=s.index;if(Array.isArray(i.material)||s.groups.length||!r)return null;let o=a?a.count:r.count,l=new Map,h=new G;for(let y=0;y<o;y+=3){let _=a?a.getX(y):y,d=a?a.getX(y+1):y+1,x=a?a.getX(y+2):y+2,A=(r.getX(_)+r.getX(d)+r.getX(x))/3,M=(r.getZ(_)+r.getZ(d)+r.getZ(x))/3,P=Math.floor(A/t)+","+Math.floor(M/t),C=l.get(P);C||(C={indices:[],box:new Qi},l.set(P,C)),C.indices.push(_,d,x);for(let T of[_,d,x])C.box.expandByPoint(h.fromBufferAttribute(r,T))}let u=[];for(let{indices:y,box:_}of l.values()){let d=new An;for(let[P,C]of Object.entries(s.attributes))d.setAttribute(P,C);d.setIndex(y);let x=_.getCenter(new G),A=0;for(let P of y)A=Math.max(A,h.fromBufferAttribute(r,P).distanceToSquared(x));d.boundingBox=_,d.boundingSphere=new gs(x,Math.sqrt(A));let M=new Ze(d,i.material);M.castShadow=i.castShadow,M.receiveShadow=i.receiveShadow,M.renderOrder=i.renderOrder,M.layers.mask=i.layers.mask,M.matrixAutoUpdate=!1,M.visible=!1,M.raycast=()=>{},i.add(M),u.push(M)}let f={...s.drawRange},m=i.raycast;i.raycast=function(y,_){if(!this.visible)return;let{start:d,count:x}=s.drawRange;s.setDrawRange(f.start,f.count);try{m.call(this,y,_)}finally{s.setDrawRange(d,x)}};let p=!1;return{mesh:i,chunks:u,get near(){return p},update(y){let _=p?y<n:y<e;if(_===p)return!1;p=_,s.setDrawRange(f.start,p?0:f.count);for(let d of u)d.visible=p;return!0}}}function PS(i){let t=i.filter(s=>Number.isFinite(s)&&s>0).sort((s,r)=>s-r);if(!t.length)return{mean:0,p90:0,slow:!1,fast:!1};let e=t.reduce((s,r)=>s+r,0)/t.length,n=t[Math.min(t.length-1,Math.floor(t.length*.9))];return{mean:e,p90:n,slow:e>34||n>50,fast:e<19.5&&n<24}}var Zh=class{constructor(t){this.setCeiling(t,!0)}setCeiling(t,e=!1){this.ceiling=t,this.floor=Math.min(1,t),this.limit=e?t:Math.max(this.floor,Math.min(this.limit,t)),e&&(this.holdUntil=0,this.recoverAfter=0)}pixelRatio(t=!1){return t?this.ceiling:this.limit}observe(t,e){let n=PS(t);if(!n.mean||e<this.holdUntil)return{...n,action:"hold"};let s="hold";return n.slow?(this.recoverAfter=e+15e3,this.limit>this.floor+.01?(this.limit=Math.max(this.floor,Math.round((this.limit-.25)*100)/100),this.holdUntil=e+2500,s="resolution-down"):s="tier-down"):n.fast&&e>=this.recoverAfter&&this.limit<this.ceiling-.01&&(this.limit=Math.min(this.ceiling,Math.round((this.limit+.25)*100)/100),this.holdUntil=e+4e3,this.recoverAfter=e+15e3,s="resolution-up"),{...n,action:s}}};var Jg="button,a,input,select,textarea,label,summary";function jg({compact:i,closePanel:t=null}){let e=C=>document.querySelector(C),n=e("#panel"),s=e("#card"),r=e("#settings"),a=r?.querySelector(".settings-wrap"),o=0,l=()=>{dispatchEvent(new Event("sheetchange")),clearTimeout(o),o=setTimeout(()=>dispatchEvent(new Event("sheetchange")),500)},h=[{el:n,watch:n,grow:!0,open:()=>!n.classList.contains("closed"),close:()=>t?t():e("#panel-close")?.click(),grab:(C,T)=>C.closest(".sheet-grip")?"grip":C.closest(Jg)?null:T<24?"grip":C.closest(".panel-head")?"head":null},{el:s,watch:s,grow:!0,open:()=>s.classList.contains("show"),close:()=>s.querySelector(":scope > .close")?.click(),grab:(C,T)=>C.closest("button,input,select,textarea,label,summary")?null:T<24?"grip":C.closest(".card-head")?C.closest("a")?null:"head":C.closest(".card-hero")?"hero":null},{el:a,watch:r,grow:!1,open:()=>!r.classList.contains("collapsed"),close:()=>e("#settings-toggle")?.click(),grab:(C,T)=>C.closest(Jg)?null:T<24||C.closest(".settings-head")?"head":null}].filter(C=>C.el&&C.watch),u=C=>C.open()&&i()&&C.el.offsetWidth>innerWidth*.6,f=null,m=0,p=C=>{C.style.transition="",C.style.transform=""},y=C=>{try{f.s.el.setPointerCapture(C.pointerId)}catch{}},_=()=>{let C=f.trail[0],T=f.trail[f.trail.length-1];return T[0]>C[0]?(T[1]-C[1])/(T[0]-C[0]):0},d=C=>{let T=C.timeStamp;for(f.trail.push([T,C.clientY]);f.trail.length>2&&T-f.trail[0][0]>100;)f.trail.shift()};function x(C,T){if(T.isPrimary&&T.button===0&&(m=0),f||!T.isPrimary||T.button!==0||!(T.target instanceof Element)||!u(C))return;let D=C.grab(T.target,T.clientY-C.el.getBoundingClientRect().top);D&&(f={s:C,kind:D,id:T.pointerId,x0:T.clientX,y0:T.clientY,drag:!1,trail:[[T.timeStamp,T.clientY]],expanded:C.el.classList.contains("expanded")},D!=="hero"&&y(T))}function A(C){if(!f||C.pointerId!==f.id)return;let T=C.clientX-f.x0,D=C.clientY-f.y0;if(!f.drag){if(Math.hypot(T,D)<8)return;if(f.kind==="hero"&&Math.abs(D)<=Math.abs(T)){f=null;return}f.drag=!0,y(C),f.s.el.style.transition="none"}d(C);let Y=f.s.grow&&!f.expanded,R=D>=0?D:Y?D>-40?D:Math.max(-64,-40+(D+40)*.2):Math.max(-40,D*.35);f.s.el.style.transform=`translateY(${R}px)`}function M(C){if(!f||C.pointerId!==f.id)return;let{s:T,kind:D,drag:Y,expanded:R}=f;if(!Y){f=null,D==="grip"&&T.grow&&(m=performance.now()+350,T.el.classList.toggle("expanded"),l());return}d(C);let S=C.clientY-f.y0,st=_(),pt=T.el.offsetHeight;f=null,p(T.el),S>0&&(S>90||st>.6)?R&&T.grow&&S<=pt*.45?(T.el.classList.remove("expanded"),l()):T.close():S<0&&T.grow&&!R&&(S<-50||st<-.5)&&(T.el.classList.add("expanded"),l()),m=performance.now()+350}function P(C){!f||C.pointerId!==f.id||(f.drag&&p(f.s.el),f=null)}for(let C of h){C.el.addEventListener("pointerdown",Y=>x(C,Y)),C.el.addEventListener("pointermove",A),C.el.addEventListener("pointerup",M),C.el.addEventListener("pointercancel",P),C.el.addEventListener("click",Y=>{Y.detail===0&&!Y.pointerType||performance.now()<m&&(m=0,Y.preventDefault(),Y.stopPropagation())},!0),C.el.addEventListener("dragstart",Y=>{f?.s===C&&Y.preventDefault()}),C.grow||C.el.addEventListener("touchmove",Y=>{f?.s===C&&f.kind!=="hero"&&Y.preventDefault()},{passive:!1});let T=C.open(),D=0;new MutationObserver(()=>{let Y=C.open();Y!==T&&(T=Y,clearTimeout(D),Y?D&&(D=0,C.el.classList.remove("expanded"),l()):(f?.s===C&&(p(C.el),f=null),C.el.classList.contains("expanded")&&(D=setTimeout(()=>{D=0,C.open()||(C.el.classList.remove("expanded"),l())},480))))}).observe(C.watch,{attributes:!0,attributeFilter:["class"]})}}var Zt=i=>document.querySelector(i),Yi=i=>[...document.querySelectorAll(i)],Jh={get(i){try{return localStorage.getItem("jiuhua."+i)}catch{return null}},set(i,t){try{localStorage.setItem("jiuhua."+i,t)}catch{}}},ri=(i,t,e)=>Math.min(e,Math.max(t,i)),Li=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Te(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Fa(i){clearTimeout(i._t),i.hidden=!1,i.offsetWidth,i.classList.add("show")}function ko(i,t=440){i.classList.remove("show"),clearTimeout(i._t),i._t=setTimeout(()=>{i.classList.contains("show")||(i.hidden=!0)},t)}function Il(i){let t=Zt("#toast");t.textContent=i,Fa(t),clearTimeout(Il.t),Il.t=setTimeout(()=>ko(t,400),3200)}function Dd(i){let t=Te("div","photo-credit"),e=[i.author&&`\u6444\u5F71\uFF1A${i.author}`,i.takenAt?`\u62CD\u6444\u4E8E ${i.takenAt}`:i.publishedAt?`\u6765\u6E90\u9875\u9762 ${i.publishedAt} \xB7 \u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E`:i.sourceUrl&&"\u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E"].filter(Boolean).join(" \xB7 ");e&&t.append(Te("span","",e+" \xB7 "));for(let[n,s]of[[i.sourceName||"\u56FE\u7247\u51FA\u5904",i.sourceUrl],[i.license,i.licenseUrl]]){if(!n||!s)continue;let r=Te("a","",n);r.href=s,r.target="_blank",r.rel="noopener noreferrer",t.lastChild?.tagName==="A"&&t.append(" \xB7 "),t.append(r)}return t}function Kg({reducedMotion:i,onToggle:t,focusLost:e,restoreFocus:n,fallbackFocus:s}){function r(o,l,h="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",u=[],f=document.activeElement){let m=Zt("#viewer"),p=m.querySelector(".viewer-strip"),y=m.querySelector(".viewer-count"),_=m.querySelector(".viewer-prev"),d=m.querySelector(".viewer-next");m.classList.contains("show")||(m._opener=f),m.setAttribute("aria-label",h+"\u7167\u7247");let x=m.querySelector(".viewer-caption");x||(x=Te("div","viewer-caption"),x.onclick=D=>D.stopPropagation(),m.append(x));let A=o.map((D,Y)=>{let R=Te("img");return R.alt=u[Y]?.alt||h+" \xB7 "+(Y+1),R.decoding="async",R}),M=D=>{let Y=A[D];Y&&!Y.hasAttribute("src")&&(Y.src=o[D])};p.replaceChildren(...A.map(D=>{let Y=Te("div","slide");return Y.append(D),Y}));let P=()=>ri(Math.round(p.scrollLeft/Math.max(1,p.clientWidth)),0,o.length-1),C=()=>{let D=P();M(D),y.textContent=`${D+1} / ${o.length}`,x.replaceChildren();let Y=u[D];x.hidden=!Y,Y&&(x.append(Te("span","",Y.alt)),Y.sourceUrl&&x.append(Dd(Y)));let R=document.activeElement;_.hidden=d.hidden=o.length<2,_.disabled=D===0,d.disabled=D===o.length-1,(R===_&&_.disabled||R===d&&d.disabled)&&(d.disabled&&_.disabled?m.querySelector(".viewer-close"):R===_?d:_).focus({preventScroll:!0})};p.onscroll=C;let T=D=>{let Y=ri(P()+D,0,o.length-1);M(Y),p.scrollTo({left:Y*p.clientWidth,behavior:i?"auto":"smooth"})};m._go=T,_.onclick=D=>{D.stopPropagation(),T(-1)},d.onclick=D=>{D.stopPropagation(),T(1)},m.onclick=a,Fa(m),p.scrollLeft=l*p.clientWidth,C(),t(),m.querySelector(".viewer-close").focus({preventScroll:!0})}function a(){let o=Zt("#viewer"),l=o._opener,h=o.contains(document.activeElement);o._opener=null,ko(o,260),t(),(h||e())&&n(l,s())}return{open:r,close:a}}function Qg({W:i,D:t,stats:e,transit:n,places:s}){let r=s.filter(o=>o.searchable&&["service","transport"].includes(o.category)).length,a=s.filter(o=>["sight","nature","village"].includes(o.category)).length;return`<p>\u672C\u6B21\u66F4\u65B0\uFF1A2026 \u5E74 9 \u6708 28 \u65E5\u3002\u8986\u76D6\u7EA6 ${(i/1e3).toFixed(2)} \xD7 ${(t/1e3).toFixed(2)} \u516C\u91CC\uFF0C\u91CD\u70B9\u4E3A\u4E5D\u534E\u8857\u3001\u767E\u5C81\u5BAB\u3001\u95F5\u56ED\u3001\u5929\u53F0\u4E0E\u82B1\u53F0\u3002\u5B83\u662F\u4F9D\u636E\u516C\u5F00\u8D44\u6599\u91CD\u5EFA\u7684\u53EF\u4EA4\u4E92\u6A21\u578B\uFF0C\u4E0D\u662F\u503E\u659C\u6444\u5F71\u6216\u5B9E\u6D4B\u6210\u679C\u3002</p>
<table><tr><th>\u5185\u5BB9</th><th>\u4F9D\u636E\u4E0E\u7CBE\u5EA6</th></tr>
<tr><td>\u5C45\u4E4B\u6797\u6C11\u5BBF</td><td>\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u4E0E\u822A\u62CD\u56FE\u624B\u5DE5\u5EFA\u6A21\uFF1B\u73B0\u6709\u536B\u661F\u5F71\u50CF\u65E9\u4E8E\u65B0\u5EFA\uFF0C\u843D\u4F4D\u6309\u95E8\u724C\u987A\u5E8F\u4F30\u8BA1\uFF0C\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002</td></tr>
<tr><td>${e.buildings} \u4E2A\u5EFA\u7B51\u8F6E\u5ED3</td><td>${e.osmBuildings} \u4E2A OpenStreetMap \u8F6E\u5ED3 + ${e.supplementaryBuildings} \u4E2A Overture \u5F71\u50CF\u8BC6\u522B\u8865\u5145\u8F6E\u5ED3\u3002\u697C\u5C42\u3001\u5899\u8272\u3001\u74E6\u8272\u3001\u9A6C\u5934\u5899\u3001\u62AB\u6A90\u3001\u5E97\u9762\u6309\u7247\u533A\u89C4\u5F8B\u5206\u914D\uFF08${e.levelsRankedByGlobfp||0} \u680B\u7684\u697C\u5C42\u9AD8\u4F4E\u987A\u5E8F\u53C2\u8003 3D-GloBFP \u4F30\u7B97\u9AD8\u5EA6\uFF09\uFF0C\u89C4\u5F8B\u6765\u81EA\u89C4\u5212\u6587\u4EF6\u4E0E\u516C\u5F00\u7167\u7247\uFF0C\u9010\u680B\u672A\u5B9E\u6D4B\u3002\u70B9\u5EFA\u7B51\u53EF\u770B\u4F9D\u636E\u3002</td></tr>
<tr><td>\u5730\u70B9\u6807\u6CE8</td><td>\u5BFA\u5E99 ${e.temples} \xB7 \u666F\u70B9\u5C71\u6C34\u4E0E\u6751\u843D ${a} \xB7 \u516C\u5171\u8BBE\u65BD ${r}\uFF08\u8F66\u7AD9\u3001\u7D22\u9053\u3001\u505C\u8F66\u573A\u3001\u516C\u5395\u3001\u6E38\u5BA2\u4E2D\u5FC3\u3001\u6D3E\u51FA\u6240\u3001\u533B\u9662\u7B49\uFF09\uFF1B\u53E6\u6709 ${e.halls} \u5904\u6BBF\u5802\u5C0F\u6807\u6CE8\u3002\u591A\u4E2A\u5E73\u53F0\u7684\u540C\u4E00\u5730\u70B9\u5DF2\u5408\u5E76\u3002\u9664\u5C45\u4E4B\u6797\u5916\uFF0C\u5176\u4ED6\u5546\u5BB6\u70B9\u4F4D\u5DF2\u4ECE\u5730\u56FE\u6570\u636E\u4E0E\u641C\u7D22\u4E2D\u79FB\u9664\u3002</td></tr>
<tr><td>\u771F\u5B9E\u5730\u5F62</td><td>Copernicus GLO-30\uFF082011\u20132015 \u96F7\u8FBE\u6D4B\u91CF\uFF09\uFF0C257\xD7257 \u7F51\u683C\u7EA6 21 m \u95F4\u8DDD\uFF1B\u4E0E SRTM \u76F8\u6BD4\u5CF0\u9876\u548C\u7D22\u9053\u9AD8\u5DEE\u66F4\u63A5\u8FD1\u5B98\u65B9\u6570\u636E\u3002\u5C40\u90E8\u4E0E\u5176\u4ED6\u9AD8\u7A0B\u6E90\u76F8\u5DEE 30 m \u4EE5\u4E0A\u7684\u683C\u70B9\u53D6\u56DB\u6E90\u4E2D\u4F4D\u6570\u3002\u4ECD\u662F\u8868\u9762\u6A21\u578B\uFF08\u542B\u6811\u51A0\uFF09\u3002</td></tr>
<tr><td>\u4E3B\u8981\u5BFA\u9662</td><td>\u5316\u57CE\u5BFA\u3001\u7947\u56ED\u5BFA\u3001\u8089\u8EAB\u5B9D\u6BBF\u3001\u767E\u5C81\u5BAB\u3001\u65C3\u6A80\u7985\u6797\u7B49\u7684\u5899\u8272\u3001\u74E6\u8272\u3001\u5C4B\u9876\u5F62\u5F0F\u4F9D\u636E\u5B98\u65B9\u89C4\u5212\u3001\u516C\u5F00\u7167\u7247\u4E0E\u536B\u661F\u5F71\u50CF\uFF1B\u6BBF\u4F53\u6BD4\u4F8B\u3001\u7EC6\u90E8\u4ECD\u5C5E\u590D\u539F\u3002</td></tr></table>
<h3>\u666F\u533A\u4EA4\u901A\uFF08\u5B98\u7F51 ${n?.retrieved||""}\uFF09</h3>${(n?.routes||[]).map(o=>`<p><b>${o.name}</b>\u3000${o.hours}<br><small>${o.stops.join(" \u2192 ")}${o.note?"\u3002"+o.note:""}</small></p>`).join("")}<p>${(n?.cableways||[]).map(o=>`${o.name} ${o.hours}`).join("\u3000\xB7\u3000")}<br><small>\u65C5\u6E38\u54A8\u8BE2 ${n?.hotlines?.\u65C5\u6E38\u54A8\u8BE2\u6295\u8BC9||""} \xB7 \u7D27\u6025\u6551\u63F4 ${n?.hotlines?.\u7D27\u6025\u6551\u63F4||""} \xB7 \u5C1A\u65E0\u516C\u5F00\u5750\u6807\u7684\u7AD9\u70B9\uFF1A${(n?.unlocatedStops||[]).join("\u3001")}</small></p>
<h3>\u5750\u6807\u4E0E\u6570\u636E\u8D28\u91CF</h3><p>\u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u7B49\u5E73\u53F0\u7684 GCJ-02 \u5750\u6807\u5747\u7528 coordtransform \u6362\u7B97\u4E3A WGS84\uFF0C\u539F\u59CB\u5750\u6807\u4FDD\u5B58\u5728\u6570\u636E\u4E2D\uFF1B\u6BCF\u4E2A\u6570\u636E\u96C6\u90FD\u7ECF\u8FC7\u72EC\u7ACB\u62BD\u68C0\u3002\u7EF4\u57FA\u6570\u636E\u7B49\u5F00\u653E\u6570\u636E\u4E2D\u7EA6 1 km \u504F\u79FB\u7684\u5BFA\u5E99\u70B9\uFF08\u767E\u5EA6\u5750\u6807\u8BEF\u6807\u4E3A WGS84\uFF09\u672A\u7528\u4E8E\u5B9A\u4F4D\u3002\u5730\u70B9\u5B9A\u4F4D\u4F9D\u636E\u53EF\u5728\u7B80\u4ECB\u5361\u7684\u201C\u8D44\u6599\u4E0E\u4F9D\u636E\u201D\u4E2D\u67E5\u770B\u3002</p>
<h3>\u8D44\u6599\u4E0E\u8BB8\u53EF</h3><p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors / ODbL</a> \xB7 <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps\uFF1A\u5EFA\u7B51 ODbL\uFF1B\u5730\u70B9 CDLA-Permissive 2.0</a> \xB7 <a href="https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model" target="_blank" rel="noopener">Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018\uFF0C\u7531 ESA \u5728 Copernicus \u8BA1\u5212\u4E0B\u63D0\u4F9B</a> \xB7 <a href="https://www.jiuhuashan.gov.cn/file_cz/54/202506/202506269aaa0b14711f440284eefd14e047a66e.pdf" target="_blank" rel="noopener">\u4E5D\u534E\u5C71\u5B98\u65B9\u5730\u8D28\u516C\u56ED\u89C4\u5212</a> \xB7 <a href="https://doi.org/10.5194/essd-16-5357-2024" target="_blank" rel="noopener">3D-GloBFP \u5EFA\u7B51\u9AD8\u5EA6\uFF08Che \u7B49 2024\uFF0CCC BY 4.0\uFF09</a>\uFF0C\u4EC5\u7528\u4E8E\u540C\u7247\u533A\u5185\u697C\u5C42\u9AD8\u4F4E\u6392\u5E8F \xB7 \u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u516C\u5F00\u9875\u9762\uFF08\u9010\u6761\u94FE\u63A5\u89C1\u5730\u70B9\u5361\u7247\uFF09</p><p>\u8865\u5145\u5EFA\u7B51\u7531 Qian Shi \u7B49\u7684\u4E1C\u4E9A\u5EFA\u7B51\u6570\u636E\u7ECF Overture \u63D0\u4F9B\uFF0C\u539F\u59CB\u6570\u636E\u4E3A <a href="https://doi.org/10.5281/zenodo.8174931" target="_blank" rel="noopener">CC BY 4.0</a>\uFF1B\u672C\u9879\u76EE\u505A\u4E86\u88C1\u526A\u3001\u53BB\u91CD\u4E0E\u5C4B\u9876\u91CD\u5EFA\u3002\u5B98\u65B9\u7167\u7247\u4E0E\u516C\u5F00\u7167\u7247\u4EC5\u7528\u4E8E\u5F52\u7EB3\u5916\u89C2\u89C4\u5F8B\uFF0C\u672A\u4F5C\u4E3A\u8D34\u56FE\u3002</p>`}var Dl=i=>getComputedStyle(document.documentElement).getPropertyValue(i).trim(),jh=/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi;function oo(i,t,e,n,s,r){r=Math.max(0,Math.min(r,n/2,s/2)),i.beginPath(),i.roundRect?i.roundRect(t,e,n,s,r):(i.moveTo(t+r,e),i.arcTo(t+n,e,t+n,e+s,r),i.arcTo(t+n,e+s,t,e+s,r),i.arcTo(t,e+s,t,e,r),i.arcTo(t,e,t+n,e,r),i.closePath())}function Kh(i,t,e,n){let s=t&&t!=="none"&&t.match(jh);if(s&&s.length>1){let r=+(t.match(/([\d.]+)deg/)?.[1]??180)*Math.PI/180,a=Math.sin(r),o=-Math.cos(r),l=(Math.abs(n.width*a)+Math.abs(n.height*o))/2,h=n.x+n.width/2,u=n.y+n.height/2,f=i.createLinearGradient(h-a*l,u-o*l,h+a*l,u+o*l);return f.addColorStop(0,s[0]),f.addColorStop(1,s.at(-1)),f}return!e||/^transparent$|^rgba\(.*,\s*0\)$/.test(e)?null:e}function Qh(i,t,e,n,s){for(let r of t)i.fillText(r,e,n),e+=i.measureText(r).width+s;return e}var t1=(i,t,e)=>i.measureText(t).width+[...t].length*e;function e1(i,t,e,n){let s=parseFloat(t.borderTopLeftRadius)||0,r=Kh(i,t.backgroundImage,t.backgroundColor,e),a=parseFloat(t.borderTopWidth)||0,o=t.boxShadow==="none"?[]:t.boxShadow.split(/,(?![^(]*\))/).filter(l=>!/inset/.test(l)).map(l=>({col:l.match(jh)?.[0]||"transparent",v:l.replace(jh,"").trim().split(/\s+/).map(parseFloat)}));for(let l of o)!l.v[2]&&l.v[3]>0&&(oo(i,e.x+l.v[0]-l.v[3],e.y+l.v[1]-l.v[3],e.width+2*l.v[3],e.height+2*l.v[3],s+l.v[3]),i.fillStyle=l.col,i.fill());if(r){let l=o.filter(h=>h.v[2]>0).sort((h,u)=>u.v[2]-h.v[2])[0];i.save(),l&&(i.shadowColor=l.col,i.shadowBlur=l.v[2]*n*.8,i.shadowOffsetX=l.v[0]*n,i.shadowOffsetY=l.v[1]*n),oo(i,e.x,e.y,e.width,e.height,s),i.fillStyle=r,i.fill(),i.restore()}a&&t.borderTopStyle!=="none"&&Kh(i,"none",t.borderTopColor,e)&&(i.lineWidth=a,i.strokeStyle=t.borderTopColor,i.setLineDash(t.borderTopStyle==="dashed"?[3,2]:[]),oo(i,e.x+a/2,e.y+a/2,e.width-a,e.height-a,s-a/2),i.stroke(),i.setLineDash([]))}function n1(i,t,e){for(let n of t.childNodes){if(n.nodeType===3){let a=n.textContent;if(!a.trim())continue;let o=getComputedStyle(t),l=document.createRange();l.selectNodeContents(n);let h=l.getBoundingClientRect(),u=parseFloat(o.letterSpacing)||0,f=h.y+h.height/2;if(i.font=`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,i.textAlign="left",i.textBaseline="middle",i.fillStyle=o.color,o.textShadow!=="none"){i.save(),i.shadowColor="rgba(255,255,255,.95)";for(let m of[3,9])i.shadowBlur=m*e,Qh(i,a,h.x,f,u);i.restore()}Qh(i,a,h.x,f,u);continue}if(n.nodeType!==1)continue;let s=getComputedStyle(n);if(s.display==="none"||s.visibility==="hidden"||+s.opacity<.05)continue;let r=n.getBoundingClientRect();if(n.tagName.toLowerCase()==="svg"){let a=n.viewBox?.baseVal,o=n.querySelector("path");o&&a?.width&&(i.save(),i.translate(r.x,r.y),i.scale(r.width/a.width,r.height/a.height),i.fillStyle=s.fill,i.fill(new Path2D(o.getAttribute("d"))),i.restore());continue}e1(i,s,r,e),n1(i,n,e)}}function LS(i,t,e,n){let s=t.querySelector("button"),r=getComputedStyle(s),a=s.getBoundingClientRect();if(!a.width||r.visibility==="hidden"||a.x<0||a.y<0||a.right>innerWidth||a.bottom>n)return;let o=t.querySelector("i"),l=o&&getComputedStyle(o);if(l&&l.display!=="none"){let f=getComputedStyle(o,"::after"),m=parseFloat(f.width)||0;i.save();let p,y;if(t.classList.contains("pin")){let _=t.getBoundingClientRect();p=_.x+_.width/2,y=_.bottom;let d=ri(p,a.x,a.right),x=ri(y,a.y,a.bottom);if(Math.hypot(d-p,x-y)>=3){let A=parseFloat(l.height)||1.5,M=l.boxShadow.match(/rgba?\([^)]*\)/);i.lineCap="round",M&&(i.strokeStyle=M[0],i.lineWidth=A+1.5,i.beginPath(),i.moveTo(p,y),i.lineTo(d,x),i.stroke()),i.strokeStyle=l.backgroundColor,i.lineWidth=A,i.beginPath(),i.moveTo(p,y),i.lineTo(d,x),i.stroke()}}else{let _=o.getBoundingClientRect();i.globalAlpha=t.classList.contains("route-stop")?+l.opacity:1,i.fillStyle=Kh(i,l.backgroundImage,l.backgroundColor,_)||"transparent",i.fillRect(_.x,_.y,_.width,_.height),p=_.x+_.width/2,y=_.bottom-(parseFloat(f.bottom)||0)-m/2}if(m){let _=f.boxShadow.match(/(rgba?\([^)]*\)) 0px 0px 0px ([\d.]+)px/);_&&(i.fillStyle=_[1],i.beginPath(),i.arc(p,y,m/2+ +_[2],0,7),i.fill()),i.fillStyle=f.backgroundColor,i.beginPath(),i.arc(p,y,m/2,0,7),i.fill()}i.restore()}e1(i,r,a,e);let h=getComputedStyle(s,"::before"),u=parseFloat(h.width)||0;u&&h.display!=="none"&&h.content!=="none"&&(i.fillStyle=h.backgroundColor,i.beginPath(),i.arc(a.x+(parseFloat(r.borderLeftWidth)||0)+(parseFloat(r.paddingLeft)||0)+u/2,a.y+a.height/2,u/2,0,7),i.fill()),n1(i,s,e)}function i1({frame:i,stats:t,render:e}){let n=innerWidth,s=innerHeight,r=Math.min(2,Math.max(devicePixelRatio||1,i.width/n)),a=document.createElement("canvas");a.width=Math.round(n*r),a.height=Math.round(s*r);let o=a.getContext("2d"),l=Dl("--sans")||"sans-serif",h=Dl("--serif")||"serif",u=Dl("--ink")||"#1c2a25",f=Dl("--muted")||"#5c6962";o.font=`10.5px ${l}`;let m=[];for(let $ of[["\xA9 OpenStreetMap contributors","Overture Maps Foundation","Copernicus DEM (ESA)","\u53BB\u54EA\u513F/360\u5730\u56FE/OSM \u516C\u5F00\u5730\u70B9"],["\u8865\u5145\u8F6E\u5ED3\uFF1AQian Shi \u7B49 / CC BY 4.0","\u5EFA\u7B51\u697C\u9AD8\u3001\u7ACB\u9762\u53CA\u690D\u88AB\u4E3A\u8FD1\u4F3C\u590D\u539F"]]){let ot="";for(let yt of $){let zt=ot?ot+" \xB7 "+yt:yt;ot&&o.measureText(zt).width>n-24?(m.push(ot),ot=yt):ot=zt}m.push(ot)}let p=12+m.length*15,y=n<600?12:24,_=15,d=44,x=y+_+d+13,A="\u4E5D\u534E\u5C71",M="\u4E09\u7EF4\u5B9E\u5730\u5BFC\u89C8 \xB7 \u8D70\u8FD1\u4E5D\u534E",P=`${t.buildings} \u5EFA\u7B51\u8F6E\u5ED3 \xB7 ${t.places} \u5730\u70B9 \xB7 2026.09.27`;o.font=`600 26px ${h}`;let C=t1(o,A,3.64);o.font=`12.5px ${l}`;let T=t1(o,M,.75);o.font=`11px ${l}`;let D=o.measureText(P).width,Y=x-y+Math.max(C,T,D)+20,R=_*2+66,S=e([[y,y,y+Y,y+R],[0,s-p,n,s]]);o.fillStyle="#dce5df",o.fillRect(0,0,a.width,a.height),o.drawImage(i,0,0,a.width,a.height),o.scale(r,r);for(let $ of S.filter(ot=>ot.classList.contains("maplabel")&&ot.style.display!=="none").sort((ot,yt)=>(parseInt(getComputedStyle(ot).zIndex)||0)-(parseInt(getComputedStyle(yt).zIndex)||0)))LS(o,$,r,s-p);o.save(),o.shadowColor="rgba(20,32,27,.24)",o.shadowBlur=20*r,o.shadowOffsetY=6*r,oo(o,y,y,Y,R,18),o.fillStyle="rgba(251,249,243,.96)",o.fill(),o.restore(),o.lineWidth=1,o.strokeStyle="rgba(28,42,37,.09)",oo(o,y+.5,y+.5,Y-1,R-1,17.5),o.stroke();let st=y+_,pt=y+_,Ut=Dl("--zhu-fill").match(jh)||["#c24536","#a8322a"];return o.fillStyle=Kh(o,`linear-gradient(160deg, ${Ut[0]}, ${Ut.at(-1)})`,null,{x:st,y:pt,width:d,height:d}),oo(o,st,pt,d,d,10),o.fill(),o.lineWidth=2,o.strokeStyle="#b23a2d",oo(o,st+1,pt+1,d-2,d-2,9),o.stroke(),o.lineWidth=1,o.strokeStyle="rgba(251,241,230,.55)",oo(o,st+2.5,pt+2.5,d-5,d-5,7.5),o.stroke(),o.fillStyle="#fbf1e6",o.font=`600 16px ${h}`,o.textAlign="center",o.textBaseline="middle",o.fillText("\u4E5D",st+d/2,pt+d/2-8.5),o.fillText("\u534E",st+d/2,pt+d/2+8.5),o.textAlign="left",o.textBaseline="alphabetic",o.fillStyle=u,o.font=`600 26px ${h}`,Qh(o,A,x,pt+25,3.64),o.fillStyle=f,o.font=`12.5px ${l}`,Qh(o,M,x,pt+46,.75),o.font=`11px ${l}`,o.fillText(P,x,pt+64),o.fillStyle="rgba(251,249,243,.95)",o.fillRect(0,s-p,n,p),o.fillStyle="rgba(28,42,37,.09)",o.fillRect(0,s-p,n,1),o.fillStyle=f,o.font=`10.5px ${l}`,o.textBaseline="middle",m.forEach(($,ot)=>o.fillText($,12,s-p+13.5+ot*15)),a}function IS(i,t,{W:e,D:n}){let{longitude:s,latitude:r,accuracy:a}=i;if(![s,r,a].every(Number.isFinite)||Math.abs(s)>180||Math.abs(r)>90||a<0)return null;let{origin:o,kx:l,ky:h}=t;if(!o||![o.lon,o.lat,l,h,e,n].every(Number.isFinite)||l<=0||h<=0||e<=0||n<=0)return null;let u=(s-o.lon)*l,f=(o.lat-r)*h;return{x:u,z:f,accuracy:a,inside:Math.abs(u)<=e/2&&Math.abs(f)<=n/2}}function s1({geo:i,terrain:t,onChange:e,geolocation:n=navigator.geolocation,secure:s=window.isSecureContext,doc:r=document,win:a=window,now:o=Date.now,schedule:l=setInterval,unschedule:h=clearInterval,maxAccuracy:u=100,maxAge:f=3e4,retainAge:m=12e4,retryAfter:p=6e4,maxRetryAfter:y=24e4}){let _=!1,d=!1,x=null,A=0,M=null,P="",C=0,T=null,D=0,Y=p,R=0,S=null,st=!1,pt=null,Ut=5e3,$=()=>T&&o()-C<=m?T:null,ot=()=>T&&o()-C<=f;function yt(Xe,Je=null,Ie=!1){let Be=Xe!==P;P=Xe;let et=Je&&S?.point&&Math.hypot(Je.x-S.point.x,Je.z-S.point.z)<1&&Math.ceil(Je.accuracy/10)===Math.ceil(S.point.accuracy/10);!Be&&S?.enabled===_&&S.fresh===Ie&&(!Je&&!S.point||et)||(S={state:P,point:Je,enabled:_,changed:Be,fresh:Ie},e(S))}function zt(){A++,x!==null&&(n.clearWatch(x),x=null)}function $t(){pt=null,zt(),M!==null&&(h(M),M=null)}function St(){T=null,C=0,R=0,st=!1,Ut=5e3}function Wt(){!st&&pt===null&&(pt=o()+Ut)}function oe(){_&&(_=!1,$t(),St(),yt("off"))}function _e(){pt=null,zt(),D=o();let Xe=A;yt("waiting",$());try{let Je=n.watchPosition(Ie=>{if(Xe!==A||!_||r.hidden)return;if(D=o(),!Number.isFinite(Ie.timestamp)||o()-Ie.timestamp>f||Ie.timestamp>o()+5e3){Wt(),yt("stale",$());return}let Be=IS(Ie.coords,i,t);if(!Be){Wt(),yt("unavailable",$());return}if(Be.accuracy>u){R++,(Be.accuracy>u*2||R>=3)&&(T=null,C=0),yt(Be.accuracy>=1e3?"approximate":"inaccurate",$());return}R=0,Y=p,st=!0,pt=null,Ut=5e3,T=Be.inside?Be:null,C=Ie.timestamp,yt(Be.inside?"inside":"outside",T,!!T)},Ie=>{Xe!==A||!_||r.hidden||(Ie.code===1?(_=!1,$t(),St(),yt("denied")):(Wt(),yt(Ie.code===3?"timeout":"unavailable",$())))},{enableHighAccuracy:!0,maximumAge:0,timeout:15e3});Xe===A&&_?x=Je:n.clearWatch(Je)}catch{_=!1,$t(),St(),yt("unavailable")}}function At(){if(!_||r.hidden)return;if(pt!==null){o()>=pt&&(Ut=Math.min(6e4,Ut*2),_e());return}let Xe=$();P==="inside"&&!ot()?yt("stale",Xe):S?.point&&!Xe&&yt(P),o()-D>=Y&&(Y=Math.min(y,Y*2),_e())}function kt(){M=l(At,5e3),_e()}function ge(){if(!(_||d)){if(!s){yt("insecure");return}if(!n){yt("unsupported");return}St(),Y=p,_=!0,r.hidden?yt("paused"):kt()}}function Re(){_&&($t(),r.hidden?yt("paused",$()):kt())}function Pe(){_&&oe()}return r.addEventListener("visibilitychange",Re),a.addEventListener("pagehide",Pe),{start:ge,stop:oe,get enabled(){return _},destroy(){oe(),d=!0,r.removeEventListener("visibilitychange",Re),a.removeEventListener("pagehide",Pe)}}}var r1=wg(),Ud=()=>matchMedia("(max-width:820px), (max-width:960px) and (orientation:landscape) and (max-height:520px)").matches,Hn=Ud(),nr=Hn||matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,Ir=[{name:"\u6D41\u7545",dpr:1,pbr:!1,blur:!1,hiShapes:!1,forest:0,bamboo:!1,trunkDist:0,detailDist:450,landmarkDist:2600,labelCap:16,shadows:!1},{name:"\u6807\u51C6",dpr:1.5,pbr:!1,blur:!1,hiShapes:!1,forest:1,bamboo:!0,trunkDist:1400,detailDist:900,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u9AD8\u6E05",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:2600,detailDist:2600,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u6781\u81F4",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:1e9,detailDist:1e9,landmarkDist:4e3,labelCap:null,shadows:!0}],Nd=nr?2:3,di=+(Jh.get("autoTier")??(nr?1:3));di>=0&&di<=Nd||(di=nr?1:3);var xr=!1,Ul=matchMedia("(prefers-reduced-motion:reduce)").matches,DS=matchMedia("(hover:hover) and (pointer:fine)");function o1(i){let t=Zt("#loading");t.hidden=!1,t.classList.remove("done"),t.classList.add("failed"),Zt("#load-text").textContent=i;let e=Zt("#reload");e.hidden=!1,e.onclick=()=>location.reload()}addEventListener("gesturestart",i=>i.preventDefault());function US(){let i=Zt("#reload");i.hidden||Zt("#loading").classList.contains("failed")||(i.hidden=!0,Zt("#load-text").textContent="\u8BFB\u53D6\u5730\u5F62\u4E0E\u771F\u5B9E\u5EFA\u7B51\u8F6E\u5ED3")}try{await NS()}catch(i){console.error(i),o1(/webgl/i.test(i.message)?"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u5730\u56FE\uFF08WebGL \u4E0D\u53EF\u7528\uFF09\u3002\u8BF7\u6362\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\uFF1B\u5728\u5FAE\u4FE1\u91CC\u53EF\u70B9\u53F3\u4E0A\u89D2\u201C\xB7\xB7\xB7\u201D\uFF0C\u9009\u201C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u201D\u3002":"\u5730\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"+i.message)}async function NS(){let[i,t]=window.__JIUHUA_DATA__||await Promise.all(["data/terrain.json?v=20261005-public-places","data/geodata.json?v=20261014-resident-half-court"].map(async c=>{let g=await fetch(c);if(!g.ok)throw new Error(c);return g.json()}));US(),t.water=t.water.filter(c=>!(c.kind==="stream"&&c.pts.every(g=>g[0]>=-1900&&g[0]<=-1195&&g[1]>=-165&&g[1]<=230)));for(let c of t.water){let g=c.pts;if(c.kind!=="river"||Math.hypot(g[0][0]+1226,g[0][1]+159)>5)continue;let v=g.findIndex(E=>E[1]<-761.7);if(v>0){let E=g[v-1],w=g[v],L=(-761.7-E[1])/(w[1]-E[1]);c.pts=[[E[0]+(w[0]-E[0])*L,-761.7],...g.slice(v)]}}t.areas.push({kind:"plaza",ring:[[-1338,-60],[-1372,10],[-1398,-1],[-1370,-70]]}),rm(t),t.roads.push({id:"lane-hushan-plaza",name:"",kind:"alley",width:1.5,drape:!0,pts:[[-1341.3,-48.2],[-1376,0]]}),t.roads.push({id:"lane-hushan-huacheng",name:"",kind:"alley",width:1.5,pts:[[-1376,0],[-1386,27],[-1385,56],[-1378,64],[-1357,101],[-1350.5,108],[-1350.5,114.5],[-1355.8,120.5],[-1355,126],[-1352,133],[-1349.5,140]]}),t.roads.push({id:"lane-police",name:"",kind:"alley",width:2,pts:[[-1408.5,-146.8],[-1424,-140],[-1450,-128.5],[-1475,-117],[-1481,-116.5],[-1487.5,-110]]}),t.roads.push({id:"lane-huacheng",name:"",kind:"alley",width:1.2,pts:[[-1330.4,238.6],[-1330.4,226.5],[-1330.6,224.6],[-1334.5,222.3],[-1341.5,219.6],[-1344.6,211],[-1347.6,205.6],[-1348.4,201]]});let{W:e,D:n,N:s}=i,r=Uint8Array.from(atob(i.h),c=>c.charCodeAt(0)),a=new DataView(r.buffer),o=new Float32Array(s*s);for(let c=0;c<o.length;c++)o[c]=a.getUint16(c*2,!0)/4;let l=1.6,h=l,u=nm(o).min;for(let c=0;c<o.length;c++)o[c]=u+(o[c]-u)*l;let f=c=>u+(c-u)/l;for(let c of t.buildings)c.base=u+(c.base-u)*l;function m(c,g){let v=ri((c+e/2)/e*(s-1),0,s-1.001),E=ri((g+n/2)/n*(s-1),0,s-1.001),w=v|0,L=E|0,N=v-w,X=E-L;return(o[L*s+w]*(1-N)+o[L*s+w+1]*N)*(1-X)+(o[(L+1)*s+w]*(1-N)+o[(L+1)*s+w+1]*N)*X}let p=t.places.find(c=>c.model?.kind==="entrance-checkpoint"),y=Xg(p,m);function _(c,g){let v=m(c,g);return y?y.height(c,g,v):v}let d=new Sl({antialias:!(nr&&devicePixelRatio>=2),alpha:!0,powerPreference:"high-performance"});document.documentElement.classList.toggle("lite",!Ir[di].blur);let x=()=>Math.min(devicePixelRatio,xr?.8:Ir[di].dpr),A=new Zh(x()),M=!1,P=0,C=()=>A.pixelRatio(M),T=()=>Ir[di].shadows&&!Hn&&!nr;function D(c=!1,g=performance.now()){M=c;let v=C();Math.abs(d.getPixelRatio()-v)<.01||(d.setPixelRatio(v),P=g)}d.setPixelRatio(C()),d.outputColorSpace=On,d.toneMapping=gd,d.toneMappingExposure=1,d.shadowMap.enabled=T(),d.shadowMap.type=pd,Zt("#stage").appendChild(d.domElement),d.domElement.addEventListener("webglcontextlost",c=>{c.preventDefault(),o1("\u8BBE\u5907\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\uFF0C\u4E09\u7EF4\u753B\u9762\u5DF2\u505C\u6B62\u3002\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u70B9\u201C\u91CD\u65B0\u52A0\u8F7D\u201D\u3002")});let Y=new Vh;Y.domElement.className="labels",Zt("#stage").appendChild(Y.domElement);let R=new Tn;R.matrixWorldAutoUpdate=!1;let S=[],st=!0,pt=0,Ut=0,$=!0,ot=[],yt=0,zt=new ch;zt.fog=new lh("#f4dcc0",2e-4);let $t=()=>{zt.fog.density=.13/ri(kt.position.distanceTo(ge.target),600,2e4)},St=new Tn,Wt=new Tn,oe=new Tn,_e=new Tn,At=new Tn;zt.add(St),St.add(Wt,oe,_e,At);let kt=new Hi(43,1,.7,32e3),ge=yg(kt,Zt("#stage"),G1);ge.enableDamping=!0,ge.dampingFactor=.075,zt.add(new Rh("#fff6e8","#7a8a70",1.1));let Re=new Ch("#fff0d6",2.6);Re.position.set(-2600,1900,-1500),Re.castShadow=T(),Re.shadow.mapSize.set(4096,4096),Object.assign(Re.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:10,far:6500}),Re.shadow.bias=-1e-4,Re.shadow.normalBias=.7,zt.add(Re,Re.target);let Pe=c=>new fn(c),Xe=["roughness","metalness","roughnessMap","metalnessMap","envMapIntensity"],Je=c=>{let g={...c};for(let v of Xe)delete g[v];return g},Ie=(()=>{let c=new uh(new Uint8Array([168,168,168,255,214,214,214,255,255,255,255,255]),3,1);return c.minFilter=c.magFilter=Ai,c.needsUpdate=!0,c})();function Be(c={}){let g=new wh({...Je(c),gradientMap:Ie});return g.userData.params=c,g}let et=["side","transparent","opacity","depthWrite","depthTest","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","vertexColors","map","emissiveMap","emissiveIntensity","fog","toneMapped","flatShading","name"];function Se(c,g){if(c.isMeshToonMaterial||!c.userData.params||c.isMeshStandardMaterial===g)return c;if(c.userData.twin)return c.userData.twin;let v=g?new Eh(c.userData.params):new Th(Je(c.userData.params));for(let E of et)E in c&&E in v&&(v[E]=c[E]);return v.color?.copy(c.color),v.emissive?.copy(c.emissive),v.onBeforeCompile=c.onBeforeCompile,v.userData.params=c.userData.params,v.userData.twin=c,c.userData.twin=v,v}let ct=(c,g={})=>Be({color:c,roughness:.9,metalness:0,...g}),ye={},Kt=null;function ke(c){return ye[c]??=c?{leaf:za(),pine:new io(1,1,6),trunk:new Vi(.18,.3,1,4,1,!0),bamboo:za(),lantern:new Gi(.24,10,8)}:{leaf:za(),pine:new io(1,1,6,1,!0),trunk:new Vi(.18,.3,1,3,1,!0),bamboo:za(),lantern:za().scale(.24,.24,.24)}}let be=ct("#b9b7a4"),O=ct("#594937"),I=ct("#e0a83a",{roughness:.67}),_t=ct("#c0452f"),me=ct("#77889a"),de=ct("#466266",{roughness:.3,metalness:.15}),ue=new vi(1,1,1),We=new Vi(1,1,1,8);function Jt(c,g,v,E,w,L,N,X){let H=new Ze(ue,X);return H.position.set(g,v+L/2,E),H.scale.set(w,L,N),H.castShadow=!0,H.receiveShadow=!0,c.add(H),H}function we(c,g,v,E,w,L,N){let X=new Ze(We,N);return X.position.set(g,v+L/2,E),X.scale.set(w,L,w),X.castShadow=!0,c.add(X),X}let Qe=new Map;function rn(c,g,v="#777865"){let E=Qe.get(c);E||(E={p:[],c:[]},Qe.set(c,E));let w=Pe(v);for(let L=1;L<g.length;L++)E.p.push(...g[L-1],...g[L]),E.c.push(w.r,w.g,w.b,w.r,w.g,w.b)}let pe=new Map,yn=c=>{if(typeof c!="string")return Pe(c);let g=pe.get(c);return g||pe.set(c,g=Pe(c)),g};class W{constructor(){this.p=[],this.c=[],this.uv=[],this.ids=[]}tri(g,v,E,w="#ffffff",L=null,N=-1){this.p.push(g[0],g[1],g[2],v[0],v[1],v[2],E[0],E[1],E[2]);let X=yn(w),H=X.r,U=X.g,Q=X.b;this.c.push(H,U,Q,H,U,Q,H,U,Q),L?this.uv.push(L[0][0],L[0][1],L[1][0],L[1][1],L[2][0],L[2][1]):this.uv.push(g[0]/8,g[2]/8,v[0]/8,v[2]/8,E[0]/8,E[2]/8),this.ids.push(N)}quad(g,v,E,w,L,N=null,X=-1){this.tri(g,v,E,L,N?[N[0],N[1],N[2]]:null,X),this.tri(g,E,w,L,N?[N[0],N[2],N[3]]:null,X)}mesh(g,v){let E=new An;E.setAttribute("position",new Ke(this.p,3)),E.setAttribute("color",new Ke(this.c,3)),E.setAttribute("uv",new Ke(this.uv,2)),E.computeVertexNormals();let w=new Ze(E,g);return w.castShadow=!0,w.receiveShadow=!0,w.userData.triangleIds=this.ids,v.add(w),w}}let le=c=>c*c*(3-2*c),Me=(()=>{let c=Li(4711),g=256,v=new Float32Array(g*g);for(let w=0;w<v.length;w++)v[w]=c();let E=(w,L)=>{let N=Math.floor(w),X=Math.floor(L),H=w-N,U=L-X,Q=le,q=(k,j)=>v[(j&255)*g+(k&255)];return(q(N,X)*(1-Q(H))+q(N+1,X)*Q(H))*(1-Q(U))+(q(N,X+1)*(1-Q(H))+q(N+1,X+1)*Q(H))*Q(U)};return(w,L)=>.55*E(w/400+31,L/400+17)+.3*E(w/160+5,L/160+93)+.15*E(w/60+71,L/60+3)})(),nt=(c,g,v)=>v<100||v>1310?0:ri((Me(c,g)-.42)/.2,0,1),ft=nr?1024:2048,Qt=document.createElement("canvas");Qt.width=Qt.height=ft;let ee=Qt.getContext("2d"),ne=(c,g)=>[(c+e/2)/e*ft,(g+n/2)/n*ft],ht=document.createElement("canvas");ht.width=ht.height=1024;let V=ht.getContext("2d"),Dt=(c,g)=>[(c+e/2)/e*1024,(g+n/2)/n*1024];function Gt(c,g,v,E=!1){c.beginPath(),g.forEach((w,L)=>{let N=v(...w);L?c.lineTo(...N):c.moveTo(...N)}),E&&c.closePath()}let re=ee.createImageData(ft,ft),ce=Li(23),De=new G,te=new G(-.72,.53,-.42).normalize();for(let c=0;c<ft;c++)for(let g=0;g<ft;g++){let v=(g/ft-.5)*e,E=(c/ft-.5)*n,w=_(v,E),L=_(v+30,E),N=_(v-30,E),X=_(v,E+30),H=_(v,E-30),U=(L-N)/60,Q=(X-H)/60,q=ri(-(L+N+X+H-4*w)/900*14,-.22,.22);De.set(-U,1,-Q).normalize();let k=f(w),j=1/Math.sqrt(1+(U*U+Q*Q)/(l*l)),K=ri((1-j-.27)*2.8,0,.67)*(k>720?1:.35),lt=(ce()-.5)*10,mt=Math.sin(v*.008)*Math.cos(E*.007)*4,Nt=ri((k-430)/760,0,1),dt=Nt+(Math.floor(Nt*5)+le(Math.min(1,Math.max(0,(Nt*5%1-.35)/.3)))-Nt*5)/5*.6,Xt=ri(1-dt*2,0,1),qt=ri(dt*2-1,0,1),Et=Math.max(0,De.dot(te)),F=[0,1,2].map(it=>[136,184,96][it]*Xt+[86,146,74][it]*(1-Xt-qt)+[108,146,92][it]*qt+mt),at=(.55+.55*Et)*(1+q),vt=(c*ft+g)*4;{let it=nt(v,E,k)*(1-K*1.4),xt=.82+.3*Me(v*7.3,E*7.3);if(it>0)for(let ut=0;ut<3;ut++)F[ut]+=([44,104,62][ut]*xt-F[ut])*le(Math.min(1,it))*.78}for(let it=0;it<3;it++)re.data[vt+it]=(F[it]*(1-K)+[200,190,164][it]*K)*at+[6,4,-6][it]*Et+[-6,-2,8][it]*(1-Et)+lt;re.data[vt+3]=255}ee.putImageData(re,0,0);for(let c of t.areas)["residential","religious","parking","water","grass","meadow","plaza","site"].includes(c.kind)&&(Gt(ee,c.ring,ne,!0),ee.fillStyle={residential:"#b7b6a0",religious:"#bdb9a6",parking:"#92998f",water:"#4fa6d8",grass:"#849268",meadow:"#899767",plaza:"#b9b4a1",site:"#a9a89c"}[c.kind],ee.fill(),["residential","religious","parking","water","plaza","site"].includes(c.kind)&&(Gt(V,c.ring,Dt,!0),V.fill()));ee.lineJoin="round";for(let c of t.buildings)c.style==="rural"||c.style==="tiantai"||(Gt(ee,c.ring,ne,!0),ee.strokeStyle="#a9a797",ee.lineWidth=Math.max(1.2,7/e*ft),ee.stroke());for(let c of t.buildings)Gt(ee,c.ring,ne,!0),ee.fillStyle="#bcbcaf",ee.fill(),Gt(V,c.ring,Dt,!0),V.fill(),V.lineWidth=3,V.stroke();for(let c of t.roads)Gt(V,c.pts,Dt),V.lineWidth=Math.max(2,(c.width+7)/e*1024),V.stroke();for(let c of t.water)Gt(ee,c.pts,ne),ee.strokeStyle="#4a9fd0",ee.lineWidth=c.kind==="river"?3:1,ee.stroke(),Gt(V,c.pts,Dt),V.lineWidth=5,V.stroke();let Ue=V.getImageData(0,0,1024,1024).data,He=(c,g)=>{let[v,E]=Dt(c,g).map(Math.floor);return v<0||E<0||v>=1024||E>=1024||Ue[(E*1024+v)*4+3]>0},Ne=nr?2048:4096,on=document.createElement("canvas");on.width=on.height=Ne;let un=on.getContext("2d"),gn=new es(on);gn.flipY=!1,gn.generateMipmaps=!1,gn.minFilter=gn.magFilter=ds;let Pn=new es(Qt);Pn.colorSpace=On,Pn.anisotropy=d.capabilities.getMaxAnisotropy();let Rn=new ts(e,n,s-1,s-1).rotateX(-Math.PI/2);for(let c=0;c<o.length;c++)Rn.attributes.position.setY(c,o[c]);Rn.computeVertexNormals();let Bn=new Ze(Rn,ct("#ffffff",{map:Pn}));Bn.receiveShadow=!0,St.add(Bn),y&&St.add(qg(y,Od,e,n,ct("#ffffff",{map:Pn})));let ci={o:new Fn(0,0,1,0),s:new Fn(1,0,1,0)},Bs=y?{o:new Fn(...y.origin,y.fz,-y.fx),s:new Fn(-18,18,-14,14)}:{o:new Fn(0,0,1,0),s:new Fn(1,0,1,0)},cs=(c,g)=>{let v=ci.o,E=ci.s,w=c-v.x,L=g-v.y,N=w*v.z+L*v.w,X=w*v.w-L*v.z;return N>E.x-3&&N<E.y+3&&X>E.z-3&&X<E.w+3};{let c=document.createElement("canvas");c.width=c.height=256;let g=c.getContext("2d"),v=g.createImageData(256,256),E=Li(7),w=(U,Q)=>{let q=new Float32Array((U+1)*(U+1)),k=Li(Q);for(let j=0;j<q.length;j++)q[j]=k();return(j,K)=>{let lt=j*U,mt=K*U,Nt=Math.floor(lt),dt=Math.floor(mt),Xt=lt-Nt,qt=mt-dt,Et=at=>at*at*(3-2*at),F=(at,vt)=>q[vt%U*(U+1)+at%U];return(F(Nt,dt)*(1-Et(Xt))+F(Nt+1,dt)*Et(Xt))*(1-Et(qt))+(F(Nt,dt+1)*(1-Et(Xt))+F(Nt+1,dt+1)*Et(Xt))*Et(qt)}},L=w(64,11),N=w(16,12),X=w(8,13);for(let U=0;U<256;U++)for(let Q=0;Q<256;Q++){let q=Q/256,k=U/256,j=(U*256+Q)*4,K=.55*L(q,k)+.45*E();v.data[j]=K*255,v.data[j+1]=(.6*N(q,k)+.4*X(q,k))*255,v.data[j+2]=128,v.data[j+3]=255}g.putImageData(v,0,0);let H=new es(c);H.wrapS=H.wrapT=eo,H.anisotropy=8,Bn.material.onBeforeCompile=U=>{U.uniforms.detailMap={value:H},U.uniforms.roadMask={value:gn},U.uniforms.terrainWD={value:new fe(e,n)},U.uniforms.cutO={value:ci.o},U.uniforms.cutS={value:ci.s},U.uniforms.checkpointO={value:Bs.o},U.uniforms.checkpointS={value:Bs.s},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vDetailPos=(modelMatrix*vec4(transformed,1.0)).xyz;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;uniform sampler2D detailMap;uniform vec4 cutO;uniform vec4 cutS;uniform sampler2D roadMask;uniform vec2 terrainWD;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(texture2D(roadMask,vDetailPos.xz/terrainWD+.5).r>.5)discard;
{vec2 dq=vDetailPos.xz-cutO.xy;float cu=dot(dq,cutO.zw),cv=dot(dq,vec2(cutO.w,-cutO.z));if(cu>cutS.x&&cu<cutS.y&&cv>cutS.z&&cv<cutS.w)discard;}`).replace("#include <map_fragment>",`#include <map_fragment>
{float near=smoothstep(1600.0,150.0,length(vDetailPos-cameraPosition));float fine=texture2D(detailMap,vDetailPos.xz/7.0).r;float mid=texture2D(detailMap,vDetailPos.xz/61.0).g;diffuseColor.rgb*=mix(1.0,0.74+0.38*fine+0.22*(mid-0.5),near);}`);let Q=U.fragmentShader;U.fragmentShader=Q.replace("uniform vec4 cutS;","uniform vec4 cutS;uniform vec4 checkpointO;uniform vec4 checkpointS;").replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{vec2 dq=vDetailPos.xz-checkpointO.xy;float cu=dot(dq,checkpointO.zw),cv=dot(dq,vec2(-checkpointO.w,checkpointO.z));if(cu>checkpointS.x&&cu<checkpointS.y&&cv>checkpointS.z&&cv<checkpointS.w)discard;}`)},Bn.material.needsUpdate=!0}let Ln=new W,_n=[];for(let c=0;c<s;c++)_n.push([c,0]);for(let c=1;c<s;c++)_n.push([s-1,c]);for(let c=s-2;c>=0;c--)_n.push([c,s-1]);for(let c=s-2;c>=0;c--)_n.push([0,c]);for(let c=1;c<_n.length;c++){let[g,v]=_n[c-1],[E,w]=_n[c],L=-e/2+g*e/(s-1),N=-n/2+v*n/(s-1),X=-e/2+E*e/(s-1),H=-n/2+w*n/(s-1);Ln.quad([L,o[v*s+g],N],[X,o[w*s+E],H],[X,u-90,H],[L,u-90,N],"#8f8974")}{let c=Ln.mesh(ct("#ffffff",{vertexColors:!0,side:mn}),St),g=c.geometry.attributes.position,v=c.geometry.attributes.color,E=Pe("#6c6f5c"),w=Pe("#f3d6b2"),L=new fn;for(let N=0;N<g.count;N++)L.copy(E).lerp(w,g.getY(N)<u-80?1:0),v.setXYZ(N,L.r,L.g,L.b);c.castShadow=c.receiveShadow=!1}Zt("#load-text").textContent="\u6309\u771F\u5B9E\u8F6E\u5ED3\u91CD\u5EFA\u5C4B\u9876\u3001\u7A97\u6237\u548C\u6CBF\u8857\u7ACB\u9762",await new Promise(requestAnimationFrame);function zs(c){let g=document.createElement("canvas");g.width=g.height=256;let v=g.getContext("2d");v.fillStyle=c==="roof"?"#e4e2da":"#e6e3d9",v.fillRect(0,0,256,256);let E=Li(c==="roof"?44:98);for(let L=0;L<3500;L++)v.fillStyle=`rgba(${E()>.5?"255,255,255":"50,55,44"},${E()*.07})`,v.fillRect(E()*256,E()*256,1+E()*3,1+E()*2);if(c==="roof"){for(let L=0;L<256;L+=12)v.fillStyle="#e3dfd540",v.fillRect(L,0,3,256),v.fillStyle="#222c2c2c",v.fillRect(L+8,0,2,256);for(let L=0;L<256;L+=20)v.fillStyle="#23333122",v.fillRect(0,L,256,1)}let w=new es(g);return w.wrapS=w.wrapT=eo,w.colorSpace=On,w.anisotropy=8,w}let z={"#6A6F72":"#7b8da2","#8A4B35":"#a9483a","#B4623F":"#c9603d","#D9A93A":"#f6c02c","#7A2E26":"#b63a2a","#8C6A3E":"#b98a45","#3D4141":"#6f7f92","#C0582E":"#dc6435"},gt={"#F0EEE8":"#fbf4e6","#D8D6CF":"#e6dece","#EAEAE6":"#f5efe2","#D8A035":"#f2b33a","#E4D9C4":"#f3e3c0"},Pt=zs("roof"),Ft=zs("wall"),Lt=new W,Le=new W,$e=new W,en=new W,an=new W,dn=[],ln=[],hn=[],Vn=[],wi="overture-6eed6b02-0a6b-40b7-9326-5247a9383063",Zn=new Set([609757872,609561169,t.buildings.find(c=>c.id===wi)?.osmId,609909704,609909706]);for(let c of t.areas)for(let g of c.frame?.replaces||[])Zn.add(t.buildings.find(v=>v.id===g)?.osmId);let ks=["#D9A93A","#7A2E26","#C0582E"],Jn=t.buildings.filter(c=>c.style==="temple"&&c.area>=240&&(ks.includes(c.roofColor)||c.osmId===609990009));for(let c of Jn)Zn.add(c.osmId);let pn=im,Dr=new Set(Object.values(pn));for(let c of Dr)Zn.add(c);let zn=[],Hs=[],Ur=(c,g)=>{let v=new fn(c);return v.offsetHSL(0,0,g),"#"+v.getHexString()};for(let c=0;c<t.buildings.length;c++){let ae=function(Ct){let Vt=-(Ct[0]-qt)*Xt+(Ct[1]-Et)*dt;return E+at*ri(1-Math.abs(Vt)/F,0,1)},g=t.buildings[c];if(Zn.has(g.osmId))continue;let v=g.ring,E=g.base+g.wallHeight,w=Li(g.osmId),L=w(),N=g.style==="temple",X=gt[g.wallColor]||g.wallColor||(g.precinct==="\u767E\u5C81\u5BAB"?"#e8dfc2":g.kind==="temple"?g.roofColor==="gold"?"#cdb787":"#e6dbc1":"#ebe6d9"),H=z[g.roofColor]||(g.roofColor?.startsWith("#")?g.roofColor:g.roofColor==="gold"?"#c1a14e":"#5b6062"),U=Ur(H,(L-.5)*.06),Q=g.levels||2,q=(g.wallHeight-.35)/Q,k=!!g.lattice,j=(g.eave??.5)*1.6,K=k?"#2f2721":"#56676a",lt=k?"#3a3029":"#687675",mt=0;v.forEach((Ct,Vt)=>{let xe=v[(Vt+1)%v.length];mt+=Ct[0]*xe[1]-xe[0]*Ct[1]});let Nt=new Set(g.partyEdges||[]);for(let Ct=0;Ct<v.length;Ct++){let nn=function(kn,Xn,wn,ys,ns,Kn,Jo=.035,Qa=null,sc=!1){let jo=Vt[0]+he*Xn+tt*Jo,Ni=Vt[1]+ie*Xn+Bt*Jo,Ji=ys/2,is=sc?Oe:he,_r=sc?je:ie;kn.quad([jo-is*Ji,wn,Ni-_r*Ji],[jo+is*Ji,wn,Ni+_r*Ji],[jo+is*Ji,wn+ns,Ni+_r*Ji],[jo-is*Ji,wn+ns,Ni-_r*Ji],Kn,Qa)},Vt=v[Ct],xe=v[(Ct+1)%v.length],ve=Math.hypot(xe[0]-Vt[0],xe[1]-Vt[1]);if(ve<.1)continue;let J=Math.min(g.base,_(...Vt)-.12),wt=Math.min(g.base,_(...xe)-.12),Tt=N?g.base+.5:Math.min(g.base+.5,J+1.2),Ot=N?g.base+.5:Math.min(g.base+.5,wt+1.2);if(Lt.quad([Vt[0],Tt,Vt[1]],[xe[0],Ot,xe[1]],[xe[0],E,xe[1]],[Vt[0],E,Vt[1]],X,[[0,Tt/8],[ve/8,Ot/8],[ve/8,E/8],[0,E/8]],c),(Tt-J>.25||Ot-wt>.25)&&$e.quad([Vt[0],J,Vt[1]],[xe[0],wt,xe[1]],[xe[0],Ot,xe[1]],[Vt[0],Tt,Vt[1]],"#9c9a93",null,c),Nt.has(Ct))continue;let tt=(mt>0?1:-1)*(xe[1]-Vt[1])/ve,Bt=(mt>0?-1:1)*(xe[0]-Vt[0])/ve,he=(xe[0]-Vt[0])/ve,ie=(xe[1]-Vt[1])/ve,Oe=Bt,je=-tt,ar=Ct===g.front&&g.frontDist!=null&&g.frontDist<14,Cs=g.shopfront&&ar&&ve>2.4;if(ve>2.4){let kn=Math.max(1,Math.floor(ve/(N?3.1:3.3))),Xn=N?0:-Math.floor((g.base+.35-Math.min(Tt,Ot))/q);for(let wn=Xn;wn<Q;wn++)if(!(wn===0&&Cs))for(let ys=0;ys<kn;ys++){if(Ct!==g.front||wn!==Q-1||ys%2)continue;let ns=(ys+.5)*ve/kn,Kn=g.base+.35+wn*q+(wn===0?.95:.8),Jo=Math.min(1.75,q*.54),Qa=N?1.3:k?1.1:1.4;wn<0&&Kn<Tt+(Ot-Tt)*ns/ve+.35||nn(en,ns,Kn,Qa,Jo,(ys+wn)%3?K:lt,.055)}if(Ct===g.front&&!Cs&&!N&&ve>3&&(nn(en,ve/2,g.base+.33,1.3,2.35,"#3a342d",.07),g.lanterns))for(let wn of[-1.15,1.15])zn.push([Vt[0]+he*(ve/2+wn)+tt*.45,g.base+2.45,Vt[1]+ie*(ve/2+wn)+Bt*.45])}if(Cs){let kn=Math.max(1,Math.floor(ve/3.2)),Xn=ve/kn;for(let wn=0;wn<kn;wn++){let ys=(wn+.5)*Xn;nn(en,ys,g.base+.42,Xn-.42,2.3,wn%2?"#2b2622":"#322b25",.06),g.lanterns&&wn<4&&zn.push([Vt[0]+he*(ys-Xn/2+.3)+tt*.62,g.base+2.55,Vt[1]+ie*(ys-Xn/2+.3)+Bt*.62])}nn(an,ve/2,g.base+2.78,ve-.1,.42,g.style==="oldStreet"?"#7b2d22":"#6d5a45",.07)}}let[dt,Xt]=g.axis,[qt,Et]=g.rectCenter,F=Math.max(.8,g.depth/2),at=g.roofRise;if([541482372,538484526,538484527,538484528,609990014,609990009].includes(g.osmId))continue;let it=(Ct,Vt)=>[Ct/6,Vt/6],xt=g.area/Math.max(1,g.width*g.depth),ut=g.partyGable?.12:j,rt=g.partyEave?Math.min(j,.15):j;if(g.hip&&xt>.82){let Ct=g.width/2+ut,Vt=g.depth/2+rt,xe=E-at*rt/F,ve=Math.max(0,g.width/2-g.depth/2),J=(ie,Oe,je)=>[qt+dt*ie-Xt*Oe,je,Et+Xt*ie+dt*Oe],wt=J(-Ct,-Vt,xe),Tt=J(Ct,-Vt,xe),Ot=J(Ct,Vt,xe),tt=J(-Ct,Vt,xe),Bt=J(-ve,0,E+at),he=J(ve,0,E+at);Le.quad(wt,Tt,he,Bt,U,[it(-Ct,-Vt),it(Ct,-Vt),it(ve,0),it(-ve,0)],c),Le.quad(Ot,tt,Bt,he,U,[it(Ct,Vt),it(-Ct,Vt),it(-ve,0),it(ve,0)],c),Le.tri(Tt,Ot,he,Ur(H,-.03),[it(Ct,-Vt),it(Ct,Vt),it(ve,0)],c),Le.tri(tt,wt,Bt,Ur(H,-.03),[it(-Ct,Vt),it(-Ct,-Vt),it(-ve,0)],c);for(let[ie,Oe]of[[wt,Tt],[Tt,Ot],[Ot,tt],[tt,wt],[Bt,he],[wt,Bt],[Tt,he],[Ot,he],[tt,Bt]])dn.push(...ie,...Oe);continue}let Rt=g.horseHead?1:1+2*ut/Math.max(2,g.width),Ce=1+2*rt/Math.max(2,g.depth),It=Ct=>{let Vt=(Ct[0]-qt)*dt+(Ct[1]-Et)*Xt,xe=-(Ct[0]-qt)*Xt+(Ct[1]-Et)*dt,ve=Vt*Rt,J=xe*Ce;return[qt+dt*ve-Xt*J,E+at*(1-Math.abs(J)/F),Et+Xt*ve+dt*J,ve,J]};for(let Ct=0;Ct<v.length;Ct++){let Vt=v[Ct],xe=v[(Ct+1)%v.length],ve=-(Vt[0]-qt)*Xt+(Vt[1]-Et)*dt,J=-(xe[0]-qt)*Xt+(xe[1]-Et)*dt,wt=Math.hypot(xe[0]-Vt[0],xe[1]-Vt[1]),Tt=ve*J<0;if(Tt&&g.horseHead&&wt>4){let tt=wt>9?5:3,Bt=tt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let he=0;he<tt;he++){let ie=he/tt,Oe=(he+1)/tt,je=[Vt[0]+(xe[0]-Vt[0])*ie,Vt[1]+(xe[1]-Vt[1])*ie],nn=[Vt[0]+(xe[0]-Vt[0])*Oe,Vt[1]+(xe[1]-Vt[1])*Oe],ar=E+(at+.95)*Bt[he]+.25,Cs=Math.max(ae(je),ae(nn))+.45,kn=Math.max(ar,Cs);Lt.quad([je[0],E,je[1]],[nn[0],E,nn[1]],[nn[0],kn,nn[1]],[je[0],kn,je[1]],X,null,c);let Xn=-(xe[1]-Vt[1])/wt*.3,wn=(xe[0]-Vt[0])/wt*.3;an.quad([je[0]-Xn,kn-.04,je[1]-wn],[nn[0]-Xn,kn-.04,nn[1]-wn],[nn[0],kn+.2,nn[1]],[je[0],kn+.2,je[1]],"#3e4144"),an.quad([je[0],kn+.2,je[1]],[nn[0],kn+.2,nn[1]],[nn[0]+Xn,kn-.04,nn[1]+wn],[je[0]+Xn,kn-.04,je[1]+wn],"#3e4144")}continue}let Ot=[Vt];if(Tt){let tt=ve/(ve-J);Ot.push([Vt[0]+(xe[0]-Vt[0])*tt,Vt[1]+(xe[1]-Vt[1])*tt])}Ot.push(xe);for(let tt=1;tt<Ot.length;tt++){let Bt=Ot[tt-1],he=Ot[tt];Lt.quad([Bt[0],E,Bt[1]],[he[0],E,he[1]],[he[0],ae(he),he[1]],[Bt[0],ae(Bt),Bt[1]],X,null,c)}}for(let Ct of g.roofTriangles){let Vt=Ct.map(It);Le.tri(...Vt.map(xe=>xe.slice(0,3)),U,Vt.map(xe=>it(xe[3],xe[4])),c)}for(let Ct=0;Ct<v.length;Ct++){let Vt=It(v[Ct]),xe=It(v[(Ct+1)%v.length]);dn.push(Vt[0],Vt[1]+.06,Vt[2],xe[0],xe[1]+.06,xe[2])}}let ao=Lt.mesh(ct("#ffffff",{vertexColors:!0,map:Ft,side:mn}),Wt),Ba=Le.mesh(ct("#ffffff",{vertexColors:!0,map:Pt,side:mn}),Wt);if(hn.push($e.mesh(ct("#ffffff",{vertexColors:!0,side:mn}),Wt)),Vn.push(en.mesh(ct("#ffffff",{vertexColors:!0,roughness:.4,metalness:.05,side:mn}),Wt)),an.mesh(ct("#ffffff",{vertexColors:!0,side:mn}),Wt),hn.push(ao,Ba),zn.length){let c=Kt=new Pr(ke(Ir[di].hiShapes).lantern,Be({color:"#c8261c",emissive:"#8a1208",emissiveIntensity:.55,roughness:.5}),zn.length),g=new xi;zn.forEach((v,E)=>{g.position.set(...v),g.scale.set(1,1.25,1),g.updateMatrix(),c.setMatrixAt(E,g.matrix)}),Wt.add(c),Vn.push(c)}if(Hs.length){let c=new Pr(new vi(.8,.55,.3),ct("#d8d8d2",{roughness:.6}),Hs.length),g=new xi;Hs.forEach((v,E)=>{g.position.set(v[0],v[1],v[2]),g.rotation.set(0,v[3],0),g.updateMatrix(),c.setMatrixAt(E,g.matrix)}),Wt.add(c)}let Ti=new An;Ti.setAttribute("position",new Ke(dn,3)),Wt.add(new Co(Ti,new no({color:"#2b2420",transparent:!0,opacity:.9})));function Ii(c,g,v,E,w,L,N,X=me,{hip:H=!1,upturn:U=!1}={}){let Q=new W,q=w/2,k=L/2,j=H?Math.max(1,q-k*.8):q,K=[g-q,v+(U?.6:0),E-k],lt=[g+q,v+(U?.6:0),E-k],mt=[g+q,v+(U?.6:0),E+k],Nt=[g-q,v+(U?.6:0),E+k],dt=[g-j,v+N,E],Xt=[g+j,v+N,E];Q.quad(K,lt,Xt,dt,"#ffffff"),Q.quad(Nt,dt,Xt,mt,"#ffffff"),Q.tri(K,dt,Nt,"#ffffff"),Q.tri(lt,mt,Xt,"#ffffff");let qt=X.clone();if(qt.map=Pt,qt.side=mn,Q.mesh(qt,c),rn(c,[dt,Xt],X===I?"#ba9144":"#5b6459"),U)for(let[Et,F,at,vt]of[[g-q,E-k,-1,-1],[g+q,E-k,1,-1],[g-q,E+k,-1,1],[g+q,E+k,1,1]])rn(c,[[Et-at*3,v+.03,F-vt*1.8],[Et,v+.6,F],[Et+at*.65,v+1.05,F+vt*.5]],"#71694c")}function hs(c,g,v){let E=new Tn;return E.position.set(c,_(c,g),g),E.userData.landmark=v,E.userData.placeId=rl(v),Wt.add(E),ln.push(E),E}function Di(c,g,v,E){let w=Math.atan2(v,E),L=Math.cos(w),N=Math.sin(w);return{rot:w,wp:(X,H)=>[c+X*L+H*N,g-X*N+H*L]}}function xn(c,g,v,E,w,L,N,X){let H=(k,j,K)=>[[0,0],[k/8,0],[k/8,K/8],[0,K/8]],U=w-E,Q=v-g,q=N-L;c.quad([g,E,N],[v,E,N],[v,w,N],[g,w,N],X,H(Q,0,U)),c.quad([v,E,L],[g,E,L],[g,w,L],[v,w,L],X,H(Q,0,U)),c.quad([v,E,N],[v,E,L],[v,w,L],[v,w,N],X,H(q,0,U)),c.quad([g,E,L],[g,E,N],[g,w,N],[g,w,L],X,H(q,0,U)),c.quad([g,w,N],[v,w,N],[v,w,L],[g,w,L],X,[[g/8,N/8],[v/8,N/8],[v/8,L/8],[g/8,L/8]])}let Vs=new Map;{let c=t.buildings.find(g=>g.name==="\u5316\u57CE\u5BFA");if(c){let[g,v]=c.rectCenter,{rot:E,wp:w}=Di(g,v,-c.axis[0],-c.axis[1]),L=c.depth/2,N=c.width/2,X=c.width/58.75,H=hs(g,v,"\u5316\u57CE\u5BFA");H.rotation.y=E;let U=H.position.y,Q=gt[c.wallColor]||c.wallColor||"#fbf4e6",q=z[c.roofColor]||c.roofColor||"#7b8da2",k="#3e4144",j="#4a4f50",K=new W,lt=new W,mt=new W,Nt=(vt,it,xt)=>{let ut=xt===Math.max?-1e9:1e9;for(let rt=0;rt<=4;rt++)for(let Rt=-2;Rt<=2;Rt++)ut=xt(ut,_(...w(Rt*L/2,vt+(it-vt)*rt/4)));return ut-U},dt=[{name:"\u7075\u5B98\u6BBF",hall:8,court:3.75,doc:3.7,h:6,rise:2.4,wing:2.6},{name:"\u5929\u738B\u6BBF",hall:9.5,court:4.5,doc:5.2,h:6.4,rise:2.85,wing:2.6},{name:"\u5927\u96C4\u5B9D\u6BBF",hall:11.5,court:7.5,doc:6.4,h:8,rise:3.45,wing:3},{name:"\u85CF\u7ECF\u697C",hall:14,court:0,doc:9.1,h:10.5,rise:4.2}],Xt=_(...w(0,N+6))-U,qt=N,Et=-1e9;for(let vt of dt){vt.front=qt,vt.hallBack=qt-vt.hall*X,vt.back=vt.hallBack-vt.court*X,qt=vt.back,vt.y=Math.max(Xt+vt.doc,Nt(vt.back,vt.front,Math.max)+.3,Et),Et=vt.y;let it=Nt(vt.back,vt.front,Math.min)-1.2;xn(mt,-L,L,it,vt.y,vt.back,vt.front,"#b9b7a4")}let F=.8;for(let[vt,it]of dt.entries()){let xt=it.hallBack,ut=it.front,rt=(xt+ut)/2,Rt=(ut-xt)/2,Ce=it.y+it.h,It=Ce+it.rise,ae=Ce-it.rise*F/Rt,Ct=Math.hypot(Rt+F,It-ae);xn(K,-L,L,it.y,Ce,xt,ut,Q);for(let J of[-1,1])K.tri([J*L,Ce,xt],[J*L,Ce,ut],[J*L,It,rt],Q,[[0,0],[Rt/4,0],[Rt/8,it.rise/8]]);lt.quad([-L,ae,ut+F],[L,ae,ut+F],[L,It,rt],[-L,It,rt],q,[[-L/6,0],[L/6,0],[L/6,Ct/6],[-L/6,Ct/6]]),lt.quad([L,ae,xt-F],[-L,ae,xt-F],[-L,It,rt],[L,It,rt],q,[[L/6,0],[-L/6,0],[-L/6,Ct/6],[L/6,Ct/6]]),xn(mt,-L,L,It-.12,It+.32,rt-.22,rt+.22,j);let Vt=it.hall>9?5:3,xe=Vt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let J of[-1,1])for(let wt=0;wt<Vt;wt++){let Tt=xt+(ut-xt)*wt/Vt,Ot=xt+(ut-xt)*(wt+1)/Vt,tt=Ce+(it.rise+.95)*xe[wt]+.3,Bt=J*L-J*.36,he=J*L+J*.06,ie=J*L-J*.48,Oe=J*L+J*.18;xn(K,Math.min(Bt,he),Math.max(Bt,he),Ce,tt,Tt,Ot,Q),xn(mt,Math.min(ie,Oe),Math.max(ie,Oe),tt,tt+.2,Tt-.06,Ot+.06,k)}let ve=ut+.06;if(vt===0){for(let J of[-L*.46,0,L*.46]){let wt=J?2.6:3.3,Tt=J?3.7:4.5,Ot=new Lr;Ot.moveTo(-wt/2,0),Ot.lineTo(wt/2,0),Ot.lineTo(wt/2,Tt-wt/2),Ot.absarc(0,Tt-wt/2,wt/2,0,Math.PI,!1),Ot.lineTo(-wt/2,0);let tt=new Ze(new Pl(Ot,14),O);tt.position.set(J,it.y+.02,ve),H.add(tt)}xn(mt,-2.2,2.2,it.y+4.9,it.y+5.7,ve,ve+.12,"#2b2622");for(let J of[-L*.7,-L*.23,L*.23,L*.7]){let wt=new Ze(new Gi(.42,10,7),_t);wt.position.set(J,Ce-.75,ut+.55),wt.scale.y=1.22,H.add(wt)}}else if(vt===1){xn(mt,-1.8,1.8,it.y,it.y+3.4,ve-.02,ve+.06,"#3a2a1f");for(let J of[-1,1])xn(mt,J*5.2-1.1,J*5.2+1.1,it.y+1.4,it.y+3.2,ve-.02,ve+.05,"#3a3029")}else if(vt===2){for(let wt=0;wt<=5;wt++){let Tt=-L+1.2+wt*(2*L-2.4)/5;we(H,Tt,it.y,ut+.42,.2,it.h-.1,_t)}for(let wt=0;wt<5;wt++){let Tt=-L+1.2+(wt+.5)*(2*L-2.4)/5,Ot=(2*L-2.4)/5-.5;xn(mt,Tt-Ot/2,Tt+Ot/2,it.y+.2,it.y+it.h*.72,ve-.02,ve+.05,"#8a3a2a");for(let tt=1;tt<4;tt++)xn(mt,Tt-Ot/2,Tt+Ot/2,it.y+.2+tt*it.h*.18-.04,it.y+.2+tt*it.h*.18+.04,ve,ve+.08,"#4a2a20")}xn(mt,-2,2,Ce-1.3,Ce-.5,ve+.05,ve+.14,"#2b2622")}else{for(let J of[ut+.05,xt-.05])for(let wt=0;wt<3;wt++)for(let Tt=0;Tt<5;Tt++){let Ot=-L+(Tt+.5)*2*L/5,tt=it.y+.9+wt*3.3;xn(mt,Ot-.85,Ot+.85,tt,tt+1.7,J-.03,J+.03,"#3a2a1f"),xn(mt,Ot-.04,Ot+.04,tt,tt+1.7,J-.05,J+.05,"#5a4633")}for(let J=1;J<3;J++)xn(mt,-L,L,it.y+J*3.3+.2,it.y+J*3.3+.38,ut,ut+.45,"#5a4633")}if(it.court>0){let J=it.back,wt=it.hallBack,Tt=it.wing;for(let ie of[-1,1]){let Oe=ie*L,je=ie*(L-Tt),nn=vt===2?3.2:3.6,ar=it.y+nn+1.1,Cs=it.y+nn-.1;xn(K,Math.min(Oe,je),Math.max(Oe,je),it.y,it.y+nn,J+.02,wt-.02,Q),xn(K,Math.min(Oe,Oe-ie*.3),Math.max(Oe,Oe-ie*.3),it.y+nn,ar,J+.02,wt-.02,Q),lt.quad([Oe,ar,J],[Oe,ar,wt],[je-ie*.6,Cs,wt],[je-ie*.6,Cs,J],q,[[J/6,0],[wt/6,0],[wt/6,(Tt+.6)/6],[J/6,(Tt+.6)/6]]);let kn=je-ie*.05;if(vt===2)for(let Xn=0;Xn<4;Xn++){let wn=J+(wt-J)*(Xn+.5)/4;xn(mt,Math.min(kn,kn-ie*.18),Math.max(kn,kn-ie*.18),it.y+.3,it.y+2.3,wn-.55,wn+.55,"#77736a")}else for(let Xn=0;Xn<2;Xn++){let wn=J+(wt-J)*(Xn+.5)/2;xn(mt,Math.min(kn,kn-ie*.06),Math.max(kn,kn-ie*.06),it.y+1,it.y+2.6,wn-.7,wn+.7,"#3a3029")}}let Ot=dt[vt+1],tt=Ot.y-it.y,Bt=Math.max(1,Math.ceil(tt/.18)),he=Math.min(.32,(wt-J)*.7/Bt);for(let ie=0;ie<Bt;ie++)xn(mt,-3,3,it.y-.05,Ot.y-ie*tt/Bt,J+ie*he,J+(ie+1)*he,"#c2bfb0")}}{let vt=dt[0],it=_(...w(0,N+3))-U,xt=vt.y-it;if(xt>.25){let ut=Math.ceil(xt/.17),rt=.33;for(let Rt=0;Rt<ut;Rt++)xn(mt,-4.5,4.5,Math.min(it,Xt)-1,vt.y-(Rt+1)*xt/ut,N+Rt*rt,N+(Rt+1)*rt,"#c2bfb0");for(let Rt of[-1,1])xn(mt,Rt*5.4-.5,Rt*5.4+.5,it,it+.7,N+ut*rt-1.1,N+ut*rt-.1,"#9f9d92"),xn(mt,Rt*5.4-.35,Rt*5.4+.35,it+.7,it+1.8,N+ut*rt-.95,N+ut*rt-.25,"#9f9d92")}}K.mesh(ct("#ffffff",{vertexColors:!0,map:Ft,side:mn}),H),lt.mesh(ct("#ffffff",{vertexColors:!0,map:Pt,side:mn}),H),mt.mesh(ct("#ffffff",{vertexColors:!0,side:mn}),H),Vs.set("\u5316\u57CE\u5BFA",U+dt[2].y+dt[2].h+dt[2].rise);let at=t.places.find(vt=>vt.n==="\u5316\u57CE\u5BFA");at&&(at.modelNote="\u6A21\u578B\u6309 OpenStreetMap \u5B9E\u6D4B\u5360\u5730\uFF08\u7EA6 59 \xD7 20 \u7C73\uFF0C\u8F74\u7EBF\u671D\u5411\u653E\u751F\u6C60\uFF09\u590D\u539F\u56DB\u8FDB\u9662\u843D\uFF1A\u7075\u5B98\u6BBF\u3001\u5929\u738B\u6BBF\u3001\u5927\u96C4\u5B9D\u6BBF\u3001\u85CF\u7ECF\u697C\uFF0C\u8FDB\u6DF1\u6309\u5B98\u65B9\u89C4\u5212\u6BD4\u4F8B\u7F29\u653E\uFF0C\u53F0\u57FA\u9010\u8FDB\u5347\u9AD8 3.7 / 1.5 / \u7EA6 1.2 / 2.7 \u7C73\uFF1B\u7B2C\u4E09\u3001\u56DB\u8FDB\u4E4B\u95F4\u4E3A\u7891\u5ECA\u9662\u3002\u5355\u4F53\u7ACB\u9762\u4E0E\u7EC6\u90E8\u4E3A\u8FD1\u4F3C\u3002")}}{let c=t.buildings.find(v=>v.id===wi),g=t.places.find(v=>v.n==="\u8089\u8EAB\u5B9D\u6BBF");if(c&&g){let[v,E]=c.rectCenter,{rot:w,wp:L}=Di(v,E,-c.axis[0],-c.axis[1]),N=c.depth,X=c.width,H=hs(v,E,"\u8089\u8EAB\u5B9D\u6BBF");H.rotation.y=w;let U=H.position.y,Q=ct("#55606a",{roughness:.7,metalness:.25}),q=-1e9,k=1e9;for(let qt=-2;qt<=2;qt++)for(let Et=-2;Et<=2;Et++){let F=_(...L(qt*N/4,Et*X/4));q=Math.max(q,F),k=Math.min(k,F)}let j=q-U+.9,K=N-3.6,lt=X-3.6;Jt(H,0,k-U-1,0,N+1.2,j-(k-U-1),X+1.2,be),Jt(H,0,j,0,K,6.2,lt,_t),Ii(H,0,j+6.2,0,N+1.2,X+1.2,2.4,Q,{hip:!0,upturn:!0}),Jt(H,0,j+6.2,0,K*.72,4.6,lt*.72,_t),Ii(H,0,j+10.8,0,K*.72+2.6,lt*.72+2.6,3.6,Q,{hip:!0,upturn:!0});let mt=[...Array(6)].map((qt,Et)=>-(N/2-.45)+Et*(N-.9)/5),Nt=[1,2,3,4].map(qt=>-(X/2-.45)+qt*(X-.9)/5);for(let qt of[-1,1]){for(let Et of mt)we(H,Et,j,qt*(X/2-.45),.22,6.2,be);for(let Et of Nt)we(H,qt*(N/2-.45),j,Et,.22,6.2,be)}for(let qt of[-K/3,0,K/3])Jt(H,qt,j+.1,lt/2+.02,K/3-.5,4.3,.1,O);Jt(H,0,j+4.8,lt/2+.08,2.6,.8,.12,I);let dt=_(...L(0,X/2+2.5))-U,Xt=j-dt;if(Xt>.2){let qt=Math.ceil(Xt/.17);for(let Et=0;Et<qt;Et++)Jt(H,0,dt-.6,X/2+.6+Et*.32+.16,6,j-(Et+1)*Xt/qt-(dt-.6),.32,be)}Vs.set("\u8089\u8EAB\u5B9D\u6BBF",U+j+14.4),g.modelNote="\u6309\u5B98\u65B9\u63CF\u8FF0\u590D\u539F\u5317\u5411\u5165\u53E3\u3001\u7EA2\u5899\u3001\u6DF1\u8272\u94C1\u74E6\u91CD\u6A90\u6B47\u5C71\u3001\u7EA6 15 \u7C73\u6BBF\u9AD8\u4E0E 20 \u6839\u5916\u56F4\u77F3\u67F1\uFF1B\u4E3B\u6BBF\u843D\u5728\u5730\u56FE\u70B9\u4F4D\u5904\u7684\u5F71\u50CF\u8BC6\u522B\u8F6E\u5ED3\u4E0A\uFF0C\u4E24\u4FA7\u9EC4\u5899\u914D\u6BBF\u6309\u5404\u81EA\u8F6E\u5ED3\u5EFA\u6A21\u3002\u6BBF\u4F53\u6BD4\u4F8B\u4E0E\u53F0\u9636\u4E3A\u8FD1\u4F3C\u3002"}}function jn(c,g,v,{repeat:E=!1}={}){let w=document.createElement("canvas");w.width=c,w.height=g,v(w.getContext("2d"),c,g);let L=new es(w);return L.colorSpace=On,L.anisotropy=8,E&&(L.wrapS=L.wrapT=eo),L}function Ts(c,g,v,E,w,L,N,{back:X=!1,emissive:H=0}={}){let U=new Ze(new ts(w,L),Be({map:N,roughness:.6,emissive:H?"#ffffff":"#000000",emissiveMap:H?N:null,emissiveIntensity:H}));return U.position.set(g,v+L/2,E),X&&(U.rotation.y=Math.PI),c.add(U),U}let tu='"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';function Od(c,g){let v=ri((c+e/2)/e*(s-1),0,s-1.001),E=ri((g+n/2)/n*(s-1),0,s-1.001),w=v|0,L=E|0,N=v-w,X=E-L,H=o[L*s+w],U=o[L*s+w+1],Q=o[(L+1)*s+w],q=o[(L+1)*s+w+1];return N+X<=1?H+N*(U-H)+X*(Q-H):q+(1-N)*(Q-q)+(1-X)*(U-q)}function hi(c,g){let v=Od(c,g);return y?y.height(c,g,v):v}function Fd(c,g,v,E,w=3.5,L=[]){let N=Ks.triangulateShape(g.map(U=>new fe(U[0],U[1])),L.map(U=>U.map(Q=>new fe(Q[0],Q[1])))),X=g.concat(...L),H=(U,Q,q)=>{if(Math.max(Math.hypot(U[0]-Q[0],U[1]-Q[1]),Math.hypot(Q[0]-q[0],Q[1]-q[1]),Math.hypot(q[0]-U[0],q[1]-U[1]))>w){let j=(Nt,dt)=>[(Nt[0]+dt[0])/2,(Nt[1]+dt[1])/2],K=j(U,Q),lt=j(Q,q),mt=j(q,U);H(U,K,mt),H(K,Q,lt),H(mt,lt,q),H(K,lt,mt);return}(Q[1]-U[1])*(q[0]-U[0])-(Q[0]-U[0])*(q[1]-U[1])<0&&([Q,q]=[q,Q]),c.tri([U[0],hi(...U)+v,U[1]],[Q[0],hi(...Q)+v,Q[1]],[q[0],hi(...q)+v,q[1]],E)};for(let[U,Q,q]of N)H(X[U],X[Q],X[q])}function Bd(c){let g=0;return c.forEach((v,E)=>{let w=c[(E+1)%c.length];g+=v[0]*w[1]-w[0]*v[1]}),g>0?1:-1}function zd(c,g,{h:v=.3,w:E=.35,co:w="#a39e91"}={}){let L=Bd(g);for(let N=0;N<g.length;N++){let X=g[N],H=g[(N+1)%g.length],U=Math.hypot(H[0]-X[0],H[1]-X[1]);if(U<.05)continue;let Q=Math.ceil(U/2.5),q=-L*(H[1]-X[1])/U*E,k=L*(H[0]-X[0])/U*E;for(let j=0;j<Q;j++){let K=[X[0]+(H[0]-X[0])*j/Q,X[1]+(H[1]-X[1])*j/Q],lt=[X[0]+(H[0]-X[0])*(j+1)/Q,X[1]+(H[1]-X[1])*(j+1)/Q],mt=hi(...K),Nt=hi(...lt),dt=[K[0]+q,K[1]+k],Xt=[lt[0]+q,lt[1]+k],qt=hi(...dt),Et=hi(...Xt);c.quad([K[0],mt-.25,K[1]],[lt[0],Nt-.25,lt[1]],[lt[0],Nt+v,lt[1]],[K[0],mt+v,K[1]],w),c.quad([K[0],mt+v,K[1]],[lt[0],Nt+v,lt[1]],[Xt[0],Et+v,Xt[1]],[dt[0],qt+v,dt[1]],w),c.quad([dt[0],qt+v,dt[1]],[Xt[0],Et+v,Xt[1]],[Xt[0],Et+.08,Xt[1]],[dt[0],qt+.08,dt[1]],w)}}}{let c=t.areas.filter(v=>v.kind==="plaza"),g=t.areas.find(v=>v.id==="r4-plaza-lawn");if(c.length){let v=jn(512,512,(U,Q)=>{let q=Li(311),k=64;U.fillStyle="#7f7a70",U.fillRect(0,0,Q,Q);for(let j=0;j<16;j++)for(let K=-1;K<9;K++){let lt=q(),mt=K*k+j%2*k/2,Nt=j*k/2,dt=((Math.floor((mt+k/4)/256)+Math.floor(Nt/256))%2+2)%2,Xt=dt?[172,166,153]:[188,182,168];U.fillStyle=`rgb(${Xt[0]+lt*18|0},${Xt[1]+lt*16|0},${Xt[2]+lt*14|0})`,U.fillRect(mt+1.5,Nt+1.5,k-3,k/2-3)}U.fillStyle="#857f73",U.fillRect(0,0,Q,32),U.fillRect(0,0,32,Q),U.fillStyle="#c9c2b0",U.fillRect(0,32,Q,5),U.fillRect(32,0,5,Q),U.fillRect(0,0,Q,3),U.fillRect(0,0,3,Q);for(let j=0;j<12e3;j++)U.fillStyle=`rgba(${q()<.5?"255,255,255":"40,40,36"},${q()*.1})`,U.fillRect(q()*Q,q()*Q,1.5,1.5)},{repeat:!0}),E=new W,w=new W,L=(U,Q)=>{let q=!1;for(let k=0,j=Q.length-1;k<Q.length;j=k++){let K=Q[k],lt=Q[j];K[1]>U[1]!=lt[1]>U[1]&&U[0]<(lt[0]-K[0])*(U[1]-K[1])/(lt[1]-K[1])+K[0]&&(q=!q)}return q};for(let U of c)Fd(E,U.ring,.16,"#ffffff",3.5,g&&g.ring.every(Q=>L(Q,U.ring))?[g.ring]:[]),zd(w,U.ring);let N=E.mesh(ct("#ffffff",{map:v,roughness:.93}),St);if(N.castShadow=!1,g){let U=jn(256,256,(F,at)=>{let vt=Li(77);F.fillStyle="#6f8b4f",F.fillRect(0,0,at,at);for(let it=0;it<6e3;it++)F.fillStyle=`rgba(${vt()<.5?"150,180,100":"50,80,40"},${.25*vt()})`,F.fillRect(vt()*at,vt()*at,1,2+vt()*3)},{repeat:!0}),Q=new W;Fd(Q,g.ring,.24,"#ffffff",1.5);let q=Q.mesh(ct("#ffffff",{map:U,roughness:1}),St);q.castShadow=!1,zd(w,g.ring,{h:.4,w:.3,co:"#b3ad9f"});let k=g.ring,j=[k.reduce((F,at)=>F+at[0],0)/k.length,k.reduce((F,at)=>F+at[1],0)/k.length],K=[k[1][0]-k[0][0],k[1][1]-k[0][1]],lt=[k[2][0]-k[1][0],k[2][1]-k[1][1]],mt=Math.hypot(...K),Nt=Math.hypot(...lt),dt=[K[0]/mt,K[1]/mt],Xt=[lt[0]/Nt,lt[1]/Nt],qt=[];for(let F=0;F<=128;F++){let at=F/128*Math.PI*2;qt.push([j[0]+dt[0]*Math.cos(at)*mt*.36+Xt[0]*Math.sin(at)*Nt*.4,j[1]+dt[1]*Math.cos(at)*mt*.36+Xt[1]*Math.sin(at)*Nt*.4])}let Et=new W;for(let F=1;F<qt.length;F++){let at=qt[F-1],vt=qt[F],it=Math.hypot(vt[0]-at[0],vt[1]-at[1]),xt=-(vt[1]-at[1])/it*.8,ut=(vt[0]-at[0])/it*.8;Et.quad([at[0]-xt,hi(at[0]-xt,at[1]-ut)+.45,at[1]-ut],[vt[0]-xt,hi(vt[0]-xt,vt[1]-ut)+.45,vt[1]-ut],[vt[0]+xt,hi(vt[0]+xt,vt[1]+ut)+.45,vt[1]+ut],[at[0]+xt,hi(at[0]+xt,at[1]+ut)+.45,at[1]+ut],"#c9c3b2")}Et.mesh(ct("#ffffff",{vertexColors:!0,roughness:.95,side:mn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),St)}w.mesh(ct("#ffffff",{vertexColors:!0,roughness:.9,side:mn}),St);let X=[];for(let U of c){let Q=Bd(U.ring),q=8;for(let k=0;k<U.ring.length;k++){let j=U.ring[k],K=U.ring[(k+1)%U.ring.length],lt=Math.hypot(K[0]-j[0],K[1]-j[1]);if(lt<.05)continue;let mt=-Q*(K[1]-j[1])/lt,Nt=Q*(K[0]-j[0])/lt;for(let dt=q;dt<lt;dt+=16){let Xt=j[0]+(K[0]-j[0])*dt/lt+mt*1.2,qt=j[1]+(K[1]-j[1])*dt/lt+Nt*1.2;X.push([Xt,hi(Xt,qt)+.16,qt])}q=((q-lt)%16+16)%16}}if(X.length){let U=new xi,Q=new Pr(new Vi(.07,.11,4.2,6),ct("#34383a",{roughness:.5,metalness:.4}),X.length),q=new Pr(new vi(.46,.62,.46),Be({color:"#f3e2b8",emissive:"#ffcf7a",emissiveIntensity:.45,roughness:.5}),X.length),k=new Pr(new io(.42,.34,4),ct("#2f3333"),X.length);X.forEach((j,K)=>{U.rotation.set(0,Math.PI/4,0),U.position.set(j[0],j[1]+2.1,j[2]),U.updateMatrix(),Q.setMatrixAt(K,U.matrix),U.position.set(j[0],j[1]+4.45,j[2]),U.updateMatrix(),q.setMatrixAt(K,U.matrix),U.position.set(j[0],j[1]+4.93,j[2]),U.updateMatrix(),k.setMatrixAt(K,U.matrix)});for(let j of[Q,q,k])j.castShadow=!0,At.add(j)}let H=t.places.find(U=>U.n==="\u795E\u5149\u5CAD\u5E7F\u573A");H&&(Vs.set(H.n,_(H.x,H.z)+3),H.modelNote="\u5E7F\u573A\u94FA\u88C5\u3001\u8DEF\u7F18\u3001\u706F\u67F1\u4E0E\u897F\u5317\u89D2\u8349\u576A\u6309\u536B\u661F\u5F71\u50CF\u793A\u610F\u590D\u539F\uFF1B\u94FA\u5730\u7EB9\u6837\u4E0E\u706F\u5177\u6837\u5F0F\u4E3A\u793A\u610F\u3002")}}for(let c of t.roads){if(c.model!=="stair")continue;let[g,v]=c.pts,E=Math.hypot(v[0]-g[0],v[1]-g[1]),w=c.width/2,L=.4,N=w-L,{rot:X,wp:H}=Di(g[0],g[1],(v[0]-g[0])/E,(v[1]-g[1])/E),U=hs(g[0],g[1],"\u4E09\u89D2\u6D32\u8F66\u7AD9");U.rotation.y=X;let Q=U.position.y,q=(at,vt)=>{let[it,xt]=H(at,vt);return Math.max(_(it,xt),hi(it,xt))},k=.25,j=Math.ceil(E/k),K=[];for(let at=0;at<=j;at++){let vt=-1e9;for(let it=-w;it<=w+.01;it+=w/3)vt=Math.max(vt,q(it,Math.min(E,at*k)));K.push(vt+.06)}for(let at=j-1;at>=0;at--)K[at]=Math.max(K[at],K[at+1]);let lt=K[0],mt=K[j],Nt=Math.max(1,Math.round((lt-mt)/.15)),dt=(lt-mt)/Nt,Xt=ct("#bdb8aa",{roughness:.85}),qt=ct("#9d998b",{roughness:.9}),Et=ct("#d2cdc0",{roughness:.8});for(let at=0,vt=0,it=0;at<Nt&&it<E;at++){let xt=lt-at*dt;for(;vt<j&&K[vt]>xt-dt+1e-6;)vt++;let ut=Math.min(E,Math.max(it+.28,vt*k)),rt=(it+ut)/2,Rt=1e9;for(let ae of[it,rt,ut])for(let Ct of[-w,0,w])Rt=Math.min(Rt,q(Ct,ae));let Ce=Rt-.8-Q,It=xt-Q;Jt(U,0,Ce,rt,2*N,It-Ce,ut-it,Xt);for(let ae of[-1,1])Jt(U,ae*(N+L/2),Ce,rt,L,It+.85-Ce,ut-it,qt),Jt(U,ae*(N+L/2),It+.85,rt,L+.1,.1,ut-it,Et);it=ut}let F=t.places.find(at=>at.n==="\u4E09\u89D2\u6D32\u8F66\u7AD9");F&&(F.modelNote="\u8F66\u7AD9\u65C1\u4E0B\u5230\u795E\u5149\u5CAD\u5E7F\u573A\u7684\u53F0\u9636\u6309\u7528\u6237\u8BF4\u660E\u793A\u610F\u590D\u539F\uFF1A\u9AD8\u5DEE\u7EA6 12 \u7C73\uFF08\u5E7F\u573A\u5730\u9762\u5DF2\u6309\u6B64\u4FEE\u6B63\uFF09\uFF1B\u53F0\u9636\u5BBD\u5EA6\u3001\u7EA7\u6570\u548C\u8E0F\u6B65\u5C3A\u5BF8\u4E3A\u4F30\u8BA1\u3002")}{let c=t.buildings.find(v=>v.osmId===609909704),g=t.places.find(v=>v.n==="\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");if(c){let[v,E]=c.rectCenter,w=-c.axis[1],L=c.axis[0];_(v+w*6,E+L*6)>_(v-w*6,E-L*6)&&(w=-w,L=-L);let{rot:N,wp:X}=Di(v,E,w,L),H=hs(v,E,g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");H.rotation.y=N;let U=H.position.y,Q=c.width,q=c.depth,k=-1e9,j=1e9;for(let J=-3;J<=3;J++){k=Math.max(k,_(...X(J*Q/6,-q/2)),_(...X(J*Q/6,0)));for(let wt of[-q/2,0,q/2,q/2+4])j=Math.min(j,_(...X(J*Q/6,wt)))}let K=_(...X(0,q/2+3))-U,lt=Math.max(k-U+.25,K+1.2),mt=j-U-1.2,Nt=ct("#b3312a",{roughness:.7}),dt=ct("#dcd9cf",{roughness:.6}),Xt=ct("#5d6a74",{roughness:.8}),qt=ct("#2a6184",{roughness:.7}),Et=new Tn;Et.position.y=lt,H.add(Et),Jt(H,0,mt,(-q/2+2.8)/2,Q-.2,lt-mt,2.8+q/2,be);{let J=lt-K,wt=Math.max(1,Math.ceil(J/.16)),Tt=new W;for(let Ot=0;Ot<wt;Ot++){let tt=lt-(Ot+1)*J/wt,Bt=2.8+Ot*.32;Jt(H,0,mt,Bt+.16,17,tt-mt,.32,dt);for(let he of[-1,1]){let ie=he*8.72;Tt.quad([ie-.14*he,tt,Bt],[ie-.14*he,tt,Bt+.32],[ie-.14*he,tt+.9,Bt+.32],[ie-.14*he,tt+.9,Bt],"#e2dfd6"),Tt.quad([ie+.14*he,tt,Bt],[ie+.14*he,tt,Bt+.32],[ie+.14*he,tt+.9,Bt+.32],[ie+.14*he,tt+.9,Bt],"#d6d3c9"),Tt.quad([ie-.14,tt+.9,Bt],[ie+.14,tt+.9,Bt],[ie+.14,tt+.9,Bt+.32],[ie-.14,tt+.9,Bt+.32],"#eeebe3"),Ot%3===0&&Jt(H,ie,tt,Bt+.16,.3,1.15,.3,dt)}}Tt.mesh(ct("#ffffff",{vertexColors:!0,roughness:.6,side:mn}),H)}let F=10.7,at=9,vt=new Lr,it=(J,wt,Tt)=>{vt.lineTo(J-wt,0),vt.lineTo(J-wt,Tt),vt.absarc(J,Tt,wt,Math.PI,0,!0),vt.lineTo(J+wt,0)};vt.moveTo(-F,0),it(-6.8,1.9,3.9),it(0,2.7,5.2),it(6.8,1.9,3.9),vt.lineTo(F,0),vt.lineTo(F,at),vt.lineTo(-F,at),vt.lineTo(-F,0);let xt=new Ze(new Cl(vt,{depth:1.5,bevelEnabled:!1,curveSegments:18}),Nt);xt.position.z=-.2,xt.castShadow=xt.receiveShadow=!0,Et.add(xt);for(let[J,wt,Tt]of[[-6.8,1.9,3.9],[0,2.7,5.2],[6.8,1.9,3.9]]){let Ot=new Lr;Ot.moveTo(J-wt-.32,0),Ot.lineTo(J-wt-.32,Tt),Ot.absarc(J,Tt,wt+.32,Math.PI,0,!0),Ot.lineTo(J+wt+.32,0),Ot.lineTo(J+wt,0),Ot.lineTo(J+wt,Tt),Ot.absarc(J,Tt,wt,0,Math.PI,!1),Ot.lineTo(J-wt,0),Ot.lineTo(J-wt-.32,0);let tt=new Ze(new Cl(Ot,{depth:.06,bevelEnabled:!1,curveSegments:18}),ct("#e4ddca",{roughness:.6}));tt.position.z=1.3,Et.add(tt)}for(let J of[-9.7,-3.8,3.8,9.7])Jt(Et,J,0,.55,J*J>40?2.3:2.5,.7,1.8,dt);let ut=J=>jn(128,700,(wt,Tt,Ot)=>{wt.fillStyle="#a52a22",wt.fillRect(0,0,Tt,Ot),wt.strokeStyle="#d9b04a",wt.lineWidth=5,wt.strokeRect(8,8,Tt-16,Ot-16),wt.fillStyle="#f0c85a",wt.font=`700 70px ${tu}`,wt.textAlign="center",wt.textBaseline="middle",[...J].forEach((tt,Bt)=>wt.fillText(tt,Tt/2,50+Bt*(Ot-100)/(J.length-1)))});Ts(Et,-3.8,2.95,1.33,1.05,5.85,ut("\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B")),Ts(Et,3.8,2.95,1.33,1.05,5.85,ut("\u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0"));let rt=jn(2048,160,(J,wt,Tt)=>{J.fillStyle="#1f4f78",J.fillRect(0,0,wt,Tt),J.fillStyle="#2f8466",J.fillRect(0,0,wt,26),J.fillRect(0,Tt-26,wt,26),J.fillStyle="#d8ad45",J.fillRect(0,26,wt,5),J.fillRect(0,Tt-31,wt,5);let Ot=Li(5);for(let tt=40;tt<wt;tt+=170){J.strokeStyle="#e8e4d6",J.lineWidth=4,J.beginPath(),J.arc(tt,Tt/2,34,0,Math.PI*2),J.stroke(),J.fillStyle="#3a7fb0",J.beginPath(),J.arc(tt,Tt/2,26,0,Math.PI*2),J.fill(),J.fillStyle="#d8ad45",J.beginPath(),J.arc(tt,Tt/2,9,0,Math.PI*2),J.fill(),J.strokeStyle="#d8ad45",J.lineWidth=5,J.beginPath(),J.moveTo(tt+48,Tt/2);for(let Bt=0;Bt<6;Bt++)J.quadraticCurveTo(tt+58+Bt*14,Tt/2+(Bt%2?-22:22)*(.6+Ot()*.4),tt+66+Bt*14,Tt/2);J.stroke()}for(let tt=0;tt<wt;tt+=18)J.fillStyle=tt%36?"#f4f1e6":"#c44b3a",J.fillRect(tt,8,10,10),J.fillRect(tt,Tt-18,10,10)});Jt(Et,0,at,.55,2*F+.5,1.75,1.75,qt),Ts(Et,0,at,1.43,2*F+.5,1.75,rt),Ts(Et,0,at,-.33,2*F+.5,1.75,rt,{back:!0});let Rt=jn(840,250,(J,wt,Tt)=>{J.fillStyle="#b8862f",J.fillRect(0,0,wt,Tt),J.fillStyle="#e3bf62",J.fillRect(10,10,wt-20,Tt-20),J.fillStyle="#161412",J.fillRect(34,34,wt-68,Tt-68),J.fillStyle="#e6c25e",J.font=`700 132px ${tu}`,J.textAlign="center",J.textBaseline="middle",["\u76E1","\u7121","\u9858","\u884C"].forEach((Ot,tt)=>J.fillText(Ot,wt*(.2+.2*tt),Tt/2+4))});Ts(Et,0,at+.15,1.5,4.2,1.25,Rt,{emissive:.12});let Ce=jn(512,160,(J,wt,Tt)=>{J.fillStyle="#2c6a52",J.fillRect(0,0,wt,Tt);for(let Ot=0;Ot<wt;Ot+=64)J.fillStyle="#1f4f78",J.fillRect(Ot+6,20,52,70),J.fillStyle="#d8ad45",J.fillRect(Ot+26,10,12,90),J.fillStyle="#8a2f25",J.fillRect(Ot+4,100,56,40);J.fillStyle="#d8ad45",J.fillRect(0,0,wt,6),J.fillRect(0,Tt-6,wt,6)});Jt(Et,0,at+1.75,.55,6.8,2.55,1.3,qt),Ts(Et,0,at+1.75,1.21,6.8,2.55,Ce),Ts(Et,0,at+1.75,-.11,6.8,2.55,Ce,{back:!0});let It=jn(180,320,(J,wt,Tt)=>{J.fillStyle="#c79a3c",J.fillRect(0,0,wt,Tt),J.fillStyle="#1a1715",J.fillRect(22,34,wt-44,Tt-68),J.fillStyle="#e6c25e",J.font=`700 92px ${tu}`,J.textAlign="center",J.textBaseline="middle",J.fillText("\u5C71",wt/2,Tt*.33),J.fillText("\u9580",wt/2,Tt*.68)});Ts(Et,0,at+1.95,1.25,.8,1.45,It,{emissive:.12});for(let J of[-1,1])Jt(Et,J*6.8,at+1.75,.55,4.8,1.05,1.1,qt),Ts(Et,J*6.8,at+1.75,1.11,4.8,1.05,Ce);Ii(Et,0,at+4.3,.55,9.4,4.8,2.3,Xt,{hip:!0,upturn:!0});for(let J of[-1,1])Ii(Et,J*6.8,at+2.8,.55,6.4,4.2,1.8,Xt,{hip:!0,upturn:!0}),Ii(Et,J*10.4,at+1.7,.55,3.6,3.8,1.5,Xt,{hip:!0,upturn:!0});{let J=at+4.3+2.3,wt=ct("#3d4a44",{roughness:.6,metalness:.2}),Tt=new Ze(new Gi(.26,12,10),I);Tt.position.set(0,J+.55,.55),Et.add(Tt),we(Et,0,J,.55,.08,.35,I);for(let Ot of[-1,1]){let tt=[];for(let Oe=0;Oe<=12;Oe++){let je=Oe/12;tt.push(new G(Ot*(.45+je*2.1),J+.12+Math.sin(je*Math.PI*2.2)*.22+(1-je)*.25,.55))}let Bt=new Ze(new bh(new Po(tt),32,.09,6),wt);Et.add(Bt);let he=new Ze(new Gi(.16,8,6),wt);he.position.copy(tt[0]),he.position.y+=.12,Et.add(he);let ie=Jt(Et,Ot*2.78,J-.1,.55,.28,.95,.32,wt);ie.rotation.z=-Ot*.25}}let ae=jn(128,128,(J,wt)=>{J.fillStyle="#22201e",J.fillRect(0,0,wt,wt);for(let Tt of[32,96])for(let Ot of[32,96]){let tt=J.createRadialGradient(Tt-5,Ot-5,2,Tt,Ot,15);tt.addColorStop(0,"#77716a"),tt.addColorStop(1,"#2a2724"),J.fillStyle=tt,J.beginPath(),J.arc(Tt,Ot,13,0,Math.PI*2),J.fill()}},{repeat:!0});ae.repeat.set(2,2);let Ct=new Lr,Vt=J=>{let wt=Math.abs(J);return wt<3.9?6.7+.9*(J/3.9)**2:5.3+.9*((wt-7.15)/3.25)**2};Ct.moveTo(-10.4,0),Ct.lineTo(10.4,0);for(let J=0;J<=80;J++){let wt=10.4-J*20.8/80;Ct.lineTo(wt,Vt(wt))}Ct.lineTo(-10.4,0);let xe=new Ze(new Pl(Ct,4),Be({map:ae,roughness:.55,metalness:.35,side:mn}));xe.position.z=-1.15,Et.add(xe);for(let J of[-1,1]){let wt=new Ze(new Ca(.24,.045,6,16),I);wt.position.set(J*.75,3.1,-1.08),Et.add(wt)}let ve=ct("#cfcbc0",{roughness:.8});for(let J of[-9.7,-3.8,3.8,9.7]){Jt(Et,J,0,2.05,1.15,1.25,1.25,dt);let wt=new Tn;wt.position.set(J,1.25,2.05),Et.add(wt),Jt(wt,0,0,-.05,.62,.75,.95,ve);let Tt=new Ze(new Gi(.4,10,8),ve);Tt.position.set(0,1.05,.2),Tt.scale.set(1,.95,.85),wt.add(Tt);let Ot=new Ze(new Gi(.47,10,8),ve);Ot.position.set(0,.95,.05),Ot.scale.set(1.05,1,.7),wt.add(Ot);let tt=new Ze(new Gi(.17,8,6),ve);tt.position.set(J<0?.22:-.22,.1,.42),wt.add(tt)}for(let J of[-1,1])Jt(Et,J*11.75,0,.1,1.7,4.2,.9,ct("#d6a13a")),Jt(Et,J*11.75,4.2,.1,2,.32,1.3,Xt);Vs.set(g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8",U+lt+17),g&&(g.modelNote="\u95E8\u697C\u6309\u7528\u6237\u63D0\u4F9B\u7684\u5B9E\u666F\u7167\u7247\u590D\u539F\uFF1A\u4E09\u62F1\u7EA2\u8272\u724C\u697C\u3001\u5185\u4FA7\u4E24\u67F1\u91D1\u5B57\u5BF9\u8054\uFF08\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B / \u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0\uFF09\u3001\u5F69\u753B\u989D\u678B\u3001\u4E2D\u533E\u201C\u884C\u9858\u7121\u76E1\u201D\u3001\u4E0A\u90E8\u201C\u5C71\u9580\u201D\u7AD6\u533E\u3001\u4E94\u5EA7\u5C4B\u9876\uFF0C\u62F1\u540E\u4E3A\u9ED1\u8272\u94C1\u9489\u5927\u95E8\uFF0C\u95E8\u524D\u77F3\u72EE\u4E0E\u6C49\u767D\u7389\u680F\u6746\u77F3\u9636\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002")}}{let c=t.buildings.find(E=>E.osmId===609909706),g=t.buildings.find(E=>E.osmId===609909704),v=t.places.find(E=>E.n==="\u8089\u8EAB\u5B9D\u6BBF-\u5730\u85CF\u7985\u5BFA");if(c){let[E,w]=c.rectCenter,L=-c.axis[0],N=-c.axis[1];g&&(g.center[0]-E)*L+(g.center[1]-w)*N<0&&(L=-L,N=-N);let{rot:X,wp:H}=Di(E,w,L,N),U=Math.cos(X),Q=Math.sin(X),q=([tt,Bt])=>[(tt-E)*U-(Bt-w)*Q,(tt-E)*Q+(Bt-w)*U],k=c.ring.map(q),j=k.map(tt=>tt[0]),K=(Math.max(...j)-Math.min(...j))/2,lt=(Math.max(...j)+Math.min(...j))/2,mt=k.filter(tt=>Math.abs(tt[0]-lt)>K*.6),Nt=Math.max(...mt.map(tt=>tt[1])),dt=Math.min(...mt.map(tt=>tt[1])),Xt=Math.min(...k.map(tt=>tt[1])),qt=k.filter(tt=>tt[1]<dt-.5),Et=hs(E,w,v?v.n:"\u5730\u85CF\u7985\u5BFA");Et.rotation.y=X;let F=Et.position.y,at=ct("#a8302a",{roughness:.7}),vt=ct("#5d6a74",{roughness:.8}),it=ct("#d6a23c"),xt=ct("#4a2a22"),ut=[],rt=1e9;for(let tt=0;tt<=6;tt++)for(let Bt=0;Bt<=6;Bt++){let he=_(...H(lt-K+tt*K/3,dt+(Nt-dt)*Bt/6));ut.push(he),rt=Math.min(rt,he)}ut.sort((tt,Bt)=>tt-Bt);let Rt=ut[Math.floor(ut.length*.7)]-F+.5,Ce=rt-F-1.2,It=2*K,ae=Nt-dt,Ct=(Nt+dt)/2;Jt(Et,lt,Ce,Ct,It+1.6,Rt-Ce,ae+1.6,be);{let tt=_(...H(lt,Nt+4))-F,Bt=Rt-tt;if(Bt>.2){let he=Math.ceil(Bt/.16);for(let ie=0;ie<he;ie++)Jt(Et,lt,Ce,Nt+.8+ie*.3+.15,10,Rt-(ie+1)*Bt/he-Ce,.3,be);for(let ie of[-1,1])Jt(Et,lt+ie*5.3,Ce,Nt+.8+he*.15,.5,Rt+.9-Ce,he*.3,be)}}let Vt=6.8;Jt(Et,lt,Rt,Ct,It-4.4,Vt,ae-4.4,it);let xe=jn(256,256,(tt,Bt)=>{tt.fillStyle="#6b2a20",tt.fillRect(0,0,Bt,Bt),tt.strokeStyle="#3a1a14",tt.lineWidth=3;for(let he=8;he<Bt;he+=16)tt.beginPath(),tt.moveTo(he,0),tt.lineTo(he,Bt*.7),tt.stroke(),tt.beginPath(),tt.moveTo(0,he*.7),tt.lineTo(Bt,he*.7),tt.stroke();tt.fillStyle="#5a221a",tt.fillRect(0,Bt*.72,Bt,Bt*.28),tt.strokeStyle="#c9a24a",tt.lineWidth=4,tt.strokeRect(4,4,Bt-8,Bt-8)}),ve=7;for(let tt=0;tt<ve;tt++){let Bt=lt-(It-4.4)/2+(tt+.5)*(It-4.4)/ve;Ts(Et,Bt,Rt+.15,Nt-2.2+.03,(It-4.4)/ve-.35,Vt*.75,xe)}for(let tt=0;tt<=8;tt++){let Bt=lt-It/2+.6+tt*(It-1.2)/8;we(Et,Bt,Rt,Nt-.6,.3,Vt,at),we(Et,Bt,Rt,dt+.6,.3,Vt,at)}for(let tt=1;tt<7;tt++){let Bt=dt+.6+tt*(ae-1.2)/7;we(Et,lt-It/2+.6,Rt,Bt,.3,Vt,at),we(Et,lt+It/2-.6,Rt,Bt,.3,Vt,at)}Jt(Et,lt,Rt+Vt-.9,Nt-.6,It-.6,.9,.5,at),Ii(Et,lt,Rt+Vt,Ct,It+2.4,ae+2.4,3.1,vt,{hip:!0,upturn:!0});let J=It*.6,wt=ae*.55,Tt=5.4;Jt(Et,lt,Rt+Vt,Ct,J,Tt,wt,xt);for(let tt=0;tt<=6;tt++)we(Et,lt-J/2+.3+tt*(J-.6)/6,Rt+Vt+2.2,Ct+wt/2+.25,.24,Tt-2.2,at);for(let tt=0;tt<6;tt++){let Bt=lt-J/2+.3+(tt+.5)*(J-.6)/6;Ts(Et,Bt,Rt+Vt+2.6,Ct+wt/2+.02,(J-.6)/6-.4,2.2,xe)}let Ot=jn(420,140,(tt,Bt,he)=>{tt.fillStyle="#c79a3c",tt.fillRect(0,0,Bt,he),tt.fillStyle="#1a1715",tt.fillRect(16,16,Bt-32,he-32),tt.strokeStyle="#e6c25e",tt.lineWidth=3,tt.strokeRect(24,24,Bt-48,he-48)});Ts(Et,lt,Rt+Vt+Tt-1.6,Ct+wt/2+.35,3.6,1.2,Ot),Ii(Et,lt,Rt+Vt+Tt,Ct,J+3.4,wt+3.4,3.8,vt,{hip:!0,upturn:!0});{let tt=Rt+Vt+Tt+3.8,Bt=ct("#3d4a44",{roughness:.6,metalness:.2}),he=Math.max(1,(J+3.4)/2-(wt+3.4)/2*.8);for(let Oe of[-1,1]){let je=Jt(Et,lt+Oe*he,tt-.15,Ct,.35,1.2,.4,Bt);je.rotation.z=-Oe*.25}we(Et,lt,tt,Ct,.1,.5,I);let ie=new Ze(new Gi(.3,12,10),I);ie.position.set(lt,tt+.75,Ct),Et.add(ie)}if(qt.length){let tt=qt.map(nn=>nn[0]),Bt=Math.max(...tt)-Math.min(...tt),he=(Math.max(...tt)+Math.min(...tt))/2,ie=(dt+Xt)/2,Oe=dt-Xt,je=Math.max(...[0,.5,1].map(nn=>_(...H(he,Xt+Oe*nn))))-F;Jt(Et,he,Math.min(je,Rt)-1,ie,Bt,Math.max(Rt,je+.3)-Math.min(je,Rt)+1+4.6,Oe,it),Ii(Et,he,Math.max(Rt,je+.3)+4.6,ie,Bt+1.6,Oe+1.6,2,vt,{hip:!0,upturn:!0})}Vs.set(v?v.n:"\u5730\u85CF\u7985\u5BFA",Math.max(Vs.get(v?.n)??0,F+Rt+Vt+Tt+5)),v&&(v.modelNote="\u5317\u95E8\u540E\u7684\u5927\u6BBF\u6309\u7528\u6237\u6307\u8BA4\uFF08OSM way 609909706\uFF09\u505A\u6210\u91CD\u6A90\u6B47\u5C71\u6BBF\u5802\uFF1A\u77F3\u53F0\u57FA\u3001\u7EA2\u67F1\u56DE\u5ECA\u3001\u6728\u683C\u95E8\u3001\u9EC4\u5899\u3001\u4E0A\u5C42\u6728\u6784\u3002\u6BBF\u540D\u4E0E\u5C3A\u5BF8\u672A\u89C1\u516C\u5F00\u8D44\u6599\uFF0C\u5F62\u5236\u4E3A\u793A\u610F\uFF1B\u9662\u4E2D\u65B9\u4EAD\u6309\u536B\u661F\u5F71\u50CF\u4E0E\u5B9E\u666F\u7167\u7247\u8865\u51FA\u3002");{let[tt,Bt]=[-1807,82],he=hs(tt,Bt,v?v.n:"\u5730\u85CF\u7985\u5BFA");he.rotation.y=X,Jt(he,0,-1.2,0,7.6,1.6,7.6,be);for(let je of[-1,1])for(let nn of[-1,1])we(he,je*2.9,.4,nn*2.9,.22,3.6,at);Jt(he,0,3.6,0,6.4,.45,6.4,ct("#2a6184",{roughness:.7})),Ii(he,0,4.05,0,8.6,8.6,2.8,vt,{hip:!0,upturn:!0});let ie=new Ze(new Gi(.28,12,10),I);ie.position.set(0,7.2,0),he.add(ie),we(he,0,6.8,0,.08,.4,I);let Oe=ct("#6a5534",{roughness:.45,metalness:.55});we(he,0,.4,0,.7,1.1,Oe),Ii(he,0,1.5,0,1.7,1.7,.7,Oe,{hip:!0,upturn:!0})}}}let lo=null;{let c=t.areas.find(v=>v.id==="r4-juzhilin-site"),g=t.places.find(v=>v.featured);if(c&&g){let mt=function(b,B,Z,Mt,Ht,Yt=256){return jn(Yt,Yt,(se,Ee)=>{let Ye=Li(b),Ge=[];for(let Sn=0;Sn<B;Sn++)for(let Dn=0;Dn<B;Dn++)Ge.push([(Dn+.12+.76*Ye())*Ee/B,(Sn+.12+.76*Ye())*Ee/B,lt(Z[Math.floor(Ye()*Z.length)]),.86+.28*Ye()]);let cn=se.createImageData(Ee,Ee),Mn=lt(Mt);for(let Sn=0;Sn<Ee;Sn++)for(let Dn=0;Dn<Ee;Dn++){let Nn=1e9,_i=1e9,Ms=null;for(let ss of Ge){let cr=Math.abs(Dn-ss[0]),sl=Math.abs(Sn-ss[1]);cr=Math.min(cr,Ee-cr),sl=Math.min(sl,Ee-sl);let fc=cr*cr+sl*sl;fc<Nn?(_i=Nn,Nn=fc,Ms=ss):fc<_i&&(_i=fc)}let bs=(Sn*Ee+Dn)*4,Us=Math.sqrt(_i)-Math.sqrt(Nn),Vr=(Ye()-.5)*18;if(Us<Ht)for(let ss=0;ss<3;ss++)cn.data[bs+ss]=Mn[ss]+Vr*.4;else{let ss=Ms[3]*(Us<Ht+2.5?.82:1);for(let cr=0;cr<3;cr++)cn.data[bs+cr]=Ms[2][cr]*ss+Vr}cn.data[bs+3]=255}se.putImageData(cn,0,0)},{repeat:!0})},bt=function(b,B,Z,Mt,Ht,Yt,se,Ee=2){if(Z-B<.001||Ht-Mt<.001||se-Yt<.001)return;let Ye=Z-B,Ge=Ht-Mt,cn=se-Yt,Mn=new vi(Ye,Ge,cn),Sn=Mn.attributes.uv,Dn=[[cn,Ge,Yt,Mt],[cn,Ge,Yt,Mt],[Ye,cn,B,Yt],[Ye,cn,B,Yt],[Ye,Ge,B,Mt],[Ye,Ge,B,Mt]];for(let Nn=0;Nn<6;Nn++)for(let _i=0;_i<4;_i++){let Ms=Nn*4+_i;Sn.setXY(Ms,(Sn.getX(Ms)*Dn[Nn][0]+Dn[Nn][2])/Ee,(Sn.getY(Ms)*Dn[Nn][1]+Dn[Nn][3])/Ee)}Mn.translate((B+Z)/2,(Mt+Ht)/2,-(Yt+se)/2),Oi(Mn,b)},bi=function(b,B,Z,Mt,Ht,Yt=[[0,0],[1,0],[1,1],[0,1]]){let se=new An,Ee=[B,Z,Mt,B,Mt,Ht].map(Fp).flat(),Ye=[0,1,2,0,2,3].map(Ge=>Yt[Ge]).flat();se.setAttribute("position",new Ke(Ee,3)),se.setAttribute("uv",new Ke(Ye,2)),se.computeVertexNormals(),Oi(se,b)},nx=function(b,B,Z,Mt,Ht=[[0,0],[1,0],[.5,1]]){let Yt=new An;Yt.setAttribute("position",new Ke([B,Z,Mt].map(Fp).flat(),3)),Yt.setAttribute("uv",new Ke(Ht.flat(),2)),Yt.computeVertexNormals(),Oi(Yt,b)},vr=function(b,B,Z=1.05){for(let Mt=1;Mt<b.length;Mt++){let Ht=b[Mt-1],Yt=b[Mt],se=B[Mt-1],Ee=B[Mt];bi(sc,[Ht[0],se,Ht[1]],[Yt[0],Ee,Yt[1]],[Yt[0],Ee+Z,Yt[1]],[Ht[0],se+Z,Ht[1]]);let Ye=new vi(1,1,1),Ge=Yt[0]-Ht[0],cn=Yt[1]-Ht[1],Mn=Math.hypot(Ge,cn);Ye.scale(Mn,.035,.05),Ye.rotateY(Math.atan2(cn,Ge)),Ye.rotateZ(0),Ye.translate((Ht[0]+Yt[0])/2,(se+Ee)/2+Z,-(Ht[1]+Yt[1])/2),Oi(Ye,jo)}},pi=function(b,B,Z,Mt=ys){us(Mt,b,B,Z,.3,.42,10,.26),zi(Mt,b,B+.62,Z+.18,.3,.28,.12)},Ws=function(b,B,Z,Mt=.45){us(Kn,b,B,Z,.05,.7,6),us(ns,b,B+.7,Z,Mt,.05,16)},kr=function(b,B,Z,Mt=.12,Ht=.35,Yt=1){bt(Ji,b-Mt/2,b+Mt/2,B,B+Ht,Z-.02,Z+.04*Yt)},v=c.frame,E=v.origin,w=v.u,L=[w[1],-w[0]],N=v.length,X=v.depth,H=v.front,U=-9,Q=(b,B)=>[E[0]+w[0]*b+L[0]*B,E[1]+w[1]*b+L[1]*B],q=_(...Q(3,H))+.25,k=b=>_(...Q(b,H))+.25-q,j=(b,B)=>hi(...Q(b,B))-q;ci.o.set(E[0],E[1],w[0],w[1]),ci.s.set(0,N,H,X);let K=hs(E[0],E[1],g.n);K.position.y=q,K.rotation.y=Math.atan2(-L[0],-L[1]);let lt=b=>[parseInt(b.slice(1,3),16),parseInt(b.slice(3,5),16),parseInt(b.slice(5,7),16)],Nt=mt(41,9,["#8e8b84","#7d7a73","#9a968d","#6f6d68","#a8a296"],"#c9c5bb",1.6),dt=mt(57,7,["#a8855f","#94765a","#b99c78","#7f6a55","#c2a784","#8c7b6b"],"#efe9dc",2.4),Xt=jn(256,256,(b,B)=>{let Z=Li(9);for(let Mt=0;Mt<16;Mt++){let Ht=Z();b.fillStyle=`rgb(${104+Ht*18|0},${70+Ht*12|0},${48+Ht*9|0})`,b.fillRect(Mt*16,0,16,B),b.fillStyle="#3b2618",b.fillRect(Mt*16+14,0,2,B)}for(let Mt=0;Mt<2500;Mt++)b.fillStyle=`rgba(40,22,12,${Z()*.12})`,b.fillRect(Z()*B,Z()*B,1,6+Z()*14)},{repeat:!0}),qt=jn(256,256,(b,B)=>{let Z=Li(13);for(let Mt=0;Mt<18;Mt++){let Ht=Mt*B/18;for(let Yt=-(Mt*53%120);Yt<B;Yt+=120+Mt*31%60){let se=Z();b.fillStyle=`rgb(${120+se*22|0},${80+se*14|0},${60+se*10|0})`,b.fillRect(Yt,Ht,118+Mt*31%60,B/18-1.6)}}for(let Mt=0;Mt<3e3;Mt++)b.fillStyle=`rgba(50,28,18,${Z()*.1})`,b.fillRect(Z()*B,Z()*B,10+Z()*20,1)},{repeat:!0}),Et=jn(256,256,(b,B)=>{let Z=Li(21);b.fillStyle="#5e2716",b.fillRect(0,0,B,B);let Mt=B/10,Ht=B/8;for(let Yt=0;Yt<8;Yt++)for(let se=0;se<10;se++){let Ee=se*Mt,Ye=Yt*Ht,Ge=Z(),cn=b.createLinearGradient(Ee,0,Ee+Mt,0),Mn=[184+Ge*20,86+Ge*16,48+Ge*10];cn.addColorStop(0,`rgb(${Mn[0]*.55|0},${Mn[1]*.55|0},${Mn[2]*.55|0})`),cn.addColorStop(.45,`rgb(${Mn[0]|0},${Mn[1]|0},${Mn[2]|0})`),cn.addColorStop(.62,`rgb(${Math.min(255,Mn[0]*1.14)|0},${Mn[1]*1.12|0},${Mn[2]*1.1|0})`),cn.addColorStop(1,`rgb(${Mn[0]*.5|0},${Mn[1]*.5|0},${Mn[2]*.5|0})`),b.fillStyle=cn,b.fillRect(Ee+1,Ye+2,Mt-2,Ht-2),b.fillStyle="rgba(40,14,6,.55)",b.fillRect(Ee,Ye,Mt,3)}},{repeat:!0}),F=(b,B,Z)=>jn(128,128,(Mt,Ht)=>{let Yt=Li(Z);Mt.fillStyle=b,Mt.fillRect(0,0,Ht,Ht);for(let se=0;se<3500;se++)Mt.fillStyle=B[Math.floor(Yt()*B.length)],Mt.fillRect(Yt()*Ht,Yt()*Ht,1+Yt()*1.5,1+Yt()*1.5)},{repeat:!0}),at=F("#cdc2ae",["#e6dccb","#a99b86","#bfb09a","#8f8270"],3),vt=F("#565f6b",["#79828d","#3c434c","#8b939c","#4a525c"],4),it=F("#edebe5",["#f6f4ef","#e2dfd7","#e8e5de"],5),xt=jn(128,128,(b,B)=>{b.fillStyle="#d8d3c7",b.fillRect(0,0,B,B),b.strokeStyle="#b8b2a5",b.lineWidth=2;for(let Z=0;Z<=B;Z+=B/2)b.beginPath(),b.moveTo(Z,0),b.lineTo(Z,B),b.stroke(),b.beginPath(),b.moveTo(0,Z),b.lineTo(B,Z),b.stroke()},{repeat:!0}),ut=jn(256,192,(b,B,Z)=>{let Mt=b.createLinearGradient(0,0,0,Z);Mt.addColorStop(0,"#ffe2ad"),Mt.addColorStop(.55,"#f4bf73"),Mt.addColorStop(1,"#c8813e"),b.fillStyle=Mt,b.fillRect(0,0,B,Z),b.fillStyle="#f7ecd6",b.fillRect(B*.1,Z*.62,B*.46,Z*.2),b.fillStyle="#8a5a36",b.fillRect(B*.1,Z*.52,B*.46,Z*.1),b.fillStyle="#fff3d8",b.beginPath(),b.arc(B*.75,Z*.34,Z*.1,0,Math.PI*2),b.fill(),b.fillStyle="#6d4a30",b.fillRect(B*.72,Z*.44,B*.06,Z*.4),b.fillStyle="#2a2b2d",b.fillRect(0,0,B,7),b.fillRect(0,Z-7,B,7),b.fillRect(0,0,7,Z),b.fillRect(B-7,0,7,Z),b.fillRect(B/2-3,0,6,Z)}),rt=(b,B={})=>Be({color:b,roughness:.85,side:mn,...B}),Rt=rt("#ffffff",{map:it}),Ce=rt("#223044"),It=rt("#ffffff",{map:Xt,roughness:.75}),ae=rt("#ffffff",{map:Nt,roughness:.95}),Ct=rt("#ffffff",{map:dt,roughness:.95}),Vt=rt("#ffffff",{map:Et,roughness:.7}),xe=rt("#8a3b21",{roughness:.7}),ve=rt("#ffffff",{map:qt,roughness:.8}),J=rt("#ffffff",{map:at}),wt=rt("#ffffff",{map:vt}),Tt=rt("#ffffff",{map:xt}),Ot=rt("#a9a99f"),tt=rt("#c9c4b8"),Bt=rt("#2c2e31",{roughness:.5}),he=rt("#6e2c1f",{roughness:.6}),ie=rt("#4a4e52",{roughness:.6}),Oe=rt("#ddd8cc"),je=rt("#ebe8e0"),nn=rt("#8d3c26"),ar=rt("#9a6a36"),Cs=rt("#56683a"),kn=rt("#3b5a33"),Xn=rt("#5b4636"),wn=rt("#bd8e78"),ys=rt("#a9763d"),ns=rt("#6b4a30"),Kn=rt("#26282b",{roughness:.45,metalness:.5}),Jo=rt("#c93a24"),Qa=rt("#17344d",{roughness:.06,metalness:.45}),sc=Be({color:"#cfeee9",transparent:!0,opacity:.26,roughness:.05,metalness:.1,side:mn,depthWrite:!1}),jo=rt("#8fe0d2",{emissive:"#7fe7d6",emissiveIntensity:.55}),Ni=rt("#ffb24a",{emissive:"#ff9f2e",emissiveIntensity:2.2}),Ji=rt("#ffdca0",{emissive:"#ffc46b",emissiveIntensity:1.8}),is=Be({map:ut,emissive:"#ffffff",emissiveMap:ut,emissiveIntensity:.8,roughness:.25,side:mn}),_r=new Map,Oi=(b,B)=>{_r.has(B)||_r.set(B,[]),_r.get(B).push(b.index?b.toNonIndexed():b)},Fp=([b,B,Z])=>[b,B,-Z],Ko=(b,B,Z,Mt,Ht,Yt)=>{let se=new ts(Z-B,Ht-Mt);se.translate((B+Z)/2,(Mt+Ht)/2,-Yt),Oi(se,b)},rc=(b,B,Z,Mt,Ht,Yt,se)=>{let Ee=new ts(Mt-Z,Yt-Ht);Ee.rotateY(se*Math.PI/2),Ee.translate(B,(Ht+Yt)/2,-(Z+Mt)/2),Oi(Ee,b)},us=(b,B,Z,Mt,Ht,Yt,se=12,Ee=Ht)=>{let Ye=new Vi(Ee,Ht,Yt,se);Ye.translate(B,Z+Yt/2,-Mt),Oi(Ye,b)},zi=(b,B,Z,Mt,Ht,Yt,se)=>{let Ee=new Gi(1,10,7);Ee.scale(Ht,Yt,se),Ee.translate(B,Z,-Mt),Oi(Ee,b)},ix=(b,B,Z,Mt,Ht=.5)=>{let Yt=Li(Math.round(b*97+Mt*13));for(let se=b+.3;se<B-.1;se+=.55)zi(Yt()<.7?nn:ar,se,Z+.22,Mt+(Yt()-.5)*Ht*.4,.38,.3+Yt()*.12,Ht*.55)},zr=(b,B,Z,Mt,Ht,Yt=.55)=>{bt(je,b,B,Z,Z+Yt,Mt,Ht),ix(b,B,Z+Yt,(Mt+Ht)/2,Ht-Mt)},Qo=(b,B,Z,Mt,Ht,Yt)=>vr([[b,B],[Z,Mt]],[Ht,Ht],Yt),jt=4.2,Fe=8.4,Qn=.6,ze=Math.min(k(32)+.45,0),ti=6.5,ai=24.5,mi=27.3,sx=38,qe=44.3,ei=36.6,Ve=3.65,In=k(qe),vn=jt+1.4;for(let b=0;b<qe-1e-6;b+=1){let B=Math.min(qe,b+1),Z=k(b),Mt=k(B);bi(Ot,[b,Z,1.2],[B,Mt,1.2],[B,Mt,H],[b,Z,H],[[b/2,.6],[B/2,.6],[B/2,-.4],[b/2,-.4]]),bi(Ot,[b,U,H],[B,U,H],[B,Mt,H],[b,Z,H])}bi(Ot,[0,U,1.2],[0,U,H],[0,k(0),H],[0,k(0),1.2]),bt(Ce,0,ti,U,.38,1,8.5),bt(Rt,0,ti,.38,3.95,1,8.5,4),bt(tt,-.05,ti+.05,3.95,jt,.95,8.5),bt(J,0,ti,jt,jt+.02,1,8.5);for(let b of[1.85,4.65])Ko(is,b-1.1,b+1.1,.95,3,.99),bt(Bt,b-1.16,b+1.16,.89,.95,.94,1),bt(Bt,b-1.16,b+1.16,3,3.06,.94,1);kr(3.25,2.1,.97,.12,.32),kr(.35,2.1,.97,.12,.32),kr(ti-.35,2.1,.97,.12,.32),rc(is,-.01,4.2,6.4,1,2.9,-1),Qo(0,1.02,ti,1.02,jt,1.05),Qo(.02,1,.02,8.5,jt,1.05),Qo(ti-.02,1,ti-.02,4.6,jt,1.05),us(je,1.5,jt,2.6,.78,.5,24),zi(nn,1.5,jt+.75,2.6,.62,.36,.62),pi(3.6,jt,2.2,Kn),pi(4.6,jt,2.5,Kn),Ws(4.1,jt,3.2,.3),bt(ae,ti,ai,U,Qn,1.2,4.6,3),bt(Tt,ti,ai,Qn,Qn+.04,1.75,4.6),bt(ae,ti,ai,Qn,Qn+1.05,1.2,1.75,3),bt(tt,ti-.05,ai,Qn+1.05,Qn+1.15,1.15,1.8);let Pu=(ai-ti)/5;for(let b=0;b<5;b++){let B=ti+(b+.5)*Pu;Ko(is,B-1.15,B+1.15,Qn+.08,Qn+2.6,4.52),bt(Bt,B-1.2,B+1.2,Qn+2.6,Qn+2.68,4.5,4.56),bt(Bt,B-.03,B+.03,Qn+.08,Qn+2.6,4.49,4.53),pi(B-.75,Qn,3),pi(B+.75,Qn,3),Ws(B,Qn,2.6,.28),b&&bt(ae,ti+b*Pu-.2,ti+b*Pu+.2,Qn,Qn+1.75,1.75,4.5,3)}bt(Rt,ti,ai,Qn,3.9,4.6,10.5,4),bt(It,ti,ai,Qn,3.62,4.52,4.6),bi(It,[ti,3.85,4.6],[ai,3.85,4.6],[ai,3.62,3],[ti,3.62,3],[[0,0],[9,0],[9,.8],[0,.8]]),bt(ns,ti,ai,3.44,3.64,2.95,3.05),bt(Ni,ti,ai,3.4,3.45,2.98,3.06),bt(tt,ti,ai,3.9,jt,4.45,10.5);let oc=k(25.9),Lu=Math.ceil((jt-oc)/.165),rx=(jt-oc)/Lu,Iu=1.3+Lu*.28;for(let b=0;b<Lu;b++){let B=1.3+b*.28,Z=oc+(b+1)*rx;bt(Oe,ai+.4,mi-.4,U,Z,B,B+.28),bt(Ni,ai+.4,mi-.4,Z-.07,Z-.035,B-.02,B+.01),bt(Rt,ai,ai+.4,U,Z+.95,B,B+.28,4),bt(Rt,mi-.4,mi,U,Z+.18,B,B+.28,4)}vr([[mi-.2,1.3],[mi-.2,Iu]],[oc+.18,jt+.18],.95),bt(Rt,ai-.3,ai+.4,k(24.6)-.2,Qn+2.3,.3,1.3,4),bt(Rt,mi-.4,mi+.3,k(27.4)-.2,Qn+2.3,.3,1.3,4),bt(tt,ai-.35,ai+.45,Qn+2.3,Qn+2.4,.25,1.35),bt(tt,mi-.45,mi+.35,Qn+2.3,Qn+2.4,.25,1.35);let lr=[29,30.8],ac=Math.max(0,Math.ceil((ze-k(29.9))/.16)),ox=ac?(ze-k(29.9))/ac:0,ax=1.2+ac*.3;bt(ae,mi,lr[0],U,ze,1.2,5.6,3),bt(ae,lr[1],ei,U,ze,1.2,5.6,3),bt(ae,lr[0],lr[1],U,ze,ax,5.6,3);for(let b=0;b<ac;b++){let B=1.2+b*.3;bt(Oe,lr[0],lr[1],U,k(29.9)+(b+1)*ox,B,B+.3)}bt(Tt,mi,ei,ze,ze+.04,1.75,5.6),bt(ae,mi,lr[0],ze,ze+.85,1.2,1.7,3),bt(ae,lr[1],ei-.9,ze,ze+.85,1.2,1.7,3),bt(tt,mi,lr[0],ze+.85,ze+.95,1.15,1.75),bt(tt,lr[1],ei-.9,ze+.85,ze+.95,1.15,1.75),bt(Rt,mi,qe,ze,3.9,5.6,12.5,4),bt(It,mi,ei,ze,3.9,5.52,5.6);let lc=Math.min(3.5,3.6-ze-.2);for(let[b,B]of[[27.9,31.3],[31.9,35.9]]){Ko(is,b,B,ze+.05,ze+lc,5.5),bt(Bt,b-.05,B+.05,ze+lc,ze+lc+.07,5.47,5.53);for(let Z=b+(B-b)/3;Z<B-.1;Z+=(B-b)/3)bt(Bt,Z-.03,Z+.03,ze+.05,ze+lc,5.46,5.5)}for(let b of[32.3,33.1,33.9])us(Kn,b,ze,4.9,.03,.9,5),zi(Jo,b,ze+1.05,4.9,.28,.34,.28);bt(ie,mi,ei,3.9,jt+.05,5.42,5.6),bt(Ni,mi,ei,3.86,3.9,5.44,5.52),bt(ae,0,ti,U,jt,8.5,X,3),bt(ae,ti,ai,U,jt,10.5,X,3),bt(ae,ai,mi,U,jt,Iu,X,3),bt(ae,mi,sx,U,jt,12.5,X,3),bt(J,0,4,jt,jt+.03,8.5,14.8);let qn=[4,18.5],sn=[5.2,14.2],Xs=7.8,Bp=2.6,Ps=(sn[0]+sn[1])/2,Ls=Xs+Bp,tl=Bp/((sn[1]-sn[0])/2),Cn=.6,el=.35,zp=b=>Ls-tl*(b-Ps),go=Ps+(Ls-Fe)/tl,ui=[9.9,13.1],fs=[go+.2,go+3.4],Du=fs[1]+.2;zr(ti+.1,qn[1]-.1,jt,4.5,5.15,.5),bt(Rt,qn[0],qn[1],jt,Xs,sn[0],sn[1],4);for(let b=0;b<4;b++){let B=qn[0]+(b+.5)*(qn[1]-qn[0])/4;Ko(is,B-1.3,B+1.3,jt+.45,jt+2.85,sn[0]-.02),bt(he,B-1.42,B+1.42,jt+.33,jt+.45,sn[0]-.08,sn[0]),bt(he,B-1.42,B+1.42,jt+2.85,jt+2.97,sn[0]-.08,sn[0]),bt(he,B-1.42,B-1.3,jt+.45,jt+2.85,sn[0]-.08,sn[0]),bt(he,B+1.3,B+1.42,jt+.45,jt+2.85,sn[0]-.08,sn[0]),bt(Bt,B-.03,B+.03,jt+.45,jt+2.85,sn[0]-.06,sn[0]-.02),bt(Bt,B-1.3,B+1.3,jt+2.2,jt+2.25,sn[0]-.06,sn[0]-.02),b<3&&kr(qn[0]+(b+1)*(qn[1]-qn[0])/4,jt+1.9,sn[0]-.03,.12,.34)}bt(he,qn[0],qn[1],Xs-.5,Xs-.12,sn[0]-.08,sn[0]),bt(Ni,qn[0],qn[1],Xs-.12,Xs-.06,sn[0]-.12,sn[0]-.02),rc(is,qn[0]-.01,8.6,10.8,jt+.8,jt+2.6,-1);{let b=Xs-tl*Cn,B=qn[0]-el,Z=qn[1]+el,Mt=(Z-B)/2,Ht=Math.hypot(Ps-sn[0]+Cn,Ls-b)/2;bi(Vt,[B,b,sn[0]-Cn],[Z,b,sn[0]-Cn],[Z,Ls,Ps],[B,Ls,Ps],[[0,Ht],[Mt,Ht],[Mt,0],[0,0]]),bi(Vt,[Z,b,sn[1]+Cn],[B,b,sn[1]+Cn],[B,Ls,Ps],[Z,Ls,Ps],[[Mt,Ht],[0,Ht],[0,0],[Mt,0]]),bi(xe,[B,b-.14,sn[0]-Cn],[Z,b-.14,sn[0]-Cn],[Z,b,sn[0]-Cn],[B,b,sn[0]-Cn]),bi(xe,[Z,b-.14,sn[1]+Cn],[B,b-.14,sn[1]+Cn],[B,b,sn[1]+Cn],[Z,b,sn[1]+Cn]);let Yt=new Vi(.17,.17,Z-B+.3,10);Yt.rotateZ(Math.PI/2),Yt.translate((B+Z)/2,Ls+.06,-Ps),Oi(Yt,xe);for(let[se,Ee]of[[B-.1,-1],[Z+.1,1]]){let Ye=new vi(.7,.24,.3);Ye.rotateZ(Ee*.55),Ye.translate(se+Ee*.12,Ls+.25,-Ps),Oi(Ye,xe)}for(let se of qn){nx(Rt,[se,Xs,sn[0]],[se,Xs,sn[1]],[se,Ls,Ps]);for(let[Ee,Ye]of[[sn[0]-Cn,Ps],[sn[1]+Cn,Ps]]){let Ge=Xs-tl*Cn,cn=se===qn[0]?-el:el;bi(xe,[se+cn,Ge,Ee],[se+cn,Ls,Ye],[se+cn,Ls+.2,Ye],[se+cn,Ge+.2,Ee])}for(let Ee of[sn[0]-Cn,sn[1]+Cn]){let Ye=new vi(.28,.5,.28),Ge=se===qn[0]?-1:1;Ye.rotateZ(Ge*.5),Ye.translate(se+Ge*(el+.1),Xs-tl*Cn+.25,-Ee),Oi(Ye,xe)}}for(let[se,Ee,Ye]of[[6,10.4,3],[12.6,17,3],[10.4,12.6,1]])for(let Ge=3-Ye;Ge<3;Ge++){let cn=go-.8*Ge,Mn=cn-.8,Sn=zp(Mn)+.35;bt(It,se,Ee,zp(cn)-.2,Sn-.05,Mn,cn,1),bt(ve,se-.03,Ee+.03,Sn-.06,Sn,Mn-.02,cn+.05),bt(Ni,se,Ee,Sn-.13,Sn-.08,cn+.01,cn+.05)}for(let se of[8.2,14.8])kr(se,Fe+.6,go+.02,.14,.22);bt(ve,qn[0],ui[0],Fe-.3,Fe+.03,go,sn[1]+Cn),bt(ve,ui[1],qn[1],Fe-.3,Fe+.03,go,sn[1]+Cn),bt(ve,ui[0],ui[1],Fe-.3,Fe+.03,go,fs[0]),bt(Qa,ui[0],ui[1],Fe-.6,Fe-.08,fs[0],fs[1]),bt(tt,ui[0]-.2,ui[1]+.2,Fe-.1,Fe+.06,fs[1],fs[1]+.2),bt(tt,ui[0]-.2,ui[0],Fe-.1,Fe+.06,fs[0],fs[1]),bt(tt,ui[1],ui[1]+.2,Fe-.1,Fe+.06,fs[0],fs[1]),zr(7.4,ui[0]-.3,Fe,fs[1]-.6,fs[1]+.9,.6),zr(ui[1]+.3,15.6,Fe,fs[1]-.6,fs[1]+.9,.6)}let _s=[35.3,37.3];bt(Ct,0,ui[0]-.2,jt,Fe,sn[1]+Cn,X,3),bt(Ct,ui[1]+.2,_s[0],jt,Fe,sn[1]+Cn,X,3),bt(Ct,ui[0]-.2,ui[1]+.2,jt,Fe,Du,X,3),bt(Ct,ui[0]-.2,ui[1]+.2,jt,Fe-.6,sn[1]+Cn,Du,3),bt(Ct,qn[1],20.5,jt,Fe,12.5,sn[1]+Cn,3),bt(J,0,ui[0]-.2,Fe,Fe+.03,sn[1]+Cn,X),bt(J,ui[1]+.2,_s[0],Fe,Fe+.03,sn[1]+Cn,X),bt(J,ui[0]-.2,ui[1]+.2,Fe,Fe+.03,Du,X),bt(J,qn[1],20.5,Fe,Fe+.03,12.5,sn[1]+Cn),bt(ve,15.8,18.3,Fe+.02,Fe+.05,sn[1]+Cn,X-1),Qo(0,sn[1]+Cn+.02,qn[0],sn[1]+Cn+.02,Fe,1.05);{for(let Z of[-1,1])for(let Mt of[-1,1]){let Ht=new vi(.06,2.3,.06);Ht.rotateX(Mt*.18),Ht.translate(2.4+Z*1,Fe+1.1,-(19.5+Mt*.2)),Oi(Ht,Kn)}bt(Kn,2.4-1.05,2.4+1.05,Fe+2.2,Fe+2.26,19.5-.05,19.5+.05),bi(ie,[2.4-1.2,Fe+2.35,19.5-.8],[2.4+1.2,Fe+2.35,19.5-.8],[2.4+1.2,Fe+2.1,19.5+.8],[2.4-1.2,Fe+2.1,19.5+.8]),bt(ie,2.4-.8,2.4+.8,Fe+.55,Fe+.7,19.5-.25,19.5+.25)}Ws(6.5,Fe,21.5,.45),pi(5.8,Fe,21.5,Kn),pi(7.2,Fe,21.5,Kn),bt(ve,qn[1],ai,jt,jt+.05,4.6,12.5),bt(ve,ai,mi,jt,jt+.05,Iu,12.5),bt(ve,mi,qe,jt,jt+.05,5.6,12.5),bt(ve,ei,qe,jt,jt+.05,Ve,5.6),Qo(qn[1],4.62,ai,4.62,jt,1.05),vr([[mi,5.62],[ei,5.62],[ei,Ve+.02],[qe-.02,Ve+.02],[qe-.02,12.5]],[jt,jt,jt,jt,jt],1.05);{us(Xn,21.6,jt,9.3,.16,1.6,8,.2);let Z=new Vi(.09,.13,1.4,6);Z.rotateZ(.7),Z.translate(21.6+.45,jt+1.7,-9.3),Oi(Z,Xn);for(let[Mt,Ht,Yt,se]of[[-.6,1.2,.1,1],[.5,1.7,-.1,1.15],[1.2,2.25,.2,.9],[-.1,2.45,0,.95],[.3,3,.05,.7]])zi(kn,21.6+Mt,jt+Ht,9.3+Yt,se,.22,se*.8);bt(Rt,21.6-1.3,21.6+1.3,jt,jt+.4,9.3-1.3,9.3+1.3,4),zi(nn,21.6+.9,jt+.55,9.3+.9,.5,.3,.45),zi(ar,21.6-.8,jt+.55,9.3+.8,.45,.28,.4)}bt(wt,23.5,33.5,jt+.03,jt+.08,9.1,11.2,1.5);for(let b of[25.2,28.6,32])for(let B of[9.4,10.2,11])bt(Tt,b-.45,b+.45,jt+.05,jt+.11,B-.28,B+.28,1);zr(19,22.8,jt,11.4,12.3),zr(24.6,28.4,jt+.02,11.55,12.3),zr(30.2,33.8,jt+.02,11.55,12.3);for(let b of[26.2,31.2])bt(wn,b,b+1.7,jt+.05,jt+.5,7.25,7.7,1);{let b=new Vi(.62,.72,.1,9);b.translate(28.9,jt+.72,-7.5),Oi(b,ns),us(ns,28.9,jt+.05,7.5,.18,.67,7)}Ws(34.6,jt+.05,8.2,.4),pi(33.9,jt+.05,8.2,Kn),pi(35.3,jt+.05,8.2,Kn),Ws(36.7,jt+.05,10.2,.4),pi(36,jt+.05,10.2,Kn),pi(37.4,jt+.05,10.2,Kn),Ws(41.3,jt+.05,8.4,.45),pi(40.6,jt+.05,8.4,Kn),pi(42,jt+.05,8.4,Kn),Ws(39.2,jt+.05,5,.4),pi(38.5,jt+.05,5,Kn),pi(39.9,jt+.05,5,Kn);let ki=[20.5,35],ni=[12.5,18],Hr=7.6;bt(Rt,ki[0],ki[1],jt,Hr,ni[0],ni[1],4),bt(ie,ki[0],ki[1],jt,jt+.14,ni[0]-.06,ni[0]);for(let[b,B]of[[21.3,23.9],[25.5,28.1],[29.3,33.3]])Ko(is,b,B,jt+.08,jt+2.75,ni[0]-.02),bt(Bt,b-.06,B+.06,jt+2.75,jt+2.83,ni[0]-.07,ni[0]),bt(Bt,b-.06,b,jt+.08,jt+2.75,ni[0]-.07,ni[0]),bt(Bt,B,B+.06,jt+.08,jt+2.75,ni[0]-.07,ni[0]),bt(Bt,(b+B)/2-.03,(b+B)/2+.03,jt+.08,jt+2.75,ni[0]-.06,ni[0]-.02);for(let b of[24.7,28.7,34.1])kr(b,jt+1.3,ni[0]-.03,.06,1.3);bt(ie,ki[0]-.3,ki[1]+.3,Hr,Fe,ni[0]-1,ni[1]+.2),bt(Ni,ki[0]-.3,ki[1]+.3,Hr-.05,Hr,ni[0]-1,ni[0]-.94),bt(Ni,ki[0]-.3,ki[0]-.24,Hr-.05,Hr,ni[0]-1,ni[1]);for(let b=ki[0]+1;b<ki[1];b+=2.4)bt(Ji,b-.09,b+.09,Hr-.03,Hr,ni[0]-.62,ni[0]-.44);bt(J,ki[0],ki[1],Fe,Fe+.03,ni[0]-1,ni[1]);{let b=[[qn[1],12.52],[ki[0]-.3,12.52]];for(let B=1;B<=8;B++){let Z=B/8*Math.PI/2;b.push([ki[0]-.3+2.2*Math.sin(Z),ni[0]-.98+1*Math.cos(Z)])}b.push([ki[1]+.3,ni[0]-.98]),vr(b,b.map(()=>Fe),1.05)}Ws(24,Fe+.03,14.5,.45),pi(23.3,Fe+.03,14.5,Kn),pi(24.7,Fe+.03,14.5,Kn),Ws(30,Fe+.03,15.2,.45),pi(29.3,Fe+.03,15.2,Kn),pi(30.7,Fe+.03,15.2,Kn);let lx=rt("#34363a",{roughness:.95}),kp=rt("#e9e7df",{roughness:.8}),cx=rt("#2b3440"),Hp=rt("#a8a39a",{roughness:.95}),hx=rt("#bdb2a0",{roughness:.95}),ux=rt("#ddd6c8",{roughness:.8}),Uu=rt("#c9cdd1",{roughness:.35,metalness:.12}),Nu=rt("#1f262c",{roughness:.1,metalness:.3}),Ou=rt("#18191b"),Vp=rt("#f2f3f1",{roughness:.4}),fx=rt("#3f7dff",{emissive:"#3d78ff",emissiveIntensity:1.6}),Gp=rt("#4c3a2c",{roughness:1}),dx=rt("#2e4b2c",{roughness:.95}),Wp=rt("#3a5b35",{roughness:.95}),px=rt("#4a6c3f",{roughness:.95}),Xp=rt("#5d5a55",{roughness:.7}),mx=rt("#a8743f",{roughness:.6}),qp=rt("#eeebe4"),gx=rt("#6c6a66",{roughness:.9}),xx=rt("#5f7a3e",{roughness:1}),yx=rt("#b9bbb8",{roughness:.5}),Yp=rt("#d2311f",{emissive:"#8a150a",emissiveIntensity:.55,roughness:.6}),$p=rt("#e67a2c",{emissive:"#8a3a0c",emissiveIntensity:.5,roughness:.6}),_x=rt("#e8c74c",{emissive:"#7d6414",emissiveIntensity:.45,roughness:.6}),nl=(b,B,Z,Mt,Ht=Mt)=>{let Yt=new G(B[0],B[1],-B[2]),se=new G(Z[0],Z[1],-Z[2]),Ee=se.clone().sub(Yt),Ye=Ee.length(),Ge=new Vi(Ht,Mt,Ye,7);Ge.translate(0,Ye/2,0),Ge.applyQuaternion(new ms().setFromUnitVectors(new G(0,1,0),Ee.normalize())),Ge.translate(Yt.x,Yt.y,Yt.z),Oi(Ge,b)},Fu=(b,B=0)=>Be({map:b,roughness:.55,emissive:B?"#ffffff":"#000000",emissiveMap:B?b:null,emissiveIntensity:B,side:mn}),Bu=(b,B,Z,Mt,Ht,Yt,{emissive:se=0}={})=>{let Ee=new Ze(new ts(Z-B,Ht-Mt),Fu(b,se));return Ee.position.set((B+Z)/2,(Mt+Ht)/2,-Yt+.01),K.add(Ee),Ee},Zp=(b,B,Z,Mt,Ht,Yt,{emissive:se=0}={})=>{let Ee=new Ze(new ts(Mt-Z,Yt-Ht),Fu(b,se));return Ee.rotation.y=Math.PI/2,Ee.position.set(B,(Ht+Yt)/2,-(Z+Mt)/2),K.add(Ee),Ee},zu='"Xingkai SC","STXingkai","Kaiti SC","STKaiti","KaiTi",serif',Si=b=>k(b)+.03,cc=In+3.3,Is=jt-.9,ii=12.5,Fi=19.9,ku=Math.max(1,Math.ceil((ze-In)/.165)),Jp=(ze-In)/ku,hc=.38,Ds=qe-ku*hc;bt(Rt,ei,qe,ze,3.9,Ve,5.6,4),bt(ae,ei,qe-.42,U,ze,Ve,5.6,3),bt(Ct,ei,qe-.01,U,ze+.06,Ve-.08,Ve,2),bt(It,ei,qe,ze+.06,3.9,Ve-.08,Ve,1),bt(It,ei-.08,ei,ze,3.9,Ve,5.6,1);{let b=Ds+.35,B=qe-1.35;Ko(is,b,B,ze+.45,ze+2.85,Ve-.1);for(let[Z,Mt,Ht,Yt]of[[b-.15,B+.15,ze+.3,ze+.45],[b-.15,B+.15,ze+2.85,ze+3],[b-.15,b,ze+.3,ze+3],[B,B+.15,ze+.3,ze+3],[(b+B)/2-.05,(b+B)/2+.05,ze+.45,ze+2.85]])bt(mx,Z,Mt,Ht,Yt,Ve-.17,Ve-.08);bt(Bt,b-.25,B+.25,ze+.2,ze+3.1,Ve-.1,Ve-.08);for(let Z of[ei+.8,qe-.6])bt(Ji,Z-.03,Z+.03,ze+1.2,ze+2.6,Ve-.12,Ve-.08)}rc(is,ei-.09,Ve+.35,Ve+1.45,ze+.05,ze+2.55,-1),bt(Bt,ei-.12,ei-.08,ze+2.55,ze+2.65,Ve+.3,Ve+1.5),Bu(jn(128,72,(b,B,Z)=>{b.fillStyle="#1d3f6e",b.fillRect(0,0,B,Z),b.fillStyle="#fff",b.font='600 18px "PingFang SC",sans-serif',b.textAlign="center",b.fillText("\u51E4\u5F62\u65B0\u6751",B/2,28),b.font='700 28px "PingFang SC",sans-serif',b.fillText("19",B/2,62)}),qe-.55,qe-.2,ze+.1,ze+.32,Ve-.1),bt(ie,ei,qe,3.9,jt+.05,Ve-.35,Ve),bt(qp,ei,qe,3.88,3.9,Ve-.33,Ve),bt(Ni,ei,qe,3.84,3.88,Ve-.35,Ve-.3);for(let b=0;b<ku;b++){let B=qe-b*hc,Z=B-hc,Mt=In+(b+1)*Jp;bt(Hp,Z,B+.02,U,Mt,1.75,Ve,1),bt(Bt,Z,Z+.025,Mt-.03,Mt+.004,1.75,Ve)}bt(ux,ei,Ds,ze,ze+.04,1.75,Ve,1),bt(ae,ei,Ds,U,ze,1.75,Ve,3);{let b=Z=>Z<=Ds?ze+.9:In+(Math.floor((qe-Z)/hc)+1)*Jp+.9,B=Li(733);for(let Z=ei-.9;Z<qe-.01;Z+=.62){let Mt=Math.min(qe,Z+.6),Ht=b(Math.min(Z+.3,qe-.01))+(B()-.5)*.06;bt(B()<.5?hx:Hp,Z,Mt,U,Ht,1.2,1.75,1),bt(tt,Z-.01,Mt+.01,Ht,Ht+.07,1.18,1.77)}for(let[Z,Mt]of[[Ds-.8,1],[Ds+.5,.8],[Ds+2.6,1],[qe-.9,.8]]){let Ht=b(Z)+.07;us(Xp,Z,Ht,1.48,.16*Mt,.32*Mt,10,.12*Mt),zi(Xp,Z,Ht+.42*Mt,1.48,.13*Mt,.15*Mt,.13*Mt)}}{let b=Ds-1.45;bt(Rt,b,b+.55,ze,ze+1.35,Ve-.6,Ve-.05,4),bt(Ji,b+.04,b+.51,ze+1.35,ze+1.8,Ve-.56,Ve-.09),bt(Bt,b,b+.55,ze+1.8,ze+1.86,Ve-.6,Ve-.05);for(let B of[.14,.27,.4])bt(Bt,b+B,b+B+.02,ze+1.36,ze+1.79,Ve-.61,Ve-.59);bt(je,b+.65,Ds,ze,ze+.4,Ve-.55,Ve-.05);for(let B=b+.8;B<Ds-.1;B+=.33)zi(Cs,B,ze+.72,Ve-.3,.3,.38,.26);us(Xn,Ds-.35,ze+.4,Ve-.3,.05,1.4,6);for(let[B,Z]of[[0,1.9],[.2,1.6],[-.2,1.7]])zi(Cs,Ds-.35+B,ze+Z,Ve-.3,.35,.45,.3)}bt(cx,qe-.4,qe,U,In+1.25,Ve,12.5),bt(Rt,qe-.4,qe,In+1.25,ze,Ve,12.5,4),bt(ie,qe-.35,qe+.12,3.9,jt+.05,Ve,12.5),bt(Ni,qe+.08,qe+.13,3.86,3.9,Ve,12.5),Zp(jn(200,250,(b,B,Z)=>{b.fillStyle="#24211e",b.fillRect(0,0,B,Z),b.strokeStyle="#4a443c",b.lineWidth=4,b.strokeRect(6,6,B-12,Z-12),b.fillStyle="#d8b56a",b.font=`70px ${zu}`,b.textAlign="center",b.textBaseline="middle",b.fillText("\u5C45",B*.4,Z*.24),b.fillText("\u4E4B",B*.62,Z*.5),b.fillText("\u6797",B*.42,Z*.76),b.font="10px sans-serif",b.fillText("JU ZHI LIN",B*.24,Z*.5)}),qe+.02,Ve+.3,Ve+1.2,In+1.75,In+2.85),bt(ie,qe,qe+.16,In+2.95,In+3.07,Ve+.6,Ve+.9);for(let[b,B]of[[Ve+2,Ve+4.2],[Ve+4.8,Ve+6.4]]){rc(is,qe+.01,b,B,In+2.4,In+4.7,1);for(let[Z,Mt,Ht,Yt]of[[b-.06,B+.06,In+2.34,In+2.4],[b-.06,B+.06,In+4.7,In+4.76],[b-.06,b,In+2.4,In+4.7],[B,B+.06,In+2.4,In+4.7],[(b+B)/2-.03,(b+B)/2+.03,In+2.4,In+4.7]])bt(Bt,qe,qe+.07,Ht,Yt,Z,Mt)}for(let b of[Ve+1.6,Ve+4.5,Ve+6.8])bt(Ji,qe,qe+.05,In+2.6,In+4.2,b-.03,b+.03);bt(Vp,qe,qe+.3,In+2.5,In+3.05,Ve+7.3,Ve+7.95),Zp(jn(96,64,(b,B,Z)=>{b.fillStyle="#e9eae7",b.fillRect(0,0,B,Z),b.fillStyle="#55585a",b.beginPath(),b.arc(B*.42,Z/2,Z*.4,0,Math.PI*2),b.fill(),b.strokeStyle="#e9eae7",b.lineWidth=2;for(let Mt=4;Mt<Z*.4;Mt+=4)b.beginPath(),b.arc(B*.42,Z/2,Mt,0,Math.PI*2),b.stroke()}),qe+.31,Ve+7.32,Ve+7.93,In+2.52,In+3.03),bt(yx,qe,qe+.2,In+.85,In+1.95,Ve+7.4,Ve+8),us(Rt,qe+.08,U,Ve+.1,.055,jt-U-.3,8);let jp=b=>[(b[0]-E[0])*w[0]+(b[1]-E[1])*w[1],(b[0]-E[0])*L[0]+(b[1]-E[1])*L[1]],vx=b=>{let B=-1e9;for(let Z of t.roads)if(!["footway","path","steps","pedestrian"].includes(Z.kind))for(let Mt=1;Mt<Z.pts.length;Mt++){let Ht=jp(Z.pts[Mt-1]),Yt=jp(Z.pts[Mt]);if((Ht[0]-b)*(Yt[0]-b)>0||Ht[0]===Yt[0])continue;let se=Ht[1]+(Yt[1]-Ht[1])*(b-Ht[0])/(Yt[0]-Ht[0]);se>-10&&se<8&&(B=Math.max(B,se+Z.width/2))}return B},uc=b=>Math.max(H,vx(b)-.3);for(let b=qe;b<N-1e-6;b+=.5){let B=Math.min(N,b+.5),Z=uc(b),Mt=uc(B);bi(lx,[b,Si(b),ii],[B,Si(B),ii],[B,Si(B),Mt],[b,Si(b),Z],[[b/2,ii/2],[B/2,ii/2],[B/2,Mt/2],[b/2,Z/2]]),bi(Ot,[b,U,Z],[B,U,Mt],[B,Si(B),Mt],[b,Si(b),Z])}bi(Ot,[N,U,uc(N)],[N,U,ii],[N,Si(N),ii],[N,Si(N),uc(N)]);let il=[44.6,47.2,49.8,52.4,55,57.6],ta=ii-5.3,yi=il[1];for(let b of il)bi(kp,[b-.06,Si(b)+.02,ii-.05],[b+.06,Si(b)+.02,ii-.05],[b+.06,Si(b)+.02,ta],[b-.06,Si(b)+.02,ta]);for(let b=il[0]-.06;b<il.at(-1)+.06-1e-6;b+=.5){let B=Math.min(il.at(-1)+.06,b+.5);bi(kp,[b,Si(b)+.02,ta+.06],[B,Si(B)+.02,ta+.06],[B,Si(B)+.02,ta-.06],[b,Si(b)+.02,ta-.06])}{let b=yi+1.3,B=.95,Z=ii-.4,Mt=Z-4.7,Ht=Si(b);bt(Uu,b-B,b+B,Ht+.34,Ht+1,Mt,Z),bt(Uu,b-B+.04,b+B-.04,Ht+.5,Ht+.98,Mt-.02,Mt+.3),bt(Nu,b-B+.1,b+B-.1,Ht+1,Ht+1.56,Mt+1.45,Z-.5),bt(Uu,b-B+.14,b+B-.14,Ht+1.56,Ht+1.64,Mt+1.5,Z-.55),bi(Nu,[b-B+.1,Ht+1,Mt+.85],[b+B-.1,Ht+1,Mt+.85],[b+B-.14,Ht+1.56,Mt+1.45],[b-B+.14,Ht+1.56,Mt+1.45]),bt(Ni,b-B+.2,b+B-.2,Ht+.84,Ht+.88,Mt-.03,Mt);for(let se of[b-B+.04,b+B-.04])for(let Ee of[Mt+.95,Z-.95]){let Ye=new Vi(.37,.37,.26,16);Ye.rotateZ(Math.PI/2),Ye.translate(se,Ht+.37,-Ee),Oi(Ye,Ou)}let Yt=Si(yi);bt(Vp,yi-.3,yi+.3,Yt+.45,Yt+1.2,ii-.28,ii),bt(Nu,yi-.1,yi+.1,Yt+.88,Yt+1.06,ii-.3,ii-.28),bt(fx,yi-.26,yi-.22,Yt+.52,Yt+1.1,ii-.3,ii-.28),nl(Rt,[qe,Si(qe)+.14,ii-.08],[yi-.3,Yt+.14,ii-.08],.045),nl(Ou,[yi+.22,Yt+.52,ii-.3],[yi+.55,Yt+.08,ii-.9],.02),nl(Ou,[yi+.55,Yt+.08,ii-.9],[b-B,Ht+.8,Z-.7],.02)}let vs=ii+.32,xo=ii+.58;bt(ae,qe,N,U,cc,ii,vs,2.4),bt(tt,qe,N,cc,cc+.08,ii-.05,vs),bt(ae,qe,N,cc,Is,vs,xo,2.4),bt(Rt,qe,N,Is,vn+.1,vs,xo,4),bt(tt,qe,N,vn+.1,vn+.18,vs-.04,xo+.04),vr([[38,12.52],[qe,12.52],[qe,xo+.02],[N,xo+.02]],[vn+.1,vn+.1,vn+.1,vn+.1],1.05);{bt(ie,yi-1.85,yi+1.85,Is+.62,Is+1.72,vs-.1,vs),Bu(jn(512,176,(b,B,Z)=>{b.fillStyle="#141414",b.fillRect(0,0,B,Z),b.strokeStyle="#3a3a3a",b.lineWidth=6,b.strokeRect(3,3,B-6,Z-6),b.fillStyle="#fbfbf6",b.shadowColor="#ffffff",b.shadowBlur=10,b.font=`120px ${zu}`,b.textAlign="center",b.textBaseline="middle",b.fillText("\u5C45\u4E4B\u6797",B/2,Z/2+6)}),yi-1.75,yi+1.75,Is+.67,Is+1.67,vs-.11,{emissive:.9}),bt(ie,yi-2.6,yi+2.6,Is+.1,Is+.5,vs-.06,vs),Bu(jn(700,52,(b,B,Z)=>{b.fillStyle="#101318",b.fillRect(0,0,B,Z),b.fillStyle="#f5f7ff",b.shadowColor="#bcd0ff",b.shadowBlur=6,b.font='700 30px "PingFang SC",sans-serif',b.textBaseline="middle",b.fillText("173 5664 8281",18,Z/2+1),b.fillStyle="#3a3e46",b.fillRect(262,6,4,Z-12),b.fillStyle="#f5f7ff",b.font='700 32px "PingFang SC",sans-serif',b.fillText("\u9690\u4E8E\u5C71\u6797  \u5F52\u4E8E\u81EA\u7136",290,Z/2+1)}),yi-2.5,yi+2.5,Is+.13,Is+.47,vs-.07,{emissive:1});for(let b of[yi-1.9,yi+1.9])bt(Ji,b-.08,b+.08,Is-.8,Is-.5,vs-.06,vs)}bt(ae,38,qe,U,vn,12.5,Fi,3),bt(Rt,38,qe,jt,vn+.1,12.42,12.5,4),bt(Rt,37.92,38,jt,vn+.1,12.5,14.1,4),bt(ae,_s[0],38,U,vn,15.3,Fi,3),bt(Rt,_s[0],38,jt,vn+.1,15.22,15.3,4),bt(J,_s[0],38,vn,vn+.03,15.3,Fi),bt(J,38,qe,vn,vn+.03,12.5,Fi),bt(ae,qe,N,U,vn,xo,Fi,3),bt(J,qe,N,vn,vn+.03,xo,Fi),vr([[38,14.1],[38,12.52]],[vn+.1,vn+.1],1.05),vr([[_s[0],15.32],[37.2,15.32]],[vn+.1,vn+.1],1.05),Ws(42.2,vn+.03,13.7,.45),pi(41.5,vn+.03,13.7,ns),pi(42.9,vn+.03,13.7,ns),us(Kn,43.1,vn+.03,14.9,.03,2.2,6),us(qp,43.1,vn+1.2,14.9,.02,1.1,10,.13);for(let[b,B,Z]of[[39,40.8,17.2],[45.4,47.2,19.3]])bt(wn,b,B,vn+.03,vn+.48,Z,Z+.45,1);Ws(51.5,vn+.03,15.6,.45),pi(50.8,vn+.03,15.6,ns),pi(52.2,vn+.03,15.6,ns),bt(ve,_s[0]-.3,38,jt,jt+.05,12.5,15.3);{let b=Math.max(1,Math.ceil((vn-jt)/.16)),B=(vn-jt)/b,Z=Yt=>[36.4+1.6*(1-Math.cos(Math.PI*Yt/2)),12+2.35*Math.sin(Math.PI*Yt/2)],Mt=[[],[]],Ht=[];for(let Yt=0;Yt<b;Yt++){let se=Z(Yt/b),Ee=Z((Yt+1)/b),Ye=jt+(Yt+1)*B,Ge=[(se[0]+Ee[0])/2,(se[1]+Ee[1])/2],cn=Math.hypot(Ee[0]-se[0],Ee[1]-se[1]),Mn=new vi(1.4,Ye-jt+.3,Math.max(.28,cn));Mn.translate(0,-(Ye-jt+.3)/2,0),Mn.rotateY(Math.atan2(Ee[0]-se[0],-(Ee[1]-se[1]))),Mn.translate(Ge[0],Ye,-Ge[1]),Oi(Mn,Oe);let Sn=new vi(1.36,.035,.03);Sn.rotateY(Math.atan2(Ee[0]-se[0],-(Ee[1]-se[1]))),Sn.translate(se[0],Ye-.06,-se[1]),Oi(Sn,Ni);let Dn=-(Ee[1]-se[1])/cn,Nn=(Ee[0]-se[0])/cn;for(let _i of[0,1])Mt[_i].push([Ge[0]+(_i?1:-1)*.72*Dn,Ge[1]+(_i?1:-1)*.72*Nn]);Ht.push(Ye)}for(let Yt of[0,1])vr(Mt[Yt],Ht.map(se=>se+.05),1)}for(let[b,B,Z]of[[35.55,13,.7],[35.75,14.2,.9],[36.2,15,.55]])zi(gx,b,jt+Z*.5,B,Z,Z*.7,Z*.8);bt(xx,_s[0]-.3,36.2,jt+.05,jt+.08,12.6,15.2),us(Xn,35.5,jt,14.8,.06,1.6,6),zi(nn,35.5,jt+1.9,14.8,.55,.6,.5);{let b=Math.max(1,Math.ceil((Fe-vn)/.165)),B=(Fe-vn)/b,Z=.28,Mt=_s[0]+b*Z;for(let Ht=0;Ht<b;Ht++){let Yt=Mt-Ht*Z,se=Yt-Z,Ee=vn+(Ht+1)*B;bt(Oe,se,Yt,vn,Ee,18.45,Fi-.02,1),bt(Ni,se-.01,se+.01,Ee-.07,Ee-.04,18.47,Fi-.05)}vr([[Mt,18.43],[_s[0],18.43]],[vn+.05,Fe+.05],1)}bt(Ct,_s[0],N,U,Fe,Fi,X,3),bt(J,_s[0],N,Fe,Fe+.03,Fi,X),Qo(_s[0],Fi+.02,N,Fi+.02,Fe,1.05),zr(37.5,43.9,Fe,Fi+.4,Fi+1.3),zr(47.7,56,Fe,Fi+.4,Fi+1.3),kr(45.5,vn+2.6,Fi-.03,.22,.4);{let Z=Li(1771),Mt=17,Ht=Fe;us(Ct,45.8,Ht,21.3,1.1,.35,20),nl(Gp,[45.8,Ht,21.3],[45.8+.35,Ht+Mt*.86,21.3-.25],.55,.16);let Yt=[[4.8,5.4],[6.6,6],[8.4,5.6],[10.2,4.9],[11.9,4.1],[13.5,3.1],[15,2.1],[16.3,1.1]],se=[];for(let[Ge,cn]of Yt){let Mn=Math.max(3,Math.round(cn*1.7)),Sn=45.8+Ge*.02,Dn=21.3-Ge*.015;for(let Nn=0;Nn<Mn*2;Nn++){let _i=Nn/(Mn*2)*Math.PI*2+Z()*.9,Ms=cn*(.25+.6*Z()),bs=Sn+Math.cos(_i)*Ms,Us=Dn+Math.sin(_i)*Ms*.9,Vr=Ht+Ge+(Z()-.3)*.9,ss=cn*(.22+.16*Z())+.55;zi(Z()<.35?dx:Wp,bs,Vr,Us,ss,.75+.55*Z(),ss*(.85+.3*Z())),Z()<.5&&zi(px,bs+(Z()-.5)*.8,Vr+.55,Us+(Z()-.5)*.8,ss*.6,.45+.3*Z(),ss*.55),Ge<12&&Nn%2&&nl(Gp,[Sn,Vr-.3,Dn],[Sn+(bs-Sn)*.8,Vr-.1,Dn+(Us-Dn)*.8],.12,.06),Ge<9&&Nn%2&&se.push([bs-Math.cos(_i)*.6,Vr-.55,Us-Math.sin(_i)*.6])}zi(Wp,Sn,Ht+Ge+.35,Dn,cn*.4,.8,cn*.4)}let Ee=[Yp,$p,_x,Yp,$p];for(let[Ge,cn,Mn]of se)for(let Sn=0,Dn=3+Math.floor(Z()*3);Sn<Dn;Sn++){let Nn=.24+.06*Z();zi(Ee[Math.floor(Z()*Ee.length)],Ge,cn-.35-Sn*.62,Mn,Nn,Nn*.88,Nn)}let Ye=new Ze(new ts(.5,2.2),Fu(jn(96,420,(Ge,cn,Mn)=>{Ge.fillStyle="#f3efe6",Ge.fillRect(0,0,cn,Mn),Ge.fillStyle="#1b1b1b",Ge.font=`62px ${zu}`,Ge.textAlign="center",Ge.textBaseline="middle",[..."\u65E0\u4E8B\u5C0F\u795E\u4ED9"].forEach((Sn,Dn)=>Ge.fillText(Sn,cn/2,48+Dn*80))})));Ye.position.set(45.8+2.3,Ht+3.4,-(21.3-2.4)),Ye.rotation.y=1.2,K.add(Ye)}bt(je,13.5,27,Fe,Fe+.45,X-1.3,X-.25);for(let b=13.8;b<26.8;b+=.62)zi(Cs,b,Fe+.95,X-.78,.42,.55,.42);for(let b of[16,16.9,17.8,18.7])pi(b,Fe+.03,X-2.1,ns);bt(It,5,27,Fe,12.6,X-.22,X,1),bt(ie,5,27,12.6,12.72,X-.3,X);for(let b=6.5;b<27;b+=3)kr(b,10.7,X-.25,.22,.42);let Kp={left:b=>b<1?k(0):b<sn[1]+Cn?jt:Fe,right:b=>b<ii?Si(N):b<Fi?vn:Fe,back:()=>Fe},Hu=(b,B,Z,Mt)=>{for(let Ht=1;Ht<B.length;Ht++){let[Yt,se]=[B[Ht-1],B[Ht]],Ee=Z(Yt),Ye=Z(se),Ge=j(Yt[0],Yt[1]),cn=j(se[0],se[1]);if(Math.max(Ge-Ee,cn-Ye)<.05)continue;let Mn=[Yt[0],Math.min(Ee,Ge)-.3,Yt[1]],Sn=[se[0],Math.min(Ye,cn)-.3,se[1]],Dn=[se[0],Math.max(Ye,cn)+.15,se[1]],Nn=[Yt[0],Math.max(Ee,Ge)+.15,Yt[1]],_i=Math.hypot(se[0]-Yt[0],se[1]-Yt[1]),Ms=[[0,Mn[1]/3],[_i/3,Sn[1]/3],[_i/3,Dn[1]/3],[0,Nn[1]/3]];Mt>0?bi(b,Mn,Sn,Dn,Nn,Ms):bi(b,Sn,Mn,Nn,Dn,Ms);let bs=-(se[1]-Yt[1])/_i*.2,Us=(se[0]-Yt[0])/_i*.2;bi(tt,[Yt[0]-bs,Nn[1],Yt[1]-Us],[se[0]-bs,Dn[1],se[1]-Us],[se[0]+bs,Dn[1],se[1]+Us],[Yt[0]+bs,Nn[1],Yt[1]+Us])}},Vu=(b,B,Z=Math.ceil(Math.hypot(B[0]-b[0],B[1]-b[1])/1.25))=>[...Array(Z+1)].map((Mt,Ht)=>[b[0]+(B[0]-b[0])*Ht/Z,b[1]+(B[1]-b[1])*Ht/Z]);Hu(Ct,Vu([0,H],[0,X]),b=>Kp.left(b[1]),1),Hu(ae,Vu([N,H],[N,X]),b=>Kp.right(b[1]),-1),Hu(Ct,Vu([0,X],[N,X]),()=>Fe,1);for(let[b,B]of _r){let Z=0;for(let Ge of B)Z+=Ge.attributes.position.count;let Mt=new Float32Array(Z*3),Ht=new Float32Array(Z*3),Yt=new Float32Array(Z*2),se=0;for(let Ge of B)Mt.set(Ge.attributes.position.array,se*3),Ht.set(Ge.attributes.normal.array,se*3),Ge.attributes.uv&&Yt.set(Ge.attributes.uv.array,se*2),se+=Ge.attributes.position.count;let Ee=new An;Ee.setAttribute("position",new Yn(Mt,3)),Ee.setAttribute("normal",new Yn(Ht,3)),Ee.setAttribute("uv",new Yn(Yt,2)),Ee.computeBoundingSphere();let Ye=new Ze(Ee,b);Ye.castShadow=!b.transparent&&b!==Ni&&b!==Ji,Ye.receiveShadow=!b.transparent,K.add(Ye)}{let b=new Tn,B=Be({color:"#c3302a",emissive:"#8f160f",emissiveIntensity:.55,roughness:.35}),Z=new Ze(new Gi(1.5,24,16),B),Mt=new Ze(new io(1.32,3.2,24),B),Ht=new Ze(new Gi(.62,16,12),Be({color:"#fff4dc",emissive:"#ffe3a8",emissiveIntensity:.6}));Mt.rotation.x=Math.PI,Mt.position.y=1.6,Z.position.y=3.9,Ht.position.set(0,3.9,1.2),b.add(Mt,Z,Ht);let Yt=Q(25,11);b.position.set(Yt[0],q+15.5,Yt[1]),b.userData={base:q+15.5,head:5.4},At.add(b),lo=b}Vs.set(g.n,q+15.5+5.4),g.modelNote="\u4E09\u7EF4\u6A21\u578B\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u548C\u822A\u62CD\u56FE\u5EFA\u9020\uFF1A\u4E00\u5C42\u767D\u8272\u8F6C\u89D2\u623F\u3001\u4E94\u95F4\u5E26\u77F3\u5899\u5C0F\u9662\u7684\u5BA2\u623F\u3001\u706F\u5149\u76F4\u68AF\u4E0E\u73BB\u7483\u95E8\u5927\u5802\uFF1B\u4E1C\u5934\u8336\u5BA4\u4E34\u8DEF\u4E00\u9762\u4E3A\u77F3\u6750\u52D2\u811A\u3001\u6728\u9970\u9762\u548C\u6728\u6846\u5927\u7A97\uFF0C\u5165\u6237\u77F3\u9636\u6CBF\u8336\u5BA4\u5411\u897F\u4E0A\u5230\u524D\u9662\uFF0C\u5916\u4FA7\u662F\u5927\u5757\u82B1\u5C97\u5CA9\u6321\u5899\u548C\u5C0F\u77F3\u50E7\u50CF\uFF1B\u8336\u5BA4\u4E1C\u5C71\u5899\u767D\u5899\u6DF1\u84DD\u52D2\u811A\uFF0C\u6302\u201C\u5C45\u4E4B\u6797\u201D\u7AD6\u533E\uFF0C\u9762\u671D\u505C\u8F66\u573A\uFF1B\u505C\u8F66\u573A\u671D\u5357\uFF0C\u4E00\u6392\u8F66\u4F4D\u5782\u76F4\u4E8E\u5317\u4FA7\u4E24\u7EA7\u6BDB\u77F3\u6321\u5899\uFF0C\u8F66\u5934\u671D\u5357\uFF0C\u5145\u7535\u6869\u6302\u5728\u6321\u5899\u4E0A\u3001\u6B63\u4E0A\u65B9\u662F\u53D1\u5149\u62DB\u724C\u201C\u5C45\u4E4B\u6797\u201D\u548C\u201C173 5664 8281\u3000\u9690\u4E8E\u5C71\u6797 \u5F52\u4E8E\u81EA\u7136\u201D\uFF1B\u6321\u5899\u4E0A\u65B9\u662F\u6709\u684C\u6905\u7684\u5E73\u53F0\uFF0C\u7531\u4E8C\u5C42\u6728\u5E73\u53F0\u7ECF\u5F27\u5F62\u706F\u5149\u697C\u68AF\u4E0A\u53BB\uFF0C\u518D\u6CBF\u77F3\u5899\u76F4\u68AF\u4E0A\u5230\u4E09\u5C42\uFF0C\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u957F\u5728\u4E09\u5C42\uFF1B\u4E8C\u5C42\u7EA2\u9676\u74E6\u5761\u9876\u5BA2\u623F\u548C\u5E73\u9876\u767D\u8272\u697C\uFF0C\u524D\u6709\u7F57\u6C49\u677E\u3001\u767D\u8272\u82B1\u6C60\u3001\u783E\u77F3\u6C40\u6B65\u4E0E\u6728\u5E73\u53F0\uFF1B\u4E09\u5C42\u5C4B\u9876\u9732\u53F0\u6709\u74E6\u5C4B\u9762\u4E0A\u7684\u6728\u8D28\u9636\u68AF\u5EA7\u3001\u6C34\u666F\u6C60\u548C\u6728\u683C\u6805\u6321\u5899\u58C1\u706F\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002"}}{let c=t.buildings.find(g=>g.osmId===541482372);if(c){let g=hs(...c.rectCenter,"\u767E\u5C81\u5BAB");g.position.y=c.base,g.rotation.y=Math.atan2(-c.axis[1],c.axis[0]);let v=c.width,E=c.depth,w=new W,L=[[-v/2-1,-E/2-1],[v/2+1,-E/2-1],[v/2+1,E/2+1],[-v/2-1,E/2+1]],N=[[-v*.14,-E*.2],[v*.14,-E*.2],[v*.14,E*.2],[-v*.14,E*.2]],X=L.map((k,j)=>[(k[0]+N[j][0])*.5,(k[1]+N[j][1])*.5]),H=(k,j)=>[k[0],j,k[1]],U=c.wallHeight+.4,Q=U+3.1;for(let k=0;k<4;k++){let j=(k+1)%4;w.quad(H(L[k],U),H(L[j],U),H(X[j],Q),H(X[k],Q)),w.quad(H(X[k],Q),H(X[j],Q),H(N[j],U),H(N[k],U)),rn(g,[H(X[k],Q+.08),H(X[j],Q+.08)],"#4e564c")}w.mesh(ct("#7b8da2",{map:Pt,side:mn}),g);let q=new W;for(let k=0;k<4;k++){let j=(k+1)%4;q.quad(H(N[k],U-4),H(N[j],U-4),H(N[j],U),H(N[k],U),"#c7c4b4")}q.mesh(ct("#ffffff",{vertexColors:!0,side:mn}),g),Jt(g,0,U-4,0,v*.28,.15,E*.4,be);for(let k of[-1,1])for(let j=1;j<5;j++)Jt(g,0,j*3,k*(E/2+.24),v,.2,.6,be)}}function a1(c,{double:g=!1,roofCol:v="#f0b52e",wallCol:E="#f2b33a"}={}){let w=hs(...c.rectCenter,c.name||c.precinct||c.templeGuess||"\u5BFA\u9662");w.userData.buildingId=c.id,w.position.y=c.base,w.rotation.y=Math.atan2(-c.axis[1],c.axis[0]);let L=Math.cos(w.rotation.y),N=Math.sin(w.rotation.y),X=(It,ae)=>[c.rectCenter[0]+It*L+ae*N,c.rectCenter[1]-It*N+ae*L],H=c.width/2,U=c.depth/2,Q=Math.max(c.wallHeight,g?11:7.5),q=new W,k=new W,j=new W,K=new W,lt=0;for(let[It,ae]of[[-H,-U],[H,-U],[H,U],[-H,U],[0,U],[0,-U]])lt=Math.min(lt,_(...X(It*1.1,ae*1.1))-c.base);let mt=.9;xn(q,-H-.6,H+.6,lt-.5,mt,-U-.6,U+.6,"#d8d0bc"),xn(q,-H-.75,H+.75,mt-.12,mt+.05,-U-.75,U+.75,"#c4bba5");for(let It=0;It<4;It++)xn(q,-3.2,3.2,lt-.5,mt-It*.22,U+.6+It*.38,U+.98+It*.38,"#d2cab5");let Nt=1.9,dt=H-Nt,Xt=U-Nt,qt=g?Q*.56:Q*.86;xn(k,-dt,dt,mt,qt,-Xt,Xt,E);let Et="#b8332a",F=(It,ae,Ct,Vt)=>xn(k,It-.28,It+.28,Ct,Vt,ae-.28,ae+.28,Et),at=Math.max(2,Math.round(2*H/3.4)),vt=Math.max(2,Math.round(2*U/3.4));for(let It=0;It<=at;It++){let ae=-H+.5+It*(2*H-1)/at;F(ae,-U+.5,mt,qt),F(ae,U-.5,mt,qt)}for(let It=1;It<vt;It++){let ae=-U+.5+It*(2*U-1)/vt;F(-H+.5,ae,mt,qt),F(H-.5,ae,mt,qt)}let it=(It,ae,Ct,Vt,xe)=>{xn(K,It,ae,xe-.75,xe,Ct,Vt,"#2f6f6c"),xn(K,It-.01,ae+.01,xe-.85,xe-.75,Ct-.01,Vt+.01,"#e2b64a")};it(-H+.2,H-.2,-U+.2,-U+.75,qt),it(-H+.2,H-.2,U-.75,U-.2,qt),it(-H+.2,-H+.75,-U+.2,U-.2,qt),it(H-.75,H-.2,-U+.2,U-.2,qt);let xt=Math.max(3,Math.min(7,Math.round(2*dt/3.4)|1)),ut=2*dt/xt;for(let It=0;It<xt;It++){let ae=-dt+It*ut+.25,Ct=-dt+(It+1)*ut-.25;xn(K,ae,Ct,mt+.1,Math.min(qt-1,mt+4.2),Xt,Xt+.08,"#8e2a20");for(let Vt=1;Vt<4;Vt++){let xe=mt+.1+Vt*(Math.min(qt-1,mt+4.2)-mt-.1)/4;xn(K,ae,Ct,xe-.04,xe+.04,Xt+.08,Xt+.12,"#d9ad4c")}xn(K,(ae+Ct)/2-.04,(ae+Ct)/2+.04,mt+.1,Math.min(qt-1,mt+4.2),Xt+.08,Xt+.12,"#d9ad4c")}function rt(It,ae,Ct,Vt,xe,ve=1.5){let J=Ct+Vt*.48,wt=Ct+Vt,Tt=Math.max(1,It-ae*.62),Ot=ae*.5,tt=10,Bt=ie=>ve*Math.pow(ie,3),he=(ie,Oe)=>[ie,Ct+Bt(Math.max(Math.abs(ie)/It,Math.abs(Oe)/ae)),Oe];for(let ie of[-1,1])for(let Oe=0;Oe<tt;Oe++){let je=-1+2*Oe/tt,nn=-1+2*(Oe+1)/tt;j.quad(he(je*It,ie*ae),he(nn*It,ie*ae),[nn*Tt,J,ie*Ot],[je*Tt,J,ie*Ot],xe)}for(let ie of[-1,1])for(let Oe=0;Oe<tt;Oe++){let je=-1+2*Oe/tt,nn=-1+2*(Oe+1)/tt;j.quad(he(ie*It,je*ae),he(ie*It,nn*ae),[ie*Tt,J,nn*Ot],[ie*Tt,J,je*Ot],xe)}for(let ie of[-1,1])j.quad([-Tt,J,ie*Ot],[Tt,J,ie*Ot],[Tt+.15,wt,0],[-Tt-.15,wt,0],xe);for(let ie of[-1,1])k.tri([ie*Tt,J,-Ot],[ie*Tt,J,Ot],[ie*Tt,wt,0],Et);xn(K,-Tt-.4,Tt+.4,wt-.15,wt+.55,-.32,.32,Ur(xe,-.18));for(let ie of[-1,1])xn(K,ie*(Tt+.1)-.35,ie*(Tt+.1)+.35,wt,wt+1.7,-.3,.3,"#c9952e"),xn(K,ie*(Tt+.1)-(ie>0?.9:-.5),ie*(Tt+.1)+(ie>0?-.5:.9),wt+1.2,wt+1.7,-.26,.26,"#c9952e");for(let[ie,Oe]of[[-1,-1],[1,-1],[1,1],[-1,1]])xn(K,ie*It-.18,ie*It+.18,Ct+ve-.05,Ct+ve+.45,Oe*ae-.18,Oe*ae+.18,Ur(xe,-.22))}let Rt=v,Ce=Math.max(c.roofRise||0,U*.55,3.5);if(g){let It=dt-.2,ae=Xt-.2;xn(k,-It,It,qt,Q,-ae,ae,E);for(let Ot=0;Ot<=at;Ot++){let tt=-It+Ot*2*It/at;xn(k,tt-.22,tt+.22,qt+1.4,Q,ae,ae+.06,Et),xn(k,tt-.22,tt+.22,qt+1.4,Q,-ae-.06,-ae,Et)}let Ct=H+1.3,Vt=U+1.3,xe=qt+.2,ve=xe+1.9,J=10,wt=Ot=>1.1*Math.pow(Ot,3),Tt=(Ot,tt)=>[Ot,xe+wt(Math.max(Math.abs(Ot)/Ct,Math.abs(tt)/Vt)),tt];for(let Ot of[-1,1])for(let tt=0;tt<J;tt++){let Bt=-1+2*tt/J,he=-1+2*(tt+1)/J;j.quad(Tt(Bt*Ct,Ot*Vt),Tt(he*Ct,Ot*Vt),[he*It,ve,Ot*ae],[Bt*It,ve,Ot*ae],Rt)}for(let Ot of[-1,1])for(let tt=0;tt<J;tt++){let Bt=-1+2*tt/J,he=-1+2*(tt+1)/J;j.quad(Tt(Ot*Ct,Bt*Vt),Tt(Ot*Ct,he*Vt),[Ot*It,ve,he*ae],[Ot*It,ve,Bt*ae],Rt)}it(-It,It,ae,ae+.1,Q),it(-It,It,-ae-.1,-ae,Q),rt(It+1.6,ae+1.6,Q,Ce,Rt,1.6)}else rt(H+1.4,U+1.4,qt+.15,Ce,Rt,1.5);q.mesh(ct("#ffffff",{vertexColors:!0}),w),k.mesh(ct("#ffffff",{vertexColors:!0,map:Ft,side:mn}),w),j.mesh(ct("#ffffff",{vertexColors:!0,map:Pt,side:mn}),w),K.mesh(ct("#ffffff",{vertexColors:!0,side:mn}),w)}for(let c of Dr){let g=t.buildings.find(v=>v.osmId===c);if(g){let v=g.ring,E=g.base-.4,w=3.9,L=g.base+w,N=new W,X=new W,H=0;v.forEach((xt,ut)=>{let rt=v[(ut+1)%v.length];H+=xt[0]*rt[1]-rt[0]*xt[1]});for(let xt=0;xt<v.length;xt++){let ut=v[xt],rt=v[(xt+1)%v.length],Rt=Math.hypot(rt[0]-ut[0],rt[1]-ut[1]);N.quad([ut[0],E,ut[1]],[rt[0],E,rt[1]],[rt[0],L,rt[1]],[ut[0],L,ut[1]],"#f6f7f5",[[0,E/.6],[Rt/.6,E/.6],[Rt/.6,L/.6],[0,L/.6]]);let Ce=(H>0?1:-1)*(rt[1]-ut[1])/Rt*.03,It=(H>0?-1:1)*(rt[0]-ut[0])/Rt*.03;N.quad([ut[0]+Ce,E,ut[1]+It],[rt[0]+Ce,E,rt[1]+It],[rt[0]+Ce,g.base+1.1,rt[1]+It],[ut[0]+Ce,g.base+1.1,ut[1]+It],"#9aa2a6",[[0,0],[Rt/.6,0],[Rt/.6,1.5/.6],[0,1.5/.6]]);let ae=Ce*12,Ct=It*12;X.quad([ut[0]+ae,L,ut[1]+Ct],[rt[0]+ae,L,rt[1]+Ct],[rt[0]+ae,L+.45,rt[1]+Ct],[ut[0]+ae,L+.45,ut[1]+Ct],"#6f7a80")}let U=new W;for(let xt of Ks.triangulateShape(v.map(ut=>new fe(ut[0],ut[1])),[]))U.tri(...xt.map(ut=>[v[ut][0],L+.3,v[ut][1]]),"#b9bec0");let Q=v[g.front],q=v[(g.front+1)%v.length],k=Math.hypot(q[0]-Q[0],q[1]-Q[1]),j=(q[0]-Q[0])/k,K=(q[1]-Q[1])/k,lt=(H>0?1:-1)*K,mt=(H>0?-1:1)*j,Nt=document.createElement("canvas");Nt.width=1024,Nt.height=256;let dt=Nt.getContext("2d");dt.fillStyle="#1f5fae",dt.fillRect(0,0,1024,128),dt.fillStyle="#fff",dt.font='bold 84px "PingFang SC","Noto Sans SC",sans-serif',dt.textAlign="center",dt.textBaseline="middle",dt.fillText("\u516C\u5171\u5395\u6240  WC",512,68);let Xt=(xt,ut,rt)=>{dt.fillStyle=ut,dt.fillRect(xt,128,128,128),dt.fillStyle="#fff",dt.beginPath(),dt.arc(xt+64,158,14,0,7),dt.fill(),rt?(dt.beginPath(),dt.moveTo(xt+64,174),dt.lineTo(xt+92,224),dt.lineTo(xt+36,224),dt.fill(),dt.fillRect(xt+52,224,8,22),dt.fillRect(xt+68,224,8,22)):(dt.fillRect(xt+48,174,32,46),dt.fillRect(xt+50,220,11,28),dt.fillRect(xt+67,220,11,28))};Xt(0,"#1f5fae",!1),Xt(128,"#d0342c",!0),dt.font='bold 92px "PingFang SC",sans-serif',dt.fillStyle="#1f5fae",dt.fillText("\u7537",320,194),dt.fillStyle="#d0342c",dt.fillText("\u5973",448,194);let qt=new es(Nt);qt.colorSpace=On,qt.anisotropy=8;let Et=new W,F=(xt,ut,rt,Rt,Ce,It,ae,Ct)=>{let Vt=Q[0]+j*ut+lt*It,xe=Q[1]+K*ut+mt*It;xt.quad([Vt-j*Rt/2,rt,xe-K*Rt/2],[Vt+j*Rt/2,rt,xe+K*Rt/2],[Vt+j*Rt/2,rt+Ce,xe+K*Rt/2],[Vt-j*Rt/2,rt+Ce,xe-K*Rt/2],ae,Ct)},at=Math.min(k*.7,7.5);F(Et,k/2,g.base+2.75,at,at/8,.08,"#ffffff",[[0,.5],[1,.5],[1,1],[0,1]]);for(let[xt,ut]of[[0,.27],[1,.73]]){let rt=k*ut;F(X,rt,g.base,1.5,2.35,.06,"#2f3a40"),F(X,rt,g.base,1.7,.12,.07,"#e9ece9"),F(X,rt-.85,g.base,.12,2.47,.07,"#e9ece9"),F(X,rt+.85,g.base,.12,2.47,.07,"#e9ece9"),F(Et,rt+(xt?-1.35:1.35),g.base+1.45,.62,.62,.09,"#ffffff",[[xt*.125,0],[xt*.125+.125,0],[xt*.125+.125,.5],[xt*.125,.5]])}F(Et,k*.27,g.base+2.42,.5,.25,.09,"#ffffff",[[.25,.08],[.375,.08],[.375,.42],[.25,.42]]),F(Et,k*.73,g.base+2.42,.5,.25,.09,"#ffffff",[[.375,.08],[.5,.08],[.5,.42],[.375,.42]]);let vt=(()=>{let xt=document.createElement("canvas");xt.width=xt.height=64;let ut=xt.getContext("2d");ut.fillStyle="#fff",ut.fillRect(0,0,64,64),ut.fillStyle="#c9cfd2",ut.fillRect(0,0,64,3),ut.fillRect(0,0,3,64);let rt=new es(xt);return rt.wrapS=rt.wrapT=eo,rt.colorSpace=On,rt})(),it=new Tn;it.userData.placeId=rl(Object.keys(pn).find(xt=>pn[xt]===c)),Wt.add(it),ln.push(it),N.mesh(ct("#ffffff",{vertexColors:!0,map:vt,side:mn}),it),X.mesh(ct("#ffffff",{vertexColors:!0,side:mn}),it),U.mesh(ct("#ffffff",{vertexColors:!0,side:mn}),it),Et.mesh(new ls({map:qt,toneMapped:!1,side:mn,polygonOffset:!0,polygonOffsetFactor:-2}),it)}}{let v=hi(-1372,-25),E=new Tn;E.position.set(-1372,v,-25),E.rotation.y=Math.atan2(10,-37),E.userData.placeId=rl("\u864E\u5F62\u5C71\u8F66\u7AD9"),Wt.add(E),ln.push(E);let w=3,L=2.2,N=3.3,X=ct("#f6f4ee"),H=ct("#2a62c9"),U=ct("#33424a");Jt(E,0,-.6,0,w*2+.6,.6,L*2+.6,ct("#c9c3b3")),Jt(E,0,0,0,w*2,N,L*2,X),Jt(E,0,N,0,w*2+.8,.35,L*2+.8,ct("#d8dcdc")),Jt(E,0,N-.9,L+.03,w*2+.1,.75,.12,H),Jt(E,-.9,.95,L+.02,1.6,1.15,.08,ct("#7fa4b5")),Jt(E,-.9,.9,L+.2,1.9,.08,.4,U),Jt(E,1.25,0,L+.02,1,2.2,.08,U);let Q=document.createElement("canvas");Q.width=512,Q.height=96;let q=Q.getContext("2d");q.fillStyle="#2a62c9",q.fillRect(0,0,512,96),q.fillStyle="#fff",q.font='bold 64px "PingFang SC","Noto Sans SC",sans-serif',q.textAlign="center",q.textBaseline="middle",q.fillText("\u552E \u7968 \u5904",256,52);let k=new es(Q);k.colorSpace=On;let j=new Ze(new ts(w*2-.4,.62),new ls({map:k,toneMapped:!1}));j.position.set(0,N-.52,L+.1),E.add(j)}for(let c of Jn){let g=c.area>=600,v=c.osmId===609990009?"#D9A93A":c.roofColor;a1(c,{double:g,roofCol:z[v]||v,wallCol:gt[c.wallColor]||c.wallColor||"#f2b33a"})}{let c=t.buildings.find(g=>g.name==="\u4E07\u4F5B\u5854");if(c){let g=hs(...c.center,"\u4E07\u4F5B\u5854");g.position.y=c.base;for(let v=0;v<7;v++){let E=6.2-v*.51;we(g,0,v*4.3,0,E,3.5,I);let w=new io(E+1.4,1.4,8),L=new Ze(w,I);L.position.y=v*4.3+4,g.add(L)}we(g,0,30,0,.36,3,I)}}function l1(c,g=2){let v=c;for(let E=0;E<g&&v.length>2;E++){let w=[v[0]];for(let L=1;L<v.length;L++){let N=v[L-1],X=v[L];w.push([N[0]*.75+X[0]*.25,N[1]*.75+X[1]*.25],[N[0]*.25+X[0]*.75,N[1]*.25+X[1]*.75])}w.push(v.at(-1)),v=w}return v}function c1(c,g){let v=0,E=[];for(let H=1;H<c.length;H++){let U=Math.hypot(c[H][0]-c[H-1][0],c[H][1]-c[H-1][1]);E.push(U),v+=U}let w=Math.max(1,Math.round(v/g)),L=[c[0]],N=0,X=0;for(let H=1;H<w;H++){let U=v*H/w;for(;N<E.length-1&&X+E[N]<U;)X+=E[N],N++;let Q=E[N]?(U-X)/E[N]:0,q=c[N],k=c[N+1];L.push([q[0]+(k[0]-q[0])*Q,q[1]+(k[1]-q[1])*Q])}return L.push(c.at(-1)),L}let Nl=new Map,Ol=8,h1=(c,g)=>Math.floor(c/Ol)+","+Math.floor(g/Ol);function co(c,g,v,E=-1,w=!1){let L=null,N=v,X=Math.floor(c/Ol),H=Math.floor(g/Ol);for(let U=-1;U<=1;U++)for(let Q=-1;Q<=1;Q++)for(let q of Nl.get(X+U+","+(H+Q))||[]){if(q[7]===E)continue;let k=q[2]-q[0],j=q[3]-q[1],K=k*k+j*j||1,lt=ri(((c-q[0])*k+(g-q[1])*j)/K,0,1),mt=q[0]+k*lt,Nt=q[1]+j*lt,dt=Math.hypot(c-mt,g-Nt);dt<N&&(w||dt<q[6])&&(N=dt,L=[mt,Nt,q[4]+(q[5]-q[4])*lt,q[6],q[7]])}return L}let eu=0,kd=[],Hd=[],u1=(c,g)=>[(c+e/2)/e,1-(g+n/2)/n];function Vd(c,g,v,E,w=null,{lift:L=.15,step:N=3,smooth:X=!0,level:H=!0,shoulder:U=2,bridge:Q=!1}={}){let q=c1(X?l1(c):c,N).filter((F,at,vt)=>!at||Math.hypot(F[0]-vt[at-1][0],F[1]-vt[at-1][1])>.05);if(q.length<2)return q;let k=g/2,j=w?Math.min(.6,g*.2):0,K=q.length,lt=q.map(F=>hi(F[0],F[1]));if(Q){let F=ut=>co(q[ut][0],q[ut][1],8)?.[2]??lt[ut],at=F(0),vt=F(K-1),it=0,xt=[0];for(let ut=1;ut<K;ut++)xt.push(it+=Math.hypot(q[ut][0]-q[ut-1][0],q[ut][1]-q[ut-1][1]));lt=xt.map(ut=>at+(vt-at)*ut/(it||1))}else if(H){let F=Math.max(1,Math.round(8/N));lt=lt.map((it,xt)=>{let ut=0,rt=0;for(let Rt=Math.max(0,xt-F);Rt<=Math.min(K-1,xt+F);Rt++)ut+=lt[Rt],rt++;return ut/rt});let at=[0];for(let it=1;it<K;it++)at.push(at[it-1]+Math.hypot(q[it][0]-q[it-1][0],q[it][1]-q[it-1][1]));let vt=q.map((it,xt)=>{let ut=xt===0||xt===K-1,rt=ut?co(it[0],it[1],k+3,-1,!0):co(it[0],it[1],k+2);return rt&&(ut||rt[3]>=k+.2)?rt[2]:null});for(let it of Hd){let xt=-1,ut=k+1.5;for(let rt=0;rt<K;rt++){let Rt=Math.hypot(q[rt][0]-it[0],q[rt][1]-it[1]);Rt<ut&&(ut=Rt,xt=rt)}xt>=0&&vt[xt]==null&&(vt[xt]=it[2])}lt=lt.map((it,xt)=>{if(vt[xt]!=null)return vt[xt];let ut=null,rt=15;for(let It=0;It<K;It++)vt[It]!=null&&Math.abs(at[It]-at[xt])<rt&&(rt=Math.abs(at[It]-at[xt]),ut=vt[It]);if(ut==null)return it;let Rt=rt/15,Ce=Rt*Rt*(3-2*Rt);return ut+(it-ut)*Ce})}let mt=q.map((F,at)=>{let vt=q[Math.max(0,at-1)],it=q[Math.min(K-1,at+1)],xt=Math.hypot(it[0]-vt[0],it[1]-vt[1])||1;return[(it[0]-vt[0])/xt,(it[1]-vt[1])/xt]}),Nt=new Map,dt=F=>{if(!Nt.has(F)){let at,vt;Nt.set(F,q.map((it,xt)=>{let ut=it[0]-mt[xt][1]*F,rt=it[1]+mt[xt][0]*F;return xt&&(ut-at)*mt[xt][0]+(rt-vt)*mt[xt][1]<=0&&(ut=at,rt=vt),at=ut,vt=rt,[ut,rt]}))}return Nt.get(F)},Xt=(F,at,vt)=>{let[it,xt]=dt(at)[F];return[it,H?vt:hi(it,xt)+vt-lt[F],xt]},qt=F=>lt[F]+L,Et=F=>lt[F]+L-.04;for(let F=1;F<K;F++)j&&(v.edge.quad(Xt(F-1,-k,Et(F-1)),Xt(F,-k,Et(F)),Xt(F,-k+j,Et(F)),Xt(F-1,-k+j,Et(F-1)),w),v.edge.quad(Xt(F-1,k-j,Et(F-1)),Xt(F,k-j,Et(F)),Xt(F,k,Et(F)),Xt(F-1,k,Et(F-1)),w)),v.fill.quad(Xt(F-1,-k+j,qt(F-1)),Xt(F,-k+j,qt(F)),Xt(F,k-j,qt(F)),Xt(F-1,k-j,qt(F-1)),E);for(let[F,at]of[[0,-1],[K-1,1]]){let vt=q[F],it=Math.atan2(mt[F][1],mt[F][0]),xt=(ut,rt,Rt)=>[vt[0]+Math.cos(ut)*rt*at,Rt,vt[1]+Math.sin(ut)*rt*at];for(let ut=0;ut<8;ut++){let rt=it-Math.PI/2+Math.PI*ut/8,Rt=it-Math.PI/2+Math.PI*(ut+1)/8;v.fill.tri([vt[0],qt(F),vt[1]],xt(rt,k-j,qt(F)),xt(Rt,k-j,qt(F)),E),j&&v.edge.quad(xt(rt,k-j,Et(F)),xt(Rt,k-j,Et(F)),xt(Rt,k,Et(F)),xt(rt,k,Et(F)),w)}}if(Q)for(let F of[-1,1])for(let at=1;at<K;at++)v.edge.quad(Xt(at-1,F*k,Et(at-1)),Xt(at,F*k,Et(at)),Xt(at,F*k,Et(at)-1),Xt(at-1,F*k,Et(at-1)-1),"#cfc8b6");if(H&&v.skirt&&!Q){kd.push({s:q,h:lt,dir:mt,w:k,shoulder:U,lift:L,id:eu,L:v,off:dt}),Hd.push([q[0][0],q[0][1],lt[0]],[q[K-1][0],q[K-1][1],lt[K-1]]),un.lineCap=un.lineJoin="round",un.strokeStyle="#fff",un.lineWidth=(g+U*1.1)/e*Ne,un.beginPath(),q.forEach((F,at)=>{let vt=(F[0]+e/2)/e*Ne,it=(F[1]+n/2)/n*Ne;at?un.lineTo(vt,it):un.moveTo(vt,it)}),un.stroke();for(let F=1;F<K;F++){let at=[q[F-1][0],q[F-1][1],q[F][0],q[F][1],lt[F-1],lt[F],k,eu],vt=new Set;for(let it of[0,.25,.5,.75,1])vt.add(h1(q[F-1][0]+(q[F][0]-q[F-1][0])*it,q[F-1][1]+(q[F][1]-q[F-1][1])*it));for(let it of vt)Nl.has(it)||Nl.set(it,[]),Nl.get(it).push(at)}}return eu++,q}let Ho={fill:"#62676b",edge:"#d6d1c4"},Gd={primary:{w:6.5,...Ho},tertiary:{w:4.6,...Ho},residential:{w:4,...Ho},unclassified:{w:4,...Ho},service:{w:3.4,...Ho},bus_stop:{w:3,...Ho},footway:{w:2.2,fill:"#d9d4c7",edge:"#9c9483"},path:{w:1.9,fill:"#e2bf84",edge:"#a27a45"},steps:{w:2.4,fill:"#cfc9bb",edge:"#8f8776"},alley:{w:1.2,fill:"#d3cec1",edge:"#8f887a"}},nu={primary:6,tertiary:5,residential:4,unclassified:4,service:3,bus_stop:3,footway:2,steps:2,alley:1,path:1},Wd=()=>({edge:new W,fill:new W,skirt:new W}),Fl=Wd(),Bl=Wd(),Xd=new W,iu={edge:new W,fill:new W,skirt:null},f1=c=>[c.pts[0],c.pts.at(-1)].filter(g=>t.roads.some(v=>v!==c&&v.pts.some((E,w)=>w&&w<v.pts.length-1&&Math.hypot(E[0]-g[0],E[1]-g[1])<6||w&&(()=>{let L=v.pts[w-1],N=E[0]-L[0],X=E[1]-L[1],H=N*N+X*X||1,U=ri(((g[0]-L[0])*N+(g[1]-L[1])*X)/H,.05,.95);return Math.hypot(g[0]-L[0]-N*U,g[1]-L[1]-X*U)<2})()))).length;for(let c of t.roads)c._ends=f1(c);for(let c of[...t.roads].sort((g,v)=>!!g.bridge-!!v.bridge||(nu[v.kind]||3)-(nu[g.kind]||3)||g._ends-v._ends)){if(c.model==="stair")continue;let g=Gd[c.kind]||Gd.service,v=["steps","path","footway","alley"].includes(c.kind),E=Math.max(c.width,g.w),w=nu[c.kind]||3,L=Vd(c.pts,E,v?Bl:Fl,g.fill,g.edge,{lift:.14+w*.012+(c.drape?.12:0),step:c.drape?1:v?4:5,bridge:!!c.bridge,smooth:!c.bridge,level:!c.drape,shoulder:v?1.4:2.2});if(c.kind==="primary"||c.kind==="tertiary"){let N=L.map(X=>co(X[0],X[1],1)?.[2]??hi(X[0],X[1]));for(let X=0;X+1<L.length;X+=3){let H=(N[X]+N[X+1])/2+.14+w*.012+.03;Xd.quad(...[[L[X],-.11],[L[X+1],-.11],[L[X+1],.11],[L[X],.11]].map(([U,Q])=>{let q=[L[X+1][0]-L[X][0],L[X+1][1]-L[X][1]],k=Math.hypot(...q)||1;return[U[0]-q[1]/k*Q,H,U[1]+q[0]/k*Q]}),"#ffffff")}}if(c.kind==="steps"){let N=0;for(let X=1;X<L.length;X++){let H=L[X-1],U=L[X],Q=Math.hypot(U[0]-H[0],U[1]-H[1]),q=-(U[1]-H[1])/Q,k=(U[0]-H[0])/Q;for(let j=(.7-N%.7)/Q;j<1;j+=.7/Q){let K=H[0]+(U[0]-H[0])*j,lt=H[1]+(U[1]-H[1])*j,mt=E*.4,Nt=(co(K,lt,1)?.[2]??hi(K,lt))+.2+w*.012;rn(_e,[[K+q*mt,Nt,lt+k*mt],[K-q*mt,Nt,lt-k*mt]],"#9c8a6c")}N+=Q}}if(c.bridge)for(let N of[-1,1]){let X=c.pts.map((H,U)=>{let Q=c.pts[Math.min(U+1,c.pts.length-1)]||H,q=c.pts[Math.max(0,U-1)],k=Q[0]-q[0],j=Q[1]-q[1],K=Math.hypot(k,j)||1,lt=H[0]-j/K*E/2*N,mt=H[1]+k/K*E/2*N;return[lt,(co(H[0],H[1],E)?.[2]??_(...H))+1.1,mt]});rn(At,X,"#ceccc0")}}for(let c of kd){let{s:g,h:v,dir:E,w,shoulder:L,lift:N,id:X,L:H,off:U}=c,Q=g.length,q=(K,lt,mt)=>{let[Nt,dt]=U(lt)[K];return[Nt,mt??hi(Nt,dt),dt]},k=K=>{let lt=co(K[0],K[2],12,X);return lt&&(K[1]=Math.min(K[1],lt[2]-.15)),K},j=(K,lt,mt,Nt)=>H.skirt.quad(...[K,lt,mt,Nt].map(k),"#ffffff",[K,lt,mt,Nt].map(dt=>u1(dt[0],dt[2])));for(let K of[-1,1])for(let lt=1;lt<Q;lt++)j(q(lt-1,K*w,v[lt-1]+N-.06),q(lt,K*w,v[lt]+N-.06),q(lt,K*(w+L)),q(lt-1,K*(w+L)));for(let[K,lt]of[[0,-1],[Q-1,1]]){let mt=g[K],Nt=E[K],dt=Math.atan2(Nt[1],Nt[0]),Xt=v[K]+N-.06;for(let qt=0;qt<8;qt++){let Et=dt-Math.PI/2+Math.PI*qt/8,F=dt-Math.PI/2+Math.PI*(qt+1)/8,at=it=>[mt[0]+Math.cos(it)*w*lt,Xt,mt[1]+Math.sin(it)*w*lt],vt=it=>{let xt=mt[0]+Math.cos(it)*(w+L)*lt,ut=mt[1]+Math.sin(it)*(w+L)*lt;return[xt,hi(xt,ut),ut]};j(at(Et),at(F),vt(F),vt(Et))}}}gn.needsUpdate=!0;for(let c of t.water)Vd(c.pts,c.kind==="river"?5:1.8,iu,"#5fb4dc",c.kind==="river"?"#3f8fbd":null,{lift:.1,step:5,level:!1});let ho=c=>new ls({vertexColors:!0,side:mn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:c}),qd=new ls({map:Pn,color:"#d9d9d9",side:mn});Fl.skirt.mesh(qd,St),Bl.skirt.mesh(qd,_e),Fl.edge.mesh(ho(-2),St),Bl.edge.mesh(ho(-2),_e),iu.edge.mesh(ho(-2),St),iu.fill.mesh(ho(-4),St),Bl.fill.mesh(ho(-4),_e),Fl.fill.mesh(ho(-6),St),Xd.mesh(ho(-8),St);for(let c of t.areas.filter(g=>g.kind==="water")){let g=new W;for(let v of c.triangles)g.tri(...v.map(E=>[E[0],_(...E)+.3,E[1]]),"#6b9290");g.mesh(ct("#ffffff",{vertexColors:!0,roughness:.25,side:mn}),St)}Zt("#load-text").textContent="\u94FA\u8BBE\u5C71\u6797\u3001\u7F06\u8F66\u4E0E\u5730\u70B9\u6807\u8BB0",await new Promise(requestAnimationFrame);let d1=t.places.filter(c=>["\u4E0A\u95F5\u56ED","\u4E2D\u95F5\u56ED","\u4E0B\u95F5\u56ED","\u95F5\u56ED"].includes(c.n)).map(c=>[c.x,c.z]);function p1(c,g,v,E){if(v<420||v>1e3||E>1.1)return 0;let w=1e9;for(let[L,N]of d1)w=Math.min(w,Math.hypot(c-L,g-N));return w<900?.55:v<760&&w<2600?.12:0}let su=[],zl=[],ir=Li(892),Yd=nr?3600:16e3;for(let c=0;c<Yd*8&&zl.length<Yd;c++){let g=(ir()-.5)*e*.998,v=(ir()-.5)*n*.998,E=_(g,v),w=f(E);if(He(g,v)||w<100||w>1310)continue;let L=Math.hypot(_(g+10,v)-_(g-10,v),_(g,v+10)-_(g,v-10))/20/l;if(L>1.7&&ir()<.84)continue;let N=nt(g,v,w);if(ir()>.06+.94*N*N)continue;let X=(6.5+ir()*6.7)*(N>.6?1.15:.9),H=p1(g,v,w,L);if(H&&ir()<H){su.push({x:g,z:v,h:E,s:9+ir()*4,r:ir()});continue}zl.push({x:g,z:v,h:E,s:X,r:ir(),pine:ir()<.18+(w>800?.25:0)})}let uo=3,$d=(c,g)=>Math.min(uo-1,Math.max(0,Math.floor((c+e/2)/e*uo)))*uo+Math.min(uo-1,Math.max(0,Math.floor((g+n/2)/n*uo)));function za(){let c=new vh(1,0);c.deleteAttribute("normal"),c.deleteAttribute("uv");let g=Ig(c);return g.setAttribute("normal",g.getAttribute("position").clone()),g}let kl=ke(Ir[di].hiShapes),m1=ct("#686854"),g1=ct("#ffffff"),x1=ct("#ffffff"),y1=ct("#ffffff",{roughness:.85}),ru=nr?1:4,Zd=nr?1.35:1,ka=[],ou=[...Array(uo*uo)].map(()=>({list:[],bamboo:[]}));for(let c of zl)ou[$d(c.x,c.z)].list.push(c);for(let c of su)ou[$d(c.x,c.z)].bamboo.push(c);let Ui=new xi,Vo=new fn,Hl=(c,g,v,E)=>{if(!v)return null;let w=new Pr(c,g,v);return w.receiveShadow=E,oe.add(w),w};for(let c of ou){let g=c.list,v=[0],E=[0];for(let k of g)v.push(v.at(-1)+(k.pine?0:1)),E.push(E.at(-1)+(k.pine?1:0));let w=Hl(kl.trunk,m1,g.length,!1),L=Hl(kl.leaf,g1,v.at(-1),!0),N=Hl(kl.pine,x1,E.at(-1)*2,!0),X=Hl(kl.bamboo,y1,c.bamboo.length*ru,!0),H=0,U=0,Q=0,q=0;for(let k of g){Ui.position.set(k.x,k.h+k.s*.35,k.z),Ui.rotation.set(0,k.r*6.28,0),Ui.scale.set(1,k.s*.7,1),Ui.updateMatrix(),w.setMatrixAt(H++,Ui.matrix);for(let j=0;j<2;j++)k.pine?(Ui.position.set(k.x,k.h+k.s*(.68+j*.36),k.z),Ui.scale.set(k.s*(.5-j*.12),k.s*.91,k.s*(.5-j*.12)),Vo.set(k.r>.5?"#2e7a52":"#3d8c5a"),Ui.updateMatrix(),N.setMatrixAt(Q,Ui.matrix),N.setColorAt(Q++,Vo)):j||(Ui.position.set(k.x,k.h+k.s*.72,k.z),Ui.scale.set(k.s*.74,k.s*.5,k.s*.72),Vo.set(k.r<.05?"#f0b23e":k.r>.965?"#e86a3f":["#5aa646","#78bb4e","#3f8f45","#93c95a"][Math.floor(k.r*4)]),Ui.updateMatrix(),L.setMatrixAt(U,Ui.matrix),L.setColorAt(U++,Vo))}for(let k of c.bamboo)for(let j=0;j<ru;j++){let K=k.r*6.28+j*1.9,lt=j?2.2+(k.r*97+j*13)%1*1.8:0;Ui.position.set(k.x+Math.cos(K)*lt,k.h+k.s*(.6-.05*j),k.z+Math.sin(K)*lt),Ui.rotation.set(Math.sin(K)*.22,0,Math.cos(K)*.22),Ui.scale.set((2.1+.4*(j*7%3))*Zd,k.s*.46*(1-.06*j),(2.1+.4*(j*5%3))*Zd),Ui.updateMatrix(),X.setMatrixAt(q,Ui.matrix),Vo.set(["#8cc25a","#99ca62","#7fb852","#a6d16c"][(j+Math.floor(k.r*4))%4]),X.setColorAt(q++,Vo)}for(let k of[w,L,N,X])k&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),k.computeBoundingSphere());ka.push({trunk:w,crown:L,cone:N,bam:X,n:g.length,leafPre:v,pinePre:E,nb:c.bamboo.length})}function _1(c){for(let g of ka){let v=Math.round(c*g.n);g.trunk&&(g.trunk.count=v),g.crown&&(g.crown.count=g.leafPre[v]),g.cone&&(g.cone.count=2*g.pinePre[v]),g.bam&&(g.bam.count=Math.round(c*g.nb)*ru)}}let Jd=null;function jd(){let c=Ir[di],g=Jd??(c.forest>0&&!xr);oe.visible=g,Zt("#layer-trees").checked=g,g&&_1(c.forest||1)}function v1(c){let g=ke(c);for(let v of ka)v.trunk&&(v.trunk.geometry=g.trunk),v.crown&&(v.crown.geometry=g.leaf),v.cone&&(v.cone.geometry=g.pine),v.bam&&(v.bam.geometry=g.bamboo);Kt&&(Kt.geometry=g.lantern)}function Kd(){let c=Ir[di];A.setCeiling(x(),!0),D(!1),st=!0,zt.traverse(v=>{v.isMesh&&v.material&&!Array.isArray(v.material)&&(v.material=Se(v.material,c.pbr))}),document.documentElement.classList.toggle("lite",!c.blur),v1(c.hiShapes),jd();for(let v of ka)v.bam&&(v.bam.visible=c.bamboo&&!xr);tp=xr?12:c.labelCap;let g=T();d.shadowMap.enabled!==g&&(d.shadowMap.enabled=Re.castShadow=g,zt.traverse(v=>{if(v.material)for(let E of[].concat(v.material))E.needsUpdate=!0}))}let au=[];for(let c of t.cables){let g=c.pts[0],v=c.pts.at(-1),E=Math.hypot(v[0]-g[0],v[1]-g[1]),w=[];for(let H=0;H<=90;H++){let U=H/90,Q=g[0]+(v[0]-g[0])*U,q=g[1]+(v[1]-g[1])*U,k=Math.max(_(Q,q)+13,_(...g)*(1-U)+_(...v)*U+23-Math.sin(U*Math.PI)*E*.017);w.push(new G(Q,k,q))}let L=new Po(w),N=-(v[1]-g[1])/E*2,X=(v[0]-g[0])/E*2;for(let H of[-1,1])rn(At,w.map(U=>[U.x+N*H,U.y,U.z+X*H]),"#3e514c");for(let H of[.2,.43,.67,.84]){let U=L.getPoint(H),Q=_(U.x,U.z);we(At,U.x,Q,U.z,.6,U.y-Q,be),Jt(At,U.x,U.y-1,U.z,10,.65,1.2,be)}for(let H=0;H<6;H++){let U=new Tn;Jt(U,0,0,0,3.6,2.6,2.4,_t),Jt(U,0,1,0,3.7,1,2.45,de),Jt(U,0,2.8,0,.2,3,.2,O),At.add(U),au.push({g:U,curve:L,phase:H/6,kind:"cable"})}}for(let c of t.funicular){let g=[];for(let L=1;L<c.pts.length;L++){let N=c.pts[L-1],X=c.pts[L],H=Math.ceil(Math.hypot(X[0]-N[0],X[1]-N[1])/3);for(let U=0;U<H;U++){let Q=U/H,q=N[0]+(X[0]-N[0])*Q,k=N[1]+(X[1]-N[1])*Q;g.push(new G(q,_(q,k)+.8,k))}}let v=c.pts.at(-1);g.push(new G(v[0],_(...v)+.8,v[1]));let E=new Po(g);for(let L of[-1,1])rn(At,g.map(N=>[N.x,N.y,N.z+L*.8]),"#dad8c3");let w=new Tn;Jt(w,0,0,0,7,2.5,2.4,ct("#eee8d8")),Jt(w,0,.8,0,6.8,1.2,2.45,de),Jt(w,0,2.3,0,7,.45,2.6,_t),At.add(w),au.push({g:w,curve:E,phase:.4,kind:"funicular"})}{let c=[[/厕|洗手亭/,"wc"],[/停车场/,"park"],[/索道|缆车/,"cable"],[/加油站/,"fuel"],[/充电站/,"charge"],[/车站|客运站/,"bus"],[/售票|检票/,"ticket"],[/游客服务/,"info"],[/卫生院|医院/,"hospital"],[/药房|药堂/,"pharmacy"],[/派出所|公安|警/,"police"],[/小学|幼儿园|学校/,"school"],[/邮政|邮局/,"post"],[/银行/,"bank"]],g={wc:["#2f7fd0","WC"],park:["#2a62c9","P"],cable:["#7a52c2","\u7F06"],fuel:["#d9432f","\u6CB9"],charge:["#13a07a","\u7535"],bus:["#1d9a5b","bus"],ticket:["#e08a1e","\u7968"],info:["#2b8fd6","i"],hospital:["#ffffff","+r"],pharmacy:["#ffffff","+g"],police:["#1f4fa3","\u8B66"],school:["#e5a72e","\u5B66"],post:["#1a8a4a","\u90AE"],bank:["#c0392b","\xA5"]},v=Object.keys(g),E=document.createElement("canvas");E.width=E.height=512;let w=E.getContext("2d");v.forEach((K,lt)=>{let[mt,Nt]=g[K],dt=lt%4*128,Xt=Math.floor(lt/4)*128;w.fillStyle=mt,w.fillRect(dt,Xt,128,128),w.strokeStyle="rgba(0,0,0,.18)",w.lineWidth=6,w.strokeRect(dt+3,Xt+3,122,122),w.fillStyle="#fff",w.textAlign="center",w.textBaseline="middle",Nt==="+r"||Nt==="+g"?(w.fillStyle=Nt==="+r"?"#d8312a":"#1f9a52",w.fillRect(dt+50,Xt+22,28,84),w.fillRect(dt+22,Xt+50,84,28)):Nt==="bus"?(w.beginPath(),w.roundRect(dt+22,Xt+26,84,66,10),w.fill(),w.fillStyle=mt,w.fillRect(dt+30,Xt+36,68,24),w.fillStyle="#fff",w.beginPath(),w.arc(dt+42,Xt+98,10,0,7),w.arc(dt+86,Xt+98,10,0,7),w.fill()):(w.font=`bold ${Nt.length>1&&/^[A-Z]/.test(Nt)?64:Nt==="i"?92:76}px "PingFang SC","Noto Sans SC",sans-serif`,w.fillText(Nt,dt+64,Xt+68))});let L=new es(E);L.colorSpace=On,L.anisotropy=8;let N=new W,X=new W,H=new W,U=(K,lt,mt)=>{let Nt=!1;for(let dt=0,Xt=mt.length-1;dt<mt.length;Xt=dt++){let qt=mt[dt],Et=mt[Xt];qt[1]>lt!=Et[1]>lt&&K<(Et[0]-qt[0])*(lt-qt[1])/(Et[1]-qt[1])+qt[0]&&(Nt=!Nt)}return Nt},Q=(K,lt)=>{let mt=null,Nt=40;for(let dt of t.roads)if(!["footway","path","steps"].includes(dt.kind))for(let Xt=1;Xt<dt.pts.length;Xt++){let qt=dt.pts[Xt-1],Et=dt.pts[Xt],F=Et[0]-qt[0],at=Et[1]-qt[1],vt=F*F+at*at||1,it=ri(((K-qt[0])*F+(lt-qt[1])*at)/vt,0,1),xt=qt[0]+F*it,ut=qt[1]+at*it,rt=Math.hypot(K-xt,lt-ut);rt<Nt&&(Nt=rt,mt={x:xt,z:ut,ux:F/Math.sqrt(vt),uz:at/Math.sqrt(vt)})}return mt},q=(K,lt,mt,Nt,dt,Xt,qt,Et)=>{let F=[[lt,Nt,Xt],[mt,Nt,Xt],[mt,Nt,qt],[lt,Nt,qt],[lt,dt,Xt],[mt,dt,Xt],[mt,dt,qt],[lt,dt,qt]];for(let at of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])K.quad(F[at[0]],F[at[1]],F[at[2]],F[at[3]],Et)},k=(K,lt,mt,Nt,dt,Xt,qt,Et,F,at)=>{let vt=-dt,it=Nt,xt=(rt,Rt,Ce)=>[lt+Nt*rt+vt*Rt,Ce,mt+dt*rt+it*Rt],ut=[xt(-Xt,-qt,Et),xt(Xt,-qt,Et),xt(Xt,qt,Et),xt(-Xt,qt,Et),xt(-Xt,-qt,F),xt(Xt,-qt,F),xt(Xt,qt,F),xt(-Xt,qt,F)];for(let rt of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])K.quad(ut[rt[0]],ut[rt[1]],ut[rt[2]],ut[rt[3]],at)};for(let K of t.places){if(K.category!=="service"&&K.category!=="transport")continue;let lt=c.find(([Ct])=>Ct.test(K.n))?.[1];if(!lt||/公司|营业厅/.test(K.n)||pn[K.n])continue;let mt=v.indexOf(lt),Nt=mt%4/4,dt=1-Math.floor(mt/4)/4,Xt=[[Nt+.004,dt-.246],[Nt+.246,dt-.246],[Nt+.246,dt-.004],[Nt+.004,dt-.004]],qt=t.buildings.find(Ct=>Math.abs(Ct.rectCenter[0]-K.x)<40&&Math.abs(Ct.rectCenter[1]-K.z)<40&&U(K.x,K.z,Ct.ring)),Et=hi(K.x,K.z),F=qt?Dr.has(qt.osmId)?qt.base+4.2:qt.base+qt.wallHeight+(qt.roofRise||0):Et,at=5.5,vt=F+(qt?1.5:7),it=at/2;q(X,K.x-.18,K.x+.18,qt?F-.5:Et,vt,K.z-.18,K.z+.18,"#5b6066");let xt=K.x-it,ut=K.x+it,rt=K.z-it,Rt=K.z+it,Ce=vt,It=vt+at;N.quad([xt,Ce,Rt],[ut,Ce,Rt],[ut,It,Rt],[xt,It,Rt],"#ffffff",Xt),N.quad([ut,Ce,rt],[xt,Ce,rt],[xt,It,rt],[ut,It,rt],"#ffffff",Xt),N.quad([ut,Ce,Rt],[ut,Ce,rt],[ut,It,rt],[ut,It,Rt],"#ffffff",Xt),N.quad([xt,Ce,rt],[xt,Ce,Rt],[xt,It,Rt],[xt,It,rt],"#ffffff",Xt);let ae=[[Nt+.12,dt-.12],[Nt+.13,dt-.12],[Nt+.13,dt-.13],[Nt+.12,dt-.13]];if(N.quad([xt,It,Rt],[ut,It,Rt],[ut,It,rt],[xt,It,rt],"#ffffff",ae),lt==="bus"&&K.n!=="\u4E09\u89D2\u6D32\u8F66\u7AD9"){let Ct=Q(K.x,K.z);if(Ct){let Vt=Ct.x,xe=Ct.z,ve=hi(Vt,xe)+.45;k(H,Vt,xe,Ct.ux,Ct.uz,4.6,1.25,ve,ve+2.9,"#2fae6a"),k(H,Vt,xe,Ct.ux,Ct.uz,4.62,1.27,ve+1.55,ve+2.45,"#2b3a40"),k(H,Vt,xe,Ct.ux,Ct.uz,4.5,1.2,ve+2.9,ve+3.1,"#f4f1e8");for(let J of[-2.9,2.9])for(let wt of[-1,1]){let Tt=Vt+Ct.ux*J-Ct.uz*1.2*wt,Ot=xe+Ct.uz*J+Ct.ux*1.2*wt;k(H,Tt,Ot,Ct.ux,Ct.uz,.5,.18,ve-.45,ve+.5,"#2a2a2a")}}}if(lt==="fuel"){let Ct=Et+5.2;q(H,K.x-6,K.x+6,Ct,Ct+.8,K.z-4.5,K.z+4.5,"#f4f1e8"),q(H,K.x-6.05,K.x+6.05,Ct+.15,Ct+.55,K.z-4.55,K.z+4.55,"#d9432f");for(let[Vt,xe]of[[-5,-3.5],[5,-3.5],[-5,3.5],[5,3.5]])q(H,K.x+Vt-.2,K.x+Vt+.2,Et,Ct,K.z+xe-.2,K.z+xe+.2,"#e8e4da");for(let Vt of[-2.2,2.2])q(H,K.x+Vt-.5,K.x+Vt+.5,Et,Et+1.9,K.z-.35,K.z+.35,"#d9432f")}}let j=new Tn;At.add(j),Vn.push(N.mesh(new ls({map:L,toneMapped:!1}),j),X.mesh(ct("#ffffff",{vertexColors:!0}),j)),H.p.length&&H.mesh(ct("#ffffff",{vertexColors:!0,side:mn}),j)}for(let[c,g]of Qe){let v=new An;v.setAttribute("position",new Ke(g.p,3)),v.setAttribute("color",new Ke(g.c,3)),c.add(new Co(v,new no({vertexColors:!0})))}if(y){let c=Yg(y,ct);Wt.add(c),ln.push(c),Vs.set(p.n,y.floor+7.5)}for(let c of t.siteModels||[])if(c.kind==="basketball-half-court"){let g=$g(c,hi,ct);Wt.add(g),ln.push(g)}{let c=new Map,g=w=>[w.type,w.color?.getHexString(),w.emissive?.getHexString(),w.emissiveIntensity,w.roughness,w.metalness,w.opacity,w.transparent,w.side,w.map?.uuid,w.emissiveMap?.uuid,w.vertexColors,w.flatShading,w.depthWrite,w.depthTest,w.alphaTest,w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits,w.fog,w.toneMapped].join("/"),v=w=>{let L=g(w);return c.has(L)||c.set(L,w),c.get(L)},E=w=>{for(let N of[...w.children])!N.isMesh&&N.children.length&&E(N);let L=new Map;for(let N of w.children){if(!N.isMesh||N.isInstancedMesh||N.isSkinnedMesh||Array.isArray(N.material)||N.children.length||!N.visible||Object.keys(N.geometry.morphAttributes).length)continue;N.material=v(N.material);let X=N.geometry,H=g(N.material)+"|"+Object.keys(X.attributes).sort().join()+"|"+!!X.index+"|"+N.castShadow+N.receiveShadow+"|"+N.renderOrder;L.has(H)||L.set(H,[]),L.get(H).push(N)}for(let N of L.values()){if(N.length<2)continue;let X=ro(N.map(U=>(U.matrixAutoUpdate&&U.updateMatrix(),U.geometry.clone().applyMatrix4(U.matrix))));if(!X)continue;let H=new Ze(X,N[0].material);H.castShadow=N[0].castShadow,H.receiveShadow=N[0].receiveShadow,H.renderOrder=N[0].renderOrder;for(let U of N)w.remove(U);w.add(H)}};for(let w of Wt.children)w.isGroup&&E(w)}for(let c of ln)hn.push(c);let lu=[];if(d.capabilities.isWebGL2||d.extensions.has("OES_element_index_uint")){let c=[Bn,...Wt.children.filter(g=>g.isMesh&&!g.isInstancedMesh&&!g.material.transparent&&!g.children.length&&g.geometry.attributes.position.count>3e3)];for(let g of c){let v=Zg(g);v&&lu.push(v)}}St.traverse(c=>{c.isMesh&&(c.updateMatrix(),c.matrixAutoUpdate=!1)});let sr=t.places.map(c=>({...c})),Qd=new Map(sr.map(c=>[c.n,c])),M1=new Map(sr.map(c=>[c.placeId,c])),cu=c=>c.quality?.startsWith("legacy")||["overture","unverified_listing","derived_area","owner_reported"].includes(c.quality),$i=null,Vl="all",Go="",b1=0,Gl=0,tp=null,S1={temple:"\u5BFA",hotel:"\u5BBF",transport:"\u884C",nature:"\u5C71",sight:"\u666F",village:"\u6751",service:"\u516C"},E1={temple:["temple"],sight:["sight","nature","village"],service:["service","transport"]},ep=tm(sr),yr=sr.find(c=>c.featured),w1=c=>c.quality==="owner_reported"?sm:c.featured?"\u4E1A\u4E3B\u63D0\u4F9B\u5B9E\u62CD \xB7 \u4F4D\u7F6E\u6309\u95E8\u724C\u4F30\u8BA1":c.qualityLabel||{converted_listing:"\u643A\u7A0B\u516C\u5F00\u5750\u6807 \xB7 \u5DF2\u6362\u7B97",mapped:"OpenStreetMap \u5730\u56FE\u8BB0\u5F55",multi_source:"\u591A\u4E2A\u5E73\u53F0\u5750\u6807\u76F8\u4E92\u5370\u8BC1",platform_listing:"\u516C\u5F00\u5E73\u53F0\u5750\u6807 \xB7 \u5355\u4E00\u6765\u6E90",unverified_listing:"\u5355\u4E00\u5E73\u53F0\u6536\u5F55 \xB7 \u4F4D\u7F6E\u4E0E\u8425\u4E1A\u72B6\u6001\u5F85\u6838",derived_area:"\u7531\u95E8\u724C\u5730\u5740\u8303\u56F4\u63A8\u7B97",overture:"\u516C\u5F00\u5730\u56FE\u8BB0\u5F55 \xB7 \u5F85\u590D\u6838",legacy_osm:"\u65E7\u7248\u5730\u56FE\u70B9 \xB7 \u5F85\u590D\u6838",user_confirmed:"\u7528\u6237\u5B9E\u5730\u786E\u8BA4"}[c.quality]||"\u65E7\u7248\u4F30\u8BA1\u4F4D\u7F6E \xB7 \u5F85\u6838",Wl=new Map;for(let c of t.buildings){let g=Math.floor(c.center[0]/60)+","+Math.floor(c.center[1]/60);Wl.has(g)||Wl.set(g,[]),Wl.get(g).push(c)}function T1(c,g=20){let v=null,E=g,w=Math.floor(c.x/60),L=Math.floor(c.z/60);for(let N=-1;N<=1;N++)for(let X=-1;X<=1;X++)for(let H of Wl.get(w+N+","+(L+X))||[]){let U=Math.hypot(c.x-H.center[0],c.z-H.center[1]);U<E&&(v=H,E=U)}return v}let np=new Map(t.buildings.map(c=>[c.id,c])),A1='<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.2H9.6V20H5a1 1 0 0 1-1-1z"/></svg>',R1={featured:[14.85,9.5,48,39],area:[16.5,11.5,4,15],major:[14.04,8.8,34,34],small:[10.71,6.6,24,27],road:[10.2,6.2,18,20],plain:[12.24,7.5,29,31]};function C1(c,g){let[v,E,w,L]=R1[["featured","area","major","small","road"].find(X=>c.includes(X))||"plain"],N=w;for(let X of g)N+=X.codePointAt(0)>=11904?v:E;return[Math.ceil(N),L]}function hu(c,g,v,E){let w=Te("div","maplabel pin "+g);c.placeId&&(w.dataset.placeId=c.placeId),c.stem=g.includes("featured")?9:g.includes("area")||g.includes("road")?0:7;let L=Te("button","");if(L.type="button",L.tabIndex=-1,c.featured){let X=Te("span","lb-icon");X.innerHTML=A1,L.append(X)}L.append(v),E&&(L.onclick=E),w.append(L,Te("i"));let N=new Fo(w);return N.center.set(.5,1),c.label=N,c.el=w,[c.labelWidth,c.labelHeight]=C1(g,v),N}for(let c of sr){if(!Number.isFinite(c.x)||!Number.isFinite(c.z)||!(c.searchable||c.featured))continue;let g=(c.featured?"featured ":"")+"c-"+c.category+(c.p===1&&!c.featured?" major":"")+(cu(c)?" estimated":"")+(c.category==="village"?" area":""),v=hu(c,g,c.displayName||c.shortName||c.n,()=>$o(c,!1));c.tier=c.featured||c.p===1?2:c.category==="temple"&&c.story?1:0;let E=c.n==="\u767E\u5C81\u5BAB"?t.buildings.find(L=>L.osmId===541482372):pn[c.n]?t.buildings.find(L=>L.osmId===pn[c.n]):null,w=E||c.buildingId&&np.get(c.buildingId)||T1(c,c.featured?12:35);c.top=Vs.get(c.n)??(Dr.has(E?.osmId)?E.base+4.4:c.category==="village"?_(c.x,c.z)+40:w?w.base+w.wallHeight+w.roofRise:_(c.x,c.z)+(c.category==="temple"?22:c.featured?9:11)),v.position.set(E?E.center[0]:c.x,c.top+5,E?E.center[1]:c.z),c.nearest=w,c.limit=c.featured||c.p===1?1/0:c.category==="village"?2600:c.category==="temple"||c.p<=2?3600:1900}let Xl=[];for(let c of sr)for(let g of c.halls||[]){let v={n:g.n,x:g.x,z:g.z,p:5,parent:c,limit:300,hall:!0};hu(v,"small hall",g.n,()=>$o(c,!1)),v.top=_(g.x,g.z)+9,v.label.position.set(g.x,v.top+4,g.z),Xl.push(v)}{let c=new Map;for(let g of t.roads){if(!g.name||g.pts.length<2)continue;let v=0;for(let E=1;E<g.pts.length;E++)v+=Math.hypot(g.pts[E][0]-g.pts[E-1][0],g.pts[E][1]-g.pts[E-1][1]);(!c.has(g.name)||c.get(g.name).len<v)&&c.set(g.name,{r:g,len:v})}for(let[g,{r:v}]of c){let E=v.pts[Math.floor(v.pts.length/2)],w={n:g,x:E[0],z:E[1],p:4,limit:2200,road:!0};hu(w,"road",g.replace(/\s*\(.*\)$/,""),null),w.top=_(E[0],E[1]),w.label.position.set(E[0],w.top+3,E[1]),Xl.push(w)}}let P1=sr.concat(Xl).filter(c=>c.label);function rr(c,g,v=900,E=145,w=57){let L=new G(c,_(c,g)*St.scale.y,g),N=E*Math.PI/180,X=w*Math.PI/180;return{target:L,pos:L.clone().add(new G(-Math.sin(N)*v*Math.sin(X),v*Math.cos(X),Math.cos(N)*v*Math.sin(X)))}}let oi=null,Wo=!1,ip=[],Mi=_g(kt,ge,{reducedMotion:Ul}),sp=vg(kt,ge,{width:e,depth:n,cellSize:Math.min(e,n)/(s-1),heightAt:(c,g)=>_(c,g)*St.scale.y,isCut:cs,automatic:()=>Mi.active||!!oi?.previewing}),Xo=Te("div","my-location");Xo.append(Te("span","","\u6211\u7684\u4F4D\u7F6E"),Te("i"));let Nr=new Fo(Xo);Nr.center.set(.5,1),Nr.renderOrder=10,Nr.visible=!1,zt.add(Nr);let qo=Zt("#locate"),L1=Zt("#location-status"),uu=null,ql=!1,or=null,rp="",fu=new Set,du={off:"\u5B9A\u4F4D\u5DF2\u5173\u95ED",waiting:"\u6B63\u5728\u83B7\u53D6\u4F4D\u7F6E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u6309\u94AE\u53EF\u5173\u95ED",inside:"\u5B9A\u4F4D\u5DF2\u5F00\u542F",outside:"\u60A8\u5DF2\u8D85\u51FA\u5730\u56FE\u8986\u76D6\u8303\u56F4\uFF0C\u8FD4\u56DE\u8303\u56F4\u540E\u4F1A\u81EA\u52A8\u663E\u793A",inaccurate:"\u5B9A\u4F4D\u7CBE\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u79FB\u81F3\u5F00\u9614\u5904",approximate:"\u4F4D\u7F6E\u7CBE\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u201C\u7CBE\u786E\u4F4D\u7F6E\u201D\u8BBE\u7F6E\u6216\u79FB\u81F3\u5F00\u9614\u5904",stale:"\u6682\u672A\u6536\u5230\u65B0\u4F4D\u7F6E\uFF0C\u6B63\u5728\u7B49\u5F85\u66F4\u65B0",timeout:"\u5B9A\u4F4D\u6682\u65F6\u8D85\u65F6\uFF0C\u6B63\u5728\u5C1D\u8BD5\u66F4\u65B0\uFF1B\u53EF\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1",unavailable:"\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1\uFF1B\u5FAE\u4FE1\u4E2D\u53EF\u5C1D\u8BD5\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00",denied:"\u672A\u83B7\u5F97\u5B9A\u4F4D\u6743\u9650\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u548C\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u5B9A\u4F4D\u540E\u91CD\u8BD5",insecure:"\u5B9A\u4F4D\u9700\u8981 HTTPS\uFF0C\u8BF7\u6253\u5F00\u7EBF\u4E0A\u5B89\u5168\u7F51\u5740",unsupported:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5B9A\u4F4D\uFF0C\u8BF7\u5C1D\u8BD5\u7CFB\u7EDF\u6D4F\u89C8\u5668",paused:"\u5B9A\u4F4D\u5DF2\u6682\u505C\uFF0C\u8FD4\u56DE\u9875\u9762\u540E\u7EE7\u7EED"},pu=s1({geo:t.geo,terrain:i,onChange:({state:c,point:g,enabled:v,changed:E,fresh:w})=>{uu=g,Nr.visible=!!g,ql=!0,Xo.classList.toggle("is-stale",!!g&&!w),Xo.firstChild.textContent=w?"\u6211\u7684\u4F4D\u7F6E":"\u4E0A\u6B21\u4F4D\u7F6E",qo.setAttribute("aria-pressed",String(v)),qo.setAttribute("aria-label",v?"\u5173\u95ED\u6211\u7684\u4F4D\u7F6E":"\u663E\u793A\u6211\u7684\u4F4D\u7F6E"),qo.setAttribute("aria-busy",String(c==="waiting")),qo.dataset.state=c;let L=[c,v,!!g,w].join(":");if(L!==rp){let N=g?Math.ceil(g.accuracy/10)*10:0;L1.textContent=g?w?`\u6211\u7684\u4F4D\u7F6E \xB7 \u7CBE\u5EA6\u7EA6 ${N} \u7C73\uFF08\u4EC5\u4F9B\u53C2\u8003\uFF09`:`${du[c]}\uFF1B\u663E\u793A\u4E0A\u6B21\u4F4D\u7F6E\uFF0C\u975E\u5B9E\u65F6\u5B9A\u4F4D`:du[c],rp=L}if((!v||["paused","outside","stale"].includes(c))&&(or=null),E&&!["inside","paused","waiting","off"].includes(c)&&!fu.has(c)&&(fu.add(c),Il(du[c])),g&&w&&or!==null){let N=performance.now()-or<2e4&&!oi?.previewing&&!Mi.active;or=null,N&&Gs(rr(g.x,g.z,650),1e3)}}});qo.onclick=()=>{pu.enabled?pu.stop():(fu.clear(),or=performance.now(),pu.start())},ge.addEventListener("gesturestart",()=>{or=null});function I1(){if(uu){let{x:c,z:g}=uu;Nr.position.set(c,_(c,g)*St.scale.y+8,g),Nr.updateMatrixWorld(!0)}}function Gs(c,g=1200,v=null,E=0){or=null,oi?.stopPreview(),Mi.move(c,g,v,E),Wo&&Zi()}let op=c=>ri(900+kt.position.distanceTo(c.pos)*.35,1100,2400),As=null;function ap(){let c=Mi.destination;As??={pos:(c?c.pos:kt.position).clone(),target:(c?c.target:ge.target).clone(),view:Zt(".viewbar button.active")?.dataset.view}}function D1(){let c=As;As=null,c&&(Gs(c,Math.round(op(c)*1.2)),Yi("[data-view]").forEach(g=>g.classList.toggle("active",g.dataset.view===c.view)),Yl())}let mu=()=>{let c=ge.target.clone().sub(kt.position);return Math.atan2(c.x,-c.z)*180/Math.PI};function gu(c=Hn?220:160){return rr(yr.x,yr.z,c,15,57)}function lp(c){return c.model?.kind==="entrance-checkpoint"&&y?rr(c.x,c.z,Hn?150:110,y.viewAzimuth,59):rr(c.x,c.z,c.category==="temple"?400:300,mu(),57)}function cp(c,g,v,E){let w=c.getBoundingClientRect(),L=g.getBoundingClientRect(),N=w.width/c.offsetWidth||1;c.style.setProperty(v,((L.left-w.left)/N-c.clientLeft).toFixed(2)+"px"),c.style.setProperty(E,(L.width/N).toFixed(2)+"px")}function Yl(){let c=Zt(".viewbar"),g=c.querySelector("button.active");if(!g){c.style.setProperty("--ind-o",0);return}cp(c,g,"--ind-x","--ind-w"),c.style.setProperty("--ind-o",1)}function xu(){Yi("[data-view]").forEach(c=>c.classList.remove("active")),Yl()}let yu=()=>rr(-1390,50,Hn?1550:1370,38,53);function $l(c){let g=Mi.destination?.orbit?Mi.destination:null;return ge.dispatchEvent({type:"gesturestart"}),sp.pose({...c,base:g})}function _u(c){As=null,Gs({town:yu,all:()=>rr(-150,200,7800,110,51),top:()=>$l({heading:0,polar:Math.PI/180}),baisui:()=>{let v=t.buildings.find(E=>E.osmId===541482372);return rr(...v.center,260,60,63)},juzhilin:()=>gu(),tiantai:()=>rr(773,1635,520,130,64)}[c]()),Yi("[data-view]").forEach(v=>v.classList.toggle("active",v.dataset.view===c)),Yl()}Yi("[data-view]").forEach(c=>c.onclick=()=>_u(c.dataset.view)),ge.addEventListener("gesturestart",()=>{let c=!!Mi.destination?.onDone;Mi.cancel(),xu(),c&&!Zt("#card").classList.contains("show")&&(Ha++,Zl(),As=null),Zi()}),ge.addEventListener("gesturestart",()=>sp.constrain()),Gs(yu(),0),Zt("#north").onclick=()=>Gs($l({heading:0}),650),Zt("#zoom-in").onclick=()=>Gs($l({scale:.65}),450),Zt("#zoom-out").onclick=()=>Gs($l({scale:1/.65}),450);function vu(c){let g=Te("div","links");for(let v of c.sources||[]){if(!/^https:\/\//.test(v.url))continue;let E=Te("a","",v.name);E.href=v.url,E.target="_blank",E.rel="noopener",g.append(E)}return g}function Zl(){$i?.el&&$i.el.classList.remove("selected"),$i=null;for(let c of Yi(".place-item.selected"))c.classList.remove("selected")}let Ha=0,Mu=c=>!!c?.isConnected&&!c.disabled&&!c.closest("[inert]")&&c.getClientRects().length>0&&getComputedStyle(c).visibility!=="hidden",Va=()=>{let c=document.activeElement;return!c||c===document.body||!Mu(c)};function Ga(c){if(!c)return;let g=()=>{Mu(c)&&document.activeElement!==c&&c.focus({preventScroll:!0})};g(),document.activeElement!==c&&requestAnimationFrame(g)}function Jl(...c){for(let g of c)if(Mu(g))return g.focus({preventScroll:!0}),!0;return!1}let Wa=null,jl=null,bu=null;function hp(){let c=Zt("#card"),g=document.activeElement;c.classList.contains("show")||c.contains(g)||(Wa=g&&g!==document.body?g:null,jl=g?.matches?.(".place-item")?g.dataset.name:null)}function Yo(c=!0){let g=Zt("#card"),v=g.classList.contains("show"),E=g.contains(document.activeElement);if(Ha++,Mi.cancel(),Zl(),ko(g),Zi(),c?D1():As=null,v&&(E||Va())){let w=jl&&[...Yi("#place-list .place-item")].find(L=>L.dataset.name===jl);Jl(Wa,w,!Hn&&!Zt("#panel").classList.contains("closed")?Zt('.panel-tabs [aria-selected="true"]'):null,Zt("#panel-open"))}Wa=jl=null}function Xa(c){let g=Zt("#settings"),v=!c&&g.querySelector(".settings-wrap").contains(document.activeElement);g.classList.toggle("collapsed",!c),Zt("#settings-toggle").setAttribute("aria-expanded",c),Wo&&Zi(),v&&Ga(Zt("#settings-toggle"))}function Su(){let c=Zt("#data-dialog");c.open&&(c.classList.add("closing"),setTimeout(()=>{c.classList.remove("closing"),c.close(),Zi()},190))}function qa(c){Hn&&(c!=="directory"&&(Zt("#panel").classList.add("closed"),Zt("#search").blur(),Zi()),c!=="detail"&&Yo(!1),c!=="settings"&&Xa(!1),c!=="data"&&Su())}let U1='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';function up(c,g,{cat:v="",sub:E="",hero:w=null,featured:L=!1}={}){qa("detail");let N=Zt("#card"),X=N.classList.contains("show");N.replaceChildren(),N.classList.toggle("featured",L);let H=Te("div","card-head"),U=Te("div","card-content"+(X?" swap":"")),Q=Te("button","close icon-btn");Q.innerHTML=U1,Q.setAttribute("aria-label","\u5173\u95ED\u5730\u70B9\u8BE6\u60C5"),Q.onclick=()=>Yo();let q=Te("h2","",c);q.tabIndex=-1,H.append(Te("span","tag"+(v?" c-"+v:""),g),q),E&&H.append(Te("p","sub",E)),U.tabIndex=0,U.setAttribute("role","region"),U.setAttribute("aria-label","\u5730\u70B9\u8BE6\u7EC6\u5185\u5BB9");let k=document.activeElement,j=k===Wa||N.contains(k),K=Te("div","sheet-grip");return K.setAttribute("aria-hidden","true"),w&&N.append(w),N.append(Q,H,U,K),X||Fa(N),Zi(),requestAnimationFrame(Zi),(j||Va())&&Ga(q),U}let{open:fp,close:N1}=Kg({reducedMotion:Ul,onToggle:()=>Zi(),focusLost:Va,restoreFocus:Jl,fallbackFocus:()=>Zt("#card .card-head h2")}),dp={temple:"\u5BFA\u9662",sight:"\u666F\u70B9",nature:"\u5C71\u6C34\u666F\u89C2",village:"\u6751\u843D\u5730\u540D",service:"\u516C\u5171\u670D\u52A1",transport:"\u4EA4\u901A",hotel:"\u4F4F\u5BBF"},O1="17356648281",pp="173 5664 8281";function mp(c){let g=Te("details","more");return g.append(Te("summary","",c)),g}function F1(c,g,v){let E=Te("button","btn "+c);return E.type="button",E.innerHTML=g,E.append(v),E}let B1='<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>',z1='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',k1='<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>';function gp(c){let g=t.routes?.find(H=>H.id==="juzhilin-halfday"),v=oi?.canResume?oi.active:null,E=c.querySelector(".route-teaser"),w=v?"resume:"+v.id:g?"start":"";if((E?.dataset.kind||"")===w)return;if(!w){E?.remove();return}let L=Te("button","route-teaser"),N=Te("span","");L.type="button",L.dataset.kind=w,L.innerHTML=B1,v?(N.append(Te("b","","\u7EE7\u7EED\u8DEF\u7EBF\u9884\u6F14"),Te("small","",v.short+" \xB7 \u4ECE\u521A\u624D\u6682\u505C\u7684\u4F4D\u7F6E\u7EE7\u7EED")),L.onclick=()=>oi.canResume&&oi.active===v?oi.startPreview():oi.open(v.id)):(N.append(Te("b","","\u4ECE\u8FD9\u91CC\u51FA\u53D1 \xB7 "+g.short),Te("small","",`${g.duration} \xB7 \u8089\u8EAB\u5B9D\u6BBF \u2192 \u5316\u57CE\u5BFA \u2192 \u7F06\u8F66\u4E0A\u767E\u5C81\u5BAB \xB7 \u770B\u8DEF\u7EBF`)),L.onclick=()=>oi?.open(g.id)),L.append(N);let X=c.querySelector(".card-summary");if(E){let H=document.activeElement===E;E.replaceWith(L),H&&L.focus({preventScroll:!0})}else X?X.after(L):c.append(L)}function H1(){let c=Zt("#card");c.classList.contains("show")&&c.classList.contains("featured")&&gp(c.querySelector(".card-content"))}function $o(c,g){hp(),Zl(),$i=c,c.el&&c.el.classList.add("selected");let v=++Ha,E=()=>{let N=null;if(c.featured){N=Te("div","card-hero");let k=[["jzl-1",640],["jzl-2",541],["jzl-5",720],["jzl-6",540],["jzl-3",540],["jzl-4",640]],j=k.map(([K])=>{let lt=`media/juzhilin/${K}.jpg`;return window.__JIUHUA_MEDIA__?.[lt]||lt});for(let[K,lt]of j.entries()){let mt=Te("a");mt.href=lt,mt.target="_blank",mt.rel="noopener",mt.onclick=dt=>{dt.preventDefault(),fp(j,K,void 0,void 0,mt)};let Nt=Te("img");Nt.width=960,Nt.height=k[K][1],Nt.src=lt,Nt.alt="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",Nt.loading="lazy",mt.append(Nt),N.append(mt)}}let X=[...c.photos||[],...c.viewing?.photos||[]];if(X.length){N=Te("div","card-hero");let k=X,j=k.map(K=>window.__JIUHUA_MEDIA__?.[K.src]||K.src);for(let[K,lt]of k.entries()){let mt=Te("a");mt.href=j[K],mt.setAttribute("aria-label",lt.alt+"\uFF0C\u70B9\u5F00\u653E\u5927"),mt.onclick=qt=>{qt.preventDefault(),fp(j,K,c.n,k,mt)};let Nt=Te("img"),dt=window.__JIUHUA_MEDIA__,Xt=lt.thumb&&(dt?dt[lt.thumb]:lt.thumb);Nt.src=Xt||j[K],Nt.width=lt.width,Nt.height=lt.height,Nt.alt=lt.alt,Nt.loading="lazy",mt.append(Nt),lt.takenAt&&mt.append(Te("span","photo-date",lt.takenAt.slice(0,4)+"\u5E74\u5B9E\u62CD \xB7 \u70B9\u5F00\u653E\u5927")),N.append(mt)}}let H=up(c.displayName||(c.featured?c.shortName:c.n),c.featured?"\u7CBE\u9009\u6C11\u5BBF \xB7 \u5B9E\u62CD\u5EFA\u6A21":dp[c.category]||"\u5730\u70B9",{cat:c.category,hero:N,featured:!!c.featured}),U=Te("div","chips");(c.address||c.zone)&&U.append(Te("span","",c.address||c.zone)),c.featured&&U.append(Te("span","","\u4E1A\u4E3B\u5B9E\u62CD \xB7 \u4E09\u7EF4\u5EFA\u6A21")),U.append(Te("span","",`\u6D77\u62D4\u7EA6 ${Math.round(f(_(c.x,c.z)))} m`)),c.halls?.length&&U.append(Te("span","",`\u6BBF\u5802 ${c.halls.length} \u5904`)),c.transit?.length&&U.append(Te("span","","\u666F\u533A\u4EA4\u901A\u7AD9\u70B9"));let Q=Te("div","card-summary");if(Q.append(U),H.append(Q),c.featured&&gp(H),c.featured&&H.append(Te("p","lead","\u4E09\u5C42\u9000\u53F0\u7684\u5C71\u5730\u6C11\u5BBF\uFF1A\u5C4B\u9876\u9732\u53F0\u8FDC\u773A\u4E5D\u534E\u8BF8\u5CF0\uFF0C\u4E8C\u5C42\u6728\u5E73\u53F0\u4E0E\u7F57\u6C49\u677E\u5C0F\u9662\uFF0C\u95E8\u524D\u505C\u8F66\u573A\u5E26\u5145\u7535\u6869\uFF0C\u6321\u5899\u4E0A\u65B9\u662F\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u3002")),c.highlight){let k=Te("p","highlight");k.append(Te("b","","\u770B\u70B9"),c.highlight),H.append(k)}if(c.note&&H.append(Te("p","lead",c.note)),c.story?.length){let k=Te("div","story-box");k.append(Te("h4","",c.story.some(j=>j.kind==="\u5730\u8C8C")?"\u5730\u8C8C\u770B\u70B9":"\u6587\u5316\u770B\u70B9"));for(let j of c.story){let K=Te("p","story");K.append(Id(j.kind),j.text),k.append(K)}H.append(k)}else c.architecture&&H.append(Te("p","",c.architecture));if(c.transit?.length){let k=Te("div","transit");for(let j of c.transit)k.append(Te("p","",`${j.route}${j.stop&&j.route!==j.stop?`\uFF08${j.stop}\u7AD9\uFF09`:""}\uFF1A${j.hours}`)),j.order&&k.append(Te("small","",j.order)),j.phone&&k.append(Te("small","",`\u54A8\u8BE2 ${j.phone}`));k.append(Te("small","",`\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6 \xB7 \u4E5D\u534E\u5C71\u98CE\u666F\u533A\u5B98\u7F51 ${t.transit?.retrieved||""} \u67E5\u8BE2`)),H.append(k)}let q=mp(c.featured?"\u5EFA\u6A21\u8BF4\u660E":c.photos?.length?"\u8D44\u6599\u4E0E\u7167\u7247\u51FA\u5904":"\u8D44\u6599\u4E0E\u4F9D\u636E");if(c.storySources?.length){let k=vu({sources:c.storySources});k.prepend(Te("span","","\u6587\u5B57\u51FA\u5904")),q.append(k)}if(c.halls?.length&&q.append(Te("p","",`\u5BFA\u5185\u6BBF\u5802 ${c.halls.length} \u5904\uFF1A${c.halls.slice(0,8).map(k=>k.n).join("\u3001")}${c.halls.length>8?"\u7B49":""}\uFF1B\u9760\u8FD1\u65F6\u663E\u793A\u4E3A\u5C0F\u6807\u6CE8\u3002`)),c.photos?.length){let k=Te("div","photo-credits");k.append(Te("h4","",`\u5B9E\u62CD\u7167\u7247 \xB7 ${c.photos.length} \u5F20`));for(let j of c.photos)k.append(Te("p","",j.alt),Dd(j));q.append(k)}for(let k of[`\u5B9A\u4F4D\uFF1A${w1(c)}`,c.story?.length&&c.architecture,c.modelNote,c.positionNote,c.viewing?.source,c.aliases?.length&&!c.featured&&"\u5176\u4ED6\u540D\u79F0\uFF1A"+c.aliases.slice(0,4).join("\u3001"),c.category==="village"&&c.addressCount&&`\u7EA6 ${c.addressCount} \u4E2A\u516C\u5F00\u5730\u5740\u542B\u6B64\u5730\u540D\u3002`,c.quality?.startsWith("legacy")&&"\u6B64\u70B9\u6CBF\u7528\u539F\u7248\u5BFC\u89C8\u4F4D\u7F6E\uFF0C\u5C1A\u672A\u83B7\u5F97\u72EC\u7ACB\u5750\u6807\u8BC1\u636E\uFF1B\u865A\u7EBF\u6807\u6CE8\u8868\u793A\u5F85\u6838\u3002"])k&&q.append(Te("p","",k));if(q.append(Te("p","coords",`${c.lon?.toFixed(6)??""}\xB0E \xB7 ${c.lat?.toFixed(6)??""}\xB0N`),vu(c)),H.append(q),c.featured){let k=Te("div","card-actions"),j=Te("a","btn accent");j.href="tel:"+O1,j.innerHTML=k1,j.append(Te("span","full","\u81F4\u7535 "+pp),Te("span","short","\u81F4\u7535\u6C11\u5BBF")),j.setAttribute("aria-label","\u81F4\u7535\u5C45\u4E4B\u6797\u6C11\u5BBF "+pp),k.append(j),Q.append(k)}};if(Hn&&(Zt("#panel").classList.add("closed"),Zi()),Yi(".place-item").forEach(N=>N.classList.toggle("selected",N.dataset.name===c.n)),!g){oi?.stopPreview(),Mi.cancel(),E();return}let w=Zt("#card");w.classList.contains("show")&&ko(w,440),ap(),xu();let L=c.featured?gu():lp(c);Zt("#flight-hint .fh-name").textContent=c.displayName||(c.featured?c.shortName:c.n),Gs(L,op(L),()=>{if(v!==Ha||$i!==c){Zi();return}w.classList.add("arrive"),E(),clearTimeout(w._arrive),w._arrive=setTimeout(()=>w.classList.remove("arrive"),1600)},150)}function V1(c){let g=am(c,Qd);if(g){$o(g,!1);return}hp(),oi?.stopPreview(),Mi.cancel(),Ha++,Zl();let v=c.positionQuality==="ml_roofprint",E=up(c.name||c.precinct||c.templeGuess||"\u5BFA\u9662\u5EFA\u7B51","\u5BFA\u9662\u5EFA\u7B51",{cat:"temple",sub:c.precinct?`${c.precinct} \u5BFA\u9662\u8303\u56F4\u5185`:""}),w=Te("div","chips");w.append(Te("span","",`\u5360\u5730\u7EA6 ${Math.round(c.area)} m\xB2`),Te("span","",`${c.levels||"-"} \u5C42`),Te("span","",`\u5899\u9AD8 ${c.wallHeight.toFixed(1)} m`)),E.append(w);let L=mp("\u5916\u89C2\u4E0E\u6570\u636E\u4F9D\u636E");L.append(Te("p","",v?"\u5E73\u9762\u8F6E\u5ED3\u6765\u81EA\u5F71\u50CF\u8BC6\u522B\uFF0C\u53EF\u80FD\u5305\u542B\u8BC6\u522B\u8BEF\u5DEE\u3002":"\u5E73\u9762\u5F62\u72B6\u4E0E\u671D\u5411\u6765\u81EA\u5730\u56FE\u8BB0\u5F55\u3002")),c.styleRule&&L.append(Te("p","",`\u5916\u89C2\u4F9D\u636E\uFF08${{observed:"\u7167\u7247\u89C2\u5BDF",documented:"\u6587\u732E\u8BB0\u8F7D",inferred:"\u63A8\u65AD",secondary:"\u4E8C\u624B\u8D44\u6599"}[c.styleCertainty]||c.styleCertainty||"\u63A8\u65AD"}\uFF09\uFF1A${c.styleRule}\u3002\u9010\u680B\u697C\u5C42\u4E0E\u95E8\u7A97\u672A\u7ECF\u5B9E\u6D4B\u3002`)),L.append(vu({sources:[{name:"\u67E5\u770B\u5EFA\u7B51\u6570\u636E\u6765\u6E90",url:c.source}]})),E.append(L);let N=Te("div","card-actions"),X=F1("ghost",z1,"\u73AF\u770B\u8FD9\u680B\u5EFA\u7B51");X.onclick=()=>{ap(),Gs(rr(...c.center,Math.max(70,c.width*3),mu()+70,66)),xu()},N.append(X),E.append(N)}let xp=new Lh,yp=new fe;function G1(c){if(Mi.active||!Wt.visible)return;yp.set(c.clientX/innerWidth*2-1,-c.clientY/innerHeight*2+1),xp.setFromCamera(yp,kt);let g=xp.intersectObjects(hn,!0)[0],v=g&&om(g.object,M1,Qd);if(v){$o(v,!1);return}let E=g&&lm(g.object,g.faceIndex,t.buildings,np);E?.style==="temple"?V1(E):Hn&&Yo()}let _p=c=>Vl==="all"||(E1[Vl]||[Vl]).includes(c.category);function W1(c,g=Go){return _p(c)&&ep.score(c,g)>=0}function Kl(c){let g=Zt("#place-list");g.classList.toggle("animate",!!c),g.replaceChildren();let v=ep.search(Go,{accept:w=>_p(w)&&(Gr(Go)?!0:w.searchable||w===yr)});Zt("#list-summary").textContent=`${v.length} \u4E2A\u7ED3\u679C \xB7 \u53EF\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u516C\u5171\u8BBE\u65BD\u4E0E\u5C45\u4E4B\u6797`;let E=v.slice(0,Go?400:220);E.forEach((w,L)=>{let N=Te("button","place-item"+(w===yr?" featured":"")+(w===$i?" selected":""));c&&(N.style.animationDelay=Math.min(L,14)*16+"ms"),N.dataset.name=w.n,N.dataset.placeId=w.placeId,N.type="button",N.append(Te("span","pi-icon c-"+w.category,w===yr?"\u5BBF":S1[w.category]||"\xB7"));let X=Te("span","pi-text");X.append(Te("strong","",w.displayName||(w===yr?w.shortName:w.n)),Te("small",cu(w)?"estimate":"",w===yr?`\u7CBE\u9009\u6C11\u5BBF \xB7 ${w.address}`:[dp[w.category],w.highlight||(w.viewing?`\u53EF\u8FDC\u773A${w.viewing.name}`:w.zone)].filter(Boolean).join(" \xB7 ")+(cu(w)?" \xB7 \u4F4D\u7F6E\u5F85\u6838":""))),N.append(X),N.onclick=()=>$o(w,!0),g.append(N)}),v.length>E.length&&g.append(Te("p","empty",`\u53E6\u6709 ${v.length-E.length} \u4E2A\u70B9\u4F4D\u672A\u5217\u51FA\uFF0C\u8BF7\u8F93\u5165\u540D\u79F0\u3001\u95E8\u724C\u6216\u6751\u540D\u7F29\u5C0F\u8303\u56F4\u3002`)),v.length||g.append(Te("p","empty","\u6CA1\u6709\u5339\u914D\u7684\u5730\u70B9\u3002\u53EF\u4EE5\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u6751\u540D\u6216\u8F66\u7AD9\u3001\u516C\u5395\u3001\u505C\u8F66\u573A\uFF0C\u4F8B\u5982\u201C\u5316\u57CE\u5BFA\u201D\u201C\u51E4\u51F0\u677E\u201D\u201C\u8F66\u7AD9\u201D\u3002"))}let X1=em(Zt("#search"),c=>{Go=c,st=!0,Kl()}),q1=()=>X1.flush();Yi("[data-category]").forEach(c=>c.onclick=()=>{q1(),Vl=c.dataset.category,Yi("[data-category]").forEach(g=>g.classList.toggle("active",g===c)),Kl(!0)}),Kl();function vp(){cp(Zt(".panel-tabs"),Zt(".panel-tabs .active"),"--tab-x","--tab-w")}function Ql(c){let g=Zt(".panel-tabs .active")?.dataset.tab;Yi(".panel-tabs [data-tab]").forEach(v=>{let E=v.dataset.tab===c;v.classList.toggle("active",E),v.setAttribute("aria-selected",E),v.tabIndex=E?0:-1}),Zt("#tab-routes").hidden=c!=="routes",Zt("#tab-places").hidden=c!=="places",Zt("#tab-guide").hidden=c!=="guide",c==="places"&&g!=="places"&&Kl(!0),vp()}function Ya(c){let g=Zt("#panel"),v=document.activeElement;g.classList.contains("closed")&&!g.contains(v)&&(bu=v!==document.body?v:null),oi?.stopPreview(),!Hn&&(Zt("#card").classList.contains("show")||Mi.destination?.onDone)&&Yo(!1),Mi.cancel(),c&&Ql(c),qa("directory"),g.classList.remove("closed"),$a(),requestAnimationFrame(vp);let E=Zt(".tab-pane:not([hidden])");Ga(E?.id==="tab-places"?Zt("#search"):E?.id==="tab-routes"&&!Zt("#route-detail").hidden?Zt("#route-detail"):Zt('.panel-tabs [aria-selected="true"]'))}Yi(".panel-tabs [data-tab]").forEach(c=>c.onclick=()=>Ql(c.dataset.tab)),Ql("routes"),Wg(t,Zt("#guide")),Zt(".panel-tabs").addEventListener("keydown",c=>{let g=Yi(".panel-tabs [data-tab]"),v=g.indexOf(document.activeElement),E={ArrowLeft:v-1,ArrowRight:v+1,Home:0,End:g.length-1}[c.key];if(v<0||E===void 0)return;c.preventDefault();let w=g[(E+g.length)%g.length];Ql(w.dataset.tab),w.focus()});function Mp(){let c=Zt("#panel"),g=c.contains(document.activeElement);return c.classList.add("closed"),Zt("#search").blur(),$a(),g}function Eu(c){(c||Va())&&Jl(bu,Zt("#panel-open"),Zt("#route-hud .rh-list")),bu=null}Zt("#panel-close").onclick=()=>{let c=oi?.active&&!oi.canResume&&!Zt("#tab-routes").hidden,g=Mp();c&&(oi.close(),_u("town")),Eu(g)},Zt("#panel-open").onclick=()=>Ya("places"),Zt("#routes-open").onclick=()=>Ya("routes"),Zt("#guide-open").onclick=()=>Ya("guide"),Hn&&Zt("#panel").classList.add("closed"),Zt("#settings-toggle").onclick=()=>{let c=Zt("#settings").classList.contains("collapsed");c&&qa("settings"),Xa(c)},Xa(!1),Zt("#featured-cta").onclick=()=>$o(yr,!0);function Y1(){let c=innerWidth,g=innerHeight,v=Zt("#panel"),E=Zt("#card"),w=!v.classList.contains("closed"),L=Zt("#route-hud"),N=Zt(".rail"),X=N.querySelector(".map-actions"),H=document.body.classList.contains("map-chrome-hidden")?0:Zt(".viewbar").getBoundingClientRect().bottom,U=g,Q=0,q=c,k=!!X?.offsetWidth&&getComputedStyle(X).visibility!=="hidden";if(Hn)w?v.offsetWidth>c*.6?U=v.offsetTop:q=v.offsetLeft:c>g&&k&&(q=N.offsetLeft-8);else{Q=bp(E.classList.contains("show")?E:w?v:null),k&&(q=N.offsetLeft-12);let j=Zt(".map-meta");j.offsetHeight&&(U=Math.min(g,j.offsetTop-8))}return!L.hidden&&L.offsetParent&&(H=Math.max(H,L.getBoundingClientRect().bottom)),{left:Q,top:H,right:q,bottom:U,shiftX:Fr.x,shiftY:Fr.y}}let $1=".viewbar,.rail>*,.dock,.map-meta>*,#route-hud,#flight-hint,.settings-wrap";function Z1(){let c=[];for(let g of Yi($1)){if(!g.offsetWidth||g.closest(".is-hidden")||getComputedStyle(g).visibility==="hidden")continue;let v=g.getBoundingClientRect();c.push([v.left,v.top,v.right,v.bottom])}return c}oi=Hg({routes:t.routes||[],scene:zt,world:St,camera:kt,controls:ge,hAt:_,realH:f,fly:Gs,pose:rr,openPanel:Ya,isMobile:()=>Hn,visibleRect:Y1,covers:Z1,onFrame:c=>ip.push(c),cancelFlight:()=>{Mi.destination?.onDone||Mi.cancel()},onPlaybackChange:()=>{or=null,Wo&&Zi(),H1()},closeSheetsForRoute:()=>{let c=document.activeElement,g=Hn&&!Zt("#panel").classList.contains("closed")&&Zt("#panel").contains(c)||Zt("#card").classList.contains("show")&&Zt("#card").contains(c);Yo(!1),Hn&&Zt("#panel").classList.add("closed"),$a(),g&&Ga(Zt("#route-hud .rh-play"))}}),Zt("#route-hud .rh-close").onclick=()=>{let c=Zt("#route-hud").contains(document.activeElement),g=Zt("#card").classList.contains("show"),v=!!Mi.destination?.onDone;oi.close(),g||v?As={...yu(),view:"town"}:_u("town"),(c||Va())&&Jl(g?Zt("#card .card-head h2"):null,v?Wa:null,!Hn&&!Zt("#panel").classList.contains("closed")?Zt("#route-list .route-card"):null,Zt("#routes-open"),Zt("#panel-open"))},jg({compact:Ud,closePanel:()=>Eu(Mp())}),addEventListener("sheetchange",()=>Zi()),Zt("#layer-buildings").onchange=c=>Wt.visible=c.target.checked,Zt("#layer-trees").onchange=c=>{Jd=c.target.checked,jd()},Zt("#layer-trails").onchange=c=>_e.visible=c.target.checked,Zt("#height").oninput=c=>{ge.dispatchEvent({type:"gesturestart"});let g=St.scale.y;h=+c.target.value;let v=h/l;c.target.style.setProperty("--fill",(h-1)/.8*100+"%"),St.scale.y=v,Zt("#height-value").textContent=h===1?"\u771F\u5B9E\u6BD4\u4F8B \xD71.0":`\u5730\u5F62\u589E\u5F3A \xD7${h.toFixed(1)}`;let E=_(ge.target.x,ge.target.z)*(v-g);if(ge.target.y+=E,kt.position.y+=E,As){let w=_(As.target.x,As.target.z)*(v-g);As.target.y+=w,As.pos.y+=w}for(let w of sr)w.label&&(w.label.position.y=(w.top+5)*v);for(let w of Xl)w.label.position.y=(w.top+4)*v},Zt("#data-content").innerHTML=Qg({W:e,D:n,stats:t.stats,transit:t.transit,places:sr});let tc=null;Zt("#guide-data")?.addEventListener("click",c=>{tc=c.currentTarget,qa("data"),Zt("#data-dialog").showModal(),Zi()}),Zt("#data-close").onclick=Su,Zt("#data-dialog").onclick=c=>{c.target===Zt("#data-dialog")&&Su()},Zt("#data-dialog").addEventListener("close",()=>{Wo&&(tc?(Ya("guide"),Ga(tc)):Zi(),tc=null)}),Zt("#capture").onclick=()=>{let c=i1({frame:d.domElement,stats:t.stats,render:v=>(kt.updateMatrixWorld(),wp(v),$t(),d.render(zt,kt),oi?.updateLabels(performance.now()),Tp(),st=!0,[...Y.domElement.children])}),g=document.createElement("a");g.download="\u4E5D\u534E\u5C71\u4E09\u7EF4\u5730\u56FE-\u5B9E\u666F\u589E\u5F3A\u7248.png",g.href=c.toDataURL("image/png"),g.click(),Il("\u5F53\u524D\u4E09\u7EF4\u753B\u9762\u5DF2\u5BFC\u51FA")};let J1=43,Or={x:0,y:0},Fr={x:0,y:0};function wu(){let c=innerWidth,g=innerHeight,{x:v,y:E}=Or,w=c+2*Math.abs(v),L=g+2*Math.abs(E);kt.aspect=w/L,kt.fov=Math.atan(Math.tan(J1*Math.PI/360)*L/g)*360/Math.PI,w>c+1||L>g+1?kt.setViewOffset(w,L,v>0?2*v:0,E>0?2*E:0,c,g):kt.clearViewOffset(),kt.updateProjectionMatrix()}function bp(c){return c&&c.offsetWidth?c.offsetLeft+c.offsetWidth+12:0}function Zi(){let c=innerWidth,g=innerHeight,v=Zt("#card"),E=Zt("#panel"),w=document.body,L=!E.classList.contains("closed"),N=v.classList.contains("show"),X=!Zt("#settings").classList.contains("collapsed"),H=!!Mi.destination?.onDone,U=0,Q=0,q=Zt("#viewer").classList.contains("show"),k=L||N||H||!!oi?.active||Zt("#data-dialog").open||q,j=Hn?k||X:!!oi?.active;w.classList.toggle("panel-open",L),w.classList.toggle("card-open",N),w.classList.toggle("settings-open",X),w.classList.toggle("card-flight",H),w.classList.contains("map-chrome-hidden")!==j&&(w.classList.toggle("map-chrome-hidden",j),j&&r1.stop());for(let mt of Yi(".map-chrome")){let Nt=Hn?mt.id==="settings"?k:j:j&&mt.matches(".viewbar");if(mt.inert!==(Nt||q)&&(mt.inert=Nt||q),mt.classList.contains("is-hidden")!==Nt){mt.classList.toggle("is-hidden",Nt),mt.setAttribute("aria-hidden",String(Nt)),mt.matches("button")&&(mt.disabled=Nt);for(let dt of mt.querySelectorAll("button"))dt.disabled=Nt}}for(let mt of Zt("#app").children){if(mt.id==="viewer"||mt.matches(".map-chrome,dialog"))continue;let Nt=q||mt.id==="panel"&&!Hn&&N;mt.inert!==Nt&&(mt.inert=Nt)}let K=Zt("#flight-hint"),lt=!Ul&&H&&!!K.querySelector(".fh-name").textContent;if(lt&&!K.classList.contains("show")?Fa(K):!lt&&K.classList.contains("show")&&ko(K,240),!Hn)U=-bp(N?v:L||H?E:null)/2;else{let mt=N?v:L?E:null;if(mt&&mt.offsetWidth>c*.6){let Nt=Zt(".viewbar"),dt=j?mt===v?8:0:Nt.offsetTop+Nt.offsetHeight;Q=Math.max(0,g/2-(dt+mt.offsetTop)/2)}else mt&&(U=Math.max(0,(c-mt.offsetLeft)/2))}Fr={x:U,y:Q},Wo||(Or={x:U,y:Q},wu())}function $a(){st=!0,fo(),A.setCeiling(x()),D(M);let c=innerWidth,g=innerHeight,v=Ud(),E=v!==Hn;E&&(Hn=v,v&&(Zt("#panel").classList.add("closed"),Xa(!1)),d.shadowMap.enabled=Re.castShadow=T()),d.setSize(c,g),Y.setSize(c,g);let w=!Hn&&!Zt("#panel").classList.contains("closed");document.body.classList.toggle("with-panel",w),Zi(),wu(),Yl(),E&&$i&&Zt("#card").classList.contains("show")&&!Mi.active&&Gs($i.featured?gu():lp($i),700)}function Zo(){let c=window.visualViewport,g=c?c.height:innerHeight,v=document.activeElement===Zt("#search"),E=Hn&&v&&c?Math.max(0,innerHeight-c.height-c.offsetTop):0;document.documentElement.style.setProperty("--visible-height",`${Math.round(g)}px`),document.documentElement.style.setProperty("--keyboard-inset",E>120?`${Math.round(E)}px`:"0px"),document.body.classList.toggle("keyboard-open",E>120)}window.visualViewport?.addEventListener("resize",Zo),window.visualViewport?.addEventListener("scroll",Zo),addEventListener("focusin",Zo),addEventListener("focusout",()=>requestAnimationFrame(Zo)),addEventListener("resize",Zo),Zo(),addEventListener("keydown",c=>{let g=Zt("#viewer");if(!g.hidden){c.key==="Escape"?N1():(c.key==="ArrowLeft"||c.key==="ArrowRight")&&g._go(c.key==="ArrowLeft"?-1:1);return}if(c.key==="Escape"&&!Zt("#data-dialog").open){let v=Zt("#panel"),E=Hn&&!v.classList.contains("closed"),w=v.contains(document.activeElement);Yo(),qa("detail"),Hn||Xa(!1),E&&Eu(w)}}),addEventListener("resize",$a),$a();let Za=new G;function Sp(c,g=4,v=0){let E=kt.position,w=c.label.position,L=v?1-v/Math.max(v*1.2,E.distanceTo(w)):1;for(let N=2;N<24&&N/24<L;N++){let X=N/24,H=E.x+(w.x-E.x)*X,U=E.z+(w.z-E.z)*X;if(!(Math.abs(H)>e/2||Math.abs(U)>n/2)&&_(H,U)*St.scale.y>E.y+(w.y-E.y)*X+g)return!0}return!1}let Ep=".viewbar,.rail>*,.dock,.map-meta,#route-hud,#flight-hint,#panel,#card,.settings-wrap";function j1(c){let g=0,v=0;for(let E=c;E;E=E.offsetParent)g+=E.offsetLeft,v+=E.offsetTop;return[g,v,g+c.offsetWidth,v+c.offsetHeight]}function K1(){let c=innerWidth,g=innerHeight,v=!Zt("#settings").classList.contains("collapsed");$=!1,ot=[],yt++;for(let E of Yi(Ep)){if(!E.offsetWidth||E.closest(".is-hidden")||E.id==="panel"&&E.classList.contains("closed")||(E.id==="card"||E.id==="flight-hint")&&!E.classList.contains("show")||E.matches(".settings-wrap")&&!v||getComputedStyle(E).visibility==="hidden")continue;let w=j1(E);E.matches(".sheet")?(Hn?E.offsetWidth>c*.6?(w[0]=0,w[2]=c):(w[1]=0,w[2]=c):w[0]=w[1]=0,w[3]=g):(w[0]<16&&(w[0]=0),c-w[2]<16&&(w[2]=c),w[1]<16&&(w[1]=0),g-w[3]<16&&(w[3]=g)),(E.matches(".sheet")||Hn&&E.matches(".settings-wrap"))&&w.push(1),ot.push(w)}}function fo(){$=!0,fo.t||(st=!0),clearTimeout(fo.t),fo.t=setTimeout(()=>{fo.t=0,$=st=!0},520)}{let c=new MutationObserver(fo),g=window.ResizeObserver&&new ResizeObserver(fo);c.observe(document.body,{attributes:!0,attributeFilter:["class"]});for(let v of Yi(Ep))c.observe(v,{attributes:!0,attributeFilter:["class","hidden"]}),g?.observe(v)}function Q1(c,g){let v=c.pos;if(v&&v.ox===g.ox&&v.oy===g.oy&&v.len===g.len&&v.ang===g.ang)return;c.pos=g;let E=c.el.style;E.setProperty("--dx",g.ox+"px"),E.setProperty("--dy",g.oy+"px"),E.setProperty("--len",g.len+"px"),E.setProperty("--ang",g.ang+"deg")}let tx=c=>({ox:0,oy:-c.stem,len:c.stem,ang:-90});function wp(c,g=!1){Ut++;let v=!1;S.length=0;let E=Zt("#layer-labels").checked,w=[],L=innerWidth,N=innerHeight,X=kt.position,H=tp??(Hn?28:60);E&&!c&&$&&K1();let U=c||(E?ot:[]),Q=U.filter(F=>F[4]),q=U.filter(F=>!F[4]),k=!Zt("#panel").classList.contains("closed")&&!Zt("#tab-places").hidden,j=document.body.classList.contains("route-on");for(let F of P1){let at=F.label.position,vt=Math.hypot(at.x-X.x,at.y-X.y,at.z-X.z),it=F===$i?2:F.tier||0,xt=E&&(!j||F===$i)&&(vt<F.limit||F===$i||F.hall&&F.parent===$i&&vt<900)&&(F.road||F.hall||F.featured||F===$i||!k||W1(F,Go)),ut=0,rt=0;if(xt){Za.copy(at).project(kt),ut=(Za.x+1)*L/2,rt=(1-Za.y)*N/2;let Rt=F.labelWidth/2,Ce=rt-F.labelHeight;if(Za.z>1||Za.z<0||(it?ut<4||ut>L-4||rt<4||rt>N-8:ut<Rt+4||ut>L-Rt-4||Ce<4||rt>N-18))xt=!1;else if(it){for(let It of it>1?Q:U)if(ut>It[0]&&ut<It[2]&&rt>It[1]&&rt<It[3]){xt=!1;break}}else for(let It of U)if(ut-Rt<It[2]&&ut+Rt>It[0]&&Ce<It[3]&&rt+4>It[1]){xt=!1;break}}if(xt&&!F.road&&!F.featured){let Rt=it?Sp(F,F.occ?0:10,150):Sp(F);Rt!==F.occ?(F.occN=(F.occN||0)+1,F.occ===void 0||F.occN>=2?(F.occ=Rt,F.occN=0):v=!0):F.occN=0,F.occ&&(xt=!1)}w.push({p:F,dist:vt,x:ut,y:rt,v:xt,tier:it})}w.sort((F,at)=>!!at.p.featured-!!F.p.featured||(at.p===$i)-(F.p===$i)||at.tier-F.tier||F.p.p-at.p.p||F.dist-at.dist),Gl=0;let K=(F,at)=>Math.max(0,Math.min(F[2],at[2])-Math.max(F[0],at[0]))*Math.max(0,Math.min(F[3],at[3])-Math.max(F[1],at[1])),lt=(F,at,vt)=>F>vt[0]&&F<vt[2]&&at>vt[1]&&at<vt[3],mt=(F,at,vt,it,xt)=>{let ut=0,rt=1,Rt=vt-F,Ce=it-at;for(let[It,ae]of[[-Rt,F-xt[0]],[Rt,xt[2]-F],[-Ce,at-xt[1]],[Ce,xt[3]-at]])if(It){let Ct=ae/It;if(It<0){if(Ct>rt)return!1;Ct>ut&&(ut=Ct)}else{if(Ct<ut)return!1;Ct<rt&&(rt=Ct)}}else if(ae<0)return!1;return rt-ut>.02},Nt=(F,at)=>{let vt=(it,xt,ut)=>(xt[0]-it[0])*(ut[1]-it[1])-(xt[1]-it[1])*(ut[0]-it[0]);return vt(F[0],F[1],at[0])*vt(F[0],F[1],at[1])<0&&vt(at[0],at[1],F[0])*vt(at[0],at[1],F[1])<0},dt=[],Xt=[],qt=w.filter(F=>F.v&&F.tier).map(F=>[F.x,F.y,F.p]),Et=0;for(let F of w){let at=null;if(F.v){let vt=F.p,it=vt.labelWidth/2,xt=vt.labelHeight-vt.stem,ut=[F.x,F.y],rt=(Rt,Ce)=>{let It=[F.x+Rt-it,F.y+Ce-xt,F.x+Rt+it,F.y+Ce],ae=ri(F.x,It[0],It[2]),Ct=ri(F.y,It[1],It[3]),Vt=Math.hypot(ae-F.x,Ct-F.y);return{ox:Math.round(Rt*2)/2,oy:Math.round(Ce*2)/2,len:Vt<3?0:Math.round(Vt*2)/2,ang:Math.round(Math.atan2(Ct-F.y,ae-F.x)*180/Math.PI),r:It,t:[ae,Ct]}};if(F.tier){let Rt=[rt(0,-vt.stem)],Ce=vt.pos;Ce&&Rt.push(rt(Ce.ox,Ce.oy));let It=Tt=>{let Ot=Math.max(0,2-Tt.r[0])+Math.min(0,L-2-Tt.r[2]),tt=Math.max(0,2-Tt.r[1])+Math.min(0,N-2-Tt.r[3]);return Ot||tt?rt(Tt.ox+Ot,Tt.oy+tt):null},ae=q.some(Tt=>lt(F.x,F.y,Tt)),Ct=ae?280:190,Vt=vt.featured?7:4;for(let Tt of ae?[10,26,48,76,110,150,200,250]:[10,26,48,76,110,150])for(let Ot=0;Ot<12;Ot++){let tt=(Ot*30-90)*Math.PI/180,Bt=Math.cos(tt),he=Math.sin(tt),ie=Math.min(Math.abs(Bt)>.001?it/Math.abs(Bt):1e9,Math.abs(he)>.001?xt/2/Math.abs(he):1e9),Oe=rt(Bt*(Tt+ie),he*(Tt+ie)+xt/2);Rt.push(Oe);let je=It(Oe);je&&Rt.push(je)}for(let Tt of q)if(!(Math.max(Tt[0]-F.x,F.x-Tt[2],Tt[1]-F.y,F.y-Tt[3])>40))for(let tt of[rt(0,Tt[3]+4+xt-F.y),rt(0,Tt[1]-4-F.y),rt(Tt[0]-4-it-F.x,xt/2),rt(Tt[2]+4+it-F.x,xt/2)]){Rt.push(tt);let Bt=It(tt);Bt&&Rt.push(Bt)}let xe=null,ve=1/0,J=null,wt=1/0;for(let Tt of Rt){let Ot=Tt.r;if(Ot[0]<1||Ot[2]>L-1||Ot[1]<1||Ot[3]>N-1||Tt.len>Ct)continue;let tt=.8*Math.max(0,Tt.len-vt.stem);if(Ce){let Oe=Math.hypot(Tt.ox-Ce.ox,Tt.oy-Ce.oy);tt+=g?1.2*Oe+4*Math.max(0,Oe-70):Oe<2?-2:0}if(tt>=ve)continue;let Bt=[Ot[0]-2,Ot[1]-2,Ot[2]+2,Ot[3]+2],he=0;for(let Oe of U)he+=4*K(Ot,Oe);for(let Oe of dt)he+=4*K(Bt,Oe);for(let[Oe,je,nn]of qt)(nn!==vt?lt(Oe,je,[Bt[0]-3,Bt[1]-3,Bt[2]+3,Bt[3]+3]):Tt!==Rt[0]&&lt(Oe,je,[Bt[0]-Vt,Bt[1]-Vt,Bt[2]+Vt,Bt[3]+Vt]))&&(he+=nn===vt?3e3:1500);for(let[Oe,je]of Xt)mt(Oe[0],Oe[1],je[0],je[1],[Ot[0]+3,Ot[1]+3,Ot[2]-3,Ot[3]-3])&&(he+=1200);if(F.tier<2&&he||he+tt>=ve)continue;if(Tt.len){let[Oe,je]=Tt.t;for(let nn of dt)mt(F.x,F.y,Oe,je,[nn[0]+3,nn[1]+3,nn[2]-3,nn[3]-3])&&(tt+=1200);for(let nn of Xt)Nt([ut,Tt.t],nn)&&(tt+=600);for(let nn of q)!lt(F.x,F.y,nn)&&mt(F.x,F.y,Oe,je,[nn[0]-4,nn[1]-4,nn[2]+4,nn[3]+4])&&(tt+=900)}let ie=he+tt;if(ie<ve&&(ve=ie,xe=Tt),!he&&ie<wt&&(wt=ie,J=Tt),ie<=0)break}at=F.tier>1?xe||Rt[0]:J,at?(dt.push([at.r[0]-2,at.r[1]-2,at.r[2]+2,at.r[3]+2]),at.len&&Xt.push([ut,at.t]),Gl++):F.v=!1}else{let Rt=[F.x-it-2,F.y-vt.labelHeight-2,F.x+it+2,F.y+4];Et>=H||dt.some(Ce=>K(Rt,Ce))||qt.some(([Ce,It])=>lt(Ce,It,Rt))||Xt.some(([Ce,It])=>mt(Ce[0],Ce[1],It[0],It[1],Rt))?F.v=!1:(dt.push(Rt),Et++,Gl++)}}Q1(F.p,at||tx(F.p)),F.v?(F.p.label.parent||zt.add(F.p.label),F.p.label.visible=!0,S.push(F.p.label)):F.p.label.parent&&zt.remove(F.p.label)}return v}function Tp(){I1(),R.children=S.filter(g=>g.parent).concat(oi?.labelObjects||[],Nr),Y.render(R,kt);let c=+Xo.style.zIndex||0;for(let g of oi?.labelObjects||[])if(g.element.classList.contains("named")){let v=1e3+(+g.element.style.zIndex||0);g.element.style.zIndex=v,c=Math.max(c,v+1)}Xo.style.zIndex=c,pt++}let Ja=0,Ap=0,Tu=0,ec=!1,Br=0,po=0,ja=0,Rs=[],Ka=16.7,mo=0,Au=0,Ru=!0,Cu=!0,Rp=0,Cp=0,Pp=0,Lp=new Un,Ip=new Un,Dp=new G,Up=new ms;for(let c of["pointerdown","pointermove","wheel","keydown","input","change","click"])addEventListener(c,g=>{Tu=performance.now(),c!=="pointermove"&&!qo.contains(g.target)&&(or=null),["keydown","input","change","click"].includes(c)&&(st=!0)},{capture:!0,passive:!0});function nc(c){po=c,Br=performance.now()+3e3,Rs=[]}function ic(c,g){c=Math.max(0,Math.min(Nd,c));let v=di,E=xr;di=c,xr=g==="emergency",(c!==v||xr!==E)&&Kd()}function Np(c,g){if(c.action==="resolution-down"||c.action==="resolution-up")return D(!1,g),!0;if(c.action==="tier-down"){if(Ru=!1,di>0)ic(po===2&&di>ja?ja:di-1,"slow");else if(!xr)ic(0,"emergency");else return!1;return Jh.set("autoTier",di),!0}return!1}function ex(c,g){if(!(g-P<500)){if(Br){if(g<Br-2200||(Rs.push(Math.min(c,250)),g<Br||Rs.length<12))return;let v=A.observe(Rs,g);if(Ka=v.mean,mo=0,Np(v,g)){nc(po===2&&di>ja?2:1);return}if(Br=0,Rs=[],Au=g+3e3,po===1&&Ru&&v.fast&&A.limit===A.ceiling&&di<Nd&&!xr){Ru=!1,ja=di,ic(di+1,"probe"),nc(2);return}po===2&&v.mean>22&&ic(ja,"probe-revert"),po=0,Jh.set("autoTier",di);return}if(Ka=mo?Ka+(Math.min(c,250)-Ka)*.05:Math.min(c,250),mo++,Rs.push(Math.min(c,250)),Rs.length>240&&Rs.shift(),g>Au&&mo>45){let v=A.observe(Rs,g);Np(v,g),mo=0,Rs=[],Au=g+3e3}}}document.addEventListener("visibilitychange",()=>{document.hidden&&(or=null),Ja=0,ec=!1,Rs=[],mo=0,st=!0,!document.hidden&&Br&&nc(po)});function Op(c){if(requestAnimationFrame(Op),document.hidden){Ja=0;return}let g=Ja?c-Ja:16.7;Ja=c;for(let Q of ip)Q(c,g);Mi.update(c);let v=ge.update(),E=Or.x!==Fr.x||Or.y!==Fr.y;if(E){let Q=Ul?1:1-Math.pow(.86,g/16.7);for(let q of["x","y"])Or[q]+=(Fr[q]-Or[q])*Q,Math.abs(Or[q]-Fr[q])<.4&&(Or[q]=Fr[q]);wu()}let w=nr&&!Br&&!Mi.active&&!v&&!E&&!oi?.previewing&&c-Tu>1500;if(w&&!st&&!ql&&c-Ap<(c-Tu>8e3?98:48)){ec=!1;return}ec&&!w?ex(g,c):Br||(Rs=[],mo=0),ec=!0,Ap=c,D(w,c),Pp++;for(let Q of au){let q=Ul?Q.phase:Q.kind==="funicular"?(Math.sin(c/16e3)*.5+.5)*.96+.02:(c/14e4+Q.phase)%1,k=Q.curve.getPoint(q);Q.g.position.copy(k),Q.kind==="cable"&&(Q.g.position.y-=5.5);let j=Q.curve.getTangent(q);Q.g.rotation.y=Math.atan2(-j.z,j.x)}let L=kt.position.distanceTo(ge.target),N=Ir[di];for(let Q of ln)Q.visible=L<N.landmarkDist;for(let Q of lu)Q.update(L);for(let Q of ka)Q.trunk&&(Q.trunk.visible=L<N.trunkDist);for(let Q of Vn)Q.visible=L<N.detailDist;if(lo){let Q=kt.position.distanceTo(lo.position),q=ri(Q/160,1,26);lo.scale.setScalar(q),lo.rotation.y=c/1400;let k=yr;k?.label&&(k.label.position.y=(lo.userData.base+lo.userData.head*q)*St.scale.y+2*q)}kt.updateMatrixWorld();let X=!Lp.equals(kt.matrixWorld)||!Ip.equals(kt.projectionMatrix);X&&(Cu=!0);let H=st||Cu&&c-Rp>=110;if(H){let Q=kt.position.distanceTo(Dp)>Math.max(.02,kt.position.distanceTo(ge.target)*4e-4)||Up.angleTo(kt.quaternion)>4e-4;Dp.copy(kt.position),Up.copy(kt.quaternion),Cu=wp(null,Q)||Q,Rp=c}if(H||X&&c-Cp>=110){Cp=c;let Q=ge.target;Re.target.position.copy(Q),Re.position.set(Q.x-1200,Q.y+2100,Q.z-1300),Zt("#north-arrow").style.transform=`rotate(${-mu()}deg)`,Zt("#scene-status").textContent=L<350?"\u5EFA\u7B51\u8FD1\u666F \xB7 \u7EC6\u90E8\u590D\u539F":L<2100?"\u4E5D\u534E\u5C71\u8857\u533A \xB7 \u62D6\u52A8\u73AF\u770B":DS.matches?"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u53CC\u6307\u7F29\u653E";let q=L*2*Math.tan(43*Math.PI/360)/innerHeight*80;Zt("#scale-line").textContent=q>1e3?`${(q/1e3).toFixed(1)} km`:`${Math.round(q/10)*10||5} m`}$t(),d.render(zt,kt);let U=oi?.updateLabels(c);(X||H||U||ql)&&Tp(),st=ql=!1,Lp.copy(kt.matrixWorld),Ip.copy(kt.projectionMatrix),++b1===30&&console.info("Map verification",JSON.stringify(window.mapDiagnostics))}Wo=!0,Kd(),nc(1),Zt("#loading").classList.add("done"),setTimeout(()=>{Zt("#loading").hidden=!0,document.body.classList.contains("map-chrome-hidden")||r1.start()},700),requestAnimationFrame(Op),window.mapDiagnostics={version:t.version,buildings:t.stats.buildings,places:sr.length,businesses:t.stats.businesses,trees:zl.length,bamboo:su.length,roads:t.roads.length,coordinateSystem:t.geo.crs,randomHouses:0,detailModel:"mapped footprints + area-rule facades; only \u5C45\u4E4B\u6797 named among businesses",signs:0,lanterns:zn.length,get drawCalls(){return d.info.render.calls},get frames(){return d.info.render.frame},get pixelRatio(){return d.getPixelRatio()},get quality(){return Ir[di].name+(xr?"-":"")},get tier(){return di},get frameMs(){return Math.round(Ka*10)/10},get triangles(){return d.info.render.triangles},get visibleLabels(){return Gl},get resolutionLimit(){return A.limit},get idleResolution(){return M},get spatialMode(){return lu.some(c=>c.near)?"near":"far"},get labelPasses(){return pt},get labelSelections(){return Ut},get labelCovers(){return ot.map(c=>c.map(Math.round))},get coverMeasures(){return yt},get animationUpdates(){return Pp}}}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
