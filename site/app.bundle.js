var $r=i=>String(i??"").normalize("NFKC").toLowerCase().replace(/[\s()（）·.,，。\-_/]+/g,""),Tm=[["toilet",["\u516C\u5171\u5395\u6240","\u516C\u5395","\u5395\u6240","\u536B\u751F\u95F4","\u6D17\u624B\u95F4","wc"],i=>i.k==="\u516C\u5171\u5395\u6240"],["cable",["\u7D22\u9053","\u7F06\u8F66"],i=>i.category==="transport"&&/索道|缆车/.test(i.n)||i.k==="cable-car"],["bus",["\u666F\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u8F66\u7AD9","\u516C\u4EA4\u7AD9","\u5BA2\u8FD0\u7AD9","\u5DF4\u58EB\u7AD9","\u4E58\u8F66\u5904","\u8F66\u7AD9"],i=>i.category==="transport"&&/bus/.test(i.k)],["visitor",["\u6E38\u5BA2\u670D\u52A1\u5206\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3","\u6E38\u5BA2\u4E2D\u5FC3","\u6E38\u5BA2\u670D\u52A1\u7AD9"],i=>i.k==="\u6E38\u5BA2\u670D\u52A1\u4E2D\u5FC3"],["ticket",["\u552E\u7968\u5904","\u552E\u7968\u70B9","\u552E\u7968\u4EAD","\u7968\u52A1"],i=>/售票/.test([i.n,...i.aliases||[]].join(" "))],["parking",["\u505C\u8F66\u573A","\u505C\u8F66\u5904","\u505C\u8F66\u4F4D","\u505C\u8F66"],i=>i.category==="service"&&/停车场|car park/.test(i.k)],["temple",["\u5BFA\u5E99","\u5BFA\u9662"],i=>i.category==="temple"],["hotel",["\u4F4F\u5BBF","\u9152\u5E97","\u65C5\u9986","\u65C5\u5E97"],i=>i.category==="hotel"],["guesthouse",["\u6C11\u5BBF","\u5BA2\u6808"],i=>i.category==="hotel"&&/民宿|客栈/.test(i.n+(i.k||""))],["sight",["\u666F\u70B9","\u666F\u89C2"],i=>["sight","nature"].includes(i.category)],["nature",["\u81EA\u7136\u666F\u89C2","\u5C71\u6C34\u666F\u89C2","\u5C71\u6C34"],i=>i.category==="nature"],["village",["\u6751\u843D","\u6751\u5E84","\u5730\u540D","\u793E\u533A"],i=>i.category==="village"],["service",["\u516C\u5171\u8BBE\u65BD","\u516C\u5171\u670D\u52A1"],i=>["service","transport"].includes(i.category)],["transport",["\u4EA4\u901A","\u4EA4\u901A\u8BBE\u65BD"],i=>i.category==="transport"]],sy=Tm.flatMap(([i,t])=>t.map(e=>({term:$r(e),id:i}))).sort((i,t)=>t.term.length-i.term.length);function ry(i){let t=[];for(let e of String(i??"").normalize("NFKC").toLowerCase().trim().split(/\s+/)){let n=$r(e),s="";for(;n;){let r=sy.find(a=>n.startsWith(a.term));r?(s&&t.push({text:s}),s="",t.push({group:r.id}),n=n.slice(r.term.length)):(s+=n[0],n=n.slice(1))}s&&t.push({text:s})}return t}function Am(i){let t=new Set,e=[];for(let a of i){if(!a.n||!Number.isFinite(a.x)||!Number.isFinite(a.z))continue;let o=a.placeId||a.n;if(t.has(o))continue;t.add(o);let c=[a.n,a.displayName].filter(Boolean).map($r),h=[a.shortName,...a.aliases||[],a.viewing?.name].filter(Boolean).map($r),f=[...c,...h,a.address,a.zone,a.k].filter(Boolean).map($r),p=new Set(Tm.filter(([,,x])=>x(a)).map(([x])=>x));e.push({place:a,names:c,aliases:h,texts:f,groups:p})}let n=null,s=new Map;function r(a){let o=String(a??"");if(o===n||(n=o,s=new Map,o.length>200))return s;let c=$r(a),h=ry(a);for(let f of e){let p=-1;if(!String(a??"").trim())p=0;else if(!c)p=-1;else if(f.names.includes(c))p=1e3;else if(f.aliases.includes(c))p=900;else if(h.length&&h.every(x=>x.group?f.groups.has(x.group):f.texts.some(m=>m.includes(x.text)))){let x=h.filter(m=>m.text);p=f.names.some(m=>m.startsWith(c))?800:f.names.some(m=>m.includes(c))?700:f.aliases.some(m=>m.includes(c))?600:x.some(m=>f.names.some(_=>_.includes(m.text)))?500:x.some(m=>f.aliases.some(_=>_.includes(m.text)))?400:200}s.set(f.place,p)}return s}return{score(a,o){return r(o).get(a)??-1},search(a,{accept:o=()=>!0}={}){let c=r(a);return e.filter(h=>c.get(h.place)>=0&&o(h.place)).sort((h,f)=>c.get(f.place)-c.get(h.place)||(f.place.featured?1:0)-(h.place.featured?1:0)||(h.place.p??99)-(f.place.p??99)||h.place.n.localeCompare(f.place.n,"zh-CN")).map(h=>h.place)}}}function Rm(i,t,{delay:e=90}={}){let n=!1,s,r=()=>{clearTimeout(s),s=void 0},a=()=>{r(),n||t(i.value.trim())},o=f=>{r(),!(n||f?.isComposing)&&(s=setTimeout(a,e))},c=()=>{n=!0,r()},h=()=>{n=!1,o()};return i.addEventListener("input",o),i.addEventListener("compositionstart",c),i.addEventListener("compositionend",h),{flush:a,destroy(){r(),i.removeEventListener("input",o),i.removeEventListener("compositionstart",c),i.removeEventListener("compositionend",h)}}}function Cm(i){let t=1/0,e=-1/0;for(let n=0;n<i.length;n++)i[n]<t&&(t=i[n]),i[n]>e&&(e=i[n]);return{min:t,max:e}}var Pm={"\u516C\u5395\uFF08\u4E09\u89D2\u6D32\u8F66\u7AD9\u505C\u8F66\u573A\u65C1\uFF09":609946470,"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":609892484,"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":609980796,"\u516C\u5171\u5395\u6240(AH-CIZ-0666)":609909660},oy={"\u516C\u5395\uFF08\u4E1C\u5D16\u5BBE\u9986\u9644\u8FD1\uFF09":"facility:toilet-dongya","\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09":"facility:toilet-huxingshan",\u864E\u5F62\u5C71\u8F66\u7AD9:"transport:huxingshan-station"},gl=i=>oy[i]||`place:${i}`,Lm="\u4E1A\u4E3B\u6307\u8BA4 \xB7 \u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E";function Im(i){i.places.some(e=>e.n==="\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09")||i.places.push({n:"\u516C\u5395\uFF08\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1\uFF09",shortName:"\u516C\u5395",category:"service",k:"\u516C\u5171\u5395\u6240",p:3,zone:"\u4E5D\u534E\u8857\uFF08\u9547\u533A\uFF09",x:-1424,z:-17,lon:117.8115+-1424/95950,lat:30.482- -17/110900,address:"\u864E\u5F62\u5C71\u8F66\u7AD9\u65C1",quality:"owner_reported",src:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09",sources:[{name:"\u4E1A\u4E3B\u6307\u8BA4\uFF082026-10-01\uFF09\uFF0C\u4F4D\u7F6E\u6309\u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u72EC\u7ACB\u6838\u5B9E",url:""}],sourceFamilies:["owner"],coordinateMethod:"\u6A21\u578B\u5E73\u9762\u5750\u6807\u6309\u9879\u76EE\u6295\u5F71\u6362\u7B97\u4E3A\u8FD1\u4F3C WGS84",modelQuality:"schematic",note:"\u8BBE\u65BD\u7531\u4E1A\u4E3B\u6307\u8BA4\uFF1B\u4F4D\u7F6E\u53CA\u5F53\u524D\u5F00\u653E\u72B6\u6001\u672A\u72EC\u7ACB\u6838\u5B9E\u3002",searchable:!0});let t=i.places.find(e=>e.n==="\u864E\u5F62\u5C71\u8F66\u7AD9");t&&(t.aliases=[...new Set([...t.aliases||[],"\u864E\u5F62\u5C71\u8F66\u7AD9\u552E\u7968\u5904","\u864E\u5F62\u5C71\u552E\u7968\u5904"])]);for(let e of i.places)e.placeId=gl(e.n);return i.places}function Dm(i,t,e){for(let n=i;n;n=n.parent){if(n.userData?.placeId)return t.get(n.userData.placeId);if(n.userData?.landmark&&e.has(n.userData.landmark))return e.get(n.userData.landmark)}}function Um(i,t){if(i?.style==="temple")for(let e of[i.name,i.precinct,i.templeGuess]){let n=t.get(e);if(n?.category==="temple")return n}}function Nm(i,t,e,n){for(let s=i;s;s=s.parent){if(s.userData?.buildingId)return n.get(s.userData.buildingId);let r=s.userData?.triangleIds?.[t];if(r!==void 0)return e[r]}}var Go={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Wo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ay=0,Om=1,ly=2;var _g=1,Ud=2,Lr=3,ro=0,ys=1,_n=2;var no=0,Da=1,Fm=2,Bm=3,zm=4,cy=5,Lo=100,hy=101,uy=102,km=103,Hm=104,fy=200,dy=201,py=202,my=203,Wf=204,Xf=205,gy=206,xy=207,yy=208,_y=209,vy=210,by=211,My=212,Sy=213,Ey=214,wy=0,Ty=1,Ay=2,ih=3,Ry=4,Cy=5,Py=6,Ly=7,Nd=0,Iy=1,Dy=2,io=0,Uy=1,Ny=2,Oy=3,Od=4,Fy=5,By=6;var vg=300,Oa=301,Fa=302,qf=303,Yf=304,$h=306,oo=1e3,tr=1001,$f=1002,Ii=1003,Vm=1004;var hf=1005;var xs=1006,zy=1007;var Cl=1008;var so=1009,ky=1010,Hy=1011,Fd=1012,bg=1013,to=1014,eo=1015,Pl=1016,Mg=1017,Sg=1018,Do=1020,Vy=1021,er=1023,Gy=1024,Wy=1025,Uo=1026,Ba=1027,Xy=1028,Eg=1029,qy=1030,wg=1031,Tg=1033,uf=33776,ff=33777,df=33778,pf=33779,Gm=35840,Wm=35841,Xm=35842,qm=35843,Ag=36196,Ym=37492,$m=37496,Zm=37808,Jm=37809,jm=37810,Km=37811,Qm=37812,t0=37813,e0=37814,n0=37815,i0=37816,s0=37817,r0=37818,o0=37819,a0=37820,l0=37821,mf=36492,c0=36494,h0=36495,Yy=36283,u0=36284,f0=36285,d0=36286;var sh=2300,rh=2301,gf=2302,p0=2400,m0=2401,g0=2402;var Rg=3e3,No=3001,$y=3200,Zy=3201,Zh=0,Jy=1,Xs="",Vn="srgb",Dr="srgb-linear",Bd="display-p3",Jh="display-p3-linear",oh="linear",li="srgb",ah="rec709",lh="p3";var fa=7680;var x0=519,jy=512,Ky=513,Qy=514,Cg=515,t_=516,e_=517,n_=518,i_=519,Zf=35044;var y0="300 es",Jf=1035,Ir=2e3,ch=2001,mr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ns=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_0=1234567,Sl=Math.PI/180,Ll=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ns[i&255]+ns[i>>8&255]+ns[i>>16&255]+ns[i>>24&255]+"-"+ns[t&255]+ns[t>>8&255]+"-"+ns[t>>16&15|64]+ns[t>>24&255]+"-"+ns[e&63|128]+ns[e>>8&255]+"-"+ns[e>>16&255]+ns[e>>24&255]+ns[n&255]+ns[n>>8&255]+ns[n>>16&255]+ns[n>>24&255]).toLowerCase()}function Di(i,t,e){return Math.max(t,Math.min(e,i))}function zd(i,t){return(i%t+t)%t}function s_(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function r_(i,t,e){return i!==t?(e-i)/(t-i):0}function El(i,t,e){return(1-e)*i+e*t}function o_(i,t,e,n){return El(i,t,1-Math.exp(-e*n))}function a_(i,t=1){return t-Math.abs(zd(i,t*2)-t)}function l_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function c_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function h_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function u_(i,t){return i+Math.random()*(t-i)}function f_(i){return i*(.5-Math.random())}function d_(i){i!==void 0&&(_0=i);let t=_0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function p_(i){return i*Sl}function m_(i){return i*Ll}function jf(i){return(i&i-1)===0&&i!==0}function g_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function x_(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),h=r((t+n)/2),f=a((t+n)/2),p=r((t-n)/2),x=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*f,c*p,c*x,o*h);break;case"YZY":i.set(c*x,o*f,c*p,o*h);break;case"ZXZ":i.set(c*p,c*x,o*f,o*h);break;case"XZX":i.set(o*f,c*_,c*m,o*h);break;case"YXY":i.set(c*m,o*f,c*_,o*h);break;case"ZYZ":i.set(c*_,c*m,o*f,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jh={DEG2RAD:Sl,RAD2DEG:Ll,generateUUID:pr,clamp:Di,euclideanModulo:zd,mapLinear:s_,inverseLerp:r_,lerp:El,damp:o_,pingpong:a_,smoothstep:l_,smootherstep:c_,randInt:h_,randFloat:u_,randFloatSpread:f_,seededRandom:d_,degToRad:p_,radToDeg:m_,isPowerOfTwo:jf,ceilPowerOfTwo:g_,floorPowerOfTwo:hh,setQuaternionFromProperEuler:x_,normalize:Yn,denormalize:dr},ue=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Di(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class i{constructor(t,e,n,s,r,a,o,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=c,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],f=n[4],p=n[7],x=n[2],m=n[5],_=n[8],v=s[0],d=s[3],g=s[6],w=s[1],b=s[4],P=s[7],R=s[2],A=s[5],O=s[8];return r[0]=a*v+o*w+c*R,r[3]=a*d+o*b+c*A,r[6]=a*g+o*P+c*O,r[1]=h*v+f*w+p*R,r[4]=h*d+f*b+p*A,r[7]=h*g+f*P+p*O,r[2]=x*v+m*w+_*R,r[5]=x*d+m*b+_*A,r[8]=x*g+m*P+_*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-n*r*f+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],p=f*a-o*h,x=o*c-f*r,m=h*r-a*c,_=e*p+n*x+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=p*v,t[1]=(s*h-f*n)*v,t[2]=(o*n-s*a)*v,t[3]=x*v,t[4]=(f*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*c-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xf.makeScale(t,e)),this}rotate(t){return this.premultiply(xf.makeRotation(-t)),this}translate(t,e){return this.premultiply(xf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xf=new Cn;function Pg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function uh(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function y_(){let i=uh("canvas");return i.style.display="block",i}var v0={};function wl(i){i in v0||(v0[i]=!0,console.warn(i))}var b0=new Cn().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),M0=new Cn().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rc={[Dr]:{transfer:oh,primaries:ah,toReference:i=>i,fromReference:i=>i},[Vn]:{transfer:li,primaries:ah,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Jh]:{transfer:oh,primaries:lh,toReference:i=>i.applyMatrix3(M0),fromReference:i=>i.applyMatrix3(b0)},[Bd]:{transfer:li,primaries:lh,toReference:i=>i.convertSRGBToLinear().applyMatrix3(M0),fromReference:i=>i.applyMatrix3(b0).convertLinearToSRGB()}},__=new Set([Dr,Jh]),$n={enabled:!0,_workingColorSpace:Dr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!__.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Rc[t].toReference,s=Rc[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Rc[i].primaries},getTransfer:function(i){return i===Xs?oh:Rc[i].transfer}};function Ua(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function yf(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var da,fh=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{da===void 0&&(da=uh("canvas")),da.width=t.width,da.height=t.height;let n=da.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=da}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=uh("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ua(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ua(e[n]/255)*255):e[n]=Ua(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},v_=0,dh=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=pr(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_f(s[a].image)):r.push(_f(s[a]))}else r=_f(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _f(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var b_=0,Ps=class i extends mr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=tr,s=tr,r=xs,a=Cl,o=er,c=so,h=i.DEFAULT_ANISOTROPY,f=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=pr(),this.name="",this.source=new dh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Cn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof f=="string"?this.colorSpace=f:(wl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=f===No?Vn:Xs),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case tr:t.x=t.x<0?0:1;break;case $f:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case tr:t.y=t.y<0?0:1;break;case $f:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return wl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Vn?No:Rg}set encoding(t){wl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===No?Vn:Xs}};Ps.DEFAULT_IMAGE=null;Ps.DEFAULT_MAPPING=vg;Ps.DEFAULT_ANISOTROPY=1;var Gn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],f=c[4],p=c[8],x=c[1],m=c[5],_=c[9],v=c[2],d=c[6],g=c[10];if(Math.abs(f-x)<.01&&Math.abs(p-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(f+x)<.1&&Math.abs(p+v)<.1&&Math.abs(_+d)<.1&&Math.abs(h+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,P=(m+1)/2,R=(g+1)/2,A=(f+x)/4,O=(p+v)/4,Z=(_+d)/4;return b>P&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=O/n):P>R?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=A/s,r=Z/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=O/r,s=Z/r),this.set(n,s,r,e),this}let w=Math.sqrt((d-_)*(d-_)+(p-v)*(p-v)+(x-f)*(x-f));return Math.abs(w)<.001&&(w=1),this.x=(d-_)/w,this.y=(p-v)/w,this.z=(x-f)/w,this.w=Math.acos((h+m+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kf=class extends mr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Gn(0,0,t,e),this.scissorTest=!1,this.viewport=new Gn(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(wl("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===No?Vn:Xs),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xs,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ps(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new dh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ur=class extends Kf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ph=class extends Ps{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qf=class extends Ps{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ii,this.minFilter=Ii,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _s=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],f=n[s+2],p=n[s+3],x=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=f,t[e+3]=p;return}if(o===1){t[e+0]=x,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(p!==v||c!==x||h!==m||f!==_){let d=1-o,g=c*x+h*m+f*_+p*v,w=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let R=Math.sqrt(b),A=Math.atan2(R,g*w);d=Math.sin(d*A)/R,o=Math.sin(o*A)/R}let P=o*w;if(c=c*d+x*P,h=h*d+m*P,f=f*d+_*P,p=p*d+v*P,d===1-o){let R=1/Math.sqrt(c*c+h*h+f*f+p*p);c*=R,h*=R,f*=R,p*=R}}t[e]=c,t[e+1]=h,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],f=n[s+3],p=r[a],x=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+f*p+c*m-h*x,t[e+1]=c*_+f*x+h*p-o*m,t[e+2]=h*_+f*m+o*x-c*p,t[e+3]=f*_-o*p-c*x-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),f=o(s/2),p=o(r/2),x=c(n/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=x*f*p+h*m*_,this._y=h*m*p-x*f*_,this._z=h*f*_+x*m*p,this._w=h*f*p-x*m*_;break;case"YXZ":this._x=x*f*p+h*m*_,this._y=h*m*p-x*f*_,this._z=h*f*_-x*m*p,this._w=h*f*p+x*m*_;break;case"ZXY":this._x=x*f*p-h*m*_,this._y=h*m*p+x*f*_,this._z=h*f*_+x*m*p,this._w=h*f*p-x*m*_;break;case"ZYX":this._x=x*f*p-h*m*_,this._y=h*m*p+x*f*_,this._z=h*f*_-x*m*p,this._w=h*f*p+x*m*_;break;case"YZX":this._x=x*f*p+h*m*_,this._y=h*m*p+x*f*_,this._z=h*f*_-x*m*p,this._w=h*f*p-x*m*_;break;case"XZY":this._x=x*f*p-h*m*_,this._y=h*m*p-x*f*_,this._z=h*f*_+x*m*p,this._w=h*f*p+x*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],f=e[6],p=e[10],x=n+o+p;if(x>0){let m=.5/Math.sqrt(x+1);this._w=.25/m,this._x=(f-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(f-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+f)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Di(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,f=e._w;return this._x=n*f+a*o+s*h-r*c,this._y=s*f+a*c+r*o-n*h,this._z=r*f+a*h+n*c-s*o,this._w=a*f-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),f=Math.atan2(h,o),p=Math.sin((1-e)*f)/h,x=Math.sin(e*f)/h;return this._w=a*p+this._w*x,this._x=n*p+this._x*x,this._y=s*p+this._y*x,this._z=r*p+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(S0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(S0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),f=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+c*h+a*p-o*f,this.y=n+c*f+o*h-r*p,this.z=s+c*p+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vf.copy(this).projectOnVector(t),this.sub(vf)}reflect(t){return this.sub(vf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Di(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vf=new W,S0=new _s,ss=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Js.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Js.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Js.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Js):Js.fromBufferAttribute(r,a),Js.applyMatrix4(t.matrixWorld),this.expandByPoint(Js);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cc.copy(n.boundingBox)),Cc.applyMatrix4(t.matrixWorld),this.union(Cc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Js),Js.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xl),Pc.subVectors(this.max,xl),pa.subVectors(t.a,xl),ma.subVectors(t.b,xl),ga.subVectors(t.c,xl),Zr.subVectors(ma,pa),Jr.subVectors(ga,ma),To.subVectors(pa,ga);let e=[0,-Zr.z,Zr.y,0,-Jr.z,Jr.y,0,-To.z,To.y,Zr.z,0,-Zr.x,Jr.z,0,-Jr.x,To.z,0,-To.x,-Zr.y,Zr.x,0,-Jr.y,Jr.x,0,-To.y,To.x,0];return!bf(e,pa,ma,ga,Pc)||(e=[1,0,0,0,1,0,0,0,1],!bf(e,pa,ma,ga,Pc))?!1:(Lc.crossVectors(Zr,Jr),e=[Lc.x,Lc.y,Lc.z],bf(e,pa,ma,ga,Pc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Js).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Js).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Tr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Tr=[new W,new W,new W,new W,new W,new W,new W,new W],Js=new W,Cc=new ss,pa=new W,ma=new W,ga=new W,Zr=new W,Jr=new W,To=new W,xl=new W,Pc=new W,Lc=new W,Ao=new W;function bf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ao.fromArray(i,r);let o=s.x*Math.abs(Ao.x)+s.y*Math.abs(Ao.y)+s.z*Math.abs(Ao.z),c=t.dot(Ao),h=e.dot(Ao),f=n.dot(Ao);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var M_=new ss,yl=new W,Mf=new W,vs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):M_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yl.subVectors(t,this.center);let e=yl.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(yl,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yl.copy(t.center).add(Mf)),this.expandByPoint(yl.copy(t.center).sub(Mf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ar=new W,Sf=new W,Ic=new W,jr=new W,Ef=new W,Dc=new W,wf=new W,Oo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ar.copy(this.origin).addScaledVector(this.direction,e),Ar.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sf.copy(t).add(e).multiplyScalar(.5),Ic.copy(e).sub(t).normalize(),jr.copy(this.origin).sub(Sf);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ic),o=jr.dot(this.direction),c=-jr.dot(Ic),h=jr.lengthSq(),f=Math.abs(1-a*a),p,x,m,_;if(f>0)if(p=a*c-o,x=a*o-c,_=r*f,p>=0)if(x>=-_)if(x<=_){let v=1/f;p*=v,x*=v,m=p*(p+a*x+2*o)+x*(a*p+x+2*c)+h}else x=r,p=Math.max(0,-(a*x+o)),m=-p*p+x*(x+2*c)+h;else x=-r,p=Math.max(0,-(a*x+o)),m=-p*p+x*(x+2*c)+h;else x<=-_?(p=Math.max(0,-(-a*r+o)),x=p>0?-r:Math.min(Math.max(-r,-c),r),m=-p*p+x*(x+2*c)+h):x<=_?(p=0,x=Math.min(Math.max(-r,-c),r),m=x*(x+2*c)+h):(p=Math.max(0,-(a*r+o)),x=p>0?r:Math.min(Math.max(-r,-c),r),m=-p*p+x*(x+2*c)+h);else x=a>0?-r:r,p=Math.max(0,-(a*x+o)),m=-p*p+x*(x+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Sf).addScaledVector(Ic,x),m}intersectSphere(t,e){Ar.subVectors(t.center,this.origin);let n=Ar.dot(this.direction),s=Ar.dot(Ar)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,x=this.origin;return h>=0?(n=(t.min.x-x.x)*h,s=(t.max.x-x.x)*h):(n=(t.max.x-x.x)*h,s=(t.min.x-x.x)*h),f>=0?(r=(t.min.y-x.y)*f,a=(t.max.y-x.y)*f):(r=(t.max.y-x.y)*f,a=(t.min.y-x.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-x.z)*p,c=(t.max.z-x.z)*p):(o=(t.max.z-x.z)*p,c=(t.min.z-x.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ar)!==null}intersectTriangle(t,e,n,s,r){Ef.subVectors(e,t),Dc.subVectors(n,t),wf.crossVectors(Ef,Dc);let a=this.direction.dot(wf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jr.subVectors(this.origin,t);let c=o*this.direction.dot(Dc.crossVectors(jr,Dc));if(c<0)return null;let h=o*this.direction.dot(Ef.cross(jr));if(h<0||c+h>a)return null;let f=-o*jr.dot(wf);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class i{constructor(t,e,n,s,r,a,o,c,h,f,p,x,m,_,v,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,f,p,x,m,_,v,d)}set(t,e,n,s,r,a,o,c,h,f,p,x,m,_,v,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=h,g[6]=f,g[10]=p,g[14]=x,g[3]=m,g[7]=_,g[11]=v,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/xa.setFromMatrixColumn(t,0).length(),r=1/xa.setFromMatrixColumn(t,1).length(),a=1/xa.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let x=a*f,m=a*p,_=o*f,v=o*p;e[0]=c*f,e[4]=-c*p,e[8]=h,e[1]=m+_*h,e[5]=x-v*h,e[9]=-o*c,e[2]=v-x*h,e[6]=_+m*h,e[10]=a*c}else if(t.order==="YXZ"){let x=c*f,m=c*p,_=h*f,v=h*p;e[0]=x+v*o,e[4]=_*o-m,e[8]=a*h,e[1]=a*p,e[5]=a*f,e[9]=-o,e[2]=m*o-_,e[6]=v+x*o,e[10]=a*c}else if(t.order==="ZXY"){let x=c*f,m=c*p,_=h*f,v=h*p;e[0]=x-v*o,e[4]=-a*p,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*f,e[9]=v-x*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let x=a*f,m=a*p,_=o*f,v=o*p;e[0]=c*f,e[4]=_*h-m,e[8]=x*h+v,e[1]=c*p,e[5]=v*h+x,e[9]=m*h-_,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let x=a*c,m=a*h,_=o*c,v=o*h;e[0]=c*f,e[4]=v-x*p,e[8]=_*p+m,e[1]=p,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=m*p+_,e[10]=x-v*p}else if(t.order==="XZY"){let x=a*c,m=a*h,_=o*c,v=o*h;e[0]=c*f,e[4]=-p,e[8]=h*f,e[1]=x*p+v,e[5]=a*f,e[9]=m*p-_,e[2]=_*p-m,e[6]=o*f,e[10]=v*p+x}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S_,t,E_)}lookAt(t,e,n){let s=this.elements;return Rs.subVectors(t,e),Rs.lengthSq()===0&&(Rs.z=1),Rs.normalize(),Kr.crossVectors(n,Rs),Kr.lengthSq()===0&&(Math.abs(n.z)===1?Rs.x+=1e-4:Rs.z+=1e-4,Rs.normalize(),Kr.crossVectors(n,Rs)),Kr.normalize(),Uc.crossVectors(Rs,Kr),s[0]=Kr.x,s[4]=Uc.x,s[8]=Rs.x,s[1]=Kr.y,s[5]=Uc.y,s[9]=Rs.y,s[2]=Kr.z,s[6]=Uc.z,s[10]=Rs.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],f=n[1],p=n[5],x=n[9],m=n[13],_=n[2],v=n[6],d=n[10],g=n[14],w=n[3],b=n[7],P=n[11],R=n[15],A=s[0],O=s[4],Z=s[8],C=s[12],L=s[1],j=s[5],G=s[9],Ut=s[13],K=s[2],ht=s[6],vt=s[10],Zt=s[14],zt=s[3],Vt=s[7],Ft=s[11],Jt=s[15];return r[0]=a*A+o*L+c*K+h*zt,r[4]=a*O+o*j+c*ht+h*Vt,r[8]=a*Z+o*G+c*vt+h*Ft,r[12]=a*C+o*Ut+c*Zt+h*Jt,r[1]=f*A+p*L+x*K+m*zt,r[5]=f*O+p*j+x*ht+m*Vt,r[9]=f*Z+p*G+x*vt+m*Ft,r[13]=f*C+p*Ut+x*Zt+m*Jt,r[2]=_*A+v*L+d*K+g*zt,r[6]=_*O+v*j+d*ht+g*Vt,r[10]=_*Z+v*G+d*vt+g*Ft,r[14]=_*C+v*Ut+d*Zt+g*Jt,r[3]=w*A+b*L+P*K+R*zt,r[7]=w*O+b*j+P*ht+R*Vt,r[11]=w*Z+b*G+P*vt+R*Ft,r[15]=w*C+b*Ut+P*Zt+R*Jt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],f=t[2],p=t[6],x=t[10],m=t[14],_=t[3],v=t[7],d=t[11],g=t[15];return _*(+r*c*p-s*h*p-r*o*x+n*h*x+s*o*m-n*c*m)+v*(+e*c*m-e*h*x+r*a*x-s*a*m+s*h*f-r*c*f)+d*(+e*h*p-e*o*m-r*a*p+n*a*m+r*o*f-n*h*f)+g*(-s*o*f-e*c*p+e*o*x+s*a*p-n*a*x+n*c*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],f=t[8],p=t[9],x=t[10],m=t[11],_=t[12],v=t[13],d=t[14],g=t[15],w=p*d*h-v*x*h+v*c*m-o*d*m-p*c*g+o*x*g,b=_*x*h-f*d*h-_*c*m+a*d*m+f*c*g-a*x*g,P=f*v*h-_*p*h+_*o*m-a*v*m-f*o*g+a*p*g,R=_*p*c-f*v*c-_*o*x+a*v*x+f*o*d-a*p*d,A=e*w+n*b+s*P+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/A;return t[0]=w*O,t[1]=(v*x*r-p*d*r-v*s*m+n*d*m+p*s*g-n*x*g)*O,t[2]=(o*d*r-v*c*r+v*s*h-n*d*h-o*s*g+n*c*g)*O,t[3]=(p*c*r-o*x*r-p*s*h+n*x*h+o*s*m-n*c*m)*O,t[4]=b*O,t[5]=(f*d*r-_*x*r+_*s*m-e*d*m-f*s*g+e*x*g)*O,t[6]=(_*c*r-a*d*r-_*s*h+e*d*h+a*s*g-e*c*g)*O,t[7]=(a*x*r-f*c*r+f*s*h-e*x*h-a*s*m+e*c*m)*O,t[8]=P*O,t[9]=(_*p*r-f*v*r-_*n*m+e*v*m+f*n*g-e*p*g)*O,t[10]=(a*v*r-_*o*r+_*n*h-e*v*h-a*n*g+e*o*g)*O,t[11]=(f*o*r-a*p*r-f*n*h+e*p*h+a*n*m-e*o*m)*O,t[12]=R*O,t[13]=(f*v*s-_*p*s+_*n*x-e*v*x-f*n*d+e*p*d)*O,t[14]=(_*o*s-a*v*s-_*n*c+e*v*c+a*n*d-e*o*d)*O,t[15]=(a*p*s-f*o*s+f*n*c-e*p*c-a*n*x+e*o*x)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,f=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,f*o+n,f*c-s*a,0,h*c-s*o,f*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,f=a+a,p=o+o,x=r*h,m=r*f,_=r*p,v=a*f,d=a*p,g=o*p,w=c*h,b=c*f,P=c*p,R=n.x,A=n.y,O=n.z;return s[0]=(1-(v+g))*R,s[1]=(m+P)*R,s[2]=(_-b)*R,s[3]=0,s[4]=(m-P)*A,s[5]=(1-(x+g))*A,s[6]=(d+w)*A,s[7]=0,s[8]=(_+b)*O,s[9]=(d-w)*O,s[10]=(1-(x+v))*O,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=xa.set(s[0],s[1],s[2]).length(),a=xa.set(s[4],s[5],s[6]).length(),o=xa.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],js.copy(this);let h=1/r,f=1/a,p=1/o;return js.elements[0]*=h,js.elements[1]*=h,js.elements[2]*=h,js.elements[4]*=f,js.elements[5]*=f,js.elements[6]*=f,js.elements[8]*=p,js.elements[9]*=p,js.elements[10]*=p,e.setFromRotationMatrix(js),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Ir){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),x=(n+s)/(n-s),m,_;if(o===Ir)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ch)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ir){let c=this.elements,h=1/(e-t),f=1/(n-s),p=1/(a-r),x=(e+t)*h,m=(n+s)*f,_,v;if(o===Ir)_=(a+r)*p,v=-2*p;else if(o===ch)_=r*p,v=-1*p;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-x,c[1]=0,c[5]=2*f,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},xa=new W,js=new Fn,S_=new W(0,0,0),E_=new W(1,1,1),Kr=new W,Uc=new W,Rs=new W,E0=new Fn,w0=new _s,mh=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],f=s[9],p=s[2],x=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Di(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(x,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Di(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Di(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Di(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(x,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Di(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Di(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(x,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return E0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(E0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return w0.setFromEuler(this),this.setFromQuaternion(w0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mh.DEFAULT_ORDER="XYZ";var Il=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},w_=0,T0=new W,ya=new _s,Rr=new Fn,Nc=new W,_l=new W,T_=new W,A_=new _s,A0=new W(1,0,0),R0=new W(0,1,0),C0=new W(0,0,1),R_={type:"added"},C_={type:"removed"},Mi=class i extends mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new mh,n=new _s,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fn},normalMatrix:{value:new Cn}}),this.matrix=new Fn,this.matrixWorld=new Fn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ya.setFromAxisAngle(t,e),this.quaternion.multiply(ya),this}rotateOnWorldAxis(t,e){return ya.setFromAxisAngle(t,e),this.quaternion.premultiply(ya),this}rotateX(t){return this.rotateOnAxis(A0,t)}rotateY(t){return this.rotateOnAxis(R0,t)}rotateZ(t){return this.rotateOnAxis(C0,t)}translateOnAxis(t,e){return T0.copy(t).applyQuaternion(this.quaternion),this.position.add(T0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(A0,t)}translateY(t){return this.translateOnAxis(R0,t)}translateZ(t){return this.translateOnAxis(C0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Nc.copy(t):Nc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_l.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rr.lookAt(_l,Nc,this.up):Rr.lookAt(Nc,_l,this.up),this.quaternion.setFromRotationMatrix(Rr),s&&(Rr.extractRotation(s.matrixWorld),ya.setFromRotationMatrix(Rr),this.quaternion.premultiply(ya.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(R_)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(C_)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rr),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,t,T_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_l,A_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let p=c[h];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),f=a(t.images),p=a(t.shapes),x=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),x.length>0&&(n.skeletons=x),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Mi.DEFAULT_UP=new W(0,1,0);Mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ks=new W,Cr=new W,Tf=new W,Pr=new W,_a=new W,va=new W,P0=new W,Af=new W,Rf=new W,Cf=new W,Oc=!1,Ca=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ks.subVectors(t,e),s.cross(Ks);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ks.subVectors(s,e),Cr.subVectors(n,e),Tf.subVectors(t,e);let a=Ks.dot(Ks),o=Ks.dot(Cr),c=Ks.dot(Tf),h=Cr.dot(Cr),f=Cr.dot(Tf),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let x=1/p,m=(h*c-o*f)*x,_=(a*f-o*c)*x;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pr)===null?!1:Pr.x>=0&&Pr.y>=0&&Pr.x+Pr.y<=1}static getUV(t,e,n,s,r,a,o,c){return Oc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oc=!0),this.getInterpolation(t,e,n,s,r,a,o,c)}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Pr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Pr.x),c.addScaledVector(a,Pr.y),c.addScaledVector(o,Pr.z),c)}static isFrontFacing(t,e,n,s){return Ks.subVectors(n,e),Cr.subVectors(t,e),Ks.cross(Cr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ks.subVectors(this.c,this.b),Cr.subVectors(this.a,this.b),Ks.cross(Cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Oc===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Oc=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_a.subVectors(s,n),va.subVectors(r,n),Af.subVectors(t,n);let c=_a.dot(Af),h=va.dot(Af);if(c<=0&&h<=0)return e.copy(n);Rf.subVectors(t,s);let f=_a.dot(Rf),p=va.dot(Rf);if(f>=0&&p<=f)return e.copy(s);let x=c*p-f*h;if(x<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(_a,a);Cf.subVectors(t,r);let m=_a.dot(Cf),_=va.dot(Cf);if(_>=0&&m<=_)return e.copy(r);let v=m*h-c*_;if(v<=0&&h>=0&&_<=0)return o=h/(h-_),e.copy(n).addScaledVector(va,o);let d=f*_-m*p;if(d<=0&&p-f>=0&&m-_>=0)return P0.subVectors(r,s),o=(p-f)/(p-f+(m-_)),e.copy(s).addScaledVector(P0,o);let g=1/(d+v+x);return a=v*g,o=x*g,e.copy(n).addScaledVector(_a,a).addScaledVector(va,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qr={h:0,s:0,l:0},Fc={h:0,s:0,l:0};function Pf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var mn=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$n.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$n.workingColorSpace){return this.r=t,this.g=e,this.b=n,$n.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$n.workingColorSpace){if(t=zd(t,1),e=Di(e,0,1),n=Di(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Pf(a,r,t+1/3),this.g=Pf(a,r,t),this.b=Pf(a,r,t-1/3)}return $n.toWorkingColorSpace(this,s),this}setStyle(t,e=Vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Vn){let n=Lg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ua(t.r),this.g=Ua(t.g),this.b=Ua(t.b),this}copyLinearToSRGB(t){return this.r=yf(t.r),this.g=yf(t.g),this.b=yf(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Vn){return $n.fromWorkingColorSpace(is.copy(this),t),Math.round(Di(is.r*255,0,255))*65536+Math.round(Di(is.g*255,0,255))*256+Math.round(Di(is.b*255,0,255))}getHexString(t=Vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$n.workingColorSpace){$n.fromWorkingColorSpace(is.copy(this),e);let n=is.r,s=is.g,r=is.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let p=a-o;switch(h=f<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=h,t.l=f,t}getRGB(t,e=$n.workingColorSpace){return $n.fromWorkingColorSpace(is.copy(this),e),t.r=is.r,t.g=is.g,t.b=is.b,t}getStyle(t=Vn){$n.fromWorkingColorSpace(is.copy(this),t);let e=is.r,n=is.g,s=is.b;return t!==Vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qr),this.setHSL(Qr.h+t,Qr.s+e,Qr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qr),t.getHSL(Fc);let n=El(Qr.h,Fc.h,e),s=El(Qr.s,Fc.s,e),r=El(Qr.l,Fc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},is=new mn;mn.NAMES=Lg;var P_=0,gr=class extends mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=Da,this.side=ro,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wf,this.blendDst=Xf,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mn(0,0,0),this.blendAlpha=0,this.depthFunc=ih,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=x0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Da&&(n.blending=this.blending),this.side!==ro&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wf&&(n.blendSrc=this.blendSrc),this.blendDst!==Xf&&(n.blendDst=this.blendDst),this.blendEquation!==Lo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ih&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==x0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fa&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fa&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fa&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ds=class extends gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pi=new W,Bc=new ue,Kn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=eo,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bc.fromBufferAttribute(this,e),Bc.applyMatrix3(t),this.setXY(e,Bc.x,Bc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyMatrix3(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyMatrix4(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.applyNormalMatrix(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pi.fromBufferAttribute(this,e),Pi.transformDirection(t),this.setXYZ(e,Pi.x,Pi.y,Pi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Yn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Yn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),s=Yn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),s=Yn(s,this.array),r=Yn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zf&&(t.usage=this.usage),t}};var gh=class extends Kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xh=class extends Kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var nn=class extends Kn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var L_=0,Ws=new Fn,Lf=new Mi,ba=new W,Cs=new ss,vl=new ss,Gi=new W,In=class i extends mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pg(t)?xh:gh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Cn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ws.makeRotationFromQuaternion(t),this.applyMatrix4(Ws),this}rotateX(t){return Ws.makeRotationX(t),this.applyMatrix4(Ws),this}rotateY(t){return Ws.makeRotationY(t),this.applyMatrix4(Ws),this}rotateZ(t){return Ws.makeRotationZ(t),this.applyMatrix4(Ws),this}translate(t,e,n){return Ws.makeTranslation(t,e,n),this.applyMatrix4(Ws),this}scale(t,e,n){return Ws.makeScale(t,e,n),this.applyMatrix4(Ws),this}lookAt(t){return Lf.lookAt(t),Lf.updateMatrix(),this.applyMatrix4(Lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new nn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cs.setFromBufferAttribute(r),this.morphTargetsRelative?(Gi.addVectors(this.boundingBox.min,Cs.min),this.boundingBox.expandByPoint(Gi),Gi.addVectors(this.boundingBox.max,Cs.max),this.boundingBox.expandByPoint(Gi)):(this.boundingBox.expandByPoint(Cs.min),this.boundingBox.expandByPoint(Cs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Cs.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vl.setFromBufferAttribute(o),this.morphTargetsRelative?(Gi.addVectors(Cs.min,vl.min),Cs.expandByPoint(Gi),Gi.addVectors(Cs.max,vl.max),Cs.expandByPoint(Gi)):(Cs.expandByPoint(vl.min),Cs.expandByPoint(vl.max))}Cs.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Gi.fromBufferAttribute(o,h),c&&(ba.fromBufferAttribute(t,h),Gi.add(ba)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,h=[],f=[];for(let L=0;L<o;L++)h[L]=new W,f[L]=new W;let p=new W,x=new W,m=new W,_=new ue,v=new ue,d=new ue,g=new W,w=new W;function b(L,j,G){p.fromArray(s,L*3),x.fromArray(s,j*3),m.fromArray(s,G*3),_.fromArray(a,L*2),v.fromArray(a,j*2),d.fromArray(a,G*2),x.sub(p),m.sub(p),v.sub(_),d.sub(_);let Ut=1/(v.x*d.y-d.x*v.y);isFinite(Ut)&&(g.copy(x).multiplyScalar(d.y).addScaledVector(m,-v.y).multiplyScalar(Ut),w.copy(m).multiplyScalar(v.x).addScaledVector(x,-d.x).multiplyScalar(Ut),h[L].add(g),h[j].add(g),h[G].add(g),f[L].add(w),f[j].add(w),f[G].add(w))}let P=this.groups;P.length===0&&(P=[{start:0,count:n.length}]);for(let L=0,j=P.length;L<j;++L){let G=P[L],Ut=G.start,K=G.count;for(let ht=Ut,vt=Ut+K;ht<vt;ht+=3)b(n[ht+0],n[ht+1],n[ht+2])}let R=new W,A=new W,O=new W,Z=new W;function C(L){O.fromArray(r,L*3),Z.copy(O);let j=h[L];R.copy(j),R.sub(O.multiplyScalar(O.dot(j))).normalize(),A.crossVectors(Z,j);let Ut=A.dot(f[L])<0?-1:1;c[L*4]=R.x,c[L*4+1]=R.y,c[L*4+2]=R.z,c[L*4+3]=Ut}for(let L=0,j=P.length;L<j;++L){let G=P[L],Ut=G.start,K=G.count;for(let ht=Ut,vt=Ut+K;ht<vt;ht+=3)C(n[ht+0]),C(n[ht+1]),C(n[ht+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let x=0,m=n.count;x<m;x++)n.setXYZ(x,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,h=new W,f=new W,p=new W;if(t)for(let x=0,m=t.count;x<m;x+=3){let _=t.getX(x+0),v=t.getX(x+1),d=t.getX(x+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,d),o.add(f),c.add(f),h.add(f),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(d,h.x,h.y,h.z)}else for(let x=0,m=e.count;x<m;x+=3)s.fromBufferAttribute(e,x+0),r.fromBufferAttribute(e,x+1),a.fromBufferAttribute(e,x+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),n.setXYZ(x+0,f.x,f.y,f.z),n.setXYZ(x+1,f.x,f.y,f.z),n.setXYZ(x+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(o,c){let h=o.array,f=o.itemSize,p=o.normalized,x=new h.constructor(c.length*f),m=0,_=0;for(let v=0,d=c.length;v<d;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*f;for(let g=0;g<f;g++)x[_++]=h[m++]}return new Kn(x,f,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=t(x,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let p=0,x=h.length;p<x;p++){let m=h[p];f.push(m.toJSON(t.data))}f.length>0&&(s[c]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],p=r[h];for(let x=0,m=p.length;x<m;x++)f.push(p[x].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},L0=new Fn,Ro=new Oo,zc=new vs,I0=new W,Ma=new W,Sa=new W,Ea=new W,If=new W,kc=new W,Hc=new ue,Vc=new ue,Gc=new ue,D0=new W,U0=new W,N0=new W,Wc=new W,Xc=new W,Je=class extends Mi{constructor(t=new In,e=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){kc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let f=o[c],p=r[c];f!==0&&(If.fromBufferAttribute(p,t),a?kc.addScaledVector(If,f):kc.addScaledVector(If.sub(e),f))}e.add(kc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(r),Ro.copy(t.ray).recast(t.near),!(zc.containsPoint(Ro.origin)===!1&&(Ro.intersectSphere(zc,I0)===null||Ro.origin.distanceToSquared(I0)>(t.far-t.near)**2))&&(L0.copy(r).invert(),Ro.copy(t.ray).applyMatrix4(L0),!(n.boundingBox!==null&&Ro.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ro)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,x=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=x.length;_<v;_++){let d=x[_],g=a[d.materialIndex],w=Math.max(d.start,m.start),b=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let P=w,R=b;P<R;P+=3){let A=o.getX(P),O=o.getX(P+1),Z=o.getX(P+2);s=qc(this,g,t,n,h,f,p,A,O,Z),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=_,g=v;d<g;d+=3){let w=o.getX(d),b=o.getX(d+1),P=o.getX(d+2);s=qc(this,a,t,n,h,f,p,w,b,P),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=x.length;_<v;_++){let d=x[_],g=a[d.materialIndex],w=Math.max(d.start,m.start),b=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let P=w,R=b;P<R;P+=3){let A=P,O=P+1,Z=P+2;s=qc(this,g,t,n,h,f,p,A,O,Z),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let d=_,g=v;d<g;d+=3){let w=d,b=d+1,P=d+2;s=qc(this,a,t,n,h,f,p,w,b,P),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function I_(i,t,e,n,s,r,a,o){let c;if(t.side===ys?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ro,o),c===null)return null;Xc.copy(o),Xc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Xc);return h<e.near||h>e.far?null:{distance:h,point:Xc.clone(),object:i}}function qc(i,t,e,n,s,r,a,o,c,h){i.getVertexPosition(o,Ma),i.getVertexPosition(c,Sa),i.getVertexPosition(h,Ea);let f=I_(i,t,e,n,Ma,Sa,Ea,Wc);if(f){s&&(Hc.fromBufferAttribute(s,o),Vc.fromBufferAttribute(s,c),Gc.fromBufferAttribute(s,h),f.uv=Ca.getInterpolation(Wc,Ma,Sa,Ea,Hc,Vc,Gc,new ue)),r&&(Hc.fromBufferAttribute(r,o),Vc.fromBufferAttribute(r,c),Gc.fromBufferAttribute(r,h),f.uv1=Ca.getInterpolation(Wc,Ma,Sa,Ea,Hc,Vc,Gc,new ue),f.uv2=f.uv1),a&&(D0.fromBufferAttribute(a,o),U0.fromBufferAttribute(a,c),N0.fromBufferAttribute(a,h),f.normal=Ca.getInterpolation(Wc,Ma,Sa,Ea,D0,U0,N0,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a:o,b:c,c:h,normal:new W,materialIndex:0};Ca.getNormal(Ma,Sa,Ea,p.normal),f.face=p}return f}var wi=class i extends In{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],f=[],p=[],x=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new nn(h,3)),this.setAttribute("normal",new nn(f,3)),this.setAttribute("uv",new nn(p,2));function _(v,d,g,w,b,P,R,A,O,Z,C){let L=P/O,j=R/Z,G=P/2,Ut=R/2,K=A/2,ht=O+1,vt=Z+1,Zt=0,zt=0,Vt=new W;for(let Ft=0;Ft<vt;Ft++){let Jt=Ft*j-Ut;for(let _e=0;_e<ht;_e++){let Nt=_e*L-G;Vt[v]=Nt*w,Vt[d]=Jt*b,Vt[g]=K,h.push(Vt.x,Vt.y,Vt.z),Vt[v]=0,Vt[d]=0,Vt[g]=A>0?1:-1,f.push(Vt.x,Vt.y,Vt.z),p.push(_e/O),p.push(1-Ft/Z),Zt+=1}}for(let Ft=0;Ft<Z;Ft++)for(let Jt=0;Jt<O;Jt++){let _e=x+Jt+ht*Ft,Nt=x+Jt+ht*(Ft+1),ee=x+(Jt+1)+ht*(Ft+1),ie=x+(Jt+1)+ht*Ft;c.push(_e,Nt,ie),c.push(Nt,ee,ie),zt+=6}o.addGroup(m,zt,C),m+=zt,x+=Zt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function za(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function us(i){let t={};for(let e=0;e<i.length;e++){let n=za(i[e]);for(let s in n)t[s]=n[s]}return t}function D_(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ig(i){return i.getRenderTarget()===null?i.outputColorSpace:$n.workingColorSpace}var Kh={clone:za,merge:us},U_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ir=class extends gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U_,this.fragmentShader=N_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=za(t.uniforms),this.uniformsGroups=D_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},yh=class extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fn,this.projectionMatrix=new Fn,this.projectionMatrixInverse=new Fn,this.coordinateSystem=Ir}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=class extends yh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(Sl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wa=-90,Ta=1,td=class extends Mi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $i(wa,Ta,t,e);s.layers=this.layers,this.add(s);let r=new $i(wa,Ta,t,e);r.layers=this.layers,this.add(r);let a=new $i(wa,Ta,t,e);a.layers=this.layers,this.add(a);let o=new $i(wa,Ta,t,e);o.layers=this.layers,this.add(o);let c=new $i(wa,Ta,t,e);c.layers=this.layers,this.add(c);let h=new $i(wa,Ta,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Ir)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ch)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,f]=this.children,p=t.getRenderTarget(),x=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(p,x,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},_h=class extends Ps{constructor(t,e,n,s,r,a,o,c,h,f){t=t!==void 0?t:[],e=e!==void 0?e:Oa,super(t,e,n,s,r,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ed=class extends Ur{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(wl("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===No?Vn:Xs),this.texture=new _h(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xs}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new ir({name:"CubemapFromEquirect",uniforms:za(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ys,blending:no});r.uniforms.tEquirect.value=e;let a=new Je(s,r),o=e.minFilter;return e.minFilter===Cl&&(e.minFilter=xs),new td(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Df=new W,O_=new W,F_=new Cn,Qs=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Df.subVectors(n,e).cross(O_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Df),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||F_.getNormalMatrix(t),s=this.coplanarPoint(Df).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Co=new vs,Yc=new W,Dl=class{constructor(t=new Qs,e=new Qs,n=new Qs,s=new Qs,r=new Qs,a=new Qs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ir){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],f=s[5],p=s[6],x=s[7],m=s[8],_=s[9],v=s[10],d=s[11],g=s[12],w=s[13],b=s[14],P=s[15];if(n[0].setComponents(c-r,x-h,d-m,P-g).normalize(),n[1].setComponents(c+r,x+h,d+m,P+g).normalize(),n[2].setComponents(c+a,x+f,d+_,P+w).normalize(),n[3].setComponents(c-a,x-f,d-_,P-w).normalize(),n[4].setComponents(c-o,x-p,d-v,P-b).normalize(),e===Ir)n[5].setComponents(c+o,x+p,d+v,P+b).normalize();else if(e===ch)n[5].setComponents(o,p,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Co.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Co.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Co)}intersectsSprite(t){return Co.center.set(0,0,0),Co.radius=.7071067811865476,Co.applyMatrix4(t.matrixWorld),this.intersectsSphere(Co)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Yc.x=s.normal.x>0?t.max.x:t.min.x,Yc.y=s.normal.y>0?t.max.y:t.min.y,Yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dg(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function B_(i,t){let e=t.isWebGL2,n=new WeakMap;function s(h,f){let p=h.array,x=h.usage,m=p.byteLength,_=i.createBuffer();i.bindBuffer(f,_),i.bufferData(f,p,x),h.onUploadCallback();let v;if(p instanceof Float32Array)v=i.FLOAT;else if(p instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)v=i.SHORT;else if(p instanceof Uint32Array)v=i.UNSIGNED_INT;else if(p instanceof Int32Array)v=i.INT;else if(p instanceof Int8Array)v=i.BYTE;else if(p instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:v,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,f,p){let x=f.array,m=f._updateRange,_=f.updateRanges;if(i.bindBuffer(p,h),m.count===-1&&_.length===0&&i.bufferSubData(p,0,x),_.length!==0){for(let v=0,d=_.length;v<d;v++){let g=_[v];e?i.bufferSubData(p,g.start*x.BYTES_PER_ELEMENT,x,g.start,g.count):i.bufferSubData(p,g.start*x.BYTES_PER_ELEMENT,x.subarray(g.start,g.start+g.count))}f.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(p,m.offset*x.BYTES_PER_ELEMENT,x,m.offset,m.count):i.bufferSubData(p,m.offset*x.BYTES_PER_ELEMENT,x.subarray(m.offset,m.offset+m.count)),m.count=-1),f.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=n.get(h);f&&(i.deleteBuffer(f.buffer),n.delete(h))}function c(h,f){if(h.isGLBufferAttribute){let x=n.get(h);(!x||x.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let p=n.get(h);if(p===void 0)n.set(h,s(h,f));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,h,f),p.version=h.version}}return{get:a,remove:o,update:c}}var rs=class i extends In{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,f=c+1,p=t/o,x=e/c,m=[],_=[],v=[],d=[];for(let g=0;g<f;g++){let w=g*x-a;for(let b=0;b<h;b++){let P=b*p-r;_.push(P,-w,0),v.push(0,0,1),d.push(b/o),d.push(1-g/c)}}for(let g=0;g<c;g++)for(let w=0;w<o;w++){let b=w+h*g,P=w+h*(g+1),R=w+1+h*(g+1),A=w+1+h*g;m.push(b,P,A),m.push(P,R,A)}this.setIndex(m),this.setAttribute("position",new nn(_,3)),this.setAttribute("normal",new nn(v,3)),this.setAttribute("uv",new nn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},z_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k_=`#ifdef USE_ALPHAHASH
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
#endif`,H_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G_=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,W_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X_=`#ifdef USE_AOMAP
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
#endif`,q_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y_=`#ifdef USE_BATCHING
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
#endif`,$_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K_=`#ifdef USE_IRIDESCENCE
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
#endif`,Q_=`#ifdef USE_BUMPMAP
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,lv=`#define PI 3.141592653589793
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
} // validated`,cv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hv=`vec3 transformedNormal = objectNormal;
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
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",gv=`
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
}`,xv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tv=`#ifdef USE_GRADIENTMAP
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
}`,Av=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Rv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lv=`uniform bool receiveShadow;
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
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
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
#endif`,Bv=`struct PhysicalMaterial {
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
}`,zv=`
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gv=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Xv=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zv=`#if defined( USE_POINTS_UV )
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
#endif`,Jv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kv=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qv=`#ifdef USE_MORPHNORMALS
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
#endif`,tb=`#ifdef USE_MORPHTARGETS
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
#endif`,eb=`#ifdef USE_MORPHTARGETS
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
#endif`,nb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ib=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ob=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ab=`#ifdef USE_NORMALMAP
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
#endif`,lb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sb=`float getShadowMask() {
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
}`,Eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,Tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ab=`#ifdef USE_SKINNING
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
#endif`,Rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ib=`#ifdef USE_TRANSMISSION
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
#endif`,Db=`#ifdef USE_TRANSMISSION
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zb=`uniform sampler2D t2D;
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`#include <common>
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
}`,Xb=`#if DEPTH_PACKING == 3200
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
}`,qb=`#define DISTANCE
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
}`,Yb=`#define DISTANCE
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
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jb=`uniform float scale;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Kb=`#include <common>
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
}`,Qb=`uniform vec3 diffuse;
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
}`,tM=`#define LAMBERT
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
}`,eM=`#define LAMBERT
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
}`,nM=`#define MATCAP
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
}`,iM=`#define MATCAP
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
}`,sM=`#define NORMAL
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
}`,rM=`#define NORMAL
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
}`,oM=`#define PHONG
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
}`,aM=`#define PHONG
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
}`,lM=`#define STANDARD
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
}`,cM=`#define STANDARD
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
}`,hM=`#define TOON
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
}`,uM=`#define TOON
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
}`,fM=`uniform float size;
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
}`,dM=`uniform vec3 diffuse;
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
}`,pM=`#include <common>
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
}`,mM=`uniform vec3 color;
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
}`,gM=`uniform float rotation;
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
}`,xM=`uniform vec3 diffuse;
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
}`,Tn={alphahash_fragment:z_,alphahash_pars_fragment:k_,alphamap_fragment:H_,alphamap_pars_fragment:V_,alphatest_fragment:G_,alphatest_pars_fragment:W_,aomap_fragment:X_,aomap_pars_fragment:q_,batching_pars_vertex:Y_,batching_vertex:$_,begin_vertex:Z_,beginnormal_vertex:J_,bsdfs:j_,iridescence_fragment:K_,bumpmap_pars_fragment:Q_,clipping_planes_fragment:tv,clipping_planes_pars_fragment:ev,clipping_planes_pars_vertex:nv,clipping_planes_vertex:iv,color_fragment:sv,color_pars_fragment:rv,color_pars_vertex:ov,color_vertex:av,common:lv,cube_uv_reflection_fragment:cv,defaultnormal_vertex:hv,displacementmap_pars_vertex:uv,displacementmap_vertex:fv,emissivemap_fragment:dv,emissivemap_pars_fragment:pv,colorspace_fragment:mv,colorspace_pars_fragment:gv,envmap_fragment:xv,envmap_common_pars_fragment:yv,envmap_pars_fragment:_v,envmap_pars_vertex:vv,envmap_physical_pars_fragment:Iv,envmap_vertex:bv,fog_vertex:Mv,fog_pars_vertex:Sv,fog_fragment:Ev,fog_pars_fragment:wv,gradientmap_pars_fragment:Tv,lightmap_fragment:Av,lightmap_pars_fragment:Rv,lights_lambert_fragment:Cv,lights_lambert_pars_fragment:Pv,lights_pars_begin:Lv,lights_toon_fragment:Dv,lights_toon_pars_fragment:Uv,lights_phong_fragment:Nv,lights_phong_pars_fragment:Ov,lights_physical_fragment:Fv,lights_physical_pars_fragment:Bv,lights_fragment_begin:zv,lights_fragment_maps:kv,lights_fragment_end:Hv,logdepthbuf_fragment:Vv,logdepthbuf_pars_fragment:Gv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:Xv,map_fragment:qv,map_pars_fragment:Yv,map_particle_fragment:$v,map_particle_pars_fragment:Zv,metalnessmap_fragment:Jv,metalnessmap_pars_fragment:jv,morphcolor_vertex:Kv,morphnormal_vertex:Qv,morphtarget_pars_vertex:tb,morphtarget_vertex:eb,normal_fragment_begin:nb,normal_fragment_maps:ib,normal_pars_fragment:sb,normal_pars_vertex:rb,normal_vertex:ob,normalmap_pars_fragment:ab,clearcoat_normal_fragment_begin:lb,clearcoat_normal_fragment_maps:cb,clearcoat_pars_fragment:hb,iridescence_pars_fragment:ub,opaque_fragment:fb,packing:db,premultiplied_alpha_fragment:pb,project_vertex:mb,dithering_fragment:gb,dithering_pars_fragment:xb,roughnessmap_fragment:yb,roughnessmap_pars_fragment:_b,shadowmap_pars_fragment:vb,shadowmap_pars_vertex:bb,shadowmap_vertex:Mb,shadowmask_pars_fragment:Sb,skinbase_vertex:Eb,skinning_pars_vertex:wb,skinning_vertex:Tb,skinnormal_vertex:Ab,specularmap_fragment:Rb,specularmap_pars_fragment:Cb,tonemapping_fragment:Pb,tonemapping_pars_fragment:Lb,transmission_fragment:Ib,transmission_pars_fragment:Db,uv_pars_fragment:Ub,uv_pars_vertex:Nb,uv_vertex:Ob,worldpos_vertex:Fb,background_vert:Bb,background_frag:zb,backgroundCube_vert:kb,backgroundCube_frag:Hb,cube_vert:Vb,cube_frag:Gb,depth_vert:Wb,depth_frag:Xb,distanceRGBA_vert:qb,distanceRGBA_frag:Yb,equirect_vert:$b,equirect_frag:Zb,linedashed_vert:Jb,linedashed_frag:jb,meshbasic_vert:Kb,meshbasic_frag:Qb,meshlambert_vert:tM,meshlambert_frag:eM,meshmatcap_vert:nM,meshmatcap_frag:iM,meshnormal_vert:sM,meshnormal_frag:rM,meshphong_vert:oM,meshphong_frag:aM,meshphysical_vert:lM,meshphysical_frag:cM,meshtoon_vert:hM,meshtoon_frag:uM,points_vert:fM,points_frag:dM,shadow_vert:pM,shadow_frag:mM,sprite_vert:gM,sprite_frag:xM},Te={common:{diffuse:{value:new mn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Cn}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Cn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Cn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Cn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Cn},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Cn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Cn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Cn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Cn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0},uvTransform:{value:new Cn}},sprite:{diffuse:{value:new mn(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Cn},alphaMap:{value:null},alphaMapTransform:{value:new Cn},alphaTest:{value:0}}},fs={basic:{uniforms:us([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Tn.meshbasic_vert,fragmentShader:Tn.meshbasic_frag},lambert:{uniforms:us([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new mn(0)}}]),vertexShader:Tn.meshlambert_vert,fragmentShader:Tn.meshlambert_frag},phong:{uniforms:us([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new mn(0)},specular:{value:new mn(1118481)},shininess:{value:30}}]),vertexShader:Tn.meshphong_vert,fragmentShader:Tn.meshphong_frag},standard:{uniforms:us([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new mn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tn.meshphysical_vert,fragmentShader:Tn.meshphysical_frag},toon:{uniforms:us([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new mn(0)}}]),vertexShader:Tn.meshtoon_vert,fragmentShader:Tn.meshtoon_frag},matcap:{uniforms:us([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Tn.meshmatcap_vert,fragmentShader:Tn.meshmatcap_frag},points:{uniforms:us([Te.points,Te.fog]),vertexShader:Tn.points_vert,fragmentShader:Tn.points_frag},dashed:{uniforms:us([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tn.linedashed_vert,fragmentShader:Tn.linedashed_frag},depth:{uniforms:us([Te.common,Te.displacementmap]),vertexShader:Tn.depth_vert,fragmentShader:Tn.depth_frag},normal:{uniforms:us([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Tn.meshnormal_vert,fragmentShader:Tn.meshnormal_frag},sprite:{uniforms:us([Te.sprite,Te.fog]),vertexShader:Tn.sprite_vert,fragmentShader:Tn.sprite_frag},background:{uniforms:{uvTransform:{value:new Cn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tn.background_vert,fragmentShader:Tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Tn.backgroundCube_vert,fragmentShader:Tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tn.cube_vert,fragmentShader:Tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tn.equirect_vert,fragmentShader:Tn.equirect_frag},distanceRGBA:{uniforms:us([Te.common,Te.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tn.distanceRGBA_vert,fragmentShader:Tn.distanceRGBA_frag},shadow:{uniforms:us([Te.lights,Te.fog,{color:{value:new mn(0)},opacity:{value:1}}]),vertexShader:Tn.shadow_vert,fragmentShader:Tn.shadow_frag}};fs.physical={uniforms:us([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Cn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Cn},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Cn},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Cn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Cn},sheen:{value:0},sheenColor:{value:new mn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Cn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Cn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Cn},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Cn},attenuationDistance:{value:0},attenuationColor:{value:new mn(0)},specularColor:{value:new mn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Cn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Cn},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Cn}}]),vertexShader:Tn.meshphysical_vert,fragmentShader:Tn.meshphysical_frag};var $c={r:0,b:0,g:0};function yM(i,t,e,n,s,r,a){let o=new mn(0),c=r===!0?0:1,h,f,p=null,x=0,m=null;function _(d,g){let w=!1,b=g.isScene===!0?g.background:null;b&&b.isTexture&&(b=(g.backgroundBlurriness>0?e:t).get(b)),b===null?v(o,c):b&&b.isColor&&(v(b,1),w=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),b&&(b.isCubeTexture||b.mapping===$h)?(f===void 0&&(f=new Je(new wi(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:za(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,A,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,f.material.toneMapped=$n.getTransfer(b.colorSpace)!==li,(p!==b||x!==b.version||m!==i.toneMapping)&&(f.material.needsUpdate=!0,p=b,x=b.version,m=i.toneMapping),f.layers.enableAll(),d.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new Je(new rs(2,2),new ir({name:"BackgroundMaterial",uniforms:za(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:ro,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.toneMapped=$n.getTransfer(b.colorSpace)!==li,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(p!==b||x!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=b,x=b.version,m=i.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null))}function v(d,g){d.getRGB($c,Ig(i)),n.buffers.color.setClear($c.r,$c.g,$c.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(d,g=1){o.set(d),c=g,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(d){c=d,v(o,c)},render:_}}function _M(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=d(null),h=c,f=!1;function p(K,ht,vt,Zt,zt){let Vt=!1;if(a){let Ft=v(Zt,vt,ht);h!==Ft&&(h=Ft,m(h.object)),Vt=g(K,Zt,vt,zt),Vt&&w(K,Zt,vt,zt)}else{let Ft=ht.wireframe===!0;(h.geometry!==Zt.id||h.program!==vt.id||h.wireframe!==Ft)&&(h.geometry=Zt.id,h.program=vt.id,h.wireframe=Ft,Vt=!0)}zt!==null&&e.update(zt,i.ELEMENT_ARRAY_BUFFER),(Vt||f)&&(f=!1,Z(K,ht,vt,Zt),zt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(zt).buffer))}function x(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(K){return n.isWebGL2?i.bindVertexArray(K):r.bindVertexArrayOES(K)}function _(K){return n.isWebGL2?i.deleteVertexArray(K):r.deleteVertexArrayOES(K)}function v(K,ht,vt){let Zt=vt.wireframe===!0,zt=o[K.id];zt===void 0&&(zt={},o[K.id]=zt);let Vt=zt[ht.id];Vt===void 0&&(Vt={},zt[ht.id]=Vt);let Ft=Vt[Zt];return Ft===void 0&&(Ft=d(x()),Vt[Zt]=Ft),Ft}function d(K){let ht=[],vt=[],Zt=[];for(let zt=0;zt<s;zt++)ht[zt]=0,vt[zt]=0,Zt[zt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ht,enabledAttributes:vt,attributeDivisors:Zt,object:K,attributes:{},index:null}}function g(K,ht,vt,Zt){let zt=h.attributes,Vt=ht.attributes,Ft=0,Jt=vt.getAttributes();for(let _e in Jt)if(Jt[_e].location>=0){let ee=zt[_e],ie=Vt[_e];if(ie===void 0&&(_e==="instanceMatrix"&&K.instanceMatrix&&(ie=K.instanceMatrix),_e==="instanceColor"&&K.instanceColor&&(ie=K.instanceColor)),ee===void 0||ee.attribute!==ie||ie&&ee.data!==ie.data)return!0;Ft++}return h.attributesNum!==Ft||h.index!==Zt}function w(K,ht,vt,Zt){let zt={},Vt=ht.attributes,Ft=0,Jt=vt.getAttributes();for(let _e in Jt)if(Jt[_e].location>=0){let ee=Vt[_e];ee===void 0&&(_e==="instanceMatrix"&&K.instanceMatrix&&(ee=K.instanceMatrix),_e==="instanceColor"&&K.instanceColor&&(ee=K.instanceColor));let ie={};ie.attribute=ee,ee&&ee.data&&(ie.data=ee.data),zt[_e]=ie,Ft++}h.attributes=zt,h.attributesNum=Ft,h.index=Zt}function b(){let K=h.newAttributes;for(let ht=0,vt=K.length;ht<vt;ht++)K[ht]=0}function P(K){R(K,0)}function R(K,ht){let vt=h.newAttributes,Zt=h.enabledAttributes,zt=h.attributeDivisors;vt[K]=1,Zt[K]===0&&(i.enableVertexAttribArray(K),Zt[K]=1),zt[K]!==ht&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](K,ht),zt[K]=ht)}function A(){let K=h.newAttributes,ht=h.enabledAttributes;for(let vt=0,Zt=ht.length;vt<Zt;vt++)ht[vt]!==K[vt]&&(i.disableVertexAttribArray(vt),ht[vt]=0)}function O(K,ht,vt,Zt,zt,Vt,Ft){Ft===!0?i.vertexAttribIPointer(K,ht,vt,zt,Vt):i.vertexAttribPointer(K,ht,vt,Zt,zt,Vt)}function Z(K,ht,vt,Zt){if(n.isWebGL2===!1&&(K.isInstancedMesh||Zt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;b();let zt=Zt.attributes,Vt=vt.getAttributes(),Ft=ht.defaultAttributeValues;for(let Jt in Vt){let _e=Vt[Jt];if(_e.location>=0){let Nt=zt[Jt];if(Nt===void 0&&(Jt==="instanceMatrix"&&K.instanceMatrix&&(Nt=K.instanceMatrix),Jt==="instanceColor"&&K.instanceColor&&(Nt=K.instanceColor)),Nt!==void 0){let ee=Nt.normalized,ie=Nt.itemSize,Ee=e.get(Nt);if(Ee===void 0)continue;let we=Ee.buffer,Fe=Ee.type,Ke=Ee.bytesPerElement,Ie=n.isWebGL2===!0&&(Fe===i.INT||Fe===i.UNSIGNED_INT||Nt.gpuType===bg);if(Nt.isInterleavedBufferAttribute){let je=Nt.data,et=je.stride,ve=Nt.offset;if(je.isInstancedInterleavedBuffer){for(let jt=0;jt<_e.locationSize;jt++)R(_e.location+jt,je.meshPerAttribute);K.isInstancedMesh!==!0&&Zt._maxInstanceCount===void 0&&(Zt._maxInstanceCount=je.meshPerAttribute*je.count)}else for(let jt=0;jt<_e.locationSize;jt++)P(_e.location+jt);i.bindBuffer(i.ARRAY_BUFFER,we);for(let jt=0;jt<_e.locationSize;jt++)O(_e.location+jt,ie/_e.locationSize,Fe,ee,et*Ke,(ve+ie/_e.locationSize*jt)*Ke,Ie)}else{if(Nt.isInstancedBufferAttribute){for(let je=0;je<_e.locationSize;je++)R(_e.location+je,Nt.meshPerAttribute);K.isInstancedMesh!==!0&&Zt._maxInstanceCount===void 0&&(Zt._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let je=0;je<_e.locationSize;je++)P(_e.location+je);i.bindBuffer(i.ARRAY_BUFFER,we);for(let je=0;je<_e.locationSize;je++)O(_e.location+je,ie/_e.locationSize,Fe,ee,ie*Ke,ie/_e.locationSize*je*Ke,Ie)}}else if(Ft!==void 0){let ee=Ft[Jt];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(_e.location,ee);break;case 3:i.vertexAttrib3fv(_e.location,ee);break;case 4:i.vertexAttrib4fv(_e.location,ee);break;default:i.vertexAttrib1fv(_e.location,ee)}}}}A()}function C(){G();for(let K in o){let ht=o[K];for(let vt in ht){let Zt=ht[vt];for(let zt in Zt)_(Zt[zt].object),delete Zt[zt];delete ht[vt]}delete o[K]}}function L(K){if(o[K.id]===void 0)return;let ht=o[K.id];for(let vt in ht){let Zt=ht[vt];for(let zt in Zt)_(Zt[zt].object),delete Zt[zt];delete ht[vt]}delete o[K.id]}function j(K){for(let ht in o){let vt=o[ht];if(vt[K.id]===void 0)continue;let Zt=vt[K.id];for(let zt in Zt)_(Zt[zt].object),delete Zt[zt];delete vt[K.id]}}function G(){Ut(),f=!0,h!==c&&(h=c,m(h.object))}function Ut(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:p,reset:G,resetDefaultState:Ut,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfProgram:j,initAttributes:b,enableAttribute:P,disableUnusedAttributes:A}}function vM(i,t,e,n){let s=n.isWebGL2,r;function a(f){r=f}function o(f,p){i.drawArrays(r,f,p),e.update(p,r,1)}function c(f,p,x){if(x===0)return;let m,_;if(s)m=i,_="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](r,f,p,x),e.update(p,r,x)}function h(f,p,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<x;_++)this.render(f[_],p[_]);else{m.multiDrawArraysWEBGL(r,f,0,p,0,x);let _=0;for(let v=0;v<x;v++)_+=p[v];e.update(_,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function bM(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let O=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=a||t.has("WEBGL_draw_buffers"),f=e.logarithmicDepthBuffer===!0,p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,P=a||t.has("OES_texture_float"),R=b&&P,A=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:m,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:d,maxVaryings:g,maxFragmentUniforms:w,vertexTextures:b,floatFragmentTextures:P,floatVertexTextures:R,maxSamples:A}}function MM(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Qs,o=new Cn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,x){let m=p.length!==0||x||n!==0||s;return s=x,n=p.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,x){e=f(p,x,0)},this.setState=function(p,x,m){let _=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,g=i.get(p);if(!s||_===null||_.length===0||r&&!d)r?f(null):h();else{let w=r?0:n,b=w*4,P=g.clippingState||null;c.value=P,P=f(_,x,b,m);for(let R=0;R!==b;++R)P[R]=e[R];g.clippingState=P,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,x,m,_){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=c.value,_!==!0||d===null){let g=m+v*4,w=x.matrixWorldInverse;o.getNormalMatrix(w),(d===null||d.length<g)&&(d=new Float32Array(g));for(let b=0,P=m;b!==v;++b,P+=4)a.copy(p[b]).applyMatrix4(w,o),a.normal.toArray(d,P),d[P+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function SM(i){let t=new WeakMap;function e(a,o){return o===qf?a.mapping=Oa:o===Yf&&(a.mapping=Fa),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===qf||o===Yf)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new ed(c.height/2);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var vh=class extends yh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pa=4,O0=[.125,.215,.35,.446,.526,.582],Io=20,Uf=new vh,F0=new mn,Nf=null,Of=0,Ff=0,Po=(1+Math.sqrt(5))/2,Aa=1/Po,B0=[new W(1,1,1),new W(-1,1,1),new W(1,1,-1),new W(-1,1,-1),new W(0,Po,Aa),new W(0,Po,-Aa),new W(Aa,0,Po),new W(-Aa,0,Po),new W(Po,Aa,0),new W(-Po,Aa,0)],bh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Nf=this._renderer.getRenderTarget(),Of=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=H0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=k0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nf,Of,Ff),t.scissorTest=!1,Zc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oa||t.mapping===Fa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nf=this._renderer.getRenderTarget(),Of=this._renderer.getActiveCubeFace(),Ff=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xs,minFilter:xs,generateMipmaps:!1,type:Pl,format:er,colorSpace:Dr,depthBuffer:!1},s=z0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=z0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=EM(r)),this._blurMaterial=wM(r,t,e)}return s}_compileMaterial(t){let e=new Je(this._lodPlanes[0],t);this._renderer.compile(e,Uf)}_sceneToCubeUV(t,e,n,s){let o=new $i(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,x=f.toneMapping;f.getClearColor(F0),f.toneMapping=io,f.autoClear=!1;let m=new ds({name:"PMREM.Background",side:ys,depthWrite:!1,depthTest:!1}),_=new Je(new wi,m),v=!1,d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,v=!0):(m.color.copy(F0),v=!0);for(let g=0;g<6;g++){let w=g%3;w===0?(o.up.set(0,c[g],0),o.lookAt(h[g],0,0)):w===1?(o.up.set(0,0,c[g]),o.lookAt(0,h[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,h[g]));let b=this._cubeSize;Zc(s,w*b,g>2?b:0,b,b),f.setRenderTarget(s),v&&f.render(_,o),f.render(t,o)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=x,f.autoClear=p,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Oa||t.mapping===Fa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=H0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=k0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Zc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Uf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=B0[(s-1)%B0.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,p=new Je(this._lodPlanes[s],h),x=h.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Io-1),v=r/_,d=isFinite(r)?1+Math.floor(f*v):Io;d>Io&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Io}`);let g=[],w=0;for(let O=0;O<Io;++O){let Z=O/v,C=Math.exp(-Z*Z/2);g.push(C),O===0?w+=C:O<d&&(w+=2*C)}for(let O=0;O<g.length;O++)g[O]=g[O]/w;x.envMap.value=t.texture,x.samples.value=d,x.weights.value=g,x.latitudinal.value=a==="latitudinal",o&&(x.poleAxis.value=o);let{_lodMax:b}=this;x.dTheta.value=_,x.mipInt.value=b-n;let P=this._sizeLods[s],R=3*P*(s>b-Pa?s-b+Pa:0),A=4*(this._cubeSize-P);Zc(e,R,A,3*P,2*P),c.setRenderTarget(e),c.render(p,Uf)}};function EM(i){let t=[],e=[],n=[],s=i,r=i-Pa+1+O0.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Pa?c=O0[a-i+Pa-1]:a===0&&(c=0),n.push(c);let h=1/(o-2),f=-h,p=1+h,x=[f,f,p,f,p,p,f,f,p,p,f,p],m=6,_=6,v=3,d=2,g=1,w=new Float32Array(v*_*m),b=new Float32Array(d*_*m),P=new Float32Array(g*_*m);for(let A=0;A<m;A++){let O=A%3*2/3-1,Z=A>2?0:-1,C=[O,Z,0,O+2/3,Z,0,O+2/3,Z+1,0,O,Z,0,O+2/3,Z+1,0,O,Z+1,0];w.set(C,v*_*A),b.set(x,d*_*A);let L=[A,A,A,A,A,A];P.set(L,g*_*A)}let R=new In;R.setAttribute("position",new Kn(w,v)),R.setAttribute("uv",new Kn(b,d)),R.setAttribute("faceIndex",new Kn(P,g)),t.push(R),s>Pa&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function z0(i,t,e){let n=new Ur(i,t,e);return n.texture.mapping=$h,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wM(i,t,e){let n=new Float32Array(Io),s=new W(0,1,0);return new ir({name:"SphericalGaussianBlur",defines:{n:Io,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kd(),fragmentShader:`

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
		`,blending:no,depthTest:!1,depthWrite:!1})}function k0(){return new ir({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kd(),fragmentShader:`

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
		`,blending:no,depthTest:!1,depthWrite:!1})}function H0(){return new ir({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:no,depthTest:!1,depthWrite:!1})}function kd(){return`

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
	`}function TM(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,h=c===qf||c===Yf,f=c===Oa||c===Fa;if(h||f)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let p=t.get(o);return e===null&&(e=new bh(i)),p=h?e.fromEquirectangular(o,p):e.fromCubemap(o,p),t.set(o,p),p.texture}else{if(t.has(o))return t.get(o).texture;{let p=o.image;if(h&&p&&p.height>0||f&&p&&s(p)){e===null&&(e=new bh(i));let x=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,x),o.addEventListener("dispose",r),x.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let f=0;f<h;f++)o[f]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function AM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function RM(i,t,e,n){let s={},r=new WeakMap;function a(p){let x=p.target;x.index!==null&&t.remove(x.index);for(let _ in x.attributes)t.remove(x.attributes[_]);for(let _ in x.morphAttributes){let v=x.morphAttributes[_];for(let d=0,g=v.length;d<g;d++)t.remove(v[d])}x.removeEventListener("dispose",a),delete s[x.id];let m=r.get(x);m&&(t.remove(m),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function o(p,x){return s[x.id]===!0||(x.addEventListener("dispose",a),s[x.id]=!0,e.memory.geometries++),x}function c(p){let x=p.attributes;for(let _ in x)t.update(x[_],i.ARRAY_BUFFER);let m=p.morphAttributes;for(let _ in m){let v=m[_];for(let d=0,g=v.length;d<g;d++)t.update(v[d],i.ARRAY_BUFFER)}}function h(p){let x=[],m=p.index,_=p.attributes.position,v=0;if(m!==null){let w=m.array;v=m.version;for(let b=0,P=w.length;b<P;b+=3){let R=w[b+0],A=w[b+1],O=w[b+2];x.push(R,A,A,O,O,R)}}else if(_!==void 0){let w=_.array;v=_.version;for(let b=0,P=w.length/3-1;b<P;b+=3){let R=b+0,A=b+1,O=b+2;x.push(R,A,A,O,O,R)}}else return;let d=new(Pg(x)?xh:gh)(x,1);d.version=v;let g=r.get(p);g&&t.remove(g),r.set(p,d)}function f(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return r.get(p)}return{get:o,update:c,getWireframeAttribute:f}}function CM(i,t,e,n){let s=n.isWebGL2,r;function a(m){r=m}let o,c;function h(m){o=m.type,c=m.bytesPerElement}function f(m,_){i.drawElements(r,_,o,m*c),e.update(_,r,1)}function p(m,_,v){if(v===0)return;let d,g;if(s)d=i,g="drawElementsInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,_,o,m*c,v),e.update(_,r,v)}function x(m,_,v){if(v===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<v;g++)this.render(m[g]/c,_[g]);else{d.multiDrawElementsWEBGL(r,_,0,o,m,0,v);let g=0;for(let w=0;w<v;w++)g+=_[w];e.update(g,r,1)}}this.setMode=a,this.setIndex=h,this.render=f,this.renderInstances=p,this.renderMultiDraw=x}function PM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function LM(i,t){return i[0]-t[0]}function IM(i,t){return Math.abs(t[1])-Math.abs(i[1])}function DM(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new Gn,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,f,p){let x=h.morphTargetInfluences;if(t.isWebGL2===!0){let m=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,_=m!==void 0?m.length:0,v=r.get(f);if(v===void 0||v.count!==_){let K=function(){G.dispose(),r.delete(f),f.removeEventListener("dispose",K)};v!==void 0&&v.texture.dispose();let w=f.morphAttributes.position!==void 0,b=f.morphAttributes.normal!==void 0,P=f.morphAttributes.color!==void 0,R=f.morphAttributes.position||[],A=f.morphAttributes.normal||[],O=f.morphAttributes.color||[],Z=0;w===!0&&(Z=1),b===!0&&(Z=2),P===!0&&(Z=3);let C=f.attributes.position.count*Z,L=1;C>t.maxTextureSize&&(L=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let j=new Float32Array(C*L*4*_),G=new ph(j,C,L,_);G.type=eo,G.needsUpdate=!0;let Ut=Z*4;for(let ht=0;ht<_;ht++){let vt=R[ht],Zt=A[ht],zt=O[ht],Vt=C*L*4*ht;for(let Ft=0;Ft<vt.count;Ft++){let Jt=Ft*Ut;w===!0&&(a.fromBufferAttribute(vt,Ft),j[Vt+Jt+0]=a.x,j[Vt+Jt+1]=a.y,j[Vt+Jt+2]=a.z,j[Vt+Jt+3]=0),b===!0&&(a.fromBufferAttribute(Zt,Ft),j[Vt+Jt+4]=a.x,j[Vt+Jt+5]=a.y,j[Vt+Jt+6]=a.z,j[Vt+Jt+7]=0),P===!0&&(a.fromBufferAttribute(zt,Ft),j[Vt+Jt+8]=a.x,j[Vt+Jt+9]=a.y,j[Vt+Jt+10]=a.z,j[Vt+Jt+11]=zt.itemSize===4?a.w:1)}}v={count:_,texture:G,size:new ue(C,L)},r.set(f,v),f.addEventListener("dispose",K)}let d=0;for(let w=0;w<x.length;w++)d+=x[w];let g=f.morphTargetsRelative?1:1-d;p.getUniforms().setValue(i,"morphTargetBaseInfluence",g),p.getUniforms().setValue(i,"morphTargetInfluences",x),p.getUniforms().setValue(i,"morphTargetsTexture",v.texture,e),p.getUniforms().setValue(i,"morphTargetsTextureSize",v.size)}else{let m=x===void 0?0:x.length,_=n[f.id];if(_===void 0||_.length!==m){_=[];for(let b=0;b<m;b++)_[b]=[b,0];n[f.id]=_}for(let b=0;b<m;b++){let P=_[b];P[0]=b,P[1]=x[b]}_.sort(IM);for(let b=0;b<8;b++)b<m&&_[b][1]?(o[b][0]=_[b][0],o[b][1]=_[b][1]):(o[b][0]=Number.MAX_SAFE_INTEGER,o[b][1]=0);o.sort(LM);let v=f.morphAttributes.position,d=f.morphAttributes.normal,g=0;for(let b=0;b<8;b++){let P=o[b],R=P[0],A=P[1];R!==Number.MAX_SAFE_INTEGER&&A?(v&&f.getAttribute("morphTarget"+b)!==v[R]&&f.setAttribute("morphTarget"+b,v[R]),d&&f.getAttribute("morphNormal"+b)!==d[R]&&f.setAttribute("morphNormal"+b,d[R]),s[b]=A,g+=A):(v&&f.hasAttribute("morphTarget"+b)===!0&&f.deleteAttribute("morphTarget"+b),d&&f.hasAttribute("morphNormal"+b)===!0&&f.deleteAttribute("morphNormal"+b),s[b]=0)}let w=f.morphTargetsRelative?1:1-g;p.getUniforms().setValue(i,"morphTargetBaseInfluence",w),p.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function UM(i,t,e,n){let s=new WeakMap;function r(c){let h=n.render.frame,f=c.geometry,p=t.get(c,f);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;s.get(x)!==h&&(x.update(),s.set(x,h))}return p}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Mh=class extends Ps{constructor(t,e,n,s,r,a,o,c,h,f){if(f=f!==void 0?f:Uo,f!==Uo&&f!==Ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Uo&&(n=to),n===void 0&&f===Ba&&(n=Do),super(null,s,r,a,o,c,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ii,this.minFilter=c!==void 0?c:Ii,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ug=new Ps,Ng=new Mh(1,1);Ng.compareFunction=Cg;var Og=new ph,Fg=new Qf,Bg=new _h,V0=[],G0=[],W0=new Float32Array(16),X0=new Float32Array(9),q0=new Float32Array(4);function Va(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=V0[s];if(r===void 0&&(r=new Float32Array(s),V0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ui(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ni(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qh(i,t){let e=G0[t];e===void 0&&(e=new Int32Array(t),G0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function NM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function OM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ui(e,t))return;i.uniform2fv(this.addr,t),Ni(e,t)}}function FM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ui(e,t))return;i.uniform3fv(this.addr,t),Ni(e,t)}}function BM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ui(e,t))return;i.uniform4fv(this.addr,t),Ni(e,t)}}function zM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ui(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ni(e,t)}else{if(Ui(e,n))return;q0.set(n),i.uniformMatrix2fv(this.addr,!1,q0),Ni(e,n)}}function kM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ui(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ni(e,t)}else{if(Ui(e,n))return;X0.set(n),i.uniformMatrix3fv(this.addr,!1,X0),Ni(e,n)}}function HM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ui(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ni(e,t)}else{if(Ui(e,n))return;W0.set(n),i.uniformMatrix4fv(this.addr,!1,W0),Ni(e,n)}}function VM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function GM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ui(e,t))return;i.uniform2iv(this.addr,t),Ni(e,t)}}function WM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ui(e,t))return;i.uniform3iv(this.addr,t),Ni(e,t)}}function XM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ui(e,t))return;i.uniform4iv(this.addr,t),Ni(e,t)}}function qM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function YM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ui(e,t))return;i.uniform2uiv(this.addr,t),Ni(e,t)}}function $M(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ui(e,t))return;i.uniform3uiv(this.addr,t),Ni(e,t)}}function ZM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ui(e,t))return;i.uniform4uiv(this.addr,t),Ni(e,t)}}function JM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Ng:Ug;e.setTexture2D(t||r,s)}function jM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Fg,s)}function KM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bg,s)}function QM(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Og,s)}function t2(i){switch(i){case 5126:return NM;case 35664:return OM;case 35665:return FM;case 35666:return BM;case 35674:return zM;case 35675:return kM;case 35676:return HM;case 5124:case 35670:return VM;case 35667:case 35671:return GM;case 35668:case 35672:return WM;case 35669:case 35673:return XM;case 5125:return qM;case 36294:return YM;case 36295:return $M;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return jM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return QM}}function e2(i,t){i.uniform1fv(this.addr,t)}function n2(i,t){let e=Va(t,this.size,2);i.uniform2fv(this.addr,e)}function i2(i,t){let e=Va(t,this.size,3);i.uniform3fv(this.addr,e)}function s2(i,t){let e=Va(t,this.size,4);i.uniform4fv(this.addr,e)}function r2(i,t){let e=Va(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function o2(i,t){let e=Va(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function a2(i,t){let e=Va(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l2(i,t){i.uniform1iv(this.addr,t)}function c2(i,t){i.uniform2iv(this.addr,t)}function h2(i,t){i.uniform3iv(this.addr,t)}function u2(i,t){i.uniform4iv(this.addr,t)}function f2(i,t){i.uniform1uiv(this.addr,t)}function d2(i,t){i.uniform2uiv(this.addr,t)}function p2(i,t){i.uniform3uiv(this.addr,t)}function m2(i,t){i.uniform4uiv(this.addr,t)}function g2(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);Ui(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ug,r[a])}function x2(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);Ui(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Fg,r[a])}function y2(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);Ui(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Bg,r[a])}function _2(i,t,e){let n=this.cache,s=t.length,r=Qh(e,s);Ui(n,r)||(i.uniform1iv(this.addr,r),Ni(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Og,r[a])}function v2(i){switch(i){case 5126:return e2;case 35664:return n2;case 35665:return i2;case 35666:return s2;case 35674:return r2;case 35675:return o2;case 35676:return a2;case 5124:case 35670:return l2;case 35667:case 35671:return c2;case 35668:case 35672:return h2;case 35669:case 35673:return u2;case 5125:return f2;case 36294:return d2;case 36295:return p2;case 36296:return m2;case 35678:case 36198:case 36298:case 36306:case 35682:return g2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return y2;case 36289:case 36303:case 36311:case 36292:return _2}}var nd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t2(e.type)}},id=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v2(e.type)}},sd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Bf=/(\w+)(\])?(\[|\.)?/g;function Y0(i,t){i.seq.push(t),i.map[t.id]=t}function b2(i,t,e){let n=i.name,s=n.length;for(Bf.lastIndex=0;;){let r=Bf.exec(n),a=Bf.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Y0(e,h===void 0?new nd(o,i,t):new id(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new sd(o),Y0(e,p)),e=p}}}var Na=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);b2(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var M2=37297,S2=0;function E2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function w2(i){let t=$n.getPrimaries($n.workingColorSpace),e=$n.getPrimaries(i),n;switch(t===e?n="":t===lh&&e===ah?n="LinearDisplayP3ToLinearSRGB":t===ah&&e===lh&&(n="LinearSRGBToLinearDisplayP3"),i){case Dr:case Jh:return[n,"LinearTransferOETF"];case Vn:case Bd:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Z0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+E2(i.getShaderSource(t),a)}else return s}function T2(i,t){let e=w2(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function A2(i,t){let e;switch(t){case Uy:e="Linear";break;case Ny:e="Reinhard";break;case Oy:e="OptimizedCineon";break;case Od:e="ACESFilmic";break;case By:e="AgX";break;case Fy:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function R2(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(La).join(`
`)}function C2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(La).join(`
`)}function P2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function J0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function j0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var I2=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(i){return i.replace(I2,U2)}var D2=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function U2(i,t){let e=Tn[t];if(e===void 0){let n=D2.get(t);if(n!==void 0)e=Tn[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rd(e)}var N2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(i){return i.replace(N2,O2)}function O2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Q0(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function F2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_g?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ud?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Lr&&(t="SHADOWMAP_TYPE_VSM"),t}function B2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Oa:case Fa:t="ENVMAP_TYPE_CUBE";break;case $h:t="ENVMAP_TYPE_CUBE_UV";break}return t}function z2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fa:t="ENVMAP_MODE_REFRACTION";break}return t}function k2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nd:t="ENVMAP_BLENDING_MULTIPLY";break;case Iy:t="ENVMAP_BLENDING_MIX";break;case Dy:t="ENVMAP_BLENDING_ADD";break}return t}function H2(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function V2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=F2(e),h=B2(e),f=z2(e),p=k2(e),x=H2(e),m=e.isWebGL2?"":R2(e),_=C2(e),v=P2(r),d=s.createProgram(),g,w,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(La).join(`
`),g.length>0&&(g+=`
`),w=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(La).join(`
`),w.length>0&&(w+=`
`)):(g=[Q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),w=[m,Q0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==io?"#define TONE_MAPPING":"",e.toneMapping!==io?Tn.tonemapping_pars_fragment:"",e.toneMapping!==io?A2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Tn.colorspace_pars_fragment,T2("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=rd(a),a=J0(a,e),a=j0(a,e),o=rd(o),o=J0(o,e),o=j0(o,e),a=K0(a),o=K0(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,w=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===y0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===y0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let P=b+g+a,R=b+w+o,A=$0(s,s.VERTEX_SHADER,P),O=$0(s,s.FRAGMENT_SHADER,R);s.attachShader(d,A),s.attachShader(d,O),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function Z(G){if(i.debug.checkShaderErrors){let Ut=s.getProgramInfoLog(d).trim(),K=s.getShaderInfoLog(A).trim(),ht=s.getShaderInfoLog(O).trim(),vt=!0,Zt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(vt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,A,O);else{let zt=Z0(s,A,"vertex"),Vt=Z0(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Program Info Log: `+Ut+`
`+zt+`
`+Vt)}else Ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Ut):(K===""||ht==="")&&(Zt=!1);Zt&&(G.diagnostics={runnable:vt,programLog:Ut,vertexShader:{log:K,prefix:g},fragmentShader:{log:ht,prefix:w}})}s.deleteShader(A),s.deleteShader(O),C=new Na(s,d),L=L2(s,d)}let C;this.getUniforms=function(){return C===void 0&&Z(this),C};let L;this.getAttributes=function(){return L===void 0&&Z(this),L};let j=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return j===!1&&(j=s.getProgramParameter(d,M2)),j},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S2++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=A,this.fragmentShader=O,this}var G2=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ad(t),e.set(t,n)),n}},ad=class{constructor(t){this.id=G2++,this.code=t,this.usedTimes=0}};function W2(i,t,e,n,s,r,a){let o=new Il,c=new od,h=[],f=s.isWebGL2,p=s.logarithmicDepthBuffer,x=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(C){return C===0?"uv":`uv${C}`}function d(C,L,j,G,Ut){let K=G.fog,ht=Ut.geometry,vt=C.isMeshStandardMaterial?G.environment:null,Zt=(C.isMeshStandardMaterial?e:t).get(C.envMap||vt),zt=Zt&&Zt.mapping===$h?Zt.image.height:null,Vt=_[C.type];C.precision!==null&&(m=s.getMaxPrecision(C.precision),m!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",m,"instead."));let Ft=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Jt=Ft!==void 0?Ft.length:0,_e=0;ht.morphAttributes.position!==void 0&&(_e=1),ht.morphAttributes.normal!==void 0&&(_e=2),ht.morphAttributes.color!==void 0&&(_e=3);let Nt,ee,ie,Ee;if(Vt){let Ze=fs[Vt];Nt=Ze.vertexShader,ee=Ze.fragmentShader}else Nt=C.vertexShader,ee=C.fragmentShader,c.update(C),ie=c.getVertexShaderID(C),Ee=c.getFragmentShaderID(C);let we=i.getRenderTarget(),Fe=Ut.isInstancedMesh===!0,Ke=Ut.isBatchedMesh===!0,Ie=!!C.map,je=!!C.matcap,et=!!Zt,ve=!!C.aoMap,jt=!!C.lightMap,Et=!!C.bumpMap,Qt=!!C.normalMap,Xe=!!C.displacementMap,Ae=!!C.emissiveMap,F=!!C.metalnessMap,U=!!C.roughnessMap,pt=C.anisotropy>0,le=C.clearcoat>0,fe=C.iridescence>0,ce=C.sheen>0,Ge=C.transmission>0,Re=pt&&!!C.anisotropyMap,ne=le&&!!C.clearcoatMap,Be=le&&!!C.clearcoatNormalMap,pn=le&&!!C.clearcoatRoughnessMap,ae=fe&&!!C.iridescenceMap,yn=fe&&!!C.iridescenceThicknessMap,tt=ce&&!!C.sheenColorMap,kt=ce&&!!C.sheenRoughnessMap,be=!!C.specularMap,me=!!C.specularColorMap,ke=!!C.specularIntensityMap,ln=Ge&&!!C.transmissionMap,vn=Ge&&!!C.thicknessMap,Qe=!!C.gradientMap,xe=!!C.alphaMap,N=C.alphaTest>0,st=!!C.alphaHash,mt=!!C.extensions,$t=!!ht.attributes.uv1,Bt=!!ht.attributes.uv2,qt=!!ht.attributes.uv3,pe=io;return C.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(pe=i.toneMapping),{isWebGL2:f,shaderID:Vt,shaderType:C.type,shaderName:C.name,vertexShader:Nt,fragmentShader:ee,defines:C.defines,customVertexShaderID:ie,customFragmentShaderID:Ee,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:m,batching:Ke,instancing:Fe,instancingColor:Fe&&Ut.instanceColor!==null,supportsVertexTextures:x,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Dr,map:Ie,matcap:je,envMap:et,envMapMode:et&&Zt.mapping,envMapCubeUVHeight:zt,aoMap:ve,lightMap:jt,bumpMap:Et,normalMap:Qt,displacementMap:x&&Xe,emissiveMap:Ae,normalMapObjectSpace:Qt&&C.normalMapType===Jy,normalMapTangentSpace:Qt&&C.normalMapType===Zh,metalnessMap:F,roughnessMap:U,anisotropy:pt,anisotropyMap:Re,clearcoat:le,clearcoatMap:ne,clearcoatNormalMap:Be,clearcoatRoughnessMap:pn,iridescence:fe,iridescenceMap:ae,iridescenceThicknessMap:yn,sheen:ce,sheenColorMap:tt,sheenRoughnessMap:kt,specularMap:be,specularColorMap:me,specularIntensityMap:ke,transmission:Ge,transmissionMap:ln,thicknessMap:vn,gradientMap:Qe,opaque:C.transparent===!1&&C.blending===Da,alphaMap:xe,alphaTest:N,alphaHash:st,combine:C.combine,mapUv:Ie&&v(C.map.channel),aoMapUv:ve&&v(C.aoMap.channel),lightMapUv:jt&&v(C.lightMap.channel),bumpMapUv:Et&&v(C.bumpMap.channel),normalMapUv:Qt&&v(C.normalMap.channel),displacementMapUv:Xe&&v(C.displacementMap.channel),emissiveMapUv:Ae&&v(C.emissiveMap.channel),metalnessMapUv:F&&v(C.metalnessMap.channel),roughnessMapUv:U&&v(C.roughnessMap.channel),anisotropyMapUv:Re&&v(C.anisotropyMap.channel),clearcoatMapUv:ne&&v(C.clearcoatMap.channel),clearcoatNormalMapUv:Be&&v(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pn&&v(C.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&v(C.iridescenceMap.channel),iridescenceThicknessMapUv:yn&&v(C.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&v(C.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(C.sheenRoughnessMap.channel),specularMapUv:be&&v(C.specularMap.channel),specularColorMapUv:me&&v(C.specularColorMap.channel),specularIntensityMapUv:ke&&v(C.specularIntensityMap.channel),transmissionMapUv:ln&&v(C.transmissionMap.channel),thicknessMapUv:vn&&v(C.thicknessMap.channel),alphaMapUv:xe&&v(C.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&(Qt||pt),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,vertexUv1s:$t,vertexUv2s:Bt,vertexUv3s:qt,pointsUvs:Ut.isPoints===!0&&!!ht.attributes.uv&&(Ie||xe),fog:!!K,useFog:C.fog===!0,fogExp2:K&&K.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:Ut.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Jt,morphTextureStride:_e,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:C.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ie&&C.map.isVideoTexture===!0&&$n.getTransfer(C.map.colorSpace)===li,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===_n,flipSided:C.side===ys,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionDerivatives:mt&&C.extensions.derivatives===!0,extensionFragDepth:mt&&C.extensions.fragDepth===!0,extensionDrawBuffers:mt&&C.extensions.drawBuffers===!0,extensionShaderTextureLOD:mt&&C.extensions.shaderTextureLOD===!0,extensionClipCullDistance:mt&&C.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()}}function g(C){let L=[];if(C.shaderID?L.push(C.shaderID):(L.push(C.customVertexShaderID),L.push(C.customFragmentShaderID)),C.defines!==void 0)for(let j in C.defines)L.push(j),L.push(C.defines[j]);return C.isRawShaderMaterial===!1&&(w(L,C),b(L,C),L.push(i.outputColorSpace)),L.push(C.customProgramCacheKey),L.join()}function w(C,L){C.push(L.precision),C.push(L.outputColorSpace),C.push(L.envMapMode),C.push(L.envMapCubeUVHeight),C.push(L.mapUv),C.push(L.alphaMapUv),C.push(L.lightMapUv),C.push(L.aoMapUv),C.push(L.bumpMapUv),C.push(L.normalMapUv),C.push(L.displacementMapUv),C.push(L.emissiveMapUv),C.push(L.metalnessMapUv),C.push(L.roughnessMapUv),C.push(L.anisotropyMapUv),C.push(L.clearcoatMapUv),C.push(L.clearcoatNormalMapUv),C.push(L.clearcoatRoughnessMapUv),C.push(L.iridescenceMapUv),C.push(L.iridescenceThicknessMapUv),C.push(L.sheenColorMapUv),C.push(L.sheenRoughnessMapUv),C.push(L.specularMapUv),C.push(L.specularColorMapUv),C.push(L.specularIntensityMapUv),C.push(L.transmissionMapUv),C.push(L.thicknessMapUv),C.push(L.combine),C.push(L.fogExp2),C.push(L.sizeAttenuation),C.push(L.morphTargetsCount),C.push(L.morphAttributeCount),C.push(L.numDirLights),C.push(L.numPointLights),C.push(L.numSpotLights),C.push(L.numSpotLightMaps),C.push(L.numHemiLights),C.push(L.numRectAreaLights),C.push(L.numDirLightShadows),C.push(L.numPointLightShadows),C.push(L.numSpotLightShadows),C.push(L.numSpotLightShadowsWithMaps),C.push(L.numLightProbes),C.push(L.shadowMapType),C.push(L.toneMapping),C.push(L.numClippingPlanes),C.push(L.numClipIntersection),C.push(L.depthPacking)}function b(C,L){o.disableAll(),L.isWebGL2&&o.enable(0),L.supportsVertexTextures&&o.enable(1),L.instancing&&o.enable(2),L.instancingColor&&o.enable(3),L.matcap&&o.enable(4),L.envMap&&o.enable(5),L.normalMapObjectSpace&&o.enable(6),L.normalMapTangentSpace&&o.enable(7),L.clearcoat&&o.enable(8),L.iridescence&&o.enable(9),L.alphaTest&&o.enable(10),L.vertexColors&&o.enable(11),L.vertexAlphas&&o.enable(12),L.vertexUv1s&&o.enable(13),L.vertexUv2s&&o.enable(14),L.vertexUv3s&&o.enable(15),L.vertexTangents&&o.enable(16),L.anisotropy&&o.enable(17),L.alphaHash&&o.enable(18),L.batching&&o.enable(19),C.push(o.mask),o.disableAll(),L.fog&&o.enable(0),L.useFog&&o.enable(1),L.flatShading&&o.enable(2),L.logarithmicDepthBuffer&&o.enable(3),L.skinning&&o.enable(4),L.morphTargets&&o.enable(5),L.morphNormals&&o.enable(6),L.morphColors&&o.enable(7),L.premultipliedAlpha&&o.enable(8),L.shadowMapEnabled&&o.enable(9),L.useLegacyLights&&o.enable(10),L.doubleSided&&o.enable(11),L.flipSided&&o.enable(12),L.useDepthPacking&&o.enable(13),L.dithering&&o.enable(14),L.transmission&&o.enable(15),L.sheen&&o.enable(16),L.opaque&&o.enable(17),L.pointsUvs&&o.enable(18),L.decodeVideoTexture&&o.enable(19),C.push(o.mask)}function P(C){let L=_[C.type],j;if(L){let G=fs[L];j=Kh.clone(G.uniforms)}else j=C.uniforms;return j}function R(C,L){let j;for(let G=0,Ut=h.length;G<Ut;G++){let K=h[G];if(K.cacheKey===L){j=K,++j.usedTimes;break}}return j===void 0&&(j=new V2(i,L,C,r),h.push(j)),j}function A(C){if(--C.usedTimes===0){let L=h.indexOf(C);h[L]=h[h.length-1],h.pop(),C.destroy()}}function O(C){c.remove(C)}function Z(){c.dispose()}return{getParameters:d,getProgramCacheKey:g,getUniforms:P,acquireProgram:R,releaseProgram:A,releaseShaderCache:O,programs:h,dispose:Z}}function X2(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function q2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function eg(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p,x,m,_,v,d){let g=i[t];return g===void 0?(g={id:p.id,object:p,geometry:x,material:m,groupOrder:_,renderOrder:p.renderOrder,z:v,group:d},i[t]=g):(g.id=p.id,g.object=p,g.geometry=x,g.material=m,g.groupOrder=_,g.renderOrder=p.renderOrder,g.z=v,g.group=d),t++,g}function o(p,x,m,_,v,d){let g=a(p,x,m,_,v,d);m.transmission>0?n.push(g):m.transparent===!0?s.push(g):e.push(g)}function c(p,x,m,_,v,d){let g=a(p,x,m,_,v,d);m.transmission>0?n.unshift(g):m.transparent===!0?s.unshift(g):e.unshift(g)}function h(p,x){e.length>1&&e.sort(p||q2),n.length>1&&n.sort(x||tg),s.length>1&&s.sort(x||tg)}function f(){for(let p=t,x=i.length;p<x;p++){let m=i[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function Y2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new eg,i.set(n,[a])):s>=r.length?(a=new eg,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new mn};break;case"SpotLight":e={position:new W,direction:new W,color:new mn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new mn,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new mn,groundColor:new mn};break;case"RectAreaLight":e={color:new mn,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Z2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var J2=0;function j2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function K2(i,t){let e=new $2,n=Z2(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new W);let r=new W,a=new Fn,o=new Fn;function c(f,p){let x=0,m=0,_=0;for(let G=0;G<9;G++)s.probe[G].set(0,0,0);let v=0,d=0,g=0,w=0,b=0,P=0,R=0,A=0,O=0,Z=0,C=0;f.sort(j2);let L=p===!0?Math.PI:1;for(let G=0,Ut=f.length;G<Ut;G++){let K=f[G],ht=K.color,vt=K.intensity,Zt=K.distance,zt=K.shadow&&K.shadow.map?K.shadow.map.texture:null;if(K.isAmbientLight)x+=ht.r*vt*L,m+=ht.g*vt*L,_+=ht.b*vt*L;else if(K.isLightProbe){for(let Vt=0;Vt<9;Vt++)s.probe[Vt].addScaledVector(K.sh.coefficients[Vt],vt);C++}else if(K.isDirectionalLight){let Vt=e.get(K);if(Vt.color.copy(K.color).multiplyScalar(K.intensity*L),K.castShadow){let Ft=K.shadow,Jt=n.get(K);Jt.shadowBias=Ft.bias,Jt.shadowNormalBias=Ft.normalBias,Jt.shadowRadius=Ft.radius,Jt.shadowMapSize=Ft.mapSize,s.directionalShadow[v]=Jt,s.directionalShadowMap[v]=zt,s.directionalShadowMatrix[v]=K.shadow.matrix,P++}s.directional[v]=Vt,v++}else if(K.isSpotLight){let Vt=e.get(K);Vt.position.setFromMatrixPosition(K.matrixWorld),Vt.color.copy(ht).multiplyScalar(vt*L),Vt.distance=Zt,Vt.coneCos=Math.cos(K.angle),Vt.penumbraCos=Math.cos(K.angle*(1-K.penumbra)),Vt.decay=K.decay,s.spot[g]=Vt;let Ft=K.shadow;if(K.map&&(s.spotLightMap[O]=K.map,O++,Ft.updateMatrices(K),K.castShadow&&Z++),s.spotLightMatrix[g]=Ft.matrix,K.castShadow){let Jt=n.get(K);Jt.shadowBias=Ft.bias,Jt.shadowNormalBias=Ft.normalBias,Jt.shadowRadius=Ft.radius,Jt.shadowMapSize=Ft.mapSize,s.spotShadow[g]=Jt,s.spotShadowMap[g]=zt,A++}g++}else if(K.isRectAreaLight){let Vt=e.get(K);Vt.color.copy(ht).multiplyScalar(vt),Vt.halfWidth.set(K.width*.5,0,0),Vt.halfHeight.set(0,K.height*.5,0),s.rectArea[w]=Vt,w++}else if(K.isPointLight){let Vt=e.get(K);if(Vt.color.copy(K.color).multiplyScalar(K.intensity*L),Vt.distance=K.distance,Vt.decay=K.decay,K.castShadow){let Ft=K.shadow,Jt=n.get(K);Jt.shadowBias=Ft.bias,Jt.shadowNormalBias=Ft.normalBias,Jt.shadowRadius=Ft.radius,Jt.shadowMapSize=Ft.mapSize,Jt.shadowCameraNear=Ft.camera.near,Jt.shadowCameraFar=Ft.camera.far,s.pointShadow[d]=Jt,s.pointShadowMap[d]=zt,s.pointShadowMatrix[d]=K.shadow.matrix,R++}s.point[d]=Vt,d++}else if(K.isHemisphereLight){let Vt=e.get(K);Vt.skyColor.copy(K.color).multiplyScalar(vt*L),Vt.groundColor.copy(K.groundColor).multiplyScalar(vt*L),s.hemi[b]=Vt,b++}}w>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Te.LTC_FLOAT_1,s.rectAreaLTC2=Te.LTC_FLOAT_2):(s.rectAreaLTC1=Te.LTC_HALF_1,s.rectAreaLTC2=Te.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Te.LTC_FLOAT_1,s.rectAreaLTC2=Te.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Te.LTC_HALF_1,s.rectAreaLTC2=Te.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=x,s.ambient[1]=m,s.ambient[2]=_;let j=s.hash;(j.directionalLength!==v||j.pointLength!==d||j.spotLength!==g||j.rectAreaLength!==w||j.hemiLength!==b||j.numDirectionalShadows!==P||j.numPointShadows!==R||j.numSpotShadows!==A||j.numSpotMaps!==O||j.numLightProbes!==C)&&(s.directional.length=v,s.spot.length=g,s.rectArea.length=w,s.point.length=d,s.hemi.length=b,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=A+O-Z,s.spotLightMap.length=O,s.numSpotLightShadowsWithMaps=Z,s.numLightProbes=C,j.directionalLength=v,j.pointLength=d,j.spotLength=g,j.rectAreaLength=w,j.hemiLength=b,j.numDirectionalShadows=P,j.numPointShadows=R,j.numSpotShadows=A,j.numSpotMaps=O,j.numLightProbes=C,s.version=J2++)}function h(f,p){let x=0,m=0,_=0,v=0,d=0,g=p.matrixWorldInverse;for(let w=0,b=f.length;w<b;w++){let P=f[w];if(P.isDirectionalLight){let R=s.directional[x];R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),x++}else if(P.isSpotLight){let R=s.spot[_];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),_++}else if(P.isRectAreaLight){let R=s.rectArea[v];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(g),o.identity(),a.copy(P.matrixWorld),a.premultiply(g),o.extractRotation(a),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(P.isPointLight){let R=s.point[m];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(g),m++}else if(P.isHemisphereLight){let R=s.hemi[d];R.direction.setFromMatrixPosition(P.matrixWorld),R.direction.transformDirection(g),d++}}}return{setup:c,setupView:h,state:s}}function ng(i,t){let e=new K2(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(p){n.push(p)}function o(p){s.push(p)}function c(p){e.setup(n,p)}function h(p){e.setupView(n,p)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Q2(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new ng(i,t),e.set(r,[c])):a>=o.length?(c=new ng(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var ld=class extends gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$y,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cd=class extends gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},tS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eS=`uniform sampler2D shadow_pass;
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
}`;function nS(i,t,e){let n=new Dl,s=new ue,r=new ue,a=new Gn,o=new ld({depthPacking:Zy}),c=new cd,h={},f=e.maxTextureSize,p={[ro]:ys,[ys]:ro,[_n]:_n},x=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:tS,fragmentShader:eS}),m=x.clone();m.defines.HORIZONTAL_PASS=1;let _=new In;_.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(_,x),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_g;let g=this.type;this.render=function(A,O,Z){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;let C=i.getRenderTarget(),L=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),G=i.state;G.setBlending(no),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let Ut=g!==Lr&&this.type===Lr,K=g===Lr&&this.type!==Lr;for(let ht=0,vt=A.length;ht<vt;ht++){let Zt=A[ht],zt=Zt.shadow;if(zt===void 0){console.warn("THREE.WebGLShadowMap:",Zt,"has no shadow.");continue}if(zt.autoUpdate===!1&&zt.needsUpdate===!1)continue;s.copy(zt.mapSize);let Vt=zt.getFrameExtents();if(s.multiply(Vt),r.copy(zt.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Vt.x),s.x=r.x*Vt.x,zt.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Vt.y),s.y=r.y*Vt.y,zt.mapSize.y=r.y)),zt.map===null||Ut===!0||K===!0){let Jt=this.type!==Lr?{minFilter:Ii,magFilter:Ii}:{};zt.map!==null&&zt.map.dispose(),zt.map=new Ur(s.x,s.y,Jt),zt.map.texture.name=Zt.name+".shadowMap",zt.camera.updateProjectionMatrix()}i.setRenderTarget(zt.map),i.clear();let Ft=zt.getViewportCount();for(let Jt=0;Jt<Ft;Jt++){let _e=zt.getViewport(Jt);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),G.viewport(a),zt.updateMatrices(Zt,Jt),n=zt.getFrustum(),P(O,Z,zt.camera,Zt,this.type)}zt.isPointLightShadow!==!0&&this.type===Lr&&w(zt,Z),zt.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(C,L,j)};function w(A,O){let Z=t.update(v);x.defines.VSM_SAMPLES!==A.blurSamples&&(x.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,x.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ur(s.x,s.y)),x.uniforms.shadow_pass.value=A.map.texture,x.uniforms.resolution.value=A.mapSize,x.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(O,null,Z,x,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(O,null,Z,m,v,null)}function b(A,O,Z,C){let L=null,j=Z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(j!==void 0)L=j;else if(L=Z.isPointLight===!0?c:o,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let G=L.uuid,Ut=O.uuid,K=h[G];K===void 0&&(K={},h[G]=K);let ht=K[Ut];ht===void 0&&(ht=L.clone(),K[Ut]=ht,O.addEventListener("dispose",R)),L=ht}if(L.visible=O.visible,L.wireframe=O.wireframe,C===Lr?L.side=O.shadowSide!==null?O.shadowSide:O.side:L.side=O.shadowSide!==null?O.shadowSide:p[O.side],L.alphaMap=O.alphaMap,L.alphaTest=O.alphaTest,L.map=O.map,L.clipShadows=O.clipShadows,L.clippingPlanes=O.clippingPlanes,L.clipIntersection=O.clipIntersection,L.displacementMap=O.displacementMap,L.displacementScale=O.displacementScale,L.displacementBias=O.displacementBias,L.wireframeLinewidth=O.wireframeLinewidth,L.linewidth=O.linewidth,Z.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let G=i.properties.get(L);G.light=Z}return L}function P(A,O,Z,C,L){if(A.visible===!1)return;if(A.layers.test(O.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===Lr)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld);let Ut=t.update(A),K=A.material;if(Array.isArray(K)){let ht=Ut.groups;for(let vt=0,Zt=ht.length;vt<Zt;vt++){let zt=ht[vt],Vt=K[zt.materialIndex];if(Vt&&Vt.visible){let Ft=b(A,Vt,C,L);A.onBeforeShadow(i,A,O,Z,Ut,Ft,zt),i.renderBufferDirect(Z,null,Ut,Ft,A,zt),A.onAfterShadow(i,A,O,Z,Ut,Ft,zt)}}}else if(K.visible){let ht=b(A,K,C,L);A.onBeforeShadow(i,A,O,Z,Ut,ht,null),i.renderBufferDirect(Z,null,Ut,ht,A,null),A.onAfterShadow(i,A,O,Z,Ut,ht,null)}}let G=A.children;for(let Ut=0,K=G.length;Ut<K;Ut++)P(G[Ut],O,Z,C,L)}function R(A){A.target.removeEventListener("dispose",R);for(let Z in h){let C=h[Z],L=A.target.uuid;L in C&&(C[L].dispose(),delete C[L])}}}function iS(i,t,e){let n=e.isWebGL2;function s(){let N=!1,st=new Gn,mt=null,$t=new Gn(0,0,0,0);return{setMask:function(Bt){mt!==Bt&&!N&&(i.colorMask(Bt,Bt,Bt,Bt),mt=Bt)},setLocked:function(Bt){N=Bt},setClear:function(Bt,qt,pe,Ce,Ze){Ze===!0&&(Bt*=Ce,qt*=Ce,pe*=Ce),st.set(Bt,qt,pe,Ce),$t.equals(st)===!1&&(i.clearColor(Bt,qt,pe,Ce),$t.copy(st))},reset:function(){N=!1,mt=null,$t.set(-1,0,0,0)}}}function r(){let N=!1,st=null,mt=null,$t=null;return{setTest:function(Bt){Bt?Ke(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Bt){st!==Bt&&!N&&(i.depthMask(Bt),st=Bt)},setFunc:function(Bt){if(mt!==Bt){switch(Bt){case wy:i.depthFunc(i.NEVER);break;case Ty:i.depthFunc(i.ALWAYS);break;case Ay:i.depthFunc(i.LESS);break;case ih:i.depthFunc(i.LEQUAL);break;case Ry:i.depthFunc(i.EQUAL);break;case Cy:i.depthFunc(i.GEQUAL);break;case Py:i.depthFunc(i.GREATER);break;case Ly:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Bt}},setLocked:function(Bt){N=Bt},setClear:function(Bt){$t!==Bt&&(i.clearDepth(Bt),$t=Bt)},reset:function(){N=!1,st=null,mt=null,$t=null}}}function a(){let N=!1,st=null,mt=null,$t=null,Bt=null,qt=null,pe=null,Ce=null,Ze=null;return{setTest:function(Me){N||(Me?Ke(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(Me){st!==Me&&!N&&(i.stencilMask(Me),st=Me)},setFunc:function(Me,Ne,rn){(mt!==Me||$t!==Ne||Bt!==rn)&&(i.stencilFunc(Me,Ne,rn),mt=Me,$t=Ne,Bt=rn)},setOp:function(Me,Ne,rn){(qt!==Me||pe!==Ne||Ce!==rn)&&(i.stencilOp(Me,Ne,rn),qt=Me,pe=Ne,Ce=rn)},setLocked:function(Me){N=Me},setClear:function(Me){Ze!==Me&&(i.clearStencil(Me),Ze=Me)},reset:function(){N=!1,st=null,mt=null,$t=null,Bt=null,qt=null,pe=null,Ce=null,Ze=null}}}let o=new s,c=new r,h=new a,f=new WeakMap,p=new WeakMap,x={},m={},_=new WeakMap,v=[],d=null,g=!1,w=null,b=null,P=null,R=null,A=null,O=null,Z=null,C=new mn(0,0,0),L=0,j=!1,G=null,Ut=null,K=null,ht=null,vt=null,Zt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),zt=!1,Vt=0,Ft=i.getParameter(i.VERSION);Ft.indexOf("WebGL")!==-1?(Vt=parseFloat(/^WebGL (\d)/.exec(Ft)[1]),zt=Vt>=1):Ft.indexOf("OpenGL ES")!==-1&&(Vt=parseFloat(/^OpenGL ES (\d)/.exec(Ft)[1]),zt=Vt>=2);let Jt=null,_e={},Nt=i.getParameter(i.SCISSOR_BOX),ee=i.getParameter(i.VIEWPORT),ie=new Gn().fromArray(Nt),Ee=new Gn().fromArray(ee);function we(N,st,mt,$t){let Bt=new Uint8Array(4),qt=i.createTexture();i.bindTexture(N,qt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<mt;pe++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(st,0,i.RGBA,1,1,$t,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(st+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return qt}let Fe={};Fe[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Fe[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Fe[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Fe[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),Ke(i.DEPTH_TEST),c.setFunc(ih),Ae(!1),F(Om),Ke(i.CULL_FACE),Qt(no);function Ke(N){x[N]!==!0&&(i.enable(N),x[N]=!0)}function Ie(N){x[N]!==!1&&(i.disable(N),x[N]=!1)}function je(N,st){return m[N]!==st?(i.bindFramebuffer(N,st),m[N]=st,n&&(N===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=st),N===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=st)),!0):!1}function et(N,st){let mt=v,$t=!1;if(N)if(mt=_.get(st),mt===void 0&&(mt=[],_.set(st,mt)),N.isWebGLMultipleRenderTargets){let Bt=N.texture;if(mt.length!==Bt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let qt=0,pe=Bt.length;qt<pe;qt++)mt[qt]=i.COLOR_ATTACHMENT0+qt;mt.length=Bt.length,$t=!0}}else mt[0]!==i.COLOR_ATTACHMENT0&&(mt[0]=i.COLOR_ATTACHMENT0,$t=!0);else mt[0]!==i.BACK&&(mt[0]=i.BACK,$t=!0);$t&&(e.isWebGL2?i.drawBuffers(mt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(mt))}function ve(N){return d!==N?(i.useProgram(N),d=N,!0):!1}let jt={[Lo]:i.FUNC_ADD,[hy]:i.FUNC_SUBTRACT,[uy]:i.FUNC_REVERSE_SUBTRACT};if(n)jt[km]=i.MIN,jt[Hm]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(jt[km]=N.MIN_EXT,jt[Hm]=N.MAX_EXT)}let Et={[fy]:i.ZERO,[dy]:i.ONE,[py]:i.SRC_COLOR,[Wf]:i.SRC_ALPHA,[vy]:i.SRC_ALPHA_SATURATE,[yy]:i.DST_COLOR,[gy]:i.DST_ALPHA,[my]:i.ONE_MINUS_SRC_COLOR,[Xf]:i.ONE_MINUS_SRC_ALPHA,[_y]:i.ONE_MINUS_DST_COLOR,[xy]:i.ONE_MINUS_DST_ALPHA,[by]:i.CONSTANT_COLOR,[My]:i.ONE_MINUS_CONSTANT_COLOR,[Sy]:i.CONSTANT_ALPHA,[Ey]:i.ONE_MINUS_CONSTANT_ALPHA};function Qt(N,st,mt,$t,Bt,qt,pe,Ce,Ze,Me){if(N===no){g===!0&&(Ie(i.BLEND),g=!1);return}if(g===!1&&(Ke(i.BLEND),g=!0),N!==cy){if(N!==w||Me!==j){if((b!==Lo||A!==Lo)&&(i.blendEquation(i.FUNC_ADD),b=Lo,A=Lo),Me)switch(N){case Da:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fm:i.blendFunc(i.ONE,i.ONE);break;case Bm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Da:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fm:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}P=null,R=null,O=null,Z=null,C.set(0,0,0),L=0,w=N,j=Me}return}Bt=Bt||st,qt=qt||mt,pe=pe||$t,(st!==b||Bt!==A)&&(i.blendEquationSeparate(jt[st],jt[Bt]),b=st,A=Bt),(mt!==P||$t!==R||qt!==O||pe!==Z)&&(i.blendFuncSeparate(Et[mt],Et[$t],Et[qt],Et[pe]),P=mt,R=$t,O=qt,Z=pe),(Ce.equals(C)===!1||Ze!==L)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Ze),C.copy(Ce),L=Ze),w=N,j=!1}function Xe(N,st){N.side===_n?Ie(i.CULL_FACE):Ke(i.CULL_FACE);let mt=N.side===ys;st&&(mt=!mt),Ae(mt),N.blending===Da&&N.transparent===!1?Qt(no):Qt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),c.setFunc(N.depthFunc),c.setTest(N.depthTest),c.setMask(N.depthWrite),o.setMask(N.colorWrite);let $t=N.stencilWrite;h.setTest($t),$t&&(h.setMask(N.stencilWriteMask),h.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),h.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ke(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(N){G!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),G=N)}function F(N){N!==ay?(Ke(i.CULL_FACE),N!==Ut&&(N===Om?i.cullFace(i.BACK):N===ly?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),Ut=N}function U(N){N!==K&&(zt&&i.lineWidth(N),K=N)}function pt(N,st,mt){N?(Ke(i.POLYGON_OFFSET_FILL),(ht!==st||vt!==mt)&&(i.polygonOffset(st,mt),ht=st,vt=mt)):Ie(i.POLYGON_OFFSET_FILL)}function le(N){N?Ke(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function fe(N){N===void 0&&(N=i.TEXTURE0+Zt-1),Jt!==N&&(i.activeTexture(N),Jt=N)}function ce(N,st,mt){mt===void 0&&(Jt===null?mt=i.TEXTURE0+Zt-1:mt=Jt);let $t=_e[mt];$t===void 0&&($t={type:void 0,texture:void 0},_e[mt]=$t),($t.type!==N||$t.texture!==st)&&(Jt!==mt&&(i.activeTexture(mt),Jt=mt),i.bindTexture(N,st||Fe[N]),$t.type=N,$t.texture=st)}function Ge(){let N=_e[Jt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Re(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pn(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function yn(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function kt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ke(N){ie.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ie.copy(N))}function ln(N){Ee.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ee.copy(N))}function vn(N,st){let mt=p.get(st);mt===void 0&&(mt=new WeakMap,p.set(st,mt));let $t=mt.get(N);$t===void 0&&($t=i.getUniformBlockIndex(st,N.name),mt.set(N,$t))}function Qe(N,st){let $t=p.get(st).get(N);f.get(st)!==$t&&(i.uniformBlockBinding(st,$t,N.__bindingPointIndex),f.set(st,$t))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),x={},Jt=null,_e={},m={},_=new WeakMap,v=[],d=null,g=!1,w=null,b=null,P=null,R=null,A=null,O=null,Z=null,C=new mn(0,0,0),L=0,j=!1,G=null,Ut=null,K=null,ht=null,vt=null,ie.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:Ke,disable:Ie,bindFramebuffer:je,drawBuffers:et,useProgram:ve,setBlending:Qt,setMaterial:Xe,setFlipSided:Ae,setCullFace:F,setLineWidth:U,setPolygonOffset:pt,setScissorTest:le,activeTexture:fe,bindTexture:ce,unbindTexture:Ge,compressedTexImage2D:Re,compressedTexImage3D:ne,texImage2D:be,texImage3D:me,updateUBOMapping:vn,uniformBlockBinding:Qe,texStorage2D:tt,texStorage3D:kt,texSubImage2D:Be,texSubImage3D:pn,compressedTexSubImage2D:ae,compressedTexSubImage3D:yn,scissor:ke,viewport:ln,reset:xe}}function sS(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new WeakMap,p,x=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,U){return m?new OffscreenCanvas(F,U):uh("canvas")}function v(F,U,pt,le){let fe=1;if((F.width>le||F.height>le)&&(fe=le/Math.max(F.width,F.height)),fe<1||U===!0)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap){let ce=U?hh:Math.floor,Ge=ce(fe*F.width),Re=ce(fe*F.height);p===void 0&&(p=_(Ge,Re));let ne=pt?_(Ge,Re):p;return ne.width=Ge,ne.height=Re,ne.getContext("2d").drawImage(F,0,0,Ge,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+Ge+"x"+Re+")."),ne}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),F;return F}function d(F){return jf(F.width)&&jf(F.height)}function g(F){return o?!1:F.wrapS!==tr||F.wrapT!==tr||F.minFilter!==Ii&&F.minFilter!==xs}function w(F,U){return F.generateMipmaps&&U&&F.minFilter!==Ii&&F.minFilter!==xs}function b(F){i.generateMipmap(F)}function P(F,U,pt,le,fe=!1){if(o===!1)return U;if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ce=U;if(U===i.RED&&(pt===i.FLOAT&&(ce=i.R32F),pt===i.HALF_FLOAT&&(ce=i.R16F),pt===i.UNSIGNED_BYTE&&(ce=i.R8)),U===i.RED_INTEGER&&(pt===i.UNSIGNED_BYTE&&(ce=i.R8UI),pt===i.UNSIGNED_SHORT&&(ce=i.R16UI),pt===i.UNSIGNED_INT&&(ce=i.R32UI),pt===i.BYTE&&(ce=i.R8I),pt===i.SHORT&&(ce=i.R16I),pt===i.INT&&(ce=i.R32I)),U===i.RG&&(pt===i.FLOAT&&(ce=i.RG32F),pt===i.HALF_FLOAT&&(ce=i.RG16F),pt===i.UNSIGNED_BYTE&&(ce=i.RG8)),U===i.RGBA){let Ge=fe?oh:$n.getTransfer(le);pt===i.FLOAT&&(ce=i.RGBA32F),pt===i.HALF_FLOAT&&(ce=i.RGBA16F),pt===i.UNSIGNED_BYTE&&(ce=Ge===li?i.SRGB8_ALPHA8:i.RGBA8),pt===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),pt===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ce}function R(F,U,pt){return w(F,pt)===!0||F.isFramebufferTexture&&F.minFilter!==Ii&&F.minFilter!==xs?Math.log2(Math.max(U.width,U.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?U.mipmaps.length:1}function A(F){return F===Ii||F===Vm||F===hf?i.NEAREST:i.LINEAR}function O(F){let U=F.target;U.removeEventListener("dispose",O),C(U),U.isVideoTexture&&f.delete(U)}function Z(F){let U=F.target;U.removeEventListener("dispose",Z),j(U)}function C(F){let U=n.get(F);if(U.__webglInit===void 0)return;let pt=F.source,le=x.get(pt);if(le){let fe=le[U.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&L(F),Object.keys(le).length===0&&x.delete(pt)}n.remove(F)}function L(F){let U=n.get(F);i.deleteTexture(U.__webglTexture);let pt=F.source,le=x.get(pt);delete le[U.__cacheKey],a.memory.textures--}function j(F){let U=F.texture,pt=n.get(F),le=n.get(U);if(le.__webglTexture!==void 0&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(pt.__webglFramebuffer[fe]))for(let ce=0;ce<pt.__webglFramebuffer[fe].length;ce++)i.deleteFramebuffer(pt.__webglFramebuffer[fe][ce]);else i.deleteFramebuffer(pt.__webglFramebuffer[fe]);pt.__webglDepthbuffer&&i.deleteRenderbuffer(pt.__webglDepthbuffer[fe])}else{if(Array.isArray(pt.__webglFramebuffer))for(let fe=0;fe<pt.__webglFramebuffer.length;fe++)i.deleteFramebuffer(pt.__webglFramebuffer[fe]);else i.deleteFramebuffer(pt.__webglFramebuffer);if(pt.__webglDepthbuffer&&i.deleteRenderbuffer(pt.__webglDepthbuffer),pt.__webglMultisampledFramebuffer&&i.deleteFramebuffer(pt.__webglMultisampledFramebuffer),pt.__webglColorRenderbuffer)for(let fe=0;fe<pt.__webglColorRenderbuffer.length;fe++)pt.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(pt.__webglColorRenderbuffer[fe]);pt.__webglDepthRenderbuffer&&i.deleteRenderbuffer(pt.__webglDepthRenderbuffer)}if(F.isWebGLMultipleRenderTargets)for(let fe=0,ce=U.length;fe<ce;fe++){let Ge=n.get(U[fe]);Ge.__webglTexture&&(i.deleteTexture(Ge.__webglTexture),a.memory.textures--),n.remove(U[fe])}n.remove(U),n.remove(F)}let G=0;function Ut(){G=0}function K(){let F=G;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),G+=1,F}function ht(F){let U=[];return U.push(F.wrapS),U.push(F.wrapT),U.push(F.wrapR||0),U.push(F.magFilter),U.push(F.minFilter),U.push(F.anisotropy),U.push(F.internalFormat),U.push(F.format),U.push(F.type),U.push(F.generateMipmaps),U.push(F.premultiplyAlpha),U.push(F.flipY),U.push(F.unpackAlignment),U.push(F.colorSpace),U.join()}function vt(F,U){let pt=n.get(F);if(F.isVideoTexture&&Xe(F),F.isRenderTargetTexture===!1&&F.version>0&&pt.__version!==F.version){let le=F.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(pt,F,U);return}}e.bindTexture(i.TEXTURE_2D,pt.__webglTexture,i.TEXTURE0+U)}function Zt(F,U){let pt=n.get(F);if(F.version>0&&pt.__version!==F.version){ie(pt,F,U);return}e.bindTexture(i.TEXTURE_2D_ARRAY,pt.__webglTexture,i.TEXTURE0+U)}function zt(F,U){let pt=n.get(F);if(F.version>0&&pt.__version!==F.version){ie(pt,F,U);return}e.bindTexture(i.TEXTURE_3D,pt.__webglTexture,i.TEXTURE0+U)}function Vt(F,U){let pt=n.get(F);if(F.version>0&&pt.__version!==F.version){Ee(pt,F,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture,i.TEXTURE0+U)}let Ft={[oo]:i.REPEAT,[tr]:i.CLAMP_TO_EDGE,[$f]:i.MIRRORED_REPEAT},Jt={[Ii]:i.NEAREST,[Vm]:i.NEAREST_MIPMAP_NEAREST,[hf]:i.NEAREST_MIPMAP_LINEAR,[xs]:i.LINEAR,[zy]:i.LINEAR_MIPMAP_NEAREST,[Cl]:i.LINEAR_MIPMAP_LINEAR},_e={[jy]:i.NEVER,[i_]:i.ALWAYS,[Ky]:i.LESS,[Cg]:i.LEQUAL,[Qy]:i.EQUAL,[n_]:i.GEQUAL,[t_]:i.GREATER,[e_]:i.NOTEQUAL};function Nt(F,U,pt){if(pt?(i.texParameteri(F,i.TEXTURE_WRAP_S,Ft[U.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ft[U.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ft[U.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Jt[U.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Jt[U.minFilter])):(i.texParameteri(F,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(F,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(U.wrapS!==tr||U.wrapT!==tr)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(F,i.TEXTURE_MAG_FILTER,A(U.magFilter)),i.texParameteri(F,i.TEXTURE_MIN_FILTER,A(U.minFilter)),U.minFilter!==Ii&&U.minFilter!==xs&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),U.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,_e[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let le=t.get("EXT_texture_filter_anisotropic");if(U.magFilter===Ii||U.minFilter!==hf&&U.minFilter!==Cl||U.type===eo&&t.has("OES_texture_float_linear")===!1||o===!1&&U.type===Pl&&t.has("OES_texture_half_float_linear")===!1)return;(U.anisotropy>1||n.get(U).__currentAnisotropy)&&(i.texParameterf(F,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy)}}function ee(F,U){let pt=!1;F.__webglInit===void 0&&(F.__webglInit=!0,U.addEventListener("dispose",O));let le=U.source,fe=x.get(le);fe===void 0&&(fe={},x.set(le,fe));let ce=ht(U);if(ce!==F.__cacheKey){fe[ce]===void 0&&(fe[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,pt=!0),fe[ce].usedTimes++;let Ge=fe[F.__cacheKey];Ge!==void 0&&(fe[F.__cacheKey].usedTimes--,Ge.usedTimes===0&&L(U)),F.__cacheKey=ce,F.__webglTexture=fe[ce].texture}return pt}function ie(F,U,pt){let le=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(le=i.TEXTURE_3D);let fe=ee(F,U),ce=U.source;e.bindTexture(le,F.__webglTexture,i.TEXTURE0+pt);let Ge=n.get(ce);if(ce.version!==Ge.__version||fe===!0){e.activeTexture(i.TEXTURE0+pt);let Re=$n.getPrimaries($n.workingColorSpace),ne=U.colorSpace===Xs?null:$n.getPrimaries(U.colorSpace),Be=U.colorSpace===Xs||Re===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let pn=g(U)&&d(U.image)===!1,ae=v(U.image,pn,!1,s.maxTextureSize);ae=Ae(U,ae);let yn=d(ae)||o,tt=r.convert(U.format,U.colorSpace),kt=r.convert(U.type),be=P(U.internalFormat,tt,kt,U.colorSpace,U.isVideoTexture);Nt(le,U,yn);let me,ke=U.mipmaps,ln=o&&U.isVideoTexture!==!0&&be!==Ag,vn=Ge.__version===void 0||fe===!0,Qe=R(U,ae,yn);if(U.isDepthTexture)be=i.DEPTH_COMPONENT,o?U.type===eo?be=i.DEPTH_COMPONENT32F:U.type===to?be=i.DEPTH_COMPONENT24:U.type===Do?be=i.DEPTH24_STENCIL8:be=i.DEPTH_COMPONENT16:U.type===eo&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),U.format===Uo&&be===i.DEPTH_COMPONENT&&U.type!==Fd&&U.type!==to&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),U.type=to,kt=r.convert(U.type)),U.format===Ba&&be===i.DEPTH_COMPONENT&&(be=i.DEPTH_STENCIL,U.type!==Do&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),U.type=Do,kt=r.convert(U.type))),vn&&(ln?e.texStorage2D(i.TEXTURE_2D,1,be,ae.width,ae.height):e.texImage2D(i.TEXTURE_2D,0,be,ae.width,ae.height,0,tt,kt,null));else if(U.isDataTexture)if(ke.length>0&&yn){ln&&vn&&e.texStorage2D(i.TEXTURE_2D,Qe,be,ke[0].width,ke[0].height);for(let xe=0,N=ke.length;xe<N;xe++)me=ke[xe],ln?e.texSubImage2D(i.TEXTURE_2D,xe,0,0,me.width,me.height,tt,kt,me.data):e.texImage2D(i.TEXTURE_2D,xe,be,me.width,me.height,0,tt,kt,me.data);U.generateMipmaps=!1}else ln?(vn&&e.texStorage2D(i.TEXTURE_2D,Qe,be,ae.width,ae.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,tt,kt,ae.data)):e.texImage2D(i.TEXTURE_2D,0,be,ae.width,ae.height,0,tt,kt,ae.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){ln&&vn&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,be,ke[0].width,ke[0].height,ae.depth);for(let xe=0,N=ke.length;xe<N;xe++)me=ke[xe],U.format!==er?tt!==null?ln?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,me.width,me.height,ae.depth,tt,me.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,be,me.width,me.height,ae.depth,0,me.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ln?e.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,me.width,me.height,ae.depth,tt,kt,me.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xe,be,me.width,me.height,ae.depth,0,tt,kt,me.data)}else{ln&&vn&&e.texStorage2D(i.TEXTURE_2D,Qe,be,ke[0].width,ke[0].height);for(let xe=0,N=ke.length;xe<N;xe++)me=ke[xe],U.format!==er?tt!==null?ln?e.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,me.width,me.height,tt,me.data):e.compressedTexImage2D(i.TEXTURE_2D,xe,be,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ln?e.texSubImage2D(i.TEXTURE_2D,xe,0,0,me.width,me.height,tt,kt,me.data):e.texImage2D(i.TEXTURE_2D,xe,be,me.width,me.height,0,tt,kt,me.data)}else if(U.isDataArrayTexture)ln?(vn&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,be,ae.width,ae.height,ae.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,tt,kt,ae.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ae.width,ae.height,ae.depth,0,tt,kt,ae.data);else if(U.isData3DTexture)ln?(vn&&e.texStorage3D(i.TEXTURE_3D,Qe,be,ae.width,ae.height,ae.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,tt,kt,ae.data)):e.texImage3D(i.TEXTURE_3D,0,be,ae.width,ae.height,ae.depth,0,tt,kt,ae.data);else if(U.isFramebufferTexture){if(vn)if(ln)e.texStorage2D(i.TEXTURE_2D,Qe,be,ae.width,ae.height);else{let xe=ae.width,N=ae.height;for(let st=0;st<Qe;st++)e.texImage2D(i.TEXTURE_2D,st,be,xe,N,0,tt,kt,null),xe>>=1,N>>=1}}else if(ke.length>0&&yn){ln&&vn&&e.texStorage2D(i.TEXTURE_2D,Qe,be,ke[0].width,ke[0].height);for(let xe=0,N=ke.length;xe<N;xe++)me=ke[xe],ln?e.texSubImage2D(i.TEXTURE_2D,xe,0,0,tt,kt,me):e.texImage2D(i.TEXTURE_2D,xe,be,tt,kt,me);U.generateMipmaps=!1}else ln?(vn&&e.texStorage2D(i.TEXTURE_2D,Qe,be,ae.width,ae.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt,kt,ae)):e.texImage2D(i.TEXTURE_2D,0,be,tt,kt,ae);w(U,yn)&&b(le),Ge.__version=ce.version,U.onUpdate&&U.onUpdate(U)}F.__version=U.version}function Ee(F,U,pt){if(U.image.length!==6)return;let le=ee(F,U),fe=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+pt);let ce=n.get(fe);if(fe.version!==ce.__version||le===!0){e.activeTexture(i.TEXTURE0+pt);let Ge=$n.getPrimaries($n.workingColorSpace),Re=U.colorSpace===Xs?null:$n.getPrimaries(U.colorSpace),ne=U.colorSpace===Xs||Ge===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let Be=U.isCompressedTexture||U.image[0].isCompressedTexture,pn=U.image[0]&&U.image[0].isDataTexture,ae=[];for(let xe=0;xe<6;xe++)!Be&&!pn?ae[xe]=v(U.image[xe],!1,!0,s.maxCubemapSize):ae[xe]=pn?U.image[xe].image:U.image[xe],ae[xe]=Ae(U,ae[xe]);let yn=ae[0],tt=d(yn)||o,kt=r.convert(U.format,U.colorSpace),be=r.convert(U.type),me=P(U.internalFormat,kt,be,U.colorSpace),ke=o&&U.isVideoTexture!==!0,ln=ce.__version===void 0||le===!0,vn=R(U,yn,tt);Nt(i.TEXTURE_CUBE_MAP,U,tt);let Qe;if(Be){ke&&ln&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vn,me,yn.width,yn.height);for(let xe=0;xe<6;xe++){Qe=ae[xe].mipmaps;for(let N=0;N<Qe.length;N++){let st=Qe[N];U.format!==er?kt!==null?ke?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,N,0,0,st.width,st.height,kt,st.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,N,me,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,N,0,0,st.width,st.height,kt,be,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,N,me,st.width,st.height,0,kt,be,st.data)}}}else{Qe=U.mipmaps,ke&&ln&&(Qe.length>0&&vn++,e.texStorage2D(i.TEXTURE_CUBE_MAP,vn,me,ae[0].width,ae[0].height));for(let xe=0;xe<6;xe++)if(pn){ke?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ae[xe].width,ae[xe].height,kt,be,ae[xe].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,ae[xe].width,ae[xe].height,0,kt,be,ae[xe].data);for(let N=0;N<Qe.length;N++){let mt=Qe[N].image[xe].image;ke?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,N+1,0,0,mt.width,mt.height,kt,be,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,N+1,me,mt.width,mt.height,0,kt,be,mt.data)}}else{ke?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,kt,be,ae[xe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,me,kt,be,ae[xe]);for(let N=0;N<Qe.length;N++){let st=Qe[N];ke?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,N+1,0,0,kt,be,st.image[xe]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,N+1,me,kt,be,st.image[xe])}}}w(U,tt)&&b(i.TEXTURE_CUBE_MAP),ce.__version=fe.version,U.onUpdate&&U.onUpdate(U)}F.__version=U.version}function we(F,U,pt,le,fe,ce){let Ge=r.convert(pt.format,pt.colorSpace),Re=r.convert(pt.type),ne=P(pt.internalFormat,Ge,Re,pt.colorSpace);if(!n.get(U).__hasExternalTextures){let pn=Math.max(1,U.width>>ce),ae=Math.max(1,U.height>>ce);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?e.texImage3D(fe,ce,ne,pn,ae,U.depth,0,Ge,Re,null):e.texImage2D(fe,ce,ne,pn,ae,0,Ge,Re,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Qt(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,fe,n.get(pt).__webglTexture,0,Et(U)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,fe,n.get(pt).__webglTexture,ce),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(F,U,pt){if(i.bindRenderbuffer(i.RENDERBUFFER,F),U.depthBuffer&&!U.stencilBuffer){let le=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(pt||Qt(U)){let fe=U.depthTexture;fe&&fe.isDepthTexture&&(fe.type===eo?le=i.DEPTH_COMPONENT32F:fe.type===to&&(le=i.DEPTH_COMPONENT24));let ce=Et(U);Qt(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,le,U.width,U.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,le,U.width,U.height)}else i.renderbufferStorage(i.RENDERBUFFER,le,U.width,U.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,F)}else if(U.depthBuffer&&U.stencilBuffer){let le=Et(U);pt&&Qt(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,i.DEPTH24_STENCIL8,U.width,U.height):Qt(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,i.DEPTH24_STENCIL8,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,F)}else{let le=U.isWebGLMultipleRenderTargets===!0?U.texture:[U.texture];for(let fe=0;fe<le.length;fe++){let ce=le[fe],Ge=r.convert(ce.format,ce.colorSpace),Re=r.convert(ce.type),ne=P(ce.internalFormat,Ge,Re,ce.colorSpace),Be=Et(U);pt&&Qt(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,ne,U.width,U.height):Qt(U)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,ne,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,ne,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(F,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(U.depthTexture).__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),vt(U.depthTexture,0);let le=n.get(U.depthTexture).__webglTexture,fe=Et(U);if(U.depthTexture.format===Uo)Qt(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(U.depthTexture.format===Ba)Qt(U)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ie(F){let U=n.get(F),pt=F.isWebGLCubeRenderTarget===!0;if(F.depthTexture&&!U.__autoAllocateDepthBuffer){if(pt)throw new Error("target.depthTexture not supported in Cube render targets");Ke(U.__webglFramebuffer,F)}else if(pt){U.__webglDepthbuffer=[];for(let le=0;le<6;le++)e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[le]),U.__webglDepthbuffer[le]=i.createRenderbuffer(),Fe(U.__webglDepthbuffer[le],F,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer=i.createRenderbuffer(),Fe(U.__webglDepthbuffer,F,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(F,U,pt){let le=n.get(F);U!==void 0&&we(le.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),pt!==void 0&&Ie(F)}function et(F){let U=F.texture,pt=n.get(F),le=n.get(U);F.addEventListener("dispose",Z),F.isWebGLMultipleRenderTargets!==!0&&(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=U.version,a.memory.textures++);let fe=F.isWebGLCubeRenderTarget===!0,ce=F.isWebGLMultipleRenderTargets===!0,Ge=d(F)||o;if(fe){pt.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(o&&U.mipmaps&&U.mipmaps.length>0){pt.__webglFramebuffer[Re]=[];for(let ne=0;ne<U.mipmaps.length;ne++)pt.__webglFramebuffer[Re][ne]=i.createFramebuffer()}else pt.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(o&&U.mipmaps&&U.mipmaps.length>0){pt.__webglFramebuffer=[];for(let Re=0;Re<U.mipmaps.length;Re++)pt.__webglFramebuffer[Re]=i.createFramebuffer()}else pt.__webglFramebuffer=i.createFramebuffer();if(ce)if(s.drawBuffers){let Re=F.texture;for(let ne=0,Be=Re.length;ne<Be;ne++){let pn=n.get(Re[ne]);pn.__webglTexture===void 0&&(pn.__webglTexture=i.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&F.samples>0&&Qt(F)===!1){let Re=ce?U:[U];pt.__webglMultisampledFramebuffer=i.createFramebuffer(),pt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,pt.__webglMultisampledFramebuffer);for(let ne=0;ne<Re.length;ne++){let Be=Re[ne];pt.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,pt.__webglColorRenderbuffer[ne]);let pn=r.convert(Be.format,Be.colorSpace),ae=r.convert(Be.type),yn=P(Be.internalFormat,pn,ae,Be.colorSpace,F.isXRRenderTarget===!0),tt=Et(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,yn,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,pt.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(pt.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(pt.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){e.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,U,Ge);for(let Re=0;Re<6;Re++)if(o&&U.mipmaps&&U.mipmaps.length>0)for(let ne=0;ne<U.mipmaps.length;ne++)we(pt.__webglFramebuffer[Re][ne],F,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ne);else we(pt.__webglFramebuffer[Re],F,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);w(U,Ge)&&b(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ce){let Re=F.texture;for(let ne=0,Be=Re.length;ne<Be;ne++){let pn=Re[ne],ae=n.get(pn);e.bindTexture(i.TEXTURE_2D,ae.__webglTexture),Nt(i.TEXTURE_2D,pn,Ge),we(pt.__webglFramebuffer,F,pn,i.COLOR_ATTACHMENT0+ne,i.TEXTURE_2D,0),w(pn,Ge)&&b(i.TEXTURE_2D)}e.unbindTexture()}else{let Re=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(o?Re=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(Re,le.__webglTexture),Nt(Re,U,Ge),o&&U.mipmaps&&U.mipmaps.length>0)for(let ne=0;ne<U.mipmaps.length;ne++)we(pt.__webglFramebuffer[ne],F,U,i.COLOR_ATTACHMENT0,Re,ne);else we(pt.__webglFramebuffer,F,U,i.COLOR_ATTACHMENT0,Re,0);w(U,Ge)&&b(Re),e.unbindTexture()}F.depthBuffer&&Ie(F)}function ve(F){let U=d(F)||o,pt=F.isWebGLMultipleRenderTargets===!0?F.texture:[F.texture];for(let le=0,fe=pt.length;le<fe;le++){let ce=pt[le];if(w(ce,U)){let Ge=F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Re=n.get(ce).__webglTexture;e.bindTexture(Ge,Re),b(Ge),e.unbindTexture()}}}function jt(F){if(o&&F.samples>0&&Qt(F)===!1){let U=F.isWebGLMultipleRenderTargets?F.texture:[F.texture],pt=F.width,le=F.height,fe=i.COLOR_BUFFER_BIT,ce=[],Ge=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(F),ne=F.isWebGLMultipleRenderTargets===!0;if(ne)for(let Be=0;Be<U.length;Be++)e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Be=0;Be<U.length;Be++){ce.push(i.COLOR_ATTACHMENT0+Be),F.depthBuffer&&ce.push(Ge);let pn=Re.__ignoreDepthValues!==void 0?Re.__ignoreDepthValues:!1;if(pn===!1&&(F.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),ne&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Be]),pn===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ge]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ge])),ne){let ae=n.get(U[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,pt,le,0,0,pt,le,fe,i.NEAREST),h&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Be=0;Be<U.length;Be++){e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Be]);let pn=n.get(U[Be]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,pn,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}}function Et(F){return Math.min(s.maxSamples,F.samples)}function Qt(F){let U=n.get(F);return o&&F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Xe(F){let U=a.render.frame;f.get(F)!==U&&(f.set(F,U),F.update())}function Ae(F,U){let pt=F.colorSpace,le=F.format,fe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||F.format===Jf||pt!==Dr&&pt!==Xs&&($n.getTransfer(pt)===li?o===!1?t.has("EXT_sRGB")===!0&&le===er?(F.format=Jf,F.minFilter=xs,F.generateMipmaps=!1):U=fh.sRGBToLinear(U):(le!==er||fe!==so)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",pt)),U}this.allocateTextureUnit=K,this.resetTextureUnits=Ut,this.setTexture2D=vt,this.setTexture2DArray=Zt,this.setTexture3D=zt,this.setTextureCube=Vt,this.rebindTextures=je,this.setupRenderTarget=et,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Qt}function rS(i,t,e){let n=e.isWebGL2;function s(r,a=Xs){let o,c=$n.getTransfer(a);if(r===so)return i.UNSIGNED_BYTE;if(r===Mg)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Sg)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ky)return i.BYTE;if(r===Hy)return i.SHORT;if(r===Fd)return i.UNSIGNED_SHORT;if(r===bg)return i.INT;if(r===to)return i.UNSIGNED_INT;if(r===eo)return i.FLOAT;if(r===Pl)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Vy)return i.ALPHA;if(r===er)return i.RGBA;if(r===Gy)return i.LUMINANCE;if(r===Wy)return i.LUMINANCE_ALPHA;if(r===Uo)return i.DEPTH_COMPONENT;if(r===Ba)return i.DEPTH_STENCIL;if(r===Jf)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Xy)return i.RED;if(r===Eg)return i.RED_INTEGER;if(r===qy)return i.RG;if(r===wg)return i.RG_INTEGER;if(r===Tg)return i.RGBA_INTEGER;if(r===uf||r===ff||r===df||r===pf)if(c===li)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===uf)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ff)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===df)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===pf)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===uf)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ff)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===df)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===pf)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gm||r===Wm||r===Xm||r===qm)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Gm)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Wm)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Xm)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===qm)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ag)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ym||r===$m)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ym)return c===li?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===$m)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Zm||r===Jm||r===jm||r===Km||r===Qm||r===t0||r===e0||r===n0||r===i0||r===s0||r===r0||r===o0||r===a0||r===l0)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Zm)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Jm)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===jm)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Km)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Qm)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===t0)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===e0)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===n0)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===i0)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===s0)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===r0)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===o0)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===a0)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===l0)return c===li?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===mf||r===c0||r===h0)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===mf)return c===li?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===c0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===h0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yy||r===u0||r===f0||r===d0)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===mf)return o.COMPRESSED_RED_RGTC1_EXT;if(r===u0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===f0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===d0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Do?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var hd=class extends $i{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ln=class extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},oS={type:"move"},Tl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),g=this._getHandJoint(h,v);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let f=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],x=f.position.distanceTo(p.position),m=.02,_=.005;h.inputState.pinching&&x>m+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&x<=m-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(oS)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ud=class extends mr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,f=null,p=null,x=null,m=null,_=null,v=e.getContextAttributes(),d=null,g=null,w=[],b=[],P=new ue,R=null,A=new $i;A.layers.enable(1),A.viewport=new Gn;let O=new $i;O.layers.enable(2),O.viewport=new Gn;let Z=[A,O],C=new hd;C.layers.enable(1),C.layers.enable(2);let L=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Nt){let ee=w[Nt];return ee===void 0&&(ee=new Tl,w[Nt]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Nt){let ee=w[Nt];return ee===void 0&&(ee=new Tl,w[Nt]=ee),ee.getGripSpace()},this.getHand=function(Nt){let ee=w[Nt];return ee===void 0&&(ee=new Tl,w[Nt]=ee),ee.getHandSpace()};function G(Nt){let ee=b.indexOf(Nt.inputSource);if(ee===-1)return;let ie=w[ee];ie!==void 0&&(ie.update(Nt.inputSource,Nt.frame,h||a),ie.dispatchEvent({type:Nt.type,data:Nt.inputSource}))}function Ut(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Ut),s.removeEventListener("inputsourceschange",K);for(let Nt=0;Nt<w.length;Nt++){let ee=b[Nt];ee!==null&&(b[Nt]=null,w[Nt].disconnect(ee))}L=null,j=null,t.setRenderTarget(d),m=null,x=null,p=null,s=null,g=null,_e.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Nt){r=Nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Nt){o=Nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Nt){h=Nt},this.getBaseLayer=function(){return x!==null?x:m},this.getBinding=function(){return p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Nt){if(s=Nt,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Ut),s.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ee={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,ee),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new Ur(m.framebufferWidth,m.framebufferHeight,{format:er,type:so,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let ee=null,ie=null,Ee=null;v.depth&&(Ee=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ee=v.stencil?Ba:Uo,ie=v.stencil?Do:to);let we={colorFormat:e.RGBA8,depthFormat:Ee,scaleFactor:r};p=new XRWebGLBinding(s,e),x=p.createProjectionLayer(we),s.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),g=new Ur(x.textureWidth,x.textureHeight,{format:er,type:so,depthTexture:new Mh(x.textureWidth,x.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0});let Fe=t.properties.get(g);Fe.__ignoreDepthValues=x.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function K(Nt){for(let ee=0;ee<Nt.removed.length;ee++){let ie=Nt.removed[ee],Ee=b.indexOf(ie);Ee>=0&&(b[Ee]=null,w[Ee].disconnect(ie))}for(let ee=0;ee<Nt.added.length;ee++){let ie=Nt.added[ee],Ee=b.indexOf(ie);if(Ee===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=b.length){b.push(ie),Ee=Fe;break}else if(b[Fe]===null){b[Fe]=ie,Ee=Fe;break}if(Ee===-1)break}let we=w[Ee];we&&we.connect(ie)}}let ht=new W,vt=new W;function Zt(Nt,ee,ie){ht.setFromMatrixPosition(ee.matrixWorld),vt.setFromMatrixPosition(ie.matrixWorld);let Ee=ht.distanceTo(vt),we=ee.projectionMatrix.elements,Fe=ie.projectionMatrix.elements,Ke=we[14]/(we[10]-1),Ie=we[14]/(we[10]+1),je=(we[9]+1)/we[5],et=(we[9]-1)/we[5],ve=(we[8]-1)/we[0],jt=(Fe[8]+1)/Fe[0],Et=Ke*ve,Qt=Ke*jt,Xe=Ee/(-ve+jt),Ae=Xe*-ve;ee.matrixWorld.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.translateX(Ae),Nt.translateZ(Xe),Nt.matrixWorld.compose(Nt.position,Nt.quaternion,Nt.scale),Nt.matrixWorldInverse.copy(Nt.matrixWorld).invert();let F=Ke+Xe,U=Ie+Xe,pt=Et-Ae,le=Qt+(Ee-Ae),fe=je*Ie/U*F,ce=et*Ie/U*F;Nt.projectionMatrix.makePerspective(pt,le,fe,ce,F,U),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert()}function zt(Nt,ee){ee===null?Nt.matrixWorld.copy(Nt.matrix):Nt.matrixWorld.multiplyMatrices(ee.matrixWorld,Nt.matrix),Nt.matrixWorldInverse.copy(Nt.matrixWorld).invert()}this.updateCamera=function(Nt){if(s===null)return;C.near=O.near=A.near=Nt.near,C.far=O.far=A.far=Nt.far,(L!==C.near||j!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,j=C.far);let ee=Nt.parent,ie=C.cameras;zt(C,ee);for(let Ee=0;Ee<ie.length;Ee++)zt(ie[Ee],ee);ie.length===2?Zt(C,A,O):C.projectionMatrix.copy(A.projectionMatrix),Vt(Nt,C,ee)};function Vt(Nt,ee,ie){ie===null?Nt.matrix.copy(ee.matrixWorld):(Nt.matrix.copy(ie.matrixWorld),Nt.matrix.invert(),Nt.matrix.multiply(ee.matrixWorld)),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.updateMatrixWorld(!0),Nt.projectionMatrix.copy(ee.projectionMatrix),Nt.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Nt.isPerspectiveCamera&&(Nt.fov=Ll*2*Math.atan(1/Nt.projectionMatrix.elements[5]),Nt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&m===null))return c},this.setFoveation=function(Nt){c=Nt,x!==null&&(x.fixedFoveation=Nt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Nt)};let Ft=null;function Jt(Nt,ee){if(f=ee.getViewerPose(h||a),_=ee,f!==null){let ie=f.views;m!==null&&(t.setRenderTargetFramebuffer(g,m.framebuffer),t.setRenderTarget(g));let Ee=!1;ie.length!==C.cameras.length&&(C.cameras.length=0,Ee=!0);for(let we=0;we<ie.length;we++){let Fe=ie[we],Ke=null;if(m!==null)Ke=m.getViewport(Fe);else{let je=p.getViewSubImage(x,Fe);Ke=je.viewport,we===0&&(t.setRenderTargetTextures(g,je.colorTexture,x.ignoreDepthValues?void 0:je.depthStencilTexture),t.setRenderTarget(g))}let Ie=Z[we];Ie===void 0&&(Ie=new $i,Ie.layers.enable(we),Ie.viewport=new Gn,Z[we]=Ie),Ie.matrix.fromArray(Fe.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Fe.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),we===0&&(C.matrix.copy(Ie.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ee===!0&&C.cameras.push(Ie)}}for(let ie=0;ie<w.length;ie++){let Ee=b[ie],we=w[ie];Ee!==null&&we!==void 0&&we.update(Ee,ee,h||a)}Ft&&Ft(Nt,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),_=null}let _e=new Dg;_e.setAnimationLoop(Jt),this.setAnimationLoop=function(Nt){Ft=Nt},this.dispose=function(){}}};function aS(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,Ig(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,w,b,P){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(d,g):g.isMeshToonMaterial?(r(d,g),p(d,g)):g.isMeshPhongMaterial?(r(d,g),f(d,g)):g.isMeshStandardMaterial?(r(d,g),x(d,g),g.isMeshPhysicalMaterial&&m(d,g,P)):g.isMeshMatcapMaterial?(r(d,g),_(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),v(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?c(d,g,w,b):g.isSpriteMaterial?h(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===ys&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===ys&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let w=t.get(g).envMap;if(w&&(d.envMap.value=w,d.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap){d.lightMap.value=g.lightMap;let b=i._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=g.lightMapIntensity*b,e(g.lightMap,d.lightMapTransform)}g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function c(d,g,w,b){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*w,d.scale.value=b*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function f(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function p(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function x(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),t.get(g).envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,w){d.ior.value=g.ior,g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ys&&d.clearcoatNormalScale.value.negate())),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,g){g.matcap&&(d.matcap.value=g.matcap)}function v(d,g){let w=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lS(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(w,b){let P=b.program;n.uniformBlockBinding(w,P)}function h(w,b){let P=s[w.id];P===void 0&&(_(w),P=f(w),s[w.id]=P,w.addEventListener("dispose",d));let R=b.program;n.updateUBOMapping(w,R);let A=t.render.frame;r[w.id]!==A&&(x(w),r[w.id]=A)}function f(w){let b=p();w.__bindingPointIndex=b;let P=i.createBuffer(),R=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,P),P}function p(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(w){let b=s[w.id],P=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,O=P.length;A<O;A++){let Z=Array.isArray(P[A])?P[A]:[P[A]];for(let C=0,L=Z.length;C<L;C++){let j=Z[C];if(m(j,A,C,R)===!0){let G=j.__offset,Ut=Array.isArray(j.value)?j.value:[j.value],K=0;for(let ht=0;ht<Ut.length;ht++){let vt=Ut[ht],Zt=v(vt);typeof vt=="number"||typeof vt=="boolean"?(j.__data[0]=vt,i.bufferSubData(i.UNIFORM_BUFFER,G+K,j.__data)):vt.isMatrix3?(j.__data[0]=vt.elements[0],j.__data[1]=vt.elements[1],j.__data[2]=vt.elements[2],j.__data[3]=0,j.__data[4]=vt.elements[3],j.__data[5]=vt.elements[4],j.__data[6]=vt.elements[5],j.__data[7]=0,j.__data[8]=vt.elements[6],j.__data[9]=vt.elements[7],j.__data[10]=vt.elements[8],j.__data[11]=0):(vt.toArray(j.__data,K),K+=Zt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,j.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,b,P,R){let A=w.value,O=b+"_"+P;if(R[O]===void 0)return typeof A=="number"||typeof A=="boolean"?R[O]=A:R[O]=A.clone(),!0;{let Z=R[O];if(typeof A=="number"||typeof A=="boolean"){if(Z!==A)return R[O]=A,!0}else if(Z.equals(A)===!1)return Z.copy(A),!0}return!1}function _(w){let b=w.uniforms,P=0,R=16;for(let O=0,Z=b.length;O<Z;O++){let C=Array.isArray(b[O])?b[O]:[b[O]];for(let L=0,j=C.length;L<j;L++){let G=C[L],Ut=Array.isArray(G.value)?G.value:[G.value];for(let K=0,ht=Ut.length;K<ht;K++){let vt=Ut[K],Zt=v(vt),zt=P%R;zt!==0&&R-zt<Zt.boundary&&(P+=R-zt),G.__data=new Float32Array(Zt.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=P,P+=Zt.storage}}}let A=P%R;return A>0&&(P+=R-A),w.__size=P,w.__cache={},this}function v(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function d(w){let b=w.target;b.removeEventListener("dispose",d);let P=a.indexOf(b.__bindingPointIndex);a.splice(P,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:h,dispose:g}}var Ul=class{constructor(t={}){let{canvas:e=y_(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1}=t;this.isWebGLRenderer=!0;let x;n!==null?x=n.getContextAttributes().alpha:x=a;let m=new Uint32Array(4),_=new Int32Array(4),v=null,d=null,g=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vn,this._useLegacyLights=!1,this.toneMapping=io,this.toneMappingExposure=1;let b=this,P=!1,R=0,A=0,O=null,Z=-1,C=null,L=new Gn,j=new Gn,G=null,Ut=new mn(0),K=0,ht=e.width,vt=e.height,Zt=1,zt=null,Vt=null,Ft=new Gn(0,0,ht,vt),Jt=new Gn(0,0,ht,vt),_e=!1,Nt=new Dl,ee=!1,ie=!1,Ee=null,we=new Fn,Fe=new ue,Ke=new W,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function je(){return O===null?Zt:1}let et=n;function ve(H,xt){for(let Rt=0;Rt<H.length;Rt++){let bt=H[Rt],dt=e.getContext(bt,xt);if(dt!==null)return dt}return null}try{let H={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",st,!1),et===null){let xt=["webgl2","webgl","experimental-webgl"];if(b.isWebGL1Renderer===!0&&xt.shift(),et=ve(xt,H),et===null)throw ve(xt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&et instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),et.getShaderPrecisionFormat===void 0&&(et.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let jt,Et,Qt,Xe,Ae,F,U,pt,le,fe,ce,Ge,Re,ne,Be,pn,ae,yn,tt,kt,be,me,ke,ln;function vn(){jt=new AM(et),Et=new bM(et,jt,t),jt.init(Et),me=new rS(et,jt,Et),Qt=new iS(et,jt,Et),Xe=new PM(et),Ae=new X2,F=new sS(et,jt,Qt,Ae,Et,me,Xe),U=new SM(b),pt=new TM(b),le=new B_(et,Et),ke=new _M(et,jt,le,Et),fe=new RM(et,le,Xe,ke),ce=new UM(et,fe,le,Xe),tt=new DM(et,Et,F),pn=new MM(Ae),Ge=new W2(b,U,pt,jt,Et,ke,pn),Re=new aS(b,Ae),ne=new Y2,Be=new Q2(jt,Et),yn=new yM(b,U,pt,Qt,ce,x,c),ae=new nS(b,ce,Et),ln=new lS(et,Xe,Et,Qt),kt=new vM(et,jt,Xe,Et),be=new CM(et,jt,Xe,Et),Xe.programs=Ge.programs,b.capabilities=Et,b.extensions=jt,b.properties=Ae,b.renderLists=ne,b.shadowMap=ae,b.state=Qt,b.info=Xe}vn();let Qe=new ud(b,et);this.xr=Qe,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let H=jt.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=jt.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return Zt},this.setPixelRatio=function(H){H!==void 0&&(Zt=H,this.setSize(ht,vt,!1))},this.getSize=function(H){return H.set(ht,vt)},this.setSize=function(H,xt,Rt=!0){if(Qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ht=H,vt=xt,e.width=Math.floor(H*Zt),e.height=Math.floor(xt*Zt),Rt===!0&&(e.style.width=H+"px",e.style.height=xt+"px"),this.setViewport(0,0,H,xt)},this.getDrawingBufferSize=function(H){return H.set(ht*Zt,vt*Zt).floor()},this.setDrawingBufferSize=function(H,xt,Rt){ht=H,vt=xt,Zt=Rt,e.width=Math.floor(H*Rt),e.height=Math.floor(xt*Rt),this.setViewport(0,0,H,xt)},this.getCurrentViewport=function(H){return H.copy(L)},this.getViewport=function(H){return H.copy(Ft)},this.setViewport=function(H,xt,Rt,bt){H.isVector4?Ft.set(H.x,H.y,H.z,H.w):Ft.set(H,xt,Rt,bt),Qt.viewport(L.copy(Ft).multiplyScalar(Zt).floor())},this.getScissor=function(H){return H.copy(Jt)},this.setScissor=function(H,xt,Rt,bt){H.isVector4?Jt.set(H.x,H.y,H.z,H.w):Jt.set(H,xt,Rt,bt),Qt.scissor(j.copy(Jt).multiplyScalar(Zt).floor())},this.getScissorTest=function(){return _e},this.setScissorTest=function(H){Qt.setScissorTest(_e=H)},this.setOpaqueSort=function(H){zt=H},this.setTransparentSort=function(H){Vt=H},this.getClearColor=function(H){return H.copy(yn.getClearColor())},this.setClearColor=function(){yn.setClearColor.apply(yn,arguments)},this.getClearAlpha=function(){return yn.getClearAlpha()},this.setClearAlpha=function(){yn.setClearAlpha.apply(yn,arguments)},this.clear=function(H=!0,xt=!0,Rt=!0){let bt=0;if(H){let dt=!1;if(O!==null){let Pe=O.texture.format;dt=Pe===Tg||Pe===wg||Pe===Eg}if(dt){let Pe=O.texture.type,ze=Pe===so||Pe===to||Pe===Fd||Pe===Do||Pe===Mg||Pe===Sg,tn=yn.getClearColor(),cn=yn.getClearAlpha(),gn=tn.r,fn=tn.g,un=tn.b;ze?(m[0]=gn,m[1]=fn,m[2]=un,m[3]=cn,et.clearBufferuiv(et.COLOR,0,m)):(_[0]=gn,_[1]=fn,_[2]=un,_[3]=cn,et.clearBufferiv(et.COLOR,0,_))}else bt|=et.COLOR_BUFFER_BIT}xt&&(bt|=et.DEPTH_BUFFER_BIT),Rt&&(bt|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et.clear(bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",st,!1),ne.dispose(),Be.dispose(),Ae.dispose(),U.dispose(),pt.dispose(),ce.dispose(),ke.dispose(),ln.dispose(),Ge.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",Ze),Qe.removeEventListener("sessionend",Me),Ee&&(Ee.dispose(),Ee=null),Ne.stop()};function xe(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let H=Xe.autoReset,xt=ae.enabled,Rt=ae.autoUpdate,bt=ae.needsUpdate,dt=ae.type;vn(),Xe.autoReset=H,ae.enabled=xt,ae.autoUpdate=Rt,ae.needsUpdate=bt,ae.type=dt}function st(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function mt(H){let xt=H.target;xt.removeEventListener("dispose",mt),$t(xt)}function $t(H){Bt(H),Ae.remove(H)}function Bt(H){let xt=Ae.get(H).programs;xt!==void 0&&(xt.forEach(function(Rt){Ge.releaseProgram(Rt)}),H.isShaderMaterial&&Ge.releaseShaderCache(H))}this.renderBufferDirect=function(H,xt,Rt,bt,dt,Pe){xt===null&&(xt=Ie);let ze=dt.isMesh&&dt.matrixWorld.determinant()<0,tn=qn(H,xt,Rt,bt,dt);Qt.setMaterial(bt,ze);let cn=Rt.index,gn=1;if(bt.wireframe===!0){if(cn=fe.getWireframeAttribute(Rt),cn===void 0)return;gn=2}let fn=Rt.drawRange,un=Rt.attributes.position,zn=fn.start*gn,Ti=(fn.start+fn.count)*gn;Pe!==null&&(zn=Math.max(zn,Pe.start*gn),Ti=Math.min(Ti,(Pe.start+Pe.count)*gn)),cn!==null?(zn=Math.max(zn,0),Ti=Math.min(Ti,cn.count)):un!=null&&(zn=Math.max(zn,0),Ti=Math.min(Ti,un.count));let hi=Ti-zn;if(hi<0||hi===1/0)return;ke.setup(dt,bt,tn,Rt,cn);let Wi,Zn=kt;if(cn!==null&&(Wi=le.get(cn),Zn=be,Zn.setIndex(Wi)),dt.isMesh)bt.wireframe===!0?(Qt.setLineWidth(bt.wireframeLinewidth*je()),Zn.setMode(et.LINES)):Zn.setMode(et.TRIANGLES);else if(dt.isLine){let bn=bt.linewidth;bn===void 0&&(bn=1),Qt.setLineWidth(bn*je()),dt.isLineSegments?Zn.setMode(et.LINES):dt.isLineLoop?Zn.setMode(et.LINE_LOOP):Zn.setMode(et.LINE_STRIP)}else dt.isPoints?Zn.setMode(et.POINTS):dt.isSprite&&Zn.setMode(et.TRIANGLES);if(dt.isBatchedMesh)Zn.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else if(dt.isInstancedMesh)Zn.renderInstances(zn,hi,dt.count);else if(Rt.isInstancedBufferGeometry){let bn=Rt._maxInstanceCount!==void 0?Rt._maxInstanceCount:1/0,Ls=Math.min(Rt.instanceCount,bn);Zn.renderInstances(zn,hi,Ls)}else Zn.render(zn,hi)};function qt(H,xt,Rt){H.transparent===!0&&H.side===_n&&H.forceSinglePass===!1?(H.side=ys,H.needsUpdate=!0,xn(H,xt,Rt),H.side=ro,H.needsUpdate=!0,xn(H,xt,Rt),H.side=_n):xn(H,xt,Rt)}this.compile=function(H,xt,Rt=null){Rt===null&&(Rt=H),d=Be.get(Rt),d.init(),w.push(d),Rt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(xt.layers)&&(d.pushLight(dt),dt.castShadow&&d.pushShadow(dt))}),H!==Rt&&H.traverseVisible(function(dt){dt.isLight&&dt.layers.test(xt.layers)&&(d.pushLight(dt),dt.castShadow&&d.pushShadow(dt))}),d.setupLights(b._useLegacyLights);let bt=new Set;return H.traverse(function(dt){let Pe=dt.material;if(Pe)if(Array.isArray(Pe))for(let ze=0;ze<Pe.length;ze++){let tn=Pe[ze];qt(tn,Rt,dt),bt.add(tn)}else qt(Pe,Rt,dt),bt.add(Pe)}),w.pop(),d=null,bt},this.compileAsync=function(H,xt,Rt=null){let bt=this.compile(H,xt,Rt);return new Promise(dt=>{function Pe(){if(bt.forEach(function(ze){Ae.get(ze).currentProgram.isReady()&&bt.delete(ze)}),bt.size===0){dt(H);return}setTimeout(Pe,10)}jt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let pe=null;function Ce(H){pe&&pe(H)}function Ze(){Ne.stop()}function Me(){Ne.start()}let Ne=new Dg;Ne.setAnimationLoop(Ce),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(H){pe=H,Qe.setAnimationLoop(H),H===null?Ne.stop():Ne.start()},Qe.addEventListener("sessionstart",Ze),Qe.addEventListener("sessionend",Me),this.render=function(H,xt){if(xt!==void 0&&xt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),xt.parent===null&&xt.matrixWorldAutoUpdate===!0&&xt.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(xt),xt=Qe.getCamera()),H.isScene===!0&&H.onBeforeRender(b,H,xt,O),d=Be.get(H,w.length),d.init(),w.push(d),we.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),Nt.setFromProjectionMatrix(we),ie=this.localClippingEnabled,ee=pn.init(this.clippingPlanes,ie),v=ne.get(H,g.length),v.init(),g.push(v),rn(H,xt,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(zt,Vt),this.info.render.frame++,ee===!0&&pn.beginShadows();let Rt=d.state.shadowsArray;if(ae.render(Rt,H,xt),ee===!0&&pn.endShadows(),this.info.autoReset===!0&&this.info.reset(),yn.render(v,H),d.setupLights(b._useLegacyLights),xt.isArrayCamera){let bt=xt.cameras;for(let dt=0,Pe=bt.length;dt<Pe;dt++){let ze=bt[dt];de(v,H,ze,ze.viewport)}}else de(v,H,xt);O!==null&&(F.updateMultisampleRenderTarget(O),F.updateRenderTargetMipmap(O)),H.isScene===!0&&H.onAfterRender(b,H,xt),ke.resetDefaultState(),Z=-1,C=null,w.pop(),w.length>0?d=w[w.length-1]:d=null,g.pop(),g.length>0?v=g[g.length-1]:v=null};function rn(H,xt,Rt,bt){if(H.visible===!1)return;if(H.layers.test(xt.layers)){if(H.isGroup)Rt=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(xt);else if(H.isLight)d.pushLight(H),H.castShadow&&d.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||Nt.intersectsSprite(H)){bt&&Ke.setFromMatrixPosition(H.matrixWorld).applyMatrix4(we);let ze=ce.update(H),tn=H.material;tn.visible&&v.push(H,ze,tn,Rt,Ke.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||Nt.intersectsObject(H))){let ze=ce.update(H),tn=H.material;if(bt&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),Ke.copy(H.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ke.copy(ze.boundingSphere.center)),Ke.applyMatrix4(H.matrixWorld).applyMatrix4(we)),Array.isArray(tn)){let cn=ze.groups;for(let gn=0,fn=cn.length;gn<fn;gn++){let un=cn[gn],zn=tn[un.materialIndex];zn&&zn.visible&&v.push(H,ze,zn,Rt,Ke.z,un)}}else tn.visible&&v.push(H,ze,tn,Rt,Ke.z,null)}}let Pe=H.children;for(let ze=0,tn=Pe.length;ze<tn;ze++)rn(Pe[ze],xt,Rt,bt)}function de(H,xt,Rt,bt){let dt=H.opaque,Pe=H.transmissive,ze=H.transparent;d.setupLightsView(Rt),ee===!0&&pn.setGlobalState(b.clippingPlanes,Rt),Pe.length>0&&We(dt,Pe,xt,Rt),bt&&Qt.viewport(L.copy(bt)),dt.length>0&&qe(dt,xt,Rt),Pe.length>0&&qe(Pe,xt,Rt),ze.length>0&&qe(ze,xt,Rt),Qt.buffers.depth.setTest(!0),Qt.buffers.depth.setMask(!0),Qt.buffers.color.setMask(!0),Qt.setPolygonOffset(!1)}function We(H,xt,Rt,bt){if((Rt.isScene===!0?Rt.overrideMaterial:null)!==null)return;let Pe=Et.isWebGL2;Ee===null&&(Ee=new Ur(1,1,{generateMipmaps:!0,type:jt.has("EXT_color_buffer_half_float")?Pl:so,minFilter:Cl,samples:Pe?4:0})),b.getDrawingBufferSize(Fe),Pe?Ee.setSize(Fe.x,Fe.y):Ee.setSize(hh(Fe.x),hh(Fe.y));let ze=b.getRenderTarget();b.setRenderTarget(Ee),b.getClearColor(Ut),K=b.getClearAlpha(),K<1&&b.setClearColor(16777215,.5),b.clear();let tn=b.toneMapping;b.toneMapping=io,qe(H,Rt,bt),F.updateMultisampleRenderTarget(Ee),F.updateRenderTargetMipmap(Ee);let cn=!1;for(let gn=0,fn=xt.length;gn<fn;gn++){let un=xt[gn],zn=un.object,Ti=un.geometry,hi=un.material,Wi=un.group;if(hi.side===_n&&zn.layers.test(bt.layers)){let Zn=hi.side;hi.side=ys,hi.needsUpdate=!0,hn(zn,Rt,bt,Ti,hi,Wi),hi.side=Zn,hi.needsUpdate=!0,cn=!0}}cn===!0&&(F.updateMultisampleRenderTarget(Ee),F.updateRenderTargetMipmap(Ee)),b.setRenderTarget(ze),b.setClearColor(Ut,K),b.toneMapping=tn}function qe(H,xt,Rt){let bt=xt.isScene===!0?xt.overrideMaterial:null;for(let dt=0,Pe=H.length;dt<Pe;dt++){let ze=H[dt],tn=ze.object,cn=ze.geometry,gn=bt===null?ze.material:bt,fn=ze.group;tn.layers.test(Rt.layers)&&hn(tn,xt,Rt,cn,gn,fn)}}function hn(H,xt,Rt,bt,dt,Pe){H.onBeforeRender(b,xt,Rt,bt,dt,Pe),H.modelViewMatrix.multiplyMatrices(Rt.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),dt.onBeforeRender(b,xt,Rt,bt,H,Pe),dt.transparent===!0&&dt.side===_n&&dt.forceSinglePass===!1?(dt.side=ys,dt.needsUpdate=!0,b.renderBufferDirect(Rt,xt,bt,dt,H,Pe),dt.side=ro,dt.needsUpdate=!0,b.renderBufferDirect(Rt,xt,bt,dt,H,Pe),dt.side=_n):b.renderBufferDirect(Rt,xt,bt,dt,H,Pe),H.onAfterRender(b,xt,Rt,bt,dt,Pe)}function xn(H,xt,Rt){xt.isScene!==!0&&(xt=Ie);let bt=Ae.get(H),dt=d.state.lights,Pe=d.state.shadowsArray,ze=dt.state.version,tn=Ge.getParameters(H,dt.state,Pe,xt,Rt),cn=Ge.getProgramCacheKey(tn),gn=bt.programs;bt.environment=H.isMeshStandardMaterial?xt.environment:null,bt.fog=xt.fog,bt.envMap=(H.isMeshStandardMaterial?pt:U).get(H.envMap||bt.environment),gn===void 0&&(H.addEventListener("dispose",mt),gn=new Map,bt.programs=gn);let fn=gn.get(cn);if(fn!==void 0){if(bt.currentProgram===fn&&bt.lightsStateVersion===ze)return Sn(H,tn),fn}else tn.uniforms=Ge.getUniforms(H),H.onBuild(Rt,tn,b),H.onBeforeCompile(tn,b),fn=Ge.acquireProgram(tn,cn),gn.set(cn,fn),bt.uniforms=tn.uniforms;let un=bt.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(un.clippingPlanes=pn.uniform),Sn(H,tn),bt.needsLights=Bn(H),bt.lightsStateVersion=ze,bt.needsLights&&(un.ambientLightColor.value=dt.state.ambient,un.lightProbe.value=dt.state.probe,un.directionalLights.value=dt.state.directional,un.directionalLightShadows.value=dt.state.directionalShadow,un.spotLights.value=dt.state.spot,un.spotLightShadows.value=dt.state.spotShadow,un.rectAreaLights.value=dt.state.rectArea,un.ltc_1.value=dt.state.rectAreaLTC1,un.ltc_2.value=dt.state.rectAreaLTC2,un.pointLights.value=dt.state.point,un.pointLightShadows.value=dt.state.pointShadow,un.hemisphereLights.value=dt.state.hemi,un.directionalShadowMap.value=dt.state.directionalShadowMap,un.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,un.spotShadowMap.value=dt.state.spotShadowMap,un.spotLightMatrix.value=dt.state.spotLightMatrix,un.spotLightMap.value=dt.state.spotLightMap,un.pointShadowMap.value=dt.state.pointShadowMap,un.pointShadowMatrix.value=dt.state.pointShadowMatrix),bt.currentProgram=fn,bt.uniformsList=null,fn}function An(H){if(H.uniformsList===null){let xt=H.currentProgram.getUniforms();H.uniformsList=Na.seqWithValue(xt.seq,H.uniforms)}return H.uniformsList}function Sn(H,xt){let Rt=Ae.get(H);Rt.outputColorSpace=xt.outputColorSpace,Rt.batching=xt.batching,Rt.instancing=xt.instancing,Rt.instancingColor=xt.instancingColor,Rt.skinning=xt.skinning,Rt.morphTargets=xt.morphTargets,Rt.morphNormals=xt.morphNormals,Rt.morphColors=xt.morphColors,Rt.morphTargetsCount=xt.morphTargetsCount,Rt.numClippingPlanes=xt.numClippingPlanes,Rt.numIntersection=xt.numClipIntersection,Rt.vertexAlphas=xt.vertexAlphas,Rt.vertexTangents=xt.vertexTangents,Rt.toneMapping=xt.toneMapping}function qn(H,xt,Rt,bt,dt){xt.isScene!==!0&&(xt=Ie),F.resetTextureUnits();let Pe=xt.fog,ze=bt.isMeshStandardMaterial?xt.environment:null,tn=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Dr,cn=(bt.isMeshStandardMaterial?pt:U).get(bt.envMap||ze),gn=bt.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,fn=!!Rt.attributes.tangent&&(!!bt.normalMap||bt.anisotropy>0),un=!!Rt.morphAttributes.position,zn=!!Rt.morphAttributes.normal,Ti=!!Rt.morphAttributes.color,hi=io;bt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(hi=b.toneMapping);let Wi=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,Zn=Wi!==void 0?Wi.length:0,bn=Ae.get(bt),Ls=d.state.lights;if(ee===!0&&(ie===!0||H!==C)){let xi=H===C&&bt.id===Z;pn.setState(bt,H,xi)}let kn=!1;bt.version===bn.__version?(bn.needsLights&&bn.lightsStateVersion!==Ls.state.version||bn.outputColorSpace!==tn||dt.isBatchedMesh&&bn.batching===!1||!dt.isBatchedMesh&&bn.batching===!0||dt.isInstancedMesh&&bn.instancing===!1||!dt.isInstancedMesh&&bn.instancing===!0||dt.isSkinnedMesh&&bn.skinning===!1||!dt.isSkinnedMesh&&bn.skinning===!0||dt.isInstancedMesh&&bn.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&bn.instancingColor===!1&&dt.instanceColor!==null||bn.envMap!==cn||bt.fog===!0&&bn.fog!==Pe||bn.numClippingPlanes!==void 0&&(bn.numClippingPlanes!==pn.numPlanes||bn.numIntersection!==pn.numIntersection)||bn.vertexAlphas!==gn||bn.vertexTangents!==fn||bn.morphTargets!==un||bn.morphNormals!==zn||bn.morphColors!==Ti||bn.toneMapping!==hi||Et.isWebGL2===!0&&bn.morphTargetsCount!==Zn)&&(kn=!0):(kn=!0,bn.__version=bt.version);let Xi=bn.currentProgram;kn===!0&&(Xi=xn(bt,xt,dt));let Zo=!1,Ys=!1,$a=!1,Fi=Xi.getUniforms(),ar=bn.uniforms;if(Qt.useProgram(Xi.program)&&(Zo=!0,Ys=!0,$a=!0),bt.id!==Z&&(Z=bt.id,Ys=!0),Zo||C!==H){Fi.setValue(et,"projectionMatrix",H.projectionMatrix),Fi.setValue(et,"viewMatrix",H.matrixWorldInverse);let xi=Fi.map.cameraPosition;xi!==void 0&&xi.setValue(et,Ke.setFromMatrixPosition(H.matrixWorld)),Et.logarithmicDepthBuffer&&Fi.setValue(et,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(bt.isMeshPhongMaterial||bt.isMeshToonMaterial||bt.isMeshLambertMaterial||bt.isMeshBasicMaterial||bt.isMeshStandardMaterial||bt.isShaderMaterial)&&Fi.setValue(et,"isOrthographic",H.isOrthographicCamera===!0),C!==H&&(C=H,Ys=!0,$a=!0)}if(dt.isSkinnedMesh){Fi.setOptional(et,dt,"bindMatrix"),Fi.setOptional(et,dt,"bindMatrixInverse");let xi=dt.skeleton;xi&&(Et.floatVertexTextures?(xi.boneTexture===null&&xi.computeBoneTexture(),Fi.setValue(et,"boneTexture",xi.boneTexture,F)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}dt.isBatchedMesh&&(Fi.setOptional(et,dt,"batchingTexture"),Fi.setValue(et,"batchingTexture",dt._matricesTexture,F));let ps=Rt.morphAttributes;if((ps.position!==void 0||ps.normal!==void 0||ps.color!==void 0&&Et.isWebGL2===!0)&&tt.update(dt,Rt,Xi),(Ys||bn.receiveShadow!==dt.receiveShadow)&&(bn.receiveShadow=dt.receiveShadow,Fi.setValue(et,"receiveShadow",dt.receiveShadow)),bt.isMeshGouraudMaterial&&bt.envMap!==null&&(ar.envMap.value=cn,ar.flipEnvMap.value=cn.isCubeTexture&&cn.isRenderTargetTexture===!1?-1:1),Ys&&(Fi.setValue(et,"toneMappingExposure",b.toneMappingExposure),bn.needsLights&&Wn(ar,$a),Pe&&bt.fog===!0&&Re.refreshFogUniforms(ar,Pe),Re.refreshMaterialUniforms(ar,bt,Zt,vt,Ee),Na.upload(et,An(bn),ar,F)),bt.isShaderMaterial&&bt.uniformsNeedUpdate===!0&&(Na.upload(et,An(bn),ar,F),bt.uniformsNeedUpdate=!1),bt.isSpriteMaterial&&Fi.setValue(et,"center",dt.center),Fi.setValue(et,"modelViewMatrix",dt.modelViewMatrix),Fi.setValue(et,"normalMatrix",dt.normalMatrix),Fi.setValue(et,"modelMatrix",dt.matrixWorld),bt.isShaderMaterial||bt.isRawShaderMaterial){let xi=bt.uniformsGroups;for(let Mr=0,En=xi.length;Mr<En;Mr++)if(Et.isWebGL2){let Is=xi[Mr];ln.update(Is,Xi),ln.bind(Is,Xi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Xi}function Wn(H,xt){H.ambientLightColor.needsUpdate=xt,H.lightProbe.needsUpdate=xt,H.directionalLights.needsUpdate=xt,H.directionalLightShadows.needsUpdate=xt,H.pointLights.needsUpdate=xt,H.pointLightShadows.needsUpdate=xt,H.spotLights.needsUpdate=xt,H.spotLightShadows.needsUpdate=xt,H.rectAreaLights.needsUpdate=xt,H.hemisphereLights.needsUpdate=xt}function Bn(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(H,xt,Rt){Ae.get(H.texture).__webglTexture=xt,Ae.get(H.depthTexture).__webglTexture=Rt;let bt=Ae.get(H);bt.__hasExternalTextures=!0,bt.__hasExternalTextures&&(bt.__autoAllocateDepthBuffer=Rt===void 0,bt.__autoAllocateDepthBuffer||jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),bt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(H,xt){let Rt=Ae.get(H);Rt.__webglFramebuffer=xt,Rt.__useDefaultFramebuffer=xt===void 0},this.setRenderTarget=function(H,xt=0,Rt=0){O=H,R=xt,A=Rt;let bt=!0,dt=null,Pe=!1,ze=!1;if(H){let cn=Ae.get(H);cn.__useDefaultFramebuffer!==void 0?(Qt.bindFramebuffer(et.FRAMEBUFFER,null),bt=!1):cn.__webglFramebuffer===void 0?F.setupRenderTarget(H):cn.__hasExternalTextures&&F.rebindTextures(H,Ae.get(H.texture).__webglTexture,Ae.get(H.depthTexture).__webglTexture);let gn=H.texture;(gn.isData3DTexture||gn.isDataArrayTexture||gn.isCompressedArrayTexture)&&(ze=!0);let fn=Ae.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(fn[xt])?dt=fn[xt][Rt]:dt=fn[xt],Pe=!0):Et.isWebGL2&&H.samples>0&&F.useMultisampledRTT(H)===!1?dt=Ae.get(H).__webglMultisampledFramebuffer:Array.isArray(fn)?dt=fn[Rt]:dt=fn,L.copy(H.viewport),j.copy(H.scissor),G=H.scissorTest}else L.copy(Ft).multiplyScalar(Zt).floor(),j.copy(Jt).multiplyScalar(Zt).floor(),G=_e;if(Qt.bindFramebuffer(et.FRAMEBUFFER,dt)&&Et.drawBuffers&&bt&&Qt.drawBuffers(H,dt),Qt.viewport(L),Qt.scissor(j),Qt.setScissorTest(G),Pe){let cn=Ae.get(H.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+xt,cn.__webglTexture,Rt)}else if(ze){let cn=Ae.get(H.texture),gn=xt||0;et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,cn.__webglTexture,Rt||0,gn)}Z=-1},this.readRenderTargetPixels=function(H,xt,Rt,bt,dt,Pe,ze){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tn=Ae.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&ze!==void 0&&(tn=tn[ze]),tn){Qt.bindFramebuffer(et.FRAMEBUFFER,tn);try{let cn=H.texture,gn=cn.format,fn=cn.type;if(gn!==er&&me.convert(gn)!==et.getParameter(et.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let un=fn===Pl&&(jt.has("EXT_color_buffer_half_float")||Et.isWebGL2&&jt.has("EXT_color_buffer_float"));if(fn!==so&&me.convert(fn)!==et.getParameter(et.IMPLEMENTATION_COLOR_READ_TYPE)&&!(fn===eo&&(Et.isWebGL2||jt.has("OES_texture_float")||jt.has("WEBGL_color_buffer_float")))&&!un){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}xt>=0&&xt<=H.width-bt&&Rt>=0&&Rt<=H.height-dt&&et.readPixels(xt,Rt,bt,dt,me.convert(gn),me.convert(fn),Pe)}finally{let cn=O!==null?Ae.get(O).__webglFramebuffer:null;Qt.bindFramebuffer(et.FRAMEBUFFER,cn)}}},this.copyFramebufferToTexture=function(H,xt,Rt=0){let bt=Math.pow(2,-Rt),dt=Math.floor(xt.image.width*bt),Pe=Math.floor(xt.image.height*bt);F.setTexture2D(xt,0),et.copyTexSubImage2D(et.TEXTURE_2D,Rt,0,0,H.x,H.y,dt,Pe),Qt.unbindTexture()},this.copyTextureToTexture=function(H,xt,Rt,bt=0){let dt=xt.image.width,Pe=xt.image.height,ze=me.convert(Rt.format),tn=me.convert(Rt.type);F.setTexture2D(Rt,0),et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,Rt.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Rt.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,Rt.unpackAlignment),xt.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,bt,H.x,H.y,dt,Pe,ze,tn,xt.image.data):xt.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,bt,H.x,H.y,xt.mipmaps[0].width,xt.mipmaps[0].height,ze,xt.mipmaps[0].data):et.texSubImage2D(et.TEXTURE_2D,bt,H.x,H.y,ze,tn,xt.image),bt===0&&Rt.generateMipmaps&&et.generateMipmap(et.TEXTURE_2D),Qt.unbindTexture()},this.copyTextureToTexture3D=function(H,xt,Rt,bt,dt=0){if(b.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Pe=H.max.x-H.min.x+1,ze=H.max.y-H.min.y+1,tn=H.max.z-H.min.z+1,cn=me.convert(bt.format),gn=me.convert(bt.type),fn;if(bt.isData3DTexture)F.setTexture3D(bt,0),fn=et.TEXTURE_3D;else if(bt.isDataArrayTexture||bt.isCompressedArrayTexture)F.setTexture2DArray(bt,0),fn=et.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}et.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,bt.flipY),et.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,bt.premultiplyAlpha),et.pixelStorei(et.UNPACK_ALIGNMENT,bt.unpackAlignment);let un=et.getParameter(et.UNPACK_ROW_LENGTH),zn=et.getParameter(et.UNPACK_IMAGE_HEIGHT),Ti=et.getParameter(et.UNPACK_SKIP_PIXELS),hi=et.getParameter(et.UNPACK_SKIP_ROWS),Wi=et.getParameter(et.UNPACK_SKIP_IMAGES),Zn=Rt.isCompressedTexture?Rt.mipmaps[dt]:Rt.image;et.pixelStorei(et.UNPACK_ROW_LENGTH,Zn.width),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,Zn.height),et.pixelStorei(et.UNPACK_SKIP_PIXELS,H.min.x),et.pixelStorei(et.UNPACK_SKIP_ROWS,H.min.y),et.pixelStorei(et.UNPACK_SKIP_IMAGES,H.min.z),Rt.isDataTexture||Rt.isData3DTexture?et.texSubImage3D(fn,dt,xt.x,xt.y,xt.z,Pe,ze,tn,cn,gn,Zn.data):Rt.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),et.compressedTexSubImage3D(fn,dt,xt.x,xt.y,xt.z,Pe,ze,tn,cn,Zn.data)):et.texSubImage3D(fn,dt,xt.x,xt.y,xt.z,Pe,ze,tn,cn,gn,Zn),et.pixelStorei(et.UNPACK_ROW_LENGTH,un),et.pixelStorei(et.UNPACK_IMAGE_HEIGHT,zn),et.pixelStorei(et.UNPACK_SKIP_PIXELS,Ti),et.pixelStorei(et.UNPACK_SKIP_ROWS,hi),et.pixelStorei(et.UNPACK_SKIP_IMAGES,Wi),dt===0&&bt.generateMipmaps&&et.generateMipmap(fn),Qt.unbindTexture()},this.initTexture=function(H){H.isCubeTexture?F.setTextureCube(H,0):H.isData3DTexture?F.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?F.setTexture2DArray(H,0):F.setTexture2D(H,0),Qt.unbindTexture()},this.resetState=function(){R=0,A=0,O=null,Qt.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Bd?"display-p3":"srgb",e.unpackColorSpace=$n.workingColorSpace===Jh?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Vn?No:Rg}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===No?Vn:Dr}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},fd=class extends Ul{};fd.prototype.isWebGL1Renderer=!0;var Sh=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new mn(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Eh=class extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},wh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=pr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hs=new W,sr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hs.fromBufferAttribute(this,e),hs.applyMatrix4(t),this.setXYZ(e,hs.x,hs.y,hs.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hs.fromBufferAttribute(this,e),hs.applyNormalMatrix(t),this.setXYZ(e,hs.x,hs.y,hs.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hs.fromBufferAttribute(this,e),hs.transformDirection(t),this.setXYZ(e,hs.x,hs.y,hs.z);return this}setX(t,e){return this.normalized&&(e=Yn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Yn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Yn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Yn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=dr(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=dr(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=dr(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=dr(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),s=Yn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Yn(e,this.array),n=Yn(n,this.array),s=Yn(s,this.array),r=Yn(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Th=class extends Ps{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Ii,f=Ii,p,x){super(null,a,o,c,h,f,s,r,p,x),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nl=class extends Kn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ra=new Fn,ig=new Fn,Jc=[],sg=new ss,cS=new Fn,bl=new Je,Ml=new vs,Nr=class extends Je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nl(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cS)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),sg.copy(t.boundingBox).applyMatrix4(Ra),this.boundingBox.union(sg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ra),Ml.copy(t.boundingSphere).applyMatrix4(Ra),this.boundingSphere.union(Ml)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(bl.geometry=this.geometry,bl.material=this.material,bl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ml.copy(this.boundingSphere),Ml.applyMatrix4(n),t.ray.intersectsSphere(Ml)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ra),ig.multiplyMatrices(n,Ra),bl.matrixWorld=ig,bl.raycast(t,Jc);for(let a=0,o=Jc.length;a<o;a++){let c=Jc[a];c.instanceId=r,c.object=this,e.push(c)}Jc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nl(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ao=class extends gr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},rg=new W,og=new W,ag=new Fn,zf=new Oo,jc=new vs,dd=class extends Mi{constructor(t=new In,e=new ao){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)rg.fromBufferAttribute(e,s-1),og.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=rg.distanceTo(og);t.setAttribute("lineDistance",new nn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jc.copy(n.boundingSphere),jc.applyMatrix4(s),jc.radius+=r,t.ray.intersectsSphere(jc)===!1)return;ag.copy(s).invert(),zf.copy(t.ray).applyMatrix4(ag);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,h=new W,f=new W,p=new W,x=new W,m=this.isLineSegments?2:1,_=n.index,d=n.attributes.position;if(_!==null){let g=Math.max(0,a.start),w=Math.min(_.count,a.start+a.count);for(let b=g,P=w-1;b<P;b+=m){let R=_.getX(b),A=_.getX(b+1);if(h.fromBufferAttribute(d,R),f.fromBufferAttribute(d,A),zf.distanceSqToSegment(h,f,x,p)>c)continue;x.applyMatrix4(this.matrixWorld);let Z=t.ray.origin.distanceTo(x);Z<t.near||Z>t.far||e.push({distance:Z,point:p.clone().applyMatrix4(this.matrixWorld),index:b,face:null,faceIndex:null,object:this})}}else{let g=Math.max(0,a.start),w=Math.min(d.count,a.start+a.count);for(let b=g,P=w-1;b<P;b+=m){if(h.fromBufferAttribute(d,b),f.fromBufferAttribute(d,b+1),zf.distanceSqToSegment(h,f,x,p)>c)continue;x.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(x);A<t.near||A>t.far||e.push({distance:A,point:p.clone().applyMatrix4(this.matrixWorld),index:b,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},lg=new W,cg=new W,Fo=class extends dd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)lg.fromBufferAttribute(e,s),cg.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+lg.distanceTo(cg);t.setAttribute("lineDistance",new nn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var os=class extends Ps{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},qs=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let f=n[s],x=n[s+1]-f,m=(a-f)/x;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ue:new W);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new W,s=[],r=[],a=[],o=new W,c=new Fn;for(let m=0;m<=t;m++){let _=m/t;s[m]=this.getTangentAt(_,new W)}r[0]=new W,a[0]=new W;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),x=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),p<=h&&(h=p,n.set(0,1,0)),x<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Di(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Di(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ol=class extends qs{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e){let n=e||new ue,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),x=c-this.aX,m=h-this.aY;c=x*f-m*p+this.aX,h=x*p+m*f+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pd=class extends Ol{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hd(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,f,p){let x=(a-r)/h-(o-r)/(h+f)+(o-a)/f,m=(o-a)/f-(c-a)/(f+p)+(c-o)/p;x*=f,m*=f,s(a,o,x,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Kc=new W,kf=new Hd,Hf=new Hd,Vf=new Hd,Bo=class extends qs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(Kc.subVectors(s[0],s[1]).add(s[0]),h=Kc);let p=s[o%r],x=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Kc.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Kc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(h.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(x),m),d=Math.pow(x.distanceToSquared(f),m);v<1e-4&&(v=1),_<1e-4&&(_=v),d<1e-4&&(d=v),kf.initNonuniformCatmullRom(h.x,p.x,x.x,f.x,_,v,d),Hf.initNonuniformCatmullRom(h.y,p.y,x.y,f.y,_,v,d),Vf.initNonuniformCatmullRom(h.z,p.z,x.z,f.z,_,v,d)}else this.curveType==="catmullrom"&&(kf.initCatmullRom(h.x,p.x,x.x,f.x,this.tension),Hf.initCatmullRom(h.y,p.y,x.y,f.y,this.tension),Vf.initCatmullRom(h.z,p.z,x.z,f.z,this.tension));return n.set(kf.calc(c),Hf.calc(c),Vf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hg(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function hS(i,t){let e=1-i;return e*e*t}function uS(i,t){return 2*(1-i)*i*t}function fS(i,t){return i*i*t}function Al(i,t,e,n){return hS(i,t)+uS(i,e)+fS(i,n)}function dS(i,t){let e=1-i;return e*e*e*t}function pS(i,t){let e=1-i;return 3*e*e*i*t}function mS(i,t){return 3*(1-i)*i*i*t}function gS(i,t){return i*i*i*t}function Rl(i,t,e,n,s){return dS(i,t)+pS(i,e)+mS(i,n)+gS(i,s)}var Ah=class extends qs{constructor(t=new ue,e=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ue){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rl(t,s.x,r.x,a.x,o.x),Rl(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},md=class extends qs{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Rl(t,s.x,r.x,a.x,o.x),Rl(t,s.y,r.y,a.y,o.y),Rl(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rh=class extends qs{constructor(t=new ue,e=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ue){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ue){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gd=class extends qs{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ch=class extends qs{constructor(t=new ue,e=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ue){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Al(t,s.x,r.x,a.x),Al(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ph=class extends qs{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Al(t,s.x,r.x,a.x),Al(t,s.y,r.y,a.y),Al(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lh=class extends qs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ue){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(hg(o,c.x,h.x,f.x,p.x),hg(o,c.y,h.y,f.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ue().fromArray(s))}return this}},Ih=Object.freeze({__proto__:null,ArcCurve:pd,CatmullRomCurve3:Bo,CubicBezierCurve:Ah,CubicBezierCurve3:md,EllipseCurve:Ol,LineCurve:Rh,LineCurve3:gd,QuadraticBezierCurve:Ch,QuadraticBezierCurve3:Ph,SplineCurve:Lh}),xd=class extends qs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ih[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let f=c[h];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ih[s.type]().fromJSON(s))}return this}},Dh=class extends xd{constructor(t){super(),this.type="Path",this.currentPoint=new ue,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Rh(this.currentPoint.clone(),new ue(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ch(this.currentPoint.clone(),new ue(t,e),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ah(this.currentPoint.clone(),new ue(t,e),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+h,e+f,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new Ol(t,e,n,s,r,a,o,c);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Uh=class i extends In{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],h=new W,f=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,x=3;p<=e;p++,x+=3){let m=n+p/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[x]/t+1)/2,f.y=(a[x+1]/t+1)/2,c.push(f.x,f.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new nn(a,3)),this.setAttribute("normal",new nn(o,3)),this.setAttribute("uv",new nn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Zi=class i extends In{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],x=[],m=[],_=0,v=[],d=n/2,g=0;w(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new nn(p,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(m,2));function w(){let P=new W,R=new W,A=0,O=(e-t)/n;for(let Z=0;Z<=r;Z++){let C=[],L=Z/r,j=L*(e-t)+t;for(let G=0;G<=s;G++){let Ut=G/s,K=Ut*c+o,ht=Math.sin(K),vt=Math.cos(K);R.x=j*ht,R.y=-L*n+d,R.z=j*vt,p.push(R.x,R.y,R.z),P.set(ht,O,vt).normalize(),x.push(P.x,P.y,P.z),m.push(Ut,1-L),C.push(_++)}v.push(C)}for(let Z=0;Z<s;Z++)for(let C=0;C<r;C++){let L=v[C][Z],j=v[C+1][Z],G=v[C+1][Z+1],Ut=v[C][Z+1];f.push(L,j,Ut),f.push(j,G,Ut),A+=6}h.addGroup(g,A,0),g+=A}function b(P){let R=_,A=new ue,O=new W,Z=0,C=P===!0?t:e,L=P===!0?1:-1;for(let G=1;G<=s;G++)p.push(0,d*L,0),x.push(0,L,0),m.push(.5,.5),_++;let j=_;for(let G=0;G<=s;G++){let K=G/s*c+o,ht=Math.cos(K),vt=Math.sin(K);O.x=C*vt,O.y=d*L,O.z=C*ht,p.push(O.x,O.y,O.z),x.push(0,L,0),A.x=ht*.5+.5,A.y=vt*.5*L+.5,m.push(A.x,A.y),_++}for(let G=0;G<s;G++){let Ut=R+G,K=j+G;P===!0?f.push(K,K+1,Ut):f.push(K+1,K,Ut),Z+=3}h.addGroup(g,Z,P===!0?1:2),g+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lo=class i extends Zi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yd=class i extends In{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),f(),this.setAttribute("position",new nn(r,3)),this.setAttribute("normal",new nn(r.slice(),3)),this.setAttribute("uv",new nn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let b=new W,P=new W,R=new W;for(let A=0;A<e.length;A+=3)m(e[A+0],b),m(e[A+1],P),m(e[A+2],R),c(b,P,R,w)}function c(w,b,P,R){let A=R+1,O=[];for(let Z=0;Z<=A;Z++){O[Z]=[];let C=w.clone().lerp(P,Z/A),L=b.clone().lerp(P,Z/A),j=A-Z;for(let G=0;G<=j;G++)G===0&&Z===A?O[Z][G]=C:O[Z][G]=C.clone().lerp(L,G/j)}for(let Z=0;Z<A;Z++)for(let C=0;C<2*(A-Z)-1;C++){let L=Math.floor(C/2);C%2===0?(x(O[Z][L+1]),x(O[Z+1][L]),x(O[Z][L])):(x(O[Z][L+1]),x(O[Z+1][L+1]),x(O[Z+1][L]))}}function h(w){let b=new W;for(let P=0;P<r.length;P+=3)b.x=r[P+0],b.y=r[P+1],b.z=r[P+2],b.normalize().multiplyScalar(w),r[P+0]=b.x,r[P+1]=b.y,r[P+2]=b.z}function f(){let w=new W;for(let b=0;b<r.length;b+=3){w.x=r[b+0],w.y=r[b+1],w.z=r[b+2];let P=d(w)/2/Math.PI+.5,R=g(w)/Math.PI+.5;a.push(P,1-R)}_(),p()}function p(){for(let w=0;w<a.length;w+=6){let b=a[w+0],P=a[w+2],R=a[w+4],A=Math.max(b,P,R),O=Math.min(b,P,R);A>.9&&O<.1&&(b<.2&&(a[w+0]+=1),P<.2&&(a[w+2]+=1),R<.2&&(a[w+4]+=1))}}function x(w){r.push(w.x,w.y,w.z)}function m(w,b){let P=w*3;b.x=t[P+0],b.y=t[P+1],b.z=t[P+2]}function _(){let w=new W,b=new W,P=new W,R=new W,A=new ue,O=new ue,Z=new ue;for(let C=0,L=0;C<r.length;C+=9,L+=6){w.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),P.set(r[C+6],r[C+7],r[C+8]),A.set(a[L+0],a[L+1]),O.set(a[L+2],a[L+3]),Z.set(a[L+4],a[L+5]),R.copy(w).add(b).add(P).divideScalar(3);let j=d(R);v(A,L+0,w,j),v(O,L+2,b,j),v(Z,L+4,P,j)}}function v(w,b,P,R){R<0&&w.x===1&&(a[b]=w.x-1),P.x===0&&P.z===0&&(a[b]=R/2/Math.PI+.5)}function d(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Or=class extends Dh{constructor(t){super(t),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Dh().fromJSON(s))}return this}},xS={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zg(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h,f,p,x,m;if(n&&(r=MS(i,t,r,e)),i.length>80*e){o=h=i[0],c=f=i[1];for(let _=e;_<s;_+=e)p=i[_],x=i[_+1],p<o&&(o=p),x<c&&(c=x),p>h&&(h=p),x>f&&(f=x);m=Math.max(h-o,f-c),m=m!==0?32767/m:0}return Fl(r,a,e,o,c,m,0),a}};function zg(i,t,e,n,s){let r,a;if(s===DS(i,t,e,n)>0)for(r=t;r<e;r+=n)a=ug(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=ug(r,i[r],i[r+1],a);return a&&tu(a,a.next)&&(zl(a),a=a.next),a}function zo(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(tu(e,e.next)||bi(e.prev,e,e.next)===0)){if(zl(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&AS(i,n,s,r);let o=i,c,h;for(;i.prev!==i.next;){if(c=i.prev,h=i.next,r?_S(i,n,s,r):yS(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(h.i/e|0),zl(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=vS(zo(i),t,e),Fl(i,t,e,n,s,r,2)):a===2&&bS(i,t,e,n,s,r):Fl(zo(i),t,e,n,s,r,1);break}}}function yS(i){let t=i.prev,e=i,n=i.next;if(bi(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,f=s<r?s<a?s:a:r<a?r:a,p=o<c?o<h?o:h:c<h?c:h,x=s>r?s>a?s:a:r>a?r:a,m=o>c?o>h?o:h:c>h?c:h,_=n.next;for(;_!==t;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&Ia(s,o,r,c,a,h,_.x,_.y)&&bi(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function _S(i,t,e,n){let s=i.prev,r=i,a=i.next;if(bi(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,f=s.y,p=r.y,x=a.y,m=o<c?o<h?o:h:c<h?c:h,_=f<p?f<x?f:x:p<x?p:x,v=o>c?o>h?o:h:c>h?c:h,d=f>p?f>x?f:x:p>x?p:x,g=_d(m,_,t,e,n),w=_d(v,d,t,e,n),b=i.prevZ,P=i.nextZ;for(;b&&b.z>=g&&P&&P.z<=w;){if(b.x>=m&&b.x<=v&&b.y>=_&&b.y<=d&&b!==s&&b!==a&&Ia(o,f,c,p,h,x,b.x,b.y)&&bi(b.prev,b,b.next)>=0||(b=b.prevZ,P.x>=m&&P.x<=v&&P.y>=_&&P.y<=d&&P!==s&&P!==a&&Ia(o,f,c,p,h,x,P.x,P.y)&&bi(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;b&&b.z>=g;){if(b.x>=m&&b.x<=v&&b.y>=_&&b.y<=d&&b!==s&&b!==a&&Ia(o,f,c,p,h,x,b.x,b.y)&&bi(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;P&&P.z<=w;){if(P.x>=m&&P.x<=v&&P.y>=_&&P.y<=d&&P!==s&&P!==a&&Ia(o,f,c,p,h,x,P.x,P.y)&&bi(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function vS(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!tu(s,r)&&kg(s,n,n.next,r)&&Bl(s,r)&&Bl(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),zl(n),zl(n.next),n=i=r),n=n.next}while(n!==i);return zo(n)}function bS(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&PS(a,o)){let c=Hg(a,o);a=zo(a,a.next),c=zo(c,c.next),Fl(a,t,e,n,s,r,0),Fl(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function MS(i,t,e,n){let s=[],r,a,o,c,h;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=zg(i,o,c,n,!1),h===h.next&&(h.steiner=!0),s.push(CS(h));for(s.sort(SS),r=0;r<s.length;r++)e=ES(s[r],e);return e}function SS(i,t){return i.x-t.x}function ES(i,t){let e=wS(i,t);if(!e)return t;let n=Hg(e,i);return zo(n,n.next),zo(e,e.next)}function wS(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let x=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=r&&x>n&&(n=x,s=e.x<e.next.x?e:e.next,x===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,h=s.y,f=1/0,p;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ia(a<h?r:n,a,c,h,a<h?n:r,a,e.x,e.y)&&(p=Math.abs(a-e.y)/(r-e.x),Bl(e,i)&&(p<f||p===f&&(e.x>s.x||e.x===s.x&&TS(s,e)))&&(s=e,f=p)),e=e.next;while(e!==o);return s}function TS(i,t){return bi(i.prev,i,t.prev)<0&&bi(t.next,i,i.next)<0}function AS(i,t,e,n){let s=i;do s.z===0&&(s.z=_d(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,RS(s)}function RS(i){let t,e,n,s,r,a,o,c,h=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<h&&(o++,n=n.nextZ,!!n);t++);for(c=h;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,h*=2}while(a>1);return i}function _d(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function CS(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ia(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function PS(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!LS(i,t)&&(Bl(i,t)&&Bl(t,i)&&IS(i,t)&&(bi(i.prev,i,t.prev)||bi(i,t.prev,t))||tu(i,t)&&bi(i.prev,i,i.next)>0&&bi(t.prev,t,t.next)>0)}function bi(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function tu(i,t){return i.x===t.x&&i.y===t.y}function kg(i,t,e,n){let s=th(bi(i,t,e)),r=th(bi(i,t,n)),a=th(bi(e,n,i)),o=th(bi(e,n,t));return!!(s!==r&&a!==o||s===0&&Qc(i,e,t)||r===0&&Qc(i,n,t)||a===0&&Qc(e,i,n)||o===0&&Qc(e,t,n))}function Qc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function th(i){return i>0?1:i<0?-1:0}function LS(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kg(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Bl(i,t){return bi(i.prev,i,i.next)<0?bi(i,t,i.next)>=0&&bi(i,i.prev,t)>=0:bi(i,t,i.prev)<0||bi(i,i.next,t)<0}function IS(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Hg(i,t){let e=new vd(i.i,i.x,i.y),n=new vd(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ug(i,t,e,n){let s=new vd(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vd(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function DS(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var nr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];fg(t),dg(n,t);let a=t.length;e.forEach(fg);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,dg(n,e[c]);let o=xS.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function fg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var kl=class i extends In{constructor(t=new Or([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new nn(s,3)),this.setAttribute("uv",new nn(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,x=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:m-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:US,b,P=!1,R,A,O,Z;g&&(b=g.getSpacedPoints(f),P=!0,x=!1,R=g.computeFrenetFrames(f,!1),A=new W,O=new W,Z=new W),x||(d=0,m=0,_=0,v=0);let C=o.extractPoints(h),L=C.shape,j=C.holes;if(!nr.isClockWise(L)){L=L.reverse();for(let et=0,ve=j.length;et<ve;et++){let jt=j[et];nr.isClockWise(jt)&&(j[et]=jt.reverse())}}let Ut=nr.triangulateShape(L,j),K=L;for(let et=0,ve=j.length;et<ve;et++){let jt=j[et];L=L.concat(jt)}function ht(et,ve,jt){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ve,jt)}let vt=L.length,Zt=Ut.length;function zt(et,ve,jt){let Et,Qt,Xe,Ae=et.x-ve.x,F=et.y-ve.y,U=jt.x-et.x,pt=jt.y-et.y,le=Ae*Ae+F*F,fe=Ae*pt-F*U;if(Math.abs(fe)>Number.EPSILON){let ce=Math.sqrt(le),Ge=Math.sqrt(U*U+pt*pt),Re=ve.x-F/ce,ne=ve.y+Ae/ce,Be=jt.x-pt/Ge,pn=jt.y+U/Ge,ae=((Be-Re)*pt-(pn-ne)*U)/(Ae*pt-F*U);Et=Re+Ae*ae-et.x,Qt=ne+F*ae-et.y;let yn=Et*Et+Qt*Qt;if(yn<=2)return new ue(Et,Qt);Xe=Math.sqrt(yn/2)}else{let ce=!1;Ae>Number.EPSILON?U>Number.EPSILON&&(ce=!0):Ae<-Number.EPSILON?U<-Number.EPSILON&&(ce=!0):Math.sign(F)===Math.sign(pt)&&(ce=!0),ce?(Et=-F,Qt=Ae,Xe=Math.sqrt(le)):(Et=Ae,Qt=F,Xe=Math.sqrt(le/2))}return new ue(Et/Xe,Qt/Xe)}let Vt=[];for(let et=0,ve=K.length,jt=ve-1,Et=et+1;et<ve;et++,jt++,Et++)jt===ve&&(jt=0),Et===ve&&(Et=0),Vt[et]=zt(K[et],K[jt],K[Et]);let Ft=[],Jt,_e=Vt.concat();for(let et=0,ve=j.length;et<ve;et++){let jt=j[et];Jt=[];for(let Et=0,Qt=jt.length,Xe=Qt-1,Ae=Et+1;Et<Qt;Et++,Xe++,Ae++)Xe===Qt&&(Xe=0),Ae===Qt&&(Ae=0),Jt[Et]=zt(jt[Et],jt[Xe],jt[Ae]);Ft.push(Jt),_e=_e.concat(Jt)}for(let et=0;et<d;et++){let ve=et/d,jt=m*Math.cos(ve*Math.PI/2),Et=_*Math.sin(ve*Math.PI/2)+v;for(let Qt=0,Xe=K.length;Qt<Xe;Qt++){let Ae=ht(K[Qt],Vt[Qt],Et);we(Ae.x,Ae.y,-jt)}for(let Qt=0,Xe=j.length;Qt<Xe;Qt++){let Ae=j[Qt];Jt=Ft[Qt];for(let F=0,U=Ae.length;F<U;F++){let pt=ht(Ae[F],Jt[F],Et);we(pt.x,pt.y,-jt)}}}let Nt=_+v;for(let et=0;et<vt;et++){let ve=x?ht(L[et],_e[et],Nt):L[et];P?(O.copy(R.normals[0]).multiplyScalar(ve.x),A.copy(R.binormals[0]).multiplyScalar(ve.y),Z.copy(b[0]).add(O).add(A),we(Z.x,Z.y,Z.z)):we(ve.x,ve.y,0)}for(let et=1;et<=f;et++)for(let ve=0;ve<vt;ve++){let jt=x?ht(L[ve],_e[ve],Nt):L[ve];P?(O.copy(R.normals[et]).multiplyScalar(jt.x),A.copy(R.binormals[et]).multiplyScalar(jt.y),Z.copy(b[et]).add(O).add(A),we(Z.x,Z.y,Z.z)):we(jt.x,jt.y,p/f*et)}for(let et=d-1;et>=0;et--){let ve=et/d,jt=m*Math.cos(ve*Math.PI/2),Et=_*Math.sin(ve*Math.PI/2)+v;for(let Qt=0,Xe=K.length;Qt<Xe;Qt++){let Ae=ht(K[Qt],Vt[Qt],Et);we(Ae.x,Ae.y,p+jt)}for(let Qt=0,Xe=j.length;Qt<Xe;Qt++){let Ae=j[Qt];Jt=Ft[Qt];for(let F=0,U=Ae.length;F<U;F++){let pt=ht(Ae[F],Jt[F],Et);P?we(pt.x,pt.y+b[f-1].y,b[f-1].x+jt):we(pt.x,pt.y,p+jt)}}}ee(),ie();function ee(){let et=s.length/3;if(x){let ve=0,jt=vt*ve;for(let Et=0;Et<Zt;Et++){let Qt=Ut[Et];Fe(Qt[2]+jt,Qt[1]+jt,Qt[0]+jt)}ve=f+d*2,jt=vt*ve;for(let Et=0;Et<Zt;Et++){let Qt=Ut[Et];Fe(Qt[0]+jt,Qt[1]+jt,Qt[2]+jt)}}else{for(let ve=0;ve<Zt;ve++){let jt=Ut[ve];Fe(jt[2],jt[1],jt[0])}for(let ve=0;ve<Zt;ve++){let jt=Ut[ve];Fe(jt[0]+vt*f,jt[1]+vt*f,jt[2]+vt*f)}}n.addGroup(et,s.length/3-et,0)}function ie(){let et=s.length/3,ve=0;Ee(K,ve),ve+=K.length;for(let jt=0,Et=j.length;jt<Et;jt++){let Qt=j[jt];Ee(Qt,ve),ve+=Qt.length}n.addGroup(et,s.length/3-et,1)}function Ee(et,ve){let jt=et.length;for(;--jt>=0;){let Et=jt,Qt=jt-1;Qt<0&&(Qt=et.length-1);for(let Xe=0,Ae=f+d*2;Xe<Ae;Xe++){let F=vt*Xe,U=vt*(Xe+1),pt=ve+Et+F,le=ve+Qt+F,fe=ve+Qt+U,ce=ve+Et+U;Ke(pt,le,fe,ce)}}}function we(et,ve,jt){c.push(et),c.push(ve),c.push(jt)}function Fe(et,ve,jt){Ie(et),Ie(ve),Ie(jt);let Et=s.length/3,Qt=w.generateTopUV(n,s,Et-3,Et-2,Et-1);je(Qt[0]),je(Qt[1]),je(Qt[2])}function Ke(et,ve,jt,Et){Ie(et),Ie(ve),Ie(Et),Ie(ve),Ie(jt),Ie(Et);let Qt=s.length/3,Xe=w.generateSideWallUV(n,s,Qt-6,Qt-3,Qt-2,Qt-1);je(Xe[0]),je(Xe[1]),je(Xe[3]),je(Xe[1]),je(Xe[2]),je(Xe[3])}function Ie(et){s.push(c[et*3+0]),s.push(c[et*3+1]),s.push(c[et*3+2])}function je(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return NS(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ih[s.type]().fromJSON(s)),new i(n,t.options)}},US={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],f=t[s*3+1];return[new ue(r,a),new ue(o,c),new ue(h,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],f=t[n*3+1],p=t[n*3+2],x=t[s*3],m=t[s*3+1],_=t[s*3+2],v=t[r*3],d=t[r*3+1],g=t[r*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new ue(a,1-c),new ue(h,1-p),new ue(x,1-_),new ue(v,1-g)]:[new ue(o,1-c),new ue(f,1-p),new ue(m,1-_),new ue(d,1-g)]}};function NS(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nh=class i extends yd{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Oh=class i extends In{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],h=[],f=[],p=t,x=(e-t)/s,m=new W,_=new ue;for(let v=0;v<=s;v++){for(let d=0;d<=n;d++){let g=r+d/n*a;m.x=p*Math.cos(g),m.y=p*Math.sin(g),c.push(m.x,m.y,m.z),h.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,f.push(_.x,_.y)}p+=x}for(let v=0;v<s;v++){let d=v*(n+1);for(let g=0;g<n;g++){let w=g+d,b=w,P=w+n+1,R=w+n+2,A=w+1;o.push(b,P,A),o.push(P,R,A)}}this.setIndex(o),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(h,3)),this.setAttribute("uv",new nn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Hl=class i extends In{constructor(t=new Or([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let f=0;f<t.length;f++)h(t[f]),this.addGroup(o,c,f),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new nn(s,3)),this.setAttribute("normal",new nn(r,3)),this.setAttribute("uv",new nn(a,2));function h(f){let p=s.length/3,x=f.extractPoints(e),m=x.shape,_=x.holes;nr.isClockWise(m)===!1&&(m=m.reverse());for(let d=0,g=_.length;d<g;d++){let w=_[d];nr.isClockWise(w)===!0&&(_[d]=w.reverse())}let v=nr.triangulateShape(m,_);for(let d=0,g=_.length;d<g;d++){let w=_[d];m=m.concat(w)}for(let d=0,g=m.length;d<g;d++){let w=m[d];s.push(w.x,w.y,0),r.push(0,0,1),a.push(w.x,w.y)}for(let d=0,g=v.length;d<g;d++){let w=v[d],b=w[0]+p,P=w[1]+p,R=w[2]+p;n.push(b,P,R),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return OS(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function OS(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ji=class i extends In{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,f=[],p=new W,x=new W,m=[],_=[],v=[],d=[];for(let g=0;g<=n;g++){let w=[],b=g/n,P=0;g===0&&a===0?P=.5/e:g===n&&c===Math.PI&&(P=-.5/e);for(let R=0;R<=e;R++){let A=R/e;p.x=-t*Math.cos(s+A*r)*Math.sin(a+b*o),p.y=t*Math.cos(a+b*o),p.z=t*Math.sin(s+A*r)*Math.sin(a+b*o),_.push(p.x,p.y,p.z),x.copy(p).normalize(),v.push(x.x,x.y,x.z),d.push(A+P,1-b),w.push(h++)}f.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let b=f[g][w+1],P=f[g][w],R=f[g+1][w],A=f[g+1][w+1];(g!==0||a>0)&&m.push(b,P,A),(g!==n-1||c<Math.PI)&&m.push(P,R,A)}this.setIndex(m),this.setAttribute("position",new nn(_,3)),this.setAttribute("normal",new nn(v,3)),this.setAttribute("uv",new nn(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ka=class i extends In{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],h=[],f=new W,p=new W,x=new W;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let v=_/s*r,d=m/n*Math.PI*2;p.x=(t+e*Math.cos(d))*Math.cos(v),p.y=(t+e*Math.cos(d))*Math.sin(v),p.z=e*Math.sin(d),o.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),x.subVectors(p,f).normalize(),c.push(x.x,x.y,x.z),h.push(_/s),h.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let v=(s+1)*m+_-1,d=(s+1)*(m-1)+_-1,g=(s+1)*(m-1)+_,w=(s+1)*m+_;a.push(v,d,w),a.push(d,g,w)}this.setIndex(a),this.setAttribute("position",new nn(o,3)),this.setAttribute("normal",new nn(c,3)),this.setAttribute("uv",new nn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fh=class i extends In{constructor(t=new Ph(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,c=new W,h=new ue,f=new W,p=[],x=[],m=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new nn(p,3)),this.setAttribute("normal",new nn(x,3)),this.setAttribute("uv",new nn(m,2));function v(){for(let b=0;b<e;b++)d(b);d(r===!1?e:0),w(),g()}function d(b){f=t.getPointAt(b/e,f);let P=a.normals[b],R=a.binormals[b];for(let A=0;A<=s;A++){let O=A/s*Math.PI*2,Z=Math.sin(O),C=-Math.cos(O);c.x=C*P.x+Z*R.x,c.y=C*P.y+Z*R.y,c.z=C*P.z+Z*R.z,c.normalize(),x.push(c.x,c.y,c.z),o.x=f.x+n*c.x,o.y=f.y+n*c.y,o.z=f.z+n*c.z,p.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=e;b++)for(let P=1;P<=s;P++){let R=(s+1)*(b-1)+(P-1),A=(s+1)*b+(P-1),O=(s+1)*b+P,Z=(s+1)*(b-1)+P;_.push(R,A,Z),_.push(A,O,Z)}}function w(){for(let b=0;b<=e;b++)for(let P=0;P<=s;P++)h.x=b/e,h.y=P/s,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ih[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Bh=class extends In{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new W,r=new W;if(t.index!==null){let a=t.attributes.position,o=t.index,c=t.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,f=c.length;h<f;++h){let p=c[h],x=p.start,m=p.count;for(let _=x,v=x+m;_<v;_+=3)for(let d=0;d<3;d++){let g=o.getX(_+d),w=o.getX(_+(d+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,w),pg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let h=0;h<3;h++){let f=3*o+h,p=3*o+(h+1)%3;s.fromBufferAttribute(a,f),r.fromBufferAttribute(a,p),pg(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new nn(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function pg(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var zh=class extends gr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new mn(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var kh=class extends gr{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new mn(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Hh=class extends gr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mn(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function eh(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function FS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ha=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bd=class extends Ha{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:p0,endingEnd:p0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case m0:r=t,o=2*e-n;break;case g0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case m0:a=t,c=2*n-e;break;case g0:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=this._offsetPrev,p=this._offsetNext,x=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),v=_*_,d=v*_,g=-x*d+2*x*v-x*_,w=(1+x)*d+(-1.5-2*x)*v+(-.5+x)*_+1,b=(-1-m)*d+(1.5+m)*v+.5*_,P=m*d-m*v;for(let R=0;R!==o;++R)r[R]=g*a[f+R]+w*a[h+R]+b*a[c+R]+P*a[p+R];return r}},Md=class extends Ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,f=(n-e)/(s-e),p=1-f;for(let x=0;x!==o;++x)r[x]=a[h+x]*p+a[c+x]*f;return r}},Sd=class extends Ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rr=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=eh(e,this.TimeBufferType),this.values=eh(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:eh(t.times,Array),values:eh(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Md(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sh:e=this.InterpolantFactoryMethodDiscrete;break;case rh:e=this.InterpolantFactoryMethodLinear;break;case gf:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sh;case this.InterpolantFactoryMethodLinear:return rh;case this.InterpolantFactoryMethodSmooth:return gf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&FS(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gf,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)c=!0;else{let p=o*n,x=p-n,m=p+n;for(let _=0;_!==n;++_){let v=e[p+_];if(v!==e[x+_]||v!==e[m+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*n,x=a*n;for(let m=0;m!==n;++m)e[x+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};rr.prototype.TimeBufferType=Float32Array;rr.prototype.ValueBufferType=Float32Array;rr.prototype.DefaultInterpolation=rh;var ko=class extends rr{};ko.prototype.ValueTypeName="bool";ko.prototype.ValueBufferType=Array;ko.prototype.DefaultInterpolation=sh;ko.prototype.InterpolantFactoryMethodLinear=void 0;ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Ed=class extends rr{};Ed.prototype.ValueTypeName="color";var wd=class extends rr{};wd.prototype.ValueTypeName="number";var Td=class extends Ha{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)_s.slerpFlat(r,0,a,h-o,a,h,c);return r}},Vl=class extends rr{InterpolantFactoryMethodLinear(t){return new Td(this.times,this.values,this.getValueSize(),t)}};Vl.prototype.ValueTypeName="quaternion";Vl.prototype.DefaultInterpolation=rh;Vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends rr{};Ho.prototype.ValueTypeName="string";Ho.prototype.ValueBufferType=Array;Ho.prototype.DefaultInterpolation=sh;Ho.prototype.InterpolantFactoryMethodLinear=void 0;Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Ad=class extends rr{};Ad.prototype.ValueTypeName="vector";var Rd=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,p){return h.push(f,p),this},this.removeHandler=function(f){let p=h.indexOf(f);return p!==-1&&h.splice(p,2),this},this.getHandler=function(f){for(let p=0,x=h.length;p<x;p+=2){let m=h[p],_=h[p+1];if(m.global&&(m.lastIndex=0),m.test(f))return _}return null}}},BS=new Rd,Cd=class{constructor(t){this.manager=t!==void 0?t:BS,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Cd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vh=class extends Mi{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mn(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Gh=class extends Vh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mn(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gf=new Fn,mg=new W,gg=new W,Pd=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Fn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dl,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;mg.setFromMatrixPosition(t.matrixWorld),e.position.copy(mg),gg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gg),e.updateMatrixWorld(),Gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ld=class extends Pd{constructor(){super(new vh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wh=class extends Vh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.target=new Mi,this.shadow=new Ld}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Xh=class extends In{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Vd="\\[\\]\\.:\\/",zS=new RegExp("["+Vd+"]","g"),Gd="[^"+Vd+"]",kS="[^"+Vd.replace("\\.","")+"]",HS=/((?:WC+[\/:])*)/.source.replace("WC",Gd),VS=/(WCOD+)?/.source.replace("WCOD",kS),GS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gd),WS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gd),XS=new RegExp("^"+HS+VS+GS+WS+"$"),qS=["material","materials","bones","map"],Id=class{constructor(t,e,n){let s=n||mi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},mi=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zS,"")}static parseTrackName(t){let e=XS.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mi.Composite=Id;mi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mi.prototype.GetterByBindingType=[mi.prototype._getValue_direct,mi.prototype._getValue_array,mi.prototype._getValue_arrayElement,mi.prototype._getValue_toArray];mi.prototype.SetterByBindingTypeAndVersioning=[[mi.prototype._setValue_direct,mi.prototype._setValue_direct_setNeedsUpdate,mi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mi.prototype._setValue_array,mi.prototype._setValue_array_setNeedsUpdate,mi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mi.prototype._setValue_arrayElement,mi.prototype._setValue_arrayElement_setNeedsUpdate,mi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mi.prototype._setValue_fromArray,mi.prototype._setValue_fromArray_setNeedsUpdate,mi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bE=new Float32Array(1);var Vo=class extends wh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var qh=class{constructor(t,e,n=0,s=1/0){this.ray=new Oo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Il,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,n=[]){return Dd(t,this,n,e),n.sort(xg),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Dd(t[s],this,n,e);return n.sort(xg),n}};function xg(i,t){return i.distance-t.distance}function Dd(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){let s=i.children;for(let r=0,a=s.length;r<a;r++)Dd(s[r],t,e,!0)}}var bs=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Di(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var yg=new W,nh=new W,Yh=class{constructor(t=new W,e=new W){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){yg.subVectors(t,this.start),nh.subVectors(this.end,this.start);let n=nh.dot(nh),r=nh.dot(yg)/n;return e&&(r=Di(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Vg={type:"change"},Wd={type:"start"},Gg={type:"end"},eu=new Oo,Wg=new Qs,YS=Math.cos(70*jh.DEG2RAD),nu=class extends mr{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Go.ROTATE,MIDDLE:Go.DOLLY,RIGHT:Go.PAN},this.touches={ONE:Wo.ROTATE,TWO:Wo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(tt){tt.addEventListener("keydown",ce),this._domElementKeyEvents=tt},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ce),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(Vg),n.update(),r=s.NONE},this.update=(function(){let tt=new W,kt=new _s().setFromUnitVectors(t.up,new W(0,1,0)),be=kt.clone().invert(),me=new W,ke=new _s,ln=new W,vn=2*Math.PI;return function(xe=null){let N=n.object.position;tt.copy(N).sub(n.target),tt.applyQuaternion(kt),o.setFromVector3(tt),n.autoRotate&&r===s.NONE&&j(C(xe)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let st=n.minAzimuthAngle,mt=n.maxAzimuthAngle;isFinite(st)&&isFinite(mt)&&(st<-Math.PI?st+=vn:st>Math.PI&&(st-=vn),mt<-Math.PI?mt+=vn:mt>Math.PI&&(mt-=vn),st<=mt?o.theta=Math.max(st,Math.min(mt,o.theta)):o.theta=o.theta>(st+mt)/2?Math.max(st,o.theta):Math.min(mt,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(f,n.dampingFactor):n.target.add(f),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&A||n.object.isOrthographicCamera?o.radius=Vt(o.radius):o.radius=Vt(o.radius*h),tt.setFromSpherical(o),tt.applyQuaternion(be),N.copy(n.target).add(tt),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,f.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),f.set(0,0,0));let $t=!1;if(n.zoomToCursor&&A){let Bt=null;if(n.object.isPerspectiveCamera){let qt=tt.length();Bt=Vt(qt*h);let pe=qt-Bt;n.object.position.addScaledVector(P,pe),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let qt=new W(R.x,R.y,0);qt.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),$t=!0;let pe=new W(R.x,R.y,0);pe.unproject(n.object),n.object.position.sub(pe).add(qt),n.object.updateMatrixWorld(),Bt=tt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Bt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Bt).add(n.object.position):(eu.origin.copy(n.object.position),eu.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(eu.direction))<YS?t.lookAt(n.target):(Wg.setFromNormalAndCoplanarPoint(n.object.up,n.target),eu.intersectPlane(Wg,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/h)),n.object.updateProjectionMatrix(),$t=!0);return h=1,A=!1,$t||me.distanceToSquared(n.object.position)>a||8*(1-ke.dot(n.object.quaternion))>a||ln.distanceToSquared(n.target)>0?(n.dispatchEvent(Vg),me.copy(n.object.position),ke.copy(n.object.quaternion),ln.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",ne),n.domElement.removeEventListener("pointerdown",Ae),n.domElement.removeEventListener("pointercancel",U),n.domElement.removeEventListener("lostpointercapture",U),n.domElement.removeEventListener("wheel",fe),n.domElement.removeEventListener("pointermove",F),n.domElement.removeEventListener("pointerup",U),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",ce),n._domElementKeyEvents=null)};let n=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=s.NONE,a=1e-6,o=new bs,c=new bs,h=1,f=new W,p=new ue,x=new ue,m=new ue,_=new ue,v=new ue,d=new ue,g=new ue,w=new ue,b=new ue,P=new W,R=new ue,A=!1,O=[],Z={};function C(tt){return tt!==null?2*Math.PI/60*n.autoRotateSpeed*tt:2*Math.PI/60/60*n.autoRotateSpeed}function L(tt){let kt=Math.abs(tt)/(100*Math.max(1,window.devicePixelRatio||1));return Math.pow(.95,n.zoomSpeed*kt)}function j(tt){c.theta-=tt}function G(tt){c.phi-=tt}let Ut=(function(){let tt=new W;return function(be,me){tt.setFromMatrixColumn(me,0),tt.multiplyScalar(-be),f.add(tt)}})(),K=(function(){let tt=new W;return function(be,me){n.screenSpacePanning===!0?tt.setFromMatrixColumn(me,1):(tt.setFromMatrixColumn(me,0),tt.crossVectors(n.object.up,tt)),tt.multiplyScalar(be),f.add(tt)}})(),ht=(function(){let tt=new W;return function(be,me){let ke=n.domElement;if(n.object.isPerspectiveCamera){let ln=n.object.position;tt.copy(ln).sub(n.target);let vn=tt.length();vn*=Math.tan(n.object.fov/2*Math.PI/180),Ut(2*be*vn/ke.clientHeight,n.object.matrix),K(2*me*vn/ke.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(Ut(be*(n.object.right-n.object.left)/n.object.zoom/ke.clientWidth,n.object.matrix),K(me*(n.object.top-n.object.bottom)/n.object.zoom/ke.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function vt(tt){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h/=tt:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Zt(tt){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?h*=tt:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function zt(tt,kt){if(!n.zoomToCursor)return;A=!0;let be=n.domElement.getBoundingClientRect(),me=tt-be.left,ke=kt-be.top,ln=be.width,vn=be.height;R.x=me/ln*2-1,R.y=-(ke/vn)*2+1,P.set(R.x,R.y,1).unproject(n.object).sub(n.object.position).normalize()}function Vt(tt){return Math.max(n.minDistance,Math.min(n.maxDistance,tt))}function Ft(tt){p.set(tt.clientX,tt.clientY)}function Jt(tt){zt(tt.clientX,tt.clientY),g.set(tt.clientX,tt.clientY)}function _e(tt){_.set(tt.clientX,tt.clientY)}function Nt(tt){x.set(tt.clientX,tt.clientY),m.subVectors(x,p).multiplyScalar(n.rotateSpeed);let kt=n.domElement;j(2*Math.PI*m.x/kt.clientHeight),G(2*Math.PI*m.y/kt.clientHeight),p.copy(x),n.update()}function ee(tt){w.set(tt.clientX,tt.clientY),b.subVectors(w,g),b.y>0?vt(L(b.y)):b.y<0&&Zt(L(b.y)),g.copy(w),n.update()}function ie(tt){v.set(tt.clientX,tt.clientY),d.subVectors(v,_).multiplyScalar(n.panSpeed),ht(d.x,d.y),_.copy(v),n.update()}function Ee(tt){zt(tt.clientX,tt.clientY),tt.deltaY<0?Zt(L(tt.deltaY)):tt.deltaY>0&&vt(L(tt.deltaY)),n.update()}function we(tt){let kt=!1;switch(tt.code){case n.keys.UP:tt.ctrlKey||tt.metaKey||tt.shiftKey?G(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(0,n.keyPanSpeed),kt=!0;break;case n.keys.BOTTOM:tt.ctrlKey||tt.metaKey||tt.shiftKey?G(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(0,-n.keyPanSpeed),kt=!0;break;case n.keys.LEFT:tt.ctrlKey||tt.metaKey||tt.shiftKey?j(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(n.keyPanSpeed,0),kt=!0;break;case n.keys.RIGHT:tt.ctrlKey||tt.metaKey||tt.shiftKey?j(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):ht(-n.keyPanSpeed,0),kt=!0;break}kt&&(tt.preventDefault(),n.update())}function Fe(tt){if(O.length===1)p.set(tt.pageX,tt.pageY);else{let kt=yn(tt),be=.5*(tt.pageX+kt.x),me=.5*(tt.pageY+kt.y);p.set(be,me)}}function Ke(tt){if(O.length===1)_.set(tt.pageX,tt.pageY);else{let kt=yn(tt),be=.5*(tt.pageX+kt.x),me=.5*(tt.pageY+kt.y);_.set(be,me)}}function Ie(tt){let kt=yn(tt),be=tt.pageX-kt.x,me=tt.pageY-kt.y,ke=Math.sqrt(be*be+me*me);g.set(0,ke)}function je(tt){n.enableZoom&&Ie(tt),n.enablePan&&Ke(tt)}function et(tt){n.enableZoom&&Ie(tt),n.enableRotate&&Fe(tt)}function ve(tt){if(O.length==1)x.set(tt.pageX,tt.pageY);else{let be=yn(tt),me=.5*(tt.pageX+be.x),ke=.5*(tt.pageY+be.y);x.set(me,ke)}m.subVectors(x,p).multiplyScalar(n.rotateSpeed);let kt=n.domElement;j(2*Math.PI*m.x/kt.clientHeight),G(2*Math.PI*m.y/kt.clientHeight),p.copy(x)}function jt(tt){if(O.length===1)v.set(tt.pageX,tt.pageY);else{let kt=yn(tt),be=.5*(tt.pageX+kt.x),me=.5*(tt.pageY+kt.y);v.set(be,me)}d.subVectors(v,_).multiplyScalar(n.panSpeed),ht(d.x,d.y),_.copy(v)}function Et(tt){let kt=yn(tt),be=tt.pageX-kt.x,me=tt.pageY-kt.y,ke=Math.sqrt(be*be+me*me);if(w.set(0,ke),ke<1||g.y<1){g.copy(w);return}b.set(0,Math.pow(w.y/g.y,n.zoomSpeed)),vt(b.y),g.copy(w);let ln=(tt.pageX+kt.x)*.5,vn=(tt.pageY+kt.y)*.5;zt(ln,vn)}function Qt(tt){n.enableZoom&&Et(tt),n.enablePan&&jt(tt)}function Xe(tt){n.enableZoom&&Et(tt),n.enableRotate&&ve(tt)}function Ae(tt){n.enabled!==!1&&(O.length===0&&(n.domElement.setPointerCapture(tt.pointerId),n.domElement.addEventListener("pointermove",F),n.domElement.addEventListener("pointerup",U)),Be(tt),tt.pointerType==="touch"?Ge(tt):pt(tt))}function F(tt){n.enabled!==!1&&(tt.pointerType==="touch"?Re(tt):le(tt))}function U(tt){if(!O.includes(tt.pointerId))return;pn(tt),O.length===0&&((!n.domElement.hasPointerCapture||n.domElement.hasPointerCapture(tt.pointerId))&&n.domElement.releasePointerCapture(tt.pointerId),n.domElement.removeEventListener("pointermove",F),n.domElement.removeEventListener("pointerup",U)),n.dispatchEvent(Gg),r=s.NONE;let kt=Z[O[0]];kt&&Ge({pointerId:O[0],pageX:kt.x,pageY:kt.y})}function pt(tt){let kt;switch(tt.button){case 0:kt=n.mouseButtons.LEFT;break;case 1:kt=n.mouseButtons.MIDDLE;break;case 2:kt=n.mouseButtons.RIGHT;break;default:kt=-1}switch(kt){case Go.DOLLY:if(n.enableZoom===!1)return;Jt(tt),r=s.DOLLY;break;case Go.ROTATE:if(tt.ctrlKey||tt.metaKey||tt.shiftKey){if(n.enablePan===!1)return;_e(tt),r=s.PAN}else{if(n.enableRotate===!1)return;Ft(tt),r=s.ROTATE}break;case Go.PAN:if(tt.ctrlKey||tt.metaKey||tt.shiftKey){if(n.enableRotate===!1)return;Ft(tt),r=s.ROTATE}else{if(n.enablePan===!1)return;_e(tt),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Wd)}function le(tt){switch(r){case s.ROTATE:if(n.enableRotate===!1)return;Nt(tt);break;case s.DOLLY:if(n.enableZoom===!1)return;ee(tt);break;case s.PAN:if(n.enablePan===!1)return;ie(tt);break}}function fe(tt){n.enabled===!1||n.enableZoom===!1||r!==s.NONE||(tt.preventDefault(),n.dispatchEvent(Wd),Ee(tt),n.dispatchEvent(Gg))}function ce(tt){n.enabled===!1||n.enablePan===!1||we(tt)}function Ge(tt){switch(ae(tt),O.length){case 1:switch(n.touches.ONE){case Wo.ROTATE:if(n.enableRotate===!1)return;Fe(tt),r=s.TOUCH_ROTATE;break;case Wo.PAN:if(n.enablePan===!1)return;Ke(tt),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(n.touches.TWO){case Wo.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;je(tt),r=s.TOUCH_DOLLY_PAN;break;case Wo.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;et(tt),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&n.dispatchEvent(Wd)}function Re(tt){switch(ae(tt),r){case s.TOUCH_ROTATE:if(n.enableRotate===!1)return;ve(tt),n.update();break;case s.TOUCH_PAN:if(n.enablePan===!1)return;jt(tt),n.update();break;case s.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Qt(tt),n.update();break;case s.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Xe(tt),n.update();break;default:r=s.NONE}}function ne(tt){n.enabled!==!1&&tt.preventDefault()}function Be(tt){O.push(tt.pointerId)}function pn(tt){delete Z[tt.pointerId];for(let kt=0;kt<O.length;kt++)if(O[kt]==tt.pointerId){O.splice(kt,1);return}}function ae(tt){let kt=Z[tt.pointerId];kt===void 0&&(kt=new ue,Z[tt.pointerId]=kt),kt.set(tt.pageX,tt.pageY)}function yn(tt){let kt=tt.pointerId===O[0]?O[1]:O[0];return Z[kt]}n.domElement.addEventListener("contextmenu",ne),n.domElement.addEventListener("pointerdown",Ae),n.domElement.addEventListener("pointercancel",U),n.domElement.addEventListener("lostpointercapture",U),n.domElement.addEventListener("wheel",fe,{passive:!1}),this.update()}};function Xg(i,t,e){let n=new nu(i,t),s=n.update.bind(n),r=new Set,a=null,o=()=>{a?.gesture||(a&&(a.gesture=!0),n.dispatchEvent({type:"gesturestart"}))};n.stopMotion=()=>{let h=i.position.clone(),f=n.target.clone(),p=n.enableDamping;n.enableDamping=!1,s(),i.position.copy(h),n.target.copy(f),n.enableDamping=p,s()},t.addEventListener("pointerdown",h=>{r.size||(a={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,primary:h.button===0,tolerance:h.pointerType==="mouse"?5:8,label:h.target.closest?.(".maplabel button"),moved:!1,multiple:!1}),r.add(h.pointerId),t.setPointerCapture(h.pointerId),a&&r.size>1&&(a.multiple=!0,o())}),t.addEventListener("pointermove",h=>{a&&a.id===h.pointerId&&Math.hypot(h.clientX-a.x,h.clientY-a.y)>=a.tolerance&&(a.moved=!0,o())}),t.addEventListener("pointerup",h=>{let f=r.has(h.pointerId)&&r.size===1&&a&&a.id===h.pointerId&&a.primary&&!a.multiple&&!a.moved&&h.timeStamp-a.time<550&&Math.hypot(h.clientX-a.x,h.clientY-a.y)<a.tolerance,p=a?.label;r.delete(h.pointerId),r.size||(a=null),f&&(p?p.click():e(h))});let c=h=>{r.delete(h.pointerId)&&(a=null)};return t.addEventListener("pointercancel",c),t.addEventListener("lostpointercapture",c),t.addEventListener("wheel",o,{passive:!0,capture:!0}),t.addEventListener("click",h=>{(h.detail>0||h.pointerType)&&h.target.closest?.(".maplabel button")&&(h.preventDefault(),h.stopPropagation())},!0),n}var $S=i=>(i=Math.max(0,Math.min(1,i)),i*i*i*(i*(6*i-15)+10)),Xd=new W;function qg(i,t,{now:e=()=>performance.now(),reducedMotion:n=!1}={}){let s=null,r=()=>{s=null};function a(c,h=1200,f=null,p=0){if(r(),t.stopMotion?.(),s={from:i.position.clone(),targetFrom:t.target.clone(),pos:c.pos.clone(),target:c.target.clone(),start:e(),duration:n?0:h,onDone:f,arrivalDelay:n?0:p,orbit:!!c.orbit},s.orbit){s.fromOrbit=new bs().setFromVector3(s.from.clone().sub(s.targetFrom)),s.toOrbit=new bs().setFromVector3(s.pos.clone().sub(s.target));let x=s.toOrbit.theta-s.fromOrbit.theta;s.toOrbit.theta=s.fromOrbit.theta+Math.atan2(Math.sin(x),Math.cos(x))}s.duration||o(s.start)}function o(c){if(!s)return!1;let h=s,f=h.duration?Math.max(0,Math.min(1,(c-h.start)/h.duration)):1,p=$S(f);if(t.target.lerpVectors(h.targetFrom,h.target,p),h.orbit){let x=h.fromOrbit,m=h.toOrbit,_=(v,d)=>v+(d-v)*p;i.position.copy(new W().setFromSpherical(new bs(_(x.radius,m.radius),_(x.phi,m.phi),_(x.theta,m.theta)))).add(t.target)}else{if(h.hop===void 0){h.offFrom=new bs().setFromVector3(h.from.clone().sub(h.targetFrom)),h.offTo=new bs().setFromVector3(h.pos.clone().sub(h.target));let v=h.offTo.theta-h.offFrom.theta;h.offTo.theta=h.offFrom.theta+Math.atan2(Math.sin(v),Math.cos(v));let d=h.offFrom.radius+h.offTo.radius||1;h.hop=Math.min(.45,h.targetFrom.distanceTo(h.target)/d*.5)}let x=h.offFrom,m=h.offTo,_=(v,d)=>v+(d-v)*p;Xd.setFromSpherical(new bs(_(x.radius,m.radius)*(1+h.hop*Math.sin(p*Math.PI)),_(x.phi,m.phi),_(x.theta,m.theta))),f===1&&Xd.copy(h.pos).sub(h.target),i.position.copy(t.target).add(Xd)}return f===1&&c>=h.start+h.duration+h.arrivalDelay&&(s=null,h.onDone?.()),!0}return{move:a,update:o,cancel:r,get active(){return!!s},get destination(){return s}}}function Yg(i,t,{width:e,depth:n,heightAt:s,cellSize:r=20,clearance:a=8,isCut:o=()=>!1,automatic:c=()=>!1}){let h=t.update.bind(t),f=new W,p=new W,x=new W,m=new Map,_=t.domElement,v=(R,A)=>Math.abs(R)<=e/2&&Math.abs(A)<=n/2,d=(R,A,O)=>Math.max(A,Math.min(O,R));t.minDistance=10,t.maxDistance=12500,t.minPolarAngle=Math.PI/180,t.maxPolarAngle=Math.PI*.482,t.screenSpacePanning=!1,t.zoomToCursor=!0;function g(R,A){if(A.y>=-1e-5)return null;let O=0,Z=t.maxDistance;for(let[G,Ut]of[["x",e],["z",n]])if(Math.abs(A[G])<1e-8){if(Math.abs(R[G])>Ut/2)return null}else{let K=(-Ut/2-R[G])/A[G],ht=(Ut/2-R[G])/A[G];O=Math.max(O,Math.min(K,ht)),Z=Math.min(Z,Math.max(K,ht))}if(Z<=O)return null;let C=G=>R.y+A.y*G-s(R.x+A.x*G,R.z+A.z*G);if(C(O)<=0)return null;let L=Math.max(1,Math.ceil((Z-O)*Math.hypot(A.x,A.z)/(r/2))),j=O;for(let G=1;G<=L;G++){let Ut=O+(Z-O)*G/L;if(C(Ut)<=0){for(let K=0;K<14;K++){let ht=(j+Ut)/2;C(ht)>0?j=ht:Ut=ht}return R.clone().addScaledVector(A,(j+Ut)/2)}j=Ut}return null}function w(R=!0){let A=t.target,O=i.position,Z=d(A.x,-e/2,e/2)-A.x,C=d(A.z,-n/2,n/2)-A.z;if(A.x+=Z,A.z+=C,O.x+=Z,O.z+=C,R&&Math.abs(A.y-s(A.x,A.z))>.03){f.copy(A).sub(O).normalize();let j=g(O,f);j&&j.distanceTo(O)>=t.minDistance&&A.copy(j),A.y=s(A.x,A.z)}x.copy(O).sub(A);let L=x.length();(L<t.minDistance||L>t.maxDistance)&&(L<1e-8&&x.set(0,1,0),O.copy(A).add(x.setLength(d(L,t.minDistance,t.maxDistance)))),v(O.x,O.z)&&!o(O.x,O.z)&&(O.y=Math.max(O.y,s(O.x,O.z)+a)),i.lookAt(A),i.updateMatrixWorld()}t.update=(...R)=>{p.copy(i.position);let A=h(...R);return w(!c()),A||p.distanceToSquared(i.position)>1e-10};function b(R,A){let O=_.getBoundingClientRect();i.updateMatrixWorld(),f.set((R-O.left)/O.width*2-1,1-(A-O.top)/O.height*2,1).unproject(i).sub(i.position).normalize(),t.zoomToCursor=!!g(i.position,f)}_.addEventListener("wheel",R=>b(R.clientX,R.clientY),{capture:!0,passive:!0});for(let R of["pointerdown","pointermove"])_.addEventListener(R,A=>{if(R==="pointerdown"&&A.pointerType==="mouse"&&A.button===1&&b(A.clientX,A.clientY),A.pointerType==="touch"&&!(R==="pointermove"&&!m.has(A.pointerId))&&(m.set(A.pointerId,{x:A.clientX,y:A.clientY}),m.size===2)){let[O,Z]=[...m.values()];b((O.x+Z.x)/2,(O.y+Z.y)/2)}},{capture:!0,passive:!0});for(let R of["pointerup","pointercancel","lostpointercapture"])_.addEventListener(R,A=>m.delete(A.pointerId),!0);function P({base:R,scale:A=1,heading:O,polar:Z}={}){R||w();let C=(R?.target||t.target).clone();x.copy(R?.pos||i.position).sub(C);let L=new bs().setFromVector3(x);return L.radius=d(L.radius*A,t.minDistance,t.maxDistance),O!==void 0&&(L.theta=-O),Z!==void 0&&(L.phi=d(Z,t.minPolarAngle,t.maxPolarAngle)),{target:C,pos:new W().setFromSpherical(L).add(C),orbit:!0}}return{pose:P,constrain:w,groundPoint:g}}var Xo=class extends Mi{constructor(t=document.createElement("div")){super(),this.isCSS2DObject=!0,this.element=t,this.element.style.position="absolute",this.element.style.userSelect="none",this.element.setAttribute("draggable",!1),this.center=new ue(.5,.5),this.addEventListener("removed",function(){this.traverse(function(e){e.element instanceof Element&&e.element.parentNode!==null&&e.element.parentNode.removeChild(e.element)})})}copy(t,e){return super.copy(t,e),this.element=t.element.cloneNode(!0),this.center=t.center,this}},Wa=new W,$g=new Fn,Zg=new Fn,Jg=new W,jg=new W,iu=class{constructor(t={}){let e=this,n,s,r,a,o={objects:new WeakMap},c=t.element!==void 0?t.element:document.createElement("div");c.style.overflow="hidden",this.domElement=c,this.getSize=function(){return{width:n,height:s}},this.render=function(m,_){m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),_.parent===null&&_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),$g.copy(_.matrixWorldInverse),Zg.multiplyMatrices(_.projectionMatrix,$g),h(m,m,_),x(m)},this.setSize=function(m,_){n=m,s=_,r=n/2,a=s/2,c.style.width=m+"px",c.style.height=_+"px"};function h(m,_,v){if(m.isCSS2DObject){Wa.setFromMatrixPosition(m.matrixWorld),Wa.applyMatrix4(Zg);let d=m.visible===!0&&Wa.z>=-1&&Wa.z<=1&&m.layers.test(v.layers)===!0;if(m.element.style.display=d===!0?"":"none",d===!0){m.onBeforeRender(e,_,v);let w=m.element;w.style.transform="translate("+-100*m.center.x+"%,"+-100*m.center.y+"%)translate("+(Wa.x*r+r)+"px,"+(-Wa.y*a+a)+"px)",w.parentNode!==c&&c.appendChild(w),m.onAfterRender(e,_,v)}let g={distanceToCameraSquared:f(v,m)};o.objects.set(m,g)}for(let d=0,g=m.children.length;d<g;d++)h(m.children[d],_,v)}function f(m,_){return Jg.setFromMatrixPosition(m.matrixWorld),jg.setFromMatrixPosition(_.matrixWorld),Jg.distanceToSquared(jg)}function p(m){let _=[];return m.traverse(function(v){v.isCSS2DObject&&_.push(v)}),_}function x(m){let _=p(m).sort(function(d,g){if(d.renderOrder!==g.renderOrder)return g.renderOrder-d.renderOrder;let w=o.objects.get(d).distanceToCameraSquared,b=o.objects.get(g).distanceToCameraSquared;return w-b}),v=_.length;for(let d=0,g=_.length;d<g;d++)_[d].element.style.zIndex=v-d}}};function Kg(){let i=document.querySelector("#gesture-tour"),t=document.querySelector("#tour-open"),e=document.querySelector("#tour-skip"),n=[...i.querySelectorAll(".tour-step")],s=[...i.querySelectorAll(".tour-progress i")],r=matchMedia("(prefers-reduced-motion:reduce)"),a=[],o;function c(){a.forEach(clearTimeout),a=[],cancelAnimationFrame(o)}function h(x){n.forEach((m,_)=>{m.classList.toggle("active",_===x),m.setAttribute("aria-hidden",String(_!==x)),s[_].classList.toggle("active",_===x)})}function f(){c(),i.classList.remove("show"),i.contains(document.activeElement)&&t.focus({preventScroll:!0}),a.push(setTimeout(()=>{i.hidden=!0},r.matches?0:600))}function p(){c(),i.classList.remove("show"),n.forEach(x=>x.classList.remove("active")),i.hidden=!1,i.offsetWidth,h(0),o=requestAnimationFrame(()=>i.classList.add("show")),a.push(setTimeout(()=>h(1),3800)),a.push(setTimeout(()=>h(2),6500)),a.push(setTimeout(f,9300))}return t.addEventListener("click",p),e.addEventListener("click",f),document.addEventListener("keydown",x=>{x.key==="Escape"&&!i.hidden&&f()}),document.addEventListener("pointerdown",x=>{!i.hidden&&x.target instanceof Element&&!x.target.closest("#gesture-tour,#tour-open")&&f()},{passive:!0}),document.addEventListener("visibilitychange",()=>{document.hidden&&f()}),{start:p,stop:f}}var Qg=new ss,su=new W,Xa=class extends Xh{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new nn(t,3)),this.setAttribute("uv",new nn(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Vo(e,6,1);return this.setAttribute("instanceStart",new sr(n,3,0)),this.setAttribute("instanceEnd",new sr(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Vo(e,6,1);return this.setAttribute("instanceColorStart",new sr(n,3,0)),this.setAttribute("instanceColorEnd",new sr(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Bh(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Qg.setFromBufferAttribute(e),this.boundingBox.union(Qg))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)su.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(su)),su.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(su));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};Te.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ue(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};fs.line={uniforms:Kh.merge([Te.common,Te.fog,Te.line]),vertexShader:`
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
		`};var co=class extends ir{constructor(t){super({type:"LineMaterial",uniforms:Kh.clone(fs.line.uniforms),vertexShader:fs.line.vertexShader,fragmentShader:fs.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var t1=new W,e1=new W,ji=new Gn,Ki=new Gn,xr=new Gn,qd=new W,Yd=new Fn,Qi=new Yh,n1=new W,ru=new ss,ou=new vs,yr=new Gn,_r,qo;function i1(i,t,e){return yr.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),yr.multiplyScalar(1/yr.w),yr.x=qo/e.width,yr.y=qo/e.height,yr.applyMatrix4(i.projectionMatrixInverse),yr.multiplyScalar(1/yr.w),Math.abs(Math.max(yr.x,yr.y))}function ZS(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,c=a;o<c;o++){Qi.start.fromBufferAttribute(s,o),Qi.end.fromBufferAttribute(r,o),Qi.applyMatrix4(e);let h=new W,f=new W;_r.distanceSqToSegment(Qi.start,Qi.end,f,h),f.distanceTo(h)<qo*.5&&t.push({point:f,pointOnLine:h,distance:_r.origin.distanceTo(f),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function JS(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,c=o.attributes.instanceStart,h=o.attributes.instanceEnd,f=Math.min(o.instanceCount,c.count),p=-t.near;_r.at(1,xr),xr.w=1,xr.applyMatrix4(t.matrixWorldInverse),xr.applyMatrix4(n),xr.multiplyScalar(1/xr.w),xr.x*=r.x/2,xr.y*=r.y/2,xr.z=0,qd.copy(xr),Yd.multiplyMatrices(t.matrixWorldInverse,a);for(let x=0,m=f;x<m;x++){if(ji.fromBufferAttribute(c,x),Ki.fromBufferAttribute(h,x),ji.w=1,Ki.w=1,ji.applyMatrix4(Yd),Ki.applyMatrix4(Yd),ji.z>p&&Ki.z>p)continue;if(ji.z>p){let b=ji.z-Ki.z,P=(ji.z-p)/b;ji.lerp(Ki,P)}else if(Ki.z>p){let b=Ki.z-ji.z,P=(Ki.z-p)/b;Ki.lerp(ji,P)}ji.applyMatrix4(n),Ki.applyMatrix4(n),ji.multiplyScalar(1/ji.w),Ki.multiplyScalar(1/Ki.w),ji.x*=r.x/2,ji.y*=r.y/2,Ki.x*=r.x/2,Ki.y*=r.y/2,Qi.start.copy(ji),Qi.start.z=0,Qi.end.copy(Ki),Qi.end.z=0;let v=Qi.closestPointToPointParameter(qd,!0);Qi.at(v,n1);let d=jh.lerp(ji.z,Ki.z,v),g=d>=-1&&d<=1,w=qd.distanceTo(n1)<qo*.5;if(g&&w){Qi.start.fromBufferAttribute(c,x),Qi.end.fromBufferAttribute(h,x),Qi.start.applyMatrix4(a),Qi.end.applyMatrix4(a);let b=new W,P=new W;_r.distanceSqToSegment(Qi.start,Qi.end,P,b),e.push({point:P,pointOnLine:b,distance:_r.origin.distanceTo(P),object:i,face:null,faceIndex:x,uv:null,uv1:null})}}}var au=class extends Je{constructor(t=new Xa,e=new co({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,c=e.count;a<c;a++,o+=2)t1.fromBufferAttribute(e,a),e1.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+t1.distanceTo(e1);let r=new Vo(s,2,1);return t.setAttribute("instanceDistanceStart",new sr(r,1,0)),t.setAttribute("instanceDistanceEnd",new sr(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;_r=t.ray;let a=this.matrixWorld,o=this.geometry,c=this.material;qo=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),ou.copy(o.boundingSphere).applyMatrix4(a);let h;if(n)h=qo*.5;else{let p=Math.max(s.near,ou.distanceToPoint(_r.origin));h=i1(s,p,c.resolution)}if(ou.radius+=h,_r.intersectsSphere(ou)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ru.copy(o.boundingBox).applyMatrix4(a);let f;if(n)f=qo*.5;else{let p=Math.max(s.near,ru.distanceToPoint(_r.origin));f=i1(s,p,c.resolution)}ru.expandByScalar(f),_r.intersectsBox(ru)!==!1&&(n?ZS(this,e):JS(this,s,e))}};var qa=class extends Xa{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var lu=class extends au{constructor(t=new qa,e=new co({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};function ho(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new In,h=0;for(let f=0;f<i.length;++f){let p=i[f],x=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in p.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(p.attributes[m]),x++}if(x!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in p.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(p.morphAttributes[m])}if(t){let m;if(e)m=p.index.count;else if(p.attributes.position!==void 0)m=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,f),h+=m}}if(e){let f=0,p=[];for(let x=0;x<i.length;++x){let m=i[x].index;for(let _=0;_<m.count;++_)p.push(m.getX(_)+f);f+=i[x].attributes.position.count}c.setIndex(p)}for(let f in r){let p=s1(r[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,p)}for(let f in a){let p=a[f][0].length;if(p===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let x=0;x<p;++x){let m=[];for(let v=0;v<a[f].length;++v)m.push(a[f][v][x]);let _=s1(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(_)}}return c}function s1(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let f=i[h];if(f.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.array.length}let a=new t(r),o=0;for(let h=0;h<i.length;++h)a.set(i[h].array,o),o+=i[h].array.length;let c=new Kn(a,e,n);return s!==void 0&&(c.gpuType=s),c}function r1(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},n=i.getIndex(),s=i.getAttribute("position"),r=n?n.count:s.count,a=0,o=Object.keys(i.attributes),c={},h={},f=[],p=["getX","getY","getZ","getW"],x=["setX","setY","setZ","setW"];for(let w=0,b=o.length;w<b;w++){let P=o[w],R=i.attributes[P];c[P]=new Kn(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let A=i.morphAttributes[P];A&&(h[P]=new Kn(new A.array.constructor(A.count*A.itemSize),A.itemSize,A.normalized))}let m=t*.5,_=Math.log10(1/t),v=Math.pow(10,_),d=m*v;for(let w=0;w<r;w++){let b=n?n.getX(w):w,P="";for(let R=0,A=o.length;R<A;R++){let O=o[R],Z=i.getAttribute(O),C=Z.itemSize;for(let L=0;L<C;L++)P+=`${~~(Z[p[L]](b)*v+d)},`}if(P in e)f.push(e[P]);else{for(let R=0,A=o.length;R<A;R++){let O=o[R],Z=i.getAttribute(O),C=i.morphAttributes[O],L=Z.itemSize,j=c[O],G=h[O];for(let Ut=0;Ut<L;Ut++){let K=p[Ut],ht=x[Ut];if(j[ht](a,Z[K](b)),C)for(let vt=0,Zt=C.length;vt<Zt;vt++)G[vt][ht](a,C[vt][K](b))}}e[P]=a,f.push(a),a++}}let g=i.clone();for(let w in i.attributes){let b=c[w];if(g.setAttribute(w,new Kn(b.array.slice(0,a*b.itemSize),b.itemSize,b.normalized)),w in h)for(let P=0;P<h[w].length;P++){let R=h[w][P];g.morphAttributes[w][P]=new Kn(R.array.slice(0,a*R.itemSize),R.itemSize,R.normalized)}}return g.setIndex(f),g}var $d=new W(-.4,.85,.35).normalize();function cu(i,t,e=0,n=0,s=0){let r=i.index?i.toNonIndexed():i;r.deleteAttribute("uv"),r.translate(e,n,s),r.computeVertexNormals();let a=new mn(t),o=r.attributes.normal,c=new Float32Array(o.count*3);for(let h=0;h<o.count;h++){let f=.62+.38*Math.max(0,o.getX(h)*$d.x+o.getY(h)*$d.y+o.getZ(h)*$d.z);c[h*3]=a.r*f,c[h*3+1]=a.g*f,c[h*3+2]=a.b*f}return r.deleteAttribute("normal"),r.setAttribute("color",new Kn(c,3)),r}var oi=(i,t,e,n,s,r,a)=>cu(new wi(i,t,e),n,s,r,a),o1="#e2862b",jS="#f0c8a0",KS="#3b4a63",QS="#7c5b3c",a1="#f3e6c4",Yo="#466266",c1="#943f2d",h1="#eee8d8",l1="#2e6fd0",tE="#7a4fc9",Zd="#26282a";function eE(i){let t=new Ln;t.add(new Je(ho([oi(.3,.36,.19,o1,0,.64,0),oi(.22,.27,.1,QS,0,.66,.14),oi(.08,.33,.1,"#d27a22",-.195,.625,0),oi(.08,.33,.1,"#d27a22",.195,.625,0),cu(new Ji(.115,8,6),jS,0,.91,0),cu(new Zi(.17,.17,.025,10),a1,0,.975,0),cu(new Zi(.09,.11,.08,10),a1,0,1.02,0)]),i));let e=s=>{let r=new Je(oi(.11,.44,.13,KS,0,-.22,0),i);return r.position.set(s,.46,0),t.add(r),r},n=[e(-.075),e(.075)];return{group:t,px:34,real:1.65,base:[o1,1,1],box:[-.32,-1.12,.32,.22],swing(s){n[0].rotation.x=s*.55,n[1].rotation.x=-s*.55}}}function nE(i){let t=new Ln;return t.add(new Je(ho([oi(.34,.27,1,l1,0,.195,0),oi(.352,.1,.8,Yo,0,.255,.04),oi(.3,.11,.02,Yo,0,.25,-.505),oi(.26,.09,.02,Yo,0,.26,.505),oi(.351,.025,.98,"#f7f5ee",0,.13,0),oi(.28,.03,.86,"#d9e6f7",0,.345,.02),oi(.36,.1,.14,Zd,0,.06,-.32),oi(.36,.1,.14,Zd,0,.06,.32),oi(.05,.03,.01,"#ffe9a8",-.11,.12,-.505),oi(.05,.03,.01,"#ffe9a8",.11,.12,-.505)]),i)),{group:t,px:64,real:11,base:[l1,1.05,1.55],pitch:!0,box:[-.55,-.5,.55,.28]}}function iE(i){let t=new Ln;return t.add(new Je(ho([oi(.3,.3,.8,h1,0,.21,0),oi(.312,.12,.7,Yo,0,.25,0),oi(.26,.1,.012,Yo,0,.25,-.405),oi(.26,.1,.012,Yo,0,.25,.405),oi(.32,.05,.84,c1,0,.385,0),oi(.24,.06,.6,Zd,0,.03,0)]),i)),{group:t,px:64,real:13,base:[tE,.95,1.3],pitch:!0,box:[-.5,-.55,.5,.28]}}function sE(i){let t=new Ln;return t.add(new Je(ho([oi(.12,.07,.2,"#3e514c",0,-.035,0),oi(.035,.24,.035,"#594937",0,-.19,0),oi(.44,.38,.38,c1,0,-.5,0),oi(.452,.14,.392,Yo,0,-.46,0),oi(.36,.04,.32,h1,0,-.29,0)]),i)),{group:t,px:76,real:3.8,box:[-.3,-.12,.3,.72]}}function u1(i){let t=new Ln;t.visible=!1,t.renderOrder=1e6,i.add(t);let e=new ds({vertexColors:!0,transparent:!0,fog:!1,toneMapped:!1}),n=new ds({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),s=(d,g,w)=>{let b=new mn(g),P=d.attributes.position.count,R=new Float32Array(P*4);for(let A=0;A<P;A++)R.set([b.r,b.g,b.b,w],A*4);return d.deleteAttribute("uv"),d.deleteAttribute("normal"),d.setAttribute("color",new Kn(R,4)),d},r=([d,g,w])=>new Je(ho([s(new Uh(.34,24),d,.32),s(new Oh(.34,.42,24),"#ffffff",.92)]).rotateX(-Math.PI/2).scale(g,1,w).translate(0,.005,0),n),a={walk:eE(e),bus:nE(e),funicular:iE(e),cable:sE(e)};for(let d of Object.values(a))d.group.rotation.order="YXZ",d.group.visible=!1,t.add(d.group),d.base&&d.group.add(r(d.base));let o=-1,c=d=>{let g=d.info.render.frame;g!==o&&(o=g,d.state.buffers.depth.setMask(!0),d.clearDepth())};t.traverse(d=>{d.isGroup?d.renderOrder=1e6:d.isMesh&&(d.onBeforeRender=c,d.renderOrder=d.material===e?1:0)});let h=null,f=0,p=null,x=0,m=0,_=0,v=new W;return{get visible(){return t.visible},get mode(){return h},show(d,g){d!==h&&(h&&(a[h].group.visible=!1),h=d,a[h].group.visible=!0,t.visible=!0,f=g)},hide(){h&&(a[h].group.visible=!1),t.visible=!1,h=null,p=null,m=0},update(d,g,w,b,P,R,A){if(!h)return;let O=a[h],Z=Math.min(1,(P-f)/320),C=Z<1?.35+.65*(1+2.2*(Z-1)**3+1.2*(Z-1)**2):1,L=Math.max(O.real,O.px/A);if(_=L*A,t.position.copy(d),t.scale.setScalar(L*C),g!==null)if(p===null)p=g;else{let j=Math.atan2(Math.sin(g-p),Math.cos(g-p));p+=j*Math.min(1,R*10)}m+=((b?1:0)-m)*Math.min(1,R*8),b&&(x+=R*Math.PI*2*2.3),O.group.rotation.set(O.pitch?Math.max(-.5,Math.min(.5,w)):0,-(p??0),h==="cable"?Math.sin(P/320)*.05*m:0),O.swing?.(Math.sin(x)*m)},screenBox(d,g,w){if(!t.visible||!h||(v.copy(t.position).project(d),v.z<-1||v.z>1))return null;let b=(v.x+1)/2*g,P=(1-v.y)/2*w,R=a[h].box,A=_;return[b+R[0]*A,P+R[1]*A,b+R[2]*A,P+R[3]*A]}}}var f1={walk:{name:"\u6B65\u884C",color:"#e2862b"},funicular:{name:"\u7F06\u8F66",color:"#7a4fc9"},cable:{name:"\u7D22\u9053",color:"#7a4fc9"},bus:{name:"\u666F\u4EA4\u8F66",color:"#2e6fd0"}},Jd={walk:1,funicular:1.3,cable:1.6,bus:2.5},rE={walk:1,funicular:1.3,cable:1.6,bus:2.4},oE='<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-7.5L14 16v5M8 12l2-4.5 3-.5 2.5 3.5L18 11M10.5 7.8 9 13"/></svg>',aE='<svg viewBox="0 0 24 24"><path d="M3 5.5 21 3M12 4.3V8M6.5 8h11a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 16.5v-7A1.5 1.5 0 0 1 6.5 8zM5 12.5h14"/></svg>',lE='<svg viewBox="0 0 24 24"><rect x="4.5" y="3.5" width="15" height="15" rx="2.5"/><path d="M4.5 11h15M8 18.5V21M16 18.5V21"/><circle cx="8.5" cy="15" r=".9"/><circle cx="15.5" cy="15" r=".9"/></svg>',jd='<svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>',d1='<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',cE='<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',Ya=i=>i>=1e3?`${(i/1e3).toFixed(1)} \u516C\u91CC`:`${Math.round(i/10)*10} \u7C73`;function sn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function p1(i){let{routes:t,world:e,camera:n,controls:s,hAt:r,realH:a=N=>N,fly:o,pose:c,cancelFlight:h,openPanel:f,closeSheetsForRoute:p,onFrame:x,isMobile:m,visibleRect:_}=i,v=document.querySelector("#route-list"),d=document.querySelector("#route-detail"),g=document.querySelector("#route-hud"),w=g.querySelector(".rh-stops"),b=g.querySelector(".rh-bar i"),P=new Ln;P.renderOrder=5,e.add(P);let R=[];function A(N){for(let st of R){let mt=st.n-1,$t=N===null||N>=st.s1?mt:N<=st.s0?0:Math.ceil(mt*(N-st.s0)/Math.max(1e-6,st.s1-st.s0));for(let Bt of st.top)Bt.geometry.instanceCount=$t,Bt.visible=$t>0}}let O=[],Z=null,C=[],L=[],j=null,G=null,Ut=-1,K=null,ht=()=>{clearTimeout(K),K=null};function vt(N){let st=N.pts,mt=[],$t=N.mode==="cable"?22:2.6,Bt=r(...st[0])+$t,qt=r(...st.at(-1))+$t,pe=0,Ce=[];for(let Me=1;Me<st.length;Me++){let Ne=Math.hypot(st[Me][0]-st[Me-1][0],st[Me][1]-st[Me-1][1]);Ce.push(Ne),pe+=Ne}let Ze=0;for(let Me=0;Me<st.length;Me++)if(Me>0){let[Ne,rn]=st[Me-1],[de,We]=st[Me],qe=Ce[Me-1],hn=Math.max(1,Math.ceil(qe/6));for(let xn=1;xn<=hn;xn++){let An=xn/hn,Sn=Ne+(de-Ne)*An,qn=rn+(We-rn)*An,Wn=Ze+qe*An,Bn=r(Sn,qn)+2.6,H=N.mode==="cable"?Math.max(Bn+12,Bt+(qt-Bt)*(Wn/pe)):Bn;mt.push(new W(Sn,H,qn))}Ze+=qe}else mt.push(new W(st[0][0],N.mode==="cable"?Bt:r(...st[0])+2.6,st[0][1]));return mt}function Zt(N,st,mt,$t={}){let Bt=new qa;Bt.setPositions(N.flatMap(Ce=>[Ce.x,Ce.y,Ce.z]));let qt=new co({color:st,linewidth:mt,transparent:!0,opacity:$t.opacity??1,depthTest:$t.depthTest??!0,depthWrite:!1,dashed:!!$t.dashed,dashSize:9,gapSize:7});qt.resolution.set(innerWidth,innerHeight),O.push(qt);let pe=new lu(Bt,qt);return $t.dashed&&pe.computeLineDistances(),pe.renderOrder=$t.order??5,pe.frustumCulled=!1,P.add(pe),pe}addEventListener("resize",()=>{for(let N of O)N.resolution.set(innerWidth,innerHeight)});function zt(N){Vt();let st=[];N.legs.forEach((Bt,qt)=>Bt.parts.forEach(pe=>{let Ce=f1[pe.mode].color,Ze=pe.mode!=="walk",Me=pe.segments||[{pts:pe.pts,estimated:!1}];for(let Ne of Me){let rn=vt({...pe,pts:Ne.pts}),de=Ne.estimated,We={dashed:Ze||de};Zt(rn,Ce,4,{...We,depthTest:!1,opacity:.38,order:4});let qe=[Zt(rn,"#ffffff",8.5,{...We,order:5}),Zt(rn,Ce,5,{...We,opacity:de?.75:1,order:6})];R.push({top:qe,from:st.length,n:rn.length});for(let hn of rn)st.push({p:hn,mode:pe.mode,leg:qt})}}));let mt=new Map;N.stops.forEach((Bt,qt)=>{mt.has(Bt.place)||mt.set(Bt.place,{s:Bt,idx:[]}),mt.get(Bt.place).idx.push(qt)});let $t=N.stops.length-1;for(let{s:Bt,idx:qt}of mt.values()){let pe=sn("div","maplabel route-stop"+(qt.includes(0)?" start":qt.includes($t)?" end":"")),Ce=sn("button"),Ze=sn("span","rs-name",Bt.n);Ce.type="button",Ce.title=Bt.n,Ce.tabIndex=-1,Ce.append(sn("span","rs-num"+(qt.length>1?" multi":""),qt.map(rn=>rn+1).join("\xB7")),Ze),Ce.onclick=()=>et(qt[0]);let Me=sn("i");pe.append(Ce,Me);let Ne=new Xo(pe);Ne.center.set(.5,1),Ne.position.set(Bt.x,r(Bt.x,Bt.z)+9,Bt.z),P.add(Ne);for(let rn of qt)C[rn]=pe;L.push({box:pe,b:Ce,name:Ze,stem:Me,label:Ne,lift:0,rank:qt.includes(0)||qt.includes($t)?1:2+qt[0]/100})}Ft="",j=we(N,st);for(let Bt of R)Bt.s0=j.cum[Bt.from],Bt.s1=j.cum[Bt.from+Bt.n-1];document.body.classList.add("route-on")}function Vt(){for(let N of[...P.children])P.remove(N),N.isLine2&&(N.geometry.dispose(),N.material.dispose()),N.isCSS2DObject&&N.element.remove();O.length=0,C=[],L=[],R=[],j=null,document.body.classList.remove("route-on")}let Ft="",Jt=0,_e=null,Nt=[],ee=-1e9,ie=new W;function Ee(N){if(!L.length)return!1;n.updateMatrixWorld();let st=n.matrixWorld.elements.map(de=>de.toFixed(1)).join()+n.projectionMatrix.elements.join()+innerWidth+"x"+innerHeight+":"+Ut+":"+(jt.mode??"");if(st===Ft&&N-Jt<500)return!1;(!_e||N-ee>=500)&&(_e=_(),Nt=i.covers?.()??[],ee=N),Ft=st,Jt=N;let mt=_e,$t=innerWidth,Bt=innerHeight,qt=[],pe=[],Ce=C[Ut],Ze=(de,We)=>We.some(qe=>de[0]<qe[2]&&de[2]>qe[0]&&de[1]<qe[3]&&de[3]>qe[1]),Me=(de,We)=>[de[0]+We,de[1]+We,de[2]-We,de[3]-We],Ne=[...L].sort((de,We)=>(We.box===Ce)-(de.box===Ce)||de.rank-We.rank),rn=jt.screenBox(n,$t,Bt);rn&&qt.push(rn);for(let de of Ne){!de.bh&&de.b.offsetHeight&&(de.bw=de.b.offsetWidth,de.bh=de.b.offsetHeight,de.h=de.box.offsetHeight-de.lift,de.nw=de.name.offsetWidth,de.nh=de.name.offsetHeight),de.label.getWorldPosition(ie).project(n),de.on=ie.z>-1&&ie.z<1;let We=de.bw||26,qe=de.bh||26,hn=(ie.x+1)/2*$t,xn=(1-ie.y)/2*Bt-(de.h||36)+qe/2,An=qn=>[hn-We/2,xn-qn-qe/2,hn+We/2,xn-qn+qe/2],Sn=0;if(de.on){let qn=An(0),Wn=qt.filter(H=>Ze(Me(qn,6),[H])),Bn=Wn.length?Math.max(...Wn.map(H=>qn[3]-H[1]+2)):0;Bn&&Bn<=2*qe+6&&An(Bn)[1]>=mt.top&&!Ze(Me(An(Bn),4),qt)&&!Ze(An(Bn),Nt)&&(Sn=Math.round(Bn))}de.dot=An(Sn),de.on&&qt.push(de.dot),de.stemBox=de.on?[hn-4,de.dot[3],hn+4,(1-ie.y)/2*Bt+5]:null,de.stemBox&&pe.push(de.stemBox),Sn!==de.lift&&(de.lift=Sn,de.stem.style.height=Sn?`${10+Sn}px`:""),de.box.classList.toggle("veiled",!!rn&&de.on&&Ze([hn-4,de.dot[3],hn+4,(1-ie.y)/2*Bt+6],[rn]))}for(let de of Ne){let We=0;if(de.on){let qe=de.nw||[...de.name.textContent].length*12+20,hn=de.nh||22,[xn,An,Sn,qn]=de.dot,Wn=(An+qn)/2,Bn=[[Sn+3,Wn-hn/2,Sn+3+qe,Wn+hn/2],[xn-3-qe,Wn-hn/2,xn-3,Wn+hn/2]],H=dt=>dt[0]>=mt.left+4&&dt[2]<=mt.right-4&&dt[1]>=mt.top+2&&dt[3]<=mt.bottom-2,xt=pe.filter(dt=>dt!==de.stemBox),Rt=dt=>H(dt)&&!Ze(dt,Nt),bt=Bn.findIndex(dt=>Rt(dt)&&!Ze(dt,qt)&&!Ze(dt,xt));bt<0&&de.box===Ce&&(bt=Bn.findIndex(dt=>Rt(dt)&&!(rn&&Ze(dt,[rn]))),bt<0&&(bt=Bn.findIndex(Rt)),bt<0&&(bt=Bn.findIndex(H)),bt<0&&(bt=Math.max(0,Bn.findIndex(dt=>dt[0]>=0&&dt[2]<=$t)))),bt>=0&&(We=bt?-1:1,qt.push(Bn[bt]))}de.box.classList.toggle("named",We!==0),de.box.classList.toggle("flip",We===-1)}return!0}function we(N,st){let mt=[],$t=[],Bt=[],qt=0;st.forEach((Me,Ne)=>{Ne&&(qt+=Me.p.distanceTo(st[Ne-1].p)/Jd[Me.mode]),mt.push(Me.p),$t.push(qt),Bt.push(Me.mode)});let pe=N.stops.map((Me,Ne)=>{if(Ne===0)return 0;let rn=0,de=1/0,We=st.findLastIndex(qe=>qe.leg===Ne-1);for(let qe=Math.max(0,We-40);qe<=We;qe++){let hn=Math.hypot(mt[qe].x-Me.x,mt[qe].z-Me.z);hn<de&&(de=hn,rn=qe)}return $t[rn]}),Ce=N.legs.map((Me,Ne)=>$t[st.findLastIndex(rn=>rn.leg===Ne)]),Ze=[];for(let Me=1;Me<st.length;Me++)st[Me].mode!==st[Me-1].mode&&st[Me].leg===st[Me-1].leg&&Ze.push($t[Me-1]);return{pts:mt,cum:$t,modes:Bt,total:qt,stopAt:pe,legEnd:Ce,switches:Ze}}function Fe(N,st){let{pts:mt,cum:$t}=N,Bt=0,qt=$t.length-1;if(st<=0)return mt[0].clone();if(st>=$t[qt])return mt[qt].clone();for(;qt-Bt>1;){let Ce=Bt+qt>>1;$t[Ce]<=st?Bt=Ce:qt=Ce}let pe=(st-$t[Bt])/Math.max(1e-6,$t[qt]-$t[Bt]);return mt[Bt].clone().lerp(mt[qt],pe)}function Ke(N,st){let{cum:mt,modes:$t}=N,Bt=0,qt=mt.length-1;if(st>=mt[qt])return $t[qt];for(;qt-Bt>1;){let pe=Bt+qt>>1;mt[pe]<=st?Bt=pe:qt=pe}return $t[qt]}function Ie(N){let st=[];N.legs.forEach(bt=>bt.parts.forEach(dt=>dt.pts.forEach(([Pe,ze],tn)=>{(tn%3===0||tn===dt.pts.length-1)&&st.push([Pe,ze,8,0,0])}))),N.stops.forEach(bt=>st.push([bt.x,bt.z,9,15,38]));let mt=st.length,$t=st.reduce((bt,dt)=>bt+dt[0],0)/mt,Bt=st.reduce((bt,dt)=>bt+dt[1],0)/mt,qt=0,pe=0,Ce=0;for(let[bt,dt]of st)qt+=(bt-$t)**2,pe+=(dt-Bt)**2,Ce+=(bt-$t)*(dt-Bt);let Ze=Math.atan2(2*Ce,qt-pe)/2*180/Math.PI;for(;Ze-25>90;)Ze-=180;for(;25-Ze>90;)Ze+=180;let Me=52,Ne=_(),rn=innerWidth,de=innerHeight,We=22,qe=16,hn={w:Ne.right-Ne.left,h:Ne.bottom-Ne.top},xn=(Ne.left+Ne.right)/2+Ne.shiftX,An=(Ne.top+Ne.bottom)/2+Ne.shiftY,Sn=new $i(43,rn/de,1,6e4),qn=new W,Wn=new W,Bn=new W,H=$t,xt=Bt,Rt=1600;for(let bt=0;bt<30;bt++){let dt=c(H,xt,Rt,Ze,Me);Sn.position.copy(dt.pos),Sn.lookAt(dt.target),Sn.updateMatrixWorld();let Pe=1/0,ze=-1/0,tn=1/0,cn=-1/0;for(let[hi,Wi,Zn,bn,Ls]of st){qn.set(hi,(r(hi,Wi)+Zn)*e.scale.y,Wi).project(Sn);let kn=(qn.x+1)/2*rn,Xi=(1-qn.y)/2*de;Pe=Math.min(Pe,kn-bn),ze=Math.max(ze,kn+bn),tn=Math.min(tn,Xi-Ls),cn=Math.max(cn,Xi)}let gn=Math.max((ze-Pe)/Math.max(80,hn.w-2*We),(cn-tn)/Math.max(60,hn.h-2*qe)),fn=2*Rt*Math.tan(43*Math.PI/360)/de,un=(Pe+ze)/2-xn,zn=(tn+cn)/2-An;Wn.setFromMatrixColumn(Sn.matrixWorld,0).setY(0).normalize(),Bn.setFromMatrixColumn(Sn.matrixWorld,2).negate().setY(0).normalize();let Ti=fn/Math.cos(Me*Math.PI/180);if(H+=(Wn.x*un*fn-Bn.x*zn*Ti)*.85,xt+=(Wn.z*un*fn-Bn.z*zn*Ti)*.85,Rt=Math.min(12e3,Math.max(250,Rt*Math.min(1.8,Math.max(.55,gn)))),Math.abs(gn-1)<.01&&Math.abs(un)<2&&Math.abs(zn)<2)break}return c(H,xt,Rt*1.06,Ze,Me)}function je(){if(F(),!Z)return;let N=Ie(Z);o(N,1500)}function et(N){if(!Z)return;F();let st=Z.stops[N];o(c(st.x,st.z,Z.id==="tiantai-classic"?420:260,25,55),1300),ve(N)}function ve(N){Ut=N;for(let st of new Set(C))st.classList.toggle("active",st===C[N]);d.querySelectorAll(".rs-stop").forEach(st=>st.classList.toggle("active",+st.dataset.i===N)),xe()}let jt=u1(i.scene??e.parent??e),Et={walk:"\u6B65\u884C",bus:"\u4E58\u666F\u4EA4\u8F66",funicular:"\u4E58\u7F06\u8F66",cable:"\u4E58\u7D22\u9053"},Qt={bus:"\u666F\u4EA4\u8F66",funicular:"\u7F06\u8F66",cable:"\u7D22\u9053"},Xe=(N,st)=>st==="walk"?`\u4E0B${N==="bus"?"\u8F66":Qt[N]}\u6B65\u884C`:N==="walk"?`\u4E58${Qt[st]}`:`\u6362\u4E58${Qt[st]}`;function Ae(){if(!Z||!j)return;ht(),h(),p(),s.stopMotion?.();let N=Math.min(50,Math.max(22,j.total/90)),st=Z.id==="tiantai-classic"?430:250;G??={s:0,speed:j.total/N,pause:1.2,stop:0,heading:null,dist:st,camDist:st},G.paused=!1,A(G.s),ve(G.stop),xe()}function F(){ht(),!(!G||G.paused)&&(G.paused=!0,xe())}function U(N){if(G.pause>0)G.pause-=N,G.pause<=0&&(G.switching=!1);else{let hn=G.s,xn=G.stop+1,An=xn<j.stopAt.length?j.stopAt[xn]:1/0,Sn=Math.min(j.total,hn+G.speed*N),qn=j.switches.find(Wn=>Wn>hn&&Wn<=Sn&&Wn<An);qn!==void 0?(Sn=qn,G.pause=.8,G.switching=!0):Sn>=An&&(Sn=An,G.stop=xn,G.pause=1.1),G.s=Sn,A(Sn),G.stop===xn&&(ve(xn),ln(Z.stops[xn]))}let st=Ke(j,G.s),mt=Jd[st];G.camDist+=(G.dist*rE[pt()]-G.camDist)*Math.min(1,N*.7);let $t=G.camDist/G.dist,Bt=Fe(j,G.s),qt=Fe(j,G.s+Math.min(160*(G.speed/90),400*$t/mt)),pe=Math.atan2(qt.x-Bt.x,-(qt.z-Bt.z));G.heading===null&&(G.heading=pe);let Ce=pe-G.heading;Ce=Math.atan2(Math.sin(Ce),Math.cos(Ce)),G.heading+=Ce*Math.min(1,N*1.6/$t);let Ze=Bt.y*e.scale.y,Me=57*Math.PI/180,Ne=G.camDist,rn=new W(Bt.x,Ze,Bt.z),de=rn.clone().add(new W(-Math.sin(G.heading)*Ne*Math.sin(Me),Ne*Math.cos(Me),Math.cos(G.heading)*Ne*Math.sin(Me))),We=Math.min(1,N*3.2*mt/$t);s.target.lerp(rn,We),n.position.lerp(de,We);let qe=G.pause<=0&&G.stop+1<j.stopAt.length;qe!==G.moving&&(G.moving=qe,qe&&(G.swapped=!1),xe()),Qe(G.s/j.total),G.s>=j.total&&G.pause<=0&&(G=null,ve(-1),xe(!0),A(null),ln(null),vn(),K=setTimeout(()=>{K=null,f("routes"),d.scrollTop=0,je()},400))}function pt(){let N=G.stop,st=Z.legs[N];return st&&N>0&&G.s<=j.legEnd[N-1]?st.parts[0].mode:Ke(j,G.s)}let le=new W;function fe(N,st){let mt=pt();mt!==G.mode&&(G.fromMode=G.mode,G.mode=mt,G.swapped=!!G.fromMode,jt.show(mt,N),xe());let $t=Fe(j,G.s),Bt=r($t.x,$t.z);le.set($t.x,(mt==="cable"?Math.max($t.y,Bt+20):Bt+2.6)*e.scale.y,$t.z);let qt=10/Jd[mt],pe=Fe(j,Math.max(0,G.s-qt)),Ce=Fe(j,Math.min(j.total,G.s+qt)),Ze=Math.hypot(Ce.x-pe.x,Ce.z-pe.z),Me=Ze>1?Math.atan2(Ce.x-pe.x,-(Ce.z-pe.z)):null,Ne=Ze>1?Math.atan2((Ce.y-pe.y)*e.scale.y,Ze):0,rn=innerHeight/(2*Math.max(1,n.position.distanceTo(le))*Math.tan(43*Math.PI/360));jt.update(le,Me,Ne,!G.paused&&G.pause<=0,N,st,rn)}x((N,st)=>{if(!G||!j){jt.visible&&jt.hide();return}let mt=Math.min(st,64)/1e3;G.paused||U(mt),G&&fe(N,mt)}),s.addEventListener("gesturestart",F);function ce(N){let st=sn("button","route-card"+(N.featured?" featured":""));return st.type="button",st.append(sn("span","rc-by",N.by),sn("strong","",N.name),sn("span","rc-meta",`${N.duration} \xB7 \u6B65\u884C ${Ya(N.walkM)} \xB7 \u722C\u5347 ${N.climb} \u7C73`)),N.fit&&st.append(sn("span","rc-fit","\u9002\u5408\uFF1A"+N.fit)),st.append(sn("span","rc-path",N.stops.map(mt=>mt.n).filter((mt,$t,Bt)=>Bt.indexOf(mt)===$t).join(" \u2192 "))),st.onclick=()=>ae(N.id),st}function Ge(){v.replaceChildren(...t.map(ce))}function Re(N){let st=[],mt=[],$t=[],Bt=0;N.legs.forEach((hn,xn)=>{$t.push({s:Bt,i:xn}),hn.parts.forEach(An=>{if(An.mode==="bus")return;let Sn=vt(An);Sn.forEach((qn,Wn)=>{(Wn||!st.length)&&(st.length&&(Bt+=Math.hypot(qn.x-Sn[Math.max(0,Wn-1)].x,qn.z-Sn[Math.max(0,Wn-1)].z)),st.push(Bt),mt.push(a(qn.y-2.6)))})})}),$t.push({s:Bt,i:N.stops.length-1});let qt=300,pe=64,Ce=Math.min(...mt),Ze=Math.max(...mt),Me=Math.max(40,Ze-Ce),Ne=hn=>hn/Math.max(1,Bt)*qt,rn=hn=>pe-6-(hn-Ce)/Me*(pe-16),de=st.map((hn,xn)=>`${xn?"L":"M"}${Ne(hn).toFixed(1)} ${rn(mt[xn]).toFixed(1)}`).join(""),We=`<svg viewBox="0 0 ${qt} ${pe}" preserveAspectRatio="none" aria-hidden="true"><path class="pf-area" d="${de}L${qt} ${pe}L0 ${pe}Z"/><path class="pf-line" d="${de}"/>${$t.map(hn=>{let xn=st.findIndex(Sn=>Sn>=hn.s),An=rn(mt[Math.max(0,xn===-1?mt.length-1:xn)]);return`<circle cx="${Ne(hn.s).toFixed(1)}" cy="${An.toFixed(1)}" r="3"/>`}).join("")}</svg>`,qe=sn("div","route-profile");return qe.innerHTML=We,qe.append(sn("span","pf-hi",`${Math.round(Ze)} \u7C73`),sn("span","pf-lo",`${Math.round(Ce)} \u7C73`),sn("span","pf-cap","\u6CBF\u9014\u6D77\u62D4")),qe}function ne(N){let st=N.parts.map(qt=>qt.mode==="walk"?`\u6B65\u884C${N.minutesBy!=="\u4F30\u7B97"&&N.parts.length===1?"\u7EA6 "+N.minutes:"\u7EA6 "+qt.minutes} \u5206\u949F \xB7 ${Ya(qt.m)}${qt.up>=15?` \xB7 \u4E0A\u5761 ${qt.up} \u7C73`:qt.down>=15?` \xB7 \u4E0B\u5761 ${qt.down} \u7C73`:""}`:qt.mode==="bus"?`\u5750${qt.line}\u7EA6 ${qt.minutes} \u5206\u949F \xB7 ${Ya(qt.m)}`:`\u5750${qt.line}\u7EA6 ${qt.minutes} \u5206\u949F`),mt=N.parts.flatMap(qt=>qt.segments||[]).filter(qt=>qt.estimated).reduce((qt,pe)=>qt+pe.m,0),$t=N.parts.at(-1)?.segments?.at(-1),Bt=$t?.estimated?$t.m:0;return st.join("\uFF0C\u518D")+(mt>=1?` \xB7 \u542B\u7EA6 ${Ya(mt)}\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF08\u672A\u6838\u5B9E\u901A\u884C${Bt>=10?`\uFF0C\u672B\u6BB5\u7EA6 ${Ya(Bt)}`:""}\uFF09`:"")}function Be(N){let st=N.parts.find(mt=>mt.mode!=="walk")?.mode;return st==="bus"?lE:st?aE:oE}function pn(N){d.replaceChildren();let st=sn("div","route-top"),mt=sn("button","route-back","\u5168\u90E8\u8DEF\u7EBF");mt.type="button",mt.onclick=yn,st.append(mt,sn("span","rc-by",N.by));let $t=sn("div","route-stats"),Bt=N.walkMinutes>=60?`\u7EA6 ${(N.walkMinutes/60).toFixed(1)} \u5C0F\u65F6`:`\u7EA6 ${N.walkMinutes} \u5206\u949F`;for(let[We,qe]of[[N.duration,"\u5168\u7A0B"],[Ya(N.walkM),"\u6B65\u884C"],[Bt,"\u6B65\u884C\u7528\u65F6"],[`${N.climb} \u7C73`,"\u7D2F\u8BA1\u722C\u5347"]]){let hn=sn("span");hn.append(sn("b","",We),sn("small","",qe)),$t.append(hn)}let qt=sn("div","route-actions"),pe=sn("button","btn primary route-play");pe.type="button",pe.innerHTML=jd,pe.append("\u8DEF\u7EBF\u9884\u6F14"),pe.onclick=()=>G&&!G.paused?F():Ae();let Ce=sn("button","btn ghost");Ce.type="button",Ce.innerHTML=cE,Ce.append("\u770B\u5168\u7A0B"),Ce.onclick=je,qt.append(pe,Ce);let Ze=sn("ol","route-steps");N.stops.forEach((We,qe)=>{let hn=sn("li","rs-stop");hn.dataset.i=qe;let xn=sn("button");xn.type="button",xn.onclick=()=>et(qe),xn.append(sn("span","rs-num",String(qe+1)),sn("strong","",We.n)),We.note&&xn.append(sn("small","",We.note)),hn.append(xn),Ze.append(hn);let An=N.legs[qe];if(An){let Sn=sn("li","rs-leg"),qn=sn("span","rs-icon");qn.innerHTML=Be(An);let Wn=sn("span","rs-leg-text",ne(An));An.note&&Wn.append(sn("em","",An.note)),Sn.append(qn,Wn),Ze.append(Sn)}});let Me=sn("ul","route-tips");for(let We of N.tips)Me.append(sn("li","",We));let Ne=sn("details","more");Ne.append(sn("summary","","\u8D44\u6599\u4E0E\u4F9D\u636E")),Ne.append(sn("p","","\u7EBF\u8DEF\u6CBF\u5730\u56FE\u4E0A\u7684\u6B65\u9053\u3001\u53F0\u9636\u548C\u8857\u9053\u7ED8\u5236\uFF1B\u5730\u56FE\u7F3A\u5931\u5904\u3001\u70B9\u4F4D\u5230\u8DEF\u7F51\u3001\u7A7F\u8FC7\u5E7F\u573A\u548C\u5317\u95E8\u95E8\u697C\u7B49\u5F3A\u5236\u8FDE\u63A5\u6BB5\u6309\u76F4\u7EBF\u793A\u610F\uFF08\u865A\u7EBF\uFF09\uFF0C\u4E0D\u4EE3\u8868\u5B9E\u6D4B\u6216\u5DF2\u6838\u5B9E\u53EF\u901A\u884C\u9053\u8DEF\uFF0C\u8BF7\u4EE5\u73B0\u573A\u9053\u8DEF\u4E3A\u51C6\u3002\u6B65\u884C\u65F6\u95F4\u6309\u8DDD\u79BB\u548C\u5761\u5EA6\u4F30\u7B97\uFF08\u53F0\u9636\u7528\u65F6\u589E\u52A0\u4E09\u6210\uFF09\uFF0C\u6BCF\u4E2A\u4EBA\u5FEB\u6162\u4E0D\u540C\uFF1B\u6807\u201C\u4E1A\u4E3B\u63D0\u4F9B\u201D\u7684\u4E3A\u5C45\u4E4B\u6797\u4E1A\u4E3B\u7ED9\u51FA\u7684\u65F6\u95F4\u3002\u7F06\u8F66\u3001\u7D22\u9053\u548C\u666F\u4EA4\u8F66\u7684\u4E58\u5750\u65F6\u95F4\u6309\u7EBF\u8DEF\u957F\u5EA6\u4F30\u7B97\uFF0C\u4E0D\u542B\u6392\u961F\u3002\u5F00\u653E\u548C\u8FD0\u884C\u65F6\u95F4\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6\u3002"));let rn=sn("div","links");for(let We of N.sources)if(We.url){let qe=sn("a","",We.name);qe.href=We.url,qe.target="_blank",qe.rel="noopener",rn.append(qe)}else rn.append(sn("span","",We.name));Ne.append(rn);let de=sn("p","route-summary route-legend","\u6A59\u8272\u5B9E\u7EBF\uFF1A\u5730\u56FE\u6B65\u9053\uFF1B\u6A59\u8272\u865A\u7EBF\uFF1A\u76F4\u7EBF\u793A\u610F\u63A5\u9A73\uFF0C\u672A\u6838\u5B9E\u53EF\u901A\u884C\uFF1B\u84DD\uFF0F\u7D2B\u865A\u7EBF\uFF1A\u4E58\u8F66\u6BB5\uFF08\u5176\u4E2D\u76F4\u7EBF\u63A5\u9A73\u89C1\u884C\u7A0B\u63D0\u793A\uFF09\u3002");d.append(st,sn("h3","route-title",N.name),$t,qt,de,sn("p","route-summary",N.summary),Re(N),Ze,sn("h4","","\u51FA\u53D1\u524D\u770B\u770B"),Me,Ne),d.scrollTop=0}function ae(N){let st=t.find($t=>$t.id===N);if(!st)return;F(),G=null,Z=st,Ut=-1,f("routes"),v.hidden=!0,d.hidden=!1,pn(st),zt(st),kt(st),be="",xe();let mt=Ie(st);o(mt,1600),d.focus?.({preventScroll:!0})}function yn(){let N=Z,st=d.contains(document.activeElement);F(),h(),G=null,Z=null,Vt(),w.replaceChildren(),d.hidden=!0,v.hidden=!1,xe(),st&&N&&v.children[t.indexOf(N)]?.focus?.({preventScroll:!0})}function tt(N){let st=N.parts.find(mt=>mt.mode!=="walk");return`${st?f1[st.mode].name:"\u6B65\u884C"} ${N.minutes} \u5206\u949F`}function kt(N){w.replaceChildren(),N.stops.forEach((st,mt)=>{let $t=sn("li","rh-stop"+(mt===0?" start":mt===N.stops.length-1?" end":""));$t.dataset.i=mt;let Bt=sn("button");Bt.type="button",Bt.onclick=()=>et(mt),Bt.append(sn("span","rs-num",String(mt+1)),sn("span","rh-name",st.n)),$t.append(Bt),w.append($t);let qt=N.legs[mt];if(qt){let pe=sn("li","rh-leg");pe.dataset.i=mt;let Ce=sn("span","rs-icon");Ce.innerHTML=Be(qt),pe.append(Ce,sn("span","",tt(qt))),w.append(pe)}})}let be="",me=g.querySelector(".rh-tip"),ke=document.querySelector("#route-done");function ln(N){if(clearTimeout(ln.t),!!me){if(!N?.note){me.classList.remove("show");return}me.replaceChildren(sn("b","",N.n),N.note),me.classList.add("show"),ln.t=setTimeout(()=>me.classList.remove("show"),2600)}}function vn(){!ke||matchMedia("(prefers-reduced-motion:reduce)").matches||(ke.querySelector("span").textContent=`${Z.short} \xB7 ${Z.duration}`,ke.classList.remove("show"),ke.offsetWidth,ke.classList.add("show"),clearTimeout(vn.t),vn.t=setTimeout(()=>ke.classList.remove("show"),2200))}function Qe(N){b.style.transform=`scaleX(${Math.max(0,Math.min(1,N)).toFixed(4)})`}function xe(N){i.onPlaybackChange?.();let st=!!G&&!G.paused,mt=st?"\u6682\u505C\u9884\u6F14":G?"\u7EE7\u7EED\u9884\u6F14":"\u8DEF\u7EBF\u9884\u6F14",$t=d.querySelector(".route-play");if($t&&($t.innerHTML=st?d1:jd,$t.append(mt)),!Z){g.hidden=!0;return}let Bt=Z.stops.length,qt=G?G.stop:Ut,pe=!!G?.moving,Ce=Z.stops[Math.max(0,qt)],Ze=Z.stops[qt+1];g.querySelector("b").textContent=Z.short;let Me=(de,We,qe)=>{let hn=sn("span","rh-where",de),xn=We?qe?[sn("span","rh-note",We),hn]:[hn,sn("span","rh-note",We)]:[hn];G?.paused&&xn.unshift(sn("span","rh-note","\u5DF2\u6682\u505C \xB7\xA0")),g.querySelector("small").replaceChildren(...xn)};G?pe&&Ze?Me(`${Et[G.mode]??"\u6B63\u5728"}\u524D\u5F80 ${Ze.n}`):G.switching&&Ze?Me(`\xA0\xB7 \u524D\u5F80 ${Ze.n}`,Xe(G.fromMode,G.mode),!0):Me(qt===0?`\u4ECE ${Ce.n} \u51FA\u53D1`:`${qt+1}/${Bt} \u5230\u8FBE ${Ce.n}`,G.swapped?`\xA0\xB7 ${Xe(G.fromMode,G.mode)}`:""):Me(qt>=0?`${qt+1}/${Bt} \xB7 ${Ce.n}`:N?"\u9884\u6F14\u5B8C\u6BD5 \xB7 \u53EF\u518D\u770B\u4E00\u6B21":`${Bt} \u7AD9 \xB7 ${Z.duration} \xB7 \u70B9 \u25B6 \u5F00\u59CB\u9884\u6F14`);let Ne=g.querySelector(".rh-play");Ne.innerHTML=st?d1:jd,Ne.setAttribute("aria-label",mt),g.hidden=!1,g.classList.toggle("playing",st),g.classList.toggle("live",!!G);for(let de of w.children){let We=+de.dataset.i,qe=de.classList.contains("rh-stop");de.classList.toggle("done",!!N||We<qt),qe?(de.classList.toggle("current",We===qt),de.classList.toggle("next",!!G&&We===qt+1)):de.classList.toggle("moving",pe&&We===qt)}Qe(G?G.s/j.total:N?1:qt>=0&&j?j.stopAt[qt]/j.total:0);let rn=`${Z.id}:${qt}:${!!G}`;if(rn!==be&&g.offsetParent){be=rn;let de=w.querySelector(`.rh-stop[data-i="${Math.max(0,qt)}"]`);if(de){let We=parseFloat(globalThis.getComputedStyle?.(w).paddingLeft??12);w.scrollTo?.({left:Math.max(0,de.offsetLeft-We),behavior:globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}}}return g.querySelector(".rh-play").onclick=()=>G&&!G.paused?F():Ae(),g.querySelector(".rh-list").onclick=()=>{F(),f("routes")},g.querySelector(".rh-close").onclick=yn,addEventListener("keydown",N=>{N.key==="Escape"&&G&&F()}),Ge(),{open:ae,close:yn,stopPreview:F,startPreview:Ae,updateLabels:Ee,get labelObjects(){return L.map(N=>N.label)},get active(){return Z},get previewing(){return!!G&&!G.paused},get canResume(){return!!G?.paused}}}var hE={\u53F2\u6599:"history",\u4FE1\u4EF0:"belief",\u4F20\u8BF4:"legend",\u5EFA\u7B51:"building",\u5730\u8C8C:"building",\u63D0\u793A:"tip"};function Qn(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Kd(i){return Qn("span","kind k-"+(hE[i]||"tip"),i)}var uE=i=>/^1\d{10}$/.test(i)?`${i.slice(0,3)} ${i.slice(3,7)} ${i.slice(7)}`:i;function m1(i){let t=Qn("p","guide-src");return t.append(Qn("span","","\u6765\u6E90\uFF1A")),i.forEach((e,n)=>{let s=Qn("a","",e.name);s.href=e.url,s.target="_blank",s.rel="noopener",t.append(s),n<i.length-1&&t.append("\uFF1B")}),t}function g1(i){let t=Qn("dl","guide-rows");for(let[e,n]of i)t.append(Qn("dt","",e),Qn("dd","",n));return t}function x1(i,t){let e=i.guide;if(!e){t.replaceChildren(Qn("p","empty","\u6E38\u89C8\u987B\u77E5\u6682\u65F6\u6CA1\u6709\u52A0\u8F7D\uFF0C\u5237\u65B0\u9875\u9762\u518D\u8BD5\u3002"));return}t.replaceChildren(Qn("p","guide-intro",`\u51FA\u53D1\u524D\u770B\u770B \xB7 \u5B98\u65B9\u8D44\u6599 ${e.verified} \u6838\u9A8C`));for(let r of e.sections){let a=Qn("details","guide-sec"),o=Qn("summary"),c=Qn("div","guide-body");a.dataset.id=r.id,o.append(Qn("b","",r.title),Qn("small","",r.teaser)),a.append(o,c);for(let[h,f]of r.paras||[]){let p=Qn("p","story");p.append(Kd(h),f),c.append(p)}if(r.rows?.length&&c.append(g1(r.rows)),r.transitHours&&i.transit&&c.append(Qn("h4","","\u8FD0\u8425\u65F6\u95F4"),g1([...i.transit.routes.map(h=>[h.name,h.hours]),...i.transit.cableways.map(h=>[h.name,h.hours+(h.phone?` \xB7 \u54A8\u8BE2 ${h.phone}`:"")])])),r.items?.length){let h=Qn("ul","guide-list");for(let f of r.items)h.append(Qn("li","",f));c.append(h)}if(r.phones?.length){let h=Qn("ul","guide-phones");for(let[f,p,x]of r.phones){let m=Qn("li"),_=Qn("span","nums");for(let v of p){let d=Qn("a","",uE(v));d.href="tel:"+v.replace(/\D/g,""),_.append(d)}m.append(Qn("span","who",f),_),x&&m.append(Qn("small","",x)),h.append(m)}c.append(h)}r.note&&c.append(Qn("p","guide-note",r.note)),r.sources?.length&&c.append(m1(r.sources)),t.append(a)}let n=Qn("div","guide-data");n.append(m1([{name:"\xA9 OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},{name:"Overture Maps Foundation",url:"https://docs.overturemaps.org/attribution/"}]));let s=Qn("button","","\u5730\u56FE\u6570\u636E\u6765\u6E90\u4E0E\u7CBE\u5EA6\u8BF4\u660E");s.id="guide-data",s.type="button",n.append(s),t.append(n)}function y1(i,t){if(i?.model?.kind!=="entrance-checkpoint")return null;let[e,n]=i.model.front,s=Math.hypot(e,n),r=e/s,a=n/s,o=[i.x,i.z],c=t(...o)+.55,h=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_)),f=(_,v)=>{let d=_-o[0],g=v-o[1];return[d*a-g*r,d*r+g*a]};return{origin:o,floor:c,fx:r,fz:a,local:f,world:(_,v)=>[o[0]+_*a+v*r,o[1]-_*r+v*a],outer:{x:18,z:14},height:(_,v,d)=>{if(Math.abs(_-o[0])>32||Math.abs(v-o[1])>32)return d;let[g,w]=f(_,v),b=(1-h((Math.abs(g)-10.3)/7.7))*(1-h((Math.abs(w)-6.2)/7.8));if(!b)return d;let P=c-.14-Math.min(.9,Math.max(0,w-2.7)*.45);return d+(P-d)*b},rotation:Math.atan2(r,a),viewAzimuth:Math.atan2(-r,a)*180/Math.PI}}function _1(i,t,e,n,s){let r=[],a=[],o=[],c=i.outer.x*2,h=i.outer.z*2;for(let x=0;x<=h;x++)for(let m=0;m<=c;m++){let[_,v]=i.world(m-i.outer.x,x-i.outer.z);r.push(_,i.height(_,v,t(_,v)),v),a.push((_+e/2)/e,1-(v+n/2)/n)}for(let x=0;x<h;x++)for(let m=0;m<c;m++){let _=x*(c+1)+m,v=_+1,d=_+c+1,g=d+1;o.push(_,d,v,v,d,g)}let f=new In;f.setAttribute("position",new nn(r,3)),f.setAttribute("uv",new nn(a,2)),f.setIndex(o),f.computeVertexNormals();let p=new Je(f,s);return p.receiveShadow=!0,p}function fE(){let i=document.createElement("canvas");i.width=1024,i.height=512;let t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle",t.fillStyle="#ff322b",t.font='700 76px "PingFang SC",sans-serif',t.shadowColor="#ef1d16",t.shadowBlur=3,t.fillText("\u4E5D\u534E\u5C71\u98CE\u666F\u533A\u6B22\u8FCE\u60A8",512,48),t.shadowBlur=0,t.fillStyle="#d9cd8f",t.font='700 174px "Kaiti SC","STKaiti","Songti SC",serif',["\u4E5D","\u83EF","\u5C71"].forEach((n,s)=>t.fillText(n,s*224+112,208));let e=new os(i);return e.colorSpace=Vn,e.anisotropy=4,new ds({map:e,transparent:!0,alphaTest:.16,side:_n,toneMapped:!1})}function v1(i,t,{signs:e=!0}={}){let n=new Ln;n.position.set(i.origin[0],i.floor,i.origin[1]),n.rotation.y=i.rotation,n.userData.landmark="\u666F\u533A\u68C0\u7968\u53E3";let s=new wi(1,1,1),r=t("#40332d"),a=t("#373c3a"),o=t("#b9b2a4"),c=t("#9caeae"),h=t("#192626"),f=t("#e5dfcb"),p=t("#658b90"),x=t("#205b9c"),m=(_,v,d,g,w,b,P)=>{let R=new Je(s,P);return R.position.set(_,v+w/2,d),R.scale.set(g,w,b),R.castShadow=R.receiveShadow=!0,n.add(R),R};m(0,-.3,-.65,19.2,.3,7.5,o);for(let _=0;_<5;_++)m(0,-1.3,3.3+_*.4,19.2,1.3-(_+1)*.18,.4,o);m(0,-1.16,5.65,19.2,.15,1.1,o);for(let _ of[-9.1,-4.2,4.2,9.1]){let v=Math.abs(_)<5?5.4:4.65;m(_,0,2.7,.7,.8,.7,o),m(_,.8,2.7,.46,v-.8,.46,r),m(_,0,-3.7,.38,3.9,.38,r)}m(0,3.85,-.5,18.8,.2,6.6,a);for(let[_,v,d]of[[0,9.6,5.4],[-6.9,5.7,4.65],[6.9,5.7,4.65]])m(_,d-.35,2.7,v-.6,.35,.5,r),m(_,d,2.8,v,.28,1.65,a);m(0,3.65,2.7,18.4,.23,.32,r),m(0,4.32,3.025,7.95,.93,.18,r),m(0,4.39,3.125,7.72,.78,.035,h);for(let _ of[-2.85,0,2.85])m(_,5.68,2.7,.065,1.08,.065,h);for(let _ of[-3.1,-1.1,.9,2.9])m(_,0,.35,.38,.98,1.55,c),m(_,.98,.35,.4,.1,1.6,h);for(let _ of[-8.5,-5.6]){for(let v of[-3.1,-.6,1.9])m(_,0,v,.065,1.05,.065,h);m(_,1,-.6,.07,.085,5.2,h)}if(m(6.6,0,-.5,3.7,2.65,4.7,f),m(6.6,1.02,1.867,3.38,1.34,.04,p),m(4.73,1.02,-.5,.04,1.34,4.34,p),m(6.6,1,1.904,.09,1.4,.07,r),m(6.6,2.65,-.5,4,.19,4.95,a),m(5.55,0,2.35,.82,1.68,.6,x),m(5.55,1,2.66,.65,.48,.035,f),m(5.55,1.08,2.688,.44,.27,.018,h),e){let _=fE(),v=(d,g,w,b,P,R,A,O,Z)=>{let C=new rs(b,P),L=C.attributes.uv;for(let G=0;G<L.count;G++)L.setXY(G,(R+L.getX(G)*O)/1024,1-(A+(1-L.getY(G))*Z)/512);let j=new Je(C,_);j.position.set(d,g,w),n.add(j)};v(0,4.8,3.152,7.35,.69,0,0,1024,96),[-2.85,0,2.85].forEach((d,g)=>v(d,6.55,2.74,1.85,1.85,g*224,112,224,208))}return n.userData.checkpoint={width:19.2,depth:10.65,height:7.5,steps:5,validators:4,approximateDimensions:!0},n}function b1(i,t,e){let{width:n,depth:s,front:r}=i,[a,o]=r,c=(Ut,K)=>[i.x+o*Ut+a*K,i.z-a*Ut+o*K],h=-1/0;for(let Ut=-n/2;Ut<=n/2;Ut+=.5)for(let K=-s/2;K<=s/2;K+=.5)h=Math.max(h,t(...c(Ut,K)));h+=.12;let f=new Ln;f.position.set(i.x,h,i.z),f.rotation.y=Math.atan2(a,o),f.userData.modelId=i.id,f.userData.halfCourt={width:n,depth:s,baskets:1,approximateDimensions:!0};let p=[[-n/2,-s/2],[n/2,-s/2],[n/2,s/2],[-n/2,s/2]],x=[];for(let Ut=0;Ut<4;Ut++){let K=p[Ut],ht=p[(Ut+1)%4],vt=Math.ceil(Math.hypot(ht[0]-K[0],ht[1]-K[1]));for(let Zt=0;Zt<vt;Zt++){let zt=K.map((_e,Nt)=>_e+(ht[Nt]-_e)*Zt/vt),Vt=K.map((_e,Nt)=>_e+(ht[Nt]-_e)*(Zt+1)/vt),Ft=t(...c(...zt))-h-.08,Jt=t(...c(...Vt))-h-.08;x.push(zt[0],0,zt[1],Vt[0],0,Vt[1],zt[0],Ft,zt[1],Vt[0],0,Vt[1],Vt[0],Jt,Vt[1],zt[0],Ft,zt[1])}}let m=new In;m.setAttribute("position",new nn(x,3)),m.computeVertexNormals();let _=new Je(m,e("#96968a",{side:_n}));_.castShadow=_.receiveShadow=!0,f.add(_);let v=document.createElement("canvas");v.width=v.height=512;let d=v.getContext("2d"),g=512/n;d.scale(g,512/s),d.translate(n/2,s/2),d.fillStyle="#78947a",d.fillRect(-n/2,-s/2,n,s),d.fillStyle="#537f91",d.fillRect(-5.75,-5,11.5,10),d.fillStyle="#b8785d",d.fillRect(-1.8,-5,3.6,4),d.strokeStyle="#f5f0df",d.lineWidth=.075,d.strokeRect(-5.75,-5,11.5,10),d.strokeRect(-1.8,-5,3.6,4),d.beginPath(),d.arc(0,-1,1.5,0,Math.PI),d.stroke(),d.save(),d.setLineDash([.2,.2]),d.beginPath(),d.arc(0,-1,1.5,Math.PI,2*Math.PI),d.stroke(),d.restore(),d.beginPath(),d.moveTo(-4.5,-5),d.lineTo(-4.5,-3.95),d.arc(0,-3.95,4.5,Math.PI,0,!0),d.lineTo(4.5,-5),d.stroke(),d.beginPath(),d.arc(0,5,1.2,Math.PI,2*Math.PI),d.stroke();let w=new os(v);w.colorSpace=Vn,w.anisotropy=4;let b=new Je(new rs(n,s).rotateX(-Math.PI/2),e("#ffffff",{map:w}));b.position.y=.01,b.receiveShadow=!0,f.add(b);let P=new Ln;P.name="single-basket",f.add(P);let R=new wi(1,1,1),A=e("#42695c"),O=e("#e5e5db"),Z=e("#58605a"),C=(Ut,K,ht,vt,Zt,zt,Vt)=>{let Ft=new Je(R,Vt);return Ft.position.set(Ut,K+Zt/2,ht),Ft.scale.set(vt,Zt,zt),Ft.castShadow=Ft.receiveShadow=!0,P.add(Ft),Ft};C(0,0,-5.2,.65,.15,.55,Z),C(0,.15,-5.2,.2,3.45,.2,A),C(0,3.42,-4.75,.16,.16,1.05,A),C(0,2.82,-4.3,1.84,1.09,.1,Z),C(0,2.86,-4.24,1.76,1.01,.025,O);for(let Ut of[-.3,.3])C(Ut,3.05,-4.22,.035,.45,.015,Z);for(let Ut of[3.05,3.465])C(0,Ut,-4.22,.635,.035,.015,Z);let L=new Je(new ka(.225,.035,6,20),e("#ce603b"));L.rotation.x=Math.PI/2,L.position.set(0,3.05,-3.98),L.castShadow=!0,P.add(L);let j=[];for(let Ut=0;Ut<10;Ut++){let K=Ut*Math.PI/5,ht=(Ut+1)*Math.PI/5;j.push(.225*Math.cos(K),3.04,-3.98+.225*Math.sin(K),.14*Math.cos(ht),2.63,-3.98+.14*Math.sin(ht)),j.push(.14*Math.cos(K),2.63,-3.98+.14*Math.sin(K),.14*Math.cos(ht),2.63,-3.98+.14*Math.sin(ht))}let G=new In;return G.setAttribute("position",new nn(j,3)),P.add(new Fo(G,new ao({color:"#e8e1cb"}))),f}function M1(i,{cellSize:t=400,enterDistance:e=2100,exitDistance:n=2500}={}){let s=i.geometry,r=s.attributes.position,a=s.index;if(Array.isArray(i.material)||s.groups.length||!r)return null;let o=a?a.count:r.count,c=new Map,h=new W;for(let _=0;_<o;_+=3){let v=a?a.getX(_):_,d=a?a.getX(_+1):_+1,g=a?a.getX(_+2):_+2,w=(r.getX(v)+r.getX(d)+r.getX(g))/3,b=(r.getZ(v)+r.getZ(d)+r.getZ(g))/3,P=Math.floor(w/t)+","+Math.floor(b/t),R=c.get(P);R||(R={indices:[],box:new ss},c.set(P,R)),R.indices.push(v,d,g);for(let A of[v,d,g])R.box.expandByPoint(h.fromBufferAttribute(r,A))}let f=[];for(let{indices:_,box:v}of c.values()){let d=new In;for(let[P,R]of Object.entries(s.attributes))d.setAttribute(P,R);d.setIndex(_);let g=v.getCenter(new W),w=0;for(let P of _)w=Math.max(w,h.fromBufferAttribute(r,P).distanceToSquared(g));d.boundingBox=v,d.boundingSphere=new vs(g,Math.sqrt(w));let b=new Je(d,i.material);b.castShadow=i.castShadow,b.receiveShadow=i.receiveShadow,b.renderOrder=i.renderOrder,b.layers.mask=i.layers.mask,b.matrixAutoUpdate=!1,b.visible=!1,b.raycast=()=>{},i.add(b),f.push(b)}let p={...s.drawRange},x=i.raycast;i.raycast=function(_,v){if(!this.visible)return;let{start:d,count:g}=s.drawRange;s.setDrawRange(p.start,p.count);try{x.call(this,_,v)}finally{s.setDrawRange(d,g)}};let m=!1;return{mesh:i,chunks:f,get near(){return m},update(_){let v=m?_<n:_<e;if(v===m)return!1;m=v,s.setDrawRange(p.start,m?0:p.count);for(let d of f)d.visible=m;return!0}}}function dE(i){let t=i.filter(s=>Number.isFinite(s)&&s>0).sort((s,r)=>s-r);if(!t.length)return{mean:0,p90:0,slow:!1,fast:!1};let e=t.reduce((s,r)=>s+r,0)/t.length,n=t[Math.min(t.length-1,Math.floor(t.length*.9))];return{mean:e,p90:n,slow:e>34||n>50,fast:e<19.5&&n<24}}var hu=class{constructor(t){this.setCeiling(t,!0)}setCeiling(t,e=!1){this.ceiling=t,this.floor=Math.min(1,t),this.limit=e?t:Math.max(this.floor,Math.min(this.limit,t)),e&&(this.holdUntil=0,this.recoverAfter=0)}pixelRatio(t=!1){return t?this.ceiling:this.limit}observe(t,e){let n=dE(t);if(!n.mean||e<this.holdUntil)return{...n,action:"hold"};let s="hold";return n.slow?(this.recoverAfter=e+15e3,this.limit>this.floor+.01?(this.limit=Math.max(this.floor,Math.round((this.limit-.25)*100)/100),this.holdUntil=e+2500,s="resolution-down"):s="tier-down"):n.fast&&e>=this.recoverAfter&&this.limit<this.ceiling-.01&&(this.limit=Math.min(this.ceiling,Math.round((this.limit+.25)*100)/100),this.holdUntil=e+4e3,this.recoverAfter=e+15e3,s="resolution-up"),{...n,action:s}}};var S1="button,a,input,select,textarea,label,summary";function E1({compact:i,closePanel:t=null}){let e=R=>document.querySelector(R),n=e("#panel"),s=e("#card"),r=e("#settings"),a=r?.querySelector(".settings-wrap"),o=0,c=()=>{dispatchEvent(new Event("sheetchange")),clearTimeout(o),o=setTimeout(()=>dispatchEvent(new Event("sheetchange")),500)},h=[{el:n,watch:n,grow:!0,open:()=>!n.classList.contains("closed"),close:()=>t?t():e("#panel-close")?.click(),grab:(R,A)=>R.closest(".sheet-grip")?"grip":R.closest(S1)?null:A<24?"grip":R.closest(".panel-head")?"head":null},{el:s,watch:s,grow:!0,open:()=>s.classList.contains("show"),close:()=>s.querySelector(":scope > .close")?.click(),grab:(R,A)=>R.closest("button,input,select,textarea,label,summary")?null:A<24?"grip":R.closest(".card-head")?R.closest("a")?null:"head":R.closest(".card-hero")?"hero":null},{el:a,watch:r,grow:!1,open:()=>!r.classList.contains("collapsed"),close:()=>e("#settings-toggle")?.click(),grab:(R,A)=>R.closest(S1)?null:A<24||R.closest(".settings-head")?"head":null}].filter(R=>R.el&&R.watch),f=R=>R.open()&&i()&&R.el.offsetWidth>innerWidth*.6,p=null,x=0,m=R=>{R.style.transition="",R.style.transform=""},_=R=>{try{p.s.el.setPointerCapture(R.pointerId)}catch{}},v=()=>{let R=p.trail[0],A=p.trail[p.trail.length-1];return A[0]>R[0]?(A[1]-R[1])/(A[0]-R[0]):0},d=R=>{let A=R.timeStamp;for(p.trail.push([A,R.clientY]);p.trail.length>2&&A-p.trail[0][0]>100;)p.trail.shift()};function g(R,A){if(A.isPrimary&&A.button===0&&(x=0),p||!A.isPrimary||A.button!==0||!(A.target instanceof Element)||!f(R))return;let O=R.grab(A.target,A.clientY-R.el.getBoundingClientRect().top);O&&(p={s:R,kind:O,id:A.pointerId,x0:A.clientX,y0:A.clientY,drag:!1,trail:[[A.timeStamp,A.clientY]],expanded:R.el.classList.contains("expanded")},O!=="hero"&&_(A))}function w(R){if(!p||R.pointerId!==p.id)return;let A=R.clientX-p.x0,O=R.clientY-p.y0;if(!p.drag){if(Math.hypot(A,O)<8)return;if((p.kind==="hero"||p.kind==="head"&&p.s.el.id==="card")&&Math.abs(O)<=Math.abs(A)){p=null;return}p.drag=!0,_(R),p.s.el.style.transition="none"}d(R);let Z=p.s.grow&&!p.expanded,C=O>=0?O:Z?O>-40?O:Math.max(-64,-40+(O+40)*.2):Math.max(-40,O*.35);p.s.el.style.transform=`translateY(${C}px)`}function b(R){if(!p||R.pointerId!==p.id)return;let{s:A,kind:O,drag:Z,expanded:C}=p;if(!Z){p=null,O==="grip"&&A.grow&&(x=performance.now()+350,A.el.classList.toggle("expanded"),c());return}d(R);let L=R.clientY-p.y0,j=v(),G=A.el.offsetHeight;p=null,m(A.el),L>0&&(L>90||j>.6)?C&&A.grow&&L<=G*.45?(A.el.classList.remove("expanded"),c()):A.close():L<0&&A.grow&&!C&&(L<-50||j<-.5)&&(A.el.classList.add("expanded"),c()),x=performance.now()+350}function P(R){!p||R.pointerId!==p.id||(p.drag&&m(p.s.el),p=null)}for(let R of h){R.el.addEventListener("pointerdown",Z=>g(R,Z)),R.el.addEventListener("pointermove",w),R.el.addEventListener("pointerup",b),R.el.addEventListener("pointercancel",P),R.el.addEventListener("click",Z=>{Z.detail===0&&!Z.pointerType||performance.now()<x&&(x=0,Z.preventDefault(),Z.stopPropagation())},!0),R.el.addEventListener("dragstart",Z=>{p?.s===R&&Z.preventDefault()}),R.grow||R.el.addEventListener("touchmove",Z=>{p?.s===R&&p.kind!=="hero"&&Z.preventDefault()},{passive:!1});let A=R.open(),O=0;new MutationObserver(()=>{let Z=R.open();Z!==A&&(A=Z,clearTimeout(O),Z?O&&(O=0,R.el.classList.remove("expanded"),c()):(p?.s===R&&(m(R.el),p=null),R.el.classList.contains("expanded")&&(O=setTimeout(()=>{O=0,R.open()||(R.el.classList.remove("expanded"),c())},480))))}).observe(R.watch,{attributes:!0,attributeFilter:["class"]})}}var At=i=>document.querySelector(i),Li=i=>[...document.querySelectorAll(i)],vr={get(i){try{return localStorage.getItem("jiuhua."+i)}catch{return null}},set(i,t){try{localStorage.setItem("jiuhua."+i,t)}catch{}}},ci=(i,t,e)=>Math.min(e,Math.max(t,i)),Oi=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};function re(i,t,e){let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function $o(i){clearTimeout(i._t),i.hidden=!1,i.offsetWidth,i.classList.add("show")}function fo(i,t=440){i.classList.remove("show"),clearTimeout(i._t),i._t=setTimeout(()=>{i.classList.contains("show")||(i.hidden=!0)},t)}function uo(i){let t=At("#toast");t.textContent=i,$o(t),clearTimeout(uo.t),uo.t=setTimeout(()=>fo(t,400),3200)}function Qd(i){let t=re("div","photo-credit"),e=[i.author&&`\u6444\u5F71\uFF1A${i.author}`,i.takenAt?`\u62CD\u6444\u4E8E ${i.takenAt}`:i.publishedAt?`\u6765\u6E90\u9875\u9762 ${i.publishedAt} \xB7 \u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E`:i.sourceUrl&&"\u62CD\u6444\u65E5\u671F\u672A\u6CE8\u660E"].filter(Boolean).join(" \xB7 ");e&&t.append(re("span","",e+" \xB7 "));for(let[n,s]of[[i.sourceName||"\u56FE\u7247\u51FA\u5904",i.sourceUrl],[i.license,i.licenseUrl]]){if(!n||!s)continue;let r=re("a","",n);r.href=s,r.target="_blank",r.rel="noopener noreferrer",t.lastChild?.tagName==="A"&&t.append(" \xB7 "),t.append(r)}return t}function w1({reducedMotion:i,onToggle:t,focusLost:e,restoreFocus:n,fallbackFocus:s}){function r(c,h,f="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",p=[],x=document.activeElement){let m=At("#viewer"),_=m.querySelector(".viewer-strip"),v=m.querySelector(".viewer-count"),d=m.querySelector(".viewer-prev"),g=m.querySelector(".viewer-next"),w=!m.classList.contains("show");w&&(m._opener=x),m.setAttribute("aria-label",f+"\u7167\u7247");let b=m.querySelector(".viewer-caption");b||(b=re("div","viewer-caption"),b.onclick=L=>L.stopPropagation(),m.append(b));let P=c.map((L,j)=>{let G=re("img");return G.alt=p[j]?.alt||f+" \xB7 "+(j+1),G.decoding="async",G}),R=L=>{let j=P[L];j&&!j.hasAttribute("src")&&(j.src=c[L])};_.replaceChildren(...P.map(L=>{let j=re("div","slide");return j.append(L),j}));let A=()=>ci(Math.round(_.scrollLeft/Math.max(1,_.clientWidth)),0,c.length-1),O=()=>{let L=A();R(L),v.textContent=`${L+1} / ${c.length}`,b.replaceChildren();let j=p[L];b.hidden=!j,j&&(b.append(re("span","",j.alt)),j.sourceUrl&&b.append(Qd(j)));let G=document.activeElement;d.hidden=g.hidden=c.length<2,d.disabled=L===0,g.disabled=L===c.length-1,(G===d&&d.disabled||G===g&&g.disabled)&&(g.disabled&&d.disabled?m.querySelector(".viewer-close"):G===d?g:d).focus({preventScroll:!0})};_.onscroll=O;let Z=L=>{let j=ci(A()+L,0,c.length-1);R(j),_.scrollTo({left:j*_.clientWidth,behavior:i?"auto":"smooth"})};m._go=Z,d.onclick=L=>{L.stopPropagation(),Z(-1)},g.onclick=L=>{L.stopPropagation(),Z(1)},m.onclick=o,$o(m),_.scrollLeft=h*_.clientWidth,O(),t(),m.querySelector(".viewer-close").focus({preventScroll:!0});let C=w&&x?.getBoundingClientRect?.();if(C?.width&&!i&&_.animate){let L=innerWidth,j=innerHeight,G=Math.max(C.width/L,C.height/j);_.animate([{transform:`translate(${C.left+C.width/2-L/2}px,${C.top+C.height/2-j/2}px) scale(${G})`,opacity:.4},{transform:"none",opacity:1}],{duration:360,easing:"cubic-bezier(.3,1.2,.5,1)"})}a(m,_)}function a(c,h){if(c._swipe)return;c._swipe=!0;let f=null,p=0;c.addEventListener("pointerdown",m=>{f=m.isPrimary&&!m.target.closest("button,a,.viewer-caption")?{id:m.pointerId,x:m.clientX,y:m.clientY,on:!1}:null}),c.addEventListener("pointermove",m=>{if(!f||m.pointerId!==f.id)return;let _=m.clientX-f.x,v=m.clientY-f.y;if(!f.on){if(Math.abs(_)>10&&Math.abs(_)>Math.abs(v)){f=null;return}if(v<12)return;f.on=!0;try{c.setPointerCapture(m.pointerId)}catch{}}let d=Math.max(0,v);h.style.transform=`translateY(${d}px) scale(${1-Math.min(d,400)/1600})`,c.style.backgroundColor=`rgba(12,16,14,${(.985-Math.min(d,400)/600).toFixed(3)})`});let x=m=>{if(!f||m.pointerId!==f.id)return;let _=f;f=null,_.on&&(p=performance.now()+350,h.style.transform="",c.style.backgroundColor="",m.type==="pointerup"&&m.clientY-_.y>110&&o())};c.addEventListener("pointerup",x),c.addEventListener("pointercancel",x),c.addEventListener("click",m=>{performance.now()<p&&(p=0,m.stopPropagation())},!0)}function o(){let c=At("#viewer"),h=c._opener,f=c.contains(document.activeElement);c._opener=null,fo(c,260),t(),(f||e())&&n(h,s())}return{open:r,close:o}}function T1({W:i,D:t,stats:e,transit:n,places:s}){let r=s.filter(o=>o.searchable&&["service","transport"].includes(o.category)).length,a=s.filter(o=>["sight","nature","village"].includes(o.category)).length;return`<p>\u672C\u6B21\u66F4\u65B0\uFF1A2026 \u5E74 9 \u6708 28 \u65E5\u3002\u8986\u76D6\u7EA6 ${(i/1e3).toFixed(2)} \xD7 ${(t/1e3).toFixed(2)} \u516C\u91CC\uFF0C\u91CD\u70B9\u4E3A\u4E5D\u534E\u8857\u3001\u767E\u5C81\u5BAB\u3001\u95F5\u56ED\u3001\u5929\u53F0\u4E0E\u82B1\u53F0\u3002\u5B83\u662F\u4F9D\u636E\u516C\u5F00\u8D44\u6599\u91CD\u5EFA\u7684\u53EF\u4EA4\u4E92\u6A21\u578B\uFF0C\u4E0D\u662F\u503E\u659C\u6444\u5F71\u6216\u5B9E\u6D4B\u6210\u679C\u3002</p>
<table><tr><th>\u5185\u5BB9</th><th>\u4F9D\u636E\u4E0E\u7CBE\u5EA6</th></tr>
<tr><td>\u5C45\u4E4B\u6797\u6C11\u5BBF</td><td>\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u4E0E\u822A\u62CD\u56FE\u624B\u5DE5\u5EFA\u6A21\uFF1B\u73B0\u6709\u536B\u661F\u5F71\u50CF\u65E9\u4E8E\u65B0\u5EFA\uFF0C\u843D\u4F4D\u6309\u95E8\u724C\u987A\u5E8F\u4F30\u8BA1\uFF0C\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002</td></tr>
<tr><td>${e.buildings} \u4E2A\u5EFA\u7B51\u8F6E\u5ED3</td><td>${e.osmBuildings} \u4E2A OpenStreetMap \u8F6E\u5ED3 + ${e.supplementaryBuildings} \u4E2A Overture \u5F71\u50CF\u8BC6\u522B\u8865\u5145\u8F6E\u5ED3\u3002\u697C\u5C42\u3001\u5899\u8272\u3001\u74E6\u8272\u3001\u9A6C\u5934\u5899\u3001\u62AB\u6A90\u3001\u5E97\u9762\u6309\u7247\u533A\u89C4\u5F8B\u5206\u914D\uFF08${e.levelsRankedByGlobfp||0} \u680B\u7684\u697C\u5C42\u9AD8\u4F4E\u987A\u5E8F\u53C2\u8003 3D-GloBFP \u4F30\u7B97\u9AD8\u5EA6\uFF09\uFF0C\u89C4\u5F8B\u6765\u81EA\u89C4\u5212\u6587\u4EF6\u4E0E\u516C\u5F00\u7167\u7247\uFF0C\u9010\u680B\u672A\u5B9E\u6D4B\u3002\u70B9\u5EFA\u7B51\u53EF\u770B\u4F9D\u636E\u3002</td></tr>
<tr><td>\u5730\u70B9\u6807\u6CE8</td><td>\u5BFA\u5E99 ${e.temples} \xB7 \u666F\u70B9\u5C71\u6C34\u4E0E\u6751\u843D ${a} \xB7 \u516C\u5171\u8BBE\u65BD ${r}\uFF08\u8F66\u7AD9\u3001\u7D22\u9053\u3001\u505C\u8F66\u573A\u3001\u516C\u5395\u3001\u6E38\u5BA2\u4E2D\u5FC3\u3001\u6D3E\u51FA\u6240\u3001\u533B\u9662\u7B49\uFF09\uFF1B\u53E6\u6709 ${e.halls} \u5904\u6BBF\u5802\u5C0F\u6807\u6CE8\u3002\u591A\u4E2A\u5E73\u53F0\u7684\u540C\u4E00\u5730\u70B9\u5DF2\u5408\u5E76\u3002\u9664\u5C45\u4E4B\u6797\u5916\uFF0C\u5176\u4ED6\u5546\u5BB6\u70B9\u4F4D\u5DF2\u4ECE\u5730\u56FE\u6570\u636E\u4E0E\u641C\u7D22\u4E2D\u79FB\u9664\u3002</td></tr>
<tr><td>\u771F\u5B9E\u5730\u5F62</td><td>Copernicus GLO-30\uFF082011\u20132015 \u96F7\u8FBE\u6D4B\u91CF\uFF09\uFF0C257\xD7257 \u7F51\u683C\u7EA6 21 m \u95F4\u8DDD\uFF1B\u4E0E SRTM \u76F8\u6BD4\u5CF0\u9876\u548C\u7D22\u9053\u9AD8\u5DEE\u66F4\u63A5\u8FD1\u5B98\u65B9\u6570\u636E\u3002\u5C40\u90E8\u4E0E\u5176\u4ED6\u9AD8\u7A0B\u6E90\u76F8\u5DEE 30 m \u4EE5\u4E0A\u7684\u683C\u70B9\u53D6\u56DB\u6E90\u4E2D\u4F4D\u6570\u3002\u4ECD\u662F\u8868\u9762\u6A21\u578B\uFF08\u542B\u6811\u51A0\uFF09\u3002</td></tr>
<tr><td>\u4E3B\u8981\u5BFA\u9662</td><td>\u5316\u57CE\u5BFA\u3001\u7947\u56ED\u5BFA\u3001\u8089\u8EAB\u5B9D\u6BBF\u3001\u767E\u5C81\u5BAB\u3001\u65C3\u6A80\u7985\u6797\u7B49\u7684\u5899\u8272\u3001\u74E6\u8272\u3001\u5C4B\u9876\u5F62\u5F0F\u4F9D\u636E\u5B98\u65B9\u89C4\u5212\u3001\u516C\u5F00\u7167\u7247\u4E0E\u536B\u661F\u5F71\u50CF\uFF1B\u6BBF\u4F53\u6BD4\u4F8B\u3001\u7EC6\u90E8\u4ECD\u5C5E\u590D\u539F\u3002</td></tr></table>
<h3>\u666F\u533A\u4EA4\u901A\uFF08\u5B98\u7F51 ${n?.retrieved||""}\uFF09</h3>${(n?.routes||[]).map(o=>`<p><b>${o.name}</b>\u3000${o.hours}<br><small>${o.stops.join(" \u2192 ")}${o.note?"\u3002"+o.note:""}</small></p>`).join("")}<p>${(n?.cableways||[]).map(o=>`${o.name} ${o.hours}`).join("\u3000\xB7\u3000")}<br><small>\u65C5\u6E38\u54A8\u8BE2 ${n?.hotlines?.\u65C5\u6E38\u54A8\u8BE2\u6295\u8BC9||""} \xB7 \u7D27\u6025\u6551\u63F4 ${n?.hotlines?.\u7D27\u6025\u6551\u63F4||""} \xB7 \u5C1A\u65E0\u516C\u5F00\u5750\u6807\u7684\u7AD9\u70B9\uFF1A${(n?.unlocatedStops||[]).join("\u3001")}</small></p>
<h3>\u5750\u6807\u4E0E\u6570\u636E\u8D28\u91CF</h3><p>\u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u7B49\u5E73\u53F0\u7684 GCJ-02 \u5750\u6807\u5747\u7528 coordtransform \u6362\u7B97\u4E3A WGS84\uFF0C\u539F\u59CB\u5750\u6807\u4FDD\u5B58\u5728\u6570\u636E\u4E2D\uFF1B\u6BCF\u4E2A\u6570\u636E\u96C6\u90FD\u7ECF\u8FC7\u72EC\u7ACB\u62BD\u68C0\u3002\u7EF4\u57FA\u6570\u636E\u7B49\u5F00\u653E\u6570\u636E\u4E2D\u7EA6 1 km \u504F\u79FB\u7684\u5BFA\u5E99\u70B9\uFF08\u767E\u5EA6\u5750\u6807\u8BEF\u6807\u4E3A WGS84\uFF09\u672A\u7528\u4E8E\u5B9A\u4F4D\u3002\u5730\u70B9\u5B9A\u4F4D\u4F9D\u636E\u53EF\u5728\u7B80\u4ECB\u5361\u7684\u201C\u8D44\u6599\u4E0E\u4F9D\u636E\u201D\u4E2D\u67E5\u770B\u3002</p>
<h3>\u8D44\u6599\u4E0E\u8BB8\u53EF</h3><p><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors / ODbL</a> \xB7 <a href="https://docs.overturemaps.org/attribution/" target="_blank" rel="noopener">Overture Maps\uFF1A\u5EFA\u7B51 ODbL\uFF1B\u5730\u70B9 CDLA-Permissive 2.0</a> \xB7 <a href="https://spacedata.copernicus.eu/collections/copernicus-digital-elevation-model" target="_blank" rel="noopener">Copernicus DEM GLO-30 \xA9 DLR e.V. 2010-2014 and \xA9 Airbus Defence and Space GmbH 2014-2018\uFF0C\u7531 ESA \u5728 Copernicus \u8BA1\u5212\u4E0B\u63D0\u4F9B</a> \xB7 <a href="https://www.jiuhuashan.gov.cn/file_cz/54/202506/202506269aaa0b14711f440284eefd14e047a66e.pdf" target="_blank" rel="noopener">\u4E5D\u534E\u5C71\u5B98\u65B9\u5730\u8D28\u516C\u56ED\u89C4\u5212</a> \xB7 <a href="https://doi.org/10.5194/essd-16-5357-2024" target="_blank" rel="noopener">3D-GloBFP \u5EFA\u7B51\u9AD8\u5EA6\uFF08Che \u7B49 2024\uFF0CCC BY 4.0\uFF09</a>\uFF0C\u4EC5\u7528\u4E8E\u540C\u7247\u533A\u5185\u697C\u5C42\u9AD8\u4F4E\u6392\u5E8F \xB7 \u53BB\u54EA\u513F\u3001360 \u5730\u56FE\u516C\u5F00\u9875\u9762\uFF08\u9010\u6761\u94FE\u63A5\u89C1\u5730\u70B9\u5361\u7247\uFF09</p><p>\u8865\u5145\u5EFA\u7B51\u7531 Qian Shi \u7B49\u7684\u4E1C\u4E9A\u5EFA\u7B51\u6570\u636E\u7ECF Overture \u63D0\u4F9B\uFF0C\u539F\u59CB\u6570\u636E\u4E3A <a href="https://doi.org/10.5281/zenodo.8174931" target="_blank" rel="noopener">CC BY 4.0</a>\uFF1B\u672C\u9879\u76EE\u505A\u4E86\u88C1\u526A\u3001\u53BB\u91CD\u4E0E\u5C4B\u9876\u91CD\u5EFA\u3002\u5B98\u65B9\u7167\u7247\u4E0E\u516C\u5F00\u7167\u7247\u4EC5\u7528\u4E8E\u5F52\u7EB3\u5916\u89C2\u89C4\u5F8B\uFF0C\u672A\u4F5C\u4E3A\u8D34\u56FE\u3002</p>`}function pE(i,t,{W:e,D:n}){let{longitude:s,latitude:r,accuracy:a}=i;if(![s,r,a].every(Number.isFinite)||Math.abs(s)>180||Math.abs(r)>90||a<0)return null;let{origin:o,kx:c,ky:h}=t;if(!o||![o.lon,o.lat,c,h,e,n].every(Number.isFinite)||c<=0||h<=0||e<=0||n<=0)return null;let f=(s-o.lon)*c,p=(o.lat-r)*h;return{x:f,z:p,accuracy:a,inside:Math.abs(f)<=e/2&&Math.abs(p)<=n/2}}function A1({geo:i,terrain:t,onChange:e,geolocation:n=navigator.geolocation,secure:s=window.isSecureContext,doc:r=document,win:a=window,now:o=Date.now,schedule:c=setInterval,unschedule:h=clearInterval,maxAccuracy:f=100,maxAge:p=3e4,retainAge:x=12e4,retryAfter:m=6e4,maxRetryAfter:_=24e4}){let v=!1,d=!1,g=null,w=0,b=null,P="",R=0,A=null,O=0,Z=m,C=0,L=null,j=!1,G=null,Ut=5e3,K=()=>A&&o()-R<=x?A:null,ht=()=>A&&o()-R<=p;function vt(Fe,Ke=null,Ie=!1){let je=Fe!==P;P=Fe;let et=Ke&&L?.point&&Math.hypot(Ke.x-L.point.x,Ke.z-L.point.z)<1&&Math.ceil(Ke.accuracy/10)===Math.ceil(L.point.accuracy/10);!je&&L?.enabled===v&&L.fresh===Ie&&(!Ke&&!L.point||et)||(L={state:P,point:Ke,enabled:v,changed:je,fresh:Ie},e(L))}function Zt(){w++,g!==null&&(n.clearWatch(g),g=null)}function zt(){G=null,Zt(),b!==null&&(h(b),b=null)}function Vt(){A=null,R=0,C=0,j=!1,Ut=5e3}function Ft(){!j&&G===null&&(G=o()+Ut)}function Jt(){v&&(v=!1,zt(),Vt(),vt("off"))}function _e(){G=null,Zt(),O=o();let Fe=w;vt("waiting",K());try{let Ke=n.watchPosition(Ie=>{if(Fe!==w||!v||r.hidden)return;if(O=o(),!Number.isFinite(Ie.timestamp)||o()-Ie.timestamp>p||Ie.timestamp>o()+5e3){Ft(),vt("stale",K());return}let je=pE(Ie.coords,i,t);if(!je){Ft(),vt("unavailable",K());return}if(je.accuracy>f){C++,(je.accuracy>f*2||C>=3)&&(A=null,R=0),vt(je.accuracy>=1e3?"approximate":"inaccurate",K());return}C=0,Z=m,j=!0,G=null,Ut=5e3,A=je.inside?je:null,R=Ie.timestamp,vt(je.inside?"inside":"outside",A,!!A)},Ie=>{Fe!==w||!v||r.hidden||(Ie.code===1?(v=!1,zt(),Vt(),vt("denied")):(Ft(),vt(Ie.code===3?"timeout":"unavailable",K())))},{enableHighAccuracy:!0,maximumAge:0,timeout:15e3});Fe===w&&v?g=Ke:n.clearWatch(Ke)}catch{v=!1,zt(),Vt(),vt("unavailable")}}function Nt(){if(!v||r.hidden)return;if(G!==null){o()>=G&&(Ut=Math.min(6e4,Ut*2),_e());return}let Fe=K();P==="inside"&&!ht()?vt("stale",Fe):L?.point&&!Fe&&vt(P),o()-O>=Z&&(Z=Math.min(_,Z*2),_e())}function ee(){b=c(Nt,5e3),_e()}function ie(){if(!(v||d)){if(!s){vt("insecure");return}if(!n){vt("unsupported");return}Vt(),Z=m,v=!0,r.hidden?vt("paused"):ee()}}function Ee(){v&&(zt(),r.hidden?vt("paused",K()):ee())}function we(){v&&Jt()}return r.addEventListener("visibilitychange",Ee),a.addEventListener("pagehide",we),{start:ie,stop:Jt,get enabled(){return v},destroy(){Jt(),d=!0,r.removeEventListener("visibilitychange",Ee),a.removeEventListener("pagehide",we)}}}var mE=Kg(),tp=()=>matchMedia("(max-width:820px), (max-width:960px) and (orientation:landscape) and (max-height:520px)").matches,Dn=tp(),or=Dn||matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches,Fr=[{name:"\u6D41\u7545",dpr:1,pbr:!1,blur:!1,hiShapes:!1,forest:0,bamboo:!1,trunkDist:0,detailDist:450,landmarkDist:2600,labelCap:16,shadows:!1},{name:"\u6807\u51C6",dpr:1.5,pbr:!1,blur:!1,hiShapes:!1,forest:1,bamboo:!0,trunkDist:1400,detailDist:900,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u9AD8\u6E05",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:2600,detailDist:2600,landmarkDist:4e3,labelCap:null,shadows:!1},{name:"\u6781\u81F4",dpr:2,pbr:!0,blur:!0,hiShapes:!0,forest:1,bamboo:!0,trunkDist:1e9,detailDist:1e9,landmarkDist:4e3,labelCap:null,shadows:!0}],ep=or?2:3,gi=+(vr.get("autoTier")??(or?1:3));gi>=0&&gi<=ep||(gi=or?1:3);var br=!1,Br=matchMedia("(prefers-reduced-motion:reduce)").matches,gE=matchMedia("(hover:hover) and (pointer:fine)");function C1(i){let t=At("#loading");t.hidden=!1,t.classList.remove("done"),t.classList.add("failed"),At("#load-text").textContent=i;let e=At("#reload");e.hidden=!1,e.onclick=()=>location.reload()}addEventListener("gesturestart",i=>i.preventDefault());function xE(){let i=At("#reload");i.hidden||At("#loading").classList.contains("failed")||(i.hidden=!0,At("#load-text").textContent="\u8BFB\u53D6\u5730\u5F62\u4E0E\u771F\u5B9E\u5EFA\u7B51\u8F6E\u5ED3")}var R1=()=>new Promise(i=>requestAnimationFrame(()=>setTimeout(i)));try{await yE()}catch(i){console.error(i),C1(/webgl/i.test(i.message)?"\u8FD9\u4E2A\u6D4F\u89C8\u5668\u65E0\u6CD5\u663E\u793A\u4E09\u7EF4\u5730\u56FE\uFF08WebGL \u4E0D\u53EF\u7528\uFF09\u3002\u8BF7\u6362\u7528\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\uFF1B\u5728\u5FAE\u4FE1\u91CC\u53EF\u70B9\u53F3\u4E0A\u89D2\u201C\xB7\xB7\xB7\u201D\uFF0C\u9009\u201C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u201D\u3002":"\u5730\u56FE\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"+i.message)}async function yE(){let i=["data/terrain.json?v=20261005-public-places","data/geodata.json?v=20261014-resident-half-court"],[t,e]=window.__JIUHUA_DATA__||await(window.__JIUHUA_PREFETCH__||Promise.all(i.map(async l=>{let u=await fetch(l);if(!u.ok)throw new Error(l);return u.json()})));xE(),e.water=e.water.filter(l=>!(l.kind==="stream"&&l.pts.every(u=>u[0]>=-1900&&u[0]<=-1195&&u[1]>=-165&&u[1]<=230)));for(let l of e.water){let u=l.pts;if(l.kind!=="river"||Math.hypot(u[0][0]+1226,u[0][1]+159)>5)continue;let y=u.findIndex(M=>M[1]<-761.7);if(y>0){let M=u[y-1],S=u[y],T=(-761.7-M[1])/(S[1]-M[1]);l.pts=[[M[0]+(S[0]-M[0])*T,-761.7],...u.slice(y)]}}e.areas.push({kind:"plaza",ring:[[-1338,-60],[-1372,10],[-1398,-1],[-1370,-70]]}),Im(e),e.roads.push({id:"lane-hushan-plaza",name:"",kind:"alley",width:1.5,drape:!0,pts:[[-1341.3,-48.2],[-1376,0]]}),e.roads.push({id:"lane-hushan-huacheng",name:"",kind:"alley",width:1.5,pts:[[-1376,0],[-1386,27],[-1385,56],[-1378,64],[-1357,101],[-1350.5,108],[-1350.5,114.5],[-1355.8,120.5],[-1355,126],[-1352,133],[-1349.5,140]]}),e.roads.push({id:"lane-police",name:"",kind:"alley",width:2,pts:[[-1408.5,-146.8],[-1424,-140],[-1450,-128.5],[-1475,-117],[-1481,-116.5],[-1487.5,-110]]}),e.roads.push({id:"lane-huacheng",name:"",kind:"alley",width:1.2,pts:[[-1330.4,238.6],[-1330.4,226.5],[-1330.6,224.6],[-1334.5,222.3],[-1341.5,219.6],[-1344.6,211],[-1347.6,205.6],[-1348.4,201]]});let{W:n,D:s,N:r}=t,a=Uint8Array.from(atob(t.h),l=>l.charCodeAt(0)),o=new DataView(a.buffer),c=new Float32Array(r*r);for(let l=0;l<c.length;l++)c[l]=o.getUint16(l*2,!0)/4;let h=1.6,f=h,p=Cm(c).min;for(let l=0;l<c.length;l++)c[l]=p+(c[l]-p)*h;let x=l=>p+(l-p)/h;for(let l of e.buildings)l.base=p+(l.base-p)*h;function m(l,u){let y=ci((l+n/2)/n*(r-1),0,r-1.001),M=ci((u+s/2)/s*(r-1),0,r-1.001),S=y|0,T=M|0,D=y-S,B=M-T;return(c[T*r+S]*(1-D)+c[T*r+S+1]*D)*(1-B)+(c[(T+1)*r+S]*(1-D)+c[(T+1)*r+S+1]*D)*B}let _=e.places.find(l=>l.model?.kind==="entrance-checkpoint"),v=y1(_,m);function d(l,u){let y=m(l,u);return v?v.height(l,u,y):y}let g=new Ul({antialias:!(or&&devicePixelRatio>=2),alpha:!0,powerPreference:"high-performance"});document.documentElement.classList.toggle("lite",!Fr[gi].blur);let w=()=>Math.min(devicePixelRatio,br?.8:Fr[gi].dpr),b=new hu(w()),P=!1,R=0,A=()=>b.pixelRatio(P),O=()=>Fr[gi].shadows&&!Dn&&!or;function Z(l=!1,u=performance.now()){P=l;let y=A();Math.abs(g.getPixelRatio()-y)<.01||(g.setPixelRatio(y),R=u)}g.setPixelRatio(A()),g.outputColorSpace=Vn,g.toneMapping=Od,g.toneMappingExposure=1,g.shadowMap.enabled=O(),g.shadowMap.type=Ud,At("#stage").appendChild(g.domElement),g.domElement.addEventListener("webglcontextlost",l=>{l.preventDefault(),C1("\u8BBE\u5907\u56FE\u5F62\u5185\u5B58\u4E0D\u8DB3\uFF0C\u4E09\u7EF4\u753B\u9762\u5DF2\u505C\u6B62\u3002\u5173\u95ED\u5176\u4ED6\u9875\u9762\u540E\u70B9\u201C\u91CD\u65B0\u52A0\u8F7D\u201D\u3002")});let C=new iu;C.domElement.className="labels",At("#stage").appendChild(C.domElement);let L=new Ln;L.matrixWorldAutoUpdate=!1;let j=[],G=!0,Ut=0,K=0,ht=!0,vt=[],Zt=0,zt=new Eh;zt.fog=new Sh("#f4dcc0",2e-4);let Vt=()=>{zt.fog.density=.13/ci(ie.position.distanceTo(Ee.target),600,2e4)},Ft=new Ln,Jt=new Ln,_e=new Ln,Nt=new Ln,ee=new Ln;zt.add(Ft),Ft.add(Jt,_e,Nt,ee);let ie=new $i(43,1,.7,32e3),Ee=Xg(ie,At("#stage"),Ex);Ee.enableDamping=!0,Ee.dampingFactor=.075,zt.add(new Gh("#fff6e8","#7a8a70",1.1));let we=new Wh("#fff0d6",2.6);we.position.set(-2600,1900,-1500),we.castShadow=O(),we.shadow.mapSize.set(4096,4096),Object.assign(we.shadow.camera,{left:-850,right:850,top:850,bottom:-850,near:10,far:6500}),we.shadow.bias=-1e-4,we.shadow.normalBias=.7,zt.add(we,we.target);let Fe=l=>new mn(l),Ke=["roughness","metalness","roughnessMap","metalnessMap","envMapIntensity"],Ie=l=>{let u={...l};for(let y of Ke)delete u[y];return u},je=(()=>{let l=new Th(new Uint8Array([168,168,168,255,214,214,214,255,255,255,255,255]),3,1);return l.minFilter=l.magFilter=Ii,l.needsUpdate=!0,l})();function et(l={}){let u=new kh({...Ie(l),gradientMap:je});return u.userData.params=l,u}let ve=["side","transparent","opacity","depthWrite","depthTest","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","alphaTest","vertexColors","map","emissiveMap","emissiveIntensity","fog","toneMapped","flatShading","name"];function jt(l,u){if(l.isMeshToonMaterial||!l.userData.params||l.isMeshStandardMaterial===u)return l;if(l.userData.twin)return l.userData.twin;let y=u?new zh(l.userData.params):new Hh(Ie(l.userData.params));for(let M of ve)M in l&&M in y&&(y[M]=l[M]);return y.color?.copy(l.color),y.emissive?.copy(l.emissive),y.onBeforeCompile=l.onBeforeCompile,y.userData.params=l.userData.params,y.userData.twin=l,l.userData.twin=y,y}let Et=(l,u={})=>et({color:l,roughness:.9,metalness:0,...u}),Qt={},Xe=null;function Ae(l){return Qt[l]??=l?{leaf:Za(),pine:new lo(1,1,6),trunk:new Zi(.18,.3,1,4,1,!0),bamboo:Za(),lantern:new Ji(.24,10,8)}:{leaf:Za(),pine:new lo(1,1,6,1,!0),trunk:new Zi(.18,.3,1,3,1,!0),bamboo:Za(),lantern:Za().scale(.24,.24,.24)}}let F=Et("#b9b7a4"),U=Et("#594937"),pt=Et("#e0a83a",{roughness:.67}),le=Et("#c0452f"),fe=Et("#77889a"),ce=Et("#466266",{roughness:.3,metalness:.15}),Ge=new wi(1,1,1),Re=new Zi(1,1,1,8);function ne(l,u,y,M,S,T,D,B){let k=new Je(Ge,B);return k.position.set(u,y+T/2,M),k.scale.set(S,T,D),k.castShadow=!0,k.receiveShadow=!0,l.add(k),k}function Be(l,u,y,M,S,T,D){let B=new Je(Re,D);return B.position.set(u,y+T/2,M),B.scale.set(S,T,S),B.castShadow=!0,l.add(B),B}let pn=new Map;function ae(l,u,y="#777865"){let M=pn.get(l);M||(M={p:[],c:[]},pn.set(l,M));let S=Fe(y);for(let T=1;T<u.length;T++)M.p.push(...u[T-1],...u[T]),M.c.push(S.r,S.g,S.b,S.r,S.g,S.b)}let yn=new Map,tt=l=>{if(typeof l!="string")return Fe(l);let u=yn.get(l);return u||yn.set(l,u=Fe(l)),u};class kt{constructor(){this.p=[],this.c=[],this.uv=[],this.ids=[]}tri(u,y,M,S="#ffffff",T=null,D=-1){this.p.push(u[0],u[1],u[2],y[0],y[1],y[2],M[0],M[1],M[2]);let B=tt(S),k=B.r,I=B.g,$=B.b;this.c.push(k,I,$,k,I,$,k,I,$),T?this.uv.push(T[0][0],T[0][1],T[1][0],T[1][1],T[2][0],T[2][1]):this.uv.push(u[0]/8,u[2]/8,y[0]/8,y[2]/8,M[0]/8,M[2]/8),this.ids.push(D)}quad(u,y,M,S,T,D=null,B=-1){this.tri(u,y,M,T,D?[D[0],D[1],D[2]]:null,B),this.tri(u,M,S,T,D?[D[0],D[2],D[3]]:null,B)}mesh(u,y){let M=new In;M.setAttribute("position",new nn(this.p,3)),M.setAttribute("color",new nn(this.c,3)),M.setAttribute("uv",new nn(this.uv,2)),M.computeVertexNormals();let S=new Je(M,u);return S.castShadow=!0,S.receiveShadow=!0,S.userData.triangleIds=this.ids,y.add(S),S}}let be=l=>l*l*(3-2*l),me=(()=>{let l=Oi(4711),u=256,y=new Float32Array(u*u);for(let S=0;S<y.length;S++)y[S]=l();let M=(S,T)=>{let D=Math.floor(S),B=Math.floor(T),k=S-D,I=T-B,$=be,q=(X,nt)=>y[(nt&255)*u+(X&255)];return(q(D,B)*(1-$(k))+q(D+1,B)*$(k))*(1-$(I))+(q(D,B+1)*(1-$(k))+q(D+1,B+1)*$(k))*$(I)};return(S,T)=>.55*M(S/400+31,T/400+17)+.3*M(S/160+5,T/160+93)+.15*M(S/60+71,T/60+3)})(),ke=(l,u,y)=>y<100||y>1310?0:ci((me(l,u)-.42)/.2,0,1),ln=or?1024:2048,vn=document.createElement("canvas");vn.width=vn.height=ln;let Qe=vn.getContext("2d"),xe=(l,u)=>[(l+n/2)/n*ln,(u+s/2)/s*ln],N=document.createElement("canvas");N.width=N.height=1024;let st=N.getContext("2d"),mt=(l,u)=>[(l+n/2)/n*1024,(u+s/2)/s*1024];function $t(l,u,y,M=!1){l.beginPath(),u.forEach((S,T)=>{let D=y(...S);T?l.lineTo(...D):l.moveTo(...D)}),M&&l.closePath()}let Bt=Qe.createImageData(ln,ln),qt=Oi(23),pe=new W,Ce=new W(-.72,.53,-.42).normalize();for(let l=0;l<ln;l++)for(let u=0;u<ln;u++){let y=(u/ln-.5)*n,M=(l/ln-.5)*s,S=d(y,M),T=d(y+30,M),D=d(y-30,M),B=d(y,M+30),k=d(y,M-30),I=(T-D)/60,$=(B-k)/60,q=ci(-(T+D+B+k-4*S)/900*14,-.22,.22);pe.set(-I,1,-$).normalize();let X=x(S),nt=1/Math.sqrt(1+(I*I+$*$)/(h*h)),Y=ci((1-nt-.27)*2.8,0,.67)*(X>720?1:.35),ot=(qt()-.5)*10,ft=Math.sin(y*.008)*Math.cos(M*.007)*4,Lt=ci((X-430)/760,0,1),ct=Lt+(Math.floor(Lt*5)+be(Math.min(1,Math.max(0,(Lt*5%1-.35)/.3)))-Lt*5)/5*.6,Dt=ci(1-ct*2,0,1),Wt=ci(ct*2-1,0,1),St=Math.max(0,pe.dot(Ce)),z=[0,1,2].map(rt=>[136,184,96][rt]*Dt+[86,146,74][rt]*(1-Dt-Wt)+[108,146,92][rt]*Wt+ft),lt=(.55+.55*St)*(1+q),yt=(l*ln+u)*4;{let rt=ke(y,M,X)*(1-Y*1.4),gt=.82+.3*me(y*7.3,M*7.3);if(rt>0)for(let ut=0;ut<3;ut++)z[ut]+=([44,104,62][ut]*gt-z[ut])*be(Math.min(1,rt))*.78}for(let rt=0;rt<3;rt++)Bt.data[yt+rt]=(z[rt]*(1-Y)+[200,190,164][rt]*Y)*lt+[6,4,-6][rt]*St+[-6,-2,8][rt]*(1-St)+ot;Bt.data[yt+3]=255}Qe.putImageData(Bt,0,0);for(let l of e.areas)["residential","religious","parking","water","grass","meadow","plaza","site"].includes(l.kind)&&($t(Qe,l.ring,xe,!0),Qe.fillStyle={residential:"#b7b6a0",religious:"#bdb9a6",parking:"#92998f",water:"#4fa6d8",grass:"#849268",meadow:"#899767",plaza:"#b9b4a1",site:"#a9a89c"}[l.kind],Qe.fill(),["residential","religious","parking","water","plaza","site"].includes(l.kind)&&($t(st,l.ring,mt,!0),st.fill()));Qe.lineJoin="round";for(let l of e.buildings)l.style==="rural"||l.style==="tiantai"||($t(Qe,l.ring,xe,!0),Qe.strokeStyle="#a9a797",Qe.lineWidth=Math.max(1.2,7/n*ln),Qe.stroke());for(let l of e.buildings)$t(Qe,l.ring,xe,!0),Qe.fillStyle="#bcbcaf",Qe.fill(),$t(st,l.ring,mt,!0),st.fill(),st.lineWidth=3,st.stroke();for(let l of e.roads)$t(st,l.pts,mt),st.lineWidth=Math.max(2,(l.width+7)/n*1024),st.stroke();for(let l of e.water)$t(Qe,l.pts,xe),Qe.strokeStyle="#4a9fd0",Qe.lineWidth=l.kind==="river"?3:1,Qe.stroke(),$t(st,l.pts,mt),st.lineWidth=5,st.stroke();let Ze=st.getImageData(0,0,1024,1024).data,Me=(l,u)=>{let[y,M]=mt(l,u).map(Math.floor);return y<0||M<0||y>=1024||M>=1024||Ze[(M*1024+y)*4+3]>0},Ne=or?2048:4096,rn=document.createElement("canvas");rn.width=rn.height=Ne;let de=rn.getContext("2d"),We=new os(rn);We.flipY=!1,We.generateMipmaps=!1,We.minFilter=We.magFilter=xs;let qe=new os(vn);qe.colorSpace=Vn,qe.anisotropy=g.capabilities.getMaxAnisotropy();let hn=new rs(n,s,r-1,r-1).rotateX(-Math.PI/2);for(let l=0;l<c.length;l++)hn.attributes.position.setY(l,c[l]);hn.computeVertexNormals();let xn=new Je(hn,Et("#ffffff",{map:qe}));xn.receiveShadow=!0,Ft.add(xn),v&&Ft.add(_1(v,np,n,s,Et("#ffffff",{map:qe})));let An={o:new Gn(0,0,1,0),s:new Gn(1,0,1,0)},Sn=v?{o:new Gn(...v.origin,v.fz,-v.fx),s:new Gn(-18,18,-14,14)}:{o:new Gn(0,0,1,0),s:new Gn(1,0,1,0)},qn=(l,u)=>{let y=An.o,M=An.s,S=l-y.x,T=u-y.y,D=S*y.z+T*y.w,B=S*y.w-T*y.z;return D>M.x-3&&D<M.y+3&&B>M.z-3&&B<M.w+3};{let l=document.createElement("canvas");l.width=l.height=256;let u=l.getContext("2d"),y=u.createImageData(256,256),M=Oi(7),S=(I,$)=>{let q=new Float32Array((I+1)*(I+1)),X=Oi($);for(let nt=0;nt<q.length;nt++)q[nt]=X();return(nt,Y)=>{let ot=nt*I,ft=Y*I,Lt=Math.floor(ot),ct=Math.floor(ft),Dt=ot-Lt,Wt=ft-ct,St=lt=>lt*lt*(3-2*lt),z=(lt,yt)=>q[yt%I*(I+1)+lt%I];return(z(Lt,ct)*(1-St(Dt))+z(Lt+1,ct)*St(Dt))*(1-St(Wt))+(z(Lt,ct+1)*(1-St(Dt))+z(Lt+1,ct+1)*St(Dt))*St(Wt)}},T=S(64,11),D=S(16,12),B=S(8,13);for(let I=0;I<256;I++)for(let $=0;$<256;$++){let q=$/256,X=I/256,nt=(I*256+$)*4,Y=.55*T(q,X)+.45*M();y.data[nt]=Y*255,y.data[nt+1]=(.6*D(q,X)+.4*B(q,X))*255,y.data[nt+2]=128,y.data[nt+3]=255}u.putImageData(y,0,0);let k=new os(l);k.wrapS=k.wrapT=oo,k.anisotropy=8,xn.material.onBeforeCompile=I=>{I.uniforms.detailMap={value:k},I.uniforms.roadMask={value:We},I.uniforms.terrainWD={value:new ue(n,s)},I.uniforms.cutO={value:An.o},I.uniforms.cutS={value:An.s},I.uniforms.checkpointO={value:Sn.o},I.uniforms.checkpointS={value:Sn.s},I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;`).replace("#include <project_vertex>",`#include <project_vertex>
vDetailPos=(modelMatrix*vec4(transformed,1.0)).xyz;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vDetailPos;uniform sampler2D detailMap;uniform vec4 cutO;uniform vec4 cutS;uniform sampler2D roadMask;uniform vec2 terrainWD;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(texture2D(roadMask,vDetailPos.xz/terrainWD+.5).r>.5)discard;
{vec2 dq=vDetailPos.xz-cutO.xy;float cu=dot(dq,cutO.zw),cv=dot(dq,vec2(cutO.w,-cutO.z));if(cu>cutS.x&&cu<cutS.y&&cv>cutS.z&&cv<cutS.w)discard;}`).replace("#include <map_fragment>",`#include <map_fragment>
{float near=smoothstep(1600.0,150.0,length(vDetailPos-cameraPosition));float fine=texture2D(detailMap,vDetailPos.xz/7.0).r;float mid=texture2D(detailMap,vDetailPos.xz/61.0).g;diffuseColor.rgb*=mix(1.0,0.74+0.38*fine+0.22*(mid-0.5),near);}`);let $=I.fragmentShader;I.fragmentShader=$.replace("uniform vec4 cutS;","uniform vec4 cutS;uniform vec4 checkpointO;uniform vec4 checkpointS;").replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{vec2 dq=vDetailPos.xz-checkpointO.xy;float cu=dot(dq,checkpointO.zw),cv=dot(dq,vec2(-checkpointO.w,checkpointO.z));if(cu>checkpointS.x&&cu<checkpointS.y&&cv>checkpointS.z&&cv<checkpointS.w)discard;}`)},xn.material.needsUpdate=!0}let Wn=new kt,Bn=[];for(let l=0;l<r;l++)Bn.push([l,0]);for(let l=1;l<r;l++)Bn.push([r-1,l]);for(let l=r-2;l>=0;l--)Bn.push([l,r-1]);for(let l=r-2;l>=0;l--)Bn.push([0,l]);for(let l=1;l<Bn.length;l++){let[u,y]=Bn[l-1],[M,S]=Bn[l],T=-n/2+u*n/(r-1),D=-s/2+y*s/(r-1),B=-n/2+M*n/(r-1),k=-s/2+S*s/(r-1);Wn.quad([T,c[y*r+u],D],[B,c[S*r+M],k],[B,p-90,k],[T,p-90,D],"#8f8974")}{let l=Wn.mesh(Et("#ffffff",{vertexColors:!0,side:_n}),Ft),u=l.geometry.attributes.position,y=l.geometry.attributes.color,M=Fe("#6c6f5c"),S=Fe("#f3d6b2"),T=new mn;for(let D=0;D<u.count;D++)T.copy(M).lerp(S,u.getY(D)<p-80?1:0),y.setXYZ(D,T.r,T.g,T.b);l.castShadow=l.receiveShadow=!1}At("#load-text").textContent="\u6309\u771F\u5B9E\u8F6E\u5ED3\u91CD\u5EFA\u5C4B\u9876\u3001\u7A97\u6237\u548C\u6CBF\u8857\u7ACB\u9762",await R1();function H(l){let u=document.createElement("canvas");u.width=u.height=256;let y=u.getContext("2d");y.fillStyle=l==="roof"?"#e4e2da":"#e6e3d9",y.fillRect(0,0,256,256);let M=Oi(l==="roof"?44:98);for(let T=0;T<3500;T++)y.fillStyle=`rgba(${M()>.5?"255,255,255":"50,55,44"},${M()*.07})`,y.fillRect(M()*256,M()*256,1+M()*3,1+M()*2);if(l==="roof"){for(let T=0;T<256;T+=12)y.fillStyle="#e3dfd540",y.fillRect(T,0,3,256),y.fillStyle="#222c2c2c",y.fillRect(T+8,0,2,256);for(let T=0;T<256;T+=20)y.fillStyle="#23333122",y.fillRect(0,T,256,1)}let S=new os(u);return S.wrapS=S.wrapT=oo,S.colorSpace=Vn,S.anisotropy=8,S}let xt={"#6A6F72":"#7b8da2","#8A4B35":"#a9483a","#B4623F":"#c9603d","#D9A93A":"#f6c02c","#7A2E26":"#b63a2a","#8C6A3E":"#b98a45","#3D4141":"#6f7f92","#C0582E":"#dc6435"},Rt={"#F0EEE8":"#fbf4e6","#D8D6CF":"#e6dece","#EAEAE6":"#f5efe2","#D8A035":"#f2b33a","#E4D9C4":"#f3e3c0"},bt=H("roof"),dt=H("wall"),Pe=new kt,ze=new kt,tn=new kt,cn=new kt,gn=new kt,fn=[],un=[],zn=[],Ti=[],hi="overture-6eed6b02-0a6b-40b7-9326-5247a9383063",Wi=new Set([609757872,609561169,e.buildings.find(l=>l.id===hi)?.osmId,609909704,609909706]);for(let l of e.areas)for(let u of l.frame?.replaces||[])Wi.add(e.buildings.find(y=>y.id===u)?.osmId);let Zn=["#D9A93A","#7A2E26","#C0582E"],bn=e.buildings.filter(l=>l.style==="temple"&&l.area>=240&&(Zn.includes(l.roofColor)||l.osmId===609990009));for(let l of bn)Wi.add(l.osmId);let Ls=Pm,kn=new Set(Object.values(Ls));for(let l of kn)Wi.add(l);let Xi=[],Zo=[],Ys=(l,u)=>{let y=new mn(l);return y.offsetHSL(0,0,u),"#"+y.getHexString()};for(let l=0;l<e.buildings.length;l++){let oe=function(Pt){let Xt=-(Pt[0]-Wt)*Dt+(Pt[1]-St)*ct;return M+lt*ci(1-Math.abs(Xt)/z,0,1)},u=e.buildings[l];if(Wi.has(u.osmId))continue;let y=u.ring,M=u.base+u.wallHeight,S=Oi(u.osmId),T=S(),D=u.style==="temple",B=Rt[u.wallColor]||u.wallColor||(u.precinct==="\u767E\u5C81\u5BAB"?"#e8dfc2":u.kind==="temple"?u.roofColor==="gold"?"#cdb787":"#e6dbc1":"#ebe6d9"),k=xt[u.roofColor]||(u.roofColor?.startsWith("#")?u.roofColor:u.roofColor==="gold"?"#c1a14e":"#5b6062"),I=Ys(k,(T-.5)*.06),$=u.levels||2,q=(u.wallHeight-.35)/$,X=!!u.lattice,nt=(u.eave??.5)*1.6,Y=X?"#2f2721":"#56676a",ot=X?"#3a3029":"#687675",ft=0;y.forEach((Pt,Xt)=>{let ge=y[(Xt+1)%y.length];ft+=Pt[0]*ge[1]-ge[0]*Pt[1]});let Lt=new Set(u.partyEdges||[]);for(let Pt=0;Pt<y.length;Pt++){let on=function(Xn,Jn,Pn,Ss,as,ti,aa=.035,hl=null,_c=!1){let la=Xt[0]+he*Jn+it*aa,ki=Xt[1]+te*Jn+Ht*aa,es=Ss/2,ls=_c?De:he,Er=_c?en:te;Xn.quad([la-ls*es,Pn,ki-Er*es],[la+ls*es,Pn,ki+Er*es],[la+ls*es,Pn+as,ki+Er*es],[la-ls*es,Pn+as,ki-Er*es],ti,hl)},Xt=y[Pt],ge=y[(Pt+1)%y.length],ye=Math.hypot(ge[0]-Xt[0],ge[1]-Xt[1]);if(ye<.1)continue;let Q=Math.min(u.base,d(...Xt)-.12),wt=Math.min(u.base,d(...ge)-.12),Tt=D?u.base+.5:Math.min(u.base+.5,Q+1.2),Ot=D?u.base+.5:Math.min(u.base+.5,wt+1.2);if(Pe.quad([Xt[0],Tt,Xt[1]],[ge[0],Ot,ge[1]],[ge[0],M,ge[1]],[Xt[0],M,Xt[1]],B,[[0,Tt/8],[ye/8,Ot/8],[ye/8,M/8],[0,M/8]],l),(Tt-Q>.25||Ot-wt>.25)&&tn.quad([Xt[0],Q,Xt[1]],[ge[0],wt,ge[1]],[ge[0],Ot,ge[1]],[Xt[0],Tt,Xt[1]],"#9c9a93",null,l),Lt.has(Pt))continue;let it=(ft>0?1:-1)*(ge[1]-Xt[1])/ye,Ht=(ft>0?-1:1)*(ge[0]-Xt[0])/ye,he=(ge[0]-Xt[0])/ye,te=(ge[1]-Xt[1])/ye,De=Ht,en=-it,hr=Pt===u.front&&u.frontDist!=null&&u.frontDist<14,Bs=u.shopfront&&hr&&ye>2.4;if(ye>2.4){let Xn=Math.max(1,Math.floor(ye/(D?3.1:3.3))),Jn=D?0:-Math.floor((u.base+.35-Math.min(Tt,Ot))/q);for(let Pn=Jn;Pn<$;Pn++)if(!(Pn===0&&Bs))for(let Ss=0;Ss<Xn;Ss++){if(Pt!==u.front||Pn!==$-1||Ss%2)continue;let as=(Ss+.5)*ye/Xn,ti=u.base+.35+Pn*q+(Pn===0?.95:.8),aa=Math.min(1.75,q*.54),hl=D?1.3:X?1.1:1.4;Pn<0&&ti<Tt+(Ot-Tt)*as/ye+.35||on(cn,as,ti,hl,aa,(Ss+Pn)%3?Y:ot,.055)}if(Pt===u.front&&!Bs&&!D&&ye>3&&(on(cn,ye/2,u.base+.33,1.3,2.35,"#3a342d",.07),u.lanterns))for(let Pn of[-1.15,1.15])Xi.push([Xt[0]+he*(ye/2+Pn)+it*.45,u.base+2.45,Xt[1]+te*(ye/2+Pn)+Ht*.45])}if(Bs){let Xn=Math.max(1,Math.floor(ye/3.2)),Jn=ye/Xn;for(let Pn=0;Pn<Xn;Pn++){let Ss=(Pn+.5)*Jn;on(cn,Ss,u.base+.42,Jn-.42,2.3,Pn%2?"#2b2622":"#322b25",.06),u.lanterns&&Pn<4&&Xi.push([Xt[0]+he*(Ss-Jn/2+.3)+it*.62,u.base+2.55,Xt[1]+te*(Ss-Jn/2+.3)+Ht*.62])}on(gn,ye/2,u.base+2.78,ye-.1,.42,u.style==="oldStreet"?"#7b2d22":"#6d5a45",.07)}}let[ct,Dt]=u.axis,[Wt,St]=u.rectCenter,z=Math.max(.8,u.depth/2),lt=u.roofRise;if([541482372,538484526,538484527,538484528,609990014,609990009].includes(u.osmId))continue;let rt=(Pt,Xt)=>[Pt/6,Xt/6],gt=u.area/Math.max(1,u.width*u.depth),ut=u.partyGable?.12:nt,at=u.partyEave?Math.min(nt,.15):nt;if(u.hip&&gt>.82){let Pt=u.width/2+ut,Xt=u.depth/2+at,ge=M-lt*at/z,ye=Math.max(0,u.width/2-u.depth/2),Q=(te,De,en)=>[Wt+ct*te-Dt*De,en,St+Dt*te+ct*De],wt=Q(-Pt,-Xt,ge),Tt=Q(Pt,-Xt,ge),Ot=Q(Pt,Xt,ge),it=Q(-Pt,Xt,ge),Ht=Q(-ye,0,M+lt),he=Q(ye,0,M+lt);ze.quad(wt,Tt,he,Ht,I,[rt(-Pt,-Xt),rt(Pt,-Xt),rt(ye,0),rt(-ye,0)],l),ze.quad(Ot,it,Ht,he,I,[rt(Pt,Xt),rt(-Pt,Xt),rt(-ye,0),rt(ye,0)],l),ze.tri(Tt,Ot,he,Ys(k,-.03),[rt(Pt,-Xt),rt(Pt,Xt),rt(ye,0)],l),ze.tri(it,wt,Ht,Ys(k,-.03),[rt(-Pt,Xt),rt(-Pt,-Xt),rt(-ye,0)],l);for(let[te,De]of[[wt,Tt],[Tt,Ot],[Ot,it],[it,wt],[Ht,he],[wt,Ht],[Tt,he],[Ot,he],[it,Ht]])fn.push(...te,...De);continue}let Ct=u.horseHead?1:1+2*ut/Math.max(2,u.width),Le=1+2*at/Math.max(2,u.depth),It=Pt=>{let Xt=(Pt[0]-Wt)*ct+(Pt[1]-St)*Dt,ge=-(Pt[0]-Wt)*Dt+(Pt[1]-St)*ct,ye=Xt*Ct,Q=ge*Le;return[Wt+ct*ye-Dt*Q,M+lt*(1-Math.abs(Q)/z),St+Dt*ye+ct*Q,ye,Q]};for(let Pt=0;Pt<y.length;Pt++){let Xt=y[Pt],ge=y[(Pt+1)%y.length],ye=-(Xt[0]-Wt)*Dt+(Xt[1]-St)*ct,Q=-(ge[0]-Wt)*Dt+(ge[1]-St)*ct,wt=Math.hypot(ge[0]-Xt[0],ge[1]-Xt[1]),Tt=ye*Q<0;if(Tt&&u.horseHead&&wt>4){let it=wt>9?5:3,Ht=it===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let he=0;he<it;he++){let te=he/it,De=(he+1)/it,en=[Xt[0]+(ge[0]-Xt[0])*te,Xt[1]+(ge[1]-Xt[1])*te],on=[Xt[0]+(ge[0]-Xt[0])*De,Xt[1]+(ge[1]-Xt[1])*De],hr=M+(lt+.95)*Ht[he]+.25,Bs=Math.max(oe(en),oe(on))+.45,Xn=Math.max(hr,Bs);Pe.quad([en[0],M,en[1]],[on[0],M,on[1]],[on[0],Xn,on[1]],[en[0],Xn,en[1]],B,null,l);let Jn=-(ge[1]-Xt[1])/wt*.3,Pn=(ge[0]-Xt[0])/wt*.3;gn.quad([en[0]-Jn,Xn-.04,en[1]-Pn],[on[0]-Jn,Xn-.04,on[1]-Pn],[on[0],Xn+.2,on[1]],[en[0],Xn+.2,en[1]],"#3e4144"),gn.quad([en[0],Xn+.2,en[1]],[on[0],Xn+.2,on[1]],[on[0]+Jn,Xn-.04,on[1]+Pn],[en[0]+Jn,Xn-.04,en[1]+Pn],"#3e4144")}continue}let Ot=[Xt];if(Tt){let it=ye/(ye-Q);Ot.push([Xt[0]+(ge[0]-Xt[0])*it,Xt[1]+(ge[1]-Xt[1])*it])}Ot.push(ge);for(let it=1;it<Ot.length;it++){let Ht=Ot[it-1],he=Ot[it];Pe.quad([Ht[0],M,Ht[1]],[he[0],M,he[1]],[he[0],oe(he),he[1]],[Ht[0],oe(Ht),Ht[1]],B,null,l)}}for(let Pt of u.roofTriangles){let Xt=Pt.map(It);ze.tri(...Xt.map(ge=>ge.slice(0,3)),I,Xt.map(ge=>rt(ge[3],ge[4])),l)}for(let Pt=0;Pt<y.length;Pt++){let Xt=It(y[Pt]),ge=It(y[(Pt+1)%y.length]);fn.push(Xt[0],Xt[1]+.06,Xt[2],ge[0],ge[1]+.06,ge[2])}}let $a=Pe.mesh(Et("#ffffff",{vertexColors:!0,map:dt,side:_n}),Jt),Fi=ze.mesh(Et("#ffffff",{vertexColors:!0,map:bt,side:_n}),Jt);if(zn.push(tn.mesh(Et("#ffffff",{vertexColors:!0,side:_n}),Jt)),Ti.push(cn.mesh(Et("#ffffff",{vertexColors:!0,roughness:.4,metalness:.05,side:_n}),Jt)),gn.mesh(Et("#ffffff",{vertexColors:!0,side:_n}),Jt),zn.push($a,Fi),Xi.length){let l=Xe=new Nr(Ae(Fr[gi].hiShapes).lantern,et({color:"#c8261c",emissive:"#8a1208",emissiveIntensity:.55,roughness:.5}),Xi.length),u=new Mi;Xi.forEach((y,M)=>{u.position.set(...y),u.scale.set(1,1.25,1),u.updateMatrix(),l.setMatrixAt(M,u.matrix)}),Jt.add(l),Ti.push(l)}if(Zo.length){let l=new Nr(new wi(.8,.55,.3),Et("#d8d8d2",{roughness:.6}),Zo.length),u=new Mi;Zo.forEach((y,M)=>{u.position.set(y[0],y[1],y[2]),u.rotation.set(0,y[3],0),u.updateMatrix(),l.setMatrixAt(M,u.matrix)}),Jt.add(l)}let ar=new In;ar.setAttribute("position",new nn(fn,3)),Jt.add(new Fo(ar,new ao({color:"#2b2420",transparent:!0,opacity:.9})));function ps(l,u,y,M,S,T,D,B=fe,{hip:k=!1,upturn:I=!1}={}){let $=new kt,q=S/2,X=T/2,nt=k?Math.max(1,q-X*.8):q,Y=[u-q,y+(I?.6:0),M-X],ot=[u+q,y+(I?.6:0),M-X],ft=[u+q,y+(I?.6:0),M+X],Lt=[u-q,y+(I?.6:0),M+X],ct=[u-nt,y+D,M],Dt=[u+nt,y+D,M];$.quad(Y,ot,Dt,ct,"#ffffff"),$.quad(Lt,ct,Dt,ft,"#ffffff"),$.tri(Y,ct,Lt,"#ffffff"),$.tri(ot,ft,Dt,"#ffffff");let Wt=B.clone();if(Wt.map=bt,Wt.side=_n,$.mesh(Wt,l),ae(l,[ct,Dt],B===pt?"#ba9144":"#5b6459"),I)for(let[St,z,lt,yt]of[[u-q,M-X,-1,-1],[u+q,M-X,1,-1],[u-q,M+X,-1,1],[u+q,M+X,1,1]])ae(l,[[St-lt*3,y+.03,z-yt*1.8],[St,y+.6,z],[St+lt*.65,y+1.05,z+yt*.5]],"#71694c")}function xi(l,u,y){let M=new Ln;return M.position.set(l,d(l,u),u),M.userData.landmark=y,M.userData.placeId=gl(y),Jt.add(M),un.push(M),M}function Mr(l,u,y,M){let S=Math.atan2(y,M),T=Math.cos(S),D=Math.sin(S);return{rot:S,wp:(B,k)=>[l+B*T+k*D,u-B*D+k*T]}}function En(l,u,y,M,S,T,D,B){let k=(X,nt,Y)=>[[0,0],[X/8,0],[X/8,Y/8],[0,Y/8]],I=S-M,$=y-u,q=D-T;l.quad([u,M,D],[y,M,D],[y,S,D],[u,S,D],B,k($,0,I)),l.quad([y,M,T],[u,M,T],[u,S,T],[y,S,T],B,k($,0,I)),l.quad([y,M,D],[y,M,T],[y,S,T],[y,S,D],B,k(q,0,I)),l.quad([u,M,T],[u,M,D],[u,S,D],[u,S,T],B,k(q,0,I)),l.quad([u,S,D],[y,S,D],[y,S,T],[u,S,T],B,[[u/8,D/8],[y/8,D/8],[y/8,T/8],[u/8,T/8]])}let Is=new Map;{let l=e.buildings.find(u=>u.name==="\u5316\u57CE\u5BFA");if(l){let[u,y]=l.rectCenter,{rot:M,wp:S}=Mr(u,y,-l.axis[0],-l.axis[1]),T=l.depth/2,D=l.width/2,B=l.width/58.75,k=xi(u,y,"\u5316\u57CE\u5BFA");k.rotation.y=M;let I=k.position.y,$=Rt[l.wallColor]||l.wallColor||"#fbf4e6",q=xt[l.roofColor]||l.roofColor||"#7b8da2",X="#3e4144",nt="#4a4f50",Y=new kt,ot=new kt,ft=new kt,Lt=(yt,rt,gt)=>{let ut=gt===Math.max?-1e9:1e9;for(let at=0;at<=4;at++)for(let Ct=-2;Ct<=2;Ct++)ut=gt(ut,d(...S(Ct*T/2,yt+(rt-yt)*at/4)));return ut-I},ct=[{name:"\u7075\u5B98\u6BBF",hall:8,court:3.75,doc:3.7,h:6,rise:2.4,wing:2.6},{name:"\u5929\u738B\u6BBF",hall:9.5,court:4.5,doc:5.2,h:6.4,rise:2.85,wing:2.6},{name:"\u5927\u96C4\u5B9D\u6BBF",hall:11.5,court:7.5,doc:6.4,h:8,rise:3.45,wing:3},{name:"\u85CF\u7ECF\u697C",hall:14,court:0,doc:9.1,h:10.5,rise:4.2}],Dt=d(...S(0,D+6))-I,Wt=D,St=-1e9;for(let yt of ct){yt.front=Wt,yt.hallBack=Wt-yt.hall*B,yt.back=yt.hallBack-yt.court*B,Wt=yt.back,yt.y=Math.max(Dt+yt.doc,Lt(yt.back,yt.front,Math.max)+.3,St),St=yt.y;let rt=Lt(yt.back,yt.front,Math.min)-1.2;En(ft,-T,T,rt,yt.y,yt.back,yt.front,"#b9b7a4")}let z=.8;for(let[yt,rt]of ct.entries()){let gt=rt.hallBack,ut=rt.front,at=(gt+ut)/2,Ct=(ut-gt)/2,Le=rt.y+rt.h,It=Le+rt.rise,oe=Le-rt.rise*z/Ct,Pt=Math.hypot(Ct+z,It-oe);En(Y,-T,T,rt.y,Le,gt,ut,$);for(let Q of[-1,1])Y.tri([Q*T,Le,gt],[Q*T,Le,ut],[Q*T,It,at],$,[[0,0],[Ct/4,0],[Ct/8,rt.rise/8]]);ot.quad([-T,oe,ut+z],[T,oe,ut+z],[T,It,at],[-T,It,at],q,[[-T/6,0],[T/6,0],[T/6,Pt/6],[-T/6,Pt/6]]),ot.quad([T,oe,gt-z],[-T,oe,gt-z],[-T,It,at],[T,It,at],q,[[T/6,0],[-T/6,0],[-T/6,Pt/6],[T/6,Pt/6]]),En(ft,-T,T,It-.12,It+.32,at-.22,at+.22,nt);let Xt=rt.hall>9?5:3,ge=Xt===5?[.42,.74,1,.74,.42]:[.6,1,.6];for(let Q of[-1,1])for(let wt=0;wt<Xt;wt++){let Tt=gt+(ut-gt)*wt/Xt,Ot=gt+(ut-gt)*(wt+1)/Xt,it=Le+(rt.rise+.95)*ge[wt]+.3,Ht=Q*T-Q*.36,he=Q*T+Q*.06,te=Q*T-Q*.48,De=Q*T+Q*.18;En(Y,Math.min(Ht,he),Math.max(Ht,he),Le,it,Tt,Ot,$),En(ft,Math.min(te,De),Math.max(te,De),it,it+.2,Tt-.06,Ot+.06,X)}let ye=ut+.06;if(yt===0){for(let Q of[-T*.46,0,T*.46]){let wt=Q?2.6:3.3,Tt=Q?3.7:4.5,Ot=new Or;Ot.moveTo(-wt/2,0),Ot.lineTo(wt/2,0),Ot.lineTo(wt/2,Tt-wt/2),Ot.absarc(0,Tt-wt/2,wt/2,0,Math.PI,!1),Ot.lineTo(-wt/2,0);let it=new Je(new Hl(Ot,14),U);it.position.set(Q,rt.y+.02,ye),k.add(it)}En(ft,-2.2,2.2,rt.y+4.9,rt.y+5.7,ye,ye+.12,"#2b2622");for(let Q of[-T*.7,-T*.23,T*.23,T*.7]){let wt=new Je(new Ji(.42,10,7),le);wt.position.set(Q,Le-.75,ut+.55),wt.scale.y=1.22,k.add(wt)}}else if(yt===1){En(ft,-1.8,1.8,rt.y,rt.y+3.4,ye-.02,ye+.06,"#3a2a1f");for(let Q of[-1,1])En(ft,Q*5.2-1.1,Q*5.2+1.1,rt.y+1.4,rt.y+3.2,ye-.02,ye+.05,"#3a3029")}else if(yt===2){for(let wt=0;wt<=5;wt++){let Tt=-T+1.2+wt*(2*T-2.4)/5;Be(k,Tt,rt.y,ut+.42,.2,rt.h-.1,le)}for(let wt=0;wt<5;wt++){let Tt=-T+1.2+(wt+.5)*(2*T-2.4)/5,Ot=(2*T-2.4)/5-.5;En(ft,Tt-Ot/2,Tt+Ot/2,rt.y+.2,rt.y+rt.h*.72,ye-.02,ye+.05,"#8a3a2a");for(let it=1;it<4;it++)En(ft,Tt-Ot/2,Tt+Ot/2,rt.y+.2+it*rt.h*.18-.04,rt.y+.2+it*rt.h*.18+.04,ye,ye+.08,"#4a2a20")}En(ft,-2,2,Le-1.3,Le-.5,ye+.05,ye+.14,"#2b2622")}else{for(let Q of[ut+.05,gt-.05])for(let wt=0;wt<3;wt++)for(let Tt=0;Tt<5;Tt++){let Ot=-T+(Tt+.5)*2*T/5,it=rt.y+.9+wt*3.3;En(ft,Ot-.85,Ot+.85,it,it+1.7,Q-.03,Q+.03,"#3a2a1f"),En(ft,Ot-.04,Ot+.04,it,it+1.7,Q-.05,Q+.05,"#5a4633")}for(let Q=1;Q<3;Q++)En(ft,-T,T,rt.y+Q*3.3+.2,rt.y+Q*3.3+.38,ut,ut+.45,"#5a4633")}if(rt.court>0){let Q=rt.back,wt=rt.hallBack,Tt=rt.wing;for(let te of[-1,1]){let De=te*T,en=te*(T-Tt),on=yt===2?3.2:3.6,hr=rt.y+on+1.1,Bs=rt.y+on-.1;En(Y,Math.min(De,en),Math.max(De,en),rt.y,rt.y+on,Q+.02,wt-.02,$),En(Y,Math.min(De,De-te*.3),Math.max(De,De-te*.3),rt.y+on,hr,Q+.02,wt-.02,$),ot.quad([De,hr,Q],[De,hr,wt],[en-te*.6,Bs,wt],[en-te*.6,Bs,Q],q,[[Q/6,0],[wt/6,0],[wt/6,(Tt+.6)/6],[Q/6,(Tt+.6)/6]]);let Xn=en-te*.05;if(yt===2)for(let Jn=0;Jn<4;Jn++){let Pn=Q+(wt-Q)*(Jn+.5)/4;En(ft,Math.min(Xn,Xn-te*.18),Math.max(Xn,Xn-te*.18),rt.y+.3,rt.y+2.3,Pn-.55,Pn+.55,"#77736a")}else for(let Jn=0;Jn<2;Jn++){let Pn=Q+(wt-Q)*(Jn+.5)/2;En(ft,Math.min(Xn,Xn-te*.06),Math.max(Xn,Xn-te*.06),rt.y+1,rt.y+2.6,Pn-.7,Pn+.7,"#3a3029")}}let Ot=ct[yt+1],it=Ot.y-rt.y,Ht=Math.max(1,Math.ceil(it/.18)),he=Math.min(.32,(wt-Q)*.7/Ht);for(let te=0;te<Ht;te++)En(ft,-3,3,rt.y-.05,Ot.y-te*it/Ht,Q+te*he,Q+(te+1)*he,"#c2bfb0")}}{let yt=ct[0],rt=d(...S(0,D+3))-I,gt=yt.y-rt;if(gt>.25){let ut=Math.ceil(gt/.17),at=.33;for(let Ct=0;Ct<ut;Ct++)En(ft,-4.5,4.5,Math.min(rt,Dt)-1,yt.y-(Ct+1)*gt/ut,D+Ct*at,D+(Ct+1)*at,"#c2bfb0");for(let Ct of[-1,1])En(ft,Ct*5.4-.5,Ct*5.4+.5,rt,rt+.7,D+ut*at-1.1,D+ut*at-.1,"#9f9d92"),En(ft,Ct*5.4-.35,Ct*5.4+.35,rt+.7,rt+1.8,D+ut*at-.95,D+ut*at-.25,"#9f9d92")}}Y.mesh(Et("#ffffff",{vertexColors:!0,map:dt,side:_n}),k),ot.mesh(Et("#ffffff",{vertexColors:!0,map:bt,side:_n}),k),ft.mesh(Et("#ffffff",{vertexColors:!0,side:_n}),k),Is.set("\u5316\u57CE\u5BFA",I+ct[2].y+ct[2].h+ct[2].rise);let lt=e.places.find(yt=>yt.n==="\u5316\u57CE\u5BFA");lt&&(lt.modelNote="\u6A21\u578B\u6309 OpenStreetMap \u5B9E\u6D4B\u5360\u5730\uFF08\u7EA6 59 \xD7 20 \u7C73\uFF0C\u8F74\u7EBF\u671D\u5411\u653E\u751F\u6C60\uFF09\u590D\u539F\u56DB\u8FDB\u9662\u843D\uFF1A\u7075\u5B98\u6BBF\u3001\u5929\u738B\u6BBF\u3001\u5927\u96C4\u5B9D\u6BBF\u3001\u85CF\u7ECF\u697C\uFF0C\u8FDB\u6DF1\u6309\u5B98\u65B9\u89C4\u5212\u6BD4\u4F8B\u7F29\u653E\uFF0C\u53F0\u57FA\u9010\u8FDB\u5347\u9AD8 3.7 / 1.5 / \u7EA6 1.2 / 2.7 \u7C73\uFF1B\u7B2C\u4E09\u3001\u56DB\u8FDB\u4E4B\u95F4\u4E3A\u7891\u5ECA\u9662\u3002\u5355\u4F53\u7ACB\u9762\u4E0E\u7EC6\u90E8\u4E3A\u8FD1\u4F3C\u3002")}}{let l=e.buildings.find(y=>y.id===hi),u=e.places.find(y=>y.n==="\u8089\u8EAB\u5B9D\u6BBF");if(l&&u){let[y,M]=l.rectCenter,{rot:S,wp:T}=Mr(y,M,-l.axis[0],-l.axis[1]),D=l.depth,B=l.width,k=xi(y,M,"\u8089\u8EAB\u5B9D\u6BBF");k.rotation.y=S;let I=k.position.y,$=Et("#55606a",{roughness:.7,metalness:.25}),q=-1e9,X=1e9;for(let Wt=-2;Wt<=2;Wt++)for(let St=-2;St<=2;St++){let z=d(...T(Wt*D/4,St*B/4));q=Math.max(q,z),X=Math.min(X,z)}let nt=q-I+.9,Y=D-3.6,ot=B-3.6;ne(k,0,X-I-1,0,D+1.2,nt-(X-I-1),B+1.2,F),ne(k,0,nt,0,Y,6.2,ot,le),ps(k,0,nt+6.2,0,D+1.2,B+1.2,2.4,$,{hip:!0,upturn:!0}),ne(k,0,nt+6.2,0,Y*.72,4.6,ot*.72,le),ps(k,0,nt+10.8,0,Y*.72+2.6,ot*.72+2.6,3.6,$,{hip:!0,upturn:!0});let ft=[...Array(6)].map((Wt,St)=>-(D/2-.45)+St*(D-.9)/5),Lt=[1,2,3,4].map(Wt=>-(B/2-.45)+Wt*(B-.9)/5);for(let Wt of[-1,1]){for(let St of ft)Be(k,St,nt,Wt*(B/2-.45),.22,6.2,F);for(let St of Lt)Be(k,Wt*(D/2-.45),nt,St,.22,6.2,F)}for(let Wt of[-Y/3,0,Y/3])ne(k,Wt,nt+.1,ot/2+.02,Y/3-.5,4.3,.1,U);ne(k,0,nt+4.8,ot/2+.08,2.6,.8,.12,pt);let ct=d(...T(0,B/2+2.5))-I,Dt=nt-ct;if(Dt>.2){let Wt=Math.ceil(Dt/.17);for(let St=0;St<Wt;St++)ne(k,0,ct-.6,B/2+.6+St*.32+.16,6,nt-(St+1)*Dt/Wt-(ct-.6),.32,F)}Is.set("\u8089\u8EAB\u5B9D\u6BBF",I+nt+14.4),u.modelNote="\u6309\u5B98\u65B9\u63CF\u8FF0\u590D\u539F\u5317\u5411\u5165\u53E3\u3001\u7EA2\u5899\u3001\u6DF1\u8272\u94C1\u74E6\u91CD\u6A90\u6B47\u5C71\u3001\u7EA6 15 \u7C73\u6BBF\u9AD8\u4E0E 20 \u6839\u5916\u56F4\u77F3\u67F1\uFF1B\u4E3B\u6BBF\u843D\u5728\u5730\u56FE\u70B9\u4F4D\u5904\u7684\u5F71\u50CF\u8BC6\u522B\u8F6E\u5ED3\u4E0A\uFF0C\u4E24\u4FA7\u9EC4\u5899\u914D\u6BBF\u6309\u5404\u81EA\u8F6E\u5ED3\u5EFA\u6A21\u3002\u6BBF\u4F53\u6BD4\u4F8B\u4E0E\u53F0\u9636\u4E3A\u8FD1\u4F3C\u3002"}}function yi(l,u,y,{repeat:M=!1}={}){let S=document.createElement("canvas");S.width=l,S.height=u,y(S.getContext("2d"),l,u);let T=new os(S);return T.colorSpace=Vn,T.anisotropy=8,M&&(T.wrapS=T.wrapT=oo),T}function Ds(l,u,y,M,S,T,D,{back:B=!1,emissive:k=0}={}){let I=new Je(new rs(S,T),et({map:D,roughness:.6,emissive:k?"#ffffff":"#000000",emissiveMap:k?D:null,emissiveIntensity:k}));return I.position.set(u,y+T/2,M),B&&(I.rotation.y=Math.PI),l.add(I),I}let uu='"Songti SC","STSong","Noto Serif SC","PingFang SC",serif';function np(l,u){let y=ci((l+n/2)/n*(r-1),0,r-1.001),M=ci((u+s/2)/s*(r-1),0,r-1.001),S=y|0,T=M|0,D=y-S,B=M-T,k=c[T*r+S],I=c[T*r+S+1],$=c[(T+1)*r+S],q=c[(T+1)*r+S+1];return D+B<=1?k+D*(I-k)+B*($-k):q+(1-D)*($-q)+(1-B)*(I-q)}function ui(l,u){let y=np(l,u);return v?v.height(l,u,y):y}function ip(l,u,y,M,S=3.5,T=[]){let D=nr.triangulateShape(u.map(I=>new ue(I[0],I[1])),T.map(I=>I.map($=>new ue($[0],$[1])))),B=u.concat(...T),k=(I,$,q)=>{if(Math.max(Math.hypot(I[0]-$[0],I[1]-$[1]),Math.hypot($[0]-q[0],$[1]-q[1]),Math.hypot(q[0]-I[0],q[1]-I[1]))>S){let nt=(Lt,ct)=>[(Lt[0]+ct[0])/2,(Lt[1]+ct[1])/2],Y=nt(I,$),ot=nt($,q),ft=nt(q,I);k(I,Y,ft),k(Y,$,ot),k(ft,ot,q),k(Y,ot,ft);return}($[1]-I[1])*(q[0]-I[0])-($[0]-I[0])*(q[1]-I[1])<0&&([$,q]=[q,$]),l.tri([I[0],ui(...I)+y,I[1]],[$[0],ui(...$)+y,$[1]],[q[0],ui(...q)+y,q[1]],M)};for(let[I,$,q]of D)k(B[I],B[$],B[q])}function sp(l){let u=0;return l.forEach((y,M)=>{let S=l[(M+1)%l.length];u+=y[0]*S[1]-S[0]*y[1]}),u>0?1:-1}function rp(l,u,{h:y=.3,w:M=.35,co:S="#a39e91"}={}){let T=sp(u);for(let D=0;D<u.length;D++){let B=u[D],k=u[(D+1)%u.length],I=Math.hypot(k[0]-B[0],k[1]-B[1]);if(I<.05)continue;let $=Math.ceil(I/2.5),q=-T*(k[1]-B[1])/I*M,X=T*(k[0]-B[0])/I*M;for(let nt=0;nt<$;nt++){let Y=[B[0]+(k[0]-B[0])*nt/$,B[1]+(k[1]-B[1])*nt/$],ot=[B[0]+(k[0]-B[0])*(nt+1)/$,B[1]+(k[1]-B[1])*(nt+1)/$],ft=ui(...Y),Lt=ui(...ot),ct=[Y[0]+q,Y[1]+X],Dt=[ot[0]+q,ot[1]+X],Wt=ui(...ct),St=ui(...Dt);l.quad([Y[0],ft-.25,Y[1]],[ot[0],Lt-.25,ot[1]],[ot[0],Lt+y,ot[1]],[Y[0],ft+y,Y[1]],S),l.quad([Y[0],ft+y,Y[1]],[ot[0],Lt+y,ot[1]],[Dt[0],St+y,Dt[1]],[ct[0],Wt+y,ct[1]],S),l.quad([ct[0],Wt+y,ct[1]],[Dt[0],St+y,Dt[1]],[Dt[0],St+.08,Dt[1]],[ct[0],Wt+.08,ct[1]],S)}}}{let l=e.areas.filter(y=>y.kind==="plaza"),u=e.areas.find(y=>y.id==="r4-plaza-lawn");if(l.length){let y=yi(512,512,(I,$)=>{let q=Oi(311),X=64;I.fillStyle="#7f7a70",I.fillRect(0,0,$,$);for(let nt=0;nt<16;nt++)for(let Y=-1;Y<9;Y++){let ot=q(),ft=Y*X+nt%2*X/2,Lt=nt*X/2,ct=((Math.floor((ft+X/4)/256)+Math.floor(Lt/256))%2+2)%2,Dt=ct?[172,166,153]:[188,182,168];I.fillStyle=`rgb(${Dt[0]+ot*18|0},${Dt[1]+ot*16|0},${Dt[2]+ot*14|0})`,I.fillRect(ft+1.5,Lt+1.5,X-3,X/2-3)}I.fillStyle="#857f73",I.fillRect(0,0,$,32),I.fillRect(0,0,32,$),I.fillStyle="#c9c2b0",I.fillRect(0,32,$,5),I.fillRect(32,0,5,$),I.fillRect(0,0,$,3),I.fillRect(0,0,3,$);for(let nt=0;nt<12e3;nt++)I.fillStyle=`rgba(${q()<.5?"255,255,255":"40,40,36"},${q()*.1})`,I.fillRect(q()*$,q()*$,1.5,1.5)},{repeat:!0}),M=new kt,S=new kt,T=(I,$)=>{let q=!1;for(let X=0,nt=$.length-1;X<$.length;nt=X++){let Y=$[X],ot=$[nt];Y[1]>I[1]!=ot[1]>I[1]&&I[0]<(ot[0]-Y[0])*(I[1]-Y[1])/(ot[1]-Y[1])+Y[0]&&(q=!q)}return q};for(let I of l)ip(M,I.ring,.16,"#ffffff",3.5,u&&u.ring.every($=>T($,I.ring))?[u.ring]:[]),rp(S,I.ring);let D=M.mesh(Et("#ffffff",{map:y,roughness:.93}),Ft);if(D.castShadow=!1,u){let I=yi(256,256,(z,lt)=>{let yt=Oi(77);z.fillStyle="#6f8b4f",z.fillRect(0,0,lt,lt);for(let rt=0;rt<6e3;rt++)z.fillStyle=`rgba(${yt()<.5?"150,180,100":"50,80,40"},${.25*yt()})`,z.fillRect(yt()*lt,yt()*lt,1,2+yt()*3)},{repeat:!0}),$=new kt;ip($,u.ring,.24,"#ffffff",1.5);let q=$.mesh(Et("#ffffff",{map:I,roughness:1}),Ft);q.castShadow=!1,rp(S,u.ring,{h:.4,w:.3,co:"#b3ad9f"});let X=u.ring,nt=[X.reduce((z,lt)=>z+lt[0],0)/X.length,X.reduce((z,lt)=>z+lt[1],0)/X.length],Y=[X[1][0]-X[0][0],X[1][1]-X[0][1]],ot=[X[2][0]-X[1][0],X[2][1]-X[1][1]],ft=Math.hypot(...Y),Lt=Math.hypot(...ot),ct=[Y[0]/ft,Y[1]/ft],Dt=[ot[0]/Lt,ot[1]/Lt],Wt=[];for(let z=0;z<=128;z++){let lt=z/128*Math.PI*2;Wt.push([nt[0]+ct[0]*Math.cos(lt)*ft*.36+Dt[0]*Math.sin(lt)*Lt*.4,nt[1]+ct[1]*Math.cos(lt)*ft*.36+Dt[1]*Math.sin(lt)*Lt*.4])}let St=new kt;for(let z=1;z<Wt.length;z++){let lt=Wt[z-1],yt=Wt[z],rt=Math.hypot(yt[0]-lt[0],yt[1]-lt[1]),gt=-(yt[1]-lt[1])/rt*.8,ut=(yt[0]-lt[0])/rt*.8;St.quad([lt[0]-gt,ui(lt[0]-gt,lt[1]-ut)+.45,lt[1]-ut],[yt[0]-gt,ui(yt[0]-gt,yt[1]-ut)+.45,yt[1]-ut],[yt[0]+gt,ui(yt[0]+gt,yt[1]+ut)+.45,yt[1]+ut],[lt[0]+gt,ui(lt[0]+gt,lt[1]+ut)+.45,lt[1]+ut],"#c9c3b2")}St.mesh(Et("#ffffff",{vertexColors:!0,roughness:.95,side:_n,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Ft)}S.mesh(Et("#ffffff",{vertexColors:!0,roughness:.9,side:_n}),Ft);let B=[];for(let I of l){let $=sp(I.ring),q=8;for(let X=0;X<I.ring.length;X++){let nt=I.ring[X],Y=I.ring[(X+1)%I.ring.length],ot=Math.hypot(Y[0]-nt[0],Y[1]-nt[1]);if(ot<.05)continue;let ft=-$*(Y[1]-nt[1])/ot,Lt=$*(Y[0]-nt[0])/ot;for(let ct=q;ct<ot;ct+=16){let Dt=nt[0]+(Y[0]-nt[0])*ct/ot+ft*1.2,Wt=nt[1]+(Y[1]-nt[1])*ct/ot+Lt*1.2;B.push([Dt,ui(Dt,Wt)+.16,Wt])}q=((q-ot)%16+16)%16}}if(B.length){let I=new Mi,$=new Nr(new Zi(.07,.11,4.2,6),Et("#34383a",{roughness:.5,metalness:.4}),B.length),q=new Nr(new wi(.46,.62,.46),et({color:"#f3e2b8",emissive:"#ffcf7a",emissiveIntensity:.45,roughness:.5}),B.length),X=new Nr(new lo(.42,.34,4),Et("#2f3333"),B.length);B.forEach((nt,Y)=>{I.rotation.set(0,Math.PI/4,0),I.position.set(nt[0],nt[1]+2.1,nt[2]),I.updateMatrix(),$.setMatrixAt(Y,I.matrix),I.position.set(nt[0],nt[1]+4.45,nt[2]),I.updateMatrix(),q.setMatrixAt(Y,I.matrix),I.position.set(nt[0],nt[1]+4.93,nt[2]),I.updateMatrix(),X.setMatrixAt(Y,I.matrix)});for(let nt of[$,q,X])nt.castShadow=!0,ee.add(nt)}let k=e.places.find(I=>I.n==="\u795E\u5149\u5CAD\u5E7F\u573A");k&&(Is.set(k.n,d(k.x,k.z)+3),k.modelNote="\u5E7F\u573A\u94FA\u88C5\u3001\u8DEF\u7F18\u3001\u706F\u67F1\u4E0E\u897F\u5317\u89D2\u8349\u576A\u6309\u536B\u661F\u5F71\u50CF\u793A\u610F\u590D\u539F\uFF1B\u94FA\u5730\u7EB9\u6837\u4E0E\u706F\u5177\u6837\u5F0F\u4E3A\u793A\u610F\u3002")}}for(let l of e.roads){if(l.model!=="stair")continue;let[u,y]=l.pts,M=Math.hypot(y[0]-u[0],y[1]-u[1]),S=l.width/2,T=.4,D=S-T,{rot:B,wp:k}=Mr(u[0],u[1],(y[0]-u[0])/M,(y[1]-u[1])/M),I=xi(u[0],u[1],"\u4E09\u89D2\u6D32\u8F66\u7AD9");I.rotation.y=B;let $=I.position.y,q=(lt,yt)=>{let[rt,gt]=k(lt,yt);return Math.max(d(rt,gt),ui(rt,gt))},X=.25,nt=Math.ceil(M/X),Y=[];for(let lt=0;lt<=nt;lt++){let yt=-1e9;for(let rt=-S;rt<=S+.01;rt+=S/3)yt=Math.max(yt,q(rt,Math.min(M,lt*X)));Y.push(yt+.06)}for(let lt=nt-1;lt>=0;lt--)Y[lt]=Math.max(Y[lt],Y[lt+1]);let ot=Y[0],ft=Y[nt],Lt=Math.max(1,Math.round((ot-ft)/.15)),ct=(ot-ft)/Lt,Dt=Et("#bdb8aa",{roughness:.85}),Wt=Et("#9d998b",{roughness:.9}),St=Et("#d2cdc0",{roughness:.8});for(let lt=0,yt=0,rt=0;lt<Lt&&rt<M;lt++){let gt=ot-lt*ct;for(;yt<nt&&Y[yt]>gt-ct+1e-6;)yt++;let ut=Math.min(M,Math.max(rt+.28,yt*X)),at=(rt+ut)/2,Ct=1e9;for(let oe of[rt,at,ut])for(let Pt of[-S,0,S])Ct=Math.min(Ct,q(Pt,oe));let Le=Ct-.8-$,It=gt-$;ne(I,0,Le,at,2*D,It-Le,ut-rt,Dt);for(let oe of[-1,1])ne(I,oe*(D+T/2),Le,at,T,It+.85-Le,ut-rt,Wt),ne(I,oe*(D+T/2),It+.85,at,T+.1,.1,ut-rt,St);rt=ut}let z=e.places.find(lt=>lt.n==="\u4E09\u89D2\u6D32\u8F66\u7AD9");z&&(z.modelNote="\u8F66\u7AD9\u65C1\u4E0B\u5230\u795E\u5149\u5CAD\u5E7F\u573A\u7684\u53F0\u9636\u6309\u7528\u6237\u8BF4\u660E\u793A\u610F\u590D\u539F\uFF1A\u9AD8\u5DEE\u7EA6 12 \u7C73\uFF08\u5E7F\u573A\u5730\u9762\u5DF2\u6309\u6B64\u4FEE\u6B63\uFF09\uFF1B\u53F0\u9636\u5BBD\u5EA6\u3001\u7EA7\u6570\u548C\u8E0F\u6B65\u5C3A\u5BF8\u4E3A\u4F30\u8BA1\u3002")}{let l=e.buildings.find(y=>y.osmId===609909704),u=e.places.find(y=>y.n==="\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");if(l){let[y,M]=l.rectCenter,S=-l.axis[1],T=l.axis[0];d(y+S*6,M+T*6)>d(y-S*6,M-T*6)&&(S=-S,T=-T);let{rot:D,wp:B}=Mr(y,M,S,T),k=xi(y,M,u?u.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8");k.rotation.y=D;let I=k.position.y,$=l.width,q=l.depth,X=-1e9,nt=1e9;for(let Q=-3;Q<=3;Q++){X=Math.max(X,d(...B(Q*$/6,-q/2)),d(...B(Q*$/6,0)));for(let wt of[-q/2,0,q/2,q/2+4])nt=Math.min(nt,d(...B(Q*$/6,wt)))}let Y=d(...B(0,q/2+3))-I,ot=Math.max(X-I+.25,Y+1.2),ft=nt-I-1.2,Lt=Et("#b3312a",{roughness:.7}),ct=Et("#dcd9cf",{roughness:.6}),Dt=Et("#5d6a74",{roughness:.8}),Wt=Et("#2a6184",{roughness:.7}),St=new Ln;St.position.y=ot,k.add(St),ne(k,0,ft,(-q/2+2.8)/2,$-.2,ot-ft,2.8+q/2,F);{let Q=ot-Y,wt=Math.max(1,Math.ceil(Q/.16)),Tt=new kt;for(let Ot=0;Ot<wt;Ot++){let it=ot-(Ot+1)*Q/wt,Ht=2.8+Ot*.32;ne(k,0,ft,Ht+.16,17,it-ft,.32,ct);for(let he of[-1,1]){let te=he*8.72;Tt.quad([te-.14*he,it,Ht],[te-.14*he,it,Ht+.32],[te-.14*he,it+.9,Ht+.32],[te-.14*he,it+.9,Ht],"#e2dfd6"),Tt.quad([te+.14*he,it,Ht],[te+.14*he,it,Ht+.32],[te+.14*he,it+.9,Ht+.32],[te+.14*he,it+.9,Ht],"#d6d3c9"),Tt.quad([te-.14,it+.9,Ht],[te+.14,it+.9,Ht],[te+.14,it+.9,Ht+.32],[te-.14,it+.9,Ht+.32],"#eeebe3"),Ot%3===0&&ne(k,te,it,Ht+.16,.3,1.15,.3,ct)}}Tt.mesh(Et("#ffffff",{vertexColors:!0,roughness:.6,side:_n}),k)}let z=10.7,lt=9,yt=new Or,rt=(Q,wt,Tt)=>{yt.lineTo(Q-wt,0),yt.lineTo(Q-wt,Tt),yt.absarc(Q,Tt,wt,Math.PI,0,!0),yt.lineTo(Q+wt,0)};yt.moveTo(-z,0),rt(-6.8,1.9,3.9),rt(0,2.7,5.2),rt(6.8,1.9,3.9),yt.lineTo(z,0),yt.lineTo(z,lt),yt.lineTo(-z,lt),yt.lineTo(-z,0);let gt=new Je(new kl(yt,{depth:1.5,bevelEnabled:!1,curveSegments:18}),Lt);gt.position.z=-.2,gt.castShadow=gt.receiveShadow=!0,St.add(gt);for(let[Q,wt,Tt]of[[-6.8,1.9,3.9],[0,2.7,5.2],[6.8,1.9,3.9]]){let Ot=new Or;Ot.moveTo(Q-wt-.32,0),Ot.lineTo(Q-wt-.32,Tt),Ot.absarc(Q,Tt,wt+.32,Math.PI,0,!0),Ot.lineTo(Q+wt+.32,0),Ot.lineTo(Q+wt,0),Ot.lineTo(Q+wt,Tt),Ot.absarc(Q,Tt,wt,0,Math.PI,!1),Ot.lineTo(Q-wt,0),Ot.lineTo(Q-wt-.32,0);let it=new Je(new kl(Ot,{depth:.06,bevelEnabled:!1,curveSegments:18}),Et("#e4ddca",{roughness:.6}));it.position.z=1.3,St.add(it)}for(let Q of[-9.7,-3.8,3.8,9.7])ne(St,Q,0,.55,Q*Q>40?2.3:2.5,.7,1.8,ct);let ut=Q=>yi(128,700,(wt,Tt,Ot)=>{wt.fillStyle="#a52a22",wt.fillRect(0,0,Tt,Ot),wt.strokeStyle="#d9b04a",wt.lineWidth=5,wt.strokeRect(8,8,Tt-16,Ot-16),wt.fillStyle="#f0c85a",wt.font=`700 70px ${uu}`,wt.textAlign="center",wt.textBaseline="middle",[...Q].forEach((it,Ht)=>wt.fillText(it,Tt/2,50+Ht*(Ot-100)/(Q.length-1)))});Ds(St,-3.8,2.95,1.33,1.05,5.85,ut("\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B")),Ds(St,3.8,2.95,1.33,1.05,5.85,ut("\u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0"));let at=yi(2048,160,(Q,wt,Tt)=>{Q.fillStyle="#1f4f78",Q.fillRect(0,0,wt,Tt),Q.fillStyle="#2f8466",Q.fillRect(0,0,wt,26),Q.fillRect(0,Tt-26,wt,26),Q.fillStyle="#d8ad45",Q.fillRect(0,26,wt,5),Q.fillRect(0,Tt-31,wt,5);let Ot=Oi(5);for(let it=40;it<wt;it+=170){Q.strokeStyle="#e8e4d6",Q.lineWidth=4,Q.beginPath(),Q.arc(it,Tt/2,34,0,Math.PI*2),Q.stroke(),Q.fillStyle="#3a7fb0",Q.beginPath(),Q.arc(it,Tt/2,26,0,Math.PI*2),Q.fill(),Q.fillStyle="#d8ad45",Q.beginPath(),Q.arc(it,Tt/2,9,0,Math.PI*2),Q.fill(),Q.strokeStyle="#d8ad45",Q.lineWidth=5,Q.beginPath(),Q.moveTo(it+48,Tt/2);for(let Ht=0;Ht<6;Ht++)Q.quadraticCurveTo(it+58+Ht*14,Tt/2+(Ht%2?-22:22)*(.6+Ot()*.4),it+66+Ht*14,Tt/2);Q.stroke()}for(let it=0;it<wt;it+=18)Q.fillStyle=it%36?"#f4f1e6":"#c44b3a",Q.fillRect(it,8,10,10),Q.fillRect(it,Tt-18,10,10)});ne(St,0,lt,.55,2*z+.5,1.75,1.75,Wt),Ds(St,0,lt,1.43,2*z+.5,1.75,at),Ds(St,0,lt,-.33,2*z+.5,1.75,at,{back:!0});let Ct=yi(840,250,(Q,wt,Tt)=>{Q.fillStyle="#b8862f",Q.fillRect(0,0,wt,Tt),Q.fillStyle="#e3bf62",Q.fillRect(10,10,wt-20,Tt-20),Q.fillStyle="#161412",Q.fillRect(34,34,wt-68,Tt-68),Q.fillStyle="#e6c25e",Q.font=`700 132px ${uu}`,Q.textAlign="center",Q.textBaseline="middle",["\u76E1","\u7121","\u9858","\u884C"].forEach((Ot,it)=>Q.fillText(Ot,wt*(.2+.2*it),Tt/2+4))});Ds(St,0,lt+.15,1.5,4.2,1.25,Ct,{emissive:.12});let Le=yi(512,160,(Q,wt,Tt)=>{Q.fillStyle="#2c6a52",Q.fillRect(0,0,wt,Tt);for(let Ot=0;Ot<wt;Ot+=64)Q.fillStyle="#1f4f78",Q.fillRect(Ot+6,20,52,70),Q.fillStyle="#d8ad45",Q.fillRect(Ot+26,10,12,90),Q.fillStyle="#8a2f25",Q.fillRect(Ot+4,100,56,40);Q.fillStyle="#d8ad45",Q.fillRect(0,0,wt,6),Q.fillRect(0,Tt-6,wt,6)});ne(St,0,lt+1.75,.55,6.8,2.55,1.3,Wt),Ds(St,0,lt+1.75,1.21,6.8,2.55,Le),Ds(St,0,lt+1.75,-.11,6.8,2.55,Le,{back:!0});let It=yi(180,320,(Q,wt,Tt)=>{Q.fillStyle="#c79a3c",Q.fillRect(0,0,wt,Tt),Q.fillStyle="#1a1715",Q.fillRect(22,34,wt-44,Tt-68),Q.fillStyle="#e6c25e",Q.font=`700 92px ${uu}`,Q.textAlign="center",Q.textBaseline="middle",Q.fillText("\u5C71",wt/2,Tt*.33),Q.fillText("\u9580",wt/2,Tt*.68)});Ds(St,0,lt+1.95,1.25,.8,1.45,It,{emissive:.12});for(let Q of[-1,1])ne(St,Q*6.8,lt+1.75,.55,4.8,1.05,1.1,Wt),Ds(St,Q*6.8,lt+1.75,1.11,4.8,1.05,Le);ps(St,0,lt+4.3,.55,9.4,4.8,2.3,Dt,{hip:!0,upturn:!0});for(let Q of[-1,1])ps(St,Q*6.8,lt+2.8,.55,6.4,4.2,1.8,Dt,{hip:!0,upturn:!0}),ps(St,Q*10.4,lt+1.7,.55,3.6,3.8,1.5,Dt,{hip:!0,upturn:!0});{let Q=lt+4.3+2.3,wt=Et("#3d4a44",{roughness:.6,metalness:.2}),Tt=new Je(new Ji(.26,12,10),pt);Tt.position.set(0,Q+.55,.55),St.add(Tt),Be(St,0,Q,.55,.08,.35,pt);for(let Ot of[-1,1]){let it=[];for(let De=0;De<=12;De++){let en=De/12;it.push(new W(Ot*(.45+en*2.1),Q+.12+Math.sin(en*Math.PI*2.2)*.22+(1-en)*.25,.55))}let Ht=new Je(new Fh(new Bo(it),32,.09,6),wt);St.add(Ht);let he=new Je(new Ji(.16,8,6),wt);he.position.copy(it[0]),he.position.y+=.12,St.add(he);let te=ne(St,Ot*2.78,Q-.1,.55,.28,.95,.32,wt);te.rotation.z=-Ot*.25}}let oe=yi(128,128,(Q,wt)=>{Q.fillStyle="#22201e",Q.fillRect(0,0,wt,wt);for(let Tt of[32,96])for(let Ot of[32,96]){let it=Q.createRadialGradient(Tt-5,Ot-5,2,Tt,Ot,15);it.addColorStop(0,"#77716a"),it.addColorStop(1,"#2a2724"),Q.fillStyle=it,Q.beginPath(),Q.arc(Tt,Ot,13,0,Math.PI*2),Q.fill()}},{repeat:!0});oe.repeat.set(2,2);let Pt=new Or,Xt=Q=>{let wt=Math.abs(Q);return wt<3.9?6.7+.9*(Q/3.9)**2:5.3+.9*((wt-7.15)/3.25)**2};Pt.moveTo(-10.4,0),Pt.lineTo(10.4,0);for(let Q=0;Q<=80;Q++){let wt=10.4-Q*20.8/80;Pt.lineTo(wt,Xt(wt))}Pt.lineTo(-10.4,0);let ge=new Je(new Hl(Pt,4),et({map:oe,roughness:.55,metalness:.35,side:_n}));ge.position.z=-1.15,St.add(ge);for(let Q of[-1,1]){let wt=new Je(new ka(.24,.045,6,16),pt);wt.position.set(Q*.75,3.1,-1.08),St.add(wt)}let ye=Et("#cfcbc0",{roughness:.8});for(let Q of[-9.7,-3.8,3.8,9.7]){ne(St,Q,0,2.05,1.15,1.25,1.25,ct);let wt=new Ln;wt.position.set(Q,1.25,2.05),St.add(wt),ne(wt,0,0,-.05,.62,.75,.95,ye);let Tt=new Je(new Ji(.4,10,8),ye);Tt.position.set(0,1.05,.2),Tt.scale.set(1,.95,.85),wt.add(Tt);let Ot=new Je(new Ji(.47,10,8),ye);Ot.position.set(0,.95,.05),Ot.scale.set(1.05,1,.7),wt.add(Ot);let it=new Je(new Ji(.17,8,6),ye);it.position.set(Q<0?.22:-.22,.1,.42),wt.add(it)}for(let Q of[-1,1])ne(St,Q*11.75,0,.1,1.7,4.2,.9,Et("#d6a13a")),ne(St,Q*11.75,4.2,.1,2,.32,1.3,Dt);Is.set(u?u.n:"\u8089\u8EAB\u5B9D\u6BBF\u5317\u95E8",I+ot+17),u&&(u.modelNote="\u95E8\u697C\u6309\u7528\u6237\u63D0\u4F9B\u7684\u5B9E\u666F\u7167\u7247\u590D\u539F\uFF1A\u4E09\u62F1\u7EA2\u8272\u724C\u697C\u3001\u5185\u4FA7\u4E24\u67F1\u91D1\u5B57\u5BF9\u8054\uFF08\u5730\u7344\u672A\u7A7A\u8A93\u4E0D\u6210\u4F5B / \u773E\u751F\u5EA6\u76E1\u65B9\u8B49\u83E9\u63D0\uFF09\u3001\u5F69\u753B\u989D\u678B\u3001\u4E2D\u533E\u201C\u884C\u9858\u7121\u76E1\u201D\u3001\u4E0A\u90E8\u201C\u5C71\u9580\u201D\u7AD6\u533E\u3001\u4E94\u5EA7\u5C4B\u9876\uFF0C\u62F1\u540E\u4E3A\u9ED1\u8272\u94C1\u9489\u5927\u95E8\uFF0C\u95E8\u524D\u77F3\u72EE\u4E0E\u6C49\u767D\u7389\u680F\u6746\u77F3\u9636\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002")}}{let l=e.buildings.find(M=>M.osmId===609909706),u=e.buildings.find(M=>M.osmId===609909704),y=e.places.find(M=>M.n==="\u8089\u8EAB\u5B9D\u6BBF-\u5730\u85CF\u7985\u5BFA");if(l){let[M,S]=l.rectCenter,T=-l.axis[0],D=-l.axis[1];u&&(u.center[0]-M)*T+(u.center[1]-S)*D<0&&(T=-T,D=-D);let{rot:B,wp:k}=Mr(M,S,T,D),I=Math.cos(B),$=Math.sin(B),q=([it,Ht])=>[(it-M)*I-(Ht-S)*$,(it-M)*$+(Ht-S)*I],X=l.ring.map(q),nt=X.map(it=>it[0]),Y=(Math.max(...nt)-Math.min(...nt))/2,ot=(Math.max(...nt)+Math.min(...nt))/2,ft=X.filter(it=>Math.abs(it[0]-ot)>Y*.6),Lt=Math.max(...ft.map(it=>it[1])),ct=Math.min(...ft.map(it=>it[1])),Dt=Math.min(...X.map(it=>it[1])),Wt=X.filter(it=>it[1]<ct-.5),St=xi(M,S,y?y.n:"\u5730\u85CF\u7985\u5BFA");St.rotation.y=B;let z=St.position.y,lt=Et("#a8302a",{roughness:.7}),yt=Et("#5d6a74",{roughness:.8}),rt=Et("#d6a23c"),gt=Et("#4a2a22"),ut=[],at=1e9;for(let it=0;it<=6;it++)for(let Ht=0;Ht<=6;Ht++){let he=d(...k(ot-Y+it*Y/3,ct+(Lt-ct)*Ht/6));ut.push(he),at=Math.min(at,he)}ut.sort((it,Ht)=>it-Ht);let Ct=ut[Math.floor(ut.length*.7)]-z+.5,Le=at-z-1.2,It=2*Y,oe=Lt-ct,Pt=(Lt+ct)/2;ne(St,ot,Le,Pt,It+1.6,Ct-Le,oe+1.6,F);{let it=d(...k(ot,Lt+4))-z,Ht=Ct-it;if(Ht>.2){let he=Math.ceil(Ht/.16);for(let te=0;te<he;te++)ne(St,ot,Le,Lt+.8+te*.3+.15,10,Ct-(te+1)*Ht/he-Le,.3,F);for(let te of[-1,1])ne(St,ot+te*5.3,Le,Lt+.8+he*.15,.5,Ct+.9-Le,he*.3,F)}}let Xt=6.8;ne(St,ot,Ct,Pt,It-4.4,Xt,oe-4.4,rt);let ge=yi(256,256,(it,Ht)=>{it.fillStyle="#6b2a20",it.fillRect(0,0,Ht,Ht),it.strokeStyle="#3a1a14",it.lineWidth=3;for(let he=8;he<Ht;he+=16)it.beginPath(),it.moveTo(he,0),it.lineTo(he,Ht*.7),it.stroke(),it.beginPath(),it.moveTo(0,he*.7),it.lineTo(Ht,he*.7),it.stroke();it.fillStyle="#5a221a",it.fillRect(0,Ht*.72,Ht,Ht*.28),it.strokeStyle="#c9a24a",it.lineWidth=4,it.strokeRect(4,4,Ht-8,Ht-8)}),ye=7;for(let it=0;it<ye;it++){let Ht=ot-(It-4.4)/2+(it+.5)*(It-4.4)/ye;Ds(St,Ht,Ct+.15,Lt-2.2+.03,(It-4.4)/ye-.35,Xt*.75,ge)}for(let it=0;it<=8;it++){let Ht=ot-It/2+.6+it*(It-1.2)/8;Be(St,Ht,Ct,Lt-.6,.3,Xt,lt),Be(St,Ht,Ct,ct+.6,.3,Xt,lt)}for(let it=1;it<7;it++){let Ht=ct+.6+it*(oe-1.2)/7;Be(St,ot-It/2+.6,Ct,Ht,.3,Xt,lt),Be(St,ot+It/2-.6,Ct,Ht,.3,Xt,lt)}ne(St,ot,Ct+Xt-.9,Lt-.6,It-.6,.9,.5,lt),ps(St,ot,Ct+Xt,Pt,It+2.4,oe+2.4,3.1,yt,{hip:!0,upturn:!0});let Q=It*.6,wt=oe*.55,Tt=5.4;ne(St,ot,Ct+Xt,Pt,Q,Tt,wt,gt);for(let it=0;it<=6;it++)Be(St,ot-Q/2+.3+it*(Q-.6)/6,Ct+Xt+2.2,Pt+wt/2+.25,.24,Tt-2.2,lt);for(let it=0;it<6;it++){let Ht=ot-Q/2+.3+(it+.5)*(Q-.6)/6;Ds(St,Ht,Ct+Xt+2.6,Pt+wt/2+.02,(Q-.6)/6-.4,2.2,ge)}let Ot=yi(420,140,(it,Ht,he)=>{it.fillStyle="#c79a3c",it.fillRect(0,0,Ht,he),it.fillStyle="#1a1715",it.fillRect(16,16,Ht-32,he-32),it.strokeStyle="#e6c25e",it.lineWidth=3,it.strokeRect(24,24,Ht-48,he-48)});Ds(St,ot,Ct+Xt+Tt-1.6,Pt+wt/2+.35,3.6,1.2,Ot),ps(St,ot,Ct+Xt+Tt,Pt,Q+3.4,wt+3.4,3.8,yt,{hip:!0,upturn:!0});{let it=Ct+Xt+Tt+3.8,Ht=Et("#3d4a44",{roughness:.6,metalness:.2}),he=Math.max(1,(Q+3.4)/2-(wt+3.4)/2*.8);for(let De of[-1,1]){let en=ne(St,ot+De*he,it-.15,Pt,.35,1.2,.4,Ht);en.rotation.z=-De*.25}Be(St,ot,it,Pt,.1,.5,pt);let te=new Je(new Ji(.3,12,10),pt);te.position.set(ot,it+.75,Pt),St.add(te)}if(Wt.length){let it=Wt.map(on=>on[0]),Ht=Math.max(...it)-Math.min(...it),he=(Math.max(...it)+Math.min(...it))/2,te=(ct+Dt)/2,De=ct-Dt,en=Math.max(...[0,.5,1].map(on=>d(...k(he,Dt+De*on))))-z;ne(St,he,Math.min(en,Ct)-1,te,Ht,Math.max(Ct,en+.3)-Math.min(en,Ct)+1+4.6,De,rt),ps(St,he,Math.max(Ct,en+.3)+4.6,te,Ht+1.6,De+1.6,2,yt,{hip:!0,upturn:!0})}Is.set(y?y.n:"\u5730\u85CF\u7985\u5BFA",Math.max(Is.get(y?.n)??0,z+Ct+Xt+Tt+5)),y&&(y.modelNote="\u5317\u95E8\u540E\u7684\u5927\u6BBF\u6309\u7528\u6237\u6307\u8BA4\uFF08OSM way 609909706\uFF09\u505A\u6210\u91CD\u6A90\u6B47\u5C71\u6BBF\u5802\uFF1A\u77F3\u53F0\u57FA\u3001\u7EA2\u67F1\u56DE\u5ECA\u3001\u6728\u683C\u95E8\u3001\u9EC4\u5899\u3001\u4E0A\u5C42\u6728\u6784\u3002\u6BBF\u540D\u4E0E\u5C3A\u5BF8\u672A\u89C1\u516C\u5F00\u8D44\u6599\uFF0C\u5F62\u5236\u4E3A\u793A\u610F\uFF1B\u9662\u4E2D\u65B9\u4EAD\u6309\u536B\u661F\u5F71\u50CF\u4E0E\u5B9E\u666F\u7167\u7247\u8865\u51FA\u3002");{let[it,Ht]=[-1807,82],he=xi(it,Ht,y?y.n:"\u5730\u85CF\u7985\u5BFA");he.rotation.y=B,ne(he,0,-1.2,0,7.6,1.6,7.6,F);for(let en of[-1,1])for(let on of[-1,1])Be(he,en*2.9,.4,on*2.9,.22,3.6,lt);ne(he,0,3.6,0,6.4,.45,6.4,Et("#2a6184",{roughness:.7})),ps(he,0,4.05,0,8.6,8.6,2.8,yt,{hip:!0,upturn:!0});let te=new Je(new Ji(.28,12,10),pt);te.position.set(0,7.2,0),he.add(te),Be(he,0,6.8,0,.08,.4,pt);let De=Et("#6a5534",{roughness:.45,metalness:.55});Be(he,0,.4,0,.7,1.1,De),ps(he,0,1.5,0,1.7,1.7,.7,De,{hip:!0,upturn:!0})}}}let po=null;{let l=e.areas.find(y=>y.id==="r4-juzhilin-site"),u=e.places.find(y=>y.featured);if(l&&u){let ft=function(E,V,J,_t,Gt,Yt=256){return yi(Yt,Yt,(se,Se)=>{let $e=Oi(E),Ve=[];for(let Rn=0;Rn<V;Rn++)for(let On=0;On<V;On++)Ve.push([(On+.12+.76*$e())*Se/V,(Rn+.12+.76*$e())*Se/V,ot(J[Math.floor($e()*J.length)]),.86+.28*$e()]);let dn=se.createImageData(Se,Se),wn=ot(_t);for(let Rn=0;Rn<Se;Rn++)for(let On=0;On<Se;On++){let Hn=1e9,Ei=1e9,Ts=null;for(let cs of Ve){let fr=Math.abs(On-cs[0]),ml=Math.abs(Rn-cs[1]);fr=Math.min(fr,Se-fr),ml=Math.min(ml,Se-ml);let Ac=fr*fr+ml*ml;Ac<Hn?(Ei=Hn,Hn=Ac,Ts=cs):Ac<Ei&&(Ei=Ac)}let As=(Rn*Se+On)*4,Gs=Math.sqrt(Ei)-Math.sqrt(Hn),Yr=($e()-.5)*18;if(Gs<Gt)for(let cs=0;cs<3;cs++)dn.data[As+cs]=wn[cs]+Yr*.4;else{let cs=Ts[3]*(Gs<Gt+2.5?.82:1);for(let fr=0;fr<3;fr++)dn.data[As+fr]=Ts[2][fr]*cs+Yr}dn.data[As+3]=255}se.putImageData(dn,0,0)},{repeat:!0})},Mt=function(E,V,J,_t,Gt,Yt,se,Se=2){if(J-V<.001||Gt-_t<.001||se-Yt<.001)return;let $e=J-V,Ve=Gt-_t,dn=se-Yt,wn=new wi($e,Ve,dn),Rn=wn.attributes.uv,On=[[dn,Ve,Yt,_t],[dn,Ve,Yt,_t],[$e,dn,V,Yt],[$e,dn,V,Yt],[$e,Ve,V,_t],[$e,Ve,V,_t]];for(let Hn=0;Hn<6;Hn++)for(let Ei=0;Ei<4;Ei++){let Ts=Hn*4+Ei;Rn.setXY(Ts,(Rn.getX(Ts)*On[Hn][0]+On[Hn][2])/Se,(Rn.getY(Ts)*On[Hn][1]+On[Hn][3])/Se)}wn.translate((V+J)/2,(_t+Gt)/2,-(Yt+se)/2),Hi(wn,E)},Ri=function(E,V,J,_t,Gt,Yt=[[0,0],[1,0],[1,1],[0,1]]){let se=new In,Se=[V,J,_t,V,_t,Gt].map(hm).flat(),$e=[0,1,2,0,2,3].map(Ve=>Yt[Ve]).flat();se.setAttribute("position",new nn(Se,3)),se.setAttribute("uv",new nn($e,2)),se.computeVertexNormals(),Hi(se,E)},zx=function(E,V,J,_t,Gt=[[0,0],[1,0],[.5,1]]){let Yt=new In;Yt.setAttribute("position",new nn([V,J,_t].map(hm).flat(),3)),Yt.setAttribute("uv",new nn(Gt.flat(),2)),Yt.computeVertexNormals(),Hi(Yt,E)},wr=function(E,V,J=1.05){for(let _t=1;_t<E.length;_t++){let Gt=E[_t-1],Yt=E[_t],se=V[_t-1],Se=V[_t];Ri(_c,[Gt[0],se,Gt[1]],[Yt[0],Se,Yt[1]],[Yt[0],Se+J,Yt[1]],[Gt[0],se+J,Gt[1]]);let $e=new wi(1,1,1),Ve=Yt[0]-Gt[0],dn=Yt[1]-Gt[1],wn=Math.hypot(Ve,dn);$e.scale(wn,.035,.05),$e.rotateY(Math.atan2(dn,Ve)),$e.rotateZ(0),$e.translate((Gt[0]+Yt[0])/2,(se+Se)/2+J,-(Gt[1]+Yt[1])/2),Hi($e,la)}},_i=function(E,V,J,_t=Ss){ms(_t,E,V,J,.3,.42,10,.26),qi(_t,E,V+.62,J+.18,.3,.28,.12)},$s=function(E,V,J,_t=.45){ms(ti,E,V,J,.05,.7,6),ms(as,E,V+.7,J,_t,.05,16)},Xr=function(E,V,J,_t=.12,Gt=.35,Yt=1){Mt(es,E-_t/2,E+_t/2,V,V+Gt,J-.02,J+.04*Yt)},y=l.frame,M=y.origin,S=y.u,T=[S[1],-S[0]],D=y.length,B=y.depth,k=y.front,I=-9,$=(E,V)=>[M[0]+S[0]*E+T[0]*V,M[1]+S[1]*E+T[1]*V],q=d(...$(3,k))+.25,X=E=>d(...$(E,k))+.25-q,nt=(E,V)=>ui(...$(E,V))-q;An.o.set(M[0],M[1],S[0],S[1]),An.s.set(0,D,k,B);let Y=xi(M[0],M[1],u.n);Y.position.y=q,Y.rotation.y=Math.atan2(-T[0],-T[1]);let ot=E=>[parseInt(E.slice(1,3),16),parseInt(E.slice(3,5),16),parseInt(E.slice(5,7),16)],Lt=ft(41,9,["#8e8b84","#7d7a73","#9a968d","#6f6d68","#a8a296"],"#c9c5bb",1.6),ct=ft(57,7,["#a8855f","#94765a","#b99c78","#7f6a55","#c2a784","#8c7b6b"],"#efe9dc",2.4),Dt=yi(256,256,(E,V)=>{let J=Oi(9);for(let _t=0;_t<16;_t++){let Gt=J();E.fillStyle=`rgb(${104+Gt*18|0},${70+Gt*12|0},${48+Gt*9|0})`,E.fillRect(_t*16,0,16,V),E.fillStyle="#3b2618",E.fillRect(_t*16+14,0,2,V)}for(let _t=0;_t<2500;_t++)E.fillStyle=`rgba(40,22,12,${J()*.12})`,E.fillRect(J()*V,J()*V,1,6+J()*14)},{repeat:!0}),Wt=yi(256,256,(E,V)=>{let J=Oi(13);for(let _t=0;_t<18;_t++){let Gt=_t*V/18;for(let Yt=-(_t*53%120);Yt<V;Yt+=120+_t*31%60){let se=J();E.fillStyle=`rgb(${120+se*22|0},${80+se*14|0},${60+se*10|0})`,E.fillRect(Yt,Gt,118+_t*31%60,V/18-1.6)}}for(let _t=0;_t<3e3;_t++)E.fillStyle=`rgba(50,28,18,${J()*.1})`,E.fillRect(J()*V,J()*V,10+J()*20,1)},{repeat:!0}),St=yi(256,256,(E,V)=>{let J=Oi(21);E.fillStyle="#5e2716",E.fillRect(0,0,V,V);let _t=V/10,Gt=V/8;for(let Yt=0;Yt<8;Yt++)for(let se=0;se<10;se++){let Se=se*_t,$e=Yt*Gt,Ve=J(),dn=E.createLinearGradient(Se,0,Se+_t,0),wn=[184+Ve*20,86+Ve*16,48+Ve*10];dn.addColorStop(0,`rgb(${wn[0]*.55|0},${wn[1]*.55|0},${wn[2]*.55|0})`),dn.addColorStop(.45,`rgb(${wn[0]|0},${wn[1]|0},${wn[2]|0})`),dn.addColorStop(.62,`rgb(${Math.min(255,wn[0]*1.14)|0},${wn[1]*1.12|0},${wn[2]*1.1|0})`),dn.addColorStop(1,`rgb(${wn[0]*.5|0},${wn[1]*.5|0},${wn[2]*.5|0})`),E.fillStyle=dn,E.fillRect(Se+1,$e+2,_t-2,Gt-2),E.fillStyle="rgba(40,14,6,.55)",E.fillRect(Se,$e,_t,3)}},{repeat:!0}),z=(E,V,J)=>yi(128,128,(_t,Gt)=>{let Yt=Oi(J);_t.fillStyle=E,_t.fillRect(0,0,Gt,Gt);for(let se=0;se<3500;se++)_t.fillStyle=V[Math.floor(Yt()*V.length)],_t.fillRect(Yt()*Gt,Yt()*Gt,1+Yt()*1.5,1+Yt()*1.5)},{repeat:!0}),lt=z("#cdc2ae",["#e6dccb","#a99b86","#bfb09a","#8f8270"],3),yt=z("#565f6b",["#79828d","#3c434c","#8b939c","#4a525c"],4),rt=z("#edebe5",["#f6f4ef","#e2dfd7","#e8e5de"],5),gt=yi(128,128,(E,V)=>{E.fillStyle="#d8d3c7",E.fillRect(0,0,V,V),E.strokeStyle="#b8b2a5",E.lineWidth=2;for(let J=0;J<=V;J+=V/2)E.beginPath(),E.moveTo(J,0),E.lineTo(J,V),E.stroke(),E.beginPath(),E.moveTo(0,J),E.lineTo(V,J),E.stroke()},{repeat:!0}),ut=yi(256,192,(E,V,J)=>{let _t=E.createLinearGradient(0,0,0,J);_t.addColorStop(0,"#ffe2ad"),_t.addColorStop(.55,"#f4bf73"),_t.addColorStop(1,"#c8813e"),E.fillStyle=_t,E.fillRect(0,0,V,J),E.fillStyle="#f7ecd6",E.fillRect(V*.1,J*.62,V*.46,J*.2),E.fillStyle="#8a5a36",E.fillRect(V*.1,J*.52,V*.46,J*.1),E.fillStyle="#fff3d8",E.beginPath(),E.arc(V*.75,J*.34,J*.1,0,Math.PI*2),E.fill(),E.fillStyle="#6d4a30",E.fillRect(V*.72,J*.44,V*.06,J*.4),E.fillStyle="#2a2b2d",E.fillRect(0,0,V,7),E.fillRect(0,J-7,V,7),E.fillRect(0,0,7,J),E.fillRect(V-7,0,7,J),E.fillRect(V/2-3,0,6,J)}),at=(E,V={})=>et({color:E,roughness:.85,side:_n,...V}),Ct=at("#ffffff",{map:rt}),Le=at("#223044"),It=at("#ffffff",{map:Dt,roughness:.75}),oe=at("#ffffff",{map:Lt,roughness:.95}),Pt=at("#ffffff",{map:ct,roughness:.95}),Xt=at("#ffffff",{map:St,roughness:.7}),ge=at("#8a3b21",{roughness:.7}),ye=at("#ffffff",{map:Wt,roughness:.8}),Q=at("#ffffff",{map:lt}),wt=at("#ffffff",{map:yt}),Tt=at("#ffffff",{map:gt}),Ot=at("#a9a99f"),it=at("#c9c4b8"),Ht=at("#2c2e31",{roughness:.5}),he=at("#6e2c1f",{roughness:.6}),te=at("#4a4e52",{roughness:.6}),De=at("#ddd8cc"),en=at("#ebe8e0"),on=at("#8d3c26"),hr=at("#9a6a36"),Bs=at("#56683a"),Xn=at("#3b5a33"),Jn=at("#5b4636"),Pn=at("#bd8e78"),Ss=at("#a9763d"),as=at("#6b4a30"),ti=at("#26282b",{roughness:.45,metalness:.5}),aa=at("#c93a24"),hl=at("#17344d",{roughness:.06,metalness:.45}),_c=et({color:"#cfeee9",transparent:!0,opacity:.26,roughness:.05,metalness:.1,side:_n,depthWrite:!1}),la=at("#8fe0d2",{emissive:"#7fe7d6",emissiveIntensity:.55}),ki=at("#ffb24a",{emissive:"#ff9f2e",emissiveIntensity:2.2}),es=at("#ffdca0",{emissive:"#ffc46b",emissiveIntensity:1.8}),ls=et({map:ut,emissive:"#ffffff",emissiveMap:ut,emissiveIntensity:.8,roughness:.25,side:_n}),Er=new Map,Hi=(E,V)=>{Er.has(V)||Er.set(V,[]),Er.get(V).push(E.index?E.toNonIndexed():E)},hm=([E,V,J])=>[E,V,-J],ca=(E,V,J,_t,Gt,Yt)=>{let se=new rs(J-V,Gt-_t);se.translate((V+J)/2,(_t+Gt)/2,-Yt),Hi(se,E)},vc=(E,V,J,_t,Gt,Yt,se)=>{let Se=new rs(_t-J,Yt-Gt);Se.rotateY(se*Math.PI/2),Se.translate(V,(Gt+Yt)/2,-(J+_t)/2),Hi(Se,E)},ms=(E,V,J,_t,Gt,Yt,se=12,Se=Gt)=>{let $e=new Zi(Se,Gt,Yt,se);$e.translate(V,J+Yt/2,-_t),Hi($e,E)},qi=(E,V,J,_t,Gt,Yt,se)=>{let Se=new Ji(1,10,7);Se.scale(Gt,Yt,se),Se.translate(V,J,-_t),Hi(Se,E)},kx=(E,V,J,_t,Gt=.5)=>{let Yt=Oi(Math.round(E*97+_t*13));for(let se=E+.3;se<V-.1;se+=.55)qi(Yt()<.7?on:hr,se,J+.22,_t+(Yt()-.5)*Gt*.4,.38,.3+Yt()*.12,Gt*.55)},Wr=(E,V,J,_t,Gt,Yt=.55)=>{Mt(en,E,V,J,J+Yt,_t,Gt),kx(E,V,J+Yt,(_t+Gt)/2,Gt-_t)},ha=(E,V,J,_t,Gt,Yt)=>wr([[E,V],[J,_t]],[Gt,Gt],Yt),Kt=4.2,Ue=8.4,ei=.6,Oe=Math.min(X(32)+.45,0),ni=6.5,ai=24.5,vi=27.3,Hx=38,Ye=44.3,ii=36.6,He=3.65,Nn=X(Ye),Mn=Kt+1.4;for(let E=0;E<Ye-1e-6;E+=1){let V=Math.min(Ye,E+1),J=X(E),_t=X(V);Ri(Ot,[E,J,1.2],[V,_t,1.2],[V,_t,k],[E,J,k],[[E/2,.6],[V/2,.6],[V/2,-.4],[E/2,-.4]]),Ri(Ot,[E,I,k],[V,I,k],[V,_t,k],[E,J,k])}Ri(Ot,[0,I,1.2],[0,I,k],[0,X(0),k],[0,X(0),1.2]),Mt(Le,0,ni,I,.38,1,8.5),Mt(Ct,0,ni,.38,3.95,1,8.5,4),Mt(it,-.05,ni+.05,3.95,Kt,.95,8.5),Mt(Q,0,ni,Kt,Kt+.02,1,8.5);for(let E of[1.85,4.65])ca(ls,E-1.1,E+1.1,.95,3,.99),Mt(Ht,E-1.16,E+1.16,.89,.95,.94,1),Mt(Ht,E-1.16,E+1.16,3,3.06,.94,1);Xr(3.25,2.1,.97,.12,.32),Xr(.35,2.1,.97,.12,.32),Xr(ni-.35,2.1,.97,.12,.32),vc(ls,-.01,4.2,6.4,1,2.9,-1),ha(0,1.02,ni,1.02,Kt,1.05),ha(.02,1,.02,8.5,Kt,1.05),ha(ni-.02,1,ni-.02,4.6,Kt,1.05),ms(en,1.5,Kt,2.6,.78,.5,24),qi(on,1.5,Kt+.75,2.6,.62,.36,.62),_i(3.6,Kt,2.2,ti),_i(4.6,Kt,2.5,ti),$s(4.1,Kt,3.2,.3),Mt(oe,ni,ai,I,ei,1.2,4.6,3),Mt(Tt,ni,ai,ei,ei+.04,1.75,4.6),Mt(oe,ni,ai,ei,ei+1.05,1.2,1.75,3),Mt(it,ni-.05,ai,ei+1.05,ei+1.15,1.15,1.8);let Ju=(ai-ni)/5;for(let E=0;E<5;E++){let V=ni+(E+.5)*Ju;ca(ls,V-1.15,V+1.15,ei+.08,ei+2.6,4.52),Mt(Ht,V-1.2,V+1.2,ei+2.6,ei+2.68,4.5,4.56),Mt(Ht,V-.03,V+.03,ei+.08,ei+2.6,4.49,4.53),_i(V-.75,ei,3),_i(V+.75,ei,3),$s(V,ei,2.6,.28),E&&Mt(oe,ni+E*Ju-.2,ni+E*Ju+.2,ei,ei+1.75,1.75,4.5,3)}Mt(Ct,ni,ai,ei,3.9,4.6,10.5,4),Mt(It,ni,ai,ei,3.62,4.52,4.6),Ri(It,[ni,3.85,4.6],[ai,3.85,4.6],[ai,3.62,3],[ni,3.62,3],[[0,0],[9,0],[9,.8],[0,.8]]),Mt(as,ni,ai,3.44,3.64,2.95,3.05),Mt(ki,ni,ai,3.4,3.45,2.98,3.06),Mt(it,ni,ai,3.9,Kt,4.45,10.5);let bc=X(25.9),ju=Math.ceil((Kt-bc)/.165),Vx=(Kt-bc)/ju,Ku=1.3+ju*.28;for(let E=0;E<ju;E++){let V=1.3+E*.28,J=bc+(E+1)*Vx;Mt(De,ai+.4,vi-.4,I,J,V,V+.28),Mt(ki,ai+.4,vi-.4,J-.07,J-.035,V-.02,V+.01),Mt(Ct,ai,ai+.4,I,J+.95,V,V+.28,4),Mt(Ct,vi-.4,vi,I,J+.18,V,V+.28,4)}wr([[vi-.2,1.3],[vi-.2,Ku]],[bc+.18,Kt+.18],.95),Mt(Ct,ai-.3,ai+.4,X(24.6)-.2,ei+2.3,.3,1.3,4),Mt(Ct,vi-.4,vi+.3,X(27.4)-.2,ei+2.3,.3,1.3,4),Mt(it,ai-.35,ai+.45,ei+2.3,ei+2.4,.25,1.35),Mt(it,vi-.45,vi+.35,ei+2.3,ei+2.4,.25,1.35);let ur=[29,30.8],Mc=Math.max(0,Math.ceil((Oe-X(29.9))/.16)),Gx=Mc?(Oe-X(29.9))/Mc:0,Wx=1.2+Mc*.3;Mt(oe,vi,ur[0],I,Oe,1.2,5.6,3),Mt(oe,ur[1],ii,I,Oe,1.2,5.6,3),Mt(oe,ur[0],ur[1],I,Oe,Wx,5.6,3);for(let E=0;E<Mc;E++){let V=1.2+E*.3;Mt(De,ur[0],ur[1],I,X(29.9)+(E+1)*Gx,V,V+.3)}Mt(Tt,vi,ii,Oe,Oe+.04,1.75,5.6),Mt(oe,vi,ur[0],Oe,Oe+.85,1.2,1.7,3),Mt(oe,ur[1],ii-.9,Oe,Oe+.85,1.2,1.7,3),Mt(it,vi,ur[0],Oe+.85,Oe+.95,1.15,1.75),Mt(it,ur[1],ii-.9,Oe+.85,Oe+.95,1.15,1.75),Mt(Ct,vi,Ye,Oe,3.9,5.6,12.5,4),Mt(It,vi,ii,Oe,3.9,5.52,5.6);let Sc=Math.min(3.5,3.6-Oe-.2);for(let[E,V]of[[27.9,31.3],[31.9,35.9]]){ca(ls,E,V,Oe+.05,Oe+Sc,5.5),Mt(Ht,E-.05,V+.05,Oe+Sc,Oe+Sc+.07,5.47,5.53);for(let J=E+(V-E)/3;J<V-.1;J+=(V-E)/3)Mt(Ht,J-.03,J+.03,Oe+.05,Oe+Sc,5.46,5.5)}for(let E of[32.3,33.1,33.9])ms(ti,E,Oe,4.9,.03,.9,5),qi(aa,E,Oe+1.05,4.9,.28,.34,.28);Mt(te,vi,ii,3.9,Kt+.05,5.42,5.6),Mt(ki,vi,ii,3.86,3.9,5.44,5.52),Mt(oe,0,ni,I,Kt,8.5,B,3),Mt(oe,ni,ai,I,Kt,10.5,B,3),Mt(oe,ai,vi,I,Kt,Ku,B,3),Mt(oe,vi,Hx,I,Kt,12.5,B,3),Mt(Q,0,4,Kt,Kt+.03,8.5,14.8);let jn=[4,18.5],an=[5.2,14.2],Zs=7.8,um=2.6,zs=(an[0]+an[1])/2,ks=Zs+um,ul=um/((an[1]-an[0])/2),Un=.6,fl=.35,fm=E=>ks-ul*(E-zs),Eo=zs+(ks-Ue)/ul,pi=[9.9,13.1],gs=[Eo+.2,Eo+3.4],Qu=gs[1]+.2;Wr(ni+.1,jn[1]-.1,Kt,4.5,5.15,.5),Mt(Ct,jn[0],jn[1],Kt,Zs,an[0],an[1],4);for(let E=0;E<4;E++){let V=jn[0]+(E+.5)*(jn[1]-jn[0])/4;ca(ls,V-1.3,V+1.3,Kt+.45,Kt+2.85,an[0]-.02),Mt(he,V-1.42,V+1.42,Kt+.33,Kt+.45,an[0]-.08,an[0]),Mt(he,V-1.42,V+1.42,Kt+2.85,Kt+2.97,an[0]-.08,an[0]),Mt(he,V-1.42,V-1.3,Kt+.45,Kt+2.85,an[0]-.08,an[0]),Mt(he,V+1.3,V+1.42,Kt+.45,Kt+2.85,an[0]-.08,an[0]),Mt(Ht,V-.03,V+.03,Kt+.45,Kt+2.85,an[0]-.06,an[0]-.02),Mt(Ht,V-1.3,V+1.3,Kt+2.2,Kt+2.25,an[0]-.06,an[0]-.02),E<3&&Xr(jn[0]+(E+1)*(jn[1]-jn[0])/4,Kt+1.9,an[0]-.03,.12,.34)}Mt(he,jn[0],jn[1],Zs-.5,Zs-.12,an[0]-.08,an[0]),Mt(ki,jn[0],jn[1],Zs-.12,Zs-.06,an[0]-.12,an[0]-.02),vc(ls,jn[0]-.01,8.6,10.8,Kt+.8,Kt+2.6,-1);{let E=Zs-ul*Un,V=jn[0]-fl,J=jn[1]+fl,_t=(J-V)/2,Gt=Math.hypot(zs-an[0]+Un,ks-E)/2;Ri(Xt,[V,E,an[0]-Un],[J,E,an[0]-Un],[J,ks,zs],[V,ks,zs],[[0,Gt],[_t,Gt],[_t,0],[0,0]]),Ri(Xt,[J,E,an[1]+Un],[V,E,an[1]+Un],[V,ks,zs],[J,ks,zs],[[_t,Gt],[0,Gt],[0,0],[_t,0]]),Ri(ge,[V,E-.14,an[0]-Un],[J,E-.14,an[0]-Un],[J,E,an[0]-Un],[V,E,an[0]-Un]),Ri(ge,[J,E-.14,an[1]+Un],[V,E-.14,an[1]+Un],[V,E,an[1]+Un],[J,E,an[1]+Un]);let Yt=new Zi(.17,.17,J-V+.3,10);Yt.rotateZ(Math.PI/2),Yt.translate((V+J)/2,ks+.06,-zs),Hi(Yt,ge);for(let[se,Se]of[[V-.1,-1],[J+.1,1]]){let $e=new wi(.7,.24,.3);$e.rotateZ(Se*.55),$e.translate(se+Se*.12,ks+.25,-zs),Hi($e,ge)}for(let se of jn){zx(Ct,[se,Zs,an[0]],[se,Zs,an[1]],[se,ks,zs]);for(let[Se,$e]of[[an[0]-Un,zs],[an[1]+Un,zs]]){let Ve=Zs-ul*Un,dn=se===jn[0]?-fl:fl;Ri(ge,[se+dn,Ve,Se],[se+dn,ks,$e],[se+dn,ks+.2,$e],[se+dn,Ve+.2,Se])}for(let Se of[an[0]-Un,an[1]+Un]){let $e=new wi(.28,.5,.28),Ve=se===jn[0]?-1:1;$e.rotateZ(Ve*.5),$e.translate(se+Ve*(fl+.1),Zs-ul*Un+.25,-Se),Hi($e,ge)}}for(let[se,Se,$e]of[[6,10.4,3],[12.6,17,3],[10.4,12.6,1]])for(let Ve=3-$e;Ve<3;Ve++){let dn=Eo-.8*Ve,wn=dn-.8,Rn=fm(wn)+.35;Mt(It,se,Se,fm(dn)-.2,Rn-.05,wn,dn,1),Mt(ye,se-.03,Se+.03,Rn-.06,Rn,wn-.02,dn+.05),Mt(ki,se,Se,Rn-.13,Rn-.08,dn+.01,dn+.05)}for(let se of[8.2,14.8])Xr(se,Ue+.6,Eo+.02,.14,.22);Mt(ye,jn[0],pi[0],Ue-.3,Ue+.03,Eo,an[1]+Un),Mt(ye,pi[1],jn[1],Ue-.3,Ue+.03,Eo,an[1]+Un),Mt(ye,pi[0],pi[1],Ue-.3,Ue+.03,Eo,gs[0]),Mt(hl,pi[0],pi[1],Ue-.6,Ue-.08,gs[0],gs[1]),Mt(it,pi[0]-.2,pi[1]+.2,Ue-.1,Ue+.06,gs[1],gs[1]+.2),Mt(it,pi[0]-.2,pi[0],Ue-.1,Ue+.06,gs[0],gs[1]),Mt(it,pi[1],pi[1]+.2,Ue-.1,Ue+.06,gs[0],gs[1]),Wr(7.4,pi[0]-.3,Ue,gs[1]-.6,gs[1]+.9,.6),Wr(pi[1]+.3,15.6,Ue,gs[1]-.6,gs[1]+.9,.6)}let Es=[35.3,37.3];Mt(Pt,0,pi[0]-.2,Kt,Ue,an[1]+Un,B,3),Mt(Pt,pi[1]+.2,Es[0],Kt,Ue,an[1]+Un,B,3),Mt(Pt,pi[0]-.2,pi[1]+.2,Kt,Ue,Qu,B,3),Mt(Pt,pi[0]-.2,pi[1]+.2,Kt,Ue-.6,an[1]+Un,Qu,3),Mt(Pt,jn[1],20.5,Kt,Ue,12.5,an[1]+Un,3),Mt(Q,0,pi[0]-.2,Ue,Ue+.03,an[1]+Un,B),Mt(Q,pi[1]+.2,Es[0],Ue,Ue+.03,an[1]+Un,B),Mt(Q,pi[0]-.2,pi[1]+.2,Ue,Ue+.03,Qu,B),Mt(Q,jn[1],20.5,Ue,Ue+.03,12.5,an[1]+Un),Mt(ye,15.8,18.3,Ue+.02,Ue+.05,an[1]+Un,B-1),ha(0,an[1]+Un+.02,jn[0],an[1]+Un+.02,Ue,1.05);{for(let J of[-1,1])for(let _t of[-1,1]){let Gt=new wi(.06,2.3,.06);Gt.rotateX(_t*.18),Gt.translate(2.4+J*1,Ue+1.1,-(19.5+_t*.2)),Hi(Gt,ti)}Mt(ti,2.4-1.05,2.4+1.05,Ue+2.2,Ue+2.26,19.5-.05,19.5+.05),Ri(te,[2.4-1.2,Ue+2.35,19.5-.8],[2.4+1.2,Ue+2.35,19.5-.8],[2.4+1.2,Ue+2.1,19.5+.8],[2.4-1.2,Ue+2.1,19.5+.8]),Mt(te,2.4-.8,2.4+.8,Ue+.55,Ue+.7,19.5-.25,19.5+.25)}$s(6.5,Ue,21.5,.45),_i(5.8,Ue,21.5,ti),_i(7.2,Ue,21.5,ti),Mt(ye,jn[1],ai,Kt,Kt+.05,4.6,12.5),Mt(ye,ai,vi,Kt,Kt+.05,Ku,12.5),Mt(ye,vi,Ye,Kt,Kt+.05,5.6,12.5),Mt(ye,ii,Ye,Kt,Kt+.05,He,5.6),ha(jn[1],4.62,ai,4.62,Kt,1.05),wr([[vi,5.62],[ii,5.62],[ii,He+.02],[Ye-.02,He+.02],[Ye-.02,12.5]],[Kt,Kt,Kt,Kt,Kt],1.05);{ms(Jn,21.6,Kt,9.3,.16,1.6,8,.2);let J=new Zi(.09,.13,1.4,6);J.rotateZ(.7),J.translate(21.6+.45,Kt+1.7,-9.3),Hi(J,Jn);for(let[_t,Gt,Yt,se]of[[-.6,1.2,.1,1],[.5,1.7,-.1,1.15],[1.2,2.25,.2,.9],[-.1,2.45,0,.95],[.3,3,.05,.7]])qi(Xn,21.6+_t,Kt+Gt,9.3+Yt,se,.22,se*.8);Mt(Ct,21.6-1.3,21.6+1.3,Kt,Kt+.4,9.3-1.3,9.3+1.3,4),qi(on,21.6+.9,Kt+.55,9.3+.9,.5,.3,.45),qi(hr,21.6-.8,Kt+.55,9.3+.8,.45,.28,.4)}Mt(wt,23.5,33.5,Kt+.03,Kt+.08,9.1,11.2,1.5);for(let E of[25.2,28.6,32])for(let V of[9.4,10.2,11])Mt(Tt,E-.45,E+.45,Kt+.05,Kt+.11,V-.28,V+.28,1);Wr(19,22.8,Kt,11.4,12.3),Wr(24.6,28.4,Kt+.02,11.55,12.3),Wr(30.2,33.8,Kt+.02,11.55,12.3);for(let E of[26.2,31.2])Mt(Pn,E,E+1.7,Kt+.05,Kt+.5,7.25,7.7,1);{let E=new Zi(.62,.72,.1,9);E.translate(28.9,Kt+.72,-7.5),Hi(E,as),ms(as,28.9,Kt+.05,7.5,.18,.67,7)}$s(34.6,Kt+.05,8.2,.4),_i(33.9,Kt+.05,8.2,ti),_i(35.3,Kt+.05,8.2,ti),$s(36.7,Kt+.05,10.2,.4),_i(36,Kt+.05,10.2,ti),_i(37.4,Kt+.05,10.2,ti),$s(41.3,Kt+.05,8.4,.45),_i(40.6,Kt+.05,8.4,ti),_i(42,Kt+.05,8.4,ti),$s(39.2,Kt+.05,5,.4),_i(38.5,Kt+.05,5,ti),_i(39.9,Kt+.05,5,ti);let Yi=[20.5,35],si=[12.5,18],qr=7.6;Mt(Ct,Yi[0],Yi[1],Kt,qr,si[0],si[1],4),Mt(te,Yi[0],Yi[1],Kt,Kt+.14,si[0]-.06,si[0]);for(let[E,V]of[[21.3,23.9],[25.5,28.1],[29.3,33.3]])ca(ls,E,V,Kt+.08,Kt+2.75,si[0]-.02),Mt(Ht,E-.06,V+.06,Kt+2.75,Kt+2.83,si[0]-.07,si[0]),Mt(Ht,E-.06,E,Kt+.08,Kt+2.75,si[0]-.07,si[0]),Mt(Ht,V,V+.06,Kt+.08,Kt+2.75,si[0]-.07,si[0]),Mt(Ht,(E+V)/2-.03,(E+V)/2+.03,Kt+.08,Kt+2.75,si[0]-.06,si[0]-.02);for(let E of[24.7,28.7,34.1])Xr(E,Kt+1.3,si[0]-.03,.06,1.3);Mt(te,Yi[0]-.3,Yi[1]+.3,qr,Ue,si[0]-1,si[1]+.2),Mt(ki,Yi[0]-.3,Yi[1]+.3,qr-.05,qr,si[0]-1,si[0]-.94),Mt(ki,Yi[0]-.3,Yi[0]-.24,qr-.05,qr,si[0]-1,si[1]);for(let E=Yi[0]+1;E<Yi[1];E+=2.4)Mt(es,E-.09,E+.09,qr-.03,qr,si[0]-.62,si[0]-.44);Mt(Q,Yi[0],Yi[1],Ue,Ue+.03,si[0]-1,si[1]);{let E=[[jn[1],12.52],[Yi[0]-.3,12.52]];for(let V=1;V<=8;V++){let J=V/8*Math.PI/2;E.push([Yi[0]-.3+2.2*Math.sin(J),si[0]-.98+1*Math.cos(J)])}E.push([Yi[1]+.3,si[0]-.98]),wr(E,E.map(()=>Ue),1.05)}$s(24,Ue+.03,14.5,.45),_i(23.3,Ue+.03,14.5,ti),_i(24.7,Ue+.03,14.5,ti),$s(30,Ue+.03,15.2,.45),_i(29.3,Ue+.03,15.2,ti),_i(30.7,Ue+.03,15.2,ti);let Xx=at("#34363a",{roughness:.95}),dm=at("#e9e7df",{roughness:.8}),qx=at("#2b3440"),pm=at("#a8a39a",{roughness:.95}),Yx=at("#bdb2a0",{roughness:.95}),$x=at("#ddd6c8",{roughness:.8}),tf=at("#c9cdd1",{roughness:.35,metalness:.12}),ef=at("#1f262c",{roughness:.1,metalness:.3}),nf=at("#18191b"),mm=at("#f2f3f1",{roughness:.4}),Zx=at("#3f7dff",{emissive:"#3d78ff",emissiveIntensity:1.6}),gm=at("#4c3a2c",{roughness:1}),Jx=at("#2e4b2c",{roughness:.95}),xm=at("#3a5b35",{roughness:.95}),jx=at("#4a6c3f",{roughness:.95}),ym=at("#5d5a55",{roughness:.7}),Kx=at("#a8743f",{roughness:.6}),_m=at("#eeebe4"),Qx=at("#6c6a66",{roughness:.9}),ty=at("#5f7a3e",{roughness:1}),ey=at("#b9bbb8",{roughness:.5}),vm=at("#d2311f",{emissive:"#8a150a",emissiveIntensity:.55,roughness:.6}),bm=at("#e67a2c",{emissive:"#8a3a0c",emissiveIntensity:.5,roughness:.6}),ny=at("#e8c74c",{emissive:"#7d6414",emissiveIntensity:.45,roughness:.6}),dl=(E,V,J,_t,Gt=_t)=>{let Yt=new W(V[0],V[1],-V[2]),se=new W(J[0],J[1],-J[2]),Se=se.clone().sub(Yt),$e=Se.length(),Ve=new Zi(Gt,_t,$e,7);Ve.translate(0,$e/2,0),Ve.applyQuaternion(new _s().setFromUnitVectors(new W(0,1,0),Se.normalize())),Ve.translate(Yt.x,Yt.y,Yt.z),Hi(Ve,E)},sf=(E,V=0)=>et({map:E,roughness:.55,emissive:V?"#ffffff":"#000000",emissiveMap:V?E:null,emissiveIntensity:V,side:_n}),rf=(E,V,J,_t,Gt,Yt,{emissive:se=0}={})=>{let Se=new Je(new rs(J-V,Gt-_t),sf(E,se));return Se.position.set((V+J)/2,(_t+Gt)/2,-Yt+.01),Y.add(Se),Se},Mm=(E,V,J,_t,Gt,Yt,{emissive:se=0}={})=>{let Se=new Je(new rs(_t-J,Yt-Gt),sf(E,se));return Se.rotation.y=Math.PI/2,Se.position.set(V,(Gt+Yt)/2,-(J+_t)/2),Y.add(Se),Se},of='"Xingkai SC","STXingkai","Kaiti SC","STKaiti","KaiTi",serif',Ci=E=>X(E)+.03,Ec=Nn+3.3,Hs=Kt-.9,ri=12.5,Vi=19.9,af=Math.max(1,Math.ceil((Oe-Nn)/.165)),Sm=(Oe-Nn)/af,wc=.38,Vs=Ye-af*wc;Mt(Ct,ii,Ye,Oe,3.9,He,5.6,4),Mt(oe,ii,Ye-.42,I,Oe,He,5.6,3),Mt(Pt,ii,Ye-.01,I,Oe+.06,He-.08,He,2),Mt(It,ii,Ye,Oe+.06,3.9,He-.08,He,1),Mt(It,ii-.08,ii,Oe,3.9,He,5.6,1);{let E=Vs+.35,V=Ye-1.35;ca(ls,E,V,Oe+.45,Oe+2.85,He-.1);for(let[J,_t,Gt,Yt]of[[E-.15,V+.15,Oe+.3,Oe+.45],[E-.15,V+.15,Oe+2.85,Oe+3],[E-.15,E,Oe+.3,Oe+3],[V,V+.15,Oe+.3,Oe+3],[(E+V)/2-.05,(E+V)/2+.05,Oe+.45,Oe+2.85]])Mt(Kx,J,_t,Gt,Yt,He-.17,He-.08);Mt(Ht,E-.25,V+.25,Oe+.2,Oe+3.1,He-.1,He-.08);for(let J of[ii+.8,Ye-.6])Mt(es,J-.03,J+.03,Oe+1.2,Oe+2.6,He-.12,He-.08)}vc(ls,ii-.09,He+.35,He+1.45,Oe+.05,Oe+2.55,-1),Mt(Ht,ii-.12,ii-.08,Oe+2.55,Oe+2.65,He+.3,He+1.5),rf(yi(128,72,(E,V,J)=>{E.fillStyle="#1d3f6e",E.fillRect(0,0,V,J),E.fillStyle="#fff",E.font='600 18px "PingFang SC",sans-serif',E.textAlign="center",E.fillText("\u51E4\u5F62\u65B0\u6751",V/2,28),E.font='700 28px "PingFang SC",sans-serif',E.fillText("19",V/2,62)}),Ye-.55,Ye-.2,Oe+.1,Oe+.32,He-.1),Mt(te,ii,Ye,3.9,Kt+.05,He-.35,He),Mt(_m,ii,Ye,3.88,3.9,He-.33,He),Mt(ki,ii,Ye,3.84,3.88,He-.35,He-.3);for(let E=0;E<af;E++){let V=Ye-E*wc,J=V-wc,_t=Nn+(E+1)*Sm;Mt(pm,J,V+.02,I,_t,1.75,He,1),Mt(Ht,J,J+.025,_t-.03,_t+.004,1.75,He)}Mt($x,ii,Vs,Oe,Oe+.04,1.75,He,1),Mt(oe,ii,Vs,I,Oe,1.75,He,3);{let E=J=>J<=Vs?Oe+.9:Nn+(Math.floor((Ye-J)/wc)+1)*Sm+.9,V=Oi(733);for(let J=ii-.9;J<Ye-.01;J+=.62){let _t=Math.min(Ye,J+.6),Gt=E(Math.min(J+.3,Ye-.01))+(V()-.5)*.06;Mt(V()<.5?Yx:pm,J,_t,I,Gt,1.2,1.75,1),Mt(it,J-.01,_t+.01,Gt,Gt+.07,1.18,1.77)}for(let[J,_t]of[[Vs-.8,1],[Vs+.5,.8],[Vs+2.6,1],[Ye-.9,.8]]){let Gt=E(J)+.07;ms(ym,J,Gt,1.48,.16*_t,.32*_t,10,.12*_t),qi(ym,J,Gt+.42*_t,1.48,.13*_t,.15*_t,.13*_t)}}{let E=Vs-1.45;Mt(Ct,E,E+.55,Oe,Oe+1.35,He-.6,He-.05,4),Mt(es,E+.04,E+.51,Oe+1.35,Oe+1.8,He-.56,He-.09),Mt(Ht,E,E+.55,Oe+1.8,Oe+1.86,He-.6,He-.05);for(let V of[.14,.27,.4])Mt(Ht,E+V,E+V+.02,Oe+1.36,Oe+1.79,He-.61,He-.59);Mt(en,E+.65,Vs,Oe,Oe+.4,He-.55,He-.05);for(let V=E+.8;V<Vs-.1;V+=.33)qi(Bs,V,Oe+.72,He-.3,.3,.38,.26);ms(Jn,Vs-.35,Oe+.4,He-.3,.05,1.4,6);for(let[V,J]of[[0,1.9],[.2,1.6],[-.2,1.7]])qi(Bs,Vs-.35+V,Oe+J,He-.3,.35,.45,.3)}Mt(qx,Ye-.4,Ye,I,Nn+1.25,He,12.5),Mt(Ct,Ye-.4,Ye,Nn+1.25,Oe,He,12.5,4),Mt(te,Ye-.35,Ye+.12,3.9,Kt+.05,He,12.5),Mt(ki,Ye+.08,Ye+.13,3.86,3.9,He,12.5),Mm(yi(200,250,(E,V,J)=>{E.fillStyle="#24211e",E.fillRect(0,0,V,J),E.strokeStyle="#4a443c",E.lineWidth=4,E.strokeRect(6,6,V-12,J-12),E.fillStyle="#d8b56a",E.font=`70px ${of}`,E.textAlign="center",E.textBaseline="middle",E.fillText("\u5C45",V*.4,J*.24),E.fillText("\u4E4B",V*.62,J*.5),E.fillText("\u6797",V*.42,J*.76),E.font="10px sans-serif",E.fillText("JU ZHI LIN",V*.24,J*.5)}),Ye+.02,He+.3,He+1.2,Nn+1.75,Nn+2.85),Mt(te,Ye,Ye+.16,Nn+2.95,Nn+3.07,He+.6,He+.9);for(let[E,V]of[[He+2,He+4.2],[He+4.8,He+6.4]]){vc(ls,Ye+.01,E,V,Nn+2.4,Nn+4.7,1);for(let[J,_t,Gt,Yt]of[[E-.06,V+.06,Nn+2.34,Nn+2.4],[E-.06,V+.06,Nn+4.7,Nn+4.76],[E-.06,E,Nn+2.4,Nn+4.7],[V,V+.06,Nn+2.4,Nn+4.7],[(E+V)/2-.03,(E+V)/2+.03,Nn+2.4,Nn+4.7]])Mt(Ht,Ye,Ye+.07,Gt,Yt,J,_t)}for(let E of[He+1.6,He+4.5,He+6.8])Mt(es,Ye,Ye+.05,Nn+2.6,Nn+4.2,E-.03,E+.03);Mt(mm,Ye,Ye+.3,Nn+2.5,Nn+3.05,He+7.3,He+7.95),Mm(yi(96,64,(E,V,J)=>{E.fillStyle="#e9eae7",E.fillRect(0,0,V,J),E.fillStyle="#55585a",E.beginPath(),E.arc(V*.42,J/2,J*.4,0,Math.PI*2),E.fill(),E.strokeStyle="#e9eae7",E.lineWidth=2;for(let _t=4;_t<J*.4;_t+=4)E.beginPath(),E.arc(V*.42,J/2,_t,0,Math.PI*2),E.stroke()}),Ye+.31,He+7.32,He+7.93,Nn+2.52,Nn+3.03),Mt(ey,Ye,Ye+.2,Nn+.85,Nn+1.95,He+7.4,He+8),ms(Ct,Ye+.08,I,He+.1,.055,Kt-I-.3,8);let Em=E=>[(E[0]-M[0])*S[0]+(E[1]-M[1])*S[1],(E[0]-M[0])*T[0]+(E[1]-M[1])*T[1]],iy=E=>{let V=-1e9;for(let J of e.roads)if(!["footway","path","steps","pedestrian"].includes(J.kind))for(let _t=1;_t<J.pts.length;_t++){let Gt=Em(J.pts[_t-1]),Yt=Em(J.pts[_t]);if((Gt[0]-E)*(Yt[0]-E)>0||Gt[0]===Yt[0])continue;let se=Gt[1]+(Yt[1]-Gt[1])*(E-Gt[0])/(Yt[0]-Gt[0]);se>-10&&se<8&&(V=Math.max(V,se+J.width/2))}return V},Tc=E=>Math.max(k,iy(E)-.3);for(let E=Ye;E<D-1e-6;E+=.5){let V=Math.min(D,E+.5),J=Tc(E),_t=Tc(V);Ri(Xx,[E,Ci(E),ri],[V,Ci(V),ri],[V,Ci(V),_t],[E,Ci(E),J],[[E/2,ri/2],[V/2,ri/2],[V/2,_t/2],[E/2,J/2]]),Ri(Ot,[E,I,J],[V,I,_t],[V,Ci(V),_t],[E,Ci(E),J])}Ri(Ot,[D,I,Tc(D)],[D,I,ri],[D,Ci(D),ri],[D,Ci(D),Tc(D)]);let pl=[44.6,47.2,49.8,52.4,55,57.6],ua=ri-5.3,Si=pl[1];for(let E of pl)Ri(dm,[E-.06,Ci(E)+.02,ri-.05],[E+.06,Ci(E)+.02,ri-.05],[E+.06,Ci(E)+.02,ua],[E-.06,Ci(E)+.02,ua]);for(let E=pl[0]-.06;E<pl.at(-1)+.06-1e-6;E+=.5){let V=Math.min(pl.at(-1)+.06,E+.5);Ri(dm,[E,Ci(E)+.02,ua+.06],[V,Ci(V)+.02,ua+.06],[V,Ci(V)+.02,ua-.06],[E,Ci(E)+.02,ua-.06])}{let E=Si+1.3,V=.95,J=ri-.4,_t=J-4.7,Gt=Ci(E);Mt(tf,E-V,E+V,Gt+.34,Gt+1,_t,J),Mt(tf,E-V+.04,E+V-.04,Gt+.5,Gt+.98,_t-.02,_t+.3),Mt(ef,E-V+.1,E+V-.1,Gt+1,Gt+1.56,_t+1.45,J-.5),Mt(tf,E-V+.14,E+V-.14,Gt+1.56,Gt+1.64,_t+1.5,J-.55),Ri(ef,[E-V+.1,Gt+1,_t+.85],[E+V-.1,Gt+1,_t+.85],[E+V-.14,Gt+1.56,_t+1.45],[E-V+.14,Gt+1.56,_t+1.45]),Mt(ki,E-V+.2,E+V-.2,Gt+.84,Gt+.88,_t-.03,_t);for(let se of[E-V+.04,E+V-.04])for(let Se of[_t+.95,J-.95]){let $e=new Zi(.37,.37,.26,16);$e.rotateZ(Math.PI/2),$e.translate(se,Gt+.37,-Se),Hi($e,nf)}let Yt=Ci(Si);Mt(mm,Si-.3,Si+.3,Yt+.45,Yt+1.2,ri-.28,ri),Mt(ef,Si-.1,Si+.1,Yt+.88,Yt+1.06,ri-.3,ri-.28),Mt(Zx,Si-.26,Si-.22,Yt+.52,Yt+1.1,ri-.3,ri-.28),dl(Ct,[Ye,Ci(Ye)+.14,ri-.08],[Si-.3,Yt+.14,ri-.08],.045),dl(nf,[Si+.22,Yt+.52,ri-.3],[Si+.55,Yt+.08,ri-.9],.02),dl(nf,[Si+.55,Yt+.08,ri-.9],[E-V,Gt+.8,J-.7],.02)}let ws=ri+.32,wo=ri+.58;Mt(oe,Ye,D,I,Ec,ri,ws,2.4),Mt(it,Ye,D,Ec,Ec+.08,ri-.05,ws),Mt(oe,Ye,D,Ec,Hs,ws,wo,2.4),Mt(Ct,Ye,D,Hs,Mn+.1,ws,wo,4),Mt(it,Ye,D,Mn+.1,Mn+.18,ws-.04,wo+.04),wr([[38,12.52],[Ye,12.52],[Ye,wo+.02],[D,wo+.02]],[Mn+.1,Mn+.1,Mn+.1,Mn+.1],1.05);{Mt(te,Si-1.85,Si+1.85,Hs+.62,Hs+1.72,ws-.1,ws),rf(yi(512,176,(E,V,J)=>{E.fillStyle="#141414",E.fillRect(0,0,V,J),E.strokeStyle="#3a3a3a",E.lineWidth=6,E.strokeRect(3,3,V-6,J-6),E.fillStyle="#fbfbf6",E.shadowColor="#ffffff",E.shadowBlur=10,E.font=`120px ${of}`,E.textAlign="center",E.textBaseline="middle",E.fillText("\u5C45\u4E4B\u6797",V/2,J/2+6)}),Si-1.75,Si+1.75,Hs+.67,Hs+1.67,ws-.11,{emissive:.9}),Mt(te,Si-2.6,Si+2.6,Hs+.1,Hs+.5,ws-.06,ws),rf(yi(700,52,(E,V,J)=>{E.fillStyle="#101318",E.fillRect(0,0,V,J),E.fillStyle="#f5f7ff",E.shadowColor="#bcd0ff",E.shadowBlur=6,E.font='700 30px "PingFang SC",sans-serif',E.textBaseline="middle",E.fillText("173 5664 8281",18,J/2+1),E.fillStyle="#3a3e46",E.fillRect(262,6,4,J-12),E.fillStyle="#f5f7ff",E.font='700 32px "PingFang SC",sans-serif',E.fillText("\u9690\u4E8E\u5C71\u6797  \u5F52\u4E8E\u81EA\u7136",290,J/2+1)}),Si-2.5,Si+2.5,Hs+.13,Hs+.47,ws-.07,{emissive:1});for(let E of[Si-1.9,Si+1.9])Mt(es,E-.08,E+.08,Hs-.8,Hs-.5,ws-.06,ws)}Mt(oe,38,Ye,I,Mn,12.5,Vi,3),Mt(Ct,38,Ye,Kt,Mn+.1,12.42,12.5,4),Mt(Ct,37.92,38,Kt,Mn+.1,12.5,14.1,4),Mt(oe,Es[0],38,I,Mn,15.3,Vi,3),Mt(Ct,Es[0],38,Kt,Mn+.1,15.22,15.3,4),Mt(Q,Es[0],38,Mn,Mn+.03,15.3,Vi),Mt(Q,38,Ye,Mn,Mn+.03,12.5,Vi),Mt(oe,Ye,D,I,Mn,wo,Vi,3),Mt(Q,Ye,D,Mn,Mn+.03,wo,Vi),wr([[38,14.1],[38,12.52]],[Mn+.1,Mn+.1],1.05),wr([[Es[0],15.32],[37.2,15.32]],[Mn+.1,Mn+.1],1.05),$s(42.2,Mn+.03,13.7,.45),_i(41.5,Mn+.03,13.7,as),_i(42.9,Mn+.03,13.7,as),ms(ti,43.1,Mn+.03,14.9,.03,2.2,6),ms(_m,43.1,Mn+1.2,14.9,.02,1.1,10,.13);for(let[E,V,J]of[[39,40.8,17.2],[45.4,47.2,19.3]])Mt(Pn,E,V,Mn+.03,Mn+.48,J,J+.45,1);$s(51.5,Mn+.03,15.6,.45),_i(50.8,Mn+.03,15.6,as),_i(52.2,Mn+.03,15.6,as),Mt(ye,Es[0]-.3,38,Kt,Kt+.05,12.5,15.3);{let E=Math.max(1,Math.ceil((Mn-Kt)/.16)),V=(Mn-Kt)/E,J=Yt=>[36.4+1.6*(1-Math.cos(Math.PI*Yt/2)),12+2.35*Math.sin(Math.PI*Yt/2)],_t=[[],[]],Gt=[];for(let Yt=0;Yt<E;Yt++){let se=J(Yt/E),Se=J((Yt+1)/E),$e=Kt+(Yt+1)*V,Ve=[(se[0]+Se[0])/2,(se[1]+Se[1])/2],dn=Math.hypot(Se[0]-se[0],Se[1]-se[1]),wn=new wi(1.4,$e-Kt+.3,Math.max(.28,dn));wn.translate(0,-($e-Kt+.3)/2,0),wn.rotateY(Math.atan2(Se[0]-se[0],-(Se[1]-se[1]))),wn.translate(Ve[0],$e,-Ve[1]),Hi(wn,De);let Rn=new wi(1.36,.035,.03);Rn.rotateY(Math.atan2(Se[0]-se[0],-(Se[1]-se[1]))),Rn.translate(se[0],$e-.06,-se[1]),Hi(Rn,ki);let On=-(Se[1]-se[1])/dn,Hn=(Se[0]-se[0])/dn;for(let Ei of[0,1])_t[Ei].push([Ve[0]+(Ei?1:-1)*.72*On,Ve[1]+(Ei?1:-1)*.72*Hn]);Gt.push($e)}for(let Yt of[0,1])wr(_t[Yt],Gt.map(se=>se+.05),1)}for(let[E,V,J]of[[35.55,13,.7],[35.75,14.2,.9],[36.2,15,.55]])qi(Qx,E,Kt+J*.5,V,J,J*.7,J*.8);Mt(ty,Es[0]-.3,36.2,Kt+.05,Kt+.08,12.6,15.2),ms(Jn,35.5,Kt,14.8,.06,1.6,6),qi(on,35.5,Kt+1.9,14.8,.55,.6,.5);{let E=Math.max(1,Math.ceil((Ue-Mn)/.165)),V=(Ue-Mn)/E,J=.28,_t=Es[0]+E*J;for(let Gt=0;Gt<E;Gt++){let Yt=_t-Gt*J,se=Yt-J,Se=Mn+(Gt+1)*V;Mt(De,se,Yt,Mn,Se,18.45,Vi-.02,1),Mt(ki,se-.01,se+.01,Se-.07,Se-.04,18.47,Vi-.05)}wr([[_t,18.43],[Es[0],18.43]],[Mn+.05,Ue+.05],1)}Mt(Pt,Es[0],D,I,Ue,Vi,B,3),Mt(Q,Es[0],D,Ue,Ue+.03,Vi,B),ha(Es[0],Vi+.02,D,Vi+.02,Ue,1.05),Wr(37.5,43.9,Ue,Vi+.4,Vi+1.3),Wr(47.7,56,Ue,Vi+.4,Vi+1.3),Xr(45.5,Mn+2.6,Vi-.03,.22,.4);{let J=Oi(1771),_t=17,Gt=Ue;ms(Pt,45.8,Gt,21.3,1.1,.35,20),dl(gm,[45.8,Gt,21.3],[45.8+.35,Gt+_t*.86,21.3-.25],.55,.16);let Yt=[[4.8,5.4],[6.6,6],[8.4,5.6],[10.2,4.9],[11.9,4.1],[13.5,3.1],[15,2.1],[16.3,1.1]],se=[];for(let[Ve,dn]of Yt){let wn=Math.max(3,Math.round(dn*1.7)),Rn=45.8+Ve*.02,On=21.3-Ve*.015;for(let Hn=0;Hn<wn*2;Hn++){let Ei=Hn/(wn*2)*Math.PI*2+J()*.9,Ts=dn*(.25+.6*J()),As=Rn+Math.cos(Ei)*Ts,Gs=On+Math.sin(Ei)*Ts*.9,Yr=Gt+Ve+(J()-.3)*.9,cs=dn*(.22+.16*J())+.55;qi(J()<.35?Jx:xm,As,Yr,Gs,cs,.75+.55*J(),cs*(.85+.3*J())),J()<.5&&qi(jx,As+(J()-.5)*.8,Yr+.55,Gs+(J()-.5)*.8,cs*.6,.45+.3*J(),cs*.55),Ve<12&&Hn%2&&dl(gm,[Rn,Yr-.3,On],[Rn+(As-Rn)*.8,Yr-.1,On+(Gs-On)*.8],.12,.06),Ve<9&&Hn%2&&se.push([As-Math.cos(Ei)*.6,Yr-.55,Gs-Math.sin(Ei)*.6])}qi(xm,Rn,Gt+Ve+.35,On,dn*.4,.8,dn*.4)}let Se=[vm,bm,ny,vm,bm];for(let[Ve,dn,wn]of se)for(let Rn=0,On=3+Math.floor(J()*3);Rn<On;Rn++){let Hn=.24+.06*J();qi(Se[Math.floor(J()*Se.length)],Ve,dn-.35-Rn*.62,wn,Hn,Hn*.88,Hn)}let $e=new Je(new rs(.5,2.2),sf(yi(96,420,(Ve,dn,wn)=>{Ve.fillStyle="#f3efe6",Ve.fillRect(0,0,dn,wn),Ve.fillStyle="#1b1b1b",Ve.font=`62px ${of}`,Ve.textAlign="center",Ve.textBaseline="middle",[..."\u65E0\u4E8B\u5C0F\u795E\u4ED9"].forEach((Rn,On)=>Ve.fillText(Rn,dn/2,48+On*80))})));$e.position.set(45.8+2.3,Gt+3.4,-(21.3-2.4)),$e.rotation.y=1.2,Y.add($e)}Mt(en,13.5,27,Ue,Ue+.45,B-1.3,B-.25);for(let E=13.8;E<26.8;E+=.62)qi(Bs,E,Ue+.95,B-.78,.42,.55,.42);for(let E of[16,16.9,17.8,18.7])_i(E,Ue+.03,B-2.1,as);Mt(It,5,27,Ue,12.6,B-.22,B,1),Mt(te,5,27,12.6,12.72,B-.3,B);for(let E=6.5;E<27;E+=3)Xr(E,10.7,B-.25,.22,.42);let wm={left:E=>E<1?X(0):E<an[1]+Un?Kt:Ue,right:E=>E<ri?Ci(D):E<Vi?Mn:Ue,back:()=>Ue},lf=(E,V,J,_t)=>{for(let Gt=1;Gt<V.length;Gt++){let[Yt,se]=[V[Gt-1],V[Gt]],Se=J(Yt),$e=J(se),Ve=nt(Yt[0],Yt[1]),dn=nt(se[0],se[1]);if(Math.max(Ve-Se,dn-$e)<.05)continue;let wn=[Yt[0],Math.min(Se,Ve)-.3,Yt[1]],Rn=[se[0],Math.min($e,dn)-.3,se[1]],On=[se[0],Math.max($e,dn)+.15,se[1]],Hn=[Yt[0],Math.max(Se,Ve)+.15,Yt[1]],Ei=Math.hypot(se[0]-Yt[0],se[1]-Yt[1]),Ts=[[0,wn[1]/3],[Ei/3,Rn[1]/3],[Ei/3,On[1]/3],[0,Hn[1]/3]];_t>0?Ri(E,wn,Rn,On,Hn,Ts):Ri(E,Rn,wn,Hn,On,Ts);let As=-(se[1]-Yt[1])/Ei*.2,Gs=(se[0]-Yt[0])/Ei*.2;Ri(it,[Yt[0]-As,Hn[1],Yt[1]-Gs],[se[0]-As,On[1],se[1]-Gs],[se[0]+As,On[1],se[1]+Gs],[Yt[0]+As,Hn[1],Yt[1]+Gs])}},cf=(E,V,J=Math.ceil(Math.hypot(V[0]-E[0],V[1]-E[1])/1.25))=>[...Array(J+1)].map((_t,Gt)=>[E[0]+(V[0]-E[0])*Gt/J,E[1]+(V[1]-E[1])*Gt/J]);lf(Pt,cf([0,k],[0,B]),E=>wm.left(E[1]),1),lf(oe,cf([D,k],[D,B]),E=>wm.right(E[1]),-1),lf(Pt,cf([0,B],[D,B]),()=>Ue,1);for(let[E,V]of Er){let J=0;for(let Ve of V)J+=Ve.attributes.position.count;let _t=new Float32Array(J*3),Gt=new Float32Array(J*3),Yt=new Float32Array(J*2),se=0;for(let Ve of V)_t.set(Ve.attributes.position.array,se*3),Gt.set(Ve.attributes.normal.array,se*3),Ve.attributes.uv&&Yt.set(Ve.attributes.uv.array,se*2),se+=Ve.attributes.position.count;let Se=new In;Se.setAttribute("position",new Kn(_t,3)),Se.setAttribute("normal",new Kn(Gt,3)),Se.setAttribute("uv",new Kn(Yt,2)),Se.computeBoundingSphere();let $e=new Je(Se,E);$e.castShadow=!E.transparent&&E!==ki&&E!==es,$e.receiveShadow=!E.transparent,Y.add($e)}{let E=new Ln,V=et({color:"#c3302a",emissive:"#8f160f",emissiveIntensity:.55,roughness:.35}),J=new Je(new Ji(1.5,24,16),V),_t=new Je(new lo(1.32,3.2,24),V),Gt=new Je(new Ji(.62,16,12),et({color:"#fff4dc",emissive:"#ffe3a8",emissiveIntensity:.6}));_t.rotation.x=Math.PI,_t.position.y=1.6,J.position.y=3.9,Gt.position.set(0,3.9,1.2),E.add(_t,J,Gt);let Yt=$(25,11);E.position.set(Yt[0],q+15.5,Yt[1]),E.userData={base:q+15.5,head:5.4},ee.add(E),po=E}Is.set(u.n,q+15.5+5.4),u.modelNote="\u4E09\u7EF4\u6A21\u578B\u6309\u4E1A\u4E3B\u63D0\u4F9B\u7684\u5B9E\u62CD\u7167\u7247\u548C\u822A\u62CD\u56FE\u5EFA\u9020\uFF1A\u4E00\u5C42\u767D\u8272\u8F6C\u89D2\u623F\u3001\u4E94\u95F4\u5E26\u77F3\u5899\u5C0F\u9662\u7684\u5BA2\u623F\u3001\u706F\u5149\u76F4\u68AF\u4E0E\u73BB\u7483\u95E8\u5927\u5802\uFF1B\u4E1C\u5934\u8336\u5BA4\u4E34\u8DEF\u4E00\u9762\u4E3A\u77F3\u6750\u52D2\u811A\u3001\u6728\u9970\u9762\u548C\u6728\u6846\u5927\u7A97\uFF0C\u5165\u6237\u77F3\u9636\u6CBF\u8336\u5BA4\u5411\u897F\u4E0A\u5230\u524D\u9662\uFF0C\u5916\u4FA7\u662F\u5927\u5757\u82B1\u5C97\u5CA9\u6321\u5899\u548C\u5C0F\u77F3\u50E7\u50CF\uFF1B\u8336\u5BA4\u4E1C\u5C71\u5899\u767D\u5899\u6DF1\u84DD\u52D2\u811A\uFF0C\u6302\u201C\u5C45\u4E4B\u6797\u201D\u7AD6\u533E\uFF0C\u9762\u671D\u505C\u8F66\u573A\uFF1B\u505C\u8F66\u573A\u671D\u5357\uFF0C\u4E00\u6392\u8F66\u4F4D\u5782\u76F4\u4E8E\u5317\u4FA7\u4E24\u7EA7\u6BDB\u77F3\u6321\u5899\uFF0C\u8F66\u5934\u671D\u5357\uFF0C\u5145\u7535\u6869\u6302\u5728\u6321\u5899\u4E0A\u3001\u6B63\u4E0A\u65B9\u662F\u53D1\u5149\u62DB\u724C\u201C\u5C45\u4E4B\u6797\u201D\u548C\u201C173 5664 8281\u3000\u9690\u4E8E\u5C71\u6797 \u5F52\u4E8E\u81EA\u7136\u201D\uFF1B\u6321\u5899\u4E0A\u65B9\u662F\u6709\u684C\u6905\u7684\u5E73\u53F0\uFF0C\u7531\u4E8C\u5C42\u6728\u5E73\u53F0\u7ECF\u5F27\u5F62\u706F\u5149\u697C\u68AF\u4E0A\u53BB\uFF0C\u518D\u6CBF\u77F3\u5899\u76F4\u68AF\u4E0A\u5230\u4E09\u5C42\uFF0C\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u957F\u5728\u4E09\u5C42\uFF1B\u4E8C\u5C42\u7EA2\u9676\u74E6\u5761\u9876\u5BA2\u623F\u548C\u5E73\u9876\u767D\u8272\u697C\uFF0C\u524D\u6709\u7F57\u6C49\u677E\u3001\u767D\u8272\u82B1\u6C60\u3001\u783E\u77F3\u6C40\u6B65\u4E0E\u6728\u5E73\u53F0\uFF1B\u4E09\u5C42\u5C4B\u9876\u9732\u53F0\u6709\u74E6\u5C4B\u9762\u4E0A\u7684\u6728\u8D28\u9636\u68AF\u5EA7\u3001\u6C34\u666F\u6C60\u548C\u6728\u683C\u6805\u6321\u5899\u58C1\u706F\u3002\u5C3A\u5BF8\u6309\u7167\u7247\u6BD4\u4F8B\u4F30\u8BA1\u3002"}}{let l=e.buildings.find(u=>u.osmId===541482372);if(l){let u=xi(...l.rectCenter,"\u767E\u5C81\u5BAB");u.position.y=l.base,u.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let y=l.width,M=l.depth,S=new kt,T=[[-y/2-1,-M/2-1],[y/2+1,-M/2-1],[y/2+1,M/2+1],[-y/2-1,M/2+1]],D=[[-y*.14,-M*.2],[y*.14,-M*.2],[y*.14,M*.2],[-y*.14,M*.2]],B=T.map((X,nt)=>[(X[0]+D[nt][0])*.5,(X[1]+D[nt][1])*.5]),k=(X,nt)=>[X[0],nt,X[1]],I=l.wallHeight+.4,$=I+3.1;for(let X=0;X<4;X++){let nt=(X+1)%4;S.quad(k(T[X],I),k(T[nt],I),k(B[nt],$),k(B[X],$)),S.quad(k(B[X],$),k(B[nt],$),k(D[nt],I),k(D[X],I)),ae(u,[k(B[X],$+.08),k(B[nt],$+.08)],"#4e564c")}S.mesh(Et("#7b8da2",{map:bt,side:_n}),u);let q=new kt;for(let X=0;X<4;X++){let nt=(X+1)%4;q.quad(k(D[X],I-4),k(D[nt],I-4),k(D[nt],I),k(D[X],I),"#c7c4b4")}q.mesh(Et("#ffffff",{vertexColors:!0,side:_n}),u),ne(u,0,I-4,0,y*.28,.15,M*.4,F);for(let X of[-1,1])for(let nt=1;nt<5;nt++)ne(u,0,nt*3,X*(M/2+.24),y,.2,.6,F)}}function P1(l,{double:u=!1,roofCol:y="#f0b52e",wallCol:M="#f2b33a"}={}){let S=xi(...l.rectCenter,l.name||l.precinct||l.templeGuess||"\u5BFA\u9662");S.userData.buildingId=l.id,S.position.y=l.base,S.rotation.y=Math.atan2(-l.axis[1],l.axis[0]);let T=Math.cos(S.rotation.y),D=Math.sin(S.rotation.y),B=(It,oe)=>[l.rectCenter[0]+It*T+oe*D,l.rectCenter[1]-It*D+oe*T],k=l.width/2,I=l.depth/2,$=Math.max(l.wallHeight,u?11:7.5),q=new kt,X=new kt,nt=new kt,Y=new kt,ot=0;for(let[It,oe]of[[-k,-I],[k,-I],[k,I],[-k,I],[0,I],[0,-I]])ot=Math.min(ot,d(...B(It*1.1,oe*1.1))-l.base);let ft=.9;En(q,-k-.6,k+.6,ot-.5,ft,-I-.6,I+.6,"#d8d0bc"),En(q,-k-.75,k+.75,ft-.12,ft+.05,-I-.75,I+.75,"#c4bba5");for(let It=0;It<4;It++)En(q,-3.2,3.2,ot-.5,ft-It*.22,I+.6+It*.38,I+.98+It*.38,"#d2cab5");let Lt=1.9,ct=k-Lt,Dt=I-Lt,Wt=u?$*.56:$*.86;En(X,-ct,ct,ft,Wt,-Dt,Dt,M);let St="#b8332a",z=(It,oe,Pt,Xt)=>En(X,It-.28,It+.28,Pt,Xt,oe-.28,oe+.28,St),lt=Math.max(2,Math.round(2*k/3.4)),yt=Math.max(2,Math.round(2*I/3.4));for(let It=0;It<=lt;It++){let oe=-k+.5+It*(2*k-1)/lt;z(oe,-I+.5,ft,Wt),z(oe,I-.5,ft,Wt)}for(let It=1;It<yt;It++){let oe=-I+.5+It*(2*I-1)/yt;z(-k+.5,oe,ft,Wt),z(k-.5,oe,ft,Wt)}let rt=(It,oe,Pt,Xt,ge)=>{En(Y,It,oe,ge-.75,ge,Pt,Xt,"#2f6f6c"),En(Y,It-.01,oe+.01,ge-.85,ge-.75,Pt-.01,Xt+.01,"#e2b64a")};rt(-k+.2,k-.2,-I+.2,-I+.75,Wt),rt(-k+.2,k-.2,I-.75,I-.2,Wt),rt(-k+.2,-k+.75,-I+.2,I-.2,Wt),rt(k-.75,k-.2,-I+.2,I-.2,Wt);let gt=Math.max(3,Math.min(7,Math.round(2*ct/3.4)|1)),ut=2*ct/gt;for(let It=0;It<gt;It++){let oe=-ct+It*ut+.25,Pt=-ct+(It+1)*ut-.25;En(Y,oe,Pt,ft+.1,Math.min(Wt-1,ft+4.2),Dt,Dt+.08,"#8e2a20");for(let Xt=1;Xt<4;Xt++){let ge=ft+.1+Xt*(Math.min(Wt-1,ft+4.2)-ft-.1)/4;En(Y,oe,Pt,ge-.04,ge+.04,Dt+.08,Dt+.12,"#d9ad4c")}En(Y,(oe+Pt)/2-.04,(oe+Pt)/2+.04,ft+.1,Math.min(Wt-1,ft+4.2),Dt+.08,Dt+.12,"#d9ad4c")}function at(It,oe,Pt,Xt,ge,ye=1.5){let Q=Pt+Xt*.48,wt=Pt+Xt,Tt=Math.max(1,It-oe*.62),Ot=oe*.5,it=10,Ht=te=>ye*Math.pow(te,3),he=(te,De)=>[te,Pt+Ht(Math.max(Math.abs(te)/It,Math.abs(De)/oe)),De];for(let te of[-1,1])for(let De=0;De<it;De++){let en=-1+2*De/it,on=-1+2*(De+1)/it;nt.quad(he(en*It,te*oe),he(on*It,te*oe),[on*Tt,Q,te*Ot],[en*Tt,Q,te*Ot],ge)}for(let te of[-1,1])for(let De=0;De<it;De++){let en=-1+2*De/it,on=-1+2*(De+1)/it;nt.quad(he(te*It,en*oe),he(te*It,on*oe),[te*Tt,Q,on*Ot],[te*Tt,Q,en*Ot],ge)}for(let te of[-1,1])nt.quad([-Tt,Q,te*Ot],[Tt,Q,te*Ot],[Tt+.15,wt,0],[-Tt-.15,wt,0],ge);for(let te of[-1,1])X.tri([te*Tt,Q,-Ot],[te*Tt,Q,Ot],[te*Tt,wt,0],St);En(Y,-Tt-.4,Tt+.4,wt-.15,wt+.55,-.32,.32,Ys(ge,-.18));for(let te of[-1,1])En(Y,te*(Tt+.1)-.35,te*(Tt+.1)+.35,wt,wt+1.7,-.3,.3,"#c9952e"),En(Y,te*(Tt+.1)-(te>0?.9:-.5),te*(Tt+.1)+(te>0?-.5:.9),wt+1.2,wt+1.7,-.26,.26,"#c9952e");for(let[te,De]of[[-1,-1],[1,-1],[1,1],[-1,1]])En(Y,te*It-.18,te*It+.18,Pt+ye-.05,Pt+ye+.45,De*oe-.18,De*oe+.18,Ys(ge,-.22))}let Ct=y,Le=Math.max(l.roofRise||0,I*.55,3.5);if(u){let It=ct-.2,oe=Dt-.2;En(X,-It,It,Wt,$,-oe,oe,M);for(let Ot=0;Ot<=lt;Ot++){let it=-It+Ot*2*It/lt;En(X,it-.22,it+.22,Wt+1.4,$,oe,oe+.06,St),En(X,it-.22,it+.22,Wt+1.4,$,-oe-.06,-oe,St)}let Pt=k+1.3,Xt=I+1.3,ge=Wt+.2,ye=ge+1.9,Q=10,wt=Ot=>1.1*Math.pow(Ot,3),Tt=(Ot,it)=>[Ot,ge+wt(Math.max(Math.abs(Ot)/Pt,Math.abs(it)/Xt)),it];for(let Ot of[-1,1])for(let it=0;it<Q;it++){let Ht=-1+2*it/Q,he=-1+2*(it+1)/Q;nt.quad(Tt(Ht*Pt,Ot*Xt),Tt(he*Pt,Ot*Xt),[he*It,ye,Ot*oe],[Ht*It,ye,Ot*oe],Ct)}for(let Ot of[-1,1])for(let it=0;it<Q;it++){let Ht=-1+2*it/Q,he=-1+2*(it+1)/Q;nt.quad(Tt(Ot*Pt,Ht*Xt),Tt(Ot*Pt,he*Xt),[Ot*It,ye,he*oe],[Ot*It,ye,Ht*oe],Ct)}rt(-It,It,oe,oe+.1,$),rt(-It,It,-oe-.1,-oe,$),at(It+1.6,oe+1.6,$,Le,Ct,1.6)}else at(k+1.4,I+1.4,Wt+.15,Le,Ct,1.5);q.mesh(Et("#ffffff",{vertexColors:!0}),S),X.mesh(Et("#ffffff",{vertexColors:!0,map:dt,side:_n}),S),nt.mesh(Et("#ffffff",{vertexColors:!0,map:bt,side:_n}),S),Y.mesh(Et("#ffffff",{vertexColors:!0,side:_n}),S)}for(let l of kn){let u=e.buildings.find(y=>y.osmId===l);if(u){let y=u.ring,M=u.base-.4,S=3.9,T=u.base+S,D=new kt,B=new kt,k=0;y.forEach((gt,ut)=>{let at=y[(ut+1)%y.length];k+=gt[0]*at[1]-at[0]*gt[1]});for(let gt=0;gt<y.length;gt++){let ut=y[gt],at=y[(gt+1)%y.length],Ct=Math.hypot(at[0]-ut[0],at[1]-ut[1]);D.quad([ut[0],M,ut[1]],[at[0],M,at[1]],[at[0],T,at[1]],[ut[0],T,ut[1]],"#f6f7f5",[[0,M/.6],[Ct/.6,M/.6],[Ct/.6,T/.6],[0,T/.6]]);let Le=(k>0?1:-1)*(at[1]-ut[1])/Ct*.03,It=(k>0?-1:1)*(at[0]-ut[0])/Ct*.03;D.quad([ut[0]+Le,M,ut[1]+It],[at[0]+Le,M,at[1]+It],[at[0]+Le,u.base+1.1,at[1]+It],[ut[0]+Le,u.base+1.1,ut[1]+It],"#9aa2a6",[[0,0],[Ct/.6,0],[Ct/.6,1.5/.6],[0,1.5/.6]]);let oe=Le*12,Pt=It*12;B.quad([ut[0]+oe,T,ut[1]+Pt],[at[0]+oe,T,at[1]+Pt],[at[0]+oe,T+.45,at[1]+Pt],[ut[0]+oe,T+.45,ut[1]+Pt],"#6f7a80")}let I=new kt;for(let gt of nr.triangulateShape(y.map(ut=>new ue(ut[0],ut[1])),[]))I.tri(...gt.map(ut=>[y[ut][0],T+.3,y[ut][1]]),"#b9bec0");let $=y[u.front],q=y[(u.front+1)%y.length],X=Math.hypot(q[0]-$[0],q[1]-$[1]),nt=(q[0]-$[0])/X,Y=(q[1]-$[1])/X,ot=(k>0?1:-1)*Y,ft=(k>0?-1:1)*nt,Lt=document.createElement("canvas");Lt.width=1024,Lt.height=256;let ct=Lt.getContext("2d");ct.fillStyle="#1f5fae",ct.fillRect(0,0,1024,128),ct.fillStyle="#fff",ct.font='bold 84px "PingFang SC","Noto Sans SC",sans-serif',ct.textAlign="center",ct.textBaseline="middle",ct.fillText("\u516C\u5171\u5395\u6240  WC",512,68);let Dt=(gt,ut,at)=>{ct.fillStyle=ut,ct.fillRect(gt,128,128,128),ct.fillStyle="#fff",ct.beginPath(),ct.arc(gt+64,158,14,0,7),ct.fill(),at?(ct.beginPath(),ct.moveTo(gt+64,174),ct.lineTo(gt+92,224),ct.lineTo(gt+36,224),ct.fill(),ct.fillRect(gt+52,224,8,22),ct.fillRect(gt+68,224,8,22)):(ct.fillRect(gt+48,174,32,46),ct.fillRect(gt+50,220,11,28),ct.fillRect(gt+67,220,11,28))};Dt(0,"#1f5fae",!1),Dt(128,"#d0342c",!0),ct.font='bold 92px "PingFang SC",sans-serif',ct.fillStyle="#1f5fae",ct.fillText("\u7537",320,194),ct.fillStyle="#d0342c",ct.fillText("\u5973",448,194);let Wt=new os(Lt);Wt.colorSpace=Vn,Wt.anisotropy=8;let St=new kt,z=(gt,ut,at,Ct,Le,It,oe,Pt)=>{let Xt=$[0]+nt*ut+ot*It,ge=$[1]+Y*ut+ft*It;gt.quad([Xt-nt*Ct/2,at,ge-Y*Ct/2],[Xt+nt*Ct/2,at,ge+Y*Ct/2],[Xt+nt*Ct/2,at+Le,ge+Y*Ct/2],[Xt-nt*Ct/2,at+Le,ge-Y*Ct/2],oe,Pt)},lt=Math.min(X*.7,7.5);z(St,X/2,u.base+2.75,lt,lt/8,.08,"#ffffff",[[0,.5],[1,.5],[1,1],[0,1]]);for(let[gt,ut]of[[0,.27],[1,.73]]){let at=X*ut;z(B,at,u.base,1.5,2.35,.06,"#2f3a40"),z(B,at,u.base,1.7,.12,.07,"#e9ece9"),z(B,at-.85,u.base,.12,2.47,.07,"#e9ece9"),z(B,at+.85,u.base,.12,2.47,.07,"#e9ece9"),z(St,at+(gt?-1.35:1.35),u.base+1.45,.62,.62,.09,"#ffffff",[[gt*.125,0],[gt*.125+.125,0],[gt*.125+.125,.5],[gt*.125,.5]])}z(St,X*.27,u.base+2.42,.5,.25,.09,"#ffffff",[[.25,.08],[.375,.08],[.375,.42],[.25,.42]]),z(St,X*.73,u.base+2.42,.5,.25,.09,"#ffffff",[[.375,.08],[.5,.08],[.5,.42],[.375,.42]]);let yt=(()=>{let gt=document.createElement("canvas");gt.width=gt.height=64;let ut=gt.getContext("2d");ut.fillStyle="#fff",ut.fillRect(0,0,64,64),ut.fillStyle="#c9cfd2",ut.fillRect(0,0,64,3),ut.fillRect(0,0,3,64);let at=new os(gt);return at.wrapS=at.wrapT=oo,at.colorSpace=Vn,at})(),rt=new Ln;rt.userData.placeId=gl(Object.keys(Ls).find(gt=>Ls[gt]===l)),Jt.add(rt),un.push(rt),D.mesh(Et("#ffffff",{vertexColors:!0,map:yt,side:_n}),rt),B.mesh(Et("#ffffff",{vertexColors:!0,side:_n}),rt),I.mesh(Et("#ffffff",{vertexColors:!0,side:_n}),rt),St.mesh(new ds({map:Wt,toneMapped:!1,side:_n,polygonOffset:!0,polygonOffsetFactor:-2}),rt)}}{let y=ui(-1372,-25),M=new Ln;M.position.set(-1372,y,-25),M.rotation.y=Math.atan2(10,-37),M.userData.placeId=gl("\u864E\u5F62\u5C71\u8F66\u7AD9"),Jt.add(M),un.push(M);let S=3,T=2.2,D=3.3,B=Et("#f6f4ee"),k=Et("#2a62c9"),I=Et("#33424a");ne(M,0,-.6,0,S*2+.6,.6,T*2+.6,Et("#c9c3b3")),ne(M,0,0,0,S*2,D,T*2,B),ne(M,0,D,0,S*2+.8,.35,T*2+.8,Et("#d8dcdc")),ne(M,0,D-.9,T+.03,S*2+.1,.75,.12,k),ne(M,-.9,.95,T+.02,1.6,1.15,.08,Et("#7fa4b5")),ne(M,-.9,.9,T+.2,1.9,.08,.4,I),ne(M,1.25,0,T+.02,1,2.2,.08,I);let $=document.createElement("canvas");$.width=512,$.height=96;let q=$.getContext("2d");q.fillStyle="#2a62c9",q.fillRect(0,0,512,96),q.fillStyle="#fff",q.font='bold 64px "PingFang SC","Noto Sans SC",sans-serif',q.textAlign="center",q.textBaseline="middle",q.fillText("\u552E \u7968 \u5904",256,52);let X=new os($);X.colorSpace=Vn;let nt=new Je(new rs(S*2-.4,.62),new ds({map:X,toneMapped:!1}));nt.position.set(0,D-.52,T+.1),M.add(nt)}for(let l of bn){let u=l.area>=600,y=l.osmId===609990009?"#D9A93A":l.roofColor;P1(l,{double:u,roofCol:xt[y]||y,wallCol:Rt[l.wallColor]||l.wallColor||"#f2b33a"})}{let l=e.buildings.find(u=>u.name==="\u4E07\u4F5B\u5854");if(l){let u=xi(...l.center,"\u4E07\u4F5B\u5854");u.position.y=l.base;for(let y=0;y<7;y++){let M=6.2-y*.51;Be(u,0,y*4.3,0,M,3.5,pt);let S=new lo(M+1.4,1.4,8),T=new Je(S,pt);T.position.y=y*4.3+4,u.add(T)}Be(u,0,30,0,.36,3,pt)}}function L1(l,u=2){let y=l;for(let M=0;M<u&&y.length>2;M++){let S=[y[0]];for(let T=1;T<y.length;T++){let D=y[T-1],B=y[T];S.push([D[0]*.75+B[0]*.25,D[1]*.75+B[1]*.25],[D[0]*.25+B[0]*.75,D[1]*.25+B[1]*.75])}S.push(y.at(-1)),y=S}return y}function I1(l,u){let y=0,M=[];for(let k=1;k<l.length;k++){let I=Math.hypot(l[k][0]-l[k-1][0],l[k][1]-l[k-1][1]);M.push(I),y+=I}let S=Math.max(1,Math.round(y/u)),T=[l[0]],D=0,B=0;for(let k=1;k<S;k++){let I=y*k/S;for(;D<M.length-1&&B+M[D]<I;)B+=M[D],D++;let $=M[D]?(I-B)/M[D]:0,q=l[D],X=l[D+1];T.push([q[0]+(X[0]-q[0])*$,q[1]+(X[1]-q[1])*$])}return T.push(l.at(-1)),T}let Gl=new Map,Wl=8,D1=(l,u)=>Math.floor(l/Wl)+","+Math.floor(u/Wl);function mo(l,u,y,M=-1,S=!1){let T=null,D=y,B=Math.floor(l/Wl),k=Math.floor(u/Wl);for(let I=-1;I<=1;I++)for(let $=-1;$<=1;$++)for(let q of Gl.get(B+I+","+(k+$))||[]){if(q[7]===M)continue;let X=q[2]-q[0],nt=q[3]-q[1],Y=X*X+nt*nt||1,ot=ci(((l-q[0])*X+(u-q[1])*nt)/Y,0,1),ft=q[0]+X*ot,Lt=q[1]+nt*ot,ct=Math.hypot(l-ft,u-Lt);ct<D&&(S||ct<q[6])&&(D=ct,T=[ft,Lt,q[4]+(q[5]-q[4])*ot,q[6],q[7]])}return T}let fu=0,op=[],ap=[],U1=(l,u)=>[(l+n/2)/n,1-(u+s/2)/s];function lp(l,u,y,M,S=null,{lift:T=.15,step:D=3,smooth:B=!0,level:k=!0,shoulder:I=2,bridge:$=!1}={}){let q=I1(B?L1(l):l,D).filter((z,lt,yt)=>!lt||Math.hypot(z[0]-yt[lt-1][0],z[1]-yt[lt-1][1])>.05);if(q.length<2)return q;let X=u/2,nt=S?Math.min(.6,u*.2):0,Y=q.length,ot=q.map(z=>ui(z[0],z[1]));if($){let z=ut=>mo(q[ut][0],q[ut][1],8)?.[2]??ot[ut],lt=z(0),yt=z(Y-1),rt=0,gt=[0];for(let ut=1;ut<Y;ut++)gt.push(rt+=Math.hypot(q[ut][0]-q[ut-1][0],q[ut][1]-q[ut-1][1]));ot=gt.map(ut=>lt+(yt-lt)*ut/(rt||1))}else if(k){let z=Math.max(1,Math.round(8/D));ot=ot.map((rt,gt)=>{let ut=0,at=0;for(let Ct=Math.max(0,gt-z);Ct<=Math.min(Y-1,gt+z);Ct++)ut+=ot[Ct],at++;return ut/at});let lt=[0];for(let rt=1;rt<Y;rt++)lt.push(lt[rt-1]+Math.hypot(q[rt][0]-q[rt-1][0],q[rt][1]-q[rt-1][1]));let yt=q.map((rt,gt)=>{let ut=gt===0||gt===Y-1,at=ut?mo(rt[0],rt[1],X+3,-1,!0):mo(rt[0],rt[1],X+2);return at&&(ut||at[3]>=X+.2)?at[2]:null});for(let rt of ap){let gt=-1,ut=X+1.5;for(let at=0;at<Y;at++){let Ct=Math.hypot(q[at][0]-rt[0],q[at][1]-rt[1]);Ct<ut&&(ut=Ct,gt=at)}gt>=0&&yt[gt]==null&&(yt[gt]=rt[2])}ot=ot.map((rt,gt)=>{if(yt[gt]!=null)return yt[gt];let ut=null,at=15;for(let It=0;It<Y;It++)yt[It]!=null&&Math.abs(lt[It]-lt[gt])<at&&(at=Math.abs(lt[It]-lt[gt]),ut=yt[It]);if(ut==null)return rt;let Ct=at/15,Le=Ct*Ct*(3-2*Ct);return ut+(rt-ut)*Le})}let ft=q.map((z,lt)=>{let yt=q[Math.max(0,lt-1)],rt=q[Math.min(Y-1,lt+1)],gt=Math.hypot(rt[0]-yt[0],rt[1]-yt[1])||1;return[(rt[0]-yt[0])/gt,(rt[1]-yt[1])/gt]}),Lt=new Map,ct=z=>{if(!Lt.has(z)){let lt,yt;Lt.set(z,q.map((rt,gt)=>{let ut=rt[0]-ft[gt][1]*z,at=rt[1]+ft[gt][0]*z;return gt&&(ut-lt)*ft[gt][0]+(at-yt)*ft[gt][1]<=0&&(ut=lt,at=yt),lt=ut,yt=at,[ut,at]}))}return Lt.get(z)},Dt=(z,lt,yt)=>{let[rt,gt]=ct(lt)[z];return[rt,k?yt:ui(rt,gt)+yt-ot[z],gt]},Wt=z=>ot[z]+T,St=z=>ot[z]+T-.04;for(let z=1;z<Y;z++)nt&&(y.edge.quad(Dt(z-1,-X,St(z-1)),Dt(z,-X,St(z)),Dt(z,-X+nt,St(z)),Dt(z-1,-X+nt,St(z-1)),S),y.edge.quad(Dt(z-1,X-nt,St(z-1)),Dt(z,X-nt,St(z)),Dt(z,X,St(z)),Dt(z-1,X,St(z-1)),S)),y.fill.quad(Dt(z-1,-X+nt,Wt(z-1)),Dt(z,-X+nt,Wt(z)),Dt(z,X-nt,Wt(z)),Dt(z-1,X-nt,Wt(z-1)),M);for(let[z,lt]of[[0,-1],[Y-1,1]]){let yt=q[z],rt=Math.atan2(ft[z][1],ft[z][0]),gt=(ut,at,Ct)=>[yt[0]+Math.cos(ut)*at*lt,Ct,yt[1]+Math.sin(ut)*at*lt];for(let ut=0;ut<8;ut++){let at=rt-Math.PI/2+Math.PI*ut/8,Ct=rt-Math.PI/2+Math.PI*(ut+1)/8;y.fill.tri([yt[0],Wt(z),yt[1]],gt(at,X-nt,Wt(z)),gt(Ct,X-nt,Wt(z)),M),nt&&y.edge.quad(gt(at,X-nt,St(z)),gt(Ct,X-nt,St(z)),gt(Ct,X,St(z)),gt(at,X,St(z)),S)}}if($)for(let z of[-1,1])for(let lt=1;lt<Y;lt++)y.edge.quad(Dt(lt-1,z*X,St(lt-1)),Dt(lt,z*X,St(lt)),Dt(lt,z*X,St(lt)-1),Dt(lt-1,z*X,St(lt-1)-1),"#cfc8b6");if(k&&y.skirt&&!$){op.push({s:q,h:ot,dir:ft,w:X,shoulder:I,lift:T,id:fu,L:y,off:ct}),ap.push([q[0][0],q[0][1],ot[0]],[q[Y-1][0],q[Y-1][1],ot[Y-1]]),de.lineCap=de.lineJoin="round",de.strokeStyle="#fff",de.lineWidth=(u+I*1.1)/n*Ne,de.beginPath(),q.forEach((z,lt)=>{let yt=(z[0]+n/2)/n*Ne,rt=(z[1]+s/2)/s*Ne;lt?de.lineTo(yt,rt):de.moveTo(yt,rt)}),de.stroke();for(let z=1;z<Y;z++){let lt=[q[z-1][0],q[z-1][1],q[z][0],q[z][1],ot[z-1],ot[z],X,fu],yt=new Set;for(let rt of[0,.25,.5,.75,1])yt.add(D1(q[z-1][0]+(q[z][0]-q[z-1][0])*rt,q[z-1][1]+(q[z][1]-q[z-1][1])*rt));for(let rt of yt)Gl.has(rt)||Gl.set(rt,[]),Gl.get(rt).push(lt)}}return fu++,q}let Jo={fill:"#62676b",edge:"#d6d1c4"},cp={primary:{w:6.5,...Jo},tertiary:{w:4.6,...Jo},residential:{w:4,...Jo},unclassified:{w:4,...Jo},service:{w:3.4,...Jo},bus_stop:{w:3,...Jo},footway:{w:2.2,fill:"#d9d4c7",edge:"#9c9483"},path:{w:1.9,fill:"#e2bf84",edge:"#a27a45"},steps:{w:2.4,fill:"#cfc9bb",edge:"#8f8776"},alley:{w:1.2,fill:"#d3cec1",edge:"#8f887a"}},du={primary:6,tertiary:5,residential:4,unclassified:4,service:3,bus_stop:3,footway:2,steps:2,alley:1,path:1},hp=()=>({edge:new kt,fill:new kt,skirt:new kt}),Xl=hp(),ql=hp(),up=new kt,pu={edge:new kt,fill:new kt,skirt:null},N1=l=>[l.pts[0],l.pts.at(-1)].filter(u=>e.roads.some(y=>y!==l&&y.pts.some((M,S)=>S&&S<y.pts.length-1&&Math.hypot(M[0]-u[0],M[1]-u[1])<6||S&&(()=>{let T=y.pts[S-1],D=M[0]-T[0],B=M[1]-T[1],k=D*D+B*B||1,I=ci(((u[0]-T[0])*D+(u[1]-T[1])*B)/k,.05,.95);return Math.hypot(u[0]-T[0]-D*I,u[1]-T[1]-B*I)<2})()))).length;for(let l of e.roads)l._ends=N1(l);for(let l of[...e.roads].sort((u,y)=>!!u.bridge-!!y.bridge||(du[y.kind]||3)-(du[u.kind]||3)||u._ends-y._ends)){if(l.model==="stair")continue;let u=cp[l.kind]||cp.service,y=["steps","path","footway","alley"].includes(l.kind),M=Math.max(l.width,u.w),S=du[l.kind]||3,T=lp(l.pts,M,y?ql:Xl,u.fill,u.edge,{lift:.14+S*.012+(l.drape?.12:0),step:l.drape?1:y?4:5,bridge:!!l.bridge,smooth:!l.bridge,level:!l.drape,shoulder:y?1.4:2.2});if(l.kind==="primary"||l.kind==="tertiary"){let D=T.map(B=>mo(B[0],B[1],1)?.[2]??ui(B[0],B[1]));for(let B=0;B+1<T.length;B+=3){let k=(D[B]+D[B+1])/2+.14+S*.012+.03;up.quad(...[[T[B],-.11],[T[B+1],-.11],[T[B+1],.11],[T[B],.11]].map(([I,$])=>{let q=[T[B+1][0]-T[B][0],T[B+1][1]-T[B][1]],X=Math.hypot(...q)||1;return[I[0]-q[1]/X*$,k,I[1]+q[0]/X*$]}),"#ffffff")}}if(l.kind==="steps"){let D=0;for(let B=1;B<T.length;B++){let k=T[B-1],I=T[B],$=Math.hypot(I[0]-k[0],I[1]-k[1]),q=-(I[1]-k[1])/$,X=(I[0]-k[0])/$;for(let nt=(.7-D%.7)/$;nt<1;nt+=.7/$){let Y=k[0]+(I[0]-k[0])*nt,ot=k[1]+(I[1]-k[1])*nt,ft=M*.4,Lt=(mo(Y,ot,1)?.[2]??ui(Y,ot))+.2+S*.012;ae(Nt,[[Y+q*ft,Lt,ot+X*ft],[Y-q*ft,Lt,ot-X*ft]],"#9c8a6c")}D+=$}}if(l.bridge)for(let D of[-1,1]){let B=l.pts.map((k,I)=>{let $=l.pts[Math.min(I+1,l.pts.length-1)]||k,q=l.pts[Math.max(0,I-1)],X=$[0]-q[0],nt=$[1]-q[1],Y=Math.hypot(X,nt)||1,ot=k[0]-nt/Y*M/2*D,ft=k[1]+X/Y*M/2*D;return[ot,(mo(k[0],k[1],M)?.[2]??d(...k))+1.1,ft]});ae(ee,B,"#ceccc0")}}for(let l of op){let{s:u,h:y,dir:M,w:S,shoulder:T,lift:D,id:B,L:k,off:I}=l,$=u.length,q=(Y,ot,ft)=>{let[Lt,ct]=I(ot)[Y];return[Lt,ft??ui(Lt,ct),ct]},X=Y=>{let ot=mo(Y[0],Y[2],12,B);return ot&&(Y[1]=Math.min(Y[1],ot[2]-.15)),Y},nt=(Y,ot,ft,Lt)=>k.skirt.quad(...[Y,ot,ft,Lt].map(X),"#ffffff",[Y,ot,ft,Lt].map(ct=>U1(ct[0],ct[2])));for(let Y of[-1,1])for(let ot=1;ot<$;ot++)nt(q(ot-1,Y*S,y[ot-1]+D-.06),q(ot,Y*S,y[ot]+D-.06),q(ot,Y*(S+T)),q(ot-1,Y*(S+T)));for(let[Y,ot]of[[0,-1],[$-1,1]]){let ft=u[Y],Lt=M[Y],ct=Math.atan2(Lt[1],Lt[0]),Dt=y[Y]+D-.06;for(let Wt=0;Wt<8;Wt++){let St=ct-Math.PI/2+Math.PI*Wt/8,z=ct-Math.PI/2+Math.PI*(Wt+1)/8,lt=rt=>[ft[0]+Math.cos(rt)*S*ot,Dt,ft[1]+Math.sin(rt)*S*ot],yt=rt=>{let gt=ft[0]+Math.cos(rt)*(S+T)*ot,ut=ft[1]+Math.sin(rt)*(S+T)*ot;return[gt,ui(gt,ut),ut]};nt(lt(St),lt(z),yt(z),yt(St))}}}We.needsUpdate=!0;for(let l of e.water)lp(l.pts,l.kind==="river"?5:1.8,pu,"#5fb4dc",l.kind==="river"?"#3f8fbd":null,{lift:.1,step:5,level:!1});let go=l=>new ds({vertexColors:!0,side:_n,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:l}),fp=new ds({map:qe,color:"#d9d9d9",side:_n});Xl.skirt.mesh(fp,Ft),ql.skirt.mesh(fp,Nt),Xl.edge.mesh(go(-2),Ft),ql.edge.mesh(go(-2),Nt),pu.edge.mesh(go(-2),Ft),pu.fill.mesh(go(-4),Ft),ql.fill.mesh(go(-4),Nt),Xl.fill.mesh(go(-6),Ft),up.mesh(go(-8),Ft);for(let l of e.areas.filter(u=>u.kind==="water")){let u=new kt;for(let y of l.triangles)u.tri(...y.map(M=>[M[0],d(...M)+.3,M[1]]),"#6b9290");u.mesh(Et("#ffffff",{vertexColors:!0,roughness:.25,side:_n}),Ft)}At("#load-text").textContent="\u94FA\u8BBE\u5C71\u6797\u3001\u7F06\u8F66\u4E0E\u5730\u70B9\u6807\u8BB0",await R1();let O1=e.places.filter(l=>["\u4E0A\u95F5\u56ED","\u4E2D\u95F5\u56ED","\u4E0B\u95F5\u56ED","\u95F5\u56ED"].includes(l.n)).map(l=>[l.x,l.z]);function F1(l,u,y,M){if(y<420||y>1e3||M>1.1)return 0;let S=1e9;for(let[T,D]of O1)S=Math.min(S,Math.hypot(l-T,u-D));return S<900?.55:y<760&&S<2600?.12:0}let mu=[],Yl=[],lr=Oi(892),dp=or?3600:16e3;for(let l=0;l<dp*8&&Yl.length<dp;l++){let u=(lr()-.5)*n*.998,y=(lr()-.5)*s*.998,M=d(u,y),S=x(M);if(Me(u,y)||S<100||S>1310)continue;let T=Math.hypot(d(u+10,y)-d(u-10,y),d(u,y+10)-d(u,y-10))/20/h;if(T>1.7&&lr()<.84)continue;let D=ke(u,y,S);if(lr()>.06+.94*D*D)continue;let B=(6.5+lr()*6.7)*(D>.6?1.15:.9),k=F1(u,y,S,T);if(k&&lr()<k){mu.push({x:u,z:y,h:M,s:9+lr()*4,r:lr()});continue}Yl.push({x:u,z:y,h:M,s:B,r:lr(),pine:lr()<.18+(S>800?.25:0)})}let xo=3,pp=(l,u)=>Math.min(xo-1,Math.max(0,Math.floor((l+n/2)/n*xo)))*xo+Math.min(xo-1,Math.max(0,Math.floor((u+s/2)/s*xo)));function Za(){let l=new Nh(1,0);l.deleteAttribute("normal"),l.deleteAttribute("uv");let u=r1(l);return u.setAttribute("normal",u.getAttribute("position").clone()),u}let $l=Ae(Fr[gi].hiShapes),B1=Et("#686854"),z1=Et("#ffffff"),k1=Et("#ffffff"),H1=Et("#ffffff",{roughness:.85}),gu=or?1:4,mp=or?1.35:1,Ja=[],xu=[...Array(xo*xo)].map(()=>({list:[],bamboo:[]}));for(let l of Yl)xu[pp(l.x,l.z)].list.push(l);for(let l of mu)xu[pp(l.x,l.z)].bamboo.push(l);let Bi=new Mi,jo=new mn,Zl=(l,u,y,M)=>{if(!y)return null;let S=new Nr(l,u,y);return S.receiveShadow=M,_e.add(S),S};for(let l of xu){let u=l.list,y=[0],M=[0];for(let X of u)y.push(y.at(-1)+(X.pine?0:1)),M.push(M.at(-1)+(X.pine?1:0));let S=Zl($l.trunk,B1,u.length,!1),T=Zl($l.leaf,z1,y.at(-1),!0),D=Zl($l.pine,k1,M.at(-1)*2,!0),B=Zl($l.bamboo,H1,l.bamboo.length*gu,!0),k=0,I=0,$=0,q=0;for(let X of u){Bi.position.set(X.x,X.h+X.s*.35,X.z),Bi.rotation.set(0,X.r*6.28,0),Bi.scale.set(1,X.s*.7,1),Bi.updateMatrix(),S.setMatrixAt(k++,Bi.matrix);for(let nt=0;nt<2;nt++)X.pine?(Bi.position.set(X.x,X.h+X.s*(.68+nt*.36),X.z),Bi.scale.set(X.s*(.5-nt*.12),X.s*.91,X.s*(.5-nt*.12)),jo.set(X.r>.5?"#2e7a52":"#3d8c5a"),Bi.updateMatrix(),D.setMatrixAt($,Bi.matrix),D.setColorAt($++,jo)):nt||(Bi.position.set(X.x,X.h+X.s*.72,X.z),Bi.scale.set(X.s*.74,X.s*.5,X.s*.72),jo.set(X.r<.05?"#f0b23e":X.r>.965?"#e86a3f":["#5aa646","#78bb4e","#3f8f45","#93c95a"][Math.floor(X.r*4)]),Bi.updateMatrix(),T.setMatrixAt(I,Bi.matrix),T.setColorAt(I++,jo))}for(let X of l.bamboo)for(let nt=0;nt<gu;nt++){let Y=X.r*6.28+nt*1.9,ot=nt?2.2+(X.r*97+nt*13)%1*1.8:0;Bi.position.set(X.x+Math.cos(Y)*ot,X.h+X.s*(.6-.05*nt),X.z+Math.sin(Y)*ot),Bi.rotation.set(Math.sin(Y)*.22,0,Math.cos(Y)*.22),Bi.scale.set((2.1+.4*(nt*7%3))*mp,X.s*.46*(1-.06*nt),(2.1+.4*(nt*5%3))*mp),Bi.updateMatrix(),B.setMatrixAt(q,Bi.matrix),jo.set(["#8cc25a","#99ca62","#7fb852","#a6d16c"][(nt+Math.floor(X.r*4))%4]),B.setColorAt(q++,jo)}for(let X of[S,T,D,B])X&&(X.instanceMatrix.needsUpdate=!0,X.instanceColor&&(X.instanceColor.needsUpdate=!0),X.computeBoundingSphere());Ja.push({trunk:S,crown:T,cone:D,bam:B,n:u.length,leafPre:y,pinePre:M,nb:l.bamboo.length})}function V1(l){for(let u of Ja){let y=Math.round(l*u.n);u.trunk&&(u.trunk.count=y),u.crown&&(u.crown.count=u.leafPre[y]),u.cone&&(u.cone.count=2*u.pinePre[y]),u.bam&&(u.bam.count=Math.round(l*u.nb)*gu)}}let gp=null;function xp(){let l=Fr[gi],u=gp??(l.forest>0&&!br);_e.visible=u,At("#layer-trees").checked=u,u&&V1(l.forest||1)}function G1(l){let u=Ae(l);for(let y of Ja)y.trunk&&(y.trunk.geometry=u.trunk),y.crown&&(y.crown.geometry=u.leaf),y.cone&&(y.cone.geometry=u.pine),y.bam&&(y.bam.geometry=u.bamboo);Xe&&(Xe.geometry=u.lantern)}function yp(){let l=Fr[gi];b.setCeiling(w(),!0),Z(!1),G=!0,zt.traverse(y=>{y.isMesh&&y.material&&!Array.isArray(y.material)&&(y.material=jt(y.material,l.pbr))}),document.documentElement.classList.toggle("lite",!l.blur),G1(l.hiShapes),xp();for(let y of Ja)y.bam&&(y.bam.visible=l.bamboo&&!br);_p=br?12:l.labelCap;let u=O();g.shadowMap.enabled!==u&&(g.shadowMap.enabled=we.castShadow=u,zt.traverse(y=>{if(y.material)for(let M of[].concat(y.material))M.needsUpdate=!0}))}let yu=[];for(let l of e.cables){let u=l.pts[0],y=l.pts.at(-1),M=Math.hypot(y[0]-u[0],y[1]-u[1]),S=[];for(let k=0;k<=90;k++){let I=k/90,$=u[0]+(y[0]-u[0])*I,q=u[1]+(y[1]-u[1])*I,X=Math.max(d($,q)+13,d(...u)*(1-I)+d(...y)*I+23-Math.sin(I*Math.PI)*M*.017);S.push(new W($,X,q))}let T=new Bo(S),D=-(y[1]-u[1])/M*2,B=(y[0]-u[0])/M*2;for(let k of[-1,1])ae(ee,S.map(I=>[I.x+D*k,I.y,I.z+B*k]),"#3e514c");for(let k of[.2,.43,.67,.84]){let I=T.getPoint(k),$=d(I.x,I.z);Be(ee,I.x,$,I.z,.6,I.y-$,F),ne(ee,I.x,I.y-1,I.z,10,.65,1.2,F)}for(let k=0;k<6;k++){let I=new Ln;ne(I,0,0,0,3.6,2.6,2.4,le),ne(I,0,1,0,3.7,1,2.45,ce),ne(I,0,2.8,0,.2,3,.2,U),ee.add(I),yu.push({g:I,curve:T,phase:k/6,kind:"cable"})}}for(let l of e.funicular){let u=[];for(let T=1;T<l.pts.length;T++){let D=l.pts[T-1],B=l.pts[T],k=Math.ceil(Math.hypot(B[0]-D[0],B[1]-D[1])/3);for(let I=0;I<k;I++){let $=I/k,q=D[0]+(B[0]-D[0])*$,X=D[1]+(B[1]-D[1])*$;u.push(new W(q,d(q,X)+.8,X))}}let y=l.pts.at(-1);u.push(new W(y[0],d(...y)+.8,y[1]));let M=new Bo(u);for(let T of[-1,1])ae(ee,u.map(D=>[D.x,D.y,D.z+T*.8]),"#dad8c3");let S=new Ln;ne(S,0,0,0,7,2.5,2.4,Et("#eee8d8")),ne(S,0,.8,0,6.8,1.2,2.45,ce),ne(S,0,2.3,0,7,.45,2.6,le),ee.add(S),yu.push({g:S,curve:M,phase:.4,kind:"funicular"})}{let l=[[/厕|洗手亭/,"wc"],[/停车场/,"park"],[/索道|缆车/,"cable"],[/加油站/,"fuel"],[/充电站/,"charge"],[/车站|客运站/,"bus"],[/售票|检票/,"ticket"],[/游客服务/,"info"],[/卫生院|医院/,"hospital"],[/药房|药堂/,"pharmacy"],[/派出所|公安|警/,"police"],[/小学|幼儿园|学校/,"school"],[/邮政|邮局/,"post"],[/银行/,"bank"]],u={wc:["#2f7fd0","WC"],park:["#2a62c9","P"],cable:["#7a52c2","\u7F06"],fuel:["#d9432f","\u6CB9"],charge:["#13a07a","\u7535"],bus:["#1d9a5b","bus"],ticket:["#e08a1e","\u7968"],info:["#2b8fd6","i"],hospital:["#ffffff","+r"],pharmacy:["#ffffff","+g"],police:["#1f4fa3","\u8B66"],school:["#e5a72e","\u5B66"],post:["#1a8a4a","\u90AE"],bank:["#c0392b","\xA5"]},y=Object.keys(u),M=document.createElement("canvas");M.width=M.height=512;let S=M.getContext("2d");y.forEach((Y,ot)=>{let[ft,Lt]=u[Y],ct=ot%4*128,Dt=Math.floor(ot/4)*128;S.fillStyle=ft,S.fillRect(ct,Dt,128,128),S.strokeStyle="rgba(0,0,0,.18)",S.lineWidth=6,S.strokeRect(ct+3,Dt+3,122,122),S.fillStyle="#fff",S.textAlign="center",S.textBaseline="middle",Lt==="+r"||Lt==="+g"?(S.fillStyle=Lt==="+r"?"#d8312a":"#1f9a52",S.fillRect(ct+50,Dt+22,28,84),S.fillRect(ct+22,Dt+50,84,28)):Lt==="bus"?(S.beginPath(),S.roundRect(ct+22,Dt+26,84,66,10),S.fill(),S.fillStyle=ft,S.fillRect(ct+30,Dt+36,68,24),S.fillStyle="#fff",S.beginPath(),S.arc(ct+42,Dt+98,10,0,7),S.arc(ct+86,Dt+98,10,0,7),S.fill()):(S.font=`bold ${Lt.length>1&&/^[A-Z]/.test(Lt)?64:Lt==="i"?92:76}px "PingFang SC","Noto Sans SC",sans-serif`,S.fillText(Lt,ct+64,Dt+68))});let T=new os(M);T.colorSpace=Vn,T.anisotropy=8;let D=new kt,B=new kt,k=new kt,I=(Y,ot,ft)=>{let Lt=!1;for(let ct=0,Dt=ft.length-1;ct<ft.length;Dt=ct++){let Wt=ft[ct],St=ft[Dt];Wt[1]>ot!=St[1]>ot&&Y<(St[0]-Wt[0])*(ot-Wt[1])/(St[1]-Wt[1])+Wt[0]&&(Lt=!Lt)}return Lt},$=(Y,ot)=>{let ft=null,Lt=40;for(let ct of e.roads)if(!["footway","path","steps"].includes(ct.kind))for(let Dt=1;Dt<ct.pts.length;Dt++){let Wt=ct.pts[Dt-1],St=ct.pts[Dt],z=St[0]-Wt[0],lt=St[1]-Wt[1],yt=z*z+lt*lt||1,rt=ci(((Y-Wt[0])*z+(ot-Wt[1])*lt)/yt,0,1),gt=Wt[0]+z*rt,ut=Wt[1]+lt*rt,at=Math.hypot(Y-gt,ot-ut);at<Lt&&(Lt=at,ft={x:gt,z:ut,ux:z/Math.sqrt(yt),uz:lt/Math.sqrt(yt)})}return ft},q=(Y,ot,ft,Lt,ct,Dt,Wt,St)=>{let z=[[ot,Lt,Dt],[ft,Lt,Dt],[ft,Lt,Wt],[ot,Lt,Wt],[ot,ct,Dt],[ft,ct,Dt],[ft,ct,Wt],[ot,ct,Wt]];for(let lt of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])Y.quad(z[lt[0]],z[lt[1]],z[lt[2]],z[lt[3]],St)},X=(Y,ot,ft,Lt,ct,Dt,Wt,St,z,lt)=>{let yt=-ct,rt=Lt,gt=(at,Ct,Le)=>[ot+Lt*at+yt*Ct,Le,ft+ct*at+rt*Ct],ut=[gt(-Dt,-Wt,St),gt(Dt,-Wt,St),gt(Dt,Wt,St),gt(-Dt,Wt,St),gt(-Dt,-Wt,z),gt(Dt,-Wt,z),gt(Dt,Wt,z),gt(-Dt,Wt,z)];for(let at of[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]])Y.quad(ut[at[0]],ut[at[1]],ut[at[2]],ut[at[3]],lt)};for(let Y of e.places){if(Y.category!=="service"&&Y.category!=="transport")continue;let ot=l.find(([Pt])=>Pt.test(Y.n))?.[1];if(!ot||/公司|营业厅/.test(Y.n)||Ls[Y.n])continue;let ft=y.indexOf(ot),Lt=ft%4/4,ct=1-Math.floor(ft/4)/4,Dt=[[Lt+.004,ct-.246],[Lt+.246,ct-.246],[Lt+.246,ct-.004],[Lt+.004,ct-.004]],Wt=e.buildings.find(Pt=>Math.abs(Pt.rectCenter[0]-Y.x)<40&&Math.abs(Pt.rectCenter[1]-Y.z)<40&&I(Y.x,Y.z,Pt.ring)),St=ui(Y.x,Y.z),z=Wt?kn.has(Wt.osmId)?Wt.base+4.2:Wt.base+Wt.wallHeight+(Wt.roofRise||0):St,lt=5.5,yt=z+(Wt?1.5:7),rt=lt/2;q(B,Y.x-.18,Y.x+.18,Wt?z-.5:St,yt,Y.z-.18,Y.z+.18,"#5b6066");let gt=Y.x-rt,ut=Y.x+rt,at=Y.z-rt,Ct=Y.z+rt,Le=yt,It=yt+lt;D.quad([gt,Le,Ct],[ut,Le,Ct],[ut,It,Ct],[gt,It,Ct],"#ffffff",Dt),D.quad([ut,Le,at],[gt,Le,at],[gt,It,at],[ut,It,at],"#ffffff",Dt),D.quad([ut,Le,Ct],[ut,Le,at],[ut,It,at],[ut,It,Ct],"#ffffff",Dt),D.quad([gt,Le,at],[gt,Le,Ct],[gt,It,Ct],[gt,It,at],"#ffffff",Dt);let oe=[[Lt+.12,ct-.12],[Lt+.13,ct-.12],[Lt+.13,ct-.13],[Lt+.12,ct-.13]];if(D.quad([gt,It,Ct],[ut,It,Ct],[ut,It,at],[gt,It,at],"#ffffff",oe),ot==="bus"&&Y.n!=="\u4E09\u89D2\u6D32\u8F66\u7AD9"){let Pt=$(Y.x,Y.z);if(Pt){let Xt=Pt.x,ge=Pt.z,ye=ui(Xt,ge)+.45;X(k,Xt,ge,Pt.ux,Pt.uz,4.6,1.25,ye,ye+2.9,"#2fae6a"),X(k,Xt,ge,Pt.ux,Pt.uz,4.62,1.27,ye+1.55,ye+2.45,"#2b3a40"),X(k,Xt,ge,Pt.ux,Pt.uz,4.5,1.2,ye+2.9,ye+3.1,"#f4f1e8");for(let Q of[-2.9,2.9])for(let wt of[-1,1]){let Tt=Xt+Pt.ux*Q-Pt.uz*1.2*wt,Ot=ge+Pt.uz*Q+Pt.ux*1.2*wt;X(k,Tt,Ot,Pt.ux,Pt.uz,.5,.18,ye-.45,ye+.5,"#2a2a2a")}}}if(ot==="fuel"){let Pt=St+5.2;q(k,Y.x-6,Y.x+6,Pt,Pt+.8,Y.z-4.5,Y.z+4.5,"#f4f1e8"),q(k,Y.x-6.05,Y.x+6.05,Pt+.15,Pt+.55,Y.z-4.55,Y.z+4.55,"#d9432f");for(let[Xt,ge]of[[-5,-3.5],[5,-3.5],[-5,3.5],[5,3.5]])q(k,Y.x+Xt-.2,Y.x+Xt+.2,St,Pt,Y.z+ge-.2,Y.z+ge+.2,"#e8e4da");for(let Xt of[-2.2,2.2])q(k,Y.x+Xt-.5,Y.x+Xt+.5,St,St+1.9,Y.z-.35,Y.z+.35,"#d9432f")}}let nt=new Ln;ee.add(nt),Ti.push(D.mesh(new ds({map:T,toneMapped:!1}),nt),B.mesh(Et("#ffffff",{vertexColors:!0}),nt)),k.p.length&&k.mesh(Et("#ffffff",{vertexColors:!0,side:_n}),nt)}for(let[l,u]of pn){let y=new In;y.setAttribute("position",new nn(u.p,3)),y.setAttribute("color",new nn(u.c,3)),l.add(new Fo(y,new ao({vertexColors:!0})))}if(v){let l=v1(v,Et);Jt.add(l),un.push(l),Is.set(_.n,v.floor+7.5)}for(let l of e.siteModels||[])if(l.kind==="basketball-half-court"){let u=b1(l,ui,Et);Jt.add(u),un.push(u)}{let l=new Map,u=S=>[S.type,S.color?.getHexString(),S.emissive?.getHexString(),S.emissiveIntensity,S.roughness,S.metalness,S.opacity,S.transparent,S.side,S.map?.uuid,S.emissiveMap?.uuid,S.vertexColors,S.flatShading,S.depthWrite,S.depthTest,S.alphaTest,S.polygonOffset,S.polygonOffsetFactor,S.polygonOffsetUnits,S.fog,S.toneMapped].join("/"),y=S=>{let T=u(S);return l.has(T)||l.set(T,S),l.get(T)},M=S=>{for(let D of[...S.children])!D.isMesh&&D.children.length&&M(D);let T=new Map;for(let D of S.children){if(!D.isMesh||D.isInstancedMesh||D.isSkinnedMesh||Array.isArray(D.material)||D.children.length||!D.visible||Object.keys(D.geometry.morphAttributes).length)continue;D.material=y(D.material);let B=D.geometry,k=u(D.material)+"|"+Object.keys(B.attributes).sort().join()+"|"+!!B.index+"|"+D.castShadow+D.receiveShadow+"|"+D.renderOrder;T.has(k)||T.set(k,[]),T.get(k).push(D)}for(let D of T.values()){if(D.length<2)continue;let B=ho(D.map(I=>(I.matrixAutoUpdate&&I.updateMatrix(),I.geometry.clone().applyMatrix4(I.matrix))));if(!B)continue;let k=new Je(B,D[0].material);k.castShadow=D[0].castShadow,k.receiveShadow=D[0].receiveShadow,k.renderOrder=D[0].renderOrder;for(let I of D)S.remove(I);S.add(k)}};for(let S of Jt.children)S.isGroup&&M(S)}for(let l of un)zn.push(l);let _u=[];if(g.capabilities.isWebGL2||g.extensions.has("OES_element_index_uint")){let l=[xn,...Jt.children.filter(u=>u.isMesh&&!u.isInstancedMesh&&!u.material.transparent&&!u.children.length&&u.geometry.attributes.position.count>3e3)];for(let u of l){let y=M1(u);y&&_u.push(y)}}Ft.traverse(l=>{l.isMesh&&(l.updateMatrix(),l.matrixAutoUpdate=!1)});let Us=e.places.map(l=>({...l})),vu=new Map(Us.map(l=>[l.n,l])),W1=new Map(Us.map(l=>[l.placeId,l])),bu=l=>l.quality?.startsWith("legacy")||["overture","unverified_listing","derived_area","owner_reported"].includes(l.quality),zi=null,Jl="all",Ko="",X1=0,jl=0,_p=null,q1={temple:"\u5BFA",hotel:"\u5BBF",transport:"\u884C",nature:"\u5C71",sight:"\u666F",village:"\u6751",service:"\u516C"},Y1={temple:["temple"],sight:["sight","nature","village"],service:["service","transport"]},vp=Am(Us),Sr=Us.find(l=>l.featured),$1=l=>l.quality==="owner_reported"?Lm:l.featured?"\u4E1A\u4E3B\u63D0\u4F9B\u5B9E\u62CD \xB7 \u4F4D\u7F6E\u6309\u95E8\u724C\u4F30\u8BA1":l.qualityLabel||{converted_listing:"\u643A\u7A0B\u516C\u5F00\u5750\u6807 \xB7 \u5DF2\u6362\u7B97",mapped:"OpenStreetMap \u5730\u56FE\u8BB0\u5F55",multi_source:"\u591A\u4E2A\u5E73\u53F0\u5750\u6807\u76F8\u4E92\u5370\u8BC1",platform_listing:"\u516C\u5F00\u5E73\u53F0\u5750\u6807 \xB7 \u5355\u4E00\u6765\u6E90",unverified_listing:"\u5355\u4E00\u5E73\u53F0\u6536\u5F55 \xB7 \u4F4D\u7F6E\u4E0E\u8425\u4E1A\u72B6\u6001\u5F85\u6838",derived_area:"\u7531\u95E8\u724C\u5730\u5740\u8303\u56F4\u63A8\u7B97",overture:"\u516C\u5F00\u5730\u56FE\u8BB0\u5F55 \xB7 \u5F85\u590D\u6838",legacy_osm:"\u65E7\u7248\u5730\u56FE\u70B9 \xB7 \u5F85\u590D\u6838",user_confirmed:"\u7528\u6237\u5B9E\u5730\u786E\u8BA4"}[l.quality]||"\u65E7\u7248\u4F30\u8BA1\u4F4D\u7F6E \xB7 \u5F85\u6838",Kl=new Map;for(let l of e.buildings){let u=Math.floor(l.center[0]/60)+","+Math.floor(l.center[1]/60);Kl.has(u)||Kl.set(u,[]),Kl.get(u).push(l)}function Z1(l,u=20){let y=null,M=u,S=Math.floor(l.x/60),T=Math.floor(l.z/60);for(let D=-1;D<=1;D++)for(let B=-1;B<=1;B++)for(let k of Kl.get(S+D+","+(T+B))||[]){let I=Math.hypot(l.x-k.center[0],l.z-k.center[1]);I<M&&(y=k,M=I)}return y}let bp=new Map(e.buildings.map(l=>[l.id,l])),J1='<svg viewBox="0 0 24 24"><path d="M4 11.2 12 4.5l8 6.7V19a1 1 0 0 1-1 1h-4.6v-5.2H9.6V20H5a1 1 0 0 1-1-1z"/></svg>',j1={featured:[14.84,9.2,51,44],area:[16.5,11.5,4,15],major:[14.84,8.9,26,38],small:[10.71,6.6,25,29],road:[10.2,6.2,18,20],plain:[12.24,7.5,32,33]};function K1(l,u){let[y,M,S,T]=j1[["featured","area","major","small","road"].find(B=>l.includes(B))||"plain"],D=S;for(let B of u)D+=B.codePointAt(0)>=11904?y:M;return[Math.ceil(D),T]}function Mu(l,u,y,M){let S=re("div","maplabel pin "+u);l.placeId&&(S.dataset.placeId=l.placeId),l.stem=u.includes("featured")?9:u.includes("area")||u.includes("road")?0:7;let T=re("button","");if(T.type="button",T.tabIndex=-1,l.featured){let B=re("span","lb-icon");B.innerHTML=J1,T.append(B)}T.append(y),M&&(T.onclick=M),S.append(T,re("i"));let D=new Xo(S);return D.center.set(.5,1),l.label=D,l.el=S,[l.labelWidth,l.labelHeight]=K1(u,y),D}for(let l of Us){if(!Number.isFinite(l.x)||!Number.isFinite(l.z)||!(l.searchable||l.featured))continue;let u=(l.featured?"featured ":"")+"c-"+l.category+(l.p===1&&!l.featured?" major":"")+(bu(l)?" estimated":"")+(l.category==="village"?" area":""),y=Mu(l,u,l.displayName||l.shortName||l.n,()=>{Iu=l.el.querySelector("button"),Uu=performance.now(),kr(l,!1,{recentre:!0})});l.tier=l.featured||l.p===1?2:l.category==="temple"&&l.story?1:0;let M=l.n==="\u767E\u5C81\u5BAB"?e.buildings.find(T=>T.osmId===541482372):Ls[l.n]?e.buildings.find(T=>T.osmId===Ls[l.n]):null,S=M||l.buildingId&&bp.get(l.buildingId)||Z1(l,l.featured?12:35);l.top=Is.get(l.n)??(kn.has(M?.osmId)?M.base+4.4:l.category==="village"?d(l.x,l.z)+40:S?S.base+S.wallHeight+S.roofRise:d(l.x,l.z)+(l.category==="temple"?22:l.featured?9:11)),y.position.set(M?M.center[0]:l.x,l.top+5,M?M.center[1]:l.z),l.nearest=S,l.limit=l.featured||l.p===1?1/0:l.category==="village"?2600:l.category==="temple"?l.story?3600:2600:l.category==="service"?1100:l.category==="transport"?l.p<=2?2400:1400:l.p<=2?3600:1900}let Ql=[];for(let l of Us)for(let u of l.halls||[]){let y={n:u.n,x:u.x,z:u.z,p:5,parent:l,limit:300,hall:!0};Mu(y,"small hall",u.n,()=>kr(l,!1)),y.top=d(u.x,u.z)+9,y.label.position.set(u.x,y.top+4,u.z),Ql.push(y)}{let l=new Map;for(let u of e.roads){if(!u.name||u.pts.length<2)continue;let y=0;for(let M=1;M<u.pts.length;M++)y+=Math.hypot(u.pts[M][0]-u.pts[M-1][0],u.pts[M][1]-u.pts[M-1][1]);(!l.has(u.name)||l.get(u.name).len<y)&&l.set(u.name,{r:u,len:y})}for(let[u,{r:y}]of l){let M=y.pts[Math.floor(y.pts.length/2)],S={n:u,x:M[0],z:M[1],p:4,limit:2200,road:!0};Mu(S,"road",u.replace(/\s*\(.*\)$/,""),null),S.top=d(M[0],M[1]),S.label.position.set(M[0],S.top+3,M[1]),Ql.push(S)}}let Q1=Us.concat(Ql).filter(l=>l.label),Mp={temple:"temple",sight:"sight",nature:"sight",service:"service",transport:"service",village:"village"},Qo=new Set((vr.get("hiddenKinds")||"").split(",").filter(l=>Object.values(Mp).includes(l)));function Sp(l){if(l.featured||l.road||l===zi||l.trip)return!0;let u=Mp[(l.hall?l.parent:l).category];return!u||!Qo.has(u)}function Ns(l,u,y=900,M=145,S=57){let T=new W(l,d(l,u)*Ft.scale.y,u),D=M*Math.PI/180,B=S*Math.PI/180;return{target:T,pos:T.clone().add(new W(-Math.sin(D)*y*Math.sin(B),y*Math.cos(B),Math.cos(D)*y*Math.sin(B)))}}let fi=null,ta=!1,Ep=[],Ai=qg(ie,Ee,{reducedMotion:Br}),wp=Yg(ie,Ee,{width:n,depth:s,cellSize:Math.min(n,s)/(r-1),heightAt:(l,u)=>d(l,u)*Ft.scale.y,isCut:qn,automatic:()=>Ai.active||!!fi?.previewing}),ea=re("div","my-location");ea.append(re("span","","\u6211\u7684\u4F4D\u7F6E"),re("i"));let zr=new Xo(ea);zr.center.set(.5,1),zr.renderOrder=10,zr.visible=!1,zt.add(zr);let na=At("#locate"),tx=At("#location-status"),Su=null,tc=!1,cr=null,Tp="",Eu=new Set,wu={off:"\u5B9A\u4F4D\u5DF2\u5173\u95ED",waiting:"\u6B63\u5728\u83B7\u53D6\u4F4D\u7F6E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u6309\u94AE\u53EF\u5173\u95ED",inside:"\u5B9A\u4F4D\u5DF2\u5F00\u542F",outside:"\u60A8\u5DF2\u8D85\u51FA\u5730\u56FE\u8986\u76D6\u8303\u56F4\uFF0C\u8FD4\u56DE\u8303\u56F4\u540E\u4F1A\u81EA\u52A8\u663E\u793A",inaccurate:"\u5B9A\u4F4D\u7CBE\u5EA6\u4E0D\u8DB3\uFF0C\u8BF7\u79FB\u81F3\u5F00\u9614\u5904",approximate:"\u4F4D\u7F6E\u7CBE\u5EA6\u8F83\u4F4E\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u201C\u7CBE\u786E\u4F4D\u7F6E\u201D\u8BBE\u7F6E\u6216\u79FB\u81F3\u5F00\u9614\u5904",stale:"\u6682\u672A\u6536\u5230\u65B0\u4F4D\u7F6E\uFF0C\u6B63\u5728\u7B49\u5F85\u66F4\u65B0",timeout:"\u5B9A\u4F4D\u6682\u65F6\u8D85\u65F6\uFF0C\u6B63\u5728\u5C1D\u8BD5\u66F4\u65B0\uFF1B\u53EF\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1",unavailable:"\u6682\u65F6\u65E0\u6CD5\u5B9A\u4F4D\uFF0C\u8BF7\u68C0\u67E5\u7CFB\u7EDF\u5B9A\u4F4D\u670D\u52A1\uFF1B\u5FAE\u4FE1\u4E2D\u53EF\u5C1D\u8BD5\u5728\u7CFB\u7EDF\u6D4F\u89C8\u5668\u6253\u5F00",denied:"\u672A\u83B7\u5F97\u5B9A\u4F4D\u6743\u9650\uFF0C\u8BF7\u5728\u7CFB\u7EDF\u548C\u6D4F\u89C8\u5668\u8BBE\u7F6E\u4E2D\u5141\u8BB8\u5B9A\u4F4D\u540E\u91CD\u8BD5",insecure:"\u5B9A\u4F4D\u9700\u8981 HTTPS\uFF0C\u8BF7\u6253\u5F00\u7EBF\u4E0A\u5B89\u5168\u7F51\u5740",unsupported:"\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5B9A\u4F4D\uFF0C\u8BF7\u5C1D\u8BD5\u7CFB\u7EDF\u6D4F\u89C8\u5668",paused:"\u5B9A\u4F4D\u5DF2\u6682\u505C\uFF0C\u8FD4\u56DE\u9875\u9762\u540E\u7EE7\u7EED"},Tu=A1({geo:e.geo,terrain:t,onChange:({state:l,point:u,enabled:y,changed:M,fresh:S})=>{Su=u,zr.visible=!!u,tc=!0,ea.classList.toggle("is-stale",!!u&&!S),ea.firstChild.textContent=S?"\u6211\u7684\u4F4D\u7F6E":"\u4E0A\u6B21\u4F4D\u7F6E",na.setAttribute("aria-pressed",String(y)),na.setAttribute("aria-label",y?"\u5173\u95ED\u6211\u7684\u4F4D\u7F6E":"\u663E\u793A\u6211\u7684\u4F4D\u7F6E"),na.setAttribute("aria-busy",String(l==="waiting")),na.dataset.state=l;let T=[l,y,!!u,S].join(":");if(T!==Tp){let D=u?Math.ceil(u.accuracy/10)*10:0;tx.textContent=u?S?`\u6211\u7684\u4F4D\u7F6E \xB7 \u7CBE\u5EA6\u7EA6 ${D} \u7C73\uFF08\u4EC5\u4F9B\u53C2\u8003\uFF09`:`${wu[l]}\uFF1B\u663E\u793A\u4E0A\u6B21\u4F4D\u7F6E\uFF0C\u975E\u5B9E\u65F6\u5B9A\u4F4D`:wu[l],Tp=T}if((!y||["paused","outside","stale"].includes(l))&&(cr=null),M&&!["inside","paused","waiting","off"].includes(l)&&!Eu.has(l)&&(Eu.add(l),uo(wu[l])),u&&S&&cr!==null){let D=performance.now()-cr<2e4&&!fi?.previewing&&!Ai.active;cr=null,D&&Ms(Ns(u.x,u.z,650),1e3)}}});na.onclick=()=>{Tu.enabled?Tu.stop():(Eu.clear(),cr=performance.now(),Tu.start())},Ee.addEventListener("gesturestart",()=>{cr=null});function ex(){if(Su){let{x:l,z:u}=Su;zr.position.set(l,d(l,u)*Ft.scale.y+8,u),zr.updateMatrixWorld(!0)}}function Ms(l,u=1200,y=null,M=0){cr=null,fi?.stopPreview(),Ai.move(l,u,y,M),ta&&ts()}let Ap=l=>ci(900+ie.position.distanceTo(l.pos)*.35,1100,2400),Os=null;function Au(){let l=Ai.destination;Os??={pos:(l?l.pos:ie.position).clone(),target:(l?l.target:Ee.target).clone(),view:At("[data-view].active")?.dataset.view}}function nx(){let l=Os;Os=null,l&&(Ms(l,Math.round(Ap(l)*1.2)),Li("[data-view]").forEach(u=>u.classList.toggle("active",u.dataset.view===l.view)),ja())}let ec=()=>{let l=Ee.target.clone().sub(ie.position);return Math.atan2(l.x,-l.z)*180/Math.PI};function Ru(l=Dn?220:160){return Ns(Sr.x,Sr.z,l,15,57)}function Rp(l){return l.model?.kind==="entrance-checkpoint"&&v?Ns(l.x,l.z,Dn?150:110,v.viewAzimuth,59):Ns(l.x,l.z,l.category==="temple"?400:300,ec(),57)}function Cp(l,u,y,M){let S=l.getBoundingClientRect(),T=u.getBoundingClientRect(),D=S.width/l.offsetWidth||1;l.style.setProperty(y,((T.left-S.left)/D-l.clientLeft).toFixed(2)+"px"),l.style.setProperty(M,(T.width/D).toFixed(2)+"px")}function ja(){let l=At(".chip-track"),u=At(".chip-track .chip.active");l.classList.toggle("has-active",!!u),u&&Cp(l,u,"--chip-x","--chip-w")}function nc(){Li("[data-view]").forEach(l=>l.classList.remove("active")),ja()}let Cu=()=>Ns(-1390,50,Dn?1550:1370,38,53);function ic(l){let u=Ai.destination?.orbit?Ai.destination:null;return Ee.dispatchEvent({type:"gesturestart"}),wp.pose({...l,base:u})}function ix(l){return{town:Cu,all:()=>Ns(-150,200,7800,110,51),top:()=>ic({heading:0,polar:Math.PI/180}),baisui:()=>{let y=e.buildings.find(M=>M.osmId===541482372);return Ns(...y.center,260,60,63)},juzhilin:()=>Ru(),tiantai:()=>Ns(773,1635,520,130,64)}[l]()}function Pu(l,u=1200){Os=null;let y=ix(l);Ms(y,u),Li("[data-view]").forEach(M=>M.classList.toggle("active",M.dataset.view===l)),ja()}Li("[data-view]").forEach(l=>l.onclick=()=>{Pu(l.dataset.view),l.scrollIntoView?.({block:"nearest",inline:"nearest"})}),Ee.addEventListener("gesturestart",()=>{let l=!!Ai.destination?.onDone;Ai.cancel(),nc(),l&&!At("#card").classList.contains("show")&&(Qa++,rc(),Os=null),ts()}),Ee.addEventListener("gesturestart",()=>wp.constrain()),Ms(Cu(),0),At("#north").onclick=()=>Ms(ic({heading:0}),650),At("#zoom-in").onclick=()=>Ms(ic({scale:.65}),450),At("#zoom-out").onclick=()=>Ms(ic({scale:1/.65}),450);let ia=null,sc=null;function Ka(){ia&&delete ia.dataset.pressed,ia=null,sc=null}At(".stamp-row").addEventListener("pointerdown",l=>{if(l.pointerType==="mouse"||!l.isPrimary||l.button!==0)return;let u=l.target.closest(".tool-button");!u||u.disabled||(Ka(),ia=u,sc=l.pointerId,u.dataset.pressed="true")}),addEventListener("pointermove",l=>{if(!ia||l.pointerId!==sc)return;let u=ia.getBoundingClientRect();(l.clientX<u.left||l.clientX>u.right||l.clientY<u.top||l.clientY>u.bottom)&&Ka()},{passive:!0});for(let l of["pointerup","pointercancel","lostpointercapture"])addEventListener(l,u=>{u.pointerId===sc&&Ka()},!0);addEventListener("blur",Ka),document.addEventListener("visibilitychange",()=>{document.hidden&&Ka()});function Lu(l){let u=re("div","links");for(let y of l.sources||[]){if(!/^https:\/\//.test(y.url))continue;let M=re("a","",y.name);M.href=y.url,M.target="_blank",M.rel="noopener",u.append(M)}return u}function rc(){zi?.el&&zi.el.classList.remove("selected"),zi=null;for(let l of Li(".place-item.selected"))l.classList.remove("selected")}let Qa=0,Iu=null,Du=0,yo=null,Uu=-1e9;addEventListener("click",l=>{performance.now()-Uu<450&&(l.detail>0||l.pointerType)&&!l.target.closest?.(".maplabel")&&(Uu=-1e9,l.preventDefault(),l.stopPropagation())},!0);let oc=l=>!!l?.isConnected&&!l.disabled&&!l.closest("[inert]")&&l.getClientRects().length>0&&getComputedStyle(l).visibility!=="hidden",tl=()=>{let l=document.activeElement;return!l||l===document.body||!oc(l)};function _o(l){if(!l)return;let u=()=>{oc(l)&&document.activeElement!==l&&l.focus({preventScroll:!0})};u(),document.activeElement!==l&&requestAnimationFrame(u),clearTimeout(_o.t),_o.t=setTimeout(()=>{let y=document.activeElement;(!y||y===document.body||!oc(y)||y.closest("#topbar,.panel-tabs"))&&u()},120)}function ac(...l){for(let u of l)if(oc(u))return u.focus({preventScroll:!0}),!0;return!1}let el=null,lc=null,Nu=null;function Pp(){let l=At("#card"),u=document.activeElement;l.classList.contains("show")||l.contains(u)||(el=u&&u!==document.body?u:null,lc=u?.matches?.(".place-item")?u.dataset.name:null)}function sa(l=!0){let u=At("#card"),y=u.classList.contains("show"),M=u.contains(document.activeElement);if(Qa++,u._ghost?.cancel(),sl(),Ai.cancel(),rc(),fo(u),ts(),l?nx():Os=null,y&&(M||tl())){let S=lc&&[...Li("#place-list .place-item")].find(T=>T.dataset.name===lc);ac(el,S,!Dn&&!At("#panel").classList.contains("closed")?At('.panel-tabs [aria-selected="true"]'):null,At("#search-open"))}el=lc=null}function nl(l){let u=At("#settings"),y=!l&&u.querySelector(".settings-wrap").contains(document.activeElement);u.classList.toggle("collapsed",!l),At("#settings-toggle").setAttribute("aria-expanded",l),ta&&ts(),y&&_o(At("#settings-toggle"))}function Ou(){let l=At("#data-dialog");l.open&&(l.classList.add("closing"),setTimeout(()=>{l.classList.remove("closing"),l.close(),ts()},190))}function il(l){Dn&&(l!=="directory"&&(At("#panel").classList.add("closed"),At("#search").blur(),ts()),l!=="detail"&&sa(!1),l!=="settings"&&nl(!1),l!=="data"&&Ou())}let Lp='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>';function Ip(l,u,{cat:y="",sub:M="",hero:S=null,featured:T=!1}={}){il("detail");let D=At("#card"),B=D.classList.contains("show"),k=Du;Du=0,D.replaceChildren(),D.classList.toggle("featured",T),D.classList.remove("enter-l","enter-r","leave-l","leave-r"),B&&k&&!Br&&(D.offsetWidth,D.classList.add(k>0?"enter-l":"enter-r"));let I=re("div","card-head"),$=re("div","card-content"+(B?" swap":"")),q=re("button","close icon-btn");q.innerHTML=Lp,q.setAttribute("aria-label","\u5173\u95ED\u5730\u70B9\u8BE6\u60C5"),q.onclick=()=>sa();let X=re("h2","",l);X.tabIndex=-1,I.append(re("span","tag"+(y?" c-"+y:""),u),X),M&&I.append(re("p","sub",M)),$.tabIndex=0,$.setAttribute("role","region"),$.setAttribute("aria-label","\u5730\u70B9\u8BE6\u7EC6\u5185\u5BB9");let nt=document.activeElement,Y=nt===el||D.contains(nt),ot=re("div","sheet-grip");ot.setAttribute("aria-hidden","true"),S&&D.append(S),D.append(q,I,$,ot);let ft=Iu;return Iu=null,B||($o(D),ft&&ux(ft,D)),ts(),requestAnimationFrame(ts),(Y||tl())&&_o(X),$}let{open:Dp,close:sx}=w1({reducedMotion:Br,onToggle:()=>ts(),focusLost:tl,restoreFocus:ac,fallbackFocus:()=>At("#card .card-head h2")}),Up={temple:"\u5BFA\u9662",sight:"\u666F\u70B9",nature:"\u5C71\u6C34\u666F\u89C2",village:"\u6751\u843D\u5730\u540D",service:"\u516C\u5171\u670D\u52A1",transport:"\u4EA4\u901A",hotel:"\u4F4F\u5BBF"},rx="17356648281",Np="173 5664 8281";function Op(l){let u=re("details","more");return u.append(re("summary","",l)),u}function ox(l,u,y){let M=re("button","btn "+l);return M.type="button",M.innerHTML=u,M.append(y),M}let Fu='<svg viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>',ax='<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4h-4"/></svg>',lx='<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>';function Fp(l){let u=e.routes?.find(k=>k.id==="juzhilin-halfday"),y=fi?.canResume?fi.active:null,M=l.querySelector(".route-teaser"),S=y?"resume:"+y.id:u?"start":"";if((M?.dataset.kind||"")===S)return;if(!S){M?.remove();return}let T=re("button","route-teaser"),D=re("span","");T.type="button",T.dataset.kind=S,T.innerHTML=Fu,y?(D.append(re("b","","\u7EE7\u7EED\u8DEF\u7EBF\u9884\u6F14"),re("small","",y.short+" \xB7 \u4ECE\u521A\u624D\u6682\u505C\u7684\u4F4D\u7F6E\u7EE7\u7EED")),T.onclick=()=>fi.canResume&&fi.active===y?fi.startPreview():fi.open(y.id)):(D.append(re("b","","\u4ECE\u8FD9\u91CC\u51FA\u53D1 \xB7 "+u.short),re("small","",`${u.duration} \xB7 \u8089\u8EAB\u5B9D\u6BBF \u2192 \u5316\u57CE\u5BFA \u2192 \u7F06\u8F66\u4E0A\u767E\u5C81\u5BAB \xB7 \u770B\u8DEF\u7EBF`)),T.onclick=()=>fi?.open(u.id)),T.append(D);let B=l.querySelector(".card-summary");if(M){let k=document.activeElement===M;M.replaceWith(T),k&&T.focus({preventScroll:!0})}else B?B.after(T):l.append(T)}function cx(){let l=At("#card");l.classList.contains("show")&&l.classList.contains("featured")&&Fp(l.querySelector(".card-content"))}function kr(l,u,{recentre:y=!1}={}){Pp(),yo&&yo!==l&&sl(),rc(),zi=l,l.el&&l.el.classList.add("selected");let M=++Qa,S=()=>{let B=null;if(l.featured){B=re("div","card-hero");let Y=[["jzl-1",640],["jzl-2",541],["jzl-5",720],["jzl-6",540],["jzl-3",540],["jzl-4",640]],ot=Y.map(([ft])=>{let Lt=`media/juzhilin/${ft}.jpg`;return window.__JIUHUA_MEDIA__?.[Lt]||Lt});for(let[ft,Lt]of ot.entries()){let ct=re("a");ct.href=Lt,ct.target="_blank",ct.rel="noopener",ct.onclick=Wt=>{Wt.preventDefault(),Dp(ot,ft,void 0,void 0,ct)};let Dt=re("img");Dt.width=960,Dt.height=Y[ft][1],Dt.src=Lt,Dt.alt="\u5C45\u4E4B\u6797\u6C11\u5BBF\u5B9E\u62CD",Dt.loading="lazy",ct.append(Dt),B.append(ct)}}let k=[...l.photos||[],...l.viewing?.photos||[]];if(k.length){B=re("div","card-hero");let Y=k,ot=Y.map(ft=>window.__JIUHUA_MEDIA__?.[ft.src]||ft.src);for(let[ft,Lt]of Y.entries()){let ct=re("a");ct.href=ot[ft],ct.setAttribute("aria-label",Lt.alt+"\uFF0C\u70B9\u5F00\u653E\u5927"),ct.onclick=z=>{z.preventDefault(),Dp(ot,ft,l.n,Y,ct)};let Dt=re("img"),Wt=window.__JIUHUA_MEDIA__,St=Lt.thumb&&(Wt?Wt[Lt.thumb]:Lt.thumb);Dt.src=St||ot[ft],Dt.width=Lt.width,Dt.height=Lt.height,Dt.alt=Lt.alt,Dt.loading="lazy",ct.append(Dt),Lt.takenAt&&ct.append(re("span","photo-date",Lt.takenAt.slice(0,4)+"\u5E74\u5B9E\u62CD \xB7 \u70B9\u5F00\u653E\u5927")),B.append(ct)}}let I=Ip(l.displayName||(l.featured?l.shortName:l.n),l.featured?"\u7CBE\u9009\u6C11\u5BBF \xB7 \u5B9E\u62CD\u5EFA\u6A21":Up[l.category]||"\u5730\u70B9",{cat:l.category,hero:B,featured:!!l.featured}),$=re("div","chips");(l.address||l.zone)&&$.append(re("span","",l.address||l.zone)),l.featured&&$.append(re("span","","\u4E1A\u4E3B\u5B9E\u62CD \xB7 \u4E09\u7EF4\u5EFA\u6A21")),$.append(re("span","",`\u6D77\u62D4\u7EA6 ${Math.round(x(d(l.x,l.z)))} m`)),l.halls?.length&&$.append(re("span","",`\u6BBF\u5802 ${l.halls.length} \u5904`)),l.transit?.length&&$.append(re("span","","\u666F\u533A\u4EA4\u901A\u7AD9\u70B9"));let q=re("div","card-summary");q.append($);let X=xx(l);if(X&&q.append(X),l.featured||q.append(vx(l)),I.append(px(l),q),l.featured&&Fp(I),l.featured&&I.append(re("p","lead","\u4E09\u5C42\u9000\u53F0\u7684\u5C71\u5730\u6C11\u5BBF\uFF1A\u5C4B\u9876\u9732\u53F0\u8FDC\u773A\u4E5D\u534E\u8BF8\u5CF0\uFF0C\u4E8C\u5C42\u6728\u5E73\u53F0\u4E0E\u7F57\u6C49\u677E\u5C0F\u9662\uFF0C\u95E8\u524D\u505C\u8F66\u573A\u5E26\u5145\u7535\u6869\uFF0C\u6321\u5899\u4E0A\u65B9\u662F\u6302\u6EE1\u706F\u7B3C\u7684\u5927\u677E\u6811\u3002")),l.highlight){let Y=re("p","highlight");Y.append(re("b","","\u770B\u70B9"),l.highlight),I.append(Y)}if(l.note&&I.append(re("p","lead",l.note)),l.story?.length){let Y=re("div","story-box");Y.append(re("h4","",l.story.some(ot=>ot.kind==="\u5730\u8C8C")?"\u5730\u8C8C\u770B\u70B9":"\u6587\u5316\u770B\u70B9"));for(let ot of l.story){let ft=re("p","story");ft.append(Kd(ot.kind),ot.text),Y.append(ft)}I.append(Y)}else l.architecture&&I.append(re("p","",l.architecture));if(l.transit?.length){let Y=re("div","transit");for(let ot of l.transit)Y.append(re("p","",`${ot.route}${ot.stop&&ot.route!==ot.stop?`\uFF08${ot.stop}\u7AD9\uFF09`:""}\uFF1A${ot.hours}`)),ot.order&&Y.append(re("small","",ot.order)),ot.phone&&Y.append(re("small","",`\u54A8\u8BE2 ${ot.phone}`));Y.append(re("small","",`\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6 \xB7 \u4E5D\u534E\u5C71\u98CE\u666F\u533A\u5B98\u7F51 ${e.transit?.retrieved||""} \u67E5\u8BE2`)),I.append(Y)}let nt=Op(l.featured?"\u5EFA\u6A21\u8BF4\u660E":l.photos?.length?"\u8D44\u6599\u4E0E\u7167\u7247\u51FA\u5904":"\u8D44\u6599\u4E0E\u4F9D\u636E");if(l.storySources?.length){let Y=Lu({sources:l.storySources});Y.prepend(re("span","","\u6587\u5B57\u51FA\u5904")),nt.append(Y)}if(l.halls?.length&&nt.append(re("p","",`\u5BFA\u5185\u6BBF\u5802 ${l.halls.length} \u5904\uFF1A${l.halls.slice(0,8).map(Y=>Y.n).join("\u3001")}${l.halls.length>8?"\u7B49":""}\uFF1B\u9760\u8FD1\u65F6\u663E\u793A\u4E3A\u5C0F\u6807\u6CE8\u3002`)),l.photos?.length){let Y=re("div","photo-credits");Y.append(re("h4","",`\u5B9E\u62CD\u7167\u7247 \xB7 ${l.photos.length} \u5F20`));for(let ot of l.photos)Y.append(re("p","",ot.alt),Qd(ot));nt.append(Y)}for(let Y of[`\u5B9A\u4F4D\uFF1A${$1(l)}`,l.story?.length&&l.architecture,l.modelNote,l.positionNote,l.viewing?.source,l.aliases?.length&&!l.featured&&"\u5176\u4ED6\u540D\u79F0\uFF1A"+l.aliases.slice(0,4).join("\u3001"),l.category==="village"&&l.addressCount&&`\u7EA6 ${l.addressCount} \u4E2A\u516C\u5F00\u5730\u5740\u542B\u6B64\u5730\u540D\u3002`,l.quality?.startsWith("legacy")&&"\u6B64\u70B9\u6CBF\u7528\u539F\u7248\u5BFC\u89C8\u4F4D\u7F6E\uFF0C\u5C1A\u672A\u83B7\u5F97\u72EC\u7ACB\u5750\u6807\u8BC1\u636E\uFF1B\u865A\u7EBF\u6807\u6CE8\u8868\u793A\u5F85\u6838\u3002"])Y&&nt.append(re("p","",Y));if(nt.append(re("p","coords",`${l.lon?.toFixed(6)??""}\xB0E \xB7 ${l.lat?.toFixed(6)??""}\xB0N`),Lu(l)),I.append(nt),l.featured){let Y=re("div","card-actions"),ot=re("a","btn accent");ot.href="tel:"+rx,ot.innerHTML=lx,ot.append(re("span","full","\u81F4\u7535 "+Np),re("span","short","\u81F4\u7535\u6C11\u5BBF")),ot.setAttribute("aria-label","\u81F4\u7535\u5C45\u4E4B\u6797\u6C11\u5BBF "+Np),Y.append(ot,zp(l)),q.append(Y)}};if(Dn&&(At("#panel").classList.add("closed"),ts()),Li(".place-item").forEach(B=>B.classList.toggle("selected",B.dataset.name===l.n)),!u){fi?.stopPreview(),Ai.cancel(),S(),y&&(Au(),Ms(fx(l),650));return}let T=At("#card");T.classList.contains("show")&&fo(T,440),Au(),nc();let D=l.featured?Ru():Rp(l);At("#flight-hint .fh-name").textContent=l.displayName||(l.featured?l.shortName:l.n),Ms(D,Ap(D),()=>{if(M!==Qa||zi!==l){ts();return}T.classList.add("arrive"),S(),clearTimeout(T._arrive),T._arrive=setTimeout(()=>T.classList.remove("arrive"),1600)},150)}function hx(l){let u=Um(l,vu);if(u){kr(u,!1);return}Pp(),fi?.stopPreview(),Ai.cancel(),Qa++,rc();let y=l.positionQuality==="ml_roofprint",M=Ip(l.name||l.precinct||l.templeGuess||"\u5BFA\u9662\u5EFA\u7B51","\u5BFA\u9662\u5EFA\u7B51",{cat:"temple",sub:l.precinct?`${l.precinct} \u5BFA\u9662\u8303\u56F4\u5185`:""}),S=re("div","chips");S.append(re("span","",`\u5360\u5730\u7EA6 ${Math.round(l.area)} m\xB2`),re("span","",`${l.levels||"-"} \u5C42`),re("span","",`\u5899\u9AD8 ${l.wallHeight.toFixed(1)} m`)),M.append(S);let T=Op("\u5916\u89C2\u4E0E\u6570\u636E\u4F9D\u636E");T.append(re("p","",y?"\u5E73\u9762\u8F6E\u5ED3\u6765\u81EA\u5F71\u50CF\u8BC6\u522B\uFF0C\u53EF\u80FD\u5305\u542B\u8BC6\u522B\u8BEF\u5DEE\u3002":"\u5E73\u9762\u5F62\u72B6\u4E0E\u671D\u5411\u6765\u81EA\u5730\u56FE\u8BB0\u5F55\u3002")),l.styleRule&&T.append(re("p","",`\u5916\u89C2\u4F9D\u636E\uFF08${{observed:"\u7167\u7247\u89C2\u5BDF",documented:"\u6587\u732E\u8BB0\u8F7D",inferred:"\u63A8\u65AD",secondary:"\u4E8C\u624B\u8D44\u6599"}[l.styleCertainty]||l.styleCertainty||"\u63A8\u65AD"}\uFF09\uFF1A${l.styleRule}\u3002\u9010\u680B\u697C\u5C42\u4E0E\u95E8\u7A97\u672A\u7ECF\u5B9E\u6D4B\u3002`)),T.append(Lu({sources:[{name:"\u67E5\u770B\u5EFA\u7B51\u6570\u636E\u6765\u6E90",url:l.source}]})),M.append(T);let D=re("div","card-actions"),B=ox("ghost",ax,"\u73AF\u770B\u8FD9\u680B\u5EFA\u7B51");B.onclick=()=>{Au(),Ms(Ns(...l.center,Math.max(70,l.width*3),ec()+70,66)),nc()},D.append(B),M.append(D)}function ux(l,u){if(Br||!l.isConnected)return;let y=l.getBoundingClientRect();if(!y.width)return;let M=Qp(u),S=getComputedStyle(l),T=getComputedStyle(u),D=re("div","card-ghost");At("#app").append(D),u.classList.add("morphing");let B=(I,$,q,X,nt,Y)=>({transform:`translate(${I}px,${$}px)`,width:q+"px",height:X+"px",backgroundColor:nt,borderRadius:Y}),k=D.animate([B(y.left,y.top,y.width,y.height,S.backgroundColor,S.borderRadius),B(M[0],M[1],M[2]-M[0],M[3]-M[1],T.backgroundColor,T.borderRadius)],{duration:420,easing:"cubic-bezier(.3,1.2,.5,1)",fill:"forwards"});u._ghost=k,k.onfinish=()=>{u._ghost=null,u.classList.remove("morphing"),u.classList.add("arrive"),clearTimeout(u._arrive),u._arrive=setTimeout(()=>u.classList.remove("arrive"),1600),D.animate([{opacity:1},{opacity:0}],{duration:160,fill:"forwards"}).onfinish=()=>D.remove()},k.oncancel=()=>{u._ghost=null,u.classList.remove("morphing"),D.remove()}}function fx(l){let u=ie.position.clone().sub(Ee.target),y=u.length()||1,M=Math.acos(ci(u.y/y,-1,1))*180/Math.PI,S=Math.atan2(-u.x,u.z)*180/Math.PI;return Ns(l.x,l.z,Math.min(y,l.featured?260:l.category==="temple"?700:560),S,M)}let ra=[];function dx(l){return ra.includes(l)||(ra=Us.filter(u=>u===l||u.label&&(u.searchable||u.featured)&&u.category!=="village"&&Sp(u)).map(u=>[u,Math.hypot(u.x-l.x,u.z-l.z)]).sort((u,y)=>u[1]-y[1]).slice(0,8).map(u=>u[0])),ra}function px(l){let u=dx(l),y=u.indexOf(l),M=re("div","card-near"),S=re("span","lbl"),T=re("span","dots"),D=(B,k,I)=>{let $=re("button","");return $.type="button",$.setAttribute("aria-label",k),$.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I}"/></svg>`,$.onclick=()=>Bu(B),$};S.append(re("span","",`\u5DE6\u53F3\u6ED1\uFF0C\u770B\u9644\u8FD1 ${y+1} / ${u.length}`));for(let B of u)T.append(re("i",B===l?"on":""));return S.append(T),M.append(D(-1,"\u4E0A\u4E00\u4E2A\u9644\u8FD1\u5730\u70B9","m15 5-7 7 7 7"),S,D(1,"\u4E0B\u4E00\u4E2A\u9644\u8FD1\u5730\u70B9","m9 5 7 7-7 7")),M}function Bu(l){let u=zi,y=ra,M=y.indexOf(u);if(!u||M<0||y.length<2)return;let S=y[(M+l+y.length)%y.length],T=At("#card"),D=()=>{T.classList.remove("leave-l","leave-r"),Du=l,kr(S,!1,{recentre:!0})};if(Br)return D();T.classList.add(l>0?"leave-l":"leave-r"),setTimeout(D,150)}{let l=At("#card"),u=null,y=0;l.addEventListener("pointerdown",B=>{u=null,!(!B.isPrimary||B.button!==0||!l.classList.contains("show")||B.target.closest(".card-hero,button,a,summary,input,.card-near"))&&(u={id:B.pointerId,x:B.clientX,y:B.clientY,on:!1})}),l.addEventListener("pointermove",B=>{if(!u||B.pointerId!==u.id)return;let k=B.clientX-u.x,I=B.clientY-u.y;if(!u.on){if(Math.abs(I)>12&&Math.abs(I)>Math.abs(k)){u=null;return}if(Math.abs(k)<12||Math.abs(k)<Math.abs(I)*1.3)return;u.on=!0,l.classList.add("swiping")}l.style.setProperty("--swipe",(k*.6).toFixed(1)+"px")});let M=B=>{if(!u||B.pointerId!==u.id)return;let k=u;if(u=null,!k.on)return;l.classList.remove("swiping"),l.style.removeProperty("--swipe");let I=B.clientX-k.x;B.type==="pointerup"&&Math.abs(I)>60&&ra.length>1&&(y=performance.now()+350,Bu(I<0?1:-1))};l.addEventListener("pointerup",M),l.addEventListener("pointercancel",M),l.addEventListener("click",B=>{performance.now()<y&&(y=0,B.preventDefault(),B.stopPropagation())},!0);let S=0,T=0,D=0;l.addEventListener("wheel",B=>{!l.classList.contains("show")||Math.abs(B.deltaX)<=Math.abs(B.deltaY)||B.target.closest(".card-hero")||(B.preventDefault(),clearTimeout(D),D=setTimeout(()=>{S=0},180),!(performance.now()<T)&&(S+=B.deltaX,Math.abs(S)>50&&(Bu(S>0?1:-1),S=0,T=performance.now()+650)))},{passive:!1})}let mx=()=>{let[l,u]=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1}).split(":").map(Number);return l*60+u},zu=l=>`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`,gx=l=>l>=60?`\u8FD8\u6709 ${Math.floor(l/60)} \u5C0F\u65F6 ${l%60} \u5206`:`\u8FD8\u6709 ${l} \u5206\u949F`;function xx(l){let u=mx(),y=[];l.category==="temple"&&y.push(u<360?["shut","\u6E05\u6668\uFF0C\u5F00\u95E8\u65F6\u95F4\u4EE5\u73B0\u573A\u4E3A\u51C6","17:00 \u505C\u6B62\u63A5\u5F85"]:u<1020?[1020-u<=60?"soon":"ok","\u4ECA\u5929 17:00 \u505C\u6B62\u63A5\u5F85",gx(1020-u)]:["shut","\u4ECA\u5929\u5DF2\u505C\u6B62\u63A5\u5F85","\u660E\u5929\u518D\u6765"]);for(let S of l.transit||[]){let T=[...String(S.hours||"").matchAll(/(\d{1,2}):(\d{2})\s*[–—-]\s*(\d{1,2}):(\d{2})/g)].map(k=>[Number(k[1])*60+Number(k[2]),Number(k[3])*60+Number(k[4])]);if(!T.length)continue;let D=Math.min(...T.map(k=>k[0])),B=Math.max(...T.map(k=>k[1]));y.push(u<D?["shut",`${S.route}\u8FD8\u6CA1\u5F00`,`${zu(D)} \u8D77`]:u<B?[B-u<=60?"soon":"ok",`${S.route}\u8FD0\u8425\u4E2D`,`\u6700\u665A\u7EA6 ${zu(B)}`]:["shut",`${S.route}\u4ECA\u5929\u5DF2\u6536\u73ED`,`\u660E\u65E9 ${zu(D)} \u8D77`])}if(!y.length)return null;let M=re("div","open-status-list");for(let[S,T,D]of y){let B=re("p","open-status "+S);B.append(re("i"),re("span","",T),re("small","",D)),M.append(B)}return M.append(re("small","open-note","\u6309\u5317\u4EAC\u65F6\u95F4\uFF0C\u4F9D\u636E\u6E38\u89C8\u987B\u77E5\u548C\u4EA4\u901A\u4FE1\u606F\uFF1B\u4EE5\u73B0\u573A\u516C\u793A\u4E3A\u51C6")),M}let Bp='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',yx=l=>[l.displayName||(l.featured?l.shortName:l.n),l.highlight,l.featured?At("#card .lead")?.textContent:l.note,...(l.story||[]).map(u=>u.text)].filter(Boolean).join("\u3002");function zp(l){let u=re("button","btn listen");return u.type="button",u.setAttribute("aria-label","\u542C\u8BB2\u89E3"),u.innerHTML=Bp,u.onclick=()=>_x(l),u}function kp(l){let u=At("#card .listen");u&&(u.classList.toggle("on",l),u.innerHTML=l?'<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span>':Bp,u.setAttribute("aria-label",l?"\u505C\u6B62\u8BB2\u89E3":"\u542C\u8BB2\u89E3"))}function sl(){if(yo){yo=null;try{speechSynthesis.cancel()}catch{}}kp(!1)}function _x(l){if(!("speechSynthesis"in window)){uo("\u8FD9\u4E2A\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u6717\u8BFB");return}if(yo===l){sl();return}sl();let u=new SpeechSynthesisUtterance(yx(l));u.lang="zh-CN",u.rate=.95;let y=speechSynthesis.getVoices().find(M=>/^zh[-_]CN/i.test(M.lang));y&&(u.voice=y),u.onend=u.onerror=()=>{yo===l&&sl()},yo=l,speechSynthesis.speak(u),kp(!0)}let di=(vr.get("trip")||"").split("|").map(l=>vu.get(l)).filter(Boolean),ku=l=>l.displayName||(l.featured?l.shortName:l.n),Hp=l=>di.includes(l);function Hu(){vr.set("trip",di.map(l=>l.n).join("|"))}function Vp(l){let u=Hp(l),y=re("button","btn trip-add"+(u?" on":""));return y.type="button",y.setAttribute("aria-pressed",String(u)),y.innerHTML=Fu,y.append(u?"\u5DF2\u5728\u884C\u7A0B":"\u52A0\u5165\u884C\u7A0B"),y.onclick=()=>bx(l,y),y}function vx(l){let u=re("div","card-tools");return u.append(Vp(l)),(l.highlight||l.note||l.story?.length)&&u.append(zp(l)),u}function bx(l,u){if(Hp(l))di=di.filter(y=>y!==l),uo(`\u5DF2\u4ECE\u884C\u7A0B\u79FB\u9664\u300C${ku(l)}\u300D`);else if(di.length>=12){uo("\u884C\u7A0B\u6700\u591A\u653E 12 \u5904");return}else di.push(l),Mx(u),uo(`\u5DF2\u52A0\u5165\u884C\u7A0B\uFF0C\u5171 ${di.length} \u5904`);if(Hu(),cc(),u?.isConnected){let y=Vp(l);u.replaceWith(y),y.focus({preventScroll:!0})}}function Gp(){let l=At("#trip-count");l.classList.remove("bump"),l.offsetWidth,l.classList.add("bump")}function Mx(l){let u=At("#trip-open"),y=l?.getBoundingClientRect(),M=u?.getBoundingClientRect();if(Br||!y?.width||!M?.width)return Gp();let S=re("div","trip-flyer");S.innerHTML=Fu,At("#app").append(S);let T=y.left+y.width/2,D=y.top+y.height/2,B=M.left+M.width/2,k=M.top+M.height/2,I=(T+B)/2,$=Math.min(D,k)-90,q=[];for(let X=0;X<=12;X++){let nt=X/12,Y=(1-nt)**2*T+2*(1-nt)*nt*I+nt*nt*B,ot=(1-nt)**2*D+2*(1-nt)*nt*$+nt*nt*k;q.push({transform:`translate(${Y}px,${ot}px) scale(${1+.4*Math.sin(Math.PI*nt)-.4*nt})`})}S.animate(q,{duration:650,easing:"cubic-bezier(.45,0,.25,1)"}).onfinish=()=>{S.remove(),Gp()}}function cc(){let l=At("#trip-count");l.hidden=!di.length,l.textContent=di.length,At("#trip-open").setAttribute("aria-label",di.length?`\u6211\u7684\u884C\u7A0B\uFF1A${di.length} \u5904`:"\u6211\u7684\u884C\u7A0B");for(let y of Us){if(!y.el)continue;let M=y.el.querySelector("button"),S=di.indexOf(y);y.trip=S>=0,y.trip?M.dataset.trip=S+1:delete M.dataset.trip}let u=At("#trip");if(u.replaceChildren(),!di.length)u.append(re("h3","","\u8FD8\u6CA1\u6709\u52A0\u5165\u5730\u70B9"),re("p","trip-empty",'\u6253\u5F00\u4EFB\u610F\u5730\u70B9\u5361\u7247\uFF0C\u70B9"\u52A0\u5165\u884C\u7A0B"\uFF0C\u5B83\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\uFF1B\u5730\u56FE\u4E0A\u4E5F\u4F1A\u6309\u987A\u5E8F\u6807\u51FA 1\u30012\u30013\u3002'));else{let y=re("div","trip-head"),M=re("button","btn trip-show","\u5728\u5730\u56FE\u4E0A\u770B\u5168\u90E8"),S=re("button","btn ghost trip-clear","\u6E05\u7A7A");M.type=S.type="button",M.onclick=Sx,S.onclick=()=>{di=[],Hu(),cc()},y.append(re("h3","",`\u6211\u7684\u884C\u7A0B \xB7 ${di.length} \u5904`),M,S);let T=re("ol","trip-list");di.forEach((D,B)=>{let k=re("li"),I=re("button","trip-go"),$=re("button","trip-rm icon-btn");I.type=$.type="button",I.append(re("span","n",String(B+1)),ku(D)),I.onclick=()=>kr(D,!0),$.innerHTML=Lp,$.setAttribute("aria-label","\u4ECE\u884C\u7A0B\u79FB\u9664 "+ku(D)),$.onclick=()=>{di=di.filter(q=>q!==D),Hu(),cc()},k.append(I,$),T.append(k)}),u.append(y,T)}G=!0}function Sx(){if(!di.length)return;let l=di.reduce((M,S)=>M+S.x,0)/di.length,u=di.reduce((M,S)=>M+S.z,0)/di.length,y=Math.max(...di.map(M=>Math.hypot(M.x-l,M.z-u)));Dn&&fc(Gu()),nc(),Ms(Ns(l,u,ci(y*2.8+500,700,7500),ec(),52),1100)}At("#trip-open").onclick=()=>vo("trip"),cc();let Wp=new qh,Xp=new ue;function Ex(l){if(Ai.active||!Jt.visible)return;Xp.set(l.clientX/innerWidth*2-1,-l.clientY/innerHeight*2+1),Wp.setFromCamera(Xp,ie);let u=Wp.intersectObjects(zn,!0)[0],y=u&&Dm(u.object,W1,vu);if(y){kr(y,!1);return}let M=u&&Nm(u.object,u.faceIndex,e.buildings,bp);M?.style==="temple"?hx(M):Dn&&sa()}let qp=l=>Jl==="all"||(Y1[Jl]||[Jl]).includes(l.category);function wx(l,u=Ko){return qp(l)&&vp.score(l,u)>=0}function hc(l){let u=At("#place-list");u.classList.toggle("animate",!!l),u.replaceChildren();let y=vp.search(Ko,{accept:S=>qp(S)&&($r(Ko)?!0:S.searchable||S===Sr)});At("#list-summary").textContent=`${y.length} \u4E2A\u7ED3\u679C \xB7 \u53EF\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u516C\u5171\u8BBE\u65BD\u4E0E\u5C45\u4E4B\u6797`;let M=y.slice(0,Ko?400:220);M.forEach((S,T)=>{let D=re("button","place-item"+(S===Sr?" featured":"")+(S===zi?" selected":""));l&&(D.style.animationDelay=Math.min(T,14)*16+"ms"),D.dataset.name=S.n,D.dataset.placeId=S.placeId,D.type="button",D.append(re("span","pi-icon c-"+S.category,S===Sr?"\u5BBF":q1[S.category]||"\xB7"));let B=re("span","pi-text");B.append(re("strong","",S.displayName||(S===Sr?S.shortName:S.n)),re("small",bu(S)?"estimate":"",S===Sr?`\u7CBE\u9009\u6C11\u5BBF \xB7 ${S.address}`:[Up[S.category],S.highlight||(S.viewing?`\u53EF\u8FDC\u773A${S.viewing.name}`:S.zone)].filter(Boolean).join(" \xB7 ")+(bu(S)?" \xB7 \u4F4D\u7F6E\u5F85\u6838":""))),D.append(B),D.onclick=()=>kr(S,!0),u.append(D)}),y.length>M.length&&u.append(re("p","empty",`\u53E6\u6709 ${y.length-M.length} \u4E2A\u70B9\u4F4D\u672A\u5217\u51FA\uFF0C\u8BF7\u8F93\u5165\u540D\u79F0\u3001\u95E8\u724C\u6216\u6751\u540D\u7F29\u5C0F\u8303\u56F4\u3002`)),y.length||u.append(re("p","empty","\u6CA1\u6709\u5339\u914D\u7684\u5730\u70B9\u3002\u53EF\u4EE5\u641C\u5BFA\u5E99\u3001\u666F\u70B9\u3001\u6751\u540D\u6216\u8F66\u7AD9\u3001\u516C\u5395\u3001\u505C\u8F66\u573A\uFF0C\u4F8B\u5982\u201C\u5316\u57CE\u5BFA\u201D\u201C\u51E4\u51F0\u677E\u201D\u201C\u8F66\u7AD9\u201D\u3002"))}let Tx=Rm(At("#search"),l=>{Ko=l,G=!0,hc()}),Vu=()=>Tx.flush(),Yp=()=>{At("#hot-picks").hidden=!!At("#search").value.trim()};At("#search").addEventListener("input",Yp),At("#hot-picks").addEventListener("click",l=>{let u=l.target.closest("button");if(!u)return;let y=At("#search");y.value=u.textContent,y.dispatchEvent(new Event("input",{bubbles:!0})),Vu(),Yp(),y.focus({preventScroll:!0})}),At("#search").addEventListener("keydown",l=>{if(l.key!=="Enter"||l.isComposing)return;Vu();let u=At("#place-list .place-item");u&&(l.preventDefault(),u.click())}),Li("[data-category]").forEach(l=>l.onclick=()=>{Vu(),Jl=l.dataset.category,Li("[data-category]").forEach(u=>u.classList.toggle("active",u===l)),hc(!0)}),hc();function $p(){Cp(At(".panel-tabs"),At(".panel-tabs .active"),"--tab-x","--tab-w")}function uc(l){let u=At(".panel-tabs .active")?.dataset.tab;Li(".panel-tabs [data-tab]").forEach(y=>{let M=y.dataset.tab===l;y.classList.toggle("active",M),y.setAttribute("aria-selected",M),y.tabIndex=M?0:-1}),Li(".tab-pane").forEach(y=>y.hidden=y.id!=="tab-"+l),l==="places"&&u!=="places"&&hc(!0),$p()}function vo(l){let u=At("#panel"),y=document.activeElement;u.classList.contains("closed")&&!u.contains(y)&&(Nu=y!==document.body?y:null),fi?.stopPreview(),!Dn&&(At("#card").classList.contains("show")||Ai.destination?.onDone)&&sa(!1),Ai.cancel(),l&&uc(l),il("directory"),u.classList.remove("closed"),rl(),requestAnimationFrame($p);let M=At(".tab-pane:not([hidden])");_o(M?.id==="tab-places"?At("#search"):M?.id==="tab-routes"&&!At("#route-detail").hidden?At("#route-detail"):At('.panel-tabs [aria-selected="true"]'))}Li(".panel-tabs [data-tab]").forEach(l=>l.onclick=()=>uc(l.dataset.tab)),uc("routes"),x1(e,At("#guide")),At(".panel-tabs").addEventListener("keydown",l=>{let u=Li(".panel-tabs [data-tab]"),y=u.indexOf(document.activeElement),M={ArrowLeft:y-1,ArrowRight:y+1,Home:0,End:u.length-1}[l.key];if(y<0||M===void 0)return;l.preventDefault();let S=u[(M+u.length)%u.length];uc(S.dataset.tab),S.focus()});function Gu(){let l=At("#panel"),u=l.contains(document.activeElement);return l.classList.add("closed"),At("#search").blur(),rl(),u}function fc(l){(l||tl())&&ac(Nu,At("#route-hud .rh-list"),At("#search-open")),Nu=null}At("#panel-close").onclick=()=>{let l=fi?.active&&!fi.canResume&&!At("#tab-routes").hidden,u=Gu();l&&(fi.close(),Pu("town")),fc(u)},At("#search-open").onclick=()=>{vo("places"),Dn&&(At("#panel").classList.add("expanded"),dispatchEvent(new Event("sheetchange")))},At("#panel-open").onclick=()=>vo(At(".panel-tabs .active")?.dataset.tab||"routes"),Dn&&At("#panel").classList.add("closed"),At("#featured-cta").onclick=()=>{kr(Sr,!0),Li("[data-view]").forEach(l=>l.classList.toggle("active",l.id==="featured-cta")),ja()};let dc=()=>Dn&&At("#panel").classList.contains("closed")&&At("#panel").offsetWidth>innerWidth*.6,Ax=document.body.appendChild(re("div","sb-probe")),pc=()=>{let l=At("#panel .sheet-grip"),u=At(".panel-tabs");return Math.round((l?.offsetHeight||20)+u.offsetHeight+14+Ax.offsetHeight)},Zp=()=>dc()&&!document.body.matches(".card-open,.route-on,.settings-open,.map-chrome-hidden"),Wu=null;At("#panel").addEventListener("pointerdown",l=>{Wu=dc()&&l.isPrimary?{id:l.pointerId,y:l.clientY}:null}),At("#panel").addEventListener("pointerup",l=>{let u=Wu;Wu=null,u&&l.pointerId===u.id&&u.y-l.clientY>24&&dc()&&vo(At(".panel-tabs .active")?.dataset.tab)}),At("#panel").addEventListener("click",l=>{if(!dc())return;let u=l.target.closest(".panel-tabs [data-tab]");l.preventDefault(),l.stopPropagation(),vo(u?u.dataset.tab:At(".panel-tabs .active")?.dataset.tab)},!0),At("#settings-toggle").onclick=()=>{let l=At("#settings").classList.contains("collapsed");l&&il("settings"),nl(l)},nl(!1);function Rx(){let l=innerWidth,u=innerHeight,y=At("#panel"),M=At("#card"),S=!y.classList.contains("closed"),T=At("#route-hud"),D=At(".stamp-row"),B=D,k=document.body.classList.contains("map-chrome-hidden")?0:Dn?At("#topbar").getBoundingClientRect().bottom:0,I=u,$=0,q=l,X=!!B?.offsetWidth&&getComputedStyle(B).visibility!=="hidden";if(Dn)S?y.offsetWidth>l*.6?I=y.offsetTop:q=y.offsetLeft:(Zp()&&(I=Math.min(I,u-pc())),l>u&&X&&(q=D.offsetLeft-8));else{$=Jp(M.classList.contains("show")?M:S?y:null),X&&(q=D.offsetLeft-12);let nt=At(".map-meta");nt.offsetHeight&&(I=Math.min(u,nt.offsetTop-8))}return!T.hidden&&T.offsetParent&&(k=Math.max(k,T.getBoundingClientRect().bottom)),{left:$,top:k,right:q,bottom:I,shiftX:Vr.x,shiftY:Vr.y}}let Cx="#topbar,#map-hint,.stamp-tools,.tool-layers,.tool-panel,.map-meta>*,#route-hud,#flight-hint,.settings-wrap";function Px(){let l=[];for(let u of Li(Cx)){if(!u.offsetWidth||u.closest(".is-hidden")||getComputedStyle(u).visibility==="hidden")continue;let y=u.getBoundingClientRect();l.push([y.left,y.top,y.right,y.bottom])}return l}fi=p1({routes:e.routes||[],scene:zt,world:Ft,camera:ie,controls:Ee,hAt:d,realH:x,fly:Ms,pose:Ns,openPanel:vo,isMobile:()=>Dn,visibleRect:Rx,covers:Px,onFrame:l=>Ep.push(l),cancelFlight:()=>{Ai.destination?.onDone||Ai.cancel()},onPlaybackChange:()=>{cr=null,ta&&ts(),cx()},closeSheetsForRoute:()=>{let l=document.activeElement,u=Dn&&!At("#panel").classList.contains("closed")&&At("#panel").contains(l)||At("#card").classList.contains("show")&&At("#card").contains(l);sa(!1),Dn&&At("#panel").classList.add("closed"),rl(),u&&_o(At("#route-hud .rh-play"))}}),At("#route-hud .rh-close").onclick=()=>{let l=At("#route-hud").contains(document.activeElement),u=At("#card").classList.contains("show"),y=!!Ai.destination?.onDone;fi.close(),u||y?Os={...Cu(),view:"town"}:Pu("town"),(l||tl())&&ac(u?At("#card .card-head h2"):null,y?el:null,!Dn&&!At("#panel").classList.contains("closed")?At("#route-list .route-card"):null,At("#search-open"))},E1({compact:tp,closePanel:()=>fc(Gu())}),addEventListener("sheetchange",()=>ts());for(let l of Li(".kind"))l.setAttribute("aria-pressed",String(!Qo.has(l.dataset.kind))),l.onclick=()=>{let u=l.dataset.kind,y=Qo.has(u);y?Qo.delete(u):Qo.add(u),l.setAttribute("aria-pressed",String(y)),l.classList.remove("flip"),l.offsetWidth,l.classList.add("flip"),vr.set("hiddenKinds",[...Qo].join(",")),G=!0};At("#layer-buildings").onchange=l=>Jt.visible=l.target.checked,At("#layer-trees").onchange=l=>{gp=l.target.checked,xp()},At("#layer-trails").onchange=l=>Nt.visible=l.target.checked,At("#height").oninput=l=>{Ee.dispatchEvent({type:"gesturestart"});let u=Ft.scale.y;f=+l.target.value;let y=f/h;l.target.style.setProperty("--fill",(f-1)/.8*100+"%"),Ft.scale.y=y,At("#height-value").textContent=f===1?"\u771F\u5B9E\u6BD4\u4F8B \xD71.0":`\u5730\u5F62\u589E\u5F3A \xD7${f.toFixed(1)}`;let M=d(Ee.target.x,Ee.target.z)*(y-u);if(Ee.target.y+=M,ie.position.y+=M,Os){let S=d(Os.target.x,Os.target.z)*(y-u);Os.target.y+=S,Os.pos.y+=S}for(let S of Us)S.label&&(S.label.position.y=(S.top+5)*y);for(let S of Ql)S.label.position.y=(S.top+4)*y},At("#data-content").innerHTML=T1({W:n,D:s,stats:e.stats,transit:e.transit,places:Us});let mc=null;At("#guide-data")?.addEventListener("click",l=>{mc=l.currentTarget,il("data"),At("#data-dialog").showModal(),ts()}),At("#data-close").onclick=Ou,At("#data-dialog").onclick=l=>{l.target===At("#data-dialog")&&Ou()},At("#data-dialog").addEventListener("close",()=>{ta&&(mc?(vo("guide"),_o(mc)):ts(),mc=null)});let Lx=43,Hr={x:0,y:0},Vr={x:0,y:0};function Xu(){let l=innerWidth,u=innerHeight,{x:y,y:M}=Hr,S=l+2*Math.abs(y),T=u+2*Math.abs(M);ie.aspect=S/T,ie.fov=Math.atan(Math.tan(Lx*Math.PI/360)*T/u)*360/Math.PI,S>l+1||T>u+1?ie.setViewOffset(S,T,y>0?2*y:0,M>0?2*M:0,l,u):ie.clearViewOffset(),ie.updateProjectionMatrix()}function Jp(l){return l&&l.offsetWidth?l.offsetLeft+l.offsetWidth+12:0}function ts(){let l=innerWidth,u=innerHeight,y=At("#card"),M=At("#panel"),S=document.body,T=!M.classList.contains("closed"),D=y.classList.contains("show"),B=!At("#settings").classList.contains("collapsed"),k=!!Ai.destination?.onDone,I=0,$=0,q=At("#viewer").classList.contains("show"),X=T||D||k||!!fi?.active||At("#data-dialog").open||q,nt=Dn?X||B:!!fi?.active;S.classList.toggle("panel-open",T),S.classList.toggle("card-open",D),S.classList.toggle("settings-open",B),S.classList.toggle("card-flight",k),S.classList.contains("map-chrome-hidden")!==nt&&(S.classList.toggle("map-chrome-hidden",nt),nt&&mE.stop());for(let ft of Li(".map-chrome")){let Lt=Dn?ft.id==="settings"?X:nt:nt&&ft.matches("#topbar,#map-hint");if(ft.inert!==(Lt||q)&&(ft.inert=Lt||q),ft.classList.contains("is-hidden")!==Lt){ft.classList.toggle("is-hidden",Lt),ft.setAttribute("aria-hidden",String(Lt)),ft.matches("button")&&(ft.disabled=Lt);for(let ct of ft.querySelectorAll("button"))ct.disabled=Lt}}for(let ft of At("#app").children){if(ft.id==="viewer"||ft.matches(".map-chrome,dialog"))continue;let Lt=q||ft.id==="panel"&&!Dn&&D;ft.inert!==Lt&&(ft.inert=Lt)}let Y=At("#flight-hint"),ot=!Br&&k&&!!Y.querySelector(".fh-name").textContent;if(ot&&!Y.classList.contains("show")?$o(Y):!ot&&Y.classList.contains("show")&&fo(Y,240),!Dn)I=-Jp(D?y:T||k?M:null)/2;else{let ft=D?y:T?M:null;if(ft&&ft.offsetWidth>l*.6){let Lt=At("#topbar"),ct=nt?ft===y?8:0:Lt.offsetTop+Lt.offsetHeight;$=Math.max(0,u/2-(ct+ft.offsetTop)/2)}else if(ft)I=Math.max(0,(l-ft.offsetLeft)/2);else if(Dn&&!nt&&M.offsetWidth>l*.6){let Lt=At("#topbar");$=Math.max(0,u/2-(Lt.offsetTop+Lt.offsetHeight+u-pc())/2)}}Vr={x:I,y:$},ta||(Hr={x:I,y:$},Xu())}function rl(){G=!0,bo(),b.setCeiling(w()),Z(P);let l=innerWidth,u=innerHeight,y=tp(),M=y!==Dn;M&&(Dn=y,y&&(At("#panel").classList.add("closed"),nl(!1)),g.shadowMap.enabled=we.castShadow=O()),g.setSize(l,u),C.setSize(l,u);let S=!Dn&&!At("#panel").classList.contains("closed");document.body.classList.toggle("with-panel",S),Dn&&document.documentElement.style.setProperty("--peek",pc()+"px"),ts(),Xu(),ja(),M&&zi&&At("#card").classList.contains("show")&&!Ai.active&&Ms(zi.featured?Ru():Rp(zi),700)}function oa(){let l=window.visualViewport,u=l?l.height:innerHeight,y=document.activeElement===At("#search"),M=Dn&&y&&l?Math.max(0,innerHeight-l.height-l.offsetTop):0;document.documentElement.style.setProperty("--visible-height",`${Math.round(u)}px`),document.documentElement.style.setProperty("--keyboard-inset",M>120?`${Math.round(M)}px`:"0px"),document.body.classList.toggle("keyboard-open",M>120)}window.visualViewport?.addEventListener("resize",oa),window.visualViewport?.addEventListener("scroll",oa),addEventListener("focusin",oa),addEventListener("focusout",()=>requestAnimationFrame(oa)),addEventListener("resize",oa),oa(),addEventListener("keydown",l=>{let u=At("#viewer");if(!u.hidden){l.key==="Escape"?sx():(l.key==="ArrowLeft"||l.key==="ArrowRight")&&u._go(l.key==="ArrowLeft"?-1:1);return}if(l.key==="Escape"&&!At("#data-dialog").open){let y=At("#panel"),M=Dn&&!y.classList.contains("closed"),S=y.contains(document.activeElement);sa(),il("detail"),Dn||nl(!1),M&&fc(S)}}),addEventListener("resize",rl),rl();let ol=new W;function jp(l,u=4,y=0){let M=ie.position,S=l.label.position,T=y?1-y/Math.max(y*1.2,M.distanceTo(S)):1;for(let D=2;D<24&&D/24<T;D++){let B=D/24,k=M.x+(S.x-M.x)*B,I=M.z+(S.z-M.z)*B;if(!(Math.abs(k)>n/2||Math.abs(I)>s/2)&&d(k,I)*Ft.scale.y>M.y+(S.y-M.y)*B+u)return!0}return!1}let Kp="#topbar,#map-hint,.stamp-tools,.tool-layers,.tool-panel,.map-meta,#route-hud,#flight-hint,#panel,#card,.settings-wrap";function Qp(l){let u=0,y=0;for(let M=l;M;M=M.offsetParent)u+=M.offsetLeft,y+=M.offsetTop;return[u,y,u+l.offsetWidth,y+l.offsetHeight]}function Ix(){let l=innerWidth,u=innerHeight,y=!At("#settings").classList.contains("collapsed");ht=!1,vt=[],Zt++;for(let M of Li(Kp)){if(!M.offsetWidth||M.closest(".is-hidden")||M.id==="panel"&&M.classList.contains("closed")&&!Zp()||(M.id==="card"||M.id==="flight-hint")&&!M.classList.contains("show")||M.matches(".settings-wrap")&&!y||getComputedStyle(M).visibility==="hidden")continue;let S=Qp(M);M.id==="panel"&&M.classList.contains("closed")&&(S[1]=u-pc()),M.matches(".sheet")?(Dn?M.offsetWidth>l*.6?(S[0]=0,S[2]=l):(S[1]=0,S[2]=l):S[0]=S[1]=0,S[3]=u):(S[0]<16&&(S[0]=0),l-S[2]<16&&(S[2]=l),S[1]<16&&(S[1]=0),u-S[3]<16&&(S[3]=u)),(M.matches(".sheet")||Dn&&M.matches(".settings-wrap"))&&S.push(1),vt.push(S)}}function bo(){ht=!0,bo.t||(G=!0),clearTimeout(bo.t),bo.t=setTimeout(()=>{bo.t=0,ht=G=!0},520)}{let l=new MutationObserver(bo),u=window.ResizeObserver&&new ResizeObserver(bo);l.observe(document.body,{attributes:!0,attributeFilter:["class"]});for(let y of Li(Kp))l.observe(y,{attributes:!0,attributeFilter:["class","hidden"]}),u?.observe(y)}function Dx(l,u){let y=l.pos;if(y&&y.ox===u.ox&&y.oy===u.oy&&y.len===u.len&&y.ang===u.ang)return;l.pos=u;let M=l.el.style;M.setProperty("--dx",u.ox+"px"),M.setProperty("--dy",u.oy+"px"),M.setProperty("--len",u.len+"px"),M.setProperty("--ang",u.ang+"deg")}let Ux=l=>({ox:0,oy:-l.stem,len:l.stem,ang:-90});function Nx(l,u=!1){K++;let y=!1;j.length=0;let M=At("#layer-labels").checked,S=[],T=innerWidth,D=innerHeight,B=ie.position,k=_p??(Dn?28:60);M&&!l&&ht&&Ix();let I=l||(M?vt:[]),$=I.filter(z=>z[4]),q=I.filter(z=>!z[4]),X=!At("#panel").classList.contains("closed")&&!At("#tab-places").hidden,nt=document.body.classList.contains("route-on");for(let z of Q1){let lt=z.label.position,yt=Math.hypot(lt.x-B.x,lt.y-B.y,lt.z-B.z),rt=z===zi?2:z.trip?Math.max(1,z.tier||0):z.tier||0,gt=M&&Sp(z)&&(!nt||z===zi)&&(yt<z.limit||z===zi||z.trip||z.hall&&z.parent===zi&&yt<900)&&(z.road||z.hall||z.featured||z===zi||!X||wx(z,Ko)),ut=0,at=0;if(gt){ol.copy(lt).project(ie),ut=(ol.x+1)*T/2,at=(1-ol.y)*D/2;let Ct=z.labelWidth/2,Le=at-z.labelHeight;if(ol.z>1||ol.z<0||(rt?ut<4||ut>T-4||at<4||at>D-8:ut<Ct+4||ut>T-Ct-4||Le<4||at>D-18))gt=!1;else if(rt){for(let It of rt>1?$:I)if(ut>It[0]&&ut<It[2]&&at>It[1]&&at<It[3]){gt=!1;break}}else for(let It of I)if(ut-Ct<It[2]&&ut+Ct>It[0]&&Le<It[3]&&at+4>It[1]){gt=!1;break}}if(gt&&!z.road&&!z.featured){let Ct=rt?jp(z,z.occ?0:10,150):jp(z);Ct!==z.occ?(z.occN=(z.occN||0)+1,z.occ===void 0||z.occN>=2?(z.occ=Ct,z.occN=0):y=!0):z.occN=0,z.occ&&(gt=!1)}S.push({p:z,dist:yt,x:ut,y:at,v:gt,tier:rt})}S.sort((z,lt)=>!!lt.p.featured-!!z.p.featured||(lt.p===zi)-(z.p===zi)||lt.tier-z.tier||z.p.p-lt.p.p||z.dist-lt.dist),jl=0;let Y=(z,lt)=>Math.max(0,Math.min(z[2],lt[2])-Math.max(z[0],lt[0]))*Math.max(0,Math.min(z[3],lt[3])-Math.max(z[1],lt[1])),ot=(z,lt,yt)=>z>yt[0]&&z<yt[2]&&lt>yt[1]&&lt<yt[3],ft=(z,lt,yt,rt,gt)=>{let ut=0,at=1,Ct=yt-z,Le=rt-lt;for(let[It,oe]of[[-Ct,z-gt[0]],[Ct,gt[2]-z],[-Le,lt-gt[1]],[Le,gt[3]-lt]])if(It){let Pt=oe/It;if(It<0){if(Pt>at)return!1;Pt>ut&&(ut=Pt)}else{if(Pt<ut)return!1;Pt<at&&(at=Pt)}}else if(oe<0)return!1;return at-ut>.02},Lt=(z,lt)=>{let yt=(rt,gt,ut)=>(gt[0]-rt[0])*(ut[1]-rt[1])-(gt[1]-rt[1])*(ut[0]-rt[0]);return yt(z[0],z[1],lt[0])*yt(z[0],z[1],lt[1])<0&&yt(lt[0],lt[1],z[0])*yt(lt[0],lt[1],z[1])<0},ct=[],Dt=[],Wt=S.filter(z=>z.v&&z.tier).map(z=>[z.x,z.y,z.p]),St=0;for(let z of S){let lt=null;if(z.v){let yt=z.p,rt=yt.labelWidth/2,gt=yt.labelHeight-yt.stem,ut=[z.x,z.y],at=(Ct,Le)=>{let It=[z.x+Ct-rt,z.y+Le-gt,z.x+Ct+rt,z.y+Le],oe=ci(z.x,It[0],It[2]),Pt=ci(z.y,It[1],It[3]),Xt=Math.hypot(oe-z.x,Pt-z.y);return{ox:Math.round(Ct*2)/2,oy:Math.round(Le*2)/2,len:Xt<3?0:Math.round(Xt*2)/2,ang:Math.round(Math.atan2(Pt-z.y,oe-z.x)*180/Math.PI),r:It,t:[oe,Pt]}};if(z.tier){let Ct=[at(0,-yt.stem)],Le=yt.pos;Le&&Ct.push(at(Le.ox,Le.oy));let It=Tt=>{let Ot=Math.max(0,2-Tt.r[0])+Math.min(0,T-2-Tt.r[2]),it=Math.max(0,2-Tt.r[1])+Math.min(0,D-2-Tt.r[3]);return Ot||it?at(Tt.ox+Ot,Tt.oy+it):null},oe=q.some(Tt=>ot(z.x,z.y,Tt)),Pt=oe?280:190,Xt=yt.featured?7:4;for(let Tt of oe?[10,26,48,76,110,150,200,250]:[10,26,48,76,110,150])for(let Ot=0;Ot<12;Ot++){let it=(Ot*30-90)*Math.PI/180,Ht=Math.cos(it),he=Math.sin(it),te=Math.min(Math.abs(Ht)>.001?rt/Math.abs(Ht):1e9,Math.abs(he)>.001?gt/2/Math.abs(he):1e9),De=at(Ht*(Tt+te),he*(Tt+te)+gt/2);Ct.push(De);let en=It(De);en&&Ct.push(en)}for(let Tt of q)if(!(Math.max(Tt[0]-z.x,z.x-Tt[2],Tt[1]-z.y,z.y-Tt[3])>40))for(let it of[at(0,Tt[3]+4+gt-z.y),at(0,Tt[1]-4-z.y),at(Tt[0]-4-rt-z.x,gt/2),at(Tt[2]+4+rt-z.x,gt/2)]){Ct.push(it);let Ht=It(it);Ht&&Ct.push(Ht)}let ge=null,ye=1/0,Q=null,wt=1/0;for(let Tt of Ct){let Ot=Tt.r;if(Ot[0]<1||Ot[2]>T-1||Ot[1]<1||Ot[3]>D-1||Tt.len>Pt)continue;let it=.8*Math.max(0,Tt.len-yt.stem);if(Le){let De=Math.hypot(Tt.ox-Le.ox,Tt.oy-Le.oy);it+=u?1.2*De+4*Math.max(0,De-70):De<2?-2:0}if(it>=ye)continue;let Ht=[Ot[0]-2,Ot[1]-2,Ot[2]+2,Ot[3]+2],he=0;for(let De of I)he+=4*Y(Ot,De);for(let De of ct)he+=4*Y(Ht,De);for(let[De,en,on]of Wt)(on!==yt?ot(De,en,[Ht[0]-3,Ht[1]-3,Ht[2]+3,Ht[3]+3]):Tt!==Ct[0]&&ot(De,en,[Ht[0]-Xt,Ht[1]-Xt,Ht[2]+Xt,Ht[3]+Xt]))&&(he+=on===yt?3e3:1500);for(let[De,en]of Dt)ft(De[0],De[1],en[0],en[1],[Ot[0]+3,Ot[1]+3,Ot[2]-3,Ot[3]-3])&&(he+=1200);if(z.tier<2&&he||he+it>=ye)continue;if(Tt.len){let[De,en]=Tt.t;for(let on of ct)ft(z.x,z.y,De,en,[on[0]+3,on[1]+3,on[2]-3,on[3]-3])&&(it+=1200);for(let on of Dt)Lt([ut,Tt.t],on)&&(it+=600);for(let on of q)!ot(z.x,z.y,on)&&ft(z.x,z.y,De,en,[on[0]-4,on[1]-4,on[2]+4,on[3]+4])&&(it+=900)}let te=he+it;if(te<ye&&(ye=te,ge=Tt),!he&&te<wt&&(wt=te,Q=Tt),te<=0)break}lt=z.tier>1?ge||Ct[0]:Q,lt?(ct.push([lt.r[0]-2,lt.r[1]-2,lt.r[2]+2,lt.r[3]+2]),lt.len&&Dt.push([ut,lt.t]),jl++):z.v=!1}else{let Ct=[z.x-rt-2,z.y-yt.labelHeight-2,z.x+rt+2,z.y+4];St>=k||ct.some(Le=>Y(Ct,Le))||Wt.some(([Le,It])=>ot(Le,It,Ct))||Dt.some(([Le,It])=>ft(Le[0],Le[1],It[0],It[1],Ct))?z.v=!1:(ct.push(Ct),St++,jl++)}}Dx(z.p,lt||Ux(z.p)),z.v?(z.p.label.parent||zt.add(z.p.label),z.p.label.visible=!0,j.push(z.p.label)):z.p.label.parent&&zt.remove(z.p.label)}return y}function Ox(){ex(),L.children=j.filter(u=>u.parent).concat(fi?.labelObjects||[],zr),C.render(L,ie);let l=+ea.style.zIndex||0;for(let u of fi?.labelObjects||[])if(u.element.classList.contains("named")){let y=1e3+(+u.element.style.zIndex||0);u.element.style.zIndex=y,l=Math.max(l,y+1)}ea.style.zIndex=l,Ut++}let al=0,tm=0,qu=0,gc=!1,Gr=0,Mo=0,ll=0,Fs=[],cl=16.7,So=0,Yu=0,$u=!0,Zu=!0,em=0,nm=0,im=0,sm=new Fn,rm=new Fn,om=new W,am=new _s;for(let l of["pointerdown","pointermove","wheel","keydown","input","change","click"])addEventListener(l,u=>{qu=performance.now(),l!=="pointermove"&&!na.contains(u.target)&&(cr=null),["keydown","input","change","click"].includes(l)&&(G=!0)},{capture:!0,passive:!0});function xc(l){Mo=l,Gr=performance.now()+3e3,Fs=[]}function yc(l,u){l=Math.max(0,Math.min(ep,l));let y=gi,M=br;gi=l,br=u==="emergency",(l!==y||br!==M)&&yp()}function lm(l,u){if(l.action==="resolution-down"||l.action==="resolution-up")return Z(!1,u),!0;if(l.action==="tier-down"){if($u=!1,gi>0)yc(Mo===2&&gi>ll?ll:gi-1,"slow");else if(!br)yc(0,"emergency");else return!1;return vr.set("autoTier",gi),!0}return!1}function Fx(l,u){if(!(u-R<500)){if(Gr){if(u<Gr-2200||(Fs.push(Math.min(l,250)),u<Gr||Fs.length<12))return;let y=b.observe(Fs,u);if(cl=y.mean,So=0,lm(y,u)){xc(Mo===2&&gi>ll?2:1);return}if(Gr=0,Fs=[],Yu=u+3e3,Mo===1&&$u&&y.fast&&b.limit===b.ceiling&&gi<ep&&!br){$u=!1,ll=gi,yc(gi+1,"probe"),xc(2);return}Mo===2&&y.mean>22&&yc(ll,"probe-revert"),Mo=0,vr.set("autoTier",gi);return}if(cl=So?cl+(Math.min(l,250)-cl)*.05:Math.min(l,250),So++,Fs.push(Math.min(l,250)),Fs.length>240&&Fs.shift(),u>Yu&&So>45){let y=b.observe(Fs,u);lm(y,u),So=0,Fs=[],Yu=u+3e3}}}document.addEventListener("visibilitychange",()=>{document.hidden&&(cr=null),al=0,gc=!1,Fs=[],So=0,G=!0,!document.hidden&&Gr&&xc(Mo)});function cm(l){if(requestAnimationFrame(cm),document.hidden){al=0;return}let u=al?l-al:16.7;al=l;for(let $ of Ep)$(l,u);Ai.update(l);let y=Ee.update(),M=Hr.x!==Vr.x||Hr.y!==Vr.y;if(M){let $=Br?1:1-Math.pow(.86,u/16.7);for(let q of["x","y"])Hr[q]+=(Vr[q]-Hr[q])*$,Math.abs(Hr[q]-Vr[q])<.4&&(Hr[q]=Vr[q]);Xu()}let S=or&&!Gr&&!Ai.active&&!y&&!M&&!fi?.previewing&&l-qu>1500;if(S&&!G&&!tc&&l-tm<(l-qu>8e3?98:48)){gc=!1;return}gc&&!S?Fx(u,l):Gr||(Fs=[],So=0),gc=!0,tm=l,Z(S,l),im++;for(let $ of yu){let q=Br?$.phase:$.kind==="funicular"?(Math.sin(l/16e3)*.5+.5)*.96+.02:(l/14e4+$.phase)%1,X=$.curve.getPoint(q);$.g.position.copy(X),$.kind==="cable"&&($.g.position.y-=5.5);let nt=$.curve.getTangent(q);$.g.rotation.y=Math.atan2(-nt.z,nt.x)}let T=ie.position.distanceTo(Ee.target),D=Fr[gi];for(let $ of un)$.visible=T<D.landmarkDist;for(let $ of _u)$.update(T);for(let $ of Ja)$.trunk&&($.trunk.visible=T<D.trunkDist);for(let $ of Ti)$.visible=T<D.detailDist;if(po){let $=ie.position.distanceTo(po.position),q=ci($/160,1,26);po.scale.setScalar(q),po.rotation.y=l/1400;let X=Sr;X?.label&&(X.label.position.y=(po.userData.base+po.userData.head*q)*Ft.scale.y+2*q)}ie.updateMatrixWorld();let B=!sm.equals(ie.matrixWorld)||!rm.equals(ie.projectionMatrix);B&&(Zu=!0);let k=G||Zu&&l-em>=110;if(k){let $=ie.position.distanceTo(om)>Math.max(.02,ie.position.distanceTo(Ee.target)*4e-4)||am.angleTo(ie.quaternion)>4e-4;om.copy(ie.position),am.copy(ie.quaternion),Zu=Nx(null,$)||$,em=l}if(k||B&&l-nm>=110){nm=l;let $=Ee.target;we.target.position.copy($),we.position.set($.x-1200,$.y+2100,$.z-1300),At("#north-arrow").style.transform=`rotate(${-ec()}deg)`,At("#scene-status").textContent=T<350?"\u5EFA\u7B51\u8FD1\u666F \xB7 \u7EC6\u90E8\u590D\u539F":T<2100?"\u4E5D\u534E\u5C71\u8857\u533A \xB7 \u62D6\u52A8\u73AF\u770B":gE.matches?"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u6EDA\u8F6E\u7F29\u653E":"\u4E5D\u534E\u5C71\u5168\u666F \xB7 \u53CC\u6307\u7F29\u653E";let q=T*2*Math.tan(43*Math.PI/360)/innerHeight*80;At("#scale-line").textContent=q>1e3?`${(q/1e3).toFixed(1)} km`:`${Math.round(q/10)*10||5} m`}Vt(),g.render(zt,ie);let I=fi?.updateLabels(l);(B||k||I||tc)&&Ox(),G=tc=!1,sm.copy(ie.matrixWorld),rm.copy(ie.projectionMatrix),++X1===30&&console.info("Map verification",JSON.stringify(window.mapDiagnostics))}function Bx(){let l=At("#map-hint");if(vr.get("hintSeen")||document.body.classList.contains("map-chrome-hidden"))return;vr.set("hintSeen","1"),$o(l);let u=()=>{fo(l,260),removeEventListener("pointerdown",u,!0)};setTimeout(u,7e3),addEventListener("pointerdown",u,!0)}ta=!0,yp(),xc(1),At("#loading").classList.add("done"),setTimeout(()=>{At("#loading").hidden=!0,Bx()},700),requestAnimationFrame(cm),window.mapDiagnostics={version:e.version,buildings:e.stats.buildings,places:Us.length,businesses:e.stats.businesses,trees:Yl.length,bamboo:mu.length,roads:e.roads.length,coordinateSystem:e.geo.crs,randomHouses:0,detailModel:"mapped footprints + area-rule facades; only \u5C45\u4E4B\u6797 named among businesses",signs:0,lanterns:Xi.length,get drawCalls(){return g.info.render.calls},get frames(){return g.info.render.frame},get pixelRatio(){return g.getPixelRatio()},get quality(){return Fr[gi].name+(br?"-":"")},get tier(){return gi},get frameMs(){return Math.round(cl*10)/10},get triangles(){return g.info.render.triangles},get visibleLabels(){return jl},get resolutionLimit(){return b.limit},get idleResolution(){return P},get spatialMode(){return _u.some(l=>l.near)?"near":"far"},get labelPasses(){return Ut},get labelSelections(){return K},get labelCovers(){return vt.map(l=>l.map(Math.round))},get coverMeasures(){return Zt},get animationUpdates(){return im}}}
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
