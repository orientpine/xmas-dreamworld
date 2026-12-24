var Oh="188";var Bh=0,Ta=1,zh=2;var tr=1,kh=2,Es=3,ws=0,dn=1,Ae=2,Gi=0,er=1,Aa=2,Ra=3,Ca=4,Si=5;var Ts=100,Hh=101,Gh=102,Vh=103,Wh=104,Xh=200,Pn=201,qh=202,Yh=203,Zh=204,Jh=205,$h=206,Kh=207,Qh=208,jh=209,tu=210,eu=211,nu=212,iu=213,su=214,ru=0,ou=1,au=2,Pa=3,lu=4,cu=5,hu=6,uu=7,du=0,fu=1,pu=2,Gn=0,Ia=1,La=2,Na=3,Da=4,Ua=5,Fa=6,Oa=7;var Vi=301,bi=302,nr=303,ir=304,As=1e3,eo=1001,mu=1002,xn=1003,no=1004;var Ba=1005;var fn=1006,gu=1007;var Ei=1008;var In=1009,xu=1010,_u=1011,sr=1012,za=1013,Vn=1014,Wn=1015,tn=1016,ka=1017,Ha=1018,Wi=1020,vu=35902,yu=35899,Mu=1021,Su=1022,si=1023,Xi=1026,ri=1027,bu=1028,Ga=1029,qi=1030,Va=1031;var Wa=1033,io=33776,so=33777,ro=33778,oo=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,Ja=36196,$a=37492,Ka=37496,Qa=37488,ja=37489,ao=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,xl=36495,_l=36283,vl=36284,lo=36285,yl=36286;var Ml=0,Eu=1,Yi="",wu="srgb",Sl="srgb-linear",bl="linear",xe="srgb";var Tu=512,Au=513,Ru=514,El=515,Cu=516,Pu=517,wl=518,Tl=519;var Al="300 es",Rl=2e3;function Tf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Af={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Af.Float16Array=Float16Array;function Rf(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function js(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Iu(){let t=js("canvas");return t.style.display="block",t}var rh={},Ms=null;function Cl(...t){let e="THREE."+t.shift();if(Ms)Ms("log",e,...t);else console.log(e,...t)}function Lu(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function zt(...t){t=Lu(t);let e="THREE."+t.shift();if(Ms)Ms("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function kt(...t){t=Lu(t);let e="THREE."+t.shift();if(Ms)Ms("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Hn(...t){let e=t.join(" ");if(e in rh)return;rh[e]=!0,zt(...t)}function Nu(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Du={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class oi{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=1234567,Js=Math.PI/180,Ss=180/Math.PI;function Rs(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[t&255]+Ke[t>>8&255]+Ke[t>>16&255]+Ke[t>>24&255]+"-"+Ke[e&255]+Ke[e>>8&255]+"-"+Ke[e>>16&15|64]+Ke[e>>24&255]+"-"+Ke[n&63|128]+Ke[n>>8&255]+"-"+Ke[n>>16&255]+Ke[n>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function $t(t,e,n){return Math.max(e,Math.min(n,t))}function Pl(t,e){return(t%e+e)%e}function Cf(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Pf(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function $s(t,e,n){return(1-n)*t+n*e}function If(t,e,n,i){return $s(t,e,1-Math.exp(-n*i))}function Lf(t,e=1){return e-Math.abs(Pl(t,e*2)-e)}function Nf(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function Df(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function Uf(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Ff(t,e){return t+Math.random()*(e-t)}function Of(t){return t*(.5-Math.random())}function Bf(t){if(t!==void 0)oh=t;let e=oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zf(t){return t*Js}function kf(t){return t*Ss}function Hf(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function Gf(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function rr(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Vf(t,e,n,i,s){let{cos:r,sin:o}=Math,a=r(n/2),l=o(n/2),c=r((e+i)/2),h=o((e+i)/2),u=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),x=o((i-e)/2);switch(s){case"XYX":t.set(a*h,l*u,l*d,a*c);break;case"YZY":t.set(l*d,a*h,l*u,a*c);break;case"ZXZ":t.set(l*u,l*d,a*h,a*c);break;case"XZX":t.set(a*h,l*x,l*p,a*c);break;case"YXY":t.set(l*p,a*h,l*x,a*c);break;case"ZYZ":t.set(l*x,l*p,a*h,a*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Il(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Il(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Fu(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Il(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var co={DEG2RAD:Js,RAD2DEG:Ss,generateUUID:Rs,clamp:$t,euclideanModulo:Pl,mapLinear:Cf,inverseLerp:Pf,lerp:$s,damp:If,pingpong:Lf,smoothstep:Nf,smootherstep:Df,randInt:Uf,randFloat:Ff,randFloatSpread:Of,seededRandom:Bf,degToRad:zf,radToDeg:kf,isPowerOfTwo:Hf,ceilPowerOfTwo:Gf,floorPowerOfTwo:rr,setQuaternionFromProperEuler:Vf,normalize:Fu,denormalize:Uu};class bt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ai{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],x=s[r+3];if(h!==x||a!==u||l!==d||c!==p){let _=a*u+l*d+c*p+h*x;if(_<0)u=-u,d=-d,p=-p,x=-x,_=-_;let m=1-o;if(_<.9995){let f=Math.acos(_),y=Math.sin(f);m=Math.sin(m*f)/y,o=Math.sin(o*f)/y,a=a*m+u*o,l=l*m+d*o,c=c*m+p*o,h=h*m+x*o}else{a=a*m+u*o,l=l*m+d*o,c=c*m+p*o,h=h*m+x*o;let f=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=f,l*=f,c*=f,h*=f}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return t[e]=o*p+c*h+a*d-l*u,t[e+1]=a*p+c*u+l*h-o*d,t[e+2]=l*p+c*d+o*u-a*h,t[e+3]=c*p-o*h-a*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<1e-8)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ea.copy(this).projectOnVector(t),this.sub(ea)}reflect(t){return this.sub(ea.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ea=new P,ah=new ai;class Wt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],x=i[0],_=i[3],m=i[6],f=i[1],y=i[4],v=i[7],E=i[2],T=i[5],S=i[8];return s[0]=r*x+o*f+a*E,s[3]=r*_+o*y+a*T,s[6]=r*m+o*v+a*S,s[1]=l*x+c*f+h*E,s[4]=l*_+c*y+h*T,s[7]=l*m+c*v+h*S,s[2]=u*x+d*f+p*E,s[5]=u*_+d*y+p*T,s[8]=u*m+d*v+p*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,u=o*a-c*s,d=l*s-r*a,p=e*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(i*l-c*n)*x,t[2]=(o*n-i*r)*x,t[3]=u*x,t[4]=(c*e-i*a)*x,t[5]=(i*s-o*e)*x,t[6]=d*x,t[7]=(n*a-l*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(na.makeScale(t,e)),this}rotate(t){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(na.makeRotation(-t)),this}translate(t,e){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(na.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var na=new Wt,lh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:lh,fromXYZ:ch,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:lh,fromXYZ:ch,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var ne=Wf();function ni(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ys(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var os;class Ll{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(os===void 0)os=js("canvas");os.width=t.width,os.height=t.height;let i=os.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ni(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(ni(e[n]/255)*255);else e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Xf=0;class or{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(ia(i[r].image));else s.push(ia(i[r]))}else s=ia(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function ia(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Ll.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return zt("Texture: Unable to serialize Texture."),{}}var qf=0,sa=new P;class je extends oi{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=je.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Rs(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sa).x}get height(){return this.source.getSize(sa).y}get depth(){return this.source.getSize(sa).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=300;je.DEFAULT_ANISOTROPY=1;class ye{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$t(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=.01,o=.1,a=t.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],p=a[9],x=a[2],_=a[6],m=a[10];if(Math.abs(c-u)<.01&&Math.abs(h-x)<.01&&Math.abs(p-_)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+x)<.1&&Math.abs(p+_)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(d+1)/2,E=(m+1)/2,T=(c+u)/4,S=(h+x)/4,g=(p+_)/4;if(y>v&&y>E)if(y<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(y),i=T/n,s=S/n;else if(v>E)if(v<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(v),n=T/i,s=g/i;else if(E<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(E),n=S/s,i=g/s;return this.set(n,i,s,e),this}let f=Math.sqrt((_-p)*(_-p)+(h-x)*(h-x)+(u-c)*(u-c));if(Math.abs(f)<.001)f=1;return this.x=(_-p)/f,this.y=(h-x)/f,this.z=(u-c)/f,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Nl extends oi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new je({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new or(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ze extends Nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ho extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dl extends je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Dt{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,u,d,p,x,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,u,d,p,x,_)}set(t,e,n,i,s,r,o,a,l,c,h,u,d,p,x,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=a,m[2]=l,m[6]=c,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/as.setFromMatrixColumn(t,0).length(),s=1/as.setFromMatrixColumn(t,1).length(),r=1/as.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*c,d=r*h,p=o*c,x=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-o*a,e[2]=x-u*l,e[6]=p+d*l,e[10]=r*a}else if(t.order==="YXZ"){let u=a*c,d=a*h,p=l*c,x=l*h;e[0]=u+x*o,e[4]=p*o-d,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=d*o-p,e[6]=x+u*o,e[10]=r*a}else if(t.order==="ZXY"){let u=a*c,d=a*h,p=l*c,x=l*h;e[0]=u-x*o,e[4]=-r*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*c,e[9]=x-u*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let u=r*c,d=r*h,p=o*c,x=o*h;e[0]=a*c,e[4]=p*l-d,e[8]=u*l+x,e[1]=a*h,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let u=r*a,d=r*l,p=o*a,x=o*l;e[0]=a*c,e[4]=x-u*h,e[8]=p*h+d,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=d*h+p,e[10]=u-x*h}else if(t.order==="XZY"){let u=r*a,d=r*l,p=o*a,x=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=u*h+x,e[5]=r*c,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*c,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yf,t,Zf)}lookAt(t,e,n){let i=this.elements;if(mn.subVectors(t,e),mn.lengthSq()===0)mn.z=1;if(mn.normalize(),xi.crossVectors(n,mn),xi.lengthSq()===0){if(Math.abs(n.z)===1)mn.x+=1e-4;else mn.z+=1e-4;mn.normalize(),xi.crossVectors(n,mn)}return xi.normalize(),Ar.crossVectors(mn,xi),i[0]=xi.x,i[4]=Ar.x,i[8]=mn.x,i[1]=xi.y,i[5]=Ar.y,i[9]=mn.y,i[2]=xi.z,i[6]=Ar.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],x=n[6],_=n[10],m=n[14],f=n[3],y=n[7],v=n[11],E=n[15],T=i[0],S=i[4],g=i[8],M=i[12],R=i[1],U=i[5],I=i[9],V=i[13],F=i[2],B=i[6],Z=i[10],j=i[14],H=i[3],nt=i[7],z=i[11],Y=i[15];return s[0]=r*T+o*R+a*F+l*H,s[4]=r*S+o*U+a*B+l*nt,s[8]=r*g+o*I+a*Z+l*z,s[12]=r*M+o*V+a*j+l*Y,s[1]=c*T+h*R+u*F+d*H,s[5]=c*S+h*U+u*B+d*nt,s[9]=c*g+h*I+u*Z+d*z,s[13]=c*M+h*V+u*j+d*Y,s[2]=p*T+x*R+_*F+m*H,s[6]=p*S+x*U+_*B+m*nt,s[10]=p*g+x*I+_*Z+m*z,s[14]=p*M+x*V+_*j+m*Y,s[3]=f*T+y*R+v*F+E*H,s[7]=f*S+y*U+v*B+E*nt,s[11]=f*g+y*I+v*Z+E*z,s[15]=f*M+y*V+v*j+E*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14],p=t[3],x=t[7],_=t[11],m=t[15],f=a*d-l*u,y=o*d-l*h,v=o*u-a*h,E=r*d-l*c,T=r*u-a*c,S=r*h-o*c;return e*(x*f-_*y+m*v)-n*(p*f-_*E+m*T)+i*(p*y-x*E+m*S)-s*(p*v-x*T+_*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],x=t[13],_=t[14],m=t[15],f=e*o-n*r,y=e*a-i*r,v=e*l-s*r,E=n*a-i*o,T=n*l-s*o,S=i*l-s*a,g=c*x-h*p,M=c*_-u*p,R=c*m-d*p,U=h*_-u*x,I=h*m-d*x,V=u*m-d*_,F=f*V-y*I+v*U+E*R-T*M+S*g;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/F;return t[0]=(o*V-a*I+l*U)*B,t[1]=(i*I-n*V-s*U)*B,t[2]=(x*S-_*T+m*E)*B,t[3]=(u*T-h*S-d*E)*B,t[4]=(a*R-r*V-l*M)*B,t[5]=(e*V-i*R+s*M)*B,t[6]=(_*v-p*S-m*y)*B,t[7]=(c*S-u*v+d*y)*B,t[8]=(r*I-o*R+l*g)*B,t[9]=(n*R-e*I-s*g)*B,t[10]=(p*T-x*v+m*f)*B,t[11]=(h*v-c*T-d*f)*B,t[12]=(o*M-r*U-a*g)*B,t[13]=(e*U-n*M+i*g)*B,t[14]=(x*y-p*E-_*f)*B,t[15]=(c*E-h*y+u*f)*B,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,u=s*l,d=s*c,p=s*h,x=r*c,_=r*h,m=o*h,f=a*l,y=a*c,v=a*h,{x:E,y:T,z:S}=n;return i[0]=(1-(x+m))*E,i[1]=(d+v)*E,i[2]=(p-y)*E,i[3]=0,i[4]=(d-v)*T,i[5]=(1-(u+m))*T,i[6]=(_+f)*T,i[7]=0,i[8]=(p+y)*S,i[9]=(_-f)*S,i[10]=(1-(u+x))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=as.set(i[0],i[1],i[2]).length(),o=as.set(i[4],i[5],i[6]).length(),a=as.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Tn.copy(this);let l=1/r,c=1/o,h=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=c,Tn.elements[5]*=c,Tn.elements[6]*=c,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(a)p=s/(r-s),x=r*s/(r-s);else if(o===2e3)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(o===2001)p=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(a)p=1/(r-s),x=r/(r-s);else if(o===2e3)p=-2/(r-s),x=-(r+s)/(r-s);else if(o===2001)p=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var as=new P,Tn=new Dt,Yf=new P(0,0,0),Zf=new P(1,1,1),xi=new P,Ar=new P,mn=new P,hh=new Dt,uh=new ai;class Mi{constructor(t=0,e=0,n=0,i=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-$t(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-$t(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class uo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Jf=0,dh=new P,ls=new ai,$n=new Dt,Rr=new P,Vs=new P,$f=new P,Kf=new ai,fh=new P(1,0,0),ph=new P(0,1,0),mh=new P(0,0,1),gh={type:"added"},Qf={type:"removed"},cs={type:"childadded",child:null},ra={type:"childremoved",child:null},oa=!0,aa=!0;class Ln extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();let t=new P,e=new Mi,n=new ai,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Dt},normalMatrix:{value:new Wt}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=oa,this.matrixWorldAutoUpdate=aa,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Rr.copy(t);else Rr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)$n.lookAt(Vs,Rr,this.up);else $n.lookAt(Rr,Vs,this.up);if(this.quaternion.setFromRotationMatrix($n),i)$n.extractRotation(i.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return kt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gh),cs.child=t,this.dispatchEvent(cs),cs.child=null;else kt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qf),ra.child=t,this.dispatchEvent(ra),ra.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld);return t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gh),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,$f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,Kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oa}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oa=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),aa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),aa=t}}Ln.DEFAULT_UP=new P(0,1,0);class Mn extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}var jf={type:"move"};class ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let x of t.hand.values()){let _=e.getJointPose(x,n),m=this._getHandJoint(l,x);if(_!==null)m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius;m.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,p=.005;if(l.inputState.pinching&&u>d+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&u<=d-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(jf)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function la(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return t+(e-t)*6*n;if(n<.5)return e;if(n<.6666666666666666)return t+(e-t)*6*(.6666666666666666-n);return t}class le{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=Pl(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=la(r,s,t+.3333333333333333),this.g=la(r,s,t),this.b=la(r,s,t-.3333333333333333)}return ne.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Ou[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else zt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ne.workingToColorSpace(Qe.copy(this),t),Math.round($t(Qe.r*255,0,255))*65536+Math.round($t(Qe.g*255,0,255))*256+Math.round($t(Qe.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Qe.copy(this),e);let{r:n,g:i,b:s}=Qe,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t="srgb"){ne.workingToColorSpace(Qe.copy(this),t);let{r:e,g:n,b:i}=Qe;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(An),this.setHSL(An.h+t,An.s+e,An.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(An),t.getHSL(Oi),An.s===0)An.h=Oi.h;if(Oi.s===0)Oi.h=An.h;let n=$s(An.h,Oi.h,e),i=$s(An.s,Oi.s,e),s=$s(An.l,Oi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Qe=new le;le.NAMES=Ou;class wi extends Ln{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var Rn=new P,Kn=new P,ca=new P,Qn=new P,hs=new P,us=new P,xh=new P,ha=new P,ua=new P,da=new P,fa=new ye,pa=new ye,ma=new ye;class ei{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Rn.subVectors(i,e),Kn.subVectors(n,e),ca.subVectors(t,e);let r=Rn.dot(Rn),o=Rn.dot(Kn),a=Rn.dot(ca),l=Kn.dot(Kn),c=Kn.dot(ca),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-o*c)*u,p=(r*c-o*a)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Qn)===null)return!1;return Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Qn)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Qn.x),a.addScaledVector(r,Qn.y),a.addScaledVector(o,Qn.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return fa.setScalar(0),pa.setScalar(0),ma.setScalar(0),fa.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ma.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(fa,s.x),r.addScaledVector(pa,s.y),r.addScaledVector(ma,s.z),r}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),Kn.subVectors(t,e),Rn.cross(Kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Rn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(t){return ei.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ei.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return ei.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return ei.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ei.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;hs.subVectors(i,n),us.subVectors(s,n),ha.subVectors(t,n);let a=hs.dot(ha),l=us.dot(ha);if(a<=0&&l<=0)return e.copy(n);ua.subVectors(t,i);let c=hs.dot(ua),h=us.dot(ua);if(c>=0&&h<=c)return e.copy(i);let u=a*h-c*l;if(u<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(hs,r);da.subVectors(t,s);let d=hs.dot(da),p=us.dot(da);if(p>=0&&d<=p)return e.copy(s);let x=d*l-a*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(us,o);let _=c*p-d*h;if(_<=0&&h-c>=0&&d-p>=0)return xh.subVectors(s,i),o=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(xh,o);let m=1/(_+x+u);return r=x*m,o=u*m,e.copy(n).addScaledVector(hs,r).addScaledVector(us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class li{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,Cn);else Cn.fromBufferAttribute(s,r);Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Cr.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Cr.copy(n.boundingBox)}Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Ws),Pr.subVectors(this.max,Ws),ds.subVectors(t.a,Ws),fs.subVectors(t.b,Ws),ps.subVectors(t.c,Ws),!ga(tp,ds,fs,ps,Pr))return!1;_i.subVectors(fs,ds),vi.subVectors(ps,fs),Bi.subVectors(ds,ps);let e=[0,-_i.z,_i.y,0,-vi.z,vi.y,0,-Bi.z,Bi.y,_i.z,0,-_i.x,vi.z,0,-vi.x,Bi.z,0,-Bi.x,-_i.y,_i.x,0,-vi.y,vi.x,0,-Bi.y,Bi.x,0];if(!ga(e,ds,fs,ps,Pr))return!1;return Ir.crossVectors(_i,vi),e=[Ir.x,Ir.y,Ir.z],ga(e,ds,fs,ps,Pr)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var jn=[new P,new P,new P,new P,new P,new P,new P,new P],Cn=new P,Cr=new li,ds=new P,fs=new P,ps=new P,_i=new P,vi=new P,Bi=new P,Ws=new P,Pr=new P,Ir=new P,zi=new P,tp=[1,0,0,0,1,0,0,0,1];function ga(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){zi.fromArray(t,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=e.dot(zi),c=n.dot(zi),h=i.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var De=new P,Lr=new bt,ep=0;class Ue extends oi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Il(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Uu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}}class fo extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class po extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}var np=new li,Xs=new P,xa=new P;class Ti{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else np.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Xs,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(xa)),this.expandByPoint(Xs.copy(t.center).sub(xa));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var ip=0,yn=new Dt,_a=new Ln,ms=new P,gn=new li,qs=new li,Bn=new P,Nr=new P,Dr=new P;class me extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new(Tf(t)?po:fo)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return _a.lookAt(t),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new li;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(gn.setFromBufferAttribute(s),this.morphTargetsRelative)Nr.addVectors(this.boundingBox.min,gn.min),Dr.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Nr),this.boundingBox.expandByPoint(Dr);else this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ti;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(qs.setFromBufferAttribute(o),this.morphTargetsRelative)Nr.addVectors(gn.min,qs.min),Dr.addVectors(gn.max,qs.max),gn.expandByPoint(Nr),gn.expandByPoint(Dr);else gn.expandByPoint(qs.min),gn.expandByPoint(qs.max)}gn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Bn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Bn));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Bn.fromBufferAttribute(o,l),a)ms.fromBufferAttribute(t,l),Bn.add(ms);i=Math.max(i,n.distanceToSquared(Bn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)o[M]=new P,a[M]=new P;let c=new P,h=new P,u=new P,d=new bt,p=new bt,x=new bt,_=new P,m=new P;function f(M,R,U){l[M]=l[R]=l[U]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),d.fromBufferAttribute(s,M),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,U),h.sub(c),u.sub(c),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);if(!isFinite(I))return;_.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(I),o[M].add(_),o[R].add(_),o[U].add(_),a[M].add(m),a[R].add(m),a[U].add(m)}let y=this.groups;if(y.length===0)y=[{start:0,count:t.count}];for(let M=0,R=y.length;M<R;++M){let U=y[M],{start:I,count:V}=U;for(let F=I,B=Math.min(t.count,I+V);F<B;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new P,E=new P,T=new P,S=new P;function g(M){T.fromBufferAttribute(i,M),S.copy(T);let R=o[M];if(v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),v.lengthSq()===0){if(Math.abs(S.x)<.9)v.set(1,0,0);else v.set(0,1,0);v.crossVectors(S,v).normalize()}E.crossVectors(S,R);let I=E.dot(a[M])<0?-1:1;r.setXYZW(M,v.x,v.y,v.z,I)}for(let M=0,R=n.count;M<R;++M)if(l[M])g(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new P,s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),_=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,p),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),o.add(c),a.add(c),l.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bn.fromBufferAttribute(t,e),Bn.normalize(),t.setXYZ(e,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,u=new l.constructor(a.length*c),d=0,p=0;for(let x=0,_=a.length;x<_;x++){if(o.isInterleavedBufferAttribute)d=a[x]*o.data.stride+o.offset;else d=a[x]*c;for(let m=0;m<c;m++)u[p++]=l[d++]}return new Ue(u,c,h)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new me,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=t(u,n);a.push(d)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var va=new P,sp=new P,rp=new Wt;class kn{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=va.subVectors(n,e).cross(sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(va),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rp.getNormalMatrix(t),i=this.coplanarPoint(va).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var op=0;class Zi extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new le().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new kn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new bt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var ti=new P,ya=new P,Ur=new P,Fr=new P;class mo{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){ya.copy(t).add(e).multiplyScalar(.5),Ur.copy(e).sub(t).normalize(),Fr.copy(this.origin).sub(ya);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ur),o=Fr.dot(this.direction),a=-Fr.dot(Ur),l=Fr.lengthSq(),c=Math.abs(1-r*r),h,u,d,p;if(c>0)if(h=r*a-o,u=r*o-a,p=s*c,h>=0)if(u>=-p)if(u<=p){let x=1/c;h*=x,u*=x,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else if(u<=-p)h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else if(u<=p)h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l;else h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(ya).addScaledVector(Ur,u);return d}intersectSphere(t,e){if(t.radius<0)return null;ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l;else n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l;if(c>=0)s=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c;else s=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-u.z)*h,a=(t.max.z-u.z)*h;else o=(t.max.z-u.z)*h,a=(t.min.z-u.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,p=e.x-r.x,x=e.y-r.y,_=e.z-r.z,m=n.x-r.x,f=n.y-r.y,y=n.z-r.z,v=Math.abs(a),E=Math.abs(l),T=Math.abs(c),S,g,M,R,U,I,V,F,B,Z,j,H;if(v>=E&&v>=T)if(M=a,I=h,B=p,H=m,a>=0)S=l,g=c,R=u,U=d,V=x,F=_,Z=f,j=y;else S=c,g=l,R=d,U=u,V=_,F=x,Z=y,j=f;else if(E>=T)if(M=l,I=u,B=x,H=f,l>=0)S=c,g=a,R=d,U=h,V=_,F=p,Z=y,j=m;else S=a,g=c,R=h,U=d,V=p,F=_,Z=m,j=y;else if(M=c,I=d,B=_,H=y,c>=0)S=a,g=l,R=h,U=u,V=p,F=x,Z=m,j=f;else S=l,g=a,R=u,U=h,V=x,F=p,Z=f,j=m;if(M===0)return null;let nt=S/M,z=g/M,Y=1/M,yt=R-nt*I,Mt=U-z*I,K=V-nt*B,rt=F-z*B,St=Z-nt*H,Rt=j-z*H,Nt=St*rt-Rt*K,wt=yt*Rt-Mt*St,re=K*Mt-rt*yt;if(i){if(Nt<0||wt<0||re<0)return null}else if((Nt<0||wt<0||re<0)&&(Nt>0||wt>0||re>0))return null;let Yt=Nt+wt+re;if(Yt===0)return null;let Vt=Y*(Nt*I+wt*B+re*H);if(Yt>0?Vt<0:Vt>0)return null;return this.at(Vt/Yt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ul extends Zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var _h=new Dt,ki=new mo,Or=new Ti,vh=new P,Br=new P,zr=new P,kr=new P,yh=new P,Mh=new P,Sh=new P,Hr=new bt,Gr=new bt,Vr=new bt,Ma=new ye,Wr=new ye,bh=new P,Xr=new P;class ue extends Ln{constructor(t=new me,e=new Ul){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Wr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Ma.fromBufferAttribute(r[l],e),o)Wr.addScaledVector(Ma,h);else Wr.addScaledVector(Ma.sub(n),h)}n.add(Wr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Or.copy(n.boundingSphere),Or.applyMatrix4(s),ki.copy(t.ray).recast(t.near),Or.containsPoint(ki.origin)===!1){if(ki.intersectSphere(Or,vh)===null)return;if(ki.origin.distanceToSquared(vh)>(t.far-t.near)**2)return}if(_h.copy(s).invert(),ki.copy(t.ray).applyMatrix4(_h),n.boundingBox!==null){if(ki.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,ki)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let _=u[p],m=r[_.materialIndex],f=Math.max(_.start,d.start),y=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let v=f,E=y;v<E;v+=3){let T=o.getX(v),S=o.getX(v+1),g=o.getX(v+2);if(i=qr(this,m,t,n,l,c,h,T,S,g),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let _=p,m=x;_<m;_+=3){let f=o.getX(_),y=o.getX(_+1),v=o.getX(_+2);if(i=qr(this,r,t,n,l,c,h,f,y,v),i)i.faceIndex=Math.floor(_/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let _=u[p],m=r[_.materialIndex],f=Math.max(_.start,d.start),y=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let v=f,E=y;v<E;v+=3){let T=v,S=v+1,g=v+2;if(i=qr(this,m,t,n,l,c,h,T,S,g),i)i.faceIndex=Math.floor(v/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let _=p,m=x;_<m;_+=3){let f=_,y=_+1,v=_+2;if(i=qr(this,r,t,n,l,c,h,f,y,v),i)i.faceIndex=Math.floor(_/3),e.push(i)}}}}function ap(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;Xr.copy(a),Xr.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Xr);if(c<n.near||c>n.far)return null;return{distance:c,point:Xr.clone(),object:t}}function qr(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Br),t.getVertexAttribute("position",l,zr),t.getVertexAttribute("position",c,kr);let h=ap(t,e,n,i,Br,zr,kr,bh);if(h){let u=new P;if(ei.getBarycoord(bh,Br,zr,kr,u),s)t.getVertexAttribute("uv",a,Hr),t.getVertexAttribute("uv",l,Gr),t.getVertexAttribute("uv",c,Vr),h.uv=new bt().addScaledVector(Hr,u.x).addScaledVector(Gr,u.y).addScaledVector(Vr,u.z);if(r)t.getVertexAttribute("uv1",a,Hr),t.getVertexAttribute("uv1",l,Gr),t.getVertexAttribute("uv1",c,Vr),h.uv1=new bt().addScaledVector(Hr,u.x).addScaledVector(Gr,u.y).addScaledVector(Vr,u.z);if(o){if(t.getVertexAttribute("normal",a,yh),t.getVertexAttribute("normal",l,Mh),t.getVertexAttribute("normal",c,Sh),h.normal=new P().addScaledVector(yh,u.x).addScaledVector(Mh,u.y).addScaledVector(Sh,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new P,materialIndex:0};ei.getNormal(Br,zr,kr,d.normal),h.face=d,h.barycoord=u}return h}class Cs extends je{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,u){super(null,r,o,a,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ii extends Ue{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var gs=new Dt,Eh=new Dt,Yr=[],wh=new li,lp=new Dt,Ys=new ue,Zs=new Ti;class Ps extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lp)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new li;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),wh.copy(t.boundingBox).applyMatrix4(gs),this.boundingBox.union(wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ti;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gs),Zs.copy(t.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),t.ray.intersectsSphere(Zs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,gs),Eh.multiplyMatrices(n,gs),Ys.matrixWorld=Eh,Ys.raycast(t,Yr);for(let r=0,o=Yr.length;r<o;r++){let a=Yr[r];a.instanceId=s,a.object=this,e.push(a)}Yr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Cs(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Hi=new Ti,cp=new bt(.5,.5),Zr=new P;class bs{constructor(t=new kn,e=new kn,n=new kn,i=new kn,s=new kn,r=new kn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],_=s[10],m=s[11],f=s[12],y=s[13],v=s[14],E=s[15];if(i[0].setComponents(l-r,d-c,m-p,E-f).normalize(),i[1].setComponents(l+r,d+c,m+p,E+f).normalize(),i[2].setComponents(l+o,d+h,m+x,E+y).normalize(),i[3].setComponents(l-o,d-h,m-x,E-y).normalize(),n)i[4].setComponents(a,u,_,v).normalize(),i[5].setComponents(l-a,d-u,m-_,E-v).normalize();else if(i[4].setComponents(l-a,d-u,m-_,E-v).normalize(),e===2e3)i[5].setComponents(l+a,d+u,m+_,E+v).normalize();else if(e===2001)i[5].setComponents(a,u,_,v).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=cp.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Zr.x=i.normal.x>0?t.max.x:t.min.x,Zr.y=i.normal.y>0?t.max.y:t.min.y,Zr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Th=new Dt;class go{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Th.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new bs;n[i].setFromProjectionMatrix(Th,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new bs;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new go().copy(this)}}class Fl extends Zi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var Ah=new Dt,wa=new mo,Jr=new Ti,$r=new P;class Nn extends Ln{constructor(t=new me,e=new Fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Jr.copy(n.boundingSphere),Jr.applyMatrix4(i),Jr.radius+=s,t.ray.intersectsSphere(Jr)===!1)return;Ah.copy(i).invert(),wa.copy(t.ray).applyMatrix4(Ah);let o=s/i.getMaxScaleOnAxis(),a=o*o,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=u,x=d;p<x;p++){let _=l.getX(p);$r.fromBufferAttribute(h,_),Rh($r,_,a,i,t,e,this)}}else{let u=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let p=u,x=d;p<x;p++)$r.fromBufferAttribute(h,p),Rh($r,p,a,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rh(t,e,n,i,s,r,o){let a=wa.distanceSqToPoint(t);if(a<n){let l=new P;wa.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class xo extends je{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Xn extends je{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,s,r,o,a,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class _o extends Xn{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class vo extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Dn extends me{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2));function p(x,_,m,f,y,v,E,T,S,g,M){let R=v/S,U=E/g,I=v/2,V=E/2,F=T/2,B=S+1,Z=g+1,j=0,H=0,nt=new P;for(let z=0;z<Z;z++){let Y=z*U-V;for(let yt=0;yt<B;yt++){let Mt=yt*R-I;nt[x]=Mt*f,nt[_]=Y*y,nt[m]=F,l.push(nt.x,nt.y,nt.z),nt[x]=0,nt[_]=0,nt[m]=T>0?1:-1,c.push(nt.x,nt.y,nt.z),h.push(yt/S),h.push(1-z/g),j+=1}}for(let z=0;z<g;z++)for(let Y=0;Y<S;Y++){let yt=u+Y+B*z,Mt=u+Y+B*(z+1),K=u+(Y+1)+B*(z+1),rt=u+(Y+1)+B*z;a.push(yt,Mt,rt),a.push(Mt,K,rt),H+=6}o.addGroup(d,H,M),d+=H,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class lr extends me{constructor(t=1,e=1,n=4,i=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:s},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],o=[],a=[],l=[],c=e/2,h=Math.PI/2*t,u=e,d=2*h+u,p=n*2+s,x=i+1,_=new P,m=new P;for(let f=0;f<=p;f++){let y=0,v=0,E=0,T=0;if(f<=n){let M=f/n,R=M*Math.PI/2;v=-c-t*Math.cos(R),E=t*Math.sin(R),T=-t*Math.cos(R),y=M*h}else if(f<=n+s){let M=(f-n)/s;v=-c+M*e,E=t,T=0,y=h+M*u}else{let M=(f-n-s)/n,R=M*Math.PI/2;v=c+t*Math.sin(R),E=t*Math.cos(R),T=t*Math.sin(R),y=h+u+M*h}let S=Math.max(0,Math.min(1,y/d)),g=0;if(f===0)g=-.5/i;else if(f===p)g=.5/i;for(let M=0;M<=i;M++){let R=M/i,U=R*Math.PI*2,I=Math.sin(U),V=Math.cos(U);m.x=-E*V,m.y=v,m.z=E*I,o.push(m.x,m.y,m.z),_.set(-E*V,T,E*I),_.normalize(),a.push(_.x,_.y,_.z),l.push(R+g,S)}if(f>0){let M=(f-1)*x;for(let R=0;R<i;R++){let U=M+R,I=M+R+1,V=f*x+R,F=f*x+R+1;r.push(U,I,V),r.push(I,F,V)}}}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Ie extends me{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],p=0,x=[],_=n/2,m=0;if(f(),r===!1){if(t>0)y(!0);if(e>0)y(!1)}this.setIndex(c),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function f(){let v=new P,E=new P,T=0,S=(e-t)/n;for(let g=0;g<=s;g++){let M=[],R=g/s,U=R*(e-t)+t;for(let I=0;I<=i;I++){let V=I/i,F=V*a+o,B=Math.sin(F),Z=Math.cos(F);E.x=U*B,E.y=-R*n+_,E.z=U*Z,h.push(E.x,E.y,E.z),v.set(B,S,Z).normalize(),u.push(v.x,v.y,v.z),d.push(V,1-R),M.push(p++)}x.push(M)}for(let g=0;g<i;g++)for(let M=0;M<s;M++){let R=x[M][g],U=x[M+1][g],I=x[M+1][g+1],V=x[M][g+1];if(t>0||M!==0)c.push(R,U,V),T+=3;if(e>0||M!==s-1)c.push(U,I,V),T+=3}l.addGroup(m,T,0),m+=T}function y(v){let E=p,T=new bt,S=new P,g=0,M=v===!0?t:e,R=v===!0?1:-1;for(let I=1;I<=i;I++)h.push(0,_*R,0),u.push(0,R,0),d.push(.5,.5),p++;let U=p;for(let I=0;I<=i;I++){let F=I/i*a+o,B=Math.cos(F),Z=Math.sin(F);S.x=M*Z,S.y=_*R,S.z=M*B,h.push(S.x,S.y,S.z),u.push(0,R,0),T.x=B*.5+.5,T.y=Z*.5*R+.5,d.push(T.x,T.y),p++}for(let I=0;I<i;I++){let V=E+I,F=U+I;if(v===!0)c.push(F,F+1,V);else c.push(F+1,F,V);g+=3}l.addGroup(m,g,v===!0?1:2),m+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ie(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class We extends Ie{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new We(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yo extends me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];if(o(i),l(n),c(),this.setAttribute("position",new se(s,3)),this.setAttribute("normal",new se(s.slice(),3)),this.setAttribute("uv",new se(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(f){let y=new P,v=new P,E=new P;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],v),d(e[T+2],E),a(y,v,E,f)}function a(f,y,v,E){let T=E+1,S=[];for(let g=0;g<=T;g++){S[g]=[];let M=f.clone().lerp(v,g/T),R=y.clone().lerp(v,g/T),U=T-g;for(let I=0;I<=U;I++)if(I===0&&g===T)S[g][I]=M;else S[g][I]=M.clone().lerp(R,I/U)}for(let g=0;g<T;g++)for(let M=0;M<2*(T-g)-1;M++){let R=Math.floor(M/2);if(M%2===0)u(S[g][R+1]),u(S[g+1][R]),u(S[g][R]);else u(S[g][R+1]),u(S[g+1][R+1]),u(S[g+1][R])}}function l(f){let y=new P;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(f),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function c(){let f=new P;for(let y=0;y<s.length;y+=3){f.x=s[y+0],f.y=s[y+1],f.z=s[y+2];let v=_(f)/2/Math.PI+.5,E=m(f)/Math.PI+.5;r.push(v,1-E)}p(),h()}function h(){for(let f=0;f<r.length;f+=6){let y=r[f+0],v=r[f+2],E=r[f+4],T=Math.max(y,v,E),S=Math.min(y,v,E);if(T>.9&&S<.1){if(y<.2)r[f+0]+=1;if(v<.2)r[f+2]+=1;if(E<.2)r[f+4]+=1}}}function u(f){s.push(f.x,f.y,f.z)}function d(f,y){let v=f*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let f=new P,y=new P,v=new P,E=new P,T=new bt,S=new bt,g=new bt;for(let M=0,R=0;M<s.length;M+=9,R+=6){f.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),T.set(r[R+0],r[R+1]),S.set(r[R+2],r[R+3]),g.set(r[R+4],r[R+5]),E.copy(f).add(y).add(v).divideScalar(3);let U=_(E);x(T,R+0,f,U),x(S,R+2,y,U),x(g,R+4,v,U)}}function x(f,y,v,E){if(E<0&&f.x===1)r[y]=f.x-1;if(v.x===0&&v.z===0)r[y]=E/2/Math.PI+.5}function _(f){return Math.atan2(f.z,-f.x)}function m(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yo(t.vertices,t.indices,t.radius,t.detail)}}class Un{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new bt:new P);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],s=[],r=[],o=new P,a=new Dt;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos($t(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,p))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos($t(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)d=-d;for(let p=1;p<=t;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Mo extends Un{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new bt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ol extends Mo{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Bl(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Ch=new P,Ph=new P,Sa=new Bl,ba=new Bl,Ea=new Bl;class ci extends Un{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Ph.subVectors(i[0],i[1]).add(i[0]),l=Ph;let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Ch.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Ch;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(c),d);if(x<1e-4)x=1;if(p<1e-4)p=x;if(_<1e-4)_=x;Sa.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,p,x,_),ba.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,p,x,_),Ea.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,p,x,_)}else if(this.curveType==="catmullrom")Sa.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),ba.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Ea.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(Sa.calc(a),ba.calc(a),Ea.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ih(t,e,n,i,s){let r=(i-e)*.5,o=(s-n)*.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function hp(t,e){let n=1-t;return n*n*e}function up(t,e){return 2*(1-t)*t*e}function dp(t,e){return t*t*e}function Ks(t,e,n,i){return hp(t,e)+up(t,n)+dp(t,i)}function fp(t,e){let n=1-t;return n*n*n*e}function pp(t,e){let n=1-t;return 3*n*n*t*e}function mp(t,e){return 3*(1-t)*t*t*e}function gp(t,e){return t*t*t*e}function Qs(t,e,n,i,s){return fp(t,e)+pp(t,n)+mp(t,i)+gp(t,s)}class zl extends Un{constructor(t=new bt,e=new bt,n=new bt,i=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new bt){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Qs(t,i.x,s.x,r.x,o.x),Qs(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class kl extends Un{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Qs(t,i.x,s.x,r.x,o.x),Qs(t,i.y,s.y,r.y,o.y),Qs(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hl extends Un{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cr extends Un{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gl extends Un{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Ks(t,i.x,s.x,r.x),Ks(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class So extends Un{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Ks(t,i.x,s.x,r.x),Ks(t,i.y,s.y,r.y),Ks(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vl extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Ih(o,a.x,l.x,c.x,h.x),Ih(o,a.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new bt().fromArray(i))}return this}}var xp=Object.freeze({__proto__:null,ArcCurve:Ol,CatmullRomCurve3:ci,CubicBezierCurve:zl,CubicBezierCurve3:kl,EllipseCurve:Mo,LineCurve:Hl,LineCurve3:cr,QuadraticBezierCurve:Gl,QuadraticBezierCurve3:So,SplineCurve:Vl});class hr extends yo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hr(t.radius,t.detail)}}class ur extends me{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=$t(i,0,Math.PI*2);let s=[],r=[],o=[],a=[],l=[],c=1/e,h=new P,u=new bt,d=new P,p=new P,x=new P,_=0,m=0;for(let f=0;f<=t.length-1;f++)switch(f){case 0:_=t[f+1].x-t[f].x,m=t[f+1].y-t[f].y,d.x=m*1,d.y=-_,d.z=m*0,x.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),a.push(x.x,x.y,x.z);break;default:_=t[f+1].x-t[f].x,m=t[f+1].y-t[f].y,d.x=m*1,d.y=-_,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),a.push(d.x,d.y,d.z),x.copy(p)}for(let f=0;f<=e;f++){let y=n+f*c*i,v=Math.sin(y),E=Math.cos(y);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*v,h.y=t[T].y,h.z=t[T].x*E,r.push(h.x,h.y,h.z),u.x=f/e,u.y=T/(t.length-1),o.push(u.x,u.y);let S=a[3*T+0]*v,g=a[3*T+1],M=a[3*T+0]*E;l.push(S,g,M)}}for(let f=0;f<e;f++)for(let y=0;y<t.length-1;y++){let v=y+f*t.length,E=v,T=v+t.length,S=v+t.length+1,g=v+1;s.push(E,T,g),s.push(S,g,T)}this.setIndex(s),this.setAttribute("position",new se(r,3)),this.setAttribute("uv",new se(o,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ur(t.points,t.segments,t.phiStart,t.phiLength)}}class Fn extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,u=e/a,d=[],p=[],x=[],_=[];for(let m=0;m<c;m++){let f=m*u-r;for(let y=0;y<l;y++){let v=y*h-s;p.push(v,-f,0),x.push(0,0,1),_.push(y/o),_.push(1-m/a)}}for(let m=0;m<a;m++)for(let f=0;f<o;f++){let y=f+l*m,v=f+l*(m+1),E=f+1+l*(m+1),T=f+1+l*m;d.push(y,v,T),d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class en extends me{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new P,u=new P,d=[],p=[],x=[],_=[];for(let m=0;m<=n;m++){let f=[],y=m/n,v=r+y*o,E=t*Math.cos(v),T=Math.sqrt(t*t-E*E),S=0;if(m===0&&r===0)S=.5/e;else if(m===n&&a===Math.PI)S=-.5/e;for(let g=0;g<=e;g++){let M=g/e,R=i+M*s;h.x=-T*Math.cos(R),h.y=E,h.z=T*Math.sin(R),p.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),_.push(M+S,1-y),f.push(l++)}c.push(f)}for(let m=0;m<n;m++)for(let f=0;f<e;f++){let y=c[m][f+1],v=c[m][f],E=c[m+1][f],T=c[m+1][f+1];if(m!==0||r>0)d.push(y,v,T);if(m!==n-1||a<Math.PI)d.push(v,E,T)}this.setIndex(d),this.setAttribute("position",new se(p,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class nn extends me{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new P,d=new P,p=new P;for(let x=0;x<=n;x++){let _=r+x/n*o;for(let m=0;m<=i;m++){let f=m/i*s;d.x=(t+e*Math.cos(_))*Math.cos(f),d.y=(t+e*Math.cos(_))*Math.sin(f),d.z=e*Math.sin(_),l.push(d.x,d.y,d.z),u.x=t*Math.cos(f),u.y=t*Math.sin(f),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),h.push(m/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let _=1;_<=i;_++){let m=(i+1)*x+_-1,f=(i+1)*(x-1)+_-1,y=(i+1)*(x-1)+_,v=(i+1)*x+_;a.push(m,f,v),a.push(f,y,v)}this.setIndex(a),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class qn extends me{constructor(t=new So(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let o=new P,a=new P,l=new bt,c=new P,h=[],u=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new se(h,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(d,2));function x(){for(let y=0;y<e;y++)_(y);_(s===!1?e:0),f(),m()}function _(y){c=t.getPointAt(y/e,c);let v=r.normals[y],E=r.binormals[y];for(let T=0;T<=i;T++){let S=T/i*Math.PI*2,g=Math.sin(S),M=-Math.cos(S);a.x=M*v.x+g*E.x,a.y=M*v.y+g*E.y,a.z=M*v.z+g*E.z,a.normalize(),u.push(a.x,a.y,a.z),o.x=c.x+n*a.x,o.y=c.y+n*a.y,o.z=c.z+n*a.z,h.push(o.x,o.y,o.z)}}function m(){for(let y=1;y<=e;y++)for(let v=1;v<=i;v++){let E=(i+1)*(y-1)+(v-1),T=(i+1)*y+(v-1),S=(i+1)*y+v,g=(i+1)*(y-1)+v;p.push(E,T,g),p.push(T,S,g)}}function f(){for(let y=0;y<=e;y++)for(let v=0;v<=i;v++)l.x=y/e,l.y=v/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new qn(new xp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ji(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Lh(s))if(s.isRenderTargetTexture)zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Lh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function sn(t){let e={};for(let n=0;n<t.length;n++){let i=Ji(t[n]);for(let s in i)e[s]=i[s]}return e}function Lh(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function _p(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Wl(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return ne.workingColorSpace}var Bu={clone:Ji,merge:sn},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class be extends Zi{constructor(t){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(i.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Wt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Xl extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ql extends Zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yl extends Zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function xs(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Kr(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class $i{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Zl extends $i{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,_=x*p,m=-u*_+2*u*x-u*p,f=(1+u)*_+(-1.5-2*u)*x+(-.5+u)*p+1,y=(-1-d)*_+(1.5+d)*x+.5*p,v=d*_-d*x;for(let E=0;E!==o;++E)s[E]=m*r[c+E]+f*r[l+E]+y*r[a+E]+v*r[h+E];return s}}class Jl extends $i{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*c;return s}}class $l extends $i{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Kl extends $i{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),x=1-p;for(let _=0;_!==o;++_)s[_]=r[l+_]*x+r[a+_]*p;return s}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let x=r[l+p],_=r[a+p],m=d*u+p*2,f=h[m],y=h[m+1],v=t*u+p*2,E=c[v],T=c[v+1],S=Sp(n,e,f,E,i);s[p]=zu(S,x,y,T,_)}return s}}function zu(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Mp(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Sp(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=zu(r,e,n,i,s)-t;if(Math.abs(a)<1e-10)break;let l=Mp(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class Sn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Kr(t.settings))n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kl(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Kr(this.settings))Nh(this.settings.inTangents,t),Nh(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Kr(this.settings))Dh(this.settings.inTangents,t),Dh(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)kt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)kt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){kt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){kt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(Rf(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){kt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[u+p]||x!==e[d+p]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Kr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Nh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Dh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=2301;class Ki extends Sn{constructor(t,e,n){super(t,e,n)}}Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=2300;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;class Ql extends Sn{constructor(t,e,n,i){super(t,e,n,i)}}Ql.prototype.ValueTypeName="color";class jl extends Sn{constructor(t,e,n,i){super(t,e,n,i)}}jl.prototype.ValueTypeName="number";class tc extends $i{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)ai.slerpFlat(s,0,r,l-o,r,l,a);return s}}class bo extends Sn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}}bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;class Qi extends Sn{constructor(t,e,n){super(t,e,n)}}Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=2300;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;class ec extends Sn{constructor(t,e,n,i){super(t,e,n,i)}}ec.prototype.ValueTypeName="vector";class nc{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var ku=new nc;class ic{constructor(t){if(this.manager=t!==void 0?t:ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=new P,jr=new ai,zn=new P;class Eo extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Qr,jr,zn),zn.x===1&&zn.y===1&&zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Qr,jr,zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(Qr,jr,zn),zn.x===1&&zn.y===1&&zn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Qr,jr,zn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var yi=new P,Uh=new bt,Fh=new bt;class an extends Eo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ss*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,Fh),e.subVectors(Fh,Uh)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ji extends Eo{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}var _s=-90,vs=1;class dr extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new an(_s,vs,t,e);i.layers=this.layers,this.add(i);let s=new an(_s,vs,t,e);s.layers=this.layers,this.add(s);let r=new an(_s,vs,t,e);r.layers=this.layers,this.add(r);let o=new an(_s,vs,t,e);o.layers=this.layers,this.add(o);let a=new an(_s,vs,t,e);a.layers=this.layers,this.add(a);let l=new an(_s,vs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(t.isWebGLRenderer===!0)_=t.state.buffers.depth.getReversed();else _=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),_&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class sc extends an{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var rc="\\[\\]\\.:\\/",bp=new RegExp("["+rc+"]","g"),oc="[^"+rc+"]",Ep="[^"+rc.replace("\\.","")+"]",wp=/((?:WC+[\/:])*)/.source.replace("WC",oc),Tp=/(WCOD+)?/.source.replace("WCOD",Ep),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),Rp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),Cp=new RegExp("^"+wp+Tp+Ap+Rp+"$"),Pp=["material","materials","bones","map"],to=["__proto__","constructor","prototype"];class Hu{constructor(t,e,n){let i=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class pe{constructor(t,e,n){this.path=e,this.parsedPath=n||pe.parseTrackName(e),this.node=pe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new pe(t,e,n);else return new pe.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(bp,"")}static parseTrackName(t){let e=Cp.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Pp.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=pe.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(to.includes(n)||to.includes(e.objectIndex)||to.includes(i)||to.includes(s)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pe.Composite=Hu;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lv=new Float32Array(1);class Gu{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function ac(t,e,n,i){let s=Ip(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ip(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)zt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function hd(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Lp(t){let e=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,p=t.createBuffer();t.bindBuffer(c,p),t.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=t.HALF_FLOAT;else if(h instanceof Uint16Array)x=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=t.SHORT;else if(h instanceof Uint32Array)x=t.UNSIGNED_INT;else if(h instanceof Int32Array)x=t.INT;else if(h instanceof Int8Array)x=t.BYTE;else if(h instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let x=1;x<d.length;x++){let _=d[p],m=d[x];if(m.start<=_.start+_.count+1)_.count=Math.max(_.count,m.start+m.count-_.start);else++p,d[p]=m}d.length=p+1;for(let x=0,_=d.length;x<_;x++){let m=d[x];t.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=e.get(l);if(!u||u.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dp=`#ifdef USE_ALPHAHASH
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
#endif`,Up=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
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
#endif`,kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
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
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,Yp=`#ifdef USE_BUMPMAP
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,_0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform float backgroundBlurriness;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
}`,k0=`#define DISTANCE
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
}`,H0=`#define DISTANCE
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
}`,X0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,$0=`#define MATCAP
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
}`,K0=`#define MATCAP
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
}`,Q0=`#define NORMAL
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
}`,j0=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,eg=`#define PHONG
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
}`,ng=`#define STANDARD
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
}`,ig=`#define STANDARD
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
}`,sg=`#define TOON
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
}`,rg=`#define TOON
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
}`,og=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,ug=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Np,alphahash_pars_fragment:Dp,alphamap_fragment:Up,alphamap_pars_fragment:Fp,alphatest_fragment:Op,alphatest_pars_fragment:Bp,aomap_fragment:zp,aomap_pars_fragment:kp,batching_pars_vertex:Hp,batching_vertex:Gp,begin_vertex:Vp,beginnormal_vertex:Wp,bsdfs:Xp,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:Kp,color_fragment:Qp,color_pars_fragment:jp,color_pars_vertex:tm,color_vertex:em,common:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:om,emissivemap_pars_fragment:am,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Em,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:xm,fog_pars_fragment:_m,gradientmap_pars_fragment:vm,lightmap_pars_fragment:ym,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:wm,lights_toon_pars_fragment:Tm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Nm,lightprobes_pars_fragment:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:km,map_particle_fragment:Hm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Qm,normal_pars_vertex:jm,normal_vertex:t0,normalmap_pars_fragment:e0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:h0,dithering_pars_fragment:u0,roughnessmap_fragment:d0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:x0,skinbase_vertex:_0,skinning_pars_vertex:v0,skinning_vertex:y0,skinnormal_vertex:M0,specularmap_fragment:S0,specularmap_pars_fragment:b0,tonemapping_fragment:E0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:I0,background_vert:L0,background_frag:N0,backgroundCube_vert:D0,backgroundCube_frag:U0,cube_vert:F0,cube_frag:O0,depth_vert:B0,depth_frag:z0,distance_vert:k0,distance_frag:H0,equirect_vert:G0,equirect_frag:V0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:Z0,meshlambert_frag:J0,meshmatcap_vert:$0,meshmatcap_frag:K0,meshnormal_vert:Q0,meshnormal_frag:j0,meshphong_vert:tg,meshphong_frag:eg,meshphysical_vert:ng,meshphysical_frag:ig,meshtoon_vert:sg,meshtoon_frag:rg,points_vert:og,points_frag:ag,shadow_vert:lg,shadow_frag:cg,sprite_vert:hg,sprite_frag:ug};class Co extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Dn(5,5,5),s=new be({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Gi});s.uniforms.tEquirect.value=e;let r=new ue(i,s),o=e.minFilter;if(e.minFilter===Ei)e.minFilter=fn;return new dr(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class uc{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new dr(1,10,null),this._boxMesh=new ue(new Dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Vi||t.mapping===bi){if(this._cubemapMaterial===null)this._cubemapMaterial=Wu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Vu(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Wu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Vu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Ao(t,e,n){return new Co(t,{minFilter:Ei,generateMipmaps:e,type:tn,colorSpace:Sl,depthBuffer:n})}function Is(t,e,n){return new be({name:t,uniforms:e,vertexShader:Kt.cube_vert,fragmentShader:n,side:dn,blending:Gi,depthTest:!1,depthWrite:!1})}function Vu(t){return Is(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wu(t){return Is(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dg=256,Xu=256,fg=512;class ud{constructor(t){this._cubeMapGenerator=new uc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(rr(6/s),16),dg),o=Math.min(2*r,Xu),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Ao(r,!1,!1),n.texture.minFilter=fn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=pg();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Vi||t.mapping===bi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(rr(i),Xu),fg);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Ao(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function pg(){return Is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Zn={basic:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:sn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:sn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:sn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new le(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:sn([xt.points,xt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:sn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:sn([xt.common,xt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:sn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:sn([xt.sprite,xt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:sn([xt.common,xt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:sn([xt.lights,xt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Zn.physical={uniforms:sn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Wt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var wo={r:0,b:0,g:0},mg=new Dt,dd=new Wt;dd.set(-1,0,0,0,1,0,0,0,1);function gg(t,e,n,i,s,r){let o=new le(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,x=null;function _(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let g=S.mapping;if((g===Vi||g===bi||g===nr||g===ir)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1)S=m(T);else S=e.get(S)}return S}function m(T){let S=T.background,g=p.get(T);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(T,g);let M=T.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==M){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(x===null)x=new ud(t);if(g.renderTarget=x.fromTexture(S,M,g.renderTarget),g.texture!==S){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);S.addEventListener("dispose",g.onTextureDispose),g.texture=S}g.version=S.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function f(T){let S=!1,g=_(T);if(g===null)v(o,a);else if(g&&g.isColor)v(g,1),S=!0;let M=t.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||S)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function y(T,S){let g=_(S);if(g&&g.isCubeTexture){if(c===void 0)c=new ue(new Dn(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Ji(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(mg.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(dd);if(c.material.toneMapped=ne.getTransfer(g.colorSpace)!==xe,h!==g||u!==g.version||d!==t.toneMapping)c.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new ue(new Fn(2,2),new be({name:"BackgroundMaterial",uniforms:Ji(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(g.colorSpace)!==xe,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||u!==g.version||d!==t.toneMapping)l.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function v(T,S){T.getRGB(wo,Wl(t)),n.buffers.color.setClear(wo.r,wo.g,wo.b,S,r)}function E(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,v(o,a)},render:f,addToRenderList:y,dispose:E}}function xg(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(I,V,F,B,Z){let j=!1,H=u(I,B,F,V);if(r!==H)r=H,c(r.object);if(j=p(I,B,F,Z),j)x(I,B,F,Z);if(Z!==null)e.update(Z,t.ELEMENT_ARRAY_BUFFER);if(j||o){if(o=!1,E(I,V,F,B),Z!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer)}}function l(){return t.createVertexArray()}function c(I){return t.bindVertexArray(I)}function h(I){return t.deleteVertexArray(I)}function u(I,V,F,B){let Z=B.wireframe===!0,j=i[V.id];if(j===void 0)j={},i[V.id]=j;let H=I.isInstancedMesh===!0?I.id:0,nt=j[H];if(nt===void 0)nt={},j[H]=nt;let z=nt[F.id];if(z===void 0)z={},nt[F.id]=z;let Y=z[Z];if(Y===void 0)Y=d(l()),z[Z]=Y;return Y}function d(I){let V=[],F=[],B=[];for(let Z=0;Z<n;Z++)V[Z]=0,F[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:F,attributeDivisors:B,object:I,attributes:{},index:null}}function p(I,V,F,B){let Z=r.attributes,j=V.attributes,H=0,nt=F.getAttributes();for(let z in nt)if(nt[z].location>=0){let yt=Z[z],Mt=j[z];if(Mt===void 0){if(z==="instanceMatrix"&&I.instanceMatrix)Mt=I.instanceMatrix;if(z==="instanceColor"&&I.instanceColor)Mt=I.instanceColor}if(yt===void 0)return!0;if(yt.attribute!==Mt)return!0;if(Mt&&yt.data!==Mt.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==B)return!0;return!1}function x(I,V,F,B){let Z={},j=V.attributes,H=0,nt=F.getAttributes();for(let z in nt)if(nt[z].location>=0){let yt=j[z];if(yt===void 0){if(z==="instanceMatrix"&&I.instanceMatrix)yt=I.instanceMatrix;if(z==="instanceColor"&&I.instanceColor)yt=I.instanceColor}let Mt={};if(Mt.attribute=yt,yt&&yt.data)Mt.data=yt.data;Z[z]=Mt,H++}r.attributes=Z,r.attributesNum=H,r.index=B}function _(){let I=r.newAttributes;for(let V=0,F=I.length;V<F;V++)I[V]=0}function m(I){f(I,0)}function f(I,V){let F=r.newAttributes,B=r.enabledAttributes,Z=r.attributeDivisors;if(F[I]=1,B[I]===0)t.enableVertexAttribArray(I),B[I]=1;if(Z[I]!==V)t.vertexAttribDivisor(I,V),Z[I]=V}function y(){let I=r.newAttributes,V=r.enabledAttributes;for(let F=0,B=V.length;F<B;F++)if(V[F]!==I[F])t.disableVertexAttribArray(F),V[F]=0}function v(I,V,F,B,Z,j,H){if(H===!0)t.vertexAttribIPointer(I,V,F,Z,j);else t.vertexAttribPointer(I,V,F,B,Z,j)}function E(I,V,F,B){_();let Z=B.attributes,j=F.getAttributes(),H=V.defaultAttributeValues;for(let nt in j){let z=j[nt];if(z.location>=0){let Y=Z[nt];if(Y===void 0){if(nt==="instanceMatrix"&&I.instanceMatrix)Y=I.instanceMatrix;if(nt==="instanceColor"&&I.instanceColor)Y=I.instanceColor}if(Y!==void 0){let yt=Y.normalized,Mt=Y.itemSize,K=e.get(Y);if(K===void 0)continue;let{buffer:rt,type:St,bytesPerElement:Rt}=K,Nt=St===t.INT||St===t.UNSIGNED_INT||Y.gpuType===za;if(Y.isInterleavedBufferAttribute){let wt=Y.data,re=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Yt=Y.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Vt=0;Vt<z.locationSize;Vt++)f(z.location+Vt,wt.meshPerAttribute);if(I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0)B._maxInstanceCount=wt.meshPerAttribute*wt.count}else for(let Vt=0;Vt<z.locationSize;Vt++)m(z.location+Vt);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let Vt=0;Vt<z.locationSize;Vt++)v(z.location+Vt,Mt/z.locationSize,St,yt,re*Rt,(Yt+Mt/z.locationSize*Vt)*Rt,Nt)}else{if(Y.isInstancedBufferAttribute){for(let wt=0;wt<z.locationSize;wt++)f(z.location+wt,Y.meshPerAttribute);if(I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0)B._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let wt=0;wt<z.locationSize;wt++)m(z.location+wt);t.bindBuffer(t.ARRAY_BUFFER,rt);for(let wt=0;wt<z.locationSize;wt++)v(z.location+wt,Mt/z.locationSize,St,yt,Mt*Rt,Mt/z.locationSize*wt*Rt,Nt)}}else if(H!==void 0){let yt=H[nt];if(yt!==void 0)switch(yt.length){case 2:t.vertexAttrib2fv(z.location,yt);break;case 3:t.vertexAttrib3fv(z.location,yt);break;case 4:t.vertexAttrib4fv(z.location,yt);break;default:t.vertexAttrib1fv(z.location,yt)}}}}y()}function T(){R();for(let I in i){let V=i[I];for(let F in V){let B=V[F];for(let Z in B){let j=B[Z];for(let H in j)h(j[H].object),delete j[H];delete B[Z]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let V=i[I.id];for(let F in V){let B=V[F];for(let Z in B){let j=B[Z];for(let H in j)h(j[H].object),delete j[H];delete B[Z]}}delete i[I.id]}function g(I){for(let V in i){let F=i[V];for(let B in F){let Z=F[B];if(Z[I.id]===void 0)continue;let j=Z[I.id];for(let H in j)h(j[H].object),delete j[H];delete Z[I.id]}}}function M(I){for(let V in i){let F=i[V],B=I.isInstancedMesh===!0?I.id:0,Z=F[B];if(Z===void 0)continue;for(let j in Z){let H=Z[j];for(let nt in H)h(H[nt].object),delete H[nt];delete Z[j]}if(delete F[B],Object.keys(F).length===0)delete i[V]}}function R(){if(U(),o=!0,r===s)return;r=s,c(r.object)}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:U,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function _g(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function vg(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){if(g!==si&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(g){let M=g===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(g!==In&&g!==Wn&&!M&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),y=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),T=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:E,maxSamples:T,samples:S}}function yg(t){let e=this,n=null,i=0,s=!1,r=!1,o=new kn,a=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let{clippingPlanes:x,clipIntersection:_,clipShadows:m}=u,f=t.get(u);if(!s||x===null||x.length===0||r&&!m)if(r)h(null);else c();else{let y=r?0:i,v=y*4,E=f.clippingState||null;l.value=E,E=h(x,d,v,p);for(let T=0;T!==v;++T)E[T]=n[T];f.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(u,d,p,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let f=p+_*4,y=d.matrixWorldInverse;if(a.getNormalMatrix(y),m===null||m.length<f)m=new Float32Array(f);for(let v=0,E=p;v!==_;++v,E+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,E),m[E+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var qu=256,Mg=3,Sg=20,fd=256,pd=16,bg=3,Eg=new P,wg=new le;class Ro{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:r=256,position:o=Eg}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:p}=a,x=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null)t.background=a.getClearColor(wg);let _=new dr(n,i,c);if(_.position.copy(o),_.update(a,t),a.autoClear=h,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=p,t.background=x,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qu,rr(t))}_fromTexture(t,e){if(t.mapping===Vi||t.mapping===bi)this._setSize(t.image.length===0?qu:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ao(t,!1,!1),n=Math.log2(t)-Mg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Ao(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Tg(),this._integrationMaterial=Ag();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/pd);for(let r=0;r<=n;r++){let o=Ro.lodToRoughness(r,n);if(r>n-bg)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+.5*Math.log2(6/(fd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Rg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Tg(){return Is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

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
	`)}function Ag(){return Is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pd}},`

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
	`)}function Rg(){return Is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sg}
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
	`)}function Cg(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===nr||p===ir)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new Co(x.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,x=p===nr||p===ir,_=p===Vi||p===bi;if(x||_){let m=n.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new Ro(t);return m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let y=d.image;if(x&&y&&y.height>0||_&&y&&l(y)){if(i===null)i=new Ro(t);return m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture}else return null}}}return d}function a(d,p){if(p===nr)d.mapping=Vi;else if(p===ir)d.mapping=bi;return d}function l(d){let p=0,x=6;for(let _=0;_<x;_++)if(d[_]!==void 0)p++;return p===x}function c(d){let p=d.target;p.removeEventListener("dispose",c);let x=e.get(p);if(x!==void 0)e.delete(p),x.dispose()}function h(d){let p=d.target;p.removeEventListener("dispose",h);let x=n.get(p);if(x!==void 0)n.delete(p),x.dispose()}function u(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function Pg(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Hn("WebGLRenderer: "+i+" extension not supported.");return s}}}function Ig(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((x)=>delete s[x]);function a(x){l(x.target)}function l(x){if(x.index!==null)e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let _=r.get(x);if(_)e.remove(_),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++,_}function h(x){let _=x.attributes;for(let m in _)e.update(_[m],t.ARRAY_BUFFER)}function u(x){let _=x.index,m=x.attributes.position,f=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,E=new(m.count>=65535?po:fo)(Math.ceil(y/3)*6,1),T=E.array;if(_!==null){let g=_.array;f=_.version;for(let M=0,R=0;M<y;M+=3){let U=g[M+0],I=g[M+1],V=g[M+2];T[R++]=U,T[R++]=I,T[R++]=I,T[R++]=V,T[R++]=V,T[R++]=U}}else{f=m.version;for(let g=0,M=0;g<y;g+=3){let R=g+0,U=g+1,I=g+2;T[M++]=R,T[M++]=U,T[M++]=U,T[M++]=I,T[M++]=I,T[M++]=R}}E.version=f;let S=r.get(x);if(S)e.remove(S);r.set(x,E)}function d(x){let _=r.get(x);if(_){let m=x.index;if(m!==null){if(_.version<m.version)u(x)}}else u(x);return r.get(x)}function p(){for(let x in s){let _=s[x].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Lg(t,e,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,p){if(p===0)return;t.drawElementsInstanced(i,d,r,u*o,p),n.update(d,i,p)}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];n.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ng(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Dg(t,e,n){let i=new WeakMap,s=new ye;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let R=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",R)};if(d!==void 0)d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;if(p===!0)v=1;if(x===!0)v=2;if(_===!0)v=3;let E=a.attributes.position.count*v,T=1;if(E>e.maxTextureSize)T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize;let S=new Float32Array(E*T*4*u),g=new ho(S,E,T,u);g.type=Wn,g.needsUpdate=!0;let M=v*4;for(let U=0;U<u;U++){let I=m[U],V=f[U],F=y[U],B=E*T*4*U;for(let Z=0;Z<I.count;Z++){let j=Z*M;if(p===!0)s.fromBufferAttribute(I,Z),S[B+j+0]=s.x,S[B+j+1]=s.y,S[B+j+2]=s.z,S[B+j+3]=0;if(x===!0)s.fromBufferAttribute(V,Z),S[B+j+4]=s.x,S[B+j+5]=s.y,S[B+j+6]=s.z,S[B+j+7]=0;if(_===!0)s.fromBufferAttribute(F,Z),S[B+j+8]=s.x,S[B+j+9]=s.y,S[B+j+10]=s.z,S[B+j+11]=F.itemSize===4?s.w:1}}d={count:u,texture:g,size:new bt(E,T)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function Ug(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h)e.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==h)p.update(),r.set(p,h)}return d}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var Fg={[Ia]:"LINEAR_TONE_MAPPING",[La]:"REINHARD_TONE_MAPPING",[Na]:"CINEON_TONE_MAPPING",[Da]:"ACES_FILMIC_TONE_MAPPING",[Fa]:"AGX_TONE_MAPPING",[Oa]:"NEUTRAL_TONE_MAPPING",[Ua]:"CUSTOM_TONE_MAPPING"};function Og(t,e,n,i,s,r){let o=new ze(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new me;h.setAttribute("position",new se([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new se([0,2,0,0,2,0],2));let u=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ue(h,u),p=new ji(-1,1,1,-1,0,1),x=null,_=null,m=!1,f,y=null,v=[],E=!1,T=performance.now();this.setSize=function(S,g){if(o.setSize(S,g),a!==null)a.setSize(S,g);if(l!==null)l.setSize(S,g);for(let M=0;M<v.length;M++){let R=v[M];if(R.setSize)R.setSize(S,g)}},this.setEffects=function(S){v=S,E=v.length>0&&v[0].isRenderPass===!0;let{width:g,height:M}=o;if(v.length>0&&a===null)a=new ze(g,M,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new ze(g,M,{type:tn,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&v.some((U)=>U.needsDepthTexture===!0);if(R!==(o.depthTexture!==null)){if(R===!0&&c===null){if(c=new Xn(g,M),r===!0)c.format=ri,c.type=Wi}o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R}for(let U=0;U<v.length;U++){let I=v[U];if(I.setSize)I.setSize(g,M);if(R&&I.needsDepthTexture===!0&&I.setDepthTexture)I.setDepthTexture(c)}},this.begin=function(S,g){if(m)return!1;if(S.toneMapping===Gn&&v.length===0)return!1;if(y=g,g!==null){let{width:M,height:R}=g;if(o.width!==M||o.height!==R)this.setSize(M,R)}if(E===!1)S.setRenderTarget(o);return f=S.toneMapping,S.toneMapping=Gn,!0},this.hasRenderPass=function(){return E},this.end=function(S){S.toneMapping=f,m=!0;let g=performance.now(),M=(g-T)/1e3;T=g;let R=o,U=a;for(let I=0;I<v.length;I++){let V=v[I];if(V.enabled===!1)continue;if(V.render(S,U,R,M),V.needsSwap!==!1)R=U,U=U===a?l:a}if(x!==S.outputColorSpace||_!==S.toneMapping){if(x=S.outputColorSpace,_=S.toneMapping,u.defines={},ne.getTransfer(x)===xe)u.defines.SRGB_TRANSFER="";let I=Fg[_];if(I)u.defines[I]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var md=new je,gd=new Xn(1,1),xd=new _o(1),_d=new ho,vd=new Dl,yd=new xo,Yu=[],Zu=[],Ju=new Float32Array(16),$u=new Float32Array(9),Ku=new Float32Array(4);function Ls(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Yu[s];if(r===void 0)r=new Float32Array(s),Yu[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function ke(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function He(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Po(t,e){let n=Zu[e];if(n===void 0)n=new Int32Array(e),Zu[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Bg(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function zg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(ke(n,e))return;t.uniform2fv(this.addr,e),He(n,e)}}function kg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(ke(n,e))return;t.uniform3fv(this.addr,e),He(n,e)}}function Hg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(ke(n,e))return;t.uniform4fv(this.addr,e),He(n,e)}}function Gg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ke(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),He(n,e)}else{if(ke(n,i))return;Ku.set(i),t.uniformMatrix2fv(this.addr,!1,Ku),He(n,i)}}function Vg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ke(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),He(n,e)}else{if(ke(n,i))return;$u.set(i),t.uniformMatrix3fv(this.addr,!1,$u),He(n,i)}}function Wg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ke(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),He(n,e)}else{if(ke(n,i))return;Ju.set(i),t.uniformMatrix4fv(this.addr,!1,Ju),He(n,i)}}function Xg(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function qg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(ke(n,e))return;t.uniform2iv(this.addr,e),He(n,e)}}function Yg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(ke(n,e))return;t.uniform3iv(this.addr,e),He(n,e)}}function Zg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(ke(n,e))return;t.uniform4iv(this.addr,e),He(n,e)}}function Jg(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function $g(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(ke(n,e))return;t.uniform2uiv(this.addr,e),He(n,e)}}function Kg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(ke(n,e))return;t.uniform3uiv(this.addr,e),He(n,e)}}function Qg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(ke(n,e))return;t.uniform4uiv(this.addr,e),He(n,e)}}function Io(t){if(t.version===0)t.compareFunction=Tl,t.needsUpdate=!0;return t}function jg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Io(gd);else r=md;n.setTexture2D(e||r,s)}function tx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||vd,s)}function ex(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Io(xd);else r=yd;n.setTextureCube(e||r,s)}function nx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||_d,s)}function ix(t){switch(t){case 5126:return Bg;case 35664:return zg;case 35665:return kg;case 35666:return Hg;case 35674:return Gg;case 35675:return Vg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return $g;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(t,e){t.uniform1fv(this.addr,e)}function rx(t,e){let n=Ls(e,this.size,2);t.uniform2fv(this.addr,n)}function ox(t,e){let n=Ls(e,this.size,3);t.uniform3fv(this.addr,n)}function ax(t,e){let n=Ls(e,this.size,4);t.uniform4fv(this.addr,n)}function lx(t,e){let n=Ls(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function cx(t,e){let n=Ls(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function hx(t,e){let n=Ls(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function ux(t,e){t.uniform1iv(this.addr,e)}function dx(t,e){t.uniform2iv(this.addr,e)}function fx(t,e){t.uniform3iv(this.addr,e)}function px(t,e){t.uniform4iv(this.addr,e)}function mx(t,e){t.uniform1uiv(this.addr,e)}function gx(t,e){t.uniform2uiv(this.addr,e)}function xx(t,e){t.uniform3uiv(this.addr,e)}function _x(t,e){t.uniform4uiv(this.addr,e)}function vx(t,e,n){let i=this.cache,s=e.length,r=Po(n,s);if(!ke(i,r))t.uniform1iv(this.addr,r),He(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=Io(gd);else o=md;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function yx(t,e,n){let i=this.cache,s=e.length,r=Po(n,s);if(!ke(i,r))t.uniform1iv(this.addr,r),He(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||vd,r[o])}function Mx(t,e,n){let i=this.cache,s=e.length,r=Po(n,s);if(!ke(i,r))t.uniform1iv(this.addr,r),He(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=Io(xd);else o=yd;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function Sx(t,e,n){let i=this.cache,s=e.length,r=Po(n,s);if(!ke(i,r))t.uniform1iv(this.addr,r),He(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||_d,r[o])}function bx(t){switch(t){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return Sx}}class Md{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}}class Sd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}}class bd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var lc=/(\w+)(\])?(\[|\.)?/g;function Qu(t,e){t.seq.push(e),t.map[e.id]=e}function Ex(t,e,n){let i=t.name,s=i.length;lc.lastIndex=0;while(!0){let r=lc.exec(i),o=lc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){Qu(n,c===void 0?new Md(a,t,e):new Sd(a,t,e));break}else{let u=n.map[a];if(u===void 0)u=new bd(a),Qu(n,u);n=u}}}class mr{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);Ex(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function ju(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var wx=37297,Tx=0;function Ax(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var td=new Wt;function Rx(t){ne._getMatrix(td,ne.workingColorSpace,t);let e=`mat3( ${td.elements.map((n)=>n.toFixed(4))} )`;switch(ne.getTransfer(t)){case bl:return[e,"LinearTransferOETF"];case xe:return[e,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function ed(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Ax(t.getShaderSource(e),a)}else return r}function Cx(t,e){let n=Rx(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[Ia]:"Linear",[La]:"Reinhard",[Na]:"Cineon",[Da]:"ACESFilmic",[Fa]:"AgX",[Oa]:"Neutral",[Ua]:"Custom"};function Ix(t,e){let n=Px[e];if(n===void 0)return zt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var To=new P;function Lx(){ne.getLuminanceCoefficients(To);let t=To.x.toFixed(4),e=To.y.toFixed(4),n=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Nx(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function Dx(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Ux(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function pr(t){return t!==""}function nd(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function id(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(t){return t.replace(Fx,Ox)}function Ox(t,e){let n=Kt[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hc(n)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(t){return t.replace(Bx,zx)}function zx(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var kx={[tr]:"SHADOWMAP_TYPE_PCF",[Es]:"SHADOWMAP_TYPE_VSM"};function Hx(t){return kx[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gx={[bi]:"ENVMAP_MODE_REFRACTION"};function Vx(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Gx[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wx={[du]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function Xx(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Wx[t.combine]||"ENVMAP_BLENDING_NONE"}function qx(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=Hx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vx(n),u=Xx(n),d=Nx(n),p=Dx(r),x=s.createProgram(),_,m,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(pr).join(`
`),_.length>0)_+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(pr).join(`
`),m.length>0)m+=`
`}else _=[rd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),m=[rd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Gn?"#define TONE_MAPPING":"",n.toneMapping!==Gn?Kt.tonemapping_pars_fragment:"",n.toneMapping!==Gn?Ix("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Cx("linearToOutputTexel",n.outputColorSpace),Lx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(pr).join(`
`);if(o=hc(o),o=nd(o,n),o=id(o,n),a=hc(a),a=nd(a,n),a=id(a,n),o=sd(o),a=sd(a),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",n.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let y=f+_+o,v=f+m+a,E=ju(s,s.VERTEX_SHADER,y),T=ju(s,s.FRAGMENT_SHADER,v);if(s.attachShader(x,E),s.attachShader(x,T),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function S(U){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",V=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(T)||"",B=I.trim(),Z=V.trim(),j=F.trim(),H=!0,nt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,x,E,T);else{let z=ed(s,E,"vertex"),Y=ed(s,T,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+B+`
`+z+`
`+Y)}else if(B!=="")zt("WebGLProgram: Program Info Log:",B);else if(Z===""||j==="")nt=!1;if(nt)U.diagnostics={runnable:H,programLog:B,vertexShader:{log:Z,prefix:_},fragmentShader:{log:j,prefix:m}}}s.deleteShader(E),s.deleteShader(T),g=new mr(s,x),M=Ux(s,x)}let g;this.getUniforms=function(){if(g===void 0)S(this);return g};let M;this.getAttributes=function(){if(M===void 0)S(this);return M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(x,wx);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Tx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=T,this}var Yx=0;class Ed{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new wd(t),e.set(t,n);return n}}class wd{constructor(t){this.id=Yx++,this.code=t,this.usedTimes=0}}function Zx(t){return t===qi||t===ao||t===lo}function Jx(t,e,n,i,s,r){let o=new uo,a=new Ed,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function x(g,M,R,U,I,V){let F=U.fog,B=I.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?U.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,H=e.get(g.envMap||Z,j),nt=d[g.type],z=i.precision;if(g.precision!==null){if(z=i.getMaxPrecision(g.precision),z!==g.precision)zt("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead.")}let Y=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,yt=Y!==void 0?Y.length:0,Mt=0;if(B.morphAttributes.position!==void 0)Mt=1;if(B.morphAttributes.normal!==void 0)Mt=2;if(B.morphAttributes.color!==void 0)Mt=3;let K,rt,St,Rt;if(nt){let gt=Zn[nt];K=gt.vertexShader,rt=gt.fragmentShader}else{K=g.vertexShader,rt=g.fragmentShader;let gt=a.getVertexShaderStage(g),Qt=a.getFragmentShaderStage(g);a.update(g,gt,Qt),St=gt.id,Rt=Qt.id}let Nt=t.getRenderTarget(),wt=t.state.buffers.depth.getReversed(),re=I.isInstancedMesh===!0,Yt=I.isBatchedMesh===!0,Vt=!!g.map,fe=!!g.matcap,oe=!!H,_e=oe&&H.isPMREMTexture===!0,we=!!g.aoMap,Oe=!!g.lightMap,cn=!!g.bumpMap&&g.wireframe===!1,ce=!!g.normalMap,Pe=!!g.displacementMap,rn=!!g.emissiveMap,qe=!!g.metalnessMap,hn=!!g.roughnessMap,D=g.anisotropy>0,un=g.clearcoat>0,ot=g.diffuseRoughness>0,pt=g.dispersion>0,et=g.retroreflectivity>0,qt=g.iridescence>0,Pt=g.sheen>0,Ot=g.transmission>0,Se=D&&!!g.anisotropyMap,A=un&&!!g.clearcoatMap,b=un&&!!g.clearcoatNormalMap,k=un&&!!g.clearcoatRoughnessMap,st=ot&&!!g.diffuseRoughnessMap,tt=qt&&!!g.iridescenceMap,at=qt&&!!g.iridescenceThicknessMap,ct=Pt&&!!g.sheenColorMap,q=Pt&&!!g.sheenRoughnessMap,Q=!!g.specularMap,ut=!!g.specularColorMap,Ut=!!g.specularIntensityMap,C=Ot&&!!g.transmissionMap,J=Ot&&!!g.thicknessMap,it=!!g.gradientMap,lt=!!g.alphaMap,mt=g.alphaTest>0,_t=!!g.alphaHash,Et=!!g.extensions,ht=Gn;if(g.toneMapped){if(Nt===null||Nt.isXRRenderTarget===!0)ht=t.toneMapping}let Zt=_e?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,It={shaderID:nt,shaderType:g.type,shaderName:g.name,vertexShader:K,fragmentShader:rt,defines:g.defines,customVertexShaderID:St,customFragmentShaderID:Rt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:Yt,batchingColor:Yt&&I._colorsTexture!==null,instancing:re,instancingColor:re&&I.instanceColor!==null,instancingMorph:re&&I.morphTexture!==null,outputColorSpace:Nt===null?t.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Vt,matcap:fe,envMap:oe,envMapMode:oe&&H.mapping,envMapPMREM:_e,envMapMaxLod:_e?Zt.length-1:null,envMapSize:_e?Zt[0].width:null,aoMap:we,lightMap:Oe,bumpMap:cn,normalMap:ce,displacementMap:Pe,emissiveMap:rn,normalMapObjectSpace:ce&&g.normalMapType===Eu,normalMapTangentSpace:ce&&g.normalMapType===Ml,packedNormalMap:ce&&g.normalMapType===Ml&&Zx(g.normalMap.format),metalnessMap:qe,roughnessMap:hn,anisotropy:D,anisotropyMap:Se,clearcoat:un,clearcoatMap:A,clearcoatNormalMap:b,clearcoatRoughnessMap:k,diffuseRoughness:ot,diffuseRoughnessMap:st,dispersion:pt,retroreflection:et,iridescence:qt,iridescenceMap:tt,iridescenceThicknessMap:at,sheen:Pt,sheenColorMap:ct,sheenRoughnessMap:q,specularMap:Q,specularColorMap:ut,specularIntensityMap:Ut,transmission:Ot,transmissionMap:C,thicknessMap:J,gradientMap:it,opaque:g.transparent===!1&&g.blending===er&&g.alphaToCoverage===!1,alphaMap:lt,alphaTest:mt,alphaHash:_t,combine:g.combine,mapUv:Vt&&p(g.map.channel),aoMapUv:we&&p(g.aoMap.channel),lightMapUv:Oe&&p(g.lightMap.channel),bumpMapUv:cn&&p(g.bumpMap.channel),normalMapUv:ce&&p(g.normalMap.channel),displacementMapUv:Pe&&p(g.displacementMap.channel),emissiveMapUv:rn&&p(g.emissiveMap.channel),metalnessMapUv:qe&&p(g.metalnessMap.channel),roughnessMapUv:hn&&p(g.roughnessMap.channel),anisotropyMapUv:Se&&p(g.anisotropyMap.channel),clearcoatMapUv:A&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:q&&p(g.sheenRoughnessMap.channel),specularMapUv:Q&&p(g.specularMap.channel),specularColorMapUv:ut&&p(g.specularColorMap.channel),specularIntensityMapUv:Ut&&p(g.specularIntensityMap.channel),transmissionMapUv:C&&p(g.transmissionMap.channel),thicknessMapUv:J&&p(g.thicknessMap.channel),alphaMapUv:lt&&p(g.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ce||D),vertexNormals:!!B.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&(Vt||lt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||B.attributes.normal===void 0&&ce===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter((gt)=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:ht,decodeVideoTexture:Vt&&g.map.isVideoTexture===!0&&ne.getTransfer(g.map.colorSpace)===xe,decodeVideoTextureEmissive:rn&&g.emissiveMap.isVideoTexture===!0&&ne.getTransfer(g.emissiveMap.colorSpace)===xe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ae,flipSided:g.side===dn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Et&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&g.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function _(g){let M=[];if(g.shaderID)M.push(g.shaderID);else M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let R in g.defines)M.push(R),M.push(g.defines[R]);if(g.isRawShaderMaterial===!1)m(M,g),f(M,g);return M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function f(g,M){if(o.disableAll(),M.instancing)o.enable(0);if(M.instancingColor)o.enable(1);if(M.instancingMorph)o.enable(2);if(M.matcap)o.enable(3);if(M.envMap)o.enable(4);if(M.normalMapObjectSpace)o.enable(5);if(M.normalMapTangentSpace)o.enable(6);if(M.clearcoat)o.enable(7);if(M.iridescence)o.enable(8);if(M.alphaTest)o.enable(9);if(M.vertexColors)o.enable(10);if(M.vertexAlphas)o.enable(11);if(M.vertexUv1s)o.enable(12);if(M.vertexUv2s)o.enable(13);if(M.vertexUv3s)o.enable(14);if(M.vertexTangents)o.enable(15);if(M.anisotropy)o.enable(16);if(M.alphaHash)o.enable(17);if(M.batching)o.enable(18);if(M.dispersion)o.enable(19);if(M.retroreflection)o.enable(24);if(M.diffuseRoughness)o.enable(25);if(M.batchingColor)o.enable(20);if(M.gradientMap)o.enable(21);if(M.packedNormalMap)o.enable(22);if(M.vertexNormals)o.enable(23);if(g.push(o.mask),o.disableAll(),M.fog)o.enable(0);if(M.useFog)o.enable(1);if(M.flatShading)o.enable(2);if(M.logarithmicDepthBuffer)o.enable(3);if(M.reversedDepthBuffer)o.enable(4);if(M.skinning)o.enable(5);if(M.morphTargets)o.enable(6);if(M.morphNormals)o.enable(7);if(M.morphColors)o.enable(8);if(M.premultipliedAlpha)o.enable(9);if(M.shadowMapEnabled)o.enable(10);if(M.doubleSided)o.enable(11);if(M.flipSided)o.enable(12);if(M.useDepthPacking)o.enable(13);if(M.dithering)o.enable(14);if(M.transmission)o.enable(15);if(M.sheen)o.enable(16);if(M.opaque)o.enable(17);if(M.pointsUvs)o.enable(18);if(M.decodeVideoTexture)o.enable(19);if(M.decodeVideoTextureEmissive)o.enable(20);if(M.alphaToCoverage)o.enable(21);if(M.numLightProbeGrids>0)o.enable(22);if(M.hasPositionAttribute)o.enable(23);g.push(o.mask)}function y(g){let M=d[g.type],R;if(M){let U=Zn[M];R=Bu.clone(U.uniforms)}else R=g.uniforms;return R}function v(g,M){let R=h.get(M);if(R!==void 0)++R.usedTimes;else R=new qx(t,M,g,s),c.push(R),h.set(M,R);return R}function E(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){a.remove(g)}function S(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:y,acquireProgram:v,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:S}}function $x(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Kx(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function od(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function ad(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function a(d,p,x,_,m,f){let y=t[e];if(y===void 0)y={id:d.id,object:d,geometry:p,material:x,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:f},t[e]=y;else y.id=d.id,y.object=d,y.geometry=p,y.material=x,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=f;return e++,y}function l(d,p,x,_,m,f,y){if(y.reversedDepth===!0)m=-m;let v=a(d,p,x,_,m,f);if(x.transmission>0)i.push(v);else if(x.transparent===!0)s.push(v);else n.push(v)}function c(d,p,x,_,m,f){let y=a(d,p,x,_,m,f);if(x.transmission>0)i.unshift(y);else if(x.transparent===!0)s.unshift(y);else n.unshift(y)}function h(d,p){if(n.length>1)n.sort(d||Kx);if(i.length>1)i.sort(p||od);if(s.length>1)s.sort(p||od)}function u(){for(let d=e,p=t.length;d<p;d++){let x=t[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Qx(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new ad,t.set(i,[o]);else if(s>=r.length)o=new ad,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function jx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new le};break;case"SpotLight":n={position:new P,direction:new P,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new le,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new le,groundColor:new le};break;case"RectAreaLight":n={color:new le,position:new P,halfWidth:new P,halfHeight:new P};break}return t[e.id]=n,n}}}function t_(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var e_=0;function n_(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function i_(t){let e=new jx,n=t_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Dt,o=new Dt;function a(c){let h=0,u=0,d=0,p=0,x=0,_=0,m=0,f=0,y=0,v=0,E=0,T=0,S=0,g=0,M=0,R=0;c.sort(n_);for(let I=0,V=c.length;I<V;I++){let F=c[I],{color:B,intensity:Z,distance:j}=F,H=null;if(F.shadow&&F.shadow.map)if(F.shadow.map.texture.format===qi)H=F.shadow.map.texture;else H=F.shadow.map.depthTexture||F.shadow.map.texture;if(F.isAmbientLight)h+=B.r*Z,u+=B.g*Z,d+=B.b*Z;else if(F.isSunLight){let nt=e.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,Y=n.get(F);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[x]=Y,i.sunShadowMap[x]=H;let yt=z.getViewportCount();for(let Mt=0;Mt<yt;Mt++)i.sunShadowMatrix[_+Mt]=z.getMatrix(Mt),i.sunShadowCascade[_+Mt]=z._cascadeData[Mt];_+=yt,x++}i.sun[p]=nt,p++}else if(F.isDirectionalLight){let nt=e.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,Y=n.get(F);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=F.shadow.matrix,T++}i.directional[m]=nt,m++}else if(F.isSpotLight){let nt=e.get(F);nt.position.setFromMatrixPosition(F.matrixWorld),nt.color.copy(B).multiplyScalar(Z),nt.distance=j,nt.coneCos=Math.cos(F.angle),nt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),nt.decay=F.decay,i.spot[y]=nt;let z=F.shadow;if(F.map){if(i.spotLightMap[M]=F.map,M++,z.updateMatrices(F),F.castShadow)R++}if(i.spotLightMatrix[y]=z.matrix,F.castShadow){let Y=n.get(F);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=H,g++}y++}else if(F.isRectAreaLight){let nt=e.get(F);nt.color.copy(B).multiplyScalar(Z),nt.halfWidth.set(F.width*.5,0,0),nt.halfHeight.set(0,F.height*.5,0),i.rectArea[v]=nt,v++}else if(F.isPointLight){let nt=e.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),nt.distance=F.distance,nt.decay=F.decay,F.castShadow){let z=F.shadow,Y=n.get(F);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,i.pointShadow[f]=Y,i.pointShadowMap[f]=H,i.pointShadowMatrix[f]=F.shadow.matrix,S++}i.point[f]=nt,f++}else if(F.isHemisphereLight){let nt=e.get(F);nt.skyColor.copy(F.color).multiplyScalar(Z),nt.groundColor.copy(F.groundColor).multiplyScalar(Z),i.hemi[E]=nt,E++}}if(v>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2;else i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let U=i.hash;if(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==f||U.spotLength!==y||U.rectAreaLength!==v||U.hemiLength!==E||U.numSunShadows!==x||U.numDirectionalShadows!==T||U.numPointShadows!==S||U.numSpotShadows!==g||U.numSpotMaps!==M)i.sun.length=p,i.directional.length=m,i.spot.length=y,i.rectArea.length=v,i.point.length=f,i.hemi.length=E,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,U.sunLength=p,U.directionalLength=m,U.pointLength=f,U.spotLength=y,U.rectAreaLength=v,U.hemiLength=E,U.numSunShadows=x,U.numDirectionalShadows=T,U.numPointShadows=S,U.numSpotShadows=g,U.numSpotMaps=M,i.version=e_++}function l(c,h){let u=0,d=0,p=0,x=0,_=0,m=0,f=h.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){let E=c[y];if(E.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(f),u++}else if(E.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(E.isSpotLight){let T=i.spot[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),x++}else if(E.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(f),o.identity(),r.copy(E.matrixWorld),r.premultiply(f),o.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(f),p++}else if(E.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:i}}function ld(t){let e=new i_(t),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function o(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function a(u){i.push(u)}function l(){e.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function s_(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new ld(t),e.set(s,[a]);else if(r>=o.length)a=new ld(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var r_=`void main() {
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
}`,a_=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],l_=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],cd=new Dt,fr=new P,cc=new P;function c_(t,e,n){let i=new bs,s=new bt,r=new bt,o=new ye,a=new ql,l=new Yl,c={},h=n.maxTextureSize,u={[ws]:dn,[dn]:ws,[Ae]:Ae},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:r_,fragmentShader:o_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new me;x.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ue(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let f=this.type;this.render=function(S,g,M){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(S.length===0)return;if(this.type===kh)zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr;let R=t.getRenderTarget(),U=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),V=t.state;if(V.setBlending(Gi),V.buffers.depth.getReversed()===!0)V.buffers.color.setClear(0,0,0,0);else V.buffers.color.setClear(1,1,1,1);V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=f!==this.type;if(F)g.traverse(function(B){if(B.material)if(Array.isArray(B.material))B.material.forEach((Z)=>Z.needsUpdate=!0);else B.material.needsUpdate=!0});for(let B=0,Z=S.length;B<Z;B++){let j=S[B],H=j.shadow;if(H===void 0){zt("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let nt=H.getFrameExtents();if(s.multiply(nt),r.copy(H.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,H.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,H.mapSize.y=r.y}let z=t.state.buffers.depth.getReversed();if(H.camera._reversedDepth=z,H.map===null||F===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===Es){if(j.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ze(s.x,s.y,{format:qi,type:tn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new Xn(s.x,s.y,Wn),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=Xi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn}else{if(j.isPointLight)H.map=new Co(s.x),H.map.depthTexture=new _o(s.x,Vn);else H.map=new ze(s.x,s.y),H.map.depthTexture=new Xn(s.x,s.y,Vn);if(H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=Xi,this.type===tr)H.map.depthTexture.compareFunction=z?wl:El,H.map.depthTexture.minFilter=fn,H.map.depthTexture.magFilter=fn;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let Y=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(j.isPointLight!==!0)H.updateMatrices(j,M);let yt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Mt=0;Mt<Y;Mt++){let K=H.getCamera(Mt);if(j.isPointLight){let{camera:rt,matrix:St}=H,Rt=j.distance||rt.far;if(Rt!==rt.far)rt.far=Rt,rt.updateProjectionMatrix();fr.setFromMatrixPosition(j.matrixWorld),rt.position.copy(fr),cc.copy(rt.position),cc.add(a_[Mt]),rt.up.copy(l_[Mt]),rt.lookAt(cc),rt.updateMatrixWorld(),St.makeTranslation(-fr.x,-fr.y,-fr.z),cd.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cd,rt.coordinateSystem,rt.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)t.setRenderTarget(H.map,Mt),t.clear();else{if(Mt===0)t.setRenderTarget(H.map),t.clear();let rt=H.getViewport(Mt);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),V.viewport(o)}i=H.getFrustum(Mt),E(g,M,K,j,yt,this.type)}if(H.isPointLightShadow!==!0&&this.type===Es)y(H,M);H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,t.setRenderTarget(R,U,I)};function y(S,g){let M=e.update(_);if(d.defines.VSM_SAMPLES!==S.blurSamples)d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(S.mapPass===null)S.mapPass=new ze(s.x,s.y,{format:qi,type:tn});else if(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)S.mapPass.setSize(S.map.width,S.map.height);d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(g,null,M,d,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(g,null,M,p,_,null)}function v(S,g,M,R){let U=null,I=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)U=I;else if(U=M.isPointLight===!0?l:a,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let V=U.uuid,F=g.uuid,B=c[V];if(B===void 0)B={},c[V]=B;let Z=B[F];if(Z===void 0)Z=U.clone(),B[F]=Z,g.addEventListener("dispose",T);U=Z}if(U.visible=g.visible,U.wireframe=g.wireframe,R===Es)U.side=g.shadowSide!==null?g.shadowSide:g.side;else U.side=g.shadowSide!==null?g.shadowSide:u[g.side];if(U.alphaMap=g.alphaMap,U.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,U.map=g.map,U.clipShadows=g.clipShadows,U.clippingPlanes=g.clippingPlanes,U.clipIntersection=g.clipIntersection,U.displacementMap=g.displacementMap,U.displacementScale=g.displacementScale,U.displacementBias=g.displacementBias,U.wireframeLinewidth=g.wireframeLinewidth,U.linewidth=g.linewidth,M.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let V=t.properties.get(U);V.light=M}return U}function E(S,g,M,R,U,I){if(S.visible===!1)return;if(S.layers.test(U)&&(S.isMesh||S.isLine||S.isPoints)){if((S.castShadow||S.receiveShadow&&I===Es)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let B=e.update(S),Z=S.material;if(Array.isArray(Z)){let j=B.groups;for(let H=0,nt=j.length;H<nt;H++){let z=j[H],Y=Z[z.materialIndex];if(Y&&Y.visible){let yt=v(S,Y,R,I);S.onBeforeShadow(t,S,g,M,B,yt,z),t.renderBufferDirect(M,null,B,yt,S,z),S.onAfterShadow(t,S,g,M,B,yt,z)}}}else if(Z.visible){let j=v(S,Z,R,I);S.onBeforeShadow(t,S,g,M,B,j,null),t.renderBufferDirect(M,null,B,j,S,null),S.onAfterShadow(t,S,g,M,B,j,null)}}}let F=S.children;for(let B=0,Z=F.length;B<Z;B++)E(F[B],g,M,R,U,I)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let R=c[M],U=S.target.uuid;if(U in R)R[U].dispose(),delete R[U]}}}function h_(t,e){function n(){let C=!1,J=new ye,it=null,lt=new ye(0,0,0,0);return{setMask:function(mt){if(it!==mt&&!C)t.colorMask(mt,mt,mt,mt),it=mt},setLocked:function(mt){C=mt},setClear:function(mt,_t,Et,ht,Zt){if(Zt===!0)mt*=ht,_t*=ht,Et*=ht;if(J.set(mt,_t,Et,ht),lt.equals(J)===!1)t.clearColor(mt,_t,Et,ht),lt.copy(J)},reset:function(){C=!1,it=null,lt.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,it=null,lt=null,mt=null;return{setReversed:function(_t){if(J!==_t){let Et=e.get("EXT_clip_control");if(_t)Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT);else Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);J=_t;let ht=mt;mt=null,this.setClear(ht)}},getReversed:function(){return J},setTest:function(_t){if(_t)wt(t.DEPTH_TEST);else re(t.DEPTH_TEST)},setMask:function(_t){if(it!==_t&&!C)t.depthMask(_t),it=_t},setFunc:function(_t){if(J)_t=Du[_t];if(lt!==_t){switch(_t){case ru:t.depthFunc(t.NEVER);break;case ou:t.depthFunc(t.ALWAYS);break;case au:t.depthFunc(t.LESS);break;case Pa:t.depthFunc(t.LEQUAL);break;case lu:t.depthFunc(t.EQUAL);break;case cu:t.depthFunc(t.GEQUAL);break;case hu:t.depthFunc(t.GREATER);break;case uu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}lt=_t}},setLocked:function(_t){C=_t},setClear:function(_t){if(mt!==_t){if(mt=_t,J)_t=1-_t;t.clearDepth(_t)}},reset:function(){C=!1,it=null,lt=null,mt=null,J=!1}}}function s(){let C=!1,J=null,it=null,lt=null,mt=null,_t=null,Et=null,ht=null,Zt=null;return{setTest:function(It){if(!C)if(It)wt(t.STENCIL_TEST);else re(t.STENCIL_TEST)},setMask:function(It){if(J!==It&&!C)t.stencilMask(It),J=It},setFunc:function(It,gt,Qt){if(it!==It||lt!==gt||mt!==Qt)t.stencilFunc(It,gt,Qt),it=It,lt=gt,mt=Qt},setOp:function(It,gt,Qt){if(_t!==It||Et!==gt||ht!==Qt)t.stencilOp(It,gt,Qt),_t=It,Et=gt,ht=Qt},setLocked:function(It){C=It},setClear:function(It){if(Zt!==It)t.clearStencil(It),Zt=It},reset:function(){C=!1,J=null,it=null,lt=null,mt=null,_t=null,Et=null,ht=null,Zt=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,x=[],_=null,m=!1,f=null,y=null,v=null,E=null,T=null,S=null,g=null,M=new le(0,0,0),R=0,U=!1,I=null,V=null,F=null,B=null,Z=null,j=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,nt=0,z=t.getParameter(t.VERSION);if(z.indexOf("WebGL")!==-1)nt=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=nt>=1;else if(z.indexOf("OpenGL ES")!==-1)nt=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=nt>=2;let Y=null,yt={},Mt=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),rt=new ye().fromArray(Mt),St=new ye().fromArray(K);function Rt(C,J,it,lt){let mt=new Uint8Array(4),_t=t.createTexture();t.bindTexture(C,_t),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Et=0;Et<it;Et++)if(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texImage3D(J,0,t.RGBA,1,1,lt,0,t.RGBA,t.UNSIGNED_BYTE,mt);else t.texImage2D(J+Et,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,mt);return _t}let Nt={};Nt[t.TEXTURE_2D]=Rt(t.TEXTURE_2D,t.TEXTURE_2D,1),Nt[t.TEXTURE_CUBE_MAP]=Rt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[t.TEXTURE_2D_ARRAY]=Rt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Nt[t.TEXTURE_3D]=Rt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(t.DEPTH_TEST),o.setFunc(Pa),ce(!1),Pe(Ta),wt(t.CULL_FACE),Oe(Gi);function wt(C){if(h[C]!==!0)t.enable(C),h[C]=!0}function re(C){if(h[C]!==!1)t.disable(C),h[C]=!1}function Yt(C,J){if(C===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===J&&d[t.READ_FRAMEBUFFER]===J)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,J),d[t.DRAW_FRAMEBUFFER]=J,d[t.READ_FRAMEBUFFER]=J,!0}if(d[C]===J)return!1;return t.bindFramebuffer(C,J),d[C]=J,!0}function Vt(C){if(C===t.FRAMEBUFFER)C=t.DRAW_FRAMEBUFFER;return d[C]||null}function fe(C,J){let it=x,lt=!1;if(C){if(it=p.get(J),it===void 0)it=[],p.set(J,it);let mt=C.textures;if(it.length!==mt.length||it[0]!==t.COLOR_ATTACHMENT0){for(let _t=0,Et=mt.length;_t<Et;_t++)it[_t]=t.COLOR_ATTACHMENT0+_t;it.length=mt.length,lt=!0}}else if(it[0]!==t.BACK)it[0]=t.BACK,lt=!0;if(lt)t.drawBuffers(it)}function oe(C){if(_!==C)return t.useProgram(C),_=C,!0;return!1}let _e={[Ts]:t.FUNC_ADD,[Hh]:t.FUNC_SUBTRACT,[Gh]:t.FUNC_REVERSE_SUBTRACT};_e[Vh]=t.MIN,_e[Wh]=t.MAX;let we={[Xh]:t.ZERO,[Pn]:t.ONE,[qh]:t.SRC_COLOR,[Zh]:t.SRC_ALPHA,[tu]:t.SRC_ALPHA_SATURATE,[Qh]:t.DST_COLOR,[$h]:t.DST_ALPHA,[Yh]:t.ONE_MINUS_SRC_COLOR,[Jh]:t.ONE_MINUS_SRC_ALPHA,[jh]:t.ONE_MINUS_DST_COLOR,[Kh]:t.ONE_MINUS_DST_ALPHA,[eu]:t.CONSTANT_COLOR,[nu]:t.ONE_MINUS_CONSTANT_COLOR,[iu]:t.CONSTANT_ALPHA,[su]:t.ONE_MINUS_CONSTANT_ALPHA};function Oe(C,J,it,lt,mt,_t,Et,ht,Zt,It){if(C===Gi){if(m===!0)re(t.BLEND),m=!1;return}if(m===!1)wt(t.BLEND),m=!0;if(C!==Si){if(C!==f||It!==U){if(y!==Ts||T!==Ts)t.blendEquation(t.FUNC_ADD),y=Ts,T=Ts;if(It)switch(C){case er:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Aa:t.blendFunc(t.ONE,t.ONE);break;case Ra:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ca:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:kt("WebGLState: Invalid blending: ",C);break}else switch(C){case er:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Aa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Ra:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ca:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",C);break}v=null,E=null,S=null,g=null,M.set(0,0,0),R=0,f=C,U=It}return}if(mt=mt||J,_t=_t||it,Et=Et||lt,J!==y||mt!==T)t.blendEquationSeparate(_e[J],_e[mt]),y=J,T=mt;if(it!==v||lt!==E||_t!==S||Et!==g)t.blendFuncSeparate(we[it],we[lt],we[_t],we[Et]),v=it,E=lt,S=_t,g=Et;if(ht.equals(M)===!1||Zt!==R)t.blendColor(ht.r,ht.g,ht.b,Zt),M.copy(ht),R=Zt;f=C,U=!1}function cn(C,J){C.side===Ae?re(t.CULL_FACE):wt(t.CULL_FACE);let it=C.side===dn;if(J)it=!it;ce(it),C.blending===er&&C.transparent===!1?Oe(Gi):Oe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let lt=C.stencilWrite;if(a.setTest(lt),lt)a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);qe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?wt(t.SAMPLE_ALPHA_TO_COVERAGE):re(t.SAMPLE_ALPHA_TO_COVERAGE)}function ce(C){if(I!==C){if(C)t.frontFace(t.CW);else t.frontFace(t.CCW);I=C}}function Pe(C){if(C!==Bh){if(wt(t.CULL_FACE),C!==V)if(C===Ta)t.cullFace(t.BACK);else if(C===zh)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else re(t.CULL_FACE);V=C}function rn(C){if(C!==F){if(H)t.lineWidth(C);F=C}}function qe(C,J,it){if(C){if(wt(t.POLYGON_OFFSET_FILL),B!==J||Z!==it){if(B=J,Z=it,o.getReversed())J=-J,it=-it;t.polygonOffset(J,it)}}else re(t.POLYGON_OFFSET_FILL)}function hn(C){if(C)wt(t.SCISSOR_TEST);else re(t.SCISSOR_TEST)}function D(C){if(C===void 0)C=t.TEXTURE0+j-1;if(Y!==C)t.activeTexture(C),Y=C}function un(C,J,it){if(it===void 0)if(Y===null)it=t.TEXTURE0+j-1;else it=Y;let lt=yt[it];if(lt===void 0)lt={type:void 0,texture:void 0},yt[it]=lt;if(lt.type!==C||lt.texture!==J){if(Y!==it)t.activeTexture(it),Y=it;t.bindTexture(C,J||Nt[C]),lt.type=C,lt.texture=J}}function ot(){let C=yt[Y];if(C!==void 0&&C.type!==void 0)t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function pt(){try{t.compressedTexImage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function et(){try{t.compressedTexImage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function qt(){try{t.texSubImage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function Pt(){try{t.texSubImage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function Ot(){try{t.compressedTexSubImage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function Se(){try{t.compressedTexSubImage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function A(){try{t.texStorage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function b(){try{t.texStorage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function k(){try{t.texImage2D(...arguments)}catch(C){kt("WebGLState:",C)}}function st(){try{t.texImage3D(...arguments)}catch(C){kt("WebGLState:",C)}}function tt(C){if(u[C]!==void 0)return u[C];else return t.getParameter(C)}function at(C,J){if(u[C]!==J)t.pixelStorei(C,J),u[C]=J}function ct(C){if(rt.equals(C)===!1)t.scissor(C.x,C.y,C.z,C.w),rt.copy(C)}function q(C){if(St.equals(C)===!1)t.viewport(C.x,C.y,C.z,C.w),St.copy(C)}function Q(C,J){let it=c.get(J);if(it===void 0)it=new WeakMap,c.set(J,it);let lt=it.get(C);if(lt===void 0)lt=t.getUniformBlockIndex(J,C.name),t.uniformBlockBinding(J,lt,lt),it.set(C,lt)}function ut(C,J,it){let mt=c.get(J).get(C);if(l[mt]!==it)t.bindBufferBase(t.UNIFORM_BUFFER,mt,it),l[mt]=it}function Ut(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,yt={},d={},l={},p=new WeakMap,x=[],_=null,m=!1,f=null,y=null,v=null,E=null,T=null,S=null,g=null,M=new le(0,0,0),R=0,U=!1,I=null,V=null,F=null,B=null,Z=null,rt.set(0,0,t.canvas.width,t.canvas.height),St.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:re,bindFramebuffer:Yt,getBoundFramebuffer:Vt,drawBuffers:fe,useProgram:oe,setBlending:Oe,setMaterial:cn,setFlipSided:ce,setCullFace:Pe,setLineWidth:rn,setPolygonOffset:qe,setScissorTest:hn,activeTexture:D,bindTexture:un,unbindTexture:ot,compressedTexImage2D:pt,compressedTexImage3D:et,texImage2D:k,texImage3D:st,pixelStorei:at,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:ut,texStorage2D:A,texStorage3D:b,texSubImage2D:qt,texSubImage3D:Pt,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Se,scissor:ct,viewport:q,reset:Ut}}function u_(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,u=new Set,d,p=new WeakMap,x=new Set,_=new FinalizationRegistry((A)=>x.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function f(A,b){return m?new OffscreenCanvas(A,b):js("canvas")}function y(A,b,k){let st=1,tt=Se(A);if(tt.width>k||tt.height>k)st=k/Math.max(tt.width,tt.height);if(st<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(st*tt.width),ct=Math.floor(st*tt.height);if(d===void 0)d=f(at,ct);let q=b?f(at,ct):d;return q.width=at,q.height=ct,q.getContext("2d").drawImage(A,0,0,at,ct),zt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+at+"x"+ct+")."),q}else{if("data"in A)zt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+").");return A}return A}function v(A){if(A.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function E(A){t.generateMipmap(A)}function T(A){if(A.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function S(A,b,k,st,tt,at=!1){if(A!==null){if(t[A]!==void 0)return t[A];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ct;if(st){if(ct=e.get("EXT_texture_norm16"),!ct)zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let q=b;if(b===t.RED){if(k===t.FLOAT)q=t.R32F;if(k===t.HALF_FLOAT)q=t.R16F;if(k===t.UNSIGNED_BYTE)q=t.R8;if(k===t.UNSIGNED_SHORT&&ct)q=ct.R16_EXT;if(k===t.SHORT&&ct)q=ct.R16_SNORM_EXT}if(b===t.RED_INTEGER){if(k===t.UNSIGNED_BYTE)q=t.R8UI;if(k===t.UNSIGNED_SHORT)q=t.R16UI;if(k===t.UNSIGNED_INT)q=t.R32UI;if(k===t.BYTE)q=t.R8I;if(k===t.SHORT)q=t.R16I;if(k===t.INT)q=t.R32I}if(b===t.RG){if(k===t.FLOAT)q=t.RG32F;if(k===t.HALF_FLOAT)q=t.RG16F;if(k===t.UNSIGNED_BYTE)q=t.RG8;if(k===t.UNSIGNED_SHORT&&ct)q=ct.RG16_EXT;if(k===t.SHORT&&ct)q=ct.RG16_SNORM_EXT}if(b===t.RG_INTEGER){if(k===t.UNSIGNED_BYTE)q=t.RG8UI;if(k===t.UNSIGNED_SHORT)q=t.RG16UI;if(k===t.UNSIGNED_INT)q=t.RG32UI;if(k===t.BYTE)q=t.RG8I;if(k===t.SHORT)q=t.RG16I;if(k===t.INT)q=t.RG32I}if(b===t.RGB_INTEGER){if(k===t.UNSIGNED_BYTE)q=t.RGB8UI;if(k===t.UNSIGNED_SHORT)q=t.RGB16UI;if(k===t.UNSIGNED_INT)q=t.RGB32UI;if(k===t.BYTE)q=t.RGB8I;if(k===t.SHORT)q=t.RGB16I;if(k===t.INT)q=t.RGB32I}if(b===t.RGBA_INTEGER){if(k===t.UNSIGNED_BYTE)q=t.RGBA8UI;if(k===t.UNSIGNED_SHORT)q=t.RGBA16UI;if(k===t.UNSIGNED_INT)q=t.RGBA32UI;if(k===t.BYTE)q=t.RGBA8I;if(k===t.SHORT)q=t.RGBA16I;if(k===t.INT)q=t.RGBA32I}if(b===t.RGB){if(k===t.UNSIGNED_SHORT&&ct)q=ct.RGB16_EXT;if(k===t.SHORT&&ct)q=ct.RGB16_SNORM_EXT;if(k===t.UNSIGNED_INT_5_9_9_9_REV)q=t.RGB9_E5;if(k===t.UNSIGNED_INT_10F_11F_11F_REV)q=t.R11F_G11F_B10F}if(b===t.RGBA){let Q=at?bl:ne.getTransfer(tt);if(k===t.FLOAT)q=t.RGBA32F;if(k===t.HALF_FLOAT)q=t.RGBA16F;if(k===t.UNSIGNED_BYTE)q=Q===xe?t.SRGB8_ALPHA8:t.RGBA8;if(k===t.UNSIGNED_SHORT&&ct)q=ct.RGBA16_EXT;if(k===t.SHORT&&ct)q=ct.RGBA16_SNORM_EXT;if(k===t.UNSIGNED_SHORT_4_4_4_4)q=t.RGBA4;if(k===t.UNSIGNED_SHORT_5_5_5_1)q=t.RGB5_A1}if(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)e.get("EXT_color_buffer_float");return q}function g(A,b){let k;if(A){if(b===null||b===Vn||b===Wi)k=t.DEPTH24_STENCIL8;else if(b===Wn)k=t.DEPTH32F_STENCIL8;else if(b===sr)k=t.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===Vn||b===Wi)k=t.DEPTH_COMPONENT24;else if(b===Wn)k=t.DEPTH_COMPONENT32F;else if(b===sr)k=t.DEPTH_COMPONENT16;return k}function M(A,b){if(v(A)===!0||A.isFramebufferTexture&&A.minFilter!==xn&&A.minFilter!==fn)return Math.log2(Math.max(b.width,b.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return b.mipmaps.length;else return 1}function R(A){let b=new WeakRef(A);i.get(A).__ref=b,x.add(b),_.register(A,b,b)}function U(A){let b=i.get(A).__ref;if(b===void 0)return;x.delete(b),_.unregister(b)}function I(A){F(A.target)}function V(A){B(A.target)}function F(A){if(A.removeEventListener("dispose",I),U(A),j(A),A.isVideoTexture)h.delete(A);if(A.isHTMLTexture)u.delete(A)}function B(A){A.removeEventListener("dispose",V),U(A),nt(A)}function Z(){for(let A of x){let b=A.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)B(b);else F(b)}x.clear(),u.clear()}function j(A){let b=i.get(A);if(b.__webglInit===void 0)return;let k=A.source,st=p.get(k);if(st){let tt=st[b.__cacheKey];if(tt.usedTimes--,tt.usedTimes===0)H(A);if(Object.keys(st).length===0)p.delete(k)}i.remove(A)}function H(A){let b=i.get(A);t.deleteTexture(b.__webglTexture);let k=A.source,st=p.get(k);delete st[b.__cacheKey],o.memory.textures--}function nt(A){let b=i.get(A);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A)F(k);if(A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let at=0;at<b.__webglFramebuffer[tt].length;at++)t.deleteFramebuffer(b.__webglFramebuffer[tt][at]);else t.deleteFramebuffer(b.__webglFramebuffer[tt]);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)t.deleteFramebuffer(b.__webglFramebuffer[tt]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)t.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)t.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)if(b.__webglColorRenderbuffer[tt])t.deleteRenderbuffer(b.__webglColorRenderbuffer[tt])}if(b.__webglDepthRenderbuffer)t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=A.textures;for(let tt=0,at=st.length;tt<at;tt++){let ct=i.get(st[tt]);if(ct.__webglTexture)t.deleteTexture(ct.__webglTexture),o.memory.textures--;i.remove(st[tt])}i.remove(A)}let z=0;function Y(){z=0}function yt(){return z}function Mt(A){z=A}function K(){let A=z;if(A>=s.maxTextures)zt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return z+=1,A}function rt(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.mipmapsAutoUpdate),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function St(A,b){let k=i.get(A);if(A.isVideoTexture)Pt(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let st=A.image;if(st===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(k,A,b);return}}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+b)}function Rt(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Oe(k,A,b);return}else if(A.isExternalTexture)k.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+b)}function Nt(A,b){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){Oe(k,A,b);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+b)}function wt(A,b){let k=i.get(A);if(A.version>0&&k.__version!==A.version){cn(k,A,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+b)}let re={[As]:t.REPEAT,[eo]:t.CLAMP_TO_EDGE,[mu]:t.MIRRORED_REPEAT},Yt={[xn]:t.NEAREST,[no]:t.NEAREST_MIPMAP_NEAREST,[Ba]:t.NEAREST_MIPMAP_LINEAR,[fn]:t.LINEAR,[gu]:t.LINEAR_MIPMAP_NEAREST,[Ei]:t.LINEAR_MIPMAP_LINEAR},Vt={[Tu]:t.NEVER,[Tl]:t.ALWAYS,[Au]:t.LESS,[El]:t.LEQUAL,[Ru]:t.EQUAL,[wl]:t.GEQUAL,[Cu]:t.GREATER,[Pu]:t.NOTEQUAL};function fe(A,b){let{magFilter:k,minFilter:st}=b;if(b.type===Wn&&b.format!==Xi&&b.format!==ri&&e.has("OES_texture_float_linear")===!1){if(k!==xn||st!==xn&&st!==no)Hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");k=xn,st=st!==xn&&st!==fn&&b.mipmaps.length>0?no:xn}if(t.texParameteri(A,t.TEXTURE_WRAP_S,re[b.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,re[b.wrapT]),A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)t.texParameteri(A,t.TEXTURE_WRAP_R,re[b.wrapR]);if(t.texParameteri(A,t.TEXTURE_MAG_FILTER,Yt[k]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,Yt[st]),b.compareFunction)t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn)return;if(b.minFilter!==Ba&&b.minFilter!==Ei)return;if(b.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let tt=e.get("EXT_texture_filter_anisotropic");t.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function oe(A,b){let k=!1;if(A.__webglInit===void 0)A.__webglInit=!0,b.addEventListener("dispose",I),R(b);let st=b.source,tt=p.get(st);if(tt===void 0)tt={},p.set(st,tt);let at=rt(b);if(at!==A.__cacheKey){if(tt[at]===void 0)tt[at]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,k=!0;tt[at].usedTimes++;let ct=tt[A.__cacheKey];if(ct!==void 0){if(tt[A.__cacheKey].usedTimes--,ct.usedTimes===0)H(b)}A.__cacheKey=at,A.__webglTexture=tt[at].texture}return k}function _e(A,b,k){return Math.floor(Math.floor(A/k)/b)}function we(A,b,k,st){let at=A.updateRanges;if(at.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,k,st,b.data);else{at.sort((Ut,C)=>Ut.start-C.start);let ct=0;for(let Ut=1;Ut<at.length;Ut++){let C=at[ct],J=at[Ut],it=C.start+C.count,lt=_e(J.start,b.width,4),mt=_e(C.start,b.width,4);if(J.start<=it+1&&lt===mt&&_e(J.start+J.count-1,b.width,4)===lt)C.count=Math.max(C.count,J.start+J.count-C.start);else++ct,at[ct]=J}at.length=ct+1;let q=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),ut=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let Ut=0,C=at.length;Ut<C;Ut++){let J=at[Ut],it=Math.floor(J.start/4),lt=Math.ceil(J.count/4),mt=it%b.width,_t=Math.floor(it/b.width),Et=lt,ht=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(t.UNPACK_SKIP_ROWS,_t),n.texSubImage2D(t.TEXTURE_2D,0,mt,_t,Et,1,k,st,b.data)}A.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,ut)}}function Oe(A,b,k){let st=t.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)st=t.TEXTURE_2D_ARRAY;if(b.isData3DTexture)st=t.TEXTURE_3D;let tt=oe(A,b),at=b.source;n.bindTexture(st,A.__webglTexture,t.TEXTURE0+k);let ct=i.get(at);if(at.version!==ct.__version||tt===!0){if(n.activeTexture(t.TEXTURE0+k),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ht=ne.getPrimaries(ne.workingColorSpace),Zt=b.colorSpace===Yi?null:ne.getPrimaries(b.colorSpace),It=b.colorSpace===Yi||ht===Zt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,It)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=y(b.image,!1,s.maxTextureSize);Q=Ot(b,Q);let ut=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),C=S(b.internalFormat,ut,Ut,b.normalized,b.colorSpace,b.isVideoTexture);fe(st,b);let J,it=b.mipmaps,lt=b.isVideoTexture!==!0,mt=ct.__version===void 0||tt===!0,_t=at.dataReady,Et=M(b,Q);if(b.isDepthTexture){if(C=g(b.format===ri,b.type),mt)if(lt)n.texStorage2D(t.TEXTURE_2D,1,C,Q.width,Q.height);else n.texImage2D(t.TEXTURE_2D,0,C,Q.width,Q.height,0,ut,Ut,null)}else if(b.isDataTexture)if(it.length>0){if(lt&&mt)n.texStorage2D(t.TEXTURE_2D,Et,C,it[0].width,it[0].height);for(let ht=0,Zt=it.length;ht<Zt;ht++)if(J=it[ht],lt){if(_t)n.texSubImage2D(t.TEXTURE_2D,ht,0,0,J.width,J.height,ut,Ut,J.data)}else n.texImage2D(t.TEXTURE_2D,ht,C,J.width,J.height,0,ut,Ut,J.data);b.generateMipmaps=!1}else if(lt){if(mt)n.texStorage2D(t.TEXTURE_2D,Et,C,Q.width,Q.height);if(_t)we(b,Q,ut,Ut)}else n.texImage2D(t.TEXTURE_2D,0,C,Q.width,Q.height,0,ut,Ut,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(lt&&mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Et,C,it[0].width,it[0].height,Q.depth);for(let ht=0,Zt=it.length;ht<Zt;ht++)if(J=it[ht],b.format!==si)if(ut!==null)if(lt){if(_t)if(b.layerUpdates.size>0){let It=ac(J.width,J.height,b.format,b.type);for(let gt of b.layerUpdates){let Qt=J.data.subarray(gt*It/J.data.BYTES_PER_ELEMENT,(gt+1)*It/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ht,0,0,gt,J.width,J.height,1,ut,Qt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,Q.depth,ut,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ht,C,J.width,J.height,Q.depth,0,J.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(_t)n.texSubImage3D(t.TEXTURE_2D_ARRAY,ht,0,0,0,J.width,J.height,Q.depth,ut,Ut,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,ht,C,J.width,J.height,Q.depth,0,ut,Ut,J.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(lt&&mt)n.texStorage2D(t.TEXTURE_2D,Et,C,it[0].width,it[0].height);for(let ht=0,Zt=it.length;ht<Zt;ht++)if(J=it[ht],b.format!==si)if(ut!==null)if(lt){if(_t)n.compressedTexSubImage2D(t.TEXTURE_2D,ht,0,0,J.width,J.height,ut,J.data)}else n.compressedTexImage2D(t.TEXTURE_2D,ht,C,J.width,J.height,0,J.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(lt){if(_t)n.texSubImage2D(t.TEXTURE_2D,ht,0,0,J.width,J.height,ut,Ut,J.data)}else n.texImage2D(t.TEXTURE_2D,ht,C,J.width,J.height,0,ut,Ut,J.data)}else if(b.isDataArrayTexture)if(lt){if(mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Et,C,Q.width,Q.height,Q.depth);if(_t)if(b.layerUpdates.size>0){let ht=ac(Q.width,Q.height,b.format,b.type);for(let Zt of b.layerUpdates){let It=Q.data.subarray(Zt*ht/Q.data.BYTES_PER_ELEMENT,(Zt+1)*ht/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Zt,Q.width,Q.height,1,ut,Ut,It)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,Ut,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,ut,Ut,Q.data);else if(b.isData3DTexture)if(lt){if(mt)n.texStorage3D(t.TEXTURE_3D,Et,C,Q.width,Q.height,Q.depth);if(_t)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,Ut,Q.data)}else n.texImage3D(t.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,ut,Ut,Q.data);else if(b.isFramebufferTexture){if(mt)if(lt)n.texStorage2D(t.TEXTURE_2D,Et,C,Q.width,Q.height);else{let ht=Q.width,Zt=Q.height;for(let It=0;It<Et;It++)n.texImage2D(t.TEXTURE_2D,It,C,ht,Zt,0,ut,Ut,null),ht>>=1,Zt>>=1}}else if(b.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let ht=t.canvas;if(ht.getAttribute("content")!=="drawable")ht.setAttribute("content","drawable");if(!Q.hasAttribute("drawable"))Q.setAttribute("drawable","");if(Q.parentNode!==ht){ht.appendChild(Q),u.add(b),ht.onpaint=(Qt)=>{let Ne=Qt.changedElements;for(let vn of u)if(Ne.includes(vn.image))vn.needsUpdate=!0},ht.requestPaint();return}let Zt;try{Zt=ht.getElementImageDefaultSize(Q)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;ht.requestPaint();return}let It=Math.ceil(Zt.width),gt=Math.ceil(Zt.height);if(It===0||gt===0)return;if(mt||A.__width!==It||A.__height!==gt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,It,gt,0,t.RGBA,t.UNSIGNED_BYTE,null),A.__width=It,A.__height=gt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Q,{width:It,height:gt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(it.length>0){if(lt&&mt){let ht=Se(it[0]);n.texStorage2D(t.TEXTURE_2D,Et,C,ht.width,ht.height)}for(let ht=0,Zt=it.length;ht<Zt;ht++)if(J=it[ht],lt){if(_t)n.texSubImage2D(t.TEXTURE_2D,ht,0,0,ut,Ut,J)}else n.texImage2D(t.TEXTURE_2D,ht,C,ut,Ut,J);b.generateMipmaps=!1}else if(lt){if(mt){let ht=Se(Q);n.texStorage2D(t.TEXTURE_2D,Et,C,ht.width,ht.height)}if(_t)n.texSubImage2D(t.TEXTURE_2D,0,0,0,ut,Ut,Q)}else n.texImage2D(t.TEXTURE_2D,0,C,ut,Ut,Q);if(v(b)&&b.mipmapsAutoUpdate===!0)E(st);if(ct.__version=at.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function cn(A,b,k){if(b.image.length!==6)return;let st=oe(A,b),tt=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+k);let at=i.get(tt);if(tt.version!==at.__version||st===!0){n.activeTexture(t.TEXTURE0+k);let ct=ne.getPrimaries(ne.workingColorSpace),q=b.colorSpace===Yi?null:ne.getPrimaries(b.colorSpace),Q=b.colorSpace===Yi||ct===q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ut=b.isCompressedTexture||b.image[0].isCompressedTexture,Ut=b.image[0]&&b.image[0].isDataTexture,C=[];for(let gt=0;gt<6;gt++){if(!ut&&!Ut)C[gt]=y(b.image[gt],!0,s.maxCubemapSize);else C[gt]=Ut?b.image[gt].image:b.image[gt];C[gt]=Ot(b,C[gt])}let J=C[0],it=r.convert(b.format,b.colorSpace),lt=r.convert(b.type),mt=S(b.internalFormat,it,lt,b.normalized,b.colorSpace),_t=b.isVideoTexture!==!0,Et=at.__version===void 0||st===!0,ht=tt.dataReady,Zt=M(b,J);fe(t.TEXTURE_CUBE_MAP,b);let It;if(b.isDepthTexture){if(mt=g(b.format===ri,b.type),Et)if(_t)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,mt,J.width,J.height);else for(let gt=0;gt<6;gt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,mt,J.width,J.height,0,it,lt,null)}else if(ut){if(_t&&Et)n.texStorage2D(t.TEXTURE_CUBE_MAP,Zt,mt,J.width,J.height);for(let gt=0;gt<6;gt++){It=C[gt].mipmaps;for(let Qt=0;Qt<It.length;Qt++){let Ne=It[Qt];if(b.format!==si)if(it!==null)if(_t){if(ht)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt,0,0,Ne.width,Ne.height,it,Ne.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt,mt,Ne.width,Ne.height,0,Ne.data);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(_t){if(ht)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt,0,0,Ne.width,Ne.height,it,lt,Ne.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt,mt,Ne.width,Ne.height,0,it,lt,Ne.data)}}}else{if(It=b.mipmaps,_t&&Et){if(It.length>0)Zt++;let gt=Se(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Zt,mt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Ut){if(_t){if(ht)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,C[gt].width,C[gt].height,it,lt,C[gt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,mt,C[gt].width,C[gt].height,0,it,lt,C[gt].data);for(let Qt=0;Qt<It.length;Qt++){let vn=It[Qt].image[gt].image;if(_t){if(ht)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt+1,0,0,vn.width,vn.height,it,lt,vn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt+1,mt,vn.width,vn.height,0,it,lt,vn.data)}}else{if(_t){if(ht)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,it,lt,C[gt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,mt,it,lt,C[gt]);for(let Qt=0;Qt<It.length;Qt++){let Ne=It[Qt];if(_t){if(ht)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt+1,0,0,it,lt,Ne.image[gt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Qt+1,mt,it,lt,Ne.image[gt])}}}if(v(b)&&b.mipmapsAutoUpdate===!0)E(t.TEXTURE_CUBE_MAP);if(at.__version=tt.version,b.onUpdate)b.onUpdate(b)}A.__version=b.version}function ce(A,b,k,st,tt,at){let ct=r.convert(k.format,k.colorSpace),q=r.convert(k.type),Q=S(k.internalFormat,ct,q,k.normalized,k.colorSpace),ut=i.get(b),Ut=i.get(k);if(Ut.__renderTarget=b,!ut.__hasExternalTextures){let C=Math.max(1,b.width>>at),J=Math.max(1,b.height>>at);if(tt===t.TEXTURE_3D||tt===t.TEXTURE_2D_ARRAY)n.texImage3D(tt,at,Q,C,J,b.depth,0,ct,q,null);else n.texImage2D(tt,at,Q,C,J,0,ct,q,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,A),qt(b))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,st,tt,Ut.__webglTexture,0,et(b));else if(tt===t.TEXTURE_2D||tt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,st,tt,Ut.__webglTexture,at);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Pe(A,b,k){if(t.bindRenderbuffer(t.RENDERBUFFER,A),b.depthBuffer){let st=b.depthTexture,tt=st&&st.isDepthTexture?st.type:null,at=g(b.stencilBuffer,tt),ct=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(qt(b))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,et(b),at,b.width,b.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,et(b),at,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,at,b.width,b.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,ct,t.RENDERBUFFER,A)}else{let st=b.textures;for(let tt=0;tt<st.length;tt++){let at=st[tt],ct=r.convert(at.format,at.colorSpace),q=r.convert(at.type),Q=S(at.internalFormat,ct,q,at.normalized,at.colorSpace);if(qt(b))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,et(b),Q,b.width,b.height);else if(k)t.renderbufferStorageMultisample(t.RENDERBUFFER,et(b),Q,b.width,b.height);else t.renderbufferStorage(t.RENDERBUFFER,Q,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function rn(A,b,k){let st=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(b.depthTexture);tt.__renderTarget=b;let at=st?b.depthTexture.image[0]:b.depthTexture.image;if(!tt.__webglTexture||at.width!==b.width||at.height!==b.height)at.width=b.width,at.height=b.height,b.depthTexture.needsUpdate=!0;if(st)wt(b.depthTexture,0);else St(b.depthTexture,0);let ct=tt.__webglTexture,q=et(b),Q=st?t.TEXTURE_CUBE_MAP_POSITIVE_X+k:t.TEXTURE_2D,ut=b.depthTexture.format===ri?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===Xi)if(qt(b))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ut,Q,ct,0,q);else t.framebufferTexture2D(t.FRAMEBUFFER,ut,Q,ct,0);else if(b.depthTexture.format===ri)if(qt(b))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ut,Q,ct,0,q);else t.framebufferTexture2D(t.FRAMEBUFFER,ut,Q,ct,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(A){let b=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){let st=A.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(st){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=st}if(A.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let st=0;st<6;st++)rn(b.__webglFramebuffer[st],A,st);else if(A.texture.mipmaps.length>0)rn(b.__webglFramebuffer[0],A,0);else rn(b.__webglFramebuffer,A,0);else if(k){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=t.createRenderbuffer(),Pe(b.__webglDepthbuffer[st],A,!1);else{let tt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer[st];t.bindRenderbuffer(t.RENDERBUFFER,at),t.framebufferRenderbuffer(t.FRAMEBUFFER,tt,t.RENDERBUFFER,at)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),Pe(b.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,at),t.framebufferRenderbuffer(t.FRAMEBUFFER,tt,t.RENDERBUFFER,at)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function hn(A,b,k){let st=i.get(A);if(b!==void 0)ce(st.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(k!==void 0)qe(A)}function D(A){let b=A.texture,k=i.get(A),st=i.get(b);A.addEventListener("dispose",V),R(A);let tt=A.textures,at=A.isWebGLCubeRenderTarget===!0,ct=tt.length>1;if(!ct){if(st.__webglTexture===void 0)st.__webglTexture=t.createTexture();st.__version=b.version,o.memory.textures++}if(at){k.__webglFramebuffer=[];for(let q=0;q<6;q++)if(b.mipmaps.length>0){k.__webglFramebuffer[q]=[];for(let Q=0;Q<b.mipmaps.length;Q++)k.__webglFramebuffer[q][Q]=t.createFramebuffer()}else k.__webglFramebuffer[q]=t.createFramebuffer()}else{if(b.mipmaps.length>0){k.__webglFramebuffer=[];for(let q=0;q<b.mipmaps.length;q++)k.__webglFramebuffer[q]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(ct)for(let q=0,Q=tt.length;q<Q;q++){let ut=i.get(tt[q]);if(ut.__webglTexture===void 0)ut.__webglTexture=t.createTexture(),o.memory.textures++}if(A.samples>0&&qt(A)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let q=0;q<tt.length;q++){let Q=tt[q];k.__webglColorRenderbuffer[q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[q]);let ut=r.convert(Q.format,Q.colorSpace),Ut=r.convert(Q.type),C=S(Q.internalFormat,ut,Ut,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),J=et(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,C,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+q,t.RENDERBUFFER,k.__webglColorRenderbuffer[q])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer)k.__webglDepthRenderbuffer=t.createRenderbuffer(),Pe(k.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(at){n.bindTexture(t.TEXTURE_CUBE_MAP,st.__webglTexture),fe(t.TEXTURE_CUBE_MAP,b);for(let q=0;q<6;q++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)ce(k.__webglFramebuffer[q][Q],A,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,Q);else ce(k.__webglFramebuffer[q],A,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);if(v(b))E(t.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(ct){for(let q=0,Q=tt.length;q<Q;q++){let ut=tt[q],Ut=i.get(ut),C=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)C=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(C,Ut.__webglTexture),fe(C,ut),ce(k.__webglFramebuffer,A,ut,t.COLOR_ATTACHMENT0+q,C,0),v(ut))E(C)}n.unbindTexture()}else{let q=t.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)q=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(q,st.__webglTexture),fe(q,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)ce(k.__webglFramebuffer[Q],A,b,t.COLOR_ATTACHMENT0,q,Q);else ce(k.__webglFramebuffer,A,b,t.COLOR_ATTACHMENT0,q,0);if(v(b))E(q);else if(b.mipmaps.length>0)t.texParameteri(q,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)qe(A)}function un(A){let b=A.textures;for(let k=0,st=b.length;k<st;k++){let tt=b[k];if(v(tt)&&tt.mipmapsAutoUpdate===!0){let at=T(A),ct=i.get(tt).__webglTexture;n.bindTexture(at,ct),E(at),n.unbindTexture()}}}let ot=[];function pt(A){if(A.samples>0){if(qt(A)===!1){let{textures:b,width:k,height:st}=A,tt=t.COLOR_BUFFER_BIT,at=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ct=i.get(A),q=b.length>1;if(q)for(let ut=0;ut<b.length;ut++)n.bindFramebuffer(t.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ct.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ut=0;ut<b.length;ut++){if(A.resolveDepthBuffer){if(A.depthBuffer)tt|=t.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)tt|=t.STENCIL_BUFFER_BIT}if(q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let Ut=i.get(b[ut]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ut,0)}if(t.blitFramebuffer(0,0,k,st,0,0,k,st,tt,t.NEAREST),l===!0){if(ot.length=0,ot.push(t.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)ot.push(at);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ot)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),q)for(let ut=0;ut<b.length;ut++){n.bindFramebuffer(t.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let Ut=i.get(b[ut]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ct.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.TEXTURE_2D,Ut,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let b=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function et(A){return Math.min(s.maxSamples,A.samples)}function qt(A){let b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(A){let b=o.render.frame;if(h.get(A)!==b)h.set(A,b),A.update()}function Ot(A,b){let{colorSpace:k,format:st,type:tt}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return b;if(k!==Sl&&k!==Yi)if(ne.getTransfer(k)===xe){if(st!==si||tt!==In)zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else kt("WebGLTextures: Unsupported texture color space:",k);return b}function Se(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.getTextureUnits=yt,this.setTextureUnits=Mt,this.setTexture2D=St,this.setTexture2DArray=Rt,this.setTexture3D=Nt,this.setTextureCube=wt,this.rebindTextures=hn,this.setupRenderTarget=D,this.updateRenderTargetMipmap=un,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=qt,this.dispose=Z}function d_(t,e){function n(i,s=Yi){let r,o=ne.getTransfer(s);if(i===In)return t.UNSIGNED_BYTE;if(i===ka)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ha)return t.UNSIGNED_SHORT_5_5_5_1;if(i===vu)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===yu)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===xu)return t.BYTE;if(i===_u)return t.SHORT;if(i===sr)return t.UNSIGNED_SHORT;if(i===za)return t.INT;if(i===Vn)return t.UNSIGNED_INT;if(i===Wn)return t.FLOAT;if(i===tn)return t.HALF_FLOAT;if(i===Mu)return t.ALPHA;if(i===Su)return t.RGB;if(i===si)return t.RGBA;if(i===Xi)return t.DEPTH_COMPONENT;if(i===ri)return t.DEPTH_STENCIL;if(i===bu)return t.RED;if(i===Ga)return t.RED_INTEGER;if(i===qi)return t.RG;if(i===Va)return t.RG_INTEGER;if(i===Wa)return t.RGBA_INTEGER;if(i===io||i===so||i===ro||i===oo)if(o===xe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===qa||i===Ya||i===Za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ja||i===$a||i===Ka||i===Qa||i===ja||i===ao||i===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ja||i===$a)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ka)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qa)return r.COMPRESSED_R11_EAC;if(i===ja)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return r.COMPRESSED_RG11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===el||i===nl||i===il||i===sl||i===rl||i===ol||i===al||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===el)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ul)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ml||i===gl||i===xl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ml)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_l||i===vl||i===lo||i===yl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Wi)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var f_=`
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

}`;class Td{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vo(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Fn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ad extends oi{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",_=new Td,m={},f=e.getContextAttributes(),y=null,v=null,E=[],T=[],S=new bt,g=null,M=null,R=new an;R.viewport=new ye;let U=new an;U.viewport=new ye;let I=[R,U],V=new sc,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=E[K];if(rt===void 0)rt=new ar,E[K]=rt;return rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=E[K];if(rt===void 0)rt=new ar,E[K]=rt;return rt.getGripSpace()},this.getHand=function(K){let rt=E[K];if(rt===void 0)rt=new ar,E[K]=rt;return rt.getHandSpace()};function Z(K){let rt=T.indexOf(K.inputSource);if(rt===-1)return;let St=E[rt];if(St!==void 0)St.update(K.inputSource,K.frame,l||r),St.dispatchEvent({type:K.type,data:K.inputSource})}function j(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",H);for(let K=0;K<E.length;K++){let rt=T[K];if(rt===null)continue;T[K]=null,E[K].disconnect(rt)}F=null,B=null,_.reset();for(let K in m)delete m[K];if(t.setRenderTarget(y),d=null,u=null,h=null,i=null,v=null,Mt.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(S.width,S.height,!1),M!==null){let K=M.camera;K.fov=M.fov,K.zoom=M.zoom,K.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){if(s=K,n.isPresenting===!0)zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){if(o=K,n.isPresenting===!0)zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",j),i.addEventListener("inputsourceschange",H),f.xrCompatible!==!0)await e.makeXRCompatible();if(g=t.getPixelRatio(),t.getSize(S),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let St={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ze(d.framebufferWidth,d.framebufferHeight,{format:si,type:In,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let St=null,Rt=null,Nt=null;if(f.depth)Nt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=f.stencil?ri:Xi,Rt=f.stencil?Wi:Vn;let wt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(wt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new ze(u.textureWidth,u.textureHeight,{format:si,type:In,depthTexture:new Xn(u.textureWidth,u.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),Mt.setContext(i),Mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(K){for(let rt=0;rt<K.removed.length;rt++){let St=K.removed[rt],Rt=T.indexOf(St);if(Rt>=0)T[Rt]=null,E[Rt].disconnect(St)}for(let rt=0;rt<K.added.length;rt++){let St=K.added[rt],Rt=T.indexOf(St);if(Rt===-1){for(let wt=0;wt<E.length;wt++)if(wt>=T.length){T.push(St),Rt=wt;break}else if(T[wt]===null){T[wt]=St,Rt=wt;break}if(Rt===-1)break}let Nt=E[Rt];if(Nt)Nt.connect(St)}}function nt(K,rt){if(rt===null)K.matrixWorld.copy(K.matrix);else K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix);K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let{near:rt,far:St}=K;if(_.texture!==null){if(_.depthNear>0)rt=_.depthNear;if(_.depthFar>0)St=_.depthFar}if(V.near=U.near=R.near=rt,V.far=U.far=R.far=St,F!==V.near||B!==V.far)i.updateRenderState({depthNear:V.near,depthFar:V.far}),F=V.near,B=V.far;V.layers.mask=K.layers.mask|6,R.layers.mask=V.layers.mask&-5,U.layers.mask=V.layers.mask&-3;let Rt=K.parent,Nt=V.cameras;nt(V,Rt);for(let wt=0;wt<Nt.length;wt++)nt(Nt[wt],Rt);if(V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),M===null&&K.isPerspectiveCamera)M={camera:K,fov:K.fov,zoom:K.zoom};z(K,V,Rt)};function z(K,rt,St){if(St===null)K.matrix.copy(rt.matrixWorld);else K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld);if(K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera)K.fov=Ss*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1}this.getCamera=function(){return V},this.getFoveation=function(){if(u===null&&d===null)return;return a},this.setFoveation=function(K){if(a=K,u!==null)u.fixedFoveation=K;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=K},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(V)},this.getCameraTexture=function(K){return m[K]};let Y=null;function yt(K,rt){if(c=rt.getViewerPose(l||r),p=rt,c!==null){let St=c.views;if(d!==null)t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v);let Rt=!1;if(St.length!==V.cameras.length)V.cameras.length=0,Rt=!0;for(let Yt=0;Yt<St.length;Yt++){let Vt=St[Yt],fe=null;if(d!==null)fe=d.getViewport(Vt);else{let _e=h.getViewSubImage(u,Vt);if(fe=_e.viewport,Yt===0)t.setRenderTargetTextures(v,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(v)}let oe=I[Yt];if(oe===void 0)oe=new an,oe.layers.enable(Yt),oe.viewport=new ye,I[Yt]=oe;if(oe.matrix.fromArray(Vt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Vt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(fe.x,fe.y,fe.width,fe.height),Yt===0)V.matrix.copy(oe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale);if(Rt===!0)V.cameras.push(oe)}let Nt=i.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Yt=h.getDepthInformation(St[0]);if(Yt&&Yt.isValid&&Yt.texture)_.init(Yt,i.renderState)}if(Nt&&Nt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Yt=0;Yt<St.length;Yt++){let Vt=St[Yt].camera;if(Vt){let fe=m[Vt];if(!fe)fe=new vo,m[Vt]=fe;let oe=h.getCameraImage(Vt);fe.sourceTexture=oe}}}}for(let St=0;St<E.length;St++){let Rt=T[St],Nt=E[St];if(Rt!==null&&Nt!==void 0)Nt.update(Rt,rt,l||r)}if(Y)Y(K,rt);if(rt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:rt});p=null}let Mt=new hd;Mt.setAnimationLoop(yt),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}}var m_=new Dt,Rd=new Wt;Rd.set(-1,0,0,0,1,0,0,0,1);function g_(t,e){function n(m,f){if(m.matrixAutoUpdate===!0)m.updateMatrix();f.value.copy(m.matrix)}function i(m,f){if(f.color.getRGB(m.fogColor.value,Wl(t)),f.isFog)m.fogNear.value=f.near,m.fogFar.value=f.far;else if(f.isFogExp2)m.fogDensity.value=f.density}function s(m,f,y,v,E){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(m,f);else if(f.isMeshLambertMaterial){if(r(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(m,f),u(m,f);else if(f.isMeshPhongMaterial){if(r(m,f),h(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(m,f),d(m,f),f.isMeshPhysicalMaterial)p(m,f,E)}else if(f.isMeshMatcapMaterial)r(m,f),x(m,f);else if(f.isMeshDepthMaterial)r(m,f);else if(f.isMeshDistanceMaterial)r(m,f),_(m,f);else if(f.isMeshNormalMaterial)r(m,f);else if(f.isLineBasicMaterial){if(o(m,f),f.isLineDashedMaterial)a(m,f)}else if(f.isPointsMaterial)l(m,f,y,v);else if(f.isSpriteMaterial)c(m,f);else if(f.isShadowMaterial)m.color.value.copy(f.color),m.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(m,f){if(m.opacity.value=f.opacity,f.color)m.diffuse.value.copy(f.color);if(f.emissive)m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.bumpMap){if(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===dn)m.bumpScale.value*=-1}if(f.normalMap){if(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===dn)m.normalScale.value.negate()}if(f.displacementMap)m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias;if(f.emissiveMap)m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform);if(f.specularMap)m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest;let y=e.get(f),{envMap:v,envMapRotation:E}=y;if(v){if(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(E)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(Rd);m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio}if(f.lightMap)m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform);if(f.aoMap)m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform)}function o(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map)m.map.value=f.map,n(f.map,m.mapTransform)}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,v){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map)m.map.value=f.map,n(f.map,m.uvTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function c(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){if(f.gradientMap)m.gradientMap.value=f.gradientMap}function d(m,f){if(m.metalness.value=f.metalness,f.metalnessMap)m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=f.roughness,f.roughnessMap)m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform);if(f.envMap)m.envMapIntensity.value=f.envMapIntensity}function p(m,f,y){if(m.ior.value=f.ior,f.diffuseRoughness>0){if(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(f.sheen>0){if(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform);if(f.sheenRoughnessMap)m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform);if(f.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===dn)m.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)m.dispersion.value=f.dispersion;if(f.retroreflectivity>0)m.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform);if(f.iridescenceThicknessMap)m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(f.transmission>0){if(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap)m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=f.thickness,f.thicknessMap)m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap)m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform);if(f.specularIntensityMap)m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform)}function x(m,f){if(f.matcap)m.matcap.value=f.matcap}function _(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function x_(t,e,n,i){let s={},r={};function o(y,v){let E=v.program;i.uniformBlockBinding(y,E,s[y.id])}function a(y,v){let E=s[y.id];if(E===void 0)x(y),E=l(y),s[y.id]=E,y.addEventListener("dispose",m);let T=v.program;i.updateUBOMapping(y,T);let S=e.render.frame;if(r[y.id]!==S)c(y),r[y.id]=S}function l(y){let v=t.createBuffer(),{__size:E,usage:T}=y;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,E,T),t.bindBuffer(t.UNIFORM_BUFFER,null),v}function c(y){let v=s[y.id],{uniforms:E,__cache:T}=y;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let S=0,g=E.length;S<g;S++){let M=E[S];if(Array.isArray(M))for(let R=0,U=M.length;R<U;R++)h(M[R],S,R,T);else h(M,S,0,T)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(y,v,E,T){if(d(y,v,E,T)===!0){let{__offset:S,value:g}=y;if(Array.isArray(g)){let M=0;for(let R=0;R<g.length;R++){let U=g[R],I=_(U,!0);u(U,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,y.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,y.__data)}}function u(y,v,E){if(typeof y==="number"||typeof y==="boolean")v[E]=y;else if(y.isMatrix3)v[E]=y.elements[0],v[E+1]=y.elements[1],v[E+2]=y.elements[2],v[E+3]=0,v[E+4]=y.elements[3],v[E+5]=y.elements[4],v[E+6]=y.elements[5],v[E+7]=0,v[E+8]=y.elements[6],v[E+9]=y.elements[7],v[E+10]=y.elements[8],v[E+11]=0;else if(ArrayBuffer.isView(y))v.set(y.subarray(0,v.length-E),E);else y.toArray(v,E)}function d(y,v,E,T){let S=y.value,g=v+"_"+E;if(Array.isArray(S)){if(T[g]===void 0)T[g]=[];let M=T[g],R=!1;for(let U=0;U<S.length;U++)if(p(S[U],M,U)===!0)R=!0;return R}return p(S,T,g)}function p(y,v,E){if(v[E]===void 0){if(typeof y==="number"||typeof y==="boolean")v[E]=y;else if(ArrayBuffer.isView(y))v[E]=y.slice();else v[E]=y.clone();return!0}else{let T=v[E];if(typeof y==="number"||typeof y==="boolean"){if(T!==y)return v[E]=y,!0}else if(ArrayBuffer.isView(y))return!0;else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function x(y){let v=y.uniforms,E=0,T=16;for(let g=0,M=v.length;g<M;g++){let R=Array.isArray(v[g])?v[g]:[v[g]];for(let U=0,I=R.length;U<I;U++){let V=R[U],F=Array.isArray(V.value)?V.value:[V.value],B=Array.isArray(v[g])||Array.isArray(V.value),Z=E;for(let H=0,nt=F.length;H<nt;H++){let z=F[H],Y=_(z,B),yt=E%T,Mt=yt%Y.boundary,K=yt+Mt;if(E+=Mt,K!==0&&T-K<Y.storage)E+=T-K;if(H===0)Z=E;E+=Y.storage}let j=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new j((E-Z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Z}}let S=E%T;if(S>0)E+=T-S;return y.__size=E,y.__cache={},this}function _(y,v){let E={boundary:0,storage:0};if(typeof y==="number"||typeof y==="boolean")E.boundary=4,E.storage=4;else if(y.isVector2)E.boundary=8,E.storage=8;else if(y.isVector3||y.isColor)E.boundary=16,E.storage=12;else if(y.isVector4)E.boundary=16,E.storage=16;else if(y.isMatrix3)E.boundary=16,E.storage=48;else if(y.isMatrix4)E.boundary=16,E.storage=64;else if(y.isTexture)zt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(y))E.boundary=16,E.storage=y.byteLength;else zt("WebGLRenderer: Unsupported uniform value type.",y);if(v===!0)E.boundary=16,E.storage=Math.ceil(E.storage/16)*16;return E}function m(y){let v=y.target;v.removeEventListener("dispose",m),t.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let y in s)t.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:f}}var __=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function v_(){if(Yn===null)Yn=new Cs(__,16,16,qi,tn),Yn.name="DFG_LUT",Yn.minFilter=fn,Yn.magFilter=fn,Yn.wrapS=eo,Yn.wrapT=eo,Yn.generateMipmaps=!1,Yn.needsUpdate=!0;return Yn}class dc{constructor(t={}){let{canvas:e=Iu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=In}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=d,_=new Set([Wa,Va,Ga]),m=new Set([In,Vn,sr,Wi,ka,Ha]),f=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,S=[],g=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,I=null,V=null,F=null,B=null;this._outputColorSpace=wu;let Z=0,j=0,H=null,nt=-1,z=null,Y=new ye,yt=new ye,Mt=null,K=new le(0),rt=0,{width:St,height:Rt}=e,Nt=1,wt=null,re=null,Yt=new ye(0,0,St,Rt),Vt=new ye(0,0,St,Rt),fe=!1,oe=new bs,_e=new go,we=!1,Oe=!1,cn=new Dt,ce=new P,Pe=new ye,rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function hn(){return H===null?Nt:1}let D=n;function un(w,N){return e.getContext(w,N)}let ot,pt,et,qt,Pt,Ot,Se,A,b,k,st,tt,at,ct,q,Q,ut,Ut,C,J,it,lt,mt;try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${Oh}`);if(e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",It,!1),D===null){if(D=un("webgl2",w),D===null)if(un("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(w){throw e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),kt("WebGLRenderer: "+w.message),w}function _t(){if(ot=new Pg(D),ot.init(),it=new d_(D,ot),pt=new vg(D,ot,t,it),et=new h_(D,ot),pt.reversedDepthBuffer&&u)et.buffers.depth.setReversed(!0);V=D.createFramebuffer(),F=D.createFramebuffer(),B=D.createFramebuffer(),qt=new Ng(D),Pt=new $x,Ot=new u_(D,ot,et,Pt,pt,it,qt),Se=new Cg(R),A=new Lp(D),lt=new xg(D,A),b=new Ig(D,A,qt,lt),k=new Ug(D,b,A,lt,qt),Ut=new Dg(D,pt,Ot),q=new yg(Pt),st=new Jx(R,Se,ot,pt,lt,q),tt=new g_(R,Pt),at=new Qx,ct=new s_(ot),ut=new gg(R,Se,et,k,p,a),Q=new c_(R,k,pt),mt=new x_(D,qt,pt,et),C=new _g(D,ot,qt),J=new Lg(D,ot,qt),qt.programs=st.programs,R.capabilities=pt,R.extensions=ot,R.properties=Pt,R.renderLists=at,R.shadowMap=Q,R.state=et,R.info=qt}if(x!==In)M=new Og(x,e.width,e.height,o,i,s);let Et=new Ad(R,D);this.xr=Et,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=ot.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=ot.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(w){if(w===void 0||w===Nt)return;Nt=w,this.setSize(St,Rt,!1)},this.getSize=function(w){return w.set(St,Rt)},this.setSize=function(w,N,X=!0){if(Et.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(St=w,Rt=N,e.width=Math.floor(w*Nt),e.height=Math.floor(N*Nt),X===!0)e.style.width=w+"px",e.style.height=N+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(St*Nt,Rt*Nt).floor()},this.setDrawingBufferSize=function(w,N,X){if(St=w,Rt=N,Nt=X,e.width=Math.floor(w*X),e.height=Math.floor(N*X),M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,w,N)},this.setEffects=function(w){if(x===In){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(Yt)},this.setViewport=function(w,N,X,G){if(w.isVector4)Yt.set(w.x,w.y,w.z,w.w);else Yt.set(w,N,X,G);et.viewport(Y.copy(Yt).multiplyScalar(hn()).round())},this.getScissor=function(w){return w.copy(Vt)},this.setScissor=function(w,N,X,G){if(w.isVector4)Vt.set(w.x,w.y,w.z,w.w);else Vt.set(w,N,X,G);et.scissor(yt.copy(Vt).multiplyScalar(hn()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(w){et.setScissorTest(fe=w)},this.setOpaqueSort=function(w){wt=w},this.setTransparentSort=function(w){re=w},this.getClearColor=function(w){return w.copy(ut.getClearColor())},this.setClearColor=function(){ut.setClearColor(...arguments)},this.getClearAlpha=function(){return ut.getClearAlpha()},this.setClearAlpha=function(){ut.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,X=!0){let G=0;if(w){let W=!1;if(H!==null){let dt=H.texture.format;W=_.has(dt)}if(W){let dt=H.texture.type,Tt=m.has(dt),ft=ut.getClearColor(),vt=ut.getClearAlpha(),{r:Ft,g:Ht,b:ee}=ft;if(Tt)f[0]=Ft,f[1]=Ht,f[2]=ee,f[3]=vt,D.clearBufferuiv(D.COLOR,0,f);else y[0]=Ft,y[1]=Ht,y[2]=ee,y[3]=vt,D.clearBufferiv(D.COLOR,0,y)}else G|=D.COLOR_BUFFER_BIT}if(N)G|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(X)G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(G!==0)D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){if(e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),M!==null)M.dispose();ut.dispose(),at.dispose(),ct.dispose(),Ot.dispose(),Pt.dispose(),Se.dispose(),k.dispose(),b.dispose(),lt.dispose(),mt.dispose(),st.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Jc),Et.removeEventListener("sessionend",$c),Di.stop()};function ht(w){w.preventDefault(),Cl("WebGLRenderer: Context Lost."),U=!0}function Zt(){Cl("WebGLRenderer: Context Restored."),U=!1;let w=qt.autoReset,N=Q.enabled,X=Q.autoUpdate,G=Q.needsUpdate,W=Q.type;_t(),qt.autoReset=w,Q.enabled=N,Q.autoUpdate=X,Q.needsUpdate=G,Q.type=W}function It(w){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function gt(w){let N=w.target;N.removeEventListener("dispose",gt),Qt(N)}function Qt(w){Ne(w),Pt.remove(w)}function Ne(w){let N=Pt.get(w).programs;if(N!==void 0){if(N.forEach(function(X){st.releaseProgram(X)}),w.isShaderMaterial||w.isNodeMaterial)st.releaseShaderCache(w)}}this.renderBufferDirect=function(w,N,X,G,W,dt){if(N===null)N=rn;let Tt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ft=bf(w,N,X,G,W);et.setMaterial(G,Tt);let vt=X.index,Ft=1;if(G.wireframe===!0){if(vt=b.getWireframeAttribute(X),vt===void 0)return;Ft=2}let Ht=X.drawRange,ee=X.attributes.position,Ct=Ht.start*Ft,te=(Ht.start+Ht.count)*Ft;if(dt!==null)Ct=Math.max(Ct,dt.start*Ft),te=Math.min(te,(dt.start+dt.count)*Ft);if(vt!==null)Ct=Math.max(Ct,0),te=Math.min(te,vt.count);else if(ee!==void 0&&ee!==null)Ct=Math.max(Ct,0),te=Math.min(te,ee.count);let Te=te-Ct;if(Te<0||Te===1/0)return;lt.setup(W,G,ft,X,vt);let ve,ge=C;if(vt!==null)ve=A.get(vt),ge=J,ge.setIndex(ve);if(W.isMesh)if(G.wireframe===!0)et.setLineWidth(G.wireframeLinewidth*hn()),ge.setMode(D.LINES);else ge.setMode(D.TRIANGLES);else if(W.isLine){let Je=G.linewidth;if(Je===void 0)Je=1;if(et.setLineWidth(Je*hn()),W.isLineSegments)ge.setMode(D.LINES);else if(W.isLineLoop)ge.setMode(D.LINE_LOOP);else ge.setMode(D.LINE_STRIP)}else if(W.isPoints)ge.setMode(D.POINTS);else if(W.isSprite)ge.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(!ot.get("WEBGL_multi_draw")){let{_multiDrawStarts:Je,_multiDrawCounts:At,_multiDrawCount:on}=W,he=vt?A.get(vt).bytesPerElement:1,Ui=Pt.get(G).currentProgram.getUniforms();for(let $e=0;$e<on;$e++)Ui.setValue(D,"_gl_DrawID",$e),ge.render(Je[$e]/he,At[$e])}else ge.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)ge.renderInstances(Ct,Te,W.count);else if(X.isInstancedBufferGeometry){let Je=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,Je);ge.renderInstances(Ct,Te,At)}else ge.render(Ct,Te)};function vn(w,N,X,G){if(I!==null&&w.isNodeMaterial)I.setObject(G,w);if(we===!0)q.setState(w,X,!1);if(w.transparent===!0&&w.side===Ae&&w.forceSinglePass===!1)w.side=dn,w.needsUpdate=!0,Gs(w,N,G),w.side=ws,w.needsUpdate=!0,Gs(w,N,G),w.side=Ae;else Gs(w,N,G)}this.compile=function(w,N,X=null){if(X===null)X=w;if(I!==null)I.renderStart(w,N,X);if(T=ct.get(X),T.init(N),g.push(T),X.traverseVisible(function(W){if(W.isLight&&W.layers.test(N.layers)){if(T.pushLight(W),W.castShadow)T.pushShadow(W)}}),w!==X)w.traverseVisible(function(W){if(W.isLight&&W.layers.test(N.layers)){if(T.pushLight(W),W.castShadow)T.pushShadow(W)}});if(T.setupLights(),I!==null)I.updateLights(T.state.lightsArray);if(Oe=this.localClippingEnabled,we=q.init(this.clippingPlanes,Oe),we===!0)q.setGlobalState(this.clippingPlanes,N);if(I!==null)Q.render(T.state.shadowsArray,X,N);let G=new Set;if(w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let dt=W.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let ft=dt[Tt];vn(ft,X,N,W),G.add(ft)}else vn(dt,X,N,W),G.add(dt)}),T=g.pop(),I!==null)I.renderEnd();return G},this.compileAsync=function(w,N,X=null){let G=this.compile(w,N,X);return new Promise((W)=>{function dt(){if(G.forEach(function(Tt){let vt=Pt.get(Tt).currentProgram;if(vt===void 0||vt.isReady())G.delete(Tt)}),G.size===0){W(w);return}setTimeout(dt,10)}if(ot.get("KHR_parallel_shader_compile")!==null)dt();else setTimeout(dt,10)})};let jo=null;function Mf(w){if(jo)jo(w)}function Jc(){Di.stop()}function $c(){Di.start()}let Di=new hd;if(Di.setAnimationLoop(Mf),typeof self<"u")Di.setContext(self);this.setAnimationLoop=function(w){jo=w,Et.setAnimationLoop(w),w===null?Di.stop():Di.start()},Et.addEventListener("sessionstart",Jc),Et.addEventListener("sessionend",$c),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(I!==null)I.renderStart(w,N);let X=Et.enabled===!0&&Et.isPresenting===!0,G=M!==null&&(H===null||X)&&M.begin(R,H);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(Et.enabled===!0&&Et.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Et.cameraAutoUpdate===!0)Et.updateCamera(N);N=Et.getCamera()}if(w.isScene===!0)w.onBeforeRender(R,w,N,H);if(T=ct.get(w,g.length),T.init(N),T.state.textureUnits=Ot.getTextureUnits(),g.push(T),cn.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera)_e.setFromArrayCamera(N);else oe.setFromProjectionMatrix(cn,Rl,N.reversedDepth);if(Oe=this.localClippingEnabled,we=q.init(this.clippingPlanes,Oe),E=at.get(w,S.length),E.init(),S.push(E),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();if(Tt!==null)ta(Tt,N,-1/0,R.sortObjects)}if(ta(w,N,0,R.sortObjects),E.finish(),I!==null)I.updateLights(T.state.lightsArray);if(R.sortObjects===!0)E.sort(wt,re);if(qe=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,qe)ut.addToRenderList(E,w);if(this.info.autoReset===!0)this.info.reset();if(we===!0)q.beginShadows();let W=T.state.shadowsArray;if(Q.render(W,w,N),we===!0)q.endShadows();if((G&&M.hasRenderPass())===!1){let Tt=E.opaque,ft=E.transmissive;if(T.setupLights(),N.isArrayCamera){let vt=N.cameras;if(ft.length>0)for(let Ft=0,Ht=vt.length;Ft<Ht;Ft++){let ee=vt[Ft];Qc(Tt,ft,w,ee)}if(qe)ut.render(w);for(let Ft=0,Ht=vt.length;Ft<Ht;Ft++){let ee=vt[Ft];Kc(E,w,ee,ee.viewport)}}else{if(ft.length>0)Qc(Tt,ft,w,N);if(qe)ut.render(w);Kc(E,w,N)}}if(H!==null&&j===0)Ot.updateMultisampleRenderTarget(H),Ot.updateRenderTargetMipmap(H);if(G)M.end(R);if(w.isScene===!0)w.onAfterRender(R,w,N);if(lt.resetDefaultState(),nt=-1,z=null,g.pop(),g.length>0){if(T=g[g.length-1],Ot.setTextureUnits(T.state.textureUnits),we===!0)q.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(S.pop(),S.length>0)E=S[S.length-1];else E=null;if(I!==null)I.renderEnd()};function ta(w,N,X,G){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(N)}else if(w.isLight){if(T.pushLight(w),w.castShadow)T.pushShadow(w)}else if(w.isSprite){let Tt=N.isArrayCamera?_e:oe;if(!w.frustumCulled||w.intersectsFrustum(Tt)){if(G)Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(cn);let ft=k.update(w),vt=w.material;if(vt.visible)E.push(w,ft,vt,X,Pe.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let Tt=N.isArrayCamera?_e:oe;if(!w.frustumCulled||w.intersectsFrustum(Tt)){let ft=k.update(w),vt=w.material;if(G){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Pe.copy(w.boundingSphere.center)}else{if(ft.boundingSphere===null)ft.computeBoundingSphere();Pe.copy(ft.boundingSphere.center)}Pe.applyMatrix4(w.matrixWorld).applyMatrix4(cn)}if(Array.isArray(vt)){let Ft=ft.groups;for(let Ht=0,ee=Ft.length;Ht<ee;Ht++){let Ct=Ft[Ht],te=vt[Ct.materialIndex];if(te&&te.visible)E.push(w,ft,te,X,Pe.z,Ct,N)}}else if(vt.visible)E.push(w,ft,vt,X,Pe.z,null,N)}}}let dt=w.children;for(let Tt=0,ft=dt.length;Tt<ft;Tt++)ta(dt[Tt],N,X,G)}function Kc(w,N,X,G){let{opaque:W,transmissive:dt,transparent:Tt}=w;if(T.setupLightsView(X),we===!0)q.setGlobalState(R.clippingPlanes,X);if(G)et.viewport(Y.copy(G));if(W.length>0)wr(W,N,X);if(dt.length>0)wr(dt,N,X);if(Tt.length>0)wr(Tt,N,X);et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Qc(w,N,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let Ct=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new ze(1,1,{generateMipmaps:!0,type:Ct?tn:In,minFilter:Ei,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let dt=T.state.transmissionRenderTarget[G.id],Tt=G.viewport||Y;dt.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),vt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();if(R.setRenderTarget(dt),R.getClearColor(K),rt=R.getClearAlpha(),rt<1)R.setClearColor(16777215,.5);if(R.clear(),qe)ut.render(X);let Ht=R.toneMapping;R.toneMapping=Gn;let ee=G.viewport;if(G.viewport!==void 0)G.viewport=void 0;if(T.setupLightsView(G),we===!0)q.setGlobalState(R.clippingPlanes,G);if(wr(w,X,G),Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let te=0,Te=N.length;te<Te;te++){let ve=N[te],{object:ge,geometry:Je,material:At,group:on}=ve;if(At.side===Ae&&ge.layers.test(G.layers)){let he=At.side;At.side=dn,At.needsUpdate=!0,jc(ge,X,G,Je,At,on),At.side=he,At.needsUpdate=!0,Ct=!0}}if(Ct===!0)Ot.updateMultisampleRenderTarget(dt),Ot.updateRenderTargetMipmap(dt)}if(R.setRenderTarget(ft,vt,Ft),R.setClearColor(K,rt),ee!==void 0)G.viewport=ee;R.toneMapping=Ht}function wr(w,N,X){let G=N.isScene===!0?N.overrideMaterial:null;for(let W=0,dt=w.length;W<dt;W++){let Tt=w[W],{object:ft,geometry:vt,group:Ft}=Tt,Ht=Tt.material;if(Ht.allowOverride===!0&&G!==null)Ht=G;if(ft.layers.test(X.layers))jc(ft,N,X,vt,Ht,Ft)}}function jc(w,N,X,G,W,dt){if(I!==null&&W.isNodeMaterial)I.setObject(w,W);if(w.onBeforeRender(R,N,X,G,W,dt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(R,N,X,G,w,dt),W.transparent===!0&&W.side===Ae&&W.forceSinglePass===!1)W.side=dn,W.needsUpdate=!0,R.renderBufferDirect(X,N,G,W,w,dt),W.side=ws,W.needsUpdate=!0,R.renderBufferDirect(X,N,G,W,w,dt),W.side=Ae;else R.renderBufferDirect(X,N,G,W,w,dt);w.onAfterRender(R,N,X,G,W,dt)}function th(w){let N=0;for(let X of w)if(X.texture!==null)N++;return N}function Gs(w,N,X){if(N.isScene!==!0)N=rn;let G=Pt.get(w),W=T.state.lights,dt=T.state.shadowsArray,Tt=W.state.version,ft=st.getParameters(w,W.state,dt,N,X,T.state.lightProbeGridArray),vt=st.getProgramCacheKey(ft),Ft=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,G.fog=N.fog;let Ht=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(G.envMap=Se.get(w.envMap||G.environment,Ht),G.envMapRotation=G.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,Ft===void 0)w.addEventListener("dispose",gt),Ft=new Map,G.programs=Ft,G.programVariants=new Map;let ee=Ft.get(vt);if(ee!==void 0){if(G.currentProgram===ee&&G.lightsStateVersion===Tt)return nh(w,ft),ee}else{if(ft.uniforms=st.getUniforms(w),I!==null&&w.isNodeMaterial)I.build(w,X,ft);w.onBeforeCompile(ft,R),ee=st.acquireProgram(ft,vt),Ft.set(vt,ee),G.uniforms=ft.uniforms}let Ct=G.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Ct.clippingPlanes=q.uniform;if(nh(w,ft),G.needsLights=wf(w),G.lightsStateVersion=Tt,G.needsLights)Ct.ambientLightColor.value=W.state.ambient,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix;return G.numLightProbeGrids=th(T.state.lightProbeGridArray),G.currentProgram=ee,G.uniformsList=null,ee}function Sf(w,N,X,G,W){let dt=Pt.get(w),Tt=dt.currentProgram.id+","+G+","+W,ft=dt.programVariants.get(Tt);if(ft===void 0)ft=Gs(w,N,X),dt.programVariants.set(Tt,ft);else dt.currentProgram=ft,dt.uniformsList=null,dt.outputColorSpace=G,dt.toneMapping=W;return ft}function eh(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=mr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function nh(w,N){let X=Pt.get(w);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function bf(w,N,X,G,W){if(N.isScene!==!0)N=rn;Ot.resetTextureUnits();let dt=N.fog,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?N.environment:null,ft=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ne.workingColorSpace,vt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ft=Se.get(G.envMap||Tt,vt),Ht=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ct=!!X.morphAttributes.position,te=!!X.morphAttributes.normal,Te=!!X.morphAttributes.color,ve=Gn;if(G.toneMapped){if(H===null||H.isXRRenderTarget===!0)ve=R.toneMapping}let ge=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Je=ge!==void 0?ge.length:0,At=Pt.get(G),on=T.state.lights;if(we===!0){if(Oe===!0||w!==z){let Me=w===z&&G.id===nt;q.setState(G,w,Me)}}let he=!1,Ui=!1;if(G.version===At.__version){if(At.needsLights&&At.lightsStateVersion!==on.state.version)he=!0;else if(W.isBatchedMesh&&At.batching===!1)he=!0;else if(!W.isBatchedMesh&&At.batching===!0)he=!0;else if(W.isBatchedMesh&&At.batchingColor===!0&&W._colorsTexture===null)he=!0;else if(W.isBatchedMesh&&At.batchingColor===!1&&W._colorsTexture!==null)he=!0;else if(W.isInstancedMesh&&At.instancing===!1)he=!0;else if(!W.isInstancedMesh&&At.instancing===!0)he=!0;else if(W.isSkinnedMesh&&At.skinning===!1)he=!0;else if(!W.isSkinnedMesh&&At.skinning===!0)he=!0;else if(W.isInstancedMesh&&At.instancingColor===!0&&W.instanceColor===null)he=!0;else if(W.isInstancedMesh&&At.instancingColor===!1&&W.instanceColor!==null)he=!0;else if(W.isInstancedMesh&&At.instancingMorph===!0&&W.morphTexture===null)he=!0;else if(W.isInstancedMesh&&At.instancingMorph===!1&&W.morphTexture!==null)he=!0;else if(At.envMap!==Ft)he=!0;else if(G.fog===!0&&At.fog!==dt)he=!0;else if(At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==q.numPlanes||At.numIntersection!==q.numIntersection))he=!0;else if(At.vertexAlphas!==Ht)he=!0;else if(At.vertexTangents!==ee)he=!0;else if(At.morphTargets!==Ct)he=!0;else if(At.morphNormals!==te)he=!0;else if(At.morphColors!==Te)he=!0;else if(At.morphTargetsCount!==Je)he=!0;else if(At.numLightProbeGrids!==th(T.state.lightProbeGridArray))he=!0;else if(At.outputColorSpace!==ft||At.toneMapping!==ve)Ui=!0}else he=!0,At.__version=G.version;let $e=At.currentProgram;if(he===!0||Ui===!0){if($e=Ui===!0?Sf(G,N,W,ft,ve):Gs(G,N,W),I&&G.isNodeMaterial)I.onUpdateProgram(G,$e,At)}let Tr=!1,gi=!1,Fi=!1,ae=$e.getUniforms(),Ve=At.uniforms;if(et.useProgram($e.program))Tr=!0,gi=!0,Fi=!0;if(G.id!==nt)nt=G.id,gi=!0;if(Tr||z!==w){if(et.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();ae.setValue(D,"projectionMatrix",w.projectionMatrix),ae.setValue(D,"viewMatrix",w.matrixWorldInverse);let Be=ae.map.cameraPosition;if(Be!==void 0)Be.setValue(D,ce.setFromMatrixPosition(w.matrixWorld));if(pt.logarithmicDepthBuffer)ae.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)ae.setValue(D,"isOrthographic",w.isOrthographicCamera===!0);if(z!==w)z=w,gi=!0,Fi=!0}if(At.needsLights){if(on.state.sunShadowMap.length>0)ae.setValue(D,"sunShadowMap",on.state.sunShadowMap,Ot);if(on.state.directionalShadowMap.length>0)ae.setValue(D,"directionalShadowMap",on.state.directionalShadowMap,Ot);if(on.state.spotShadowMap.length>0)ae.setValue(D,"spotShadowMap",on.state.spotShadowMap,Ot);if(on.state.pointShadowMap.length>0)ae.setValue(D,"pointShadowMap",on.state.pointShadowMap,Ot)}if(W.isSkinnedMesh){ae.setOptional(D,W,"bindMatrix"),ae.setOptional(D,W,"bindMatrixInverse");let Me=W.skeleton;if(Me){if(Me.boneTexture===null)Me.computeBoneTexture();ae.setValue(D,"boneTexture",Me.boneTexture,Ot)}}if(W.isBatchedMesh){if(ae.setOptional(D,W,"batchingTexture"),ae.setValue(D,"batchingTexture",W._matricesTexture,Ot),ae.setOptional(D,W,"batchingIdTexture"),ae.setValue(D,"batchingIdTexture",W._indirectTexture,Ot),ae.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null)ae.setValue(D,"batchingColorTexture",W._colorsTexture,Ot)}let wn=X.morphAttributes;if(wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)Ut.update(W,X,$e);if(gi||At.receiveShadow!==W.receiveShadow)At.receiveShadow=W.receiveShadow,ae.setValue(D,"receiveShadow",W.receiveShadow);if((G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&N.environment!==null)Ve.envMapIntensity.value=N.environmentIntensity;if(Ve.dfgLUT!==void 0)Ve.dfgLUT.value=v_();if(gi){if(ae.setValue(D,"toneMappingExposure",R.toneMappingExposure),At.needsLights)Ef(Ve,Fi);if(dt&&G.fog===!0)tt.refreshFogUniforms(Ve,dt);if(tt.refreshMaterialUniforms(Ve,G,Nt,Rt,T.state.transmissionRenderTarget[w.id]),At.needsLights&&At.numLightProbeGrids>0){let Me=v,Be=0;for(let On of T.state.lightProbeGridArray){if(On.texture===null)continue;Me.textures[Be]=On.texture,Me.min[Be]=On.boundingBox.min,Me.max[Be]=On.boundingBox.max,Me.resolution[Be]=On.resolution,Me.intensity[Be]=On.intensity,Be++}for(let On in Me)Me[On].length=Be;Ve.probesSH.value=Me.textures,Ve.probesMin.value=Me.min,Ve.probesMax.value=Me.max,Ve.probesResolution.value=Me.resolution,Ve.probesIntensity.value=Me.intensity}mr.upload(D,eh(At),Ve,Ot)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0)mr.upload(D,eh(At),Ve,Ot),G.uniformsNeedUpdate=!1;if(G.isSpriteMaterial)ae.setValue(D,"center",W.center);if(ae.setValue(D,"modelViewMatrix",W.modelViewMatrix),ae.setValue(D,"normalMatrix",W.normalMatrix),ae.setValue(D,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Me=G.uniformsGroups;for(let Be=0,On=Me.length;Be<On;Be++){let sh=Me[Be];mt.update(sh,$e),mt.bind(sh,$e)}}return $e}function Ef(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function wf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,N,X){let G=Pt.get(w);if(G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1)G.__useRenderToTexture=!1;Pt.get(w.texture).__webglTexture=N,Pt.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let X=Pt.get(w);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,X=0){H=w,Z=N,j=X;let G=null,W=!1,dt=!1;if(w){let ft=Pt.get(w);if(ft.__useDefaultFramebuffer!==void 0){et.bindFramebuffer(D.FRAMEBUFFER,ft.__webglFramebuffer),Y.copy(w.viewport),yt.copy(w.scissor),Mt=w.scissorTest,et.viewport(Y),et.scissor(yt),et.setScissorTest(Mt),nt=-1;return}else if(ft.__webglFramebuffer===void 0)Ot.setupRenderTarget(w);else if(ft.__hasExternalTextures)Ot.rebindTextures(w,Pt.get(w.texture).__webglTexture,Pt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ht=w.depthTexture;if(ft.__boundDepthTexture!==Ht){if(Ht!==null&&Pt.has(Ht)&&(w.width!==Ht.image.width||w.height!==Ht.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(w)}}let vt=w.texture;if(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)dt=!0;let Ft=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Ft[N]))G=Ft[N][X];else G=Ft[N];W=!0}else if(w.samples>0&&Ot.useMultisampledRTT(w)===!1)G=Pt.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Ft))G=Ft[X];else G=Ft;Y.copy(w.viewport),yt.copy(w.scissor),Mt=w.scissorTest}else Y.copy(Yt).multiplyScalar(Nt).round(),yt.copy(Vt).multiplyScalar(Nt).round(),Mt=fe;if(X!==0)G=V;if(et.bindFramebuffer(D.FRAMEBUFFER,G))et.drawBuffers(w,G);if(et.viewport(Y),et.scissor(yt),et.setScissorTest(Mt),W){let ft=Pt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,X)}else if(dt){let ft=N;for(let vt=0;vt<w.textures.length;vt++){let Ft=Pt.get(w.textures[vt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+vt,Ft.__webglTexture,X,ft)}}else if(w!==null&&X!==0){let ft=Pt.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ft.__webglTexture,X)}nt=-1};function ih(w){let N=Pt.get(w);if(N.__readFormat!==w.format||N.__readType!==w.type)N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=pt.textureFormatReadable(w.format),N.__typeReadable=pt.textureTypeReadable(w.type);return N}if(this.readRenderTargetPixels=function(w,N,X,G,W,dt,Tt,ft=0){if(!(w&&w.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0)vt=vt[Tt];if(Array.isArray(vt))vt=vt[0];if(vt){let Ft=et.getBoundFramebuffer(D.READ_FRAMEBUFFER);et.bindFramebuffer(D.READ_FRAMEBUFFER,vt);try{let Ht=w.textures[ft],{format:ee,type:Ct}=Ht;if(w.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+ft);let te=ih(Ht);if(te.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(te.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=w.width-G&&(X>=0&&X<=w.height-W))D.readPixels(N,X,G,W,it.convert(ee),it.convert(Ct),dt)}finally{et.bindFramebuffer(D.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(w,N,X,G,W,dt,Tt,ft=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=Pt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Tt!==void 0)vt=vt[Tt];if(Array.isArray(vt))vt=vt[0];if(vt)if(N>=0&&N<=w.width-G&&(X>=0&&X<=w.height-W)){let Ft=et.getBoundFramebuffer(D.READ_FRAMEBUFFER);et.bindFramebuffer(D.READ_FRAMEBUFFER,vt);let Ht=w.textures[ft],{format:ee,type:Ct}=Ht;if(w.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+ft);let te=ih(Ht);if(te.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(te.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Te=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Te),D.bufferData(D.PIXEL_PACK_BUFFER,dt.byteLength,D.STREAM_READ),D.readPixels(N,X,G,W,it.convert(ee),it.convert(Ct),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),et.bindFramebuffer(D.READ_FRAMEBUFFER,Ft);let ve=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Nu(D,ve,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Te),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,dt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Te),D.deleteSync(ve),dt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,X=0){let G=Math.pow(2,-X),W=Math.floor(w.image.width*G),dt=Math.floor(w.image.height*G),Tt=N!==null?N.x:0,ft=N!==null?N.y:0;Ot.setTexture2D(w,0),et.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Tt,ft,W,dt),et.unbindTexture()},this.copyTextureToTexture=function(w,N,X=null,G=null,W=0,dt=0){let Tt,ft,vt,Ft,Ht,ee,Ct,te,Te,ve=w.isCompressedTexture?w.mipmaps[dt]:w.image;if(X!==null)Tt=X.max.x-X.min.x,ft=X.max.y-X.min.y,vt=X.isBox3?X.max.z-X.min.z:1,Ft=X.min.x,Ht=X.min.y,ee=X.isBox3?X.min.z:0;else{let ae=Math.pow(2,-W);if(Tt=Math.floor(w.width*ae),ft=Math.floor(w.height*ae),w.isDataArrayTexture)vt=ve.depth;else if(w.isData3DTexture)vt=Math.floor(ve.depth*ae);else vt=1;Ft=0,Ht=0,ee=0}if(G!==null)Ct=G.x,te=G.y,Te=G.z;else Ct=0,te=0,Te=0;let ge=it.convert(N.format),Je=it.convert(N.type),At;if(N.isData3DTexture)Ot.setTexture3D(N,0),At=D.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)Ot.setTexture2DArray(N,0),At=D.TEXTURE_2D_ARRAY;else Ot.setTexture2D(N,0),At=D.TEXTURE_2D;et.activeTexture(D.TEXTURE0),et.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),et.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),et.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let on=et.getParameter(D.UNPACK_ROW_LENGTH),he=et.getParameter(D.UNPACK_IMAGE_HEIGHT),Ui=et.getParameter(D.UNPACK_SKIP_PIXELS),$e=et.getParameter(D.UNPACK_SKIP_ROWS),Tr=et.getParameter(D.UNPACK_SKIP_IMAGES);et.pixelStorei(D.UNPACK_ROW_LENGTH,ve.width),et.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ve.height),et.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),et.pixelStorei(D.UNPACK_SKIP_ROWS,Ht),et.pixelStorei(D.UNPACK_SKIP_IMAGES,ee);let gi=w.isDataArrayTexture||w.isData3DTexture,Fi=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let ae=Pt.get(w),Ve=Pt.get(N),wn=Pt.get(ae.__renderTarget),Me=Pt.get(Ve.__renderTarget);et.bindFramebuffer(D.READ_FRAMEBUFFER,wn.__webglFramebuffer),et.bindFramebuffer(D.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Be=0;Be<vt;Be++){if(gi)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.get(w).__webglTexture,W,ee+Be),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.get(N).__webglTexture,dt,Te+Be);D.blitFramebuffer(Ft,Ht,Ft+Tt,Ht+ft,Ct,te,Ct+Tt,te+ft,D.DEPTH_BUFFER_BIT,D.NEAREST)}et.bindFramebuffer(D.READ_FRAMEBUFFER,null),et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||Pt.has(w)){let ae=Pt.get(w),Ve=Pt.get(N);et.bindFramebuffer(D.READ_FRAMEBUFFER,F),et.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let wn=0;wn<vt;wn++){if(gi)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ae.__webglTexture,W,ee+wn);else D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ae.__webglTexture,W);if(Fi)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.__webglTexture,dt,Te+wn);else D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ve.__webglTexture,dt);if(W!==0)D.blitFramebuffer(Ft,Ht,Ft+Tt,Ht+ft,Ct,te,Ct+Tt,te+ft,D.COLOR_BUFFER_BIT,D.NEAREST);else if(Fi)D.copyTexSubImage3D(At,dt,Ct,te,Te+wn,Ft,Ht,Tt,ft);else D.copyTexSubImage2D(At,dt,Ct,te,Ft,Ht,Tt,ft)}et.bindFramebuffer(D.READ_FRAMEBUFFER,null),et.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Fi)if(w.isDataTexture||w.isData3DTexture)D.texSubImage3D(At,dt,Ct,te,Te,Tt,ft,vt,ge,Je,ve.data);else if(N.isCompressedArrayTexture)D.compressedTexSubImage3D(At,dt,Ct,te,Te,ve.width,ve.height,vt,ge,ve.data);else D.texSubImage3D(At,dt,Ct,te,Te,Tt,ft,vt,ge,Je,ve);else if(w.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,dt,Ct,te,Tt,ft,ge,Je,ve.data);else if(w.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,dt,Ct,te,ve.width,ve.height,ge,ve.data);else D.texSubImage2D(D.TEXTURE_2D,dt,Ct,te,Tt,ft,ge,Je,ve);if(et.pixelStorei(D.UNPACK_ROW_LENGTH,on),et.pixelStorei(D.UNPACK_IMAGE_HEIGHT,he),et.pixelStorei(D.UNPACK_SKIP_PIXELS,Ui),et.pixelStorei(D.UNPACK_SKIP_ROWS,$e),et.pixelStorei(D.UNPACK_SKIP_IMAGES,Tr),dt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0)D.generateMipmap(At);et.unbindTexture()},this.initRenderTarget=function(w){if(Pt.get(w).__webglFramebuffer===void 0)Ot.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Ot.setTextureCube(w,0);else if(w.isData3DTexture)Ot.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Ot.setTexture2DArray(w,0);else Ot.setTexture2D(w,0);et.unbindTexture()},this.resetState=function(){Z=0,j=0,H=null,et.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Rl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}var y_=(t)=>440*2**((t-69)/12);class fc{ctx;file;pass;level;bytes;next=0;buffer;loading=!1;constructor(t,e,n,i){this.ctx=t;this.file=n;this.pass=i;this.level=new GainNode(t,{gain:0}),this.level.connect(e),this.bytes=this.download(),this.bytes.catch(()=>{})}async download(){let t=await fetch(this.file);if(!t.ok)throw Error(`${this.file}: ${t.status}`);return t.arrayBuffer()}keepPlaying(){if(!this.buffer){if(this.loading)return;this.loading=!0,this.bytes.then((e)=>this.ctx.decodeAudioData(e)).then((e)=>{this.buffer=e,this.keepPlaying()},(e)=>{console.warn("music:",e.message),setTimeout(()=>{this.bytes=this.download(),this.loading=!1},8e3)});return}if(this.next>this.ctx.currentTime+3)return;this.next=Math.max(this.next,this.ctx.currentTime+.05);let t=new AudioBufferSourceNode(this.ctx,{buffer:this.buffer});t.connect(this.level),t.start(this.next),this.next+=this.pass}}class pc{music=!0;effects=!0;ctx;musicBus;effectBus;noise;town;summit;closeness=0;start(){if(this.ctx)return;let t=this.ctx=new AudioContext({sampleRate:32e3}),e=new DynamicsCompressorNode(t,{threshold:-14,ratio:4});e.connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let n=this.noise.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;this.musicBus=new GainNode(t,{gain:this.music?1:0}),this.effectBus=new GainNode(t,{gain:this.effects?1:0}),this.musicBus.connect(e),this.effectBus.connect(e);let i=new AudioBufferSourceNode(t,{buffer:this.noise,loop:!0}),s=new BiquadFilterNode(t,{type:"bandpass",frequency:340,Q:.6}),r=new GainNode(t,{gain:.022}),o=new OscillatorNode(t,{frequency:.07});o.connect(new GainNode(t,{gain:150})).connect(s.frequency),o.start(),i.connect(s).connect(r).connect(this.effectBus),i.start(),this.town=new fc(t,this.musicBus,"music-box.mp3",98.18181818181819),this.blend(this.closeness),setInterval(()=>this.blend(this.closeness),1e3),document.addEventListener("visibilitychange",()=>void(document.hidden?t.suspend():t.resume()))}setMusic(t){this.music=t,this.fade(this.musicBus,t)}setEffects(t){this.effects=t,this.fade(this.effectBus,t)}footstep(t,e){if(!this.ctx||!this.effects)return;let{frequency:n,Q:i,length:s,gain:r}={snow:{frequency:1500,Q:.7,length:.17,gain:.032},stone:{frequency:620,Q:.9,length:.09,gain:.028},ice:{frequency:2700,Q:2.4,length:.1,gain:.02}}[t],o=this.ctx.currentTime;for(let[a,l]of[[0,1],[.075,.6]]){let c=new AudioBufferSourceNode(this.ctx,{buffer:this.noise,playbackRate:.8+Math.random()*.4}),h=new BiquadFilterNode(this.ctx,{type:"bandpass",frequency:n*(.85+Math.random()*.3),Q:i}),u=new GainNode(this.ctx,{gain:0}),d=o+a;u.gain.setValueAtTime(0,d),u.gain.linearRampToValueAtTime(r*l*(e?1.3:1),d+.012),u.gain.exponentialRampToValueAtTime(5e-4,d+s),c.connect(h).connect(u).connect(this.effectBus),c.start(d,Math.random()*1.5,s+.05)}}chime(){if(!this.ctx||!this.effects)return;[72,76,79,84,88].forEach((t,e)=>this.pluck(t,this.ctx.currentTime+e*.09,.05,this.effectBus))}swell(t){if(this.ctx&&this.music)this.musicBus.gain.setTargetAtTime(t?2:1,this.ctx.currentTime,1.6)}fade(t,e){if(this.ctx&&t)t.gain.setTargetAtTime(e?1:0,this.ctx.currentTime,.25)}blend(t){this.closeness=t;let e=this.ctx;if(!e||e.state!=="running")return;if(t>0)this.summit??=new fc(e,this.musicBus,"choir.mp3",44.400000000000006);for(let[n,i]of[[this.town,1-t],[this.summit,t]]){if(!n)continue;if(i>0)n.keepPlaying();n.level.gain.setTargetAtTime(Math.sin(i*Math.PI/2),e.currentTime,.9)}}pluck(t,e,n,i){for(let[s,r,o]of[[1,1,1.9],[2.01,.3,.9],[5.4,.1,.25]]){let a=new OscillatorNode(this.ctx,{frequency:y_(t)*s}),l=new GainNode(this.ctx,{gain:0});l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(n*r,e+.006),l.gain.exponentialRampToValueAtTime(1e-4,e+o),a.connect(l).connect(i),a.start(e),a.stop(e+o+.05)}}}function Ai(t){let e=t>>>0;return()=>{e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}var Le=(t,e=0,n=1)=>Math.min(n,Math.max(e,t)),Re=(t,e,n)=>t+(e-t)*n,Jt=(t,e,n)=>{let i=Le((n-t)/(e-t));return i*i*(3-2*i)};function hi(t,e){let n=Math.imul(t,374761393)+Math.imul(e,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Gt(t,e,n=0){let i=Math.floor(t),s=Math.floor(e),r=t-i,o=e-s,a=r*r*(3-2*r),l=o*o*(3-2*o),c=(x)=>n>0?(x%n+n)%n:x,h=c(i),u=c(i+1),d=c(s),p=c(s+1);return Re(Re(hi(h,d),hi(u,d),a),Re(hi(h,p),hi(u,p),a),l)}function mc(t,e){let n=Math.floor(t),i=Math.floor(e),s=1;for(let r=-1;r<=1;r++)for(let o=-1;o<=1;o++)s=Math.min(s,Math.hypot(n+o+hi(n+o+71,i+r)-t,i+r+hi(n+o,i+r+113)-e));return 1-s**1.7}function Cd(){let e=new Uint8Array(262144),n=(r,o,a,l,c)=>{let h=0,u=.5,d=0;for(let p=0,x=a;p<l;p++,x*=2)h+=u*Gt(r/256*x+c*x,o/256*x,x),d+=u,u*=.5;return h/d},i=(r,o)=>{let a=0;for(let[l,c]of[[6,.56],[13,.28],[29,.16]]){let h=r/256*l,u=o/256*l,d=Math.floor(h),p=Math.floor(u),x=2;for(let _=-1;_<=1;_++)for(let m=-1;m<=1;m++){let f=(d+m+l)%l,y=(p+_+l)%l;x=Math.min(x,Math.hypot(d+m+hi(f+l*7,y)-h,p+_+hi(f,y+l*11)-u))}a+=c*(1-Le(x)**1.5)}return Le((a-.25)/.72)};for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=(r*256+o)*4;e[a]=n(o,r,4,5,0)*255,e[a+1]=n(o,r,16,4,3)*255,e[a+2]=hi(o+911,r+357)*255,e[a+3]=i(o,r)*255}let s=new Cs(e,256,256);return s.wrapS=s.wrapT=As,s.magFilter=fn,s.minFilter=Ei,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var Lo=52;class gc{surface;yaw=0;pitch=0;enabled=!1;stir=0;keys=new Set;stick={id:-1,x0:0,y0:0,x:0,y:0};look={id:-1,x:0,y:0};base=document.querySelector("#stick");knob=document.querySelector("#stick i");constructor(t){this.surface=t;addEventListener("keydown",(e)=>{if(!this.enabled||e.ctrlKey||e.metaKey||e.altKey)return;if(this.keys.add(e.code),!e.repeat)this.stir++;if(e.code.startsWith("Arrow")||e.code==="Space"&&!(e.target instanceof HTMLButtonElement))e.preventDefault()}),addEventListener("keyup",(e)=>this.keys.delete(e.code)),addEventListener("blur",()=>this.release()),t.addEventListener("pointerdown",(e)=>this.down(e)),addEventListener("pointermove",(e)=>this.move(e));for(let e of["pointerup","pointercancel"])addEventListener(e,(n)=>this.up(n));t.addEventListener("contextmenu",(e)=>e.preventDefault()),document.addEventListener("mousemove",(e)=>{if(document.pointerLockElement===t)this.turn(e.movementX,e.movementY,.0021)})}async lock(){try{await this.surface.requestPointerLock()}catch(t){console.info("pointer lock:",String(t))}}walk(){let t=(...r)=>r.some((o)=>this.keys.has(o))?1:0,e=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft"),n=t("KeyW","ArrowUp")-t("KeyS","ArrowDown"),i=t("ShiftLeft","ShiftRight")===1;if(this.stick.id!==-1)e=this.stick.x,n=-this.stick.y,i=Math.hypot(e,n)>.96;let s=Math.max(1,Math.hypot(e,n));return{x:e/s,y:n/s,run:i}}turn(t,e,n){this.stir+=(Math.abs(t)+Math.abs(e))*n,this.yaw-=Le(t,-160,160)*n,this.pitch=Le(this.pitch-Le(e,-160,160)*n,-1.35,1.45)}down(t){if(!this.enabled)return;if(t.pointerType==="mouse"){if(document.pointerLockElement===this.surface)return;this.lock()}else if(t.clientX<innerWidth*.45&&this.stick.id===-1){this.stir++,Object.assign(this.stick,{id:t.pointerId,x0:t.clientX,y0:t.clientY,x:0,y:0}),this.drawStick(!0);return}if(this.look.id!==-1)return;Object.assign(this.look,{id:t.pointerId,x:t.clientX,y:t.clientY})}move(t){if(t.pointerId===this.stick.id){let e=(t.clientX-this.stick.x0)/Lo,n=(t.clientY-this.stick.y0)/Lo,i=Math.max(1,Math.hypot(e,n));this.stick.x=e/i,this.stick.y=n/i,this.drawStick(!0)}else if(t.pointerId===this.look.id&&document.pointerLockElement!==this.surface)this.turn(t.clientX-this.look.x,t.clientY-this.look.y,t.pointerType==="mouse"?.0035:.0056),this.look.x=t.clientX,this.look.y=t.clientY}up(t){if(t.pointerId===this.stick.id)this.stick.id=-1,this.drawStick(!1);if(t.pointerId===this.look.id)this.look.id=-1}release(){this.keys.clear(),this.stick.id=-1,this.look.id=-1,this.drawStick(!1)}drawStick(t){this.base.classList.toggle("active",t),this.base.style.left=t?`${this.stick.x0}px`:"",this.base.style.top=t?`${this.stick.y0}px`:"",this.knob.style.transform=t?`translate(${this.stick.x*Lo}px, ${this.stick.y*Lo}px)`:""}}var O={plaster:0,snow:1,wood:2,window:3,ice:4,chrome:5,stone:6,foliage:7,glow:8,candy:9,far:10},Bt={twinkle:0,chase:1,ball:2,tree:3,lantern:4,far:5,farChase:6},Lt=[[1,.22,.025],[1,.27,.035],[1,.17,.015],[1,.36,.08]],Ce=[[1,.08,.4],[.1,.28,1],[1,.3,.05],[.48,.1,1],[.06,.85,.3],[1,.1,.28]],Ee=[[.35,.75,1],[.6,.85,1],[.3,.55,1]],L=(t,e,n)=>new P(t,e,n);class ui{pos=[];nor=[];col=[];uv=[];info=[];idx=[];fineIdx=[];trim=!1;bPos=[];bCol=[];bInfo=[];bBob=[];lights=[];rnd;stack=[];bob=[0,0];constructor(t){this.rnd=Ai(t)}within(t,e){this.stack.push(t instanceof Dt?(n)=>void n.applyMatrix4(t):t),e(),this.stack.pop()}floating(t,e,n){this.bob=[t,e],n(),this.bob=[0,0]}toWorld(t){for(let e=this.stack.length-1;e>=0;e--)this.stack[e](t);return t}mesh(t,e,n,i=0){let s=t.getAttribute("position"),r=t.getAttribute("uv"),o=L(0,0,0);for(let h=0;h<s.count;h++)this.toWorld(o.fromBufferAttribute(s,h)),s.setXYZ(h,o.x,o.y,o.z);t.computeVertexNormals();let a=t.getAttribute("normal"),l=this.pos.length/3;for(let h=0;h<s.count;h++)this.pos.push(s.getX(h),s.getY(h),s.getZ(h)),this.nor.push(a.getX(h),a.getY(h),a.getZ(h)),this.col.push(e[0],e[1],e[2]),this.uv.push(r?r.getX(h):0,r?r.getY(h):0),this.info.push(n,this.bob[0],this.bob[1],i);t.computeBoundingSphere();let c=this.trim||t.boundingSphere.radius<.62?this.fineIdx:this.idx;if(t.index)for(let h=0;h<t.index.count;h++)c.push(l+t.index.getX(h));else for(let h=0;h<s.count;h++)c.push(l+h);t.dispose()}box(t,e,n,i,s,r,o,a,l=1.3){let c=(u)=>Math.max(1,Math.min(10,Math.round(u/l))),h=new Dn(t,e,n,c(t),c(e),c(n));h.translate(i,s+e/2,r),this.mesh(h,o,a)}sheet(t,e,n,i,s,r=0){let o=[],a=[],l=[];for(let h=0;h<=e;h++)for(let u=0;u<=t;u++)o.push(...n(u/t,h/e)),a.push(u/t,h/e);for(let h=0;h<e;h++)for(let u=0;u<t;u++){let d=h*(t+1)+u,p=d+t+1;l.push(d,d+1,p,d+1,p+1,p)}let c=new me;c.setAttribute("position",new se(o,3)),c.setAttribute("uv",new se(a,2)),c.setIndex(l),this.mesh(c,i,s,r)}ball(t,e,n,i,s,r,o=12,a=1){let l=new en(t,o,Math.round(o*.7));l.scale(1,a,1),l.translate(e,n,i),this.mesh(l,s,r)}tube(t,e,n,i,s=6,r=t.length*3){this.mesh(new qn(new ci(t),r,e,s),n,i)}rod(t,e,n,i,s,r=4){this.mesh(new qn(new cr(t,e),Math.max(1,Math.round(t.distanceTo(e)/1.5)),n,r),i,s)}bulb(t,e,n,i=Bt.twinkle,s=this.rnd(),r=1){let o=this.toWorld(t.clone());if(this.bPos.push(o.x,o.y,o.z),this.bCol.push(e[0],e[1],e[2]),this.bInfo.push(n,s,i),this.bBob.push(this.bob[0],this.bob[1]),r>0)this.pushLight(o,e,n*r)}light(t,e,n){this.pushLight(this.toWorld(t.clone()),e,n)}pushLight(t,e,n){this.lights.push(t.x,t.y,t.z,e[0]*n,e[1]*n,e[2]*n)}pick(t){return t[Math.floor(this.rnd()*t.length)]}garland(t,e={}){let{density:n=9,spread:i=.13,size:s=.08,colors:r=Lt,leafy:o=!0,kind:a=Bt.twinkle}=e,l=new ci(t,!1,"centripetal"),c=l.getLength();if(o)this.trim=!0,this.mesh(new qn(l,Math.max(2,Math.round(c/.7)),i*.75,4),[.012,.03,.028],O.foliage),this.trim=!1;let h=Math.round(c*n);for(let u=0;u<h;u++){let d=(u+this.rnd()*.8)/h,p=l.getPoint(Math.min(1,d)),x=this.rnd()*Math.PI*2,_=i*(.75+this.rnd()*.6);p.add(L(Math.cos(x)*_,Math.sin(x)*_,Math.abs(Math.sin(x*1.7))*_));let m=this.rnd()<.05?1.9:1;this.bulb(p,this.pick(r),s*(.75+this.rnd()*.5)*m,a,a===Bt.chase?d:this.rnd())}}wire(t,e,n,i={}){let{density:s=4,size:r=.135,colors:o=Lt,drops:a=!1}=i,l=(u)=>t.clone().lerp(e,u).add(L(0,-n*4*u*(1-u),0)),c=t.distanceTo(e);this.mesh(new qn(new ci([0,.17,.33,.5,.67,.83,1].map(l)),14,.02,3),[.01,.01,.015],O.wood);let h=Math.round(c*s);for(let u=0;u<=h;u++){let d=l(u/h);if(d.y-=.09,this.bulb(d,this.pick(o),r),a&&u%4===2){let p=2+Math.floor(this.rnd()*3);for(let x=1;x<=p;x++)this.bulb(d.clone().add(L(0,-.2*x,0)),this.pick(o),r*.55)}}}}var bn={x:0,z:-140,r:19},Ld={x:16,z:-161},di={z:-280,rx:62,rz:67},ln={from:-210,to:-350,height:14,half:2.5},fi={y:78,z:-284},ie={y:16,z:-392,r:26},xr={y:-16,z:-548,h:98,r:34},de={x:0,z:-500,r:26,half:2,base:14.4},Xt={x:-6.4,y:88,z:-473,r:8.6},Pd={x:.8,z:7},Ye=[{name:"전구 거리",x:Pd.x,z:Pd.z,yaw:.16,pitch:.23},{name:"광장의 큰 트리",x:0,z:-112,yaw:-.08,pitch:.34},{name:"떠오른 집들",x:0,z:-166,yaw:.1,pitch:.28},{name:"거꾸로 매달린 마을",x:0,z:-262,yaw:0,pitch:.62},{name:"장식볼 속 마을",x:0,z:-357,yaw:0,pitch:.28},{name:"끝없는 설원",x:17,z:-446,yaw:-Math.PI/2+.12,pitch:.24},{name:"빛의 나무",x:0,z:-467,yaw:0,pitch:.34},{name:"꿈의 꼭대기",x:Xt.x+1.6,z:Xt.z+7.3,yaw:.3,pitch:.12}];function Fe(t){return t<0&&t>-120?-3.6*Math.sin(-t/120*Math.PI)*Jt(0,40,-t):0}function Ri(t,e){let n=Math.hypot(t/di.rx,(e-di.z)/di.rz);return 1-Jt(.94,1,n+(Gt(t*.12,e*.12)-.5)*.06)}function Ci(t,e){let n=Math.abs(t-Fe(e))+(Gt(t*.5,e*.3)-.5)*.9,i=e>-124?4.1:2.4,s=e>-432?1-Jt(i-.7,i+.7,n):0,r=1-Jt(bn.r-3,bn.r,Math.hypot(t-bn.x,e-bn.z));return Math.max(s,r,Ri(t,e))}function ts(t,e){return Jt(-372,-418,e)*Jt(12,34,t)}function jt(t,e){let n=Ci(t,e),i=Math.abs(t-Fe(e)),s=Jt(-150,-175,e),r=.12+.2*Jt(4,6,i)+(Gt(t*.55,e*.55)-.4)*.3+Gt(t*.09+5,e*.09)*2.4*s*Jt(3,16,i),o=1-Jt(ie.r-8,ie.r+4,Math.hypot(t,e-ie.z)),a=Jt(-200,-225,e)*(1-Jt(-335,-355,e)),l=Re(27,64,a),c=ts(t,e),h=(1-c)*Jt(l,l+52,Math.abs(t))*(10+Gt(t*.035,e*.035)*23+Gt(t*.09+7,e*.09)*7+Gt(t*.24,e*.24+4)*2.2+Gt(t*.6,e*.6)*.5),u=Jt(34,70,e)*(10+Gt(t*.05,e*.05)*16),d=Jt(14,70,t),p=14*Jt(Re(-424,-345,d),Re(-450,-400,d),e),x=c>0?c*((Gt(t*.045+9,e*.045)-.5)*2.2+mc(t*.36,e*.36)*.8+mc(t*.95,e*.95)*.34):0,_=-48*Jt(Re(-486,-900,Jt(38,90,t)),Re(-506,-950,Jt(38,90,t)),e+(Gt(t*.1,3)-.5)*12);return(1-n)*(r*(1-o)+.12*o)+Math.max(h,u)+p+x+_}function es(t){let e=(t-ln.from)/(ln.to-ln.from);return e<=0||e>=1?0:ln.height*Math.sin(e*Math.PI)**1.15+.06}var gr=[[14,7.6],[-112,7.6],[-122,14],[-140,21],[-160,17],[-176,24],[-214,26],[-236,40],[-280,54],[-324,40],[-346,24],[-372,26],[-412,24],[-428,13],[-478,11]];function Nd(t){for(let e=1;e<gr.length;e++){let[n,i]=gr[e];if(t>=n){let[s,r]=gr[e-1];return Re(r,i,Le((s-t)/(s-n)))}}return gr[gr.length-1][1]}function M_(t){return Nd(t)+60*Jt(-426,-440,t)}var Id={max:12,min:-476},No=Math.PI*2;function Do(t){return{x:de.x-Math.sin(t)*de.r,y:Re(de.base,Xt.y,t/No),z:de.z+Math.cos(t)*de.r}}function Dd(t,e){let n=t-de.x,i=e-de.z,s=(Math.atan2(-n,i)+No)%No;return{y:Re(de.base,Xt.y,s/No),off:Math.hypot(n,i)-de.r}}var xc=(t,e)=>Math.hypot(t-Xt.x,e-Xt.z);function Pi(t,e,n){let i=jt(t,e),s=(o)=>{if(o>i&&o<=n+.8)i=o};if(Math.abs(t)<ln.half+.1)s(es(e));let r=Dd(t,e);if(Math.abs(r.off)<de.half)s(r.y);if(xc(t,e)<Xt.r)s(Xt.y);return i}function Ud(t,e){let n=Dd(t.x,t.z),i=Math.abs(t.y-n.y)<1.4&&Math.abs(n.off)<de.half+1,s=t.y>Xt.y-1.2;if(s||i&&t.y>jt(t.x,t.z)+.7){if(s&&xc(t.x,t.z)<Xt.r-.7)return;if(i){let l=(de.r+Le(n.off,.5-de.half,de.half-.5))/(de.r+n.off);t.x=de.x+(t.x-de.x)*l,t.z=de.z+(t.z-de.z)*l;return}let a=(Xt.r-.7)/xc(t.x,t.z);t.x=Xt.x+(t.x-Xt.x)*a,t.z=Xt.z+(t.z-Xt.z)*a;return}t.z=Le(t.z,Id.min,Id.max),t.x=Le(t.x,Fe(t.z)-Nd(t.z),Fe(t.z)+M_(t.z));let r=es(t.z),o=ln.half-.4;if(r>.5&&t.y>r-.9&&Math.abs(e)<=ln.half)t.x=Le(t.x,-o,o);else if(r>.7&&r<2.3&&Math.abs(t.x)<ln.half+.5)t.x=Math.sign(e||1)*(ln.half+.5)}var Ns=`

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
`,Ds=`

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
`,Fd=`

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
`,Od=`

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
`,Uo=`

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
`,Fo=`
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
`,Bd=`
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position = p.xyww;
}
`,Oo=`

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
`,zd=`
varying vec3 vPos;
varying vec3 vNor;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPos = w.xyz;
  vNor = normalize(position);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,kd=`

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
`,Hd=`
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
`,Gd=`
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
`,Vd=`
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
`,Wd=`
precision highp float;
varying vec3 vCol;
void main() {
  vec2 q = abs(gl_PointCoord - 0.5) * 2.0;
  float d = length(q);
  float cross = max(0.0, 1.0 - q.x * 7.0) * (1.0 - q.y) + max(0.0, 1.0 - q.y * 7.0) * (1.0 - q.x);
  gl_FragColor = vec4(vCol * (smoothstep(0.55, 0.0, d) + cross * 0.8), 1.0);
}
`,Xd=`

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
`,qd=`
precision highp float;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5) * 2.0;
  gl_FragColor = vec4(vec3(0.42, 0.56, 0.86) * smoothstep(1.0, 0.1, d) * vAlpha * 0.75, 1.0);
}
`,Bo=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,Yd=`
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
`,Zd=`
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
`,Jd=`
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
`,$d=`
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
`;class _r{count;points;geometry=new me;at;born;next=0;due=0;constructor(t,e,n,i){this.count=e;this.at=new Float32Array(e*3),this.born=new Float32Array(e).fill(-999),this.geometry.setAttribute("position",new Ue(this.at,3)),this.geometry.setAttribute("aBorn",new Ue(this.born,1)),this.geometry.setAttribute("aSeed",new Ue(Float32Array.from({length:e},()=>Math.random()),1)),this.points=new Nn(this.geometry,new be({vertexShader:Vd,fragmentShader:Wd,uniforms:{...t,uLife:{value:n},uSize:{value:i}},transparent:!0,depthWrite:!1,blending:Si,blendSrc:Pn,blendDst:Pn})),this.points.frustumCulled=!1}shed(t,e,n,i,s,r){this.due+=e*n;let o=Math.floor(this.due);this.due-=o;for(let a=0;a<o;a++){let l=this.next++%this.count,c=Math.random();for(let[h,u]of["x","y","z"].entries())this.at[l*3+h]=i[u]+(s[u]-i[u])*c+(Math.random()-.5)*r;this.born[l]=t}this.geometry.getAttribute("position").needsUpdate=!0,this.geometry.getAttribute("aBorn").needsUpdate=!0}}var zo=(t,e,n)=>t+500+(e+200)*1e3+(n+800)*1e6;class _c{buckets=new Map;constructor(t){let e=new Map;for(let n of t)for(let i=0;i<n.length;i+=6){let s=n[i+3]+n[i+4]+n[i+5],r=zo(Math.floor(n[i]/2),Math.floor(n[i+1]/2),Math.floor(n[i+2]/2)),o=e.get(r);if(!o)e.set(r,o=[0,0,0,0,0,0,0]);o[0]+=n[i]*s,o[1]+=n[i+1]*s,o[2]+=n[i+2]*s,o[3]+=n[i+3],o[4]+=n[i+4],o[5]+=n[i+5],o[6]+=s}for(let n of e.values()){let i=n[0]/n[6],s=n[1]/n[6],r=n[2]/n[6],o=zo(Math.floor(i/8),Math.floor(s/8),Math.floor(r/8)),a=this.buckets.get(o);if(!a)this.buckets.set(o,a=[]);a.push(i,s,r,n[3],n[4],n[5])}}bake(t,e){let n=new Float32Array(t.length),i=[],s=NaN;for(let r=0;r<t.length;r+=3){let o=t[r],a=t[r+1],l=t[r+2],c=Math.floor(o/8),h=Math.floor(a/8),u=Math.floor(l/8),d=zo(c,h,u);if(d!==s){s=d,i.length=0;for(let f=-1;f<=1;f++)for(let y=-1;y<=1;y++)for(let v=-1;v<=1;v++){let E=this.buckets.get(zo(c+f,h+y,u+v));if(E)i.push(E)}}let p=0,x=0,_=0;for(let f of i)for(let y=0;y<f.length;y+=6){let v=f[y]-o,E=f[y+1]-a,T=f[y+2]-l,S=v*v+E*E+T*T;if(S>64)continue;let g=(v*e[r]+E*e[r+1]+T*e[r+2])/Math.sqrt(S+.01),M=1-S/64,R=(.25+.75*Math.max(0,g))*M*M/(.9+S);p+=f[y+3]*R,x+=f[y+4]*R,_+=f[y+5]*R}let m=.15/(1+.22*p);n[r]=p*m,n[r+1]=x*m,n[r+2]=_*m}return n}}var yr=[.5,.6,.88],Mr=[.11,.12,.2],Qd=[{away:175,height:62,haze:.2,seed:4,lamps:1500},{away:285,height:112,haze:.45,seed:21,lamps:1e3},{away:420,height:170,haze:.68,seed:47,lamps:420}],tf=(t)=>Jt(0,.45,Math.cos(t))*Jt(.2,-.15,Math.sin(t))*Jt(-1,-.9,Math.sin(t));function Sr(t,e){return{x:Math.cos(t)*(30+e)*(1+2.1*tf(t)),z:-235+Math.sin(t)*(235+e*.9)}}function vc(t,e){let n=Math.cos(e)*9+t.seed,i=Math.sin(e)*9+t.seed,s=Gt(n,i)*.62+Gt(n*2.7,i*2.7)*.27+Gt(n*7,i*7)*.11;return t.height*(.34+.95*s)*(1-.62*tf(e))}function S_(t,e){t.sheet(460,16,(i,s)=>{let r=i*Math.PI*2,o=Sr(r,e.away+46*s+16*Gt(Math.cos(r)*30+e.seed,Math.sin(r)*30+s*5)),a=(c)=>1-Math.abs(Gt(Math.cos(r)*c+s*c*.13+e.seed,Math.sin(r)*c-s*c*.1)*2-1),l=s<1?(a(26)*.6+a(61)*.3+a(140)*.12-.55)*.3*Math.min(1,s*4):0;return[o.x,-46+(vc(e,r)+46)*Math.min(1,s**.85+l*s),o.z]},yr,O.far,e.haze);let n=0;for(let i=0;n<e.lamps&&i<e.lamps*12;i++){let s=t.rnd()*Math.PI*2;if(Gt(Math.cos(s)*16+e.seed*3,Math.sin(s)*16)<.5+t.rnd()*.2)continue;let r=.06+t.rnd()**1.6*.5,o=Sr(s,e.away-4);t.bulb(L(o.x,Re(-4,vc(e,s),r),o.z),t.pick(Lt),(.5+t.rnd()*.65)*(e.away/200)**.8,Bt.far,t.rnd(),0),n++}}function ko(t,e){let n=Sr(t,58+135*e),i=9*Gt(Math.cos(t)*14+e*4,Math.sin(t)*14)+5*Gt(n.x*.045,n.z*.045)+1.8*Gt(n.x*.13,n.z*.13);return{x:n.x,y:-16*e+i-60*Jt(-.55,-.85,Math.sin(t)),z:n.z}}function b_(t){t.sheet(300,22,(e,n)=>{let i=ko(e*Math.PI*2,n);return[i.x,i.y,i.z]},yr,O.far,.12);for(let e=0;e<2800;e++){let n=t.rnd()*Math.PI*2,i=t.rnd();if(Math.sin(n)<-.5||Gt(Math.cos(n)*20+i*6,Math.sin(n)*20)<.4)continue;let s=ko(n,i);t.bulb(L(s.x,s.y+2.5,s.z),t.pick(Lt),.45+t.rnd()*.5,Bt.far,t.rnd(),0)}}function yc(t,e,n,i,s,r){let o=Math.atan2(-e,-235-i);t.within(new Dt().makeRotationY(o).scale(L(s,s,s)).setPosition(e,n,i),()=>{t.mesh(new Dn(26,11,9).translate(0,5.5,0),Mr,O.far,r);let a=[[-14,1,3,19],[14,1,3,22],[-6,-2,3.4,29],[6.5,-1,3,25],[.5,-4,4.4,40]];for(let[l,c,h,u]of a){t.mesh(new Ie(h*.9,h,u,18,4).translate(l,u/2,c),Mr,O.far,r),t.mesh(new We(h*1.35,h*4,18,3).translate(l,u+h*2,c),yr,O.far,r),t.bulb(L(l,u+h*4.2,c),[1,.6,.24],1.5*s,Bt.far,.5,0);for(let d=0;d<8;d++){let p=d/8*Math.PI*2;t.bulb(L(l+Math.cos(p)*h*1.3,u+.2,c+Math.sin(p)*h*1.3),t.pick(Lt),.5*s,Bt.far,t.rnd(),0)}for(let d=5;d<u-2;d+=4.5)t.bulb(L(l+(t.rnd()-.5)*h,d,c+h+.4),t.pick(Lt),.8*s,Bt.far,t.rnd(),0)}for(let l=-5;l<=5;l++)t.bulb(L(l*2.3,5.2,4.9),t.pick(Lt),.7*s,Bt.far,t.rnd(),0)})}function E_(t,e){let n=t.getAttribute("position");for(let i=0;i<n.count;i++){let s=1+(Gt(n.getX(i)*.5+40,n.getY(i)*.4+n.getZ(i)*.5+40)-.5)*.26*e;n.setXYZ(i,n.getX(i)*s,n.getY(i),n.getZ(i)*s)}return t}function w_(t,e,n,i,s,r){t.floating(2.4,t.rnd()*6,()=>{t.within(new Dt().makeRotationY(t.rnd()*6).scale(L(s,s,s)).setPosition(e,n,i),()=>{t.mesh(E_(new We(11,17,26,8).rotateX(Math.PI).translate(0,-8.5,0),1.5),Mr,O.far,r),t.mesh(new en(11.3,26,8,0,Math.PI*2,0,Math.PI/2).scale(1,.16,1),yr,O.far,r);for(let o=0;o<5;o++){let a=o*1.26+t.rnd()*.5,l=o===0?0:6.2,c=o===0?9:3+t.rnd()*2.5,h=o===0?4:3,u=Math.cos(a)*l,d=Math.sin(a)*l;t.mesh(new Dn(h,c,h).translate(u,1.2+c/2,d),Mr,O.far,r),t.mesh(new We(h*.95,h*1.5,4).rotateY(Math.PI/4).translate(u,1.2+c+h*.75,d),yr,O.far,r);for(let p of[-1,1])t.bulb(L(u+p*h/2+p*.2,1.2+c*.55,d),t.pick(Lt),.75*s,Bt.far,t.rnd(),0),t.bulb(L(u,1.2+c*.4,d+p*h/2+p*.2),t.pick(Lt),.75*s,Bt.far,t.rnd(),0)}for(let o=0;o<22;o++){let a=o/22*Math.PI*2;t.bulb(L(Math.cos(a)*11.2,.8,Math.sin(a)*11.2),t.pick(Lt),.45*s,Bt.far,t.rnd(),0)}for(let o=0;o<12;o++)t.bulb(L(0,-18-o*1.8,0),t.pick(Ee),.5*s*(1-o/15),Bt.farChase,o/12,0)})})}function jd(t,e,n,i,s,r){t.within(new Dt().makeRotationY(r).setPosition(e,n,i),()=>{for(let[o,a,l,c]of[[s,170,1.5,Lt],[s*.93,150,.9,Ee],[s*.5,80,1,Lt],[s*.12,24,1.3,Lt]])for(let h=0;h<a;h++){let u=h/a*Math.PI*2;t.bulb(L(Math.cos(u)*o,Math.sin(u)*o,0),t.pick(c),l,Bt.farChase,h/a,0)}for(let o=0;o<16;o++){let a=o/16*Math.PI*2;for(let l=2;l<15;l++)t.bulb(L(Math.cos(a)*s*(l/15),Math.sin(a)*s*(l/15),0),t.pick(Lt),.8,Bt.farChase,l/15,0);t.bulb(L(Math.cos(a)*s*1.05,Math.sin(a)*s*1.05-2,0),[1,.16,.06],3,Bt.far,t.rnd(),0)}for(let o of[-1,1])t.mesh(new Ie(.8,1.6,s*1.5,6).rotateZ(o*.3).translate(o*s*.23,-s*.72,0),Mr,O.far,.3)})}function vr(t,e,n,i,s){for(let r=0;r<3;r++)for(let o=0;o<190;o++){let a=o/190,l=a*Math.PI*2*5+r*Math.PI*2/3,c=i*.11*(1-a)**1.2+1;t.bulb(L(e+Math.cos(l)*c,-6+a*i,n+Math.sin(l)*c),t.pick(s),1.25,Bt.farChase,a,0)}t.bulb(L(e,i-3,n),[1,.72,.4],8,Bt.far,.5,0)}function ef(t){b_(t);for(let n of Qd)S_(t,n);let e=[[2.62,0,1.25],[3.5,1,1.9],[.42,0,1.2],[4.32,1,1.7],[1.72,1,1.8],[5.02,1,1.75],[3.08,0,1.1],[.95,1,1.9],[5.62,2,1.7]];for(let[n,i,s]of e){let r=Qd[i],o=Sr(n,r.away+34);yc(t,o.x,vc(r,n)*.84-9*s,o.z,s,r.haze*.8+.08)}for(let n=0;n<20;n++){let i=n/20*Math.PI*2+t.rnd()*.2,s=105+t.rnd()*190,r=Sr(i,s);w_(t,r.x,46+t.rnd()*88+s*.12,r.z,.75+t.rnd()*1.1,.12+s*.0013)}jd(t,-178,62,-236,52,1.25),jd(t,172,58,-60,40,-1.05),vr(t,-92,-640,150,Lt),vr(t,108,-655,175,Ee),vr(t,-150,-395,130,Ee),vr(t,150,-262,140,Lt),vr(t,-140,-40,120,Lt);for(let n=0;n<1100;n++){let i=120+t.rnd()*420,s=-310-t.rnd()*420;if(Gt(i*.024,s*.024)<.55)continue;t.bulb(L(i,jt(i,s)+1.6,s),t.pick(t.rnd()<.2?Ce:Lt),.5+t.rnd()*.5,Bt.far,t.rnd(),0)}for(let n=0;n<1100;n++){let i=t.rnd()*2-1,s=(t.rnd()+t.rnd()+t.rnd()-1.5)*95;t.bulb(L(-560+i*330+s*.5,250+210*(1-i*i)+s,-240-i*620),t.pick(t.rnd()<.6?Ce:Ee),.9+t.rnd()**4*2.4,Bt.far,t.rnd(),0)}for(let n=0;n<1050;n++){let i=t.rnd()<.5?-1:1;t.bulb(L(i*(26+t.rnd()**1.5*250),t.rnd()*170,60-t.rnd()*760),t.pick([Lt[0],Lt[1],Lt[3]]),.75+t.rnd()*.7,Bt.lantern,t.rnd(),0)}}var Ho=[.6,.7,.95],nf=[.014,.04,.046],T_=[1,.42,.12];function A_(t){if(t>-118)return 25;if(t>-172)return 36;if(t>-214)return 27;if(t>-350)return 0;if(t>-424)return 29;return 14}function Mc(t,e,n){if(Math.abs(t-Fe(e))<A_(e)+n||Ci(t,e)>.01)return!1;if(Math.hypot(t/di.rx,(e-di.z)/di.rz)<1.07)return!1;if(Math.hypot(t,e-ie.z)<ie.r+4||Math.hypot(t-bn.x,e-bn.z)<38)return!1;if(ts(t,e)>.02||e<-470&&t<45)return!1;return e<14||Math.abs(t)>14}class Ec{near=[];far=[];houses=[];constructor(t,e){let n=t.rnd,i=3.9;for(let s=88;s>-512;s-=3.9)for(let r=-103;r<103;r+=3.9){let o=r+n()*3.9,a=s-n()*3.9;if(!Mc(o,a,0))continue;let l=Gt(o*.034+3,a*.034)*.7+Gt(o*.11,a*.11+6)*.3;if(l<.44&&n()<.24&&Mc(o,a,4)&&!this.houses.some((c)=>Math.hypot(c.x-o,c.z-a)<7.5))this.house(t,o,a);else if(n()<(l>.46?.97:.8))this.tree(t,o,a,l)}this.thicket(t,e);for(let s=-180;s>-640;s-=5.4)for(let r=58;r<330;r+=5.4){let o=r+n()*5.4,a=s-n()*5.4,l=ts(o,a);if(o<104&&l<.5||o>104&&a>-302||Math.abs(a+448)<26&&o<150)continue;let c=Gt(o*.026+8,a*.026)*.7+Gt(o*.09,a*.09)*.3;if(c<.43&&n()<.13&&!this.houses.some((h)=>Math.hypot(h.x-o,h.z-a)<10))this.house(t,o,a,!0);else if(c>.45&&n()<.85)this.far.push({x:o,y:jt(o,a)-.3,z:a,yaw:n()*6,s:.55+n()*.6,h:7})}for(let s=0;s<5200;s++){let r=ko(n()*Math.PI*2,n());if(Gt(r.x*.017,r.z*.017)<.42+n()*.16||r.y<-14)continue;this.far.push({...r,y:r.y-.4,yaw:n()*6,s:.9+n()*.9,h:9})}}thicket(t,e){let n=[...e],i=2.1;for(let s=-160;s>-482;s-=2.1){if(s<-214&&s>-344)continue;for(let r=-30;r<96;r+=2.1){let o=r+t.rnd()*2.1,a=s-t.rnd()*2.1,l=o>14&&a<-424;if((l?Math.abs(a+444.5+(o-21)*.1)-1.2:Math.abs(o)-(a<-424?1.6:0))<4||!l&&Math.abs(o)>29||Ci(o,a)>.01)continue;if(Math.hypot(o,a-ie.z)<ie.r+2.5||Math.abs(Math.hypot(o-de.x,a-de.z)-de.r)<4.5||a<-478)continue;if(Ye.some((x)=>Math.hypot(x.x-o,x.z-a)<4))continue;let h=Gt(o*.16+11,a*.16);if(h<(l?.36:.26)||t.rnd()>.88)continue;let u=.15+t.rnd()*.15+Math.max(0,h-.45)*.55,d=2.4*u;if(n.some((x)=>Math.hypot(x.x-o,x.z-a)<x.r+d))continue;if(this.near.push({x:o,y:jt(o,a)-.9*u,z:a,yaw:t.rnd()*6.28,s:u,h:9*u}),e.push({x:o,z:a,r:d*.55}),t.rnd()>.22)continue;let p=t.pick([Lt,Ce,Ee]);for(let x=0;x<16;x++){let _=(x+.5)/16,m=_*17,f=d*1.05*(1-_)+.05;t.bulb(L(o+Math.cos(m)*f,jt(o,a)+9*u*(.06+_*.86),a+Math.sin(m)*f),t.pick(p),.09,Bt.twinkle,t.rnd(),1)}}}}tree(t,e,n,i){if(this.houses.some((l)=>Math.hypot(l.x-e,l.z-n)<4.6))return;let s=.42+t.rnd()*.5+Math.max(0,i-.5)*.8,r={x:e,y:jt(e,n)-.25,z:n,yaw:t.rnd()*6.28,s,h:9*s},o=Math.abs(e)<66;if((o?this.near:this.far).push(r),!o||t.rnd()>.15)return;let a=t.pick([Lt,Lt,Ce,Ee]);for(let l=0;l<26;l++){let c=(l+.5)/26,h=c*22+r.yaw,u=r.h*.27*(1-c)+.1;t.bulb(L(e+Math.cos(h)*u,r.y+r.h*(.14+c*.84),n+Math.sin(h)*u),t.pick(a),.17,Bt.twinkle,t.rnd(),1)}}house(t,e,n,i=!1){let s=.8+t.rnd()*.55,r=-Math.sign(e)*Math.PI/2+(t.rnd()-.5)*1.5,o=jt(e,n)-.35;this.houses.push({x:e,y:o,z:n,yaw:r,s,h:6*s});let a=(c,h,u)=>L(e+(Math.cos(r)*c+Math.sin(r)*u)*s,o+h*s,n+(Math.cos(r)*u-Math.sin(r)*c)*s);for(let[c,h]of[[0,3.7],[-3.1,0],[3.1,0],[0,-3.7]])t.light(a(c,1.5,h),T_,5);t.bulb(a(0,2.3,3.4),t.pick(Lt),.62,Bt.far,t.rnd(),2);for(let c=0;c<9;c++)t.bulb(a(-2.9+c*.72,3+2.6*(1-Math.abs(c-4)/4),3.25),t.pick(Lt),.2,Bt.twinkle,t.rnd(),.6);let l=a(2.6,0,6.5);if(!i&&!Mc(l.x,l.z,0))return;l.y=jt(l.x,l.z)+2.7,t.bulb(l,t.pick(Lt),.6,Bt.far,t.rnd(),2.6)}shade(t){let n=new Map,i=(r,o)=>Math.floor(r/8)+100+(Math.floor(o/8)+200)*1e3,s=Math.hypot(t.x,t.z);for(let r of[...this.near,...this.far,...this.houses]){let o=r.h*.3+.7;for(let[a,l]of[[0,1],[.5,.85],[1,.65]]){let c=r.x-t.x/s*r.h*a,h=r.z-t.z/s*r.h*a,u=i(c,h),d=n.get(u);if(d)d.push([c,h,o*l]);else n.set(u,[[c,h,o*l]])}}return(r,o)=>{let a=1;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)for(let[h,u,d]of n.get(i(r+l*8,o+c*8))??[]){let p=Math.hypot(h-r,u-o)/d;if(p<1.25)a=Math.min(a,.22+.78*Math.min(1,p/1.25)**2)}return a}}blocks(t,e){let n=Sc(C_);return[...bc(this.near,Sc(R_),t,e,n),...bc(this.far,n,t,e),...bc(this.houses,Sc(P_),t,e)]}}function Sc(t){let e=new ui(9);return t(e),Us(e,new Float32Array(e.pos.length))}function R_(t){t.rod(L(0,-.3,0),L(0,2,0),.2,[.03,.02,.02],O.wood,5);let e=6;for(let n=0;n<e;n++){let i=n/e,s=2.75*(1-i)**.9+.25,r=.9+i*7,o=2.7-i*1.1,a=n*1.9,l=(c,h)=>(u,d)=>{let p=-u*Math.PI*2+a,x=Math.sin(u*Math.PI*2*6),_=s*c*(1-d)*(1+.2*x*(1-d));return[Math.cos(p)*_,r+h+o*d**1.25-(.35-.16*x)*(1-d)*s*.42,Math.sin(p)*_]};t.sheet(12,2,l(1,0),nf,O.foliage),t.sheet(12,2,l(.86,.2),Ho,O.snow)}}function C_(t){for(let e=0;e<3;e++){let n=2.6-e*.75,i=.8+e*2.4,s=(r,o)=>(a,l)=>[Math.cos(-a*6.2832+e)*n*r*(1-l),i+o+3.6*l,Math.sin(-a*6.2832+e)*n*r*(1-l)];t.sheet(7,1,s(1,0),nf,O.foliage),t.sheet(7,1,s(.8,.45),Ho,O.snow)}}function P_(t){let e=[.1,.045,.035];t.box(5.4,3.2,6,0,0,0,e,O.plaster,9);let n=(s)=>2.9+3*(1-Math.abs(s))**1.15;for(let s of[3,-3])t.sheet(6,1,(r,o)=>{let a=(r*2-1)*Math.sign(s);return[a*2.7,2.9+(n(a)-2.9)*o,s]},e,O.plaster);t.sheet(12,5,(s,r)=>{let o=s*2-1,a=(1-Math.abs(o)**8)*(1-Math.abs(r*2-1)**8);return[o*3.3,n(o)-.12+.5*a,(r-.5)*7.2]},Ho,O.snow),t.box(.8,2.2,.8,1.4,4,-1,[.09,.05,.045],O.stone,9),t.box(1,.3,1,1.4,6.2,-1,Ho,O.snow,9);let i=(s,r,o,a)=>t.within(new Dt().makeRotationY(a).setPosition(s,r,o),()=>{t.sheet(1,1,(l,c)=>[(l-.5)*1.1,c*1.25,.05],[.4,.6,.5],O.window,3.4)});for(let s of[-1.55,1.55])i(s,1,3,0),i(s,1,-3,Math.PI);for(let s of[-1.5,1.5])i(2.7,1,s,Math.PI/2),i(-2.7,1,s,-Math.PI/2);i(0,3.4,3,0),t.box(.95,1.9,.1,0,0,3.02,[.16,.03,.02],O.wood,9)}function bc(t,e,n,i,s){let r=new Map;for(let a of t){let l=`${Math.sign(a.x)}:${Math.floor(a.z/70)}`,c=r.get(l);if(c)c.push(a);else r.set(l,[a])}let o=Ai(17);return[...r.values()].map((a)=>{let l=a.map((m)=>({o:m,k:o()})).sort((m,f)=>m.k-f.k).map((m)=>m.o),c=new Float32Array(l.flatMap((m)=>[m.x,m.y+1.2,m.z])),h=new Float32Array(l.flatMap(()=>[0,1,0])),u=new ii(i.bake(c,h),3),d=(m)=>{let f=new me;for(let[y,v]of Object.entries(m.attributes))f.setAttribute(y,v);return f.setIndex(m.index),f.setAttribute("aWarm",u),new Ps(f,n,l.length)},p=d(e),x=new Dt;if(l.forEach((m,f)=>p.setMatrixAt(f,x.makeRotationY(m.yaw).scale(L(m.s,m.s,m.s)).setPosition(m.x,m.y,m.z))),p.computeBoundingSphere(),!s)return{mesh:p,total:l.length};let _=d(s);return _.instanceMatrix=p.instanceMatrix,_.boundingSphere=p.boundingSphere,{mesh:p,simple:_,total:l.length}})}var Tc=[.62,.72,.95],pi=[.5,.018,.02],br=[.95,.52,.12],I_=[[pi,br],[[.03,.2,.09],pi],[[.05,.09,.36],[.75,.8,.95]],[br,pi],[[.65,.7,.85],pi],[[.24,.04,.26],br]];function Ac(t,e,n,i,s){for(let r=0;r<5;r++)t.mesh(new We(s*.26,s,4).translate(0,s*.5,0).rotateZ(r*Math.PI*2/5).translate(e,n,i),[1,.62,.22],O.glow);t.bulb(L(e,n,i+s*.2),[1,.66,.28],s*1.8,Bt.twinkle,.5,.4)}function ns(t,e,n,i,s,r){let[o,a]=t.pick(I_),l=s*(.55+t.rnd()*.6);t.within(new Dt().makeRotationY(r).setPosition(e,n,i),()=>{t.box(s,l,s,0,0,0,o,O.plaster,9),t.box(s*1.05,l*.16,s*1.05,0,l*.9,0,o,O.plaster,9),t.box(s*1.07,l*1.07,s*.16,0,0,0,a,O.plaster,9),t.box(s*.16,l*1.07,s*1.07,0,0,0,a,O.plaster,9),sf(t,0,l*1.12,0,s*.3,a)})}function sf(t,e,n,i,s,r){for(let o of[-1,1])t.mesh(new nn(s*.62,s*.2,5,10).scale(1,.62,1).rotateZ(o*.35).translate(e+o*s*.72,n+s*.2,i),r,O.plaster),t.rod(L(e,n,i),L(e+o*s*.9,n-s*1.15,i),s*.13,r,O.plaster);t.ball(s*.27,e,n+s*.1,i,r,O.plaster,6)}function rf(t,e,n,i,s){let r=t.pick([pi,pi,[.03,.2,.09]]);t.tube([L(e,n-.1*s,i),L(e,n-.55*s,i),L(e+.05*s,n-.85*s,i),L(e+.38*s,n-.98*s,i)],.15*s,r,O.plaster,8,12),t.ball(.16*s,e+.38*s,n-.98*s,i,Tc,O.plaster,8),t.mesh(new Ie(.2*s,.2*s,.2*s,10).translate(e,n-.1*s,i),Tc,O.snow)}function of(t,e,n,i,s){t.mesh(new nn(s,s*.24,7,22).translate(e,n,i),[.018,.075,.04],O.foliage);for(let r=0;r<26;r++){let o=r/26*Math.PI*2,a=s*(.9+.2*(r%2));if(r%4===0)t.ball(s*.1,e+Math.cos(o)*s,n+Math.sin(o)*s,i+s*.24,pi,O.chrome,7);t.bulb(L(e+Math.cos(o)*a,n+Math.sin(o)*a,i+s*.25),t.pick(Lt),.08)}sf(t,e,n-s,i+s*.3,s*.42,pi)}function af(t,e,n,i,s){let r=s*.34,o=12,a=(l)=>r*(1-l)**.95+.22;t.rod(L(e,n,i),L(e,n+s*.95,i),s*.02,[.05,.03,.025],O.wood,8);for(let l=0;l<12;l++){let c=l/12,h=a(c),u=n+s*(.09+c*.85),d=s*.17*(1-c*.35),p=Math.round(24-c*13),x=(f,y,v)=>(E,T)=>{let S=f+(y-f)*T,g=-E*Math.PI*2+l*.7,M=Math.sin(E*Math.PI*2*p),R=h*(1-S)*(1+.11*M*(1-S)+.12*(Gt(E*40,l*3)-.5));return[e+Math.cos(g)*R,u+v+d*S**.8-.05*h*M*(1-S)-.1*h*(1-S)**3,i+Math.sin(g)*R]};t.sheet(p*6,4,x(0,1,0),[.022,.125,.062],O.foliage),t.sheet(p*6,1,x(.01,.065+.03*(l%2),.06),Tc,O.snow);let _=Array.from({length:p*2+1},(f,y)=>{let v=y/(p*2)*Math.PI*2;return L(e+Math.cos(v)*h*1.03,u-.07*h+(y%2?-.26:.12),i+Math.sin(v)*h*1.03)});t.garland(_,{density:5.6,spread:.07,size:.13,leafy:!1,colors:[...Lt,Lt[3],Ee[1]]});let m=Math.round(24*(1-c)+4);for(let f=0;f<m;f++){let y=(f+t.rnd()*.5)/m*Math.PI*2,v=t.rnd()*.3,E=t.pick([[.85,.03,.03],[.85,.03,.03],br,br,[.75,.8,.95],[.06,.2,.7]]);t.ball(.24+t.rnd()*.2,e+Math.cos(y)*h*(1.02-v),u+d*v-.22,i+Math.sin(y)*h*(1.02-v),E,O.chrome,9)}}t.sheet(190,1,(l,c)=>{let h=l*Math.PI*2*5.2,u=a(.03+l*.85)+.22;return[e+Math.cos(h)*u,n+s*(.1+l*.78)+c*.42+.12*Math.sin(l*190),i+Math.sin(h)*u]},[.8,.04,.035],O.plaster),Ac(t,e,n+s*1.02,i,s*.07),t.mesh(new Ie(r*.6,r*.86,.35,36).translate(e,n+.15,i),pi,O.plaster);for(let l=0;l<34;l++){let c=l/34*Math.PI*2+t.rnd()*.15,h=r*(.62+.36*(l%3)*.5);ns(t,e+Math.cos(c)*h,n+.1,i+Math.sin(c)*h,.6+t.rnd()*.65,t.rnd()*3)}}var wc={M:{w:1.95,strokes:[[[-.1,.1],[.15,0],[.4,.8],[.62,2],[.75,1.2],[.95,.1],[1.2,1],[1.5,2],[1.55,1],[1.7,.1],[1.98,.1]]]},C:{w:1.42,strokes:[[[1.35,1.6],[1.1,2],[.6,1.85],[.2,1.1],[.3,.3],[.8,-.02],[1.2,.05],[1.45,.12]]]},e:{w:.8,strokes:[[[0,.1],[.35,.35],[.62,.7],[.45,1],[.18,.8],[.15,.35],[.4,0],[.8,.12]]]},r:{w:.95,strokes:[[[0,.1],[.25,.6],[.32,1.05],[.42,.86],[.7,.88],[.66,.5],[.7,.06],[.96,.12]]]},y:{w:1,strokes:[[[0,.1],[.2,.95],[.22,.4],[.42,.05],[.7,.3],[.85,.95],[.76,0],[.5,-.85],[.15,-.8],[.35,-.3],[1.05,.2]]]},h:{w:1.15,strokes:[[[0,.1],[.4,1.1],[.55,1.95],[.32,1.9],[.24,1],[.22,0]],[[.22,0],[.35,.75],[.62,1],[.78,.7],[.78,.2],[.93,0],[1.15,.12]]]},i:{w:.62,strokes:[[[0,.1],[.25,.95],[.25,.3],[.38,0],[.62,.12]],[[.3,1.42],[.34,1.46]]]},s:{w:.92,strokes:[[[0,.1],[.35,.6],[.5,1.08],[.55,.65],[.7,.25],[.45,0],[.12,.1]],[[.45,0],[.92,.12]]]},t:{w:.75,strokes:[[[0,.1],[.35,1],[.42,1.7],[.36,.6],[.45,.03],[.75,.12]],[[.1,1.22],[.7,1.32]]]},m:{w:1.5,strokes:[[[0,.1],[.2,.98],[.2,0]],[[.2,0],[.32,.75],[.5,1],[.64,.7],[.62,0]],[[.62,0],[.75,.75],[.94,1],[1.08,.7],[1.08,.2],[1.22,0],[1.5,.12]]]},a:{w:1.15,strokes:[[[0,.1],[.14,.35]],[[.76,.85],[.45,1],[.15,.6],[.25,.08],[.55,.1],[.78,.85],[.8,.25],[.93,0],[1.15,.12]]]}};function Rc(t,e,n,i,s,r){let o=[...e].reduce((l,c)=>l+wc[c].w,0),a=n-o*r/2;for(let l of e){for(let c of wc[l].strokes){let h=c.map(([u,d])=>L(a+u*r,i+d*r,s));t.mesh(new qn(new ci(h,!1,"centripetal"),h.length*4,.075,4),[1,.5,.16],O.glow),t.garland(h,{density:5.5,spread:.02,size:.3,leafy:!1,colors:[[1,.5,.17],[1,.58,.24]]})}a+=wc[l].w*r}}var _n=[.62,.72,.95],Xe=[.035,.024,.024],lf=[1,.45,.13],cf=[[.2,.05,.035],[.13,.075,.05],[.06,.075,.1],[.17,.1,.05],[.055,.09,.08],[.2,.13,.09]],Cc=(t)=>(1-Math.abs(t))**1.3,hf=(t)=>Math.sqrt(Math.max(0,1-t*t))*.86+.14*(1-Math.abs(t));function Pc(t,e,n,i,s,r,o,a,l,c=1){let u=e+.55,d=Math.round(14*c),p=Math.max(2,Math.round(6*c)),x=(m)=>n-.25+r*o(m),_=(m)=>i-.55+(s-i+1.045)*m;t.sheet(d,p,(m,f)=>{let y=m*2-1;return[y*u,x(y),_(f)]},Xe,O.wood),t.sheet(d+6,p+4,(m,f)=>{let y=m*2-1,v=(1-Math.abs(y)**9)*(1-Math.abs(f*2-1)**9),E=.75+.5*Gt(y*4+i*3,f*5+e),T=Math.abs(y)>.85?(Gt(f*14,e*3)-.3)*.3:0;return[y*(u+.12),x(y)+.05+.5*v*E-T*(1-v),_(f)+(f-.5)*.16]},_n,O.snow);for(let m of[-1,1])for(let f=i;f<s+.44000000000000006;f+=.42/c){let y=.18+t.rnd()**2*.75;t.mesh(new We(.05,y,4).rotateX(Math.PI).translate(m*(u+.06),x(m)-y/2+.03,f+t.rnd()*.2),[.35,.5,.8],O.ice)}for(let[m,f]of[[s,1],[i,-1]])t.sheet(d,3,(y,v)=>{let E=(y*2-1)*f;return[E*e,n-.25+r*o(E)*v,m]},a,O.plaster);if(l>0){let m=[];for(let f=0;f<=16;f++){let y=-1+f/8;m.push(L(y*u,x(y)-.08,s+.5225))}t.garland(m,{density:l,spread:.15});for(let f of[-1,1])t.garland([L(f*u,x(f),i-.275),L(f*u,x(f),(i+s)/2),L(f*u,x(f),s+.55)],{density:l*.6})}}function uf(t,e,n,i,s,r,o,a){let c=[],h=L(n,i-.2,s);for(let _=0;_<=18;_++){let m=_/18,f=o*m*m*m;c.push({p:h.clone(),a:f,r:Math.max(.05,e*(1.28*(1-m)**1.7+.1*(1-m)))}),h.add(L(0,Math.cos(f),Math.sin(f)).multiplyScalar(r/18))}let u=(_,m,f=0)=>{let y=Math.min(17,Math.floor(_*18)),v=_*18-y,E=c[y],T=c[y+1],S=E.r+(T.r-E.r)*v+f,g=E.a+(T.a-E.a)*v,M=Math.cos(m)*S,R=Math.sin(m)*S;return[E.p.x+(T.p.x-E.p.x)*v+M,E.p.y+(T.p.y-E.p.y)*v-Math.sin(g)*R,E.p.z+(T.p.z-E.p.z)*v+Math.cos(g)*R]};t.sheet(30,34,(_,m)=>u(m,-_*Math.PI*2,.1*Gt(_*9,m*12)*(1-m)),_n,O.snow),t.sheet(18,1,(_,m)=>{let f=u(0,_*Math.PI*2,0);return[n+(f[0]-n)*m,i-.2,s+(f[2]-s)*m]},Xe,O.wood);let d=[],p=[];for(let _=0;_<=70;_++)d.push(L(...u((_/70)**.8*.98,_*.42,.1)));for(let _=0;_<=24;_++)p.push(L(...u(.004,_/24*Math.PI*2,.06)));t.garland(d,{density:a*.75,kind:Bt.chase,spread:.09}),t.garland(p,{density:a});let x=c[18].p;t.bulb(x,[1,.62,.25],.75)}function Jn(t,e,n,i,s,r,o){let a=.55+t.rnd()*.75;if(t.box(e+.28,n+.28,.12,i,s-.14,r,Xe,O.wood,3),t.sheet(1,2,(l,c)=>[i+(l-.5)*e,s+c*n,r+.1],[t.rnd(),t.rnd(),t.rnd()],O.window,a),t.box(e+.45,.13,.34,i,s-.25,r+.13,_n,O.snow,3),t.light(L(i,s+n*.5,r+.7),lf,.5*a*e),o>0){let l=i-e/2-.2,c=i+e/2+.2;t.garland([L(l,s-.1,r+.16),L(l,s+n*.5,r+.16),L(l,s+n+.12,r+.18),L(i,s+n+.3,r+.2),L(c,s+n+.12,r+.18),L(c,s+n*.5,r+.16),L(c,s-.1,r+.16)],{density:o,spread:.1,size:.09})}}function Ic(t,e,n,i,s){let r=[];for(let o=0;o<=12;o++){let a=o/12*Math.PI*2;r.push(L(e+Math.cos(a)*s,n+Math.sin(a)*s,i))}t.garland(r,{density:14,spread:s*.24,size:.08})}function df(t,e,n,i,s){t.box(.8,s,.8,e,n,i,[.1,.05,.045],O.stone),t.box(1,.35,1,e,n+s,i,_n,O.snow,.4)}function Fs(t,e){let{width:n,depth:i,floors:s,density:r}=e,o=t.pick(cf),a=Array.from({length:s},(d,p)=>p===0?3.7:3-p*.08),c=a.reduce((d,p)=>d+p,0)+n*.8,h=t.rnd()*6,u=(d)=>{let p=Math.max(0,d.y/c),x=1+e.bulge*Math.sin(Math.min(1,p*1.25)*Math.PI),_=e.twist*p*p,m=d.x*x,f=(d.z+i/2)*x;d.x=m*Math.cos(_)+f*Math.sin(_)+e.drift*c*p*p+Math.sin(d.y*.45+h)*.16*p,d.z=-m*Math.sin(_)+f*Math.cos(_)-i/2+e.lean*c*p*p};t.within(u,()=>{let d=0;a.forEach((_,m)=>{let f=m*.42,y=n+f*.7,v=f;t.box(y,_,i+f,0,d,v-(i+f)/2,o,m===0?O.stone:O.plaster),t.box(y+.3,.26,i+f+.3,0,d+_-.2,v-(i+f)/2,Xe,O.wood);for(let S of[-1,1])t.box(.3,_,.3,S*(y/2-.1),d,v,Xe,O.wood);if(m===0)L_(t,y,_,v,r);else{let S=Math.max(2,Math.floor(y/2.7)),g=y/S;for(let M=0;M<S;M++){let R=(M+.5-S/2)*g;if(Jn(t,g*.5,_*.52,R,d+_*.24,v+.05,r),M>0)t.box(.17,_,.14,R-g/2,d,v+.04,Xe,O.wood)}for(let M of[-1,1])t.within(new Dt().makeRotationY(M*Math.PI/2).setPosition(M*y/2,0,v-(i+f)/2),()=>{for(let R of[-.27,.27])Jn(t,1.05,_*.48,R*i,d+_*.26,.04,0);for(let R of[-.5,0,.5])t.box(.18,_,.12,R*(i+f)*.98,d,.03,Xe,O.wood)});for(let M of[-1,1])t.rod(L(M*y*.48,d+.1,v+.05),L(M*(y*.48-.65),d+_-.2,v+.05),.08,Xe,O.wood)}let E=Math.max(2,Math.round(y/2.6)),T=[];for(let S=0;S<=E*4;S++){let g=S/(E*4);T.push(L((g-.5)*(y+.3),d+_-.02-Math.abs(Math.sin(g*E*Math.PI))*.42,v+.3))}if(t.garland(T,{density:r*1.5,spread:.17}),m>0)t.sheet(Math.round(y),2,(S,g)=>[(S-.5)*(y+.4),d+.12+.16*Math.sin(g*Math.PI),v-.05+.5*g],_n,O.snow);d+=_});let p=(s-1)*.42,x=n+p*.7;if(e.roof==="hat"){let _=Math.min(x,i+p)*.5;t.box(x+.7,.5,i+p+.7,0,d-.05,p-(i+p)/2,_n,O.snow),t.mesh(new Ie(_*.96,_*.9,2.2,16,2).translate(0,d+1.1,p-_),o,O.plaster);for(let m of[-.8,0,.8])t.within(new Dt().makeRotationY(m).setPosition(0,0,p-_),()=>Jn(t,.8,1.1,0,d+.75,_*.93,r));uf(t,_,0,d+2.2,p-_,n*1.65,1.5+t.rnd()*.9,r)}else{let _=e.roof==="round"?hf:Cc,m=n*(e.roof==="round"?.62:.82);Pc(t,x/2,d,-i,p,m,_,o,r*1.5),Jn(t,1.2,1.3,0,d+m*.22,p+.05,r),Ic(t,0,d+m*.22+2.1,p+.12,.42),df(t,x*.27,d+m*.25,-i*.5,m*.62)}})}function L_(t,e,n,i,s){let r=t.rnd()<.5?-1:1,o=r*e*.3,a=-r*e*.17;Jn(t,e*.44,1.75,a,.85,i+.06,s*1.4),t.box(1.3,2.4,.16,o,.3,i+.05,[.12,.02,.018],O.wood),t.sheet(1,1,(c,h)=>[o+(c-.5)*.75,1.4+h*.95,i+.15],[.3,.4,.5],O.window,.9),Ic(t,o,1.5,i+.22,.27);for(let c=0;c<3;c++)t.box(2.1+c*.3,.14,.45,o,.28-c*.12,i+.3+c*.35,[.5,.6,.85],O.snow,.7);let l=[];for(let c=0;c<=14;c++){let h=c/14*Math.PI;l.push(L(o-Math.cos(h)*1.05,.2+(c===0||c===14?0:1.7+Math.sin(h)*1.05),i+.32))}t.garland(l,{density:s*2.6,spread:.24});for(let c of[-1,1])t.garland([L(c*e*.48,.2,i+.25),L(c*e*.48,n*.5,i+.25),L(c*e*.48,n-.3,i+.25)],{density:s*2.4,spread:.27});t.sheet(8,3,(c,h)=>[a+(c-.5)*e*.52,3.1-h*.42+.08*Math.sin(c*Math.PI*8)*h,i+.1+h*1.05],_n,O.snow),t.garland([L(a-e*.26,2.65,i+1.15),L(a,2.6,i+1.2),L(a+e*.26,2.65,i+1.15)],{density:s*1.8});for(let c=0;c<4;c++)rf(t,a+(c-1.5)*e*.12,2.62,i+1.22,.62);for(let c of[-1,1])ff(t,o+c*1.35,2.2,i+.45,.9)}function ff(t,e,n,i,s){t.box(.3*s,.42*s,.3*s,e,n,i,lf,O.glow,3),t.mesh(new We(.32*s,.26*s,4).translate(e,n+.54*s,i),Xe,O.wood),t.bulb(L(e,n+.2*s,i),[1,.5,.16],.85*s,Bt.twinkle,.5,2.2)}function Lc(t,e,n,i,s){t.mesh(new Ie(.13,.23,.8,10).translate(e,n+.3,i),Xe,O.stone),t.rod(L(e,n,i),L(e,n+6.7,i),.075,Xe,O.wood,6),t.rod(L(e,n+4.5,i),L(e+s,n+4.5,i),.045,Xe,O.wood),ff(t,e+s*.8,n+3.75,i,1.15);let r=[];for(let o=0;o<=28;o++)r.push(L(e+Math.cos(o*.9)*.13,n+.6+o*.13,i+Math.sin(o*.9)*.13));t.garland(r,{density:7,spread:.05,size:.085,leafy:!1}),t.sheet(2,5,(o,a)=>[e-s*(.12+o*.8),n+5.9-a*1.7,i+Math.sin(a*4+o)*.07],[.09,.015,.05],O.plaster),t.ball(.2,e,n+6.8,i,_n,O.snow,8)}function Os(t,e){let{w:n,d:i,h:s,density:r}=e,o=e.wall??t.pick(cf);t.box(n,s,i,0,0,0,o,O.plaster,2.5);for(let a of[-1,1])for(let l of[-1,1])t.box(.24,s,.24,a*n/2,0,l*i/2,Xe,O.wood,4);for(let a=0;a<4;a++){let l=a%2===0?i:n,c=a%2===0?n:i;t.within(new Dt().makeRotationY(a*Math.PI/2),()=>{let h=l/2+.03;if(a===0){t.box(1.05,2,.12,0,0,h,[.12,.025,.02],O.wood,4),Ic(t,0,1.4,h+.12,.25),t.garland([L(-.75,.1,h+.1),L(-.72,1.7,h+.1),L(0,2.35,h+.1),L(.72,1.7,h+.1),L(.75,.1,h+.1)],{density:r*1.4});for(let u of[-1,1])Jn(t,n*.2,s*.36,u*n*.32,s*.32,h,0)}else for(let u of[-1,1])Jn(t,c*.2,s*.38,u*c*.24,s*.3,h,a===2?0:r*.5)})}Pc(t,n/2,s,-i/2,i/2,n*(e.round?.6:.85),e.round?hf:Cc,o,r,.7),Jn(t,n*.17,n*.2,0,s+n*.12,i/2+.04,0),df(t,n*.25,s+n*.2,-i*.15,n*.6)}function Nc(t,e){let n=[.13,.12,.17];t.box(8,9,15,0,0,-6,n,O.stone),Pc(t,4,9,-13.5,1.5,7,Cc,n,e),t.box(5,17,5,0,0,3,n,O.stone);for(let i=0;i<4;i++)t.within(new Dt().makeRotationY(i*Math.PI/2).setPosition(0,0,3),()=>{if(Jn(t,1.4,4,0,9.5,2.52,e),i!==2)Jn(t,1.1,2.6,0,4,2.52,0);t.garland([L(-2.6,16.8,2.6),L(0,16.3,2.7),L(2.6,16.8,2.6)],{density:e*1.6}),t.garland([L(2.55,.5,2.55),L(2.55,8,2.55),L(2.55,17,2.55)],{density:e})});uf(t,3,0,17,3,17,0,e)}function Ge(t,e,n,i,s,r,o=Lt){t.rod(L(e,n-.2,i),L(e,n+s*.25,i),s*.03,Xe,O.wood,5);for(let l=0;l<5;l++){let c=l/5,h=s*.3*(1-c*.85),u=n+s*(.12+c*.72),d=s*.3*(1-c*.25),p=t.rnd()*6,x=(_,m)=>(f,y)=>{let v=-f*Math.PI*2+p,E=1+.16*Math.sin(f*Math.PI*2*7),T=h*_*(1-y)*(1+(E-1)*(1-y));return[e+Math.cos(v)*T,u+m+d*y-(E-1)*h*.5*(1-y),i+Math.sin(v)*T]};t.sheet(16,2,x(1,0),[.012,.035,.04],O.foliage),t.sheet(16,2,x(.82,d*.13),_n,O.snow)}for(let l=0;l<r;l++){let c=(l+.5)/r,h=c*Math.PI*14+t.rnd()*.4,u=s*.3*(1-c)*1.02+.08;t.bulb(L(e+Math.cos(h)*u,n+s*(.14+c*.84),i+Math.sin(h)*u),t.pick(o),.1+s*.006)}if(r>0)t.bulb(L(e,n+s*1.12,i),[1,.7,.3],.3+s*.05)}function Ii(t,e,n,i,s,r){let o=new Dt().makeRotationY(r).scale(L(s,s,s)).setPosition(e,n,i);t.within(o,()=>{t.ball(.62,0,.5,0,_n,O.snow,18,.92),t.ball(.44,0,1.27,.02,_n,O.snow,16),t.ball(.31,0,1.86,.04,_n,O.snow,16),t.mesh(new nn(.29,.085,6,16).rotateX(Math.PI/2).translate(0,1.6,.03),[.35,.02,.02],O.plaster),t.box(.15,.5,.05,.14,1.1,.42,[.35,.02,.02],O.plaster,3),t.mesh(new Ie(.42,.42,.05,16).translate(0,2.08,.04),Xe,O.wood),t.mesh(new Ie(.26,.24,.42,16).translate(0,2.3,.04),Xe,O.wood),t.mesh(new Ie(.263,.25,.09,16).translate(0,2.14,.04),[.4,.02,.02],O.plaster),t.mesh(new We(.055,.36,7).rotateX(Math.PI/2).translate(0,1.84,.48),[.9,.25,.03],O.plaster);for(let a of[-.11,.11])t.ball(.035,a,1.94,.32,[.005,.005,.008],O.wood,6);for(let a of[1.12,1.28,1.44])t.ball(.04,0,a,.46,[.005,.005,.008],O.wood,6);for(let a of[-1,1])t.rod(L(a*.35,1.36,0),L(a*.98,1.72,.12),.026,Xe,O.wood),t.rod(L(a*.8,1.62,.09),L(a*.95,1.52,.2),.018,Xe,O.wood)})}function Go(t,e,n){let i=t.rnd()*50,s=(o)=>e*(.88+.28*Gt(Math.cos(o*Math.PI*2)*2+i,Math.sin(o*Math.PI*2)*2+9));t.sheet(44,14,(o,a)=>{let l=-o*Math.PI*2,c=s(o%1)*(1-a)**.7,h=1+.3*(Gt(Math.cos(l)*4+i,a*7+Math.sin(l)*4)-.5)*Math.sin(a*Math.PI);return[Math.cos(l)*c*h,-a*n*(.9+.2*h),-Math.sin(l)*c*h]},[.07,.075,.11],O.stone),t.sheet(44,8,(o,a)=>{let l=-o*Math.PI*2,c=s(o%1)*1.1*(1-a);return[Math.cos(l)*c,.45*(1-(1-a)**6)-.75*(1-a)**12+.12*Gt(Math.cos(l)*c+i,Math.sin(l)*c),Math.sin(l)*c]},_n,O.snow);for(let o=0;o<16;o++){let a=t.rnd(),l=a*Math.PI*2,c=s(a)*(.75+.2*t.rnd()),h=.6+t.rnd()*1.6;t.mesh(new We(.12,h,5).rotateX(Math.PI).translate(Math.cos(l)*c,-.3-h/2,-Math.sin(l)*c),[.3,.5,.8],O.ice)}let r=[];for(let o=0;o<=30;o++){let a=o/30,l=a*Math.PI*2;r.push(L(Math.cos(l)*s(a%1)*1.02,.02,-Math.sin(l)*s(a%1)*1.02))}t.garland(r,{density:3.2,leafy:!1,colors:[...Lt,Ee[1]]})}var En=(t,e,n,i,s=1)=>new Dt().makeRotationY(i).scale(L(s,s,s)).setPosition(t,e,n),N_=[[.75,.05,.05],[.9,.5,.12],[.1,.25,.75],[.5,.1,.5],[.08,.45,.35]];function Vo(t,e,n,i,s){t.floating(.5,t.rnd()*6,()=>{t.ball(s,e,n,i,t.pick(N_),O.chrome,26),t.mesh(new Ie(s*.2,s*.24,s*.25,12).translate(e,n+s*1.06,i),[.8,.5,.15],O.chrome),t.rod(L(e,n+s,i),L(e,n+s+60,i),.02,[.03,.04,.09],O.glow,3);let r=[];for(let o=0;o<=20;o++){let a=o/20*Math.PI*2;r.push(L(e+Math.cos(a)*s*1.02,n+Math.sin(a*2)*s*.12,i+Math.sin(a)*s*1.02))}t.garland(r,{density:5,spread:.03,leafy:!1})})}function D_(t,e,n){let i=["pointed","hat","round","pointed","round","hat"];for(let o of[-1,1]){let a=o<0?7:4,l=o<0?0:3;while(a>-108){let c=o<0&&l===0,h=c?11.5:7.4+t.rnd()*3;a-=h/2;let u=c?{width:h,depth:11,floors:4,roof:"round",lean:.24,bulge:.14,twist:-.2,drift:-.05,density:13}:{width:h,depth:9,floors:2+Math.floor(t.rnd()*2.6),roof:i[l%i.length],lean:.05+t.rnd()*.17,bulge:.04+t.rnd()*.13,twist:(t.rnd()-.5)*.5,drift:(t.rnd()-.5)*.24,density:a>-50?10:6.5},d=Fe(a)+o*(c?10.2:9.5+t.rnd()*.7);t.within(En(d,.1,a,-o*Math.PI/2+(t.rnd()-.5)*.12),()=>Fs(t,u)),n.push({x:d+o*u.depth*.5,z:a,r:h*.55,h:u.floors*3.2+h*.6}),a-=h/2+.9+t.rnd()*1.6,l++}}t.within(En(0,0,25,Math.PI),()=>{Fs(t,{width:17,depth:9,floors:4,roof:"round",lean:.12,bulge:.1,twist:.12,drift:.05,density:8})}),n.push({x:0,z:30,r:9,h:20}),Rc(t,"Merry",Fe(-38)-.6,18.3,-38,1.4),Rc(t,"Christmas",Fe(-38)+.7,14.8,-38,1.4);let s=[];for(let o=-2;o>-116;o-=9.5)s.push(o);s.forEach((o,a)=>{let l=Fe(o);for(let c of[-1,1])Lc(t,l+c*5.5,.15,o,-c*.9),e.push({x:l+c*5.5,z:o,r:.3}),of(t,l+c*5.5,5.5,o+.12,.5);if(t.wire(L(l-5.5,6.7,o),L(l+5.5,6.7,o),1.15,{drops:!0}),a+1<s.length){let c=s[a+1];if(t.wire(L(l-5.5,6.9,o),L(Fe(c)+5.5,6.9,c),1.5),a%2===0)t.wire(L(l+5.5,6.9,o),L(Fe(c)-5.5,6.9,c),1.3,{colors:Ce,size:.17})}});let r=[[-5.9,.2,1.05,.9],[-6.9,-.7,.82,.6],[6.6,-13,1,-1.2],[-6.8,-32,1.1,1.3],[6.9,-55,.95,-1.4],[-6.7,-80,1,1.2]];for(let[o,a,l,c]of r){let h=Fe(a)+o;Ii(t,h,jt(h,a)-.05,a,l,c),e.push({x:h,z:a,r:.65*l}),n.push({x:h,z:a,r:.55*l,h:2.2*l})}for(let o=-6;o>-112;o-=8.5+t.rnd()*3){let a=t.rnd()<.5?-1:1,l=Fe(o)+a*(7.3+t.rnd()*.5),c=2.6+t.rnd()*1.6;Ge(t,l,jt(l,o),o,c,70);for(let h=0;h<4;h++)ns(t,l-a*(.5+.35*(h%2)),jt(l,o)-.02,o-.75+h*.5,.34+t.rnd()*.24,t.rnd()*3);e.push({x:l,z:o,r:.8}),n.push({x:l,z:o,r:.7,h:c})}}function U_(t){for(let e=0;e<5200;e++){let n=(e%2===0?-1:1)*(28+t.rnd()*74),i=20-t.rnd()*490;if(Ri(n,i)>0||ts(n,i)>.02||Math.hypot(n,i-ie.z)<ie.r+2||Math.abs(Gt(n*.05,i*.05)-.5)>.045)continue;t.bulb(L(n,jt(n,i)+1.3,i),t.pick(t.rnd()<.2?Ce:Lt),.32+t.rnd()*.28,Bt.far,t.rnd(),.5)}}function F_(t,e,n){let{x:i,z:s}=bn;af(t,i,.45,s,22),t.mesh(new Ie(8.6,9,.5,48).translate(i,.22,s),[.5,.6,.85],O.snow),e.push({x:i,z:s,r:9}),n.push({x:i,z:s,r:5,h:20});let{x:r,z:o}=Ld,a=82,l=(u)=>5.6*(1-u)**1.25+.5+3.4*Math.sin(u*Math.PI*2.2)**2*u,c=(u)=>L(Math.sin(u*5)*3.6*u,0,Math.cos(u*4)*2.6*u),h=(u,d,p,x=0)=>{let _=u*d*Math.PI*2+p,m=l(u)+x;return L(r+Math.cos(_)*m,.4+u*a,o+Math.sin(_)*m).add(c(u))};for(let u=0;u<3;u++){let d=u*Math.PI*2/3;t.sheet(150,2,(p,x)=>{let _=h(p,6,d,(x-.5)*1.7);return[_.x,_.y+.12*Math.sin(x*Math.PI),_.z]},[.55,.66,.95],O.snow);for(let p of[-.85,.85]){let x=Array.from({length:170},(_,m)=>h(m/169,6,d,p));t.garland(x,{density:4.6,spread:.12,size:.19,kind:Bt.chase,leafy:!1})}}for(let u=0;u<6;u++){let d=u*Math.PI/3;t.tube(Array.from({length:24},(p,x)=>h(x/23,-1.5,d,-.3)),.09,[.03,.03,.05],O.wood,4,60)}for(let u=0;u<520;u++){let d=t.rnd(),p=t.rnd()*Math.PI*2,x=l(d)+1+t.rnd()**2*7;t.bulb(L(r+Math.cos(p)*x,2+d*a*1.1,o+Math.sin(p)*x).add(c(d)),t.pick(Lt),.09+t.rnd()*.1,Bt.twinkle,t.rnd(),0)}t.bulb(h(1,0,0).setY(a+2),[1,.75,.4],3.2,Bt.twinkle,.5),t.mesh(new Ie(6.6,7,.55,40).translate(r,.25,o),[.5,.6,.85],O.snow),e.push({x:r,z:o,r:7.1}),n.push({x:r,z:o,r:2.5,h:60});for(let u=0;u<12;u++){let d=u/12*Math.PI*2+Math.PI/12;if(Math.abs(Math.cos(d))<.3)continue;let p=i+Math.cos(d)*31,x=s+Math.sin(d)*27;if(Math.hypot(p-r,x-o)<15)continue;t.within(En(p,.1,x,Math.atan2(i-p,s-x)),()=>Fs(t,{width:9,depth:8,floors:3,roof:u%3===0?"round":"hat",lean:.14,bulge:.12,twist:(t.rnd()-.5)*.7,drift:(t.rnd()-.5)*.2,density:5.5})),t.wire(L(i+Math.cos(d)*24,9,s+Math.sin(d)*21),L(i+Math.cos(d)*2.6,15.5,s+Math.sin(d)*2.6),2.6,{density:2.2})}for(let u of[.5,2.64,3.64,5.78]){let d=i+Math.cos(u)*17.5,p=s+Math.sin(u)*17.5;if(Math.hypot(d-r,p-o)<9)continue;Ge(t,d,.1,p,6.5,170),e.push({x:d,z:p,r:1.6}),n.push({x:d,z:p,r:1.6,h:6});for(let x=0;x<6;x++)ns(t,d+Math.cos(x*1.05)*1.7,.12,p+Math.sin(x*1.05)*1.7,.45+t.rnd()*.35,t.rnd()*3)}}function O_(t,e,n){for(let s=0;s<5;s++){let r=-171-s*8.5,o=6+s*.5,a=Array.from({length:15},(l,c)=>{let h=c/14*Math.PI;return L(-Math.cos(h)*4.4,Math.sin(h)**.7*o,r+Math.sin(h*2)*.9)});t.tube(a,.27,[.75,.04,.04],O.candy,9,46),t.garland(a,{density:5,spread:.32,leafy:!1});for(let l of[-4.4,4.4])e.push({x:l,z:r,r:.5})}[[-15,7,-186,1.05,.7],[14,11,-192,1.15,-.6],[-26,17,-204,1.5,.5],[25,21,-210,1.35,-.9],[-11,25,-214,1.1,.2],[9,34,-222,1.35,-.2],[-38,31,-222,1.7,.7],[40,36,-226,1.8,-.7],[-23,42,-236,1.25,.3],[27,9,-178,.9,-1],[-33,11,-176,1,1],[52,18,-196,1.4,-1]].forEach(([s,r,o,a,l],c)=>{t.floating(.5+t.rnd()*.4,c*1.7,()=>{t.within(En(s,r,o,l,a),()=>{Go(t,5.4,6.5+t.rnd()*3);let h=new Dt().makeRotationZ((t.rnd()-.5)*.22).setPosition(0,.2,0);t.within(h,()=>Os(t,{w:4.6,d:5.2,h:3.3,density:6.5,round:c%3===1})),Ge(t,3.9,.3,1.2,3.2,45),Ge(t,-3.8,.3,-1.6,2.6,0);for(let u=0;u<3;u++){let d=u*2.1+c;for(let p=0;p<26;p++)t.bulb(L(Math.cos(d)*3.6,-1.6-p*.33,Math.sin(d)*3.6),t.pick(Lt),.13*(1-p/34),Bt.chase,p/26,.6)}})}),n.push({x:s,z:o,r:3.5*a,h:r+5})});for(let s=0;s<34;s++){let o=(s%2===0?-1:1)*(8+t.rnd()*26),a=-168-t.rnd()*48;if(Ri(o,a)>.01)continue;let l=3+t.rnd()*4;Ge(t,o,jt(o,a)-.1,a,l,s%3!==2?100:0,s%3===0?Ce:Lt),e.push({x:o,z:a,r:l*.2}),n.push({x:o,z:a,r:l*.2,h:l})}Vo(t,-8,9,-197,1.6),Vo(t,7.5,7,-181,1.2),Vo(t,17,14,-205,2)}function B_(t){let{from:e,to:n,half:i}=ln,s=[.16,.36,.62],r=90,o=(l)=>e+(n-e)*l,a=(l)=>es(o(l));t.sheet(90,4,(l,c)=>[(.5-c)*i*2.2,a(l),o(l)],s,O.ice),t.sheet(90,5,(l,c)=>{let h=c*Math.PI;return[Math.cos(h)*i*-1.1,a(l)-.1-Math.sin(h)*(.7+1.5*(1-Math.sin(l*Math.PI)))*Math.min(1,a(l)),o(l)]},s,O.ice);for(let l of[-1,1]){let c=l*i*1.06,h=Array.from({length:61},(u,d)=>L(c,a(d/60)+1.05+.18*Math.abs(Math.sin(d*.63)),o(d/60)));t.tube(h,.075,[.4,.65,.95],O.ice,6,150),t.garland(h,{density:4.2,spread:.1,size:.13,colors:[...Ee,Ee[1],Lt[3]],leafy:!1,kind:Bt.chase});for(let u=1;u<60;u++){let d=u/60;t.rod(L(c,a(d),o(d)),L(c,a(d)+1.1,o(d)),.05,[.4,.65,.95],O.ice);let p=a(d),x=Math.min(p*.55,.5+t.rnd()*3.2);if(x>.25)t.mesh(new We(.1+x*.045,x,6).rotateX(Math.PI).translate(c*(.7+t.rnd()*.3),p-.3-x/2,o(d)),[.35,.6,.95],O.ice)}}for(let l of[.2,.35,.5,.65,.8]){let c=o(l),h=a(l);for(let u of[-1,1]){let d=[L(u*9,-.2,c),L(u*7.4,h*.55,c),L(u*2.9,h+.2,c),L(u*3.9,h+4.4,c),L(u*1.2,h+7.2,c)];t.tube(d,.3,s,O.ice,8,26),t.garland(d,{density:3.4,spread:.32,colors:Ee,leafy:!1,size:.14})}t.bulb(L(0,h+7.3,c),[.7,.88,1],1,Bt.twinkle,l)}for(let[l,c,h,u]of[[-18,9,-238,2.6],[22,13,-252,3.4],[-30,16,-270,4.2],[33,10,-292,3],[-19,8,-308,2.4],[17,12,-326,2.8]])Vo(t,l,c,h,u);for(let l=0;l<60;l++){let c=l/60*Math.PI*2,h=Math.cos(c)*(68+t.rnd()*8),u=-280+Math.sin(c)*(73+t.rnd()*8);if(Math.abs(h)<9)continue;Ge(t,h,jt(h,u)-.2,u,5+t.rnd()*6,110,[Ce,Lt,Ce,Ee][l%4])}}function z_(t){let e=new Dt().makeRotationZ(Math.PI).setPosition(0,fi.y,fi.z);t.within(e,()=>{t.sheet(44,12,(s,r)=>{let o=-s*Math.PI*2,a=47*(1-r)*(.92+.16*Gt(Math.cos(o)*3+8,Math.sin(o)*3+8));return[Math.cos(o)*a,-.15+.5*Gt(Math.cos(o)*a*.3+40,Math.sin(o)*a*.3+40)-2.5*(1-r)**14,Math.sin(o)*a]},[.5,.6,.9],O.snow),t.sheet(44,8,(s,r)=>{let o=s*Math.PI*2,a=47*(1-r)*(.92+.16*Gt(Math.cos(o)*3+8,Math.sin(o)*3+8));return[Math.cos(o)*a,-2.6-17*r**.7*(.7+.6*Gt(Math.cos(o)*a*.12+30,Math.sin(o)*a*.12+30)),Math.sin(o)*a]},[.5,.6,.9],O.snow),t.within(En(0,0,4,0,1.15),()=>Nc(t,6));let i=["hat","pointed","round"];for(let s=0;s<9;s++){let r=s/9*Math.PI*2+.35;t.within(En(Math.cos(r)*20,0,Math.sin(r)*20,-r-Math.PI/2,1.05),()=>Fs(t,{width:8,depth:7,floors:2+s%2,roof:i[s%3],lean:.08,bulge:.08,twist:(t.rnd()-.5)*.5,drift:0,density:5.5}))}for(let s=0;s<17;s++){let r=s/17*Math.PI*2,o=34+s%3*3;t.within(En(Math.cos(r)*o,0,Math.sin(r)*o,-r-Math.PI/2,1.2),()=>Os(t,{w:4.8,d:5.4,h:3.2,density:4.5,round:s%4===0}))}for(let s=0;s<26;s++){let r=t.rnd()*Math.PI*2,o=11+s%2*15.5+t.rnd()*3;Ge(t,Math.cos(r)*o,0,Math.sin(r)*o,4+t.rnd()*3,60)}for(let s=0;s<10;s++){let r=s/10*Math.PI*2,o=(s+1)/10*Math.PI*2;Lc(t,Math.cos(r)*13,0,Math.sin(r)*13,.9),t.wire(L(Math.cos(r)*13,6.7,Math.sin(r)*13),L(Math.cos(o)*13,6.7,Math.sin(o)*13),1.2)}}),yc(t,0,fi.y+15,fi.z,.95,.1);for(let n=0;n<26;n++){let i=n/26*Math.PI*2,s=20+t.rnd()*14;Ge(t,Math.cos(i)*s,fi.y+10.5-s*.12,fi.z+Math.sin(i)*s,5+t.rnd()*5,60,n%2?Ce:Lt)}for(let n=0;n<26;n++){let i=t.rnd()*Math.PI*2,s=14+t.rnd()*30,r=12+t.rnd()*26;for(let o=0;o<r;o++)t.bulb(L(Math.cos(i)*s,fi.y-3-o*1.1,fi.z+Math.sin(i)*s),t.pick(o%5===0?Ee:Lt),.12+(o%5===0?.12:0),Bt.chase,o/r,0)}}function k_(t,e,n){for(let a of[-1,1]){for(let[c,h,u,d]of[[5.4,-362.6,2.6,Ce],[8.6,-360.4,3.4,Lt],[12.6,-362.8,4.2,Ee],[16.8,-361,3.6,Ce],[21,-364.5,4.4,Lt]]){let p=jt(a*c,h);Ge(t,a*c,p-.1,h,u,90,d),e.push({x:a*c,z:h,r:u*.22}),n.push({x:a*c,z:h,r:u*.2,h:u});for(let[x,_,m]of[[-1.1,.9,.6],[.2,1.3,.8],[1.2,.7,.5]])ns(t,a*c+x,jt(a*c+x,h+_)-.05,h+_,m,t.rnd()*3)}for(let[c,h,u]of[[3.7,-361.2,1.3],[4.4,-364.2,1.6],[7.2,-363.6,1.8],[10.4,-364,2.1]])Ge(t,a*c,jt(a*c,h)-.06,h,u,44,u>1.7?Lt:Ce),e.push({x:a*c,z:h,r:u*.2});let l={x:a*6.6,z:-359.4};Ii(t,l.x,jt(l.x,l.z)-.05,l.z,.85,-a*.5),e.push({...l,r:.55})}Ge(t,0,.1,ie.z,12.5,620),e.push({x:0,z:ie.z,r:3.3});let i=[[8.2,12,.34],[12.2,17,.42],[16.4,21,.52]];for(let[a,l,c]of i)for(let h=0;h<l;h++){let u=(h+.5)/l*Math.PI*2,d=Math.cos(u)*a;if(Math.abs(d)<2.6)continue;let p=ie.z+Math.sin(u)*a;t.within(En(d,.1,p,-u-Math.PI/2+(t.rnd()-.5)*.4,c),()=>{if(h%4===1)Fs(t,{width:7,depth:6,floors:3,roof:"hat",lean:.1,bulge:.12,twist:.3,drift:0,density:3});else Os(t,{w:4.8,d:5,h:3.2,density:3.4,round:h%3===0})}),e.push({x:d,z:p,r:2.6*c+.2})}for(let a=0;a<40;a++){let l=t.rnd()*Math.PI*2,c=6.4+t.rnd()*12;if(Math.abs(Math.cos(l)*c)<2.4)continue;Ge(t,Math.cos(l)*c,.1,ie.z+Math.sin(l)*c,.9+t.rnd()*1.2,0)}for(let a=0;a<700;a++){let l=L(t.rnd()-.5,t.rnd()-.5,t.rnd()-.5).normalize().multiplyScalar(ie.r*.93*Math.cbrt(t.rnd()));if(l.y+ie.y<.6)continue;t.bulb(l.add(L(0,ie.y,ie.z)),a%3===0?Ee[1]:Lt[3],.07+t.rnd()*.08,Bt.ball,t.rnd(),0)}let s=[.95,.55,.16],r=ie.y+ie.r;t.mesh(new Ie(4.6,5.4,3.4,32,2).translate(0,r+.7,ie.z),s,O.chrome),t.mesh(new nn(2.6,.42,10,32).translate(0,r+4.6,ie.z),s,O.chrome);for(let a of[r-.8,r+2.2]){let l=Array.from({length:25},(c,h)=>{let u=h/24*Math.PI*2;return L(Math.cos(u)*5.4,a,ie.z+Math.sin(u)*5.4)});t.garland(l,{density:4,size:.24,leafy:!1})}let o=Math.sqrt(ie.r**2-ie.y**2);for(let a of[-1,1]){let l=Array.from({length:22},(c,h)=>{let u=.13+h/21*(Math.PI-.26);return L(a*Math.sin(u)*(o+.6),.35,ie.z+Math.cos(u)*(o+.6))});t.garland(l,{density:7,spread:.22})}for(let a=0;a<30;a++){let c=(a%2===0?-1:1)*(12+t.rnd()*26),h=-352-t.rnd()*100;if(Math.hypot(c,h-ie.z)<ie.r+3||ts(c,h)>0)continue;let u=4+t.rnd()*5;Ge(t,c,jt(c,h)-.2,h,u,90,a%2===0?Ce:Lt),e.push({x:c,z:h,r:u*.2}),n.push({x:c,z:h,r:u*.2,h:u})}}function H_(t,e){let{y:n,z:i,h:s,r}=xr;for(let a=0;a<7;a++)for(let l=0;l<640;l++){let c=(l+t.rnd())/640,h=c*Math.PI*2*2.4+a*Math.PI*2/7,u=r*(1-c)**.92*(.96+t.rnd()*.08),d=a%7===3?Ee[1]:a%7===5?[1,.12,.1]:t.pick(Lt);t.bulb(L(Math.cos(h)*u,n+c*s,i+Math.sin(h)*u),d,.36+t.rnd()*.34,Bt.tree,c,0)}for(let a=0;a<1500;a++){let l=t.rnd()**1.3,c=t.rnd()*Math.PI*2,h=r*(1-l)**.92*t.rnd()**.35;t.bulb(L(Math.cos(c)*h,n+l*s,i+Math.sin(c)*h),t.pick(Lt),.2+t.rnd()*.2,Bt.tree,t.rnd(),0)}Ac(t,0,n+s+4,i,6),[[-44,8,-532,2.1],[46,20,-540,2.3],[-58,40,-560,2.4],[30,-2,-510,1.5],[-26,-4,-508,1.4],[62,48,-575,2.6]].forEach(([a,l,c,h],u)=>{t.floating(.9,u*1.3,()=>t.within(En(a,l,c,-Math.atan2(a,c+467)+Math.PI,h),()=>{Go(t,5.4,8),t.within(new Dt().makeTranslation(0,.2,0),()=>Os(t,{w:4.6,d:5.2,h:3.3,density:6,round:u%2===0})),Ge(t,3.8,.3,1.4,3.4,50)}))});for(let a=0;a<9;a++){let l=-428-a*4.6;for(let c of[-1,1]){let h=c*3.6,u=jt(h,l);t.box(.34,.5,.34,h,u,l,[1,.5,.16],O.glow,2),t.box(.44,.12,.44,h,u+.5,l,[.62,.72,.95],O.snow,2),t.bulb(L(h,u+.3,l),[1,.48,.14],.8,Bt.twinkle,.5,2)}}Ii(t,-4.6,jt(-4.6,-469)-.05,-469,1,Math.PI*.95),Ii(t,-5.9,jt(-5.9,-468.6)-.05,-468.6,.75,Math.PI*.9),e.push({x:-5,z:-469,r:1.2})}function G_(t){let n=(o,a,l=0)=>{let c=o*Math.PI*2*.975,h=Do(c);return L(h.x-Math.sin(c)*a,h.y+l,h.z+Math.cos(c)*a)},i=(o)=>[o.x,o.y,o.z];t.sheet(150,4,(o,a)=>i(n(o,(a-.5)*de.half*2)),[.2,.42,.72],O.ice),t.sheet(150,4,(o,a)=>i(n(o,(a-.5)*de.half*2,-.12-.7*Math.sin(a*Math.PI))),[.16,.36,.62],O.ice);for(let o of[-de.half,de.half]){t.garland(Array.from({length:150},(a,l)=>n(l/149,o,.08)),{density:4.5,spread:.05,size:.15,leafy:!1,kind:Bt.chase,colors:[Lt[3],[1,.6,.26]]});for(let a=2;a<30;a++){let l=n(a/31,o);t.rod(l,l.clone().setY(l.y+1.15),.04,[.3,.55,.9],O.ice),t.bulb(l.clone().setY(l.y+1.25),a%2?Ee[1]:Lt[3],.42,Bt.twinkle,t.rnd(),.7)}}t.within(En(Xt.x,Xt.y-.42,Xt.z,0,1.62),()=>Go(t,5.4,9));let s=Array.from({length:41},(o,a)=>{let l=a/40*Math.PI*2;return L(Xt.x+Math.cos(l)*(Xt.r-.4),Xt.y+.12,Xt.z+Math.sin(l)*(Xt.r-.4))});t.garland(s,{density:5,spread:.05,size:.13,leafy:!1,kind:Bt.chase});let r=(o,a)=>{let l=Math.min(1,Math.hypot(o-Xt.x,a-Xt.z)/9.6);return Xt.y-.42+1.62*(.48-.45*l**6-.75*l**12)};Ge(t,-10.6,r(-10.6,-473.6),-473.6,3.6,260,Ce),Ge(t,-13,r(-13,-470.6),-470.6,2.3,90),Ge(t,-9.4,r(-9.4,-479.2),-479.2,2.6,110);for(let[o,a,l,c]of[[-9.2,-472.6,.55,.4],[-9.9,-471.9,.42,1.1],[-8.9,-474.4,.48,2],[-11.9,-472.2,.5,.2],[-9.6,-475.2,.36,.9]])ns(t,o,r(o,a),a,l,c);Ii(t,-6.9,r(-6.9,-476.2),-476.2,.95,.35),Ii(t,-5.8,r(-5.8,-476.8),-476.8,.66,.2);for(let[o,a]of[[-7.6,-470.6],[-6.7,-473],[-5,-474.6],[-3.6,-478.4],[-11.6,-468.4],[-7.6,-479.6]]){let l=r(o,a);t.box(.3,.42,.3,o,l,a,[1,.5,.16],O.glow,2),t.box(.4,.1,.4,o,l+.42,a,[.62,.72,.95],O.snow,2),t.bulb(L(o,l+.26,a),[1,.48,.14],.6,Bt.twinkle,.5,2)}}function V_(t,e){let n=[.012,.011,.016],i=(o)=>(a)=>{a.x+=a.y*.05,a.z+=a.y*.24+o};for(let o=0;o<34;o++){let a=19+o*2.6,l=-451.5-o*.32,c=jt(a,l)-.2;if(t.within(i(0),()=>{t.box(.2,5.4,.2,a,c,l,n,O.wood,2),t.ball(.2,a,c+5.5,l,n,O.wood,7);for(let h of[.7,4.7])t.rod(L(a,c+h,l),L(a+2.6,c+h,l-.32),.05,n,O.wood);if(o<16)for(let h=1;h<9;h++)t.rod(L(a+h*.29,c+.2,l-h*.036),L(a+h*.29,c+5,l-h*.036),.022,n,O.wood,3)}),o<24)e.push({x:a,z:l,r:.4},{x:a+1.3,z:l-.16,r:.6})}for(let o=0;o<17;o++){let a=21.5+o*3.4+o*o*.12,l=-443.5+Math.sin(o*.5)*2.4-o*.35;for(let c of[-1,1]){let h=l+c*1.7,u=jt(a,h);t.rod(L(a,u-.2,h),L(a,u+.95,h),.035,n,O.wood),t.box(.24,.32,.24,a,u+.95,h,[1,.42,.1],O.glow,2),t.box(.34,.1,.34,a,u+1.27,h,[.62,.72,.95],O.snow,2),t.bulb(L(a,u+1.1,h),Lt[1],.7,Bt.twinkle,t.rnd(),2.4)}}let s={x:33,z:-436.6};Ge(t,s.x,jt(s.x,s.z)-.1,s.z,6.2,190,Ce),e.push({...s,r:1.5});for(let[o,a,l,c]of[[31.2,-438.1,.8,.4],[32.2,-438.9,.55,1.1],[30.8,-437,.5,2]])ns(t,o,jt(o,a)-.05,a,l,c);for(let[o,a,l]of[[29.2,-439.3,1],[28.6,-438,.7]])Ii(t,o,jt(o,a)-.06,a,l,-1.35),e.push({x:o,z:a,r:.65*l});let r;for(let o=0;o<9;o++){let a=48+o*24,l=-434-o*3.5,c=jt(a,l);t.rod(L(a,c-.5,l),L(a+.5,c+9,l+.6),.13,n,O.wood,5),t.rod(L(a+.4,c+8,l-.9),L(a+.5,c+8,l+2),.07,n,O.wood);let h=L(a+.5,c+8.1,l+.6);if(r)t.wire(r,h,1.6,{density:.8,size:.2});r=h}for(let o=0;o<26;o++){let a=195+t.rnd()*60,l=-520+t.rnd()*150;t.within(En(a,jt(a,l)-.5,l,-Math.PI/2+(t.rnd()-.5),1.5),()=>Os(t,{w:5,d:6,h:3.2,density:1}))}t.within(En(226,jt(226,-462)-.5,-462,-Math.PI/2,1.1),()=>Nc(t,1.5))}function W_(t){Ye.forEach((e,n)=>{if(n===0)return;let i=e.z<ln.from&&e.z>ln.to,s=Pi(e.x,e.z,99);for(let r=0;r<44;r++){let o=r/44*Math.PI*2,a=e.x+Math.cos(o)*1.25,l=e.z+Math.sin(o)*1.25;t.bulb(L(a,(i?es(l):s)+.08,l),[1,.66,.26],.1,Bt.chase,r/44)}for(let r=0;r<26;r++)t.bulb(L(e.x+(t.rnd()-.5)*1.6,s+2.6+t.rnd()*5,e.z+(t.rnd()-.5)*1.6),[1,.7,.32],.06,Bt.twinkle,t.rnd(),0)})}var Dc=[{build:ef},{build:D_},{build:U_},{build:F_},{build:O_},{build:B_},{build:z_},{build:k_},{build:(t,e)=>{H_(t,e),G_(t),V_(t,e),W_(t)}}];var X_=()=>new Promise((t)=>setTimeout(t));function q_(t){t.traverse((e)=>{if(!(e instanceof ue||e instanceof Nn))return;let n=e.geometry;n.computeBoundingSphere();for(let i of[...Object.values(n.attributes),n.index])if(i instanceof Ue)i.onUpload(function(){this.array=new Float32Array(0)})})}var Ze=(t,e)=>new Ue(t instanceof Float32Array?t:new Float32Array(t),e);function is(t,e,n,i={}){return new be({vertexShader:t,fragmentShader:e,uniforms:n,...i})}var ss={transparent:!0,depthWrite:!1,blending:Si,blendSrc:Pn,blendDst:Pn};function Fc(t){let e=new me;return e.setAttribute("position",Ze(t.bPos,3)),e.setAttribute("aCol",Ze(t.bCol,3)),e.setAttribute("aInfo",Ze(t.bInfo,3)),e.setAttribute("aBob",Ze(t.bBob,2)),e}function Us(t,e){let n=new me;return n.setAttribute("position",Ze(t.pos,3)),n.setAttribute("normal",Ze(t.nor,3)),n.setAttribute("aCol",Ze(t.col,3)),n.setAttribute("aGlow",Ze(e,3)),n.setAttribute("uv",Ze(t.uv,2)),n.setAttribute("aInfo",Ze(t.info,4)),n.setIndex(new Ue(new Uint32Array([...t.idx,...t.fineIdx]),1)),n}var Uc={x:160,y:400,z:64},pf=(t,e,n)=>`${Math.floor(t/Uc.x+.5)}:${Math.floor(e/Uc.y)}:${Math.floor(n/Uc.z)}`;function Y_(t,e,n){let i=new Map;return[t.idx,t.fineIdx].forEach((s,r)=>{for(let o=0;o<s.length;o+=3){let a=s[o]*3,l=pf(t.pos[a],t.pos[a+1],t.pos[a+2]),c=i.get(l);if(!c)i.set(l,c=[[],[]]);c[r].push(s[o],s[o+1],s[o+2])}}),[...i.values()].map((s)=>{let r=new Map,[o,a]=s.map((d)=>new Uint32Array(d.map((p)=>{let x=r.get(p);if(x===void 0)r.set(p,x=r.size);return x}))),l=(d,p)=>{let x=new Float32Array(r.size*p);for(let[_,m]of r)for(let f=0;f<p;f++)x[m*p+f]=d[_*p+f];return new Ue(x,p)},c={position:l(t.pos,3),normal:l(t.nor,3),aCol:l(t.col,3),aGlow:l(e,3),uv:l(t.uv,2),aInfo:l(t.info,4)},h=(d)=>{if(d.length===0)return;let p=new me;for(let[x,_]of Object.entries(c))p.setAttribute(x,_);return p.setIndex(new Ue(d,1)),p.computeBoundingSphere(),new ue(p,n)},u={main:h(o),trim:h(a)};return{...u,bounds:(u.main??u.trim).geometry.boundingSphere}})}function Z_(t,e){let n=new Map;for(let s=0;s<t.bPos.length/3;s++){let r=pf(t.bPos[s*3],t.bPos[s*3+1],t.bPos[s*3+2]),o=n.get(r);if(o)o.push(s);else n.set(r,[s])}let i=Ai(23);return[...n.values()].map((s)=>{let r=s.map((h)=>({v:h,k:i()})).sort((h,u)=>h.k-u.k).map((h)=>h.v),o=(h,u)=>Ze(r.flatMap((d)=>h.slice(d*u,d*u+u)),u),a=new me;a.setAttribute("position",o(t.bPos,3)),a.setAttribute("aCol",o(t.bCol,3)),a.setAttribute("aInfo",o(t.bInfo,3)),a.setAttribute("aBob",o(t.bBob,2)),a.computeBoundingSphere();let l=new Nn(a,e),c={points:l,total:r.length,share:1,bounds:a.boundingSphere};return l.onBeforeRender=()=>{e.uniforms.uBoost.value=c.share**-.75,e.uniformsNeedUpdate=!0},c})}function J_(t,e,n,i){let s=Math.hypot(i.x,i.z),r=i.x/s,o=i.z/s,a=i.y/s,l=1;for(let c of n){let h=c.x-t,u=c.z-e,d=h*r+u*o,p=c.h/a;if(d<-c.r||d>p+c.r)continue;let x=Math.abs(h*o-u*r),_=.4+Math.max(0,d)*.05,m=co.smoothstep(x,c.r-_,c.r+_),f=co.smoothstep(d,p-2,p+2);l*=Math.max(m,f,.12)}return l}var Ni={x0:11,x1:66,z0:-479,z1:-424};function Wo(t,e,n,i,s,r,o=0){let a=t.length,l=e.length,c=new Float32Array(a*l*3),h=new Float32Array(a*l*3),u=[];for(let p=0;p<l;p++)for(let x=0;x<a;x++){let _=(p*a+x)*3,m=e[p],f=t[x]+Fe(m);c[_]=f;let y=o>0&&f>Ni.x0+2&&f<Ni.x1-2&&m>Ni.z0+2&&m<Ni.z1-2;if(c[_+1]=jt(f,m)-(y?o:0),c[_+2]=m,h[_]=Ci(f,m),h[_+1]=Ri(f,m),h[_+2]=J_(f,m,i,s)*r(f,m),x<a-1&&p<l-1){let v=p*a+x;u.push(v,v+1,v+a,v+1,v+a+1,v+a)}}let d=new me;return d.setAttribute("position",Ze(c,3)),d.setIndex(u),d.computeVertexNormals(),d.setAttribute("aGround",Ze(h,3)),d.setAttribute("aGlow",Ze(n.bake(c,d.getAttribute("normal").array),3)),d}var Li=(t,e,n,i=1)=>Array.from({length:n+1},(s,r)=>{let o=r/n;if(i===1)return t+(e-t)*o;let a=o*2-1;return(e-t)/2*Math.sign(a)*Math.abs(a)**i+(t+e)/2});function $_(t){let e=new ui(77),n=[],i=[1,0,0],s=[.012,.012,.02],r=(v,E)=>{E();while(n.length<e.pos.length/3)n.push(v)};r(0,()=>{let v=[[.3,.52],[.27,.85],[.2,1.12],[.23,1.36],[.17,1.47],[.07,1.52]].map(([E,T])=>new bt(E,T));e.mesh(new ur(v,10).scale(1,1,.78),i,O.plaster),e.ball(.125,0,1.63,0,[.16,.08,.06],O.plaster,10,1.15),e.ball(.15,0,1.7,-.015,s,O.plaster,10,.8),e.ball(.05,0,1.84,0,[.5,.5,.6],O.snow,6),e.mesh(new nn(.11,.05,5,10).rotateX(Math.PI/2).translate(0,1.49,0),[.35,.02,.02],O.plaster)});for(let v of[-1,1])r(v,()=>e.box(.13,.8,.17,v*.1,0,0,s,O.plaster,.4)),r(-v*.7,()=>e.mesh(new lr(.065,.5,3,6).rotateZ(v*.14).translate(v*.29,1.08,0),i,O.plaster));let o=Us(e,new Float32Array(e.pos.length).map((v,E)=>[.42,.17,.05][E%3]));o.setAttribute("aLimb",Ze(n,1));let a=Ai(5),l=[[.03,.045,.11],[.12,.02,.02],[.05,.05,.06],[.1,.06,.03],[.025,.06,.06]],c=[],h=(v,E,T,S,g)=>{c.push({x:v,z:E,dir:T,speed:S,size:.95+a()*.1}),c.push({x:v+.62,z:E+.1,dir:T,speed:S,size:g?.62:.92+a()*.08})};h(-4.6,-9,-1,.85,!0),h(-2.7,-21,-1,.95,!1),h(3.4,-16,1,.8,!0),h(4,-40,-1,.9,!1),h(-4.4,-52,1,.75,!0),h(1.4,-70,1,.9,!1),h(-3.9,-88,-1,.8,!1);for(let v of[-30,-61,-97])c.push({x:3.9-a()*7.5,z:v,dir:a()<.5?-1:1,speed:1.1,size:1});let u=[[8.6,-146,2.3],[9.2,-146.4,2.6],[15.5,-443.4,1.35],[16.1,-443.1,1.5]];for(let v=0;v<30;v++){let E=.5+v*.187+a()*.12,T=12+a()*4.5;u.push([bn.x+Math.cos(E)*T,bn.z+Math.sin(E)*T,Math.atan2(-Math.cos(E),-Math.sin(E))])}for(let v=0;v<16;v++)u.push([(v%2?1:-1)*(5.5+a()*9),-172-v*2.4,a()*6]);let d=Array.from({length:46},(v,E)=>({x:(E%2===0?-1:1)*(24+a()*14),z:di.z+(a()-.5)*62,r:3+a()*11,a:a()*6.28,pace:(a()<.5?-1:1)*(1.8+a()*2),size:a()<.25?.68:.98})),p=c.length+u.length+d.length,x=new Ps(o,is(Ns,Ds,t,{side:Ae,defines:{PEOPLE:""}}),p),_=new Float32Array(p*3).map(()=>0),m=new Float32Array(p*2);for(let v=0;v<p;v++)_.set(l[Math.floor(a()*l.length)],v*3),m.set([a()*6,v<c.length?c[v].speed:v<c.length+u.length?0:.45],v*2);o.setAttribute("aCoat",new ii(_,3)),o.setAttribute("aWalk",new ii(m,2)),x.frustumCulled=!1;let f=new Dt,y=(v,E,T,S,g)=>x.setMatrixAt(v,f.makeRotationY(S).scale(L(g,g,g)).setPosition(E,Math.max(0,jt(E,T)),T));return u.forEach(([v,E,T],S)=>y(c.length+S,v,E,T,.98)),{mesh:x,walk:(v,E)=>{c.forEach((T,S)=>{if(T.z+=T.dir*T.speed*E,T.z<-112)T.dir=1;else if(T.z>9)T.dir=-1;y(S,T.x+Fe(T.z),T.z,T.dir<0?Math.PI:0,T.size)}),d.forEach((T,S)=>{T.a+=T.pace/T.r*E;let g=T.pace>0?0:Math.PI;y(c.length+u.length+S,T.x+Math.cos(T.a)*T.r,T.z+Math.sin(T.a)*T.r,-T.a+g,T.size)}),x.instanceMatrix.needsUpdate=!0}}}async function mf(t,e,n,i){let s=n?{LITE:""}:{},r=[],o=[],a=[],l=Dc.length*2+5,c=0,h=async()=>{i(c++/l),await X_()};for(let[z,Y]of Dc.entries()){await h();let yt=new ui(1200+z*17);Y.build(yt,r,o),a.push(yt)}await h();let u=new ui(4242),d=new Ec(u,r);a.push(u);let p=d.shade(e),x=new _c(a.map((z)=>z.lights)),_=new Mn,m=new Mn,f=new Mn,y=is(Ns,Ds,t,{side:Ae,defines:s}),v=is(Uo,Fo,{...t,uBoost:{value:1}},{...ss,defines:s}),E=[],T=[],S=!0;for(let z=a.shift();z;z=a.shift()){if(await h(),S){_.add(new ue(Us(z,x.bake(z.pos,z.nor)),y));let Y=new Nn(Fc(z),v);Y.onBeforeRender=()=>{v.uniforms.uBoost.value=1,v.uniformsNeedUpdate=!0},m.add(Y),S=!1;continue}E.push(...Y_(z,x.bake(z.pos,z.nor),y)),T.push(...Z_(z,v))}for(let z of E)_.add(...[z.main,z.trim].filter((Y)=>Y!==void 0));m.add(...T.map((z)=>z.points));let g=is(Fd,Od,t,{side:Ae,defines:s}),M=Li(-104,104,190,1.35),R=[92,0,-60,-120,-200,-300,-400,-516];for(let z=0;z<R.length-1;z++){if(z%3===0)await h();f.add(new ue(Wo(M,Li(R[z],R[z+1],Math.round((R[z]-R[z+1])/1.1)),x,o,e,p,1.5),g))}f.add(new ue(Wo(Li(Ni.x0,Ni.x1,165),Li(Ni.z1,Ni.z0,165),x,o,e,p),g)),f.add(new ue(Wo(Li(104,560,70),Li(-300,-860,90),x,[],e,p),g)),f.add(new ue(Wo(Li(36,104,30),Li(-516,-860,60),x,[],e,p),g));let U=new ue(new en(ie.r,72,48),is(zd,kd,t,{...ss,side:Ae}));U.position.set(0,ie.y,ie.z),f.add(U);let I=n?1300:2600,V=Ai(3),F=new me;F.setAttribute("position",Ze(Array.from({length:I*3},V),3)),F.setAttribute("aSeed",Ze(Array.from({length:I*3},V),3));let B=new Nn(F,is(Xd,qd,t,ss));B.frustumCulled=!1,f.add(B);let Z=d.blocks(is(Ns,Ds,t,{side:Ae,defines:{...s,SCATTER:""}}),x);for(let{mesh:z,simple:Y}of Z)f.add(z,...Y?[Y]:[]);let j=(z,Y)=>z.distanceTo(Y.center)-Y.radius,H=(z,{scenery:Y,reach:yt,detail:Mt})=>{for(let{main:K,trim:rt,bounds:St}of E){let Rt=j(z,St);if(K)K.visible=Rt<yt;if(rt)rt.visible=Rt<Mt}for(let K of T)K.share=Math.min(1,Math.max(.1,Mt/Math.max(1,j(z,K.bounds)))),K.points.geometry.setDrawRange(0,Math.ceil(K.total*K.share));for(let{mesh:K,simple:rt,total:St}of Z){let Rt=j(z,K.boundingSphere)<yt*.22;if(K.visible=Rt||!rt,K.count=Math.ceil(St*Y),!rt)continue;rt.visible=!Rt,rt.count=K.count}},nt=$_(t);_.add(nt.mesh);for(let z of[_,m,f])q_(z);return i(1),{solid:_,lights:m,unmirrored:f,solids:r,prune:H,walkPeople:nt.walk}}var gf=7.5,Xo=1.5;function K_(){let t=[[.8,7]];for(let r=-4;r>-116;r-=8)t.push([Fe(r),r]);t.push([0,-116],[-8,-126],[-12.6,-140],[-8,-154],[0,-165],[0,-212],[0,-350],[0,-384],[4.7,-388.5],[4.7,-395.5],[0,-400],[0,-430],[9,-440],[17,-446],[8,-456],[0,-463],[0,-473.6]);let e=[],n=0,i=(r,o)=>{n=Pi(r,o,n),e.push(L(r,n,o))};for(let r=1;r<t.length;r++){let[o,a]=t[r-1],[l,c]=t[r],h=Math.max(1,Math.round(Math.hypot(l-o,c-a)/Xo));for(let u=0;u<h;u++)i(o+(l-o)*u/h,a+(c-a)*u/h)}let s=Math.round(Math.PI*2*de.r/Xo);for(let r=1;r<=s;r++){let o=Do(r/s*Math.PI*2);e.push(L(o.x,o.y,o.z))}return e.push(L(Xt.x,Xt.y,Xt.z),L(Xt.x+1.6,Xt.y,Xt.z+7.3)),e}class Oc{group=new Mn;route=K_();position=L(0,2,0);velocity=L(0,0,0);body;dust;before=L(0,0,0);here=0;constructor(t){this.body=new ue(new Fn(1,1),new be({vertexShader:Hd,fragmentShader:Gd,uniforms:{...t,uAt:{value:this.position},uTilt:{value:0}},...ss,side:Ae})),this.dust=new _r(t,110,2.4,.11),this.body.frustumCulled=!1,this.group.add(this.body,this.dust.points)}gather(t){this.here=this.nearest(t,0,this.route.length-1),this.position.copy(this.goal(t,this.here+2)),this.before.copy(this.position),this.velocity.set(0,0,0)}update(t,e,n,i){this.here=this.nearest(n,this.here-14,this.here+22);let s=i.map((h)=>this.nearest(L(h.x,h.y,h.z),0,this.route.length-1)),r=s.filter((h)=>h>this.here+1),o=r.length>0?Math.min(...r):s.length>0?Math.max(...s):this.route.length-1,a=Le(o-this.here,-gf/Xo,gf/Xo),l=this.goal(n,this.here+a);l.x+=Math.sin(t*1.3)*.7,l.y+=Math.sin(t*2.1)*.28,l.z+=Math.cos(t*1.1)*.5;let c=l.sub(this.position);this.velocity.addScaledVector(c,e*5.5).multiplyScalar(Math.exp(-e*3.1)),this.position.addScaledVector(this.velocity,e),this.body.material.uniforms.uTilt.value=Le(this.velocity.length()*.06,0,.5),this.dust.shed(t,e,12+this.velocity.length()*5,this.before,this.position,.16),this.before.copy(this.position)}goal(t,e){let n=this.route[Le(Math.round(e),0,this.route.length-1)];return L(n.x,Math.max(n.y,t.y-1)+1.75,n.z)}nearest(t,e,n){let i=0,s=1/0;for(let r=Math.max(0,e);r<=Math.min(this.route.length-1,n);r++){let o=this.route[r].distanceToSquared(t);if(o<s)s=o,i=r}return i}}var Bc=1536,xf=512,zc=12;class kc{renderer;target=new ze(Bc,xf,{type:tn,depthBuffer:!1,generateMipmaps:!1});camera=new ji(-1,1,1,-1,0,1);stage=new wi;strip=-1;constructor(t,e){this.renderer=t;this.target.texture.wrapS=As;let n=new ue(new Fn(2,2),new be({vertexShader:Bo,fragmentShader:Oo,uniforms:e,depthTest:!1,depthWrite:!1,defines:{AURORA_STEPS:12,SKY_BAKE:""}}));n.frustumCulled=!1,this.stage.add(n)}refresh(){let t=this.strip<0;this.strip=t?0:(this.strip+1)%zc,this.target.scissorTest=!t,this.target.scissor.set(this.strip*Bc/zc,0,Bc/zc,xf),this.renderer.setRenderTarget(this.target),this.renderer.render(this.stage,this.camera)}}var Hc=6,qo=(t=0,e=!1)=>new ze(1,1,{type:tn,samples:t,depthBuffer:e,generateMipmaps:!1});class Gc{renderer;scene=qo(0,!0);shade=new ze(1,1,{depthBuffer:!1});shadePass=Yo($d,{uMap:null,uTexel:new bt,uLens:new ye});shading=!1;down=Array.from({length:Hc},()=>qo());up=Array.from({length:Hc-1},()=>qo());camera=new ji(-1,1,1,-1,0,1);quad=new ue(new Fn(2,2));stage=new wi().add(this.quad);downPass=Yo(Yd,{uMap:null,uTexel:new bt,uFirst:0});upPass=Yo(Zd,{uMap:null,uTexel:new bt,uGain:.86});finalPass=Yo(Jd,{uMap:null,uBloom:null,uShade:null,uShading:0,uTime:0,uFade:0});constructor(t){this.renderer=t;this.quad.frustumCulled=!1,this.upPass.blending=Si,this.upPass.blendSrc=Pn,this.upPass.blendDst=Pn}resize(t,e,n,i){if(this.scene.samples!==n||this.shading!==i){if(this.scene.dispose(),this.scene=qo(n,!0),this.shading=i,i)this.scene.depthTexture=new Xn(t,e,Vn)}this.shade.setSize(Math.max(2,t>>1),Math.max(2,e>>1)),this.scene.setSize(t,e),this.down.forEach((s,r)=>s.setSize(Math.max(2,t>>r+1),Math.max(2,e>>r+1))),this.up.forEach((s,r)=>s.setSize(Math.max(2,t>>r+1),Math.max(2,e>>r+1)))}render(t,e,n){if(this.shading){let r=n.projectionMatrix.elements;this.shadePass.uniforms.uLens.value.set(n.near,n.far,1/r[0],1/r[5]),this.draw(this.shadePass,{texture:this.scene.depthTexture,width:this.scene.width,height:this.scene.height},this.shade)}let i=this.scene;this.down.forEach((r,o)=>{this.downPass.uniforms.uFirst.value=o===0?1:0,this.draw(this.downPass,i,r),i=r});for(let r=Hc-2;r>=0;r--)this.copyInto(this.down[r],this.up[r]),this.draw(this.upPass,i,this.up[r],!1),i=this.up[r];let s=this.finalPass.uniforms;s.uBloom.value=i.texture,s.uShade.value=this.shade.texture,s.uShading.value=this.shading?1:0,s.uTime.value=t,s.uFade.value=e,this.draw(this.finalPass,this.scene,null)}copyInto(t,e){this.downPass.uniforms.uFirst.value=0,this.draw(this.downPass,t,e)}draw(t,e,n,i=!0){t.uniforms.uMap.value=e.texture,t.uniforms.uTexel?.value.set(1/e.width,1/e.height),this.quad.material=t,this.renderer.setRenderTarget(n),this.renderer.autoClear=i,this.renderer.render(this.stage,this.camera),this.renderer.autoClear=!0}}function Yo(t,e){let n=Object.fromEntries(Object.entries(e).map(([i,s])=>[i,{value:s}]));return new be({vertexShader:Bo,fragmentShader:t,uniforms:n,depthTest:!1,depthWrite:!1})}var _f=2,Vc=3,Bs=[{budget:.24,samples:0,mirror:.3,mirrorWorld:!1,scenery:.3,shading:!1,reach:150,detail:9},{budget:.4,samples:0,mirror:.32,mirrorWorld:!1,scenery:.45,shading:!1,reach:190,detail:12},{budget:.62,samples:4,mirror:.34,mirrorWorld:!1,scenery:.65,shading:!1,reach:230,detail:16},{budget:.95,samples:4,mirror:.38,mirrorWorld:!1,scenery:.85,shading:!1,reach:280,detail:22},{budget:1.7,samples:4,mirror:.5,mirrorWorld:!0,scenery:1,shading:!0,reach:420,detail:70},{budget:3.2,samples:4,mirror:.5,mirrorWorld:!0,scenery:1,shading:!0,reach:420,detail:90}];class Wc{tier;ceiling;fixed;apply;fps=60;time=0;frames=0;settle=1.5;calm=0;before=0;origin=0;gap=!1;pinned=!1;constructor(t,e,n,i){this.tier=t;this.ceiling=e;this.fixed=n;this.apply=i;i(Bs[t])}tick(t){let e=t>.5,n=e&&!this.gap;if(this.gap=e,n)return;if(this.settle>0){this.settle-=t;return}if(this.time+=t,this.frames++,this.time<1.2)return;if(this.fps=this.frames/this.time,this.time=0,this.frames=0,this.fixed||this.pinned)return;if(this.before>24&&this.fps<this.before*1.08){if(this.origin-this.tier<2&&this.tier>0)return this.change(this.tier-1);return this.pinned=!0,this.change(this.origin)}if(this.before=0,this.fps<50&&this.tier>0)this.before=this.fps,this.origin=this.tier,this.ceiling=this.tier-1,this.change(this.tier-1);else if(this.fps>57&&this.tier<this.ceiling){if(this.calm++,this.calm>=3)this.change(this.tier+1)}else this.calm=0}change(t){this.tier=t,this.calm=0,this.settle=.6,this.apply(Bs[t])}}var Q_=42,Xc=1.9,rs=[.16,.085,.05],j_=[.6,.55,.5],Zo=[.32,.2,.1],zs=[.55,.02,.025],qc=[.95,.52,.12],Jo=[.75,.78,.9],vf=[.02,.015,.02];function Er(t,e,n,i,s){t.floating(.28,i*2.4,()=>{t.within((r)=>{r.x+=e,r.z+=n},()=>{t.mesh(new en(1,12,9).scale(.42,.48,1.05).translate(0,1.75,0),rs,O.plaster),t.mesh(new en(1,9,7).scale(.36,.44,.5).translate(0,1.95,.75),rs,O.plaster),t.tube([L(0,2.05,.85),L(0,2.55,1.25),L(0,2.95,1.4)],.2,rs,O.plaster,7,6),t.mesh(new en(1,9,7).scale(.2,.21,.42).rotateX(.25).translate(0,3.02,1.68),rs,O.plaster),t.ball(.17,0,2.05,-1.1,j_,O.plaster,7);for(let r of[-1,1]){let o=.9+.12*i;t.tube([L(r*.24,1.6,.75),L(r*.26,1.1,.75+o),L(r*.26,.62+.2*r,1.05+o)],.085,rs,O.plaster,5,7),t.tube([L(r*.24,1.6,-.75),L(r*.26,1.05,-1.05-o*.6),L(r*.26,.5-.15*r,-1.5-o*.7)],.09,rs,O.plaster,5,7),t.rod(L(r*.15,3.15,1.45),L(r*.38,3.2,1.35),.06,rs,O.plaster);let a=[L(r*.1,3.18,1.45),L(r*.42,3.6,1.2),L(r*.62,4.15,1.3),L(r*.48,4.6,1.62)];t.tube(a,.055,Zo,O.plaster,5,9),t.rod(a[1],L(r*.5,3.75,1.65),.04,Zo,O.plaster),t.rod(a[2],L(r*.95,4.45,1.2),.04,Zo,O.plaster),t.rod(a[2],L(r*.66,4.45,.95),.035,Zo,O.plaster)}t.mesh(new nn(.47,.06,5,14).scale(.9,1.05,1).translate(0,1.76,.35),zs,O.plaster);for(let r=0;r<9;r++){let o=r/9*Math.PI*2;t.bulb(L(Math.cos(o)*.46,1.76+Math.sin(o)*.52,.42),t.pick(r%3?Lt:Ce),.2,0,t.rnd(),0)}if(s)t.ball(.12,0,2.95,2.1,[1,.05,.02],O.glow,8),t.bulb(L(0,2.95,2.16),[1,.05,.025],1.7,0,.5,0)})})}function tv(t){let e=[[1.5,.75],[1.35,.55],[0,.5],[-1.5,.55],[-1.95,1.2],[-2.05,2.5]];for(let n of[-1,1]){t.sheet(5,2,(i,s)=>{let[r,o]=e[Math.round(i*5)];return[n*(.95+.12*s),o+s*(.55+.75*i*i),r]},zs,O.plaster),t.tube([L(n*.85,.02,-2.3),L(n*.85,0,0),L(n*.85,.02,1.9),L(n*.85,.55,2.7),L(n*.85,1.25,2.55),L(n*.85,1.2,2.15)],.075,qc,O.chrome,6,26);for(let i of[-1.4,0,1.2])t.rod(L(n*.85,0,i),L(n*.9,.6,i),.05,qc,O.chrome);t.garland(e.map(([i,s],r)=>L(n*1.1,s+.55+.75*(r/5)**2,i)),{density:6,spread:.03,size:.2,leafy:!1,colors:[...Lt,...Ce]})}t.sheet(5,1,(n,i)=>{let[s,r]=e[Math.round(n*5)];return[(i-.5)*2,r,s]},vf,O.plaster),t.mesh(new en(1,12,9).scale(.62,.78,.58).translate(0,1.75,-.1),zs,O.plaster),t.mesh(new nn(.58,.08,5,16).rotateX(Math.PI/2).translate(0,1.6,-.1),vf,O.plaster),t.ball(.31,0,2.68,0,[.42,.2,.14],O.plaster,10),t.mesh(new en(1,10,8).scale(.3,.36,.2).translate(0,2.45,.2),Jo,O.plaster),t.mesh(new nn(.29,.085,6,14).rotateX(Math.PI/2).translate(0,2.85,0),Jo,O.plaster),t.mesh(new We(.29,.8,10).rotateX(-.4).translate(0,3.2,-.14),zs,O.plaster),t.ball(.12,0,3.55,-.34,Jo,O.plaster,7),t.tube([L(-.5,2.1,0),L(-.95,2.5,.15),L(-1.05,3.1,.2)],.17,zs,O.plaster,6,6),t.ball(.17,-1.06,3.22,.2,Jo,O.plaster,7),t.tube([L(.5,2.1,0),L(.75,1.8,.5),L(.4,1.75,.95)],.17,zs,O.plaster,6,6),t.mesh(new en(1,12,9).scale(.85,1.05,.7).translate(0,1.95,-1.3),[.2,.1,.05],O.plaster),t.bulb(L(0,1.6,1.6),[1,.5,.16],1.6,0,.5,0)}class Yc{body;lamps;trail;dust;placed=new Dt;centre=new P;tail=new P;phase=Math.PI*.7;started=!1;constructor(t){let e=new ui(2412);e.within((i)=>{i.z-=9},()=>tv(e)),Er(e,-1,-2.8,0,!1),Er(e,1,-2.8,1,!1),Er(e,-1,1.6,2,!1),Er(e,1,1.6,3,!1),Er(e,0,6,4,!0);for(let i of[-1,1])e.rod(L(i*.5,1.5,-7.6),L(i*.35,1.9,6),.035,qc,O.glow,3);let n={...t,uPlace:{value:this.placed}};this.body=new ue(Us(e,new Float32Array(e.pos.length).map((i,s)=>[.5,.22,.09][s%3])),new be({vertexShader:Ns,fragmentShader:Ds,uniforms:n,side:Ae,defines:{PLACED:""}})),this.lamps=new Nn(Fc(e),new be({vertexShader:Uo,fragmentShader:Fo,uniforms:n,defines:{PLACED:""},...ss})),this.dust=new _r(t,1500,11,1.35),this.trail=this.dust.points,this.body.frustumCulled=this.lamps.frustumCulled=!1}at(t,e){let n=(1-Math.cos(t))/2;return e.set(this.centre.x+105*Math.sin(t*2)+8*n,this.centre.y+21+53*n,this.centre.z-124*n+6)}update(t,e,n){let i=80*Jt(-205,-235,n.z)*Jt(-370,-340,n.z),s=L(n.x+i,n.y,n.z);if(!this.started||this.centre.distanceTo(s)>160)this.centre.copy(s);else this.centre.lerp(s,1-Math.exp(-e*.25));this.phase+=e*Math.PI*2/Q_;let r=this.at(this.phase,L(0,0,0)),o=this.at(this.phase+.02,L(0,0,0)).sub(r).normalize(),a=this.at(this.phase+.12,L(0,0,0)).sub(r).normalize(),l=L(0,1,0).cross(o).normalize(),c=o.clone().cross(l).addScaledVector(l,a.dot(l)*1.6).normalize();l.copy(c).cross(o).normalize(),this.placed.makeBasis(l.multiplyScalar(Xc),c.multiplyScalar(Xc),o.multiplyScalar(Xc)).setPosition(r);let h=L(0,.9,-11.5).applyMatrix4(this.placed);if(this.started&&this.tail.distanceTo(h)<20)this.dust.shed(t,e,130,this.tail,h,2.6);this.tail.copy(h),this.started=!0}}var ev=1.62,nv=4.2,iv=8.6,sv=9,mi=(t)=>document.querySelector(t),$o=mi("#view"),Ko=mi("#intro"),Hs=mi("#start"),yf=mi("#start span"),rv=mi("#hud"),ov=new URLSearchParams(location.search),Zc=(t)=>{let e=Number.parseFloat(ov.get(t)??"");return Number.isFinite(e)?e:void 0},ks=matchMedia("(hover: none) and (pointer: coarse)").matches,Qo=matchMedia("(prefers-reduced-motion: reduce)").matches;mi("#upright").addEventListener("click",()=>document.body.classList.add("upright"));async function av(){let t=new dc({canvas:$o,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});t.setPixelRatio(1),t.setClearColor(0,1);let e=new P(.06,.6,-1).normalize(),n=new ze(4,4,{type:tn,generateMipmaps:!1}),i={uMoon:{value:e},uSun:{value:new P(1,.17,-.12).normalize()},uEye:{value:new P},uTime:{value:0},uFog:{value:.005714285714285714},uNoise:{value:Cd()},uMirror:{value:0},uMirrorMatrix:{value:new Dt},uReflection:{value:n.texture},uPixels:{value:600},uBoost:{value:1},uBall:{value:new P(0,ie.y,ie.z)},uTree:{value:new P(0,xr.y,xr.z)},uAurora:{value:.35},uMeteorHead:{value:new P(0,1,0)},uMeteorTail:{value:new P(0,1,.1)},uMeteor:{value:0},uReveal:{value:0}},s=await mf(i,e,ks,(ot)=>{Hs.style.setProperty("--done",`${Math.round(ot*100)}%`)}),r=ks?new kc(t,i):void 0,o=new ue(new hr(1,4),new be({vertexShader:Bd,fragmentShader:Oo,uniforms:{...i,uPanorama:{value:r?.target.texture??null}},side:Ae,depthWrite:!1,defines:r?{SKY_READ:""}:{AURORA_STEPS:16}}));o.frustumCulled=!1,o.renderOrder=5;let a=new Oc(i);s.unmirrored.add(a.group);let l=new Yc(i);s.solid.add(l.body),s.lights.add(l.lamps,l.trail);let c=new wi().add(s.solid,s.lights,s.unmirrored,o);for(let ot of[s.solid,s.lights,s.unmirrored])ot.updateMatrixWorld(!0);let h=new an(70,1,.12,1500);h.rotation.order="YXZ";let u=new an,d=new Gc(t),p=Bs[0],x=1,_=68,m=()=>{let ot=innerWidth,pt=innerHeight,et=Math.min(devicePixelRatio||1,Math.sqrt(p.budget*1e6/(ot*pt))),qt=Math.round(ot*et);x=Math.round(pt*et),t.setSize(qt,x,!1),d.resize(qt,x,p.samples,p.shading),n.setSize(Math.round(qt*p.mirror),Math.round(x*p.mirror)),h.aspect=ot/pt,_=ot<pt?80:68,h.fov=_,h.updateProjectionMatrix()},f=Zc("q"),y=new Wc(f!==void 0?Le(Math.trunc(f),0,Bs.length-1):ks?_f:Vc+1,ks?Vc:Bs.length-1,f!==void 0,(ot)=>{p=ot,m()});addEventListener("resize",m);let v=new gc($o),E=new pc,T=Ye[Le(Math.trunc(Zc("spot")??1)-1,0,Ye.length-1)],S=new P(T.x,0,T.z);S.y=Pi(S.x,S.z,99),v.yaw=Zc("yaw")??T.yaw,v.pitch=T.pitch,a.gather(S);let g=new bt,M=new Set,R=!1,U=mi("#list"),I=mi("#places"),V=(ot)=>{U.hidden=!ot,I.setAttribute("aria-expanded",String(ot))},F=Ye.map((ot,pt)=>{let et=document.createElement("button");return et.type="button",et.textContent=ot.name,et.addEventListener("click",()=>{if(V(!1),!ks)v.lock();St(pt)}),U.append(et),et});I.addEventListener("click",()=>V(Boolean(U.hidden))),$o.addEventListener("pointerdown",()=>V(!1)),addEventListener("keydown",(ot)=>{let pt=Number(ot.key);if(R&&!ot.ctrlKey&&!ot.metaKey&&pt>=1&&pt<=Ye.length)St(pt-1);if(ot.key==="Escape")V(!1)});let B=0,Z=0,j=Ye.map((ot)=>new P(ot.x,Pi(ot.x,ot.z,99),ot.z)),H=13,nt=2,z={yaw:-2.95,pitch:-.24},Y,yt=()=>{let ot=Math.PI*2;if(Qo)S.copy(j[j.length-1]),Object.assign(v,z);else Y={t:0,yaw:((v.yaw+1.6)%ot+ot)%ot-1.6,pitch:v.pitch,from:S.clone()};g.set(0,0),E.swell(!0),setTimeout(()=>{E.swell(!1)},(H+9)*1e3)},Mt=(ot)=>{if(!Y)return;if(Y.t+=ot,Y.t<nt)v.stir=0;if(v.stir>.35||Y.t>=H){Y=void 0;return}let pt=Jt(0,1,Y.t/H);S.lerpVectors(Y.from,j[j.length-1],Jt(0,.4,Y.t/H)),v.yaw=Re(Y.yaw,z.yaw,pt),v.pitch=Re(Y.pitch,z.pitch,pt)+.16*Math.sin(pt*Math.PI)},K,rt=(ot,pt)=>ot+Math.atan2(Math.sin(pt-ot),Math.cos(pt-ot)),St=(ot)=>{if(!R||K)return;let pt=S.distanceTo(j[ot]),et=pt<4?v.yaw:rt(v.yaw,Math.atan2(S.x-j[ot].x,S.z-j[ot].z));Y=void 0,K={t:0,length:Qo?.01:Le(1.6+pt/130,1.6,5),from:S.clone(),yaw:v.yaw,pitch:v.pitch,heading:et,to:ot},g.set(0,0)},Rt=(ot)=>{let pt=K;pt.t=Math.min(1,pt.t+ot/pt.length);let et=Ye[pt.to],qt=Jt(0,1,pt.t),Pt=Math.min(46,6+pt.from.distanceTo(j[pt.to])*.14);S.lerpVectors(pt.from,j[pt.to],qt),S.y+=Pt*Math.sin(qt*Math.PI);let Ot=Jt(0,.35,pt.t),Se=Jt(.6,1,pt.t),A=Re(pt.yaw,pt.heading,Ot);if(v.yaw=Re(A,rt(pt.heading,et.yaw),Se),v.pitch=Re(Re(pt.pitch,-.2,Ot),et.pitch,Se),pt.t<1)return;S.copy(j[pt.to]),K=void 0,a.gather(S),Nt(pt.to)},Nt=(ot)=>{let pt=Ye[ot];if(M.has(pt.name))return;if(M.size>0)E.chime();if(M.add(pt.name),F[ot].classList.add("seen"),ot===Ye.length-1)yt()},wt=(ot)=>{let pt=v.walk(),et=pt.run?iv:nv,qt=Math.sin(v.yaw),Pt=Math.cos(v.yaw),Ot=1-Math.exp(-ot*9);g.x+=((pt.x*Pt-pt.y*qt)*et-g.x)*Ot,g.y+=((-pt.x*qt-pt.y*Pt)*et-g.y)*Ot;let Se=S.clone();S.x+=g.x*ot,S.z+=g.y*ot,Ud(S,Se.x);let A=es(S.z),b=S.y-jt(S.x,S.z);for(let tt of s.solids){let at=S.x-tt.x,ct=S.z-tt.z,q=tt.r+.35,Q=Math.hypot(at,ct);if(Q<q&&Q>.001&&b<3)S.x=tt.x+at/Q*q,S.z=tt.z+ct/Q*q}let k=Pi(S.x,S.z,S.y);S.y+=(k-S.y)*(1-Math.exp(-ot*14));let st=Math.hypot(S.x-Se.x,S.z-Se.z);if(B+=st,Z+=st,B>(pt.run?1.25:.82)){B=0;let at=A>0&&Math.abs(S.y-A)<.4&&Math.abs(S.x)<ln.half||Ri(S.x,S.z)>.5?"ice":Ci(S.x,S.z)>.6?"stone":"snow";E.footstep(at,pt.run)}Ye.forEach((tt,at)=>{if((at===Ye.length-1?Math.hypot(S.x-Xt.x,S.z-Xt.z)<Xt.r:Math.hypot(S.x-tt.x,S.z-tt.z)<sv)&&Math.abs(S.y-j[at].y)<3)Nt(at)})},re=9,Yt=2,Vt=new P,fe=new P,oe=(ot)=>{if(re+=ot,re>Yt){re=0,Yt=2.5+Math.random()*5;let et=v.yaw+(Math.random()-.5)*1.6;Vt.set(-Math.sin(et),.55+Math.random()*.6,-Math.cos(et)).normalize(),fe.set(Math.cos(et)*(Math.random()<.5?-1:1),-.4-Math.random()*.5,Math.sin(et)*.3).multiplyScalar(.55)}let pt=re/1.1;if(i.uMeteor.value=pt<1?Math.sin(pt*Math.PI):0,i.uMeteorHead.value.copy(Vt).addScaledVector(fe,pt).normalize(),i.uMeteorTail.value.copy(Vt).addScaledVector(fe,Math.max(0,pt-.32)).normalize(),i.uMeteorHead.value.distanceToSquared(i.uMeteorTail.value)<1e-6)i.uMeteor.value=0},_e=new P,we=new Dt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Oe=()=>{h.getWorldDirection(_e),u.position.set(h.position.x,-h.position.y,h.position.z),u.up.set(0,1,0),u.lookAt(u.position.x+_e.x,u.position.y-_e.y,u.position.z+_e.z),u.updateMatrixWorld(),u.projectionMatrix.copy(h.projectionMatrix),u.projectionMatrixInverse.copy(h.projectionMatrixInverse),i.uMirrorMatrix.value.copy(we).multiply(u.projectionMatrix).multiply(u.matrixWorldInverse),i.uMirror.value=1,i.uEye.value.copy(u.position),i.uPixels.value=n.height/2*h.projectionMatrix.elements[5],s.unmirrored.visible=!1,s.solid.visible=p.mirrorWorld,i.uReflection.value=null,t.setRenderTarget(n),t.render(c,u),i.uReflection.value=n.texture,s.unmirrored.visible=s.solid.visible=!0,i.uMirror.value=0},cn=performance.now(),ce=0,Pe=0,rn=0,qe=(ot)=>{let pt=(ot-cn)/1e3;cn=ot;let et=Math.min(pt,.05);if(ce+=et,Pe=Math.min(1,Pe+et*.8),K)Rt(et);else if(R)if(Y)Mt(et);else wt(et);let qt=R||Qo?0:1;h.position.set(S.x+Math.sin(ce*.21)*.5*qt,S.y+ev+(Qo?0:Math.sin(Z*3.8)*.028),S.z),h.rotation.set(v.pitch+Math.sin(ce*.17)*.025*qt,v.yaw+Math.sin(ce*.13)*.07*qt,0),h.updateMatrixWorld(),s.walkPeople(ce,et),oe(et),l.update(ce,et,h.position),a.update(ce,et,S,K?[]:j.filter((Se,A)=>!M.has(Ye[A].name)));let Pt=Jt(26,58,S.y)*Jt(-300,-440,S.z);i.uReveal.value=Pt,i.uFog.value=Re(.005714285714285714,.0019230769230769232,Pt);let Ot=_+11*Pt*Jt(Xt.r+6,Xt.r-2,Math.hypot(S.x-Xt.x,S.z-Xt.z));if(Math.abs(Ot-h.fov)>.01)h.fov+=(Ot-h.fov)*(1-Math.exp(-et*.7)),h.updateProjectionMatrix();if(i.uTime.value=ce,i.uAurora.value=(.45+.55*Jt(-110,-230,S.z))*(1-.95*Jt(-415,-440,S.z)*(1-Pt))+.35*Pt,rn++%20===0)s.prune(h.position,p),E.blend(Jt(80,14,Math.hypot(S.x-Xt.x,S.y-Xt.y,S.z-Xt.z)));if(r?.refresh(),S.z>-432||S.y>20)Oe();i.uEye.value.copy(h.position),i.uPixels.value=x/2*h.projectionMatrix.elements[5],t.setRenderTarget(d.scene),t.render(c,h),d.render(ce,Pe,h),y.tick(pt)};t.compile(c,h),t.setAnimationLoop(qe),Object.assign(window,{dreamworld:()=>({fps:Math.round(y.fps),tier:y.tier,x:S.x,y:S.y,z:S.z,yaw:v.yaw,pitch:v.pitch,found:[...M]})}),$o.addEventListener("webglcontextrestored",()=>location.reload());let hn=0,D=(ot=2600)=>{document.body.classList.remove("quiet"),clearTimeout(hn),hn=window.setTimeout(()=>document.body.classList.add("quiet"),ot)};addEventListener("pointerdown",()=>{if(R)D()}),yf.textContent="들어가기",Hs.classList.add("ready"),Hs.disabled=!1,Hs.addEventListener("click",()=>{if(R=!0,document.body.classList.add("playing"),v.enabled=!0,E.start(),!ks)v.lock();Ko.classList.add("leaving"),Ko.addEventListener("transitionend",(ot)=>{if(ot.target===Ko&&ot.propertyName==="opacity")Ko.hidden=!0}),rv.hidden=!1,D(6e3),Nt(Ye.indexOf(T)),Hs.blur()}),document.addEventListener("pointerlockchange",()=>{if(document.body.classList.toggle("paused",R&&document.pointerLockElement===null),R)D()});let un=(ot,pt)=>{let et=mi(ot);et.addEventListener("click",()=>{let qt=et.getAttribute("aria-pressed")!=="true";et.setAttribute("aria-pressed",String(qt)),pt(qt),et.blur()})};un("#music",(ot)=>E.setMusic(ot)),un("#steps",(ot)=>E.setEffects(ot))}av().catch((t)=>{console.error(t),yf.textContent="이 브라우저에서는 3D 화면을 열 수 없어요",Hs.classList.add("ready")});
