var mu="188";var gu=0,Za=1,xu=2;var pr=1,vu=2,ks=3,Hs=0,xn=1,Rt=2,ns=0,mr=1,Ja=2,$a=3,Ka=4,Li=5;var Gs=100,_u=101,yu=102,Mu=103,Su=104,bu=200,zn=201,Eu=202,wu=203,Tu=204,Au=205,Ru=206,Cu=207,Pu=208,Iu=209,Lu=210,Nu=211,Du=212,Uu=213,Fu=214,Ou=0,Bu=1,zu=2,ja=3,ku=4,Hu=5,Gu=6,Vu=7,Wu=0,Xu=1,qu=2,jn=0,Qa=1,el=2,tl=3,nl=4,il=5,sl=6,rl=7;var is=301,Ni=302,gr=303,xr=304,Vs=1e3,yo=1001,Yu=1002,bn=1003,Mo=1004;var ol=1005;var vn=1006,Zu=1007;var Di=1008;var kn=1009,Ju=1010,$u=1011,vr=1012,al=1013,Qn=1014,ei=1015,ln=1016,ll=1017,cl=1018,ss=1020,Ku=35902,ju=35899,Qu=1021,ed=1022,xi=1023,rs=1026,vi=1027,td=1028,hl=1029,os=1030,ul=1031;var dl=1033,So=33776,bo=33777,Eo=33778,wo=33779,fl=35840,pl=35841,ml=35842,gl=35843,xl=36196,vl=37492,_l=37496,yl=37488,Ml=37489,To=37490,Sl=37491,bl=37808,El=37809,wl=37810,Tl=37811,Al=37812,Rl=37813,Cl=37814,Pl=37815,Il=37816,Ll=37817,Nl=37818,Dl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,zl=36495,kl=36283,Hl=36284,Ao=36285,Gl=36286;var Vl=0,nd=1,as="",id="srgb",Wl="srgb-linear",Xl="linear",_t="srgb";var sd=512,rd=513,od=514,ql=515,ad=516,ld=517,Yl=518,Zl=519,Jl=35044,$l=35048;var Kl="300 es",jl=2e3;function Tp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Ap={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Ap.Float16Array=Float16Array;function Rp(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function fr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function cd(){let e=fr("canvas");return e.style.display="block",e}var Oh={},Os=null;function Ql(...e){let t="THREE."+e.shift();if(Os)Os("log",t,...e);else console.log(t,...e)}function hd(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function He(...e){e=hd(e);let t="THREE."+e.shift();if(Os)Os("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ge(...e){e=hd(e);let t="THREE."+e.shift();if(Os)Os("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function $n(...e){let t=e.join(" ");if(t in Oh)return;Oh[t]=!0,He(...e)}function ud(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var dd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class _i{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,cr=Math.PI/180,Bs=180/Math.PI;function Ws(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[e&255]+rn[e>>8&255]+rn[e>>16&255]+rn[e>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[n&63|128]+rn[n>>8&255]+"-"+rn[n>>16&255]+rn[n>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function Ke(e,t,n){return Math.max(t,Math.min(n,e))}function ec(e,t){return(e%t+t)%t}function Cp(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Pp(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function hr(e,t,n){return(1-n)*e+n*t}function Ip(e,t,n,i){return hr(e,t,1-Math.exp(-n*i))}function Lp(e,t=1){return t-Math.abs(ec(e,t*2)-t)}function Np(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Dp(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Up(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Fp(e,t){return e+Math.random()*(t-e)}function Op(e){return e*(.5-Math.random())}function Bp(e){if(e!==void 0)Bh=e;let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zp(e){return e*cr}function kp(e){return e*Bs}function Hp(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Gp(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function _r(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Vp(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),p=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*d,l*u,a*c);break;case"YZY":e.set(l*u,a*h,l*d,a*c);break;case"ZXZ":e.set(l*d,l*u,a*h,a*c);break;case"XZX":e.set(a*h,l*x,l*p,a*c);break;case"YXY":e.set(l*p,a*h,l*x,a*c);break;case"ZYZ":e.set(l*x,l*p,a*h,a*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function tc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=tc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function pd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=tc(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Ro={DEG2RAD:cr,RAD2DEG:Bs,generateUUID:Ws,clamp:Ke,euclideanModulo:ec,mapLinear:Cp,inverseLerp:Pp,lerp:hr,damp:Ip,pingpong:Lp,smoothstep:Np,smootherstep:Dp,randInt:Up,randFloat:Fp,randFloatSpread:Op,seededRandom:Bp,degToRad:zp,radToDeg:kp,isPowerOfTwo:Hp,ceilPowerOfTwo:Gp,floorPowerOfTwo:_r,setQuaternionFromProperEuler:Vp,normalize:pd,denormalize:fd};class xe{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],p=s[r+2],x=s[r+3];if(h!==x||a!==d||l!==u||c!==p){let v=a*d+l*u+c*p+h*x;if(v<0)d=-d,u=-u,p=-p,x=-x,v=-v;let g=1-o;if(v<.9995){let m=Math.acos(v),M=Math.sin(m);g=Math.sin(g*m)/M,o=Math.sin(o*m)/M,a=a*g+d*o,l=l*g+u*o,c=c*g+p*o,h=h*g+x*o}else{a=a*g+d*o,l=l*g+u*o,c=c*g+p*o,h=h*g+x*o;let m=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=m,l*=m,c*=m,h*=m}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],p=s[r+3];return e[t]=o*p+c*h+a*u-l*d,e[t+1]=a*p+c*d+l*h-o*u,e[t+2]=l*p+c*u+o*d-a*h,e[t+3]=c*p-o*h-a*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),d=a(n/2),u=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"YXZ":this._x=d*c*h+l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"ZXY":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h-d*u*p;break;case"ZYX":this._x=d*c*h-l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h+d*u*p;break;case"YZX":this._x=d*c*h+l*u*p,this._y=l*u*h+d*c*p,this._z=l*c*p-d*u*h,this._w=l*c*h-d*u*p;break;case"XZY":this._x=d*c*h-l*u*p,this._y=l*u*h-d*c*p,this._z=l*c*p+d*u*h,this._w=l*c*h+d*u*p;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],d=n+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-a)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>o&&n>h){let u=2*Math.sqrt(1+n-o-h);this._w=(c-a)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(o>h){let u=2*Math.sqrt(1+o-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(a+c)/u}else{let u=2*Math.sqrt(1+h-n-o);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(a+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ba.copy(this).projectOnVector(e),this.sub(ba)}reflect(e){return this.sub(ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ba=new D,zh=new yi;class Xe{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],p=n[8],x=i[0],v=i[3],g=i[6],m=i[1],M=i[4],S=i[7],b=i[2],w=i[5],R=i[8];return s[0]=r*x+o*m+a*b,s[3]=r*v+o*M+a*w,s[6]=r*g+o*S+a*R,s[1]=l*x+c*m+h*b,s[4]=l*v+c*M+h*w,s[7]=l*g+c*S+h*R,s[2]=d*x+u*m+p*b,s[5]=d*v+u*M+p*w,s[8]=d*g+u*S+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,d=o*a-c*s,u=l*s-r*a,p=t*h+n*d+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(i*l-c*n)*x,e[2]=(o*n-i*r)*x,e[3]=d*x,e[4]=(c*t-i*a)*x,e[5]=(i*s-o*t)*x,e[6]=u*x,e[7]=(n*a-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Ea=new Xe,kh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wp(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:kh,fromXYZ:Hh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var nt=Wp();function gi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Fs(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ss;class nc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ss===void 0)Ss=fr("canvas");Ss.width=e.width,Ss.height=e.height;let i=Ss.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=gi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(gi(t[n]/255)*255);else t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Xp=0;class yr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(wa(i[r].image));else s.push(wa(i[r]))}else s=wa(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function wa(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return nc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return He("Texture: Unable to serialize Texture."),{}}var qp=0,Ta=new D;class an extends _i{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=an.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Ws(),this.name="",this.source=new yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=300;an.DEFAULT_ANISOTROPY=1;class gt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ke(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,o=.1,a=e.elements,l=a[0],c=a[4],h=a[8],d=a[1],u=a[5],p=a[9],x=a[2],v=a[6],g=a[10];if(Math.abs(c-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+v)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,S=(u+1)/2,b=(g+1)/2,w=(c+d)/4,R=(h+x)/4,f=(p+v)/4;if(M>S&&M>b)if(M<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(M),i=w/n,s=R/n;else if(S>b)if(S<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(S),n=w/i,s=f/i;else if(b<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(b),n=R/s,i=f/s;return this.set(n,i,s,t),this}let m=Math.sqrt((v-p)*(v-p)+(h-x)*(h-x)+(d-c)*(d-c));if(Math.abs(m)<.001)m=1;return this.x=(v-p)/m,this.y=(h-x)/m,this.z=(d-c)/m,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ic extends _i{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new an({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new yr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yt extends ic{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Co extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sc extends an{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Te{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,d,u,p,x,v){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,d,u,p,x,v)}set(e,t,n,i,s,r,o,a,l,c,h,d,u,p,x,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=o,g[13]=a,g[2]=l,g[6]=c,g[10]=h,g[14]=d,g[3]=u,g[7]=p,g[11]=x,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Te().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/bs.setFromMatrixColumn(e,0).length(),s=1/bs.setFromMatrixColumn(e,1).length(),r=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,p=o*c,x=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=u+p*l,t[5]=d-x*l,t[9]=-o*a,t[2]=x-d*l,t[6]=p+u*l,t[10]=r*a}else if(e.order==="YXZ"){let d=a*c,u=a*h,p=l*c,x=l*h;t[0]=d+x*o,t[4]=p*o-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=u*o-p,t[6]=x+d*o,t[10]=r*a}else if(e.order==="ZXY"){let d=a*c,u=a*h,p=l*c,x=l*h;t[0]=d-x*o,t[4]=-r*h,t[8]=p+u*o,t[1]=u+p*o,t[5]=r*c,t[9]=x-d*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let d=r*c,u=r*h,p=o*c,x=o*h;t[0]=a*c,t[4]=p*l-u,t[8]=d*l+x,t[1]=a*h,t[5]=x*l+d,t[9]=u*l-p,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let d=r*a,u=r*l,p=o*a,x=o*l;t[0]=a*c,t[4]=x-d*h,t[8]=p*h+u,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=u*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=r*a,u=r*l,p=o*a,x=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=d*h+x,t[5]=r*c,t[9]=u*h-p,t[2]=p*h-u,t[6]=o*c,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yp,e,Zp)}lookAt(e,t,n){let i=this.elements;if(Mn.subVectors(e,t),Mn.lengthSq()===0)Mn.z=1;if(Mn.normalize(),Ri.crossVectors(n,Mn),Ri.lengthSq()===0){if(Math.abs(n.z)===1)Mn.x+=1e-4;else Mn.z+=1e-4;Mn.normalize(),Ri.crossVectors(n,Mn)}return Ri.normalize(),Xr.crossVectors(Mn,Ri),i[0]=Ri.x,i[4]=Xr.x,i[8]=Mn.x,i[1]=Ri.y,i[5]=Xr.y,i[9]=Mn.y,i[2]=Ri.z,i[6]=Xr.z,i[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],p=n[2],x=n[6],v=n[10],g=n[14],m=n[3],M=n[7],S=n[11],b=n[15],w=i[0],R=i[4],f=i[8],_=i[12],A=i[1],N=i[5],L=i[9],k=i[13],B=i[2],z=i[6],Z=i[10],ee=i[14],H=i[3],ie=i[7],J=i[11],W=i[15];return s[0]=r*w+o*A+a*B+l*H,s[4]=r*R+o*N+a*z+l*ie,s[8]=r*f+o*L+a*Z+l*J,s[12]=r*_+o*k+a*ee+l*W,s[1]=c*w+h*A+d*B+u*H,s[5]=c*R+h*N+d*z+u*ie,s[9]=c*f+h*L+d*Z+u*J,s[13]=c*_+h*k+d*ee+u*W,s[2]=p*w+x*A+v*B+g*H,s[6]=p*R+x*N+v*z+g*ie,s[10]=p*f+x*L+v*Z+g*J,s[14]=p*_+x*k+v*ee+g*W,s[3]=m*w+M*A+S*B+b*H,s[7]=m*R+M*N+S*z+b*ie,s[11]=m*f+M*L+S*Z+b*J,s[15]=m*_+M*k+S*ee+b*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],p=e[3],x=e[7],v=e[11],g=e[15],m=a*u-l*d,M=o*u-l*h,S=o*d-a*h,b=r*u-l*c,w=r*d-a*c,R=r*h-o*c;return t*(x*m-v*M+g*S)-n*(p*m-v*b+g*w)+i*(p*M-x*b+g*R)-s*(p*S-x*w+v*R)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],p=e[12],x=e[13],v=e[14],g=e[15],m=t*o-n*r,M=t*a-i*r,S=t*l-s*r,b=n*a-i*o,w=n*l-s*o,R=i*l-s*a,f=c*x-h*p,_=c*v-d*p,A=c*g-u*p,N=h*v-d*x,L=h*g-u*x,k=d*g-u*v,B=m*k-M*L+S*N+b*A-w*_+R*f;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/B;return e[0]=(o*k-a*L+l*N)*z,e[1]=(i*L-n*k-s*N)*z,e[2]=(x*R-v*w+g*b)*z,e[3]=(d*w-h*R-u*b)*z,e[4]=(a*A-r*k-l*_)*z,e[5]=(t*k-i*A+s*_)*z,e[6]=(v*S-p*R-g*M)*z,e[7]=(c*R-d*S+u*M)*z,e[8]=(r*L-o*A+l*f)*z,e[9]=(n*A-t*L-s*f)*z,e[10]=(p*w-x*S+g*m)*z,e[11]=(h*S-c*w-u*m)*z,e[12]=(o*_-r*N-a*f)*z,e[13]=(t*N-n*_+i*f)*z,e[14]=(x*M-p*b-v*m)*z,e[15]=(c*b-h*M+d*m)*z,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,d=s*l,u=s*c,p=s*h,x=r*c,v=r*h,g=o*h,m=a*l,M=a*c,S=a*h,{x:b,y:w,z:R}=n;return i[0]=(1-(x+g))*b,i[1]=(u+S)*b,i[2]=(p-M)*b,i[3]=0,i[4]=(u-S)*w,i[5]=(1-(d+g))*w,i[6]=(v+m)*w,i[7]=0,i[8]=(p+M)*R,i[9]=(v-m)*R,i[10]=(1-(d+x))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=bs.set(i[0],i[1],i[2]).length(),o=bs.set(i[4],i[5],i[6]).length(),a=bs.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Dn.copy(this);let l=1/r,c=1/o,h=1/a;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=c,Dn.elements[5]*=c,Dn.elements[6]*=c,Dn.elements[8]*=h,Dn.elements[9]*=h,Dn.elements[10]*=h,t.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),p,x;if(a)p=s/(r-s),x=r*s/(r-s);else if(o===2e3)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===2001)p=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),p,x;if(a)p=1/(r-s),x=r/(r-s);else if(o===2e3)p=-2/(r-s),x=-(r+s)/(r-s);else if(o===2001)p=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var bs=new D,Dn=new Te,Yp=new D(0,0,0),Zp=new D(1,1,1),Ri=new D,Xr=new D,Mn=new D,Gh=new Te,Vh=new yi;class Kn{constructor(e=0,t=0,n=0,i=Kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(o,u),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,u);break;case"XZY":if(this._z=Math.asin(-Ke(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vh.setFromEuler(this),this.setFromQuaternion(Vh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kn.DEFAULT_ORDER="XYZ";class Po{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Jp=0,Wh=new D,Es=new yi,hi=new Te,qr=new D,ir=new D,$p=new D,Kp=new yi,Xh=new D(1,0,0),qh=new D(0,1,0),Yh=new D(0,0,1),Zh={type:"added"},jp={type:"removed"},ws={type:"childadded",child:null},Aa={type:"childremoved",child:null},Ra=!0,Ca=!0;class Hn extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Hn.DEFAULT_UP.clone();let e=new D,t=new Kn,n=new yi,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new Xe}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Ra,this.matrixWorldAutoUpdate=Ca,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(qh,e)}rotateZ(e){return this.rotateOnAxis(Yh,e)}translateOnAxis(e,t){return Wh.copy(e).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(qh,e)}translateZ(e){return this.translateOnAxis(Yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)qr.copy(e);else qr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)hi.lookAt(ir,qr,this.up);else hi.lookAt(qr,ir,this.up);if(this.quaternion.setFromRotationMatrix(hi),i)hi.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(hi),this.quaternion.premultiply(Es.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ge("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zh),ws.child=e,this.dispatchEvent(ws),ws.child=null;else Ge("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(jp),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld);return e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,$p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Kp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),p=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(p.length>0)n.nodes=p}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ra}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ra=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ca}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ca=e}}Hn.DEFAULT_UP=new D(0,1,0);class gn extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}var Qp={type:"move"};class Mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let v=t.getJointPose(x,n),g=this._getHandJoint(l,x);if(v!==null)g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius;g.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=.02,p=.005;if(l.inputState.pinching&&d>u+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Qp)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function Pa(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class lt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=ec(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Pa(r,s,e+.3333333333333333),this.g=Pa(r,s,e),this.b=Pa(r,s,e-.3333333333333333)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)He("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=md[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else He("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return nt.workingToColorSpace(on.copy(this),e),Math.round(Ke(on.r*255,0,255))*65536+Math.round(Ke(on.g*255,0,255))*256+Math.round(Ke(on.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(on.copy(this),t);let{r:n,g:i,b:s}=on,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e="srgb"){nt.workingToColorSpace(on.copy(this),e);let{r:t,g:n,b:i}=on;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Un),e.getHSL(Ki),Un.s===0)Un.h=Ki.h;if(Ki.s===0)Ki.h=Un.h;let n=hr(Un.h,Ki.h,t),i=hr(Un.s,Ki.s,t),s=hr(Un.l,Ki.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var on=new lt;lt.NAMES=md;class Ui extends Hn{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Fn=new D,ui=new D,Ia=new D,di=new D,Ts=new D,As=new D,Jh=new D,La=new D,Na=new D,Da=new D,Ua=new gt,Fa=new gt,Oa=new gt;class mi{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Fn.subVectors(i,t),ui.subVectors(n,t),Ia.subVectors(e,t);let r=Fn.dot(Fn),o=Fn.dot(ui),a=Fn.dot(Ia),l=ui.dot(ui),c=ui.dot(Ia),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*a-o*c)*d,p=(r*c-o*a)*d;return s.set(1-u-p,p,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,di)===null)return!1;return di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,di)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,di.x),a.addScaledVector(r,di.y),a.addScaledVector(o,di.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Ua.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),Ua.fromBufferAttribute(e,t),Fa.fromBufferAttribute(e,n),Oa.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ua,s.x),r.addScaledVector(Fa,s.y),r.addScaledVector(Oa,s.z),r}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),ui.subVectors(e,t),Fn.cross(ui).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return mi.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;Ts.subVectors(i,n),As.subVectors(s,n),La.subVectors(e,n);let a=Ts.dot(La),l=As.dot(La);if(a<=0&&l<=0)return t.copy(n);Na.subVectors(e,i);let c=Ts.dot(Na),h=As.dot(Na);if(c>=0&&h<=c)return t.copy(i);let d=a*h-c*l;if(d<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(Ts,r);Da.subVectors(e,s);let u=Ts.dot(Da),p=As.dot(Da);if(p>=0&&u<=p)return t.copy(s);let x=u*l-a*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(As,o);let v=c*p-u*h;if(v<=0&&h-c>=0&&u-p>=0)return Jh.subVectors(s,i),o=(h-c)/(h-c+(u-p)),t.copy(i).addScaledVector(Jh,o);let g=1/(v+x+d);return r=x*g,o=d*g,t.copy(n).addScaledVector(Ts,r).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Mi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,On);else On.fromBufferAttribute(s,r);On.applyMatrix4(e.matrixWorld),this.expandByPoint(On)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Yr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Yr.copy(n.boundingBox)}Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(sr),Zr.subVectors(this.max,sr),Rs.subVectors(e.a,sr),Cs.subVectors(e.b,sr),Ps.subVectors(e.c,sr),!Ba(e0,Rs,Cs,Ps,Zr))return!1;Ci.subVectors(Cs,Rs),Pi.subVectors(Ps,Cs),ji.subVectors(Rs,Ps);let t=[0,-Ci.z,Ci.y,0,-Pi.z,Pi.y,0,-ji.z,ji.y,Ci.z,0,-Ci.x,Pi.z,0,-Pi.x,ji.z,0,-ji.x,-Ci.y,Ci.x,0,-Pi.y,Pi.x,0,-ji.y,ji.x,0];if(!Ba(t,Rs,Cs,Ps,Zr))return!1;return Jr.crossVectors(Ci,Pi),t=[Jr.x,Jr.y,Jr.z],Ba(t,Rs,Cs,Ps,Zr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(On).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var fi=[new D,new D,new D,new D,new D,new D,new D,new D],On=new D,Yr=new Mi,Rs=new D,Cs=new D,Ps=new D,Ci=new D,Pi=new D,ji=new D,sr=new D,Zr=new D,Jr=new D,Qi=new D,e0=[1,0,0,0,1,0,0,0,1];function Ba(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Qi.fromArray(e,r);let a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=n.dot(Qi),h=i.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ht=new D,$r=new xe,t0=0;class Nt extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?tc(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pd(e,this.array)}}class Io extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Lo extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class rt extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var n0=new Mi,rr=new D,za=new D;class ti{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else n0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else za.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(za)),this.expandByPoint(rr.copy(e.center).sub(za));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var i0=0,An=new Te,ka=new Hn,Is=new D,Sn=new Mi,or=new Mi,Yn=new D,Kr=new D,jr=new D;class ct extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Tp(e)?Lo:Io)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return ka.lookAt(e),ka.updateMatrix(),this.applyMatrix4(ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Mi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Sn.setFromBufferAttribute(s),this.morphTargetsRelative)Kr.addVectors(this.boundingBox.min,Sn.min),jr.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Kr),this.boundingBox.expandByPoint(jr);else this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ti;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(or.setFromBufferAttribute(o),this.morphTargetsRelative)Kr.addVectors(Sn.min,or.min),jr.addVectors(Sn.max,or.max),Sn.expandByPoint(Kr),Sn.expandByPoint(jr);else Sn.expandByPoint(or.min),Sn.expandByPoint(or.max)}Sn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Yn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Yn));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Yn.fromBufferAttribute(o,l),a)Is.fromBufferAttribute(e,l),Yn.add(Is);i=Math.max(i,n.distanceToSquared(Yn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let _=0;_<n.count;_++)o[_]=new D,a[_]=new D;let c=new D,h=new D,d=new D,u=new xe,p=new xe,x=new xe,v=new D,g=new D;function m(_,A,N){l[_]=l[A]=l[N]=1,c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),u.fromBufferAttribute(s,_),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,N),h.sub(c),d.sub(c),p.sub(u),x.sub(u);let L=1/(p.x*x.y-x.x*p.y);if(!isFinite(L))return;v.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(L),o[_].add(v),o[A].add(v),o[N].add(v),a[_].add(g),a[A].add(g),a[N].add(g)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let _=0,A=M.length;_<A;++_){let N=M[_],{start:L,count:k}=N;for(let B=L,z=Math.min(e.count,L+k);B<z;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new D,b=new D,w=new D,R=new D;function f(_){w.fromBufferAttribute(i,_),R.copy(w);let A=o[_];if(S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),S.lengthSq()===0){if(Math.abs(R.x)<.9)S.set(1,0,0);else S.set(0,1,0);S.crossVectors(R,S).normalize()}b.crossVectors(R,A);let L=b.dot(a[_])<0?-1:1;r.setXYZW(_,S.x,S.y,S.z,L)}for(let _=0,A=n.count;_<A;++_)if(l[_])f(_);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),x=e.getX(d+1),v=e.getX(d+2);i.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,p),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),o.add(c),a.add(c),l.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yn.fromBufferAttribute(e,t),Yn.normalize(),e.setXYZ(t,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,d=new l.constructor(a.length*c),u=0,p=0;for(let x=0,v=a.length;x<v;x++){if(o.isInterleavedBufferAttribute)u=a[x]*o.data.stride+o.offset;else u=a[x]*c;for(let g=0;g<c;g++)d[p++]=l[u++]}return new Nt(d,c,h)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new ct,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);a.push(u)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ha=new D,s0=new D,r0=new Xe;class Jn{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ha.subVectors(n,t).cross(s0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ha),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||r0.getNormalMatrix(e),i=this.coplanarPoint(Ha).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var o0=0;class ls extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ws(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new lt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Jn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new xe().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var pi=new D,Ga=new D,Qr=new D,eo=new D;class No{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Ga.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),eo.copy(this.origin).sub(Ga);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Qr),o=eo.dot(this.direction),a=-eo.dot(Qr),l=eo.lengthSq(),c=Math.abs(1-r*r),h,d,u,p;if(c>0)if(h=r*a-o,d=r*o-a,p=s*c,h>=0)if(d>=-p)if(d<=p){let x=1/c;h*=x,d*=x,u=h*(h+r*d+2*o)+d*(r*h+d+2*a)+l}else d=s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else d=-s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;else if(d<=-p)h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else if(d<=p)h=0,d=Math.min(Math.max(-s,-a),s),u=d*(d+2*a)+l;else h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-a),s),u=-h*h+d*(d+2*a)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),u=-h*h+d*(d+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Ga).addScaledVector(Qr,d);return u}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-d.z)*h,a=(e.max.z-d.z)*h;else o=(e.max.z-d.z)*h,a=(e.min.z-d.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,p=t.x-r.x,x=t.y-r.y,v=t.z-r.z,g=n.x-r.x,m=n.y-r.y,M=n.z-r.z,S=Math.abs(a),b=Math.abs(l),w=Math.abs(c),R,f,_,A,N,L,k,B,z,Z,ee,H;if(S>=b&&S>=w)if(_=a,L=h,z=p,H=g,a>=0)R=l,f=c,A=d,N=u,k=x,B=v,Z=m,ee=M;else R=c,f=l,A=u,N=d,k=v,B=x,Z=M,ee=m;else if(b>=w)if(_=l,L=d,z=x,H=m,l>=0)R=c,f=a,A=u,N=h,k=v,B=p,Z=M,ee=g;else R=a,f=c,A=h,N=u,k=p,B=v,Z=g,ee=M;else if(_=c,L=u,z=v,H=M,c>=0)R=a,f=l,A=h,N=d,k=p,B=x,Z=g,ee=m;else R=l,f=a,A=d,N=h,k=x,B=p,Z=m,ee=g;if(_===0)return null;let ie=R/_,J=f/_,W=1/_,pe=A-ie*L,he=N-J*L,Q=k-ie*z,re=B-J*z,me=Z-ie*H,Se=ee-J*H,Fe=me*re-Se*Q,Ee=pe*Se-he*me,$e=Q*he-re*pe;if(i){if(Fe<0||Ee<0||$e<0)return null}else if((Fe<0||Ee<0||$e<0)&&(Fe>0||Ee>0||$e>0))return null;let Ye=Fe+Ee+$e;if(Ye===0)return null;let qe=W*(Fe*L+Ee*z+$e*H);if(Ye>0?qe<0:qe>0)return null;return this.at(qe/Ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rc extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var $h=new Te,es=new No,to=new ti,Kh=new D,no=new D,io=new D,so=new D,jh=new D,Qh=new D,eu=new D,ro=new xe,oo=new xe,ao=new xe,Va=new gt,lo=new gt,tu=new D,co=new D;class ut extends Hn{constructor(e=new ct,t=new rc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){lo.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Va.fromBufferAttribute(r[l],t),o)lo.addScaledVector(Va,h);else lo.addScaledVector(Va.sub(n),h)}n.add(lo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(to.copy(n.boundingSphere),to.applyMatrix4(s),es.copy(e.ray).recast(e.near),to.containsPoint(es.origin)===!1){if(es.intersectSphere(to,Kh)===null)return;if(es.origin.distanceToSquared(Kh)>(e.far-e.near)**2)return}if($h.copy(s).invert(),es.copy(e.ray).applyMatrix4($h),n.boundingBox!==null){if(es.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,es)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(o!==null)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let v=d[p],g=r[v.materialIndex],m=Math.max(v.start,u.start),M=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let S=m,b=M;S<b;S+=3){let w=o.getX(S),R=o.getX(S+1),f=o.getX(S+2);if(i=ho(this,g,e,n,l,c,h,w,R,f),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let v=p,g=x;v<g;v+=3){let m=o.getX(v),M=o.getX(v+1),S=o.getX(v+2);if(i=ho(this,r,e,n,l,c,h,m,M,S),i)i.faceIndex=Math.floor(v/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,x=d.length;p<x;p++){let v=d[p],g=r[v.materialIndex],m=Math.max(v.start,u.start),M=Math.min(a.count,Math.min(v.start+v.count,u.start+u.count));for(let S=m,b=M;S<b;S+=3){let w=S,R=S+1,f=S+2;if(i=ho(this,g,e,n,l,c,h,w,R,f),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=v.materialIndex,t.push(i)}}else{let p=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let v=p,g=x;v<g;v+=3){let m=v,M=v+1,S=v+2;if(i=ho(this,r,e,n,l,c,h,m,M,S),i)i.faceIndex=Math.floor(v/3),t.push(i)}}}}function a0(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;co.copy(a),co.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(co);if(c<n.near||c>n.far)return null;return{distance:c,point:co.clone(),object:e}}function ho(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,no),e.getVertexAttribute("position",l,io),e.getVertexAttribute("position",c,so);let h=a0(e,t,n,i,no,io,so,tu);if(h){let d=new D;if(mi.getBarycoord(tu,no,io,so,d),s)e.getVertexAttribute("uv",a,ro),e.getVertexAttribute("uv",l,oo),e.getVertexAttribute("uv",c,ao),h.uv=new xe().addScaledVector(ro,d.x).addScaledVector(oo,d.y).addScaledVector(ao,d.z);if(r)e.getVertexAttribute("uv1",a,ro),e.getVertexAttribute("uv1",l,oo),e.getVertexAttribute("uv1",c,ao),h.uv1=new xe().addScaledVector(ro,d.x).addScaledVector(oo,d.y).addScaledVector(ao,d.z);if(o){if(e.getVertexAttribute("normal",a,jh),e.getVertexAttribute("normal",l,Qh),e.getVertexAttribute("normal",c,eu),h.normal=new D().addScaledVector(jh,d.x).addScaledVector(Qh,d.y).addScaledVector(eu,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a,b:l,c,normal:new D,materialIndex:0};mi.getNormal(no,io,so,u.normal),h.face=u,h.barycoord=d}return h}class Xs extends an{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,d){super(null,r,o,a,l,c,i,s,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bn extends Nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Ls=new Te,nu=new Te,uo=[],iu=new Mi,l0=new Te,ar=new ut,lr=new ti;class Fi extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,l0)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Mi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),iu.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new ti;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),lr.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Ls),nu.multiplyMatrices(n,Ls),ar.matrixWorld=nu,ar.raycast(e,uo);for(let r=0,o=uo.length;r<o;r++){let a=uo[r];a.instanceId=s,a.object=this,t.push(a)}uo.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Xs(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ts=new ti,c0=new xe(.5,.5),fo=new D;class zs{constructor(e=new Jn,t=new Jn,n=new Jn,i=new Jn,s=new Jn,r=new Jn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],x=s[9],v=s[10],g=s[11],m=s[12],M=s[13],S=s[14],b=s[15];if(i[0].setComponents(l-r,u-c,g-p,b-m).normalize(),i[1].setComponents(l+r,u+c,g+p,b+m).normalize(),i[2].setComponents(l+o,u+h,g+x,b+M).normalize(),i[3].setComponents(l-o,u-h,g-x,b-M).normalize(),n)i[4].setComponents(a,d,v,S).normalize(),i[5].setComponents(l-a,u-d,g-v,b-S).normalize();else if(i[4].setComponents(l-a,u-d,g-v,b-S).normalize(),t===2e3)i[5].setComponents(l+a,u+d,g+v,b+S).normalize();else if(t===2001)i[5].setComponents(a,d,v,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=c0.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(fo.x=i.normal.x>0?e.max.x:e.min.x,fo.y=i.normal.y>0?e.max.y:e.min.y,fo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var su=new Te;class Do{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(su.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new zs;n[i].setFromProjectionMatrix(su,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new zs;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Do().copy(this)}}class oc extends ls{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var ru=new Te,Ya=new No,po=new ti,mo=new D;class En extends Hn{constructor(e=new ct,t=new oc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=s,e.ray.intersectsSphere(po)===!1)return;ru.copy(i).invert(),Ya.copy(e.ray).applyMatrix4(ru);let o=s/i.getMaxScaleOnAxis(),a=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let p=d,x=u;p<x;p++){let v=l.getX(p);mo.fromBufferAttribute(h,v),ou(mo,v,a,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let p=d,x=u;p<x;p++)mo.fromBufferAttribute(h,p),ou(mo,p,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ou(e,t,n,i,s,r,o){let a=Ya.distanceSqToPoint(e);if(a<n){let l=new D;Ya.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Uo extends an{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ni extends an{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,o,a,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Fo extends ni{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Oo extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ii extends ct{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,r,s,0),p("z","y","x",1,-1,n,t,-e,r,s,1),p("x","z","y",1,1,e,n,t,i,r,2),p("x","z","y",1,-1,e,n,-t,i,r,3),p("x","y","z",1,-1,e,t,n,i,s,4),p("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2));function p(x,v,g,m,M,S,b,w,R,f,_){let A=S/R,N=b/f,L=S/2,k=b/2,B=w/2,z=R+1,Z=f+1,ee=0,H=0,ie=new D;for(let J=0;J<Z;J++){let W=J*N-k;for(let pe=0;pe<z;pe++){let he=pe*A-L;ie[x]=he*m,ie[v]=W*M,ie[g]=B,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[v]=0,ie[g]=w>0?1:-1,c.push(ie.x,ie.y,ie.z),h.push(pe/R),h.push(1-J/f),ee+=1}}for(let J=0;J<f;J++)for(let W=0;W<R;W++){let pe=d+W+z*J,he=d+W+z*(J+1),Q=d+(W+1)+z*(J+1),re=d+(W+1)+z*J;a.push(pe,he,re),a.push(he,Q,re),H+=6}o.addGroup(u,H,_),u+=H,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Sr extends ct{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=t/2,h=Math.PI/2*e,d=t,u=2*h+d,p=n*2+s,x=i+1,v=new D,g=new D;for(let m=0;m<=p;m++){let M=0,S=0,b=0,w=0;if(m<=n){let _=m/n,A=_*Math.PI/2;S=-c-e*Math.cos(A),b=e*Math.sin(A),w=-e*Math.cos(A),M=_*h}else if(m<=n+s){let _=(m-n)/s;S=-c+_*t,b=e,w=0,M=h+_*d}else{let _=(m-n-s)/n,A=_*Math.PI/2;S=c+e*Math.sin(A),b=e*Math.cos(A),w=e*Math.sin(A),M=h+d+_*h}let R=Math.max(0,Math.min(1,M/u)),f=0;if(m===0)f=-.5/i;else if(m===p)f=.5/i;for(let _=0;_<=i;_++){let A=_/i,N=A*Math.PI*2,L=Math.sin(N),k=Math.cos(N);g.x=-b*k,g.y=S,g.z=b*L,o.push(g.x,g.y,g.z),v.set(-b*k,w,b*L),v.normalize(),a.push(v.x,v.y,v.z),l.push(A+f,R)}if(m>0){let _=(m-1)*x;for(let A=0;A<i;A++){let N=_+A,L=_+A+1,k=m*x+A,B=m*x+A+1;r.push(N,L,k),r.push(L,B,k)}}}this.setIndex(r),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(a,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class It extends ct{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],p=0,x=[],v=n/2,g=0;if(m(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(u,2));function m(){let S=new D,b=new D,w=0,R=(t-e)/n;for(let f=0;f<=s;f++){let _=[],A=f/s,N=A*(t-e)+e;for(let L=0;L<=i;L++){let k=L/i,B=k*a+o,z=Math.sin(B),Z=Math.cos(B);b.x=N*z,b.y=-A*n+v,b.z=N*Z,h.push(b.x,b.y,b.z),S.set(z,R,Z).normalize(),d.push(S.x,S.y,S.z),u.push(k,1-A),_.push(p++)}x.push(_)}for(let f=0;f<i;f++)for(let _=0;_<s;_++){let A=x[_][f],N=x[_+1][f],L=x[_+1][f+1],k=x[_][f+1];if(e>0||_!==0)c.push(A,N,k),w+=3;if(t>0||_!==s-1)c.push(N,L,k),w+=3}l.addGroup(g,w,0),g+=w}function M(S){let b=p,w=new xe,R=new D,f=0,_=S===!0?e:t,A=S===!0?1:-1;for(let L=1;L<=i;L++)h.push(0,v*A,0),d.push(0,A,0),u.push(.5,.5),p++;let N=p;for(let L=0;L<=i;L++){let B=L/i*a+o,z=Math.cos(B),Z=Math.sin(B);R.x=_*Z,R.y=v*A,R.z=_*z,h.push(R.x,R.y,R.z),d.push(0,A,0),w.x=z*.5+.5,w.y=Z*.5*A+.5,u.push(w.x,w.y),p++}for(let L=0;L<i;L++){let k=b+L,B=N+L;if(S===!0)c.push(B,B+1,k);else c.push(B+1,B,k);f+=3}l.addGroup(g,f,S===!0?1:2),g+=f}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new It(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ct extends It{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Ct(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class br extends ct{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(o(i),l(n),c(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(m){let M=new D,S=new D,b=new D;for(let w=0;w<t.length;w+=3)u(t[w+0],M),u(t[w+1],S),u(t[w+2],b),a(M,S,b,m)}function a(m,M,S,b){let w=b+1,R=[];for(let f=0;f<=w;f++){R[f]=[];let _=m.clone().lerp(S,f/w),A=M.clone().lerp(S,f/w),N=w-f;for(let L=0;L<=N;L++)if(L===0&&f===w)R[f][L]=_;else R[f][L]=_.clone().lerp(A,L/N)}for(let f=0;f<w;f++)for(let _=0;_<2*(w-f)-1;_++){let A=Math.floor(_/2);if(_%2===0)d(R[f][A+1]),d(R[f+1][A]),d(R[f][A]);else d(R[f][A+1]),d(R[f+1][A+1]),d(R[f+1][A])}}function l(m){let M=new D;for(let S=0;S<s.length;S+=3)M.x=s[S+0],M.y=s[S+1],M.z=s[S+2],M.normalize().multiplyScalar(m),s[S+0]=M.x,s[S+1]=M.y,s[S+2]=M.z}function c(){let m=new D;for(let M=0;M<s.length;M+=3){m.x=s[M+0],m.y=s[M+1],m.z=s[M+2];let S=v(m)/2/Math.PI+.5,b=g(m)/Math.PI+.5;r.push(S,1-b)}p(),h()}function h(){for(let m=0;m<r.length;m+=6){let M=r[m+0],S=r[m+2],b=r[m+4],w=Math.max(M,S,b),R=Math.min(M,S,b);if(w>.9&&R<.1){if(M<.2)r[m+0]+=1;if(S<.2)r[m+2]+=1;if(b<.2)r[m+4]+=1}}}function d(m){s.push(m.x,m.y,m.z)}function u(m,M){let S=m*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function p(){let m=new D,M=new D,S=new D,b=new D,w=new xe,R=new xe,f=new xe;for(let _=0,A=0;_<s.length;_+=9,A+=6){m.set(s[_+0],s[_+1],s[_+2]),M.set(s[_+3],s[_+4],s[_+5]),S.set(s[_+6],s[_+7],s[_+8]),w.set(r[A+0],r[A+1]),R.set(r[A+2],r[A+3]),f.set(r[A+4],r[A+5]),b.copy(m).add(M).add(S).divideScalar(3);let N=v(b);x(w,A+0,m,N),x(R,A+2,M,N),x(f,A+4,S,N)}}function x(m,M,S,b){if(b<0&&m.x===1)r[M]=m.x-1;if(S.x===0&&S.z===0)r[M]=b/2/Math.PI+.5}function v(m){return Math.atan2(m.z,-m.x)}function g(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new br(e.vertices,e.indices,e.radius,e.detail)}}class Gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new xe:new D);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],r=[],o=new D,a=new Te;for(let u=0;u<=e;u++){let p=u/e;i[u]=this.getTangentAt(p,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Ke(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(a.makeRotationAxis(o,p))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Ke(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)u=-u;for(let p=1;p<=e;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],u*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Bo extends Gn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new xe){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=a-this.aX,u=l-this.aY;a=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ac extends Bo{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function lc(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,s(o,a,u,p)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var au=new D,lu=new D,Wa=new lc,Xa=new lc,qa=new lc;class Rn extends Gn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else lu.subVectors(i[0],i[1]).add(i[0]),l=lu;let h=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else au.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=au;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(d),u),v=Math.pow(d.distanceToSquared(c),u);if(x<1e-4)x=1;if(p<1e-4)p=x;if(v<1e-4)v=x;Wa.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,p,x,v),Xa.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,p,x,v),qa.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,p,x,v)}else if(this.curveType==="catmullrom")Wa.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Xa.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),qa.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(Wa.calc(a),Xa.calc(a),qa.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cu(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function h0(e,t){let n=1-e;return n*n*t}function u0(e,t){return 2*(1-e)*e*t}function d0(e,t){return e*e*t}function ur(e,t,n,i){return h0(e,t)+u0(e,n)+d0(e,i)}function f0(e,t){let n=1-e;return n*n*n*t}function p0(e,t){let n=1-e;return 3*n*n*e*t}function m0(e,t){return 3*(1-e)*e*e*t}function g0(e,t){return e*e*e*t}function dr(e,t,n,i,s){return f0(e,t)+p0(e,n)+m0(e,i)+g0(e,s)}class cc extends Gn{constructor(e=new xe,t=new xe,n=new xe,i=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new xe){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(dr(e,i.x,s.x,r.x,o.x),dr(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hc extends Gn{constructor(e=new D,t=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(dr(e,i.x,s.x,r.x,o.x),dr(e,i.y,s.y,r.y,o.y),dr(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uc extends Gn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Er extends Gn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dc extends Gn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ur(e,i.x,s.x,r.x),ur(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zo extends Gn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(ur(e,i.x,s.x,r.x),ur(e,i.y,s.y,r.y),ur(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fc extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(cu(o,a.x,l.x,c.x,h.x),cu(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new xe().fromArray(i))}return this}}var x0=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:Rn,CubicBezierCurve:cc,CubicBezierCurve3:hc,EllipseCurve:Bo,LineCurve:uc,LineCurve3:Er,QuadraticBezierCurve:dc,QuadraticBezierCurve3:zo,SplineCurve:fc});class wr extends br{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wr(e.radius,e.detail)}}class Vn extends ct{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ke(i,0,Math.PI*2);let s=[],r=[],o=[],a=[],l=[],c=1/t,h=new D,d=new xe,u=new D,p=new D,x=new D,v=0,g=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:v=e[m+1].x-e[m].x,g=e[m+1].y-e[m].y,u.x=g*1,u.y=-v,u.z=g*0,x.copy(u),u.normalize(),a.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),a.push(x.x,x.y,x.z);break;default:v=e[m+1].x-e[m].x,g=e[m+1].y-e[m].y,u.x=g*1,u.y=-v,u.z=g*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),a.push(u.x,u.y,u.z),x.copy(p)}for(let m=0;m<=t;m++){let M=n+m*c*i,S=Math.sin(M),b=Math.cos(M);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*S,h.y=e[w].y,h.z=e[w].x*b,r.push(h.x,h.y,h.z),d.x=m/t,d.y=w/(e.length-1),o.push(d.x,d.y);let R=a[3*w+0]*S,f=a[3*w+1],_=a[3*w+0]*b;l.push(R,f,_)}}for(let m=0;m<t;m++)for(let M=0;M<e.length-1;M++){let S=M+m*e.length,b=S,w=S+e.length,R=S+e.length+1,f=S+1;s.push(b,w,f),s.push(R,f,w)}this.setIndex(s),this.setAttribute("position",new rt(r,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.points,e.segments,e.phiStart,e.phiLength)}}class Tr extends br{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Tr(e.radius,e.detail)}}class Wn extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,d=t/a,u=[],p=[],x=[],v=[];for(let g=0;g<c;g++){let m=g*d-r;for(let M=0;M<l;M++){let S=M*h-s;p.push(S,-m,0),x.push(0,0,1),v.push(M/o),v.push(1-g/a)}}for(let g=0;g<a;g++)for(let m=0;m<o;m++){let M=m+l*g,S=m+l*(g+1),b=m+1+l*(g+1),w=m+1+l*g;u.push(M,S,w),u.push(S,b,w)}this.setIndex(u),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qt extends ct{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new D,d=new D,u=[],p=[],x=[],v=[];for(let g=0;g<=n;g++){let m=[],M=g/n,S=r+M*o,b=e*Math.cos(S),w=Math.sqrt(e*e-b*b),R=0;if(g===0&&r===0)R=.5/t;else if(g===n&&a===Math.PI)R=-.5/t;for(let f=0;f<=t;f++){let _=f/t,A=i+_*s;h.x=-w*Math.cos(A),h.y=b,h.z=w*Math.sin(A),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),v.push(_+R,1-M),m.push(l++)}c.push(m)}for(let g=0;g<n;g++)for(let m=0;m<t;m++){let M=c[g][m+1],S=c[g][m],b=c[g+1][m],w=c[g+1][m+1];if(g!==0||r>0)u.push(M,S,w);if(g!==n-1||a<Math.PI)u.push(S,b,w)}this.setIndex(u),this.setAttribute("position",new rt(p,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dt extends ct{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],d=new D,u=new D,p=new D;for(let x=0;x<=n;x++){let v=r+x/n*o;for(let g=0;g<=i;g++){let m=g/i*s;u.x=(e+t*Math.cos(v))*Math.cos(m),u.y=(e+t*Math.cos(v))*Math.sin(m),u.z=t*Math.sin(v),l.push(u.x,u.y,u.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),p.subVectors(u,d).normalize(),c.push(p.x,p.y,p.z),h.push(g/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let v=1;v<=i;v++){let g=(i+1)*x+v-1,m=(i+1)*(x-1)+v-1,M=(i+1)*(x-1)+v,S=(i+1)*x+v;a.push(g,m,S),a.push(m,M,S)}this.setIndex(a),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class si extends ct{constructor(e=new zo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new D,a=new D,l=new xe,c=new D,h=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new rt(h,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(u,2));function x(){for(let M=0;M<t;M++)v(M);v(s===!1?t:0),m(),g()}function v(M){c=e.getPointAt(M/t,c);let S=r.normals[M],b=r.binormals[M];for(let w=0;w<=i;w++){let R=w/i*Math.PI*2,f=Math.sin(R),_=-Math.cos(R);a.x=_*S.x+f*b.x,a.y=_*S.y+f*b.y,a.z=_*S.z+f*b.z,a.normalize(),d.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let S=1;S<=i;S++){let b=(i+1)*(M-1)+(S-1),w=(i+1)*M+(S-1),R=(i+1)*M+S,f=(i+1)*(M-1)+S;p.push(b,w,f),p.push(w,R,f)}}function m(){for(let M=0;M<=t;M++)for(let S=0;S<=i;S++)l.x=M/t,l.y=S/i,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new si(new x0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function cs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(hu(s))if(s.isRenderTargetTexture)He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(hu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function cn(e){let t={};for(let n=0;n<e.length;n++){let i=cs(e[n]);for(let s in i)t[s]=i[s]}return t}function hu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function v0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function pc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return nt.workingColorSpace}var gd={clone:cs,merge:cn},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yt extends ls{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class mc extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class gc extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xc extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ns(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function go(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class hs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class vc extends hs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(i-t),x=p*p,v=x*p,g=-d*v+2*d*x-d*p,m=(1+d)*v+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-u)*v+(1.5+u)*x+.5*p,S=u*v-u*x;for(let b=0;b!==o;++b)s[b]=g*r[c+b]+m*r[l+b]+M*r[a+b]+S*r[h+b];return s}}class _c extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==o;++d)s[d]=r[l+d]*h+r[a+d]*c;return s}}class yc extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Mc extends hs{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-t)/(i-t),x=1-p;for(let v=0;v!==o;++v)s[v]=r[l+v]*x+r[a+v]*p;return s}let d=o*2,u=e-1;for(let p=0;p!==o;++p){let x=r[l+p],v=r[a+p],g=u*d+p*2,m=h[g],M=h[g+1],S=e*d+p*2,b=c[S],w=c[S+1],R=S0(n,t,m,b,i);s[p]=xd(R,x,M,w,v)}return s}}function xd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function M0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function S0(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=xd(r,t,n,i,s)-e;if(Math.abs(a)<1e-10)break;let l=M0(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Cn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ns(t,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ns(e.times,Array),values:Ns(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(go(e.settings))n.settings={inTangents:Ns(e.settings.inTangents,Array),outTangents:Ns(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Mc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(go(this.settings))uu(this.settings.inTangents,e),uu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(go(this.settings))du(this.settings.inTangents,e),du(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ge("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ge("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Ge("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){Ge("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(Rp(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Ge("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,d=h-n,u=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[u+p]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,go(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function uu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function du(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=2301;class us extends Cn{constructor(e,t,n){super(e,t,n)}}us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=2300;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;class Sc extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}Sc.prototype.ValueTypeName="color";class bc extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}bc.prototype.ValueTypeName="number";class Ec extends hs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)yi.slerpFlat(s,0,r,l-o,r,l,a);return s}}class ko extends Cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}}ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;class ds extends Cn{constructor(e,t,n){super(e,t,n)}}ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=2300;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;class wc extends Cn{constructor(e,t,n,i){super(e,t,n,i)}}wc.prototype.ValueTypeName="vector";class Tc{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],p=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var vd=new Tc;class Ac{constructor(e){if(this.manager=e!==void 0?e:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ac.DEFAULT_MATERIAL_NAME="__DEFAULT";var xo=new D,vo=new yi,Zn=new D;class Ho extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(xo,vo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(xo,vo,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(xo,vo,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(xo,vo,Zn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Ii=new D,fu=new xe,pu=new xe;class fn extends Ho{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,fu,pu),t.subVectors(pu,fu)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class fs extends Ho{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}var Ds=-90,Us=1;class Ar extends Hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new fn(Ds,Us,e,t);i.layers=this.layers,this.add(i);let s=new fn(Ds,Us,e,t);s.layers=this.layers,this.add(s);let r=new fn(Ds,Us,e,t);r.layers=this.layers,this.add(r);let o=new fn(Ds,Us,e,t);o.layers=this.layers,this.add(o);let a=new fn(Ds,Us,e,t);a.layers=this.layers,this.add(a);let l=new fn(Ds,Us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;if(e.isWebGLRenderer===!0)v=e.state.buffers.depth.getReversed();else v=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),v&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),v&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Rc extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Cc="\\[\\]\\.:\\/",b0=new RegExp("["+Cc+"]","g"),Pc="[^"+Cc+"]",E0="[^"+Cc.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",Pc),T0=/(WCOD+)?/.source.replace("WCOD",E0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),C0=new RegExp("^"+w0+T0+A0+R0+"$"),P0=["material","materials","bones","map"],_o=["__proto__","constructor","prototype"];class _d{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new mt(e,t,n);else return new mt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(e){let t=C0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(P0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=mt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(_o.includes(n)||_o.includes(t.objectIndex)||_o.includes(i)||_o.includes(s)){Ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ge("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=_d;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);class yd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Ic(e,t,n,i){let s=I0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function I0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)He("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Gd(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function L0(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,p=e.createBuffer();e.bindBuffer(c,p),e.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=e.HALF_FLOAT;else if(h instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=e.SHORT;else if(h instanceof Uint32Array)x=e.UNSIGNED_INT;else if(h instanceof Int32Array)x=e.INT;else if(h instanceof Int8Array)x=e.BYTE;else if(h instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let x=1;x<u.length;x++){let v=u[p],g=u[x];if(g.start<=v.start+v.count+1)v.count=Math.max(v.count,g.start+g.count-v.start);else++p,u[p]=g}u.length=p+1;for(let x=0,v=u.length;x<v;x++){let g=u[x];e.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_m=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Em=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Pm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Im=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,xg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`;var Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kg=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,Hg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qg=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Yg=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Zg=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,Jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,$g=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,Kg=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,jg=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,Qg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ex=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,tx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,nx=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,ix=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,sx=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,rx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,ox=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,ax=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,lx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,cx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,hx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,ux=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,je={alphahash_fragment:N0,alphahash_pars_fragment:D0,alphamap_fragment:U0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:z0,aomap_pars_fragment:k0,batching_pars_vertex:H0,batching_vertex:G0,begin_vertex:V0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:K0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:em,color_vertex:tm,common:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:om,emissivemap_pars_fragment:am,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Em,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:xm,fog_pars_fragment:vm,gradientmap_pars_fragment:_m,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Tm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Nm,lightprobes_pars_fragment:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:km,map_particle_fragment:Hm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:jm,normal_pars_vertex:Qm,normal_vertex:eg,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:og,packing:ag,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:dg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:_g,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:bg,tonemapping_fragment:Eg,tonemapping_pars_fragment:wg,transmission_fragment:Tg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Lg,background_frag:Ng,backgroundCube_vert:Dg,backgroundCube_frag:Ug,cube_vert:Fg,cube_frag:Og,depth_vert:Bg,depth_frag:zg,distance_vert:kg,distance_frag:Hg,equirect_vert:Gg,equirect_frag:Vg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:Jg,meshmatcap_vert:$g,meshmatcap_frag:Kg,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:ex,meshphong_frag:tx,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ox,points_frag:ax,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux};class qo extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Uo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ii(5,5,5),s=new yt({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:ns});s.uniforms.tEquirect.value=t;let r=new ut(i,s),o=t.minFilter;if(t.minFilter===Di)t.minFilter=vn;return new Ar(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Uc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ar(1,10,null),this._boxMesh=new ut(new ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===is||e.mapping===Ni){if(this._cubemapMaterial===null)this._cubemapMaterial=Sd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Md(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Sd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Md(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Wo(e,t,n){return new qo(e,{minFilter:Di,generateMipmaps:t,type:ln,colorSpace:Wl,depthBuffer:n})}function qs(e,t,n){return new yt({name:e,uniforms:t,vertexShader:je.cube_vert,fragmentShader:n,side:xn,blending:ns,depthTest:!1,depthWrite:!1})}function Md(e){return qs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sd(e){return qs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dx=256,bd=256,fx=512;class Vd{constructor(e){this._cubeMapGenerator=new Uc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(_r(6/s),16),dx),o=Math.min(2*r,bd),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Wo(r,!1,!1),n.texture.minFilter=vn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=px();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===is||e.mapping===Ni?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(_r(i),bd),fx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Wo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function px(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ye={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},oi={basic:{uniforms:cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:cn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:cn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:cn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new lt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:cn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:cn([ye.points,ye.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:cn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:cn([ye.common,ye.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:cn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:cn([ye.sprite,ye.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:cn([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:cn([ye.lights,ye.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};oi.physical={uniforms:cn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Go={r:0,b:0,g:0},mx=new Te,Wd=new Xe;Wd.set(-1,0,0,0,1,0,0,0,1);function gx(e,t,n,i,s,r){let o=new lt(0),a=s===!0?0:1,l,c,h=null,d=0,u=null,p=new WeakMap,x=null;function v(w){let R=w.isScene===!0?w.background:null;if(R&&R.isTexture){let f=R.mapping;if((f===is||f===Ni||f===gr||f===xr)&&w.backgroundBlurriness>0&&R.isPMREMTexture===!1)R=g(w);else R=t.get(R)}return R}function g(w){let R=w.background,f=p.get(w);if(f===void 0)f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(w,f);let _=w.backgroundBlurriness;if(f.texture!==R||f.version!==R.pmremVersion||f.blurriness!==_){let A=R.image;if(!(A&&(R.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(x===null)x=new Vd(e);if(f.renderTarget=x.fromTexture(R,_,f.renderTarget),f.texture!==R){if(f.texture!==null)f.texture.removeEventListener("dispose",f.onTextureDispose);R.addEventListener("dispose",f.onTextureDispose),f.texture=R}f.version=R.pmremVersion,f.blurriness=_}return f.renderTarget.texture}function m(w){let R=!1,f=v(w);if(f===null)S(o,a);else if(f&&f.isColor)S(f,1),R=!0;let _=e.xr.getEnvironmentBlendMode();if(_==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(_==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||R)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(w,R){let f=v(R);if(f&&f.isCubeTexture){if(c===void 0)c=new ut(new ii(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:cs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,A,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mx.makeRotationFromEuler(R.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Wd);if(c.material.toneMapped=nt.getTransfer(f.colorSpace)!==_t,h!==f||d!==f.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=f,d=f.version,u=e.toneMapping;c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)}else if(f&&f.isTexture){if(l===void 0)l=new ut(new Wn(2,2),new yt({name:"BackgroundMaterial",uniforms:cs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=nt.getTransfer(f.colorSpace)!==_t,f.matrixAutoUpdate===!0)f.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(f.matrix),h!==f||d!==f.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=f,d=f.version,u=e.toneMapping;l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)}}function S(w,R){w.getRGB(Go,pc(e)),n.buffers.color.setClear(Go.r,Go.g,Go.b,R,r)}function b(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return o},setClearColor:function(w,R=1){o.set(w),a=R,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:m,addToRenderList:M,dispose:b}}function xx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(L,k,B,z,Z){let ee=!1,H=d(L,z,B,k);if(r!==H)r=H,c(r.object);if(ee=p(L,z,B,Z),ee)x(L,z,B,Z);if(Z!==null)t.update(Z,e.ELEMENT_ARRAY_BUFFER);if(ee||o){if(o=!1,b(L,k,B,z),Z!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer)}}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function h(L){return e.deleteVertexArray(L)}function d(L,k,B,z){let Z=z.wireframe===!0,ee=i[k.id];if(ee===void 0)ee={},i[k.id]=ee;let H=L.isInstancedMesh===!0?L.id:0,ie=ee[H];if(ie===void 0)ie={},ee[H]=ie;let J=ie[B.id];if(J===void 0)J={},ie[B.id]=J;let W=J[Z];if(W===void 0)W=u(l()),J[Z]=W;return W}function u(L){let k=[],B=[],z=[];for(let Z=0;Z<n;Z++)k[Z]=0,B[Z]=0,z[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:z,object:L,attributes:{},index:null}}function p(L,k,B,z){let Z=r.attributes,ee=k.attributes,H=0,ie=B.getAttributes();for(let J in ie)if(ie[J].location>=0){let pe=Z[J],he=ee[J];if(he===void 0){if(J==="instanceMatrix"&&L.instanceMatrix)he=L.instanceMatrix;if(J==="instanceColor"&&L.instanceColor)he=L.instanceColor}if(pe===void 0)return!0;if(pe.attribute!==he)return!0;if(he&&pe.data!==he.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==z)return!0;return!1}function x(L,k,B,z){let Z={},ee=k.attributes,H=0,ie=B.getAttributes();for(let J in ie)if(ie[J].location>=0){let pe=ee[J];if(pe===void 0){if(J==="instanceMatrix"&&L.instanceMatrix)pe=L.instanceMatrix;if(J==="instanceColor"&&L.instanceColor)pe=L.instanceColor}let he={};if(he.attribute=pe,pe&&pe.data)he.data=pe.data;Z[J]=he,H++}r.attributes=Z,r.attributesNum=H,r.index=z}function v(){let L=r.newAttributes;for(let k=0,B=L.length;k<B;k++)L[k]=0}function g(L){m(L,0)}function m(L,k){let B=r.newAttributes,z=r.enabledAttributes,Z=r.attributeDivisors;if(B[L]=1,z[L]===0)e.enableVertexAttribArray(L),z[L]=1;if(Z[L]!==k)e.vertexAttribDivisor(L,k),Z[L]=k}function M(){let L=r.newAttributes,k=r.enabledAttributes;for(let B=0,z=k.length;B<z;B++)if(k[B]!==L[B])e.disableVertexAttribArray(B),k[B]=0}function S(L,k,B,z,Z,ee,H){if(H===!0)e.vertexAttribIPointer(L,k,B,Z,ee);else e.vertexAttribPointer(L,k,B,z,Z,ee)}function b(L,k,B,z){v();let Z=z.attributes,ee=B.getAttributes(),H=k.defaultAttributeValues;for(let ie in ee){let J=ee[ie];if(J.location>=0){let W=Z[ie];if(W===void 0){if(ie==="instanceMatrix"&&L.instanceMatrix)W=L.instanceMatrix;if(ie==="instanceColor"&&L.instanceColor)W=L.instanceColor}if(W!==void 0){let pe=W.normalized,he=W.itemSize,Q=t.get(W);if(Q===void 0)continue;let{buffer:re,type:me,bytesPerElement:Se}=Q,Fe=me===e.INT||me===e.UNSIGNED_INT||W.gpuType===al;if(W.isInterleavedBufferAttribute){let Ee=W.data,$e=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,Ye=W.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let qe=0;qe<J.locationSize;qe++)m(J.location+qe,Ee.meshPerAttribute);if(L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=Ee.meshPerAttribute*Ee.count}else for(let qe=0;qe<J.locationSize;qe++)g(J.location+qe);e.bindBuffer(e.ARRAY_BUFFER,re);for(let qe=0;qe<J.locationSize;qe++)S(J.location+qe,he/J.locationSize,me,pe,$e*Se,(Ye+he/J.locationSize*qe)*Se,Fe)}else{if(W.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)m(J.location+Ee,W.meshPerAttribute);if(L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0)z._maxInstanceCount=W.meshPerAttribute*W.count}else for(let Ee=0;Ee<J.locationSize;Ee++)g(J.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Ee=0;Ee<J.locationSize;Ee++)S(J.location+Ee,he/J.locationSize,me,pe,he*Se,he/J.locationSize*Ee*Se,Fe)}}else if(H!==void 0){let pe=H[ie];if(pe!==void 0)switch(pe.length){case 2:e.vertexAttrib2fv(J.location,pe);break;case 3:e.vertexAttrib3fv(J.location,pe);break;case 4:e.vertexAttrib4fv(J.location,pe);break;default:e.vertexAttrib1fv(J.location,pe)}}}}M()}function w(){A();for(let L in i){let k=i[L];for(let B in k){let z=k[B];for(let Z in z){let ee=z[Z];for(let H in ee)h(ee[H].object),delete ee[H];delete z[Z]}}delete i[L]}}function R(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let B in k){let z=k[B];for(let Z in z){let ee=z[Z];for(let H in ee)h(ee[H].object),delete ee[H];delete z[Z]}}delete i[L.id]}function f(L){for(let k in i){let B=i[k];for(let z in B){let Z=B[z];if(Z[L.id]===void 0)continue;let ee=Z[L.id];for(let H in ee)h(ee[H].object),delete ee[H];delete Z[L.id]}}}function _(L){for(let k in i){let B=i[k],z=L.isInstancedMesh===!0?L.id:0,Z=B[z];if(Z===void 0)continue;for(let ee in Z){let H=Z[ee];for(let ie in H)h(H[ie].object),delete H[ie];delete Z[ee]}if(delete B[z],Object.keys(B).length===0)delete i[k]}}function A(){if(N(),o=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:N,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfObject:_,releaseStatesOfProgram:f,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function vx(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _x(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){if(f!==xi&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(f){let _=f===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(f!==kn&&f!==ei&&!_&&i.convert(f)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(f){if(f==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";f="mediump"}if(f==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:b,maxSamples:w,samples:R}}function yx(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Jn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,p){let{clippingPlanes:x,clipIntersection:v,clipShadows:g}=d,m=e.get(d);if(!s||x===null||x.length===0||r&&!g)if(r)h(null);else c();else{let M=r?0:i,S=M*4,b=m.clippingState||null;l.value=b,b=h(x,u,S,p);for(let w=0;w!==S;++w)b[w]=n[w];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,p,x){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=p+v*4,M=u.matrixWorldInverse;if(a.getNormalMatrix(M),g===null||g.length<m)g=new Float32Array(m);for(let S=0,b=p;S!==v;++S,b+=4)o.copy(d[S]).applyMatrix4(M,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Ed=256,Mx=3,Sx=20,Xd=256,qd=16,bx=3,Ex=new D,wx=new lt;class Xo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:o=Ex}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:p}=a,x=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null)e.background=a.getClearColor(wx);let v=new Ar(n,i,c);if(v.position.copy(o),v.update(a,e),a.autoClear=h,a.autoClearColor=d,a.autoClearDepth=u,a.autoClearStencil=p,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ed,_r(e))}_fromTexture(e,t){if(e.mapping===is||e.mapping===Ni)this._setSize(e.image.length===0?Ed:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wo(e,!1,!1),n=Math.log2(e)-Mx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Wo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Tx(),this._integrationMaterial=Ax();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/qd);for(let r=0;r<=n;r++){let o=Xo.lodToRoughness(r,n);if(r>n-bx)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Rx();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Tx(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ax(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rx(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Cx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,p=!1){if(u===null||u===void 0)return null;if(p)return o(u);return r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===gr||p===xr)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let v=new qo(x.height);return v.fromEquirectangularTexture(e,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===gr||p===xr,v=p===is||p===Ni;if(x||v){let g=n.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new Xo(e);return g=x?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture}else if(g!==void 0)return g.texture;else{let M=u.image;if(x&&M&&M.height>0||v&&M&&l(M)){if(i===null)i=new Xo(e);return g=x?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture}else return null}}}return u}function a(u,p){if(p===gr)u.mapping=is;else if(p===xr)u.mapping=Ni;return u}function l(u){let p=0,x=6;for(let v=0;v<x;v++)if(u[v]!==void 0)p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);if(x!==void 0)t.delete(p),x.dispose()}function h(u){let p=u.target;p.removeEventListener("dispose",h);let x=n.get(p);if(x!==void 0)n.delete(p),x.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function Px(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)$n("WebGLRenderer: "+i+" extension not supported.");return s}}}function Ix(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((x)=>delete s[x]);function a(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let v=r.get(x);if(v)t.remove(v),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,v){if(s[v.id]!==void 0)return v;return v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),n.memory.geometries++,v}function h(x){let v=x.attributes;for(let g in v)t.update(v[g],e.ARRAY_BUFFER)}function d(x){let v=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let M=v!==null?v.count:g.count-1,b=new(g.count>=65535?Lo:Io)(Math.ceil(M/3)*6,1),w=b.array;if(v!==null){let f=v.array;m=v.version;for(let _=0,A=0;_<M;_+=3){let N=f[_+0],L=f[_+1],k=f[_+2];w[A++]=N,w[A++]=L,w[A++]=L,w[A++]=k,w[A++]=k,w[A++]=N}}else{m=g.version;for(let f=0,_=0;f<M;f+=3){let A=f+0,N=f+1,L=f+2;w[_++]=A,w[_++]=N,w[_++]=N,w[_++]=L,w[_++]=L,w[_++]=A}}b.version=m;let R=r.get(x);if(R)t.remove(R);r.set(x,b)}function u(x){let v=r.get(x);if(v){let g=x.index;if(g!==null){if(v.version<g.version)d(x)}}else d(x);return r.get(x)}function p(){for(let x in s){let v=s[x].deref();if(v!==void 0)l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Lx(e,t,n){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*o),n.update(u,i,1)}function c(d,u,p){if(p===0)return;e.drawElementsInstanced(i,u,r,d*o,p),n.update(u,i,p)}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let v=0;for(let g=0;g<p;g++)v+=u[g];n.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Nx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:Ge("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Dx(e,t,n){let i=new WeakMap,s=new gt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let A=function(){f.dispose(),i.delete(a),a.removeEventListener("dispose",A)};if(u!==void 0)u.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;if(p===!0)S=1;if(x===!0)S=2;if(v===!0)S=3;let b=a.attributes.position.count*S,w=1;if(b>t.maxTextureSize)w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize;let R=new Float32Array(b*w*4*d),f=new Co(R,b,w,d);f.type=ei,f.needsUpdate=!0;let _=S*4;for(let N=0;N<d;N++){let L=g[N],k=m[N],B=M[N],z=b*w*4*N;for(let Z=0;Z<L.count;Z++){let ee=Z*_;if(p===!0)s.fromBufferAttribute(L,Z),R[z+ee+0]=s.x,R[z+ee+1]=s.y,R[z+ee+2]=s.z,R[z+ee+3]=0;if(x===!0)s.fromBufferAttribute(k,Z),R[z+ee+4]=s.x,R[z+ee+5]=s.y,R[z+ee+6]=s.z,R[z+ee+7]=0;if(v===!0)s.fromBufferAttribute(B,Z),R[z+ee+8]=s.x,R[z+ee+9]=s.y,R[z+ee+10]=s.z,R[z+ee+11]=B.itemSize===4?s.w:1}}u={count:d,texture:f,size:new xe(b,w)},i.set(a,u),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function Ux(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==h)p.update(),r.set(p,h)}return u}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var Fx={[Qa]:"LINEAR_TONE_MAPPING",[el]:"REINHARD_TONE_MAPPING",[tl]:"CINEON_TONE_MAPPING",[nl]:"ACES_FILMIC_TONE_MAPPING",[sl]:"AGX_TONE_MAPPING",[rl]:"NEUTRAL_TONE_MAPPING",[il]:"CUSTOM_TONE_MAPPING"};function Ox(e,t,n,i,s,r){let o=new Yt(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ct;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let d=new mc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new ut(h,d),p=new fs(-1,1,1,-1,0,1),x=null,v=null,g=!1,m,M=null,S=[],b=!1,w=performance.now();this.setSize=function(R,f){if(o.setSize(R,f),a!==null)a.setSize(R,f);if(l!==null)l.setSize(R,f);for(let _=0;_<S.length;_++){let A=S[_];if(A.setSize)A.setSize(R,f)}},this.setEffects=function(R){S=R,b=S.length>0&&S[0].isRenderPass===!0;let{width:f,height:_}=o;if(S.length>0&&a===null)a=new Yt(f,_,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new Yt(f,_,{type:ln,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&S.some((N)=>N.needsDepthTexture===!0);if(A!==(o.depthTexture!==null)){if(A===!0&&c===null){if(c=new ni(f,_),r===!0)c.format=vi,c.type=ss}o.dispose(),o.depthTexture=A?c:null,o.resolveDepthBuffer=A,o.storeMultisampledDepthBuffer=A}for(let N=0;N<S.length;N++){let L=S[N];if(L.setSize)L.setSize(f,_);if(A&&L.needsDepthTexture===!0&&L.setDepthTexture)L.setDepthTexture(c)}},this.begin=function(R,f){if(g)return!1;if(R.toneMapping===jn&&S.length===0)return!1;if(M=f,f!==null){let{width:_,height:A}=f;if(o.width!==_||o.height!==A)this.setSize(_,A)}if(b===!1)R.setRenderTarget(o);return m=R.toneMapping,R.toneMapping=jn,!0},this.hasRenderPass=function(){return b},this.end=function(R){R.toneMapping=m,g=!0;let f=performance.now(),_=(f-w)/1e3;w=f;let A=o,N=a;for(let L=0;L<S.length;L++){let k=S[L];if(k.enabled===!1)continue;if(k.render(R,N,A,_),k.needsSwap!==!1)A=N,N=N===a?l:a}if(x!==R.outputColorSpace||v!==R.toneMapping){if(x=R.outputColorSpace,v=R.toneMapping,d.defines={},nt.getTransfer(x)===_t)d.defines.SRGB_TRANSFER="";let L=Fx[v];if(L)d.defines[L]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,R.setRenderTarget(M),R.render(u,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Yd=new an,Zd=new ni(1,1),Jd=new Fo(1),$d=new Co,Kd=new sc,jd=new Uo,wd=[],Td=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Ys(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=wd[s];if(r===void 0)r=new Float32Array(s),wd[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Zt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Jt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Yo(e,t){let n=Td[t];if(n===void 0)n=new Int32Array(t),Td[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Bx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function zx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Zt(n,t))return;e.uniform2fv(this.addr,t),Jt(n,t)}}function kx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Zt(n,t))return;e.uniform3fv(this.addr,t),Jt(n,t)}}function Hx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Zt(n,t))return;e.uniform4fv(this.addr,t),Jt(n,t)}}function Gx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Zt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Jt(n,t)}else{if(Zt(n,i))return;Cd.set(i),e.uniformMatrix2fv(this.addr,!1,Cd),Jt(n,i)}}function Vx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Zt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Jt(n,t)}else{if(Zt(n,i))return;Rd.set(i),e.uniformMatrix3fv(this.addr,!1,Rd),Jt(n,i)}}function Wx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Zt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Jt(n,t)}else{if(Zt(n,i))return;Ad.set(i),e.uniformMatrix4fv(this.addr,!1,Ad),Jt(n,i)}}function Xx(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function qx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Zt(n,t))return;e.uniform2iv(this.addr,t),Jt(n,t)}}function Yx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Zt(n,t))return;e.uniform3iv(this.addr,t),Jt(n,t)}}function Zx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Zt(n,t))return;e.uniform4iv(this.addr,t),Jt(n,t)}}function Jx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function $x(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Zt(n,t))return;e.uniform2uiv(this.addr,t),Jt(n,t)}}function Kx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Zt(n,t))return;e.uniform3uiv(this.addr,t),Jt(n,t)}}function jx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Zt(n,t))return;e.uniform4uiv(this.addr,t),Jt(n,t)}}function Zo(e){if(e.version===0)e.compareFunction=Zl,e.needsUpdate=!0;return e}function Qx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Zo(Zd);else r=Yd;n.setTexture2D(t||r,s)}function ev(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Kd,s)}function tv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Zo(Jd);else r=jd;n.setTextureCube(t||r,s)}function nv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||$d,s)}function iv(e){switch(e){case 5126:return Bx;case 35664:return zx;case 35665:return kx;case 35666:return Hx;case 35674:return Gx;case 35675:return Vx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return $x;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(e,t){e.uniform1fv(this.addr,t)}function rv(e,t){let n=Ys(t,this.size,2);e.uniform2fv(this.addr,n)}function ov(e,t){let n=Ys(t,this.size,3);e.uniform3fv(this.addr,n)}function av(e,t){let n=Ys(t,this.size,4);e.uniform4fv(this.addr,n)}function lv(e,t){let n=Ys(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cv(e,t){let n=Ys(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hv(e,t){let n=Ys(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function uv(e,t){e.uniform1iv(this.addr,t)}function dv(e,t){e.uniform2iv(this.addr,t)}function fv(e,t){e.uniform3iv(this.addr,t)}function pv(e,t){e.uniform4iv(this.addr,t)}function mv(e,t){e.uniform1uiv(this.addr,t)}function gv(e,t){e.uniform2uiv(this.addr,t)}function xv(e,t){e.uniform3uiv(this.addr,t)}function vv(e,t){e.uniform4uiv(this.addr,t)}function _v(e,t,n){let i=this.cache,s=t.length,r=Yo(n,s);if(!Zt(i,r))e.uniform1iv(this.addr,r),Jt(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=Zo(Zd);else o=Yd;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function yv(e,t,n){let i=this.cache,s=t.length,r=Yo(n,s);if(!Zt(i,r))e.uniform1iv(this.addr,r),Jt(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Kd,r[o])}function Mv(e,t,n){let i=this.cache,s=t.length,r=Yo(n,s);if(!Zt(i,r))e.uniform1iv(this.addr,r),Jt(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=Zo(Jd);else o=jd;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function Sv(e,t,n){let i=this.cache,s=t.length,r=Yo(n,s);if(!Zt(i,r))e.uniform1iv(this.addr,r),Jt(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||$d,r[o])}function bv(e){switch(e){case 5126:return sv;case 35664:return rv;case 35665:return ov;case 35666:return av;case 35674:return lv;case 35675:return cv;case 35676:return hv;case 5124:case 35670:return uv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return xv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return _v;case 35679:case 36299:case 36307:return yv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Sv}}class Qd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iv(t.type)}}class ef{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bv(t.type)}}class tf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Lc=/(\w+)(\])?(\[|\.)?/g;function Pd(e,t){e.seq.push(t),e.map[t.id]=t}function Ev(e,t,n){let i=e.name,s=i.length;Lc.lastIndex=0;while(!0){let r=Lc.exec(i),o=Lc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Pd(n,c===void 0?new Qd(a,e,t):new ef(a,e,t));break}else{let d=n.map[a];if(d===void 0)d=new tf(a),Pd(n,d);n=d}}}class Pr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);Ev(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Id(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var wv=37297,Tv=0;function Av(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var Ld=new Xe;function Rv(e){nt._getMatrix(Ld,nt.workingColorSpace,e);let t=`mat3( ${Ld.elements.map((n)=>n.toFixed(4))} )`;switch(nt.getTransfer(e)){case Xl:return[t,"LinearTransferOETF"];case _t:return[t,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Nd(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Av(e.getShaderSource(t),a)}else return r}function Cv(e,t){let n=Rv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pv={[Qa]:"Linear",[el]:"Reinhard",[tl]:"Cineon",[nl]:"ACESFilmic",[sl]:"AgX",[rl]:"Neutral",[il]:"Custom"};function Iv(e,t){let n=Pv[t];if(n===void 0)return He("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Vo=new D;function Lv(){nt.getLuminanceCoefficients(Vo);let e=Vo.x.toFixed(4),t=Vo.y.toFixed(4),n=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Nv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function Dv(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Uv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Cr(e){return e!==""}function Dd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ud(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dc(e){return e.replace(Fv,Ov)}function Ov(e,t){let n=je[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dc(n)}var Bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(e){return e.replace(Bv,zv)}function zv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var kv={[pr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Hv(e){return kv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gv={[Ni]:"ENVMAP_MODE_REFRACTION"};function Vv(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Gv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wv={[Wu]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function Xv(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Wv[e.combine]||"ENVMAP_BLENDING_NONE"}function qv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Hv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vv(n),d=Xv(n),u=Nv(n),p=Dv(r),x=s.createProgram(),v,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Cr).join(`
`),v.length>0)v+=`
`;if(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Cr).join(`
`),g.length>0)g+=`
`}else v=[Od(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),g=[Od(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==jn?"#define TONE_MAPPING":"",n.toneMapping!==jn?je.tonemapping_pars_fragment:"",n.toneMapping!==jn?Iv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Cv("linearToOutputTexel",n.outputColorSpace),Lv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Cr).join(`
`);if(o=Dc(o),o=Dd(o,n),o=Ud(o,n),a=Dc(a),a=Dd(a,n),a=Ud(a,n),o=Fd(o),a=Fd(a),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",n.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g;let M=m+v+o,S=m+g+a,b=Id(s,s.VERTEX_SHADER,M),w=Id(s,s.FRAGMENT_SHADER,S);if(s.attachShader(x,b),s.attachShader(x,w),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function R(N){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(w)||"",z=L.trim(),Z=k.trim(),ee=B.trim(),H=!0,ie=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,b,w);else{let J=Nd(s,b,"vertex"),W=Nd(s,w,"fragment");Ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+z+`
`+J+`
`+W)}else if(z!=="")He("WebGLProgram: Program Info Log:",z);else if(Z===""||ee==="")ie=!1;if(ie)N.diagnostics={runnable:H,programLog:z,vertexShader:{log:Z,prefix:v},fragmentShader:{log:ee,prefix:g}}}s.deleteShader(b),s.deleteShader(w),f=new Pr(s,x),_=Uv(s,x)}let f;this.getUniforms=function(){if(f===void 0)R(this);return f};let _;this.getAttributes=function(){if(_===void 0)R(this);return _};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(x,wv);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tv++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=w,this}var Yv=0;class nf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new sf(e),t.set(e,n);return n}}class sf{constructor(e){this.id=Yv++,this.code=e,this.usedTimes=0}}function Zv(e){return e===os||e===To||e===Ao}function Jv(e,t,n,i,s,r){let o=new Po,a=new nf,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){if(l.add(f),f===0)return"uv";return`uv${f}`}function x(f,_,A,N,L,k){let B=N.fog,z=L.geometry,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?N.environment:null,ee=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,H=t.get(f.envMap||Z,ee),ie=u[f.type],J=i.precision;if(f.precision!==null){if(J=i.getMaxPrecision(f.precision),J!==f.precision)He("WebGLProgram.getParameters:",f.precision,"not supported, using",J,"instead.")}let W=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pe=W!==void 0?W.length:0,he=0;if(z.morphAttributes.position!==void 0)he=1;if(z.morphAttributes.normal!==void 0)he=2;if(z.morphAttributes.color!==void 0)he=3;let Q,re,me,Se;if(ie){let _e=oi[ie];Q=_e.vertexShader,re=_e.fragmentShader}else{Q=f.vertexShader,re=f.fragmentShader;let _e=a.getVertexShaderStage(f),Qe=a.getFragmentShaderStage(f);a.update(f,_e,Qe),me=_e.id,Se=Qe.id}let Fe=e.getRenderTarget(),Ee=e.state.buffers.depth.getReversed(),$e=L.isInstancedMesh===!0,Ye=L.isBatchedMesh===!0,qe=!!f.map,xt=!!f.matcap,st=!!H,Pt=st&&H.isPMREMTexture===!0,Et=!!f.aoMap,Bt=!!f.lightMap,un=!!f.bumpMap&&f.wireframe===!1,wt=!!f.normalMap,Xt=!!f.displacementMap,$t=!!f.emissiveMap,jt=!!f.metalnessMap,yn=!!f.roughnessMap,O=f.anisotropy>0,Ut=f.clearcoat>0,ot=f.diffuseRoughness>0,zt=f.dispersion>0,ge=f.retroreflectivity>0,pt=f.iridescence>0,ze=f.sheen>0,We=f.transmission>0,ae=O&&!!f.anisotropyMap,T=Ut&&!!f.clearcoatMap,y=Ut&&!!f.clearcoatNormalMap,F=Ut&&!!f.clearcoatRoughnessMap,te=ot&&!!f.diffuseRoughnessMap,j=pt&&!!f.iridescenceMap,se=pt&&!!f.iridescenceThicknessMap,le=ze&&!!f.sheenColorMap,q=ze&&!!f.sheenRoughnessMap,K=!!f.specularMap,ce=!!f.specularColorMap,Ae=!!f.specularIntensityMap,P=We&&!!f.transmissionMap,Y=We&&!!f.thicknessMap,ne=!!f.gradientMap,oe=!!f.alphaMap,ve=f.alphaTest>0,Me=!!f.alphaHash,we=!!f.extensions,ue=jn;if(f.toneMapped){if(Fe===null||Fe.isXRRenderTarget===!0)ue=e.toneMapping}let Ze=Pt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,De={shaderID:ie,shaderType:f.type,shaderName:f.name,vertexShader:Q,fragmentShader:re,defines:f.defines,customVertexShaderID:me,customFragmentShaderID:Se,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:J,batching:Ye,batchingColor:Ye&&L._colorsTexture!==null,instancing:$e,instancingColor:$e&&L.instanceColor!==null,instancingMorph:$e&&L.morphTexture!==null,outputColorSpace:Fe===null?e.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:qe,matcap:xt,envMap:st,envMapMode:st&&H.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Ze.length-1:null,envMapSize:Pt?Ze[0].width:null,aoMap:Et,lightMap:Bt,bumpMap:un,normalMap:wt,displacementMap:Xt,emissiveMap:$t,normalMapObjectSpace:wt&&f.normalMapType===nd,normalMapTangentSpace:wt&&f.normalMapType===Vl,packedNormalMap:wt&&f.normalMapType===Vl&&Zv(f.normalMap.format),metalnessMap:jt,roughnessMap:yn,anisotropy:O,anisotropyMap:ae,clearcoat:Ut,clearcoatMap:T,clearcoatNormalMap:y,clearcoatRoughnessMap:F,diffuseRoughness:ot,diffuseRoughnessMap:te,dispersion:zt,retroreflection:ge,iridescence:pt,iridescenceMap:j,iridescenceThicknessMap:se,sheen:ze,sheenColorMap:le,sheenRoughnessMap:q,specularMap:K,specularColorMap:ce,specularIntensityMap:Ae,transmission:We,transmissionMap:P,thicknessMap:Y,gradientMap:ne,opaque:f.transparent===!1&&f.blending===mr&&f.alphaToCoverage===!1,alphaMap:oe,alphaTest:ve,alphaHash:Me,combine:f.combine,mapUv:qe&&p(f.map.channel),aoMapUv:Et&&p(f.aoMap.channel),lightMapUv:Bt&&p(f.lightMap.channel),bumpMapUv:un&&p(f.bumpMap.channel),normalMapUv:wt&&p(f.normalMap.channel),displacementMapUv:Xt&&p(f.displacementMap.channel),emissiveMapUv:$t&&p(f.emissiveMap.channel),metalnessMapUv:jt&&p(f.metalnessMap.channel),roughnessMapUv:yn&&p(f.roughnessMap.channel),anisotropyMapUv:ae&&p(f.anisotropyMap.channel),clearcoatMapUv:T&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:se&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:le&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(f.sheenRoughnessMap.channel),specularMapUv:K&&p(f.specularMap.channel),specularColorMapUv:ce&&p(f.specularColorMap.channel),specularIntensityMapUv:Ae&&p(f.specularIntensityMap.channel),transmissionMapUv:P&&p(f.transmissionMap.channel),thicknessMapUv:Y&&p(f.thicknessMap.channel),alphaMapUv:oe&&p(f.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(wt||O),vertexNormals:!!z.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(qe||oe),fog:!!B,useFog:f.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||z.attributes.normal===void 0&&wt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:he,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter((_e)=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:ue,decodeVideoTexture:qe&&f.map.isVideoTexture===!0&&nt.getTransfer(f.map.colorSpace)===_t,decodeVideoTextureEmissive:$t&&f.emissiveMap.isVideoTexture===!0&&nt.getTransfer(f.emissiveMap.colorSpace)===_t,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Rt,flipSided:f.side===xn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:we&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&f.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function v(f){let _=[];if(f.shaderID)_.push(f.shaderID);else _.push(f.customVertexShaderID),_.push(f.customFragmentShaderID);if(f.defines!==void 0)for(let A in f.defines)_.push(A),_.push(f.defines[A]);if(f.isRawShaderMaterial===!1)g(_,f),m(_,f);return _.push(f.customProgramCacheKey),_.join()}function g(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapPMREM),f.push(_.envMapMaxLod),f.push(_.envMapSize),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.diffuseRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.numSunLights),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numSunLightShadows),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbeGrids),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)}function m(f,_){if(o.disableAll(),_.instancing)o.enable(0);if(_.instancingColor)o.enable(1);if(_.instancingMorph)o.enable(2);if(_.matcap)o.enable(3);if(_.envMap)o.enable(4);if(_.normalMapObjectSpace)o.enable(5);if(_.normalMapTangentSpace)o.enable(6);if(_.clearcoat)o.enable(7);if(_.iridescence)o.enable(8);if(_.alphaTest)o.enable(9);if(_.vertexColors)o.enable(10);if(_.vertexAlphas)o.enable(11);if(_.vertexUv1s)o.enable(12);if(_.vertexUv2s)o.enable(13);if(_.vertexUv3s)o.enable(14);if(_.vertexTangents)o.enable(15);if(_.anisotropy)o.enable(16);if(_.alphaHash)o.enable(17);if(_.batching)o.enable(18);if(_.dispersion)o.enable(19);if(_.retroreflection)o.enable(24);if(_.diffuseRoughness)o.enable(25);if(_.batchingColor)o.enable(20);if(_.gradientMap)o.enable(21);if(_.packedNormalMap)o.enable(22);if(_.vertexNormals)o.enable(23);if(f.push(o.mask),o.disableAll(),_.fog)o.enable(0);if(_.useFog)o.enable(1);if(_.flatShading)o.enable(2);if(_.logarithmicDepthBuffer)o.enable(3);if(_.reversedDepthBuffer)o.enable(4);if(_.skinning)o.enable(5);if(_.morphTargets)o.enable(6);if(_.morphNormals)o.enable(7);if(_.morphColors)o.enable(8);if(_.premultipliedAlpha)o.enable(9);if(_.shadowMapEnabled)o.enable(10);if(_.doubleSided)o.enable(11);if(_.flipSided)o.enable(12);if(_.useDepthPacking)o.enable(13);if(_.dithering)o.enable(14);if(_.transmission)o.enable(15);if(_.sheen)o.enable(16);if(_.opaque)o.enable(17);if(_.pointsUvs)o.enable(18);if(_.decodeVideoTexture)o.enable(19);if(_.decodeVideoTextureEmissive)o.enable(20);if(_.alphaToCoverage)o.enable(21);if(_.numLightProbeGrids>0)o.enable(22);if(_.hasPositionAttribute)o.enable(23);f.push(o.mask)}function M(f){let _=u[f.type],A;if(_){let N=oi[_];A=gd.clone(N.uniforms)}else A=f.uniforms;return A}function S(f,_){let A=h.get(_);if(A!==void 0)++A.usedTimes;else A=new qv(e,_,f,s),c.push(A),h.set(_,A);return A}function b(f){if(--f.usedTimes===0){let _=c.indexOf(f);c[_]=c[c.length-1],c.pop(),h.delete(f.cacheKey),f.destroy()}}function w(f){a.remove(f)}function R(){a.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:M,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:R}}function $v(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Kv(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Bd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function zd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(u){let p=0;if(u.isInstancedMesh)p+=2;if(u.isSkinnedMesh)p+=1;return p}function a(u,p,x,v,g,m){let M=e[t];if(M===void 0)M={id:u.id,object:u,geometry:p,material:x,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},e[t]=M;else M.id=u.id,M.object=u,M.geometry=p,M.material=x,M.materialVariant=o(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=g,M.group=m;return t++,M}function l(u,p,x,v,g,m,M){if(M.reversedDepth===!0)g=-g;let S=a(u,p,x,v,g,m);if(x.transmission>0)i.push(S);else if(x.transparent===!0)s.push(S);else n.push(S)}function c(u,p,x,v,g,m){let M=a(u,p,x,v,g,m);if(x.transmission>0)i.unshift(M);else if(x.transparent===!0)s.unshift(M);else n.unshift(M)}function h(u,p){if(n.length>1)n.sort(u||Kv);if(i.length>1)i.sort(p||Bd);if(s.length>1)s.sort(p||Bd)}function d(){for(let u=t,p=e.length;u<p;u++){let x=e[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function jv(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new zd,e.set(i,[o]);else if(s>=r.length)o=new zd,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function Qv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new lt};break;case"SpotLight":n={position:new D,direction:new D,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":n={color:new lt,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function e_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var t_=0;function n_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function i_(e){let t=new Qv,n=e_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new Te,o=new Te;function a(c){let h=0,d=0,u=0,p=0,x=0,v=0,g=0,m=0,M=0,S=0,b=0,w=0,R=0,f=0,_=0,A=0;c.sort(n_);for(let L=0,k=c.length;L<k;L++){let B=c[L],{color:z,intensity:Z,distance:ee}=B,H=null;if(B.shadow&&B.shadow.map)if(B.shadow.map.texture.format===os)H=B.shadow.map.texture;else H=B.shadow.map.depthTexture||B.shadow.map.texture;if(B.isAmbientLight)h+=z.r*Z,d+=z.g*Z,u+=z.b*Z;else if(B.isSunLight){let ie=t.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,W=n.get(B);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[x]=W,i.sunShadowMap[x]=H;let pe=J.getViewportCount();for(let he=0;he<pe;he++)i.sunShadowMatrix[v+he]=J.getMatrix(he),i.sunShadowCascade[v+he]=J._cascadeData[he];v+=pe,x++}i.sun[p]=ie,p++}else if(B.isDirectionalLight){let ie=t.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let J=B.shadow,W=n.get(B);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=B.shadow.matrix,w++}i.directional[g]=ie,g++}else if(B.isSpotLight){let ie=t.get(B);ie.position.setFromMatrixPosition(B.matrixWorld),ie.color.copy(z).multiplyScalar(Z),ie.distance=ee,ie.coneCos=Math.cos(B.angle),ie.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ie.decay=B.decay,i.spot[M]=ie;let J=B.shadow;if(B.map){if(i.spotLightMap[_]=B.map,_++,J.updateMatrices(B),B.castShadow)A++}if(i.spotLightMatrix[M]=J.matrix,B.castShadow){let W=n.get(B);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[M]=W,i.spotShadowMap[M]=H,f++}M++}else if(B.isRectAreaLight){let ie=t.get(B);ie.color.copy(z).multiplyScalar(Z),ie.halfWidth.set(B.width*.5,0,0),ie.halfHeight.set(0,B.height*.5,0),i.rectArea[S]=ie,S++}else if(B.isPointLight){let ie=t.get(B);if(ie.color.copy(B.color).multiplyScalar(B.intensity),ie.distance=B.distance,ie.decay=B.decay,B.castShadow){let J=B.shadow,W=n.get(B);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=B.shadow.matrix,R++}i.point[m]=ie,m++}else if(B.isHemisphereLight){let ie=t.get(B);ie.skyColor.copy(B.color).multiplyScalar(Z),ie.groundColor.copy(B.groundColor).multiplyScalar(Z),i.hemi[b]=ie,b++}}if(S>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2;else i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;if(N.sunLength!==p||N.directionalLength!==g||N.pointLength!==m||N.spotLength!==M||N.rectAreaLength!==S||N.hemiLength!==b||N.numSunShadows!==x||N.numDirectionalShadows!==w||N.numPointShadows!==R||N.numSpotShadows!==f||N.numSpotMaps!==_)i.sun.length=p,i.directional.length=g,i.spot.length=M,i.rectArea.length=S,i.point.length=m,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+_-A,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=A,N.sunLength=p,N.directionalLength=g,N.pointLength=m,N.spotLength=M,N.rectAreaLength=S,N.hemiLength=b,N.numSunShadows=x,N.numDirectionalShadows=w,N.numPointShadows=R,N.numSpotShadows=f,N.numSpotMaps=_,i.version=t_++}function l(c,h){let d=0,u=0,p=0,x=0,v=0,g=0,m=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let b=c[M];if(b.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(b.isSpotLight){let w=i.spot[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),x++}else if(b.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function kd(e){let t=new i_(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function o(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function a(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function s_(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new kd(e),t.set(s,[a]);else if(r>=o.length)a=new kd(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var r_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,a_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],l_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Hd=new Te,Rr=new D,Nc=new D;function c_(e,t,n){let i=new zs,s=new xe,r=new xe,o=new gt,a=new gc,l=new xc,c={},h=n.maxTextureSize,d={[Hs]:xn,[xn]:Hs,[Rt]:Rt},u=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new ct;x.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ut(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let m=this.type;this.render=function(R,f,_){if(g.enabled===!1)return;if(g.autoUpdate===!1&&g.needsUpdate===!1)return;if(R.length===0)return;if(this.type===vu)He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr;let A=e.getRenderTarget(),N=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),k=e.state;if(k.setBlending(ns),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let B=m!==this.type;if(B)f.traverse(function(z){if(z.material)if(Array.isArray(z.material))z.material.forEach((Z)=>Z.needsUpdate=!0);else z.material.needsUpdate=!0});for(let z=0,Z=R.length;z<Z;z++){let ee=R[z],H=ee.shadow;if(H===void 0){He("WebGLShadowMap:",ee,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ie=H.getFrameExtents();if(s.multiply(ie),r.copy(H.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,H.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,H.mapSize.y=r.y}let J=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=J,H.map===null||B===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===ks){if(ee.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Yt(s.x,s.y,{format:os,type:ln,minFilter:vn,magFilter:vn,generateMipmaps:!1}),H.map.texture.name=ee.name+".shadowMap",H.map.depthTexture=new ni(s.x,s.y,ei),H.map.depthTexture.name=ee.name+".shadowMapDepth",H.map.depthTexture.format=rs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=bn,H.map.depthTexture.magFilter=bn}else{if(ee.isPointLight)H.map=new qo(s.x),H.map.depthTexture=new Fo(s.x,Qn);else H.map=new Yt(s.x,s.y),H.map.depthTexture=new ni(s.x,s.y,Qn);if(H.map.depthTexture.name=ee.name+".shadowMap",H.map.depthTexture.format=rs,this.type===pr)H.map.depthTexture.compareFunction=J?Yl:ql,H.map.depthTexture.minFilter=vn,H.map.depthTexture.magFilter=vn;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=bn,H.map.depthTexture.magFilter=bn}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let W=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(ee.isPointLight!==!0)H.updateMatrices(ee,_);let pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:_.layers;for(let he=0;he<W;he++){let Q=H.getCamera(he);if(ee.isPointLight){let{camera:re,matrix:me}=H,Se=ee.distance||re.far;if(Se!==re.far)re.far=Se,re.updateProjectionMatrix();Rr.setFromMatrixPosition(ee.matrixWorld),re.position.copy(Rr),Nc.copy(re.position),Nc.add(a_[he]),re.up.copy(l_[he]),re.lookAt(Nc),re.updateMatrixWorld(),me.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Hd.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Hd,re.coordinateSystem,re.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,he),e.clear();else{if(he===0)e.setRenderTarget(H.map),e.clear();let re=H.getViewport(he);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),k.viewport(o)}i=H.getFrustum(he),b(f,_,Q,ee,pe,this.type)}if(H.isPointLightShadow!==!0&&this.type===ks)M(H,_);H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,e.setRenderTarget(A,N,L)};function M(R,f){let _=t.update(v);if(u.defines.VSM_SAMPLES!==R.blurSamples)u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0;if(R.mapPass===null)R.mapPass=new Yt(s.x,s.y,{format:os,type:ln});else if(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)R.mapPass.setSize(R.map.width,R.map.height);u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(f,null,_,u,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(f,null,_,p,v,null)}function S(R,f,_,A){let N=null,L=_.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)N=L;else if(N=_.isPointLight===!0?l:a,e.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=N.uuid,B=f.uuid,z=c[k];if(z===void 0)z={},c[k]=z;let Z=z[B];if(Z===void 0)Z=N.clone(),z[B]=Z,f.addEventListener("dispose",w);N=Z}if(N.visible=f.visible,N.wireframe=f.wireframe,A===ks)N.side=f.shadowSide!==null?f.shadowSide:f.side;else N.side=f.shadowSide!==null?f.shadowSide:d[f.side];if(N.alphaMap=f.alphaMap,N.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,N.map=f.map,N.clipShadows=f.clipShadows,N.clippingPlanes=f.clippingPlanes,N.clipIntersection=f.clipIntersection,N.displacementMap=f.displacementMap,N.displacementScale=f.displacementScale,N.displacementBias=f.displacementBias,N.wireframeLinewidth=f.wireframeLinewidth,N.linewidth=f.linewidth,_.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let k=e.properties.get(N);k.light=_}return N}function b(R,f,_,A,N,L){if(R.visible===!1)return;if(R.layers.test(N)&&(R.isMesh||R.isLine||R.isPoints)){if((R.castShadow||R.receiveShadow&&L===ks)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,R.matrixWorld);let z=t.update(R),Z=R.material;if(Array.isArray(Z)){let ee=z.groups;for(let H=0,ie=ee.length;H<ie;H++){let J=ee[H],W=Z[J.materialIndex];if(W&&W.visible){let pe=S(R,W,A,L);R.onBeforeShadow(e,R,f,_,z,pe,J),e.renderBufferDirect(_,null,z,pe,R,J),R.onAfterShadow(e,R,f,_,z,pe,J)}}}else if(Z.visible){let ee=S(R,Z,A,L);R.onBeforeShadow(e,R,f,_,z,ee,null),e.renderBufferDirect(_,null,z,ee,R,null),R.onAfterShadow(e,R,f,_,z,ee,null)}}}let B=R.children;for(let z=0,Z=B.length;z<Z;z++)b(B[z],f,_,A,N,L)}function w(R){R.target.removeEventListener("dispose",w);for(let _ in c){let A=c[_],N=R.target.uuid;if(N in A)A[N].dispose(),delete A[N]}}}function h_(e,t){function n(){let P=!1,Y=new gt,ne=null,oe=new gt(0,0,0,0);return{setMask:function(ve){if(ne!==ve&&!P)e.colorMask(ve,ve,ve,ve),ne=ve},setLocked:function(ve){P=ve},setClear:function(ve,Me,we,ue,Ze){if(Ze===!0)ve*=ue,Me*=ue,we*=ue;if(Y.set(ve,Me,we,ue),oe.equals(Y)===!1)e.clearColor(ve,Me,we,ue),oe.copy(Y)},reset:function(){P=!1,ne=null,oe.set(-1,0,0,0)}}}function i(){let P=!1,Y=!1,ne=null,oe=null,ve=null;return{setReversed:function(Me){if(Y!==Me){let we=t.get("EXT_clip_control");if(Me)we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT);else we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);Y=Me;let ue=ve;ve=null,this.setClear(ue)}},getReversed:function(){return Y},setTest:function(Me){if(Me)Ee(e.DEPTH_TEST);else $e(e.DEPTH_TEST)},setMask:function(Me){if(ne!==Me&&!P)e.depthMask(Me),ne=Me},setFunc:function(Me){if(Y)Me=dd[Me];if(oe!==Me){switch(Me){case Ou:e.depthFunc(e.NEVER);break;case Bu:e.depthFunc(e.ALWAYS);break;case zu:e.depthFunc(e.LESS);break;case ja:e.depthFunc(e.LEQUAL);break;case ku:e.depthFunc(e.EQUAL);break;case Hu:e.depthFunc(e.GEQUAL);break;case Gu:e.depthFunc(e.GREATER);break;case Vu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}oe=Me}},setLocked:function(Me){P=Me},setClear:function(Me){if(ve!==Me){if(ve=Me,Y)Me=1-Me;e.clearDepth(Me)}},reset:function(){P=!1,ne=null,oe=null,ve=null,Y=!1}}}function s(){let P=!1,Y=null,ne=null,oe=null,ve=null,Me=null,we=null,ue=null,Ze=null;return{setTest:function(De){if(!P)if(De)Ee(e.STENCIL_TEST);else $e(e.STENCIL_TEST)},setMask:function(De){if(Y!==De&&!P)e.stencilMask(De),Y=De},setFunc:function(De,_e,Qe){if(ne!==De||oe!==_e||ve!==Qe)e.stencilFunc(De,_e,Qe),ne=De,oe=_e,ve=Qe},setOp:function(De,_e,Qe){if(Me!==De||we!==_e||ue!==Qe)e.stencilOp(De,_e,Qe),Me=De,we=_e,ue=Qe},setLocked:function(De){P=De},setClear:function(De){if(Ze!==De)e.clearStencil(De),Ze=De},reset:function(){P=!1,Y=null,ne=null,oe=null,ve=null,Me=null,we=null,ue=null,Ze=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,x=[],v=null,g=!1,m=null,M=null,S=null,b=null,w=null,R=null,f=null,_=new lt(0,0,0),A=0,N=!1,L=null,k=null,B=null,z=null,Z=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ie=0,J=e.getParameter(e.VERSION);if(J.indexOf("WebGL")!==-1)ie=parseFloat(/^WebGL (\d)/.exec(J)[1]),H=ie>=1;else if(J.indexOf("OpenGL ES")!==-1)ie=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),H=ie>=2;let W=null,pe={},he=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),re=new gt().fromArray(he),me=new gt().fromArray(Q);function Se(P,Y,ne,oe){let ve=new Uint8Array(4),Me=e.createTexture();e.bindTexture(P,Me),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<ne;we++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(Y,0,e.RGBA,1,1,oe,0,e.RGBA,e.UNSIGNED_BYTE,ve);else e.texImage2D(Y+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ve);return Me}let Fe={};Fe[e.TEXTURE_2D]=Se(e.TEXTURE_2D,e.TEXTURE_2D,1),Fe[e.TEXTURE_CUBE_MAP]=Se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[e.TEXTURE_2D_ARRAY]=Se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Fe[e.TEXTURE_3D]=Se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(e.DEPTH_TEST),o.setFunc(ja),wt(!1),Xt(Za),Ee(e.CULL_FACE),Bt(ns);function Ee(P){if(h[P]!==!0)e.enable(P),h[P]=!0}function $e(P){if(h[P]!==!1)e.disable(P),h[P]=!1}function Ye(P,Y){if(P===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===Y&&u[e.READ_FRAMEBUFFER]===Y)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Y),u[e.DRAW_FRAMEBUFFER]=Y,u[e.READ_FRAMEBUFFER]=Y,!0}if(u[P]===Y)return!1;return e.bindFramebuffer(P,Y),u[P]=Y,!0}function qe(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return u[P]||null}function xt(P,Y){let ne=x,oe=!1;if(P){if(ne=p.get(Y),ne===void 0)ne=[],p.set(Y,ne);let ve=P.textures;if(ne.length!==ve.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let Me=0,we=ve.length;Me<we;Me++)ne[Me]=e.COLOR_ATTACHMENT0+Me;ne.length=ve.length,oe=!0}}else if(ne[0]!==e.BACK)ne[0]=e.BACK,oe=!0;if(oe)e.drawBuffers(ne)}function st(P){if(v!==P)return e.useProgram(P),v=P,!0;return!1}let Pt={[Gs]:e.FUNC_ADD,[_u]:e.FUNC_SUBTRACT,[yu]:e.FUNC_REVERSE_SUBTRACT};Pt[Mu]=e.MIN,Pt[Su]=e.MAX;let Et={[bu]:e.ZERO,[zn]:e.ONE,[Eu]:e.SRC_COLOR,[Tu]:e.SRC_ALPHA,[Lu]:e.SRC_ALPHA_SATURATE,[Pu]:e.DST_COLOR,[Ru]:e.DST_ALPHA,[wu]:e.ONE_MINUS_SRC_COLOR,[Au]:e.ONE_MINUS_SRC_ALPHA,[Iu]:e.ONE_MINUS_DST_COLOR,[Cu]:e.ONE_MINUS_DST_ALPHA,[Nu]:e.CONSTANT_COLOR,[Du]:e.ONE_MINUS_CONSTANT_COLOR,[Uu]:e.CONSTANT_ALPHA,[Fu]:e.ONE_MINUS_CONSTANT_ALPHA};function Bt(P,Y,ne,oe,ve,Me,we,ue,Ze,De){if(P===ns){if(g===!0)$e(e.BLEND),g=!1;return}if(g===!1)Ee(e.BLEND),g=!0;if(P!==Li){if(P!==m||De!==N){if(M!==Gs||w!==Gs)e.blendEquation(e.FUNC_ADD),M=Gs,w=Gs;if(De)switch(P){case mr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ja:e.blendFunc(e.ONE,e.ONE);break;case $a:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ka:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ge("WebGLState: Invalid blending: ",P);break}else switch(P){case mr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ja:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $a:Ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ka:Ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ge("WebGLState: Invalid blending: ",P);break}S=null,b=null,R=null,f=null,_.set(0,0,0),A=0,m=P,N=De}return}if(ve=ve||Y,Me=Me||ne,we=we||oe,Y!==M||ve!==w)e.blendEquationSeparate(Pt[Y],Pt[ve]),M=Y,w=ve;if(ne!==S||oe!==b||Me!==R||we!==f)e.blendFuncSeparate(Et[ne],Et[oe],Et[Me],Et[we]),S=ne,b=oe,R=Me,f=we;if(ue.equals(_)===!1||Ze!==A)e.blendColor(ue.r,ue.g,ue.b,Ze),_.copy(ue),A=Ze;m=P,N=!1}function un(P,Y){P.side===Rt?$e(e.CULL_FACE):Ee(e.CULL_FACE);let ne=P.side===xn;if(Y)ne=!ne;wt(ne),P.blending===mr&&P.transparent===!1?Bt(ns):Bt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let oe=P.stencilWrite;if(a.setTest(oe),oe)a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);jt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ee(e.SAMPLE_ALPHA_TO_COVERAGE):$e(e.SAMPLE_ALPHA_TO_COVERAGE)}function wt(P){if(L!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);L=P}}function Xt(P){if(P!==gu){if(Ee(e.CULL_FACE),P!==k)if(P===Za)e.cullFace(e.BACK);else if(P===xu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else $e(e.CULL_FACE);k=P}function $t(P){if(P!==B){if(H)e.lineWidth(P);B=P}}function jt(P,Y,ne){if(P){if(Ee(e.POLYGON_OFFSET_FILL),z!==Y||Z!==ne){if(z=Y,Z=ne,o.getReversed())Y=-Y,ne=-ne;e.polygonOffset(Y,ne)}}else $e(e.POLYGON_OFFSET_FILL)}function yn(P){if(P)Ee(e.SCISSOR_TEST);else $e(e.SCISSOR_TEST)}function O(P){if(P===void 0)P=e.TEXTURE0+ee-1;if(W!==P)e.activeTexture(P),W=P}function Ut(P,Y,ne){if(ne===void 0)if(W===null)ne=e.TEXTURE0+ee-1;else ne=W;let oe=pe[ne];if(oe===void 0)oe={type:void 0,texture:void 0},pe[ne]=oe;if(oe.type!==P||oe.texture!==Y){if(W!==ne)e.activeTexture(ne),W=ne;e.bindTexture(P,Y||Fe[P]),oe.type=P,oe.texture=Y}}function ot(){let P=pe[W];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function zt(){try{e.compressedTexImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function ge(){try{e.compressedTexImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function pt(){try{e.texSubImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function ze(){try{e.texSubImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function We(){try{e.compressedTexSubImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function ae(){try{e.compressedTexSubImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function T(){try{e.texStorage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function y(){try{e.texStorage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function F(){try{e.texImage2D(...arguments)}catch(P){Ge("WebGLState:",P)}}function te(){try{e.texImage3D(...arguments)}catch(P){Ge("WebGLState:",P)}}function j(P){if(d[P]!==void 0)return d[P];else return e.getParameter(P)}function se(P,Y){if(d[P]!==Y)e.pixelStorei(P,Y),d[P]=Y}function le(P){if(re.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),re.copy(P)}function q(P){if(me.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),me.copy(P)}function K(P,Y){let ne=c.get(Y);if(ne===void 0)ne=new WeakMap,c.set(Y,ne);let oe=ne.get(P);if(oe===void 0)oe=e.getUniformBlockIndex(Y,P.name),e.uniformBlockBinding(Y,oe,oe),ne.set(P,oe)}function ce(P,Y,ne){let ve=c.get(Y).get(P);if(l[ve]!==ne)e.bindBufferBase(e.UNIFORM_BUFFER,ve,ne),l[ve]=ne}function Ae(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,pe={},u={},l={},p=new WeakMap,x=[],v=null,g=!1,m=null,M=null,S=null,b=null,w=null,R=null,f=null,_=new lt(0,0,0),A=0,N=!1,L=null,k=null,B=null,z=null,Z=null,re.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ee,disable:$e,bindFramebuffer:Ye,getBoundFramebuffer:qe,drawBuffers:xt,useProgram:st,setBlending:Bt,setMaterial:un,setFlipSided:wt,setCullFace:Xt,setLineWidth:$t,setPolygonOffset:jt,setScissorTest:yn,activeTexture:O,bindTexture:Ut,unbindTexture:ot,compressedTexImage2D:zt,compressedTexImage3D:ge,texImage2D:F,texImage3D:te,pixelStorei:se,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ce,texStorage2D:T,texStorage3D:y,texSubImage2D:pt,texSubImage3D:ze,compressedTexSubImage2D:We,compressedTexSubImage3D:ae,scissor:le,viewport:q,reset:Ae}}function u_(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,d=new Set,u,p=new WeakMap,x=new Set,v=new FinalizationRegistry((T)=>x.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function m(T,y){return g?new OffscreenCanvas(T,y):fr("canvas")}function M(T,y,F){let te=1,j=ae(T);if(j.width>F||j.height>F)te=F/Math.max(j.width,j.height);if(te<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let se=Math.floor(te*j.width),le=Math.floor(te*j.height);if(u===void 0)u=m(se,le);let q=y?m(se,le):u;return q.width=se,q.height=le,q.getContext("2d").drawImage(T,0,0,se,le),He("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+se+"x"+le+")."),q}else{if("data"in T)He("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+").");return T}return T}function S(T){if(T.type===ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return T.generateMipmaps}function b(T){e.generateMipmap(T)}function w(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function R(T,y,F,te,j,se=!1){if(T!==null){if(e[T]!==void 0)return e[T];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let le;if(te){if(le=t.get("EXT_texture_norm16"),!le)He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let q=y;if(y===e.RED){if(F===e.FLOAT)q=e.R32F;if(F===e.HALF_FLOAT)q=e.R16F;if(F===e.UNSIGNED_BYTE)q=e.R8;if(F===e.UNSIGNED_SHORT&&le)q=le.R16_EXT;if(F===e.SHORT&&le)q=le.R16_SNORM_EXT}if(y===e.RED_INTEGER){if(F===e.UNSIGNED_BYTE)q=e.R8UI;if(F===e.UNSIGNED_SHORT)q=e.R16UI;if(F===e.UNSIGNED_INT)q=e.R32UI;if(F===e.BYTE)q=e.R8I;if(F===e.SHORT)q=e.R16I;if(F===e.INT)q=e.R32I}if(y===e.RG){if(F===e.FLOAT)q=e.RG32F;if(F===e.HALF_FLOAT)q=e.RG16F;if(F===e.UNSIGNED_BYTE)q=e.RG8;if(F===e.UNSIGNED_SHORT&&le)q=le.RG16_EXT;if(F===e.SHORT&&le)q=le.RG16_SNORM_EXT}if(y===e.RG_INTEGER){if(F===e.UNSIGNED_BYTE)q=e.RG8UI;if(F===e.UNSIGNED_SHORT)q=e.RG16UI;if(F===e.UNSIGNED_INT)q=e.RG32UI;if(F===e.BYTE)q=e.RG8I;if(F===e.SHORT)q=e.RG16I;if(F===e.INT)q=e.RG32I}if(y===e.RGB_INTEGER){if(F===e.UNSIGNED_BYTE)q=e.RGB8UI;if(F===e.UNSIGNED_SHORT)q=e.RGB16UI;if(F===e.UNSIGNED_INT)q=e.RGB32UI;if(F===e.BYTE)q=e.RGB8I;if(F===e.SHORT)q=e.RGB16I;if(F===e.INT)q=e.RGB32I}if(y===e.RGBA_INTEGER){if(F===e.UNSIGNED_BYTE)q=e.RGBA8UI;if(F===e.UNSIGNED_SHORT)q=e.RGBA16UI;if(F===e.UNSIGNED_INT)q=e.RGBA32UI;if(F===e.BYTE)q=e.RGBA8I;if(F===e.SHORT)q=e.RGBA16I;if(F===e.INT)q=e.RGBA32I}if(y===e.RGB){if(F===e.UNSIGNED_SHORT&&le)q=le.RGB16_EXT;if(F===e.SHORT&&le)q=le.RGB16_SNORM_EXT;if(F===e.UNSIGNED_INT_5_9_9_9_REV)q=e.RGB9_E5;if(F===e.UNSIGNED_INT_10F_11F_11F_REV)q=e.R11F_G11F_B10F}if(y===e.RGBA){let K=se?Xl:nt.getTransfer(j);if(F===e.FLOAT)q=e.RGBA32F;if(F===e.HALF_FLOAT)q=e.RGBA16F;if(F===e.UNSIGNED_BYTE)q=K===_t?e.SRGB8_ALPHA8:e.RGBA8;if(F===e.UNSIGNED_SHORT&&le)q=le.RGBA16_EXT;if(F===e.SHORT&&le)q=le.RGBA16_SNORM_EXT;if(F===e.UNSIGNED_SHORT_4_4_4_4)q=e.RGBA4;if(F===e.UNSIGNED_SHORT_5_5_5_1)q=e.RGB5_A1}if(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)t.get("EXT_color_buffer_float");return q}function f(T,y){let F;if(T){if(y===null||y===Qn||y===ss)F=e.DEPTH24_STENCIL8;else if(y===ei)F=e.DEPTH32F_STENCIL8;else if(y===vr)F=e.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===Qn||y===ss)F=e.DEPTH_COMPONENT24;else if(y===ei)F=e.DEPTH_COMPONENT32F;else if(y===vr)F=e.DEPTH_COMPONENT16;return F}function _(T,y){if(S(T)===!0||T.isFramebufferTexture&&T.minFilter!==bn&&T.minFilter!==vn)return Math.log2(Math.max(y.width,y.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return y.mipmaps.length;else return 1}function A(T){let y=new WeakRef(T);i.get(T).__ref=y,x.add(y),v.register(T,y,y)}function N(T){let y=i.get(T).__ref;if(y===void 0)return;x.delete(y),v.unregister(y)}function L(T){B(T.target)}function k(T){z(T.target)}function B(T){if(T.removeEventListener("dispose",L),N(T),ee(T),T.isVideoTexture)h.delete(T);if(T.isHTMLTexture)d.delete(T)}function z(T){T.removeEventListener("dispose",k),N(T),ie(T)}function Z(){for(let T of x){let y=T.deref();if(y===void 0)continue;if(y.isRenderTarget===!0)z(y);else B(y)}x.clear(),d.clear()}function ee(T){let y=i.get(T);if(y.__webglInit===void 0)return;let F=T.source,te=p.get(F);if(te){let j=te[y.__cacheKey];if(j.usedTimes--,j.usedTimes===0)H(T);if(Object.keys(te).length===0)p.delete(F)}i.remove(T)}function H(T){let y=i.get(T);e.deleteTexture(y.__webglTexture);let F=T.source,te=p.get(F);delete te[y.__cacheKey],o.memory.textures--}function ie(T){let y=i.get(T);if(y.__depthDisposeCallback)y.__depthDisposeCallback();let F=T.depthTexture;if(F&&F.renderTarget===T)B(F);if(T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let se=0;se<y.__webglFramebuffer[j].length;se++)e.deleteFramebuffer(y.__webglFramebuffer[j][se]);else e.deleteFramebuffer(y.__webglFramebuffer[j]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)e.deleteFramebuffer(y.__webglFramebuffer[j]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let j=0;j<y.__webglColorRenderbuffer.length;j++)if(y.__webglColorRenderbuffer[j])e.deleteRenderbuffer(y.__webglColorRenderbuffer[j])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let te=T.textures;for(let j=0,se=te.length;j<se;j++){let le=i.get(te[j]);if(le.__webglTexture)e.deleteTexture(le.__webglTexture),o.memory.textures--;i.remove(te[j])}i.remove(T)}let J=0;function W(){J=0}function pe(){return J}function he(T){J=T}function Q(){let T=J;if(T>=s.maxTextures)He("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures);return J+=1,T}function re(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.mipmapsAutoUpdate),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function me(T,y){let F=i.get(T);if(T.isVideoTexture)ze(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let te=T.image;if(te===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(F,T,y);return}}else if(T.isExternalTexture)F.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+y)}function Se(T,y){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Bt(F,T,y);return}else if(T.isExternalTexture)F.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+y)}function Fe(T,y){let F=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){Bt(F,T,y);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+y)}function Ee(T,y){let F=i.get(T);if(T.version>0&&F.__version!==T.version){un(F,T,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+y)}let $e={[Vs]:e.REPEAT,[yo]:e.CLAMP_TO_EDGE,[Yu]:e.MIRRORED_REPEAT},Ye={[bn]:e.NEAREST,[Mo]:e.NEAREST_MIPMAP_NEAREST,[ol]:e.NEAREST_MIPMAP_LINEAR,[vn]:e.LINEAR,[Zu]:e.LINEAR_MIPMAP_NEAREST,[Di]:e.LINEAR_MIPMAP_LINEAR},qe={[sd]:e.NEVER,[Zl]:e.ALWAYS,[rd]:e.LESS,[ql]:e.LEQUAL,[od]:e.EQUAL,[Yl]:e.GEQUAL,[ad]:e.GREATER,[ld]:e.NOTEQUAL};function xt(T,y){let{magFilter:F,minFilter:te}=y;if(y.type===ei&&y.format!==rs&&y.format!==vi&&t.has("OES_texture_float_linear")===!1){if(F!==bn||te!==bn&&te!==Mo)$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");F=bn,te=te!==bn&&te!==vn&&y.mipmaps.length>0?Mo:bn}if(e.texParameteri(T,e.TEXTURE_WRAP_S,$e[y.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,$e[y.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,$e[y.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,Ye[F]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,Ye[te]),y.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,qe[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===bn)return;if(y.minFilter!==ol&&y.minFilter!==Di)return;if(y.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function st(T,y){let F=!1;if(T.__webglInit===void 0)T.__webglInit=!0,y.addEventListener("dispose",L),A(y);let te=y.source,j=p.get(te);if(j===void 0)j={},p.set(te,j);let se=re(y);if(se!==T.__cacheKey){if(j[se]===void 0)j[se]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,F=!0;j[se].usedTimes++;let le=j[T.__cacheKey];if(le!==void 0){if(j[T.__cacheKey].usedTimes--,le.usedTimes===0)H(y)}T.__cacheKey=se,T.__webglTexture=j[se].texture}return F}function Pt(T,y,F){return Math.floor(Math.floor(T/F)/y)}function Et(T,y,F,te){let se=T.updateRanges;if(se.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,F,te,y.data);else{se.sort((Ae,P)=>Ae.start-P.start);let le=0;for(let Ae=1;Ae<se.length;Ae++){let P=se[le],Y=se[Ae],ne=P.start+P.count,oe=Pt(Y.start,y.width,4),ve=Pt(P.start,y.width,4);if(Y.start<=ne+1&&oe===ve&&Pt(Y.start+Y.count-1,y.width,4)===oe)P.count=Math.max(P.count,Y.start+Y.count-P.start);else++le,se[le]=Y}se.length=le+1;let q=n.getParameter(e.UNPACK_ROW_LENGTH),K=n.getParameter(e.UNPACK_SKIP_PIXELS),ce=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let Ae=0,P=se.length;Ae<P;Ae++){let Y=se[Ae],ne=Math.floor(Y.start/4),oe=Math.ceil(Y.count/4),ve=ne%y.width,Me=Math.floor(ne/y.width),we=oe,ue=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),n.pixelStorei(e.UNPACK_SKIP_ROWS,Me),n.texSubImage2D(e.TEXTURE_2D,0,ve,Me,we,1,F,te,y.data)}T.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,K),n.pixelStorei(e.UNPACK_SKIP_ROWS,ce)}}function Bt(T,y,F){let te=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)te=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)te=e.TEXTURE_3D;let j=st(T,y),se=y.source;n.bindTexture(te,T.__webglTexture,e.TEXTURE0+F);let le=i.get(se);if(se.version!==le.__version||j===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ue=nt.getPrimaries(nt.workingColorSpace),Ze=y.colorSpace===as?null:nt.getPrimaries(y.colorSpace),De=y.colorSpace===as||ue===Ze?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment);let K=M(y.image,!1,s.maxTextureSize);K=We(y,K);let ce=r.convert(y.format,y.colorSpace),Ae=r.convert(y.type),P=R(y.internalFormat,ce,Ae,y.normalized,y.colorSpace,y.isVideoTexture);xt(te,y);let Y,ne=y.mipmaps,oe=y.isVideoTexture!==!0,ve=le.__version===void 0||j===!0,Me=se.dataReady,we=_(y,K);if(y.isDepthTexture){if(P=f(y.format===vi,y.type),ve)if(oe)n.texStorage2D(e.TEXTURE_2D,1,P,K.width,K.height);else n.texImage2D(e.TEXTURE_2D,0,P,K.width,K.height,0,ce,Ae,null)}else if(y.isDataTexture)if(ne.length>0){if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,we,P,ne[0].width,ne[0].height);for(let ue=0,Ze=ne.length;ue<Ze;ue++)if(Y=ne[ue],oe){if(Me)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,Y.width,Y.height,ce,Ae,Y.data)}else n.texImage2D(e.TEXTURE_2D,ue,P,Y.width,Y.height,0,ce,Ae,Y.data);y.generateMipmaps=!1}else if(oe){if(ve)n.texStorage2D(e.TEXTURE_2D,we,P,K.width,K.height);if(Me)Et(y,K,ce,Ae)}else n.texImage2D(e.TEXTURE_2D,0,P,K.width,K.height,0,ce,Ae,K.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(oe&&ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,P,ne[0].width,ne[0].height,K.depth);for(let ue=0,Ze=ne.length;ue<Ze;ue++)if(Y=ne[ue],y.format!==xi)if(ce!==null)if(oe){if(Me)if(y.layerUpdates.size>0){let De=Ic(Y.width,Y.height,y.format,y.type);for(let _e of y.layerUpdates){let Qe=Y.data.subarray(_e*De/Y.data.BYTES_PER_ELEMENT,(_e+1)*De/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,_e,Y.width,Y.height,1,ce,Qe)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,K.depth,ce,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ue,P,Y.width,Y.height,K.depth,0,Y.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Me)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ue,0,0,0,Y.width,Y.height,K.depth,ce,Ae,Y.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ue,P,Y.width,Y.height,K.depth,0,ce,Ae,Y.data);if(y.layerUpdates.size>0)y.clearLayerUpdates()}else{if(oe&&ve)n.texStorage2D(e.TEXTURE_2D,we,P,ne[0].width,ne[0].height);for(let ue=0,Ze=ne.length;ue<Ze;ue++)if(Y=ne[ue],y.format!==xi)if(ce!==null)if(oe){if(Me)n.compressedTexSubImage2D(e.TEXTURE_2D,ue,0,0,Y.width,Y.height,ce,Y.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ue,P,Y.width,Y.height,0,Y.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(oe){if(Me)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,Y.width,Y.height,ce,Ae,Y.data)}else n.texImage2D(e.TEXTURE_2D,ue,P,Y.width,Y.height,0,ce,Ae,Y.data)}else if(y.isDataArrayTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,P,K.width,K.height,K.depth);if(Me)if(y.layerUpdates.size>0){let ue=Ic(K.width,K.height,y.format,y.type);for(let Ze of y.layerUpdates){let De=K.data.subarray(Ze*ue/K.data.BYTES_PER_ELEMENT,(Ze+1)*ue/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ze,K.width,K.height,1,ce,Ae,De)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ce,Ae,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ce,Ae,K.data);else if(y.isData3DTexture)if(oe){if(ve)n.texStorage3D(e.TEXTURE_3D,we,P,K.width,K.height,K.depth);if(Me)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ce,Ae,K.data)}else n.texImage3D(e.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ce,Ae,K.data);else if(y.isFramebufferTexture){if(ve)if(oe)n.texStorage2D(e.TEXTURE_2D,we,P,K.width,K.height);else{let ue=K.width,Ze=K.height;for(let De=0;De<we;De++)n.texImage2D(e.TEXTURE_2D,De,P,ue,Ze,0,ce,Ae,null),ue>>=1,Ze>>=1}}else if(y.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ue=e.canvas;if(ue.getAttribute("content")!=="drawable")ue.setAttribute("content","drawable");if(!K.hasAttribute("drawable"))K.setAttribute("drawable","");if(K.parentNode!==ue){ue.appendChild(K),d.add(y),ue.onpaint=(Qe)=>{let kt=Qe.changedElements;for(let Tn of d)if(kt.includes(Tn.image))Tn.needsUpdate=!0},ue.requestPaint();return}let Ze;try{Ze=ue.getElementImageDefaultSize(K)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;ue.requestPaint();return}let De=Math.ceil(Ze.width),_e=Math.ceil(Ze.height);if(De===0||_e===0)return;if(ve||T.__width!==De||T.__height!==_e)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,De,_e,0,e.RGBA,e.UNSIGNED_BYTE,null),T.__width=De,T.__height=_e;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,K,{width:De,height:_e}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(oe&&ve){let ue=ae(ne[0]);n.texStorage2D(e.TEXTURE_2D,we,P,ue.width,ue.height)}for(let ue=0,Ze=ne.length;ue<Ze;ue++)if(Y=ne[ue],oe){if(Me)n.texSubImage2D(e.TEXTURE_2D,ue,0,0,ce,Ae,Y)}else n.texImage2D(e.TEXTURE_2D,ue,P,ce,Ae,Y);y.generateMipmaps=!1}else if(oe){if(ve){let ue=ae(K);n.texStorage2D(e.TEXTURE_2D,we,P,ue.width,ue.height)}if(Me)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ce,Ae,K)}else n.texImage2D(e.TEXTURE_2D,0,P,ce,Ae,K);if(S(y)&&y.mipmapsAutoUpdate===!0)b(te);if(le.__version=se.version,y.onUpdate)y.onUpdate(y)}T.__version=y.version}function un(T,y,F){if(y.image.length!==6)return;let te=st(T,y),j=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+F);let se=i.get(j);if(j.version!==se.__version||te===!0){n.activeTexture(e.TEXTURE0+F);let le=nt.getPrimaries(nt.workingColorSpace),q=y.colorSpace===as?null:nt.getPrimaries(y.colorSpace),K=y.colorSpace===as||le===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ce=y.isCompressedTexture||y.image[0].isCompressedTexture,Ae=y.image[0]&&y.image[0].isDataTexture,P=[];for(let _e=0;_e<6;_e++){if(!ce&&!Ae)P[_e]=M(y.image[_e],!0,s.maxCubemapSize);else P[_e]=Ae?y.image[_e].image:y.image[_e];P[_e]=We(y,P[_e])}let Y=P[0],ne=r.convert(y.format,y.colorSpace),oe=r.convert(y.type),ve=R(y.internalFormat,ne,oe,y.normalized,y.colorSpace),Me=y.isVideoTexture!==!0,we=se.__version===void 0||te===!0,ue=j.dataReady,Ze=_(y,Y);xt(e.TEXTURE_CUBE_MAP,y);let De;if(y.isDepthTexture){if(ve=f(y.format===vi,y.type),we)if(Me)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ve,Y.width,Y.height);else for(let _e=0;_e<6;_e++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,Y.width,Y.height,0,ne,oe,null)}else if(ce){if(Me&&we)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ze,ve,Y.width,Y.height);for(let _e=0;_e<6;_e++){De=P[_e].mipmaps;for(let Qe=0;Qe<De.length;Qe++){let kt=De[Qe];if(y.format!==xi)if(ne!==null)if(Me){if(ue)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe,0,0,kt.width,kt.height,ne,kt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe,ve,kt.width,kt.height,0,kt.data);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe,0,0,kt.width,kt.height,ne,oe,kt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe,ve,kt.width,kt.height,0,ne,oe,kt.data)}}}else{if(De=y.mipmaps,Me&&we){if(De.length>0)Ze++;let _e=ae(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ze,ve,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ae){if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,P[_e].width,P[_e].height,ne,oe,P[_e].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,P[_e].width,P[_e].height,0,ne,oe,P[_e].data);for(let Qe=0;Qe<De.length;Qe++){let Tn=De[Qe].image[_e].image;if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe+1,0,0,Tn.width,Tn.height,ne,oe,Tn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe+1,ve,Tn.width,Tn.height,0,ne,oe,Tn.data)}}else{if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ne,oe,P[_e])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ve,ne,oe,P[_e]);for(let Qe=0;Qe<De.length;Qe++){let kt=De[Qe];if(Me){if(ue)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe+1,0,0,ne,oe,kt.image[_e])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Qe+1,ve,ne,oe,kt.image[_e])}}}if(S(y)&&y.mipmapsAutoUpdate===!0)b(e.TEXTURE_CUBE_MAP);if(se.__version=j.version,y.onUpdate)y.onUpdate(y)}T.__version=y.version}function wt(T,y,F,te,j,se){let le=r.convert(F.format,F.colorSpace),q=r.convert(F.type),K=R(F.internalFormat,le,q,F.normalized,F.colorSpace),ce=i.get(y),Ae=i.get(F);if(Ae.__renderTarget=y,!ce.__hasExternalTextures){let P=Math.max(1,y.width>>se),Y=Math.max(1,y.height>>se);if(j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY)n.texImage3D(j,se,K,P,Y,y.depth,0,le,q,null);else n.texImage2D(j,se,K,P,Y,0,le,q,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,T),pt(y))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,j,Ae.__webglTexture,0,ge(y));else if(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,te,j,Ae.__webglTexture,se);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Xt(T,y,F){if(e.bindRenderbuffer(e.RENDERBUFFER,T),y.depthBuffer){let te=y.depthTexture,j=te&&te.isDepthTexture?te.type:null,se=f(y.stencilBuffer,j),le=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(pt(y))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(y),se,y.width,y.height);else if(F)e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(y),se,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,se,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,le,e.RENDERBUFFER,T)}else{let te=y.textures;for(let j=0;j<te.length;j++){let se=te[j],le=r.convert(se.format,se.colorSpace),q=r.convert(se.type),K=R(se.internalFormat,le,q,se.normalized,se.colorSpace);if(pt(y))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(y),K,y.width,y.height);else if(F)e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(y),K,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,K,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function $t(T,y,F){let te=y.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(y.depthTexture);j.__renderTarget=y;let se=te?y.depthTexture.image[0]:y.depthTexture.image;if(!j.__webglTexture||se.width!==y.width||se.height!==y.height)se.width=y.width,se.height=y.height,y.depthTexture.needsUpdate=!0;if(te)Ee(y.depthTexture,0);else me(y.depthTexture,0);let le=j.__webglTexture,q=ge(y),K=te?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,ce=y.depthTexture.format===vi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(y.depthTexture.format===rs)if(pt(y))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,K,le,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,K,le,0);else if(y.depthTexture.format===vi)if(pt(y))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,K,le,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,ce,K,le,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(T){let y=i.get(T),F=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let te=T.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(te){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",j)};te.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=te}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(F)for(let te=0;te<6;te++)$t(y.__webglFramebuffer[te],T,te);else if(T.texture.mipmaps.length>0)$t(y.__webglFramebuffer[0],T,0);else $t(y.__webglFramebuffer,T,0);else if(F){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=e.createRenderbuffer(),Xt(y.__webglDepthbuffer[te],T,!1);else{let j=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=y.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,se)}}else{if(T.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Xt(y.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,se),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,se)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function yn(T,y,F){let te=i.get(T);if(y!==void 0)wt(te.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(F!==void 0)jt(T)}function O(T){let y=T.texture,F=i.get(T),te=i.get(y);T.addEventListener("dispose",k),A(T);let j=T.textures,se=T.isWebGLCubeRenderTarget===!0,le=j.length>1;if(!le){if(te.__webglTexture===void 0)te.__webglTexture=e.createTexture();te.__version=y.version,o.memory.textures++}if(se){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(y.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let K=0;K<y.mipmaps.length;K++)F.__webglFramebuffer[q][K]=e.createFramebuffer()}else F.__webglFramebuffer[q]=e.createFramebuffer()}else{if(y.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<y.mipmaps.length;q++)F.__webglFramebuffer[q]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(le)for(let q=0,K=j.length;q<K;q++){let ce=i.get(j[q]);if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture(),o.memory.textures++}if(T.samples>0&&pt(T)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<j.length;q++){let K=j[q];F.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[q]);let ce=r.convert(K.format,K.colorSpace),Ae=r.convert(K.type),P=R(K.internalFormat,ce,Ae,K.normalized,K.colorSpace,T.isXRRenderTarget===!0),Y=ge(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,P,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,F.__webglColorRenderbuffer[q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)F.__webglDepthRenderbuffer=e.createRenderbuffer(),Xt(F.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(se){n.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),xt(e.TEXTURE_CUBE_MAP,y);for(let q=0;q<6;q++)if(y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)wt(F.__webglFramebuffer[q][K],T,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else wt(F.__webglFramebuffer[q],T,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);if(S(y))b(e.TEXTURE_CUBE_MAP);else if(y.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}else if(le){for(let q=0,K=j.length;q<K;q++){let ce=j[q],Ae=i.get(ce),P=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)P=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,Ae.__webglTexture),xt(P,ce),wt(F.__webglFramebuffer,T,ce,e.COLOR_ATTACHMENT0+q,P,0),S(ce))b(P)}n.unbindTexture()}else{let q=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)q=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(q,te.__webglTexture),xt(q,y),y.mipmaps.length>0)for(let K=0;K<y.mipmaps.length;K++)wt(F.__webglFramebuffer[K],T,y,e.COLOR_ATTACHMENT0,q,K);else wt(F.__webglFramebuffer,T,y,e.COLOR_ATTACHMENT0,q,0);if(S(y))b(q);else if(y.mipmaps.length>0)e.texParameteri(q,e.TEXTURE_MAX_LEVEL,y.mipmaps.length-1);n.unbindTexture()}if(T.depthBuffer)jt(T)}function Ut(T){let y=T.textures;for(let F=0,te=y.length;F<te;F++){let j=y[F];if(S(j)&&j.mipmapsAutoUpdate===!0){let se=w(T),le=i.get(j).__webglTexture;n.bindTexture(se,le),b(se),n.unbindTexture()}}}let ot=[];function zt(T){if(T.samples>0){if(pt(T)===!1){let{textures:y,width:F,height:te}=T,j=e.COLOR_BUFFER_BIT,se=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=i.get(T),q=y.length>1;if(q)for(let ce=0;ce<y.length;ce++)n.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<y.length;ce++){if(T.resolveDepthBuffer){if(T.depthBuffer)j|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)j|=e.STENCIL_BUFFER_BIT}if(q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Ae=i.get(y[ce]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ae,0)}if(e.blitFramebuffer(0,0,F,te,0,0,F,te,j,e.NEAREST),l===!0){if(ot.length=0,ot.push(e.COLOR_ATTACHMENT0+ce),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)ot.push(se);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ot)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let ce=0;ce<y.length;ce++){n.bindFramebuffer(e.FRAMEBUFFER,le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let Ae=i.get(y[ce]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ce,e.TEXTURE_2D,Ae,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let y=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function ge(T){return Math.min(s.maxSamples,T.samples)}function pt(T){let y=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ze(T){let y=o.render.frame;if(h.get(T)!==y)h.set(T,y),T.update()}function We(T,y){let{colorSpace:F,format:te,type:j}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return y;if(F!==Wl&&F!==as)if(nt.getTransfer(F)===_t){if(te!==xi||j!==kn)He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ge("WebGLTextures: Unsupported texture color space:",F);return y}function ae(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=Q,this.resetTextureUnits=W,this.getTextureUnits=pe,this.setTextureUnits=he,this.setTexture2D=me,this.setTexture2DArray=Se,this.setTexture3D=Fe,this.setTextureCube=Ee,this.rebindTextures=yn,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=zt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=pt,this.dispose=Z}function d_(e,t){function n(i,s=as){let r,o=nt.getTransfer(s);if(i===kn)return e.UNSIGNED_BYTE;if(i===ll)return e.UNSIGNED_SHORT_4_4_4_4;if(i===cl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Ku)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===ju)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ju)return e.BYTE;if(i===$u)return e.SHORT;if(i===vr)return e.UNSIGNED_SHORT;if(i===al)return e.INT;if(i===Qn)return e.UNSIGNED_INT;if(i===ei)return e.FLOAT;if(i===ln)return e.HALF_FLOAT;if(i===Qu)return e.ALPHA;if(i===ed)return e.RGB;if(i===xi)return e.RGBA;if(i===rs)return e.DEPTH_COMPONENT;if(i===vi)return e.DEPTH_STENCIL;if(i===td)return e.RED;if(i===hl)return e.RED_INTEGER;if(i===os)return e.RG;if(i===ul)return e.RG_INTEGER;if(i===dl)return e.RGBA_INTEGER;if(i===So||i===bo||i===Eo||i===wo)if(o===_t)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===So)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===So)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fl||i===pl||i===ml||i===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xl||i===vl||i===_l||i===yl||i===Ml||i===To||i===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xl||i===vl)return o===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_l)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===yl)return r.COMPRESSED_R11_EAC;if(i===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(i===To)return r.COMPRESSED_RG11_EAC;if(i===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bl||i===El||i===wl||i===Tl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Nl||i===Dl||i===Ul||i===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===El)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Al)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Il)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ll)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ul)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fl)return o===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ol||i===Bl||i===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ol)return o===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kl||i===Hl||i===Ao||i===Gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ao)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ss)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class rf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oo(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Wn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class of extends _i{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",v=new rf,g={},m=t.getContextAttributes(),M=null,S=null,b=[],w=[],R=new xe,f=null,_=null,A=new fn;A.viewport=new gt;let N=new fn;N.viewport=new gt;let L=[A,N],k=new Rc,B=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let re=b[Q];if(re===void 0)re=new Mr,b[Q]=re;return re.getTargetRaySpace()},this.getControllerGrip=function(Q){let re=b[Q];if(re===void 0)re=new Mr,b[Q]=re;return re.getGripSpace()},this.getHand=function(Q){let re=b[Q];if(re===void 0)re=new Mr,b[Q]=re;return re.getHandSpace()};function Z(Q){let re=w.indexOf(Q.inputSource);if(re===-1)return;let me=b[re];if(me!==void 0)me.update(Q.inputSource,Q.frame,l||r),me.dispatchEvent({type:Q.type,data:Q.inputSource})}function ee(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",H);for(let Q=0;Q<b.length;Q++){let re=w[Q];if(re===null)continue;w[Q]=null,b[Q].disconnect(re)}B=null,z=null,v.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(M),u=null,d=null,h=null,i=null,S=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(f),e.setSize(R.width,R.height,!1),_!==null){let Q=_.camera;Q.fov=_.fov,Q.zoom=_.zoom,Q.updateProjectionMatrix(),_=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){if(s=Q,n.isPresenting===!0)He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){if(o=Q,n.isPresenting===!0)He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(Q){if(i=Q,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0)await t.makeXRCompatible();if(f=e.getPixelRatio(),e.getSize(R),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Yt(u.framebufferWidth,u.framebufferHeight,{format:xi,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me=null,Se=null,Fe=null;if(m.depth)Fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=m.stencil?vi:rs,Se=m.stencil?ss:Qn;let Ee={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Ee),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Yt(d.textureWidth,d.textureHeight,{format:xi,type:kn,depthTexture:new ni(d.textureWidth,d.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(Q){for(let re=0;re<Q.removed.length;re++){let me=Q.removed[re],Se=w.indexOf(me);if(Se>=0)w[Se]=null,b[Se].disconnect(me)}for(let re=0;re<Q.added.length;re++){let me=Q.added[re],Se=w.indexOf(me);if(Se===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=w.length){w.push(me),Se=Ee;break}else if(w[Ee]===null){w[Ee]=me,Se=Ee;break}if(Se===-1)break}let Fe=b[Se];if(Fe)Fe.connect(me)}}function ie(Q,re){if(re===null)Q.matrixWorld.copy(Q.matrix);else Q.matrixWorld.multiplyMatrices(re.matrixWorld,Q.matrix);Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(i===null)return;let{near:re,far:me}=Q;if(v.texture!==null){if(v.depthNear>0)re=v.depthNear;if(v.depthFar>0)me=v.depthFar}if(k.near=N.near=A.near=re,k.far=N.far=A.far=me,B!==k.near||z!==k.far)i.updateRenderState({depthNear:k.near,depthFar:k.far}),B=k.near,z=k.far;k.layers.mask=Q.layers.mask|6,A.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let Se=Q.parent,Fe=k.cameras;ie(k,Se);for(let Ee=0;Ee<Fe.length;Ee++)ie(Fe[Ee],Se);if(k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),_===null&&Q.isPerspectiveCamera)_={camera:Q,fov:Q.fov,zoom:Q.zoom};J(Q,k,Se)};function J(Q,re,me){if(me===null)Q.matrix.copy(re.matrixWorld);else Q.matrix.copy(me.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(re.matrixWorld);if(Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(re.projectionMatrix),Q.projectionMatrixInverse.copy(re.projectionMatrixInverse),Q.isPerspectiveCamera)Q.fov=Bs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1}this.getCamera=function(){return k},this.getFoveation=function(){if(d===null&&u===null)return;return a},this.setFoveation=function(Q){if(a=Q,d!==null)d.fixedFoveation=Q;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=Q},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(k)},this.getCameraTexture=function(Q){return g[Q]};let W=null;function pe(Q,re){if(c=re.getViewerPose(l||r),p=re,c!==null){let me=c.views;if(u!==null)e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S);let Se=!1;if(me.length!==k.cameras.length)k.cameras.length=0,Se=!0;for(let Ye=0;Ye<me.length;Ye++){let qe=me[Ye],xt=null;if(u!==null)xt=u.getViewport(qe);else{let Pt=h.getViewSubImage(d,qe);if(xt=Pt.viewport,Ye===0)e.setRenderTargetTextures(S,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(S)}let st=L[Ye];if(st===void 0)st=new fn,st.layers.enable(Ye),st.viewport=new gt,L[Ye]=st;if(st.matrix.fromArray(qe.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(qe.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(xt.x,xt.y,xt.width,xt.height),Ye===0)k.matrix.copy(st.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale);if(Se===!0)k.cameras.push(st)}let Fe=i.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ye=h.getDepthInformation(me[0]);if(Ye&&Ye.isValid&&Ye.texture)v.init(Ye,i.renderState)}if(Fe&&Fe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ye=0;Ye<me.length;Ye++){let qe=me[Ye].camera;if(qe){let xt=g[qe];if(!xt)xt=new Oo,g[qe]=xt;let st=h.getCameraImage(qe);xt.sourceTexture=st}}}}for(let me=0;me<b.length;me++){let Se=w[me],Fe=b[me];if(Se!==null&&Fe!==void 0)Fe.update(Se,re,l||r)}if(W)W(Q,re);if(re.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:re});p=null}let he=new Gd;he.setAnimationLoop(pe),this.setAnimationLoop=function(Q){W=Q},this.dispose=function(){}}}var m_=new Te,af=new Xe;af.set(-1,0,0,0,1,0,0,0,1);function g_(e,t){function n(g,m){if(g.matrixAutoUpdate===!0)g.updateMatrix();m.value.copy(g.matrix)}function i(g,m){if(m.color.getRGB(g.fogColor.value,pc(e)),m.isFog)g.fogNear.value=m.near,g.fogFar.value=m.far;else if(m.isFogExp2)g.fogDensity.value=m.density}function s(g,m,M,S,b){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(g,m);else if(m.isMeshLambertMaterial){if(r(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(g,m),d(g,m);else if(m.isMeshPhongMaterial){if(r(g,m),h(g,m),m.envMap)g.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(g,m),u(g,m),m.isMeshPhysicalMaterial)p(g,m,b)}else if(m.isMeshMatcapMaterial)r(g,m),x(g,m);else if(m.isMeshDepthMaterial)r(g,m);else if(m.isMeshDistanceMaterial)r(g,m),v(g,m);else if(m.isMeshNormalMaterial)r(g,m);else if(m.isLineBasicMaterial){if(o(g,m),m.isLineDashedMaterial)a(g,m)}else if(m.isPointsMaterial)l(g,m,M,S);else if(m.isSpriteMaterial)c(g,m);else if(m.isShadowMaterial)g.color.value.copy(m.color),g.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(g,m){if(g.opacity.value=m.opacity,m.color)g.diffuse.value.copy(m.color);if(m.emissive)g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.bumpMap){if(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===xn)g.bumpScale.value*=-1}if(m.normalMap){if(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===xn)g.normalScale.value.negate()}if(m.displacementMap)g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias;if(m.emissiveMap)g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform);if(m.specularMap)g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest;let M=t.get(m),{envMap:S,envMapRotation:b}=M;if(S){if(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(b)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1)g.envMapRotation.value.premultiply(af);g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio}if(m.lightMap)g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform);if(m.aoMap)g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform)}function o(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map)g.map.value=m.map,n(m.map,g.mapTransform)}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,S){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=S*.5,m.map)g.map.value=m.map,n(m.map,g.uvTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function c(g,m){if(g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map)g.map.value=m.map,n(m.map,g.mapTransform);if(m.alphaMap)g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform);if(m.alphaTest>0)g.alphaTest.value=m.alphaTest}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){if(m.gradientMap)g.gradientMap.value=m.gradientMap}function u(g,m){if(g.metalness.value=m.metalness,m.metalnessMap)g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform);if(g.roughness.value=m.roughness,m.roughnessMap)g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform);if(m.envMap)g.envMapIntensity.value=m.envMapIntensity}function p(g,m,M){if(g.ior.value=m.ior,m.diffuseRoughness>0){if(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform)}if(m.sheen>0){if(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform);if(m.sheenRoughnessMap)g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform);if(m.clearcoatRoughnessMap)g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===xn)g.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)g.dispersion.value=m.dispersion;if(m.retroreflectivity>0)g.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform);if(m.iridescenceThicknessMap)g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform)}if(m.transmission>0){if(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap)g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform);if(g.thickness.value=m.thickness,m.thicknessMap)g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform);g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform)}if(g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap)g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform);if(m.specularIntensityMap)g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform)}function x(g,m){if(m.matcap)g.matcap.value=m.matcap}function v(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function x_(e,t,n,i){let s={},r={};function o(M,S){let b=S.program;i.uniformBlockBinding(M,b,s[M.id])}function a(M,S){let b=s[M.id];if(b===void 0)x(M),b=l(M),s[M.id]=b,M.addEventListener("dispose",g);let w=S.program;i.updateUBOMapping(M,w);let R=t.render.frame;if(r[M.id]!==R)c(M),r[M.id]=R}function l(M){let S=e.createBuffer(),{__size:b,usage:w}=M;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,b,w),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],{uniforms:b,__cache:w}=M;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let R=0,f=b.length;R<f;R++){let _=b[R];if(Array.isArray(_))for(let A=0,N=_.length;A<N;A++)h(_[A],R,A,w);else h(_,R,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,S,b,w){if(u(M,S,b,w)===!0){let{__offset:R,value:f}=M;if(Array.isArray(f)){let _=0;for(let A=0;A<f.length;A++){let N=f[A],L=v(N,!0);d(N,M.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,R,M.__data)}}function d(M,S,b){if(typeof M==="number"||typeof M==="boolean")S[b]=M;else if(M.isMatrix3)S[b]=M.elements[0],S[b+1]=M.elements[1],S[b+2]=M.elements[2],S[b+3]=0,S[b+4]=M.elements[3],S[b+5]=M.elements[4],S[b+6]=M.elements[5],S[b+7]=0,S[b+8]=M.elements[6],S[b+9]=M.elements[7],S[b+10]=M.elements[8],S[b+11]=0;else if(ArrayBuffer.isView(M))S.set(M.subarray(0,S.length-b),b);else M.toArray(S,b)}function u(M,S,b,w){let R=M.value,f=S+"_"+b;if(Array.isArray(R)){if(w[f]===void 0)w[f]=[];let _=w[f],A=!1;for(let N=0;N<R.length;N++)if(p(R[N],_,N)===!0)A=!0;return A}return p(R,w,f)}function p(M,S,b){if(S[b]===void 0){if(typeof M==="number"||typeof M==="boolean")S[b]=M;else if(ArrayBuffer.isView(M))S[b]=M.slice();else S[b]=M.clone();return!0}else{let w=S[b];if(typeof M==="number"||typeof M==="boolean"){if(w!==M)return S[b]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function x(M){let S=M.uniforms,b=0,w=16;for(let f=0,_=S.length;f<_;f++){let A=Array.isArray(S[f])?S[f]:[S[f]];for(let N=0,L=A.length;N<L;N++){let k=A[N],B=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(S[f])||Array.isArray(k.value),Z=b;for(let H=0,ie=B.length;H<ie;H++){let J=B[H],W=v(J,z),pe=b%w,he=pe%W.boundary,Q=pe+he;if(b+=he,Q!==0&&w-Q<W.storage)b+=w-Q;if(H===0)Z=b;b+=W.storage}let ee=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new ee((b-Z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=Z}}let R=b%w;if(R>0)b+=w-R;return M.__size=b,M.__cache={},this}function v(M,S){let b={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")b.boundary=4,b.storage=4;else if(M.isVector2)b.boundary=8,b.storage=8;else if(M.isVector3||M.isColor)b.boundary=16,b.storage=12;else if(M.isVector4)b.boundary=16,b.storage=16;else if(M.isMatrix3)b.boundary=16,b.storage=48;else if(M.isMatrix4)b.boundary=16,b.storage=64;else if(M.isTexture)He("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))b.boundary=16,b.storage=M.byteLength;else He("WebGLRenderer: Unsupported uniform value type.",M);if(S===!0)b.boundary=16,b.storage=Math.ceil(b.storage/16)*16;return b}function g(M){let S=M.target;S.removeEventListener("dispose",g),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:m}}var v_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function __(){if(ri===null)ri=new Xs(v_,16,16,os,ln),ri.name="DFG_LUT",ri.minFilter=vn,ri.magFilter=vn,ri.wrapS=yo,ri.wrapT=yo,ri.generateMipmaps=!1,ri.needsUpdate=!0;return ri}class Fc{constructor(e={}){let{canvas:t=cd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=kn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=u,v=new Set([dl,ul,hl]),g=new Set([kn,Qn,vr,ss,ll,cl]),m=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,R=[],f=[],_=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,L=null,k=null,B=null,z=null;this._outputColorSpace=id;let Z=0,ee=0,H=null,ie=-1,J=null,W=new gt,pe=new gt,he=null,Q=new lt(0),re=0,{width:me,height:Se}=t,Fe=1,Ee=null,$e=null,Ye=new gt(0,0,me,Se),qe=new gt(0,0,me,Se),xt=!1,st=new zs,Pt=new Do,Et=!1,Bt=!1,un=new Te,wt=new D,Xt=new gt,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function yn(){return H===null?Fe:1}let O=n;function Ut(E,U){return t.getContext(E,U)}let ot,zt,ge,pt,ze,We,ae,T,y,F,te,j,se,le,q,K,ce,Ae,P,Y,ne,oe,ve;try{let E={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${mu}`);if(t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",De,!1),O===null){if(O=Ut("webgl2",E),O===null)if(Ut("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(E){throw t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Ge("WebGLRenderer: "+E.message),E}function Me(){if(ot=new Px(O),ot.init(),ne=new d_(O,ot),zt=new _x(O,ot,e,ne),ge=new h_(O,ot),zt.reversedDepthBuffer&&d)ge.buffers.depth.setReversed(!0);k=O.createFramebuffer(),B=O.createFramebuffer(),z=O.createFramebuffer(),pt=new Nx(O),ze=new $v,We=new u_(O,ot,ge,ze,zt,ne,pt),ae=new Cx(A),T=new L0(O),oe=new xx(O,T),y=new Ix(O,T,pt,oe),F=new Ux(O,y,T,oe,pt),Ae=new Dx(O,zt,We),q=new yx(ze),te=new Jv(A,ae,ot,zt,oe,q),j=new g_(A,ze),se=new jv,le=new s_(ot),ce=new gx(A,ae,ge,F,p,a),K=new c_(A,F,zt),ve=new x_(O,pt,zt,ge),P=new vx(O,ot,pt),Y=new Lx(O,ot,pt),pt.programs=te.programs,A.capabilities=zt,A.extensions=ot,A.properties=ze,A.renderLists=se,A.shadowMap=K,A.state=ge,A.info=pt}if(x!==kn)_=new Ox(x,t.width,t.height,o,i,s);let we=new of(A,O);this.xr=we,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=ot.get("WEBGL_lose_context");if(E)E.loseContext()},this.forceContextRestore=function(){let E=ot.get("WEBGL_lose_context");if(E)E.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(E){if(E===void 0||E===Fe)return;Fe=E,this.setSize(me,Se,!1)},this.getSize=function(E){return E.set(me,Se)},this.setSize=function(E,U,X=!0){if(we.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}if(me=E,Se=U,t.width=Math.floor(E*Fe),t.height=Math.floor(U*Fe),X===!0)t.style.width=E+"px",t.style.height=U+"px";if(_!==null)_.setSize(t.width,t.height);this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(me*Fe,Se*Fe).floor()},this.setDrawingBufferSize=function(E,U,X){if(me=E,Se=U,Fe=X,t.width=Math.floor(E*X),t.height=Math.floor(U*X),_!==null)_.setSize(t.width,t.height);this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===kn){Ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}_.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(W)},this.getViewport=function(E){return E.copy(Ye)},this.setViewport=function(E,U,X,G){if(E.isVector4)Ye.set(E.x,E.y,E.z,E.w);else Ye.set(E,U,X,G);ge.viewport(W.copy(Ye).multiplyScalar(yn()).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,U,X,G){if(E.isVector4)qe.set(E.x,E.y,E.z,E.w);else qe.set(E,U,X,G);ge.scissor(pe.copy(qe).multiplyScalar(yn()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(E){ge.setScissorTest(xt=E)},this.setOpaqueSort=function(E){Ee=E},this.setTransparentSort=function(E){$e=E},this.getClearColor=function(E){return E.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor(...arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,X=!0){let G=0;if(E){let V=!1;if(H!==null){let de=H.texture.format;V=v.has(de)}if(V){let de=H.texture.type,Pe=g.has(de),fe=ce.getClearColor(),be=ce.getClearAlpha(),{r:Oe,g:Ve,b:tt}=fe;if(Pe)m[0]=Oe,m[1]=Ve,m[2]=tt,m[3]=be,O.clearBufferuiv(O.COLOR,0,m);else M[0]=Oe,M[1]=Ve,M[2]=tt,M[3]=be,O.clearBufferiv(O.COLOR,0,M)}else G|=O.COLOR_BUFFER_BIT}if(U)G|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)G|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)O.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",De,!1),_!==null)_.dispose();ce.dispose(),se.dispose(),le.dispose(),We.dispose(),ze.dispose(),ae.dispose(),F.dispose(),y.dispose(),oe.dispose(),ve.dispose(),te.dispose(),we.dispose(),we.removeEventListener("sessionstart",Ah),we.removeEventListener("sessionend",Rh),Zi.stop()};function ue(E){E.preventDefault(),Ql("WebGLRenderer: Context Lost."),N=!0}function Ze(){Ql("WebGLRenderer: Context Restored."),N=!1;let E=pt.autoReset,U=K.enabled,X=K.autoUpdate,G=K.needsUpdate,V=K.type;Me(),pt.autoReset=E,K.enabled=U,K.autoUpdate=X,K.needsUpdate=G,K.type=V}function De(E){Ge("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function _e(E){let U=E.target;U.removeEventListener("dispose",_e),Qe(U)}function Qe(E){kt(E),ze.remove(E)}function kt(E){let U=ze.get(E).programs;if(U!==void 0){if(U.forEach(function(X){te.releaseProgram(X)}),E.isShaderMaterial||E.isNodeMaterial)te.releaseShaderCache(E)}}this.renderBufferDirect=function(E,U,X,G,V,de){if(U===null)U=$t;let Pe=V.isMesh&&V.matrixWorld.determinantAffine()<0,fe=bp(E,U,X,G,V);ge.setMaterial(G,Pe);let be=X.index,Oe=1;if(G.wireframe===!0){if(be=y.getWireframeAttribute(X),be===void 0)return;Oe=2}let Ve=X.drawRange,tt=X.attributes.position,Le=Ve.start*Oe,et=(Ve.start+Ve.count)*Oe;if(de!==null)Le=Math.max(Le,de.start*Oe),et=Math.min(et,(de.start+de.count)*Oe);if(be!==null)Le=Math.max(Le,0),et=Math.min(et,be.count);else if(tt!==void 0&&tt!==null)Le=Math.max(Le,0),et=Math.min(et,tt.count);let Lt=et-Le;if(Lt<0||Lt===1/0)return;oe.setup(V,G,fe,X,be);let bt,vt=P;if(be!==null)bt=T.get(be),vt=Y,vt.setIndex(bt);if(V.isMesh)if(G.wireframe===!0)ge.setLineWidth(G.wireframeLinewidth*yn()),vt.setMode(O.LINES);else vt.setMode(O.TRIANGLES);else if(V.isLine){let nn=G.linewidth;if(nn===void 0)nn=1;if(ge.setLineWidth(nn*yn()),V.isLineSegments)vt.setMode(O.LINES);else if(V.isLineLoop)vt.setMode(O.LINE_LOOP);else vt.setMode(O.LINE_STRIP)}else if(V.isPoints)vt.setMode(O.POINTS);else if(V.isSprite)vt.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(!ot.get("WEBGL_multi_draw")){let{_multiDrawStarts:nn,_multiDrawCounts:Ie,_multiDrawCount:dn}=V,ht=be?T.get(be).bytesPerElement:1,Ji=ze.get(G).currentProgram.getUniforms();for(let sn=0;sn<dn;sn++)Ji.setValue(O,"_gl_DrawID",sn),vt.render(nn[sn]/ht,Ie[sn])}else vt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)vt.renderInstances(Le,Lt,V.count);else if(X.isInstancedBufferGeometry){let nn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ie=Math.min(X.instanceCount,nn);vt.renderInstances(Le,Lt,Ie)}else vt.render(Le,Lt)};function Tn(E,U,X,G){if(L!==null&&E.isNodeMaterial)L.setObject(G,E);if(Et===!0)q.setState(E,X,!1);if(E.transparent===!0&&E.side===Rt&&E.forceSinglePass===!1)E.side=xn,E.needsUpdate=!0,nr(E,U,G),E.side=Hs,E.needsUpdate=!0,nr(E,U,G),E.side=Rt;else nr(E,U,G)}this.compile=function(E,U,X=null){if(X===null)X=E;if(L!==null)L.renderStart(E,U,X);if(w=le.get(X),w.init(U),f.push(w),X.traverseVisible(function(V){if(V.isLight&&V.layers.test(U.layers)){if(w.pushLight(V),V.castShadow)w.pushShadow(V)}}),E!==X)E.traverseVisible(function(V){if(V.isLight&&V.layers.test(U.layers)){if(w.pushLight(V),V.castShadow)w.pushShadow(V)}});if(w.setupLights(),L!==null)L.updateLights(w.state.lightsArray);if(Bt=this.localClippingEnabled,Et=q.init(this.clippingPlanes,Bt),Et===!0)q.setGlobalState(this.clippingPlanes,U);if(L!==null)K.render(w.state.shadowsArray,X,U);let G=new Set;if(E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let de=V.material;if(de)if(Array.isArray(de))for(let Pe=0;Pe<de.length;Pe++){let fe=de[Pe];Tn(fe,X,U,V),G.add(fe)}else Tn(de,X,U,V),G.add(de)}),w=f.pop(),L!==null)L.renderEnd();return G},this.compileAsync=function(E,U,X=null){let G=this.compile(E,U,X);return new Promise((V)=>{function de(){if(G.forEach(function(Pe){let be=ze.get(Pe).currentProgram;if(be===void 0||be.isReady())G.delete(Pe)}),G.size===0){V(E);return}setTimeout(de,10)}if(ot.get("KHR_parallel_shader_compile")!==null)de();else setTimeout(de,10)})};let Ma=null;function Mp(E){if(Ma)Ma(E)}function Ah(){Zi.stop()}function Rh(){Zi.start()}let Zi=new Gd;if(Zi.setAnimationLoop(Mp),typeof self<"u")Zi.setContext(self);this.setAnimationLoop=function(E){Ma=E,we.setAnimationLoop(E),E===null?Zi.stop():Zi.start()},we.addEventListener("sessionstart",Ah),we.addEventListener("sessionend",Rh),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(L!==null)L.renderStart(E,U);let X=we.enabled===!0&&we.isPresenting===!0,G=_!==null&&(H===null||X)&&_.begin(A,H);if(E.matrixWorldAutoUpdate===!0)E.updateMatrixWorld();if(U.parent===null&&U.matrixWorldAutoUpdate===!0)U.updateMatrixWorld();if(we.enabled===!0&&we.isPresenting===!0&&(_===null||_.isCompositing()===!1)){if(we.cameraAutoUpdate===!0)we.updateCamera(U);U=we.getCamera()}if(E.isScene===!0)E.onBeforeRender(A,E,U,H);if(w=le.get(E,f.length),w.init(U),w.state.textureUnits=We.getTextureUnits(),f.push(w),un.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera)Pt.setFromArrayCamera(U);else st.setFromProjectionMatrix(un,jl,U.reversedDepth);if(Bt=this.localClippingEnabled,Et=q.init(this.clippingPlanes,Bt),b=se.get(E,R.length),b.init(),R.push(b),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Pe=A.xr.getDepthSensingMesh();if(Pe!==null)Sa(Pe,U,-1/0,A.sortObjects)}if(Sa(E,U,0,A.sortObjects),b.finish(),L!==null)L.updateLights(w.state.lightsArray);if(A.sortObjects===!0)b.sort(Ee,$e);if(jt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,jt)ce.addToRenderList(b,E);if(this.info.autoReset===!0)this.info.reset();if(Et===!0)q.beginShadows();let V=w.state.shadowsArray;if(K.render(V,E,U),Et===!0)q.endShadows();if((G&&_.hasRenderPass())===!1){let Pe=b.opaque,fe=b.transmissive;if(w.setupLights(),U.isArrayCamera){let be=U.cameras;if(fe.length>0)for(let Oe=0,Ve=be.length;Oe<Ve;Oe++){let tt=be[Oe];Ph(Pe,fe,E,tt)}if(jt)ce.render(E);for(let Oe=0,Ve=be.length;Oe<Ve;Oe++){let tt=be[Oe];Ch(b,E,tt,tt.viewport)}}else{if(fe.length>0)Ph(Pe,fe,E,U);if(jt)ce.render(E);Ch(b,E,U)}}if(H!==null&&ee===0)We.updateMultisampleRenderTarget(H),We.updateRenderTargetMipmap(H);if(G)_.end(A);if(E.isScene===!0)E.onAfterRender(A,E,U);if(oe.resetDefaultState(),ie=-1,J=null,f.pop(),f.length>0){if(w=f[f.length-1],We.setTextureUnits(w.state.textureUnits),Et===!0)q.setGlobalState(A.clippingPlanes,w.state.camera)}else w=null;if(R.pop(),R.length>0)b=R[R.length-1];else b=null;if(L!==null)L.renderEnd()};function Sa(E,U,X,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD){if(E.autoUpdate===!0)E.update(U)}else if(E.isLight){if(w.pushLight(E),E.castShadow)w.pushShadow(E)}else if(E.isSprite){let Pe=U.isArrayCamera?Pt:st;if(!E.frustumCulled||E.intersectsFrustum(Pe)){if(G)Xt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(un);let fe=F.update(E),be=E.material;if(be.visible)b.push(E,fe,be,X,Xt.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Pe=U.isArrayCamera?Pt:st;if(!E.frustumCulled||E.intersectsFrustum(Pe)){let fe=F.update(E),be=E.material;if(G){if(E.boundingSphere!==void 0){if(E.boundingSphere===null)E.computeBoundingSphere();Xt.copy(E.boundingSphere.center)}else{if(fe.boundingSphere===null)fe.computeBoundingSphere();Xt.copy(fe.boundingSphere.center)}Xt.applyMatrix4(E.matrixWorld).applyMatrix4(un)}if(Array.isArray(be)){let Oe=fe.groups;for(let Ve=0,tt=Oe.length;Ve<tt;Ve++){let Le=Oe[Ve],et=be[Le.materialIndex];if(et&&et.visible)b.push(E,fe,et,X,Xt.z,Le,U)}}else if(be.visible)b.push(E,fe,be,X,Xt.z,null,U)}}}let de=E.children;for(let Pe=0,fe=de.length;Pe<fe;Pe++)Sa(de[Pe],U,X,G)}function Ch(E,U,X,G){let{opaque:V,transmissive:de,transparent:Pe}=E;if(w.setupLightsView(X),Et===!0)q.setGlobalState(A.clippingPlanes,X);if(G)ge.viewport(W.copy(G));if(V.length>0)Vr(V,U,X);if(de.length>0)Vr(de,U,X);if(Pe.length>0)Vr(Pe,U,X);ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ph(E,U,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Le=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Yt(1,1,{generateMipmaps:!0,type:Le?ln:kn,minFilter:Di,samples:Math.max(4,zt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let de=w.state.transmissionRenderTarget[G.id],Pe=G.viewport||W;de.setSize(Pe.z*A.transmissionResolutionScale,Pe.w*A.transmissionResolutionScale);let fe=A.getRenderTarget(),be=A.getActiveCubeFace(),Oe=A.getActiveMipmapLevel();if(A.setRenderTarget(de),A.getClearColor(Q),re=A.getClearAlpha(),re<1)A.setClearColor(16777215,.5);if(A.clear(),jt)ce.render(X);let Ve=A.toneMapping;A.toneMapping=jn;let tt=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(w.setupLightsView(G),Et===!0)q.setGlobalState(A.clippingPlanes,G);if(Vr(E,X,G),We.updateMultisampleRenderTarget(de),We.updateRenderTargetMipmap(de),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let et=0,Lt=U.length;et<Lt;et++){let bt=U[et],{object:vt,geometry:nn,material:Ie,group:dn}=bt;if(Ie.side===Rt&&vt.layers.test(G.layers)){let ht=Ie.side;Ie.side=xn,Ie.needsUpdate=!0,Ih(vt,X,G,nn,Ie,dn),Ie.side=ht,Ie.needsUpdate=!0,Le=!0}}if(Le===!0)We.updateMultisampleRenderTarget(de),We.updateRenderTargetMipmap(de)}if(A.setRenderTarget(fe,be,Oe),A.setClearColor(Q,re),tt!==void 0)G.viewport=tt;A.toneMapping=Ve}function Vr(E,U,X){let G=U.isScene===!0?U.overrideMaterial:null;for(let V=0,de=E.length;V<de;V++){let Pe=E[V],{object:fe,geometry:be,group:Oe}=Pe,Ve=Pe.material;if(Ve.allowOverride===!0&&G!==null)Ve=G;if(fe.layers.test(X.layers))Ih(fe,U,X,be,Ve,Oe)}}function Ih(E,U,X,G,V,de){if(L!==null&&V.isNodeMaterial)L.setObject(E,V);if(E.onBeforeRender(A,U,X,G,V,de),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(A,U,X,G,E,de),V.transparent===!0&&V.side===Rt&&V.forceSinglePass===!1)V.side=xn,V.needsUpdate=!0,A.renderBufferDirect(X,U,G,V,E,de),V.side=Hs,V.needsUpdate=!0,A.renderBufferDirect(X,U,G,V,E,de),V.side=Rt;else A.renderBufferDirect(X,U,G,V,E,de);E.onAfterRender(A,U,X,G,V,de)}function Lh(E){let U=0;for(let X of E)if(X.texture!==null)U++;return U}function nr(E,U,X){if(U.isScene!==!0)U=$t;let G=ze.get(E),V=w.state.lights,de=w.state.shadowsArray,Pe=V.state.version,fe=te.getParameters(E,V.state,de,U,X,w.state.lightProbeGridArray),be=te.getProgramCacheKey(fe),Oe=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Ve=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;if(G.envMap=ae.get(E.envMap||G.environment,Ve),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Oe===void 0)E.addEventListener("dispose",_e),Oe=new Map,G.programs=Oe,G.programVariants=new Map;let tt=Oe.get(be);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===Pe)return Dh(E,fe),tt}else{if(fe.uniforms=te.getUniforms(E),L!==null&&E.isNodeMaterial)L.build(E,X,fe);E.onBeforeCompile(fe,A),tt=te.acquireProgram(fe,be),Oe.set(be,tt),G.uniforms=fe.uniforms}let Le=G.uniforms;if(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)Le.clippingPlanes=q.uniform;if(Dh(E,fe),G.needsLights=wp(E),G.lightsStateVersion=Pe,G.needsLights)Le.ambientLightColor.value=V.state.ambient,Le.sunLights.value=V.state.sun,Le.sunLightShadows.value=V.state.sunShadow,Le.directionalLights.value=V.state.directional,Le.directionalLightShadows.value=V.state.directionalShadow,Le.spotLights.value=V.state.spot,Le.spotLightShadows.value=V.state.spotShadow,Le.rectAreaLights.value=V.state.rectArea,Le.ltc_1.value=V.state.rectAreaLTC1,Le.ltc_2.value=V.state.rectAreaLTC2,Le.pointLights.value=V.state.point,Le.pointLightShadows.value=V.state.pointShadow,Le.hemisphereLights.value=V.state.hemi,Le.sunShadowMatrix.value=V.state.sunShadowMatrix,Le.sunShadowCascade.value=V.state.sunShadowCascade,Le.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Le.spotLightMatrix.value=V.state.spotLightMatrix,Le.spotLightMap.value=V.state.spotLightMap,Le.pointShadowMatrix.value=V.state.pointShadowMatrix;return G.numLightProbeGrids=Lh(w.state.lightProbeGridArray),G.currentProgram=tt,G.uniformsList=null,tt}function Sp(E,U,X,G,V){let de=ze.get(E),Pe=de.currentProgram.id+","+G+","+V,fe=de.programVariants.get(Pe);if(fe===void 0)fe=nr(E,U,X),de.programVariants.set(Pe,fe);else de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=G,de.toneMapping=V;return fe}function Nh(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=Pr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Dh(E,U){let X=ze.get(E);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function bp(E,U,X,G,V){if(U.isScene!==!0)U=$t;We.resetTextureUnits();let de=U.fog,Pe=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,fe=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:nt.workingColorSpace,be=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Oe=ae.get(G.envMap||Pe,be),Ve=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,Lt=!!X.morphAttributes.color,bt=jn;if(G.toneMapped){if(H===null||H.isXRRenderTarget===!0)bt=A.toneMapping}let vt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,nn=vt!==void 0?vt.length:0,Ie=ze.get(G),dn=w.state.lights;if(Et===!0){if(Bt===!0||E!==J){let Tt=E===J&&G.id===ie;q.setState(G,E,Tt)}}let ht=!1,Ji=!1;if(G.version===Ie.__version){if(Ie.needsLights&&Ie.lightsStateVersion!==dn.state.version)ht=!0;else if(V.isBatchedMesh&&Ie.batching===!1)ht=!0;else if(!V.isBatchedMesh&&Ie.batching===!0)ht=!0;else if(V.isBatchedMesh&&Ie.batchingColor===!0&&V._colorsTexture===null)ht=!0;else if(V.isBatchedMesh&&Ie.batchingColor===!1&&V._colorsTexture!==null)ht=!0;else if(V.isInstancedMesh&&Ie.instancing===!1)ht=!0;else if(!V.isInstancedMesh&&Ie.instancing===!0)ht=!0;else if(V.isSkinnedMesh&&Ie.skinning===!1)ht=!0;else if(!V.isSkinnedMesh&&Ie.skinning===!0)ht=!0;else if(V.isInstancedMesh&&Ie.instancingColor===!0&&V.instanceColor===null)ht=!0;else if(V.isInstancedMesh&&Ie.instancingColor===!1&&V.instanceColor!==null)ht=!0;else if(V.isInstancedMesh&&Ie.instancingMorph===!0&&V.morphTexture===null)ht=!0;else if(V.isInstancedMesh&&Ie.instancingMorph===!1&&V.morphTexture!==null)ht=!0;else if(Ie.envMap!==Oe)ht=!0;else if(G.fog===!0&&Ie.fog!==de)ht=!0;else if(Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==q.numPlanes||Ie.numIntersection!==q.numIntersection))ht=!0;else if(Ie.vertexAlphas!==Ve)ht=!0;else if(Ie.vertexTangents!==tt)ht=!0;else if(Ie.morphTargets!==Le)ht=!0;else if(Ie.morphNormals!==et)ht=!0;else if(Ie.morphColors!==Lt)ht=!0;else if(Ie.morphTargetsCount!==nn)ht=!0;else if(Ie.numLightProbeGrids!==Lh(w.state.lightProbeGridArray))ht=!0;else if(Ie.outputColorSpace!==fe||Ie.toneMapping!==bt)Ji=!0}else ht=!0,Ie.__version=G.version;let sn=Ie.currentProgram;if(ht===!0||Ji===!0){if(sn=Ji===!0?Sp(G,U,V,fe,bt):nr(G,U,V),L&&G.isNodeMaterial)L.onUpdateProgram(G,sn,Ie)}let Wr=!1,Ai=!1,$i=!1,at=sn.getUniforms(),Kt=Ie.uniforms;if(ge.useProgram(sn.program))Wr=!0,Ai=!0,$i=!0;if(G.id!==ie)ie=G.id,Ai=!0;if(Wr||J!==E){if(ge.buffers.depth.getReversed()&&E.reversedDepth!==!0)E._reversedDepth=!0,E.updateProjectionMatrix();at.setValue(O,"projectionMatrix",E.projectionMatrix),at.setValue(O,"viewMatrix",E.matrixWorldInverse);let qt=at.map.cameraPosition;if(qt!==void 0)qt.setValue(O,wt.setFromMatrixPosition(E.matrixWorld));if(zt.logarithmicDepthBuffer)at.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)at.setValue(O,"isOrthographic",E.isOrthographicCamera===!0);if(J!==E)J=E,Ai=!0,$i=!0}if(Ie.needsLights){if(dn.state.sunShadowMap.length>0)at.setValue(O,"sunShadowMap",dn.state.sunShadowMap,We);if(dn.state.directionalShadowMap.length>0)at.setValue(O,"directionalShadowMap",dn.state.directionalShadowMap,We);if(dn.state.spotShadowMap.length>0)at.setValue(O,"spotShadowMap",dn.state.spotShadowMap,We);if(dn.state.pointShadowMap.length>0)at.setValue(O,"pointShadowMap",dn.state.pointShadowMap,We)}if(V.isSkinnedMesh){at.setOptional(O,V,"bindMatrix"),at.setOptional(O,V,"bindMatrixInverse");let Tt=V.skeleton;if(Tt){if(Tt.boneTexture===null)Tt.computeBoneTexture();at.setValue(O,"boneTexture",Tt.boneTexture,We)}}if(V.isBatchedMesh){if(at.setOptional(O,V,"batchingTexture"),at.setValue(O,"batchingTexture",V._matricesTexture,We),at.setOptional(O,V,"batchingIdTexture"),at.setValue(O,"batchingIdTexture",V._indirectTexture,We),at.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null)at.setValue(O,"batchingColorTexture",V._colorsTexture,We)}let Nn=X.morphAttributes;if(Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)Ae.update(V,X,sn);if(Ai||Ie.receiveShadow!==V.receiveShadow)Ie.receiveShadow=V.receiveShadow,at.setValue(O,"receiveShadow",V.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null)Kt.envMapIntensity.value=U.environmentIntensity;if(Kt.dfgLUT!==void 0)Kt.dfgLUT.value=__();if(Ai){if(at.setValue(O,"toneMappingExposure",A.toneMappingExposure),Ie.needsLights)Ep(Kt,$i);if(de&&G.fog===!0)j.refreshFogUniforms(Kt,de);if(j.refreshMaterialUniforms(Kt,G,Fe,Se,w.state.transmissionRenderTarget[E.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Tt=S,qt=0;for(let qn of w.state.lightProbeGridArray){if(qn.texture===null)continue;Tt.textures[qt]=qn.texture,Tt.min[qt]=qn.boundingBox.min,Tt.max[qt]=qn.boundingBox.max,Tt.resolution[qt]=qn.resolution,Tt.intensity[qt]=qn.intensity,qt++}for(let qn in Tt)Tt[qn].length=qt;Kt.probesSH.value=Tt.textures,Kt.probesMin.value=Tt.min,Kt.probesMax.value=Tt.max,Kt.probesResolution.value=Tt.resolution,Kt.probesIntensity.value=Tt.intensity}Pr.upload(O,Nh(Ie),Kt,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Pr.upload(O,Nh(Ie),Kt,We),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)at.setValue(O,"center",V.center);if(at.setValue(O,"modelViewMatrix",V.modelViewMatrix),at.setValue(O,"normalMatrix",V.normalMatrix),at.setValue(O,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let Tt=G.uniformsGroups;for(let qt=0,qn=Tt.length;qt<qn;qt++){let Fh=Tt[qt];ve.update(Fh,sn),ve.bind(Fh,sn)}}return sn}function Ep(E,U){E.ambientLightColor.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function wp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(E,U,X){let G=ze.get(E);if(G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;ze.get(E.texture).__webglTexture=U,ze.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let X=ze.get(E);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,X=0){H=E,Z=U,ee=X;let G=null,V=!1,de=!1;if(E){let fe=ze.get(E);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,fe.__webglFramebuffer),W.copy(E.viewport),pe.copy(E.scissor),he=E.scissorTest,ge.viewport(W),ge.scissor(pe),ge.setScissorTest(he),ie=-1;return}else if(fe.__webglFramebuffer===void 0)We.setupRenderTarget(E);else if(fe.__hasExternalTextures)We.rebindTextures(E,ze.get(E.texture).__webglTexture,ze.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ve=E.depthTexture;if(fe.__boundDepthTexture!==Ve){if(Ve!==null&&ze.has(Ve)&&(E.width!==Ve.image.width||E.height!==Ve.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(E)}}let be=E.texture;if(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)de=!0;let Oe=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget){if(Array.isArray(Oe[U]))G=Oe[U][X];else G=Oe[U];V=!0}else if(E.samples>0&&We.useMultisampledRTT(E)===!1)G=ze.get(E).__webglMultisampledFramebuffer;else if(Array.isArray(Oe))G=Oe[X];else G=Oe;W.copy(E.viewport),pe.copy(E.scissor),he=E.scissorTest}else W.copy(Ye).multiplyScalar(Fe).round(),pe.copy(qe).multiplyScalar(Fe).round(),he=xt;if(X!==0)G=k;if(ge.bindFramebuffer(O.FRAMEBUFFER,G))ge.drawBuffers(E,G);if(ge.viewport(W),ge.scissor(pe),ge.setScissorTest(he),V){let fe=ze.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,fe.__webglTexture,X)}else if(de){let fe=U;for(let be=0;be<E.textures.length;be++){let Oe=ze.get(E.textures[be]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+be,Oe.__webglTexture,X,fe)}}else if(E!==null&&X!==0){let fe=ze.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fe.__webglTexture,X)}ie=-1};function Uh(E){let U=ze.get(E);if(U.__readFormat!==E.format||U.__readType!==E.type)U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=zt.textureFormatReadable(E.format),U.__typeReadable=zt.textureTypeReadable(E.type);return U}if(this.readRenderTargetPixels=function(E,U,X,G,V,de,Pe,fe=0){if(!(E&&E.isWebGLRenderTarget)){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0)be=be[Pe];if(Array.isArray(be))be=be[0];if(be){let Oe=ge.getBoundFramebuffer(O.READ_FRAMEBUFFER);ge.bindFramebuffer(O.READ_FRAMEBUFFER,be);try{let Ve=E.textures[fe],{format:tt,type:Le}=Ve;if(E.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+fe);let et=Uh(Ve);if(et.__formatReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(U>=0&&U<=E.width-G&&(X>=0&&X<=E.height-V))O.readPixels(U,X,G,V,ne.convert(tt),ne.convert(Le),de)}finally{ge.bindFramebuffer(O.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(E,U,X,G,V,de,Pe,fe=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ze.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0)be=be[Pe];if(Array.isArray(be))be=be[0];if(be)if(U>=0&&U<=E.width-G&&(X>=0&&X<=E.height-V)){let Oe=ge.getBoundFramebuffer(O.READ_FRAMEBUFFER);ge.bindFramebuffer(O.READ_FRAMEBUFFER,be);let Ve=E.textures[fe],{format:tt,type:Le}=Ve;if(E.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+fe);let et=Uh(Ve);if(et.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Lt),O.bufferData(O.PIXEL_PACK_BUFFER,de.byteLength,O.STREAM_READ),O.readPixels(U,X,G,V,ne.convert(tt),ne.convert(Le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(O.READ_FRAMEBUFFER,Oe);let bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ud(O,bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Lt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,de),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Lt),O.deleteSync(bt),de}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,X=0){let G=Math.pow(2,-X),V=Math.floor(E.image.width*G),de=Math.floor(E.image.height*G),Pe=U!==null?U.x:0,fe=U!==null?U.y:0;We.setTexture2D(E,0),ge.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,Pe,fe,V,de),ge.unbindTexture()},this.copyTextureToTexture=function(E,U,X=null,G=null,V=0,de=0){let Pe,fe,be,Oe,Ve,tt,Le,et,Lt,bt=E.isCompressedTexture?E.mipmaps[de]:E.image;if(X!==null)Pe=X.max.x-X.min.x,fe=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Oe=X.min.x,Ve=X.min.y,tt=X.isBox3?X.min.z:0;else{let at=Math.pow(2,-V);if(Pe=Math.floor(E.width*at),fe=Math.floor(E.height*at),E.isDataArrayTexture)be=bt.depth;else if(E.isData3DTexture)be=Math.floor(bt.depth*at);else be=1;Oe=0,Ve=0,tt=0}if(G!==null)Le=G.x,et=G.y,Lt=G.z;else Le=0,et=0,Lt=0;let vt=ne.convert(U.format),nn=ne.convert(U.type),Ie;if(U.isData3DTexture)We.setTexture3D(U,0),Ie=O.TEXTURE_3D;else if(U.isDataArrayTexture||U.isCompressedArrayTexture)We.setTexture2DArray(U,0),Ie=O.TEXTURE_2D_ARRAY;else We.setTexture2D(U,0),Ie=O.TEXTURE_2D;ge.activeTexture(O.TEXTURE0),ge.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let dn=ge.getParameter(O.UNPACK_ROW_LENGTH),ht=ge.getParameter(O.UNPACK_IMAGE_HEIGHT),Ji=ge.getParameter(O.UNPACK_SKIP_PIXELS),sn=ge.getParameter(O.UNPACK_SKIP_ROWS),Wr=ge.getParameter(O.UNPACK_SKIP_IMAGES);ge.pixelStorei(O.UNPACK_ROW_LENGTH,bt.width),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt.height),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),ge.pixelStorei(O.UNPACK_SKIP_ROWS,Ve),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,tt);let Ai=E.isDataArrayTexture||E.isData3DTexture,$i=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let at=ze.get(E),Kt=ze.get(U),Nn=ze.get(at.__renderTarget),Tt=ze.get(Kt.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let qt=0;qt<be;qt++){if(Ai)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(E).__webglTexture,V,tt+qt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ze.get(U).__webglTexture,de,Lt+qt);O.blitFramebuffer(Oe,Ve,Oe+Pe,Ve+fe,Le,et,Le+Pe,et+fe,O.DEPTH_BUFFER_BIT,O.NEAREST)}ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||ze.has(E)){let at=ze.get(E),Kt=ze.get(U);ge.bindFramebuffer(O.READ_FRAMEBUFFER,B),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let Nn=0;Nn<be;Nn++){if(Ai)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,at.__webglTexture,V,tt+Nn);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,at.__webglTexture,V);if($i)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,de,Lt+Nn);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,de);if(V!==0)O.blitFramebuffer(Oe,Ve,Oe+Pe,Ve+fe,Le,et,Le+Pe,et+fe,O.COLOR_BUFFER_BIT,O.NEAREST);else if($i)O.copyTexSubImage3D(Ie,de,Le,et,Lt+Nn,Oe,Ve,Pe,fe);else O.copyTexSubImage2D(Ie,de,Le,et,Oe,Ve,Pe,fe)}ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($i)if(E.isDataTexture||E.isData3DTexture)O.texSubImage3D(Ie,de,Le,et,Lt,Pe,fe,be,vt,nn,bt.data);else if(U.isCompressedArrayTexture)O.compressedTexSubImage3D(Ie,de,Le,et,Lt,bt.width,bt.height,be,vt,bt.data);else O.texSubImage3D(Ie,de,Le,et,Lt,Pe,fe,be,vt,nn,bt);else if(E.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,de,Le,et,Pe,fe,vt,nn,bt.data);else if(E.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,de,Le,et,bt.width,bt.height,vt,bt.data);else O.texSubImage2D(O.TEXTURE_2D,de,Le,et,Pe,fe,vt,nn,bt);if(ge.pixelStorei(O.UNPACK_ROW_LENGTH,dn),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ht),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Ji),ge.pixelStorei(O.UNPACK_SKIP_ROWS,sn),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,Wr),de===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0)O.generateMipmap(Ie);ge.unbindTexture()},this.initRenderTarget=function(E){if(ze.get(E).__webglFramebuffer===void 0)We.setupRenderTarget(E)},this.initTexture=function(E){if(E.isCubeTexture)We.setTextureCube(E,0);else if(E.isData3DTexture)We.setTexture3D(E,0);else if(E.isDataArrayTexture||E.isCompressedArrayTexture)We.setTexture2DArray(E,0);else We.setTexture2D(E,0);ge.unbindTexture()},this.resetState=function(){Z=0,ee=0,H=null,ge.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}var y_=(e)=>440*2**((e-69)/12);class Oc{ctx;file;pass;level;bytes;next=0;buffer;loading=!1;constructor(e,t,n,i){this.ctx=e;this.file=n;this.pass=i;this.level=new GainNode(e,{gain:0}),this.level.connect(t),this.bytes=this.download(),this.bytes.catch(()=>{})}async download(){let e=await fetch(this.file);if(!e.ok)throw Error(`${this.file}: ${e.status}`);return e.arrayBuffer()}keepPlaying(){if(!this.buffer){if(this.loading)return;this.loading=!0,this.bytes.then((t)=>this.ctx.decodeAudioData(t)).then((t)=>{this.buffer=t,this.keepPlaying()},(t)=>{console.warn("music:",t.message),setTimeout(()=>{this.bytes=this.download(),this.loading=!1},8e3)});return}if(this.next>this.ctx.currentTime+3)return;this.next=Math.max(this.next,this.ctx.currentTime+.05);let e=new AudioBufferSourceNode(this.ctx,{buffer:this.buffer});e.connect(this.level),e.start(this.next),this.next+=this.pass}}class Bc{music=!0;effects=!0;ctx;musicBus;effectBus;noise;town;summit;closeness=0;bed;carolBytes;carol;carolTurn=0;start(){if(this.ctx)return;let e=this.ctx=new AudioContext({sampleRate:32e3}),t=new DynamicsCompressorNode(e,{threshold:-14,ratio:4});t.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;this.musicBus=new GainNode(e,{gain:this.music?1:0}),this.effectBus=new GainNode(e,{gain:this.effects?1:0}),this.musicBus.connect(t),this.bed=new GainNode(e),this.bed.connect(this.musicBus),this.effectBus.connect(t);let i=new AudioBufferSourceNode(e,{buffer:this.noise,loop:!0}),s=new BiquadFilterNode(e,{type:"bandpass",frequency:340,Q:.6}),r=new GainNode(e,{gain:.022}),o=new OscillatorNode(e,{frequency:.07});o.connect(new GainNode(e,{gain:150})).connect(s.frequency),o.start(),i.connect(s).connect(r).connect(this.effectBus),i.start(),this.town=new Oc(e,this.bed,"music-box.mp3",98.18181818181819),this.blend(this.closeness),setInterval(()=>this.blend(this.closeness),1e3),document.addEventListener("visibilitychange",()=>void(document.hidden?e.suspend():e.resume()))}setMusic(e){this.music=e,this.fade(this.musicBus,e)}setEffects(e){this.effects=e,this.fade(this.effectBus,e)}footstep(e,t){if(!this.ctx||!this.effects)return;let{frequency:n,Q:i,length:s,gain:r}={snow:{frequency:1500,Q:.7,length:.17,gain:.032},stone:{frequency:620,Q:.9,length:.09,gain:.028},ice:{frequency:2700,Q:2.4,length:.1,gain:.02}}[e],o=this.ctx.currentTime;for(let[a,l]of[[0,1],[.075,.6]]){let c=new AudioBufferSourceNode(this.ctx,{buffer:this.noise,playbackRate:.8+Math.random()*.4}),h=new BiquadFilterNode(this.ctx,{type:"bandpass",frequency:n*(.85+Math.random()*.3),Q:i}),d=new GainNode(this.ctx,{gain:0}),u=o+a;d.gain.setValueAtTime(0,u),d.gain.linearRampToValueAtTime(r*l*(t?1.3:1),u+.012),d.gain.exponentialRampToValueAtTime(5e-4,u+s),c.connect(h).connect(d).connect(this.effectBus),c.start(u,Math.random()*1.5,s+.05)}}chime(){if(!this.ctx||!this.effects)return;[72,76,79,84,88].forEach((e,t)=>this.pluck(e,this.ctx.currentTime+t*.09,.05,this.effectBus))}prepareCarol(){if(this.carolBytes)return;this.carolBytes=fetch("carol.mp3").then((e)=>{if(!e.ok)throw Error(`carol.mp3: ${e.status}`);return e.arrayBuffer()}),this.carolBytes.catch(()=>{this.carolBytes=void 0})}async playCarol(e){let t=this.ctx;if(!t)return;this.stopCarol();let n=this.carolTurn;this.prepareCarol(),this.swell(!1);try{let i=await t.decodeAudioData((await this.carolBytes).slice(0));if(n!==this.carolTurn)return;this.bed.gain.setTargetAtTime(0,t.currentTime,.5);let s=new AudioBufferSourceNode(t,{buffer:i}),r=new GainNode(t,{gain:0});r.gain.setTargetAtTime(1,t.currentTime,.12),s.connect(r).connect(this.musicBus),s.start(t.currentTime+.02,e()+.02),this.carol={source:s,level:r}}catch(i){console.warn("music:",String(i))}}stopCarol(){if(this.carolTurn++,!this.ctx)return;this.bed.gain.setTargetAtTime(1,this.ctx.currentTime,1.2),this.carol?.level.gain.setTargetAtTime(0,this.ctx.currentTime,.35),this.carol?.source.stop(this.ctx.currentTime+2.5),this.carol=void 0}boom(){if(!this.ctx||!this.effects)return;let e=this.ctx.currentTime+1.3,t=new AudioBufferSourceNode(this.ctx,{buffer:this.noise,playbackRate:.5}),n=new GainNode(this.ctx,{gain:0});n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(.1,e+.02),n.gain.exponentialRampToValueAtTime(5e-4,e+.9),t.connect(new BiquadFilterNode(this.ctx,{type:"lowpass",frequency:190})).connect(n).connect(this.effectBus),t.start(e,Math.random(),1)}swell(e){if(this.ctx&&this.music)this.musicBus.gain.setTargetAtTime(e?2:1,this.ctx.currentTime,1.6)}fade(e,t){if(this.ctx&&e)e.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.25)}blend(e){this.closeness=e;let t=this.ctx;if(!t||t.state!=="running")return;if(e>0)this.summit??=new Oc(t,this.bed,"choir.mp3",44.400000000000006);for(let[n,i]of[[this.town,1-e],[this.summit,e]]){if(!n)continue;if(i>0)n.keepPlaying();n.level.gain.setTargetAtTime(Math.sin(i*Math.PI/2),t.currentTime,.9)}}pluck(e,t,n,i){for(let[s,r,o]of[[1,1,1.9],[2.01,.3,.9],[5.4,.1,.25]]){let a=new OscillatorNode(this.ctx,{frequency:y_(e)*s}),l=new GainNode(this.ctx,{gain:0});l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n*r,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(l).connect(i),a.start(t),a.stop(t+o+.05)}}}function ai(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var Mt=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),dt=(e,t,n)=>e+(t-e)*n,Ue=(e,t,n)=>{let i=Mt((n-e)/(t-e));return i*i*(3-2*i)};function Si(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Be(e,t,n=0){let i=Math.floor(e),s=Math.floor(t),r=e-i,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=(x)=>n>0?(x%n+n)%n:x,h=c(i),d=c(i+1),u=c(s),p=c(s+1);return dt(dt(Si(h,u),Si(d,u),a),dt(Si(h,p),Si(d,p),a),l)}function zc(e,t){let n=Math.floor(e),i=Math.floor(t),s=1;for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)s=Math.min(s,Math.hypot(n+o+Si(n+o+71,i+r)-e,i+r+Si(n+o,i+r+113)-t));return 1-s**1.7}function lf(){let t=new Uint8Array(262144),n=(r,o,a,l,c)=>{let h=0,d=.5,u=0;for(let p=0,x=a;p<l;p++,x*=2)h+=d*Be(r/256*x+c*x,o/256*x,x),u+=d,d*=.5;return h/u},i=(r,o)=>{let a=0;for(let[l,c]of[[6,.56],[13,.28],[29,.16]]){let h=r/256*l,d=o/256*l,u=Math.floor(h),p=Math.floor(d),x=2;for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++){let m=(u+g+l)%l,M=(p+v+l)%l;x=Math.min(x,Math.hypot(u+g+Si(m+l*7,M)-h,p+v+Si(m,M+l*11)-d))}a+=c*(1-Mt(x)**1.5)}return Mt((a-.25)/.72)};for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=(r*256+o)*4;t[a]=n(o,r,4,5,0)*255,t[a+1]=n(o,r,16,4,3)*255,t[a+2]=Si(o+911,r+357)*255,t[a+3]=i(o,r)*255}let s=new Xs(t,256,256);return s.wrapS=s.wrapT=Vs,s.magFilter=vn,s.minFilter=Di,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var I={plaster:0,snow:1,wood:2,window:3,ice:4,chrome:5,stone:6,foliage:7,glow:8,candy:9,far:10,fir:11},Ne={twinkle:0,chase:1,ball:2,tree:3,lantern:4,far:5,farChase:6,smoke:7},Re=[[1,.22,.025],[1,.27,.035],[1,.17,.015],[1,.36,.08]],St=[[1,.08,.4],[.1,.28,1],[1,.3,.05],[.48,.1,1],[.06,.85,.3],[1,.1,.28]],At=[[.35,.75,1],[.6,.85,1],[.3,.55,1]],C=(e,t,n)=>new D(e,t,n);function M_(e){let t=(n,i)=>Array.from({length:n},(s,r)=>[r*i,(r+1)*i-1]);if(e instanceof Qt)return t(e.parameters.heightSegments+1,e.parameters.widthSegments+1);if(e instanceof It)return t(e.parameters.heightSegments+1,e.parameters.radialSegments+1);if(e instanceof Vn){let{points:n,segments:i}=e.parameters;return n.map((s,r)=>[r,i*n.length+r])}return e.userData.stride?t(e.getAttribute("position").count/e.userData.stride,e.userData.stride):[]}class Xn{landmark;pos=[];nor=[];col=[];uv=[];info=[];idx=[];fineIdx=[];trim=!1;bPos=[];bCol=[];bInfo=[];bBob=[];lights=[];rnd;stack=[];bob=[0,0];constructor(e,t=!1){this.landmark=t;this.rnd=ai(e)}within(e,t){this.stack.push(e instanceof Te?(n)=>void n.applyMatrix4(e):e),t(),this.stack.pop()}fine(e){let t=this.trim;this.trim=!0,e(),this.trim=t}floating(e,t,n){this.bob=[e,t],n(),this.bob=[0,0]}toWorld(e){for(let t=this.stack.length-1;t>=0;t--)this.stack[t](e);return e}mesh(e,t,n,i=0){let s=e.getAttribute("position"),r=e.getAttribute("uv"),o=C(0,0,0);for(let d=0;d<s.count;d++)this.toWorld(o.fromBufferAttribute(s,d)),s.setXYZ(d,o.x,o.y,o.z);e.computeVertexNormals();let a=e.getAttribute("normal"),l=C(0,0,0);for(let[d,u]of M_(e)){if(o.fromBufferAttribute(s,d).distanceToSquared(l.fromBufferAttribute(s,u))>1e-6)continue;o.fromBufferAttribute(a,d).add(l.fromBufferAttribute(a,u)).normalize(),a.setXYZ(d,o.x,o.y,o.z),a.setXYZ(u,o.x,o.y,o.z)}let c=this.pos.length/3;for(let d=0;d<s.count;d++)this.pos.push(s.getX(d),s.getY(d),s.getZ(d)),this.nor.push(a.getX(d),a.getY(d),a.getZ(d)),this.col.push(t[0],t[1],t[2]),this.uv.push(r?r.getX(d):0,r?r.getY(d):0),this.info.push(n,this.bob[0],this.bob[1],i);e.computeBoundingSphere();let h=this.trim||e.boundingSphere.radius<.62?this.fineIdx:this.idx;if(e.index)for(let d=0;d<e.index.count;d++)h.push(c+e.index.getX(d));else for(let d=0;d<s.count;d++)h.push(c+d);e.dispose()}box(e,t,n,i,s,r,o,a,l=1.3){let c=(d)=>Math.max(1,Math.min(10,Math.round(d/l))),h=new ii(e,t,n,c(e),c(t),c(n));h.translate(i,s+t/2,r),this.mesh(h,o,a)}sheet(e,t,n,i,s,r=0){let o=[],a=[],l=[];for(let d=0;d<=t;d++)for(let u=0;u<=e;u++)o.push(...n(u/e,d/t)),a.push(u/e,d/t);let c=(d,u)=>Math.abs(o[d*3]-o[u*3])+Math.abs(o[d*3+1]-o[u*3+1])+Math.abs(o[d*3+2]-o[u*3+2])<1e-6;for(let d=0;d<t;d++)for(let u=0;u<e;u++){let p=d*(e+1)+u,x=p+e+1;if(!c(p,p+1))l.push(p,p+1,x);if(!c(x,x+1))l.push(p+1,x+1,x)}let h=new ct;h.setAttribute("position",new rt(o,3)),h.setAttribute("uv",new rt(a,2)),h.setIndex(l),h.userData.stride=e+1,this.mesh(h,i,s,r)}ball(e,t,n,i,s,r,o=12,a=1){let l=new Qt(e,o,Math.round(o*.7));l.scale(1,a,1),l.translate(t,n,i),this.mesh(l,s,r)}tube(e,t,n,i,s=6,r=e.length*3){this.mesh(new si(new Rn(e),r,t,s),n,i)}rod(e,t,n,i,s,r=4){this.mesh(new si(new Er(e,t),Math.max(1,Math.round(e.distanceTo(t)/1.5)),n,r),i,s)}bulb(e,t,n,i=Ne.twinkle,s=this.rnd(),r=1){let o=this.toWorld(e.clone());if(this.bPos.push(o.x,o.y,o.z),this.bCol.push(t[0],t[1],t[2]),this.bInfo.push(n,s,i),this.bBob.push(this.bob[0],this.bob[1]),r>0)this.pushLight(o,t,n*r)}light(e,t,n){this.pushLight(this.toWorld(e.clone()),t,n)}pushLight(e,t,n){this.lights.push(e.x,e.y,e.z,t[0]*n,t[1]*n,t[2]*n)}pick(e){return e[Math.floor(this.rnd()*e.length)]}garland(e,t={}){let{density:n=9,spread:i=.13,size:s=.08,colors:r=Re,leafy:o=!0,kind:a=Ne.twinkle}=t,l=new Rn(e,!1,"centripetal"),c=l.getLength();if(o)this.fine(()=>this.mesh(new si(l,Math.max(2,Math.round(c/.7)),i*.75,4),[.012,.03,.028],I.foliage));let h=Math.round(c*n);for(let d=0;d<h;d++){let u=(d+this.rnd()*.8)/h,p=l.getPoint(Math.min(1,u)),x=this.rnd()*Math.PI*2,v=i*(.75+this.rnd()*.6);p.add(C(Math.cos(x)*v,Math.sin(x)*v,Math.abs(Math.sin(x*1.7))*v));let g=this.rnd()<.05?1.9:1;this.bulb(p,this.pick(r),s*(.75+this.rnd()*.5)*g,a,a===Ne.chase?u:this.rnd())}}wire(e,t,n,i={}){let{density:s=4,size:r=.135,colors:o=Re,drops:a=!1}=i,l=(d)=>e.clone().lerp(t,d).add(C(0,-n*4*d*(1-d),0)),c=e.distanceTo(t);this.mesh(new si(new Rn([0,.17,.33,.5,.67,.83,1].map(l)),14,.02,3),[.01,.01,.015],I.wood);let h=Math.round(c*s);for(let d=0;d<=h;d++){let u=l(d/h);if(u.y-=.09,this.bulb(u,this.pick(o),r),a&&d%4===2){let p=2+Math.floor(this.rnd()*3);for(let v=1;v<=p;v++)this.bulb(u.clone().add(C(0,-.2*v,0)),this.pick(o),r*.55);let x=u.clone().add(C(0,-.2*p-.24,0));this.mesh(new Tr(.1).scale(.7,1.5,.7).translate(x.x,x.y,x.z),[.5,.68,1],I.glow)}}}}var Ce={stars:0,lit:6,wave:13.7,writing:23,fireworks:40,aurora:63.5,gifts:73,ride:85.5,moon:130.5,end:145},kc=(Ce.moon-Ce.ride)/32;var Gc=[.62,.72,.95],bi=[.5,.018,.02],Ir=[.95,.52,.12],S_=[[bi,Ir],[[.03,.2,.09],bi],[[.05,.09,.36],[.75,.8,.95]],[Ir,bi],[[.65,.7,.85],bi],[[.24,.04,.26],Ir]];function Jo(e,t,n,i,s){for(let r=0;r<5;r++)e.mesh(new Ct(s*.26,s,4).translate(0,s*.5,0).rotateZ(r*Math.PI*2/5).translate(t,n,i),[1,.62,.22],I.glow);e.bulb(C(t,n,i+s*.2),[1,.66,.28],s*1.8,Ne.twinkle,.5,.4)}function Ei(e,t,n,i,s,r){let[o,a]=e.pick(S_),l=s*(.55+e.rnd()*.6);e.within(new Te().makeRotationY(r).setPosition(t,n,i),()=>{e.box(s,l,s,0,0,0,o,I.plaster,9),e.box(s*1.05,l*.16,s*1.05,0,l*.9,0,o,I.plaster,9),e.box(s*1.07,l*1.07,s*.16,0,0,0,a,I.chrome,9),e.box(s*.16,l*1.07,s*1.07,0,0,0,a,I.chrome,9),cf(e,0,l*1.12,0,s*.3,a)})}function cf(e,t,n,i,s,r){for(let o of[-1,1])e.mesh(new Dt(s*.62,s*.2,5,10).scale(1,.62,1).rotateZ(o*.35).translate(t+o*s*.72,n+s*.2,i),r,I.plaster),e.rod(C(t,n,i),C(t+o*s*.9,n-s*1.15,i),s*.13,r,I.plaster);e.ball(s*.27,t,n+s*.1,i,r,I.plaster,6)}function hf(e,t,n,i,s){let r=e.pick([bi,bi,[.03,.2,.09]]);e.tube([C(t,n-.1*s,i),C(t,n-.55*s,i),C(t+.05*s,n-.85*s,i),C(t+.38*s,n-.98*s,i)],.15*s,r,I.plaster,8,12),e.ball(.16*s,t+.38*s,n-.98*s,i,Gc,I.plaster,8),e.mesh(new It(.2*s,.2*s,.2*s,10).translate(t,n-.1*s,i),Gc,I.snow)}function uf(e,t,n,i,s){e.mesh(new Dt(s,s*.24,7,22).translate(t,n,i),[.018,.075,.04],I.foliage);for(let r=0;r<26;r++){let o=r/26*Math.PI*2,a=s*(.9+.2*(r%2));if(r%4===0)e.ball(s*.1,t+Math.cos(o)*s,n+Math.sin(o)*s,i+s*.24,bi,I.chrome,7);e.bulb(C(t+Math.cos(o)*a,n+Math.sin(o)*a,i+s*.25),e.pick(Re),.08)}cf(e,t,n-s,i+s*.3,s*.42,bi)}function df(e,t,n,i,s){let r=s*.34,o=12,a=(l)=>r*(1-l)**.95+.22;e.rod(C(t,n,i),C(t,n+s*.95,i),s*.02,[.05,.03,.025],I.wood,8);for(let l=0;l<12;l++){let c=l/12,h=a(c),d=n+s*(.09+c*.85),u=s*.17*(1-c*.35),p=Math.round(24-c*13),x=(m,M,S)=>(b,w)=>{let R=m+(M-m)*w,f=-b*Math.PI*2+l*.7,_=Math.sin(b*Math.PI*2*p),A=h*(1-R)*(1+.11*_*(1-R)+.12*(Be(b*40,l*3)-.5));return[t+Math.cos(f)*A,d+S+u*R**.8-.05*h*_*(1-R)-.1*h*(1-R)**3,i+Math.sin(f)*A]};e.sheet(p*6,4,x(0,1,0),[.022,.125,.062],I.foliage),e.sheet(p*6,1,x(.01,.065+.03*(l%2),.06),Gc,I.snow);let v=Array.from({length:p*2+1},(m,M)=>{let S=M/(p*2)*Math.PI*2;return C(t+Math.cos(S)*h*1.03,d-.07*h+(M%2?-.26:.12),i+Math.sin(S)*h*1.03)});e.garland(v,{density:5.6,spread:.07,size:.13,leafy:!1,colors:[...Re,Re[3],At[1]]});let g=Math.round(24*(1-c)+4);for(let m=0;m<g;m++){let M=(m+e.rnd()*.5)/g*Math.PI*2,S=e.rnd()*.3,b=e.pick([[.85,.03,.03],[.85,.03,.03],Ir,Ir,[.75,.8,.95],[.06,.2,.7]]);e.ball(.24+e.rnd()*.2,t+Math.cos(M)*h*(1.02-S),d+u*S-.22,i+Math.sin(M)*h*(1.02-S),b,I.chrome,9)}}e.sheet(190,1,(l,c)=>{let h=l*Math.PI*2*5.2,d=a(.03+l*.85)+.22;return[t+Math.cos(h)*d,n+s*(.1+l*.78)+c*.42+.12*Math.sin(l*190),i+Math.sin(h)*d]},[.8,.04,.035],I.plaster),Jo(e,t,n+s*1.02,i,s*.07),e.mesh(new It(r*.6,r*.86,.35,36).translate(t,n+.15,i),bi,I.plaster);for(let l=0;l<34;l++){let c=l/34*Math.PI*2+e.rnd()*.15,h=r*(.62+.36*(l%3)*.5);Ei(e,t+Math.cos(c)*h,n+.1,i+Math.sin(c)*h,.6+e.rnd()*.65,e.rnd()*3)}}var Hc={M:{w:1.95,strokes:[[[-.1,.1],[.15,0],[.4,.8],[.62,2],[.75,1.2],[.95,.1],[1.2,1],[1.5,2],[1.55,1],[1.7,.1],[1.98,.1]]]},C:{w:1.42,strokes:[[[1.35,1.6],[1.1,2],[.6,1.85],[.2,1.1],[.3,.3],[.8,-.02],[1.2,.05],[1.45,.12]]]},e:{w:.8,strokes:[[[0,.1],[.35,.35],[.62,.7],[.45,1],[.18,.8],[.15,.35],[.4,0],[.8,.12]]]},r:{w:.95,strokes:[[[0,.1],[.25,.6],[.32,1.05],[.42,.86],[.7,.88],[.66,.5],[.7,.06],[.96,.12]]]},y:{w:1,strokes:[[[0,.1],[.2,.95],[.22,.4],[.42,.05],[.7,.3],[.85,.95],[.76,0],[.5,-.85],[.15,-.8],[.35,-.3],[1.05,.2]]]},h:{w:1.15,strokes:[[[0,.1],[.4,1.1],[.55,1.95],[.32,1.9],[.24,1],[.22,0]],[[.22,0],[.35,.75],[.62,1],[.78,.7],[.78,.2],[.93,0],[1.15,.12]]]},i:{w:.62,strokes:[[[0,.1],[.25,.95],[.25,.3],[.38,0],[.62,.12]],[[.3,1.42],[.34,1.46]]]},s:{w:.92,strokes:[[[0,.1],[.35,.6],[.5,1.08],[.55,.65],[.7,.25],[.45,0],[.12,.1]],[[.45,0],[.92,.12]]]},t:{w:.75,strokes:[[[0,.1],[.35,1],[.42,1.7],[.36,.6],[.45,.03],[.75,.12]],[[.1,1.22],[.7,1.32]]]},m:{w:1.5,strokes:[[[0,.1],[.2,.98],[.2,0]],[[.2,0],[.32,.75],[.5,1],[.64,.7],[.62,0]],[[.62,0],[.75,.75],[.94,1],[1.08,.7],[1.08,.2],[1.22,0],[1.5,.12]]]},a:{w:1.15,strokes:[[[0,.1],[.14,.35]],[[.76,.85],[.45,1],[.15,.6],[.25,.08],[.55,.1],[.78,.85],[.8,.25],[.93,0],[1.15,.12]]]}};function $o(e,t){let n=-t*[...e].reduce((i,s)=>i+Hc[s].w,0)/2;return[...e].flatMap((i)=>{let s=n;return n+=Hc[i].w*t,Hc[i].strokes.map((r)=>r.map(([o,a])=>C(s+o*t,a*t,0)))})}function Vc(e,t,n,i,s,r){for(let o of $o(t,r)){let a=o.map((l)=>l.add(C(n,i,s)));e.mesh(new si(new Rn(a,!1,"centripetal"),a.length*4,.075,4),[1,.5,.16],I.glow),e.garland(a,{density:5.5,spread:.02,size:.3,leafy:!1,colors:[[1,.5,.17],[1,.58,.24]]})}}var Gt={x:0,z:-140,r:19},mf={x:16,z:-161},li={z:-280,rx:62,rz:67},pn={from:-210,to:-350,height:14,half:2.5},ps={y:78,z:-284},Oi={x:0,y:97,z:-284,yaw:Math.PI-.3,scale:1.06},it={y:16,z:-392,r:26},Nr={y:-16,z:-548,h:98,r:34},ft={x:0,z:-500,r:26,half:2,base:14.4},ke={x:-6.4,y:88,z:-473,r:8.6},gf=[[-15,7,-186,1.05,.7],[14,11,-192,1.15,-.6],[-26,17,-204,1.5,.5],[25,21,-210,1.35,-.9],[-11,25,-214,1.1,.2],[9,34,-222,1.35,-.2],[-38,31,-222,1.7,.7],[40,36,-226,1.8,-.7],[-23,42,-236,1.25,.3],[27,9,-178,.9,-1],[-33,11,-176,1,1],[52,18,-196,1.4,-1]],xf=[[-44,8,-532,2.1],[46,20,-540,2.3],[-58,40,-560,2.4],[30,-2,-510,1.5],[-26,-4,-508,1.4],[62,48,-575,2.6]],ff={x:.8,z:7},Wt=[{name:"전구 거리",x:ff.x,z:ff.z,yaw:.16,pitch:.23},{name:"광장의 큰 트리",x:0,z:-112,yaw:-.08,pitch:.34},{name:"떠오른 집들",x:0,z:-166,yaw:.1,pitch:.28},{name:"거꾸로 매달린 마을",x:0,z:-262,yaw:0,pitch:.62},{name:"장식볼 속 마을",x:0,z:-357,yaw:0,pitch:.28},{name:"끝없는 설원",x:17,z:-446,yaw:-Math.PI/2+.12,pitch:.24},{name:"빛의 나무",x:0,z:-467,yaw:0,pitch:.34},{name:"꿈의 꼭대기",x:ke.x+1.6,z:ke.z+7.3,yaw:.3,pitch:.12}];function Vt(e){return e<0&&e>-120?-3.6*Math.sin(-e/120*Math.PI)*Ue(0,40,-e):0}function Bi(e,t){let n=Math.hypot(e/li.rx,(t-li.z)/li.rz);return 1-Ue(.94,1,n+(Be(e*.12,t*.12)-.5)*.06)}function zi(e,t){let n=Math.abs(e-Vt(t))+(Be(e*.5,t*.3)-.5)*.9,i=t>-124?4.1:2.4,s=t>-432?1-Ue(i-.7,i+.7,n):0,r=1-Ue(Gt.r-3,Gt.r,Math.hypot(e-Gt.x,t-Gt.z));return Math.max(s,r,Bi(e,t))}function ms(e,t){return Ue(-372,-418,t)*Ue(12,34,e)}function Je(e,t){let n=zi(e,t),i=Math.abs(e-Vt(t)),s=Ue(-150,-175,t),r=.12+.2*Ue(4,6,i)+(Be(e*.55,t*.55)-.4)*.3+Be(e*.09+5,t*.09)*2.4*s*Ue(3,16,i),o=1-Ue(it.r-8,it.r+4,Math.hypot(e,t-it.z)),a=Ue(-200,-225,t)*(1-Ue(-335,-355,t)),l=dt(27,64,a),c=ms(e,t),h=(1-c)*Ue(l,l+52,Math.abs(e))*(10+Be(e*.035,t*.035)*23+Be(e*.09+7,t*.09)*7+Be(e*.24,t*.24+4)*2.2+Be(e*.6,t*.6)*.5),d=Ue(34,70,t)*(10+Be(e*.05,t*.05)*16),u=Ue(14,70,e),p=14*Ue(dt(-424,-345,u),dt(-450,-400,u),t),x=c>0?c*((Be(e*.045+9,t*.045)-.5)*2.2+zc(e*.36,t*.36)*.8+zc(e*.95,t*.95)*.34):0,v=-48*Ue(dt(-486,-900,Ue(38,90,e)),dt(-506,-950,Ue(38,90,e)),t+(Be(e*.1,3)-.5)*12);return(1-n)*(r*(1-o)+.12*o)+Math.max(h,d)+p+x+v}function gs(e){let t=(e-pn.from)/(pn.to-pn.from);return t<=0||t>=1?0:pn.height*Math.sin(t*Math.PI)**1.15+.06}var Lr=[[14,7.6],[-112,7.6],[-122,14],[-140,21],[-160,17],[-176,24],[-214,26],[-236,40],[-280,54],[-324,40],[-346,24],[-372,26],[-412,24],[-428,13],[-478,11]];function vf(e){for(let t=1;t<Lr.length;t++){let[n,i]=Lr[t];if(e>=n){let[s,r]=Lr[t-1];return dt(r,i,Mt((s-e)/(s-n)))}}return Lr[Lr.length-1][1]}function b_(e){return vf(e)+60*Ue(-426,-440,e)}var pf={max:12,min:-476},Ko=Math.PI*2;function jo(e){return{x:ft.x-Math.sin(e)*ft.r,y:dt(ft.base,ke.y,e/Ko),z:ft.z+Math.cos(e)*ft.r}}function _f(e,t){let n=e-ft.x,i=t-ft.z,s=(Math.atan2(-n,i)+Ko)%Ko;return{y:dt(ft.base,ke.y,s/Ko),off:Math.hypot(n,i)-ft.r}}var Wc=(e,t)=>Math.hypot(e-ke.x,t-ke.z);function ki(e,t,n){let i=Je(e,t),s=(o)=>{if(o>i&&o<=n+.8)i=o};if(Math.abs(e)<pn.half+.1)s(gs(t));let r=_f(e,t);if(Math.abs(r.off)<ft.half)s(r.y);if(Wc(e,t)<ke.r)s(ke.y);return i}function yf(e,t){let n=_f(e.x,e.z),i=Math.abs(e.y-n.y)<1.4&&Math.abs(n.off)<ft.half+1,s=e.y>ke.y-1.2;if(s||i&&e.y>Je(e.x,e.z)+.7){if(s&&Wc(e.x,e.z)<ke.r-.7)return;if(i){let l=(ft.r+Mt(n.off,.5-ft.half,ft.half-.5))/(ft.r+n.off);e.x=ft.x+(e.x-ft.x)*l,e.z=ft.z+(e.z-ft.z)*l;return}let a=(ke.r-.7)/Wc(e.x,e.z);e.x=ke.x+(e.x-ke.x)*a,e.z=ke.z+(e.z-ke.z)*a;return}e.z=Mt(e.z,pf.min,pf.max),e.x=Mt(e.x,Vt(e.z)-vf(e.z),Vt(e.z)+b_(e.z));let r=gs(e.z),o=pn.half-.4;if(r>.5&&e.y>r-.9&&Math.abs(t)<=pn.half)e.x=Mt(e.x,-o,o);else if(r>.7&&r<2.3&&Math.abs(e.x)<pn.half+.5)e.x=Math.sign(t||1)*(pn.half+.5)}var Hi=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;

vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0085, 0.0230, 0.0960), vec3(0.0006, 0.0018, 0.0130), pow(h, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.008, 0.022, 0.078) * pow(m, 5.0);
  c += vec3(0.030, 0.058, 0.150) * pow(m, 60.0);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(0.040, 0.018, 0.070) * pow(s, 3.0) + vec3(0.26, 0.085, 0.045) * pow(s, 30.0);
  return c;
}

/** Low golden light: full on the snowfield, a hint on whatever rises above the streets. */
float sunReach(vec3 p) {
  return max(smoothstep(-405.0, -432.0, p.z), smoothstep(12.0, 50.0, p.y) * 0.30);
}

float fogAmount(vec3 p) {
  float dist = length(p - uEye);
  float low = mix(0.35, 1.0, exp(-max(p.y, 0.0) * 0.035));
  return 1.0 - exp(-pow(dist * uFog, 1.35) * low);
}

vec3 applyFog(vec3 c, vec3 p) {
  vec3 d = normalize(p - uEye);
  d.y = max(d.y, 0.015);
  // Beyond the last cliff everything sinks into a sea of cloud.
  float sea = smoothstep(-478.0, -505.0, p.z) * smoothstep(13.8, 8.0, p.y);
  return mix(c, skyBase(d) * 1.12, max(fogAmount(p), sea));
}


#ifdef LITE
#define LARGEST 0.13
#else
#define LARGEST 0.24
#endif
float bobOffset(vec2 bob) { return bob.x * sin(uTime * 0.55 + bob.y); }

uniform float uMirror;
#ifdef PLACED
uniform mat4 uPlace;
#endif
attribute vec3 aCol;
attribute vec3 aGlow;
attribute vec4 aInfo;
#ifdef SCATTER
attribute vec3 aWarm;
#endif
#ifdef PEOPLE
attribute float aLimb;
attribute vec3 aCoat;
attribute vec2 aWalk;
#endif
varying vec3 vPos;
varying vec3 vRest;
varying vec3 vNor;
varying vec3 vCol;
varying vec3 vGlow;
varying vec2 vUv;
varying vec2 vMat;
void main() {
  vec3 p = position;
  vec3 n = normal;
  vCol = aCol;
#ifdef PEOPLE
  float swing = sin(uTime * 6.2 * aWalk.y + aWalk.x) * aLimb * 0.55 * min(aWalk.y, 1.0);
  float pivot = 0.82;
  float dy = min(p.y - pivot, 0.0);
  p.z += sin(swing) * -dy * abs(aLimb);
  p.y += abs(sin(uTime * 6.2 * aWalk.y + aWalk.x)) * 0.035 * aWalk.y;
  vCol = mix(aCol, aCoat, step(0.99, aCol.r));
  p = (instanceMatrix * vec4(p, 1.0)).xyz;
  n = mat3(instanceMatrix) * n;
#endif
#ifdef SCATTER
  p = (instanceMatrix * vec4(p, 1.0)).xyz;
  n = mat3(instanceMatrix) * n;
#endif
  vRest = p;
#ifdef PLACED
  p.y += aInfo.y * sin(uTime * 5.0 + aInfo.z);
  p = (uPlace * vec4(p, 1.0)).xyz;
  n = mat3(uPlace) * n;
#else
  p.y += bobOffset(aInfo.yz);
#endif
  if (uMirror > 0.5) p.y = max(p.y, 0.0);
  vPos = p;
  vNor = n;
  vGlow = aGlow;
#ifdef SCATTER
  vGlow = aWarm * (0.30 + 0.70 * exp(-max(position.y, 0.0) * 0.30));
#endif
  vUv = uv;
  vMat = vec2(aInfo.x, aInfo.w);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,Gi=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;

vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0085, 0.0230, 0.0960), vec3(0.0006, 0.0018, 0.0130), pow(h, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.008, 0.022, 0.078) * pow(m, 5.0);
  c += vec3(0.030, 0.058, 0.150) * pow(m, 60.0);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(0.040, 0.018, 0.070) * pow(s, 3.0) + vec3(0.26, 0.085, 0.045) * pow(s, 30.0);
  return c;
}

/** Low golden light: full on the snowfield, a hint on whatever rises above the streets. */
float sunReach(vec3 p) {
  return max(smoothstep(-405.0, -432.0, p.z), smoothstep(12.0, 50.0, p.y) * 0.30);
}

float fogAmount(vec3 p) {
  float dist = length(p - uEye);
  float low = mix(0.35, 1.0, exp(-max(p.y, 0.0) * 0.035));
  return 1.0 - exp(-pow(dist * uFog, 1.35) * low);
}

vec3 applyFog(vec3 c, vec3 p) {
  vec3 d = normalize(p - uEye);
  d.y = max(d.y, 0.015);
  // Beyond the last cliff everything sinks into a sea of cloud.
  float sea = smoothstep(-478.0, -505.0, p.z) * smoothstep(13.8, 8.0, p.y);
  return mix(c, skyBase(d) * 1.12, max(fogAmount(p), sea));
}

varying vec3 vPos;
varying vec3 vRest;
varying vec3 vNor;
varying vec3 vCol;
varying vec3 vGlow;
varying vec2 vUv;
varying vec2 vMat;

vec3 bump(vec3 n, vec2 q, float scale, float amount) {
  float c = texture2D(uNoise, q * scale).r;
  float dx = texture2D(uNoise, q * scale + vec2(0.008, 0.0)).r - c;
  float dy = texture2D(uNoise, q * scale + vec2(0.0, 0.008)).r - c;
  return normalize(n + vec3(-dx, 0.0, -dy) * amount);
}

void main() {
  float mat = floor(vMat.x + 0.5);
  vec3 N = normalize(vNor) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 V = normalize(uEye - vPos);
  vec3 alb = vCol;
  vec3 glow = vGlow;
  vec3 emit = vec3(0.0);
  float moonWrap = 0.0;
  float rim = 0.10;
  vec2 q = abs(N.y) > 0.6 ? vRest.xz : vec2(vRest.x + vRest.z, vRest.y);

  if (mat == 1.0) {
    N = bump(N, q, 0.16, 5.0);
#ifndef LITE
    N = bump(N, q, 0.9, 1.6);
#endif
    moonWrap = 0.25;
    rim = 0.22;
    float grain = texture2D(uNoise, q * 3.1).b;
    float spark = step(0.986, grain) * step(0.55, fract(grain * 91.0 + dot(V, vec3(7.0, 5.0, 9.0))));
    emit += vec3(0.5, 0.7, 1.0) * spark * 0.35 * exp(-length(vPos - uEye) * 0.09) + glow * spark * 0.8;
  } else if (mat == 0.0) {
    alb *= 0.65 + 0.7 * texture2D(uNoise, q * 0.35).r;
  } else if (mat == 2.0) {
    alb *= 0.5 + texture2D(uNoise, vec2(q.x * 1.4, q.y * 0.18)).g;
  } else if (mat == 6.0) {
    vec2 b = q * vec2(1.6, 3.4);
    b.x += 0.5 * mod(floor(b.y), 2.0);
    vec2 f = abs(fract(b) - 0.5);
    float joint = smoothstep(0.40, 0.48, max(f.x, f.y));
    alb *= (0.6 + 0.8 * texture2D(uNoise, floor(b) * 0.137).b) * (1.0 - 0.6 * joint);
  } else if (mat == 3.0) {
    // Lit room behind mullions, brighter low down, with curtains at the sides.
    vec2 g = abs(fract(vUv * vec2(2.0, 3.0)) - 0.5);
    float bars = 1.0 - smoothstep(0.42, 0.46, max(g.x, g.y));
    float curtain = smoothstep(0.02, 0.30, vUv.x) * smoothstep(0.02, 0.30, 1.0 - vUv.x);
    float room = 0.45 + 0.75 * exp(-6.0 * dot(vUv - vec2(0.3 + 0.4 * vCol.r, 0.45), vUv - vec2(0.3 + 0.4 * vCol.r, 0.45)));
    vec3 tone = mix(vec3(1.0, 0.20, 0.025), vec3(1.0, 0.34, 0.07), vCol.g);
    emit += tone * vMat.y * bars * room * mix(0.35, 1.0, curtain) * 0.50;
    // A small tree or a pair of candles on the sill, and frost creeping in from the pane corners.
    vec2 w = vUv - vec2(0.5, 0.04);
    if (vCol.b < 0.4) {
      float tree = smoothstep(0.02, -0.02, abs(w.x) - 0.24 * (1.0 - fract(w.y * 4.5) * 0.35) * (1.0 - w.y / 0.62)) * smoothstep(0.0, 0.02, w.y) * smoothstep(0.64, 0.60, w.y);
      float lamp = smoothstep(0.80, 0.92, texture2D(uNoise, vUv * vec2(1.1, 1.7) + vCol.r).b);
      emit *= 1.0 - 0.72 * tree;
      emit += vec3(1.0, 0.45, 0.15) * tree * lamp * bars * 1.2;
    } else {
      vec2 c = vec2(abs(w.x) - 0.2, (w.y - 0.26) * 0.8);
      emit += vec3(1.0, 0.62, 0.25) * bars * (exp(-420.0 * dot(c, c)) * 1.5 + exp(-26.0 * dot(c, c)) * 0.22);
    }
    float frost = smoothstep(0.52, 0.80, g.x + g.y + 0.25 * (texture2D(uNoise, q * 0.9).r - 0.5) - 0.18 * vUv.y) * bars;
    emit = mix(emit, vec3(0.30, 0.34, 0.46), frost * 0.55);
    alb = mix(vec3(0.17, 0.085, 0.05), vec3(0.02), bars);
  } else if (mat == 4.0) {
    N = bump(N, q, 0.35, 3.0);
    float vein = texture2D(uNoise, q * 0.22).r;
    float f = pow(1.0 - abs(dot(N, V)), 2.4);
    emit += vec3(0.05, 0.19, 0.42) * (0.20 + 1.5 * f) + vec3(0.12, 0.34, 0.60) * smoothstep(0.035, 0.0, abs(vein - 0.5)) * 0.5;
    rim = 0.5;
  } else if (mat == 5.0) {
    vec3 r = reflect(-V, N);
    float f = 0.25 + 0.75 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
    float town = texture2D(uNoise, r.xz * 0.9 + r.y).g;
    vec3 env = skyBase(vec3(r.x, abs(r.y), r.z)) * 3.0 + vec3(1.0, 0.38, 0.09) * smoothstep(0.60, 0.72, town) * smoothstep(0.35, -0.25, r.y) * 1.6;
    env += vec3(0.8, 0.9, 1.0) * pow(max(dot(r, uMoon), 0.0), 220.0) * 6.0;
    emit += mix(alb, vec3(0.8), f * 0.5) * env + alb * 0.05;
    alb *= 0.25;
  } else if (mat == 7.0) {
    alb *= 0.5 + texture2D(uNoise, q * 1.7).g;
  } else if (mat == 11.0) {
    // Fir bough: snow lies on top and frays into needles towards the rim (v = 0); the underside stays dark.
    float clump = texture2D(uNoise, q * 0.42).r * 0.6 + texture2D(uNoise, q * 1.9).g * 0.4;
    float frost = gl_FrontFacing ? smoothstep(0.10, 0.44, vUv.y + (clump - 0.5) * 0.75) : 0.0;
    alb = mix(vCol * (0.5 + 1.3 * clump), vec3(0.50, 0.62, 0.92), frost * 0.9);
    moonWrap = 0.25 * frost;
    rim = 0.10 + 0.12 * frost;
  } else if (mat == 8.0) {
    emit += vCol * 2.1;
  } else if (mat == 9.0) {
    float s = sin((vUv.x * 150.0 + vUv.y * 6.2831));
    alb = mix(vCol, vec3(0.75, 0.8, 0.95), smoothstep(-0.12, 0.12, s));
    glow *= 1.2;
    rim = 0.35;
  }

  if (mat == 10.0) {
    // Backdrop: moonlit silhouettes under a fixed haze, sinking into valley mist.
    vec3 d = normalize(vPos - uEye);
    d.y = max(d.y, 0.02);
    N = bump(N, vec2(vRest.x + vRest.z * 0.5, vRest.y + vRest.z * 0.5), 0.016, 7.0);
    N = bump(N, vec2(vRest.x + vRest.z * 0.5, vRest.y + vRest.z * 0.5), 0.06, 3.0);
    vec3 lit = alb * (vec3(0.020, 0.036, 0.105) + vec3(0.085, 0.165, 0.420) * max(dot(N, uMoon) + 0.15, 0.0) + vec3(0.80, 0.34, 0.13) * max(dot(N, uSun), 0.0) * 0.55);
    // Wooded lower slopes and wind-cut snow above, both finer than the mesh.
    vec2 face = vec2(vRest.x + vRest.z * 0.6, vRest.y * 1.6 + vRest.z * 0.35);
    float grove = smoothstep(0.36, 0.52, texture2D(uNoise, face * 0.009).r) * smoothstep(120.0, 30.0, vRest.y);
    float crown = texture2D(uNoise, face * 0.085).a;
    float snowy = step(0.3, vCol.r);
    lit = mix(lit, lit * (0.16 + 0.55 * crown), grove * snowy * 0.85);
    lit *= mix(1.0, 0.55 + 0.9 * texture2D(uNoise, face * vec2(0.030, 0.012)).r, snowy);
    lit *= 0.7 + 0.6 * texture2D(uNoise, face * 0.011).r;
    float mist = clamp(vMat.y + 0.45 * exp(-max(vPos.y, 0.0) * 0.045), 0.0, 0.96);
    gl_FragColor = vec4(mix(lit, skyBase(d) * 1.25, mist), 1.0);
    return;
  }

  float moon = max((dot(N, uMoon) + moonWrap) / (1.0 + moonWrap), 0.0);
  vec3 ambient = mix(vec3(0.006, 0.009, 0.030), vec3(0.016, 0.032, 0.105), N.y * 0.5 + 0.5) * (mat == 6.0 ? 2.6 : 1.0);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
  vec3 gold = vec3(0.95, 0.38, 0.12) * max(dot(N, uSun), 0.0) * sunReach(vPos);
  vec3 c = alb * (ambient + vec3(0.10, 0.19, 0.46) * moon + gold + glow) + emit;
  c += vec3(0.05, 0.10, 0.28) * fres * rim * (0.35 + 0.65 * max(N.y, 0.0));
  gl_FragColor = vec4(applyFog(c, vPos), 1.0);
}
`,Mf=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;

vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0085, 0.0230, 0.0960), vec3(0.0006, 0.0018, 0.0130), pow(h, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.008, 0.022, 0.078) * pow(m, 5.0);
  c += vec3(0.030, 0.058, 0.150) * pow(m, 60.0);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(0.040, 0.018, 0.070) * pow(s, 3.0) + vec3(0.26, 0.085, 0.045) * pow(s, 30.0);
  return c;
}

/** Low golden light: full on the snowfield, a hint on whatever rises above the streets. */
float sunReach(vec3 p) {
  return max(smoothstep(-405.0, -432.0, p.z), smoothstep(12.0, 50.0, p.y) * 0.30);
}

float fogAmount(vec3 p) {
  float dist = length(p - uEye);
  float low = mix(0.35, 1.0, exp(-max(p.y, 0.0) * 0.035));
  return 1.0 - exp(-pow(dist * uFog, 1.35) * low);
}

vec3 applyFog(vec3 c, vec3 p) {
  vec3 d = normalize(p - uEye);
  d.y = max(d.y, 0.015);
  // Beyond the last cliff everything sinks into a sea of cloud.
  float sea = smoothstep(-478.0, -505.0, p.z) * smoothstep(13.8, 8.0, p.y);
  return mix(c, skyBase(d) * 1.12, max(fogAmount(p), sea));
}

uniform mat4 uMirrorMatrix;
attribute vec3 aGlow;
/** wetness, ice, moon visibility */
attribute vec3 aGround;
varying vec3 vPos;
varying vec3 vNor;
varying vec3 vGlow;
varying vec3 vGround;
varying vec4 vMirror;
void main() {
  vPos = position;
  vNor = normal;
  vGlow = aGlow;
  vGround = aGround;
  vMirror = uMirrorMatrix * vec4(position.x, 0.0, position.z, 1.0);
  gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
}
`,Sf=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;

vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0085, 0.0230, 0.0960), vec3(0.0006, 0.0018, 0.0130), pow(h, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.008, 0.022, 0.078) * pow(m, 5.0);
  c += vec3(0.030, 0.058, 0.150) * pow(m, 60.0);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(0.040, 0.018, 0.070) * pow(s, 3.0) + vec3(0.26, 0.085, 0.045) * pow(s, 30.0);
  return c;
}

/** Low golden light: full on the snowfield, a hint on whatever rises above the streets. */
float sunReach(vec3 p) {
  return max(smoothstep(-405.0, -432.0, p.z), smoothstep(12.0, 50.0, p.y) * 0.30);
}

float fogAmount(vec3 p) {
  float dist = length(p - uEye);
  float low = mix(0.35, 1.0, exp(-max(p.y, 0.0) * 0.035));
  return 1.0 - exp(-pow(dist * uFog, 1.35) * low);
}

vec3 applyFog(vec3 c, vec3 p) {
  vec3 d = normalize(p - uEye);
  d.y = max(d.y, 0.015);
  // Beyond the last cliff everything sinks into a sea of cloud.
  float sea = smoothstep(-478.0, -505.0, p.z) * smoothstep(13.8, 8.0, p.y);
  return mix(c, skyBase(d) * 1.12, max(fogAmount(p), sea));
}

uniform sampler2D uReflection;
varying vec3 vPos;
varying vec3 vNor;
varying vec3 vGlow;
varying vec3 vGround;
varying vec4 vMirror;

void main() {
  vec2 q = vPos.xz;
  vec3 V = normalize(uEye - vPos);
  float dist = length(uEye - vPos);
  float near = exp(-dist * 0.045);
  float wet = vGround.x;
  float ice = vGround.y;

  // Snow: broad drifts, then crusty small relief that fades with distance.
  float e = 0.008;
  float c0 = texture2D(uNoise, q * 0.11).r;
  vec2 g0 = vec2(texture2D(uNoise, q * 0.11 + vec2(e, 0.0)).r, texture2D(uNoise, q * 0.11 + vec2(0.0, e)).r) - c0;
  float c1 = texture2D(uNoise, q * 0.55).a;
  vec2 g1 = vec2(texture2D(uNoise, q * 0.55 + vec2(e, 0.0)).a, texture2D(uNoise, q * 0.55 + vec2(0.0, e)).a) - c1;
  vec3 N = normalize(vNor + vec3(-g0.x, 0.0, -g0.y) * 4.0 + vec3(-g1.x, 0.0, -g1.y) * 5.0 * (0.25 + 0.75 * near) * (1.0 - 0.65 * smoothstep(-396.0, -430.0, vPos.z)));

  // Slopes: drifts and wind ridges large enough to read from far above.
  float slope = 1.0 - smoothstep(0.02, 0.35, wet);
  float d0 = texture2D(uNoise, q * 0.024).r;
  float d1 = texture2D(uNoise, q * vec2(0.075, 0.036) + 0.3).a;
  vec2 dg = vec2(texture2D(uNoise, q * 0.024 + vec2(e, 0.0)).r, texture2D(uNoise, q * 0.024 + vec2(0.0, e)).r) - d0;
  vec2 dh = vec2(texture2D(uNoise, q * vec2(0.075, 0.036) + 0.3 + vec2(e, 0.0)).a, texture2D(uNoise, q * vec2(0.075, 0.036) + 0.3 + vec2(0.0, e)).a) - d1;
  float away = smoothstep(10.0, 60.0, dist) * slope;
  N = normalize(N - vec3(dg.x, 0.0, dg.y) * 6.0 * away - vec3(dh.x, 0.0, dh.y) * 2.6 * away);

  // Snowfield: rounded pillows that catch the low sun on one side.
  float field = smoothstep(-396.0, -430.0, vPos.z);
  float p0 = texture2D(uNoise, q * 0.085).a;
  float crest = 0.0;
  if (field > 0.0) {
    vec2 a = vec2(texture2D(uNoise, q * 0.085 + vec2(e, 0.0)).a, texture2D(uNoise, q * 0.085 + vec2(0.0, e)).a) - p0;
    vec2 b = vec2(texture2D(uNoise, q * 0.23 + 0.4 + vec2(e, 0.0)).a, texture2D(uNoise, q * 0.23 + 0.4 + vec2(0.0, e)).a) - texture2D(uNoise, q * 0.23 + 0.4).a;
    crest = smoothstep(0.34, 0.74, p0 * 0.62 + texture2D(uNoise, q * 0.23 + 0.4).a * 0.38);
    N = normalize(N - vec3(a.x, 0.0, a.y) * 1.2 * field - vec3(b.x, 0.0, b.y) * 1.1 * field * (0.2 + 0.8 * near));
  }

  // Road: packed snow left between dark wheel tracks that run along the street.
  float track = texture2D(uNoise, q * vec2(0.23, 0.035)).r * 0.6 + texture2D(uNoise, q * vec2(0.9, 0.16)).a * 0.4;
  float crust = smoothstep(0.50, 0.60, track + (1.0 - wet) * 0.6) * (1.0 - ice);
  float snow = clamp(mix(1.0, crust, smoothstep(0.02, 0.35, wet)), 0.0, 1.0);

  float moon = max((dot(N, uMoon) + 0.2) / 1.2, 0.0) * vGround.z;
  vec3 ambient = vec3(0.012, 0.025, 0.088) * (0.55 + 0.45 * vGround.z);
  vec3 warm = vGlow * (0.65 + 0.9 * clamp(N.y - 0.55 + (c1 - 0.5) * 1.3, 0.0, 1.0));
  vec3 snowCol = vec3(0.60, 0.70, 0.95) * (0.72 + 0.5 * c1) * mix(1.0, 0.62 + 0.62 * d1, away * 0.8) * mix(1.0, 0.88 + 0.18 * crest, field) * (ambient + vec3(0.075, 0.150, 0.400) * moon * (1.0 - 0.55 * field) + warm + vec3(1.70, 0.60, 0.075) * smoothstep(-0.05, 0.55, dot(N, uSun)) * (0.72 + 0.38 * crest) * field);
  float grain = texture2D(uNoise, q * 2.7).b;
  float spark = step(0.988, grain) * step(0.5, fract(grain * 77.0 + dot(V, vec3(9.0, 4.0, 7.0))));
  snowCol += (vec3(0.4, 0.6, 1.0) * 0.4 * moon + vGlow * 1.5) * spark * exp(-dist * 0.08);

  // Mirror: rippled normal plus a vertical smear, as light behaves on wet stone.
  vec2 rip = (vec2(texture2D(uNoise, q * vec2(0.55, 0.20)).r, texture2D(uNoise, q * vec2(0.40, 0.30) + 0.37).a) - 0.5);
  float rough = mix(0.11, 0.030, ice);
  vec2 uv = vMirror.xy / vMirror.w + rip * rough * vec2(0.55, 1.0);
  float smear = mix(0.030, 0.007, ice);
  vec3 refl = texture2D(uReflection, uv).rgb * 0.34;
  refl += texture2D(uReflection, uv + vec2(0.0, smear)).rgb * 0.22;
  refl += texture2D(uReflection, uv - vec2(0.0, smear)).rgb * 0.22;
#ifdef LITE
  refl *= 1.28;
#else
  refl += texture2D(uReflection, uv + vec2(0.0, smear * 2.3)).rgb * 0.11;
  refl += texture2D(uReflection, uv - vec2(0.0, smear * 2.3)).rgb * 0.11;
#endif

  float fres = pow(1.0 - max(V.y, 0.0), 3.0);
  vec3 stone = vec3(0.022, 0.028, 0.050) * (0.4 + 1.2 * c1) * (ambient * 3.0 + vGlow * 1.3 + vec3(0.10, 0.2, 0.5) * moon);
  float puddle = 0.45 + 0.55 * smoothstep(0.62, 0.40, texture2D(uNoise, q * 0.19 + 0.21).a);
  vec3 roadCol = stone + refl * (0.30 + 0.95 * fres) * puddle;

  float vein = abs(texture2D(uNoise, q * 0.045).r - 0.5) + 0.35 * abs(texture2D(uNoise, q * 0.21).a - 0.5);
  float crack = smoothstep(0.020, 0.0, vein) * (0.3 + 0.7 * near);
  float frost = smoothstep(0.52, 0.72, texture2D(uNoise, q * 0.06 + 0.5).a) * 0.35;
  vec3 iceCol = vec3(0.004, 0.014, 0.040) + refl * (0.36 + 0.72 * fres) * (1.0 - frost * 0.6);
  iceCol += vec3(0.10, 0.22, 0.45) * crack * 0.45 + snowCol * frost * 0.55;

  vec3 c = mix(mix(roadCol, iceCol, ice), snowCol, snow);
  gl_FragColor = vec4(applyFog(c, vPos), 1.0);
}
`,Qo=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;

vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0085, 0.0230, 0.0960), vec3(0.0006, 0.0018, 0.0130), pow(h, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.008, 0.022, 0.078) * pow(m, 5.0);
  c += vec3(0.030, 0.058, 0.150) * pow(m, 60.0);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(0.040, 0.018, 0.070) * pow(s, 3.0) + vec3(0.26, 0.085, 0.045) * pow(s, 30.0);
  return c;
}

/** Low golden light: full on the snowfield, a hint on whatever rises above the streets. */
float sunReach(vec3 p) {
  return max(smoothstep(-405.0, -432.0, p.z), smoothstep(12.0, 50.0, p.y) * 0.30);
}

float fogAmount(vec3 p) {
  float dist = length(p - uEye);
  float low = mix(0.35, 1.0, exp(-max(p.y, 0.0) * 0.035));
  return 1.0 - exp(-pow(dist * uFog, 1.35) * low);
}

vec3 applyFog(vec3 c, vec3 p) {
  vec3 d = normalize(p - uEye);
  d.y = max(d.y, 0.015);
  // Beyond the last cliff everything sinks into a sea of cloud.
  float sea = smoothstep(-478.0, -505.0, p.z) * smoothstep(13.8, 8.0, p.y);
  return mix(c, skyBase(d) * 1.12, max(fogAmount(p), sea));
}


#ifdef LITE
#define LARGEST 0.13
#else
#define LARGEST 0.24
#endif
float bobOffset(vec2 bob) { return bob.x * sin(uTime * 0.55 + bob.y); }

uniform float uPixels;
uniform float uBoost;
uniform float uReveal;
/** Seconds since the coloured wave left the town tree, and how strongly it shows. */
uniform vec2 uWave;
/** How far up the town tree is lit, and how dark the rest of it is. */
uniform vec2 uGrand;
uniform vec3 uBall;
uniform vec3 uTree;
uniform float uMirror;
#ifdef PLACED
uniform mat4 uPlace;
#endif
attribute vec3 aCol;
/** size, phase, kind */
attribute vec3 aInfo;
attribute vec2 aBob;
varying vec3 vCol;
varying float vSoft;

vec3 spin(vec3 p, vec3 c, float a) {
  vec2 d = p.xz - c.xz;
  float s = sin(a), k = cos(a);
  return vec3(c.x + d.x * k - d.y * s, p.y, c.z + d.x * s + d.y * k);
}

void main() {
  vec3 p = position;
  float size = aInfo.x;
  float phase = aInfo.y;
  float kind = aInfo.z;
  float pulse = 0.78 + 0.22 * sin(uTime * (0.7 + 2.3 * fract(phase * 7.13)) + phase * 40.0);
  if (kind > 0.5 && kind < 1.5) pulse = 0.5 + 1.1 * pow(0.5 + 0.5 * sin(phase * 60.0 - uTime * 1.9), 3.0);
  if (kind > 1.5 && kind < 2.5) {
    p = spin(p, uBall, uTime * (0.05 + 0.08 * phase));
    p.y += sin(uTime * 0.4 + phase * 30.0) * 0.8;
  }
  if (kind > 6.5) {
    float life = fract(phase + uTime * 0.045);
    p += vec3(sin(uTime * 0.3 + p.x) * 0.5 + 1.6 * life, 7.0 * life, 0.4 * life);
    size *= 0.35 + 1.5 * life;
    pulse = smoothstep(0.0, 0.15, life) * (1.0 - life) * (1.0 - life);
  } else if (kind > 5.5) pulse = 0.55 + 1.0 * pow(0.5 + 0.5 * sin(phase * 40.0 - uTime * 1.2), 2.0);
  if (kind > 3.5 && kind < 4.5) {
    p.y = mod(p.y + uTime * (0.7 + phase * 0.6), 170.0);
    p.x += sin(uTime * 0.13 + phase * 50.0) * 5.0;
    pulse *= smoothstep(0.0, 14.0, p.y) * smoothstep(170.0, 130.0, p.y);
  }
  if (kind > 2.5 && kind < 3.5) {
    p = spin(p, uTree, uTime * 0.045);
    pulse = 0.6 + 0.8 * pow(0.5 + 0.5 * sin(phase * 34.0 - uTime * 1.3), 2.0);
  }
#ifdef PLACED
  p.y += aBob.x * sin(uTime * 5.0 + aBob.y);
  p = (uPlace * vec4(p, 1.0)).xyz;
#else
  p.y += bobOffset(aBob);
#endif
  vec3 tint = aCol;
  vec2 town = p.xz - vec2(0.0, -140.0);
  if (uGrand.y > 0.0 && dot(town, town) < 90.0 && p.y < 27.0) pulse *= mix(1.0, smoothstep(p.y / 26.0 - 0.02, p.y / 26.0 + 0.04, uGrand.x), uGrand.y);
  if (uWave.y > 0.0) {
    float age = uWave.x - length(town) / 52.0;
    if (age > 0.0) {
      vec3 hue = 0.5 + 0.5 * cos(6.2832 * (age * 0.16 - length(town) * 0.006 + phase * 0.12 + vec3(0.0, 0.33, 0.67)));
      tint = mix(tint, hue * hue * max(tint.r, tint.b) * 1.7, uWave.y * 0.85 * smoothstep(0.0, 0.5, age));
      pulse *= 1.0 + 4.5 * exp(-age * 1.9) * uWave.y;
    }
  }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  // The sprite is wider than the bulb so the halo has room; tiny sprites trade size for brightness.
  float px = size * 3.4 * uPixels / max(-mv.z, 0.1);
  float shown = clamp(px, 1.6, uPixels * LARGEST);
  float keep = min(1.0, px / shown);
  gl_PointSize = shown;
  float haze = exp(-pow(length(p - uEye) * uFog, 1.35) * 0.55);
  if (kind > 3.5) haze = max(haze, 0.62);
  float clip = uMirror > 0.5 && p.y < 0.0 ? 0.0 : 1.0;
  // From the summit the far town may shine brighter than its size allows.
  vSoft = step(6.5, kind);
  vCol = tint * uBoost * pulse * mix(keep * keep, keep * 1.15, uReveal) * haze * clip;
}
`,xs=`
precision highp float;
varying vec3 vCol;
varying float vSoft;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float fade = 1.0 - d;
  float core = smoothstep(0.34, 0.12, d);
  float halo = fade * fade * exp(-d * 3.6);
  vec3 c = vCol * vec3(1.0, 0.80, 0.55) * halo * 0.80 + (vCol * 1.8 + vec3(0.30, 0.20, 0.06) * dot(vCol, vec3(0.5))) * core;
  gl_FragColor = vec4(mix(c, vCol * fade * fade, vSoft), 1.0);
}
`,bf=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,ea=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;

vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0085, 0.0230, 0.0960), vec3(0.0006, 0.0018, 0.0130), pow(h, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.008, 0.022, 0.078) * pow(m, 5.0);
  c += vec3(0.030, 0.058, 0.150) * pow(m, 60.0);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(0.040, 0.018, 0.070) * pow(s, 3.0) + vec3(0.26, 0.085, 0.045) * pow(s, 30.0);
  return c;
}

/** Low golden light: full on the snowfield, a hint on whatever rises above the streets. */
float sunReach(vec3 p) {
  return max(smoothstep(-405.0, -432.0, p.z), smoothstep(12.0, 50.0, p.y) * 0.30);
}

float fogAmount(vec3 p) {
  float dist = length(p - uEye);
  float low = mix(0.35, 1.0, exp(-max(p.y, 0.0) * 0.035));
  return 1.0 - exp(-pow(dist * uFog, 1.35) * low);
}

vec3 applyFog(vec3 c, vec3 p) {
  vec3 d = normalize(p - uEye);
  d.y = max(d.y, 0.015);
  // Beyond the last cliff everything sinks into a sea of cloud.
  float sea = smoothstep(-478.0, -505.0, p.z) * smoothstep(13.8, 8.0, p.y);
  return mix(c, skyBase(d) * 1.12, max(fogAmount(p), sea));
}

uniform float uAurora;
uniform vec3 uMeteorHead;
uniform vec3 uMeteorTail;
uniform float uMeteor;
#ifdef SKY_READ
uniform sampler2D uPanorama;
#endif
#ifdef SKY_BAKE
varying vec2 vUv;
#else
varying vec3 vDir;
#endif
/** The painted sky starts this far (radians) below the horizon. */
const float LOW = 0.06;

/** One placed cloud: centre and radii in turns; 1 at the heart, 0 at the rim, negative outside. */
float mound(vec2 p, vec2 c, vec2 r) {
  vec2 d = p - c;
  d.x -= floor(d.x + 0.5);
  d /= r;
  d.y *= d.y < 0.0 ? 1.7 : 1.0;
  return 1.0 - length(d);
}

/**
 * Cloud density on an unrolled sky: p is (azimuth, elevation) in turns, azimuth 0.25 is east.
 * A few large clouds are placed by hand and the rest of the sky stays open to the stars.
 */
// Fixed level: automatic mip selection draws a line where the sky angle wraps.
vec4 skyNoise(vec2 p) { return textureLod(uNoise, p, 0.0); }

float cloud(vec2 p) {
  float w = uTime * 0.00016;
  vec2 q = p - vec2(uTime * 0.00010, 0.0);
  float e = mound(q, vec2(0.325, 0.082), vec2(0.066, 0.058));
  e = max(e, mound(q, vec2(0.215, 0.040), vec2(0.060, 0.026)));
  e = max(e, mound(q, vec2(0.170, 0.128), vec2(0.040, 0.034)));
  e = max(e, mound(q, vec2(0.030, 0.034), vec2(0.115, 0.017)));
  e = max(e, mound(q, vec2(0.082, 0.135), vec2(0.050, 0.042)));
  e = max(e, mound(q, vec2(0.965, 0.112), vec2(0.036, 0.026)));
  e = max(e, mound(q, vec2(0.058, 0.080), vec2(0.026, 0.018)));
  e = max(e, mound(q, vec2(0.905, 0.075), vec2(0.050, 0.036)));
  e = max(e, mound(q, vec2(0.700, 0.070), vec2(0.085, 0.046)));
  e = max(e, mound(q, vec2(0.500, 0.105), vec2(0.060, 0.045)));
  e = max(e, (0.016 - p.y) * 26.0);
  float mass = textureLod(uNoise, p * 6.0 + vec2(w * 6.0, 0.62), 0.0).r;
  float puff = textureLod(uNoise, p * 5.0 + vec2(w * 5.0, 0.1), 0.0).a * 0.50 + textureLod(uNoise, p * 13.0 + vec2(w * 13.0, 0.3), 0.0).a * 0.31 + textureLod(uNoise, p * 37.0, 0.0).a * 0.19;
  return 0.50 + clamp(e, -1.0, 0.75) * 0.27 + (puff - 0.5) * 0.36 + (mass - 0.5) * 0.30;
}

float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }

void main() {
#ifdef SKY_BAKE
  float az = (vUv.x - 0.5) * 6.2831853, el = vUv.y * (1.5707963 + LOW) - LOW;
  vec3 d = vec3(sin(az) * cos(el), sin(el), -cos(az) * cos(el));
#else
  vec3 d = normalize(vDir);
#endif
#ifdef SKY_READ
  vec3 c = vec3(0.0);
#else
  vec3 c = skyBase(d);
#endif
  float cover = 0.0;
  float up = smoothstep(-0.02, 0.10, d.y);
  float m = max(dot(d, uMoon), 0.0);

#ifndef SKY_BAKE
  vec3 cell = d * 95.0;
  vec3 id = floor(cell);
  float h = hash(id);
  float star = step(0.975, h) * smoothstep(0.16, 0.0, length(fract(cell) - 0.5 - 0.25 * (vec3(hash(id + 1.0), hash(id + 2.0), hash(id + 3.0)) - 0.5)));
  c += mix(vec3(0.6, 0.75, 1.0), vec3(1.0, 0.62, 0.34), hash(id + 5.0)) * star * (0.5 + 0.5 * sin(uTime * 1.6 + h * 900.0)) * 1.1 * up;

#endif
#ifndef SKY_READ
  // Electric-blue streaks raking across the upper sky.
  if (d.y > 0.0) {
    vec2 p = d.xz / (d.y + 0.30);
    vec2 r = vec2(p.x * 0.80 + p.y * 0.60, p.y * 0.80 - p.x * 0.60);
    float comb = texture2D(uNoise, vec2(r.x * 0.045 + uTime * 0.0012, r.y * 0.95)).g;
    float patchy = smoothstep(0.50, 0.70, texture2D(uNoise, p * 0.075 + 0.17).r);
    c += vec3(0.030, 0.105, 0.62) * smoothstep(0.42, 0.78, comb) * patchy * smoothstep(0.05, 0.30, d.y) * 0.42;
  }

  // Aurora: a stack of thin slices through folded curtains.
  if (uAurora > 0.01 && d.y > 0.02) {
    // Beyond its usual strength the single curtain unfolds into many that span the sky.
    float full = clamp(uAurora - 1.4, 0.0, 1.0);
    vec3 a = vec3(0.0);
    for (int i = 0; i < AURORA_STEPS; i++) {
      float t = float(i) / float(AURORA_STEPS);
      vec2 p = d.xz / (d.y + 0.22) * (0.75 + t * 0.55);
      float fold = texture2D(uNoise, p * 0.085 + vec2(uTime * 0.0016, 0.13)).r;
      float ray = texture2D(uNoise, vec2(p.x * 0.42 + fold * 1.6 + uTime * 0.004, 0.31)).a;
      float band = smoothstep(0.050, 0.0, abs(fold - 0.52));
      if (full > 0.0) {
        float wide = texture2D(uNoise, p * 0.15 + vec2(0.37 - uTime * 0.0022, 0.6 + fold * 0.12)).r;
        band += full * 0.8 * smoothstep(0.075, 0.0, abs(fract(wide * 3.0) - 0.5) / 3.0);
      }
      vec3 tint = mix(vec3(0.05, 0.95, 0.42), vec3(0.42, 0.12, 0.95), smoothstep(0.1, mix(0.95, 0.55, full), t));
      tint = mix(tint, tint.brg + vec3(0.1, 0.0, 0.1), full * smoothstep(0.55, 0.70, texture2D(uNoise, p * 0.05 + 0.4).r));
      a += tint * band * (0.10 + 1.5 * smoothstep(0.35, 0.75, ray)) * (1.0 - t) * (1.0 - t);
    }
    c += a / float(AURORA_STEPS) * 0.85 * min(uAurora, 1.4) * smoothstep(0.03, 0.30, d.y) * (1.0 - 0.75 * pow(m, 5.0));
  }

#endif
#ifndef SKY_BAKE
  // Moon disc with soft maria.
  vec3 side = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
  vec3 top = cross(side, uMoon);
  vec2 mu = vec2(dot(d, side), dot(d, top)) / 0.052;
  float md = length(mu);
  float disc = smoothstep(1.0, 0.94, md) * step(0.0, dot(d, uMoon));
  float maria = smoothstep(0.42, 0.62, texture2D(uNoise, mu * 0.13 + 0.42).r) * 0.55 + 0.35 * texture2D(uNoise, mu * 0.45).g;
  vec3 moonCol = vec3(0.70, 0.86, 1.10) * (1.45 - 1.35 * maria) * (1.0 - 0.25 * md * md);
  c = mix(c, moonCol, disc);
  c += vec3(0.10, 0.18, 0.36) * exp(-max(md - 1.0, 0.0) * 0.75) * (1.0 - disc) * 0.30;

  float s = max(dot(d, uSun), 0.0);
  float sd = length(d - uSun) / 0.034;
  c += vec3(3.2, 2.6, 1.9) * smoothstep(1.0, 0.86, sd) + vec3(1.0, 0.42, 0.20) * exp(-sd * 0.42) * 0.8;

#endif
#ifndef SKY_READ
  // Towering clouds: dark bodies whose edges burn silver by the moon and gold by the sun.
  if (d.y > -0.01) {
    const float TURN = 6.2831853;
    vec2 p = vec2(atan(d.x, -d.z), asin(clamp(d.y, -1.0, 1.0))) / TURN;
    vec2 moonAt = vec2(atan(uMoon.x, -uMoon.z), asin(uMoon.y)) / TURN;
    vec2 sunAt = vec2(atan(uSun.x, -uSun.z), asin(uSun.y)) / TURN;
    vec2 toMoon = moonAt - p;
    vec2 toSun = sunAt - p;
    toMoon.x -= floor(toMoon.x + 0.5);
    toSun.x -= floor(toSun.x + 0.5);
    float n = cloud(p);
    cover = smoothstep(0.510, 0.545, n) * smoothstep(0.0, 0.05, d.y) * smoothstep(0.97, 0.75, d.y);
    if (cover > 0.0) {
      float body = smoothstep(0.53, 0.70, n);
      float byMoon = clamp((n - cloud(p + normalize(toMoon + 1e-5) * 0.009)) * 11.0 + 0.28, 0.0, 1.4);
      float bySun = clamp((n - cloud(p + normalize(toSun + 1e-5) * 0.009)) * 11.0 + 0.28, 0.0, 1.4);
      float goldFall = 0.05 + 1.25 * exp(-length(toSun) * 7.5);
      float moonFall = 0.10 + 1.35 * exp(-length(toMoon) * 11.0);
      vec3 shade = mix(vec3(0.010, 0.019, 0.060), vec3(0.050, 0.026, 0.044), clamp(goldFall, 0.0, 1.0));
      vec3 lit = vec3(0.10, 0.27, 0.80) * byMoon * moonFall + vec3(1.20, 0.56, 0.27) * bySun * goldFall;
      c = mix(c, shade * (0.6 + n) + lit * mix(1.0, 0.30, body), cover * 0.96);
    }
  }

#endif
#ifdef SKY_READ
  vec4 painted = textureLod(uPanorama, vec2(atan(d.x, -d.z) / 6.2831853 + 0.5, (asin(clamp(d.y, -1.0, 1.0)) + LOW) / (1.5707963 + LOW)), 0.0);
  c = painted.rgb + c * (1.0 - painted.a);
#endif
#ifndef SKY_BAKE
  if (uMeteor > 0.0) {
    vec3 ab = uMeteorHead - uMeteorTail;
    float t = clamp(dot(d - uMeteorTail, ab) / dot(ab, ab), 0.0, 1.0);
    float far = length(d - uMeteorTail - ab * t);
    c += vec3(0.85, 0.93, 1.0) * uMeteor * t * t * (smoothstep(0.0028, 0.0, far) * 2.6 + exp(-far * 210.0) * 0.5);
  }
#endif
  gl_FragColor = vec4(c, cover * 0.96);
}
`,Ef=`
varying vec3 vPos;
varying vec3 vNor;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPos = w.xyz;
  vNor = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,wf=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;

vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0085, 0.0230, 0.0960), vec3(0.0006, 0.0018, 0.0130), pow(h, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.008, 0.022, 0.078) * pow(m, 5.0);
  c += vec3(0.030, 0.058, 0.150) * pow(m, 60.0);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(0.040, 0.018, 0.070) * pow(s, 3.0) + vec3(0.26, 0.085, 0.045) * pow(s, 30.0);
  return c;
}

/** Low golden light: full on the snowfield, a hint on whatever rises above the streets. */
float sunReach(vec3 p) {
  return max(smoothstep(-405.0, -432.0, p.z), smoothstep(12.0, 50.0, p.y) * 0.30);
}

float fogAmount(vec3 p) {
  float dist = length(p - uEye);
  float low = mix(0.35, 1.0, exp(-max(p.y, 0.0) * 0.035));
  return 1.0 - exp(-pow(dist * uFog, 1.35) * low);
}

vec3 applyFog(vec3 c, vec3 p) {
  vec3 d = normalize(p - uEye);
  d.y = max(d.y, 0.015);
  // Beyond the last cliff everything sinks into a sea of cloud.
  float sea = smoothstep(-478.0, -505.0, p.z) * smoothstep(13.8, 8.0, p.y);
  return mix(c, skyBase(d) * 1.12, max(fogAmount(p), sea));
}

varying vec3 vPos;
varying vec3 vNor;
void main() {
  vec3 N = normalize(vNor) * (gl_FrontFacing ? 1.0 : -1.0);
  vec3 V = normalize(uEye - vPos);
  float f = min(pow(1.0 - abs(dot(N, V)), 3.4), 0.55);
  vec3 r = reflect(-V, N);
  float streak = texture2D(uNoise, vec2(r.x * 0.35 + r.z * 0.2, r.y * 1.1)).r;
  float lights = smoothstep(0.66, 0.78, texture2D(uNoise, r.xz * 0.8 + r.y * 0.6).g) * smoothstep(0.5, -0.1, r.y);
  vec3 c = vec3(0.10, 0.24, 0.55) * f * 0.42;
  c += vec3(0.55, 0.20, 0.45) * pow(f, 3.0) * 0.22;
  c += vec3(0.05, 0.10, 0.22) * smoothstep(0.50, 0.75, streak) * 0.22;
  c += vec3(1.0, 0.36, 0.08) * lights * 0.05;
  c += vec3(0.8, 0.92, 1.0) * pow(max(dot(r, uMoon), 0.0), 260.0) * 3.5;
  gl_FragColor = vec4(c * exp(-pow(length(vPos - uEye) * uFog, 1.35) * 0.6), 1.0);
}
`,Tf=`
uniform vec3 uAt;
uniform float uTilt;
varying vec2 vAt;
void main() {
  vAt = position.xy * 2.0;
  float s = sin(uTilt), c = cos(uTilt);
  vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * 1.05;
  vec4 mv = viewMatrix * vec4(uAt, 1.0);
  mv.xy += q;
  gl_Position = projectionMatrix * mv;
}
`,Af=`
precision highp float;
uniform float uTime;
varying vec2 vAt;
float leaf(vec2 p, vec2 c, vec2 r, float a) {
  float s = sin(a), k = cos(a);
  vec2 d = p - c;
  d = vec2(d.x * k + d.y * s, d.y * k - d.x * s) / r;
  return smoothstep(1.0, 0.55, length(d)) * (0.45 + 0.75 * smoothstep(0.45, 1.0, length(d)));
}
void main() {
  float beat = 0.62 + 0.38 * sin(uTime * 26.0);
  vec2 p = vec2(abs(vAt.x) / beat, vAt.y);
  float wings = leaf(p, vec2(0.27, 0.20), vec2(0.27, 0.13), 0.75) + 0.8 * leaf(p, vec2(0.20, -0.10), vec2(0.18, 0.09), -0.65);
  float head = smoothstep(0.070, 0.045, length(vAt - vec2(0.0, 0.17)));
  float dress = smoothstep(0.03, 0.0, abs(vAt.x) - 0.035 - 0.10 * smoothstep(0.10, -0.20, vAt.y)) * smoothstep(0.12, 0.09, vAt.y) * smoothstep(-0.22, -0.18, vAt.y);
  float legs = smoothstep(0.018, 0.006, abs(abs(vAt.x) - 0.028)) * smoothstep(-0.17, -0.19, vAt.y) * smoothstep(-0.36, -0.33, vAt.y);
  float d = length(vAt);
  float edge = smoothstep(1.0, 0.7, d);
  vec3 c = vec3(0.35, 0.95, 0.90) * wings * 0.60;
  c += vec3(1.0, 0.70, 0.34) * (head + dress + legs * 0.8);
  c += vec3(1.0, 0.72, 0.30) * exp(-d * 6.5) * 0.45 * edge * (0.85 + 0.15 * sin(uTime * 5.0));
  gl_FragColor = vec4(c, 1.0);
}
`,Rf=`
uniform float uTime;
uniform float uPixels;
uniform float uLife;
uniform float uSize;
attribute float aBorn;
attribute float aSeed;
varying vec3 vCol;
void main() {
  float age = (uTime - aBorn) / (uLife * (0.6 + aSeed * 0.7));
  vec3 p = position;
  float t = uTime - aBorn;
  p.y -= t * t * 0.03 + t * 0.12;
  p.x += sin(t * 2.0 + aSeed * 40.0) * 0.14 * t;
  p.z += cos(t * 1.7 + aSeed * 70.0) * 0.14 * t;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float live = age < 1.0 ? 1.0 - age : 0.0;
  gl_PointSize = live > 0.0 ? clamp(uSize * (0.6 + 0.9 * aSeed) * uPixels / max(-mv.z, 0.2), 1.8, 44.0) : 0.0;
  float glitter = 0.35 + 0.65 * step(0.4, fract(aSeed * 9.0 + uTime * (2.0 + aSeed * 3.0)));
  vCol = mix(vec3(1.0, 0.70, 0.26), vec3(0.45, 1.0, 0.92), step(0.86, aSeed)) * live * glitter * 1.5;
}
`,Cf=`
precision highp float;
varying vec3 vCol;
void main() {
  vec2 q = abs(gl_PointCoord - 0.5) * 2.0;
  float d = length(q);
  float cross = max(0.0, 1.0 - q.x * 7.0) * (1.0 - q.y) + max(0.0, 1.0 - q.y * 7.0) * (1.0 - q.x);
  gl_FragColor = vec4(vCol * (smoothstep(0.55, 0.0, d) + cross * 0.8), 1.0);
}
`,Pf=`

precision highp float;
uniform vec3 uMoon;
uniform vec3 uSun;
uniform vec3 uEye;
uniform float uTime;
uniform float uFog;
uniform sampler2D uNoise;

vec3 skyBase(vec3 d) {
  float h = max(d.y, 0.0);
  vec3 c = mix(vec3(0.0085, 0.0230, 0.0960), vec3(0.0006, 0.0018, 0.0130), pow(h, 0.42));
  float m = max(dot(d, uMoon), 0.0);
  c += vec3(0.008, 0.022, 0.078) * pow(m, 5.0);
  c += vec3(0.030, 0.058, 0.150) * pow(m, 60.0);
  float s = max(dot(d, uSun), 0.0);
  c += vec3(0.040, 0.018, 0.070) * pow(s, 3.0) + vec3(0.26, 0.085, 0.045) * pow(s, 30.0);
  return c;
}

/** Low golden light: full on the snowfield, a hint on whatever rises above the streets. */
float sunReach(vec3 p) {
  return max(smoothstep(-405.0, -432.0, p.z), smoothstep(12.0, 50.0, p.y) * 0.30);
}

float fogAmount(vec3 p) {
  float dist = length(p - uEye);
  float low = mix(0.35, 1.0, exp(-max(p.y, 0.0) * 0.035));
  return 1.0 - exp(-pow(dist * uFog, 1.35) * low);
}

vec3 applyFog(vec3 c, vec3 p) {
  vec3 d = normalize(p - uEye);
  d.y = max(d.y, 0.015);
  // Beyond the last cliff everything sinks into a sea of cloud.
  float sea = smoothstep(-478.0, -505.0, p.z) * smoothstep(13.8, 8.0, p.y);
  return mix(c, skyBase(d) * 1.12, max(fogAmount(p), sea));
}

uniform float uPixels;
attribute vec3 aSeed;
varying float vAlpha;
void main() {
  vec3 box = vec3(44.0, 24.0, 44.0);
  vec3 p = position * box;
  p.y -= uTime * (0.75 + aSeed.x * 0.9);
  p.x += sin(uTime * (0.3 + aSeed.y * 0.5) + aSeed.z * 20.0) * 1.1 + uTime * 0.28;
  p.z += cos(uTime * (0.25 + aSeed.z * 0.4) + aSeed.x * 20.0) * 1.1;
  p = mod(p - uEye + box * 0.5, box) - box * 0.5 + uEye;
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float dist = -mv.z;
  gl_PointSize = clamp((0.030 + 0.050 * aSeed.y) * uPixels / max(dist, 0.3), 1.0, uPixels * 0.022);
  float glint = 0.55 + 0.45 * sin(uTime * (2.0 + 5.0 * aSeed.x) + aSeed.z * 60.0);
  vAlpha = glint * smoothstep(22.0, 9.0, dist) * smoothstep(0.4, 1.8, dist);
}
`,If=`
precision highp float;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(vec3(0.42, 0.56, 0.86) * smoothstep(1.0, 0.1, d) * vAlpha * 0.75, 1.0);
}
`,ta=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Lf=`
precision highp float;
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform float uFirst;
varying vec2 vUv;
vec3 tap(vec2 o) {
  vec3 c = min(texture2D(uMap, vUv + o * uTexel).rgb, vec3(24.0));
  // The first pass keeps bright parts and tames single-pixel sparkle.
  if (uFirst > 0.5) {
    float l = max(c.r, max(c.g, c.b));
    c *= smoothstep(0.30, 1.1, l) / (1.0 + l * 0.12);
  }
  return c;
}
void main() {
  vec3 c = tap(vec2(0.0)) * 4.0 + tap(vec2(1.0, 1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, -1.0));
  gl_FragColor = vec4(c / 8.0, 1.0);
}
`,Nf=`
precision highp float;
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform float uGain;
varying vec2 vUv;
void main() {
  vec3 c = vec3(0.0);
  c += texture2D(uMap, vUv + vec2(-2.0, 0.0) * uTexel).rgb + texture2D(uMap, vUv + vec2(2.0, 0.0) * uTexel).rgb;
  c += texture2D(uMap, vUv + vec2(0.0, -2.0) * uTexel).rgb + texture2D(uMap, vUv + vec2(0.0, 2.0) * uTexel).rgb;
  c += 2.0 * (texture2D(uMap, vUv + vec2(1.0, 1.0) * uTexel).rgb + texture2D(uMap, vUv + vec2(-1.0, 1.0) * uTexel).rgb);
  c += 2.0 * (texture2D(uMap, vUv + vec2(1.0, -1.0) * uTexel).rgb + texture2D(uMap, vUv + vec2(-1.0, -1.0) * uTexel).rgb);
  gl_FragColor = vec4(c / 12.0 * uGain, 1.0);
}
`,Df=`
precision highp float;
uniform sampler2D uMap;
uniform sampler2D uBloom;
uniform sampler2D uShade;
uniform float uShading;
uniform float uTime;
uniform float uFade;
varying vec2 vUv;
vec3 film(vec3 x) { return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main() {
  vec3 c = texture2D(uMap, vUv).rgb;
  if (uShading > 0.5) {
    vec2 px = 1.0 / vec2(textureSize(uShade, 0));
    float shade = 0.25 * (texture2D(uShade, vUv + px * vec2(-1.0, -1.0)).r + texture2D(uShade, vUv + px * vec2(1.0, -1.0)).r + texture2D(uShade, vUv + px * vec2(-1.0, 1.0)).r + texture2D(uShade, vUv + px).r);
    // Lamps shine through; only lit surfaces take the shade.
    c *= mix(shade, 1.0, smoothstep(0.35, 1.0, max(c.r, max(c.g, c.b))));
  }
  c += texture2D(uBloom, vUv).rgb * 0.31;
  vec2 k = vUv - 0.5;
  c *= 1.0 - dot(k, k) * 0.75;
  c = film(c * 0.98);
  c = mix(c, c * c * (3.0 - 2.0 * c), 0.30);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = max(mix(vec3(l), c, 1.14), 0.0);
  c = mix(12.92 * c, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  float dither = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61.0, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  gl_FragColor = vec4(c * uFade + dither / 200.0, 1.0);
}
`,Uf=`
precision highp float;
uniform sampler2D uMap;
uniform vec2 uTexel;
uniform vec4 uLens;
varying vec2 vUv;
float depthAt(vec2 uv) { float z = texture2D(uMap, uv).r * 2.0 - 1.0; return 2.0 * uLens.x * uLens.y / (uLens.y + uLens.x - z * (uLens.y - uLens.x)); }
vec3 place(vec2 uv) { float d = depthAt(uv); return vec3((uv * 2.0 - 1.0) * uLens.zw * d, -d); }
void main() {
  // Whole depth texels only: at half size, neighbours could otherwise read the same row and lose the surface direction.
  vec2 at = (floor(vUv / uTexel) + 0.5) * uTexel;
  vec3 p = place(at);
  if (-p.z > 260.0) { gl_FragColor = vec4(1.0); return; }
  vec3 rx = place(at + vec2(uTexel.x, 0.0)) - p, lx = p - place(at - vec2(uTexel.x, 0.0));
  vec3 uy = place(at + vec2(0.0, uTexel.y)) - p, dy = p - place(at - vec2(0.0, uTexel.y));
  vec3 n = normalize(cross(abs(rx.z) < abs(lx.z) ? rx : lx, abs(uy.z) < abs(dy.z) ? uy : dy));
  float reach = 0.55 + 0.016 * -p.z;
  float spin = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) * 6.2832;
  float sum = 0.0;
  for (int i = 0; i < 12; i++) {
    float f = (float(i) + 0.6) / 12.0;
    float a = spin + float(i) * 2.4;
    vec2 uv = at + vec2(cos(a), sin(a)) * f * min(reach / (-p.z * uLens.z), 0.10) * vec2(0.5, 0.5 * uLens.z / uLens.w);
    vec3 v = place(uv) - p;
    float d2 = dot(v, v);
    sum += max(dot(n, v) - 0.012 * -p.z * 0.4 - 0.02, 0.0) / (d2 + 0.05) * smoothstep(reach * reach * 2.5, 0.0, d2);
  }
  float shade = clamp(1.0 - sum * reach * 0.34, 0.25, 1.0);
  gl_FragColor = vec4(vec3(mix(shade, 1.0, smoothstep(120.0, 260.0, -p.z))), 1.0);
}
`,Ff=`
uniform float uTime;
uniform float uPixels;
/** Burst point and launch time of each slot. */
uniform vec4 uShell[SLOTS];
/** Colour and rise time of each slot. */
uniform vec4 uTint[SLOTS];
attribute vec3 aDir;
/** slot, seed, spread in metres */
attribute vec3 aSpark;
varying vec3 vCol;
void main() {
  int slot = int(aSpark.x + 0.5);
  vec4 shell = uShell[slot];
  vec4 tint = uTint[slot];
  float age = uTime - shell.w;
  float seed = aSpark.y;
  float burst = age - tint.w;
  vec3 p = shell.xyz;
  float bright = 0.0;
  float size = 0.9;
  if (age > 0.0 && burst < 0.0) {
    // The rocket: a few sparks strung out behind the head.
    float t = max(0.0, age - seed * 0.28) / tint.w;
    p.y -= 62.0 * (1.0 - t) * (1.0 - t);
    p.x += sin(t * 9.0 + shell.x) * 0.5;
    bright = step(seed, 0.12) * (1.0 - seed * 7.0) * 0.9;
    vCol = vec3(1.0, 0.6, 0.25);
  } else if (burst >= 0.0 && burst < 2.7) {
    float fall = aSpark.z < 22.0 ? 6.5 : 3.0;
    p += aDir * aSpark.z * (1.0 - exp(-2.5 * burst)) - vec3(0.0, fall * burst * burst * 0.5, 0.0);
    float fade = 1.0 - smoothstep(1.1 + seed * 0.7, 2.0 + seed * 0.7, burst);
    float flicker = mix(1.0, step(0.45, fract(seed * 37.0 + uTime * 9.0)) * 1.6, smoothstep(0.9, 1.5, burst));
    bright = fade * flicker;
    vCol = mix(tint.rgb, vec3(1.0, 0.92, 0.8), exp(-burst * 7.0));
    size = 1.15 - 0.2 * burst;
  }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  gl_Position = bright > 0.004 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = clamp(size * 3.0 * uPixels / max(-mv.z, 1.0), 2.0, uPixels * 0.05);
  vCol *= bright * 1.5;
}
`,Of=`
uniform float uTime;
uniform float uPixels;
/** Pen position along the text, and overall brightness. */
uniform vec2 uPen;
attribute float aAt;
varying vec3 vCol;
void main() {
  float wet = uPen.x - aAt;
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = wet > 0.0 && uPen.y > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = clamp(2.6 * uPixels / max(-mv.z, 1.0), 2.0, uPixels * 0.06);
  float twinkle = 0.8 + 0.2 * sin(uTime * 3.0 + aAt * 900.0);
  vCol = mix(vec3(1.0, 0.5, 0.17), vec3(1.0, 0.9, 0.7), exp(-wet * 60.0)) * twinkle * uPen.y * (0.75 + 1.6 * exp(-wet * 60.0));
}
`,Bf=`
uniform float uPixels;
attribute float aSize;
varying float vSize;
void main() {
  vec4 mv = viewMatrix * vec4(position, 1.0);
  gl_Position = aSize > 0.0 ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
  gl_PointSize = clamp(aSize * uPixels / max(-mv.z, 0.4), 6.0, uPixels * 0.3);
}
`,zf=`
precision highp float;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r = length(q);
  float a = atan(q.x, -q.y);
  float ray = abs(fract(a / 6.2832 * 5.0) - 0.5) * 2.0;
  float star = smoothstep(0.03, -0.03, r - mix(0.17, 0.44, pow(ray, 1.4)));
  float halo = pow(max(0.0, 1.0 - r), 3.0);
  gl_FragColor = vec4(vec3(1.0, 0.78, 0.42) * star * 1.7 + vec3(1.0, 0.5, 0.16) * halo * 0.7, 1.0);
}
`;class vs{count;points;geometry=new ct;at;born;next=0;due=0;constructor(e,t,n,i){this.count=t;this.at=new Float32Array(t*3),this.born=new Float32Array(t).fill(-999),this.geometry.setAttribute("position",new Nt(this.at,3)),this.geometry.setAttribute("aBorn",new Nt(this.born,1)),this.geometry.setAttribute("aSeed",new Nt(Float32Array.from({length:t},()=>Math.random()),1)),this.points=new En(this.geometry,new yt({vertexShader:Rf,fragmentShader:Cf,uniforms:{...e,uLife:{value:n},uSize:{value:i}},transparent:!0,depthWrite:!1,blending:Li,blendSrc:zn,blendDst:zn})),this.points.frustumCulled=!1}shed(e,t,n,i,s,r){this.due+=t*n;let o=Math.floor(this.due);this.due-=o;for(let a=0;a<o;a++){let l=this.next++%this.count,c=Math.random();for(let[h,d]of["x","y","z"].entries())this.at[l*3+h]=i[d]+(s[d]-i[d])*c+(Math.random()-.5)*r;this.born[l]=e}this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aBorn").needsUpdate=!0}}var na=(e,t,n)=>e+500+(t+200)*1e3+(n+800)*1e6;class qc{buckets=new Map;constructor(e){let t=new Map;for(let n of e)for(let i=0;i<n.length;i+=6){let s=n[i+3]+n[i+4]+n[i+5],r=na(Math.floor(n[i]/2),Math.floor(n[i+1]/2),Math.floor(n[i+2]/2)),o=t.get(r);if(!o)t.set(r,o=[0,0,0,0,0,0,0]);o[0]+=n[i]*s,o[1]+=n[i+1]*s,o[2]+=n[i+2]*s,o[3]+=n[i+3],o[4]+=n[i+4],o[5]+=n[i+5],o[6]+=s}for(let n of t.values()){let i=n[0]/n[6],s=n[1]/n[6],r=n[2]/n[6],o=na(Math.floor(i/8),Math.floor(s/8),Math.floor(r/8)),a=this.buckets.get(o);if(!a)this.buckets.set(o,a=[]);a.push(i,s,r,n[3],n[4],n[5])}}bake(e,t){let n=new Float32Array(e.length),i=[],s=NaN;for(let r=0;r<e.length;r+=3){let o=e[r],a=e[r+1],l=e[r+2],c=Math.floor(o/8),h=Math.floor(a/8),d=Math.floor(l/8),u=na(c,h,d);if(u!==s){s=u,i.length=0;for(let m=-1;m<=1;m++)for(let M=-1;M<=1;M++)for(let S=-1;S<=1;S++){let b=this.buckets.get(na(c+m,h+M,d+S));if(b)i.push(b)}}let p=0,x=0,v=0;for(let m of i)for(let M=0;M<m.length;M+=6){let S=m[M]-o,b=m[M+1]-a,w=m[M+2]-l,R=S*S+b*b+w*w;if(R>64)continue;let f=(S*t[r]+b*t[r+1]+w*t[r+2])/Math.sqrt(R+.01),_=1-R/64,A=(.25+.75*Math.max(0,f))*_*_/(.9+R);p+=m[M+3]*A,x+=m[M+4]*A,v+=m[M+5]*A}let g=.15/(1+.22*p);n[r]=p*g,n[r+1]=x*g,n[r+2]=v*g}return n}}var en=[.62,.72,.95],Ft=[.035,.024,.024],Hf=[1,.45,.13],E_=[.62,.23,.055],kf=[[.03,.12,.09],[.22,.03,.03],[.04,.07,.17],[.2,.13,.06],[.12,.04,.13]],Gf=[[.2,.05,.035],[.13,.075,.05],[.06,.075,.1],[.17,.1,.05],[.055,.09,.08],[.2,.13,.09]],Yc=(e)=>(1-Math.abs(e))**1.3,Vf=(e)=>Math.sqrt(Math.max(0,1-e*e))*.86+.14*(1-Math.abs(e));function Zc(e,t,n,i,s,r,o,a,l,c=1){let d=t+.55,u=Math.round(14*c),p=Math.max(2,Math.round(6*c)),x=(g)=>n-.25+r*o(g),v=(g)=>i-.55+(s-i+1.045)*g;e.sheet(u,p,(g,m)=>{let M=g*2-1;return[M*d,x(M),v(m)]},Ft,I.wood),e.sheet(u+6,p+4,(g,m)=>{let M=g*2-1,S=(1-Math.abs(M)**9)*(1-Math.abs(m*2-1)**9),b=.75+.5*Be(M*4+i*3,m*5+t),w=Math.abs(M)>.85?(Be(m*14,t*3)-.3)*.3:0;return[M*(d+.12),x(M)+.05+.5*S*b-w*(1-S),v(m)+(m-.5)*.16]},en,I.snow);for(let g of[-1,1])for(let m=i;m<s+.44000000000000006;m+=.42/c){let M=.18+e.rnd()**2*.75;e.mesh(new Ct(.05,M,4).rotateX(Math.PI).translate(g*(d+.06),x(g)-M/2+.03,m+e.rnd()*.2),[.35,.5,.8],I.ice)}for(let[g,m]of[[s,1],[i,-1]])e.sheet(u,3,(M,S)=>{let b=(M*2-1)*m;return[b*t,n-.25+r*o(b)*S,g]},a,I.plaster);if(l>0){let g=[];for(let m=0;m<=16;m++){let M=-1+m/8;g.push(C(M*d,x(M)-.08,s+.5225))}e.garland(g,{density:l,spread:.15});for(let m of[-1,1])e.garland([C(m*d,x(m),i-.275),C(m*d,x(m),(i+s)/2),C(m*d,x(m),s+.55)],{density:l*.6})}}function Wf(e,t,n,i,s,r,o,a){let c=[],h=C(n,i-.2,s);for(let v=0;v<=18;v++){let g=v/18,m=o*g*g*g;c.push({p:h.clone(),a:m,r:Math.max(.05,t*(1.28*(1-g)**1.7+.1*(1-g)))}),h.add(C(0,Math.cos(m),Math.sin(m)).multiplyScalar(r/18))}let d=(v,g,m=0)=>{let M=Math.min(17,Math.floor(v*18)),S=v*18-M,b=c[M],w=c[M+1],R=b.r+(w.r-b.r)*S+m,f=b.a+(w.a-b.a)*S,_=Math.cos(g)*R,A=Math.sin(g)*R;return[b.p.x+(w.p.x-b.p.x)*S+_,b.p.y+(w.p.y-b.p.y)*S-Math.sin(f)*A,b.p.z+(w.p.z-b.p.z)*S+Math.cos(f)*A]};e.sheet(30,34,(v,g)=>d(g,-v*Math.PI*2,.1*Be(v*9,g*12)*(1-g)),en,I.snow),e.sheet(18,1,(v,g)=>{let m=d(0,v*Math.PI*2,0);return[n+(m[0]-n)*g,i-.2,s+(m[2]-s)*g]},Ft,I.wood);let u=[],p=[];for(let v=0;v<=70;v++)u.push(C(...d((v/70)**.8*.98,v*.42,.1)));for(let v=0;v<=24;v++)p.push(C(...d(.004,v/24*Math.PI*2,.06)));e.garland(u,{density:a*.75,kind:Ne.chase,spread:.09}),e.garland(p,{density:a});let x=c[18].p;e.bulb(x,[1,.62,.25],.75)}function ci(e,t,n,i,s,r,o){let a=.55+e.rnd()*.75;if(e.box(t+.28,n+.28,.12,i,s-.14,r,Ft,I.wood,3),e.sheet(1,2,(l,c)=>[i+(l-.5)*t,s+c*n,r+.1],[e.rnd(),e.rnd(),e.rnd()],I.window,a),e.box(t+.45,.13,.34,i,s-.25,r+.13,en,I.snow,3),e.light(C(i,s+n*.5,r+.7),Hf,.5*a*t),o>0){let l=i-t/2-.2,c=i+t/2+.2;e.garland([C(l,s-.1,r+.16),C(l,s+n*.5,r+.16),C(l,s+n+.12,r+.18),C(i,s+n+.3,r+.2),C(c,s+n+.12,r+.18),C(c,s+n*.5,r+.16),C(c,s-.1,r+.16)],{density:o,spread:.1,size:.09})}}function Jc(e,t,n,i,s){let r=[];for(let o=0;o<=12;o++){let a=o/12*Math.PI*2;r.push(C(t+Math.cos(a)*s,n+Math.sin(a)*s,i))}e.garland(r,{density:14,spread:s*.24,size:.08})}function Xf(e,t,n,i,s){if(e.box(.8,s,.8,t,n,i,[.17,.065,.05],I.stone),e.box(1.02,.18,1.02,t,n+s,i,[.12,.06,.055],I.stone,3),e.ball(.6,t,n+s+.16,i,en,I.snow,9,.45),e.toWorld(C(t,n+s+1,i)).y-e.toWorld(C(t,n+s,i)).y>.7)for(let o=0;o<7;o++)e.bulb(C(t,n+s+.5,i),[.15,.17,.25],1.1,Ne.smoke,o/7,0)}function Zs(e,t){let{width:n,depth:i,floors:s,density:r}=t,o=e.pick(Gf),a=Array.from({length:s},(p,x)=>x===0?3.7:3-x*.08),c=a.reduce((p,x)=>p+x,0)+n*.8,h=e.rnd()*6,d=kf[Math.floor(h)%kf.length],u=(p)=>{let x=Math.max(0,p.y/c),v=1+t.bulge*Math.sin(Math.min(1,x*1.25)*Math.PI),g=t.twist*x*x,m=p.x*v,M=(p.z+i/2)*v;p.x=m*Math.cos(g)+M*Math.sin(g)+t.drift*c*x*x+Math.sin(p.y*.45+h)*.16*x,p.z=-m*Math.sin(g)+M*Math.cos(g)-i/2+t.lean*c*x*x};e.within(u,()=>{let p=0;a.forEach((g,m)=>{let M=m*.42,S=n+M*.7,b=M;e.box(S,g,i+M,0,p,b-(i+M)/2,o,m===0?I.stone:I.plaster),e.box(S+.3,.26,i+M+.3,0,p+g-.2,b-(i+M)/2,Ft,I.wood);for(let f of[-1,1])e.box(.3,g,.3,f*(S/2-.1),p,b,Ft,I.wood);if(m===0)w_(e,S,g,b,r);else{let f=Math.max(2,Math.floor(S/2.7)),_=S/f;for(let A=0;A<f;A++){let N=(A+.5-f/2)*_;ci(e,_*.5,g*.52,N,p+g*.24,b+.05,r);for(let L of[-1,1])e.box(_*.15,g*.56,.08,N+L*_*.38,p+g*.22,b+.07,d,I.wood,3);if(A>0)e.box(.17,g,.14,N-_/2,p,b+.04,Ft,I.wood)}for(let A of[-1,1])e.within(new Te().makeRotationY(A*Math.PI/2).setPosition(A*S/2,0,b-(i+M)/2),()=>{for(let N of[-.27,.27])ci(e,1.05,g*.48,N*i,p+g*.26,.04,0);for(let N of[-.5,0,.5])e.box(.18,g,.12,N*(i+M)*.98,p,.03,Ft,I.wood)});for(let A of[-1,1])e.rod(C(A*S*.48,p+.1,b+.05),C(A*(S*.48-.65),p+g-.2,b+.05),.08,Ft,I.wood)}let w=Math.max(2,Math.round(S/2.6)),R=[];for(let f=0;f<=w*4;f++){let _=f/(w*4);R.push(C((_-.5)*(S+.3),p+g-.02-Math.abs(Math.sin(_*w*Math.PI))*.42,b+.3))}if(e.garland(R,{density:r*1.5,spread:.17}),m>0)e.sheet(Math.round(S),2,(f,_)=>[(f-.5)*(S+.4),p+.12+.16*Math.sin(_*Math.PI),b-.05+.5*_],en,I.snow);p+=g});let x=(s-1)*.42,v=n+x*.7;if(t.roof==="hat"){let g=Math.min(v,i+x)*.5;e.box(v+.7,.5,i+x+.7,0,p-.05,x-(i+x)/2,en,I.snow),e.mesh(new It(g*.96,g*.9,2.2,16,2).translate(0,p+1.1,x-g),o,I.plaster);for(let m of[-.8,0,.8])e.within(new Te().makeRotationY(m).setPosition(0,0,x-g),()=>ci(e,.8,1.1,0,p+.75,g*.93,r));Wf(e,g,0,p+2.2,x-g,n*1.65,1.5+e.rnd()*.9,r)}else{let g=t.roof==="round"?Vf:Yc,m=n*(t.roof==="round"?.62:.82);Zc(e,v/2,p,-i,x,m,g,o,r*1.5),ci(e,1.2,1.3,0,p+m*.22,x+.05,r),Jc(e,0,p+m*.22+2.1,x+.12,.42),Xf(e,v*.27,p+m*.25,-i*.5,m*.62)}})}function w_(e,t,n,i,s){let r=e.rnd()<.5?-1:1,o=r*t*.3,a=-r*t*.17;ci(e,t*.44,1.75,a,.85,i+.06,s*1.4),e.box(1.3,2.4,.16,o,.3,i+.05,[.12,.02,.018],I.wood),e.sheet(1,1,(c,h)=>[o+(c-.5)*.75,1.4+h*.95,i+.15],[.3,.4,.5],I.window,.9),Jc(e,o,1.5,i+.22,.27);for(let c=0;c<3;c++)e.box(2.1+c*.3,.14,.45,o,.28-c*.12,i+.3+c*.35,[.5,.6,.85],I.snow,.7);let l=[];for(let c=0;c<=14;c++){let h=c/14*Math.PI;l.push(C(o-Math.cos(h)*1.05,.2+(c===0||c===14?0:1.7+Math.sin(h)*1.05),i+.32))}e.garland(l,{density:s*2.6,spread:.24});for(let c of[-1,1])e.garland([C(c*t*.48,.2,i+.25),C(c*t*.48,n*.5,i+.25),C(c*t*.48,n-.3,i+.25)],{density:s*2.4,spread:.27});e.sheet(8,3,(c,h)=>[a+(c-.5)*t*.52,3.1-h*.42+.08*Math.sin(c*Math.PI*8)*h,i+.1+h*1.05],en,I.snow),e.garland([C(a-t*.26,2.65,i+1.15),C(a,2.6,i+1.2),C(a+t*.26,2.65,i+1.15)],{density:s*1.8});for(let c=0;c<4;c++)hf(e,a+(c-1.5)*t*.12,2.62,i+1.22,.62);for(let c of[-1,1])Js(e,o+c*1.35,2.2,i+.45,.9)}function Js(e,t,n,i,s){e.mesh(new It(.21*s,.14*s,.44*s,6,1,!0).translate(t,n+.21*s,i),E_,I.glow),e.mesh(new It(.17*s,.1*s,.09*s,6).translate(t,n-.05*s,i),Ft,I.wood),e.mesh(new Ct(.34*s,.24*s,6).translate(t,n+.55*s,i),Ft,I.wood),e.mesh(new Ct(.27*s,.2*s,6).translate(t,n+.63*s,i),en,I.snow);for(let r=0;r<6;r++){let o=r/6*Math.PI*2;e.rod(C(t+Math.sin(o)*.145*s,n,i+Math.cos(o)*.145*s),C(t+Math.sin(o)*.215*s,n+.44*s,i+Math.cos(o)*.215*s),.016*s,Ft,I.wood,3)}e.bulb(C(t,n+.2*s,i),[1,.5,.16],.5*s,Ne.twinkle,.5,3.74)}function $c(e,t,n,i,s){let r=[[.3,0],[.3,.14],[.2,.24],[.17,.75],[.22,.85],[.1,1],[.075,3.4],[.13,3.5],[.07,3.62],[.06,6.7]].map(([l,c])=>new xe(l,c));e.mesh(new Vn(r,8).translate(t,n-.1,i),Ft,I.wood);let o=[[0,4.1],[.45,4.35],[.86,4.72],[1.02,4.95],[.92,5.08],[.8,4.98],[.8,4.6]].map(([l,c])=>C(t+s*l,n+c,i));e.tube(o,.035,Ft,I.wood,5,16),Js(e,t+s*.8,n+3.75,i,1.15);let a=[];for(let l=0;l<=28;l++)a.push(C(t+Math.cos(l*.9)*.13,n+.6+l*.13,i+Math.sin(l*.9)*.13));e.garland(a,{density:7,spread:.05,size:.085,leafy:!1}),e.sheet(2,5,(l,c)=>[t-s*(.12+l*.8),n+5.9-c*1.7,i+Math.sin(c*4+l)*.07],[.09,.015,.05],I.plaster),e.ball(.2,t,n+6.8,i,en,I.snow,8)}function T_(e,t){let n=(i)=>2.45+.75*(1-Math.abs(i*2-1))**1.2;e.sheet(8,1,(i,s)=>[(i-.5)*2.3,n(i)+.12,t-.05+s*1.25],en,I.snow),e.sheet(8,1,(i,s)=>[(i-.5)*2.2,n(i)-.14*(1-s),t+1.2],Ft,I.wood);for(let i of[-1,1])e.box(.13,2.5,.13,i*.95,0,t+1.05,Ft,I.wood,4);e.box(2.3,.16,1.25,0,0,t+.6,en,I.snow,4),e.bulb(C(0,2.25,t+.7),Hf,.3,Ne.twinkle,.5,2)}function $s(e,t){let{w:n,d:i,h:s,density:r}=t,o=t.wall??e.pick(Gf);e.box(n,s,i,0,0,0,o,I.plaster,2.5);for(let a of[-1,1])for(let l of[-1,1])e.box(.24,s,.24,a*n/2,0,l*i/2,Ft,I.wood,4);for(let a=0;a<4;a++){let l=a%2===0?i:n,c=a%2===0?n:i;e.within(new Te().makeRotationY(a*Math.PI/2),()=>{let h=l/2+.03;if(a===0){e.box(1.05,2,.12,0,0,h,[.12,.025,.02],I.wood,4),Jc(e,0,1.4,h+.12,.25),e.garland([C(-.75,.1,h+.1),C(-.72,1.7,h+.1),C(0,2.35,h+.1),C(.72,1.7,h+.1),C(.75,.1,h+.1)],{density:r*1.4});for(let d of[-1,1])ci(e,n*.2,s*.36,d*n*.32,s*.32,h,0);T_(e,h)}else for(let d of[-1,1])ci(e,c*.2,s*.38,d*c*.24,s*.3,h,a===2?0:r*.5)})}Zc(e,n/2,s,-i/2,i/2,n*(t.round?.6:.85),t.round?Vf:Yc,o,r,.7),ci(e,n*.17,n*.2,0,s+n*.12,i/2+.04,0),Xf(e,n*.25,s+n*.2,-i*.15,n*.6)}function Kc(e,t){let n=[.13,.12,.17];e.box(8,9,15,0,0,-6,n,I.stone),Zc(e,4,9,-13.5,1.5,7,Yc,n,t),e.box(5,17,5,0,0,3,n,I.stone);for(let i=0;i<4;i++)e.within(new Te().makeRotationY(i*Math.PI/2).setPosition(0,0,3),()=>{if(ci(e,1.4,4,0,9.5,2.52,t),i!==2)ci(e,1.1,2.6,0,4,2.52,0);e.garland([C(-2.6,16.8,2.6),C(0,16.3,2.7),C(2.6,16.8,2.6)],{density:t*1.6}),e.garland([C(2.55,.5,2.55),C(2.55,8,2.55),C(2.55,17,2.55)],{density:t})});Wf(e,3,0,17,3,17,0,t)}function Ot(e,t,n,i,s,r,o=Re){e.rod(C(t,n-.2,i),C(t,n+s*.25,i),s*.03,Ft,I.wood,5);for(let l=0;l<5;l++){let c=l/5,h=s*.3*(1-c*.85),d=n+s*(.12+c*.72),u=s*.3*(1-c*.25),p=e.rnd()*6;e.sheet(14,2,(x,v)=>{let g=-x*Math.PI*2+p,m=.16*Math.sin(x*Math.PI*2*7),M=h*(1-v)*(1+m*(1-v));return[t+Math.cos(g)*M,d+u*v-m*h*.5*(1-v),i+Math.sin(g)*M]},[.012,.035,.04],I.fir)}for(let l=0;l<r;l++){let c=(l+.5)/r,h=c*Math.PI*14+e.rnd()*.4,d=s*.3*(1-c)*1.02+.08;e.bulb(C(t+Math.cos(h)*d,n+s*(.14+c*.84),i+Math.sin(h)*d),e.pick(o),.1+s*.006)}if(r>0)e.bulb(C(t,n+s*1.12,i),[1,.7,.3],.3+s*.05)}function Vi(e,t,n,i,s,r){let o=new Te().makeRotationY(r).scale(C(s,s,s)).setPosition(t,n,i);e.within(o,()=>{e.ball(.62,0,.5,0,en,I.snow,26,.92),e.ball(.44,0,1.27,.02,en,I.snow,22),e.ball(.31,0,1.86,.04,en,I.snow,20),e.ball(.74,0,-.04,0,en,I.snow,16,.24),e.mesh(new Dt(.36,.05,5,18).rotateX(Math.PI/2).translate(0,2.13,.04),en,I.snow);for(let a=-2;a<=2;a++)e.ball(.022,a*.05,1.755+.012*a*a,.335-.006*a*a,[.005,.005,.008],I.wood,5);for(let a of[-1,1])e.ball(.045,a*.17,1.83,.285,[.6,.16,.16],I.plaster,6,.8),e.mesh(new Ct(.045,.16,4).rotateZ(a*1.2).translate(.12+a*.07,2.17,.31),[.02,.16,.06],I.plaster);e.ball(.035,.12,2.17,.33,[.7,.02,.02],I.chrome,6),e.mesh(new Dt(.29,.085,6,16).rotateX(Math.PI/2).translate(0,1.6,.03),[.35,.02,.02],I.plaster),e.box(.15,.5,.05,.14,1.1,.42,[.35,.02,.02],I.plaster,3),e.mesh(new It(.42,.42,.05,16).translate(0,2.08,.04),Ft,I.wood),e.mesh(new It(.26,.24,.42,16).translate(0,2.3,.04),Ft,I.wood),e.mesh(new It(.263,.25,.09,16).translate(0,2.14,.04),[.4,.02,.02],I.plaster),e.mesh(new Ct(.055,.36,7).rotateX(Math.PI/2).translate(0,1.84,.48),[.9,.25,.03],I.plaster);for(let a of[-.11,.11])e.ball(.035,a,1.94,.32,[.005,.005,.008],I.wood,6);for(let a of[1.12,1.28,1.44])e.ball(.04,0,a,.46,[.005,.005,.008],I.wood,6);for(let a of[-1,1])e.rod(C(a*.35,1.36,0),C(a*.98,1.72,.12),.026,Ft,I.wood),e.rod(C(a*.8,1.62,.09),C(a*.95,1.52,.2),.018,Ft,I.wood)})}function ia(e,t,n){let i=e.rnd()*50,s=(o)=>t*(.88+.28*Be(Math.cos(o*Math.PI*2)*2+i,Math.sin(o*Math.PI*2)*2+9));e.sheet(44,14,(o,a)=>{let l=-o*Math.PI*2,c=s(o%1)*(1-a)**.7,h=1+.3*(Be(Math.cos(l)*4+i,a*7+Math.sin(l)*4)-.5)*Math.sin(a*Math.PI);return[Math.cos(l)*c*h,-a*n*(.9+.2*h),-Math.sin(l)*c*h]},[.13,.13,.2],I.stone),e.sheet(44,8,(o,a)=>{let l=-o*Math.PI*2,c=s(o%1)*1.1*(1-a);return[Math.cos(l)*c,.45*(1-(1-a)**6)-.75*(1-a)**12+.12*Be(Math.cos(l)*c+i,Math.sin(l)*c),Math.sin(l)*c]},en,I.snow);for(let o=0;o<16;o++){let a=e.rnd(),l=a*Math.PI*2,c=s(a)*(.75+.2*e.rnd()),h=.6+e.rnd()*1.6;e.mesh(new Ct(.12,h,5).rotateX(Math.PI).translate(Math.cos(l)*c,-.3-h/2,-Math.sin(l)*c),[.3,.5,.8],I.ice)}for(let o=0;o<5;o++){let a=o/5*Math.PI*2+e.rnd(),l=.12+e.rnd()*.4,c=t*.78*(1-l)**.7;for(let h=0;h<4;h++){let d=t*(h===0?.5:.24+e.rnd()*.14);e.mesh(new Ct(d*.17,d,5).translate(0,d/2,0).rotateZ(-2.35+(h-1.5)*.28).rotateY(a+(h%2?.14:-.1)*h).translate(Math.cos(a)*c,-l*n,-Math.sin(a)*c),[.3,.6,1],I.ice)}}let r=[];for(let o=0;o<=30;o++){let a=o/30,l=a*Math.PI*2;r.push(C(Math.cos(l)*s(a%1)*1.02,.02,-Math.sin(l)*s(a%1)*1.02))}e.garland(r,{density:3.2,leafy:!1,colors:[...Re,At[1]]})}var mn=[.62,.72,.95],In=[.36,.35,.47],Fr=[.52,.5,.62],A_=[.3,.035,.07],R_=[.1,.105,.17],Yf=[.09,.035,.025],qf=[.95,.52,.12],_s=[1,.45,.13],C_=[.35,.5,.8],sa=[.5,.6,.88],Qc=[.13,.14,.23],wi=[{x:1.5,z:-3,r:4,h:36,roof:19,crown:!0},{x:-6.8,z:-5,r:2.9,h:29,roof:14,crown:!0},{x:9,z:-5,r:2.6,h:23.5,roof:13,flag:[.5,.03,.05]},{x:-15.5,z:-2,r:2.6,h:20,roof:12,crown:!0,flag:[.5,.03,.05]},{x:15,z:-1.5,r:2.3,h:15,roof:11},{x:-4.2,z:4,r:1.7,h:20,roof:9.5},{x:6.6,z:3.6,r:1.6,h:16.5,roof:9},{x:5.8,z:-.8,r:1.25,h:8.5,roof:7,y:24},{x:-9.9,z:-3.6,r:1.05,h:6.5,roof:5.8,y:18},{x:-19.5,z:5,r:2,h:10.5,roof:8},{x:19,z:6,r:2.3,h:9,roof:8.5,crown:!0,flag:[.7,.36,.06]},{x:2.6,z:-11.5,r:2.2,h:18,roof:11},{x:-10,z:-12,r:1.9,h:12.5,roof:9},{x:11.5,z:-12,r:2,h:13.5,roof:9.5},{x:-3.7,z:12.5,r:1.65,h:9.5,roof:7.5,flag:[.7,.36,.06]},{x:3.7,z:12.5,r:1.65,h:9.5,roof:7.5,flag:[.7,.36,.06]}],ra=[15,10,13,11,12,9,14],Or=(e)=>e.crown?{r:e.r*.8,eave:e.r*1.16,y:(e.y??0)+e.h+e.r*1.15}:{r:e.r*.94,eave:e.r*1.42,y:(e.y??0)+e.h},Dr=(e)=>.76*(1-e)+.24*(1-e)**5;function Pn(e,t,n,i,s,r,o,a=0){e.mesh(new Vn(i.map(([l,c])=>new xe(l,c)),s).translate(t,0,n),r,o,a)}var Ur=(e,t)=>{for(let n=0;n<e;n++)t(n/e*Math.PI*2)};function Ks(e,t,n,i,s,r){let o=(a,l,c,h)=>{let d=(u)=>n+a*1.4-t*.75*Math.abs(u)**1.7;e.sheet(6,1,(u,p)=>{let x=u*2-1;return[x*(t/2+a),i-a+(d(x)+a)*p,s+l]},c,h,r)};o(0,.14,[e.rnd(),e.rnd(),e.rnd()],I.window),e.fine(()=>{o(t*.2,.07,Fr,I.plaster),e.box(t*1.6,.16,.4,0,i-.3,s+.14,mn,I.snow,3)}),e.light(C(0,i+n*.4,s+.9),_s,t*1.1)}var oa=(e,t,n,i,s)=>e.within(new Te().makeRotationY(i).setPosition(t,0,n),s);function eh(e,t,n,i){e.fine(()=>{for(let s=0;s<t;s++){let[r,o,a]=n(s);oa(e,r,o,a,()=>{e.box(.62,.85,.42,0,i,0,In,I.stone,3),e.box(.74,.2,.54,0,i+.85,0,mn,I.snow,3)})}})}function aa(e,t,n,i=1){e.fine(()=>{for(let s=0;s<t;s++){let r=n(s),o=(.35+e.rnd()**2*1.3)*i;e.mesh(new Ct(.09*i,o,4,1,!0).rotateX(Math.PI).translate(r.x,r.y-o/2,r.z),C_,I.ice)}})}function P_(e,t){let{r:n,eave:i,y:s}=Or(t),r=(d,u,p)=>[t.x+Math.sin(u)*(i*Dr(d)+p),s+t.roof*d,t.z+Math.cos(u)*(i*Dr(d)+p)],o=[0,.05,.12,.22,.36,.54,.76,1];Pn(e,t.x,t.z,[[n*.9,s-.1],...o.map((d)=>[i*Dr(d),s+t.roof*d])],18,A_,I.stone);let a=e.rnd()*40;e.sheet(24,6,(d,u)=>{let p=d*Math.PI*2,x=.13+.42*Be(Math.sin(p)*2.6+a,Math.cos(p)*2.6+a)**1.5,v=x+(.985-x)*u;return r(v,p,.05+.12*Math.min(1,u*5)*(1-u))},mn,I.snow),Pn(e,t.x,t.z,[[i*.93,s-.14],[i+.16,s-.04],[i+.12,s+.24],[i*Dr(.07)+.02,s+t.roof*.07+.05]],18,mn,I.snow);let l=s+t.roof,c=.5+t.r*.18;if(Pn(e,t.x,t.z,[[.1*c,l-1.1*c],[.34*c,l-.7*c],[.1*c,l-.3*c],[.42*c,l+.15*c],[.12*c,l+.6*c],[0,l+2.6*c]],8,qf,I.chrome),e.bulb(C(t.x,l+2.7*c,t.z),[1,.62,.25],.55+t.r*.16,Ne.far,.5,0),t.flag){let d=l+2.4*c;e.rod(C(t.x,l,t.z),C(t.x,d+2.6,t.z),.07,qf,I.chrome),e.sheet(8,2,(u,p)=>[t.x+u*3.6,d+2.5-1.7*(p*(1-u*.8)+u*.4)+.2*Math.sin(u*7),t.z+.42*Math.sin(u*6+t.x)*u],t.flag,I.plaster)}let h=Math.round(i*8);aa(e,h,(d)=>{let u=(d+e.rnd()*.5)/h*Math.PI*2;return C(t.x+Math.sin(u)*(i+.08),s-.02,t.z+Math.cos(u)*(i+.08))}),Ur(Math.round(i*6),(d)=>e.bulb(C(t.x+Math.sin(d)*(i+.2),s+.02,t.z+Math.cos(d)*(i+.2)),e.pick(Re),.2,Ne.twinkle,e.rnd(),.6))}function I_(e,t,n){let i=t.y??0,s=i+t.h,r=(u)=>t.r*(1-.08*((u-i)/t.h)),o=t.y===void 0?[[t.r*1.22,i-1],[t.r*1.18,i+.7],[t.r*1.02,i+1.8]]:[[.05,i-t.r*3.2],[t.r*.45,i-t.r*1.9],[t.r*.8,i-t.r*.8],[t.r*1.12,i],[t.r,i+.35]],a=Math.max(2,Math.round(t.h/3.2));for(let u=1;u<a;u++){let p=i+1.8+(t.h-1.8-t.r*.9)*(u/a);o.push([r(p),p])}let l=Or(t);if(t.crown){let u=t.r*1.24;Pn(e,t.x,t.z,[...o,[r(s),s-t.r*.8],[u,s-.3],[u,s+.25]],20,In,I.stone),Pn(e,t.x,t.z,[[u+.05,s+.2],[u-.2,s+.42],[l.r,s+.46]],20,mn,I.snow),Pn(e,t.x,t.z,[[l.r,s],[l.r,s+t.r*.6],[l.r,l.y]],16,In,I.stone);let p=Math.round(u*4.4);eh(e,p,(x)=>{let v=x/p*Math.PI*2;return[t.x+Math.sin(v)*(u-.22),t.z+Math.cos(v)*(u-.22),v]},s+.25),Ur(Math.round(u*5),(x)=>e.bulb(C(t.x+Math.sin(x)*(u+.12),s-.25,t.z+Math.cos(x)*(u+.12)),e.pick(Re),.22,Ne.twinkle,e.rnd(),.8)),Ur(8,(x)=>oa(e,t.x,t.z,x,()=>Ks(e,t.r*.32,t.r*.62,s+t.r*.3,l.r,2.2)))}else Pn(e,t.x,t.z,[...o,[r(s),s-t.r*.7],[t.r*1.14,s-t.r*.2],[l.r,s+.1]],18,In,I.stone);for(let u=i+6;u<s-t.r*2;u+=7.5)Pn(e,t.x,t.z,[[r(u),u-.4],[r(u)+.24,u-.1],[r(u)+.2,u+.12],[r(u),u+.3]],18,mn,I.snow);let c=.42+t.r*.16,h=t.r>2.4?5:t.r>1.4?4:3,d=0;for(let u=i+(t.y===void 0?3:1.6);u<s-t.r*.9-c*2;u+=3.75)Ur(h,(p)=>oa(e,t.x,t.z,p+d*.42,()=>Ks(e,c,c*2.1,u,r(u)*.985,1.3+e.rnd()*1.1))),d++;if(P_(e,t),n){let u=t.h/4.6,p=Math.round(t.h*t.r*1.75);for(let x=0;x<p;x++){let v=x/p,g=i+1+(t.h-1.6-t.r*.6)*v,m=v*u*Math.PI*2+t.x;e.bulb(C(t.x+Math.sin(m)*(r(g)+.16),g,t.z+Math.cos(m)*(r(g)+.16)),e.pick(Re),.19,Ne.chase,v,.7)}}for(let u=i+2;u<s;u+=6)Ur(4,(p)=>e.light(C(t.x+Math.sin(p)*(t.r+1.5),u,t.z+Math.cos(p)*(t.r+1.5)),_s,u<i+3?15:5))}function jc(e,t,n,i,s,r,o,a){e.within(new Te().setPosition(t,0,n),()=>{e.box(i,r+1,s,0,-1,0,In,I.stone,2);let l=(c)=>r+o*(1-Math.abs(c))**1.12;e.sheet(12,4,(c,h)=>{let d=c*2-1;return[d*(i/2+.55),l(d)-.2+.35*(1-d**8),(.5-h)*(s+1.1)]},mn,I.snow);for(let c of[-1,1]){e.sheet(8,3,(d,u)=>{let p=(d*2-1)*c;return[p*i/2,r+(l(p)-r)*u-.05,c*s/2]},In,I.stone),e.within(new Te().makeRotationY(c<0?Math.PI:0),()=>{let d=Math.max(2,Math.round(i/2.2));for(let x=0;x<d;x++)e.within((v)=>{v.x+=((x+.5)/d-.5)*i*.86},()=>Ks(e,.95,r*.46,r*.3,s/2,2));let u=[[.3,.085,.01],[.22,.012,.03],[.02,.05,.2],[.3,.085,.01]];for(let x=0;x<12;x++)e.sheet(2,1,(v,g)=>{let m=(x+.08+v*.84)/12*Math.PI*2,M=a*(.3+.7*g);return[Math.cos(m)*M,r+o*.3-Math.sin(m)*M,s/2+.12]},u[x%4],I.glow);e.mesh(new Dt(a*1.12,.14,5,24).translate(0,r+o*.3,s/2+.1),Fr,I.plaster);let p=Array.from({length:13},(x,v)=>{let g=v/6-1;return C(g*(i/2+.55),l(g),s/2+.6)});e.garland(p,{density:4.5,size:.2,spread:.1,leafy:!1})}),e.within(new Te().makeRotationY(c*Math.PI/2),()=>{let d=Math.max(2,Math.round(s/2.6));for(let u=0;u<d;u++)e.within((p)=>{p.x+=((u+.5)/d-.5)*s*.9},()=>Ks(e,.9,r*.4,r*.34,i/2,1.8))});let h=Math.round(s*1.8);aa(e,h,(d)=>C(c*(i/2+.52),r-.2,(d/h-.5)*s)),e.light(C(c*i/3,1.5,s/2+2),_s,9)}})}function L_(e,t,n,i){let s=n.x-t.x,r=n.z-t.z,o=Math.hypot(s,r),a=Math.atan2(-r,s);e.within(new Te().makeRotationY(a).setPosition((t.x+n.x)/2,0,(t.z+n.z)/2),()=>{e.box(o,i+1,1.3,0,-1,0,In,I.stone,2),e.box(o,.28,1.6,0,i,0,mn,I.snow,2.5);let l=Math.round(o/1.25);eh(e,l,(d)=>[((d+.5)/l-.5)*o,.5,0],i+.2);let c=Math.max(2,Math.round((o-3)/2.6)),h=Array.from({length:c*6+1},(d,u)=>C((u/(c*6)-.5)*(o-2.4),i-.25-.75*Math.abs(Math.sin(u/6*Math.PI)),.85));e.garland(h,{density:3,size:.18,spread:.05,leafy:!1,colors:[...Re,...Re,St[0],St[1]]});for(let d=0;d<c;d++){let u=((d+.5)/c-.5)*(o-3);if(d%2===0)e.within((p)=>{p.x+=u},()=>Ks(e,.6,1.7,i*.36,.65,1.5));e.light(C(u,.8,2),_s,6)}})}function N_(e){let n=(i,s,r,o,a,l=0)=>e.sheet(12,1,(c,h)=>{let d=c*2-1;return[d*i,l+(s-i*1.1*Math.abs(d)**2.2-l)*h,12.5+r]},o,a);e.box(5.6,9,2.2,0,-1,12.5,In,I.stone,1.5),e.box(6,.3,2.6,0,8,12.5,mn,I.snow,2),eh(e,5,(i)=>[(i-2)*1.05,13.45,0],8.2),n(1.95,5.9,1.16,Fr,I.plaster),n(1.6,5.4,1.24,[.2,.06,.01],I.glow);for(let i of[-1,1])e.sheet(2,3,(s,r)=>[i*(1.6+.35*s),(4.1-.5*s)*r,13.75+1.5*s],Yf,I.wood);e.garland(Array.from({length:15},(i,s)=>{let r=s/14*Math.PI;return C(-Math.cos(r)*2.1,s%14===0?.2:3.4+Math.sin(r)*2.8,13.85)}),{density:6,size:.22,spread:.18}),e.garland(Array.from({length:13},(i,s)=>{let r=s/12*Math.PI*2;return C(Math.cos(r)*.65,7+Math.sin(r)*.65,13.8)}),{density:9,size:.17,spread:.16,colors:[...St,Re[3]]}),e.light(C(0,2.5,15.5),_s,22)}function D_(e){let t=wi[0],n=24.5;oa(e,t.x,t.z,0,()=>{let i=t.r*.94;Pn(e,0,i,[[.1,21.5],[.9,22.6],[2.3,24],[2.5,24.2],[2.5,24.5]],20,Fr,I.stone),Pn(e,0,i,[[2.6,24.45],[2.4,24.64],[0,24.66]],20,mn,I.snow),Ks(e,1.7,3.3,24.65,i,2.6);let s=Array.from({length:17},(r,o)=>{let a=(o/16-.5)*Math.PI;return C(Math.sin(a)*2.35,25.6,i+Math.cos(a)*2.35)});e.tube(s,.09,mn,I.snow,5,20),e.fine(()=>s.forEach((r)=>e.rod(C(r.x,24.5,r.z),r,.06,Fr,I.plaster))),e.garland(s,{density:5,size:.2,spread:.06,leafy:!1}),e.light(C(0,26,i+2),_s,10)})}function U_(e,t,n,i){let s=Math.hypot(n.x-t.x,n.z-t.z);e.within(new Te().makeRotationY(Math.atan2(t.z-n.z,n.x-t.x)).setPosition((t.x+n.x)/2,i,(t.z+n.z)/2),()=>{let r=(o)=>-.7-2.6*Math.abs(o*2-1)**2.4;for(let o of[-1,1])e.sheet(12,1,(a,l)=>[(a-.5)*s*o,r(a)*(1-l)+.8*l,o*.9],In,I.stone),e.garland([C(-s/2,.6,o*1.02),C(0,.3,o*1.02),C(s/2,.6,o*1.02)],{density:4,size:.18,spread:.05,leafy:!1});e.sheet(12,1,(o,a)=>[(o-.5)*s,r(o),(a-.5)*1.8],In,I.stone),e.box(s,.3,2.1,0,.75,0,mn,I.snow,2),aa(e,14,(o)=>C((o/13-.5)*s*.7,r(.15+o/13*.7),o%2?.85:-.85))})}function F_(e){let s=(a)=>-9.5*a*a*(3-2*a)*.95,r=(a)=>s(a)-.8-9*(1-Math.abs(Math.sin(a*Math.PI*4))**.55),o=(a)=>13.6+23*a;for(let a of[-1,1]){e.sheet(48,1,(c,h)=>{let d=a>0?1-c:c;return[a*1.7,r(d)*(1-h)+(s(d)+.75)*h,o(d)]},In,I.stone);let l=Array.from({length:13},(c,h)=>C(a*1.7,s(h/12)+.85,o(h/12)));e.tube(l,.24,mn,I.snow,6,26),e.garland(l.map((c)=>c.clone().setX(a*1.98)),{density:3.4,size:.2,spread:.06,leafy:!1,kind:Ne.chase});for(let c=1;c<=4;c++){let h=c/4,d=C(a*1.7,s(h)+.9,o(h));e.rod(d,d.clone().add(C(0,1.9,0)),.08,Yf,I.wood),e.bulb(d.clone().add(C(0,2.1,0)),_s,.85,Ne.twinkle,.5,5)}}e.sheet(48,1,(a,l)=>[(l-.5)*2*1.7,r(a),o(a)],In,I.stone),e.sheet(24,2,(a,l)=>[(.5-l)*2*1.7,s(a)+.1,o(a)],mn,I.snow)}function Zf(e,t,n,i,s,r,o,a=0){e.sheet(i,s,(l,c)=>{let[h,d]=th(-l*Math.PI*2),u=1-c,p=1+n*u+.3*(Be(h*.32+30,d*.32+u*7)-.5)*Math.min(1,u*4);return[h*p,-t*u,d*p]},r,o,a)}var th=(e)=>{let t=1+.16*(Be(Math.cos(e)*3+9,Math.sin(e)*3+9)-.5);return[Math.cos(e)*24*t,Math.sin(e)*18.5*t]};function Jf(e,t,n,i,s=0){let r=[[1.02,-1.3],[1.06,-.5],[1.02,.12],[.94,.2],[0,.1]];e.sheet(t,r.length-1,(o,a)=>{let[l,c]=th(-o*Math.PI*2),[h,d]=r[Math.round(a*(r.length-1))];return[l*h,d<0?d*(.5+1.3*Be(l*.5+60,c*.5+60)):d,c*h]},n,i,s)}function $f(e){Zf(e,13,.24,64,9,R_,I.plaster),Jf(e,64,mn,I.snow),aa(e,130,(t)=>{let[n,i]=th((t+e.rnd())/130*Math.PI*2);return C(n*1.045,-.6,i*1.045)},2.2),wi.forEach((t,n)=>I_(e,t,n<7||n>13)),ra.slice(1).forEach((t,n)=>L_(e,wi[ra[n]],wi[t],5.4)),jc(e,1.2,2.4,8,9,12,8.5,1.55),jc(e,-10,.5,6.4,8,8.5,6.5,1.1),jc(e,11.2,-1.5,5.6,7.5,7.5,6,1),N_(e),D_(e),U_(e,wi[3],wi[1],14.5),F_(e);for(let[t,n,i]of[[-9.5,8,6.5],[9.8,7.6,5.4],[-14,4.8,4.4],[14.6,5,4.6]])Ot(e,t,0,n,i,90,i>5?St:Re);for(let[t,n,i,s]of[[1,5,9,7],[-13,4,7,5],[13,4,7,5],[1,26,3,6],[-7,20,-1,5]])e.bulb(C(t,n,i),[.11,.045,.012],s,Ne.far,.5,0)}function Kf(e,t,n,i){let s=t.y??0,{eave:r}=Or(t),o=Or(t).y;Pn(e,t.x,t.z,[[t.y===void 0?t.r*1.15:.1,s-2],[t.r*.93,o]],n,Qc,I.far,i),Pn(e,t.x,t.z,[[t.r*.9,o-.1],[r,o],[r*Dr(.22),o+t.roof*.22],[0,o+t.roof*1.06]],n,sa,I.far,i)}function jf(e,t,n){Zf(e,26,1.1,18,3,sa,I.far,n),Jf(e,18,sa,I.far,n);for(let i of wi){Kf(e,i,9,n);let s=i.y??0;e.bulb(C(i.x,Or(i).y+i.roof*1.1,i.z),[1,.6,.24],.3*i.r*t+.5*t,Ne.far,.5,0);for(let r=s+3;r<s+i.h-1;r+=5)e.bulb(C(i.x+(e.rnd()-.5)*i.r,r,i.z+i.r+.4),e.pick(Re),.8*t,Ne.far,e.rnd(),0)}ra.slice(1).forEach((i,s)=>{let r=wi[ra[s]],o=wi[i];if(e.sheet(1,1,(a,l)=>[r.x+(o.x-r.x)*a,5.5*l,r.z+(o.z-r.z)*a],Qc,I.far,n),o.z>0||r.z>0)for(let a=1;a<5;a++)e.bulb(C(r.x+(o.x-r.x)*a/5,4.8,r.z+(o.z-r.z)*a/5+.9),e.pick(Re),.55*t,Ne.far,e.rnd(),0)}),e.mesh(new ii(8,12,9).translate(1.2,6,2.4),Qc,I.far,n),e.mesh(new Ct(6.2,8.5,4).rotateY(Math.PI/4).translate(1.2,16.2,2.4),sa,I.far,n)}function Qf(e,t,n){let i=e.rnd()*6;for(let s=0;s<6;s++){let r=i+s*1.26,o=s===0?0:4.2+e.rnd()*2,a={x:Math.cos(r)*o,z:Math.sin(r)*o,r:s===0?1.9:.95+e.rnd()*.5,h:s===0?11:3.5+e.rnd()*5,roof:s===0?8.5:4+e.rnd()*2.5,y:1.2};Kf(e,{...a,y:void 0,h:a.h+1.2},8,n),e.bulb(C(a.x,a.h+1.2+a.roof*1.1,a.z),[1,.6,.24],.7*t,Ne.far,.5,0);for(let l of[-1,1])e.bulb(C(a.x+l*(a.r+.2),1.2+a.h*.6,a.z),e.pick(Re),.7*t,Ne.far,e.rnd(),0),e.bulb(C(a.x,1.2+a.h*.35,a.z+l*(a.r+.2)),e.pick(s%3?Re:At),.7*t,Ne.far,e.rnd(),0)}}var ih=[.5,.6,.88],np=[.11,.12,.2],ep=[{away:175,height:62,haze:.2,seed:4,lamps:1500},{away:285,height:112,haze:.45,seed:21,lamps:1e3},{away:420,height:170,haze:.68,seed:47,lamps:420}],ip=(e)=>Ue(0,.45,Math.cos(e))*Ue(.2,-.15,Math.sin(e))*Ue(-1,-.9,Math.sin(e));function zr(e,t){return{x:Math.cos(e)*(30+t)*(1+2.1*ip(e)),z:-235+Math.sin(e)*(235+t*.9)}}function nh(e,t){let n=Math.cos(t)*9+e.seed,i=Math.sin(t)*9+e.seed,s=Be(n,i)*.62+Be(n*2.7,i*2.7)*.27+Be(n*7,i*7)*.11;return e.height*(.34+.95*s)*(1-.62*ip(t))}function O_(e,t){e.sheet(460,16,(i,s)=>{let r=i*Math.PI*2,o=zr(r,t.away+46*s+16*Be(Math.cos(r)*30+t.seed,Math.sin(r)*30+s*5)),a=(c)=>1-Math.abs(Be(Math.cos(r)*c+s*c*.13+t.seed,Math.sin(r)*c-s*c*.1)*2-1),l=s<1?(a(26)*.6+a(61)*.3+a(140)*.12-.55)*.3*Math.min(1,s*4):0;return[o.x,-46+(nh(t,r)+46)*Math.min(1,s**.85+l*s),o.z]},ih,I.far,t.haze);let n=0;for(let i=0;n<t.lamps&&i<t.lamps*12;i++){let s=e.rnd()*Math.PI*2;if(Be(Math.cos(s)*16+t.seed*3,Math.sin(s)*16)<.5+e.rnd()*.2)continue;let r=.06+e.rnd()**1.6*.5,o=zr(s,t.away-4);e.bulb(C(o.x,dt(-4,nh(t,s),r),o.z),e.pick(Re),(.5+e.rnd()*.65)*(t.away/200)**.8,Ne.far,e.rnd(),0),n++}}function la(e,t){let n=zr(e,58+135*t),i=9*Be(Math.cos(e)*14+t*4,Math.sin(e)*14)+5*Be(n.x*.045,n.z*.045)+1.8*Be(n.x*.13,n.z*.13);return{x:n.x,y:-16*t+i-60*Ue(-.55,-.85,Math.sin(e)),z:n.z}}function B_(e){e.sheet(300,22,(t,n)=>{let i=la(t*Math.PI*2,n);return[i.x,i.y,i.z]},ih,I.far,.12);for(let t=0;t<2800;t++){let n=e.rnd()*Math.PI*2,i=e.rnd();if(Math.sin(n)<-.5||Be(Math.cos(n)*20+i*6,Math.sin(n)*20)<.4)continue;let s=la(n,i);e.bulb(C(s.x,s.y+2.5,s.z),e.pick(Re),.45+e.rnd()*.5,Ne.far,e.rnd(),0)}}function z_(e,t){let n=e.getAttribute("position");for(let i=0;i<n.count;i++){let s=1+(Be(n.getX(i)*.5+40,n.getY(i)*.4+n.getZ(i)*.5+40)-.5)*.26*t;n.setXYZ(i,n.getX(i)*s,n.getY(i),n.getZ(i)*s)}return e}function k_(e,t,n,i,s,r){e.floating(2.4,e.rnd()*6,()=>{e.within(new Te().makeRotationY(e.rnd()*6).scale(C(s,s,s)).setPosition(t,n,i),()=>{e.mesh(z_(new Ct(11,17,26,8).rotateX(Math.PI).translate(0,-8.5,0),1.5),np,I.far,r),e.mesh(new Qt(11.3,26,8,0,Math.PI*2,0,Math.PI/2).scale(1,.16,1),ih,I.far,r),Qf(e,s,r);for(let o=0;o<22;o++){let a=o/22*Math.PI*2;e.bulb(C(Math.cos(a)*11.2,.8,Math.sin(a)*11.2),e.pick(Re),.45*s,Ne.far,e.rnd(),0)}for(let o=0;o<12;o++)e.bulb(C(0,-18-o*1.8,0),e.pick(At),.5*s*(1-o/15),Ne.farChase,o/12,0)})})}function tp(e,t,n,i,s,r){e.within(new Te().makeRotationY(r).setPosition(t,n,i),()=>{for(let[o,a,l,c]of[[s,170,1.5,Re],[s*.93,150,.9,At],[s*.5,80,1,Re],[s*.12,24,1.3,Re]])for(let h=0;h<a;h++){let d=h/a*Math.PI*2;e.bulb(C(Math.cos(d)*o,Math.sin(d)*o,0),e.pick(c),l,Ne.farChase,h/a,0)}for(let o=0;o<16;o++){let a=o/16*Math.PI*2;for(let l=2;l<15;l++)e.bulb(C(Math.cos(a)*s*(l/15),Math.sin(a)*s*(l/15),0),e.pick(Re),.8,Ne.farChase,l/15,0);e.bulb(C(Math.cos(a)*s*1.05,Math.sin(a)*s*1.05-2,0),[1,.16,.06],3,Ne.far,e.rnd(),0)}for(let o of[-1,1])e.mesh(new It(.8,1.6,s*1.5,6).rotateZ(o*.3).translate(o*s*.23,-s*.72,0),np,I.far,.3)})}function Br(e,t,n,i,s){for(let r=0;r<3;r++)for(let o=0;o<190;o++){let a=o/190,l=a*Math.PI*2*5+r*Math.PI*2/3,c=i*.11*(1-a)**1.2+1;e.bulb(C(t+Math.cos(l)*c,-6+a*i,n+Math.sin(l)*c),e.pick(s),1.25,Ne.farChase,a,0)}e.bulb(C(t,i-3,n),[1,.72,.4],8,Ne.far,.5,0)}function sp(e){B_(e);for(let n of ep)O_(e,n);let t=[[2.62,0,1.25],[3.5,1,1.9],[.42,0,1.2],[4.32,1,1.7],[1.72,1,1.8],[5.02,1,1.75],[3.08,0,1.1],[.95,1,1.9],[5.62,2,1.7]];for(let[n,i,s]of t){let r=ep[i],o=zr(n,r.away+34),a=new Te().makeRotationY(Math.atan2(-o.x,-235-o.z)).scale(C(s,s,s)).setPosition(o.x,nh(r,n)*.84-9*s,o.z);e.within(a,()=>jf(e,s,r.haze*.8+.08))}for(let n=0;n<20;n++){let i=n/20*Math.PI*2+e.rnd()*.2,s=105+e.rnd()*190,r=zr(i,s);k_(e,r.x,46+e.rnd()*88+s*.12,r.z,.75+e.rnd()*1.1,.12+s*.0013)}tp(e,-178,62,-236,52,1.25),tp(e,172,58,-60,40,-1.05),Br(e,-92,-640,150,Re),Br(e,108,-655,175,At),Br(e,-150,-395,130,At),Br(e,150,-262,140,Re),Br(e,-140,-40,120,Re);for(let n=0;n<1100;n++){let i=120+e.rnd()*420,s=-310-e.rnd()*420;if(Be(i*.024,s*.024)<.55)continue;e.bulb(C(i,Je(i,s)+1.6,s),e.pick(e.rnd()<.2?St:Re),.5+e.rnd()*.5,Ne.far,e.rnd(),0)}for(let n=0;n<1100;n++){let i=e.rnd()*2-1,s=(e.rnd()+e.rnd()+e.rnd()-1.5)*95;e.bulb(C(-560+i*330+s*.5,250+210*(1-i*i)+s,-240-i*620),e.pick(e.rnd()<.6?St:At),.9+e.rnd()**4*2.4,Ne.far,e.rnd(),0)}for(let n=0;n<1050;n++){let i=e.rnd()<.5?-1:1;e.bulb(C(i*(26+e.rnd()**1.5*250),e.rnd()*170,60-e.rnd()*760),e.pick([Re[0],Re[1],Re[3]]),.75+e.rnd()*.7,Ne.lantern,e.rnd(),0)}}var rp=[.6,.7,.95],op=[.014,.04,.046],H_=[1,.42,.12];function G_(e){if(e>-118)return 25;if(e>-172)return 36;if(e>-214)return 27;if(e>-350)return 0;if(e>-424)return 29;return 14}function sh(e,t,n){if(Math.abs(e-Vt(t))<G_(t)+n||zi(e,t)>.01)return!1;if(Math.hypot(e/li.rx,(t-li.z)/li.rz)<1.07)return!1;if(Math.hypot(e,t-it.z)<it.r+4||Math.hypot(e-Gt.x,t-Gt.z)<38)return!1;if(ms(e,t)>.02||t<-470&&e<45)return!1;return t<14||Math.abs(e)>14}class ah{near=[];far=[];houses=[];constructor(e,t){let n=e.rnd,i=3.9;for(let s=88;s>-512;s-=3.9)for(let r=-103;r<103;r+=3.9){let o=r+n()*3.9,a=s-n()*3.9;if(!sh(o,a,0))continue;let l=Be(o*.034+3,a*.034)*.7+Be(o*.11,a*.11+6)*.3;if(l<.44&&n()<.24&&sh(o,a,4)&&!this.houses.some((c)=>Math.hypot(c.x-o,c.z-a)<7.5))this.house(e,o,a);else if(n()<(l>.46?.97:.8))this.tree(e,o,a,l)}this.thicket(e,t);for(let s=-180;s>-640;s-=5.4)for(let r=58;r<330;r+=5.4){let o=r+n()*5.4,a=s-n()*5.4,l=ms(o,a);if(o<104&&l<.5||o>104&&a>-302||Math.abs(a+448)<26&&o<150)continue;let c=Be(o*.026+8,a*.026)*.7+Be(o*.09,a*.09)*.3;if(c<.43&&n()<.13&&!this.houses.some((h)=>Math.hypot(h.x-o,h.z-a)<10))this.house(e,o,a,!0);else if(c>.45&&n()<.85)this.far.push({x:o,y:Je(o,a)-.3,z:a,yaw:n()*6,s:.55+n()*.6,h:7})}for(let s=0;s<5200;s++){let r=la(n()*Math.PI*2,n());if(Be(r.x*.017,r.z*.017)<.42+n()*.16||r.y<-14)continue;this.far.push({...r,y:r.y-.4,yaw:n()*6,s:.9+n()*.9,h:9})}}thicket(e,t){let n=[...t],i=2.1;for(let s=-160;s>-482;s-=2.1){if(s<-214&&s>-344)continue;for(let r=-30;r<96;r+=2.1){let o=r+e.rnd()*2.1,a=s-e.rnd()*2.1,l=o>14&&a<-424;if((l?Math.abs(a+444.5+(o-21)*.1)-1.2:Math.abs(o)-(a<-424?1.6:0))<4||!l&&Math.abs(o)>29||zi(o,a)>.01)continue;if(Math.hypot(o,a-it.z)<it.r+2.5||Math.abs(Math.hypot(o-ft.x,a-ft.z)-ft.r)<4.5||a<-478)continue;if(Wt.some((x)=>Math.hypot(x.x-o,x.z-a)<4))continue;let h=Be(o*.16+11,a*.16);if(h<(l?.36:.26)||e.rnd()>.88)continue;let d=.15+e.rnd()*.15+Math.max(0,h-.45)*.55,u=2.4*d;if(n.some((x)=>Math.hypot(x.x-o,x.z-a)<x.r+u))continue;if(this.near.push({x:o,y:Je(o,a)-.9*d,z:a,yaw:e.rnd()*6.28,s:d,h:9*d}),t.push({x:o,z:a,r:u*.55}),e.rnd()>.22)continue;let p=e.pick([Re,St,At]);for(let x=0;x<16;x++){let v=(x+.5)/16,g=v*17,m=u*1.05*(1-v)+.05;e.bulb(C(o+Math.cos(g)*m,Je(o,a)+9*d*(.06+v*.86),a+Math.sin(g)*m),e.pick(p),.09,Ne.twinkle,e.rnd(),1)}}}}tree(e,t,n,i){if(this.houses.some((l)=>Math.hypot(l.x-t,l.z-n)<4.6))return;let s=.42+e.rnd()*.5+Math.max(0,i-.5)*.8,r={x:t,y:Je(t,n)-.25,z:n,yaw:e.rnd()*6.28,s,h:9*s},o=Math.abs(t)<66;if((o?this.near:this.far).push(r),!o||e.rnd()>.15)return;let a=e.pick([Re,Re,St,At]);for(let l=0;l<26;l++){let c=(l+.5)/26,h=c*22+r.yaw,d=r.h*.27*(1-c)+.1;e.bulb(C(t+Math.cos(h)*d,r.y+r.h*(.14+c*.84),n+Math.sin(h)*d),e.pick(a),.17,Ne.twinkle,e.rnd(),1)}}house(e,t,n,i=!1){let s=.8+e.rnd()*.55,r=-Math.sign(t)*Math.PI/2+(e.rnd()-.5)*1.5,o=Je(t,n)-.35;this.houses.push({x:t,y:o,z:n,yaw:r,s,h:6*s});let a=(c,h,d)=>C(t+(Math.cos(r)*c+Math.sin(r)*d)*s,o+h*s,n+(Math.cos(r)*d-Math.sin(r)*c)*s);for(let[c,h]of[[0,3.7],[-3.1,0],[3.1,0],[0,-3.7]])e.light(a(c,1.5,h),H_,5);e.bulb(a(0,2.3,3.4),e.pick(Re),.62,Ne.far,e.rnd(),2);for(let c=0;c<9;c++)e.bulb(a(-2.9+c*.72,3+2.6*(1-Math.abs(c-4)/4),3.25),e.pick(Re),.2,Ne.twinkle,e.rnd(),.6);for(let c=0;c<4;c++)e.bulb(a(1.4,6.7,-1),[.15,.17,.25],1.3*s,Ne.smoke,c/4+t,0);let l=a(2.6,0,6.5);if(!i&&!sh(l.x,l.z,0))return;l.y=Je(l.x,l.z)+2.7,e.bulb(l,e.pick(Re),.6,Ne.far,e.rnd(),2.6)}shade(e){let n=new Map,i=(r,o)=>Math.floor(r/8)+100+(Math.floor(o/8)+200)*1e3,s=Math.hypot(e.x,e.z);for(let r of[...this.near,...this.far,...this.houses]){let o=r.h*.3+.7;for(let[a,l]of[[0,1],[.5,.85],[1,.65]]){let c=r.x-e.x/s*r.h*a,h=r.z-e.z/s*r.h*a,d=i(c,h),u=n.get(d);if(u)u.push([c,h,o*l]);else n.set(d,[[c,h,o*l]])}}return(r,o)=>{let a=1;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)for(let[h,d,u]of n.get(i(r+l*8,o+c*8))??[]){let p=Math.hypot(h-r,d-o)/u;if(p<1.25)a=Math.min(a,.22+.78*Math.min(1,p/1.25)**2)}return a}}blocks(e,t){let n=rh(W_);return[...oh(this.near,rh(V_),e,t,n),...oh(this.far,n,e,t),...oh(this.houses,rh(X_),e,t)]}}function rh(e){let t=new Xn(9);return e(t),Wi(t,new Float32Array(t.pos.length))}function V_(e){e.rod(C(0,-.3,0),C(0,2,0),.2,[.03,.02,.02],I.wood,5);let t=7;for(let n=0;n<t;n++){let i=n/t,s=2.75*(1-i)**.9+.25,r=2.7-i*1.1;e.sheet(14,2,(o,a)=>{let l=-o*Math.PI*2+n*1.9,c=Math.sin(o*Math.PI*2*7),h=s*(1-a)*(1+.2*c*(1-a));return[Math.cos(l)*h,.9+i*7+r*a**1.25-(.35-.16*c)*(1-a)*s*.42,Math.sin(l)*h]},op,I.fir)}}function W_(e){for(let t=0;t<4;t++){let n=2.65-t*.6;e.sheet(7,1,(i,s)=>{let r=-i*Math.PI*2+t;return[Math.cos(r)*n*(1-s),.7+t*1.85+3.1*s,Math.sin(r)*n*(1-s)]},op,I.fir)}}function X_(e){let t=[.1,.045,.035];e.box(5.4,3.2,6,0,0,0,t,I.plaster,9);let n=(s)=>2.9+3*(1-Math.abs(s))**1.15;for(let s of[3,-3])e.sheet(6,1,(r,o)=>{let a=(r*2-1)*Math.sign(s);return[a*2.7,2.9+(n(a)-2.9)*o,s]},t,I.plaster);e.sheet(12,5,(s,r)=>{let o=s*2-1,a=(1-Math.abs(o)**8)*(1-Math.abs(r*2-1)**8);return[o*3.3,n(o)-.12+.5*a,(r-.5)*7.2]},rp,I.snow),e.box(.8,2.2,.8,1.4,4,-1,[.09,.05,.045],I.stone,9),e.box(1,.3,1,1.4,6.2,-1,rp,I.snow,9);let i=(s,r,o,a)=>e.within(new Te().makeRotationY(a).setPosition(s,r,o),()=>{e.sheet(1,1,(l,c)=>[(l-.5)*1.1,c*1.25,.05],[.4,.6,.5],I.window,3.4)});for(let s of[-1.55,1.55])i(s,1,3,0),i(s,1,-3,Math.PI);for(let s of[-1.5,1.5])i(2.7,1,s,Math.PI/2),i(-2.7,1,s,-Math.PI/2);i(0,3.4,3,0),e.box(.95,1.9,.1,0,0,3.02,[.16,.03,.02],I.wood,9)}function oh(e,t,n,i,s){let r=new Map;for(let a of e){let l=`${Math.sign(a.x)}:${Math.floor(a.z/70)}`,c=r.get(l);if(c)c.push(a);else r.set(l,[a])}let o=ai(17);return[...r.values()].map((a)=>{let l=a.map((S)=>({o:S,k:o()})).sort((S,b)=>S.k-b.k).map((S)=>S.o),c=new Float32Array(l.flatMap((S)=>[S.x,S.y+1.2,S.z])),h=new Float32Array(l.flatMap(()=>[0,1,0])),d=i.bake(c,h),u=new Te,p=new Float32Array(l.length*16);l.forEach((S,b)=>u.makeRotationY(S.yaw).scale(C(S.s,S.s,S.s)).setPosition(S.x,S.y,S.z).toArray(p,b*16));let x=(S)=>{let b=new ct;for(let[R,f]of Object.entries(S.attributes))b.setAttribute(R,f);b.setIndex(S.index),b.setAttribute("aWarm",new Bn(d.slice(),3).setUsage($l));let w=new Fi(b,n,l.length);return w.instanceMatrix.array.set(p),w},v=x(t);if(v.computeBoundingSphere(),!s)return{mesh:v,arrange:(S,b)=>{v.count=Math.ceil(l.length*b)}};let g=x(s);g.boundingSphere=v.boundingSphere;let m=(S,b)=>{let w=S.geometry.getAttribute("aWarm");b.forEach((R,f)=>{S.instanceMatrix.array.set(p.subarray(R*16,R*16+16),f*16),w.array.set(d.subarray(R*3,R*3+3),f*3)}),S.count=b.length,S.visible=b.length>0,S.instanceMatrix.needsUpdate=w.needsUpdate=!0},M="";return{mesh:v,simple:g,arrange:(S,b,w)=>{let R=Math.ceil(l.length*b),f=l.slice(0,R).map((L,k)=>k),_=f.filter((L)=>Math.hypot(l[L].x-S.x,l[L].y-S.y,l[L].z-S.z)<w),A=`${R}:${_.join()}`;if(A===M)return;M=A;let N=new Set(_);m(v,_),m(g,f.filter((L)=>!N.has(L)))}}})}var wn=(e,t,n,i,s=1)=>new Te().makeRotationY(i).scale(C(s,s,s)).setPosition(e,t,n),q_=[[.75,.05,.05],[.9,.5,.12],[.1,.25,.75],[.5,.1,.5],[.08,.45,.35]];function ca(e,t,n,i,s){e.floating(.5,e.rnd()*6,()=>{e.ball(s,t,n,i,e.pick(q_),I.chrome,26),e.mesh(new It(s*.2,s*.24,s*.25,12).translate(t,n+s*1.06,i),[.8,.5,.15],I.chrome),e.rod(C(t,n+s,i),C(t,n+s+60,i),.02,[.03,.04,.09],I.glow,3),e.mesh(new Dt(s*.16,s*.035,5,14).translate(t,n+s*1.3,i),[.8,.5,.15],I.chrome);for(let o of[-.42,.42])e.mesh(new Dt(s*Math.sqrt(1-o*o)*1.005,s*.028,4,30).rotateX(Math.PI/2).translate(t,n+s*o,i),[.9,.6,.22],I.chrome);let r=[];for(let o=0;o<=20;o++){let a=o/20*Math.PI*2;r.push(C(t+Math.cos(a)*s*1.02,n+Math.sin(a*2)*s*.12,i+Math.sin(a)*s*1.02))}e.garland(r,{density:5,spread:.03,leafy:!1})})}function Y_(e,t,n){let i=["pointed","hat","round","pointed","round","hat"];for(let o of[-1,1]){let a=o<0?7:4,l=o<0?0:3;while(a>-108){let c=o<0&&l===0,h=c?11.5:7.4+e.rnd()*3;a-=h/2;let d=c?{width:h,depth:11,floors:4,roof:"round",lean:.24,bulge:.14,twist:-.2,drift:-.05,density:13}:{width:h,depth:9,floors:2+Math.floor(e.rnd()*2.6),roof:i[l%i.length],lean:.05+e.rnd()*.17,bulge:.04+e.rnd()*.13,twist:(e.rnd()-.5)*.5,drift:(e.rnd()-.5)*.24,density:a>-50?10:6.5},u=Vt(a)+o*(c?10.2:9.5+e.rnd()*.7);e.within(wn(u,.1,a,-o*Math.PI/2+(e.rnd()-.5)*.12),()=>Zs(e,d)),n.push({x:u+o*d.depth*.5,z:a,r:h*.55,h:d.floors*3.2+h*.6}),a-=h/2+.9+e.rnd()*1.6,l++}}e.within(wn(0,0,25,Math.PI),()=>{Zs(e,{width:17,depth:9,floors:4,roof:"round",lean:.12,bulge:.1,twist:.12,drift:.05,density:8})}),n.push({x:0,z:30,r:9,h:20}),Vc(e,"Merry",Vt(-38)-.6,18.3,-38,1.4),Vc(e,"Christmas",Vt(-38)+.7,14.8,-38,1.4);let s=[];for(let o=-2;o>-116;o-=9.5)s.push(o);s.forEach((o,a)=>{let l=Vt(o);for(let c of[-1,1])$c(e,l+c*5.5,.15,o,-c*.9),t.push({x:l+c*5.5,z:o,r:.3}),uf(e,l+c*5.5,5.5,o+.12,.5);if(e.wire(C(l-5.5,6.7,o),C(l+5.5,6.7,o),1.15,{drops:!0}),a+1<s.length){let c=s[a+1];if(e.wire(C(l-5.5,6.9,o),C(Vt(c)+5.5,6.9,c),1.5),a%2===0)e.wire(C(l+5.5,6.9,o),C(Vt(c)-5.5,6.9,c),1.3,{colors:St,size:.17})}});let r=[[-5.9,.2,1.05,.9],[-6.9,-.7,.82,.6],[6.6,-13,1,-1.2],[-6.8,-32,1.1,1.3],[6.9,-55,.95,-1.4],[-6.7,-80,1,1.2]];for(let[o,a,l,c]of r){let h=Vt(a)+o;Vi(e,h,Je(h,a)-.05,a,l,c),t.push({x:h,z:a,r:.65*l}),n.push({x:h,z:a,r:.55*l,h:2.2*l})}for(let o=-6;o>-112;o-=8.5+e.rnd()*3){let a=e.rnd()<.5?-1:1,l=Vt(o)+a*(7.3+e.rnd()*.5),c=2.6+e.rnd()*1.6;Ot(e,l,Je(l,o),o,c,70);for(let h=0;h<4;h++)Ei(e,l-a*(.5+.35*(h%2)),Je(l,o)-.02,o-.75+h*.5,.34+e.rnd()*.24,e.rnd()*3);t.push({x:l,z:o,r:.8}),n.push({x:l,z:o,r:.7,h:c})}}function Z_(e){for(let t=0;t<5200;t++){let n=(t%2===0?-1:1)*(28+e.rnd()*74),i=20-e.rnd()*490;if(Bi(n,i)>0||ms(n,i)>.02||Math.hypot(n,i-it.z)<it.r+2||Math.abs(Be(n*.05,i*.05)-.5)>.045)continue;e.bulb(C(n,Je(n,i)+1.3,i),e.pick(e.rnd()<.2?St:Re),.32+e.rnd()*.28,Ne.far,e.rnd(),.5)}}function J_(e,t,n){let{x:i,z:s}=Gt;df(e,i,.45,s,22),e.mesh(new It(8.6,9,.5,48).translate(i,.22,s),[.5,.6,.85],I.snow),t.push({x:i,z:s,r:9}),n.push({x:i,z:s,r:5,h:20});let{x:r,z:o}=mf,a=82,l=(u)=>5.6*(1-u)**1.25+.5+3.4*Math.sin(u*Math.PI*2.2)**2*u,c=(u)=>C(Math.sin(u*5)*3.6*u,0,Math.cos(u*4)*2.6*u),h=(u,p,x,v=0)=>{let g=u*p*Math.PI*2+x,m=l(u)+v;return C(r+Math.cos(g)*m,.4+u*a,o+Math.sin(g)*m).add(c(u))};for(let u=0;u<3;u++){let p=u*Math.PI*2/3;e.sheet(150,2,(x,v)=>{let g=h(x,6,p,(v-.5)*1.7);return[g.x,g.y+.12*Math.sin(v*Math.PI),g.z]},[.55,.66,.95],I.snow);for(let x of[-.85,.85]){let v=Array.from({length:170},(g,m)=>h(m/169,6,p,x));e.garland(v,{density:4.6,spread:.12,size:.19,kind:Ne.chase,leafy:!1})}}for(let u=0;u<6;u++){let p=u*Math.PI/3;e.tube(Array.from({length:24},(x,v)=>h(v/23,-1.5,p,-.3)),.09,[.03,.03,.05],I.wood,4,60)}for(let u=0;u<520;u++){let p=e.rnd(),x=e.rnd()*Math.PI*2,v=l(p)+1+e.rnd()**2*7;e.bulb(C(r+Math.cos(x)*v,2+p*a*1.1,o+Math.sin(x)*v).add(c(p)),e.pick(Re),.09+e.rnd()*.1,Ne.twinkle,e.rnd(),0)}let d=h(1,0,0);Jo(e,d.x,a+3,d.z,2.6),e.mesh(new It(6.6,7,.55,40).translate(r,.25,o),[.5,.6,.85],I.snow),t.push({x:r,z:o,r:7.1}),n.push({x:r,z:o,r:2.5,h:60});for(let u=0;u<12;u++){let p=u/12*Math.PI*2+Math.PI/12;if(Math.abs(Math.cos(p))<.3)continue;let x=i+Math.cos(p)*31,v=s+Math.sin(p)*27;if(Math.hypot(x-r,v-o)<15)continue;e.within(wn(x,.1,v,Math.atan2(i-x,s-v)),()=>Zs(e,{width:9,depth:8,floors:3,roof:u%3===0?"round":"hat",lean:.14,bulge:.12,twist:(e.rnd()-.5)*.7,drift:(e.rnd()-.5)*.2,density:5.5})),e.wire(C(i+Math.cos(p)*24,9,s+Math.sin(p)*21),C(i+Math.cos(p)*2.6,15.5,s+Math.sin(p)*2.6),2.6,{density:2.2})}for(let u of[.5,2.64,3.64,5.78]){let p=i+Math.cos(u)*17.5,x=s+Math.sin(u)*17.5;if(Math.hypot(p-r,x-o)<9)continue;Ot(e,p,.1,x,6.5,170),t.push({x:p,z:x,r:1.6}),n.push({x:p,z:x,r:1.6,h:6});for(let v=0;v<6;v++)Ei(e,p+Math.cos(v*1.05)*1.7,.12,x+Math.sin(v*1.05)*1.7,.45+e.rnd()*.35,e.rnd()*3)}}function $_(e,t,n){for(let i=0;i<5;i++){let s=-171-i*8.5,r=6+i*.5,o=Array.from({length:15},(a,l)=>{let c=l/14*Math.PI;return C(-Math.cos(c)*4.4,Math.sin(c)**.7*r,s+Math.sin(c*2)*.9)});e.tube(o,.27,[.75,.04,.04],I.candy,9,46),e.garland(o,{density:5,spread:.32,leafy:!1});for(let a of[-4.4,4.4])t.push({x:a,z:s,r:.5})}gf.forEach(([i,s,r,o,a],l)=>{e.floating(.5+e.rnd()*.4,l*1.7,()=>{e.within(wn(i,s,r,a,o),()=>{ia(e,5.4,6.5+e.rnd()*3);let c=new Te().makeRotationZ((e.rnd()-.5)*.22).setPosition(0,.2,0);e.within(c,()=>$s(e,{w:4.6,d:5.2,h:3.3,density:6.5,round:l%3===1})),Ot(e,3.9,.3,1.2,3.2,45),Ot(e,-3.8,.3,-1.6,2.6,0);for(let h=0;h<3;h++){let d=h*2.1+l;for(let u=0;u<26;u++)e.bulb(C(Math.cos(d)*3.6,-1.6-u*.33,Math.sin(d)*3.6),e.pick(Re),.13*(1-u/34),Ne.chase,u/26,.6)}})}),n.push({x:i,z:r,r:3.5*o,h:s+5})});for(let i=0;i<34;i++){let r=(i%2===0?-1:1)*(8+e.rnd()*26),o=-168-e.rnd()*48;if(Bi(r,o)>.01)continue;let a=3+e.rnd()*4;Ot(e,r,Je(r,o)-.1,o,a,i%3!==2?100:0,i%3===0?St:Re),t.push({x:r,z:o,r:a*.2}),n.push({x:r,z:o,r:a*.2,h:a})}ca(e,-8,9,-197,1.6),ca(e,7.5,7,-181,1.2),ca(e,17,14,-205,2)}function K_(e){let{from:t,to:n,half:i}=pn,s=[.16,.36,.62],r=90,o=(l)=>t+(n-t)*l,a=(l)=>gs(o(l));e.sheet(90,4,(l,c)=>[(.5-c)*i*2.2,a(l),o(l)],s,I.ice),e.sheet(90,5,(l,c)=>{let h=c*Math.PI;return[Math.cos(h)*i*-1.1,a(l)-.1-Math.sin(h)*(.7+1.5*(1-Math.sin(l*Math.PI)))*Math.min(1,a(l)),o(l)]},s,I.ice);for(let l of[-1,1]){let c=l*i*1.06,h=Array.from({length:61},(d,u)=>C(c,a(u/60)+1.05+.18*Math.abs(Math.sin(u*.63)),o(u/60)));e.tube(h,.075,[.4,.65,.95],I.ice,6,150),e.garland(h,{density:4.2,spread:.1,size:.13,colors:[...At,At[1],Re[3]],leafy:!1,kind:Ne.chase});for(let d=1;d<60;d++){let u=d/60;e.rod(C(c,a(u),o(u)),C(c,a(u)+1.1,o(u)),.05,[.4,.65,.95],I.ice);let p=a(u),x=Math.min(p*.55,.5+e.rnd()*3.2);if(x>.25)e.mesh(new Ct(.1+x*.045,x,6).rotateX(Math.PI).translate(c*(.7+e.rnd()*.3),p-.3-x/2,o(u)),[.35,.6,.95],I.ice)}}for(let l of[-1,1])e.sheet(70,3,(c,h)=>[l*i*(.8+.27*h),a(c)+.03+(.16+.12*Be(c*60,l*5))*Math.sin(h*Math.PI),o(c)],[.6,.7,.95],I.snow);for(let l of[.2,.35,.5,.65,.8]){let c=o(l),h=a(l);for(let d of[-1,1]){let u=[C(d*9,-.2,c),C(d*7.4,h*.55,c),C(d*2.9,h+.2,c),C(d*3.9,h+4.4,c),C(d*1.2,h+7.2,c)];e.tube(u,.3,s,I.ice,8,26),e.garland(u,{density:3.4,spread:.32,colors:At,leafy:!1,size:.14})}e.bulb(C(0,h+7.3,c),[.7,.88,1],1,Ne.twinkle,l)}for(let[l,c,h,d]of[[-18,9,-238,2.6],[22,13,-252,3.4],[-30,16,-270,4.2],[33,10,-292,3],[-19,8,-308,2.4],[17,12,-326,2.8]])ca(e,l,c,h,d);for(let l=0;l<60;l++){let c=l/60*Math.PI*2,h=Math.cos(c)*(68+e.rnd()*8),d=-280+Math.sin(c)*(73+e.rnd()*8);if(Math.abs(h)<9)continue;Ot(e,h,Je(h,d)-.2,d,5+e.rnd()*6,110,[St,Re,St,At][l%4])}}function j_(e){let t=new Te().makeRotationZ(Math.PI).setPosition(0,ps.y,ps.z);e.within(t,()=>{e.sheet(44,12,(s,r)=>{let o=-s*Math.PI*2,a=47*(1-r)*(.92+.16*Be(Math.cos(o)*3+8,Math.sin(o)*3+8));return[Math.cos(o)*a,-.15+.5*Be(Math.cos(o)*a*.3+40,Math.sin(o)*a*.3+40)-2.5*(1-r)**14,Math.sin(o)*a]},[.5,.6,.9],I.snow),e.sheet(44,8,(s,r)=>{let o=s*Math.PI*2,a=47*(1-r)*(.92+.16*Be(Math.cos(o)*3+8,Math.sin(o)*3+8));return[Math.cos(o)*a,-2.6-17*r**.7*(.7+.6*Be(Math.cos(o)*a*.12+30,Math.sin(o)*a*.12+30)),Math.sin(o)*a]},[.5,.6,.9],I.snow),e.within(wn(0,0,4,0,1.15),()=>Kc(e,6));let i=["hat","pointed","round"];for(let s=0;s<9;s++){let r=s/9*Math.PI*2+.35;e.within(wn(Math.cos(r)*20,0,Math.sin(r)*20,-r-Math.PI/2,1.05),()=>Zs(e,{width:8,depth:7,floors:2+s%2,roof:i[s%3],lean:.08,bulge:.08,twist:(e.rnd()-.5)*.5,drift:0,density:5.5}))}for(let s=0;s<17;s++){let r=s/17*Math.PI*2,o=34+s%3*3;e.within(wn(Math.cos(r)*o,0,Math.sin(r)*o,-r-Math.PI/2,1.2),()=>$s(e,{w:4.8,d:5.4,h:3.2,density:4.5,round:s%4===0}))}for(let s=0;s<26;s++){let r=e.rnd()*Math.PI*2,o=11+s%2*15.5+e.rnd()*3;Ot(e,Math.cos(r)*o,0,Math.sin(r)*o,4+e.rnd()*3,60)}for(let s=0;s<10;s++){let r=s/10*Math.PI*2,o=(s+1)/10*Math.PI*2;$c(e,Math.cos(r)*13,0,Math.sin(r)*13,.9),e.wire(C(Math.cos(r)*13,6.7,Math.sin(r)*13),C(Math.cos(o)*13,6.7,Math.sin(o)*13),1.2)}});for(let n=0;n<26;n++){let i=n/26*Math.PI*2,s=32+e.rnd()*10;Ot(e,Math.cos(i)*s,ps.y+10.5-s*.12,ps.z+Math.sin(i)*s,5+e.rnd()*5,60,n%2?St:Re)}for(let n=0;n<26;n++){let i=e.rnd()*Math.PI*2,s=14+e.rnd()*30,r=12+e.rnd()*26;for(let o=0;o<r;o++)e.bulb(C(Math.cos(i)*s,ps.y-3-o*1.1,ps.z+Math.sin(i)*s),e.pick(o%5===0?At:Re),.12+(o%5===0?.12:0),Ne.chase,o/r,0)}}function Q_(e,t,n){for(let a of[-1,1]){for(let[c,h,d,u]of[[5.4,-362.6,2.6,St],[8.6,-360.4,3.4,Re],[12.6,-362.8,4.2,At],[16.8,-361,3.6,St],[21,-364.5,4.4,Re]]){let p=Je(a*c,h);Ot(e,a*c,p-.1,h,d,90,u),t.push({x:a*c,z:h,r:d*.22}),n.push({x:a*c,z:h,r:d*.2,h:d});for(let[x,v,g]of[[-1.1,.9,.6],[.2,1.3,.8],[1.2,.7,.5]])Ei(e,a*c+x,Je(a*c+x,h+v)-.05,h+v,g,e.rnd()*3)}for(let[c,h,d]of[[3.7,-361.2,1.3],[4.4,-364.2,1.6],[7.2,-363.6,1.8],[10.4,-364,2.1]])Ot(e,a*c,Je(a*c,h)-.06,h,d,44,d>1.7?Re:St),t.push({x:a*c,z:h,r:d*.2});let l={x:a*6.6,z:-359.4};Vi(e,l.x,Je(l.x,l.z)-.05,l.z,.85,-a*.5),t.push({...l,r:.55})}Ot(e,0,.1,it.z,12.5,620),t.push({x:0,z:it.z,r:3.3});let i=[[8.2,12,.34],[12.2,17,.42],[16.4,21,.52]];for(let[a,l,c]of i)for(let h=0;h<l;h++){let d=(h+.5)/l*Math.PI*2,u=Math.cos(d)*a;if(Math.abs(u)<2.6)continue;let p=it.z+Math.sin(d)*a;e.within(wn(u,.1,p,-d-Math.PI/2+(e.rnd()-.5)*.4,c),()=>{if(h%4===1)Zs(e,{width:7,depth:6,floors:3,roof:"hat",lean:.1,bulge:.12,twist:.3,drift:0,density:3});else $s(e,{w:4.8,d:5,h:3.2,density:3.4,round:h%3===0})}),t.push({x:u,z:p,r:2.6*c+.2})}for(let a=0;a<40;a++){let l=e.rnd()*Math.PI*2,c=6.4+e.rnd()*12;if(Math.abs(Math.cos(l)*c)<2.4)continue;Ot(e,Math.cos(l)*c,.1,it.z+Math.sin(l)*c,.9+e.rnd()*1.2,0)}for(let a=0;a<700;a++){let l=C(e.rnd()-.5,e.rnd()-.5,e.rnd()-.5).normalize().multiplyScalar(it.r*.93*Math.cbrt(e.rnd()));if(l.y+it.y<.6)continue;e.bulb(l.add(C(0,it.y,it.z)),a%3===0?At[1]:Re[3],.07+e.rnd()*.08,Ne.ball,e.rnd(),0)}let s=[.95,.55,.16],r=it.y+it.r;e.mesh(new It(4.6,5.4,3.4,32,2).translate(0,r+.7,it.z),s,I.chrome),e.mesh(new Dt(2.6,.42,10,32).translate(0,r+4.6,it.z),s,I.chrome);for(let a of[r-.8,r+2.2]){let l=Array.from({length:25},(c,h)=>{let d=h/24*Math.PI*2;return C(Math.cos(d)*5.4,a,it.z+Math.sin(d)*5.4)});e.garland(l,{density:4,size:.24,leafy:!1})}let o=Math.sqrt(it.r**2-it.y**2);for(let a of[-1,1]){let l=Array.from({length:22},(c,h)=>{let d=.13+h/21*(Math.PI-.26);return C(a*Math.sin(d)*(o+.6),.35,it.z+Math.cos(d)*(o+.6))});e.garland(l,{density:7,spread:.22})}for(let a=0;a<30;a++){let c=(a%2===0?-1:1)*(12+e.rnd()*26),h=-352-e.rnd()*100;if(Math.hypot(c,h-it.z)<it.r+3||ms(c,h)>0)continue;let d=4+e.rnd()*5;Ot(e,c,Je(c,h)-.2,h,d,90,a%2===0?St:Re),t.push({x:c,z:h,r:d*.2}),n.push({x:c,z:h,r:d*.2,h:d})}}function ey(e,t){let{y:n,z:i,h:s,r}=Nr;for(let o=0;o<7;o++)for(let a=0;a<640;a++){let l=(a+e.rnd())/640,c=l*Math.PI*2*2.4+o*Math.PI*2/7,h=r*(1-l)**.92*(.96+e.rnd()*.08),d=o%7===3?At[1]:o%7===5?[1,.12,.1]:e.pick(Re);e.bulb(C(Math.cos(c)*h,n+l*s,i+Math.sin(c)*h),d,.36+e.rnd()*.34,Ne.tree,l,0)}for(let o=0;o<1500;o++){let a=e.rnd()**1.3,l=e.rnd()*Math.PI*2,c=r*(1-a)**.92*e.rnd()**.35;e.bulb(C(Math.cos(l)*c,n+a*s,i+Math.sin(l)*c),e.pick(Re),.2+e.rnd()*.2,Ne.tree,e.rnd(),0)}Jo(e,0,n+s+4,i,6),xf.forEach(([o,a,l,c],h)=>{e.floating(.9,h*1.3,()=>e.within(wn(o,a,l,-Math.atan2(o,l+467)+Math.PI,c),()=>{ia(e,5.4,8),e.within(new Te().makeTranslation(0,.2,0),()=>$s(e,{w:4.6,d:5.2,h:3.3,density:6,round:h%2===0})),Ot(e,3.8,.3,1.4,3.4,50)}))});for(let o=0;o<9;o++){let a=-428-o*4.6;for(let l of[-1,1]){let c=l*3.6;Js(e,c,Je(c,a)+.08,a,1.2)}}Vi(e,-4.6,Je(-4.6,-469)-.05,-469,1,Math.PI*.95),Vi(e,-5.9,Je(-5.9,-468.6)-.05,-468.6,.75,Math.PI*.9),t.push({x:-5,z:-469,r:1.2})}function ty(e){let n=(o,a,l=0)=>{let c=o*Math.PI*2*.975,h=jo(c);return C(h.x-Math.sin(c)*a,h.y+l,h.z+Math.cos(c)*a)},i=(o)=>[o.x,o.y,o.z];e.sheet(150,4,(o,a)=>i(n(o,(a-.5)*ft.half*2)),[.2,.42,.72],I.ice),e.sheet(150,4,(o,a)=>i(n(o,(a-.5)*ft.half*2,-.12-.7*Math.sin(a*Math.PI))),[.16,.36,.62],I.ice);for(let o of[-ft.half,ft.half]){e.garland(Array.from({length:150},(a,l)=>n(l/149,o,.08)),{density:4.5,spread:.05,size:.15,leafy:!1,kind:Ne.chase,colors:[Re[3],[1,.6,.26]]});for(let a=2;a<30;a++){let l=n(a/31,o);e.rod(l,l.clone().setY(l.y+1.15),.04,[.3,.55,.9],I.ice),e.bulb(l.clone().setY(l.y+1.25),a%2?At[1]:Re[3],.42,Ne.twinkle,e.rnd(),.7)}}e.within(wn(ke.x,ke.y-.42,ke.z,0,1.62),()=>ia(e,5.4,9));let s=Array.from({length:41},(o,a)=>{let l=a/40*Math.PI*2;return C(ke.x+Math.cos(l)*(ke.r-.4),ke.y+.12,ke.z+Math.sin(l)*(ke.r-.4))});e.garland(s,{density:5,spread:.05,size:.13,leafy:!1,kind:Ne.chase});let r=(o,a)=>{let l=Math.min(1,Math.hypot(o-ke.x,a-ke.z)/9.6);return ke.y-.42+1.62*(.48-.45*l**6-.75*l**12)};Ot(e,-10.6,r(-10.6,-473.6),-473.6,3.6,260,St),Ot(e,-13,r(-13,-470.6),-470.6,2.3,90),Ot(e,-9.4,r(-9.4,-479.2),-479.2,2.6,110);for(let[o,a,l,c]of[[-9.2,-472.6,.55,.4],[-9.9,-471.9,.42,1.1],[-8.9,-474.4,.48,2],[-11.9,-472.2,.5,.2],[-9.6,-475.2,.36,.9]])Ei(e,o,r(o,a),a,l,c);Vi(e,-6.9,r(-6.9,-476.2),-476.2,.95,.35),Vi(e,-5.8,r(-5.8,-476.8),-476.8,.66,.2);for(let[o,a]of[[-7.6,-470.6],[-6.7,-473],[-5,-474.6],[-3.6,-478.4],[-11.6,-468.4],[-7.6,-479.6]])Js(e,o,r(o,a)+.08,a,1)}function ny(e,t){let n=[.012,.011,.016],i=(o)=>(a)=>{a.x+=a.y*.05,a.z+=a.y*.24+o};for(let o=0;o<34;o++){let a=19+o*2.6,l=-451.5-o*.32,c=Je(a,l)-.2;if(e.within(i(0),()=>{e.box(.2,5.4,.2,a,c,l,n,I.wood,2),e.ball(.2,a,c+5.5,l,n,I.wood,7);for(let h of[.7,4.7])e.rod(C(a,c+h,l),C(a+2.6,c+h,l-.32),.05,n,I.wood);if(o<16)for(let h=1;h<9;h++)e.rod(C(a+h*.29,c+.2,l-h*.036),C(a+h*.29,c+5,l-h*.036),.022,n,I.wood,3)}),o<24)t.push({x:a,z:l,r:.4},{x:a+1.3,z:l-.16,r:.6})}for(let o=0;o<17;o++){let a=21.5+o*3.4+o*o*.12,l=-443.5+Math.sin(o*.5)*2.4-o*.35;for(let c of[-1,1]){let h=l+c*1.7,d=Je(a,h);e.rod(C(a,d-.2,h),C(a,d+.95,h),.035,n,I.wood),Js(e,a,d+1,h,.85)}}let s={x:33,z:-436.6};Ot(e,s.x,Je(s.x,s.z)-.1,s.z,6.2,190,St),t.push({...s,r:1.5});for(let[o,a,l,c]of[[31.2,-438.1,.8,.4],[32.2,-438.9,.55,1.1],[30.8,-437,.5,2]])Ei(e,o,Je(o,a)-.05,a,l,c);for(let[o,a,l]of[[29.2,-439.3,1],[28.6,-438,.7]])Vi(e,o,Je(o,a)-.06,a,l,-1.35),t.push({x:o,z:a,r:.65*l});let r;for(let o=0;o<9;o++){let a=48+o*24,l=-434-o*3.5,c=Je(a,l);e.rod(C(a,c-.5,l),C(a+.5,c+9,l+.6),.13,n,I.wood,5),e.rod(C(a+.4,c+8,l-.9),C(a+.5,c+8,l+2),.07,n,I.wood);let h=C(a+.5,c+8.1,l+.6);if(r)e.wire(r,h,1.6,{density:.8,size:.2});r=h}for(let o=0;o<26;o++){let a=195+e.rnd()*60,l=-520+e.rnd()*150;e.within(wn(a,Je(a,l)-.5,l,-Math.PI/2+(e.rnd()-.5),1.5),()=>$s(e,{w:5,d:6,h:3.2,density:1}))}e.within(wn(226,Je(226,-462)-.5,-462,-Math.PI/2,1.1),()=>Kc(e,1.5))}function iy(e){Wt.forEach((t,n)=>{if(n===0)return;let i=t.z<pn.from&&t.z>pn.to,s=ki(t.x,t.z,99);for(let r=0;r<44;r++){let o=r/44*Math.PI*2,a=t.x+Math.cos(o)*1.25,l=t.z+Math.sin(o)*1.25;e.bulb(C(a,(i?gs(l):s)+.08,l),[1,.66,.26],.1,Ne.chase,r/44)}for(let r=0;r<26;r++)e.bulb(C(t.x+(e.rnd()-.5)*1.6,s+2.6+e.rnd()*5,t.z+(e.rnd()-.5)*1.6),[1,.7,.32],.06,Ne.twinkle,e.rnd(),0)})}var lh=[{build:sp},{build:Y_},{build:Z_},{build:J_},{build:$_},{build:K_},{build:j_},{build:Q_},{build:(e,t)=>{ey(e,t),ty(e),ny(e,t),iy(e)}},{landmark:!0,build:(e)=>e.within(wn(Oi.x,Oi.y,Oi.z,Oi.yaw,Oi.scale),()=>$f(e))}];var sy=()=>new Promise((e)=>setTimeout(e));function ry(e){e.traverse((t)=>{if(!(t instanceof ut||t instanceof En))return;let n=t.geometry;n.computeBoundingSphere();for(let i of[...Object.values(n.attributes),n.index])if(i instanceof Nt&&i.usage===Jl)i.onUpload(function(){this.array=new Float32Array(0)})})}var tn=(e,t)=>new Nt(e instanceof Float32Array?e:new Float32Array(e),t);function ys(e,t,n,i={}){return new yt({vertexShader:e,fragmentShader:t,uniforms:n,...i})}var Ti={transparent:!0,depthWrite:!1,blending:Li,blendSrc:zn,blendDst:zn};function hh(e){let t=new ct;return t.setAttribute("position",tn(e.bPos,3)),t.setAttribute("aCol",tn(e.bCol,3)),t.setAttribute("aInfo",tn(e.bInfo,3)),t.setAttribute("aBob",tn(e.bBob,2)),t}function Wi(e,t){let n=new ct;return n.setAttribute("position",tn(e.pos,3)),n.setAttribute("normal",tn(e.nor,3)),n.setAttribute("aCol",tn(e.col,3)),n.setAttribute("aGlow",tn(t,3)),n.setAttribute("uv",tn(e.uv,2)),n.setAttribute("aInfo",tn(e.info,4)),n.setIndex(new Nt(new Uint32Array([...e.idx,...e.fineIdx]),1)),n}var ch={x:160,y:400,z:64},ap=(e,t,n)=>`${Math.floor(e/ch.x+.5)}:${Math.floor(t/ch.y)}:${Math.floor(n/ch.z)}`;function oy(e,t,n){let i=new Map;return[e.idx,e.fineIdx].forEach((s,r)=>{for(let o=0;o<s.length;o+=3){let a=s[o]*3,l=ap(e.pos[a],e.pos[a+1],e.pos[a+2]),c=i.get(l);if(!c)i.set(l,c=[[],[]]);c[r].push(s[o],s[o+1],s[o+2])}}),[...i.values()].map((s)=>{let r=new Map,[o,a]=s.map((u)=>new Uint32Array(u.map((p)=>{let x=r.get(p);if(x===void 0)r.set(p,x=r.size);return x}))),l=(u,p)=>{let x=new Float32Array(r.size*p);for(let[v,g]of r)for(let m=0;m<p;m++)x[g*p+m]=u[v*p+m];return new Nt(x,p)},c={position:l(e.pos,3),normal:l(e.nor,3),aCol:l(e.col,3),aGlow:l(t,3),uv:l(e.uv,2),aInfo:l(e.info,4)},h=(u)=>{if(u.length===0)return;let p=new ct;for(let[x,v]of Object.entries(c))p.setAttribute(x,v);return p.setIndex(new Nt(u,1)),p.computeBoundingSphere(),new ut(p,n)},d={main:h(o),trim:h(a)};return{...d,bounds:(d.main??d.trim).geometry.boundingSphere,landmark:e.landmark}})}function ay(e,t){let n=new Map;for(let s=0;s<e.bPos.length/3;s++){let r=ap(e.bPos[s*3],e.bPos[s*3+1],e.bPos[s*3+2]),o=n.get(r);if(o)o.push(s);else n.set(r,[s])}let i=ai(23);return[...n.values()].map((s)=>{let r=s.map((h)=>({v:h,k:i()})).sort((h,d)=>h.k-d.k).map((h)=>h.v),o=(h,d)=>tn(r.flatMap((u)=>h.slice(u*d,u*d+d)),d),a=new ct;a.setAttribute("position",o(e.bPos,3)),a.setAttribute("aCol",o(e.bCol,3)),a.setAttribute("aInfo",o(e.bInfo,3)),a.setAttribute("aBob",o(e.bBob,2)),a.computeBoundingSphere();let l=new En(a,t),c={points:l,total:r.length,share:1,bounds:a.boundingSphere,landmark:e.landmark};return l.onBeforeRender=()=>{t.uniforms.uBoost.value=c.share**-.75,t.uniformsNeedUpdate=!0},c})}function ly(e,t,n,i){let s=Math.hypot(i.x,i.z),r=i.x/s,o=i.z/s,a=i.y/s,l=1;for(let c of n){let h=c.x-e,d=c.z-t,u=h*r+d*o,p=c.h/a;if(u<-c.r||u>p+c.r)continue;let x=Math.abs(h*o-d*r),v=.4+Math.max(0,u)*.05,g=Ro.smoothstep(x,c.r-v,c.r+v),m=Ro.smoothstep(u,p-2,p+2);l*=Math.max(g,m,.12)}return l}var qi={x0:11,x1:66,z0:-479,z1:-424};function ha(e,t,n,i,s,r,o=0){let a=e.length,l=t.length,c=new Float32Array(a*l*3),h=new Float32Array(a*l*3),d=[];for(let p=0;p<l;p++)for(let x=0;x<a;x++){let v=(p*a+x)*3,g=t[p],m=e[x]+Vt(g);c[v]=m;let M=o>0&&m>qi.x0+2&&m<qi.x1-2&&g>qi.z0+2&&g<qi.z1-2;if(c[v+1]=Je(m,g)-(M?o:0),c[v+2]=g,h[v]=zi(m,g),h[v+1]=Bi(m,g),h[v+2]=ly(m,g,i,s)*r(m,g),x<a-1&&p<l-1){let S=p*a+x;d.push(S,S+1,S+a,S+1,S+a+1,S+a)}}let u=new ct;return u.setAttribute("position",tn(c,3)),u.setIndex(d),u.computeVertexNormals(),u.setAttribute("aGround",tn(h,3)),u.setAttribute("aGlow",tn(n.bake(c,u.getAttribute("normal").array),3)),u}var Xi=(e,t,n,i=1)=>Array.from({length:n+1},(s,r)=>{let o=r/n;if(i===1)return e+(t-e)*o;let a=o*2-1;return(t-e)/2*Math.sign(a)*Math.abs(a)**i+(e+t)/2});function cy(e){let t=new Xn(77),n=[],i=[1,0,0],s=[.012,.012,.02],r=[.35,.025,.025],o=[.55,.58,.7],a=(f,_)=>{_();while(n.length<t.pos.length/3)n.push(f)};a(0,()=>{let f=[[.36,.48],[.33,.56],[.25,.95],[.2,1.14],[.23,1.36],[.17,1.47],[.07,1.52]].map(([_,A])=>new xe(_,A));t.mesh(new Vn(f,9).scale(1,1,.78),i,I.plaster),t.ball(.125,0,1.63,0,[.2,.1,.075],I.plaster,8,1.15),t.mesh(new Ct(.15,.3,9).translate(0,1.84,-.01),r,I.plaster),t.mesh(new Dt(.125,.035,4,9).rotateX(Math.PI/2).translate(0,1.71,-.005),o,I.snow),t.ball(.055,0,2,-.01,o,I.snow,6),t.mesh(new Dt(.11,.05,4,9).rotateX(Math.PI/2).translate(0,1.49,0),r,I.plaster),t.box(.1,.42,.04,.07,1.06,-.17,r,I.plaster,3)});for(let f of[-1,1])a(f,()=>t.box(.13,.8,.17,f*.1,0,0,s,I.plaster,.4)),a(-f*.7,()=>t.mesh(new Sr(.065,.5,2,5).rotateZ(f*.14).translate(f*.29,1.08,0),i,I.plaster));let l=Wi(t,new Float32Array(t.pos.length).map((f,_)=>[.42,.17,.05][_%3]));l.setAttribute("aLimb",tn(n,1));let c=ai(5),h=[[.03,.045,.11],[.12,.02,.02],[.05,.05,.06],[.1,.06,.03],[.025,.06,.06]],d=[],u=(f,_,A,N,L)=>{d.push({x:f,z:_,dir:A,speed:N,size:.95+c()*.1}),d.push({x:f+.62,z:_+.1,dir:A,speed:N,size:L?.62:.92+c()*.08})};u(-4.6,-9,-1,.85,!0),u(-2.7,-21,-1,.95,!1),u(3.4,-16,1,.8,!0),u(4,-40,-1,.9,!1),u(-4.4,-52,1,.75,!0),u(1.4,-70,1,.9,!1),u(-3.9,-88,-1,.8,!1);for(let f of[-30,-61,-97])d.push({x:3.9-c()*7.5,z:f,dir:c()<.5?-1:1,speed:1.1,size:1});let p=[[8.6,-146,2.3],[9.2,-146.4,2.6]];for(let f=0;f<30;f++){let _=.5+f*.187+c()*.12,A=12+c()*4.5;p.push([Gt.x+Math.cos(_)*A,Gt.z+Math.sin(_)*A,Math.atan2(-Math.cos(_),-Math.sin(_))])}for(let f=0;f<16;f++)p.push([(f%2?1:-1)*(5.5+c()*9),-172-f*2.4,c()*6]);let x=Array.from({length:46},(f,_)=>({x:(_%2===0?-1:1)*(24+c()*14),z:li.z+(c()-.5)*62,r:3+c()*11,a:c()*6.28,pace:(c()<.5?-1:1)*(1.8+c()*2),size:c()<.25?.68:.98})),v=ys(Hi,Gi,e,{side:Rt,defines:{PEOPLE:""}}),g=(f,_,A)=>{let N=new ct;for(let[k,B]of Object.entries(l.attributes))N.setAttribute(k,B);N.setIndex(l.index),N.setAttribute("aCoat",new Bn(new Float32Array(f.flatMap(()=>h[Math.floor(c()*h.length)])),3)),N.setAttribute("aWalk",new Bn(new Float32Array(f.flatMap((k)=>[c()*6,k])),2));let L=new Fi(N,v,f.length);return L.boundingSphere=new ti(_,A),{mesh:L,bounds:L.boundingSphere}},m=g(d.map((f)=>f.speed),C(0,1,-51),63),M=g(p.map(()=>0),C(0,1,-170),42),S=g([0,0],C(15.8,15,-443),3),b=g(x.map(()=>.45),C(0,1,li.z),64),w=new Te,R=({mesh:f},_,A,N,L,k)=>f.setMatrixAt(_,w.makeRotationY(L).scale(C(k,k,k)).setPosition(A,Math.max(0,Je(A,N)),N));p.forEach(([f,_,A],N)=>R(M,N,f,_,A,.98)),[[15.5,-443.4,1.35],[16.1,-443.1,1.5]].forEach(([f,_,A],N)=>R(S,N,f,_,A,.98));for(let{mesh:f}of[M,S])f.computeBoundingSphere();return{crowds:[m,M,S,b],walk:(f,_)=>{d.forEach((A,N)=>{if(A.z+=A.dir*A.speed*_,A.z<-112)A.dir=1;else if(A.z>9)A.dir=-1;R(m,N,A.x+Vt(A.z),A.z,A.dir<0?Math.PI:0,A.size)}),x.forEach((A,N)=>{A.a+=A.pace/A.r*_;let L=A.pace>0?0:Math.PI;R(b,N,A.x+Math.cos(A.a)*A.r,A.z+Math.sin(A.a)*A.r,-A.a+L,A.size)});for(let{mesh:A}of[m,b])A.instanceMatrix.needsUpdate=A.visible}}}async function lp(e,t,n,i){let s=n?{LITE:""}:{},r=[],o=[],a=[],l=lh.length*2+5,c=0,h=async()=>{i(c++/l),await sy()};for(let[W,pe]of lh.entries()){await h();let he=new Xn(1200+W*17,pe.landmark);pe.build(he,r,o),a.push(he)}await h();let d=new Xn(4242),u=new ah(d,r);a.push(d);let p=u.shade(t),x=new qc(a.map((W)=>W.lights)),v=new gn,g=new gn,m=new gn,M=ys(Hi,Gi,e,{side:Rt,defines:s}),S=ys(Qo,xs,{...e,uBoost:{value:1}},{...Ti,defines:s}),b=[],w=[],R=!0;for(let W=a.shift();W;W=a.shift()){if(await h(),R){v.add(new ut(Wi(W,x.bake(W.pos,W.nor)),M));let pe=new En(hh(W),S);pe.onBeforeRender=()=>{S.uniforms.uBoost.value=1,S.uniformsNeedUpdate=!0},g.add(pe),R=!1;continue}b.push(...oy(W,x.bake(W.pos,W.nor),M)),w.push(...ay(W,S))}for(let W of b)v.add(...[W.main,W.trim].filter((pe)=>pe!==void 0));g.add(...w.map((W)=>W.points));let f=ys(Mf,Sf,e,{side:Rt,defines:s}),_=n?1.7:1.1,A=Xi(-104,104,n?124:190,1.35),N=[92,0,-60,-120,-200,-300,-400,-516];for(let W=0;W<N.length-1;W++){if(W%3===0)await h();m.add(new ut(ha(A,Xi(N[W],N[W+1],Math.round((N[W]-N[W+1])/_)),x,o,t,p,1.5),f))}m.add(new ut(ha(Xi(qi.x0,qi.x1,n?110:165),Xi(qi.z1,qi.z0,n?110:165),x,o,t,p),f)),m.add(new ut(ha(Xi(104,560,70),Xi(-300,-860,90),x,[],t,p),f)),m.add(new ut(ha(Xi(36,104,30),Xi(-516,-860,60),x,[],t,p),f));let L=new ut(new Qt(it.r,72,48),ys(Ef,wf,e,{...Ti,side:Rt}));L.position.set(0,it.y,it.z),m.add(L);let k=n?1300:2600,B=ai(3),z=new ct;z.setAttribute("position",tn(Array.from({length:k*3},B),3)),z.setAttribute("aSeed",tn(Array.from({length:k*3},B),3));let Z=new En(z,ys(Pf,If,e,Ti));Z.frustumCulled=!1,m.add(Z);let ee=u.blocks(ys(Hi,Gi,e,{side:Rt,defines:{...s,SCATTER:""}}),x);for(let{mesh:W,simple:pe}of ee)m.add(W,...pe?[pe]:[]);let H=cy(e);v.add(...H.crowds.map((W)=>W.mesh));let ie=(W,pe)=>W.distanceTo(pe.center)-pe.radius,J=(W,{scenery:pe,reach:he,detail:Q})=>{let re=he*.5;for(let{main:me,trim:Se,bounds:Fe,landmark:Ee}of b){let $e=ie(W,Fe);if(me)me.visible=Ee||$e<he;if(Se)Se.visible=$e<(Ee?re:Q)}for(let me of w)me.share=Math.min(1,Math.max(.1,(me.landmark?re:Q)/Math.max(1,ie(W,me.bounds)))),me.points.geometry.setDrawRange(0,Math.ceil(me.total*me.share));for(let me of ee)me.arrange(W,pe,he*.16);for(let{mesh:me,bounds:Se}of H.crowds)me.visible=ie(W,Se)<he*.45};for(let W of[v,g,m])ry(W);return i(1),{solid:v,lights:g,unmirrored:m,solids:r,prune:J,walkPeople:H.walk}}var Yi=6,cp=240,hp=.95,uh=16,kr=C(Gt.x,23.4,Gt.z),up=12,Ln={from:Ce.writing+.6,to:Ce.writing+14.6},hy=C(0,-400,0),dh=[0,1,2,2.35,3.5,4,4.3,4.6,6,6.5,7.2,8,8.25,8.5,8.75,10.2,10.7,12,12.2,12.4,12.6,12.8],dp=[[1,.42,.1],[1,.12,.2],[.25,.5,1],[1,.7,.28],[.2,.9,.42],[.75,.25,1]],pp=(...e)=>new Rn(e.map((t)=>C(...t)),!1,"centripetal"),uy=pp([-120,96,-300],[-80,74,-240],[-48,50,-196],[-19.6,17.5,-167],[-17,18,-152]),ua=pp([-17,18,-152],[-12,21,-122],[-5,29,-84],[0,33,-36],[6,36,6],[36,44,10],[60,52,-48],[50,47,-128],[30,48,-192],[58,86,-246],[74,108,-304],[38,74,-368],[10,57,-404],[58,50,-440],[72,64,-510],[38,88,-592],[-42,102,-566],[-54,112,-484],[-62,124,-410]);function fh(e){if(e<Ce.ride)return uy.getPointAt(1-(1-Mt((e-Ce.ride+5)/5))**1.7);let t=Ce.moon-Ce.ride;if(e>Ce.moon)return ua.getPointAt(1).addScaledVector(ua.getTangentAt(1),ua.getLength()/t*(e-Ce.moon));let n=(e-Ce.ride)/t;return ua.getPointAt(dt(n*n,n,Ue(0,.12,n)))}function dy(){let e=(o,a)=>{let l=new Rn(o.map((c)=>C(Gt.x-c.x,a+c.y,-18)),!1,"centripetal");return l.getSpacedPoints(Math.max(2,Math.round(l.getLength()/.55)))},t=[...$o("Merry",up).map((o)=>e(o,80)),...$o("Christmas",up).map((o)=>e(o,48))],n=[],i=[],s=0,r;for(let o of t)for(let a of o)s+=r?r.distanceTo(a):0,r=a,n.push({p:a,at:s}),i.push({p:a,at:s});for(let o of n)o.at/=s;return{path:n,ink:i.flatMap((o)=>o.p.toArray()),marks:i.map((o)=>o.at/s)}}function ph(e){let t=Ue(135,25,Math.abs(e.z-Oi.z))*Ue(45,68,e.y);return e.x-=74*t,t}var fp=(e,t)=>({yaw:Math.atan2(e.x-t.x,e.z-t.z),pitch:Math.asin(Mt((t.y-e.y)/Math.max(.01,e.distanceTo(t)),-1,1))}),fy=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;class mh{shared;moon;brief;boom;group=new gn;t=0;start;leaving=1/0;text=dy();pen=new xe(0,0);shells=Array.from({length:Yi},()=>new gt(0,0,0,-99));tints=Array.from({length:Yi},()=>new gt(1,1,1,hp));sparks;ink;shards;glitter;presents;drops;shardAt=Array.from({length:8},()=>C(0,0,0));shots;fired=0;burst=!1;constructor(e,t,n,i,s){this.shared=e;this.moon=n;this.brief=i;this.boom=s;let r=ai(88),o=(d,u,p,x,v={})=>{let g=new ct;for(let[M,[S,b]]of Object.entries(d))g.setAttribute(M,new Nt(new Float32Array(S),b));let m=new En(g,new yt({vertexShader:u,fragmentShader:p,uniforms:{...e,...x},defines:v,...Ti}));return m.frustumCulled=!1,this.group.add(m),m},a=[],l=[];for(let d=0;d<cp*Yi;d++){let u=d%Yi,p=Math.floor(d/Yi),x=r()*2-1,v=r()*Math.PI*2,g=u%3===1&&p%3===0,m=g?C(Math.cos(v),.35*Math.sin(v),Math.sin(v)).multiplyScalar(1.35):C(Math.cos(v)*Math.sqrt(1-x*x),x,Math.sin(v)*Math.sqrt(1-x*x));m.multiplyScalar(g?1:p%4===0?.3+.5*r():.86+.14*r()),a.push(m.x,m.y,m.z),l.push(u,r(),[33,28,21][u%3])}this.sparks=o({position:[a,3],aDir:[a,3],aSpark:[l,3]},Ff,xs.replace("varying float vSoft;","const float vSoft = 0.0;"),{uShell:{value:this.shells},uTint:{value:this.tints}},{SLOTS:Yi}),this.ink=o({position:[this.text.ink,3],aAt:[this.text.marks,1]},Of,xs.replace("varying float vSoft;","const float vSoft = 0.0;"),{uPen:{value:this.pen}}),this.shards=o({position:[Array(24).fill(0),3],aSize:[Array(8).fill(0),1]},Bf,zf,{}),this.glitter=new vs(e,700,1.5,.3),this.group.add(this.glitter.points);let c=new yt({vertexShader:Hi,fragmentShader:Gi,uniforms:e,side:Rt,defines:{SCATTER:""}});this.presents=[7,9,14].map((d)=>{let u=new Xn(d);Ei(u,0,-.4,0,1,0);let p=Wi(u,new Float32Array(u.pos.length));p.setAttribute("aWarm",new Bn(new Float32Array(uh*3).map((v,g)=>[.75,.48,.3][g%3]),3));let x=new Fi(p,c,uh);return x.frustumCulled=!1,this.group.add(x),x}),this.drops=Array.from({length:uh*3},()=>({x:(r()-.5)*38,z:-118-r()*34,from:Ce.gifts+.6+r()*5,speed:4.6+r()*1.8,spin:r()*6,size:.8+r()*.7}));let h=(d)=>{let u=-.22+d*.022;return C(-Math.sin(u)*30,8.5+d*.12,Gt.z+Math.cos(u)*30)};this.shots=[{at:0,ease:5.6,fov:62,eye:h,look:()=>C(0,12.5,Gt.z)},{at:Ce.wave-1.5,ease:3,fov:66,eye:(d)=>C(-30+(d-Ce.wave)*.5,50,-186),look:()=>C(4,4,-82)},{at:Ce.writing-1.9,ease:2.6,fov:64,eye:()=>C(0,20,-120),look:()=>C(0,68,-18)},{at:Ce.fireworks-1.9,ease:3,fov:66,eye:(d)=>C(0,17+(d-Ce.fireworks)*.12,-102),look:()=>C(0,66,-222)},{at:Ce.aurora-1.6,ease:3,fov:78,eye:()=>C(0,19.8,-102),look:(d)=>C(-66+(d-Ce.aurora)*7,132,-196)},{at:Ce.gifts-1.9,ease:3,fov:66,eye:()=>C(0,3.4,-108),look:()=>C(0,13.5,Gt.z)},{at:Ce.ride-1.6,ease:3.2,fov:72,eye:()=>t.seat(this.course()),look:(d)=>fh(d+1.5).add(C(0,-1.5,0)).lerp(fh(d+.9).add(C(0,6,0)),.5)}],this.group.visible=!1}get active(){return this.start!==void 0}get time(){return this.t}begin(e,t=0){this.start=e,this.t=t,this.leaving=1/0,this.fired=dh.filter((n)=>Ce.fireworks+.2+n*kc<t).length,this.burst=t>Ce.lit;for(let n of this.shells)n.w=-99;this.group.visible=!0}leave(){this.leaving=Math.min(this.leaving,this.t+.6)}update(e,t){let n=this.start;this.t+=e;let{t:i}=this,s=this.brief?Ce.writing:Ce.end;if(i>=Math.min(s,this.leaving)){this.start=void 0,this.group.visible=!1,this.shared.uWave.value.set(0,0),this.shared.uGrand.value.set(1,0);return}let r=this.shared.uTime.value;this.shared.uGrand.value.set(Ue(Ce.lit,Ce.lit+3.4,i)*1.1-.05,Ue(0,1.2,i)),this.shared.uWave.value.set(i-Ce.wave,1-Ue(Ce.writing-2,Ce.writing+.2,i)),this.pen.set(Mt((i-Ln.from)/(Ln.to-Ln.from))*1.001,1-Ue(Ce.fireworks-1.6,Ce.fireworks-.2,i)),this.ink.visible=i>Ln.from&&i<Ce.fireworks,this.fire(r,t),this.rain(r,e);let o=i<Ce.moon?this.direct(n):this.moonrise();return this.flyStars(r,e,o),o.fade*=Ue(0,.6,Math.min(s,this.leaving)-i),o}direct(e){let{t}=this,n=this.shots.filter((c)=>t>=c.at).length-1,i=this.shots[n],s=(c)=>{let h=c.eye(t);return{eye:h,...fp(h,c.look(t)),fov:c.fov}},r=n>0?s(this.shots[n-1]):{...e,eye:e.eye.clone()},o=s(i),a=this.brief?1:Ue(i.at,i.at+i.ease,t),l=r.eye.clone().lerp(o.eye,a);if(n===0)l.y+=Math.min(46,r.eye.distanceTo(o.eye)*.14)*Math.sin(a*Math.PI),ph(l);return{eye:l,yaw:fy(r.yaw,o.yaw,a),pitch:dt(r.pitch,o.pitch,a),fov:dt(r.fov,o.fov,a),fade:1-Ue(Ce.moon-.9,Ce.moon-.1,t),aurora:Ue(Ce.aurora,Ce.aurora+3.5,t)*(1-Ue(Ce.gifts-1.5,Ce.gifts+1,t)),skyward:t>Ce.writing&&t<Ce.gifts-1.9}}moonrise(){let e=C(ke.x,ke.y+5,ke.z);return{eye:e,...fp(e,e.clone().add(this.moon)),fov:19,fade:Ue(Ce.moon,Ce.moon+1,this.t),aurora:0,skyward:!0}}course(){let{t:e}=this,t=(a)=>{if(e>=Ce.moon){let l=(a-Ce.moon)/(Ce.end-Ce.moon),c=C(0,1,0).cross(this.moon).normalize();return C(ke.x,ke.y+5,ke.z).addScaledVector(this.moon,460).addScaledVector(c,dt(120,-120,l)).add(C(0,9*Math.sin(l*Math.PI)-5,0))}if(e>Ce.ride-5)return fh(a);if(e>Ce.writing-2&&e<Ce.fireworks)return this.penAt(a);if(e>Ce.gifts-.5&&e<Ce.gifts+6){let l=(a-Ce.gifts+.5)/6.5;return C(dt(-95,95,l),40+8*l,Gt.z+6-26*Math.sin(l*Math.PI))}return hy.clone()},n=e<Ce.fireworks,i=t(e),r=t(e+(n?.32:.12)).sub(i).normalize(),o=n?r:t(e+.9).sub(t(e+.6)).normalize();if(r.lengthSq()<.5)r.set(0,0,1);return{at:i,ahead:r,later:o,scale:n?.62:e>Ce.moon?3:1.9}}penAt(e){let{path:t}=this.text;if(e<Ln.from)return C(110,104,-60).lerp(t[0].p,Ue(Ce.writing-2,Ln.from,e));if(e>Ln.to)return t[t.length-1].p.clone().lerp(C(-190,150,30),((e-Ln.to)/(Ce.fireworks-Ln.to))**1.5);let n=(e-Ln.from)/(Ln.to-Ln.from),i=Math.max(1,t.findIndex((o)=>o.at>=n)),[s,r]=[t[i-1],t[i]];return s.p.clone().lerp(r.p,Mt((n-s.at)/Math.max(1e-6,r.at-s.at)))}flyStars(e,t,n){let{t:i}=this;if(this.shards.visible=i<Ce.lit+.2,!this.shards.visible)return;let s=this.shards.geometry.getAttribute("position"),r=this.shards.geometry.getAttribute("aSize"),o=C(Math.cos(n.yaw),0,-Math.sin(n.yaw)),a=C(-Math.sin(n.yaw)*Math.cos(n.pitch),Math.sin(n.pitch),-Math.cos(n.yaw)*Math.cos(n.pitch));this.shardAt.forEach((l,c)=>{let h=.9+c*.22,d=5+c*.13;if(i<h)l.copy(n.eye).addScaledVector(a,5).addScaledVector(o,(c-3.5)*.75).add(C(0,.5+.5*Math.sin(c/7*Math.PI),0));let u=Mt((i-h)/(d-h)),p=l.clone().lerp(kr,u*u*(3-2*u)),x=Math.sin(u*Math.PI)*Math.min(7,l.distanceTo(kr)*.1);p.add(C(Math.cos(i*3+c)*x,Math.sin(i*3+c)*x*.6+x,Math.sin(i*3+c)*x));let v=C(s.getX(c),s.getY(c),s.getZ(c));if(s.setXYZ(c,p.x,p.y,p.z),r.setX(c,u>=1?0:Ue(c*.1,c*.1+.4,i)*dt(.7,4.5,u)),u>0&&u<1&&v.distanceTo(p)<30)this.glitter.shed(e,t,45,v,p,.4)}),s.needsUpdate=r.needsUpdate=!0}launch(e,t,n,i,s,r){this.shells[e].set(t,n,i,this.shared.uTime.value),this.tints[e].set(...s,r)}fire(e,t){let{t:n}=this;if(!this.burst&&n>Ce.lit)this.burst=!0,this.launch(0,kr.x,kr.y,kr.z,[.7,.85,1],0);while(this.fired<dh.length&&n>Ce.fireworks+.2+dh[this.fired]*kc){let i=this.fired++;this.launch(i%Yi,Math.sin(i*2.4)*62,82+24*Math.sin(i*1.7+1),-216-14*Math.cos(i*3.1),dp[i*5%dp.length],hp),this.boom()}this.sparks.visible=this.shells.some((i)=>e-i.w<4),this.sparks.geometry.setDrawRange(0,Yi*Math.ceil(cp*t))}rain(e,t){let{t:n}=this,i=n>Ce.gifts&&n<Ce.ride+1,s=new Te,r=new Kn;if(this.presents.forEach((o)=>{o.visible=i}),!i)return;this.drops.forEach((o,a)=>{let l=n-o.from,c=32-o.speed*l,h=l>0&&c>Je(o.x,o.z)-1,d=h?o.size:0,u=o.x+Math.sin(l*1.3+o.spin)*.8;if(this.presents[a%3].setMatrixAt(Math.floor(a/3),s.makeRotationFromEuler(r.set(l*.7+o.spin,l*1.1,.4)).scale(C(d,d,d)).setPosition(u,c,o.z)),h)this.glitter.shed(e,t,9,C(u,c+.6,o.z),C(u,c+1.6,o.z),.7)});for(let o of this.presents)o.instanceMatrix.needsUpdate=!0}}var da=52;class gh{surface;yaw=0;pitch=0;enabled=!1;stir=0;keys=new Set;stick={id:-1,x0:0,y0:0,x:0,y:0};look={id:-1,x:0,y:0};base=document.querySelector("#stick");knob=document.querySelector("#stick i");constructor(e){this.surface=e;addEventListener("keydown",(t)=>{if(!this.enabled||t.ctrlKey||t.metaKey||t.altKey)return;if(this.keys.add(t.code),!t.repeat)this.stir++;if(t.code.startsWith("Arrow")||t.code==="Space"&&!(t.target instanceof HTMLButtonElement))t.preventDefault()}),addEventListener("keyup",(t)=>this.keys.delete(t.code)),addEventListener("blur",()=>this.release()),e.addEventListener("pointerdown",(t)=>this.down(t)),addEventListener("pointermove",(t)=>this.move(t));for(let t of["pointerup","pointercancel"])addEventListener(t,(n)=>this.up(n));e.addEventListener("contextmenu",(t)=>t.preventDefault()),document.addEventListener("mousemove",(t)=>{if(document.pointerLockElement===e)this.turn(t.movementX,t.movementY,.0021)})}async lock(){try{await this.surface.requestPointerLock()}catch(e){console.info("pointer lock:",String(e))}}unlock(){if(document.pointerLockElement)document.exitPointerLock()}walk(){let e=(...r)=>r.some((o)=>this.keys.has(o))?1:0,t=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft"),n=e("KeyW","ArrowUp")-e("KeyS","ArrowDown"),i=e("ShiftLeft","ShiftRight")===1;if(this.stick.id!==-1)t=this.stick.x,n=-this.stick.y,i=Math.hypot(t,n)>.96;let s=Math.max(1,Math.hypot(t,n));return{x:t/s,y:n/s,run:i}}turn(e,t,n){this.stir+=(Math.abs(e)+Math.abs(t))*n,this.yaw-=Mt(e,-160,160)*n,this.pitch=Mt(this.pitch-Mt(t,-160,160)*n,-1.35,1.45)}down(e){if(!this.enabled)return;if(e.pointerType==="mouse"){if(document.pointerLockElement===this.surface)return;this.lock()}else if(e.clientX<innerWidth*.45&&this.stick.id===-1){this.stir++,Object.assign(this.stick,{id:e.pointerId,x0:e.clientX,y0:e.clientY,x:0,y:0}),this.drawStick(!0);return}if(this.look.id!==-1)return;Object.assign(this.look,{id:e.pointerId,x:e.clientX,y:e.clientY})}move(e){if(e.pointerId===this.stick.id){let t=(e.clientX-this.stick.x0)/da,n=(e.clientY-this.stick.y0)/da,i=Math.max(1,Math.hypot(t,n));this.stick.x=t/i,this.stick.y=n/i,this.drawStick(!0)}else if(e.pointerId===this.look.id&&document.pointerLockElement!==this.surface)this.turn(e.clientX-this.look.x,e.clientY-this.look.y,e.pointerType==="mouse"?.0035:.0056),this.look.x=e.clientX,this.look.y=e.clientY}up(e){if(e.pointerId===this.stick.id)this.stick.id=-1,this.drawStick(!1);if(e.pointerId===this.look.id)this.look.id=-1}release(){this.keys.clear(),this.stick.id=-1,this.look.id=-1,this.drawStick(!1)}drawStick(e){this.base.classList.toggle("active",e),this.base.style.left=e?`${this.stick.x0}px`:"",this.base.style.top=e?`${this.stick.y0}px`:"",this.knob.style.transform=e?`translate(${this.stick.x*da}px, ${this.stick.y*da}px)`:""}}var mp=7.5,fa=1.5;function py(){let e=[[.8,7]];for(let r=-4;r>-116;r-=8)e.push([Vt(r),r]);e.push([0,-116],[-8,-126],[-12.6,-140],[-8,-154],[0,-165],[0,-212],[0,-350],[0,-384],[4.7,-388.5],[4.7,-395.5],[0,-400],[0,-430],[9,-440],[17,-446],[8,-456],[0,-463],[0,-473.6]);let t=[],n=0,i=(r,o)=>{n=ki(r,o,n),t.push(C(r,n,o))};for(let r=1;r<e.length;r++){let[o,a]=e[r-1],[l,c]=e[r],h=Math.max(1,Math.round(Math.hypot(l-o,c-a)/fa));for(let d=0;d<h;d++)i(o+(l-o)*d/h,a+(c-a)*d/h)}let s=Math.round(Math.PI*2*ft.r/fa);for(let r=1;r<=s;r++){let o=jo(r/s*Math.PI*2);t.push(C(o.x,o.y,o.z))}return t.push(C(ke.x,ke.y,ke.z),C(ke.x+1.6,ke.y,ke.z+7.3)),t}class xh{group=new gn;route=py();position=C(0,2,0);velocity=C(0,0,0);body;dust;before=C(0,0,0);here=0;constructor(e){this.body=new ut(new Wn(1,1),new yt({vertexShader:Tf,fragmentShader:Af,uniforms:{...e,uAt:{value:this.position},uTilt:{value:0}},...Ti,side:Rt})),this.dust=new vs(e,110,2.4,.11),this.body.frustumCulled=!1,this.group.add(this.body,this.dust.points)}gather(e){this.here=this.nearest(e,0,this.route.length-1),this.position.copy(this.goal(e,this.here+2)),this.before.copy(this.position),this.velocity.set(0,0,0)}update(e,t,n,i){this.here=this.nearest(n,this.here-14,this.here+22);let s=i.map((h)=>this.nearest(C(h.x,h.y,h.z),0,this.route.length-1)),r=s.filter((h)=>h>this.here+1),o=r.length>0?Math.min(...r):s.length>0?Math.max(...s):this.route.length-1,a=Mt(o-this.here,-mp/fa,mp/fa),l=this.goal(n,this.here+a);l.x+=Math.sin(e*1.3)*.7,l.y+=Math.sin(e*2.1)*.28,l.z+=Math.cos(e*1.1)*.5;let c=l.sub(this.position);this.velocity.addScaledVector(c,t*5.5).multiplyScalar(Math.exp(-t*3.1)),this.position.addScaledVector(this.velocity,t),this.body.material.uniforms.uTilt.value=Mt(this.velocity.length()*.06,0,.5),this.dust.shed(e,t,12+this.velocity.length()*5,this.before,this.position,.16),this.before.copy(this.position)}goal(e,t){let n=this.route[Mt(Math.round(t),0,this.route.length-1)];return C(n.x,Math.max(n.y,e.y-1)+1.75,n.z)}nearest(e,t,n){let i=0,s=1/0;for(let r=Math.max(0,t);r<=Math.min(this.route.length-1,n);r++){let o=this.route[r].distanceToSquared(e);if(o<s)s=o,i=r}return i}}var vh=1536,gp=512,_h=12;class yh{renderer;target=new Yt(vh,gp,{type:ln,depthBuffer:!1,generateMipmaps:!1});camera=new fs(-1,1,1,-1,0,1);stage=new Ui;strip=-1;constructor(e,t){this.renderer=e;this.target.texture.wrapS=Vs;let n=new ut(new Wn(2,2),new yt({vertexShader:ta,fragmentShader:ea,uniforms:t,depthTest:!1,depthWrite:!1,defines:{AURORA_STEPS:12,SKY_BAKE:""}}));n.frustumCulled=!1,this.stage.add(n)}refresh(){let e=this.strip<0;this.strip=e?0:(this.strip+1)%_h,this.target.scissorTest=!e,this.target.scissor.set(this.strip*vh/_h,0,vh/_h,gp),this.renderer.setRenderTarget(this.target),this.renderer.render(this.stage,this.camera)}}var Mh=6,pa=(e=0,t=!1)=>new Yt(1,1,{type:ln,samples:e,depthBuffer:t,generateMipmaps:!1});class Sh{renderer;scene=pa(0,!0);shade=new Yt(1,1,{depthBuffer:!1});shadePass=ma(Uf,{uMap:null,uTexel:new xe,uLens:new gt});shading=!1;down=Array.from({length:Mh},()=>pa());up=Array.from({length:Mh-1},()=>pa());camera=new fs(-1,1,1,-1,0,1);quad=new ut(new Wn(2,2));stage=new Ui().add(this.quad);downPass=ma(Lf,{uMap:null,uTexel:new xe,uFirst:0});upPass=ma(Nf,{uMap:null,uTexel:new xe,uGain:.86});finalPass=ma(Df,{uMap:null,uBloom:null,uShade:null,uShading:0,uTime:0,uFade:0});constructor(e){this.renderer=e;this.quad.frustumCulled=!1,this.upPass.blending=Li,this.upPass.blendSrc=zn,this.upPass.blendDst=zn}resize(e,t,n,i){if(this.scene.samples!==n||this.shading!==i){if(this.scene.dispose(),this.scene=pa(n,!0),this.shading=i,i)this.scene.depthTexture=new ni(e,t,Qn)}this.shade.setSize(Math.max(2,e>>1),Math.max(2,t>>1)),this.scene.setSize(e,t),this.down.forEach((s,r)=>s.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.up.forEach((s,r)=>s.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1)))}render(e,t,n){if(this.shading){let r=n.projectionMatrix.elements;this.shadePass.uniforms.uLens.value.set(n.near,n.far,1/r[0],1/r[5]),this.draw(this.shadePass,{texture:this.scene.depthTexture,width:this.scene.width,height:this.scene.height},this.shade)}let i=this.scene;this.down.forEach((r,o)=>{this.downPass.uniforms.uFirst.value=o===0?1:0,this.draw(this.downPass,i,r),i=r});for(let r=Mh-2;r>=0;r--)this.copyInto(this.down[r],this.up[r]),this.draw(this.upPass,i,this.up[r],!1),i=this.up[r];let s=this.finalPass.uniforms;s.uBloom.value=i.texture,s.uShade.value=this.shade.texture,s.uShading.value=this.shading?1:0,s.uTime.value=e,s.uFade.value=t,this.draw(this.finalPass,this.scene,null)}copyInto(e,t){this.downPass.uniforms.uFirst.value=0,this.draw(this.downPass,e,t)}draw(e,t,n,i=!0){e.uniforms.uMap.value=t.texture,e.uniforms.uTexel?.value.set(1/t.width,1/t.height),this.quad.material=e,this.renderer.setRenderTarget(n),this.renderer.autoClear=i,this.renderer.render(this.stage,this.camera),this.renderer.autoClear=!0}}function ma(e,t){let n=Object.fromEntries(Object.entries(t).map(([i,s])=>[i,{value:s}]));return new yt({vertexShader:ta,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1})}var xp=2,bh=3,js=[{budget:.24,samples:0,mirror:.3,mirrorWorld:!1,scenery:.3,shading:!1,reach:150,detail:9},{budget:.4,samples:0,mirror:.32,mirrorWorld:!1,scenery:.45,shading:!1,reach:190,detail:12},{budget:.62,samples:4,mirror:.34,mirrorWorld:!1,scenery:.65,shading:!1,reach:230,detail:16},{budget:.95,samples:4,mirror:.38,mirrorWorld:!1,scenery:.85,shading:!1,reach:280,detail:22},{budget:1.7,samples:4,mirror:.5,mirrorWorld:!0,scenery:1,shading:!0,reach:420,detail:70},{budget:3.2,samples:4,mirror:.5,mirrorWorld:!0,scenery:1,shading:!0,reach:420,detail:90}];class Eh{tier;ceiling;fixed;apply;fps=60;time=0;frames=0;settle=1.5;calm=0;before=0;origin=0;gap=!1;pinned=!1;constructor(e,t,n,i){this.tier=e;this.ceiling=t;this.fixed=n;this.apply=i;i(js[e])}tick(e){let t=e>.5,n=t&&!this.gap;if(this.gap=t,n)return;if(this.settle>0){this.settle-=e;return}if(this.time+=e,this.frames++,this.time<1.2)return;if(this.fps=this.frames/this.time,this.time=0,this.frames=0,this.fixed||this.pinned)return;if(this.before>24&&this.fps<this.before*1.08){if(this.origin-this.tier<2&&this.tier>0)return this.change(this.tier-1);return this.pinned=!0,this.change(this.origin)}if(this.before=0,this.fps<50&&this.tier>0)this.before=this.fps,this.origin=this.tier,this.ceiling=this.tier-1,this.change(this.tier-1);else if(this.fps>57&&this.tier<this.ceiling){if(this.calm++,this.calm>=3)this.change(this.tier+1)}else this.calm=0}change(e){this.tier=e,this.calm=0,this.settle=.6,this.apply(js[e])}}var my=42,gy=1.9,Ms=[.16,.085,.05],xy=[.6,.55,.5],ga=[.32,.2,.1],Qs=[.55,.02,.025],wh=[.95,.52,.12],xa=[.75,.78,.9],vp=[.02,.015,.02];function Hr(e,t,n,i,s){e.floating(.28,i*2.4,()=>{e.within((r)=>{r.x+=t,r.z+=n},()=>{e.mesh(new Qt(1,12,9).scale(.42,.48,1.05).translate(0,1.75,0),Ms,I.plaster),e.mesh(new Qt(1,9,7).scale(.36,.44,.5).translate(0,1.95,.75),Ms,I.plaster),e.tube([C(0,2.05,.85),C(0,2.55,1.25),C(0,2.95,1.4)],.2,Ms,I.plaster,7,6),e.mesh(new Qt(1,9,7).scale(.2,.21,.42).rotateX(.25).translate(0,3.02,1.68),Ms,I.plaster),e.ball(.17,0,2.05,-1.1,xy,I.plaster,7);for(let r of[-1,1]){let o=.9+.12*i;e.tube([C(r*.24,1.6,.75),C(r*.26,1.1,.75+o),C(r*.26,.62+.2*r,1.05+o)],.085,Ms,I.plaster,5,7),e.tube([C(r*.24,1.6,-.75),C(r*.26,1.05,-1.05-o*.6),C(r*.26,.5-.15*r,-1.5-o*.7)],.09,Ms,I.plaster,5,7),e.rod(C(r*.15,3.15,1.45),C(r*.38,3.2,1.35),.06,Ms,I.plaster);let a=[C(r*.1,3.18,1.45),C(r*.42,3.6,1.2),C(r*.62,4.15,1.3),C(r*.48,4.6,1.62)];e.tube(a,.055,ga,I.plaster,5,9),e.rod(a[1],C(r*.5,3.75,1.65),.04,ga,I.plaster),e.rod(a[2],C(r*.95,4.45,1.2),.04,ga,I.plaster),e.rod(a[2],C(r*.66,4.45,.95),.035,ga,I.plaster)}e.mesh(new Dt(.47,.06,5,14).scale(.9,1.05,1).translate(0,1.76,.35),Qs,I.plaster);for(let r=0;r<9;r++){let o=r/9*Math.PI*2;e.bulb(C(Math.cos(o)*.46,1.76+Math.sin(o)*.52,.42),e.pick(r%3?Re:St),.2,0,e.rnd(),0)}if(s)e.ball(.12,0,2.95,2.1,[1,.05,.02],I.glow,8),e.bulb(C(0,2.95,2.16),[1,.05,.025],1.7,0,.5,0)})})}function vy(e){let t=[[1.5,.75],[1.35,.55],[0,.5],[-1.5,.55],[-1.95,1.2],[-2.05,2.5]];for(let n of[-1,1]){e.sheet(5,2,(i,s)=>{let[r,o]=t[Math.round(i*5)];return[n*(.95+.12*s),o+s*(.55+.75*i*i),r]},Qs,I.plaster),e.tube([C(n*.85,.02,-2.3),C(n*.85,0,0),C(n*.85,.02,1.9),C(n*.85,.55,2.7),C(n*.85,1.25,2.55),C(n*.85,1.2,2.15)],.075,wh,I.chrome,6,26);for(let i of[-1.4,0,1.2])e.rod(C(n*.85,0,i),C(n*.9,.6,i),.05,wh,I.chrome);e.garland(t.map(([i,s],r)=>C(n*1.1,s+.55+.75*(r/5)**2,i)),{density:6,spread:.03,size:.2,leafy:!1,colors:[...Re,...St]})}e.sheet(5,1,(n,i)=>{let[s,r]=t[Math.round(n*5)];return[(i-.5)*2,r,s]},vp,I.plaster),e.mesh(new Qt(1,12,9).scale(.62,.78,.58).translate(0,1.75,-.1),Qs,I.plaster),e.mesh(new Dt(.58,.08,5,16).rotateX(Math.PI/2).translate(0,1.6,-.1),vp,I.plaster),e.ball(.31,0,2.68,0,[.42,.2,.14],I.plaster,10),e.mesh(new Qt(1,10,8).scale(.3,.36,.2).translate(0,2.45,.2),xa,I.plaster),e.mesh(new Dt(.29,.085,6,14).rotateX(Math.PI/2).translate(0,2.85,0),xa,I.plaster),e.mesh(new Ct(.29,.8,10).rotateX(-.4).translate(0,3.2,-.14),Qs,I.plaster),e.ball(.12,0,3.55,-.34,xa,I.plaster,7),e.tube([C(-.5,2.1,0),C(-.95,2.5,.15),C(-1.05,3.1,.2)],.17,Qs,I.plaster,6,6),e.ball(.17,-1.06,3.22,.2,xa,I.plaster,7),e.tube([C(.5,2.1,0),C(.75,1.8,.5),C(.4,1.75,.95)],.17,Qs,I.plaster,6,6),e.mesh(new Qt(1,12,9).scale(.85,1.05,.7).translate(0,1.95,-1.3),[.2,.1,.05],I.plaster),e.bulb(C(0,1.6,1.6),[1,.5,.16],1.6,0,.5,0)}class Th{body;lamps;trail;dust;placed=new Te;centre=new D;tail=new D;phase=Math.PI*.7;started=!1;constructor(e){let t=new Xn(2412);t.within((i)=>{i.z-=9},()=>vy(t)),Hr(t,-1,-2.8,0,!1),Hr(t,1,-2.8,1,!1),Hr(t,-1,1.6,2,!1),Hr(t,1,1.6,3,!1),Hr(t,0,6,4,!0);for(let i of[-1,1])t.rod(C(i*.5,1.5,-7.6),C(i*.35,1.9,6),.035,wh,I.glow,3);let n={...e,uPlace:{value:this.placed}};this.body=new ut(Wi(t,new Float32Array(t.pos.length).map((i,s)=>[.5,.22,.09][s%3])),new yt({vertexShader:Hi,fragmentShader:Gi,uniforms:n,side:Rt,defines:{PLACED:""}})),this.lamps=new En(hh(t),new yt({vertexShader:Qo,fragmentShader:xs,uniforms:n,defines:{PLACED:""},...Ti})),this.dust=new vs(e,1500,11,1.35),this.trail=this.dust.points,this.body.frustumCulled=this.lamps.frustumCulled=!1}at(e,t){let n=(1-Math.cos(e))/2;return t.set(this.centre.x+105*Math.sin(e*2)+8*n,this.centre.y+21+53*n,this.centre.z-124*n+6)}seat(e){return this.place(e),C(0,4.7,-12.6).applyMatrix4(this.placed)}place({at:e,ahead:t,later:n,scale:i}){let s=C(0,1,0).cross(t).normalize(),r=t.clone().cross(s).addScaledVector(s,n.dot(s)*1.6).normalize();s.copy(r).cross(t).normalize(),this.placed.makeBasis(s.multiplyScalar(i),r.multiplyScalar(i),t.clone().multiplyScalar(i)).setPosition(e)}loop(){let e=this.at(this.phase,C(0,0,0)),t=(n)=>this.at(this.phase+n,C(0,0,0)).sub(e).normalize();return{at:e,ahead:t(.02),later:t(.12),scale:gy}}update(e,t,n,i){let s=80*Ue(-205,-235,n.z)*Ue(-370,-340,n.z),r=C(n.x+s,n.y,n.z);if(!this.started||this.centre.distanceTo(r)>160)this.centre.copy(r);else this.centre.lerp(r,1-Math.exp(-t*.25));this.phase+=t*Math.PI*2/my,this.place(i??this.loop());let o=C(0,.9,-11.5).applyMatrix4(this.placed);if(this.started&&this.tail.distanceTo(o)<20)this.dust.shed(e,t,130,this.tail,o,2.6);this.tail.copy(o),this.started=!0}}var _p=1.62,_y=4.2,yy=8.6,My=9,_n=(e)=>document.querySelector(e),va=_n("#view"),_a=_n("#intro"),tr=_n("#start"),yp=_n("#start span"),Sy=_n("#hud"),by=new URLSearchParams(location.search),ya=(e)=>{let t=Number.parseFloat(by.get(e)??"");return Number.isFinite(t)?t:void 0},er=matchMedia("(hover: none) and (pointer: coarse)").matches,Gr=matchMedia("(prefers-reduced-motion: reduce)").matches;_n("#upright").addEventListener("click",()=>document.body.classList.add("upright"));async function Ey(){let e=new Fc({canvas:va,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});e.setPixelRatio(1),e.setClearColor(0,1);let t=new D(.06,.6,-1).normalize(),n=new Yt(4,4,{type:ln,generateMipmaps:!1}),i={uMoon:{value:t},uSun:{value:new D(1,.17,-.12).normalize()},uEye:{value:new D},uTime:{value:0},uFog:{value:.005714285714285714},uNoise:{value:lf()},uMirror:{value:0},uMirrorMatrix:{value:new Te},uReflection:{value:n.texture},uPixels:{value:600},uBoost:{value:1},uBall:{value:new D(0,it.y,it.z)},uTree:{value:new D(0,Nr.y,Nr.z)},uAurora:{value:.35},uMeteorHead:{value:new D(0,1,0)},uMeteorTail:{value:new D(0,1,.1)},uMeteor:{value:0},uReveal:{value:0},uWave:{value:new xe(0,0)},uGrand:{value:new xe(1,0)}},s=await lp(i,t,er,(ae)=>{tr.style.setProperty("--done",`${Math.round(ae*100)}%`)}),r=er?new yh(e,i):void 0,o=new ut(new wr(1,4),new yt({vertexShader:bf,fragmentShader:ea,uniforms:{...i,uPanorama:{value:r?.target.texture??null}},side:Rt,depthWrite:!1,defines:r?{SKY_READ:""}:{AURORA_STEPS:16}}));o.frustumCulled=!1,o.renderOrder=5;let a=new xh(i);s.unmirrored.add(a.group);let l=new Th(i);s.solid.add(l.body),s.lights.add(l.lamps,l.trail);let c=new Bc,h=new mh(i,l,t,Gr,()=>c.boom()),d=new Ui().add(s.solid,s.lights,s.unmirrored,o,h.group);for(let ae of[s.solid,s.lights,s.unmirrored])ae.updateMatrixWorld(!0);let u=new fn(70,1,.12,1500);u.rotation.order="YXZ";let p=new fn,x=new Sh(e),v=js[0],g=1,m=68,M=()=>{let ae=innerWidth,T=innerHeight,y=Math.min(devicePixelRatio||1,Math.sqrt(v.budget*1e6/(ae*T))),F=Math.round(ae*y);g=Math.round(T*y),e.setSize(F,g,!1),x.resize(F,g,v.samples,v.shading),n.setSize(Math.round(F*v.mirror),Math.round(g*v.mirror)),u.aspect=ae/T,m=ae<T?80:68,u.fov=m,u.updateProjectionMatrix()},S=ya("q"),b=new Eh(S!==void 0?Mt(Math.trunc(S),0,js.length-1):er?xp:bh+1,er?bh:js.length-1,S!==void 0,(ae)=>{v=ae,M()});addEventListener("resize",M);let w=new gh(va),R=Wt[Mt(Math.trunc(ya("spot")??1)-1,0,Wt.length-1)],f=new D(R.x,0,R.z);f.y=ki(f.x,f.z,99),w.yaw=ya("yaw")??R.yaw,w.pitch=R.pitch,a.gather(f);let _=new xe,A=new Set,N=!1,L=_n("#list"),k=_n("#places"),B=(ae)=>{L.hidden=!ae,k.setAttribute("aria-expanded",String(ae))},z=Wt.map((ae,T)=>{let y=document.createElement("button");return y.type="button",y.textContent=ae.name,y.addEventListener("click",()=>{if(B(!1),!er)w.lock();qe(T)}),L.append(y),y});k.addEventListener("click",()=>B(Boolean(L.hidden))),va.addEventListener("pointerdown",()=>B(!1)),addEventListener("keydown",(ae)=>{let T=Number(ae.key);if(N&&!ae.ctrlKey&&!ae.metaKey&&T>=1&&T<=Wt.length)qe(T-1);if(ae.key==="Escape")B(!1)});let Z=_n("#shards");Z.append(...Wt.map(()=>_n("#shard").cloneNode(!0))),_n("#shard").remove();let ee=!1,H={feet:new D,yaw:0,pitch:0},ie=(ae=0)=>{ee=!1,B(!1),H={feet:f.clone(),yaw:w.yaw,pitch:w.pitch},w.enabled=!1,_.set(0,0),document.body.classList.add("ending"),w.unlock(),h.begin({eye:u.position.clone(),yaw:w.yaw,pitch:w.pitch,fov:u.fov},ae),c.playCarol(()=>h.time)},J=()=>{f.copy(H.feet),Object.assign(w,{yaw:H.yaw,pitch:H.pitch,enabled:!0}),ot=0,u.fov=m,u.updateProjectionMatrix(),a.gather(f),c.stopCarol(),document.body.classList.remove("ending"),document.body.classList.add("ended")};_n("#skip").addEventListener("click",()=>h.leave()),_n("#again").addEventListener("click",()=>{if(N&&!$e&&!Se&&!h.active)ie()}),addEventListener("keydown",(ae)=>{if(ae.key==="Escape"&&h.active)h.leave()});let W=0,pe=0,he=Wt.map((ae)=>new D(ae.x,ki(ae.x,ae.z,99),ae.z)),Q=13,re=2,me={yaw:-2.95,pitch:-.19},Se,Fe=()=>{let ae=Math.PI*2;if(Gr)f.copy(he[he.length-1]),Object.assign(w,me);else Se={t:0,yaw:((w.yaw+1.6)%ae+ae)%ae-1.6,pitch:w.pitch,from:f.clone()};_.set(0,0),c.swell(!0),setTimeout(()=>{c.swell(!1)},(Q+9)*1e3)},Ee=(ae)=>{if(!Se)return;if(Se.t+=ae,Se.t<re)w.stir=0;if(w.stir>.35||Se.t>=Q){Se=void 0;return}let T=Ue(0,1,Se.t/Q);f.lerpVectors(Se.from,he[he.length-1],Ue(0,.4,Se.t/Q)),w.yaw=dt(Se.yaw,me.yaw,T),w.pitch=dt(Se.pitch,me.pitch,T)+.16*Math.sin(T*Math.PI)},$e,Ye=(ae,T)=>ae+Math.atan2(Math.sin(T-ae),Math.cos(T-ae)),qe=(ae)=>{if(!N||$e||h.active)return;let T=f.distanceTo(he[ae]),y=T<4?w.yaw:Ye(w.yaw,Math.atan2(f.x-he[ae].x,f.z-he[ae].z));Se=void 0,$e={t:0,length:Gr?.01:Mt(1.6+T/130,1.6,5),from:f.clone(),yaw:w.yaw,pitch:w.pitch,heading:y,to:ae},_.set(0,0)},xt=(ae)=>{let T=$e;T.t=Math.min(1,T.t+ae/T.length);let y=Wt[T.to],F=Ue(0,1,T.t),te=Math.min(46,6+T.from.distanceTo(he[T.to])*.14);f.lerpVectors(T.from,he[T.to],F),f.y+=te*Math.sin(F*Math.PI);let j=ph(f),se=Ue(0,.35,T.t),le=Ue(.6,1,T.t),q=dt(T.yaw,T.heading,se);if(w.yaw=dt(q,Ye(T.heading,y.yaw),le)-.5*j*Math.sign(Math.cos(T.heading)),w.pitch=dt(dt(T.pitch,-.2,se),y.pitch,le),T.t<1)return;f.copy(he[T.to]),$e=void 0,a.gather(f),st(T.to)},st=(ae)=>{let T=Wt[ae];if(A.has(T.name))return;if(A.size>0)c.chime();if(A.add(T.name),z[ae].classList.add("seen"),Z.children[A.size-1].classList.add("on"),A.size===Wt.length-2)c.prepareCarol();if(ee=A.size===Wt.length,document.body.classList.toggle("complete",ee),ae===Wt.length-1)Fe()},Pt=(ae)=>{let T=w.walk(),y=T.run?yy:_y,F=Math.sin(w.yaw),te=Math.cos(w.yaw),j=1-Math.exp(-ae*9);_.x+=((T.x*te-T.y*F)*y-_.x)*j,_.y+=((-T.x*F-T.y*te)*y-_.y)*j;let se=f.clone();f.x+=_.x*ae,f.z+=_.y*ae,yf(f,se.x);let le=gs(f.z),q=f.y-Je(f.x,f.z);for(let Ae of s.solids){let P=f.x-Ae.x,Y=f.z-Ae.z,ne=Ae.r+.35,oe=Math.hypot(P,Y);if(oe<ne&&oe>.001&&q<3)f.x=Ae.x+P/oe*ne,f.z=Ae.z+Y/oe*ne}let K=ki(f.x,f.z,f.y);f.y+=(K-f.y)*(1-Math.exp(-ae*14));let ce=Math.hypot(f.x-se.x,f.z-se.z);if(W+=ce,pe+=ce,W>(T.run?1.25:.82)){W=0;let P=le>0&&Math.abs(f.y-le)<.4&&Math.abs(f.x)<pn.half||Bi(f.x,f.z)>.5?"ice":zi(f.x,f.z)>.6?"stone":"snow";c.footstep(P,T.run)}Wt.forEach((Ae,P)=>{if((P===Wt.length-1?Math.hypot(f.x-ke.x,f.z-ke.z)<ke.r:Math.hypot(f.x-Ae.x,f.z-Ae.z)<My)&&Math.abs(f.y-he[P].y)<3)st(P)})},Et=9,Bt=2,un=new D,wt=new D,Xt=(ae)=>{if(Et+=ae,Et>Bt){Et=0,Bt=2.5+Math.random()*5;let y=w.yaw+(Math.random()-.5)*1.6;un.set(-Math.sin(y),.55+Math.random()*.6,-Math.cos(y)).normalize(),wt.set(Math.cos(y)*(Math.random()<.5?-1:1),-.4-Math.random()*.5,Math.sin(y)*.3).multiplyScalar(.55)}let T=Et/1.1;if(i.uMeteor.value=T<1?Math.sin(T*Math.PI):0,i.uMeteorHead.value.copy(un).addScaledVector(wt,T).normalize(),i.uMeteorTail.value.copy(un).addScaledVector(wt,Math.max(0,T-.32)).normalize(),i.uMeteorHead.value.distanceToSquared(i.uMeteorTail.value)<1e-6)i.uMeteor.value=0},$t=new D,jt=new Te().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),yn=()=>{u.getWorldDirection($t),p.position.set(u.position.x,-u.position.y,u.position.z),p.up.set(0,1,0),p.lookAt(p.position.x+$t.x,p.position.y-$t.y,p.position.z+$t.z),p.updateMatrixWorld(),p.projectionMatrix.copy(u.projectionMatrix),p.projectionMatrixInverse.copy(u.projectionMatrixInverse),i.uMirrorMatrix.value.copy(jt).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse),i.uMirror.value=1,i.uEye.value.copy(p.position),i.uPixels.value=n.height/2*u.projectionMatrix.elements[5],s.unmirrored.visible=!1,s.solid.visible=v.mirrorWorld,i.uReflection.value=null,e.setRenderTarget(n),e.render(d,p),i.uReflection.value=n.texture,s.unmirrored.visible=s.solid.visible=!0,i.uMirror.value=0},O=performance.now(),Ut=0,ot=0,zt=0,ge=(ae)=>{let T=(ae-O)/1e3;O=ae;let y=Math.min(T,.05);Ut+=y,ot=Math.min(1,ot+y*.8);let F;if(h.active)if(F=h.update(Math.min(T,.25),v.scenery),F)f.set(F.eye.x,F.eye.y-_p,F.eye.z),Object.assign(w,{yaw:F.yaw,pitch:F.pitch}),u.fov=F.fov,u.updateProjectionMatrix();else J();else if($e)xt(y);else if(ee&&!Se)ie();else if(N)if(Se)Ee(y);else Pt(y);let te=N||Gr?0:1;u.position.set(f.x+Math.sin(Ut*.21)*.5*te,f.y+_p+(Gr||F?0:Math.sin(pe*3.8)*.028),f.z),u.rotation.set(w.pitch+Math.sin(Ut*.17)*.025*te,w.yaw+Math.sin(Ut*.13)*.07*te,0),u.updateMatrixWorld(),s.walkPeople(Ut,y),Xt(y),l.update(Ut,y,u.position,F&&h.course()),a.group.visible=!F,a.update(Ut,y,f,$e?[]:he.filter((le,q)=>!A.has(Wt[q].name)));let j=Ue(26,58,f.y)*Ue(-300,-440,f.z);i.uReveal.value=j,i.uFog.value=dt(.005714285714285714,.0019230769230769232,j);let se=m+11*j*Ue(ke.r+6,ke.r-2,Math.hypot(f.x-ke.x,f.z-ke.z));if(!F&&Math.abs(se-u.fov)>.01)u.fov+=(se-u.fov)*(1-Math.exp(-y*.7)),u.updateProjectionMatrix();if(i.uTime.value=Ut,i.uAurora.value=(.45+.55*Ue(-110,-230,f.z))*(1-.95*Ue(-415,-440,f.z)*(1-j))+.35*j,F)i.uAurora.value=dt(i.uAurora.value*.5,2.4,F.aurora);if(zt++%20===0)s.prune(u.position,F?.skyward?{...v,scenery:v.scenery*.5,reach:v.reach*.7}:v),c.blend(Ue(80,14,Math.hypot(f.x-ke.x,f.y-ke.y,f.z-ke.z)));if(r?.refresh(),!F?.skyward&&(f.z>-432||f.y>20))yn();i.uEye.value.copy(u.position),i.uPixels.value=g/2*u.projectionMatrix.elements[5],e.setRenderTarget(x.scene),e.render(d,u),x.render(Ut,ot*(F?.fade??1),u),b.tick(T)};e.compile(d,u),e.setAnimationLoop(ge),Object.assign(window,{dreamworld:()=>({fps:Math.round(b.fps),tier:b.tier,x:f.x,y:f.y,z:f.z,yaw:w.yaw,pitch:w.pitch,found:[...A],ending:h.active?h.time:null})}),va.addEventListener("webglcontextrestored",()=>location.reload());let pt=0,ze=(ae=2600)=>{document.body.classList.remove("quiet"),clearTimeout(pt),pt=window.setTimeout(()=>document.body.classList.add("quiet"),ae)};addEventListener("pointerdown",()=>{if(N)ze()}),yp.textContent="들어가기",tr.classList.add("ready"),tr.disabled=!1,tr.addEventListener("click",()=>{if(N=!0,document.body.classList.add("playing"),w.enabled=!0,c.start(),!er)w.lock();_a.classList.add("leaving"),_a.addEventListener("transitionend",(T)=>{if(T.target===_a&&T.propertyName==="opacity")_a.hidden=!0}),Sy.hidden=!1,ze(6e3),st(Wt.indexOf(R)),tr.blur();let ae=ya("ending");if(ae!==void 0)ie(Math.max(0,ae))}),document.addEventListener("pointerlockchange",()=>{if(h.active)w.unlock();if(document.body.classList.toggle("paused",N&&document.pointerLockElement===null),N)ze()});let We=(ae,T)=>{let y=_n(ae);y.addEventListener("click",()=>{let F=y.getAttribute("aria-pressed")!=="true";y.setAttribute("aria-pressed",String(F)),T(F),y.blur()})};We("#music",(ae)=>c.setMusic(ae)),We("#steps",(ae)=>c.setEffects(ae))}Ey().catch((e)=>{console.error(e),yp.textContent="이 브라우저에서는 3D 화면을 열 수 없어요",tr.classList.add("ready")});
