var eu="188";var tu=0,za=1,nu=2;var lr=1,iu=2,Is=3,Ls=0,pn=1,Rt=2,qi=0,cr=1,ka=2,Ha=3,Ga=4,wi=5;var Ns=100,su=101,ru=102,ou=103,au=104,lu=200,Nn=201,cu=202,hu=203,uu=204,du=205,fu=206,pu=207,mu=208,gu=209,xu=210,_u=211,vu=212,yu=213,Mu=214,Su=0,bu=1,Eu=2,Wa=3,wu=4,Tu=5,Au=6,Ru=7,Cu=0,Pu=1,Iu=2,Vn=0,Va=1,Xa=2,qa=3,Ya=4,Za=5,Ja=6,$a=7;var Yi=301,Ti=302,hr=303,ur=304,Ds=1e3,ho=1001,Lu=1002,_n=1003,uo=1004;var Ka=1005;var mn=1006,Nu=1007;var Ai=1008;var Dn=1009,Du=1010,Uu=1011,dr=1012,Qa=1013,Xn=1014,qn=1015,tn=1016,ja=1017,el=1018,Zi=1020,Fu=35902,Ou=35899,Bu=1021,zu=1022,ai=1023,Ji=1026,li=1027,ku=1028,tl=1029,$i=1030,nl=1031;var il=1033,fo=33776,po=33777,mo=33778,go=33779,sl=35840,rl=35841,ol=35842,al=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,xo=37490,fl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,vl=37813,yl=37814,Ml=37815,Sl=37816,bl=37817,El=37818,wl=37819,Tl=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Il=36283,Ll=36284,_o=36285,Nl=36286;var Dl=0,Hu=1,Ki="",Gu="srgb",Ul="srgb-linear",Fl="linear",xt="srgb";var Wu=512,Vu=513,Xu=514,Ol=515,qu=516,Yu=517,Bl=518,zl=519;var kl="300 es",Hl=2e3;function Qf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var jf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")jf.Float16Array=Float16Array;function ep(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ar(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Zu(){let e=ar("canvas");return e.style.display="block",e}var Sh={},Rs=null;function Gl(...e){let t="THREE."+e.shift();if(Rs)Rs("log",t,...e);else console.log(t,...e)}function Ju(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ke(...e){e=Ju(e);let t="THREE."+e.shift();if(Rs)Rs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function He(...e){e=Ju(e);let t="THREE."+e.shift();if(Rs)Rs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Wn(...e){let t=e.join(" ");if(t in Sh)return;Sh[t]=!0,ke(...e)}function $u(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Ku={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class ci{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bh=1234567,ir=Math.PI/180,Cs=180/Math.PI;function Us(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[e&255]+Qt[e>>8&255]+Qt[e>>16&255]+Qt[e>>24&255]+"-"+Qt[t&255]+Qt[t>>8&255]+"-"+Qt[t>>16&15|64]+Qt[t>>24&255]+"-"+Qt[n&63|128]+Qt[n>>8&255]+"-"+Qt[n>>16&255]+Qt[n>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function $e(e,t,n){return Math.max(t,Math.min(n,e))}function Wl(e,t){return(e%t+t)%t}function tp(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function np(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function sr(e,t,n){return(1-n)*e+n*t}function ip(e,t,n,i){return sr(e,t,1-Math.exp(-n*i))}function sp(e,t=1){return t-Math.abs(Wl(e,t*2)-t)}function rp(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function op(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function ap(e,t){return e+Math.floor(Math.random()*(t-e+1))}function lp(e,t){return e+Math.random()*(t-e)}function cp(e){return e*(.5-Math.random())}function hp(e){if(e!==void 0)bh=e;let t=bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function up(e){return e*ir}function dp(e){return e*Cs}function fp(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function pp(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function fr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function mp(e,t,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":e.set(a*h,l*u,l*d,a*c);break;case"YZY":e.set(l*d,a*h,l*u,a*c);break;case"ZXZ":e.set(l*u,l*d,a*h,a*c);break;case"XZX":e.set(a*h,l*x,l*f,a*c);break;case"YXY":e.set(l*f,a*h,l*x,a*c);break;case"ZYZ":e.set(l*x,l*f,a*h,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Vl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qu(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Vl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function ju(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Vl(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var vo={DEG2RAD:ir,RAD2DEG:Cs,generateUUID:Us,clamp:$e,euclideanModulo:Wl,mapLinear:tp,inverseLerp:np,lerp:sr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:op,randInt:ap,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:up,radToDeg:dp,isPowerOfTwo:fp,ceilPowerOfTwo:pp,floorPowerOfTwo:fr,setQuaternionFromProperEuler:mp,normalize:ju,denormalize:Qu};class Se{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class hi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],x=s[r+3];if(h!==x||a!==u||l!==d||c!==f){let _=a*u+l*d+c*f+h*x;if(_<0)u=-u,d=-d,f=-f,x=-x,_=-_;let m=1-o;if(_<.9995){let p=Math.acos(_),y=Math.sin(p);m=Math.sin(m*p)/y,o=Math.sin(o*p)/y,a=a*m+u*o,l=l*m+d*o,c=c*m+f*o,h=h*m+x*o}else{a=a*m+u*o,l=l*m+d*o,c=c*m+f*o,h=h*m+x*o;let p=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=p,l*=p,c*=p,h*=p}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return e[t]=o*f+c*h+a*d-l*u,e[t+1]=a*f+c*u+l*h-o*d,e[t+2]=l*f+c*d+o*u-a*h,e[t+3]=c*f-o*h-a*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),f=a(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"YXZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"ZXY":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"ZYX":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"YZX":this._x=u*c*h+l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h-u*d*f;break;case"XZY":this._x=u*c*h-l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h+u*d*f;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<1e-8)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,o=this.dot(e);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-t;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+i*t,this._z=this._z*a+s*t,this._w=this._w*a+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=e,l=2*(r*i-o*n),c=2*(o*t-s*i),h=2*(s*n-r*t);return this.x=t+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:o,z:a}=t;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var pa=new L,Eh=new hi;class Ve{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l)}set(e,t,n,i,s,r,o,a,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],f=n[8],x=i[0],_=i[3],m=i[6],p=i[1],y=i[4],v=i[7],E=i[2],T=i[5],S=i[8];return s[0]=r*x+o*p+a*E,s[3]=r*_+o*y+a*T,s[6]=r*m+o*v+a*S,s[1]=l*x+c*p+h*E,s[4]=l*_+c*y+h*T,s[7]=l*m+c*v+h*S,s[2]=u*x+d*p+f*E,s[5]=u*_+d*y+f*T,s[8]=u*m+d*v+f*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*r*c-t*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=c*r-o*l,u=o*a-c*s,d=l*s-r*a,f=t*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=h*x,e[1]=(i*l-c*n)*x,e[2]=(o*n-i*r)*x,e[3]=u*x,e[4]=(c*t-i*a)*x,e[5]=(i*s-o*t)*x,e[6]=d*x,e[7]=(n*a-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+e,-i*l,i*a,-i*(-l*r+a*o)+o+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ma.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ma.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ma.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var ma=new Ve,wh=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gp(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=As(s.r),s.g=As(s.g),s.b=As(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:wh,fromXYZ:Th,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:wh,fromXYZ:Th,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var nt=gp();function ri(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function As(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var fs;class Xl{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(fs===void 0)fs=ar("canvas");fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ri(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ri(t[n]/255)*255);else t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var xp=0;class pr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(ga(i[r].image));else s.push(ga(i[r]))}else s=ga(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function ga(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Xl.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return ke("Texture: Unable to serialize Texture."),{}}var _p=0,xa=new L;class en extends ci{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=en.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Us(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xa).x}get height(){return this.source.getSize(xa).y}get depth(){return this.source.getSize(xa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=300;en.DEFAULT_ANISOTROPY=1;class Mt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$e(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=.01,o=.1,a=e.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],f=a[9],x=a[2],_=a[6],m=a[10];if(Math.abs(c-u)<.01&&Math.abs(h-x)<.01&&Math.abs(f-_)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+x)<.1&&Math.abs(f+_)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(d+1)/2,E=(m+1)/2,T=(c+u)/4,S=(h+x)/4,g=(f+_)/4;if(y>v&&y>E)if(y<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(y),i=T/n,s=S/n;else if(v>E)if(v<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(v),n=T/i,s=g/i;else if(E<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(E),n=S/s,i=g/s;return this.set(n,i,s,t),this}let p=Math.sqrt((_-f)*(_-f)+(h-x)*(h-x)+(u-c)*(u-c));if(Math.abs(p)<.001)p=1;return this.x=(_-f)/p,this.y=(h-x)/p,this.z=(u-c)/p,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ql extends ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new en({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=e,a.height=t,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kt extends ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class yo extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yl extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ce{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,o,a,l,c,h,u,d,f,x,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,o,a,l,c,h,u,d,f,x,_)}set(e,t,n,i,s,r,o,a,l,c,h,u,d,f,x,_){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=a,m[2]=l,m[6]=c,m[10]=h,m[14]=u,m[3]=d,m[7]=f,m[11]=x,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ps.setFromMatrixColumn(e,0).length(),s=1/ps.setFromMatrixColumn(e,1).length(),r=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let u=r*c,d=r*h,f=o*c,x=o*h;t[0]=a*c,t[4]=-a*h,t[8]=l,t[1]=d+f*l,t[5]=u-x*l,t[9]=-o*a,t[2]=x-u*l,t[6]=f+d*l,t[10]=r*a}else if(e.order==="YXZ"){let u=a*c,d=a*h,f=l*c,x=l*h;t[0]=u+x*o,t[4]=f*o-d,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-o,t[2]=d*o-f,t[6]=x+u*o,t[10]=r*a}else if(e.order==="ZXY"){let u=a*c,d=a*h,f=l*c,x=l*h;t[0]=u-x*o,t[4]=-r*h,t[8]=f+d*o,t[1]=d+f*o,t[5]=r*c,t[9]=x-u*o,t[2]=-r*l,t[6]=o,t[10]=r*a}else if(e.order==="ZYX"){let u=r*c,d=r*h,f=o*c,x=o*h;t[0]=a*c,t[4]=f*l-d,t[8]=u*l+x,t[1]=a*h,t[5]=x*l+u,t[9]=d*l-f,t[2]=-l,t[6]=o*a,t[10]=r*a}else if(e.order==="YZX"){let u=r*a,d=r*l,f=o*a,x=o*l;t[0]=a*c,t[4]=x-u*h,t[8]=f*h+d,t[1]=h,t[5]=r*c,t[9]=-o*c,t[2]=-l*c,t[6]=d*h+f,t[10]=u-x*h}else if(e.order==="XZY"){let u=r*a,d=r*l,f=o*a,x=o*l;t[0]=a*c,t[4]=-h,t[8]=l*c,t[1]=u*h+x,t[5]=r*c,t[9]=d*h-f,t[2]=f*h-d,t[6]=o*c,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vp,e,yp)}lookAt(e,t,n){let i=this.elements;if(gn.subVectors(e,t),gn.lengthSq()===0)gn.z=1;if(gn.normalize(),yi.crossVectors(n,gn),yi.lengthSq()===0){if(Math.abs(n.z)===1)gn.x+=1e-4;else gn.z+=1e-4;gn.normalize(),yi.crossVectors(n,gn)}return yi.normalize(),Fr.crossVectors(gn,yi),i[0]=yi.x,i[4]=Fr.x,i[8]=gn.x,i[1]=yi.y,i[5]=Fr.y,i[9]=gn.y,i[2]=yi.z,i[6]=Fr.z,i[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],f=n[2],x=n[6],_=n[10],m=n[14],p=n[3],y=n[7],v=n[11],E=n[15],T=i[0],S=i[4],g=i[8],M=i[12],R=i[1],F=i[5],N=i[9],W=i[13],O=i[2],B=i[6],Z=i[10],Q=i[14],H=i[3],ne=i[7],z=i[11],Y=i[15];return s[0]=r*T+o*R+a*O+l*H,s[4]=r*S+o*F+a*B+l*ne,s[8]=r*g+o*N+a*Z+l*z,s[12]=r*M+o*W+a*Q+l*Y,s[1]=c*T+h*R+u*O+d*H,s[5]=c*S+h*F+u*B+d*ne,s[9]=c*g+h*N+u*Z+d*z,s[13]=c*M+h*W+u*Q+d*Y,s[2]=f*T+x*R+_*O+m*H,s[6]=f*S+x*F+_*B+m*ne,s[10]=f*g+x*N+_*Z+m*z,s[14]=f*M+x*W+_*Q+m*Y,s[3]=p*T+y*R+v*O+E*H,s[7]=p*S+y*F+v*B+E*ne,s[11]=p*g+y*N+v*Z+E*z,s[15]=p*M+y*W+v*Q+E*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],a=e[9],l=e[13],c=e[2],h=e[6],u=e[10],d=e[14],f=e[3],x=e[7],_=e[11],m=e[15],p=a*d-l*u,y=o*d-l*h,v=o*u-a*h,E=r*d-l*c,T=r*u-a*c,S=r*h-o*c;return t*(x*p-_*y+m*v)-n*(f*p-_*E+m*T)+i*(f*y-x*E+m*S)-s*(f*v-x*T+_*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],a=e[6],l=e[7],c=e[8],h=e[9],u=e[10],d=e[11],f=e[12],x=e[13],_=e[14],m=e[15],p=t*o-n*r,y=t*a-i*r,v=t*l-s*r,E=n*a-i*o,T=n*l-s*o,S=i*l-s*a,g=c*x-h*f,M=c*_-u*f,R=c*m-d*f,F=h*_-u*x,N=h*m-d*x,W=u*m-d*_,O=p*W-y*N+v*F+E*R-T*M+S*g;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/O;return e[0]=(o*W-a*N+l*F)*B,e[1]=(i*N-n*W-s*F)*B,e[2]=(x*S-_*T+m*E)*B,e[3]=(u*T-h*S-d*E)*B,e[4]=(a*R-r*W-l*M)*B,e[5]=(t*W-i*R+s*M)*B,e[6]=(_*v-f*S-m*y)*B,e[7]=(c*S-u*v+d*y)*B,e[8]=(r*N-o*R+l*g)*B,e[9]=(n*R-t*N-s*g)*B,e[10]=(f*T-x*v+m*p)*B,e[11]=(h*v-c*T-d*p)*B,e[12]=(o*M-r*F-a*g)*B,e[13]=(t*F-n*M+i*g)*B,e[14]=(x*y-f*E-_*p)*B,e[15]=(c*E-h*y+u*p)*B,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:o,z:a}=e,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=t,l=s+s,c=r+r,h=o+o,u=s*l,d=s*c,f=s*h,x=r*c,_=r*h,m=o*h,p=a*l,y=a*c,v=a*h,{x:E,y:T,z:S}=n;return i[0]=(1-(x+m))*E,i[1]=(d+v)*E,i[2]=(f-y)*E,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(u+m))*T,i[6]=(_+p)*T,i[7]=0,i[8]=(f+y)*S,i[9]=(_-p)*S,i[10]=(1-(u+x))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ps.set(i[0],i[1],i[2]).length(),o=ps.set(i[4],i[5],i[6]).length(),a=ps.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Cn.copy(this);let l=1/r,c=1/o,h=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=c,Cn.elements[5]*=c,Cn.elements[6]*=c,Cn.elements[8]*=h,Cn.elements[9]*=h,Cn.elements[10]*=h,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i),f,x;if(a)f=s/(r-s),x=r*s/(r-s);else if(o===2e3)f=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===2001)f=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),d=-(n+i)/(n-i),f,x;if(a)f=1/(r-s),x=r/(r-s);else if(o===2e3)f=-2/(r-s),x=-(r+s)/(r-s);else if(o===2001)f=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ps=new L,Cn=new Ce,vp=new L(0,0,0),yp=new L(1,1,1),yi=new L,Fr=new L,gn=new L,Ah=new Ce,Rh=new hi;class Ei{constructor(e=0,t=0,n=0,i=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(t){case"XYZ":if(this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin($e(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-$e(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rh.setFromEuler(this),this.setFromQuaternion(Rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class Mo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Mp=0,Ch=new L,ms=new hi,jn=new Ce,Or=new L,Ks=new L,Sp=new L,bp=new hi,Ph=new L(1,0,0),Ih=new L(0,1,0),Lh=new L(0,0,1),Nh={type:"added"},Ep={type:"removed"},gs={type:"childadded",child:null},_a={type:"childremoved",child:null},va=!0,ya=!0;class Un extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();let e=new L,t=new Ei,n=new hi,i=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new Ve}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=va,this.matrixWorldAutoUpdate=ya,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Ih,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Ch.copy(e).applyQuaternion(this.quaternion),this.position.add(Ch.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Ih,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Or.copy(e);else Or.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)jn.lookAt(Ks,Or,this.up);else jn.lookAt(Or,Ks,this.up);if(this.quaternion.setFromRotationMatrix(jn),i)jn.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(jn),this.quaternion.premultiply(ms.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return He("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nh),gs.child=e,this.dispatchEvent(gs),gs.child=null;else He("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ep),_a.child=e,this.dispatchEvent(_a),_a.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld);return e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nh),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,Sp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(e.shapes,h)}else s(e.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(e.materials,this.material[a]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(e.animations,a))}}if(t){let o=r(e.geometries),a=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),u=r(e.skeletons),d=r(e.animations),f=r(e.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),va}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),va=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ya}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ya=e}}Un.DEFAULT_UP=new L(0,1,0);class bn extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}}var wp={type:"move"};class mr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let _=t.getJointPose(x,n),m=this._getHandJoint(l,x);if(_!==null)m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius;m.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,f=.005;if(l.inputState.pinching&&u>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&u<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(wp)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Hi={h:0,s:0,l:0};function Ma(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return e+(t-e)*6*n;if(n<.5)return t;if(n<.6666666666666666)return e+(t-e)*6*(.6666666666666666-n);return e}class lt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=nt.workingColorSpace){if(e=Wl(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ma(r,s,e+.3333333333333333),this.g=Ma(r,s,e),this.b=Ma(r,s,e-.3333333333333333)}return nt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=ed[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else ke("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return nt.workingToColorSpace(jt.copy(this),e),Math.round($e(jt.r*255,0,255))*65536+Math.round($e(jt.g*255,0,255))*256+Math.round($e(jt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(jt.copy(this),t);let{r:n,g:i,b:s}=jt,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e="srgb"){nt.workingToColorSpace(jt.copy(this),e);let{r:t,g:n,b:i}=jt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Pn),this.setHSL(Pn.h+e,Pn.s+t,Pn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Pn),e.getHSL(Hi),Pn.s===0)Pn.h=Hi.h;if(Hi.s===0)Hi.h=Pn.h;let n=sr(Pn.h,Hi.h,t),i=sr(Pn.s,Hi.s,t),s=sr(Pn.l,Hi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var jt=new lt;lt.NAMES=ed;class Ri extends Un{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var In=new L,ei=new L,Sa=new L,ti=new L,xs=new L,_s=new L,Dh=new L,ba=new L,Ea=new L,wa=new L,Ta=new Mt,Aa=new Mt,Ra=new Mt;class si{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),In.subVectors(e,t),i.cross(In);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){In.subVectors(i,t),ei.subVectors(n,t),Sa.subVectors(e,t);let r=In.dot(In),o=In.dot(ei),a=In.dot(Sa),l=ei.dot(ei),c=ei.dot(Sa),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-o*c)*u,f=(r*c-o*a)*u;return s.set(1-d-f,f,d)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,ti)===null)return!1;return ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,i,s,r,o,a){if(this.getBarycoord(e,t,n,i,ti)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,ti.x),a.addScaledVector(r,ti.y),a.addScaledVector(o,ti.z),a}static getInterpolatedAttribute(e,t,n,i,s,r){return Ta.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ta.fromBufferAttribute(e,t),Aa.fromBufferAttribute(e,n),Ra.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Ta,s.x),r.addScaledVector(Aa,s.y),r.addScaledVector(Ra,s.z),r}static isFrontFacing(e,t,n,i){return In.subVectors(n,t),ei.subVectors(e,t),In.cross(ei).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),In.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return si.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,o;xs.subVectors(i,n),_s.subVectors(s,n),ba.subVectors(e,n);let a=xs.dot(ba),l=_s.dot(ba);if(a<=0&&l<=0)return t.copy(n);Ea.subVectors(e,i);let c=xs.dot(Ea),h=_s.dot(Ea);if(c>=0&&h<=c)return t.copy(i);let u=a*h-c*l;if(u<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),t.copy(n).addScaledVector(xs,r);wa.subVectors(e,s);let d=xs.dot(wa),f=_s.dot(wa);if(f>=0&&d<=f)return t.copy(s);let x=d*l-a*f;if(x<=0&&l>=0&&f<=0)return o=l/(l-f),t.copy(n).addScaledVector(_s,o);let _=c*f-d*h;if(_<=0&&h-c>=0&&d-f>=0)return Dh.subVectors(s,i),o=(h-c)/(h-c+(d-f)),t.copy(i).addScaledVector(Dh,o);let m=1/(_+x+u);return r=x*m,o=u*m,t.copy(n).addScaledVector(xs,r).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ui{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(e.isMesh===!0)e.getVertexPosition(r,Ln);else Ln.fromBufferAttribute(s,r);Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Br.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Br.copy(n.boundingBox)}Br.applyMatrix4(e.matrixWorld),this.union(Br)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Qs),zr.subVectors(this.max,Qs),vs.subVectors(e.a,Qs),ys.subVectors(e.b,Qs),Ms.subVectors(e.c,Qs),!Ca(Tp,vs,ys,Ms,zr))return!1;Mi.subVectors(ys,vs),Si.subVectors(Ms,ys),Gi.subVectors(vs,Ms);let t=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Gi.z,Gi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Gi.z,0,-Gi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Gi.y,Gi.x,0];if(!Ca(t,vs,ys,Ms,zr))return!1;return kr.crossVectors(Mi,Si),t=[kr.x,kr.y,kr.z],Ca(t,vs,ys,Ms,zr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ni=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,Br=new ui,vs=new L,ys=new L,Ms=new L,Mi=new L,Si=new L,Gi=new L,Qs=new L,zr=new L,kr=new L,Wi=new L,Tp=[1,0,0,0,1,0,0,0,1];function Ca(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){Wi.fromArray(e,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=n.dot(Wi),h=i.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Dt=new L,Hr=new Se,Ap=0;class Ut extends ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Vl(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ju(e,this.array)}}class So extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class bo extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class st extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}}var Rp=new ui,js=new L,Pa=new L;class Ci{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else Rp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(js,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Pa)),this.expandByPoint(js.copy(e.center).sub(Pa));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Cp=0,Sn=new Ce,Ia=new Un,Ss=new L,xn=new ui,er=new ui,kn=new L,Gr=new L,Wr=new L;class mt extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new(Qf(e)?bo:So)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Ia.lookAt(e),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ui;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(xn.setFromBufferAttribute(s),this.morphTargetsRelative)Gr.addVectors(this.boundingBox.min,xn.min),Wr.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Gr),this.boundingBox.expandByPoint(Wr);else this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ci;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let o=t[s];if(er.setFromBufferAttribute(o),this.morphTargetsRelative)Gr.addVectors(xn.min,er.min),Wr.addVectors(xn.max,er.max),xn.expandByPoint(Gr),xn.expandByPoint(Wr);else xn.expandByPoint(er.min),xn.expandByPoint(er.max)}xn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)kn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(kn));if(t)for(let s=0,r=t.length;s<r;s++){let o=t[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(kn.fromBufferAttribute(o,l),a)Ss.fromBufferAttribute(e,l),kn.add(Ss);i=Math.max(i,n.distanceToSquared(kn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ut(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)o[M]=new L,a[M]=new L;let c=new L,h=new L,u=new L,d=new Se,f=new Se,x=new Se,_=new L,m=new L;function p(M,R,F){l[M]=l[R]=l[F]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,F),d.fromBufferAttribute(s,M),f.fromBufferAttribute(s,R),x.fromBufferAttribute(s,F),h.sub(c),u.sub(c),f.sub(d),x.sub(d);let N=1/(f.x*x.y-x.x*f.y);if(!isFinite(N))return;_.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(N),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(N),o[M].add(_),o[R].add(_),o[F].add(_),a[M].add(m),a[R].add(m),a[F].add(m)}let y=this.groups;if(y.length===0)y=[{start:0,count:e.count}];for(let M=0,R=y.length;M<R;++M){let F=y[M],{start:N,count:W}=F;for(let O=N,B=Math.min(e.count,N+W);O<B;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new L,E=new L,T=new L,S=new L;function g(M){T.fromBufferAttribute(i,M),S.copy(T);let R=o[M];if(v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),v.lengthSq()===0){if(Math.abs(S.x)<.9)v.set(1,0,0);else v.set(0,1,0);v.crossVectors(S,v).normalize()}E.crossVectors(S,R);let N=E.dot(a[M])<0?-1:1;r.setXYZW(M,v.x,v.y,v.z,N)}for(let M=0,R=n.count;M<R;++M)if(l[M])g(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new L,s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L;if(e)for(let u=0,d=e.count;u<d;u+=3){let f=e.getX(u+0),x=e.getX(u+1),_=e.getX(u+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),o.add(c),a.add(c),l.add(c),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,d=t.count;u<d;u+=3)i.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kn.fromBufferAttribute(e,t),kn.normalize(),e.setXYZ(t,kn.x,kn.y,kn.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:h}=o,u=new l.constructor(a.length*c),d=0,f=0;for(let x=0,_=a.length;x<_;x++){if(o.isInterleavedBufferAttribute)d=a[x]*o.data.stride+o.offset;else d=a[x]*c;for(let m=0;m<c;m++)u[f++]=l[d++]}return new Ut(u,c,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new mt,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=e(a,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=e(u,n);a.push(d)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(e.data))}if(c.length>0)i[a]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var La=new L,Pp=new L,Ip=new Ve;class Gn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=La.subVectors(n,t).cross(Pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(La),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ip.getNormalMatrix(e),i=this.coplanarPoint(La).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var Lp=0;class Qi extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new lt().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Gn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Se().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var ii=new L,Na=new L,Vr=new L,Xr=new L;class Eo{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Na.copy(e).add(t).multiplyScalar(.5),Vr.copy(t).sub(e).normalize(),Xr.copy(this.origin).sub(Na);let s=e.distanceTo(t)*.5,r=-this.direction.dot(Vr),o=Xr.dot(this.direction),a=-Xr.dot(Vr),l=Xr.lengthSq(),c=Math.abs(1-r*r),h,u,d,f;if(c>0)if(h=r*a-o,u=r*o-a,f=s*c,h>=0)if(u>=-f)if(u<=f){let x=1/c;h*=x,u*=x,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else if(u<=-f)h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else if(u<=f)h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l;else h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Na).addScaledVector(Vr,u);return d}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),i=ii.dot(ii)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l;else n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l;if(c>=0)s=(e.min.y-u.y)*c,r=(e.max.y-u.y)*c;else s=(e.max.y-u.y)*c,r=(e.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(e.min.z-u.z)*h,a=(e.max.z-u.z)*h;else o=(e.max.z-u.z)*h,a=(e.min.z-u.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=e.x-r.x,u=e.y-r.y,d=e.z-r.z,f=t.x-r.x,x=t.y-r.y,_=t.z-r.z,m=n.x-r.x,p=n.y-r.y,y=n.z-r.z,v=Math.abs(a),E=Math.abs(l),T=Math.abs(c),S,g,M,R,F,N,W,O,B,Z,Q,H;if(v>=E&&v>=T)if(M=a,N=h,B=f,H=m,a>=0)S=l,g=c,R=u,F=d,W=x,O=_,Z=p,Q=y;else S=c,g=l,R=d,F=u,W=_,O=x,Z=y,Q=p;else if(E>=T)if(M=l,N=u,B=x,H=p,l>=0)S=c,g=a,R=d,F=h,W=_,O=f,Z=y,Q=m;else S=a,g=c,R=h,F=d,W=f,O=_,Z=m,Q=y;else if(M=c,N=d,B=_,H=y,c>=0)S=a,g=l,R=h,F=u,W=f,O=x,Z=m,Q=p;else S=l,g=a,R=u,F=h,W=x,O=f,Z=p,Q=m;if(M===0)return null;let ne=S/M,z=g/M,Y=1/M,Me=R-ne*N,be=F-z*N,ee=W-ne*B,re=O-z*B,ve=Z-ne*H,Ue=Q-z*H,Pe=ve*re-Ue*ee,Ee=Me*Ue-be*ve,rt=ee*be-re*Me;if(i){if(Pe<0||Ee<0||rt<0)return null}else if((Pe<0||Ee<0||rt<0)&&(Pe>0||Ee>0||rt>0))return null;let Ze=Pe+Ee+rt;if(Ze===0)return null;let We=Y*(Pe*N+Ee*B+rt*H);if(Ze>0?We<0:We>0)return null;return this.at(We/Ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zl extends Qi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Uh=new Ce,Vi=new Eo,qr=new Ci,Fh=new L,Yr=new L,Zr=new L,Jr=new L,Oh=new L,Bh=new L,zh=new L,$r=new Se,Kr=new Se,Qr=new Se,Da=new Mt,jr=new Mt,kh=new L,eo=new L;class ut extends Un{constructor(e=new mt,t=new Zl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){jr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Da.fromBufferAttribute(r[l],t),o)jr.addScaledVector(Da,h);else jr.addScaledVector(Da.sub(n),h)}n.add(jr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(qr.copy(n.boundingSphere),qr.applyMatrix4(s),Vi.copy(e.ray).recast(e.near),qr.containsPoint(Vi.origin)===!1){if(Vi.intersectSphere(qr,Fh)===null)return;if(Vi.origin.distanceToSquared(Fh)>(e.far-e.near)**2)return}if(Uh.copy(s).invert(),Vi.copy(e.ray).applyMatrix4(Uh),n.boundingBox!==null){if(Vi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Vi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let f=0,x=u.length;f<x;f++){let _=u[f],m=r[_.materialIndex],p=Math.max(_.start,d.start),y=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let v=p,E=y;v<E;v+=3){let T=o.getX(v),S=o.getX(v+1),g=o.getX(v+2);if(i=to(this,m,e,n,l,c,h,T,S,g),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let _=f,m=x;_<m;_+=3){let p=o.getX(_),y=o.getX(_+1),v=o.getX(_+2);if(i=to(this,r,e,n,l,c,h,p,y,v),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let f=0,x=u.length;f<x;f++){let _=u[f],m=r[_.materialIndex],p=Math.max(_.start,d.start),y=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let v=p,E=y;v<E;v+=3){let T=v,S=v+1,g=v+2;if(i=to(this,m,e,n,l,c,h,T,S,g),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let f=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let _=f,m=x;_<m;_+=3){let p=_,y=_+1,v=_+2;if(i=to(this,r,e,n,l,c,h,p,y,v),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function Np(e,t,n,i,s,r,o,a){let l;if(t.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,t.side===0,a);if(l===null)return null;eo.copy(a),eo.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(eo);if(c<n.near||c>n.far)return null;return{distance:c,point:eo.clone(),object:e}}function to(e,t,n,i,s,r,o,a,l,c){e.getVertexAttribute("position",a,Yr),e.getVertexAttribute("position",l,Zr),e.getVertexAttribute("position",c,Jr);let h=Np(e,t,n,i,Yr,Zr,Jr,kh);if(h){let u=new L;if(si.getBarycoord(kh,Yr,Zr,Jr,u),s)e.getVertexAttribute("uv",a,$r),e.getVertexAttribute("uv",l,Kr),e.getVertexAttribute("uv",c,Qr),h.uv=new Se().addScaledVector($r,u.x).addScaledVector(Kr,u.y).addScaledVector(Qr,u.z);if(r)e.getVertexAttribute("uv1",a,$r),e.getVertexAttribute("uv1",l,Kr),e.getVertexAttribute("uv1",c,Qr),h.uv1=new Se().addScaledVector($r,u.x).addScaledVector(Kr,u.y).addScaledVector(Qr,u.z);if(o){if(e.getVertexAttribute("normal",a,Oh),e.getVertexAttribute("normal",l,Bh),e.getVertexAttribute("normal",c,zh),h.normal=new L().addScaledVector(Oh,u.x).addScaledVector(Bh,u.y).addScaledVector(zh,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new L,materialIndex:0};si.getNormal(Yr,Zr,Jr,d.normal),h.face=d,h.barycoord=u}return h}class Fs extends en{constructor(e=null,t=1,n=1,i,s,r,o,a,l=1003,c=1003,h,u){super(null,r,o,a,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi extends Ut{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var bs=new Ce,Hh=new Ce,no=[],Gh=new ui,Dp=new Ce,tr=new ut,nr=new Ci;class Os extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Dp)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new ui;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Gh.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Gh)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ci;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),nr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(nr.copy(this.boundingSphere),nr.applyMatrix4(n),e.ray.intersectsSphere(nr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,bs),Hh.multiplyMatrices(n,bs),tr.matrixWorld=Hh,tr.raycast(e,no);for(let r=0,o=no.length;r<o;r++){let a=no[r];a.instanceId=s,a.object=this,t.push(a)}no.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Fs(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*e;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Xi=new Ci,Up=new Se(.5,.5),io=new L;class Ps{constructor(e=new Gn,t=new Gn,n=new Gn,i=new Gn,s=new Gn,r=new Gn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],_=s[10],m=s[11],p=s[12],y=s[13],v=s[14],E=s[15];if(i[0].setComponents(l-r,d-c,m-f,E-p).normalize(),i[1].setComponents(l+r,d+c,m+f,E+p).normalize(),i[2].setComponents(l+o,d+h,m+x,E+y).normalize(),i[3].setComponents(l-o,d-h,m-x,E-y).normalize(),n)i[4].setComponents(a,u,_,v).normalize(),i[5].setComponents(l-a,d-u,m-_,E-v).normalize();else if(i[4].setComponents(l-a,d-u,m-_,E-v).normalize(),t===2e3)i[5].setComponents(l+a,d+u,m+_,E+v).normalize();else if(t===2001)i[5].setComponents(a,u,_,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){Xi.center.set(0,0,0);let t=Up.distanceTo(e.center);return Xi.radius=.7071067811865476+t,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(io.x=i.normal.x>0?e.max.x:e.min.x,io.y=i.normal.y>0?e.max.y:e.min.y,io.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Wh=new Ce;class wo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Wh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ps;n[i].setFromProjectionMatrix(Wh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ps;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new wo().copy(this)}}class Jl extends Qi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Vh=new Ce,Ba=new Eo,so=new Ci,ro=new L;class Fn extends Un{constructor(e=new mt,t=new Jl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=s,e.ray.intersectsSphere(so)===!1)return;Vh.copy(i).invert(),Ba.copy(e.ray).applyMatrix4(Vh);let o=s/i.getMaxScaleOnAxis(),a=o*o,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let f=u,x=d;f<x;f++){let _=l.getX(f);ro.fromBufferAttribute(h,_),Xh(ro,_,a,i,e,t,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let f=u,x=d;f<x;f++)ro.fromBufferAttribute(h,f),Xh(ro,f,a,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Xh(e,t,n,i,s,r,o){let a=Ba.distanceSqToPoint(e);if(a<n){let l=new L;Ba.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class To extends en{constructor(e=[],t=301,n,i,s,r,o,a,l,c){super(e,t,n,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Yn extends en{constructor(e,t,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,i,s,r,o,a,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Ao extends Yn{constructor(e,t=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,o,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ro extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Zn extends mt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2));function f(x,_,m,p,y,v,E,T,S,g,M){let R=v/S,F=E/g,N=v/2,W=E/2,O=T/2,B=S+1,Z=g+1,Q=0,H=0,ne=new L;for(let z=0;z<Z;z++){let Y=z*F-W;for(let Me=0;Me<B;Me++){let be=Me*R-N;ne[x]=be*p,ne[_]=Y*y,ne[m]=O,l.push(ne.x,ne.y,ne.z),ne[x]=0,ne[_]=0,ne[m]=T>0?1:-1,c.push(ne.x,ne.y,ne.z),h.push(Me/S),h.push(1-z/g),Q+=1}}for(let z=0;z<g;z++)for(let Y=0;Y<S;Y++){let Me=u+Y+B*z,be=u+Y+B*(z+1),ee=u+(Y+1)+B*(z+1),re=u+(Y+1)+B*z;a.push(Me,be,re),a.push(be,ee,re),H+=6}o.addGroup(d,H,M),d+=H,u+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class gr extends mt{constructor(e=1,t=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=t/2,h=Math.PI/2*e,u=t,d=2*h+u,f=n*2+s,x=i+1,_=new L,m=new L;for(let p=0;p<=f;p++){let y=0,v=0,E=0,T=0;if(p<=n){let M=p/n,R=M*Math.PI/2;v=-c-e*Math.cos(R),E=e*Math.sin(R),T=-e*Math.cos(R),y=M*h}else if(p<=n+s){let M=(p-n)/s;v=-c+M*t,E=e,T=0,y=h+M*u}else{let M=(p-n-s)/n,R=M*Math.PI/2;v=c+e*Math.sin(R),E=e*Math.cos(R),T=e*Math.sin(R),y=h+u+M*h}let S=Math.max(0,Math.min(1,y/d)),g=0;if(p===0)g=-.5/i;else if(p===f)g=.5/i;for(let M=0;M<=i;M++){let R=M/i,F=R*Math.PI*2,N=Math.sin(F),W=Math.cos(F);m.x=-E*W,m.y=v,m.z=E*N,o.push(m.x,m.y,m.z),_.set(-E*W,T,E*N),_.normalize(),a.push(_.x,_.y,_.z),l.push(R+g,S)}if(p>0){let M=(p-1)*x;for(let R=0;R<i;R++){let F=M+R,N=M+R+1,W=p*x+R,O=p*x+R+1;r.push(F,N,W),r.push(N,O,W)}}}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ft extends mt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],f=0,x=[],_=n/2,m=0;if(p(),r===!1){if(e>0)y(!0);if(t>0)y(!1)}this.setIndex(c),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function p(){let v=new L,E=new L,T=0,S=(t-e)/n;for(let g=0;g<=s;g++){let M=[],R=g/s,F=R*(t-e)+e;for(let N=0;N<=i;N++){let W=N/i,O=W*a+o,B=Math.sin(O),Z=Math.cos(O);E.x=F*B,E.y=-R*n+_,E.z=F*Z,h.push(E.x,E.y,E.z),v.set(B,S,Z).normalize(),u.push(v.x,v.y,v.z),d.push(W,1-R),M.push(f++)}x.push(M)}for(let g=0;g<i;g++)for(let M=0;M<s;M++){let R=x[M][g],F=x[M+1][g],N=x[M+1][g+1],W=x[M][g+1];if(e>0||M!==0)c.push(R,F,W),T+=3;if(t>0||M!==s-1)c.push(F,N,W),T+=3}l.addGroup(m,T,0),m+=T}function y(v){let E=f,T=new Se,S=new L,g=0,M=v===!0?e:t,R=v===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,_*R,0),u.push(0,R,0),d.push(.5,.5),f++;let F=f;for(let N=0;N<=i;N++){let O=N/i*a+o,B=Math.cos(O),Z=Math.sin(O);S.x=M*Z,S.y=_*R,S.z=M*B,h.push(S.x,S.y,S.z),u.push(0,R,0),T.x=B*.5+.5,T.y=Z*.5*R+.5,d.push(T.x,T.y),f++}for(let N=0;N<i;N++){let W=E+N,O=F+N;if(v===!0)c.push(O,O+1,W);else c.push(O+1,O,W);g+=3}l.addGroup(m,g,v===!0?1:2),m+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ht extends Ft{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,e,t,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(e){return new Ht(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Co extends mt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(o(i),l(n),c(),this.setAttribute("position",new st(s,3)),this.setAttribute("normal",new st(s.slice(),3)),this.setAttribute("uv",new st(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(p){let y=new L,v=new L,E=new L;for(let T=0;T<t.length;T+=3)d(t[T+0],y),d(t[T+1],v),d(t[T+2],E),a(y,v,E,p)}function a(p,y,v,E){let T=E+1,S=[];for(let g=0;g<=T;g++){S[g]=[];let M=p.clone().lerp(v,g/T),R=y.clone().lerp(v,g/T),F=T-g;for(let N=0;N<=F;N++)if(N===0&&g===T)S[g][N]=M;else S[g][N]=M.clone().lerp(R,N/F)}for(let g=0;g<T;g++)for(let M=0;M<2*(T-g)-1;M++){let R=Math.floor(M/2);if(M%2===0)u(S[g][R+1]),u(S[g+1][R]),u(S[g][R]);else u(S[g][R+1]),u(S[g+1][R+1]),u(S[g+1][R])}}function l(p){let y=new L;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(p),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function c(){let p=new L;for(let y=0;y<s.length;y+=3){p.x=s[y+0],p.y=s[y+1],p.z=s[y+2];let v=_(p)/2/Math.PI+.5,E=m(p)/Math.PI+.5;r.push(v,1-E)}f(),h()}function h(){for(let p=0;p<r.length;p+=6){let y=r[p+0],v=r[p+2],E=r[p+4],T=Math.max(y,v,E),S=Math.min(y,v,E);if(T>.9&&S<.1){if(y<.2)r[p+0]+=1;if(v<.2)r[p+2]+=1;if(E<.2)r[p+4]+=1}}}function u(p){s.push(p.x,p.y,p.z)}function d(p,y){let v=p*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function f(){let p=new L,y=new L,v=new L,E=new L,T=new Se,S=new Se,g=new Se;for(let M=0,R=0;M<s.length;M+=9,R+=6){p.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),T.set(r[R+0],r[R+1]),S.set(r[R+2],r[R+3]),g.set(r[R+4],r[R+5]),E.copy(p).add(y).add(v).divideScalar(3);let F=_(E);x(T,R+0,p,F),x(S,R+2,y,F),x(g,R+4,v,F)}}function x(p,y,v,E){if(E<0&&p.x===1)r[y]=p.x-1;if(v.x===0&&v.z===0)r[y]=E/2/Math.PI+.5}function _(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.vertices,e.indices,e.radius,e.detail)}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(e,t){let i=e-1e-4,s=e+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=t||(r.isVector2?new Se:new L);return a.copy(o).sub(r).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],s=[],r=[],o=new L,a=new Ce;for(let d=0;d<=e;d++){let f=d/e;i[d]=this.getTangentAt(f,new L)}s[0]=new L,r[0]=new L;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos($e(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,f))}r[d].crossVectors(i[d],s[d])}if(t===!0){let d=Math.acos($e(s[0].dot(s[e]),-1,1));if(d/=e,i[0].dot(o.crossVectors(s[0],s[e]))>0)d=-d;for(let f=1;f<=e;f++)s[f].applyMatrix4(a.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Po extends On{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(e,t=new Se){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $l extends Po{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Kl(){let e=0,t=0,n=0,i=0;function s(r,o,a,l){e=r,t=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var qh=new L,Yh=new L,Ua=new Kl,Fa=new Kl,Oa=new Kl;class di extends On{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Yh.subVectors(i[0],i[1]).add(i[0]),l=Yh;let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else qh.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=qh;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(c),d);if(x<1e-4)x=1;if(f<1e-4)f=x;if(_<1e-4)_=x;Ua.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,f,x,_),Fa.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,f,x,_),Oa.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,f,x,_)}else if(this.curveType==="catmullrom")Ua.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),Fa.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Oa.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(Ua.calc(a),Fa.calc(a),Oa.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Zh(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,a=e*e,l=e*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*e+n}function Fp(e,t){let n=1-e;return n*n*t}function Op(e,t){return 2*(1-e)*e*t}function Bp(e,t){return e*e*t}function rr(e,t,n,i){return Fp(e,t)+Op(e,n)+Bp(e,i)}function zp(e,t){let n=1-e;return n*n*n*t}function kp(e,t){let n=1-e;return 3*n*n*e*t}function Hp(e,t){return 3*(1-e)*e*e*t}function Gp(e,t){return e*e*e*t}function or(e,t,n,i,s){return zp(e,t)+kp(e,n)+Hp(e,i)+Gp(e,s)}class Ql extends On{constructor(e=new Se,t=new Se,n=new Se,i=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Se){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(or(e,i.x,s.x,r.x,o.x),or(e,i.y,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jl extends On{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(or(e,i.x,s.x,r.x,o.x),or(e,i.y,s.y,r.y,o.y),or(e,i.z,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ec extends On{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xr extends On{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tc extends On{constructor(e=new Se,t=new Se,n=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Se){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(rr(e,i.x,s.x,r.x),rr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Io extends On{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(rr(e,i.x,s.x,r.x),rr(e,i.y,s.y,r.y),rr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nc extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Zh(o,a.x,l.x,c.x,h.x),Zh(o,a.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Se().fromArray(i))}return this}}var Wp=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:di,CubicBezierCurve:Ql,CubicBezierCurve3:jl,EllipseCurve:Po,LineCurve:ec,LineCurve3:xr,QuadraticBezierCurve:tc,QuadraticBezierCurve3:Io,SplineCurve:nc});class _r extends Co{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new _r(e.radius,e.detail)}}class ji extends mt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=$e(i,0,Math.PI*2);let s=[],r=[],o=[],a=[],l=[],c=1/t,h=new L,u=new Se,d=new L,f=new L,x=new L,_=0,m=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:_=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,d.x=m*1,d.y=-_,d.z=m*0,x.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),a.push(x.x,x.y,x.z);break;default:_=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,d.x=m*1,d.y=-_,d.z=m*0,f.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),a.push(d.x,d.y,d.z),x.copy(f)}for(let p=0;p<=t;p++){let y=n+p*c*i,v=Math.sin(y),E=Math.cos(y);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*v,h.y=e[T].y,h.z=e[T].x*E,r.push(h.x,h.y,h.z),u.x=p/t,u.y=T/(e.length-1),o.push(u.x,u.y);let S=a[3*T+0]*v,g=a[3*T+1],M=a[3*T+0]*E;l.push(S,g,M)}}for(let p=0;p<t;p++)for(let y=0;y<e.length-1;y++){let v=y+p*e.length,E=v,T=v+e.length,S=v+e.length+1,g=v+1;s.push(E,T,g),s.push(S,g,T)}this.setIndex(s),this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.points,e.segments,e.phiStart,e.phiLength)}}class Bn extends mt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=e/o,u=t/a,d=[],f=[],x=[],_=[];for(let m=0;m<c;m++){let p=m*u-r;for(let y=0;y<l;y++){let v=y*h-s;f.push(v,-p,0),x.push(0,0,1),_.push(y/o),_.push(1-m/a)}}for(let m=0;m<a;m++)for(let p=0;p<o;p++){let y=p+l*m,v=p+l*(m+1),E=p+1+l*(m+1),T=p+1+l*m;d.push(y,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.width,e.height,e.widthSegments,e.heightSegments)}}class nn extends mt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new L,u=new L,d=[],f=[],x=[],_=[];for(let m=0;m<=n;m++){let p=[],y=m/n,v=r+y*o,E=e*Math.cos(v),T=Math.sqrt(e*e-E*E),S=0;if(m===0&&r===0)S=.5/t;else if(m===n&&a===Math.PI)S=-.5/t;for(let g=0;g<=t;g++){let M=g/t,R=i+M*s;h.x=-T*Math.cos(R),h.y=E,h.z=T*Math.sin(R),f.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),_.push(M+S,1-y),p.push(l++)}c.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let y=c[m][p+1],v=c[m][p],E=c[m+1][p],T=c[m+1][p+1];if(m!==0||r>0)d.push(y,v,T);if(m!==n-1||a<Math.PI)d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xt extends mt{constructor(e=1,t=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new L,d=new L,f=new L;for(let x=0;x<=n;x++){let _=r+x/n*o;for(let m=0;m<=i;m++){let p=m/i*s;d.x=(e+t*Math.cos(_))*Math.cos(p),d.y=(e+t*Math.cos(_))*Math.sin(p),d.z=t*Math.sin(_),l.push(d.x,d.y,d.z),u.x=e*Math.cos(p),u.y=e*Math.sin(p),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),h.push(m/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let _=1;_<=i;_++){let m=(i+1)*x+_-1,p=(i+1)*(x-1)+_-1,y=(i+1)*(x-1)+_,v=(i+1)*x+_;a.push(m,p,v),a.push(p,y,v)}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Jn extends mt{constructor(e=new Io(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new L,a=new L,l=new Se,c=new L,h=[],u=[],d=[],f=[];x(),this.setIndex(f),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function x(){for(let y=0;y<t;y++)_(y);_(s===!1?t:0),p(),m()}function _(y){c=e.getPointAt(y/t,c);let v=r.normals[y],E=r.binormals[y];for(let T=0;T<=i;T++){let S=T/i*Math.PI*2,g=Math.sin(S),M=-Math.cos(S);a.x=M*v.x+g*E.x,a.y=M*v.y+g*E.y,a.z=M*v.z+g*E.z,a.normalize(),u.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){let E=(i+1)*(y-1)+(v-1),T=(i+1)*y+(v-1),S=(i+1)*y+v,g=(i+1)*(y-1)+v;f.push(E,T,g),f.push(T,S,g)}}function p(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)l.x=y/t,l.y=v/i,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Jn(new Wp[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function es(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Jh(s))if(s.isRenderTargetTexture)ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Jh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function sn(e){let t={};for(let n=0;n<e.length;n++){let i=es(e[n]);for(let s in i)t[s]=i[s]}return t}function Jh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Vp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ic(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return nt.workingColorSpace}var td={clone:es,merge:sn},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wt extends Qi{constructor(e){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=Vp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Mt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ce().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class sc extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class rc extends Qi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class oc extends Qi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Es(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function oo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class ts{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let o=t[1];if(e<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let o=n+r>>>1;if(e<t[o])r=o;else n=o+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ac extends ts{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,o=2*t-n;break;case 2402:s=i.length-2,o=t+i[s]-i[s+1];break;default:s=e,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,a=2*n-t;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=e-1,a=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-t)/(i-t),x=f*f,_=x*f,m=-u*_+2*u*x-u*f,p=(1+u)*_+(-1.5-2*u)*x+(-.5+u)*f+1,y=(-1-d)*_+(1.5+d)*x+.5*f,v=d*_-d*x;for(let E=0;E!==o;++E)s[E]=m*r[c+E]+p*r[l+E]+y*r[a+E]+v*r[h+E];return s}}class lc extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(n-t)/(i-t),h=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*c;return s}}class cc extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class hc extends ts{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),x=1-f;for(let _=0;_!==o;++_)s[_]=r[l+_]*x+r[a+_]*f;return s}let u=o*2,d=e-1;for(let f=0;f!==o;++f){let x=r[l+f],_=r[a+f],m=d*u+f*2,p=h[m],y=h[m+1],v=e*u+f*2,E=c[v],T=c[v+1],S=Zp(n,t,p,E,i);s[f]=nd(S,x,y,T,_)}return s}}function nd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Yp(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Zp(e,t,n,i,s){let r=(e-t)/(s-t);for(let o=0;o<8;o++){let a=nd(r,t,n,i,s)-e;if(Math.abs(a)<1e-10)break;let l=Yp(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class En{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(oo(e.settings))n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(oo(this.settings))$h(this.settings.inTangents,e),$h(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(oo(this.settings))Kh(this.settings.inTangents,e),Kh(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)He("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)He("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){He("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(r!==null&&r>a){He("KeyframeTrack: Out of order keys.",this,o,a,r),e=!1;break}r=a}if(i!==void 0){if(ep(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){He("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!i){let h=o*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let x=t[h+f];if(x!==t[u+f]||x!==t[d+f]){a=!0;break}}}else a=!0;if(a){if(o!==r){e[r]=e[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)t[a+l]=t[o+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,oo(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function $h(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Kh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=2301;class ns extends En{constructor(e,t,n){super(e,t,n)}}ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=2300;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;class uc extends En{constructor(e,t,n,i){super(e,t,n,i)}}uc.prototype.ValueTypeName="color";class dc extends En{constructor(e,t,n,i){super(e,t,n,i)}}dc.prototype.ValueTypeName="number";class fc extends ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)hi.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Lo extends En{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}}Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;class is extends En{constructor(e,t,n){super(e,t,n)}}is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=2300;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;class pc extends En{constructor(e,t,n,i){super(e,t,n,i)}}pc.prototype.ValueTypeName="vector";class mc{constructor(e,t,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],f=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var id=new mc;class gc{constructor(e){if(this.manager=e!==void 0?e:id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=new L,lo=new hi,Hn=new L;class No extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ao,lo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ao,lo,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(ao,lo,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ao,lo,Hn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var bi=new L,Qh=new Se,jh=new Se;class an extends No{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,jh),t.subVectors(jh,Qh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ir*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,t-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ss extends No{constructor(e=-1,t=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}var ws=-90,Ts=1;class vr extends Un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(ws,Ts,e,t);i.layers=this.layers,this.add(i);let s=new an(ws,Ts,e,t);s.layers=this.layers,this.add(s);let r=new an(ws,Ts,e,t);r.layers=this.layers,this.add(r);let o=new an(ws,Ts,e,t);o.layers=this.layers,this.add(o);let a=new an(ws,Ts,e,t);a.layers=this.layers,this.add(a);let l=new an(ws,Ts,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,o,a]=t;for(let l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,u,d),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class xc extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var _c="\\[\\]\\.:\\/",Jp=new RegExp("["+_c+"]","g"),vc="[^"+_c+"]",$p="[^"+_c.replace("\\.","")+"]",Kp=/((?:WC+[\/:])*)/.source.replace("WC",vc),Qp=/(WCOD+)?/.source.replace("WCOD",$p),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vc),e0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vc),t0=new RegExp("^"+Kp+Qp+jp+e0+"$"),n0=["material","materials","bones","map"],co=["__proto__","constructor","prototype"];class sd{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new pt(e,t,n);else return new pt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jp,"")}static parseTrackName(e){let t=t0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(n0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===t||o.uuid===t)return o;let a=n(o.children);if(a)return a}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=pt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(co.includes(n)||co.includes(t.objectIndex)||co.includes(i)||co.includes(s)){He("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;He("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){He("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=sd;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);class rd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function yc(e,t,n,i){let s=i0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function i0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)ke("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Ad(){let e=null,t=!1,n=null,i=null;function s(r,o){i=e.requestAnimationFrame(s),n(r,o)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function s0(e){let t=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=e.HALF_FLOAT;else if(h instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=e.SHORT;else if(h instanceof Uint32Array)x=e.UNSIGNED_INT;else if(h instanceof Int32Array)x=e.INT;else if(h instanceof Int8Array)x=e.BYTE;else if(h instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(e.bindBuffer(h,l),d.length===0)e.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let x=1;x<d.length;x++){let _=d[f],m=d[x];if(m.start<=_.start+_.count+1)_.count=Math.max(_.count,m.start+m.count-_.start);else++f,d[f]=m}d.length=f+1;for(let x=0,_=d.length;x<_;x++){let m=d[x];e.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=t.get(l);if(!u||u.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,x0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,v0=`#ifdef USE_BUMPMAP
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$0=`#ifdef USE_ANISOTROPY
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,nm=`uniform sampler2D dfgLUT;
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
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
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform float backgroundBlurriness;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define MATCAP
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
}`,bg=`#define MATCAP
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
}`,Eg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Pg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:r0,alphahash_pars_fragment:o0,alphamap_fragment:a0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:d0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:x0,iridescence_fragment:_0,bumpmap_pars_fragment:v0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:M0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:b0,color_fragment:E0,color_pars_fragment:w0,color_pars_vertex:T0,color_vertex:A0,common:R0,defaultnormal_vertex:C0,displacementmap_pars_vertex:P0,displacementmap_vertex:I0,emissivemap_fragment:L0,emissivemap_pars_fragment:N0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:F0,envmap_common_pars_fragment:O0,envmap_pars_fragment:B0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:$0,envmap_vertex:k0,fog_vertex:H0,fog_pars_vertex:G0,fog_fragment:W0,fog_pars_fragment:V0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:q0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:Z0,lights_pars_begin:J0,lights_toon_fragment:K0,lights_toon_pars_fragment:Q0,lights_phong_fragment:j0,lights_phong_pars_fragment:em,lights_physical_fragment:tm,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,lightprobes_pars_fragment:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:Mm,normal_fragment_begin:Sm,normal_fragment_maps:bm,normal_pars_fragment:Em,normal_pars_vertex:wm,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Pm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Nm,premultiplied_alpha_fragment:Dm,project_vertex:Um,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Hm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Wm,skinbase_vertex:Vm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:Jm,tonemapping_fragment:$m,tonemapping_pars_fragment:Km,transmission_fragment:Qm,transmission_pars_fragment:jm,uv_pars_fragment:eg,uv_pars_vertex:tg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:og,backgroundCube_frag:ag,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distance_vert:dg,distance_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:xg,meshbasic_vert:_g,meshbasic_frag:vg,meshlambert_vert:yg,meshlambert_frag:Mg,meshmatcap_vert:Sg,meshmatcap_frag:bg,meshnormal_vert:Eg,meshnormal_frag:wg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Pg,meshtoon_frag:Ig,points_vert:Lg,points_frag:Ng,shadow_vert:Dg,shadow_frag:Ug,sprite_vert:Fg,sprite_frag:Og};class Bo extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new To(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Zn(5,5,5),s=new wt({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:qi});s.uniforms.tEquirect.value=t;let r=new ut(i,s),o=t.minFilter;if(t.minFilter===Ai)t.minFilter=mn;return new vr(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Ec{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vr(1,10,null),this._boxMesh=new ut(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Yi||e.mapping===Ti){if(this._cubemapMaterial===null)this._cubemapMaterial=ad(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=od(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=ad(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=od(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Fo(e,t,n){return new Bo(e,{minFilter:Ai,generateMipmaps:t,type:tn,colorSpace:Ul,depthBuffer:n})}function Bs(e,t,n){return new wt({name:e,uniforms:t,vertexShader:Ke.cube_vert,fragmentShader:n,side:pn,blending:qi,depthTest:!1,depthWrite:!1})}function od(e){return Bs(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ad(e){return Bs(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Bg=256,ld=256,zg=512;class Rd{constructor(e){this._cubeMapGenerator=new Ec(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(fr(6/s),16),Bg),o=Math.min(2*r,ld),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Fo(r,!1,!1),n.texture.minFilter=mn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=kg();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Yi||e.mapping===Ti?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(fr(i),ld),zg);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Fo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function kg(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Kn={basic:{uniforms:sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:sn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:sn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:sn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new lt(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:sn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:sn([xe.points,xe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:sn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:sn([xe.common,xe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:sn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:sn([xe.sprite,xe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:sn([xe.common,xe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:sn([xe.lights,xe.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Kn.physical={uniforms:sn([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Do={r:0,b:0,g:0},Hg=new Ce,Cd=new Ve;Cd.set(-1,0,0,0,1,0,0,0,1);function Gg(e,t,n,i,s,r){let o=new lt(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,x=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let g=S.mapping;if((g===Yi||g===Ti||g===hr||g===ur)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1)S=m(T);else S=t.get(S)}return S}function m(T){let S=T.background,g=f.get(T);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(T,g);let M=T.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==M){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(x===null)x=new Rd(e);if(g.renderTarget=x.fromTexture(S,M,g.renderTarget),g.texture!==S){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);S.addEventListener("dispose",g.onTextureDispose),g.texture=S}g.version=S.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function p(T){let S=!1,g=_(T);if(g===null)v(o,a);else if(g&&g.isColor)v(g,1),S=!0;let M=e.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||S)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function y(T,S){let g=_(S);if(g&&g.isCubeTexture){if(c===void 0)c=new ut(new Zn(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:es(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Cd);if(c.material.toneMapped=nt.getTransfer(g.colorSpace)!==xt,h!==g||u!==g.version||d!==e.toneMapping)c.material.needsUpdate=!0,h=g,u=g.version,d=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new ut(new Bn(2,2),new wt({name:"BackgroundMaterial",uniforms:es(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=nt.getTransfer(g.colorSpace)!==xt,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||u!==g.version||d!==e.toneMapping)l.material.needsUpdate=!0,h=g,u=g.version,d=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function v(T,S){T.getRGB(Do,ic(e)),n.buffers.color.setClear(Do.r,Do.g,Do.b,S,r)}function E(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,v(o,a)},render:p,addToRenderList:y,dispose:E}}function Wg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(N,W,O,B,Z){let Q=!1,H=u(N,B,O,W);if(r!==H)r=H,c(r.object);if(Q=f(N,B,O,Z),Q)x(N,B,O,Z);if(Z!==null)t.update(Z,e.ELEMENT_ARRAY_BUFFER);if(Q||o){if(o=!1,E(N,W,O,B),Z!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer)}}function l(){return e.createVertexArray()}function c(N){return e.bindVertexArray(N)}function h(N){return e.deleteVertexArray(N)}function u(N,W,O,B){let Z=B.wireframe===!0,Q=i[W.id];if(Q===void 0)Q={},i[W.id]=Q;let H=N.isInstancedMesh===!0?N.id:0,ne=Q[H];if(ne===void 0)ne={},Q[H]=ne;let z=ne[O.id];if(z===void 0)z={},ne[O.id]=z;let Y=z[Z];if(Y===void 0)Y=d(l()),z[Z]=Y;return Y}function d(N){let W=[],O=[],B=[];for(let Z=0;Z<n;Z++)W[Z]=0,O[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:O,attributeDivisors:B,object:N,attributes:{},index:null}}function f(N,W,O,B){let Z=r.attributes,Q=W.attributes,H=0,ne=O.getAttributes();for(let z in ne)if(ne[z].location>=0){let Me=Z[z],be=Q[z];if(be===void 0){if(z==="instanceMatrix"&&N.instanceMatrix)be=N.instanceMatrix;if(z==="instanceColor"&&N.instanceColor)be=N.instanceColor}if(Me===void 0)return!0;if(Me.attribute!==be)return!0;if(be&&Me.data!==be.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==B)return!0;return!1}function x(N,W,O,B){let Z={},Q=W.attributes,H=0,ne=O.getAttributes();for(let z in ne)if(ne[z].location>=0){let Me=Q[z];if(Me===void 0){if(z==="instanceMatrix"&&N.instanceMatrix)Me=N.instanceMatrix;if(z==="instanceColor"&&N.instanceColor)Me=N.instanceColor}let be={};if(be.attribute=Me,Me&&Me.data)be.data=Me.data;Z[z]=be,H++}r.attributes=Z,r.attributesNum=H,r.index=B}function _(){let N=r.newAttributes;for(let W=0,O=N.length;W<O;W++)N[W]=0}function m(N){p(N,0)}function p(N,W){let O=r.newAttributes,B=r.enabledAttributes,Z=r.attributeDivisors;if(O[N]=1,B[N]===0)e.enableVertexAttribArray(N),B[N]=1;if(Z[N]!==W)e.vertexAttribDivisor(N,W),Z[N]=W}function y(){let N=r.newAttributes,W=r.enabledAttributes;for(let O=0,B=W.length;O<B;O++)if(W[O]!==N[O])e.disableVertexAttribArray(O),W[O]=0}function v(N,W,O,B,Z,Q,H){if(H===!0)e.vertexAttribIPointer(N,W,O,Z,Q);else e.vertexAttribPointer(N,W,O,B,Z,Q)}function E(N,W,O,B){_();let Z=B.attributes,Q=O.getAttributes(),H=W.defaultAttributeValues;for(let ne in Q){let z=Q[ne];if(z.location>=0){let Y=Z[ne];if(Y===void 0){if(ne==="instanceMatrix"&&N.instanceMatrix)Y=N.instanceMatrix;if(ne==="instanceColor"&&N.instanceColor)Y=N.instanceColor}if(Y!==void 0){let Me=Y.normalized,be=Y.itemSize,ee=t.get(Y);if(ee===void 0)continue;let{buffer:re,type:ve,bytesPerElement:Ue}=ee,Pe=ve===e.INT||ve===e.UNSIGNED_INT||Y.gpuType===Qa;if(Y.isInterleavedBufferAttribute){let Ee=Y.data,rt=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,Ze=Y.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let We=0;We<z.locationSize;We++)p(z.location+We,Ee.meshPerAttribute);if(N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0)B._maxInstanceCount=Ee.meshPerAttribute*Ee.count}else for(let We=0;We<z.locationSize;We++)m(z.location+We);e.bindBuffer(e.ARRAY_BUFFER,re);for(let We=0;We<z.locationSize;We++)v(z.location+We,be/z.locationSize,ve,Me,rt*Ue,(Ze+be/z.locationSize*We)*Ue,Pe)}else{if(Y.isInstancedBufferAttribute){for(let Ee=0;Ee<z.locationSize;Ee++)p(z.location+Ee,Y.meshPerAttribute);if(N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0)B._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let Ee=0;Ee<z.locationSize;Ee++)m(z.location+Ee);e.bindBuffer(e.ARRAY_BUFFER,re);for(let Ee=0;Ee<z.locationSize;Ee++)v(z.location+Ee,be/z.locationSize,ve,Me,be*Ue,be/z.locationSize*Ee*Ue,Pe)}}else if(H!==void 0){let Me=H[ne];if(Me!==void 0)switch(Me.length){case 2:e.vertexAttrib2fv(z.location,Me);break;case 3:e.vertexAttrib3fv(z.location,Me);break;case 4:e.vertexAttrib4fv(z.location,Me);break;default:e.vertexAttrib1fv(z.location,Me)}}}}y()}function T(){R();for(let N in i){let W=i[N];for(let O in W){let B=W[O];for(let Z in B){let Q=B[Z];for(let H in Q)h(Q[H].object),delete Q[H];delete B[Z]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let W=i[N.id];for(let O in W){let B=W[O];for(let Z in B){let Q=B[Z];for(let H in Q)h(Q[H].object),delete Q[H];delete B[Z]}}delete i[N.id]}function g(N){for(let W in i){let O=i[W];for(let B in O){let Z=O[B];if(Z[N.id]===void 0)continue;let Q=Z[N.id];for(let H in Q)h(Q[H].object),delete Q[H];delete Z[N.id]}}}function M(N){for(let W in i){let O=i[W],B=N.isInstancedMesh===!0?N.id:0,Z=O[B];if(Z===void 0)continue;for(let Q in Z){let H=Z[Q];for(let ne in H)h(H[ne].object),delete H[ne];delete Z[Q]}if(delete O[B],Object.keys(O).length===0)delete i[W]}}function R(){if(F(),o=!0,r===s)return;r=s,c(r.object)}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:F,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Vg(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xg(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){if(g!==ai&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(g){let M=g===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==Dn&&g!==qn&&!M&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:E,maxSamples:T,samples:S}}function qg(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Gn,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let{clippingPlanes:x,clipIntersection:_,clipShadows:m}=u,p=e.get(u);if(!s||x===null||x.length===0||r&&!m)if(r)h(null);else c();else{let y=r?0:i,v=y*4,E=p.clippingState||null;l.value=E,E=h(x,d,v,f);for(let T=0;T!==v;++T)E[T]=n[T];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(u,d,f,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;if(a.getNormalMatrix(y),m===null||m.length<p)m=new Float32Array(p);for(let v=0,E=f;v!==_;++v,E+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var cd=256,Yg=3,Zg=20,Pd=256,Id=16,Jg=3,$g=new L,Kg=new lt;class Oo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,s={}){let{size:r=256,position:o=$g}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:f}=a,x=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null)e.background=a.getClearColor(Kg);let _=new vr(n,i,c);if(_.position.copy(o),_.update(a,e),a.autoClear=h,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=f,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cd,fr(e))}_fromTexture(e,t){if(e.mapping===Yi||e.mapping===Ti)this._setSize(e.image.length===0?cd:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fo(e,!1,!1),n=Math.log2(e)-Yg;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Fo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Qg(),this._integrationMaterial=jg();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Id);for(let r=0;r<=n;r++){let o=Oo.lodToRoughness(r,n);if(r>n-Jg)s.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let a=o>0?Math.log2(t)+.5*Math.log2(6/(Pd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=ex();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Qg(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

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
	`)}function jg(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function ex(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zg}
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
	`)}function tx(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===hr||f===ur)if(t.has(d)){let x=t.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new Bo(x.height);return _.fromEquirectangularTexture(e,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,x=f===hr||f===ur,_=f===Yi||f===Ti;if(x||_){let m=n.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p){if(i===null)i=new Oo(e);return m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let y=d.image;if(x&&y&&y.height>0||_&&y&&l(y)){if(i===null)i=new Oo(e);return m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture}else return null}}}return d}function a(d,f){if(f===hr)d.mapping=Yi;else if(f===ur)d.mapping=Ti;return d}function l(d){let f=0,x=6;for(let _=0;_<x;_++)if(d[_]!==void 0)f++;return f===x}function c(d){let f=d.target;f.removeEventListener("dispose",c);let x=t.get(f);if(x!==void 0)t.delete(f),x.dispose()}function h(d){let f=d.target;f.removeEventListener("dispose",h);let x=n.get(f);if(x!==void 0)n.delete(f),x.dispose()}function u(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function nx(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Wn("WebGLRenderer: "+i+" extension not supported.");return s}}}function ix(e,t,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((x)=>delete s[x]);function a(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let _=r.get(x);if(_)t.remove(_),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++,_}function h(x){let _=x.attributes;for(let m in _)t.update(_[m],e.ARRAY_BUFFER)}function u(x){let _=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,E=new(m.count>=65535?bo:So)(Math.ceil(y/3)*6,1),T=E.array;if(_!==null){let g=_.array;p=_.version;for(let M=0,R=0;M<y;M+=3){let F=g[M+0],N=g[M+1],W=g[M+2];T[R++]=F,T[R++]=N,T[R++]=N,T[R++]=W,T[R++]=W,T[R++]=F}}else{p=m.version;for(let g=0,M=0;g<y;g+=3){let R=g+0,F=g+1,N=g+2;T[M++]=R,T[M++]=F,T[M++]=F,T[M++]=N,T[M++]=N,T[M++]=R}}E.version=p;let S=r.get(x);if(S)t.remove(S);r.set(x,E)}function d(x){let _=r.get(x);if(_){let m=x.index;if(m!==null){if(_.version<m.version)u(x)}}else u(x);return r.get(x)}function f(){for(let x in s){let _=s[x].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function sx(e,t,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){e.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,f){if(f===0)return;e.drawElementsInstanced(i,d,r,u*o,f),n.update(d,i,f)}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];n.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rx(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:He("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ox(e,t,n){let i=new WeakMap,s=new Mt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let R=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;if(f===!0)v=1;if(x===!0)v=2;if(_===!0)v=3;let E=a.attributes.position.count*v,T=1;if(E>t.maxTextureSize)T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize;let S=new Float32Array(E*T*4*u),g=new yo(S,E,T,u);g.type=qn,g.needsUpdate=!0;let M=v*4;for(let F=0;F<u;F++){let N=m[F],W=p[F],O=y[F],B=E*T*4*F;for(let Z=0;Z<N.count;Z++){let Q=Z*M;if(f===!0)s.fromBufferAttribute(N,Z),S[B+Q+0]=s.x,S[B+Q+1]=s.y,S[B+Q+2]=s.z,S[B+Q+3]=0;if(x===!0)s.fromBufferAttribute(W,Z),S[B+Q+4]=s.x,S[B+Q+5]=s.y,S[B+Q+6]=s.z,S[B+Q+7]=0;if(_===!0)s.fromBufferAttribute(O,Z),S[B+Q+8]=s.x,S[B+Q+9]=s.y,S[B+Q+10]=s.z,S[B+Q+11]=O.itemSize===4?s.w:1}}d={count:u,texture:g,size:new Se(E,T)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let x=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:r}}function ax(e,t,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h)t.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return d}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var lx={[Va]:"LINEAR_TONE_MAPPING",[Xa]:"REINHARD_TONE_MAPPING",[qa]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Ja]:"AGX_TONE_MAPPING",[$a]:"NEUTRAL_TONE_MAPPING",[Za]:"CUSTOM_TONE_MAPPING"};function cx(e,t,n,i,s,r){let o=new kt(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new mt;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let u=new sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ut(h,u),f=new ss(-1,1,1,-1,0,1),x=null,_=null,m=!1,p,y=null,v=[],E=!1,T=performance.now();this.setSize=function(S,g){if(o.setSize(S,g),a!==null)a.setSize(S,g);if(l!==null)l.setSize(S,g);for(let M=0;M<v.length;M++){let R=v[M];if(R.setSize)R.setSize(S,g)}},this.setEffects=function(S){v=S,E=v.length>0&&v[0].isRenderPass===!0;let{width:g,height:M}=o;if(v.length>0&&a===null)a=new kt(g,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new kt(g,M,{type:tn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&v.some((F)=>F.needsDepthTexture===!0);if(R!==(o.depthTexture!==null)){if(R===!0&&c===null){if(c=new Yn(g,M),r===!0)c.format=li,c.type=Zi}o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R}for(let F=0;F<v.length;F++){let N=v[F];if(N.setSize)N.setSize(g,M);if(R&&N.needsDepthTexture===!0&&N.setDepthTexture)N.setDepthTexture(c)}},this.begin=function(S,g){if(m)return!1;if(S.toneMapping===Vn&&v.length===0)return!1;if(y=g,g!==null){let{width:M,height:R}=g;if(o.width!==M||o.height!==R)this.setSize(M,R)}if(E===!1)S.setRenderTarget(o);return p=S.toneMapping,S.toneMapping=Vn,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=p,m=!0;let g=performance.now(),M=(g-T)/1e3;T=g;let R=o,F=a;for(let N=0;N<v.length;N++){let W=v[N];if(W.enabled===!1)continue;if(W.render(S,F,R,M),W.needsSwap!==!1)R=F,F=F===a?l:a}if(x!==S.outputColorSpace||_!==S.toneMapping){if(x=S.outputColorSpace,_=S.toneMapping,u.defines={},nt.getTransfer(x)===xt)u.defines.SRGB_TRANSFER="";let N=lx[_];if(N)u.defines[N]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var Ld=new en,Nd=new Yn(1,1),Dd=new Ao(1),Ud=new yo,Fd=new Yl,Od=new To,hd=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function zs(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=hd[s];if(r===void 0)r=new Float32Array(s),hd[s]=r;if(t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Wt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function zo(e,t){let n=ud[t];if(n===void 0)n=new Int32Array(t),ud[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function hx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function ux(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2fv(this.addr,t),Wt(n,t)}}function dx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Gt(n,t))return;e.uniform3fv(this.addr,t),Wt(n,t)}}function fx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4fv(this.addr,t),Wt(n,t)}}function px(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;pd.set(i),e.uniformMatrix2fv(this.addr,!1,pd),Wt(n,i)}}function mx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;fd.set(i),e.uniformMatrix3fv(this.addr,!1,fd),Wt(n,i)}}function gx(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Wt(n,t)}else{if(Gt(n,i))return;dd.set(i),e.uniformMatrix4fv(this.addr,!1,dd),Wt(n,i)}}function xx(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function _x(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2iv(this.addr,t),Wt(n,t)}}function vx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3iv(this.addr,t),Wt(n,t)}}function yx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4iv(this.addr,t),Wt(n,t)}}function Mx(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function Sx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2uiv(this.addr,t),Wt(n,t)}}function bx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3uiv(this.addr,t),Wt(n,t)}}function Ex(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4uiv(this.addr,t),Wt(n,t)}}function ko(e){if(e.version===0)e.compareFunction=zl,e.needsUpdate=!0;return e}function wx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=ko(Nd);else r=Ld;n.setTexture2D(t||r,s)}function Tx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Fd,s)}function Ax(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=ko(Dd);else r=Od;n.setTextureCube(t||r,s)}function Rx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Ud,s)}function Cx(e){switch(e){case 5126:return hx;case 35664:return ux;case 35665:return dx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return _x;case 35668:case 35672:return vx;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return Sx;case 36295:return bx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}function Px(e,t){e.uniform1fv(this.addr,t)}function Ix(e,t){let n=zs(t,this.size,2);e.uniform2fv(this.addr,n)}function Lx(e,t){let n=zs(t,this.size,3);e.uniform3fv(this.addr,n)}function Nx(e,t){let n=zs(t,this.size,4);e.uniform4fv(this.addr,n)}function Dx(e,t){let n=zs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ux(e,t){let n=zs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Fx(e,t){let n=zs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ox(e,t){e.uniform1iv(this.addr,t)}function Bx(e,t){e.uniform2iv(this.addr,t)}function zx(e,t){e.uniform3iv(this.addr,t)}function kx(e,t){e.uniform4iv(this.addr,t)}function Hx(e,t){e.uniform1uiv(this.addr,t)}function Gx(e,t){e.uniform2uiv(this.addr,t)}function Wx(e,t){e.uniform3uiv(this.addr,t)}function Vx(e,t){e.uniform4uiv(this.addr,t)}function Xx(e,t,n){let i=this.cache,s=t.length,r=zo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=ko(Nd);else o=Ld;for(let a=0;a!==s;++a)n.setTexture2D(t[a]||o,r[a])}function qx(e,t,n){let i=this.cache,s=t.length,r=zo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let o=0;o!==s;++o)n.setTexture3D(t[o]||Fd,r[o])}function Yx(e,t,n){let i=this.cache,s=t.length,r=zo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=ko(Dd);else o=Od;for(let a=0;a!==s;++a)n.setTextureCube(t[a]||o,r[a])}function Zx(e,t,n){let i=this.cache,s=t.length,r=zo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),Wt(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||Ud,r[o])}function Jx(e){switch(e){case 5126:return Px;case 35664:return Ix;case 35665:return Lx;case 35666:return Nx;case 35674:return Dx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Hx;case 36294:return Gx;case 36295:return Wx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return qx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return Zx}}class Bd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cx(t.type)}}class zd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jx(t.type)}}class kd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,t[o.id],n)}}}var Mc=/(\w+)(\])?(\[|\.)?/g;function md(e,t){e.seq.push(t),e.map[t.id]=t}function $x(e,t,n){let i=e.name,s=i.length;Mc.lastIndex=0;while(!0){let r=Mc.exec(i),o=Mc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){md(n,c===void 0?new Bd(a,e,t):new zd(a,e,t));break}else{let u=n.map[a];if(u===void 0)u=new kd(a),md(n,u);n=u}}}class Sr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),a=e.getUniformLocation(t,o.name);$x(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let o=t[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function gd(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Kx=37297,Qx=0;function jx(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var xd=new Ve;function e_(e){nt._getMatrix(xd,nt.workingColorSpace,e);let t=`mat3( ${xd.elements.map((n)=>n.toFixed(4))} )`;switch(nt.getTransfer(e)){case Fl:return[t,"LinearTransferOETF"];case xt:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function _d(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+jx(e.getShaderSource(t),a)}else return r}function t_(e,t){let n=e_(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n_={[Va]:"Linear",[Xa]:"Reinhard",[qa]:"Cineon",[Ya]:"ACESFilmic",[Ja]:"AgX",[$a]:"Neutral",[Za]:"Custom"};function i_(e,t){let n=n_[t];if(n===void 0)return ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Uo=new L;function s_(){nt.getLuminanceCoefficients(Uo);let e=Uo.x.toFixed(4),t=Uo.y.toFixed(4),n=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function r_(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function o_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function a_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;if(r.type===e.FLOAT_MAT2)a=2;if(r.type===e.FLOAT_MAT3)a=3;if(r.type===e.FLOAT_MAT4)a=4;n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Mr(e){return e!==""}function vd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function yd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(e){return e.replace(l_,c_)}function c_(e,t){let n=Ke[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bc(n)}var h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(e){return e.replace(h_,u_)}function u_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var d_={[lr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function f_(e){return d_[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p_={[Ti]:"ENVMAP_MODE_REFRACTION"};function m_(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return p_[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g_={[Cu]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function x_(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return g_[e.combine]||"ENVMAP_BLENDING_NONE"}function __(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=f_(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=m_(n),u=x_(n),d=r_(n),f=o_(r),x=s.createProgram(),_,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Mr).join(`
`),_.length>0)_+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Mr).join(`
`),m.length>0)m+=`
`}else _=[Sd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),m=[Sd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Vn?"#define TONE_MAPPING":"",n.toneMapping!==Vn?Ke.tonemapping_pars_fragment:"",n.toneMapping!==Vn?i_("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,t_("linearToOutputTexel",n.outputColorSpace),s_(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Mr).join(`
`);if(o=bc(o),o=vd(o,n),o=yd(o,n),a=bc(a),a=vd(a,n),a=yd(a,n),o=Md(o),a=Md(a),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",n.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let y=p+_+o,v=p+m+a,E=gd(s,s.VERTEX_SHADER,y),T=gd(s,s.FRAGMENT_SHADER,v);if(s.attachShader(x,E),s.attachShader(x,T),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function S(F){if(e.debug.checkShaderErrors){let N=s.getProgramInfoLog(x)||"",W=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(T)||"",B=N.trim(),Z=W.trim(),Q=O.trim(),H=!0,ne=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,E,T);else{let z=_d(s,E,"vertex"),Y=_d(s,T,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+B+`
`+z+`
`+Y)}else if(B!=="")ke("WebGLProgram: Program Info Log:",B);else if(Z===""||Q==="")ne=!1;if(ne)F.diagnostics={runnable:H,programLog:B,vertexShader:{log:Z,prefix:_},fragmentShader:{log:Q,prefix:m}}}s.deleteShader(E),s.deleteShader(T),g=new Sr(s,x),M=a_(s,x)}let g;this.getUniforms=function(){if(g===void 0)S(this);return g};let M;this.getAttributes=function(){if(M===void 0)S(this);return M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(x,Kx);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var v_=0;class Hd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Gd(e),t.set(e,n);return n}}class Gd{constructor(e){this.id=v_++,this.code=e,this.usedTimes=0}}function y_(e){return e===$i||e===xo||e===_o}function M_(e,t,n,i,s,r){let o=new Mo,a=new Hd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function x(g,M,R,F,N,W){let O=F.fog,B=N.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?F.environment:null,Q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=t.get(g.envMap||Z,Q),ne=d[g.type],z=i.precision;if(g.precision!==null){if(z=i.getMaxPrecision(g.precision),z!==g.precision)ke("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead.")}let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Me=Y!==void 0?Y.length:0,be=0;if(B.morphAttributes.position!==void 0)be=1;if(B.morphAttributes.normal!==void 0)be=2;if(B.morphAttributes.color!==void 0)be=3;let ee,re,ve,Ue;if(ne){let ge=Kn[ne];ee=ge.vertexShader,re=ge.fragmentShader}else{ee=g.vertexShader,re=g.fragmentShader;let ge=a.getVertexShaderStage(g),Qe=a.getFragmentShaderStage(g);a.update(g,ge,Qe),ve=ge.id,Ue=Qe.id}let Pe=e.getRenderTarget(),Ee=e.state.buffers.depth.getReversed(),rt=N.isInstancedMesh===!0,Ze=N.isBatchedMesh===!0,We=!!g.map,ft=!!g.matcap,ot=!!H,vt=ot&&H.isPMREMTexture===!0,Tt=!!g.aoMap,Bt=!!g.lightMap,un=!!g.bumpMap&&g.wireframe===!1,ct=!!g.normalMap,Pt=!!g.displacementMap,rn=!!g.emissiveMap,Yt=!!g.metalnessMap,dn=!!g.roughnessMap,U=g.anisotropy>0,fn=g.clearcoat>0,oe=g.diffuseRoughness>0,pe=g.dispersion>0,te=g.retroreflectivity>0,qe=g.iridescence>0,Ne=g.sheen>0,Be=g.transmission>0,Et=U&&!!g.anisotropyMap,A=fn&&!!g.clearcoatMap,b=fn&&!!g.clearcoatNormalMap,k=fn&&!!g.clearcoatRoughnessMap,se=oe&&!!g.diffuseRoughnessMap,j=qe&&!!g.iridescenceMap,ae=qe&&!!g.iridescenceThicknessMap,ce=Ne&&!!g.sheenColorMap,q=Ne&&!!g.sheenRoughnessMap,K=!!g.specularMap,ue=!!g.specularColorMap,Fe=!!g.specularIntensityMap,P=Be&&!!g.transmissionMap,J=Be&&!!g.thicknessMap,ie=!!g.gradientMap,le=!!g.alphaMap,me=g.alphaTest>0,_e=!!g.alphaHash,we=!!g.extensions,he=Vn;if(g.toneMapped){if(Pe===null||Pe.isXRRenderTarget===!0)he=e.toneMapping}let Je=vt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,De={shaderID:ne,shaderType:g.type,shaderName:g.name,vertexShader:ee,fragmentShader:re,defines:g.defines,customVertexShaderID:ve,customFragmentShaderID:Ue,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:Ze,batchingColor:Ze&&N._colorsTexture!==null,instancing:rt,instancingColor:rt&&N.instanceColor!==null,instancingMorph:rt&&N.morphTexture!==null,outputColorSpace:Pe===null?e.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:We,matcap:ft,envMap:ot,envMapMode:ot&&H.mapping,envMapPMREM:vt,envMapMaxLod:vt?Je.length-1:null,envMapSize:vt?Je[0].width:null,aoMap:Tt,lightMap:Bt,bumpMap:un,normalMap:ct,displacementMap:Pt,emissiveMap:rn,normalMapObjectSpace:ct&&g.normalMapType===Hu,normalMapTangentSpace:ct&&g.normalMapType===Dl,packedNormalMap:ct&&g.normalMapType===Dl&&y_(g.normalMap.format),metalnessMap:Yt,roughnessMap:dn,anisotropy:U,anisotropyMap:Et,clearcoat:fn,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:oe,diffuseRoughnessMap:se,dispersion:pe,retroreflection:te,iridescence:qe,iridescenceMap:j,iridescenceThicknessMap:ae,sheen:Ne,sheenColorMap:ce,sheenRoughnessMap:q,specularMap:K,specularColorMap:ue,specularIntensityMap:Fe,transmission:Be,transmissionMap:P,thicknessMap:J,gradientMap:ie,opaque:g.transparent===!1&&g.blending===cr&&g.alphaToCoverage===!1,alphaMap:le,alphaTest:me,alphaHash:_e,combine:g.combine,mapUv:We&&f(g.map.channel),aoMapUv:Tt&&f(g.aoMap.channel),lightMapUv:Bt&&f(g.lightMap.channel),bumpMapUv:un&&f(g.bumpMap.channel),normalMapUv:ct&&f(g.normalMap.channel),displacementMapUv:Pt&&f(g.displacementMap.channel),emissiveMapUv:rn&&f(g.emissiveMap.channel),metalnessMapUv:Yt&&f(g.metalnessMap.channel),roughnessMapUv:dn&&f(g.roughnessMap.channel),anisotropyMapUv:Et&&f(g.anisotropyMap.channel),clearcoatMapUv:A&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(g.sheenRoughnessMap.channel),specularMapUv:K&&f(g.specularMap.channel),specularColorMapUv:ue&&f(g.specularColorMap.channel),specularIntensityMapUv:Fe&&f(g.specularIntensityMap.channel),transmissionMapUv:P&&f(g.transmissionMap.channel),thicknessMapUv:J&&f(g.thicknessMap.channel),alphaMapUv:le&&f(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ct||U),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(We||le),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&ct===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ee,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:be,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter((ge)=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:he,decodeVideoTexture:We&&g.map.isVideoTexture===!0&&nt.getTransfer(g.map.colorSpace)===xt,decodeVideoTextureEmissive:rn&&g.emissiveMap.isVideoTexture===!0&&nt.getTransfer(g.emissiveMap.colorSpace)===xt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Rt,flipSided:g.side===pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:we&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&g.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function _(g){let M=[];if(g.shaderID)M.push(g.shaderID);else M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let R in g.defines)M.push(R),M.push(g.defines[R]);if(g.isRawShaderMaterial===!1)m(M,g),p(M,g);return M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){if(o.disableAll(),M.instancing)o.enable(0);if(M.instancingColor)o.enable(1);if(M.instancingMorph)o.enable(2);if(M.matcap)o.enable(3);if(M.envMap)o.enable(4);if(M.normalMapObjectSpace)o.enable(5);if(M.normalMapTangentSpace)o.enable(6);if(M.clearcoat)o.enable(7);if(M.iridescence)o.enable(8);if(M.alphaTest)o.enable(9);if(M.vertexColors)o.enable(10);if(M.vertexAlphas)o.enable(11);if(M.vertexUv1s)o.enable(12);if(M.vertexUv2s)o.enable(13);if(M.vertexUv3s)o.enable(14);if(M.vertexTangents)o.enable(15);if(M.anisotropy)o.enable(16);if(M.alphaHash)o.enable(17);if(M.batching)o.enable(18);if(M.dispersion)o.enable(19);if(M.retroreflection)o.enable(24);if(M.diffuseRoughness)o.enable(25);if(M.batchingColor)o.enable(20);if(M.gradientMap)o.enable(21);if(M.packedNormalMap)o.enable(22);if(M.vertexNormals)o.enable(23);if(g.push(o.mask),o.disableAll(),M.fog)o.enable(0);if(M.useFog)o.enable(1);if(M.flatShading)o.enable(2);if(M.logarithmicDepthBuffer)o.enable(3);if(M.reversedDepthBuffer)o.enable(4);if(M.skinning)o.enable(5);if(M.morphTargets)o.enable(6);if(M.morphNormals)o.enable(7);if(M.morphColors)o.enable(8);if(M.premultipliedAlpha)o.enable(9);if(M.shadowMapEnabled)o.enable(10);if(M.doubleSided)o.enable(11);if(M.flipSided)o.enable(12);if(M.useDepthPacking)o.enable(13);if(M.dithering)o.enable(14);if(M.transmission)o.enable(15);if(M.sheen)o.enable(16);if(M.opaque)o.enable(17);if(M.pointsUvs)o.enable(18);if(M.decodeVideoTexture)o.enable(19);if(M.decodeVideoTextureEmissive)o.enable(20);if(M.alphaToCoverage)o.enable(21);if(M.numLightProbeGrids>0)o.enable(22);if(M.hasPositionAttribute)o.enable(23);g.push(o.mask)}function y(g){let M=d[g.type],R;if(M){let F=Kn[M];R=td.clone(F.uniforms)}else R=g.uniforms;return R}function v(g,M){let R=h.get(M);if(R!==void 0)++R.usedTimes;else R=new __(e,M,g,s),c.push(R),h.set(M,R);return R}function E(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function S(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:y,acquireProgram:v,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:S}}function S_(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function i(o){e.delete(o)}function s(o,a,l){e.get(o)[a]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function b_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function bd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Ed(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function a(d,f,x,_,m,p){let y=e[t];if(y===void 0)y={id:d.id,object:d,geometry:f,material:x,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},e[t]=y;else y.id=d.id,y.object=d,y.geometry=f,y.material=x,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=p;return t++,y}function l(d,f,x,_,m,p,y){if(y.reversedDepth===!0)m=-m;let v=a(d,f,x,_,m,p);if(x.transmission>0)i.push(v);else if(x.transparent===!0)s.push(v);else n.push(v)}function c(d,f,x,_,m,p){let y=a(d,f,x,_,m,p);if(x.transmission>0)i.unshift(y);else if(x.transparent===!0)s.unshift(y);else n.unshift(y)}function h(d,f){if(n.length>1)n.sort(d||b_);if(i.length>1)i.sort(f||bd);if(s.length>1)s.sort(f||bd)}function u(){for(let d=t,f=e.length;d<f;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function E_(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;if(r===void 0)o=new Ed,e.set(i,[o]);else if(s>=r.length)o=new Ed,r.push(o);else o=r[s];return o}function n(){e=new WeakMap}return{get:t,dispose:n}}function w_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new L,color:new lt};break;case"SpotLight":n={position:new L,direction:new L,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new L,color:new lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new L,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":n={color:new lt,position:new L,halfWidth:new L,halfHeight:new L};break}return e[t.id]=n,n}}}function T_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var A_=0;function R_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function C_(e){let t=new w_,n=T_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Ce,o=new Ce;function a(c){let h=0,u=0,d=0,f=0,x=0,_=0,m=0,p=0,y=0,v=0,E=0,T=0,S=0,g=0,M=0,R=0;c.sort(R_);for(let N=0,W=c.length;N<W;N++){let O=c[N],{color:B,intensity:Z,distance:Q}=O,H=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===$i)H=O.shadow.map.texture;else H=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)h+=B.r*Z,u+=B.g*Z,d+=B.b*Z;else if(O.isSunLight){let ne=t.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let z=O.shadow,Y=n.get(O);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[x]=Y,i.sunShadowMap[x]=H;let Me=z.getViewportCount();for(let be=0;be<Me;be++)i.sunShadowMatrix[_+be]=z.getMatrix(be),i.sunShadowCascade[_+be]=z._cascadeData[be];_+=Me,x++}i.sun[f]=ne,f++}else if(O.isDirectionalLight){let ne=t.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let z=O.shadow,Y=n.get(O);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=O.shadow.matrix,T++}i.directional[m]=ne,m++}else if(O.isSpotLight){let ne=t.get(O);ne.position.setFromMatrixPosition(O.matrixWorld),ne.color.copy(B).multiplyScalar(Z),ne.distance=Q,ne.coneCos=Math.cos(O.angle),ne.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ne.decay=O.decay,i.spot[y]=ne;let z=O.shadow;if(O.map){if(i.spotLightMap[M]=O.map,M++,z.updateMatrices(O),O.castShadow)R++}if(i.spotLightMatrix[y]=z.matrix,O.castShadow){let Y=n.get(O);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=H,g++}y++}else if(O.isRectAreaLight){let ne=t.get(O);ne.color.copy(B).multiplyScalar(Z),ne.halfWidth.set(O.width*.5,0,0),ne.halfHeight.set(0,O.height*.5,0),i.rectArea[v]=ne,v++}else if(O.isPointLight){let ne=t.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity),ne.distance=O.distance,ne.decay=O.decay,O.castShadow){let z=O.shadow,Y=n.get(O);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=H,i.pointShadowMatrix[p]=O.shadow.matrix,S++}i.point[p]=ne,p++}else if(O.isHemisphereLight){let ne=t.get(O);ne.skyColor.copy(O.color).multiplyScalar(Z),ne.groundColor.copy(O.groundColor).multiplyScalar(Z),i.hemi[E]=ne,E++}}if(v>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2;else i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let F=i.hash;if(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==y||F.rectAreaLength!==v||F.hemiLength!==E||F.numSunShadows!==x||F.numDirectionalShadows!==T||F.numPointShadows!==S||F.numSpotShadows!==g||F.numSpotMaps!==M)i.sun.length=f,i.directional.length=m,i.spot.length=y,i.rectArea.length=v,i.point.length=p,i.hemi.length=E,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=y,F.rectAreaLength=v,F.hemiLength=E,F.numSunShadows=x,F.numDirectionalShadows=T,F.numPointShadows=S,F.numSpotShadows=g,F.numSpotMaps=M,i.version=A_++}function l(c,h){let u=0,d=0,f=0,x=0,_=0,m=0,p=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let E=c[y];if(E.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),u++}else if(E.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),d++}else if(E.isSpotLight){let T=i.spot[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),x++}else if(E.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function wd(e){let t=new C_(e),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function o(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function a(u){i.push(u)}function l(){t.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function P_(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;if(o===void 0)a=new wd(e),t.set(s,[a]);else if(r>=o.length)a=new wd(e),o.push(a);else a=o[r];return a}function i(){t=new WeakMap}return{get:n,dispose:i}}var I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`,N_=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],D_=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Td=new Ce,yr=new L,Sc=new L;function U_(e,t,n){let i=new Ps,s=new Se,r=new Se,o=new Mt,a=new rc,l=new oc,c={},h=n.maxTextureSize,u={[Ls]:pn,[pn]:Ls,[Rt]:Rt},d=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:I_,fragmentShader:L_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new mt;x.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ut(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let p=this.type;this.render=function(S,g,M){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(S.length===0)return;if(this.type===iu)ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr;let R=e.getRenderTarget(),F=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),W=e.state;if(W.setBlending(qi),W.buffers.depth.getReversed()===!0)W.buffers.color.setClear(0,0,0,0);else W.buffers.color.setClear(1,1,1,1);W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=p!==this.type;if(O)g.traverse(function(B){if(B.material)if(Array.isArray(B.material))B.material.forEach((Z)=>Z.needsUpdate=!0);else B.material.needsUpdate=!0});for(let B=0,Z=S.length;B<Z;B++){let Q=S[B],H=Q.shadow;if(H===void 0){ke("WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ne=H.getFrameExtents();if(s.multiply(ne),r.copy(H.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y}let z=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||O===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===Is){if(Q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new kt(s.x,s.y,{format:$i,type:tn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),H.map.texture.name=Q.name+".shadowMap",H.map.depthTexture=new Yn(s.x,s.y,qn),H.map.depthTexture.name=Q.name+".shadowMapDepth",H.map.depthTexture.format=Ji,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=_n,H.map.depthTexture.magFilter=_n}else{if(Q.isPointLight)H.map=new Bo(s.x),H.map.depthTexture=new Ao(s.x,Xn);else H.map=new kt(s.x,s.y),H.map.depthTexture=new Yn(s.x,s.y,Xn);if(H.map.depthTexture.name=Q.name+".shadowMap",H.map.depthTexture.format=Ji,this.type===lr)H.map.depthTexture.compareFunction=z?Bl:Ol,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=_n,H.map.depthTexture.magFilter=_n}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(Q.isPointLight!==!0)H.updateMatrices(Q,M);let Me=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let be=0;be<Y;be++){let ee=H.getCamera(be);if(Q.isPointLight){let{camera:re,matrix:ve}=H,Ue=Q.distance||re.far;if(Ue!==re.far)re.far=Ue,re.updateProjectionMatrix();yr.setFromMatrixPosition(Q.matrixWorld),re.position.copy(yr),Sc.copy(re.position),Sc.add(N_[be]),re.up.copy(D_[be]),re.lookAt(Sc),re.updateMatrixWorld(),ve.makeTranslation(-yr.x,-yr.y,-yr.z),Td.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Td,re.coordinateSystem,re.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,be),e.clear();else{if(be===0)e.setRenderTarget(H.map),e.clear();let re=H.getViewport(be);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),W.viewport(o)}i=H.getFrustum(be),E(g,M,ee,Q,Me,this.type)}if(H.isPointLightShadow!==!0&&this.type===Is)y(H,M);H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(R,F,N)};function y(S,g){let M=t.update(_);if(d.defines.VSM_SAMPLES!==S.blurSamples)d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(S.mapPass===null)S.mapPass=new kt(s.x,s.y,{format:$i,type:tn});else if(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)S.mapPass.setSize(S.map.width,S.map.height);d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,e.setRenderTarget(S.mapPass),e.clear(),e.renderBufferDirect(g,null,M,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,e.setRenderTarget(S.map),e.clear(),e.renderBufferDirect(g,null,M,f,_,null)}function v(S,g,M,R){let F=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)F=N;else if(F=M.isPointLight===!0?l:a,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=F.uuid,O=g.uuid,B=c[W];if(B===void 0)B={},c[W]=B;let Z=B[O];if(Z===void 0)Z=F.clone(),B[O]=Z,g.addEventListener("dispose",T);F=Z}if(F.visible=g.visible,F.wireframe=g.wireframe,R===Is)F.side=g.shadowSide!==null?g.shadowSide:g.side;else F.side=g.shadowSide!==null?g.shadowSide:u[g.side];if(F.alphaMap=g.alphaMap,F.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,F.map=g.map,F.clipShadows=g.clipShadows,F.clippingPlanes=g.clippingPlanes,F.clipIntersection=g.clipIntersection,F.displacementMap=g.displacementMap,F.displacementScale=g.displacementScale,F.displacementBias=g.displacementBias,F.wireframeLinewidth=g.wireframeLinewidth,F.linewidth=g.linewidth,M.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let W=e.properties.get(F);W.light=M}return F}function E(S,g,M,R,F,N){if(S.visible===!1)return;if(S.layers.test(F)&&(S.isMesh||S.isLine||S.isPoints)){if((S.castShadow||S.receiveShadow&&N===Is)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let B=t.update(S),Z=S.material;if(Array.isArray(Z)){let Q=B.groups;for(let H=0,ne=Q.length;H<ne;H++){let z=Q[H],Y=Z[z.materialIndex];if(Y&&Y.visible){let Me=v(S,Y,R,N);S.onBeforeShadow(e,S,g,M,B,Me,z),e.renderBufferDirect(M,null,B,Me,S,z),S.onAfterShadow(e,S,g,M,B,Me,z)}}}else if(Z.visible){let Q=v(S,Z,R,N);S.onBeforeShadow(e,S,g,M,B,Q,null),e.renderBufferDirect(M,null,B,Q,S,null),S.onAfterShadow(e,S,g,M,B,Q,null)}}}let O=S.children;for(let B=0,Z=O.length;B<Z;B++)E(O[B],g,M,R,F,N)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],F=S.target.uuid;if(F in R)R[F].dispose(),delete R[F]}}}function F_(e,t){function n(){let P=!1,J=new Mt,ie=null,le=new Mt(0,0,0,0);return{setMask:function(me){if(ie!==me&&!P)e.colorMask(me,me,me,me),ie=me},setLocked:function(me){P=me},setClear:function(me,_e,we,he,Je){if(Je===!0)me*=he,_e*=he,we*=he;if(J.set(me,_e,we,he),le.equals(J)===!1)e.clearColor(me,_e,we,he),le.copy(J)},reset:function(){P=!1,ie=null,le.set(-1,0,0,0)}}}function i(){let P=!1,J=!1,ie=null,le=null,me=null;return{setReversed:function(_e){if(J!==_e){let we=t.get("EXT_clip_control");if(_e)we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT);else we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT);J=_e;let he=me;me=null,this.setClear(he)}},getReversed:function(){return J},setTest:function(_e){if(_e)Ee(e.DEPTH_TEST);else rt(e.DEPTH_TEST)},setMask:function(_e){if(ie!==_e&&!P)e.depthMask(_e),ie=_e},setFunc:function(_e){if(J)_e=Ku[_e];if(le!==_e){switch(_e){case Su:e.depthFunc(e.NEVER);break;case bu:e.depthFunc(e.ALWAYS);break;case Eu:e.depthFunc(e.LESS);break;case Wa:e.depthFunc(e.LEQUAL);break;case wu:e.depthFunc(e.EQUAL);break;case Tu:e.depthFunc(e.GEQUAL);break;case Au:e.depthFunc(e.GREATER);break;case Ru:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=_e}},setLocked:function(_e){P=_e},setClear:function(_e){if(me!==_e){if(me=_e,J)_e=1-_e;e.clearDepth(_e)}},reset:function(){P=!1,ie=null,le=null,me=null,J=!1}}}function s(){let P=!1,J=null,ie=null,le=null,me=null,_e=null,we=null,he=null,Je=null;return{setTest:function(De){if(!P)if(De)Ee(e.STENCIL_TEST);else rt(e.STENCIL_TEST)},setMask:function(De){if(J!==De&&!P)e.stencilMask(De),J=De},setFunc:function(De,ge,Qe){if(ie!==De||le!==ge||me!==Qe)e.stencilFunc(De,ge,Qe),ie=De,le=ge,me=Qe},setOp:function(De,ge,Qe){if(_e!==De||we!==ge||he!==Qe)e.stencilOp(De,ge,Qe),_e=De,we=ge,he=Qe},setLocked:function(De){P=De},setClear:function(De){if(Je!==De)e.clearStencil(De),Je=De},reset:function(){P=!1,J=null,ie=null,le=null,me=null,_e=null,we=null,he=null,Je=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,x=[],_=null,m=!1,p=null,y=null,v=null,E=null,T=null,S=null,g=null,M=new lt(0,0,0),R=0,F=!1,N=null,W=null,O=null,B=null,Z=null,Q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,z=e.getParameter(e.VERSION);if(z.indexOf("WebGL")!==-1)ne=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=ne>=1;else if(z.indexOf("OpenGL ES")!==-1)ne=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=ne>=2;let Y=null,Me={},be=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),re=new Mt().fromArray(be),ve=new Mt().fromArray(ee);function Ue(P,J,ie,le){let me=new Uint8Array(4),_e=e.createTexture();e.bindTexture(P,_e),e.texParameteri(P,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(P,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<ie;we++)if(P===e.TEXTURE_3D||P===e.TEXTURE_2D_ARRAY)e.texImage3D(J,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,me);else e.texImage2D(J+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,me);return _e}let Pe={};Pe[e.TEXTURE_2D]=Ue(e.TEXTURE_2D,e.TEXTURE_2D,1),Pe[e.TEXTURE_CUBE_MAP]=Ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[e.TEXTURE_2D_ARRAY]=Ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Pe[e.TEXTURE_3D]=Ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(e.DEPTH_TEST),o.setFunc(Wa),ct(!1),Pt(za),Ee(e.CULL_FACE),Bt(qi);function Ee(P){if(h[P]!==!0)e.enable(P),h[P]=!0}function rt(P){if(h[P]!==!1)e.disable(P),h[P]=!1}function Ze(P,J){if(P===e.FRAMEBUFFER){if(d[e.DRAW_FRAMEBUFFER]===J&&d[e.READ_FRAMEBUFFER]===J)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,J),d[e.DRAW_FRAMEBUFFER]=J,d[e.READ_FRAMEBUFFER]=J,!0}if(d[P]===J)return!1;return e.bindFramebuffer(P,J),d[P]=J,!0}function We(P){if(P===e.FRAMEBUFFER)P=e.DRAW_FRAMEBUFFER;return d[P]||null}function ft(P,J){let ie=x,le=!1;if(P){if(ie=f.get(J),ie===void 0)ie=[],f.set(J,ie);let me=P.textures;if(ie.length!==me.length||ie[0]!==e.COLOR_ATTACHMENT0){for(let _e=0,we=me.length;_e<we;_e++)ie[_e]=e.COLOR_ATTACHMENT0+_e;ie.length=me.length,le=!0}}else if(ie[0]!==e.BACK)ie[0]=e.BACK,le=!0;if(le)e.drawBuffers(ie)}function ot(P){if(_!==P)return e.useProgram(P),_=P,!0;return!1}let vt={[Ns]:e.FUNC_ADD,[su]:e.FUNC_SUBTRACT,[ru]:e.FUNC_REVERSE_SUBTRACT};vt[ou]=e.MIN,vt[au]=e.MAX;let Tt={[lu]:e.ZERO,[Nn]:e.ONE,[cu]:e.SRC_COLOR,[uu]:e.SRC_ALPHA,[xu]:e.SRC_ALPHA_SATURATE,[mu]:e.DST_COLOR,[fu]:e.DST_ALPHA,[hu]:e.ONE_MINUS_SRC_COLOR,[du]:e.ONE_MINUS_SRC_ALPHA,[gu]:e.ONE_MINUS_DST_COLOR,[pu]:e.ONE_MINUS_DST_ALPHA,[_u]:e.CONSTANT_COLOR,[vu]:e.ONE_MINUS_CONSTANT_COLOR,[yu]:e.CONSTANT_ALPHA,[Mu]:e.ONE_MINUS_CONSTANT_ALPHA};function Bt(P,J,ie,le,me,_e,we,he,Je,De){if(P===qi){if(m===!0)rt(e.BLEND),m=!1;return}if(m===!1)Ee(e.BLEND),m=!0;if(P!==wi){if(P!==p||De!==F){if(y!==Ns||T!==Ns)e.blendEquation(e.FUNC_ADD),y=Ns,T=Ns;if(De)switch(P){case cr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ka:e.blendFunc(e.ONE,e.ONE);break;case Ha:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ga:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:He("WebGLState: Invalid blending: ",P);break}else switch(P){case cr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ka:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Ha:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ga:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",P);break}v=null,E=null,S=null,g=null,M.set(0,0,0),R=0,p=P,F=De}return}if(me=me||J,_e=_e||ie,we=we||le,J!==y||me!==T)e.blendEquationSeparate(vt[J],vt[me]),y=J,T=me;if(ie!==v||le!==E||_e!==S||we!==g)e.blendFuncSeparate(Tt[ie],Tt[le],Tt[_e],Tt[we]),v=ie,E=le,S=_e,g=we;if(he.equals(M)===!1||Je!==R)e.blendColor(he.r,he.g,he.b,Je),M.copy(he),R=Je;p=P,F=!1}function un(P,J){P.side===Rt?rt(e.CULL_FACE):Ee(e.CULL_FACE);let ie=P.side===pn;if(J)ie=!ie;ct(ie),P.blending===cr&&P.transparent===!1?Bt(qi):Bt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let le=P.stencilWrite;if(a.setTest(le),le)a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass);Yt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Ee(e.SAMPLE_ALPHA_TO_COVERAGE):rt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ct(P){if(N!==P){if(P)e.frontFace(e.CW);else e.frontFace(e.CCW);N=P}}function Pt(P){if(P!==tu){if(Ee(e.CULL_FACE),P!==W)if(P===za)e.cullFace(e.BACK);else if(P===nu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else rt(e.CULL_FACE);W=P}function rn(P){if(P!==O){if(H)e.lineWidth(P);O=P}}function Yt(P,J,ie){if(P){if(Ee(e.POLYGON_OFFSET_FILL),B!==J||Z!==ie){if(B=J,Z=ie,o.getReversed())J=-J,ie=-ie;e.polygonOffset(J,ie)}}else rt(e.POLYGON_OFFSET_FILL)}function dn(P){if(P)Ee(e.SCISSOR_TEST);else rt(e.SCISSOR_TEST)}function U(P){if(P===void 0)P=e.TEXTURE0+Q-1;if(Y!==P)e.activeTexture(P),Y=P}function fn(P,J,ie){if(ie===void 0)if(Y===null)ie=e.TEXTURE0+Q-1;else ie=Y;let le=Me[ie];if(le===void 0)le={type:void 0,texture:void 0},Me[ie]=le;if(le.type!==P||le.texture!==J){if(Y!==ie)e.activeTexture(ie),Y=ie;e.bindTexture(P,J||Pe[P]),le.type=P,le.texture=J}}function oe(){let P=Me[Y];if(P!==void 0&&P.type!==void 0)e.bindTexture(P.type,null),P.type=void 0,P.texture=void 0}function pe(){try{e.compressedTexImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function te(){try{e.compressedTexImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function qe(){try{e.texSubImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function Ne(){try{e.texSubImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function Be(){try{e.compressedTexSubImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function Et(){try{e.compressedTexSubImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function A(){try{e.texStorage2D(...arguments)}catch(P){He("WebGLState:",P)}}function b(){try{e.texStorage3D(...arguments)}catch(P){He("WebGLState:",P)}}function k(){try{e.texImage2D(...arguments)}catch(P){He("WebGLState:",P)}}function se(){try{e.texImage3D(...arguments)}catch(P){He("WebGLState:",P)}}function j(P){if(u[P]!==void 0)return u[P];else return e.getParameter(P)}function ae(P,J){if(u[P]!==J)e.pixelStorei(P,J),u[P]=J}function ce(P){if(re.equals(P)===!1)e.scissor(P.x,P.y,P.z,P.w),re.copy(P)}function q(P){if(ve.equals(P)===!1)e.viewport(P.x,P.y,P.z,P.w),ve.copy(P)}function K(P,J){let ie=c.get(J);if(ie===void 0)ie=new WeakMap,c.set(J,ie);let le=ie.get(P);if(le===void 0)le=e.getUniformBlockIndex(J,P.name),e.uniformBlockBinding(J,le,le),ie.set(P,le)}function ue(P,J,ie){let me=c.get(J).get(P);if(l[me]!==ie)e.bindBufferBase(e.UNIFORM_BUFFER,me,ie),l[me]=ie}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,Me={},d={},l={},f=new WeakMap,x=[],_=null,m=!1,p=null,y=null,v=null,E=null,T=null,S=null,g=null,M=new lt(0,0,0),R=0,F=!1,N=null,W=null,O=null,B=null,Z=null,re.set(0,0,e.canvas.width,e.canvas.height),ve.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ee,disable:rt,bindFramebuffer:Ze,getBoundFramebuffer:We,drawBuffers:ft,useProgram:ot,setBlending:Bt,setMaterial:un,setFlipSided:ct,setCullFace:Pt,setLineWidth:rn,setPolygonOffset:Yt,setScissorTest:dn,activeTexture:U,bindTexture:fn,unbindTexture:oe,compressedTexImage2D:pe,compressedTexImage3D:te,texImage2D:k,texImage3D:se,pixelStorei:ae,getParameter:j,updateUBOMapping:K,uniformBlockBinding:ue,texStorage2D:A,texStorage3D:b,texSubImage2D:qe,texSubImage3D:Ne,compressedTexSubImage2D:Be,compressedTexSubImage3D:Et,scissor:ce,viewport:q,reset:Fe}}function O_(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,h=new WeakMap,u=new Set,d,f=new WeakMap,x=new Set,_=new FinalizationRegistry((A)=>x.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function p(A,b){return m?new OffscreenCanvas(A,b):ar("canvas")}function y(A,b,k){let se=1,j=Et(A);if(j.width>k||j.height>k)se=k/Math.max(j.width,j.height);if(se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ae=Math.floor(se*j.width),ce=Math.floor(se*j.height);if(d===void 0)d=p(ae,ce);let q=b?p(ae,ce):d;return q.width=ae,q.height=ce,q.getContext("2d").drawImage(A,0,0,ae,ce),ke("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ae+"x"+ce+")."),q}else{if("data"in A)ke("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+").");return A}return A}function v(A){if(A.type===qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function E(A){e.generateMipmap(A)}function T(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function S(A,b,k,se,j,ae=!1){if(A!==null){if(e[A]!==void 0)return e[A];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ce;if(se){if(ce=t.get("EXT_texture_norm16"),!ce)ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let q=b;if(b===e.RED){if(k===e.FLOAT)q=e.R32F;if(k===e.HALF_FLOAT)q=e.R16F;if(k===e.UNSIGNED_BYTE)q=e.R8;if(k===e.UNSIGNED_SHORT&&ce)q=ce.R16_EXT;if(k===e.SHORT&&ce)q=ce.R16_SNORM_EXT}if(b===e.RED_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.R8UI;if(k===e.UNSIGNED_SHORT)q=e.R16UI;if(k===e.UNSIGNED_INT)q=e.R32UI;if(k===e.BYTE)q=e.R8I;if(k===e.SHORT)q=e.R16I;if(k===e.INT)q=e.R32I}if(b===e.RG){if(k===e.FLOAT)q=e.RG32F;if(k===e.HALF_FLOAT)q=e.RG16F;if(k===e.UNSIGNED_BYTE)q=e.RG8;if(k===e.UNSIGNED_SHORT&&ce)q=ce.RG16_EXT;if(k===e.SHORT&&ce)q=ce.RG16_SNORM_EXT}if(b===e.RG_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.RG8UI;if(k===e.UNSIGNED_SHORT)q=e.RG16UI;if(k===e.UNSIGNED_INT)q=e.RG32UI;if(k===e.BYTE)q=e.RG8I;if(k===e.SHORT)q=e.RG16I;if(k===e.INT)q=e.RG32I}if(b===e.RGB_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.RGB8UI;if(k===e.UNSIGNED_SHORT)q=e.RGB16UI;if(k===e.UNSIGNED_INT)q=e.RGB32UI;if(k===e.BYTE)q=e.RGB8I;if(k===e.SHORT)q=e.RGB16I;if(k===e.INT)q=e.RGB32I}if(b===e.RGBA_INTEGER){if(k===e.UNSIGNED_BYTE)q=e.RGBA8UI;if(k===e.UNSIGNED_SHORT)q=e.RGBA16UI;if(k===e.UNSIGNED_INT)q=e.RGBA32UI;if(k===e.BYTE)q=e.RGBA8I;if(k===e.SHORT)q=e.RGBA16I;if(k===e.INT)q=e.RGBA32I}if(b===e.RGB){if(k===e.UNSIGNED_SHORT&&ce)q=ce.RGB16_EXT;if(k===e.SHORT&&ce)q=ce.RGB16_SNORM_EXT;if(k===e.UNSIGNED_INT_5_9_9_9_REV)q=e.RGB9_E5;if(k===e.UNSIGNED_INT_10F_11F_11F_REV)q=e.R11F_G11F_B10F}if(b===e.RGBA){let K=ae?Fl:nt.getTransfer(j);if(k===e.FLOAT)q=e.RGBA32F;if(k===e.HALF_FLOAT)q=e.RGBA16F;if(k===e.UNSIGNED_BYTE)q=K===xt?e.SRGB8_ALPHA8:e.RGBA8;if(k===e.UNSIGNED_SHORT&&ce)q=ce.RGBA16_EXT;if(k===e.SHORT&&ce)q=ce.RGBA16_SNORM_EXT;if(k===e.UNSIGNED_SHORT_4_4_4_4)q=e.RGBA4;if(k===e.UNSIGNED_SHORT_5_5_5_1)q=e.RGB5_A1}if(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)t.get("EXT_color_buffer_float");return q}function g(A,b){let k;if(A){if(b===null||b===Xn||b===Zi)k=e.DEPTH24_STENCIL8;else if(b===qn)k=e.DEPTH32F_STENCIL8;else if(b===dr)k=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===Xn||b===Zi)k=e.DEPTH_COMPONENT24;else if(b===qn)k=e.DEPTH_COMPONENT32F;else if(b===dr)k=e.DEPTH_COMPONENT16;return k}function M(A,b){if(v(A)===!0||A.isFramebufferTexture&&A.minFilter!==_n&&A.minFilter!==mn)return Math.log2(Math.max(b.width,b.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return b.mipmaps.length;else return 1}function R(A){let b=new WeakRef(A);i.get(A).__ref=b,x.add(b),_.register(A,b,b)}function F(A){let b=i.get(A).__ref;if(b===void 0)return;x.delete(b),_.unregister(b)}function N(A){O(A.target)}function W(A){B(A.target)}function O(A){if(A.removeEventListener("dispose",N),F(A),Q(A),A.isVideoTexture)h.delete(A);if(A.isHTMLTexture)u.delete(A)}function B(A){A.removeEventListener("dispose",W),F(A),ne(A)}function Z(){for(let A of x){let b=A.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)B(b);else O(b)}x.clear(),u.clear()}function Q(A){let b=i.get(A);if(b.__webglInit===void 0)return;let k=A.source,se=f.get(k);if(se){let j=se[b.__cacheKey];if(j.usedTimes--,j.usedTimes===0)H(A);if(Object.keys(se).length===0)f.delete(k)}i.remove(A)}function H(A){let b=i.get(A);e.deleteTexture(b.__webglTexture);let k=A.source,se=f.get(k);delete se[b.__cacheKey],o.memory.textures--}function ne(A){let b=i.get(A);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A)O(k);if(A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let ae=0;ae<b.__webglFramebuffer[j].length;ae++)e.deleteFramebuffer(b.__webglFramebuffer[j][ae]);else e.deleteFramebuffer(b.__webglFramebuffer[j]);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)e.deleteFramebuffer(b.__webglFramebuffer[j]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)e.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let j=0;j<b.__webglColorRenderbuffer.length;j++)if(b.__webglColorRenderbuffer[j])e.deleteRenderbuffer(b.__webglColorRenderbuffer[j])}if(b.__webglDepthRenderbuffer)e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let se=A.textures;for(let j=0,ae=se.length;j<ae;j++){let ce=i.get(se[j]);if(ce.__webglTexture)e.deleteTexture(ce.__webglTexture),o.memory.textures--;i.remove(se[j])}i.remove(A)}let z=0;function Y(){z=0}function Me(){return z}function be(A){z=A}function ee(){let A=z;if(A>=s.maxTextures)ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return z+=1,A}function re(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function ve(A,b){let k=i.get(A);if(A.isVideoTexture)Ne(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let se=A.image;if(se===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(k,A,b);return}}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+b)}function Ue(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Bt(k,A,b);return}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+b)}function Pe(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Bt(k,A,b);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+b)}function Ee(A,b){let k=i.get(A);if(A.version>0&&k.__version!==A.version){un(k,A,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+b)}let rt={[Ds]:e.REPEAT,[ho]:e.CLAMP_TO_EDGE,[Lu]:e.MIRRORED_REPEAT},Ze={[_n]:e.NEAREST,[uo]:e.NEAREST_MIPMAP_NEAREST,[Ka]:e.NEAREST_MIPMAP_LINEAR,[mn]:e.LINEAR,[Nu]:e.LINEAR_MIPMAP_NEAREST,[Ai]:e.LINEAR_MIPMAP_LINEAR},We={[Wu]:e.NEVER,[zl]:e.ALWAYS,[Vu]:e.LESS,[Ol]:e.LEQUAL,[Xu]:e.EQUAL,[Bl]:e.GEQUAL,[qu]:e.GREATER,[Yu]:e.NOTEQUAL};function ft(A,b){let{magFilter:k,minFilter:se}=b;if(b.type===qn&&b.format!==Ji&&b.format!==li&&t.has("OES_texture_float_linear")===!1){if(k!==_n||se!==_n&&se!==uo)Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");k=_n,se=se!==_n&&se!==mn&&b.mipmaps.length>0?uo:_n}if(e.texParameteri(A,e.TEXTURE_WRAP_S,rt[b.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,rt[b.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,rt[b.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,Ze[k]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,Ze[se]),b.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,We[b.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_n)return;if(b.minFilter!==Ka&&b.minFilter!==Ai)return;if(b.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ot(A,b){let k=!1;if(A.__webglInit===void 0)A.__webglInit=!0,b.addEventListener("dispose",N),R(b);let se=b.source,j=f.get(se);if(j===void 0)j={},f.set(se,j);let ae=re(b);if(ae!==A.__cacheKey){if(j[ae]===void 0)j[ae]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0;j[ae].usedTimes++;let ce=j[A.__cacheKey];if(ce!==void 0){if(j[A.__cacheKey].usedTimes--,ce.usedTimes===0)H(b)}A.__cacheKey=ae,A.__webglTexture=j[ae].texture}return k}function vt(A,b,k){return Math.floor(Math.floor(A/k)/b)}function Tt(A,b,k,se){let ae=A.updateRanges;if(ae.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,k,se,b.data);else{ae.sort((Fe,P)=>Fe.start-P.start);let ce=0;for(let Fe=1;Fe<ae.length;Fe++){let P=ae[ce],J=ae[Fe],ie=P.start+P.count,le=vt(J.start,b.width,4),me=vt(P.start,b.width,4);if(J.start<=ie+1&&le===me&&vt(J.start+J.count-1,b.width,4)===le)P.count=Math.max(P.count,J.start+J.count-P.start);else++ce,ae[ce]=J}ae.length=ce+1;let q=n.getParameter(e.UNPACK_ROW_LENGTH),K=n.getParameter(e.UNPACK_SKIP_PIXELS),ue=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let Fe=0,P=ae.length;Fe<P;Fe++){let J=ae[Fe],ie=Math.floor(J.start/4),le=Math.ceil(J.count/4),me=ie%b.width,_e=Math.floor(ie/b.width),we=le,he=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,me),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e),n.texSubImage2D(e.TEXTURE_2D,0,me,_e,we,1,k,se,b.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,K),n.pixelStorei(e.UNPACK_SKIP_ROWS,ue)}}function Bt(A,b,k){let se=e.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)se=e.TEXTURE_2D_ARRAY;if(b.isData3DTexture)se=e.TEXTURE_3D;let j=ot(A,b),ae=b.source;n.bindTexture(se,A.__webglTexture,e.TEXTURE0+k);let ce=i.get(ae);if(ae.version!==ce.__version||j===!0){if(n.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let he=nt.getPrimaries(nt.workingColorSpace),Je=b.colorSpace===Ki?null:nt.getPrimaries(b.colorSpace),De=b.colorSpace===Ki||he===Je?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let K=y(b.image,!1,s.maxTextureSize);K=Be(b,K);let ue=r.convert(b.format,b.colorSpace),Fe=r.convert(b.type),P=S(b.internalFormat,ue,Fe,b.normalized,b.colorSpace,b.isVideoTexture);ft(se,b);let J,ie=b.mipmaps,le=b.isVideoTexture!==!0,me=ce.__version===void 0||j===!0,_e=ae.dataReady,we=M(b,K);if(b.isDepthTexture){if(P=g(b.format===li,b.type),me)if(le)n.texStorage2D(e.TEXTURE_2D,1,P,K.width,K.height);else n.texImage2D(e.TEXTURE_2D,0,P,K.width,K.height,0,ue,Fe,null)}else if(b.isDataTexture)if(ie.length>0){if(le&&me)n.texStorage2D(e.TEXTURE_2D,we,P,ie[0].width,ie[0].height);for(let he=0,Je=ie.length;he<Je;he++)if(J=ie[he],le){if(_e)n.texSubImage2D(e.TEXTURE_2D,he,0,0,J.width,J.height,ue,Fe,J.data)}else n.texImage2D(e.TEXTURE_2D,he,P,J.width,J.height,0,ue,Fe,J.data);b.generateMipmaps=!1}else if(le){if(me)n.texStorage2D(e.TEXTURE_2D,we,P,K.width,K.height);if(_e)Tt(b,K,ue,Fe)}else n.texImage2D(e.TEXTURE_2D,0,P,K.width,K.height,0,ue,Fe,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(le&&me)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,P,ie[0].width,ie[0].height,K.depth);for(let he=0,Je=ie.length;he<Je;he++)if(J=ie[he],b.format!==ai)if(ue!==null)if(le){if(_e)if(b.layerUpdates.size>0){let De=yc(J.width,J.height,b.format,b.type);for(let ge of b.layerUpdates){let Qe=J.data.subarray(ge*De/J.data.BYTES_PER_ELEMENT,(ge+1)*De/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,ge,J.width,J.height,1,ue,Qe)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,K.depth,ue,J.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,he,P,J.width,J.height,K.depth,0,J.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(_e)n.texSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,0,J.width,J.height,K.depth,ue,Fe,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,he,P,J.width,J.height,K.depth,0,ue,Fe,J.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(le&&me)n.texStorage2D(e.TEXTURE_2D,we,P,ie[0].width,ie[0].height);for(let he=0,Je=ie.length;he<Je;he++)if(J=ie[he],b.format!==ai)if(ue!==null)if(le){if(_e)n.compressedTexSubImage2D(e.TEXTURE_2D,he,0,0,J.width,J.height,ue,J.data)}else n.compressedTexImage2D(e.TEXTURE_2D,he,P,J.width,J.height,0,J.data);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(_e)n.texSubImage2D(e.TEXTURE_2D,he,0,0,J.width,J.height,ue,Fe,J.data)}else n.texImage2D(e.TEXTURE_2D,he,P,J.width,J.height,0,ue,Fe,J.data)}else if(b.isDataArrayTexture)if(le){if(me)n.texStorage3D(e.TEXTURE_2D_ARRAY,we,P,K.width,K.height,K.depth);if(_e)if(b.layerUpdates.size>0){let he=yc(K.width,K.height,b.format,b.type);for(let Je of b.layerUpdates){let De=K.data.subarray(Je*he/K.data.BYTES_PER_ELEMENT,(Je+1)*he/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Je,K.width,K.height,1,ue,Fe,De)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,Fe,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ue,Fe,K.data);else if(b.isData3DTexture)if(le){if(me)n.texStorage3D(e.TEXTURE_3D,we,P,K.width,K.height,K.depth);if(_e)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,Fe,K.data)}else n.texImage3D(e.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ue,Fe,K.data);else if(b.isFramebufferTexture){if(me)if(le)n.texStorage2D(e.TEXTURE_2D,we,P,K.width,K.height);else{let he=K.width,Je=K.height;for(let De=0;De<we;De++)n.texImage2D(e.TEXTURE_2D,De,P,he,Je,0,ue,Fe,null),he>>=1,Je>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let he=e.canvas;if(he.getAttribute("content")!=="drawable")he.setAttribute("content","drawable");if(!K.hasAttribute("drawable"))K.setAttribute("drawable","");if(K.parentNode!==he){he.appendChild(K),u.add(b),he.onpaint=(Qe)=>{let Nt=Qe.changedElements;for(let Mn of u)if(Nt.includes(Mn.image))Mn.needsUpdate=!0},he.requestPaint();return}let Je;try{Je=he.getElementImageDefaultSize(K)}catch(Qe){if(Qe.name!=="InvalidStateError")throw Qe;he.requestPaint();return}let De=Math.ceil(Je.width),ge=Math.ceil(Je.height);if(De===0||ge===0)return;if(me||A.__width!==De||A.__height!==ge)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,De,ge,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=De,A.__height=ge;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,K,{width:De,height:ge}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ie.length>0){if(le&&me){let he=Et(ie[0]);n.texStorage2D(e.TEXTURE_2D,we,P,he.width,he.height)}for(let he=0,Je=ie.length;he<Je;he++)if(J=ie[he],le){if(_e)n.texSubImage2D(e.TEXTURE_2D,he,0,0,ue,Fe,J)}else n.texImage2D(e.TEXTURE_2D,he,P,ue,Fe,J);b.generateMipmaps=!1}else if(le){if(me){let he=Et(K);n.texStorage2D(e.TEXTURE_2D,we,P,he.width,he.height)}if(_e)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,Fe,K)}else n.texImage2D(e.TEXTURE_2D,0,P,ue,Fe,K);if(v(b)&&b.mipmapsAutoUpdate===!0)E(se);if(ce.__version=ae.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function un(A,b,k){if(b.image.length!==6)return;let se=ot(A,b),j=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+k);let ae=i.get(j);if(j.version!==ae.__version||se===!0){n.activeTexture(e.TEXTURE0+k);let ce=nt.getPrimaries(nt.workingColorSpace),q=b.colorSpace===Ki?null:nt.getPrimaries(b.colorSpace),K=b.colorSpace===Ki||ce===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ue=b.isCompressedTexture||b.image[0].isCompressedTexture,Fe=b.image[0]&&b.image[0].isDataTexture,P=[];for(let ge=0;ge<6;ge++){if(!ue&&!Fe)P[ge]=y(b.image[ge],!0,s.maxCubemapSize);else P[ge]=Fe?b.image[ge].image:b.image[ge];P[ge]=Be(b,P[ge])}let J=P[0],ie=r.convert(b.format,b.colorSpace),le=r.convert(b.type),me=S(b.internalFormat,ie,le,b.normalized,b.colorSpace),_e=b.isVideoTexture!==!0,we=ae.__version===void 0||se===!0,he=j.dataReady,Je=M(b,J);ft(e.TEXTURE_CUBE_MAP,b);let De;if(b.isDepthTexture){if(me=g(b.format===li,b.type),we)if(_e)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,me,J.width,J.height);else for(let ge=0;ge<6;ge++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,J.width,J.height,0,ie,le,null)}else if(ue){if(_e&&we)n.texStorage2D(e.TEXTURE_CUBE_MAP,Je,me,J.width,J.height);for(let ge=0;ge<6;ge++){De=P[ge].mipmaps;for(let Qe=0;Qe<De.length;Qe++){let Nt=De[Qe];if(b.format!==ai)if(ie!==null)if(_e){if(he)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,Nt.width,Nt.height,ie,Nt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,me,Nt.width,Nt.height,0,Nt.data);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(_e){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,0,0,Nt.width,Nt.height,ie,le,Nt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe,me,Nt.width,Nt.height,0,ie,le,Nt.data)}}}else{if(De=b.mipmaps,_e&&we){if(De.length>0)Je++;let ge=Et(P[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Je,me,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Fe){if(_e){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,P[ge].width,P[ge].height,ie,le,P[ge].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,P[ge].width,P[ge].height,0,ie,le,P[ge].data);for(let Qe=0;Qe<De.length;Qe++){let Mn=De[Qe].image[ge].image;if(_e){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,Mn.width,Mn.height,ie,le,Mn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,me,Mn.width,Mn.height,0,ie,le,Mn.data)}}else{if(_e){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ie,le,P[ge])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,me,ie,le,P[ge]);for(let Qe=0;Qe<De.length;Qe++){let Nt=De[Qe];if(_e){if(he)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,0,0,ie,le,Nt.image[ge])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Qe+1,me,ie,le,Nt.image[ge])}}}if(v(b)&&b.mipmapsAutoUpdate===!0)E(e.TEXTURE_CUBE_MAP);if(ae.__version=j.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function ct(A,b,k,se,j,ae){let ce=r.convert(k.format,k.colorSpace),q=r.convert(k.type),K=S(k.internalFormat,ce,q,k.normalized,k.colorSpace),ue=i.get(b),Fe=i.get(k);if(Fe.__renderTarget=b,!ue.__hasExternalTextures){let P=Math.max(1,b.width>>ae),J=Math.max(1,b.height>>ae);if(j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY)n.texImage3D(j,ae,K,P,J,b.depth,0,ce,q,null);else n.texImage2D(j,ae,K,P,J,0,ce,q,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),qe(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,j,Fe.__webglTexture,0,te(b));else if(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,se,j,Fe.__webglTexture,ae);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Pt(A,b,k){if(e.bindRenderbuffer(e.RENDERBUFFER,A),b.depthBuffer){let se=b.depthTexture,j=se&&se.isDepthTexture?se.type:null,ae=g(b.stencilBuffer,j),ce=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(qe(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te(b),ae,b.width,b.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,te(b),ae,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,ae,b.width,b.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,A)}else{let se=b.textures;for(let j=0;j<se.length;j++){let ae=se[j],ce=r.convert(ae.format,ae.colorSpace),q=r.convert(ae.type),K=S(ae.internalFormat,ce,q,ae.normalized,ae.colorSpace);if(qe(b))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te(b),K,b.width,b.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,te(b),K,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,K,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function rn(A,b,k){let se=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(b.depthTexture);j.__renderTarget=b;let ae=se?b.depthTexture.image[0]:b.depthTexture.image;if(!j.__webglTexture||ae.width!==b.width||ae.height!==b.height)ae.width=b.width,ae.height=b.height,b.depthTexture.needsUpdate=!0;if(se)Ee(b.depthTexture,0);else ve(b.depthTexture,0);let ce=j.__webglTexture,q=te(b),K=se?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,ue=b.depthTexture.format===li?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ji)if(qe(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,K,ce,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,ue,K,ce,0);else if(b.depthTexture.format===li)if(qe(b))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,K,ce,0,q);else e.framebufferTexture2D(e.FRAMEBUFFER,ue,K,ce,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(A){let b=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(se){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=se}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)rn(b.__webglFramebuffer[se],A,se);else if(A.texture.mipmaps.length>0)rn(b.__webglFramebuffer[0],A,0);else rn(b.__webglFramebuffer,A,0);else if(k){b.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[se]),b.__webglDepthbuffer[se]===void 0)b.__webglDepthbuffer[se]=e.createRenderbuffer(),Pt(b.__webglDepthbuffer[se],A,!1);else{let j=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,ae)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Pt(b.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,ae)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function dn(A,b,k){let se=i.get(A);if(b!==void 0)ct(se.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(k!==void 0)Yt(A)}function U(A){let b=A.texture,k=i.get(A),se=i.get(b);A.addEventListener("dispose",W),R(A);let j=A.textures,ae=A.isWebGLCubeRenderTarget===!0,ce=j.length>1;if(!ce){if(se.__webglTexture===void 0)se.__webglTexture=e.createTexture();se.__version=b.version,o.memory.textures++}if(ae){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(b.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let K=0;K<b.mipmaps.length;K++)k.__webglFramebuffer[q][K]=e.createFramebuffer()}else k.__webglFramebuffer[q]=e.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<b.mipmaps.length;q++)k.__webglFramebuffer[q]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(ce)for(let q=0,K=j.length;q<K;q++){let ue=i.get(j[q]);if(ue.__webglTexture===void 0)ue.__webglTexture=e.createTexture(),o.memory.textures++}if(A.samples>0&&qe(A)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<j.length;q++){let K=j[q];k.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let ue=r.convert(K.format,K.colorSpace),Fe=r.convert(K.type),P=S(K.internalFormat,ue,Fe,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),J=te(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,J,P,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,k.__webglColorRenderbuffer[q])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)k.__webglDepthRenderbuffer=e.createRenderbuffer(),Pt(k.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ae){n.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),ft(e.TEXTURE_CUBE_MAP,b);for(let q=0;q<6;q++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ct(k.__webglFramebuffer[q][K],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,K);else ct(k.__webglFramebuffer[q],A,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);if(v(b))E(e.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(ce){for(let q=0,K=j.length;q<K;q++){let ue=j[q],Fe=i.get(ue),P=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)P=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(P,Fe.__webglTexture),ft(P,ue),ct(k.__webglFramebuffer,A,ue,e.COLOR_ATTACHMENT0+q,P,0),v(ue))E(P)}n.unbindTexture()}else{let q=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)q=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(q,se.__webglTexture),ft(q,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)ct(k.__webglFramebuffer[K],A,b,e.COLOR_ATTACHMENT0,q,K);else ct(k.__webglFramebuffer,A,b,e.COLOR_ATTACHMENT0,q,0);if(v(b))E(q);else if(b.mipmaps.length>0)e.texParameteri(q,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)Yt(A)}function fn(A){let b=A.textures;for(let k=0,se=b.length;k<se;k++){let j=b[k];if(v(j)&&j.mipmapsAutoUpdate===!0){let ae=T(A),ce=i.get(j).__webglTexture;n.bindTexture(ae,ce),E(ae),n.unbindTexture()}}}let oe=[];function pe(A){if(A.samples>0){if(qe(A)===!1){let{textures:b,width:k,height:se}=A,j=e.COLOR_BUFFER_BIT,ae=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ce=i.get(A),q=b.length>1;if(q)for(let ue=0;ue<b.length;ue++)n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ue=0;ue<b.length;ue++){if(A.resolveDepthBuffer){if(A.depthBuffer)j|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)j|=e.STENCIL_BUFFER_BIT}if(q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ce.__webglColorRenderbuffer[ue]);let Fe=i.get(b[ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Fe,0)}if(e.blitFramebuffer(0,0,k,se,0,0,k,se,j,e.NEAREST),l===!0){if(oe.length=0,oe.push(e.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)oe.push(ae);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,oe)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let ue=0;ue<b.length;ue++){n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,ce.__webglColorRenderbuffer[ue]);let Fe=i.get(b[ue]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ce.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,Fe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function te(A){return Math.min(s.maxSamples,A.samples)}function qe(A){let b=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ne(A){let b=o.render.frame;if(h.get(A)!==b)h.set(A,b),A.update()}function Be(A,b){let{colorSpace:k,format:se,type:j}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return b;if(k!==Ul&&k!==Ki)if(nt.getTransfer(k)===xt){if(se!==ai||j!==Dn)ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else He("WebGLTextures: Unsupported texture color space:",k);return b}function Et(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=ee,this.resetTextureUnits=Y,this.getTextureUnits=Me,this.setTextureUnits=be,this.setTexture2D=ve,this.setTexture2DArray=Ue,this.setTexture3D=Pe,this.setTextureCube=Ee,this.rebindTextures=dn,this.setupRenderTarget=U,this.updateRenderTargetMipmap=fn,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=qe,this.dispose=Z}function B_(e,t){function n(i,s=Ki){let r,o=nt.getTransfer(s);if(i===Dn)return e.UNSIGNED_BYTE;if(i===ja)return e.UNSIGNED_SHORT_4_4_4_4;if(i===el)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return e.BYTE;if(i===Uu)return e.SHORT;if(i===dr)return e.UNSIGNED_SHORT;if(i===Qa)return e.INT;if(i===Xn)return e.UNSIGNED_INT;if(i===qn)return e.FLOAT;if(i===tn)return e.HALF_FLOAT;if(i===Bu)return e.ALPHA;if(i===zu)return e.RGB;if(i===ai)return e.RGBA;if(i===Ji)return e.DEPTH_COMPONENT;if(i===li)return e.DEPTH_STENCIL;if(i===ku)return e.RED;if(i===tl)return e.RED_INTEGER;if(i===$i)return e.RG;if(i===nl)return e.RG_INTEGER;if(i===il)return e.RGBA_INTEGER;if(i===fo||i===po||i===mo||i===go)if(o===xt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===ol||i===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===xo||i===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===cl)return o===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ul)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xo)return r.COMPRESSED_RG11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===xl||i===_l||i===vl||i===yl||i===Ml||i===Sl||i===bl||i===El||i===wl||i===Tl||i===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ml)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===El)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tl)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return o===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cl||i===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rl)return o===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Ll||i===_o||i===Nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Zi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`;class Wd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ro(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Bn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vd extends ci{constructor(e,t){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,f=null,x=typeof XRWebGLBinding<"u",_=new Wd,m={},p=t.getContextAttributes(),y=null,v=null,E=[],T=[],S=new Se,g=null,M=null,R=new an;R.viewport=new Mt;let F=new an;F.viewport=new Mt;let N=[R,F],W=new xc,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let re=E[ee];if(re===void 0)re=new mr,E[ee]=re;return re.getTargetRaySpace()},this.getControllerGrip=function(ee){let re=E[ee];if(re===void 0)re=new mr,E[ee]=re;return re.getGripSpace()},this.getHand=function(ee){let re=E[ee];if(re===void 0)re=new mr,E[ee]=re;return re.getHandSpace()};function Z(ee){let re=T.indexOf(ee.inputSource);if(re===-1)return;let ve=E[re];if(ve!==void 0)ve.update(ee.inputSource,ee.frame,l||r),ve.dispatchEvent({type:ee.type,data:ee.inputSource})}function Q(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",Q),i.removeEventListener("inputsourceschange",H);for(let ee=0;ee<E.length;ee++){let re=T[ee];if(re===null)continue;T[ee]=null,E[ee].disconnect(re)}O=null,B=null,_.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(y),d=null,u=null,h=null,i=null,v=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(S.width,S.height,!1),M!==null){let ee=M.camera;ee.fov=M.fov,ee.zoom=M.zoom,ee.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){if(s=ee,n.isPresenting===!0)ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){if(o=ee,n.isPresenting===!0)ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",Q),i.addEventListener("inputsourceschange",H),p.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(S),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ve={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new kt(d.framebufferWidth,d.framebufferHeight,{format:ai,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ve=null,Ue=null,Pe=null;if(p.depth)Pe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=p.stencil?li:Ji,Ue=p.stencil?Zi:Xn;let Ee={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Ee),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new kt(u.textureWidth,u.textureHeight,{format:ai,type:Dn,depthTexture:new Yn(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),be.setContext(i),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(ee){for(let re=0;re<ee.removed.length;re++){let ve=ee.removed[re],Ue=T.indexOf(ve);if(Ue>=0)T[Ue]=null,E[Ue].disconnect(ve)}for(let re=0;re<ee.added.length;re++){let ve=ee.added[re],Ue=T.indexOf(ve);if(Ue===-1){for(let Ee=0;Ee<E.length;Ee++)if(Ee>=T.length){T.push(ve),Ue=Ee;break}else if(T[Ee]===null){T[Ee]=ve,Ue=Ee;break}if(Ue===-1)break}let Pe=E[Ue];if(Pe)Pe.connect(ve)}}function ne(ee,re){if(re===null)ee.matrixWorld.copy(ee.matrix);else ee.matrixWorld.multiplyMatrices(re.matrixWorld,ee.matrix);ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let{near:re,far:ve}=ee;if(_.texture!==null){if(_.depthNear>0)re=_.depthNear;if(_.depthFar>0)ve=_.depthFar}if(W.near=F.near=R.near=re,W.far=F.far=R.far=ve,O!==W.near||B!==W.far)i.updateRenderState({depthNear:W.near,depthFar:W.far}),O=W.near,B=W.far;W.layers.mask=ee.layers.mask|6,R.layers.mask=W.layers.mask&-5,F.layers.mask=W.layers.mask&-3;let Ue=ee.parent,Pe=W.cameras;ne(W,Ue);for(let Ee=0;Ee<Pe.length;Ee++)ne(Pe[Ee],Ue);if(W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&ee.isPerspectiveCamera)M={camera:ee,fov:ee.fov,zoom:ee.zoom};z(ee,W,Ue)};function z(ee,re,ve){if(ve===null)ee.matrix.copy(re.matrixWorld);else ee.matrix.copy(ve.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(re.matrixWorld);if(ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(re.projectionMatrix),ee.projectionMatrixInverse.copy(re.projectionMatrixInverse),ee.isPerspectiveCamera)ee.fov=Cs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1}this.getCamera=function(){return W},this.getFoveation=function(){if(u===null&&d===null)return;return a},this.setFoveation=function(ee){if(a=ee,u!==null)u.fixedFoveation=ee;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=ee},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(W)},this.getCameraTexture=function(ee){return m[ee]};let Y=null;function Me(ee,re){if(c=re.getViewerPose(l||r),f=re,c!==null){let ve=c.views;if(d!==null)e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v);let Ue=!1;if(ve.length!==W.cameras.length)W.cameras.length=0,Ue=!0;for(let Ze=0;Ze<ve.length;Ze++){let We=ve[Ze],ft=null;if(d!==null)ft=d.getViewport(We);else{let vt=h.getViewSubImage(u,We);if(ft=vt.viewport,Ze===0)e.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(v)}let ot=N[Ze];if(ot===void 0)ot=new an,ot.layers.enable(Ze),ot.viewport=new Mt,N[Ze]=ot;if(ot.matrix.fromArray(We.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(We.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(ft.x,ft.y,ft.width,ft.height),Ze===0)W.matrix.copy(ot.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale);if(Ue===!0)W.cameras.push(ot)}let Pe=i.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Ze=h.getDepthInformation(ve[0]);if(Ze&&Ze.isValid&&Ze.texture)_.init(Ze,i.renderState)}if(Pe&&Pe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let Ze=0;Ze<ve.length;Ze++){let We=ve[Ze].camera;if(We){let ft=m[We];if(!ft)ft=new Ro,m[We]=ft;let ot=h.getCameraImage(We);ft.sourceTexture=ot}}}}for(let ve=0;ve<E.length;ve++){let Ue=T[ve],Pe=E[ve];if(Ue!==null&&Pe!==void 0)Pe.update(Ue,re,l||r)}if(Y)Y(ee,re);if(re.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:re});f=null}let be=new Ad;be.setAnimationLoop(Me),this.setAnimationLoop=function(ee){Y=ee},this.dispose=function(){}}}var H_=new Ce,Xd=new Ve;Xd.set(-1,0,0,0,1,0,0,0,1);function G_(e,t){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,ic(e)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function s(m,p,y,v,E){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(m,p);else if(p.isMeshLambertMaterial){if(r(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(m,p),u(m,p);else if(p.isMeshPhongMaterial){if(r(m,p),h(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(m,p),d(m,p),p.isMeshPhysicalMaterial)f(m,p,E)}else if(p.isMeshMatcapMaterial)r(m,p),x(m,p);else if(p.isMeshDepthMaterial)r(m,p);else if(p.isMeshDistanceMaterial)r(m,p),_(m,p);else if(p.isMeshNormalMaterial)r(m,p);else if(p.isLineBasicMaterial){if(o(m,p),p.isLineDashedMaterial)a(m,p)}else if(p.isPointsMaterial)l(m,p,y,v);else if(p.isSpriteMaterial)c(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let y=t.get(p),{envMap:v,envMapRotation:E}=y;if(v){if(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(E)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(Xd);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function o(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function c(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function d(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function f(m,p,y){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function x(m,p){if(p.matcap)m.matcap.value=p.matcap}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function W_(e,t,n,i){let s={},r={};function o(y,v){let E=v.program;i.uniformBlockBinding(y,E,s[y.id])}function a(y,v){let E=s[y.id];if(E===void 0)x(y),E=l(y),s[y.id]=E,y.addEventListener("dispose",m);let T=v.program;i.updateUBOMapping(y,T);let S=t.render.frame;if(r[y.id]!==S)c(y),r[y.id]=S}function l(y){let v=e.createBuffer(),{__size:E,usage:T}=y;return e.bindBuffer(e.UNIFORM_BUFFER,v),e.bufferData(e.UNIFORM_BUFFER,E,T),e.bindBuffer(e.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],{uniforms:E,__cache:T}=y;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let S=0,g=E.length;S<g;S++){let M=E[S];if(Array.isArray(M))for(let R=0,F=M.length;R<F;R++)h(M[R],S,R,T);else h(M,S,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(y,v,E,T){if(d(y,v,E,T)===!0){let{__offset:S,value:g}=y;if(Array.isArray(g)){let M=0;for(let R=0;R<g.length;R++){let F=g[R],N=_(F,!0);u(F,y.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,S,y.__data)}}function u(y,v,E){if(typeof y==="number"||typeof y==="boolean")v[E]=y;else if(y.isMatrix3)v[E]=y.elements[0],v[E+1]=y.elements[1],v[E+2]=y.elements[2],v[E+3]=0,v[E+4]=y.elements[3],v[E+5]=y.elements[4],v[E+6]=y.elements[5],v[E+7]=0,v[E+8]=y.elements[6],v[E+9]=y.elements[7],v[E+10]=y.elements[8],v[E+11]=0;else if(ArrayBuffer.isView(y))v.set(y.subarray(0,v.length-E),E);else y.toArray(v,E)}function d(y,v,E,T){let S=y.value,g=v+"_"+E;if(Array.isArray(S)){if(T[g]===void 0)T[g]=[];let M=T[g],R=!1;for(let F=0;F<S.length;F++)if(f(S[F],M,F)===!0)R=!0;return R}return f(S,T,g)}function f(y,v,E){if(v[E]===void 0){if(typeof y==="number"||typeof y==="boolean")v[E]=y;else if(ArrayBuffer.isView(y))v[E]=y.slice();else v[E]=y.clone();return!0}else{let T=v[E];if(typeof y==="number"||typeof y==="boolean"){if(T!==y)return v[E]=y,!0}else if(ArrayBuffer.isView(y))return!0;else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function x(y){let v=y.uniforms,E=0,T=16;for(let g=0,M=v.length;g<M;g++){let R=Array.isArray(v[g])?v[g]:[v[g]];for(let F=0,N=R.length;F<N;F++){let W=R[F],O=Array.isArray(W.value)?W.value:[W.value],B=Array.isArray(v[g])||Array.isArray(W.value),Z=E;for(let H=0,ne=O.length;H<ne;H++){let z=O[H],Y=_(z,B),Me=E%T,be=Me%Y.boundary,ee=Me+be;if(E+=be,ee!==0&&T-ee<Y.storage)E+=T-ee;if(H===0)Z=E;E+=Y.storage}let Q=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new Q((E-Z)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Z}}let S=E%T;if(S>0)E+=T-S;return y.__size=E,y.__cache={},this}function _(y,v){let E={boundary:0,storage:0};if(typeof y==="number"||typeof y==="boolean")E.boundary=4,E.storage=4;else if(y.isVector2)E.boundary=8,E.storage=8;else if(y.isVector3||y.isColor)E.boundary=16,E.storage=12;else if(y.isVector4)E.boundary=16,E.storage=16;else if(y.isMatrix3)E.boundary=16,E.storage=48;else if(y.isMatrix4)E.boundary=16,E.storage=64;else if(y.isTexture)ke("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(y))E.boundary=16,E.storage=y.byteLength;else ke("WebGLRenderer: Unsupported uniform value type.",y);if(v===!0)E.boundary=16,E.storage=Math.ceil(E.storage/16)*16;return E}function m(y){let v=y.target;v.removeEventListener("dispose",m),e.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)e.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}var V_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function X_(){if($n===null)$n=new Fs(V_,16,16,$i,tn),$n.name="DFG_LUT",$n.minFilter=mn,$n.magFilter=mn,$n.wrapS=ho,$n.wrapT=ho,$n.generateMipmaps=!1,$n.needsUpdate=!0;return $n}class wc{constructor(e={}){let{canvas:t=Zu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Dn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let x=d,_=new Set([il,nl,tl]),m=new Set([Dn,Xn,dr,Zi,ja,el]),p=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,S=[],g=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,N=null,W=null,O=null,B=null;this._outputColorSpace=Gu;let Z=0,Q=0,H=null,ne=-1,z=null,Y=new Mt,Me=new Mt,be=null,ee=new lt(0),re=0,{width:ve,height:Ue}=t,Pe=1,Ee=null,rt=null,Ze=new Mt(0,0,ve,Ue),We=new Mt(0,0,ve,Ue),ft=!1,ot=new Ps,vt=new wo,Tt=!1,Bt=!1,un=new Ce,ct=new L,Pt=new Mt,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function dn(){return H===null?Pe:1}let U=n;function fn(w,D){return t.getContext(w,D)}let oe,pe,te,qe,Ne,Be,Et,A,b,k,se,j,ae,ce,q,K,ue,Fe,P,J,ie,le,me;try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${eu}`);if(t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",De,!1),U===null){if(U=fn("webgl2",w),U===null)if(fn("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(w){throw t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",De,!1),He("WebGLRenderer: "+w.message),w}function _e(){if(oe=new nx(U),oe.init(),ie=new B_(U,oe),pe=new Xg(U,oe,e,ie),te=new F_(U,oe),pe.reversedDepthBuffer&&u)te.buffers.depth.setReversed(!0);W=U.createFramebuffer(),O=U.createFramebuffer(),B=U.createFramebuffer(),qe=new rx(U),Ne=new S_,Be=new O_(U,oe,te,Ne,pe,ie,qe),Et=new tx(R),A=new s0(U),le=new Wg(U,A),b=new ix(U,A,qe,le),k=new ax(U,b,A,le,qe),Fe=new ox(U,pe,Be),q=new qg(Ne),se=new M_(R,Et,oe,pe,le,q),j=new G_(R,Ne),ae=new E_,ce=new P_(oe),ue=new Gg(R,Et,te,k,f,a),K=new U_(R,k,pe),me=new W_(U,qe,pe,te),P=new Vg(U,oe,qe),J=new sx(U,oe,qe),qe.programs=se.programs,R.capabilities=pe,R.extensions=oe,R.properties=Ne,R.renderLists=ae,R.shadowMap=K,R.state=te,R.info=qe}if(x!==Dn)M=new cx(x,t.width,t.height,o,i,s);let we=new Vd(R,U);this.xr=we,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=oe.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=oe.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(w){if(w===void 0||w===Pe)return;Pe=w,this.setSize(ve,Ue,!1)},this.getSize=function(w){return w.set(ve,Ue)},this.setSize=function(w,D,X=!0){if(we.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ve=w,Ue=D,t.width=Math.floor(w*Pe),t.height=Math.floor(D*Pe),X===!0)t.style.width=w+"px",t.style.height=D+"px";if(M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(ve*Pe,Ue*Pe).floor()},this.setDrawingBufferSize=function(w,D,X){if(ve=w,Ue=D,Pe=X,t.width=Math.floor(w*X),t.height=Math.floor(D*X),M!==null)M.setSize(t.width,t.height);this.setViewport(0,0,w,D)},this.setEffects=function(w){if(x===Dn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(Ze)},this.setViewport=function(w,D,X,G){if(w.isVector4)Ze.set(w.x,w.y,w.z,w.w);else Ze.set(w,D,X,G);te.viewport(Y.copy(Ze).multiplyScalar(dn()).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,D,X,G){if(w.isVector4)We.set(w.x,w.y,w.z,w.w);else We.set(w,D,X,G);te.scissor(Me.copy(We).multiplyScalar(dn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){te.setScissorTest(ft=w)},this.setOpaqueSort=function(w){Ee=w},this.setTransparentSort=function(w){rt=w},this.getClearColor=function(w){return w.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,X=!0){let G=0;if(w){let V=!1;if(H!==null){let de=H.texture.format;V=_.has(de)}if(V){let de=H.texture.type,Ae=m.has(de),fe=ue.getClearColor(),ye=ue.getClearAlpha(),{r:Oe,g:Ge,b:tt}=fe;if(Ae)p[0]=Oe,p[1]=Ge,p[2]=tt,p[3]=ye,U.clearBufferuiv(U.COLOR,0,p);else y[0]=Oe,y[1]=Ge,y[2]=tt,y[3]=ye,U.clearBufferiv(U.COLOR,0,y)}else G|=U.COLOR_BUFFER_BIT}if(D)G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",De,!1),M!==null)M.dispose();ue.dispose(),ae.dispose(),ce.dispose(),Be.dispose(),Ne.dispose(),Et.dispose(),k.dispose(),b.dispose(),le.dispose(),me.dispose(),se.dispose(),we.dispose(),we.removeEventListener("sessionstart",dh),we.removeEventListener("sessionend",fh),Bi.stop()};function he(w){w.preventDefault(),Gl("WebGLRenderer: Context Lost."),F=!0}function Je(){Gl("WebGLRenderer: Context Restored."),F=!1;let w=qe.autoReset,D=K.enabled,X=K.autoUpdate,G=K.needsUpdate,V=K.type;_e(),qe.autoReset=w,K.enabled=D,K.autoUpdate=X,K.needsUpdate=G,K.type=V}function De(w){He("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){let D=w.target;D.removeEventListener("dispose",ge),Qe(D)}function Qe(w){Nt(w),Ne.remove(w)}function Nt(w){let D=Ne.get(w).programs;if(D!==void 0){if(D.forEach(function(X){se.releaseProgram(X)}),w.isShaderMaterial||w.isNodeMaterial)se.releaseShaderCache(w)}}this.renderBufferDirect=function(w,D,X,G,V,de){if(D===null)D=rn;let Ae=V.isMesh&&V.matrixWorld.determinantAffine()<0,fe=Jf(w,D,X,G,V);te.setMaterial(G,Ae);let ye=X.index,Oe=1;if(G.wireframe===!0){if(ye=b.getWireframeAttribute(X),ye===void 0)return;Oe=2}let Ge=X.drawRange,tt=X.attributes.position,Le=Ge.start*Oe,et=(Ge.start+Ge.count)*Oe;if(de!==null)Le=Math.max(Le,de.start*Oe),et=Math.min(et,(de.start+de.count)*Oe);if(ye!==null)Le=Math.max(Le,0),et=Math.min(et,ye.count);else if(tt!==void 0&&tt!==null)Le=Math.max(Le,0),et=Math.min(et,tt.count);let At=et-Le;if(At<0||At===1/0)return;le.setup(V,G,fe,X,ye);let yt,gt=P;if(ye!==null)yt=A.get(ye),gt=J,gt.setIndex(yt);if(V.isMesh)if(G.wireframe===!0)te.setLineWidth(G.wireframeLinewidth*dn()),gt.setMode(U.LINES);else gt.setMode(U.TRIANGLES);else if(V.isLine){let $t=G.linewidth;if($t===void 0)$t=1;if(te.setLineWidth($t*dn()),V.isLineSegments)gt.setMode(U.LINES);else if(V.isLineLoop)gt.setMode(U.LINE_LOOP);else gt.setMode(U.LINE_STRIP)}else if(V.isPoints)gt.setMode(U.POINTS);else if(V.isSprite)gt.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(!oe.get("WEBGL_multi_draw")){let{_multiDrawStarts:$t,_multiDrawCounts:Re,_multiDrawCount:on}=V,ht=ye?A.get(ye).bytesPerElement:1,zi=Ne.get(G).currentProgram.getUniforms();for(let Kt=0;Kt<on;Kt++)zi.setValue(U,"_gl_DrawID",Kt),gt.render($t[Kt]/ht,Re[Kt])}else gt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)gt.renderInstances(Le,At,V.count);else if(X.isInstancedBufferGeometry){let $t=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Re=Math.min(X.instanceCount,$t);gt.renderInstances(Le,At,Re)}else gt.render(Le,At)};function Mn(w,D,X,G){if(N!==null&&w.isNodeMaterial)N.setObject(G,w);if(Tt===!0)q.setState(w,X,!1);if(w.transparent===!0&&w.side===Rt&&w.forceSinglePass===!1)w.side=pn,w.needsUpdate=!0,$s(w,D,G),w.side=Ls,w.needsUpdate=!0,$s(w,D,G),w.side=Rt;else $s(w,D,G)}this.compile=function(w,D,X=null){if(X===null)X=w;if(N!==null)N.renderStart(w,D,X);if(T=ce.get(X),T.init(D),g.push(T),X.traverseVisible(function(V){if(V.isLight&&V.layers.test(D.layers)){if(T.pushLight(V),V.castShadow)T.pushShadow(V)}}),w!==X)w.traverseVisible(function(V){if(V.isLight&&V.layers.test(D.layers)){if(T.pushLight(V),V.castShadow)T.pushShadow(V)}});if(T.setupLights(),N!==null)N.updateLights(T.state.lightsArray);if(Bt=this.localClippingEnabled,Tt=q.init(this.clippingPlanes,Bt),Tt===!0)q.setGlobalState(this.clippingPlanes,D);if(N!==null)K.render(T.state.shadowsArray,X,D);let G=new Set;if(w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let de=V.material;if(de)if(Array.isArray(de))for(let Ae=0;Ae<de.length;Ae++){let fe=de[Ae];Mn(fe,X,D,V),G.add(fe)}else Mn(de,X,D,V),G.add(de)}),T=g.pop(),N!==null)N.renderEnd();return G},this.compileAsync=function(w,D,X=null){let G=this.compile(w,D,X);return new Promise((V)=>{function de(){if(G.forEach(function(Ae){let ye=Ne.get(Ae).currentProgram;if(ye===void 0||ye.isReady())G.delete(Ae)}),G.size===0){V(w);return}setTimeout(de,10)}if(oe.get("KHR_parallel_shader_compile")!==null)de();else setTimeout(de,10)})};let da=null;function Yf(w){if(da)da(w)}function dh(){Bi.stop()}function fh(){Bi.start()}let Bi=new Ad;if(Bi.setAnimationLoop(Yf),typeof self<"u")Bi.setContext(self);this.setAnimationLoop=function(w){da=w,we.setAnimationLoop(w),w===null?Bi.stop():Bi.start()},we.addEventListener("sessionstart",dh),we.addEventListener("sessionend",fh),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(N!==null)N.renderStart(w,D);let X=we.enabled===!0&&we.isPresenting===!0,G=M!==null&&(H===null||X)&&M.begin(R,H);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(we.enabled===!0&&we.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(we.cameraAutoUpdate===!0)we.updateCamera(D);D=we.getCamera()}if(w.isScene===!0)w.onBeforeRender(R,w,D,H);if(T=ce.get(w,g.length),T.init(D),T.state.textureUnits=Be.getTextureUnits(),g.push(T),un.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)vt.setFromArrayCamera(D);else ot.setFromProjectionMatrix(un,Hl,D.reversedDepth);if(Bt=this.localClippingEnabled,Tt=q.init(this.clippingPlanes,Bt),E=ae.get(w,S.length),E.init(),S.push(E),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();if(Ae!==null)fa(Ae,D,-1/0,R.sortObjects)}if(fa(w,D,0,R.sortObjects),E.finish(),N!==null)N.updateLights(T.state.lightsArray);if(R.sortObjects===!0)E.sort(Ee,rt);if(Yt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Yt)ue.addToRenderList(E,w);if(this.info.autoReset===!0)this.info.reset();if(Tt===!0)q.beginShadows();let V=T.state.shadowsArray;if(K.render(V,w,D),Tt===!0)q.endShadows();if((G&&M.hasRenderPass())===!1){let Ae=E.opaque,fe=E.transmissive;if(T.setupLights(),D.isArrayCamera){let ye=D.cameras;if(fe.length>0)for(let Oe=0,Ge=ye.length;Oe<Ge;Oe++){let tt=ye[Oe];mh(Ae,fe,w,tt)}if(Yt)ue.render(w);for(let Oe=0,Ge=ye.length;Oe<Ge;Oe++){let tt=ye[Oe];ph(E,w,tt,tt.viewport)}}else{if(fe.length>0)mh(Ae,fe,w,D);if(Yt)ue.render(w);ph(E,w,D)}}if(H!==null&&Q===0)Be.updateMultisampleRenderTarget(H),Be.updateRenderTargetMipmap(H);if(G)M.end(R);if(w.isScene===!0)w.onAfterRender(R,w,D);if(le.resetDefaultState(),ne=-1,z=null,g.pop(),g.length>0){if(T=g[g.length-1],Be.setTextureUnits(T.state.textureUnits),Tt===!0)q.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(S.pop(),S.length>0)E=S[S.length-1];else E=null;if(N!==null)N.renderEnd()};function fa(w,D,X,G){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(D)}else if(w.isLight){if(T.pushLight(w),w.castShadow)T.pushShadow(w)}else if(w.isSprite){let Ae=D.isArrayCamera?vt:ot;if(!w.frustumCulled||w.intersectsFrustum(Ae)){if(G)Pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(un);let fe=k.update(w),ye=w.material;if(ye.visible)E.push(w,fe,ye,X,Pt.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){let Ae=D.isArrayCamera?vt:ot;if(!w.frustumCulled||w.intersectsFrustum(Ae)){let fe=k.update(w),ye=w.material;if(G){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Pt.copy(w.boundingSphere.center)}else{if(fe.boundingSphere===null)fe.computeBoundingSphere();Pt.copy(fe.boundingSphere.center)}Pt.applyMatrix4(w.matrixWorld).applyMatrix4(un)}if(Array.isArray(ye)){let Oe=fe.groups;for(let Ge=0,tt=Oe.length;Ge<tt;Ge++){let Le=Oe[Ge],et=ye[Le.materialIndex];if(et&&et.visible)E.push(w,fe,et,X,Pt.z,Le,D)}}else if(ye.visible)E.push(w,fe,ye,X,Pt.z,null,D)}}}let de=w.children;for(let Ae=0,fe=de.length;Ae<fe;Ae++)fa(de[Ae],D,X,G)}function ph(w,D,X,G){let{opaque:V,transmissive:de,transparent:Ae}=w;if(T.setupLightsView(X),Tt===!0)q.setGlobalState(R.clippingPlanes,X);if(G)te.viewport(Y.copy(G));if(V.length>0)Dr(V,D,X);if(de.length>0)Dr(de,D,X);if(Ae.length>0)Dr(Ae,D,X);te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function mh(w,D,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Le=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new kt(1,1,{generateMipmaps:!0,type:Le?tn:Dn,minFilter:Ai,samples:Math.max(4,pe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let de=T.state.transmissionRenderTarget[G.id],Ae=G.viewport||Y;de.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),ye=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();if(R.setRenderTarget(de),R.getClearColor(ee),re=R.getClearAlpha(),re<1)R.setClearColor(16777215,.5);if(R.clear(),Yt)ue.render(X);let Ge=R.toneMapping;R.toneMapping=Vn;let tt=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(T.setupLightsView(G),Tt===!0)q.setGlobalState(R.clippingPlanes,G);if(Dr(w,X,G),Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let et=0,At=D.length;et<At;et++){let yt=D[et],{object:gt,geometry:$t,material:Re,group:on}=yt;if(Re.side===Rt&&gt.layers.test(G.layers)){let ht=Re.side;Re.side=pn,Re.needsUpdate=!0,gh(gt,X,G,$t,Re,on),Re.side=ht,Re.needsUpdate=!0,Le=!0}}if(Le===!0)Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de)}if(R.setRenderTarget(fe,ye,Oe),R.setClearColor(ee,re),tt!==void 0)G.viewport=tt;R.toneMapping=Ge}function Dr(w,D,X){let G=D.isScene===!0?D.overrideMaterial:null;for(let V=0,de=w.length;V<de;V++){let Ae=w[V],{object:fe,geometry:ye,group:Oe}=Ae,Ge=Ae.material;if(Ge.allowOverride===!0&&G!==null)Ge=G;if(fe.layers.test(X.layers))gh(fe,D,X,ye,Ge,Oe)}}function gh(w,D,X,G,V,de){if(N!==null&&V.isNodeMaterial)N.setObject(w,V);if(w.onBeforeRender(R,D,X,G,V,de),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,D,X,G,w,de),V.transparent===!0&&V.side===Rt&&V.forceSinglePass===!1)V.side=pn,V.needsUpdate=!0,R.renderBufferDirect(X,D,G,V,w,de),V.side=Ls,V.needsUpdate=!0,R.renderBufferDirect(X,D,G,V,w,de),V.side=Rt;else R.renderBufferDirect(X,D,G,V,w,de);w.onAfterRender(R,D,X,G,V,de)}function xh(w){let D=0;for(let X of w)if(X.texture!==null)D++;return D}function $s(w,D,X){if(D.isScene!==!0)D=rn;let G=Ne.get(w),V=T.state.lights,de=T.state.shadowsArray,Ae=V.state.version,fe=se.getParameters(w,V.state,de,D,X,T.state.lightProbeGridArray),ye=se.getProgramCacheKey(fe),Oe=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,G.fog=D.fog;let Ge=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(G.envMap=Et.get(w.envMap||G.environment,Ge),G.envMapRotation=G.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Oe===void 0)w.addEventListener("dispose",ge),Oe=new Map,G.programs=Oe,G.programVariants=new Map;let tt=Oe.get(ye);if(tt!==void 0){if(G.currentProgram===tt&&G.lightsStateVersion===Ae)return vh(w,fe),tt}else{if(fe.uniforms=se.getUniforms(w),N!==null&&w.isNodeMaterial)N.build(w,X,fe);w.onBeforeCompile(fe,R),tt=se.acquireProgram(fe,ye),Oe.set(ye,tt),G.uniforms=fe.uniforms}let Le=G.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Le.clippingPlanes=q.uniform;if(vh(w,fe),G.needsLights=Kf(w),G.lightsStateVersion=Ae,G.needsLights)Le.ambientLightColor.value=V.state.ambient,Le.sunLights.value=V.state.sun,Le.sunLightShadows.value=V.state.sunShadow,Le.directionalLights.value=V.state.directional,Le.directionalLightShadows.value=V.state.directionalShadow,Le.spotLights.value=V.state.spot,Le.spotLightShadows.value=V.state.spotShadow,Le.rectAreaLights.value=V.state.rectArea,Le.ltc_1.value=V.state.rectAreaLTC1,Le.ltc_2.value=V.state.rectAreaLTC2,Le.pointLights.value=V.state.point,Le.pointLightShadows.value=V.state.pointShadow,Le.hemisphereLights.value=V.state.hemi,Le.sunShadowMatrix.value=V.state.sunShadowMatrix,Le.sunShadowCascade.value=V.state.sunShadowCascade,Le.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Le.spotLightMatrix.value=V.state.spotLightMatrix,Le.spotLightMap.value=V.state.spotLightMap,Le.pointShadowMatrix.value=V.state.pointShadowMatrix;return G.numLightProbeGrids=xh(T.state.lightProbeGridArray),G.currentProgram=tt,G.uniformsList=null,tt}function Zf(w,D,X,G,V){let de=Ne.get(w),Ae=de.currentProgram.id+","+G+","+V,fe=de.programVariants.get(Ae);if(fe===void 0)fe=$s(w,D,X),de.programVariants.set(Ae,fe);else de.currentProgram=fe,de.uniformsList=null,de.outputColorSpace=G,de.toneMapping=V;return fe}function _h(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Sr.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function vh(w,D){let X=Ne.get(w);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function Jf(w,D,X,G,V){if(D.isScene!==!0)D=rn;Be.resetTextureUnits();let de=D.fog,Ae=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?D.environment:null,fe=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:nt.workingColorSpace,ye=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Oe=Et.get(G.envMap||Ae,ye),Ge=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,tt=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Le=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,At=!!X.morphAttributes.color,yt=Vn;if(G.toneMapped){if(H===null||H.isXRRenderTarget===!0)yt=R.toneMapping}let gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,$t=gt!==void 0?gt.length:0,Re=Ne.get(G),on=T.state.lights;if(Tt===!0){if(Bt===!0||w!==z){let St=w===z&&G.id===ne;q.setState(G,w,St)}}let ht=!1,zi=!1;if(G.version===Re.__version){if(Re.needsLights&&Re.lightsStateVersion!==on.state.version)ht=!0;else if(V.isBatchedMesh&&Re.batching===!1)ht=!0;else if(!V.isBatchedMesh&&Re.batching===!0)ht=!0;else if(V.isBatchedMesh&&Re.batchingColor===!0&&V._colorsTexture===null)ht=!0;else if(V.isBatchedMesh&&Re.batchingColor===!1&&V._colorsTexture!==null)ht=!0;else if(V.isInstancedMesh&&Re.instancing===!1)ht=!0;else if(!V.isInstancedMesh&&Re.instancing===!0)ht=!0;else if(V.isSkinnedMesh&&Re.skinning===!1)ht=!0;else if(!V.isSkinnedMesh&&Re.skinning===!0)ht=!0;else if(V.isInstancedMesh&&Re.instancingColor===!0&&V.instanceColor===null)ht=!0;else if(V.isInstancedMesh&&Re.instancingColor===!1&&V.instanceColor!==null)ht=!0;else if(V.isInstancedMesh&&Re.instancingMorph===!0&&V.morphTexture===null)ht=!0;else if(V.isInstancedMesh&&Re.instancingMorph===!1&&V.morphTexture!==null)ht=!0;else if(Re.envMap!==Oe)ht=!0;else if(G.fog===!0&&Re.fog!==de)ht=!0;else if(Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==q.numPlanes||Re.numIntersection!==q.numIntersection))ht=!0;else if(Re.vertexAlphas!==Ge)ht=!0;else if(Re.vertexTangents!==tt)ht=!0;else if(Re.morphTargets!==Le)ht=!0;else if(Re.morphNormals!==et)ht=!0;else if(Re.morphColors!==At)ht=!0;else if(Re.morphTargetsCount!==$t)ht=!0;else if(Re.numLightProbeGrids!==xh(T.state.lightProbeGridArray))ht=!0;else if(Re.outputColorSpace!==fe||Re.toneMapping!==yt)zi=!0}else ht=!0,Re.__version=G.version;let Kt=Re.currentProgram;if(ht===!0||zi===!0){if(Kt=zi===!0?Zf(G,D,V,fe,yt):$s(G,D,V),N&&G.isNodeMaterial)N.onUpdateProgram(G,Kt,Re)}let Ur=!1,vi=!1,ki=!1,at=Kt.getUniforms(),Vt=Re.uniforms;if(te.useProgram(Kt.program))Ur=!0,vi=!0,ki=!0;if(G.id!==ne)ne=G.id,vi=!0;if(Ur||z!==w){if(te.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();at.setValue(U,"projectionMatrix",w.projectionMatrix),at.setValue(U,"viewMatrix",w.matrixWorldInverse);let zt=at.map.cameraPosition;if(zt!==void 0)zt.setValue(U,ct.setFromMatrixPosition(w.matrixWorld));if(pe.logarithmicDepthBuffer)at.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)at.setValue(U,"isOrthographic",w.isOrthographicCamera===!0);if(z!==w)z=w,vi=!0,ki=!0}if(Re.needsLights){if(on.state.sunShadowMap.length>0)at.setValue(U,"sunShadowMap",on.state.sunShadowMap,Be);if(on.state.directionalShadowMap.length>0)at.setValue(U,"directionalShadowMap",on.state.directionalShadowMap,Be);if(on.state.spotShadowMap.length>0)at.setValue(U,"spotShadowMap",on.state.spotShadowMap,Be);if(on.state.pointShadowMap.length>0)at.setValue(U,"pointShadowMap",on.state.pointShadowMap,Be)}if(V.isSkinnedMesh){at.setOptional(U,V,"bindMatrix"),at.setOptional(U,V,"bindMatrixInverse");let St=V.skeleton;if(St){if(St.boneTexture===null)St.computeBoneTexture();at.setValue(U,"boneTexture",St.boneTexture,Be)}}if(V.isBatchedMesh){if(at.setOptional(U,V,"batchingTexture"),at.setValue(U,"batchingTexture",V._matricesTexture,Be),at.setOptional(U,V,"batchingIdTexture"),at.setValue(U,"batchingIdTexture",V._indirectTexture,Be),at.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null)at.setValue(U,"batchingColorTexture",V._colorsTexture,Be)}let Rn=X.morphAttributes;if(Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)Fe.update(V,X,Kt);if(vi||Re.receiveShadow!==V.receiveShadow)Re.receiveShadow=V.receiveShadow,at.setValue(U,"receiveShadow",V.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&D.environment!==null)Vt.envMapIntensity.value=D.environmentIntensity;if(Vt.dfgLUT!==void 0)Vt.dfgLUT.value=X_();if(vi){if(at.setValue(U,"toneMappingExposure",R.toneMappingExposure),Re.needsLights)$f(Vt,ki);if(de&&G.fog===!0)j.refreshFogUniforms(Vt,de);if(j.refreshMaterialUniforms(Vt,G,Pe,Ue,T.state.transmissionRenderTarget[w.id]),Re.needsLights&&Re.numLightProbeGrids>0){let St=v,zt=0;for(let zn of T.state.lightProbeGridArray){if(zn.texture===null)continue;St.textures[zt]=zn.texture,St.min[zt]=zn.boundingBox.min,St.max[zt]=zn.boundingBox.max,St.resolution[zt]=zn.resolution,St.intensity[zt]=zn.intensity,zt++}for(let zn in St)St[zn].length=zt;Vt.probesSH.value=St.textures,Vt.probesMin.value=St.min,Vt.probesMax.value=St.max,Vt.probesResolution.value=St.resolution,Vt.probesIntensity.value=St.intensity}Sr.upload(U,_h(Re),Vt,Be)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)Sr.upload(U,_h(Re),Vt,Be),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)at.setValue(U,"center",V.center);if(at.setValue(U,"modelViewMatrix",V.modelViewMatrix),at.setValue(U,"normalMatrix",V.normalMatrix),at.setValue(U,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){let St=G.uniformsGroups;for(let zt=0,zn=St.length;zt<zn;zt++){let Mh=St[zt];me.update(Mh,Kt),me.bind(Mh,Kt)}}return Kt}function $f(w,D){w.ambientLightColor.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Kf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,D,X){let G=Ne.get(w);if(G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;Ne.get(w.texture).__webglTexture=D,Ne.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){let X=Ne.get(w);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,X=0){H=w,Z=D,Q=X;let G=null,V=!1,de=!1;if(w){let fe=Ne.get(w);if(fe.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(U.FRAMEBUFFER,fe.__webglFramebuffer),Y.copy(w.viewport),Me.copy(w.scissor),be=w.scissorTest,te.viewport(Y),te.scissor(Me),te.setScissorTest(be),ne=-1;return}else if(fe.__webglFramebuffer===void 0)Be.setupRenderTarget(w);else if(fe.__hasExternalTextures)Be.rebindTextures(w,Ne.get(w.texture).__webglTexture,Ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ge=w.depthTexture;if(fe.__boundDepthTexture!==Ge){if(Ge!==null&&Ne.has(Ge)&&(w.width!==Ge.image.width||w.height!==Ge.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(w)}}let ye=w.texture;if(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)de=!0;let Oe=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Oe[D]))G=Oe[D][X];else G=Oe[D];V=!0}else if(w.samples>0&&Be.useMultisampledRTT(w)===!1)G=Ne.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Oe))G=Oe[X];else G=Oe;Y.copy(w.viewport),Me.copy(w.scissor),be=w.scissorTest}else Y.copy(Ze).multiplyScalar(Pe).round(),Me.copy(We).multiplyScalar(Pe).round(),be=ft;if(X!==0)G=W;if(te.bindFramebuffer(U.FRAMEBUFFER,G))te.drawBuffers(w,G);if(te.viewport(Y),te.scissor(Me),te.setScissorTest(be),V){let fe=Ne.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,fe.__webglTexture,X)}else if(de){let fe=D;for(let ye=0;ye<w.textures.length;ye++){let Oe=Ne.get(w.textures[ye]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ye,Oe.__webglTexture,X,fe)}}else if(w!==null&&X!==0){let fe=Ne.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,fe.__webglTexture,X)}ne=-1};function yh(w){let D=Ne.get(w);if(D.__readFormat!==w.format||D.__readType!==w.type)D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=pe.textureFormatReadable(w.format),D.__typeReadable=pe.textureTypeReadable(w.type);return D}if(this.readRenderTargetPixels=function(w,D,X,G,V,de,Ae,fe=0){if(!(w&&w.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0)ye=ye[Ae];if(Array.isArray(ye))ye=ye[0];if(ye){let Oe=te.getBoundFramebuffer(U.READ_FRAMEBUFFER);te.bindFramebuffer(U.READ_FRAMEBUFFER,ye);try{let Ge=w.textures[fe],{format:tt,type:Le}=Ge;if(w.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+fe);let et=yh(Ge);if(et.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=w.width-G&&(X>=0&&X<=w.height-V))U.readPixels(D,X,G,V,ie.convert(tt),ie.convert(Le),de)}finally{te.bindFramebuffer(U.READ_FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(w,D,X,G,V,de,Ae,fe=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ae!==void 0)ye=ye[Ae];if(Array.isArray(ye))ye=ye[0];if(ye)if(D>=0&&D<=w.width-G&&(X>=0&&X<=w.height-V)){let Oe=te.getBoundFramebuffer(U.READ_FRAMEBUFFER);te.bindFramebuffer(U.READ_FRAMEBUFFER,ye);let Ge=w.textures[fe],{format:tt,type:Le}=Ge;if(w.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+fe);let et=yh(Ge);if(et.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.bufferData(U.PIXEL_PACK_BUFFER,de.byteLength,U.STREAM_READ),U.readPixels(D,X,G,V,ie.convert(tt),ie.convert(Le),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),te.bindFramebuffer(U.READ_FRAMEBUFFER,Oe);let yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await $u(U,yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,At),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,de),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(At),U.deleteSync(yt),de}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,X=0){let G=Math.pow(2,-X),V=Math.floor(w.image.width*G),de=Math.floor(w.image.height*G),Ae=D!==null?D.x:0,fe=D!==null?D.y:0;Be.setTexture2D(w,0),te.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Ae,fe,V,de),te.unbindTexture()},this.copyTextureToTexture=function(w,D,X=null,G=null,V=0,de=0){let Ae,fe,ye,Oe,Ge,tt,Le,et,At,yt=w.isCompressedTexture?w.mipmaps[de]:w.image;if(X!==null)Ae=X.max.x-X.min.x,fe=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,Oe=X.min.x,Ge=X.min.y,tt=X.isBox3?X.min.z:0;else{let at=Math.pow(2,-V);if(Ae=Math.floor(w.width*at),fe=Math.floor(w.height*at),w.isDataArrayTexture)ye=yt.depth;else if(w.isData3DTexture)ye=Math.floor(yt.depth*at);else ye=1;Oe=0,Ge=0,tt=0}if(G!==null)Le=G.x,et=G.y,At=G.z;else Le=0,et=0,At=0;let gt=ie.convert(D.format),$t=ie.convert(D.type),Re;if(D.isData3DTexture)Be.setTexture3D(D,0),Re=U.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)Be.setTexture2DArray(D,0),Re=U.TEXTURE_2D_ARRAY;else Be.setTexture2D(D,0),Re=U.TEXTURE_2D;te.activeTexture(U.TEXTURE0),te.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),te.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),te.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let on=te.getParameter(U.UNPACK_ROW_LENGTH),ht=te.getParameter(U.UNPACK_IMAGE_HEIGHT),zi=te.getParameter(U.UNPACK_SKIP_PIXELS),Kt=te.getParameter(U.UNPACK_SKIP_ROWS),Ur=te.getParameter(U.UNPACK_SKIP_IMAGES);te.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),te.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),te.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),te.pixelStorei(U.UNPACK_SKIP_ROWS,Ge),te.pixelStorei(U.UNPACK_SKIP_IMAGES,tt);let vi=w.isDataArrayTexture||w.isData3DTexture,ki=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){let at=Ne.get(w),Vt=Ne.get(D),Rn=Ne.get(at.__renderTarget),St=Ne.get(Vt.__renderTarget);te.bindFramebuffer(U.READ_FRAMEBUFFER,Rn.__webglFramebuffer),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let zt=0;zt<ye;zt++){if(vi)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.get(w).__webglTexture,V,tt+zt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ne.get(D).__webglTexture,de,At+zt);U.blitFramebuffer(Oe,Ge,Oe+Ae,Ge+fe,Le,et,Le+Ae,et+fe,U.DEPTH_BUFFER_BIT,U.NEAREST)}te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ne.has(w)){let at=Ne.get(w),Vt=Ne.get(D);te.bindFramebuffer(U.READ_FRAMEBUFFER,O),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,B);for(let Rn=0;Rn<ye;Rn++){if(vi)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,at.__webglTexture,V,tt+Rn);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,at.__webglTexture,V);if(ki)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Vt.__webglTexture,de,At+Rn);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Vt.__webglTexture,de);if(V!==0)U.blitFramebuffer(Oe,Ge,Oe+Ae,Ge+fe,Le,et,Le+Ae,et+fe,U.COLOR_BUFFER_BIT,U.NEAREST);else if(ki)U.copyTexSubImage3D(Re,de,Le,et,At+Rn,Oe,Ge,Ae,fe);else U.copyTexSubImage2D(Re,de,Le,et,Oe,Ge,Ae,fe)}te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ki)if(w.isDataTexture||w.isData3DTexture)U.texSubImage3D(Re,de,Le,et,At,Ae,fe,ye,gt,$t,yt.data);else if(D.isCompressedArrayTexture)U.compressedTexSubImage3D(Re,de,Le,et,At,yt.width,yt.height,ye,gt,yt.data);else U.texSubImage3D(Re,de,Le,et,At,Ae,fe,ye,gt,$t,yt);else if(w.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,de,Le,et,Ae,fe,gt,$t,yt.data);else if(w.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,de,Le,et,yt.width,yt.height,gt,yt.data);else U.texSubImage2D(U.TEXTURE_2D,de,Le,et,Ae,fe,gt,$t,yt);if(te.pixelStorei(U.UNPACK_ROW_LENGTH,on),te.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ht),te.pixelStorei(U.UNPACK_SKIP_PIXELS,zi),te.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),te.pixelStorei(U.UNPACK_SKIP_IMAGES,Ur),de===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)U.generateMipmap(Re);te.unbindTexture()},this.initRenderTarget=function(w){if(Ne.get(w).__webglFramebuffer===void 0)Be.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Be.setTextureCube(w,0);else if(w.isData3DTexture)Be.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Be.setTexture2DArray(w,0);else Be.setTexture2D(w,0);te.unbindTexture()},this.resetState=function(){Z=0,Q=0,H=null,te.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}var q_=(e)=>440*2**((e-69)/12);class Tc{ctx;file;pass;level;bytes;next=0;buffer;loading=!1;constructor(e,t,n,i){this.ctx=e;this.file=n;this.pass=i;this.level=new GainNode(e,{gain:0}),this.level.connect(t),this.bytes=this.download(),this.bytes.catch(()=>{})}async download(){let e=await fetch(this.file);if(!e.ok)throw Error(`${this.file}: ${e.status}`);return e.arrayBuffer()}keepPlaying(){if(!this.buffer){if(this.loading)return;this.loading=!0,this.bytes.then((t)=>this.ctx.decodeAudioData(t)).then((t)=>{this.buffer=t,this.keepPlaying()},(t)=>{console.warn("music:",t.message),setTimeout(()=>{this.bytes=this.download(),this.loading=!1},8e3)});return}if(this.next>this.ctx.currentTime+3)return;this.next=Math.max(this.next,this.ctx.currentTime+.05);let e=new AudioBufferSourceNode(this.ctx,{buffer:this.buffer});e.connect(this.level),e.start(this.next),this.next+=this.pass}}class Ac{music=!0;effects=!0;ctx;musicBus;effectBus;noise;town;summit;closeness=0;start(){if(this.ctx)return;let e=this.ctx=new AudioContext({sampleRate:32e3}),t=new DynamicsCompressorNode(e,{threshold:-14,ratio:4});t.connect(e.destination),this.noise=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let n=this.noise.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;this.musicBus=new GainNode(e,{gain:this.music?1:0}),this.effectBus=new GainNode(e,{gain:this.effects?1:0}),this.musicBus.connect(t),this.effectBus.connect(t);let i=new AudioBufferSourceNode(e,{buffer:this.noise,loop:!0}),s=new BiquadFilterNode(e,{type:"bandpass",frequency:340,Q:.6}),r=new GainNode(e,{gain:.022}),o=new OscillatorNode(e,{frequency:.07});o.connect(new GainNode(e,{gain:150})).connect(s.frequency),o.start(),i.connect(s).connect(r).connect(this.effectBus),i.start(),this.town=new Tc(e,this.musicBus,"music-box.mp3",98.18181818181819),this.blend(this.closeness),setInterval(()=>this.blend(this.closeness),1e3),document.addEventListener("visibilitychange",()=>void(document.hidden?e.suspend():e.resume()))}setMusic(e){this.music=e,this.fade(this.musicBus,e)}setEffects(e){this.effects=e,this.fade(this.effectBus,e)}footstep(e,t){if(!this.ctx||!this.effects)return;let{frequency:n,Q:i,length:s,gain:r}={snow:{frequency:1500,Q:.7,length:.17,gain:.032},stone:{frequency:620,Q:.9,length:.09,gain:.028},ice:{frequency:2700,Q:2.4,length:.1,gain:.02}}[e],o=this.ctx.currentTime;for(let[a,l]of[[0,1],[.075,.6]]){let c=new AudioBufferSourceNode(this.ctx,{buffer:this.noise,playbackRate:.8+Math.random()*.4}),h=new BiquadFilterNode(this.ctx,{type:"bandpass",frequency:n*(.85+Math.random()*.3),Q:i}),u=new GainNode(this.ctx,{gain:0}),d=o+a;u.gain.setValueAtTime(0,d),u.gain.linearRampToValueAtTime(r*l*(t?1.3:1),d+.012),u.gain.exponentialRampToValueAtTime(5e-4,d+s),c.connect(h).connect(u).connect(this.effectBus),c.start(d,Math.random()*1.5,s+.05)}}chime(){if(!this.ctx||!this.effects)return;[72,76,79,84,88].forEach((e,t)=>this.pluck(e,this.ctx.currentTime+t*.09,.05,this.effectBus))}swell(e){if(this.ctx&&this.music)this.musicBus.gain.setTargetAtTime(e?2:1,this.ctx.currentTime,1.6)}fade(e,t){if(this.ctx&&e)e.gain.setTargetAtTime(t?1:0,this.ctx.currentTime,.25)}blend(e){this.closeness=e;let t=this.ctx;if(!t||t.state!=="running")return;if(e>0)this.summit??=new Tc(t,this.musicBus,"choir.mp3",44.400000000000006);for(let[n,i]of[[this.town,1-e],[this.summit,e]]){if(!n)continue;if(i>0)n.keepPlaying();n.level.gain.setTargetAtTime(Math.sin(i*Math.PI/2),t.currentTime,.9)}}pluck(e,t,n,i){for(let[s,r,o]of[[1,1,1.9],[2.01,.3,.9],[5.4,.1,.25]]){let a=new OscillatorNode(this.ctx,{frequency:q_(e)*s}),l=new GainNode(this.ctx,{gain:0});l.gain.setValueAtTime(0,t),l.gain.linearRampToValueAtTime(n*r,t+.006),l.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(l).connect(i),a.start(t),a.stop(t+o+.05)}}}function Pi(e){let t=e>>>0;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var It=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),Ct=(e,t,n)=>e+(t-e)*n,Ye=(e,t,n)=>{let i=It((n-e)/(t-e));return i*i*(3-2*i)};function fi(e,t){let n=Math.imul(e,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function ze(e,t,n=0){let i=Math.floor(e),s=Math.floor(t),r=e-i,o=t-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=(x)=>n>0?(x%n+n)%n:x,h=c(i),u=c(i+1),d=c(s),f=c(s+1);return Ct(Ct(fi(h,d),fi(u,d),a),Ct(fi(h,f),fi(u,f),a),l)}function Rc(e,t){let n=Math.floor(e),i=Math.floor(t),s=1;for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)s=Math.min(s,Math.hypot(n+o+fi(n+o+71,i+r)-e,i+r+fi(n+o,i+r+113)-t));return 1-s**1.7}function qd(){let t=new Uint8Array(262144),n=(r,o,a,l,c)=>{let h=0,u=.5,d=0;for(let f=0,x=a;f<l;f++,x*=2)h+=u*ze(r/256*x+c*x,o/256*x,x),d+=u,u*=.5;return h/d},i=(r,o)=>{let a=0;for(let[l,c]of[[6,.56],[13,.28],[29,.16]]){let h=r/256*l,u=o/256*l,d=Math.floor(h),f=Math.floor(u),x=2;for(let _=-1;_<=1;_++)for(let m=-1;m<=1;m++){let p=(d+m+l)%l,y=(f+_+l)%l;x=Math.min(x,Math.hypot(d+m+fi(p+l*7,y)-h,f+_+fi(p,y+l*11)-u))}a+=c*(1-It(x)**1.5)}return It((a-.25)/.72)};for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=(r*256+o)*4;t[a]=n(o,r,4,5,0)*255,t[a+1]=n(o,r,16,4,3)*255,t[a+2]=fi(o+911,r+357)*255,t[a+3]=i(o,r)*255}let s=new Fs(t,256,256);return s.wrapS=s.wrapT=Ds,s.magFilter=mn,s.minFilter=Ai,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var Ho=52;class Cc{surface;yaw=0;pitch=0;enabled=!1;stir=0;keys=new Set;stick={id:-1,x0:0,y0:0,x:0,y:0};look={id:-1,x:0,y:0};base=document.querySelector("#stick");knob=document.querySelector("#stick i");constructor(e){this.surface=e;addEventListener("keydown",(t)=>{if(!this.enabled||t.ctrlKey||t.metaKey||t.altKey)return;if(this.keys.add(t.code),!t.repeat)this.stir++;if(t.code.startsWith("Arrow")||t.code==="Space"&&!(t.target instanceof HTMLButtonElement))t.preventDefault()}),addEventListener("keyup",(t)=>this.keys.delete(t.code)),addEventListener("blur",()=>this.release()),e.addEventListener("pointerdown",(t)=>this.down(t)),addEventListener("pointermove",(t)=>this.move(t));for(let t of["pointerup","pointercancel"])addEventListener(t,(n)=>this.up(n));e.addEventListener("contextmenu",(t)=>t.preventDefault()),document.addEventListener("mousemove",(t)=>{if(document.pointerLockElement===e)this.turn(t.movementX,t.movementY,.0021)})}async lock(){try{await this.surface.requestPointerLock()}catch(e){console.info("pointer lock:",String(e))}}walk(){let e=(...r)=>r.some((o)=>this.keys.has(o))?1:0,t=e("KeyD","ArrowRight")-e("KeyA","ArrowLeft"),n=e("KeyW","ArrowUp")-e("KeyS","ArrowDown"),i=e("ShiftLeft","ShiftRight")===1;if(this.stick.id!==-1)t=this.stick.x,n=-this.stick.y,i=Math.hypot(t,n)>.96;let s=Math.max(1,Math.hypot(t,n));return{x:t/s,y:n/s,run:i}}turn(e,t,n){this.stir+=(Math.abs(e)+Math.abs(t))*n,this.yaw-=It(e,-160,160)*n,this.pitch=It(this.pitch-It(t,-160,160)*n,-1.35,1.45)}down(e){if(!this.enabled)return;if(e.pointerType==="mouse"){if(document.pointerLockElement===this.surface)return;this.lock()}else if(e.clientX<innerWidth*.45&&this.stick.id===-1){this.stir++,Object.assign(this.stick,{id:e.pointerId,x0:e.clientX,y0:e.clientY,x:0,y:0}),this.drawStick(!0);return}if(this.look.id!==-1)return;Object.assign(this.look,{id:e.pointerId,x:e.clientX,y:e.clientY})}move(e){if(e.pointerId===this.stick.id){let t=(e.clientX-this.stick.x0)/Ho,n=(e.clientY-this.stick.y0)/Ho,i=Math.max(1,Math.hypot(t,n));this.stick.x=t/i,this.stick.y=n/i,this.drawStick(!0)}else if(e.pointerId===this.look.id&&document.pointerLockElement!==this.surface)this.turn(e.clientX-this.look.x,e.clientY-this.look.y,e.pointerType==="mouse"?.0035:.0056),this.look.x=e.clientX,this.look.y=e.clientY}up(e){if(e.pointerId===this.stick.id)this.stick.id=-1,this.drawStick(!1);if(e.pointerId===this.look.id)this.look.id=-1}release(){this.keys.clear(),this.stick.id=-1,this.look.id=-1,this.drawStick(!1)}drawStick(e){this.base.classList.toggle("active",e),this.base.style.left=e?`${this.stick.x0}px`:"",this.base.style.top=e?`${this.stick.y0}px`:"",this.knob.style.transform=e?`translate(${this.stick.x*Ho}px, ${this.stick.y*Ho}px)`:""}}var I={plaster:0,snow:1,wood:2,window:3,ice:4,chrome:5,stone:6,foliage:7,glow:8,candy:9,far:10},Ie={twinkle:0,chase:1,ball:2,tree:3,lantern:4,far:5,farChase:6},Te=[[1,.22,.025],[1,.27,.035],[1,.17,.015],[1,.36,.08]],_t=[[1,.08,.4],[.1,.28,1],[1,.3,.05],[.48,.1,1],[.06,.85,.3],[1,.1,.28]],bt=[[.35,.75,1],[.6,.85,1],[.3,.55,1]],C=(e,t,n)=>new L(e,t,n);class pi{landmark;pos=[];nor=[];col=[];uv=[];info=[];idx=[];fineIdx=[];trim=!1;bPos=[];bCol=[];bInfo=[];bBob=[];lights=[];rnd;stack=[];bob=[0,0];constructor(e,t=!1){this.landmark=t;this.rnd=Pi(e)}within(e,t){this.stack.push(e instanceof Ce?(n)=>void n.applyMatrix4(e):e),t(),this.stack.pop()}fine(e){let t=this.trim;this.trim=!0,e(),this.trim=t}floating(e,t,n){this.bob=[e,t],n(),this.bob=[0,0]}toWorld(e){for(let t=this.stack.length-1;t>=0;t--)this.stack[t](e);return e}mesh(e,t,n,i=0){let s=e.getAttribute("position"),r=e.getAttribute("uv"),o=C(0,0,0);for(let h=0;h<s.count;h++)this.toWorld(o.fromBufferAttribute(s,h)),s.setXYZ(h,o.x,o.y,o.z);e.computeVertexNormals();let a=e.getAttribute("normal"),l=this.pos.length/3;for(let h=0;h<s.count;h++)this.pos.push(s.getX(h),s.getY(h),s.getZ(h)),this.nor.push(a.getX(h),a.getY(h),a.getZ(h)),this.col.push(t[0],t[1],t[2]),this.uv.push(r?r.getX(h):0,r?r.getY(h):0),this.info.push(n,this.bob[0],this.bob[1],i);e.computeBoundingSphere();let c=this.trim||e.boundingSphere.radius<.62?this.fineIdx:this.idx;if(e.index)for(let h=0;h<e.index.count;h++)c.push(l+e.index.getX(h));else for(let h=0;h<s.count;h++)c.push(l+h);e.dispose()}box(e,t,n,i,s,r,o,a,l=1.3){let c=(u)=>Math.max(1,Math.min(10,Math.round(u/l))),h=new Zn(e,t,n,c(e),c(t),c(n));h.translate(i,s+t/2,r),this.mesh(h,o,a)}sheet(e,t,n,i,s,r=0){let o=[],a=[],l=[];for(let h=0;h<=t;h++)for(let u=0;u<=e;u++)o.push(...n(u/e,h/t)),a.push(u/e,h/t);for(let h=0;h<t;h++)for(let u=0;u<e;u++){let d=h*(e+1)+u,f=d+e+1;l.push(d,d+1,f,d+1,f+1,f)}let c=new mt;c.setAttribute("position",new st(o,3)),c.setAttribute("uv",new st(a,2)),c.setIndex(l),this.mesh(c,i,s,r)}ball(e,t,n,i,s,r,o=12,a=1){let l=new nn(e,o,Math.round(o*.7));l.scale(1,a,1),l.translate(t,n,i),this.mesh(l,s,r)}tube(e,t,n,i,s=6,r=e.length*3){this.mesh(new Jn(new di(e),r,t,s),n,i)}rod(e,t,n,i,s,r=4){this.mesh(new Jn(new xr(e,t),Math.max(1,Math.round(e.distanceTo(t)/1.5)),n,r),i,s)}bulb(e,t,n,i=Ie.twinkle,s=this.rnd(),r=1){let o=this.toWorld(e.clone());if(this.bPos.push(o.x,o.y,o.z),this.bCol.push(t[0],t[1],t[2]),this.bInfo.push(n,s,i),this.bBob.push(this.bob[0],this.bob[1]),r>0)this.pushLight(o,t,n*r)}light(e,t,n){this.pushLight(this.toWorld(e.clone()),t,n)}pushLight(e,t,n){this.lights.push(e.x,e.y,e.z,t[0]*n,t[1]*n,t[2]*n)}pick(e){return e[Math.floor(this.rnd()*e.length)]}garland(e,t={}){let{density:n=9,spread:i=.13,size:s=.08,colors:r=Te,leafy:o=!0,kind:a=Ie.twinkle}=t,l=new di(e,!1,"centripetal"),c=l.getLength();if(o)this.fine(()=>this.mesh(new Jn(l,Math.max(2,Math.round(c/.7)),i*.75,4),[.012,.03,.028],I.foliage));let h=Math.round(c*n);for(let u=0;u<h;u++){let d=(u+this.rnd()*.8)/h,f=l.getPoint(Math.min(1,d)),x=this.rnd()*Math.PI*2,_=i*(.75+this.rnd()*.6);f.add(C(Math.cos(x)*_,Math.sin(x)*_,Math.abs(Math.sin(x*1.7))*_));let m=this.rnd()<.05?1.9:1;this.bulb(f,this.pick(r),s*(.75+this.rnd()*.5)*m,a,a===Ie.chase?d:this.rnd())}}wire(e,t,n,i={}){let{density:s=4,size:r=.135,colors:o=Te,drops:a=!1}=i,l=(u)=>e.clone().lerp(t,u).add(C(0,-n*4*u*(1-u),0)),c=e.distanceTo(t);this.mesh(new Jn(new di([0,.17,.33,.5,.67,.83,1].map(l)),14,.02,3),[.01,.01,.015],I.wood);let h=Math.round(c*s);for(let u=0;u<=h;u++){let d=l(u/h);if(d.y-=.09,this.bulb(d,this.pick(o),r),a&&u%4===2){let f=2+Math.floor(this.rnd()*3);for(let x=1;x<=f;x++)this.bulb(d.clone().add(C(0,-.2*x,0)),this.pick(o),r*.55)}}}}var wn={x:0,z:-140,r:19},Jd={x:16,z:-161},mi={z:-280,rx:62,rz:67},cn={from:-210,to:-350,height:14,half:2.5},rs={y:78,z:-284},Ii={x:0,y:97,z:-284,yaw:Math.PI-.3,scale:1.06},it={y:16,z:-392,r:26},Er={y:-16,z:-548,h:98,r:34},dt={x:0,z:-500,r:26,half:2,base:14.4},Xe={x:-6.4,y:88,z:-473,r:8.6},Yd={x:.8,z:7},Zt=[{name:"전구 거리",x:Yd.x,z:Yd.z,yaw:.16,pitch:.23},{name:"광장의 큰 트리",x:0,z:-112,yaw:-.08,pitch:.34},{name:"떠오른 집들",x:0,z:-166,yaw:.1,pitch:.28},{name:"거꾸로 매달린 마을",x:0,z:-262,yaw:0,pitch:.62},{name:"장식볼 속 마을",x:0,z:-357,yaw:0,pitch:.28},{name:"끝없는 설원",x:17,z:-446,yaw:-Math.PI/2+.12,pitch:.24},{name:"빛의 나무",x:0,z:-467,yaw:0,pitch:.34},{name:"꿈의 꼭대기",x:Xe.x+1.6,z:Xe.z+7.3,yaw:.3,pitch:.12}];function Ot(e){return e<0&&e>-120?-3.6*Math.sin(-e/120*Math.PI)*Ye(0,40,-e):0}function Li(e,t){let n=Math.hypot(e/mi.rx,(t-mi.z)/mi.rz);return 1-Ye(.94,1,n+(ze(e*.12,t*.12)-.5)*.06)}function Ni(e,t){let n=Math.abs(e-Ot(t))+(ze(e*.5,t*.3)-.5)*.9,i=t>-124?4.1:2.4,s=t>-432?1-Ye(i-.7,i+.7,n):0,r=1-Ye(wn.r-3,wn.r,Math.hypot(e-wn.x,t-wn.z));return Math.max(s,r,Li(e,t))}function os(e,t){return Ye(-372,-418,t)*Ye(12,34,e)}function je(e,t){let n=Ni(e,t),i=Math.abs(e-Ot(t)),s=Ye(-150,-175,t),r=.12+.2*Ye(4,6,i)+(ze(e*.55,t*.55)-.4)*.3+ze(e*.09+5,t*.09)*2.4*s*Ye(3,16,i),o=1-Ye(it.r-8,it.r+4,Math.hypot(e,t-it.z)),a=Ye(-200,-225,t)*(1-Ye(-335,-355,t)),l=Ct(27,64,a),c=os(e,t),h=(1-c)*Ye(l,l+52,Math.abs(e))*(10+ze(e*.035,t*.035)*23+ze(e*.09+7,t*.09)*7+ze(e*.24,t*.24+4)*2.2+ze(e*.6,t*.6)*.5),u=Ye(34,70,t)*(10+ze(e*.05,t*.05)*16),d=Ye(14,70,e),f=14*Ye(Ct(-424,-345,d),Ct(-450,-400,d),t),x=c>0?c*((ze(e*.045+9,t*.045)-.5)*2.2+Rc(e*.36,t*.36)*.8+Rc(e*.95,t*.95)*.34):0,_=-48*Ye(Ct(-486,-900,Ye(38,90,e)),Ct(-506,-950,Ye(38,90,e)),t+(ze(e*.1,3)-.5)*12);return(1-n)*(r*(1-o)+.12*o)+Math.max(h,u)+f+x+_}function as(e){let t=(e-cn.from)/(cn.to-cn.from);return t<=0||t>=1?0:cn.height*Math.sin(t*Math.PI)**1.15+.06}var br=[[14,7.6],[-112,7.6],[-122,14],[-140,21],[-160,17],[-176,24],[-214,26],[-236,40],[-280,54],[-324,40],[-346,24],[-372,26],[-412,24],[-428,13],[-478,11]];function $d(e){for(let t=1;t<br.length;t++){let[n,i]=br[t];if(e>=n){let[s,r]=br[t-1];return Ct(r,i,It((s-e)/(s-n)))}}return br[br.length-1][1]}function Y_(e){return $d(e)+60*Ye(-426,-440,e)}var Zd={max:12,min:-476},Go=Math.PI*2;function Wo(e){return{x:dt.x-Math.sin(e)*dt.r,y:Ct(dt.base,Xe.y,e/Go),z:dt.z+Math.cos(e)*dt.r}}function Kd(e,t){let n=e-dt.x,i=t-dt.z,s=(Math.atan2(-n,i)+Go)%Go;return{y:Ct(dt.base,Xe.y,s/Go),off:Math.hypot(n,i)-dt.r}}var Pc=(e,t)=>Math.hypot(e-Xe.x,t-Xe.z);function Di(e,t,n){let i=je(e,t),s=(o)=>{if(o>i&&o<=n+.8)i=o};if(Math.abs(e)<cn.half+.1)s(as(t));let r=Kd(e,t);if(Math.abs(r.off)<dt.half)s(r.y);if(Pc(e,t)<Xe.r)s(Xe.y);return i}function Qd(e,t){let n=Kd(e.x,e.z),i=Math.abs(e.y-n.y)<1.4&&Math.abs(n.off)<dt.half+1,s=e.y>Xe.y-1.2;if(s||i&&e.y>je(e.x,e.z)+.7){if(s&&Pc(e.x,e.z)<Xe.r-.7)return;if(i){let l=(dt.r+It(n.off,.5-dt.half,dt.half-.5))/(dt.r+n.off);e.x=dt.x+(e.x-dt.x)*l,e.z=dt.z+(e.z-dt.z)*l;return}let a=(Xe.r-.7)/Pc(e.x,e.z);e.x=Xe.x+(e.x-Xe.x)*a,e.z=Xe.z+(e.z-Xe.z)*a;return}e.z=It(e.z,Zd.min,Zd.max),e.x=It(e.x,Ot(e.z)-$d(e.z),Ot(e.z)+Y_(e.z));let r=as(e.z),o=cn.half-.4;if(r>.5&&e.y>r-.9&&Math.abs(t)<=cn.half)e.x=It(e.x,-o,o);else if(r>.7&&r<2.3&&Math.abs(e.x)<cn.half+.5)e.x=Math.sign(t||1)*(cn.half+.5)}var ks=`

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
`,Hs=`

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
    alb = vec3(0.02);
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
`,jd=`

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
`,ef=`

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
`,Vo=`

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
  if (kind > 5.5) pulse = 0.55 + 1.0 * pow(0.5 + 0.5 * sin(phase * 40.0 - uTime * 1.2), 2.0);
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
  vCol = aCol * uBoost * pulse * mix(keep * keep, keep * 1.15, uReveal) * haze * clip;
}
`,Xo=`
precision highp float;
varying vec3 vCol;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  if (d > 1.0) discard;
  float fade = 1.0 - d;
  float core = smoothstep(0.34, 0.12, d);
  float halo = fade * fade * exp(-d * 3.6);
  vec3 c = vCol * vec3(1.0, 0.80, 0.55) * halo * 0.80 + (vCol * 1.8 + vec3(0.30, 0.20, 0.06) * dot(vCol, vec3(0.5))) * core;
  gl_FragColor = vec4(c, 1.0);
}
`,tf=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,qo=`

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
    vec3 a = vec3(0.0);
    for (int i = 0; i < AURORA_STEPS; i++) {
      float t = float(i) / float(AURORA_STEPS);
      vec2 p = d.xz / (d.y + 0.22) * (0.75 + t * 0.55);
      float fold = texture2D(uNoise, p * 0.085 + vec2(uTime * 0.0016, 0.13)).r;
      float ray = texture2D(uNoise, vec2(p.x * 0.42 + fold * 1.6 + uTime * 0.004, 0.31)).a;
      float band = smoothstep(0.050, 0.0, abs(fold - 0.52));
      vec3 tint = mix(vec3(0.05, 0.95, 0.42), vec3(0.42, 0.12, 0.95), smoothstep(0.1, 0.95, t));
      a += tint * band * (0.10 + 1.5 * smoothstep(0.35, 0.75, ray)) * (1.0 - t) * (1.0 - t);
    }
    c += a / float(AURORA_STEPS) * 0.85 * uAurora * smoothstep(0.03, 0.30, d.y) * (1.0 - 0.75 * pow(m, 5.0));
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
`,nf=`
varying vec3 vPos;
varying vec3 vNor;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPos = w.xyz;
  vNor = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,sf=`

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
`,rf=`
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
`,of=`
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
`,af=`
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
`,lf=`
precision highp float;
varying vec3 vCol;
void main() {
  vec2 q = abs(gl_PointCoord - 0.5) * 2.0;
  float d = length(q);
  float cross = max(0.0, 1.0 - q.x * 7.0) * (1.0 - q.y) + max(0.0, 1.0 - q.y * 7.0) * (1.0 - q.x);
  gl_FragColor = vec4(vCol * (smoothstep(0.55, 0.0, d) + cross * 0.8), 1.0);
}
`,cf=`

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
`,hf=`
precision highp float;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(vec3(0.42, 0.56, 0.86) * smoothstep(1.0, 0.1, d) * vAlpha * 0.75, 1.0);
}
`,Yo=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,uf=`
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
`,df=`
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
`,ff=`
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
`,pf=`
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
`;class wr{count;points;geometry=new mt;at;born;next=0;due=0;constructor(e,t,n,i){this.count=t;this.at=new Float32Array(t*3),this.born=new Float32Array(t).fill(-999),this.geometry.setAttribute("position",new Ut(this.at,3)),this.geometry.setAttribute("aBorn",new Ut(this.born,1)),this.geometry.setAttribute("aSeed",new Ut(Float32Array.from({length:t},()=>Math.random()),1)),this.points=new Fn(this.geometry,new wt({vertexShader:af,fragmentShader:lf,uniforms:{...e,uLife:{value:n},uSize:{value:i}},transparent:!0,depthWrite:!1,blending:wi,blendSrc:Nn,blendDst:Nn})),this.points.frustumCulled=!1}shed(e,t,n,i,s,r){this.due+=t*n;let o=Math.floor(this.due);this.due-=o;for(let a=0;a<o;a++){let l=this.next++%this.count,c=Math.random();for(let[h,u]of["x","y","z"].entries())this.at[l*3+h]=i[u]+(s[u]-i[u])*c+(Math.random()-.5)*r;this.born[l]=e}this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aBorn").needsUpdate=!0}}var Zo=(e,t,n)=>e+500+(t+200)*1e3+(n+800)*1e6;class Ic{buckets=new Map;constructor(e){let t=new Map;for(let n of e)for(let i=0;i<n.length;i+=6){let s=n[i+3]+n[i+4]+n[i+5],r=Zo(Math.floor(n[i]/2),Math.floor(n[i+1]/2),Math.floor(n[i+2]/2)),o=t.get(r);if(!o)t.set(r,o=[0,0,0,0,0,0,0]);o[0]+=n[i]*s,o[1]+=n[i+1]*s,o[2]+=n[i+2]*s,o[3]+=n[i+3],o[4]+=n[i+4],o[5]+=n[i+5],o[6]+=s}for(let n of t.values()){let i=n[0]/n[6],s=n[1]/n[6],r=n[2]/n[6],o=Zo(Math.floor(i/8),Math.floor(s/8),Math.floor(r/8)),a=this.buckets.get(o);if(!a)this.buckets.set(o,a=[]);a.push(i,s,r,n[3],n[4],n[5])}}bake(e,t){let n=new Float32Array(e.length),i=[],s=NaN;for(let r=0;r<e.length;r+=3){let o=e[r],a=e[r+1],l=e[r+2],c=Math.floor(o/8),h=Math.floor(a/8),u=Math.floor(l/8),d=Zo(c,h,u);if(d!==s){s=d,i.length=0;for(let p=-1;p<=1;p++)for(let y=-1;y<=1;y++)for(let v=-1;v<=1;v++){let E=this.buckets.get(Zo(c+p,h+y,u+v));if(E)i.push(E)}}let f=0,x=0,_=0;for(let p of i)for(let y=0;y<p.length;y+=6){let v=p[y]-o,E=p[y+1]-a,T=p[y+2]-l,S=v*v+E*E+T*T;if(S>64)continue;let g=(v*t[r]+E*t[r+1]+T*t[r+2])/Math.sqrt(S+.01),M=1-S/64,R=(.25+.75*Math.max(0,g))*M*M/(.9+S);f+=p[y+3]*R,x+=p[y+4]*R,_+=p[y+5]*R}let m=.15/(1+.22*f);n[r]=f*m,n[r+1]=x*m,n[r+2]=_*m}return n}}var Nc=[.62,.72,.95],gi=[.5,.018,.02],Tr=[.95,.52,.12],Z_=[[gi,Tr],[[.03,.2,.09],gi],[[.05,.09,.36],[.75,.8,.95]],[Tr,gi],[[.65,.7,.85],gi],[[.24,.04,.26],Tr]];function Dc(e,t,n,i,s){for(let r=0;r<5;r++)e.mesh(new Ht(s*.26,s,4).translate(0,s*.5,0).rotateZ(r*Math.PI*2/5).translate(t,n,i),[1,.62,.22],I.glow);e.bulb(C(t,n,i+s*.2),[1,.66,.28],s*1.8,Ie.twinkle,.5,.4)}function ls(e,t,n,i,s,r){let[o,a]=e.pick(Z_),l=s*(.55+e.rnd()*.6);e.within(new Ce().makeRotationY(r).setPosition(t,n,i),()=>{e.box(s,l,s,0,0,0,o,I.plaster,9),e.box(s*1.05,l*.16,s*1.05,0,l*.9,0,o,I.plaster,9),e.box(s*1.07,l*1.07,s*.16,0,0,0,a,I.plaster,9),e.box(s*.16,l*1.07,s*1.07,0,0,0,a,I.plaster,9),gf(e,0,l*1.12,0,s*.3,a)})}function gf(e,t,n,i,s,r){for(let o of[-1,1])e.mesh(new Xt(s*.62,s*.2,5,10).scale(1,.62,1).rotateZ(o*.35).translate(t+o*s*.72,n+s*.2,i),r,I.plaster),e.rod(C(t,n,i),C(t+o*s*.9,n-s*1.15,i),s*.13,r,I.plaster);e.ball(s*.27,t,n+s*.1,i,r,I.plaster,6)}function xf(e,t,n,i,s){let r=e.pick([gi,gi,[.03,.2,.09]]);e.tube([C(t,n-.1*s,i),C(t,n-.55*s,i),C(t+.05*s,n-.85*s,i),C(t+.38*s,n-.98*s,i)],.15*s,r,I.plaster,8,12),e.ball(.16*s,t+.38*s,n-.98*s,i,Nc,I.plaster,8),e.mesh(new Ft(.2*s,.2*s,.2*s,10).translate(t,n-.1*s,i),Nc,I.snow)}function _f(e,t,n,i,s){e.mesh(new Xt(s,s*.24,7,22).translate(t,n,i),[.018,.075,.04],I.foliage);for(let r=0;r<26;r++){let o=r/26*Math.PI*2,a=s*(.9+.2*(r%2));if(r%4===0)e.ball(s*.1,t+Math.cos(o)*s,n+Math.sin(o)*s,i+s*.24,gi,I.chrome,7);e.bulb(C(t+Math.cos(o)*a,n+Math.sin(o)*a,i+s*.25),e.pick(Te),.08)}gf(e,t,n-s,i+s*.3,s*.42,gi)}function vf(e,t,n,i,s){let r=s*.34,o=12,a=(l)=>r*(1-l)**.95+.22;e.rod(C(t,n,i),C(t,n+s*.95,i),s*.02,[.05,.03,.025],I.wood,8);for(let l=0;l<12;l++){let c=l/12,h=a(c),u=n+s*(.09+c*.85),d=s*.17*(1-c*.35),f=Math.round(24-c*13),x=(p,y,v)=>(E,T)=>{let S=p+(y-p)*T,g=-E*Math.PI*2+l*.7,M=Math.sin(E*Math.PI*2*f),R=h*(1-S)*(1+.11*M*(1-S)+.12*(ze(E*40,l*3)-.5));return[t+Math.cos(g)*R,u+v+d*S**.8-.05*h*M*(1-S)-.1*h*(1-S)**3,i+Math.sin(g)*R]};e.sheet(f*6,4,x(0,1,0),[.022,.125,.062],I.foliage),e.sheet(f*6,1,x(.01,.065+.03*(l%2),.06),Nc,I.snow);let _=Array.from({length:f*2+1},(p,y)=>{let v=y/(f*2)*Math.PI*2;return C(t+Math.cos(v)*h*1.03,u-.07*h+(y%2?-.26:.12),i+Math.sin(v)*h*1.03)});e.garland(_,{density:5.6,spread:.07,size:.13,leafy:!1,colors:[...Te,Te[3],bt[1]]});let m=Math.round(24*(1-c)+4);for(let p=0;p<m;p++){let y=(p+e.rnd()*.5)/m*Math.PI*2,v=e.rnd()*.3,E=e.pick([[.85,.03,.03],[.85,.03,.03],Tr,Tr,[.75,.8,.95],[.06,.2,.7]]);e.ball(.24+e.rnd()*.2,t+Math.cos(y)*h*(1.02-v),u+d*v-.22,i+Math.sin(y)*h*(1.02-v),E,I.chrome,9)}}e.sheet(190,1,(l,c)=>{let h=l*Math.PI*2*5.2,u=a(.03+l*.85)+.22;return[t+Math.cos(h)*u,n+s*(.1+l*.78)+c*.42+.12*Math.sin(l*190),i+Math.sin(h)*u]},[.8,.04,.035],I.plaster),Dc(e,t,n+s*1.02,i,s*.07),e.mesh(new Ft(r*.6,r*.86,.35,36).translate(t,n+.15,i),gi,I.plaster);for(let l=0;l<34;l++){let c=l/34*Math.PI*2+e.rnd()*.15,h=r*(.62+.36*(l%3)*.5);ls(e,t+Math.cos(c)*h,n+.1,i+Math.sin(c)*h,.6+e.rnd()*.65,e.rnd()*3)}}var Lc={M:{w:1.95,strokes:[[[-.1,.1],[.15,0],[.4,.8],[.62,2],[.75,1.2],[.95,.1],[1.2,1],[1.5,2],[1.55,1],[1.7,.1],[1.98,.1]]]},C:{w:1.42,strokes:[[[1.35,1.6],[1.1,2],[.6,1.85],[.2,1.1],[.3,.3],[.8,-.02],[1.2,.05],[1.45,.12]]]},e:{w:.8,strokes:[[[0,.1],[.35,.35],[.62,.7],[.45,1],[.18,.8],[.15,.35],[.4,0],[.8,.12]]]},r:{w:.95,strokes:[[[0,.1],[.25,.6],[.32,1.05],[.42,.86],[.7,.88],[.66,.5],[.7,.06],[.96,.12]]]},y:{w:1,strokes:[[[0,.1],[.2,.95],[.22,.4],[.42,.05],[.7,.3],[.85,.95],[.76,0],[.5,-.85],[.15,-.8],[.35,-.3],[1.05,.2]]]},h:{w:1.15,strokes:[[[0,.1],[.4,1.1],[.55,1.95],[.32,1.9],[.24,1],[.22,0]],[[.22,0],[.35,.75],[.62,1],[.78,.7],[.78,.2],[.93,0],[1.15,.12]]]},i:{w:.62,strokes:[[[0,.1],[.25,.95],[.25,.3],[.38,0],[.62,.12]],[[.3,1.42],[.34,1.46]]]},s:{w:.92,strokes:[[[0,.1],[.35,.6],[.5,1.08],[.55,.65],[.7,.25],[.45,0],[.12,.1]],[[.45,0],[.92,.12]]]},t:{w:.75,strokes:[[[0,.1],[.35,1],[.42,1.7],[.36,.6],[.45,.03],[.75,.12]],[[.1,1.22],[.7,1.32]]]},m:{w:1.5,strokes:[[[0,.1],[.2,.98],[.2,0]],[[.2,0],[.32,.75],[.5,1],[.64,.7],[.62,0]],[[.62,0],[.75,.75],[.94,1],[1.08,.7],[1.08,.2],[1.22,0],[1.5,.12]]]},a:{w:1.15,strokes:[[[0,.1],[.14,.35]],[[.76,.85],[.45,1],[.15,.6],[.25,.08],[.55,.1],[.78,.85],[.8,.25],[.93,0],[1.15,.12]]]}};function Uc(e,t,n,i,s,r){let o=[...t].reduce((l,c)=>l+Lc[c].w,0),a=n-o*r/2;for(let l of t){for(let c of Lc[l].strokes){let h=c.map(([u,d])=>C(a+u*r,i+d*r,s));e.mesh(new Jn(new di(h,!1,"centripetal"),h.length*4,.075,4),[1,.5,.16],I.glow),e.garland(h,{density:5.5,spread:.02,size:.3,leafy:!1,colors:[[1,.5,.17],[1,.58,.24]]})}a+=Lc[l].w*r}}var vn=[.62,.72,.95],qt=[.035,.024,.024],yf=[1,.45,.13],Mf=[[.2,.05,.035],[.13,.075,.05],[.06,.075,.1],[.17,.1,.05],[.055,.09,.08],[.2,.13,.09]],Fc=(e)=>(1-Math.abs(e))**1.3,Sf=(e)=>Math.sqrt(Math.max(0,1-e*e))*.86+.14*(1-Math.abs(e));function Oc(e,t,n,i,s,r,o,a,l,c=1){let u=t+.55,d=Math.round(14*c),f=Math.max(2,Math.round(6*c)),x=(m)=>n-.25+r*o(m),_=(m)=>i-.55+(s-i+1.045)*m;e.sheet(d,f,(m,p)=>{let y=m*2-1;return[y*u,x(y),_(p)]},qt,I.wood),e.sheet(d+6,f+4,(m,p)=>{let y=m*2-1,v=(1-Math.abs(y)**9)*(1-Math.abs(p*2-1)**9),E=.75+.5*ze(y*4+i*3,p*5+t),T=Math.abs(y)>.85?(ze(p*14,t*3)-.3)*.3:0;return[y*(u+.12),x(y)+.05+.5*v*E-T*(1-v),_(p)+(p-.5)*.16]},vn,I.snow);for(let m of[-1,1])for(let p=i;p<s+.44000000000000006;p+=.42/c){let y=.18+e.rnd()**2*.75;e.mesh(new Ht(.05,y,4).rotateX(Math.PI).translate(m*(u+.06),x(m)-y/2+.03,p+e.rnd()*.2),[.35,.5,.8],I.ice)}for(let[m,p]of[[s,1],[i,-1]])e.sheet(d,3,(y,v)=>{let E=(y*2-1)*p;return[E*t,n-.25+r*o(E)*v,m]},a,I.plaster);if(l>0){let m=[];for(let p=0;p<=16;p++){let y=-1+p/8;m.push(C(y*u,x(y)-.08,s+.5225))}e.garland(m,{density:l,spread:.15});for(let p of[-1,1])e.garland([C(p*u,x(p),i-.275),C(p*u,x(p),(i+s)/2),C(p*u,x(p),s+.55)],{density:l*.6})}}function bf(e,t,n,i,s,r,o,a){let c=[],h=C(n,i-.2,s);for(let _=0;_<=18;_++){let m=_/18,p=o*m*m*m;c.push({p:h.clone(),a:p,r:Math.max(.05,t*(1.28*(1-m)**1.7+.1*(1-m)))}),h.add(C(0,Math.cos(p),Math.sin(p)).multiplyScalar(r/18))}let u=(_,m,p=0)=>{let y=Math.min(17,Math.floor(_*18)),v=_*18-y,E=c[y],T=c[y+1],S=E.r+(T.r-E.r)*v+p,g=E.a+(T.a-E.a)*v,M=Math.cos(m)*S,R=Math.sin(m)*S;return[E.p.x+(T.p.x-E.p.x)*v+M,E.p.y+(T.p.y-E.p.y)*v-Math.sin(g)*R,E.p.z+(T.p.z-E.p.z)*v+Math.cos(g)*R]};e.sheet(30,34,(_,m)=>u(m,-_*Math.PI*2,.1*ze(_*9,m*12)*(1-m)),vn,I.snow),e.sheet(18,1,(_,m)=>{let p=u(0,_*Math.PI*2,0);return[n+(p[0]-n)*m,i-.2,s+(p[2]-s)*m]},qt,I.wood);let d=[],f=[];for(let _=0;_<=70;_++)d.push(C(...u((_/70)**.8*.98,_*.42,.1)));for(let _=0;_<=24;_++)f.push(C(...u(.004,_/24*Math.PI*2,.06)));e.garland(d,{density:a*.75,kind:Ie.chase,spread:.09}),e.garland(f,{density:a});let x=c[18].p;e.bulb(x,[1,.62,.25],.75)}function Qn(e,t,n,i,s,r,o){let a=.55+e.rnd()*.75;if(e.box(t+.28,n+.28,.12,i,s-.14,r,qt,I.wood,3),e.sheet(1,2,(l,c)=>[i+(l-.5)*t,s+c*n,r+.1],[e.rnd(),e.rnd(),e.rnd()],I.window,a),e.box(t+.45,.13,.34,i,s-.25,r+.13,vn,I.snow,3),e.light(C(i,s+n*.5,r+.7),yf,.5*a*t),o>0){let l=i-t/2-.2,c=i+t/2+.2;e.garland([C(l,s-.1,r+.16),C(l,s+n*.5,r+.16),C(l,s+n+.12,r+.18),C(i,s+n+.3,r+.2),C(c,s+n+.12,r+.18),C(c,s+n*.5,r+.16),C(c,s-.1,r+.16)],{density:o,spread:.1,size:.09})}}function Bc(e,t,n,i,s){let r=[];for(let o=0;o<=12;o++){let a=o/12*Math.PI*2;r.push(C(t+Math.cos(a)*s,n+Math.sin(a)*s,i))}e.garland(r,{density:14,spread:s*.24,size:.08})}function Ef(e,t,n,i,s){e.box(.8,s,.8,t,n,i,[.1,.05,.045],I.stone),e.box(1,.35,1,t,n+s,i,vn,I.snow,.4)}function Gs(e,t){let{width:n,depth:i,floors:s,density:r}=t,o=e.pick(Mf),a=Array.from({length:s},(d,f)=>f===0?3.7:3-f*.08),c=a.reduce((d,f)=>d+f,0)+n*.8,h=e.rnd()*6,u=(d)=>{let f=Math.max(0,d.y/c),x=1+t.bulge*Math.sin(Math.min(1,f*1.25)*Math.PI),_=t.twist*f*f,m=d.x*x,p=(d.z+i/2)*x;d.x=m*Math.cos(_)+p*Math.sin(_)+t.drift*c*f*f+Math.sin(d.y*.45+h)*.16*f,d.z=-m*Math.sin(_)+p*Math.cos(_)-i/2+t.lean*c*f*f};e.within(u,()=>{let d=0;a.forEach((_,m)=>{let p=m*.42,y=n+p*.7,v=p;e.box(y,_,i+p,0,d,v-(i+p)/2,o,m===0?I.stone:I.plaster),e.box(y+.3,.26,i+p+.3,0,d+_-.2,v-(i+p)/2,qt,I.wood);for(let S of[-1,1])e.box(.3,_,.3,S*(y/2-.1),d,v,qt,I.wood);if(m===0)J_(e,y,_,v,r);else{let S=Math.max(2,Math.floor(y/2.7)),g=y/S;for(let M=0;M<S;M++){let R=(M+.5-S/2)*g;if(Qn(e,g*.5,_*.52,R,d+_*.24,v+.05,r),M>0)e.box(.17,_,.14,R-g/2,d,v+.04,qt,I.wood)}for(let M of[-1,1])e.within(new Ce().makeRotationY(M*Math.PI/2).setPosition(M*y/2,0,v-(i+p)/2),()=>{for(let R of[-.27,.27])Qn(e,1.05,_*.48,R*i,d+_*.26,.04,0);for(let R of[-.5,0,.5])e.box(.18,_,.12,R*(i+p)*.98,d,.03,qt,I.wood)});for(let M of[-1,1])e.rod(C(M*y*.48,d+.1,v+.05),C(M*(y*.48-.65),d+_-.2,v+.05),.08,qt,I.wood)}let E=Math.max(2,Math.round(y/2.6)),T=[];for(let S=0;S<=E*4;S++){let g=S/(E*4);T.push(C((g-.5)*(y+.3),d+_-.02-Math.abs(Math.sin(g*E*Math.PI))*.42,v+.3))}if(e.garland(T,{density:r*1.5,spread:.17}),m>0)e.sheet(Math.round(y),2,(S,g)=>[(S-.5)*(y+.4),d+.12+.16*Math.sin(g*Math.PI),v-.05+.5*g],vn,I.snow);d+=_});let f=(s-1)*.42,x=n+f*.7;if(t.roof==="hat"){let _=Math.min(x,i+f)*.5;e.box(x+.7,.5,i+f+.7,0,d-.05,f-(i+f)/2,vn,I.snow),e.mesh(new Ft(_*.96,_*.9,2.2,16,2).translate(0,d+1.1,f-_),o,I.plaster);for(let m of[-.8,0,.8])e.within(new Ce().makeRotationY(m).setPosition(0,0,f-_),()=>Qn(e,.8,1.1,0,d+.75,_*.93,r));bf(e,_,0,d+2.2,f-_,n*1.65,1.5+e.rnd()*.9,r)}else{let _=t.roof==="round"?Sf:Fc,m=n*(t.roof==="round"?.62:.82);Oc(e,x/2,d,-i,f,m,_,o,r*1.5),Qn(e,1.2,1.3,0,d+m*.22,f+.05,r),Bc(e,0,d+m*.22+2.1,f+.12,.42),Ef(e,x*.27,d+m*.25,-i*.5,m*.62)}})}function J_(e,t,n,i,s){let r=e.rnd()<.5?-1:1,o=r*t*.3,a=-r*t*.17;Qn(e,t*.44,1.75,a,.85,i+.06,s*1.4),e.box(1.3,2.4,.16,o,.3,i+.05,[.12,.02,.018],I.wood),e.sheet(1,1,(c,h)=>[o+(c-.5)*.75,1.4+h*.95,i+.15],[.3,.4,.5],I.window,.9),Bc(e,o,1.5,i+.22,.27);for(let c=0;c<3;c++)e.box(2.1+c*.3,.14,.45,o,.28-c*.12,i+.3+c*.35,[.5,.6,.85],I.snow,.7);let l=[];for(let c=0;c<=14;c++){let h=c/14*Math.PI;l.push(C(o-Math.cos(h)*1.05,.2+(c===0||c===14?0:1.7+Math.sin(h)*1.05),i+.32))}e.garland(l,{density:s*2.6,spread:.24});for(let c of[-1,1])e.garland([C(c*t*.48,.2,i+.25),C(c*t*.48,n*.5,i+.25),C(c*t*.48,n-.3,i+.25)],{density:s*2.4,spread:.27});e.sheet(8,3,(c,h)=>[a+(c-.5)*t*.52,3.1-h*.42+.08*Math.sin(c*Math.PI*8)*h,i+.1+h*1.05],vn,I.snow),e.garland([C(a-t*.26,2.65,i+1.15),C(a,2.6,i+1.2),C(a+t*.26,2.65,i+1.15)],{density:s*1.8});for(let c=0;c<4;c++)xf(e,a+(c-1.5)*t*.12,2.62,i+1.22,.62);for(let c of[-1,1])wf(e,o+c*1.35,2.2,i+.45,.9)}function wf(e,t,n,i,s){e.box(.3*s,.42*s,.3*s,t,n,i,yf,I.glow,3),e.mesh(new Ht(.32*s,.26*s,4).translate(t,n+.54*s,i),qt,I.wood),e.bulb(C(t,n+.2*s,i),[1,.5,.16],.85*s,Ie.twinkle,.5,2.2)}function zc(e,t,n,i,s){e.mesh(new Ft(.13,.23,.8,10).translate(t,n+.3,i),qt,I.stone),e.rod(C(t,n,i),C(t,n+6.7,i),.075,qt,I.wood,6),e.rod(C(t,n+4.5,i),C(t+s,n+4.5,i),.045,qt,I.wood),wf(e,t+s*.8,n+3.75,i,1.15);let r=[];for(let o=0;o<=28;o++)r.push(C(t+Math.cos(o*.9)*.13,n+.6+o*.13,i+Math.sin(o*.9)*.13));e.garland(r,{density:7,spread:.05,size:.085,leafy:!1}),e.sheet(2,5,(o,a)=>[t-s*(.12+o*.8),n+5.9-a*1.7,i+Math.sin(a*4+o)*.07],[.09,.015,.05],I.plaster),e.ball(.2,t,n+6.8,i,vn,I.snow,8)}function Ws(e,t){let{w:n,d:i,h:s,density:r}=t,o=t.wall??e.pick(Mf);e.box(n,s,i,0,0,0,o,I.plaster,2.5);for(let a of[-1,1])for(let l of[-1,1])e.box(.24,s,.24,a*n/2,0,l*i/2,qt,I.wood,4);for(let a=0;a<4;a++){let l=a%2===0?i:n,c=a%2===0?n:i;e.within(new Ce().makeRotationY(a*Math.PI/2),()=>{let h=l/2+.03;if(a===0){e.box(1.05,2,.12,0,0,h,[.12,.025,.02],I.wood,4),Bc(e,0,1.4,h+.12,.25),e.garland([C(-.75,.1,h+.1),C(-.72,1.7,h+.1),C(0,2.35,h+.1),C(.72,1.7,h+.1),C(.75,.1,h+.1)],{density:r*1.4});for(let u of[-1,1])Qn(e,n*.2,s*.36,u*n*.32,s*.32,h,0)}else for(let u of[-1,1])Qn(e,c*.2,s*.38,u*c*.24,s*.3,h,a===2?0:r*.5)})}Oc(e,n/2,s,-i/2,i/2,n*(t.round?.6:.85),t.round?Sf:Fc,o,r,.7),Qn(e,n*.17,n*.2,0,s+n*.12,i/2+.04,0),Ef(e,n*.25,s+n*.2,-i*.15,n*.6)}function kc(e,t){let n=[.13,.12,.17];e.box(8,9,15,0,0,-6,n,I.stone),Oc(e,4,9,-13.5,1.5,7,Fc,n,t),e.box(5,17,5,0,0,3,n,I.stone);for(let i=0;i<4;i++)e.within(new Ce().makeRotationY(i*Math.PI/2).setPosition(0,0,3),()=>{if(Qn(e,1.4,4,0,9.5,2.52,t),i!==2)Qn(e,1.1,2.6,0,4,2.52,0);e.garland([C(-2.6,16.8,2.6),C(0,16.3,2.7),C(2.6,16.8,2.6)],{density:t*1.6}),e.garland([C(2.55,.5,2.55),C(2.55,8,2.55),C(2.55,17,2.55)],{density:t})});bf(e,3,0,17,3,17,0,t)}function Lt(e,t,n,i,s,r,o=Te){e.rod(C(t,n-.2,i),C(t,n+s*.25,i),s*.03,qt,I.wood,5);for(let l=0;l<5;l++){let c=l/5,h=s*.3*(1-c*.85),u=n+s*(.12+c*.72),d=s*.3*(1-c*.25),f=e.rnd()*6,x=(_,m)=>(p,y)=>{let v=-p*Math.PI*2+f,E=1+.16*Math.sin(p*Math.PI*2*7),T=h*_*(1-y)*(1+(E-1)*(1-y));return[t+Math.cos(v)*T,u+m+d*y-(E-1)*h*.5*(1-y),i+Math.sin(v)*T]};e.sheet(16,2,x(1,0),[.012,.035,.04],I.foliage),e.sheet(16,2,x(.82,d*.13),vn,I.snow)}for(let l=0;l<r;l++){let c=(l+.5)/r,h=c*Math.PI*14+e.rnd()*.4,u=s*.3*(1-c)*1.02+.08;e.bulb(C(t+Math.cos(h)*u,n+s*(.14+c*.84),i+Math.sin(h)*u),e.pick(o),.1+s*.006)}if(r>0)e.bulb(C(t,n+s*1.12,i),[1,.7,.3],.3+s*.05)}function Ui(e,t,n,i,s,r){let o=new Ce().makeRotationY(r).scale(C(s,s,s)).setPosition(t,n,i);e.within(o,()=>{e.ball(.62,0,.5,0,vn,I.snow,18,.92),e.ball(.44,0,1.27,.02,vn,I.snow,16),e.ball(.31,0,1.86,.04,vn,I.snow,16),e.mesh(new Xt(.29,.085,6,16).rotateX(Math.PI/2).translate(0,1.6,.03),[.35,.02,.02],I.plaster),e.box(.15,.5,.05,.14,1.1,.42,[.35,.02,.02],I.plaster,3),e.mesh(new Ft(.42,.42,.05,16).translate(0,2.08,.04),qt,I.wood),e.mesh(new Ft(.26,.24,.42,16).translate(0,2.3,.04),qt,I.wood),e.mesh(new Ft(.263,.25,.09,16).translate(0,2.14,.04),[.4,.02,.02],I.plaster),e.mesh(new Ht(.055,.36,7).rotateX(Math.PI/2).translate(0,1.84,.48),[.9,.25,.03],I.plaster);for(let a of[-.11,.11])e.ball(.035,a,1.94,.32,[.005,.005,.008],I.wood,6);for(let a of[1.12,1.28,1.44])e.ball(.04,0,a,.46,[.005,.005,.008],I.wood,6);for(let a of[-1,1])e.rod(C(a*.35,1.36,0),C(a*.98,1.72,.12),.026,qt,I.wood),e.rod(C(a*.8,1.62,.09),C(a*.95,1.52,.2),.018,qt,I.wood)})}function Jo(e,t,n){let i=e.rnd()*50,s=(o)=>t*(.88+.28*ze(Math.cos(o*Math.PI*2)*2+i,Math.sin(o*Math.PI*2)*2+9));e.sheet(44,14,(o,a)=>{let l=-o*Math.PI*2,c=s(o%1)*(1-a)**.7,h=1+.3*(ze(Math.cos(l)*4+i,a*7+Math.sin(l)*4)-.5)*Math.sin(a*Math.PI);return[Math.cos(l)*c*h,-a*n*(.9+.2*h),-Math.sin(l)*c*h]},[.07,.075,.11],I.stone),e.sheet(44,8,(o,a)=>{let l=-o*Math.PI*2,c=s(o%1)*1.1*(1-a);return[Math.cos(l)*c,.45*(1-(1-a)**6)-.75*(1-a)**12+.12*ze(Math.cos(l)*c+i,Math.sin(l)*c),Math.sin(l)*c]},vn,I.snow);for(let o=0;o<16;o++){let a=e.rnd(),l=a*Math.PI*2,c=s(a)*(.75+.2*e.rnd()),h=.6+e.rnd()*1.6;e.mesh(new Ht(.12,h,5).rotateX(Math.PI).translate(Math.cos(l)*c,-.3-h/2,-Math.sin(l)*c),[.3,.5,.8],I.ice)}let r=[];for(let o=0;o<=30;o++){let a=o/30,l=a*Math.PI*2;r.push(C(Math.cos(l)*s(a%1)*1.02,.02,-Math.sin(l)*s(a%1)*1.02))}e.garland(r,{density:3.2,leafy:!1,colors:[...Te,bt[1]]})}var hn=[.62,.72,.95],An=[.36,.35,.47],Cr=[.52,.5,.62],$_=[.3,.035,.07],K_=[.1,.105,.17],Af=[.09,.035,.025],Tf=[.95,.52,.12],cs=[1,.45,.13],Q_=[.35,.5,.8],$o=[.5,.6,.88],Gc=[.13,.14,.23],xi=[{x:1.5,z:-3,r:4,h:36,roof:19,crown:!0},{x:-6.8,z:-5,r:2.9,h:29,roof:14,crown:!0},{x:9,z:-5,r:2.6,h:23.5,roof:13,flag:[.5,.03,.05]},{x:-15.5,z:-2,r:2.6,h:20,roof:12,crown:!0,flag:[.5,.03,.05]},{x:15,z:-1.5,r:2.3,h:15,roof:11},{x:-4.2,z:4,r:1.7,h:20,roof:9.5},{x:6.6,z:3.6,r:1.6,h:16.5,roof:9},{x:5.8,z:-.8,r:1.25,h:8.5,roof:7,y:24},{x:-9.9,z:-3.6,r:1.05,h:6.5,roof:5.8,y:18},{x:-19.5,z:5,r:2,h:10.5,roof:8},{x:19,z:6,r:2.3,h:9,roof:8.5,crown:!0,flag:[.7,.36,.06]},{x:2.6,z:-11.5,r:2.2,h:18,roof:11},{x:-10,z:-12,r:1.9,h:12.5,roof:9},{x:11.5,z:-12,r:2,h:13.5,roof:9.5},{x:-3.7,z:12.5,r:1.65,h:9.5,roof:7.5,flag:[.7,.36,.06]},{x:3.7,z:12.5,r:1.65,h:9.5,roof:7.5,flag:[.7,.36,.06]}],Ko=[15,10,13,11,12,9,14],Pr=(e)=>e.crown?{r:e.r*.8,eave:e.r*1.16,y:(e.y??0)+e.h+e.r*1.15}:{r:e.r*.94,eave:e.r*1.42,y:(e.y??0)+e.h},Ar=(e)=>.76*(1-e)+.24*(1-e)**5;function Tn(e,t,n,i,s,r,o,a=0){e.mesh(new ji(i.map(([l,c])=>new Se(l,c)),s).translate(t,0,n),r,o,a)}var Rr=(e,t)=>{for(let n=0;n<e;n++)t(n/e*Math.PI*2)};function Vs(e,t,n,i,s,r){let o=(a,l,c,h)=>{let u=(d)=>n+a*1.4-t*.75*Math.abs(d)**1.7;e.sheet(6,1,(d,f)=>{let x=d*2-1;return[x*(t/2+a),i-a+(u(x)+a)*f,s+l]},c,h,r)};o(0,.14,[e.rnd(),e.rnd(),e.rnd()],I.window),e.fine(()=>{o(t*.2,.07,Cr,I.plaster),e.box(t*1.6,.16,.4,0,i-.3,s+.14,hn,I.snow,3)}),e.light(C(0,i+n*.4,s+.9),cs,t*1.1)}var Qo=(e,t,n,i,s)=>e.within(new Ce().makeRotationY(i).setPosition(t,0,n),s);function Wc(e,t,n,i){e.fine(()=>{for(let s=0;s<t;s++){let[r,o,a]=n(s);Qo(e,r,o,a,()=>{e.box(.62,.85,.42,0,i,0,An,I.stone,3),e.box(.74,.2,.54,0,i+.85,0,hn,I.snow,3)})}})}function jo(e,t,n,i=1){e.fine(()=>{for(let s=0;s<t;s++){let r=n(s),o=(.35+e.rnd()**2*1.3)*i;e.mesh(new Ht(.09*i,o,4,1,!0).rotateX(Math.PI).translate(r.x,r.y-o/2,r.z),Q_,I.ice)}})}function j_(e,t){let{r:n,eave:i,y:s}=Pr(t),r=(u,d,f)=>[t.x+Math.sin(d)*(i*Ar(u)+f),s+t.roof*u,t.z+Math.cos(d)*(i*Ar(u)+f)],o=[0,.05,.12,.22,.36,.54,.76,1];Tn(e,t.x,t.z,[[n*.9,s-.1],...o.map((u)=>[i*Ar(u),s+t.roof*u])],18,$_,I.stone);let a=e.rnd()*40;e.sheet(24,6,(u,d)=>{let f=u*Math.PI*2,x=.13+.42*ze(Math.sin(f)*2.6+a,Math.cos(f)*2.6+a)**1.5,_=x+(.985-x)*d;return r(_,f,.05+.12*Math.min(1,d*5)*(1-d))},hn,I.snow),Tn(e,t.x,t.z,[[i*.93,s-.14],[i+.16,s-.04],[i+.12,s+.24],[i*Ar(.07)+.02,s+t.roof*.07+.05]],18,hn,I.snow);let l=s+t.roof,c=.5+t.r*.18;if(Tn(e,t.x,t.z,[[.1*c,l-1.1*c],[.34*c,l-.7*c],[.1*c,l-.3*c],[.42*c,l+.15*c],[.12*c,l+.6*c],[0,l+2.6*c]],8,Tf,I.chrome),e.bulb(C(t.x,l+2.7*c,t.z),[1,.62,.25],.55+t.r*.16,Ie.far,.5,0),t.flag){let u=l+2.4*c;e.rod(C(t.x,l,t.z),C(t.x,u+2.6,t.z),.07,Tf,I.chrome),e.sheet(8,2,(d,f)=>[t.x+d*3.6,u+2.5-1.7*(f*(1-d*.8)+d*.4)+.2*Math.sin(d*7),t.z+.42*Math.sin(d*6+t.x)*d],t.flag,I.plaster)}let h=Math.round(i*8);jo(e,h,(u)=>{let d=(u+e.rnd()*.5)/h*Math.PI*2;return C(t.x+Math.sin(d)*(i+.08),s-.02,t.z+Math.cos(d)*(i+.08))}),Rr(Math.round(i*6),(u)=>e.bulb(C(t.x+Math.sin(u)*(i+.2),s+.02,t.z+Math.cos(u)*(i+.2)),e.pick(Te),.2,Ie.twinkle,e.rnd(),.6))}function ev(e,t,n){let i=t.y??0,s=i+t.h,r=(d)=>t.r*(1-.08*((d-i)/t.h)),o=t.y===void 0?[[t.r*1.22,i-1],[t.r*1.18,i+.7],[t.r*1.02,i+1.8]]:[[.05,i-t.r*3.2],[t.r*.45,i-t.r*1.9],[t.r*.8,i-t.r*.8],[t.r*1.12,i],[t.r,i+.35]],a=Math.max(2,Math.round(t.h/3.2));for(let d=1;d<a;d++){let f=i+1.8+(t.h-1.8-t.r*.9)*(d/a);o.push([r(f),f])}let l=Pr(t);if(t.crown){let d=t.r*1.24;Tn(e,t.x,t.z,[...o,[r(s),s-t.r*.8],[d,s-.3],[d,s+.25]],20,An,I.stone),Tn(e,t.x,t.z,[[d+.05,s+.2],[d-.2,s+.42],[l.r,s+.46]],20,hn,I.snow),Tn(e,t.x,t.z,[[l.r,s],[l.r,s+t.r*.6],[l.r,l.y]],16,An,I.stone);let f=Math.round(d*4.4);Wc(e,f,(x)=>{let _=x/f*Math.PI*2;return[t.x+Math.sin(_)*(d-.22),t.z+Math.cos(_)*(d-.22),_]},s+.25),Rr(Math.round(d*5),(x)=>e.bulb(C(t.x+Math.sin(x)*(d+.12),s-.25,t.z+Math.cos(x)*(d+.12)),e.pick(Te),.22,Ie.twinkle,e.rnd(),.8)),Rr(8,(x)=>Qo(e,t.x,t.z,x,()=>Vs(e,t.r*.32,t.r*.62,s+t.r*.3,l.r,2.2)))}else Tn(e,t.x,t.z,[...o,[r(s),s-t.r*.7],[t.r*1.14,s-t.r*.2],[l.r,s+.1]],18,An,I.stone);for(let d=i+6;d<s-t.r*2;d+=7.5)Tn(e,t.x,t.z,[[r(d),d-.4],[r(d)+.24,d-.1],[r(d)+.2,d+.12],[r(d),d+.3]],18,hn,I.snow);let c=.42+t.r*.16,h=t.r>2.4?5:t.r>1.4?4:3,u=0;for(let d=i+(t.y===void 0?3:1.6);d<s-t.r*.9-c*2;d+=3.75)Rr(h,(f)=>Qo(e,t.x,t.z,f+u*.42,()=>Vs(e,c,c*2.1,d,r(d)*.985,1.3+e.rnd()*1.1))),u++;if(j_(e,t),n){let d=t.h/4.6,f=Math.round(t.h*t.r*1.75);for(let x=0;x<f;x++){let _=x/f,m=i+1+(t.h-1.6-t.r*.6)*_,p=_*d*Math.PI*2+t.x;e.bulb(C(t.x+Math.sin(p)*(r(m)+.16),m,t.z+Math.cos(p)*(r(m)+.16)),e.pick(Te),.19,Ie.chase,_,.7)}}for(let d=i+2;d<s;d+=6)Rr(4,(f)=>e.light(C(t.x+Math.sin(f)*(t.r+1.5),d,t.z+Math.cos(f)*(t.r+1.5)),cs,d<i+3?15:5))}function Hc(e,t,n,i,s,r,o,a){e.within(new Ce().setPosition(t,0,n),()=>{e.box(i,r+1,s,0,-1,0,An,I.stone,2);let l=(c)=>r+o*(1-Math.abs(c))**1.12;e.sheet(12,4,(c,h)=>{let u=c*2-1;return[u*(i/2+.55),l(u)-.2+.35*(1-u**8),(.5-h)*(s+1.1)]},hn,I.snow);for(let c of[-1,1]){e.sheet(8,3,(u,d)=>{let f=(u*2-1)*c;return[f*i/2,r+(l(f)-r)*d-.05,c*s/2]},An,I.stone),e.within(new Ce().makeRotationY(c<0?Math.PI:0),()=>{let u=Math.max(2,Math.round(i/2.2));for(let x=0;x<u;x++)e.within((_)=>{_.x+=((x+.5)/u-.5)*i*.86},()=>Vs(e,.95,r*.46,r*.3,s/2,2));let d=[[.3,.085,.01],[.22,.012,.03],[.02,.05,.2],[.3,.085,.01]];for(let x=0;x<12;x++)e.sheet(2,1,(_,m)=>{let p=(x+.08+_*.84)/12*Math.PI*2,y=a*(.3+.7*m);return[Math.cos(p)*y,r+o*.3-Math.sin(p)*y,s/2+.12]},d[x%4],I.glow);e.mesh(new Xt(a*1.12,.14,5,24).translate(0,r+o*.3,s/2+.1),Cr,I.plaster);let f=Array.from({length:13},(x,_)=>{let m=_/6-1;return C(m*(i/2+.55),l(m),s/2+.6)});e.garland(f,{density:4.5,size:.2,spread:.1,leafy:!1})}),e.within(new Ce().makeRotationY(c*Math.PI/2),()=>{let u=Math.max(2,Math.round(s/2.6));for(let d=0;d<u;d++)e.within((f)=>{f.x+=((d+.5)/u-.5)*s*.9},()=>Vs(e,.9,r*.4,r*.34,i/2,1.8))});let h=Math.round(s*1.8);jo(e,h,(u)=>C(c*(i/2+.52),r-.2,(u/h-.5)*s)),e.light(C(c*i/3,1.5,s/2+2),cs,9)}})}function tv(e,t,n,i){let s=n.x-t.x,r=n.z-t.z,o=Math.hypot(s,r),a=Math.atan2(-r,s);e.within(new Ce().makeRotationY(a).setPosition((t.x+n.x)/2,0,(t.z+n.z)/2),()=>{e.box(o,i+1,1.3,0,-1,0,An,I.stone,2),e.box(o,.28,1.6,0,i,0,hn,I.snow,2.5);let l=Math.round(o/1.25);Wc(e,l,(u)=>[((u+.5)/l-.5)*o,.5,0],i+.2);let c=Math.max(2,Math.round((o-3)/2.6)),h=Array.from({length:c*6+1},(u,d)=>C((d/(c*6)-.5)*(o-2.4),i-.25-.75*Math.abs(Math.sin(d/6*Math.PI)),.85));e.garland(h,{density:3,size:.18,spread:.05,leafy:!1,colors:[...Te,...Te,_t[0],_t[1]]});for(let u=0;u<c;u++){let d=((u+.5)/c-.5)*(o-3);if(u%2===0)e.within((f)=>{f.x+=d},()=>Vs(e,.6,1.7,i*.36,.65,1.5));e.light(C(d,.8,2),cs,6)}})}function nv(e){let n=(i,s,r,o,a,l=0)=>e.sheet(12,1,(c,h)=>{let u=c*2-1;return[u*i,l+(s-i*1.1*Math.abs(u)**2.2-l)*h,12.5+r]},o,a);e.box(5.6,9,2.2,0,-1,12.5,An,I.stone,1.5),e.box(6,.3,2.6,0,8,12.5,hn,I.snow,2),Wc(e,5,(i)=>[(i-2)*1.05,13.45,0],8.2),n(1.95,5.9,1.16,Cr,I.plaster),n(1.6,5.4,1.24,[.2,.06,.01],I.glow);for(let i of[-1,1])e.sheet(2,3,(s,r)=>[i*(1.6+.35*s),(4.1-.5*s)*r,13.75+1.5*s],Af,I.wood);e.garland(Array.from({length:15},(i,s)=>{let r=s/14*Math.PI;return C(-Math.cos(r)*2.1,s%14===0?.2:3.4+Math.sin(r)*2.8,13.85)}),{density:6,size:.22,spread:.18}),e.garland(Array.from({length:13},(i,s)=>{let r=s/12*Math.PI*2;return C(Math.cos(r)*.65,7+Math.sin(r)*.65,13.8)}),{density:9,size:.17,spread:.16,colors:[..._t,Te[3]]}),e.light(C(0,2.5,15.5),cs,22)}function iv(e){let t=xi[0],n=24.5;Qo(e,t.x,t.z,0,()=>{let i=t.r*.94;Tn(e,0,i,[[.1,21.5],[.9,22.6],[2.3,24],[2.5,24.2],[2.5,24.5]],20,Cr,I.stone),Tn(e,0,i,[[2.6,24.45],[2.4,24.64],[0,24.66]],20,hn,I.snow),Vs(e,1.7,3.3,24.65,i,2.6);let s=Array.from({length:17},(r,o)=>{let a=(o/16-.5)*Math.PI;return C(Math.sin(a)*2.35,25.6,i+Math.cos(a)*2.35)});e.tube(s,.09,hn,I.snow,5,20),e.fine(()=>s.forEach((r)=>e.rod(C(r.x,24.5,r.z),r,.06,Cr,I.plaster))),e.garland(s,{density:5,size:.2,spread:.06,leafy:!1}),e.light(C(0,26,i+2),cs,10)})}function sv(e,t,n,i){let s=Math.hypot(n.x-t.x,n.z-t.z);e.within(new Ce().makeRotationY(Math.atan2(t.z-n.z,n.x-t.x)).setPosition((t.x+n.x)/2,i,(t.z+n.z)/2),()=>{let r=(o)=>-.7-2.6*Math.abs(o*2-1)**2.4;for(let o of[-1,1])e.sheet(12,1,(a,l)=>[(a-.5)*s*o,r(a)*(1-l)+.8*l,o*.9],An,I.stone),e.garland([C(-s/2,.6,o*1.02),C(0,.3,o*1.02),C(s/2,.6,o*1.02)],{density:4,size:.18,spread:.05,leafy:!1});e.sheet(12,1,(o,a)=>[(o-.5)*s,r(o),(a-.5)*1.8],An,I.stone),e.box(s,.3,2.1,0,.75,0,hn,I.snow,2),jo(e,14,(o)=>C((o/13-.5)*s*.7,r(.15+o/13*.7),o%2?.85:-.85))})}function rv(e){let s=(a)=>-9.5*a*a*(3-2*a)*.95,r=(a)=>s(a)-.8-9*(1-Math.abs(Math.sin(a*Math.PI*4))**.55),o=(a)=>13.6+23*a;for(let a of[-1,1]){e.sheet(48,1,(c,h)=>{let u=a>0?1-c:c;return[a*1.7,r(u)*(1-h)+(s(u)+.75)*h,o(u)]},An,I.stone);let l=Array.from({length:13},(c,h)=>C(a*1.7,s(h/12)+.85,o(h/12)));e.tube(l,.24,hn,I.snow,6,26),e.garland(l.map((c)=>c.clone().setX(a*1.98)),{density:3.4,size:.2,spread:.06,leafy:!1,kind:Ie.chase});for(let c=1;c<=4;c++){let h=c/4,u=C(a*1.7,s(h)+.9,o(h));e.rod(u,u.clone().add(C(0,1.9,0)),.08,Af,I.wood),e.bulb(u.clone().add(C(0,2.1,0)),cs,.85,Ie.twinkle,.5,5)}}e.sheet(48,1,(a,l)=>[(l-.5)*2*1.7,r(a),o(a)],An,I.stone),e.sheet(24,2,(a,l)=>[(.5-l)*2*1.7,s(a)+.1,o(a)],hn,I.snow)}function Rf(e,t,n,i,s,r,o,a=0){e.sheet(i,s,(l,c)=>{let[h,u]=Vc(-l*Math.PI*2),d=1-c,f=1+n*d+.3*(ze(h*.32+30,u*.32+d*7)-.5)*Math.min(1,d*4);return[h*f,-t*d,u*f]},r,o,a)}var Vc=(e)=>{let t=1+.16*(ze(Math.cos(e)*3+9,Math.sin(e)*3+9)-.5);return[Math.cos(e)*24*t,Math.sin(e)*18.5*t]};function Cf(e,t,n,i,s=0){let r=[[1.02,-1.3],[1.06,-.5],[1.02,.12],[.94,.2],[0,.1]];e.sheet(t,r.length-1,(o,a)=>{let[l,c]=Vc(-o*Math.PI*2),[h,u]=r[Math.round(a*(r.length-1))];return[l*h,u<0?u*(.5+1.3*ze(l*.5+60,c*.5+60)):u,c*h]},n,i,s)}function Pf(e){Rf(e,13,.24,64,9,K_,I.plaster),Cf(e,64,hn,I.snow),jo(e,130,(t)=>{let[n,i]=Vc((t+e.rnd())/130*Math.PI*2);return C(n*1.045,-.6,i*1.045)},2.2),xi.forEach((t,n)=>ev(e,t,n<7||n>13)),Ko.slice(1).forEach((t,n)=>tv(e,xi[Ko[n]],xi[t],5.4)),Hc(e,1.2,2.4,8,9,12,8.5,1.55),Hc(e,-10,.5,6.4,8,8.5,6.5,1.1),Hc(e,11.2,-1.5,5.6,7.5,7.5,6,1),nv(e),iv(e),sv(e,xi[3],xi[1],14.5),rv(e);for(let[t,n,i]of[[-9.5,8,6.5],[9.8,7.6,5.4],[-14,4.8,4.4],[14.6,5,4.6]])Lt(e,t,0,n,i,90,i>5?_t:Te);for(let[t,n,i,s]of[[1,5,9,7],[-13,4,7,5],[13,4,7,5],[1,26,3,6],[-7,20,-1,5]])e.bulb(C(t,n,i),[.11,.045,.012],s,Ie.far,.5,0)}function If(e,t,n,i){let s=t.y??0,{eave:r}=Pr(t),o=Pr(t).y;Tn(e,t.x,t.z,[[t.y===void 0?t.r*1.15:.1,s-2],[t.r*.93,o]],n,Gc,I.far,i),Tn(e,t.x,t.z,[[t.r*.9,o-.1],[r,o],[r*Ar(.22),o+t.roof*.22],[0,o+t.roof*1.06]],n,$o,I.far,i)}function Lf(e,t,n){Rf(e,26,1.1,18,3,$o,I.far,n),Cf(e,18,$o,I.far,n);for(let i of xi){If(e,i,9,n);let s=i.y??0;e.bulb(C(i.x,Pr(i).y+i.roof*1.1,i.z),[1,.6,.24],.3*i.r*t+.5*t,Ie.far,.5,0);for(let r=s+3;r<s+i.h-1;r+=5)e.bulb(C(i.x+(e.rnd()-.5)*i.r,r,i.z+i.r+.4),e.pick(Te),.8*t,Ie.far,e.rnd(),0)}Ko.slice(1).forEach((i,s)=>{let r=xi[Ko[s]],o=xi[i];if(e.sheet(1,1,(a,l)=>[r.x+(o.x-r.x)*a,5.5*l,r.z+(o.z-r.z)*a],Gc,I.far,n),o.z>0||r.z>0)for(let a=1;a<5;a++)e.bulb(C(r.x+(o.x-r.x)*a/5,4.8,r.z+(o.z-r.z)*a/5+.9),e.pick(Te),.55*t,Ie.far,e.rnd(),0)}),e.mesh(new Zn(8,12,9).translate(1.2,6,2.4),Gc,I.far,n),e.mesh(new Ht(6.2,8.5,4).rotateY(Math.PI/4).translate(1.2,16.2,2.4),$o,I.far,n)}function Nf(e,t,n){let i=e.rnd()*6;for(let s=0;s<6;s++){let r=i+s*1.26,o=s===0?0:4.2+e.rnd()*2,a={x:Math.cos(r)*o,z:Math.sin(r)*o,r:s===0?1.9:.95+e.rnd()*.5,h:s===0?11:3.5+e.rnd()*5,roof:s===0?8.5:4+e.rnd()*2.5,y:1.2};If(e,{...a,y:void 0,h:a.h+1.2},8,n),e.bulb(C(a.x,a.h+1.2+a.roof*1.1,a.z),[1,.6,.24],.7*t,Ie.far,.5,0);for(let l of[-1,1])e.bulb(C(a.x+l*(a.r+.2),1.2+a.h*.6,a.z),e.pick(Te),.7*t,Ie.far,e.rnd(),0),e.bulb(C(a.x,1.2+a.h*.35,a.z+l*(a.r+.2)),e.pick(s%3?Te:bt),.7*t,Ie.far,e.rnd(),0)}}var qc=[.5,.6,.88],Ff=[.11,.12,.2],Df=[{away:175,height:62,haze:.2,seed:4,lamps:1500},{away:285,height:112,haze:.45,seed:21,lamps:1e3},{away:420,height:170,haze:.68,seed:47,lamps:420}],Of=(e)=>Ye(0,.45,Math.cos(e))*Ye(.2,-.15,Math.sin(e))*Ye(-1,-.9,Math.sin(e));function Lr(e,t){return{x:Math.cos(e)*(30+t)*(1+2.1*Of(e)),z:-235+Math.sin(e)*(235+t*.9)}}function Xc(e,t){let n=Math.cos(t)*9+e.seed,i=Math.sin(t)*9+e.seed,s=ze(n,i)*.62+ze(n*2.7,i*2.7)*.27+ze(n*7,i*7)*.11;return e.height*(.34+.95*s)*(1-.62*Of(t))}function ov(e,t){e.sheet(460,16,(i,s)=>{let r=i*Math.PI*2,o=Lr(r,t.away+46*s+16*ze(Math.cos(r)*30+t.seed,Math.sin(r)*30+s*5)),a=(c)=>1-Math.abs(ze(Math.cos(r)*c+s*c*.13+t.seed,Math.sin(r)*c-s*c*.1)*2-1),l=s<1?(a(26)*.6+a(61)*.3+a(140)*.12-.55)*.3*Math.min(1,s*4):0;return[o.x,-46+(Xc(t,r)+46)*Math.min(1,s**.85+l*s),o.z]},qc,I.far,t.haze);let n=0;for(let i=0;n<t.lamps&&i<t.lamps*12;i++){let s=e.rnd()*Math.PI*2;if(ze(Math.cos(s)*16+t.seed*3,Math.sin(s)*16)<.5+e.rnd()*.2)continue;let r=.06+e.rnd()**1.6*.5,o=Lr(s,t.away-4);e.bulb(C(o.x,Ct(-4,Xc(t,s),r),o.z),e.pick(Te),(.5+e.rnd()*.65)*(t.away/200)**.8,Ie.far,e.rnd(),0),n++}}function ea(e,t){let n=Lr(e,58+135*t),i=9*ze(Math.cos(e)*14+t*4,Math.sin(e)*14)+5*ze(n.x*.045,n.z*.045)+1.8*ze(n.x*.13,n.z*.13);return{x:n.x,y:-16*t+i-60*Ye(-.55,-.85,Math.sin(e)),z:n.z}}function av(e){e.sheet(300,22,(t,n)=>{let i=ea(t*Math.PI*2,n);return[i.x,i.y,i.z]},qc,I.far,.12);for(let t=0;t<2800;t++){let n=e.rnd()*Math.PI*2,i=e.rnd();if(Math.sin(n)<-.5||ze(Math.cos(n)*20+i*6,Math.sin(n)*20)<.4)continue;let s=ea(n,i);e.bulb(C(s.x,s.y+2.5,s.z),e.pick(Te),.45+e.rnd()*.5,Ie.far,e.rnd(),0)}}function lv(e,t){let n=e.getAttribute("position");for(let i=0;i<n.count;i++){let s=1+(ze(n.getX(i)*.5+40,n.getY(i)*.4+n.getZ(i)*.5+40)-.5)*.26*t;n.setXYZ(i,n.getX(i)*s,n.getY(i),n.getZ(i)*s)}return e}function cv(e,t,n,i,s,r){e.floating(2.4,e.rnd()*6,()=>{e.within(new Ce().makeRotationY(e.rnd()*6).scale(C(s,s,s)).setPosition(t,n,i),()=>{e.mesh(lv(new Ht(11,17,26,8).rotateX(Math.PI).translate(0,-8.5,0),1.5),Ff,I.far,r),e.mesh(new nn(11.3,26,8,0,Math.PI*2,0,Math.PI/2).scale(1,.16,1),qc,I.far,r),Nf(e,s,r);for(let o=0;o<22;o++){let a=o/22*Math.PI*2;e.bulb(C(Math.cos(a)*11.2,.8,Math.sin(a)*11.2),e.pick(Te),.45*s,Ie.far,e.rnd(),0)}for(let o=0;o<12;o++)e.bulb(C(0,-18-o*1.8,0),e.pick(bt),.5*s*(1-o/15),Ie.farChase,o/12,0)})})}function Uf(e,t,n,i,s,r){e.within(new Ce().makeRotationY(r).setPosition(t,n,i),()=>{for(let[o,a,l,c]of[[s,170,1.5,Te],[s*.93,150,.9,bt],[s*.5,80,1,Te],[s*.12,24,1.3,Te]])for(let h=0;h<a;h++){let u=h/a*Math.PI*2;e.bulb(C(Math.cos(u)*o,Math.sin(u)*o,0),e.pick(c),l,Ie.farChase,h/a,0)}for(let o=0;o<16;o++){let a=o/16*Math.PI*2;for(let l=2;l<15;l++)e.bulb(C(Math.cos(a)*s*(l/15),Math.sin(a)*s*(l/15),0),e.pick(Te),.8,Ie.farChase,l/15,0);e.bulb(C(Math.cos(a)*s*1.05,Math.sin(a)*s*1.05-2,0),[1,.16,.06],3,Ie.far,e.rnd(),0)}for(let o of[-1,1])e.mesh(new Ft(.8,1.6,s*1.5,6).rotateZ(o*.3).translate(o*s*.23,-s*.72,0),Ff,I.far,.3)})}function Ir(e,t,n,i,s){for(let r=0;r<3;r++)for(let o=0;o<190;o++){let a=o/190,l=a*Math.PI*2*5+r*Math.PI*2/3,c=i*.11*(1-a)**1.2+1;e.bulb(C(t+Math.cos(l)*c,-6+a*i,n+Math.sin(l)*c),e.pick(s),1.25,Ie.farChase,a,0)}e.bulb(C(t,i-3,n),[1,.72,.4],8,Ie.far,.5,0)}function Bf(e){av(e);for(let n of Df)ov(e,n);let t=[[2.62,0,1.25],[3.5,1,1.9],[.42,0,1.2],[4.32,1,1.7],[1.72,1,1.8],[5.02,1,1.75],[3.08,0,1.1],[.95,1,1.9],[5.62,2,1.7]];for(let[n,i,s]of t){let r=Df[i],o=Lr(n,r.away+34),a=new Ce().makeRotationY(Math.atan2(-o.x,-235-o.z)).scale(C(s,s,s)).setPosition(o.x,Xc(r,n)*.84-9*s,o.z);e.within(a,()=>Lf(e,s,r.haze*.8+.08))}for(let n=0;n<20;n++){let i=n/20*Math.PI*2+e.rnd()*.2,s=105+e.rnd()*190,r=Lr(i,s);cv(e,r.x,46+e.rnd()*88+s*.12,r.z,.75+e.rnd()*1.1,.12+s*.0013)}Uf(e,-178,62,-236,52,1.25),Uf(e,172,58,-60,40,-1.05),Ir(e,-92,-640,150,Te),Ir(e,108,-655,175,bt),Ir(e,-150,-395,130,bt),Ir(e,150,-262,140,Te),Ir(e,-140,-40,120,Te);for(let n=0;n<1100;n++){let i=120+e.rnd()*420,s=-310-e.rnd()*420;if(ze(i*.024,s*.024)<.55)continue;e.bulb(C(i,je(i,s)+1.6,s),e.pick(e.rnd()<.2?_t:Te),.5+e.rnd()*.5,Ie.far,e.rnd(),0)}for(let n=0;n<1100;n++){let i=e.rnd()*2-1,s=(e.rnd()+e.rnd()+e.rnd()-1.5)*95;e.bulb(C(-560+i*330+s*.5,250+210*(1-i*i)+s,-240-i*620),e.pick(e.rnd()<.6?_t:bt),.9+e.rnd()**4*2.4,Ie.far,e.rnd(),0)}for(let n=0;n<1050;n++){let i=e.rnd()<.5?-1:1;e.bulb(C(i*(26+e.rnd()**1.5*250),e.rnd()*170,60-e.rnd()*760),e.pick([Te[0],Te[1],Te[3]]),.75+e.rnd()*.7,Ie.lantern,e.rnd(),0)}}var ta=[.6,.7,.95],zf=[.014,.04,.046],hv=[1,.42,.12];function uv(e){if(e>-118)return 25;if(e>-172)return 36;if(e>-214)return 27;if(e>-350)return 0;if(e>-424)return 29;return 14}function Yc(e,t,n){if(Math.abs(e-Ot(t))<uv(t)+n||Ni(e,t)>.01)return!1;if(Math.hypot(e/mi.rx,(t-mi.z)/mi.rz)<1.07)return!1;if(Math.hypot(e,t-it.z)<it.r+4||Math.hypot(e-wn.x,t-wn.z)<38)return!1;if(os(e,t)>.02||t<-470&&e<45)return!1;return t<14||Math.abs(e)>14}class $c{near=[];far=[];houses=[];constructor(e,t){let n=e.rnd,i=3.9;for(let s=88;s>-512;s-=3.9)for(let r=-103;r<103;r+=3.9){let o=r+n()*3.9,a=s-n()*3.9;if(!Yc(o,a,0))continue;let l=ze(o*.034+3,a*.034)*.7+ze(o*.11,a*.11+6)*.3;if(l<.44&&n()<.24&&Yc(o,a,4)&&!this.houses.some((c)=>Math.hypot(c.x-o,c.z-a)<7.5))this.house(e,o,a);else if(n()<(l>.46?.97:.8))this.tree(e,o,a,l)}this.thicket(e,t);for(let s=-180;s>-640;s-=5.4)for(let r=58;r<330;r+=5.4){let o=r+n()*5.4,a=s-n()*5.4,l=os(o,a);if(o<104&&l<.5||o>104&&a>-302||Math.abs(a+448)<26&&o<150)continue;let c=ze(o*.026+8,a*.026)*.7+ze(o*.09,a*.09)*.3;if(c<.43&&n()<.13&&!this.houses.some((h)=>Math.hypot(h.x-o,h.z-a)<10))this.house(e,o,a,!0);else if(c>.45&&n()<.85)this.far.push({x:o,y:je(o,a)-.3,z:a,yaw:n()*6,s:.55+n()*.6,h:7})}for(let s=0;s<5200;s++){let r=ea(n()*Math.PI*2,n());if(ze(r.x*.017,r.z*.017)<.42+n()*.16||r.y<-14)continue;this.far.push({...r,y:r.y-.4,yaw:n()*6,s:.9+n()*.9,h:9})}}thicket(e,t){let n=[...t],i=2.1;for(let s=-160;s>-482;s-=2.1){if(s<-214&&s>-344)continue;for(let r=-30;r<96;r+=2.1){let o=r+e.rnd()*2.1,a=s-e.rnd()*2.1,l=o>14&&a<-424;if((l?Math.abs(a+444.5+(o-21)*.1)-1.2:Math.abs(o)-(a<-424?1.6:0))<4||!l&&Math.abs(o)>29||Ni(o,a)>.01)continue;if(Math.hypot(o,a-it.z)<it.r+2.5||Math.abs(Math.hypot(o-dt.x,a-dt.z)-dt.r)<4.5||a<-478)continue;if(Zt.some((x)=>Math.hypot(x.x-o,x.z-a)<4))continue;let h=ze(o*.16+11,a*.16);if(h<(l?.36:.26)||e.rnd()>.88)continue;let u=.15+e.rnd()*.15+Math.max(0,h-.45)*.55,d=2.4*u;if(n.some((x)=>Math.hypot(x.x-o,x.z-a)<x.r+d))continue;if(this.near.push({x:o,y:je(o,a)-.9*u,z:a,yaw:e.rnd()*6.28,s:u,h:9*u}),t.push({x:o,z:a,r:d*.55}),e.rnd()>.22)continue;let f=e.pick([Te,_t,bt]);for(let x=0;x<16;x++){let _=(x+.5)/16,m=_*17,p=d*1.05*(1-_)+.05;e.bulb(C(o+Math.cos(m)*p,je(o,a)+9*u*(.06+_*.86),a+Math.sin(m)*p),e.pick(f),.09,Ie.twinkle,e.rnd(),1)}}}}tree(e,t,n,i){if(this.houses.some((l)=>Math.hypot(l.x-t,l.z-n)<4.6))return;let s=.42+e.rnd()*.5+Math.max(0,i-.5)*.8,r={x:t,y:je(t,n)-.25,z:n,yaw:e.rnd()*6.28,s,h:9*s},o=Math.abs(t)<66;if((o?this.near:this.far).push(r),!o||e.rnd()>.15)return;let a=e.pick([Te,Te,_t,bt]);for(let l=0;l<26;l++){let c=(l+.5)/26,h=c*22+r.yaw,u=r.h*.27*(1-c)+.1;e.bulb(C(t+Math.cos(h)*u,r.y+r.h*(.14+c*.84),n+Math.sin(h)*u),e.pick(a),.17,Ie.twinkle,e.rnd(),1)}}house(e,t,n,i=!1){let s=.8+e.rnd()*.55,r=-Math.sign(t)*Math.PI/2+(e.rnd()-.5)*1.5,o=je(t,n)-.35;this.houses.push({x:t,y:o,z:n,yaw:r,s,h:6*s});let a=(c,h,u)=>C(t+(Math.cos(r)*c+Math.sin(r)*u)*s,o+h*s,n+(Math.cos(r)*u-Math.sin(r)*c)*s);for(let[c,h]of[[0,3.7],[-3.1,0],[3.1,0],[0,-3.7]])e.light(a(c,1.5,h),hv,5);e.bulb(a(0,2.3,3.4),e.pick(Te),.62,Ie.far,e.rnd(),2);for(let c=0;c<9;c++)e.bulb(a(-2.9+c*.72,3+2.6*(1-Math.abs(c-4)/4),3.25),e.pick(Te),.2,Ie.twinkle,e.rnd(),.6);let l=a(2.6,0,6.5);if(!i&&!Yc(l.x,l.z,0))return;l.y=je(l.x,l.z)+2.7,e.bulb(l,e.pick(Te),.6,Ie.far,e.rnd(),2.6)}shade(e){let n=new Map,i=(r,o)=>Math.floor(r/8)+100+(Math.floor(o/8)+200)*1e3,s=Math.hypot(e.x,e.z);for(let r of[...this.near,...this.far,...this.houses]){let o=r.h*.3+.7;for(let[a,l]of[[0,1],[.5,.85],[1,.65]]){let c=r.x-e.x/s*r.h*a,h=r.z-e.z/s*r.h*a,u=i(c,h),d=n.get(u);if(d)d.push([c,h,o*l]);else n.set(u,[[c,h,o*l]])}}return(r,o)=>{let a=1;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)for(let[h,u,d]of n.get(i(r+l*8,o+c*8))??[]){let f=Math.hypot(h-r,u-o)/d;if(f<1.25)a=Math.min(a,.22+.78*Math.min(1,f/1.25)**2)}return a}}blocks(e,t){let n=Zc(fv);return[...Jc(this.near,Zc(dv),e,t,n),...Jc(this.far,n,e,t),...Jc(this.houses,Zc(pv),e,t)]}}function Zc(e){let t=new pi(9);return e(t),Xs(t,new Float32Array(t.pos.length))}function dv(e){e.rod(C(0,-.3,0),C(0,2,0),.2,[.03,.02,.02],I.wood,5);let t=6;for(let n=0;n<t;n++){let i=n/t,s=2.75*(1-i)**.9+.25,r=.9+i*7,o=2.7-i*1.1,a=n*1.9,l=(c,h)=>(u,d)=>{let f=-u*Math.PI*2+a,x=Math.sin(u*Math.PI*2*6),_=s*c*(1-d)*(1+.2*x*(1-d));return[Math.cos(f)*_,r+h+o*d**1.25-(.35-.16*x)*(1-d)*s*.42,Math.sin(f)*_]};e.sheet(12,2,l(1,0),zf,I.foliage),e.sheet(12,2,l(.86,.2),ta,I.snow)}}function fv(e){for(let t=0;t<3;t++){let n=2.6-t*.75,i=.8+t*2.4,s=(r,o)=>(a,l)=>[Math.cos(-a*6.2832+t)*n*r*(1-l),i+o+3.6*l,Math.sin(-a*6.2832+t)*n*r*(1-l)];e.sheet(7,1,s(1,0),zf,I.foliage),e.sheet(7,1,s(.8,.45),ta,I.snow)}}function pv(e){let t=[.1,.045,.035];e.box(5.4,3.2,6,0,0,0,t,I.plaster,9);let n=(s)=>2.9+3*(1-Math.abs(s))**1.15;for(let s of[3,-3])e.sheet(6,1,(r,o)=>{let a=(r*2-1)*Math.sign(s);return[a*2.7,2.9+(n(a)-2.9)*o,s]},t,I.plaster);e.sheet(12,5,(s,r)=>{let o=s*2-1,a=(1-Math.abs(o)**8)*(1-Math.abs(r*2-1)**8);return[o*3.3,n(o)-.12+.5*a,(r-.5)*7.2]},ta,I.snow),e.box(.8,2.2,.8,1.4,4,-1,[.09,.05,.045],I.stone,9),e.box(1,.3,1,1.4,6.2,-1,ta,I.snow,9);let i=(s,r,o,a)=>e.within(new Ce().makeRotationY(a).setPosition(s,r,o),()=>{e.sheet(1,1,(l,c)=>[(l-.5)*1.1,c*1.25,.05],[.4,.6,.5],I.window,3.4)});for(let s of[-1.55,1.55])i(s,1,3,0),i(s,1,-3,Math.PI);for(let s of[-1.5,1.5])i(2.7,1,s,Math.PI/2),i(-2.7,1,s,-Math.PI/2);i(0,3.4,3,0),e.box(.95,1.9,.1,0,0,3.02,[.16,.03,.02],I.wood,9)}function Jc(e,t,n,i,s){let r=new Map;for(let a of e){let l=`${Math.sign(a.x)}:${Math.floor(a.z/70)}`,c=r.get(l);if(c)c.push(a);else r.set(l,[a])}let o=Pi(17);return[...r.values()].map((a)=>{let l=a.map((m)=>({o:m,k:o()})).sort((m,p)=>m.k-p.k).map((m)=>m.o),c=new Float32Array(l.flatMap((m)=>[m.x,m.y+1.2,m.z])),h=new Float32Array(l.flatMap(()=>[0,1,0])),u=new oi(i.bake(c,h),3),d=(m)=>{let p=new mt;for(let[y,v]of Object.entries(m.attributes))p.setAttribute(y,v);return p.setIndex(m.index),p.setAttribute("aWarm",u),new Os(p,n,l.length)},f=d(t),x=new Ce;if(l.forEach((m,p)=>f.setMatrixAt(p,x.makeRotationY(m.yaw).scale(C(m.s,m.s,m.s)).setPosition(m.x,m.y,m.z))),f.computeBoundingSphere(),!s)return{mesh:f,total:l.length};let _=d(s);return _.instanceMatrix=f.instanceMatrix,_.boundingSphere=f.boundingSphere,{mesh:f,simple:_,total:l.length}})}var yn=(e,t,n,i,s=1)=>new Ce().makeRotationY(i).scale(C(s,s,s)).setPosition(e,t,n),mv=[[.75,.05,.05],[.9,.5,.12],[.1,.25,.75],[.5,.1,.5],[.08,.45,.35]];function na(e,t,n,i,s){e.floating(.5,e.rnd()*6,()=>{e.ball(s,t,n,i,e.pick(mv),I.chrome,26),e.mesh(new Ft(s*.2,s*.24,s*.25,12).translate(t,n+s*1.06,i),[.8,.5,.15],I.chrome),e.rod(C(t,n+s,i),C(t,n+s+60,i),.02,[.03,.04,.09],I.glow,3);let r=[];for(let o=0;o<=20;o++){let a=o/20*Math.PI*2;r.push(C(t+Math.cos(a)*s*1.02,n+Math.sin(a*2)*s*.12,i+Math.sin(a)*s*1.02))}e.garland(r,{density:5,spread:.03,leafy:!1})})}function gv(e,t,n){let i=["pointed","hat","round","pointed","round","hat"];for(let o of[-1,1]){let a=o<0?7:4,l=o<0?0:3;while(a>-108){let c=o<0&&l===0,h=c?11.5:7.4+e.rnd()*3;a-=h/2;let u=c?{width:h,depth:11,floors:4,roof:"round",lean:.24,bulge:.14,twist:-.2,drift:-.05,density:13}:{width:h,depth:9,floors:2+Math.floor(e.rnd()*2.6),roof:i[l%i.length],lean:.05+e.rnd()*.17,bulge:.04+e.rnd()*.13,twist:(e.rnd()-.5)*.5,drift:(e.rnd()-.5)*.24,density:a>-50?10:6.5},d=Ot(a)+o*(c?10.2:9.5+e.rnd()*.7);e.within(yn(d,.1,a,-o*Math.PI/2+(e.rnd()-.5)*.12),()=>Gs(e,u)),n.push({x:d+o*u.depth*.5,z:a,r:h*.55,h:u.floors*3.2+h*.6}),a-=h/2+.9+e.rnd()*1.6,l++}}e.within(yn(0,0,25,Math.PI),()=>{Gs(e,{width:17,depth:9,floors:4,roof:"round",lean:.12,bulge:.1,twist:.12,drift:.05,density:8})}),n.push({x:0,z:30,r:9,h:20}),Uc(e,"Merry",Ot(-38)-.6,18.3,-38,1.4),Uc(e,"Christmas",Ot(-38)+.7,14.8,-38,1.4);let s=[];for(let o=-2;o>-116;o-=9.5)s.push(o);s.forEach((o,a)=>{let l=Ot(o);for(let c of[-1,1])zc(e,l+c*5.5,.15,o,-c*.9),t.push({x:l+c*5.5,z:o,r:.3}),_f(e,l+c*5.5,5.5,o+.12,.5);if(e.wire(C(l-5.5,6.7,o),C(l+5.5,6.7,o),1.15,{drops:!0}),a+1<s.length){let c=s[a+1];if(e.wire(C(l-5.5,6.9,o),C(Ot(c)+5.5,6.9,c),1.5),a%2===0)e.wire(C(l+5.5,6.9,o),C(Ot(c)-5.5,6.9,c),1.3,{colors:_t,size:.17})}});let r=[[-5.9,.2,1.05,.9],[-6.9,-.7,.82,.6],[6.6,-13,1,-1.2],[-6.8,-32,1.1,1.3],[6.9,-55,.95,-1.4],[-6.7,-80,1,1.2]];for(let[o,a,l,c]of r){let h=Ot(a)+o;Ui(e,h,je(h,a)-.05,a,l,c),t.push({x:h,z:a,r:.65*l}),n.push({x:h,z:a,r:.55*l,h:2.2*l})}for(let o=-6;o>-112;o-=8.5+e.rnd()*3){let a=e.rnd()<.5?-1:1,l=Ot(o)+a*(7.3+e.rnd()*.5),c=2.6+e.rnd()*1.6;Lt(e,l,je(l,o),o,c,70);for(let h=0;h<4;h++)ls(e,l-a*(.5+.35*(h%2)),je(l,o)-.02,o-.75+h*.5,.34+e.rnd()*.24,e.rnd()*3);t.push({x:l,z:o,r:.8}),n.push({x:l,z:o,r:.7,h:c})}}function xv(e){for(let t=0;t<5200;t++){let n=(t%2===0?-1:1)*(28+e.rnd()*74),i=20-e.rnd()*490;if(Li(n,i)>0||os(n,i)>.02||Math.hypot(n,i-it.z)<it.r+2||Math.abs(ze(n*.05,i*.05)-.5)>.045)continue;e.bulb(C(n,je(n,i)+1.3,i),e.pick(e.rnd()<.2?_t:Te),.32+e.rnd()*.28,Ie.far,e.rnd(),.5)}}function _v(e,t,n){let{x:i,z:s}=wn;vf(e,i,.45,s,22),e.mesh(new Ft(8.6,9,.5,48).translate(i,.22,s),[.5,.6,.85],I.snow),t.push({x:i,z:s,r:9}),n.push({x:i,z:s,r:5,h:20});let{x:r,z:o}=Jd,a=82,l=(u)=>5.6*(1-u)**1.25+.5+3.4*Math.sin(u*Math.PI*2.2)**2*u,c=(u)=>C(Math.sin(u*5)*3.6*u,0,Math.cos(u*4)*2.6*u),h=(u,d,f,x=0)=>{let _=u*d*Math.PI*2+f,m=l(u)+x;return C(r+Math.cos(_)*m,.4+u*a,o+Math.sin(_)*m).add(c(u))};for(let u=0;u<3;u++){let d=u*Math.PI*2/3;e.sheet(150,2,(f,x)=>{let _=h(f,6,d,(x-.5)*1.7);return[_.x,_.y+.12*Math.sin(x*Math.PI),_.z]},[.55,.66,.95],I.snow);for(let f of[-.85,.85]){let x=Array.from({length:170},(_,m)=>h(m/169,6,d,f));e.garland(x,{density:4.6,spread:.12,size:.19,kind:Ie.chase,leafy:!1})}}for(let u=0;u<6;u++){let d=u*Math.PI/3;e.tube(Array.from({length:24},(f,x)=>h(x/23,-1.5,d,-.3)),.09,[.03,.03,.05],I.wood,4,60)}for(let u=0;u<520;u++){let d=e.rnd(),f=e.rnd()*Math.PI*2,x=l(d)+1+e.rnd()**2*7;e.bulb(C(r+Math.cos(f)*x,2+d*a*1.1,o+Math.sin(f)*x).add(c(d)),e.pick(Te),.09+e.rnd()*.1,Ie.twinkle,e.rnd(),0)}e.bulb(h(1,0,0).setY(a+2),[1,.75,.4],3.2,Ie.twinkle,.5),e.mesh(new Ft(6.6,7,.55,40).translate(r,.25,o),[.5,.6,.85],I.snow),t.push({x:r,z:o,r:7.1}),n.push({x:r,z:o,r:2.5,h:60});for(let u=0;u<12;u++){let d=u/12*Math.PI*2+Math.PI/12;if(Math.abs(Math.cos(d))<.3)continue;let f=i+Math.cos(d)*31,x=s+Math.sin(d)*27;if(Math.hypot(f-r,x-o)<15)continue;e.within(yn(f,.1,x,Math.atan2(i-f,s-x)),()=>Gs(e,{width:9,depth:8,floors:3,roof:u%3===0?"round":"hat",lean:.14,bulge:.12,twist:(e.rnd()-.5)*.7,drift:(e.rnd()-.5)*.2,density:5.5})),e.wire(C(i+Math.cos(d)*24,9,s+Math.sin(d)*21),C(i+Math.cos(d)*2.6,15.5,s+Math.sin(d)*2.6),2.6,{density:2.2})}for(let u of[.5,2.64,3.64,5.78]){let d=i+Math.cos(u)*17.5,f=s+Math.sin(u)*17.5;if(Math.hypot(d-r,f-o)<9)continue;Lt(e,d,.1,f,6.5,170),t.push({x:d,z:f,r:1.6}),n.push({x:d,z:f,r:1.6,h:6});for(let x=0;x<6;x++)ls(e,d+Math.cos(x*1.05)*1.7,.12,f+Math.sin(x*1.05)*1.7,.45+e.rnd()*.35,e.rnd()*3)}}function vv(e,t,n){for(let s=0;s<5;s++){let r=-171-s*8.5,o=6+s*.5,a=Array.from({length:15},(l,c)=>{let h=c/14*Math.PI;return C(-Math.cos(h)*4.4,Math.sin(h)**.7*o,r+Math.sin(h*2)*.9)});e.tube(a,.27,[.75,.04,.04],I.candy,9,46),e.garland(a,{density:5,spread:.32,leafy:!1});for(let l of[-4.4,4.4])t.push({x:l,z:r,r:.5})}[[-15,7,-186,1.05,.7],[14,11,-192,1.15,-.6],[-26,17,-204,1.5,.5],[25,21,-210,1.35,-.9],[-11,25,-214,1.1,.2],[9,34,-222,1.35,-.2],[-38,31,-222,1.7,.7],[40,36,-226,1.8,-.7],[-23,42,-236,1.25,.3],[27,9,-178,.9,-1],[-33,11,-176,1,1],[52,18,-196,1.4,-1]].forEach(([s,r,o,a,l],c)=>{e.floating(.5+e.rnd()*.4,c*1.7,()=>{e.within(yn(s,r,o,l,a),()=>{Jo(e,5.4,6.5+e.rnd()*3);let h=new Ce().makeRotationZ((e.rnd()-.5)*.22).setPosition(0,.2,0);e.within(h,()=>Ws(e,{w:4.6,d:5.2,h:3.3,density:6.5,round:c%3===1})),Lt(e,3.9,.3,1.2,3.2,45),Lt(e,-3.8,.3,-1.6,2.6,0);for(let u=0;u<3;u++){let d=u*2.1+c;for(let f=0;f<26;f++)e.bulb(C(Math.cos(d)*3.6,-1.6-f*.33,Math.sin(d)*3.6),e.pick(Te),.13*(1-f/34),Ie.chase,f/26,.6)}})}),n.push({x:s,z:o,r:3.5*a,h:r+5})});for(let s=0;s<34;s++){let o=(s%2===0?-1:1)*(8+e.rnd()*26),a=-168-e.rnd()*48;if(Li(o,a)>.01)continue;let l=3+e.rnd()*4;Lt(e,o,je(o,a)-.1,a,l,s%3!==2?100:0,s%3===0?_t:Te),t.push({x:o,z:a,r:l*.2}),n.push({x:o,z:a,r:l*.2,h:l})}na(e,-8,9,-197,1.6),na(e,7.5,7,-181,1.2),na(e,17,14,-205,2)}function yv(e){let{from:t,to:n,half:i}=cn,s=[.16,.36,.62],r=90,o=(l)=>t+(n-t)*l,a=(l)=>as(o(l));e.sheet(90,4,(l,c)=>[(.5-c)*i*2.2,a(l),o(l)],s,I.ice),e.sheet(90,5,(l,c)=>{let h=c*Math.PI;return[Math.cos(h)*i*-1.1,a(l)-.1-Math.sin(h)*(.7+1.5*(1-Math.sin(l*Math.PI)))*Math.min(1,a(l)),o(l)]},s,I.ice);for(let l of[-1,1]){let c=l*i*1.06,h=Array.from({length:61},(u,d)=>C(c,a(d/60)+1.05+.18*Math.abs(Math.sin(d*.63)),o(d/60)));e.tube(h,.075,[.4,.65,.95],I.ice,6,150),e.garland(h,{density:4.2,spread:.1,size:.13,colors:[...bt,bt[1],Te[3]],leafy:!1,kind:Ie.chase});for(let u=1;u<60;u++){let d=u/60;e.rod(C(c,a(d),o(d)),C(c,a(d)+1.1,o(d)),.05,[.4,.65,.95],I.ice);let f=a(d),x=Math.min(f*.55,.5+e.rnd()*3.2);if(x>.25)e.mesh(new Ht(.1+x*.045,x,6).rotateX(Math.PI).translate(c*(.7+e.rnd()*.3),f-.3-x/2,o(d)),[.35,.6,.95],I.ice)}}for(let l of[.2,.35,.5,.65,.8]){let c=o(l),h=a(l);for(let u of[-1,1]){let d=[C(u*9,-.2,c),C(u*7.4,h*.55,c),C(u*2.9,h+.2,c),C(u*3.9,h+4.4,c),C(u*1.2,h+7.2,c)];e.tube(d,.3,s,I.ice,8,26),e.garland(d,{density:3.4,spread:.32,colors:bt,leafy:!1,size:.14})}e.bulb(C(0,h+7.3,c),[.7,.88,1],1,Ie.twinkle,l)}for(let[l,c,h,u]of[[-18,9,-238,2.6],[22,13,-252,3.4],[-30,16,-270,4.2],[33,10,-292,3],[-19,8,-308,2.4],[17,12,-326,2.8]])na(e,l,c,h,u);for(let l=0;l<60;l++){let c=l/60*Math.PI*2,h=Math.cos(c)*(68+e.rnd()*8),u=-280+Math.sin(c)*(73+e.rnd()*8);if(Math.abs(h)<9)continue;Lt(e,h,je(h,u)-.2,u,5+e.rnd()*6,110,[_t,Te,_t,bt][l%4])}}function Mv(e){let t=new Ce().makeRotationZ(Math.PI).setPosition(0,rs.y,rs.z);e.within(t,()=>{e.sheet(44,12,(s,r)=>{let o=-s*Math.PI*2,a=47*(1-r)*(.92+.16*ze(Math.cos(o)*3+8,Math.sin(o)*3+8));return[Math.cos(o)*a,-.15+.5*ze(Math.cos(o)*a*.3+40,Math.sin(o)*a*.3+40)-2.5*(1-r)**14,Math.sin(o)*a]},[.5,.6,.9],I.snow),e.sheet(44,8,(s,r)=>{let o=s*Math.PI*2,a=47*(1-r)*(.92+.16*ze(Math.cos(o)*3+8,Math.sin(o)*3+8));return[Math.cos(o)*a,-2.6-17*r**.7*(.7+.6*ze(Math.cos(o)*a*.12+30,Math.sin(o)*a*.12+30)),Math.sin(o)*a]},[.5,.6,.9],I.snow),e.within(yn(0,0,4,0,1.15),()=>kc(e,6));let i=["hat","pointed","round"];for(let s=0;s<9;s++){let r=s/9*Math.PI*2+.35;e.within(yn(Math.cos(r)*20,0,Math.sin(r)*20,-r-Math.PI/2,1.05),()=>Gs(e,{width:8,depth:7,floors:2+s%2,roof:i[s%3],lean:.08,bulge:.08,twist:(e.rnd()-.5)*.5,drift:0,density:5.5}))}for(let s=0;s<17;s++){let r=s/17*Math.PI*2,o=34+s%3*3;e.within(yn(Math.cos(r)*o,0,Math.sin(r)*o,-r-Math.PI/2,1.2),()=>Ws(e,{w:4.8,d:5.4,h:3.2,density:4.5,round:s%4===0}))}for(let s=0;s<26;s++){let r=e.rnd()*Math.PI*2,o=11+s%2*15.5+e.rnd()*3;Lt(e,Math.cos(r)*o,0,Math.sin(r)*o,4+e.rnd()*3,60)}for(let s=0;s<10;s++){let r=s/10*Math.PI*2,o=(s+1)/10*Math.PI*2;zc(e,Math.cos(r)*13,0,Math.sin(r)*13,.9),e.wire(C(Math.cos(r)*13,6.7,Math.sin(r)*13),C(Math.cos(o)*13,6.7,Math.sin(o)*13),1.2)}});for(let n=0;n<26;n++){let i=n/26*Math.PI*2,s=32+e.rnd()*10;Lt(e,Math.cos(i)*s,rs.y+10.5-s*.12,rs.z+Math.sin(i)*s,5+e.rnd()*5,60,n%2?_t:Te)}for(let n=0;n<26;n++){let i=e.rnd()*Math.PI*2,s=14+e.rnd()*30,r=12+e.rnd()*26;for(let o=0;o<r;o++)e.bulb(C(Math.cos(i)*s,rs.y-3-o*1.1,rs.z+Math.sin(i)*s),e.pick(o%5===0?bt:Te),.12+(o%5===0?.12:0),Ie.chase,o/r,0)}}function Sv(e,t,n){for(let a of[-1,1]){for(let[c,h,u,d]of[[5.4,-362.6,2.6,_t],[8.6,-360.4,3.4,Te],[12.6,-362.8,4.2,bt],[16.8,-361,3.6,_t],[21,-364.5,4.4,Te]]){let f=je(a*c,h);Lt(e,a*c,f-.1,h,u,90,d),t.push({x:a*c,z:h,r:u*.22}),n.push({x:a*c,z:h,r:u*.2,h:u});for(let[x,_,m]of[[-1.1,.9,.6],[.2,1.3,.8],[1.2,.7,.5]])ls(e,a*c+x,je(a*c+x,h+_)-.05,h+_,m,e.rnd()*3)}for(let[c,h,u]of[[3.7,-361.2,1.3],[4.4,-364.2,1.6],[7.2,-363.6,1.8],[10.4,-364,2.1]])Lt(e,a*c,je(a*c,h)-.06,h,u,44,u>1.7?Te:_t),t.push({x:a*c,z:h,r:u*.2});let l={x:a*6.6,z:-359.4};Ui(e,l.x,je(l.x,l.z)-.05,l.z,.85,-a*.5),t.push({...l,r:.55})}Lt(e,0,.1,it.z,12.5,620),t.push({x:0,z:it.z,r:3.3});let i=[[8.2,12,.34],[12.2,17,.42],[16.4,21,.52]];for(let[a,l,c]of i)for(let h=0;h<l;h++){let u=(h+.5)/l*Math.PI*2,d=Math.cos(u)*a;if(Math.abs(d)<2.6)continue;let f=it.z+Math.sin(u)*a;e.within(yn(d,.1,f,-u-Math.PI/2+(e.rnd()-.5)*.4,c),()=>{if(h%4===1)Gs(e,{width:7,depth:6,floors:3,roof:"hat",lean:.1,bulge:.12,twist:.3,drift:0,density:3});else Ws(e,{w:4.8,d:5,h:3.2,density:3.4,round:h%3===0})}),t.push({x:d,z:f,r:2.6*c+.2})}for(let a=0;a<40;a++){let l=e.rnd()*Math.PI*2,c=6.4+e.rnd()*12;if(Math.abs(Math.cos(l)*c)<2.4)continue;Lt(e,Math.cos(l)*c,.1,it.z+Math.sin(l)*c,.9+e.rnd()*1.2,0)}for(let a=0;a<700;a++){let l=C(e.rnd()-.5,e.rnd()-.5,e.rnd()-.5).normalize().multiplyScalar(it.r*.93*Math.cbrt(e.rnd()));if(l.y+it.y<.6)continue;e.bulb(l.add(C(0,it.y,it.z)),a%3===0?bt[1]:Te[3],.07+e.rnd()*.08,Ie.ball,e.rnd(),0)}let s=[.95,.55,.16],r=it.y+it.r;e.mesh(new Ft(4.6,5.4,3.4,32,2).translate(0,r+.7,it.z),s,I.chrome),e.mesh(new Xt(2.6,.42,10,32).translate(0,r+4.6,it.z),s,I.chrome);for(let a of[r-.8,r+2.2]){let l=Array.from({length:25},(c,h)=>{let u=h/24*Math.PI*2;return C(Math.cos(u)*5.4,a,it.z+Math.sin(u)*5.4)});e.garland(l,{density:4,size:.24,leafy:!1})}let o=Math.sqrt(it.r**2-it.y**2);for(let a of[-1,1]){let l=Array.from({length:22},(c,h)=>{let u=.13+h/21*(Math.PI-.26);return C(a*Math.sin(u)*(o+.6),.35,it.z+Math.cos(u)*(o+.6))});e.garland(l,{density:7,spread:.22})}for(let a=0;a<30;a++){let c=(a%2===0?-1:1)*(12+e.rnd()*26),h=-352-e.rnd()*100;if(Math.hypot(c,h-it.z)<it.r+3||os(c,h)>0)continue;let u=4+e.rnd()*5;Lt(e,c,je(c,h)-.2,h,u,90,a%2===0?_t:Te),t.push({x:c,z:h,r:u*.2}),n.push({x:c,z:h,r:u*.2,h:u})}}function bv(e,t){let{y:n,z:i,h:s,r}=Er;for(let a=0;a<7;a++)for(let l=0;l<640;l++){let c=(l+e.rnd())/640,h=c*Math.PI*2*2.4+a*Math.PI*2/7,u=r*(1-c)**.92*(.96+e.rnd()*.08),d=a%7===3?bt[1]:a%7===5?[1,.12,.1]:e.pick(Te);e.bulb(C(Math.cos(h)*u,n+c*s,i+Math.sin(h)*u),d,.36+e.rnd()*.34,Ie.tree,c,0)}for(let a=0;a<1500;a++){let l=e.rnd()**1.3,c=e.rnd()*Math.PI*2,h=r*(1-l)**.92*e.rnd()**.35;e.bulb(C(Math.cos(c)*h,n+l*s,i+Math.sin(c)*h),e.pick(Te),.2+e.rnd()*.2,Ie.tree,e.rnd(),0)}Dc(e,0,n+s+4,i,6),[[-44,8,-532,2.1],[46,20,-540,2.3],[-58,40,-560,2.4],[30,-2,-510,1.5],[-26,-4,-508,1.4],[62,48,-575,2.6]].forEach(([a,l,c,h],u)=>{e.floating(.9,u*1.3,()=>e.within(yn(a,l,c,-Math.atan2(a,c+467)+Math.PI,h),()=>{Jo(e,5.4,8),e.within(new Ce().makeTranslation(0,.2,0),()=>Ws(e,{w:4.6,d:5.2,h:3.3,density:6,round:u%2===0})),Lt(e,3.8,.3,1.4,3.4,50)}))});for(let a=0;a<9;a++){let l=-428-a*4.6;for(let c of[-1,1]){let h=c*3.6,u=je(h,l);e.box(.34,.5,.34,h,u,l,[1,.5,.16],I.glow,2),e.box(.44,.12,.44,h,u+.5,l,[.62,.72,.95],I.snow,2),e.bulb(C(h,u+.3,l),[1,.48,.14],.8,Ie.twinkle,.5,2)}}Ui(e,-4.6,je(-4.6,-469)-.05,-469,1,Math.PI*.95),Ui(e,-5.9,je(-5.9,-468.6)-.05,-468.6,.75,Math.PI*.9),t.push({x:-5,z:-469,r:1.2})}function Ev(e){let n=(o,a,l=0)=>{let c=o*Math.PI*2*.975,h=Wo(c);return C(h.x-Math.sin(c)*a,h.y+l,h.z+Math.cos(c)*a)},i=(o)=>[o.x,o.y,o.z];e.sheet(150,4,(o,a)=>i(n(o,(a-.5)*dt.half*2)),[.2,.42,.72],I.ice),e.sheet(150,4,(o,a)=>i(n(o,(a-.5)*dt.half*2,-.12-.7*Math.sin(a*Math.PI))),[.16,.36,.62],I.ice);for(let o of[-dt.half,dt.half]){e.garland(Array.from({length:150},(a,l)=>n(l/149,o,.08)),{density:4.5,spread:.05,size:.15,leafy:!1,kind:Ie.chase,colors:[Te[3],[1,.6,.26]]});for(let a=2;a<30;a++){let l=n(a/31,o);e.rod(l,l.clone().setY(l.y+1.15),.04,[.3,.55,.9],I.ice),e.bulb(l.clone().setY(l.y+1.25),a%2?bt[1]:Te[3],.42,Ie.twinkle,e.rnd(),.7)}}e.within(yn(Xe.x,Xe.y-.42,Xe.z,0,1.62),()=>Jo(e,5.4,9));let s=Array.from({length:41},(o,a)=>{let l=a/40*Math.PI*2;return C(Xe.x+Math.cos(l)*(Xe.r-.4),Xe.y+.12,Xe.z+Math.sin(l)*(Xe.r-.4))});e.garland(s,{density:5,spread:.05,size:.13,leafy:!1,kind:Ie.chase});let r=(o,a)=>{let l=Math.min(1,Math.hypot(o-Xe.x,a-Xe.z)/9.6);return Xe.y-.42+1.62*(.48-.45*l**6-.75*l**12)};Lt(e,-10.6,r(-10.6,-473.6),-473.6,3.6,260,_t),Lt(e,-13,r(-13,-470.6),-470.6,2.3,90),Lt(e,-9.4,r(-9.4,-479.2),-479.2,2.6,110);for(let[o,a,l,c]of[[-9.2,-472.6,.55,.4],[-9.9,-471.9,.42,1.1],[-8.9,-474.4,.48,2],[-11.9,-472.2,.5,.2],[-9.6,-475.2,.36,.9]])ls(e,o,r(o,a),a,l,c);Ui(e,-6.9,r(-6.9,-476.2),-476.2,.95,.35),Ui(e,-5.8,r(-5.8,-476.8),-476.8,.66,.2);for(let[o,a]of[[-7.6,-470.6],[-6.7,-473],[-5,-474.6],[-3.6,-478.4],[-11.6,-468.4],[-7.6,-479.6]]){let l=r(o,a);e.box(.3,.42,.3,o,l,a,[1,.5,.16],I.glow,2),e.box(.4,.1,.4,o,l+.42,a,[.62,.72,.95],I.snow,2),e.bulb(C(o,l+.26,a),[1,.48,.14],.6,Ie.twinkle,.5,2)}}function wv(e,t){let n=[.012,.011,.016],i=(o)=>(a)=>{a.x+=a.y*.05,a.z+=a.y*.24+o};for(let o=0;o<34;o++){let a=19+o*2.6,l=-451.5-o*.32,c=je(a,l)-.2;if(e.within(i(0),()=>{e.box(.2,5.4,.2,a,c,l,n,I.wood,2),e.ball(.2,a,c+5.5,l,n,I.wood,7);for(let h of[.7,4.7])e.rod(C(a,c+h,l),C(a+2.6,c+h,l-.32),.05,n,I.wood);if(o<16)for(let h=1;h<9;h++)e.rod(C(a+h*.29,c+.2,l-h*.036),C(a+h*.29,c+5,l-h*.036),.022,n,I.wood,3)}),o<24)t.push({x:a,z:l,r:.4},{x:a+1.3,z:l-.16,r:.6})}for(let o=0;o<17;o++){let a=21.5+o*3.4+o*o*.12,l=-443.5+Math.sin(o*.5)*2.4-o*.35;for(let c of[-1,1]){let h=l+c*1.7,u=je(a,h);e.rod(C(a,u-.2,h),C(a,u+.95,h),.035,n,I.wood),e.box(.24,.32,.24,a,u+.95,h,[1,.42,.1],I.glow,2),e.box(.34,.1,.34,a,u+1.27,h,[.62,.72,.95],I.snow,2),e.bulb(C(a,u+1.1,h),Te[1],.7,Ie.twinkle,e.rnd(),2.4)}}let s={x:33,z:-436.6};Lt(e,s.x,je(s.x,s.z)-.1,s.z,6.2,190,_t),t.push({...s,r:1.5});for(let[o,a,l,c]of[[31.2,-438.1,.8,.4],[32.2,-438.9,.55,1.1],[30.8,-437,.5,2]])ls(e,o,je(o,a)-.05,a,l,c);for(let[o,a,l]of[[29.2,-439.3,1],[28.6,-438,.7]])Ui(e,o,je(o,a)-.06,a,l,-1.35),t.push({x:o,z:a,r:.65*l});let r;for(let o=0;o<9;o++){let a=48+o*24,l=-434-o*3.5,c=je(a,l);e.rod(C(a,c-.5,l),C(a+.5,c+9,l+.6),.13,n,I.wood,5),e.rod(C(a+.4,c+8,l-.9),C(a+.5,c+8,l+2),.07,n,I.wood);let h=C(a+.5,c+8.1,l+.6);if(r)e.wire(r,h,1.6,{density:.8,size:.2});r=h}for(let o=0;o<26;o++){let a=195+e.rnd()*60,l=-520+e.rnd()*150;e.within(yn(a,je(a,l)-.5,l,-Math.PI/2+(e.rnd()-.5),1.5),()=>Ws(e,{w:5,d:6,h:3.2,density:1}))}e.within(yn(226,je(226,-462)-.5,-462,-Math.PI/2,1.1),()=>kc(e,1.5))}function Tv(e){Zt.forEach((t,n)=>{if(n===0)return;let i=t.z<cn.from&&t.z>cn.to,s=Di(t.x,t.z,99);for(let r=0;r<44;r++){let o=r/44*Math.PI*2,a=t.x+Math.cos(o)*1.25,l=t.z+Math.sin(o)*1.25;e.bulb(C(a,(i?as(l):s)+.08,l),[1,.66,.26],.1,Ie.chase,r/44)}for(let r=0;r<26;r++)e.bulb(C(t.x+(e.rnd()-.5)*1.6,s+2.6+e.rnd()*5,t.z+(e.rnd()-.5)*1.6),[1,.7,.32],.06,Ie.twinkle,e.rnd(),0)})}var Kc=[{build:Bf},{build:gv},{build:xv},{build:_v},{build:vv},{build:yv},{build:Mv},{build:Sv},{build:(e,t)=>{bv(e,t),Ev(e),wv(e,t),Tv(e)}},{landmark:!0,build:(e)=>e.within(yn(Ii.x,Ii.y,Ii.z,Ii.yaw,Ii.scale),()=>Pf(e))}];var Av=()=>new Promise((e)=>setTimeout(e));function Rv(e){e.traverse((t)=>{if(!(t instanceof ut||t instanceof Fn))return;let n=t.geometry;n.computeBoundingSphere();for(let i of[...Object.values(n.attributes),n.index])if(i instanceof Ut)i.onUpload(function(){this.array=new Float32Array(0)})})}var Jt=(e,t)=>new Ut(e instanceof Float32Array?e:new Float32Array(e),t);function hs(e,t,n,i={}){return new wt({vertexShader:e,fragmentShader:t,uniforms:n,...i})}var us={transparent:!0,depthWrite:!1,blending:wi,blendSrc:Nn,blendDst:Nn};function jc(e){let t=new mt;return t.setAttribute("position",Jt(e.bPos,3)),t.setAttribute("aCol",Jt(e.bCol,3)),t.setAttribute("aInfo",Jt(e.bInfo,3)),t.setAttribute("aBob",Jt(e.bBob,2)),t}function Xs(e,t){let n=new mt;return n.setAttribute("position",Jt(e.pos,3)),n.setAttribute("normal",Jt(e.nor,3)),n.setAttribute("aCol",Jt(e.col,3)),n.setAttribute("aGlow",Jt(t,3)),n.setAttribute("uv",Jt(e.uv,2)),n.setAttribute("aInfo",Jt(e.info,4)),n.setIndex(new Ut(new Uint32Array([...e.idx,...e.fineIdx]),1)),n}var Qc={x:160,y:400,z:64},kf=(e,t,n)=>`${Math.floor(e/Qc.x+.5)}:${Math.floor(t/Qc.y)}:${Math.floor(n/Qc.z)}`;function Cv(e,t,n){let i=new Map;return[e.idx,e.fineIdx].forEach((s,r)=>{for(let o=0;o<s.length;o+=3){let a=s[o]*3,l=kf(e.pos[a],e.pos[a+1],e.pos[a+2]),c=i.get(l);if(!c)i.set(l,c=[[],[]]);c[r].push(s[o],s[o+1],s[o+2])}}),[...i.values()].map((s)=>{let r=new Map,[o,a]=s.map((d)=>new Uint32Array(d.map((f)=>{let x=r.get(f);if(x===void 0)r.set(f,x=r.size);return x}))),l=(d,f)=>{let x=new Float32Array(r.size*f);for(let[_,m]of r)for(let p=0;p<f;p++)x[m*f+p]=d[_*f+p];return new Ut(x,f)},c={position:l(e.pos,3),normal:l(e.nor,3),aCol:l(e.col,3),aGlow:l(t,3),uv:l(e.uv,2),aInfo:l(e.info,4)},h=(d)=>{if(d.length===0)return;let f=new mt;for(let[x,_]of Object.entries(c))f.setAttribute(x,_);return f.setIndex(new Ut(d,1)),f.computeBoundingSphere(),new ut(f,n)},u={main:h(o),trim:h(a)};return{...u,bounds:(u.main??u.trim).geometry.boundingSphere,landmark:e.landmark}})}function Pv(e,t){let n=new Map;for(let s=0;s<e.bPos.length/3;s++){let r=kf(e.bPos[s*3],e.bPos[s*3+1],e.bPos[s*3+2]),o=n.get(r);if(o)o.push(s);else n.set(r,[s])}let i=Pi(23);return[...n.values()].map((s)=>{let r=s.map((h)=>({v:h,k:i()})).sort((h,u)=>h.k-u.k).map((h)=>h.v),o=(h,u)=>Jt(r.flatMap((d)=>h.slice(d*u,d*u+u)),u),a=new mt;a.setAttribute("position",o(e.bPos,3)),a.setAttribute("aCol",o(e.bCol,3)),a.setAttribute("aInfo",o(e.bInfo,3)),a.setAttribute("aBob",o(e.bBob,2)),a.computeBoundingSphere();let l=new Fn(a,t),c={points:l,total:r.length,share:1,bounds:a.boundingSphere,landmark:e.landmark};return l.onBeforeRender=()=>{t.uniforms.uBoost.value=c.share**-.75,t.uniformsNeedUpdate=!0},c})}function Iv(e,t,n,i){let s=Math.hypot(i.x,i.z),r=i.x/s,o=i.z/s,a=i.y/s,l=1;for(let c of n){let h=c.x-e,u=c.z-t,d=h*r+u*o,f=c.h/a;if(d<-c.r||d>f+c.r)continue;let x=Math.abs(h*o-u*r),_=.4+Math.max(0,d)*.05,m=vo.smoothstep(x,c.r-_,c.r+_),p=vo.smoothstep(d,f-2,f+2);l*=Math.max(m,p,.12)}return l}var Oi={x0:11,x1:66,z0:-479,z1:-424};function ia(e,t,n,i,s,r,o=0){let a=e.length,l=t.length,c=new Float32Array(a*l*3),h=new Float32Array(a*l*3),u=[];for(let f=0;f<l;f++)for(let x=0;x<a;x++){let _=(f*a+x)*3,m=t[f],p=e[x]+Ot(m);c[_]=p;let y=o>0&&p>Oi.x0+2&&p<Oi.x1-2&&m>Oi.z0+2&&m<Oi.z1-2;if(c[_+1]=je(p,m)-(y?o:0),c[_+2]=m,h[_]=Ni(p,m),h[_+1]=Li(p,m),h[_+2]=Iv(p,m,i,s)*r(p,m),x<a-1&&f<l-1){let v=f*a+x;u.push(v,v+1,v+a,v+1,v+a+1,v+a)}}let d=new mt;return d.setAttribute("position",Jt(c,3)),d.setIndex(u),d.computeVertexNormals(),d.setAttribute("aGround",Jt(h,3)),d.setAttribute("aGlow",Jt(n.bake(c,d.getAttribute("normal").array),3)),d}var Fi=(e,t,n,i=1)=>Array.from({length:n+1},(s,r)=>{let o=r/n;if(i===1)return e+(t-e)*o;let a=o*2-1;return(t-e)/2*Math.sign(a)*Math.abs(a)**i+(e+t)/2});function Lv(e){let t=new pi(77),n=[],i=[1,0,0],s=[.012,.012,.02],r=(v,E)=>{E();while(n.length<t.pos.length/3)n.push(v)};r(0,()=>{let v=[[.3,.52],[.27,.85],[.2,1.12],[.23,1.36],[.17,1.47],[.07,1.52]].map(([E,T])=>new Se(E,T));t.mesh(new ji(v,10).scale(1,1,.78),i,I.plaster),t.ball(.125,0,1.63,0,[.16,.08,.06],I.plaster,10,1.15),t.ball(.15,0,1.7,-.015,s,I.plaster,10,.8),t.ball(.05,0,1.84,0,[.5,.5,.6],I.snow,6),t.mesh(new Xt(.11,.05,5,10).rotateX(Math.PI/2).translate(0,1.49,0),[.35,.02,.02],I.plaster)});for(let v of[-1,1])r(v,()=>t.box(.13,.8,.17,v*.1,0,0,s,I.plaster,.4)),r(-v*.7,()=>t.mesh(new gr(.065,.5,3,6).rotateZ(v*.14).translate(v*.29,1.08,0),i,I.plaster));let o=Xs(t,new Float32Array(t.pos.length).map((v,E)=>[.42,.17,.05][E%3]));o.setAttribute("aLimb",Jt(n,1));let a=Pi(5),l=[[.03,.045,.11],[.12,.02,.02],[.05,.05,.06],[.1,.06,.03],[.025,.06,.06]],c=[],h=(v,E,T,S,g)=>{c.push({x:v,z:E,dir:T,speed:S,size:.95+a()*.1}),c.push({x:v+.62,z:E+.1,dir:T,speed:S,size:g?.62:.92+a()*.08})};h(-4.6,-9,-1,.85,!0),h(-2.7,-21,-1,.95,!1),h(3.4,-16,1,.8,!0),h(4,-40,-1,.9,!1),h(-4.4,-52,1,.75,!0),h(1.4,-70,1,.9,!1),h(-3.9,-88,-1,.8,!1);for(let v of[-30,-61,-97])c.push({x:3.9-a()*7.5,z:v,dir:a()<.5?-1:1,speed:1.1,size:1});let u=[[8.6,-146,2.3],[9.2,-146.4,2.6],[15.5,-443.4,1.35],[16.1,-443.1,1.5]];for(let v=0;v<30;v++){let E=.5+v*.187+a()*.12,T=12+a()*4.5;u.push([wn.x+Math.cos(E)*T,wn.z+Math.sin(E)*T,Math.atan2(-Math.cos(E),-Math.sin(E))])}for(let v=0;v<16;v++)u.push([(v%2?1:-1)*(5.5+a()*9),-172-v*2.4,a()*6]);let d=Array.from({length:46},(v,E)=>({x:(E%2===0?-1:1)*(24+a()*14),z:mi.z+(a()-.5)*62,r:3+a()*11,a:a()*6.28,pace:(a()<.5?-1:1)*(1.8+a()*2),size:a()<.25?.68:.98})),f=c.length+u.length+d.length,x=new Os(o,hs(ks,Hs,e,{side:Rt,defines:{PEOPLE:""}}),f),_=new Float32Array(f*3).map(()=>0),m=new Float32Array(f*2);for(let v=0;v<f;v++)_.set(l[Math.floor(a()*l.length)],v*3),m.set([a()*6,v<c.length?c[v].speed:v<c.length+u.length?0:.45],v*2);o.setAttribute("aCoat",new oi(_,3)),o.setAttribute("aWalk",new oi(m,2)),x.frustumCulled=!1;let p=new Ce,y=(v,E,T,S,g)=>x.setMatrixAt(v,p.makeRotationY(S).scale(C(g,g,g)).setPosition(E,Math.max(0,je(E,T)),T));return u.forEach(([v,E,T],S)=>y(c.length+S,v,E,T,.98)),{mesh:x,walk:(v,E)=>{c.forEach((T,S)=>{if(T.z+=T.dir*T.speed*E,T.z<-112)T.dir=1;else if(T.z>9)T.dir=-1;y(S,T.x+Ot(T.z),T.z,T.dir<0?Math.PI:0,T.size)}),d.forEach((T,S)=>{T.a+=T.pace/T.r*E;let g=T.pace>0?0:Math.PI;y(c.length+u.length+S,T.x+Math.cos(T.a)*T.r,T.z+Math.sin(T.a)*T.r,-T.a+g,T.size)}),x.instanceMatrix.needsUpdate=!0}}}async function Hf(e,t,n,i){let s=n?{LITE:""}:{},r=[],o=[],a=[],l=Kc.length*2+5,c=0,h=async()=>{i(c++/l),await Av()};for(let[z,Y]of Kc.entries()){await h();let Me=new pi(1200+z*17,Y.landmark);Y.build(Me,r,o),a.push(Me)}await h();let u=new pi(4242),d=new $c(u,r);a.push(u);let f=d.shade(t),x=new Ic(a.map((z)=>z.lights)),_=new bn,m=new bn,p=new bn,y=hs(ks,Hs,e,{side:Rt,defines:s}),v=hs(Vo,Xo,{...e,uBoost:{value:1}},{...us,defines:s}),E=[],T=[],S=!0;for(let z=a.shift();z;z=a.shift()){if(await h(),S){_.add(new ut(Xs(z,x.bake(z.pos,z.nor)),y));let Y=new Fn(jc(z),v);Y.onBeforeRender=()=>{v.uniforms.uBoost.value=1,v.uniformsNeedUpdate=!0},m.add(Y),S=!1;continue}E.push(...Cv(z,x.bake(z.pos,z.nor),y)),T.push(...Pv(z,v))}for(let z of E)_.add(...[z.main,z.trim].filter((Y)=>Y!==void 0));m.add(...T.map((z)=>z.points));let g=hs(jd,ef,e,{side:Rt,defines:s}),M=Fi(-104,104,190,1.35),R=[92,0,-60,-120,-200,-300,-400,-516];for(let z=0;z<R.length-1;z++){if(z%3===0)await h();p.add(new ut(ia(M,Fi(R[z],R[z+1],Math.round((R[z]-R[z+1])/1.1)),x,o,t,f,1.5),g))}p.add(new ut(ia(Fi(Oi.x0,Oi.x1,165),Fi(Oi.z1,Oi.z0,165),x,o,t,f),g)),p.add(new ut(ia(Fi(104,560,70),Fi(-300,-860,90),x,[],t,f),g)),p.add(new ut(ia(Fi(36,104,30),Fi(-516,-860,60),x,[],t,f),g));let F=new ut(new nn(it.r,72,48),hs(nf,sf,e,{...us,side:Rt}));F.position.set(0,it.y,it.z),p.add(F);let N=n?1300:2600,W=Pi(3),O=new mt;O.setAttribute("position",Jt(Array.from({length:N*3},W),3)),O.setAttribute("aSeed",Jt(Array.from({length:N*3},W),3));let B=new Fn(O,hs(cf,hf,e,us));B.frustumCulled=!1,p.add(B);let Z=d.blocks(hs(ks,Hs,e,{side:Rt,defines:{...s,SCATTER:""}}),x);for(let{mesh:z,simple:Y}of Z)p.add(z,...Y?[Y]:[]);let Q=(z,Y)=>z.distanceTo(Y.center)-Y.radius,H=(z,{scenery:Y,reach:Me,detail:be})=>{let ee=Me*.5;for(let{main:re,trim:ve,bounds:Ue,landmark:Pe}of E){let Ee=Q(z,Ue);if(re)re.visible=Pe||Ee<Me;if(ve)ve.visible=Ee<(Pe?ee:be)}for(let re of T)re.share=Math.min(1,Math.max(.1,(re.landmark?ee:be)/Math.max(1,Q(z,re.bounds)))),re.points.geometry.setDrawRange(0,Math.ceil(re.total*re.share));for(let{mesh:re,simple:ve,total:Ue}of Z){let Pe=Q(z,re.boundingSphere)<Me*.22;if(re.visible=Pe||!ve,re.count=Math.ceil(Ue*Y),!ve)continue;ve.visible=!Pe,ve.count=re.count}},ne=Lv(e);_.add(ne.mesh);for(let z of[_,m,p])Rv(z);return i(1),{solid:_,lights:m,unmirrored:p,solids:r,prune:H,walkPeople:ne.walk}}var Gf=7.5,sa=1.5;function Nv(){let e=[[.8,7]];for(let r=-4;r>-116;r-=8)e.push([Ot(r),r]);e.push([0,-116],[-8,-126],[-12.6,-140],[-8,-154],[0,-165],[0,-212],[0,-350],[0,-384],[4.7,-388.5],[4.7,-395.5],[0,-400],[0,-430],[9,-440],[17,-446],[8,-456],[0,-463],[0,-473.6]);let t=[],n=0,i=(r,o)=>{n=Di(r,o,n),t.push(C(r,n,o))};for(let r=1;r<e.length;r++){let[o,a]=e[r-1],[l,c]=e[r],h=Math.max(1,Math.round(Math.hypot(l-o,c-a)/sa));for(let u=0;u<h;u++)i(o+(l-o)*u/h,a+(c-a)*u/h)}let s=Math.round(Math.PI*2*dt.r/sa);for(let r=1;r<=s;r++){let o=Wo(r/s*Math.PI*2);t.push(C(o.x,o.y,o.z))}return t.push(C(Xe.x,Xe.y,Xe.z),C(Xe.x+1.6,Xe.y,Xe.z+7.3)),t}class eh{group=new bn;route=Nv();position=C(0,2,0);velocity=C(0,0,0);body;dust;before=C(0,0,0);here=0;constructor(e){this.body=new ut(new Bn(1,1),new wt({vertexShader:rf,fragmentShader:of,uniforms:{...e,uAt:{value:this.position},uTilt:{value:0}},...us,side:Rt})),this.dust=new wr(e,110,2.4,.11),this.body.frustumCulled=!1,this.group.add(this.body,this.dust.points)}gather(e){this.here=this.nearest(e,0,this.route.length-1),this.position.copy(this.goal(e,this.here+2)),this.before.copy(this.position),this.velocity.set(0,0,0)}update(e,t,n,i){this.here=this.nearest(n,this.here-14,this.here+22);let s=i.map((h)=>this.nearest(C(h.x,h.y,h.z),0,this.route.length-1)),r=s.filter((h)=>h>this.here+1),o=r.length>0?Math.min(...r):s.length>0?Math.max(...s):this.route.length-1,a=It(o-this.here,-Gf/sa,Gf/sa),l=this.goal(n,this.here+a);l.x+=Math.sin(e*1.3)*.7,l.y+=Math.sin(e*2.1)*.28,l.z+=Math.cos(e*1.1)*.5;let c=l.sub(this.position);this.velocity.addScaledVector(c,t*5.5).multiplyScalar(Math.exp(-t*3.1)),this.position.addScaledVector(this.velocity,t),this.body.material.uniforms.uTilt.value=It(this.velocity.length()*.06,0,.5),this.dust.shed(e,t,12+this.velocity.length()*5,this.before,this.position,.16),this.before.copy(this.position)}goal(e,t){let n=this.route[It(Math.round(t),0,this.route.length-1)];return C(n.x,Math.max(n.y,e.y-1)+1.75,n.z)}nearest(e,t,n){let i=0,s=1/0;for(let r=Math.max(0,t);r<=Math.min(this.route.length-1,n);r++){let o=this.route[r].distanceToSquared(e);if(o<s)s=o,i=r}return i}}var th=1536,Wf=512,nh=12;class ih{renderer;target=new kt(th,Wf,{type:tn,depthBuffer:!1,generateMipmaps:!1});camera=new ss(-1,1,1,-1,0,1);stage=new Ri;strip=-1;constructor(e,t){this.renderer=e;this.target.texture.wrapS=Ds;let n=new ut(new Bn(2,2),new wt({vertexShader:Yo,fragmentShader:qo,uniforms:t,depthTest:!1,depthWrite:!1,defines:{AURORA_STEPS:12,SKY_BAKE:""}}));n.frustumCulled=!1,this.stage.add(n)}refresh(){let e=this.strip<0;this.strip=e?0:(this.strip+1)%nh,this.target.scissorTest=!e,this.target.scissor.set(this.strip*th/nh,0,th/nh,Wf),this.renderer.setRenderTarget(this.target),this.renderer.render(this.stage,this.camera)}}var sh=6,ra=(e=0,t=!1)=>new kt(1,1,{type:tn,samples:e,depthBuffer:t,generateMipmaps:!1});class rh{renderer;scene=ra(0,!0);shade=new kt(1,1,{depthBuffer:!1});shadePass=oa(pf,{uMap:null,uTexel:new Se,uLens:new Mt});shading=!1;down=Array.from({length:sh},()=>ra());up=Array.from({length:sh-1},()=>ra());camera=new ss(-1,1,1,-1,0,1);quad=new ut(new Bn(2,2));stage=new Ri().add(this.quad);downPass=oa(uf,{uMap:null,uTexel:new Se,uFirst:0});upPass=oa(df,{uMap:null,uTexel:new Se,uGain:.86});finalPass=oa(ff,{uMap:null,uBloom:null,uShade:null,uShading:0,uTime:0,uFade:0});constructor(e){this.renderer=e;this.quad.frustumCulled=!1,this.upPass.blending=wi,this.upPass.blendSrc=Nn,this.upPass.blendDst=Nn}resize(e,t,n,i){if(this.scene.samples!==n||this.shading!==i){if(this.scene.dispose(),this.scene=ra(n,!0),this.shading=i,i)this.scene.depthTexture=new Yn(e,t,Xn)}this.shade.setSize(Math.max(2,e>>1),Math.max(2,t>>1)),this.scene.setSize(e,t),this.down.forEach((s,r)=>s.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.up.forEach((s,r)=>s.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1)))}render(e,t,n){if(this.shading){let r=n.projectionMatrix.elements;this.shadePass.uniforms.uLens.value.set(n.near,n.far,1/r[0],1/r[5]),this.draw(this.shadePass,{texture:this.scene.depthTexture,width:this.scene.width,height:this.scene.height},this.shade)}let i=this.scene;this.down.forEach((r,o)=>{this.downPass.uniforms.uFirst.value=o===0?1:0,this.draw(this.downPass,i,r),i=r});for(let r=sh-2;r>=0;r--)this.copyInto(this.down[r],this.up[r]),this.draw(this.upPass,i,this.up[r],!1),i=this.up[r];let s=this.finalPass.uniforms;s.uBloom.value=i.texture,s.uShade.value=this.shade.texture,s.uShading.value=this.shading?1:0,s.uTime.value=e,s.uFade.value=t,this.draw(this.finalPass,this.scene,null)}copyInto(e,t){this.downPass.uniforms.uFirst.value=0,this.draw(this.downPass,e,t)}draw(e,t,n,i=!0){e.uniforms.uMap.value=t.texture,e.uniforms.uTexel?.value.set(1/t.width,1/t.height),this.quad.material=e,this.renderer.setRenderTarget(n),this.renderer.autoClear=i,this.renderer.render(this.stage,this.camera),this.renderer.autoClear=!0}}function oa(e,t){let n=Object.fromEntries(Object.entries(t).map(([i,s])=>[i,{value:s}]));return new wt({vertexShader:Yo,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1})}var Vf=2,oh=3,qs=[{budget:.24,samples:0,mirror:.3,mirrorWorld:!1,scenery:.3,shading:!1,reach:150,detail:9},{budget:.4,samples:0,mirror:.32,mirrorWorld:!1,scenery:.45,shading:!1,reach:190,detail:12},{budget:.62,samples:4,mirror:.34,mirrorWorld:!1,scenery:.65,shading:!1,reach:230,detail:16},{budget:.95,samples:4,mirror:.38,mirrorWorld:!1,scenery:.85,shading:!1,reach:280,detail:22},{budget:1.7,samples:4,mirror:.5,mirrorWorld:!0,scenery:1,shading:!0,reach:420,detail:70},{budget:3.2,samples:4,mirror:.5,mirrorWorld:!0,scenery:1,shading:!0,reach:420,detail:90}];class ah{tier;ceiling;fixed;apply;fps=60;time=0;frames=0;settle=1.5;calm=0;before=0;origin=0;gap=!1;pinned=!1;constructor(e,t,n,i){this.tier=e;this.ceiling=t;this.fixed=n;this.apply=i;i(qs[e])}tick(e){let t=e>.5,n=t&&!this.gap;if(this.gap=t,n)return;if(this.settle>0){this.settle-=e;return}if(this.time+=e,this.frames++,this.time<1.2)return;if(this.fps=this.frames/this.time,this.time=0,this.frames=0,this.fixed||this.pinned)return;if(this.before>24&&this.fps<this.before*1.08){if(this.origin-this.tier<2&&this.tier>0)return this.change(this.tier-1);return this.pinned=!0,this.change(this.origin)}if(this.before=0,this.fps<50&&this.tier>0)this.before=this.fps,this.origin=this.tier,this.ceiling=this.tier-1,this.change(this.tier-1);else if(this.fps>57&&this.tier<this.ceiling){if(this.calm++,this.calm>=3)this.change(this.tier+1)}else this.calm=0}change(e){this.tier=e,this.calm=0,this.settle=.6,this.apply(qs[e])}}var Dv=42,lh=1.9,ds=[.16,.085,.05],Uv=[.6,.55,.5],aa=[.32,.2,.1],Ys=[.55,.02,.025],ch=[.95,.52,.12],la=[.75,.78,.9],Xf=[.02,.015,.02];function Nr(e,t,n,i,s){e.floating(.28,i*2.4,()=>{e.within((r)=>{r.x+=t,r.z+=n},()=>{e.mesh(new nn(1,12,9).scale(.42,.48,1.05).translate(0,1.75,0),ds,I.plaster),e.mesh(new nn(1,9,7).scale(.36,.44,.5).translate(0,1.95,.75),ds,I.plaster),e.tube([C(0,2.05,.85),C(0,2.55,1.25),C(0,2.95,1.4)],.2,ds,I.plaster,7,6),e.mesh(new nn(1,9,7).scale(.2,.21,.42).rotateX(.25).translate(0,3.02,1.68),ds,I.plaster),e.ball(.17,0,2.05,-1.1,Uv,I.plaster,7);for(let r of[-1,1]){let o=.9+.12*i;e.tube([C(r*.24,1.6,.75),C(r*.26,1.1,.75+o),C(r*.26,.62+.2*r,1.05+o)],.085,ds,I.plaster,5,7),e.tube([C(r*.24,1.6,-.75),C(r*.26,1.05,-1.05-o*.6),C(r*.26,.5-.15*r,-1.5-o*.7)],.09,ds,I.plaster,5,7),e.rod(C(r*.15,3.15,1.45),C(r*.38,3.2,1.35),.06,ds,I.plaster);let a=[C(r*.1,3.18,1.45),C(r*.42,3.6,1.2),C(r*.62,4.15,1.3),C(r*.48,4.6,1.62)];e.tube(a,.055,aa,I.plaster,5,9),e.rod(a[1],C(r*.5,3.75,1.65),.04,aa,I.plaster),e.rod(a[2],C(r*.95,4.45,1.2),.04,aa,I.plaster),e.rod(a[2],C(r*.66,4.45,.95),.035,aa,I.plaster)}e.mesh(new Xt(.47,.06,5,14).scale(.9,1.05,1).translate(0,1.76,.35),Ys,I.plaster);for(let r=0;r<9;r++){let o=r/9*Math.PI*2;e.bulb(C(Math.cos(o)*.46,1.76+Math.sin(o)*.52,.42),e.pick(r%3?Te:_t),.2,0,e.rnd(),0)}if(s)e.ball(.12,0,2.95,2.1,[1,.05,.02],I.glow,8),e.bulb(C(0,2.95,2.16),[1,.05,.025],1.7,0,.5,0)})})}function Fv(e){let t=[[1.5,.75],[1.35,.55],[0,.5],[-1.5,.55],[-1.95,1.2],[-2.05,2.5]];for(let n of[-1,1]){e.sheet(5,2,(i,s)=>{let[r,o]=t[Math.round(i*5)];return[n*(.95+.12*s),o+s*(.55+.75*i*i),r]},Ys,I.plaster),e.tube([C(n*.85,.02,-2.3),C(n*.85,0,0),C(n*.85,.02,1.9),C(n*.85,.55,2.7),C(n*.85,1.25,2.55),C(n*.85,1.2,2.15)],.075,ch,I.chrome,6,26);for(let i of[-1.4,0,1.2])e.rod(C(n*.85,0,i),C(n*.9,.6,i),.05,ch,I.chrome);e.garland(t.map(([i,s],r)=>C(n*1.1,s+.55+.75*(r/5)**2,i)),{density:6,spread:.03,size:.2,leafy:!1,colors:[...Te,..._t]})}e.sheet(5,1,(n,i)=>{let[s,r]=t[Math.round(n*5)];return[(i-.5)*2,r,s]},Xf,I.plaster),e.mesh(new nn(1,12,9).scale(.62,.78,.58).translate(0,1.75,-.1),Ys,I.plaster),e.mesh(new Xt(.58,.08,5,16).rotateX(Math.PI/2).translate(0,1.6,-.1),Xf,I.plaster),e.ball(.31,0,2.68,0,[.42,.2,.14],I.plaster,10),e.mesh(new nn(1,10,8).scale(.3,.36,.2).translate(0,2.45,.2),la,I.plaster),e.mesh(new Xt(.29,.085,6,14).rotateX(Math.PI/2).translate(0,2.85,0),la,I.plaster),e.mesh(new Ht(.29,.8,10).rotateX(-.4).translate(0,3.2,-.14),Ys,I.plaster),e.ball(.12,0,3.55,-.34,la,I.plaster,7),e.tube([C(-.5,2.1,0),C(-.95,2.5,.15),C(-1.05,3.1,.2)],.17,Ys,I.plaster,6,6),e.ball(.17,-1.06,3.22,.2,la,I.plaster,7),e.tube([C(.5,2.1,0),C(.75,1.8,.5),C(.4,1.75,.95)],.17,Ys,I.plaster,6,6),e.mesh(new nn(1,12,9).scale(.85,1.05,.7).translate(0,1.95,-1.3),[.2,.1,.05],I.plaster),e.bulb(C(0,1.6,1.6),[1,.5,.16],1.6,0,.5,0)}class hh{body;lamps;trail;dust;placed=new Ce;centre=new L;tail=new L;phase=Math.PI*.7;started=!1;constructor(e){let t=new pi(2412);t.within((i)=>{i.z-=9},()=>Fv(t)),Nr(t,-1,-2.8,0,!1),Nr(t,1,-2.8,1,!1),Nr(t,-1,1.6,2,!1),Nr(t,1,1.6,3,!1),Nr(t,0,6,4,!0);for(let i of[-1,1])t.rod(C(i*.5,1.5,-7.6),C(i*.35,1.9,6),.035,ch,I.glow,3);let n={...e,uPlace:{value:this.placed}};this.body=new ut(Xs(t,new Float32Array(t.pos.length).map((i,s)=>[.5,.22,.09][s%3])),new wt({vertexShader:ks,fragmentShader:Hs,uniforms:n,side:Rt,defines:{PLACED:""}})),this.lamps=new Fn(jc(t),new wt({vertexShader:Vo,fragmentShader:Xo,uniforms:n,defines:{PLACED:""},...us})),this.dust=new wr(e,1500,11,1.35),this.trail=this.dust.points,this.body.frustumCulled=this.lamps.frustumCulled=!1}at(e,t){let n=(1-Math.cos(e))/2;return t.set(this.centre.x+105*Math.sin(e*2)+8*n,this.centre.y+21+53*n,this.centre.z-124*n+6)}update(e,t,n){let i=80*Ye(-205,-235,n.z)*Ye(-370,-340,n.z),s=C(n.x+i,n.y,n.z);if(!this.started||this.centre.distanceTo(s)>160)this.centre.copy(s);else this.centre.lerp(s,1-Math.exp(-t*.25));this.phase+=t*Math.PI*2/Dv;let r=this.at(this.phase,C(0,0,0)),o=this.at(this.phase+.02,C(0,0,0)).sub(r).normalize(),a=this.at(this.phase+.12,C(0,0,0)).sub(r).normalize(),l=C(0,1,0).cross(o).normalize(),c=o.clone().cross(l).addScaledVector(l,a.dot(l)*1.6).normalize();l.copy(c).cross(o).normalize(),this.placed.makeBasis(l.multiplyScalar(lh),c.multiplyScalar(lh),o.multiplyScalar(lh)).setPosition(r);let h=C(0,.9,-11.5).applyMatrix4(this.placed);if(this.started&&this.tail.distanceTo(h)<20)this.dust.shed(e,t,130,this.tail,h,2.6);this.tail.copy(h),this.started=!0}}var Ov=1.62,Bv=4.2,zv=8.6,kv=9,_i=(e)=>document.querySelector(e),ca=_i("#view"),ha=_i("#intro"),Js=_i("#start"),qf=_i("#start span"),Hv=_i("#hud"),Gv=new URLSearchParams(location.search),uh=(e)=>{let t=Number.parseFloat(Gv.get(e)??"");return Number.isFinite(t)?t:void 0},Zs=matchMedia("(hover: none) and (pointer: coarse)").matches,ua=matchMedia("(prefers-reduced-motion: reduce)").matches;_i("#upright").addEventListener("click",()=>document.body.classList.add("upright"));async function Wv(){let e=new wc({canvas:ca,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});e.setPixelRatio(1),e.setClearColor(0,1);let t=new L(.06,.6,-1).normalize(),n=new kt(4,4,{type:tn,generateMipmaps:!1}),i={uMoon:{value:t},uSun:{value:new L(1,.17,-.12).normalize()},uEye:{value:new L},uTime:{value:0},uFog:{value:.005714285714285714},uNoise:{value:qd()},uMirror:{value:0},uMirrorMatrix:{value:new Ce},uReflection:{value:n.texture},uPixels:{value:600},uBoost:{value:1},uBall:{value:new L(0,it.y,it.z)},uTree:{value:new L(0,Er.y,Er.z)},uAurora:{value:.35},uMeteorHead:{value:new L(0,1,0)},uMeteorTail:{value:new L(0,1,.1)},uMeteor:{value:0},uReveal:{value:0}},s=await Hf(i,t,Zs,(oe)=>{Js.style.setProperty("--done",`${Math.round(oe*100)}%`)}),r=Zs?new ih(e,i):void 0,o=new ut(new _r(1,4),new wt({vertexShader:tf,fragmentShader:qo,uniforms:{...i,uPanorama:{value:r?.target.texture??null}},side:Rt,depthWrite:!1,defines:r?{SKY_READ:""}:{AURORA_STEPS:16}}));o.frustumCulled=!1,o.renderOrder=5;let a=new eh(i);s.unmirrored.add(a.group);let l=new hh(i);s.solid.add(l.body),s.lights.add(l.lamps,l.trail);let c=new Ri().add(s.solid,s.lights,s.unmirrored,o);for(let oe of[s.solid,s.lights,s.unmirrored])oe.updateMatrixWorld(!0);let h=new an(70,1,.12,1500);h.rotation.order="YXZ";let u=new an,d=new rh(e),f=qs[0],x=1,_=68,m=()=>{let oe=innerWidth,pe=innerHeight,te=Math.min(devicePixelRatio||1,Math.sqrt(f.budget*1e6/(oe*pe))),qe=Math.round(oe*te);x=Math.round(pe*te),e.setSize(qe,x,!1),d.resize(qe,x,f.samples,f.shading),n.setSize(Math.round(qe*f.mirror),Math.round(x*f.mirror)),h.aspect=oe/pe,_=oe<pe?80:68,h.fov=_,h.updateProjectionMatrix()},p=uh("q"),y=new ah(p!==void 0?It(Math.trunc(p),0,qs.length-1):Zs?Vf:oh+1,Zs?oh:qs.length-1,p!==void 0,(oe)=>{f=oe,m()});addEventListener("resize",m);let v=new Cc(ca),E=new Ac,T=Zt[It(Math.trunc(uh("spot")??1)-1,0,Zt.length-1)],S=new L(T.x,0,T.z);S.y=Di(S.x,S.z,99),v.yaw=uh("yaw")??T.yaw,v.pitch=T.pitch,a.gather(S);let g=new Se,M=new Set,R=!1,F=_i("#list"),N=_i("#places"),W=(oe)=>{F.hidden=!oe,N.setAttribute("aria-expanded",String(oe))},O=Zt.map((oe,pe)=>{let te=document.createElement("button");return te.type="button",te.textContent=oe.name,te.addEventListener("click",()=>{if(W(!1),!Zs)v.lock();ve(pe)}),F.append(te),te});N.addEventListener("click",()=>W(Boolean(F.hidden))),ca.addEventListener("pointerdown",()=>W(!1)),addEventListener("keydown",(oe)=>{let pe=Number(oe.key);if(R&&!oe.ctrlKey&&!oe.metaKey&&pe>=1&&pe<=Zt.length)ve(pe-1);if(oe.key==="Escape")W(!1)});let B=0,Z=0,Q=Zt.map((oe)=>new L(oe.x,Di(oe.x,oe.z,99),oe.z)),H=13,ne=2,z={yaw:-2.95,pitch:-.19},Y,Me=()=>{let oe=Math.PI*2;if(ua)S.copy(Q[Q.length-1]),Object.assign(v,z);else Y={t:0,yaw:((v.yaw+1.6)%oe+oe)%oe-1.6,pitch:v.pitch,from:S.clone()};g.set(0,0),E.swell(!0),setTimeout(()=>{E.swell(!1)},(H+9)*1e3)},be=(oe)=>{if(!Y)return;if(Y.t+=oe,Y.t<ne)v.stir=0;if(v.stir>.35||Y.t>=H){Y=void 0;return}let pe=Ye(0,1,Y.t/H);S.lerpVectors(Y.from,Q[Q.length-1],Ye(0,.4,Y.t/H)),v.yaw=Ct(Y.yaw,z.yaw,pe),v.pitch=Ct(Y.pitch,z.pitch,pe)+.16*Math.sin(pe*Math.PI)},ee,re=(oe,pe)=>oe+Math.atan2(Math.sin(pe-oe),Math.cos(pe-oe)),ve=(oe)=>{if(!R||ee)return;let pe=S.distanceTo(Q[oe]),te=pe<4?v.yaw:re(v.yaw,Math.atan2(S.x-Q[oe].x,S.z-Q[oe].z));Y=void 0,ee={t:0,length:ua?.01:It(1.6+pe/130,1.6,5),from:S.clone(),yaw:v.yaw,pitch:v.pitch,heading:te,to:oe},g.set(0,0)},Ue=(oe)=>{let pe=ee;pe.t=Math.min(1,pe.t+oe/pe.length);let te=Zt[pe.to],qe=Ye(0,1,pe.t),Ne=Math.min(46,6+pe.from.distanceTo(Q[pe.to])*.14);S.lerpVectors(pe.from,Q[pe.to],qe),S.y+=Ne*Math.sin(qe*Math.PI);let Be=Ye(135,25,Math.abs(S.z-Ii.z))*Ye(45,68,S.y);S.x-=74*Be;let Et=Ye(0,.35,pe.t),A=Ye(.6,1,pe.t),b=Ct(pe.yaw,pe.heading,Et);if(v.yaw=Ct(b,re(pe.heading,te.yaw),A)-.5*Be*Math.sign(Math.cos(pe.heading)),v.pitch=Ct(Ct(pe.pitch,-.2,Et),te.pitch,A),pe.t<1)return;S.copy(Q[pe.to]),ee=void 0,a.gather(S),Pe(pe.to)},Pe=(oe)=>{let pe=Zt[oe];if(M.has(pe.name))return;if(M.size>0)E.chime();if(M.add(pe.name),O[oe].classList.add("seen"),oe===Zt.length-1)Me()},Ee=(oe)=>{let pe=v.walk(),te=pe.run?zv:Bv,qe=Math.sin(v.yaw),Ne=Math.cos(v.yaw),Be=1-Math.exp(-oe*9);g.x+=((pe.x*Ne-pe.y*qe)*te-g.x)*Be,g.y+=((-pe.x*qe-pe.y*Ne)*te-g.y)*Be;let Et=S.clone();S.x+=g.x*oe,S.z+=g.y*oe,Qd(S,Et.x);let A=as(S.z),b=S.y-je(S.x,S.z);for(let j of s.solids){let ae=S.x-j.x,ce=S.z-j.z,q=j.r+.35,K=Math.hypot(ae,ce);if(K<q&&K>.001&&b<3)S.x=j.x+ae/K*q,S.z=j.z+ce/K*q}let k=Di(S.x,S.z,S.y);S.y+=(k-S.y)*(1-Math.exp(-oe*14));let se=Math.hypot(S.x-Et.x,S.z-Et.z);if(B+=se,Z+=se,B>(pe.run?1.25:.82)){B=0;let ae=A>0&&Math.abs(S.y-A)<.4&&Math.abs(S.x)<cn.half||Li(S.x,S.z)>.5?"ice":Ni(S.x,S.z)>.6?"stone":"snow";E.footstep(ae,pe.run)}Zt.forEach((j,ae)=>{if((ae===Zt.length-1?Math.hypot(S.x-Xe.x,S.z-Xe.z)<Xe.r:Math.hypot(S.x-j.x,S.z-j.z)<kv)&&Math.abs(S.y-Q[ae].y)<3)Pe(ae)})},rt=9,Ze=2,We=new L,ft=new L,ot=(oe)=>{if(rt+=oe,rt>Ze){rt=0,Ze=2.5+Math.random()*5;let te=v.yaw+(Math.random()-.5)*1.6;We.set(-Math.sin(te),.55+Math.random()*.6,-Math.cos(te)).normalize(),ft.set(Math.cos(te)*(Math.random()<.5?-1:1),-.4-Math.random()*.5,Math.sin(te)*.3).multiplyScalar(.55)}let pe=rt/1.1;if(i.uMeteor.value=pe<1?Math.sin(pe*Math.PI):0,i.uMeteorHead.value.copy(We).addScaledVector(ft,pe).normalize(),i.uMeteorTail.value.copy(We).addScaledVector(ft,Math.max(0,pe-.32)).normalize(),i.uMeteorHead.value.distanceToSquared(i.uMeteorTail.value)<1e-6)i.uMeteor.value=0},vt=new L,Tt=new Ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Bt=()=>{h.getWorldDirection(vt),u.position.set(h.position.x,-h.position.y,h.position.z),u.up.set(0,1,0),u.lookAt(u.position.x+vt.x,u.position.y-vt.y,u.position.z+vt.z),u.updateMatrixWorld(),u.projectionMatrix.copy(h.projectionMatrix),u.projectionMatrixInverse.copy(h.projectionMatrixInverse),i.uMirrorMatrix.value.copy(Tt).multiply(u.projectionMatrix).multiply(u.matrixWorldInverse),i.uMirror.value=1,i.uEye.value.copy(u.position),i.uPixels.value=n.height/2*h.projectionMatrix.elements[5],s.unmirrored.visible=!1,s.solid.visible=f.mirrorWorld,i.uReflection.value=null,e.setRenderTarget(n),e.render(c,u),i.uReflection.value=n.texture,s.unmirrored.visible=s.solid.visible=!0,i.uMirror.value=0},un=performance.now(),ct=0,Pt=0,rn=0,Yt=(oe)=>{let pe=(oe-un)/1e3;un=oe;let te=Math.min(pe,.05);if(ct+=te,Pt=Math.min(1,Pt+te*.8),ee)Ue(te);else if(R)if(Y)be(te);else Ee(te);let qe=R||ua?0:1;h.position.set(S.x+Math.sin(ct*.21)*.5*qe,S.y+Ov+(ua?0:Math.sin(Z*3.8)*.028),S.z),h.rotation.set(v.pitch+Math.sin(ct*.17)*.025*qe,v.yaw+Math.sin(ct*.13)*.07*qe,0),h.updateMatrixWorld(),s.walkPeople(ct,te),ot(te),l.update(ct,te,h.position),a.update(ct,te,S,ee?[]:Q.filter((Et,A)=>!M.has(Zt[A].name)));let Ne=Ye(26,58,S.y)*Ye(-300,-440,S.z);i.uReveal.value=Ne,i.uFog.value=Ct(.005714285714285714,.0019230769230769232,Ne);let Be=_+11*Ne*Ye(Xe.r+6,Xe.r-2,Math.hypot(S.x-Xe.x,S.z-Xe.z));if(Math.abs(Be-h.fov)>.01)h.fov+=(Be-h.fov)*(1-Math.exp(-te*.7)),h.updateProjectionMatrix();if(i.uTime.value=ct,i.uAurora.value=(.45+.55*Ye(-110,-230,S.z))*(1-.95*Ye(-415,-440,S.z)*(1-Ne))+.35*Ne,rn++%20===0)s.prune(h.position,f),E.blend(Ye(80,14,Math.hypot(S.x-Xe.x,S.y-Xe.y,S.z-Xe.z)));if(r?.refresh(),S.z>-432||S.y>20)Bt();i.uEye.value.copy(h.position),i.uPixels.value=x/2*h.projectionMatrix.elements[5],e.setRenderTarget(d.scene),e.render(c,h),d.render(ct,Pt,h),y.tick(pe)};e.compile(c,h),e.setAnimationLoop(Yt),Object.assign(window,{dreamworld:()=>({fps:Math.round(y.fps),tier:y.tier,x:S.x,y:S.y,z:S.z,yaw:v.yaw,pitch:v.pitch,found:[...M]})}),ca.addEventListener("webglcontextrestored",()=>location.reload());let dn=0,U=(oe=2600)=>{document.body.classList.remove("quiet"),clearTimeout(dn),dn=window.setTimeout(()=>document.body.classList.add("quiet"),oe)};addEventListener("pointerdown",()=>{if(R)U()}),qf.textContent="들어가기",Js.classList.add("ready"),Js.disabled=!1,Js.addEventListener("click",()=>{if(R=!0,document.body.classList.add("playing"),v.enabled=!0,E.start(),!Zs)v.lock();ha.classList.add("leaving"),ha.addEventListener("transitionend",(oe)=>{if(oe.target===ha&&oe.propertyName==="opacity")ha.hidden=!0}),Hv.hidden=!1,U(6e3),Pe(Zt.indexOf(T)),Js.blur()}),document.addEventListener("pointerlockchange",()=>{if(document.body.classList.toggle("paused",R&&document.pointerLockElement===null),R)U()});let fn=(oe,pe)=>{let te=_i(oe);te.addEventListener("click",()=>{let qe=te.getAttribute("aria-pressed")!=="true";te.setAttribute("aria-pressed",String(qe)),pe(qe),te.blur()})};fn("#music",(oe)=>E.setMusic(oe)),fn("#steps",(oe)=>E.setEffects(oe))}Wv().catch((e)=>{console.error(e),qf.textContent="이 브라우저에서는 3D 화면을 열 수 없어요",Js.classList.add("ready")});
