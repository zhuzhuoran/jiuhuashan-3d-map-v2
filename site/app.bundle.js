var $r=i=>String(i??"").normalize("NFKC").toLowerCase().replace(/[\s()（）·.,，。\-_/]+/g,""),Sm=[["toilet",["\u516C\u5171\u5395\u6240","\u516C\u5395","\u5395\u6240","\u536B\u751F\u95F4","\u6D17\u624B\u95F4","wc"],i=>i.k==="\u516C\u5171\u5395\u6240"],["cable",["\u7D22\u9053","\u7F06\u8F66"],i=>i.category==="transport"&&/索道|缆车/.test(i.n)||i.k==="cable-car"],["bus",["\u666F\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u7AD9","\u5BA2\u8FD0\u7AD9","\u5DF4\u58EB\u7AD9","\u4E58\u8F66\u5904","\u8F66\u7AD9"],i=>i.category==="transport"&&/bus/.test(i.k)],["visitor",["\u6E38\u5BA2\u670D\u52A1\u5206\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3","\u6E38\u5BA2\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u7AD9"],i=>i.k==="\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3"],["ticket",["\u552E\u7968\u5904","\u552E\u7968\u70B9","\u552E\u7968\u4EAD","\u7968\u52A1"],i=>/售票/.test([i.n,...i.aliases||[]].join(" "))],["parking",["\u505C\u8F66\u573A","\u505C\u8F66\u5904","\u505C\u8F66\u4F4D","\u505C\u8F66"],i=>i.category==="service"&&/停车场|car park/.test(i.k)],["temple",["\u5BFA\u5E99","\u5BFA\u9662"],i=>i.category==="temple"],["hotel",["\u4F4F\u5BBF","\u9152\u5E97","\u65C5\u9986","\u65C5\u5E97"],i=>i.category==="hotel"],["guesthouse",["\u6C11\u5BBF","\u5BA2\u6808"],i=>i.category==="hotel"&&/民宿|客栈/.test(i.n+(i.k||""))],["sight",["\u666F\u70B9","\u666F\u89C2"],i=>["sight","nature"].includes(i.category)],["nature",["\u81EA\u7136\u666F\u89C2","\u5C71\u6C34\u666F\u89C2","\u5C71\u6C34"],i=>i.category==="nature"],["village",["\u6751\u843D","\u6751\u5E84","\u5730\u540D","\u793E\u533A"],i=>i.category==="village"],["service",["\u516C\u5171\u8BBE\u65BD","\u516C\u5171\u670D\u52A1"],i=>["service","transport"].includes(i.category)],["transport",["\u4EA4\u901A","\u4EA4\u901A\u8BBE\u65BD"],i=>i.category==="transport"]],ny=Sm.flatMap(([i,t])=>t.map(e=>({term:$r(e),id:i}))).sort((i,t)=>t.term.length-i.term.length);function iy(i){let t=[];for(let e of String(i??"").normalize("NFKC").toLowerCase().trim().split(/\s+/)){let n=$r(e),s="";for(;n;){let r=ny.find(a=>n.startsWith(a.term));r?(s&&t.push({text:s}),s="",t.push({group:r.id}),n=n.slice(r.term.length)):(s+=n[0],n=n.slice(1))}s&&t.push({text:s})}return t}function Em(i){let t=new Set,e=[];for(let a of i){if(!a.n||!Number.isFinite(a.x)||!Number.isFinite(a.z))continue;let o=a.placeId||a.n;if(t.has(o))continue;t.add(o);let c=[a.n,a.displayName].filter(Boolean).map($r),h=[a.shortName,...a.aliases||[],a.viewing?.name].filter(Boolean).map($r),u=[...c,...h,a.address,a.zone,a.k].filter(Boolean).map($r),p=new Set(Sm.filter(([,,x])=>x(a)).map(([x])=>x));e.push({place:a,names:c,aliases:h,texts:u,groups:p})}let n=null,s=new Map;function r(a){let o=String(a??"");if(o===n||(n=o,s=new Map,o.length>200))return s;let c=$r(a),h=iy(a);for(let u of e){let p=-1;if(!String(a??"").trim())p=0;else if(!c)p=-1;else if(u.names.includes(c))p=1e3;else if(u.aliases.includes(c))p=900;else if(h.length&&h.every(x=>x.group?u.groups.has(x.group):u.texts.some(m=>m.includes(x.text)))){let x=h.filter(m=>m.text);p=u.names.some(m=>m.startsWith(c))?800:u.names.some(m=>m.includes(c))?700:u.aliases.some(m=>m.includes(c))?600:x.some(m=>u.names.some(_=>_.includes(m.text)))?500:x.some(m=>u.aliases.some(_=>_.includes(m.text)))?400:200}s.set(u.place,p)}return s}return{score(a,o){return r(o).get(a)??-1},search(a,{accept:o=()=>!0}={}){let c=r(a);return e.filter(h=>c.get(h.place)>=0&&o(h.place)).sort((h,u)=>c.get(u.place)-c.get(h.place)||(u.place.featured?1:0)-(h.place.featured?1:0)||(h.place.p??99)-(u.place.p??99)||h.place.n.localeCompare(u.place.n,"zh-CN")).map(h=>h.place)}}}function wm(i,t,{delay:e=90}={}){let n=!1,s,r=()=>{clearTimeout(s),s=void 0},a=()=>{r(),n||t(i.value.trim())},o=u=>{r(),!(n||u?.isComposing)&&(s=setTimeout(a,e))},c=()=>{n=!0,r()},h=()=>{n=!1,o()};return i.addEventListener("input",o),i.addEventListener("compositionstart",c),i.addEventListener("compositionend",h),{flush:a,destroy(){r(),i.removeEventListener("input",o),i.removeEventListener("compositionstart",c),i.removeEventListener("compositionend",h)}}}function Tm(i){let t=1/0,e=-1/0;for(let n=0;n<i.length;n++)i[n]<t&&(t=i[n]),i[n]>e&&(e=i[n]);return{min:t,max:e}}var Am={"\u516C\u5395\uFF08\u4E09\u89D2\u6D32\u8F66\u7AD9\u505C\u8F66\u573A\u65C1\uFF09":609946470,"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":609892484,"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":609980796,"\u516C\u5171\u5395\u6240(AH-CIZ-0666)":609909660},sy={"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":"facility:toilet-dongya","\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":"facility:toilet-huxingshan",\u864E\u5F62\u5C71\u8F66\u7AD9:"transport:huxingshan-station"},gl=i=>sy[i]||`place:${i}`,Rm="\u4E1A\u4E3B\u6307\u8BA4 \xB7 \u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E";function Cm(i){i.places.some(e=>e.n==="\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09")||i.places.push({n:"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09",shortName:"\u516C\u5395",category:"service",k:"\u516C\u5171\u5395\u6240",p:3,zone:"\u4E5D\u534E\u8857\uFF08\u9547\u533A\uFF09",x:-1424,z:-17,lon:117.8115+-1424/95950,lat:30.482- -17/110900,address:"\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1",quality:"owner_reported",src:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09",sources:[{name:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09\uFF0C\u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E",url:""}],sourceFamilies:["owner"],coordinateMethod:"\u6A21\u578B\u5E73\u9762\u5750\u6807\u6309\u9879\u76EE\u6295\u5F71\u6362\u7B97\u4E3A\u8FD1\u4F3C WGS84",modelQuality:"schematic",note:"\u8BBE\u65BD\u7531\u4E1A\u4E3B\u6307\u8BA4\uFF1B\u4F4D\u7F6E\u53CA\u5F53\u524D\u5F00\u653E\u72B6\u6001\u672A\u72EC\u7ACB\u6838\u5B9E\u3002",searchable:!0});let t=i.places.find(e=>e.n==="\u864E\u5F62\u5C71\u8F66\u7AD9");t&&(t.aliases=[...new Set([...t.aliases||[],"\u864E\u5F62\u5C71\u8F66\u7AD9\u552E\u7968\u5904","\u864E\u5F62\u5C71\u552E\u7968\u5904"])]);for(let e of i.places)e.placeId=gl(e.n);return i.places}function Pm(i,t,e){for(let n=i;n;n=n.parent){if(n.userData?.placeId)return t.get(n.userData.placeId);if(n.userData?.landmark&&e.has(n.userData.landmark))return e.get(n.userData.landmark)}}function Lm(i,t){if(i?.style==="temple")for(let e of[i.name,i.precinct,i.templeGuess]){let n=t.get(e);if(n?.category==="temple")return n}}function Im(i,t,e,n){for(let s=i;s;s=s.parent){if(s.userData?.buildingId)return n.get(s.userData.buildingId);let r=s.userData?.triangleIds?.[t];if(r!==void 0)return e[r]}}var Go={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ry=0,Dm=1,oy=2;var gg=1,Id=2,Lr=3,ro=0,ys=1,pn=2;var no=0,Da=1,Um=2,Nm=3,Om=4,ay=5,Lo=100,ly=101,cy=102,Fm=103,Bm=104,hy=200,uy=201,fy=202,dy=203,Vf=204,Gf=205,py=206,my=207,gy=208,xy=209,yy=210,_y=211,vy=212,My=213,by=214,Sy=0,Ey=1,wy=2,ih=3,Ty=4,Ay=5,Ry=6,Cy=7,Dd=0,Py=1,Ly=2,io=0,Iy=1,Dy=2,Uy=3,Ud=4,Ny=5,Oy=6;var xg=300,Oa=301,Fa=302,Wf=303,Xf=304,$h=306,oo=1e3,Qs=1001,qf=1002,Ci=1003,zm=1004;var lf=1005;var xs=1006,Fy=1007;var Cl=1008;var so=1009,By=1010,zy=1011,Nd=1012,yg=1013,to=1014,eo=1015,Pl=1016,_g=1017,vg=1018,Do=1020,ky=1021,tr=1023,Hy=1024,Vy=1025,Uo=1026,Ba=1027,Gy=1028,Mg=1029,Wy=1030,bg=1031,Sg=1033,cf=33776,hf=33777,uf=33778,ff=33779,km=35840,Hm=35841,Vm=35842,Gm=35843,Eg=36196,Wm=37492,Xm=37496,qm=37808,Ym=37809,$m=37810,Zm=37811,Jm=37812,jm=37813,Km=37814,Qm=37815,t0=37816,e0=37817,n0=37818,i0=37819,s0=37820,r0=37821,df=36492,o0=36494,a0=36495,Xy=36283,l0=36284,c0=36285,h0=36286;var sh=2300,rh=2301,pf=2302,u0=2400,f0=2401,d0=2402;var wg=3e3,No=3001,qy=3200,Yy=3201,Zh=0,$y=1,Ws="",Fn="srgb",Dr="srgb-linear",Od="display-p3",Jh="display-p3-linear",oh="linear",si="srgb",ah="rec709",lh="p3";var fa=7680;var p0=519,Zy=512,Jy=513,jy=514,Tg=515,Ky=516,Qy=517,t_=518,e_=519,Yf=35044;var m0="300 es",$f=1035,Ir=2e3,ch=2001,mr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ki=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],g0=1234567,Sl=Math.PI/180,Ll=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ki[i&255]+Ki[i>>8&255]+Ki[i>>16&255]+Ki[i>>24&255]+"-"+Ki[t&255]+Ki[t>>8&255]+"-"+Ki[t>>16&15|64]+Ki[t>>24&255]+"-"+Ki[e&63|128]+Ki[e>>8&255]+"-"+Ki[e>>16&255]+Ki[e>>24&255]+Ki[n&255]+Ki[n>>8&255]+Ki[n>>16&255]+Ki[n>>24&255]).toLowerCase()}function Pi(i,t,e){return Math.max(t,Math.min(e,i))}function Fd(i,t){return(i%t+t)%t}function n_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function i_(i,t,e){return i!==t?(e-i)/(t-i):0}function El(i,t,e){return(1-e)*i+e*t}function s_(i,t,e,n){return El(i,t,1-Math.exp(-e*n))}function r_(i,t=1){return t-Math.abs(Fd(i,t*2)-t)}function o_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function a_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function l_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function c_(i,t){return i+Math.random()*(t-i)}function h_(i){return i*(.5-Math.random())}function u_(i){i!==void 0&&(g0=i);let t=g0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function f_(i){return i*Sl}function d_(i){return i*Ll}function Zf(i){return(i&i-1)===0&&i!==0}function p_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function m_(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),h=r((t+n)/2),u=a((t+n)/2),p=r((t-n)/2),x=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*u,c*p,c*x,o*h);break;case"YZY":i.set(c*x,o*u,c*p,o*h);break;case"ZXZ":i.set(c*p,c*x,o*u,o*h);break;case"XZX":i.set(o*u,c*_,c*m,o*h);break;case"YXY":i.set(c*m,o*u,c*_,o*h);break;case"ZYZ":i.set(c*_,c*m,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Hn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jh={DEG2RAD:Sl,RAD2DEG:Ll,generateUUID:pr,clamp:Pi,euclideanModulo:Fd,mapLinear:n_,inverseLerp:i_,lerp:El,damp:s_,pingpong:r_,smoothstep:o_,smootherstep:a_,randInt:l_,randFloat:c_,randFloatSpread:h_,seededRandom:u_,degToRad:f_,radToDeg:d_,isPowerOfTwo:Zf,ceilPowerOfTwo:p_,floorPowerOfTwo:hh,setQuaternionFromProperEuler:m_,normalize:Hn,denormalize:dr},xe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class i{constructor(t,e,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],u=n[4],p=n[7],x=n[2],m=n[5],_=n[8],v=s[0],d=s[3],g=s[6],A=s[1],M=s[4],L=s[7],P=s[2],T=s[5],N=s[8];return r[0]=a*v+o*A+c*P,r[3]=a*d+o*M+c*T,r[6]=a*g+o*L+c*N,r[1]=h*v+u*A+p*P,r[4]=h*d+u*M+p*T,r[7]=h*g+u*L+p*N,r[2]=x*v+m*A+_*P,r[5]=x*d+m*M+_*T,r[8]=x*g+m*L+_*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-n*r*u+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],p=u*a-o*h,x=o*c-u*r,m=h*r-a*c,_=e*p+n*x+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=p*v,t[1]=(s*h-u*n)*v,t[2]=(o*n-s*a)*v,t[3]=x*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(mf.makeScale(t,e)),this}rotate(t){return this.premultiply(mf.makeRotation(-t)),this}translate(t,e){return this.premultiply(mf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mf=new Sn;function Ag(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function uh(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function g_(){let i=uh("canvas");return i.style.display="block",i}var x0={};function wl(i){i in x0||(x0[i]=!0,console.warn(i))}var y0=new Sn().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_0=new Sn().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rc={[Dr]:{transfer:oh,primaries:ah,toReference:i=>i,fromReference:i=>i},[Fn]:{transfer:si,primaries:ah,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Jh]:{transfer:oh,primaries:lh,toReference:i=>i.applyMatrix3(_0),fromReference:i=>i.applyMatrix3(y0)},[Od]:{transfer:si,primaries:lh,toReference:i=>i.convertSRGBToLinear().applyMatrix3(_0),fromReference:i=>i.applyMatrix3(y0).convertLinearToSRGB()}},x_=new Set([Dr,Jh]),Vn={enabled:!0,_workingColorSpace:Dr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!x_.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Rc[t].toReference,s=Rc[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Rc[i].primaries},getTransfer:function(i){return i===Ws?oh:Rc[i].transfer}};function Ua(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gf(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var da,fh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{da===void 0&&(da=uh("canvas")),da.width=t.width,da.height=t.height;let n=da.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=da}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uh("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ua(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ua(e[n]/255)*255):e[n]=Ua(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},y_=0,dh=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=pr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xf(s[a].image)):r.push(xf(s[a]))}else r=xf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var __=0,Ps=class i extends mr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Qs,s=Qs,r=xs,a=Cl,o=tr,c=so,h=i.DEFAULT_ANISOTROPY,u=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:__++}),this.uuid=pr(),this.name="",this.source=new dh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(wl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===No?Fn:Ws),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case Qs:t.x=t.x<0?0:1;break;case qf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case Qs:t.y=t.y<0?0:1;break;case qf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return wl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Fn?No:wg}set encoding(t){wl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===No?Fn:Ws}};Ps.DEFAULT_IMAGE=null;Ps.DEFAULT_MAPPING=xg;Ps.DEFAULT_ANISOTROPY=1;var Bn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],u=c[4],p=c[8],x=c[1],m=c[5],_=c[9],v=c[2],d=c[6],g=c[10];if(Math.abs(u-x)<.01&&Math.abs(p-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+x)<.1&&Math.abs(p+v)<.1&&Math.abs(_+d)<.1&&Math.abs(h+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,L=(m+1)/2,P=(g+1)/2,T=(u+x)/4,N=(p+v)/4,Q=(_+d)/4;return M>L&&M>P?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=N/n):L>P?L<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(L),n=T/s,r=Q/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=N/r,s=Q/r),this.set(n,s,r,e),this}let A=Math.sqrt((d-_)*(d-_)+(p-v)*(p-v)+(x-u)*(x-u));return Math.abs(A)<.001&&(A=1),this.x=(d-_)/A,this.y=(p-v)/A,this.z=(x-u)/A,this.w=Math.acos((h+m+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jf=class extends mr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Bn(0,0,t,e),this.scissorTest=!1,this.viewport=new Bn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(wl("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===No?Fn:Ws),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xs,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ps(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new dh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ur=class extends Jf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ph=class extends Ps{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jf=class extends Ps{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],u=n[s+2],p=n[s+3],x=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=p;return}if(o===1){t[e+0]=x,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(p!==v||c!==x||h!==m||u!==_){let d=1-o,g=c*x+h*m+u*_+p*v,A=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){let P=Math.sqrt(M),T=Math.atan2(P,g*A);d=Math.sin(d*T)/P,o=Math.sin(o*T)/P}let L=o*A;if(c=c*d+x*L,h=h*d+m*L,u=u*d+_*L,p=p*d+v*L,d===1-o){let P=1/Math.sqrt(c*c+h*h+u*u+p*p);c*=P,h*=P,u*=P,p*=P}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],u=n[s+3],p=r[a],x=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*p+c*m-h*x,t[e+1]=c*_+u*x+h*p-o*m,t[e+2]=h*_+u*m+o*x-c*p,t[e+3]=u*_-o*p-c*x-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),u=o(s/2),p=o(r/2),x=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=x*u*p+h*m*_,this._y=h*m*p-x*u*_,this._z=h*u*_+x*m*p,this._w=h*u*p-x*m*_;break;case"YXZ":this._x=x*u*p+h*m*_,this._y=h*m*p-x*u*_,this._z=h*u*_-x*m*p,this._w=h*u*p+x*m*_;break;case"ZXY":this._x=x*u*p-h*m*_,this._y=h*m*p+x*u*_,this._z=h*u*_+x*m*p,this._w=h*u*p-x*m*_;break;case"ZYX":this._x=x*u*p-h*m*_,this._y=h*m*p+x*u*_,this._z=h*u*_-x*m*p,this._w=h*u*p+x*m*_;break;case"YZX":this._x=x*u*p+h*m*_,this._y=h*m*p+x*u*_,this._z=h*u*_-x*m*p,this._w=h*u*p-x*m*_;break;case"XZY":this._x=x*u*p-h*m*_,this._y=h*m*p-x*u*_,this._z=h*u*_+x*m*p,this._w=h*u*p+x*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],u=e[6],p=e[10],x=n+o+p;if(x>0){let m=.5/Math.sqrt(x+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pi(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=n*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-n*h,this._z=r*u+a*h+n*c-s*o,this._w=a*u-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),p=Math.sin((1-e)*u)/h,x=Math.sin(e*u)/h;return this._w=a*p+this._w*x,this._x=n*p+this._x*x,this._y=s*p+this._y*x,this._z=r*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(v0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(v0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),u=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+c*h+a*p-o*u,this.y=n+c*u+o*h-r*p,this.z=s+c*p+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yf.copy(this).projectOnVector(t),this.sub(yf)}reflect(t){return this.sub(yf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yf=new V,v0=new _s,ts=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Zs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zs):Zs.fromBufferAttribute(r,a),Zs.applyMatrix4(t.matrixWorld),this.expandByPoint(Zs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cc.copy(n.boundingBox)),Cc.applyMatrix4(t.matrixWorld),this.union(Cc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Zs),Zs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xl),Pc.subVectors(this.max,xl),pa.subVectors(t.a,xl),ma.subVectors(t.b,xl),ga.subVectors(t.c,xl),Zr.subVectors(ma,pa),Jr.subVectors(ga,ma),To.subVectors(pa,ga);let e=[0,-Zr.z,Zr.y,0,-Jr.z,Jr.y,0,-To.z,To.y,Zr.z,0,-Zr.x,Jr.z,0,-Jr.x,To.z,0,-To.x,-Zr.y,Zr.x,0,-Jr.y,Jr.x,0,-To.y,To.x,0];return!_f(e,pa,ma,ga,Pc)||(e=[1,0,0,0,1,0,0,0,1],!_f(e,pa,ma,ga,Pc))?!1:(Lc.crossVectors(Zr,Jr),e=[Lc.x,Lc.y,Lc.z],_f(e,pa,ma,ga,Pc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Tr=[new V,new V,new V,new V,new V,new V,new V,new V],Zs=new V,Cc=new ts,pa=new V,ma=new V,ga=new V,Zr=new V,Jr=new V,To=new V,xl=new V,Pc=new V,Lc=new V,Ao=new V;function _f(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ao.fromArray(i,r);let o=s.x*Math.abs(Ao.x)+s.y*Math.abs(Ao.y)+s.z*Math.abs(Ao.z),c=t.dot(Ao),h=e.dot(Ao),u=n.dot(Ao);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var v_=new ts,yl=new V,vf=new V,vs=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):v_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yl.subVectors(t,this.center);let e=yl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yl.copy(t.center).add(vf)),this.expandByPoint(yl.copy(t.center).sub(vf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ar=new V,Mf=new V,Ic=new V,jr=new V,bf=new V,Dc=new V,Sf=new V,Oo=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ar.copy(this.origin).addScaledVector(this.direction,e),Ar.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mf.copy(t).add(e).multiplyScalar(.5),Ic.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(Mf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ic),o=jr.dot(this.direction),c=-jr.dot(Ic),h=jr.lengthSq(),u=Math.abs(1-a*a),p,x,m,_;if(u>0)if(p=a*c-o,x=a*o-c,_=r*u,p>=0)if(x>=-_)if(x<=_){let v=1/u;p*=v,x*=v,m=p*(p+a*x+2*o)+x*(a*p+x+2*c)+h}else x=r,p=Math.max(0,-(a*x+o)),m=-p*p+x*(x+2*c)+h;else x=-r,p=Math.max(0,-(a*x+o)),m=-p*p+x*(x+2*c)+h;else x<=-_?(p=Math.max(0,-(-a*r+o)),x=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+x*(x+2*c)+h):x<=_?(p=0,x=Math.min(Math.max(-r,-c),r),m=x*(x+2*c)+h):(p=Math.max(0,-(a*r+o)),x=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+x*(x+2*c)+h);else x=a>0?-r:r,p=Math.max(0,-(a*x+o)),m=-p*p+x*(x+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Mf).addScaledVector(Ic,x),m}intersectSphere(t,e){Ar.subVectors(t.center,this.origin);let n=Ar.dot(this.direction),s=Ar.dot(Ar)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,x=this.origin;return h>=0?(n=(t.min.x-x.x)*h,s=(t.max.x-x.x)*h):(n=(t.max.x-x.x)*h,s=(t.min.x-x.x)*h),u>=0?(r=(t.min.y-x.y)*u,a=(t.max.y-x.y)*u):(r=(t.max.y-x.y)*u,a=(t.min.y-x.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-x.z)*p,c=(t.max.z-x.z)*p):(o=(t.max.z-x.z)*p,c=(t.min.z-x.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ar)!==null}intersectTriangle(t,e,n,s,r){bf.subVectors(e,t),Dc.subVectors(n,t),Sf.crossVectors(bf,Dc);let a=this.direction.dot(Sf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jr.subVectors(this.origin,t);let c=o*this.direction.dot(Dc.crossVectors(jr,Dc));if(c<0)return null;let h=o*this.direction.dot(bf.cross(jr));if(h<0||c+h>a)return null;let u=-o*jr.dot(Sf);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class i{constructor(t,e,n,s,r,a,o,c,h,u,p,x,m,_,v,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,u,p,x,m,_,v,d)}set(t,e,n,s,r,a,o,c,h,u,p,x,m,_,v,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=h,g[6]=u,g[10]=p,g[14]=x,g[3]=m,g[7]=_,g[11]=v,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xa.setFromMatrixColumn(t,0).length(),r=1/xa.setFromMatrixColumn(t,1).length(),a=1/xa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let x=a*u,m=a*p,_=o*u,v=o*p;e[0]=c*u,e[4]=-c*p,e[8]=h,e[1]=m+_*h,e[5]=x-v*h,e[9]=-o*c,e[2]=v-x*h,e[6]=_+m*h,e[10]=a*c}else if(t.order==="YXZ"){let x=c*u,m=c*p,_=h*u,v=h*p;e[0]=x+v*o,e[4]=_*o-m,e[8]=a*h,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=v+x*o,e[10]=a*c}else if(t.order==="ZXY"){let x=c*u,m=c*p,_=h*u,v=h*p;e[0]=x-v*o,e[4]=-a*p,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=v-x*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let x=a*u,m=a*p,_=o*u,v=o*p;e[0]=c*u,e[4]=_*h-m,e[8]=x*h+v,e[1]=c*p,e[5]=v*h+x,e[9]=m*h-_,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let x=a*c,m=a*h,_=o*c,v=o*h;e[0]=c*u,e[4]=v-x*p,e[8]=_*p+m,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=m*p+_,e[10]=x-v*p}else if(t.order==="XZY"){let x=a*c,m=a*h,_=o*c,v=o*h;e[0]=c*u,e[4]=-p,e[8]=h*u,e[1]=x*p+v,e[5]=a*u,e[9]=m*p-_,e[2]=_*p-m,e[6]=o*u,e[10]=v*p+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(M_,t,b_)}lookAt(t,e,n){let s=this.elements;return Rs.subVectors(t,e),Rs.lengthSq()===0&&(Rs.z=1),Rs.normalize(),Kr.crossVectors(n,Rs),Kr.lengthSq()===0&&(Math.abs(n.z)===1?Rs.x+=1e-4:Rs.z+=1e-4,Rs.normalize(),Kr.crossVectors(n,Rs)),Kr.normalize(),Uc.crossVectors(Rs,Kr),s[0]=Kr.x,s[4]=Uc.x,s[8]=Rs.x,s[1]=Kr.y,s[5]=Uc.y,s[9]=Rs.y,s[2]=Kr.z,s[6]=Uc.z,s[10]=Rs.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],u=n[1],p=n[5],x=n[9],m=n[13],_=n[2],v=n[6],d=n[10],g=n[14],A=n[3],M=n[7],L=n[11],P=n[15],T=s[0],N=s[4],Q=s[8],C=s[12],E=s[1],it=s[5],ct=s[9],Bt=s[13],J=s[2],ht=s[6],vt=s[10],Kt=s[14],Ot=s[3],Gt=s[7],zt=s[11],jt=s[15];return r[0]=a*T+o*E+c*J+h*Ot,r[4]=a*N+o*it+c*ht+h*Gt,r[8]=a*Q+o*ct+c*vt+h*zt,r[12]=a*C+o*Bt+c*Kt+h*jt,r[1]=u*T+p*E+x*J+m*Ot,r[5]=u*N+p*it+x*ht+m*Gt,r[9]=u*Q+p*ct+x*vt+m*zt,r[13]=u*C+p*Bt+x*Kt+m*jt,r[2]=_*T+v*E+d*J+g*Ot,r[6]=_*N+v*it+d*ht+g*Gt,r[10]=_*Q+v*ct+d*vt+g*zt,r[14]=_*C+v*Bt+d*Kt+g*jt,r[3]=A*T+M*E+L*J+P*Ot,r[7]=A*N+M*it+L*ht+P*Gt,r[11]=A*Q+M*ct+L*vt+P*zt,r[15]=A*C+M*Bt+L*Kt+P*jt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],u=t[2],p=t[6],x=t[10],m=t[14],_=t[3],v=t[7],d=t[11],g=t[15];return _*(+r*c*p-s*h*p-r*o*x+n*h*x+s*o*m-n*c*m)+v*(+e*c*m-e*h*x+r*a*x-s*a*m+s*h*u-r*c*u)+d*(+e*h*p-e*o*m-r*a*p+n*a*m+r*o*u-n*h*u)+g*(-s*o*u-e*c*p+e*o*x+s*a*p-n*a*x+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],p=t[9],x=t[10],m=t[11],_=t[12],v=t[13],d=t[14],g=t[15],A=p*d*h-v*x*h+v*c*m-o*d*m-p*c*g+o*x*g,M=_*x*h-u*d*h-_*c*m+a*d*m+u*c*g-a*x*g,L=u*v*h-_*p*h+_*o*m-a*v*m-u*o*g+a*p*g,P=_*p*c-u*v*c-_*o*x+a*v*x+u*o*d-a*p*d,T=e*A+n*M+s*L+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/T;return t[0]=A*N,t[1]=(v*x*r-p*d*r-v*s*m+n*d*m+p*s*g-n*x*g)*N,t[2]=(o*d*r-v*c*r+v*s*h-n*d*h-o*s*g+n*c*g)*N,t[3]=(p*c*r-o*x*r-p*s*h+n*x*h+o*s*m-n*c*m)*N,t[4]=M*N,t[5]=(u*d*r-_*x*r+_*s*m-e*d*m-u*s*g+e*x*g)*N,t[6]=(_*c*r-a*d*r-_*s*h+e*d*h+a*s*g-e*c*g)*N,t[7]=(a*x*r-u*c*r+u*s*h-e*x*h-a*s*m+e*c*m)*N,t[8]=L*N,t[9]=(_*p*r-u*v*r-_*n*m+e*v*m+u*n*g-e*p*g)*N,t[10]=(a*v*r-_*o*r+_*n*h-e*v*h-a*n*g+e*o*g)*N,t[11]=(u*o*r-a*p*r-u*n*h+e*p*h+a*n*m-e*o*m)*N,t[12]=P*N,t[13]=(u*v*s-_*p*s+_*n*x-e*v*x-u*n*d+e*p*d)*N,t[14]=(_*o*s-a*v*s-_*n*c+e*v*c+a*n*d-e*o*d)*N,t[15]=(a*p*s-u*o*s+u*n*c-e*p*c-a*n*x+e*o*x)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+n,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,u=a+a,p=o+o,x=r*h,m=r*u,_=r*p,v=a*u,d=a*p,g=o*p,A=c*h,M=c*u,L=c*p,P=n.x,T=n.y,N=n.z;return s[0]=(1-(v+g))*P,s[1]=(m+L)*P,s[2]=(_-M)*P,s[3]=0,s[4]=(m-L)*T,s[5]=(1-(x+g))*T,s[6]=(d+A)*T,s[7]=0,s[8]=(_+M)*N,s[9]=(d-A)*N,s[10]=(1-(x+v))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xa.set(s[0],s[1],s[2]).length(),a=xa.set(s[4],s[5],s[6]).length(),o=xa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Js.copy(this);let h=1/r,u=1/a,p=1/o;return Js.elements[0]*=h,Js.elements[1]*=h,Js.elements[2]*=h,Js.elements[4]*=u,Js.elements[5]*=u,Js.elements[6]*=u,Js.elements[8]*=p,Js.elements[9]*=p,Js.elements[10]*=p,e.setFromRotationMatrix(Js),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ir){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),x=(n+s)/(n-s),m,_;if(o===Ir)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ch)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ir){let c=this.elements,h=1/(e-t),u=1/(n-s),p=1/(a-r),x=(e+t)*h,m=(n+s)*u,_,v;if(o===Ir)_=(a+r)*p,v=-2*p;else if(o===ch)_=r*p,v=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-x,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xa=new V,Js=new Un,M_=new V(0,0,0),b_=new V(1,1,1),Kr=new V,Uc=new V,Rs=new V,M0=new Un,b0=new _s,mh=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],p=s[2],x=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Pi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pi(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pi(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pi(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Pi(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Pi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return M0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(M0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return b0.setFromEuler(this),this.setFromQuaternion(b0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mh.DEFAULT_ORDER="XYZ";var Il=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},S_=0,S0=new V,ya=new _s,Rr=new Un,Nc=new V,_l=new V,E_=new V,w_=new _s,E0=new V(1,0,0),w0=new V(0,1,0),T0=new V(0,0,1),T_={type:"added"},A_={type:"removed"},_i=class i extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S_++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new V,e=new mh,n=new _s,s=new V(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Un},normalMatrix:{value:new Sn}}),this.matrix=new Un,this.matrixWorld=new Un,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ya.setFromAxisAngle(t,e),this.quaternion.multiply(ya),this}rotateOnWorldAxis(t,e){return ya.setFromAxisAngle(t,e),this.quaternion.premultiply(ya),this}rotateX(t){return this.rotateOnAxis(E0,t)}rotateY(t){return this.rotateOnAxis(w0,t)}rotateZ(t){return this.rotateOnAxis(T0,t)}translateOnAxis(t,e){return S0.copy(t).applyQuaternion(this.quaternion),this.position.add(S0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(E0,t)}translateY(t){return this.translateOnAxis(w0,t)}translateZ(t){return this.translateOnAxis(T0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nc.copy(t):Nc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(_l,Nc,this.up):Rr.lookAt(Nc,_l,this.up),this.quaternion.setFromRotationMatrix(Rr),s&&(Rr.extractRotation(s.matrixWorld),ya.setFromRotationMatrix(Rr),this.quaternion.premultiply(ya.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(T_)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(A_)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,t,E_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,w_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let p=c[h];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),p=a(t.shapes),x=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),x.length>0&&(n.skeletons=x),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};_i.DEFAULT_UP=new V(0,1,0);_i.DEFAULT_MATRIX_AUTO_UPDATE=!0;_i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var js=new V,Cr=new V,Ef=new V,Pr=new V,_a=new V,va=new V,A0=new V,wf=new V,Tf=new V,Af=new V,Oc=!1,Ca=class i{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),js.subVectors(t,e),s.cross(js);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){js.subVectors(s,e),Cr.subVectors(n,e),Ef.subVectors(t,e);let a=js.dot(js),o=js.dot(Cr),c=js.dot(Ef),h=Cr.dot(Cr),u=Cr.dot(Ef),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let x=1/p,m=(h*c-o*u)*x,_=(a*u-o*c)*x;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getUV(t,e,n,s,r,a,o,c){return Oc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oc=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Pr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pr.x),c.addScaledVector(a,Pr.y),c.addScaledVector(o,Pr.z),c)}static isFrontFacing(t,e,n,s){return js.subVectors(n,e),Cr.subVectors(t,e),js.cross(Cr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return js.subVectors(this.c,this.b),Cr.subVectors(this.a,this.b),js.cross(Cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Oc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oc=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_a.subVectors(s,n),va.subVectors(r,n),wf.subVectors(t,n);let c=_a.dot(wf),h=va.dot(wf);if(c<=0&&h<=0)return e.copy(n);Tf.subVectors(t,s);let u=_a.dot(Tf),p=va.dot(Tf);if(u>=0&&p<=u)return e.copy(s);let x=c*p-u*h;if(x<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(_a,a);Af.subVectors(t,r);let m=_a.dot(Af),_=va.dot(Af);if(_>=0&&m<=_)return e.copy(r);let v=m*h-c*_;if(v<=0&&h>=0&&_<=0)return o=h/(h-_),e.copy(n).addScaledVector(va,o);let d=u*_-m*p;if(d<=0&&p-u>=0&&m-_>=0)return A0.subVectors(r,s),o=(p-u)/(p-u+(m-_)),e.copy(s).addScaledVector(A0,o);let g=1/(d+v+x);return a=v*g,o=x*g,e.copy(n).addScaledVector(_a,a).addScaledVector(va,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qr={h:0,s:0,l:0},Fc={h:0,s:0,l:0};function Rf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var un=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Vn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Vn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Vn.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Vn.workingColorSpace){if(t=Fd(t,1),e=Pi(e,0,1),n=Pi(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Rf(a,r,t+1/3),this.g=Rf(a,r,t),this.b=Rf(a,r,t-1/3)}return Vn.toWorkingColorSpace(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=Rg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ua(t.r),this.g=Ua(t.g),this.b=Ua(t.b),this}copyLinearToSRGB(t){return this.r=gf(t.r),this.g=gf(t.g),this.b=gf(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Vn.fromWorkingColorSpace(Qi.copy(this),t),Math.round(Pi(Qi.r*255,0,255))*65536+Math.round(Pi(Qi.g*255,0,255))*256+Math.round(Pi(Qi.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Vn.workingColorSpace){Vn.fromWorkingColorSpace(Qi.copy(this),e);let n=Qi.r,s=Qi.g,r=Qi.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let p=a-o;switch(h=u<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Vn.workingColorSpace){return Vn.fromWorkingColorSpace(Qi.copy(this),e),t.r=Qi.r,t.g=Qi.g,t.b=Qi.b,t}getStyle(t=Fn){Vn.fromWorkingColorSpace(Qi.copy(this),t);let e=Qi.r,n=Qi.g,s=Qi.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qr),this.setHSL(Qr.h+t,Qr.s+e,Qr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qr),t.getHSL(Fc);let n=El(Qr.h,Fc.h,e),s=El(Qr.s,Fc.s,e),r=El(Qr.l,Fc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qi=new un;un.NAMES=Rg;var R_=0,gr=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R_++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=Da,this.side=ro,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Gf,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new un(0,0,0),this.blendAlpha=0,this.depthFunc=ih,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Da&&(n.blending=this.blending),this.side!==ro&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vf&&(n.blendSrc=this.blendSrc),this.blendDst!==Gf&&(n.blendDst=this.blendDst),this.blendEquation!==Lo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ih&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==p0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},us=class extends gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ai=new V,Bc=new xe,Yn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=eo,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bc.fromBufferAttribute(this,e),Bc.applyMatrix3(t),this.setXY(e,Bc.x,Bc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ai.fromBufferAttribute(this,e),Ai.applyMatrix3(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ai.fromBufferAttribute(this,e),Ai.applyMatrix4(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ai.fromBufferAttribute(this,e),Ai.applyNormalMatrix(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ai.fromBufferAttribute(this,e),Ai.transformDirection(t),this.setXYZ(e,Ai.x,Ai.y,Ai.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Hn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yf&&(t.usage=this.usage),t}};var gh=class extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xh=class extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qe=class extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var C_=0,Gs=new Un,Cf=new _i,Ma=new V,Cs=new ts,vl=new ts,ki=new V,Rn=class i extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ag(t)?xh:gh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Sn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gs.makeRotationFromQuaternion(t),this.applyMatrix4(Gs),this}rotateX(t){return Gs.makeRotationX(t),this.applyMatrix4(Gs),this}rotateY(t){return Gs.makeRotationY(t),this.applyMatrix4(Gs),this}rotateZ(t){return Gs.makeRotationZ(t),this.applyMatrix4(Gs),this}translate(t,e,n){return Gs.makeTranslation(t,e,n),this.applyMatrix4(Gs),this}scale(t,e,n){return Gs.makeScale(t,e,n),this.applyMatrix4(Gs),this}lookAt(t){return Cf.lookAt(t),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cs.setFromBufferAttribute(r),this.morphTargetsRelative?(ki.addVectors(this.boundingBox.min,Cs.min),this.boundingBox.expandByPoint(ki),ki.addVectors(this.boundingBox.max,Cs.max),this.boundingBox.expandByPoint(ki)):(this.boundingBox.expandByPoint(Cs.min),this.boundingBox.expandByPoint(Cs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new V,1/0);return}if(t){let n=this.boundingSphere.center;if(Cs.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vl.setFromBufferAttribute(o),this.morphTargetsRelative?(ki.addVectors(Cs.min,vl.min),Cs.expandByPoint(ki),ki.addVectors(Cs.max,vl.max),Cs.expandByPoint(ki)):(Cs.expandByPoint(vl.min),Cs.expandByPoint(vl.max))}Cs.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)ki.fromBufferAttribute(o,h),c&&(Ma.fromBufferAttribute(t,h),ki.add(Ma)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],u=[];for(let E=0;E<o;E++)h[E]=new V,u[E]=new V;let p=new V,x=new V,m=new V,_=new xe,v=new xe,d=new xe,g=new V,A=new V;function M(E,it,ct){p.fromArray(s,E*3),x.fromArray(s,it*3),m.fromArray(s,ct*3),_.fromArray(a,E*2),v.fromArray(a,it*2),d.fromArray(a,ct*2),x.sub(p),m.sub(p),v.sub(_),d.sub(_);let Bt=1/(v.x*d.y-d.x*v.y);isFinite(Bt)&&(g.copy(x).multiplyScalar(d.y).addScaledVector(m,-v.y).multiplyScalar(Bt),A.copy(m).multiplyScalar(v.x).addScaledVector(x,-d.x).multiplyScalar(Bt),h[E].add(g),h[it].add(g),h[ct].add(g),u[E].add(A),u[it].add(A),u[ct].add(A))}let L=this.groups;L.length===0&&(L=[{start:0,count:n.length}]);for(let E=0,it=L.length;E<it;++E){let ct=L[E],Bt=ct.start,J=ct.count;for(let ht=Bt,vt=Bt+J;ht<vt;ht+=3)M(n[ht+0],n[ht+1],n[ht+2])}let P=new V,T=new V,N=new V,Q=new V;function C(E){N.fromArray(r,E*3),Q.copy(N);let it=h[E];P.copy(it),P.sub(N.multiplyScalar(N.dot(it))).normalize(),T.crossVectors(Q,it);let Bt=T.dot(u[E])<0?-1:1;c[E*4]=P.x,c[E*4+1]=P.y,c[E*4+2]=P.z,c[E*4+3]=Bt}for(let E=0,it=L.length;E<it;++E){let ct=L[E],Bt=ct.start,J=ct.count;for(let ht=Bt,vt=Bt+J;ht<vt;ht+=3)C(n[ht+0]),C(n[ht+1]),C(n[ht+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let x=0,m=n.count;x<m;x++)n.setXYZ(x,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,h=new V,u=new V,p=new V;if(t)for(let x=0,m=t.count;x<m;x+=3){let _=t.getX(x+0),v=t.getX(x+1),d=t.getX(x+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,d),o.add(u),c.add(u),h.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(d,h.x,h.y,h.z)}else for(let x=0,m=e.count;x<m;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(x+0,u.x,u.y,u.z),n.setXYZ(x+1,u.x,u.y,u.z),n.setXYZ(x+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,p=o.normalized,x=new h.constructor(c.length*u),m=0,_=0;for(let v=0,d=c.length;v<d;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*u;for(let g=0;g<u;g++)x[_++]=h[m++]}return new Yn(x,u,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,p=h.length;u<p;u++){let x=h[u],m=t(x,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let p=0,x=h.length;p<x;p++){let m=h[p];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],p=r[h];for(let x=0,m=p.length;x<m;x++)u.push(p[x].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},R0=new Un,Ro=new Oo,zc=new vs,C0=new V,ba=new V,Sa=new V,Ea=new V,Pf=new V,kc=new V,Hc=new xe,Vc=new xe,Gc=new xe,P0=new V,L0=new V,I0=new V,Wc=new V,Xc=new V,Je=class extends _i{constructor(t=new Rn,e=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){kc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=o[c],p=r[c];u!==0&&(Pf.fromBufferAttribute(p,t),a?kc.addScaledVector(Pf,u):kc.addScaledVector(Pf.sub(e),u))}e.add(kc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(r),Ro.copy(t.ray).recast(t.near),!(zc.containsPoint(Ro.origin)===!1&&(Ro.intersectSphere(zc,C0)===null||Ro.origin.distanceToSquared(C0)>(t.far-t.near)**2))&&(R0.copy(r).invert(),Ro.copy(t.ray).applyMatrix4(R0),!(n.boundingBox!==null&&Ro.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ro)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,x=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=x.length;_<v;_++){let d=x[_],g=a[d.materialIndex],A=Math.max(d.start,m.start),M=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let L=A,P=M;L<P;L+=3){let T=o.getX(L),N=o.getX(L+1),Q=o.getX(L+2);s=qc(this,g,t,n,h,u,p,T,N,Q),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=_,g=v;d<g;d+=3){let A=o.getX(d),M=o.getX(d+1),L=o.getX(d+2);s=qc(this,a,t,n,h,u,p,A,M,L),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=x.length;_<v;_++){let d=x[_],g=a[d.materialIndex],A=Math.max(d.start,m.start),M=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let L=A,P=M;L<P;L+=3){let T=L,N=L+1,Q=L+2;s=qc(this,g,t,n,h,u,p,T,N,Q),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let d=_,g=v;d<g;d+=3){let A=d,M=d+1,L=d+2;s=qc(this,a,t,n,h,u,p,A,M,L),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function P_(i,t,e,n,s,r,a,o){let c;if(t.side===ys?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ro,o),c===null)return null;Xc.copy(o),Xc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Xc);return h<e.near||h>e.far?null:{distance:h,point:Xc.clone(),object:i}}function qc(i,t,e,n,s,r,a,o,c,h){i.getVertexPosition(o,ba),i.getVertexPosition(c,Sa),i.getVertexPosition(h,Ea);let u=P_(i,t,e,n,ba,Sa,Ea,Wc);if(u){s&&(Hc.fromBufferAttribute(s,o),Vc.fromBufferAttribute(s,c),Gc.fromBufferAttribute(s,h),u.uv=Ca.getInterpolation(Wc,ba,Sa,Ea,Hc,Vc,Gc,new xe)),r&&(Hc.fromBufferAttribute(r,o),Vc.fromBufferAttribute(r,c),Gc.fromBufferAttribute(r,h),u.uv1=Ca.getInterpolation(Wc,ba,Sa,Ea,Hc,Vc,Gc,new xe),u.uv2=u.uv1),a&&(P0.fromBufferAttribute(a,o),L0.fromBufferAttribute(a,c),I0.fromBufferAttribute(a,h),u.normal=Ca.getInterpolation(Wc,ba,Sa,Ea,P0,L0,I0,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:c,c:h,normal:new V,materialIndex:0};Ca.getNormal(ba,Sa,Ea,p.normal),u.face=p}return u}var bi=class i extends Rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],p=[],x=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(p,2));function _(v,d,g,A,M,L,P,T,N,Q,C){let E=L/N,it=P/Q,ct=L/2,Bt=P/2,J=T/2,ht=N+1,vt=Q+1,Kt=0,Ot=0,Gt=new V;for(let zt=0;zt<vt;zt++){let jt=zt*it-Bt;for(let be=0;be<ht;be++){let Pt=be*E-ct;Gt[v]=Pt*A,Gt[d]=jt*M,Gt[g]=J,h.push(Gt.x,Gt.y,Gt.z),Gt[v]=0,Gt[d]=0,Gt[g]=T>0?1:-1,u.push(Gt.x,Gt.y,Gt.z),p.push(be/N),p.push(1-zt/Q),Kt+=1}}for(let zt=0;zt<Q;zt++)for(let jt=0;jt<N;jt++){let be=x+jt+ht*zt,Pt=x+jt+ht*(zt+1),oe=x+(jt+1)+ht*(zt+1),ue=x+(jt+1)+ht*zt;c.push(be,Pt,ue),c.push(Pt,oe,ue),Ot+=6}o.addGroup(m,Ot,C),m+=Ot,x+=Kt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function za(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cs(i){let t={};for(let e=0;e<i.length;e++){let n=za(i[e]);for(let s in n)t[s]=n[s]}return t}function L_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cg(i){return i.getRenderTarget()===null?i.outputColorSpace:Vn.workingColorSpace}var Kh={clone:za,merge:cs},I_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nr=class extends gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I_,this.fragmentShader=D_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=za(t.uniforms),this.uniformsGroups=L_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},yh=class extends _i{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Un,this.projectionMatrix=new Un,this.projectionMatrixInverse=new Un,this.coordinateSystem=Ir}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=class extends yh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wa=-90,Ta=1,Kf=class extends _i{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gi(wa,Ta,t,e);s.layers=this.layers,this.add(s);let r=new Gi(wa,Ta,t,e);r.layers=this.layers,this.add(r);let a=new Gi(wa,Ta,t,e);a.layers=this.layers,this.add(a);let o=new Gi(wa,Ta,t,e);o.layers=this.layers,this.add(o);let c=new Gi(wa,Ta,t,e);c.layers=this.layers,this.add(c);let h=new Gi(wa,Ta,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Ir)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ch)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,p=t.getRenderTarget(),x=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(p,x,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},_h=class extends Ps{constructor(t,e,n,s,r,a,o,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:Oa,super(t,e,n,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qf=class extends Ur{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(wl("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===No?Fn:Ws),this.texture=new _h(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new nr({name:"CubemapFromEquirect",uniforms:za(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ys,blending:no});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===Cl&&(e.minFilter=xs),new Kf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Lf=new V,U_=new V,N_=new Sn,Ks=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Lf.subVectors(n,e).cross(U_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Lf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||N_.getNormalMatrix(t),s=this.coplanarPoint(Lf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Co=new vs,Yc=new V,Dl=class{constructor(t=new Ks,e=new Ks,n=new Ks,s=new Ks,r=new Ks,a=new Ks){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ir){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],u=s[5],p=s[6],x=s[7],m=s[8],_=s[9],v=s[10],d=s[11],g=s[12],A=s[13],M=s[14],L=s[15];if(n[0].setComponents(c-r,x-h,d-m,L-g).normalize(),n[1].setComponents(c+r,x+h,d+m,L+g).normalize(),n[2].setComponents(c+a,x+u,d+_,L+A).normalize(),n[3].setComponents(c-a,x-u,d-_,L-A).normalize(),n[4].setComponents(c-o,x-p,d-v,L-M).normalize(),e===Ir)n[5].setComponents(c+o,x+p,d+v,L+M).normalize();else if(e===ch)n[5].setComponents(o,p,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Co.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Co.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Co)}intersectsSprite(t){return Co.center.set(0,0,0),Co.radius=.7071067811865476,Co.applyMatrix4(t.matrixWorld),this.intersectsSphere(Co)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Yc.x=s.normal.x>0?t.max.x:t.min.x,Yc.y=s.normal.y>0?t.max.y:t.min.y,Yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Pg(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function O_(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,u){let p=h.array,x=h.usage,m=p.byteLength,_=i.createBuffer();i.bindBuffer(u,_),i.bufferData(u,p,x),h.onUploadCallback();let v;if(p instanceof Float32Array)v=i.FLOAT;else if(p instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)v=i.SHORT;else if(p instanceof Uint32Array)v=i.UNSIGNED_INT;else if(p instanceof Int32Array)v=i.INT;else if(p instanceof Int8Array)v=i.BYTE;else if(p instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:v,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,u,p){let x=u.array,m=u._updateRange,_=u.updateRanges;if(i.bindBuffer(p,h),m.count===-1&&_.length===0&&i.bufferSubData(p,0,x),_.length!==0){for(let v=0,d=_.length;v<d;v++){let g=_[v];e?i.bufferSubData(p,g.start*x.BYTES_PER_ELEMENT,x,g.start,g.count):i.bufferSubData(p,g.start*x.BYTES_PER_ELEMENT,x.subarray(g.start,g.start+g.count))}u.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(p,m.offset*x.BYTES_PER_ELEMENT,x,m.offset,m.count):i.bufferSubData(p,m.offset*x.BYTES_PER_ELEMENT,x.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);u&&(i.deleteBuffer(u.buffer),n.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let x=n.get(h);(!x||x.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let p=n.get(h);if(p===void 0)n.set(h,s(h,u));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,u),p.version=h.version}}return{get:a,remove:o,update:c}}var es=class i extends Rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,u=c+1,p=t/o,x=e/c,m=[],_=[],v=[],d=[];for(let g=0;g<u;g++){let A=g*x-a;for(let M=0;M<h;M++){let L=M*p-r;_.push(L,-A,0),v.push(0,0,1),d.push(M/o),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let A=0;A<o;A++){let M=A+h*g,L=A+h*(g+1),P=A+1+h*(g+1),T=A+1+h*g;m.push(M,L,T),m.push(L,P,T)}this.setIndex(m),this.setAttribute("position",new Qe(_,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},F_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B_=`#ifdef USE_ALPHAHASH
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
#endif`,z_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,V_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G_=`#ifdef USE_AOMAP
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
#endif`,W_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X_=`#ifdef USE_BATCHING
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
#endif`,q_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J_=`#ifdef USE_IRIDESCENCE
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
#endif`,j_=`#ifdef USE_BUMPMAP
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
#endif`,K_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ov=`#define PI 3.141592653589793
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
} // validated`,av=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lv=`vec3 transformedNormal = objectNormal;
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
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`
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
}`,mv=`#ifdef USE_ENVMAP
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
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ev=`#ifdef USE_GRADIENTMAP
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
}`,wv=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Tv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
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
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Nv=`PhysicalMaterial material;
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
#endif`,Ov=`struct PhysicalMaterial {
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
}`,Fv=`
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
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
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
#endif`,zv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Gv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yv=`#if defined( USE_POINTS_UV )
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
#endif`,$v=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jv=`#ifdef USE_MORPHNORMALS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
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
#endif`,Qv=`#ifdef USE_MORPHTARGETS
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
#endif`,tM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,eM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rM=`#ifdef USE_NORMALMAP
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
#endif`,oM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,aM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,uM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,MM=`float getShadowMask() {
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
}`,bM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,SM=`#ifdef USE_SKINNING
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
#endif`,EM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wM=`#ifdef USE_SKINNING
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
#endif`,TM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,RM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,CM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PM=`#ifdef USE_TRANSMISSION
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
#endif`,LM=`#ifdef USE_TRANSMISSION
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,OM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,FM=`uniform sampler2D t2D;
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
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VM=`#include <common>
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
}`,GM=`#if DEPTH_PACKING == 3200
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
}`,WM=`#define DISTANCE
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
}`,XM=`#define DISTANCE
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
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,YM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$M=`uniform float scale;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,JM=`#include <common>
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
}`,jM=`uniform vec3 diffuse;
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
}`,KM=`#define LAMBERT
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
}`,QM=`#define LAMBERT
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
}`,tb=`#define MATCAP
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
}`,eb=`#define MATCAP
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
}`,nb=`#define NORMAL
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
}`,ib=`#define NORMAL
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
}`,sb=`#define PHONG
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
}`,rb=`#define PHONG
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
}`,ob=`#define STANDARD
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
}`,ab=`#define STANDARD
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
}`,lb=`#define TOON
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
}`,cb=`#define TOON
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
}`,hb=`uniform float size;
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
}`,ub=`uniform vec3 diffuse;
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
}`,fb=`#include <common>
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
}`,db=`uniform vec3 color;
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
}`,pb=`uniform float rotation;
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
}`,mb=`uniform vec3 diffuse;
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
}`,Mn={alphahash_fragment:F_,alphahash_pars_fragment:B_,alphamap_fragment:z_,alphamap_pars_fragment:k_,alphatest_fragment:H_,alphatest_pars_fragment:V_,aomap_fragment:G_,aomap_pars_fragment:W_,batching_pars_vertex:X_,batching_vertex:q_,begin_vertex:Y_,beginnormal_vertex:$_,bsdfs:Z_,iridescence_fragment:J_,bumpmap_pars_fragment:j_,clipping_planes_fragment:K_,clipping_planes_pars_fragment:Q_,clipping_planes_pars_vertex:tv,clipping_planes_vertex:ev,color_fragment:nv,color_pars_fragment:iv,color_pars_vertex:sv,color_vertex:rv,common:ov,cube_uv_reflection_fragment:av,defaultnormal_vertex:lv,displacementmap_pars_vertex:cv,displacementmap_vertex:hv,emissivemap_fragment:uv,emissivemap_pars_fragment:fv,colorspace_fragment:dv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:xv,envmap_pars_vertex:yv,envmap_physical_pars_fragment:Pv,envmap_vertex:_v,fog_vertex:vv,fog_pars_vertex:Mv,fog_fragment:bv,fog_pars_fragment:Sv,gradientmap_pars_fragment:Ev,lightmap_fragment:wv,lightmap_pars_fragment:Tv,lights_lambert_fragment:Av,lights_lambert_pars_fragment:Rv,lights_pars_begin:Cv,lights_toon_fragment:Lv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Dv,lights_phong_pars_fragment:Uv,lights_physical_fragment:Nv,lights_physical_pars_fragment:Ov,lights_fragment_begin:Fv,lights_fragment_maps:Bv,lights_fragment_end:zv,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Hv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Gv,map_fragment:Wv,map_pars_fragment:Xv,map_particle_fragment:qv,map_particle_pars_fragment:Yv,metalnessmap_fragment:$v,metalnessmap_pars_fragment:Zv,morphcolor_vertex:Jv,morphnormal_vertex:jv,morphtarget_pars_vertex:Kv,morphtarget_vertex:Qv,normal_fragment_begin:tM,normal_fragment_maps:eM,normal_pars_fragment:nM,normal_pars_vertex:iM,normal_vertex:sM,normalmap_pars_fragment:rM,clearcoat_normal_fragment_begin:oM,clearcoat_normal_fragment_maps:aM,clearcoat_pars_fragment:lM,iridescence_pars_fragment:cM,opaque_fragment:hM,packing:uM,premultiplied_alpha_fragment:fM,project_vertex:dM,dithering_fragment:pM,dithering_pars_fragment:mM,roughnessmap_fragment:gM,roughnessmap_pars_fragment:xM,shadowmap_pars_fragment:yM,shadowmap_pars_vertex:_M,shadowmap_vertex:vM,shadowmask_pars_fragment:MM,skinbase_vertex:bM,skinning_pars_vertex:SM,skinning_vertex:EM,skinnormal_vertex:wM,specularmap_fragment:TM,specularmap_pars_fragment:AM,tonemapping_fragment:RM,tonemapping_pars_fragment:CM,transmission_fragment:PM,transmission_pars_fragment:LM,uv_pars_fragment:IM,uv_pars_vertex:DM,uv_vertex:UM,worldpos_vertex:NM,background_vert:OM,background_frag:FM,backgroundCube_vert:BM,backgroundCube_frag:zM,cube_vert:kM,cube_frag:HM,depth_vert:VM,depth_frag:GM,distanceRGBA_vert:WM,distanceRGBA_frag:XM,equirect_vert:qM,equirect_frag:YM,linedashed_vert:$M,linedashed_frag:ZM,meshbasic_vert:JM,meshbasic_frag:jM,meshlambert_vert:KM,meshlambert_frag:QM,meshmatcap_vert:tb,meshmatcap_frag:eb,meshnormal_vert:nb,meshnormal_frag:ib,meshphong_vert:sb,meshphong_frag:rb,meshphysical_vert:ob,meshphysical_frag:ab,meshtoon_vert:lb,meshtoon_frag:cb,points_vert:hb,points_frag:ub,shadow_vert:fb,shadow_frag:db,sprite_vert:pb,sprite_frag:mb},Ae={common:{diffuse:{value:new un(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Sn}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Sn},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new un(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new un(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0},uvTransform:{value:new Sn}},sprite:{diffuse:{value:new un(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Sn},alphaMap:{value:null},alphaMapTransform:{value:new Sn},alphaTest:{value:0}}},hs={basic:{uniforms:cs([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Mn.meshbasic_vert,fragmentShader:Mn.meshbasic_frag},lambert:{uniforms:cs([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)}}]),vertexShader:Mn.meshlambert_vert,fragmentShader:Mn.meshlambert_frag},phong:{uniforms:cs([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)},specular:{value:new un(1118481)},shininess:{value:30}}]),vertexShader:Mn.meshphong_vert,fragmentShader:Mn.meshphong_frag},standard:{uniforms:cs([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag},toon:{uniforms:cs([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new un(0)}}]),vertexShader:Mn.meshtoon_vert,fragmentShader:Mn.meshtoon_frag},matcap:{uniforms:cs([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Mn.meshmatcap_vert,fragmentShader:Mn.meshmatcap_frag},points:{uniforms:cs([Ae.points,Ae.fog]),vertexShader:Mn.points_vert,fragmentShader:Mn.points_frag},dashed:{uniforms:cs([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mn.linedashed_vert,fragmentShader:Mn.linedashed_frag},depth:{uniforms:cs([Ae.common,Ae.displacementmap]),vertexShader:Mn.depth_vert,fragmentShader:Mn.depth_frag},normal:{uniforms:cs([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Mn.meshnormal_vert,fragmentShader:Mn.meshnormal_frag},sprite:{uniforms:cs([Ae.sprite,Ae.fog]),vertexShader:Mn.sprite_vert,fragmentShader:Mn.sprite_frag},background:{uniforms:{uvTransform:{value:new Sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mn.background_vert,fragmentShader:Mn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Mn.backgroundCube_vert,fragmentShader:Mn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mn.cube_vert,fragmentShader:Mn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mn.equirect_vert,fragmentShader:Mn.equirect_frag},distanceRGBA:{uniforms:cs([Ae.common,Ae.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mn.distanceRGBA_vert,fragmentShader:Mn.distanceRGBA_frag},shadow:{uniforms:cs([Ae.lights,Ae.fog,{color:{value:new un(0)},opacity:{value:1}}]),vertexShader:Mn.shadow_vert,fragmentShader:Mn.shadow_frag}};hs.physical={uniforms:cs([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Sn},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Sn},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Sn},sheen:{value:0},sheenColor:{value:new un(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Sn},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Sn},attenuationDistance:{value:0},attenuationColor:{value:new un(0)},specularColor:{value:new un(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Sn},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Sn}}]),vertexShader:Mn.meshphysical_vert,fragmentShader:Mn.meshphysical_frag};var $c={r:0,b:0,g:0};function gb(i,t,e,n,s,r,a){let o=new un(0),c=r===!0?0:1,h,u,p=null,x=0,m=null;function _(d,g){let A=!1,M=g.isScene===!0?g.background:null;M&&M.isTexture&&(M=(g.backgroundBlurriness>0?e:t).get(M)),M===null?v(o,c):M&&M.isColor&&(v(M,1),A=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||A)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===$h)?(u===void 0&&(u=new Je(new bi(1,1,1),new nr({name:"BackgroundCubeMaterial",uniforms:za(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,T,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.toneMapped=Vn.getTransfer(M.colorSpace)!==si,(p!==M||x!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,p=M,x=M.version,m=i.toneMapping),u.layers.enableAll(),d.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Je(new es(2,2),new nr({name:"BackgroundMaterial",uniforms:za(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:ro,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=Vn.getTransfer(M.colorSpace)!==si,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||x!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=M,x=M.version,m=i.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null))}function v(d,g){d.getRGB($c,Cg(i)),n.buffers.color.setClear($c.r,$c.g,$c.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(d,g=1){o.set(d),c=g,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(d){c=d,v(o,c)},render:_}}function xb(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=d(null),h=c,u=!1;function p(J,ht,vt,Kt,Ot){let Gt=!1;if(a){let zt=v(Kt,vt,ht);h!==zt&&(h=zt,m(h.object)),Gt=g(J,Kt,vt,Ot),Gt&&A(J,Kt,vt,Ot)}else{let zt=ht.wireframe===!0;(h.geometry!==Kt.id||h.program!==vt.id||h.wireframe!==zt)&&(h.geometry=Kt.id,h.program=vt.id,h.wireframe=zt,Gt=!0)}Ot!==null&&e.update(Ot,i.ELEMENT_ARRAY_BUFFER),(Gt||u)&&(u=!1,Q(J,ht,vt,Kt),Ot!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Ot).buffer))}function x(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(J){return n.isWebGL2?i.bindVertexArray(J):r.bindVertexArrayOES(J)}function _(J){return n.isWebGL2?i.deleteVertexArray(J):r.deleteVertexArrayOES(J)}function v(J,ht,vt){let Kt=vt.wireframe===!0,Ot=o[J.id];Ot===void 0&&(Ot={},o[J.id]=Ot);let Gt=Ot[ht.id];Gt===void 0&&(Gt={},Ot[ht.id]=Gt);let zt=Gt[Kt];return zt===void 0&&(zt=d(x()),Gt[Kt]=zt),zt}function d(J){let ht=[],vt=[],Kt=[];for(let Ot=0;Ot<s;Ot++)ht[Ot]=0,vt[Ot]=0,Kt[Ot]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ht,enabledAttributes:vt,attributeDivisors:Kt,object:J,attributes:{},index:null}}function g(J,ht,vt,Kt){let Ot=h.attributes,Gt=ht.attributes,zt=0,jt=vt.getAttributes();for(let be in jt)if(jt[be].location>=0){let oe=Ot[be],ue=Gt[be];if(ue===void 0&&(be==="instanceMatrix"&&J.instanceMatrix&&(ue=J.instanceMatrix),be==="instanceColor"&&J.instanceColor&&(ue=J.instanceColor)),oe===void 0||oe.attribute!==ue||ue&&oe.data!==ue.data)return!0;zt++}return h.attributesNum!==zt||h.index!==Kt}function A(J,ht,vt,Kt){let Ot={},Gt=ht.attributes,zt=0,jt=vt.getAttributes();for(let be in jt)if(jt[be].location>=0){let oe=Gt[be];oe===void 0&&(be==="instanceMatrix"&&J.instanceMatrix&&(oe=J.instanceMatrix),be==="instanceColor"&&J.instanceColor&&(oe=J.instanceColor));let ue={};ue.attribute=oe,oe&&oe.data&&(ue.data=oe.data),Ot[be]=ue,zt++}h.attributes=Ot,h.attributesNum=zt,h.index=Kt}function M(){let J=h.newAttributes;for(let ht=0,vt=J.length;ht<vt;ht++)J[ht]=0}function L(J){P(J,0)}function P(J,ht){let vt=h.newAttributes,Kt=h.enabledAttributes,Ot=h.attributeDivisors;vt[J]=1,Kt[J]===0&&(i.enableVertexAttribArray(J),Kt[J]=1),Ot[J]!==ht&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](J,ht),Ot[J]=ht)}function T(){let J=h.newAttributes,ht=h.enabledAttributes;for(let vt=0,Kt=ht.length;vt<Kt;vt++)ht[vt]!==J[vt]&&(i.disableVertexAttribArray(vt),ht[vt]=0)}function N(J,ht,vt,Kt,Ot,Gt,zt){zt===!0?i.vertexAttribIPointer(J,ht,vt,Ot,Gt):i.vertexAttribPointer(J,ht,vt,Kt,Ot,Gt)}function Q(J,ht,vt,Kt){if(n.isWebGL2===!1&&(J.isInstancedMesh||Kt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let Ot=Kt.attributes,Gt=vt.getAttributes(),zt=ht.defaultAttributeValues;for(let jt in Gt){let be=Gt[jt];if(be.location>=0){let Pt=Ot[jt];if(Pt===void 0&&(jt==="instanceMatrix"&&J.instanceMatrix&&(Pt=J.instanceMatrix),jt==="instanceColor"&&J.instanceColor&&(Pt=J.instanceColor)),Pt!==void 0){let oe=Pt.normalized,ue=Pt.itemSize,Se=e.get(Pt);if(Se===void 0)continue;let Te=Se.buffer,Ve=Se.type,je=Se.bytesPerElement,Pe=n.isWebGL2===!0&&(Ve===i.INT||Ve===i.UNSIGNED_INT||Pt.gpuType===yg);if(Pt.isInterleavedBufferAttribute){let Ye=Pt.data,K=Ye.stride,Ee=Pt.offset;if(Ye.isInstancedInterleavedBuffer){for(let ee=0;ee<be.locationSize;ee++)P(be.location+ee,Ye.meshPerAttribute);J.isInstancedMesh!==!0&&Kt._maxInstanceCount===void 0&&(Kt._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let ee=0;ee<be.locationSize;ee++)L(be.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ee=0;ee<be.locationSize;ee++)N(be.location+ee,ue/be.locationSize,Ve,oe,K*je,(Ee+ue/be.locationSize*ee)*je,Pe)}else{if(Pt.isInstancedBufferAttribute){for(let Ye=0;Ye<be.locationSize;Ye++)P(be.location+Ye,Pt.meshPerAttribute);J.isInstancedMesh!==!0&&Kt._maxInstanceCount===void 0&&(Kt._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Ye=0;Ye<be.locationSize;Ye++)L(be.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Ye=0;Ye<be.locationSize;Ye++)N(be.location+Ye,ue/be.locationSize,Ve,oe,ue*je,ue/be.locationSize*Ye*je,Pe)}}else if(zt!==void 0){let oe=zt[jt];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(be.location,oe);break;case 3:i.vertexAttrib3fv(be.location,oe);break;case 4:i.vertexAttrib4fv(be.location,oe);break;default:i.vertexAttrib1fv(be.location,oe)}}}}T()}function C(){ct();for(let J in o){let ht=o[J];for(let vt in ht){let Kt=ht[vt];for(let Ot in Kt)_(Kt[Ot].object),delete Kt[Ot];delete ht[vt]}delete o[J]}}function E(J){if(o[J.id]===void 0)return;let ht=o[J.id];for(let vt in ht){let Kt=ht[vt];for(let Ot in Kt)_(Kt[Ot].object),delete Kt[Ot];delete ht[vt]}delete o[J.id]}function it(J){for(let ht in o){let vt=o[ht];if(vt[J.id]===void 0)continue;let Kt=vt[J.id];for(let Ot in Kt)_(Kt[Ot].object),delete Kt[Ot];delete vt[J.id]}}function ct(){Bt(),u=!0,h!==c&&(h=c,m(h.object))}function Bt(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:p,reset:ct,resetDefaultState:Bt,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:it,initAttributes:M,enableAttribute:L,disableUnusedAttributes:T}}function yb(i,t,e,n){let s=n.isWebGL2,r;function a(u){r=u}function o(u,p){i.drawArrays(r,u,p),e.update(p,r,1)}function c(u,p,x){if(x===0)return;let m,_;if(s)m=i,_="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](r,u,p,x),e.update(p,r,x)}function h(u,p,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<x;_++)this.render(u[_],p[_]);else{m.multiDrawArraysWEBGL(r,u,0,p,0,x);let _=0;for(let v=0;v<x;v++)_+=p[v];e.update(_,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function _b(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=x>0,L=a||t.has("OES_texture_float"),P=M&&L,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:d,maxVaryings:g,maxFragmentUniforms:A,vertexTextures:M,floatFragmentTextures:L,floatVertexTextures:P,maxSamples:T}}function vb(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ks,o=new Sn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){let m=p.length!==0||x||n!==0||s;return s=x,n=p.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,x){e=u(p,x,0)},this.setState=function(p,x,m){let _=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,g=i.get(p);if(!s||_===null||_.length===0||r&&!d)r?u(null):h();else{let A=r?0:n,M=A*4,L=g.clippingState||null;c.value=L,L=u(_,x,M,m);for(let P=0;P!==M;++P)L[P]=e[P];g.clippingState=L,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,x,m,_){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=c.value,_!==!0||d===null){let g=m+v*4,A=x.matrixWorldInverse;o.getNormalMatrix(A),(d===null||d.length<g)&&(d=new Float32Array(g));for(let M=0,L=m;M!==v;++M,L+=4)a.copy(p[M]).applyMatrix4(A,o),a.normal.toArray(d,L),d[L+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function Mb(i){let t=new WeakMap;function e(a,o){return o===Wf?a.mapping=Oa:o===Xf&&(a.mapping=Fa),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wf||o===Xf)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Qf(c.height/2);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var vh=class extends yh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pa=4,D0=[.125,.215,.35,.446,.526,.582],Io=20,If=new vh,U0=new un,Df=null,Uf=0,Nf=0,Po=(1+Math.sqrt(5))/2,Aa=1/Po,N0=[new V(1,1,1),new V(-1,1,1),new V(1,1,-1),new V(-1,1,-1),new V(0,Po,Aa),new V(0,Po,-Aa),new V(Aa,0,Po),new V(-Aa,0,Po),new V(Po,Aa,0),new V(-Po,Aa,0)],Mh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Df=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=B0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Df,Uf,Nf),t.scissorTest=!1,Zc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oa||t.mapping===Fa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Df=this._renderer.getRenderTarget(),Uf=this._renderer.getActiveCubeFace(),Nf=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xs,minFilter:xs,generateMipmaps:!1,type:Pl,format:tr,colorSpace:Dr,depthBuffer:!1},s=O0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bb(r)),this._blurMaterial=Sb(r,t,e)}return s}_compileMaterial(t){let e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,If)}_sceneToCubeUV(t,e,n,s){let o=new Gi(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,x=u.toneMapping;u.getClearColor(U0),u.toneMapping=io,u.autoClear=!1;let m=new us({name:"PMREM.Background",side:ys,depthWrite:!1,depthTest:!1}),_=new Je(new bi,m),v=!1,d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,v=!0):(m.color.copy(U0),v=!0);for(let g=0;g<6;g++){let A=g%3;A===0?(o.up.set(0,c[g],0),o.lookAt(h[g],0,0)):A===1?(o.up.set(0,0,c[g]),o.lookAt(0,h[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,h[g]));let M=this._cubeSize;Zc(s,A*M,g>2?M:0,M,M),u.setRenderTarget(s),v&&u.render(_,o),u.render(t,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=x,u.autoClear=p,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Oa||t.mapping===Fa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=B0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=F0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Zc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,If)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=N0[(s-1)%N0.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,p=new Je(this._lodPlanes[s],h),x=h.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Io-1),v=r/_,d=isFinite(r)?1+Math.floor(u*v):Io;d>Io&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Io}`);let g=[],A=0;for(let N=0;N<Io;++N){let Q=N/v,C=Math.exp(-Q*Q/2);g.push(C),N===0?A+=C:N<d&&(A+=2*C)}for(let N=0;N<g.length;N++)g[N]=g[N]/A;x.envMap.value=t.texture,x.samples.value=d,x.weights.value=g,x.latitudinal.value=a==="latitudinal",o&&(x.poleAxis.value=o);let{_lodMax:M}=this;x.dTheta.value=_,x.mipInt.value=M-n;let L=this._sizeLods[s],P=3*L*(s>M-Pa?s-M+Pa:0),T=4*(this._cubeSize-L);Zc(e,P,T,3*L,2*L),c.setRenderTarget(e),c.render(p,If)}};function bb(i){let t=[],e=[],n=[],s=i,r=i-Pa+1+D0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Pa?c=D0[a-i+Pa-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),u=-h,p=1+h,x=[u,u,p,u,p,p,u,u,p,p,u,p],m=6,_=6,v=3,d=2,g=1,A=new Float32Array(v*_*m),M=new Float32Array(d*_*m),L=new Float32Array(g*_*m);for(let T=0;T<m;T++){let N=T%3*2/3-1,Q=T>2?0:-1,C=[N,Q,0,N+2/3,Q,0,N+2/3,Q+1,0,N,Q,0,N+2/3,Q+1,0,N,Q+1,0];A.set(C,v*_*T),M.set(x,d*_*T);let E=[T,T,T,T,T,T];L.set(E,g*_*T)}let P=new Rn;P.setAttribute("position",new Yn(A,v)),P.setAttribute("uv",new Yn(M,d)),P.setAttribute("faceIndex",new Yn(L,g)),t.push(P),s>Pa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function O0(i,t,e){let n=new Ur(i,t,e);return n.texture.mapping=$h,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sb(i,t,e){let n=new Float32Array(Io),s=new V(0,1,0);return new nr({name:"SphericalGaussianBlur",defines:{n:Io,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:no,depthTest:!1,depthWrite:!1})}function F0(){return new nr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:no,depthTest:!1,depthWrite:!1})}function B0(){return new nr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:no,depthTest:!1,depthWrite:!1})}function Bd(){return`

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
	`}function Eb(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===Wf||c===Xf,u=c===Oa||c===Fa;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let p=t.get(o);return e===null&&(e=new Mh(i)),p=h?e.fromEquirectangular(o,p):e.fromCubemap(o,p),t.set(o,p),p.texture}else{if(t.has(o))return t.get(o).texture;{let p=o.image;if(h&&p&&p.height>0||u&&p&&s(p)){e===null&&(e=new Mh(i));let x=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,x),o.addEventListener("dispose",r),x.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function wb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tb(i,t,e,n){let s={},r=new WeakMap;function a(p){let x=p.target;x.index!==null&&t.remove(x.index);for(let _ in x.attributes)t.remove(x.attributes[_]);for(let _ in x.morphAttributes){let v=x.morphAttributes[_];for(let d=0,g=v.length;d<g;d++)t.remove(v[d])}x.removeEventListener("dispose",a),delete s[x.id];let m=r.get(x);m&&(t.remove(m),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function o(p,x){return s[x.id]===!0||(x.addEventListener("dispose",a),s[x.id]=!0,e.memory.geometries++),x}function c(p){let x=p.attributes;for(let _ in x)t.update(x[_],i.ARRAY_BUFFER);let m=p.morphAttributes;for(let _ in m){let v=m[_];for(let d=0,g=v.length;d<g;d++)t.update(v[d],i.ARRAY_BUFFER)}}function h(p){let x=[],m=p.index,_=p.attributes.position,v=0;if(m!==null){let A=m.array;v=m.version;for(let M=0,L=A.length;M<L;M+=3){let P=A[M+0],T=A[M+1],N=A[M+2];x.push(P,T,T,N,N,P)}}else if(_!==void 0){let A=_.array;v=_.version;for(let M=0,L=A.length/3-1;M<L;M+=3){let P=M+0,T=M+1,N=M+2;x.push(P,T,T,N,N,P)}}else return;let d=new(Ag(x)?xh:gh)(x,1);d.version=v;let g=r.get(p);g&&t.remove(g),r.set(p,d)}function u(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}return{get:o,update:c,getWireframeAttribute:u}}function Ab(i,t,e,n){let s=n.isWebGL2,r;function a(m){r=m}let o,c;function h(m){o=m.type,c=m.bytesPerElement}function u(m,_){i.drawElements(r,_,o,m*c),e.update(_,r,1)}function p(m,_,v){if(v===0)return;let d,g;if(s)d=i,g="drawElementsInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,_,o,m*c,v),e.update(_,r,v)}function x(m,_,v){if(v===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<v;g++)this.render(m[g]/c,_[g]);else{d.multiDrawElementsWEBGL(r,_,0,o,m,0,v);let g=0;for(let A=0;A<v;A++)g+=_[A];e.update(g,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=p,this.renderMultiDraw=x}function Rb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cb(i,t){return i[0]-t[0]}function Pb(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Lb(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Bn,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,u,p){let x=h.morphTargetInfluences;if(t.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=m!==void 0?m.length:0,v=r.get(u);if(v===void 0||v.count!==_){let J=function(){ct.dispose(),r.delete(u),u.removeEventListener("dispose",J)};v!==void 0&&v.texture.dispose();let A=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,L=u.morphAttributes.color!==void 0,P=u.morphAttributes.position||[],T=u.morphAttributes.normal||[],N=u.morphAttributes.color||[],Q=0;A===!0&&(Q=1),M===!0&&(Q=2),L===!0&&(Q=3);let C=u.attributes.position.count*Q,E=1;C>t.maxTextureSize&&(E=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let it=new Float32Array(C*E*4*_),ct=new ph(it,C,E,_);ct.type=eo,ct.needsUpdate=!0;let Bt=Q*4;for(let ht=0;ht<_;ht++){let vt=P[ht],Kt=T[ht],Ot=N[ht],Gt=C*E*4*ht;for(let zt=0;zt<vt.count;zt++){let jt=zt*Bt;A===!0&&(a.fromBufferAttribute(vt,zt),it[Gt+jt+0]=a.x,it[Gt+jt+1]=a.y,it[Gt+jt+2]=a.z,it[Gt+jt+3]=0),M===!0&&(a.fromBufferAttribute(Kt,zt),it[Gt+jt+4]=a.x,it[Gt+jt+5]=a.y,it[Gt+jt+6]=a.z,it[Gt+jt+7]=0),L===!0&&(a.fromBufferAttribute(Ot,zt),it[Gt+jt+8]=a.x,it[Gt+jt+9]=a.y,it[Gt+jt+10]=a.z,it[Gt+jt+11]=Ot.itemSize===4?a.w:1)}}v={count:_,texture:ct,size:new xe(C,E)},r.set(u,v),u.addEventListener("dispose",J)}let d=0;for(let A=0;A<x.length;A++)d+=x[A];let g=u.morphTargetsRelative?1:1-d;p.getUniforms().setValue(i,"morphTargetBaseInfluence",g),p.getUniforms().setValue(i,"morphTargetInfluences",x),p.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),p.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=x===void 0?0:x.length,_=n[u.id];if(_===void 0||_.length!==m){_=[];for(let M=0;M<m;M++)_[M]=[M,0];n[u.id]=_}for(let M=0;M<m;M++){let L=_[M];L[0]=M,L[1]=x[M]}_.sort(Pb);for(let M=0;M<8;M++)M<m&&_[M][1]?(o[M][0]=_[M][0],o[M][1]=_[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(Cb);let v=u.morphAttributes.position,d=u.morphAttributes.normal,g=0;for(let M=0;M<8;M++){let L=o[M],P=L[0],T=L[1];P!==Number.MAX_SAFE_INTEGER&&T?(v&&u.getAttribute("morphTarget"+M)!==v[P]&&u.setAttribute("morphTarget"+M,v[P]),d&&u.getAttribute("morphNormal"+M)!==d[P]&&u.setAttribute("morphNormal"+M,d[P]),s[M]=T,g+=T):(v&&u.hasAttribute("morphTarget"+M)===!0&&u.deleteAttribute("morphTarget"+M),d&&u.hasAttribute("morphNormal"+M)===!0&&u.deleteAttribute("morphNormal"+M),s[M]=0)}let A=u.morphTargetsRelative?1:1-g;p.getUniforms().setValue(i,"morphTargetBaseInfluence",A),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Ib(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,p=t.get(c,u);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;s.get(x)!==h&&(x.update(),s.set(x,h))}return p}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var bh=class extends Ps{constructor(t,e,n,s,r,a,o,c,h,u){if(u=u!==void 0?u:Uo,u!==Uo&&u!==Ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Uo&&(n=to),n===void 0&&u===Ba&&(n=Do),super(null,s,r,a,o,c,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ci,this.minFilter=c!==void 0?c:Ci,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Lg=new Ps,Ig=new bh(1,1);Ig.compareFunction=Tg;var Dg=new ph,Ug=new jf,Ng=new _h,z0=[],k0=[],H0=new Float32Array(16),V0=new Float32Array(9),G0=new Float32Array(4);function Va(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=z0[s];if(r===void 0&&(r=new Float32Array(s),z0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Li(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ii(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qh(i,t){let e=k0[t];e===void 0&&(e=new Int32Array(t),k0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Db(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ub(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Li(e,t))return;i.uniform2fv(this.addr,t),Ii(e,t)}}function Nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Li(e,t))return;i.uniform3fv(this.addr,t),Ii(e,t)}}function Ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Li(e,t))return;i.uniform4fv(this.addr,t),Ii(e,t)}}function Fb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Li(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ii(e,t)}else{if(Li(e,n))return;G0.set(n),i.uniformMatrix2fv(this.addr,!1,G0),Ii(e,n)}}function Bb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Li(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ii(e,t)}else{if(Li(e,n))return;V0.set(n),i.uniformMatrix3fv(this.addr,!1,V0),Ii(e,n)}}function zb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Li(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ii(e,t)}else{if(Li(e,n))return;H0.set(n),i.uniformMatrix4fv(this.addr,!1,H0),Ii(e,n)}}function kb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Li(e,t))return;i.uniform2iv(this.addr,t),Ii(e,t)}}function Vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Li(e,t))return;i.uniform3iv(this.addr,t),Ii(e,t)}}function Gb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Li(e,t))return;i.uniform4iv(this.addr,t),Ii(e,t)}}function Wb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Li(e,t))return;i.uniform2uiv(this.addr,t),Ii(e,t)}}function qb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Li(e,t))return;i.uniform3uiv(this.addr,t),Ii(e,t)}}function Yb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Li(e,t))return;i.uniform4uiv(this.addr,t),Ii(e,t)}}function $b(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Ig:Lg;e.setTexture2D(t||r,s)}function Zb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ug,s)}function Jb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ng,s)}function jb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dg,s)}function Kb(i){switch(i){case 5126:return Db;case 35664:return Ub;case 35665:return Nb;case 35666:return Ob;case 35674:return Fb;case 35675:return Bb;case 35676:return zb;case 5124:case 35670:return kb;case 35667:case 35671:return Hb;case 35668:case 35672:return Vb;case 35669:case 35673:return Gb;case 5125:return Wb;case 36294:return Xb;case 36295:return qb;case 36296:return Yb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Jb;case 36289:case 36303:case 36311:case 36292:return jb}}function Qb(i,t){i.uniform1fv(this.addr,t)}function t2(i,t){let e=Va(t,this.size,2);i.uniform2fv(this.addr,e)}function e2(i,t){let e=Va(t,this.size,3);i.uniform3fv(this.addr,e)}function n2(i,t){let e=Va(t,this.size,4);i.uniform4fv(this.addr,e)}function i2(i,t){let e=Va(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s2(i,t){let e=Va(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r2(i,t){let e=Va(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function o2(i,t){i.uniform1iv(this.addr,t)}function a2(i,t){i.uniform2iv(this.addr,t)}function l2(i,t){i.uniform3iv(this.addr,t)}function c2(i,t){i.uniform4iv(this.addr,t)}function h2(i,t){i.uniform1uiv(this.addr,t)}function u2(i,t){i.uniform2uiv(this.addr,t)}function f2(i,t){i.uniform3uiv(this.addr,t)}function d2(i,t){i.uniform4uiv(this.addr,t)}function p2(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);Li(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Lg,r[a])}function m2(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);Li(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ug,r[a])}function g2(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);Li(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ng,r[a])}function x2(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);Li(n,r)||(i.uniform1iv(this.addr,r),Ii(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Dg,r[a])}function y2(i){switch(i){case 5126:return Qb;case 35664:return t2;case 35665:return e2;case 35666:return n2;case 35674:return i2;case 35675:return s2;case 35676:return r2;case 5124:case 35670:return o2;case 35667:case 35671:return a2;case 35668:case 35672:return l2;case 35669:case 35673:return c2;case 5125:return h2;case 36294:return u2;case 36295:return f2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return x2}}var td=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kb(e.type)}},ed=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y2(e.type)}},nd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Of=/(\w+)(\])?(\[|\.)?/g;function W0(i,t){i.seq.push(t),i.map[t.id]=t}function _2(i,t,e){let n=i.name,s=n.length;for(Of.lastIndex=0;;){let r=Of.exec(n),a=Of.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){W0(e,h===void 0?new td(o,i,t):new ed(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new nd(o),W0(e,p)),e=p}}}var Na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);_2(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function X0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v2=37297,M2=0;function b2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function S2(i){let t=Vn.getPrimaries(Vn.workingColorSpace),e=Vn.getPrimaries(i),n;switch(t===e?n="":t===lh&&e===ah?n="LinearDisplayP3ToLinearSRGB":t===ah&&e===lh&&(n="LinearSRGBToLinearDisplayP3"),i){case Dr:case Jh:return[n,"LinearTransferOETF"];case Fn:case Od:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function q0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+b2(i.getShaderSource(t),a)}else return s}function E2(i,t){let e=S2(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function w2(i,t){let e;switch(t){case Iy:e="Linear";break;case Dy:e="Reinhard";break;case Uy:e="OptimizedCineon";break;case Ud:e="ACESFilmic";break;case Oy:e="AgX";break;case Ny:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function T2(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(La).join(`
`)}function A2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(La).join(`
`)}function R2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function Y0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P2=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(i){return i.replace(P2,I2)}var L2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function I2(i,t){let e=Mn[t];if(e===void 0){let n=L2.get(t);if(n!==void 0)e=Mn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return id(e)}var D2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z0(i){return i.replace(D2,U2)}function U2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function J0(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function N2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gg?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Id?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Lr&&(t="SHADOWMAP_TYPE_VSM"),t}function O2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Oa:case Fa:t="ENVMAP_TYPE_CUBE";break;case $h:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fa:t="ENVMAP_MODE_REFRACTION";break}return t}function B2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Dd:t="ENVMAP_BLENDING_MULTIPLY";break;case Py:t="ENVMAP_BLENDING_MIX";break;case Ly:t="ENVMAP_BLENDING_ADD";break}return t}function z2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function k2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=N2(e),h=O2(e),u=F2(e),p=B2(e),x=z2(e),m=e.isWebGL2?"":T2(e),_=A2(e),v=R2(r),d=s.createProgram(),g,A,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(La).join(`
`),g.length>0&&(g+=`
`),A=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(La).join(`
`),A.length>0&&(A+=`
`)):(g=[J0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),A=[m,J0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==io?"#define TONE_MAPPING":"",e.toneMapping!==io?Mn.tonemapping_pars_fragment:"",e.toneMapping!==io?w2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Mn.colorspace_pars_fragment,E2("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=id(a),a=Y0(a,e),a=$0(a,e),o=id(o),o=Y0(o,e),o=$0(o,e),a=Z0(a),o=Z0(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,A=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===m0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===m0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+A);let L=M+g+a,P=M+A+o,T=X0(s,s.VERTEX_SHADER,L),N=X0(s,s.FRAGMENT_SHADER,P);s.attachShader(d,T),s.attachShader(d,N),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function Q(ct){if(i.debug.checkShaderErrors){let Bt=s.getProgramInfoLog(d).trim(),J=s.getShaderInfoLog(T).trim(),ht=s.getShaderInfoLog(N).trim(),vt=!0,Kt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(vt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,T,N);else{let Ot=q0(s,T,"vertex"),Gt=q0(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Program Info Log: `+Bt+`
`+Ot+`
`+Gt)}else Bt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Bt):(J===""||ht==="")&&(Kt=!1);Kt&&(ct.diagnostics={runnable:vt,programLog:Bt,vertexShader:{log:J,prefix:g},fragmentShader:{log:ht,prefix:A}})}s.deleteShader(T),s.deleteShader(N),C=new Na(s,d),E=C2(s,d)}let C;this.getUniforms=function(){return C===void 0&&Q(this),C};let E;this.getAttributes=function(){return E===void 0&&Q(this),E};let it=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return it===!1&&(it=s.getProgramParameter(d,v2)),it},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M2++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=T,this.fragmentShader=N,this}var H2=0,sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new rd(t),e.set(t,n)),n}},rd=class{constructor(t){this.id=H2++,this.code=t,this.usedTimes=0}};function V2(i,t,e,n,s,r,a){let o=new Il,c=new sd,h=[],u=s.isWebGL2,p=s.logarithmicDepthBuffer,x=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(C){return C===0?"uv":`uv${C}`}function d(C,E,it,ct,Bt){let J=ct.fog,ht=Bt.geometry,vt=C.isMeshStandardMaterial?ct.environment:null,Kt=(C.isMeshStandardMaterial?e:t).get(C.envMap||vt),Ot=Kt&&Kt.mapping===$h?Kt.image.height:null,Gt=_[C.type];C.precision!==null&&(m=s.getMaxPrecision(C.precision),m!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",m,"instead."));let zt=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,jt=zt!==void 0?zt.length:0,be=0;ht.morphAttributes.position!==void 0&&(be=1),ht.morphAttributes.normal!==void 0&&(be=2),ht.morphAttributes.color!==void 0&&(be=3);let Pt,oe,ue,Se;if(Gt){let He=hs[Gt];Pt=He.vertexShader,oe=He.fragmentShader}else Pt=C.vertexShader,oe=C.fragmentShader,c.update(C),ue=c.getVertexShaderID(C),Se=c.getFragmentShaderID(C);let Te=i.getRenderTarget(),Ve=Bt.isInstancedMesh===!0,je=Bt.isBatchedMesh===!0,Pe=!!C.map,Ye=!!C.matcap,K=!!Kt,Ee=!!C.aoMap,ee=!!C.lightMap,St=!!C.bumpMap,ne=!!C.normalMap,ze=!!C.displacementMap,Le=!!C.emissiveMap,F=!!C.metalnessMap,U=!!C.roughnessMap,pt=C.anisotropy>0,ge=C.clearcoat>0,ye=C.iridescence>0,de=C.sheen>0,qe=C.transmission>0,Re=pt&&!!C.anisotropyMap,re=ge&&!!C.clearcoatMap,ke=ge&&!!C.clearcoatNormalMap,ln=ge&&!!C.clearcoatRoughnessMap,fe=ye&&!!C.iridescenceMap,gn=ye&&!!C.iridescenceThicknessMap,j=de&&!!C.sheenColorMap,kt=de&&!!C.sheenRoughnessMap,Me=!!C.specularMap,nt=!!C.specularColorMap,mt=!!C.specularIntensityMap,Jt=qe&&!!C.transmissionMap,pe=qe&&!!C.thicknessMap,Zt=!!C.gradientMap,ut=!!C.alphaMap,G=C.alphaTest>0,Tt=!!C.alphaHash,$t=!!C.extensions,ie=!!ht.attributes.uv1,ce=!!ht.attributes.uv2,De=!!ht.attributes.uv3,te=io;return C.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(te=i.toneMapping),{isWebGL2:u,shaderID:Gt,shaderType:C.type,shaderName:C.name,vertexShader:Pt,fragmentShader:oe,defines:C.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:m,batching:je,instancing:Ve,instancingColor:Ve&&Bt.instanceColor!==null,supportsVertexTextures:x,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:Dr,map:Pe,matcap:Ye,envMap:K,envMapMode:K&&Kt.mapping,envMapCubeUVHeight:Ot,aoMap:Ee,lightMap:ee,bumpMap:St,normalMap:ne,displacementMap:x&&ze,emissiveMap:Le,normalMapObjectSpace:ne&&C.normalMapType===$y,normalMapTangentSpace:ne&&C.normalMapType===Zh,metalnessMap:F,roughnessMap:U,anisotropy:pt,anisotropyMap:Re,clearcoat:ge,clearcoatMap:re,clearcoatNormalMap:ke,clearcoatRoughnessMap:ln,iridescence:ye,iridescenceMap:fe,iridescenceThicknessMap:gn,sheen:de,sheenColorMap:j,sheenRoughnessMap:kt,specularMap:Me,specularColorMap:nt,specularIntensityMap:mt,transmission:qe,transmissionMap:Jt,thicknessMap:pe,gradientMap:Zt,opaque:C.transparent===!1&&C.blending===Da,alphaMap:ut,alphaTest:G,alphaHash:Tt,combine:C.combine,mapUv:Pe&&v(C.map.channel),aoMapUv:Ee&&v(C.aoMap.channel),lightMapUv:ee&&v(C.lightMap.channel),bumpMapUv:St&&v(C.bumpMap.channel),normalMapUv:ne&&v(C.normalMap.channel),displacementMapUv:ze&&v(C.displacementMap.channel),emissiveMapUv:Le&&v(C.emissiveMap.channel),metalnessMapUv:F&&v(C.metalnessMap.channel),roughnessMapUv:U&&v(C.roughnessMap.channel),anisotropyMapUv:Re&&v(C.anisotropyMap.channel),clearcoatMapUv:re&&v(C.clearcoatMap.channel),clearcoatNormalMapUv:ke&&v(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ln&&v(C.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(C.iridescenceMap.channel),iridescenceThicknessMapUv:gn&&v(C.iridescenceThicknessMap.channel),sheenColorMapUv:j&&v(C.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(C.sheenRoughnessMap.channel),specularMapUv:Me&&v(C.specularMap.channel),specularColorMapUv:nt&&v(C.specularColorMap.channel),specularIntensityMapUv:mt&&v(C.specularIntensityMap.channel),transmissionMapUv:Jt&&v(C.transmissionMap.channel),thicknessMapUv:pe&&v(C.thicknessMap.channel),alphaMapUv:ut&&v(C.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(ne||pt),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,vertexUv1s:ie,vertexUv2s:ce,vertexUv3s:De,pointsUvs:Bt.isPoints===!0&&!!ht.attributes.uv&&(Pe||ut),fog:!!J,useFog:C.fog===!0,fogExp2:J&&J.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:Bt.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:jt,morphTextureStride:be,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&it.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Pe&&C.map.isVideoTexture===!0&&Vn.getTransfer(C.map.colorSpace)===si,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===pn,flipSided:C.side===ys,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionDerivatives:$t&&C.extensions.derivatives===!0,extensionFragDepth:$t&&C.extensions.fragDepth===!0,extensionDrawBuffers:$t&&C.extensions.drawBuffers===!0,extensionShaderTextureLOD:$t&&C.extensions.shaderTextureLOD===!0,extensionClipCullDistance:$t&&C.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()}}function g(C){let E=[];if(C.shaderID?E.push(C.shaderID):(E.push(C.customVertexShaderID),E.push(C.customFragmentShaderID)),C.defines!==void 0)for(let it in C.defines)E.push(it),E.push(C.defines[it]);return C.isRawShaderMaterial===!1&&(A(E,C),M(E,C),E.push(i.outputColorSpace)),E.push(C.customProgramCacheKey),E.join()}function A(C,E){C.push(E.precision),C.push(E.outputColorSpace),C.push(E.envMapMode),C.push(E.envMapCubeUVHeight),C.push(E.mapUv),C.push(E.alphaMapUv),C.push(E.lightMapUv),C.push(E.aoMapUv),C.push(E.bumpMapUv),C.push(E.normalMapUv),C.push(E.displacementMapUv),C.push(E.emissiveMapUv),C.push(E.metalnessMapUv),C.push(E.roughnessMapUv),C.push(E.anisotropyMapUv),C.push(E.clearcoatMapUv),C.push(E.clearcoatNormalMapUv),C.push(E.clearcoatRoughnessMapUv),C.push(E.iridescenceMapUv),C.push(E.iridescenceThicknessMapUv),C.push(E.sheenColorMapUv),C.push(E.sheenRoughnessMapUv),C.push(E.specularMapUv),C.push(E.specularColorMapUv),C.push(E.specularIntensityMapUv),C.push(E.transmissionMapUv),C.push(E.thicknessMapUv),C.push(E.combine),C.push(E.fogExp2),C.push(E.sizeAttenuation),C.push(E.morphTargetsCount),C.push(E.morphAttributeCount),C.push(E.numDirLights),C.push(E.numPointLights),C.push(E.numSpotLights),C.push(E.numSpotLightMaps),C.push(E.numHemiLights),C.push(E.numRectAreaLights),C.push(E.numDirLightShadows),C.push(E.numPointLightShadows),C.push(E.numSpotLightShadows),C.push(E.numSpotLightShadowsWithMaps),C.push(E.numLightProbes),C.push(E.shadowMapType),C.push(E.toneMapping),C.push(E.numClippingPlanes),C.push(E.numClipIntersection),C.push(E.depthPacking)}function M(C,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),C.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),C.push(o.mask)}function L(C){let E=_[C.type],it;if(E){let ct=hs[E];it=Kh.clone(ct.uniforms)}else it=C.uniforms;return it}function P(C,E){let it;for(let ct=0,Bt=h.length;ct<Bt;ct++){let J=h[ct];if(J.cacheKey===E){it=J,++it.usedTimes;break}}return it===void 0&&(it=new k2(i,E,C,r),h.push(it)),it}function T(C){if(--C.usedTimes===0){let E=h.indexOf(C);h[E]=h[h.length-1],h.pop(),C.destroy()}}function N(C){c.remove(C)}function Q(){c.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:L,acquireProgram:P,releaseProgram:T,releaseShaderCache:N,programs:h,dispose:Q}}function G2(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function W2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function j0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function K0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p,x,m,_,v,d){let g=i[t];return g===void 0?(g={id:p.id,object:p,geometry:x,material:m,groupOrder:_,renderOrder:p.renderOrder,z:v,group:d},i[t]=g):(g.id=p.id,g.object=p,g.geometry=x,g.material=m,g.groupOrder=_,g.renderOrder=p.renderOrder,g.z=v,g.group=d),t++,g}function o(p,x,m,_,v,d){let g=a(p,x,m,_,v,d);m.transmission>0?n.push(g):m.transparent===!0?s.push(g):e.push(g)}function c(p,x,m,_,v,d){let g=a(p,x,m,_,v,d);m.transmission>0?n.unshift(g):m.transparent===!0?s.unshift(g):e.unshift(g)}function h(p,x){e.length>1&&e.sort(p||W2),n.length>1&&n.sort(x||j0),s.length>1&&s.sort(x||j0)}function u(){for(let p=t,x=i.length;p<x;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function X2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new K0,i.set(n,[a])):s>=r.length?(a=new K0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function q2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new un};break;case"SpotLight":e={position:new V,direction:new V,color:new un,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new un,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new un,groundColor:new un};break;case"RectAreaLight":e={color:new un,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function Y2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $2=0;function Z2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J2(i,t){let e=new q2,n=Y2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new V);let r=new V,a=new Un,o=new Un;function c(u,p){let x=0,m=0,_=0;for(let ct=0;ct<9;ct++)s.probe[ct].set(0,0,0);let v=0,d=0,g=0,A=0,M=0,L=0,P=0,T=0,N=0,Q=0,C=0;u.sort(Z2);let E=p===!0?Math.PI:1;for(let ct=0,Bt=u.length;ct<Bt;ct++){let J=u[ct],ht=J.color,vt=J.intensity,Kt=J.distance,Ot=J.shadow&&J.shadow.map?J.shadow.map.texture:null;if(J.isAmbientLight)x+=ht.r*vt*E,m+=ht.g*vt*E,_+=ht.b*vt*E;else if(J.isLightProbe){for(let Gt=0;Gt<9;Gt++)s.probe[Gt].addScaledVector(J.sh.coefficients[Gt],vt);C++}else if(J.isDirectionalLight){let Gt=e.get(J);if(Gt.color.copy(J.color).multiplyScalar(J.intensity*E),J.castShadow){let zt=J.shadow,jt=n.get(J);jt.shadowBias=zt.bias,jt.shadowNormalBias=zt.normalBias,jt.shadowRadius=zt.radius,jt.shadowMapSize=zt.mapSize,s.directionalShadow[v]=jt,s.directionalShadowMap[v]=Ot,s.directionalShadowMatrix[v]=J.shadow.matrix,L++}s.directional[v]=Gt,v++}else if(J.isSpotLight){let Gt=e.get(J);Gt.position.setFromMatrixPosition(J.matrixWorld),Gt.color.copy(ht).multiplyScalar(vt*E),Gt.distance=Kt,Gt.coneCos=Math.cos(J.angle),Gt.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),Gt.decay=J.decay,s.spot[g]=Gt;let zt=J.shadow;if(J.map&&(s.spotLightMap[N]=J.map,N++,zt.updateMatrices(J),J.castShadow&&Q++),s.spotLightMatrix[g]=zt.matrix,J.castShadow){let jt=n.get(J);jt.shadowBias=zt.bias,jt.shadowNormalBias=zt.normalBias,jt.shadowRadius=zt.radius,jt.shadowMapSize=zt.mapSize,s.spotShadow[g]=jt,s.spotShadowMap[g]=Ot,T++}g++}else if(J.isRectAreaLight){let Gt=e.get(J);Gt.color.copy(ht).multiplyScalar(vt),Gt.halfWidth.set(J.width*.5,0,0),Gt.halfHeight.set(0,J.height*.5,0),s.rectArea[A]=Gt,A++}else if(J.isPointLight){let Gt=e.get(J);if(Gt.color.copy(J.color).multiplyScalar(J.intensity*E),Gt.distance=J.distance,Gt.decay=J.decay,J.castShadow){let zt=J.shadow,jt=n.get(J);jt.shadowBias=zt.bias,jt.shadowNormalBias=zt.normalBias,jt.shadowRadius=zt.radius,jt.shadowMapSize=zt.mapSize,jt.shadowCameraNear=zt.camera.near,jt.shadowCameraFar=zt.camera.far,s.pointShadow[d]=jt,s.pointShadowMap[d]=Ot,s.pointShadowMatrix[d]=J.shadow.matrix,P++}s.point[d]=Gt,d++}else if(J.isHemisphereLight){let Gt=e.get(J);Gt.skyColor.copy(J.color).multiplyScalar(vt*E),Gt.groundColor.copy(J.groundColor).multiplyScalar(vt*E),s.hemi[M]=Gt,M++}}A>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_FLOAT_1,s.rectAreaLTC2=Ae.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ae.LTC_HALF_1,s.rectAreaLTC2=Ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=x,s.ambient[1]=m,s.ambient[2]=_;let it=s.hash;(it.directionalLength!==v||it.pointLength!==d||it.spotLength!==g||it.rectAreaLength!==A||it.hemiLength!==M||it.numDirectionalShadows!==L||it.numPointShadows!==P||it.numSpotShadows!==T||it.numSpotMaps!==N||it.numLightProbes!==C)&&(s.directional.length=v,s.spot.length=g,s.rectArea.length=A,s.point.length=d,s.hemi.length=M,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=T+N-Q,s.spotLightMap.length=N,s.numSpotLightShadowsWithMaps=Q,s.numLightProbes=C,it.directionalLength=v,it.pointLength=d,it.spotLength=g,it.rectAreaLength=A,it.hemiLength=M,it.numDirectionalShadows=L,it.numPointShadows=P,it.numSpotShadows=T,it.numSpotMaps=N,it.numLightProbes=C,s.version=$2++)}function h(u,p){let x=0,m=0,_=0,v=0,d=0,g=p.matrixWorldInverse;for(let A=0,M=u.length;A<M;A++){let L=u[A];if(L.isDirectionalLight){let P=s.directional[x];P.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),x++}else if(L.isSpotLight){let P=s.spot[_];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(g),P.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(g),_++}else if(L.isRectAreaLight){let P=s.rectArea[v];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(g),o.identity(),a.copy(L.matrixWorld),a.premultiply(g),o.extractRotation(a),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),v++}else if(L.isPointLight){let P=s.point[m];P.position.setFromMatrixPosition(L.matrixWorld),P.position.applyMatrix4(g),m++}else if(L.isHemisphereLight){let P=s.hemi[d];P.direction.setFromMatrixPosition(L.matrixWorld),P.direction.transformDirection(g),d++}}}return{setup:c,setupView:h,state:s}}function Q0(i,t){let e=new J2(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(p){n.push(p)}function o(p){s.push(p)}function c(p){e.setup(n,p)}function h(p){e.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function j2(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Q0(i,t),e.set(r,[c])):a>=o.length?(c=new Q0(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var od=class extends gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ad=class extends gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},K2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q2=`uniform sampler2D shadow_pass;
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
}`;function tS(i,t,e){let n=new Dl,s=new xe,r=new xe,a=new Bn,o=new od({depthPacking:Yy}),c=new ad,h={},u=e.maxTextureSize,p={[ro]:ys,[ys]:ro,[pn]:pn},x=new nr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:K2,fragmentShader:Q2}),m=x.clone();m.defines.HORIZONTAL_PASS=1;let _=new Rn;_.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(_,x),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gg;let g=this.type;this.render=function(T,N,Q){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;let C=i.getRenderTarget(),E=i.getActiveCubeFace(),it=i.getActiveMipmapLevel(),ct=i.state;ct.setBlending(no),ct.buffers.color.setClear(1,1,1,1),ct.buffers.depth.setTest(!0),ct.setScissorTest(!1);let Bt=g!==Lr&&this.type===Lr,J=g===Lr&&this.type!==Lr;for(let ht=0,vt=T.length;ht<vt;ht++){let Kt=T[ht],Ot=Kt.shadow;if(Ot===void 0){console.warn("THREE.WebGLShadowMap:",Kt,"has no shadow.");continue}if(Ot.autoUpdate===!1&&Ot.needsUpdate===!1)continue;s.copy(Ot.mapSize);let Gt=Ot.getFrameExtents();if(s.multiply(Gt),r.copy(Ot.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Gt.x),s.x=r.x*Gt.x,Ot.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Gt.y),s.y=r.y*Gt.y,Ot.mapSize.y=r.y)),Ot.map===null||Bt===!0||J===!0){let jt=this.type!==Lr?{minFilter:Ci,magFilter:Ci}:{};Ot.map!==null&&Ot.map.dispose(),Ot.map=new Ur(s.x,s.y,jt),Ot.map.texture.name=Kt.name+".shadowMap",Ot.camera.updateProjectionMatrix()}i.setRenderTarget(Ot.map),i.clear();let zt=Ot.getViewportCount();for(let jt=0;jt<zt;jt++){let be=Ot.getViewport(jt);a.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),ct.viewport(a),Ot.updateMatrices(Kt,jt),n=Ot.getFrustum(),L(N,Q,Ot.camera,Kt,this.type)}Ot.isPointLightShadow!==!0&&this.type===Lr&&A(Ot,Q),Ot.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(C,E,it)};function A(T,N){let Q=t.update(v);x.defines.VSM_SAMPLES!==T.blurSamples&&(x.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,x.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ur(s.x,s.y)),x.uniforms.shadow_pass.value=T.map.texture,x.uniforms.resolution.value=T.mapSize,x.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(N,null,Q,x,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(N,null,Q,m,v,null)}function M(T,N,Q,C){let E=null,it=Q.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(it!==void 0)E=it;else if(E=Q.isPointLight===!0?c:o,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let ct=E.uuid,Bt=N.uuid,J=h[ct];J===void 0&&(J={},h[ct]=J);let ht=J[Bt];ht===void 0&&(ht=E.clone(),J[Bt]=ht,N.addEventListener("dispose",P)),E=ht}if(E.visible=N.visible,E.wireframe=N.wireframe,C===Lr?E.side=N.shadowSide!==null?N.shadowSide:N.side:E.side=N.shadowSide!==null?N.shadowSide:p[N.side],E.alphaMap=N.alphaMap,E.alphaTest=N.alphaTest,E.map=N.map,E.clipShadows=N.clipShadows,E.clippingPlanes=N.clippingPlanes,E.clipIntersection=N.clipIntersection,E.displacementMap=N.displacementMap,E.displacementScale=N.displacementScale,E.displacementBias=N.displacementBias,E.wireframeLinewidth=N.wireframeLinewidth,E.linewidth=N.linewidth,Q.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let ct=i.properties.get(E);ct.light=Q}return E}function L(T,N,Q,C,E){if(T.visible===!1)return;if(T.layers.test(N.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Lr)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld);let Bt=t.update(T),J=T.material;if(Array.isArray(J)){let ht=Bt.groups;for(let vt=0,Kt=ht.length;vt<Kt;vt++){let Ot=ht[vt],Gt=J[Ot.materialIndex];if(Gt&&Gt.visible){let zt=M(T,Gt,C,E);T.onBeforeShadow(i,T,N,Q,Bt,zt,Ot),i.renderBufferDirect(Q,null,Bt,zt,T,Ot),T.onAfterShadow(i,T,N,Q,Bt,zt,Ot)}}}else if(J.visible){let ht=M(T,J,C,E);T.onBeforeShadow(i,T,N,Q,Bt,ht,null),i.renderBufferDirect(Q,null,Bt,ht,T,null),T.onAfterShadow(i,T,N,Q,Bt,ht,null)}}let ct=T.children;for(let Bt=0,J=ct.length;Bt<J;Bt++)L(ct[Bt],N,Q,C,E)}function P(T){T.target.removeEventListener("dispose",P);for(let Q in h){let C=h[Q],E=T.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function eS(i,t,e){let n=e.isWebGL2;function s(){let G=!1,Tt=new Bn,$t=null,ie=new Bn(0,0,0,0);return{setMask:function(ce){$t!==ce&&!G&&(i.colorMask(ce,ce,ce,ce),$t=ce)},setLocked:function(ce){G=ce},setClear:function(ce,De,te,Ie,He){He===!0&&(ce*=Ie,De*=Ie,te*=Ie),Tt.set(ce,De,te,Ie),ie.equals(Tt)===!1&&(i.clearColor(ce,De,te,Ie),ie.copy(Tt))},reset:function(){G=!1,$t=null,ie.set(-1,0,0,0)}}}function r(){let G=!1,Tt=null,$t=null,ie=null;return{setTest:function(ce){ce?je(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(ce){Tt!==ce&&!G&&(i.depthMask(ce),Tt=ce)},setFunc:function(ce){if($t!==ce){switch(ce){case Sy:i.depthFunc(i.NEVER);break;case Ey:i.depthFunc(i.ALWAYS);break;case wy:i.depthFunc(i.LESS);break;case ih:i.depthFunc(i.LEQUAL);break;case Ty:i.depthFunc(i.EQUAL);break;case Ay:i.depthFunc(i.GEQUAL);break;case Ry:i.depthFunc(i.GREATER);break;case Cy:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$t=ce}},setLocked:function(ce){G=ce},setClear:function(ce){ie!==ce&&(i.clearDepth(ce),ie=ce)},reset:function(){G=!1,Tt=null,$t=null,ie=null}}}function a(){let G=!1,Tt=null,$t=null,ie=null,ce=null,De=null,te=null,Ie=null,He=null;return{setTest:function(Fe){G||(Fe?je(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Fe){Tt!==Fe&&!G&&(i.stencilMask(Fe),Tt=Fe)},setFunc:function(Fe,sn,mn){($t!==Fe||ie!==sn||ce!==mn)&&(i.stencilFunc(Fe,sn,mn),$t=Fe,ie=sn,ce=mn)},setOp:function(Fe,sn,mn){(De!==Fe||te!==sn||Ie!==mn)&&(i.stencilOp(Fe,sn,mn),De=Fe,te=sn,Ie=mn)},setLocked:function(Fe){G=Fe},setClear:function(Fe){He!==Fe&&(i.clearStencil(Fe),He=Fe)},reset:function(){G=!1,Tt=null,$t=null,ie=null,ce=null,De=null,te=null,Ie=null,He=null}}}let o=new s,c=new r,h=new a,u=new WeakMap,p=new WeakMap,x={},m={},_=new WeakMap,v=[],d=null,g=!1,A=null,M=null,L=null,P=null,T=null,N=null,Q=null,C=new un(0,0,0),E=0,it=!1,ct=null,Bt=null,J=null,ht=null,vt=null,Kt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Ot=!1,Gt=0,zt=i.getParameter(i.VERSION);zt.indexOf("WebGL")!==-1?(Gt=parseFloat(/^WebGL (\d)/.exec(zt)[1]),Ot=Gt>=1):zt.indexOf("OpenGL ES")!==-1&&(Gt=parseFloat(/^OpenGL ES (\d)/.exec(zt)[1]),Ot=Gt>=2);let jt=null,be={},Pt=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),ue=new Bn().fromArray(Pt),Se=new Bn().fromArray(oe);function Te(G,Tt,$t,ie){let ce=new Uint8Array(4),De=i.createTexture();i.bindTexture(G,De),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<$t;te++)n&&(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)?i.texImage3D(Tt,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(Tt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return De}let Ve={};Ve[i.TEXTURE_2D]=Te(i.TEXTURE_2D,i.TEXTURE_2D,1),Ve[i.TEXTURE_CUBE_MAP]=Te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Ve[i.TEXTURE_2D_ARRAY]=Te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ve[i.TEXTURE_3D]=Te(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),je(i.DEPTH_TEST),c.setFunc(ih),Le(!1),F(Dm),je(i.CULL_FACE),ne(no);function je(G){x[G]!==!0&&(i.enable(G),x[G]=!0)}function Pe(G){x[G]!==!1&&(i.disable(G),x[G]=!1)}function Ye(G,Tt){return m[G]!==Tt?(i.bindFramebuffer(G,Tt),m[G]=Tt,n&&(G===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Tt),G===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Tt)),!0):!1}function K(G,Tt){let $t=v,ie=!1;if(G)if($t=_.get(Tt),$t===void 0&&($t=[],_.set(Tt,$t)),G.isWebGLMultipleRenderTargets){let ce=G.texture;if($t.length!==ce.length||$t[0]!==i.COLOR_ATTACHMENT0){for(let De=0,te=ce.length;De<te;De++)$t[De]=i.COLOR_ATTACHMENT0+De;$t.length=ce.length,ie=!0}}else $t[0]!==i.COLOR_ATTACHMENT0&&($t[0]=i.COLOR_ATTACHMENT0,ie=!0);else $t[0]!==i.BACK&&($t[0]=i.BACK,ie=!0);ie&&(e.isWebGL2?i.drawBuffers($t):t.get("WEBGL_draw_buffers").drawBuffersWEBGL($t))}function Ee(G){return d!==G?(i.useProgram(G),d=G,!0):!1}let ee={[Lo]:i.FUNC_ADD,[ly]:i.FUNC_SUBTRACT,[cy]:i.FUNC_REVERSE_SUBTRACT};if(n)ee[Fm]=i.MIN,ee[Bm]=i.MAX;else{let G=t.get("EXT_blend_minmax");G!==null&&(ee[Fm]=G.MIN_EXT,ee[Bm]=G.MAX_EXT)}let St={[hy]:i.ZERO,[uy]:i.ONE,[fy]:i.SRC_COLOR,[Vf]:i.SRC_ALPHA,[yy]:i.SRC_ALPHA_SATURATE,[gy]:i.DST_COLOR,[py]:i.DST_ALPHA,[dy]:i.ONE_MINUS_SRC_COLOR,[Gf]:i.ONE_MINUS_SRC_ALPHA,[xy]:i.ONE_MINUS_DST_COLOR,[my]:i.ONE_MINUS_DST_ALPHA,[_y]:i.CONSTANT_COLOR,[vy]:i.ONE_MINUS_CONSTANT_COLOR,[My]:i.CONSTANT_ALPHA,[by]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(G,Tt,$t,ie,ce,De,te,Ie,He,Fe){if(G===no){g===!0&&(Pe(i.BLEND),g=!1);return}if(g===!1&&(je(i.BLEND),g=!0),G!==ay){if(G!==A||Fe!==it){if((M!==Lo||T!==Lo)&&(i.blendEquation(i.FUNC_ADD),M=Lo,T=Lo),Fe)switch(G){case Da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Um:i.blendFunc(i.ONE,i.ONE);break;case Nm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Om:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Um:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Nm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Om:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}L=null,P=null,N=null,Q=null,C.set(0,0,0),E=0,A=G,it=Fe}return}ce=ce||Tt,De=De||$t,te=te||ie,(Tt!==M||ce!==T)&&(i.blendEquationSeparate(ee[Tt],ee[ce]),M=Tt,T=ce),($t!==L||ie!==P||De!==N||te!==Q)&&(i.blendFuncSeparate(St[$t],St[ie],St[De],St[te]),L=$t,P=ie,N=De,Q=te),(Ie.equals(C)===!1||He!==E)&&(i.blendColor(Ie.r,Ie.g,Ie.b,He),C.copy(Ie),E=He),A=G,it=!1}function ze(G,Tt){G.side===pn?Pe(i.CULL_FACE):je(i.CULL_FACE);let $t=G.side===ys;Tt&&($t=!$t),Le($t),G.blending===Da&&G.transparent===!1?ne(no):ne(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),c.setFunc(G.depthFunc),c.setTest(G.depthTest),c.setMask(G.depthWrite),o.setMask(G.colorWrite);let ie=G.stencilWrite;h.setTest(ie),ie&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?je(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Le(G){ct!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),ct=G)}function F(G){G!==ry?(je(i.CULL_FACE),G!==Bt&&(G===Dm?i.cullFace(i.BACK):G===oy?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),Bt=G}function U(G){G!==J&&(Ot&&i.lineWidth(G),J=G)}function pt(G,Tt,$t){G?(je(i.POLYGON_OFFSET_FILL),(ht!==Tt||vt!==$t)&&(i.polygonOffset(Tt,$t),ht=Tt,vt=$t)):Pe(i.POLYGON_OFFSET_FILL)}function ge(G){G?je(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function ye(G){G===void 0&&(G=i.TEXTURE0+Kt-1),jt!==G&&(i.activeTexture(G),jt=G)}function de(G,Tt,$t){$t===void 0&&(jt===null?$t=i.TEXTURE0+Kt-1:$t=jt);let ie=be[$t];ie===void 0&&(ie={type:void 0,texture:void 0},be[$t]=ie),(ie.type!==G||ie.texture!==Tt)&&(jt!==$t&&(i.activeTexture($t),jt=$t),i.bindTexture(G,Tt||Ve[G]),ie.type=G,ie.texture=Tt)}function qe(){let G=be[jt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ln(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function gn(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function mt(G){ue.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ue.copy(G))}function Jt(G){Se.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Se.copy(G))}function pe(G,Tt){let $t=p.get(Tt);$t===void 0&&($t=new WeakMap,p.set(Tt,$t));let ie=$t.get(G);ie===void 0&&(ie=i.getUniformBlockIndex(Tt,G.name),$t.set(G,ie))}function Zt(G,Tt){let ie=p.get(Tt).get(G);u.get(Tt)!==ie&&(i.uniformBlockBinding(Tt,ie,G.__bindingPointIndex),u.set(Tt,ie))}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),x={},jt=null,be={},m={},_=new WeakMap,v=[],d=null,g=!1,A=null,M=null,L=null,P=null,T=null,N=null,Q=null,C=new un(0,0,0),E=0,it=!1,ct=null,Bt=null,J=null,ht=null,vt=null,ue.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:je,disable:Pe,bindFramebuffer:Ye,drawBuffers:K,useProgram:Ee,setBlending:ne,setMaterial:ze,setFlipSided:Le,setCullFace:F,setLineWidth:U,setPolygonOffset:pt,setScissorTest:ge,activeTexture:ye,bindTexture:de,unbindTexture:qe,compressedTexImage2D:Re,compressedTexImage3D:re,texImage2D:Me,texImage3D:nt,updateUBOMapping:pe,uniformBlockBinding:Zt,texStorage2D:j,texStorage3D:kt,texSubImage2D:ke,texSubImage3D:ln,compressedTexSubImage2D:fe,compressedTexSubImage3D:gn,scissor:mt,viewport:Jt,reset:ut}}function nS(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,p,x=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,U){return m?new OffscreenCanvas(F,U):uh("canvas")}function v(F,U,pt,ge){let ye=1;if((F.width>ge||F.height>ge)&&(ye=ge/Math.max(F.width,F.height)),ye<1||U===!0)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap){let de=U?hh:Math.floor,qe=de(ye*F.width),Re=de(ye*F.height);p===void 0&&(p=_(qe,Re));let re=pt?_(qe,Re):p;return re.width=qe,re.height=Re,re.getContext("2d").drawImage(F,0,0,qe,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+qe+"x"+Re+")."),re}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),F;return F}function d(F){return Zf(F.width)&&Zf(F.height)}function g(F){return o?!1:F.wrapS!==Qs||F.wrapT!==Qs||F.minFilter!==Ci&&F.minFilter!==xs}function A(F,U){return F.generateMipmaps&&U&&F.minFilter!==Ci&&F.minFilter!==xs}function M(F){i.generateMipmap(F)}function L(F,U,pt,ge,ye=!1){if(o===!1)return U;if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let de=U;if(U===i.RED&&(pt===i.FLOAT&&(de=i.R32F),pt===i.HALF_FLOAT&&(de=i.R16F),pt===i.UNSIGNED_BYTE&&(de=i.R8)),U===i.RED_INTEGER&&(pt===i.UNSIGNED_BYTE&&(de=i.R8UI),pt===i.UNSIGNED_SHORT&&(de=i.R16UI),pt===i.UNSIGNED_INT&&(de=i.R32UI),pt===i.BYTE&&(de=i.R8I),pt===i.SHORT&&(de=i.R16I),pt===i.INT&&(de=i.R32I)),U===i.RG&&(pt===i.FLOAT&&(de=i.RG32F),pt===i.HALF_FLOAT&&(de=i.RG16F),pt===i.UNSIGNED_BYTE&&(de=i.RG8)),U===i.RGBA){let qe=ye?oh:Vn.getTransfer(ge);pt===i.FLOAT&&(de=i.RGBA32F),pt===i.HALF_FLOAT&&(de=i.RGBA16F),pt===i.UNSIGNED_BYTE&&(de=qe===si?i.SRGB8_ALPHA8:i.RGBA8),pt===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),pt===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&t.get("EXT_color_buffer_float"),de}function P(F,U,pt){return A(F,pt)===!0||F.isFramebufferTexture&&F.minFilter!==Ci&&F.minFilter!==xs?Math.log2(Math.max(U.width,U.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?U.mipmaps.length:1}function T(F){return F===Ci||F===zm||F===lf?i.NEAREST:i.LINEAR}function N(F){let U=F.target;U.removeEventListener("dispose",N),C(U),U.isVideoTexture&&u.delete(U)}function Q(F){let U=F.target;U.removeEventListener("dispose",Q),it(U)}function C(F){let U=n.get(F);if(U.__webglInit===void 0)return;let pt=F.source,ge=x.get(pt);if(ge){let ye=ge[U.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&E(F),Object.keys(ge).length===0&&x.delete(pt)}n.remove(F)}function E(F){let U=n.get(F);i.deleteTexture(U.__webglTexture);let pt=F.source,ge=x.get(pt);delete ge[U.__cacheKey],a.memory.textures--}function it(F){let U=F.texture,pt=n.get(F),ge=n.get(U);if(ge.__webglTexture!==void 0&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(pt.__webglFramebuffer[ye]))for(let de=0;de<pt.__webglFramebuffer[ye].length;de++)i.deleteFramebuffer(pt.__webglFramebuffer[ye][de]);else i.deleteFramebuffer(pt.__webglFramebuffer[ye]);pt.__webglDepthbuffer&&i.deleteRenderbuffer(pt.__webglDepthbuffer[ye])}else{if(Array.isArray(pt.__webglFramebuffer))for(let ye=0;ye<pt.__webglFramebuffer.length;ye++)i.deleteFramebuffer(pt.__webglFramebuffer[ye]);else i.deleteFramebuffer(pt.__webglFramebuffer);if(pt.__webglDepthbuffer&&i.deleteRenderbuffer(pt.__webglDepthbuffer),pt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(pt.__webglMultisampledFramebuffer),pt.__webglColorRenderbuffer)for(let ye=0;ye<pt.__webglColorRenderbuffer.length;ye++)pt.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(pt.__webglColorRenderbuffer[ye]);pt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(pt.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let ye=0,de=U.length;ye<de;ye++){let qe=n.get(U[ye]);qe.__webglTexture&&(i.deleteTexture(qe.__webglTexture),a.memory.textures--),n.remove(U[ye])}n.remove(U),n.remove(F)}let ct=0;function Bt(){ct=0}function J(){let F=ct;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),ct+=1,F}function ht(F){let U=[];return U.push(F.wrapS),U.push(F.wrapT),U.push(F.wrapR||0),U.push(F.magFilter),U.push(F.minFilter),U.push(F.anisotropy),U.push(F.internalFormat),U.push(F.format),U.push(F.type),U.push(F.generateMipmaps),U.push(F.premultiplyAlpha),U.push(F.flipY),U.push(F.unpackAlignment),U.push(F.colorSpace),U.join()}function vt(F,U){let pt=n.get(F);if(F.isVideoTexture&&ze(F),F.isRenderTargetTexture===!1&&F.version>0&&pt.__version!==F.version){let ge=F.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ue(pt,F,U);return}}e.bindTexture(i.TEXTURE_2D,pt.__webglTexture,i.TEXTURE0+U)}function Kt(F,U){let pt=n.get(F);if(F.version>0&&pt.__version!==F.version){ue(pt,F,U);return}e.bindTexture(i.TEXTURE_2D_ARRAY,pt.__webglTexture,i.TEXTURE0+U)}function Ot(F,U){let pt=n.get(F);if(F.version>0&&pt.__version!==F.version){ue(pt,F,U);return}e.bindTexture(i.TEXTURE_3D,pt.__webglTexture,i.TEXTURE0+U)}function Gt(F,U){let pt=n.get(F);if(F.version>0&&pt.__version!==F.version){Se(pt,F,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture,i.TEXTURE0+U)}let zt={[oo]:i.REPEAT,[Qs]:i.CLAMP_TO_EDGE,[qf]:i.MIRRORED_REPEAT},jt={[Ci]:i.NEAREST,[zm]:i.NEAREST_MIPMAP_NEAREST,[lf]:i.NEAREST_MIPMAP_LINEAR,[xs]:i.LINEAR,[Fy]:i.LINEAR_MIPMAP_NEAREST,[Cl]:i.LINEAR_MIPMAP_LINEAR},be={[Zy]:i.NEVER,[e_]:i.ALWAYS,[Jy]:i.LESS,[Tg]:i.LEQUAL,[jy]:i.EQUAL,[t_]:i.GEQUAL,[Ky]:i.GREATER,[Qy]:i.NOTEQUAL};function Pt(F,U,pt){if(pt?(i.texParameteri(F,i.TEXTURE_WRAP_S,zt[U.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,zt[U.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,zt[U.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,jt[U.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,jt[U.minFilter])):(i.texParameteri(F,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(F,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(U.wrapS!==Qs||U.wrapT!==Qs)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(F,i.TEXTURE_MAG_FILTER,T(U.magFilter)),i.texParameteri(F,i.TEXTURE_MIN_FILTER,T(U.minFilter)),U.minFilter!==Ci&&U.minFilter!==xs&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),U.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,be[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ge=t.get("EXT_texture_filter_anisotropic");if(U.magFilter===Ci||U.minFilter!==lf&&U.minFilter!==Cl||U.type===eo&&t.has("OES_texture_float_linear")===!1||o===!1&&U.type===Pl&&t.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||n.get(U).__currentAnisotropy)&&(i.texParameterf(F,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy)}}function oe(F,U){let pt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,U.addEventListener("dispose",N));let ge=U.source,ye=x.get(ge);ye===void 0&&(ye={},x.set(ge,ye));let de=ht(U);if(de!==F.__cacheKey){ye[de]===void 0&&(ye[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,pt=!0),ye[de].usedTimes++;let qe=ye[F.__cacheKey];qe!==void 0&&(ye[F.__cacheKey].usedTimes--,qe.usedTimes===0&&E(U)),F.__cacheKey=de,F.__webglTexture=ye[de].texture}return pt}function ue(F,U,pt){let ge=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ge=i.TEXTURE_3D);let ye=oe(F,U),de=U.source;e.bindTexture(ge,F.__webglTexture,i.TEXTURE0+pt);let qe=n.get(de);if(de.version!==qe.__version||ye===!0){e.activeTexture(i.TEXTURE0+pt);let Re=Vn.getPrimaries(Vn.workingColorSpace),re=U.colorSpace===Ws?null:Vn.getPrimaries(U.colorSpace),ke=U.colorSpace===Ws||Re===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ln=g(U)&&d(U.image)===!1,fe=v(U.image,ln,!1,s.maxTextureSize);fe=Le(U,fe);let gn=d(fe)||o,j=r.convert(U.format,U.colorSpace),kt=r.convert(U.type),Me=L(U.internalFormat,j,kt,U.colorSpace,U.isVideoTexture);Pt(ge,U,gn);let nt,mt=U.mipmaps,Jt=o&&U.isVideoTexture!==!0&&Me!==Eg,pe=qe.__version===void 0||ye===!0,Zt=P(U,fe,gn);if(U.isDepthTexture)Me=i.DEPTH_COMPONENT,o?U.type===eo?Me=i.DEPTH_COMPONENT32F:U.type===to?Me=i.DEPTH_COMPONENT24:U.type===Do?Me=i.DEPTH24_STENCIL8:Me=i.DEPTH_COMPONENT16:U.type===eo&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===Uo&&Me===i.DEPTH_COMPONENT&&U.type!==Nd&&U.type!==to&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=to,kt=r.convert(U.type)),U.format===Ba&&Me===i.DEPTH_COMPONENT&&(Me=i.DEPTH_STENCIL,U.type!==Do&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=Do,kt=r.convert(U.type))),pe&&(Jt?e.texStorage2D(i.TEXTURE_2D,1,Me,fe.width,fe.height):e.texImage2D(i.TEXTURE_2D,0,Me,fe.width,fe.height,0,j,kt,null));else if(U.isDataTexture)if(mt.length>0&&gn){Jt&&pe&&e.texStorage2D(i.TEXTURE_2D,Zt,Me,mt[0].width,mt[0].height);for(let ut=0,G=mt.length;ut<G;ut++)nt=mt[ut],Jt?e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,j,kt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,Me,nt.width,nt.height,0,j,kt,nt.data);U.generateMipmaps=!1}else Jt?(pe&&e.texStorage2D(i.TEXTURE_2D,Zt,Me,fe.width,fe.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,j,kt,fe.data)):e.texImage2D(i.TEXTURE_2D,0,Me,fe.width,fe.height,0,j,kt,fe.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Jt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Me,mt[0].width,mt[0].height,fe.depth);for(let ut=0,G=mt.length;ut<G;ut++)nt=mt[ut],U.format!==tr?j!==null?Jt?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,fe.depth,j,nt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Me,nt.width,nt.height,fe.depth,0,nt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,fe.depth,j,kt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Me,nt.width,nt.height,fe.depth,0,j,kt,nt.data)}else{Jt&&pe&&e.texStorage2D(i.TEXTURE_2D,Zt,Me,mt[0].width,mt[0].height);for(let ut=0,G=mt.length;ut<G;ut++)nt=mt[ut],U.format!==tr?j!==null?Jt?e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,j,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Me,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?e.texSubImage2D(i.TEXTURE_2D,ut,0,0,nt.width,nt.height,j,kt,nt.data):e.texImage2D(i.TEXTURE_2D,ut,Me,nt.width,nt.height,0,j,kt,nt.data)}else if(U.isDataArrayTexture)Jt?(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,Me,fe.width,fe.height,fe.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,j,kt,fe.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Me,fe.width,fe.height,fe.depth,0,j,kt,fe.data);else if(U.isData3DTexture)Jt?(pe&&e.texStorage3D(i.TEXTURE_3D,Zt,Me,fe.width,fe.height,fe.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,j,kt,fe.data)):e.texImage3D(i.TEXTURE_3D,0,Me,fe.width,fe.height,fe.depth,0,j,kt,fe.data);else if(U.isFramebufferTexture){if(pe)if(Jt)e.texStorage2D(i.TEXTURE_2D,Zt,Me,fe.width,fe.height);else{let ut=fe.width,G=fe.height;for(let Tt=0;Tt<Zt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Me,ut,G,0,j,kt,null),ut>>=1,G>>=1}}else if(mt.length>0&&gn){Jt&&pe&&e.texStorage2D(i.TEXTURE_2D,Zt,Me,mt[0].width,mt[0].height);for(let ut=0,G=mt.length;ut<G;ut++)nt=mt[ut],Jt?e.texSubImage2D(i.TEXTURE_2D,ut,0,0,j,kt,nt):e.texImage2D(i.TEXTURE_2D,ut,Me,j,kt,nt);U.generateMipmaps=!1}else Jt?(pe&&e.texStorage2D(i.TEXTURE_2D,Zt,Me,fe.width,fe.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,j,kt,fe)):e.texImage2D(i.TEXTURE_2D,0,Me,j,kt,fe);A(U,gn)&&M(ge),qe.__version=de.version,U.onUpdate&&U.onUpdate(U)}F.__version=U.version}function Se(F,U,pt){if(U.image.length!==6)return;let ge=oe(F,U),ye=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+pt);let de=n.get(ye);if(ye.version!==de.__version||ge===!0){e.activeTexture(i.TEXTURE0+pt);let qe=Vn.getPrimaries(Vn.workingColorSpace),Re=U.colorSpace===Ws?null:Vn.getPrimaries(U.colorSpace),re=U.colorSpace===Ws||qe===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ke=U.isCompressedTexture||U.image[0].isCompressedTexture,ln=U.image[0]&&U.image[0].isDataTexture,fe=[];for(let ut=0;ut<6;ut++)!ke&&!ln?fe[ut]=v(U.image[ut],!1,!0,s.maxCubemapSize):fe[ut]=ln?U.image[ut].image:U.image[ut],fe[ut]=Le(U,fe[ut]);let gn=fe[0],j=d(gn)||o,kt=r.convert(U.format,U.colorSpace),Me=r.convert(U.type),nt=L(U.internalFormat,kt,Me,U.colorSpace),mt=o&&U.isVideoTexture!==!0,Jt=de.__version===void 0||ge===!0,pe=P(U,gn,j);Pt(i.TEXTURE_CUBE_MAP,U,j);let Zt;if(ke){mt&&Jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,gn.width,gn.height);for(let ut=0;ut<6;ut++){Zt=fe[ut].mipmaps;for(let G=0;G<Zt.length;G++){let Tt=Zt[G];U.format!==tr?kt!==null?mt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G,0,0,Tt.width,Tt.height,kt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G,nt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G,0,0,Tt.width,Tt.height,kt,Me,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G,nt,Tt.width,Tt.height,0,kt,Me,Tt.data)}}}else{Zt=U.mipmaps,mt&&Jt&&(Zt.length>0&&pe++,e.texStorage2D(i.TEXTURE_CUBE_MAP,pe,nt,fe[0].width,fe[0].height));for(let ut=0;ut<6;ut++)if(ln){mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,fe[ut].width,fe[ut].height,kt,Me,fe[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,nt,fe[ut].width,fe[ut].height,0,kt,Me,fe[ut].data);for(let G=0;G<Zt.length;G++){let $t=Zt[G].image[ut].image;mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G+1,0,0,$t.width,$t.height,kt,Me,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G+1,nt,$t.width,$t.height,0,kt,Me,$t.data)}}else{mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,kt,Me,fe[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,nt,kt,Me,fe[ut]);for(let G=0;G<Zt.length;G++){let Tt=Zt[G];mt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G+1,0,0,kt,Me,Tt.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,G+1,nt,kt,Me,Tt.image[ut])}}}A(U,j)&&M(i.TEXTURE_CUBE_MAP),de.__version=ye.version,U.onUpdate&&U.onUpdate(U)}F.__version=U.version}function Te(F,U,pt,ge,ye,de){let qe=r.convert(pt.format,pt.colorSpace),Re=r.convert(pt.type),re=L(pt.internalFormat,qe,Re,pt.colorSpace);if(!n.get(U).__hasExternalTextures){let ln=Math.max(1,U.width>>de),fe=Math.max(1,U.height>>de);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?e.texImage3D(ye,de,re,ln,fe,U.depth,0,qe,Re,null):e.texImage2D(ye,de,re,ln,fe,0,qe,Re,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),ne(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ye,n.get(pt).__webglTexture,0,St(U)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ye,n.get(pt).__webglTexture,de),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(F,U,pt){if(i.bindRenderbuffer(i.RENDERBUFFER,F),U.depthBuffer&&!U.stencilBuffer){let ge=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(pt||ne(U)){let ye=U.depthTexture;ye&&ye.isDepthTexture&&(ye.type===eo?ge=i.DEPTH_COMPONENT32F:ye.type===to&&(ge=i.DEPTH_COMPONENT24));let de=St(U);ne(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,ge,U.width,U.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,de,ge,U.width,U.height)}else i.renderbufferStorage(i.RENDERBUFFER,ge,U.width,U.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,F)}else if(U.depthBuffer&&U.stencilBuffer){let ge=St(U);pt&&ne(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,i.DEPTH24_STENCIL8,U.width,U.height):ne(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,i.DEPTH24_STENCIL8,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,F)}else{let ge=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let ye=0;ye<ge.length;ye++){let de=ge[ye],qe=r.convert(de.format,de.colorSpace),Re=r.convert(de.type),re=L(de.internalFormat,qe,Re,de.colorSpace),ke=St(U);pt&&ne(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,re,U.width,U.height):ne(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,re,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,re,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(F,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(U.depthTexture).__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),vt(U.depthTexture,0);let ge=n.get(U.depthTexture).__webglTexture,ye=St(U);if(U.depthTexture.format===Uo)ne(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(U.depthTexture.format===Ba)ne(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Pe(F){let U=n.get(F),pt=F.isWebGLCubeRenderTarget===!0;if(F.depthTexture&&!U.__autoAllocateDepthBuffer){if(pt)throw new Error("target.depthTexture not supported in Cube render targets");je(U.__webglFramebuffer,F)}else if(pt){U.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[ge]),U.__webglDepthbuffer[ge]=i.createRenderbuffer(),Ve(U.__webglDepthbuffer[ge],F,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=i.createRenderbuffer(),Ve(U.__webglDepthbuffer,F,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(F,U,pt){let ge=n.get(F);U!==void 0&&Te(ge.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),pt!==void 0&&Pe(F)}function K(F){let U=F.texture,pt=n.get(F),ge=n.get(U);F.addEventListener("dispose",Q),F.isWebGLMultipleRenderTargets!==!0&&(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=U.version,a.memory.textures++);let ye=F.isWebGLCubeRenderTarget===!0,de=F.isWebGLMultipleRenderTargets===!0,qe=d(F)||o;if(ye){pt.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(o&&U.mipmaps&&U.mipmaps.length>0){pt.__webglFramebuffer[Re]=[];for(let re=0;re<U.mipmaps.length;re++)pt.__webglFramebuffer[Re][re]=i.createFramebuffer()}else pt.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(o&&U.mipmaps&&U.mipmaps.length>0){pt.__webglFramebuffer=[];for(let Re=0;Re<U.mipmaps.length;Re++)pt.__webglFramebuffer[Re]=i.createFramebuffer()}else pt.__webglFramebuffer=i.createFramebuffer();if(de)if(s.drawBuffers){let Re=F.texture;for(let re=0,ke=Re.length;re<ke;re++){let ln=n.get(Re[re]);ln.__webglTexture===void 0&&(ln.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&F.samples>0&&ne(F)===!1){let Re=de?U:[U];pt.__webglMultisampledFramebuffer=i.createFramebuffer(),pt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let re=0;re<Re.length;re++){let ke=Re[re];pt.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,pt.__webglColorRenderbuffer[re]);let ln=r.convert(ke.format,ke.colorSpace),fe=r.convert(ke.type),gn=L(ke.internalFormat,ln,fe,ke.colorSpace,F.isXRRenderTarget===!0),j=St(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,gn,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,pt.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(pt.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(pt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){e.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,U,qe);for(let Re=0;Re<6;Re++)if(o&&U.mipmaps&&U.mipmaps.length>0)for(let re=0;re<U.mipmaps.length;re++)Te(pt.__webglFramebuffer[Re][re],F,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,re);else Te(pt.__webglFramebuffer[Re],F,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);A(U,qe)&&M(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(de){let Re=F.texture;for(let re=0,ke=Re.length;re<ke;re++){let ln=Re[re],fe=n.get(ln);e.bindTexture(i.TEXTURE_2D,fe.__webglTexture),Pt(i.TEXTURE_2D,ln,qe),Te(pt.__webglFramebuffer,F,ln,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),A(ln,qe)&&M(i.TEXTURE_2D)}e.unbindTexture()}else{let Re=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(o?Re=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Re,ge.__webglTexture),Pt(Re,U,qe),o&&U.mipmaps&&U.mipmaps.length>0)for(let re=0;re<U.mipmaps.length;re++)Te(pt.__webglFramebuffer[re],F,U,i.COLOR_ATTACHMENT0,Re,re);else Te(pt.__webglFramebuffer,F,U,i.COLOR_ATTACHMENT0,Re,0);A(U,qe)&&M(Re),e.unbindTexture()}F.depthBuffer&&Pe(F)}function Ee(F){let U=d(F)||o,pt=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let ge=0,ye=pt.length;ge<ye;ge++){let de=pt[ge];if(A(de,U)){let qe=F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Re=n.get(de).__webglTexture;e.bindTexture(qe,Re),M(qe),e.unbindTexture()}}}function ee(F){if(o&&F.samples>0&&ne(F)===!1){let U=F.isWebGLMultipleRenderTargets?F.texture:[F.texture],pt=F.width,ge=F.height,ye=i.COLOR_BUFFER_BIT,de=[],qe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(F),re=F.isWebGLMultipleRenderTargets===!0;if(re)for(let ke=0;ke<U.length;ke++)e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ke=0;ke<U.length;ke++){de.push(i.COLOR_ATTACHMENT0+ke),F.depthBuffer&&de.push(qe);let ln=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(ln===!1&&(F.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),re&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ke]),ln===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[qe]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[qe])),re){let fe=n.get(U[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,pt,ge,0,0,pt,ge,ye,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ke=0;ke<U.length;ke++){e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ke]);let ln=n.get(U[ke]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,ln,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function St(F){return Math.min(s.maxSamples,F.samples)}function ne(F){let U=n.get(F);return o&&F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function ze(F){let U=a.render.frame;u.get(F)!==U&&(u.set(F,U),F.update())}function Le(F,U){let pt=F.colorSpace,ge=F.format,ye=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||F.format===$f||pt!==Dr&&pt!==Ws&&(Vn.getTransfer(pt)===si?o===!1?t.has("EXT_sRGB")===!0&&ge===tr?(F.format=$f,F.minFilter=xs,F.generateMipmaps=!1):U=fh.sRGBToLinear(U):(ge!==tr||ye!==so)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",pt)),U}this.allocateTextureUnit=J,this.resetTextureUnits=Bt,this.setTexture2D=vt,this.setTexture2DArray=Kt,this.setTexture3D=Ot,this.setTextureCube=Gt,this.rebindTextures=Ye,this.setupRenderTarget=K,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ne}function iS(i,t,e){let n=e.isWebGL2;function s(r,a=Ws){let o,c=Vn.getTransfer(a);if(r===so)return i.UNSIGNED_BYTE;if(r===_g)return i.UNSIGNED_SHORT_4_4_4_4;if(r===vg)return i.UNSIGNED_SHORT_5_5_5_1;if(r===By)return i.BYTE;if(r===zy)return i.SHORT;if(r===Nd)return i.UNSIGNED_SHORT;if(r===yg)return i.INT;if(r===to)return i.UNSIGNED_INT;if(r===eo)return i.FLOAT;if(r===Pl)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ky)return i.ALPHA;if(r===tr)return i.RGBA;if(r===Hy)return i.LUMINANCE;if(r===Vy)return i.LUMINANCE_ALPHA;if(r===Uo)return i.DEPTH_COMPONENT;if(r===Ba)return i.DEPTH_STENCIL;if(r===$f)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Gy)return i.RED;if(r===Mg)return i.RED_INTEGER;if(r===Wy)return i.RG;if(r===bg)return i.RG_INTEGER;if(r===Sg)return i.RGBA_INTEGER;if(r===cf||r===hf||r===uf||r===ff)if(c===si)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===cf)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===hf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ff)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===cf)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===hf)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uf)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ff)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===km||r===Hm||r===Vm||r===Gm)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===km)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Hm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Vm)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Gm)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Eg)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Wm||r===Xm)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Wm)return c===si?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Xm)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===qm||r===Ym||r===$m||r===Zm||r===Jm||r===jm||r===Km||r===Qm||r===t0||r===e0||r===n0||r===i0||r===s0||r===r0)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===qm)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ym)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===$m)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Zm)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Jm)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jm)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Km)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Qm)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===t0)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===e0)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===n0)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===i0)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===s0)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===r0)return c===si?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===df||r===o0||r===a0)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===df)return c===si?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===o0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===a0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Xy||r===l0||r===c0||r===h0)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===df)return o.COMPRESSED_RED_RGTC1_EXT;if(r===l0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===c0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===h0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Do?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var ld=class extends Gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},An=class extends _i{constructor(){super(),this.isGroup=!0,this.type="Group"}},sS={type:"move"},Tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),g=this._getHandJoint(h,v);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let u=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],x=u.position.distanceTo(p.position),m=.02,_=.005;h.inputState.pinching&&x>m+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&x<=m-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sS)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cd=class extends mr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,p=null,x=null,m=null,_=null,v=e.getContextAttributes(),d=null,g=null,A=[],M=[],L=new xe,P=null,T=new Gi;T.layers.enable(1),T.viewport=new Bn;let N=new Gi;N.layers.enable(2),N.viewport=new Bn;let Q=[T,N],C=new ld;C.layers.enable(1),C.layers.enable(2);let E=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Pt){let oe=A[Pt];return oe===void 0&&(oe=new Tl,A[Pt]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Pt){let oe=A[Pt];return oe===void 0&&(oe=new Tl,A[Pt]=oe),oe.getGripSpace()},this.getHand=function(Pt){let oe=A[Pt];return oe===void 0&&(oe=new Tl,A[Pt]=oe),oe.getHandSpace()};function ct(Pt){let oe=M.indexOf(Pt.inputSource);if(oe===-1)return;let ue=A[oe];ue!==void 0&&(ue.update(Pt.inputSource,Pt.frame,h||a),ue.dispatchEvent({type:Pt.type,data:Pt.inputSource}))}function Bt(){s.removeEventListener("select",ct),s.removeEventListener("selectstart",ct),s.removeEventListener("selectend",ct),s.removeEventListener("squeeze",ct),s.removeEventListener("squeezestart",ct),s.removeEventListener("squeezeend",ct),s.removeEventListener("end",Bt),s.removeEventListener("inputsourceschange",J);for(let Pt=0;Pt<A.length;Pt++){let oe=M[Pt];oe!==null&&(M[Pt]=null,A[Pt].disconnect(oe))}E=null,it=null,t.setRenderTarget(d),m=null,x=null,p=null,s=null,g=null,be.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Pt){r=Pt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Pt){o=Pt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Pt){h=Pt},this.getBaseLayer=function(){return x!==null?x:m},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Pt){if(s=Pt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",ct),s.addEventListener("selectstart",ct),s.addEventListener("selectend",ct),s.addEventListener("squeeze",ct),s.addEventListener("squeezestart",ct),s.addEventListener("squeezeend",ct),s.addEventListener("end",Bt),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let oe={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,oe),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new Ur(m.framebufferWidth,m.framebufferHeight,{format:tr,type:so,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,ue=null,Se=null;v.depth&&(Se=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,oe=v.stencil?Ba:Uo,ue=v.stencil?Do:to);let Te={colorFormat:e.RGBA8,depthFormat:Se,scaleFactor:r};p=new XRWebGLBinding(s,e),x=p.createProjectionLayer(Te),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),g=new Ur(x.textureWidth,x.textureHeight,{format:tr,type:so,depthTexture:new bh(x.textureWidth,x.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let Ve=t.properties.get(g);Ve.__ignoreDepthValues=x.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function J(Pt){for(let oe=0;oe<Pt.removed.length;oe++){let ue=Pt.removed[oe],Se=M.indexOf(ue);Se>=0&&(M[Se]=null,A[Se].disconnect(ue))}for(let oe=0;oe<Pt.added.length;oe++){let ue=Pt.added[oe],Se=M.indexOf(ue);if(Se===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=M.length){M.push(ue),Se=Ve;break}else if(M[Ve]===null){M[Ve]=ue,Se=Ve;break}if(Se===-1)break}let Te=A[Se];Te&&Te.connect(ue)}}let ht=new V,vt=new V;function Kt(Pt,oe,ue){ht.setFromMatrixPosition(oe.matrixWorld),vt.setFromMatrixPosition(ue.matrixWorld);let Se=ht.distanceTo(vt),Te=oe.projectionMatrix.elements,Ve=ue.projectionMatrix.elements,je=Te[14]/(Te[10]-1),Pe=Te[14]/(Te[10]+1),Ye=(Te[9]+1)/Te[5],K=(Te[9]-1)/Te[5],Ee=(Te[8]-1)/Te[0],ee=(Ve[8]+1)/Ve[0],St=je*Ee,ne=je*ee,ze=Se/(-Ee+ee),Le=ze*-Ee;oe.matrixWorld.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.translateX(Le),Pt.translateZ(ze),Pt.matrixWorld.compose(Pt.position,Pt.quaternion,Pt.scale),Pt.matrixWorldInverse.copy(Pt.matrixWorld).invert();let F=je+ze,U=Pe+ze,pt=St-Le,ge=ne+(Se-Le),ye=Ye*Pe/U*F,de=K*Pe/U*F;Pt.projectionMatrix.makePerspective(pt,ge,ye,de,F,U),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert()}function Ot(Pt,oe){oe===null?Pt.matrixWorld.copy(Pt.matrix):Pt.matrixWorld.multiplyMatrices(oe.matrixWorld,Pt.matrix),Pt.matrixWorldInverse.copy(Pt.matrixWorld).invert()}this.updateCamera=function(Pt){if(s===null)return;C.near=N.near=T.near=Pt.near,C.far=N.far=T.far=Pt.far,(E!==C.near||it!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),E=C.near,it=C.far);let oe=Pt.parent,ue=C.cameras;Ot(C,oe);for(let Se=0;Se<ue.length;Se++)Ot(ue[Se],oe);ue.length===2?Kt(C,T,N):C.projectionMatrix.copy(T.projectionMatrix),Gt(Pt,C,oe)};function Gt(Pt,oe,ue){ue===null?Pt.matrix.copy(oe.matrixWorld):(Pt.matrix.copy(ue.matrixWorld),Pt.matrix.invert(),Pt.matrix.multiply(oe.matrixWorld)),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.updateMatrixWorld(!0),Pt.projectionMatrix.copy(oe.projectionMatrix),Pt.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Pt.isPerspectiveCamera&&(Pt.fov=Ll*2*Math.atan(1/Pt.projectionMatrix.elements[5]),Pt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&m===null))return c},this.setFoveation=function(Pt){c=Pt,x!==null&&(x.fixedFoveation=Pt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Pt)};let zt=null;function jt(Pt,oe){if(u=oe.getViewerPose(h||a),_=oe,u!==null){let ue=u.views;m!==null&&(t.setRenderTargetFramebuffer(g,m.framebuffer),t.setRenderTarget(g));let Se=!1;ue.length!==C.cameras.length&&(C.cameras.length=0,Se=!0);for(let Te=0;Te<ue.length;Te++){let Ve=ue[Te],je=null;if(m!==null)je=m.getViewport(Ve);else{let Ye=p.getViewSubImage(x,Ve);je=Ye.viewport,Te===0&&(t.setRenderTargetTextures(g,Ye.colorTexture,x.ignoreDepthValues?void 0:Ye.depthStencilTexture),t.setRenderTarget(g))}let Pe=Q[Te];Pe===void 0&&(Pe=new Gi,Pe.layers.enable(Te),Pe.viewport=new Bn,Q[Te]=Pe),Pe.matrix.fromArray(Ve.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Ve.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(je.x,je.y,je.width,je.height),Te===0&&(C.matrix.copy(Pe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Se===!0&&C.cameras.push(Pe)}}for(let ue=0;ue<A.length;ue++){let Se=M[ue],Te=A[ue];Se!==null&&Te!==void 0&&Te.update(Se,oe,h||a)}zt&&zt(Pt,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),_=null}let be=new Pg;be.setAnimationLoop(jt),this.setAnimationLoop=function(Pt){zt=Pt},this.dispose=function(){}}};function rS(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Cg(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,A,M,L){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(d,g):g.isMeshToonMaterial?(r(d,g),p(d,g)):g.isMeshPhongMaterial?(r(d,g),u(d,g)):g.isMeshStandardMaterial?(r(d,g),x(d,g),g.isMeshPhysicalMaterial&&m(d,g,L)):g.isMeshMatcapMaterial?(r(d,g),_(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),v(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?c(d,g,A,M):g.isSpriteMaterial?h(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===ys&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===ys&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let A=t.get(g).envMap;if(A&&(d.envMap.value=A,d.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap){d.lightMap.value=g.lightMap;let M=i._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=g.lightMapIntensity*M,e(g.lightMap,d.lightMapTransform)}g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function c(d,g,A,M){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*A,d.scale.value=M*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function u(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function p(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function x(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),t.get(g).envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,A){d.ior.value=g.ior,g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ys&&d.clearcoatNormalScale.value.negate())),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=A.texture,d.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,g){g.matcap&&(d.matcap.value=g.matcap)}function v(d,g){let A=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(A.matrixWorld),d.nearDistance.value=A.shadow.camera.near,d.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oS(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(A,M){let L=M.program;n.uniformBlockBinding(A,L)}function h(A,M){let L=s[A.id];L===void 0&&(_(A),L=u(A),s[A.id]=L,A.addEventListener("dispose",d));let P=M.program;n.updateUBOMapping(A,P);let T=t.render.frame;r[A.id]!==T&&(x(A),r[A.id]=T)}function u(A){let M=p();A.__bindingPointIndex=M;let L=i.createBuffer(),P=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,L),L}function p(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(A){let M=s[A.id],L=A.uniforms,P=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,N=L.length;T<N;T++){let Q=Array.isArray(L[T])?L[T]:[L[T]];for(let C=0,E=Q.length;C<E;C++){let it=Q[C];if(m(it,T,C,P)===!0){let ct=it.__offset,Bt=Array.isArray(it.value)?it.value:[it.value],J=0;for(let ht=0;ht<Bt.length;ht++){let vt=Bt[ht],Kt=v(vt);typeof vt=="number"||typeof vt=="boolean"?(it.__data[0]=vt,i.bufferSubData(i.UNIFORM_BUFFER,ct+J,it.__data)):vt.isMatrix3?(it.__data[0]=vt.elements[0],it.__data[1]=vt.elements[1],it.__data[2]=vt.elements[2],it.__data[3]=0,it.__data[4]=vt.elements[3],it.__data[5]=vt.elements[4],it.__data[6]=vt.elements[5],it.__data[7]=0,it.__data[8]=vt.elements[6],it.__data[9]=vt.elements[7],it.__data[10]=vt.elements[8],it.__data[11]=0):(vt.toArray(it.__data,J),J+=Kt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,ct,it.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,M,L,P){let T=A.value,N=M+"_"+L;if(P[N]===void 0)return typeof T=="number"||typeof T=="boolean"?P[N]=T:P[N]=T.clone(),!0;{let Q=P[N];if(typeof T=="number"||typeof T=="boolean"){if(Q!==T)return P[N]=T,!0}else if(Q.equals(T)===!1)return Q.copy(T),!0}return!1}function _(A){let M=A.uniforms,L=0,P=16;for(let N=0,Q=M.length;N<Q;N++){let C=Array.isArray(M[N])?M[N]:[M[N]];for(let E=0,it=C.length;E<it;E++){let ct=C[E],Bt=Array.isArray(ct.value)?ct.value:[ct.value];for(let J=0,ht=Bt.length;J<ht;J++){let vt=Bt[J],Kt=v(vt),Ot=L%P;Ot!==0&&P-Ot<Kt.boundary&&(L+=P-Ot),ct.__data=new Float32Array(Kt.storage/Float32Array.BYTES_PER_ELEMENT),ct.__offset=L,L+=Kt.storage}}}let T=L%P;return T>0&&(L+=P-T),A.__size=L,A.__cache={},this}function v(A){let M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function d(A){let M=A.target;M.removeEventListener("dispose",d);let L=a.indexOf(M.__bindingPointIndex);a.splice(L,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:c,update:h,dispose:g}}var Ul=class{constructor(t={}){let{canvas:e=g_(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let x;n!==null?x=n.getContextAttributes().alpha:x=a;let m=new Uint32Array(4),_=new Int32Array(4),v=null,d=null,g=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fn,this._useLegacyLights=!1,this.toneMapping=io,this.toneMappingExposure=1;let M=this,L=!1,P=0,T=0,N=null,Q=-1,C=null,E=new Bn,it=new Bn,ct=null,Bt=new un(0),J=0,ht=e.width,vt=e.height,Kt=1,Ot=null,Gt=null,zt=new Bn(0,0,ht,vt),jt=new Bn(0,0,ht,vt),be=!1,Pt=new Dl,oe=!1,ue=!1,Se=null,Te=new Un,Ve=new xe,je=new V,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ye(){return N===null?Kt:1}let K=n;function Ee(H,gt){for(let Ut=0;Ut<H.length;Ut++){let Ht=H[Ut],Lt=e.getContext(Ht,gt);if(Lt!==null)return Lt}return null}try{let H={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),K===null){let gt=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&gt.shift(),K=Ee(gt,H),K===null)throw Ee(gt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&K instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),K.getShaderPrecisionFormat===void 0&&(K.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let ee,St,ne,ze,Le,F,U,pt,ge,ye,de,qe,Re,re,ke,ln,fe,gn,j,kt,Me,nt,mt,Jt;function pe(){ee=new wb(K),St=new _b(K,ee,t),ee.init(St),nt=new iS(K,ee,St),ne=new eS(K,ee,St),ze=new Rb(K),Le=new G2,F=new nS(K,ee,ne,Le,St,nt,ze),U=new Mb(M),pt=new Eb(M),ge=new O_(K,St),mt=new xb(K,ee,ge,St),ye=new Tb(K,ge,ze,mt),de=new Ib(K,ye,ge,ze),j=new Lb(K,St,F),ln=new vb(Le),qe=new V2(M,U,pt,ee,St,mt,ln),Re=new rS(M,Le),re=new X2,ke=new j2(ee,St),gn=new gb(M,U,pt,ne,de,x,c),fe=new tS(M,de,St),Jt=new oS(K,ze,St,ne),kt=new yb(K,ee,ze,St),Me=new Ab(K,ee,ze,St),ze.programs=qe.programs,M.capabilities=St,M.extensions=ee,M.properties=Le,M.renderLists=re,M.shadowMap=fe,M.state=ne,M.info=ze}pe();let Zt=new cd(M,K);this.xr=Zt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let H=ee.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=ee.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return Kt},this.setPixelRatio=function(H){H!==void 0&&(Kt=H,this.setSize(ht,vt,!1))},this.getSize=function(H){return H.set(ht,vt)},this.setSize=function(H,gt,Ut=!0){if(Zt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ht=H,vt=gt,e.width=Math.floor(H*Kt),e.height=Math.floor(gt*Kt),Ut===!0&&(e.style.width=H+"px",e.style.height=gt+"px"),this.setViewport(0,0,H,gt)},this.getDrawingBufferSize=function(H){return H.set(ht*Kt,vt*Kt).floor()},this.setDrawingBufferSize=function(H,gt,Ut){ht=H,vt=gt,Kt=Ut,e.width=Math.floor(H*Ut),e.height=Math.floor(gt*Ut),this.setViewport(0,0,H,gt)},this.getCurrentViewport=function(H){return H.copy(E)},this.getViewport=function(H){return H.copy(zt)},this.setViewport=function(H,gt,Ut,Ht){H.isVector4?zt.set(H.x,H.y,H.z,H.w):zt.set(H,gt,Ut,Ht),ne.viewport(E.copy(zt).multiplyScalar(Kt).floor())},this.getScissor=function(H){return H.copy(jt)},this.setScissor=function(H,gt,Ut,Ht){H.isVector4?jt.set(H.x,H.y,H.z,H.w):jt.set(H,gt,Ut,Ht),ne.scissor(it.copy(jt).multiplyScalar(Kt).floor())},this.getScissorTest=function(){return be},this.setScissorTest=function(H){ne.setScissorTest(be=H)},this.setOpaqueSort=function(H){Ot=H},this.setTransparentSort=function(H){Gt=H},this.getClearColor=function(H){return H.copy(gn.getClearColor())},this.setClearColor=function(){gn.setClearColor.apply(gn,arguments)},this.getClearAlpha=function(){return gn.getClearAlpha()},this.setClearAlpha=function(){gn.setClearAlpha.apply(gn,arguments)},this.clear=function(H=!0,gt=!0,Ut=!0){let Ht=0;if(H){let Lt=!1;if(N!==null){let Ue=N.texture.format;Lt=Ue===Sg||Ue===bg||Ue===Mg}if(Lt){let Ue=N.texture.type,We=Ue===so||Ue===to||Ue===Nd||Ue===Do||Ue===_g||Ue===vg,rn=gn.getClearColor(),on=gn.getClearAlpha(),fn=rn.r,hn=rn.g,an=rn.b;We?(m[0]=fn,m[1]=hn,m[2]=an,m[3]=on,K.clearBufferuiv(K.COLOR,0,m)):(_[0]=fn,_[1]=hn,_[2]=an,_[3]=on,K.clearBufferiv(K.COLOR,0,_))}else Ht|=K.COLOR_BUFFER_BIT}gt&&(Ht|=K.DEPTH_BUFFER_BIT),Ut&&(Ht|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(Ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),re.dispose(),ke.dispose(),Le.dispose(),U.dispose(),pt.dispose(),de.dispose(),mt.dispose(),Jt.dispose(),qe.dispose(),Zt.dispose(),Zt.removeEventListener("sessionstart",He),Zt.removeEventListener("sessionend",Fe),Se&&(Se.dispose(),Se=null),sn.stop()};function ut(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function G(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let H=ze.autoReset,gt=fe.enabled,Ut=fe.autoUpdate,Ht=fe.needsUpdate,Lt=fe.type;pe(),ze.autoReset=H,fe.enabled=gt,fe.autoUpdate=Ut,fe.needsUpdate=Ht,fe.type=Lt}function Tt(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function $t(H){let gt=H.target;gt.removeEventListener("dispose",$t),ie(gt)}function ie(H){ce(H),Le.remove(H)}function ce(H){let gt=Le.get(H).programs;gt!==void 0&&(gt.forEach(function(Ut){qe.releaseProgram(Ut)}),H.isShaderMaterial&&qe.releaseShaderCache(H))}this.renderBufferDirect=function(H,gt,Ut,Ht,Lt,Ue){gt===null&&(gt=Pe);let We=Lt.isMesh&&Lt.matrixWorld.determinant()<0,rn=Nn(H,gt,Ut,Ht,Lt);ne.setMaterial(Ht,We);let on=Ut.index,fn=1;if(Ht.wireframe===!0){if(on=ye.getWireframeAttribute(Ut),on===void 0)return;fn=2}let hn=Ut.drawRange,an=Ut.attributes.position,kn=hn.start*fn,Si=(hn.start+hn.count)*fn;Ue!==null&&(kn=Math.max(kn,Ue.start*fn),Si=Math.min(Si,(Ue.start+Ue.count)*fn)),on!==null?(kn=Math.max(kn,0),Si=Math.min(Si,on.count)):an!=null&&(kn=Math.max(kn,0),Si=Math.min(Si,an.count));let oi=Si-kn;if(oi<0||oi===1/0)return;mt.setup(Lt,Ht,rn,Ut,on);let fs,ni=kt;if(on!==null&&(fs=ge.get(on),ni=Me,ni.setIndex(fs)),Lt.isMesh)Ht.wireframe===!0?(ne.setLineWidth(Ht.wireframeLinewidth*Ye()),ni.setMode(K.LINES)):ni.setMode(K.TRIANGLES);else if(Lt.isLine){let yn=Ht.linewidth;yn===void 0&&(yn=1),ne.setLineWidth(yn*Ye()),Lt.isLineSegments?ni.setMode(K.LINES):Lt.isLineLoop?ni.setMode(K.LINE_LOOP):ni.setMode(K.LINE_STRIP)}else Lt.isPoints?ni.setMode(K.POINTS):Lt.isSprite&&ni.setMode(K.TRIANGLES);if(Lt.isBatchedMesh)ni.renderMultiDraw(Lt._multiDrawStarts,Lt._multiDrawCounts,Lt._multiDrawCount);else if(Lt.isInstancedMesh)ni.renderInstances(kn,oi,Lt.count);else if(Ut.isInstancedBufferGeometry){let yn=Ut._maxInstanceCount!==void 0?Ut._maxInstanceCount:1/0,or=Math.min(Ut.instanceCount,yn);ni.renderInstances(kn,oi,or)}else ni.render(kn,oi)};function De(H,gt,Ut){H.transparent===!0&&H.side===pn&&H.forceSinglePass===!1?(H.side=ys,H.needsUpdate=!0,di(H,gt,Ut),H.side=ro,H.needsUpdate=!0,di(H,gt,Ut),H.side=pn):di(H,gt,Ut)}this.compile=function(H,gt,Ut=null){Ut===null&&(Ut=H),d=ke.get(Ut),d.init(),A.push(d),Ut.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(gt.layers)&&(d.pushLight(Lt),Lt.castShadow&&d.pushShadow(Lt))}),H!==Ut&&H.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(gt.layers)&&(d.pushLight(Lt),Lt.castShadow&&d.pushShadow(Lt))}),d.setupLights(M._useLegacyLights);let Ht=new Set;return H.traverse(function(Lt){let Ue=Lt.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let rn=Ue[We];De(rn,Ut,Lt),Ht.add(rn)}else De(Ue,Ut,Lt),Ht.add(Ue)}),A.pop(),d=null,Ht},this.compileAsync=function(H,gt,Ut=null){let Ht=this.compile(H,gt,Ut);return new Promise(Lt=>{function Ue(){if(Ht.forEach(function(We){Le.get(We).currentProgram.isReady()&&Ht.delete(We)}),Ht.size===0){Lt(H);return}setTimeout(Ue,10)}ee.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let te=null;function Ie(H){te&&te(H)}function He(){sn.stop()}function Fe(){sn.start()}let sn=new Pg;sn.setAnimationLoop(Ie),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(H){te=H,Zt.setAnimationLoop(H),H===null?sn.stop():sn.start()},Zt.addEventListener("sessionstart",He),Zt.addEventListener("sessionend",Fe),this.render=function(H,gt){if(gt!==void 0&&gt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),gt.parent===null&&gt.matrixWorldAutoUpdate===!0&&gt.updateMatrixWorld(),Zt.enabled===!0&&Zt.isPresenting===!0&&(Zt.cameraAutoUpdate===!0&&Zt.updateCamera(gt),gt=Zt.getCamera()),H.isScene===!0&&H.onBeforeRender(M,H,gt,N),d=ke.get(H,A.length),d.init(),A.push(d),Te.multiplyMatrices(gt.projectionMatrix,gt.matrixWorldInverse),Pt.setFromProjectionMatrix(Te),ue=this.localClippingEnabled,oe=ln.init(this.clippingPlanes,ue),v=re.get(H,g.length),v.init(),g.push(v),mn(H,gt,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(Ot,Gt),this.info.render.frame++,oe===!0&&ln.beginShadows();let Ut=d.state.shadowsArray;if(fe.render(Ut,H,gt),oe===!0&&ln.endShadows(),this.info.autoReset===!0&&this.info.reset(),gn.render(v,H),d.setupLights(M._useLegacyLights),gt.isArrayCamera){let Ht=gt.cameras;for(let Lt=0,Ue=Ht.length;Lt<Ue;Lt++){let We=Ht[Lt];dn(v,H,We,We.viewport)}}else dn(v,H,gt);N!==null&&(F.updateMultisampleRenderTarget(N),F.updateRenderTargetMipmap(N)),H.isScene===!0&&H.onAfterRender(M,H,gt),mt.resetDefaultState(),Q=-1,C=null,A.pop(),A.length>0?d=A[A.length-1]:d=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function mn(H,gt,Ut,Ht){if(H.visible===!1)return;if(H.layers.test(gt.layers)){if(H.isGroup)Ut=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(gt);else if(H.isLight)d.pushLight(H),H.castShadow&&d.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||Pt.intersectsSprite(H)){Ht&&je.setFromMatrixPosition(H.matrixWorld).applyMatrix4(Te);let We=de.update(H),rn=H.material;rn.visible&&v.push(H,We,rn,Ut,je.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||Pt.intersectsObject(H))){let We=de.update(H),rn=H.material;if(Ht&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),je.copy(H.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),je.copy(We.boundingSphere.center)),je.applyMatrix4(H.matrixWorld).applyMatrix4(Te)),Array.isArray(rn)){let on=We.groups;for(let fn=0,hn=on.length;fn<hn;fn++){let an=on[fn],kn=rn[an.materialIndex];kn&&kn.visible&&v.push(H,We,kn,Ut,je.z,an)}}else rn.visible&&v.push(H,We,rn,Ut,je.z,null)}}let Ue=H.children;for(let We=0,rn=Ue.length;We<rn;We++)mn(Ue[We],gt,Ut,Ht)}function dn(H,gt,Ut,Ht){let Lt=H.opaque,Ue=H.transmissive,We=H.transparent;d.setupLightsView(Ut),oe===!0&&ln.setGlobalState(M.clippingPlanes,Ut),Ue.length>0&&Pn(Lt,Ue,gt,Ut),Ht&&ne.viewport(E.copy(Ht)),Lt.length>0&&Tn(Lt,gt,Ut),Ue.length>0&&Tn(Ue,gt,Ut),We.length>0&&Tn(We,gt,Ut),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function Pn(H,gt,Ut,Ht){if((Ut.isScene===!0?Ut.overrideMaterial:null)!==null)return;let Ue=St.isWebGL2;Se===null&&(Se=new Ur(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")?Pl:so,minFilter:Cl,samples:Ue?4:0})),M.getDrawingBufferSize(Ve),Ue?Se.setSize(Ve.x,Ve.y):Se.setSize(hh(Ve.x),hh(Ve.y));let We=M.getRenderTarget();M.setRenderTarget(Se),M.getClearColor(Bt),J=M.getClearAlpha(),J<1&&M.setClearColor(16777215,.5),M.clear();let rn=M.toneMapping;M.toneMapping=io,Tn(H,Ut,Ht),F.updateMultisampleRenderTarget(Se),F.updateRenderTargetMipmap(Se);let on=!1;for(let fn=0,hn=gt.length;fn<hn;fn++){let an=gt[fn],kn=an.object,Si=an.geometry,oi=an.material,fs=an.group;if(oi.side===pn&&kn.layers.test(Ht.layers)){let ni=oi.side;oi.side=ys,oi.needsUpdate=!0,Gn(kn,Ut,Ht,Si,oi,fs),oi.side=ni,oi.needsUpdate=!0,on=!0}}on===!0&&(F.updateMultisampleRenderTarget(Se),F.updateRenderTargetMipmap(Se)),M.setRenderTarget(We),M.setClearColor(Bt,J),M.toneMapping=rn}function Tn(H,gt,Ut){let Ht=gt.isScene===!0?gt.overrideMaterial:null;for(let Lt=0,Ue=H.length;Lt<Ue;Lt++){let We=H[Lt],rn=We.object,on=We.geometry,fn=Ht===null?We.material:Ht,hn=We.group;rn.layers.test(Ut.layers)&&Gn(rn,gt,Ut,on,fn,hn)}}function Gn(H,gt,Ut,Ht,Lt,Ue){H.onBeforeRender(M,gt,Ut,Ht,Lt,Ue),H.modelViewMatrix.multiplyMatrices(Ut.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),Lt.onBeforeRender(M,gt,Ut,Ht,H,Ue),Lt.transparent===!0&&Lt.side===pn&&Lt.forceSinglePass===!1?(Lt.side=ys,Lt.needsUpdate=!0,M.renderBufferDirect(Ut,gt,Ht,Lt,H,Ue),Lt.side=ro,Lt.needsUpdate=!0,M.renderBufferDirect(Ut,gt,Ht,Lt,H,Ue),Lt.side=pn):M.renderBufferDirect(Ut,gt,Ht,Lt,H,Ue),H.onAfterRender(M,gt,Ut,Ht,Lt,Ue)}function di(H,gt,Ut){gt.isScene!==!0&&(gt=Pe);let Ht=Le.get(H),Lt=d.state.lights,Ue=d.state.shadowsArray,We=Lt.state.version,rn=qe.getParameters(H,Lt.state,Ue,gt,Ut),on=qe.getProgramCacheKey(rn),fn=Ht.programs;Ht.environment=H.isMeshStandardMaterial?gt.environment:null,Ht.fog=gt.fog,Ht.envMap=(H.isMeshStandardMaterial?pt:U).get(H.envMap||Ht.environment),fn===void 0&&(H.addEventListener("dispose",$t),fn=new Map,Ht.programs=fn);let hn=fn.get(on);if(hn!==void 0){if(Ht.currentProgram===hn&&Ht.lightsStateVersion===We)return ss(H,rn),hn}else rn.uniforms=qe.getUniforms(H),H.onBuild(Ut,rn,M),H.onBeforeCompile(rn,M),hn=qe.acquireProgram(rn,on),fn.set(on,hn),Ht.uniforms=rn.uniforms;let an=Ht.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(an.clippingPlanes=ln.uniform),ss(H,rn),Ht.needsLights=Zi(H),Ht.lightsStateVersion=We,Ht.needsLights&&(an.ambientLightColor.value=Lt.state.ambient,an.lightProbe.value=Lt.state.probe,an.directionalLights.value=Lt.state.directional,an.directionalLightShadows.value=Lt.state.directionalShadow,an.spotLights.value=Lt.state.spot,an.spotLightShadows.value=Lt.state.spotShadow,an.rectAreaLights.value=Lt.state.rectArea,an.ltc_1.value=Lt.state.rectAreaLTC1,an.ltc_2.value=Lt.state.rectAreaLTC2,an.pointLights.value=Lt.state.point,an.pointLightShadows.value=Lt.state.pointShadow,an.hemisphereLights.value=Lt.state.hemi,an.directionalShadowMap.value=Lt.state.directionalShadowMap,an.directionalShadowMatrix.value=Lt.state.directionalShadowMatrix,an.spotShadowMap.value=Lt.state.spotShadowMap,an.spotLightMatrix.value=Lt.state.spotLightMatrix,an.spotLightMap.value=Lt.state.spotLightMap,an.pointShadowMap.value=Lt.state.pointShadowMap,an.pointShadowMatrix.value=Lt.state.pointShadowMatrix),Ht.currentProgram=hn,Ht.uniformsList=null,hn}function is(H){if(H.uniformsList===null){let gt=H.currentProgram.getUniforms();H.uniformsList=Na.seqWithValue(gt.seq,H.uniforms)}return H.uniformsList}function ss(H,gt){let Ut=Le.get(H);Ut.outputColorSpace=gt.outputColorSpace,Ut.batching=gt.batching,Ut.instancing=gt.instancing,Ut.instancingColor=gt.instancingColor,Ut.skinning=gt.skinning,Ut.morphTargets=gt.morphTargets,Ut.morphNormals=gt.morphNormals,Ut.morphColors=gt.morphColors,Ut.morphTargetsCount=gt.morphTargetsCount,Ut.numClippingPlanes=gt.numClippingPlanes,Ut.numIntersection=gt.numClipIntersection,Ut.vertexAlphas=gt.vertexAlphas,Ut.vertexTangents=gt.vertexTangents,Ut.toneMapping=gt.toneMapping}function Nn(H,gt,Ut,Ht,Lt){gt.isScene!==!0&&(gt=Pe),F.resetTextureUnits();let Ue=gt.fog,We=Ht.isMeshStandardMaterial?gt.environment:null,rn=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Dr,on=(Ht.isMeshStandardMaterial?pt:U).get(Ht.envMap||We),fn=Ht.vertexColors===!0&&!!Ut.attributes.color&&Ut.attributes.color.itemSize===4,hn=!!Ut.attributes.tangent&&(!!Ht.normalMap||Ht.anisotropy>0),an=!!Ut.morphAttributes.position,kn=!!Ut.morphAttributes.normal,Si=!!Ut.morphAttributes.color,oi=io;Ht.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(oi=M.toneMapping);let fs=Ut.morphAttributes.position||Ut.morphAttributes.normal||Ut.morphAttributes.color,ni=fs!==void 0?fs.length:0,yn=Le.get(Ht),or=d.state.lights;if(oe===!0&&(ue===!0||H!==C)){let pi=H===C&&Ht.id===Q;ln.setState(Ht,H,pi)}let Wn=!1;Ht.version===yn.__version?(yn.needsLights&&yn.lightsStateVersion!==or.state.version||yn.outputColorSpace!==rn||Lt.isBatchedMesh&&yn.batching===!1||!Lt.isBatchedMesh&&yn.batching===!0||Lt.isInstancedMesh&&yn.instancing===!1||!Lt.isInstancedMesh&&yn.instancing===!0||Lt.isSkinnedMesh&&yn.skinning===!1||!Lt.isSkinnedMesh&&yn.skinning===!0||Lt.isInstancedMesh&&yn.instancingColor===!0&&Lt.instanceColor===null||Lt.isInstancedMesh&&yn.instancingColor===!1&&Lt.instanceColor!==null||yn.envMap!==on||Ht.fog===!0&&yn.fog!==Ue||yn.numClippingPlanes!==void 0&&(yn.numClippingPlanes!==ln.numPlanes||yn.numIntersection!==ln.numIntersection)||yn.vertexAlphas!==fn||yn.vertexTangents!==hn||yn.morphTargets!==an||yn.morphNormals!==kn||yn.morphColors!==Si||yn.toneMapping!==oi||St.isWebGL2===!0&&yn.morphTargetsCount!==ni)&&(Wn=!0):(Wn=!0,yn.__version=Ht.version);let ds=yn.currentProgram;Wn===!0&&(ds=di(Ht,gt,Lt));let Zo=!1,qs=!1,$a=!1,Ui=ds.getUniforms(),ar=yn.uniforms;if(ne.useProgram(ds.program)&&(Zo=!0,qs=!0,$a=!0),Ht.id!==Q&&(Q=Ht.id,qs=!0),Zo||C!==H){Ui.setValue(K,"projectionMatrix",H.projectionMatrix),Ui.setValue(K,"viewMatrix",H.matrixWorldInverse);let pi=Ui.map.cameraPosition;pi!==void 0&&pi.setValue(K,je.setFromMatrixPosition(H.matrixWorld)),St.logarithmicDepthBuffer&&Ui.setValue(K,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(Ht.isMeshPhongMaterial||Ht.isMeshToonMaterial||Ht.isMeshLambertMaterial||Ht.isMeshBasicMaterial||Ht.isMeshStandardMaterial||Ht.isShaderMaterial)&&Ui.setValue(K,"isOrthographic",H.isOrthographicCamera===!0),C!==H&&(C=H,qs=!0,$a=!0)}if(Lt.isSkinnedMesh){Ui.setOptional(K,Lt,"bindMatrix"),Ui.setOptional(K,Lt,"bindMatrixInverse");let pi=Lt.skeleton;pi&&(St.floatVertexTextures?(pi.boneTexture===null&&pi.computeBoneTexture(),Ui.setValue(K,"boneTexture",pi.boneTexture,F)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Lt.isBatchedMesh&&(Ui.setOptional(K,Lt,"batchingTexture"),Ui.setValue(K,"batchingTexture",Lt._matricesTexture,F));let ps=Ut.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0&&St.isWebGL2===!0)&&j.update(Lt,Ut,ds),(qs||yn.receiveShadow!==Lt.receiveShadow)&&(yn.receiveShadow=Lt.receiveShadow,Ui.setValue(K,"receiveShadow",Lt.receiveShadow)),Ht.isMeshGouraudMaterial&&Ht.envMap!==null&&(ar.envMap.value=on,ar.flipEnvMap.value=on.isCubeTexture&&on.isRenderTargetTexture===!1?-1:1),qs&&(Ui.setValue(K,"toneMappingExposure",M.toneMappingExposure),yn.needsLights&&En(ar,$a),Ue&&Ht.fog===!0&&Re.refreshFogUniforms(ar,Ue),Re.refreshMaterialUniforms(ar,Ht,Kt,vt,Se),Na.upload(K,is(yn),ar,F)),Ht.isShaderMaterial&&Ht.uniformsNeedUpdate===!0&&(Na.upload(K,is(yn),ar,F),Ht.uniformsNeedUpdate=!1),Ht.isSpriteMaterial&&Ui.setValue(K,"center",Lt.center),Ui.setValue(K,"modelViewMatrix",Lt.modelViewMatrix),Ui.setValue(K,"normalMatrix",Lt.normalMatrix),Ui.setValue(K,"modelMatrix",Lt.matrixWorld),Ht.isShaderMaterial||Ht.isRawShaderMaterial){let pi=Ht.uniformsGroups;for(let br=0,_n=pi.length;br<_n;br++)if(St.isWebGL2){let Ls=pi[br];Jt.update(Ls,ds),Jt.bind(Ls,ds)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ds}function En(H,gt){H.ambientLightColor.needsUpdate=gt,H.lightProbe.needsUpdate=gt,H.directionalLights.needsUpdate=gt,H.directionalLightShadows.needsUpdate=gt,H.pointLights.needsUpdate=gt,H.pointLightShadows.needsUpdate=gt,H.spotLights.needsUpdate=gt,H.spotLightShadows.needsUpdate=gt,H.rectAreaLights.needsUpdate=gt,H.hemisphereLights.needsUpdate=gt}function Zi(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(H,gt,Ut){Le.get(H.texture).__webglTexture=gt,Le.get(H.depthTexture).__webglTexture=Ut;let Ht=Le.get(H);Ht.__hasExternalTextures=!0,Ht.__hasExternalTextures&&(Ht.__autoAllocateDepthBuffer=Ut===void 0,Ht.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Ht.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(H,gt){let Ut=Le.get(H);Ut.__webglFramebuffer=gt,Ut.__useDefaultFramebuffer=gt===void 0},this.setRenderTarget=function(H,gt=0,Ut=0){N=H,P=gt,T=Ut;let Ht=!0,Lt=null,Ue=!1,We=!1;if(H){let on=Le.get(H);on.__useDefaultFramebuffer!==void 0?(ne.bindFramebuffer(K.FRAMEBUFFER,null),Ht=!1):on.__webglFramebuffer===void 0?F.setupRenderTarget(H):on.__hasExternalTextures&&F.rebindTextures(H,Le.get(H.texture).__webglTexture,Le.get(H.depthTexture).__webglTexture);let fn=H.texture;(fn.isData3DTexture||fn.isDataArrayTexture||fn.isCompressedArrayTexture)&&(We=!0);let hn=Le.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(hn[gt])?Lt=hn[gt][Ut]:Lt=hn[gt],Ue=!0):St.isWebGL2&&H.samples>0&&F.useMultisampledRTT(H)===!1?Lt=Le.get(H).__webglMultisampledFramebuffer:Array.isArray(hn)?Lt=hn[Ut]:Lt=hn,E.copy(H.viewport),it.copy(H.scissor),ct=H.scissorTest}else E.copy(zt).multiplyScalar(Kt).floor(),it.copy(jt).multiplyScalar(Kt).floor(),ct=be;if(ne.bindFramebuffer(K.FRAMEBUFFER,Lt)&&St.drawBuffers&&Ht&&ne.drawBuffers(H,Lt),ne.viewport(E),ne.scissor(it),ne.setScissorTest(ct),Ue){let on=Le.get(H.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+gt,on.__webglTexture,Ut)}else if(We){let on=Le.get(H.texture),fn=gt||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,on.__webglTexture,Ut||0,fn)}Q=-1},this.readRenderTargetPixels=function(H,gt,Ut,Ht,Lt,Ue,We){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rn=Le.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&We!==void 0&&(rn=rn[We]),rn){ne.bindFramebuffer(K.FRAMEBUFFER,rn);try{let on=H.texture,fn=on.format,hn=on.type;if(fn!==tr&&nt.convert(fn)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let an=hn===Pl&&(ee.has("EXT_color_buffer_half_float")||St.isWebGL2&&ee.has("EXT_color_buffer_float"));if(hn!==so&&nt.convert(hn)!==K.getParameter(K.IMPLEMENTATION_COLOR_READ_TYPE)&&!(hn===eo&&(St.isWebGL2||ee.has("OES_texture_float")||ee.has("WEBGL_color_buffer_float")))&&!an){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}gt>=0&&gt<=H.width-Ht&&Ut>=0&&Ut<=H.height-Lt&&K.readPixels(gt,Ut,Ht,Lt,nt.convert(fn),nt.convert(hn),Ue)}finally{let on=N!==null?Le.get(N).__webglFramebuffer:null;ne.bindFramebuffer(K.FRAMEBUFFER,on)}}},this.copyFramebufferToTexture=function(H,gt,Ut=0){let Ht=Math.pow(2,-Ut),Lt=Math.floor(gt.image.width*Ht),Ue=Math.floor(gt.image.height*Ht);F.setTexture2D(gt,0),K.copyTexSubImage2D(K.TEXTURE_2D,Ut,0,0,H.x,H.y,Lt,Ue),ne.unbindTexture()},this.copyTextureToTexture=function(H,gt,Ut,Ht=0){let Lt=gt.image.width,Ue=gt.image.height,We=nt.convert(Ut.format),rn=nt.convert(Ut.type);F.setTexture2D(Ut,0),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Ut.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ut.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,Ut.unpackAlignment),gt.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ht,H.x,H.y,Lt,Ue,We,rn,gt.image.data):gt.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ht,H.x,H.y,gt.mipmaps[0].width,gt.mipmaps[0].height,We,gt.mipmaps[0].data):K.texSubImage2D(K.TEXTURE_2D,Ht,H.x,H.y,We,rn,gt.image),Ht===0&&Ut.generateMipmaps&&K.generateMipmap(K.TEXTURE_2D),ne.unbindTexture()},this.copyTextureToTexture3D=function(H,gt,Ut,Ht,Lt=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Ue=H.max.x-H.min.x+1,We=H.max.y-H.min.y+1,rn=H.max.z-H.min.z+1,on=nt.convert(Ht.format),fn=nt.convert(Ht.type),hn;if(Ht.isData3DTexture)F.setTexture3D(Ht,0),hn=K.TEXTURE_3D;else if(Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)F.setTexture2DArray(Ht,0),hn=K.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Ht.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Ht.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,Ht.unpackAlignment);let an=K.getParameter(K.UNPACK_ROW_LENGTH),kn=K.getParameter(K.UNPACK_IMAGE_HEIGHT),Si=K.getParameter(K.UNPACK_SKIP_PIXELS),oi=K.getParameter(K.UNPACK_SKIP_ROWS),fs=K.getParameter(K.UNPACK_SKIP_IMAGES),ni=Ut.isCompressedTexture?Ut.mipmaps[Lt]:Ut.image;K.pixelStorei(K.UNPACK_ROW_LENGTH,ni.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ni.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,H.min.x),K.pixelStorei(K.UNPACK_SKIP_ROWS,H.min.y),K.pixelStorei(K.UNPACK_SKIP_IMAGES,H.min.z),Ut.isDataTexture||Ut.isData3DTexture?K.texSubImage3D(hn,Lt,gt.x,gt.y,gt.z,Ue,We,rn,on,fn,ni.data):Ut.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),K.compressedTexSubImage3D(hn,Lt,gt.x,gt.y,gt.z,Ue,We,rn,on,ni.data)):K.texSubImage3D(hn,Lt,gt.x,gt.y,gt.z,Ue,We,rn,on,fn,ni),K.pixelStorei(K.UNPACK_ROW_LENGTH,an),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,kn),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Si),K.pixelStorei(K.UNPACK_SKIP_ROWS,oi),K.pixelStorei(K.UNPACK_SKIP_IMAGES,fs),Lt===0&&Ht.generateMipmaps&&K.generateMipmap(hn),ne.unbindTexture()},this.initTexture=function(H){H.isCubeTexture?F.setTextureCube(H,0):H.isData3DTexture?F.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?F.setTexture2DArray(H,0):F.setTexture2D(H,0),ne.unbindTexture()},this.resetState=function(){P=0,T=0,N=null,ne.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Od?"display-p3":"srgb",e.unpackColorSpace=Vn.workingColorSpace===Jh?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Fn?No:wg}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===No?Fn:Dr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},hd=class extends Ul{};hd.prototype.isWebGL1Renderer=!0;var Sh=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new un(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Eh=class extends _i{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},wh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=pr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ls=new V,ir=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.applyMatrix4(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.applyNormalMatrix(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ls.fromBufferAttribute(this,e),ls.transformDirection(t),this.setXYZ(e,ls.x,ls.y,ls.z);return this}setX(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Hn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Hn(e,this.array),n=Hn(n,this.array),s=Hn(s,this.array),r=Hn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Th=class extends Ps{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Ci,u=Ci,p,x){super(null,a,o,c,h,u,s,r,p,x),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nl=class extends Yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ra=new Un,tg=new Un,Jc=[],eg=new ts,aS=new Un,Ml=new Je,bl=new vs,Nr=class extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nl(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,aS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),eg.copy(t.boundingBox).applyMatrix4(Ra),this.boundingBox.union(eg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),bl.copy(t.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(bl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ml.geometry=this.geometry,Ml.material=this.material,Ml.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bl.copy(this.boundingSphere),bl.applyMatrix4(n),t.ray.intersectsSphere(bl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ra),tg.multiplyMatrices(n,Ra),Ml.matrixWorld=tg,Ml.raycast(t,Jc);for(let a=0,o=Jc.length;a<o;a++){let c=Jc[a];c.instanceId=r,c.object=this,e.push(c)}Jc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ao=class extends gr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new un(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ng=new V,ig=new V,sg=new Un,Ff=new Oo,jc=new vs,ud=class extends _i{constructor(t=new Rn,e=new ao){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ng.fromBufferAttribute(e,s-1),ig.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ng.distanceTo(ig);t.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(s),jc.radius+=r,t.ray.intersectsSphere(jc)===!1)return;sg.copy(s).invert(),Ff.copy(t.ray).applyMatrix4(sg);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=new V,u=new V,p=new V,x=new V,m=this.isLineSegments?2:1,_=n.index,d=n.attributes.position;if(_!==null){let g=Math.max(0,a.start),A=Math.min(_.count,a.start+a.count);for(let M=g,L=A-1;M<L;M+=m){let P=_.getX(M),T=_.getX(M+1);if(h.fromBufferAttribute(d,P),u.fromBufferAttribute(d,T),Ff.distanceSqToSegment(h,u,x,p)>c)continue;x.applyMatrix4(this.matrixWorld);let Q=t.ray.origin.distanceTo(x);Q<t.near||Q>t.far||e.push({distance:Q,point:p.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,a.start),A=Math.min(d.count,a.start+a.count);for(let M=g,L=A-1;M<L;M+=m){if(h.fromBufferAttribute(d,M),u.fromBufferAttribute(d,M+1),Ff.distanceSqToSegment(h,u,x,p)>c)continue;x.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(x);T<t.near||T>t.far||e.push({distance:T,point:p.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},rg=new V,og=new V,Fo=class extends ud{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)rg.fromBufferAttribute(e,s),og.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rg.distanceTo(og);t.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ns=class extends Ps{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],x=n[s+1]-u,m=(a-u)/x;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new xe:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new V,s=[],r=[],a=[],o=new V,c=new Un;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new V)}r[0]=new V,a[0]=new V;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),p=Math.abs(s[0].y),x=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),x<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Pi(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Pi(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ol=class extends Xs{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new xe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),x=c-this.aX,m=h-this.aY;c=x*u-m*p+this.aX,h=x*p+m*u+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},fd=class extends Ol{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zd(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,p){let x=(a-r)/h-(o-r)/(h+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+p)+(c-o)/p;x*=u,m*=u,s(a,o,x,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Kc=new V,Bf=new zd,zf=new zd,kf=new zd,Bo=class extends Xs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new V){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Kc.subVectors(s[0],s[1]).add(s[0]),h=Kc);let p=s[o%r],x=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Kc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Kc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(x),m),d=Math.pow(x.distanceToSquared(u),m);v<1e-4&&(v=1),_<1e-4&&(_=v),d<1e-4&&(d=v),Bf.initNonuniformCatmullRom(h.x,p.x,x.x,u.x,_,v,d),zf.initNonuniformCatmullRom(h.y,p.y,x.y,u.y,_,v,d),kf.initNonuniformCatmullRom(h.z,p.z,x.z,u.z,_,v,d)}else this.curveType==="catmullrom"&&(Bf.initCatmullRom(h.x,p.x,x.x,u.x,this.tension),zf.initCatmullRom(h.y,p.y,x.y,u.y,this.tension),kf.initCatmullRom(h.z,p.z,x.z,u.z,this.tension));return n.set(Bf.calc(c),zf.calc(c),kf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ag(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function lS(i,t){let e=1-i;return e*e*t}function cS(i,t){return 2*(1-i)*i*t}function hS(i,t){return i*i*t}function Al(i,t,e,n){return lS(i,t)+cS(i,e)+hS(i,n)}function uS(i,t){let e=1-i;return e*e*e*t}function fS(i,t){let e=1-i;return 3*e*e*i*t}function dS(i,t){return 3*(1-i)*i*i*t}function pS(i,t){return i*i*i*t}function Rl(i,t,e,n,s){return uS(i,t)+fS(i,e)+dS(i,n)+pS(i,s)}var Ah=class extends Xs{constructor(t=new xe,e=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xe){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rl(t,s.x,r.x,a.x,o.x),Rl(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},dd=class extends Xs{constructor(t=new V,e=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rl(t,s.x,r.x,a.x,o.x),Rl(t,s.y,r.y,a.y,o.y),Rl(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rh=class extends Xs{constructor(t=new xe,e=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xe){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xe){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pd=class extends Xs{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ch=class extends Xs{constructor(t=new xe,e=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xe){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Al(t,s.x,r.x,a.x),Al(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ph=class extends Xs{constructor(t=new V,e=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new V){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Al(t,s.x,r.x,a.x),Al(t,s.y,r.y,a.y),Al(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lh=class extends Xs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xe){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],u=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(ag(o,c.x,h.x,u.x,p.x),ag(o,c.y,h.y,u.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new xe().fromArray(s))}return this}},Ih=Object.freeze({__proto__:null,ArcCurve:fd,CatmullRomCurve3:Bo,CubicBezierCurve:Ah,CubicBezierCurve3:dd,EllipseCurve:Ol,LineCurve:Rh,LineCurve3:pd,QuadraticBezierCurve:Ch,QuadraticBezierCurve3:Ph,SplineCurve:Lh}),md=class extends Xs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ih[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ih[s.type]().fromJSON(s))}return this}},Dh=class extends md{constructor(t){super(),this.type="Path",this.currentPoint=new xe,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Rh(this.currentPoint.clone(),new xe(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ch(this.currentPoint.clone(),new xe(t,e),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ah(this.currentPoint.clone(),new xe(t,e),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+h,e+u,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new Ol(t,e,n,s,r,a,o,c);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Uh=class i extends Rn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],h=new V,u=new xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,x=3;p<=e;p++,x+=3){let m=n+p/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(a[x]/t+1)/2,u.y=(a[x+1]/t+1)/2,c.push(u.x,u.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(o,3)),this.setAttribute("uv",new Qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wi=class i extends Rn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],x=[],m=[],_=0,v=[],d=n/2,g=0;A(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2));function A(){let L=new V,P=new V,T=0,N=(e-t)/n;for(let Q=0;Q<=r;Q++){let C=[],E=Q/r,it=E*(e-t)+t;for(let ct=0;ct<=s;ct++){let Bt=ct/s,J=Bt*c+o,ht=Math.sin(J),vt=Math.cos(J);P.x=it*ht,P.y=-E*n+d,P.z=it*vt,p.push(P.x,P.y,P.z),L.set(ht,N,vt).normalize(),x.push(L.x,L.y,L.z),m.push(Bt,1-E),C.push(_++)}v.push(C)}for(let Q=0;Q<s;Q++)for(let C=0;C<r;C++){let E=v[C][Q],it=v[C+1][Q],ct=v[C+1][Q+1],Bt=v[C][Q+1];u.push(E,it,Bt),u.push(it,ct,Bt),T+=6}h.addGroup(g,T,0),g+=T}function M(L){let P=_,T=new xe,N=new V,Q=0,C=L===!0?t:e,E=L===!0?1:-1;for(let ct=1;ct<=s;ct++)p.push(0,d*E,0),x.push(0,E,0),m.push(.5,.5),_++;let it=_;for(let ct=0;ct<=s;ct++){let J=ct/s*c+o,ht=Math.cos(J),vt=Math.sin(J);N.x=C*vt,N.y=d*E,N.z=C*ht,p.push(N.x,N.y,N.z),x.push(0,E,0),T.x=ht*.5+.5,T.y=vt*.5*E+.5,m.push(T.x,T.y),_++}for(let ct=0;ct<s;ct++){let Bt=P+ct,J=it+ct;L===!0?u.push(J,J+1,Bt):u.push(J+1,J,Bt),Q+=3}h.addGroup(g,Q,L===!0?1:2),g+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lo=class i extends Wi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gd=class i extends Rn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(A){let M=new V,L=new V,P=new V;for(let T=0;T<e.length;T+=3)m(e[T+0],M),m(e[T+1],L),m(e[T+2],P),c(M,L,P,A)}function c(A,M,L,P){let T=P+1,N=[];for(let Q=0;Q<=T;Q++){N[Q]=[];let C=A.clone().lerp(L,Q/T),E=M.clone().lerp(L,Q/T),it=T-Q;for(let ct=0;ct<=it;ct++)ct===0&&Q===T?N[Q][ct]=C:N[Q][ct]=C.clone().lerp(E,ct/it)}for(let Q=0;Q<T;Q++)for(let C=0;C<2*(T-Q)-1;C++){let E=Math.floor(C/2);C%2===0?(x(N[Q][E+1]),x(N[Q+1][E]),x(N[Q][E])):(x(N[Q][E+1]),x(N[Q+1][E+1]),x(N[Q+1][E]))}}function h(A){let M=new V;for(let L=0;L<r.length;L+=3)M.x=r[L+0],M.y=r[L+1],M.z=r[L+2],M.normalize().multiplyScalar(A),r[L+0]=M.x,r[L+1]=M.y,r[L+2]=M.z}function u(){let A=new V;for(let M=0;M<r.length;M+=3){A.x=r[M+0],A.y=r[M+1],A.z=r[M+2];let L=d(A)/2/Math.PI+.5,P=g(A)/Math.PI+.5;a.push(L,1-P)}_(),p()}function p(){for(let A=0;A<a.length;A+=6){let M=a[A+0],L=a[A+2],P=a[A+4],T=Math.max(M,L,P),N=Math.min(M,L,P);T>.9&&N<.1&&(M<.2&&(a[A+0]+=1),L<.2&&(a[A+2]+=1),P<.2&&(a[A+4]+=1))}}function x(A){r.push(A.x,A.y,A.z)}function m(A,M){let L=A*3;M.x=t[L+0],M.y=t[L+1],M.z=t[L+2]}function _(){let A=new V,M=new V,L=new V,P=new V,T=new xe,N=new xe,Q=new xe;for(let C=0,E=0;C<r.length;C+=9,E+=6){A.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),L.set(r[C+6],r[C+7],r[C+8]),T.set(a[E+0],a[E+1]),N.set(a[E+2],a[E+3]),Q.set(a[E+4],a[E+5]),P.copy(A).add(M).add(L).divideScalar(3);let it=d(P);v(T,E+0,A,it),v(N,E+2,M,it),v(Q,E+4,L,it)}}function v(A,M,L,P){P<0&&A.x===1&&(a[M]=A.x-1),L.x===0&&L.z===0&&(a[M]=P/2/Math.PI+.5)}function d(A){return Math.atan2(A.z,-A.x)}function g(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Or=class extends Dh{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Dh().fromJSON(s))}return this}},mS={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Og(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h,u,p,x,m;if(n&&(r=vS(i,t,r,e)),i.length>80*e){o=h=i[0],c=u=i[1];for(let _=e;_<s;_+=e)p=i[_],x=i[_+1],p<o&&(o=p),x<c&&(c=x),p>h&&(h=p),x>u&&(u=x);m=Math.max(h-o,u-c),m=m!==0?32767/m:0}return Fl(r,a,e,o,c,m,0),a}};function Og(i,t,e,n,s){let r,a;if(s===LS(i,t,e,n)>0)for(r=t;r<e;r+=n)a=lg(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=lg(r,i[r],i[r+1],a);return a&&tu(a,a.next)&&(zl(a),a=a.next),a}function zo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tu(e,e.next)||yi(e.prev,e,e.next)===0)){if(zl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wS(i,n,s,r);let o=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?xS(i,n,s,r):gS(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),zl(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=yS(zo(i),t,e),Fl(i,t,e,n,s,r,2)):a===2&&_S(i,t,e,n,s,r):Fl(zo(i),t,e,n,s,r,1);break}}}function gS(i){let t=i.prev,e=i,n=i.next;if(yi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,u=s<r?s<a?s:a:r<a?r:a,p=o<c?o<h?o:h:c<h?c:h,x=s>r?s>a?s:a:r>a?r:a,m=o>c?o>h?o:h:c>h?c:h,_=n.next;for(;_!==t;){if(_.x>=u&&_.x<=x&&_.y>=p&&_.y<=m&&Ia(s,o,r,c,a,h,_.x,_.y)&&yi(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function xS(i,t,e,n){let s=i.prev,r=i,a=i.next;if(yi(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,p=r.y,x=a.y,m=o<c?o<h?o:h:c<h?c:h,_=u<p?u<x?u:x:p<x?p:x,v=o>c?o>h?o:h:c>h?c:h,d=u>p?u>x?u:x:p>x?p:x,g=xd(m,_,t,e,n),A=xd(v,d,t,e,n),M=i.prevZ,L=i.nextZ;for(;M&&M.z>=g&&L&&L.z<=A;){if(M.x>=m&&M.x<=v&&M.y>=_&&M.y<=d&&M!==s&&M!==a&&Ia(o,u,c,p,h,x,M.x,M.y)&&yi(M.prev,M,M.next)>=0||(M=M.prevZ,L.x>=m&&L.x<=v&&L.y>=_&&L.y<=d&&L!==s&&L!==a&&Ia(o,u,c,p,h,x,L.x,L.y)&&yi(L.prev,L,L.next)>=0))return!1;L=L.nextZ}for(;M&&M.z>=g;){if(M.x>=m&&M.x<=v&&M.y>=_&&M.y<=d&&M!==s&&M!==a&&Ia(o,u,c,p,h,x,M.x,M.y)&&yi(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;L&&L.z<=A;){if(L.x>=m&&L.x<=v&&L.y>=_&&L.y<=d&&L!==s&&L!==a&&Ia(o,u,c,p,h,x,L.x,L.y)&&yi(L.prev,L,L.next)>=0)return!1;L=L.nextZ}return!0}function yS(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!tu(s,r)&&Fg(s,n,n.next,r)&&Bl(s,r)&&Bl(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zl(n),zl(n.next),n=i=r),n=n.next}while(n!==i);return zo(n)}function _S(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&RS(a,o)){let c=Bg(a,o);a=zo(a,a.next),c=zo(c,c.next),Fl(a,t,e,n,s,r,0),Fl(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function vS(i,t,e,n){let s=[],r,a,o,c,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=Og(i,o,c,n,!1),h===h.next&&(h.steiner=!0),s.push(AS(h));for(s.sort(MS),r=0;r<s.length;r++)e=bS(s[r],e);return e}function MS(i,t){return i.x-t.x}function bS(i,t){let e=SS(i,t);if(!e)return t;let n=Bg(e,i);return zo(n,n.next),zo(e,e.next)}function SS(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let x=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=r&&x>n&&(n=x,s=e.x<e.next.x?e:e.next,x===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,h=s.y,u=1/0,p;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ia(a<h?r:n,a,c,h,a<h?n:r,a,e.x,e.y)&&(p=Math.abs(a-e.y)/(r-e.x),Bl(e,i)&&(p<u||p===u&&(e.x>s.x||e.x===s.x&&ES(s,e)))&&(s=e,u=p)),e=e.next;while(e!==o);return s}function ES(i,t){return yi(i.prev,i,t.prev)<0&&yi(t.next,i,i.next)<0}function wS(i,t,e,n){let s=i;do s.z===0&&(s.z=xd(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,TS(s)}function TS(i){let t,e,n,s,r,a,o,c,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(c=h;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function xd(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function AS(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ia(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function RS(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!CS(i,t)&&(Bl(i,t)&&Bl(t,i)&&PS(i,t)&&(yi(i.prev,i,t.prev)||yi(i,t.prev,t))||tu(i,t)&&yi(i.prev,i,i.next)>0&&yi(t.prev,t,t.next)>0)}function yi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tu(i,t){return i.x===t.x&&i.y===t.y}function Fg(i,t,e,n){let s=th(yi(i,t,e)),r=th(yi(i,t,n)),a=th(yi(e,n,i)),o=th(yi(e,n,t));return!!(s!==r&&a!==o||s===0&&Qc(i,e,t)||r===0&&Qc(i,n,t)||a===0&&Qc(e,i,n)||o===0&&Qc(e,t,n))}function Qc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function th(i){return i>0?1:i<0?-1:0}function CS(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bl(i,t){return yi(i.prev,i,i.next)<0?yi(i,t,i.next)>=0&&yi(i,i.prev,t)>=0:yi(i,t,i.prev)<0||yi(i,i.next,t)<0}function PS(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bg(i,t){let e=new yd(i.i,i.x,i.y),n=new yd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lg(i,t,e,n){let s=new yd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yd(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function LS(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var er=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cg(t),hg(n,t);let a=t.length;e.forEach(cg);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,hg(n,e[c]);let o=mS.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function cg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var kl=class i extends Rn{constructor(t=new Or([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,x=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:IS,M,L=!1,P,T,N,Q;g&&(M=g.getSpacedPoints(u),L=!0,x=!1,P=g.computeFrenetFrames(u,!1),T=new V,N=new V,Q=new V),x||(d=0,m=0,_=0,v=0);let C=o.extractPoints(h),E=C.shape,it=C.holes;if(!er.isClockWise(E)){E=E.reverse();for(let K=0,Ee=it.length;K<Ee;K++){let ee=it[K];er.isClockWise(ee)&&(it[K]=ee.reverse())}}let Bt=er.triangulateShape(E,it),J=E;for(let K=0,Ee=it.length;K<Ee;K++){let ee=it[K];E=E.concat(ee)}function ht(K,Ee,ee){return Ee||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(Ee,ee)}let vt=E.length,Kt=Bt.length;function Ot(K,Ee,ee){let St,ne,ze,Le=K.x-Ee.x,F=K.y-Ee.y,U=ee.x-K.x,pt=ee.y-K.y,ge=Le*Le+F*F,ye=Le*pt-F*U;if(Math.abs(ye)>Number.EPSILON){let de=Math.sqrt(ge),qe=Math.sqrt(U*U+pt*pt),Re=Ee.x-F/de,re=Ee.y+Le/de,ke=ee.x-pt/qe,ln=ee.y+U/qe,fe=((ke-Re)*pt-(ln-re)*U)/(Le*pt-F*U);St=Re+Le*fe-K.x,ne=re+F*fe-K.y;let gn=St*St+ne*ne;if(gn<=2)return new xe(St,ne);ze=Math.sqrt(gn/2)}else{let de=!1;Le>Number.EPSILON?U>Number.EPSILON&&(de=!0):Le<-Number.EPSILON?U<-Number.EPSILON&&(de=!0):Math.sign(F)===Math.sign(pt)&&(de=!0),de?(St=-F,ne=Le,ze=Math.sqrt(ge)):(St=Le,ne=F,ze=Math.sqrt(ge/2))}return new xe(St/ze,ne/ze)}let Gt=[];for(let K=0,Ee=J.length,ee=Ee-1,St=K+1;K<Ee;K++,ee++,St++)ee===Ee&&(ee=0),St===Ee&&(St=0),Gt[K]=Ot(J[K],J[ee],J[St]);let zt=[],jt,be=Gt.concat();for(let K=0,Ee=it.length;K<Ee;K++){let ee=it[K];jt=[];for(let St=0,ne=ee.length,ze=ne-1,Le=St+1;St<ne;St++,ze++,Le++)ze===ne&&(ze=0),Le===ne&&(Le=0),jt[St]=Ot(ee[St],ee[ze],ee[Le]);zt.push(jt),be=be.concat(jt)}for(let K=0;K<d;K++){let Ee=K/d,ee=m*Math.cos(Ee*Math.PI/2),St=_*Math.sin(Ee*Math.PI/2)+v;for(let ne=0,ze=J.length;ne<ze;ne++){let Le=ht(J[ne],Gt[ne],St);Te(Le.x,Le.y,-ee)}for(let ne=0,ze=it.length;ne<ze;ne++){let Le=it[ne];jt=zt[ne];for(let F=0,U=Le.length;F<U;F++){let pt=ht(Le[F],jt[F],St);Te(pt.x,pt.y,-ee)}}}let Pt=_+v;for(let K=0;K<vt;K++){let Ee=x?ht(E[K],be[K],Pt):E[K];L?(N.copy(P.normals[0]).multiplyScalar(Ee.x),T.copy(P.binormals[0]).multiplyScalar(Ee.y),Q.copy(M[0]).add(N).add(T),Te(Q.x,Q.y,Q.z)):Te(Ee.x,Ee.y,0)}for(let K=1;K<=u;K++)for(let Ee=0;Ee<vt;Ee++){let ee=x?ht(E[Ee],be[Ee],Pt):E[Ee];L?(N.copy(P.normals[K]).multiplyScalar(ee.x),T.copy(P.binormals[K]).multiplyScalar(ee.y),Q.copy(M[K]).add(N).add(T),Te(Q.x,Q.y,Q.z)):Te(ee.x,ee.y,p/u*K)}for(let K=d-1;K>=0;K--){let Ee=K/d,ee=m*Math.cos(Ee*Math.PI/2),St=_*Math.sin(Ee*Math.PI/2)+v;for(let ne=0,ze=J.length;ne<ze;ne++){let Le=ht(J[ne],Gt[ne],St);Te(Le.x,Le.y,p+ee)}for(let ne=0,ze=it.length;ne<ze;ne++){let Le=it[ne];jt=zt[ne];for(let F=0,U=Le.length;F<U;F++){let pt=ht(Le[F],jt[F],St);L?Te(pt.x,pt.y+M[u-1].y,M[u-1].x+ee):Te(pt.x,pt.y,p+ee)}}}oe(),ue();function oe(){let K=s.length/3;if(x){let Ee=0,ee=vt*Ee;for(let St=0;St<Kt;St++){let ne=Bt[St];Ve(ne[2]+ee,ne[1]+ee,ne[0]+ee)}Ee=u+d*2,ee=vt*Ee;for(let St=0;St<Kt;St++){let ne=Bt[St];Ve(ne[0]+ee,ne[1]+ee,ne[2]+ee)}}else{for(let Ee=0;Ee<Kt;Ee++){let ee=Bt[Ee];Ve(ee[2],ee[1],ee[0])}for(let Ee=0;Ee<Kt;Ee++){let ee=Bt[Ee];Ve(ee[0]+vt*u,ee[1]+vt*u,ee[2]+vt*u)}}n.addGroup(K,s.length/3-K,0)}function ue(){let K=s.length/3,Ee=0;Se(J,Ee),Ee+=J.length;for(let ee=0,St=it.length;ee<St;ee++){let ne=it[ee];Se(ne,Ee),Ee+=ne.length}n.addGroup(K,s.length/3-K,1)}function Se(K,Ee){let ee=K.length;for(;--ee>=0;){let St=ee,ne=ee-1;ne<0&&(ne=K.length-1);for(let ze=0,Le=u+d*2;ze<Le;ze++){let F=vt*ze,U=vt*(ze+1),pt=Ee+St+F,ge=Ee+ne+F,ye=Ee+ne+U,de=Ee+St+U;je(pt,ge,ye,de)}}}function Te(K,Ee,ee){c.push(K),c.push(Ee),c.push(ee)}function Ve(K,Ee,ee){Pe(K),Pe(Ee),Pe(ee);let St=s.length/3,ne=A.generateTopUV(n,s,St-3,St-2,St-1);Ye(ne[0]),Ye(ne[1]),Ye(ne[2])}function je(K,Ee,ee,St){Pe(K),Pe(Ee),Pe(St),Pe(Ee),Pe(ee),Pe(St);let ne=s.length/3,ze=A.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);Ye(ze[0]),Ye(ze[1]),Ye(ze[3]),Ye(ze[1]),Ye(ze[2]),Ye(ze[3])}function Pe(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function Ye(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return DS(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ih[s.type]().fromJSON(s)),new i(n,t.options)}},IS={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],u=t[s*3+1];return[new xe(r,a),new xe(o,c),new xe(h,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],u=t[n*3+1],p=t[n*3+2],x=t[s*3],m=t[s*3+1],_=t[s*3+2],v=t[r*3],d=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-h)?[new xe(a,1-c),new xe(h,1-p),new xe(x,1-_),new xe(v,1-g)]:[new xe(o,1-c),new xe(u,1-p),new xe(m,1-_),new xe(d,1-g)]}};function DS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nh=class i extends gd{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Oh=class i extends Rn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],h=[],u=[],p=t,x=(e-t)/s,m=new V,_=new xe;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let g=r+d/n*a;m.x=p*Math.cos(g),m.y=p*Math.sin(g),c.push(m.x,m.y,m.z),h.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,u.push(_.x,_.y)}p+=x}for(let v=0;v<s;v++){let d=v*(n+1);for(let g=0;g<n;g++){let A=g+d,M=A,L=A+n+1,P=A+n+2,T=A+1;o.push(M,L,T),o.push(L,P,T)}}this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hl=class i extends Rn{constructor(t=new Or([new xe(0,.5),new xe(-.5,-.5),new xe(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let u=0;u<t.length;u++)h(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2));function h(u){let p=s.length/3,x=u.extractPoints(e),m=x.shape,_=x.holes;er.isClockWise(m)===!1&&(m=m.reverse());for(let d=0,g=_.length;d<g;d++){let A=_[d];er.isClockWise(A)===!0&&(_[d]=A.reverse())}let v=er.triangulateShape(m,_);for(let d=0,g=_.length;d<g;d++){let A=_[d];m=m.concat(A)}for(let d=0,g=m.length;d<g;d++){let A=m[d];s.push(A.x,A.y,0),r.push(0,0,1),a.push(A.x,A.y)}for(let d=0,g=v.length;d<g;d++){let A=v[d],M=A[0]+p,L=A[1]+p,P=A[2]+p;n.push(M,L,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return US(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function US(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Xi=class i extends Rn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,u=[],p=new V,x=new V,m=[],_=[],v=[],d=[];for(let g=0;g<=n;g++){let A=[],M=g/n,L=0;g===0&&a===0?L=.5/e:g===n&&c===Math.PI&&(L=-.5/e);for(let P=0;P<=e;P++){let T=P/e;p.x=-t*Math.cos(s+T*r)*Math.sin(a+M*o),p.y=t*Math.cos(a+M*o),p.z=t*Math.sin(s+T*r)*Math.sin(a+M*o),_.push(p.x,p.y,p.z),x.copy(p).normalize(),v.push(x.x,x.y,x.z),d.push(T+L,1-M),A.push(h++)}u.push(A)}for(let g=0;g<n;g++)for(let A=0;A<e;A++){let M=u[g][A+1],L=u[g][A],P=u[g+1][A],T=u[g+1][A+1];(g!==0||a>0)&&m.push(M,L,T),(g!==n-1||c<Math.PI)&&m.push(L,P,T)}this.setIndex(m),this.setAttribute("position",new Qe(_,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ka=class i extends Rn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],h=[],u=new V,p=new V,x=new V;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let v=_/s*r,d=m/n*Math.PI*2;p.x=(t+e*Math.cos(d))*Math.cos(v),p.y=(t+e*Math.cos(d))*Math.sin(v),p.z=e*Math.sin(d),o.push(p.x,p.y,p.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),x.subVectors(p,u).normalize(),c.push(x.x,x.y,x.z),h.push(_/s),h.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let v=(s+1)*m+_-1,d=(s+1)*(m-1)+_-1,g=(s+1)*(m-1)+_,A=(s+1)*m+_;a.push(v,d,A),a.push(d,g,A)}this.setIndex(a),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fh=class i extends Rn{constructor(t=new Ph(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,c=new V,h=new xe,u=new V,p=[],x=[],m=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(m,2));function v(){for(let M=0;M<e;M++)d(M);d(r===!1?e:0),A(),g()}function d(M){u=t.getPointAt(M/e,u);let L=a.normals[M],P=a.binormals[M];for(let T=0;T<=s;T++){let N=T/s*Math.PI*2,Q=Math.sin(N),C=-Math.cos(N);c.x=C*L.x+Q*P.x,c.y=C*L.y+Q*P.y,c.z=C*L.z+Q*P.z,c.normalize(),x.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,p.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let L=1;L<=s;L++){let P=(s+1)*(M-1)+(L-1),T=(s+1)*M+(L-1),N=(s+1)*M+L,Q=(s+1)*(M-1)+L;_.push(P,T,Q),_.push(T,N,Q)}}function A(){for(let M=0;M<=e;M++)for(let L=0;L<=s;L++)h.x=M/e,h.y=L/s,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ih[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Bh=class extends Rn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new V,r=new V;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,u=c.length;h<u;++h){let p=c[h],x=p.start,m=p.count;for(let _=x,v=x+m;_<v;_+=3)for(let d=0;d<3;d++){let g=o.getX(_+d),A=o.getX(_+(d+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,A),ug(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let h=0;h<3;h++){let u=3*o+h,p=3*o+(h+1)%3;s.fromBufferAttribute(a,u),r.fromBufferAttribute(a,p),ug(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Qe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function ug(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var zh=class extends gr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new un(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var kh=class extends gr{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new un(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Hh=class extends gr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new un(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function eh(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function NS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ha=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_d=class extends Ha{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:u0,endingEnd:u0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case f0:r=t,o=2*e-n;break;case d0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case f0:a=t,c=2*n-e;break;case d0:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,p=this._offsetNext,x=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),v=_*_,d=v*_,g=-x*d+2*x*v-x*_,A=(1+x)*d+(-1.5-2*x)*v+(-.5+x)*_+1,M=(-1-m)*d+(1.5+m)*v+.5*_,L=m*d-m*v;for(let P=0;P!==o;++P)r[P]=g*a[u+P]+A*a[h+P]+M*a[c+P]+L*a[p+P];return r}},vd=class extends Ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(n-e)/(s-e),p=1-u;for(let x=0;x!==o;++x)r[x]=a[h+x]*p+a[c+x]*u;return r}},Md=class extends Ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sr=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=eh(e,this.TimeBufferType),this.values=eh(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:eh(t.times,Array),values:eh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Md(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _d(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sh:e=this.InterpolantFactoryMethodDiscrete;break;case rh:e=this.InterpolantFactoryMethodLinear;break;case pf:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sh;case this.InterpolantFactoryMethodLinear:return rh;case this.InterpolantFactoryMethodSmooth:return pf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&NS(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pf,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)c=!0;else{let p=o*n,x=p-n,m=p+n;for(let _=0;_!==n;++_){let v=e[p+_];if(v!==e[x+_]||v!==e[m+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*n,x=a*n;for(let m=0;m!==n;++m)e[x+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};sr.prototype.TimeBufferType=Float32Array;sr.prototype.ValueBufferType=Float32Array;sr.prototype.DefaultInterpolation=rh;var ko=class extends sr{};ko.prototype.ValueTypeName="bool";ko.prototype.ValueBufferType=Array;ko.prototype.DefaultInterpolation=sh;ko.prototype.InterpolantFactoryMethodLinear=void 0;ko.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends sr{};bd.prototype.ValueTypeName="color";var Sd=class extends sr{};Sd.prototype.ValueTypeName="number";var Ed=class extends Ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)_s.slerpFlat(r,0,a,h-o,a,h,c);return r}},Vl=class extends sr{InterpolantFactoryMethodLinear(t){return new Ed(this.times,this.values,this.getValueSize(),t)}};Vl.prototype.ValueTypeName="quaternion";Vl.prototype.DefaultInterpolation=rh;Vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends sr{};Ho.prototype.ValueTypeName="string";Ho.prototype.ValueBufferType=Array;Ho.prototype.DefaultInterpolation=sh;Ho.prototype.InterpolantFactoryMethodLinear=void 0;Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var wd=class extends sr{};wd.prototype.ValueTypeName="vector";var Td=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return h.push(u,p),this},this.removeHandler=function(u){let p=h.indexOf(u);return p!==-1&&h.splice(p,2),this},this.getHandler=function(u){for(let p=0,x=h.length;p<x;p+=2){let m=h[p],_=h[p+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}},OS=new Td,Ad=class{constructor(t){this.manager=t!==void 0?t:OS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ad.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vh=class extends _i{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new un(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Gh=class extends Vh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.groundColor=new un(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Hf=new Un,fg=new V,dg=new V,Rd=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new Un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dl,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Bn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;fg.setFromMatrixPosition(t.matrixWorld),e.position.copy(fg),dg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dg),e.updateMatrixWorld(),Hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Cd=class extends Rd{constructor(){super(new vh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wh=class extends Vh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_i.DEFAULT_UP),this.updateMatrix(),this.target=new _i,this.shadow=new Cd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xh=class extends Rn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var kd="\\[\\]\\.:\\/",FS=new RegExp("["+kd+"]","g"),Hd="[^"+kd+"]",BS="[^"+kd.replace("\\.","")+"]",zS=/((?:WC+[\/:])*)/.source.replace("WC",Hd),kS=/(WCOD+)?/.source.replace("WCOD",BS),HS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hd),VS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hd),GS=new RegExp("^"+zS+kS+HS+VS+"$"),WS=["material","materials","bones","map"],Pd=class{constructor(t,e,n){let s=n||ui.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ui=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(FS,"")}static parseTrackName(t){let e=GS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);WS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ui.Composite=Pd;ui.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ui.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ui.prototype.GetterByBindingType=[ui.prototype._getValue_direct,ui.prototype._getValue_array,ui.prototype._getValue_arrayElement,ui.prototype._getValue_toArray];ui.prototype.SetterByBindingTypeAndVersioning=[[ui.prototype._setValue_direct,ui.prototype._setValue_direct_setNeedsUpdate,ui.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_array,ui.prototype._setValue_array_setNeedsUpdate,ui.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_arrayElement,ui.prototype._setValue_arrayElement_setNeedsUpdate,ui.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_fromArray,ui.prototype._setValue_fromArray_setNeedsUpdate,ui.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _E=new Float32Array(1);var Vo=class extends wh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var qh=class{constructor(t,e,n=0,s=1/0){this.ray=new Oo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Ld(t,this,n,e),n.sort(pg),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ld(t[s],this,n,e);return n.sort(pg),n}};function pg(i,t){return i.distance-t.distance}function Ld(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Ld(s[r],t,e,!0)}}var Ms=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Pi(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var mg=new V,nh=new V,Yh=class{constructor(t=new V,e=new V){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){mg.subVectors(t,this.start),nh.subVectors(this.end,this.start);let n=nh.dot(nh),r=nh.dot(mg)/n;return e&&(r=Pi(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var zg={type:"change"},Vd={type:"start"},kg={type:"end"},eu=new Oo,Hg=new Ks,XS=Math.cos(70*jh.DEG2RAD),nu=class extends mr{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Go.ROTATE,MIDDLE:Go.DOLLY,RIGHT:Go.PAN},this.touches={ONE:Wo.ROTATE,TWO:Wo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(j){j.addEventListener("keydown",de),this._domElementKeyEvents=j},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",de),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(zg),n.update(),r=s.NONE},this.update=(function(){let j=new V,kt=new _s().setFromUnitVectors(t.up,new V(0,1,0)),Me=kt.clone().invert(),nt=new V,mt=new _s,Jt=new V,pe=2*Math.PI;return function(ut=null){let G=n.object.position;j.copy(G).sub(n.target),j.applyQuaternion(kt),o.setFromVector3(j),n.autoRotate&&r===s.NONE&&it(C(ut)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let Tt=n.minAzimuthAngle,$t=n.maxAzimuthAngle;isFinite(Tt)&&isFinite($t)&&(Tt<-Math.PI?Tt+=pe:Tt>Math.PI&&(Tt-=pe),$t<-Math.PI?$t+=pe:$t>Math.PI&&($t-=pe),Tt<=$t?o.theta=Math.max(Tt,Math.min($t,o.theta)):o.theta=o.theta>(Tt+$t)/2?Math.max(Tt,o.theta):Math.min($t,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&T||n.object.isOrthographicCamera?o.radius=Gt(o.radius):o.radius=Gt(o.radius*h),j.setFromSpherical(o),j.applyQuaternion(Me),G.copy(n.target).add(j),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0));let ie=!1;if(n.zoomToCursor&&T){let ce=null;if(n.object.isPerspectiveCamera){let De=j.length();ce=Gt(De*h);let te=De-ce;n.object.position.addScaledVector(L,te),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let De=new V(P.x,P.y,0);De.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),ie=!0;let te=new V(P.x,P.y,0);te.unproject(n.object),n.object.position.sub(te).add(De),n.object.updateMatrixWorld(),ce=j.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;ce!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(ce).add(n.object.position):(eu.origin.copy(n.object.position),eu.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(eu.direction))<XS?t.lookAt(n.target):(Hg.setFromNormalAndCoplanarPoint(n.object.up,n.target),eu.intersectPlane(Hg,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),ie=!0);return h=1,T=!1,ie||nt.distanceToSquared(n.object.position)>a||8*(1-mt.dot(n.object.quaternion))>a||Jt.distanceToSquared(n.target)>0?(n.dispatchEvent(zg),nt.copy(n.object.position),mt.copy(n.object.quaternion),Jt.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",re),n.domElement.removeEventListener("pointerdown",Le),n.domElement.removeEventListener("pointercancel",U),n.domElement.removeEventListener("lostpointercapture",U),n.domElement.removeEventListener("wheel",ye),n.domElement.removeEventListener("pointermove",F),n.domElement.removeEventListener("pointerup",U),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",de),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new Ms,c=new Ms,h=1,u=new V,p=new xe,x=new xe,m=new xe,_=new xe,v=new xe,d=new xe,g=new xe,A=new xe,M=new xe,L=new V,P=new xe,T=!1,N=[],Q={};function C(j){return j!==null?2*Math.PI/60*n.autoRotateSpeed*j:2*Math.PI/60/60*n.autoRotateSpeed}function E(j){let kt=Math.abs(j)/(100*Math.max(1,window.devicePixelRatio||1));return Math.pow(.95,n.zoomSpeed*kt)}function it(j){c.theta-=j}function ct(j){c.phi-=j}let Bt=(function(){let j=new V;return function(Me,nt){j.setFromMatrixColumn(nt,0),j.multiplyScalar(-Me),u.add(j)}})(),J=(function(){let j=new V;return function(Me,nt){n.screenSpacePanning===!0?j.setFromMatrixColumn(nt,1):(j.setFromMatrixColumn(nt,0),j.crossVectors(n.object.up,j)),j.multiplyScalar(Me),u.add(j)}})(),ht=(function(){let j=new V;return function(Me,nt){let mt=n.domElement;if(n.object.isPerspectiveCamera){let Jt=n.object.position;j.copy(Jt).sub(n.target);let pe=j.length();pe*=Math.tan(n.object.fov/2*Math.PI/180),Bt(2*Me*pe/mt.clientHeight,n.object.matrix),J(2*nt*pe/mt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(Bt(Me*(n.object.right-n.object.left)/n.object.zoom/mt.clientWidth,n.object.matrix),J(nt*(n.object.top-n.object.bottom)/n.object.zoom/mt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function vt(j){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h/=j:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Kt(j){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h*=j:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Ot(j,kt){if(!n.zoomToCursor)return;T=!0;let Me=n.domElement.getBoundingClientRect(),nt=j-Me.left,mt=kt-Me.top,Jt=Me.width,pe=Me.height;P.x=nt/Jt*2-1,P.y=-(mt/pe)*2+1,L.set(P.x,P.y,1).unproject(n.object).sub(n.object.position).normalize()}function Gt(j){return Math.max(n.minDistance,Math.min(n.maxDistance,j))}function zt(j){p.set(j.clientX,j.clientY)}function jt(j){Ot(j.clientX,j.clientY),g.set(j.clientX,j.clientY)}function be(j){_.set(j.clientX,j.clientY)}function Pt(j){x.set(j.clientX,j.clientY),m.subVectors(x,p).multiplyScalar(n.rotateSpeed);let kt=n.domElement;it(2*Math.PI*m.x/kt.clientHeight),ct(2*Math.PI*m.y/kt.clientHeight),p.copy(x),n.update()}function oe(j){A.set(j.clientX,j.clientY),M.subVectors(A,g),M.y>0?vt(E(M.y)):M.y<0&&Kt(E(M.y)),g.copy(A),n.update()}function ue(j){v.set(j.clientX,j.clientY),d.subVectors(v,_).multiplyScalar(n.panSpeed),ht(d.x,d.y),_.copy(v),n.update()}function Se(j){Ot(j.clientX,j.clientY),j.deltaY<0?Kt(E(j.deltaY)):j.deltaY>0&&vt(E(j.deltaY)),n.update()}function Te(j){let kt=!1;switch(j.code){case n.keys.UP:j.ctrlKey||j.metaKey||j.shiftKey?ct(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(0,n.keyPanSpeed),kt=!0;break;case n.keys.BOTTOM:j.ctrlKey||j.metaKey||j.shiftKey?ct(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(0,-n.keyPanSpeed),kt=!0;break;case n.keys.LEFT:j.ctrlKey||j.metaKey||j.shiftKey?it(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(n.keyPanSpeed,0),kt=!0;break;case n.keys.RIGHT:j.ctrlKey||j.metaKey||j.shiftKey?it(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(-n.keyPanSpeed,0),kt=!0;break}kt&&(j.preventDefault(),n.update())}function Ve(j){if(N.length===1)p.set(j.pageX,j.pageY);else{let kt=gn(j),Me=.5*(j.pageX+kt.x),nt=.5*(j.pageY+kt.y);p.set(Me,nt)}}function je(j){if(N.length===1)_.set(j.pageX,j.pageY);else{let kt=gn(j),Me=.5*(j.pageX+kt.x),nt=.5*(j.pageY+kt.y);_.set(Me,nt)}}function Pe(j){let kt=gn(j),Me=j.pageX-kt.x,nt=j.pageY-kt.y,mt=Math.sqrt(Me*Me+nt*nt);g.set(0,mt)}function Ye(j){n.enableZoom&&Pe(j),n.enablePan&&je(j)}function K(j){n.enableZoom&&Pe(j),n.enableRotate&&Ve(j)}function Ee(j){if(N.length==1)x.set(j.pageX,j.pageY);else{let Me=gn(j),nt=.5*(j.pageX+Me.x),mt=.5*(j.pageY+Me.y);x.set(nt,mt)}m.subVectors(x,p).multiplyScalar(n.rotateSpeed);let kt=n.domElement;it(2*Math.PI*m.x/kt.clientHeight),ct(2*Math.PI*m.y/kt.clientHeight),p.copy(x)}function ee(j){if(N.length===1)v.set(j.pageX,j.pageY);else{let kt=gn(j),Me=.5*(j.pageX+kt.x),nt=.5*(j.pageY+kt.y);v.set(Me,nt)}d.subVectors(v,_).multiplyScalar(n.panSpeed),ht(d.x,d.y),_.copy(v)}function St(j){let kt=gn(j),Me=j.pageX-kt.x,nt=j.pageY-kt.y,mt=Math.sqrt(Me*Me+nt*nt);if(A.set(0,mt),mt<1||g.y<1){g.copy(A);return}M.set(0,Math.pow(A.y/g.y,n.zoomSpeed)),vt(M.y),g.copy(A);let Jt=(j.pageX+kt.x)*.5,pe=(j.pageY+kt.y)*.5;Ot(Jt,pe)}function ne(j){n.enableZoom&&St(j),n.enablePan&&ee(j)}function ze(j){n.enableZoom&&St(j),n.enableRotate&&Ee(j)}function Le(j){n.enabled!==!1&&(N.length===0&&(n.domElement.setPointerCapture(j.pointerId),n.domElement.addEventListener("pointermove",F),n.domElement.addEventListener("pointerup",U)),ke(j),j.pointerType==="touch"?qe(j):pt(j))}function F(j){n.enabled!==!1&&(j.pointerType==="touch"?Re(j):ge(j))}function U(j){if(!N.includes(j.pointerId))return;ln(j),N.length===0&&((!n.domElement.hasPointerCapture||n.domElement.hasPointerCapture(j.pointerId))&&n.domElement.releasePointerCapture(j.pointerId),n.domElement.removeEventListener("pointermove",F),n.domElement.removeEventListener("pointerup",U)),n.dispatchEvent(kg),r=s.NONE;let kt=Q[N[0]];kt&&qe({pointerId:N[0],pageX:kt.x,pageY:kt.y})}function pt(j){let kt;switch(j.button){case 0:kt=n.mouseButtons.LEFT;break;case 1:kt=n.mouseButtons.MIDDLE;break;case 2:kt=n.mouseButtons.RIGHT;break;default:kt=-1}switch(kt){case Go.DOLLY:if(n.enableZoom===!1)return;jt(j),r=s.DOLLY;break;case Go.ROTATE:if(j.ctrlKey||j.metaKey||j.shiftKey){if(n.enablePan===!1)return;be(j),r=s.PAN}else{if(n.enableRotate===!1)return;zt(j),r=s.ROTATE}break;case Go.PAN:if(j.ctrlKey||j.metaKey||j.shiftKey){if(n.enableRotate===!1)return;zt(j),r=s.ROTATE}else{if(n.enablePan===!1)return;be(j),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Vd)}function ge(j){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Pt(j);break;case s.DOLLY:if(n.enableZoom===!1)return;oe(j);break;case s.PAN:if(n.enablePan===!1)return;ue(j);break}}function ye(j){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(j.preventDefault(),n.dispatchEvent(Vd),Se(j),n.dispatchEvent(kg))}function de(j){n.enabled===!1||n.enablePan===!1||Te(j)}function qe(j){switch(fe(j),N.length){case 1:switch(n.touches.ONE){case Wo.ROTATE:if(n.enableRotate===!1)return;Ve(j),r=s.TOUCH_ROTATE;break;case Wo.PAN:if(n.enablePan===!1)return;je(j),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Wo.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ye(j),r=s.TOUCH_DOLLY_PAN;break;case Wo.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;K(j),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Vd)}function Re(j){switch(fe(j),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;Ee(j),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;ee(j),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ne(j),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ze(j),n.update();break;default:r=s.NONE}}function re(j){n.enabled!==!1&&j.preventDefault()}function ke(j){N.push(j.pointerId)}function ln(j){delete Q[j.pointerId];for(let kt=0;kt<N.length;kt++)if(N[kt]==j.pointerId){N.splice(kt,1);return}}function fe(j){let kt=Q[j.pointerId];kt===void 0&&(kt=new xe,Q[j.pointerId]=kt),kt.set(j.pageX,j.pageY)}function gn(j){let kt=j.pointerId===N[0]?N[1]:N[0];return Q[kt]}n.domElement.addEventListener("contextmenu",re),n.domElement.addEventListener("pointerdown",Le),n.domElement.addEventListener("pointercancel",U),n.domElement.addEventListener("lostpointercapture",U),n.domElement.addEventListener("wheel",ye,{passive:!1}),this.update()}};function Vg(i,t,e){let n=new nu(i,t),s=n.update.bind(n),r=new Set,a=null,o=()=>{a?.gesture||(a&&(a.gesture=!0),n.dispatchEvent({type:"gesturestart"}))};n.stopMotion=()=>{let h=i.position.clone(),u=n.target.clone(),p=n.enableDamping;n.enableDamping=!1,s(),i.position.copy(h),n.target.copy(u),n.enableDamping=p,s()},t.addEventListener("pointerdown",h=>{r.size||(a={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,primary:h.button===0,tolerance:h.pointerType==="mouse"?5:8,label:h.target.closest?.(".maplabel button"),moved:!1,multiple:!1}),r.add(h.pointerId),t.setPointerCapture(h.pointerId),a&&r.size>1&&(a.multiple=!0,o())}),t.addEventListener("pointermove",h=>{a&&a.id===h.pointerId&&Math.hypot(h.clientX-a.x,h.clientY-a.y)>=a.tolerance&&(a.moved=!0,o())}),t.addEventListener("pointerup",h=>{let u=r.has(h.pointerId)&&r.size===1&&a&&a.id===h.pointerId&&a.primary&&!a.multiple&&!a.moved&&h.timeStamp-a.time<550&&Math.hypot(h.clientX-a.x,h.clientY-a.y)<a.tolerance,p=a?.label;r.delete(h.pointerId),r.size||(a=null),u&&(p?p.click():e(h))});let c=h=>{r.delete(h.pointerId)&&(a=null)};return t.addEventListener("pointercancel",c),t.addEventListener("lostpointercapture",c),t.addEventListener("wheel",o,{passive:!0,capture:!0}),t.addEventListener("click",h=>{(h.detail>0||h.pointerType)&&h.target.closest?.(".maplabel button")&&(h.preventDefault(),h.stopPropagation())},!0),n}var qS=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(6*i-15)+10)),Gd=new V;function Gg(i,t,{now:e=()=>performance.now(),reducedMotion:n=!1}={}){let s=null,r=()=>{s=null};function a(c,h=1200,u=null,p=0){if(r(),t.stopMotion?.(),s={from:i.position.clone(),targetFrom:t.target.clone(),pos:c.pos.clone(),target:c.target.clone(),start:e(),duration:n?0:h,onDone:u,arrivalDelay:n?0:p,orbit:!!c.orbit},s.orbit){s.fromOrbit=new Ms().setFromVector3(s.from.clone().sub(s.targetFrom)),s.toOrbit=new Ms().setFromVector3(s.pos.clone().sub(s.target));let x=s.toOrbit.theta-s.fromOrbit.theta;s.toOrbit.theta=s.fromOrbit.theta+Math.atan2(Math.sin(x),Math.cos(x))}s.duration||o(s.start)}function o(c){if(!s)return!1;let h=s,u=h.duration?Math.max(0,Math.min(1,(c-h.start)/h.duration)):1,p=qS(u);if(t.target.lerpVectors(h.targetFrom,h.target,p),h.orbit){let x=h.fromOrbit,m=h.toOrbit,_=(v,d)=>v+(d-v)*p;i.position.copy(new V().setFromSpherical(new Ms(_(x.radius,m.radius),_(x.phi,m.phi),_(x.theta,m.theta)))).add(t.target)}else{if(h.hop===void 0){h.offFrom=new Ms().setFromVector3(h.from.clone().sub(h.targetFrom)),h.offTo=new Ms().setFromVector3(h.pos.clone().sub(h.target));let v=h.offTo.theta-h.offFrom.theta;h.offTo.theta=h.offFrom.theta+Math.atan2(Math.sin(v),Math.cos(v));let d=h.offFrom.radius+h.offTo.radius||1;h.hop=Math.min(.45,h.targetFrom.distanceTo(h.target)/d*.5)}let x=h.offFrom,m=h.offTo,_=(v,d)=>v+(d-v)*p;Gd.setFromSpherical(new Ms(_(x.radius,m.radius)*(1+h.hop*Math.sin(p*Math.PI)),_(x.phi,m.phi),_(x.theta,m.theta))),u===1&&Gd.copy(h.pos).sub(h.target),i.position.copy(t.target).add(Gd)}return u===1&&c>=h.start+h.duration+h.arrivalDelay&&(s=null,h.onDone?.()),!0}return{move:a,update:o,cancel:r,get active(){return!!s},get destination(){return s}}}function Wg(i,t,{width:e,depth:n,heightAt:s,cellSize:r=20,clearance:a=8,isCut:o=()=>!1,automatic:c=()=>!1}){let h=t.update.bind(t),u=new V,p=new V,x=new V,m=new Map,_=t.domElement,v=(P,T)=>Math.abs(P)<=e/2&&Math.abs(T)<=n/2,d=(P,T,N)=>Math.max(T,Math.min(N,P));t.minDistance=10,t.maxDistance=12500,t.minPolarAngle=Math.PI/180,t.maxPolarAngle=Math.PI*.482,t.screenSpacePanning=!1,t.zoomToCursor=!0;function g(P,T){if(T.y>=-1e-5)return null;let N=0,Q=t.maxDistance;for(let[ct,Bt]of[["x",e],["z",n]])if(Math.abs(T[ct])<1e-8){if(Math.abs(P[ct])>Bt/2)return null}else{let J=(-Bt/2-P[ct])/T[ct],ht=(Bt/2-P[ct])/T[ct];N=Math.max(N,Math.min(J,ht)),Q=Math.min(Q,Math.max(J,ht))}if(Q<=N)return null;let C=ct=>P.y+T.y*ct-s(P.x+T.x*ct,P.z+T.z*ct);if(C(N)<=0)return null;let E=Math.max(1,Math.ceil((Q-N)*Math.hypot(T.x,T.z)/(r/2))),it=N;for(let ct=1;ct<=E;ct++){let Bt=N+(Q-N)*ct/E;if(C(Bt)<=0){for(let J=0;J<14;J++){let ht=(it+Bt)/2;C(ht)>0?it=ht:Bt=ht}return P.clone().addScaledVector(T,(it+Bt)/2)}it=Bt}return null}function A(P=!0){let T=t.target,N=i.position,Q=d(T.x,-e/2,e/2)-T.x,C=d(T.z,-n/2,n/2)-T.z;if(T.x+=Q,T.z+=C,N.x+=Q,N.z+=C,P&&Math.abs(T.y-s(T.x,T.z))>.03){u.copy(T).sub(N).normalize();let it=g(N,u);it&&it.distanceTo(N)>=t.minDistance&&T.copy(it),T.y=s(T.x,T.z)}x.copy(N).sub(T);let E=x.length();(E<t.minDistance||E>t.maxDistance)&&(E<1e-8&&x.set(0,1,0),N.copy(T).add(x.setLength(d(E,t.minDistance,t.maxDistance)))),v(N.x,N.z)&&!o(N.x,N.z)&&(N.y=Math.max(N.y,s(N.x,N.z)+a)),i.lookAt(T),i.updateMatrixWorld()}t.update=(...P)=>{p.copy(i.position);let T=h(...P);return A(!c()),T||p.distanceToSquared(i.position)>1e-10};function M(P,T){let N=_.getBoundingClientRect();i.updateMatrixWorld(),u.set((P-N.left)/N.width*2-1,1-(T-N.top)/N.height*2,1).unproject(i).sub(i.position).normalize(),t.zoomToCursor=!!g(i.position,u)}_.addEventListener("wheel",P=>M(P.clientX,P.clientY),{capture:!0,passive:!0});for(let P of["pointerdown","pointermove"])_.addEventListener(P,T=>{if(P==="pointerdown"&&T.pointerType==="mouse"&&T.button===1&&M(T.clientX,T.clientY),T.pointerType==="touch"&&!(P==="pointermove"&&!m.has(T.pointerId))&&(m.set(T.pointerId,{x:T.clientX,y:T.clientY}),m.size===2)){let[N,Q]=[...m.values()];M((N.x+Q.x)/2,(N.y+Q.y)/2)}},{capture:!0,passive:!0});for(let P of["pointerup","pointercancel","lostpointercapture"])_.addEventListener(P,T=>m.delete(T.pointerId),!0);function L({base:P,scale:T=1,heading:N,polar:Q}={}){P||A();let C=(P?.target||t.target).clone();x.copy(P?.pos||i.position).sub(C);let E=new Ms().setFromVector3(x);return E.radius=d(E.radius*T,t.minDistance,t.maxDistance),N!==void 0&&(E.theta=-N),Q!==void 0&&(E.phi=d(Q,t.minPolarAngle,t.maxPolarAngle)),{target:C,pos:new V().setFromSpherical(E).add(C),orbit:!0}}return{pose:L,constrain:A,groundPoint:g}}var Xo=class extends _i{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new xe(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},Wa=new V,Xg=new Un,qg=new Un,Yg=new V,$g=new V,iu=class{constructor(t={}){let e=this,n,s,r,a,o={objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:n,height:s}},this.render=function(m,_){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),Xg.copy(_.matrixWorldInverse),qg.multiplyMatrices(_.projectionMatrix,Xg),h(m,m,_),x(m)},this.setSize=function(m,_){n=m,s=_,r=n/2,a=s/2,c.style.width=m+"px",c.style.height=_+"px"};function h(m,_,v){if(m.isCSS2DObject){Wa.setFromMatrixPosition(m.matrixWorld),Wa.applyMatrix4(qg);let d=m.visible===!0&&Wa.z>=-1&&Wa.z<=1&&m.layers.test(v.layers)===!0;if(m.element.style.display=d===!0?"":"none",d===!0){m.onBeforeRender(e,_,v);let A=m.element;A.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(Wa.x*r+r)+"px,"+(-Wa.y*a+a)+"px)",A.parentNode!==c&&c.appendChild(A),m.onAfterRender(e,_,v)}let g={distanceToCameraSquared:u(v,m)};o.objects.set(m,g)}for(let d=0,g=m.children.length;d<g;d++)h(m.children[d],_,v)}function u(m,_){return Yg.setFromMatrixPosition(m.matrixWorld),$g.setFromMatrixPosition(_.matrixWorld),Yg.distanceToSquared($g)}function p(m){let _=[];return m.traverse(function(v){v.isCSS2DObject&&_.push(v)}),_}function x(m){let _=p(m).sort(function(d,g){if(d.renderOrder!==g.renderOrder)return g.renderOrder-d.renderOrder;let A=o.objects.get(d).distanceToCameraSquared,M=o.objects.get(g).distanceToCameraSquared;return A-M}),v=_.length;for(let d=0,g=_.length;d<g;d++)_[d].element.style.zIndex=v-d}}};function Zg(){let i=document.querySelector("#gesture-tour"),t=document.querySelector("#tour-open"),e=document.querySelector("#tour-skip"),n=[...i.querySelectorAll(".tour-step")],s=[...i.querySelectorAll(".tour-progress i")],r=matchMedia("(prefers-reduced-motion:reduce)"),a=[],o;function c(){a.forEach(clearTimeout),a=[],cancelAnimationFrame(o)}function h(x){n.forEach((m,_)=>{m.classList.toggle("active",_===x),m.setAttribute("aria-hidden",String(_!==x)),s[_].classList.toggle("active",_===x)})}function u(){c(),i.classList.remove("show"),i.contains(document.activeElement)&&t.focus({preventScroll:!0}),a.push(setTimeout(()=>{i.hidden=!0},r.matches?0:600))}function p(){c(),i.classList.remove("show"),n.forEach(x=>x.classList.remove("active")),i.hidden=!1,i.offsetWidth,h(0),o=requestAnimationFrame(()=>i.classList.add("show")),a.push(setTimeout(()=>h(1),3800)),a.push(setTimeout(()=>h(2),6500)),a.push(setTimeout(u,9300))}return t.addEventListener("click",p),e.addEventListener("click",u),document.addEventListener("keydown",x=>{x.key==="Escape"&&!i.hidden&&u()}),document.addEventListener("pointerdown",x=>{!i.hidden&&x.target instanceof Element&&!x.target.closest("#gesture-tour,#tour-open")&&u()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&u()}),{start:p,stop:u}}var Jg=new ts,su=new V,Xa=class extends Xh{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Qe(t,3)),this.setAttribute("uv",new Qe(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Vo(e,6,1);return this.setAttribute("instanceStart",new ir(n,3,0)),this.setAttribute("instanceEnd",new ir(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Vo(e,6,1);return this.setAttribute("instanceColorStart",new ir(n,3,0)),this.setAttribute("instanceColorEnd",new ir(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Bh(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Jg.setFromBufferAttribute(e),this.boundingBox.union(Jg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)su.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(su)),su.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(su));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new xe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};hs.line={uniforms:Kh.merge([Ae.common,Ae.fog,Ae.line]),vertexShader:`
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
		`};var co=class extends nr{constructor(t){super({type:"LineMaterial",uniforms:Kh.clone(hs.line.uniforms),vertexShader:hs.line.vertexShader,fragmentShader:hs.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var jg=new V,Kg=new V,qi=new Bn,Yi=new Bn,xr=new Bn,Wd=new V,Xd=new Un,$i=new Yh,Qg=new V,ru=new ts,ou=new vs,yr=new Bn,_r,qo;function t1(i,t,e){return yr.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),yr.multiplyScalar(1/yr.w),yr.x=qo/e.width,yr.y=qo/e.height,yr.applyMatrix4(i.projectionMatrixInverse),yr.multiplyScalar(1/yr.w),Math.abs(Math.max(yr.x,yr.y))}function YS(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,c=a;o<c;o++){$i.start.fromBufferAttribute(s,o),$i.end.fromBufferAttribute(r,o),$i.applyMatrix4(e);let h=new V,u=new V;_r.distanceSqToSegment($i.start,$i.end,u,h),u.distanceTo(h)<qo*.5&&t.push({point:u,pointOnLine:h,distance:_r.origin.distanceTo(u),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function $S(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,c=o.attributes.instanceStart,h=o.attributes.instanceEnd,u=Math.min(o.instanceCount,c.count),p=-t.near;_r.at(1,xr),xr.w=1,xr.applyMatrix4(t.matrixWorldInverse),xr.applyMatrix4(n),xr.multiplyScalar(1/xr.w),xr.x*=r.x/2,xr.y*=r.y/2,xr.z=0,Wd.copy(xr),Xd.multiplyMatrices(t.matrixWorldInverse,a);for(let x=0,m=u;x<m;x++){if(qi.fromBufferAttribute(c,x),Yi.fromBufferAttribute(h,x),qi.w=1,Yi.w=1,qi.applyMatrix4(Xd),Yi.applyMatrix4(Xd),qi.z>p&&Yi.z>p)continue;if(qi.z>p){let M=qi.z-Yi.z,L=(qi.z-p)/M;qi.lerp(Yi,L)}else if(Yi.z>p){let M=Yi.z-qi.z,L=(Yi.z-p)/M;Yi.lerp(qi,L)}qi.applyMatrix4(n),Yi.applyMatrix4(n),qi.multiplyScalar(1/qi.w),Yi.multiplyScalar(1/Yi.w),qi.x*=r.x/2,qi.y*=r.y/2,Yi.x*=r.x/2,Yi.y*=r.y/2,$i.start.copy(qi),$i.start.z=0,$i.end.copy(Yi),$i.end.z=0;let v=$i.closestPointToPointParameter(Wd,!0);$i.at(v,Qg);let d=jh.lerp(qi.z,Yi.z,v),g=d>=-1&&d<=1,A=Wd.distanceTo(Qg)<qo*.5;if(g&&A){$i.start.fromBufferAttribute(c,x),$i.end.fromBufferAttribute(h,x),$i.start.applyMatrix4(a),$i.end.applyMatrix4(a);let M=new V,L=new V;_r.distanceSqToSegment($i.start,$i.end,L,M),e.push({point:L,pointOnLine:M,distance:_r.origin.distanceTo(L),object:i,face:null,faceIndex:x,uv:null,uv1:null})}}}var au=class extends Je{constructor(t=new Xa,e=new co({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,c=e.count;a<c;a++,o+=2)jg.fromBufferAttribute(e,a),Kg.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+jg.distanceTo(Kg);let r=new Vo(s,2,1);return t.setAttribute("instanceDistanceStart",new ir(r,1,0)),t.setAttribute("instanceDistanceEnd",new ir(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;_r=t.ray;let a=this.matrixWorld,o=this.geometry,c=this.material;qo=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),ou.copy(o.boundingSphere).applyMatrix4(a);let h;if(n)h=qo*.5;else{let p=Math.max(s.near,ou.distanceToPoint(_r.origin));h=t1(s,p,c.resolution)}if(ou.radius+=h,_r.intersectsSphere(ou)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ru.copy(o.boundingBox).applyMatrix4(a);let u;if(n)u=qo*.5;else{let p=Math.max(s.near,ru.distanceToPoint(_r.origin));u=t1(s,p,c.resolution)}ru.expandByScalar(u),_r.intersectsBox(ru)!==!1&&(n?YS(this,e):$S(this,s,e))}};var qa=class extends Xa{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var lu=class extends au{constructor(t=new qa,e=new co({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function ho(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Rn,h=0;for(let u=0;u<i.length;++u){let p=i[u],x=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in p.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(p.attributes[m]),x++}if(x!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in p.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(p.morphAttributes[m])}if(t){let m;if(e)m=p.index.count;else if(p.attributes.position!==void 0)m=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,u),h+=m}}if(e){let u=0,p=[];for(let x=0;x<i.length;++x){let m=i[x].index;for(let _=0;_<m.count;++_)p.push(m.getX(_)+u);u+=i[x].attributes.position.count}c.setIndex(p)}for(let u in r){let p=e1(r[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,p)}for(let u in a){let p=a[u][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let x=0;x<p;++x){let m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][x]);let _=e1(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}return c}function e1(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let u=i[h];if(u.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.array.length}let a=new t(r),o=0;for(let h=0;h<i.length;++h)a.set(i[h].array,o),o+=i[h].array.length;let c=new Yn(a,e,n);return s!==void 0&&(c.gpuType=s),c}function n1(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),c={},h={},u=[],p=["getX","getY","getZ","getW"],x=["setX","setY","setZ","setW"];for(let A=0,M=o.length;A<M;A++){let L=o[A],P=i.attributes[L];c[L]=new Yn(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);let T=i.morphAttributes[L];T&&(h[L]=new Yn(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized))}let m=t*.5,_=Math.log10(1/t),v=Math.pow(10,_),d=m*v;for(let A=0;A<r;A++){let M=n?n.getX(A):A,L="";for(let P=0,T=o.length;P<T;P++){let N=o[P],Q=i.getAttribute(N),C=Q.itemSize;for(let E=0;E<C;E++)L+=`${~~(Q[p[E]](M)*v+d)},`}if(L in e)u.push(e[L]);else{for(let P=0,T=o.length;P<T;P++){let N=o[P],Q=i.getAttribute(N),C=i.morphAttributes[N],E=Q.itemSize,it=c[N],ct=h[N];for(let Bt=0;Bt<E;Bt++){let J=p[Bt],ht=x[Bt];if(it[ht](a,Q[J](M)),C)for(let vt=0,Kt=C.length;vt<Kt;vt++)ct[vt][ht](a,C[vt][J](M))}}e[L]=a,u.push(a),a++}}let g=i.clone();for(let A in i.attributes){let M=c[A];if(g.setAttribute(A,new Yn(M.array.slice(0,a*M.itemSize),M.itemSize,M.normalized)),A in h)for(let L=0;L<h[A].length;L++){let P=h[A][L];g.morphAttributes[A][L]=new Yn(P.array.slice(0,a*P.itemSize),P.itemSize,P.normalized)}}return g.setIndex(u),g}var qd=new V(-.4,.85,.35).normalize();function cu(i,t,e=0,n=0,s=0){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.translate(e,n,s),r.computeVertexNormals();let a=new un(t),o=r.attributes.normal,c=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let u=.62+.38*Math.max(0,o.getX(h)*qd.x+o.getY(h)*qd.y+o.getZ(h)*qd.z);c[h*3]=a.r*u,c[h*3+1]=a.g*u,c[h*3+2]=a.b*u}return r.deleteAttribute("normal"),r.setAttribute("color",new Yn(c,3)),r}var ei=(i,t,e,n,s,r,a)=>cu(new bi(i,t,e),n,s,r,a),i1="#e2862b",ZS="#f0c8a0",JS="#3b4a63",jS="#7c5b3c",s1="#f3e6c4",Yo="#466266",o1="#943f2d",a1="#eee8d8",r1="#2e6fd0",KS="#7a4fc9",Yd="#26282a";function QS(i){let t=new An;t.add(new Je(ho([ei(.3,.36,.19,i1,0,.64,0),ei(.22,.27,.1,jS,0,.66,.14),ei(.08,.33,.1,"#d27a22",-.195,.625,0),ei(.08,.33,.1,"#d27a22",.195,.625,0),cu(new Xi(.115,8,6),ZS,0,.91,0),cu(new Wi(.17,.17,.025,10),s1,0,.975,0),cu(new Wi(.09,.11,.08,10),s1,0,1.02,0)]),i));let e=s=>{let r=new Je(ei(.11,.44,.13,JS,0,-.22,0),i);return r.position.set(s,.46,0),t.add(r),r},n=[e(-.075),e(.075)];return{group:t,px:34,real:1.65,base:[i1,1,1],box:[-.32,-1.12,.32,.22],swing(s){n[0].rotation.x=s*.55,n[1].rotation.x=-s*.55}}}function tE(i){let t=new An;return t.add(new Je(ho([ei(.34,.27,1,r1,0,.195,0),ei(.352,.1,.8,Yo,0,.255,.04),ei(.3,.11,.02,Yo,0,.25,-.505),ei(.26,.09,.02,Yo,0,.26,.505),ei(.351,.025,.98,"#f7f5ee",0,.13,0),ei(.28,.03,.86,"#d9e6f7",0,.345,.02),ei(.36,.1,.14,Yd,0,.06,-.32),ei(.36,.1,.14,Yd,0,.06,.32),ei(.05,.03,.01,"#ffe9a8",-.11,.12,-.505),ei(.05,.03,.01,"#ffe9a8",.11,.12,-.505)]),i)),{group:t,px:64,real:11,base:[r1,1.05,1.55],pitch:!0,box:[-.55,-.5,.55,.28]}}function eE(i){let t=new An;return t.add(new Je(ho([ei(.3,.3,.8,a1,0,.21,0),ei(.312,.12,.7,Yo,0,.25,0),ei(.26,.1,.012,Yo,0,.25,-.405),ei(.26,.1,.012,Yo,0,.25,.405),ei(.32,.05,.84,o1,0,.385,0),ei(.24,.06,.6,Yd,0,.03,0)]),i)),{group:t,px:64,real:13,base:[KS,.95,1.3],pitch:!0,box:[-.5,-.55,.5,.28]}}function nE(i){let t=new An;return t.add(new Je(ho([ei(.12,.07,.2,"#3e514c",0,-.035,0),ei(.035,.24,.035,"#594937",0,-.19,0),ei(.44,.38,.38,o1,0,-.5,0),ei(.452,.14,.392,Yo,0,-.46,0),ei(.36,.04,.32,a1,0,-.29,0)]),i)),{group:t,px:76,real:3.8,box:[-.3,-.12,.3,.72]}}function l1(i){let t=new An;t.visible=!1,t.renderOrder=1e6,i.add(t);let e=new us({vertexColors:!0,transparent:!0,fog:!1,toneMapped:!1}),n=new us({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),s=(d,g,A)=>{let M=new un(g),L=d.attributes.position.count,P=new Float32Array(L*4);for(let T=0;T<L;T++)P.set([M.r,M.g,M.b,A],T*4);return d.deleteAttribute("uv"),d.deleteAttribute("normal"),d.setAttribute("color",new Yn(P,4)),d},r=([d,g,A])=>new Je(ho([s(new Uh(.34,24),d,.32),s(new Oh(.34,.42,24),"#ffffff",.92)]).rotateX(-Math.PI/2).scale(g,1,A).translate(0,.005,0),n),a={walk:QS(e),bus:tE(e),funicular:eE(e),cable:nE(e)};for(let d of Object.values(a))d.group.rotation.order="YXZ",d.group.visible=!1,t.add(d.group),d.base&&d.group.add(r(d.base));let o=-1,c=d=>{let g=d.info.render.frame;g!==o&&(o=g,d.state.buffers.depth.setMask(!0),d.clearDepth())};t.traverse(d=>{d.isGroup?d.renderOrder=1e6:d.isMesh&&(d.onBeforeRender=c,d.renderOrder=d.material===e?1:0)});let h=null,u=0,p=null,x=0,m=0,_=0,v=new V;return{get visible(){return t.visible},get mode(){return h},show(d,g){d!==h&&(h&&(a[h].group.visible=!1),h=d,a[h].group.visible=!0,t.visible=!0,u=g)},hide(){h&&(a[h].group.visible=!1),t.visible=!1,h=null,p=null,m=0},update(d,g,A,M,L,P,T){if(!h)return;let N=a[h],Q=Math.min(1,(L-u)/320),C=Q<1?.35+.65*(1+2.2*(Q-1)**3+1.2*(Q-1)**2):1,E=Math.max(N.real,N.px/T);if(_=E*T,t.position.copy(d),t.scale.setScalar(E*C),g!==null)if(p===null)p=g;else{let it=Math.atan2(Math.sin(g-p),Math.cos(g-p));p+=it*Math.min(1,P*10)}m+=((M?1:0)-m)*Math.min(1,P*8),M&&(x+=P*Math.PI*2*2.3),N.group.rotation.set(N.pitch?Math.max(-.5,Math.min(.5,A)):0,-(p??0),h==="cable"?Math.sin(L/320)*.05*m:0),N.swing?.(Math.sin(x)*m)},screenBox(d,g,A){if(!t.visible||!h||(v.copy(t.position).project(d),v.z<-1||v.z>1))return null;let M=(v.x+1)/2*g,L=(1-v.y)/2*A,P=a[h].box,T=_;return[M+P[0]*T,L+P[1]*T,M+P[2]*T,L+P[3]*T]}}}var c1={walk:{name:"\u6B65\u884C",color:"#e2862b"},funicular:{name:"\u7F06\u8F66",color:"#7a4fc9"},cable:{name:"\u7D22\u9053",color:"#7a4fc9"},bus:{name:"\u666F\u4EA4\u8F66",color:"#2e6fd0"}},$d={walk:1,funicular:1.3,cable:1.6,bus:2.5},iE={walk:1,funicular:1.3,cable:1.6,bus:2.4},sE='<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-7.5L14 16v5M8 12l2-4.5 3-.5 2.5 3.5L18 11M10.5 7.8 9 13"/></svg>',rE='<svg viewBox="0 0 24 24"><path d="M3 5.5 21 3M12 4.3V8M6.5 8h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16.5v-7A1.5 1.5 0 0 1 6.5 8zM5 12.5h14"/></svg>',oE='<svg viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="15" rx="2.5"/><path d="M4.5 11h15M8 18.5V21M16 18.5V21"/><circle cx="8.5" cy="15" r=".9"/><circle cx="15.5" cy="15" r=".9"/></svg>',Zd='<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',h1='<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',aE='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',Ya=i=>i>=1e3?`${(i/1e3).toFixed(1)} \u516C\u91CC`:`${Math.round(i/10)*10} \u7C73`;function tn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function u1(i){let{routes:t,world:e,camera:n,controls:s,hAt:r,realH:a=nt=>nt,fly:o,pose:c,cancelFlight:h,openPanel:u,closeSheetsForRoute:p,onFrame:x,isMobile:m,visibleRect:_}=i,v=document.querySelector("#route-list"),d=document.querySelector("#route-detail"),g=document.querySelector("#route-hud"),A=g.querySelector(".rh-stops"),M=g.querySelector(".rh-bar i"),L=new An;L.renderOrder=5,e.add(L);let P=[],T=null,N=[],Q=[],C=null,E=null,it=-1,ct=null,Bt=()=>{clearTimeout(ct),ct=null};function J(nt){let mt=nt.pts,Jt=[],pe=nt.mode==="cable"?22:2.6,Zt=r(...mt[0])+pe,ut=r(...mt.at(-1))+pe,G=0,Tt=[];for(let ie=1;ie<mt.length;ie++){let ce=Math.hypot(mt[ie][0]-mt[ie-1][0],mt[ie][1]-mt[ie-1][1]);Tt.push(ce),G+=ce}let $t=0;for(let ie=0;ie<mt.length;ie++)if(ie>0){let[ce,De]=mt[ie-1],[te,Ie]=mt[ie],He=Tt[ie-1],Fe=Math.max(1,Math.ceil(He/6));for(let sn=1;sn<=Fe;sn++){let mn=sn/Fe,dn=ce+(te-ce)*mn,Pn=De+(Ie-De)*mn,Tn=$t+He*mn,Gn=r(dn,Pn)+2.6,di=nt.mode==="cable"?Math.max(Gn+12,Zt+(ut-Zt)*(Tn/G)):Gn;Jt.push(new V(dn,di,Pn))}$t+=He}else Jt.push(new V(mt[0][0],nt.mode==="cable"?Zt:r(...mt[0])+2.6,mt[0][1]));return Jt}function ht(nt,mt,Jt,pe={}){let Zt=new qa;Zt.setPositions(nt.flatMap(Tt=>[Tt.x,Tt.y,Tt.z]));let ut=new co({color:mt,linewidth:Jt,transparent:!0,opacity:pe.opacity??1,depthTest:pe.depthTest??!0,depthWrite:!1,dashed:!!pe.dashed,dashSize:9,gapSize:7});ut.resolution.set(innerWidth,innerHeight),P.push(ut);let G=new lu(Zt,ut);return pe.dashed&&G.computeLineDistances(),G.renderOrder=pe.order??5,G.frustumCulled=!1,L.add(G),G}addEventListener("resize",()=>{for(let nt of P)nt.resolution.set(innerWidth,innerHeight)});function vt(nt){Kt();let mt=[];nt.legs.forEach((Zt,ut)=>Zt.parts.forEach(G=>{let Tt=c1[G.mode].color,$t=G.mode!=="walk",ie=G.segments||[{pts:G.pts,estimated:!1}];for(let ce of ie){let De=J({...G,pts:ce.pts}),te=ce.estimated,Ie={dashed:$t||te};ht(De,Tt,4,{...Ie,depthTest:!1,opacity:.38,order:4}),ht(De,"#ffffff",8.5,{...Ie,order:5}),ht(De,Tt,5,{...Ie,opacity:te?.75:1,order:6});for(let He of De)mt.push({p:He,mode:G.mode,leg:ut})}}));let Jt=new Map;nt.stops.forEach((Zt,ut)=>{Jt.has(Zt.place)||Jt.set(Zt.place,{s:Zt,idx:[]}),Jt.get(Zt.place).idx.push(ut)});let pe=nt.stops.length-1;for(let{s:Zt,idx:ut}of Jt.values()){let G=tn("div","maplabel route-stop"+(ut.includes(0)?" start":ut.includes(pe)?" end":"")),Tt=tn("button"),$t=tn("span","rs-name",Zt.n);Tt.type="button",Tt.title=Zt.n,Tt.tabIndex=-1,Tt.append(tn("span","rs-num"+(ut.length>1?" multi":""),ut.map(De=>De+1).join("\xB7")),$t),Tt.onclick=()=>Pe(ut[0]);let ie=tn("i");G.append(Tt,ie);let ce=new Xo(G);ce.center.set(.5,1),ce.position.set(Zt.x,r(Zt.x,Zt.z)+9,Zt.z),L.add(ce);for(let De of ut)N[De]=G;Q.push({box:G,b:Tt,name:$t,stem:ie,label:ce,lift:0,rank:ut.includes(0)||ut.includes(pe)?1:2+ut[0]/100})}Ot="",C=ue(nt,mt),document.body.classList.add("route-on")}function Kt(){for(let nt of[...L.children])L.remove(nt),nt.isLine2&&(nt.geometry.dispose(),nt.material.dispose()),nt.isCSS2DObject&&nt.element.remove();P.length=0,N=[],Q=[],C=null,document.body.classList.remove("route-on")}let Ot="",Gt=0,zt=null,jt=[],be=-1e9,Pt=new V;function oe(nt){if(!Q.length)return!1;n.updateMatrixWorld();let mt=n.matrixWorld.elements.map(te=>te.toFixed(1)).join()+n.projectionMatrix.elements.join()+innerWidth+"x"+innerHeight+":"+it+":"+(K.mode??"");if(mt===Ot&&nt-Gt<500)return!1;(!zt||nt-be>=500)&&(zt=_(),jt=i.covers?.()??[],be=nt),Ot=mt,Gt=nt;let Jt=zt,pe=innerWidth,Zt=innerHeight,ut=[],G=[],Tt=N[it],$t=(te,Ie)=>Ie.some(He=>te[0]<He[2]&&te[2]>He[0]&&te[1]<He[3]&&te[3]>He[1]),ie=(te,Ie)=>[te[0]+Ie,te[1]+Ie,te[2]-Ie,te[3]-Ie],ce=[...Q].sort((te,Ie)=>(Ie.box===Tt)-(te.box===Tt)||te.rank-Ie.rank),De=K.screenBox(n,pe,Zt);De&&ut.push(De);for(let te of ce){!te.bh&&te.b.offsetHeight&&(te.bw=te.b.offsetWidth,te.bh=te.b.offsetHeight,te.h=te.box.offsetHeight-te.lift,te.nw=te.name.offsetWidth,te.nh=te.name.offsetHeight),te.label.getWorldPosition(Pt).project(n),te.on=Pt.z>-1&&Pt.z<1;let Ie=te.bw||26,He=te.bh||26,Fe=(Pt.x+1)/2*pe,sn=(1-Pt.y)/2*Zt-(te.h||36)+He/2,mn=Pn=>[Fe-Ie/2,sn-Pn-He/2,Fe+Ie/2,sn-Pn+He/2],dn=0;if(te.on){let Pn=mn(0),Tn=ut.filter(di=>$t(ie(Pn,6),[di])),Gn=Tn.length?Math.max(...Tn.map(di=>Pn[3]-di[1]+2)):0;Gn&&Gn<=2*He+6&&mn(Gn)[1]>=Jt.top&&!$t(ie(mn(Gn),4),ut)&&!$t(mn(Gn),jt)&&(dn=Math.round(Gn))}te.dot=mn(dn),te.on&&ut.push(te.dot),te.stemBox=te.on?[Fe-4,te.dot[3],Fe+4,(1-Pt.y)/2*Zt+5]:null,te.stemBox&&G.push(te.stemBox),dn!==te.lift&&(te.lift=dn,te.stem.style.height=dn?`${10+dn}px`:""),te.box.classList.toggle("veiled",!!De&&te.on&&$t([Fe-4,te.dot[3],Fe+4,(1-Pt.y)/2*Zt+6],[De]))}for(let te of ce){let Ie=0;if(te.on){let He=te.nw||[...te.name.textContent].length*12+20,Fe=te.nh||22,[sn,mn,dn,Pn]=te.dot,Tn=(mn+Pn)/2,Gn=[[dn+3,Tn-Fe/2,dn+3+He,Tn+Fe/2],[sn-3-He,Tn-Fe/2,sn-3,Tn+Fe/2]],di=En=>En[0]>=Jt.left+4&&En[2]<=Jt.right-4&&En[1]>=Jt.top+2&&En[3]<=Jt.bottom-2,is=G.filter(En=>En!==te.stemBox),ss=En=>di(En)&&!$t(En,jt),Nn=Gn.findIndex(En=>ss(En)&&!$t(En,ut)&&!$t(En,is));Nn<0&&te.box===Tt&&(Nn=Gn.findIndex(En=>ss(En)&&!(De&&$t(En,[De]))),Nn<0&&(Nn=Gn.findIndex(ss)),Nn<0&&(Nn=Gn.findIndex(di)),Nn<0&&(Nn=Math.max(0,Gn.findIndex(En=>En[0]>=0&&En[2]<=pe)))),Nn>=0&&(Ie=Nn?-1:1,ut.push(Gn[Nn]))}te.box.classList.toggle("named",Ie!==0),te.box.classList.toggle("flip",Ie===-1)}return!0}function ue(nt,mt){let Jt=[],pe=[],Zt=[],ut=0;mt.forEach((ie,ce)=>{ce&&(ut+=ie.p.distanceTo(mt[ce-1].p)/$d[ie.mode]),Jt.push(ie.p),pe.push(ut),Zt.push(ie.mode)});let G=nt.stops.map((ie,ce)=>{if(ce===0)return 0;let De=0,te=1/0,Ie=mt.findLastIndex(He=>He.leg===ce-1);for(let He=Math.max(0,Ie-40);He<=Ie;He++){let Fe=Math.hypot(Jt[He].x-ie.x,Jt[He].z-ie.z);Fe<te&&(te=Fe,De=He)}return pe[De]}),Tt=nt.legs.map((ie,ce)=>pe[mt.findLastIndex(De=>De.leg===ce)]),$t=[];for(let ie=1;ie<mt.length;ie++)mt[ie].mode!==mt[ie-1].mode&&mt[ie].leg===mt[ie-1].leg&&$t.push(pe[ie-1]);return{pts:Jt,cum:pe,modes:Zt,total:ut,stopAt:G,legEnd:Tt,switches:$t}}function Se(nt,mt){let{pts:Jt,cum:pe}=nt,Zt=0,ut=pe.length-1;if(mt<=0)return Jt[0].clone();if(mt>=pe[ut])return Jt[ut].clone();for(;ut-Zt>1;){let Tt=Zt+ut>>1;pe[Tt]<=mt?Zt=Tt:ut=Tt}let G=(mt-pe[Zt])/Math.max(1e-6,pe[ut]-pe[Zt]);return Jt[Zt].clone().lerp(Jt[ut],G)}function Te(nt,mt){let{cum:Jt,modes:pe}=nt,Zt=0,ut=Jt.length-1;if(mt>=Jt[ut])return pe[ut];for(;ut-Zt>1;){let G=Zt+ut>>1;Jt[G]<=mt?Zt=G:ut=G}return pe[ut]}function Ve(nt){let mt=[];nt.legs.forEach(Nn=>Nn.parts.forEach(En=>En.pts.forEach(([Zi,H],gt)=>{(gt%3===0||gt===En.pts.length-1)&&mt.push([Zi,H,8,0,0])}))),nt.stops.forEach(Nn=>mt.push([Nn.x,Nn.z,9,15,38]));let Jt=mt.length,pe=mt.reduce((Nn,En)=>Nn+En[0],0)/Jt,Zt=mt.reduce((Nn,En)=>Nn+En[1],0)/Jt,ut=0,G=0,Tt=0;for(let[Nn,En]of mt)ut+=(Nn-pe)**2,G+=(En-Zt)**2,Tt+=(Nn-pe)*(En-Zt);let $t=Math.atan2(2*Tt,ut-G)/2*180/Math.PI;for(;$t-25>90;)$t-=180;for(;25-$t>90;)$t+=180;let ie=52,ce=_(),De=innerWidth,te=innerHeight,Ie=22,He=16,Fe={w:ce.right-ce.left,h:ce.bottom-ce.top},sn=(ce.left+ce.right)/2+ce.shiftX,mn=(ce.top+ce.bottom)/2+ce.shiftY,dn=new Gi(43,De/te,1,6e4),Pn=new V,Tn=new V,Gn=new V,di=pe,is=Zt,ss=1600;for(let Nn=0;Nn<30;Nn++){let En=c(di,is,ss,$t,ie);dn.position.copy(En.pos),dn.lookAt(En.target),dn.updateMatrixWorld();let Zi=1/0,H=-1/0,gt=1/0,Ut=-1/0;for(let[on,fn,hn,an,kn]of mt){Pn.set(on,(r(on,fn)+hn)*e.scale.y,fn).project(dn);let Si=(Pn.x+1)/2*De,oi=(1-Pn.y)/2*te;Zi=Math.min(Zi,Si-an),H=Math.max(H,Si+an),gt=Math.min(gt,oi-kn),Ut=Math.max(Ut,oi)}let Ht=Math.max((H-Zi)/Math.max(80,Fe.w-2*Ie),(Ut-gt)/Math.max(60,Fe.h-2*He)),Lt=2*ss*Math.tan(43*Math.PI/360)/te,Ue=(Zi+H)/2-sn,We=(gt+Ut)/2-mn;Tn.setFromMatrixColumn(dn.matrixWorld,0).setY(0).normalize(),Gn.setFromMatrixColumn(dn.matrixWorld,2).negate().setY(0).normalize();let rn=Lt/Math.cos(ie*Math.PI/180);if(di+=(Tn.x*Ue*Lt-Gn.x*We*rn)*.85,is+=(Tn.z*Ue*Lt-Gn.z*We*rn)*.85,ss=Math.min(12e3,Math.max(250,ss*Math.min(1.8,Math.max(.55,Ht)))),Math.abs(Ht-1)<.01&&Math.abs(Ue)<2&&Math.abs(We)<2)break}return c(di,is,ss*1.06,$t,ie)}function je(){if(ze(),!T)return;let nt=Ve(T);o(nt,1500)}function Pe(nt){if(!T)return;ze();let mt=T.stops[nt];o(c(mt.x,mt.z,T.id==="tiantai-classic"?420:260,25,55),1300),Ye(nt)}function Ye(nt){it=nt;for(let mt of new Set(N))mt.classList.toggle("active",mt===N[nt]);d.querySelectorAll(".rs-stop").forEach(mt=>mt.classList.toggle("active",+mt.dataset.i===nt)),Me()}let K=l1(i.scene??e.parent??e),Ee={walk:"\u6B65\u884C",bus:"\u4E58\u666F\u4EA4\u8F66",funicular:"\u4E58\u7F06\u8F66",cable:"\u4E58\u7D22\u9053"},ee={bus:"\u666F\u4EA4\u8F66",funicular:"\u7F06\u8F66",cable:"\u7D22\u9053"},St=(nt,mt)=>mt==="walk"?`\u4E0B${nt==="bus"?"\u8F66":ee[nt]}\u6B65\u884C`:nt==="walk"?`\u4E58${ee[mt]}`:`\u6362\u4E58${ee[mt]}`;function ne(){if(!T||!C)return;Bt(),h(),p(),s.stopMotion?.();let nt=Math.min(50,Math.max(22,C.total/90)),mt=T.id==="tiantai-classic"?430:250;E??={s:0,speed:C.total/nt,pause:1.2,stop:0,heading:null,dist:mt,camDist:mt},E.paused=!1,Ye(E.stop),Me()}function ze(){Bt(),!(!E||E.paused)&&(E.paused=!0,Me())}function Le(nt){if(E.pause>0)E.pause-=nt,E.pause<=0&&(E.switching=!1);else{let Fe=E.s,sn=E.stop+1,mn=sn<C.stopAt.length?C.stopAt[sn]:1/0,dn=Math.min(C.total,Fe+E.speed*nt),Pn=C.switches.find(Tn=>Tn>Fe&&Tn<=dn&&Tn<mn);Pn!==void 0?(dn=Pn,E.pause=.8,E.switching=!0):dn>=mn&&(dn=mn,E.stop=sn,E.pause=1.1),E.s=dn,E.stop===sn&&Ye(sn)}let mt=Te(C,E.s),Jt=$d[mt];E.camDist+=(E.dist*iE[F()]-E.camDist)*Math.min(1,nt*.7);let pe=E.camDist/E.dist,Zt=Se(C,E.s),ut=Se(C,E.s+Math.min(160*(E.speed/90),400*pe/Jt)),G=Math.atan2(ut.x-Zt.x,-(ut.z-Zt.z));E.heading===null&&(E.heading=G);let Tt=G-E.heading;Tt=Math.atan2(Math.sin(Tt),Math.cos(Tt)),E.heading+=Tt*Math.min(1,nt*1.6/pe);let $t=Zt.y*e.scale.y,ie=57*Math.PI/180,ce=E.camDist,De=new V(Zt.x,$t,Zt.z),te=De.clone().add(new V(-Math.sin(E.heading)*ce*Math.sin(ie),ce*Math.cos(ie),Math.cos(E.heading)*ce*Math.sin(ie))),Ie=Math.min(1,nt*3.2*Jt/pe);s.target.lerp(De,Ie),n.position.lerp(te,Ie);let He=E.pause<=0&&E.stop+1<C.stopAt.length;He!==E.moving&&(E.moving=He,He&&(E.swapped=!1),Me()),kt(E.s/C.total),E.s>=C.total&&E.pause<=0&&(E=null,Ye(-1),Me(!0),ct=setTimeout(()=>{ct=null,u("routes"),d.scrollTop=0,je()},400))}function F(){let nt=E.stop,mt=T.legs[nt];return mt&&nt>0&&E.s<=C.legEnd[nt-1]?mt.parts[0].mode:Te(C,E.s)}let U=new V;function pt(nt,mt){let Jt=F();Jt!==E.mode&&(E.fromMode=E.mode,E.mode=Jt,E.swapped=!!E.fromMode,K.show(Jt,nt),Me());let pe=Se(C,E.s),Zt=r(pe.x,pe.z);U.set(pe.x,(Jt==="cable"?Math.max(pe.y,Zt+20):Zt+2.6)*e.scale.y,pe.z);let ut=10/$d[Jt],G=Se(C,Math.max(0,E.s-ut)),Tt=Se(C,Math.min(C.total,E.s+ut)),$t=Math.hypot(Tt.x-G.x,Tt.z-G.z),ie=$t>1?Math.atan2(Tt.x-G.x,-(Tt.z-G.z)):null,ce=$t>1?Math.atan2((Tt.y-G.y)*e.scale.y,$t):0,De=innerHeight/(2*Math.max(1,n.position.distanceTo(U))*Math.tan(43*Math.PI/360));K.update(U,ie,ce,!E.paused&&E.pause<=0,nt,mt,De)}x((nt,mt)=>{if(!E||!C){K.visible&&K.hide();return}let Jt=Math.min(mt,64)/1e3;E.paused||Le(Jt),E&&pt(nt,Jt)}),s.addEventListener("gesturestart",ze);function ge(nt){let mt=tn("button","route-card"+(nt.featured?" featured":""));return mt.type="button",mt.append(tn("span","rc-by",nt.by),tn("strong","",nt.name),tn("span","rc-meta",`${nt.duration} \xB7 \u6B65\u884C ${Ya(nt.walkM)} \xB7 \u722C\u5347 ${nt.climb} \u7C73`)),nt.fit&&mt.append(tn("span","rc-fit","\u9002\u5408\uFF1A"+nt.fit)),mt.append(tn("span","rc-path",nt.stops.map(Jt=>Jt.n).filter((Jt,pe,Zt)=>Zt.indexOf(Jt)===pe).join(" \u2192 "))),mt.onclick=()=>ke(nt.id),mt}function ye(){v.replaceChildren(...t.map(ge))}function de(nt){let mt=[],Jt=[],pe=[],Zt=0;nt.legs.forEach((Fe,sn)=>{pe.push({s:Zt,i:sn}),Fe.parts.forEach(mn=>{if(mn.mode==="bus")return;let dn=J(mn);dn.forEach((Pn,Tn)=>{(Tn||!mt.length)&&(mt.length&&(Zt+=Math.hypot(Pn.x-dn[Math.max(0,Tn-1)].x,Pn.z-dn[Math.max(0,Tn-1)].z)),mt.push(Zt),Jt.push(a(Pn.y-2.6)))})})}),pe.push({s:Zt,i:nt.stops.length-1});let ut=300,G=64,Tt=Math.min(...Jt),$t=Math.max(...Jt),ie=Math.max(40,$t-Tt),ce=Fe=>Fe/Math.max(1,Zt)*ut,De=Fe=>G-6-(Fe-Tt)/ie*(G-16),te=mt.map((Fe,sn)=>`${sn?"L":"M"}${ce(Fe).toFixed(1)} ${De(Jt[sn]).toFixed(1)}`).join(""),Ie=`<svg viewBox="0 0 ${ut} ${G}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-area" d="${te}L${ut} ${G}L0 ${G}Z"/><path class="pf-line" d="${te}"/>${pe.map(Fe=>{let sn=mt.findIndex(dn=>dn>=Fe.s),mn=De(Jt[Math.max(0,sn===-1?Jt.length-1:sn)]);return`<circle cx="${ce(Fe.s).toFixed(1)}" cy="${mn.toFixed(1)}" r="3"/>`}).join("")}</svg>`,He=tn("div","route-profile");return He.innerHTML=Ie,He.append(tn("span","pf-hi",`${Math.round($t)} \u7C73`),tn("span","pf-lo",`${Math.round(Tt)} \u7C73`),tn("span","pf-cap","\u6CBF\u9014\u6D77\u62D4")),He}function qe(nt){let mt=nt.parts.map(ut=>ut.mode==="walk"?`\u6B65\u884C${nt.minutesBy!=="\u4F30\u7B97"&&nt.parts.length===1?"\u7EA6 "+nt.minutes:"\u7EA6 "+ut.minutes} \u5206\u949F \xB7 ${Ya(ut.m)}${ut.up>=15?` \xB7 \u4E0A\u5761 ${ut.up} \u7C73`:ut.down>=15?` \xB7 \u4E0B\u5761 ${ut.down} \u7C73`:""}`:ut.mode==="bus"?`\u5750${ut.line}\u7EA6 ${ut.minutes} \u5206\u949F \xB7 ${Ya(ut.m)}`:`\u5750${ut.line}\u7EA6 ${ut.minutes} \u5206\u949F`),Jt=nt.parts.flatMap(ut=>ut.segments||[]).filter(ut=>ut.estimated).reduce((ut,G)=>ut+G.m,0),pe=nt.parts.at(-1)?.segments?.at(-1),Zt=pe?.estimated?pe.m:0;return mt.join("\uFF0C\u518D")+(Jt>=1?` \xB7 \u542B\u7EA6 ${Ya(Jt)}\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF08\u672A\u6838\u5B9E\u901A\u884C${Zt>=10?`\uFF0C\u672B\u6BB5\u7EA6 ${Ya(Zt)}`:""}\uFF09`:"")}function Re(nt){let mt=nt.parts.find(Jt=>Jt.mode!=="walk")?.mode;return mt==="bus"?oE:mt?rE:sE}function re(nt){d.replaceChildren();let mt=tn("div","route-top"),Jt=tn("button","route-back","\u5168\u90E8\u8DEF\u7EBF");Jt.type="button",Jt.onclick=ln,mt.append(Jt,tn("span","rc-by",nt.by));let pe=tn("div","route-stats"),Zt=nt.walkMinutes>=60?`\u7EA6 ${(nt.walkMinutes/60).toFixed(1)} \u5C0F\u65F6`:`\u7EA6 ${nt.walkMinutes} \u5206\u949F`;for(let[Ie,He]of[[nt.duration,"\u5168\u7A0B"],[Ya(nt.walkM),"\u6B65\u884C"],[Zt,"\u6B65\u884C\u7528\u65F6"],[`${nt.climb} \u7C73`,"\u7D2F\u8BA1\u722C\u5347"]]){let Fe=tn("span");Fe.append(tn("b","",Ie),tn("small","",He)),pe.append(Fe)}let ut=tn("div","route-actions"),G=tn("button","btn primary route-play");G.type="button",G.innerHTML=Zd,G.append("\u8DEF\u7EBF\u9884\u6F14"),G.onclick=()=>E&&!E.paused?ze():ne();let Tt=tn("button","btn ghost");Tt.type="button",Tt.innerHTML=aE,Tt.append("\u770B\u5168\u7A0B"),Tt.onclick=je,ut.append(G,Tt);let $t=tn("ol","route-steps");nt.stops.forEach((Ie,He)=>{let Fe=tn("li","rs-stop");Fe.dataset.i=He;let sn=tn("button");sn.type="button",sn.onclick=()=>Pe(He),sn.append(tn("span","rs-num",String(He+1)),tn("strong","",Ie.n)),Ie.note&&sn.append(tn("small","",Ie.note)),Fe.append(sn),$t.append(Fe);let mn=nt.legs[He];if(mn){let dn=tn("li","rs-leg"),Pn=tn("span","rs-icon");Pn.innerHTML=Re(mn);let Tn=tn("span","rs-leg-text",qe(mn));mn.note&&Tn.append(tn("em","",mn.note)),dn.append(Pn,Tn),$t.append(dn)}});let ie=tn("ul","route-tips");for(let Ie of nt.tips)ie.append(tn("li","",Ie));let ce=tn("details","more");ce.append(tn("summary","","\u8D44\u6599\u4E0E\u4F9D\u636E")),ce.append(tn("p","","\u7EBF\u8DEF\u6CBF\u5730\u56FE\u4E0A\u7684\u6B65\u9053\u3001\u53F0\u9636\u548C\u8857\u9053\u7ED8\u5236\uFF1B\u5730\u56FE\u7F3A\u5931\u5904\u3001\u70B9\u4F4D\u5230\u8DEF\u7F51\u3001\u7A7F\u8FC7\u5E7F\u573A\u548C\u5317\u95E8\u95E8\u697C\u7B49\u5F3A\u5236\u8FDE\u63A5\u6BB5\u6309\u76F4\u7EBF\u793A\u610F\uFF08\u865A\u7EBF\uFF09\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6216\u5DF2\u6838\u5B9E\u53EF\u901A\u884C\u9053\u8DEF\uFF0C\u8BF7\u4EE5\u73B0\u573A\u9053\u8DEF\u4E3A\u51C6\u3002\u6B65\u884C\u65F6\u95F4\u6309\u8DDD\u79BB\u548C\u5761\u5EA6\u4F30\u7B97\uFF08\u53F0\u9636\u7528\u65F6\u589E\u52A0\u4E09\u6210\uFF09\uFF0C\u6BCF\u4E2A\u4EBA\u5FEB\u6162\u4E0D\u540C\uFF1B\u6807\u201C\u4E1A\u4E3B\u63D0\u4F9B\u201D\u7684\u4E3A\u5C45\u4E4B\u6797\u4E1A\u4E3B\u7ED9\u51FA\u7684\u65F6\u95F4\u3002\u7F06\u8F66\u3001\u7D22\u9053\u548C\u666F\u4EA4\u8F66\u7684\u4E58\u5750\u65F6\u95F4\u6309\u7EBF\u8DEF\u957F\u5EA6\u4F30\u7B97\uFF0C\u4E0D\u542B\u6392\u961F\u3002\u5F00\u653E\u548C\u8FD0\u884C\u65F6\u95F4\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6\u3002"));let De=tn("div","links");for(let Ie of nt.sources)if(Ie.url){let He=tn("a","",Ie.name);He.href=Ie.url,He.target="_blank",He.rel="noopener",De.append(He)}else De.append(tn("span","",Ie.name));ce.append(De);let te=tn("p","route-summary route-legend","\u6A59\u8272\u5B9E\u7EBF\uFF1A\u5730\u56FE\u6B65\u9053\uFF1B\u6A59\u8272\u865A\u7EBF\uFF1A\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF0C\u672A\u6838\u5B9E\u53EF\u901A\u884C\uFF1B\u84DD\uFF0F\u7D2B\u865A\u7EBF\uFF1A\u4E58\u8F66\u6BB5\uFF08\u5176\u4E2D\u76F4\u7EBF\u63A5\u9A73\u89C1\u884C\u7A0B\u63D0\u793A\uFF09\u3002");d.append(mt,tn("h3","route-title",nt.name),pe,ut,te,tn("p","route-summary",nt.summary),de(nt),$t,tn("h4","","\u51FA\u53D1\u524D\u770B\u770B"),ie,ce),d.scrollTop=0}function ke(nt){let mt=t.find(pe=>pe.id===nt);if(!mt)return;ze(),E=null,T=mt,it=-1,u("routes"),v.hidden=!0,d.hidden=!1,re(mt),vt(mt),gn(mt),j="",Me();let Jt=Ve(mt);o(Jt,1600),d.focus?.({preventScroll:!0})}function ln(){let nt=T,mt=d.contains(document.activeElement);ze(),h(),E=null,T=null,Kt(),A.replaceChildren(),d.hidden=!0,v.hidden=!1,Me(),mt&&nt&&v.children[t.indexOf(nt)]?.focus?.({preventScroll:!0})}function fe(nt){let mt=nt.parts.find(Jt=>Jt.mode!=="walk");return`${mt?c1[mt.mode].name:"\u6B65\u884C"} ${nt.minutes} \u5206\u949F`}function gn(nt){A.replaceChildren(),nt.stops.forEach((mt,Jt)=>{let pe=tn("li","rh-stop"+(Jt===0?" start":Jt===nt.stops.length-1?" end":""));pe.dataset.i=Jt;let Zt=tn("button");Zt.type="button",Zt.onclick=()=>Pe(Jt),Zt.append(tn("span","rs-num",String(Jt+1)),tn("span","rh-name",mt.n)),pe.append(Zt),A.append(pe);let ut=nt.legs[Jt];if(ut){let G=tn("li","rh-leg");G.dataset.i=Jt;let Tt=tn("span","rs-icon");Tt.innerHTML=Re(ut),G.append(Tt,tn("span","",fe(ut))),A.append(G)}})}let j="";function kt(nt){M.style.transform=`scaleX(${Math.max(0,Math.min(1,nt)).toFixed(4)})`}function Me(nt){i.onPlaybackChange?.();let mt=!!E&&!E.paused,Jt=mt?"\u6682\u505C\u9884\u6F14":E?"\u7EE7\u7EED\u9884\u6F14":"\u8DEF\u7EBF\u9884\u6F14",pe=d.querySelector(".route-play");if(pe&&(pe.innerHTML=mt?h1:Zd,pe.append(Jt)),!T){g.hidden=!0;return}let Zt=T.stops.length,ut=E?E.stop:it,G=!!E?.moving,Tt=T.stops[Math.max(0,ut)],$t=T.stops[ut+1];g.querySelector("b").textContent=T.short;let ie=(te,Ie,He)=>{let Fe=tn("span","rh-where",te),sn=Ie?He?[tn("span","rh-note",Ie),Fe]:[Fe,tn("span","rh-note",Ie)]:[Fe];E?.paused&&sn.unshift(tn("span","rh-note","\u5DF2\u6682\u505C \xB7\xA0")),g.querySelector("small").replaceChildren(...sn)};E?G&&$t?ie(`${Ee[E.mode]??"\u6B63\u5728"}\u524D\u5F80 ${$t.n}`):E.switching&&$t?ie(`\xA0\xB7 \u524D\u5F80 ${$t.n}`,St(E.fromMode,E.mode),!0):ie(ut===0?`\u4ECE ${Tt.n} \u51FA\u53D1`:`${ut+1}/${Zt} \u5230\u8FBE ${Tt.n}`,E.swapped?`\xA0\xB7 ${St(E.fromMode,E.mode)}`:""):ie(ut>=0?`${ut+1}/${Zt} \xB7 ${Tt.n}`:nt?"\u9884\u6F14\u5B8C\u6BD5 \xB7 \u53EF\u518D\u770B\u4E00\u6B21":`${Zt} \u7AD9 \xB7 ${T.duration} \xB7 \u70B9 \u25B6 \u5F00\u59CB\u9884\u6F14`);let ce=g.querySelector(".rh-play");ce.innerHTML=mt?h1:Zd,ce.setAttribute("aria-label",Jt),g.hidden=!1,g.classList.toggle("playing",mt),g.classList.toggle("live",!!E);for(let te of A.children){let Ie=+te.dataset.i,He=te.classList.contains("rh-stop");te.classList.toggle("done",!!nt||Ie<ut),He?(te.classList.toggle("current",Ie===ut),te.classList.toggle("next",!!E&&Ie===ut+1)):te.classList.toggle("moving",G&&Ie===ut)}kt(E?E.s/C.total:nt?1:ut>=0&&C?C.stopAt[ut]/C.total:0);let De=`${T.id}:${ut}:${!!E}`;if(De!==j&&g.offsetParent){j=De;let te=A.querySelector(`.rh-stop[data-i="${Math.max(0,ut)}"]`);if(te){let Ie=parseFloat(globalThis.getComputedStyle?.(A).paddingLeft??12);A.scrollTo?.({left:Math.max(0,te.offsetLeft-Ie),behavior:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}}return g.querySelector(".rh-play").onclick=()=>E&&!E.paused?ze():ne(),g.querySelector(".rh-list").onclick=()=>{ze(),u("routes")},g.querySelector(".rh-close").onclick=ln,addEventListener("keydown",nt=>{nt.key==="Escape"&&E&&ze()}),ye(),{open:ke,close:ln,stopPreview:ze,startPreview:ne,updateLabels:oe,get labelObjects(){return Q.map(nt=>nt.label)},get active(){return T},get previewing(){return!!E&&!E.paused},get canResume(){return!!E?.paused}}}var lE={\u53F2\u6599:"history",\u4FE1\u4EF0:"belief",\u4F20\u8BF4:"legend",\u5EFA\u7B51:"building",\u5730\u8C8C:"building",\u63D0\u793A:"tip"};function $n(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Jd(i){return $n("span","kind k-"+(lE[i]||"tip"),i)}var cE=i=>/^1\d{10}$/.test(i)?`${i.slice(0,3)} ${i.slice(3,7)} ${i.slice(7)}`:i;function f1(i){let t=$n("p","guide-src");return t.append($n("span","","\u6765\u6E90\uFF1A")),i.forEach((e,n)=>{let s=$n("a","",e.name);s.href=e.url,s.target="_blank",s.rel="noopener",t.append(s),n<i.length-1&&t.append("\uFF1B")}),t}function d1(i){let t=$n("dl","guide-rows");for(let[e,n]of i)t.append($n("dt","",e),$n("dd","",n));return t}function p1(i,t){let e=i.guide;if(!e){t.replaceChildren($n("p","empty","\u6E38\u89C8\u987B\u77E5\u6682\u65F6\u6CA1\u6709\u52A0\u8F7D\uFF0C\u5237\u65B0\u9875\u9762\u518D\u8BD5\u3002"));return}t.replaceChildren($n("p","guide-intro",`\u51FA\u53D1\u524D\u770B\u770B \xB7 \u5B98\u65B9\u8D44\u6599 ${e.verified} \u6838\u9A8C`));for(let r of e.sections){let a=$n("details","guide-sec"),o=$n("summary"),c=$n("div","guide-body");a.dataset.id=r.id,o.append($n("b","",r.title),$n("small","",r.teaser)),a.append(o,c);for(let[h,u]of r.paras||[]){let p=$n("p","story");p.append(Jd(h),u),c.append(p)}if(r.rows?.length&&c.append(d1(r.rows)),r.transitHours&&i.transit&&c.append($n("h4","","\u8FD0\u8425\u65F6\u95F4"),d1([...i.transit.routes.map(h=>[h.name,h.hours]),...i.transit.cableways.map(h=>[h.name,h.hours+(h.phone?` \xB7 \u54A8\u8BE2 ${h.phone}`:"")])])),r.items?.length){let h=$n("ul","guide-list");for(let u of r.items)h.append($n("li","",u));c.append(h)}if(r.phones?.length){let h=$n("ul","guide-phones");for(let[u,p,x]of r.phones){let m=$n("li"),_=$n("span","nums");for(let v of p){let d=$n("a","",cE(v));d.href="tel:"+v.replace(/\D/g,""),_.append(d)}m.append($n("span","who",u),_),x&&m.append($n("small","",x)),h.append(m)}c.append(h)}r.note&&c.append($n("p","guide-note",r.note)),r.sources?.length&&c.append(f1(r.sources)),t.append(a)}let n=$n("div","guide-data");n.append(f1([{name:"\xA9 OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},{name:"Overture Maps Foundation",url:"https://docs.overturemaps.org/attribution/"}]));let s=$n("button","","\u5730\u56FE\u6570\u636E\u6765\u6E90\u4E0E\u7CBE\u5EA6\u8BF4\u660E");s.id="guide-data",s.type="button",n.append(s),t.append(n)}function m1(i,t){if(i?.model?.kind!=="entrance-checkpoint")return null;let[e,n]=i.model.front,s=Math.hypot(e,n),r=e/s,a=n/s,o=[i.x,i.z],c=t(...o)+.55,h=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_)),u=(_,v)=>{let d=_-o[0],g=v-o[1];return[d*a-g*r,d*r+g*a]};return{origin:o,floor:c,fx:r,fz:a,local:u,world:(_,v)=>[o[0]+_*a+v*r,o[1]-_*r+v*a],outer:{x:18,z:14},height:(_,v,d)=>{if(Math.abs(_-o[0])>32||Math.abs(v-o[1])>32)return d;let[g,A]=u(_,v),M=(1-h((Math.abs(g)-10.3)/7.7))*(1-h((Math.abs(A)-6.2)/7.8));if(!M)return d;let L=c-.14-Math.min(.9,Math.max(0,A-2.7)*.45);return d+(L-d)*M},rotation:Math.atan2(r,a),viewAzimuth:Math.atan2(-r,a)*180/Math.PI}}function g1(i,t,e,n,s){let r=[],a=[],o=[],c=i.outer.x*2,h=i.outer.z*2;for(let x=0;x<=h;x++)for(let m=0;m<=c;m++){let[_,v]=i.world(m-i.outer.x,x-i.outer.z);r.push(_,i.height(_,v,t(_,v)),v),a.push((_+e/2)/e,1-(v+n/2)/n)}for(let x=0;x<h;x++)for(let m=0;m<c;m++){let _=x*(c+1)+m,v=_+1,d=_+c+1,g=d+1;o.push(_,d,v,v,d,g)}let u=new Rn;u.setAttribute("position",new Qe(r,3)),u.setAttribute("uv",new Qe(a,2)),u.setIndex(o),u.computeVertexNormals();let p=new Je(u,s);return p.receiveShadow=!0,p}function hE(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff322b",t.font='700 76px "PingFang SC",sans-serif',t.shadowColor="#ef1d16",t.shadowBlur=3,t.fillText("\u4E5D\u534E\u5C71\u98CE\u666F\u533A\u6B22\u8FCE\u60A8",512,48),t.shadowBlur=0,t.fillStyle="#d9cd8f",t.font='700 174px "Kaiti SC","STKaiti","Songti SC",serif',["\u4E5D","\u83EF","\u5C71"].forEach((n,s)=>t.fillText(n,s*224+112,208));let e=new ns(i);return e.colorSpace=Fn,e.anisotropy=4,new us({map:e,transparent:!0,alphaTest:.16,side:pn,toneMapped:!1})}function x1(i,t,{signs:e=!0}={}){let n=new An;n.position.set(i.origin[0],i.floor,i.origin[1]),n.rotation.y=i.rotation,n.userData.landmark="\u666F\u533A\u68C0\u7968\u53E3";let s=new bi(1,1,1),r=t("#40332d"),a=t("#373c3a"),o=t("#b9b2a4"),c=t("#9caeae"),h=t("#192626"),u=t("#e5dfcb"),p=t("#658b90"),x=t("#205b9c"),m=(_,v,d,g,A,M,L)=>{let P=new Je(s,L);return P.position.set(_,v+A/2,d),P.scale.set(g,A,M),P.castShadow=P.receiveShadow=!0,n.add(P),P};m(0,-.3,-.65,19.2,.3,7.5,o);for(let _=0;_<5;_++)m(0,-1.3,3.3+_*.4,19.2,1.3-(_+1)*.18,.4,o);m(0,-1.16,5.65,19.2,.15,1.1,o);for(let _ of[-9.1,-4.2,4.2,9.1]){let v=Math.abs(_)<5?5.4:4.65;m(_,0,2.7,.7,.8,.7,o),m(_,.8,2.7,.46,v-.8,.46,r),m(_,0,-3.7,.38,3.9,.38,r)}m(0,3.85,-.5,18.8,.2,6.6,a);for(let[_,v,d]of[[0,9.6,5.4],[-6.9,5.7,4.65],[6.9,5.7,4.65]])m(_,d-.35,2.7,v-.6,.35,.5,r),m(_,d,2.8,v,.28,1.65,a);m(0,3.65,2.7,18.4,.23,.32,r),m(0,4.32,3.025,7.95,.93,.18,r),m(0,4.39,3.125,7.72,.78,.035,h);for(let _ of[-2.85,0,2.85])m(_,5.68,2.7,.065,1.08,.065,h);for(let _ of[-3.1,-1.1,.9,2.9])m(_,0,.35,.38,.98,1.55,c),m(_,.98,.35,.4,.1,1.6,h);for(let _ of[-8.5,-5.6]){for(let v of[-3.1,-.6,1.9])m(_,0,v,.065,1.05,.065,h);m(_,1,-.6,.07,.085,5.2,h)}if(m(6.6,0,-.5,3.7,2.65,4.7,u),m(6.6,1.02,1.867,3.38,1.34,.04,p),m(4.73,1.02,-.5,.04,1.34,4.34,p),m(6.6,1,1.904,.09,1.4,.07,r),m(6.6,2.65,-.5,4,.19,4.95,a),m(5.55,0,2.35,.82,1.68,.6,x),m(5.55,1,2.66,.65,.48,.035,u),m(5.55,1.08,2.688,.44,.27,.018,h),e){let _=hE(),v=(d,g,A,M,L,P,T,N,Q)=>{let C=new es(M,L),E=C.attributes.uv;for(let ct=0;ct<E.count;ct++)E.setXY(ct,(P+E.getX(ct)*N)/1024,1-(T+(1-E.getY(ct))*Q)/512);let it=new Je(C,_);it.position.set(d,g,A),n.add(it)};v(0,4.8,3.152,7.35,.69,0,0,1024,96),[-2.85,0,2.85].forEach((d,g)=>v(d,6.55,2.74,1.85,1.85,g*224,112,224,208))}return n.userData.checkpoint={width:19.2,depth:10.65,height:7.5,steps:5,validators:4,approximateDimensions:!0},n}function y1(i,t,e){let{width:n,depth:s,front:r}=i,[a,o]=r,c=(Bt,J)=>[i.x+o*Bt+a*J,i.z-a*Bt+o*J],h=-1/0;for(let Bt=-n/2;Bt<=n/2;Bt+=.5)for(let J=-s/2;J<=s/2;J+=.5)h=Math.max(h,t(...c(Bt,J)));h+=.12;let u=new An;u.position.set(i.x,h,i.z),u.rotation.y=Math.atan2(a,o),u.userData.modelId=i.id,u.userData.halfCourt={width:n,depth:s,baskets:1,approximateDimensions:!0};let p=[[-n/2,-s/2],[n/2,-s/2],[n/2,s/2],[-n/2,s/2]],x=[];for(let Bt=0;Bt<4;Bt++){let J=p[Bt],ht=p[(Bt+1)%4],vt=Math.ceil(Math.hypot(ht[0]-J[0],ht[1]-J[1]));for(let Kt=0;Kt<vt;Kt++){let Ot=J.map((be,Pt)=>be+(ht[Pt]-be)*Kt/vt),Gt=J.map((be,Pt)=>be+(ht[Pt]-be)*(Kt+1)/vt),zt=t(...c(...Ot))-h-.08,jt=t(...c(...Gt))-h-.08;x.push(Ot[0],0,Ot[1],Gt[0],0,Gt[1],Ot[0],zt,Ot[1],Gt[0],0,Gt[1],Gt[0],jt,Gt[1],Ot[0],zt,Ot[1])}}let m=new Rn;m.setAttribute("position",new Qe(x,3)),m.computeVertexNormals();let _=new Je(m,e("#96968a",{side:pn}));_.castShadow=_.receiveShadow=!0,u.add(_);let v=document.createElement("canvas");v.width=v.height=512;let d=v.getContext("2d"),g=512/n;d.scale(g,512/s),d.translate(n/2,s/2),d.fillStyle="#78947a",d.fillRect(-n/2,-s/2,n,s),d.fillStyle="#537f91",d.fillRect(-5.75,-5,11.5,10),d.fillStyle="#b8785d",d.fillRect(-1.8,-5,3.6,4),d.strokeStyle="#f5f0df",d.lineWidth=.075,d.strokeRect(-5.75,-5,11.5,10),d.strokeRect(-1.8,-5,3.6,4),d.beginPath(),d.arc(0,-1,1.5,0,Math.PI),d.stroke(),d.save(),d.setLineDash([.2,.2]),d.beginPath(),d.arc(0,-1,1.5,Math.PI,2*Math.PI),d.stroke(),d.restore(),d.beginPath(),d.moveTo(-4.5,-5),d.lineTo(-4.5,-3.95),d.arc(0,-3.95,4.5,Math.PI,0,!0),d.lineTo(4.5,-5),d.stroke(),d.beginPath(),d.arc(0,5,1.2,Math.PI,2*Math.PI),d.stroke();let A=new ns(v);A.colorSpace=Fn,A.anisotropy=4;let M=new Je(new es(n,s).rotateX(-Math.PI/2),e("#ffffff",{map:A}));M.position.y=.01,M.receiveShadow=!0,u.add(M);let L=new An;L.name="single-basket",u.add(L);let P=new bi(1,1,1),T=e("#42695c"),N=e("#e5e5db"),Q=e("#58605a"),C=(Bt,J,ht,vt,Kt,Ot,Gt)=>{let zt=new Je(P,Gt);return zt.position.set(Bt,J+Kt/2,ht),zt.scale.set(vt,Kt,Ot),zt.castShadow=zt.receiveShadow=!0,L.add(zt),zt};C(0,0,-5.2,.65,.15,.55,Q),C(0,.15,-5.2,.2,3.45,.2,T),C(0,3.42,-4.75,.16,.16,1.05,T),C(0,2.82,-4.3,1.84,1.09,.1,Q),C(0,2.86,-4.24,1.76,1.01,.025,N);for(let Bt of[-.3,.3])C(Bt,3.05,-4.22,.035,.45,.015,Q);for(let Bt of[3.05,3.465])C(0,Bt,-4.22,.635,.035,.015,Q);let E=new Je(new ka(.225,.035,6,20),e("#ce603b"));E.rotation.x=Math.PI/2,E.position.set(0,3.05,-3.98),E.castShadow=!0,L.add(E);let it=[];for(let Bt=0;Bt<10;Bt++){let J=Bt*Math.PI/5,ht=(Bt+1)*Math.PI/5;it.push(.225*Math.cos(J),3.04,-3.98+.225*Math.sin(J),.14*Math.cos(ht),2.63,-3.98+.14*Math.sin(ht)),it.push(.14*Math.cos(J),2.63,-3.98+.14*Math.sin(J),.14*Math.cos(ht),2.63,-3.98+.14*Math.sin(ht))}let ct=new Rn;return ct.setAttribute("position",new Qe(it,3)),L.add(new Fo(ct,new ao({color:"#e8e1cb"}))),u}function _1(i,{cellSize:t=400,enterDistance:e=2100,exitDistance:n=2500}={}){let s=i.geometry,r=s.attributes.position,a=s.index;if(Array.isArray(i.material)||s.groups.length||!r)return null;let o=a?a.count:r.count,c=new Map,h=new V;for(let _=0;_<o;_+=3){let v=a?a.getX(_):_,d=a?a.getX(_+1):_+1,g=a?a.getX(_+2):_+2,A=(r.getX(v)+r.getX(d)+r.getX(g))/3,M=(r.getZ(v)+r.getZ(d)+r.getZ(g))/3,L=Math.floor(A/t)+","+Math.floor(M/t),P=c.get(L);P||(P={indices:[],box:new ts},c.set(L,P)),P.indices.push(v,d,g);for(let T of[v,d,g])P.box.expandByPoint(h.fromBufferAttribute(r,T))}let u=[];for(let{indices:_,box:v}of c.values()){let d=new Rn;for(let[L,P]of Object.entries(s.attributes))d.setAttribute(L,P);d.setIndex(_);let g=v.getCenter(new V),A=0;for(let L of _)A=Math.max(A,h.fromBufferAttribute(r,L).distanceToSquared(g));d.boundingBox=v,d.boundingSphere=new vs(g,Math.sqrt(A));let M=new Je(d,i.material);M.castShadow=i.castShadow,M.receiveShadow=i.receiveShadow,M.renderOrder=i.renderOrder,M.layers.mask=i.layers.mask,M.matrixAutoUpdate=!1,M.visible=!1,M.raycast=()=>{},i.add(M),u.push(M)}let p={...s.drawRange},x=i.raycast;i.raycast=function(_,v){if(!this.visible)return;let{start:d,count:g}=s.drawRange;s.setDrawRange(p.start,p.count);try{x.call(this,_,v)}finally{s.setDrawRange(d,g)}};let m=!1;return{mesh:i,chunks:u,get near(){return m},update(_){let v=m?_<n:_<e;if(v===m)return!1;m=v,s.setDrawRange(p.start,m?0:p.count);for(let d of u)d.visible=m;return!0}}}function uE(i){let t=i.filter(s=>Number.isFinite(s)&&s>0).sort((s,r)=>s-r);if(!t.length)return{mean:0,p90:0,slow:!1,fast:!1};let e=t.reduce((s,r)=>s+r,0)/t.length,n=t[Math.min(t.length-1,Math.floor(t.length*.9))];return{mean:e,p90:n,slow:e>34||n>50,fast:e<19.5&&n<24}}var hu=class{constructor(t){this.setCeiling(t,!0)}setCeiling(t,e=!1){this.ceiling=t,this.floor=Math.min(1,t),this.limit=e?t:Math.max(this.floor,Math.min(this.limit,t)),e&&(this.holdUntil=0,this.recoverAfter=0)}pixelRatio(t=!1){return t?this.ceiling:this.limit}observe(t,e){let n=uE(t);if(!n.mean||e<this.holdUntil)return{...n,action:"hold"};let s="hold";return n.slow?(this.recoverAfter=e+15e3,this.limit>this.floor+.01?(this.limit=Math.max(this.floor,Math.round((this.limit-.25)*100)/100),this.holdUntil=e+2500,s="resolution-down"):s="tier-down"):n.fast&&e>=this.recoverAfter&&this.limit<this.ceiling-.01&&(this.limit=Math.min(this.ceiling,Math.round((this.limit+.25)*100)/100),this.holdUntil=e+4e3,this.recoverAfter=e+15e3,s="resolution-up"),{...n,action:s}}};var v1="button,a,input,select,textarea,label,summary";function M1({compact:i,closePanel:t=null}){let e=P=>document.querySelector(P),n=e("#panel"),s=e("#card"),r=e("#settings"),a=r?.querySelector(".settings-wrap"),o=0,c=()=>{dispatchEvent(new Event("sheetchange")),clearTimeout(o),o=setTimeout(()=>dispatchEvent(new Event("sheetchange")),500)},h=[{el:n,watch:n,grow:!0,open:()=>!n.classList.contains("closed"),close:()=>t?t():e("#panel-close")?.click(),grab:(P,T)=>P.closest(".sheet-grip")?"grip":P.closest(v1)?null:T<24?"grip":P.closest(".panel-head")?"head":null},{el:s,watch:s,grow:!0,open:()=>s.classList.contains("show"),close:()=>s.querySelector(":scope > .close")?.click(),grab:(P,T)=>P.closest("button,input,select,textarea,label,summary")?null:T<24?"grip":P.closest(".card-head")?P.closest("a")?null:"head":P.closest(".card-hero")?"hero":null},{el:a,watch:r,grow:!1,open:()=>!r.classList.contains("collapsed"),close:()=>e("#settings-toggle")?.click(),grab:(P,T)=>P.closest(v1)?null:T<24||P.closest(".settings-head")?"head":null}].filter(P=>P.el&&P.watch),u=P=>P.open()&&i()&&P.el.offsetWidth>innerWidth*.6,p=null,x=0,m=P=>{P.style.transition="",P.style.transform=""},_=P=>{try{p.s.el.setPointerCapture(P.pointerId)}catch{}},v=()=>{let P=p.trail[0],T=p.trail[p.trail.length-1];return T[0]>P[0]?(T[1]-P[1])/(T[0]-P[0]):0},d=P=>{let T=P.timeStamp;for(p.trail.push([T,P.clientY]);p.trail.length>2&&T-p.trail[0][0]>100;)p.trail.shift()};function g(P,T){if(T.isPrimary&&T.button===0&&(x=0),p||!T.isPrimary||T.button!==0||!(T.target instanceof Element)||!u(P))return;let N=P.grab(T.target,T.clientY-P.el.getBoundingClientRect().top);N&&(p={s:P,kind:N,id:T.pointerId,x0:T.clientX,y0:T.clientY,drag:!1,trail:[[T.timeStamp,T.clientY]],expanded:P.el.classList.contains("expanded")},N!=="hero"&&_(T))}function A(P){if(!p||P.pointerId!==p.id)return;let T=P.clientX-p.x0,N=P.clientY-p.y0;if(!p.drag){if(Math.hypot(T,N)<8)return;if((p.kind==="hero"||p.kind==="head"&&p.s.el.id==="card")&&Math.abs(N)<=Math.abs(T)){p=null;return}p.drag=!0,_(P),p.s.el.style.transition="none"}d(P);let Q=p.s.grow&&!p.expanded,C=N>=0?N:Q?N>-40?N:Math.max(-64,-40+(N+40)*.2):Math.max(-40,N*.35);p.s.el.style.transform=`translateY(${C}px)`}function M(P){if(!p||P.pointerId!==p.id)return;let{s:T,kind:N,drag:Q,expanded:C}=p;if(!Q){p=null,N==="grip"&&T.grow&&(x=performance.now()+350,T.el.classList.toggle("expanded"),c());return}d(P);let E=P.clientY-p.y0,it=v(),ct=T.el.offsetHeight;p=null,m(T.el),E>0&&(E>90||it>.6)?C&&T.grow&&E<=ct*.45?(T.el.classList.remove("expanded"),c()):T.close():E<0&&T.grow&&!C&&(E<-50||it<-.5)&&(T.el.classList.add("expanded"),c()),x=performance.now()+350}function L(P){!p||P.pointerId!==p.id||(p.drag&&m(p.s.el),p=null)}for(let P of h){P.el.addEventListener("pointerdown",Q=>g(P,Q)),P.el.addEventListener("pointermove",A),P.el.addEventListener("pointerup",M),P.el.addEventListener("pointercancel",L),P.el.addEventListener("click",Q=>{Q.detail===0&&!Q.pointerType||performance.now()<x&&(x=0,Q.preventDefault(),Q.stopPropagation())},!0),P.el.addEventListener("dragstart",Q=>{p?.s===P&&Q.preventDefault()}),P.grow||P.el.addEventListener("touchmove",Q=>{p?.s===P&&p.kind!=="hero"&&Q.preventDefault()},{passive:!1});let T=P.open(),N=0;new MutationObserver(()=>{let Q=P.open();Q!==T&&(T=Q,clearTimeout(N),Q?N&&(N=0,P.el.classList.remove("expanded"),c()):(p?.s===P&&(m(P.el),p=null),P.el.classList.contains("expanded")&&(N=setTimeout(()=>{N=0,P.open()||(P.el.classList.remove("expanded"),c())},480))))}).observe(P.watch,{attributes:!0,attributeFilter:["class"]})}}var Ct=i=>document.querySelector(i),Ri=i=>[...document.querySelectorAll(i)],vr={get(i){try{return localStorage.getItem("jiuhua."+i)}catch{return null}},set(i,t){try{localStorage.setItem("jiuhua."+i,t)}catch{}}},ri=(i,t,e)=>Math.min(e,Math.max(t,i)),Di=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function le(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function $o(i){clearTimeout(i._t),i.hidden=!1,i.offsetWidth,i.classList.add("show")}function fo(i,t=440){i.classList.remove("show"),clearTimeout(i._t),i._t=setTimeout(()=>{i.classList.contains("show")||(i.hidden=!0)},t)}function uo(i){let t=Ct("#toast");t.textContent=i,$o(t),clearTimeout(uo.t),uo.t=setTimeout(()=>fo(t,400),3200)}function jd(i){let t=le("div","photo-credit"),e=[i.author&&`\u6444\u5F71\uFF1A${i.author}`,i.takenAt?`\u62CD\u6444\u4E8E ${i.takenAt}`:i.publishedAt?`\u6765\u6E90\u9875\u9762 ${i.publishedAt} \xB7 \u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E`:i.sourceUrl&&"\u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E"].filter(Boolean).join(" \xB7 ");e&&t.append(le("span","",e+" \xB7 "));for(let[n,s]of[[i.sourceName||"\u56FE\u7247\u51FA\u5904",i.sourceUrl],[i.license,i.licenseUrl]]){if(!n||!s)continue;let r=le("a","",n);r.href=s,r.target="_blank",r.rel="noopener noreferrer",t.lastChild?.tagName==="A"&&t.append(" \xB7 "),t.append(r)}return t}function b1({reducedMotion:i,onToggle:t,focusLost:e,restoreFocus:n,fallbackFocus:s}){function r(c,h,u="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",p=[],x=document.activeElement){let m=Ct("#viewer"),_=m.querySelector(".viewer-strip"),v=m.querySelector(".viewer-count"),d=m.querySelector(".viewer-prev"),g=m.querySelector(".viewer-next"),A=!m.classList.contains("show");A&&(m._opener=x),m.setAttribute("aria-label",u+"\u7167\u7247");let M=m.querySelector(".viewer-caption");M||(M=le("div","viewer-caption"),M.onclick=E=>E.stopPropagation(),m.append(M));let L=c.map((E,it)=>{let ct=le("img");return ct.alt=p[it]?.alt||u+" \xB7 "+(it+1),ct.decoding="async",ct}),P=E=>{let it=L[E];it&&!it.hasAttribute("src")&&(it.src=c[E])};_.replaceChildren(...L.map(E=>{let it=le("div","slide");return it.append(E),it}));let T=()=>ri(Math.round(_.scrollLeft/Math.max(1,_.clientWidth)),0,c.length-1),N=()=>{let E=T();P(E),v.textContent=`${E+1} / ${c.length}`,M.replaceChildren();let it=p[E];M.hidden=!it,it&&(M.append(le("span","",it.alt)),it.sourceUrl&&M.append(jd(it)));let ct=document.activeElement;d.hidden=g.hidden=c.length<2,d.disabled=E===0,g.disabled=E===c.length-1,(ct===d&&d.disabled||ct===g&&g.disabled)&&(g.disabled&&d.disabled?m.querySelector(".viewer-close"):ct===d?g:d).focus({preventScroll:!0})};_.onscroll=N;let Q=E=>{let it=ri(T()+E,0,c.length-1);P(it),_.scrollTo({left:it*_.clientWidth,behavior:i?"auto":"smooth"})};m._go=Q,d.onclick=E=>{E.stopPropagation(),Q(-1)},g.onclick=E=>{E.stopPropagation(),Q(1)},m.onclick=o,$o(m),_.scrollLeft=h*_.clientWidth,N(),t(),m.querySelector(".viewer-close").focus({preventScroll:!0});let C=A&&x?.getBoundingClientRect?.();if(C?.width&&!i&&_.animate){let E=innerWidth,it=innerHeight,ct=Math.max(C.width/E,C.height/it);_.animate([{transform:`translate(${C.left+C.width/2-E/2}px,${C.top+C.height/2-it/2}px) scale(${ct})`,opacity:.4},{transform:"none",opacity:1}],{duration:360,easing:"cubic-bezier(.3,1.2,.5,1)"})}a(m,_)}function a(c,h){if(c._swipe)return;c._swipe=!0;let u=null,p=0;c.addEventListener("pointerdown",m=>{u=m.isPrimary&&!m.target.closest("button,a,.viewer-caption")?{id:m.pointerId,x:m.clientX,y:m.clientY,on:!1}:null}),c.addEventListener("pointermove",m=>{if(!u||m.pointerId!==u.id)return;let _=m.clientX-u.x,v=m.clientY-u.y;if(!u.on){if(Math.abs(_)>10&&Math.abs(_)>Math.abs(v)){u=null;return}if(v<12)return;u.on=!0;try{c.setPointerCapture(m.pointerId)}catch{}}let d=Math.max(0,v);h.style.transform=`translateY(${d}px) scale(${1-Math.min(d,400)/1600})`,c.style.backgroundColor=`rgba(12,16,14,${(.985-Math.min(d,400)/600).toFixed(3)})`});let x=m=>{if(!u||m.pointerId!==u.id)return;let _=u;u=null,_.on&&(p=performance.now()+350,h.style.transform="",c.style.backgroundColor="",m.type==="pointerup"&&m.clientY-_.y>110&&o())};c.addEventListener("pointerup",x),c.addEventListener("pointercancel",x),c.addEventListener("click",m=>{performance.now()<p&&(p=0,m.stopPropagation())},!0)}function o(){let c=Ct("#viewer"),h=c._opener,u=c.contains(document.activeElement);c._opener=null,fo(c,260),t(),(u||e())&&n(h,s())}return{open:r,close:o}}function S1({W:i,D:t,stats:e,transit:n,places:s}){let r=s.filter(o=>o.searchable&&["service","transport"].includes(o.category)).length,a=s.filter(o=>["sight","nature","village"].includes(o.category)).length;return`<p>\u672C\u6B21\u66F4\u65B0\uFF1A2026 \u5E74 9 \u6708 28 \u65E5\u3002\u8986\u76D6\u7EA6 ${(i/1e3).toFixed(2)} \xD7 ${(t/1e3).toFixed(2)} \u516C\u91CC\uFF0C\u91CD\u70B9\u4E3A\u4E5D\u534E\u8857\u3001\u767E\u5C81\u5BAB\u3001\u95F5\u56ED\u3001\u5929\u53F0\u4E0E\u82B1\u53F0\u3002\u5B83\u662F\u4F9D\u636E\u516C\u5F00\u8D44\u6599\u91CD\u5EFA\u7684\u53EF\u4EA4\u4E92\u6A21\u578B\uFF0C\u4E0D\u662F\u503E\u659C\u6444\u5F71\u6216\u5B9E\u6D4B\u6210\u679C\u3002</p>
<table><tr><th>\u5185\u5BB9</th><th>\u4F9D\u636E\u4E0E\u7CBE\u5EA6</th></tr>
<tr><td>\u5C45\u4E4B\u6797\u6C11\u5BBF</td><td>\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u4E0E\u822A\u62CD\u56FE\u624B\u5DE5\u5EFA\u6A21\uFF1B\u73B0\u6709\u536B\u661F\u5F71\u50CF\u65E9\u4E8E\u65B0\u5EFA\uFF0C\u843D\u4F4D\u6309\u95E8\u724C\u987A\u5E8F\u4F30\u8BA1\uFF0C\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002</td></tr>
<tr><td>${e.buildings} \u4E2A\u5EFA\u7B51\u8F6E\u5ED3</td><td>${e.osmBuildings} \u4E2A OpenStreetMap \u8F6E\u5ED3 + ${e.supplementaryBuildings} \u4E2A Overture \u5F71\u50CF\u8BC6\u522B\u8865\u5145\u8F6E\u5ED3\u3002\u697C\u5C42\u3001\u5899\u8272\u3001\u74E6\u8272\u3001\u9A6C\u5934\u5899\u3001\u62AB\u6A90\u3001\u5E97\u9762\u6309\u7247\u533A\u89C4\u5F8B\u5206\u914D\uFF08${e.levelsRankedByGlobfp||0} \u680B\u7684\u697C\u5C42\u9AD8\u4F4E\u987A\u5E8F\u53C2\u8003 3D-GloBFP \u4F30\u7B97\u9AD8\u5EA6\uFF09\uFF0C\u89C4\u5F8B\u6765\u81EA\u89C4\u5212\u6587\u4EF6\u4E0E\u516C\u5F00\u7167\u7247\uFF0C\u9010\u680B\u672A\u5B9E\u6D4B\u3002\u70B9\u5EFA\u7B51\u53EF\u770B\u4F9D\u636E\u3002</td></tr>
<tr><td>\u5730\u70B9\u6807\u6CE8</td><td>\u5BFA\u5E99 ${e.temples} \xB7 \u666F\u70B9\u5C71\u6C34\u4E0E\u6751\u843D ${a} \xB7 \u516C\u5171\u8BBE\u65BD ${r}\uFF08\u8F66\u7AD9\u3001\u7D22\u9053\u3001\u505C\u8F66\u573A\u3001\u516C\u5395\u3001\u6E38\u5BA2\u4E2D\u5FC3\u3001\u6D3E\u51FA\u6240\u3001\u533B\u9662\u7B49\uFF09\uFF1B\u53E6\u6709 ${e.halls} \u5904\u6BBF\u5802\u5C0F\u6807\u6CE8\u3002\u591A\u4E2A\u5E73\u53F0\u7684\u540C\u4E00\u5730\u70B9\u5DF2\u5408\u5E76\u3002\u9664\u5C45\u4E4B\u6797\u5916\uFF0C\u5176\u4ED6\u5546\u5BB6\u70B9\u4F4D\u5DF2\u4ECE\u5730\u56FE\u6570\u636E\u4E0E\u641C\u7D22\u4E2D\u79FB\u9664\u3002</td></tr>
<tr><td>\u771F\u5B9E\u5730\u5F62</td><td>Copernicus GLO-30\uFF082011\u20132015 \u96F7\u8FBE\u6D4B\u91CF\uFF09\uFF0C257\xD7257 \u7F51\u683C\u7EA6 21 m \u95F4\u8DDD\uFF1B\u4E0E SRTM \u76F8\u6BD4\u5CF0\u9876\u548C\u7D22\u9053\u9AD8\u5DEE\u66F4\u63A5\u8FD1\u5B98\u65B9\u6570\u636E\u3002\u5C40\u90E8\u4E0E\u5176\u4ED6\u9AD8\u7A0B\u6E90\u76F8\u5DEE 30 m \u4EE5\u4E0A\u7684\u683C\u70B9\u53D6\u56DB\u6E90\u4E2D\u4F4D\u6570\u3002\u4ECD\u662F\u8868\u9762\u6A21\u578B\uFF08\u542B\u6811\u51A0\uFF09\u3002</td></tr>
<tr><td>\u4E3B\u8981\u5BFA\u9662</td><td>\u5316\u57CE\u5BFA\u3001\u7947\u56ED\u5BFA\u3001\u8089\u8EAB\u5B9D\u6BBF\u3001\u767E\u5C81\u5BAB\u3001\u65C3\u6A80\u7985\u6797\u7B49\u7684\u5899\u8272\u3001\u74E6\u8272\u3001\u5C4B\u9876\u5F62\u5F0F\u4F9D\u636E\u5B98\u65B9\u89C4\u5212\u3001\u516C\u5F00\u7167\u7247\u4E0E\u536B\u661F\u5F71\u50CF\uFF1B\u6BBF\u4F53\u6BD4\u4F8B\u3001\u7EC6\u90E8\u4ECD\u5C5E\u590D\u539F\u3002</td></tr></table>
<h3>\u666F\u533A\u4EA4\u901A\uFF08\u5B98\u7F51 ${n?.retrieved||""}\uFF09</h3>${(n?.routes||[]).map(o=>`<p><b>${o.name}</b>\u3000${o.hours}<br><small>${o.stops.join(" \u2192 ")}${o.note?"\u3002"+o.note:""}</small></p>`).join("")}<p>${(n?.cableways||[]).map(o=>`${o.name} ${o.hours}`).join("\u3000\xB7\u3000")}<br><small>\u65C5\u6E38\u54A8\u8BE2 ${n?.hotlines?.\u65C5\u6E38\u54A8\u8BE2\u6295\u8BC9||""} \xB7 \u7D27\u6025\u6551\u63F4 ${n?.hotlines?.\u7D27\u6025\u6551\u63F4||""} \xB7 \u5C1A\u65E0\u516C\u5F00\u5750\u6807\u7684\u7AD9\u70B9\uFF1A${(n?.unlocatedStops||[]).join("\u3001")}</small></p>
<h3>\u5750\u6807\u4E0E\u6570\u636E\u8D28\u91CF</h3><p>\u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u7B49\u5E73\u53F0\u7684 GCJ-02 \u5750\u6807\u5747\u7528 coordtransform \u6362\u7B97\u4E3A WGS84\uFF0C\u539F\u59CB\u5750\u6807\u4FDD\u5B58\u5728\u6570\u636E\u4E2D\uFF1B\u6BCF\u4E2A\u6570\u636E\u96C6\u90FD\u7ECF\u8FC7\u72EC\u7ACB\u62BD\u68C0\u3002\u7EF4\u57FA\u6570\u636E\u7B49\u5F00\u653E\u6570\u636E\u4E2D\u7EA6 1 km \u504F\u79FB\u7684\u5BFA\u5E99\u70B9\uFF08\u767E\u5EA6\u5750\u6807\u8BEF\u6807\u4E3A WGS84\uFF09\u672A\u7528\u4E8E\u5B9A\u4F4D\u3002\u5730\u70B9\u5B9A\u4F4D\u4F9D\u636E\u53EF\u5728\u7B80\u4ECB\u5361\u7684\u201C\u8D44\u6599\u4E0E\u4F9D\u636E\u201D\u4E2D\u67E5\u770B\u3002</p>
<h3>\u8D44\u6599\u4E0E\u8BB8\u53EF</h3><p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors / ODbL</a> \xB7 <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps\uFF1A\u5EFA\u7B51 ODbL\uFF1B\u5730\u70B9 CDLA-Permissive 2.0</a> \xB7 <a href="https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model" target="_blank" rel="noopener">Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018\uFF0C\u7531 ESA \u5728 Copernicus \u8BA1\u5212\u4E0B\u63D0\u4F9B</a> \xB7 <a href="https://www.jiuhuashan.gov.cn/file_cz/54/202506/202506269aaa0b14711f440284eefd14e047a66e.pdf" target="_blank" rel="noopener">\u4E5D\u534E\u5C71\u5B98\u65B9\u5730\u8D28\u516C\u56ED\u89C4\u5212</a> \xB7 <a href="https://doi.org/10.5194/essd-16-5357-2024" target="_blank" rel="noopener">3D-GloBFP \u5EFA\u7B51\u9AD8\u5EA6\uFF08Che \u7B49 2024\uFF0CCC BY 4.0\uFF09</a>\uFF0C\u4EC5\u7528\u4E8E\u540C\u7247\u533A\u5185\u697C\u5C42\u9AD8\u4F4E\u6392\u5E8F \xB7 \u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u516C\u5F00\u9875\u9762\uFF08\u9010\u6761\u94FE\u63A5\u89C1\u5730\u70B9\u5361\u7247\uFF09</p><p>\u8865\u5145\u5EFA\u7B51\u7531 Qian Shi \u7B49\u7684\u4E1C\u4E9A\u5EFA\u7B51\u6570\u636E\u7ECF Overture \u63D0\u4F9B\uFF0C\u539F\u59CB\u6570\u636E\u4E3A <a href="https://doi.org/10.5281/zenodo.8174931" target="_blank" rel="noopener">CC BY 4.0</a>\uFF1B\u672C\u9879\u76EE\u505A\u4E86\u88C1\u526A\u3001\u53BB\u91CD\u4E0E\u5C4B\u9876\u91CD\u5EFA\u3002\u5B98\u65B9\u7167\u7247\u4E0E\u516C\u5F00\u7167\u7247\u4EC5\u7528\u4E8E\u5F52\u7EB3\u5916\u89C2\u89C4\u5F8B\uFF0C\u672A\u4F5C\u4E3A\u8D34\u56FE\u3002</p>`}function fE(i,t,{W:e,D:n}){let{longitude:s,latitude:r,accuracy:a}=i;if(![s,r,a].every(Number.isFinite)||Math.abs(s)>180||Math.abs(r)>90||a<0)return null;let{origin:o,kx:c,ky:h}=t;if(!o||![o.lon,o.lat,c,h,e,n].every(Number.isFinite)||c<=0||h<=0||e<=0||n<=0)return null;let u=(s-o.lon)*c,p=(o.lat-r)*h;return{x:u,z:p,accuracy:a,inside:Math.abs(u)<=e/2&&Math.abs(p)<=n/2}}function E1({geo:i,terrain:t,onChange:e,geolocation:n=navigator.geolocation,secure:s=window.isSecureContext,doc:r=document,win:a=window,now:o=Date.now,schedule:c=setInterval,unschedule:h=clearInterval,maxAccuracy:u=100,maxAge:p=3e4,retainAge:x=12e4,retryAfter:m=6e4,maxRetryAfter:_=24e4}){let v=!1,d=!1,g=null,A=0,M=null,L="",P=0,T=null,N=0,Q=m,C=0,E=null,it=!1,ct=null,Bt=5e3,J=()=>T&&o()-P<=x?T:null,ht=()=>T&&o()-P<=p;function vt(Ve,je=null,Pe=!1){let Ye=Ve!==L;L=Ve;let K=je&&E?.point&&Math.hypot(je.x-E.point.x,je.z-E.point.z)<1&&Math.ceil(je.accuracy/10)===Math.ceil(E.point.accuracy/10);!Ye&&E?.enabled===v&&E.fresh===Pe&&(!je&&!E.point||K)||(E={state:L,point:je,enabled:v,changed:Ye,fresh:Pe},e(E))}function Kt(){A++,g!==null&&(n.clearWatch(g),g=null)}function Ot(){ct=null,Kt(),M!==null&&(h(M),M=null)}function Gt(){T=null,P=0,C=0,it=!1,Bt=5e3}function zt(){!it&&ct===null&&(ct=o()+Bt)}function jt(){v&&(v=!1,Ot(),Gt(),vt("off"))}function be(){ct=null,Kt(),N=o();let Ve=A;vt("waiting",J());try{let je=n.watchPosition(Pe=>{if(Ve!==A||!v||r.hidden)return;if(N=o(),!Number.isFinite(Pe.timestamp)||o()-Pe.timestamp>p||Pe.timestamp>o()+5e3){zt(),vt("stale",J());return}let Ye=fE(Pe.coords,i,t);if(!Ye){zt(),vt("unavailable",J());return}if(Ye.accuracy>u){C++,(Ye.accuracy>u*2||C>=3)&&(T=null,P=0),vt(Ye.accuracy>=1e3?"approximate":"inaccurate",J());return}C=0,Q=m,it=!0,ct=null,Bt=5e3,T=Ye.inside?Ye:null,P=Pe.timestamp,vt(Ye.inside?"inside":"outside",T,!!T)},Pe=>{Ve!==A||!v||r.hidden||(Pe.code===1?(v=!1,Ot(),Gt(),vt("denied")):(zt(),vt(Pe.code===3?"timeout":"unavailable",J())))},{enableHighAccuracy:!0,maximumAge:0,timeout:15e3});Ve===A&&v?g=je:n.clearWatch(je)}catch{v=!1,Ot(),Gt(),vt("unavailable")}}function Pt(){if(!v||r.hidden)return;if(ct!==null){o()>=ct&&(Bt=Math.min(6e4,Bt*2),be());return}let Ve=J();L==="inside"&&!ht()?vt("stale",Ve):E?.point&&!Ve&&vt(L),o()-N>=Q&&(Q=Math.min(_,Q*2),be())}function oe(){M=c(Pt,5e3),be()}function ue(){if(!(v||d)){if(!s){vt("insecure");return}if(!n){vt("unsupported");return}Gt(),Q=m,v=!0,r.hidden?vt("paused"):oe()}}function Se(){v&&(Ot(),r.hidden?vt("paused",J()):oe())}function Te(){v&&jt()}return r.addEventListener("visibilitychange",Se),a.addEventListener("pagehide",Te),{start:ue,stop:jt,get enabled(){return v},destroy(){jt(),d=!0,r.removeEventListener("visibilitychange",Se),a.removeEventListener("pagehide",Te)}}}var dE=Zg(),Kd=()=>matchMedia("(max-width:820px), (max-width:960px) and (orientation:landscape) and (max-height:520px)").matches,Cn=Kd(),rr=Cn||matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,Fr=[{name:"\u6D41\u7545",dpr:1,pbr:!1,blur:!1,hiShapes:!1,forest:0,bamboo:!1,trunkDist:0,detailDist:450,landmarkDist:2600,labelCap:16,shadows:!1},{name:"\u6807\u51C6",dpr:1.5,pbr:!1,blur:!1,hiShapes:!1,forest:1,bamboo:!0,trunkDist:1400,detailDist:900,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u9AD8\u6E05",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:2600,detailDist:2600,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u6781\u81F4",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:1e9,detailDist:1e9,landmarkDist:4e3,labelCap:null,shadows:!0}],Qd=rr?2:3,fi=+(vr.get("autoTier")??(rr?1:3));fi>=0&&fi<=Qd||(fi=rr?1:3);var Mr=!1,Br=matchMedia("(prefers-reduced-motion:reduce)").matches,pE=matchMedia("(hover:hover) and (pointer:fine)");function T1(i){let t=Ct("#loading");t.hidden=!1,t.classList.remove("done"),t.classList.add("failed"),Ct("#load-text").textContent=i;let e=Ct("#reload");e.hidden=!1,e.onclick=()=>location.reload()}addEventListener("gesturestart",i=>i.preventDefault());function mE(){let i=Ct("#reload");i.hidden||Ct("#loading").classList.contains("failed")||(i.hidden=!0,Ct("#load-text").textContent="\u8BFB\u53D6\u5730\u5F62\u4E0E\u771F\u5B9E\u5EFA\u7B51\u8F6E\u5ED3")}var w1=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i)));try{await gE()}catch(i){console.error(i),T1(/webgl/i.test(i.message)?"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u5730\u56FE\uFF08WebGL \u4E0D\u53EF\u7528\uFF09\u3002\u8BF7\u6362\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\uFF1B\u5728\u5FAE\u4FE1\u91CC\u53EF\u70B9\u53F3\u4E0A\u89D2\u201C\xB7\xB7\xB7\u201D\uFF0C\u9009\u201C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u201D\u3002":"\u5730\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"+i.message)}async function gE(){let i=["data/terrain.json?v=20261005-public-places","data/geodata.json?v=20261014-resident-half-court"],[t,e]=window.__JIUHUA_DATA__||await(window.__JIUHUA_PREFETCH__||Promise.all(i.map(async l=>{let f=await fetch(l);if(!f.ok)throw new Error(l);return f.json()})));mE(),e.water=e.water.filter(l=>!(l.kind==="stream"&&l.pts.every(f=>f[0]>=-1900&&f[0]<=-1195&&f[1]>=-165&&f[1]<=230)));for(let l of e.water){let f=l.pts;if(l.kind!=="river"||Math.hypot(f[0][0]+1226,f[0][1]+159)>5)continue;let y=f.findIndex(b=>b[1]<-761.7);if(y>0){let b=f[y-1],S=f[y],R=(-761.7-b[1])/(S[1]-b[1]);l.pts=[[b[0]+(S[0]-b[0])*R,-761.7],...f.slice(y)]}}e.areas.push({kind:"plaza",ring:[[-1338,-60],[-1372,10],[-1398,-1],[-1370,-70]]}),Cm(e),e.roads.push({id:"lane-hushan-plaza",name:"",kind:"alley",width:1.5,drape:!0,pts:[[-1341.3,-48.2],[-1376,0]]}),e.roads.push({id:"lane-hushan-huacheng",name:"",kind:"alley",width:1.5,pts:[[-1376,0],[-1386,27],[-1385,56],[-1378,64],[-1357,101],[-1350.5,108],[-1350.5,114.5],[-1355.8,120.5],[-1355,126],[-1352,133],[-1349.5,140]]}),e.roads.push({id:"lane-police",name:"",kind:"alley",width:2,pts:[[-1408.5,-146.8],[-1424,-140],[-1450,-128.5],[-1475,-117],[-1481,-116.5],[-1487.5,-110]]}),e.roads.push({id:"lane-huacheng",name:"",kind:"alley",width:1.2,pts:[[-1330.4,238.6],[-1330.4,226.5],[-1330.6,224.6],[-1334.5,222.3],[-1341.5,219.6],[-1344.6,211],[-1347.6,205.6],[-1348.4,201]]});let{W:n,D:s,N:r}=t,a=Uint8Array.from(atob(t.h),l=>l.charCodeAt(0)),o=new DataView(a.buffer),c=new Float32Array(r*r);for(let l=0;l<c.length;l++)c[l]=o.getUint16(l*2,!0)/4;let h=1.6,u=h,p=Tm(c).min;for(let l=0;l<c.length;l++)c[l]=p+(c[l]-p)*h;let x=l=>p+(l-p)/h;for(let l of e.buildings)l.base=p+(l.base-p)*h;function m(l,f){let y=ri((l+n/2)/n*(r-1),0,r-1.001),b=ri((f+s/2)/s*(r-1),0,r-1.001),S=y|0,R=b|0,D=y-S,O=b-R;return(c[R*r+S]*(1-D)+c[R*r+S+1]*D)*(1-O)+(c[(R+1)*r+S]*(1-D)+c[(R+1)*r+S+1]*D)*O}let _=e.places.find(l=>l.model?.kind==="entrance-checkpoint"),v=m1(_,m);function d(l,f){let y=m(l,f);return v?v.height(l,f,y):y}let g=new Ul({antialias:!(rr&&devicePixelRatio>=2),alpha:!0,powerPreference:"high-performance"});document.documentElement.classList.toggle("lite",!Fr[fi].blur);let A=()=>Math.min(devicePixelRatio,Mr?.8:Fr[fi].dpr),M=new hu(A()),L=!1,P=0,T=()=>M.pixelRatio(L),N=()=>Fr[fi].shadows&&!Cn&&!rr;function Q(l=!1,f=performance.now()){L=l;let y=T();Math.abs(g.getPixelRatio()-y)<.01||(g.setPixelRatio(y),P=f)}g.setPixelRatio(T()),g.outputColorSpace=Fn,g.toneMapping=Ud,g.toneMappingExposure=1,g.shadowMap.enabled=N(),g.shadowMap.type=Id,Ct("#stage").appendChild(g.domElement),g.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),T1("\u8BBE\u5907\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\uFF0C\u4E09\u7EF4\u753B\u9762\u5DF2\u505C\u6B62\u3002\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u70B9\u201C\u91CD\u65B0\u52A0\u8F7D\u201D\u3002")});let C=new iu;C.domElement.className="labels",Ct("#stage").appendChild(C.domElement);let E=new An;E.matrixWorldAutoUpdate=!1;let it=[],ct=!0,Bt=0,J=0,ht=!0,vt=[],Kt=0,Ot=new Eh;Ot.fog=new Sh("#f4dcc0",2e-4);let Gt=()=>{Ot.fog.density=.13/ri(ue.position.distanceTo(Se.target),600,2e4)},zt=new An,jt=new An,be=new An,Pt=new An,oe=new An;Ot.add(zt),zt.add(jt,be,Pt,oe);let ue=new Gi(43,1,.7,32e3),Se=Vg(ue,Ct("#stage"),Mx);Se.enableDamping=!0,Se.dampingFactor=.075,Ot.add(new Gh("#fff6e8","#7a8a70",1.1));let Te=new Wh("#fff0d6",2.6);Te.position.set(-2600,1900,-1500),Te.castShadow=N(),Te.shadow.mapSize.set(4096,4096),Object.assign(Te.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:10,far:6500}),Te.shadow.bias=-1e-4,Te.shadow.normalBias=.7,Ot.add(Te,Te.target);let Ve=l=>new un(l),je=["roughness","metalness","roughnessMap","metalnessMap","envMapIntensity"],Pe=l=>{let f={...l};for(let y of je)delete f[y];return f},Ye=(()=>{let l=new Th(new Uint8Array([168,168,168,255,214,214,214,255,255,255,255,255]),3,1);return l.minFilter=l.magFilter=Ci,l.needsUpdate=!0,l})();function K(l={}){let f=new kh({...Pe(l),gradientMap:Ye});return f.userData.params=l,f}let Ee=["side","transparent","opacity","depthWrite","depthTest","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","vertexColors","map","emissiveMap","emissiveIntensity","fog","toneMapped","flatShading","name"];function ee(l,f){if(l.isMeshToonMaterial||!l.userData.params||l.isMeshStandardMaterial===f)return l;if(l.userData.twin)return l.userData.twin;let y=f?new zh(l.userData.params):new Hh(Pe(l.userData.params));for(let b of Ee)b in l&&b in y&&(y[b]=l[b]);return y.color?.copy(l.color),y.emissive?.copy(l.emissive),y.onBeforeCompile=l.onBeforeCompile,y.userData.params=l.userData.params,y.userData.twin=l,l.userData.twin=y,y}let St=(l,f={})=>K({color:l,roughness:.9,metalness:0,...f}),ne={},ze=null;function Le(l){return ne[l]??=l?{leaf:Za(),pine:new lo(1,1,6),trunk:new Wi(.18,.3,1,4,1,!0),bamboo:Za(),lantern:new Xi(.24,10,8)}:{leaf:Za(),pine:new lo(1,1,6,1,!0),trunk:new Wi(.18,.3,1,3,1,!0),bamboo:Za(),lantern:Za().scale(.24,.24,.24)}}let F=St("#b9b7a4"),U=St("#594937"),pt=St("#e0a83a",{roughness:.67}),ge=St("#c0452f"),ye=St("#77889a"),de=St("#466266",{roughness:.3,metalness:.15}),qe=new bi(1,1,1),Re=new Wi(1,1,1,8);function re(l,f,y,b,S,R,D,O){let z=new Je(qe,O);return z.position.set(f,y+R/2,b),z.scale.set(S,R,D),z.castShadow=!0,z.receiveShadow=!0,l.add(z),z}function ke(l,f,y,b,S,R,D){let O=new Je(Re,D);return O.position.set(f,y+R/2,b),O.scale.set(S,R,S),O.castShadow=!0,l.add(O),O}let ln=new Map;function fe(l,f,y="#777865"){let b=ln.get(l);b||(b={p:[],c:[]},ln.set(l,b));let S=Ve(y);for(let R=1;R<f.length;R++)b.p.push(...f[R-1],...f[R]),b.c.push(S.r,S.g,S.b,S.r,S.g,S.b)}let gn=new Map,j=l=>{if(typeof l!="string")return Ve(l);let f=gn.get(l);return f||gn.set(l,f=Ve(l)),f};class kt{constructor(){this.p=[],this.c=[],this.uv=[],this.ids=[]}tri(f,y,b,S="#ffffff",R=null,D=-1){this.p.push(f[0],f[1],f[2],y[0],y[1],y[2],b[0],b[1],b[2]);let O=j(S),z=O.r,I=O.g,Y=O.b;this.c.push(z,I,Y,z,I,Y,z,I,Y),R?this.uv.push(R[0][0],R[0][1],R[1][0],R[1][1],R[2][0],R[2][1]):this.uv.push(f[0]/8,f[2]/8,y[0]/8,y[2]/8,b[0]/8,b[2]/8),this.ids.push(D)}quad(f,y,b,S,R,D=null,O=-1){this.tri(f,y,b,R,D?[D[0],D[1],D[2]]:null,O),this.tri(f,b,S,R,D?[D[0],D[2],D[3]]:null,O)}mesh(f,y){let b=new Rn;b.setAttribute("position",new Qe(this.p,3)),b.setAttribute("color",new Qe(this.c,3)),b.setAttribute("uv",new Qe(this.uv,2)),b.computeVertexNormals();let S=new Je(b,f);return S.castShadow=!0,S.receiveShadow=!0,S.userData.triangleIds=this.ids,y.add(S),S}}let Me=l=>l*l*(3-2*l),nt=(()=>{let l=Di(4711),f=256,y=new Float32Array(f*f);for(let S=0;S<y.length;S++)y[S]=l();let b=(S,R)=>{let D=Math.floor(S),O=Math.floor(R),z=S-D,I=R-O,Y=Me,X=(W,tt)=>y[(tt&255)*f+(W&255)];return(X(D,O)*(1-Y(z))+X(D+1,O)*Y(z))*(1-Y(I))+(X(D,O+1)*(1-Y(z))+X(D+1,O+1)*Y(z))*Y(I)};return(S,R)=>.55*b(S/400+31,R/400+17)+.3*b(S/160+5,R/160+93)+.15*b(S/60+71,R/60+3)})(),mt=(l,f,y)=>y<100||y>1310?0:ri((nt(l,f)-.42)/.2,0,1),Jt=rr?1024:2048,pe=document.createElement("canvas");pe.width=pe.height=Jt;let Zt=pe.getContext("2d"),ut=(l,f)=>[(l+n/2)/n*Jt,(f+s/2)/s*Jt],G=document.createElement("canvas");G.width=G.height=1024;let Tt=G.getContext("2d"),$t=(l,f)=>[(l+n/2)/n*1024,(f+s/2)/s*1024];function ie(l,f,y,b=!1){l.beginPath(),f.forEach((S,R)=>{let D=y(...S);R?l.lineTo(...D):l.moveTo(...D)}),b&&l.closePath()}let ce=Zt.createImageData(Jt,Jt),De=Di(23),te=new V,Ie=new V(-.72,.53,-.42).normalize();for(let l=0;l<Jt;l++)for(let f=0;f<Jt;f++){let y=(f/Jt-.5)*n,b=(l/Jt-.5)*s,S=d(y,b),R=d(y+30,b),D=d(y-30,b),O=d(y,b+30),z=d(y,b-30),I=(R-D)/60,Y=(O-z)/60,X=ri(-(R+D+O+z-4*S)/900*14,-.22,.22);te.set(-I,1,-Y).normalize();let W=x(S),tt=1/Math.sqrt(1+(I*I+Y*Y)/(h*h)),q=ri((1-tt-.27)*2.8,0,.67)*(W>720?1:.35),rt=(De()-.5)*10,dt=Math.sin(y*.008)*Math.cos(b*.007)*4,It=ri((W-430)/760,0,1),lt=It+(Math.floor(It*5)+Me(Math.min(1,Math.max(0,(It*5%1-.35)/.3)))-It*5)/5*.6,Nt=ri(1-lt*2,0,1),Xt=ri(lt*2-1,0,1),bt=Math.max(0,te.dot(Ie)),B=[0,1,2].map(st=>[136,184,96][st]*Nt+[86,146,74][st]*(1-Nt-Xt)+[108,146,92][st]*Xt+dt),at=(.55+.55*bt)*(1+X),yt=(l*Jt+f)*4;{let st=mt(y,b,W)*(1-q*1.4),xt=.82+.3*nt(y*7.3,b*7.3);if(st>0)for(let ft=0;ft<3;ft++)B[ft]+=([44,104,62][ft]*xt-B[ft])*Me(Math.min(1,st))*.78}for(let st=0;st<3;st++)ce.data[yt+st]=(B[st]*(1-q)+[200,190,164][st]*q)*at+[6,4,-6][st]*bt+[-6,-2,8][st]*(1-bt)+rt;ce.data[yt+3]=255}Zt.putImageData(ce,0,0);for(let l of e.areas)["residential","religious","parking","water","grass","meadow","plaza","site"].includes(l.kind)&&(ie(Zt,l.ring,ut,!0),Zt.fillStyle={residential:"#b7b6a0",religious:"#bdb9a6",parking:"#92998f",water:"#4fa6d8",grass:"#849268",meadow:"#899767",plaza:"#b9b4a1",site:"#a9a89c"}[l.kind],Zt.fill(),["residential","religious","parking","water","plaza","site"].includes(l.kind)&&(ie(Tt,l.ring,$t,!0),Tt.fill()));Zt.lineJoin="round";for(let l of e.buildings)l.style==="rural"||l.style==="tiantai"||(ie(Zt,l.ring,ut,!0),Zt.strokeStyle="#a9a797",Zt.lineWidth=Math.max(1.2,7/n*Jt),Zt.stroke());for(let l of e.buildings)ie(Zt,l.ring,ut,!0),Zt.fillStyle="#bcbcaf",Zt.fill(),ie(Tt,l.ring,$t,!0),Tt.fill(),Tt.lineWidth=3,Tt.stroke();for(let l of e.roads)ie(Tt,l.pts,$t),Tt.lineWidth=Math.max(2,(l.width+7)/n*1024),Tt.stroke();for(let l of e.water)ie(Zt,l.pts,ut),Zt.strokeStyle="#4a9fd0",Zt.lineWidth=l.kind==="river"?3:1,Zt.stroke(),ie(Tt,l.pts,$t),Tt.lineWidth=5,Tt.stroke();let He=Tt.getImageData(0,0,1024,1024).data,Fe=(l,f)=>{let[y,b]=$t(l,f).map(Math.floor);return y<0||b<0||y>=1024||b>=1024||He[(b*1024+y)*4+3]>0},sn=rr?2048:4096,mn=document.createElement("canvas");mn.width=mn.height=sn;let dn=mn.getContext("2d"),Pn=new ns(mn);Pn.flipY=!1,Pn.generateMipmaps=!1,Pn.minFilter=Pn.magFilter=xs;let Tn=new ns(pe);Tn.colorSpace=Fn,Tn.anisotropy=g.capabilities.getMaxAnisotropy();let Gn=new es(n,s,r-1,r-1).rotateX(-Math.PI/2);for(let l=0;l<c.length;l++)Gn.attributes.position.setY(l,c[l]);Gn.computeVertexNormals();let di=new Je(Gn,St("#ffffff",{map:Tn}));di.receiveShadow=!0,zt.add(di),v&&zt.add(g1(v,tp,n,s,St("#ffffff",{map:Tn})));let is={o:new Bn(0,0,1,0),s:new Bn(1,0,1,0)},ss=v?{o:new Bn(...v.origin,v.fz,-v.fx),s:new Bn(-18,18,-14,14)}:{o:new Bn(0,0,1,0),s:new Bn(1,0,1,0)},Nn=(l,f)=>{let y=is.o,b=is.s,S=l-y.x,R=f-y.y,D=S*y.z+R*y.w,O=S*y.w-R*y.z;return D>b.x-3&&D<b.y+3&&O>b.z-3&&O<b.w+3};{let l=document.createElement("canvas");l.width=l.height=256;let f=l.getContext("2d"),y=f.createImageData(256,256),b=Di(7),S=(I,Y)=>{let X=new Float32Array((I+1)*(I+1)),W=Di(Y);for(let tt=0;tt<X.length;tt++)X[tt]=W();return(tt,q)=>{let rt=tt*I,dt=q*I,It=Math.floor(rt),lt=Math.floor(dt),Nt=rt-It,Xt=dt-lt,bt=at=>at*at*(3-2*at),B=(at,yt)=>X[yt%I*(I+1)+at%I];return(B(It,lt)*(1-bt(Nt))+B(It+1,lt)*bt(Nt))*(1-bt(Xt))+(B(It,lt+1)*(1-bt(Nt))+B(It+1,lt+1)*bt(Nt))*bt(Xt)}},R=S(64,11),D=S(16,12),O=S(8,13);for(let I=0;I<256;I++)for(let Y=0;Y<256;Y++){let X=Y/256,W=I/256,tt=(I*256+Y)*4,q=.55*R(X,W)+.45*b();y.data[tt]=q*255,y.data[tt+1]=(.6*D(X,W)+.4*O(X,W))*255,y.data[tt+2]=128,y.data[tt+3]=255}f.putImageData(y,0,0);let z=new ns(l);z.wrapS=z.wrapT=oo,z.anisotropy=8,di.material.onBeforeCompile=I=>{I.uniforms.detailMap={value:z},I.uniforms.roadMask={value:Pn},I.uniforms.terrainWD={value:new xe(n,s)},I.uniforms.cutO={value:is.o},I.uniforms.cutS={value:is.s},I.uniforms.checkpointO={value:ss.o},I.uniforms.checkpointS={value:ss.s},I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vDetailPos=(modelMatrix*vec4(transformed,1.0)).xyz;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;uniform sampler2D detailMap;uniform vec4 cutO;uniform vec4 cutS;uniform sampler2D roadMask;uniform vec2 terrainWD;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(texture2D(roadMask,vDetailPos.xz/terrainWD+.5).r>.5)discard;
{vec2 dq=vDetailPos.xz-cutO.xy;float cu=dot(dq,cutO.zw),cv=dot(dq,vec2(cutO.w,-cutO.z));if(cu>cutS.x&&cu<cutS.y&&cv>cutS.z&&cv<cutS.w)discard;}`).replace("#include <map_fragment>",`#include <map_fragment>
{float near=smoothstep(1600.0,150.0,length(vDetailPos-cameraPosition));float fine=texture2D(detailMap,vDetailPos.xz/7.0).r;float mid=texture2D(detailMap,vDetailPos.xz/61.0).g;diffuseColor.rgb*=mix(1.0,0.74+0.38*fine+0.22*(mid-0.5),near);}`);let Y=I.fragmentShader;I.fragmentShader=Y.replace("uniform vec4 cutS;","uniform vec4 cutS;uniform vec4 checkpointO;uniform vec4 checkpointS;").replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{vec2 dq=vDetailPos.xz-checkpointO.xy;float cu=dot(dq,checkpointO.zw),cv=dot(dq,vec2(-checkpointO.w,checkpointO.z));if(cu>checkpointS.x&&cu<checkpointS.y&&cv>checkpointS.z&&cv<checkpointS.w)discard;}`)},di.material.needsUpdate=!0}let En=new kt,Zi=[];for(let l=0;l<r;l++)Zi.push([l,0]);for(let l=1;l<r;l++)Zi.push([r-1,l]);for(let l=r-2;l>=0;l--)Zi.push([l,r-1]);for(let l=r-2;l>=0;l--)Zi.push([0,l]);for(let l=1;l<Zi.length;l++){let[f,y]=Zi[l-1],[b,S]=Zi[l],R=-n/2+f*n/(r-1),D=-s/2+y*s/(r-1),O=-n/2+b*n/(r-1),z=-s/2+S*s/(r-1);En.quad([R,c[y*r+f],D],[O,c[S*r+b],z],[O,p-90,z],[R,p-90,D],"#8f8974")}{let l=En.mesh(St("#ffffff",{vertexColors:!0,side:pn}),zt),f=l.geometry.attributes.position,y=l.geometry.attributes.color,b=Ve("#6c6f5c"),S=Ve("#f3d6b2"),R=new un;for(let D=0;D<f.count;D++)R.copy(b).lerp(S,f.getY(D)<p-80?1:0),y.setXYZ(D,R.r,R.g,R.b);l.castShadow=l.receiveShadow=!1}Ct("#load-text").textContent="\u6309\u771F\u5B9E\u8F6E\u5ED3\u91CD\u5EFA\u5C4B\u9876\u3001\u7A97\u6237\u548C\u6CBF\u8857\u7ACB\u9762",await w1();function H(l){let f=document.createElement("canvas");f.width=f.height=256;let y=f.getContext("2d");y.fillStyle=l==="roof"?"#e4e2da":"#e6e3d9",y.fillRect(0,0,256,256);let b=Di(l==="roof"?44:98);for(let R=0;R<3500;R++)y.fillStyle=`rgba(${b()>.5?"255,255,255":"50,55,44"},${b()*.07})`,y.fillRect(b()*256,b()*256,1+b()*3,1+b()*2);if(l==="roof"){for(let R=0;R<256;R+=12)y.fillStyle="#e3dfd540",y.fillRect(R,0,3,256),y.fillStyle="#222c2c2c",y.fillRect(R+8,0,2,256);for(let R=0;R<256;R+=20)y.fillStyle="#23333122",y.fillRect(0,R,256,1)}let S=new ns(f);return S.wrapS=S.wrapT=oo,S.colorSpace=Fn,S.anisotropy=8,S}let gt={"#6A6F72":"#7b8da2","#8A4B35":"#a9483a","#B4623F":"#c9603d","#D9A93A":"#f6c02c","#7A2E26":"#b63a2a","#8C6A3E":"#b98a45","#3D4141":"#6f7f92","#C0582E":"#dc6435"},Ut={"#F0EEE8":"#fbf4e6","#D8D6CF":"#e6dece","#EAEAE6":"#f5efe2","#D8A035":"#f2b33a","#E4D9C4":"#f3e3c0"},Ht=H("roof"),Lt=H("wall"),Ue=new kt,We=new kt,rn=new kt,on=new kt,fn=new kt,hn=[],an=[],kn=[],Si=[],oi="overture-6eed6b02-0a6b-40b7-9326-5247a9383063",fs=new Set([609757872,609561169,e.buildings.find(l=>l.id===oi)?.osmId,609909704,609909706]);for(let l of e.areas)for(let f of l.frame?.replaces||[])fs.add(e.buildings.find(y=>y.id===f)?.osmId);let ni=["#D9A93A","#7A2E26","#C0582E"],yn=e.buildings.filter(l=>l.style==="temple"&&l.area>=240&&(ni.includes(l.roofColor)||l.osmId===609990009));for(let l of yn)fs.add(l.osmId);let or=Am,Wn=new Set(Object.values(or));for(let l of Wn)fs.add(l);let ds=[],Zo=[],qs=(l,f)=>{let y=new un(l);return y.offsetHSL(0,0,f),"#"+y.getHexString()};for(let l=0;l<e.buildings.length;l++){let he=function(Rt){let qt=-(Rt[0]-Xt)*Nt+(Rt[1]-bt)*lt;return b+at*ri(1-Math.abs(qt)/B,0,1)},f=e.buildings[l];if(fs.has(f.osmId))continue;let y=f.ring,b=f.base+f.wallHeight,S=Di(f.osmId),R=S(),D=f.style==="temple",O=Ut[f.wallColor]||f.wallColor||(f.precinct==="\u767E\u5C81\u5BAB"?"#e8dfc2":f.kind==="temple"?f.roofColor==="gold"?"#cdb787":"#e6dbc1":"#ebe6d9"),z=gt[f.roofColor]||(f.roofColor?.startsWith("#")?f.roofColor:f.roofColor==="gold"?"#c1a14e":"#5b6062"),I=qs(z,(R-.5)*.06),Y=f.levels||2,X=(f.wallHeight-.35)/Y,W=!!f.lattice,tt=(f.eave??.5)*1.6,q=W?"#2f2721":"#56676a",rt=W?"#3a3029":"#687675",dt=0;y.forEach((Rt,qt)=>{let _e=y[(qt+1)%y.length];dt+=Rt[0]*_e[1]-_e[0]*Rt[1]});let It=new Set(f.partyEdges||[]);for(let Rt=0;Rt<y.length;Rt++){let en=function(zn,Xn,wn,Ss,rs,Zn,aa=.035,hl=null,_c=!1){let la=qt[0]+me*Xn+et*aa,Fi=qt[1]+se*Xn+Vt*aa,ji=Ss/2,os=_c?Ne:me,Er=_c?Ke:se;zn.quad([la-os*ji,wn,Fi-Er*ji],[la+os*ji,wn,Fi+Er*ji],[la+os*ji,wn+rs,Fi+Er*ji],[la-os*ji,wn+rs,Fi-Er*ji],Zn,hl)},qt=y[Rt],_e=y[(Rt+1)%y.length],ve=Math.hypot(_e[0]-qt[0],_e[1]-qt[1]);if(ve<.1)continue;let Z=Math.min(f.base,d(...qt)-.12),Et=Math.min(f.base,d(..._e)-.12),wt=D?f.base+.5:Math.min(f.base+.5,Z+1.2),Ft=D?f.base+.5:Math.min(f.base+.5,Et+1.2);if(Ue.quad([qt[0],wt,qt[1]],[_e[0],Ft,_e[1]],[_e[0],b,_e[1]],[qt[0],b,qt[1]],O,[[0,wt/8],[ve/8,Ft/8],[ve/8,b/8],[0,b/8]],l),(wt-Z>.25||Ft-Et>.25)&&rn.quad([qt[0],Z,qt[1]],[_e[0],Et,_e[1]],[_e[0],Ft,_e[1]],[qt[0],wt,qt[1]],"#9c9a93",null,l),It.has(Rt))continue;let et=(dt>0?1:-1)*(_e[1]-qt[1])/ve,Vt=(dt>0?-1:1)*(_e[0]-qt[0])/ve,me=(_e[0]-qt[0])/ve,se=(_e[1]-qt[1])/ve,Ne=Vt,Ke=-et,hr=Rt===f.front&&f.frontDist!=null&&f.frontDist<14,Fs=f.shopfront&&hr&&ve>2.4;if(ve>2.4){let zn=Math.max(1,Math.floor(ve/(D?3.1:3.3))),Xn=D?0:-Math.floor((f.base+.35-Math.min(wt,Ft))/X);for(let wn=Xn;wn<Y;wn++)if(!(wn===0&&Fs))for(let Ss=0;Ss<zn;Ss++){if(Rt!==f.front||wn!==Y-1||Ss%2)continue;let rs=(Ss+.5)*ve/zn,Zn=f.base+.35+wn*X+(wn===0?.95:.8),aa=Math.min(1.75,X*.54),hl=D?1.3:W?1.1:1.4;wn<0&&Zn<wt+(Ft-wt)*rs/ve+.35||en(on,rs,Zn,hl,aa,(Ss+wn)%3?q:rt,.055)}if(Rt===f.front&&!Fs&&!D&&ve>3&&(en(on,ve/2,f.base+.33,1.3,2.35,"#3a342d",.07),f.lanterns))for(let wn of[-1.15,1.15])ds.push([qt[0]+me*(ve/2+wn)+et*.45,f.base+2.45,qt[1]+se*(ve/2+wn)+Vt*.45])}if(Fs){let zn=Math.max(1,Math.floor(ve/3.2)),Xn=ve/zn;for(let wn=0;wn<zn;wn++){let Ss=(wn+.5)*Xn;en(on,Ss,f.base+.42,Xn-.42,2.3,wn%2?"#2b2622":"#322b25",.06),f.lanterns&&wn<4&&ds.push([qt[0]+me*(Ss-Xn/2+.3)+et*.62,f.base+2.55,qt[1]+se*(Ss-Xn/2+.3)+Vt*.62])}en(fn,ve/2,f.base+2.78,ve-.1,.42,f.style==="oldStreet"?"#7b2d22":"#6d5a45",.07)}}let[lt,Nt]=f.axis,[Xt,bt]=f.rectCenter,B=Math.max(.8,f.depth/2),at=f.roofRise;if([541482372,538484526,538484527,538484528,609990014,609990009].includes(f.osmId))continue;let st=(Rt,qt)=>[Rt/6,qt/6],xt=f.area/Math.max(1,f.width*f.depth),ft=f.partyGable?.12:tt,ot=f.partyEave?Math.min(tt,.15):tt;if(f.hip&&xt>.82){let Rt=f.width/2+ft,qt=f.depth/2+ot,_e=b-at*ot/B,ve=Math.max(0,f.width/2-f.depth/2),Z=(se,Ne,Ke)=>[Xt+lt*se-Nt*Ne,Ke,bt+Nt*se+lt*Ne],Et=Z(-Rt,-qt,_e),wt=Z(Rt,-qt,_e),Ft=Z(Rt,qt,_e),et=Z(-Rt,qt,_e),Vt=Z(-ve,0,b+at),me=Z(ve,0,b+at);We.quad(Et,wt,me,Vt,I,[st(-Rt,-qt),st(Rt,-qt),st(ve,0),st(-ve,0)],l),We.quad(Ft,et,Vt,me,I,[st(Rt,qt),st(-Rt,qt),st(-ve,0),st(ve,0)],l),We.tri(wt,Ft,me,qs(z,-.03),[st(Rt,-qt),st(Rt,qt),st(ve,0)],l),We.tri(et,Et,Vt,qs(z,-.03),[st(-Rt,qt),st(-Rt,-qt),st(-ve,0)],l);for(let[se,Ne]of[[Et,wt],[wt,Ft],[Ft,et],[et,Et],[Vt,me],[Et,Vt],[wt,me],[Ft,me],[et,Vt]])hn.push(...se,...Ne);continue}let At=f.horseHead?1:1+2*ft/Math.max(2,f.width),Ce=1+2*ot/Math.max(2,f.depth),Dt=Rt=>{let qt=(Rt[0]-Xt)*lt+(Rt[1]-bt)*Nt,_e=-(Rt[0]-Xt)*Nt+(Rt[1]-bt)*lt,ve=qt*At,Z=_e*Ce;return[Xt+lt*ve-Nt*Z,b+at*(1-Math.abs(Z)/B),bt+Nt*ve+lt*Z,ve,Z]};for(let Rt=0;Rt<y.length;Rt++){let qt=y[Rt],_e=y[(Rt+1)%y.length],ve=-(qt[0]-Xt)*Nt+(qt[1]-bt)*lt,Z=-(_e[0]-Xt)*Nt+(_e[1]-bt)*lt,Et=Math.hypot(_e[0]-qt[0],_e[1]-qt[1]),wt=ve*Z<0;if(wt&&f.horseHead&&Et>4){let et=Et>9?5:3,Vt=et===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let me=0;me<et;me++){let se=me/et,Ne=(me+1)/et,Ke=[qt[0]+(_e[0]-qt[0])*se,qt[1]+(_e[1]-qt[1])*se],en=[qt[0]+(_e[0]-qt[0])*Ne,qt[1]+(_e[1]-qt[1])*Ne],hr=b+(at+.95)*Vt[me]+.25,Fs=Math.max(he(Ke),he(en))+.45,zn=Math.max(hr,Fs);Ue.quad([Ke[0],b,Ke[1]],[en[0],b,en[1]],[en[0],zn,en[1]],[Ke[0],zn,Ke[1]],O,null,l);let Xn=-(_e[1]-qt[1])/Et*.3,wn=(_e[0]-qt[0])/Et*.3;fn.quad([Ke[0]-Xn,zn-.04,Ke[1]-wn],[en[0]-Xn,zn-.04,en[1]-wn],[en[0],zn+.2,en[1]],[Ke[0],zn+.2,Ke[1]],"#3e4144"),fn.quad([Ke[0],zn+.2,Ke[1]],[en[0],zn+.2,en[1]],[en[0]+Xn,zn-.04,en[1]+wn],[Ke[0]+Xn,zn-.04,Ke[1]+wn],"#3e4144")}continue}let Ft=[qt];if(wt){let et=ve/(ve-Z);Ft.push([qt[0]+(_e[0]-qt[0])*et,qt[1]+(_e[1]-qt[1])*et])}Ft.push(_e);for(let et=1;et<Ft.length;et++){let Vt=Ft[et-1],me=Ft[et];Ue.quad([Vt[0],b,Vt[1]],[me[0],b,me[1]],[me[0],he(me),me[1]],[Vt[0],he(Vt),Vt[1]],O,null,l)}}for(let Rt of f.roofTriangles){let qt=Rt.map(Dt);We.tri(...qt.map(_e=>_e.slice(0,3)),I,qt.map(_e=>st(_e[3],_e[4])),l)}for(let Rt=0;Rt<y.length;Rt++){let qt=Dt(y[Rt]),_e=Dt(y[(Rt+1)%y.length]);hn.push(qt[0],qt[1]+.06,qt[2],_e[0],_e[1]+.06,_e[2])}}let $a=Ue.mesh(St("#ffffff",{vertexColors:!0,map:Lt,side:pn}),jt),Ui=We.mesh(St("#ffffff",{vertexColors:!0,map:Ht,side:pn}),jt);if(kn.push(rn.mesh(St("#ffffff",{vertexColors:!0,side:pn}),jt)),Si.push(on.mesh(St("#ffffff",{vertexColors:!0,roughness:.4,metalness:.05,side:pn}),jt)),fn.mesh(St("#ffffff",{vertexColors:!0,side:pn}),jt),kn.push($a,Ui),ds.length){let l=ze=new Nr(Le(Fr[fi].hiShapes).lantern,K({color:"#c8261c",emissive:"#8a1208",emissiveIntensity:.55,roughness:.5}),ds.length),f=new _i;ds.forEach((y,b)=>{f.position.set(...y),f.scale.set(1,1.25,1),f.updateMatrix(),l.setMatrixAt(b,f.matrix)}),jt.add(l),Si.push(l)}if(Zo.length){let l=new Nr(new bi(.8,.55,.3),St("#d8d8d2",{roughness:.6}),Zo.length),f=new _i;Zo.forEach((y,b)=>{f.position.set(y[0],y[1],y[2]),f.rotation.set(0,y[3],0),f.updateMatrix(),l.setMatrixAt(b,f.matrix)}),jt.add(l)}let ar=new Rn;ar.setAttribute("position",new Qe(hn,3)),jt.add(new Fo(ar,new ao({color:"#2b2420",transparent:!0,opacity:.9})));function ps(l,f,y,b,S,R,D,O=ye,{hip:z=!1,upturn:I=!1}={}){let Y=new kt,X=S/2,W=R/2,tt=z?Math.max(1,X-W*.8):X,q=[f-X,y+(I?.6:0),b-W],rt=[f+X,y+(I?.6:0),b-W],dt=[f+X,y+(I?.6:0),b+W],It=[f-X,y+(I?.6:0),b+W],lt=[f-tt,y+D,b],Nt=[f+tt,y+D,b];Y.quad(q,rt,Nt,lt,"#ffffff"),Y.quad(It,lt,Nt,dt,"#ffffff"),Y.tri(q,lt,It,"#ffffff"),Y.tri(rt,dt,Nt,"#ffffff");let Xt=O.clone();if(Xt.map=Ht,Xt.side=pn,Y.mesh(Xt,l),fe(l,[lt,Nt],O===pt?"#ba9144":"#5b6459"),I)for(let[bt,B,at,yt]of[[f-X,b-W,-1,-1],[f+X,b-W,1,-1],[f-X,b+W,-1,1],[f+X,b+W,1,1]])fe(l,[[bt-at*3,y+.03,B-yt*1.8],[bt,y+.6,B],[bt+at*.65,y+1.05,B+yt*.5]],"#71694c")}function pi(l,f,y){let b=new An;return b.position.set(l,d(l,f),f),b.userData.landmark=y,b.userData.placeId=gl(y),jt.add(b),an.push(b),b}function br(l,f,y,b){let S=Math.atan2(y,b),R=Math.cos(S),D=Math.sin(S);return{rot:S,wp:(O,z)=>[l+O*R+z*D,f-O*D+z*R]}}function _n(l,f,y,b,S,R,D,O){let z=(W,tt,q)=>[[0,0],[W/8,0],[W/8,q/8],[0,q/8]],I=S-b,Y=y-f,X=D-R;l.quad([f,b,D],[y,b,D],[y,S,D],[f,S,D],O,z(Y,0,I)),l.quad([y,b,R],[f,b,R],[f,S,R],[y,S,R],O,z(Y,0,I)),l.quad([y,b,D],[y,b,R],[y,S,R],[y,S,D],O,z(X,0,I)),l.quad([f,b,R],[f,b,D],[f,S,D],[f,S,R],O,z(X,0,I)),l.quad([f,S,D],[y,S,D],[y,S,R],[f,S,R],O,[[f/8,D/8],[y/8,D/8],[y/8,R/8],[f/8,R/8]])}let Ls=new Map;{let l=e.buildings.find(f=>f.name==="\u5316\u57CE\u5BFA");if(l){let[f,y]=l.rectCenter,{rot:b,wp:S}=br(f,y,-l.axis[0],-l.axis[1]),R=l.depth/2,D=l.width/2,O=l.width/58.75,z=pi(f,y,"\u5316\u57CE\u5BFA");z.rotation.y=b;let I=z.position.y,Y=Ut[l.wallColor]||l.wallColor||"#fbf4e6",X=gt[l.roofColor]||l.roofColor||"#7b8da2",W="#3e4144",tt="#4a4f50",q=new kt,rt=new kt,dt=new kt,It=(yt,st,xt)=>{let ft=xt===Math.max?-1e9:1e9;for(let ot=0;ot<=4;ot++)for(let At=-2;At<=2;At++)ft=xt(ft,d(...S(At*R/2,yt+(st-yt)*ot/4)));return ft-I},lt=[{name:"\u7075\u5B98\u6BBF",hall:8,court:3.75,doc:3.7,h:6,rise:2.4,wing:2.6},{name:"\u5929\u738B\u6BBF",hall:9.5,court:4.5,doc:5.2,h:6.4,rise:2.85,wing:2.6},{name:"\u5927\u96C4\u5B9D\u6BBF",hall:11.5,court:7.5,doc:6.4,h:8,rise:3.45,wing:3},{name:"\u85CF\u7ECF\u697C",hall:14,court:0,doc:9.1,h:10.5,rise:4.2}],Nt=d(...S(0,D+6))-I,Xt=D,bt=-1e9;for(let yt of lt){yt.front=Xt,yt.hallBack=Xt-yt.hall*O,yt.back=yt.hallBack-yt.court*O,Xt=yt.back,yt.y=Math.max(Nt+yt.doc,It(yt.back,yt.front,Math.max)+.3,bt),bt=yt.y;let st=It(yt.back,yt.front,Math.min)-1.2;_n(dt,-R,R,st,yt.y,yt.back,yt.front,"#b9b7a4")}let B=.8;for(let[yt,st]of lt.entries()){let xt=st.hallBack,ft=st.front,ot=(xt+ft)/2,At=(ft-xt)/2,Ce=st.y+st.h,Dt=Ce+st.rise,he=Ce-st.rise*B/At,Rt=Math.hypot(At+B,Dt-he);_n(q,-R,R,st.y,Ce,xt,ft,Y);for(let Z of[-1,1])q.tri([Z*R,Ce,xt],[Z*R,Ce,ft],[Z*R,Dt,ot],Y,[[0,0],[At/4,0],[At/8,st.rise/8]]);rt.quad([-R,he,ft+B],[R,he,ft+B],[R,Dt,ot],[-R,Dt,ot],X,[[-R/6,0],[R/6,0],[R/6,Rt/6],[-R/6,Rt/6]]),rt.quad([R,he,xt-B],[-R,he,xt-B],[-R,Dt,ot],[R,Dt,ot],X,[[R/6,0],[-R/6,0],[-R/6,Rt/6],[R/6,Rt/6]]),_n(dt,-R,R,Dt-.12,Dt+.32,ot-.22,ot+.22,tt);let qt=st.hall>9?5:3,_e=qt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let Z of[-1,1])for(let Et=0;Et<qt;Et++){let wt=xt+(ft-xt)*Et/qt,Ft=xt+(ft-xt)*(Et+1)/qt,et=Ce+(st.rise+.95)*_e[Et]+.3,Vt=Z*R-Z*.36,me=Z*R+Z*.06,se=Z*R-Z*.48,Ne=Z*R+Z*.18;_n(q,Math.min(Vt,me),Math.max(Vt,me),Ce,et,wt,Ft,Y),_n(dt,Math.min(se,Ne),Math.max(se,Ne),et,et+.2,wt-.06,Ft+.06,W)}let ve=ft+.06;if(yt===0){for(let Z of[-R*.46,0,R*.46]){let Et=Z?2.6:3.3,wt=Z?3.7:4.5,Ft=new Or;Ft.moveTo(-Et/2,0),Ft.lineTo(Et/2,0),Ft.lineTo(Et/2,wt-Et/2),Ft.absarc(0,wt-Et/2,Et/2,0,Math.PI,!1),Ft.lineTo(-Et/2,0);let et=new Je(new Hl(Ft,14),U);et.position.set(Z,st.y+.02,ve),z.add(et)}_n(dt,-2.2,2.2,st.y+4.9,st.y+5.7,ve,ve+.12,"#2b2622");for(let Z of[-R*.7,-R*.23,R*.23,R*.7]){let Et=new Je(new Xi(.42,10,7),ge);Et.position.set(Z,Ce-.75,ft+.55),Et.scale.y=1.22,z.add(Et)}}else if(yt===1){_n(dt,-1.8,1.8,st.y,st.y+3.4,ve-.02,ve+.06,"#3a2a1f");for(let Z of[-1,1])_n(dt,Z*5.2-1.1,Z*5.2+1.1,st.y+1.4,st.y+3.2,ve-.02,ve+.05,"#3a3029")}else if(yt===2){for(let Et=0;Et<=5;Et++){let wt=-R+1.2+Et*(2*R-2.4)/5;ke(z,wt,st.y,ft+.42,.2,st.h-.1,ge)}for(let Et=0;Et<5;Et++){let wt=-R+1.2+(Et+.5)*(2*R-2.4)/5,Ft=(2*R-2.4)/5-.5;_n(dt,wt-Ft/2,wt+Ft/2,st.y+.2,st.y+st.h*.72,ve-.02,ve+.05,"#8a3a2a");for(let et=1;et<4;et++)_n(dt,wt-Ft/2,wt+Ft/2,st.y+.2+et*st.h*.18-.04,st.y+.2+et*st.h*.18+.04,ve,ve+.08,"#4a2a20")}_n(dt,-2,2,Ce-1.3,Ce-.5,ve+.05,ve+.14,"#2b2622")}else{for(let Z of[ft+.05,xt-.05])for(let Et=0;Et<3;Et++)for(let wt=0;wt<5;wt++){let Ft=-R+(wt+.5)*2*R/5,et=st.y+.9+Et*3.3;_n(dt,Ft-.85,Ft+.85,et,et+1.7,Z-.03,Z+.03,"#3a2a1f"),_n(dt,Ft-.04,Ft+.04,et,et+1.7,Z-.05,Z+.05,"#5a4633")}for(let Z=1;Z<3;Z++)_n(dt,-R,R,st.y+Z*3.3+.2,st.y+Z*3.3+.38,ft,ft+.45,"#5a4633")}if(st.court>0){let Z=st.back,Et=st.hallBack,wt=st.wing;for(let se of[-1,1]){let Ne=se*R,Ke=se*(R-wt),en=yt===2?3.2:3.6,hr=st.y+en+1.1,Fs=st.y+en-.1;_n(q,Math.min(Ne,Ke),Math.max(Ne,Ke),st.y,st.y+en,Z+.02,Et-.02,Y),_n(q,Math.min(Ne,Ne-se*.3),Math.max(Ne,Ne-se*.3),st.y+en,hr,Z+.02,Et-.02,Y),rt.quad([Ne,hr,Z],[Ne,hr,Et],[Ke-se*.6,Fs,Et],[Ke-se*.6,Fs,Z],X,[[Z/6,0],[Et/6,0],[Et/6,(wt+.6)/6],[Z/6,(wt+.6)/6]]);let zn=Ke-se*.05;if(yt===2)for(let Xn=0;Xn<4;Xn++){let wn=Z+(Et-Z)*(Xn+.5)/4;_n(dt,Math.min(zn,zn-se*.18),Math.max(zn,zn-se*.18),st.y+.3,st.y+2.3,wn-.55,wn+.55,"#77736a")}else for(let Xn=0;Xn<2;Xn++){let wn=Z+(Et-Z)*(Xn+.5)/2;_n(dt,Math.min(zn,zn-se*.06),Math.max(zn,zn-se*.06),st.y+1,st.y+2.6,wn-.7,wn+.7,"#3a3029")}}let Ft=lt[yt+1],et=Ft.y-st.y,Vt=Math.max(1,Math.ceil(et/.18)),me=Math.min(.32,(Et-Z)*.7/Vt);for(let se=0;se<Vt;se++)_n(dt,-3,3,st.y-.05,Ft.y-se*et/Vt,Z+se*me,Z+(se+1)*me,"#c2bfb0")}}{let yt=lt[0],st=d(...S(0,D+3))-I,xt=yt.y-st;if(xt>.25){let ft=Math.ceil(xt/.17),ot=.33;for(let At=0;At<ft;At++)_n(dt,-4.5,4.5,Math.min(st,Nt)-1,yt.y-(At+1)*xt/ft,D+At*ot,D+(At+1)*ot,"#c2bfb0");for(let At of[-1,1])_n(dt,At*5.4-.5,At*5.4+.5,st,st+.7,D+ft*ot-1.1,D+ft*ot-.1,"#9f9d92"),_n(dt,At*5.4-.35,At*5.4+.35,st+.7,st+1.8,D+ft*ot-.95,D+ft*ot-.25,"#9f9d92")}}q.mesh(St("#ffffff",{vertexColors:!0,map:Lt,side:pn}),z),rt.mesh(St("#ffffff",{vertexColors:!0,map:Ht,side:pn}),z),dt.mesh(St("#ffffff",{vertexColors:!0,side:pn}),z),Ls.set("\u5316\u57CE\u5BFA",I+lt[2].y+lt[2].h+lt[2].rise);let at=e.places.find(yt=>yt.n==="\u5316\u57CE\u5BFA");at&&(at.modelNote="\u6A21\u578B\u6309 OpenStreetMap \u5B9E\u6D4B\u5360\u5730\uFF08\u7EA6 59 \xD7 20 \u7C73\uFF0C\u8F74\u7EBF\u671D\u5411\u653E\u751F\u6C60\uFF09\u590D\u539F\u56DB\u8FDB\u9662\u843D\uFF1A\u7075\u5B98\u6BBF\u3001\u5929\u738B\u6BBF\u3001\u5927\u96C4\u5B9D\u6BBF\u3001\u85CF\u7ECF\u697C\uFF0C\u8FDB\u6DF1\u6309\u5B98\u65B9\u89C4\u5212\u6BD4\u4F8B\u7F29\u653E\uFF0C\u53F0\u57FA\u9010\u8FDB\u5347\u9AD8 3.7 / 1.5 / \u7EA6 1.2 / 2.7 \u7C73\uFF1B\u7B2C\u4E09\u3001\u56DB\u8FDB\u4E4B\u95F4\u4E3A\u7891\u5ECA\u9662\u3002\u5355\u4F53\u7ACB\u9762\u4E0E\u7EC6\u90E8\u4E3A\u8FD1\u4F3C\u3002")}}{let l=e.buildings.find(y=>y.id===oi),f=e.places.find(y=>y.n==="\u8089\u8EAB\u5B9D\u6BBF");if(l&&f){let[y,b]=l.rectCenter,{rot:S,wp:R}=br(y,b,-l.axis[0],-l.axis[1]),D=l.depth,O=l.width,z=pi(y,b,"\u8089\u8EAB\u5B9D\u6BBF");z.rotation.y=S;let I=z.position.y,Y=St("#55606a",{roughness:.7,metalness:.25}),X=-1e9,W=1e9;for(let Xt=-2;Xt<=2;Xt++)for(let bt=-2;bt<=2;bt++){let B=d(...R(Xt*D/4,bt*O/4));X=Math.max(X,B),W=Math.min(W,B)}let tt=X-I+.9,q=D-3.6,rt=O-3.6;re(z,0,W-I-1,0,D+1.2,tt-(W-I-1),O+1.2,F),re(z,0,tt,0,q,6.2,rt,ge),ps(z,0,tt+6.2,0,D+1.2,O+1.2,2.4,Y,{hip:!0,upturn:!0}),re(z,0,tt+6.2,0,q*.72,4.6,rt*.72,ge),ps(z,0,tt+10.8,0,q*.72+2.6,rt*.72+2.6,3.6,Y,{hip:!0,upturn:!0});let dt=[...Array(6)].map((Xt,bt)=>-(D/2-.45)+bt*(D-.9)/5),It=[1,2,3,4].map(Xt=>-(O/2-.45)+Xt*(O-.9)/5);for(let Xt of[-1,1]){for(let bt of dt)ke(z,bt,tt,Xt*(O/2-.45),.22,6.2,F);for(let bt of It)ke(z,Xt*(D/2-.45),tt,bt,.22,6.2,F)}for(let Xt of[-q/3,0,q/3])re(z,Xt,tt+.1,rt/2+.02,q/3-.5,4.3,.1,U);re(z,0,tt+4.8,rt/2+.08,2.6,.8,.12,pt);let lt=d(...R(0,O/2+2.5))-I,Nt=tt-lt;if(Nt>.2){let Xt=Math.ceil(Nt/.17);for(let bt=0;bt<Xt;bt++)re(z,0,lt-.6,O/2+.6+bt*.32+.16,6,tt-(bt+1)*Nt/Xt-(lt-.6),.32,F)}Ls.set("\u8089\u8EAB\u5B9D\u6BBF",I+tt+14.4),f.modelNote="\u6309\u5B98\u65B9\u63CF\u8FF0\u590D\u539F\u5317\u5411\u5165\u53E3\u3001\u7EA2\u5899\u3001\u6DF1\u8272\u94C1\u74E6\u91CD\u6A90\u6B47\u5C71\u3001\u7EA6 15 \u7C73\u6BBF\u9AD8\u4E0E 20 \u6839\u5916\u56F4\u77F3\u67F1\uFF1B\u4E3B\u6BBF\u843D\u5728\u5730\u56FE\u70B9\u4F4D\u5904\u7684\u5F71\u50CF\u8BC6\u522B\u8F6E\u5ED3\u4E0A\uFF0C\u4E24\u4FA7\u9EC4\u5899\u914D\u6BBF\u6309\u5404\u81EA\u8F6E\u5ED3\u5EFA\u6A21\u3002\u6BBF\u4F53\u6BD4\u4F8B\u4E0E\u53F0\u9636\u4E3A\u8FD1\u4F3C\u3002"}}function mi(l,f,y,{repeat:b=!1}={}){let S=document.createElement("canvas");S.width=l,S.height=f,y(S.getContext("2d"),l,f);let R=new ns(S);return R.colorSpace=Fn,R.anisotropy=8,b&&(R.wrapS=R.wrapT=oo),R}function Is(l,f,y,b,S,R,D,{back:O=!1,emissive:z=0}={}){let I=new Je(new es(S,R),K({map:D,roughness:.6,emissive:z?"#ffffff":"#000000",emissiveMap:z?D:null,emissiveIntensity:z}));return I.position.set(f,y+R/2,b),O&&(I.rotation.y=Math.PI),l.add(I),I}let uu='"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';function tp(l,f){let y=ri((l+n/2)/n*(r-1),0,r-1.001),b=ri((f+s/2)/s*(r-1),0,r-1.001),S=y|0,R=b|0,D=y-S,O=b-R,z=c[R*r+S],I=c[R*r+S+1],Y=c[(R+1)*r+S],X=c[(R+1)*r+S+1];return D+O<=1?z+D*(I-z)+O*(Y-z):X+(1-D)*(Y-X)+(1-O)*(I-X)}function ai(l,f){let y=tp(l,f);return v?v.height(l,f,y):y}function ep(l,f,y,b,S=3.5,R=[]){let D=er.triangulateShape(f.map(I=>new xe(I[0],I[1])),R.map(I=>I.map(Y=>new xe(Y[0],Y[1])))),O=f.concat(...R),z=(I,Y,X)=>{if(Math.max(Math.hypot(I[0]-Y[0],I[1]-Y[1]),Math.hypot(Y[0]-X[0],Y[1]-X[1]),Math.hypot(X[0]-I[0],X[1]-I[1]))>S){let tt=(It,lt)=>[(It[0]+lt[0])/2,(It[1]+lt[1])/2],q=tt(I,Y),rt=tt(Y,X),dt=tt(X,I);z(I,q,dt),z(q,Y,rt),z(dt,rt,X),z(q,rt,dt);return}(Y[1]-I[1])*(X[0]-I[0])-(Y[0]-I[0])*(X[1]-I[1])<0&&([Y,X]=[X,Y]),l.tri([I[0],ai(...I)+y,I[1]],[Y[0],ai(...Y)+y,Y[1]],[X[0],ai(...X)+y,X[1]],b)};for(let[I,Y,X]of D)z(O[I],O[Y],O[X])}function np(l){let f=0;return l.forEach((y,b)=>{let S=l[(b+1)%l.length];f+=y[0]*S[1]-S[0]*y[1]}),f>0?1:-1}function ip(l,f,{h:y=.3,w:b=.35,co:S="#a39e91"}={}){let R=np(f);for(let D=0;D<f.length;D++){let O=f[D],z=f[(D+1)%f.length],I=Math.hypot(z[0]-O[0],z[1]-O[1]);if(I<.05)continue;let Y=Math.ceil(I/2.5),X=-R*(z[1]-O[1])/I*b,W=R*(z[0]-O[0])/I*b;for(let tt=0;tt<Y;tt++){let q=[O[0]+(z[0]-O[0])*tt/Y,O[1]+(z[1]-O[1])*tt/Y],rt=[O[0]+(z[0]-O[0])*(tt+1)/Y,O[1]+(z[1]-O[1])*(tt+1)/Y],dt=ai(...q),It=ai(...rt),lt=[q[0]+X,q[1]+W],Nt=[rt[0]+X,rt[1]+W],Xt=ai(...lt),bt=ai(...Nt);l.quad([q[0],dt-.25,q[1]],[rt[0],It-.25,rt[1]],[rt[0],It+y,rt[1]],[q[0],dt+y,q[1]],S),l.quad([q[0],dt+y,q[1]],[rt[0],It+y,rt[1]],[Nt[0],bt+y,Nt[1]],[lt[0],Xt+y,lt[1]],S),l.quad([lt[0],Xt+y,lt[1]],[Nt[0],bt+y,Nt[1]],[Nt[0],bt+.08,Nt[1]],[lt[0],Xt+.08,lt[1]],S)}}}{let l=e.areas.filter(y=>y.kind==="plaza"),f=e.areas.find(y=>y.id==="r4-plaza-lawn");if(l.length){let y=mi(512,512,(I,Y)=>{let X=Di(311),W=64;I.fillStyle="#7f7a70",I.fillRect(0,0,Y,Y);for(let tt=0;tt<16;tt++)for(let q=-1;q<9;q++){let rt=X(),dt=q*W+tt%2*W/2,It=tt*W/2,lt=((Math.floor((dt+W/4)/256)+Math.floor(It/256))%2+2)%2,Nt=lt?[172,166,153]:[188,182,168];I.fillStyle=`rgb(${Nt[0]+rt*18|0},${Nt[1]+rt*16|0},${Nt[2]+rt*14|0})`,I.fillRect(dt+1.5,It+1.5,W-3,W/2-3)}I.fillStyle="#857f73",I.fillRect(0,0,Y,32),I.fillRect(0,0,32,Y),I.fillStyle="#c9c2b0",I.fillRect(0,32,Y,5),I.fillRect(32,0,5,Y),I.fillRect(0,0,Y,3),I.fillRect(0,0,3,Y);for(let tt=0;tt<12e3;tt++)I.fillStyle=`rgba(${X()<.5?"255,255,255":"40,40,36"},${X()*.1})`,I.fillRect(X()*Y,X()*Y,1.5,1.5)},{repeat:!0}),b=new kt,S=new kt,R=(I,Y)=>{let X=!1;for(let W=0,tt=Y.length-1;W<Y.length;tt=W++){let q=Y[W],rt=Y[tt];q[1]>I[1]!=rt[1]>I[1]&&I[0]<(rt[0]-q[0])*(I[1]-q[1])/(rt[1]-q[1])+q[0]&&(X=!X)}return X};for(let I of l)ep(b,I.ring,.16,"#ffffff",3.5,f&&f.ring.every(Y=>R(Y,I.ring))?[f.ring]:[]),ip(S,I.ring);let D=b.mesh(St("#ffffff",{map:y,roughness:.93}),zt);if(D.castShadow=!1,f){let I=mi(256,256,(B,at)=>{let yt=Di(77);B.fillStyle="#6f8b4f",B.fillRect(0,0,at,at);for(let st=0;st<6e3;st++)B.fillStyle=`rgba(${yt()<.5?"150,180,100":"50,80,40"},${.25*yt()})`,B.fillRect(yt()*at,yt()*at,1,2+yt()*3)},{repeat:!0}),Y=new kt;ep(Y,f.ring,.24,"#ffffff",1.5);let X=Y.mesh(St("#ffffff",{map:I,roughness:1}),zt);X.castShadow=!1,ip(S,f.ring,{h:.4,w:.3,co:"#b3ad9f"});let W=f.ring,tt=[W.reduce((B,at)=>B+at[0],0)/W.length,W.reduce((B,at)=>B+at[1],0)/W.length],q=[W[1][0]-W[0][0],W[1][1]-W[0][1]],rt=[W[2][0]-W[1][0],W[2][1]-W[1][1]],dt=Math.hypot(...q),It=Math.hypot(...rt),lt=[q[0]/dt,q[1]/dt],Nt=[rt[0]/It,rt[1]/It],Xt=[];for(let B=0;B<=128;B++){let at=B/128*Math.PI*2;Xt.push([tt[0]+lt[0]*Math.cos(at)*dt*.36+Nt[0]*Math.sin(at)*It*.4,tt[1]+lt[1]*Math.cos(at)*dt*.36+Nt[1]*Math.sin(at)*It*.4])}let bt=new kt;for(let B=1;B<Xt.length;B++){let at=Xt[B-1],yt=Xt[B],st=Math.hypot(yt[0]-at[0],yt[1]-at[1]),xt=-(yt[1]-at[1])/st*.8,ft=(yt[0]-at[0])/st*.8;bt.quad([at[0]-xt,ai(at[0]-xt,at[1]-ft)+.45,at[1]-ft],[yt[0]-xt,ai(yt[0]-xt,yt[1]-ft)+.45,yt[1]-ft],[yt[0]+xt,ai(yt[0]+xt,yt[1]+ft)+.45,yt[1]+ft],[at[0]+xt,ai(at[0]+xt,at[1]+ft)+.45,at[1]+ft],"#c9c3b2")}bt.mesh(St("#ffffff",{vertexColors:!0,roughness:.95,side:pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),zt)}S.mesh(St("#ffffff",{vertexColors:!0,roughness:.9,side:pn}),zt);let O=[];for(let I of l){let Y=np(I.ring),X=8;for(let W=0;W<I.ring.length;W++){let tt=I.ring[W],q=I.ring[(W+1)%I.ring.length],rt=Math.hypot(q[0]-tt[0],q[1]-tt[1]);if(rt<.05)continue;let dt=-Y*(q[1]-tt[1])/rt,It=Y*(q[0]-tt[0])/rt;for(let lt=X;lt<rt;lt+=16){let Nt=tt[0]+(q[0]-tt[0])*lt/rt+dt*1.2,Xt=tt[1]+(q[1]-tt[1])*lt/rt+It*1.2;O.push([Nt,ai(Nt,Xt)+.16,Xt])}X=((X-rt)%16+16)%16}}if(O.length){let I=new _i,Y=new Nr(new Wi(.07,.11,4.2,6),St("#34383a",{roughness:.5,metalness:.4}),O.length),X=new Nr(new bi(.46,.62,.46),K({color:"#f3e2b8",emissive:"#ffcf7a",emissiveIntensity:.45,roughness:.5}),O.length),W=new Nr(new lo(.42,.34,4),St("#2f3333"),O.length);O.forEach((tt,q)=>{I.rotation.set(0,Math.PI/4,0),I.position.set(tt[0],tt[1]+2.1,tt[2]),I.updateMatrix(),Y.setMatrixAt(q,I.matrix),I.position.set(tt[0],tt[1]+4.45,tt[2]),I.updateMatrix(),X.setMatrixAt(q,I.matrix),I.position.set(tt[0],tt[1]+4.93,tt[2]),I.updateMatrix(),W.setMatrixAt(q,I.matrix)});for(let tt of[Y,X,W])tt.castShadow=!0,oe.add(tt)}let z=e.places.find(I=>I.n==="\u795E\u5149\u5CAD\u5E7F\u573A");z&&(Ls.set(z.n,d(z.x,z.z)+3),z.modelNote="\u5E7F\u573A\u94FA\u88C5\u3001\u8DEF\u7F18\u3001\u706F\u67F1\u4E0E\u897F\u5317\u89D2\u8349\u576A\u6309\u536B\u661F\u5F71\u50CF\u793A\u610F\u590D\u539F\uFF1B\u94FA\u5730\u7EB9\u6837\u4E0E\u706F\u5177\u6837\u5F0F\u4E3A\u793A\u610F\u3002")}}for(let l of e.roads){if(l.model!=="stair")continue;let[f,y]=l.pts,b=Math.hypot(y[0]-f[0],y[1]-f[1]),S=l.width/2,R=.4,D=S-R,{rot:O,wp:z}=br(f[0],f[1],(y[0]-f[0])/b,(y[1]-f[1])/b),I=pi(f[0],f[1],"\u4E09\u89D2\u6D32\u8F66\u7AD9");I.rotation.y=O;let Y=I.position.y,X=(at,yt)=>{let[st,xt]=z(at,yt);return Math.max(d(st,xt),ai(st,xt))},W=.25,tt=Math.ceil(b/W),q=[];for(let at=0;at<=tt;at++){let yt=-1e9;for(let st=-S;st<=S+.01;st+=S/3)yt=Math.max(yt,X(st,Math.min(b,at*W)));q.push(yt+.06)}for(let at=tt-1;at>=0;at--)q[at]=Math.max(q[at],q[at+1]);let rt=q[0],dt=q[tt],It=Math.max(1,Math.round((rt-dt)/.15)),lt=(rt-dt)/It,Nt=St("#bdb8aa",{roughness:.85}),Xt=St("#9d998b",{roughness:.9}),bt=St("#d2cdc0",{roughness:.8});for(let at=0,yt=0,st=0;at<It&&st<b;at++){let xt=rt-at*lt;for(;yt<tt&&q[yt]>xt-lt+1e-6;)yt++;let ft=Math.min(b,Math.max(st+.28,yt*W)),ot=(st+ft)/2,At=1e9;for(let he of[st,ot,ft])for(let Rt of[-S,0,S])At=Math.min(At,X(Rt,he));let Ce=At-.8-Y,Dt=xt-Y;re(I,0,Ce,ot,2*D,Dt-Ce,ft-st,Nt);for(let he of[-1,1])re(I,he*(D+R/2),Ce,ot,R,Dt+.85-Ce,ft-st,Xt),re(I,he*(D+R/2),Dt+.85,ot,R+.1,.1,ft-st,bt);st=ft}let B=e.places.find(at=>at.n==="\u4E09\u89D2\u6D32\u8F66\u7AD9");B&&(B.modelNote="\u8F66\u7AD9\u65C1\u4E0B\u5230\u795E\u5149\u5CAD\u5E7F\u573A\u7684\u53F0\u9636\u6309\u7528\u6237\u8BF4\u660E\u793A\u610F\u590D\u539F\uFF1A\u9AD8\u5DEE\u7EA6 12 \u7C73\uFF08\u5E7F\u573A\u5730\u9762\u5DF2\u6309\u6B64\u4FEE\u6B63\uFF09\uFF1B\u53F0\u9636\u5BBD\u5EA6\u3001\u7EA7\u6570\u548C\u8E0F\u6B65\u5C3A\u5BF8\u4E3A\u4F30\u8BA1\u3002")}{let l=e.buildings.find(y=>y.osmId===609909704),f=e.places.find(y=>y.n==="\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");if(l){let[y,b]=l.rectCenter,S=-l.axis[1],R=l.axis[0];d(y+S*6,b+R*6)>d(y-S*6,b-R*6)&&(S=-S,R=-R);let{rot:D,wp:O}=br(y,b,S,R),z=pi(y,b,f?f.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");z.rotation.y=D;let I=z.position.y,Y=l.width,X=l.depth,W=-1e9,tt=1e9;for(let Z=-3;Z<=3;Z++){W=Math.max(W,d(...O(Z*Y/6,-X/2)),d(...O(Z*Y/6,0)));for(let Et of[-X/2,0,X/2,X/2+4])tt=Math.min(tt,d(...O(Z*Y/6,Et)))}let q=d(...O(0,X/2+3))-I,rt=Math.max(W-I+.25,q+1.2),dt=tt-I-1.2,It=St("#b3312a",{roughness:.7}),lt=St("#dcd9cf",{roughness:.6}),Nt=St("#5d6a74",{roughness:.8}),Xt=St("#2a6184",{roughness:.7}),bt=new An;bt.position.y=rt,z.add(bt),re(z,0,dt,(-X/2+2.8)/2,Y-.2,rt-dt,2.8+X/2,F);{let Z=rt-q,Et=Math.max(1,Math.ceil(Z/.16)),wt=new kt;for(let Ft=0;Ft<Et;Ft++){let et=rt-(Ft+1)*Z/Et,Vt=2.8+Ft*.32;re(z,0,dt,Vt+.16,17,et-dt,.32,lt);for(let me of[-1,1]){let se=me*8.72;wt.quad([se-.14*me,et,Vt],[se-.14*me,et,Vt+.32],[se-.14*me,et+.9,Vt+.32],[se-.14*me,et+.9,Vt],"#e2dfd6"),wt.quad([se+.14*me,et,Vt],[se+.14*me,et,Vt+.32],[se+.14*me,et+.9,Vt+.32],[se+.14*me,et+.9,Vt],"#d6d3c9"),wt.quad([se-.14,et+.9,Vt],[se+.14,et+.9,Vt],[se+.14,et+.9,Vt+.32],[se-.14,et+.9,Vt+.32],"#eeebe3"),Ft%3===0&&re(z,se,et,Vt+.16,.3,1.15,.3,lt)}}wt.mesh(St("#ffffff",{vertexColors:!0,roughness:.6,side:pn}),z)}let B=10.7,at=9,yt=new Or,st=(Z,Et,wt)=>{yt.lineTo(Z-Et,0),yt.lineTo(Z-Et,wt),yt.absarc(Z,wt,Et,Math.PI,0,!0),yt.lineTo(Z+Et,0)};yt.moveTo(-B,0),st(-6.8,1.9,3.9),st(0,2.7,5.2),st(6.8,1.9,3.9),yt.lineTo(B,0),yt.lineTo(B,at),yt.lineTo(-B,at),yt.lineTo(-B,0);let xt=new Je(new kl(yt,{depth:1.5,bevelEnabled:!1,curveSegments:18}),It);xt.position.z=-.2,xt.castShadow=xt.receiveShadow=!0,bt.add(xt);for(let[Z,Et,wt]of[[-6.8,1.9,3.9],[0,2.7,5.2],[6.8,1.9,3.9]]){let Ft=new Or;Ft.moveTo(Z-Et-.32,0),Ft.lineTo(Z-Et-.32,wt),Ft.absarc(Z,wt,Et+.32,Math.PI,0,!0),Ft.lineTo(Z+Et+.32,0),Ft.lineTo(Z+Et,0),Ft.lineTo(Z+Et,wt),Ft.absarc(Z,wt,Et,0,Math.PI,!1),Ft.lineTo(Z-Et,0),Ft.lineTo(Z-Et-.32,0);let et=new Je(new kl(Ft,{depth:.06,bevelEnabled:!1,curveSegments:18}),St("#e4ddca",{roughness:.6}));et.position.z=1.3,bt.add(et)}for(let Z of[-9.7,-3.8,3.8,9.7])re(bt,Z,0,.55,Z*Z>40?2.3:2.5,.7,1.8,lt);let ft=Z=>mi(128,700,(Et,wt,Ft)=>{Et.fillStyle="#a52a22",Et.fillRect(0,0,wt,Ft),Et.strokeStyle="#d9b04a",Et.lineWidth=5,Et.strokeRect(8,8,wt-16,Ft-16),Et.fillStyle="#f0c85a",Et.font=`700 70px ${uu}`,Et.textAlign="center",Et.textBaseline="middle",[...Z].forEach((et,Vt)=>Et.fillText(et,wt/2,50+Vt*(Ft-100)/(Z.length-1)))});Is(bt,-3.8,2.95,1.33,1.05,5.85,ft("\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B")),Is(bt,3.8,2.95,1.33,1.05,5.85,ft("\u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0"));let ot=mi(2048,160,(Z,Et,wt)=>{Z.fillStyle="#1f4f78",Z.fillRect(0,0,Et,wt),Z.fillStyle="#2f8466",Z.fillRect(0,0,Et,26),Z.fillRect(0,wt-26,Et,26),Z.fillStyle="#d8ad45",Z.fillRect(0,26,Et,5),Z.fillRect(0,wt-31,Et,5);let Ft=Di(5);for(let et=40;et<Et;et+=170){Z.strokeStyle="#e8e4d6",Z.lineWidth=4,Z.beginPath(),Z.arc(et,wt/2,34,0,Math.PI*2),Z.stroke(),Z.fillStyle="#3a7fb0",Z.beginPath(),Z.arc(et,wt/2,26,0,Math.PI*2),Z.fill(),Z.fillStyle="#d8ad45",Z.beginPath(),Z.arc(et,wt/2,9,0,Math.PI*2),Z.fill(),Z.strokeStyle="#d8ad45",Z.lineWidth=5,Z.beginPath(),Z.moveTo(et+48,wt/2);for(let Vt=0;Vt<6;Vt++)Z.quadraticCurveTo(et+58+Vt*14,wt/2+(Vt%2?-22:22)*(.6+Ft()*.4),et+66+Vt*14,wt/2);Z.stroke()}for(let et=0;et<Et;et+=18)Z.fillStyle=et%36?"#f4f1e6":"#c44b3a",Z.fillRect(et,8,10,10),Z.fillRect(et,wt-18,10,10)});re(bt,0,at,.55,2*B+.5,1.75,1.75,Xt),Is(bt,0,at,1.43,2*B+.5,1.75,ot),Is(bt,0,at,-.33,2*B+.5,1.75,ot,{back:!0});let At=mi(840,250,(Z,Et,wt)=>{Z.fillStyle="#b8862f",Z.fillRect(0,0,Et,wt),Z.fillStyle="#e3bf62",Z.fillRect(10,10,Et-20,wt-20),Z.fillStyle="#161412",Z.fillRect(34,34,Et-68,wt-68),Z.fillStyle="#e6c25e",Z.font=`700 132px ${uu}`,Z.textAlign="center",Z.textBaseline="middle",["\u76E1","\u7121","\u9858","\u884C"].forEach((Ft,et)=>Z.fillText(Ft,Et*(.2+.2*et),wt/2+4))});Is(bt,0,at+.15,1.5,4.2,1.25,At,{emissive:.12});let Ce=mi(512,160,(Z,Et,wt)=>{Z.fillStyle="#2c6a52",Z.fillRect(0,0,Et,wt);for(let Ft=0;Ft<Et;Ft+=64)Z.fillStyle="#1f4f78",Z.fillRect(Ft+6,20,52,70),Z.fillStyle="#d8ad45",Z.fillRect(Ft+26,10,12,90),Z.fillStyle="#8a2f25",Z.fillRect(Ft+4,100,56,40);Z.fillStyle="#d8ad45",Z.fillRect(0,0,Et,6),Z.fillRect(0,wt-6,Et,6)});re(bt,0,at+1.75,.55,6.8,2.55,1.3,Xt),Is(bt,0,at+1.75,1.21,6.8,2.55,Ce),Is(bt,0,at+1.75,-.11,6.8,2.55,Ce,{back:!0});let Dt=mi(180,320,(Z,Et,wt)=>{Z.fillStyle="#c79a3c",Z.fillRect(0,0,Et,wt),Z.fillStyle="#1a1715",Z.fillRect(22,34,Et-44,wt-68),Z.fillStyle="#e6c25e",Z.font=`700 92px ${uu}`,Z.textAlign="center",Z.textBaseline="middle",Z.fillText("\u5C71",Et/2,wt*.33),Z.fillText("\u9580",Et/2,wt*.68)});Is(bt,0,at+1.95,1.25,.8,1.45,Dt,{emissive:.12});for(let Z of[-1,1])re(bt,Z*6.8,at+1.75,.55,4.8,1.05,1.1,Xt),Is(bt,Z*6.8,at+1.75,1.11,4.8,1.05,Ce);ps(bt,0,at+4.3,.55,9.4,4.8,2.3,Nt,{hip:!0,upturn:!0});for(let Z of[-1,1])ps(bt,Z*6.8,at+2.8,.55,6.4,4.2,1.8,Nt,{hip:!0,upturn:!0}),ps(bt,Z*10.4,at+1.7,.55,3.6,3.8,1.5,Nt,{hip:!0,upturn:!0});{let Z=at+4.3+2.3,Et=St("#3d4a44",{roughness:.6,metalness:.2}),wt=new Je(new Xi(.26,12,10),pt);wt.position.set(0,Z+.55,.55),bt.add(wt),ke(bt,0,Z,.55,.08,.35,pt);for(let Ft of[-1,1]){let et=[];for(let Ne=0;Ne<=12;Ne++){let Ke=Ne/12;et.push(new V(Ft*(.45+Ke*2.1),Z+.12+Math.sin(Ke*Math.PI*2.2)*.22+(1-Ke)*.25,.55))}let Vt=new Je(new Fh(new Bo(et),32,.09,6),Et);bt.add(Vt);let me=new Je(new Xi(.16,8,6),Et);me.position.copy(et[0]),me.position.y+=.12,bt.add(me);let se=re(bt,Ft*2.78,Z-.1,.55,.28,.95,.32,Et);se.rotation.z=-Ft*.25}}let he=mi(128,128,(Z,Et)=>{Z.fillStyle="#22201e",Z.fillRect(0,0,Et,Et);for(let wt of[32,96])for(let Ft of[32,96]){let et=Z.createRadialGradient(wt-5,Ft-5,2,wt,Ft,15);et.addColorStop(0,"#77716a"),et.addColorStop(1,"#2a2724"),Z.fillStyle=et,Z.beginPath(),Z.arc(wt,Ft,13,0,Math.PI*2),Z.fill()}},{repeat:!0});he.repeat.set(2,2);let Rt=new Or,qt=Z=>{let Et=Math.abs(Z);return Et<3.9?6.7+.9*(Z/3.9)**2:5.3+.9*((Et-7.15)/3.25)**2};Rt.moveTo(-10.4,0),Rt.lineTo(10.4,0);for(let Z=0;Z<=80;Z++){let Et=10.4-Z*20.8/80;Rt.lineTo(Et,qt(Et))}Rt.lineTo(-10.4,0);let _e=new Je(new Hl(Rt,4),K({map:he,roughness:.55,metalness:.35,side:pn}));_e.position.z=-1.15,bt.add(_e);for(let Z of[-1,1]){let Et=new Je(new ka(.24,.045,6,16),pt);Et.position.set(Z*.75,3.1,-1.08),bt.add(Et)}let ve=St("#cfcbc0",{roughness:.8});for(let Z of[-9.7,-3.8,3.8,9.7]){re(bt,Z,0,2.05,1.15,1.25,1.25,lt);let Et=new An;Et.position.set(Z,1.25,2.05),bt.add(Et),re(Et,0,0,-.05,.62,.75,.95,ve);let wt=new Je(new Xi(.4,10,8),ve);wt.position.set(0,1.05,.2),wt.scale.set(1,.95,.85),Et.add(wt);let Ft=new Je(new Xi(.47,10,8),ve);Ft.position.set(0,.95,.05),Ft.scale.set(1.05,1,.7),Et.add(Ft);let et=new Je(new Xi(.17,8,6),ve);et.position.set(Z<0?.22:-.22,.1,.42),Et.add(et)}for(let Z of[-1,1])re(bt,Z*11.75,0,.1,1.7,4.2,.9,St("#d6a13a")),re(bt,Z*11.75,4.2,.1,2,.32,1.3,Nt);Ls.set(f?f.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8",I+rt+17),f&&(f.modelNote="\u95E8\u697C\u6309\u7528\u6237\u63D0\u4F9B\u7684\u5B9E\u666F\u7167\u7247\u590D\u539F\uFF1A\u4E09\u62F1\u7EA2\u8272\u724C\u697C\u3001\u5185\u4FA7\u4E24\u67F1\u91D1\u5B57\u5BF9\u8054\uFF08\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B / \u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0\uFF09\u3001\u5F69\u753B\u989D\u678B\u3001\u4E2D\u533E\u201C\u884C\u9858\u7121\u76E1\u201D\u3001\u4E0A\u90E8\u201C\u5C71\u9580\u201D\u7AD6\u533E\u3001\u4E94\u5EA7\u5C4B\u9876\uFF0C\u62F1\u540E\u4E3A\u9ED1\u8272\u94C1\u9489\u5927\u95E8\uFF0C\u95E8\u524D\u77F3\u72EE\u4E0E\u6C49\u767D\u7389\u680F\u6746\u77F3\u9636\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002")}}{let l=e.buildings.find(b=>b.osmId===609909706),f=e.buildings.find(b=>b.osmId===609909704),y=e.places.find(b=>b.n==="\u8089\u8EAB\u5B9D\u6BBF-\u5730\u85CF\u7985\u5BFA");if(l){let[b,S]=l.rectCenter,R=-l.axis[0],D=-l.axis[1];f&&(f.center[0]-b)*R+(f.center[1]-S)*D<0&&(R=-R,D=-D);let{rot:O,wp:z}=br(b,S,R,D),I=Math.cos(O),Y=Math.sin(O),X=([et,Vt])=>[(et-b)*I-(Vt-S)*Y,(et-b)*Y+(Vt-S)*I],W=l.ring.map(X),tt=W.map(et=>et[0]),q=(Math.max(...tt)-Math.min(...tt))/2,rt=(Math.max(...tt)+Math.min(...tt))/2,dt=W.filter(et=>Math.abs(et[0]-rt)>q*.6),It=Math.max(...dt.map(et=>et[1])),lt=Math.min(...dt.map(et=>et[1])),Nt=Math.min(...W.map(et=>et[1])),Xt=W.filter(et=>et[1]<lt-.5),bt=pi(b,S,y?y.n:"\u5730\u85CF\u7985\u5BFA");bt.rotation.y=O;let B=bt.position.y,at=St("#a8302a",{roughness:.7}),yt=St("#5d6a74",{roughness:.8}),st=St("#d6a23c"),xt=St("#4a2a22"),ft=[],ot=1e9;for(let et=0;et<=6;et++)for(let Vt=0;Vt<=6;Vt++){let me=d(...z(rt-q+et*q/3,lt+(It-lt)*Vt/6));ft.push(me),ot=Math.min(ot,me)}ft.sort((et,Vt)=>et-Vt);let At=ft[Math.floor(ft.length*.7)]-B+.5,Ce=ot-B-1.2,Dt=2*q,he=It-lt,Rt=(It+lt)/2;re(bt,rt,Ce,Rt,Dt+1.6,At-Ce,he+1.6,F);{let et=d(...z(rt,It+4))-B,Vt=At-et;if(Vt>.2){let me=Math.ceil(Vt/.16);for(let se=0;se<me;se++)re(bt,rt,Ce,It+.8+se*.3+.15,10,At-(se+1)*Vt/me-Ce,.3,F);for(let se of[-1,1])re(bt,rt+se*5.3,Ce,It+.8+me*.15,.5,At+.9-Ce,me*.3,F)}}let qt=6.8;re(bt,rt,At,Rt,Dt-4.4,qt,he-4.4,st);let _e=mi(256,256,(et,Vt)=>{et.fillStyle="#6b2a20",et.fillRect(0,0,Vt,Vt),et.strokeStyle="#3a1a14",et.lineWidth=3;for(let me=8;me<Vt;me+=16)et.beginPath(),et.moveTo(me,0),et.lineTo(me,Vt*.7),et.stroke(),et.beginPath(),et.moveTo(0,me*.7),et.lineTo(Vt,me*.7),et.stroke();et.fillStyle="#5a221a",et.fillRect(0,Vt*.72,Vt,Vt*.28),et.strokeStyle="#c9a24a",et.lineWidth=4,et.strokeRect(4,4,Vt-8,Vt-8)}),ve=7;for(let et=0;et<ve;et++){let Vt=rt-(Dt-4.4)/2+(et+.5)*(Dt-4.4)/ve;Is(bt,Vt,At+.15,It-2.2+.03,(Dt-4.4)/ve-.35,qt*.75,_e)}for(let et=0;et<=8;et++){let Vt=rt-Dt/2+.6+et*(Dt-1.2)/8;ke(bt,Vt,At,It-.6,.3,qt,at),ke(bt,Vt,At,lt+.6,.3,qt,at)}for(let et=1;et<7;et++){let Vt=lt+.6+et*(he-1.2)/7;ke(bt,rt-Dt/2+.6,At,Vt,.3,qt,at),ke(bt,rt+Dt/2-.6,At,Vt,.3,qt,at)}re(bt,rt,At+qt-.9,It-.6,Dt-.6,.9,.5,at),ps(bt,rt,At+qt,Rt,Dt+2.4,he+2.4,3.1,yt,{hip:!0,upturn:!0});let Z=Dt*.6,Et=he*.55,wt=5.4;re(bt,rt,At+qt,Rt,Z,wt,Et,xt);for(let et=0;et<=6;et++)ke(bt,rt-Z/2+.3+et*(Z-.6)/6,At+qt+2.2,Rt+Et/2+.25,.24,wt-2.2,at);for(let et=0;et<6;et++){let Vt=rt-Z/2+.3+(et+.5)*(Z-.6)/6;Is(bt,Vt,At+qt+2.6,Rt+Et/2+.02,(Z-.6)/6-.4,2.2,_e)}let Ft=mi(420,140,(et,Vt,me)=>{et.fillStyle="#c79a3c",et.fillRect(0,0,Vt,me),et.fillStyle="#1a1715",et.fillRect(16,16,Vt-32,me-32),et.strokeStyle="#e6c25e",et.lineWidth=3,et.strokeRect(24,24,Vt-48,me-48)});Is(bt,rt,At+qt+wt-1.6,Rt+Et/2+.35,3.6,1.2,Ft),ps(bt,rt,At+qt+wt,Rt,Z+3.4,Et+3.4,3.8,yt,{hip:!0,upturn:!0});{let et=At+qt+wt+3.8,Vt=St("#3d4a44",{roughness:.6,metalness:.2}),me=Math.max(1,(Z+3.4)/2-(Et+3.4)/2*.8);for(let Ne of[-1,1]){let Ke=re(bt,rt+Ne*me,et-.15,Rt,.35,1.2,.4,Vt);Ke.rotation.z=-Ne*.25}ke(bt,rt,et,Rt,.1,.5,pt);let se=new Je(new Xi(.3,12,10),pt);se.position.set(rt,et+.75,Rt),bt.add(se)}if(Xt.length){let et=Xt.map(en=>en[0]),Vt=Math.max(...et)-Math.min(...et),me=(Math.max(...et)+Math.min(...et))/2,se=(lt+Nt)/2,Ne=lt-Nt,Ke=Math.max(...[0,.5,1].map(en=>d(...z(me,Nt+Ne*en))))-B;re(bt,me,Math.min(Ke,At)-1,se,Vt,Math.max(At,Ke+.3)-Math.min(Ke,At)+1+4.6,Ne,st),ps(bt,me,Math.max(At,Ke+.3)+4.6,se,Vt+1.6,Ne+1.6,2,yt,{hip:!0,upturn:!0})}Ls.set(y?y.n:"\u5730\u85CF\u7985\u5BFA",Math.max(Ls.get(y?.n)??0,B+At+qt+wt+5)),y&&(y.modelNote="\u5317\u95E8\u540E\u7684\u5927\u6BBF\u6309\u7528\u6237\u6307\u8BA4\uFF08OSM way 609909706\uFF09\u505A\u6210\u91CD\u6A90\u6B47\u5C71\u6BBF\u5802\uFF1A\u77F3\u53F0\u57FA\u3001\u7EA2\u67F1\u56DE\u5ECA\u3001\u6728\u683C\u95E8\u3001\u9EC4\u5899\u3001\u4E0A\u5C42\u6728\u6784\u3002\u6BBF\u540D\u4E0E\u5C3A\u5BF8\u672A\u89C1\u516C\u5F00\u8D44\u6599\uFF0C\u5F62\u5236\u4E3A\u793A\u610F\uFF1B\u9662\u4E2D\u65B9\u4EAD\u6309\u536B\u661F\u5F71\u50CF\u4E0E\u5B9E\u666F\u7167\u7247\u8865\u51FA\u3002");{let[et,Vt]=[-1807,82],me=pi(et,Vt,y?y.n:"\u5730\u85CF\u7985\u5BFA");me.rotation.y=O,re(me,0,-1.2,0,7.6,1.6,7.6,F);for(let Ke of[-1,1])for(let en of[-1,1])ke(me,Ke*2.9,.4,en*2.9,.22,3.6,at);re(me,0,3.6,0,6.4,.45,6.4,St("#2a6184",{roughness:.7})),ps(me,0,4.05,0,8.6,8.6,2.8,yt,{hip:!0,upturn:!0});let se=new Je(new Xi(.28,12,10),pt);se.position.set(0,7.2,0),me.add(se),ke(me,0,6.8,0,.08,.4,pt);let Ne=St("#6a5534",{roughness:.45,metalness:.55});ke(me,0,.4,0,.7,1.1,Ne),ps(me,0,1.5,0,1.7,1.7,.7,Ne,{hip:!0,upturn:!0})}}}let po=null;{let l=e.areas.find(y=>y.id==="r4-juzhilin-site"),f=e.places.find(y=>y.featured);if(l&&f){let dt=function(w,k,$,_t,Wt,Yt=256){return mi(Yt,Yt,(ae,we)=>{let Ze=Di(w),Xe=[];for(let bn=0;bn<k;bn++)for(let Dn=0;Dn<k;Dn++)Xe.push([(Dn+.12+.76*Ze())*we/k,(bn+.12+.76*Ze())*we/k,rt($[Math.floor(Ze()*$.length)]),.86+.28*Ze()]);let cn=ae.createImageData(we,we),vn=rt(_t);for(let bn=0;bn<we;bn++)for(let Dn=0;Dn<we;Dn++){let On=1e9,Mi=1e9,Ts=null;for(let as of Xe){let fr=Math.abs(Dn-as[0]),ml=Math.abs(bn-as[1]);fr=Math.min(fr,we-fr),ml=Math.min(ml,we-ml);let Ac=fr*fr+ml*ml;Ac<On?(Mi=On,On=Ac,Ts=as):Ac<Mi&&(Mi=Ac)}let As=(bn*we+Dn)*4,Vs=Math.sqrt(Mi)-Math.sqrt(On),Yr=(Ze()-.5)*18;if(Vs<Wt)for(let as=0;as<3;as++)cn.data[As+as]=vn[as]+Yr*.4;else{let as=Ts[3]*(Vs<Wt+2.5?.82:1);for(let fr=0;fr<3;fr++)cn.data[As+fr]=Ts[2][fr]*as+Yr}cn.data[As+3]=255}ae.putImageData(cn,0,0)},{repeat:!0})},Mt=function(w,k,$,_t,Wt,Yt,ae,we=2){if($-k<.001||Wt-_t<.001||ae-Yt<.001)return;let Ze=$-k,Xe=Wt-_t,cn=ae-Yt,vn=new bi(Ze,Xe,cn),bn=vn.attributes.uv,Dn=[[cn,Xe,Yt,_t],[cn,Xe,Yt,_t],[Ze,cn,k,Yt],[Ze,cn,k,Yt],[Ze,Xe,k,_t],[Ze,Xe,k,_t]];for(let On=0;On<6;On++)for(let Mi=0;Mi<4;Mi++){let Ts=On*4+Mi;bn.setXY(Ts,(bn.getX(Ts)*Dn[On][0]+Dn[On][2])/we,(bn.getY(Ts)*Dn[On][1]+Dn[On][3])/we)}vn.translate((k+$)/2,(_t+Wt)/2,-(Yt+ae)/2),Bi(vn,w)},wi=function(w,k,$,_t,Wt,Yt=[[0,0],[1,0],[1,1],[0,1]]){let ae=new Rn,we=[k,$,_t,k,_t,Wt].map(am).flat(),Ze=[0,1,2,0,2,3].map(Xe=>Yt[Xe]).flat();ae.setAttribute("position",new Qe(we,3)),ae.setAttribute("uv",new Qe(Ze,2)),ae.computeVertexNormals(),Bi(ae,w)},Fx=function(w,k,$,_t,Wt=[[0,0],[1,0],[.5,1]]){let Yt=new Rn;Yt.setAttribute("position",new Qe([k,$,_t].map(am).flat(),3)),Yt.setAttribute("uv",new Qe(Wt.flat(),2)),Yt.computeVertexNormals(),Bi(Yt,w)},wr=function(w,k,$=1.05){for(let _t=1;_t<w.length;_t++){let Wt=w[_t-1],Yt=w[_t],ae=k[_t-1],we=k[_t];wi(_c,[Wt[0],ae,Wt[1]],[Yt[0],we,Yt[1]],[Yt[0],we+$,Yt[1]],[Wt[0],ae+$,Wt[1]]);let Ze=new bi(1,1,1),Xe=Yt[0]-Wt[0],cn=Yt[1]-Wt[1],vn=Math.hypot(Xe,cn);Ze.scale(vn,.035,.05),Ze.rotateY(Math.atan2(cn,Xe)),Ze.rotateZ(0),Ze.translate((Wt[0]+Yt[0])/2,(ae+we)/2+$,-(Wt[1]+Yt[1])/2),Bi(Ze,la)}},gi=function(w,k,$,_t=Ss){ms(_t,w,k,$,.3,.42,10,.26),Hi(_t,w,k+.62,$+.18,.3,.28,.12)},Ys=function(w,k,$,_t=.45){ms(Zn,w,k,$,.05,.7,6),ms(rs,w,k+.7,$,_t,.05,16)},Xr=function(w,k,$,_t=.12,Wt=.35,Yt=1){Mt(ji,w-_t/2,w+_t/2,k,k+Wt,$-.02,$+.04*Yt)},y=l.frame,b=y.origin,S=y.u,R=[S[1],-S[0]],D=y.length,O=y.depth,z=y.front,I=-9,Y=(w,k)=>[b[0]+S[0]*w+R[0]*k,b[1]+S[1]*w+R[1]*k],X=d(...Y(3,z))+.25,W=w=>d(...Y(w,z))+.25-X,tt=(w,k)=>ai(...Y(w,k))-X;is.o.set(b[0],b[1],S[0],S[1]),is.s.set(0,D,z,O);let q=pi(b[0],b[1],f.n);q.position.y=X,q.rotation.y=Math.atan2(-R[0],-R[1]);let rt=w=>[parseInt(w.slice(1,3),16),parseInt(w.slice(3,5),16),parseInt(w.slice(5,7),16)],It=dt(41,9,["#8e8b84","#7d7a73","#9a968d","#6f6d68","#a8a296"],"#c9c5bb",1.6),lt=dt(57,7,["#a8855f","#94765a","#b99c78","#7f6a55","#c2a784","#8c7b6b"],"#efe9dc",2.4),Nt=mi(256,256,(w,k)=>{let $=Di(9);for(let _t=0;_t<16;_t++){let Wt=$();w.fillStyle=`rgb(${104+Wt*18|0},${70+Wt*12|0},${48+Wt*9|0})`,w.fillRect(_t*16,0,16,k),w.fillStyle="#3b2618",w.fillRect(_t*16+14,0,2,k)}for(let _t=0;_t<2500;_t++)w.fillStyle=`rgba(40,22,12,${$()*.12})`,w.fillRect($()*k,$()*k,1,6+$()*14)},{repeat:!0}),Xt=mi(256,256,(w,k)=>{let $=Di(13);for(let _t=0;_t<18;_t++){let Wt=_t*k/18;for(let Yt=-(_t*53%120);Yt<k;Yt+=120+_t*31%60){let ae=$();w.fillStyle=`rgb(${120+ae*22|0},${80+ae*14|0},${60+ae*10|0})`,w.fillRect(Yt,Wt,118+_t*31%60,k/18-1.6)}}for(let _t=0;_t<3e3;_t++)w.fillStyle=`rgba(50,28,18,${$()*.1})`,w.fillRect($()*k,$()*k,10+$()*20,1)},{repeat:!0}),bt=mi(256,256,(w,k)=>{let $=Di(21);w.fillStyle="#5e2716",w.fillRect(0,0,k,k);let _t=k/10,Wt=k/8;for(let Yt=0;Yt<8;Yt++)for(let ae=0;ae<10;ae++){let we=ae*_t,Ze=Yt*Wt,Xe=$(),cn=w.createLinearGradient(we,0,we+_t,0),vn=[184+Xe*20,86+Xe*16,48+Xe*10];cn.addColorStop(0,`rgb(${vn[0]*.55|0},${vn[1]*.55|0},${vn[2]*.55|0})`),cn.addColorStop(.45,`rgb(${vn[0]|0},${vn[1]|0},${vn[2]|0})`),cn.addColorStop(.62,`rgb(${Math.min(255,vn[0]*1.14)|0},${vn[1]*1.12|0},${vn[2]*1.1|0})`),cn.addColorStop(1,`rgb(${vn[0]*.5|0},${vn[1]*.5|0},${vn[2]*.5|0})`),w.fillStyle=cn,w.fillRect(we+1,Ze+2,_t-2,Wt-2),w.fillStyle="rgba(40,14,6,.55)",w.fillRect(we,Ze,_t,3)}},{repeat:!0}),B=(w,k,$)=>mi(128,128,(_t,Wt)=>{let Yt=Di($);_t.fillStyle=w,_t.fillRect(0,0,Wt,Wt);for(let ae=0;ae<3500;ae++)_t.fillStyle=k[Math.floor(Yt()*k.length)],_t.fillRect(Yt()*Wt,Yt()*Wt,1+Yt()*1.5,1+Yt()*1.5)},{repeat:!0}),at=B("#cdc2ae",["#e6dccb","#a99b86","#bfb09a","#8f8270"],3),yt=B("#565f6b",["#79828d","#3c434c","#8b939c","#4a525c"],4),st=B("#edebe5",["#f6f4ef","#e2dfd7","#e8e5de"],5),xt=mi(128,128,(w,k)=>{w.fillStyle="#d8d3c7",w.fillRect(0,0,k,k),w.strokeStyle="#b8b2a5",w.lineWidth=2;for(let $=0;$<=k;$+=k/2)w.beginPath(),w.moveTo($,0),w.lineTo($,k),w.stroke(),w.beginPath(),w.moveTo(0,$),w.lineTo(k,$),w.stroke()},{repeat:!0}),ft=mi(256,192,(w,k,$)=>{let _t=w.createLinearGradient(0,0,0,$);_t.addColorStop(0,"#ffe2ad"),_t.addColorStop(.55,"#f4bf73"),_t.addColorStop(1,"#c8813e"),w.fillStyle=_t,w.fillRect(0,0,k,$),w.fillStyle="#f7ecd6",w.fillRect(k*.1,$*.62,k*.46,$*.2),w.fillStyle="#8a5a36",w.fillRect(k*.1,$*.52,k*.46,$*.1),w.fillStyle="#fff3d8",w.beginPath(),w.arc(k*.75,$*.34,$*.1,0,Math.PI*2),w.fill(),w.fillStyle="#6d4a30",w.fillRect(k*.72,$*.44,k*.06,$*.4),w.fillStyle="#2a2b2d",w.fillRect(0,0,k,7),w.fillRect(0,$-7,k,7),w.fillRect(0,0,7,$),w.fillRect(k-7,0,7,$),w.fillRect(k/2-3,0,6,$)}),ot=(w,k={})=>K({color:w,roughness:.85,side:pn,...k}),At=ot("#ffffff",{map:st}),Ce=ot("#223044"),Dt=ot("#ffffff",{map:Nt,roughness:.75}),he=ot("#ffffff",{map:It,roughness:.95}),Rt=ot("#ffffff",{map:lt,roughness:.95}),qt=ot("#ffffff",{map:bt,roughness:.7}),_e=ot("#8a3b21",{roughness:.7}),ve=ot("#ffffff",{map:Xt,roughness:.8}),Z=ot("#ffffff",{map:at}),Et=ot("#ffffff",{map:yt}),wt=ot("#ffffff",{map:xt}),Ft=ot("#a9a99f"),et=ot("#c9c4b8"),Vt=ot("#2c2e31",{roughness:.5}),me=ot("#6e2c1f",{roughness:.6}),se=ot("#4a4e52",{roughness:.6}),Ne=ot("#ddd8cc"),Ke=ot("#ebe8e0"),en=ot("#8d3c26"),hr=ot("#9a6a36"),Fs=ot("#56683a"),zn=ot("#3b5a33"),Xn=ot("#5b4636"),wn=ot("#bd8e78"),Ss=ot("#a9763d"),rs=ot("#6b4a30"),Zn=ot("#26282b",{roughness:.45,metalness:.5}),aa=ot("#c93a24"),hl=ot("#17344d",{roughness:.06,metalness:.45}),_c=K({color:"#cfeee9",transparent:!0,opacity:.26,roughness:.05,metalness:.1,side:pn,depthWrite:!1}),la=ot("#8fe0d2",{emissive:"#7fe7d6",emissiveIntensity:.55}),Fi=ot("#ffb24a",{emissive:"#ff9f2e",emissiveIntensity:2.2}),ji=ot("#ffdca0",{emissive:"#ffc46b",emissiveIntensity:1.8}),os=K({map:ft,emissive:"#ffffff",emissiveMap:ft,emissiveIntensity:.8,roughness:.25,side:pn}),Er=new Map,Bi=(w,k)=>{Er.has(k)||Er.set(k,[]),Er.get(k).push(w.index?w.toNonIndexed():w)},am=([w,k,$])=>[w,k,-$],ca=(w,k,$,_t,Wt,Yt)=>{let ae=new es($-k,Wt-_t);ae.translate((k+$)/2,(_t+Wt)/2,-Yt),Bi(ae,w)},vc=(w,k,$,_t,Wt,Yt,ae)=>{let we=new es(_t-$,Yt-Wt);we.rotateY(ae*Math.PI/2),we.translate(k,(Wt+Yt)/2,-($+_t)/2),Bi(we,w)},ms=(w,k,$,_t,Wt,Yt,ae=12,we=Wt)=>{let Ze=new Wi(we,Wt,Yt,ae);Ze.translate(k,$+Yt/2,-_t),Bi(Ze,w)},Hi=(w,k,$,_t,Wt,Yt,ae)=>{let we=new Xi(1,10,7);we.scale(Wt,Yt,ae),we.translate(k,$,-_t),Bi(we,w)},Bx=(w,k,$,_t,Wt=.5)=>{let Yt=Di(Math.round(w*97+_t*13));for(let ae=w+.3;ae<k-.1;ae+=.55)Hi(Yt()<.7?en:hr,ae,$+.22,_t+(Yt()-.5)*Wt*.4,.38,.3+Yt()*.12,Wt*.55)},Wr=(w,k,$,_t,Wt,Yt=.55)=>{Mt(Ke,w,k,$,$+Yt,_t,Wt),Bx(w,k,$+Yt,(_t+Wt)/2,Wt-_t)},ha=(w,k,$,_t,Wt,Yt)=>wr([[w,k],[$,_t]],[Wt,Wt],Yt),Qt=4.2,Oe=8.4,Jn=.6,Be=Math.min(W(32)+.45,0),jn=6.5,ii=24.5,xi=27.3,zx=38,$e=44.3,Kn=36.6,Ge=3.65,In=W($e),xn=Qt+1.4;for(let w=0;w<$e-1e-6;w+=1){let k=Math.min($e,w+1),$=W(w),_t=W(k);wi(Ft,[w,$,1.2],[k,_t,1.2],[k,_t,z],[w,$,z],[[w/2,.6],[k/2,.6],[k/2,-.4],[w/2,-.4]]),wi(Ft,[w,I,z],[k,I,z],[k,_t,z],[w,$,z])}wi(Ft,[0,I,1.2],[0,I,z],[0,W(0),z],[0,W(0),1.2]),Mt(Ce,0,jn,I,.38,1,8.5),Mt(At,0,jn,.38,3.95,1,8.5,4),Mt(et,-.05,jn+.05,3.95,Qt,.95,8.5),Mt(Z,0,jn,Qt,Qt+.02,1,8.5);for(let w of[1.85,4.65])ca(os,w-1.1,w+1.1,.95,3,.99),Mt(Vt,w-1.16,w+1.16,.89,.95,.94,1),Mt(Vt,w-1.16,w+1.16,3,3.06,.94,1);Xr(3.25,2.1,.97,.12,.32),Xr(.35,2.1,.97,.12,.32),Xr(jn-.35,2.1,.97,.12,.32),vc(os,-.01,4.2,6.4,1,2.9,-1),ha(0,1.02,jn,1.02,Qt,1.05),ha(.02,1,.02,8.5,Qt,1.05),ha(jn-.02,1,jn-.02,4.6,Qt,1.05),ms(Ke,1.5,Qt,2.6,.78,.5,24),Hi(en,1.5,Qt+.75,2.6,.62,.36,.62),gi(3.6,Qt,2.2,Zn),gi(4.6,Qt,2.5,Zn),Ys(4.1,Qt,3.2,.3),Mt(he,jn,ii,I,Jn,1.2,4.6,3),Mt(wt,jn,ii,Jn,Jn+.04,1.75,4.6),Mt(he,jn,ii,Jn,Jn+1.05,1.2,1.75,3),Mt(et,jn-.05,ii,Jn+1.05,Jn+1.15,1.15,1.8);let $u=(ii-jn)/5;for(let w=0;w<5;w++){let k=jn+(w+.5)*$u;ca(os,k-1.15,k+1.15,Jn+.08,Jn+2.6,4.52),Mt(Vt,k-1.2,k+1.2,Jn+2.6,Jn+2.68,4.5,4.56),Mt(Vt,k-.03,k+.03,Jn+.08,Jn+2.6,4.49,4.53),gi(k-.75,Jn,3),gi(k+.75,Jn,3),Ys(k,Jn,2.6,.28),w&&Mt(he,jn+w*$u-.2,jn+w*$u+.2,Jn,Jn+1.75,1.75,4.5,3)}Mt(At,jn,ii,Jn,3.9,4.6,10.5,4),Mt(Dt,jn,ii,Jn,3.62,4.52,4.6),wi(Dt,[jn,3.85,4.6],[ii,3.85,4.6],[ii,3.62,3],[jn,3.62,3],[[0,0],[9,0],[9,.8],[0,.8]]),Mt(rs,jn,ii,3.44,3.64,2.95,3.05),Mt(Fi,jn,ii,3.4,3.45,2.98,3.06),Mt(et,jn,ii,3.9,Qt,4.45,10.5);let Mc=W(25.9),Zu=Math.ceil((Qt-Mc)/.165),kx=(Qt-Mc)/Zu,Ju=1.3+Zu*.28;for(let w=0;w<Zu;w++){let k=1.3+w*.28,$=Mc+(w+1)*kx;Mt(Ne,ii+.4,xi-.4,I,$,k,k+.28),Mt(Fi,ii+.4,xi-.4,$-.07,$-.035,k-.02,k+.01),Mt(At,ii,ii+.4,I,$+.95,k,k+.28,4),Mt(At,xi-.4,xi,I,$+.18,k,k+.28,4)}wr([[xi-.2,1.3],[xi-.2,Ju]],[Mc+.18,Qt+.18],.95),Mt(At,ii-.3,ii+.4,W(24.6)-.2,Jn+2.3,.3,1.3,4),Mt(At,xi-.4,xi+.3,W(27.4)-.2,Jn+2.3,.3,1.3,4),Mt(et,ii-.35,ii+.45,Jn+2.3,Jn+2.4,.25,1.35),Mt(et,xi-.45,xi+.35,Jn+2.3,Jn+2.4,.25,1.35);let ur=[29,30.8],bc=Math.max(0,Math.ceil((Be-W(29.9))/.16)),Hx=bc?(Be-W(29.9))/bc:0,Vx=1.2+bc*.3;Mt(he,xi,ur[0],I,Be,1.2,5.6,3),Mt(he,ur[1],Kn,I,Be,1.2,5.6,3),Mt(he,ur[0],ur[1],I,Be,Vx,5.6,3);for(let w=0;w<bc;w++){let k=1.2+w*.3;Mt(Ne,ur[0],ur[1],I,W(29.9)+(w+1)*Hx,k,k+.3)}Mt(wt,xi,Kn,Be,Be+.04,1.75,5.6),Mt(he,xi,ur[0],Be,Be+.85,1.2,1.7,3),Mt(he,ur[1],Kn-.9,Be,Be+.85,1.2,1.7,3),Mt(et,xi,ur[0],Be+.85,Be+.95,1.15,1.75),Mt(et,ur[1],Kn-.9,Be+.85,Be+.95,1.15,1.75),Mt(At,xi,$e,Be,3.9,5.6,12.5,4),Mt(Dt,xi,Kn,Be,3.9,5.52,5.6);let Sc=Math.min(3.5,3.6-Be-.2);for(let[w,k]of[[27.9,31.3],[31.9,35.9]]){ca(os,w,k,Be+.05,Be+Sc,5.5),Mt(Vt,w-.05,k+.05,Be+Sc,Be+Sc+.07,5.47,5.53);for(let $=w+(k-w)/3;$<k-.1;$+=(k-w)/3)Mt(Vt,$-.03,$+.03,Be+.05,Be+Sc,5.46,5.5)}for(let w of[32.3,33.1,33.9])ms(Zn,w,Be,4.9,.03,.9,5),Hi(aa,w,Be+1.05,4.9,.28,.34,.28);Mt(se,xi,Kn,3.9,Qt+.05,5.42,5.6),Mt(Fi,xi,Kn,3.86,3.9,5.44,5.52),Mt(he,0,jn,I,Qt,8.5,O,3),Mt(he,jn,ii,I,Qt,10.5,O,3),Mt(he,ii,xi,I,Qt,Ju,O,3),Mt(he,xi,zx,I,Qt,12.5,O,3),Mt(Z,0,4,Qt,Qt+.03,8.5,14.8);let qn=[4,18.5],nn=[5.2,14.2],$s=7.8,lm=2.6,Bs=(nn[0]+nn[1])/2,zs=$s+lm,ul=lm/((nn[1]-nn[0])/2),Ln=.6,fl=.35,cm=w=>zs-ul*(w-Bs),Eo=Bs+(zs-Oe)/ul,hi=[9.9,13.1],gs=[Eo+.2,Eo+3.4],ju=gs[1]+.2;Wr(jn+.1,qn[1]-.1,Qt,4.5,5.15,.5),Mt(At,qn[0],qn[1],Qt,$s,nn[0],nn[1],4);for(let w=0;w<4;w++){let k=qn[0]+(w+.5)*(qn[1]-qn[0])/4;ca(os,k-1.3,k+1.3,Qt+.45,Qt+2.85,nn[0]-.02),Mt(me,k-1.42,k+1.42,Qt+.33,Qt+.45,nn[0]-.08,nn[0]),Mt(me,k-1.42,k+1.42,Qt+2.85,Qt+2.97,nn[0]-.08,nn[0]),Mt(me,k-1.42,k-1.3,Qt+.45,Qt+2.85,nn[0]-.08,nn[0]),Mt(me,k+1.3,k+1.42,Qt+.45,Qt+2.85,nn[0]-.08,nn[0]),Mt(Vt,k-.03,k+.03,Qt+.45,Qt+2.85,nn[0]-.06,nn[0]-.02),Mt(Vt,k-1.3,k+1.3,Qt+2.2,Qt+2.25,nn[0]-.06,nn[0]-.02),w<3&&Xr(qn[0]+(w+1)*(qn[1]-qn[0])/4,Qt+1.9,nn[0]-.03,.12,.34)}Mt(me,qn[0],qn[1],$s-.5,$s-.12,nn[0]-.08,nn[0]),Mt(Fi,qn[0],qn[1],$s-.12,$s-.06,nn[0]-.12,nn[0]-.02),vc(os,qn[0]-.01,8.6,10.8,Qt+.8,Qt+2.6,-1);{let w=$s-ul*Ln,k=qn[0]-fl,$=qn[1]+fl,_t=($-k)/2,Wt=Math.hypot(Bs-nn[0]+Ln,zs-w)/2;wi(qt,[k,w,nn[0]-Ln],[$,w,nn[0]-Ln],[$,zs,Bs],[k,zs,Bs],[[0,Wt],[_t,Wt],[_t,0],[0,0]]),wi(qt,[$,w,nn[1]+Ln],[k,w,nn[1]+Ln],[k,zs,Bs],[$,zs,Bs],[[_t,Wt],[0,Wt],[0,0],[_t,0]]),wi(_e,[k,w-.14,nn[0]-Ln],[$,w-.14,nn[0]-Ln],[$,w,nn[0]-Ln],[k,w,nn[0]-Ln]),wi(_e,[$,w-.14,nn[1]+Ln],[k,w-.14,nn[1]+Ln],[k,w,nn[1]+Ln],[$,w,nn[1]+Ln]);let Yt=new Wi(.17,.17,$-k+.3,10);Yt.rotateZ(Math.PI/2),Yt.translate((k+$)/2,zs+.06,-Bs),Bi(Yt,_e);for(let[ae,we]of[[k-.1,-1],[$+.1,1]]){let Ze=new bi(.7,.24,.3);Ze.rotateZ(we*.55),Ze.translate(ae+we*.12,zs+.25,-Bs),Bi(Ze,_e)}for(let ae of qn){Fx(At,[ae,$s,nn[0]],[ae,$s,nn[1]],[ae,zs,Bs]);for(let[we,Ze]of[[nn[0]-Ln,Bs],[nn[1]+Ln,Bs]]){let Xe=$s-ul*Ln,cn=ae===qn[0]?-fl:fl;wi(_e,[ae+cn,Xe,we],[ae+cn,zs,Ze],[ae+cn,zs+.2,Ze],[ae+cn,Xe+.2,we])}for(let we of[nn[0]-Ln,nn[1]+Ln]){let Ze=new bi(.28,.5,.28),Xe=ae===qn[0]?-1:1;Ze.rotateZ(Xe*.5),Ze.translate(ae+Xe*(fl+.1),$s-ul*Ln+.25,-we),Bi(Ze,_e)}}for(let[ae,we,Ze]of[[6,10.4,3],[12.6,17,3],[10.4,12.6,1]])for(let Xe=3-Ze;Xe<3;Xe++){let cn=Eo-.8*Xe,vn=cn-.8,bn=cm(vn)+.35;Mt(Dt,ae,we,cm(cn)-.2,bn-.05,vn,cn,1),Mt(ve,ae-.03,we+.03,bn-.06,bn,vn-.02,cn+.05),Mt(Fi,ae,we,bn-.13,bn-.08,cn+.01,cn+.05)}for(let ae of[8.2,14.8])Xr(ae,Oe+.6,Eo+.02,.14,.22);Mt(ve,qn[0],hi[0],Oe-.3,Oe+.03,Eo,nn[1]+Ln),Mt(ve,hi[1],qn[1],Oe-.3,Oe+.03,Eo,nn[1]+Ln),Mt(ve,hi[0],hi[1],Oe-.3,Oe+.03,Eo,gs[0]),Mt(hl,hi[0],hi[1],Oe-.6,Oe-.08,gs[0],gs[1]),Mt(et,hi[0]-.2,hi[1]+.2,Oe-.1,Oe+.06,gs[1],gs[1]+.2),Mt(et,hi[0]-.2,hi[0],Oe-.1,Oe+.06,gs[0],gs[1]),Mt(et,hi[1],hi[1]+.2,Oe-.1,Oe+.06,gs[0],gs[1]),Wr(7.4,hi[0]-.3,Oe,gs[1]-.6,gs[1]+.9,.6),Wr(hi[1]+.3,15.6,Oe,gs[1]-.6,gs[1]+.9,.6)}let Es=[35.3,37.3];Mt(Rt,0,hi[0]-.2,Qt,Oe,nn[1]+Ln,O,3),Mt(Rt,hi[1]+.2,Es[0],Qt,Oe,nn[1]+Ln,O,3),Mt(Rt,hi[0]-.2,hi[1]+.2,Qt,Oe,ju,O,3),Mt(Rt,hi[0]-.2,hi[1]+.2,Qt,Oe-.6,nn[1]+Ln,ju,3),Mt(Rt,qn[1],20.5,Qt,Oe,12.5,nn[1]+Ln,3),Mt(Z,0,hi[0]-.2,Oe,Oe+.03,nn[1]+Ln,O),Mt(Z,hi[1]+.2,Es[0],Oe,Oe+.03,nn[1]+Ln,O),Mt(Z,hi[0]-.2,hi[1]+.2,Oe,Oe+.03,ju,O),Mt(Z,qn[1],20.5,Oe,Oe+.03,12.5,nn[1]+Ln),Mt(ve,15.8,18.3,Oe+.02,Oe+.05,nn[1]+Ln,O-1),ha(0,nn[1]+Ln+.02,qn[0],nn[1]+Ln+.02,Oe,1.05);{for(let $ of[-1,1])for(let _t of[-1,1]){let Wt=new bi(.06,2.3,.06);Wt.rotateX(_t*.18),Wt.translate(2.4+$*1,Oe+1.1,-(19.5+_t*.2)),Bi(Wt,Zn)}Mt(Zn,2.4-1.05,2.4+1.05,Oe+2.2,Oe+2.26,19.5-.05,19.5+.05),wi(se,[2.4-1.2,Oe+2.35,19.5-.8],[2.4+1.2,Oe+2.35,19.5-.8],[2.4+1.2,Oe+2.1,19.5+.8],[2.4-1.2,Oe+2.1,19.5+.8]),Mt(se,2.4-.8,2.4+.8,Oe+.55,Oe+.7,19.5-.25,19.5+.25)}Ys(6.5,Oe,21.5,.45),gi(5.8,Oe,21.5,Zn),gi(7.2,Oe,21.5,Zn),Mt(ve,qn[1],ii,Qt,Qt+.05,4.6,12.5),Mt(ve,ii,xi,Qt,Qt+.05,Ju,12.5),Mt(ve,xi,$e,Qt,Qt+.05,5.6,12.5),Mt(ve,Kn,$e,Qt,Qt+.05,Ge,5.6),ha(qn[1],4.62,ii,4.62,Qt,1.05),wr([[xi,5.62],[Kn,5.62],[Kn,Ge+.02],[$e-.02,Ge+.02],[$e-.02,12.5]],[Qt,Qt,Qt,Qt,Qt],1.05);{ms(Xn,21.6,Qt,9.3,.16,1.6,8,.2);let $=new Wi(.09,.13,1.4,6);$.rotateZ(.7),$.translate(21.6+.45,Qt+1.7,-9.3),Bi($,Xn);for(let[_t,Wt,Yt,ae]of[[-.6,1.2,.1,1],[.5,1.7,-.1,1.15],[1.2,2.25,.2,.9],[-.1,2.45,0,.95],[.3,3,.05,.7]])Hi(zn,21.6+_t,Qt+Wt,9.3+Yt,ae,.22,ae*.8);Mt(At,21.6-1.3,21.6+1.3,Qt,Qt+.4,9.3-1.3,9.3+1.3,4),Hi(en,21.6+.9,Qt+.55,9.3+.9,.5,.3,.45),Hi(hr,21.6-.8,Qt+.55,9.3+.8,.45,.28,.4)}Mt(Et,23.5,33.5,Qt+.03,Qt+.08,9.1,11.2,1.5);for(let w of[25.2,28.6,32])for(let k of[9.4,10.2,11])Mt(wt,w-.45,w+.45,Qt+.05,Qt+.11,k-.28,k+.28,1);Wr(19,22.8,Qt,11.4,12.3),Wr(24.6,28.4,Qt+.02,11.55,12.3),Wr(30.2,33.8,Qt+.02,11.55,12.3);for(let w of[26.2,31.2])Mt(wn,w,w+1.7,Qt+.05,Qt+.5,7.25,7.7,1);{let w=new Wi(.62,.72,.1,9);w.translate(28.9,Qt+.72,-7.5),Bi(w,rs),ms(rs,28.9,Qt+.05,7.5,.18,.67,7)}Ys(34.6,Qt+.05,8.2,.4),gi(33.9,Qt+.05,8.2,Zn),gi(35.3,Qt+.05,8.2,Zn),Ys(36.7,Qt+.05,10.2,.4),gi(36,Qt+.05,10.2,Zn),gi(37.4,Qt+.05,10.2,Zn),Ys(41.3,Qt+.05,8.4,.45),gi(40.6,Qt+.05,8.4,Zn),gi(42,Qt+.05,8.4,Zn),Ys(39.2,Qt+.05,5,.4),gi(38.5,Qt+.05,5,Zn),gi(39.9,Qt+.05,5,Zn);let Vi=[20.5,35],Qn=[12.5,18],qr=7.6;Mt(At,Vi[0],Vi[1],Qt,qr,Qn[0],Qn[1],4),Mt(se,Vi[0],Vi[1],Qt,Qt+.14,Qn[0]-.06,Qn[0]);for(let[w,k]of[[21.3,23.9],[25.5,28.1],[29.3,33.3]])ca(os,w,k,Qt+.08,Qt+2.75,Qn[0]-.02),Mt(Vt,w-.06,k+.06,Qt+2.75,Qt+2.83,Qn[0]-.07,Qn[0]),Mt(Vt,w-.06,w,Qt+.08,Qt+2.75,Qn[0]-.07,Qn[0]),Mt(Vt,k,k+.06,Qt+.08,Qt+2.75,Qn[0]-.07,Qn[0]),Mt(Vt,(w+k)/2-.03,(w+k)/2+.03,Qt+.08,Qt+2.75,Qn[0]-.06,Qn[0]-.02);for(let w of[24.7,28.7,34.1])Xr(w,Qt+1.3,Qn[0]-.03,.06,1.3);Mt(se,Vi[0]-.3,Vi[1]+.3,qr,Oe,Qn[0]-1,Qn[1]+.2),Mt(Fi,Vi[0]-.3,Vi[1]+.3,qr-.05,qr,Qn[0]-1,Qn[0]-.94),Mt(Fi,Vi[0]-.3,Vi[0]-.24,qr-.05,qr,Qn[0]-1,Qn[1]);for(let w=Vi[0]+1;w<Vi[1];w+=2.4)Mt(ji,w-.09,w+.09,qr-.03,qr,Qn[0]-.62,Qn[0]-.44);Mt(Z,Vi[0],Vi[1],Oe,Oe+.03,Qn[0]-1,Qn[1]);{let w=[[qn[1],12.52],[Vi[0]-.3,12.52]];for(let k=1;k<=8;k++){let $=k/8*Math.PI/2;w.push([Vi[0]-.3+2.2*Math.sin($),Qn[0]-.98+1*Math.cos($)])}w.push([Vi[1]+.3,Qn[0]-.98]),wr(w,w.map(()=>Oe),1.05)}Ys(24,Oe+.03,14.5,.45),gi(23.3,Oe+.03,14.5,Zn),gi(24.7,Oe+.03,14.5,Zn),Ys(30,Oe+.03,15.2,.45),gi(29.3,Oe+.03,15.2,Zn),gi(30.7,Oe+.03,15.2,Zn);let Gx=ot("#34363a",{roughness:.95}),hm=ot("#e9e7df",{roughness:.8}),Wx=ot("#2b3440"),um=ot("#a8a39a",{roughness:.95}),Xx=ot("#bdb2a0",{roughness:.95}),qx=ot("#ddd6c8",{roughness:.8}),Ku=ot("#c9cdd1",{roughness:.35,metalness:.12}),Qu=ot("#1f262c",{roughness:.1,metalness:.3}),tf=ot("#18191b"),fm=ot("#f2f3f1",{roughness:.4}),Yx=ot("#3f7dff",{emissive:"#3d78ff",emissiveIntensity:1.6}),dm=ot("#4c3a2c",{roughness:1}),$x=ot("#2e4b2c",{roughness:.95}),pm=ot("#3a5b35",{roughness:.95}),Zx=ot("#4a6c3f",{roughness:.95}),mm=ot("#5d5a55",{roughness:.7}),Jx=ot("#a8743f",{roughness:.6}),gm=ot("#eeebe4"),jx=ot("#6c6a66",{roughness:.9}),Kx=ot("#5f7a3e",{roughness:1}),Qx=ot("#b9bbb8",{roughness:.5}),xm=ot("#d2311f",{emissive:"#8a150a",emissiveIntensity:.55,roughness:.6}),ym=ot("#e67a2c",{emissive:"#8a3a0c",emissiveIntensity:.5,roughness:.6}),ty=ot("#e8c74c",{emissive:"#7d6414",emissiveIntensity:.45,roughness:.6}),dl=(w,k,$,_t,Wt=_t)=>{let Yt=new V(k[0],k[1],-k[2]),ae=new V($[0],$[1],-$[2]),we=ae.clone().sub(Yt),Ze=we.length(),Xe=new Wi(Wt,_t,Ze,7);Xe.translate(0,Ze/2,0),Xe.applyQuaternion(new _s().setFromUnitVectors(new V(0,1,0),we.normalize())),Xe.translate(Yt.x,Yt.y,Yt.z),Bi(Xe,w)},ef=(w,k=0)=>K({map:w,roughness:.55,emissive:k?"#ffffff":"#000000",emissiveMap:k?w:null,emissiveIntensity:k,side:pn}),nf=(w,k,$,_t,Wt,Yt,{emissive:ae=0}={})=>{let we=new Je(new es($-k,Wt-_t),ef(w,ae));return we.position.set((k+$)/2,(_t+Wt)/2,-Yt+.01),q.add(we),we},_m=(w,k,$,_t,Wt,Yt,{emissive:ae=0}={})=>{let we=new Je(new es(_t-$,Yt-Wt),ef(w,ae));return we.rotation.y=Math.PI/2,we.position.set(k,(Wt+Yt)/2,-($+_t)/2),q.add(we),we},sf='"Xingkai SC","STXingkai","Kaiti SC","STKaiti","KaiTi",serif',Ti=w=>W(w)+.03,Ec=In+3.3,ks=Qt-.9,ti=12.5,zi=19.9,rf=Math.max(1,Math.ceil((Be-In)/.165)),vm=(Be-In)/rf,wc=.38,Hs=$e-rf*wc;Mt(At,Kn,$e,Be,3.9,Ge,5.6,4),Mt(he,Kn,$e-.42,I,Be,Ge,5.6,3),Mt(Rt,Kn,$e-.01,I,Be+.06,Ge-.08,Ge,2),Mt(Dt,Kn,$e,Be+.06,3.9,Ge-.08,Ge,1),Mt(Dt,Kn-.08,Kn,Be,3.9,Ge,5.6,1);{let w=Hs+.35,k=$e-1.35;ca(os,w,k,Be+.45,Be+2.85,Ge-.1);for(let[$,_t,Wt,Yt]of[[w-.15,k+.15,Be+.3,Be+.45],[w-.15,k+.15,Be+2.85,Be+3],[w-.15,w,Be+.3,Be+3],[k,k+.15,Be+.3,Be+3],[(w+k)/2-.05,(w+k)/2+.05,Be+.45,Be+2.85]])Mt(Jx,$,_t,Wt,Yt,Ge-.17,Ge-.08);Mt(Vt,w-.25,k+.25,Be+.2,Be+3.1,Ge-.1,Ge-.08);for(let $ of[Kn+.8,$e-.6])Mt(ji,$-.03,$+.03,Be+1.2,Be+2.6,Ge-.12,Ge-.08)}vc(os,Kn-.09,Ge+.35,Ge+1.45,Be+.05,Be+2.55,-1),Mt(Vt,Kn-.12,Kn-.08,Be+2.55,Be+2.65,Ge+.3,Ge+1.5),nf(mi(128,72,(w,k,$)=>{w.fillStyle="#1d3f6e",w.fillRect(0,0,k,$),w.fillStyle="#fff",w.font='600 18px "PingFang SC",sans-serif',w.textAlign="center",w.fillText("\u51E4\u5F62\u65B0\u6751",k/2,28),w.font='700 28px "PingFang SC",sans-serif',w.fillText("19",k/2,62)}),$e-.55,$e-.2,Be+.1,Be+.32,Ge-.1),Mt(se,Kn,$e,3.9,Qt+.05,Ge-.35,Ge),Mt(gm,Kn,$e,3.88,3.9,Ge-.33,Ge),Mt(Fi,Kn,$e,3.84,3.88,Ge-.35,Ge-.3);for(let w=0;w<rf;w++){let k=$e-w*wc,$=k-wc,_t=In+(w+1)*vm;Mt(um,$,k+.02,I,_t,1.75,Ge,1),Mt(Vt,$,$+.025,_t-.03,_t+.004,1.75,Ge)}Mt(qx,Kn,Hs,Be,Be+.04,1.75,Ge,1),Mt(he,Kn,Hs,I,Be,1.75,Ge,3);{let w=$=>$<=Hs?Be+.9:In+(Math.floor(($e-$)/wc)+1)*vm+.9,k=Di(733);for(let $=Kn-.9;$<$e-.01;$+=.62){let _t=Math.min($e,$+.6),Wt=w(Math.min($+.3,$e-.01))+(k()-.5)*.06;Mt(k()<.5?Xx:um,$,_t,I,Wt,1.2,1.75,1),Mt(et,$-.01,_t+.01,Wt,Wt+.07,1.18,1.77)}for(let[$,_t]of[[Hs-.8,1],[Hs+.5,.8],[Hs+2.6,1],[$e-.9,.8]]){let Wt=w($)+.07;ms(mm,$,Wt,1.48,.16*_t,.32*_t,10,.12*_t),Hi(mm,$,Wt+.42*_t,1.48,.13*_t,.15*_t,.13*_t)}}{let w=Hs-1.45;Mt(At,w,w+.55,Be,Be+1.35,Ge-.6,Ge-.05,4),Mt(ji,w+.04,w+.51,Be+1.35,Be+1.8,Ge-.56,Ge-.09),Mt(Vt,w,w+.55,Be+1.8,Be+1.86,Ge-.6,Ge-.05);for(let k of[.14,.27,.4])Mt(Vt,w+k,w+k+.02,Be+1.36,Be+1.79,Ge-.61,Ge-.59);Mt(Ke,w+.65,Hs,Be,Be+.4,Ge-.55,Ge-.05);for(let k=w+.8;k<Hs-.1;k+=.33)Hi(Fs,k,Be+.72,Ge-.3,.3,.38,.26);ms(Xn,Hs-.35,Be+.4,Ge-.3,.05,1.4,6);for(let[k,$]of[[0,1.9],[.2,1.6],[-.2,1.7]])Hi(Fs,Hs-.35+k,Be+$,Ge-.3,.35,.45,.3)}Mt(Wx,$e-.4,$e,I,In+1.25,Ge,12.5),Mt(At,$e-.4,$e,In+1.25,Be,Ge,12.5,4),Mt(se,$e-.35,$e+.12,3.9,Qt+.05,Ge,12.5),Mt(Fi,$e+.08,$e+.13,3.86,3.9,Ge,12.5),_m(mi(200,250,(w,k,$)=>{w.fillStyle="#24211e",w.fillRect(0,0,k,$),w.strokeStyle="#4a443c",w.lineWidth=4,w.strokeRect(6,6,k-12,$-12),w.fillStyle="#d8b56a",w.font=`70px ${sf}`,w.textAlign="center",w.textBaseline="middle",w.fillText("\u5C45",k*.4,$*.24),w.fillText("\u4E4B",k*.62,$*.5),w.fillText("\u6797",k*.42,$*.76),w.font="10px sans-serif",w.fillText("JU ZHI LIN",k*.24,$*.5)}),$e+.02,Ge+.3,Ge+1.2,In+1.75,In+2.85),Mt(se,$e,$e+.16,In+2.95,In+3.07,Ge+.6,Ge+.9);for(let[w,k]of[[Ge+2,Ge+4.2],[Ge+4.8,Ge+6.4]]){vc(os,$e+.01,w,k,In+2.4,In+4.7,1);for(let[$,_t,Wt,Yt]of[[w-.06,k+.06,In+2.34,In+2.4],[w-.06,k+.06,In+4.7,In+4.76],[w-.06,w,In+2.4,In+4.7],[k,k+.06,In+2.4,In+4.7],[(w+k)/2-.03,(w+k)/2+.03,In+2.4,In+4.7]])Mt(Vt,$e,$e+.07,Wt,Yt,$,_t)}for(let w of[Ge+1.6,Ge+4.5,Ge+6.8])Mt(ji,$e,$e+.05,In+2.6,In+4.2,w-.03,w+.03);Mt(fm,$e,$e+.3,In+2.5,In+3.05,Ge+7.3,Ge+7.95),_m(mi(96,64,(w,k,$)=>{w.fillStyle="#e9eae7",w.fillRect(0,0,k,$),w.fillStyle="#55585a",w.beginPath(),w.arc(k*.42,$/2,$*.4,0,Math.PI*2),w.fill(),w.strokeStyle="#e9eae7",w.lineWidth=2;for(let _t=4;_t<$*.4;_t+=4)w.beginPath(),w.arc(k*.42,$/2,_t,0,Math.PI*2),w.stroke()}),$e+.31,Ge+7.32,Ge+7.93,In+2.52,In+3.03),Mt(Qx,$e,$e+.2,In+.85,In+1.95,Ge+7.4,Ge+8),ms(At,$e+.08,I,Ge+.1,.055,Qt-I-.3,8);let Mm=w=>[(w[0]-b[0])*S[0]+(w[1]-b[1])*S[1],(w[0]-b[0])*R[0]+(w[1]-b[1])*R[1]],ey=w=>{let k=-1e9;for(let $ of e.roads)if(!["footway","path","steps","pedestrian"].includes($.kind))for(let _t=1;_t<$.pts.length;_t++){let Wt=Mm($.pts[_t-1]),Yt=Mm($.pts[_t]);if((Wt[0]-w)*(Yt[0]-w)>0||Wt[0]===Yt[0])continue;let ae=Wt[1]+(Yt[1]-Wt[1])*(w-Wt[0])/(Yt[0]-Wt[0]);ae>-10&&ae<8&&(k=Math.max(k,ae+$.width/2))}return k},Tc=w=>Math.max(z,ey(w)-.3);for(let w=$e;w<D-1e-6;w+=.5){let k=Math.min(D,w+.5),$=Tc(w),_t=Tc(k);wi(Gx,[w,Ti(w),ti],[k,Ti(k),ti],[k,Ti(k),_t],[w,Ti(w),$],[[w/2,ti/2],[k/2,ti/2],[k/2,_t/2],[w/2,$/2]]),wi(Ft,[w,I,$],[k,I,_t],[k,Ti(k),_t],[w,Ti(w),$])}wi(Ft,[D,I,Tc(D)],[D,I,ti],[D,Ti(D),ti],[D,Ti(D),Tc(D)]);let pl=[44.6,47.2,49.8,52.4,55,57.6],ua=ti-5.3,vi=pl[1];for(let w of pl)wi(hm,[w-.06,Ti(w)+.02,ti-.05],[w+.06,Ti(w)+.02,ti-.05],[w+.06,Ti(w)+.02,ua],[w-.06,Ti(w)+.02,ua]);for(let w=pl[0]-.06;w<pl.at(-1)+.06-1e-6;w+=.5){let k=Math.min(pl.at(-1)+.06,w+.5);wi(hm,[w,Ti(w)+.02,ua+.06],[k,Ti(k)+.02,ua+.06],[k,Ti(k)+.02,ua-.06],[w,Ti(w)+.02,ua-.06])}{let w=vi+1.3,k=.95,$=ti-.4,_t=$-4.7,Wt=Ti(w);Mt(Ku,w-k,w+k,Wt+.34,Wt+1,_t,$),Mt(Ku,w-k+.04,w+k-.04,Wt+.5,Wt+.98,_t-.02,_t+.3),Mt(Qu,w-k+.1,w+k-.1,Wt+1,Wt+1.56,_t+1.45,$-.5),Mt(Ku,w-k+.14,w+k-.14,Wt+1.56,Wt+1.64,_t+1.5,$-.55),wi(Qu,[w-k+.1,Wt+1,_t+.85],[w+k-.1,Wt+1,_t+.85],[w+k-.14,Wt+1.56,_t+1.45],[w-k+.14,Wt+1.56,_t+1.45]),Mt(Fi,w-k+.2,w+k-.2,Wt+.84,Wt+.88,_t-.03,_t);for(let ae of[w-k+.04,w+k-.04])for(let we of[_t+.95,$-.95]){let Ze=new Wi(.37,.37,.26,16);Ze.rotateZ(Math.PI/2),Ze.translate(ae,Wt+.37,-we),Bi(Ze,tf)}let Yt=Ti(vi);Mt(fm,vi-.3,vi+.3,Yt+.45,Yt+1.2,ti-.28,ti),Mt(Qu,vi-.1,vi+.1,Yt+.88,Yt+1.06,ti-.3,ti-.28),Mt(Yx,vi-.26,vi-.22,Yt+.52,Yt+1.1,ti-.3,ti-.28),dl(At,[$e,Ti($e)+.14,ti-.08],[vi-.3,Yt+.14,ti-.08],.045),dl(tf,[vi+.22,Yt+.52,ti-.3],[vi+.55,Yt+.08,ti-.9],.02),dl(tf,[vi+.55,Yt+.08,ti-.9],[w-k,Wt+.8,$-.7],.02)}let ws=ti+.32,wo=ti+.58;Mt(he,$e,D,I,Ec,ti,ws,2.4),Mt(et,$e,D,Ec,Ec+.08,ti-.05,ws),Mt(he,$e,D,Ec,ks,ws,wo,2.4),Mt(At,$e,D,ks,xn+.1,ws,wo,4),Mt(et,$e,D,xn+.1,xn+.18,ws-.04,wo+.04),wr([[38,12.52],[$e,12.52],[$e,wo+.02],[D,wo+.02]],[xn+.1,xn+.1,xn+.1,xn+.1],1.05);{Mt(se,vi-1.85,vi+1.85,ks+.62,ks+1.72,ws-.1,ws),nf(mi(512,176,(w,k,$)=>{w.fillStyle="#141414",w.fillRect(0,0,k,$),w.strokeStyle="#3a3a3a",w.lineWidth=6,w.strokeRect(3,3,k-6,$-6),w.fillStyle="#fbfbf6",w.shadowColor="#ffffff",w.shadowBlur=10,w.font=`120px ${sf}`,w.textAlign="center",w.textBaseline="middle",w.fillText("\u5C45\u4E4B\u6797",k/2,$/2+6)}),vi-1.75,vi+1.75,ks+.67,ks+1.67,ws-.11,{emissive:.9}),Mt(se,vi-2.6,vi+2.6,ks+.1,ks+.5,ws-.06,ws),nf(mi(700,52,(w,k,$)=>{w.fillStyle="#101318",w.fillRect(0,0,k,$),w.fillStyle="#f5f7ff",w.shadowColor="#bcd0ff",w.shadowBlur=6,w.font='700 30px "PingFang SC",sans-serif',w.textBaseline="middle",w.fillText("173 5664 8281",18,$/2+1),w.fillStyle="#3a3e46",w.fillRect(262,6,4,$-12),w.fillStyle="#f5f7ff",w.font='700 32px "PingFang SC",sans-serif',w.fillText("\u9690\u4E8E\u5C71\u6797  \u5F52\u4E8E\u81EA\u7136",290,$/2+1)}),vi-2.5,vi+2.5,ks+.13,ks+.47,ws-.07,{emissive:1});for(let w of[vi-1.9,vi+1.9])Mt(ji,w-.08,w+.08,ks-.8,ks-.5,ws-.06,ws)}Mt(he,38,$e,I,xn,12.5,zi,3),Mt(At,38,$e,Qt,xn+.1,12.42,12.5,4),Mt(At,37.92,38,Qt,xn+.1,12.5,14.1,4),Mt(he,Es[0],38,I,xn,15.3,zi,3),Mt(At,Es[0],38,Qt,xn+.1,15.22,15.3,4),Mt(Z,Es[0],38,xn,xn+.03,15.3,zi),Mt(Z,38,$e,xn,xn+.03,12.5,zi),Mt(he,$e,D,I,xn,wo,zi,3),Mt(Z,$e,D,xn,xn+.03,wo,zi),wr([[38,14.1],[38,12.52]],[xn+.1,xn+.1],1.05),wr([[Es[0],15.32],[37.2,15.32]],[xn+.1,xn+.1],1.05),Ys(42.2,xn+.03,13.7,.45),gi(41.5,xn+.03,13.7,rs),gi(42.9,xn+.03,13.7,rs),ms(Zn,43.1,xn+.03,14.9,.03,2.2,6),ms(gm,43.1,xn+1.2,14.9,.02,1.1,10,.13);for(let[w,k,$]of[[39,40.8,17.2],[45.4,47.2,19.3]])Mt(wn,w,k,xn+.03,xn+.48,$,$+.45,1);Ys(51.5,xn+.03,15.6,.45),gi(50.8,xn+.03,15.6,rs),gi(52.2,xn+.03,15.6,rs),Mt(ve,Es[0]-.3,38,Qt,Qt+.05,12.5,15.3);{let w=Math.max(1,Math.ceil((xn-Qt)/.16)),k=(xn-Qt)/w,$=Yt=>[36.4+1.6*(1-Math.cos(Math.PI*Yt/2)),12+2.35*Math.sin(Math.PI*Yt/2)],_t=[[],[]],Wt=[];for(let Yt=0;Yt<w;Yt++){let ae=$(Yt/w),we=$((Yt+1)/w),Ze=Qt+(Yt+1)*k,Xe=[(ae[0]+we[0])/2,(ae[1]+we[1])/2],cn=Math.hypot(we[0]-ae[0],we[1]-ae[1]),vn=new bi(1.4,Ze-Qt+.3,Math.max(.28,cn));vn.translate(0,-(Ze-Qt+.3)/2,0),vn.rotateY(Math.atan2(we[0]-ae[0],-(we[1]-ae[1]))),vn.translate(Xe[0],Ze,-Xe[1]),Bi(vn,Ne);let bn=new bi(1.36,.035,.03);bn.rotateY(Math.atan2(we[0]-ae[0],-(we[1]-ae[1]))),bn.translate(ae[0],Ze-.06,-ae[1]),Bi(bn,Fi);let Dn=-(we[1]-ae[1])/cn,On=(we[0]-ae[0])/cn;for(let Mi of[0,1])_t[Mi].push([Xe[0]+(Mi?1:-1)*.72*Dn,Xe[1]+(Mi?1:-1)*.72*On]);Wt.push(Ze)}for(let Yt of[0,1])wr(_t[Yt],Wt.map(ae=>ae+.05),1)}for(let[w,k,$]of[[35.55,13,.7],[35.75,14.2,.9],[36.2,15,.55]])Hi(jx,w,Qt+$*.5,k,$,$*.7,$*.8);Mt(Kx,Es[0]-.3,36.2,Qt+.05,Qt+.08,12.6,15.2),ms(Xn,35.5,Qt,14.8,.06,1.6,6),Hi(en,35.5,Qt+1.9,14.8,.55,.6,.5);{let w=Math.max(1,Math.ceil((Oe-xn)/.165)),k=(Oe-xn)/w,$=.28,_t=Es[0]+w*$;for(let Wt=0;Wt<w;Wt++){let Yt=_t-Wt*$,ae=Yt-$,we=xn+(Wt+1)*k;Mt(Ne,ae,Yt,xn,we,18.45,zi-.02,1),Mt(Fi,ae-.01,ae+.01,we-.07,we-.04,18.47,zi-.05)}wr([[_t,18.43],[Es[0],18.43]],[xn+.05,Oe+.05],1)}Mt(Rt,Es[0],D,I,Oe,zi,O,3),Mt(Z,Es[0],D,Oe,Oe+.03,zi,O),ha(Es[0],zi+.02,D,zi+.02,Oe,1.05),Wr(37.5,43.9,Oe,zi+.4,zi+1.3),Wr(47.7,56,Oe,zi+.4,zi+1.3),Xr(45.5,xn+2.6,zi-.03,.22,.4);{let $=Di(1771),_t=17,Wt=Oe;ms(Rt,45.8,Wt,21.3,1.1,.35,20),dl(dm,[45.8,Wt,21.3],[45.8+.35,Wt+_t*.86,21.3-.25],.55,.16);let Yt=[[4.8,5.4],[6.6,6],[8.4,5.6],[10.2,4.9],[11.9,4.1],[13.5,3.1],[15,2.1],[16.3,1.1]],ae=[];for(let[Xe,cn]of Yt){let vn=Math.max(3,Math.round(cn*1.7)),bn=45.8+Xe*.02,Dn=21.3-Xe*.015;for(let On=0;On<vn*2;On++){let Mi=On/(vn*2)*Math.PI*2+$()*.9,Ts=cn*(.25+.6*$()),As=bn+Math.cos(Mi)*Ts,Vs=Dn+Math.sin(Mi)*Ts*.9,Yr=Wt+Xe+($()-.3)*.9,as=cn*(.22+.16*$())+.55;Hi($()<.35?$x:pm,As,Yr,Vs,as,.75+.55*$(),as*(.85+.3*$())),$()<.5&&Hi(Zx,As+($()-.5)*.8,Yr+.55,Vs+($()-.5)*.8,as*.6,.45+.3*$(),as*.55),Xe<12&&On%2&&dl(dm,[bn,Yr-.3,Dn],[bn+(As-bn)*.8,Yr-.1,Dn+(Vs-Dn)*.8],.12,.06),Xe<9&&On%2&&ae.push([As-Math.cos(Mi)*.6,Yr-.55,Vs-Math.sin(Mi)*.6])}Hi(pm,bn,Wt+Xe+.35,Dn,cn*.4,.8,cn*.4)}let we=[xm,ym,ty,xm,ym];for(let[Xe,cn,vn]of ae)for(let bn=0,Dn=3+Math.floor($()*3);bn<Dn;bn++){let On=.24+.06*$();Hi(we[Math.floor($()*we.length)],Xe,cn-.35-bn*.62,vn,On,On*.88,On)}let Ze=new Je(new es(.5,2.2),ef(mi(96,420,(Xe,cn,vn)=>{Xe.fillStyle="#f3efe6",Xe.fillRect(0,0,cn,vn),Xe.fillStyle="#1b1b1b",Xe.font=`62px ${sf}`,Xe.textAlign="center",Xe.textBaseline="middle",[..."\u65E0\u4E8B\u5C0F\u795E\u4ED9"].forEach((bn,Dn)=>Xe.fillText(bn,cn/2,48+Dn*80))})));Ze.position.set(45.8+2.3,Wt+3.4,-(21.3-2.4)),Ze.rotation.y=1.2,q.add(Ze)}Mt(Ke,13.5,27,Oe,Oe+.45,O-1.3,O-.25);for(let w=13.8;w<26.8;w+=.62)Hi(Fs,w,Oe+.95,O-.78,.42,.55,.42);for(let w of[16,16.9,17.8,18.7])gi(w,Oe+.03,O-2.1,rs);Mt(Dt,5,27,Oe,12.6,O-.22,O,1),Mt(se,5,27,12.6,12.72,O-.3,O);for(let w=6.5;w<27;w+=3)Xr(w,10.7,O-.25,.22,.42);let bm={left:w=>w<1?W(0):w<nn[1]+Ln?Qt:Oe,right:w=>w<ti?Ti(D):w<zi?xn:Oe,back:()=>Oe},of=(w,k,$,_t)=>{for(let Wt=1;Wt<k.length;Wt++){let[Yt,ae]=[k[Wt-1],k[Wt]],we=$(Yt),Ze=$(ae),Xe=tt(Yt[0],Yt[1]),cn=tt(ae[0],ae[1]);if(Math.max(Xe-we,cn-Ze)<.05)continue;let vn=[Yt[0],Math.min(we,Xe)-.3,Yt[1]],bn=[ae[0],Math.min(Ze,cn)-.3,ae[1]],Dn=[ae[0],Math.max(Ze,cn)+.15,ae[1]],On=[Yt[0],Math.max(we,Xe)+.15,Yt[1]],Mi=Math.hypot(ae[0]-Yt[0],ae[1]-Yt[1]),Ts=[[0,vn[1]/3],[Mi/3,bn[1]/3],[Mi/3,Dn[1]/3],[0,On[1]/3]];_t>0?wi(w,vn,bn,Dn,On,Ts):wi(w,bn,vn,On,Dn,Ts);let As=-(ae[1]-Yt[1])/Mi*.2,Vs=(ae[0]-Yt[0])/Mi*.2;wi(et,[Yt[0]-As,On[1],Yt[1]-Vs],[ae[0]-As,Dn[1],ae[1]-Vs],[ae[0]+As,Dn[1],ae[1]+Vs],[Yt[0]+As,On[1],Yt[1]+Vs])}},af=(w,k,$=Math.ceil(Math.hypot(k[0]-w[0],k[1]-w[1])/1.25))=>[...Array($+1)].map((_t,Wt)=>[w[0]+(k[0]-w[0])*Wt/$,w[1]+(k[1]-w[1])*Wt/$]);of(Rt,af([0,z],[0,O]),w=>bm.left(w[1]),1),of(he,af([D,z],[D,O]),w=>bm.right(w[1]),-1),of(Rt,af([0,O],[D,O]),()=>Oe,1);for(let[w,k]of Er){let $=0;for(let Xe of k)$+=Xe.attributes.position.count;let _t=new Float32Array($*3),Wt=new Float32Array($*3),Yt=new Float32Array($*2),ae=0;for(let Xe of k)_t.set(Xe.attributes.position.array,ae*3),Wt.set(Xe.attributes.normal.array,ae*3),Xe.attributes.uv&&Yt.set(Xe.attributes.uv.array,ae*2),ae+=Xe.attributes.position.count;let we=new Rn;we.setAttribute("position",new Yn(_t,3)),we.setAttribute("normal",new Yn(Wt,3)),we.setAttribute("uv",new Yn(Yt,2)),we.computeBoundingSphere();let Ze=new Je(we,w);Ze.castShadow=!w.transparent&&w!==Fi&&w!==ji,Ze.receiveShadow=!w.transparent,q.add(Ze)}{let w=new An,k=K({color:"#c3302a",emissive:"#8f160f",emissiveIntensity:.55,roughness:.35}),$=new Je(new Xi(1.5,24,16),k),_t=new Je(new lo(1.32,3.2,24),k),Wt=new Je(new Xi(.62,16,12),K({color:"#fff4dc",emissive:"#ffe3a8",emissiveIntensity:.6}));_t.rotation.x=Math.PI,_t.position.y=1.6,$.position.y=3.9,Wt.position.set(0,3.9,1.2),w.add(_t,$,Wt);let Yt=Y(25,11);w.position.set(Yt[0],X+15.5,Yt[1]),w.userData={base:X+15.5,head:5.4},oe.add(w),po=w}Ls.set(f.n,X+15.5+5.4),f.modelNote="\u4E09\u7EF4\u6A21\u578B\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u548C\u822A\u62CD\u56FE\u5EFA\u9020\uFF1A\u4E00\u5C42\u767D\u8272\u8F6C\u89D2\u623F\u3001\u4E94\u95F4\u5E26\u77F3\u5899\u5C0F\u9662\u7684\u5BA2\u623F\u3001\u706F\u5149\u76F4\u68AF\u4E0E\u73BB\u7483\u95E8\u5927\u5802\uFF1B\u4E1C\u5934\u8336\u5BA4\u4E34\u8DEF\u4E00\u9762\u4E3A\u77F3\u6750\u52D2\u811A\u3001\u6728\u9970\u9762\u548C\u6728\u6846\u5927\u7A97\uFF0C\u5165\u6237\u77F3\u9636\u6CBF\u8336\u5BA4\u5411\u897F\u4E0A\u5230\u524D\u9662\uFF0C\u5916\u4FA7\u662F\u5927\u5757\u82B1\u5C97\u5CA9\u6321\u5899\u548C\u5C0F\u77F3\u50E7\u50CF\uFF1B\u8336\u5BA4\u4E1C\u5C71\u5899\u767D\u5899\u6DF1\u84DD\u52D2\u811A\uFF0C\u6302\u201C\u5C45\u4E4B\u6797\u201D\u7AD6\u533E\uFF0C\u9762\u671D\u505C\u8F66\u573A\uFF1B\u505C\u8F66\u573A\u671D\u5357\uFF0C\u4E00\u6392\u8F66\u4F4D\u5782\u76F4\u4E8E\u5317\u4FA7\u4E24\u7EA7\u6BDB\u77F3\u6321\u5899\uFF0C\u8F66\u5934\u671D\u5357\uFF0C\u5145\u7535\u6869\u6302\u5728\u6321\u5899\u4E0A\u3001\u6B63\u4E0A\u65B9\u662F\u53D1\u5149\u62DB\u724C\u201C\u5C45\u4E4B\u6797\u201D\u548C\u201C173 5664 8281\u3000\u9690\u4E8E\u5C71\u6797 \u5F52\u4E8E\u81EA\u7136\u201D\uFF1B\u6321\u5899\u4E0A\u65B9\u662F\u6709\u684C\u6905\u7684\u5E73\u53F0\uFF0C\u7531\u4E8C\u5C42\u6728\u5E73\u53F0\u7ECF\u5F27\u5F62\u706F\u5149\u697C\u68AF\u4E0A\u53BB\uFF0C\u518D\u6CBF\u77F3\u5899\u76F4\u68AF\u4E0A\u5230\u4E09\u5C42\uFF0C\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u957F\u5728\u4E09\u5C42\uFF1B\u4E8C\u5C42\u7EA2\u9676\u74E6\u5761\u9876\u5BA2\u623F\u548C\u5E73\u9876\u767D\u8272\u697C\uFF0C\u524D\u6709\u7F57\u6C49\u677E\u3001\u767D\u8272\u82B1\u6C60\u3001\u783E\u77F3\u6C40\u6B65\u4E0E\u6728\u5E73\u53F0\uFF1B\u4E09\u5C42\u5C4B\u9876\u9732\u53F0\u6709\u74E6\u5C4B\u9762\u4E0A\u7684\u6728\u8D28\u9636\u68AF\u5EA7\u3001\u6C34\u666F\u6C60\u548C\u6728\u683C\u6805\u6321\u5899\u58C1\u706F\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002"}}{let l=e.buildings.find(f=>f.osmId===541482372);if(l){let f=pi(...l.rectCenter,"\u767E\u5C81\u5BAB");f.position.y=l.base,f.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let y=l.width,b=l.depth,S=new kt,R=[[-y/2-1,-b/2-1],[y/2+1,-b/2-1],[y/2+1,b/2+1],[-y/2-1,b/2+1]],D=[[-y*.14,-b*.2],[y*.14,-b*.2],[y*.14,b*.2],[-y*.14,b*.2]],O=R.map((W,tt)=>[(W[0]+D[tt][0])*.5,(W[1]+D[tt][1])*.5]),z=(W,tt)=>[W[0],tt,W[1]],I=l.wallHeight+.4,Y=I+3.1;for(let W=0;W<4;W++){let tt=(W+1)%4;S.quad(z(R[W],I),z(R[tt],I),z(O[tt],Y),z(O[W],Y)),S.quad(z(O[W],Y),z(O[tt],Y),z(D[tt],I),z(D[W],I)),fe(f,[z(O[W],Y+.08),z(O[tt],Y+.08)],"#4e564c")}S.mesh(St("#7b8da2",{map:Ht,side:pn}),f);let X=new kt;for(let W=0;W<4;W++){let tt=(W+1)%4;X.quad(z(D[W],I-4),z(D[tt],I-4),z(D[tt],I),z(D[W],I),"#c7c4b4")}X.mesh(St("#ffffff",{vertexColors:!0,side:pn}),f),re(f,0,I-4,0,y*.28,.15,b*.4,F);for(let W of[-1,1])for(let tt=1;tt<5;tt++)re(f,0,tt*3,W*(b/2+.24),y,.2,.6,F)}}function A1(l,{double:f=!1,roofCol:y="#f0b52e",wallCol:b="#f2b33a"}={}){let S=pi(...l.rectCenter,l.name||l.precinct||l.templeGuess||"\u5BFA\u9662");S.userData.buildingId=l.id,S.position.y=l.base,S.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let R=Math.cos(S.rotation.y),D=Math.sin(S.rotation.y),O=(Dt,he)=>[l.rectCenter[0]+Dt*R+he*D,l.rectCenter[1]-Dt*D+he*R],z=l.width/2,I=l.depth/2,Y=Math.max(l.wallHeight,f?11:7.5),X=new kt,W=new kt,tt=new kt,q=new kt,rt=0;for(let[Dt,he]of[[-z,-I],[z,-I],[z,I],[-z,I],[0,I],[0,-I]])rt=Math.min(rt,d(...O(Dt*1.1,he*1.1))-l.base);let dt=.9;_n(X,-z-.6,z+.6,rt-.5,dt,-I-.6,I+.6,"#d8d0bc"),_n(X,-z-.75,z+.75,dt-.12,dt+.05,-I-.75,I+.75,"#c4bba5");for(let Dt=0;Dt<4;Dt++)_n(X,-3.2,3.2,rt-.5,dt-Dt*.22,I+.6+Dt*.38,I+.98+Dt*.38,"#d2cab5");let It=1.9,lt=z-It,Nt=I-It,Xt=f?Y*.56:Y*.86;_n(W,-lt,lt,dt,Xt,-Nt,Nt,b);let bt="#b8332a",B=(Dt,he,Rt,qt)=>_n(W,Dt-.28,Dt+.28,Rt,qt,he-.28,he+.28,bt),at=Math.max(2,Math.round(2*z/3.4)),yt=Math.max(2,Math.round(2*I/3.4));for(let Dt=0;Dt<=at;Dt++){let he=-z+.5+Dt*(2*z-1)/at;B(he,-I+.5,dt,Xt),B(he,I-.5,dt,Xt)}for(let Dt=1;Dt<yt;Dt++){let he=-I+.5+Dt*(2*I-1)/yt;B(-z+.5,he,dt,Xt),B(z-.5,he,dt,Xt)}let st=(Dt,he,Rt,qt,_e)=>{_n(q,Dt,he,_e-.75,_e,Rt,qt,"#2f6f6c"),_n(q,Dt-.01,he+.01,_e-.85,_e-.75,Rt-.01,qt+.01,"#e2b64a")};st(-z+.2,z-.2,-I+.2,-I+.75,Xt),st(-z+.2,z-.2,I-.75,I-.2,Xt),st(-z+.2,-z+.75,-I+.2,I-.2,Xt),st(z-.75,z-.2,-I+.2,I-.2,Xt);let xt=Math.max(3,Math.min(7,Math.round(2*lt/3.4)|1)),ft=2*lt/xt;for(let Dt=0;Dt<xt;Dt++){let he=-lt+Dt*ft+.25,Rt=-lt+(Dt+1)*ft-.25;_n(q,he,Rt,dt+.1,Math.min(Xt-1,dt+4.2),Nt,Nt+.08,"#8e2a20");for(let qt=1;qt<4;qt++){let _e=dt+.1+qt*(Math.min(Xt-1,dt+4.2)-dt-.1)/4;_n(q,he,Rt,_e-.04,_e+.04,Nt+.08,Nt+.12,"#d9ad4c")}_n(q,(he+Rt)/2-.04,(he+Rt)/2+.04,dt+.1,Math.min(Xt-1,dt+4.2),Nt+.08,Nt+.12,"#d9ad4c")}function ot(Dt,he,Rt,qt,_e,ve=1.5){let Z=Rt+qt*.48,Et=Rt+qt,wt=Math.max(1,Dt-he*.62),Ft=he*.5,et=10,Vt=se=>ve*Math.pow(se,3),me=(se,Ne)=>[se,Rt+Vt(Math.max(Math.abs(se)/Dt,Math.abs(Ne)/he)),Ne];for(let se of[-1,1])for(let Ne=0;Ne<et;Ne++){let Ke=-1+2*Ne/et,en=-1+2*(Ne+1)/et;tt.quad(me(Ke*Dt,se*he),me(en*Dt,se*he),[en*wt,Z,se*Ft],[Ke*wt,Z,se*Ft],_e)}for(let se of[-1,1])for(let Ne=0;Ne<et;Ne++){let Ke=-1+2*Ne/et,en=-1+2*(Ne+1)/et;tt.quad(me(se*Dt,Ke*he),me(se*Dt,en*he),[se*wt,Z,en*Ft],[se*wt,Z,Ke*Ft],_e)}for(let se of[-1,1])tt.quad([-wt,Z,se*Ft],[wt,Z,se*Ft],[wt+.15,Et,0],[-wt-.15,Et,0],_e);for(let se of[-1,1])W.tri([se*wt,Z,-Ft],[se*wt,Z,Ft],[se*wt,Et,0],bt);_n(q,-wt-.4,wt+.4,Et-.15,Et+.55,-.32,.32,qs(_e,-.18));for(let se of[-1,1])_n(q,se*(wt+.1)-.35,se*(wt+.1)+.35,Et,Et+1.7,-.3,.3,"#c9952e"),_n(q,se*(wt+.1)-(se>0?.9:-.5),se*(wt+.1)+(se>0?-.5:.9),Et+1.2,Et+1.7,-.26,.26,"#c9952e");for(let[se,Ne]of[[-1,-1],[1,-1],[1,1],[-1,1]])_n(q,se*Dt-.18,se*Dt+.18,Rt+ve-.05,Rt+ve+.45,Ne*he-.18,Ne*he+.18,qs(_e,-.22))}let At=y,Ce=Math.max(l.roofRise||0,I*.55,3.5);if(f){let Dt=lt-.2,he=Nt-.2;_n(W,-Dt,Dt,Xt,Y,-he,he,b);for(let Ft=0;Ft<=at;Ft++){let et=-Dt+Ft*2*Dt/at;_n(W,et-.22,et+.22,Xt+1.4,Y,he,he+.06,bt),_n(W,et-.22,et+.22,Xt+1.4,Y,-he-.06,-he,bt)}let Rt=z+1.3,qt=I+1.3,_e=Xt+.2,ve=_e+1.9,Z=10,Et=Ft=>1.1*Math.pow(Ft,3),wt=(Ft,et)=>[Ft,_e+Et(Math.max(Math.abs(Ft)/Rt,Math.abs(et)/qt)),et];for(let Ft of[-1,1])for(let et=0;et<Z;et++){let Vt=-1+2*et/Z,me=-1+2*(et+1)/Z;tt.quad(wt(Vt*Rt,Ft*qt),wt(me*Rt,Ft*qt),[me*Dt,ve,Ft*he],[Vt*Dt,ve,Ft*he],At)}for(let Ft of[-1,1])for(let et=0;et<Z;et++){let Vt=-1+2*et/Z,me=-1+2*(et+1)/Z;tt.quad(wt(Ft*Rt,Vt*qt),wt(Ft*Rt,me*qt),[Ft*Dt,ve,me*he],[Ft*Dt,ve,Vt*he],At)}st(-Dt,Dt,he,he+.1,Y),st(-Dt,Dt,-he-.1,-he,Y),ot(Dt+1.6,he+1.6,Y,Ce,At,1.6)}else ot(z+1.4,I+1.4,Xt+.15,Ce,At,1.5);X.mesh(St("#ffffff",{vertexColors:!0}),S),W.mesh(St("#ffffff",{vertexColors:!0,map:Lt,side:pn}),S),tt.mesh(St("#ffffff",{vertexColors:!0,map:Ht,side:pn}),S),q.mesh(St("#ffffff",{vertexColors:!0,side:pn}),S)}for(let l of Wn){let f=e.buildings.find(y=>y.osmId===l);if(f){let y=f.ring,b=f.base-.4,S=3.9,R=f.base+S,D=new kt,O=new kt,z=0;y.forEach((xt,ft)=>{let ot=y[(ft+1)%y.length];z+=xt[0]*ot[1]-ot[0]*xt[1]});for(let xt=0;xt<y.length;xt++){let ft=y[xt],ot=y[(xt+1)%y.length],At=Math.hypot(ot[0]-ft[0],ot[1]-ft[1]);D.quad([ft[0],b,ft[1]],[ot[0],b,ot[1]],[ot[0],R,ot[1]],[ft[0],R,ft[1]],"#f6f7f5",[[0,b/.6],[At/.6,b/.6],[At/.6,R/.6],[0,R/.6]]);let Ce=(z>0?1:-1)*(ot[1]-ft[1])/At*.03,Dt=(z>0?-1:1)*(ot[0]-ft[0])/At*.03;D.quad([ft[0]+Ce,b,ft[1]+Dt],[ot[0]+Ce,b,ot[1]+Dt],[ot[0]+Ce,f.base+1.1,ot[1]+Dt],[ft[0]+Ce,f.base+1.1,ft[1]+Dt],"#9aa2a6",[[0,0],[At/.6,0],[At/.6,1.5/.6],[0,1.5/.6]]);let he=Ce*12,Rt=Dt*12;O.quad([ft[0]+he,R,ft[1]+Rt],[ot[0]+he,R,ot[1]+Rt],[ot[0]+he,R+.45,ot[1]+Rt],[ft[0]+he,R+.45,ft[1]+Rt],"#6f7a80")}let I=new kt;for(let xt of er.triangulateShape(y.map(ft=>new xe(ft[0],ft[1])),[]))I.tri(...xt.map(ft=>[y[ft][0],R+.3,y[ft][1]]),"#b9bec0");let Y=y[f.front],X=y[(f.front+1)%y.length],W=Math.hypot(X[0]-Y[0],X[1]-Y[1]),tt=(X[0]-Y[0])/W,q=(X[1]-Y[1])/W,rt=(z>0?1:-1)*q,dt=(z>0?-1:1)*tt,It=document.createElement("canvas");It.width=1024,It.height=256;let lt=It.getContext("2d");lt.fillStyle="#1f5fae",lt.fillRect(0,0,1024,128),lt.fillStyle="#fff",lt.font='bold 84px "PingFang SC","Noto Sans SC",sans-serif',lt.textAlign="center",lt.textBaseline="middle",lt.fillText("\u516C\u5171\u5395\u6240  WC",512,68);let Nt=(xt,ft,ot)=>{lt.fillStyle=ft,lt.fillRect(xt,128,128,128),lt.fillStyle="#fff",lt.beginPath(),lt.arc(xt+64,158,14,0,7),lt.fill(),ot?(lt.beginPath(),lt.moveTo(xt+64,174),lt.lineTo(xt+92,224),lt.lineTo(xt+36,224),lt.fill(),lt.fillRect(xt+52,224,8,22),lt.fillRect(xt+68,224,8,22)):(lt.fillRect(xt+48,174,32,46),lt.fillRect(xt+50,220,11,28),lt.fillRect(xt+67,220,11,28))};Nt(0,"#1f5fae",!1),Nt(128,"#d0342c",!0),lt.font='bold 92px "PingFang SC",sans-serif',lt.fillStyle="#1f5fae",lt.fillText("\u7537",320,194),lt.fillStyle="#d0342c",lt.fillText("\u5973",448,194);let Xt=new ns(It);Xt.colorSpace=Fn,Xt.anisotropy=8;let bt=new kt,B=(xt,ft,ot,At,Ce,Dt,he,Rt)=>{let qt=Y[0]+tt*ft+rt*Dt,_e=Y[1]+q*ft+dt*Dt;xt.quad([qt-tt*At/2,ot,_e-q*At/2],[qt+tt*At/2,ot,_e+q*At/2],[qt+tt*At/2,ot+Ce,_e+q*At/2],[qt-tt*At/2,ot+Ce,_e-q*At/2],he,Rt)},at=Math.min(W*.7,7.5);B(bt,W/2,f.base+2.75,at,at/8,.08,"#ffffff",[[0,.5],[1,.5],[1,1],[0,1]]);for(let[xt,ft]of[[0,.27],[1,.73]]){let ot=W*ft;B(O,ot,f.base,1.5,2.35,.06,"#2f3a40"),B(O,ot,f.base,1.7,.12,.07,"#e9ece9"),B(O,ot-.85,f.base,.12,2.47,.07,"#e9ece9"),B(O,ot+.85,f.base,.12,2.47,.07,"#e9ece9"),B(bt,ot+(xt?-1.35:1.35),f.base+1.45,.62,.62,.09,"#ffffff",[[xt*.125,0],[xt*.125+.125,0],[xt*.125+.125,.5],[xt*.125,.5]])}B(bt,W*.27,f.base+2.42,.5,.25,.09,"#ffffff",[[.25,.08],[.375,.08],[.375,.42],[.25,.42]]),B(bt,W*.73,f.base+2.42,.5,.25,.09,"#ffffff",[[.375,.08],[.5,.08],[.5,.42],[.375,.42]]);let yt=(()=>{let xt=document.createElement("canvas");xt.width=xt.height=64;let ft=xt.getContext("2d");ft.fillStyle="#fff",ft.fillRect(0,0,64,64),ft.fillStyle="#c9cfd2",ft.fillRect(0,0,64,3),ft.fillRect(0,0,3,64);let ot=new ns(xt);return ot.wrapS=ot.wrapT=oo,ot.colorSpace=Fn,ot})(),st=new An;st.userData.placeId=gl(Object.keys(or).find(xt=>or[xt]===l)),jt.add(st),an.push(st),D.mesh(St("#ffffff",{vertexColors:!0,map:yt,side:pn}),st),O.mesh(St("#ffffff",{vertexColors:!0,side:pn}),st),I.mesh(St("#ffffff",{vertexColors:!0,side:pn}),st),bt.mesh(new us({map:Xt,toneMapped:!1,side:pn,polygonOffset:!0,polygonOffsetFactor:-2}),st)}}{let y=ai(-1372,-25),b=new An;b.position.set(-1372,y,-25),b.rotation.y=Math.atan2(10,-37),b.userData.placeId=gl("\u864E\u5F62\u5C71\u8F66\u7AD9"),jt.add(b),an.push(b);let S=3,R=2.2,D=3.3,O=St("#f6f4ee"),z=St("#2a62c9"),I=St("#33424a");re(b,0,-.6,0,S*2+.6,.6,R*2+.6,St("#c9c3b3")),re(b,0,0,0,S*2,D,R*2,O),re(b,0,D,0,S*2+.8,.35,R*2+.8,St("#d8dcdc")),re(b,0,D-.9,R+.03,S*2+.1,.75,.12,z),re(b,-.9,.95,R+.02,1.6,1.15,.08,St("#7fa4b5")),re(b,-.9,.9,R+.2,1.9,.08,.4,I),re(b,1.25,0,R+.02,1,2.2,.08,I);let Y=document.createElement("canvas");Y.width=512,Y.height=96;let X=Y.getContext("2d");X.fillStyle="#2a62c9",X.fillRect(0,0,512,96),X.fillStyle="#fff",X.font='bold 64px "PingFang SC","Noto Sans SC",sans-serif',X.textAlign="center",X.textBaseline="middle",X.fillText("\u552E \u7968 \u5904",256,52);let W=new ns(Y);W.colorSpace=Fn;let tt=new Je(new es(S*2-.4,.62),new us({map:W,toneMapped:!1}));tt.position.set(0,D-.52,R+.1),b.add(tt)}for(let l of yn){let f=l.area>=600,y=l.osmId===609990009?"#D9A93A":l.roofColor;A1(l,{double:f,roofCol:gt[y]||y,wallCol:Ut[l.wallColor]||l.wallColor||"#f2b33a"})}{let l=e.buildings.find(f=>f.name==="\u4E07\u4F5B\u5854");if(l){let f=pi(...l.center,"\u4E07\u4F5B\u5854");f.position.y=l.base;for(let y=0;y<7;y++){let b=6.2-y*.51;ke(f,0,y*4.3,0,b,3.5,pt);let S=new lo(b+1.4,1.4,8),R=new Je(S,pt);R.position.y=y*4.3+4,f.add(R)}ke(f,0,30,0,.36,3,pt)}}function R1(l,f=2){let y=l;for(let b=0;b<f&&y.length>2;b++){let S=[y[0]];for(let R=1;R<y.length;R++){let D=y[R-1],O=y[R];S.push([D[0]*.75+O[0]*.25,D[1]*.75+O[1]*.25],[D[0]*.25+O[0]*.75,D[1]*.25+O[1]*.75])}S.push(y.at(-1)),y=S}return y}function C1(l,f){let y=0,b=[];for(let z=1;z<l.length;z++){let I=Math.hypot(l[z][0]-l[z-1][0],l[z][1]-l[z-1][1]);b.push(I),y+=I}let S=Math.max(1,Math.round(y/f)),R=[l[0]],D=0,O=0;for(let z=1;z<S;z++){let I=y*z/S;for(;D<b.length-1&&O+b[D]<I;)O+=b[D],D++;let Y=b[D]?(I-O)/b[D]:0,X=l[D],W=l[D+1];R.push([X[0]+(W[0]-X[0])*Y,X[1]+(W[1]-X[1])*Y])}return R.push(l.at(-1)),R}let Gl=new Map,Wl=8,P1=(l,f)=>Math.floor(l/Wl)+","+Math.floor(f/Wl);function mo(l,f,y,b=-1,S=!1){let R=null,D=y,O=Math.floor(l/Wl),z=Math.floor(f/Wl);for(let I=-1;I<=1;I++)for(let Y=-1;Y<=1;Y++)for(let X of Gl.get(O+I+","+(z+Y))||[]){if(X[7]===b)continue;let W=X[2]-X[0],tt=X[3]-X[1],q=W*W+tt*tt||1,rt=ri(((l-X[0])*W+(f-X[1])*tt)/q,0,1),dt=X[0]+W*rt,It=X[1]+tt*rt,lt=Math.hypot(l-dt,f-It);lt<D&&(S||lt<X[6])&&(D=lt,R=[dt,It,X[4]+(X[5]-X[4])*rt,X[6],X[7]])}return R}let fu=0,sp=[],rp=[],L1=(l,f)=>[(l+n/2)/n,1-(f+s/2)/s];function op(l,f,y,b,S=null,{lift:R=.15,step:D=3,smooth:O=!0,level:z=!0,shoulder:I=2,bridge:Y=!1}={}){let X=C1(O?R1(l):l,D).filter((B,at,yt)=>!at||Math.hypot(B[0]-yt[at-1][0],B[1]-yt[at-1][1])>.05);if(X.length<2)return X;let W=f/2,tt=S?Math.min(.6,f*.2):0,q=X.length,rt=X.map(B=>ai(B[0],B[1]));if(Y){let B=ft=>mo(X[ft][0],X[ft][1],8)?.[2]??rt[ft],at=B(0),yt=B(q-1),st=0,xt=[0];for(let ft=1;ft<q;ft++)xt.push(st+=Math.hypot(X[ft][0]-X[ft-1][0],X[ft][1]-X[ft-1][1]));rt=xt.map(ft=>at+(yt-at)*ft/(st||1))}else if(z){let B=Math.max(1,Math.round(8/D));rt=rt.map((st,xt)=>{let ft=0,ot=0;for(let At=Math.max(0,xt-B);At<=Math.min(q-1,xt+B);At++)ft+=rt[At],ot++;return ft/ot});let at=[0];for(let st=1;st<q;st++)at.push(at[st-1]+Math.hypot(X[st][0]-X[st-1][0],X[st][1]-X[st-1][1]));let yt=X.map((st,xt)=>{let ft=xt===0||xt===q-1,ot=ft?mo(st[0],st[1],W+3,-1,!0):mo(st[0],st[1],W+2);return ot&&(ft||ot[3]>=W+.2)?ot[2]:null});for(let st of rp){let xt=-1,ft=W+1.5;for(let ot=0;ot<q;ot++){let At=Math.hypot(X[ot][0]-st[0],X[ot][1]-st[1]);At<ft&&(ft=At,xt=ot)}xt>=0&&yt[xt]==null&&(yt[xt]=st[2])}rt=rt.map((st,xt)=>{if(yt[xt]!=null)return yt[xt];let ft=null,ot=15;for(let Dt=0;Dt<q;Dt++)yt[Dt]!=null&&Math.abs(at[Dt]-at[xt])<ot&&(ot=Math.abs(at[Dt]-at[xt]),ft=yt[Dt]);if(ft==null)return st;let At=ot/15,Ce=At*At*(3-2*At);return ft+(st-ft)*Ce})}let dt=X.map((B,at)=>{let yt=X[Math.max(0,at-1)],st=X[Math.min(q-1,at+1)],xt=Math.hypot(st[0]-yt[0],st[1]-yt[1])||1;return[(st[0]-yt[0])/xt,(st[1]-yt[1])/xt]}),It=new Map,lt=B=>{if(!It.has(B)){let at,yt;It.set(B,X.map((st,xt)=>{let ft=st[0]-dt[xt][1]*B,ot=st[1]+dt[xt][0]*B;return xt&&(ft-at)*dt[xt][0]+(ot-yt)*dt[xt][1]<=0&&(ft=at,ot=yt),at=ft,yt=ot,[ft,ot]}))}return It.get(B)},Nt=(B,at,yt)=>{let[st,xt]=lt(at)[B];return[st,z?yt:ai(st,xt)+yt-rt[B],xt]},Xt=B=>rt[B]+R,bt=B=>rt[B]+R-.04;for(let B=1;B<q;B++)tt&&(y.edge.quad(Nt(B-1,-W,bt(B-1)),Nt(B,-W,bt(B)),Nt(B,-W+tt,bt(B)),Nt(B-1,-W+tt,bt(B-1)),S),y.edge.quad(Nt(B-1,W-tt,bt(B-1)),Nt(B,W-tt,bt(B)),Nt(B,W,bt(B)),Nt(B-1,W,bt(B-1)),S)),y.fill.quad(Nt(B-1,-W+tt,Xt(B-1)),Nt(B,-W+tt,Xt(B)),Nt(B,W-tt,Xt(B)),Nt(B-1,W-tt,Xt(B-1)),b);for(let[B,at]of[[0,-1],[q-1,1]]){let yt=X[B],st=Math.atan2(dt[B][1],dt[B][0]),xt=(ft,ot,At)=>[yt[0]+Math.cos(ft)*ot*at,At,yt[1]+Math.sin(ft)*ot*at];for(let ft=0;ft<8;ft++){let ot=st-Math.PI/2+Math.PI*ft/8,At=st-Math.PI/2+Math.PI*(ft+1)/8;y.fill.tri([yt[0],Xt(B),yt[1]],xt(ot,W-tt,Xt(B)),xt(At,W-tt,Xt(B)),b),tt&&y.edge.quad(xt(ot,W-tt,bt(B)),xt(At,W-tt,bt(B)),xt(At,W,bt(B)),xt(ot,W,bt(B)),S)}}if(Y)for(let B of[-1,1])for(let at=1;at<q;at++)y.edge.quad(Nt(at-1,B*W,bt(at-1)),Nt(at,B*W,bt(at)),Nt(at,B*W,bt(at)-1),Nt(at-1,B*W,bt(at-1)-1),"#cfc8b6");if(z&&y.skirt&&!Y){sp.push({s:X,h:rt,dir:dt,w:W,shoulder:I,lift:R,id:fu,L:y,off:lt}),rp.push([X[0][0],X[0][1],rt[0]],[X[q-1][0],X[q-1][1],rt[q-1]]),dn.lineCap=dn.lineJoin="round",dn.strokeStyle="#fff",dn.lineWidth=(f+I*1.1)/n*sn,dn.beginPath(),X.forEach((B,at)=>{let yt=(B[0]+n/2)/n*sn,st=(B[1]+s/2)/s*sn;at?dn.lineTo(yt,st):dn.moveTo(yt,st)}),dn.stroke();for(let B=1;B<q;B++){let at=[X[B-1][0],X[B-1][1],X[B][0],X[B][1],rt[B-1],rt[B],W,fu],yt=new Set;for(let st of[0,.25,.5,.75,1])yt.add(P1(X[B-1][0]+(X[B][0]-X[B-1][0])*st,X[B-1][1]+(X[B][1]-X[B-1][1])*st));for(let st of yt)Gl.has(st)||Gl.set(st,[]),Gl.get(st).push(at)}}return fu++,X}let Jo={fill:"#62676b",edge:"#d6d1c4"},ap={primary:{w:6.5,...Jo},tertiary:{w:4.6,...Jo},residential:{w:4,...Jo},unclassified:{w:4,...Jo},service:{w:3.4,...Jo},bus_stop:{w:3,...Jo},footway:{w:2.2,fill:"#d9d4c7",edge:"#9c9483"},path:{w:1.9,fill:"#e2bf84",edge:"#a27a45"},steps:{w:2.4,fill:"#cfc9bb",edge:"#8f8776"},alley:{w:1.2,fill:"#d3cec1",edge:"#8f887a"}},du={primary:6,tertiary:5,residential:4,unclassified:4,service:3,bus_stop:3,footway:2,steps:2,alley:1,path:1},lp=()=>({edge:new kt,fill:new kt,skirt:new kt}),Xl=lp(),ql=lp(),cp=new kt,pu={edge:new kt,fill:new kt,skirt:null},I1=l=>[l.pts[0],l.pts.at(-1)].filter(f=>e.roads.some(y=>y!==l&&y.pts.some((b,S)=>S&&S<y.pts.length-1&&Math.hypot(b[0]-f[0],b[1]-f[1])<6||S&&(()=>{let R=y.pts[S-1],D=b[0]-R[0],O=b[1]-R[1],z=D*D+O*O||1,I=ri(((f[0]-R[0])*D+(f[1]-R[1])*O)/z,.05,.95);return Math.hypot(f[0]-R[0]-D*I,f[1]-R[1]-O*I)<2})()))).length;for(let l of e.roads)l._ends=I1(l);for(let l of[...e.roads].sort((f,y)=>!!f.bridge-!!y.bridge||(du[y.kind]||3)-(du[f.kind]||3)||f._ends-y._ends)){if(l.model==="stair")continue;let f=ap[l.kind]||ap.service,y=["steps","path","footway","alley"].includes(l.kind),b=Math.max(l.width,f.w),S=du[l.kind]||3,R=op(l.pts,b,y?ql:Xl,f.fill,f.edge,{lift:.14+S*.012+(l.drape?.12:0),step:l.drape?1:y?4:5,bridge:!!l.bridge,smooth:!l.bridge,level:!l.drape,shoulder:y?1.4:2.2});if(l.kind==="primary"||l.kind==="tertiary"){let D=R.map(O=>mo(O[0],O[1],1)?.[2]??ai(O[0],O[1]));for(let O=0;O+1<R.length;O+=3){let z=(D[O]+D[O+1])/2+.14+S*.012+.03;cp.quad(...[[R[O],-.11],[R[O+1],-.11],[R[O+1],.11],[R[O],.11]].map(([I,Y])=>{let X=[R[O+1][0]-R[O][0],R[O+1][1]-R[O][1]],W=Math.hypot(...X)||1;return[I[0]-X[1]/W*Y,z,I[1]+X[0]/W*Y]}),"#ffffff")}}if(l.kind==="steps"){let D=0;for(let O=1;O<R.length;O++){let z=R[O-1],I=R[O],Y=Math.hypot(I[0]-z[0],I[1]-z[1]),X=-(I[1]-z[1])/Y,W=(I[0]-z[0])/Y;for(let tt=(.7-D%.7)/Y;tt<1;tt+=.7/Y){let q=z[0]+(I[0]-z[0])*tt,rt=z[1]+(I[1]-z[1])*tt,dt=b*.4,It=(mo(q,rt,1)?.[2]??ai(q,rt))+.2+S*.012;fe(Pt,[[q+X*dt,It,rt+W*dt],[q-X*dt,It,rt-W*dt]],"#9c8a6c")}D+=Y}}if(l.bridge)for(let D of[-1,1]){let O=l.pts.map((z,I)=>{let Y=l.pts[Math.min(I+1,l.pts.length-1)]||z,X=l.pts[Math.max(0,I-1)],W=Y[0]-X[0],tt=Y[1]-X[1],q=Math.hypot(W,tt)||1,rt=z[0]-tt/q*b/2*D,dt=z[1]+W/q*b/2*D;return[rt,(mo(z[0],z[1],b)?.[2]??d(...z))+1.1,dt]});fe(oe,O,"#ceccc0")}}for(let l of sp){let{s:f,h:y,dir:b,w:S,shoulder:R,lift:D,id:O,L:z,off:I}=l,Y=f.length,X=(q,rt,dt)=>{let[It,lt]=I(rt)[q];return[It,dt??ai(It,lt),lt]},W=q=>{let rt=mo(q[0],q[2],12,O);return rt&&(q[1]=Math.min(q[1],rt[2]-.15)),q},tt=(q,rt,dt,It)=>z.skirt.quad(...[q,rt,dt,It].map(W),"#ffffff",[q,rt,dt,It].map(lt=>L1(lt[0],lt[2])));for(let q of[-1,1])for(let rt=1;rt<Y;rt++)tt(X(rt-1,q*S,y[rt-1]+D-.06),X(rt,q*S,y[rt]+D-.06),X(rt,q*(S+R)),X(rt-1,q*(S+R)));for(let[q,rt]of[[0,-1],[Y-1,1]]){let dt=f[q],It=b[q],lt=Math.atan2(It[1],It[0]),Nt=y[q]+D-.06;for(let Xt=0;Xt<8;Xt++){let bt=lt-Math.PI/2+Math.PI*Xt/8,B=lt-Math.PI/2+Math.PI*(Xt+1)/8,at=st=>[dt[0]+Math.cos(st)*S*rt,Nt,dt[1]+Math.sin(st)*S*rt],yt=st=>{let xt=dt[0]+Math.cos(st)*(S+R)*rt,ft=dt[1]+Math.sin(st)*(S+R)*rt;return[xt,ai(xt,ft),ft]};tt(at(bt),at(B),yt(B),yt(bt))}}}Pn.needsUpdate=!0;for(let l of e.water)op(l.pts,l.kind==="river"?5:1.8,pu,"#5fb4dc",l.kind==="river"?"#3f8fbd":null,{lift:.1,step:5,level:!1});let go=l=>new us({vertexColors:!0,side:pn,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:l}),hp=new us({map:Tn,color:"#d9d9d9",side:pn});Xl.skirt.mesh(hp,zt),ql.skirt.mesh(hp,Pt),Xl.edge.mesh(go(-2),zt),ql.edge.mesh(go(-2),Pt),pu.edge.mesh(go(-2),zt),pu.fill.mesh(go(-4),zt),ql.fill.mesh(go(-4),Pt),Xl.fill.mesh(go(-6),zt),cp.mesh(go(-8),zt);for(let l of e.areas.filter(f=>f.kind==="water")){let f=new kt;for(let y of l.triangles)f.tri(...y.map(b=>[b[0],d(...b)+.3,b[1]]),"#6b9290");f.mesh(St("#ffffff",{vertexColors:!0,roughness:.25,side:pn}),zt)}Ct("#load-text").textContent="\u94FA\u8BBE\u5C71\u6797\u3001\u7F06\u8F66\u4E0E\u5730\u70B9\u6807\u8BB0",await w1();let D1=e.places.filter(l=>["\u4E0A\u95F5\u56ED","\u4E2D\u95F5\u56ED","\u4E0B\u95F5\u56ED","\u95F5\u56ED"].includes(l.n)).map(l=>[l.x,l.z]);function U1(l,f,y,b){if(y<420||y>1e3||b>1.1)return 0;let S=1e9;for(let[R,D]of D1)S=Math.min(S,Math.hypot(l-R,f-D));return S<900?.55:y<760&&S<2600?.12:0}let mu=[],Yl=[],lr=Di(892),up=rr?3600:16e3;for(let l=0;l<up*8&&Yl.length<up;l++){let f=(lr()-.5)*n*.998,y=(lr()-.5)*s*.998,b=d(f,y),S=x(b);if(Fe(f,y)||S<100||S>1310)continue;let R=Math.hypot(d(f+10,y)-d(f-10,y),d(f,y+10)-d(f,y-10))/20/h;if(R>1.7&&lr()<.84)continue;let D=mt(f,y,S);if(lr()>.06+.94*D*D)continue;let O=(6.5+lr()*6.7)*(D>.6?1.15:.9),z=U1(f,y,S,R);if(z&&lr()<z){mu.push({x:f,z:y,h:b,s:9+lr()*4,r:lr()});continue}Yl.push({x:f,z:y,h:b,s:O,r:lr(),pine:lr()<.18+(S>800?.25:0)})}let xo=3,fp=(l,f)=>Math.min(xo-1,Math.max(0,Math.floor((l+n/2)/n*xo)))*xo+Math.min(xo-1,Math.max(0,Math.floor((f+s/2)/s*xo)));function Za(){let l=new Nh(1,0);l.deleteAttribute("normal"),l.deleteAttribute("uv");let f=n1(l);return f.setAttribute("normal",f.getAttribute("position").clone()),f}let $l=Le(Fr[fi].hiShapes),N1=St("#686854"),O1=St("#ffffff"),F1=St("#ffffff"),B1=St("#ffffff",{roughness:.85}),gu=rr?1:4,dp=rr?1.35:1,Ja=[],xu=[...Array(xo*xo)].map(()=>({list:[],bamboo:[]}));for(let l of Yl)xu[fp(l.x,l.z)].list.push(l);for(let l of mu)xu[fp(l.x,l.z)].bamboo.push(l);let Ni=new _i,jo=new un,Zl=(l,f,y,b)=>{if(!y)return null;let S=new Nr(l,f,y);return S.receiveShadow=b,be.add(S),S};for(let l of xu){let f=l.list,y=[0],b=[0];for(let W of f)y.push(y.at(-1)+(W.pine?0:1)),b.push(b.at(-1)+(W.pine?1:0));let S=Zl($l.trunk,N1,f.length,!1),R=Zl($l.leaf,O1,y.at(-1),!0),D=Zl($l.pine,F1,b.at(-1)*2,!0),O=Zl($l.bamboo,B1,l.bamboo.length*gu,!0),z=0,I=0,Y=0,X=0;for(let W of f){Ni.position.set(W.x,W.h+W.s*.35,W.z),Ni.rotation.set(0,W.r*6.28,0),Ni.scale.set(1,W.s*.7,1),Ni.updateMatrix(),S.setMatrixAt(z++,Ni.matrix);for(let tt=0;tt<2;tt++)W.pine?(Ni.position.set(W.x,W.h+W.s*(.68+tt*.36),W.z),Ni.scale.set(W.s*(.5-tt*.12),W.s*.91,W.s*(.5-tt*.12)),jo.set(W.r>.5?"#2e7a52":"#3d8c5a"),Ni.updateMatrix(),D.setMatrixAt(Y,Ni.matrix),D.setColorAt(Y++,jo)):tt||(Ni.position.set(W.x,W.h+W.s*.72,W.z),Ni.scale.set(W.s*.74,W.s*.5,W.s*.72),jo.set(W.r<.05?"#f0b23e":W.r>.965?"#e86a3f":["#5aa646","#78bb4e","#3f8f45","#93c95a"][Math.floor(W.r*4)]),Ni.updateMatrix(),R.setMatrixAt(I,Ni.matrix),R.setColorAt(I++,jo))}for(let W of l.bamboo)for(let tt=0;tt<gu;tt++){let q=W.r*6.28+tt*1.9,rt=tt?2.2+(W.r*97+tt*13)%1*1.8:0;Ni.position.set(W.x+Math.cos(q)*rt,W.h+W.s*(.6-.05*tt),W.z+Math.sin(q)*rt),Ni.rotation.set(Math.sin(q)*.22,0,Math.cos(q)*.22),Ni.scale.set((2.1+.4*(tt*7%3))*dp,W.s*.46*(1-.06*tt),(2.1+.4*(tt*5%3))*dp),Ni.updateMatrix(),O.setMatrixAt(X,Ni.matrix),jo.set(["#8cc25a","#99ca62","#7fb852","#a6d16c"][(tt+Math.floor(W.r*4))%4]),O.setColorAt(X++,jo)}for(let W of[S,R,D,O])W&&(W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0),W.computeBoundingSphere());Ja.push({trunk:S,crown:R,cone:D,bam:O,n:f.length,leafPre:y,pinePre:b,nb:l.bamboo.length})}function z1(l){for(let f of Ja){let y=Math.round(l*f.n);f.trunk&&(f.trunk.count=y),f.crown&&(f.crown.count=f.leafPre[y]),f.cone&&(f.cone.count=2*f.pinePre[y]),f.bam&&(f.bam.count=Math.round(l*f.nb)*gu)}}let pp=null;function mp(){let l=Fr[fi],f=pp??(l.forest>0&&!Mr);be.visible=f,Ct("#layer-trees").checked=f,f&&z1(l.forest||1)}function k1(l){let f=Le(l);for(let y of Ja)y.trunk&&(y.trunk.geometry=f.trunk),y.crown&&(y.crown.geometry=f.leaf),y.cone&&(y.cone.geometry=f.pine),y.bam&&(y.bam.geometry=f.bamboo);ze&&(ze.geometry=f.lantern)}function gp(){let l=Fr[fi];M.setCeiling(A(),!0),Q(!1),ct=!0,Ot.traverse(y=>{y.isMesh&&y.material&&!Array.isArray(y.material)&&(y.material=ee(y.material,l.pbr))}),document.documentElement.classList.toggle("lite",!l.blur),k1(l.hiShapes),mp();for(let y of Ja)y.bam&&(y.bam.visible=l.bamboo&&!Mr);xp=Mr?12:l.labelCap;let f=N();g.shadowMap.enabled!==f&&(g.shadowMap.enabled=Te.castShadow=f,Ot.traverse(y=>{if(y.material)for(let b of[].concat(y.material))b.needsUpdate=!0}))}let yu=[];for(let l of e.cables){let f=l.pts[0],y=l.pts.at(-1),b=Math.hypot(y[0]-f[0],y[1]-f[1]),S=[];for(let z=0;z<=90;z++){let I=z/90,Y=f[0]+(y[0]-f[0])*I,X=f[1]+(y[1]-f[1])*I,W=Math.max(d(Y,X)+13,d(...f)*(1-I)+d(...y)*I+23-Math.sin(I*Math.PI)*b*.017);S.push(new V(Y,W,X))}let R=new Bo(S),D=-(y[1]-f[1])/b*2,O=(y[0]-f[0])/b*2;for(let z of[-1,1])fe(oe,S.map(I=>[I.x+D*z,I.y,I.z+O*z]),"#3e514c");for(let z of[.2,.43,.67,.84]){let I=R.getPoint(z),Y=d(I.x,I.z);ke(oe,I.x,Y,I.z,.6,I.y-Y,F),re(oe,I.x,I.y-1,I.z,10,.65,1.2,F)}for(let z=0;z<6;z++){let I=new An;re(I,0,0,0,3.6,2.6,2.4,ge),re(I,0,1,0,3.7,1,2.45,de),re(I,0,2.8,0,.2,3,.2,U),oe.add(I),yu.push({g:I,curve:R,phase:z/6,kind:"cable"})}}for(let l of e.funicular){let f=[];for(let R=1;R<l.pts.length;R++){let D=l.pts[R-1],O=l.pts[R],z=Math.ceil(Math.hypot(O[0]-D[0],O[1]-D[1])/3);for(let I=0;I<z;I++){let Y=I/z,X=D[0]+(O[0]-D[0])*Y,W=D[1]+(O[1]-D[1])*Y;f.push(new V(X,d(X,W)+.8,W))}}let y=l.pts.at(-1);f.push(new V(y[0],d(...y)+.8,y[1]));let b=new Bo(f);for(let R of[-1,1])fe(oe,f.map(D=>[D.x,D.y,D.z+R*.8]),"#dad8c3");let S=new An;re(S,0,0,0,7,2.5,2.4,St("#eee8d8")),re(S,0,.8,0,6.8,1.2,2.45,de),re(S,0,2.3,0,7,.45,2.6,ge),oe.add(S),yu.push({g:S,curve:b,phase:.4,kind:"funicular"})}{let l=[[/厕|洗手亭/,"wc"],[/停车场/,"park"],[/索道|缆车/,"cable"],[/加油站/,"fuel"],[/充电站/,"charge"],[/车站|客运站/,"bus"],[/售票|检票/,"ticket"],[/游客服务/,"info"],[/卫生院|医院/,"hospital"],[/药房|药堂/,"pharmacy"],[/派出所|公安|警/,"police"],[/小学|幼儿园|学校/,"school"],[/邮政|邮局/,"post"],[/银行/,"bank"]],f={wc:["#2f7fd0","WC"],park:["#2a62c9","P"],cable:["#7a52c2","\u7F06"],fuel:["#d9432f","\u6CB9"],charge:["#13a07a","\u7535"],bus:["#1d9a5b","bus"],ticket:["#e08a1e","\u7968"],info:["#2b8fd6","i"],hospital:["#ffffff","+r"],pharmacy:["#ffffff","+g"],police:["#1f4fa3","\u8B66"],school:["#e5a72e","\u5B66"],post:["#1a8a4a","\u90AE"],bank:["#c0392b","\xA5"]},y=Object.keys(f),b=document.createElement("canvas");b.width=b.height=512;let S=b.getContext("2d");y.forEach((q,rt)=>{let[dt,It]=f[q],lt=rt%4*128,Nt=Math.floor(rt/4)*128;S.fillStyle=dt,S.fillRect(lt,Nt,128,128),S.strokeStyle="rgba(0,0,0,.18)",S.lineWidth=6,S.strokeRect(lt+3,Nt+3,122,122),S.fillStyle="#fff",S.textAlign="center",S.textBaseline="middle",It==="+r"||It==="+g"?(S.fillStyle=It==="+r"?"#d8312a":"#1f9a52",S.fillRect(lt+50,Nt+22,28,84),S.fillRect(lt+22,Nt+50,84,28)):It==="bus"?(S.beginPath(),S.roundRect(lt+22,Nt+26,84,66,10),S.fill(),S.fillStyle=dt,S.fillRect(lt+30,Nt+36,68,24),S.fillStyle="#fff",S.beginPath(),S.arc(lt+42,Nt+98,10,0,7),S.arc(lt+86,Nt+98,10,0,7),S.fill()):(S.font=`bold ${It.length>1&&/^[A-Z]/.test(It)?64:It==="i"?92:76}px "PingFang SC","Noto Sans SC",sans-serif`,S.fillText(It,lt+64,Nt+68))});let R=new ns(b);R.colorSpace=Fn,R.anisotropy=8;let D=new kt,O=new kt,z=new kt,I=(q,rt,dt)=>{let It=!1;for(let lt=0,Nt=dt.length-1;lt<dt.length;Nt=lt++){let Xt=dt[lt],bt=dt[Nt];Xt[1]>rt!=bt[1]>rt&&q<(bt[0]-Xt[0])*(rt-Xt[1])/(bt[1]-Xt[1])+Xt[0]&&(It=!It)}return It},Y=(q,rt)=>{let dt=null,It=40;for(let lt of e.roads)if(!["footway","path","steps"].includes(lt.kind))for(let Nt=1;Nt<lt.pts.length;Nt++){let Xt=lt.pts[Nt-1],bt=lt.pts[Nt],B=bt[0]-Xt[0],at=bt[1]-Xt[1],yt=B*B+at*at||1,st=ri(((q-Xt[0])*B+(rt-Xt[1])*at)/yt,0,1),xt=Xt[0]+B*st,ft=Xt[1]+at*st,ot=Math.hypot(q-xt,rt-ft);ot<It&&(It=ot,dt={x:xt,z:ft,ux:B/Math.sqrt(yt),uz:at/Math.sqrt(yt)})}return dt},X=(q,rt,dt,It,lt,Nt,Xt,bt)=>{let B=[[rt,It,Nt],[dt,It,Nt],[dt,It,Xt],[rt,It,Xt],[rt,lt,Nt],[dt,lt,Nt],[dt,lt,Xt],[rt,lt,Xt]];for(let at of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])q.quad(B[at[0]],B[at[1]],B[at[2]],B[at[3]],bt)},W=(q,rt,dt,It,lt,Nt,Xt,bt,B,at)=>{let yt=-lt,st=It,xt=(ot,At,Ce)=>[rt+It*ot+yt*At,Ce,dt+lt*ot+st*At],ft=[xt(-Nt,-Xt,bt),xt(Nt,-Xt,bt),xt(Nt,Xt,bt),xt(-Nt,Xt,bt),xt(-Nt,-Xt,B),xt(Nt,-Xt,B),xt(Nt,Xt,B),xt(-Nt,Xt,B)];for(let ot of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])q.quad(ft[ot[0]],ft[ot[1]],ft[ot[2]],ft[ot[3]],at)};for(let q of e.places){if(q.category!=="service"&&q.category!=="transport")continue;let rt=l.find(([Rt])=>Rt.test(q.n))?.[1];if(!rt||/公司|营业厅/.test(q.n)||or[q.n])continue;let dt=y.indexOf(rt),It=dt%4/4,lt=1-Math.floor(dt/4)/4,Nt=[[It+.004,lt-.246],[It+.246,lt-.246],[It+.246,lt-.004],[It+.004,lt-.004]],Xt=e.buildings.find(Rt=>Math.abs(Rt.rectCenter[0]-q.x)<40&&Math.abs(Rt.rectCenter[1]-q.z)<40&&I(q.x,q.z,Rt.ring)),bt=ai(q.x,q.z),B=Xt?Wn.has(Xt.osmId)?Xt.base+4.2:Xt.base+Xt.wallHeight+(Xt.roofRise||0):bt,at=5.5,yt=B+(Xt?1.5:7),st=at/2;X(O,q.x-.18,q.x+.18,Xt?B-.5:bt,yt,q.z-.18,q.z+.18,"#5b6066");let xt=q.x-st,ft=q.x+st,ot=q.z-st,At=q.z+st,Ce=yt,Dt=yt+at;D.quad([xt,Ce,At],[ft,Ce,At],[ft,Dt,At],[xt,Dt,At],"#ffffff",Nt),D.quad([ft,Ce,ot],[xt,Ce,ot],[xt,Dt,ot],[ft,Dt,ot],"#ffffff",Nt),D.quad([ft,Ce,At],[ft,Ce,ot],[ft,Dt,ot],[ft,Dt,At],"#ffffff",Nt),D.quad([xt,Ce,ot],[xt,Ce,At],[xt,Dt,At],[xt,Dt,ot],"#ffffff",Nt);let he=[[It+.12,lt-.12],[It+.13,lt-.12],[It+.13,lt-.13],[It+.12,lt-.13]];if(D.quad([xt,Dt,At],[ft,Dt,At],[ft,Dt,ot],[xt,Dt,ot],"#ffffff",he),rt==="bus"&&q.n!=="\u4E09\u89D2\u6D32\u8F66\u7AD9"){let Rt=Y(q.x,q.z);if(Rt){let qt=Rt.x,_e=Rt.z,ve=ai(qt,_e)+.45;W(z,qt,_e,Rt.ux,Rt.uz,4.6,1.25,ve,ve+2.9,"#2fae6a"),W(z,qt,_e,Rt.ux,Rt.uz,4.62,1.27,ve+1.55,ve+2.45,"#2b3a40"),W(z,qt,_e,Rt.ux,Rt.uz,4.5,1.2,ve+2.9,ve+3.1,"#f4f1e8");for(let Z of[-2.9,2.9])for(let Et of[-1,1]){let wt=qt+Rt.ux*Z-Rt.uz*1.2*Et,Ft=_e+Rt.uz*Z+Rt.ux*1.2*Et;W(z,wt,Ft,Rt.ux,Rt.uz,.5,.18,ve-.45,ve+.5,"#2a2a2a")}}}if(rt==="fuel"){let Rt=bt+5.2;X(z,q.x-6,q.x+6,Rt,Rt+.8,q.z-4.5,q.z+4.5,"#f4f1e8"),X(z,q.x-6.05,q.x+6.05,Rt+.15,Rt+.55,q.z-4.55,q.z+4.55,"#d9432f");for(let[qt,_e]of[[-5,-3.5],[5,-3.5],[-5,3.5],[5,3.5]])X(z,q.x+qt-.2,q.x+qt+.2,bt,Rt,q.z+_e-.2,q.z+_e+.2,"#e8e4da");for(let qt of[-2.2,2.2])X(z,q.x+qt-.5,q.x+qt+.5,bt,bt+1.9,q.z-.35,q.z+.35,"#d9432f")}}let tt=new An;oe.add(tt),Si.push(D.mesh(new us({map:R,toneMapped:!1}),tt),O.mesh(St("#ffffff",{vertexColors:!0}),tt)),z.p.length&&z.mesh(St("#ffffff",{vertexColors:!0,side:pn}),tt)}for(let[l,f]of ln){let y=new Rn;y.setAttribute("position",new Qe(f.p,3)),y.setAttribute("color",new Qe(f.c,3)),l.add(new Fo(y,new ao({vertexColors:!0})))}if(v){let l=x1(v,St);jt.add(l),an.push(l),Ls.set(_.n,v.floor+7.5)}for(let l of e.siteModels||[])if(l.kind==="basketball-half-court"){let f=y1(l,ai,St);jt.add(f),an.push(f)}{let l=new Map,f=S=>[S.type,S.color?.getHexString(),S.emissive?.getHexString(),S.emissiveIntensity,S.roughness,S.metalness,S.opacity,S.transparent,S.side,S.map?.uuid,S.emissiveMap?.uuid,S.vertexColors,S.flatShading,S.depthWrite,S.depthTest,S.alphaTest,S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits,S.fog,S.toneMapped].join("/"),y=S=>{let R=f(S);return l.has(R)||l.set(R,S),l.get(R)},b=S=>{for(let D of[...S.children])!D.isMesh&&D.children.length&&b(D);let R=new Map;for(let D of S.children){if(!D.isMesh||D.isInstancedMesh||D.isSkinnedMesh||Array.isArray(D.material)||D.children.length||!D.visible||Object.keys(D.geometry.morphAttributes).length)continue;D.material=y(D.material);let O=D.geometry,z=f(D.material)+"|"+Object.keys(O.attributes).sort().join()+"|"+!!O.index+"|"+D.castShadow+D.receiveShadow+"|"+D.renderOrder;R.has(z)||R.set(z,[]),R.get(z).push(D)}for(let D of R.values()){if(D.length<2)continue;let O=ho(D.map(I=>(I.matrixAutoUpdate&&I.updateMatrix(),I.geometry.clone().applyMatrix4(I.matrix))));if(!O)continue;let z=new Je(O,D[0].material);z.castShadow=D[0].castShadow,z.receiveShadow=D[0].receiveShadow,z.renderOrder=D[0].renderOrder;for(let I of D)S.remove(I);S.add(z)}};for(let S of jt.children)S.isGroup&&b(S)}for(let l of an)kn.push(l);let _u=[];if(g.capabilities.isWebGL2||g.extensions.has("OES_element_index_uint")){let l=[di,...jt.children.filter(f=>f.isMesh&&!f.isInstancedMesh&&!f.material.transparent&&!f.children.length&&f.geometry.attributes.position.count>3e3)];for(let f of l){let y=_1(f);y&&_u.push(y)}}zt.traverse(l=>{l.isMesh&&(l.updateMatrix(),l.matrixAutoUpdate=!1)});let Ds=e.places.map(l=>({...l})),vu=new Map(Ds.map(l=>[l.n,l])),H1=new Map(Ds.map(l=>[l.placeId,l])),Mu=l=>l.quality?.startsWith("legacy")||["overture","unverified_listing","derived_area","owner_reported"].includes(l.quality),Oi=null,Jl="all",Ko="",V1=0,jl=0,xp=null,G1={temple:"\u5BFA",hotel:"\u5BBF",transport:"\u884C",nature:"\u5C71",sight:"\u666F",village:"\u6751",service:"\u516C"},W1={temple:["temple"],sight:["sight","nature","village"],service:["service","transport"]},yp=Em(Ds),Sr=Ds.find(l=>l.featured),X1=l=>l.quality==="owner_reported"?Rm:l.featured?"\u4E1A\u4E3B\u63D0\u4F9B\u5B9E\u62CD \xB7 \u4F4D\u7F6E\u6309\u95E8\u724C\u4F30\u8BA1":l.qualityLabel||{converted_listing:"\u643A\u7A0B\u516C\u5F00\u5750\u6807 \xB7 \u5DF2\u6362\u7B97",mapped:"OpenStreetMap \u5730\u56FE\u8BB0\u5F55",multi_source:"\u591A\u4E2A\u5E73\u53F0\u5750\u6807\u76F8\u4E92\u5370\u8BC1",platform_listing:"\u516C\u5F00\u5E73\u53F0\u5750\u6807 \xB7 \u5355\u4E00\u6765\u6E90",unverified_listing:"\u5355\u4E00\u5E73\u53F0\u6536\u5F55 \xB7 \u4F4D\u7F6E\u4E0E\u8425\u4E1A\u72B6\u6001\u5F85\u6838",derived_area:"\u7531\u95E8\u724C\u5730\u5740\u8303\u56F4\u63A8\u7B97",overture:"\u516C\u5F00\u5730\u56FE\u8BB0\u5F55 \xB7 \u5F85\u590D\u6838",legacy_osm:"\u65E7\u7248\u5730\u56FE\u70B9 \xB7 \u5F85\u590D\u6838",user_confirmed:"\u7528\u6237\u5B9E\u5730\u786E\u8BA4"}[l.quality]||"\u65E7\u7248\u4F30\u8BA1\u4F4D\u7F6E \xB7 \u5F85\u6838",Kl=new Map;for(let l of e.buildings){let f=Math.floor(l.center[0]/60)+","+Math.floor(l.center[1]/60);Kl.has(f)||Kl.set(f,[]),Kl.get(f).push(l)}function q1(l,f=20){let y=null,b=f,S=Math.floor(l.x/60),R=Math.floor(l.z/60);for(let D=-1;D<=1;D++)for(let O=-1;O<=1;O++)for(let z of Kl.get(S+D+","+(R+O))||[]){let I=Math.hypot(l.x-z.center[0],l.z-z.center[1]);I<b&&(y=z,b=I)}return y}let _p=new Map(e.buildings.map(l=>[l.id,l])),Y1='<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.2H9.6V20H5a1 1 0 0 1-1-1z"/></svg>',$1={featured:[14.84,9.2,51,44],area:[16.5,11.5,4,15],major:[14.84,8.9,26,38],small:[10.71,6.6,25,29],road:[10.2,6.2,18,20],plain:[12.24,7.5,32,33]};function Z1(l,f){let[y,b,S,R]=$1[["featured","area","major","small","road"].find(O=>l.includes(O))||"plain"],D=S;for(let O of f)D+=O.codePointAt(0)>=11904?y:b;return[Math.ceil(D),R]}function bu(l,f,y,b){let S=le("div","maplabel pin "+f);l.placeId&&(S.dataset.placeId=l.placeId),l.stem=f.includes("featured")?9:f.includes("area")||f.includes("road")?0:7;let R=le("button","");if(R.type="button",R.tabIndex=-1,l.featured){let O=le("span","lb-icon");O.innerHTML=Y1,R.append(O)}R.append(y),b&&(R.onclick=b),S.append(R,le("i"));let D=new Xo(S);return D.center.set(.5,1),l.label=D,l.el=S,[l.labelWidth,l.labelHeight]=Z1(f,y),D}for(let l of Ds){if(!Number.isFinite(l.x)||!Number.isFinite(l.z)||!(l.searchable||l.featured))continue;let f=(l.featured?"featured ":"")+"c-"+l.category+(l.p===1&&!l.featured?" major":"")+(Mu(l)?" estimated":"")+(l.category==="village"?" area":""),y=bu(l,f,l.displayName||l.shortName||l.n,()=>{Iu=l.el.querySelector("button"),kr(l,!1,{recentre:!0})});l.tier=l.featured||l.p===1?2:l.category==="temple"&&l.story?1:0;let b=l.n==="\u767E\u5C81\u5BAB"?e.buildings.find(R=>R.osmId===541482372):or[l.n]?e.buildings.find(R=>R.osmId===or[l.n]):null,S=b||l.buildingId&&_p.get(l.buildingId)||q1(l,l.featured?12:35);l.top=Ls.get(l.n)??(Wn.has(b?.osmId)?b.base+4.4:l.category==="village"?d(l.x,l.z)+40:S?S.base+S.wallHeight+S.roofRise:d(l.x,l.z)+(l.category==="temple"?22:l.featured?9:11)),y.position.set(b?b.center[0]:l.x,l.top+5,b?b.center[1]:l.z),l.nearest=S,l.limit=l.featured||l.p===1?1/0:l.category==="village"?2600:l.category==="temple"?l.story?3600:2600:l.category==="service"?1100:l.category==="transport"?l.p<=2?2400:1400:l.p<=2?3600:1900}let Ql=[];for(let l of Ds)for(let f of l.halls||[]){let y={n:f.n,x:f.x,z:f.z,p:5,parent:l,limit:300,hall:!0};bu(y,"small hall",f.n,()=>kr(l,!1)),y.top=d(f.x,f.z)+9,y.label.position.set(f.x,y.top+4,f.z),Ql.push(y)}{let l=new Map;for(let f of e.roads){if(!f.name||f.pts.length<2)continue;let y=0;for(let b=1;b<f.pts.length;b++)y+=Math.hypot(f.pts[b][0]-f.pts[b-1][0],f.pts[b][1]-f.pts[b-1][1]);(!l.has(f.name)||l.get(f.name).len<y)&&l.set(f.name,{r:f,len:y})}for(let[f,{r:y}]of l){let b=y.pts[Math.floor(y.pts.length/2)],S={n:f,x:b[0],z:b[1],p:4,limit:2200,road:!0};bu(S,"road",f.replace(/\s*\(.*\)$/,""),null),S.top=d(b[0],b[1]),S.label.position.set(b[0],S.top+3,b[1]),Ql.push(S)}}let J1=Ds.concat(Ql).filter(l=>l.label),vp={temple:"temple",sight:"sight",nature:"sight",service:"service",transport:"service",village:"village"},Qo=new Set((vr.get("hiddenKinds")||"").split(",").filter(l=>Object.values(vp).includes(l)));function Mp(l){if(l.featured||l.road||l===Oi||l.trip)return!0;let f=vp[(l.hall?l.parent:l).category];return!f||!Qo.has(f)}function Us(l,f,y=900,b=145,S=57){let R=new V(l,d(l,f)*zt.scale.y,f),D=b*Math.PI/180,O=S*Math.PI/180;return{target:R,pos:R.clone().add(new V(-Math.sin(D)*y*Math.sin(O),y*Math.cos(O),Math.cos(D)*y*Math.sin(O)))}}let li=null,ta=!1,bp=[],Ei=Gg(ue,Se,{reducedMotion:Br}),Sp=Wg(ue,Se,{width:n,depth:s,cellSize:Math.min(n,s)/(r-1),heightAt:(l,f)=>d(l,f)*zt.scale.y,isCut:Nn,automatic:()=>Ei.active||!!li?.previewing}),ea=le("div","my-location");ea.append(le("span","","\u6211\u7684\u4F4D\u7F6E"),le("i"));let zr=new Xo(ea);zr.center.set(.5,1),zr.renderOrder=10,zr.visible=!1,Ot.add(zr);let na=Ct("#locate"),j1=Ct("#location-status"),Su=null,tc=!1,cr=null,Ep="",Eu=new Set,wu={off:"\u5B9A\u4F4D\u5DF2\u5173\u95ED",waiting:"\u6B63\u5728\u83B7\u53D6\u4F4D\u7F6E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u6309\u94AE\u53EF\u5173\u95ED",inside:"\u5B9A\u4F4D\u5DF2\u5F00\u542F",outside:"\u60A8\u5DF2\u8D85\u51FA\u5730\u56FE\u8986\u76D6\u8303\u56F4\uFF0C\u8FD4\u56DE\u8303\u56F4\u540E\u4F1A\u81EA\u52A8\u663E\u793A",inaccurate:"\u5B9A\u4F4D\u7CBE\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u79FB\u81F3\u5F00\u9614\u5904",approximate:"\u4F4D\u7F6E\u7CBE\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u201C\u7CBE\u786E\u4F4D\u7F6E\u201D\u8BBE\u7F6E\u6216\u79FB\u81F3\u5F00\u9614\u5904",stale:"\u6682\u672A\u6536\u5230\u65B0\u4F4D\u7F6E\uFF0C\u6B63\u5728\u7B49\u5F85\u66F4\u65B0",timeout:"\u5B9A\u4F4D\u6682\u65F6\u8D85\u65F6\uFF0C\u6B63\u5728\u5C1D\u8BD5\u66F4\u65B0\uFF1B\u53EF\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1",unavailable:"\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1\uFF1B\u5FAE\u4FE1\u4E2D\u53EF\u5C1D\u8BD5\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00",denied:"\u672A\u83B7\u5F97\u5B9A\u4F4D\u6743\u9650\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u548C\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u5B9A\u4F4D\u540E\u91CD\u8BD5",insecure:"\u5B9A\u4F4D\u9700\u8981 HTTPS\uFF0C\u8BF7\u6253\u5F00\u7EBF\u4E0A\u5B89\u5168\u7F51\u5740",unsupported:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5B9A\u4F4D\uFF0C\u8BF7\u5C1D\u8BD5\u7CFB\u7EDF\u6D4F\u89C8\u5668",paused:"\u5B9A\u4F4D\u5DF2\u6682\u505C\uFF0C\u8FD4\u56DE\u9875\u9762\u540E\u7EE7\u7EED"},Tu=E1({geo:e.geo,terrain:t,onChange:({state:l,point:f,enabled:y,changed:b,fresh:S})=>{Su=f,zr.visible=!!f,tc=!0,ea.classList.toggle("is-stale",!!f&&!S),ea.firstChild.textContent=S?"\u6211\u7684\u4F4D\u7F6E":"\u4E0A\u6B21\u4F4D\u7F6E",na.setAttribute("aria-pressed",String(y)),na.setAttribute("aria-label",y?"\u5173\u95ED\u6211\u7684\u4F4D\u7F6E":"\u663E\u793A\u6211\u7684\u4F4D\u7F6E"),na.setAttribute("aria-busy",String(l==="waiting")),na.dataset.state=l;let R=[l,y,!!f,S].join(":");if(R!==Ep){let D=f?Math.ceil(f.accuracy/10)*10:0;j1.textContent=f?S?`\u6211\u7684\u4F4D\u7F6E \xB7 \u7CBE\u5EA6\u7EA6 ${D} \u7C73\uFF08\u4EC5\u4F9B\u53C2\u8003\uFF09`:`${wu[l]}\uFF1B\u663E\u793A\u4E0A\u6B21\u4F4D\u7F6E\uFF0C\u975E\u5B9E\u65F6\u5B9A\u4F4D`:wu[l],Ep=R}if((!y||["paused","outside","stale"].includes(l))&&(cr=null),b&&!["inside","paused","waiting","off"].includes(l)&&!Eu.has(l)&&(Eu.add(l),uo(wu[l])),f&&S&&cr!==null){let D=performance.now()-cr<2e4&&!li?.previewing&&!Ei.active;cr=null,D&&bs(Us(f.x,f.z,650),1e3)}}});na.onclick=()=>{Tu.enabled?Tu.stop():(Eu.clear(),cr=performance.now(),Tu.start())},Se.addEventListener("gesturestart",()=>{cr=null});function K1(){if(Su){let{x:l,z:f}=Su;zr.position.set(l,d(l,f)*zt.scale.y+8,f),zr.updateMatrixWorld(!0)}}function bs(l,f=1200,y=null,b=0){cr=null,li?.stopPreview(),Ei.move(l,f,y,b),ta&&Ji()}let wp=l=>ri(900+ue.position.distanceTo(l.pos)*.35,1100,2400),Ns=null;function Au(){let l=Ei.destination;Ns??={pos:(l?l.pos:ue.position).clone(),target:(l?l.target:Se.target).clone(),view:Ct("[data-view].active")?.dataset.view}}function Q1(){let l=Ns;Ns=null,l&&(bs(l,Math.round(wp(l)*1.2)),Ri("[data-view]").forEach(f=>f.classList.toggle("active",f.dataset.view===l.view)),ja())}let ec=()=>{let l=Se.target.clone().sub(ue.position);return Math.atan2(l.x,-l.z)*180/Math.PI};function Ru(l=Cn?220:160){return Us(Sr.x,Sr.z,l,15,57)}function Tp(l){return l.model?.kind==="entrance-checkpoint"&&v?Us(l.x,l.z,Cn?150:110,v.viewAzimuth,59):Us(l.x,l.z,l.category==="temple"?400:300,ec(),57)}function Ap(l,f,y,b){let S=l.getBoundingClientRect(),R=f.getBoundingClientRect(),D=S.width/l.offsetWidth||1;l.style.setProperty(y,((R.left-S.left)/D-l.clientLeft).toFixed(2)+"px"),l.style.setProperty(b,(R.width/D).toFixed(2)+"px")}function ja(){let l=Ct(".chip-track"),f=Ct(".chip-track .chip.active");l.classList.toggle("has-active",!!f),f&&Ap(l,f,"--chip-x","--chip-w")}function nc(){Ri("[data-view]").forEach(l=>l.classList.remove("active")),ja()}let Cu=()=>Us(-1390,50,Cn?1550:1370,38,53);function ic(l){let f=Ei.destination?.orbit?Ei.destination:null;return Se.dispatchEvent({type:"gesturestart"}),Sp.pose({...l,base:f})}function tx(l){return{town:Cu,all:()=>Us(-150,200,7800,110,51),top:()=>ic({heading:0,polar:Math.PI/180}),baisui:()=>{let y=e.buildings.find(b=>b.osmId===541482372);return Us(...y.center,260,60,63)},juzhilin:()=>Ru(),tiantai:()=>Us(773,1635,520,130,64)}[l]()}function Pu(l,f=1200){Ns=null;let y=tx(l);bs(y,f),Ri("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===l)),ja()}Ri("[data-view]").forEach(l=>l.onclick=()=>{Pu(l.dataset.view),l.scrollIntoView?.({block:"nearest",inline:"nearest"})}),Se.addEventListener("gesturestart",()=>{let l=!!Ei.destination?.onDone;Ei.cancel(),nc(),l&&!Ct("#card").classList.contains("show")&&(Qa++,rc(),Ns=null),Ji()}),Se.addEventListener("gesturestart",()=>Sp.constrain()),bs(Cu(),0),Ct("#north").onclick=()=>bs(ic({heading:0}),650),Ct("#zoom-in").onclick=()=>bs(ic({scale:.65}),450),Ct("#zoom-out").onclick=()=>bs(ic({scale:1/.65}),450);let ia=null,sc=null;function Ka(){ia&&delete ia.dataset.pressed,ia=null,sc=null}Ct(".stamp-row").addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"||!l.isPrimary||l.button!==0)return;let f=l.target.closest(".tool-button");!f||f.disabled||(Ka(),ia=f,sc=l.pointerId,f.dataset.pressed="true")}),addEventListener("pointermove",l=>{if(!ia||l.pointerId!==sc)return;let f=ia.getBoundingClientRect();(l.clientX<f.left||l.clientX>f.right||l.clientY<f.top||l.clientY>f.bottom)&&Ka()},{passive:!0});for(let l of["pointerup","pointercancel","lostpointercapture"])addEventListener(l,f=>{f.pointerId===sc&&Ka()},!0);addEventListener("blur",Ka),document.addEventListener("visibilitychange",()=>{document.hidden&&Ka()});function Lu(l){let f=le("div","links");for(let y of l.sources||[]){if(!/^https:\/\//.test(y.url))continue;let b=le("a","",y.name);b.href=y.url,b.target="_blank",b.rel="noopener",f.append(b)}return f}function rc(){Oi?.el&&Oi.el.classList.remove("selected"),Oi=null;for(let l of Ri(".place-item.selected"))l.classList.remove("selected")}let Qa=0,Iu=null,Du=0,yo=null,oc=l=>!!l?.isConnected&&!l.disabled&&!l.closest("[inert]")&&l.getClientRects().length>0&&getComputedStyle(l).visibility!=="hidden",tl=()=>{let l=document.activeElement;return!l||l===document.body||!oc(l)};function _o(l){if(!l)return;let f=()=>{oc(l)&&document.activeElement!==l&&l.focus({preventScroll:!0})};f(),document.activeElement!==l&&requestAnimationFrame(f),clearTimeout(_o.t),_o.t=setTimeout(()=>{let y=document.activeElement;(!y||y===document.body||!oc(y)||y.closest("#topbar,.panel-tabs"))&&f()},120)}function ac(...l){for(let f of l)if(oc(f))return f.focus({preventScroll:!0}),!0;return!1}let el=null,lc=null,Uu=null;function Rp(){let l=Ct("#card"),f=document.activeElement;l.classList.contains("show")||l.contains(f)||(el=f&&f!==document.body?f:null,lc=f?.matches?.(".place-item")?f.dataset.name:null)}function sa(l=!0){let f=Ct("#card"),y=f.classList.contains("show"),b=f.contains(document.activeElement);if(Qa++,f._ghost?.cancel(),sl(),Ei.cancel(),rc(),fo(f),Ji(),l?Q1():Ns=null,y&&(b||tl())){let S=lc&&[...Ri("#place-list .place-item")].find(R=>R.dataset.name===lc);ac(el,S,!Cn&&!Ct("#panel").classList.contains("closed")?Ct('.panel-tabs [aria-selected="true"]'):null,Ct("#search-open"))}el=lc=null}function nl(l){let f=Ct("#settings"),y=!l&&f.querySelector(".settings-wrap").contains(document.activeElement);f.classList.toggle("collapsed",!l),Ct("#settings-toggle").setAttribute("aria-expanded",l),ta&&Ji(),y&&_o(Ct("#settings-toggle"))}function Nu(){let l=Ct("#data-dialog");l.open&&(l.classList.add("closing"),setTimeout(()=>{l.classList.remove("closing"),l.close(),Ji()},190))}function il(l){Cn&&(l!=="directory"&&(Ct("#panel").classList.add("closed"),Ct("#search").blur(),Ji()),l!=="detail"&&sa(!1),l!=="settings"&&nl(!1),l!=="data"&&Nu())}let Cp='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';function Pp(l,f,{cat:y="",sub:b="",hero:S=null,featured:R=!1}={}){il("detail");let D=Ct("#card"),O=D.classList.contains("show"),z=Du;Du=0,D.replaceChildren(),D.classList.toggle("featured",R),D.classList.remove("enter-l","enter-r","leave-l","leave-r"),O&&z&&!Br&&(D.offsetWidth,D.classList.add(z>0?"enter-l":"enter-r"));let I=le("div","card-head"),Y=le("div","card-content"+(O?" swap":"")),X=le("button","close icon-btn");X.innerHTML=Cp,X.setAttribute("aria-label","\u5173\u95ED\u5730\u70B9\u8BE6\u60C5"),X.onclick=()=>sa();let W=le("h2","",l);W.tabIndex=-1,I.append(le("span","tag"+(y?" c-"+y:""),f),W),b&&I.append(le("p","sub",b)),Y.tabIndex=0,Y.setAttribute("role","region"),Y.setAttribute("aria-label","\u5730\u70B9\u8BE6\u7EC6\u5185\u5BB9");let tt=document.activeElement,q=tt===el||D.contains(tt),rt=le("div","sheet-grip");rt.setAttribute("aria-hidden","true"),S&&D.append(S),D.append(X,I,Y,rt);let dt=Iu;return Iu=null,O||($o(D),dt&&lx(dt,D)),Ji(),requestAnimationFrame(Ji),(q||tl())&&_o(W),Y}let{open:Lp,close:ex}=b1({reducedMotion:Br,onToggle:()=>Ji(),focusLost:tl,restoreFocus:ac,fallbackFocus:()=>Ct("#card .card-head h2")}),Ip={temple:"\u5BFA\u9662",sight:"\u666F\u70B9",nature:"\u5C71\u6C34\u666F\u89C2",village:"\u6751\u843D\u5730\u540D",service:"\u516C\u5171\u670D\u52A1",transport:"\u4EA4\u901A",hotel:"\u4F4F\u5BBF"},nx="17356648281",Dp="173 5664 8281";function Up(l){let f=le("details","more");return f.append(le("summary","",l)),f}function ix(l,f,y){let b=le("button","btn "+l);return b.type="button",b.innerHTML=f,b.append(y),b}let Ou='<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>',sx='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',rx='<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>';function Np(l){let f=e.routes?.find(z=>z.id==="juzhilin-halfday"),y=li?.canResume?li.active:null,b=l.querySelector(".route-teaser"),S=y?"resume:"+y.id:f?"start":"";if((b?.dataset.kind||"")===S)return;if(!S){b?.remove();return}let R=le("button","route-teaser"),D=le("span","");R.type="button",R.dataset.kind=S,R.innerHTML=Ou,y?(D.append(le("b","","\u7EE7\u7EED\u8DEF\u7EBF\u9884\u6F14"),le("small","",y.short+" \xB7 \u4ECE\u521A\u624D\u6682\u505C\u7684\u4F4D\u7F6E\u7EE7\u7EED")),R.onclick=()=>li.canResume&&li.active===y?li.startPreview():li.open(y.id)):(D.append(le("b","","\u4ECE\u8FD9\u91CC\u51FA\u53D1 \xB7 "+f.short),le("small","",`${f.duration} \xB7 \u8089\u8EAB\u5B9D\u6BBF \u2192 \u5316\u57CE\u5BFA \u2192 \u7F06\u8F66\u4E0A\u767E\u5C81\u5BAB \xB7 \u770B\u8DEF\u7EBF`)),R.onclick=()=>li?.open(f.id)),R.append(D);let O=l.querySelector(".card-summary");if(b){let z=document.activeElement===b;b.replaceWith(R),z&&R.focus({preventScroll:!0})}else O?O.after(R):l.append(R)}function ox(){let l=Ct("#card");l.classList.contains("show")&&l.classList.contains("featured")&&Np(l.querySelector(".card-content"))}function kr(l,f,{recentre:y=!1}={}){Rp(),yo&&yo!==l&&sl(),rc(),Oi=l,l.el&&l.el.classList.add("selected");let b=++Qa,S=()=>{let O=null;if(l.featured){O=le("div","card-hero");let q=[["jzl-1",640],["jzl-2",541],["jzl-5",720],["jzl-6",540],["jzl-3",540],["jzl-4",640]],rt=q.map(([dt])=>{let It=`media/juzhilin/${dt}.jpg`;return window.__JIUHUA_MEDIA__?.[It]||It});for(let[dt,It]of rt.entries()){let lt=le("a");lt.href=It,lt.target="_blank",lt.rel="noopener",lt.onclick=Xt=>{Xt.preventDefault(),Lp(rt,dt,void 0,void 0,lt)};let Nt=le("img");Nt.width=960,Nt.height=q[dt][1],Nt.src=It,Nt.alt="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",Nt.loading="lazy",lt.append(Nt),O.append(lt)}}let z=[...l.photos||[],...l.viewing?.photos||[]];if(z.length){O=le("div","card-hero");let q=z,rt=q.map(dt=>window.__JIUHUA_MEDIA__?.[dt.src]||dt.src);for(let[dt,It]of q.entries()){let lt=le("a");lt.href=rt[dt],lt.setAttribute("aria-label",It.alt+"\uFF0C\u70B9\u5F00\u653E\u5927"),lt.onclick=B=>{B.preventDefault(),Lp(rt,dt,l.n,q,lt)};let Nt=le("img"),Xt=window.__JIUHUA_MEDIA__,bt=It.thumb&&(Xt?Xt[It.thumb]:It.thumb);Nt.src=bt||rt[dt],Nt.width=It.width,Nt.height=It.height,Nt.alt=It.alt,Nt.loading="lazy",lt.append(Nt),It.takenAt&&lt.append(le("span","photo-date",It.takenAt.slice(0,4)+"\u5E74\u5B9E\u62CD \xB7 \u70B9\u5F00\u653E\u5927")),O.append(lt)}}let I=Pp(l.displayName||(l.featured?l.shortName:l.n),l.featured?"\u7CBE\u9009\u6C11\u5BBF \xB7 \u5B9E\u62CD\u5EFA\u6A21":Ip[l.category]||"\u5730\u70B9",{cat:l.category,hero:O,featured:!!l.featured}),Y=le("div","chips");(l.address||l.zone)&&Y.append(le("span","",l.address||l.zone)),l.featured&&Y.append(le("span","","\u4E1A\u4E3B\u5B9E\u62CD \xB7 \u4E09\u7EF4\u5EFA\u6A21")),Y.append(le("span","",`\u6D77\u62D4\u7EA6 ${Math.round(x(d(l.x,l.z)))} m`)),l.halls?.length&&Y.append(le("span","",`\u6BBF\u5802 ${l.halls.length} \u5904`)),l.transit?.length&&Y.append(le("span","","\u666F\u533A\u4EA4\u901A\u7AD9\u70B9"));let X=le("div","card-summary");X.append(Y);let W=px(l);if(W&&X.append(W),l.featured||X.append(xx(l)),I.append(ux(l),X),l.featured&&Np(I),l.featured&&I.append(le("p","lead","\u4E09\u5C42\u9000\u53F0\u7684\u5C71\u5730\u6C11\u5BBF\uFF1A\u5C4B\u9876\u9732\u53F0\u8FDC\u773A\u4E5D\u534E\u8BF8\u5CF0\uFF0C\u4E8C\u5C42\u6728\u5E73\u53F0\u4E0E\u7F57\u6C49\u677E\u5C0F\u9662\uFF0C\u95E8\u524D\u505C\u8F66\u573A\u5E26\u5145\u7535\u6869\uFF0C\u6321\u5899\u4E0A\u65B9\u662F\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u3002")),l.highlight){let q=le("p","highlight");q.append(le("b","","\u770B\u70B9"),l.highlight),I.append(q)}if(l.note&&I.append(le("p","lead",l.note)),l.story?.length){let q=le("div","story-box");q.append(le("h4","",l.story.some(rt=>rt.kind==="\u5730\u8C8C")?"\u5730\u8C8C\u770B\u70B9":"\u6587\u5316\u770B\u70B9"));for(let rt of l.story){let dt=le("p","story");dt.append(Jd(rt.kind),rt.text),q.append(dt)}I.append(q)}else l.architecture&&I.append(le("p","",l.architecture));if(l.transit?.length){let q=le("div","transit");for(let rt of l.transit)q.append(le("p","",`${rt.route}${rt.stop&&rt.route!==rt.stop?`\uFF08${rt.stop}\u7AD9\uFF09`:""}\uFF1A${rt.hours}`)),rt.order&&q.append(le("small","",rt.order)),rt.phone&&q.append(le("small","",`\u54A8\u8BE2 ${rt.phone}`));q.append(le("small","",`\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6 \xB7 \u4E5D\u534E\u5C71\u98CE\u666F\u533A\u5B98\u7F51 ${e.transit?.retrieved||""} \u67E5\u8BE2`)),I.append(q)}let tt=Up(l.featured?"\u5EFA\u6A21\u8BF4\u660E":l.photos?.length?"\u8D44\u6599\u4E0E\u7167\u7247\u51FA\u5904":"\u8D44\u6599\u4E0E\u4F9D\u636E");if(l.storySources?.length){let q=Lu({sources:l.storySources});q.prepend(le("span","","\u6587\u5B57\u51FA\u5904")),tt.append(q)}if(l.halls?.length&&tt.append(le("p","",`\u5BFA\u5185\u6BBF\u5802 ${l.halls.length} \u5904\uFF1A${l.halls.slice(0,8).map(q=>q.n).join("\u3001")}${l.halls.length>8?"\u7B49":""}\uFF1B\u9760\u8FD1\u65F6\u663E\u793A\u4E3A\u5C0F\u6807\u6CE8\u3002`)),l.photos?.length){let q=le("div","photo-credits");q.append(le("h4","",`\u5B9E\u62CD\u7167\u7247 \xB7 ${l.photos.length} \u5F20`));for(let rt of l.photos)q.append(le("p","",rt.alt),jd(rt));tt.append(q)}for(let q of[`\u5B9A\u4F4D\uFF1A${X1(l)}`,l.story?.length&&l.architecture,l.modelNote,l.positionNote,l.viewing?.source,l.aliases?.length&&!l.featured&&"\u5176\u4ED6\u540D\u79F0\uFF1A"+l.aliases.slice(0,4).join("\u3001"),l.category==="village"&&l.addressCount&&`\u7EA6 ${l.addressCount} \u4E2A\u516C\u5F00\u5730\u5740\u542B\u6B64\u5730\u540D\u3002`,l.quality?.startsWith("legacy")&&"\u6B64\u70B9\u6CBF\u7528\u539F\u7248\u5BFC\u89C8\u4F4D\u7F6E\uFF0C\u5C1A\u672A\u83B7\u5F97\u72EC\u7ACB\u5750\u6807\u8BC1\u636E\uFF1B\u865A\u7EBF\u6807\u6CE8\u8868\u793A\u5F85\u6838\u3002"])q&&tt.append(le("p","",q));if(tt.append(le("p","coords",`${l.lon?.toFixed(6)??""}\xB0E \xB7 ${l.lat?.toFixed(6)??""}\xB0N`),Lu(l)),I.append(tt),l.featured){let q=le("div","card-actions"),rt=le("a","btn accent");rt.href="tel:"+nx,rt.innerHTML=rx,rt.append(le("span","full","\u81F4\u7535 "+Dp),le("span","short","\u81F4\u7535\u6C11\u5BBF")),rt.setAttribute("aria-label","\u81F4\u7535\u5C45\u4E4B\u6797\u6C11\u5BBF "+Dp),q.append(rt,Fp(l)),X.append(q)}};if(Cn&&(Ct("#panel").classList.add("closed"),Ji()),Ri(".place-item").forEach(O=>O.classList.toggle("selected",O.dataset.name===l.n)),!f){li?.stopPreview(),Ei.cancel(),S(),y&&(Au(),bs(cx(l),650));return}let R=Ct("#card");R.classList.contains("show")&&fo(R,440),Au(),nc();let D=l.featured?Ru():Tp(l);Ct("#flight-hint .fh-name").textContent=l.displayName||(l.featured?l.shortName:l.n),bs(D,wp(D),()=>{if(b!==Qa||Oi!==l){Ji();return}R.classList.add("arrive"),S(),clearTimeout(R._arrive),R._arrive=setTimeout(()=>R.classList.remove("arrive"),1600)},150)}function ax(l){let f=Lm(l,vu);if(f){kr(f,!1);return}Rp(),li?.stopPreview(),Ei.cancel(),Qa++,rc();let y=l.positionQuality==="ml_roofprint",b=Pp(l.name||l.precinct||l.templeGuess||"\u5BFA\u9662\u5EFA\u7B51","\u5BFA\u9662\u5EFA\u7B51",{cat:"temple",sub:l.precinct?`${l.precinct} \u5BFA\u9662\u8303\u56F4\u5185`:""}),S=le("div","chips");S.append(le("span","",`\u5360\u5730\u7EA6 ${Math.round(l.area)} m\xB2`),le("span","",`${l.levels||"-"} \u5C42`),le("span","",`\u5899\u9AD8 ${l.wallHeight.toFixed(1)} m`)),b.append(S);let R=Up("\u5916\u89C2\u4E0E\u6570\u636E\u4F9D\u636E");R.append(le("p","",y?"\u5E73\u9762\u8F6E\u5ED3\u6765\u81EA\u5F71\u50CF\u8BC6\u522B\uFF0C\u53EF\u80FD\u5305\u542B\u8BC6\u522B\u8BEF\u5DEE\u3002":"\u5E73\u9762\u5F62\u72B6\u4E0E\u671D\u5411\u6765\u81EA\u5730\u56FE\u8BB0\u5F55\u3002")),l.styleRule&&R.append(le("p","",`\u5916\u89C2\u4F9D\u636E\uFF08${{observed:"\u7167\u7247\u89C2\u5BDF",documented:"\u6587\u732E\u8BB0\u8F7D",inferred:"\u63A8\u65AD",secondary:"\u4E8C\u624B\u8D44\u6599"}[l.styleCertainty]||l.styleCertainty||"\u63A8\u65AD"}\uFF09\uFF1A${l.styleRule}\u3002\u9010\u680B\u697C\u5C42\u4E0E\u95E8\u7A97\u672A\u7ECF\u5B9E\u6D4B\u3002`)),R.append(Lu({sources:[{name:"\u67E5\u770B\u5EFA\u7B51\u6570\u636E\u6765\u6E90",url:l.source}]})),b.append(R);let D=le("div","card-actions"),O=ix("ghost",sx,"\u73AF\u770B\u8FD9\u680B\u5EFA\u7B51");O.onclick=()=>{Au(),bs(Us(...l.center,Math.max(70,l.width*3),ec()+70,66)),nc()},D.append(O),b.append(D)}function lx(l,f){if(Br||!l.isConnected)return;let y=l.getBoundingClientRect();if(!y.width)return;let b=Jp(f),S=getComputedStyle(l),R=getComputedStyle(f),D=le("div","card-ghost");Ct("#app").append(D),f.classList.add("morphing");let O=(I,Y,X,W,tt,q)=>({transform:`translate(${I}px,${Y}px)`,width:X+"px",height:W+"px",backgroundColor:tt,borderRadius:q}),z=D.animate([O(y.left,y.top,y.width,y.height,S.backgroundColor,S.borderRadius),O(b[0],b[1],b[2]-b[0],b[3]-b[1],R.backgroundColor,R.borderRadius)],{duration:420,easing:"cubic-bezier(.3,1.2,.5,1)",fill:"forwards"});f._ghost=z,z.onfinish=()=>{f._ghost=null,f.classList.remove("morphing"),f.classList.add("arrive"),clearTimeout(f._arrive),f._arrive=setTimeout(()=>f.classList.remove("arrive"),1600),D.animate([{opacity:1},{opacity:0}],{duration:160,fill:"forwards"}).onfinish=()=>D.remove()},z.oncancel=()=>{f._ghost=null,f.classList.remove("morphing"),D.remove()}}function cx(l){let f=ue.position.clone().sub(Se.target),y=f.length()||1,b=Math.acos(ri(f.y/y,-1,1))*180/Math.PI,S=Math.atan2(-f.x,f.z)*180/Math.PI;return Us(l.x,l.z,Math.min(y,l.featured?260:l.category==="temple"?700:560),S,b)}let ra=[];function hx(l){return ra.includes(l)||(ra=Ds.filter(f=>f===l||f.label&&(f.searchable||f.featured)&&f.category!=="village"&&Mp(f)).map(f=>[f,Math.hypot(f.x-l.x,f.z-l.z)]).sort((f,y)=>f[1]-y[1]).slice(0,8).map(f=>f[0])),ra}function ux(l){let f=hx(l),y=f.indexOf(l),b=le("div","card-near"),S=le("span","lbl"),R=le("span","dots"),D=(O,z,I)=>{let Y=le("button","");return Y.type="button",Y.setAttribute("aria-label",z),Y.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I}"/></svg>`,Y.onclick=()=>Fu(O),Y};S.append(le("span","",`\u5DE6\u53F3\u6ED1\uFF0C\u770B\u9644\u8FD1 ${y+1} / ${f.length}`));for(let O of f)R.append(le("i",O===l?"on":""));return S.append(R),b.append(D(-1,"\u4E0A\u4E00\u4E2A\u9644\u8FD1\u5730\u70B9","m15 5-7 7 7 7"),S,D(1,"\u4E0B\u4E00\u4E2A\u9644\u8FD1\u5730\u70B9","m9 5 7 7-7 7")),b}function Fu(l){let f=Oi,y=ra,b=y.indexOf(f);if(!f||b<0||y.length<2)return;let S=y[(b+l+y.length)%y.length],R=Ct("#card"),D=()=>{R.classList.remove("leave-l","leave-r"),Du=l,kr(S,!1,{recentre:!0})};if(Br)return D();R.classList.add(l>0?"leave-l":"leave-r"),setTimeout(D,150)}{let l=Ct("#card"),f=null,y=0;l.addEventListener("pointerdown",O=>{f=null,!(!O.isPrimary||O.button!==0||!l.classList.contains("show")||O.target.closest(".card-hero,button,a,summary,input,.card-near"))&&(f={id:O.pointerId,x:O.clientX,y:O.clientY,on:!1})}),l.addEventListener("pointermove",O=>{if(!f||O.pointerId!==f.id)return;let z=O.clientX-f.x,I=O.clientY-f.y;if(!f.on){if(Math.abs(I)>12&&Math.abs(I)>Math.abs(z)){f=null;return}if(Math.abs(z)<12||Math.abs(z)<Math.abs(I)*1.3)return;f.on=!0,l.classList.add("swiping")}l.style.setProperty("--swipe",(z*.6).toFixed(1)+"px")});let b=O=>{if(!f||O.pointerId!==f.id)return;let z=f;if(f=null,!z.on)return;l.classList.remove("swiping"),l.style.removeProperty("--swipe");let I=O.clientX-z.x;O.type==="pointerup"&&Math.abs(I)>60&&ra.length>1&&(y=performance.now()+350,Fu(I<0?1:-1))};l.addEventListener("pointerup",b),l.addEventListener("pointercancel",b),l.addEventListener("click",O=>{performance.now()<y&&(y=0,O.preventDefault(),O.stopPropagation())},!0);let S=0,R=0,D=0;l.addEventListener("wheel",O=>{!l.classList.contains("show")||Math.abs(O.deltaX)<=Math.abs(O.deltaY)||O.target.closest(".card-hero")||(O.preventDefault(),clearTimeout(D),D=setTimeout(()=>{S=0},180),!(performance.now()<R)&&(S+=O.deltaX,Math.abs(S)>50&&(Fu(S>0?1:-1),S=0,R=performance.now()+650)))},{passive:!1})}let fx=()=>{let[l,f]=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1}).split(":").map(Number);return l*60+f},Bu=l=>`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`,dx=l=>l>=60?`\u8FD8\u6709 ${Math.floor(l/60)} \u5C0F\u65F6 ${l%60} \u5206`:`\u8FD8\u6709 ${l} \u5206\u949F`;function px(l){let f=fx(),y=[];l.category==="temple"&&y.push(f<360?["shut","\u6E05\u6668\uFF0C\u5F00\u95E8\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6","17:00 \u505C\u6B62\u63A5\u5F85"]:f<1020?[1020-f<=60?"soon":"ok","\u4ECA\u5929 17:00 \u505C\u6B62\u63A5\u5F85",dx(1020-f)]:["shut","\u4ECA\u5929\u5DF2\u505C\u6B62\u63A5\u5F85","\u660E\u5929\u518D\u6765"]);for(let S of l.transit||[]){let R=[...String(S.hours||"").matchAll(/(\d{1,2}):(\d{2})\s*[–—-]\s*(\d{1,2}):(\d{2})/g)].map(z=>[Number(z[1])*60+Number(z[2]),Number(z[3])*60+Number(z[4])]);if(!R.length)continue;let D=Math.min(...R.map(z=>z[0])),O=Math.max(...R.map(z=>z[1]));y.push(f<D?["shut",`${S.route}\u8FD8\u6CA1\u5F00`,`${Bu(D)} \u8D77`]:f<O?[O-f<=60?"soon":"ok",`${S.route}\u8FD0\u8425\u4E2D`,`\u6700\u665A\u7EA6 ${Bu(O)}`]:["shut",`${S.route}\u4ECA\u5929\u5DF2\u6536\u73ED`,`\u660E\u65E9 ${Bu(D)} \u8D77`])}if(!y.length)return null;let b=le("div","open-status-list");for(let[S,R,D]of y){let O=le("p","open-status "+S);O.append(le("i"),le("span","",R),le("small","",D)),b.append(O)}return b.append(le("small","open-note","\u6309\u5317\u4EAC\u65F6\u95F4\uFF0C\u4F9D\u636E\u6E38\u89C8\u987B\u77E5\u548C\u4EA4\u901A\u4FE1\u606F\uFF1B\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6")),b}let Op='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',mx=l=>[l.displayName||(l.featured?l.shortName:l.n),l.highlight,l.featured?Ct("#card .lead")?.textContent:l.note,...(l.story||[]).map(f=>f.text)].filter(Boolean).join("\u3002");function Fp(l){let f=le("button","btn listen");return f.type="button",f.setAttribute("aria-label","\u542C\u8BB2\u89E3"),f.innerHTML=Op,f.onclick=()=>gx(l),f}function Bp(l){let f=Ct("#card .listen");f&&(f.classList.toggle("on",l),f.innerHTML=l?'<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>':Op,f.setAttribute("aria-label",l?"\u505C\u6B62\u8BB2\u89E3":"\u542C\u8BB2\u89E3"))}function sl(){if(yo){yo=null;try{speechSynthesis.cancel()}catch{}}Bp(!1)}function gx(l){if(!("speechSynthesis"in window)){uo("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6717\u8BFB");return}if(yo===l){sl();return}sl();let f=new SpeechSynthesisUtterance(mx(l));f.lang="zh-CN",f.rate=.95;let y=speechSynthesis.getVoices().find(b=>/^zh[-_]CN/i.test(b.lang));y&&(f.voice=y),f.onend=f.onerror=()=>{yo===l&&sl()},yo=l,speechSynthesis.speak(f),Bp(!0)}let ci=(vr.get("trip")||"").split("|").map(l=>vu.get(l)).filter(Boolean),zu=l=>l.displayName||(l.featured?l.shortName:l.n),zp=l=>ci.includes(l);function ku(){vr.set("trip",ci.map(l=>l.n).join("|"))}function kp(l){let f=zp(l),y=le("button","btn trip-add"+(f?" on":""));return y.type="button",y.setAttribute("aria-pressed",String(f)),y.innerHTML=Ou,y.append(f?"\u5DF2\u5728\u884C\u7A0B":"\u52A0\u5165\u884C\u7A0B"),y.onclick=()=>yx(l,y),y}function xx(l){let f=le("div","card-tools");return f.append(kp(l)),(l.highlight||l.note||l.story?.length)&&f.append(Fp(l)),f}function yx(l,f){if(zp(l))ci=ci.filter(y=>y!==l),uo(`\u5DF2\u4ECE\u884C\u7A0B\u79FB\u9664\u300C${zu(l)}\u300D`);else if(ci.length>=12){uo("\u884C\u7A0B\u6700\u591A\u653E 12 \u5904");return}else ci.push(l),_x(f),uo(`\u5DF2\u52A0\u5165\u884C\u7A0B\uFF0C\u5171 ${ci.length} \u5904`);if(ku(),cc(),f?.isConnected){let y=kp(l);f.replaceWith(y),y.focus({preventScroll:!0})}}function Hp(){let l=Ct("#trip-count");l.classList.remove("bump"),l.offsetWidth,l.classList.add("bump")}function _x(l){let f=Ct("#trip-open"),y=l?.getBoundingClientRect(),b=f?.getBoundingClientRect();if(Br||!y?.width||!b?.width)return Hp();let S=le("div","trip-flyer");S.innerHTML=Ou,Ct("#app").append(S);let R=y.left+y.width/2,D=y.top+y.height/2,O=b.left+b.width/2,z=b.top+b.height/2,I=(R+O)/2,Y=Math.min(D,z)-90,X=[];for(let W=0;W<=12;W++){let tt=W/12,q=(1-tt)**2*R+2*(1-tt)*tt*I+tt*tt*O,rt=(1-tt)**2*D+2*(1-tt)*tt*Y+tt*tt*z;X.push({transform:`translate(${q}px,${rt}px) scale(${1+.4*Math.sin(Math.PI*tt)-.4*tt})`})}S.animate(X,{duration:650,easing:"cubic-bezier(.45,0,.25,1)"}).onfinish=()=>{S.remove(),Hp()}}function cc(){let l=Ct("#trip-count");l.hidden=!ci.length,l.textContent=ci.length,Ct("#trip-open").setAttribute("aria-label",ci.length?`\u6211\u7684\u884C\u7A0B\uFF1A${ci.length} \u5904`:"\u6211\u7684\u884C\u7A0B");for(let y of Ds){if(!y.el)continue;let b=y.el.querySelector("button"),S=ci.indexOf(y);y.trip=S>=0,y.trip?b.dataset.trip=S+1:delete b.dataset.trip}let f=Ct("#trip");if(f.replaceChildren(),!ci.length)f.append(le("h3","","\u8FD8\u6CA1\u6709\u52A0\u5165\u5730\u70B9"),le("p","trip-empty",'\u6253\u5F00\u4EFB\u610F\u5730\u70B9\u5361\u7247\uFF0C\u70B9"\u52A0\u5165\u884C\u7A0B"\uFF0C\u5B83\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\uFF1B\u5730\u56FE\u4E0A\u4E5F\u4F1A\u6309\u987A\u5E8F\u6807\u51FA 1\u30012\u30013\u3002'));else{let y=le("div","trip-head"),b=le("button","btn trip-show","\u5728\u5730\u56FE\u4E0A\u770B\u5168\u90E8"),S=le("button","btn ghost trip-clear","\u6E05\u7A7A");b.type=S.type="button",b.onclick=vx,S.onclick=()=>{ci=[],ku(),cc()},y.append(le("h3","",`\u6211\u7684\u884C\u7A0B \xB7 ${ci.length} \u5904`),b,S);let R=le("ol","trip-list");ci.forEach((D,O)=>{let z=le("li"),I=le("button","trip-go"),Y=le("button","trip-rm icon-btn");I.type=Y.type="button",I.append(le("span","n",String(O+1)),zu(D)),I.onclick=()=>kr(D,!0),Y.innerHTML=Cp,Y.setAttribute("aria-label","\u4ECE\u884C\u7A0B\u79FB\u9664 "+zu(D)),Y.onclick=()=>{ci=ci.filter(X=>X!==D),ku(),cc()},z.append(I,Y),R.append(z)}),f.append(y,R)}ct=!0}function vx(){if(!ci.length)return;let l=ci.reduce((b,S)=>b+S.x,0)/ci.length,f=ci.reduce((b,S)=>b+S.z,0)/ci.length,y=Math.max(...ci.map(b=>Math.hypot(b.x-l,b.z-f)));Cn&&fc(Hu()),nc(),bs(Us(l,f,ri(y*2.8+500,700,7500),ec(),52),1100)}Ct("#trip-open").onclick=()=>vo("trip"),cc();let Vp=new qh,Gp=new xe;function Mx(l){if(Ei.active||!jt.visible)return;Gp.set(l.clientX/innerWidth*2-1,-l.clientY/innerHeight*2+1),Vp.setFromCamera(Gp,ue);let f=Vp.intersectObjects(kn,!0)[0],y=f&&Pm(f.object,H1,vu);if(y){kr(y,!1);return}let b=f&&Im(f.object,f.faceIndex,e.buildings,_p);b?.style==="temple"?ax(b):Cn&&sa()}let Wp=l=>Jl==="all"||(W1[Jl]||[Jl]).includes(l.category);function bx(l,f=Ko){return Wp(l)&&yp.score(l,f)>=0}function hc(l){let f=Ct("#place-list");f.classList.toggle("animate",!!l),f.replaceChildren();let y=yp.search(Ko,{accept:S=>Wp(S)&&($r(Ko)?!0:S.searchable||S===Sr)});Ct("#list-summary").textContent=`${y.length} \u4E2A\u7ED3\u679C \xB7 \u53EF\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u516C\u5171\u8BBE\u65BD\u4E0E\u5C45\u4E4B\u6797`;let b=y.slice(0,Ko?400:220);b.forEach((S,R)=>{let D=le("button","place-item"+(S===Sr?" featured":"")+(S===Oi?" selected":""));l&&(D.style.animationDelay=Math.min(R,14)*16+"ms"),D.dataset.name=S.n,D.dataset.placeId=S.placeId,D.type="button",D.append(le("span","pi-icon c-"+S.category,S===Sr?"\u5BBF":G1[S.category]||"\xB7"));let O=le("span","pi-text");O.append(le("strong","",S.displayName||(S===Sr?S.shortName:S.n)),le("small",Mu(S)?"estimate":"",S===Sr?`\u7CBE\u9009\u6C11\u5BBF \xB7 ${S.address}`:[Ip[S.category],S.highlight||(S.viewing?`\u53EF\u8FDC\u773A${S.viewing.name}`:S.zone)].filter(Boolean).join(" \xB7 ")+(Mu(S)?" \xB7 \u4F4D\u7F6E\u5F85\u6838":""))),D.append(O),D.onclick=()=>kr(S,!0),f.append(D)}),y.length>b.length&&f.append(le("p","empty",`\u53E6\u6709 ${y.length-b.length} \u4E2A\u70B9\u4F4D\u672A\u5217\u51FA\uFF0C\u8BF7\u8F93\u5165\u540D\u79F0\u3001\u95E8\u724C\u6216\u6751\u540D\u7F29\u5C0F\u8303\u56F4\u3002`)),y.length||f.append(le("p","empty","\u6CA1\u6709\u5339\u914D\u7684\u5730\u70B9\u3002\u53EF\u4EE5\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u6751\u540D\u6216\u8F66\u7AD9\u3001\u516C\u5395\u3001\u505C\u8F66\u573A\uFF0C\u4F8B\u5982\u201C\u5316\u57CE\u5BFA\u201D\u201C\u51E4\u51F0\u677E\u201D\u201C\u8F66\u7AD9\u201D\u3002"))}let Sx=wm(Ct("#search"),l=>{Ko=l,ct=!0,hc()}),Ex=()=>Sx.flush();Ri("[data-category]").forEach(l=>l.onclick=()=>{Ex(),Jl=l.dataset.category,Ri("[data-category]").forEach(f=>f.classList.toggle("active",f===l)),hc(!0)}),hc();function Xp(){Ap(Ct(".panel-tabs"),Ct(".panel-tabs .active"),"--tab-x","--tab-w")}function uc(l){let f=Ct(".panel-tabs .active")?.dataset.tab;Ri(".panel-tabs [data-tab]").forEach(y=>{let b=y.dataset.tab===l;y.classList.toggle("active",b),y.setAttribute("aria-selected",b),y.tabIndex=b?0:-1}),Ri(".tab-pane").forEach(y=>y.hidden=y.id!=="tab-"+l),l==="places"&&f!=="places"&&hc(!0),Xp()}function vo(l){let f=Ct("#panel"),y=document.activeElement;f.classList.contains("closed")&&!f.contains(y)&&(Uu=y!==document.body?y:null),li?.stopPreview(),!Cn&&(Ct("#card").classList.contains("show")||Ei.destination?.onDone)&&sa(!1),Ei.cancel(),l&&uc(l),il("directory"),f.classList.remove("closed"),rl(),requestAnimationFrame(Xp);let b=Ct(".tab-pane:not([hidden])");_o(b?.id==="tab-places"?Ct("#search"):b?.id==="tab-routes"&&!Ct("#route-detail").hidden?Ct("#route-detail"):Ct('.panel-tabs [aria-selected="true"]'))}Ri(".panel-tabs [data-tab]").forEach(l=>l.onclick=()=>uc(l.dataset.tab)),uc("routes"),p1(e,Ct("#guide")),Ct(".panel-tabs").addEventListener("keydown",l=>{let f=Ri(".panel-tabs [data-tab]"),y=f.indexOf(document.activeElement),b={ArrowLeft:y-1,ArrowRight:y+1,Home:0,End:f.length-1}[l.key];if(y<0||b===void 0)return;l.preventDefault();let S=f[(b+f.length)%f.length];uc(S.dataset.tab),S.focus()});function Hu(){let l=Ct("#panel"),f=l.contains(document.activeElement);return l.classList.add("closed"),Ct("#search").blur(),rl(),f}function fc(l){(l||tl())&&ac(Uu,Ct("#route-hud .rh-list"),Ct("#search-open")),Uu=null}Ct("#panel-close").onclick=()=>{let l=li?.active&&!li.canResume&&!Ct("#tab-routes").hidden,f=Hu();l&&(li.close(),Pu("town")),fc(f)},Ct("#search-open").onclick=()=>vo("places"),Ct("#panel-open").onclick=()=>vo(Ct(".panel-tabs .active")?.dataset.tab||"routes"),Cn&&Ct("#panel").classList.add("closed"),Ct("#featured-cta").onclick=()=>{kr(Sr,!0),Ri("[data-view]").forEach(l=>l.classList.toggle("active",l.id==="featured-cta")),ja()};let dc=()=>Cn&&Ct("#panel").classList.contains("closed")&&Ct("#panel").offsetWidth>innerWidth*.6,wx=document.body.appendChild(le("div","sb-probe")),pc=()=>{let l=Ct("#panel .sheet-grip"),f=Ct(".panel-tabs");return Math.round((l?.offsetHeight||20)+f.offsetHeight+14+wx.offsetHeight)},qp=()=>dc()&&!document.body.matches(".card-open,.route-on,.settings-open,.map-chrome-hidden"),Vu=null;Ct("#panel").addEventListener("pointerdown",l=>{Vu=dc()&&l.isPrimary?{id:l.pointerId,y:l.clientY}:null}),Ct("#panel").addEventListener("pointerup",l=>{let f=Vu;Vu=null,f&&l.pointerId===f.id&&f.y-l.clientY>24&&dc()&&vo(Ct(".panel-tabs .active")?.dataset.tab)}),Ct("#panel").addEventListener("click",l=>{if(!dc())return;let f=l.target.closest(".panel-tabs [data-tab]");l.preventDefault(),l.stopPropagation(),vo(f?f.dataset.tab:Ct(".panel-tabs .active")?.dataset.tab)},!0),Ct("#settings-toggle").onclick=()=>{let l=Ct("#settings").classList.contains("collapsed");l&&il("settings"),nl(l)},nl(!1);function Tx(){let l=innerWidth,f=innerHeight,y=Ct("#panel"),b=Ct("#card"),S=!y.classList.contains("closed"),R=Ct("#route-hud"),D=Ct(".stamp-row"),O=D,z=document.body.classList.contains("map-chrome-hidden")?0:Cn?Ct("#topbar").getBoundingClientRect().bottom:0,I=f,Y=0,X=l,W=!!O?.offsetWidth&&getComputedStyle(O).visibility!=="hidden";if(Cn)S?y.offsetWidth>l*.6?I=y.offsetTop:X=y.offsetLeft:(qp()&&(I=Math.min(I,f-pc())),l>f&&W&&(X=D.offsetLeft-8));else{Y=Yp(b.classList.contains("show")?b:S?y:null),W&&(X=D.offsetLeft-12);let tt=Ct(".map-meta");tt.offsetHeight&&(I=Math.min(f,tt.offsetTop-8))}return!R.hidden&&R.offsetParent&&(z=Math.max(z,R.getBoundingClientRect().bottom)),{left:Y,top:z,right:X,bottom:I,shiftX:Vr.x,shiftY:Vr.y}}let Ax="#topbar,#map-hint,.stamp-tools,.tool-layers,.tool-panel,.map-meta>*,#route-hud,#flight-hint,.settings-wrap";function Rx(){let l=[];for(let f of Ri(Ax)){if(!f.offsetWidth||f.closest(".is-hidden")||getComputedStyle(f).visibility==="hidden")continue;let y=f.getBoundingClientRect();l.push([y.left,y.top,y.right,y.bottom])}return l}li=u1({routes:e.routes||[],scene:Ot,world:zt,camera:ue,controls:Se,hAt:d,realH:x,fly:bs,pose:Us,openPanel:vo,isMobile:()=>Cn,visibleRect:Tx,covers:Rx,onFrame:l=>bp.push(l),cancelFlight:()=>{Ei.destination?.onDone||Ei.cancel()},onPlaybackChange:()=>{cr=null,ta&&Ji(),ox()},closeSheetsForRoute:()=>{let l=document.activeElement,f=Cn&&!Ct("#panel").classList.contains("closed")&&Ct("#panel").contains(l)||Ct("#card").classList.contains("show")&&Ct("#card").contains(l);sa(!1),Cn&&Ct("#panel").classList.add("closed"),rl(),f&&_o(Ct("#route-hud .rh-play"))}}),Ct("#route-hud .rh-close").onclick=()=>{let l=Ct("#route-hud").contains(document.activeElement),f=Ct("#card").classList.contains("show"),y=!!Ei.destination?.onDone;li.close(),f||y?Ns={...Cu(),view:"town"}:Pu("town"),(l||tl())&&ac(f?Ct("#card .card-head h2"):null,y?el:null,!Cn&&!Ct("#panel").classList.contains("closed")?Ct("#route-list .route-card"):null,Ct("#search-open"))},M1({compact:Kd,closePanel:()=>fc(Hu())}),addEventListener("sheetchange",()=>Ji());for(let l of Ri(".kind"))l.setAttribute("aria-pressed",String(!Qo.has(l.dataset.kind))),l.onclick=()=>{let f=l.dataset.kind,y=Qo.has(f);y?Qo.delete(f):Qo.add(f),l.setAttribute("aria-pressed",String(y)),l.classList.remove("flip"),l.offsetWidth,l.classList.add("flip"),vr.set("hiddenKinds",[...Qo].join(",")),ct=!0};Ct("#layer-buildings").onchange=l=>jt.visible=l.target.checked,Ct("#layer-trees").onchange=l=>{pp=l.target.checked,mp()},Ct("#layer-trails").onchange=l=>Pt.visible=l.target.checked,Ct("#height").oninput=l=>{Se.dispatchEvent({type:"gesturestart"});let f=zt.scale.y;u=+l.target.value;let y=u/h;l.target.style.setProperty("--fill",(u-1)/.8*100+"%"),zt.scale.y=y,Ct("#height-value").textContent=u===1?"\u771F\u5B9E\u6BD4\u4F8B \xD71.0":`\u5730\u5F62\u589E\u5F3A \xD7${u.toFixed(1)}`;let b=d(Se.target.x,Se.target.z)*(y-f);if(Se.target.y+=b,ue.position.y+=b,Ns){let S=d(Ns.target.x,Ns.target.z)*(y-f);Ns.target.y+=S,Ns.pos.y+=S}for(let S of Ds)S.label&&(S.label.position.y=(S.top+5)*y);for(let S of Ql)S.label.position.y=(S.top+4)*y},Ct("#data-content").innerHTML=S1({W:n,D:s,stats:e.stats,transit:e.transit,places:Ds});let mc=null;Ct("#guide-data")?.addEventListener("click",l=>{mc=l.currentTarget,il("data"),Ct("#data-dialog").showModal(),Ji()}),Ct("#data-close").onclick=Nu,Ct("#data-dialog").onclick=l=>{l.target===Ct("#data-dialog")&&Nu()},Ct("#data-dialog").addEventListener("close",()=>{ta&&(mc?(vo("guide"),_o(mc)):Ji(),mc=null)});let Cx=43,Hr={x:0,y:0},Vr={x:0,y:0};function Gu(){let l=innerWidth,f=innerHeight,{x:y,y:b}=Hr,S=l+2*Math.abs(y),R=f+2*Math.abs(b);ue.aspect=S/R,ue.fov=Math.atan(Math.tan(Cx*Math.PI/360)*R/f)*360/Math.PI,S>l+1||R>f+1?ue.setViewOffset(S,R,y>0?2*y:0,b>0?2*b:0,l,f):ue.clearViewOffset(),ue.updateProjectionMatrix()}function Yp(l){return l&&l.offsetWidth?l.offsetLeft+l.offsetWidth+12:0}function Ji(){let l=innerWidth,f=innerHeight,y=Ct("#card"),b=Ct("#panel"),S=document.body,R=!b.classList.contains("closed"),D=y.classList.contains("show"),O=!Ct("#settings").classList.contains("collapsed"),z=!!Ei.destination?.onDone,I=0,Y=0,X=Ct("#viewer").classList.contains("show"),W=R||D||z||!!li?.active||Ct("#data-dialog").open||X,tt=Cn?W||O:!!li?.active;S.classList.toggle("panel-open",R),S.classList.toggle("card-open",D),S.classList.toggle("settings-open",O),S.classList.toggle("card-flight",z),S.classList.contains("map-chrome-hidden")!==tt&&(S.classList.toggle("map-chrome-hidden",tt),tt&&dE.stop());for(let dt of Ri(".map-chrome")){let It=Cn?dt.id==="settings"?W:tt:tt&&dt.matches("#topbar,#map-hint");if(dt.inert!==(It||X)&&(dt.inert=It||X),dt.classList.contains("is-hidden")!==It){dt.classList.toggle("is-hidden",It),dt.setAttribute("aria-hidden",String(It)),dt.matches("button")&&(dt.disabled=It);for(let lt of dt.querySelectorAll("button"))lt.disabled=It}}for(let dt of Ct("#app").children){if(dt.id==="viewer"||dt.matches(".map-chrome,dialog"))continue;let It=X||dt.id==="panel"&&!Cn&&D;dt.inert!==It&&(dt.inert=It)}let q=Ct("#flight-hint"),rt=!Br&&z&&!!q.querySelector(".fh-name").textContent;if(rt&&!q.classList.contains("show")?$o(q):!rt&&q.classList.contains("show")&&fo(q,240),!Cn)I=-Yp(D?y:R||z?b:null)/2;else{let dt=D?y:R?b:null;if(dt&&dt.offsetWidth>l*.6){let It=Ct("#topbar"),lt=tt?dt===y?8:0:It.offsetTop+It.offsetHeight;Y=Math.max(0,f/2-(lt+dt.offsetTop)/2)}else if(dt)I=Math.max(0,(l-dt.offsetLeft)/2);else if(Cn&&!tt&&b.offsetWidth>l*.6){let It=Ct("#topbar");Y=Math.max(0,f/2-(It.offsetTop+It.offsetHeight+f-pc())/2)}}Vr={x:I,y:Y},ta||(Hr={x:I,y:Y},Gu())}function rl(){ct=!0,Mo(),M.setCeiling(A()),Q(L);let l=innerWidth,f=innerHeight,y=Kd(),b=y!==Cn;b&&(Cn=y,y&&(Ct("#panel").classList.add("closed"),nl(!1)),g.shadowMap.enabled=Te.castShadow=N()),g.setSize(l,f),C.setSize(l,f);let S=!Cn&&!Ct("#panel").classList.contains("closed");document.body.classList.toggle("with-panel",S),Cn&&document.documentElement.style.setProperty("--peek",pc()+"px"),Ji(),Gu(),ja(),b&&Oi&&Ct("#card").classList.contains("show")&&!Ei.active&&bs(Oi.featured?Ru():Tp(Oi),700)}function oa(){let l=window.visualViewport,f=l?l.height:innerHeight,y=document.activeElement===Ct("#search"),b=Cn&&y&&l?Math.max(0,innerHeight-l.height-l.offsetTop):0;document.documentElement.style.setProperty("--visible-height",`${Math.round(f)}px`),document.documentElement.style.setProperty("--keyboard-inset",b>120?`${Math.round(b)}px`:"0px"),document.body.classList.toggle("keyboard-open",b>120)}window.visualViewport?.addEventListener("resize",oa),window.visualViewport?.addEventListener("scroll",oa),addEventListener("focusin",oa),addEventListener("focusout",()=>requestAnimationFrame(oa)),addEventListener("resize",oa),oa(),addEventListener("keydown",l=>{let f=Ct("#viewer");if(!f.hidden){l.key==="Escape"?ex():(l.key==="ArrowLeft"||l.key==="ArrowRight")&&f._go(l.key==="ArrowLeft"?-1:1);return}if(l.key==="Escape"&&!Ct("#data-dialog").open){let y=Ct("#panel"),b=Cn&&!y.classList.contains("closed"),S=y.contains(document.activeElement);sa(),il("detail"),Cn||nl(!1),b&&fc(S)}}),addEventListener("resize",rl),rl();let ol=new V;function $p(l,f=4,y=0){let b=ue.position,S=l.label.position,R=y?1-y/Math.max(y*1.2,b.distanceTo(S)):1;for(let D=2;D<24&&D/24<R;D++){let O=D/24,z=b.x+(S.x-b.x)*O,I=b.z+(S.z-b.z)*O;if(!(Math.abs(z)>n/2||Math.abs(I)>s/2)&&d(z,I)*zt.scale.y>b.y+(S.y-b.y)*O+f)return!0}return!1}let Zp="#topbar,#map-hint,.stamp-tools,.tool-layers,.tool-panel,.map-meta,#route-hud,#flight-hint,#panel,#card,.settings-wrap";function Jp(l){let f=0,y=0;for(let b=l;b;b=b.offsetParent)f+=b.offsetLeft,y+=b.offsetTop;return[f,y,f+l.offsetWidth,y+l.offsetHeight]}function Px(){let l=innerWidth,f=innerHeight,y=!Ct("#settings").classList.contains("collapsed");ht=!1,vt=[],Kt++;for(let b of Ri(Zp)){if(!b.offsetWidth||b.closest(".is-hidden")||b.id==="panel"&&b.classList.contains("closed")&&!qp()||(b.id==="card"||b.id==="flight-hint")&&!b.classList.contains("show")||b.matches(".settings-wrap")&&!y||getComputedStyle(b).visibility==="hidden")continue;let S=Jp(b);b.id==="panel"&&b.classList.contains("closed")&&(S[1]=f-pc()),b.matches(".sheet")?(Cn?b.offsetWidth>l*.6?(S[0]=0,S[2]=l):(S[1]=0,S[2]=l):S[0]=S[1]=0,S[3]=f):(S[0]<16&&(S[0]=0),l-S[2]<16&&(S[2]=l),S[1]<16&&(S[1]=0),f-S[3]<16&&(S[3]=f)),(b.matches(".sheet")||Cn&&b.matches(".settings-wrap"))&&S.push(1),vt.push(S)}}function Mo(){ht=!0,Mo.t||(ct=!0),clearTimeout(Mo.t),Mo.t=setTimeout(()=>{Mo.t=0,ht=ct=!0},520)}{let l=new MutationObserver(Mo),f=window.ResizeObserver&&new ResizeObserver(Mo);l.observe(document.body,{attributes:!0,attributeFilter:["class"]});for(let y of Ri(Zp))l.observe(y,{attributes:!0,attributeFilter:["class","hidden"]}),f?.observe(y)}function Lx(l,f){let y=l.pos;if(y&&y.ox===f.ox&&y.oy===f.oy&&y.len===f.len&&y.ang===f.ang)return;l.pos=f;let b=l.el.style;b.setProperty("--dx",f.ox+"px"),b.setProperty("--dy",f.oy+"px"),b.setProperty("--len",f.len+"px"),b.setProperty("--ang",f.ang+"deg")}let Ix=l=>({ox:0,oy:-l.stem,len:l.stem,ang:-90});function Dx(l,f=!1){J++;let y=!1;it.length=0;let b=Ct("#layer-labels").checked,S=[],R=innerWidth,D=innerHeight,O=ue.position,z=xp??(Cn?28:60);b&&!l&&ht&&Px();let I=l||(b?vt:[]),Y=I.filter(B=>B[4]),X=I.filter(B=>!B[4]),W=!Ct("#panel").classList.contains("closed")&&!Ct("#tab-places").hidden,tt=document.body.classList.contains("route-on");for(let B of J1){let at=B.label.position,yt=Math.hypot(at.x-O.x,at.y-O.y,at.z-O.z),st=B===Oi?2:B.trip?Math.max(1,B.tier||0):B.tier||0,xt=b&&Mp(B)&&(!tt||B===Oi)&&(yt<B.limit||B===Oi||B.trip||B.hall&&B.parent===Oi&&yt<900)&&(B.road||B.hall||B.featured||B===Oi||!W||bx(B,Ko)),ft=0,ot=0;if(xt){ol.copy(at).project(ue),ft=(ol.x+1)*R/2,ot=(1-ol.y)*D/2;let At=B.labelWidth/2,Ce=ot-B.labelHeight;if(ol.z>1||ol.z<0||(st?ft<4||ft>R-4||ot<4||ot>D-8:ft<At+4||ft>R-At-4||Ce<4||ot>D-18))xt=!1;else if(st){for(let Dt of st>1?Y:I)if(ft>Dt[0]&&ft<Dt[2]&&ot>Dt[1]&&ot<Dt[3]){xt=!1;break}}else for(let Dt of I)if(ft-At<Dt[2]&&ft+At>Dt[0]&&Ce<Dt[3]&&ot+4>Dt[1]){xt=!1;break}}if(xt&&!B.road&&!B.featured){let At=st?$p(B,B.occ?0:10,150):$p(B);At!==B.occ?(B.occN=(B.occN||0)+1,B.occ===void 0||B.occN>=2?(B.occ=At,B.occN=0):y=!0):B.occN=0,B.occ&&(xt=!1)}S.push({p:B,dist:yt,x:ft,y:ot,v:xt,tier:st})}S.sort((B,at)=>!!at.p.featured-!!B.p.featured||(at.p===Oi)-(B.p===Oi)||at.tier-B.tier||B.p.p-at.p.p||B.dist-at.dist),jl=0;let q=(B,at)=>Math.max(0,Math.min(B[2],at[2])-Math.max(B[0],at[0]))*Math.max(0,Math.min(B[3],at[3])-Math.max(B[1],at[1])),rt=(B,at,yt)=>B>yt[0]&&B<yt[2]&&at>yt[1]&&at<yt[3],dt=(B,at,yt,st,xt)=>{let ft=0,ot=1,At=yt-B,Ce=st-at;for(let[Dt,he]of[[-At,B-xt[0]],[At,xt[2]-B],[-Ce,at-xt[1]],[Ce,xt[3]-at]])if(Dt){let Rt=he/Dt;if(Dt<0){if(Rt>ot)return!1;Rt>ft&&(ft=Rt)}else{if(Rt<ft)return!1;Rt<ot&&(ot=Rt)}}else if(he<0)return!1;return ot-ft>.02},It=(B,at)=>{let yt=(st,xt,ft)=>(xt[0]-st[0])*(ft[1]-st[1])-(xt[1]-st[1])*(ft[0]-st[0]);return yt(B[0],B[1],at[0])*yt(B[0],B[1],at[1])<0&&yt(at[0],at[1],B[0])*yt(at[0],at[1],B[1])<0},lt=[],Nt=[],Xt=S.filter(B=>B.v&&B.tier).map(B=>[B.x,B.y,B.p]),bt=0;for(let B of S){let at=null;if(B.v){let yt=B.p,st=yt.labelWidth/2,xt=yt.labelHeight-yt.stem,ft=[B.x,B.y],ot=(At,Ce)=>{let Dt=[B.x+At-st,B.y+Ce-xt,B.x+At+st,B.y+Ce],he=ri(B.x,Dt[0],Dt[2]),Rt=ri(B.y,Dt[1],Dt[3]),qt=Math.hypot(he-B.x,Rt-B.y);return{ox:Math.round(At*2)/2,oy:Math.round(Ce*2)/2,len:qt<3?0:Math.round(qt*2)/2,ang:Math.round(Math.atan2(Rt-B.y,he-B.x)*180/Math.PI),r:Dt,t:[he,Rt]}};if(B.tier){let At=[ot(0,-yt.stem)],Ce=yt.pos;Ce&&At.push(ot(Ce.ox,Ce.oy));let Dt=wt=>{let Ft=Math.max(0,2-wt.r[0])+Math.min(0,R-2-wt.r[2]),et=Math.max(0,2-wt.r[1])+Math.min(0,D-2-wt.r[3]);return Ft||et?ot(wt.ox+Ft,wt.oy+et):null},he=X.some(wt=>rt(B.x,B.y,wt)),Rt=he?280:190,qt=yt.featured?7:4;for(let wt of he?[10,26,48,76,110,150,200,250]:[10,26,48,76,110,150])for(let Ft=0;Ft<12;Ft++){let et=(Ft*30-90)*Math.PI/180,Vt=Math.cos(et),me=Math.sin(et),se=Math.min(Math.abs(Vt)>.001?st/Math.abs(Vt):1e9,Math.abs(me)>.001?xt/2/Math.abs(me):1e9),Ne=ot(Vt*(wt+se),me*(wt+se)+xt/2);At.push(Ne);let Ke=Dt(Ne);Ke&&At.push(Ke)}for(let wt of X)if(!(Math.max(wt[0]-B.x,B.x-wt[2],wt[1]-B.y,B.y-wt[3])>40))for(let et of[ot(0,wt[3]+4+xt-B.y),ot(0,wt[1]-4-B.y),ot(wt[0]-4-st-B.x,xt/2),ot(wt[2]+4+st-B.x,xt/2)]){At.push(et);let Vt=Dt(et);Vt&&At.push(Vt)}let _e=null,ve=1/0,Z=null,Et=1/0;for(let wt of At){let Ft=wt.r;if(Ft[0]<1||Ft[2]>R-1||Ft[1]<1||Ft[3]>D-1||wt.len>Rt)continue;let et=.8*Math.max(0,wt.len-yt.stem);if(Ce){let Ne=Math.hypot(wt.ox-Ce.ox,wt.oy-Ce.oy);et+=f?1.2*Ne+4*Math.max(0,Ne-70):Ne<2?-2:0}if(et>=ve)continue;let Vt=[Ft[0]-2,Ft[1]-2,Ft[2]+2,Ft[3]+2],me=0;for(let Ne of I)me+=4*q(Ft,Ne);for(let Ne of lt)me+=4*q(Vt,Ne);for(let[Ne,Ke,en]of Xt)(en!==yt?rt(Ne,Ke,[Vt[0]-3,Vt[1]-3,Vt[2]+3,Vt[3]+3]):wt!==At[0]&&rt(Ne,Ke,[Vt[0]-qt,Vt[1]-qt,Vt[2]+qt,Vt[3]+qt]))&&(me+=en===yt?3e3:1500);for(let[Ne,Ke]of Nt)dt(Ne[0],Ne[1],Ke[0],Ke[1],[Ft[0]+3,Ft[1]+3,Ft[2]-3,Ft[3]-3])&&(me+=1200);if(B.tier<2&&me||me+et>=ve)continue;if(wt.len){let[Ne,Ke]=wt.t;for(let en of lt)dt(B.x,B.y,Ne,Ke,[en[0]+3,en[1]+3,en[2]-3,en[3]-3])&&(et+=1200);for(let en of Nt)It([ft,wt.t],en)&&(et+=600);for(let en of X)!rt(B.x,B.y,en)&&dt(B.x,B.y,Ne,Ke,[en[0]-4,en[1]-4,en[2]+4,en[3]+4])&&(et+=900)}let se=me+et;if(se<ve&&(ve=se,_e=wt),!me&&se<Et&&(Et=se,Z=wt),se<=0)break}at=B.tier>1?_e||At[0]:Z,at?(lt.push([at.r[0]-2,at.r[1]-2,at.r[2]+2,at.r[3]+2]),at.len&&Nt.push([ft,at.t]),jl++):B.v=!1}else{let At=[B.x-st-2,B.y-yt.labelHeight-2,B.x+st+2,B.y+4];bt>=z||lt.some(Ce=>q(At,Ce))||Xt.some(([Ce,Dt])=>rt(Ce,Dt,At))||Nt.some(([Ce,Dt])=>dt(Ce[0],Ce[1],Dt[0],Dt[1],At))?B.v=!1:(lt.push(At),bt++,jl++)}}Lx(B.p,at||Ix(B.p)),B.v?(B.p.label.parent||Ot.add(B.p.label),B.p.label.visible=!0,it.push(B.p.label)):B.p.label.parent&&Ot.remove(B.p.label)}return y}function Ux(){K1(),E.children=it.filter(f=>f.parent).concat(li?.labelObjects||[],zr),C.render(E,ue);let l=+ea.style.zIndex||0;for(let f of li?.labelObjects||[])if(f.element.classList.contains("named")){let y=1e3+(+f.element.style.zIndex||0);f.element.style.zIndex=y,l=Math.max(l,y+1)}ea.style.zIndex=l,Bt++}let al=0,jp=0,Wu=0,gc=!1,Gr=0,bo=0,ll=0,Os=[],cl=16.7,So=0,Xu=0,qu=!0,Yu=!0,Kp=0,Qp=0,tm=0,em=new Un,nm=new Un,im=new V,sm=new _s;for(let l of["pointerdown","pointermove","wheel","keydown","input","change","click"])addEventListener(l,f=>{Wu=performance.now(),l!=="pointermove"&&!na.contains(f.target)&&(cr=null),["keydown","input","change","click"].includes(l)&&(ct=!0)},{capture:!0,passive:!0});function xc(l){bo=l,Gr=performance.now()+3e3,Os=[]}function yc(l,f){l=Math.max(0,Math.min(Qd,l));let y=fi,b=Mr;fi=l,Mr=f==="emergency",(l!==y||Mr!==b)&&gp()}function rm(l,f){if(l.action==="resolution-down"||l.action==="resolution-up")return Q(!1,f),!0;if(l.action==="tier-down"){if(qu=!1,fi>0)yc(bo===2&&fi>ll?ll:fi-1,"slow");else if(!Mr)yc(0,"emergency");else return!1;return vr.set("autoTier",fi),!0}return!1}function Nx(l,f){if(!(f-P<500)){if(Gr){if(f<Gr-2200||(Os.push(Math.min(l,250)),f<Gr||Os.length<12))return;let y=M.observe(Os,f);if(cl=y.mean,So=0,rm(y,f)){xc(bo===2&&fi>ll?2:1);return}if(Gr=0,Os=[],Xu=f+3e3,bo===1&&qu&&y.fast&&M.limit===M.ceiling&&fi<Qd&&!Mr){qu=!1,ll=fi,yc(fi+1,"probe"),xc(2);return}bo===2&&y.mean>22&&yc(ll,"probe-revert"),bo=0,vr.set("autoTier",fi);return}if(cl=So?cl+(Math.min(l,250)-cl)*.05:Math.min(l,250),So++,Os.push(Math.min(l,250)),Os.length>240&&Os.shift(),f>Xu&&So>45){let y=M.observe(Os,f);rm(y,f),So=0,Os=[],Xu=f+3e3}}}document.addEventListener("visibilitychange",()=>{document.hidden&&(cr=null),al=0,gc=!1,Os=[],So=0,ct=!0,!document.hidden&&Gr&&xc(bo)});function om(l){if(requestAnimationFrame(om),document.hidden){al=0;return}let f=al?l-al:16.7;al=l;for(let Y of bp)Y(l,f);Ei.update(l);let y=Se.update(),b=Hr.x!==Vr.x||Hr.y!==Vr.y;if(b){let Y=Br?1:1-Math.pow(.86,f/16.7);for(let X of["x","y"])Hr[X]+=(Vr[X]-Hr[X])*Y,Math.abs(Hr[X]-Vr[X])<.4&&(Hr[X]=Vr[X]);Gu()}let S=rr&&!Gr&&!Ei.active&&!y&&!b&&!li?.previewing&&l-Wu>1500;if(S&&!ct&&!tc&&l-jp<(l-Wu>8e3?98:48)){gc=!1;return}gc&&!S?Nx(f,l):Gr||(Os=[],So=0),gc=!0,jp=l,Q(S,l),tm++;for(let Y of yu){let X=Br?Y.phase:Y.kind==="funicular"?(Math.sin(l/16e3)*.5+.5)*.96+.02:(l/14e4+Y.phase)%1,W=Y.curve.getPoint(X);Y.g.position.copy(W),Y.kind==="cable"&&(Y.g.position.y-=5.5);let tt=Y.curve.getTangent(X);Y.g.rotation.y=Math.atan2(-tt.z,tt.x)}let R=ue.position.distanceTo(Se.target),D=Fr[fi];for(let Y of an)Y.visible=R<D.landmarkDist;for(let Y of _u)Y.update(R);for(let Y of Ja)Y.trunk&&(Y.trunk.visible=R<D.trunkDist);for(let Y of Si)Y.visible=R<D.detailDist;if(po){let Y=ue.position.distanceTo(po.position),X=ri(Y/160,1,26);po.scale.setScalar(X),po.rotation.y=l/1400;let W=Sr;W?.label&&(W.label.position.y=(po.userData.base+po.userData.head*X)*zt.scale.y+2*X)}ue.updateMatrixWorld();let O=!em.equals(ue.matrixWorld)||!nm.equals(ue.projectionMatrix);O&&(Yu=!0);let z=ct||Yu&&l-Kp>=110;if(z){let Y=ue.position.distanceTo(im)>Math.max(.02,ue.position.distanceTo(Se.target)*4e-4)||sm.angleTo(ue.quaternion)>4e-4;im.copy(ue.position),sm.copy(ue.quaternion),Yu=Dx(null,Y)||Y,Kp=l}if(z||O&&l-Qp>=110){Qp=l;let Y=Se.target;Te.target.position.copy(Y),Te.position.set(Y.x-1200,Y.y+2100,Y.z-1300),Ct("#north-arrow").style.transform=`rotate(${-ec()}deg)`,Ct("#scene-status").textContent=R<350?"\u5EFA\u7B51\u8FD1\u666F \xB7 \u7EC6\u90E8\u590D\u539F":R<2100?"\u4E5D\u534E\u5C71\u8857\u533A \xB7 \u62D6\u52A8\u73AF\u770B":pE.matches?"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u53CC\u6307\u7F29\u653E";let X=R*2*Math.tan(43*Math.PI/360)/innerHeight*80;Ct("#scale-line").textContent=X>1e3?`${(X/1e3).toFixed(1)} km`:`${Math.round(X/10)*10||5} m`}Gt(),g.render(Ot,ue);let I=li?.updateLabels(l);(O||z||I||tc)&&Ux(),ct=tc=!1,em.copy(ue.matrixWorld),nm.copy(ue.projectionMatrix),++V1===30&&console.info("Map verification",JSON.stringify(window.mapDiagnostics))}function Ox(){let l=Ct("#map-hint");if(vr.get("hintSeen")||document.body.classList.contains("map-chrome-hidden"))return;vr.set("hintSeen","1"),$o(l);let f=()=>{fo(l,260),removeEventListener("pointerdown",f,!0)};setTimeout(f,7e3),addEventListener("pointerdown",f,!0)}ta=!0,gp(),xc(1),Ct("#loading").classList.add("done"),setTimeout(()=>{Ct("#loading").hidden=!0,Ox()},700),requestAnimationFrame(om),window.mapDiagnostics={version:e.version,buildings:e.stats.buildings,places:Ds.length,businesses:e.stats.businesses,trees:Yl.length,bamboo:mu.length,roads:e.roads.length,coordinateSystem:e.geo.crs,randomHouses:0,detailModel:"mapped footprints + area-rule facades; only \u5C45\u4E4B\u6797 named among businesses",signs:0,lanterns:ds.length,get drawCalls(){return g.info.render.calls},get frames(){return g.info.render.frame},get pixelRatio(){return g.getPixelRatio()},get quality(){return Fr[fi].name+(Mr?"-":"")},get tier(){return fi},get frameMs(){return Math.round(cl*10)/10},get triangles(){return g.info.render.triangles},get visibleLabels(){return jl},get resolutionLimit(){return M.limit},get idleResolution(){return L},get spatialMode(){return _u.some(l=>l.near)?"near":"far"},get labelPasses(){return Bt},get labelSelections(){return J},get labelCovers(){return vt.map(l=>l.map(Math.round))},get coverMeasures(){return Kt},get animationUpdates(){return tm}}}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
