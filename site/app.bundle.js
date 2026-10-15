var qr=i=>String(i??"").normalize("NFKC").toLowerCase().replace(/[\s()（）·.,，。\-_/]+/g,""),im=[["toilet",["\u516C\u5171\u5395\u6240","\u516C\u5395","\u5395\u6240","\u536B\u751F\u95F4","\u6D17\u624B\u95F4","wc"],i=>i.k==="\u516C\u5171\u5395\u6240"],["cable",["\u7D22\u9053","\u7F06\u8F66"],i=>i.category==="transport"&&/索道|缆车/.test(i.n)||i.k==="cable-car"],["bus",["\u666F\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u7AD9","\u5BA2\u8FD0\u7AD9","\u5DF4\u58EB\u7AD9","\u4E58\u8F66\u5904","\u8F66\u7AD9"],i=>i.category==="transport"&&/bus/.test(i.k)],["visitor",["\u6E38\u5BA2\u670D\u52A1\u5206\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3","\u6E38\u5BA2\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u7AD9"],i=>i.k==="\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3"],["ticket",["\u552E\u7968\u5904","\u552E\u7968\u70B9","\u552E\u7968\u4EAD","\u7968\u52A1"],i=>/售票/.test([i.n,...i.aliases||[]].join(" "))],["parking",["\u505C\u8F66\u573A","\u505C\u8F66\u5904","\u505C\u8F66\u4F4D","\u505C\u8F66"],i=>i.category==="service"&&/停车场|car park/.test(i.k)],["temple",["\u5BFA\u5E99","\u5BFA\u9662"],i=>i.category==="temple"],["hotel",["\u4F4F\u5BBF","\u9152\u5E97","\u65C5\u9986","\u65C5\u5E97"],i=>i.category==="hotel"],["guesthouse",["\u6C11\u5BBF","\u5BA2\u6808"],i=>i.category==="hotel"&&/民宿|客栈/.test(i.n+(i.k||""))],["sight",["\u666F\u70B9","\u666F\u89C2"],i=>["sight","nature"].includes(i.category)],["nature",["\u81EA\u7136\u666F\u89C2","\u5C71\u6C34\u666F\u89C2","\u5C71\u6C34"],i=>i.category==="nature"],["village",["\u6751\u843D","\u6751\u5E84","\u5730\u540D","\u793E\u533A"],i=>i.category==="village"],["service",["\u516C\u5171\u8BBE\u65BD","\u516C\u5171\u670D\u52A1"],i=>["service","transport"].includes(i.category)],["transport",["\u4EA4\u901A","\u4EA4\u901A\u8BBE\u65BD"],i=>i.category==="transport"]],Ax=im.flatMap(([i,t])=>t.map(e=>({term:qr(e),id:i}))).sort((i,t)=>t.term.length-i.term.length);function Rx(i){let t=[];for(let e of String(i??"").normalize("NFKC").toLowerCase().trim().split(/\s+/)){let n=qr(e),s="";for(;n;){let r=Ax.find(a=>n.startsWith(a.term));r?(s&&t.push({text:s}),s="",t.push({group:r.id}),n=n.slice(r.term.length)):(s+=n[0],n=n.slice(1))}s&&t.push({text:s})}return t}function sm(i){let t=new Set,e=[];for(let a of i){if(!a.n||!Number.isFinite(a.x)||!Number.isFinite(a.z))continue;let o=a.placeId||a.n;if(t.has(o))continue;t.add(o);let c=[a.n,a.displayName].filter(Boolean).map(qr),h=[a.shortName,...a.aliases||[],a.viewing?.name].filter(Boolean).map(qr),u=[...c,...h,a.address,a.zone,a.k].filter(Boolean).map(qr),f=new Set(im.filter(([,,d])=>d(a)).map(([d])=>d));e.push({place:a,names:c,aliases:h,texts:u,groups:f})}let n=null,s=new Map;function r(a){let o=String(a??"");if(o===n||(n=o,s=new Map,o.length>200))return s;let c=qr(a),h=Rx(a);for(let u of e){let f=-1;if(!String(a??"").trim())f=0;else if(!c)f=-1;else if(u.names.includes(c))f=1e3;else if(u.aliases.includes(c))f=900;else if(h.length&&h.every(d=>d.group?u.groups.has(d.group):u.texts.some(m=>m.includes(d.text)))){let d=h.filter(m=>m.text);f=u.names.some(m=>m.startsWith(c))?800:u.names.some(m=>m.includes(c))?700:u.aliases.some(m=>m.includes(c))?600:d.some(m=>u.names.some(y=>y.includes(m.text)))?500:d.some(m=>u.aliases.some(y=>y.includes(m.text)))?400:200}s.set(u.place,f)}return s}return{score(a,o){return r(o).get(a)??-1},search(a,{accept:o=()=>!0}={}){let c=r(a);return e.filter(h=>c.get(h.place)>=0&&o(h.place)).sort((h,u)=>c.get(u.place)-c.get(h.place)||(u.place.featured?1:0)-(h.place.featured?1:0)||(h.place.p??99)-(u.place.p??99)||h.place.n.localeCompare(u.place.n,"zh-CN")).map(h=>h.place)}}}function rm(i,t,{delay:e=90}={}){let n=!1,s,r=()=>{clearTimeout(s),s=void 0},a=()=>{r(),n||t(i.value.trim())},o=u=>{r(),!(n||u?.isComposing)&&(s=setTimeout(a,e))},c=()=>{n=!0,r()},h=()=>{n=!1,o()};return i.addEventListener("input",o),i.addEventListener("compositionstart",c),i.addEventListener("compositionend",h),{flush:a,destroy(){r(),i.removeEventListener("input",o),i.removeEventListener("compositionstart",c),i.removeEventListener("compositionend",h)}}}function om(i){let t=1/0,e=-1/0;for(let n=0;n<i.length;n++)i[n]<t&&(t=i[n]),i[n]>e&&(e=i[n]);return{min:t,max:e}}var am={"\u516C\u5395\uFF08\u4E09\u89D2\u6D32\u8F66\u7AD9\u505C\u8F66\u573A\u65C1\uFF09":609946470,"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":609892484,"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":609980796,"\u516C\u5171\u5395\u6240(AH-CIZ-0666)":609909660},Cx={"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":"facility:toilet-dongya","\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":"facility:toilet-huxingshan",\u864E\u5F62\u5C71\u8F66\u7AD9:"transport:huxingshan-station"},pl=i=>Cx[i]||`place:${i}`,lm="\u4E1A\u4E3B\u6307\u8BA4 \xB7 \u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E";function cm(i){i.places.some(e=>e.n==="\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09")||i.places.push({n:"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09",shortName:"\u516C\u5395",category:"service",k:"\u516C\u5171\u5395\u6240",p:3,zone:"\u4E5D\u534E\u8857\uFF08\u9547\u533A\uFF09",x:-1424,z:-17,lon:117.8115+-1424/95950,lat:30.482- -17/110900,address:"\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1",quality:"owner_reported",src:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09",sources:[{name:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09\uFF0C\u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E",url:""}],sourceFamilies:["owner"],coordinateMethod:"\u6A21\u578B\u5E73\u9762\u5750\u6807\u6309\u9879\u76EE\u6295\u5F71\u6362\u7B97\u4E3A\u8FD1\u4F3C WGS84",modelQuality:"schematic",note:"\u8BBE\u65BD\u7531\u4E1A\u4E3B\u6307\u8BA4\uFF1B\u4F4D\u7F6E\u53CA\u5F53\u524D\u5F00\u653E\u72B6\u6001\u672A\u72EC\u7ACB\u6838\u5B9E\u3002",searchable:!0});let t=i.places.find(e=>e.n==="\u864E\u5F62\u5C71\u8F66\u7AD9");t&&(t.aliases=[...new Set([...t.aliases||[],"\u864E\u5F62\u5C71\u8F66\u7AD9\u552E\u7968\u5904","\u864E\u5F62\u5C71\u552E\u7968\u5904"])]);for(let e of i.places)e.placeId=pl(e.n);return i.places}function hm(i,t,e){for(let n=i;n;n=n.parent){if(n.userData?.placeId)return t.get(n.userData.placeId);if(n.userData?.landmark&&e.has(n.userData.landmark))return e.get(n.userData.landmark)}}function um(i,t){if(i?.style==="temple")for(let e of[i.name,i.precinct,i.templeGuess]){let n=t.get(e);if(n?.category==="temple")return n}}function fm(i,t,e,n){for(let s=i;s;s=s.parent){if(s.userData?.buildingId)return n.get(s.userData.buildingId);let r=s.userData?.triangleIds?.[t];if(r!==void 0)return e[r]}}var zo={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ko={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Px=0,dm=1,Lx=2;var J0=1,vd=2,Rr=3,io=0,ms=1,mn=2;var to=0,Ra=1,pm=2,mm=3,gm=4,Ix=5,Ao=100,Dx=101,Ux=102,xm=103,ym=104,Nx=200,Ox=201,Fx=202,Bx=203,Pf=204,Lf=205,zx=206,kx=207,Hx=208,Vx=209,Gx=210,Wx=211,Xx=212,qx=213,Yx=214,$x=0,Zx=1,Jx=2,Jc=3,jx=4,Kx=5,Qx=6,ty=7,Md=0,ey=1,ny=2,eo=0,iy=1,sy=2,ry=3,bd=4,oy=5,ay=6;var j0=300,La=301,Ia=302,If=303,Df=304,Hh=306,so=1e3,js=1001,Uf=1002,Ai=1003,_m=1004;var Zu=1005;var ps=1006,ly=1007;var Al=1008;var no=1009,cy=1010,hy=1011,Sd=1012,K0=1013,Kr=1014,Qr=1015,Rl=1016,Q0=1017,tg=1018,Co=1020,uy=1021,Ks=1023,fy=1024,dy=1025,Po=1026,Da=1027,py=1028,eg=1029,my=1030,ng=1031,ig=1033,Ju=33776,ju=33777,Ku=33778,Qu=33779,vm=35840,Mm=35841,bm=35842,Sm=35843,sg=36196,Em=37492,wm=37496,Tm=37808,Am=37809,Rm=37810,Cm=37811,Pm=37812,Lm=37813,Im=37814,Dm=37815,Um=37816,Nm=37817,Om=37818,Fm=37819,Bm=37820,zm=37821,tf=36492,km=36494,Hm=36495,gy=36283,Vm=36284,Gm=36285,Wm=36286;var jc=2300,Kc=2301,ef=2302,Xm=2400,qm=2401,Ym=2402;var rg=3e3,Lo=3001,xy=3200,yy=3201,Vh=0,_y=1,Fs="",On="srgb",Pr="srgb-linear",Ed="display-p3",Gh="display-p3-linear",Qc="linear",ai="srgb",th="rec709",eh="p3";var aa=7680;var $m=519,vy=512,My=513,by=514,og=515,Sy=516,Ey=517,wy=518,Ty=519,Nf=35044;var Zm="300 es",Of=1035,Cr=2e3,nh=2001,mr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jm=1234567,Ml=Math.PI/180,Cl=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ki[i&255]+Ki[i>>8&255]+Ki[i>>16&255]+Ki[i>>24&255]+"-"+Ki[t&255]+Ki[t>>8&255]+"-"+Ki[t>>16&15|64]+Ki[t>>24&255]+"-"+Ki[e&63|128]+Ki[e>>8&255]+"-"+Ki[e>>16&255]+Ki[e>>24&255]+Ki[n&255]+Ki[n>>8&255]+Ki[n>>16&255]+Ki[n>>24&255]).toLowerCase()}function Ri(i,t,e){return Math.max(t,Math.min(e,i))}function wd(i,t){return(i%t+t)%t}function Ay(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ry(i,t,e){return i!==t?(e-i)/(t-i):0}function bl(i,t,e){return(1-e)*i+e*t}function Cy(i,t,e,n){return bl(i,t,1-Math.exp(-e*n))}function Py(i,t=1){return t-Math.abs(wd(i,t*2)-t)}function Ly(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Iy(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Dy(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Uy(i,t){return i+Math.random()*(t-i)}function Ny(i){return i*(.5-Math.random())}function Oy(i){i!==void 0&&(Jm=i);let t=Jm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Fy(i){return i*Ml}function By(i){return i*Cl}function Ff(i){return(i&i-1)===0&&i!==0}function zy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ky(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),h=r((t+n)/2),u=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),m=r((n-t)/2),y=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*f,c*d,o*h);break;case"YZY":i.set(c*d,o*u,c*f,o*h);break;case"ZXZ":i.set(c*f,c*d,o*u,o*h);break;case"XZX":i.set(o*u,c*y,c*m,o*h);break;case"YXY":i.set(c*m,o*u,c*y,o*h);break;case"ZYZ":i.set(c*y,c*m,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Wh={DEG2RAD:Ml,RAD2DEG:Cl,generateUUID:pr,clamp:Ri,euclideanModulo:wd,mapLinear:Ay,inverseLerp:Ry,lerp:bl,damp:Cy,pingpong:Py,smoothstep:Ly,smootherstep:Iy,randInt:Dy,randFloat:Uy,randFloatSpread:Ny,seededRandom:Oy,degToRad:Fy,radToDeg:By,isPowerOfTwo:Ff,ceilPowerOfTwo:zy,floorPowerOfTwo:ih,setQuaternionFromProperEuler:ky,normalize:Gn,denormalize:dr},de=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class i{constructor(t,e,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],u=n[4],f=n[7],d=n[2],m=n[5],y=n[8],v=s[0],p=s[3],x=s[6],R=s[1],M=s[4],A=s[7],C=s[2],T=s[5],I=s[8];return r[0]=a*v+o*R+c*C,r[3]=a*p+o*M+c*T,r[6]=a*x+o*A+c*I,r[1]=h*v+u*R+f*C,r[4]=h*p+u*M+f*T,r[7]=h*x+u*A+f*I,r[2]=d*v+m*R+y*C,r[5]=d*p+m*M+y*T,r[8]=d*x+m*A+y*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],f=u*a-o*h,d=o*c-u*r,m=h*r-a*c,y=e*f+n*d+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return t[0]=f*v,t[1]=(s*h-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(nf.makeScale(t,e)),this}rotate(t){return this.premultiply(nf.makeRotation(-t)),this}translate(t,e){return this.premultiply(nf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nf=new En;function ag(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sh(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hy(){let i=sh("canvas");return i.style.display="block",i}var jm={};function Sl(i){i in jm||(jm[i]=!0,console.warn(i))}var Km=new En().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Qm=new En().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mc={[Pr]:{transfer:Qc,primaries:th,toReference:i=>i,fromReference:i=>i},[On]:{transfer:ai,primaries:th,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Gh]:{transfer:Qc,primaries:eh,toReference:i=>i.applyMatrix3(Qm),fromReference:i=>i.applyMatrix3(Km)},[Ed]:{transfer:ai,primaries:eh,toReference:i=>i.convertSRGBToLinear().applyMatrix3(Qm),fromReference:i=>i.applyMatrix3(Km).convertLinearToSRGB()}},Vy=new Set([Pr,Gh]),Wn={enabled:!0,_workingColorSpace:Pr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Vy.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Mc[t].toReference,s=Mc[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Mc[i].primaries},getTransfer:function(i){return i===Fs?Qc:Mc[i].transfer}};function Ca(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sf(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var la,rh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{la===void 0&&(la=sh("canvas")),la.width=t.width,la.height=t.height;let n=la.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=la}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sh("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ca(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ca(e[n]/255)*255):e[n]=Ca(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gy=0,oh=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=pr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rf(s[a].image)):r.push(rf(s[a]))}else r=rf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function rf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wy=0,Ts=class i extends mr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=js,s=js,r=ps,a=Al,o=Ks,c=no,h=i.DEFAULT_ANISOTROPY,u=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=pr(),this.name="",this.source=new oh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new En,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Sl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===Lo?On:Fs),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==j0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case so:t.x=t.x-Math.floor(t.x);break;case js:t.x=t.x<0?0:1;break;case Uf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case so:t.y=t.y-Math.floor(t.y);break;case js:t.y=t.y<0?0:1;break;case Uf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Sl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===On?Lo:rg}set encoding(t){Sl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Lo?On:Fs}};Ts.DEFAULT_IMAGE=null;Ts.DEFAULT_MAPPING=j0;Ts.DEFAULT_ANISOTROPY=1;var Fn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],f=c[8],d=c[1],m=c[5],y=c[9],v=c[2],p=c[6],x=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(y-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(y+p)<.1&&Math.abs(h+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,A=(m+1)/2,C=(x+1)/2,T=(u+d)/4,I=(f+v)/4,Y=(y+p)/4;return M>A&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=I/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=T/s,r=Y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=I/r,s=Y/r),this.set(n,s,r,e),this}let R=Math.sqrt((p-y)*(p-y)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(R)<.001&&(R=1),this.x=(p-y)/R,this.y=(f-v)/R,this.z=(d-u)/R,this.w=Math.acos((h+m+x-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bf=class extends mr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fn(0,0,t,e),this.scissorTest=!1,this.viewport=new Fn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(Sl("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Lo?On:Fs),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ps,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ts(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new oh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class extends Bf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ah=class extends Ts{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zf=class extends Ts{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ai,this.minFilter=Ai,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],u=n[s+2],f=n[s+3],d=r[a+0],m=r[a+1],y=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=m,t[e+2]=y,t[e+3]=v;return}if(f!==v||c!==d||h!==m||u!==y){let p=1-o,x=c*d+h*m+u*y+f*v,R=x>=0?1:-1,M=1-x*x;if(M>Number.EPSILON){let C=Math.sqrt(M),T=Math.atan2(C,x*R);p=Math.sin(p*T)/C,o=Math.sin(o*T)/C}let A=o*R;if(c=c*p+d*A,h=h*p+m*A,u=u*p+y*A,f=f*p+v*A,p===1-o){let C=1/Math.sqrt(c*c+h*h+u*u+f*f);c*=C,h*=C,u*=C,f*=C}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a],d=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+u*f+c*m-h*d,t[e+1]=c*y+u*d+h*f-o*m,t[e+2]=h*y+u*m+o*d-c*f,t[e+3]=u*y-o*f-c*d-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(s/2),f=o(r/2),d=c(n/2),m=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=d*u*f+h*m*y,this._y=h*m*f-d*u*y,this._z=h*u*y+d*m*f,this._w=h*u*f-d*m*y;break;case"YXZ":this._x=d*u*f+h*m*y,this._y=h*m*f-d*u*y,this._z=h*u*y-d*m*f,this._w=h*u*f+d*m*y;break;case"ZXY":this._x=d*u*f-h*m*y,this._y=h*m*f+d*u*y,this._z=h*u*y+d*m*f,this._w=h*u*f-d*m*y;break;case"ZYX":this._x=d*u*f-h*m*y,this._y=h*m*f+d*u*y,this._z=h*u*y-d*m*f,this._w=h*u*f+d*m*y;break;case"YZX":this._x=d*u*f+h*m*y,this._y=h*m*f+d*u*y,this._z=h*u*y-d*m*f,this._w=h*u*f-d*m*y;break;case"XZY":this._x=d*u*f-h*m*y,this._y=h*m*f-d*u*y,this._z=h*u*y+d*m*f,this._w=h*u*f+d*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],u=e[6],f=e[10],d=n+o+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ri(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-n*h,this._z=r*u+a*h+n*c-s*o,this._w=a*u-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),f=Math.sin((1-e)*u)/h,d=Math.sin(e*u)/h;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(t0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(t0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*h+a*f-o*u,this.y=n+c*u+o*h-r*f,this.z=s+c*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return of.copy(this).projectOnVector(t),this.sub(of)}reflect(t){return this.sub(of.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ri(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},of=new G,t0=new gs,ts=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ys.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ys.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ys.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ys):Ys.fromBufferAttribute(r,a),Ys.applyMatrix4(t.matrixWorld),this.expandByPoint(Ys);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bc.copy(n.boundingBox)),bc.applyMatrix4(t.matrixWorld),this.union(bc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Ys),Ys.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ml),Sc.subVectors(this.max,ml),ca.subVectors(t.a,ml),ha.subVectors(t.b,ml),ua.subVectors(t.c,ml),Yr.subVectors(ha,ca),$r.subVectors(ua,ha),bo.subVectors(ca,ua);let e=[0,-Yr.z,Yr.y,0,-$r.z,$r.y,0,-bo.z,bo.y,Yr.z,0,-Yr.x,$r.z,0,-$r.x,bo.z,0,-bo.x,-Yr.y,Yr.x,0,-$r.y,$r.x,0,-bo.y,bo.x,0];return!af(e,ca,ha,ua,Sc)||(e=[1,0,0,0,1,0,0,0,1],!af(e,ca,ha,ua,Sc))?!1:(Ec.crossVectors(Yr,$r),e=[Ec.x,Ec.y,Ec.z],af(e,ca,ha,ua,Sc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ys).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ys).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Sr=[new G,new G,new G,new G,new G,new G,new G,new G],Ys=new G,bc=new ts,ca=new G,ha=new G,ua=new G,Yr=new G,$r=new G,bo=new G,ml=new G,Sc=new G,Ec=new G,So=new G;function af(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){So.fromArray(i,r);let o=s.x*Math.abs(So.x)+s.y*Math.abs(So.y)+s.z*Math.abs(So.z),c=t.dot(So),h=e.dot(So),u=n.dot(So);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var Xy=new ts,gl=new G,lf=new G,xs=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Xy.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gl.subVectors(t,this.center);let e=gl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(gl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gl.copy(t.center).add(lf)),this.expandByPoint(gl.copy(t.center).sub(lf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Er=new G,cf=new G,wc=new G,Zr=new G,hf=new G,Tc=new G,uf=new G,Io=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Er)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Er.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Er.copy(this.origin).addScaledVector(this.direction,e),Er.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cf.copy(t).add(e).multiplyScalar(.5),wc.copy(e).sub(t).normalize(),Zr.copy(this.origin).sub(cf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wc),o=Zr.dot(this.direction),c=-Zr.dot(wc),h=Zr.lengthSq(),u=Math.abs(1-a*a),f,d,m,y;if(u>0)if(f=a*c-o,d=a*o-c,y=r*u,f>=0)if(d>=-y)if(d<=y){let v=1/u;f*=v,d*=v,m=f*(f+a*d+2*o)+d*(a*f+d+2*c)+h}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+h;else d<=-y?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+h):d<=y?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+h):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+h);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(cf).addScaledVector(wc,d),m}intersectSphere(t,e){Er.subVectors(t.center,this.origin);let n=Er.dot(this.direction),s=Er.dot(Er)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Er)!==null}intersectTriangle(t,e,n,s,r){hf.subVectors(e,t),Tc.subVectors(n,t),uf.crossVectors(hf,Tc);let a=this.direction.dot(uf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Zr.subVectors(this.origin,t);let c=o*this.direction.dot(Tc.crossVectors(Zr,Tc));if(c<0)return null;let h=o*this.direction.dot(hf.cross(Zr));if(h<0||c+h>a)return null;let u=-o*Zr.dot(uf);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class i{constructor(t,e,n,s,r,a,o,c,h,u,f,d,m,y,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,u,f,d,m,y,v,p)}set(t,e,n,s,r,a,o,c,h,u,f,d,m,y,v,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=h,x[6]=u,x[10]=f,x[14]=d,x[3]=m,x[7]=y,x[11]=v,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/fa.setFromMatrixColumn(t,0).length(),r=1/fa.setFromMatrixColumn(t,1).length(),a=1/fa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,m=a*f,y=o*u,v=o*f;e[0]=c*u,e[4]=-c*f,e[8]=h,e[1]=m+y*h,e[5]=d-v*h,e[9]=-o*c,e[2]=v-d*h,e[6]=y+m*h,e[10]=a*c}else if(t.order==="YXZ"){let d=c*u,m=c*f,y=h*u,v=h*f;e[0]=d+v*o,e[4]=y*o-m,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-y,e[6]=v+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*u,m=c*f,y=h*u,v=h*f;e[0]=d-v*o,e[4]=-a*f,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*u,m=a*f,y=o*u,v=o*f;e[0]=c*u,e[4]=y*h-m,e[8]=d*h+v,e[1]=c*f,e[5]=v*h+d,e[9]=m*h-y,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,m=a*h,y=o*c,v=o*h;e[0]=c*u,e[4]=v-d*f,e[8]=y*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=m*f+y,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*c,m=a*h,y=o*c,v=o*h;e[0]=c*u,e[4]=-f,e[8]=h*u,e[1]=d*f+v,e[5]=a*u,e[9]=m*f-y,e[2]=y*f-m,e[6]=o*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qy,t,Yy)}lookAt(t,e,n){let s=this.elements;return Es.subVectors(t,e),Es.lengthSq()===0&&(Es.z=1),Es.normalize(),Jr.crossVectors(n,Es),Jr.lengthSq()===0&&(Math.abs(n.z)===1?Es.x+=1e-4:Es.z+=1e-4,Es.normalize(),Jr.crossVectors(n,Es)),Jr.normalize(),Ac.crossVectors(Es,Jr),s[0]=Jr.x,s[4]=Ac.x,s[8]=Es.x,s[1]=Jr.y,s[5]=Ac.y,s[9]=Es.y,s[2]=Jr.z,s[6]=Ac.z,s[10]=Es.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],u=n[1],f=n[5],d=n[9],m=n[13],y=n[2],v=n[6],p=n[10],x=n[14],R=n[3],M=n[7],A=n[11],C=n[15],T=s[0],I=s[4],Y=s[8],P=s[12],E=s[1],ot=s[5],vt=s[9],Ft=s[13],$=s[2],ht=s[6],tt=s[10],at=s[14],At=s[3],xt=s[7],Nt=s[11],re=s[15];return r[0]=a*T+o*E+c*$+h*At,r[4]=a*I+o*ot+c*ht+h*xt,r[8]=a*Y+o*vt+c*tt+h*Nt,r[12]=a*P+o*Ft+c*at+h*re,r[1]=u*T+f*E+d*$+m*At,r[5]=u*I+f*ot+d*ht+m*xt,r[9]=u*Y+f*vt+d*tt+m*Nt,r[13]=u*P+f*Ft+d*at+m*re,r[2]=y*T+v*E+p*$+x*At,r[6]=y*I+v*ot+p*ht+x*xt,r[10]=y*Y+v*vt+p*tt+x*Nt,r[14]=y*P+v*Ft+p*at+x*re,r[3]=R*T+M*E+A*$+C*At,r[7]=R*I+M*ot+A*ht+C*xt,r[11]=R*Y+M*vt+A*tt+C*Nt,r[15]=R*P+M*Ft+A*at+C*re,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],u=t[2],f=t[6],d=t[10],m=t[14],y=t[3],v=t[7],p=t[11],x=t[15];return y*(+r*c*f-s*h*f-r*o*d+n*h*d+s*o*m-n*c*m)+v*(+e*c*m-e*h*d+r*a*d-s*a*m+s*h*u-r*c*u)+p*(+e*h*f-e*o*m-r*a*f+n*a*m+r*o*u-n*h*u)+x*(-s*o*u-e*c*f+e*o*d+s*a*f-n*a*d+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],f=t[9],d=t[10],m=t[11],y=t[12],v=t[13],p=t[14],x=t[15],R=f*p*h-v*d*h+v*c*m-o*p*m-f*c*x+o*d*x,M=y*d*h-u*p*h-y*c*m+a*p*m+u*c*x-a*d*x,A=u*v*h-y*f*h+y*o*m-a*v*m-u*o*x+a*f*x,C=y*f*c-u*v*c-y*o*d+a*v*d+u*o*p-a*f*p,T=e*R+n*M+s*A+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=R*I,t[1]=(v*d*r-f*p*r-v*s*m+n*p*m+f*s*x-n*d*x)*I,t[2]=(o*p*r-v*c*r+v*s*h-n*p*h-o*s*x+n*c*x)*I,t[3]=(f*c*r-o*d*r-f*s*h+n*d*h+o*s*m-n*c*m)*I,t[4]=M*I,t[5]=(u*p*r-y*d*r+y*s*m-e*p*m-u*s*x+e*d*x)*I,t[6]=(y*c*r-a*p*r-y*s*h+e*p*h+a*s*x-e*c*x)*I,t[7]=(a*d*r-u*c*r+u*s*h-e*d*h-a*s*m+e*c*m)*I,t[8]=A*I,t[9]=(y*f*r-u*v*r-y*n*m+e*v*m+u*n*x-e*f*x)*I,t[10]=(a*v*r-y*o*r+y*n*h-e*v*h-a*n*x+e*o*x)*I,t[11]=(u*o*r-a*f*r-u*n*h+e*f*h+a*n*m-e*o*m)*I,t[12]=C*I,t[13]=(u*v*s-y*f*s+y*n*d-e*v*d-u*n*p+e*f*p)*I,t[14]=(y*o*s-a*v*s-y*n*c+e*v*c+a*n*p-e*o*p)*I,t[15]=(a*f*s-u*o*s+u*n*c-e*f*c-a*n*d+e*o*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+n,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,u=a+a,f=o+o,d=r*h,m=r*u,y=r*f,v=a*u,p=a*f,x=o*f,R=c*h,M=c*u,A=c*f,C=n.x,T=n.y,I=n.z;return s[0]=(1-(v+x))*C,s[1]=(m+A)*C,s[2]=(y-M)*C,s[3]=0,s[4]=(m-A)*T,s[5]=(1-(d+x))*T,s[6]=(p+R)*T,s[7]=0,s[8]=(y+M)*I,s[9]=(p-R)*I,s[10]=(1-(d+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=fa.set(s[0],s[1],s[2]).length(),a=fa.set(s[4],s[5],s[6]).length(),o=fa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$s.copy(this);let h=1/r,u=1/a,f=1/o;return $s.elements[0]*=h,$s.elements[1]*=h,$s.elements[2]*=h,$s.elements[4]*=u,$s.elements[5]*=u,$s.elements[6]*=u,$s.elements[8]*=f,$s.elements[9]*=f,$s.elements[10]*=f,e.setFromRotationMatrix($s),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Cr){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,y;if(o===Cr)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===nh)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cr){let c=this.elements,h=1/(e-t),u=1/(n-s),f=1/(a-r),d=(e+t)*h,m=(n+s)*u,y,v;if(o===Cr)y=(a+r)*f,v=-2*f;else if(o===nh)y=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fa=new G,$s=new Un,qy=new G(0,0,0),Yy=new G(1,1,1),Jr=new G,Ac=new G,Es=new G,e0=new Un,n0=new gs,lh=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],f=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ri(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ri(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ri(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ri(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ri(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ri(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return e0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(e0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return n0.setFromEuler(this),this.setFromQuaternion(n0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};lh.DEFAULT_ORDER="XYZ";var Pl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$y=0,i0=new G,da=new gs,wr=new Un,Rc=new G,xl=new G,Zy=new G,Jy=new gs,s0=new G(1,0,0),r0=new G(0,1,0),o0=new G(0,0,1),jy={type:"added"},Ky={type:"removed"},xi=class i extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$y++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new lh,n=new gs,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Un},normalMatrix:{value:new En}}),this.matrix=new Un,this.matrixWorld=new Un,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.multiply(da),this}rotateOnWorldAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.premultiply(da),this}rotateX(t){return this.rotateOnAxis(s0,t)}rotateY(t){return this.rotateOnAxis(r0,t)}rotateZ(t){return this.rotateOnAxis(o0,t)}translateOnAxis(t,e){return i0.copy(t).applyQuaternion(this.quaternion),this.position.add(i0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(s0,t)}translateY(t){return this.translateOnAxis(r0,t)}translateZ(t){return this.translateOnAxis(o0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rc.copy(t):Rc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wr.lookAt(xl,Rc,this.up):wr.lookAt(Rc,xl,this.up),this.quaternion.setFromRotationMatrix(wr),s&&(wr.extractRotation(s.matrixWorld),da.setFromRotationMatrix(wr),this.quaternion.premultiply(da.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(jy)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ky)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wr.multiply(t.parent.matrixWorld)),t.applyMatrix4(wr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,t,Zy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xl,Jy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xi.DEFAULT_UP=new G(0,1,0);xi.DEFAULT_MATRIX_AUTO_UPDATE=!0;xi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zs=new G,Tr=new G,ff=new G,Ar=new G,pa=new G,ma=new G,a0=new G,df=new G,pf=new G,mf=new G,Cc=!1,Ea=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zs.subVectors(t,e),s.cross(Zs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zs.subVectors(s,e),Tr.subVectors(n,e),ff.subVectors(t,e);let a=Zs.dot(Zs),o=Zs.dot(Tr),c=Zs.dot(ff),h=Tr.dot(Tr),u=Tr.dot(ff),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,m=(h*c-o*u)*d,y=(a*u-o*c)*d;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ar)===null?!1:Ar.x>=0&&Ar.y>=0&&Ar.x+Ar.y<=1}static getUV(t,e,n,s,r,a,o,c){return Cc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cc=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Ar)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ar.x),c.addScaledVector(a,Ar.y),c.addScaledVector(o,Ar.z),c)}static isFrontFacing(t,e,n,s){return Zs.subVectors(n,e),Tr.subVectors(t,e),Zs.cross(Tr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zs.subVectors(this.c,this.b),Tr.subVectors(this.a,this.b),Zs.cross(Tr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Cc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Cc=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;pa.subVectors(s,n),ma.subVectors(r,n),df.subVectors(t,n);let c=pa.dot(df),h=ma.dot(df);if(c<=0&&h<=0)return e.copy(n);pf.subVectors(t,s);let u=pa.dot(pf),f=ma.dot(pf);if(u>=0&&f<=u)return e.copy(s);let d=c*f-u*h;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(pa,a);mf.subVectors(t,r);let m=pa.dot(mf),y=ma.dot(mf);if(y>=0&&m<=y)return e.copy(r);let v=m*h-c*y;if(v<=0&&h>=0&&y<=0)return o=h/(h-y),e.copy(n).addScaledVector(ma,o);let p=u*y-m*f;if(p<=0&&f-u>=0&&m-y>=0)return a0.subVectors(r,s),o=(f-u)/(f-u+(m-y)),e.copy(s).addScaledVector(a0,o);let x=1/(p+v+d);return a=v*x,o=d*x,e.copy(n).addScaledVector(pa,a).addScaledVector(ma,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function gf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Wn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Wn.workingColorSpace){if(t=wd(t,1),e=Ri(e,0,1),n=Ri(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=gf(a,r,t+1/3),this.g=gf(a,r,t),this.b=gf(a,r,t-1/3)}return Wn.toWorkingColorSpace(this,s),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=lg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ca(t.r),this.g=Ca(t.g),this.b=Ca(t.b),this}copyLinearToSRGB(t){return this.r=sf(t.r),this.g=sf(t.g),this.b=sf(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return Wn.fromWorkingColorSpace(Qi.copy(this),t),Math.round(Ri(Qi.r*255,0,255))*65536+Math.round(Ri(Qi.g*255,0,255))*256+Math.round(Ri(Qi.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wn.workingColorSpace){Wn.fromWorkingColorSpace(Qi.copy(this),e);let n=Qi.r,s=Qi.g,r=Qi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Wn.workingColorSpace){return Wn.fromWorkingColorSpace(Qi.copy(this),e),t.r=Qi.r,t.g=Qi.g,t.b=Qi.b,t}getStyle(t=On){Wn.fromWorkingColorSpace(Qi.copy(this),t);let e=Qi.r,n=Qi.g,s=Qi.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(jr),this.setHSL(jr.h+t,jr.s+e,jr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jr),t.getHSL(Pc);let n=bl(jr.h,Pc.h,e),s=bl(jr.s,Pc.s,e),r=bl(jr.l,Pc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qi=new fn;fn.NAMES=lg;var Qy=0,gr=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qy++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=Ra,this.side=io,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pf,this.blendDst=Lf,this.blendEquation=Ao,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fn(0,0,0),this.blendAlpha=0,this.depthFunc=Jc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$m,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ra&&(n.blending=this.blending),this.side!==io&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pf&&(n.blendSrc=this.blendSrc),this.blendDst!==Lf&&(n.blendDst=this.blendDst),this.blendEquation!==Ao&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jc&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$m&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==aa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==aa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==aa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},cs=class extends gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ei=new G,Lc=new de,Yn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Qr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lc.fromBufferAttribute(this,e),Lc.applyMatrix3(t),this.setXY(e,Lc.x,Lc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyMatrix3(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyMatrix4(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.applyNormalMatrix(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ei.fromBufferAttribute(this,e),Ei.transformDirection(t),this.setXYZ(e,Ei.x,Ei.y,Ei.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nf&&(t.usage=this.usage),t}};var ch=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hh=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var t_=0,Os=new Un,xf=new xi,ga=new G,ws=new ts,yl=new ts,zi=new G,An=class i extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ag(t)?hh:ch)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new En().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Os.makeRotationFromQuaternion(t),this.applyMatrix4(Os),this}rotateX(t){return Os.makeRotationX(t),this.applyMatrix4(Os),this}rotateY(t){return Os.makeRotationY(t),this.applyMatrix4(Os),this}rotateZ(t){return Os.makeRotationZ(t),this.applyMatrix4(Os),this}translate(t,e,n){return Os.makeTranslation(t,e,n),this.applyMatrix4(Os),this}scale(t,e,n){return Os.makeScale(t,e,n),this.applyMatrix4(Os),this}lookAt(t){return xf.lookAt(t),xf.updateMatrix(),this.applyMatrix4(xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ke(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ws.setFromBufferAttribute(r),this.morphTargetsRelative?(zi.addVectors(this.boundingBox.min,ws.min),this.boundingBox.expandByPoint(zi),zi.addVectors(this.boundingBox.max,ws.max),this.boundingBox.expandByPoint(zi)):(this.boundingBox.expandByPoint(ws.min),this.boundingBox.expandByPoint(ws.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(ws.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];yl.setFromBufferAttribute(o),this.morphTargetsRelative?(zi.addVectors(ws.min,yl.min),ws.expandByPoint(zi),zi.addVectors(ws.max,yl.max),ws.expandByPoint(zi)):(ws.expandByPoint(yl.min),ws.expandByPoint(yl.max))}ws.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)zi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)zi.fromBufferAttribute(o,h),c&&(ga.fromBufferAttribute(t,h),zi.add(ga)),s=Math.max(s,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],u=[];for(let E=0;E<o;E++)h[E]=new G,u[E]=new G;let f=new G,d=new G,m=new G,y=new de,v=new de,p=new de,x=new G,R=new G;function M(E,ot,vt){f.fromArray(s,E*3),d.fromArray(s,ot*3),m.fromArray(s,vt*3),y.fromArray(a,E*2),v.fromArray(a,ot*2),p.fromArray(a,vt*2),d.sub(f),m.sub(f),v.sub(y),p.sub(y);let Ft=1/(v.x*p.y-p.x*v.y);isFinite(Ft)&&(x.copy(d).multiplyScalar(p.y).addScaledVector(m,-v.y).multiplyScalar(Ft),R.copy(m).multiplyScalar(v.x).addScaledVector(d,-p.x).multiplyScalar(Ft),h[E].add(x),h[ot].add(x),h[vt].add(x),u[E].add(R),u[ot].add(R),u[vt].add(R))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let E=0,ot=A.length;E<ot;++E){let vt=A[E],Ft=vt.start,$=vt.count;for(let ht=Ft,tt=Ft+$;ht<tt;ht+=3)M(n[ht+0],n[ht+1],n[ht+2])}let C=new G,T=new G,I=new G,Y=new G;function P(E){I.fromArray(r,E*3),Y.copy(I);let ot=h[E];C.copy(ot),C.sub(I.multiplyScalar(I.dot(ot))).normalize(),T.crossVectors(Y,ot);let Ft=T.dot(u[E])<0?-1:1;c[E*4]=C.x,c[E*4+1]=C.y,c[E*4+2]=C.z,c[E*4+3]=Ft}for(let E=0,ot=A.length;E<ot;++E){let vt=A[E],Ft=vt.start,$=vt.count;for(let ht=Ft,tt=Ft+$;ht<tt;ht+=3)P(n[ht+0]),P(n[ht+1]),P(n[ht+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let s=new G,r=new G,a=new G,o=new G,c=new G,h=new G,u=new G,f=new G;if(t)for(let d=0,m=t.count;d<m;d+=3){let y=t.getX(d+0),v=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,p),o.add(u),c.add(u),h.add(u),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zi.fromBufferAttribute(t,e),zi.normalize(),t.setXYZ(e,zi.x,zi.y,zi.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,f=o.normalized,d=new h.constructor(c.length*u),m=0,y=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*u;for(let x=0;x<u;x++)d[y++]=h[m++]}return new Yn(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let d=h[u],m=t(d,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let f=0,d=h.length;f<d;f++){let m=h[f];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},l0=new Un,Eo=new Io,Ic=new xs,c0=new G,xa=new G,ya=new G,_a=new G,yf=new G,Dc=new G,Uc=new de,Nc=new de,Oc=new de,h0=new G,u0=new G,f0=new G,Fc=new G,Bc=new G,Ze=class extends xi{constructor(t=new An,e=new cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Dc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=o[c],f=r[c];u!==0&&(yf.fromBufferAttribute(f,t),a?Dc.addScaledVector(yf,u):Dc.addScaledVector(yf.sub(e),u))}e.add(Dc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(r),Eo.copy(t.ray).recast(t.near),!(Ic.containsPoint(Eo.origin)===!1&&(Eo.intersectSphere(Ic,c0)===null||Eo.origin.distanceToSquared(c0)>(t.far-t.near)**2))&&(l0.copy(r).invert(),Eo.copy(t.ray).applyMatrix4(l0),!(n.boundingBox!==null&&Eo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Eo)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,v=d.length;y<v;y++){let p=d[y],x=a[p.materialIndex],R=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let A=R,C=M;A<C;A+=3){let T=o.getX(A),I=o.getX(A+1),Y=o.getX(A+2);s=zc(this,x,t,n,h,u,f,T,I,Y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=y,x=v;p<x;p+=3){let R=o.getX(p),M=o.getX(p+1),A=o.getX(p+2);s=zc(this,a,t,n,h,u,f,R,M,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,v=d.length;y<v;y++){let p=d[y],x=a[p.materialIndex],R=Math.max(p.start,m.start),M=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let A=R,C=M;A<C;A+=3){let T=A,I=A+1,Y=A+2;s=zc(this,x,t,n,h,u,f,T,I,Y),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let p=y,x=v;p<x;p+=3){let R=p,M=p+1,A=p+2;s=zc(this,a,t,n,h,u,f,R,M,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function e_(i,t,e,n,s,r,a,o){let c;if(t.side===ms?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===io,o),c===null)return null;Bc.copy(o),Bc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Bc);return h<e.near||h>e.far?null:{distance:h,point:Bc.clone(),object:i}}function zc(i,t,e,n,s,r,a,o,c,h){i.getVertexPosition(o,xa),i.getVertexPosition(c,ya),i.getVertexPosition(h,_a);let u=e_(i,t,e,n,xa,ya,_a,Fc);if(u){s&&(Uc.fromBufferAttribute(s,o),Nc.fromBufferAttribute(s,c),Oc.fromBufferAttribute(s,h),u.uv=Ea.getInterpolation(Fc,xa,ya,_a,Uc,Nc,Oc,new de)),r&&(Uc.fromBufferAttribute(r,o),Nc.fromBufferAttribute(r,c),Oc.fromBufferAttribute(r,h),u.uv1=Ea.getInterpolation(Fc,xa,ya,_a,Uc,Nc,Oc,new de),u.uv2=u.uv1),a&&(h0.fromBufferAttribute(a,o),u0.fromBufferAttribute(a,c),f0.fromBufferAttribute(a,h),u.normal=Ea.getInterpolation(Fc,xa,ya,_a,h0,u0,f0,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:h,normal:new G,materialIndex:0};Ea.getNormal(xa,ya,_a,f.normal),u.face=f}return u}var Mi=class i extends An{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],f=[],d=0,m=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function y(v,p,x,R,M,A,C,T,I,Y,P){let E=A/I,ot=C/Y,vt=A/2,Ft=C/2,$=T/2,ht=I+1,tt=Y+1,at=0,At=0,xt=new G;for(let Nt=0;Nt<tt;Nt++){let re=Nt*ot-Ft;for(let ce=0;ce<ht;ce++){let wt=ce*E-vt;xt[v]=wt*R,xt[p]=re*M,xt[x]=$,h.push(xt.x,xt.y,xt.z),xt[v]=0,xt[p]=0,xt[x]=T>0?1:-1,u.push(xt.x,xt.y,xt.z),f.push(ce/I),f.push(1-Nt/Y),at+=1}}for(let Nt=0;Nt<Y;Nt++)for(let re=0;re<I;re++){let ce=d+re+ht*Nt,wt=d+re+ht*(Nt+1),Gt=d+(re+1)+ht*(Nt+1),ge=d+(re+1)+ht*Nt;c.push(ce,wt,ge),c.push(wt,Gt,ge),At+=6}o.addGroup(m,At,P),m+=At,d+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ua(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function as(i){let t={};for(let e=0;e<i.length;e++){let n=Ua(i[e]);for(let s in n)t[s]=n[s]}return t}function n_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cg(i){return i.getRenderTarget()===null?i.outputColorSpace:Wn.workingColorSpace}var Xh={clone:Ua,merge:as},i_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tr=class extends gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i_,this.fragmentShader=s_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ua(t.uniforms),this.uniformsGroups=n_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},uh=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Un,this.projectionMatrix=new Un,this.projectionMatrixInverse=new Un,this.coordinateSystem=Cr}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=class extends uh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(Ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},va=-90,Ma=1,kf=class extends xi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gi(va,Ma,t,e);s.layers=this.layers,this.add(s);let r=new Gi(va,Ma,t,e);r.layers=this.layers,this.add(r);let a=new Gi(va,Ma,t,e);a.layers=this.layers,this.add(a);let o=new Gi(va,Ma,t,e);o.layers=this.layers,this.add(o);let c=new Gi(va,Ma,t,e);c.layers=this.layers,this.add(c);let h=new Gi(va,Ma,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Cr)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nh)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,d,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},fh=class extends Ts{constructor(t,e,n,s,r,a,o,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:La,super(t,e,n,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hf=class extends Lr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(Sl("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Lo?On:Fs),this.texture=new fh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ps}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new tr({name:"CubemapFromEquirect",uniforms:Ua(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ms,blending:to});r.uniforms.tEquirect.value=e;let a=new Ze(s,r),o=e.minFilter;return e.minFilter===Al&&(e.minFilter=ps),new kf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_f=new G,r_=new G,o_=new En,Js=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=_f.subVectors(n,e).cross(r_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_f),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||o_.getNormalMatrix(t),s=this.coplanarPoint(_f).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wo=new xs,kc=new G,Ll=class{constructor(t=new Js,e=new Js,n=new Js,s=new Js,r=new Js,a=new Js){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cr){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],y=s[9],v=s[10],p=s[11],x=s[12],R=s[13],M=s[14],A=s[15];if(n[0].setComponents(c-r,d-h,p-m,A-x).normalize(),n[1].setComponents(c+r,d+h,p+m,A+x).normalize(),n[2].setComponents(c+a,d+u,p+y,A+R).normalize(),n[3].setComponents(c-a,d-u,p-y,A-R).normalize(),n[4].setComponents(c-o,d-f,p-v,A-M).normalize(),e===Cr)n[5].setComponents(c+o,d+f,p+v,A+M).normalize();else if(e===nh)n[5].setComponents(o,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wo)}intersectsSprite(t){return wo.center.set(0,0,0),wo.radius=.7071067811865476,wo.applyMatrix4(t.matrixWorld),this.intersectsSphere(wo)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(kc.x=s.normal.x>0?t.max.x:t.min.x,kc.y=s.normal.y>0?t.max.y:t.min.y,kc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hg(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function a_(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,u){let f=h.array,d=h.usage,m=f.byteLength,y=i.createBuffer();i.bindBuffer(u,y),i.bufferData(u,f,d),h.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:y,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,u,f){let d=u.array,m=u._updateRange,y=u.updateRanges;if(i.bindBuffer(f,h),m.count===-1&&y.length===0&&i.bufferSubData(f,0,d),y.length!==0){for(let v=0,p=y.length;v<p;v++){let x=y[v];e?i.bufferSubData(f,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count):i.bufferSubData(f,x.start*d.BYTES_PER_ELEMENT,d.subarray(x.start,x.start+x.count))}u.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(f,m.offset*d.BYTES_PER_ELEMENT,d,m.offset,m.count):i.bufferSubData(f,m.offset*d.BYTES_PER_ELEMENT,d.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);u&&(i.deleteBuffer(u.buffer),n.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let d=n.get(h);(!d||d.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let f=n.get(h);if(f===void 0)n.set(h,s(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,u),f.version=h.version}}return{get:a,remove:o,update:c}}var es=class i extends An{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,u=c+1,f=t/o,d=e/c,m=[],y=[],v=[],p=[];for(let x=0;x<u;x++){let R=x*d-a;for(let M=0;M<h;M++){let A=M*f-r;y.push(A,-R,0),v.push(0,0,1),p.push(M/o),p.push(1-x/c)}}for(let x=0;x<c;x++)for(let R=0;R<o;R++){let M=R+h*x,A=R+h*(x+1),C=R+1+h*(x+1),T=R+1+h*x;m.push(M,A,T),m.push(A,C,T)}this.setIndex(m),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},l_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c_=`#ifdef USE_ALPHAHASH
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
#endif`,h_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,d_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p_=`#ifdef USE_AOMAP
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
#endif`,m_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g_=`#ifdef USE_BATCHING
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
#endif`,x_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,__=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M_=`#ifdef USE_IRIDESCENCE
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
#endif`,b_=`#ifdef USE_BUMPMAP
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,L_=`#define PI 3.141592653589793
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
} // validated`,I_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D_=`vec3 transformedNormal = objectNormal;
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
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B_="gl_FragColor = linearToOutputTexel( gl_FragColor );",z_=`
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
}`,k_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V_=`#ifdef USE_ENVMAP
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
#endif`,G_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z_=`#ifdef USE_GRADIENTMAP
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
}`,J_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,j_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tv=`uniform bool receiveShadow;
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
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ov=`PhysicalMaterial material;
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
#endif`,av=`struct PhysicalMaterial {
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
}`,lv=`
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
#endif`,cv=`#if defined( RE_IndirectDiffuse )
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
#endif`,hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,pv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yv=`#if defined( USE_POINTS_UV )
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
#endif`,_v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bv=`#ifdef USE_MORPHNORMALS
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
#endif`,Sv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ev=`#ifdef USE_MORPHTARGETS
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
#endif`,wv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pv=`#ifdef USE_NORMALMAP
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
#endif`,Lv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ov=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qv=`float getShadowMask() {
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
}`,Yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$v=`#ifdef USE_SKINNING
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
#endif`,Zv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jv=`#ifdef USE_SKINNING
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
#endif`,jv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eM=`#ifdef USE_TRANSMISSION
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
#endif`,nM=`#ifdef USE_TRANSMISSION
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
#endif`,iM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,aM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lM=`uniform sampler2D t2D;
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
}`,cM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,uM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dM=`#include <common>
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
}`,pM=`#if DEPTH_PACKING == 3200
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
}`,mM=`#define DISTANCE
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
}`,gM=`#define DISTANCE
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
}`,xM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_M=`uniform float scale;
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
}`,vM=`uniform vec3 diffuse;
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
}`,MM=`#include <common>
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
}`,bM=`uniform vec3 diffuse;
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
}`,SM=`#define LAMBERT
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
}`,EM=`#define LAMBERT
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
}`,wM=`#define MATCAP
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
}`,TM=`#define MATCAP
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
}`,AM=`#define NORMAL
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
}`,RM=`#define NORMAL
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
}`,CM=`#define PHONG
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
}`,PM=`#define PHONG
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
}`,LM=`#define STANDARD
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
}`,IM=`#define STANDARD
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
}`,DM=`#define TOON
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
}`,UM=`#define TOON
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
}`,NM=`uniform float size;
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
}`,OM=`uniform vec3 diffuse;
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
}`,FM=`#include <common>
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
}`,BM=`uniform vec3 color;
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
}`,zM=`uniform float rotation;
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
}`,kM=`uniform vec3 diffuse;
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
}`,bn={alphahash_fragment:l_,alphahash_pars_fragment:c_,alphamap_fragment:h_,alphamap_pars_fragment:u_,alphatest_fragment:f_,alphatest_pars_fragment:d_,aomap_fragment:p_,aomap_pars_fragment:m_,batching_pars_vertex:g_,batching_vertex:x_,begin_vertex:y_,beginnormal_vertex:__,bsdfs:v_,iridescence_fragment:M_,bumpmap_pars_fragment:b_,clipping_planes_fragment:S_,clipping_planes_pars_fragment:E_,clipping_planes_pars_vertex:w_,clipping_planes_vertex:T_,color_fragment:A_,color_pars_fragment:R_,color_pars_vertex:C_,color_vertex:P_,common:L_,cube_uv_reflection_fragment:I_,defaultnormal_vertex:D_,displacementmap_pars_vertex:U_,displacementmap_vertex:N_,emissivemap_fragment:O_,emissivemap_pars_fragment:F_,colorspace_fragment:B_,colorspace_pars_fragment:z_,envmap_fragment:k_,envmap_common_pars_fragment:H_,envmap_pars_fragment:V_,envmap_pars_vertex:G_,envmap_physical_pars_fragment:ev,envmap_vertex:W_,fog_vertex:X_,fog_pars_vertex:q_,fog_fragment:Y_,fog_pars_fragment:$_,gradientmap_pars_fragment:Z_,lightmap_fragment:J_,lightmap_pars_fragment:j_,lights_lambert_fragment:K_,lights_lambert_pars_fragment:Q_,lights_pars_begin:tv,lights_toon_fragment:nv,lights_toon_pars_fragment:iv,lights_phong_fragment:sv,lights_phong_pars_fragment:rv,lights_physical_fragment:ov,lights_physical_pars_fragment:av,lights_fragment_begin:lv,lights_fragment_maps:cv,lights_fragment_end:hv,logdepthbuf_fragment:uv,logdepthbuf_pars_fragment:fv,logdepthbuf_pars_vertex:dv,logdepthbuf_vertex:pv,map_fragment:mv,map_pars_fragment:gv,map_particle_fragment:xv,map_particle_pars_fragment:yv,metalnessmap_fragment:_v,metalnessmap_pars_fragment:vv,morphcolor_vertex:Mv,morphnormal_vertex:bv,morphtarget_pars_vertex:Sv,morphtarget_vertex:Ev,normal_fragment_begin:wv,normal_fragment_maps:Tv,normal_pars_fragment:Av,normal_pars_vertex:Rv,normal_vertex:Cv,normalmap_pars_fragment:Pv,clearcoat_normal_fragment_begin:Lv,clearcoat_normal_fragment_maps:Iv,clearcoat_pars_fragment:Dv,iridescence_pars_fragment:Uv,opaque_fragment:Nv,packing:Ov,premultiplied_alpha_fragment:Fv,project_vertex:Bv,dithering_fragment:zv,dithering_pars_fragment:kv,roughnessmap_fragment:Hv,roughnessmap_pars_fragment:Vv,shadowmap_pars_fragment:Gv,shadowmap_pars_vertex:Wv,shadowmap_vertex:Xv,shadowmask_pars_fragment:qv,skinbase_vertex:Yv,skinning_pars_vertex:$v,skinning_vertex:Zv,skinnormal_vertex:Jv,specularmap_fragment:jv,specularmap_pars_fragment:Kv,tonemapping_fragment:Qv,tonemapping_pars_fragment:tM,transmission_fragment:eM,transmission_pars_fragment:nM,uv_pars_fragment:iM,uv_pars_vertex:sM,uv_vertex:rM,worldpos_vertex:oM,background_vert:aM,background_frag:lM,backgroundCube_vert:cM,backgroundCube_frag:hM,cube_vert:uM,cube_frag:fM,depth_vert:dM,depth_frag:pM,distanceRGBA_vert:mM,distanceRGBA_frag:gM,equirect_vert:xM,equirect_frag:yM,linedashed_vert:_M,linedashed_frag:vM,meshbasic_vert:MM,meshbasic_frag:bM,meshlambert_vert:SM,meshlambert_frag:EM,meshmatcap_vert:wM,meshmatcap_frag:TM,meshnormal_vert:AM,meshnormal_frag:RM,meshphong_vert:CM,meshphong_frag:PM,meshphysical_vert:LM,meshphysical_frag:IM,meshtoon_vert:DM,meshtoon_frag:UM,points_vert:NM,points_frag:OM,shadow_vert:FM,shadow_frag:BM,sprite_vert:zM,sprite_frag:kM},Ae={common:{diffuse:{value:new fn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new En}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new En}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new En}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new En},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new En},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new En},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new En}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new En}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new En}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0},uvTransform:{value:new En}},sprite:{diffuse:{value:new fn(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new En},alphaMap:{value:null},alphaMapTransform:{value:new En},alphaTest:{value:0}}},ls={basic:{uniforms:as([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:bn.meshbasic_vert,fragmentShader:bn.meshbasic_frag},lambert:{uniforms:as([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new fn(0)}}]),vertexShader:bn.meshlambert_vert,fragmentShader:bn.meshlambert_frag},phong:{uniforms:as([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new fn(0)},specular:{value:new fn(1118481)},shininess:{value:30}}]),vertexShader:bn.meshphong_vert,fragmentShader:bn.meshphong_frag},standard:{uniforms:as([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new fn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag},toon:{uniforms:as([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new fn(0)}}]),vertexShader:bn.meshtoon_vert,fragmentShader:bn.meshtoon_frag},matcap:{uniforms:as([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:bn.meshmatcap_vert,fragmentShader:bn.meshmatcap_frag},points:{uniforms:as([Ae.points,Ae.fog]),vertexShader:bn.points_vert,fragmentShader:bn.points_frag},dashed:{uniforms:as([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bn.linedashed_vert,fragmentShader:bn.linedashed_frag},depth:{uniforms:as([Ae.common,Ae.displacementmap]),vertexShader:bn.depth_vert,fragmentShader:bn.depth_frag},normal:{uniforms:as([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:bn.meshnormal_vert,fragmentShader:bn.meshnormal_frag},sprite:{uniforms:as([Ae.sprite,Ae.fog]),vertexShader:bn.sprite_vert,fragmentShader:bn.sprite_frag},background:{uniforms:{uvTransform:{value:new En},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bn.background_vert,fragmentShader:bn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:bn.backgroundCube_vert,fragmentShader:bn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bn.cube_vert,fragmentShader:bn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bn.equirect_vert,fragmentShader:bn.equirect_frag},distanceRGBA:{uniforms:as([Ae.common,Ae.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bn.distanceRGBA_vert,fragmentShader:bn.distanceRGBA_frag},shadow:{uniforms:as([Ae.lights,Ae.fog,{color:{value:new fn(0)},opacity:{value:1}}]),vertexShader:bn.shadow_vert,fragmentShader:bn.shadow_frag}};ls.physical={uniforms:as([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new En},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new En},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new En},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new En},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new En},sheen:{value:0},sheenColor:{value:new fn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new En},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new En},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new En},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new En},attenuationDistance:{value:0},attenuationColor:{value:new fn(0)},specularColor:{value:new fn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new En},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new En},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new En}}]),vertexShader:bn.meshphysical_vert,fragmentShader:bn.meshphysical_frag};var Hc={r:0,b:0,g:0};function HM(i,t,e,n,s,r,a){let o=new fn(0),c=r===!0?0:1,h,u,f=null,d=0,m=null;function y(p,x){let R=!1,M=x.isScene===!0?x.background:null;M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M===null?v(o,c):M&&M.isColor&&(v(M,1),R=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||R)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===Hh)?(u===void 0&&(u=new Ze(new Mi(1,1,1),new tr({name:"BackgroundCubeMaterial",uniforms:Ua(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Wn.getTransfer(M.colorSpace)!==ai,(f!==M||d!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,m=i.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Ze(new es(2,2),new tr({name:"BackgroundMaterial",uniforms:Ua(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:io,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=Wn.getTransfer(M.colorSpace)!==ai,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null))}function v(p,x){p.getRGB(Hc,cg(i)),n.buffers.color.setClear(Hc.r,Hc.g,Hc.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(p,x=1){o.set(p),c=x,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,v(o,c)},render:y}}function VM(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=p(null),h=c,u=!1;function f($,ht,tt,at,At){let xt=!1;if(a){let Nt=v(at,tt,ht);h!==Nt&&(h=Nt,m(h.object)),xt=x($,at,tt,At),xt&&R($,at,tt,At)}else{let Nt=ht.wireframe===!0;(h.geometry!==at.id||h.program!==tt.id||h.wireframe!==Nt)&&(h.geometry=at.id,h.program=tt.id,h.wireframe=Nt,xt=!0)}At!==null&&e.update(At,i.ELEMENT_ARRAY_BUFFER),(xt||u)&&(u=!1,Y($,ht,tt,at),At!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(At).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m($){return n.isWebGL2?i.bindVertexArray($):r.bindVertexArrayOES($)}function y($){return n.isWebGL2?i.deleteVertexArray($):r.deleteVertexArrayOES($)}function v($,ht,tt){let at=tt.wireframe===!0,At=o[$.id];At===void 0&&(At={},o[$.id]=At);let xt=At[ht.id];xt===void 0&&(xt={},At[ht.id]=xt);let Nt=xt[at];return Nt===void 0&&(Nt=p(d()),xt[at]=Nt),Nt}function p($){let ht=[],tt=[],at=[];for(let At=0;At<s;At++)ht[At]=0,tt[At]=0,at[At]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ht,enabledAttributes:tt,attributeDivisors:at,object:$,attributes:{},index:null}}function x($,ht,tt,at){let At=h.attributes,xt=ht.attributes,Nt=0,re=tt.getAttributes();for(let ce in re)if(re[ce].location>=0){let Gt=At[ce],ge=xt[ce];if(ge===void 0&&(ce==="instanceMatrix"&&$.instanceMatrix&&(ge=$.instanceMatrix),ce==="instanceColor"&&$.instanceColor&&(ge=$.instanceColor)),Gt===void 0||Gt.attribute!==ge||ge&&Gt.data!==ge.data)return!0;Nt++}return h.attributesNum!==Nt||h.index!==at}function R($,ht,tt,at){let At={},xt=ht.attributes,Nt=0,re=tt.getAttributes();for(let ce in re)if(re[ce].location>=0){let Gt=xt[ce];Gt===void 0&&(ce==="instanceMatrix"&&$.instanceMatrix&&(Gt=$.instanceMatrix),ce==="instanceColor"&&$.instanceColor&&(Gt=$.instanceColor));let ge={};ge.attribute=Gt,Gt&&Gt.data&&(ge.data=Gt.data),At[ce]=ge,Nt++}h.attributes=At,h.attributesNum=Nt,h.index=at}function M(){let $=h.newAttributes;for(let ht=0,tt=$.length;ht<tt;ht++)$[ht]=0}function A($){C($,0)}function C($,ht){let tt=h.newAttributes,at=h.enabledAttributes,At=h.attributeDivisors;tt[$]=1,at[$]===0&&(i.enableVertexAttribArray($),at[$]=1),At[$]!==ht&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"]($,ht),At[$]=ht)}function T(){let $=h.newAttributes,ht=h.enabledAttributes;for(let tt=0,at=ht.length;tt<at;tt++)ht[tt]!==$[tt]&&(i.disableVertexAttribArray(tt),ht[tt]=0)}function I($,ht,tt,at,At,xt,Nt){Nt===!0?i.vertexAttribIPointer($,ht,tt,At,xt):i.vertexAttribPointer($,ht,tt,at,At,xt)}function Y($,ht,tt,at){if(n.isWebGL2===!1&&($.isInstancedMesh||at.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let At=at.attributes,xt=tt.getAttributes(),Nt=ht.defaultAttributeValues;for(let re in xt){let ce=xt[re];if(ce.location>=0){let wt=At[re];if(wt===void 0&&(re==="instanceMatrix"&&$.instanceMatrix&&(wt=$.instanceMatrix),re==="instanceColor"&&$.instanceColor&&(wt=$.instanceColor)),wt!==void 0){let Gt=wt.normalized,ge=wt.itemSize,Re=e.get(wt);if(Re===void 0)continue;let Pe=Re.buffer,Xe=Re.type,Je=Re.bytesPerElement,Ie=n.isWebGL2===!0&&(Xe===i.INT||Xe===i.UNSIGNED_INT||wt.gpuType===K0);if(wt.isInterleavedBufferAttribute){let Be=wt.data,nt=Be.stride,Se=wt.offset;if(Be.isInstancedInterleavedBuffer){for(let ut=0;ut<ce.locationSize;ut++)C(ce.location+ut,Be.meshPerAttribute);$.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let ut=0;ut<ce.locationSize;ut++)A(ce.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let ut=0;ut<ce.locationSize;ut++)I(ce.location+ut,ge/ce.locationSize,Xe,Gt,nt*Je,(Se+ge/ce.locationSize*ut)*Je,Ie)}else{if(wt.isInstancedBufferAttribute){for(let Be=0;Be<ce.locationSize;Be++)C(ce.location+Be,wt.meshPerAttribute);$.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Be=0;Be<ce.locationSize;Be++)A(ce.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let Be=0;Be<ce.locationSize;Be++)I(ce.location+Be,ge/ce.locationSize,Xe,Gt,ge*Je,ge/ce.locationSize*Be*Je,Ie)}}else if(Nt!==void 0){let Gt=Nt[re];if(Gt!==void 0)switch(Gt.length){case 2:i.vertexAttrib2fv(ce.location,Gt);break;case 3:i.vertexAttrib3fv(ce.location,Gt);break;case 4:i.vertexAttrib4fv(ce.location,Gt);break;default:i.vertexAttrib1fv(ce.location,Gt)}}}}T()}function P(){vt();for(let $ in o){let ht=o[$];for(let tt in ht){let at=ht[tt];for(let At in at)y(at[At].object),delete at[At];delete ht[tt]}delete o[$]}}function E($){if(o[$.id]===void 0)return;let ht=o[$.id];for(let tt in ht){let at=ht[tt];for(let At in at)y(at[At].object),delete at[At];delete ht[tt]}delete o[$.id]}function ot($){for(let ht in o){let tt=o[ht];if(tt[$.id]===void 0)continue;let at=tt[$.id];for(let At in at)y(at[At].object),delete at[At];delete tt[$.id]}}function vt(){Ft(),u=!0,h!==c&&(h=c,m(h.object))}function Ft(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:vt,resetDefaultState:Ft,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:ot,initAttributes:M,enableAttribute:A,disableUnusedAttributes:T}}function GM(i,t,e,n){let s=n.isWebGL2,r;function a(u){r=u}function o(u,f){i.drawArrays(r,u,f),e.update(f,r,1)}function c(u,f,d){if(d===0)return;let m,y;if(s)m=i,y="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,u,f,d),e.update(f,r,d)}function h(u,f,d){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<d;y++)this.render(u[y],f[y]);else{m.multiDrawArraysWEBGL(r,u,0,f,0,d);let y=0;for(let v=0;v<d;v++)y+=f[v];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function WM(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,A=a||t.has("OES_texture_float"),C=M&&A,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:m,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:p,maxVaryings:x,maxFragmentUniforms:R,vertexTextures:M,floatFragmentTextures:A,floatVertexTextures:C,maxSamples:T}}function XM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Js,o=new En,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,m){let y=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,x=i.get(f);if(!s||y===null||y.length===0||r&&!p)r?u(null):h();else{let R=r?0:n,M=R*4,A=x.clippingState||null;c.value=A,A=u(y,d,M,m);for(let C=0;C!==M;++C)A[C]=e[C];x.clippingState=A,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=R}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,d,m,y){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=c.value,y!==!0||p===null){let x=m+v*4,R=d.matrixWorldInverse;o.getNormalMatrix(R),(p===null||p.length<x)&&(p=new Float32Array(x));for(let M=0,A=m;M!==v;++M,A+=4)a.copy(f[M]).applyMatrix4(R,o),a.normal.toArray(p,A),p[A+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function qM(i){let t=new WeakMap;function e(a,o){return o===If?a.mapping=La:o===Df&&(a.mapping=Ia),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===If||o===Df)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Hf(c.height/2);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var dh=class extends uh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wa=4,d0=[.125,.215,.35,.446,.526,.582],Ro=20,vf=new dh,p0=new fn,Mf=null,bf=0,Sf=0,To=(1+Math.sqrt(5))/2,ba=1/To,m0=[new G(1,1,1),new G(-1,1,1),new G(1,1,-1),new G(-1,1,-1),new G(0,To,ba),new G(0,To,-ba),new G(ba,0,To),new G(-ba,0,To),new G(To,ba,0),new G(-To,ba,0)],ph=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Mf=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mf,bf,Sf),t.scissorTest=!1,Vc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===La||t.mapping===Ia?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mf=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Sf=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ps,minFilter:ps,generateMipmaps:!1,type:Rl,format:Ks,colorSpace:Pr,depthBuffer:!1},s=g0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=g0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=YM(r)),this._blurMaterial=$M(r,t,e)}return s}_compileMaterial(t){let e=new Ze(this._lodPlanes[0],t);this._renderer.compile(e,vf)}_sceneToCubeUV(t,e,n,s){let o=new Gi(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(p0),u.toneMapping=eo,u.autoClear=!1;let m=new cs({name:"PMREM.Background",side:ms,depthWrite:!1,depthTest:!1}),y=new Ze(new Mi,m),v=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(p0),v=!0);for(let x=0;x<6;x++){let R=x%3;R===0?(o.up.set(0,c[x],0),o.lookAt(h[x],0,0)):R===1?(o.up.set(0,0,c[x]),o.lookAt(0,h[x],0)):(o.up.set(0,c[x],0),o.lookAt(0,0,h[x]));let M=this._cubeSize;Vc(s,R*M,x>2?M:0,M,M),u.setRenderTarget(s),v&&u.render(y,o),u.render(t,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===La||t.mapping===Ia;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Vc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,vf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=m0[(s-1)%m0.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ze(this._lodPlanes[s],h),d=h.uniforms,m=this._sizeLods[n]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ro-1),v=r/y,p=isFinite(r)?1+Math.floor(u*v):Ro;p>Ro&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ro}`);let x=[],R=0;for(let I=0;I<Ro;++I){let Y=I/v,P=Math.exp(-Y*Y/2);x.push(P),I===0?R+=P:I<p&&(R+=2*P)}for(let I=0;I<x.length;I++)x[I]=x[I]/R;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=x,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=y,d.mipInt.value=M-n;let A=this._sizeLods[s],C=3*A*(s>M-wa?s-M+wa:0),T=4*(this._cubeSize-A);Vc(e,C,T,3*A,2*A),c.setRenderTarget(e),c.render(f,vf)}};function YM(i){let t=[],e=[],n=[],s=i,r=i-wa+1+d0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-wa?c=d0[a-i+wa-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,y=6,v=3,p=2,x=1,R=new Float32Array(v*y*m),M=new Float32Array(p*y*m),A=new Float32Array(x*y*m);for(let T=0;T<m;T++){let I=T%3*2/3-1,Y=T>2?0:-1,P=[I,Y,0,I+2/3,Y,0,I+2/3,Y+1,0,I,Y,0,I+2/3,Y+1,0,I,Y+1,0];R.set(P,v*y*T),M.set(d,p*y*T);let E=[T,T,T,T,T,T];A.set(E,x*y*T)}let C=new An;C.setAttribute("position",new Yn(R,v)),C.setAttribute("uv",new Yn(M,p)),C.setAttribute("faceIndex",new Yn(A,x)),t.push(C),s>wa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function g0(i,t,e){let n=new Lr(i,t,e);return n.texture.mapping=Hh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $M(i,t,e){let n=new Float32Array(Ro),s=new G(0,1,0);return new tr({name:"SphericalGaussianBlur",defines:{n:Ro,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Td(),fragmentShader:`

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
		`,blending:to,depthTest:!1,depthWrite:!1})}function x0(){return new tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Td(),fragmentShader:`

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
		`,blending:to,depthTest:!1,depthWrite:!1})}function y0(){return new tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:to,depthTest:!1,depthWrite:!1})}function Td(){return`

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
	`}function ZM(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===If||c===Df,u=c===La||c===Ia;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new ph(i)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(h&&f&&f.height>0||u&&f&&s(f)){e===null&&(e=new ph(i));let d=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function JM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jM(i,t,e,n){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let y in d.attributes)t.remove(d.attributes[y]);for(let y in d.morphAttributes){let v=d.morphAttributes[y];for(let p=0,x=v.length;p<x;p++)t.remove(v[p])}d.removeEventListener("dispose",a),delete s[d.id];let m=r.get(d);m&&(t.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let y in d)t.update(d[y],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let y in m){let v=m[y];for(let p=0,x=v.length;p<x;p++)t.update(v[p],i.ARRAY_BUFFER)}}function h(f){let d=[],m=f.index,y=f.attributes.position,v=0;if(m!==null){let R=m.array;v=m.version;for(let M=0,A=R.length;M<A;M+=3){let C=R[M+0],T=R[M+1],I=R[M+2];d.push(C,T,T,I,I,C)}}else if(y!==void 0){let R=y.array;v=y.version;for(let M=0,A=R.length/3-1;M<A;M+=3){let C=M+0,T=M+1,I=M+2;d.push(C,T,T,I,I,C)}}else return;let p=new(ag(d)?hh:ch)(d,1);p.version=v;let x=r.get(f);x&&t.remove(x),r.set(f,p)}function u(f){let d=r.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function KM(i,t,e,n){let s=n.isWebGL2,r;function a(m){r=m}let o,c;function h(m){o=m.type,c=m.bytesPerElement}function u(m,y){i.drawElements(r,y,o,m*c),e.update(y,r,1)}function f(m,y,v){if(v===0)return;let p,x;if(s)p=i,x="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,y,o,m*c,v),e.update(y,r,v)}function d(m,y,v){if(v===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<v;x++)this.render(m[x]/c,y[x]);else{p.multiDrawElementsWEBGL(r,y,0,o,m,0,v);let x=0;for(let R=0;R<v;R++)x+=y[R];e.update(x,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=d}function QM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function tb(i,t){return i[0]-t[0]}function eb(i,t){return Math.abs(t[1])-Math.abs(i[1])}function nb(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Fn,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,u,f){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=m!==void 0?m.length:0,v=r.get(u);if(v===void 0||v.count!==y){let $=function(){vt.dispose(),r.delete(u),u.removeEventListener("dispose",$)};v!==void 0&&v.texture.dispose();let R=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,A=u.morphAttributes.color!==void 0,C=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],I=u.morphAttributes.color||[],Y=0;R===!0&&(Y=1),M===!0&&(Y=2),A===!0&&(Y=3);let P=u.attributes.position.count*Y,E=1;P>t.maxTextureSize&&(E=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let ot=new Float32Array(P*E*4*y),vt=new ah(ot,P,E,y);vt.type=Qr,vt.needsUpdate=!0;let Ft=Y*4;for(let ht=0;ht<y;ht++){let tt=C[ht],at=T[ht],At=I[ht],xt=P*E*4*ht;for(let Nt=0;Nt<tt.count;Nt++){let re=Nt*Ft;R===!0&&(a.fromBufferAttribute(tt,Nt),ot[xt+re+0]=a.x,ot[xt+re+1]=a.y,ot[xt+re+2]=a.z,ot[xt+re+3]=0),M===!0&&(a.fromBufferAttribute(at,Nt),ot[xt+re+4]=a.x,ot[xt+re+5]=a.y,ot[xt+re+6]=a.z,ot[xt+re+7]=0),A===!0&&(a.fromBufferAttribute(At,Nt),ot[xt+re+8]=a.x,ot[xt+re+9]=a.y,ot[xt+re+10]=a.z,ot[xt+re+11]=At.itemSize===4?a.w:1)}}v={count:y,texture:vt,size:new de(P,E)},r.set(u,v),u.addEventListener("dispose",$)}let p=0;for(let R=0;R<d.length;R++)p+=d[R];let x=u.morphTargetsRelative?1:1-p;f.getUniforms().setValue(i,"morphTargetBaseInfluence",x),f.getUniforms().setValue(i,"morphTargetInfluences",d),f.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=d===void 0?0:d.length,y=n[u.id];if(y===void 0||y.length!==m){y=[];for(let M=0;M<m;M++)y[M]=[M,0];n[u.id]=y}for(let M=0;M<m;M++){let A=y[M];A[0]=M,A[1]=d[M]}y.sort(eb);for(let M=0;M<8;M++)M<m&&y[M][1]?(o[M][0]=y[M][0],o[M][1]=y[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(tb);let v=u.morphAttributes.position,p=u.morphAttributes.normal,x=0;for(let M=0;M<8;M++){let A=o[M],C=A[0],T=A[1];C!==Number.MAX_SAFE_INTEGER&&T?(v&&u.getAttribute("morphTarget"+M)!==v[C]&&u.setAttribute("morphTarget"+M,v[C]),p&&u.getAttribute("morphNormal"+M)!==p[C]&&u.setAttribute("morphNormal"+M,p[C]),s[M]=T,x+=T):(v&&u.hasAttribute("morphTarget"+M)===!0&&u.deleteAttribute("morphTarget"+M),p&&u.hasAttribute("morphNormal"+M)===!0&&u.deleteAttribute("morphNormal"+M),s[M]=0)}let R=u.morphTargetsRelative?1:1-x;f.getUniforms().setValue(i,"morphTargetBaseInfluence",R),f.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function ib(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var mh=class extends Ts{constructor(t,e,n,s,r,a,o,c,h,u){if(u=u!==void 0?u:Po,u!==Po&&u!==Da)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Po&&(n=Kr),n===void 0&&u===Da&&(n=Co),super(null,s,r,a,o,c,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ai,this.minFilter=c!==void 0?c:Ai,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ug=new Ts,fg=new mh(1,1);fg.compareFunction=og;var dg=new ah,pg=new zf,mg=new fh,_0=[],v0=[],M0=new Float32Array(16),b0=new Float32Array(9),S0=new Float32Array(4);function Fa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_0[s];if(r===void 0&&(r=new Float32Array(s),_0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ci(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qh(i,t){let e=v0[t];e===void 0&&(e=new Int32Array(t),v0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function sb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2fv(this.addr,t),Pi(e,t)}}function ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ci(e,t))return;i.uniform3fv(this.addr,t),Pi(e,t)}}function ab(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4fv(this.addr,t),Pi(e,t)}}function lb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;S0.set(n),i.uniformMatrix2fv(this.addr,!1,S0),Pi(e,n)}}function cb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;b0.set(n),i.uniformMatrix3fv(this.addr,!1,b0),Pi(e,n)}}function hb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ci(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pi(e,t)}else{if(Ci(e,n))return;M0.set(n),i.uniformMatrix4fv(this.addr,!1,M0),Pi(e,n)}}function ub(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2iv(this.addr,t),Pi(e,t)}}function db(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3iv(this.addr,t),Pi(e,t)}}function pb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4iv(this.addr,t),Pi(e,t)}}function mb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ci(e,t))return;i.uniform2uiv(this.addr,t),Pi(e,t)}}function xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ci(e,t))return;i.uniform3uiv(this.addr,t),Pi(e,t)}}function yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ci(e,t))return;i.uniform4uiv(this.addr,t),Pi(e,t)}}function _b(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?fg:ug;e.setTexture2D(t||r,s)}function vb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pg,s)}function Mb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||mg,s)}function bb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||dg,s)}function Sb(i){switch(i){case 5126:return sb;case 35664:return rb;case 35665:return ob;case 35666:return ab;case 35674:return lb;case 35675:return cb;case 35676:return hb;case 5124:case 35670:return ub;case 35667:case 35671:return fb;case 35668:case 35672:return db;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return xb;case 36296:return yb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return vb;case 35680:case 36300:case 36308:case 36293:return Mb;case 36289:case 36303:case 36311:case 36292:return bb}}function Eb(i,t){i.uniform1fv(this.addr,t)}function wb(i,t){let e=Fa(t,this.size,2);i.uniform2fv(this.addr,e)}function Tb(i,t){let e=Fa(t,this.size,3);i.uniform3fv(this.addr,e)}function Ab(i,t){let e=Fa(t,this.size,4);i.uniform4fv(this.addr,e)}function Rb(i,t){let e=Fa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Cb(i,t){let e=Fa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Pb(i,t){let e=Fa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lb(i,t){i.uniform1iv(this.addr,t)}function Ib(i,t){i.uniform2iv(this.addr,t)}function Db(i,t){i.uniform3iv(this.addr,t)}function Ub(i,t){i.uniform4iv(this.addr,t)}function Nb(i,t){i.uniform1uiv(this.addr,t)}function Ob(i,t){i.uniform2uiv(this.addr,t)}function Fb(i,t){i.uniform3uiv(this.addr,t)}function Bb(i,t){i.uniform4uiv(this.addr,t)}function zb(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ug,r[a])}function kb(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pg,r[a])}function Hb(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||mg,r[a])}function Vb(i,t,e){let n=this.cache,s=t.length,r=qh(e,s);Ci(n,r)||(i.uniform1iv(this.addr,r),Pi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dg,r[a])}function Gb(i){switch(i){case 5126:return Eb;case 35664:return wb;case 35665:return Tb;case 35666:return Ab;case 35674:return Rb;case 35675:return Cb;case 35676:return Pb;case 5124:case 35670:return Lb;case 35667:case 35671:return Ib;case 35668:case 35672:return Db;case 35669:case 35673:return Ub;case 5125:return Nb;case 36294:return Ob;case 36295:return Fb;case 36296:return Bb;case 35678:case 36198:case 36298:case 36306:case 35682:return zb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return Hb;case 36289:case 36303:case 36311:case 36292:return Vb}}var Vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Sb(e.type)}},Gf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gb(e.type)}},Wf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ef=/(\w+)(\])?(\[|\.)?/g;function E0(i,t){i.seq.push(t),i.map[t.id]=t}function Wb(i,t,e){let n=i.name,s=n.length;for(Ef.lastIndex=0;;){let r=Ef.exec(n),a=Ef.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){E0(e,h===void 0?new Vf(o,i,t):new Gf(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Wf(o),E0(e,f)),e=f}}}var Pa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Wb(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function w0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Xb=37297,qb=0;function Yb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function $b(i){let t=Wn.getPrimaries(Wn.workingColorSpace),e=Wn.getPrimaries(i),n;switch(t===e?n="":t===eh&&e===th?n="LinearDisplayP3ToLinearSRGB":t===th&&e===eh&&(n="LinearSRGBToLinearDisplayP3"),i){case Pr:case Gh:return[n,"LinearTransferOETF"];case On:case Ed:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function T0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Yb(i.getShaderSource(t),a)}else return s}function Zb(i,t){let e=$b(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Jb(i,t){let e;switch(t){case iy:e="Linear";break;case sy:e="Reinhard";break;case ry:e="OptimizedCineon";break;case bd:e="ACESFilmic";break;case ay:e="AgX";break;case oy:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function jb(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ta).join(`
`)}function Kb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ta).join(`
`)}function Qb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function t2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ta(i){return i!==""}function A0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function R0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xf(i){return i.replace(e2,i2)}var n2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function i2(i,t){let e=bn[t];if(e===void 0){let n=n2.get(t);if(n!==void 0)e=bn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xf(e)}var s2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(i){return i.replace(s2,r2)}function r2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function P0(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function o2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===J0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rr&&(t="SHADOWMAP_TYPE_VSM"),t}function a2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case La:case Ia:t="ENVMAP_TYPE_CUBE";break;case Hh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ia:t="ENVMAP_MODE_REFRACTION";break}return t}function c2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Md:t="ENVMAP_BLENDING_MULTIPLY";break;case ey:t="ENVMAP_BLENDING_MIX";break;case ny:t="ENVMAP_BLENDING_ADD";break}return t}function h2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function u2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=o2(e),h=a2(e),u=l2(e),f=c2(e),d=h2(e),m=e.isWebGL2?"":jb(e),y=Kb(e),v=Qb(r),p=s.createProgram(),x,R,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ta).join(`
`),x.length>0&&(x+=`
`),R=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ta).join(`
`),R.length>0&&(R+=`
`)):(x=[P0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),R=[m,P0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==eo?"#define TONE_MAPPING":"",e.toneMapping!==eo?bn.tonemapping_pars_fragment:"",e.toneMapping!==eo?Jb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",bn.colorspace_pars_fragment,Zb("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),a=Xf(a),a=A0(a,e),a=R0(a,e),o=Xf(o),o=A0(o,e),o=R0(o,e),a=C0(a),o=C0(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,x=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,R=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Zm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R);let A=M+x+a,C=M+R+o,T=w0(s,s.VERTEX_SHADER,A),I=w0(s,s.FRAGMENT_SHADER,C);s.attachShader(p,T),s.attachShader(p,I),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function Y(vt){if(i.debug.checkShaderErrors){let Ft=s.getProgramInfoLog(p).trim(),$=s.getShaderInfoLog(T).trim(),ht=s.getShaderInfoLog(I).trim(),tt=!0,at=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,I);else{let At=T0(s,T,"vertex"),xt=T0(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+Ft+`
`+At+`
`+xt)}else Ft!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ft):($===""||ht==="")&&(at=!1);at&&(vt.diagnostics={runnable:tt,programLog:Ft,vertexShader:{log:$,prefix:x},fragmentShader:{log:ht,prefix:R}})}s.deleteShader(T),s.deleteShader(I),P=new Pa(s,p),E=t2(s,p)}let P;this.getUniforms=function(){return P===void 0&&Y(this),P};let E;this.getAttributes=function(){return E===void 0&&Y(this),E};let ot=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ot===!1&&(ot=s.getProgramParameter(p,Xb)),ot},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qb++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=I,this}var f2=0,qf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yf(t),e.set(t,n)),n}},Yf=class{constructor(t){this.id=f2++,this.code=t,this.usedTimes=0}};function d2(i,t,e,n,s,r,a){let o=new Pl,c=new qf,h=[],u=s.isWebGL2,f=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(P){return P===0?"uv":`uv${P}`}function p(P,E,ot,vt,Ft){let $=vt.fog,ht=Ft.geometry,tt=P.isMeshStandardMaterial?vt.environment:null,at=(P.isMeshStandardMaterial?e:t).get(P.envMap||tt),At=at&&at.mapping===Hh?at.image.height:null,xt=y[P.type];P.precision!==null&&(m=s.getMaxPrecision(P.precision),m!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",m,"instead."));let Nt=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,re=Nt!==void 0?Nt.length:0,ce=0;ht.morphAttributes.position!==void 0&&(ce=1),ht.morphAttributes.normal!==void 0&&(ce=2),ht.morphAttributes.color!==void 0&&(ce=3);let wt,Gt,ge,Re;if(xt){let He=ls[xt];wt=He.vertexShader,Gt=He.fragmentShader}else wt=P.vertexShader,Gt=P.fragmentShader,c.update(P),ge=c.getVertexShaderID(P),Re=c.getFragmentShaderID(P);let Pe=i.getRenderTarget(),Xe=Ft.isInstancedMesh===!0,Je=Ft.isBatchedMesh===!0,Ie=!!P.map,Be=!!P.matcap,nt=!!at,Se=!!P.aoMap,ut=!!P.lightMap,_e=!!P.bumpMap,Kt=!!P.normalMap,ke=!!P.displacementMap,be=!!P.emissiveMap,O=!!P.metalnessMap,D=!!P.roughnessMap,Mt=P.anisotropy>0,xe=P.clearcoat>0,pe=P.iridescence>0,fe=P.sheen>0,We=P.transmission>0,Jt=Mt&&!!P.anisotropyMap,we=xe&&!!P.clearcoatMap,Qe=xe&&!!P.clearcoatNormalMap,rn=xe&&!!P.clearcoatRoughnessMap,me=pe&&!!P.iridescenceMap,yn=pe&&!!P.iridescenceThicknessMap,W=fe&&!!P.sheenColorMap,le=fe&&!!P.sheenRoughnessMap,Me=!!P.specularMap,it=!!P.specularColorMap,pt=!!P.specularIntensityMap,Qt=We&&!!P.transmissionMap,ee=We&&!!P.thicknessMap,ne=!!P.gradientMap,ft=!!P.alphaMap,V=P.alphaTest>0,Ot=!!P.alphaHash,Xt=!!P.extensions,oe=!!ht.attributes.uv1,he=!!ht.attributes.uv2,De=!!ht.attributes.uv3,te=eo;return P.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(te=i.toneMapping),{isWebGL2:u,shaderID:xt,shaderType:P.type,shaderName:P.name,vertexShader:wt,fragmentShader:Gt,defines:P.defines,customVertexShaderID:ge,customFragmentShaderID:Re,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:m,batching:Je,instancing:Xe,instancingColor:Xe&&Ft.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Pr,map:Ie,matcap:Be,envMap:nt,envMapMode:nt&&at.mapping,envMapCubeUVHeight:At,aoMap:Se,lightMap:ut,bumpMap:_e,normalMap:Kt,displacementMap:d&&ke,emissiveMap:be,normalMapObjectSpace:Kt&&P.normalMapType===_y,normalMapTangentSpace:Kt&&P.normalMapType===Vh,metalnessMap:O,roughnessMap:D,anisotropy:Mt,anisotropyMap:Jt,clearcoat:xe,clearcoatMap:we,clearcoatNormalMap:Qe,clearcoatRoughnessMap:rn,iridescence:pe,iridescenceMap:me,iridescenceThicknessMap:yn,sheen:fe,sheenColorMap:W,sheenRoughnessMap:le,specularMap:Me,specularColorMap:it,specularIntensityMap:pt,transmission:We,transmissionMap:Qt,thicknessMap:ee,gradientMap:ne,opaque:P.transparent===!1&&P.blending===Ra,alphaMap:ft,alphaTest:V,alphaHash:Ot,combine:P.combine,mapUv:Ie&&v(P.map.channel),aoMapUv:Se&&v(P.aoMap.channel),lightMapUv:ut&&v(P.lightMap.channel),bumpMapUv:_e&&v(P.bumpMap.channel),normalMapUv:Kt&&v(P.normalMap.channel),displacementMapUv:ke&&v(P.displacementMap.channel),emissiveMapUv:be&&v(P.emissiveMap.channel),metalnessMapUv:O&&v(P.metalnessMap.channel),roughnessMapUv:D&&v(P.roughnessMap.channel),anisotropyMapUv:Jt&&v(P.anisotropyMap.channel),clearcoatMapUv:we&&v(P.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rn&&v(P.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&v(P.iridescenceMap.channel),iridescenceThicknessMapUv:yn&&v(P.iridescenceThicknessMap.channel),sheenColorMapUv:W&&v(P.sheenColorMap.channel),sheenRoughnessMapUv:le&&v(P.sheenRoughnessMap.channel),specularMapUv:Me&&v(P.specularMap.channel),specularColorMapUv:it&&v(P.specularColorMap.channel),specularIntensityMapUv:pt&&v(P.specularIntensityMap.channel),transmissionMapUv:Qt&&v(P.transmissionMap.channel),thicknessMapUv:ee&&v(P.thicknessMap.channel),alphaMapUv:ft&&v(P.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(Kt||Mt),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,vertexUv1s:oe,vertexUv2s:he,vertexUv3s:De,pointsUvs:Ft.isPoints===!0&&!!ht.attributes.uv&&(Ie||ft),fog:!!$,useFog:P.fog===!0,fogExp2:$&&$.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:Ft.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ce,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&ot.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ie&&P.map.isVideoTexture===!0&&Wn.getTransfer(P.map.colorSpace)===ai,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===mn,flipSided:P.side===ms,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionDerivatives:Xt&&P.extensions.derivatives===!0,extensionFragDepth:Xt&&P.extensions.fragDepth===!0,extensionDrawBuffers:Xt&&P.extensions.drawBuffers===!0,extensionShaderTextureLOD:Xt&&P.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Xt&&P.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()}}function x(P){let E=[];if(P.shaderID?E.push(P.shaderID):(E.push(P.customVertexShaderID),E.push(P.customFragmentShaderID)),P.defines!==void 0)for(let ot in P.defines)E.push(ot),E.push(P.defines[ot]);return P.isRawShaderMaterial===!1&&(R(E,P),M(E,P),E.push(i.outputColorSpace)),E.push(P.customProgramCacheKey),E.join()}function R(P,E){P.push(E.precision),P.push(E.outputColorSpace),P.push(E.envMapMode),P.push(E.envMapCubeUVHeight),P.push(E.mapUv),P.push(E.alphaMapUv),P.push(E.lightMapUv),P.push(E.aoMapUv),P.push(E.bumpMapUv),P.push(E.normalMapUv),P.push(E.displacementMapUv),P.push(E.emissiveMapUv),P.push(E.metalnessMapUv),P.push(E.roughnessMapUv),P.push(E.anisotropyMapUv),P.push(E.clearcoatMapUv),P.push(E.clearcoatNormalMapUv),P.push(E.clearcoatRoughnessMapUv),P.push(E.iridescenceMapUv),P.push(E.iridescenceThicknessMapUv),P.push(E.sheenColorMapUv),P.push(E.sheenRoughnessMapUv),P.push(E.specularMapUv),P.push(E.specularColorMapUv),P.push(E.specularIntensityMapUv),P.push(E.transmissionMapUv),P.push(E.thicknessMapUv),P.push(E.combine),P.push(E.fogExp2),P.push(E.sizeAttenuation),P.push(E.morphTargetsCount),P.push(E.morphAttributeCount),P.push(E.numDirLights),P.push(E.numPointLights),P.push(E.numSpotLights),P.push(E.numSpotLightMaps),P.push(E.numHemiLights),P.push(E.numRectAreaLights),P.push(E.numDirLightShadows),P.push(E.numPointLightShadows),P.push(E.numSpotLightShadows),P.push(E.numSpotLightShadowsWithMaps),P.push(E.numLightProbes),P.push(E.shadowMapType),P.push(E.toneMapping),P.push(E.numClippingPlanes),P.push(E.numClipIntersection),P.push(E.depthPacking)}function M(P,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),P.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),P.push(o.mask)}function A(P){let E=y[P.type],ot;if(E){let vt=ls[E];ot=Xh.clone(vt.uniforms)}else ot=P.uniforms;return ot}function C(P,E){let ot;for(let vt=0,Ft=h.length;vt<Ft;vt++){let $=h[vt];if($.cacheKey===E){ot=$,++ot.usedTimes;break}}return ot===void 0&&(ot=new u2(i,E,P,r),h.push(ot)),ot}function T(P){if(--P.usedTimes===0){let E=h.indexOf(P);h[E]=h[h.length-1],h.pop(),P.destroy()}}function I(P){c.remove(P)}function Y(){c.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:A,acquireProgram:C,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:Y}}function p2(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function m2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function L0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function I0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,d,m,y,v,p){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:d,material:m,groupOrder:y,renderOrder:f.renderOrder,z:v,group:p},i[t]=x):(x.id=f.id,x.object=f,x.geometry=d,x.material=m,x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=v,x.group=p),t++,x}function o(f,d,m,y,v,p){let x=a(f,d,m,y,v,p);m.transmission>0?n.push(x):m.transparent===!0?s.push(x):e.push(x)}function c(f,d,m,y,v,p){let x=a(f,d,m,y,v,p);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,d){e.length>1&&e.sort(f||m2),n.length>1&&n.sort(d||L0),s.length>1&&s.sort(d||L0)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function g2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new I0,i.set(n,[a])):s>=r.length?(a=new I0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new fn};break;case"SpotLight":e={position:new G,direction:new G,color:new fn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new fn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new fn,groundColor:new fn};break;case"RectAreaLight":e={color:new fn,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function y2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _2=0;function v2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M2(i,t){let e=new x2,n=y2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new G);let r=new G,a=new Un,o=new Un;function c(u,f){let d=0,m=0,y=0;for(let vt=0;vt<9;vt++)s.probe[vt].set(0,0,0);let v=0,p=0,x=0,R=0,M=0,A=0,C=0,T=0,I=0,Y=0,P=0;u.sort(v2);let E=f===!0?Math.PI:1;for(let vt=0,Ft=u.length;vt<Ft;vt++){let $=u[vt],ht=$.color,tt=$.intensity,at=$.distance,At=$.shadow&&$.shadow.map?$.shadow.map.texture:null;if($.isAmbientLight)d+=ht.r*tt*E,m+=ht.g*tt*E,y+=ht.b*tt*E;else if($.isLightProbe){for(let xt=0;xt<9;xt++)s.probe[xt].addScaledVector($.sh.coefficients[xt],tt);P++}else if($.isDirectionalLight){let xt=e.get($);if(xt.color.copy($.color).multiplyScalar($.intensity*E),$.castShadow){let Nt=$.shadow,re=n.get($);re.shadowBias=Nt.bias,re.shadowNormalBias=Nt.normalBias,re.shadowRadius=Nt.radius,re.shadowMapSize=Nt.mapSize,s.directionalShadow[v]=re,s.directionalShadowMap[v]=At,s.directionalShadowMatrix[v]=$.shadow.matrix,A++}s.directional[v]=xt,v++}else if($.isSpotLight){let xt=e.get($);xt.position.setFromMatrixPosition($.matrixWorld),xt.color.copy(ht).multiplyScalar(tt*E),xt.distance=at,xt.coneCos=Math.cos($.angle),xt.penumbraCos=Math.cos($.angle*(1-$.penumbra)),xt.decay=$.decay,s.spot[x]=xt;let Nt=$.shadow;if($.map&&(s.spotLightMap[I]=$.map,I++,Nt.updateMatrices($),$.castShadow&&Y++),s.spotLightMatrix[x]=Nt.matrix,$.castShadow){let re=n.get($);re.shadowBias=Nt.bias,re.shadowNormalBias=Nt.normalBias,re.shadowRadius=Nt.radius,re.shadowMapSize=Nt.mapSize,s.spotShadow[x]=re,s.spotShadowMap[x]=At,T++}x++}else if($.isRectAreaLight){let xt=e.get($);xt.color.copy(ht).multiplyScalar(tt),xt.halfWidth.set($.width*.5,0,0),xt.halfHeight.set(0,$.height*.5,0),s.rectArea[R]=xt,R++}else if($.isPointLight){let xt=e.get($);if(xt.color.copy($.color).multiplyScalar($.intensity*E),xt.distance=$.distance,xt.decay=$.decay,$.castShadow){let Nt=$.shadow,re=n.get($);re.shadowBias=Nt.bias,re.shadowNormalBias=Nt.normalBias,re.shadowRadius=Nt.radius,re.shadowMapSize=Nt.mapSize,re.shadowCameraNear=Nt.camera.near,re.shadowCameraFar=Nt.camera.far,s.pointShadow[p]=re,s.pointShadowMap[p]=At,s.pointShadowMatrix[p]=$.shadow.matrix,C++}s.point[p]=xt,p++}else if($.isHemisphereLight){let xt=e.get($);xt.skyColor.copy($.color).multiplyScalar(tt*E),xt.groundColor.copy($.groundColor).multiplyScalar(tt*E),s.hemi[M]=xt,M++}}R>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=m,s.ambient[2]=y;let ot=s.hash;(ot.directionalLength!==v||ot.pointLength!==p||ot.spotLength!==x||ot.rectAreaLength!==R||ot.hemiLength!==M||ot.numDirectionalShadows!==A||ot.numPointShadows!==C||ot.numSpotShadows!==T||ot.numSpotMaps!==I||ot.numLightProbes!==P)&&(s.directional.length=v,s.spot.length=x,s.rectArea.length=R,s.point.length=p,s.hemi.length=M,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=T+I-Y,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=Y,s.numLightProbes=P,ot.directionalLength=v,ot.pointLength=p,ot.spotLength=x,ot.rectAreaLength=R,ot.hemiLength=M,ot.numDirectionalShadows=A,ot.numPointShadows=C,ot.numSpotShadows=T,ot.numSpotMaps=I,ot.numLightProbes=P,s.version=_2++)}function h(u,f){let d=0,m=0,y=0,v=0,p=0,x=f.matrixWorldInverse;for(let R=0,M=u.length;R<M;R++){let A=u[R];if(A.isDirectionalLight){let C=s.directional[d];C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(x),d++}else if(A.isSpotLight){let C=s.spot[y];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(x),y++}else if(A.isRectAreaLight){let C=s.rectArea[v];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(x),o.identity(),a.copy(A.matrixWorld),a.premultiply(x),o.extractRotation(a),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(A.isPointLight){let C=s.point[m];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(x),m++}else if(A.isHemisphereLight){let C=s.hemi[p];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(x),p++}}}return{setup:c,setupView:h,state:s}}function D0(i,t){let e=new M2(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(f){n.push(f)}function o(f){s.push(f)}function c(f){e.setup(n,f)}function h(f){e.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function b2(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new D0(i,t),e.set(r,[c])):a>=o.length?(c=new D0(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var $f=class extends gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zf=class extends gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},S2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E2=`uniform sampler2D shadow_pass;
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
}`;function w2(i,t,e){let n=new Ll,s=new de,r=new de,a=new Fn,o=new $f({depthPacking:yy}),c=new Zf,h={},u=e.maxTextureSize,f={[io]:ms,[ms]:io,[mn]:mn},d=new tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:S2,fragmentShader:E2}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let y=new An;y.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(y,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=J0;let x=this.type;this.render=function(T,I,Y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let P=i.getRenderTarget(),E=i.getActiveCubeFace(),ot=i.getActiveMipmapLevel(),vt=i.state;vt.setBlending(to),vt.buffers.color.setClear(1,1,1,1),vt.buffers.depth.setTest(!0),vt.setScissorTest(!1);let Ft=x!==Rr&&this.type===Rr,$=x===Rr&&this.type!==Rr;for(let ht=0,tt=T.length;ht<tt;ht++){let at=T[ht],At=at.shadow;if(At===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(At.autoUpdate===!1&&At.needsUpdate===!1)continue;s.copy(At.mapSize);let xt=At.getFrameExtents();if(s.multiply(xt),r.copy(At.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/xt.x),s.x=r.x*xt.x,At.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/xt.y),s.y=r.y*xt.y,At.mapSize.y=r.y)),At.map===null||Ft===!0||$===!0){let re=this.type!==Rr?{minFilter:Ai,magFilter:Ai}:{};At.map!==null&&At.map.dispose(),At.map=new Lr(s.x,s.y,re),At.map.texture.name=at.name+".shadowMap",At.camera.updateProjectionMatrix()}i.setRenderTarget(At.map),i.clear();let Nt=At.getViewportCount();for(let re=0;re<Nt;re++){let ce=At.getViewport(re);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),vt.viewport(a),At.updateMatrices(at,re),n=At.getFrustum(),A(I,Y,At.camera,at,this.type)}At.isPointLightShadow!==!0&&this.type===Rr&&R(At,Y),At.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(P,E,ot)};function R(T,I){let Y=t.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Lr(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(I,null,Y,d,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(I,null,Y,m,v,null)}function M(T,I,Y,P){let E=null,ot=Y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(ot!==void 0)E=ot;else if(E=Y.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let vt=E.uuid,Ft=I.uuid,$=h[vt];$===void 0&&($={},h[vt]=$);let ht=$[Ft];ht===void 0&&(ht=E.clone(),$[Ft]=ht,I.addEventListener("dispose",C)),E=ht}if(E.visible=I.visible,E.wireframe=I.wireframe,P===Rr?E.side=I.shadowSide!==null?I.shadowSide:I.side:E.side=I.shadowSide!==null?I.shadowSide:f[I.side],E.alphaMap=I.alphaMap,E.alphaTest=I.alphaTest,E.map=I.map,E.clipShadows=I.clipShadows,E.clippingPlanes=I.clippingPlanes,E.clipIntersection=I.clipIntersection,E.displacementMap=I.displacementMap,E.displacementScale=I.displacementScale,E.displacementBias=I.displacementBias,E.wireframeLinewidth=I.wireframeLinewidth,E.linewidth=I.linewidth,Y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let vt=i.properties.get(E);vt.light=Y}return E}function A(T,I,Y,P,E){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Rr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld);let Ft=t.update(T),$=T.material;if(Array.isArray($)){let ht=Ft.groups;for(let tt=0,at=ht.length;tt<at;tt++){let At=ht[tt],xt=$[At.materialIndex];if(xt&&xt.visible){let Nt=M(T,xt,P,E);T.onBeforeShadow(i,T,I,Y,Ft,Nt,At),i.renderBufferDirect(Y,null,Ft,Nt,T,At),T.onAfterShadow(i,T,I,Y,Ft,Nt,At)}}}else if($.visible){let ht=M(T,$,P,E);T.onBeforeShadow(i,T,I,Y,Ft,ht,null),i.renderBufferDirect(Y,null,Ft,ht,T,null),T.onAfterShadow(i,T,I,Y,Ft,ht,null)}}let vt=T.children;for(let Ft=0,$=vt.length;Ft<$;Ft++)A(vt[Ft],I,Y,P,E)}function C(T){T.target.removeEventListener("dispose",C);for(let Y in h){let P=h[Y],E=T.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function T2(i,t,e){let n=e.isWebGL2;function s(){let V=!1,Ot=new Fn,Xt=null,oe=new Fn(0,0,0,0);return{setMask:function(he){Xt!==he&&!V&&(i.colorMask(he,he,he,he),Xt=he)},setLocked:function(he){V=he},setClear:function(he,De,te,Ue,He){He===!0&&(he*=Ue,De*=Ue,te*=Ue),Ot.set(he,De,te,Ue),oe.equals(Ot)===!1&&(i.clearColor(he,De,te,Ue),oe.copy(Ot))},reset:function(){V=!1,Xt=null,oe.set(-1,0,0,0)}}}function r(){let V=!1,Ot=null,Xt=null,oe=null;return{setTest:function(he){he?Je(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(he){Ot!==he&&!V&&(i.depthMask(he),Ot=he)},setFunc:function(he){if(Xt!==he){switch(he){case $x:i.depthFunc(i.NEVER);break;case Zx:i.depthFunc(i.ALWAYS);break;case Jx:i.depthFunc(i.LESS);break;case Jc:i.depthFunc(i.LEQUAL);break;case jx:i.depthFunc(i.EQUAL);break;case Kx:i.depthFunc(i.GEQUAL);break;case Qx:i.depthFunc(i.GREATER);break;case ty:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Xt=he}},setLocked:function(he){V=he},setClear:function(he){oe!==he&&(i.clearDepth(he),oe=he)},reset:function(){V=!1,Ot=null,Xt=null,oe=null}}}function a(){let V=!1,Ot=null,Xt=null,oe=null,he=null,De=null,te=null,Ue=null,He=null;return{setTest:function(Ne){V||(Ne?Je(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Ne){Ot!==Ne&&!V&&(i.stencilMask(Ne),Ot=Ne)},setFunc:function(Ne,on,un){(Xt!==Ne||oe!==on||he!==un)&&(i.stencilFunc(Ne,on,un),Xt=Ne,oe=on,he=un)},setOp:function(Ne,on,un){(De!==Ne||te!==on||Ue!==un)&&(i.stencilOp(Ne,on,un),De=Ne,te=on,Ue=un)},setLocked:function(Ne){V=Ne},setClear:function(Ne){He!==Ne&&(i.clearStencil(Ne),He=Ne)},reset:function(){V=!1,Ot=null,Xt=null,oe=null,he=null,De=null,te=null,Ue=null,He=null}}}let o=new s,c=new r,h=new a,u=new WeakMap,f=new WeakMap,d={},m={},y=new WeakMap,v=[],p=null,x=!1,R=null,M=null,A=null,C=null,T=null,I=null,Y=null,P=new fn(0,0,0),E=0,ot=!1,vt=null,Ft=null,$=null,ht=null,tt=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),At=!1,xt=0,Nt=i.getParameter(i.VERSION);Nt.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(Nt)[1]),At=xt>=1):Nt.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(Nt)[1]),At=xt>=2);let re=null,ce={},wt=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),ge=new Fn().fromArray(wt),Re=new Fn().fromArray(Gt);function Pe(V,Ot,Xt,oe){let he=new Uint8Array(4),De=i.createTexture();i.bindTexture(V,De),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<Xt;te++)n&&(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)?i.texImage3D(Ot,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(Ot+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return De}let Xe={};Xe[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Xe[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Xe[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xe[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),Je(i.DEPTH_TEST),c.setFunc(Jc),be(!1),O(dm),Je(i.CULL_FACE),Kt(to);function Je(V){d[V]!==!0&&(i.enable(V),d[V]=!0)}function Ie(V){d[V]!==!1&&(i.disable(V),d[V]=!1)}function Be(V,Ot){return m[V]!==Ot?(i.bindFramebuffer(V,Ot),m[V]=Ot,n&&(V===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Ot),V===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Ot)),!0):!1}function nt(V,Ot){let Xt=v,oe=!1;if(V)if(Xt=y.get(Ot),Xt===void 0&&(Xt=[],y.set(Ot,Xt)),V.isWebGLMultipleRenderTargets){let he=V.texture;if(Xt.length!==he.length||Xt[0]!==i.COLOR_ATTACHMENT0){for(let De=0,te=he.length;De<te;De++)Xt[De]=i.COLOR_ATTACHMENT0+De;Xt.length=he.length,oe=!0}}else Xt[0]!==i.COLOR_ATTACHMENT0&&(Xt[0]=i.COLOR_ATTACHMENT0,oe=!0);else Xt[0]!==i.BACK&&(Xt[0]=i.BACK,oe=!0);oe&&(e.isWebGL2?i.drawBuffers(Xt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Xt))}function Se(V){return p!==V?(i.useProgram(V),p=V,!0):!1}let ut={[Ao]:i.FUNC_ADD,[Dx]:i.FUNC_SUBTRACT,[Ux]:i.FUNC_REVERSE_SUBTRACT};if(n)ut[xm]=i.MIN,ut[ym]=i.MAX;else{let V=t.get("EXT_blend_minmax");V!==null&&(ut[xm]=V.MIN_EXT,ut[ym]=V.MAX_EXT)}let _e={[Nx]:i.ZERO,[Ox]:i.ONE,[Fx]:i.SRC_COLOR,[Pf]:i.SRC_ALPHA,[Gx]:i.SRC_ALPHA_SATURATE,[Hx]:i.DST_COLOR,[zx]:i.DST_ALPHA,[Bx]:i.ONE_MINUS_SRC_COLOR,[Lf]:i.ONE_MINUS_SRC_ALPHA,[Vx]:i.ONE_MINUS_DST_COLOR,[kx]:i.ONE_MINUS_DST_ALPHA,[Wx]:i.CONSTANT_COLOR,[Xx]:i.ONE_MINUS_CONSTANT_COLOR,[qx]:i.CONSTANT_ALPHA,[Yx]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(V,Ot,Xt,oe,he,De,te,Ue,He,Ne){if(V===to){x===!0&&(Ie(i.BLEND),x=!1);return}if(x===!1&&(Je(i.BLEND),x=!0),V!==Ix){if(V!==R||Ne!==ot){if((M!==Ao||T!==Ao)&&(i.blendEquation(i.FUNC_ADD),M=Ao,T=Ao),Ne)switch(V){case Ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pm:i.blendFunc(i.ONE,i.ONE);break;case mm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}A=null,C=null,I=null,Y=null,P.set(0,0,0),E=0,R=V,ot=Ne}return}he=he||Ot,De=De||Xt,te=te||oe,(Ot!==M||he!==T)&&(i.blendEquationSeparate(ut[Ot],ut[he]),M=Ot,T=he),(Xt!==A||oe!==C||De!==I||te!==Y)&&(i.blendFuncSeparate(_e[Xt],_e[oe],_e[De],_e[te]),A=Xt,C=oe,I=De,Y=te),(Ue.equals(P)===!1||He!==E)&&(i.blendColor(Ue.r,Ue.g,Ue.b,He),P.copy(Ue),E=He),R=V,ot=!1}function ke(V,Ot){V.side===mn?Ie(i.CULL_FACE):Je(i.CULL_FACE);let Xt=V.side===ms;Ot&&(Xt=!Xt),be(Xt),V.blending===Ra&&V.transparent===!1?Kt(to):Kt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),c.setFunc(V.depthFunc),c.setTest(V.depthTest),c.setMask(V.depthWrite),o.setMask(V.colorWrite);let oe=V.stencilWrite;h.setTest(oe),oe&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Mt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Je(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(V){vt!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),vt=V)}function O(V){V!==Px?(Je(i.CULL_FACE),V!==Ft&&(V===dm?i.cullFace(i.BACK):V===Lx?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),Ft=V}function D(V){V!==$&&(At&&i.lineWidth(V),$=V)}function Mt(V,Ot,Xt){V?(Je(i.POLYGON_OFFSET_FILL),(ht!==Ot||tt!==Xt)&&(i.polygonOffset(Ot,Xt),ht=Ot,tt=Xt)):Ie(i.POLYGON_OFFSET_FILL)}function xe(V){V?Je(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function pe(V){V===void 0&&(V=i.TEXTURE0+at-1),re!==V&&(i.activeTexture(V),re=V)}function fe(V,Ot,Xt){Xt===void 0&&(re===null?Xt=i.TEXTURE0+at-1:Xt=re);let oe=ce[Xt];oe===void 0&&(oe={type:void 0,texture:void 0},ce[Xt]=oe),(oe.type!==V||oe.texture!==Ot)&&(re!==Xt&&(i.activeTexture(Xt),re=Xt),i.bindTexture(V,Ot||Xe[V]),oe.type=V,oe.texture=Ot)}function We(){let V=ce[re];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Jt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Qe(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rn(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yn(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(V){ge.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ge.copy(V))}function Qt(V){Re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Re.copy(V))}function ee(V,Ot){let Xt=f.get(Ot);Xt===void 0&&(Xt=new WeakMap,f.set(Ot,Xt));let oe=Xt.get(V);oe===void 0&&(oe=i.getUniformBlockIndex(Ot,V.name),Xt.set(V,oe))}function ne(V,Ot){let oe=f.get(Ot).get(V);u.get(Ot)!==oe&&(i.uniformBlockBinding(Ot,oe,V.__bindingPointIndex),u.set(Ot,oe))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},re=null,ce={},m={},y=new WeakMap,v=[],p=null,x=!1,R=null,M=null,A=null,C=null,T=null,I=null,Y=null,P=new fn(0,0,0),E=0,ot=!1,vt=null,Ft=null,$=null,ht=null,tt=null,ge.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:Je,disable:Ie,bindFramebuffer:Be,drawBuffers:nt,useProgram:Se,setBlending:Kt,setMaterial:ke,setFlipSided:be,setCullFace:O,setLineWidth:D,setPolygonOffset:Mt,setScissorTest:xe,activeTexture:pe,bindTexture:fe,unbindTexture:We,compressedTexImage2D:Jt,compressedTexImage3D:we,texImage2D:Me,texImage3D:it,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:W,texStorage3D:le,texSubImage2D:Qe,texSubImage3D:rn,compressedTexSubImage2D:me,compressedTexSubImage3D:yn,scissor:pt,viewport:Qt,reset:ft}}function A2(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(O,D){return m?new OffscreenCanvas(O,D):sh("canvas")}function v(O,D,Mt,xe){let pe=1;if((O.width>xe||O.height>xe)&&(pe=xe/Math.max(O.width,O.height)),pe<1||D===!0)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap){let fe=D?ih:Math.floor,We=fe(pe*O.width),Jt=fe(pe*O.height);f===void 0&&(f=y(We,Jt));let we=Mt?y(We,Jt):f;return we.width=We,we.height=Jt,we.getContext("2d").drawImage(O,0,0,We,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+We+"x"+Jt+")."),we}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),O;return O}function p(O){return Ff(O.width)&&Ff(O.height)}function x(O){return o?!1:O.wrapS!==js||O.wrapT!==js||O.minFilter!==Ai&&O.minFilter!==ps}function R(O,D){return O.generateMipmaps&&D&&O.minFilter!==Ai&&O.minFilter!==ps}function M(O){i.generateMipmap(O)}function A(O,D,Mt,xe,pe=!1){if(o===!1)return D;if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let fe=D;if(D===i.RED&&(Mt===i.FLOAT&&(fe=i.R32F),Mt===i.HALF_FLOAT&&(fe=i.R16F),Mt===i.UNSIGNED_BYTE&&(fe=i.R8)),D===i.RED_INTEGER&&(Mt===i.UNSIGNED_BYTE&&(fe=i.R8UI),Mt===i.UNSIGNED_SHORT&&(fe=i.R16UI),Mt===i.UNSIGNED_INT&&(fe=i.R32UI),Mt===i.BYTE&&(fe=i.R8I),Mt===i.SHORT&&(fe=i.R16I),Mt===i.INT&&(fe=i.R32I)),D===i.RG&&(Mt===i.FLOAT&&(fe=i.RG32F),Mt===i.HALF_FLOAT&&(fe=i.RG16F),Mt===i.UNSIGNED_BYTE&&(fe=i.RG8)),D===i.RGBA){let We=pe?Qc:Wn.getTransfer(xe);Mt===i.FLOAT&&(fe=i.RGBA32F),Mt===i.HALF_FLOAT&&(fe=i.RGBA16F),Mt===i.UNSIGNED_BYTE&&(fe=We===ai?i.SRGB8_ALPHA8:i.RGBA8),Mt===i.UNSIGNED_SHORT_4_4_4_4&&(fe=i.RGBA4),Mt===i.UNSIGNED_SHORT_5_5_5_1&&(fe=i.RGB5_A1)}return(fe===i.R16F||fe===i.R32F||fe===i.RG16F||fe===i.RG32F||fe===i.RGBA16F||fe===i.RGBA32F)&&t.get("EXT_color_buffer_float"),fe}function C(O,D,Mt){return R(O,Mt)===!0||O.isFramebufferTexture&&O.minFilter!==Ai&&O.minFilter!==ps?Math.log2(Math.max(D.width,D.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?D.mipmaps.length:1}function T(O){return O===Ai||O===_m||O===Zu?i.NEAREST:i.LINEAR}function I(O){let D=O.target;D.removeEventListener("dispose",I),P(D),D.isVideoTexture&&u.delete(D)}function Y(O){let D=O.target;D.removeEventListener("dispose",Y),ot(D)}function P(O){let D=n.get(O);if(D.__webglInit===void 0)return;let Mt=O.source,xe=d.get(Mt);if(xe){let pe=xe[D.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&E(O),Object.keys(xe).length===0&&d.delete(Mt)}n.remove(O)}function E(O){let D=n.get(O);i.deleteTexture(D.__webglTexture);let Mt=O.source,xe=d.get(Mt);delete xe[D.__cacheKey],a.memory.textures--}function ot(O){let D=O.texture,Mt=n.get(O),xe=n.get(D);if(xe.__webglTexture!==void 0&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(Mt.__webglFramebuffer[pe]))for(let fe=0;fe<Mt.__webglFramebuffer[pe].length;fe++)i.deleteFramebuffer(Mt.__webglFramebuffer[pe][fe]);else i.deleteFramebuffer(Mt.__webglFramebuffer[pe]);Mt.__webglDepthbuffer&&i.deleteRenderbuffer(Mt.__webglDepthbuffer[pe])}else{if(Array.isArray(Mt.__webglFramebuffer))for(let pe=0;pe<Mt.__webglFramebuffer.length;pe++)i.deleteFramebuffer(Mt.__webglFramebuffer[pe]);else i.deleteFramebuffer(Mt.__webglFramebuffer);if(Mt.__webglDepthbuffer&&i.deleteRenderbuffer(Mt.__webglDepthbuffer),Mt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Mt.__webglMultisampledFramebuffer),Mt.__webglColorRenderbuffer)for(let pe=0;pe<Mt.__webglColorRenderbuffer.length;pe++)Mt.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(Mt.__webglColorRenderbuffer[pe]);Mt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Mt.__webglDepthRenderbuffer)}if(O.isWebGLMultipleRenderTargets)for(let pe=0,fe=D.length;pe<fe;pe++){let We=n.get(D[pe]);We.__webglTexture&&(i.deleteTexture(We.__webglTexture),a.memory.textures--),n.remove(D[pe])}n.remove(D),n.remove(O)}let vt=0;function Ft(){vt=0}function $(){let O=vt;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),vt+=1,O}function ht(O){let D=[];return D.push(O.wrapS),D.push(O.wrapT),D.push(O.wrapR||0),D.push(O.magFilter),D.push(O.minFilter),D.push(O.anisotropy),D.push(O.internalFormat),D.push(O.format),D.push(O.type),D.push(O.generateMipmaps),D.push(O.premultiplyAlpha),D.push(O.flipY),D.push(O.unpackAlignment),D.push(O.colorSpace),D.join()}function tt(O,D){let Mt=n.get(O);if(O.isVideoTexture&&ke(O),O.isRenderTargetTexture===!1&&O.version>0&&Mt.__version!==O.version){let xe=O.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Mt,O,D);return}}e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture,i.TEXTURE0+D)}function at(O,D){let Mt=n.get(O);if(O.version>0&&Mt.__version!==O.version){ge(Mt,O,D);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Mt.__webglTexture,i.TEXTURE0+D)}function At(O,D){let Mt=n.get(O);if(O.version>0&&Mt.__version!==O.version){ge(Mt,O,D);return}e.bindTexture(i.TEXTURE_3D,Mt.__webglTexture,i.TEXTURE0+D)}function xt(O,D){let Mt=n.get(O);if(O.version>0&&Mt.__version!==O.version){Re(Mt,O,D);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture,i.TEXTURE0+D)}let Nt={[so]:i.REPEAT,[js]:i.CLAMP_TO_EDGE,[Uf]:i.MIRRORED_REPEAT},re={[Ai]:i.NEAREST,[_m]:i.NEAREST_MIPMAP_NEAREST,[Zu]:i.NEAREST_MIPMAP_LINEAR,[ps]:i.LINEAR,[ly]:i.LINEAR_MIPMAP_NEAREST,[Al]:i.LINEAR_MIPMAP_LINEAR},ce={[vy]:i.NEVER,[Ty]:i.ALWAYS,[My]:i.LESS,[og]:i.LEQUAL,[by]:i.EQUAL,[wy]:i.GEQUAL,[Sy]:i.GREATER,[Ey]:i.NOTEQUAL};function wt(O,D,Mt){if(Mt?(i.texParameteri(O,i.TEXTURE_WRAP_S,Nt[D.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Nt[D.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Nt[D.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,re[D.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,re[D.minFilter])):(i.texParameteri(O,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(O,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(D.wrapS!==js||D.wrapT!==js)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(O,i.TEXTURE_MAG_FILTER,T(D.magFilter)),i.texParameteri(O,i.TEXTURE_MIN_FILTER,T(D.minFilter)),D.minFilter!==Ai&&D.minFilter!==ps&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),D.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,ce[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let xe=t.get("EXT_texture_filter_anisotropic");if(D.magFilter===Ai||D.minFilter!==Zu&&D.minFilter!==Al||D.type===Qr&&t.has("OES_texture_float_linear")===!1||o===!1&&D.type===Rl&&t.has("OES_texture_half_float_linear")===!1)return;(D.anisotropy>1||n.get(D).__currentAnisotropy)&&(i.texParameterf(O,xe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy)}}function Gt(O,D){let Mt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,D.addEventListener("dispose",I));let xe=D.source,pe=d.get(xe);pe===void 0&&(pe={},d.set(xe,pe));let fe=ht(D);if(fe!==O.__cacheKey){pe[fe]===void 0&&(pe[fe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Mt=!0),pe[fe].usedTimes++;let We=pe[O.__cacheKey];We!==void 0&&(pe[O.__cacheKey].usedTimes--,We.usedTimes===0&&E(D)),O.__cacheKey=fe,O.__webglTexture=pe[fe].texture}return Mt}function ge(O,D,Mt){let xe=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(xe=i.TEXTURE_3D);let pe=Gt(O,D),fe=D.source;e.bindTexture(xe,O.__webglTexture,i.TEXTURE0+Mt);let We=n.get(fe);if(fe.version!==We.__version||pe===!0){e.activeTexture(i.TEXTURE0+Mt);let Jt=Wn.getPrimaries(Wn.workingColorSpace),we=D.colorSpace===Fs?null:Wn.getPrimaries(D.colorSpace),Qe=D.colorSpace===Fs||Jt===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let rn=x(D)&&p(D.image)===!1,me=v(D.image,rn,!1,s.maxTextureSize);me=be(D,me);let yn=p(me)||o,W=r.convert(D.format,D.colorSpace),le=r.convert(D.type),Me=A(D.internalFormat,W,le,D.colorSpace,D.isVideoTexture);wt(xe,D,yn);let it,pt=D.mipmaps,Qt=o&&D.isVideoTexture!==!0&&Me!==sg,ee=We.__version===void 0||pe===!0,ne=C(D,me,yn);if(D.isDepthTexture)Me=i.DEPTH_COMPONENT,o?D.type===Qr?Me=i.DEPTH_COMPONENT32F:D.type===Kr?Me=i.DEPTH_COMPONENT24:D.type===Co?Me=i.DEPTH24_STENCIL8:Me=i.DEPTH_COMPONENT16:D.type===Qr&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),D.format===Po&&Me===i.DEPTH_COMPONENT&&D.type!==Sd&&D.type!==Kr&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),D.type=Kr,le=r.convert(D.type)),D.format===Da&&Me===i.DEPTH_COMPONENT&&(Me=i.DEPTH_STENCIL,D.type!==Co&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),D.type=Co,le=r.convert(D.type))),ee&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Me,me.width,me.height):e.texImage2D(i.TEXTURE_2D,0,Me,me.width,me.height,0,W,le,null));else if(D.isDataTexture)if(pt.length>0&&yn){Qt&&ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,pt[0].width,pt[0].height);for(let ft=0,V=pt.length;ft<V;ft++)it=pt[ft],Qt?e.texSubImage2D(i.TEXTURE_2D,ft,0,0,it.width,it.height,W,le,it.data):e.texImage2D(i.TEXTURE_2D,ft,Me,it.width,it.height,0,W,le,it.data);D.generateMipmaps=!1}else Qt?(ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,me.width,me.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,W,le,me.data)):e.texImage2D(i.TEXTURE_2D,0,Me,me.width,me.height,0,W,le,me.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Qt&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,Me,pt[0].width,pt[0].height,me.depth);for(let ft=0,V=pt.length;ft<V;ft++)it=pt[ft],D.format!==Ks?W!==null?Qt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,it.width,it.height,me.depth,W,it.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,Me,it.width,it.height,me.depth,0,it.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,it.width,it.height,me.depth,W,le,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,Me,it.width,it.height,me.depth,0,W,le,it.data)}else{Qt&&ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,pt[0].width,pt[0].height);for(let ft=0,V=pt.length;ft<V;ft++)it=pt[ft],D.format!==Ks?W!==null?Qt?e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,it.width,it.height,W,it.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,Me,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?e.texSubImage2D(i.TEXTURE_2D,ft,0,0,it.width,it.height,W,le,it.data):e.texImage2D(i.TEXTURE_2D,ft,Me,it.width,it.height,0,W,le,it.data)}else if(D.isDataArrayTexture)Qt?(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,Me,me.width,me.height,me.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,W,le,me.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,me.width,me.height,me.depth,0,W,le,me.data);else if(D.isData3DTexture)Qt?(ee&&e.texStorage3D(i.TEXTURE_3D,ne,Me,me.width,me.height,me.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,W,le,me.data)):e.texImage3D(i.TEXTURE_3D,0,Me,me.width,me.height,me.depth,0,W,le,me.data);else if(D.isFramebufferTexture){if(ee)if(Qt)e.texStorage2D(i.TEXTURE_2D,ne,Me,me.width,me.height);else{let ft=me.width,V=me.height;for(let Ot=0;Ot<ne;Ot++)e.texImage2D(i.TEXTURE_2D,Ot,Me,ft,V,0,W,le,null),ft>>=1,V>>=1}}else if(pt.length>0&&yn){Qt&&ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,pt[0].width,pt[0].height);for(let ft=0,V=pt.length;ft<V;ft++)it=pt[ft],Qt?e.texSubImage2D(i.TEXTURE_2D,ft,0,0,W,le,it):e.texImage2D(i.TEXTURE_2D,ft,Me,W,le,it);D.generateMipmaps=!1}else Qt?(ee&&e.texStorage2D(i.TEXTURE_2D,ne,Me,me.width,me.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,W,le,me)):e.texImage2D(i.TEXTURE_2D,0,Me,W,le,me);R(D,yn)&&M(xe),We.__version=fe.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Re(O,D,Mt){if(D.image.length!==6)return;let xe=Gt(O,D),pe=D.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+Mt);let fe=n.get(pe);if(pe.version!==fe.__version||xe===!0){e.activeTexture(i.TEXTURE0+Mt);let We=Wn.getPrimaries(Wn.workingColorSpace),Jt=D.colorSpace===Fs?null:Wn.getPrimaries(D.colorSpace),we=D.colorSpace===Fs||We===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Qe=D.isCompressedTexture||D.image[0].isCompressedTexture,rn=D.image[0]&&D.image[0].isDataTexture,me=[];for(let ft=0;ft<6;ft++)!Qe&&!rn?me[ft]=v(D.image[ft],!1,!0,s.maxCubemapSize):me[ft]=rn?D.image[ft].image:D.image[ft],me[ft]=be(D,me[ft]);let yn=me[0],W=p(yn)||o,le=r.convert(D.format,D.colorSpace),Me=r.convert(D.type),it=A(D.internalFormat,le,Me,D.colorSpace),pt=o&&D.isVideoTexture!==!0,Qt=fe.__version===void 0||xe===!0,ee=C(D,yn,W);wt(i.TEXTURE_CUBE_MAP,D,W);let ne;if(Qe){pt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,it,yn.width,yn.height);for(let ft=0;ft<6;ft++){ne=me[ft].mipmaps;for(let V=0;V<ne.length;V++){let Ot=ne[V];D.format!==Ks?le!==null?pt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,V,0,0,Ot.width,Ot.height,le,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,V,it,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,V,0,0,Ot.width,Ot.height,le,Me,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,V,it,Ot.width,Ot.height,0,le,Me,Ot.data)}}}else{ne=D.mipmaps,pt&&Qt&&(ne.length>0&&ee++,e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,it,me[0].width,me[0].height));for(let ft=0;ft<6;ft++)if(rn){pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,me[ft].width,me[ft].height,le,Me,me[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,it,me[ft].width,me[ft].height,0,le,Me,me[ft].data);for(let V=0;V<ne.length;V++){let Xt=ne[V].image[ft].image;pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,V+1,0,0,Xt.width,Xt.height,le,Me,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,V+1,it,Xt.width,Xt.height,0,le,Me,Xt.data)}}else{pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,le,Me,me[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,it,le,Me,me[ft]);for(let V=0;V<ne.length;V++){let Ot=ne[V];pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,V+1,0,0,le,Me,Ot.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,V+1,it,le,Me,Ot.image[ft])}}}R(D,W)&&M(i.TEXTURE_CUBE_MAP),fe.__version=pe.version,D.onUpdate&&D.onUpdate(D)}O.__version=D.version}function Pe(O,D,Mt,xe,pe,fe){let We=r.convert(Mt.format,Mt.colorSpace),Jt=r.convert(Mt.type),we=A(Mt.internalFormat,We,Jt,Mt.colorSpace);if(!n.get(D).__hasExternalTextures){let rn=Math.max(1,D.width>>fe),me=Math.max(1,D.height>>fe);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?e.texImage3D(pe,fe,we,rn,me,D.depth,0,We,Jt,null):e.texImage2D(pe,fe,we,rn,me,0,We,Jt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Kt(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,pe,n.get(Mt).__webglTexture,0,_e(D)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,pe,n.get(Mt).__webglTexture,fe),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(O,D,Mt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),D.depthBuffer&&!D.stencilBuffer){let xe=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Mt||Kt(D)){let pe=D.depthTexture;pe&&pe.isDepthTexture&&(pe.type===Qr?xe=i.DEPTH_COMPONENT32F:pe.type===Kr&&(xe=i.DEPTH_COMPONENT24));let fe=_e(D);Kt(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,xe,D.width,D.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,xe,D.width,D.height)}else i.renderbufferStorage(i.RENDERBUFFER,xe,D.width,D.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,O)}else if(D.depthBuffer&&D.stencilBuffer){let xe=_e(D);Mt&&Kt(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,i.DEPTH24_STENCIL8,D.width,D.height):Kt(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,i.DEPTH24_STENCIL8,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,O)}else{let xe=D.isWebGLMultipleRenderTargets===!0?D.texture:[D.texture];for(let pe=0;pe<xe.length;pe++){let fe=xe[pe],We=r.convert(fe.format,fe.colorSpace),Jt=r.convert(fe.type),we=A(fe.internalFormat,We,Jt,fe.colorSpace),Qe=_e(D);Mt&&Kt(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,we,D.width,D.height):Kt(D)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,we,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,we,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(O,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(D.depthTexture).__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),tt(D.depthTexture,0);let xe=n.get(D.depthTexture).__webglTexture,pe=_e(D);if(D.depthTexture.format===Po)Kt(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0);else if(D.depthTexture.format===Da)Kt(D)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Ie(O){let D=n.get(O),Mt=O.isWebGLCubeRenderTarget===!0;if(O.depthTexture&&!D.__autoAllocateDepthBuffer){if(Mt)throw new Error("target.depthTexture not supported in Cube render targets");Je(D.__webglFramebuffer,O)}else if(Mt){D.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[xe]),D.__webglDepthbuffer[xe]=i.createRenderbuffer(),Xe(D.__webglDepthbuffer[xe],O,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer=i.createRenderbuffer(),Xe(D.__webglDepthbuffer,O,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(O,D,Mt){let xe=n.get(O);D!==void 0&&Pe(xe.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Mt!==void 0&&Ie(O)}function nt(O){let D=O.texture,Mt=n.get(O),xe=n.get(D);O.addEventListener("dispose",Y),O.isWebGLMultipleRenderTargets!==!0&&(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=D.version,a.memory.textures++);let pe=O.isWebGLCubeRenderTarget===!0,fe=O.isWebGLMultipleRenderTargets===!0,We=p(O)||o;if(pe){Mt.__webglFramebuffer=[];for(let Jt=0;Jt<6;Jt++)if(o&&D.mipmaps&&D.mipmaps.length>0){Mt.__webglFramebuffer[Jt]=[];for(let we=0;we<D.mipmaps.length;we++)Mt.__webglFramebuffer[Jt][we]=i.createFramebuffer()}else Mt.__webglFramebuffer[Jt]=i.createFramebuffer()}else{if(o&&D.mipmaps&&D.mipmaps.length>0){Mt.__webglFramebuffer=[];for(let Jt=0;Jt<D.mipmaps.length;Jt++)Mt.__webglFramebuffer[Jt]=i.createFramebuffer()}else Mt.__webglFramebuffer=i.createFramebuffer();if(fe)if(s.drawBuffers){let Jt=O.texture;for(let we=0,Qe=Jt.length;we<Qe;we++){let rn=n.get(Jt[we]);rn.__webglTexture===void 0&&(rn.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&O.samples>0&&Kt(O)===!1){let Jt=fe?D:[D];Mt.__webglMultisampledFramebuffer=i.createFramebuffer(),Mt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);for(let we=0;we<Jt.length;we++){let Qe=Jt[we];Mt.__webglColorRenderbuffer[we]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Mt.__webglColorRenderbuffer[we]);let rn=r.convert(Qe.format,Qe.colorSpace),me=r.convert(Qe.type),yn=A(Qe.internalFormat,rn,me,Qe.colorSpace,O.isXRRenderTarget===!0),W=_e(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,W,yn,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[we])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(Mt.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(Mt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){e.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),wt(i.TEXTURE_CUBE_MAP,D,We);for(let Jt=0;Jt<6;Jt++)if(o&&D.mipmaps&&D.mipmaps.length>0)for(let we=0;we<D.mipmaps.length;we++)Pe(Mt.__webglFramebuffer[Jt][we],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,we);else Pe(Mt.__webglFramebuffer[Jt],O,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Jt,0);R(D,We)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(fe){let Jt=O.texture;for(let we=0,Qe=Jt.length;we<Qe;we++){let rn=Jt[we],me=n.get(rn);e.bindTexture(i.TEXTURE_2D,me.__webglTexture),wt(i.TEXTURE_2D,rn,We),Pe(Mt.__webglFramebuffer,O,rn,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,0),R(rn,We)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let Jt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(o?Jt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Jt,xe.__webglTexture),wt(Jt,D,We),o&&D.mipmaps&&D.mipmaps.length>0)for(let we=0;we<D.mipmaps.length;we++)Pe(Mt.__webglFramebuffer[we],O,D,i.COLOR_ATTACHMENT0,Jt,we);else Pe(Mt.__webglFramebuffer,O,D,i.COLOR_ATTACHMENT0,Jt,0);R(D,We)&&M(Jt),e.unbindTexture()}O.depthBuffer&&Ie(O)}function Se(O){let D=p(O)||o,Mt=O.isWebGLMultipleRenderTargets===!0?O.texture:[O.texture];for(let xe=0,pe=Mt.length;xe<pe;xe++){let fe=Mt[xe];if(R(fe,D)){let We=O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Jt=n.get(fe).__webglTexture;e.bindTexture(We,Jt),M(We),e.unbindTexture()}}}function ut(O){if(o&&O.samples>0&&Kt(O)===!1){let D=O.isWebGLMultipleRenderTargets?O.texture:[O.texture],Mt=O.width,xe=O.height,pe=i.COLOR_BUFFER_BIT,fe=[],We=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Jt=n.get(O),we=O.isWebGLMultipleRenderTargets===!0;if(we)for(let Qe=0;Qe<D.length;Qe++)e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Qe=0;Qe<D.length;Qe++){fe.push(i.COLOR_ATTACHMENT0+Qe),O.depthBuffer&&fe.push(We);let rn=Jt.__ignoreDepthValues!==void 0?Jt.__ignoreDepthValues:!1;if(rn===!1&&(O.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),we&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Qe]),rn===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[We]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[We])),we){let me=n.get(D[Qe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,Mt,xe,0,0,Mt,xe,pe,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),we)for(let Qe=0;Qe<D.length;Qe++){e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Qe]);let rn=n.get(D[Qe]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Qe,i.TEXTURE_2D,rn,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}}function _e(O){return Math.min(s.maxSamples,O.samples)}function Kt(O){let D=n.get(O);return o&&O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function ke(O){let D=a.render.frame;u.get(O)!==D&&(u.set(O,D),O.update())}function be(O,D){let Mt=O.colorSpace,xe=O.format,pe=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||O.format===Of||Mt!==Pr&&Mt!==Fs&&(Wn.getTransfer(Mt)===ai?o===!1?t.has("EXT_sRGB")===!0&&xe===Ks?(O.format=Of,O.minFilter=ps,O.generateMipmaps=!1):D=rh.sRGBToLinear(D):(xe!==Ks||pe!==no)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Mt)),D}this.allocateTextureUnit=$,this.resetTextureUnits=Ft,this.setTexture2D=tt,this.setTexture2DArray=at,this.setTexture3D=At,this.setTextureCube=xt,this.rebindTextures=Be,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Kt}function R2(i,t,e){let n=e.isWebGL2;function s(r,a=Fs){let o,c=Wn.getTransfer(a);if(r===no)return i.UNSIGNED_BYTE;if(r===Q0)return i.UNSIGNED_SHORT_4_4_4_4;if(r===tg)return i.UNSIGNED_SHORT_5_5_5_1;if(r===cy)return i.BYTE;if(r===hy)return i.SHORT;if(r===Sd)return i.UNSIGNED_SHORT;if(r===K0)return i.INT;if(r===Kr)return i.UNSIGNED_INT;if(r===Qr)return i.FLOAT;if(r===Rl)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===uy)return i.ALPHA;if(r===Ks)return i.RGBA;if(r===fy)return i.LUMINANCE;if(r===dy)return i.LUMINANCE_ALPHA;if(r===Po)return i.DEPTH_COMPONENT;if(r===Da)return i.DEPTH_STENCIL;if(r===Of)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===py)return i.RED;if(r===eg)return i.RED_INTEGER;if(r===my)return i.RG;if(r===ng)return i.RG_INTEGER;if(r===ig)return i.RGBA_INTEGER;if(r===Ju||r===ju||r===Ku||r===Qu)if(c===ai)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ju)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ju)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ku)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ju)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ju)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ku)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===vm||r===Mm||r===bm||r===Sm)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===vm)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Mm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===bm)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sm)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===sg)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Em||r===wm)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Em)return c===ai?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===wm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Tm||r===Am||r===Rm||r===Cm||r===Pm||r===Lm||r===Im||r===Dm||r===Um||r===Nm||r===Om||r===Fm||r===Bm||r===zm)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Tm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Am)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Cm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Pm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Lm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Im)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Dm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Um)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Nm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Om)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Fm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===zm)return c===ai?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===tf||r===km||r===Hm)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===tf)return c===ai?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===km)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Hm)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===gy||r===Vm||r===Gm||r===Wm)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===tf)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Vm)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Gm)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Wm)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Co?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Jf=class extends Gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Tn=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},C2={type:"move"},El=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),x=this._getHandJoint(h,v);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,y=.005;h.inputState.pinching&&d>m+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=m-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(C2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jf=class extends mr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,f=null,d=null,m=null,y=null,v=e.getContextAttributes(),p=null,x=null,R=[],M=[],A=new de,C=null,T=new Gi;T.layers.enable(1),T.viewport=new Fn;let I=new Gi;I.layers.enable(2),I.viewport=new Fn;let Y=[T,I],P=new Jf;P.layers.enable(1),P.layers.enable(2);let E=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(wt){let Gt=R[wt];return Gt===void 0&&(Gt=new El,R[wt]=Gt),Gt.getTargetRaySpace()},this.getControllerGrip=function(wt){let Gt=R[wt];return Gt===void 0&&(Gt=new El,R[wt]=Gt),Gt.getGripSpace()},this.getHand=function(wt){let Gt=R[wt];return Gt===void 0&&(Gt=new El,R[wt]=Gt),Gt.getHandSpace()};function vt(wt){let Gt=M.indexOf(wt.inputSource);if(Gt===-1)return;let ge=R[Gt];ge!==void 0&&(ge.update(wt.inputSource,wt.frame,h||a),ge.dispatchEvent({type:wt.type,data:wt.inputSource}))}function Ft(){s.removeEventListener("select",vt),s.removeEventListener("selectstart",vt),s.removeEventListener("selectend",vt),s.removeEventListener("squeeze",vt),s.removeEventListener("squeezestart",vt),s.removeEventListener("squeezeend",vt),s.removeEventListener("end",Ft),s.removeEventListener("inputsourceschange",$);for(let wt=0;wt<R.length;wt++){let Gt=M[wt];Gt!==null&&(M[wt]=null,R[wt].disconnect(Gt))}E=null,ot=null,t.setRenderTarget(p),m=null,d=null,f=null,s=null,x=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(wt){r=wt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(wt){o=wt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(wt){h=wt},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(wt){if(s=wt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",vt),s.addEventListener("selectstart",vt),s.addEventListener("selectend",vt),s.addEventListener("squeeze",vt),s.addEventListener("squeezestart",vt),s.addEventListener("squeezeend",vt),s.addEventListener("end",Ft),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Gt={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Lr(m.framebufferWidth,m.framebufferHeight,{format:Ks,type:no,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let Gt=null,ge=null,Re=null;v.depth&&(Re=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=v.stencil?Da:Po,ge=v.stencil?Co:Kr);let Pe={colorFormat:e.RGBA8,depthFormat:Re,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(Pe),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Lr(d.textureWidth,d.textureHeight,{format:Ks,type:no,depthTexture:new mh(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let Xe=t.properties.get(x);Xe.__ignoreDepthValues=d.ignoreDepthValues}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function $(wt){for(let Gt=0;Gt<wt.removed.length;Gt++){let ge=wt.removed[Gt],Re=M.indexOf(ge);Re>=0&&(M[Re]=null,R[Re].disconnect(ge))}for(let Gt=0;Gt<wt.added.length;Gt++){let ge=wt.added[Gt],Re=M.indexOf(ge);if(Re===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=M.length){M.push(ge),Re=Xe;break}else if(M[Xe]===null){M[Xe]=ge,Re=Xe;break}if(Re===-1)break}let Pe=R[Re];Pe&&Pe.connect(ge)}}let ht=new G,tt=new G;function at(wt,Gt,ge){ht.setFromMatrixPosition(Gt.matrixWorld),tt.setFromMatrixPosition(ge.matrixWorld);let Re=ht.distanceTo(tt),Pe=Gt.projectionMatrix.elements,Xe=ge.projectionMatrix.elements,Je=Pe[14]/(Pe[10]-1),Ie=Pe[14]/(Pe[10]+1),Be=(Pe[9]+1)/Pe[5],nt=(Pe[9]-1)/Pe[5],Se=(Pe[8]-1)/Pe[0],ut=(Xe[8]+1)/Xe[0],_e=Je*Se,Kt=Je*ut,ke=Re/(-Se+ut),be=ke*-Se;Gt.matrixWorld.decompose(wt.position,wt.quaternion,wt.scale),wt.translateX(be),wt.translateZ(ke),wt.matrixWorld.compose(wt.position,wt.quaternion,wt.scale),wt.matrixWorldInverse.copy(wt.matrixWorld).invert();let O=Je+ke,D=Ie+ke,Mt=_e-be,xe=Kt+(Re-be),pe=Be*Ie/D*O,fe=nt*Ie/D*O;wt.projectionMatrix.makePerspective(Mt,xe,pe,fe,O,D),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert()}function At(wt,Gt){Gt===null?wt.matrixWorld.copy(wt.matrix):wt.matrixWorld.multiplyMatrices(Gt.matrixWorld,wt.matrix),wt.matrixWorldInverse.copy(wt.matrixWorld).invert()}this.updateCamera=function(wt){if(s===null)return;P.near=I.near=T.near=wt.near,P.far=I.far=T.far=wt.far,(E!==P.near||ot!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,ot=P.far);let Gt=wt.parent,ge=P.cameras;At(P,Gt);for(let Re=0;Re<ge.length;Re++)At(ge[Re],Gt);ge.length===2?at(P,T,I):P.projectionMatrix.copy(T.projectionMatrix),xt(wt,P,Gt)};function xt(wt,Gt,ge){ge===null?wt.matrix.copy(Gt.matrixWorld):(wt.matrix.copy(ge.matrixWorld),wt.matrix.invert(),wt.matrix.multiply(Gt.matrixWorld)),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.updateMatrixWorld(!0),wt.projectionMatrix.copy(Gt.projectionMatrix),wt.projectionMatrixInverse.copy(Gt.projectionMatrixInverse),wt.isPerspectiveCamera&&(wt.fov=Cl*2*Math.atan(1/wt.projectionMatrix.elements[5]),wt.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(wt){c=wt,d!==null&&(d.fixedFoveation=wt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=wt)};let Nt=null;function re(wt,Gt){if(u=Gt.getViewerPose(h||a),y=Gt,u!==null){let ge=u.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let Re=!1;ge.length!==P.cameras.length&&(P.cameras.length=0,Re=!0);for(let Pe=0;Pe<ge.length;Pe++){let Xe=ge[Pe],Je=null;if(m!==null)Je=m.getViewport(Xe);else{let Be=f.getViewSubImage(d,Xe);Je=Be.viewport,Pe===0&&(t.setRenderTargetTextures(x,Be.colorTexture,d.ignoreDepthValues?void 0:Be.depthStencilTexture),t.setRenderTarget(x))}let Ie=Y[Pe];Ie===void 0&&(Ie=new Gi,Ie.layers.enable(Pe),Ie.viewport=new Fn,Y[Pe]=Ie),Ie.matrix.fromArray(Xe.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Xe.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Je.x,Je.y,Je.width,Je.height),Pe===0&&(P.matrix.copy(Ie.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Re===!0&&P.cameras.push(Ie)}}for(let ge=0;ge<R.length;ge++){let Re=M[ge],Pe=R[ge];Re!==null&&Pe!==void 0&&Pe.update(Re,Gt,h||a)}Nt&&Nt(wt,Gt),Gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Gt}),y=null}let ce=new hg;ce.setAnimationLoop(re),this.setAnimationLoop=function(wt){Nt=wt},this.dispose=function(){}}};function P2(i,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,cg(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,R,M,A){x.isMeshBasicMaterial||x.isMeshLambertMaterial?r(p,x):x.isMeshToonMaterial?(r(p,x),f(p,x)):x.isMeshPhongMaterial?(r(p,x),u(p,x)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&m(p,x,A)):x.isMeshMatcapMaterial?(r(p,x),y(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),v(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(a(p,x),x.isLineDashedMaterial&&o(p,x)):x.isPointsMaterial?c(p,x,R,M):x.isSpriteMaterial?h(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===ms&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===ms&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let R=t.get(x).envMap;if(R&&(p.envMap.value=R,p.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap){p.lightMap.value=x.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=x.lightMapIntensity*M,e(x.lightMap,p.lightMapTransform)}x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function a(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function o(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function c(p,x,R,M){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*R,p.scale.value=M*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function u(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function f(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),t.get(x).envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function m(p,x,R){p.ior.value=x.ior,x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ms&&p.clearcoatNormalScale.value.negate())),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=R.texture,p.transmissionSamplerSize.value.set(R.width,R.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,x){x.matcap&&(p.matcap.value=x.matcap)}function v(p,x){let R=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(R.matrixWorld),p.nearDistance.value=R.shadow.camera.near,p.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L2(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(R,M){let A=M.program;n.uniformBlockBinding(R,A)}function h(R,M){let A=s[R.id];A===void 0&&(y(R),A=u(R),s[R.id]=A,R.addEventListener("dispose",p));let C=M.program;n.updateUBOMapping(R,C);let T=t.render.frame;r[R.id]!==T&&(d(R),r[R.id]=T)}function u(R){let M=f();R.__bindingPointIndex=M;let A=i.createBuffer(),C=R.__size,T=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,A),A}function f(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let M=s[R.id],A=R.uniforms,C=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,I=A.length;T<I;T++){let Y=Array.isArray(A[T])?A[T]:[A[T]];for(let P=0,E=Y.length;P<E;P++){let ot=Y[P];if(m(ot,T,P,C)===!0){let vt=ot.__offset,Ft=Array.isArray(ot.value)?ot.value:[ot.value],$=0;for(let ht=0;ht<Ft.length;ht++){let tt=Ft[ht],at=v(tt);typeof tt=="number"||typeof tt=="boolean"?(ot.__data[0]=tt,i.bufferSubData(i.UNIFORM_BUFFER,vt+$,ot.__data)):tt.isMatrix3?(ot.__data[0]=tt.elements[0],ot.__data[1]=tt.elements[1],ot.__data[2]=tt.elements[2],ot.__data[3]=0,ot.__data[4]=tt.elements[3],ot.__data[5]=tt.elements[4],ot.__data[6]=tt.elements[5],ot.__data[7]=0,ot.__data[8]=tt.elements[6],ot.__data[9]=tt.elements[7],ot.__data[10]=tt.elements[8],ot.__data[11]=0):(tt.toArray(ot.__data,$),$+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,vt,ot.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(R,M,A,C){let T=R.value,I=M+"_"+A;if(C[I]===void 0)return typeof T=="number"||typeof T=="boolean"?C[I]=T:C[I]=T.clone(),!0;{let Y=C[I];if(typeof T=="number"||typeof T=="boolean"){if(Y!==T)return C[I]=T,!0}else if(Y.equals(T)===!1)return Y.copy(T),!0}return!1}function y(R){let M=R.uniforms,A=0,C=16;for(let I=0,Y=M.length;I<Y;I++){let P=Array.isArray(M[I])?M[I]:[M[I]];for(let E=0,ot=P.length;E<ot;E++){let vt=P[E],Ft=Array.isArray(vt.value)?vt.value:[vt.value];for(let $=0,ht=Ft.length;$<ht;$++){let tt=Ft[$],at=v(tt),At=A%C;At!==0&&C-At<at.boundary&&(A+=C-At),vt.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),vt.__offset=A,A+=at.storage}}}let T=A%C;return T>0&&(A+=C-T),R.__size=A,R.__cache={},this}function v(R){let M={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(M.boundary=4,M.storage=4):R.isVector2?(M.boundary=8,M.storage=8):R.isVector3||R.isColor?(M.boundary=16,M.storage=12):R.isVector4?(M.boundary=16,M.storage=16):R.isMatrix3?(M.boundary=48,M.storage=48):R.isMatrix4?(M.boundary=64,M.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),M}function p(R){let M=R.target;M.removeEventListener("dispose",p);let A=a.indexOf(M.__bindingPointIndex);a.splice(A,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function x(){for(let R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:c,update:h,dispose:x}}var Il=class{constructor(t={}){let{canvas:e=Hy(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let m=new Uint32Array(4),y=new Int32Array(4),v=null,p=null,x=[],R=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=On,this._useLegacyLights=!1,this.toneMapping=eo,this.toneMappingExposure=1;let M=this,A=!1,C=0,T=0,I=null,Y=-1,P=null,E=new Fn,ot=new Fn,vt=null,Ft=new fn(0),$=0,ht=e.width,tt=e.height,at=1,At=null,xt=null,Nt=new Fn(0,0,ht,tt),re=new Fn(0,0,ht,tt),ce=!1,wt=new Ll,Gt=!1,ge=!1,Re=null,Pe=new Un,Xe=new de,Je=new G,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Be(){return I===null?at:1}let nt=n;function Se(z,yt){for(let It=0;It<z.length;It++){let kt=z[It],Dt=e.getContext(kt,yt);if(Dt!==null)return Dt}return null}try{let z={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",V,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),nt===null){let yt=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&yt.shift(),nt=Se(yt,z),nt===null)throw Se(yt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&nt instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),nt.getShaderPrecisionFormat===void 0&&(nt.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let ut,_e,Kt,ke,be,O,D,Mt,xe,pe,fe,We,Jt,we,Qe,rn,me,yn,W,le,Me,it,pt,Qt;function ee(){ut=new JM(nt),_e=new WM(nt,ut,t),ut.init(_e),it=new R2(nt,ut,_e),Kt=new T2(nt,ut,_e),ke=new QM(nt),be=new p2,O=new A2(nt,ut,Kt,be,_e,it,ke),D=new qM(M),Mt=new ZM(M),xe=new a_(nt,_e),pt=new VM(nt,ut,xe,_e),pe=new jM(nt,xe,ke,pt),fe=new ib(nt,pe,xe,ke),W=new nb(nt,_e,O),rn=new XM(be),We=new d2(M,D,Mt,ut,_e,pt,rn),Jt=new P2(M,be),we=new g2,Qe=new b2(ut,_e),yn=new HM(M,D,Mt,Kt,fe,d,c),me=new w2(M,fe,_e),Qt=new L2(nt,ke,_e,Kt),le=new GM(nt,ut,ke,_e),Me=new KM(nt,ut,ke,_e),ke.programs=We.programs,M.capabilities=_e,M.extensions=ut,M.properties=be,M.renderLists=we,M.shadowMap=me,M.state=Kt,M.info=ke}ee();let ne=new jf(M,nt);this.xr=ne,this.getContext=function(){return nt},this.getContextAttributes=function(){return nt.getContextAttributes()},this.forceContextLoss=function(){let z=ut.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=ut.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(z){z!==void 0&&(at=z,this.setSize(ht,tt,!1))},this.getSize=function(z){return z.set(ht,tt)},this.setSize=function(z,yt,It=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ht=z,tt=yt,e.width=Math.floor(z*at),e.height=Math.floor(yt*at),It===!0&&(e.style.width=z+"px",e.style.height=yt+"px"),this.setViewport(0,0,z,yt)},this.getDrawingBufferSize=function(z){return z.set(ht*at,tt*at).floor()},this.setDrawingBufferSize=function(z,yt,It){ht=z,tt=yt,at=It,e.width=Math.floor(z*It),e.height=Math.floor(yt*It),this.setViewport(0,0,z,yt)},this.getCurrentViewport=function(z){return z.copy(E)},this.getViewport=function(z){return z.copy(Nt)},this.setViewport=function(z,yt,It,kt){z.isVector4?Nt.set(z.x,z.y,z.z,z.w):Nt.set(z,yt,It,kt),Kt.viewport(E.copy(Nt).multiplyScalar(at).floor())},this.getScissor=function(z){return z.copy(re)},this.setScissor=function(z,yt,It,kt){z.isVector4?re.set(z.x,z.y,z.z,z.w):re.set(z,yt,It,kt),Kt.scissor(ot.copy(re).multiplyScalar(at).floor())},this.getScissorTest=function(){return ce},this.setScissorTest=function(z){Kt.setScissorTest(ce=z)},this.setOpaqueSort=function(z){At=z},this.setTransparentSort=function(z){xt=z},this.getClearColor=function(z){return z.copy(yn.getClearColor())},this.setClearColor=function(){yn.setClearColor.apply(yn,arguments)},this.getClearAlpha=function(){return yn.getClearAlpha()},this.setClearAlpha=function(){yn.setClearAlpha.apply(yn,arguments)},this.clear=function(z=!0,yt=!0,It=!0){let kt=0;if(z){let Dt=!1;if(I!==null){let Le=I.texture.format;Dt=Le===ig||Le===ng||Le===eg}if(Dt){let Le=I.texture.type,$e=Le===no||Le===Kr||Le===Sd||Le===Co||Le===Q0||Le===tg,en=yn.getClearColor(),an=yn.getClearAlpha(),dn=en.r,ln=en.g,hn=en.b;$e?(m[0]=dn,m[1]=ln,m[2]=hn,m[3]=an,nt.clearBufferuiv(nt.COLOR,0,m)):(y[0]=dn,y[1]=ln,y[2]=hn,y[3]=an,nt.clearBufferiv(nt.COLOR,0,y))}else kt|=nt.COLOR_BUFFER_BIT}yt&&(kt|=nt.DEPTH_BUFFER_BIT),It&&(kt|=nt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt.clear(kt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",V,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),we.dispose(),Qe.dispose(),be.dispose(),D.dispose(),Mt.dispose(),fe.dispose(),pt.dispose(),Qt.dispose(),We.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",He),ne.removeEventListener("sessionend",Ne),Re&&(Re.dispose(),Re=null),on.stop()};function ft(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function V(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let z=ke.autoReset,yt=me.enabled,It=me.autoUpdate,kt=me.needsUpdate,Dt=me.type;ee(),ke.autoReset=z,me.enabled=yt,me.autoUpdate=It,me.needsUpdate=kt,me.type=Dt}function Ot(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Xt(z){let yt=z.target;yt.removeEventListener("dispose",Xt),oe(yt)}function oe(z){he(z),be.remove(z)}function he(z){let yt=be.get(z).programs;yt!==void 0&&(yt.forEach(function(It){We.releaseProgram(It)}),z.isShaderMaterial&&We.releaseShaderCache(z))}this.renderBufferDirect=function(z,yt,It,kt,Dt,Le){yt===null&&(yt=Ie);let $e=Dt.isMesh&&Dt.matrixWorld.determinant()<0,en=Ln(z,yt,It,kt,Dt);Kt.setMaterial(kt,$e);let an=It.index,dn=1;if(kt.wireframe===!0){if(an=pe.getWireframeAttribute(It),an===void 0)return;dn=2}let ln=It.drawRange,hn=It.attributes.position,Vn=ln.start*dn,wi=(ln.start+ln.count)*dn;Le!==null&&(Vn=Math.max(Vn,Le.start*dn),wi=Math.min(wi,(Le.start+Le.count)*dn)),an!==null?(Vn=Math.max(Vn,0),wi=Math.min(wi,an.count)):hn!=null&&(Vn=Math.max(Vn,0),wi=Math.min(wi,hn.count));let Zn=wi-Vn;if(Zn<0||Zn===1/0)return;pt.setup(Dt,kt,en,It,an);let Hs,Jn=le;if(an!==null&&(Hs=xe.get(an),Jn=Me,Jn.setIndex(Hs)),Dt.isMesh)kt.wireframe===!0?(Kt.setLineWidth(kt.wireframeLinewidth*Be()),Jn.setMode(nt.LINES)):Jn.setMode(nt.TRIANGLES);else if(Dt.isLine){let pn=kt.linewidth;pn===void 0&&(pn=1),Kt.setLineWidth(pn*Be()),Dt.isLineSegments?Jn.setMode(nt.LINES):Dt.isLineLoop?Jn.setMode(nt.LINE_LOOP):Jn.setMode(nt.LINE_STRIP)}else Dt.isPoints?Jn.setMode(nt.POINTS):Dt.isSprite&&Jn.setMode(nt.TRIANGLES);if(Dt.isBatchedMesh)Jn.renderMultiDraw(Dt._multiDrawStarts,Dt._multiDrawCounts,Dt._multiDrawCount);else if(Dt.isInstancedMesh)Jn.renderInstances(Vn,Zn,Dt.count);else if(It.isInstancedBufferGeometry){let pn=It._maxInstanceCount!==void 0?It._maxInstanceCount:1/0,Nr=Math.min(It.instanceCount,pn);Jn.renderInstances(Vn,Zn,Nr)}else Jn.render(Vn,Zn)};function De(z,yt,It){z.transparent===!0&&z.side===mn&&z.forceSinglePass===!1?(z.side=ms,z.needsUpdate=!0,ci(z,yt,It),z.side=io,z.needsUpdate=!0,ci(z,yt,It),z.side=mn):ci(z,yt,It)}this.compile=function(z,yt,It=null){It===null&&(It=z),p=Qe.get(It),p.init(),R.push(p),It.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(yt.layers)&&(p.pushLight(Dt),Dt.castShadow&&p.pushShadow(Dt))}),z!==It&&z.traverseVisible(function(Dt){Dt.isLight&&Dt.layers.test(yt.layers)&&(p.pushLight(Dt),Dt.castShadow&&p.pushShadow(Dt))}),p.setupLights(M._useLegacyLights);let kt=new Set;return z.traverse(function(Dt){let Le=Dt.material;if(Le)if(Array.isArray(Le))for(let $e=0;$e<Le.length;$e++){let en=Le[$e];De(en,It,Dt),kt.add(en)}else De(Le,It,Dt),kt.add(Le)}),R.pop(),p=null,kt},this.compileAsync=function(z,yt,It=null){let kt=this.compile(z,yt,It);return new Promise(Dt=>{function Le(){if(kt.forEach(function($e){be.get($e).currentProgram.isReady()&&kt.delete($e)}),kt.size===0){Dt(z);return}setTimeout(Le,10)}ut.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let te=null;function Ue(z){te&&te(z)}function He(){on.stop()}function Ne(){on.start()}let on=new hg;on.setAnimationLoop(Ue),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(z){te=z,ne.setAnimationLoop(z),z===null?on.stop():on.start()},ne.addEventListener("sessionstart",He),ne.addEventListener("sessionend",Ne),this.render=function(z,yt){if(yt!==void 0&&yt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.parent===null&&yt.matrixWorldAutoUpdate===!0&&yt.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(yt),yt=ne.getCamera()),z.isScene===!0&&z.onBeforeRender(M,z,yt,I),p=Qe.get(z,R.length),p.init(),R.push(p),Pe.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),wt.setFromProjectionMatrix(Pe),ge=this.localClippingEnabled,Gt=rn.init(this.clippingPlanes,ge),v=we.get(z,x.length),v.init(),x.push(v),un(z,yt,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(At,xt),this.info.render.frame++,Gt===!0&&rn.beginShadows();let It=p.state.shadowsArray;if(me.render(It,z,yt),Gt===!0&&rn.endShadows(),this.info.autoReset===!0&&this.info.reset(),yn.render(v,z),p.setupLights(M._useLegacyLights),yt.isArrayCamera){let kt=yt.cameras;for(let Dt=0,Le=kt.length;Dt<Le;Dt++){let $e=kt[Dt];gn(v,z,$e,$e.viewport)}}else gn(v,z,yt);I!==null&&(O.updateMultisampleRenderTarget(I),O.updateRenderTargetMipmap(I)),z.isScene===!0&&z.onAfterRender(M,z,yt),pt.resetDefaultState(),Y=-1,P=null,R.pop(),R.length>0?p=R[R.length-1]:p=null,x.pop(),x.length>0?v=x[x.length-1]:v=null};function un(z,yt,It,kt){if(z.visible===!1)return;if(z.layers.test(yt.layers)){if(z.isGroup)It=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(yt);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||wt.intersectsSprite(z)){kt&&Je.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Pe);let $e=fe.update(z),en=z.material;en.visible&&v.push(z,$e,en,It,Je.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||wt.intersectsObject(z))){let $e=fe.update(z),en=z.material;if(kt&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),Je.copy(z.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Je.copy($e.boundingSphere.center)),Je.applyMatrix4(z.matrixWorld).applyMatrix4(Pe)),Array.isArray(en)){let an=$e.groups;for(let dn=0,ln=an.length;dn<ln;dn++){let hn=an[dn],Vn=en[hn.materialIndex];Vn&&Vn.visible&&v.push(z,$e,Vn,It,Je.z,hn)}}else en.visible&&v.push(z,$e,en,It,Je.z,null)}}let Le=z.children;for(let $e=0,en=Le.length;$e<en;$e++)un(Le[$e],yt,It,kt)}function gn(z,yt,It,kt){let Dt=z.opaque,Le=z.transmissive,$e=z.transparent;p.setupLightsView(It),Gt===!0&&rn.setGlobalState(M.clippingPlanes,It),Le.length>0&&Pn(Dt,Le,yt,It),kt&&Kt.viewport(E.copy(kt)),Dt.length>0&&Rn(Dt,yt,It),Le.length>0&&Rn(Le,yt,It),$e.length>0&&Rn($e,yt,It),Kt.buffers.depth.setTest(!0),Kt.buffers.depth.setMask(!0),Kt.buffers.color.setMask(!0),Kt.setPolygonOffset(!1)}function Pn(z,yt,It,kt){if((It.isScene===!0?It.overrideMaterial:null)!==null)return;let Le=_e.isWebGL2;Re===null&&(Re=new Lr(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")?Rl:no,minFilter:Al,samples:Le?4:0})),M.getDrawingBufferSize(Xe),Le?Re.setSize(Xe.x,Xe.y):Re.setSize(ih(Xe.x),ih(Xe.y));let $e=M.getRenderTarget();M.setRenderTarget(Re),M.getClearColor(Ft),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear();let en=M.toneMapping;M.toneMapping=eo,Rn(z,It,kt),O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re);let an=!1;for(let dn=0,ln=yt.length;dn<ln;dn++){let hn=yt[dn],Vn=hn.object,wi=hn.geometry,Zn=hn.material,Hs=hn.group;if(Zn.side===mn&&Vn.layers.test(kt.layers)){let Jn=Zn.side;Zn.side=ms,Zn.needsUpdate=!0,zn(Vn,It,kt,wi,Zn,Hs),Zn.side=Jn,Zn.needsUpdate=!0,an=!0}}an===!0&&(O.updateMultisampleRenderTarget(Re),O.updateRenderTargetMipmap(Re)),M.setRenderTarget($e),M.setClearColor(Ft,$),M.toneMapping=en}function Rn(z,yt,It){let kt=yt.isScene===!0?yt.overrideMaterial:null;for(let Dt=0,Le=z.length;Dt<Le;Dt++){let $e=z[Dt],en=$e.object,an=$e.geometry,dn=kt===null?$e.material:kt,ln=$e.group;en.layers.test(It.layers)&&zn(en,yt,It,an,dn,ln)}}function zn(z,yt,It,kt,Dt,Le){z.onBeforeRender(M,yt,It,kt,Dt,Le),z.modelViewMatrix.multiplyMatrices(It.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),Dt.onBeforeRender(M,yt,It,kt,z,Le),Dt.transparent===!0&&Dt.side===mn&&Dt.forceSinglePass===!1?(Dt.side=ms,Dt.needsUpdate=!0,M.renderBufferDirect(It,yt,kt,Dt,z,Le),Dt.side=io,Dt.needsUpdate=!0,M.renderBufferDirect(It,yt,kt,Dt,z,Le),Dt.side=mn):M.renderBufferDirect(It,yt,kt,Dt,z,Le),z.onAfterRender(M,yt,It,kt,Dt,Le)}function ci(z,yt,It){yt.isScene!==!0&&(yt=Ie);let kt=be.get(z),Dt=p.state.lights,Le=p.state.shadowsArray,$e=Dt.state.version,en=We.getParameters(z,Dt.state,Le,yt,It),an=We.getProgramCacheKey(en),dn=kt.programs;kt.environment=z.isMeshStandardMaterial?yt.environment:null,kt.fog=yt.fog,kt.envMap=(z.isMeshStandardMaterial?Mt:D).get(z.envMap||kt.environment),dn===void 0&&(z.addEventListener("dispose",Xt),dn=new Map,kt.programs=dn);let ln=dn.get(an);if(ln!==void 0){if(kt.currentProgram===ln&&kt.lightsStateVersion===$e)return hs(z,en),ln}else en.uniforms=We.getUniforms(z),z.onBuild(It,en,M),z.onBeforeCompile(en,M),ln=We.acquireProgram(en,an),dn.set(an,ln),kt.uniforms=en.uniforms;let hn=kt.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(hn.clippingPlanes=rn.uniform),hs(z,en),kt.needsLights=ks(z),kt.lightsStateVersion=$e,kt.needsLights&&(hn.ambientLightColor.value=Dt.state.ambient,hn.lightProbe.value=Dt.state.probe,hn.directionalLights.value=Dt.state.directional,hn.directionalLightShadows.value=Dt.state.directionalShadow,hn.spotLights.value=Dt.state.spot,hn.spotLightShadows.value=Dt.state.spotShadow,hn.rectAreaLights.value=Dt.state.rectArea,hn.ltc_1.value=Dt.state.rectAreaLTC1,hn.ltc_2.value=Dt.state.rectAreaLTC2,hn.pointLights.value=Dt.state.point,hn.pointLightShadows.value=Dt.state.pointShadow,hn.hemisphereLights.value=Dt.state.hemi,hn.directionalShadowMap.value=Dt.state.directionalShadowMap,hn.directionalShadowMatrix.value=Dt.state.directionalShadowMatrix,hn.spotShadowMap.value=Dt.state.spotShadowMap,hn.spotLightMatrix.value=Dt.state.spotLightMatrix,hn.spotLightMap.value=Dt.state.spotLightMap,hn.pointShadowMap.value=Dt.state.pointShadowMap,hn.pointShadowMatrix.value=Dt.state.pointShadowMatrix),kt.currentProgram=ln,kt.uniformsList=null,ln}function zs(z){if(z.uniformsList===null){let yt=z.currentProgram.getUniforms();z.uniformsList=Pa.seqWithValue(yt.seq,z.uniforms)}return z.uniformsList}function hs(z,yt){let It=be.get(z);It.outputColorSpace=yt.outputColorSpace,It.batching=yt.batching,It.instancing=yt.instancing,It.instancingColor=yt.instancingColor,It.skinning=yt.skinning,It.morphTargets=yt.morphTargets,It.morphNormals=yt.morphNormals,It.morphColors=yt.morphColors,It.morphTargetsCount=yt.morphTargetsCount,It.numClippingPlanes=yt.numClippingPlanes,It.numIntersection=yt.numClipIntersection,It.vertexAlphas=yt.vertexAlphas,It.vertexTangents=yt.vertexTangents,It.toneMapping=yt.toneMapping}function Ln(z,yt,It,kt,Dt){yt.isScene!==!0&&(yt=Ie),O.resetTextureUnits();let Le=yt.fog,$e=kt.isMeshStandardMaterial?yt.environment:null,en=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Pr,an=(kt.isMeshStandardMaterial?Mt:D).get(kt.envMap||$e),dn=kt.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,ln=!!It.attributes.tangent&&(!!kt.normalMap||kt.anisotropy>0),hn=!!It.morphAttributes.position,Vn=!!It.morphAttributes.normal,wi=!!It.morphAttributes.color,Zn=eo;kt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Zn=M.toneMapping);let Hs=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,Jn=Hs!==void 0?Hs.length:0,pn=be.get(kt),Nr=p.state.lights;if(Gt===!0&&(ge===!0||z!==P)){let Ui=z===P&&kt.id===Y;rn.setState(kt,z,Ui)}let kn=!1;kt.version===pn.__version?(pn.needsLights&&pn.lightsStateVersion!==Nr.state.version||pn.outputColorSpace!==en||Dt.isBatchedMesh&&pn.batching===!1||!Dt.isBatchedMesh&&pn.batching===!0||Dt.isInstancedMesh&&pn.instancing===!1||!Dt.isInstancedMesh&&pn.instancing===!0||Dt.isSkinnedMesh&&pn.skinning===!1||!Dt.isSkinnedMesh&&pn.skinning===!0||Dt.isInstancedMesh&&pn.instancingColor===!0&&Dt.instanceColor===null||Dt.isInstancedMesh&&pn.instancingColor===!1&&Dt.instanceColor!==null||pn.envMap!==an||kt.fog===!0&&pn.fog!==Le||pn.numClippingPlanes!==void 0&&(pn.numClippingPlanes!==rn.numPlanes||pn.numIntersection!==rn.numIntersection)||pn.vertexAlphas!==dn||pn.vertexTangents!==ln||pn.morphTargets!==hn||pn.morphNormals!==Vn||pn.morphColors!==wi||pn.toneMapping!==Zn||_e.isWebGL2===!0&&pn.morphTargetsCount!==Jn)&&(kn=!0):(kn=!0,pn.__version=kt.version);let Vs=pn.currentProgram;kn===!0&&(Vs=ci(kt,yt,Dt));let Or=!1,ho=!1,Xa=!1,Ti=Vs.getUniforms(),Di=pn.uniforms;if(Kt.useProgram(Vs.program)&&(Or=!0,ho=!0,Xa=!0),kt.id!==Y&&(Y=kt.id,ho=!0),Or||P!==z){Ti.setValue(nt,"projectionMatrix",z.projectionMatrix),Ti.setValue(nt,"viewMatrix",z.matrixWorldInverse);let Ui=Ti.map.cameraPosition;Ui!==void 0&&Ui.setValue(nt,Je.setFromMatrixPosition(z.matrixWorld)),_e.logarithmicDepthBuffer&&Ti.setValue(nt,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(kt.isMeshPhongMaterial||kt.isMeshToonMaterial||kt.isMeshLambertMaterial||kt.isMeshBasicMaterial||kt.isMeshStandardMaterial||kt.isShaderMaterial)&&Ti.setValue(nt,"isOrthographic",z.isOrthographicCamera===!0),P!==z&&(P=z,ho=!0,Xa=!0)}if(Dt.isSkinnedMesh){Ti.setOptional(nt,Dt,"bindMatrix"),Ti.setOptional(nt,Dt,"bindMatrixInverse");let Ui=Dt.skeleton;Ui&&(_e.floatVertexTextures?(Ui.boneTexture===null&&Ui.computeBoneTexture(),Ti.setValue(nt,"boneTexture",Ui.boneTexture,O)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Dt.isBatchedMesh&&(Ti.setOptional(nt,Dt,"batchingTexture"),Ti.setValue(nt,"batchingTexture",Dt._matricesTexture,O));let us=It.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0&&_e.isWebGL2===!0)&&W.update(Dt,It,Vs),(ho||pn.receiveShadow!==Dt.receiveShadow)&&(pn.receiveShadow=Dt.receiveShadow,Ti.setValue(nt,"receiveShadow",Dt.receiveShadow)),kt.isMeshGouraudMaterial&&kt.envMap!==null&&(Di.envMap.value=an,Di.flipEnvMap.value=an.isCubeTexture&&an.isRenderTargetTexture===!1?-1:1),ho&&(Ti.setValue(nt,"toneMappingExposure",M.toneMappingExposure),pn.needsLights&&_n(Di,Xa),Le&&kt.fog===!0&&Jt.refreshFogUniforms(Di,Le),Jt.refreshMaterialUniforms(Di,kt,at,tt,Re),Pa.upload(nt,zs(pn),Di,O)),kt.isShaderMaterial&&kt.uniformsNeedUpdate===!0&&(Pa.upload(nt,zs(pn),Di,O),kt.uniformsNeedUpdate=!1),kt.isSpriteMaterial&&Ti.setValue(nt,"center",Dt.center),Ti.setValue(nt,"modelViewMatrix",Dt.modelViewMatrix),Ti.setValue(nt,"normalMatrix",Dt.normalMatrix),Ti.setValue(nt,"modelMatrix",Dt.matrixWorld),kt.isShaderMaterial||kt.isRawShaderMaterial){let Ui=kt.uniformsGroups;for(let xn=0,Gs=Ui.length;xn<Gs;xn++)if(_e.isWebGL2){let jn=Ui[xn];Qt.update(jn,Vs),Qt.bind(jn,Vs)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Vs}function _n(z,yt){z.ambientLightColor.needsUpdate=yt,z.lightProbe.needsUpdate=yt,z.directionalLights.needsUpdate=yt,z.directionalLightShadows.needsUpdate=yt,z.pointLights.needsUpdate=yt,z.pointLightShadows.needsUpdate=yt,z.spotLights.needsUpdate=yt,z.spotLightShadows.needsUpdate=yt,z.rectAreaLights.needsUpdate=yt,z.hemisphereLights.needsUpdate=yt}function ks(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(z,yt,It){be.get(z.texture).__webglTexture=yt,be.get(z.depthTexture).__webglTexture=It;let kt=be.get(z);kt.__hasExternalTextures=!0,kt.__hasExternalTextures&&(kt.__autoAllocateDepthBuffer=It===void 0,kt.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),kt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(z,yt){let It=be.get(z);It.__webglFramebuffer=yt,It.__useDefaultFramebuffer=yt===void 0},this.setRenderTarget=function(z,yt=0,It=0){I=z,C=yt,T=It;let kt=!0,Dt=null,Le=!1,$e=!1;if(z){let an=be.get(z);an.__useDefaultFramebuffer!==void 0?(Kt.bindFramebuffer(nt.FRAMEBUFFER,null),kt=!1):an.__webglFramebuffer===void 0?O.setupRenderTarget(z):an.__hasExternalTextures&&O.rebindTextures(z,be.get(z.texture).__webglTexture,be.get(z.depthTexture).__webglTexture);let dn=z.texture;(dn.isData3DTexture||dn.isDataArrayTexture||dn.isCompressedArrayTexture)&&($e=!0);let ln=be.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(ln[yt])?Dt=ln[yt][It]:Dt=ln[yt],Le=!0):_e.isWebGL2&&z.samples>0&&O.useMultisampledRTT(z)===!1?Dt=be.get(z).__webglMultisampledFramebuffer:Array.isArray(ln)?Dt=ln[It]:Dt=ln,E.copy(z.viewport),ot.copy(z.scissor),vt=z.scissorTest}else E.copy(Nt).multiplyScalar(at).floor(),ot.copy(re).multiplyScalar(at).floor(),vt=ce;if(Kt.bindFramebuffer(nt.FRAMEBUFFER,Dt)&&_e.drawBuffers&&kt&&Kt.drawBuffers(z,Dt),Kt.viewport(E),Kt.scissor(ot),Kt.setScissorTest(vt),Le){let an=be.get(z.texture);nt.framebufferTexture2D(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,nt.TEXTURE_CUBE_MAP_POSITIVE_X+yt,an.__webglTexture,It)}else if($e){let an=be.get(z.texture),dn=yt||0;nt.framebufferTextureLayer(nt.FRAMEBUFFER,nt.COLOR_ATTACHMENT0,an.__webglTexture,It||0,dn)}Y=-1},this.readRenderTargetPixels=function(z,yt,It,kt,Dt,Le,$e){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let en=be.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&$e!==void 0&&(en=en[$e]),en){Kt.bindFramebuffer(nt.FRAMEBUFFER,en);try{let an=z.texture,dn=an.format,ln=an.type;if(dn!==Ks&&it.convert(dn)!==nt.getParameter(nt.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let hn=ln===Rl&&(ut.has("EXT_color_buffer_half_float")||_e.isWebGL2&&ut.has("EXT_color_buffer_float"));if(ln!==no&&it.convert(ln)!==nt.getParameter(nt.IMPLEMENTATION_COLOR_READ_TYPE)&&!(ln===Qr&&(_e.isWebGL2||ut.has("OES_texture_float")||ut.has("WEBGL_color_buffer_float")))&&!hn){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}yt>=0&&yt<=z.width-kt&&It>=0&&It<=z.height-Dt&&nt.readPixels(yt,It,kt,Dt,it.convert(dn),it.convert(ln),Le)}finally{let an=I!==null?be.get(I).__webglFramebuffer:null;Kt.bindFramebuffer(nt.FRAMEBUFFER,an)}}},this.copyFramebufferToTexture=function(z,yt,It=0){let kt=Math.pow(2,-It),Dt=Math.floor(yt.image.width*kt),Le=Math.floor(yt.image.height*kt);O.setTexture2D(yt,0),nt.copyTexSubImage2D(nt.TEXTURE_2D,It,0,0,z.x,z.y,Dt,Le),Kt.unbindTexture()},this.copyTextureToTexture=function(z,yt,It,kt=0){let Dt=yt.image.width,Le=yt.image.height,$e=it.convert(It.format),en=it.convert(It.type);O.setTexture2D(It,0),nt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,It.flipY),nt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,It.premultiplyAlpha),nt.pixelStorei(nt.UNPACK_ALIGNMENT,It.unpackAlignment),yt.isDataTexture?nt.texSubImage2D(nt.TEXTURE_2D,kt,z.x,z.y,Dt,Le,$e,en,yt.image.data):yt.isCompressedTexture?nt.compressedTexSubImage2D(nt.TEXTURE_2D,kt,z.x,z.y,yt.mipmaps[0].width,yt.mipmaps[0].height,$e,yt.mipmaps[0].data):nt.texSubImage2D(nt.TEXTURE_2D,kt,z.x,z.y,$e,en,yt.image),kt===0&&It.generateMipmaps&&nt.generateMipmap(nt.TEXTURE_2D),Kt.unbindTexture()},this.copyTextureToTexture3D=function(z,yt,It,kt,Dt=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Le=z.max.x-z.min.x+1,$e=z.max.y-z.min.y+1,en=z.max.z-z.min.z+1,an=it.convert(kt.format),dn=it.convert(kt.type),ln;if(kt.isData3DTexture)O.setTexture3D(kt,0),ln=nt.TEXTURE_3D;else if(kt.isDataArrayTexture||kt.isCompressedArrayTexture)O.setTexture2DArray(kt,0),ln=nt.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}nt.pixelStorei(nt.UNPACK_FLIP_Y_WEBGL,kt.flipY),nt.pixelStorei(nt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,kt.premultiplyAlpha),nt.pixelStorei(nt.UNPACK_ALIGNMENT,kt.unpackAlignment);let hn=nt.getParameter(nt.UNPACK_ROW_LENGTH),Vn=nt.getParameter(nt.UNPACK_IMAGE_HEIGHT),wi=nt.getParameter(nt.UNPACK_SKIP_PIXELS),Zn=nt.getParameter(nt.UNPACK_SKIP_ROWS),Hs=nt.getParameter(nt.UNPACK_SKIP_IMAGES),Jn=It.isCompressedTexture?It.mipmaps[Dt]:It.image;nt.pixelStorei(nt.UNPACK_ROW_LENGTH,Jn.width),nt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Jn.height),nt.pixelStorei(nt.UNPACK_SKIP_PIXELS,z.min.x),nt.pixelStorei(nt.UNPACK_SKIP_ROWS,z.min.y),nt.pixelStorei(nt.UNPACK_SKIP_IMAGES,z.min.z),It.isDataTexture||It.isData3DTexture?nt.texSubImage3D(ln,Dt,yt.x,yt.y,yt.z,Le,$e,en,an,dn,Jn.data):It.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),nt.compressedTexSubImage3D(ln,Dt,yt.x,yt.y,yt.z,Le,$e,en,an,Jn.data)):nt.texSubImage3D(ln,Dt,yt.x,yt.y,yt.z,Le,$e,en,an,dn,Jn),nt.pixelStorei(nt.UNPACK_ROW_LENGTH,hn),nt.pixelStorei(nt.UNPACK_IMAGE_HEIGHT,Vn),nt.pixelStorei(nt.UNPACK_SKIP_PIXELS,wi),nt.pixelStorei(nt.UNPACK_SKIP_ROWS,Zn),nt.pixelStorei(nt.UNPACK_SKIP_IMAGES,Hs),Dt===0&&kt.generateMipmaps&&nt.generateMipmap(ln),Kt.unbindTexture()},this.initTexture=function(z){z.isCubeTexture?O.setTextureCube(z,0):z.isData3DTexture?O.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?O.setTexture2DArray(z,0):O.setTexture2D(z,0),Kt.unbindTexture()},this.resetState=function(){C=0,T=0,I=null,Kt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ed?"display-p3":"srgb",e.unpackColorSpace=Wn.workingColorSpace===Gh?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===On?Lo:rg}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Lo?On:Pr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Kf=class extends Il{};Kf.prototype.isWebGL1Renderer=!0;var gh=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new fn(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xh=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},yh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=pr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},os=new G,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)os.fromBufferAttribute(this,e),os.applyMatrix4(t),this.setXYZ(e,os.x,os.y,os.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.applyNormalMatrix(t),this.setXYZ(e,os.x,os.y,os.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)os.fromBufferAttribute(this,e),os.transformDirection(t),this.setXYZ(e,os.x,os.y,os.z);return this}setX(t,e){return this.normalized&&(e=Gn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Gn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Gn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Gn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Gn(e,this.array),n=Gn(n,this.array),s=Gn(s,this.array),r=Gn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var _h=class extends Ts{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Ai,u=Ai,f,d){super(null,a,o,c,h,u,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dl=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sa=new Un,U0=new Un,Gc=[],N0=new ts,I2=new Un,_l=new Ze,vl=new xs,Ir=class extends Ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Dl(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sa),N0.copy(t.boundingBox).applyMatrix4(Sa),this.boundingBox.union(N0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sa),vl.copy(t.boundingSphere).applyMatrix4(Sa),this.boundingSphere.union(vl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vl.copy(this.boundingSphere),vl.applyMatrix4(n),t.ray.intersectsSphere(vl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sa),U0.multiplyMatrices(n,Sa),_l.matrixWorld=U0,_l.raycast(t,Gc);for(let a=0,o=Gc.length;a<o;a++){let c=Gc[a];c.instanceId=r,c.object=this,e.push(c)}Gc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Dl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ro=class extends gr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},O0=new G,F0=new G,B0=new Un,wf=new Io,Wc=new xs,Qf=class extends xi{constructor(t=new An,e=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)O0.fromBufferAttribute(e,s-1),F0.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=O0.distanceTo(F0);t.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,t.ray.intersectsSphere(Wc)===!1)return;B0.copy(s).invert(),wf.copy(t.ray).applyMatrix4(B0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=new G,u=new G,f=new G,d=new G,m=this.isLineSegments?2:1,y=n.index,p=n.attributes.position;if(y!==null){let x=Math.max(0,a.start),R=Math.min(y.count,a.start+a.count);for(let M=x,A=R-1;M<A;M+=m){let C=y.getX(M),T=y.getX(M+1);if(h.fromBufferAttribute(p,C),u.fromBufferAttribute(p,T),wf.distanceSqToSegment(h,u,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let Y=t.ray.origin.distanceTo(d);Y<t.near||Y>t.far||e.push({distance:Y,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let x=Math.max(0,a.start),R=Math.min(p.count,a.start+a.count);for(let M=x,A=R-1;M<A;M+=m){if(h.fromBufferAttribute(p,M),u.fromBufferAttribute(p,M+1),wf.distanceSqToSegment(h,u,d,f)>c)continue;d.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(d);T<t.near||T>t.far||e.push({distance:T,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},z0=new G,k0=new G,Do=class extends Qf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)z0.fromBufferAttribute(e,s),k0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+z0.distanceTo(k0);t.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ns=class extends Ts{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,m=(a-u)/d;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new de:new G);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,s=[],r=[],a=[],o=new G,c=new Un;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new G)}r[0]=new G,a[0]=new G;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),d<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Ri(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,y))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ri(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],m*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ul=class extends Bs{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new de,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=h-this.aY;c=d*u-m*f+this.aX,h=d*f+m*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},td=class extends Ul{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ad(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,f){let d=(a-r)/h-(o-r)/(h+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+f)+(c-o)/f;d*=u,m*=u,s(a,o,d,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Xc=new G,Tf=new Ad,Af=new Ad,Rf=new Ad,Uo=class extends Bs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Xc.subVectors(s[0],s[1]).add(s[0]),h=Xc);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Xc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(h.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(u),m);v<1e-4&&(v=1),y<1e-4&&(y=v),p<1e-4&&(p=v),Tf.initNonuniformCatmullRom(h.x,f.x,d.x,u.x,y,v,p),Af.initNonuniformCatmullRom(h.y,f.y,d.y,u.y,y,v,p),Rf.initNonuniformCatmullRom(h.z,f.z,d.z,u.z,y,v,p)}else this.curveType==="catmullrom"&&(Tf.initCatmullRom(h.x,f.x,d.x,u.x,this.tension),Af.initCatmullRom(h.y,f.y,d.y,u.y,this.tension),Rf.initCatmullRom(h.z,f.z,d.z,u.z,this.tension));return n.set(Tf.calc(c),Af.calc(c),Rf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function H0(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function D2(i,t){let e=1-i;return e*e*t}function U2(i,t){return 2*(1-i)*i*t}function N2(i,t){return i*i*t}function wl(i,t,e,n){return D2(i,t)+U2(i,e)+N2(i,n)}function O2(i,t){let e=1-i;return e*e*e*t}function F2(i,t){let e=1-i;return 3*e*e*i*t}function B2(i,t){return 3*(1-i)*i*i*t}function z2(i,t){return i*i*i*t}function Tl(i,t,e,n,s){return O2(i,t)+F2(i,e)+B2(i,n)+z2(i,s)}var vh=class extends Bs{constructor(t=new de,e=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new de){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tl(t,s.x,r.x,a.x,o.x),Tl(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ed=class extends Bs{constructor(t=new G,e=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tl(t,s.x,r.x,a.x,o.x),Tl(t,s.y,r.y,a.y,o.y),Tl(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mh=class extends Bs{constructor(t=new de,e=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new de){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new de){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nd=class extends Bs{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends Bs{constructor(t=new de,e=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new de){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wl(t,s.x,r.x,a.x),wl(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sh=class extends Bs{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wl(t,s.x,r.x,a.x),wl(t,s.y,r.y,a.y),wl(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eh=class extends Bs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new de){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(H0(o,c.x,h.x,u.x,f.x),H0(o,c.y,h.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new de().fromArray(s))}return this}},wh=Object.freeze({__proto__:null,ArcCurve:td,CatmullRomCurve3:Uo,CubicBezierCurve:vh,CubicBezierCurve3:ed,EllipseCurve:Ul,LineCurve:Mh,LineCurve3:nd,QuadraticBezierCurve:bh,QuadraticBezierCurve3:Sh,SplineCurve:Eh}),id=class extends Bs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new wh[s.type]().fromJSON(s))}return this}},Th=class extends id{constructor(t){super(),this.type="Path",this.currentPoint=new de,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Mh(this.currentPoint.clone(),new de(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new bh(this.currentPoint.clone(),new de(t,e),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new vh(this.currentPoint.clone(),new de(t,e),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Eh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new Ul(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ah=class i extends An{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],h=new G,u=new de;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let m=n+f/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[d]/t+1)/2,u.y=(a[d+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wi=class i extends An{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],m=[],y=0,v=[],p=n/2,x=0;R(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(m,2));function R(){let A=new G,C=new G,T=0,I=(e-t)/n;for(let Y=0;Y<=r;Y++){let P=[],E=Y/r,ot=E*(e-t)+t;for(let vt=0;vt<=s;vt++){let Ft=vt/s,$=Ft*c+o,ht=Math.sin($),tt=Math.cos($);C.x=ot*ht,C.y=-E*n+p,C.z=ot*tt,f.push(C.x,C.y,C.z),A.set(ht,I,tt).normalize(),d.push(A.x,A.y,A.z),m.push(Ft,1-E),P.push(y++)}v.push(P)}for(let Y=0;Y<s;Y++)for(let P=0;P<r;P++){let E=v[P][Y],ot=v[P+1][Y],vt=v[P+1][Y+1],Ft=v[P][Y+1];u.push(E,ot,Ft),u.push(ot,vt,Ft),T+=6}h.addGroup(x,T,0),x+=T}function M(A){let C=y,T=new de,I=new G,Y=0,P=A===!0?t:e,E=A===!0?1:-1;for(let vt=1;vt<=s;vt++)f.push(0,p*E,0),d.push(0,E,0),m.push(.5,.5),y++;let ot=y;for(let vt=0;vt<=s;vt++){let $=vt/s*c+o,ht=Math.cos($),tt=Math.sin($);I.x=P*tt,I.y=p*E,I.z=P*ht,f.push(I.x,I.y,I.z),d.push(0,E,0),T.x=ht*.5+.5,T.y=tt*.5*E+.5,m.push(T.x,T.y),y++}for(let vt=0;vt<s;vt++){let Ft=C+vt,$=ot+vt;A===!0?u.push($,$+1,Ft):u.push($+1,$,Ft),Y+=3}h.addGroup(x,Y,A===!0?1:2),x+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oo=class i extends Wi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sd=class i extends An{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(R){let M=new G,A=new G,C=new G;for(let T=0;T<e.length;T+=3)m(e[T+0],M),m(e[T+1],A),m(e[T+2],C),c(M,A,C,R)}function c(R,M,A,C){let T=C+1,I=[];for(let Y=0;Y<=T;Y++){I[Y]=[];let P=R.clone().lerp(A,Y/T),E=M.clone().lerp(A,Y/T),ot=T-Y;for(let vt=0;vt<=ot;vt++)vt===0&&Y===T?I[Y][vt]=P:I[Y][vt]=P.clone().lerp(E,vt/ot)}for(let Y=0;Y<T;Y++)for(let P=0;P<2*(T-Y)-1;P++){let E=Math.floor(P/2);P%2===0?(d(I[Y][E+1]),d(I[Y+1][E]),d(I[Y][E])):(d(I[Y][E+1]),d(I[Y+1][E+1]),d(I[Y+1][E]))}}function h(R){let M=new G;for(let A=0;A<r.length;A+=3)M.x=r[A+0],M.y=r[A+1],M.z=r[A+2],M.normalize().multiplyScalar(R),r[A+0]=M.x,r[A+1]=M.y,r[A+2]=M.z}function u(){let R=new G;for(let M=0;M<r.length;M+=3){R.x=r[M+0],R.y=r[M+1],R.z=r[M+2];let A=p(R)/2/Math.PI+.5,C=x(R)/Math.PI+.5;a.push(A,1-C)}y(),f()}function f(){for(let R=0;R<a.length;R+=6){let M=a[R+0],A=a[R+2],C=a[R+4],T=Math.max(M,A,C),I=Math.min(M,A,C);T>.9&&I<.1&&(M<.2&&(a[R+0]+=1),A<.2&&(a[R+2]+=1),C<.2&&(a[R+4]+=1))}}function d(R){r.push(R.x,R.y,R.z)}function m(R,M){let A=R*3;M.x=t[A+0],M.y=t[A+1],M.z=t[A+2]}function y(){let R=new G,M=new G,A=new G,C=new G,T=new de,I=new de,Y=new de;for(let P=0,E=0;P<r.length;P+=9,E+=6){R.set(r[P+0],r[P+1],r[P+2]),M.set(r[P+3],r[P+4],r[P+5]),A.set(r[P+6],r[P+7],r[P+8]),T.set(a[E+0],a[E+1]),I.set(a[E+2],a[E+3]),Y.set(a[E+4],a[E+5]),C.copy(R).add(M).add(A).divideScalar(3);let ot=p(C);v(T,E+0,R,ot),v(I,E+2,M,ot),v(Y,E+4,A,ot)}}function v(R,M,A,C){C<0&&R.x===1&&(a[M]=R.x-1),A.x===0&&A.z===0&&(a[M]=C/2/Math.PI+.5)}function p(R){return Math.atan2(R.z,-R.x)}function x(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Dr=class extends Th{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Th().fromJSON(s))}return this}},k2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=gg(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h,u,f,d,m;if(n&&(r=X2(i,t,r,e)),i.length>80*e){o=h=i[0],c=u=i[1];for(let y=e;y<s;y+=e)f=i[y],d=i[y+1],f<o&&(o=f),d<c&&(c=d),f>h&&(h=f),d>u&&(u=d);m=Math.max(h-o,u-c),m=m!==0?32767/m:0}return Nl(r,a,e,o,c,m,0),a}};function gg(i,t,e,n,s){let r,a;if(s===nS(i,t,e,n)>0)for(r=t;r<e;r+=n)a=V0(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=V0(r,i[r],i[r+1],a);return a&&Yh(a,a.next)&&(Fl(a),a=a.next),a}function No(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yh(e,e.next)||gi(e.prev,e,e.next)===0)){if(Fl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&J2(i,n,s,r);let o=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?V2(i,n,s,r):H2(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),Fl(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=G2(No(i),t,e),Nl(i,t,e,n,s,r,2)):a===2&&W2(i,t,e,n,s,r):Nl(No(i),t,e,n,s,r,1);break}}}function H2(i){let t=i.prev,e=i,n=i.next;if(gi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,u=s<r?s<a?s:a:r<a?r:a,f=o<c?o<h?o:h:c<h?c:h,d=s>r?s>a?s:a:r>a?r:a,m=o>c?o>h?o:h:c>h?c:h,y=n.next;for(;y!==t;){if(y.x>=u&&y.x<=d&&y.y>=f&&y.y<=m&&Aa(s,o,r,c,a,h,y.x,y.y)&&gi(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function V2(i,t,e,n){let s=i.prev,r=i,a=i.next;if(gi(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,f=r.y,d=a.y,m=o<c?o<h?o:h:c<h?c:h,y=u<f?u<d?u:d:f<d?f:d,v=o>c?o>h?o:h:c>h?c:h,p=u>f?u>d?u:d:f>d?f:d,x=rd(m,y,t,e,n),R=rd(v,p,t,e,n),M=i.prevZ,A=i.nextZ;for(;M&&M.z>=x&&A&&A.z<=R;){if(M.x>=m&&M.x<=v&&M.y>=y&&M.y<=p&&M!==s&&M!==a&&Aa(o,u,c,f,h,d,M.x,M.y)&&gi(M.prev,M,M.next)>=0||(M=M.prevZ,A.x>=m&&A.x<=v&&A.y>=y&&A.y<=p&&A!==s&&A!==a&&Aa(o,u,c,f,h,d,A.x,A.y)&&gi(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;M&&M.z>=x;){if(M.x>=m&&M.x<=v&&M.y>=y&&M.y<=p&&M!==s&&M!==a&&Aa(o,u,c,f,h,d,M.x,M.y)&&gi(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;A&&A.z<=R;){if(A.x>=m&&A.x<=v&&A.y>=y&&A.y<=p&&A!==s&&A!==a&&Aa(o,u,c,f,h,d,A.x,A.y)&&gi(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function G2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Yh(s,r)&&xg(s,n,n.next,r)&&Ol(s,r)&&Ol(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Fl(n),Fl(n.next),n=i=r),n=n.next}while(n!==i);return No(n)}function W2(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q2(a,o)){let c=yg(a,o);a=No(a,a.next),c=No(c,c.next),Nl(a,t,e,n,s,r,0),Nl(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function X2(i,t,e,n){let s=[],r,a,o,c,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=gg(i,o,c,n,!1),h===h.next&&(h.steiner=!0),s.push(K2(h));for(s.sort(q2),r=0;r<s.length;r++)e=Y2(s[r],e);return e}function q2(i,t){return i.x-t.x}function Y2(i,t){let e=$2(i,t);if(!e)return t;let n=yg(e,i);return No(n,n.next),No(e,e.next)}function $2(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,h=s.y,u=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Aa(a<h?r:n,a,c,h,a<h?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Ol(e,i)&&(f<u||f===u&&(e.x>s.x||e.x===s.x&&Z2(s,e)))&&(s=e,u=f)),e=e.next;while(e!==o);return s}function Z2(i,t){return gi(i.prev,i,t.prev)<0&&gi(t.next,i,i.next)<0}function J2(i,t,e,n){let s=i;do s.z===0&&(s.z=rd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,j2(s)}function j2(i){let t,e,n,s,r,a,o,c,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(c=h;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function rd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function K2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Aa(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Q2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!tS(i,t)&&(Ol(i,t)&&Ol(t,i)&&eS(i,t)&&(gi(i.prev,i,t.prev)||gi(i,t.prev,t))||Yh(i,t)&&gi(i.prev,i,i.next)>0&&gi(t.prev,t,t.next)>0)}function gi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yh(i,t){return i.x===t.x&&i.y===t.y}function xg(i,t,e,n){let s=Yc(gi(i,t,e)),r=Yc(gi(i,t,n)),a=Yc(gi(e,n,i)),o=Yc(gi(e,n,t));return!!(s!==r&&a!==o||s===0&&qc(i,e,t)||r===0&&qc(i,n,t)||a===0&&qc(e,i,n)||o===0&&qc(e,t,n))}function qc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yc(i){return i>0?1:i<0?-1:0}function tS(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&xg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ol(i,t){return gi(i.prev,i,i.next)<0?gi(i,t,i.next)>=0&&gi(i,i.prev,t)>=0:gi(i,t,i.prev)<0||gi(i,i.next,t)<0}function eS(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yg(i,t){let e=new od(i.i,i.x,i.y),n=new od(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function V0(i,t,e,n){let s=new od(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Fl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function od(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nS(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];G0(t),W0(n,t);let a=t.length;e.forEach(G0);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,W0(n,e[c]);let o=k2.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function G0(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function W0(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Bl=class i extends An{constructor(t=new Dr([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:iS,M,A=!1,C,T,I,Y;x&&(M=x.getSpacedPoints(u),A=!0,d=!1,C=x.computeFrenetFrames(u,!1),T=new G,I=new G,Y=new G),d||(p=0,m=0,y=0,v=0);let P=o.extractPoints(h),E=P.shape,ot=P.holes;if(!Qs.isClockWise(E)){E=E.reverse();for(let nt=0,Se=ot.length;nt<Se;nt++){let ut=ot[nt];Qs.isClockWise(ut)&&(ot[nt]=ut.reverse())}}let Ft=Qs.triangulateShape(E,ot),$=E;for(let nt=0,Se=ot.length;nt<Se;nt++){let ut=ot[nt];E=E.concat(ut)}function ht(nt,Se,ut){return Se||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(Se,ut)}let tt=E.length,at=Ft.length;function At(nt,Se,ut){let _e,Kt,ke,be=nt.x-Se.x,O=nt.y-Se.y,D=ut.x-nt.x,Mt=ut.y-nt.y,xe=be*be+O*O,pe=be*Mt-O*D;if(Math.abs(pe)>Number.EPSILON){let fe=Math.sqrt(xe),We=Math.sqrt(D*D+Mt*Mt),Jt=Se.x-O/fe,we=Se.y+be/fe,Qe=ut.x-Mt/We,rn=ut.y+D/We,me=((Qe-Jt)*Mt-(rn-we)*D)/(be*Mt-O*D);_e=Jt+be*me-nt.x,Kt=we+O*me-nt.y;let yn=_e*_e+Kt*Kt;if(yn<=2)return new de(_e,Kt);ke=Math.sqrt(yn/2)}else{let fe=!1;be>Number.EPSILON?D>Number.EPSILON&&(fe=!0):be<-Number.EPSILON?D<-Number.EPSILON&&(fe=!0):Math.sign(O)===Math.sign(Mt)&&(fe=!0),fe?(_e=-O,Kt=be,ke=Math.sqrt(xe)):(_e=be,Kt=O,ke=Math.sqrt(xe/2))}return new de(_e/ke,Kt/ke)}let xt=[];for(let nt=0,Se=$.length,ut=Se-1,_e=nt+1;nt<Se;nt++,ut++,_e++)ut===Se&&(ut=0),_e===Se&&(_e=0),xt[nt]=At($[nt],$[ut],$[_e]);let Nt=[],re,ce=xt.concat();for(let nt=0,Se=ot.length;nt<Se;nt++){let ut=ot[nt];re=[];for(let _e=0,Kt=ut.length,ke=Kt-1,be=_e+1;_e<Kt;_e++,ke++,be++)ke===Kt&&(ke=0),be===Kt&&(be=0),re[_e]=At(ut[_e],ut[ke],ut[be]);Nt.push(re),ce=ce.concat(re)}for(let nt=0;nt<p;nt++){let Se=nt/p,ut=m*Math.cos(Se*Math.PI/2),_e=y*Math.sin(Se*Math.PI/2)+v;for(let Kt=0,ke=$.length;Kt<ke;Kt++){let be=ht($[Kt],xt[Kt],_e);Pe(be.x,be.y,-ut)}for(let Kt=0,ke=ot.length;Kt<ke;Kt++){let be=ot[Kt];re=Nt[Kt];for(let O=0,D=be.length;O<D;O++){let Mt=ht(be[O],re[O],_e);Pe(Mt.x,Mt.y,-ut)}}}let wt=y+v;for(let nt=0;nt<tt;nt++){let Se=d?ht(E[nt],ce[nt],wt):E[nt];A?(I.copy(C.normals[0]).multiplyScalar(Se.x),T.copy(C.binormals[0]).multiplyScalar(Se.y),Y.copy(M[0]).add(I).add(T),Pe(Y.x,Y.y,Y.z)):Pe(Se.x,Se.y,0)}for(let nt=1;nt<=u;nt++)for(let Se=0;Se<tt;Se++){let ut=d?ht(E[Se],ce[Se],wt):E[Se];A?(I.copy(C.normals[nt]).multiplyScalar(ut.x),T.copy(C.binormals[nt]).multiplyScalar(ut.y),Y.copy(M[nt]).add(I).add(T),Pe(Y.x,Y.y,Y.z)):Pe(ut.x,ut.y,f/u*nt)}for(let nt=p-1;nt>=0;nt--){let Se=nt/p,ut=m*Math.cos(Se*Math.PI/2),_e=y*Math.sin(Se*Math.PI/2)+v;for(let Kt=0,ke=$.length;Kt<ke;Kt++){let be=ht($[Kt],xt[Kt],_e);Pe(be.x,be.y,f+ut)}for(let Kt=0,ke=ot.length;Kt<ke;Kt++){let be=ot[Kt];re=Nt[Kt];for(let O=0,D=be.length;O<D;O++){let Mt=ht(be[O],re[O],_e);A?Pe(Mt.x,Mt.y+M[u-1].y,M[u-1].x+ut):Pe(Mt.x,Mt.y,f+ut)}}}Gt(),ge();function Gt(){let nt=s.length/3;if(d){let Se=0,ut=tt*Se;for(let _e=0;_e<at;_e++){let Kt=Ft[_e];Xe(Kt[2]+ut,Kt[1]+ut,Kt[0]+ut)}Se=u+p*2,ut=tt*Se;for(let _e=0;_e<at;_e++){let Kt=Ft[_e];Xe(Kt[0]+ut,Kt[1]+ut,Kt[2]+ut)}}else{for(let Se=0;Se<at;Se++){let ut=Ft[Se];Xe(ut[2],ut[1],ut[0])}for(let Se=0;Se<at;Se++){let ut=Ft[Se];Xe(ut[0]+tt*u,ut[1]+tt*u,ut[2]+tt*u)}}n.addGroup(nt,s.length/3-nt,0)}function ge(){let nt=s.length/3,Se=0;Re($,Se),Se+=$.length;for(let ut=0,_e=ot.length;ut<_e;ut++){let Kt=ot[ut];Re(Kt,Se),Se+=Kt.length}n.addGroup(nt,s.length/3-nt,1)}function Re(nt,Se){let ut=nt.length;for(;--ut>=0;){let _e=ut,Kt=ut-1;Kt<0&&(Kt=nt.length-1);for(let ke=0,be=u+p*2;ke<be;ke++){let O=tt*ke,D=tt*(ke+1),Mt=Se+_e+O,xe=Se+Kt+O,pe=Se+Kt+D,fe=Se+_e+D;Je(Mt,xe,pe,fe)}}}function Pe(nt,Se,ut){c.push(nt),c.push(Se),c.push(ut)}function Xe(nt,Se,ut){Ie(nt),Ie(Se),Ie(ut);let _e=s.length/3,Kt=R.generateTopUV(n,s,_e-3,_e-2,_e-1);Be(Kt[0]),Be(Kt[1]),Be(Kt[2])}function Je(nt,Se,ut,_e){Ie(nt),Ie(Se),Ie(_e),Ie(Se),Ie(ut),Ie(_e);let Kt=s.length/3,ke=R.generateSideWallUV(n,s,Kt-6,Kt-3,Kt-2,Kt-1);Be(ke[0]),Be(ke[1]),Be(ke[3]),Be(ke[1]),Be(ke[2]),Be(ke[3])}function Ie(nt){s.push(c[nt*3+0]),s.push(c[nt*3+1]),s.push(c[nt*3+2])}function Be(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return sS(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new wh[s.type]().fromJSON(s)),new i(n,t.options)}},iS={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new de(r,a),new de(o,c),new de(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],f=t[n*3+2],d=t[s*3],m=t[s*3+1],y=t[s*3+2],v=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new de(a,1-c),new de(h,1-f),new de(d,1-y),new de(v,1-x)]:[new de(o,1-c),new de(u,1-f),new de(m,1-y),new de(p,1-x)]}};function sS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Rh=class i extends sd{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ch=class i extends An{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],h=[],u=[],f=t,d=(e-t)/s,m=new G,y=new de;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let x=r+p/n*a;m.x=f*Math.cos(x),m.y=f*Math.sin(x),c.push(m.x,m.y,m.z),h.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,u.push(y.x,y.y)}f+=d}for(let v=0;v<s;v++){let p=v*(n+1);for(let x=0;x<n;x++){let R=x+p,M=R,A=R+n+1,C=R+n+2,T=R+1;o.push(M,A,T),o.push(A,C,T)}}this.setIndex(o),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},zl=class i extends An{constructor(t=new Dr([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function h(u){let f=s.length/3,d=u.extractPoints(e),m=d.shape,y=d.holes;Qs.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,x=y.length;p<x;p++){let R=y[p];Qs.isClockWise(R)===!0&&(y[p]=R.reverse())}let v=Qs.triangulateShape(m,y);for(let p=0,x=y.length;p<x;p++){let R=y[p];m=m.concat(R)}for(let p=0,x=m.length;p<x;p++){let R=m[p];s.push(R.x,R.y,0),r.push(0,0,1),a.push(R.x,R.y)}for(let p=0,x=v.length;p<x;p++){let R=v[p],M=R[0]+f,A=R[1]+f,C=R[2]+f;n.push(M,A,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return rS(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function rS(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Xi=class i extends An{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,u=[],f=new G,d=new G,m=[],y=[],v=[],p=[];for(let x=0;x<=n;x++){let R=[],M=x/n,A=0;x===0&&a===0?A=.5/e:x===n&&c===Math.PI&&(A=-.5/e);for(let C=0;C<=e;C++){let T=C/e;f.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),y.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(T+A,1-M),R.push(h++)}u.push(R)}for(let x=0;x<n;x++)for(let R=0;R<e;R++){let M=u[x][R+1],A=u[x][R],C=u[x+1][R],T=u[x+1][R+1];(x!==0||a>0)&&m.push(M,A,T),(x!==n-1||c<Math.PI)&&m.push(A,C,T)}this.setIndex(m),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Na=class i extends An{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],h=[],u=new G,f=new G,d=new G;for(let m=0;m<=n;m++)for(let y=0;y<=s;y++){let v=y/s*r,p=m/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(v),f.y=(t+e*Math.cos(p))*Math.sin(v),f.z=e*Math.sin(p),o.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),h.push(y/s),h.push(m/n)}for(let m=1;m<=n;m++)for(let y=1;y<=s;y++){let v=(s+1)*m+y-1,p=(s+1)*(m-1)+y-1,x=(s+1)*(m-1)+y,R=(s+1)*m+y;a.push(v,p,R),a.push(p,x,R)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ph=class i extends An{constructor(t=new Sh(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new G,c=new G,h=new de,u=new G,f=[],d=[],m=[],y=[];v(),this.setIndex(y),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(m,2));function v(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),R(),x()}function p(M){u=t.getPointAt(M/e,u);let A=a.normals[M],C=a.binormals[M];for(let T=0;T<=s;T++){let I=T/s*Math.PI*2,Y=Math.sin(I),P=-Math.cos(I);c.x=P*A.x+Y*C.x,c.y=P*A.y+Y*C.y,c.z=P*A.z+Y*C.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,f.push(o.x,o.y,o.z)}}function x(){for(let M=1;M<=e;M++)for(let A=1;A<=s;A++){let C=(s+1)*(M-1)+(A-1),T=(s+1)*M+(A-1),I=(s+1)*M+A,Y=(s+1)*(M-1)+A;y.push(C,T,Y),y.push(T,I,Y)}}function R(){for(let M=0;M<=e;M++)for(let A=0;A<=s;A++)h.x=M/e,h.y=A/s,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new wh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Lh=class extends An{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new G,r=new G;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,u=c.length;h<u;++h){let f=c[h],d=f.start,m=f.count;for(let y=d,v=d+m;y<v;y+=3)for(let p=0;p<3;p++){let x=o.getX(y+p),R=o.getX(y+(p+1)%3);s.fromBufferAttribute(a,x),r.fromBufferAttribute(a,R),X0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let h=0;h<3;h++){let u=3*o+h,f=3*o+(h+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,f),X0(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ke(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function X0(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var Ih=class extends gr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new fn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Dh=class extends gr{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new fn(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Uh=class extends gr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Md,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function $c(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Oa=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ad=class extends Oa{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xm,endingEnd:Xm}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qm:r=t,o=2*e-n;break;case Ym:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qm:a=t,c=2*n-e;break;case Ym:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),v=y*y,p=v*y,x=-d*p+2*d*v-d*y,R=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*y+1,M=(-1-m)*p+(1.5+m)*v+.5*y,A=m*p-m*v;for(let C=0;C!==o;++C)r[C]=x*a[u+C]+R*a[h+C]+M*a[c+C]+A*a[f+C];return r}},ld=class extends Oa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(n-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[h+d]*f+a[c+d]*u;return r}},cd=class extends Oa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nr=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$c(e,this.TimeBufferType),this.values=$c(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$c(t.times,Array),values:$c(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ld(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ad(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jc:e=this.InterpolantFactoryMethodDiscrete;break;case Kc:e=this.InterpolantFactoryMethodLinear;break;case ef:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jc;case this.InterpolantFactoryMethodLinear:return Kc;case this.InterpolantFactoryMethodSmooth:return ef}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&oS(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ef,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)c=!0;else{let f=o*n,d=f-n,m=f+n;for(let y=0;y!==n;++y){let v=e[f+y];if(v!==e[d+y]||v!==e[m+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let m=0;m!==n;++m)e[d+m]=e[f+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};nr.prototype.TimeBufferType=Float32Array;nr.prototype.ValueBufferType=Float32Array;nr.prototype.DefaultInterpolation=Kc;var Oo=class extends nr{};Oo.prototype.ValueTypeName="bool";Oo.prototype.ValueBufferType=Array;Oo.prototype.DefaultInterpolation=jc;Oo.prototype.InterpolantFactoryMethodLinear=void 0;Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var hd=class extends nr{};hd.prototype.ValueTypeName="color";var ud=class extends nr{};ud.prototype.ValueTypeName="number";var fd=class extends Oa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)gs.slerpFlat(r,0,a,h-o,a,h,c);return r}},kl=class extends nr{InterpolantFactoryMethodLinear(t){return new fd(this.times,this.values,this.getValueSize(),t)}};kl.prototype.ValueTypeName="quaternion";kl.prototype.DefaultInterpolation=Kc;kl.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends nr{};Fo.prototype.ValueTypeName="string";Fo.prototype.ValueBufferType=Array;Fo.prototype.DefaultInterpolation=jc;Fo.prototype.InterpolantFactoryMethodLinear=void 0;Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var dd=class extends nr{};dd.prototype.ValueTypeName="vector";var pd=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let m=h[f],y=h[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null}}},aS=new pd,md=class{constructor(t){this.manager=t!==void 0?t:aS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};md.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nh=class extends xi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fn(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Oh=class extends Nh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Cf=new Un,q0=new G,Y0=new G,gd=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.map=null,this.mapPass=null,this.matrix=new Un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Fn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;q0.setFromMatrixPosition(t.matrixWorld),e.position.copy(q0),Y0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Y0),e.updateMatrixWorld(),Cf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xd=class extends gd{constructor(){super(new dh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fh=class extends Nh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xi.DEFAULT_UP),this.updateMatrix(),this.target=new xi,this.shadow=new xd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bh=class extends An{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Rd="\\[\\]\\.:\\/",lS=new RegExp("["+Rd+"]","g"),Cd="[^"+Rd+"]",cS="[^"+Rd.replace("\\.","")+"]",hS=/((?:WC+[\/:])*)/.source.replace("WC",Cd),uS=/(WCOD+)?/.source.replace("WCOD",cS),fS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cd),dS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cd),pS=new RegExp("^"+hS+uS+fS+dS+"$"),mS=["material","materials","bones","map"],yd=class{constructor(t,e,n){let s=n||fi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fi=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lS,"")}static parseTrackName(t){let e=pS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fi.Composite=yd;fi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fi.prototype.GetterByBindingType=[fi.prototype._getValue_direct,fi.prototype._getValue_array,fi.prototype._getValue_arrayElement,fi.prototype._getValue_toArray];fi.prototype.SetterByBindingTypeAndVersioning=[[fi.prototype._setValue_direct,fi.prototype._setValue_direct_setNeedsUpdate,fi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_array,fi.prototype._setValue_array_setNeedsUpdate,fi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_arrayElement,fi.prototype._setValue_arrayElement_setNeedsUpdate,fi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_fromArray,fi.prototype._setValue_fromArray_setNeedsUpdate,fi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GS=new Float32Array(1);var Bo=class extends yh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var zh=class{constructor(t,e,n=0,s=1/0){this.ray=new Io(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Pl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return _d(t,this,n,e),n.sort($0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)_d(t[s],this,n,e);return n.sort($0),n}};function $0(i,t){return i.distance-t.distance}function _d(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)_d(s[r],t,e,!0)}}var ki=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ri(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Z0=new G,Zc=new G,kh=class{constructor(t=new G,e=new G){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Z0.subVectors(t,this.start),Zc.subVectors(this.end,this.start);let n=Zc.dot(Zc),r=Zc.dot(Z0)/n;return e&&(r=Ri(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var _g={type:"change"},Pd={type:"start"},vg={type:"end"},$h=new Io,Mg=new Js,gS=Math.cos(70*Wh.DEG2RAD),Zh=class extends mr{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new G,this.cursor=new G,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zo.ROTATE,MIDDLE:zo.DOLLY,RIGHT:zo.PAN},this.touches={ONE:ko.ROTATE,TWO:ko.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(W){W.addEventListener("keydown",fe),this._domElementKeyEvents=W},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",fe),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(_g),n.update(),r=s.NONE},this.update=(function(){let W=new G,le=new gs().setFromUnitVectors(t.up,new G(0,1,0)),Me=le.clone().invert(),it=new G,pt=new gs,Qt=new G,ee=2*Math.PI;return function(ft=null){let V=n.object.position;W.copy(V).sub(n.target),W.applyQuaternion(le),o.setFromVector3(W),n.autoRotate&&r===s.NONE&&ot(P(ft)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let Ot=n.minAzimuthAngle,Xt=n.maxAzimuthAngle;isFinite(Ot)&&isFinite(Xt)&&(Ot<-Math.PI?Ot+=ee:Ot>Math.PI&&(Ot-=ee),Xt<-Math.PI?Xt+=ee:Xt>Math.PI&&(Xt-=ee),Ot<=Xt?o.theta=Math.max(Ot,Math.min(Xt,o.theta)):o.theta=o.theta>(Ot+Xt)/2?Math.max(Ot,o.theta):Math.min(Xt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&T||n.object.isOrthographicCamera?o.radius=xt(o.radius):o.radius=xt(o.radius*h),W.setFromSpherical(o),W.applyQuaternion(Me),V.copy(n.target).add(W),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0));let oe=!1;if(n.zoomToCursor&&T){let he=null;if(n.object.isPerspectiveCamera){let De=W.length();he=xt(De*h);let te=De-he;n.object.position.addScaledVector(A,te),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let De=new G(C.x,C.y,0);De.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),oe=!0;let te=new G(C.x,C.y,0);te.unproject(n.object),n.object.position.sub(te).add(De),n.object.updateMatrixWorld(),he=W.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;he!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(he).add(n.object.position):($h.origin.copy(n.object.position),$h.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot($h.direction))<gS?t.lookAt(n.target):(Mg.setFromNormalAndCoplanarPoint(n.object.up,n.target),$h.intersectPlane(Mg,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),oe=!0);return h=1,T=!1,oe||it.distanceToSquared(n.object.position)>a||8*(1-pt.dot(n.object.quaternion))>a||Qt.distanceToSquared(n.target)>0?(n.dispatchEvent(_g),it.copy(n.object.position),pt.copy(n.object.quaternion),Qt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",we),n.domElement.removeEventListener("pointerdown",be),n.domElement.removeEventListener("pointercancel",D),n.domElement.removeEventListener("lostpointercapture",D),n.domElement.removeEventListener("wheel",pe),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",D),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",fe),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new ki,c=new ki,h=1,u=new G,f=new de,d=new de,m=new de,y=new de,v=new de,p=new de,x=new de,R=new de,M=new de,A=new G,C=new de,T=!1,I=[],Y={};function P(W){return W!==null?2*Math.PI/60*n.autoRotateSpeed*W:2*Math.PI/60/60*n.autoRotateSpeed}function E(W){let le=Math.abs(W)/(100*Math.max(1,window.devicePixelRatio||1));return Math.pow(.95,n.zoomSpeed*le)}function ot(W){c.theta-=W}function vt(W){c.phi-=W}let Ft=(function(){let W=new G;return function(Me,it){W.setFromMatrixColumn(it,0),W.multiplyScalar(-Me),u.add(W)}})(),$=(function(){let W=new G;return function(Me,it){n.screenSpacePanning===!0?W.setFromMatrixColumn(it,1):(W.setFromMatrixColumn(it,0),W.crossVectors(n.object.up,W)),W.multiplyScalar(Me),u.add(W)}})(),ht=(function(){let W=new G;return function(Me,it){let pt=n.domElement;if(n.object.isPerspectiveCamera){let Qt=n.object.position;W.copy(Qt).sub(n.target);let ee=W.length();ee*=Math.tan(n.object.fov/2*Math.PI/180),Ft(2*Me*ee/pt.clientHeight,n.object.matrix),$(2*it*ee/pt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(Ft(Me*(n.object.right-n.object.left)/n.object.zoom/pt.clientWidth,n.object.matrix),$(it*(n.object.top-n.object.bottom)/n.object.zoom/pt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function tt(W){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h/=W:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function at(W){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h*=W:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function At(W,le){if(!n.zoomToCursor)return;T=!0;let Me=n.domElement.getBoundingClientRect(),it=W-Me.left,pt=le-Me.top,Qt=Me.width,ee=Me.height;C.x=it/Qt*2-1,C.y=-(pt/ee)*2+1,A.set(C.x,C.y,1).unproject(n.object).sub(n.object.position).normalize()}function xt(W){return Math.max(n.minDistance,Math.min(n.maxDistance,W))}function Nt(W){f.set(W.clientX,W.clientY)}function re(W){At(W.clientX,W.clientY),x.set(W.clientX,W.clientY)}function ce(W){y.set(W.clientX,W.clientY)}function wt(W){d.set(W.clientX,W.clientY),m.subVectors(d,f).multiplyScalar(n.rotateSpeed);let le=n.domElement;ot(2*Math.PI*m.x/le.clientHeight),vt(2*Math.PI*m.y/le.clientHeight),f.copy(d),n.update()}function Gt(W){R.set(W.clientX,W.clientY),M.subVectors(R,x),M.y>0?tt(E(M.y)):M.y<0&&at(E(M.y)),x.copy(R),n.update()}function ge(W){v.set(W.clientX,W.clientY),p.subVectors(v,y).multiplyScalar(n.panSpeed),ht(p.x,p.y),y.copy(v),n.update()}function Re(W){At(W.clientX,W.clientY),W.deltaY<0?at(E(W.deltaY)):W.deltaY>0&&tt(E(W.deltaY)),n.update()}function Pe(W){let le=!1;switch(W.code){case n.keys.UP:W.ctrlKey||W.metaKey||W.shiftKey?vt(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(0,n.keyPanSpeed),le=!0;break;case n.keys.BOTTOM:W.ctrlKey||W.metaKey||W.shiftKey?vt(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(0,-n.keyPanSpeed),le=!0;break;case n.keys.LEFT:W.ctrlKey||W.metaKey||W.shiftKey?ot(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(n.keyPanSpeed,0),le=!0;break;case n.keys.RIGHT:W.ctrlKey||W.metaKey||W.shiftKey?ot(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(-n.keyPanSpeed,0),le=!0;break}le&&(W.preventDefault(),n.update())}function Xe(W){if(I.length===1)f.set(W.pageX,W.pageY);else{let le=yn(W),Me=.5*(W.pageX+le.x),it=.5*(W.pageY+le.y);f.set(Me,it)}}function Je(W){if(I.length===1)y.set(W.pageX,W.pageY);else{let le=yn(W),Me=.5*(W.pageX+le.x),it=.5*(W.pageY+le.y);y.set(Me,it)}}function Ie(W){let le=yn(W),Me=W.pageX-le.x,it=W.pageY-le.y,pt=Math.sqrt(Me*Me+it*it);x.set(0,pt)}function Be(W){n.enableZoom&&Ie(W),n.enablePan&&Je(W)}function nt(W){n.enableZoom&&Ie(W),n.enableRotate&&Xe(W)}function Se(W){if(I.length==1)d.set(W.pageX,W.pageY);else{let Me=yn(W),it=.5*(W.pageX+Me.x),pt=.5*(W.pageY+Me.y);d.set(it,pt)}m.subVectors(d,f).multiplyScalar(n.rotateSpeed);let le=n.domElement;ot(2*Math.PI*m.x/le.clientHeight),vt(2*Math.PI*m.y/le.clientHeight),f.copy(d)}function ut(W){if(I.length===1)v.set(W.pageX,W.pageY);else{let le=yn(W),Me=.5*(W.pageX+le.x),it=.5*(W.pageY+le.y);v.set(Me,it)}p.subVectors(v,y).multiplyScalar(n.panSpeed),ht(p.x,p.y),y.copy(v)}function _e(W){let le=yn(W),Me=W.pageX-le.x,it=W.pageY-le.y,pt=Math.sqrt(Me*Me+it*it);if(R.set(0,pt),pt<1||x.y<1){x.copy(R);return}M.set(0,Math.pow(R.y/x.y,n.zoomSpeed)),tt(M.y),x.copy(R);let Qt=(W.pageX+le.x)*.5,ee=(W.pageY+le.y)*.5;At(Qt,ee)}function Kt(W){n.enableZoom&&_e(W),n.enablePan&&ut(W)}function ke(W){n.enableZoom&&_e(W),n.enableRotate&&Se(W)}function be(W){n.enabled!==!1&&(I.length===0&&(n.domElement.setPointerCapture(W.pointerId),n.domElement.addEventListener("pointermove",O),n.domElement.addEventListener("pointerup",D)),Qe(W),W.pointerType==="touch"?We(W):Mt(W))}function O(W){n.enabled!==!1&&(W.pointerType==="touch"?Jt(W):xe(W))}function D(W){if(!I.includes(W.pointerId))return;rn(W),I.length===0&&((!n.domElement.hasPointerCapture||n.domElement.hasPointerCapture(W.pointerId))&&n.domElement.releasePointerCapture(W.pointerId),n.domElement.removeEventListener("pointermove",O),n.domElement.removeEventListener("pointerup",D)),n.dispatchEvent(vg),r=s.NONE;let le=Y[I[0]];le&&We({pointerId:I[0],pageX:le.x,pageY:le.y})}function Mt(W){let le;switch(W.button){case 0:le=n.mouseButtons.LEFT;break;case 1:le=n.mouseButtons.MIDDLE;break;case 2:le=n.mouseButtons.RIGHT;break;default:le=-1}switch(le){case zo.DOLLY:if(n.enableZoom===!1)return;re(W),r=s.DOLLY;break;case zo.ROTATE:if(W.ctrlKey||W.metaKey||W.shiftKey){if(n.enablePan===!1)return;ce(W),r=s.PAN}else{if(n.enableRotate===!1)return;Nt(W),r=s.ROTATE}break;case zo.PAN:if(W.ctrlKey||W.metaKey||W.shiftKey){if(n.enableRotate===!1)return;Nt(W),r=s.ROTATE}else{if(n.enablePan===!1)return;ce(W),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Pd)}function xe(W){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;wt(W);break;case s.DOLLY:if(n.enableZoom===!1)return;Gt(W);break;case s.PAN:if(n.enablePan===!1)return;ge(W);break}}function pe(W){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(W.preventDefault(),n.dispatchEvent(Pd),Re(W),n.dispatchEvent(vg))}function fe(W){n.enabled===!1||n.enablePan===!1||Pe(W)}function We(W){switch(me(W),I.length){case 1:switch(n.touches.ONE){case ko.ROTATE:if(n.enableRotate===!1)return;Xe(W),r=s.TOUCH_ROTATE;break;case ko.PAN:if(n.enablePan===!1)return;Je(W),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case ko.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Be(W),r=s.TOUCH_DOLLY_PAN;break;case ko.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;nt(W),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Pd)}function Jt(W){switch(me(W),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Se(W),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;ut(W),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Kt(W),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ke(W),n.update();break;default:r=s.NONE}}function we(W){n.enabled!==!1&&W.preventDefault()}function Qe(W){I.push(W.pointerId)}function rn(W){delete Y[W.pointerId];for(let le=0;le<I.length;le++)if(I[le]==W.pointerId){I.splice(le,1);return}}function me(W){let le=Y[W.pointerId];le===void 0&&(le=new de,Y[W.pointerId]=le),le.set(W.pageX,W.pageY)}function yn(W){let le=W.pointerId===I[0]?I[1]:I[0];return Y[le]}n.domElement.addEventListener("contextmenu",we),n.domElement.addEventListener("pointerdown",be),n.domElement.addEventListener("pointercancel",D),n.domElement.addEventListener("lostpointercapture",D),n.domElement.addEventListener("wheel",pe,{passive:!1}),this.update()}};function bg(i,t,e){let n=new Zh(i,t),s=n.update.bind(n),r=new Set,a=null,o=()=>{a?.gesture||(a&&(a.gesture=!0),n.dispatchEvent({type:"gesturestart"}))};n.stopMotion=()=>{let h=i.position.clone(),u=n.target.clone(),f=n.enableDamping;n.enableDamping=!1,s(),i.position.copy(h),n.target.copy(u),n.enableDamping=f,s()},t.addEventListener("pointerdown",h=>{r.size||(a={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,primary:h.button===0,tolerance:h.pointerType==="mouse"?5:8,label:h.target.closest?.(".maplabel button"),moved:!1,multiple:!1}),r.add(h.pointerId),t.setPointerCapture(h.pointerId),a&&r.size>1&&(a.multiple=!0,o())}),t.addEventListener("pointermove",h=>{a&&a.id===h.pointerId&&Math.hypot(h.clientX-a.x,h.clientY-a.y)>=a.tolerance&&(a.moved=!0,o())}),t.addEventListener("pointerup",h=>{let u=r.has(h.pointerId)&&r.size===1&&a&&a.id===h.pointerId&&a.primary&&!a.multiple&&!a.moved&&h.timeStamp-a.time<550&&Math.hypot(h.clientX-a.x,h.clientY-a.y)<a.tolerance,f=a?.label;r.delete(h.pointerId),r.size||(a=null),u&&(f?f.click():e(h))});let c=h=>{r.delete(h.pointerId)&&(a=null)};return t.addEventListener("pointercancel",c),t.addEventListener("lostpointercapture",c),t.addEventListener("wheel",o,{passive:!0,capture:!0}),t.addEventListener("click",h=>{(h.detail>0||h.pointerType)&&h.target.closest?.(".maplabel button")&&(h.preventDefault(),h.stopPropagation())},!0),n}var xS=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(6*i-15)+10)),Ld=new G;function Sg(i,t,{now:e=()=>performance.now(),reducedMotion:n=!1}={}){let s=null,r=()=>{s=null};function a(c,h=1200,u=null,f=0){if(r(),t.stopMotion?.(),s={from:i.position.clone(),targetFrom:t.target.clone(),pos:c.pos.clone(),target:c.target.clone(),start:e(),duration:n?0:h,onDone:u,arrivalDelay:n?0:f,orbit:!!c.orbit},s.orbit){s.fromOrbit=new ki().setFromVector3(s.from.clone().sub(s.targetFrom)),s.toOrbit=new ki().setFromVector3(s.pos.clone().sub(s.target));let d=s.toOrbit.theta-s.fromOrbit.theta;s.toOrbit.theta=s.fromOrbit.theta+Math.atan2(Math.sin(d),Math.cos(d))}s.duration||o(s.start)}function o(c){if(!s)return!1;let h=s,u=h.duration?Math.max(0,Math.min(1,(c-h.start)/h.duration)):1,f=xS(u);if(t.target.lerpVectors(h.targetFrom,h.target,f),h.orbit){let d=h.fromOrbit,m=h.toOrbit,y=(v,p)=>v+(p-v)*f;i.position.copy(new G().setFromSpherical(new ki(y(d.radius,m.radius),y(d.phi,m.phi),y(d.theta,m.theta)))).add(t.target)}else{if(h.hop===void 0){h.offFrom=new ki().setFromVector3(h.from.clone().sub(h.targetFrom)),h.offTo=new ki().setFromVector3(h.pos.clone().sub(h.target));let v=h.offTo.theta-h.offFrom.theta;h.offTo.theta=h.offFrom.theta+Math.atan2(Math.sin(v),Math.cos(v));let p=h.offFrom.radius+h.offTo.radius||1;h.hop=Math.min(.45,h.targetFrom.distanceTo(h.target)/p*.5)}let d=h.offFrom,m=h.offTo,y=(v,p)=>v+(p-v)*f;Ld.setFromSpherical(new ki(y(d.radius,m.radius)*(1+h.hop*Math.sin(f*Math.PI)),y(d.phi,m.phi),y(d.theta,m.theta))),u===1&&Ld.copy(h.pos).sub(h.target),i.position.copy(t.target).add(Ld)}return u===1&&c>=h.start+h.duration+h.arrivalDelay&&(s=null,h.onDone?.()),!0}return{move:a,update:o,cancel:r,get active(){return!!s},get destination(){return s}}}function Eg(i,t,{width:e,depth:n,heightAt:s,cellSize:r=20,clearance:a=8,isCut:o=()=>!1,automatic:c=()=>!1}){let h=t.update.bind(t),u=new G,f=new G,d=new G,m=new Map,y=t.domElement,v=(C,T)=>Math.abs(C)<=e/2&&Math.abs(T)<=n/2,p=(C,T,I)=>Math.max(T,Math.min(I,C));t.minDistance=10,t.maxDistance=12500,t.minPolarAngle=Math.PI/180,t.maxPolarAngle=Math.PI*.482,t.screenSpacePanning=!1,t.zoomToCursor=!0;function x(C,T){if(T.y>=-1e-5)return null;let I=0,Y=t.maxDistance;for(let[vt,Ft]of[["x",e],["z",n]])if(Math.abs(T[vt])<1e-8){if(Math.abs(C[vt])>Ft/2)return null}else{let $=(-Ft/2-C[vt])/T[vt],ht=(Ft/2-C[vt])/T[vt];I=Math.max(I,Math.min($,ht)),Y=Math.min(Y,Math.max($,ht))}if(Y<=I)return null;let P=vt=>C.y+T.y*vt-s(C.x+T.x*vt,C.z+T.z*vt);if(P(I)<=0)return null;let E=Math.max(1,Math.ceil((Y-I)*Math.hypot(T.x,T.z)/(r/2))),ot=I;for(let vt=1;vt<=E;vt++){let Ft=I+(Y-I)*vt/E;if(P(Ft)<=0){for(let $=0;$<14;$++){let ht=(ot+Ft)/2;P(ht)>0?ot=ht:Ft=ht}return C.clone().addScaledVector(T,(ot+Ft)/2)}ot=Ft}return null}function R(C=!0){let T=t.target,I=i.position,Y=p(T.x,-e/2,e/2)-T.x,P=p(T.z,-n/2,n/2)-T.z;if(T.x+=Y,T.z+=P,I.x+=Y,I.z+=P,C&&Math.abs(T.y-s(T.x,T.z))>.03){u.copy(T).sub(I).normalize();let ot=x(I,u);ot&&ot.distanceTo(I)>=t.minDistance&&T.copy(ot),T.y=s(T.x,T.z)}d.copy(I).sub(T);let E=d.length();(E<t.minDistance||E>t.maxDistance)&&(E<1e-8&&d.set(0,1,0),I.copy(T).add(d.setLength(p(E,t.minDistance,t.maxDistance)))),v(I.x,I.z)&&!o(I.x,I.z)&&(I.y=Math.max(I.y,s(I.x,I.z)+a)),i.lookAt(T),i.updateMatrixWorld()}t.update=(...C)=>{f.copy(i.position);let T=h(...C);return R(!c()),T||f.distanceToSquared(i.position)>1e-10};function M(C,T){let I=y.getBoundingClientRect();i.updateMatrixWorld(),u.set((C-I.left)/I.width*2-1,1-(T-I.top)/I.height*2,1).unproject(i).sub(i.position).normalize(),t.zoomToCursor=!!x(i.position,u)}y.addEventListener("wheel",C=>M(C.clientX,C.clientY),{capture:!0,passive:!0});for(let C of["pointerdown","pointermove"])y.addEventListener(C,T=>{if(C==="pointerdown"&&T.pointerType==="mouse"&&T.button===1&&M(T.clientX,T.clientY),T.pointerType==="touch"&&!(C==="pointermove"&&!m.has(T.pointerId))&&(m.set(T.pointerId,{x:T.clientX,y:T.clientY}),m.size===2)){let[I,Y]=[...m.values()];M((I.x+Y.x)/2,(I.y+Y.y)/2)}},{capture:!0,passive:!0});for(let C of["pointerup","pointercancel","lostpointercapture"])y.addEventListener(C,T=>m.delete(T.pointerId),!0);function A({base:C,scale:T=1,heading:I,polar:Y}={}){C||R();let P=(C?.target||t.target).clone();d.copy(C?.pos||i.position).sub(P);let E=new ki().setFromVector3(d);return E.radius=p(E.radius*T,t.minDistance,t.maxDistance),I!==void 0&&(E.theta=-I),Y!==void 0&&(E.phi=p(Y,t.minPolarAngle,t.maxPolarAngle)),{target:P,pos:new G().setFromSpherical(E).add(P),orbit:!0}}return{pose:A,constrain:R,groundPoint:x}}var Ho=class extends xi{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new de(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},za=new G,wg=new Un,Tg=new Un,Ag=new G,Rg=new G,Jh=class{constructor(t={}){let e=this,n,s,r,a,o={objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:n,height:s}},this.render=function(m,y){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),y.parent===null&&y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),wg.copy(y.matrixWorldInverse),Tg.multiplyMatrices(y.projectionMatrix,wg),h(m,m,y),d(m)},this.setSize=function(m,y){n=m,s=y,r=n/2,a=s/2,c.style.width=m+"px",c.style.height=y+"px"};function h(m,y,v){if(m.isCSS2DObject){za.setFromMatrixPosition(m.matrixWorld),za.applyMatrix4(Tg);let p=m.visible===!0&&za.z>=-1&&za.z<=1&&m.layers.test(v.layers)===!0;if(m.element.style.display=p===!0?"":"none",p===!0){m.onBeforeRender(e,y,v);let R=m.element;R.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(za.x*r+r)+"px,"+(-za.y*a+a)+"px)",R.parentNode!==c&&c.appendChild(R),m.onAfterRender(e,y,v)}let x={distanceToCameraSquared:u(v,m)};o.objects.set(m,x)}for(let p=0,x=m.children.length;p<x;p++)h(m.children[p],y,v)}function u(m,y){return Ag.setFromMatrixPosition(m.matrixWorld),Rg.setFromMatrixPosition(y.matrixWorld),Ag.distanceToSquared(Rg)}function f(m){let y=[];return m.traverse(function(v){v.isCSS2DObject&&y.push(v)}),y}function d(m){let y=f(m).sort(function(p,x){if(p.renderOrder!==x.renderOrder)return x.renderOrder-p.renderOrder;let R=o.objects.get(p).distanceToCameraSquared,M=o.objects.get(x).distanceToCameraSquared;return R-M}),v=y.length;for(let p=0,x=y.length;p<x;p++)y[p].element.style.zIndex=v-p}}};function Cg(){let i=document.querySelector("#gesture-tour"),t=document.querySelector("#tour-open"),e=document.querySelector("#tour-skip"),n=[...i.querySelectorAll(".tour-step")],s=[...i.querySelectorAll(".tour-progress i")],r=matchMedia("(prefers-reduced-motion:reduce)"),a=[],o;function c(){a.forEach(clearTimeout),a=[],cancelAnimationFrame(o)}function h(d){n.forEach((m,y)=>{m.classList.toggle("active",y===d),m.setAttribute("aria-hidden",String(y!==d)),s[y].classList.toggle("active",y===d)})}function u(){c(),i.classList.remove("show"),i.contains(document.activeElement)&&t.focus({preventScroll:!0}),a.push(setTimeout(()=>{i.hidden=!0},r.matches?0:600))}function f(){c(),i.classList.remove("show"),n.forEach(d=>d.classList.remove("active")),i.hidden=!1,i.offsetWidth,h(0),o=requestAnimationFrame(()=>i.classList.add("show")),a.push(setTimeout(()=>h(1),3800)),a.push(setTimeout(()=>h(2),6500)),a.push(setTimeout(u,9300))}return t.addEventListener("click",f),e.addEventListener("click",u),document.addEventListener("keydown",d=>{d.key==="Escape"&&!i.hidden&&u()}),document.addEventListener("pointerdown",d=>{!i.hidden&&d.target instanceof Element&&!d.target.closest("#gesture-tour,#tour-open,#seal")&&u()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&u()}),{start:f,stop:u}}var Pg=new ts,jh=new G,ka=class extends Bh{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Ke(t,3)),this.setAttribute("uv",new Ke(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Bo(e,6,1);return this.setAttribute("instanceStart",new er(n,3,0)),this.setAttribute("instanceEnd",new er(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Bo(e,6,1);return this.setAttribute("instanceColorStart",new er(n,3,0)),this.setAttribute("instanceColorEnd",new er(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Lh(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Pg.setFromBufferAttribute(e),this.boundingBox.union(Pg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)jh.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(jh)),jh.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jh));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new de(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ls.line={uniforms:Xh.merge([Ae.common,Ae.fog,Ae.line]),vertexShader:`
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
		`};var ao=class extends tr{constructor(t){super({type:"LineMaterial",uniforms:Xh.clone(ls.line.uniforms),vertexShader:ls.line.vertexShader,fragmentShader:ls.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var Lg=new G,Ig=new G,qi=new Fn,Yi=new Fn,xr=new Fn,Id=new G,Dd=new Un,$i=new kh,Dg=new G,Kh=new ts,Qh=new xs,yr=new Fn,_r,Vo;function Ug(i,t,e){return yr.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),yr.multiplyScalar(1/yr.w),yr.x=Vo/e.width,yr.y=Vo/e.height,yr.applyMatrix4(i.projectionMatrixInverse),yr.multiplyScalar(1/yr.w),Math.abs(Math.max(yr.x,yr.y))}function yS(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,c=a;o<c;o++){$i.start.fromBufferAttribute(s,o),$i.end.fromBufferAttribute(r,o),$i.applyMatrix4(e);let h=new G,u=new G;_r.distanceSqToSegment($i.start,$i.end,u,h),u.distanceTo(h)<Vo*.5&&t.push({point:u,pointOnLine:h,distance:_r.origin.distanceTo(u),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function _S(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,c=o.attributes.instanceStart,h=o.attributes.instanceEnd,u=Math.min(o.instanceCount,c.count),f=-t.near;_r.at(1,xr),xr.w=1,xr.applyMatrix4(t.matrixWorldInverse),xr.applyMatrix4(n),xr.multiplyScalar(1/xr.w),xr.x*=r.x/2,xr.y*=r.y/2,xr.z=0,Id.copy(xr),Dd.multiplyMatrices(t.matrixWorldInverse,a);for(let d=0,m=u;d<m;d++){if(qi.fromBufferAttribute(c,d),Yi.fromBufferAttribute(h,d),qi.w=1,Yi.w=1,qi.applyMatrix4(Dd),Yi.applyMatrix4(Dd),qi.z>f&&Yi.z>f)continue;if(qi.z>f){let M=qi.z-Yi.z,A=(qi.z-f)/M;qi.lerp(Yi,A)}else if(Yi.z>f){let M=Yi.z-qi.z,A=(Yi.z-f)/M;Yi.lerp(qi,A)}qi.applyMatrix4(n),Yi.applyMatrix4(n),qi.multiplyScalar(1/qi.w),Yi.multiplyScalar(1/Yi.w),qi.x*=r.x/2,qi.y*=r.y/2,Yi.x*=r.x/2,Yi.y*=r.y/2,$i.start.copy(qi),$i.start.z=0,$i.end.copy(Yi),$i.end.z=0;let v=$i.closestPointToPointParameter(Id,!0);$i.at(v,Dg);let p=Wh.lerp(qi.z,Yi.z,v),x=p>=-1&&p<=1,R=Id.distanceTo(Dg)<Vo*.5;if(x&&R){$i.start.fromBufferAttribute(c,d),$i.end.fromBufferAttribute(h,d),$i.start.applyMatrix4(a),$i.end.applyMatrix4(a);let M=new G,A=new G;_r.distanceSqToSegment($i.start,$i.end,A,M),e.push({point:A,pointOnLine:M,distance:_r.origin.distanceTo(A),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var tu=class extends Ze{constructor(t=new ka,e=new ao({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,c=e.count;a<c;a++,o+=2)Lg.fromBufferAttribute(e,a),Ig.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Lg.distanceTo(Ig);let r=new Bo(s,2,1);return t.setAttribute("instanceDistanceStart",new er(r,1,0)),t.setAttribute("instanceDistanceEnd",new er(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;_r=t.ray;let a=this.matrixWorld,o=this.geometry,c=this.material;Vo=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Qh.copy(o.boundingSphere).applyMatrix4(a);let h;if(n)h=Vo*.5;else{let f=Math.max(s.near,Qh.distanceToPoint(_r.origin));h=Ug(s,f,c.resolution)}if(Qh.radius+=h,_r.intersectsSphere(Qh)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Kh.copy(o.boundingBox).applyMatrix4(a);let u;if(n)u=Vo*.5;else{let f=Math.max(s.near,Kh.distanceToPoint(_r.origin));u=Ug(s,f,c.resolution)}Kh.expandByScalar(u),_r.intersectsBox(Kh)!==!1&&(n?yS(this,e):_S(this,s,e))}};var Ha=class extends ka{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var eu=class extends tu{constructor(t=new Ha,e=new ao({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function lo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new An,h=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,u),h+=m}}if(e){let u=0,f=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let y=0;y<m.count;++y)f.push(m.getX(y)+u);u+=i[d].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Ng(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][d]);let y=Ng(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(y)}}return c}function Ng(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let a=new t(r),o=0;for(let h=0;h<i.length;++h)a.set(i[h].array,o),o+=i[h].array.length;let c=new Yn(a,e,n);return s!==void 0&&(c.gpuType=s),c}function Og(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),c={},h={},u=[],f=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let R=0,M=o.length;R<M;R++){let A=o[R],C=i.attributes[A];c[A]=new Yn(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let T=i.morphAttributes[A];T&&(h[A]=new Yn(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized))}let m=t*.5,y=Math.log10(1/t),v=Math.pow(10,y),p=m*v;for(let R=0;R<r;R++){let M=n?n.getX(R):R,A="";for(let C=0,T=o.length;C<T;C++){let I=o[C],Y=i.getAttribute(I),P=Y.itemSize;for(let E=0;E<P;E++)A+=`${~~(Y[f[E]](M)*v+p)},`}if(A in e)u.push(e[A]);else{for(let C=0,T=o.length;C<T;C++){let I=o[C],Y=i.getAttribute(I),P=i.morphAttributes[I],E=Y.itemSize,ot=c[I],vt=h[I];for(let Ft=0;Ft<E;Ft++){let $=f[Ft],ht=d[Ft];if(ot[ht](a,Y[$](M)),P)for(let tt=0,at=P.length;tt<at;tt++)vt[tt][ht](a,P[tt][$](M))}}e[A]=a,u.push(a),a++}}let x=i.clone();for(let R in i.attributes){let M=c[R];if(x.setAttribute(R,new Yn(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),R in h)for(let A=0;A<h[R].length;A++){let C=h[R][A];x.morphAttributes[R][A]=new Yn(C.array.slice(0,a*C.itemSize),C.itemSize,C.normalized)}}return x.setIndex(u),x}var Ud=new G(-.4,.85,.35).normalize();function nu(i,t,e=0,n=0,s=0){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.translate(e,n,s),r.computeVertexNormals();let a=new fn(t),o=r.attributes.normal,c=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let u=.62+.38*Math.max(0,o.getX(h)*Ud.x+o.getY(h)*Ud.y+o.getZ(h)*Ud.z);c[h*3]=a.r*u,c[h*3+1]=a.g*u,c[h*3+2]=a.b*u}return r.deleteAttribute("normal"),r.setAttribute("color",new Yn(c,3)),r}var si=(i,t,e,n,s,r,a)=>nu(new Mi(i,t,e),n,s,r,a),Fg="#e2862b",vS="#f0c8a0",MS="#3b4a63",bS="#7c5b3c",Bg="#f3e6c4",Go="#466266",kg="#943f2d",Hg="#eee8d8",zg="#2e6fd0",SS="#7a4fc9",Nd="#26282a";function ES(i){let t=new Tn;t.add(new Ze(lo([si(.3,.36,.19,Fg,0,.64,0),si(.22,.27,.1,bS,0,.66,.14),si(.08,.33,.1,"#d27a22",-.195,.625,0),si(.08,.33,.1,"#d27a22",.195,.625,0),nu(new Xi(.115,8,6),vS,0,.91,0),nu(new Wi(.17,.17,.025,10),Bg,0,.975,0),nu(new Wi(.09,.11,.08,10),Bg,0,1.02,0)]),i));let e=s=>{let r=new Ze(si(.11,.44,.13,MS,0,-.22,0),i);return r.position.set(s,.46,0),t.add(r),r},n=[e(-.075),e(.075)];return{group:t,px:34,real:1.65,base:[Fg,1,1],box:[-.32,-1.12,.32,.22],swing(s){n[0].rotation.x=s*.55,n[1].rotation.x=-s*.55}}}function wS(i){let t=new Tn;return t.add(new Ze(lo([si(.34,.27,1,zg,0,.195,0),si(.352,.1,.8,Go,0,.255,.04),si(.3,.11,.02,Go,0,.25,-.505),si(.26,.09,.02,Go,0,.26,.505),si(.351,.025,.98,"#f7f5ee",0,.13,0),si(.28,.03,.86,"#d9e6f7",0,.345,.02),si(.36,.1,.14,Nd,0,.06,-.32),si(.36,.1,.14,Nd,0,.06,.32),si(.05,.03,.01,"#ffe9a8",-.11,.12,-.505),si(.05,.03,.01,"#ffe9a8",.11,.12,-.505)]),i)),{group:t,px:64,real:11,base:[zg,1.05,1.55],pitch:!0,box:[-.55,-.5,.55,.28]}}function TS(i){let t=new Tn;return t.add(new Ze(lo([si(.3,.3,.8,Hg,0,.21,0),si(.312,.12,.7,Go,0,.25,0),si(.26,.1,.012,Go,0,.25,-.405),si(.26,.1,.012,Go,0,.25,.405),si(.32,.05,.84,kg,0,.385,0),si(.24,.06,.6,Nd,0,.03,0)]),i)),{group:t,px:64,real:13,base:[SS,.95,1.3],pitch:!0,box:[-.5,-.55,.5,.28]}}function AS(i){let t=new Tn;return t.add(new Ze(lo([si(.12,.07,.2,"#3e514c",0,-.035,0),si(.035,.24,.035,"#594937",0,-.19,0),si(.44,.38,.38,kg,0,-.5,0),si(.452,.14,.392,Go,0,-.46,0),si(.36,.04,.32,Hg,0,-.29,0)]),i)),{group:t,px:76,real:3.8,box:[-.3,-.12,.3,.72]}}function Vg(i){let t=new Tn;t.visible=!1,t.renderOrder=1e6,i.add(t);let e=new cs({vertexColors:!0,transparent:!0,fog:!1,toneMapped:!1}),n=new cs({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),s=(p,x,R)=>{let M=new fn(x),A=p.attributes.position.count,C=new Float32Array(A*4);for(let T=0;T<A;T++)C.set([M.r,M.g,M.b,R],T*4);return p.deleteAttribute("uv"),p.deleteAttribute("normal"),p.setAttribute("color",new Yn(C,4)),p},r=([p,x,R])=>new Ze(lo([s(new Ah(.34,24),p,.32),s(new Ch(.34,.42,24),"#ffffff",.92)]).rotateX(-Math.PI/2).scale(x,1,R).translate(0,.005,0),n),a={walk:ES(e),bus:wS(e),funicular:TS(e),cable:AS(e)};for(let p of Object.values(a))p.group.rotation.order="YXZ",p.group.visible=!1,t.add(p.group),p.base&&p.group.add(r(p.base));let o=-1,c=p=>{let x=p.info.render.frame;x!==o&&(o=x,p.state.buffers.depth.setMask(!0),p.clearDepth())};t.traverse(p=>{p.isGroup?p.renderOrder=1e6:p.isMesh&&(p.onBeforeRender=c,p.renderOrder=p.material===e?1:0)});let h=null,u=0,f=null,d=0,m=0,y=0,v=new G;return{get visible(){return t.visible},get mode(){return h},show(p,x){p!==h&&(h&&(a[h].group.visible=!1),h=p,a[h].group.visible=!0,t.visible=!0,u=x)},hide(){h&&(a[h].group.visible=!1),t.visible=!1,h=null,f=null,m=0},update(p,x,R,M,A,C,T){if(!h)return;let I=a[h],Y=Math.min(1,(A-u)/320),P=Y<1?.35+.65*(1+2.2*(Y-1)**3+1.2*(Y-1)**2):1,E=Math.max(I.real,I.px/T);if(y=E*T,t.position.copy(p),t.scale.setScalar(E*P),x!==null)if(f===null)f=x;else{let ot=Math.atan2(Math.sin(x-f),Math.cos(x-f));f+=ot*Math.min(1,C*10)}m+=((M?1:0)-m)*Math.min(1,C*8),M&&(d+=C*Math.PI*2*2.3),I.group.rotation.set(I.pitch?Math.max(-.5,Math.min(.5,R)):0,-(f??0),h==="cable"?Math.sin(A/320)*.05*m:0),I.swing?.(Math.sin(d)*m)},screenBox(p,x,R){if(!t.visible||!h||(v.copy(t.position).project(p),v.z<-1||v.z>1))return null;let M=(v.x+1)/2*x,A=(1-v.y)/2*R,C=a[h].box,T=y;return[M+C[0]*T,A+C[1]*T,M+C[2]*T,A+C[3]*T]}}}var Gg={walk:{name:"\u6B65\u884C",color:"#e2862b"},funicular:{name:"\u7F06\u8F66",color:"#7a4fc9"},cable:{name:"\u7D22\u9053",color:"#7a4fc9"},bus:{name:"\u666F\u4EA4\u8F66",color:"#2e6fd0"}},Od={walk:1,funicular:1.3,cable:1.6,bus:2.5},RS={walk:1,funicular:1.3,cable:1.6,bus:2.4},CS='<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-7.5L14 16v5M8 12l2-4.5 3-.5 2.5 3.5L18 11M10.5 7.8 9 13"/></svg>',PS='<svg viewBox="0 0 24 24"><path d="M3 5.5 21 3M12 4.3V8M6.5 8h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16.5v-7A1.5 1.5 0 0 1 6.5 8zM5 12.5h14"/></svg>',LS='<svg viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="15" rx="2.5"/><path d="M4.5 11h15M8 18.5V21M16 18.5V21"/><circle cx="8.5" cy="15" r=".9"/><circle cx="15.5" cy="15" r=".9"/></svg>',Fd='<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',Wg='<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',IS='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',Va=i=>i>=1e3?`${(i/1e3).toFixed(1)} \u516C\u91CC`:`${Math.round(i/10)*10} \u7C73`;function tn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Xg(i){let{routes:t,world:e,camera:n,controls:s,hAt:r,realH:a=it=>it,fly:o,pose:c,cancelFlight:h,openPanel:u,closeSheetsForRoute:f,onFrame:d,isMobile:m,visibleRect:y}=i,v=document.querySelector("#route-list"),p=document.querySelector("#route-detail"),x=document.querySelector("#route-hud"),R=x.querySelector(".rh-stops"),M=x.querySelector(".rh-bar i"),A=new Tn;A.renderOrder=5,e.add(A);let C=[],T=null,I=[],Y=[],P=null,E=null,ot=-1,vt=null,Ft=()=>{clearTimeout(vt),vt=null};function $(it){let pt=it.pts,Qt=[],ee=it.mode==="cable"?22:2.6,ne=r(...pt[0])+ee,ft=r(...pt.at(-1))+ee,V=0,Ot=[];for(let oe=1;oe<pt.length;oe++){let he=Math.hypot(pt[oe][0]-pt[oe-1][0],pt[oe][1]-pt[oe-1][1]);Ot.push(he),V+=he}let Xt=0;for(let oe=0;oe<pt.length;oe++)if(oe>0){let[he,De]=pt[oe-1],[te,Ue]=pt[oe],He=Ot[oe-1],Ne=Math.max(1,Math.ceil(He/6));for(let on=1;on<=Ne;on++){let un=on/Ne,gn=he+(te-he)*un,Pn=De+(Ue-De)*un,Rn=Xt+He*un,zn=r(gn,Pn)+2.6,ci=it.mode==="cable"?Math.max(zn+12,ne+(ft-ne)*(Rn/V)):zn;Qt.push(new G(gn,ci,Pn))}Xt+=He}else Qt.push(new G(pt[0][0],it.mode==="cable"?ne:r(...pt[0])+2.6,pt[0][1]));return Qt}function ht(it,pt,Qt,ee={}){let ne=new Ha;ne.setPositions(it.flatMap(Ot=>[Ot.x,Ot.y,Ot.z]));let ft=new ao({color:pt,linewidth:Qt,transparent:!0,opacity:ee.opacity??1,depthTest:ee.depthTest??!0,depthWrite:!1,dashed:!!ee.dashed,dashSize:9,gapSize:7});ft.resolution.set(innerWidth,innerHeight),C.push(ft);let V=new eu(ne,ft);return ee.dashed&&V.computeLineDistances(),V.renderOrder=ee.order??5,V.frustumCulled=!1,A.add(V),V}addEventListener("resize",()=>{for(let it of C)it.resolution.set(innerWidth,innerHeight)});function tt(it){at();let pt=[];it.legs.forEach((ne,ft)=>ne.parts.forEach(V=>{let Ot=Gg[V.mode].color,Xt=V.mode!=="walk",oe=V.segments||[{pts:V.pts,estimated:!1}];for(let he of oe){let De=$({...V,pts:he.pts}),te=he.estimated,Ue={dashed:Xt||te};ht(De,Ot,4,{...Ue,depthTest:!1,opacity:.38,order:4}),ht(De,"#ffffff",8.5,{...Ue,order:5}),ht(De,Ot,5,{...Ue,opacity:te?.75:1,order:6});for(let He of De)pt.push({p:He,mode:V.mode,leg:ft})}}));let Qt=new Map;it.stops.forEach((ne,ft)=>{Qt.has(ne.place)||Qt.set(ne.place,{s:ne,idx:[]}),Qt.get(ne.place).idx.push(ft)});let ee=it.stops.length-1;for(let{s:ne,idx:ft}of Qt.values()){let V=tn("div","maplabel route-stop"+(ft.includes(0)?" start":ft.includes(ee)?" end":"")),Ot=tn("button"),Xt=tn("span","rs-name",ne.n);Ot.type="button",Ot.title=ne.n,Ot.tabIndex=-1,Ot.append(tn("span","rs-num"+(ft.length>1?" multi":""),ft.map(De=>De+1).join("\xB7")),Xt),Ot.onclick=()=>Ie(ft[0]);let oe=tn("i");V.append(Ot,oe);let he=new Ho(V);he.center.set(.5,1),he.position.set(ne.x,r(ne.x,ne.z)+9,ne.z),A.add(he);for(let De of ft)I[De]=V;Y.push({box:V,b:Ot,name:Xt,stem:oe,label:he,lift:0,rank:ft.includes(0)||ft.includes(ee)?1:2+ft[0]/100})}At="",P=ge(it,pt),document.body.classList.add("route-on")}function at(){for(let it of[...A.children])A.remove(it),it.isLine2&&(it.geometry.dispose(),it.material.dispose()),it.isCSS2DObject&&it.element.remove();C.length=0,I=[],Y=[],P=null,document.body.classList.remove("route-on")}let At="",xt=0,Nt=null,re=[],ce=-1e9,wt=new G;function Gt(it){if(!Y.length)return!1;n.updateMatrixWorld();let pt=n.matrixWorld.elements.map(te=>te.toFixed(1)).join()+n.projectionMatrix.elements.join()+innerWidth+"x"+innerHeight+":"+ot+":"+(nt.mode??"");if(pt===At&&it-xt<500)return!1;(!Nt||it-ce>=500)&&(Nt=y(),re=i.covers?.()??[],ce=it),At=pt,xt=it;let Qt=Nt,ee=innerWidth,ne=innerHeight,ft=[],V=[],Ot=I[ot],Xt=(te,Ue)=>Ue.some(He=>te[0]<He[2]&&te[2]>He[0]&&te[1]<He[3]&&te[3]>He[1]),oe=(te,Ue)=>[te[0]+Ue,te[1]+Ue,te[2]-Ue,te[3]-Ue],he=[...Y].sort((te,Ue)=>(Ue.box===Ot)-(te.box===Ot)||te.rank-Ue.rank),De=nt.screenBox(n,ee,ne);De&&ft.push(De);for(let te of he){!te.bh&&te.b.offsetHeight&&(te.bw=te.b.offsetWidth,te.bh=te.b.offsetHeight,te.h=te.box.offsetHeight-te.lift,te.nw=te.name.offsetWidth,te.nh=te.name.offsetHeight),te.label.getWorldPosition(wt).project(n),te.on=wt.z>-1&&wt.z<1;let Ue=te.bw||26,He=te.bh||26,Ne=(wt.x+1)/2*ee,on=(1-wt.y)/2*ne-(te.h||36)+He/2,un=Pn=>[Ne-Ue/2,on-Pn-He/2,Ne+Ue/2,on-Pn+He/2],gn=0;if(te.on){let Pn=un(0),Rn=ft.filter(ci=>Xt(oe(Pn,6),[ci])),zn=Rn.length?Math.max(...Rn.map(ci=>Pn[3]-ci[1]+2)):0;zn&&zn<=2*He+6&&un(zn)[1]>=Qt.top&&!Xt(oe(un(zn),4),ft)&&!Xt(un(zn),re)&&(gn=Math.round(zn))}te.dot=un(gn),te.on&&ft.push(te.dot),te.stemBox=te.on?[Ne-4,te.dot[3],Ne+4,(1-wt.y)/2*ne+5]:null,te.stemBox&&V.push(te.stemBox),gn!==te.lift&&(te.lift=gn,te.stem.style.height=gn?`${10+gn}px`:""),te.box.classList.toggle("veiled",!!De&&te.on&&Xt([Ne-4,te.dot[3],Ne+4,(1-wt.y)/2*ne+6],[De]))}for(let te of he){let Ue=0;if(te.on){let He=te.nw||[...te.name.textContent].length*12+20,Ne=te.nh||22,[on,un,gn,Pn]=te.dot,Rn=(un+Pn)/2,zn=[[gn+3,Rn-Ne/2,gn+3+He,Rn+Ne/2],[on-3-He,Rn-Ne/2,on-3,Rn+Ne/2]],ci=_n=>_n[0]>=Qt.left+4&&_n[2]<=Qt.right-4&&_n[1]>=Qt.top+2&&_n[3]<=Qt.bottom-2,zs=V.filter(_n=>_n!==te.stemBox),hs=_n=>ci(_n)&&!Xt(_n,re),Ln=zn.findIndex(_n=>hs(_n)&&!Xt(_n,ft)&&!Xt(_n,zs));Ln<0&&te.box===Ot&&(Ln=zn.findIndex(_n=>hs(_n)&&!(De&&Xt(_n,[De]))),Ln<0&&(Ln=zn.findIndex(hs)),Ln<0&&(Ln=zn.findIndex(ci)),Ln<0&&(Ln=Math.max(0,zn.findIndex(_n=>_n[0]>=0&&_n[2]<=ee)))),Ln>=0&&(Ue=Ln?-1:1,ft.push(zn[Ln]))}te.box.classList.toggle("named",Ue!==0),te.box.classList.toggle("flip",Ue===-1)}return!0}function ge(it,pt){let Qt=[],ee=[],ne=[],ft=0;pt.forEach((oe,he)=>{he&&(ft+=oe.p.distanceTo(pt[he-1].p)/Od[oe.mode]),Qt.push(oe.p),ee.push(ft),ne.push(oe.mode)});let V=it.stops.map((oe,he)=>{if(he===0)return 0;let De=0,te=1/0,Ue=pt.findLastIndex(He=>He.leg===he-1);for(let He=Math.max(0,Ue-40);He<=Ue;He++){let Ne=Math.hypot(Qt[He].x-oe.x,Qt[He].z-oe.z);Ne<te&&(te=Ne,De=He)}return ee[De]}),Ot=it.legs.map((oe,he)=>ee[pt.findLastIndex(De=>De.leg===he)]),Xt=[];for(let oe=1;oe<pt.length;oe++)pt[oe].mode!==pt[oe-1].mode&&pt[oe].leg===pt[oe-1].leg&&Xt.push(ee[oe-1]);return{pts:Qt,cum:ee,modes:ne,total:ft,stopAt:V,legEnd:Ot,switches:Xt}}function Re(it,pt){let{pts:Qt,cum:ee}=it,ne=0,ft=ee.length-1;if(pt<=0)return Qt[0].clone();if(pt>=ee[ft])return Qt[ft].clone();for(;ft-ne>1;){let Ot=ne+ft>>1;ee[Ot]<=pt?ne=Ot:ft=Ot}let V=(pt-ee[ne])/Math.max(1e-6,ee[ft]-ee[ne]);return Qt[ne].clone().lerp(Qt[ft],V)}function Pe(it,pt){let{cum:Qt,modes:ee}=it,ne=0,ft=Qt.length-1;if(pt>=Qt[ft])return ee[ft];for(;ft-ne>1;){let V=ne+ft>>1;Qt[V]<=pt?ne=V:ft=V}return ee[ft]}function Xe(it){let pt=[];it.legs.forEach(Ln=>Ln.parts.forEach(_n=>_n.pts.forEach(([ks,z],yt)=>{(yt%3===0||yt===_n.pts.length-1)&&pt.push([ks,z,8,0,0])}))),it.stops.forEach(Ln=>pt.push([Ln.x,Ln.z,9,15,38]));let Qt=pt.length,ee=pt.reduce((Ln,_n)=>Ln+_n[0],0)/Qt,ne=pt.reduce((Ln,_n)=>Ln+_n[1],0)/Qt,ft=0,V=0,Ot=0;for(let[Ln,_n]of pt)ft+=(Ln-ee)**2,V+=(_n-ne)**2,Ot+=(Ln-ee)*(_n-ne);let Xt=Math.atan2(2*Ot,ft-V)/2*180/Math.PI;for(;Xt-25>90;)Xt-=180;for(;25-Xt>90;)Xt+=180;let oe=52,he=y(),De=innerWidth,te=innerHeight,Ue=22,He=16,Ne={w:he.right-he.left,h:he.bottom-he.top},on=(he.left+he.right)/2+he.shiftX,un=(he.top+he.bottom)/2+he.shiftY,gn=new Gi(43,De/te,1,6e4),Pn=new G,Rn=new G,zn=new G,ci=ee,zs=ne,hs=1600;for(let Ln=0;Ln<30;Ln++){let _n=c(ci,zs,hs,Xt,oe);gn.position.copy(_n.pos),gn.lookAt(_n.target),gn.updateMatrixWorld();let ks=1/0,z=-1/0,yt=1/0,It=-1/0;for(let[an,dn,ln,hn,Vn]of pt){Pn.set(an,(r(an,dn)+ln)*e.scale.y,dn).project(gn);let wi=(Pn.x+1)/2*De,Zn=(1-Pn.y)/2*te;ks=Math.min(ks,wi-hn),z=Math.max(z,wi+hn),yt=Math.min(yt,Zn-Vn),It=Math.max(It,Zn)}let kt=Math.max((z-ks)/Math.max(80,Ne.w-2*Ue),(It-yt)/Math.max(60,Ne.h-2*He)),Dt=2*hs*Math.tan(43*Math.PI/360)/te,Le=(ks+z)/2-on,$e=(yt+It)/2-un;Rn.setFromMatrixColumn(gn.matrixWorld,0).setY(0).normalize(),zn.setFromMatrixColumn(gn.matrixWorld,2).negate().setY(0).normalize();let en=Dt/Math.cos(oe*Math.PI/180);if(ci+=(Rn.x*Le*Dt-zn.x*$e*en)*.85,zs+=(Rn.z*Le*Dt-zn.z*$e*en)*.85,hs=Math.min(12e3,Math.max(250,hs*Math.min(1.8,Math.max(.55,kt)))),Math.abs(kt-1)<.01&&Math.abs(Le)<2&&Math.abs($e)<2)break}return c(ci,zs,hs*1.06,Xt,oe)}function Je(){if(ke(),!T)return;let it=Xe(T);o(it,1500)}function Ie(it){if(!T)return;ke();let pt=T.stops[it];o(c(pt.x,pt.z,T.id==="tiantai-classic"?420:260,25,55),1300),Be(it)}function Be(it){ot=it;for(let pt of new Set(I))pt.classList.toggle("active",pt===I[it]);p.querySelectorAll(".rs-stop").forEach(pt=>pt.classList.toggle("active",+pt.dataset.i===it)),Me()}let nt=Vg(i.scene??e.parent??e),Se={walk:"\u6B65\u884C",bus:"\u4E58\u666F\u4EA4\u8F66",funicular:"\u4E58\u7F06\u8F66",cable:"\u4E58\u7D22\u9053"},ut={bus:"\u666F\u4EA4\u8F66",funicular:"\u7F06\u8F66",cable:"\u7D22\u9053"},_e=(it,pt)=>pt==="walk"?`\u4E0B${it==="bus"?"\u8F66":ut[it]}\u6B65\u884C`:it==="walk"?`\u4E58${ut[pt]}`:`\u6362\u4E58${ut[pt]}`;function Kt(){if(!T||!P)return;Ft(),h(),f(),s.stopMotion?.();let it=Math.min(50,Math.max(22,P.total/90)),pt=T.id==="tiantai-classic"?430:250;E??={s:0,speed:P.total/it,pause:1.2,stop:0,heading:null,dist:pt,camDist:pt},E.paused=!1,Be(E.stop),Me()}function ke(){Ft(),!(!E||E.paused)&&(E.paused=!0,Me())}function be(it){if(E.pause>0)E.pause-=it,E.pause<=0&&(E.switching=!1);else{let Ne=E.s,on=E.stop+1,un=on<P.stopAt.length?P.stopAt[on]:1/0,gn=Math.min(P.total,Ne+E.speed*it),Pn=P.switches.find(Rn=>Rn>Ne&&Rn<=gn&&Rn<un);Pn!==void 0?(gn=Pn,E.pause=.8,E.switching=!0):gn>=un&&(gn=un,E.stop=on,E.pause=1.1),E.s=gn,E.stop===on&&Be(on)}let pt=Pe(P,E.s),Qt=Od[pt];E.camDist+=(E.dist*RS[O()]-E.camDist)*Math.min(1,it*.7);let ee=E.camDist/E.dist,ne=Re(P,E.s),ft=Re(P,E.s+Math.min(160*(E.speed/90),400*ee/Qt)),V=Math.atan2(ft.x-ne.x,-(ft.z-ne.z));E.heading===null&&(E.heading=V);let Ot=V-E.heading;Ot=Math.atan2(Math.sin(Ot),Math.cos(Ot)),E.heading+=Ot*Math.min(1,it*1.6/ee);let Xt=ne.y*e.scale.y,oe=57*Math.PI/180,he=E.camDist,De=new G(ne.x,Xt,ne.z),te=De.clone().add(new G(-Math.sin(E.heading)*he*Math.sin(oe),he*Math.cos(oe),Math.cos(E.heading)*he*Math.sin(oe))),Ue=Math.min(1,it*3.2*Qt/ee);s.target.lerp(De,Ue),n.position.lerp(te,Ue);let He=E.pause<=0&&E.stop+1<P.stopAt.length;He!==E.moving&&(E.moving=He,He&&(E.swapped=!1),Me()),le(E.s/P.total),E.s>=P.total&&E.pause<=0&&(E=null,Be(-1),Me(!0),vt=setTimeout(()=>{vt=null,u("routes"),p.scrollTop=0,Je()},400))}function O(){let it=E.stop,pt=T.legs[it];return pt&&it>0&&E.s<=P.legEnd[it-1]?pt.parts[0].mode:Pe(P,E.s)}let D=new G;function Mt(it,pt){let Qt=O();Qt!==E.mode&&(E.fromMode=E.mode,E.mode=Qt,E.swapped=!!E.fromMode,nt.show(Qt,it),Me());let ee=Re(P,E.s),ne=r(ee.x,ee.z);D.set(ee.x,(Qt==="cable"?Math.max(ee.y,ne+20):ne+2.6)*e.scale.y,ee.z);let ft=10/Od[Qt],V=Re(P,Math.max(0,E.s-ft)),Ot=Re(P,Math.min(P.total,E.s+ft)),Xt=Math.hypot(Ot.x-V.x,Ot.z-V.z),oe=Xt>1?Math.atan2(Ot.x-V.x,-(Ot.z-V.z)):null,he=Xt>1?Math.atan2((Ot.y-V.y)*e.scale.y,Xt):0,De=innerHeight/(2*Math.max(1,n.position.distanceTo(D))*Math.tan(43*Math.PI/360));nt.update(D,oe,he,!E.paused&&E.pause<=0,it,pt,De)}d((it,pt)=>{if(!E||!P){nt.visible&&nt.hide();return}let Qt=Math.min(pt,64)/1e3;E.paused||be(Qt),E&&Mt(it,Qt)}),s.addEventListener("gesturestart",ke);function xe(it){let pt=tn("button","route-card"+(it.featured?" featured":""));return pt.type="button",pt.append(tn("span","rc-by",it.by),tn("strong","",it.name),tn("span","rc-meta",`${it.duration} \xB7 \u6B65\u884C ${Va(it.walkM)} \xB7 \u722C\u5347 ${it.climb} \u7C73`)),it.fit&&pt.append(tn("span","rc-fit","\u9002\u5408\uFF1A"+it.fit)),pt.append(tn("span","rc-path",it.stops.map(Qt=>Qt.n).filter((Qt,ee,ne)=>ne.indexOf(Qt)===ee).join(" \u2192 "))),pt.onclick=()=>Qe(it.id),pt}function pe(){v.replaceChildren(...t.map(xe))}function fe(it){let pt=[],Qt=[],ee=[],ne=0;it.legs.forEach((Ne,on)=>{ee.push({s:ne,i:on}),Ne.parts.forEach(un=>{if(un.mode==="bus")return;let gn=$(un);gn.forEach((Pn,Rn)=>{(Rn||!pt.length)&&(pt.length&&(ne+=Math.hypot(Pn.x-gn[Math.max(0,Rn-1)].x,Pn.z-gn[Math.max(0,Rn-1)].z)),pt.push(ne),Qt.push(a(Pn.y-2.6)))})})}),ee.push({s:ne,i:it.stops.length-1});let ft=300,V=64,Ot=Math.min(...Qt),Xt=Math.max(...Qt),oe=Math.max(40,Xt-Ot),he=Ne=>Ne/Math.max(1,ne)*ft,De=Ne=>V-6-(Ne-Ot)/oe*(V-16),te=pt.map((Ne,on)=>`${on?"L":"M"}${he(Ne).toFixed(1)} ${De(Qt[on]).toFixed(1)}`).join(""),Ue=`<svg viewBox="0 0 ${ft} ${V}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-area" d="${te}L${ft} ${V}L0 ${V}Z"/><path class="pf-line" d="${te}"/>${ee.map(Ne=>{let on=pt.findIndex(gn=>gn>=Ne.s),un=De(Qt[Math.max(0,on===-1?Qt.length-1:on)]);return`<circle cx="${he(Ne.s).toFixed(1)}" cy="${un.toFixed(1)}" r="3"/>`}).join("")}</svg>`,He=tn("div","route-profile");return He.innerHTML=Ue,He.append(tn("span","pf-hi",`${Math.round(Xt)} \u7C73`),tn("span","pf-lo",`${Math.round(Ot)} \u7C73`),tn("span","pf-cap","\u6CBF\u9014\u6D77\u62D4")),He}function We(it){let pt=it.parts.map(ft=>ft.mode==="walk"?`\u6B65\u884C${it.minutesBy!=="\u4F30\u7B97"&&it.parts.length===1?"\u7EA6 "+it.minutes:"\u7EA6 "+ft.minutes} \u5206\u949F \xB7 ${Va(ft.m)}${ft.up>=15?` \xB7 \u4E0A\u5761 ${ft.up} \u7C73`:ft.down>=15?` \xB7 \u4E0B\u5761 ${ft.down} \u7C73`:""}`:ft.mode==="bus"?`\u5750${ft.line}\u7EA6 ${ft.minutes} \u5206\u949F \xB7 ${Va(ft.m)}`:`\u5750${ft.line}\u7EA6 ${ft.minutes} \u5206\u949F`),Qt=it.parts.flatMap(ft=>ft.segments||[]).filter(ft=>ft.estimated).reduce((ft,V)=>ft+V.m,0),ee=it.parts.at(-1)?.segments?.at(-1),ne=ee?.estimated?ee.m:0;return pt.join("\uFF0C\u518D")+(Qt>=1?` \xB7 \u542B\u7EA6 ${Va(Qt)}\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF08\u672A\u6838\u5B9E\u901A\u884C${ne>=10?`\uFF0C\u672B\u6BB5\u7EA6 ${Va(ne)}`:""}\uFF09`:"")}function Jt(it){let pt=it.parts.find(Qt=>Qt.mode!=="walk")?.mode;return pt==="bus"?LS:pt?PS:CS}function we(it){p.replaceChildren();let pt=tn("div","route-top"),Qt=tn("button","route-back","\u5168\u90E8\u8DEF\u7EBF");Qt.type="button",Qt.onclick=rn,pt.append(Qt,tn("span","rc-by",it.by));let ee=tn("div","route-stats"),ne=it.walkMinutes>=60?`\u7EA6 ${(it.walkMinutes/60).toFixed(1)} \u5C0F\u65F6`:`\u7EA6 ${it.walkMinutes} \u5206\u949F`;for(let[Ue,He]of[[it.duration,"\u5168\u7A0B"],[Va(it.walkM),"\u6B65\u884C"],[ne,"\u6B65\u884C\u7528\u65F6"],[`${it.climb} \u7C73`,"\u7D2F\u8BA1\u722C\u5347"]]){let Ne=tn("span");Ne.append(tn("b","",Ue),tn("small","",He)),ee.append(Ne)}let ft=tn("div","route-actions"),V=tn("button","btn primary route-play");V.type="button",V.innerHTML=Fd,V.append("\u8DEF\u7EBF\u9884\u6F14"),V.onclick=()=>E&&!E.paused?ke():Kt();let Ot=tn("button","btn ghost");Ot.type="button",Ot.innerHTML=IS,Ot.append("\u770B\u5168\u7A0B"),Ot.onclick=Je,ft.append(V,Ot);let Xt=tn("ol","route-steps");it.stops.forEach((Ue,He)=>{let Ne=tn("li","rs-stop");Ne.dataset.i=He;let on=tn("button");on.type="button",on.onclick=()=>Ie(He),on.append(tn("span","rs-num",String(He+1)),tn("strong","",Ue.n)),Ue.note&&on.append(tn("small","",Ue.note)),Ne.append(on),Xt.append(Ne);let un=it.legs[He];if(un){let gn=tn("li","rs-leg"),Pn=tn("span","rs-icon");Pn.innerHTML=Jt(un);let Rn=tn("span","rs-leg-text",We(un));un.note&&Rn.append(tn("em","",un.note)),gn.append(Pn,Rn),Xt.append(gn)}});let oe=tn("ul","route-tips");for(let Ue of it.tips)oe.append(tn("li","",Ue));let he=tn("details","more");he.append(tn("summary","","\u8D44\u6599\u4E0E\u4F9D\u636E")),he.append(tn("p","","\u7EBF\u8DEF\u6CBF\u5730\u56FE\u4E0A\u7684\u6B65\u9053\u3001\u53F0\u9636\u548C\u8857\u9053\u7ED8\u5236\uFF1B\u5730\u56FE\u7F3A\u5931\u5904\u3001\u70B9\u4F4D\u5230\u8DEF\u7F51\u3001\u7A7F\u8FC7\u5E7F\u573A\u548C\u5317\u95E8\u95E8\u697C\u7B49\u5F3A\u5236\u8FDE\u63A5\u6BB5\u6309\u76F4\u7EBF\u793A\u610F\uFF08\u865A\u7EBF\uFF09\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6216\u5DF2\u6838\u5B9E\u53EF\u901A\u884C\u9053\u8DEF\uFF0C\u8BF7\u4EE5\u73B0\u573A\u9053\u8DEF\u4E3A\u51C6\u3002\u6B65\u884C\u65F6\u95F4\u6309\u8DDD\u79BB\u548C\u5761\u5EA6\u4F30\u7B97\uFF08\u53F0\u9636\u7528\u65F6\u589E\u52A0\u4E09\u6210\uFF09\uFF0C\u6BCF\u4E2A\u4EBA\u5FEB\u6162\u4E0D\u540C\uFF1B\u6807\u201C\u4E1A\u4E3B\u63D0\u4F9B\u201D\u7684\u4E3A\u5C45\u4E4B\u6797\u4E1A\u4E3B\u7ED9\u51FA\u7684\u65F6\u95F4\u3002\u7F06\u8F66\u3001\u7D22\u9053\u548C\u666F\u4EA4\u8F66\u7684\u4E58\u5750\u65F6\u95F4\u6309\u7EBF\u8DEF\u957F\u5EA6\u4F30\u7B97\uFF0C\u4E0D\u542B\u6392\u961F\u3002\u5F00\u653E\u548C\u8FD0\u884C\u65F6\u95F4\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6\u3002"));let De=tn("div","links");for(let Ue of it.sources)if(Ue.url){let He=tn("a","",Ue.name);He.href=Ue.url,He.target="_blank",He.rel="noopener",De.append(He)}else De.append(tn("span","",Ue.name));he.append(De);let te=tn("p","route-summary route-legend","\u6A59\u8272\u5B9E\u7EBF\uFF1A\u5730\u56FE\u6B65\u9053\uFF1B\u6A59\u8272\u865A\u7EBF\uFF1A\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF0C\u672A\u6838\u5B9E\u53EF\u901A\u884C\uFF1B\u84DD\uFF0F\u7D2B\u865A\u7EBF\uFF1A\u4E58\u8F66\u6BB5\uFF08\u5176\u4E2D\u76F4\u7EBF\u63A5\u9A73\u89C1\u884C\u7A0B\u63D0\u793A\uFF09\u3002");p.append(pt,tn("h3","route-title",it.name),ee,ft,te,tn("p","route-summary",it.summary),fe(it),Xt,tn("h4","","\u51FA\u53D1\u524D\u770B\u770B"),oe,he),p.scrollTop=0}function Qe(it){let pt=t.find(ee=>ee.id===it);if(!pt)return;ke(),E=null,T=pt,ot=-1,u("routes"),v.hidden=!0,p.hidden=!1,we(pt),tt(pt),yn(pt),W="",Me();let Qt=Xe(pt);o(Qt,1600),p.focus?.({preventScroll:!0})}function rn(){let it=T,pt=p.contains(document.activeElement);ke(),h(),E=null,T=null,at(),R.replaceChildren(),p.hidden=!0,v.hidden=!1,Me(),pt&&it&&v.children[t.indexOf(it)]?.focus?.({preventScroll:!0})}function me(it){let pt=it.parts.find(Qt=>Qt.mode!=="walk");return`${pt?Gg[pt.mode].name:"\u6B65\u884C"} ${it.minutes} \u5206\u949F`}function yn(it){R.replaceChildren(),it.stops.forEach((pt,Qt)=>{let ee=tn("li","rh-stop"+(Qt===0?" start":Qt===it.stops.length-1?" end":""));ee.dataset.i=Qt;let ne=tn("button");ne.type="button",ne.onclick=()=>Ie(Qt),ne.append(tn("span","rs-num",String(Qt+1)),tn("span","rh-name",pt.n)),ee.append(ne),R.append(ee);let ft=it.legs[Qt];if(ft){let V=tn("li","rh-leg");V.dataset.i=Qt;let Ot=tn("span","rs-icon");Ot.innerHTML=Jt(ft),V.append(Ot,tn("span","",me(ft))),R.append(V)}})}let W="";function le(it){M.style.transform=`scaleX(${Math.max(0,Math.min(1,it)).toFixed(4)})`}function Me(it){i.onPlaybackChange?.();let pt=!!E&&!E.paused,Qt=pt?"\u6682\u505C\u9884\u6F14":E?"\u7EE7\u7EED\u9884\u6F14":"\u8DEF\u7EBF\u9884\u6F14",ee=p.querySelector(".route-play");if(ee&&(ee.innerHTML=pt?Wg:Fd,ee.append(Qt)),!T){x.hidden=!0;return}let ne=T.stops.length,ft=E?E.stop:ot,V=!!E?.moving,Ot=T.stops[Math.max(0,ft)],Xt=T.stops[ft+1];x.querySelector("b").textContent=T.short;let oe=(te,Ue,He)=>{let Ne=tn("span","rh-where",te),on=Ue?He?[tn("span","rh-note",Ue),Ne]:[Ne,tn("span","rh-note",Ue)]:[Ne];E?.paused&&on.unshift(tn("span","rh-note","\u5DF2\u6682\u505C \xB7\xA0")),x.querySelector("small").replaceChildren(...on)};E?V&&Xt?oe(`${Se[E.mode]??"\u6B63\u5728"}\u524D\u5F80 ${Xt.n}`):E.switching&&Xt?oe(`\xA0\xB7 \u524D\u5F80 ${Xt.n}`,_e(E.fromMode,E.mode),!0):oe(ft===0?`\u4ECE ${Ot.n} \u51FA\u53D1`:`${ft+1}/${ne} \u5230\u8FBE ${Ot.n}`,E.swapped?`\xA0\xB7 ${_e(E.fromMode,E.mode)}`:""):oe(ft>=0?`${ft+1}/${ne} \xB7 ${Ot.n}`:it?"\u9884\u6F14\u5B8C\u6BD5 \xB7 \u53EF\u518D\u770B\u4E00\u6B21":`${ne} \u7AD9 \xB7 ${T.duration} \xB7 \u70B9 \u25B6 \u5F00\u59CB\u9884\u6F14`);let he=x.querySelector(".rh-play");he.innerHTML=pt?Wg:Fd,he.setAttribute("aria-label",Qt),x.hidden=!1,x.classList.toggle("playing",pt),x.classList.toggle("live",!!E);for(let te of R.children){let Ue=+te.dataset.i,He=te.classList.contains("rh-stop");te.classList.toggle("done",!!it||Ue<ft),He?(te.classList.toggle("current",Ue===ft),te.classList.toggle("next",!!E&&Ue===ft+1)):te.classList.toggle("moving",V&&Ue===ft)}le(E?E.s/P.total:it?1:ft>=0&&P?P.stopAt[ft]/P.total:0);let De=`${T.id}:${ft}:${!!E}`;if(De!==W&&x.offsetParent){W=De;let te=R.querySelector(`.rh-stop[data-i="${Math.max(0,ft)}"]`);if(te){let Ue=parseFloat(globalThis.getComputedStyle?.(R).paddingLeft??12);R.scrollTo?.({left:Math.max(0,te.offsetLeft-Ue),behavior:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}}return x.querySelector(".rh-play").onclick=()=>E&&!E.paused?ke():Kt(),x.querySelector(".rh-list").onclick=()=>{ke(),u("routes")},x.querySelector(".rh-close").onclick=rn,addEventListener("keydown",it=>{it.key==="Escape"&&E&&ke()}),pe(),{open:Qe,close:rn,stopPreview:ke,startPreview:Kt,updateLabels:Gt,get labelObjects(){return Y.map(it=>it.label)},get active(){return T},get previewing(){return!!E&&!E.paused},get canResume(){return!!E?.paused}}}var DS={\u53F2\u6599:"history",\u4FE1\u4EF0:"belief",\u4F20\u8BF4:"legend",\u5EFA\u7B51:"building",\u5730\u8C8C:"building",\u63D0\u793A:"tip"};function $n(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Bd(i){return $n("span","kind k-"+(DS[i]||"tip"),i)}var US=i=>/^1\d{10}$/.test(i)?`${i.slice(0,3)} ${i.slice(3,7)} ${i.slice(7)}`:i;function qg(i){let t=$n("p","guide-src");return t.append($n("span","","\u6765\u6E90\uFF1A")),i.forEach((e,n)=>{let s=$n("a","",e.name);s.href=e.url,s.target="_blank",s.rel="noopener",t.append(s),n<i.length-1&&t.append("\uFF1B")}),t}function Yg(i){let t=$n("dl","guide-rows");for(let[e,n]of i)t.append($n("dt","",e),$n("dd","",n));return t}function $g(i,t){let e=i.guide;if(!e){t.replaceChildren($n("p","empty","\u6E38\u89C8\u987B\u77E5\u6682\u65F6\u6CA1\u6709\u52A0\u8F7D\uFF0C\u5237\u65B0\u9875\u9762\u518D\u8BD5\u3002"));return}t.replaceChildren($n("p","guide-intro",`\u51FA\u53D1\u524D\u770B\u770B \xB7 \u5B98\u65B9\u8D44\u6599 ${e.verified} \u6838\u9A8C`));for(let r of e.sections){let a=$n("details","guide-sec"),o=$n("summary"),c=$n("div","guide-body");a.dataset.id=r.id,o.append($n("b","",r.title),$n("small","",r.teaser)),a.append(o,c);for(let[h,u]of r.paras||[]){let f=$n("p","story");f.append(Bd(h),u),c.append(f)}if(r.rows?.length&&c.append(Yg(r.rows)),r.transitHours&&i.transit&&c.append($n("h4","","\u8FD0\u8425\u65F6\u95F4"),Yg([...i.transit.routes.map(h=>[h.name,h.hours]),...i.transit.cableways.map(h=>[h.name,h.hours+(h.phone?` \xB7 \u54A8\u8BE2 ${h.phone}`:"")])])),r.items?.length){let h=$n("ul","guide-list");for(let u of r.items)h.append($n("li","",u));c.append(h)}if(r.phones?.length){let h=$n("ul","guide-phones");for(let[u,f,d]of r.phones){let m=$n("li"),y=$n("span","nums");for(let v of f){let p=$n("a","",US(v));p.href="tel:"+v.replace(/\D/g,""),y.append(p)}m.append($n("span","who",u),y),d&&m.append($n("small","",d)),h.append(m)}c.append(h)}r.note&&c.append($n("p","guide-note",r.note)),r.sources?.length&&c.append(qg(r.sources)),t.append(a)}let n=$n("div","guide-data");n.append(qg([{name:"\xA9 OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},{name:"Overture Maps Foundation",url:"https://docs.overturemaps.org/attribution/"}]));let s=$n("button","","\u5730\u56FE\u6570\u636E\u6765\u6E90\u4E0E\u7CBE\u5EA6\u8BF4\u660E");s.id="guide-data",s.type="button",n.append(s),t.append(n)}function Zg(i,t){if(i?.model?.kind!=="entrance-checkpoint")return null;let[e,n]=i.model.front,s=Math.hypot(e,n),r=e/s,a=n/s,o=[i.x,i.z],c=t(...o)+.55,h=y=>(y=Math.max(0,Math.min(1,y)),y*y*(3-2*y)),u=(y,v)=>{let p=y-o[0],x=v-o[1];return[p*a-x*r,p*r+x*a]};return{origin:o,floor:c,fx:r,fz:a,local:u,world:(y,v)=>[o[0]+y*a+v*r,o[1]-y*r+v*a],outer:{x:18,z:14},height:(y,v,p)=>{if(Math.abs(y-o[0])>32||Math.abs(v-o[1])>32)return p;let[x,R]=u(y,v),M=(1-h((Math.abs(x)-10.3)/7.7))*(1-h((Math.abs(R)-6.2)/7.8));if(!M)return p;let A=c-.14-Math.min(.9,Math.max(0,R-2.7)*.45);return p+(A-p)*M},rotation:Math.atan2(r,a),viewAzimuth:Math.atan2(-r,a)*180/Math.PI}}function Jg(i,t,e,n,s){let r=[],a=[],o=[],c=i.outer.x*2,h=i.outer.z*2;for(let d=0;d<=h;d++)for(let m=0;m<=c;m++){let[y,v]=i.world(m-i.outer.x,d-i.outer.z);r.push(y,i.height(y,v,t(y,v)),v),a.push((y+e/2)/e,1-(v+n/2)/n)}for(let d=0;d<h;d++)for(let m=0;m<c;m++){let y=d*(c+1)+m,v=y+1,p=y+c+1,x=p+1;o.push(y,p,v,v,p,x)}let u=new An;u.setAttribute("position",new Ke(r,3)),u.setAttribute("uv",new Ke(a,2)),u.setIndex(o),u.computeVertexNormals();let f=new Ze(u,s);return f.receiveShadow=!0,f}function NS(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff322b",t.font='700 76px "PingFang SC",sans-serif',t.shadowColor="#ef1d16",t.shadowBlur=3,t.fillText("\u4E5D\u534E\u5C71\u98CE\u666F\u533A\u6B22\u8FCE\u60A8",512,48),t.shadowBlur=0,t.fillStyle="#d9cd8f",t.font='700 174px "Kaiti SC","STKaiti","Songti SC",serif',["\u4E5D","\u83EF","\u5C71"].forEach((n,s)=>t.fillText(n,s*224+112,208));let e=new ns(i);return e.colorSpace=On,e.anisotropy=4,new cs({map:e,transparent:!0,alphaTest:.16,side:mn,toneMapped:!1})}function jg(i,t,{signs:e=!0}={}){let n=new Tn;n.position.set(i.origin[0],i.floor,i.origin[1]),n.rotation.y=i.rotation,n.userData.landmark="\u666F\u533A\u68C0\u7968\u53E3";let s=new Mi(1,1,1),r=t("#40332d"),a=t("#373c3a"),o=t("#b9b2a4"),c=t("#9caeae"),h=t("#192626"),u=t("#e5dfcb"),f=t("#658b90"),d=t("#205b9c"),m=(y,v,p,x,R,M,A)=>{let C=new Ze(s,A);return C.position.set(y,v+R/2,p),C.scale.set(x,R,M),C.castShadow=C.receiveShadow=!0,n.add(C),C};m(0,-.3,-.65,19.2,.3,7.5,o);for(let y=0;y<5;y++)m(0,-1.3,3.3+y*.4,19.2,1.3-(y+1)*.18,.4,o);m(0,-1.16,5.65,19.2,.15,1.1,o);for(let y of[-9.1,-4.2,4.2,9.1]){let v=Math.abs(y)<5?5.4:4.65;m(y,0,2.7,.7,.8,.7,o),m(y,.8,2.7,.46,v-.8,.46,r),m(y,0,-3.7,.38,3.9,.38,r)}m(0,3.85,-.5,18.8,.2,6.6,a);for(let[y,v,p]of[[0,9.6,5.4],[-6.9,5.7,4.65],[6.9,5.7,4.65]])m(y,p-.35,2.7,v-.6,.35,.5,r),m(y,p,2.8,v,.28,1.65,a);m(0,3.65,2.7,18.4,.23,.32,r),m(0,4.32,3.025,7.95,.93,.18,r),m(0,4.39,3.125,7.72,.78,.035,h);for(let y of[-2.85,0,2.85])m(y,5.68,2.7,.065,1.08,.065,h);for(let y of[-3.1,-1.1,.9,2.9])m(y,0,.35,.38,.98,1.55,c),m(y,.98,.35,.4,.1,1.6,h);for(let y of[-8.5,-5.6]){for(let v of[-3.1,-.6,1.9])m(y,0,v,.065,1.05,.065,h);m(y,1,-.6,.07,.085,5.2,h)}if(m(6.6,0,-.5,3.7,2.65,4.7,u),m(6.6,1.02,1.867,3.38,1.34,.04,f),m(4.73,1.02,-.5,.04,1.34,4.34,f),m(6.6,1,1.904,.09,1.4,.07,r),m(6.6,2.65,-.5,4,.19,4.95,a),m(5.55,0,2.35,.82,1.68,.6,d),m(5.55,1,2.66,.65,.48,.035,u),m(5.55,1.08,2.688,.44,.27,.018,h),e){let y=NS(),v=(p,x,R,M,A,C,T,I,Y)=>{let P=new es(M,A),E=P.attributes.uv;for(let vt=0;vt<E.count;vt++)E.setXY(vt,(C+E.getX(vt)*I)/1024,1-(T+(1-E.getY(vt))*Y)/512);let ot=new Ze(P,y);ot.position.set(p,x,R),n.add(ot)};v(0,4.8,3.152,7.35,.69,0,0,1024,96),[-2.85,0,2.85].forEach((p,x)=>v(p,6.55,2.74,1.85,1.85,x*224,112,224,208))}return n.userData.checkpoint={width:19.2,depth:10.65,height:7.5,steps:5,validators:4,approximateDimensions:!0},n}function Kg(i,t,e){let{width:n,depth:s,front:r}=i,[a,o]=r,c=(Ft,$)=>[i.x+o*Ft+a*$,i.z-a*Ft+o*$],h=-1/0;for(let Ft=-n/2;Ft<=n/2;Ft+=.5)for(let $=-s/2;$<=s/2;$+=.5)h=Math.max(h,t(...c(Ft,$)));h+=.12;let u=new Tn;u.position.set(i.x,h,i.z),u.rotation.y=Math.atan2(a,o),u.userData.modelId=i.id,u.userData.halfCourt={width:n,depth:s,baskets:1,approximateDimensions:!0};let f=[[-n/2,-s/2],[n/2,-s/2],[n/2,s/2],[-n/2,s/2]],d=[];for(let Ft=0;Ft<4;Ft++){let $=f[Ft],ht=f[(Ft+1)%4],tt=Math.ceil(Math.hypot(ht[0]-$[0],ht[1]-$[1]));for(let at=0;at<tt;at++){let At=$.map((ce,wt)=>ce+(ht[wt]-ce)*at/tt),xt=$.map((ce,wt)=>ce+(ht[wt]-ce)*(at+1)/tt),Nt=t(...c(...At))-h-.08,re=t(...c(...xt))-h-.08;d.push(At[0],0,At[1],xt[0],0,xt[1],At[0],Nt,At[1],xt[0],0,xt[1],xt[0],re,xt[1],At[0],Nt,At[1])}}let m=new An;m.setAttribute("position",new Ke(d,3)),m.computeVertexNormals();let y=new Ze(m,e("#96968a",{side:mn}));y.castShadow=y.receiveShadow=!0,u.add(y);let v=document.createElement("canvas");v.width=v.height=512;let p=v.getContext("2d"),x=512/n;p.scale(x,512/s),p.translate(n/2,s/2),p.fillStyle="#78947a",p.fillRect(-n/2,-s/2,n,s),p.fillStyle="#537f91",p.fillRect(-5.75,-5,11.5,10),p.fillStyle="#b8785d",p.fillRect(-1.8,-5,3.6,4),p.strokeStyle="#f5f0df",p.lineWidth=.075,p.strokeRect(-5.75,-5,11.5,10),p.strokeRect(-1.8,-5,3.6,4),p.beginPath(),p.arc(0,-1,1.5,0,Math.PI),p.stroke(),p.save(),p.setLineDash([.2,.2]),p.beginPath(),p.arc(0,-1,1.5,Math.PI,2*Math.PI),p.stroke(),p.restore(),p.beginPath(),p.moveTo(-4.5,-5),p.lineTo(-4.5,-3.95),p.arc(0,-3.95,4.5,Math.PI,0,!0),p.lineTo(4.5,-5),p.stroke(),p.beginPath(),p.arc(0,5,1.2,Math.PI,2*Math.PI),p.stroke();let R=new ns(v);R.colorSpace=On,R.anisotropy=4;let M=new Ze(new es(n,s).rotateX(-Math.PI/2),e("#ffffff",{map:R}));M.position.y=.01,M.receiveShadow=!0,u.add(M);let A=new Tn;A.name="single-basket",u.add(A);let C=new Mi(1,1,1),T=e("#42695c"),I=e("#e5e5db"),Y=e("#58605a"),P=(Ft,$,ht,tt,at,At,xt)=>{let Nt=new Ze(C,xt);return Nt.position.set(Ft,$+at/2,ht),Nt.scale.set(tt,at,At),Nt.castShadow=Nt.receiveShadow=!0,A.add(Nt),Nt};P(0,0,-5.2,.65,.15,.55,Y),P(0,.15,-5.2,.2,3.45,.2,T),P(0,3.42,-4.75,.16,.16,1.05,T),P(0,2.82,-4.3,1.84,1.09,.1,Y),P(0,2.86,-4.24,1.76,1.01,.025,I);for(let Ft of[-.3,.3])P(Ft,3.05,-4.22,.035,.45,.015,Y);for(let Ft of[3.05,3.465])P(0,Ft,-4.22,.635,.035,.015,Y);let E=new Ze(new Na(.225,.035,6,20),e("#ce603b"));E.rotation.x=Math.PI/2,E.position.set(0,3.05,-3.98),E.castShadow=!0,A.add(E);let ot=[];for(let Ft=0;Ft<10;Ft++){let $=Ft*Math.PI/5,ht=(Ft+1)*Math.PI/5;ot.push(.225*Math.cos($),3.04,-3.98+.225*Math.sin($),.14*Math.cos(ht),2.63,-3.98+.14*Math.sin(ht)),ot.push(.14*Math.cos($),2.63,-3.98+.14*Math.sin($),.14*Math.cos(ht),2.63,-3.98+.14*Math.sin(ht))}let vt=new An;return vt.setAttribute("position",new Ke(ot,3)),A.add(new Do(vt,new ro({color:"#e8e1cb"}))),u}function Qg(i,{cellSize:t=400,enterDistance:e=2100,exitDistance:n=2500}={}){let s=i.geometry,r=s.attributes.position,a=s.index;if(Array.isArray(i.material)||s.groups.length||!r)return null;let o=a?a.count:r.count,c=new Map,h=new G;for(let y=0;y<o;y+=3){let v=a?a.getX(y):y,p=a?a.getX(y+1):y+1,x=a?a.getX(y+2):y+2,R=(r.getX(v)+r.getX(p)+r.getX(x))/3,M=(r.getZ(v)+r.getZ(p)+r.getZ(x))/3,A=Math.floor(R/t)+","+Math.floor(M/t),C=c.get(A);C||(C={indices:[],box:new ts},c.set(A,C)),C.indices.push(v,p,x);for(let T of[v,p,x])C.box.expandByPoint(h.fromBufferAttribute(r,T))}let u=[];for(let{indices:y,box:v}of c.values()){let p=new An;for(let[A,C]of Object.entries(s.attributes))p.setAttribute(A,C);p.setIndex(y);let x=v.getCenter(new G),R=0;for(let A of y)R=Math.max(R,h.fromBufferAttribute(r,A).distanceToSquared(x));p.boundingBox=v,p.boundingSphere=new xs(x,Math.sqrt(R));let M=new Ze(p,i.material);M.castShadow=i.castShadow,M.receiveShadow=i.receiveShadow,M.renderOrder=i.renderOrder,M.layers.mask=i.layers.mask,M.matrixAutoUpdate=!1,M.visible=!1,M.raycast=()=>{},i.add(M),u.push(M)}let f={...s.drawRange},d=i.raycast;i.raycast=function(y,v){if(!this.visible)return;let{start:p,count:x}=s.drawRange;s.setDrawRange(f.start,f.count);try{d.call(this,y,v)}finally{s.setDrawRange(p,x)}};let m=!1;return{mesh:i,chunks:u,get near(){return m},update(y){let v=m?y<n:y<e;if(v===m)return!1;m=v,s.setDrawRange(f.start,m?0:f.count);for(let p of u)p.visible=m;return!0}}}function OS(i){let t=i.filter(s=>Number.isFinite(s)&&s>0).sort((s,r)=>s-r);if(!t.length)return{mean:0,p90:0,slow:!1,fast:!1};let e=t.reduce((s,r)=>s+r,0)/t.length,n=t[Math.min(t.length-1,Math.floor(t.length*.9))];return{mean:e,p90:n,slow:e>34||n>50,fast:e<19.5&&n<24}}var iu=class{constructor(t){this.setCeiling(t,!0)}setCeiling(t,e=!1){this.ceiling=t,this.floor=Math.min(1,t),this.limit=e?t:Math.max(this.floor,Math.min(this.limit,t)),e&&(this.holdUntil=0,this.recoverAfter=0)}pixelRatio(t=!1){return t?this.ceiling:this.limit}observe(t,e){let n=OS(t);if(!n.mean||e<this.holdUntil)return{...n,action:"hold"};let s="hold";return n.slow?(this.recoverAfter=e+15e3,this.limit>this.floor+.01?(this.limit=Math.max(this.floor,Math.round((this.limit-.25)*100)/100),this.holdUntil=e+2500,s="resolution-down"):s="tier-down"):n.fast&&e>=this.recoverAfter&&this.limit<this.ceiling-.01&&(this.limit=Math.min(this.ceiling,Math.round((this.limit+.25)*100)/100),this.holdUntil=e+4e3,this.recoverAfter=e+15e3,s="resolution-up"),{...n,action:s}}};var t1="button,a,input,select,textarea,label,summary";function e1({compact:i,closePanel:t=null}){let e=C=>document.querySelector(C),n=e("#panel"),s=e("#card"),r=e("#settings"),a=r?.querySelector(".settings-wrap"),o=0,c=()=>{dispatchEvent(new Event("sheetchange")),clearTimeout(o),o=setTimeout(()=>dispatchEvent(new Event("sheetchange")),500)},h=[{el:n,watch:n,grow:!0,open:()=>!n.classList.contains("closed"),close:()=>t?t():e("#panel-close")?.click(),grab:(C,T)=>C.closest(".sheet-grip")?"grip":C.closest(t1)?null:T<24?"grip":C.closest(".panel-head")?"head":null},{el:s,watch:s,grow:!0,open:()=>s.classList.contains("show"),close:()=>s.querySelector(":scope > .close")?.click(),grab:(C,T)=>C.closest("button,input,select,textarea,label,summary")?null:T<24?"grip":C.closest(".card-head")?C.closest("a")?null:"head":C.closest(".card-hero")?"hero":null},{el:a,watch:r,grow:!1,open:()=>!r.classList.contains("collapsed"),close:()=>e("#settings-toggle")?.click(),grab:(C,T)=>C.closest(t1)?null:T<24||C.closest(".settings-head")?"head":null}].filter(C=>C.el&&C.watch),u=C=>C.open()&&i()&&C.el.offsetWidth>innerWidth*.6,f=null,d=0,m=C=>{C.style.transition="",C.style.transform=""},y=C=>{try{f.s.el.setPointerCapture(C.pointerId)}catch{}},v=()=>{let C=f.trail[0],T=f.trail[f.trail.length-1];return T[0]>C[0]?(T[1]-C[1])/(T[0]-C[0]):0},p=C=>{let T=C.timeStamp;for(f.trail.push([T,C.clientY]);f.trail.length>2&&T-f.trail[0][0]>100;)f.trail.shift()};function x(C,T){if(T.isPrimary&&T.button===0&&(d=0),f||!T.isPrimary||T.button!==0||!(T.target instanceof Element)||!u(C))return;let I=C.grab(T.target,T.clientY-C.el.getBoundingClientRect().top);I&&(f={s:C,kind:I,id:T.pointerId,x0:T.clientX,y0:T.clientY,drag:!1,trail:[[T.timeStamp,T.clientY]],expanded:C.el.classList.contains("expanded")},I!=="hero"&&y(T))}function R(C){if(!f||C.pointerId!==f.id)return;let T=C.clientX-f.x0,I=C.clientY-f.y0;if(!f.drag){if(Math.hypot(T,I)<8)return;if(f.kind==="hero"&&Math.abs(I)<=Math.abs(T)){f=null;return}f.drag=!0,y(C),f.s.el.style.transition="none"}p(C);let Y=f.s.grow&&!f.expanded,P=I>=0?I:Y?I>-40?I:Math.max(-64,-40+(I+40)*.2):Math.max(-40,I*.35);f.s.el.style.transform=`translateY(${P}px)`}function M(C){if(!f||C.pointerId!==f.id)return;let{s:T,kind:I,drag:Y,expanded:P}=f;if(!Y){f=null,I==="grip"&&T.grow&&(d=performance.now()+350,T.el.classList.toggle("expanded"),c());return}p(C);let E=C.clientY-f.y0,ot=v(),vt=T.el.offsetHeight;f=null,m(T.el),E>0&&(E>90||ot>.6)?P&&T.grow&&E<=vt*.45?(T.el.classList.remove("expanded"),c()):T.close():E<0&&T.grow&&!P&&(E<-50||ot<-.5)&&(T.el.classList.add("expanded"),c()),d=performance.now()+350}function A(C){!f||C.pointerId!==f.id||(f.drag&&m(f.s.el),f=null)}for(let C of h){C.el.addEventListener("pointerdown",Y=>x(C,Y)),C.el.addEventListener("pointermove",R),C.el.addEventListener("pointerup",M),C.el.addEventListener("pointercancel",A),C.el.addEventListener("click",Y=>{Y.detail===0&&!Y.pointerType||performance.now()<d&&(d=0,Y.preventDefault(),Y.stopPropagation())},!0),C.el.addEventListener("dragstart",Y=>{f?.s===C&&Y.preventDefault()}),C.grow||C.el.addEventListener("touchmove",Y=>{f?.s===C&&f.kind!=="hero"&&Y.preventDefault()},{passive:!1});let T=C.open(),I=0;new MutationObserver(()=>{let Y=C.open();Y!==T&&(T=Y,clearTimeout(I),Y?I&&(I=0,C.el.classList.remove("expanded"),c()):(f?.s===C&&(m(C.el),f=null),C.el.classList.contains("expanded")&&(I=setTimeout(()=>{I=0,C.open()||(C.el.classList.remove("expanded"),c())},480))))}).observe(C.watch,{attributes:!0,attributeFilter:["class"]})}}var qt=i=>document.querySelector(i),Li=i=>[...document.querySelectorAll(i)],Ga={get(i){try{return localStorage.getItem("jiuhua."+i)}catch{return null}},set(i,t){try{localStorage.setItem("jiuhua."+i,t)}catch{}}},li=(i,t,e)=>Math.min(e,Math.max(t,i)),Ii=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function Te(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Wa(i){clearTimeout(i._t),i.hidden=!1,i.offsetWidth,i.classList.add("show")}function Wo(i,t=440){i.classList.remove("show"),clearTimeout(i._t),i._t=setTimeout(()=>{i.classList.contains("show")||(i.hidden=!0)},t)}function su(i){let t=qt("#toast");t.textContent=i,Wa(t),clearTimeout(su.t),su.t=setTimeout(()=>Wo(t,400),3200)}function zd(i){let t=Te("div","photo-credit"),e=[i.author&&`\u6444\u5F71\uFF1A${i.author}`,i.takenAt?`\u62CD\u6444\u4E8E ${i.takenAt}`:i.publishedAt?`\u6765\u6E90\u9875\u9762 ${i.publishedAt} \xB7 \u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E`:i.sourceUrl&&"\u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E"].filter(Boolean).join(" \xB7 ");e&&t.append(Te("span","",e+" \xB7 "));for(let[n,s]of[[i.sourceName||"\u56FE\u7247\u51FA\u5904",i.sourceUrl],[i.license,i.licenseUrl]]){if(!n||!s)continue;let r=Te("a","",n);r.href=s,r.target="_blank",r.rel="noopener noreferrer",t.lastChild?.tagName==="A"&&t.append(" \xB7 "),t.append(r)}return t}function n1({reducedMotion:i,onToggle:t,focusLost:e,restoreFocus:n,fallbackFocus:s}){function r(o,c,h="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",u=[],f=document.activeElement){let d=qt("#viewer"),m=d.querySelector(".viewer-strip"),y=d.querySelector(".viewer-count"),v=d.querySelector(".viewer-prev"),p=d.querySelector(".viewer-next");d.classList.contains("show")||(d._opener=f),d.setAttribute("aria-label",h+"\u7167\u7247");let x=d.querySelector(".viewer-caption");x||(x=Te("div","viewer-caption"),x.onclick=I=>I.stopPropagation(),d.append(x));let R=o.map((I,Y)=>{let P=Te("img");return P.alt=u[Y]?.alt||h+" \xB7 "+(Y+1),P.decoding="async",P}),M=I=>{let Y=R[I];Y&&!Y.hasAttribute("src")&&(Y.src=o[I])};m.replaceChildren(...R.map(I=>{let Y=Te("div","slide");return Y.append(I),Y}));let A=()=>li(Math.round(m.scrollLeft/Math.max(1,m.clientWidth)),0,o.length-1),C=()=>{let I=A();M(I),y.textContent=`${I+1} / ${o.length}`,x.replaceChildren();let Y=u[I];x.hidden=!Y,Y&&(x.append(Te("span","",Y.alt)),Y.sourceUrl&&x.append(zd(Y)));let P=document.activeElement;v.hidden=p.hidden=o.length<2,v.disabled=I===0,p.disabled=I===o.length-1,(P===v&&v.disabled||P===p&&p.disabled)&&(p.disabled&&v.disabled?d.querySelector(".viewer-close"):P===v?p:v).focus({preventScroll:!0})};m.onscroll=C;let T=I=>{let Y=li(A()+I,0,o.length-1);M(Y),m.scrollTo({left:Y*m.clientWidth,behavior:i?"auto":"smooth"})};d._go=T,v.onclick=I=>{I.stopPropagation(),T(-1)},p.onclick=I=>{I.stopPropagation(),T(1)},d.onclick=a,Wa(d),m.scrollLeft=c*m.clientWidth,C(),t(),d.querySelector(".viewer-close").focus({preventScroll:!0})}function a(){let o=qt("#viewer"),c=o._opener,h=o.contains(document.activeElement);o._opener=null,Wo(o,260),t(),(h||e())&&n(c,s())}return{open:r,close:a}}function i1({W:i,D:t,stats:e,transit:n,places:s}){let r=s.filter(o=>o.searchable&&["service","transport"].includes(o.category)).length,a=s.filter(o=>["sight","nature","village"].includes(o.category)).length;return`<p>\u672C\u6B21\u66F4\u65B0\uFF1A2026 \u5E74 9 \u6708 28 \u65E5\u3002\u8986\u76D6\u7EA6 ${(i/1e3).toFixed(2)} \xD7 ${(t/1e3).toFixed(2)} \u516C\u91CC\uFF0C\u91CD\u70B9\u4E3A\u4E5D\u534E\u8857\u3001\u767E\u5C81\u5BAB\u3001\u95F5\u56ED\u3001\u5929\u53F0\u4E0E\u82B1\u53F0\u3002\u5B83\u662F\u4F9D\u636E\u516C\u5F00\u8D44\u6599\u91CD\u5EFA\u7684\u53EF\u4EA4\u4E92\u6A21\u578B\uFF0C\u4E0D\u662F\u503E\u659C\u6444\u5F71\u6216\u5B9E\u6D4B\u6210\u679C\u3002</p>
<table><tr><th>\u5185\u5BB9</th><th>\u4F9D\u636E\u4E0E\u7CBE\u5EA6</th></tr>
<tr><td>\u5C45\u4E4B\u6797\u6C11\u5BBF</td><td>\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u4E0E\u822A\u62CD\u56FE\u624B\u5DE5\u5EFA\u6A21\uFF1B\u73B0\u6709\u536B\u661F\u5F71\u50CF\u65E9\u4E8E\u65B0\u5EFA\uFF0C\u843D\u4F4D\u6309\u95E8\u724C\u987A\u5E8F\u4F30\u8BA1\uFF0C\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002</td></tr>
<tr><td>${e.buildings} \u4E2A\u5EFA\u7B51\u8F6E\u5ED3</td><td>${e.osmBuildings} \u4E2A OpenStreetMap \u8F6E\u5ED3 + ${e.supplementaryBuildings} \u4E2A Overture \u5F71\u50CF\u8BC6\u522B\u8865\u5145\u8F6E\u5ED3\u3002\u697C\u5C42\u3001\u5899\u8272\u3001\u74E6\u8272\u3001\u9A6C\u5934\u5899\u3001\u62AB\u6A90\u3001\u5E97\u9762\u6309\u7247\u533A\u89C4\u5F8B\u5206\u914D\uFF08${e.levelsRankedByGlobfp||0} \u680B\u7684\u697C\u5C42\u9AD8\u4F4E\u987A\u5E8F\u53C2\u8003 3D-GloBFP \u4F30\u7B97\u9AD8\u5EA6\uFF09\uFF0C\u89C4\u5F8B\u6765\u81EA\u89C4\u5212\u6587\u4EF6\u4E0E\u516C\u5F00\u7167\u7247\uFF0C\u9010\u680B\u672A\u5B9E\u6D4B\u3002\u70B9\u5EFA\u7B51\u53EF\u770B\u4F9D\u636E\u3002</td></tr>
<tr><td>\u5730\u70B9\u6807\u6CE8</td><td>\u5BFA\u5E99 ${e.temples} \xB7 \u666F\u70B9\u5C71\u6C34\u4E0E\u6751\u843D ${a} \xB7 \u516C\u5171\u8BBE\u65BD ${r}\uFF08\u8F66\u7AD9\u3001\u7D22\u9053\u3001\u505C\u8F66\u573A\u3001\u516C\u5395\u3001\u6E38\u5BA2\u4E2D\u5FC3\u3001\u6D3E\u51FA\u6240\u3001\u533B\u9662\u7B49\uFF09\uFF1B\u53E6\u6709 ${e.halls} \u5904\u6BBF\u5802\u5C0F\u6807\u6CE8\u3002\u591A\u4E2A\u5E73\u53F0\u7684\u540C\u4E00\u5730\u70B9\u5DF2\u5408\u5E76\u3002\u9664\u5C45\u4E4B\u6797\u5916\uFF0C\u5176\u4ED6\u5546\u5BB6\u70B9\u4F4D\u5DF2\u4ECE\u5730\u56FE\u6570\u636E\u4E0E\u641C\u7D22\u4E2D\u79FB\u9664\u3002</td></tr>
<tr><td>\u771F\u5B9E\u5730\u5F62</td><td>Copernicus GLO-30\uFF082011\u20132015 \u96F7\u8FBE\u6D4B\u91CF\uFF09\uFF0C257\xD7257 \u7F51\u683C\u7EA6 21 m \u95F4\u8DDD\uFF1B\u4E0E SRTM \u76F8\u6BD4\u5CF0\u9876\u548C\u7D22\u9053\u9AD8\u5DEE\u66F4\u63A5\u8FD1\u5B98\u65B9\u6570\u636E\u3002\u5C40\u90E8\u4E0E\u5176\u4ED6\u9AD8\u7A0B\u6E90\u76F8\u5DEE 30 m \u4EE5\u4E0A\u7684\u683C\u70B9\u53D6\u56DB\u6E90\u4E2D\u4F4D\u6570\u3002\u4ECD\u662F\u8868\u9762\u6A21\u578B\uFF08\u542B\u6811\u51A0\uFF09\u3002</td></tr>
<tr><td>\u4E3B\u8981\u5BFA\u9662</td><td>\u5316\u57CE\u5BFA\u3001\u7947\u56ED\u5BFA\u3001\u8089\u8EAB\u5B9D\u6BBF\u3001\u767E\u5C81\u5BAB\u3001\u65C3\u6A80\u7985\u6797\u7B49\u7684\u5899\u8272\u3001\u74E6\u8272\u3001\u5C4B\u9876\u5F62\u5F0F\u4F9D\u636E\u5B98\u65B9\u89C4\u5212\u3001\u516C\u5F00\u7167\u7247\u4E0E\u536B\u661F\u5F71\u50CF\uFF1B\u6BBF\u4F53\u6BD4\u4F8B\u3001\u7EC6\u90E8\u4ECD\u5C5E\u590D\u539F\u3002</td></tr></table>
<h3>\u666F\u533A\u4EA4\u901A\uFF08\u5B98\u7F51 ${n?.retrieved||""}\uFF09</h3>${(n?.routes||[]).map(o=>`<p><b>${o.name}</b>\u3000${o.hours}<br><small>${o.stops.join(" \u2192 ")}${o.note?"\u3002"+o.note:""}</small></p>`).join("")}<p>${(n?.cableways||[]).map(o=>`${o.name} ${o.hours}`).join("\u3000\xB7\u3000")}<br><small>\u65C5\u6E38\u54A8\u8BE2 ${n?.hotlines?.\u65C5\u6E38\u54A8\u8BE2\u6295\u8BC9||""} \xB7 \u7D27\u6025\u6551\u63F4 ${n?.hotlines?.\u7D27\u6025\u6551\u63F4||""} \xB7 \u5C1A\u65E0\u516C\u5F00\u5750\u6807\u7684\u7AD9\u70B9\uFF1A${(n?.unlocatedStops||[]).join("\u3001")}</small></p>
<h3>\u5750\u6807\u4E0E\u6570\u636E\u8D28\u91CF</h3><p>\u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u7B49\u5E73\u53F0\u7684 GCJ-02 \u5750\u6807\u5747\u7528 coordtransform \u6362\u7B97\u4E3A WGS84\uFF0C\u539F\u59CB\u5750\u6807\u4FDD\u5B58\u5728\u6570\u636E\u4E2D\uFF1B\u6BCF\u4E2A\u6570\u636E\u96C6\u90FD\u7ECF\u8FC7\u72EC\u7ACB\u62BD\u68C0\u3002\u7EF4\u57FA\u6570\u636E\u7B49\u5F00\u653E\u6570\u636E\u4E2D\u7EA6 1 km \u504F\u79FB\u7684\u5BFA\u5E99\u70B9\uFF08\u767E\u5EA6\u5750\u6807\u8BEF\u6807\u4E3A WGS84\uFF09\u672A\u7528\u4E8E\u5B9A\u4F4D\u3002\u5730\u70B9\u5B9A\u4F4D\u4F9D\u636E\u53EF\u5728\u7B80\u4ECB\u5361\u7684\u201C\u8D44\u6599\u4E0E\u4F9D\u636E\u201D\u4E2D\u67E5\u770B\u3002</p>
<h3>\u8D44\u6599\u4E0E\u8BB8\u53EF</h3><p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors / ODbL</a> \xB7 <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps\uFF1A\u5EFA\u7B51 ODbL\uFF1B\u5730\u70B9 CDLA-Permissive 2.0</a> \xB7 <a href="https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model" target="_blank" rel="noopener">Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018\uFF0C\u7531 ESA \u5728 Copernicus \u8BA1\u5212\u4E0B\u63D0\u4F9B</a> \xB7 <a href="https://www.jiuhuashan.gov.cn/file_cz/54/202506/202506269aaa0b14711f440284eefd14e047a66e.pdf" target="_blank" rel="noopener">\u4E5D\u534E\u5C71\u5B98\u65B9\u5730\u8D28\u516C\u56ED\u89C4\u5212</a> \xB7 <a href="https://doi.org/10.5194/essd-16-5357-2024" target="_blank" rel="noopener">3D-GloBFP \u5EFA\u7B51\u9AD8\u5EA6\uFF08Che \u7B49 2024\uFF0CCC BY 4.0\uFF09</a>\uFF0C\u4EC5\u7528\u4E8E\u540C\u7247\u533A\u5185\u697C\u5C42\u9AD8\u4F4E\u6392\u5E8F \xB7 \u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u516C\u5F00\u9875\u9762\uFF08\u9010\u6761\u94FE\u63A5\u89C1\u5730\u70B9\u5361\u7247\uFF09</p><p>\u8865\u5145\u5EFA\u7B51\u7531 Qian Shi \u7B49\u7684\u4E1C\u4E9A\u5EFA\u7B51\u6570\u636E\u7ECF Overture \u63D0\u4F9B\uFF0C\u539F\u59CB\u6570\u636E\u4E3A <a href="https://doi.org/10.5281/zenodo.8174931" target="_blank" rel="noopener">CC BY 4.0</a>\uFF1B\u672C\u9879\u76EE\u505A\u4E86\u88C1\u526A\u3001\u53BB\u91CD\u4E0E\u5C4B\u9876\u91CD\u5EFA\u3002\u5B98\u65B9\u7167\u7247\u4E0E\u516C\u5F00\u7167\u7247\u4EC5\u7528\u4E8E\u5F52\u7EB3\u5916\u89C2\u89C4\u5F8B\uFF0C\u672A\u4F5C\u4E3A\u8D34\u56FE\u3002</p>`}function FS(i,t,{W:e,D:n}){let{longitude:s,latitude:r,accuracy:a}=i;if(![s,r,a].every(Number.isFinite)||Math.abs(s)>180||Math.abs(r)>90||a<0)return null;let{origin:o,kx:c,ky:h}=t;if(!o||![o.lon,o.lat,c,h,e,n].every(Number.isFinite)||c<=0||h<=0||e<=0||n<=0)return null;let u=(s-o.lon)*c,f=(o.lat-r)*h;return{x:u,z:f,accuracy:a,inside:Math.abs(u)<=e/2&&Math.abs(f)<=n/2}}function s1({geo:i,terrain:t,onChange:e,geolocation:n=navigator.geolocation,secure:s=window.isSecureContext,doc:r=document,win:a=window,now:o=Date.now,schedule:c=setInterval,unschedule:h=clearInterval,maxAccuracy:u=100,maxAge:f=3e4,retainAge:d=12e4,retryAfter:m=6e4,maxRetryAfter:y=24e4}){let v=!1,p=!1,x=null,R=0,M=null,A="",C=0,T=null,I=0,Y=m,P=0,E=null,ot=!1,vt=null,Ft=5e3,$=()=>T&&o()-C<=d?T:null,ht=()=>T&&o()-C<=f;function tt(Xe,Je=null,Ie=!1){let Be=Xe!==A;A=Xe;let nt=Je&&E?.point&&Math.hypot(Je.x-E.point.x,Je.z-E.point.z)<1&&Math.ceil(Je.accuracy/10)===Math.ceil(E.point.accuracy/10);!Be&&E?.enabled===v&&E.fresh===Ie&&(!Je&&!E.point||nt)||(E={state:A,point:Je,enabled:v,changed:Be,fresh:Ie},e(E))}function at(){R++,x!==null&&(n.clearWatch(x),x=null)}function At(){vt=null,at(),M!==null&&(h(M),M=null)}function xt(){T=null,C=0,P=0,ot=!1,Ft=5e3}function Nt(){!ot&&vt===null&&(vt=o()+Ft)}function re(){v&&(v=!1,At(),xt(),tt("off"))}function ce(){vt=null,at(),I=o();let Xe=R;tt("waiting",$());try{let Je=n.watchPosition(Ie=>{if(Xe!==R||!v||r.hidden)return;if(I=o(),!Number.isFinite(Ie.timestamp)||o()-Ie.timestamp>f||Ie.timestamp>o()+5e3){Nt(),tt("stale",$());return}let Be=FS(Ie.coords,i,t);if(!Be){Nt(),tt("unavailable",$());return}if(Be.accuracy>u){P++,(Be.accuracy>u*2||P>=3)&&(T=null,C=0),tt(Be.accuracy>=1e3?"approximate":"inaccurate",$());return}P=0,Y=m,ot=!0,vt=null,Ft=5e3,T=Be.inside?Be:null,C=Ie.timestamp,tt(Be.inside?"inside":"outside",T,!!T)},Ie=>{Xe!==R||!v||r.hidden||(Ie.code===1?(v=!1,At(),xt(),tt("denied")):(Nt(),tt(Ie.code===3?"timeout":"unavailable",$())))},{enableHighAccuracy:!0,maximumAge:0,timeout:15e3});Xe===R&&v?x=Je:n.clearWatch(Je)}catch{v=!1,At(),xt(),tt("unavailable")}}function wt(){if(!v||r.hidden)return;if(vt!==null){o()>=vt&&(Ft=Math.min(6e4,Ft*2),ce());return}let Xe=$();A==="inside"&&!ht()?tt("stale",Xe):E?.point&&!Xe&&tt(A),o()-I>=Y&&(Y=Math.min(y,Y*2),ce())}function Gt(){M=c(wt,5e3),ce()}function ge(){if(!(v||p)){if(!s){tt("insecure");return}if(!n){tt("unsupported");return}xt(),Y=m,v=!0,r.hidden?tt("paused"):Gt()}}function Re(){v&&(At(),r.hidden?tt("paused",$()):Gt())}function Pe(){v&&re()}return r.addEventListener("visibilitychange",Re),a.addEventListener("pagehide",Pe),{start:ge,stop:re,get enabled(){return v},destroy(){re(),p=!0,r.removeEventListener("visibilitychange",Re),a.removeEventListener("pagehide",Pe)}}}var Xo=(i,t,e)=>Math.min(e,Math.max(t,i));function r1(i,{onScrubStart:t,onScrub:e,onCommit:n,onCancel:s,onSelect:r,reducedMotion:a=!1}={}){let o=i.querySelector(".ruler-scale"),c=i.querySelector(".ruler-knob"),h=i.querySelector(".ruler-read"),u=i.querySelector(".ruler-alt b"),f=[...i.querySelectorAll(".ruler-stop")],d=[],m=[],y=null,v=null,p="";function x(){let tt=d.length;if(!tt)return;let at=d[tt-1].alt,At=d[0].alt,xt=Math.max(1,at-At),Nt=Math.min(.2,.9/Math.max(1,tt-1));m=d.map(ce=>.05+(1-(ce.alt-At)/xt)*.9);for(let ce=tt-2;ce>=0;ce--)m[ce]=Math.max(m[ce],m[ce+1]+Nt);if(m[0]-.95>0){let ce=.9/(m[0]-m[tt-1]);m=m.map(wt=>.05+(wt-m[tt-1])*ce)}d.forEach((ce,wt)=>{ce.button.style.top=(m[wt]*100).toFixed(2)+"%"}),o.innerHTML="";for(let ce=Math.ceil(At/100)*100;ce<=at;ce+=100){let wt=document.createElement("i");wt.className="major",wt.style.top=(R(A(ce))*100).toFixed(2)+"%",o.append(wt)}c.setAttribute("aria-valuemin",Math.round(At)),c.setAttribute("aria-valuemax",Math.round(at))}let R=tt=>{let at=Xo(Math.floor(tt),0,m.length-2),At=tt-at;return m[at]+(m[at+1]-m[at])*At};function M(tt){tt=Xo(tt,m[m.length-1],m[0]);for(let at=0;at<m.length-1;at++)if(tt<=m[at]&&tt>=m[at+1])return at+(m[at]-tt)/(m[at]-m[at+1]||1);return 0}function A(tt){tt=Xo(tt,d[0].alt,d[d.length-1].alt);for(let at=0;at<d.length-1;at++)if(tt<=d[at+1].alt)return at+(tt-d[at].alt)/(d[at+1].alt-d[at].alt||1);return d.length-1}let C=tt=>{let at=Xo(Math.floor(tt),0,d.length-2),At=tt-at;return d[at].alt+(d[at+1].alt-d[at].alt)*At},T=tt=>Xo(Math.round(tt),0,d.length-1);function I(tt,at,At){let xt=R(tt);i.style.setProperty("--ky",(xt*100).toFixed(3)+"%");let Nt=Math.round(at);Nt!==v&&(v=Nt,u.textContent=`${Nt} m`,h.querySelector("b").textContent=`${Nt} m`,c.setAttribute("aria-valuenow",Math.round(Xo(Nt,d[0].alt,d.at(-1).alt))),c.setAttribute("aria-valuetext",`\u6D77\u62D4\u7EA6 ${Nt} \u7C73`)),h.querySelector("small").textContent=At}function Y(tt){d=tt.map(at=>({...at,button:f.find(At=>At.dataset.view===at.view)})).filter(at=>at.button).sort((at,At)=>at.alt-At.alt),x(),y||P(d[0].alt)}function P(tt){if(y||!d.length)return;let at=A(tt),At=T(at),xt=Math.abs(at-At)<.12&&Math.abs(tt-d[At].alt)<40;I(at,tt,xt?d[At].name:"")}function E(tt){p=tt||"";for(let at of f)at.classList.toggle("active",at.dataset.view===p)}function ot(tt){let at=i.getBoundingClientRect();return M((tt.clientY-at.top)/at.height)}function vt(tt){!d.length||y||tt.button>0||(tt.preventDefault(),c.setPointerCapture(tt.pointerId),y={id:tt.pointerId,u:M(parseFloat(i.style.getPropertyValue("--ky"))/100||m[0])},i.classList.add("dragging"),t?.(d),Ft(tt))}function Ft(tt){if(!y||tt.pointerId!==y.id)return;let at=ot(tt);y.u=at;let At=T(at),xt=C(at);I(at,xt,d[At].name);for(let Nt of d)Nt.button.classList.toggle("near",Nt===d[At]);e?.(at,d)}function $(tt){if(!y||tt.pointerId!==y.id)return;let at=T(y.u);y=null,i.classList.remove("dragging");for(let At of d)At.button.classList.remove("near");I(at,d[at].alt,d[at].name),n?.(d[at].view)}function ht(){if(!y)return;let tt=y.id;y=null,i.classList.remove("dragging");for(let at of d)at.button.classList.remove("near");c.hasPointerCapture?.(tt)&&c.releasePointerCapture(tt),s?.()}return c.addEventListener("pointerdown",vt),c.addEventListener("lostpointercapture",ht),i.addEventListener("pointerdown",tt=>{(tt.target===i||tt.target===o||tt.target.parentNode===o)&&vt(tt)}),i.addEventListener("pointermove",Ft),i.addEventListener("pointerup",$),i.addEventListener("pointercancel",ht),c.addEventListener("keydown",tt=>{if(tt.key==="Home"||tt.key==="End"){tt.preventDefault(),r?.(d[tt.key==="Home"?0:d.length-1]?.view);return}let at={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[tt.key];if(!at||!d.length)return;tt.preventDefault();let At=Math.round(A(v??d[0].alt)),xt=Xo(At+at,0,d.length-1);r?.(d[xt].view)}),f.forEach(tt=>tt.addEventListener("click",()=>r?.(tt.dataset.view))),a&&i.classList.add("reduced"),{setStops:Y,setFromMap:P,setActive:E,cancel:ht,get dragging(){return!!y}}}function o1(i,{onSelect:t,reducedMotion:e=!1}={}){let n=i.querySelector(".lens-track"),s=[...n.querySelectorAll("[data-lens]")],r="town",a=!1,o=!1,c=null,h=!1,u=0,f=0,d=A=>A.offsetLeft+A.offsetWidth/2,m=A=>d(A)-n.clientWidth/2;function y(){f=0;let A=n.scrollLeft+n.clientWidth/2;for(let C of s){let T=(d(C)-A)/n.clientWidth,I=Math.abs(T);C.style.transform=`perspective(350px) rotateY(${-T*65}deg) scale(${Math.max(.65,1.16-I*.72)})`,C.style.opacity=String(Math.max(.22,1-I*1.55))}}function v(){f||(f=requestAnimationFrame(y))}function p(A,{center:C=!0,smooth:T=!1}={}){let I=s.find(Y=>Y.dataset.lens===A);if(!I){s.forEach(Y=>Y.removeAttribute("aria-current"));return}r=A,s.forEach(Y=>{Y===I?Y.setAttribute("aria-current","true"):Y.removeAttribute("aria-current")}),C&&!o&&n.scrollTo({left:m(I),behavior:T&&!e?"smooth":"auto"}),v()}function x(A,C){clearTimeout(u),a=!1,p(A,{smooth:!0}),t?.(A,C)}function R(){clearTimeout(u),u=setTimeout(()=>{if(!a||o)return;let A=n.scrollLeft+n.clientWidth/2,C=s.reduce((T,I)=>Math.abs(d(T)-A)<Math.abs(d(I)-A)?T:I);x(C.dataset.lens,"scroll")},140)}n.addEventListener("scroll",()=>{v(),a&&R()},{passive:!0}),n.addEventListener("pointerdown",A=>{A.button>0||(a=!0,o=!0,h=!1,clearTimeout(u),A.pointerType==="mouse"&&(c={id:A.pointerId,x:A.clientX,left:n.scrollLeft}))}),n.addEventListener("pointermove",A=>{if(!c||c.id!==A.pointerId)return;let C=A.clientX-c.x;Math.abs(C)>4&&(h=!0,n.setPointerCapture(A.pointerId),n.classList.add("dragging"),n.scrollLeft=c.left-C)});function M(A){A?.pointerType==="touch"&&(A.type==="pointercancel"||A.type==="lostpointercapture")||(o=!1,c=null,n.classList.remove("dragging"),R())}return n.addEventListener("touchstart",()=>{o=!0,a=!0,clearTimeout(u)},{passive:!0}),n.addEventListener("touchend",A=>{A.touches.length||M()},{passive:!0}),n.addEventListener("touchcancel",()=>{o=!1,a=!1,clearTimeout(u)},{passive:!0}),n.addEventListener("pointerup",M),n.addEventListener("pointercancel",M),n.addEventListener("lostpointercapture",M),n.addEventListener("click",A=>{if(h){A.preventDefault();return}let C=A.target.closest("[data-lens]");C&&x(C.dataset.lens,"click")}),n.addEventListener("wheel",A=>{Math.abs(A.deltaY)>Math.abs(A.deltaX)?(A.preventDefault(),a=!0,n.scrollLeft+=A.deltaY,R()):a=!0},{passive:!1}),n.addEventListener("keydown",A=>{let C=s.findIndex(T=>T.dataset.lens===r);if(A.key==="ArrowRight")C++;else if(A.key==="ArrowLeft")C--;else if(A.key==="Home")C=0;else if(A.key==="End")C=s.length-1;else return;A.preventDefault(),C=Math.max(0,Math.min(s.length-1,C)),x(s[C].dataset.lens,"keyboard"),s[C].focus({preventScroll:!0})}),new ResizeObserver(()=>{o?v():p(r)}).observe(n),p(r),{setActive:p}}var a1=Cg(),kd=()=>matchMedia("(max-width:820px), (max-width:960px) and (orientation:landscape) and (max-height:520px)").matches,Bn=kd(),ir=Bn||matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,Ur=[{name:"\u6D41\u7545",dpr:1,pbr:!1,blur:!1,hiShapes:!1,forest:0,bamboo:!1,trunkDist:0,detailDist:450,landmarkDist:2600,labelCap:16,shadows:!1},{name:"\u6807\u51C6",dpr:1.5,pbr:!1,blur:!1,hiShapes:!1,forest:1,bamboo:!0,trunkDist:1400,detailDist:900,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u9AD8\u6E05",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:2600,detailDist:2600,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u6781\u81F4",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:1e9,detailDist:1e9,landmarkDist:4e3,labelCap:null,shadows:!0}],Hd=ir?2:3,di=+(Ga.get("autoTier")??(ir?1:3));di>=0&&di<=Hd||(di=ir?1:3);var vr=!1,co=matchMedia("(prefers-reduced-motion:reduce)").matches,BS=matchMedia("(hover:hover) and (pointer:fine)");function l1(i){let t=qt("#loading");t.hidden=!1,t.classList.remove("done"),t.classList.add("failed"),qt("#load-text").textContent=i;let e=qt("#reload");e.hidden=!1,e.onclick=()=>location.reload()}addEventListener("gesturestart",i=>i.preventDefault());function zS(){let i=qt("#reload");i.hidden||qt("#loading").classList.contains("failed")||(i.hidden=!0,qt("#load-text").textContent="\u8BFB\u53D6\u5730\u5F62\u4E0E\u771F\u5B9E\u5EFA\u7B51\u8F6E\u5ED3")}try{await kS()}catch(i){console.error(i),l1(/webgl/i.test(i.message)?"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u5730\u56FE\uFF08WebGL \u4E0D\u53EF\u7528\uFF09\u3002\u8BF7\u6362\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\uFF1B\u5728\u5FAE\u4FE1\u91CC\u53EF\u70B9\u53F3\u4E0A\u89D2\u201C\xB7\xB7\xB7\u201D\uFF0C\u9009\u201C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u201D\u3002":"\u5730\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"+i.message)}async function kS(){let[i,t]=window.__JIUHUA_DATA__||await Promise.all(["data/terrain.json?v=20261005-public-places","data/geodata.json?v=20261014-resident-half-court"].map(async l=>{let g=await fetch(l);if(!g.ok)throw new Error(l);return g.json()}));zS(),t.water=t.water.filter(l=>!(l.kind==="stream"&&l.pts.every(g=>g[0]>=-1900&&g[0]<=-1195&&g[1]>=-165&&g[1]<=230)));for(let l of t.water){let g=l.pts;if(l.kind!=="river"||Math.hypot(g[0][0]+1226,g[0][1]+159)>5)continue;let _=g.findIndex(b=>b[1]<-761.7);if(_>0){let b=g[_-1],w=g[_],L=(-761.7-b[1])/(w[1]-b[1]);l.pts=[[b[0]+(w[0]-b[0])*L,-761.7],...g.slice(_)]}}t.areas.push({kind:"plaza",ring:[[-1338,-60],[-1372,10],[-1398,-1],[-1370,-70]]}),cm(t),t.roads.push({id:"lane-hushan-plaza",name:"",kind:"alley",width:1.5,drape:!0,pts:[[-1341.3,-48.2],[-1376,0]]}),t.roads.push({id:"lane-hushan-huacheng",name:"",kind:"alley",width:1.5,pts:[[-1376,0],[-1386,27],[-1385,56],[-1378,64],[-1357,101],[-1350.5,108],[-1350.5,114.5],[-1355.8,120.5],[-1355,126],[-1352,133],[-1349.5,140]]}),t.roads.push({id:"lane-police",name:"",kind:"alley",width:2,pts:[[-1408.5,-146.8],[-1424,-140],[-1450,-128.5],[-1475,-117],[-1481,-116.5],[-1487.5,-110]]}),t.roads.push({id:"lane-huacheng",name:"",kind:"alley",width:1.2,pts:[[-1330.4,238.6],[-1330.4,226.5],[-1330.6,224.6],[-1334.5,222.3],[-1341.5,219.6],[-1344.6,211],[-1347.6,205.6],[-1348.4,201]]});let{W:e,D:n,N:s}=i,r=Uint8Array.from(atob(i.h),l=>l.charCodeAt(0)),a=new DataView(r.buffer),o=new Float32Array(s*s);for(let l=0;l<o.length;l++)o[l]=a.getUint16(l*2,!0)/4;let c=1.6,h=c,u=om(o).min;for(let l=0;l<o.length;l++)o[l]=u+(o[l]-u)*c;let f=l=>u+(l-u)/c;for(let l of t.buildings)l.base=u+(l.base-u)*c;function d(l,g){let _=li((l+e/2)/e*(s-1),0,s-1.001),b=li((g+n/2)/n*(s-1),0,s-1.001),w=_|0,L=b|0,N=_-w,X=b-L;return(o[L*s+w]*(1-N)+o[L*s+w+1]*N)*(1-X)+(o[(L+1)*s+w]*(1-N)+o[(L+1)*s+w+1]*N)*X}let m=t.places.find(l=>l.model?.kind==="entrance-checkpoint"),y=Zg(m,d);function v(l,g){let _=d(l,g);return y?y.height(l,g,_):_}let p=new Il({antialias:!(ir&&devicePixelRatio>=2),alpha:!0,powerPreference:"high-performance"});document.documentElement.classList.toggle("lite",!Ur[di].blur);let x=()=>Math.min(devicePixelRatio,vr?.8:Ur[di].dpr),R=new iu(x()),M=!1,A=0,C=()=>R.pixelRatio(M),T=()=>Ur[di].shadows&&!Bn&&!ir;function I(l=!1,g=performance.now()){M=l;let _=C();Math.abs(p.getPixelRatio()-_)<.01||(p.setPixelRatio(_),A=g)}p.setPixelRatio(C()),p.outputColorSpace=On,p.toneMapping=bd,p.toneMappingExposure=1,p.shadowMap.enabled=T(),p.shadowMap.type=vd,qt("#stage").appendChild(p.domElement),p.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),l1("\u8BBE\u5907\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\uFF0C\u4E09\u7EF4\u753B\u9762\u5DF2\u505C\u6B62\u3002\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u70B9\u201C\u91CD\u65B0\u52A0\u8F7D\u201D\u3002")});let Y=new Jh;Y.domElement.className="labels",qt("#stage").appendChild(Y.domElement);let P=new Tn;P.matrixWorldAutoUpdate=!1;let E=[],ot=!0,vt=0,Ft=0,$=!0,ht=[],tt=0,at=new xh;at.fog=new gh("#f4dcc0",2e-4);let At=()=>{at.fog.density=.13/li(Gt.position.distanceTo(ge.target),600,2e4)},xt=new Tn,Nt=new Tn,re=new Tn,ce=new Tn,wt=new Tn;at.add(xt),xt.add(Nt,re,ce,wt);let Gt=new Gi(43,1,.7,32e3),ge=bg(Gt,qt("#stage"),q1);ge.enableDamping=!0,ge.dampingFactor=.075,at.add(new Oh("#fff6e8","#7a8a70",1.1));let Re=new Fh("#fff0d6",2.6);Re.position.set(-2600,1900,-1500),Re.castShadow=T(),Re.shadow.mapSize.set(4096,4096),Object.assign(Re.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:10,far:6500}),Re.shadow.bias=-1e-4,Re.shadow.normalBias=.7,at.add(Re,Re.target);let Pe=l=>new fn(l),Xe=["roughness","metalness","roughnessMap","metalnessMap","envMapIntensity"],Je=l=>{let g={...l};for(let _ of Xe)delete g[_];return g},Ie=(()=>{let l=new _h(new Uint8Array([168,168,168,255,214,214,214,255,255,255,255,255]),3,1);return l.minFilter=l.magFilter=Ai,l.needsUpdate=!0,l})();function Be(l={}){let g=new Dh({...Je(l),gradientMap:Ie});return g.userData.params=l,g}let nt=["side","transparent","opacity","depthWrite","depthTest","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","vertexColors","map","emissiveMap","emissiveIntensity","fog","toneMapped","flatShading","name"];function Se(l,g){if(l.isMeshToonMaterial||!l.userData.params||l.isMeshStandardMaterial===g)return l;if(l.userData.twin)return l.userData.twin;let _=g?new Ih(l.userData.params):new Uh(Je(l.userData.params));for(let b of nt)b in l&&b in _&&(_[b]=l[b]);return _.color?.copy(l.color),_.emissive?.copy(l.emissive),_.onBeforeCompile=l.onBeforeCompile,_.userData.params=l.userData.params,_.userData.twin=l,l.userData.twin=_,_}let ut=(l,g={})=>Be({color:l,roughness:.9,metalness:0,...g}),_e={},Kt=null;function ke(l){return _e[l]??=l?{leaf:qa(),pine:new oo(1,1,6),trunk:new Wi(.18,.3,1,4,1,!0),bamboo:qa(),lantern:new Xi(.24,10,8)}:{leaf:qa(),pine:new oo(1,1,6,1,!0),trunk:new Wi(.18,.3,1,3,1,!0),bamboo:qa(),lantern:qa().scale(.24,.24,.24)}}let be=ut("#b9b7a4"),O=ut("#594937"),D=ut("#e0a83a",{roughness:.67}),Mt=ut("#c0452f"),xe=ut("#77889a"),pe=ut("#466266",{roughness:.3,metalness:.15}),fe=new Mi(1,1,1),We=new Wi(1,1,1,8);function Jt(l,g,_,b,w,L,N,X){let H=new Ze(fe,X);return H.position.set(g,_+L/2,b),H.scale.set(w,L,N),H.castShadow=!0,H.receiveShadow=!0,l.add(H),H}function we(l,g,_,b,w,L,N){let X=new Ze(We,N);return X.position.set(g,_+L/2,b),X.scale.set(w,L,w),X.castShadow=!0,l.add(X),X}let Qe=new Map;function rn(l,g,_="#777865"){let b=Qe.get(l);b||(b={p:[],c:[]},Qe.set(l,b));let w=Pe(_);for(let L=1;L<g.length;L++)b.p.push(...g[L-1],...g[L]),b.c.push(w.r,w.g,w.b,w.r,w.g,w.b)}let me=new Map,yn=l=>{if(typeof l!="string")return Pe(l);let g=me.get(l);return g||me.set(l,g=Pe(l)),g};class W{constructor(){this.p=[],this.c=[],this.uv=[],this.ids=[]}tri(g,_,b,w="#ffffff",L=null,N=-1){this.p.push(g[0],g[1],g[2],_[0],_[1],_[2],b[0],b[1],b[2]);let X=yn(w),H=X.r,U=X.g,J=X.b;this.c.push(H,U,J,H,U,J,H,U,J),L?this.uv.push(L[0][0],L[0][1],L[1][0],L[1][1],L[2][0],L[2][1]):this.uv.push(g[0]/8,g[2]/8,_[0]/8,_[2]/8,b[0]/8,b[2]/8),this.ids.push(N)}quad(g,_,b,w,L,N=null,X=-1){this.tri(g,_,b,L,N?[N[0],N[1],N[2]]:null,X),this.tri(g,b,w,L,N?[N[0],N[2],N[3]]:null,X)}mesh(g,_){let b=new An;b.setAttribute("position",new Ke(this.p,3)),b.setAttribute("color",new Ke(this.c,3)),b.setAttribute("uv",new Ke(this.uv,2)),b.computeVertexNormals();let w=new Ze(b,g);return w.castShadow=!0,w.receiveShadow=!0,w.userData.triangleIds=this.ids,_.add(w),w}}let le=l=>l*l*(3-2*l),Me=(()=>{let l=Ii(4711),g=256,_=new Float32Array(g*g);for(let w=0;w<_.length;w++)_[w]=l();let b=(w,L)=>{let N=Math.floor(w),X=Math.floor(L),H=w-N,U=L-X,J=le,q=(k,K)=>_[(K&255)*g+(k&255)];return(q(N,X)*(1-J(H))+q(N+1,X)*J(H))*(1-J(U))+(q(N,X+1)*(1-J(H))+q(N+1,X+1)*J(H))*J(U)};return(w,L)=>.55*b(w/400+31,L/400+17)+.3*b(w/160+5,L/160+93)+.15*b(w/60+71,L/60+3)})(),it=(l,g,_)=>_<100||_>1310?0:li((Me(l,g)-.42)/.2,0,1),pt=ir?1024:2048,Qt=document.createElement("canvas");Qt.width=Qt.height=pt;let ee=Qt.getContext("2d"),ne=(l,g)=>[(l+e/2)/e*pt,(g+n/2)/n*pt],ft=document.createElement("canvas");ft.width=ft.height=1024;let V=ft.getContext("2d"),Ot=(l,g)=>[(l+e/2)/e*1024,(g+n/2)/n*1024];function Xt(l,g,_,b=!1){l.beginPath(),g.forEach((w,L)=>{let N=_(...w);L?l.lineTo(...N):l.moveTo(...N)}),b&&l.closePath()}let oe=ee.createImageData(pt,pt),he=Ii(23),De=new G,te=new G(-.72,.53,-.42).normalize();for(let l=0;l<pt;l++)for(let g=0;g<pt;g++){let _=(g/pt-.5)*e,b=(l/pt-.5)*n,w=v(_,b),L=v(_+30,b),N=v(_-30,b),X=v(_,b+30),H=v(_,b-30),U=(L-N)/60,J=(X-H)/60,q=li(-(L+N+X+H-4*w)/900*14,-.22,.22);De.set(-U,1,-J).normalize();let k=f(w),K=1/Math.sqrt(1+(U*U+J*J)/(c*c)),Q=li((1-K-.27)*2.8,0,.67)*(k>720?1:.35),ct=(he()-.5)*10,gt=Math.sin(_*.008)*Math.cos(b*.007)*4,Bt=li((k-430)/760,0,1),mt=Bt+(Math.floor(Bt*5)+le(Math.min(1,Math.max(0,(Bt*5%1-.35)/.3)))-Bt*5)/5*.6,Yt=li(1-mt*2,0,1),$t=li(mt*2-1,0,1),Tt=Math.max(0,De.dot(te)),F=[0,1,2].map(st=>[136,184,96][st]*Yt+[86,146,74][st]*(1-Yt-$t)+[108,146,92][st]*$t+gt),lt=(.55+.55*Tt)*(1+q),bt=(l*pt+g)*4;{let st=it(_,b,k)*(1-Q*1.4),_t=.82+.3*Me(_*7.3,b*7.3);if(st>0)for(let dt=0;dt<3;dt++)F[dt]+=([44,104,62][dt]*_t-F[dt])*le(Math.min(1,st))*.78}for(let st=0;st<3;st++)oe.data[bt+st]=(F[st]*(1-Q)+[200,190,164][st]*Q)*lt+[6,4,-6][st]*Tt+[-6,-2,8][st]*(1-Tt)+ct;oe.data[bt+3]=255}ee.putImageData(oe,0,0);for(let l of t.areas)["residential","religious","parking","water","grass","meadow","plaza","site"].includes(l.kind)&&(Xt(ee,l.ring,ne,!0),ee.fillStyle={residential:"#b7b6a0",religious:"#bdb9a6",parking:"#92998f",water:"#4fa6d8",grass:"#849268",meadow:"#899767",plaza:"#b9b4a1",site:"#a9a89c"}[l.kind],ee.fill(),["residential","religious","parking","water","plaza","site"].includes(l.kind)&&(Xt(V,l.ring,Ot,!0),V.fill()));ee.lineJoin="round";for(let l of t.buildings)l.style==="rural"||l.style==="tiantai"||(Xt(ee,l.ring,ne,!0),ee.strokeStyle="#a9a797",ee.lineWidth=Math.max(1.2,7/e*pt),ee.stroke());for(let l of t.buildings)Xt(ee,l.ring,ne,!0),ee.fillStyle="#bcbcaf",ee.fill(),Xt(V,l.ring,Ot,!0),V.fill(),V.lineWidth=3,V.stroke();for(let l of t.roads)Xt(V,l.pts,Ot),V.lineWidth=Math.max(2,(l.width+7)/e*1024),V.stroke();for(let l of t.water)Xt(ee,l.pts,ne),ee.strokeStyle="#4a9fd0",ee.lineWidth=l.kind==="river"?3:1,ee.stroke(),Xt(V,l.pts,Ot),V.lineWidth=5,V.stroke();let Ue=V.getImageData(0,0,1024,1024).data,He=(l,g)=>{let[_,b]=Ot(l,g).map(Math.floor);return _<0||b<0||_>=1024||b>=1024||Ue[(b*1024+_)*4+3]>0},Ne=ir?2048:4096,on=document.createElement("canvas");on.width=on.height=Ne;let un=on.getContext("2d"),gn=new ns(on);gn.flipY=!1,gn.generateMipmaps=!1,gn.minFilter=gn.magFilter=ps;let Pn=new ns(Qt);Pn.colorSpace=On,Pn.anisotropy=p.capabilities.getMaxAnisotropy();let Rn=new es(e,n,s-1,s-1).rotateX(-Math.PI/2);for(let l=0;l<o.length;l++)Rn.attributes.position.setY(l,o[l]);Rn.computeVertexNormals();let zn=new Ze(Rn,ut("#ffffff",{map:Pn}));zn.receiveShadow=!0,xt.add(zn),y&&xt.add(Jg(y,Vd,e,n,ut("#ffffff",{map:Pn})));let ci={o:new Fn(0,0,1,0),s:new Fn(1,0,1,0)},zs=y?{o:new Fn(...y.origin,y.fz,-y.fx),s:new Fn(-18,18,-14,14)}:{o:new Fn(0,0,1,0),s:new Fn(1,0,1,0)},hs=(l,g)=>{let _=ci.o,b=ci.s,w=l-_.x,L=g-_.y,N=w*_.z+L*_.w,X=w*_.w-L*_.z;return N>b.x-3&&N<b.y+3&&X>b.z-3&&X<b.w+3};{let l=document.createElement("canvas");l.width=l.height=256;let g=l.getContext("2d"),_=g.createImageData(256,256),b=Ii(7),w=(U,J)=>{let q=new Float32Array((U+1)*(U+1)),k=Ii(J);for(let K=0;K<q.length;K++)q[K]=k();return(K,Q)=>{let ct=K*U,gt=Q*U,Bt=Math.floor(ct),mt=Math.floor(gt),Yt=ct-Bt,$t=gt-mt,Tt=lt=>lt*lt*(3-2*lt),F=(lt,bt)=>q[bt%U*(U+1)+lt%U];return(F(Bt,mt)*(1-Tt(Yt))+F(Bt+1,mt)*Tt(Yt))*(1-Tt($t))+(F(Bt,mt+1)*(1-Tt(Yt))+F(Bt+1,mt+1)*Tt(Yt))*Tt($t)}},L=w(64,11),N=w(16,12),X=w(8,13);for(let U=0;U<256;U++)for(let J=0;J<256;J++){let q=J/256,k=U/256,K=(U*256+J)*4,Q=.55*L(q,k)+.45*b();_.data[K]=Q*255,_.data[K+1]=(.6*N(q,k)+.4*X(q,k))*255,_.data[K+2]=128,_.data[K+3]=255}g.putImageData(_,0,0);let H=new ns(l);H.wrapS=H.wrapT=so,H.anisotropy=8,zn.material.onBeforeCompile=U=>{U.uniforms.detailMap={value:H},U.uniforms.roadMask={value:gn},U.uniforms.terrainWD={value:new de(e,n)},U.uniforms.cutO={value:ci.o},U.uniforms.cutS={value:ci.s},U.uniforms.checkpointO={value:zs.o},U.uniforms.checkpointS={value:zs.s},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vDetailPos=(modelMatrix*vec4(transformed,1.0)).xyz;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;uniform sampler2D detailMap;uniform vec4 cutO;uniform vec4 cutS;uniform sampler2D roadMask;uniform vec2 terrainWD;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(texture2D(roadMask,vDetailPos.xz/terrainWD+.5).r>.5)discard;
{vec2 dq=vDetailPos.xz-cutO.xy;float cu=dot(dq,cutO.zw),cv=dot(dq,vec2(cutO.w,-cutO.z));if(cu>cutS.x&&cu<cutS.y&&cv>cutS.z&&cv<cutS.w)discard;}`).replace("#include <map_fragment>",`#include <map_fragment>
{float near=smoothstep(1600.0,150.0,length(vDetailPos-cameraPosition));float fine=texture2D(detailMap,vDetailPos.xz/7.0).r;float mid=texture2D(detailMap,vDetailPos.xz/61.0).g;diffuseColor.rgb*=mix(1.0,0.74+0.38*fine+0.22*(mid-0.5),near);}`);let J=U.fragmentShader;U.fragmentShader=J.replace("uniform vec4 cutS;","uniform vec4 cutS;uniform vec4 checkpointO;uniform vec4 checkpointS;").replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{vec2 dq=vDetailPos.xz-checkpointO.xy;float cu=dot(dq,checkpointO.zw),cv=dot(dq,vec2(-checkpointO.w,checkpointO.z));if(cu>checkpointS.x&&cu<checkpointS.y&&cv>checkpointS.z&&cv<checkpointS.w)discard;}`)},zn.material.needsUpdate=!0}let Ln=new W,_n=[];for(let l=0;l<s;l++)_n.push([l,0]);for(let l=1;l<s;l++)_n.push([s-1,l]);for(let l=s-2;l>=0;l--)_n.push([l,s-1]);for(let l=s-2;l>=0;l--)_n.push([0,l]);for(let l=1;l<_n.length;l++){let[g,_]=_n[l-1],[b,w]=_n[l],L=-e/2+g*e/(s-1),N=-n/2+_*n/(s-1),X=-e/2+b*e/(s-1),H=-n/2+w*n/(s-1);Ln.quad([L,o[_*s+g],N],[X,o[w*s+b],H],[X,u-90,H],[L,u-90,N],"#8f8974")}{let l=Ln.mesh(ut("#ffffff",{vertexColors:!0,side:mn}),xt),g=l.geometry.attributes.position,_=l.geometry.attributes.color,b=Pe("#6c6f5c"),w=Pe("#f3d6b2"),L=new fn;for(let N=0;N<g.count;N++)L.copy(b).lerp(w,g.getY(N)<u-80?1:0),_.setXYZ(N,L.r,L.g,L.b);l.castShadow=l.receiveShadow=!1}qt("#load-text").textContent="\u6309\u771F\u5B9E\u8F6E\u5ED3\u91CD\u5EFA\u5C4B\u9876\u3001\u7A97\u6237\u548C\u6CBF\u8857\u7ACB\u9762",await new Promise(requestAnimationFrame);function ks(l){let g=document.createElement("canvas");g.width=g.height=256;let _=g.getContext("2d");_.fillStyle=l==="roof"?"#e4e2da":"#e6e3d9",_.fillRect(0,0,256,256);let b=Ii(l==="roof"?44:98);for(let L=0;L<3500;L++)_.fillStyle=`rgba(${b()>.5?"255,255,255":"50,55,44"},${b()*.07})`,_.fillRect(b()*256,b()*256,1+b()*3,1+b()*2);if(l==="roof"){for(let L=0;L<256;L+=12)_.fillStyle="#e3dfd540",_.fillRect(L,0,3,256),_.fillStyle="#222c2c2c",_.fillRect(L+8,0,2,256);for(let L=0;L<256;L+=20)_.fillStyle="#23333122",_.fillRect(0,L,256,1)}let w=new ns(g);return w.wrapS=w.wrapT=so,w.colorSpace=On,w.anisotropy=8,w}let z={"#6A6F72":"#7b8da2","#8A4B35":"#a9483a","#B4623F":"#c9603d","#D9A93A":"#f6c02c","#7A2E26":"#b63a2a","#8C6A3E":"#b98a45","#3D4141":"#6f7f92","#C0582E":"#dc6435"},yt={"#F0EEE8":"#fbf4e6","#D8D6CF":"#e6dece","#EAEAE6":"#f5efe2","#D8A035":"#f2b33a","#E4D9C4":"#f3e3c0"},It=ks("roof"),kt=ks("wall"),Dt=new W,Le=new W,$e=new W,en=new W,an=new W,dn=[],ln=[],hn=[],Vn=[],wi="overture-6eed6b02-0a6b-40b7-9326-5247a9383063",Zn=new Set([609757872,609561169,t.buildings.find(l=>l.id===wi)?.osmId,609909704,609909706]);for(let l of t.areas)for(let g of l.frame?.replaces||[])Zn.add(t.buildings.find(_=>_.id===g)?.osmId);let Hs=["#D9A93A","#7A2E26","#C0582E"],Jn=t.buildings.filter(l=>l.style==="temple"&&l.area>=240&&(Hs.includes(l.roofColor)||l.osmId===609990009));for(let l of Jn)Zn.add(l.osmId);let pn=am,Nr=new Set(Object.values(pn));for(let l of Nr)Zn.add(l);let kn=[],Vs=[],Or=(l,g)=>{let _=new fn(l);return _.offsetHSL(0,0,g),"#"+_.getHexString()};for(let l=0;l<t.buildings.length;l++){let ae=function(Lt){let Wt=-(Lt[0]-$t)*Yt+(Lt[1]-Tt)*mt;return b+lt*li(1-Math.abs(Wt)/F,0,1)},g=t.buildings[l];if(Zn.has(g.osmId))continue;let _=g.ring,b=g.base+g.wallHeight,w=Ii(g.osmId),L=w(),N=g.style==="temple",X=yt[g.wallColor]||g.wallColor||(g.precinct==="\u767E\u5C81\u5BAB"?"#e8dfc2":g.kind==="temple"?g.roofColor==="gold"?"#cdb787":"#e6dbc1":"#ebe6d9"),H=z[g.roofColor]||(g.roofColor?.startsWith("#")?g.roofColor:g.roofColor==="gold"?"#c1a14e":"#5b6062"),U=Or(H,(L-.5)*.06),J=g.levels||2,q=(g.wallHeight-.35)/J,k=!!g.lattice,K=(g.eave??.5)*1.6,Q=k?"#2f2721":"#56676a",ct=k?"#3a3029":"#687675",gt=0;_.forEach((Lt,Wt)=>{let ye=_[(Wt+1)%_.length];gt+=Lt[0]*ye[1]-ye[0]*Lt[1]});let Bt=new Set(g.partyEdges||[]);for(let Lt=0;Lt<_.length;Lt++){let nn=function(Hn,Xn,wn,_s,is,Kn,na=.035,ll=null,fc=!1){let ia=Wt[0]+ue*Xn+et*na,Oi=Wt[1]+ie*Xn+Ht*na,ji=_s/2,ss=fc?Oe:ue,Mr=fc?je:ie;Hn.quad([ia-ss*ji,wn,Oi-Mr*ji],[ia+ss*ji,wn,Oi+Mr*ji],[ia+ss*ji,wn+is,Oi+Mr*ji],[ia-ss*ji,wn+is,Oi-Mr*ji],Kn,ll)},Wt=_[Lt],ye=_[(Lt+1)%_.length],ve=Math.hypot(ye[0]-Wt[0],ye[1]-Wt[1]);if(ve<.1)continue;let j=Math.min(g.base,v(...Wt)-.12),Rt=Math.min(g.base,v(...ye)-.12),Ct=N?g.base+.5:Math.min(g.base+.5,j+1.2),zt=N?g.base+.5:Math.min(g.base+.5,Rt+1.2);if(Dt.quad([Wt[0],Ct,Wt[1]],[ye[0],zt,ye[1]],[ye[0],b,ye[1]],[Wt[0],b,Wt[1]],X,[[0,Ct/8],[ve/8,zt/8],[ve/8,b/8],[0,b/8]],l),(Ct-j>.25||zt-Rt>.25)&&$e.quad([Wt[0],j,Wt[1]],[ye[0],Rt,ye[1]],[ye[0],zt,ye[1]],[Wt[0],Ct,Wt[1]],"#9c9a93",null,l),Bt.has(Lt))continue;let et=(gt>0?1:-1)*(ye[1]-Wt[1])/ve,Ht=(gt>0?-1:1)*(ye[0]-Wt[0])/ve,ue=(ye[0]-Wt[0])/ve,ie=(ye[1]-Wt[1])/ve,Oe=Ht,je=-et,hr=Lt===g.front&&g.frontDist!=null&&g.frontDist<14,Ps=g.shopfront&&hr&&ve>2.4;if(ve>2.4){let Hn=Math.max(1,Math.floor(ve/(N?3.1:3.3))),Xn=N?0:-Math.floor((g.base+.35-Math.min(Ct,zt))/q);for(let wn=Xn;wn<J;wn++)if(!(wn===0&&Ps))for(let _s=0;_s<Hn;_s++){if(Lt!==g.front||wn!==J-1||_s%2)continue;let is=(_s+.5)*ve/Hn,Kn=g.base+.35+wn*q+(wn===0?.95:.8),na=Math.min(1.75,q*.54),ll=N?1.3:k?1.1:1.4;wn<0&&Kn<Ct+(zt-Ct)*is/ve+.35||nn(en,is,Kn,ll,na,(_s+wn)%3?Q:ct,.055)}if(Lt===g.front&&!Ps&&!N&&ve>3&&(nn(en,ve/2,g.base+.33,1.3,2.35,"#3a342d",.07),g.lanterns))for(let wn of[-1.15,1.15])kn.push([Wt[0]+ue*(ve/2+wn)+et*.45,g.base+2.45,Wt[1]+ie*(ve/2+wn)+Ht*.45])}if(Ps){let Hn=Math.max(1,Math.floor(ve/3.2)),Xn=ve/Hn;for(let wn=0;wn<Hn;wn++){let _s=(wn+.5)*Xn;nn(en,_s,g.base+.42,Xn-.42,2.3,wn%2?"#2b2622":"#322b25",.06),g.lanterns&&wn<4&&kn.push([Wt[0]+ue*(_s-Xn/2+.3)+et*.62,g.base+2.55,Wt[1]+ie*(_s-Xn/2+.3)+Ht*.62])}nn(an,ve/2,g.base+2.78,ve-.1,.42,g.style==="oldStreet"?"#7b2d22":"#6d5a45",.07)}}let[mt,Yt]=g.axis,[$t,Tt]=g.rectCenter,F=Math.max(.8,g.depth/2),lt=g.roofRise;if([541482372,538484526,538484527,538484528,609990014,609990009].includes(g.osmId))continue;let st=(Lt,Wt)=>[Lt/6,Wt/6],_t=g.area/Math.max(1,g.width*g.depth),dt=g.partyGable?.12:K,rt=g.partyEave?Math.min(K,.15):K;if(g.hip&&_t>.82){let Lt=g.width/2+dt,Wt=g.depth/2+rt,ye=b-lt*rt/F,ve=Math.max(0,g.width/2-g.depth/2),j=(ie,Oe,je)=>[$t+mt*ie-Yt*Oe,je,Tt+Yt*ie+mt*Oe],Rt=j(-Lt,-Wt,ye),Ct=j(Lt,-Wt,ye),zt=j(Lt,Wt,ye),et=j(-Lt,Wt,ye),Ht=j(-ve,0,b+lt),ue=j(ve,0,b+lt);Le.quad(Rt,Ct,ue,Ht,U,[st(-Lt,-Wt),st(Lt,-Wt),st(ve,0),st(-ve,0)],l),Le.quad(zt,et,Ht,ue,U,[st(Lt,Wt),st(-Lt,Wt),st(-ve,0),st(ve,0)],l),Le.tri(Ct,zt,ue,Or(H,-.03),[st(Lt,-Wt),st(Lt,Wt),st(ve,0)],l),Le.tri(et,Rt,Ht,Or(H,-.03),[st(-Lt,Wt),st(-Lt,-Wt),st(-ve,0)],l);for(let[ie,Oe]of[[Rt,Ct],[Ct,zt],[zt,et],[et,Rt],[Ht,ue],[Rt,Ht],[Ct,ue],[zt,ue],[et,Ht]])dn.push(...ie,...Oe);continue}let Pt=g.horseHead?1:1+2*dt/Math.max(2,g.width),Ce=1+2*rt/Math.max(2,g.depth),Ut=Lt=>{let Wt=(Lt[0]-$t)*mt+(Lt[1]-Tt)*Yt,ye=-(Lt[0]-$t)*Yt+(Lt[1]-Tt)*mt,ve=Wt*Pt,j=ye*Ce;return[$t+mt*ve-Yt*j,b+lt*(1-Math.abs(j)/F),Tt+Yt*ve+mt*j,ve,j]};for(let Lt=0;Lt<_.length;Lt++){let Wt=_[Lt],ye=_[(Lt+1)%_.length],ve=-(Wt[0]-$t)*Yt+(Wt[1]-Tt)*mt,j=-(ye[0]-$t)*Yt+(ye[1]-Tt)*mt,Rt=Math.hypot(ye[0]-Wt[0],ye[1]-Wt[1]),Ct=ve*j<0;if(Ct&&g.horseHead&&Rt>4){let et=Rt>9?5:3,Ht=et===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let ue=0;ue<et;ue++){let ie=ue/et,Oe=(ue+1)/et,je=[Wt[0]+(ye[0]-Wt[0])*ie,Wt[1]+(ye[1]-Wt[1])*ie],nn=[Wt[0]+(ye[0]-Wt[0])*Oe,Wt[1]+(ye[1]-Wt[1])*Oe],hr=b+(lt+.95)*Ht[ue]+.25,Ps=Math.max(ae(je),ae(nn))+.45,Hn=Math.max(hr,Ps);Dt.quad([je[0],b,je[1]],[nn[0],b,nn[1]],[nn[0],Hn,nn[1]],[je[0],Hn,je[1]],X,null,l);let Xn=-(ye[1]-Wt[1])/Rt*.3,wn=(ye[0]-Wt[0])/Rt*.3;an.quad([je[0]-Xn,Hn-.04,je[1]-wn],[nn[0]-Xn,Hn-.04,nn[1]-wn],[nn[0],Hn+.2,nn[1]],[je[0],Hn+.2,je[1]],"#3e4144"),an.quad([je[0],Hn+.2,je[1]],[nn[0],Hn+.2,nn[1]],[nn[0]+Xn,Hn-.04,nn[1]+wn],[je[0]+Xn,Hn-.04,je[1]+wn],"#3e4144")}continue}let zt=[Wt];if(Ct){let et=ve/(ve-j);zt.push([Wt[0]+(ye[0]-Wt[0])*et,Wt[1]+(ye[1]-Wt[1])*et])}zt.push(ye);for(let et=1;et<zt.length;et++){let Ht=zt[et-1],ue=zt[et];Dt.quad([Ht[0],b,Ht[1]],[ue[0],b,ue[1]],[ue[0],ae(ue),ue[1]],[Ht[0],ae(Ht),Ht[1]],X,null,l)}}for(let Lt of g.roofTriangles){let Wt=Lt.map(Ut);Le.tri(...Wt.map(ye=>ye.slice(0,3)),U,Wt.map(ye=>st(ye[3],ye[4])),l)}for(let Lt=0;Lt<_.length;Lt++){let Wt=Ut(_[Lt]),ye=Ut(_[(Lt+1)%_.length]);dn.push(Wt[0],Wt[1]+.06,Wt[2],ye[0],ye[1]+.06,ye[2])}}let ho=Dt.mesh(ut("#ffffff",{vertexColors:!0,map:kt,side:mn}),Nt),Xa=Le.mesh(ut("#ffffff",{vertexColors:!0,map:It,side:mn}),Nt);if(hn.push($e.mesh(ut("#ffffff",{vertexColors:!0,side:mn}),Nt)),Vn.push(en.mesh(ut("#ffffff",{vertexColors:!0,roughness:.4,metalness:.05,side:mn}),Nt)),an.mesh(ut("#ffffff",{vertexColors:!0,side:mn}),Nt),hn.push(ho,Xa),kn.length){let l=Kt=new Ir(ke(Ur[di].hiShapes).lantern,Be({color:"#c8261c",emissive:"#8a1208",emissiveIntensity:.55,roughness:.5}),kn.length),g=new xi;kn.forEach((_,b)=>{g.position.set(..._),g.scale.set(1,1.25,1),g.updateMatrix(),l.setMatrixAt(b,g.matrix)}),Nt.add(l),Vn.push(l)}if(Vs.length){let l=new Ir(new Mi(.8,.55,.3),ut("#d8d8d2",{roughness:.6}),Vs.length),g=new xi;Vs.forEach((_,b)=>{g.position.set(_[0],_[1],_[2]),g.rotation.set(0,_[3],0),g.updateMatrix(),l.setMatrixAt(b,g.matrix)}),Nt.add(l)}let Ti=new An;Ti.setAttribute("position",new Ke(dn,3)),Nt.add(new Do(Ti,new ro({color:"#2b2420",transparent:!0,opacity:.9})));function Di(l,g,_,b,w,L,N,X=xe,{hip:H=!1,upturn:U=!1}={}){let J=new W,q=w/2,k=L/2,K=H?Math.max(1,q-k*.8):q,Q=[g-q,_+(U?.6:0),b-k],ct=[g+q,_+(U?.6:0),b-k],gt=[g+q,_+(U?.6:0),b+k],Bt=[g-q,_+(U?.6:0),b+k],mt=[g-K,_+N,b],Yt=[g+K,_+N,b];J.quad(Q,ct,Yt,mt,"#ffffff"),J.quad(Bt,mt,Yt,gt,"#ffffff"),J.tri(Q,mt,Bt,"#ffffff"),J.tri(ct,gt,Yt,"#ffffff");let $t=X.clone();if($t.map=It,$t.side=mn,J.mesh($t,l),rn(l,[mt,Yt],X===D?"#ba9144":"#5b6459"),U)for(let[Tt,F,lt,bt]of[[g-q,b-k,-1,-1],[g+q,b-k,1,-1],[g-q,b+k,-1,1],[g+q,b+k,1,1]])rn(l,[[Tt-lt*3,_+.03,F-bt*1.8],[Tt,_+.6,F],[Tt+lt*.65,_+1.05,F+bt*.5]],"#71694c")}function us(l,g,_){let b=new Tn;return b.position.set(l,v(l,g),g),b.userData.landmark=_,b.userData.placeId=pl(_),Nt.add(b),ln.push(b),b}function Ui(l,g,_,b){let w=Math.atan2(_,b),L=Math.cos(w),N=Math.sin(w);return{rot:w,wp:(X,H)=>[l+X*L+H*N,g-X*N+H*L]}}function xn(l,g,_,b,w,L,N,X){let H=(k,K,Q)=>[[0,0],[k/8,0],[k/8,Q/8],[0,Q/8]],U=w-b,J=_-g,q=N-L;l.quad([g,b,N],[_,b,N],[_,w,N],[g,w,N],X,H(J,0,U)),l.quad([_,b,L],[g,b,L],[g,w,L],[_,w,L],X,H(J,0,U)),l.quad([_,b,N],[_,b,L],[_,w,L],[_,w,N],X,H(q,0,U)),l.quad([g,b,L],[g,b,N],[g,w,N],[g,w,L],X,H(q,0,U)),l.quad([g,w,N],[_,w,N],[_,w,L],[g,w,L],X,[[g/8,N/8],[_/8,N/8],[_/8,L/8],[g/8,L/8]])}let Gs=new Map;{let l=t.buildings.find(g=>g.name==="\u5316\u57CE\u5BFA");if(l){let[g,_]=l.rectCenter,{rot:b,wp:w}=Ui(g,_,-l.axis[0],-l.axis[1]),L=l.depth/2,N=l.width/2,X=l.width/58.75,H=us(g,_,"\u5316\u57CE\u5BFA");H.rotation.y=b;let U=H.position.y,J=yt[l.wallColor]||l.wallColor||"#fbf4e6",q=z[l.roofColor]||l.roofColor||"#7b8da2",k="#3e4144",K="#4a4f50",Q=new W,ct=new W,gt=new W,Bt=(bt,st,_t)=>{let dt=_t===Math.max?-1e9:1e9;for(let rt=0;rt<=4;rt++)for(let Pt=-2;Pt<=2;Pt++)dt=_t(dt,v(...w(Pt*L/2,bt+(st-bt)*rt/4)));return dt-U},mt=[{name:"\u7075\u5B98\u6BBF",hall:8,court:3.75,doc:3.7,h:6,rise:2.4,wing:2.6},{name:"\u5929\u738B\u6BBF",hall:9.5,court:4.5,doc:5.2,h:6.4,rise:2.85,wing:2.6},{name:"\u5927\u96C4\u5B9D\u6BBF",hall:11.5,court:7.5,doc:6.4,h:8,rise:3.45,wing:3},{name:"\u85CF\u7ECF\u697C",hall:14,court:0,doc:9.1,h:10.5,rise:4.2}],Yt=v(...w(0,N+6))-U,$t=N,Tt=-1e9;for(let bt of mt){bt.front=$t,bt.hallBack=$t-bt.hall*X,bt.back=bt.hallBack-bt.court*X,$t=bt.back,bt.y=Math.max(Yt+bt.doc,Bt(bt.back,bt.front,Math.max)+.3,Tt),Tt=bt.y;let st=Bt(bt.back,bt.front,Math.min)-1.2;xn(gt,-L,L,st,bt.y,bt.back,bt.front,"#b9b7a4")}let F=.8;for(let[bt,st]of mt.entries()){let _t=st.hallBack,dt=st.front,rt=(_t+dt)/2,Pt=(dt-_t)/2,Ce=st.y+st.h,Ut=Ce+st.rise,ae=Ce-st.rise*F/Pt,Lt=Math.hypot(Pt+F,Ut-ae);xn(Q,-L,L,st.y,Ce,_t,dt,J);for(let j of[-1,1])Q.tri([j*L,Ce,_t],[j*L,Ce,dt],[j*L,Ut,rt],J,[[0,0],[Pt/4,0],[Pt/8,st.rise/8]]);ct.quad([-L,ae,dt+F],[L,ae,dt+F],[L,Ut,rt],[-L,Ut,rt],q,[[-L/6,0],[L/6,0],[L/6,Lt/6],[-L/6,Lt/6]]),ct.quad([L,ae,_t-F],[-L,ae,_t-F],[-L,Ut,rt],[L,Ut,rt],q,[[L/6,0],[-L/6,0],[-L/6,Lt/6],[L/6,Lt/6]]),xn(gt,-L,L,Ut-.12,Ut+.32,rt-.22,rt+.22,K);let Wt=st.hall>9?5:3,ye=Wt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let j of[-1,1])for(let Rt=0;Rt<Wt;Rt++){let Ct=_t+(dt-_t)*Rt/Wt,zt=_t+(dt-_t)*(Rt+1)/Wt,et=Ce+(st.rise+.95)*ye[Rt]+.3,Ht=j*L-j*.36,ue=j*L+j*.06,ie=j*L-j*.48,Oe=j*L+j*.18;xn(Q,Math.min(Ht,ue),Math.max(Ht,ue),Ce,et,Ct,zt,J),xn(gt,Math.min(ie,Oe),Math.max(ie,Oe),et,et+.2,Ct-.06,zt+.06,k)}let ve=dt+.06;if(bt===0){for(let j of[-L*.46,0,L*.46]){let Rt=j?2.6:3.3,Ct=j?3.7:4.5,zt=new Dr;zt.moveTo(-Rt/2,0),zt.lineTo(Rt/2,0),zt.lineTo(Rt/2,Ct-Rt/2),zt.absarc(0,Ct-Rt/2,Rt/2,0,Math.PI,!1),zt.lineTo(-Rt/2,0);let et=new Ze(new zl(zt,14),O);et.position.set(j,st.y+.02,ve),H.add(et)}xn(gt,-2.2,2.2,st.y+4.9,st.y+5.7,ve,ve+.12,"#2b2622");for(let j of[-L*.7,-L*.23,L*.23,L*.7]){let Rt=new Ze(new Xi(.42,10,7),Mt);Rt.position.set(j,Ce-.75,dt+.55),Rt.scale.y=1.22,H.add(Rt)}}else if(bt===1){xn(gt,-1.8,1.8,st.y,st.y+3.4,ve-.02,ve+.06,"#3a2a1f");for(let j of[-1,1])xn(gt,j*5.2-1.1,j*5.2+1.1,st.y+1.4,st.y+3.2,ve-.02,ve+.05,"#3a3029")}else if(bt===2){for(let Rt=0;Rt<=5;Rt++){let Ct=-L+1.2+Rt*(2*L-2.4)/5;we(H,Ct,st.y,dt+.42,.2,st.h-.1,Mt)}for(let Rt=0;Rt<5;Rt++){let Ct=-L+1.2+(Rt+.5)*(2*L-2.4)/5,zt=(2*L-2.4)/5-.5;xn(gt,Ct-zt/2,Ct+zt/2,st.y+.2,st.y+st.h*.72,ve-.02,ve+.05,"#8a3a2a");for(let et=1;et<4;et++)xn(gt,Ct-zt/2,Ct+zt/2,st.y+.2+et*st.h*.18-.04,st.y+.2+et*st.h*.18+.04,ve,ve+.08,"#4a2a20")}xn(gt,-2,2,Ce-1.3,Ce-.5,ve+.05,ve+.14,"#2b2622")}else{for(let j of[dt+.05,_t-.05])for(let Rt=0;Rt<3;Rt++)for(let Ct=0;Ct<5;Ct++){let zt=-L+(Ct+.5)*2*L/5,et=st.y+.9+Rt*3.3;xn(gt,zt-.85,zt+.85,et,et+1.7,j-.03,j+.03,"#3a2a1f"),xn(gt,zt-.04,zt+.04,et,et+1.7,j-.05,j+.05,"#5a4633")}for(let j=1;j<3;j++)xn(gt,-L,L,st.y+j*3.3+.2,st.y+j*3.3+.38,dt,dt+.45,"#5a4633")}if(st.court>0){let j=st.back,Rt=st.hallBack,Ct=st.wing;for(let ie of[-1,1]){let Oe=ie*L,je=ie*(L-Ct),nn=bt===2?3.2:3.6,hr=st.y+nn+1.1,Ps=st.y+nn-.1;xn(Q,Math.min(Oe,je),Math.max(Oe,je),st.y,st.y+nn,j+.02,Rt-.02,J),xn(Q,Math.min(Oe,Oe-ie*.3),Math.max(Oe,Oe-ie*.3),st.y+nn,hr,j+.02,Rt-.02,J),ct.quad([Oe,hr,j],[Oe,hr,Rt],[je-ie*.6,Ps,Rt],[je-ie*.6,Ps,j],q,[[j/6,0],[Rt/6,0],[Rt/6,(Ct+.6)/6],[j/6,(Ct+.6)/6]]);let Hn=je-ie*.05;if(bt===2)for(let Xn=0;Xn<4;Xn++){let wn=j+(Rt-j)*(Xn+.5)/4;xn(gt,Math.min(Hn,Hn-ie*.18),Math.max(Hn,Hn-ie*.18),st.y+.3,st.y+2.3,wn-.55,wn+.55,"#77736a")}else for(let Xn=0;Xn<2;Xn++){let wn=j+(Rt-j)*(Xn+.5)/2;xn(gt,Math.min(Hn,Hn-ie*.06),Math.max(Hn,Hn-ie*.06),st.y+1,st.y+2.6,wn-.7,wn+.7,"#3a3029")}}let zt=mt[bt+1],et=zt.y-st.y,Ht=Math.max(1,Math.ceil(et/.18)),ue=Math.min(.32,(Rt-j)*.7/Ht);for(let ie=0;ie<Ht;ie++)xn(gt,-3,3,st.y-.05,zt.y-ie*et/Ht,j+ie*ue,j+(ie+1)*ue,"#c2bfb0")}}{let bt=mt[0],st=v(...w(0,N+3))-U,_t=bt.y-st;if(_t>.25){let dt=Math.ceil(_t/.17),rt=.33;for(let Pt=0;Pt<dt;Pt++)xn(gt,-4.5,4.5,Math.min(st,Yt)-1,bt.y-(Pt+1)*_t/dt,N+Pt*rt,N+(Pt+1)*rt,"#c2bfb0");for(let Pt of[-1,1])xn(gt,Pt*5.4-.5,Pt*5.4+.5,st,st+.7,N+dt*rt-1.1,N+dt*rt-.1,"#9f9d92"),xn(gt,Pt*5.4-.35,Pt*5.4+.35,st+.7,st+1.8,N+dt*rt-.95,N+dt*rt-.25,"#9f9d92")}}Q.mesh(ut("#ffffff",{vertexColors:!0,map:kt,side:mn}),H),ct.mesh(ut("#ffffff",{vertexColors:!0,map:It,side:mn}),H),gt.mesh(ut("#ffffff",{vertexColors:!0,side:mn}),H),Gs.set("\u5316\u57CE\u5BFA",U+mt[2].y+mt[2].h+mt[2].rise);let lt=t.places.find(bt=>bt.n==="\u5316\u57CE\u5BFA");lt&&(lt.modelNote="\u6A21\u578B\u6309 OpenStreetMap \u5B9E\u6D4B\u5360\u5730\uFF08\u7EA6 59 \xD7 20 \u7C73\uFF0C\u8F74\u7EBF\u671D\u5411\u653E\u751F\u6C60\uFF09\u590D\u539F\u56DB\u8FDB\u9662\u843D\uFF1A\u7075\u5B98\u6BBF\u3001\u5929\u738B\u6BBF\u3001\u5927\u96C4\u5B9D\u6BBF\u3001\u85CF\u7ECF\u697C\uFF0C\u8FDB\u6DF1\u6309\u5B98\u65B9\u89C4\u5212\u6BD4\u4F8B\u7F29\u653E\uFF0C\u53F0\u57FA\u9010\u8FDB\u5347\u9AD8 3.7 / 1.5 / \u7EA6 1.2 / 2.7 \u7C73\uFF1B\u7B2C\u4E09\u3001\u56DB\u8FDB\u4E4B\u95F4\u4E3A\u7891\u5ECA\u9662\u3002\u5355\u4F53\u7ACB\u9762\u4E0E\u7EC6\u90E8\u4E3A\u8FD1\u4F3C\u3002")}}{let l=t.buildings.find(_=>_.id===wi),g=t.places.find(_=>_.n==="\u8089\u8EAB\u5B9D\u6BBF");if(l&&g){let[_,b]=l.rectCenter,{rot:w,wp:L}=Ui(_,b,-l.axis[0],-l.axis[1]),N=l.depth,X=l.width,H=us(_,b,"\u8089\u8EAB\u5B9D\u6BBF");H.rotation.y=w;let U=H.position.y,J=ut("#55606a",{roughness:.7,metalness:.25}),q=-1e9,k=1e9;for(let $t=-2;$t<=2;$t++)for(let Tt=-2;Tt<=2;Tt++){let F=v(...L($t*N/4,Tt*X/4));q=Math.max(q,F),k=Math.min(k,F)}let K=q-U+.9,Q=N-3.6,ct=X-3.6;Jt(H,0,k-U-1,0,N+1.2,K-(k-U-1),X+1.2,be),Jt(H,0,K,0,Q,6.2,ct,Mt),Di(H,0,K+6.2,0,N+1.2,X+1.2,2.4,J,{hip:!0,upturn:!0}),Jt(H,0,K+6.2,0,Q*.72,4.6,ct*.72,Mt),Di(H,0,K+10.8,0,Q*.72+2.6,ct*.72+2.6,3.6,J,{hip:!0,upturn:!0});let gt=[...Array(6)].map(($t,Tt)=>-(N/2-.45)+Tt*(N-.9)/5),Bt=[1,2,3,4].map($t=>-(X/2-.45)+$t*(X-.9)/5);for(let $t of[-1,1]){for(let Tt of gt)we(H,Tt,K,$t*(X/2-.45),.22,6.2,be);for(let Tt of Bt)we(H,$t*(N/2-.45),K,Tt,.22,6.2,be)}for(let $t of[-Q/3,0,Q/3])Jt(H,$t,K+.1,ct/2+.02,Q/3-.5,4.3,.1,O);Jt(H,0,K+4.8,ct/2+.08,2.6,.8,.12,D);let mt=v(...L(0,X/2+2.5))-U,Yt=K-mt;if(Yt>.2){let $t=Math.ceil(Yt/.17);for(let Tt=0;Tt<$t;Tt++)Jt(H,0,mt-.6,X/2+.6+Tt*.32+.16,6,K-(Tt+1)*Yt/$t-(mt-.6),.32,be)}Gs.set("\u8089\u8EAB\u5B9D\u6BBF",U+K+14.4),g.modelNote="\u6309\u5B98\u65B9\u63CF\u8FF0\u590D\u539F\u5317\u5411\u5165\u53E3\u3001\u7EA2\u5899\u3001\u6DF1\u8272\u94C1\u74E6\u91CD\u6A90\u6B47\u5C71\u3001\u7EA6 15 \u7C73\u6BBF\u9AD8\u4E0E 20 \u6839\u5916\u56F4\u77F3\u67F1\uFF1B\u4E3B\u6BBF\u843D\u5728\u5730\u56FE\u70B9\u4F4D\u5904\u7684\u5F71\u50CF\u8BC6\u522B\u8F6E\u5ED3\u4E0A\uFF0C\u4E24\u4FA7\u9EC4\u5899\u914D\u6BBF\u6309\u5404\u81EA\u8F6E\u5ED3\u5EFA\u6A21\u3002\u6BBF\u4F53\u6BD4\u4F8B\u4E0E\u53F0\u9636\u4E3A\u8FD1\u4F3C\u3002"}}function jn(l,g,_,{repeat:b=!1}={}){let w=document.createElement("canvas");w.width=l,w.height=g,_(w.getContext("2d"),l,g);let L=new ns(w);return L.colorSpace=On,L.anisotropy=8,b&&(L.wrapS=L.wrapT=so),L}function As(l,g,_,b,w,L,N,{back:X=!1,emissive:H=0}={}){let U=new Ze(new es(w,L),Be({map:N,roughness:.6,emissive:H?"#ffffff":"#000000",emissiveMap:H?N:null,emissiveIntensity:H}));return U.position.set(g,_+L/2,b),X&&(U.rotation.y=Math.PI),l.add(U),U}let ru='"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';function Vd(l,g){let _=li((l+e/2)/e*(s-1),0,s-1.001),b=li((g+n/2)/n*(s-1),0,s-1.001),w=_|0,L=b|0,N=_-w,X=b-L,H=o[L*s+w],U=o[L*s+w+1],J=o[(L+1)*s+w],q=o[(L+1)*s+w+1];return N+X<=1?H+N*(U-H)+X*(J-H):q+(1-N)*(J-q)+(1-X)*(U-q)}function hi(l,g){let _=Vd(l,g);return y?y.height(l,g,_):_}function Gd(l,g,_,b,w=3.5,L=[]){let N=Qs.triangulateShape(g.map(U=>new de(U[0],U[1])),L.map(U=>U.map(J=>new de(J[0],J[1])))),X=g.concat(...L),H=(U,J,q)=>{if(Math.max(Math.hypot(U[0]-J[0],U[1]-J[1]),Math.hypot(J[0]-q[0],J[1]-q[1]),Math.hypot(q[0]-U[0],q[1]-U[1]))>w){let K=(Bt,mt)=>[(Bt[0]+mt[0])/2,(Bt[1]+mt[1])/2],Q=K(U,J),ct=K(J,q),gt=K(q,U);H(U,Q,gt),H(Q,J,ct),H(gt,ct,q),H(Q,ct,gt);return}(J[1]-U[1])*(q[0]-U[0])-(J[0]-U[0])*(q[1]-U[1])<0&&([J,q]=[q,J]),l.tri([U[0],hi(...U)+_,U[1]],[J[0],hi(...J)+_,J[1]],[q[0],hi(...q)+_,q[1]],b)};for(let[U,J,q]of N)H(X[U],X[J],X[q])}function Wd(l){let g=0;return l.forEach((_,b)=>{let w=l[(b+1)%l.length];g+=_[0]*w[1]-w[0]*_[1]}),g>0?1:-1}function Xd(l,g,{h:_=.3,w:b=.35,co:w="#a39e91"}={}){let L=Wd(g);for(let N=0;N<g.length;N++){let X=g[N],H=g[(N+1)%g.length],U=Math.hypot(H[0]-X[0],H[1]-X[1]);if(U<.05)continue;let J=Math.ceil(U/2.5),q=-L*(H[1]-X[1])/U*b,k=L*(H[0]-X[0])/U*b;for(let K=0;K<J;K++){let Q=[X[0]+(H[0]-X[0])*K/J,X[1]+(H[1]-X[1])*K/J],ct=[X[0]+(H[0]-X[0])*(K+1)/J,X[1]+(H[1]-X[1])*(K+1)/J],gt=hi(...Q),Bt=hi(...ct),mt=[Q[0]+q,Q[1]+k],Yt=[ct[0]+q,ct[1]+k],$t=hi(...mt),Tt=hi(...Yt);l.quad([Q[0],gt-.25,Q[1]],[ct[0],Bt-.25,ct[1]],[ct[0],Bt+_,ct[1]],[Q[0],gt+_,Q[1]],w),l.quad([Q[0],gt+_,Q[1]],[ct[0],Bt+_,ct[1]],[Yt[0],Tt+_,Yt[1]],[mt[0],$t+_,mt[1]],w),l.quad([mt[0],$t+_,mt[1]],[Yt[0],Tt+_,Yt[1]],[Yt[0],Tt+.08,Yt[1]],[mt[0],$t+.08,mt[1]],w)}}}{let l=t.areas.filter(_=>_.kind==="plaza"),g=t.areas.find(_=>_.id==="r4-plaza-lawn");if(l.length){let _=jn(512,512,(U,J)=>{let q=Ii(311),k=64;U.fillStyle="#7f7a70",U.fillRect(0,0,J,J);for(let K=0;K<16;K++)for(let Q=-1;Q<9;Q++){let ct=q(),gt=Q*k+K%2*k/2,Bt=K*k/2,mt=((Math.floor((gt+k/4)/256)+Math.floor(Bt/256))%2+2)%2,Yt=mt?[172,166,153]:[188,182,168];U.fillStyle=`rgb(${Yt[0]+ct*18|0},${Yt[1]+ct*16|0},${Yt[2]+ct*14|0})`,U.fillRect(gt+1.5,Bt+1.5,k-3,k/2-3)}U.fillStyle="#857f73",U.fillRect(0,0,J,32),U.fillRect(0,0,32,J),U.fillStyle="#c9c2b0",U.fillRect(0,32,J,5),U.fillRect(32,0,5,J),U.fillRect(0,0,J,3),U.fillRect(0,0,3,J);for(let K=0;K<12e3;K++)U.fillStyle=`rgba(${q()<.5?"255,255,255":"40,40,36"},${q()*.1})`,U.fillRect(q()*J,q()*J,1.5,1.5)},{repeat:!0}),b=new W,w=new W,L=(U,J)=>{let q=!1;for(let k=0,K=J.length-1;k<J.length;K=k++){let Q=J[k],ct=J[K];Q[1]>U[1]!=ct[1]>U[1]&&U[0]<(ct[0]-Q[0])*(U[1]-Q[1])/(ct[1]-Q[1])+Q[0]&&(q=!q)}return q};for(let U of l)Gd(b,U.ring,.16,"#ffffff",3.5,g&&g.ring.every(J=>L(J,U.ring))?[g.ring]:[]),Xd(w,U.ring);let N=b.mesh(ut("#ffffff",{map:_,roughness:.93}),xt);if(N.castShadow=!1,g){let U=jn(256,256,(F,lt)=>{let bt=Ii(77);F.fillStyle="#6f8b4f",F.fillRect(0,0,lt,lt);for(let st=0;st<6e3;st++)F.fillStyle=`rgba(${bt()<.5?"150,180,100":"50,80,40"},${.25*bt()})`,F.fillRect(bt()*lt,bt()*lt,1,2+bt()*3)},{repeat:!0}),J=new W;Gd(J,g.ring,.24,"#ffffff",1.5);let q=J.mesh(ut("#ffffff",{map:U,roughness:1}),xt);q.castShadow=!1,Xd(w,g.ring,{h:.4,w:.3,co:"#b3ad9f"});let k=g.ring,K=[k.reduce((F,lt)=>F+lt[0],0)/k.length,k.reduce((F,lt)=>F+lt[1],0)/k.length],Q=[k[1][0]-k[0][0],k[1][1]-k[0][1]],ct=[k[2][0]-k[1][0],k[2][1]-k[1][1]],gt=Math.hypot(...Q),Bt=Math.hypot(...ct),mt=[Q[0]/gt,Q[1]/gt],Yt=[ct[0]/Bt,ct[1]/Bt],$t=[];for(let F=0;F<=128;F++){let lt=F/128*Math.PI*2;$t.push([K[0]+mt[0]*Math.cos(lt)*gt*.36+Yt[0]*Math.sin(lt)*Bt*.4,K[1]+mt[1]*Math.cos(lt)*gt*.36+Yt[1]*Math.sin(lt)*Bt*.4])}let Tt=new W;for(let F=1;F<$t.length;F++){let lt=$t[F-1],bt=$t[F],st=Math.hypot(bt[0]-lt[0],bt[1]-lt[1]),_t=-(bt[1]-lt[1])/st*.8,dt=(bt[0]-lt[0])/st*.8;Tt.quad([lt[0]-_t,hi(lt[0]-_t,lt[1]-dt)+.45,lt[1]-dt],[bt[0]-_t,hi(bt[0]-_t,bt[1]-dt)+.45,bt[1]-dt],[bt[0]+_t,hi(bt[0]+_t,bt[1]+dt)+.45,bt[1]+dt],[lt[0]+_t,hi(lt[0]+_t,lt[1]+dt)+.45,lt[1]+dt],"#c9c3b2")}Tt.mesh(ut("#ffffff",{vertexColors:!0,roughness:.95,side:mn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),xt)}w.mesh(ut("#ffffff",{vertexColors:!0,roughness:.9,side:mn}),xt);let X=[];for(let U of l){let J=Wd(U.ring),q=8;for(let k=0;k<U.ring.length;k++){let K=U.ring[k],Q=U.ring[(k+1)%U.ring.length],ct=Math.hypot(Q[0]-K[0],Q[1]-K[1]);if(ct<.05)continue;let gt=-J*(Q[1]-K[1])/ct,Bt=J*(Q[0]-K[0])/ct;for(let mt=q;mt<ct;mt+=16){let Yt=K[0]+(Q[0]-K[0])*mt/ct+gt*1.2,$t=K[1]+(Q[1]-K[1])*mt/ct+Bt*1.2;X.push([Yt,hi(Yt,$t)+.16,$t])}q=((q-ct)%16+16)%16}}if(X.length){let U=new xi,J=new Ir(new Wi(.07,.11,4.2,6),ut("#34383a",{roughness:.5,metalness:.4}),X.length),q=new Ir(new Mi(.46,.62,.46),Be({color:"#f3e2b8",emissive:"#ffcf7a",emissiveIntensity:.45,roughness:.5}),X.length),k=new Ir(new oo(.42,.34,4),ut("#2f3333"),X.length);X.forEach((K,Q)=>{U.rotation.set(0,Math.PI/4,0),U.position.set(K[0],K[1]+2.1,K[2]),U.updateMatrix(),J.setMatrixAt(Q,U.matrix),U.position.set(K[0],K[1]+4.45,K[2]),U.updateMatrix(),q.setMatrixAt(Q,U.matrix),U.position.set(K[0],K[1]+4.93,K[2]),U.updateMatrix(),k.setMatrixAt(Q,U.matrix)});for(let K of[J,q,k])K.castShadow=!0,wt.add(K)}let H=t.places.find(U=>U.n==="\u795E\u5149\u5CAD\u5E7F\u573A");H&&(Gs.set(H.n,v(H.x,H.z)+3),H.modelNote="\u5E7F\u573A\u94FA\u88C5\u3001\u8DEF\u7F18\u3001\u706F\u67F1\u4E0E\u897F\u5317\u89D2\u8349\u576A\u6309\u536B\u661F\u5F71\u50CF\u793A\u610F\u590D\u539F\uFF1B\u94FA\u5730\u7EB9\u6837\u4E0E\u706F\u5177\u6837\u5F0F\u4E3A\u793A\u610F\u3002")}}for(let l of t.roads){if(l.model!=="stair")continue;let[g,_]=l.pts,b=Math.hypot(_[0]-g[0],_[1]-g[1]),w=l.width/2,L=.4,N=w-L,{rot:X,wp:H}=Ui(g[0],g[1],(_[0]-g[0])/b,(_[1]-g[1])/b),U=us(g[0],g[1],"\u4E09\u89D2\u6D32\u8F66\u7AD9");U.rotation.y=X;let J=U.position.y,q=(lt,bt)=>{let[st,_t]=H(lt,bt);return Math.max(v(st,_t),hi(st,_t))},k=.25,K=Math.ceil(b/k),Q=[];for(let lt=0;lt<=K;lt++){let bt=-1e9;for(let st=-w;st<=w+.01;st+=w/3)bt=Math.max(bt,q(st,Math.min(b,lt*k)));Q.push(bt+.06)}for(let lt=K-1;lt>=0;lt--)Q[lt]=Math.max(Q[lt],Q[lt+1]);let ct=Q[0],gt=Q[K],Bt=Math.max(1,Math.round((ct-gt)/.15)),mt=(ct-gt)/Bt,Yt=ut("#bdb8aa",{roughness:.85}),$t=ut("#9d998b",{roughness:.9}),Tt=ut("#d2cdc0",{roughness:.8});for(let lt=0,bt=0,st=0;lt<Bt&&st<b;lt++){let _t=ct-lt*mt;for(;bt<K&&Q[bt]>_t-mt+1e-6;)bt++;let dt=Math.min(b,Math.max(st+.28,bt*k)),rt=(st+dt)/2,Pt=1e9;for(let ae of[st,rt,dt])for(let Lt of[-w,0,w])Pt=Math.min(Pt,q(Lt,ae));let Ce=Pt-.8-J,Ut=_t-J;Jt(U,0,Ce,rt,2*N,Ut-Ce,dt-st,Yt);for(let ae of[-1,1])Jt(U,ae*(N+L/2),Ce,rt,L,Ut+.85-Ce,dt-st,$t),Jt(U,ae*(N+L/2),Ut+.85,rt,L+.1,.1,dt-st,Tt);st=dt}let F=t.places.find(lt=>lt.n==="\u4E09\u89D2\u6D32\u8F66\u7AD9");F&&(F.modelNote="\u8F66\u7AD9\u65C1\u4E0B\u5230\u795E\u5149\u5CAD\u5E7F\u573A\u7684\u53F0\u9636\u6309\u7528\u6237\u8BF4\u660E\u793A\u610F\u590D\u539F\uFF1A\u9AD8\u5DEE\u7EA6 12 \u7C73\uFF08\u5E7F\u573A\u5730\u9762\u5DF2\u6309\u6B64\u4FEE\u6B63\uFF09\uFF1B\u53F0\u9636\u5BBD\u5EA6\u3001\u7EA7\u6570\u548C\u8E0F\u6B65\u5C3A\u5BF8\u4E3A\u4F30\u8BA1\u3002")}{let l=t.buildings.find(_=>_.osmId===609909704),g=t.places.find(_=>_.n==="\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");if(l){let[_,b]=l.rectCenter,w=-l.axis[1],L=l.axis[0];v(_+w*6,b+L*6)>v(_-w*6,b-L*6)&&(w=-w,L=-L);let{rot:N,wp:X}=Ui(_,b,w,L),H=us(_,b,g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");H.rotation.y=N;let U=H.position.y,J=l.width,q=l.depth,k=-1e9,K=1e9;for(let j=-3;j<=3;j++){k=Math.max(k,v(...X(j*J/6,-q/2)),v(...X(j*J/6,0)));for(let Rt of[-q/2,0,q/2,q/2+4])K=Math.min(K,v(...X(j*J/6,Rt)))}let Q=v(...X(0,q/2+3))-U,ct=Math.max(k-U+.25,Q+1.2),gt=K-U-1.2,Bt=ut("#b3312a",{roughness:.7}),mt=ut("#dcd9cf",{roughness:.6}),Yt=ut("#5d6a74",{roughness:.8}),$t=ut("#2a6184",{roughness:.7}),Tt=new Tn;Tt.position.y=ct,H.add(Tt),Jt(H,0,gt,(-q/2+2.8)/2,J-.2,ct-gt,2.8+q/2,be);{let j=ct-Q,Rt=Math.max(1,Math.ceil(j/.16)),Ct=new W;for(let zt=0;zt<Rt;zt++){let et=ct-(zt+1)*j/Rt,Ht=2.8+zt*.32;Jt(H,0,gt,Ht+.16,17,et-gt,.32,mt);for(let ue of[-1,1]){let ie=ue*8.72;Ct.quad([ie-.14*ue,et,Ht],[ie-.14*ue,et,Ht+.32],[ie-.14*ue,et+.9,Ht+.32],[ie-.14*ue,et+.9,Ht],"#e2dfd6"),Ct.quad([ie+.14*ue,et,Ht],[ie+.14*ue,et,Ht+.32],[ie+.14*ue,et+.9,Ht+.32],[ie+.14*ue,et+.9,Ht],"#d6d3c9"),Ct.quad([ie-.14,et+.9,Ht],[ie+.14,et+.9,Ht],[ie+.14,et+.9,Ht+.32],[ie-.14,et+.9,Ht+.32],"#eeebe3"),zt%3===0&&Jt(H,ie,et,Ht+.16,.3,1.15,.3,mt)}}Ct.mesh(ut("#ffffff",{vertexColors:!0,roughness:.6,side:mn}),H)}let F=10.7,lt=9,bt=new Dr,st=(j,Rt,Ct)=>{bt.lineTo(j-Rt,0),bt.lineTo(j-Rt,Ct),bt.absarc(j,Ct,Rt,Math.PI,0,!0),bt.lineTo(j+Rt,0)};bt.moveTo(-F,0),st(-6.8,1.9,3.9),st(0,2.7,5.2),st(6.8,1.9,3.9),bt.lineTo(F,0),bt.lineTo(F,lt),bt.lineTo(-F,lt),bt.lineTo(-F,0);let _t=new Ze(new Bl(bt,{depth:1.5,bevelEnabled:!1,curveSegments:18}),Bt);_t.position.z=-.2,_t.castShadow=_t.receiveShadow=!0,Tt.add(_t);for(let[j,Rt,Ct]of[[-6.8,1.9,3.9],[0,2.7,5.2],[6.8,1.9,3.9]]){let zt=new Dr;zt.moveTo(j-Rt-.32,0),zt.lineTo(j-Rt-.32,Ct),zt.absarc(j,Ct,Rt+.32,Math.PI,0,!0),zt.lineTo(j+Rt+.32,0),zt.lineTo(j+Rt,0),zt.lineTo(j+Rt,Ct),zt.absarc(j,Ct,Rt,0,Math.PI,!1),zt.lineTo(j-Rt,0),zt.lineTo(j-Rt-.32,0);let et=new Ze(new Bl(zt,{depth:.06,bevelEnabled:!1,curveSegments:18}),ut("#e4ddca",{roughness:.6}));et.position.z=1.3,Tt.add(et)}for(let j of[-9.7,-3.8,3.8,9.7])Jt(Tt,j,0,.55,j*j>40?2.3:2.5,.7,1.8,mt);let dt=j=>jn(128,700,(Rt,Ct,zt)=>{Rt.fillStyle="#a52a22",Rt.fillRect(0,0,Ct,zt),Rt.strokeStyle="#d9b04a",Rt.lineWidth=5,Rt.strokeRect(8,8,Ct-16,zt-16),Rt.fillStyle="#f0c85a",Rt.font=`700 70px ${ru}`,Rt.textAlign="center",Rt.textBaseline="middle",[...j].forEach((et,Ht)=>Rt.fillText(et,Ct/2,50+Ht*(zt-100)/(j.length-1)))});As(Tt,-3.8,2.95,1.33,1.05,5.85,dt("\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B")),As(Tt,3.8,2.95,1.33,1.05,5.85,dt("\u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0"));let rt=jn(2048,160,(j,Rt,Ct)=>{j.fillStyle="#1f4f78",j.fillRect(0,0,Rt,Ct),j.fillStyle="#2f8466",j.fillRect(0,0,Rt,26),j.fillRect(0,Ct-26,Rt,26),j.fillStyle="#d8ad45",j.fillRect(0,26,Rt,5),j.fillRect(0,Ct-31,Rt,5);let zt=Ii(5);for(let et=40;et<Rt;et+=170){j.strokeStyle="#e8e4d6",j.lineWidth=4,j.beginPath(),j.arc(et,Ct/2,34,0,Math.PI*2),j.stroke(),j.fillStyle="#3a7fb0",j.beginPath(),j.arc(et,Ct/2,26,0,Math.PI*2),j.fill(),j.fillStyle="#d8ad45",j.beginPath(),j.arc(et,Ct/2,9,0,Math.PI*2),j.fill(),j.strokeStyle="#d8ad45",j.lineWidth=5,j.beginPath(),j.moveTo(et+48,Ct/2);for(let Ht=0;Ht<6;Ht++)j.quadraticCurveTo(et+58+Ht*14,Ct/2+(Ht%2?-22:22)*(.6+zt()*.4),et+66+Ht*14,Ct/2);j.stroke()}for(let et=0;et<Rt;et+=18)j.fillStyle=et%36?"#f4f1e6":"#c44b3a",j.fillRect(et,8,10,10),j.fillRect(et,Ct-18,10,10)});Jt(Tt,0,lt,.55,2*F+.5,1.75,1.75,$t),As(Tt,0,lt,1.43,2*F+.5,1.75,rt),As(Tt,0,lt,-.33,2*F+.5,1.75,rt,{back:!0});let Pt=jn(840,250,(j,Rt,Ct)=>{j.fillStyle="#b8862f",j.fillRect(0,0,Rt,Ct),j.fillStyle="#e3bf62",j.fillRect(10,10,Rt-20,Ct-20),j.fillStyle="#161412",j.fillRect(34,34,Rt-68,Ct-68),j.fillStyle="#e6c25e",j.font=`700 132px ${ru}`,j.textAlign="center",j.textBaseline="middle",["\u76E1","\u7121","\u9858","\u884C"].forEach((zt,et)=>j.fillText(zt,Rt*(.2+.2*et),Ct/2+4))});As(Tt,0,lt+.15,1.5,4.2,1.25,Pt,{emissive:.12});let Ce=jn(512,160,(j,Rt,Ct)=>{j.fillStyle="#2c6a52",j.fillRect(0,0,Rt,Ct);for(let zt=0;zt<Rt;zt+=64)j.fillStyle="#1f4f78",j.fillRect(zt+6,20,52,70),j.fillStyle="#d8ad45",j.fillRect(zt+26,10,12,90),j.fillStyle="#8a2f25",j.fillRect(zt+4,100,56,40);j.fillStyle="#d8ad45",j.fillRect(0,0,Rt,6),j.fillRect(0,Ct-6,Rt,6)});Jt(Tt,0,lt+1.75,.55,6.8,2.55,1.3,$t),As(Tt,0,lt+1.75,1.21,6.8,2.55,Ce),As(Tt,0,lt+1.75,-.11,6.8,2.55,Ce,{back:!0});let Ut=jn(180,320,(j,Rt,Ct)=>{j.fillStyle="#c79a3c",j.fillRect(0,0,Rt,Ct),j.fillStyle="#1a1715",j.fillRect(22,34,Rt-44,Ct-68),j.fillStyle="#e6c25e",j.font=`700 92px ${ru}`,j.textAlign="center",j.textBaseline="middle",j.fillText("\u5C71",Rt/2,Ct*.33),j.fillText("\u9580",Rt/2,Ct*.68)});As(Tt,0,lt+1.95,1.25,.8,1.45,Ut,{emissive:.12});for(let j of[-1,1])Jt(Tt,j*6.8,lt+1.75,.55,4.8,1.05,1.1,$t),As(Tt,j*6.8,lt+1.75,1.11,4.8,1.05,Ce);Di(Tt,0,lt+4.3,.55,9.4,4.8,2.3,Yt,{hip:!0,upturn:!0});for(let j of[-1,1])Di(Tt,j*6.8,lt+2.8,.55,6.4,4.2,1.8,Yt,{hip:!0,upturn:!0}),Di(Tt,j*10.4,lt+1.7,.55,3.6,3.8,1.5,Yt,{hip:!0,upturn:!0});{let j=lt+4.3+2.3,Rt=ut("#3d4a44",{roughness:.6,metalness:.2}),Ct=new Ze(new Xi(.26,12,10),D);Ct.position.set(0,j+.55,.55),Tt.add(Ct),we(Tt,0,j,.55,.08,.35,D);for(let zt of[-1,1]){let et=[];for(let Oe=0;Oe<=12;Oe++){let je=Oe/12;et.push(new G(zt*(.45+je*2.1),j+.12+Math.sin(je*Math.PI*2.2)*.22+(1-je)*.25,.55))}let Ht=new Ze(new Ph(new Uo(et),32,.09,6),Rt);Tt.add(Ht);let ue=new Ze(new Xi(.16,8,6),Rt);ue.position.copy(et[0]),ue.position.y+=.12,Tt.add(ue);let ie=Jt(Tt,zt*2.78,j-.1,.55,.28,.95,.32,Rt);ie.rotation.z=-zt*.25}}let ae=jn(128,128,(j,Rt)=>{j.fillStyle="#22201e",j.fillRect(0,0,Rt,Rt);for(let Ct of[32,96])for(let zt of[32,96]){let et=j.createRadialGradient(Ct-5,zt-5,2,Ct,zt,15);et.addColorStop(0,"#77716a"),et.addColorStop(1,"#2a2724"),j.fillStyle=et,j.beginPath(),j.arc(Ct,zt,13,0,Math.PI*2),j.fill()}},{repeat:!0});ae.repeat.set(2,2);let Lt=new Dr,Wt=j=>{let Rt=Math.abs(j);return Rt<3.9?6.7+.9*(j/3.9)**2:5.3+.9*((Rt-7.15)/3.25)**2};Lt.moveTo(-10.4,0),Lt.lineTo(10.4,0);for(let j=0;j<=80;j++){let Rt=10.4-j*20.8/80;Lt.lineTo(Rt,Wt(Rt))}Lt.lineTo(-10.4,0);let ye=new Ze(new zl(Lt,4),Be({map:ae,roughness:.55,metalness:.35,side:mn}));ye.position.z=-1.15,Tt.add(ye);for(let j of[-1,1]){let Rt=new Ze(new Na(.24,.045,6,16),D);Rt.position.set(j*.75,3.1,-1.08),Tt.add(Rt)}let ve=ut("#cfcbc0",{roughness:.8});for(let j of[-9.7,-3.8,3.8,9.7]){Jt(Tt,j,0,2.05,1.15,1.25,1.25,mt);let Rt=new Tn;Rt.position.set(j,1.25,2.05),Tt.add(Rt),Jt(Rt,0,0,-.05,.62,.75,.95,ve);let Ct=new Ze(new Xi(.4,10,8),ve);Ct.position.set(0,1.05,.2),Ct.scale.set(1,.95,.85),Rt.add(Ct);let zt=new Ze(new Xi(.47,10,8),ve);zt.position.set(0,.95,.05),zt.scale.set(1.05,1,.7),Rt.add(zt);let et=new Ze(new Xi(.17,8,6),ve);et.position.set(j<0?.22:-.22,.1,.42),Rt.add(et)}for(let j of[-1,1])Jt(Tt,j*11.75,0,.1,1.7,4.2,.9,ut("#d6a13a")),Jt(Tt,j*11.75,4.2,.1,2,.32,1.3,Yt);Gs.set(g?g.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8",U+ct+17),g&&(g.modelNote="\u95E8\u697C\u6309\u7528\u6237\u63D0\u4F9B\u7684\u5B9E\u666F\u7167\u7247\u590D\u539F\uFF1A\u4E09\u62F1\u7EA2\u8272\u724C\u697C\u3001\u5185\u4FA7\u4E24\u67F1\u91D1\u5B57\u5BF9\u8054\uFF08\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B / \u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0\uFF09\u3001\u5F69\u753B\u989D\u678B\u3001\u4E2D\u533E\u201C\u884C\u9858\u7121\u76E1\u201D\u3001\u4E0A\u90E8\u201C\u5C71\u9580\u201D\u7AD6\u533E\u3001\u4E94\u5EA7\u5C4B\u9876\uFF0C\u62F1\u540E\u4E3A\u9ED1\u8272\u94C1\u9489\u5927\u95E8\uFF0C\u95E8\u524D\u77F3\u72EE\u4E0E\u6C49\u767D\u7389\u680F\u6746\u77F3\u9636\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002")}}{let l=t.buildings.find(b=>b.osmId===609909706),g=t.buildings.find(b=>b.osmId===609909704),_=t.places.find(b=>b.n==="\u8089\u8EAB\u5B9D\u6BBF-\u5730\u85CF\u7985\u5BFA");if(l){let[b,w]=l.rectCenter,L=-l.axis[0],N=-l.axis[1];g&&(g.center[0]-b)*L+(g.center[1]-w)*N<0&&(L=-L,N=-N);let{rot:X,wp:H}=Ui(b,w,L,N),U=Math.cos(X),J=Math.sin(X),q=([et,Ht])=>[(et-b)*U-(Ht-w)*J,(et-b)*J+(Ht-w)*U],k=l.ring.map(q),K=k.map(et=>et[0]),Q=(Math.max(...K)-Math.min(...K))/2,ct=(Math.max(...K)+Math.min(...K))/2,gt=k.filter(et=>Math.abs(et[0]-ct)>Q*.6),Bt=Math.max(...gt.map(et=>et[1])),mt=Math.min(...gt.map(et=>et[1])),Yt=Math.min(...k.map(et=>et[1])),$t=k.filter(et=>et[1]<mt-.5),Tt=us(b,w,_?_.n:"\u5730\u85CF\u7985\u5BFA");Tt.rotation.y=X;let F=Tt.position.y,lt=ut("#a8302a",{roughness:.7}),bt=ut("#5d6a74",{roughness:.8}),st=ut("#d6a23c"),_t=ut("#4a2a22"),dt=[],rt=1e9;for(let et=0;et<=6;et++)for(let Ht=0;Ht<=6;Ht++){let ue=v(...H(ct-Q+et*Q/3,mt+(Bt-mt)*Ht/6));dt.push(ue),rt=Math.min(rt,ue)}dt.sort((et,Ht)=>et-Ht);let Pt=dt[Math.floor(dt.length*.7)]-F+.5,Ce=rt-F-1.2,Ut=2*Q,ae=Bt-mt,Lt=(Bt+mt)/2;Jt(Tt,ct,Ce,Lt,Ut+1.6,Pt-Ce,ae+1.6,be);{let et=v(...H(ct,Bt+4))-F,Ht=Pt-et;if(Ht>.2){let ue=Math.ceil(Ht/.16);for(let ie=0;ie<ue;ie++)Jt(Tt,ct,Ce,Bt+.8+ie*.3+.15,10,Pt-(ie+1)*Ht/ue-Ce,.3,be);for(let ie of[-1,1])Jt(Tt,ct+ie*5.3,Ce,Bt+.8+ue*.15,.5,Pt+.9-Ce,ue*.3,be)}}let Wt=6.8;Jt(Tt,ct,Pt,Lt,Ut-4.4,Wt,ae-4.4,st);let ye=jn(256,256,(et,Ht)=>{et.fillStyle="#6b2a20",et.fillRect(0,0,Ht,Ht),et.strokeStyle="#3a1a14",et.lineWidth=3;for(let ue=8;ue<Ht;ue+=16)et.beginPath(),et.moveTo(ue,0),et.lineTo(ue,Ht*.7),et.stroke(),et.beginPath(),et.moveTo(0,ue*.7),et.lineTo(Ht,ue*.7),et.stroke();et.fillStyle="#5a221a",et.fillRect(0,Ht*.72,Ht,Ht*.28),et.strokeStyle="#c9a24a",et.lineWidth=4,et.strokeRect(4,4,Ht-8,Ht-8)}),ve=7;for(let et=0;et<ve;et++){let Ht=ct-(Ut-4.4)/2+(et+.5)*(Ut-4.4)/ve;As(Tt,Ht,Pt+.15,Bt-2.2+.03,(Ut-4.4)/ve-.35,Wt*.75,ye)}for(let et=0;et<=8;et++){let Ht=ct-Ut/2+.6+et*(Ut-1.2)/8;we(Tt,Ht,Pt,Bt-.6,.3,Wt,lt),we(Tt,Ht,Pt,mt+.6,.3,Wt,lt)}for(let et=1;et<7;et++){let Ht=mt+.6+et*(ae-1.2)/7;we(Tt,ct-Ut/2+.6,Pt,Ht,.3,Wt,lt),we(Tt,ct+Ut/2-.6,Pt,Ht,.3,Wt,lt)}Jt(Tt,ct,Pt+Wt-.9,Bt-.6,Ut-.6,.9,.5,lt),Di(Tt,ct,Pt+Wt,Lt,Ut+2.4,ae+2.4,3.1,bt,{hip:!0,upturn:!0});let j=Ut*.6,Rt=ae*.55,Ct=5.4;Jt(Tt,ct,Pt+Wt,Lt,j,Ct,Rt,_t);for(let et=0;et<=6;et++)we(Tt,ct-j/2+.3+et*(j-.6)/6,Pt+Wt+2.2,Lt+Rt/2+.25,.24,Ct-2.2,lt);for(let et=0;et<6;et++){let Ht=ct-j/2+.3+(et+.5)*(j-.6)/6;As(Tt,Ht,Pt+Wt+2.6,Lt+Rt/2+.02,(j-.6)/6-.4,2.2,ye)}let zt=jn(420,140,(et,Ht,ue)=>{et.fillStyle="#c79a3c",et.fillRect(0,0,Ht,ue),et.fillStyle="#1a1715",et.fillRect(16,16,Ht-32,ue-32),et.strokeStyle="#e6c25e",et.lineWidth=3,et.strokeRect(24,24,Ht-48,ue-48)});As(Tt,ct,Pt+Wt+Ct-1.6,Lt+Rt/2+.35,3.6,1.2,zt),Di(Tt,ct,Pt+Wt+Ct,Lt,j+3.4,Rt+3.4,3.8,bt,{hip:!0,upturn:!0});{let et=Pt+Wt+Ct+3.8,Ht=ut("#3d4a44",{roughness:.6,metalness:.2}),ue=Math.max(1,(j+3.4)/2-(Rt+3.4)/2*.8);for(let Oe of[-1,1]){let je=Jt(Tt,ct+Oe*ue,et-.15,Lt,.35,1.2,.4,Ht);je.rotation.z=-Oe*.25}we(Tt,ct,et,Lt,.1,.5,D);let ie=new Ze(new Xi(.3,12,10),D);ie.position.set(ct,et+.75,Lt),Tt.add(ie)}if($t.length){let et=$t.map(nn=>nn[0]),Ht=Math.max(...et)-Math.min(...et),ue=(Math.max(...et)+Math.min(...et))/2,ie=(mt+Yt)/2,Oe=mt-Yt,je=Math.max(...[0,.5,1].map(nn=>v(...H(ue,Yt+Oe*nn))))-F;Jt(Tt,ue,Math.min(je,Pt)-1,ie,Ht,Math.max(Pt,je+.3)-Math.min(je,Pt)+1+4.6,Oe,st),Di(Tt,ue,Math.max(Pt,je+.3)+4.6,ie,Ht+1.6,Oe+1.6,2,bt,{hip:!0,upturn:!0})}Gs.set(_?_.n:"\u5730\u85CF\u7985\u5BFA",Math.max(Gs.get(_?.n)??0,F+Pt+Wt+Ct+5)),_&&(_.modelNote="\u5317\u95E8\u540E\u7684\u5927\u6BBF\u6309\u7528\u6237\u6307\u8BA4\uFF08OSM way 609909706\uFF09\u505A\u6210\u91CD\u6A90\u6B47\u5C71\u6BBF\u5802\uFF1A\u77F3\u53F0\u57FA\u3001\u7EA2\u67F1\u56DE\u5ECA\u3001\u6728\u683C\u95E8\u3001\u9EC4\u5899\u3001\u4E0A\u5C42\u6728\u6784\u3002\u6BBF\u540D\u4E0E\u5C3A\u5BF8\u672A\u89C1\u516C\u5F00\u8D44\u6599\uFF0C\u5F62\u5236\u4E3A\u793A\u610F\uFF1B\u9662\u4E2D\u65B9\u4EAD\u6309\u536B\u661F\u5F71\u50CF\u4E0E\u5B9E\u666F\u7167\u7247\u8865\u51FA\u3002");{let[et,Ht]=[-1807,82],ue=us(et,Ht,_?_.n:"\u5730\u85CF\u7985\u5BFA");ue.rotation.y=X,Jt(ue,0,-1.2,0,7.6,1.6,7.6,be);for(let je of[-1,1])for(let nn of[-1,1])we(ue,je*2.9,.4,nn*2.9,.22,3.6,lt);Jt(ue,0,3.6,0,6.4,.45,6.4,ut("#2a6184",{roughness:.7})),Di(ue,0,4.05,0,8.6,8.6,2.8,bt,{hip:!0,upturn:!0});let ie=new Ze(new Xi(.28,12,10),D);ie.position.set(0,7.2,0),ue.add(ie),we(ue,0,6.8,0,.08,.4,D);let Oe=ut("#6a5534",{roughness:.45,metalness:.55});we(ue,0,.4,0,.7,1.1,Oe),Di(ue,0,1.5,0,1.7,1.7,.7,Oe,{hip:!0,upturn:!0})}}}let uo=null;{let l=t.areas.find(_=>_.id==="r4-juzhilin-site"),g=t.places.find(_=>_.featured);if(l&&g){let gt=function(S,B,Z,St,Vt,Zt=256){return jn(Zt,Zt,(se,Ee)=>{let Ye=Ii(S),Ge=[];for(let Sn=0;Sn<B;Sn++)for(let Dn=0;Dn<B;Dn++)Ge.push([(Dn+.12+.76*Ye())*Ee/B,(Sn+.12+.76*Ye())*Ee/B,ct(Z[Math.floor(Ye()*Z.length)]),.86+.28*Ye()]);let cn=se.createImageData(Ee,Ee),Mn=ct(St);for(let Sn=0;Sn<Ee;Sn++)for(let Dn=0;Dn<Ee;Dn++){let Nn=1e9,vi=1e9,bs=null;for(let rs of Ge){let fr=Math.abs(Dn-rs[0]),dl=Math.abs(Sn-rs[1]);fr=Math.min(fr,Ee-fr),dl=Math.min(dl,Ee-dl);let vc=fr*fr+dl*dl;vc<Nn?(vi=Nn,Nn=vc,bs=rs):vc<vi&&(vi=vc)}let Ss=(Sn*Ee+Dn)*4,Ns=Math.sqrt(vi)-Math.sqrt(Nn),Xr=(Ye()-.5)*18;if(Ns<Vt)for(let rs=0;rs<3;rs++)cn.data[Ss+rs]=Mn[rs]+Xr*.4;else{let rs=bs[3]*(Ns<Vt+2.5?.82:1);for(let fr=0;fr<3;fr++)cn.data[Ss+fr]=bs[2][fr]*rs+Xr}cn.data[Ss+3]=255}se.putImageData(cn,0,0)},{repeat:!0})},Et=function(S,B,Z,St,Vt,Zt,se,Ee=2){if(Z-B<.001||Vt-St<.001||se-Zt<.001)return;let Ye=Z-B,Ge=Vt-St,cn=se-Zt,Mn=new Mi(Ye,Ge,cn),Sn=Mn.attributes.uv,Dn=[[cn,Ge,Zt,St],[cn,Ge,Zt,St],[Ye,cn,B,Zt],[Ye,cn,B,Zt],[Ye,Ge,B,St],[Ye,Ge,B,St]];for(let Nn=0;Nn<6;Nn++)for(let vi=0;vi<4;vi++){let bs=Nn*4+vi;Sn.setXY(bs,(Sn.getX(bs)*Dn[Nn][0]+Dn[Nn][2])/Ee,(Sn.getY(bs)*Dn[Nn][1]+Dn[Nn][3])/Ee)}Mn.translate((B+Z)/2,(St+Vt)/2,-(Zt+se)/2),Fi(Mn,S)},bi=function(S,B,Z,St,Vt,Zt=[[0,0],[1,0],[1,1],[0,1]]){let se=new An,Ee=[B,Z,St,B,St,Vt].map(Hp).flat(),Ye=[0,1,2,0,2,3].map(Ge=>Zt[Ge]).flat();se.setAttribute("position",new Ke(Ee,3)),se.setAttribute("uv",new Ke(Ye,2)),se.computeVertexNormals(),Fi(se,S)},lx=function(S,B,Z,St,Vt=[[0,0],[1,0],[.5,1]]){let Zt=new An;Zt.setAttribute("position",new Ke([B,Z,St].map(Hp).flat(),3)),Zt.setAttribute("uv",new Ke(Vt.flat(),2)),Zt.computeVertexNormals(),Fi(Zt,S)},br=function(S,B,Z=1.05){for(let St=1;St<S.length;St++){let Vt=S[St-1],Zt=S[St],se=B[St-1],Ee=B[St];bi(fc,[Vt[0],se,Vt[1]],[Zt[0],Ee,Zt[1]],[Zt[0],Ee+Z,Zt[1]],[Vt[0],se+Z,Vt[1]]);let Ye=new Mi(1,1,1),Ge=Zt[0]-Vt[0],cn=Zt[1]-Vt[1],Mn=Math.hypot(Ge,cn);Ye.scale(Mn,.035,.05),Ye.rotateY(Math.atan2(cn,Ge)),Ye.rotateZ(0),Ye.translate((Vt[0]+Zt[0])/2,(se+Ee)/2+Z,-(Vt[1]+Zt[1])/2),Fi(Ye,ia)}},pi=function(S,B,Z,St=_s){fs(St,S,B,Z,.3,.42,10,.26),Hi(St,S,B+.62,Z+.18,.3,.28,.12)},Xs=function(S,B,Z,St=.45){fs(Kn,S,B,Z,.05,.7,6),fs(is,S,B+.7,Z,St,.05,16)},Gr=function(S,B,Z,St=.12,Vt=.35,Zt=1){Et(ji,S-St/2,S+St/2,B,B+Vt,Z-.02,Z+.04*Zt)},_=l.frame,b=_.origin,w=_.u,L=[w[1],-w[0]],N=_.length,X=_.depth,H=_.front,U=-9,J=(S,B)=>[b[0]+w[0]*S+L[0]*B,b[1]+w[1]*S+L[1]*B],q=v(...J(3,H))+.25,k=S=>v(...J(S,H))+.25-q,K=(S,B)=>hi(...J(S,B))-q;ci.o.set(b[0],b[1],w[0],w[1]),ci.s.set(0,N,H,X);let Q=us(b[0],b[1],g.n);Q.position.y=q,Q.rotation.y=Math.atan2(-L[0],-L[1]);let ct=S=>[parseInt(S.slice(1,3),16),parseInt(S.slice(3,5),16),parseInt(S.slice(5,7),16)],Bt=gt(41,9,["#8e8b84","#7d7a73","#9a968d","#6f6d68","#a8a296"],"#c9c5bb",1.6),mt=gt(57,7,["#a8855f","#94765a","#b99c78","#7f6a55","#c2a784","#8c7b6b"],"#efe9dc",2.4),Yt=jn(256,256,(S,B)=>{let Z=Ii(9);for(let St=0;St<16;St++){let Vt=Z();S.fillStyle=`rgb(${104+Vt*18|0},${70+Vt*12|0},${48+Vt*9|0})`,S.fillRect(St*16,0,16,B),S.fillStyle="#3b2618",S.fillRect(St*16+14,0,2,B)}for(let St=0;St<2500;St++)S.fillStyle=`rgba(40,22,12,${Z()*.12})`,S.fillRect(Z()*B,Z()*B,1,6+Z()*14)},{repeat:!0}),$t=jn(256,256,(S,B)=>{let Z=Ii(13);for(let St=0;St<18;St++){let Vt=St*B/18;for(let Zt=-(St*53%120);Zt<B;Zt+=120+St*31%60){let se=Z();S.fillStyle=`rgb(${120+se*22|0},${80+se*14|0},${60+se*10|0})`,S.fillRect(Zt,Vt,118+St*31%60,B/18-1.6)}}for(let St=0;St<3e3;St++)S.fillStyle=`rgba(50,28,18,${Z()*.1})`,S.fillRect(Z()*B,Z()*B,10+Z()*20,1)},{repeat:!0}),Tt=jn(256,256,(S,B)=>{let Z=Ii(21);S.fillStyle="#5e2716",S.fillRect(0,0,B,B);let St=B/10,Vt=B/8;for(let Zt=0;Zt<8;Zt++)for(let se=0;se<10;se++){let Ee=se*St,Ye=Zt*Vt,Ge=Z(),cn=S.createLinearGradient(Ee,0,Ee+St,0),Mn=[184+Ge*20,86+Ge*16,48+Ge*10];cn.addColorStop(0,`rgb(${Mn[0]*.55|0},${Mn[1]*.55|0},${Mn[2]*.55|0})`),cn.addColorStop(.45,`rgb(${Mn[0]|0},${Mn[1]|0},${Mn[2]|0})`),cn.addColorStop(.62,`rgb(${Math.min(255,Mn[0]*1.14)|0},${Mn[1]*1.12|0},${Mn[2]*1.1|0})`),cn.addColorStop(1,`rgb(${Mn[0]*.5|0},${Mn[1]*.5|0},${Mn[2]*.5|0})`),S.fillStyle=cn,S.fillRect(Ee+1,Ye+2,St-2,Vt-2),S.fillStyle="rgba(40,14,6,.55)",S.fillRect(Ee,Ye,St,3)}},{repeat:!0}),F=(S,B,Z)=>jn(128,128,(St,Vt)=>{let Zt=Ii(Z);St.fillStyle=S,St.fillRect(0,0,Vt,Vt);for(let se=0;se<3500;se++)St.fillStyle=B[Math.floor(Zt()*B.length)],St.fillRect(Zt()*Vt,Zt()*Vt,1+Zt()*1.5,1+Zt()*1.5)},{repeat:!0}),lt=F("#cdc2ae",["#e6dccb","#a99b86","#bfb09a","#8f8270"],3),bt=F("#565f6b",["#79828d","#3c434c","#8b939c","#4a525c"],4),st=F("#edebe5",["#f6f4ef","#e2dfd7","#e8e5de"],5),_t=jn(128,128,(S,B)=>{S.fillStyle="#d8d3c7",S.fillRect(0,0,B,B),S.strokeStyle="#b8b2a5",S.lineWidth=2;for(let Z=0;Z<=B;Z+=B/2)S.beginPath(),S.moveTo(Z,0),S.lineTo(Z,B),S.stroke(),S.beginPath(),S.moveTo(0,Z),S.lineTo(B,Z),S.stroke()},{repeat:!0}),dt=jn(256,192,(S,B,Z)=>{let St=S.createLinearGradient(0,0,0,Z);St.addColorStop(0,"#ffe2ad"),St.addColorStop(.55,"#f4bf73"),St.addColorStop(1,"#c8813e"),S.fillStyle=St,S.fillRect(0,0,B,Z),S.fillStyle="#f7ecd6",S.fillRect(B*.1,Z*.62,B*.46,Z*.2),S.fillStyle="#8a5a36",S.fillRect(B*.1,Z*.52,B*.46,Z*.1),S.fillStyle="#fff3d8",S.beginPath(),S.arc(B*.75,Z*.34,Z*.1,0,Math.PI*2),S.fill(),S.fillStyle="#6d4a30",S.fillRect(B*.72,Z*.44,B*.06,Z*.4),S.fillStyle="#2a2b2d",S.fillRect(0,0,B,7),S.fillRect(0,Z-7,B,7),S.fillRect(0,0,7,Z),S.fillRect(B-7,0,7,Z),S.fillRect(B/2-3,0,6,Z)}),rt=(S,B={})=>Be({color:S,roughness:.85,side:mn,...B}),Pt=rt("#ffffff",{map:st}),Ce=rt("#223044"),Ut=rt("#ffffff",{map:Yt,roughness:.75}),ae=rt("#ffffff",{map:Bt,roughness:.95}),Lt=rt("#ffffff",{map:mt,roughness:.95}),Wt=rt("#ffffff",{map:Tt,roughness:.7}),ye=rt("#8a3b21",{roughness:.7}),ve=rt("#ffffff",{map:$t,roughness:.8}),j=rt("#ffffff",{map:lt}),Rt=rt("#ffffff",{map:bt}),Ct=rt("#ffffff",{map:_t}),zt=rt("#a9a99f"),et=rt("#c9c4b8"),Ht=rt("#2c2e31",{roughness:.5}),ue=rt("#6e2c1f",{roughness:.6}),ie=rt("#4a4e52",{roughness:.6}),Oe=rt("#ddd8cc"),je=rt("#ebe8e0"),nn=rt("#8d3c26"),hr=rt("#9a6a36"),Ps=rt("#56683a"),Hn=rt("#3b5a33"),Xn=rt("#5b4636"),wn=rt("#bd8e78"),_s=rt("#a9763d"),is=rt("#6b4a30"),Kn=rt("#26282b",{roughness:.45,metalness:.5}),na=rt("#c93a24"),ll=rt("#17344d",{roughness:.06,metalness:.45}),fc=Be({color:"#cfeee9",transparent:!0,opacity:.26,roughness:.05,metalness:.1,side:mn,depthWrite:!1}),ia=rt("#8fe0d2",{emissive:"#7fe7d6",emissiveIntensity:.55}),Oi=rt("#ffb24a",{emissive:"#ff9f2e",emissiveIntensity:2.2}),ji=rt("#ffdca0",{emissive:"#ffc46b",emissiveIntensity:1.8}),ss=Be({map:dt,emissive:"#ffffff",emissiveMap:dt,emissiveIntensity:.8,roughness:.25,side:mn}),Mr=new Map,Fi=(S,B)=>{Mr.has(B)||Mr.set(B,[]),Mr.get(B).push(S.index?S.toNonIndexed():S)},Hp=([S,B,Z])=>[S,B,-Z],sa=(S,B,Z,St,Vt,Zt)=>{let se=new es(Z-B,Vt-St);se.translate((B+Z)/2,(St+Vt)/2,-Zt),Fi(se,S)},dc=(S,B,Z,St,Vt,Zt,se)=>{let Ee=new es(St-Z,Zt-Vt);Ee.rotateY(se*Math.PI/2),Ee.translate(B,(Vt+Zt)/2,-(Z+St)/2),Fi(Ee,S)},fs=(S,B,Z,St,Vt,Zt,se=12,Ee=Vt)=>{let Ye=new Wi(Ee,Vt,Zt,se);Ye.translate(B,Z+Zt/2,-St),Fi(Ye,S)},Hi=(S,B,Z,St,Vt,Zt,se)=>{let Ee=new Xi(1,10,7);Ee.scale(Vt,Zt,se),Ee.translate(B,Z,-St),Fi(Ee,S)},cx=(S,B,Z,St,Vt=.5)=>{let Zt=Ii(Math.round(S*97+St*13));for(let se=S+.3;se<B-.1;se+=.55)Hi(Zt()<.7?nn:hr,se,Z+.22,St+(Zt()-.5)*Vt*.4,.38,.3+Zt()*.12,Vt*.55)},Vr=(S,B,Z,St,Vt,Zt=.55)=>{Et(je,S,B,Z,Z+Zt,St,Vt),cx(S,B,Z+Zt,(St+Vt)/2,Vt-St)},ra=(S,B,Z,St,Vt,Zt)=>br([[S,B],[Z,St]],[Vt,Vt],Zt),jt=4.2,Fe=8.4,Qn=.6,ze=Math.min(k(32)+.45,0),ti=6.5,oi=24.5,mi=27.3,hx=38,qe=44.3,ei=36.6,Ve=3.65,In=k(qe),vn=jt+1.4;for(let S=0;S<qe-1e-6;S+=1){let B=Math.min(qe,S+1),Z=k(S),St=k(B);bi(zt,[S,Z,1.2],[B,St,1.2],[B,St,H],[S,Z,H],[[S/2,.6],[B/2,.6],[B/2,-.4],[S/2,-.4]]),bi(zt,[S,U,H],[B,U,H],[B,St,H],[S,Z,H])}bi(zt,[0,U,1.2],[0,U,H],[0,k(0),H],[0,k(0),1.2]),Et(Ce,0,ti,U,.38,1,8.5),Et(Pt,0,ti,.38,3.95,1,8.5,4),Et(et,-.05,ti+.05,3.95,jt,.95,8.5),Et(j,0,ti,jt,jt+.02,1,8.5);for(let S of[1.85,4.65])sa(ss,S-1.1,S+1.1,.95,3,.99),Et(Ht,S-1.16,S+1.16,.89,.95,.94,1),Et(Ht,S-1.16,S+1.16,3,3.06,.94,1);Gr(3.25,2.1,.97,.12,.32),Gr(.35,2.1,.97,.12,.32),Gr(ti-.35,2.1,.97,.12,.32),dc(ss,-.01,4.2,6.4,1,2.9,-1),ra(0,1.02,ti,1.02,jt,1.05),ra(.02,1,.02,8.5,jt,1.05),ra(ti-.02,1,ti-.02,4.6,jt,1.05),fs(je,1.5,jt,2.6,.78,.5,24),Hi(nn,1.5,jt+.75,2.6,.62,.36,.62),pi(3.6,jt,2.2,Kn),pi(4.6,jt,2.5,Kn),Xs(4.1,jt,3.2,.3),Et(ae,ti,oi,U,Qn,1.2,4.6,3),Et(Ct,ti,oi,Qn,Qn+.04,1.75,4.6),Et(ae,ti,oi,Qn,Qn+1.05,1.2,1.75,3),Et(et,ti-.05,oi,Qn+1.05,Qn+1.15,1.15,1.8);let Ou=(oi-ti)/5;for(let S=0;S<5;S++){let B=ti+(S+.5)*Ou;sa(ss,B-1.15,B+1.15,Qn+.08,Qn+2.6,4.52),Et(Ht,B-1.2,B+1.2,Qn+2.6,Qn+2.68,4.5,4.56),Et(Ht,B-.03,B+.03,Qn+.08,Qn+2.6,4.49,4.53),pi(B-.75,Qn,3),pi(B+.75,Qn,3),Xs(B,Qn,2.6,.28),S&&Et(ae,ti+S*Ou-.2,ti+S*Ou+.2,Qn,Qn+1.75,1.75,4.5,3)}Et(Pt,ti,oi,Qn,3.9,4.6,10.5,4),Et(Ut,ti,oi,Qn,3.62,4.52,4.6),bi(Ut,[ti,3.85,4.6],[oi,3.85,4.6],[oi,3.62,3],[ti,3.62,3],[[0,0],[9,0],[9,.8],[0,.8]]),Et(is,ti,oi,3.44,3.64,2.95,3.05),Et(Oi,ti,oi,3.4,3.45,2.98,3.06),Et(et,ti,oi,3.9,jt,4.45,10.5);let pc=k(25.9),Fu=Math.ceil((jt-pc)/.165),ux=(jt-pc)/Fu,Bu=1.3+Fu*.28;for(let S=0;S<Fu;S++){let B=1.3+S*.28,Z=pc+(S+1)*ux;Et(Oe,oi+.4,mi-.4,U,Z,B,B+.28),Et(Oi,oi+.4,mi-.4,Z-.07,Z-.035,B-.02,B+.01),Et(Pt,oi,oi+.4,U,Z+.95,B,B+.28,4),Et(Pt,mi-.4,mi,U,Z+.18,B,B+.28,4)}br([[mi-.2,1.3],[mi-.2,Bu]],[pc+.18,jt+.18],.95),Et(Pt,oi-.3,oi+.4,k(24.6)-.2,Qn+2.3,.3,1.3,4),Et(Pt,mi-.4,mi+.3,k(27.4)-.2,Qn+2.3,.3,1.3,4),Et(et,oi-.35,oi+.45,Qn+2.3,Qn+2.4,.25,1.35),Et(et,mi-.45,mi+.35,Qn+2.3,Qn+2.4,.25,1.35);let ur=[29,30.8],mc=Math.max(0,Math.ceil((ze-k(29.9))/.16)),fx=mc?(ze-k(29.9))/mc:0,dx=1.2+mc*.3;Et(ae,mi,ur[0],U,ze,1.2,5.6,3),Et(ae,ur[1],ei,U,ze,1.2,5.6,3),Et(ae,ur[0],ur[1],U,ze,dx,5.6,3);for(let S=0;S<mc;S++){let B=1.2+S*.3;Et(Oe,ur[0],ur[1],U,k(29.9)+(S+1)*fx,B,B+.3)}Et(Ct,mi,ei,ze,ze+.04,1.75,5.6),Et(ae,mi,ur[0],ze,ze+.85,1.2,1.7,3),Et(ae,ur[1],ei-.9,ze,ze+.85,1.2,1.7,3),Et(et,mi,ur[0],ze+.85,ze+.95,1.15,1.75),Et(et,ur[1],ei-.9,ze+.85,ze+.95,1.15,1.75),Et(Pt,mi,qe,ze,3.9,5.6,12.5,4),Et(Ut,mi,ei,ze,3.9,5.52,5.6);let gc=Math.min(3.5,3.6-ze-.2);for(let[S,B]of[[27.9,31.3],[31.9,35.9]]){sa(ss,S,B,ze+.05,ze+gc,5.5),Et(Ht,S-.05,B+.05,ze+gc,ze+gc+.07,5.47,5.53);for(let Z=S+(B-S)/3;Z<B-.1;Z+=(B-S)/3)Et(Ht,Z-.03,Z+.03,ze+.05,ze+gc,5.46,5.5)}for(let S of[32.3,33.1,33.9])fs(Kn,S,ze,4.9,.03,.9,5),Hi(na,S,ze+1.05,4.9,.28,.34,.28);Et(ie,mi,ei,3.9,jt+.05,5.42,5.6),Et(Oi,mi,ei,3.86,3.9,5.44,5.52),Et(ae,0,ti,U,jt,8.5,X,3),Et(ae,ti,oi,U,jt,10.5,X,3),Et(ae,oi,mi,U,jt,Bu,X,3),Et(ae,mi,hx,U,jt,12.5,X,3),Et(j,0,4,jt,jt+.03,8.5,14.8);let qn=[4,18.5],sn=[5.2,14.2],qs=7.8,Vp=2.6,Ls=(sn[0]+sn[1])/2,Is=qs+Vp,cl=Vp/((sn[1]-sn[0])/2),Cn=.6,hl=.35,Gp=S=>Is-cl*(S-Ls),vo=Ls+(Is-Fe)/cl,ui=[9.9,13.1],ds=[vo+.2,vo+3.4],zu=ds[1]+.2;Vr(ti+.1,qn[1]-.1,jt,4.5,5.15,.5),Et(Pt,qn[0],qn[1],jt,qs,sn[0],sn[1],4);for(let S=0;S<4;S++){let B=qn[0]+(S+.5)*(qn[1]-qn[0])/4;sa(ss,B-1.3,B+1.3,jt+.45,jt+2.85,sn[0]-.02),Et(ue,B-1.42,B+1.42,jt+.33,jt+.45,sn[0]-.08,sn[0]),Et(ue,B-1.42,B+1.42,jt+2.85,jt+2.97,sn[0]-.08,sn[0]),Et(ue,B-1.42,B-1.3,jt+.45,jt+2.85,sn[0]-.08,sn[0]),Et(ue,B+1.3,B+1.42,jt+.45,jt+2.85,sn[0]-.08,sn[0]),Et(Ht,B-.03,B+.03,jt+.45,jt+2.85,sn[0]-.06,sn[0]-.02),Et(Ht,B-1.3,B+1.3,jt+2.2,jt+2.25,sn[0]-.06,sn[0]-.02),S<3&&Gr(qn[0]+(S+1)*(qn[1]-qn[0])/4,jt+1.9,sn[0]-.03,.12,.34)}Et(ue,qn[0],qn[1],qs-.5,qs-.12,sn[0]-.08,sn[0]),Et(Oi,qn[0],qn[1],qs-.12,qs-.06,sn[0]-.12,sn[0]-.02),dc(ss,qn[0]-.01,8.6,10.8,jt+.8,jt+2.6,-1);{let S=qs-cl*Cn,B=qn[0]-hl,Z=qn[1]+hl,St=(Z-B)/2,Vt=Math.hypot(Ls-sn[0]+Cn,Is-S)/2;bi(Wt,[B,S,sn[0]-Cn],[Z,S,sn[0]-Cn],[Z,Is,Ls],[B,Is,Ls],[[0,Vt],[St,Vt],[St,0],[0,0]]),bi(Wt,[Z,S,sn[1]+Cn],[B,S,sn[1]+Cn],[B,Is,Ls],[Z,Is,Ls],[[St,Vt],[0,Vt],[0,0],[St,0]]),bi(ye,[B,S-.14,sn[0]-Cn],[Z,S-.14,sn[0]-Cn],[Z,S,sn[0]-Cn],[B,S,sn[0]-Cn]),bi(ye,[Z,S-.14,sn[1]+Cn],[B,S-.14,sn[1]+Cn],[B,S,sn[1]+Cn],[Z,S,sn[1]+Cn]);let Zt=new Wi(.17,.17,Z-B+.3,10);Zt.rotateZ(Math.PI/2),Zt.translate((B+Z)/2,Is+.06,-Ls),Fi(Zt,ye);for(let[se,Ee]of[[B-.1,-1],[Z+.1,1]]){let Ye=new Mi(.7,.24,.3);Ye.rotateZ(Ee*.55),Ye.translate(se+Ee*.12,Is+.25,-Ls),Fi(Ye,ye)}for(let se of qn){lx(Pt,[se,qs,sn[0]],[se,qs,sn[1]],[se,Is,Ls]);for(let[Ee,Ye]of[[sn[0]-Cn,Ls],[sn[1]+Cn,Ls]]){let Ge=qs-cl*Cn,cn=se===qn[0]?-hl:hl;bi(ye,[se+cn,Ge,Ee],[se+cn,Is,Ye],[se+cn,Is+.2,Ye],[se+cn,Ge+.2,Ee])}for(let Ee of[sn[0]-Cn,sn[1]+Cn]){let Ye=new Mi(.28,.5,.28),Ge=se===qn[0]?-1:1;Ye.rotateZ(Ge*.5),Ye.translate(se+Ge*(hl+.1),qs-cl*Cn+.25,-Ee),Fi(Ye,ye)}}for(let[se,Ee,Ye]of[[6,10.4,3],[12.6,17,3],[10.4,12.6,1]])for(let Ge=3-Ye;Ge<3;Ge++){let cn=vo-.8*Ge,Mn=cn-.8,Sn=Gp(Mn)+.35;Et(Ut,se,Ee,Gp(cn)-.2,Sn-.05,Mn,cn,1),Et(ve,se-.03,Ee+.03,Sn-.06,Sn,Mn-.02,cn+.05),Et(Oi,se,Ee,Sn-.13,Sn-.08,cn+.01,cn+.05)}for(let se of[8.2,14.8])Gr(se,Fe+.6,vo+.02,.14,.22);Et(ve,qn[0],ui[0],Fe-.3,Fe+.03,vo,sn[1]+Cn),Et(ve,ui[1],qn[1],Fe-.3,Fe+.03,vo,sn[1]+Cn),Et(ve,ui[0],ui[1],Fe-.3,Fe+.03,vo,ds[0]),Et(ll,ui[0],ui[1],Fe-.6,Fe-.08,ds[0],ds[1]),Et(et,ui[0]-.2,ui[1]+.2,Fe-.1,Fe+.06,ds[1],ds[1]+.2),Et(et,ui[0]-.2,ui[0],Fe-.1,Fe+.06,ds[0],ds[1]),Et(et,ui[1],ui[1]+.2,Fe-.1,Fe+.06,ds[0],ds[1]),Vr(7.4,ui[0]-.3,Fe,ds[1]-.6,ds[1]+.9,.6),Vr(ui[1]+.3,15.6,Fe,ds[1]-.6,ds[1]+.9,.6)}let vs=[35.3,37.3];Et(Lt,0,ui[0]-.2,jt,Fe,sn[1]+Cn,X,3),Et(Lt,ui[1]+.2,vs[0],jt,Fe,sn[1]+Cn,X,3),Et(Lt,ui[0]-.2,ui[1]+.2,jt,Fe,zu,X,3),Et(Lt,ui[0]-.2,ui[1]+.2,jt,Fe-.6,sn[1]+Cn,zu,3),Et(Lt,qn[1],20.5,jt,Fe,12.5,sn[1]+Cn,3),Et(j,0,ui[0]-.2,Fe,Fe+.03,sn[1]+Cn,X),Et(j,ui[1]+.2,vs[0],Fe,Fe+.03,sn[1]+Cn,X),Et(j,ui[0]-.2,ui[1]+.2,Fe,Fe+.03,zu,X),Et(j,qn[1],20.5,Fe,Fe+.03,12.5,sn[1]+Cn),Et(ve,15.8,18.3,Fe+.02,Fe+.05,sn[1]+Cn,X-1),ra(0,sn[1]+Cn+.02,qn[0],sn[1]+Cn+.02,Fe,1.05);{for(let Z of[-1,1])for(let St of[-1,1]){let Vt=new Mi(.06,2.3,.06);Vt.rotateX(St*.18),Vt.translate(2.4+Z*1,Fe+1.1,-(19.5+St*.2)),Fi(Vt,Kn)}Et(Kn,2.4-1.05,2.4+1.05,Fe+2.2,Fe+2.26,19.5-.05,19.5+.05),bi(ie,[2.4-1.2,Fe+2.35,19.5-.8],[2.4+1.2,Fe+2.35,19.5-.8],[2.4+1.2,Fe+2.1,19.5+.8],[2.4-1.2,Fe+2.1,19.5+.8]),Et(ie,2.4-.8,2.4+.8,Fe+.55,Fe+.7,19.5-.25,19.5+.25)}Xs(6.5,Fe,21.5,.45),pi(5.8,Fe,21.5,Kn),pi(7.2,Fe,21.5,Kn),Et(ve,qn[1],oi,jt,jt+.05,4.6,12.5),Et(ve,oi,mi,jt,jt+.05,Bu,12.5),Et(ve,mi,qe,jt,jt+.05,5.6,12.5),Et(ve,ei,qe,jt,jt+.05,Ve,5.6),ra(qn[1],4.62,oi,4.62,jt,1.05),br([[mi,5.62],[ei,5.62],[ei,Ve+.02],[qe-.02,Ve+.02],[qe-.02,12.5]],[jt,jt,jt,jt,jt],1.05);{fs(Xn,21.6,jt,9.3,.16,1.6,8,.2);let Z=new Wi(.09,.13,1.4,6);Z.rotateZ(.7),Z.translate(21.6+.45,jt+1.7,-9.3),Fi(Z,Xn);for(let[St,Vt,Zt,se]of[[-.6,1.2,.1,1],[.5,1.7,-.1,1.15],[1.2,2.25,.2,.9],[-.1,2.45,0,.95],[.3,3,.05,.7]])Hi(Hn,21.6+St,jt+Vt,9.3+Zt,se,.22,se*.8);Et(Pt,21.6-1.3,21.6+1.3,jt,jt+.4,9.3-1.3,9.3+1.3,4),Hi(nn,21.6+.9,jt+.55,9.3+.9,.5,.3,.45),Hi(hr,21.6-.8,jt+.55,9.3+.8,.45,.28,.4)}Et(Rt,23.5,33.5,jt+.03,jt+.08,9.1,11.2,1.5);for(let S of[25.2,28.6,32])for(let B of[9.4,10.2,11])Et(Ct,S-.45,S+.45,jt+.05,jt+.11,B-.28,B+.28,1);Vr(19,22.8,jt,11.4,12.3),Vr(24.6,28.4,jt+.02,11.55,12.3),Vr(30.2,33.8,jt+.02,11.55,12.3);for(let S of[26.2,31.2])Et(wn,S,S+1.7,jt+.05,jt+.5,7.25,7.7,1);{let S=new Wi(.62,.72,.1,9);S.translate(28.9,jt+.72,-7.5),Fi(S,is),fs(is,28.9,jt+.05,7.5,.18,.67,7)}Xs(34.6,jt+.05,8.2,.4),pi(33.9,jt+.05,8.2,Kn),pi(35.3,jt+.05,8.2,Kn),Xs(36.7,jt+.05,10.2,.4),pi(36,jt+.05,10.2,Kn),pi(37.4,jt+.05,10.2,Kn),Xs(41.3,jt+.05,8.4,.45),pi(40.6,jt+.05,8.4,Kn),pi(42,jt+.05,8.4,Kn),Xs(39.2,jt+.05,5,.4),pi(38.5,jt+.05,5,Kn),pi(39.9,jt+.05,5,Kn);let Vi=[20.5,35],ni=[12.5,18],Wr=7.6;Et(Pt,Vi[0],Vi[1],jt,Wr,ni[0],ni[1],4),Et(ie,Vi[0],Vi[1],jt,jt+.14,ni[0]-.06,ni[0]);for(let[S,B]of[[21.3,23.9],[25.5,28.1],[29.3,33.3]])sa(ss,S,B,jt+.08,jt+2.75,ni[0]-.02),Et(Ht,S-.06,B+.06,jt+2.75,jt+2.83,ni[0]-.07,ni[0]),Et(Ht,S-.06,S,jt+.08,jt+2.75,ni[0]-.07,ni[0]),Et(Ht,B,B+.06,jt+.08,jt+2.75,ni[0]-.07,ni[0]),Et(Ht,(S+B)/2-.03,(S+B)/2+.03,jt+.08,jt+2.75,ni[0]-.06,ni[0]-.02);for(let S of[24.7,28.7,34.1])Gr(S,jt+1.3,ni[0]-.03,.06,1.3);Et(ie,Vi[0]-.3,Vi[1]+.3,Wr,Fe,ni[0]-1,ni[1]+.2),Et(Oi,Vi[0]-.3,Vi[1]+.3,Wr-.05,Wr,ni[0]-1,ni[0]-.94),Et(Oi,Vi[0]-.3,Vi[0]-.24,Wr-.05,Wr,ni[0]-1,ni[1]);for(let S=Vi[0]+1;S<Vi[1];S+=2.4)Et(ji,S-.09,S+.09,Wr-.03,Wr,ni[0]-.62,ni[0]-.44);Et(j,Vi[0],Vi[1],Fe,Fe+.03,ni[0]-1,ni[1]);{let S=[[qn[1],12.52],[Vi[0]-.3,12.52]];for(let B=1;B<=8;B++){let Z=B/8*Math.PI/2;S.push([Vi[0]-.3+2.2*Math.sin(Z),ni[0]-.98+1*Math.cos(Z)])}S.push([Vi[1]+.3,ni[0]-.98]),br(S,S.map(()=>Fe),1.05)}Xs(24,Fe+.03,14.5,.45),pi(23.3,Fe+.03,14.5,Kn),pi(24.7,Fe+.03,14.5,Kn),Xs(30,Fe+.03,15.2,.45),pi(29.3,Fe+.03,15.2,Kn),pi(30.7,Fe+.03,15.2,Kn);let px=rt("#34363a",{roughness:.95}),Wp=rt("#e9e7df",{roughness:.8}),mx=rt("#2b3440"),Xp=rt("#a8a39a",{roughness:.95}),gx=rt("#bdb2a0",{roughness:.95}),xx=rt("#ddd6c8",{roughness:.8}),ku=rt("#c9cdd1",{roughness:.35,metalness:.12}),Hu=rt("#1f262c",{roughness:.1,metalness:.3}),Vu=rt("#18191b"),qp=rt("#f2f3f1",{roughness:.4}),yx=rt("#3f7dff",{emissive:"#3d78ff",emissiveIntensity:1.6}),Yp=rt("#4c3a2c",{roughness:1}),_x=rt("#2e4b2c",{roughness:.95}),$p=rt("#3a5b35",{roughness:.95}),vx=rt("#4a6c3f",{roughness:.95}),Zp=rt("#5d5a55",{roughness:.7}),Mx=rt("#a8743f",{roughness:.6}),Jp=rt("#eeebe4"),bx=rt("#6c6a66",{roughness:.9}),Sx=rt("#5f7a3e",{roughness:1}),Ex=rt("#b9bbb8",{roughness:.5}),jp=rt("#d2311f",{emissive:"#8a150a",emissiveIntensity:.55,roughness:.6}),Kp=rt("#e67a2c",{emissive:"#8a3a0c",emissiveIntensity:.5,roughness:.6}),wx=rt("#e8c74c",{emissive:"#7d6414",emissiveIntensity:.45,roughness:.6}),ul=(S,B,Z,St,Vt=St)=>{let Zt=new G(B[0],B[1],-B[2]),se=new G(Z[0],Z[1],-Z[2]),Ee=se.clone().sub(Zt),Ye=Ee.length(),Ge=new Wi(Vt,St,Ye,7);Ge.translate(0,Ye/2,0),Ge.applyQuaternion(new gs().setFromUnitVectors(new G(0,1,0),Ee.normalize())),Ge.translate(Zt.x,Zt.y,Zt.z),Fi(Ge,S)},Gu=(S,B=0)=>Be({map:S,roughness:.55,emissive:B?"#ffffff":"#000000",emissiveMap:B?S:null,emissiveIntensity:B,side:mn}),Wu=(S,B,Z,St,Vt,Zt,{emissive:se=0}={})=>{let Ee=new Ze(new es(Z-B,Vt-St),Gu(S,se));return Ee.position.set((B+Z)/2,(St+Vt)/2,-Zt+.01),Q.add(Ee),Ee},Qp=(S,B,Z,St,Vt,Zt,{emissive:se=0}={})=>{let Ee=new Ze(new es(St-Z,Zt-Vt),Gu(S,se));return Ee.rotation.y=Math.PI/2,Ee.position.set(B,(Vt+Zt)/2,-(Z+St)/2),Q.add(Ee),Ee},Xu='"Xingkai SC","STXingkai","Kaiti SC","STKaiti","KaiTi",serif',Si=S=>k(S)+.03,xc=In+3.3,Ds=jt-.9,ii=12.5,Bi=19.9,qu=Math.max(1,Math.ceil((ze-In)/.165)),tm=(ze-In)/qu,yc=.38,Us=qe-qu*yc;Et(Pt,ei,qe,ze,3.9,Ve,5.6,4),Et(ae,ei,qe-.42,U,ze,Ve,5.6,3),Et(Lt,ei,qe-.01,U,ze+.06,Ve-.08,Ve,2),Et(Ut,ei,qe,ze+.06,3.9,Ve-.08,Ve,1),Et(Ut,ei-.08,ei,ze,3.9,Ve,5.6,1);{let S=Us+.35,B=qe-1.35;sa(ss,S,B,ze+.45,ze+2.85,Ve-.1);for(let[Z,St,Vt,Zt]of[[S-.15,B+.15,ze+.3,ze+.45],[S-.15,B+.15,ze+2.85,ze+3],[S-.15,S,ze+.3,ze+3],[B,B+.15,ze+.3,ze+3],[(S+B)/2-.05,(S+B)/2+.05,ze+.45,ze+2.85]])Et(Mx,Z,St,Vt,Zt,Ve-.17,Ve-.08);Et(Ht,S-.25,B+.25,ze+.2,ze+3.1,Ve-.1,Ve-.08);for(let Z of[ei+.8,qe-.6])Et(ji,Z-.03,Z+.03,ze+1.2,ze+2.6,Ve-.12,Ve-.08)}dc(ss,ei-.09,Ve+.35,Ve+1.45,ze+.05,ze+2.55,-1),Et(Ht,ei-.12,ei-.08,ze+2.55,ze+2.65,Ve+.3,Ve+1.5),Wu(jn(128,72,(S,B,Z)=>{S.fillStyle="#1d3f6e",S.fillRect(0,0,B,Z),S.fillStyle="#fff",S.font='600 18px "PingFang SC",sans-serif',S.textAlign="center",S.fillText("\u51E4\u5F62\u65B0\u6751",B/2,28),S.font='700 28px "PingFang SC",sans-serif',S.fillText("19",B/2,62)}),qe-.55,qe-.2,ze+.1,ze+.32,Ve-.1),Et(ie,ei,qe,3.9,jt+.05,Ve-.35,Ve),Et(Jp,ei,qe,3.88,3.9,Ve-.33,Ve),Et(Oi,ei,qe,3.84,3.88,Ve-.35,Ve-.3);for(let S=0;S<qu;S++){let B=qe-S*yc,Z=B-yc,St=In+(S+1)*tm;Et(Xp,Z,B+.02,U,St,1.75,Ve,1),Et(Ht,Z,Z+.025,St-.03,St+.004,1.75,Ve)}Et(xx,ei,Us,ze,ze+.04,1.75,Ve,1),Et(ae,ei,Us,U,ze,1.75,Ve,3);{let S=Z=>Z<=Us?ze+.9:In+(Math.floor((qe-Z)/yc)+1)*tm+.9,B=Ii(733);for(let Z=ei-.9;Z<qe-.01;Z+=.62){let St=Math.min(qe,Z+.6),Vt=S(Math.min(Z+.3,qe-.01))+(B()-.5)*.06;Et(B()<.5?gx:Xp,Z,St,U,Vt,1.2,1.75,1),Et(et,Z-.01,St+.01,Vt,Vt+.07,1.18,1.77)}for(let[Z,St]of[[Us-.8,1],[Us+.5,.8],[Us+2.6,1],[qe-.9,.8]]){let Vt=S(Z)+.07;fs(Zp,Z,Vt,1.48,.16*St,.32*St,10,.12*St),Hi(Zp,Z,Vt+.42*St,1.48,.13*St,.15*St,.13*St)}}{let S=Us-1.45;Et(Pt,S,S+.55,ze,ze+1.35,Ve-.6,Ve-.05,4),Et(ji,S+.04,S+.51,ze+1.35,ze+1.8,Ve-.56,Ve-.09),Et(Ht,S,S+.55,ze+1.8,ze+1.86,Ve-.6,Ve-.05);for(let B of[.14,.27,.4])Et(Ht,S+B,S+B+.02,ze+1.36,ze+1.79,Ve-.61,Ve-.59);Et(je,S+.65,Us,ze,ze+.4,Ve-.55,Ve-.05);for(let B=S+.8;B<Us-.1;B+=.33)Hi(Ps,B,ze+.72,Ve-.3,.3,.38,.26);fs(Xn,Us-.35,ze+.4,Ve-.3,.05,1.4,6);for(let[B,Z]of[[0,1.9],[.2,1.6],[-.2,1.7]])Hi(Ps,Us-.35+B,ze+Z,Ve-.3,.35,.45,.3)}Et(mx,qe-.4,qe,U,In+1.25,Ve,12.5),Et(Pt,qe-.4,qe,In+1.25,ze,Ve,12.5,4),Et(ie,qe-.35,qe+.12,3.9,jt+.05,Ve,12.5),Et(Oi,qe+.08,qe+.13,3.86,3.9,Ve,12.5),Qp(jn(200,250,(S,B,Z)=>{S.fillStyle="#24211e",S.fillRect(0,0,B,Z),S.strokeStyle="#4a443c",S.lineWidth=4,S.strokeRect(6,6,B-12,Z-12),S.fillStyle="#d8b56a",S.font=`70px ${Xu}`,S.textAlign="center",S.textBaseline="middle",S.fillText("\u5C45",B*.4,Z*.24),S.fillText("\u4E4B",B*.62,Z*.5),S.fillText("\u6797",B*.42,Z*.76),S.font="10px sans-serif",S.fillText("JU ZHI LIN",B*.24,Z*.5)}),qe+.02,Ve+.3,Ve+1.2,In+1.75,In+2.85),Et(ie,qe,qe+.16,In+2.95,In+3.07,Ve+.6,Ve+.9);for(let[S,B]of[[Ve+2,Ve+4.2],[Ve+4.8,Ve+6.4]]){dc(ss,qe+.01,S,B,In+2.4,In+4.7,1);for(let[Z,St,Vt,Zt]of[[S-.06,B+.06,In+2.34,In+2.4],[S-.06,B+.06,In+4.7,In+4.76],[S-.06,S,In+2.4,In+4.7],[B,B+.06,In+2.4,In+4.7],[(S+B)/2-.03,(S+B)/2+.03,In+2.4,In+4.7]])Et(Ht,qe,qe+.07,Vt,Zt,Z,St)}for(let S of[Ve+1.6,Ve+4.5,Ve+6.8])Et(ji,qe,qe+.05,In+2.6,In+4.2,S-.03,S+.03);Et(qp,qe,qe+.3,In+2.5,In+3.05,Ve+7.3,Ve+7.95),Qp(jn(96,64,(S,B,Z)=>{S.fillStyle="#e9eae7",S.fillRect(0,0,B,Z),S.fillStyle="#55585a",S.beginPath(),S.arc(B*.42,Z/2,Z*.4,0,Math.PI*2),S.fill(),S.strokeStyle="#e9eae7",S.lineWidth=2;for(let St=4;St<Z*.4;St+=4)S.beginPath(),S.arc(B*.42,Z/2,St,0,Math.PI*2),S.stroke()}),qe+.31,Ve+7.32,Ve+7.93,In+2.52,In+3.03),Et(Ex,qe,qe+.2,In+.85,In+1.95,Ve+7.4,Ve+8),fs(Pt,qe+.08,U,Ve+.1,.055,jt-U-.3,8);let em=S=>[(S[0]-b[0])*w[0]+(S[1]-b[1])*w[1],(S[0]-b[0])*L[0]+(S[1]-b[1])*L[1]],Tx=S=>{let B=-1e9;for(let Z of t.roads)if(!["footway","path","steps","pedestrian"].includes(Z.kind))for(let St=1;St<Z.pts.length;St++){let Vt=em(Z.pts[St-1]),Zt=em(Z.pts[St]);if((Vt[0]-S)*(Zt[0]-S)>0||Vt[0]===Zt[0])continue;let se=Vt[1]+(Zt[1]-Vt[1])*(S-Vt[0])/(Zt[0]-Vt[0]);se>-10&&se<8&&(B=Math.max(B,se+Z.width/2))}return B},_c=S=>Math.max(H,Tx(S)-.3);for(let S=qe;S<N-1e-6;S+=.5){let B=Math.min(N,S+.5),Z=_c(S),St=_c(B);bi(px,[S,Si(S),ii],[B,Si(B),ii],[B,Si(B),St],[S,Si(S),Z],[[S/2,ii/2],[B/2,ii/2],[B/2,St/2],[S/2,Z/2]]),bi(zt,[S,U,Z],[B,U,St],[B,Si(B),St],[S,Si(S),Z])}bi(zt,[N,U,_c(N)],[N,U,ii],[N,Si(N),ii],[N,Si(N),_c(N)]);let fl=[44.6,47.2,49.8,52.4,55,57.6],oa=ii-5.3,_i=fl[1];for(let S of fl)bi(Wp,[S-.06,Si(S)+.02,ii-.05],[S+.06,Si(S)+.02,ii-.05],[S+.06,Si(S)+.02,oa],[S-.06,Si(S)+.02,oa]);for(let S=fl[0]-.06;S<fl.at(-1)+.06-1e-6;S+=.5){let B=Math.min(fl.at(-1)+.06,S+.5);bi(Wp,[S,Si(S)+.02,oa+.06],[B,Si(B)+.02,oa+.06],[B,Si(B)+.02,oa-.06],[S,Si(S)+.02,oa-.06])}{let S=_i+1.3,B=.95,Z=ii-.4,St=Z-4.7,Vt=Si(S);Et(ku,S-B,S+B,Vt+.34,Vt+1,St,Z),Et(ku,S-B+.04,S+B-.04,Vt+.5,Vt+.98,St-.02,St+.3),Et(Hu,S-B+.1,S+B-.1,Vt+1,Vt+1.56,St+1.45,Z-.5),Et(ku,S-B+.14,S+B-.14,Vt+1.56,Vt+1.64,St+1.5,Z-.55),bi(Hu,[S-B+.1,Vt+1,St+.85],[S+B-.1,Vt+1,St+.85],[S+B-.14,Vt+1.56,St+1.45],[S-B+.14,Vt+1.56,St+1.45]),Et(Oi,S-B+.2,S+B-.2,Vt+.84,Vt+.88,St-.03,St);for(let se of[S-B+.04,S+B-.04])for(let Ee of[St+.95,Z-.95]){let Ye=new Wi(.37,.37,.26,16);Ye.rotateZ(Math.PI/2),Ye.translate(se,Vt+.37,-Ee),Fi(Ye,Vu)}let Zt=Si(_i);Et(qp,_i-.3,_i+.3,Zt+.45,Zt+1.2,ii-.28,ii),Et(Hu,_i-.1,_i+.1,Zt+.88,Zt+1.06,ii-.3,ii-.28),Et(yx,_i-.26,_i-.22,Zt+.52,Zt+1.1,ii-.3,ii-.28),ul(Pt,[qe,Si(qe)+.14,ii-.08],[_i-.3,Zt+.14,ii-.08],.045),ul(Vu,[_i+.22,Zt+.52,ii-.3],[_i+.55,Zt+.08,ii-.9],.02),ul(Vu,[_i+.55,Zt+.08,ii-.9],[S-B,Vt+.8,Z-.7],.02)}let Ms=ii+.32,Mo=ii+.58;Et(ae,qe,N,U,xc,ii,Ms,2.4),Et(et,qe,N,xc,xc+.08,ii-.05,Ms),Et(ae,qe,N,xc,Ds,Ms,Mo,2.4),Et(Pt,qe,N,Ds,vn+.1,Ms,Mo,4),Et(et,qe,N,vn+.1,vn+.18,Ms-.04,Mo+.04),br([[38,12.52],[qe,12.52],[qe,Mo+.02],[N,Mo+.02]],[vn+.1,vn+.1,vn+.1,vn+.1],1.05);{Et(ie,_i-1.85,_i+1.85,Ds+.62,Ds+1.72,Ms-.1,Ms),Wu(jn(512,176,(S,B,Z)=>{S.fillStyle="#141414",S.fillRect(0,0,B,Z),S.strokeStyle="#3a3a3a",S.lineWidth=6,S.strokeRect(3,3,B-6,Z-6),S.fillStyle="#fbfbf6",S.shadowColor="#ffffff",S.shadowBlur=10,S.font=`120px ${Xu}`,S.textAlign="center",S.textBaseline="middle",S.fillText("\u5C45\u4E4B\u6797",B/2,Z/2+6)}),_i-1.75,_i+1.75,Ds+.67,Ds+1.67,Ms-.11,{emissive:.9}),Et(ie,_i-2.6,_i+2.6,Ds+.1,Ds+.5,Ms-.06,Ms),Wu(jn(700,52,(S,B,Z)=>{S.fillStyle="#101318",S.fillRect(0,0,B,Z),S.fillStyle="#f5f7ff",S.shadowColor="#bcd0ff",S.shadowBlur=6,S.font='700 30px "PingFang SC",sans-serif',S.textBaseline="middle",S.fillText("173 5664 8281",18,Z/2+1),S.fillStyle="#3a3e46",S.fillRect(262,6,4,Z-12),S.fillStyle="#f5f7ff",S.font='700 32px "PingFang SC",sans-serif',S.fillText("\u9690\u4E8E\u5C71\u6797  \u5F52\u4E8E\u81EA\u7136",290,Z/2+1)}),_i-2.5,_i+2.5,Ds+.13,Ds+.47,Ms-.07,{emissive:1});for(let S of[_i-1.9,_i+1.9])Et(ji,S-.08,S+.08,Ds-.8,Ds-.5,Ms-.06,Ms)}Et(ae,38,qe,U,vn,12.5,Bi,3),Et(Pt,38,qe,jt,vn+.1,12.42,12.5,4),Et(Pt,37.92,38,jt,vn+.1,12.5,14.1,4),Et(ae,vs[0],38,U,vn,15.3,Bi,3),Et(Pt,vs[0],38,jt,vn+.1,15.22,15.3,4),Et(j,vs[0],38,vn,vn+.03,15.3,Bi),Et(j,38,qe,vn,vn+.03,12.5,Bi),Et(ae,qe,N,U,vn,Mo,Bi,3),Et(j,qe,N,vn,vn+.03,Mo,Bi),br([[38,14.1],[38,12.52]],[vn+.1,vn+.1],1.05),br([[vs[0],15.32],[37.2,15.32]],[vn+.1,vn+.1],1.05),Xs(42.2,vn+.03,13.7,.45),pi(41.5,vn+.03,13.7,is),pi(42.9,vn+.03,13.7,is),fs(Kn,43.1,vn+.03,14.9,.03,2.2,6),fs(Jp,43.1,vn+1.2,14.9,.02,1.1,10,.13);for(let[S,B,Z]of[[39,40.8,17.2],[45.4,47.2,19.3]])Et(wn,S,B,vn+.03,vn+.48,Z,Z+.45,1);Xs(51.5,vn+.03,15.6,.45),pi(50.8,vn+.03,15.6,is),pi(52.2,vn+.03,15.6,is),Et(ve,vs[0]-.3,38,jt,jt+.05,12.5,15.3);{let S=Math.max(1,Math.ceil((vn-jt)/.16)),B=(vn-jt)/S,Z=Zt=>[36.4+1.6*(1-Math.cos(Math.PI*Zt/2)),12+2.35*Math.sin(Math.PI*Zt/2)],St=[[],[]],Vt=[];for(let Zt=0;Zt<S;Zt++){let se=Z(Zt/S),Ee=Z((Zt+1)/S),Ye=jt+(Zt+1)*B,Ge=[(se[0]+Ee[0])/2,(se[1]+Ee[1])/2],cn=Math.hypot(Ee[0]-se[0],Ee[1]-se[1]),Mn=new Mi(1.4,Ye-jt+.3,Math.max(.28,cn));Mn.translate(0,-(Ye-jt+.3)/2,0),Mn.rotateY(Math.atan2(Ee[0]-se[0],-(Ee[1]-se[1]))),Mn.translate(Ge[0],Ye,-Ge[1]),Fi(Mn,Oe);let Sn=new Mi(1.36,.035,.03);Sn.rotateY(Math.atan2(Ee[0]-se[0],-(Ee[1]-se[1]))),Sn.translate(se[0],Ye-.06,-se[1]),Fi(Sn,Oi);let Dn=-(Ee[1]-se[1])/cn,Nn=(Ee[0]-se[0])/cn;for(let vi of[0,1])St[vi].push([Ge[0]+(vi?1:-1)*.72*Dn,Ge[1]+(vi?1:-1)*.72*Nn]);Vt.push(Ye)}for(let Zt of[0,1])br(St[Zt],Vt.map(se=>se+.05),1)}for(let[S,B,Z]of[[35.55,13,.7],[35.75,14.2,.9],[36.2,15,.55]])Hi(bx,S,jt+Z*.5,B,Z,Z*.7,Z*.8);Et(Sx,vs[0]-.3,36.2,jt+.05,jt+.08,12.6,15.2),fs(Xn,35.5,jt,14.8,.06,1.6,6),Hi(nn,35.5,jt+1.9,14.8,.55,.6,.5);{let S=Math.max(1,Math.ceil((Fe-vn)/.165)),B=(Fe-vn)/S,Z=.28,St=vs[0]+S*Z;for(let Vt=0;Vt<S;Vt++){let Zt=St-Vt*Z,se=Zt-Z,Ee=vn+(Vt+1)*B;Et(Oe,se,Zt,vn,Ee,18.45,Bi-.02,1),Et(Oi,se-.01,se+.01,Ee-.07,Ee-.04,18.47,Bi-.05)}br([[St,18.43],[vs[0],18.43]],[vn+.05,Fe+.05],1)}Et(Lt,vs[0],N,U,Fe,Bi,X,3),Et(j,vs[0],N,Fe,Fe+.03,Bi,X),ra(vs[0],Bi+.02,N,Bi+.02,Fe,1.05),Vr(37.5,43.9,Fe,Bi+.4,Bi+1.3),Vr(47.7,56,Fe,Bi+.4,Bi+1.3),Gr(45.5,vn+2.6,Bi-.03,.22,.4);{let Z=Ii(1771),St=17,Vt=Fe;fs(Lt,45.8,Vt,21.3,1.1,.35,20),ul(Yp,[45.8,Vt,21.3],[45.8+.35,Vt+St*.86,21.3-.25],.55,.16);let Zt=[[4.8,5.4],[6.6,6],[8.4,5.6],[10.2,4.9],[11.9,4.1],[13.5,3.1],[15,2.1],[16.3,1.1]],se=[];for(let[Ge,cn]of Zt){let Mn=Math.max(3,Math.round(cn*1.7)),Sn=45.8+Ge*.02,Dn=21.3-Ge*.015;for(let Nn=0;Nn<Mn*2;Nn++){let vi=Nn/(Mn*2)*Math.PI*2+Z()*.9,bs=cn*(.25+.6*Z()),Ss=Sn+Math.cos(vi)*bs,Ns=Dn+Math.sin(vi)*bs*.9,Xr=Vt+Ge+(Z()-.3)*.9,rs=cn*(.22+.16*Z())+.55;Hi(Z()<.35?_x:$p,Ss,Xr,Ns,rs,.75+.55*Z(),rs*(.85+.3*Z())),Z()<.5&&Hi(vx,Ss+(Z()-.5)*.8,Xr+.55,Ns+(Z()-.5)*.8,rs*.6,.45+.3*Z(),rs*.55),Ge<12&&Nn%2&&ul(Yp,[Sn,Xr-.3,Dn],[Sn+(Ss-Sn)*.8,Xr-.1,Dn+(Ns-Dn)*.8],.12,.06),Ge<9&&Nn%2&&se.push([Ss-Math.cos(vi)*.6,Xr-.55,Ns-Math.sin(vi)*.6])}Hi($p,Sn,Vt+Ge+.35,Dn,cn*.4,.8,cn*.4)}let Ee=[jp,Kp,wx,jp,Kp];for(let[Ge,cn,Mn]of se)for(let Sn=0,Dn=3+Math.floor(Z()*3);Sn<Dn;Sn++){let Nn=.24+.06*Z();Hi(Ee[Math.floor(Z()*Ee.length)],Ge,cn-.35-Sn*.62,Mn,Nn,Nn*.88,Nn)}let Ye=new Ze(new es(.5,2.2),Gu(jn(96,420,(Ge,cn,Mn)=>{Ge.fillStyle="#f3efe6",Ge.fillRect(0,0,cn,Mn),Ge.fillStyle="#1b1b1b",Ge.font=`62px ${Xu}`,Ge.textAlign="center",Ge.textBaseline="middle",[..."\u65E0\u4E8B\u5C0F\u795E\u4ED9"].forEach((Sn,Dn)=>Ge.fillText(Sn,cn/2,48+Dn*80))})));Ye.position.set(45.8+2.3,Vt+3.4,-(21.3-2.4)),Ye.rotation.y=1.2,Q.add(Ye)}Et(je,13.5,27,Fe,Fe+.45,X-1.3,X-.25);for(let S=13.8;S<26.8;S+=.62)Hi(Ps,S,Fe+.95,X-.78,.42,.55,.42);for(let S of[16,16.9,17.8,18.7])pi(S,Fe+.03,X-2.1,is);Et(Ut,5,27,Fe,12.6,X-.22,X,1),Et(ie,5,27,12.6,12.72,X-.3,X);for(let S=6.5;S<27;S+=3)Gr(S,10.7,X-.25,.22,.42);let nm={left:S=>S<1?k(0):S<sn[1]+Cn?jt:Fe,right:S=>S<ii?Si(N):S<Bi?vn:Fe,back:()=>Fe},Yu=(S,B,Z,St)=>{for(let Vt=1;Vt<B.length;Vt++){let[Zt,se]=[B[Vt-1],B[Vt]],Ee=Z(Zt),Ye=Z(se),Ge=K(Zt[0],Zt[1]),cn=K(se[0],se[1]);if(Math.max(Ge-Ee,cn-Ye)<.05)continue;let Mn=[Zt[0],Math.min(Ee,Ge)-.3,Zt[1]],Sn=[se[0],Math.min(Ye,cn)-.3,se[1]],Dn=[se[0],Math.max(Ye,cn)+.15,se[1]],Nn=[Zt[0],Math.max(Ee,Ge)+.15,Zt[1]],vi=Math.hypot(se[0]-Zt[0],se[1]-Zt[1]),bs=[[0,Mn[1]/3],[vi/3,Sn[1]/3],[vi/3,Dn[1]/3],[0,Nn[1]/3]];St>0?bi(S,Mn,Sn,Dn,Nn,bs):bi(S,Sn,Mn,Nn,Dn,bs);let Ss=-(se[1]-Zt[1])/vi*.2,Ns=(se[0]-Zt[0])/vi*.2;bi(et,[Zt[0]-Ss,Nn[1],Zt[1]-Ns],[se[0]-Ss,Dn[1],se[1]-Ns],[se[0]+Ss,Dn[1],se[1]+Ns],[Zt[0]+Ss,Nn[1],Zt[1]+Ns])}},$u=(S,B,Z=Math.ceil(Math.hypot(B[0]-S[0],B[1]-S[1])/1.25))=>[...Array(Z+1)].map((St,Vt)=>[S[0]+(B[0]-S[0])*Vt/Z,S[1]+(B[1]-S[1])*Vt/Z]);Yu(Lt,$u([0,H],[0,X]),S=>nm.left(S[1]),1),Yu(ae,$u([N,H],[N,X]),S=>nm.right(S[1]),-1),Yu(Lt,$u([0,X],[N,X]),()=>Fe,1);for(let[S,B]of Mr){let Z=0;for(let Ge of B)Z+=Ge.attributes.position.count;let St=new Float32Array(Z*3),Vt=new Float32Array(Z*3),Zt=new Float32Array(Z*2),se=0;for(let Ge of B)St.set(Ge.attributes.position.array,se*3),Vt.set(Ge.attributes.normal.array,se*3),Ge.attributes.uv&&Zt.set(Ge.attributes.uv.array,se*2),se+=Ge.attributes.position.count;let Ee=new An;Ee.setAttribute("position",new Yn(St,3)),Ee.setAttribute("normal",new Yn(Vt,3)),Ee.setAttribute("uv",new Yn(Zt,2)),Ee.computeBoundingSphere();let Ye=new Ze(Ee,S);Ye.castShadow=!S.transparent&&S!==Oi&&S!==ji,Ye.receiveShadow=!S.transparent,Q.add(Ye)}{let S=new Tn,B=Be({color:"#c3302a",emissive:"#8f160f",emissiveIntensity:.55,roughness:.35}),Z=new Ze(new Xi(1.5,24,16),B),St=new Ze(new oo(1.32,3.2,24),B),Vt=new Ze(new Xi(.62,16,12),Be({color:"#fff4dc",emissive:"#ffe3a8",emissiveIntensity:.6}));St.rotation.x=Math.PI,St.position.y=1.6,Z.position.y=3.9,Vt.position.set(0,3.9,1.2),S.add(St,Z,Vt);let Zt=J(25,11);S.position.set(Zt[0],q+15.5,Zt[1]),S.userData={base:q+15.5,head:5.4},wt.add(S),uo=S}Gs.set(g.n,q+15.5+5.4),g.modelNote="\u4E09\u7EF4\u6A21\u578B\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u548C\u822A\u62CD\u56FE\u5EFA\u9020\uFF1A\u4E00\u5C42\u767D\u8272\u8F6C\u89D2\u623F\u3001\u4E94\u95F4\u5E26\u77F3\u5899\u5C0F\u9662\u7684\u5BA2\u623F\u3001\u706F\u5149\u76F4\u68AF\u4E0E\u73BB\u7483\u95E8\u5927\u5802\uFF1B\u4E1C\u5934\u8336\u5BA4\u4E34\u8DEF\u4E00\u9762\u4E3A\u77F3\u6750\u52D2\u811A\u3001\u6728\u9970\u9762\u548C\u6728\u6846\u5927\u7A97\uFF0C\u5165\u6237\u77F3\u9636\u6CBF\u8336\u5BA4\u5411\u897F\u4E0A\u5230\u524D\u9662\uFF0C\u5916\u4FA7\u662F\u5927\u5757\u82B1\u5C97\u5CA9\u6321\u5899\u548C\u5C0F\u77F3\u50E7\u50CF\uFF1B\u8336\u5BA4\u4E1C\u5C71\u5899\u767D\u5899\u6DF1\u84DD\u52D2\u811A\uFF0C\u6302\u201C\u5C45\u4E4B\u6797\u201D\u7AD6\u533E\uFF0C\u9762\u671D\u505C\u8F66\u573A\uFF1B\u505C\u8F66\u573A\u671D\u5357\uFF0C\u4E00\u6392\u8F66\u4F4D\u5782\u76F4\u4E8E\u5317\u4FA7\u4E24\u7EA7\u6BDB\u77F3\u6321\u5899\uFF0C\u8F66\u5934\u671D\u5357\uFF0C\u5145\u7535\u6869\u6302\u5728\u6321\u5899\u4E0A\u3001\u6B63\u4E0A\u65B9\u662F\u53D1\u5149\u62DB\u724C\u201C\u5C45\u4E4B\u6797\u201D\u548C\u201C173 5664 8281\u3000\u9690\u4E8E\u5C71\u6797 \u5F52\u4E8E\u81EA\u7136\u201D\uFF1B\u6321\u5899\u4E0A\u65B9\u662F\u6709\u684C\u6905\u7684\u5E73\u53F0\uFF0C\u7531\u4E8C\u5C42\u6728\u5E73\u53F0\u7ECF\u5F27\u5F62\u706F\u5149\u697C\u68AF\u4E0A\u53BB\uFF0C\u518D\u6CBF\u77F3\u5899\u76F4\u68AF\u4E0A\u5230\u4E09\u5C42\uFF0C\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u957F\u5728\u4E09\u5C42\uFF1B\u4E8C\u5C42\u7EA2\u9676\u74E6\u5761\u9876\u5BA2\u623F\u548C\u5E73\u9876\u767D\u8272\u697C\uFF0C\u524D\u6709\u7F57\u6C49\u677E\u3001\u767D\u8272\u82B1\u6C60\u3001\u783E\u77F3\u6C40\u6B65\u4E0E\u6728\u5E73\u53F0\uFF1B\u4E09\u5C42\u5C4B\u9876\u9732\u53F0\u6709\u74E6\u5C4B\u9762\u4E0A\u7684\u6728\u8D28\u9636\u68AF\u5EA7\u3001\u6C34\u666F\u6C60\u548C\u6728\u683C\u6805\u6321\u5899\u58C1\u706F\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002"}}{let l=t.buildings.find(g=>g.osmId===541482372);if(l){let g=us(...l.rectCenter,"\u767E\u5C81\u5BAB");g.position.y=l.base,g.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let _=l.width,b=l.depth,w=new W,L=[[-_/2-1,-b/2-1],[_/2+1,-b/2-1],[_/2+1,b/2+1],[-_/2-1,b/2+1]],N=[[-_*.14,-b*.2],[_*.14,-b*.2],[_*.14,b*.2],[-_*.14,b*.2]],X=L.map((k,K)=>[(k[0]+N[K][0])*.5,(k[1]+N[K][1])*.5]),H=(k,K)=>[k[0],K,k[1]],U=l.wallHeight+.4,J=U+3.1;for(let k=0;k<4;k++){let K=(k+1)%4;w.quad(H(L[k],U),H(L[K],U),H(X[K],J),H(X[k],J)),w.quad(H(X[k],J),H(X[K],J),H(N[K],U),H(N[k],U)),rn(g,[H(X[k],J+.08),H(X[K],J+.08)],"#4e564c")}w.mesh(ut("#7b8da2",{map:It,side:mn}),g);let q=new W;for(let k=0;k<4;k++){let K=(k+1)%4;q.quad(H(N[k],U-4),H(N[K],U-4),H(N[K],U),H(N[k],U),"#c7c4b4")}q.mesh(ut("#ffffff",{vertexColors:!0,side:mn}),g),Jt(g,0,U-4,0,_*.28,.15,b*.4,be);for(let k of[-1,1])for(let K=1;K<5;K++)Jt(g,0,K*3,k*(b/2+.24),_,.2,.6,be)}}function c1(l,{double:g=!1,roofCol:_="#f0b52e",wallCol:b="#f2b33a"}={}){let w=us(...l.rectCenter,l.name||l.precinct||l.templeGuess||"\u5BFA\u9662");w.userData.buildingId=l.id,w.position.y=l.base,w.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let L=Math.cos(w.rotation.y),N=Math.sin(w.rotation.y),X=(Ut,ae)=>[l.rectCenter[0]+Ut*L+ae*N,l.rectCenter[1]-Ut*N+ae*L],H=l.width/2,U=l.depth/2,J=Math.max(l.wallHeight,g?11:7.5),q=new W,k=new W,K=new W,Q=new W,ct=0;for(let[Ut,ae]of[[-H,-U],[H,-U],[H,U],[-H,U],[0,U],[0,-U]])ct=Math.min(ct,v(...X(Ut*1.1,ae*1.1))-l.base);let gt=.9;xn(q,-H-.6,H+.6,ct-.5,gt,-U-.6,U+.6,"#d8d0bc"),xn(q,-H-.75,H+.75,gt-.12,gt+.05,-U-.75,U+.75,"#c4bba5");for(let Ut=0;Ut<4;Ut++)xn(q,-3.2,3.2,ct-.5,gt-Ut*.22,U+.6+Ut*.38,U+.98+Ut*.38,"#d2cab5");let Bt=1.9,mt=H-Bt,Yt=U-Bt,$t=g?J*.56:J*.86;xn(k,-mt,mt,gt,$t,-Yt,Yt,b);let Tt="#b8332a",F=(Ut,ae,Lt,Wt)=>xn(k,Ut-.28,Ut+.28,Lt,Wt,ae-.28,ae+.28,Tt),lt=Math.max(2,Math.round(2*H/3.4)),bt=Math.max(2,Math.round(2*U/3.4));for(let Ut=0;Ut<=lt;Ut++){let ae=-H+.5+Ut*(2*H-1)/lt;F(ae,-U+.5,gt,$t),F(ae,U-.5,gt,$t)}for(let Ut=1;Ut<bt;Ut++){let ae=-U+.5+Ut*(2*U-1)/bt;F(-H+.5,ae,gt,$t),F(H-.5,ae,gt,$t)}let st=(Ut,ae,Lt,Wt,ye)=>{xn(Q,Ut,ae,ye-.75,ye,Lt,Wt,"#2f6f6c"),xn(Q,Ut-.01,ae+.01,ye-.85,ye-.75,Lt-.01,Wt+.01,"#e2b64a")};st(-H+.2,H-.2,-U+.2,-U+.75,$t),st(-H+.2,H-.2,U-.75,U-.2,$t),st(-H+.2,-H+.75,-U+.2,U-.2,$t),st(H-.75,H-.2,-U+.2,U-.2,$t);let _t=Math.max(3,Math.min(7,Math.round(2*mt/3.4)|1)),dt=2*mt/_t;for(let Ut=0;Ut<_t;Ut++){let ae=-mt+Ut*dt+.25,Lt=-mt+(Ut+1)*dt-.25;xn(Q,ae,Lt,gt+.1,Math.min($t-1,gt+4.2),Yt,Yt+.08,"#8e2a20");for(let Wt=1;Wt<4;Wt++){let ye=gt+.1+Wt*(Math.min($t-1,gt+4.2)-gt-.1)/4;xn(Q,ae,Lt,ye-.04,ye+.04,Yt+.08,Yt+.12,"#d9ad4c")}xn(Q,(ae+Lt)/2-.04,(ae+Lt)/2+.04,gt+.1,Math.min($t-1,gt+4.2),Yt+.08,Yt+.12,"#d9ad4c")}function rt(Ut,ae,Lt,Wt,ye,ve=1.5){let j=Lt+Wt*.48,Rt=Lt+Wt,Ct=Math.max(1,Ut-ae*.62),zt=ae*.5,et=10,Ht=ie=>ve*Math.pow(ie,3),ue=(ie,Oe)=>[ie,Lt+Ht(Math.max(Math.abs(ie)/Ut,Math.abs(Oe)/ae)),Oe];for(let ie of[-1,1])for(let Oe=0;Oe<et;Oe++){let je=-1+2*Oe/et,nn=-1+2*(Oe+1)/et;K.quad(ue(je*Ut,ie*ae),ue(nn*Ut,ie*ae),[nn*Ct,j,ie*zt],[je*Ct,j,ie*zt],ye)}for(let ie of[-1,1])for(let Oe=0;Oe<et;Oe++){let je=-1+2*Oe/et,nn=-1+2*(Oe+1)/et;K.quad(ue(ie*Ut,je*ae),ue(ie*Ut,nn*ae),[ie*Ct,j,nn*zt],[ie*Ct,j,je*zt],ye)}for(let ie of[-1,1])K.quad([-Ct,j,ie*zt],[Ct,j,ie*zt],[Ct+.15,Rt,0],[-Ct-.15,Rt,0],ye);for(let ie of[-1,1])k.tri([ie*Ct,j,-zt],[ie*Ct,j,zt],[ie*Ct,Rt,0],Tt);xn(Q,-Ct-.4,Ct+.4,Rt-.15,Rt+.55,-.32,.32,Or(ye,-.18));for(let ie of[-1,1])xn(Q,ie*(Ct+.1)-.35,ie*(Ct+.1)+.35,Rt,Rt+1.7,-.3,.3,"#c9952e"),xn(Q,ie*(Ct+.1)-(ie>0?.9:-.5),ie*(Ct+.1)+(ie>0?-.5:.9),Rt+1.2,Rt+1.7,-.26,.26,"#c9952e");for(let[ie,Oe]of[[-1,-1],[1,-1],[1,1],[-1,1]])xn(Q,ie*Ut-.18,ie*Ut+.18,Lt+ve-.05,Lt+ve+.45,Oe*ae-.18,Oe*ae+.18,Or(ye,-.22))}let Pt=_,Ce=Math.max(l.roofRise||0,U*.55,3.5);if(g){let Ut=mt-.2,ae=Yt-.2;xn(k,-Ut,Ut,$t,J,-ae,ae,b);for(let zt=0;zt<=lt;zt++){let et=-Ut+zt*2*Ut/lt;xn(k,et-.22,et+.22,$t+1.4,J,ae,ae+.06,Tt),xn(k,et-.22,et+.22,$t+1.4,J,-ae-.06,-ae,Tt)}let Lt=H+1.3,Wt=U+1.3,ye=$t+.2,ve=ye+1.9,j=10,Rt=zt=>1.1*Math.pow(zt,3),Ct=(zt,et)=>[zt,ye+Rt(Math.max(Math.abs(zt)/Lt,Math.abs(et)/Wt)),et];for(let zt of[-1,1])for(let et=0;et<j;et++){let Ht=-1+2*et/j,ue=-1+2*(et+1)/j;K.quad(Ct(Ht*Lt,zt*Wt),Ct(ue*Lt,zt*Wt),[ue*Ut,ve,zt*ae],[Ht*Ut,ve,zt*ae],Pt)}for(let zt of[-1,1])for(let et=0;et<j;et++){let Ht=-1+2*et/j,ue=-1+2*(et+1)/j;K.quad(Ct(zt*Lt,Ht*Wt),Ct(zt*Lt,ue*Wt),[zt*Ut,ve,ue*ae],[zt*Ut,ve,Ht*ae],Pt)}st(-Ut,Ut,ae,ae+.1,J),st(-Ut,Ut,-ae-.1,-ae,J),rt(Ut+1.6,ae+1.6,J,Ce,Pt,1.6)}else rt(H+1.4,U+1.4,$t+.15,Ce,Pt,1.5);q.mesh(ut("#ffffff",{vertexColors:!0}),w),k.mesh(ut("#ffffff",{vertexColors:!0,map:kt,side:mn}),w),K.mesh(ut("#ffffff",{vertexColors:!0,map:It,side:mn}),w),Q.mesh(ut("#ffffff",{vertexColors:!0,side:mn}),w)}for(let l of Nr){let g=t.buildings.find(_=>_.osmId===l);if(g){let _=g.ring,b=g.base-.4,w=3.9,L=g.base+w,N=new W,X=new W,H=0;_.forEach((_t,dt)=>{let rt=_[(dt+1)%_.length];H+=_t[0]*rt[1]-rt[0]*_t[1]});for(let _t=0;_t<_.length;_t++){let dt=_[_t],rt=_[(_t+1)%_.length],Pt=Math.hypot(rt[0]-dt[0],rt[1]-dt[1]);N.quad([dt[0],b,dt[1]],[rt[0],b,rt[1]],[rt[0],L,rt[1]],[dt[0],L,dt[1]],"#f6f7f5",[[0,b/.6],[Pt/.6,b/.6],[Pt/.6,L/.6],[0,L/.6]]);let Ce=(H>0?1:-1)*(rt[1]-dt[1])/Pt*.03,Ut=(H>0?-1:1)*(rt[0]-dt[0])/Pt*.03;N.quad([dt[0]+Ce,b,dt[1]+Ut],[rt[0]+Ce,b,rt[1]+Ut],[rt[0]+Ce,g.base+1.1,rt[1]+Ut],[dt[0]+Ce,g.base+1.1,dt[1]+Ut],"#9aa2a6",[[0,0],[Pt/.6,0],[Pt/.6,1.5/.6],[0,1.5/.6]]);let ae=Ce*12,Lt=Ut*12;X.quad([dt[0]+ae,L,dt[1]+Lt],[rt[0]+ae,L,rt[1]+Lt],[rt[0]+ae,L+.45,rt[1]+Lt],[dt[0]+ae,L+.45,dt[1]+Lt],"#6f7a80")}let U=new W;for(let _t of Qs.triangulateShape(_.map(dt=>new de(dt[0],dt[1])),[]))U.tri(..._t.map(dt=>[_[dt][0],L+.3,_[dt][1]]),"#b9bec0");let J=_[g.front],q=_[(g.front+1)%_.length],k=Math.hypot(q[0]-J[0],q[1]-J[1]),K=(q[0]-J[0])/k,Q=(q[1]-J[1])/k,ct=(H>0?1:-1)*Q,gt=(H>0?-1:1)*K,Bt=document.createElement("canvas");Bt.width=1024,Bt.height=256;let mt=Bt.getContext("2d");mt.fillStyle="#1f5fae",mt.fillRect(0,0,1024,128),mt.fillStyle="#fff",mt.font='bold 84px "PingFang SC","Noto Sans SC",sans-serif',mt.textAlign="center",mt.textBaseline="middle",mt.fillText("\u516C\u5171\u5395\u6240  WC",512,68);let Yt=(_t,dt,rt)=>{mt.fillStyle=dt,mt.fillRect(_t,128,128,128),mt.fillStyle="#fff",mt.beginPath(),mt.arc(_t+64,158,14,0,7),mt.fill(),rt?(mt.beginPath(),mt.moveTo(_t+64,174),mt.lineTo(_t+92,224),mt.lineTo(_t+36,224),mt.fill(),mt.fillRect(_t+52,224,8,22),mt.fillRect(_t+68,224,8,22)):(mt.fillRect(_t+48,174,32,46),mt.fillRect(_t+50,220,11,28),mt.fillRect(_t+67,220,11,28))};Yt(0,"#1f5fae",!1),Yt(128,"#d0342c",!0),mt.font='bold 92px "PingFang SC",sans-serif',mt.fillStyle="#1f5fae",mt.fillText("\u7537",320,194),mt.fillStyle="#d0342c",mt.fillText("\u5973",448,194);let $t=new ns(Bt);$t.colorSpace=On,$t.anisotropy=8;let Tt=new W,F=(_t,dt,rt,Pt,Ce,Ut,ae,Lt)=>{let Wt=J[0]+K*dt+ct*Ut,ye=J[1]+Q*dt+gt*Ut;_t.quad([Wt-K*Pt/2,rt,ye-Q*Pt/2],[Wt+K*Pt/2,rt,ye+Q*Pt/2],[Wt+K*Pt/2,rt+Ce,ye+Q*Pt/2],[Wt-K*Pt/2,rt+Ce,ye-Q*Pt/2],ae,Lt)},lt=Math.min(k*.7,7.5);F(Tt,k/2,g.base+2.75,lt,lt/8,.08,"#ffffff",[[0,.5],[1,.5],[1,1],[0,1]]);for(let[_t,dt]of[[0,.27],[1,.73]]){let rt=k*dt;F(X,rt,g.base,1.5,2.35,.06,"#2f3a40"),F(X,rt,g.base,1.7,.12,.07,"#e9ece9"),F(X,rt-.85,g.base,.12,2.47,.07,"#e9ece9"),F(X,rt+.85,g.base,.12,2.47,.07,"#e9ece9"),F(Tt,rt+(_t?-1.35:1.35),g.base+1.45,.62,.62,.09,"#ffffff",[[_t*.125,0],[_t*.125+.125,0],[_t*.125+.125,.5],[_t*.125,.5]])}F(Tt,k*.27,g.base+2.42,.5,.25,.09,"#ffffff",[[.25,.08],[.375,.08],[.375,.42],[.25,.42]]),F(Tt,k*.73,g.base+2.42,.5,.25,.09,"#ffffff",[[.375,.08],[.5,.08],[.5,.42],[.375,.42]]);let bt=(()=>{let _t=document.createElement("canvas");_t.width=_t.height=64;let dt=_t.getContext("2d");dt.fillStyle="#fff",dt.fillRect(0,0,64,64),dt.fillStyle="#c9cfd2",dt.fillRect(0,0,64,3),dt.fillRect(0,0,3,64);let rt=new ns(_t);return rt.wrapS=rt.wrapT=so,rt.colorSpace=On,rt})(),st=new Tn;st.userData.placeId=pl(Object.keys(pn).find(_t=>pn[_t]===l)),Nt.add(st),ln.push(st),N.mesh(ut("#ffffff",{vertexColors:!0,map:bt,side:mn}),st),X.mesh(ut("#ffffff",{vertexColors:!0,side:mn}),st),U.mesh(ut("#ffffff",{vertexColors:!0,side:mn}),st),Tt.mesh(new cs({map:$t,toneMapped:!1,side:mn,polygonOffset:!0,polygonOffsetFactor:-2}),st)}}{let _=hi(-1372,-25),b=new Tn;b.position.set(-1372,_,-25),b.rotation.y=Math.atan2(10,-37),b.userData.placeId=pl("\u864E\u5F62\u5C71\u8F66\u7AD9"),Nt.add(b),ln.push(b);let w=3,L=2.2,N=3.3,X=ut("#f6f4ee"),H=ut("#2a62c9"),U=ut("#33424a");Jt(b,0,-.6,0,w*2+.6,.6,L*2+.6,ut("#c9c3b3")),Jt(b,0,0,0,w*2,N,L*2,X),Jt(b,0,N,0,w*2+.8,.35,L*2+.8,ut("#d8dcdc")),Jt(b,0,N-.9,L+.03,w*2+.1,.75,.12,H),Jt(b,-.9,.95,L+.02,1.6,1.15,.08,ut("#7fa4b5")),Jt(b,-.9,.9,L+.2,1.9,.08,.4,U),Jt(b,1.25,0,L+.02,1,2.2,.08,U);let J=document.createElement("canvas");J.width=512,J.height=96;let q=J.getContext("2d");q.fillStyle="#2a62c9",q.fillRect(0,0,512,96),q.fillStyle="#fff",q.font='bold 64px "PingFang SC","Noto Sans SC",sans-serif',q.textAlign="center",q.textBaseline="middle",q.fillText("\u552E \u7968 \u5904",256,52);let k=new ns(J);k.colorSpace=On;let K=new Ze(new es(w*2-.4,.62),new cs({map:k,toneMapped:!1}));K.position.set(0,N-.52,L+.1),b.add(K)}for(let l of Jn){let g=l.area>=600,_=l.osmId===609990009?"#D9A93A":l.roofColor;c1(l,{double:g,roofCol:z[_]||_,wallCol:yt[l.wallColor]||l.wallColor||"#f2b33a"})}{let l=t.buildings.find(g=>g.name==="\u4E07\u4F5B\u5854");if(l){let g=us(...l.center,"\u4E07\u4F5B\u5854");g.position.y=l.base;for(let _=0;_<7;_++){let b=6.2-_*.51;we(g,0,_*4.3,0,b,3.5,D);let w=new oo(b+1.4,1.4,8),L=new Ze(w,D);L.position.y=_*4.3+4,g.add(L)}we(g,0,30,0,.36,3,D)}}function h1(l,g=2){let _=l;for(let b=0;b<g&&_.length>2;b++){let w=[_[0]];for(let L=1;L<_.length;L++){let N=_[L-1],X=_[L];w.push([N[0]*.75+X[0]*.25,N[1]*.75+X[1]*.25],[N[0]*.25+X[0]*.75,N[1]*.25+X[1]*.75])}w.push(_.at(-1)),_=w}return _}function u1(l,g){let _=0,b=[];for(let H=1;H<l.length;H++){let U=Math.hypot(l[H][0]-l[H-1][0],l[H][1]-l[H-1][1]);b.push(U),_+=U}let w=Math.max(1,Math.round(_/g)),L=[l[0]],N=0,X=0;for(let H=1;H<w;H++){let U=_*H/w;for(;N<b.length-1&&X+b[N]<U;)X+=b[N],N++;let J=b[N]?(U-X)/b[N]:0,q=l[N],k=l[N+1];L.push([q[0]+(k[0]-q[0])*J,q[1]+(k[1]-q[1])*J])}return L.push(l.at(-1)),L}let Hl=new Map,Vl=8,f1=(l,g)=>Math.floor(l/Vl)+","+Math.floor(g/Vl);function fo(l,g,_,b=-1,w=!1){let L=null,N=_,X=Math.floor(l/Vl),H=Math.floor(g/Vl);for(let U=-1;U<=1;U++)for(let J=-1;J<=1;J++)for(let q of Hl.get(X+U+","+(H+J))||[]){if(q[7]===b)continue;let k=q[2]-q[0],K=q[3]-q[1],Q=k*k+K*K||1,ct=li(((l-q[0])*k+(g-q[1])*K)/Q,0,1),gt=q[0]+k*ct,Bt=q[1]+K*ct,mt=Math.hypot(l-gt,g-Bt);mt<N&&(w||mt<q[6])&&(N=mt,L=[gt,Bt,q[4]+(q[5]-q[4])*ct,q[6],q[7]])}return L}let ou=0,qd=[],Yd=[],d1=(l,g)=>[(l+e/2)/e,1-(g+n/2)/n];function $d(l,g,_,b,w=null,{lift:L=.15,step:N=3,smooth:X=!0,level:H=!0,shoulder:U=2,bridge:J=!1}={}){let q=u1(X?h1(l):l,N).filter((F,lt,bt)=>!lt||Math.hypot(F[0]-bt[lt-1][0],F[1]-bt[lt-1][1])>.05);if(q.length<2)return q;let k=g/2,K=w?Math.min(.6,g*.2):0,Q=q.length,ct=q.map(F=>hi(F[0],F[1]));if(J){let F=dt=>fo(q[dt][0],q[dt][1],8)?.[2]??ct[dt],lt=F(0),bt=F(Q-1),st=0,_t=[0];for(let dt=1;dt<Q;dt++)_t.push(st+=Math.hypot(q[dt][0]-q[dt-1][0],q[dt][1]-q[dt-1][1]));ct=_t.map(dt=>lt+(bt-lt)*dt/(st||1))}else if(H){let F=Math.max(1,Math.round(8/N));ct=ct.map((st,_t)=>{let dt=0,rt=0;for(let Pt=Math.max(0,_t-F);Pt<=Math.min(Q-1,_t+F);Pt++)dt+=ct[Pt],rt++;return dt/rt});let lt=[0];for(let st=1;st<Q;st++)lt.push(lt[st-1]+Math.hypot(q[st][0]-q[st-1][0],q[st][1]-q[st-1][1]));let bt=q.map((st,_t)=>{let dt=_t===0||_t===Q-1,rt=dt?fo(st[0],st[1],k+3,-1,!0):fo(st[0],st[1],k+2);return rt&&(dt||rt[3]>=k+.2)?rt[2]:null});for(let st of Yd){let _t=-1,dt=k+1.5;for(let rt=0;rt<Q;rt++){let Pt=Math.hypot(q[rt][0]-st[0],q[rt][1]-st[1]);Pt<dt&&(dt=Pt,_t=rt)}_t>=0&&bt[_t]==null&&(bt[_t]=st[2])}ct=ct.map((st,_t)=>{if(bt[_t]!=null)return bt[_t];let dt=null,rt=15;for(let Ut=0;Ut<Q;Ut++)bt[Ut]!=null&&Math.abs(lt[Ut]-lt[_t])<rt&&(rt=Math.abs(lt[Ut]-lt[_t]),dt=bt[Ut]);if(dt==null)return st;let Pt=rt/15,Ce=Pt*Pt*(3-2*Pt);return dt+(st-dt)*Ce})}let gt=q.map((F,lt)=>{let bt=q[Math.max(0,lt-1)],st=q[Math.min(Q-1,lt+1)],_t=Math.hypot(st[0]-bt[0],st[1]-bt[1])||1;return[(st[0]-bt[0])/_t,(st[1]-bt[1])/_t]}),Bt=new Map,mt=F=>{if(!Bt.has(F)){let lt,bt;Bt.set(F,q.map((st,_t)=>{let dt=st[0]-gt[_t][1]*F,rt=st[1]+gt[_t][0]*F;return _t&&(dt-lt)*gt[_t][0]+(rt-bt)*gt[_t][1]<=0&&(dt=lt,rt=bt),lt=dt,bt=rt,[dt,rt]}))}return Bt.get(F)},Yt=(F,lt,bt)=>{let[st,_t]=mt(lt)[F];return[st,H?bt:hi(st,_t)+bt-ct[F],_t]},$t=F=>ct[F]+L,Tt=F=>ct[F]+L-.04;for(let F=1;F<Q;F++)K&&(_.edge.quad(Yt(F-1,-k,Tt(F-1)),Yt(F,-k,Tt(F)),Yt(F,-k+K,Tt(F)),Yt(F-1,-k+K,Tt(F-1)),w),_.edge.quad(Yt(F-1,k-K,Tt(F-1)),Yt(F,k-K,Tt(F)),Yt(F,k,Tt(F)),Yt(F-1,k,Tt(F-1)),w)),_.fill.quad(Yt(F-1,-k+K,$t(F-1)),Yt(F,-k+K,$t(F)),Yt(F,k-K,$t(F)),Yt(F-1,k-K,$t(F-1)),b);for(let[F,lt]of[[0,-1],[Q-1,1]]){let bt=q[F],st=Math.atan2(gt[F][1],gt[F][0]),_t=(dt,rt,Pt)=>[bt[0]+Math.cos(dt)*rt*lt,Pt,bt[1]+Math.sin(dt)*rt*lt];for(let dt=0;dt<8;dt++){let rt=st-Math.PI/2+Math.PI*dt/8,Pt=st-Math.PI/2+Math.PI*(dt+1)/8;_.fill.tri([bt[0],$t(F),bt[1]],_t(rt,k-K,$t(F)),_t(Pt,k-K,$t(F)),b),K&&_.edge.quad(_t(rt,k-K,Tt(F)),_t(Pt,k-K,Tt(F)),_t(Pt,k,Tt(F)),_t(rt,k,Tt(F)),w)}}if(J)for(let F of[-1,1])for(let lt=1;lt<Q;lt++)_.edge.quad(Yt(lt-1,F*k,Tt(lt-1)),Yt(lt,F*k,Tt(lt)),Yt(lt,F*k,Tt(lt)-1),Yt(lt-1,F*k,Tt(lt-1)-1),"#cfc8b6");if(H&&_.skirt&&!J){qd.push({s:q,h:ct,dir:gt,w:k,shoulder:U,lift:L,id:ou,L:_,off:mt}),Yd.push([q[0][0],q[0][1],ct[0]],[q[Q-1][0],q[Q-1][1],ct[Q-1]]),un.lineCap=un.lineJoin="round",un.strokeStyle="#fff",un.lineWidth=(g+U*1.1)/e*Ne,un.beginPath(),q.forEach((F,lt)=>{let bt=(F[0]+e/2)/e*Ne,st=(F[1]+n/2)/n*Ne;lt?un.lineTo(bt,st):un.moveTo(bt,st)}),un.stroke();for(let F=1;F<Q;F++){let lt=[q[F-1][0],q[F-1][1],q[F][0],q[F][1],ct[F-1],ct[F],k,ou],bt=new Set;for(let st of[0,.25,.5,.75,1])bt.add(f1(q[F-1][0]+(q[F][0]-q[F-1][0])*st,q[F-1][1]+(q[F][1]-q[F-1][1])*st));for(let st of bt)Hl.has(st)||Hl.set(st,[]),Hl.get(st).push(lt)}}return ou++,q}let qo={fill:"#62676b",edge:"#d6d1c4"},Zd={primary:{w:6.5,...qo},tertiary:{w:4.6,...qo},residential:{w:4,...qo},unclassified:{w:4,...qo},service:{w:3.4,...qo},bus_stop:{w:3,...qo},footway:{w:2.2,fill:"#d9d4c7",edge:"#9c9483"},path:{w:1.9,fill:"#e2bf84",edge:"#a27a45"},steps:{w:2.4,fill:"#cfc9bb",edge:"#8f8776"},alley:{w:1.2,fill:"#d3cec1",edge:"#8f887a"}},au={primary:6,tertiary:5,residential:4,unclassified:4,service:3,bus_stop:3,footway:2,steps:2,alley:1,path:1},Jd=()=>({edge:new W,fill:new W,skirt:new W}),Gl=Jd(),Wl=Jd(),jd=new W,lu={edge:new W,fill:new W,skirt:null},p1=l=>[l.pts[0],l.pts.at(-1)].filter(g=>t.roads.some(_=>_!==l&&_.pts.some((b,w)=>w&&w<_.pts.length-1&&Math.hypot(b[0]-g[0],b[1]-g[1])<6||w&&(()=>{let L=_.pts[w-1],N=b[0]-L[0],X=b[1]-L[1],H=N*N+X*X||1,U=li(((g[0]-L[0])*N+(g[1]-L[1])*X)/H,.05,.95);return Math.hypot(g[0]-L[0]-N*U,g[1]-L[1]-X*U)<2})()))).length;for(let l of t.roads)l._ends=p1(l);for(let l of[...t.roads].sort((g,_)=>!!g.bridge-!!_.bridge||(au[_.kind]||3)-(au[g.kind]||3)||g._ends-_._ends)){if(l.model==="stair")continue;let g=Zd[l.kind]||Zd.service,_=["steps","path","footway","alley"].includes(l.kind),b=Math.max(l.width,g.w),w=au[l.kind]||3,L=$d(l.pts,b,_?Wl:Gl,g.fill,g.edge,{lift:.14+w*.012+(l.drape?.12:0),step:l.drape?1:_?4:5,bridge:!!l.bridge,smooth:!l.bridge,level:!l.drape,shoulder:_?1.4:2.2});if(l.kind==="primary"||l.kind==="tertiary"){let N=L.map(X=>fo(X[0],X[1],1)?.[2]??hi(X[0],X[1]));for(let X=0;X+1<L.length;X+=3){let H=(N[X]+N[X+1])/2+.14+w*.012+.03;jd.quad(...[[L[X],-.11],[L[X+1],-.11],[L[X+1],.11],[L[X],.11]].map(([U,J])=>{let q=[L[X+1][0]-L[X][0],L[X+1][1]-L[X][1]],k=Math.hypot(...q)||1;return[U[0]-q[1]/k*J,H,U[1]+q[0]/k*J]}),"#ffffff")}}if(l.kind==="steps"){let N=0;for(let X=1;X<L.length;X++){let H=L[X-1],U=L[X],J=Math.hypot(U[0]-H[0],U[1]-H[1]),q=-(U[1]-H[1])/J,k=(U[0]-H[0])/J;for(let K=(.7-N%.7)/J;K<1;K+=.7/J){let Q=H[0]+(U[0]-H[0])*K,ct=H[1]+(U[1]-H[1])*K,gt=b*.4,Bt=(fo(Q,ct,1)?.[2]??hi(Q,ct))+.2+w*.012;rn(ce,[[Q+q*gt,Bt,ct+k*gt],[Q-q*gt,Bt,ct-k*gt]],"#9c8a6c")}N+=J}}if(l.bridge)for(let N of[-1,1]){let X=l.pts.map((H,U)=>{let J=l.pts[Math.min(U+1,l.pts.length-1)]||H,q=l.pts[Math.max(0,U-1)],k=J[0]-q[0],K=J[1]-q[1],Q=Math.hypot(k,K)||1,ct=H[0]-K/Q*b/2*N,gt=H[1]+k/Q*b/2*N;return[ct,(fo(H[0],H[1],b)?.[2]??v(...H))+1.1,gt]});rn(wt,X,"#ceccc0")}}for(let l of qd){let{s:g,h:_,dir:b,w,shoulder:L,lift:N,id:X,L:H,off:U}=l,J=g.length,q=(Q,ct,gt)=>{let[Bt,mt]=U(ct)[Q];return[Bt,gt??hi(Bt,mt),mt]},k=Q=>{let ct=fo(Q[0],Q[2],12,X);return ct&&(Q[1]=Math.min(Q[1],ct[2]-.15)),Q},K=(Q,ct,gt,Bt)=>H.skirt.quad(...[Q,ct,gt,Bt].map(k),"#ffffff",[Q,ct,gt,Bt].map(mt=>d1(mt[0],mt[2])));for(let Q of[-1,1])for(let ct=1;ct<J;ct++)K(q(ct-1,Q*w,_[ct-1]+N-.06),q(ct,Q*w,_[ct]+N-.06),q(ct,Q*(w+L)),q(ct-1,Q*(w+L)));for(let[Q,ct]of[[0,-1],[J-1,1]]){let gt=g[Q],Bt=b[Q],mt=Math.atan2(Bt[1],Bt[0]),Yt=_[Q]+N-.06;for(let $t=0;$t<8;$t++){let Tt=mt-Math.PI/2+Math.PI*$t/8,F=mt-Math.PI/2+Math.PI*($t+1)/8,lt=st=>[gt[0]+Math.cos(st)*w*ct,Yt,gt[1]+Math.sin(st)*w*ct],bt=st=>{let _t=gt[0]+Math.cos(st)*(w+L)*ct,dt=gt[1]+Math.sin(st)*(w+L)*ct;return[_t,hi(_t,dt),dt]};K(lt(Tt),lt(F),bt(F),bt(Tt))}}}gn.needsUpdate=!0;for(let l of t.water)$d(l.pts,l.kind==="river"?5:1.8,lu,"#5fb4dc",l.kind==="river"?"#3f8fbd":null,{lift:.1,step:5,level:!1});let po=l=>new cs({vertexColors:!0,side:mn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:l}),Kd=new cs({map:Pn,color:"#d9d9d9",side:mn});Gl.skirt.mesh(Kd,xt),Wl.skirt.mesh(Kd,ce),Gl.edge.mesh(po(-2),xt),Wl.edge.mesh(po(-2),ce),lu.edge.mesh(po(-2),xt),lu.fill.mesh(po(-4),xt),Wl.fill.mesh(po(-4),ce),Gl.fill.mesh(po(-6),xt),jd.mesh(po(-8),xt);for(let l of t.areas.filter(g=>g.kind==="water")){let g=new W;for(let _ of l.triangles)g.tri(..._.map(b=>[b[0],v(...b)+.3,b[1]]),"#6b9290");g.mesh(ut("#ffffff",{vertexColors:!0,roughness:.25,side:mn}),xt)}qt("#load-text").textContent="\u94FA\u8BBE\u5C71\u6797\u3001\u7F06\u8F66\u4E0E\u5730\u70B9\u6807\u8BB0",await new Promise(requestAnimationFrame);let m1=t.places.filter(l=>["\u4E0A\u95F5\u56ED","\u4E2D\u95F5\u56ED","\u4E0B\u95F5\u56ED","\u95F5\u56ED"].includes(l.n)).map(l=>[l.x,l.z]);function g1(l,g,_,b){if(_<420||_>1e3||b>1.1)return 0;let w=1e9;for(let[L,N]of m1)w=Math.min(w,Math.hypot(l-L,g-N));return w<900?.55:_<760&&w<2600?.12:0}let cu=[],Xl=[],sr=Ii(892),Qd=ir?3600:16e3;for(let l=0;l<Qd*8&&Xl.length<Qd;l++){let g=(sr()-.5)*e*.998,_=(sr()-.5)*n*.998,b=v(g,_),w=f(b);if(He(g,_)||w<100||w>1310)continue;let L=Math.hypot(v(g+10,_)-v(g-10,_),v(g,_+10)-v(g,_-10))/20/c;if(L>1.7&&sr()<.84)continue;let N=it(g,_,w);if(sr()>.06+.94*N*N)continue;let X=(6.5+sr()*6.7)*(N>.6?1.15:.9),H=g1(g,_,w,L);if(H&&sr()<H){cu.push({x:g,z:_,h:b,s:9+sr()*4,r:sr()});continue}Xl.push({x:g,z:_,h:b,s:X,r:sr(),pine:sr()<.18+(w>800?.25:0)})}let mo=3,tp=(l,g)=>Math.min(mo-1,Math.max(0,Math.floor((l+e/2)/e*mo)))*mo+Math.min(mo-1,Math.max(0,Math.floor((g+n/2)/n*mo)));function qa(){let l=new Rh(1,0);l.deleteAttribute("normal"),l.deleteAttribute("uv");let g=Og(l);return g.setAttribute("normal",g.getAttribute("position").clone()),g}let ql=ke(Ur[di].hiShapes),x1=ut("#686854"),y1=ut("#ffffff"),_1=ut("#ffffff"),v1=ut("#ffffff",{roughness:.85}),hu=ir?1:4,ep=ir?1.35:1,Ya=[],uu=[...Array(mo*mo)].map(()=>({list:[],bamboo:[]}));for(let l of Xl)uu[tp(l.x,l.z)].list.push(l);for(let l of cu)uu[tp(l.x,l.z)].bamboo.push(l);let Ni=new xi,Yo=new fn,Yl=(l,g,_,b)=>{if(!_)return null;let w=new Ir(l,g,_);return w.receiveShadow=b,re.add(w),w};for(let l of uu){let g=l.list,_=[0],b=[0];for(let k of g)_.push(_.at(-1)+(k.pine?0:1)),b.push(b.at(-1)+(k.pine?1:0));let w=Yl(ql.trunk,x1,g.length,!1),L=Yl(ql.leaf,y1,_.at(-1),!0),N=Yl(ql.pine,_1,b.at(-1)*2,!0),X=Yl(ql.bamboo,v1,l.bamboo.length*hu,!0),H=0,U=0,J=0,q=0;for(let k of g){Ni.position.set(k.x,k.h+k.s*.35,k.z),Ni.rotation.set(0,k.r*6.28,0),Ni.scale.set(1,k.s*.7,1),Ni.updateMatrix(),w.setMatrixAt(H++,Ni.matrix);for(let K=0;K<2;K++)k.pine?(Ni.position.set(k.x,k.h+k.s*(.68+K*.36),k.z),Ni.scale.set(k.s*(.5-K*.12),k.s*.91,k.s*(.5-K*.12)),Yo.set(k.r>.5?"#2e7a52":"#3d8c5a"),Ni.updateMatrix(),N.setMatrixAt(J,Ni.matrix),N.setColorAt(J++,Yo)):K||(Ni.position.set(k.x,k.h+k.s*.72,k.z),Ni.scale.set(k.s*.74,k.s*.5,k.s*.72),Yo.set(k.r<.05?"#f0b23e":k.r>.965?"#e86a3f":["#5aa646","#78bb4e","#3f8f45","#93c95a"][Math.floor(k.r*4)]),Ni.updateMatrix(),L.setMatrixAt(U,Ni.matrix),L.setColorAt(U++,Yo))}for(let k of l.bamboo)for(let K=0;K<hu;K++){let Q=k.r*6.28+K*1.9,ct=K?2.2+(k.r*97+K*13)%1*1.8:0;Ni.position.set(k.x+Math.cos(Q)*ct,k.h+k.s*(.6-.05*K),k.z+Math.sin(Q)*ct),Ni.rotation.set(Math.sin(Q)*.22,0,Math.cos(Q)*.22),Ni.scale.set((2.1+.4*(K*7%3))*ep,k.s*.46*(1-.06*K),(2.1+.4*(K*5%3))*ep),Ni.updateMatrix(),X.setMatrixAt(q,Ni.matrix),Yo.set(["#8cc25a","#99ca62","#7fb852","#a6d16c"][(K+Math.floor(k.r*4))%4]),X.setColorAt(q++,Yo)}for(let k of[w,L,N,X])k&&(k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),k.computeBoundingSphere());Ya.push({trunk:w,crown:L,cone:N,bam:X,n:g.length,leafPre:_,pinePre:b,nb:l.bamboo.length})}function M1(l){for(let g of Ya){let _=Math.round(l*g.n);g.trunk&&(g.trunk.count=_),g.crown&&(g.crown.count=g.leafPre[_]),g.cone&&(g.cone.count=2*g.pinePre[_]),g.bam&&(g.bam.count=Math.round(l*g.nb)*hu)}}let np=null;function ip(){let l=Ur[di],g=np??(l.forest>0&&!vr);re.visible=g,qt("#layer-trees").checked=g,g&&M1(l.forest||1)}function b1(l){let g=ke(l);for(let _ of Ya)_.trunk&&(_.trunk.geometry=g.trunk),_.crown&&(_.crown.geometry=g.leaf),_.cone&&(_.cone.geometry=g.pine),_.bam&&(_.bam.geometry=g.bamboo);Kt&&(Kt.geometry=g.lantern)}function sp(){let l=Ur[di];R.setCeiling(x(),!0),I(!1),ot=!0,at.traverse(_=>{_.isMesh&&_.material&&!Array.isArray(_.material)&&(_.material=Se(_.material,l.pbr))}),document.documentElement.classList.toggle("lite",!l.blur),b1(l.hiShapes),ip();for(let _ of Ya)_.bam&&(_.bam.visible=l.bamboo&&!vr);op=vr?12:l.labelCap;let g=T();p.shadowMap.enabled!==g&&(p.shadowMap.enabled=Re.castShadow=g,at.traverse(_=>{if(_.material)for(let b of[].concat(_.material))b.needsUpdate=!0}))}let fu=[];for(let l of t.cables){let g=l.pts[0],_=l.pts.at(-1),b=Math.hypot(_[0]-g[0],_[1]-g[1]),w=[];for(let H=0;H<=90;H++){let U=H/90,J=g[0]+(_[0]-g[0])*U,q=g[1]+(_[1]-g[1])*U,k=Math.max(v(J,q)+13,v(...g)*(1-U)+v(..._)*U+23-Math.sin(U*Math.PI)*b*.017);w.push(new G(J,k,q))}let L=new Uo(w),N=-(_[1]-g[1])/b*2,X=(_[0]-g[0])/b*2;for(let H of[-1,1])rn(wt,w.map(U=>[U.x+N*H,U.y,U.z+X*H]),"#3e514c");for(let H of[.2,.43,.67,.84]){let U=L.getPoint(H),J=v(U.x,U.z);we(wt,U.x,J,U.z,.6,U.y-J,be),Jt(wt,U.x,U.y-1,U.z,10,.65,1.2,be)}for(let H=0;H<6;H++){let U=new Tn;Jt(U,0,0,0,3.6,2.6,2.4,Mt),Jt(U,0,1,0,3.7,1,2.45,pe),Jt(U,0,2.8,0,.2,3,.2,O),wt.add(U),fu.push({g:U,curve:L,phase:H/6,kind:"cable"})}}for(let l of t.funicular){let g=[];for(let L=1;L<l.pts.length;L++){let N=l.pts[L-1],X=l.pts[L],H=Math.ceil(Math.hypot(X[0]-N[0],X[1]-N[1])/3);for(let U=0;U<H;U++){let J=U/H,q=N[0]+(X[0]-N[0])*J,k=N[1]+(X[1]-N[1])*J;g.push(new G(q,v(q,k)+.8,k))}}let _=l.pts.at(-1);g.push(new G(_[0],v(..._)+.8,_[1]));let b=new Uo(g);for(let L of[-1,1])rn(wt,g.map(N=>[N.x,N.y,N.z+L*.8]),"#dad8c3");let w=new Tn;Jt(w,0,0,0,7,2.5,2.4,ut("#eee8d8")),Jt(w,0,.8,0,6.8,1.2,2.45,pe),Jt(w,0,2.3,0,7,.45,2.6,Mt),wt.add(w),fu.push({g:w,curve:b,phase:.4,kind:"funicular"})}{let l=[[/厕|洗手亭/,"wc"],[/停车场/,"park"],[/索道|缆车/,"cable"],[/加油站/,"fuel"],[/充电站/,"charge"],[/车站|客运站/,"bus"],[/售票|检票/,"ticket"],[/游客服务/,"info"],[/卫生院|医院/,"hospital"],[/药房|药堂/,"pharmacy"],[/派出所|公安|警/,"police"],[/小学|幼儿园|学校/,"school"],[/邮政|邮局/,"post"],[/银行/,"bank"]],g={wc:["#2f7fd0","WC"],park:["#2a62c9","P"],cable:["#7a52c2","\u7F06"],fuel:["#d9432f","\u6CB9"],charge:["#13a07a","\u7535"],bus:["#1d9a5b","bus"],ticket:["#e08a1e","\u7968"],info:["#2b8fd6","i"],hospital:["#ffffff","+r"],pharmacy:["#ffffff","+g"],police:["#1f4fa3","\u8B66"],school:["#e5a72e","\u5B66"],post:["#1a8a4a","\u90AE"],bank:["#c0392b","\xA5"]},_=Object.keys(g),b=document.createElement("canvas");b.width=b.height=512;let w=b.getContext("2d");_.forEach((Q,ct)=>{let[gt,Bt]=g[Q],mt=ct%4*128,Yt=Math.floor(ct/4)*128;w.fillStyle=gt,w.fillRect(mt,Yt,128,128),w.strokeStyle="rgba(0,0,0,.18)",w.lineWidth=6,w.strokeRect(mt+3,Yt+3,122,122),w.fillStyle="#fff",w.textAlign="center",w.textBaseline="middle",Bt==="+r"||Bt==="+g"?(w.fillStyle=Bt==="+r"?"#d8312a":"#1f9a52",w.fillRect(mt+50,Yt+22,28,84),w.fillRect(mt+22,Yt+50,84,28)):Bt==="bus"?(w.beginPath(),w.roundRect(mt+22,Yt+26,84,66,10),w.fill(),w.fillStyle=gt,w.fillRect(mt+30,Yt+36,68,24),w.fillStyle="#fff",w.beginPath(),w.arc(mt+42,Yt+98,10,0,7),w.arc(mt+86,Yt+98,10,0,7),w.fill()):(w.font=`bold ${Bt.length>1&&/^[A-Z]/.test(Bt)?64:Bt==="i"?92:76}px "PingFang SC","Noto Sans SC",sans-serif`,w.fillText(Bt,mt+64,Yt+68))});let L=new ns(b);L.colorSpace=On,L.anisotropy=8;let N=new W,X=new W,H=new W,U=(Q,ct,gt)=>{let Bt=!1;for(let mt=0,Yt=gt.length-1;mt<gt.length;Yt=mt++){let $t=gt[mt],Tt=gt[Yt];$t[1]>ct!=Tt[1]>ct&&Q<(Tt[0]-$t[0])*(ct-$t[1])/(Tt[1]-$t[1])+$t[0]&&(Bt=!Bt)}return Bt},J=(Q,ct)=>{let gt=null,Bt=40;for(let mt of t.roads)if(!["footway","path","steps"].includes(mt.kind))for(let Yt=1;Yt<mt.pts.length;Yt++){let $t=mt.pts[Yt-1],Tt=mt.pts[Yt],F=Tt[0]-$t[0],lt=Tt[1]-$t[1],bt=F*F+lt*lt||1,st=li(((Q-$t[0])*F+(ct-$t[1])*lt)/bt,0,1),_t=$t[0]+F*st,dt=$t[1]+lt*st,rt=Math.hypot(Q-_t,ct-dt);rt<Bt&&(Bt=rt,gt={x:_t,z:dt,ux:F/Math.sqrt(bt),uz:lt/Math.sqrt(bt)})}return gt},q=(Q,ct,gt,Bt,mt,Yt,$t,Tt)=>{let F=[[ct,Bt,Yt],[gt,Bt,Yt],[gt,Bt,$t],[ct,Bt,$t],[ct,mt,Yt],[gt,mt,Yt],[gt,mt,$t],[ct,mt,$t]];for(let lt of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])Q.quad(F[lt[0]],F[lt[1]],F[lt[2]],F[lt[3]],Tt)},k=(Q,ct,gt,Bt,mt,Yt,$t,Tt,F,lt)=>{let bt=-mt,st=Bt,_t=(rt,Pt,Ce)=>[ct+Bt*rt+bt*Pt,Ce,gt+mt*rt+st*Pt],dt=[_t(-Yt,-$t,Tt),_t(Yt,-$t,Tt),_t(Yt,$t,Tt),_t(-Yt,$t,Tt),_t(-Yt,-$t,F),_t(Yt,-$t,F),_t(Yt,$t,F),_t(-Yt,$t,F)];for(let rt of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])Q.quad(dt[rt[0]],dt[rt[1]],dt[rt[2]],dt[rt[3]],lt)};for(let Q of t.places){if(Q.category!=="service"&&Q.category!=="transport")continue;let ct=l.find(([Lt])=>Lt.test(Q.n))?.[1];if(!ct||/公司|营业厅/.test(Q.n)||pn[Q.n])continue;let gt=_.indexOf(ct),Bt=gt%4/4,mt=1-Math.floor(gt/4)/4,Yt=[[Bt+.004,mt-.246],[Bt+.246,mt-.246],[Bt+.246,mt-.004],[Bt+.004,mt-.004]],$t=t.buildings.find(Lt=>Math.abs(Lt.rectCenter[0]-Q.x)<40&&Math.abs(Lt.rectCenter[1]-Q.z)<40&&U(Q.x,Q.z,Lt.ring)),Tt=hi(Q.x,Q.z),F=$t?Nr.has($t.osmId)?$t.base+4.2:$t.base+$t.wallHeight+($t.roofRise||0):Tt,lt=5.5,bt=F+($t?1.5:7),st=lt/2;q(X,Q.x-.18,Q.x+.18,$t?F-.5:Tt,bt,Q.z-.18,Q.z+.18,"#5b6066");let _t=Q.x-st,dt=Q.x+st,rt=Q.z-st,Pt=Q.z+st,Ce=bt,Ut=bt+lt;N.quad([_t,Ce,Pt],[dt,Ce,Pt],[dt,Ut,Pt],[_t,Ut,Pt],"#ffffff",Yt),N.quad([dt,Ce,rt],[_t,Ce,rt],[_t,Ut,rt],[dt,Ut,rt],"#ffffff",Yt),N.quad([dt,Ce,Pt],[dt,Ce,rt],[dt,Ut,rt],[dt,Ut,Pt],"#ffffff",Yt),N.quad([_t,Ce,rt],[_t,Ce,Pt],[_t,Ut,Pt],[_t,Ut,rt],"#ffffff",Yt);let ae=[[Bt+.12,mt-.12],[Bt+.13,mt-.12],[Bt+.13,mt-.13],[Bt+.12,mt-.13]];if(N.quad([_t,Ut,Pt],[dt,Ut,Pt],[dt,Ut,rt],[_t,Ut,rt],"#ffffff",ae),ct==="bus"&&Q.n!=="\u4E09\u89D2\u6D32\u8F66\u7AD9"){let Lt=J(Q.x,Q.z);if(Lt){let Wt=Lt.x,ye=Lt.z,ve=hi(Wt,ye)+.45;k(H,Wt,ye,Lt.ux,Lt.uz,4.6,1.25,ve,ve+2.9,"#2fae6a"),k(H,Wt,ye,Lt.ux,Lt.uz,4.62,1.27,ve+1.55,ve+2.45,"#2b3a40"),k(H,Wt,ye,Lt.ux,Lt.uz,4.5,1.2,ve+2.9,ve+3.1,"#f4f1e8");for(let j of[-2.9,2.9])for(let Rt of[-1,1]){let Ct=Wt+Lt.ux*j-Lt.uz*1.2*Rt,zt=ye+Lt.uz*j+Lt.ux*1.2*Rt;k(H,Ct,zt,Lt.ux,Lt.uz,.5,.18,ve-.45,ve+.5,"#2a2a2a")}}}if(ct==="fuel"){let Lt=Tt+5.2;q(H,Q.x-6,Q.x+6,Lt,Lt+.8,Q.z-4.5,Q.z+4.5,"#f4f1e8"),q(H,Q.x-6.05,Q.x+6.05,Lt+.15,Lt+.55,Q.z-4.55,Q.z+4.55,"#d9432f");for(let[Wt,ye]of[[-5,-3.5],[5,-3.5],[-5,3.5],[5,3.5]])q(H,Q.x+Wt-.2,Q.x+Wt+.2,Tt,Lt,Q.z+ye-.2,Q.z+ye+.2,"#e8e4da");for(let Wt of[-2.2,2.2])q(H,Q.x+Wt-.5,Q.x+Wt+.5,Tt,Tt+1.9,Q.z-.35,Q.z+.35,"#d9432f")}}let K=new Tn;wt.add(K),Vn.push(N.mesh(new cs({map:L,toneMapped:!1}),K),X.mesh(ut("#ffffff",{vertexColors:!0}),K)),H.p.length&&H.mesh(ut("#ffffff",{vertexColors:!0,side:mn}),K)}for(let[l,g]of Qe){let _=new An;_.setAttribute("position",new Ke(g.p,3)),_.setAttribute("color",new Ke(g.c,3)),l.add(new Do(_,new ro({vertexColors:!0})))}if(y){let l=jg(y,ut);Nt.add(l),ln.push(l),Gs.set(m.n,y.floor+7.5)}for(let l of t.siteModels||[])if(l.kind==="basketball-half-court"){let g=Kg(l,hi,ut);Nt.add(g),ln.push(g)}{let l=new Map,g=w=>[w.type,w.color?.getHexString(),w.emissive?.getHexString(),w.emissiveIntensity,w.roughness,w.metalness,w.opacity,w.transparent,w.side,w.map?.uuid,w.emissiveMap?.uuid,w.vertexColors,w.flatShading,w.depthWrite,w.depthTest,w.alphaTest,w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits,w.fog,w.toneMapped].join("/"),_=w=>{let L=g(w);return l.has(L)||l.set(L,w),l.get(L)},b=w=>{for(let N of[...w.children])!N.isMesh&&N.children.length&&b(N);let L=new Map;for(let N of w.children){if(!N.isMesh||N.isInstancedMesh||N.isSkinnedMesh||Array.isArray(N.material)||N.children.length||!N.visible||Object.keys(N.geometry.morphAttributes).length)continue;N.material=_(N.material);let X=N.geometry,H=g(N.material)+"|"+Object.keys(X.attributes).sort().join()+"|"+!!X.index+"|"+N.castShadow+N.receiveShadow+"|"+N.renderOrder;L.has(H)||L.set(H,[]),L.get(H).push(N)}for(let N of L.values()){if(N.length<2)continue;let X=lo(N.map(U=>(U.matrixAutoUpdate&&U.updateMatrix(),U.geometry.clone().applyMatrix4(U.matrix))));if(!X)continue;let H=new Ze(X,N[0].material);H.castShadow=N[0].castShadow,H.receiveShadow=N[0].receiveShadow,H.renderOrder=N[0].renderOrder;for(let U of N)w.remove(U);w.add(H)}};for(let w of Nt.children)w.isGroup&&b(w)}for(let l of ln)hn.push(l);let du=[];if(p.capabilities.isWebGL2||p.extensions.has("OES_element_index_uint")){let l=[zn,...Nt.children.filter(g=>g.isMesh&&!g.isInstancedMesh&&!g.material.transparent&&!g.children.length&&g.geometry.attributes.position.count>3e3)];for(let g of l){let _=Qg(g);_&&du.push(_)}}xt.traverse(l=>{l.isMesh&&(l.updateMatrix(),l.matrixAutoUpdate=!1)});let rr=t.places.map(l=>({...l})),rp=new Map(rr.map(l=>[l.n,l])),S1=new Map(rr.map(l=>[l.placeId,l])),pu=l=>l.quality?.startsWith("legacy")||["overture","unverified_listing","derived_area","owner_reported"].includes(l.quality),Zi=null,$l="all",$o="",E1=0,Zl=0,op=null,w1={temple:"\u5BFA",hotel:"\u5BBF",transport:"\u884C",nature:"\u5C71",sight:"\u666F",village:"\u6751",service:"\u516C"},T1={temple:["temple"],sight:["sight","nature","village"],service:["service","transport"]},ap=sm(rr),or=rr.find(l=>l.featured),A1=l=>l.quality==="owner_reported"?lm:l.featured?"\u4E1A\u4E3B\u63D0\u4F9B\u5B9E\u62CD \xB7 \u4F4D\u7F6E\u6309\u95E8\u724C\u4F30\u8BA1":l.qualityLabel||{converted_listing:"\u643A\u7A0B\u516C\u5F00\u5750\u6807 \xB7 \u5DF2\u6362\u7B97",mapped:"OpenStreetMap \u5730\u56FE\u8BB0\u5F55",multi_source:"\u591A\u4E2A\u5E73\u53F0\u5750\u6807\u76F8\u4E92\u5370\u8BC1",platform_listing:"\u516C\u5F00\u5E73\u53F0\u5750\u6807 \xB7 \u5355\u4E00\u6765\u6E90",unverified_listing:"\u5355\u4E00\u5E73\u53F0\u6536\u5F55 \xB7 \u4F4D\u7F6E\u4E0E\u8425\u4E1A\u72B6\u6001\u5F85\u6838",derived_area:"\u7531\u95E8\u724C\u5730\u5740\u8303\u56F4\u63A8\u7B97",overture:"\u516C\u5F00\u5730\u56FE\u8BB0\u5F55 \xB7 \u5F85\u590D\u6838",legacy_osm:"\u65E7\u7248\u5730\u56FE\u70B9 \xB7 \u5F85\u590D\u6838",user_confirmed:"\u7528\u6237\u5B9E\u5730\u786E\u8BA4"}[l.quality]||"\u65E7\u7248\u4F30\u8BA1\u4F4D\u7F6E \xB7 \u5F85\u6838",Jl=new Map;for(let l of t.buildings){let g=Math.floor(l.center[0]/60)+","+Math.floor(l.center[1]/60);Jl.has(g)||Jl.set(g,[]),Jl.get(g).push(l)}function R1(l,g=20){let _=null,b=g,w=Math.floor(l.x/60),L=Math.floor(l.z/60);for(let N=-1;N<=1;N++)for(let X=-1;X<=1;X++)for(let H of Jl.get(w+N+","+(L+X))||[]){let U=Math.hypot(l.x-H.center[0],l.z-H.center[1]);U<b&&(_=H,b=U)}return _}let lp=new Map(t.buildings.map(l=>[l.id,l])),C1='<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.2H9.6V20H5a1 1 0 0 1-1-1z"/></svg>',P1={featured:[14.85,9.5,48,39],area:[16.5,11.5,4,15],major:[14.04,8.8,34,34],small:[10.71,6.6,24,27],road:[10.2,6.2,18,20],plain:[12.24,7.5,29,31]};function L1(l,g){let[_,b,w,L]=P1[["featured","area","major","small","road"].find(X=>l.includes(X))||"plain"],N=w;for(let X of g)N+=X.codePointAt(0)>=11904?_:b;return[Math.ceil(N),L]}function mu(l,g,_,b){let w=Te("div","maplabel pin "+g);l.placeId&&(w.dataset.placeId=l.placeId),l.stem=g.includes("featured")?9:g.includes("area")||g.includes("road")?0:7;let L=Te("button","");if(L.type="button",L.tabIndex=-1,l.featured){let X=Te("span","lb-icon");X.innerHTML=C1,L.append(X)}L.append(_),b&&(L.onclick=b),w.append(L,Te("i"));let N=new Ho(w);return N.center.set(.5,1),l.label=N,l.el=w,[l.labelWidth,l.labelHeight]=L1(g,_),N}for(let l of rr){if(!Number.isFinite(l.x)||!Number.isFinite(l.z)||!(l.searchable||l.featured))continue;let g=(l.featured?"featured ":"")+"c-"+l.category+(l.p===1&&!l.featured?" major":"")+(pu(l)?" estimated":"")+(l.category==="village"?" area":""),_=mu(l,g,l.displayName||l.shortName||l.n,()=>go(l,!1));l.tier=l.featured||l.p===1?2:l.category==="temple"&&l.story?1:0;let b=l.n==="\u767E\u5C81\u5BAB"?t.buildings.find(L=>L.osmId===541482372):pn[l.n]?t.buildings.find(L=>L.osmId===pn[l.n]):null,w=b||l.buildingId&&lp.get(l.buildingId)||R1(l,l.featured?12:35);l.top=Gs.get(l.n)??(Nr.has(b?.osmId)?b.base+4.4:l.category==="village"?v(l.x,l.z)+40:w?w.base+w.wallHeight+w.roofRise:v(l.x,l.z)+(l.category==="temple"?22:l.featured?9:11)),_.position.set(b?b.center[0]:l.x,l.top+5,b?b.center[1]:l.z),l.nearest=w,l.limit=l.featured||l.p===1?1/0:l.category==="village"?2600:l.category==="temple"||l.p<=2?3600:1900}let jl=[];for(let l of rr)for(let g of l.halls||[]){let _={n:g.n,x:g.x,z:g.z,p:5,parent:l,limit:300,hall:!0};mu(_,"small hall",g.n,()=>go(l,!1)),_.top=v(g.x,g.z)+9,_.label.position.set(g.x,_.top+4,g.z),jl.push(_)}{let l=new Map;for(let g of t.roads){if(!g.name||g.pts.length<2)continue;let _=0;for(let b=1;b<g.pts.length;b++)_+=Math.hypot(g.pts[b][0]-g.pts[b-1][0],g.pts[b][1]-g.pts[b-1][1]);(!l.has(g.name)||l.get(g.name).len<_)&&l.set(g.name,{r:g,len:_})}for(let[g,{r:_}]of l){let b=_.pts[Math.floor(_.pts.length/2)],w={n:g,x:b[0],z:b[1],p:4,limit:2200,road:!0};mu(w,"road",g.replace(/\s*\(.*\)$/,""),null),w.top=v(b[0],b[1]),w.label.position.set(b[0],w.top+3,b[1]),jl.push(w)}}let I1=rr.concat(jl).filter(l=>l.label);function ar(l,g,_=900,b=145,w=57){let L=new G(l,v(l,g)*xt.scale.y,g),N=b*Math.PI/180,X=w*Math.PI/180;return{target:L,pos:L.clone().add(new G(-Math.sin(N)*_*Math.sin(X),_*Math.cos(X),Math.cos(N)*_*Math.sin(X)))}}let ri=null,Zo=!1,lr=null,cp=null,ys=null,gu=[],yi=Sg(Gt,ge,{reducedMotion:co}),hp=Eg(Gt,ge,{width:e,depth:n,cellSize:Math.min(e,n)/(s-1),heightAt:(l,g)=>v(l,g)*xt.scale.y,isCut:hs,automatic:()=>yi.active||!!ri?.previewing}),Jo=Te("div","my-location");Jo.append(Te("span","","\u6211\u7684\u4F4D\u7F6E"),Te("i"));let Fr=new Ho(Jo);Fr.center.set(.5,1),Fr.renderOrder=10,Fr.visible=!1,at.add(Fr);let jo=qt("#locate"),D1=qt("#location-status"),xu=null,Kl=!1,cr=null,up="",yu=new Set,_u={off:"\u5B9A\u4F4D\u5DF2\u5173\u95ED",waiting:"\u6B63\u5728\u83B7\u53D6\u4F4D\u7F6E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u6309\u94AE\u53EF\u5173\u95ED",inside:"\u5B9A\u4F4D\u5DF2\u5F00\u542F",outside:"\u60A8\u5DF2\u8D85\u51FA\u5730\u56FE\u8986\u76D6\u8303\u56F4\uFF0C\u8FD4\u56DE\u8303\u56F4\u540E\u4F1A\u81EA\u52A8\u663E\u793A",inaccurate:"\u5B9A\u4F4D\u7CBE\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u79FB\u81F3\u5F00\u9614\u5904",approximate:"\u4F4D\u7F6E\u7CBE\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u201C\u7CBE\u786E\u4F4D\u7F6E\u201D\u8BBE\u7F6E\u6216\u79FB\u81F3\u5F00\u9614\u5904",stale:"\u6682\u672A\u6536\u5230\u65B0\u4F4D\u7F6E\uFF0C\u6B63\u5728\u7B49\u5F85\u66F4\u65B0",timeout:"\u5B9A\u4F4D\u6682\u65F6\u8D85\u65F6\uFF0C\u6B63\u5728\u5C1D\u8BD5\u66F4\u65B0\uFF1B\u53EF\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1",unavailable:"\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1\uFF1B\u5FAE\u4FE1\u4E2D\u53EF\u5C1D\u8BD5\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00",denied:"\u672A\u83B7\u5F97\u5B9A\u4F4D\u6743\u9650\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u548C\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u5B9A\u4F4D\u540E\u91CD\u8BD5",insecure:"\u5B9A\u4F4D\u9700\u8981 HTTPS\uFF0C\u8BF7\u6253\u5F00\u7EBF\u4E0A\u5B89\u5168\u7F51\u5740",unsupported:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5B9A\u4F4D\uFF0C\u8BF7\u5C1D\u8BD5\u7CFB\u7EDF\u6D4F\u89C8\u5668",paused:"\u5B9A\u4F4D\u5DF2\u6682\u505C\uFF0C\u8FD4\u56DE\u9875\u9762\u540E\u7EE7\u7EED"},vu=s1({geo:t.geo,terrain:i,onChange:({state:l,point:g,enabled:_,changed:b,fresh:w})=>{xu=g,Fr.visible=!!g,Kl=!0,Jo.classList.toggle("is-stale",!!g&&!w),Jo.firstChild.textContent=w?"\u6211\u7684\u4F4D\u7F6E":"\u4E0A\u6B21\u4F4D\u7F6E",jo.setAttribute("aria-pressed",String(_)),jo.setAttribute("aria-label",_?"\u5173\u95ED\u6211\u7684\u4F4D\u7F6E":"\u663E\u793A\u6211\u7684\u4F4D\u7F6E"),jo.setAttribute("aria-busy",String(l==="waiting")),jo.dataset.state=l;let L=[l,_,!!g,w].join(":");if(L!==up){let N=g?Math.ceil(g.accuracy/10)*10:0;D1.textContent=g?w?`\u6211\u7684\u4F4D\u7F6E \xB7 \u7CBE\u5EA6\u7EA6 ${N} \u7C73\uFF08\u4EC5\u4F9B\u53C2\u8003\uFF09`:`${_u[l]}\uFF1B\u663E\u793A\u4E0A\u6B21\u4F4D\u7F6E\uFF0C\u975E\u5B9E\u65F6\u5B9A\u4F4D`:_u[l],up=L}if((!_||["paused","outside","stale"].includes(l))&&(cr=null),b&&!["inside","paused","waiting","off"].includes(l)&&!yu.has(l)&&(yu.add(l),su(_u[l])),g&&w&&cr!==null){let N=performance.now()-cr<2e4&&!ri?.previewing&&!yi.active;cr=null,N&&Ws(ar(g.x,g.z,650),1e3)}}});jo.onclick=()=>{vu.enabled?vu.stop():(yu.clear(),cr=performance.now(),vu.start())},ge.addEventListener("gesturestart",()=>{cr=null});function U1(){if(xu){let{x:l,z:g}=xu;Fr.position.set(l,v(l,g)*xt.scale.y+8,g),Fr.updateMatrixWorld(!0)}}function Ws(l,g=1200,_=null,b=0){ys&&(lr?.cancel(),ys=null),cr=null,ri?.stopPreview(),yi.move(l,g,_,b),Zo&&Ji()}let fp=l=>li(900+Gt.position.distanceTo(l.pos)*.35,1100,2400),Rs=null;function dp(){let l=yi.destination;Rs??={pos:(l?l.pos:Gt.position).clone(),target:(l?l.target:ge.target).clone(),view:qt("[data-view].active")?.dataset.view}}function N1(){let l=Rs;Rs=null,l&&(Ws(l,Math.round(fp(l)*1.2)),Li("[data-view]").forEach(g=>g.classList.toggle("active",g.dataset.view===l.view)),Ql())}let Mu=()=>{let l=ge.target.clone().sub(Gt.position);return Math.atan2(l.x,-l.z)*180/Math.PI};function bu(l=Bn?220:160){return ar(or.x,or.z,l,15,57)}function pp(l){return l.model?.kind==="entrance-checkpoint"&&y?ar(l.x,l.z,Bn?150:110,y.viewAzimuth,59):ar(l.x,l.z,l.category==="temple"?400:300,Mu(),57)}function O1(l,g,_,b){let w=l.getBoundingClientRect(),L=g.getBoundingClientRect(),N=w.width/l.offsetWidth||1;l.style.setProperty(_,((L.left-w.left)/N-l.clientLeft).toFixed(2)+"px"),l.style.setProperty(b,(L.width/N).toFixed(2)+"px")}function Ql(){let l=qt("[data-view].active")?.dataset.view;lr?.setActive(l),cp?.setActive(l,{smooth:!0})}function Su(){Li("[data-view]").forEach(l=>l.classList.remove("active")),Ql()}let Eu=()=>ar(-1390,50,Bn?1550:1370,38,53);function tc(l){let g=yi.destination?.orbit?yi.destination:null;return ge.dispatchEvent({type:"gesturestart"}),hp.pose({...l,base:g})}function wu(l){return{town:Eu,all:()=>ar(-150,200,7800,110,51),top:()=>tc({heading:0,polar:Math.PI/180}),baisui:()=>{let _=t.buildings.find(b=>b.osmId===541482372);return ar(..._.center,260,60,63)},juzhilin:()=>bu(),tiantai:()=>ar(773,1635,520,130,64)}[l]()}function Ko(l,g=1200){Rs=null;let _=wu(l);Ws(_,g),Li("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===l)),Ql()}Li("[data-view]:not(.ruler-stop)").forEach(l=>l.onclick=()=>Ko(l.dataset.view)),ge.addEventListener("gesturestart",()=>{let l=!!yi.destination?.onDone;ys&&(lr?.cancel(),ys=null),yi.cancel(),Su(),l&&!qt("#card").classList.contains("show")&&(Za++,nc(),Rs=null),Ji()}),ge.addEventListener("gesturestart",()=>hp.constrain()),Ws(Eu(),0),qt("#north").onclick=()=>Ws(tc({heading:0}),650),qt("#zoom-in").onclick=()=>Ws(tc({scale:.65}),450),qt("#zoom-out").onclick=()=>Ws(tc({scale:1/.65}),450);let Qo=null,ec=null;function $a(){Qo&&delete Qo.dataset.pressed,Qo=null,ec=null}qt(".stamp-row").addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"||!l.isPrimary||l.button!==0)return;let g=l.target.closest(".tool-button");!g||g.disabled||($a(),Qo=g,ec=l.pointerId,g.dataset.pressed="true")}),addEventListener("pointermove",l=>{if(!Qo||l.pointerId!==ec)return;let g=Qo.getBoundingClientRect();(l.clientX<g.left||l.clientX>g.right||l.clientY<g.top||l.clientY>g.bottom)&&$a()},{passive:!0});for(let l of["pointerup","pointercancel","lostpointercapture"])addEventListener(l,g=>{g.pointerId===ec&&$a()},!0);addEventListener("blur",$a),document.addEventListener("visibilitychange",()=>{document.hidden&&$a()});function Tu(l){let g=Te("div","links");for(let _ of l.sources||[]){if(!/^https:\/\//.test(_.url))continue;let b=Te("a","",_.name);b.href=_.url,b.target="_blank",b.rel="noopener",g.append(b)}return g}function nc(){Zi?.el&&Zi.el.classList.remove("selected"),Zi=null;for(let l of Li(".place-item.selected"))l.classList.remove("selected")}let Za=0,Au=l=>!!l?.isConnected&&!l.disabled&&!l.closest("[inert]")&&l.getClientRects().length>0&&getComputedStyle(l).visibility!=="hidden",Ja=()=>{let l=document.activeElement;return!l||l===document.body||!Au(l)};function ja(l){if(!l)return;let g=()=>{Au(l)&&document.activeElement!==l&&l.focus({preventScroll:!0})};g(),document.activeElement!==l&&requestAnimationFrame(g)}function ic(...l){for(let g of l)if(Au(g))return g.focus({preventScroll:!0}),!0;return!1}let Ka=null,sc=null,Ru=null;function mp(){let l=qt("#card"),g=document.activeElement;l.classList.contains("show")||l.contains(g)||(Ka=g&&g!==document.body?g:null,sc=g?.matches?.(".place-item")?g.dataset.name:null)}function ta(l=!0){let g=qt("#card"),_=g.classList.contains("show"),b=g.contains(document.activeElement);if(Za++,yi.cancel(),nc(),Wo(g),Ji(),l?N1():Rs=null,_&&(b||Ja())){let w=sc&&[...Li("#place-list .place-item")].find(L=>L.dataset.name===sc);ic(Ka,w,!Bn&&!qt("#panel").classList.contains("closed")?qt('.panel-tabs [aria-selected="true"]'):null,qt("#panel-open"))}Ka=sc=null}function Qa(l){let g=qt("#settings"),_=!l&&g.querySelector(".settings-wrap").contains(document.activeElement);g.classList.toggle("collapsed",!l),qt("#settings-toggle").setAttribute("aria-expanded",l),Zo&&Ji(),_&&ja(qt("#settings-toggle"))}function Cu(){let l=qt("#data-dialog");l.open&&(l.classList.add("closing"),setTimeout(()=>{l.classList.remove("closing"),l.close(),Ji()},190))}function tl(l){Bn&&(l!=="directory"&&(qt("#panel").classList.add("closed"),qt("#search").blur(),Ji()),l!=="detail"&&ta(!1),l!=="settings"&&Qa(!1),l!=="data"&&Cu())}let F1='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';function gp(l,g,{cat:_="",sub:b="",hero:w=null,featured:L=!1}={}){tl("detail");let N=qt("#card"),X=N.classList.contains("show");N.replaceChildren(),N.classList.toggle("featured",L);let H=Te("div","card-head"),U=Te("div","card-content"+(X?" swap":"")),J=Te("button","close icon-btn");J.innerHTML=F1,J.setAttribute("aria-label","\u5173\u95ED\u5730\u70B9\u8BE6\u60C5"),J.onclick=()=>ta();let q=Te("h2","",l);q.tabIndex=-1,H.append(Te("span","tag"+(_?" c-"+_:""),g),q),b&&H.append(Te("p","sub",b)),U.tabIndex=0,U.setAttribute("role","region"),U.setAttribute("aria-label","\u5730\u70B9\u8BE6\u7EC6\u5185\u5BB9");let k=document.activeElement,K=k===Ka||N.contains(k),Q=Te("div","sheet-grip");return Q.setAttribute("aria-hidden","true"),w&&N.append(w),N.append(J,H,U,Q),X||Wa(N),Ji(),requestAnimationFrame(Ji),(K||Ja())&&ja(q),U}let{open:xp,close:B1}=n1({reducedMotion:co,onToggle:()=>Ji(),focusLost:Ja,restoreFocus:ic,fallbackFocus:()=>qt("#card .card-head h2")}),yp={temple:"\u5BFA\u9662",sight:"\u666F\u70B9",nature:"\u5C71\u6C34\u666F\u89C2",village:"\u6751\u843D\u5730\u540D",service:"\u516C\u5171\u670D\u52A1",transport:"\u4EA4\u901A",hotel:"\u4F4F\u5BBF"},z1="17356648281",_p="173 5664 8281";function vp(l){let g=Te("details","more");return g.append(Te("summary","",l)),g}function k1(l,g,_){let b=Te("button","btn "+l);return b.type="button",b.innerHTML=g,b.append(_),b}let H1='<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>',V1='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',G1='<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>';function Mp(l){let g=t.routes?.find(H=>H.id==="juzhilin-halfday"),_=ri?.canResume?ri.active:null,b=l.querySelector(".route-teaser"),w=_?"resume:"+_.id:g?"start":"";if((b?.dataset.kind||"")===w)return;if(!w){b?.remove();return}let L=Te("button","route-teaser"),N=Te("span","");L.type="button",L.dataset.kind=w,L.innerHTML=H1,_?(N.append(Te("b","","\u7EE7\u7EED\u8DEF\u7EBF\u9884\u6F14"),Te("small","",_.short+" \xB7 \u4ECE\u521A\u624D\u6682\u505C\u7684\u4F4D\u7F6E\u7EE7\u7EED")),L.onclick=()=>ri.canResume&&ri.active===_?ri.startPreview():ri.open(_.id)):(N.append(Te("b","","\u4ECE\u8FD9\u91CC\u51FA\u53D1 \xB7 "+g.short),Te("small","",`${g.duration} \xB7 \u8089\u8EAB\u5B9D\u6BBF \u2192 \u5316\u57CE\u5BFA \u2192 \u7F06\u8F66\u4E0A\u767E\u5C81\u5BAB \xB7 \u770B\u8DEF\u7EBF`)),L.onclick=()=>ri?.open(g.id)),L.append(N);let X=l.querySelector(".card-summary");if(b){let H=document.activeElement===b;b.replaceWith(L),H&&L.focus({preventScroll:!0})}else X?X.after(L):l.append(L)}function W1(){let l=qt("#card");l.classList.contains("show")&&l.classList.contains("featured")&&Mp(l.querySelector(".card-content"))}function go(l,g){mp(),nc(),Zi=l,l.el&&l.el.classList.add("selected");let _=++Za,b=()=>{let N=null;if(l.featured){N=Te("div","card-hero");let k=[["jzl-1",640],["jzl-2",541],["jzl-5",720],["jzl-6",540],["jzl-3",540],["jzl-4",640]],K=k.map(([Q])=>{let ct=`media/juzhilin/${Q}.jpg`;return window.__JIUHUA_MEDIA__?.[ct]||ct});for(let[Q,ct]of K.entries()){let gt=Te("a");gt.href=ct,gt.target="_blank",gt.rel="noopener",gt.onclick=mt=>{mt.preventDefault(),xp(K,Q,void 0,void 0,gt)};let Bt=Te("img");Bt.width=960,Bt.height=k[Q][1],Bt.src=ct,Bt.alt="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",Bt.loading="lazy",gt.append(Bt),N.append(gt)}}let X=[...l.photos||[],...l.viewing?.photos||[]];if(X.length){N=Te("div","card-hero");let k=X,K=k.map(Q=>window.__JIUHUA_MEDIA__?.[Q.src]||Q.src);for(let[Q,ct]of k.entries()){let gt=Te("a");gt.href=K[Q],gt.setAttribute("aria-label",ct.alt+"\uFF0C\u70B9\u5F00\u653E\u5927"),gt.onclick=$t=>{$t.preventDefault(),xp(K,Q,l.n,k,gt)};let Bt=Te("img"),mt=window.__JIUHUA_MEDIA__,Yt=ct.thumb&&(mt?mt[ct.thumb]:ct.thumb);Bt.src=Yt||K[Q],Bt.width=ct.width,Bt.height=ct.height,Bt.alt=ct.alt,Bt.loading="lazy",gt.append(Bt),ct.takenAt&&gt.append(Te("span","photo-date",ct.takenAt.slice(0,4)+"\u5E74\u5B9E\u62CD \xB7 \u70B9\u5F00\u653E\u5927")),N.append(gt)}}let H=gp(l.displayName||(l.featured?l.shortName:l.n),l.featured?"\u7CBE\u9009\u6C11\u5BBF \xB7 \u5B9E\u62CD\u5EFA\u6A21":yp[l.category]||"\u5730\u70B9",{cat:l.category,hero:N,featured:!!l.featured}),U=Te("div","chips");(l.address||l.zone)&&U.append(Te("span","",l.address||l.zone)),l.featured&&U.append(Te("span","","\u4E1A\u4E3B\u5B9E\u62CD \xB7 \u4E09\u7EF4\u5EFA\u6A21")),U.append(Te("span","",`\u6D77\u62D4\u7EA6 ${Math.round(f(v(l.x,l.z)))} m`)),l.halls?.length&&U.append(Te("span","",`\u6BBF\u5802 ${l.halls.length} \u5904`)),l.transit?.length&&U.append(Te("span","","\u666F\u533A\u4EA4\u901A\u7AD9\u70B9"));let J=Te("div","card-summary");if(J.append(U),H.append(J),l.featured&&Mp(H),l.featured&&H.append(Te("p","lead","\u4E09\u5C42\u9000\u53F0\u7684\u5C71\u5730\u6C11\u5BBF\uFF1A\u5C4B\u9876\u9732\u53F0\u8FDC\u773A\u4E5D\u534E\u8BF8\u5CF0\uFF0C\u4E8C\u5C42\u6728\u5E73\u53F0\u4E0E\u7F57\u6C49\u677E\u5C0F\u9662\uFF0C\u95E8\u524D\u505C\u8F66\u573A\u5E26\u5145\u7535\u6869\uFF0C\u6321\u5899\u4E0A\u65B9\u662F\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u3002")),l.highlight){let k=Te("p","highlight");k.append(Te("b","","\u770B\u70B9"),l.highlight),H.append(k)}if(l.note&&H.append(Te("p","lead",l.note)),l.story?.length){let k=Te("div","story-box");k.append(Te("h4","",l.story.some(K=>K.kind==="\u5730\u8C8C")?"\u5730\u8C8C\u770B\u70B9":"\u6587\u5316\u770B\u70B9"));for(let K of l.story){let Q=Te("p","story");Q.append(Bd(K.kind),K.text),k.append(Q)}H.append(k)}else l.architecture&&H.append(Te("p","",l.architecture));if(l.transit?.length){let k=Te("div","transit");for(let K of l.transit)k.append(Te("p","",`${K.route}${K.stop&&K.route!==K.stop?`\uFF08${K.stop}\u7AD9\uFF09`:""}\uFF1A${K.hours}`)),K.order&&k.append(Te("small","",K.order)),K.phone&&k.append(Te("small","",`\u54A8\u8BE2 ${K.phone}`));k.append(Te("small","",`\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6 \xB7 \u4E5D\u534E\u5C71\u98CE\u666F\u533A\u5B98\u7F51 ${t.transit?.retrieved||""} \u67E5\u8BE2`)),H.append(k)}let q=vp(l.featured?"\u5EFA\u6A21\u8BF4\u660E":l.photos?.length?"\u8D44\u6599\u4E0E\u7167\u7247\u51FA\u5904":"\u8D44\u6599\u4E0E\u4F9D\u636E");if(l.storySources?.length){let k=Tu({sources:l.storySources});k.prepend(Te("span","","\u6587\u5B57\u51FA\u5904")),q.append(k)}if(l.halls?.length&&q.append(Te("p","",`\u5BFA\u5185\u6BBF\u5802 ${l.halls.length} \u5904\uFF1A${l.halls.slice(0,8).map(k=>k.n).join("\u3001")}${l.halls.length>8?"\u7B49":""}\uFF1B\u9760\u8FD1\u65F6\u663E\u793A\u4E3A\u5C0F\u6807\u6CE8\u3002`)),l.photos?.length){let k=Te("div","photo-credits");k.append(Te("h4","",`\u5B9E\u62CD\u7167\u7247 \xB7 ${l.photos.length} \u5F20`));for(let K of l.photos)k.append(Te("p","",K.alt),zd(K));q.append(k)}for(let k of[`\u5B9A\u4F4D\uFF1A${A1(l)}`,l.story?.length&&l.architecture,l.modelNote,l.positionNote,l.viewing?.source,l.aliases?.length&&!l.featured&&"\u5176\u4ED6\u540D\u79F0\uFF1A"+l.aliases.slice(0,4).join("\u3001"),l.category==="village"&&l.addressCount&&`\u7EA6 ${l.addressCount} \u4E2A\u516C\u5F00\u5730\u5740\u542B\u6B64\u5730\u540D\u3002`,l.quality?.startsWith("legacy")&&"\u6B64\u70B9\u6CBF\u7528\u539F\u7248\u5BFC\u89C8\u4F4D\u7F6E\uFF0C\u5C1A\u672A\u83B7\u5F97\u72EC\u7ACB\u5750\u6807\u8BC1\u636E\uFF1B\u865A\u7EBF\u6807\u6CE8\u8868\u793A\u5F85\u6838\u3002"])k&&q.append(Te("p","",k));if(q.append(Te("p","coords",`${l.lon?.toFixed(6)??""}\xB0E \xB7 ${l.lat?.toFixed(6)??""}\xB0N`),Tu(l)),H.append(q),l.featured){let k=Te("div","card-actions"),K=Te("a","btn accent");K.href="tel:"+z1,K.innerHTML=G1,K.append(Te("span","full","\u81F4\u7535 "+_p),Te("span","short","\u81F4\u7535\u6C11\u5BBF")),K.setAttribute("aria-label","\u81F4\u7535\u5C45\u4E4B\u6797\u6C11\u5BBF "+_p),k.append(K),J.append(k)}};if(Bn&&(qt("#panel").classList.add("closed"),Ji()),Li(".place-item").forEach(N=>N.classList.toggle("selected",N.dataset.name===l.n)),!g){ri?.stopPreview(),yi.cancel(),b();return}let w=qt("#card");w.classList.contains("show")&&Wo(w,440),dp(),Su();let L=l.featured?bu():pp(l);qt("#flight-hint .fh-name").textContent=l.displayName||(l.featured?l.shortName:l.n),Ws(L,fp(L),()=>{if(_!==Za||Zi!==l){Ji();return}w.classList.add("arrive"),b(),clearTimeout(w._arrive),w._arrive=setTimeout(()=>w.classList.remove("arrive"),1600)},150)}function X1(l){let g=um(l,rp);if(g){go(g,!1);return}mp(),ri?.stopPreview(),yi.cancel(),Za++,nc();let _=l.positionQuality==="ml_roofprint",b=gp(l.name||l.precinct||l.templeGuess||"\u5BFA\u9662\u5EFA\u7B51","\u5BFA\u9662\u5EFA\u7B51",{cat:"temple",sub:l.precinct?`${l.precinct} \u5BFA\u9662\u8303\u56F4\u5185`:""}),w=Te("div","chips");w.append(Te("span","",`\u5360\u5730\u7EA6 ${Math.round(l.area)} m\xB2`),Te("span","",`${l.levels||"-"} \u5C42`),Te("span","",`\u5899\u9AD8 ${l.wallHeight.toFixed(1)} m`)),b.append(w);let L=vp("\u5916\u89C2\u4E0E\u6570\u636E\u4F9D\u636E");L.append(Te("p","",_?"\u5E73\u9762\u8F6E\u5ED3\u6765\u81EA\u5F71\u50CF\u8BC6\u522B\uFF0C\u53EF\u80FD\u5305\u542B\u8BC6\u522B\u8BEF\u5DEE\u3002":"\u5E73\u9762\u5F62\u72B6\u4E0E\u671D\u5411\u6765\u81EA\u5730\u56FE\u8BB0\u5F55\u3002")),l.styleRule&&L.append(Te("p","",`\u5916\u89C2\u4F9D\u636E\uFF08${{observed:"\u7167\u7247\u89C2\u5BDF",documented:"\u6587\u732E\u8BB0\u8F7D",inferred:"\u63A8\u65AD",secondary:"\u4E8C\u624B\u8D44\u6599"}[l.styleCertainty]||l.styleCertainty||"\u63A8\u65AD"}\uFF09\uFF1A${l.styleRule}\u3002\u9010\u680B\u697C\u5C42\u4E0E\u95E8\u7A97\u672A\u7ECF\u5B9E\u6D4B\u3002`)),L.append(Tu({sources:[{name:"\u67E5\u770B\u5EFA\u7B51\u6570\u636E\u6765\u6E90",url:l.source}]})),b.append(L);let N=Te("div","card-actions"),X=k1("ghost",V1,"\u73AF\u770B\u8FD9\u680B\u5EFA\u7B51");X.onclick=()=>{dp(),Ws(ar(...l.center,Math.max(70,l.width*3),Mu()+70,66)),Su()},N.append(X),b.append(N)}let bp=new zh,Sp=new de;function q1(l){if(yi.active||!Nt.visible)return;Sp.set(l.clientX/innerWidth*2-1,-l.clientY/innerHeight*2+1),bp.setFromCamera(Sp,Gt);let g=bp.intersectObjects(hn,!0)[0],_=g&&hm(g.object,S1,rp);if(_){go(_,!1);return}let b=g&&fm(g.object,g.faceIndex,t.buildings,lp);b?.style==="temple"?X1(b):Bn&&ta()}let Ep=l=>$l==="all"||(T1[$l]||[$l]).includes(l.category);function Y1(l,g=$o){return Ep(l)&&ap.score(l,g)>=0}function rc(l){let g=qt("#place-list");g.classList.toggle("animate",!!l),g.replaceChildren();let _=ap.search($o,{accept:w=>Ep(w)&&(qr($o)?!0:w.searchable||w===or)});qt("#list-summary").textContent=`${_.length} \u4E2A\u7ED3\u679C \xB7 \u53EF\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u516C\u5171\u8BBE\u65BD\u4E0E\u5C45\u4E4B\u6797`;let b=_.slice(0,$o?400:220);b.forEach((w,L)=>{let N=Te("button","place-item"+(w===or?" featured":"")+(w===Zi?" selected":""));l&&(N.style.animationDelay=Math.min(L,14)*16+"ms"),N.dataset.name=w.n,N.dataset.placeId=w.placeId,N.type="button",N.append(Te("span","pi-icon c-"+w.category,w===or?"\u5BBF":w1[w.category]||"\xB7"));let X=Te("span","pi-text");X.append(Te("strong","",w.displayName||(w===or?w.shortName:w.n)),Te("small",pu(w)?"estimate":"",w===or?`\u7CBE\u9009\u6C11\u5BBF \xB7 ${w.address}`:[yp[w.category],w.highlight||(w.viewing?`\u53EF\u8FDC\u773A${w.viewing.name}`:w.zone)].filter(Boolean).join(" \xB7 ")+(pu(w)?" \xB7 \u4F4D\u7F6E\u5F85\u6838":""))),N.append(X),N.onclick=()=>go(w,!0),g.append(N)}),_.length>b.length&&g.append(Te("p","empty",`\u53E6\u6709 ${_.length-b.length} \u4E2A\u70B9\u4F4D\u672A\u5217\u51FA\uFF0C\u8BF7\u8F93\u5165\u540D\u79F0\u3001\u95E8\u724C\u6216\u6751\u540D\u7F29\u5C0F\u8303\u56F4\u3002`)),_.length||g.append(Te("p","empty","\u6CA1\u6709\u5339\u914D\u7684\u5730\u70B9\u3002\u53EF\u4EE5\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u6751\u540D\u6216\u8F66\u7AD9\u3001\u516C\u5395\u3001\u505C\u8F66\u573A\uFF0C\u4F8B\u5982\u201C\u5316\u57CE\u5BFA\u201D\u201C\u51E4\u51F0\u677E\u201D\u201C\u8F66\u7AD9\u201D\u3002"))}let $1=rm(qt("#search"),l=>{$o=l,ot=!0,rc()}),Z1=()=>$1.flush();Li("[data-category]").forEach(l=>l.onclick=()=>{Z1(),$l=l.dataset.category,Li("[data-category]").forEach(g=>g.classList.toggle("active",g===l)),rc(!0)}),rc();function wp(){O1(qt(".panel-tabs"),qt(".panel-tabs .active"),"--tab-x","--tab-w")}function oc(l){let g=qt(".panel-tabs .active")?.dataset.tab;Li(".panel-tabs [data-tab]").forEach(_=>{let b=_.dataset.tab===l;_.classList.toggle("active",b),_.setAttribute("aria-selected",b),_.tabIndex=b?0:-1}),qt("#tab-routes").hidden=l!=="routes",qt("#tab-places").hidden=l!=="places",qt("#tab-guide").hidden=l!=="guide",l==="places"&&g!=="places"&&rc(!0),wp()}function el(l){let g=qt("#panel"),_=document.activeElement;g.classList.contains("closed")&&!g.contains(_)&&(Ru=_!==document.body?_:null),ri?.stopPreview(),!Bn&&(qt("#card").classList.contains("show")||yi.destination?.onDone)&&ta(!1),yi.cancel(),l&&oc(l),tl("directory"),g.classList.remove("closed"),il(),requestAnimationFrame(wp);let b=qt(".tab-pane:not([hidden])");ja(b?.id==="tab-places"?qt("#search"):b?.id==="tab-routes"&&!qt("#route-detail").hidden?qt("#route-detail"):qt('.panel-tabs [aria-selected="true"]'))}Li(".panel-tabs [data-tab]").forEach(l=>l.onclick=()=>oc(l.dataset.tab)),oc("routes"),$g(t,qt("#guide")),qt(".panel-tabs").addEventListener("keydown",l=>{let g=Li(".panel-tabs [data-tab]"),_=g.indexOf(document.activeElement),b={ArrowLeft:_-1,ArrowRight:_+1,Home:0,End:g.length-1}[l.key];if(_<0||b===void 0)return;l.preventDefault();let w=g[(b+g.length)%g.length];oc(w.dataset.tab),w.focus()});function Tp(){let l=qt("#panel"),g=l.contains(document.activeElement);return l.classList.add("closed"),qt("#search").blur(),il(),g}function Pu(l){(l||Ja())&&ic(Ru,qt("#route-hud .rh-list"),qt("#seal")),Ru=null}qt("#panel-close").onclick=()=>{let l=ri?.active&&!ri.canResume&&!qt("#tab-routes").hidden,g=Tp();l&&(ri.close(),Ko("town")),Pu(g)},qt("#panel-open").onclick=()=>el("places"),qt("#routes-open").onclick=()=>el("routes"),qt("#guide-open").onclick=()=>el("guide"),Bn&&qt("#panel").classList.add("closed"),qt("#settings-toggle").onclick=()=>{let l=qt("#settings").classList.contains("collapsed");l&&tl("settings"),Qa(l)},Qa(!1),cp=o1(qt("#lens-ring"),{reducedMotion:co,onSelect(l,g){l==="juzhilin"&&g!=="scroll"?go(or,!0):Ko(l)}});let Br=qt(".seal-dock"),ac=qt("#seal");function Ap(){let l=Li(".petal"),g=l.length,_=Math.min(138,innerWidth/2-40);l.forEach((b,w)=>{let L=(172-w*164/(g-1))*Math.PI/180;b.style.setProperty("--x",`${(Math.cos(L)*_).toFixed(1)}px`),b.style.setProperty("--y",`${(-Math.sin(L)*150-22).toFixed(1)}px`)})}Ap(),addEventListener("resize",Ap);function nl(l){Br.classList.toggle("open",l),document.body.classList.toggle("seal-open",l),ac.setAttribute("aria-expanded",String(l)),ac.setAttribute("aria-label",l?"\u6536\u8D77\u5BFC\u89C8\u83DC\u5355":"\u6253\u5F00\u5BFC\u89C8\u83DC\u5355\uFF1A\u627E\u5730\u70B9\u3001\u63A8\u8350\u8DEF\u7EBF\u3001\u5C45\u4E4B\u6797\u3001\u6E38\u89C8\u987B\u77E5"),l&&!Br.classList.contains("seen")&&(Br.classList.add("seen"),Ga.set("sealSeen","1")),qt("#petals").inert=!l,l&&requestAnimationFrame(()=>{Br.classList.contains("open")&&qt(".petal")?.focus({preventScroll:!0})})}Ga.get("sealSeen")&&Br.classList.add("seen"),qt("#petals").inert=!0,ac.onclick=()=>nl(!Br.classList.contains("open")),qt(".seal-scrim").onclick=()=>nl(!1),Li(".petal").forEach(l=>l.addEventListener("click",()=>nl(!1))),addEventListener("keydown",l=>{l.key==="Escape"&&Br.classList.contains("open")&&(l.preventDefault(),l.stopImmediatePropagation(),nl(!1),ac.focus({preventScroll:!0}))},!0),ge.addEventListener("gesturestart",()=>{Br.classList.contains("open")&&nl(!1)});function J1(l,g,_){let b=_*_*(3-2*_),w=l.target.clone().lerp(g.target,b),L=new ki().setFromVector3(l.pos.clone().sub(l.target)),N=new ki().setFromVector3(g.pos.clone().sub(g.target)),X=N.theta-L.theta;N.theta=L.theta+Math.atan2(Math.sin(X),Math.cos(X));let H=Math.min(.6,l.target.distanceTo(g.target)/(L.radius+N.radius)*.5),U=(q,k)=>q+(k-q)*b,J=new G().setFromSpherical(new ki(U(L.radius,N.radius)*(1+H*Math.sin(b*Math.PI)),U(L.phi,N.phi),U(L.theta,N.theta)));return{target:w,pos:w.clone().add(J)}}lr=r1(qt("#ruler"),{reducedMotion:co,onScrubStart(l){ri?.stopPreview(),yi.cancel(),ge.dispatchEvent({type:"gesturestart"}),ge.stopMotion?.(),ys={poses:l.map(g=>wu(g.view)),goal:null}},onScrub(l){if(!ys)return;let g=li(Math.floor(l),0,ys.poses.length-2);ys.goal=J1(ys.poses[g],ys.poses[g+1],li(l-g,0,1))},onCommit(l){ys=null,Ko(l,650)},onCancel(){ys=null,ge.stopMotion?.()},onSelect(l){l==="juzhilin"?go(or,!0):Ko(l)}}),gu.push((l,g)=>{let _=ys?.goal;if(!_)return;let b=co?1:1-Math.pow(.78,g/16.7);Gt.position.lerp(_.pos,b),ge.target.lerp(_.target,b)}),addEventListener("blur",()=>lr.cancel()),document.addEventListener("visibilitychange",()=>{document.hidden&&lr.cancel()}),lr.setStops(["town","juzhilin","baisui","tiantai"].map(l=>{let g=wu(l),_=qt(`.ruler-stop[data-view="${l}"]`);return{view:l,name:_.textContent,alt:f(g.target.y/xt.scale.y)}}));function j1(){let l=innerWidth,g=innerHeight,_=qt("#panel"),b=qt("#card"),w=!_.classList.contains("closed"),L=qt("#route-hud"),N=qt("#ruler"),X=N,H=document.body.classList.contains("map-chrome-hidden")?0:Bn?qt("#lens-ring").getBoundingClientRect().bottom:0,U=g,J=0,q=l,k=!!X?.offsetWidth&&getComputedStyle(X).visibility!=="hidden";if(Bn)w?_.offsetWidth>l*.6?U=_.offsetTop:q=_.offsetLeft:l>g&&k&&(q=N.offsetLeft-8);else{J=Rp(b.classList.contains("show")?b:w?_:null),k&&(q=N.offsetLeft-12);let K=qt(".map-meta");K.offsetHeight&&(U=Math.min(g,K.offsetTop-8))}return!L.hidden&&L.offsetParent&&(H=Math.max(H,L.getBoundingClientRect().bottom)),{left:J,top:H,right:q,bottom:U,shiftX:kr.x,shiftY:kr.y}}let K1="#lens-ring,#ruler,.ruler-alt,.stamp-tools,.tool-layers,.seal-dock,.map-meta>*,#route-hud,#flight-hint,.settings-wrap";function Q1(){let l=[];for(let g of Li(K1)){if(!g.offsetWidth||g.closest(".is-hidden")||getComputedStyle(g).visibility==="hidden")continue;let _=g.getBoundingClientRect();l.push([_.left,_.top,_.right,_.bottom])}return l}ri=Xg({routes:t.routes||[],scene:at,world:xt,camera:Gt,controls:ge,hAt:v,realH:f,fly:Ws,pose:ar,openPanel:el,isMobile:()=>Bn,visibleRect:j1,covers:Q1,onFrame:l=>gu.push(l),cancelFlight:()=>{yi.destination?.onDone||yi.cancel()},onPlaybackChange:()=>{cr=null,Zo&&Ji(),W1()},closeSheetsForRoute:()=>{let l=document.activeElement,g=Bn&&!qt("#panel").classList.contains("closed")&&qt("#panel").contains(l)||qt("#card").classList.contains("show")&&qt("#card").contains(l);ta(!1),Bn&&qt("#panel").classList.add("closed"),il(),g&&ja(qt("#route-hud .rh-play"))}}),qt("#route-hud .rh-close").onclick=()=>{let l=qt("#route-hud").contains(document.activeElement),g=qt("#card").classList.contains("show"),_=!!yi.destination?.onDone;ri.close(),g||_?Rs={...Eu(),view:"town"}:Ko("town"),(l||Ja())&&ic(g?qt("#card .card-head h2"):null,_?Ka:null,!Bn&&!qt("#panel").classList.contains("closed")?qt("#route-list .route-card"):null,qt("#seal"))},e1({compact:kd,closePanel:()=>Pu(Tp())}),addEventListener("sheetchange",()=>Ji()),qt("#layer-buildings").onchange=l=>Nt.visible=l.target.checked,qt("#layer-trees").onchange=l=>{np=l.target.checked,ip()},qt("#layer-trails").onchange=l=>ce.visible=l.target.checked,qt("#height").oninput=l=>{ge.dispatchEvent({type:"gesturestart"});let g=xt.scale.y;h=+l.target.value;let _=h/c;l.target.style.setProperty("--fill",(h-1)/.8*100+"%"),xt.scale.y=_,qt("#height-value").textContent=h===1?"\u771F\u5B9E\u6BD4\u4F8B \xD71.0":`\u5730\u5F62\u589E\u5F3A \xD7${h.toFixed(1)}`;let b=v(ge.target.x,ge.target.z)*(_-g);if(ge.target.y+=b,Gt.position.y+=b,Rs){let w=v(Rs.target.x,Rs.target.z)*(_-g);Rs.target.y+=w,Rs.pos.y+=w}for(let w of rr)w.label&&(w.label.position.y=(w.top+5)*_);for(let w of jl)w.label.position.y=(w.top+4)*_},qt("#data-content").innerHTML=i1({W:e,D:n,stats:t.stats,transit:t.transit,places:rr});let lc=null;qt("#guide-data")?.addEventListener("click",l=>{lc=l.currentTarget,tl("data"),qt("#data-dialog").showModal(),Ji()}),qt("#data-close").onclick=Cu,qt("#data-dialog").onclick=l=>{l.target===qt("#data-dialog")&&Cu()},qt("#data-dialog").addEventListener("close",()=>{Zo&&(lc?(el("guide"),ja(lc)):Ji(),lc=null)});let tx=43,zr={x:0,y:0},kr={x:0,y:0};function Lu(){let l=innerWidth,g=innerHeight,{x:_,y:b}=zr,w=l+2*Math.abs(_),L=g+2*Math.abs(b);Gt.aspect=w/L,Gt.fov=Math.atan(Math.tan(tx*Math.PI/360)*L/g)*360/Math.PI,w>l+1||L>g+1?Gt.setViewOffset(w,L,_>0?2*_:0,b>0?2*b:0,l,g):Gt.clearViewOffset(),Gt.updateProjectionMatrix()}function Rp(l){return l&&l.offsetWidth?l.offsetLeft+l.offsetWidth+12:0}function Ji(){let l=innerWidth,g=innerHeight,_=qt("#card"),b=qt("#panel"),w=document.body,L=!b.classList.contains("closed"),N=_.classList.contains("show"),X=!qt("#settings").classList.contains("collapsed"),H=!!yi.destination?.onDone,U=0,J=0,q=qt("#viewer").classList.contains("show"),k=L||N||H||!!ri?.active||qt("#data-dialog").open||q,K=Bn?k||X:!!ri?.active;w.classList.toggle("panel-open",L),w.classList.toggle("card-open",N),w.classList.toggle("settings-open",X),w.classList.toggle("card-flight",H),w.classList.contains("map-chrome-hidden")!==K&&(w.classList.toggle("map-chrome-hidden",K),K&&a1.stop());for(let gt of Li(".map-chrome")){let Bt=Bn?gt.id==="settings"?k:K:K&&gt.matches("#ruler,#lens-ring");if(gt.inert!==(Bt||q)&&(gt.inert=Bt||q),gt.classList.contains("is-hidden")!==Bt){gt.classList.toggle("is-hidden",Bt),gt.setAttribute("aria-hidden",String(Bt)),gt.matches("button")&&(gt.disabled=Bt);for(let mt of gt.querySelectorAll("button"))mt.disabled=Bt}}for(let gt of qt("#app").children){if(gt.id==="viewer"||gt.matches(".map-chrome,dialog"))continue;let Bt=q||gt.id==="panel"&&!Bn&&N;gt.inert!==Bt&&(gt.inert=Bt)}let Q=qt("#flight-hint"),ct=!co&&H&&!!Q.querySelector(".fh-name").textContent;if(ct&&!Q.classList.contains("show")?Wa(Q):!ct&&Q.classList.contains("show")&&Wo(Q,240),!Bn)U=-Rp(N?_:L||H?b:null)/2;else{let gt=N?_:L?b:null;if(gt&&gt.offsetWidth>l*.6){let Bt=qt("#lens-ring"),mt=K?gt===_?8:0:Bt.offsetTop+Bt.offsetHeight;J=Math.max(0,g/2-(mt+gt.offsetTop)/2)}else gt&&(U=Math.max(0,(l-gt.offsetLeft)/2))}kr={x:U,y:J},Zo||(zr={x:U,y:J},Lu())}function il(){ot=!0,xo(),R.setCeiling(x()),I(M);let l=innerWidth,g=innerHeight,_=kd(),b=_!==Bn;b&&(Bn=_,_&&(qt("#panel").classList.add("closed"),Qa(!1)),p.shadowMap.enabled=Re.castShadow=T()),p.setSize(l,g),Y.setSize(l,g);let w=!Bn&&!qt("#panel").classList.contains("closed");document.body.classList.toggle("with-panel",w),Ji(),Lu(),Ql(),b&&Zi&&qt("#card").classList.contains("show")&&!yi.active&&Ws(Zi.featured?bu():pp(Zi),700)}function ea(){let l=window.visualViewport,g=l?l.height:innerHeight,_=document.activeElement===qt("#search"),b=Bn&&_&&l?Math.max(0,innerHeight-l.height-l.offsetTop):0;document.documentElement.style.setProperty("--visible-height",`${Math.round(g)}px`),document.documentElement.style.setProperty("--keyboard-inset",b>120?`${Math.round(b)}px`:"0px"),document.body.classList.toggle("keyboard-open",b>120)}window.visualViewport?.addEventListener("resize",ea),window.visualViewport?.addEventListener("scroll",ea),addEventListener("focusin",ea),addEventListener("focusout",()=>requestAnimationFrame(ea)),addEventListener("resize",ea),ea(),addEventListener("keydown",l=>{let g=qt("#viewer");if(!g.hidden){l.key==="Escape"?B1():(l.key==="ArrowLeft"||l.key==="ArrowRight")&&g._go(l.key==="ArrowLeft"?-1:1);return}if(l.key==="Escape"&&!qt("#data-dialog").open){let _=qt("#panel"),b=Bn&&!_.classList.contains("closed"),w=_.contains(document.activeElement);ta(),tl("detail"),Bn||Qa(!1),b&&Pu(w)}}),addEventListener("resize",il),il();let sl=new G;function Cp(l,g=4,_=0){let b=Gt.position,w=l.label.position,L=_?1-_/Math.max(_*1.2,b.distanceTo(w)):1;for(let N=2;N<24&&N/24<L;N++){let X=N/24,H=b.x+(w.x-b.x)*X,U=b.z+(w.z-b.z)*X;if(!(Math.abs(H)>e/2||Math.abs(U)>n/2)&&v(H,U)*xt.scale.y>b.y+(w.y-b.y)*X+g)return!0}return!1}let Pp="#lens-ring,#ruler,.ruler-alt,.stamp-tools,.tool-layers,.seal-dock,.map-meta,#route-hud,#flight-hint,#panel,#card,.settings-wrap";function ex(l){let g=0,_=0;for(let b=l;b;b=b.offsetParent)g+=b.offsetLeft,_+=b.offsetTop;return[g,_,g+l.offsetWidth,_+l.offsetHeight]}function nx(){let l=innerWidth,g=innerHeight,_=!qt("#settings").classList.contains("collapsed");$=!1,ht=[],tt++;for(let b of Li(Pp)){if(!b.offsetWidth||b.closest(".is-hidden")||b.id==="panel"&&b.classList.contains("closed")||(b.id==="card"||b.id==="flight-hint")&&!b.classList.contains("show")||b.matches(".settings-wrap")&&!_||getComputedStyle(b).visibility==="hidden")continue;let w=ex(b);b.matches(".sheet")?(Bn?b.offsetWidth>l*.6?(w[0]=0,w[2]=l):(w[1]=0,w[2]=l):w[0]=w[1]=0,w[3]=g):(w[0]<16&&(w[0]=0),l-w[2]<16&&(w[2]=l),w[1]<16&&(w[1]=0),g-w[3]<16&&(w[3]=g)),(b.matches(".sheet")||Bn&&b.matches(".settings-wrap"))&&w.push(1),ht.push(w)}}function xo(){$=!0,xo.t||(ot=!0),clearTimeout(xo.t),xo.t=setTimeout(()=>{xo.t=0,$=ot=!0},520)}{let l=new MutationObserver(xo),g=window.ResizeObserver&&new ResizeObserver(xo);l.observe(document.body,{attributes:!0,attributeFilter:["class"]});for(let _ of Li(Pp))l.observe(_,{attributes:!0,attributeFilter:["class","hidden"]}),g?.observe(_)}function ix(l,g){let _=l.pos;if(_&&_.ox===g.ox&&_.oy===g.oy&&_.len===g.len&&_.ang===g.ang)return;l.pos=g;let b=l.el.style;b.setProperty("--dx",g.ox+"px"),b.setProperty("--dy",g.oy+"px"),b.setProperty("--len",g.len+"px"),b.setProperty("--ang",g.ang+"deg")}let sx=l=>({ox:0,oy:-l.stem,len:l.stem,ang:-90});function rx(l,g=!1){Ft++;let _=!1;E.length=0;let b=qt("#layer-labels").checked,w=[],L=innerWidth,N=innerHeight,X=Gt.position,H=op??(Bn?28:60);b&&!l&&$&&nx();let U=l||(b?ht:[]),J=U.filter(F=>F[4]),q=U.filter(F=>!F[4]),k=!qt("#panel").classList.contains("closed")&&!qt("#tab-places").hidden,K=document.body.classList.contains("route-on");for(let F of I1){let lt=F.label.position,bt=Math.hypot(lt.x-X.x,lt.y-X.y,lt.z-X.z),st=F===Zi?2:F.tier||0,_t=b&&(!K||F===Zi)&&(bt<F.limit||F===Zi||F.hall&&F.parent===Zi&&bt<900)&&(F.road||F.hall||F.featured||F===Zi||!k||Y1(F,$o)),dt=0,rt=0;if(_t){sl.copy(lt).project(Gt),dt=(sl.x+1)*L/2,rt=(1-sl.y)*N/2;let Pt=F.labelWidth/2,Ce=rt-F.labelHeight;if(sl.z>1||sl.z<0||(st?dt<4||dt>L-4||rt<4||rt>N-8:dt<Pt+4||dt>L-Pt-4||Ce<4||rt>N-18))_t=!1;else if(st){for(let Ut of st>1?J:U)if(dt>Ut[0]&&dt<Ut[2]&&rt>Ut[1]&&rt<Ut[3]){_t=!1;break}}else for(let Ut of U)if(dt-Pt<Ut[2]&&dt+Pt>Ut[0]&&Ce<Ut[3]&&rt+4>Ut[1]){_t=!1;break}}if(_t&&!F.road&&!F.featured){let Pt=st?Cp(F,F.occ?0:10,150):Cp(F);Pt!==F.occ?(F.occN=(F.occN||0)+1,F.occ===void 0||F.occN>=2?(F.occ=Pt,F.occN=0):_=!0):F.occN=0,F.occ&&(_t=!1)}w.push({p:F,dist:bt,x:dt,y:rt,v:_t,tier:st})}w.sort((F,lt)=>!!lt.p.featured-!!F.p.featured||(lt.p===Zi)-(F.p===Zi)||lt.tier-F.tier||F.p.p-lt.p.p||F.dist-lt.dist),Zl=0;let Q=(F,lt)=>Math.max(0,Math.min(F[2],lt[2])-Math.max(F[0],lt[0]))*Math.max(0,Math.min(F[3],lt[3])-Math.max(F[1],lt[1])),ct=(F,lt,bt)=>F>bt[0]&&F<bt[2]&&lt>bt[1]&&lt<bt[3],gt=(F,lt,bt,st,_t)=>{let dt=0,rt=1,Pt=bt-F,Ce=st-lt;for(let[Ut,ae]of[[-Pt,F-_t[0]],[Pt,_t[2]-F],[-Ce,lt-_t[1]],[Ce,_t[3]-lt]])if(Ut){let Lt=ae/Ut;if(Ut<0){if(Lt>rt)return!1;Lt>dt&&(dt=Lt)}else{if(Lt<dt)return!1;Lt<rt&&(rt=Lt)}}else if(ae<0)return!1;return rt-dt>.02},Bt=(F,lt)=>{let bt=(st,_t,dt)=>(_t[0]-st[0])*(dt[1]-st[1])-(_t[1]-st[1])*(dt[0]-st[0]);return bt(F[0],F[1],lt[0])*bt(F[0],F[1],lt[1])<0&&bt(lt[0],lt[1],F[0])*bt(lt[0],lt[1],F[1])<0},mt=[],Yt=[],$t=w.filter(F=>F.v&&F.tier).map(F=>[F.x,F.y,F.p]),Tt=0;for(let F of w){let lt=null;if(F.v){let bt=F.p,st=bt.labelWidth/2,_t=bt.labelHeight-bt.stem,dt=[F.x,F.y],rt=(Pt,Ce)=>{let Ut=[F.x+Pt-st,F.y+Ce-_t,F.x+Pt+st,F.y+Ce],ae=li(F.x,Ut[0],Ut[2]),Lt=li(F.y,Ut[1],Ut[3]),Wt=Math.hypot(ae-F.x,Lt-F.y);return{ox:Math.round(Pt*2)/2,oy:Math.round(Ce*2)/2,len:Wt<3?0:Math.round(Wt*2)/2,ang:Math.round(Math.atan2(Lt-F.y,ae-F.x)*180/Math.PI),r:Ut,t:[ae,Lt]}};if(F.tier){let Pt=[rt(0,-bt.stem)],Ce=bt.pos;Ce&&Pt.push(rt(Ce.ox,Ce.oy));let Ut=Ct=>{let zt=Math.max(0,2-Ct.r[0])+Math.min(0,L-2-Ct.r[2]),et=Math.max(0,2-Ct.r[1])+Math.min(0,N-2-Ct.r[3]);return zt||et?rt(Ct.ox+zt,Ct.oy+et):null},ae=q.some(Ct=>ct(F.x,F.y,Ct)),Lt=ae?280:190,Wt=bt.featured?7:4;for(let Ct of ae?[10,26,48,76,110,150,200,250]:[10,26,48,76,110,150])for(let zt=0;zt<12;zt++){let et=(zt*30-90)*Math.PI/180,Ht=Math.cos(et),ue=Math.sin(et),ie=Math.min(Math.abs(Ht)>.001?st/Math.abs(Ht):1e9,Math.abs(ue)>.001?_t/2/Math.abs(ue):1e9),Oe=rt(Ht*(Ct+ie),ue*(Ct+ie)+_t/2);Pt.push(Oe);let je=Ut(Oe);je&&Pt.push(je)}for(let Ct of q)if(!(Math.max(Ct[0]-F.x,F.x-Ct[2],Ct[1]-F.y,F.y-Ct[3])>40))for(let et of[rt(0,Ct[3]+4+_t-F.y),rt(0,Ct[1]-4-F.y),rt(Ct[0]-4-st-F.x,_t/2),rt(Ct[2]+4+st-F.x,_t/2)]){Pt.push(et);let Ht=Ut(et);Ht&&Pt.push(Ht)}let ye=null,ve=1/0,j=null,Rt=1/0;for(let Ct of Pt){let zt=Ct.r;if(zt[0]<1||zt[2]>L-1||zt[1]<1||zt[3]>N-1||Ct.len>Lt)continue;let et=.8*Math.max(0,Ct.len-bt.stem);if(Ce){let Oe=Math.hypot(Ct.ox-Ce.ox,Ct.oy-Ce.oy);et+=g?1.2*Oe+4*Math.max(0,Oe-70):Oe<2?-2:0}if(et>=ve)continue;let Ht=[zt[0]-2,zt[1]-2,zt[2]+2,zt[3]+2],ue=0;for(let Oe of U)ue+=4*Q(zt,Oe);for(let Oe of mt)ue+=4*Q(Ht,Oe);for(let[Oe,je,nn]of $t)(nn!==bt?ct(Oe,je,[Ht[0]-3,Ht[1]-3,Ht[2]+3,Ht[3]+3]):Ct!==Pt[0]&&ct(Oe,je,[Ht[0]-Wt,Ht[1]-Wt,Ht[2]+Wt,Ht[3]+Wt]))&&(ue+=nn===bt?3e3:1500);for(let[Oe,je]of Yt)gt(Oe[0],Oe[1],je[0],je[1],[zt[0]+3,zt[1]+3,zt[2]-3,zt[3]-3])&&(ue+=1200);if(F.tier<2&&ue||ue+et>=ve)continue;if(Ct.len){let[Oe,je]=Ct.t;for(let nn of mt)gt(F.x,F.y,Oe,je,[nn[0]+3,nn[1]+3,nn[2]-3,nn[3]-3])&&(et+=1200);for(let nn of Yt)Bt([dt,Ct.t],nn)&&(et+=600);for(let nn of q)!ct(F.x,F.y,nn)&&gt(F.x,F.y,Oe,je,[nn[0]-4,nn[1]-4,nn[2]+4,nn[3]+4])&&(et+=900)}let ie=ue+et;if(ie<ve&&(ve=ie,ye=Ct),!ue&&ie<Rt&&(Rt=ie,j=Ct),ie<=0)break}lt=F.tier>1?ye||Pt[0]:j,lt?(mt.push([lt.r[0]-2,lt.r[1]-2,lt.r[2]+2,lt.r[3]+2]),lt.len&&Yt.push([dt,lt.t]),Zl++):F.v=!1}else{let Pt=[F.x-st-2,F.y-bt.labelHeight-2,F.x+st+2,F.y+4];Tt>=H||mt.some(Ce=>Q(Pt,Ce))||$t.some(([Ce,Ut])=>ct(Ce,Ut,Pt))||Yt.some(([Ce,Ut])=>gt(Ce[0],Ce[1],Ut[0],Ut[1],Pt))?F.v=!1:(mt.push(Pt),Tt++,Zl++)}}ix(F.p,lt||sx(F.p)),F.v?(F.p.label.parent||at.add(F.p.label),F.p.label.visible=!0,E.push(F.p.label)):F.p.label.parent&&at.remove(F.p.label)}return _}function ox(){U1(),P.children=E.filter(g=>g.parent).concat(ri?.labelObjects||[],Fr),Y.render(P,Gt);let l=+Jo.style.zIndex||0;for(let g of ri?.labelObjects||[])if(g.element.classList.contains("named")){let _=1e3+(+g.element.style.zIndex||0);g.element.style.zIndex=_,l=Math.max(l,_+1)}Jo.style.zIndex=l,vt++}let rl=0,Lp=0,Iu=0,cc=!1,Hr=0,yo=0,ol=0,Cs=[],al=16.7,_o=0,Du=0,Uu=!0,Nu=!0,Ip=0,Dp=0,Up=0,Np=new Un,Op=new Un,Fp=new G,Bp=new gs;for(let l of["pointerdown","pointermove","wheel","keydown","input","change","click"])addEventListener(l,g=>{Iu=performance.now(),l!=="pointermove"&&!jo.contains(g.target)&&(cr=null),["keydown","input","change","click"].includes(l)&&(ot=!0)},{capture:!0,passive:!0});function hc(l){yo=l,Hr=performance.now()+3e3,Cs=[]}function uc(l,g){l=Math.max(0,Math.min(Hd,l));let _=di,b=vr;di=l,vr=g==="emergency",(l!==_||vr!==b)&&sp()}function zp(l,g){if(l.action==="resolution-down"||l.action==="resolution-up")return I(!1,g),!0;if(l.action==="tier-down"){if(Uu=!1,di>0)uc(yo===2&&di>ol?ol:di-1,"slow");else if(!vr)uc(0,"emergency");else return!1;return Ga.set("autoTier",di),!0}return!1}function ax(l,g){if(!(g-A<500)){if(Hr){if(g<Hr-2200||(Cs.push(Math.min(l,250)),g<Hr||Cs.length<12))return;let _=R.observe(Cs,g);if(al=_.mean,_o=0,zp(_,g)){hc(yo===2&&di>ol?2:1);return}if(Hr=0,Cs=[],Du=g+3e3,yo===1&&Uu&&_.fast&&R.limit===R.ceiling&&di<Hd&&!vr){Uu=!1,ol=di,uc(di+1,"probe"),hc(2);return}yo===2&&_.mean>22&&uc(ol,"probe-revert"),yo=0,Ga.set("autoTier",di);return}if(al=_o?al+(Math.min(l,250)-al)*.05:Math.min(l,250),_o++,Cs.push(Math.min(l,250)),Cs.length>240&&Cs.shift(),g>Du&&_o>45){let _=R.observe(Cs,g);zp(_,g),_o=0,Cs=[],Du=g+3e3}}}document.addEventListener("visibilitychange",()=>{document.hidden&&(cr=null),rl=0,cc=!1,Cs=[],_o=0,ot=!0,!document.hidden&&Hr&&hc(yo)});function kp(l){if(requestAnimationFrame(kp),document.hidden){rl=0;return}let g=rl?l-rl:16.7;rl=l;for(let J of gu)J(l,g);yi.update(l);let _=ge.update(),b=zr.x!==kr.x||zr.y!==kr.y;if(b){let J=co?1:1-Math.pow(.86,g/16.7);for(let q of["x","y"])zr[q]+=(kr[q]-zr[q])*J,Math.abs(zr[q]-kr[q])<.4&&(zr[q]=kr[q]);Lu()}let w=ir&&!Hr&&!yi.active&&!_&&!b&&!ri?.previewing&&l-Iu>1500;if(w&&!ot&&!Kl&&l-Lp<(l-Iu>8e3?98:48)){cc=!1;return}cc&&!w?ax(g,l):Hr||(Cs=[],_o=0),cc=!0,Lp=l,I(w,l),Up++;for(let J of fu){let q=co?J.phase:J.kind==="funicular"?(Math.sin(l/16e3)*.5+.5)*.96+.02:(l/14e4+J.phase)%1,k=J.curve.getPoint(q);J.g.position.copy(k),J.kind==="cable"&&(J.g.position.y-=5.5);let K=J.curve.getTangent(q);J.g.rotation.y=Math.atan2(-K.z,K.x)}let L=Gt.position.distanceTo(ge.target),N=Ur[di];for(let J of ln)J.visible=L<N.landmarkDist;for(let J of du)J.update(L);for(let J of Ya)J.trunk&&(J.trunk.visible=L<N.trunkDist);for(let J of Vn)J.visible=L<N.detailDist;if(uo){let J=Gt.position.distanceTo(uo.position),q=li(J/160,1,26);uo.scale.setScalar(q),uo.rotation.y=l/1400;let k=or;k?.label&&(k.label.position.y=(uo.userData.base+uo.userData.head*q)*xt.scale.y+2*q)}Gt.updateMatrixWorld();let X=!Np.equals(Gt.matrixWorld)||!Op.equals(Gt.projectionMatrix);X&&(Nu=!0);let H=ot||Nu&&l-Ip>=110;if(H){let J=Gt.position.distanceTo(Fp)>Math.max(.02,Gt.position.distanceTo(ge.target)*4e-4)||Bp.angleTo(Gt.quaternion)>4e-4;Fp.copy(Gt.position),Bp.copy(Gt.quaternion),Nu=rx(null,J)||J,Ip=l}if(H||X&&l-Dp>=110){Dp=l;let J=ge.target;Re.target.position.copy(J),Re.position.set(J.x-1200,J.y+2100,J.z-1300),qt("#north-arrow").style.transform=`rotate(${-Mu()}deg)`,lr&&!lr.dragging&&lr.setFromMap(f(v(J.x,J.z))),qt("#scene-status").textContent=L<350?"\u5EFA\u7B51\u8FD1\u666F \xB7 \u7EC6\u90E8\u590D\u539F":L<2100?"\u4E5D\u534E\u5C71\u8857\u533A \xB7 \u62D6\u52A8\u73AF\u770B":BS.matches?"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u53CC\u6307\u7F29\u653E";let q=L*2*Math.tan(43*Math.PI/360)/innerHeight*80;qt("#scale-line").textContent=q>1e3?`${(q/1e3).toFixed(1)} km`:`${Math.round(q/10)*10||5} m`}At(),p.render(at,Gt);let U=ri?.updateLabels(l);(X||H||U||Kl)&&ox(),ot=Kl=!1,Np.copy(Gt.matrixWorld),Op.copy(Gt.projectionMatrix),++E1===30&&console.info("Map verification",JSON.stringify(window.mapDiagnostics))}Zo=!0,sp(),hc(1),qt("#loading").classList.add("done"),setTimeout(()=>{qt("#loading").hidden=!0,document.body.classList.contains("map-chrome-hidden")||a1.start()},700),requestAnimationFrame(kp),window.mapDiagnostics={version:t.version,buildings:t.stats.buildings,places:rr.length,businesses:t.stats.businesses,trees:Xl.length,bamboo:cu.length,roads:t.roads.length,coordinateSystem:t.geo.crs,randomHouses:0,detailModel:"mapped footprints + area-rule facades; only \u5C45\u4E4B\u6797 named among businesses",signs:0,lanterns:kn.length,get drawCalls(){return p.info.render.calls},get frames(){return p.info.render.frame},get pixelRatio(){return p.getPixelRatio()},get quality(){return Ur[di].name+(vr?"-":"")},get tier(){return di},get frameMs(){return Math.round(al*10)/10},get triangles(){return p.info.render.triangles},get visibleLabels(){return Zl},get resolutionLimit(){return R.limit},get idleResolution(){return M},get spatialMode(){return du.some(l=>l.near)?"near":"far"},get labelPasses(){return vt},get labelSelections(){return Ft},get labelCovers(){return ht.map(l=>l.map(Math.round))},get coverMeasures(){return tt},get animationUpdates(){return Up}}}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
